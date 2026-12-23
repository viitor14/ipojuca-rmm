import{r as l,A as ye,X as Jt,a4 as ta,Y as $s,B as gt,j as e,ad as cs,n as zt,f as b,a1 as Mt,K as sa,I as aa,H as hs,l as ra,m as oa,E as rs,P as Ft,h as m,ae as Ms,a0 as os,af as ia,J as na,C as Bs,ab as is,ag as ns,a5 as ps,T as De,R as la,a2 as da,a3 as ca,ah as ha}from"./index-3J4qNXwf.js";import{c as pa,f as ws}from"./energyInsights-52-dYCLv.js";import{R as ma}from"./RemoteRecordingPlayerModal-DMwyM6W9.js";const ua=m.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,xa=m.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,ga=m.div`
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
`,fa=m.div`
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
`,ba=m.div`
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
`,_a=m.div`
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
`,ja=m.div`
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
`,ya={DESKTOP:"Desktop",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",LAPTOP:"Notebook",SERVER:"Servidor",PRINTER:"Impressora",SWITCH:"Switch",ROUTER:"Roteador",ACCESS_POINT:"Wi-Fi AP",UPS:"Nobreak",OTHER:"Rede"},Ea={SENSOR_BATTERY:"Sensor bateria",CALIBRATED:"Calibrado",HARDWARE_MODEL:"Modelo hardware",OFFLINE:"Desligado"},Sa={BALANCED:"Equilibrado",HIGH_PERFORMANCE:"Alto Desempenho",POWER_SAVER:"Economia",ULTIMATE:"Desempenho Máx.",UNKNOWN:"—"};function w(t,i=2){return Number(t||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:i,maximumFractionDigits:i})}function W(t,i=1){return Number(t||0).toLocaleString("pt-BR",{minimumFractionDigits:i,maximumFractionDigits:i})}function Te(t){const i=Number(t||0);return i>=1e3?`${W(i/1e3,2)} kW`:`${W(i,0)} W`}function va(t){let i=String(t??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(i)&&(i=`'${i}`),`"${i.replace(/"/g,'""')}"`}function Na(t){return t.asset_type==="MACHINE"?e.jsx(Ms,{size:14}):t.device_type==="PRINTER"?e.jsx(os,{size:14}):t.device_type==="SWITCH"?e.jsx(ia,{size:14}):t.device_type==="ROUTER"||t.device_type==="ACCESS_POINT"?e.jsx(na,{size:14}):t.device_type==="UPS"?e.jsx(zt,{size:14}):e.jsx(cs,{size:14})}function Aa({token:t,units:i=[],currentUser:r,energySyncNonce:C=0,onOpenMachineInMap:T,onOpenEnergySettings:p,onOpenPowerSchedules:_}){var Pe,_e,Ue,Ne,st,H,We;const[g,ie]=l.useState("REAL"),[k,X]=l.useState(30),[Q,ee]=l.useState("ALL"),[te,y]=l.useState("ALL"),[Se,be]=l.useState("UNIT"),[he,A]=l.useState("ALL"),[ce,M]=l.useState(""),[B,j]=l.useState("COST"),[R,se]=l.useState(null),[pe,ae]=l.useState(null),[ne,J]=l.useState(!0),[O,G]=l.useState(""),V=(r==null?void 0:r.role)==="ADMIN_N2",Y=(r==null?void 0:r.role)==="DEMO",Le=l.useCallback(async()=>{if(t){G("");try{const a=te!=="ALL"?Number(te):null,u=[ye.getEnergyOverview(t,{days:k,unitId:a,assetScope:he})];k!==30&&u.push(ye.getEnergyOverview(t,{days:30,unitId:a,assetScope:he}));const[E,v]=await Promise.all(u);se(E),ae(k===30?E:v||null)}catch(a){G(a.message||"Falha ao carregar telemetria de energia.")}finally{J(!1)}}},[t,k,te,he]);l.useEffect(()=>{Le()},[Le,C]);const Be=l.useMemo(()=>{const a=new Map;for(const u of i){const E=Jt(u);a.has(E)||a.set(E,ta(E))}return[...a.entries()].sort((u,E)=>u[0]===$s?1:E[0]===$s?-1:u[1].localeCompare(E[1],"pt-BR",{sensitivity:"base"})).map(([u,E])=>({key:u,label:E}))},[i]),ze=l.useMemo(()=>{const a=Q==="ALL"?i:i.filter(u=>Jt(u)===Q);return gt(a,u=>u.name)},[i,Q]),x=l.useMemo(()=>pa(k===30?R:pe,R,{neighborhoodFilter:Q,unitFilter:te}),[k,R,pe,Q,te]),z=(R==null?void 0:R.real_consumption)||{},U=(R==null?void 0:R.installed_capacity)||{},re=(R==null?void 0:R.settings)||{},d=(R==null?void 0:R.by_unit)||[],S=l.useMemo(()=>Q==="ALL"?d:d.filter(a=>Jt({neighborhood:a.neighborhood})===Q),[d,Q]),me=l.useMemo(()=>new Set(S.map(a=>Number(a.unit_id))),[S]),le=(x==null?void 0:x.byLocality)||[],Re=(R==null?void 0:R.time_series)||[],et=l.useMemo(()=>{var E,v;if(te!=="ALL"){const L=S.find(ge=>Number(ge.unit_id)===Number(te));if(L!=null&&L.is_24h)return"regime 24h";if(((E=L==null?void 0:L.schedule)==null?void 0:E.work_start_hour)!==void 0&&((v=L==null?void 0:L.schedule)==null?void 0:v.work_end_hour)!==void 0)return`${L.schedule.work_start_hour}h–${L.schedule.work_end_hour}h`}const a=re.work_start_hour??7,u=re.work_end_hour??17;return`${a}h–${u}h padrão`},[te,S,re.work_start_hour,re.work_end_hour]),ve=l.useMemo(()=>{const a=[...S];return g==="INSTALLED"?a.sort((u,E)=>E.installed_month_brl-u.installed_month_brl||E.installed_watts-u.installed_watts):a.sort((u,E)=>E.period_cost_brl-u.period_cost_brl||E.live_watts-u.live_watts)},[S,g]),qe=l.useMemo(()=>{const a=[...(R==null?void 0:R.top_consumers)||[]].filter(v=>Q==="ALL"||me.has(Number(v.unit_id))),u=ce.trim().toLowerCase(),E=u?a.filter(v=>[v.name,v.subtitle,v.unit_name,v.sector_name,v.cpu_model,v.inferred_chassis].map(L=>String(L||"").toLowerCase()).join(" ").includes(u)):a;return g==="INSTALLED"?E.sort((v,L)=>B==="WATTS"?L.installed_watts-v.installed_watts:L.installed_month_brl-v.installed_month_brl||L.installed_watts-v.installed_watts):E.sort((v,L)=>B==="WATTS"?L.live_watts-v.live_watts||L.period_cost_brl-v.period_cost_brl:L.period_cost_brl-v.period_cost_brl||L.live_watts-v.live_watts)},[R,ce,B,g,Q,me]),ft=()=>{if(!R)return;const a=g==="INSTALLED"?["Unidade","Bairro","Regime","PCs","Ativos Rede","Potencia Instalada (W)","kWh/Hora","R$/Hora","kWh/Dia","R$/Dia","kWh/Mes","R$/Mes"]:["Unidade","Bairro","Regime","Online/Total PCs","Potencia Agora (W)",`Consumo ${k}d (kWh)`,`Custo ${k}d (R$)`,"Fora Expediente (kWh)","Fora Expediente (R$)"],u=ve.map(N=>{var Oe,de,He,ue;return g==="INSTALLED"?[b(N.unit_name),b(N.neighborhood),N.is_24h?"24h":`${(Oe=N.schedule)==null?void 0:Oe.work_start_hour}h-${(de=N.schedule)==null?void 0:de.work_end_hour}h`,N.total_machines,N.total_network_devices,N.installed_watts,N.installed_hour_kwh,N.installed_hour_brl,N.installed_day_kwh,N.installed_day_brl,N.installed_month_kwh,N.installed_month_brl]:[b(N.unit_name),b(N.neighborhood),N.is_24h?"24h":`${(He=N.schedule)==null?void 0:He.work_start_hour}h-${(ue=N.schedule)==null?void 0:ue.work_end_hour}h`,`${N.online_machines}/${N.total_machines}`,N.live_watts,N.period_kwh,N.period_cost_brl,N.after_hours_kwh,N.after_hours_cost_brl]}),E="\uFEFF"+[a,...u].map(N=>N.map(va).join(";")).join(`\r
`),v=new Blob([E],{type:"text/csv;charset=utf-8;"}),L=URL.createObjectURL(v),ge=document.createElement("a");ge.href=L,ge.download=`pulso-energia-${g.toLowerCase()}-${k}d.csv`,ge.click(),URL.revokeObjectURL(L)},bt=Math.max(.01,...Re.map(a=>Number(a.total_kwh||0))),tt=Math.max(.01,...ve.map(a=>g==="INSTALLED"?Number(a.installed_month_brl||0):Number(a.period_cost_brl||0)||Number(a.live_watts||0)));return e.jsxs(ua,{"data-energy-view":"true",children:[e.jsxs(xa,{children:[e.jsxs(ga,{role:"tablist","aria-label":"Modo de cálculo de energia",children:[e.jsxs("button",{type:"button","data-energy-mode":"REAL",className:g==="REAL"?"active":"",onClick:()=>ie("REAL"),title:"Soma kWh real apenas enquanto cada equipamento permanece ligado (ONLINE)",children:[e.jsx(cs,{size:14})," Consumo real (ligados)"]}),e.jsxs("button",{type:"button","data-energy-mode":"INSTALLED",className:g==="INSTALLED"?"active":"",onClick:()=>ie("INSTALLED"),title:"Estima orçamento de energia considerando toda a frota cadastrada (mesmo desligados)",children:[e.jsx(zt,{size:14})," Projeção por frota (hora / dia / mês)"]})]}),e.jsxs(fa,{children:[g==="REAL"&&e.jsx(Zt,{children:[{d:1,label:"24h"},{d:7,label:"7 dias"},{d:30,label:"30 dias"}].map(a=>e.jsx("button",{type:"button",className:k===a.d?"active":"",onClick:()=>X(a.d),children:a.label},a.d))}),e.jsxs("select",{"aria-label":"Filtrar consumo por localidade",value:Q,onChange:a=>{ee(a.target.value),y("ALL")},children:[e.jsxs("option",{value:"ALL",children:["Todas as localidades (",Be.length,")"]}),Be.map(a=>e.jsx("option",{value:a.key,children:a.label},a.key))]}),e.jsxs("select",{"aria-label":"Filtrar consumo por unidade",value:te,onChange:a=>y(a.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",ze.length,")"]}),ze.map(a=>e.jsx("option",{value:String(a.id),children:b(a.name)},a.id))]}),e.jsxs("select",{"aria-label":"Filtrar tipo de equipamento","data-energy-scope-select":"true",value:he,onChange:a=>A(a.target.value),children:[e.jsx("option",{value:"ALL",children:"PCs + Ativos de Rede"}),e.jsx("option",{value:"MACHINES",children:"Somente PCs (com agente)"}),e.jsx("option",{value:"NETWORK",children:"Somente Impressoras e Rede"})]}),!Y&&e.jsxs($t,{type:"button",onClick:ft,disabled:!R,children:[e.jsx(Mt,{size:13})," CSV"]}),V&&p&&e.jsxs($t,{type:"button",onClick:p,"data-energy-open-settings":"true",children:[e.jsx(sa,{size:13})," Tarifa (",w(re.effective_tariff_brl||1.125,3),"/kWh)"]}),V&&_&&e.jsxs($t,{type:"button",onClick:_,"data-energy-open-shutdown":"true",children:[e.jsx(aa,{size:13})," Desligamento auto"]}),e.jsx($t,{type:"button",onClick:Le,title:"Atualizar dados de energia",children:e.jsx(hs,{size:13})})]})]}),O&&e.jsx(wt,{$tone:"warn",children:e.jsx("span",{children:O})}),ne&&!R?e.jsx(nt,{children:e.jsx(es,{children:e.jsx("span",{style:{fontSize:"0.82rem",color:"#64748B"},children:"Calculando telemetria energética das unidades..."})})}):e.jsxs(e.Fragment,{children:[g==="REAL"&&x&&e.jsxs("div",{"data-energy-quick-summary":"true",style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))",gap:12},children:[e.jsxs("div",{style:{background:"#FFFFFF",border:"1px solid rgba(30, 36, 32, 0.09)",borderLeft:"3px solid #2D6A4F",borderRadius:12,padding:"14px 16px",display:"flex",flexDirection:"column",gap:5},children:[e.jsx("span",{style:{fontSize:"0.73rem",fontWeight:600,color:"#526058"},children:"Gastando agora (Online)"}),e.jsxs("span",{style:{fontFamily:"monospace",fontSize:"1.38rem",fontWeight:700,color:"#1E2420"},children:[w(x.liveCostPerHourBrl),"/hora"]}),e.jsxs("span",{style:{fontSize:"0.72rem",color:"#526058"},children:[e.jsx("strong",{children:x.onlineAssets})," ativos ligados · ",ws(x.liveWatts)," agora"]})]}),e.jsxs("div",{style:{background:"#FFFFFF",border:"1px solid rgba(30, 36, 32, 0.09)",borderLeft:"3px solid #D97706",borderRadius:12,padding:"14px 16px",display:"flex",flexDirection:"column",gap:5},children:[e.jsx("span",{style:{fontSize:"0.73rem",fontWeight:600,color:"#526058"},children:"Ontem (dentro vs fora do expediente)"}),e.jsx("span",{style:{fontFamily:"monospace",fontSize:"1.38rem",fontWeight:700,color:"#1E2420"},children:x.yesterday.hasData?w(x.yesterday.totalBrl):"Sem registro"}),x.yesterday.hasData&&e.jsxs("div",{"aria-hidden":"true",style:{height:6,borderRadius:999,background:"rgba(30,36,32,0.08)",overflow:"hidden",display:"flex"},children:[e.jsx("div",{style:{width:`${x.yesterday.totalKwh>0?x.yesterday.workKwh/x.yesterday.totalKwh*100:100}%`,background:"#2D6A4F"}}),e.jsx("div",{style:{width:`${x.yesterday.totalKwh>0?x.yesterday.afterHoursKwh/x.yesterday.totalKwh*100:0}%`,background:"#D97706"}})]}),e.jsx("span",{style:{fontSize:"0.72rem",color:"#526058"},children:x.yesterday.hasData?e.jsxs(e.Fragment,{children:["Expediente: ",e.jsx("strong",{children:w(x.yesterday.workBrl)})," · Fora:"," ",e.jsx("strong",{style:{color:"#B45309"},children:w(x.yesterday.afterHoursBrl)})]}):"Aguardando fechamento diário desta seleção"})]}),e.jsxs("div",{style:{background:"#FFFFFF",border:"1px solid rgba(30, 36, 32, 0.09)",borderLeft:"3px solid #0F766E",borderRadius:12,padding:"14px 16px",display:"flex",flexDirection:"column",gap:5},children:[e.jsx("span",{style:{fontSize:"0.73rem",fontWeight:600,color:"#526058"},children:"Últimos 7 dias vs semana passada"}),e.jsx("span",{style:{fontFamily:"monospace",fontSize:"1.38rem",fontWeight:700,color:"#1E2420"},children:w(x.thisWeek7d.totalBrl)}),e.jsx("span",{style:{fontSize:"0.72rem",color:"#526058"},children:x.lastWeek7d.hasData?e.jsxs(e.Fragment,{children:["Semana passada: ",e.jsx("strong",{children:w(x.lastWeek7d.totalBrl)}),x.weekDeltaPct!==null&&e.jsxs("strong",{style:{marginLeft:6,color:x.weekDeltaPct<=0?"#2D6A4F":"#B45309"},children:["(",x.weekDeltaPct>0?`+${x.weekDeltaPct}%`:`${x.weekDeltaPct}%`,")"]})]}):"Sem 14 dias completos de histórico ainda"})]}),e.jsxs("div",{style:{background:"#FFFFFF",border:"1px solid rgba(30, 36, 32, 0.09)",borderLeft:"3px solid #64748B",borderRadius:12,padding:"14px 16px",display:"flex",flexDirection:"column",gap:5},children:[e.jsx("span",{style:{fontSize:"0.73rem",fontWeight:600,color:"#526058"},children:"Equipamentos desligados (Off)"}),e.jsx("span",{style:{fontFamily:"monospace",fontSize:"1.38rem",fontWeight:700,color:"#1E2420"},children:w(x.offlineHistoricalCostBrl)}),e.jsxs("span",{style:{fontSize:"0.72rem",color:"#526058"},children:["Gasto deles em ",k===1?"24h":`${k}d`," · ",e.jsx("strong",{children:x.offlineAssets})," off agora (poupam ~",w(x.offlineSavedPerHourBrl),"/h)"]})]})]}),g==="REAL"?e.jsxs(ks,{"data-energy-kpis":"REAL",children:[e.jsxs(ke,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Total no período (",k===1?"24h":`${k}d`,")"]}),e.jsx("span",{className:"k-val",children:w(x?x.periodCostBrl:z.period_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[W(x?x.periodKwh:z.period_kwh,2)," kWh · Projeção ~",w(x?x.projectedMonthCostBrl:z.projected_month_cost_brl),"/mês"]})]}),e.jsxs(ke,{$dot:"#1F7A54",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Dentro do expediente"]}),e.jsx("span",{className:"k-val",children:w(x?x.workCostBrl:Math.max(0,Number(z.period_cost_brl||0)-Number(z.after_hours_cost_brl||0)))}),e.jsxs("span",{className:"k-sub",children:[W(x?x.workKwh:Math.max(0,Number(z.period_kwh||0)-Number(z.after_hours_kwh||0)),2)," kWh · ",et]})]}),e.jsxs(ke,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Fora do expediente"]}),e.jsx("span",{className:"k-val",children:w(x?x.afterHoursCostBrl:z.after_hours_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[W(x?x.afterHoursKwh:z.after_hours_kwh,2)," kWh (",W(x?x.afterHoursPct:z.after_hours_pct,1),"% do consumo)"]})]}),e.jsxs(ke,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Potência online agora"]}),e.jsx("span",{className:"k-val",children:Te(x?x.liveWatts:z.live_watts)}),e.jsx("span",{className:"k-sub",children:x?`${x.onlineMachines}/${x.totalMachines} PCs · ${x.onlineNet}/${x.totalNet} rede`:`${z.online_assets_count||0} ativo(s) ligado(s)`})]}),e.jsxs(ke,{$dot:"#475569",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Tarifa & CO₂"]}),e.jsxs("span",{className:"k-val",children:[W((x?x.periodKwh:Number(z.period_kwh||0))*Number(re.co2_kg_per_kwh||.0385),2)," kg"]}),e.jsxs("span",{className:"k-sub",children:[re.city_name||"Ipojuca - PE"," · ",w(re.effective_tariff_brl||1.125,3),"/kWh"]})]})]}):e.jsxs(ks,{"data-energy-kpis":"INSTALLED",children:[e.jsxs(ke,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Potência da frota"]}),e.jsx("span",{className:"k-val",children:Te(U.total_installed_watts)}),e.jsxs("span",{className:"k-sub",children:[U.total_assets||0," equipamento(s) (",U.machines_count||0," PCs · ",U.network_devices_count||0," rede)"]})]}),e.jsxs(ke,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por hora"]}),e.jsx("span",{className:"k-val",children:w((Pe=U.per_hour)==null?void 0:Pe.cost_brl,3)}),e.jsxs("span",{className:"k-sub",children:[W((_e=U.per_hour)==null?void 0:_e.kwh,3)," kWh/hora (todos em operação)"]})]}),e.jsxs(ke,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por dia"]}),e.jsx("span",{className:"k-val",children:w((Ue=U.per_day)==null?void 0:Ue.cost_brl)}),e.jsxs("span",{className:"k-sub",children:[W((Ne=U.per_day)==null?void 0:Ne.kwh,2)," kWh/dia (conforme expediente de cada unidade)"]})]}),e.jsxs(ke,{$dot:"#0F766E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por mês"]}),e.jsx("span",{className:"k-val",children:w((st=U.per_month)==null?void 0:st.cost_brl)}),e.jsxs("span",{className:"k-sub",children:[W((H=U.per_month)==null?void 0:H.kwh,1)," kWh/mês · ",re.utility_provider||"Neoenergia PE"]})]}),e.jsxs(ke,{$dot:"#475569",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Pegada mensal estimada"]}),e.jsxs("span",{className:"k-val",children:[W((We=U.per_month)==null?void 0:We.co2_kg,1)," kg"]}),e.jsx("span",{className:"k-sub",children:"CO₂ eq./mês (matriz elétrica Brasil · SIN)"})]})]}),g==="REAL"?z.after_hours_cost_brl>0?e.jsxs(wt,{$tone:"warn",children:[e.jsxs("span",{children:[e.jsx(ra,{size:14,style:{verticalAlign:"middle",marginRight:6}}),e.jsx("strong",{children:"Oportunidade de economia:"})," desligando estações ociosas fora do expediente (",et,"), a rede pode economizar aproximadamente"," ",e.jsxs("strong",{children:[w(z.estimated_monthly_savings_brl),"/mês"]})," (",W(z.after_hours_kwh*(k===30?1:30/k),1)," kWh/mês)."]}),e.jsx("span",{style:{fontSize:"0.71rem",opacity:.9},children:"Unidades 24h e switches/roteadores não entram como desperdício."})]}):e.jsx(wt,{$tone:"ok",children:e.jsxs("span",{children:[e.jsx(oa,{size:14,style:{verticalAlign:"middle",marginRight:6}}),e.jsx("strong",{children:"Medição real ativa (amostragem minuto a minuto):"})," soma kWh apenas enquanto cada equipamento permanece ligado (`ONLINE`). Quer simular o orçamento total mesmo com equipamentos desligados? Alterne para"," ",e.jsx("strong",{children:"Projeção por frota (hora / dia / mês)"})," acima."]})}):e.jsx(wt,{$tone:"ok",children:e.jsxs("span",{children:[e.jsx("strong",{children:"Modo Projeção por Frota Cadastrada:"})," calcula o consumo por ",e.jsx("strong",{children:"hora, dia e mês"})," considerando todos os equipamentos cadastrados em cada unidade — ",e.jsx("strong",{children:"mesmo que estejam desligados agora"})," (PCs/impressoras pelo expediente da unidade; switches, roteadores e APs em regime 24h)."]})}),e.jsxs(ba,{children:[e.jsxs(nt,{children:[e.jsx(kt,{children:e.jsxs("div",{children:[e.jsx("h3",{children:g==="REAL"?`Curva de consumo real (${k===1?"últimas 24h":`últimos ${k} dias`})`:"Custo mensal projetado por unidade (R$/mês)"}),e.jsx("span",{className:"sub",children:g==="REAL"?"Separação automática entre expediente e consumo fora do horário":"Baseado na quantidade e perfil de hardware cadastrado em cada unidade"})]})}),e.jsx(es,{children:g==="REAL"?Re.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B",padding:"18px 0"},children:"Aguardando as primeiras amostras horárias das máquinas online. O acumulador registra o consumo a cada 60 segundos automaticamente."}):e.jsxs(_a,{children:[e.jsx("div",{className:"bars",children:Re.slice(-24).map(a=>{const u=Math.max(4,Math.round(a.total_kwh/bt*100)),E=a.total_kwh>0?a.after_hours_kwh/a.total_kwh*u:0,v=Math.max(0,u-E);return e.jsxs("div",{className:"col",title:`${a.label}: ${W(a.total_kwh,3)} kWh (${w(a.cost_brl)}) · Expediente: ${W(a.work_kwh,3)} kWh · Fora: ${W(a.after_hours_kwh,3)} kWh`,children:[E>.5&&e.jsx("div",{className:"seg-after",style:{height:`${E}%`}}),v>.5&&e.jsx("div",{className:"seg-work",style:{height:`${v}%`}})]},a.key)})}),e.jsx("div",{className:"labels",children:Re.slice(-24).map((a,u,E)=>e.jsx("span",{className:"lbl",children:E.length<=12||u%2===0?a.label:""},a.key))}),e.jsxs("div",{className:"legend",children:[e.jsxs("span",{children:[e.jsx("span",{className:"dot",style:{background:"#2D6A4F"}}),"Horário de expediente"]}),e.jsxs("span",{children:[e.jsx("span",{className:"dot",style:{background:"#D97706"}}),"Fora do expediente"]})]})]}):ve.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma unidade cadastrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:ve.slice(0,8).map(a=>{const u=Math.max(4,Math.round(a.installed_month_brl/tt*100));return e.jsxs(ts,{children:[e.jsxs("div",{className:"top",children:[e.jsxs("span",{className:"u-name",children:[b(a.unit_name),a.is_24h?" (24h)":""]}),e.jsxs("span",{className:"u-val",children:[w(a.installed_month_brl),"/mês"]})]}),e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill-work",style:{width:`${u}%`}})}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[a.total_machines," PC(s) · ",a.total_network_devices," rede · ",Te(a.installed_watts)]}),e.jsxs("span",{children:[w(a.installed_hour_brl,3),"/h · ",w(a.installed_day_brl),"/dia"]})]})]},a.unit_id)})})})]}),e.jsxs(nt,{children:[e.jsxs(kt,{children:[e.jsxs("div",{children:[e.jsx("h3",{children:Se==="LOCALITY"?"Consumo por localidade (bairro)":g==="REAL"?"Unidades que mais consomem (real)":"Distribuição por unidade (hora / dia / mês)"}),e.jsxs("span",{className:"sub",children:["Clique em um item para filtrar · Tarifa: ",w(re.effective_tariff_brl||1.125,3),"/kWh"]})]}),e.jsxs(Zt,{children:[e.jsx("button",{type:"button",className:Se==="UNIT"?"active":"",onClick:()=>be("UNIT"),children:"Unidades"}),e.jsx("button",{type:"button",className:Se==="LOCALITY"?"active":"",onClick:()=>be("LOCALITY"),children:"Localidades"})]})]}),e.jsx(es,{children:Se==="LOCALITY"?le.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma localidade encontrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:(()=>{const a=Math.max(.01,...le.map(u=>g==="INSTALLED"?u.installedMonthBrl:u.periodCostBrl||u.liveWatts));return le.slice(0,8).map(u=>{const E=g==="INSTALLED"?u.installedMonthBrl:u.periodCostBrl>0?u.periodCostBrl:u.liveWatts,v=Math.max(3,Math.round(E/a*100)),L=g==="REAL"&&u.periodKwh>0?u.afterHoursKwh/u.periodKwh:0,ge=Math.max(0,v*(1-L)),N=Math.max(0,v*L);return e.jsxs(ts,{onClick:()=>{ee(Q===u.key?"ALL":u.key),y("ALL")},style:{cursor:"pointer"},title:`Clique para filtrar pela localidade ${u.label}`,children:[e.jsxs("div",{className:"top",children:[e.jsx("span",{className:"u-name",children:u.label}),e.jsx("span",{className:"u-val",children:g==="INSTALLED"?`${w(u.installedMonthBrl)}/mês`:`${w(u.periodCostBrl)} · ${w(u.liveCostPerHourBrl)}/h`})]}),e.jsxs("div",{className:"track",children:[e.jsx("div",{className:"fill-work",style:{width:`${ge}%`}}),N>.5&&e.jsx("div",{className:"fill-after",style:{width:`${N}%`}})]}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[u.unitsCount," unidade(s) · ",u.onlineAssets,"/",u.totalAssets," ligados (",ws(u.liveWatts),")"]}),e.jsxs("span",{children:["Fora exp.: ",w(u.afterHoursCostBrl)]})]})]},u.key)})})()}):ve.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma unidade encontrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:ve.slice(0,7).map(a=>{const u=g==="INSTALLED"?a.installed_month_brl:a.period_cost_brl>0?a.period_cost_brl:a.live_watts,E=Math.max(3,Math.round(u/tt*100)),v=g==="REAL"&&a.period_kwh>0?a.after_hours_kwh/a.period_kwh:0,L=Math.max(0,E*(1-v)),ge=Math.max(0,E*v),N=g==="INSTALLED"?a.top_installed_consumer:a.top_consumer,Oe=Number(a.live_watts||0)/1e3*Number(a.effective_tariff_brl||re.effective_tariff_brl||1.125);return e.jsxs(ts,{onClick:()=>y(de=>String(de)===String(a.unit_id)?"ALL":String(a.unit_id)),style:{cursor:"pointer"},title:`Clique para filtrar por ${b(a.unit_name)}`,children:[e.jsxs("div",{className:"top",children:[e.jsxs("span",{className:"u-name",children:[b(a.unit_name),a.is_24h&&e.jsx(lt,{$bg:"rgba(29,78,216,0.1)",$fg:"#1D4ED8",style:{marginLeft:6},children:"24h"})]}),e.jsx("span",{className:"u-val",children:g==="INSTALLED"?`${W(a.installed_month_kwh,1)} kWh/mês`:a.period_cost_brl>0?`${w(a.period_cost_brl)} · ${w(Oe)}/h`:`${w(Oe)}/h (${Te(a.live_watts)})`})]}),e.jsxs("div",{className:"track",children:[e.jsx("div",{className:"fill-work",style:{width:`${L}%`}}),ge>.5&&e.jsx("div",{className:"fill-after",style:{width:`${ge}%`}})]}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[b(a.neighborhood)," ·"," ",g==="INSTALLED"?`${a.total_machines} PC(s) + ${a.total_network_devices} rede`:`${a.online_machines}/${a.total_machines} PCs ligados · ${Te(a.live_watts)}`]}),e.jsx("span",{children:N?`Maior: ${N.name}`:"Sem equipamentos"})]})]},a.unit_id)})})})]})]}),e.jsxs(nt,{"data-energy-units-table":"true",children:[e.jsx(kt,{children:e.jsxs("div",{children:[e.jsx("h3",{children:"Detalhamento energético por unidade"}),e.jsx("span",{className:"sub",children:g==="INSTALLED"?"Projeção de custo por hora, dia e mês com todos os equipamentos cadastrados na unidade":`Medição real acumulada nos últimos ${k===1?"24h":`${k} dias`} + potência atual ligada`})]})}),e.jsx(Ls,{children:e.jsxs(Rs,{children:[e.jsx("thead",{children:g==="INSTALLED"?e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade / Bairro"}),e.jsx("th",{children:"Frota cadastrada"}),e.jsx("th",{children:"Regime"}),e.jsx("th",{className:"num",children:"Potência instalada"}),e.jsx("th",{className:"num",children:"Por hora"}),e.jsx("th",{className:"num",children:"Por dia"}),e.jsx("th",{className:"num",children:"Por mês"}),e.jsx("th",{children:"Maior consumidor"})]}):e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade / Bairro"}),e.jsx("th",{children:"Ligados agora"}),e.jsx("th",{className:"num",children:"Potência agora"}),e.jsxs("th",{className:"num",children:["Consumo (",k===1?"24h":`${k}d`,")"]}),e.jsxs("th",{className:"num",children:["Custo (",k===1?"24h":`${k}d`,")"]}),e.jsx("th",{className:"num",children:"Fora expediente"}),e.jsx("th",{children:"Maior consumidor"})]})}),e.jsx("tbody",{children:ve.map(a=>{var E,v,L;const u=g==="INSTALLED"?a.top_installed_consumer:a.top_consumer;return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:b(a.unit_name)}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:b(a.neighborhood)})]}),g==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsxs("td",{children:[e.jsx("strong",{children:a.total_machines})," PC(s) · ",e.jsx("strong",{children:a.total_network_devices})," rede"]}),e.jsx("td",{children:e.jsx(lt,{$bg:a.is_24h?"rgba(29,78,216,0.1)":"rgba(45,106,79,0.1)",$fg:a.is_24h?"#1D4ED8":"#166534",children:a.is_24h?"24h · 30d/mês":`${(E=a.schedule)==null?void 0:E.work_start_hour}h–${(v=a.schedule)==null?void 0:v.work_end_hour}h (${(L=a.schedule)==null?void 0:L.days_per_month}d/mês)`})}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:Te(a.installed_watts)})}),e.jsxs("td",{className:"num",children:[e.jsx("div",{children:w(a.installed_hour_brl,3)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[W(a.installed_hour_kwh,3)," kWh"]})]}),e.jsxs("td",{className:"num",children:[e.jsx("div",{children:w(a.installed_day_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[W(a.installed_day_kwh,2)," kWh"]})]}),e.jsxs("td",{className:"num",children:[e.jsx("strong",{style:{color:"#166534"},children:w(a.installed_month_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[W(a.installed_month_kwh,1)," kWh"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("td",{children:[e.jsx("strong",{children:a.online_machines}),"/",a.total_machines," PCs ·"," ",e.jsx("strong",{children:a.online_network_devices}),"/",a.total_network_devices," rede"]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:Te(a.live_watts)})}),e.jsxs("td",{className:"num",children:[W(a.period_kwh,2)," kWh"]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:w(a.period_cost_brl)})}),e.jsxs("td",{className:"num",children:[e.jsx("span",{style:{color:a.after_hours_cost_brl>0?"#B45309":"#64748B",fontWeight:600},children:w(a.after_hours_cost_brl)}),a.after_hours_pct>0&&e.jsxs("div",{style:{fontSize:"0.67rem",color:"#B45309"},children:[W(a.after_hours_pct,1),"%"]})]})]}),e.jsx("td",{children:u?e.jsxs("span",{style:{fontSize:"0.74rem",fontWeight:600},children:[u.name," ",e.jsxs("span",{style:{fontFamily:"monospace",color:"#64748B",fontWeight:500},children:["(",Te(g==="INSTALLED"?u.installed_watts:u.live_watts),")"]})]}):e.jsx("span",{style:{color:"#94A3B8"},children:"—"})})]},a.unit_id)})})]})})]}),e.jsxs(nt,{"data-energy-consumers-table":"true",children:[e.jsxs(kt,{children:[e.jsxs("div",{children:[e.jsxs("h3",{children:["Equipamentos que mais consomem energia (",qe.length,")"]}),e.jsx("span",{className:"sub",children:"Identifique quais computadores, impressoras ou switches mais puxam potência e pesam na fatura"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[e.jsxs(ja,{children:[e.jsx("span",{className:"ico",children:e.jsx(rs,{size:13})}),e.jsx("input",{type:"text",placeholder:"Buscar máquina, CPU, unidade ou ativo...",value:ce,onChange:a=>M(a.target.value)})]}),e.jsxs(Zt,{children:[e.jsx("button",{type:"button",className:B==="COST"?"active":"",onClick:()=>j("COST"),children:"Maior custo"}),e.jsx("button",{type:"button",className:B==="WATTS"?"active":"",onClick:()=>j("WATTS"),children:"Maior potência (W)"})]})]})]}),e.jsx(Ls,{children:qe.length===0?e.jsx("div",{style:{padding:28,textAlign:"center",fontSize:"0.8rem",color:"#64748B"},children:"Nenhum equipamento encontrado para os filtros aplicados."}):e.jsxs(Rs,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Equipamento / Hardware"}),e.jsx("th",{children:"Unidade & Setor"}),e.jsx("th",{children:"Perfil & Origem"}),e.jsx("th",{className:"num",children:g==="INSTALLED"?"Potência típica":"Potência agora"}),g==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsx("th",{className:"num",children:"Por hora"}),e.jsx("th",{className:"num",children:"Por dia"}),e.jsx("th",{className:"num",children:"Por mês"})]}):e.jsxs(e.Fragment,{children:[e.jsxs("th",{className:"num",children:["Consumo (",k===1?"24h":`${k}d`,")"]}),e.jsxs("th",{className:"num",children:["Custo (",k===1?"24h":`${k}d`,")"]}),e.jsx("th",{className:"num",children:"Fora expediente"})]})]})}),e.jsx("tbody",{children:qe.slice(0,40).map(a=>{const u=a.asset_type==="MACHINE"&&T,E=a.power_plan==="HIGH_PERFORMANCE"||a.power_plan==="ULTIMATE";return e.jsxs("tr",{className:u?"clickable":"",onClick:()=>{u&&T(a.asset_id)},children:[e.jsx("td",{children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:9},children:[e.jsx("span",{style:{width:28,height:28,borderRadius:7,background:a.is_online?"rgba(45,106,79,0.1)":"rgba(100,116,139,0.1)",color:a.is_online?"#2D6A4F":"#64748B",display:"inline-flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:Na(a)}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontWeight:700,display:"flex",alignItems:"center",gap:6},children:[e.jsx("span",{children:a.name}),e.jsx(lt,{$bg:a.is_online?"rgba(31,122,84,0.11)":"rgba(100,116,139,0.12)",$fg:a.is_online?"#166534":"#475569",children:a.is_online?"Ligado":"Desligado"})]}),e.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[a.subtitle||"—",a.cpu_tdp_watts?` · TDP ${a.cpu_tdp_watts}W`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:b(a.unit_name)}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B",display:"flex",alignItems:"center",gap:3},children:a.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(Ft,{size:10})," ",b(a.sector_name)]}):"—"})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",gap:5,flexWrap:"wrap"},children:[e.jsx(lt,{$bg:"rgba(30,36,32,0.06)",$fg:"#334155",children:ya[a.inferred_chassis]||a.inferred_chassis}),E&&e.jsx(lt,{$bg:"rgba(217,119,6,0.14)",$fg:"#92400E",title:"Plano Windows em Alto Desempenho consome mais em ociosidade",children:Sa[a.power_plan]})]}),e.jsx("div",{style:{fontSize:"0.68rem",color:"#64748B",marginTop:2},children:Ea[a.estimation_source]||a.estimation_source})]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:Te(g==="INSTALLED"?a.installed_watts:a.live_watts)})}),g==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsx("td",{className:"num",children:w(a.installed_hour_brl,3)}),e.jsx("td",{className:"num",children:w(a.installed_day_brl)}),e.jsxs("td",{className:"num",children:[e.jsx("strong",{style:{color:"#166534"},children:w(a.installed_month_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[W(a.installed_month_kwh,1)," kWh"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("td",{className:"num",children:[e.jsxs("div",{children:[W(a.period_kwh,2)," kWh"]}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[W(a.online_hours,1),"h ligado"]})]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:w(a.period_cost_brl)})}),e.jsx("td",{className:"num",children:e.jsx("span",{style:{color:a.after_hours_cost_brl>0?"#B45309":"#64748B",fontWeight:600},children:w(a.after_hours_cost_brl)})})]})]},`${a.asset_type}-${a.asset_id}`)})})]})})]})]})]})}const $a=m.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,wa=m.section`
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
`,ka=m.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,La=m.div`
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
`,Ra=m.div`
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
`,Ca=m.button`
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
`,Da=m.div`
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
`,Ta=m.button`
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
`,Ia=m.div`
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
`,Pa=m.section`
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
`,Me=m.div`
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
`,Oa=m.div`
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
`,Fa=m.span`
  display: inline-block;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 700;
  margin: 0 4px 3px 0;
  background: ${({$tone:t})=>t==="crit"?"rgba(200, 30, 30, 0.11)":"rgba(217, 119, 6, 0.13)"};
  color: ${({$tone:t})=>t==="crit"?"#991B1B":"#92400E"};
`,Ma=m.div`
  padding: 9px 13px;
  border-radius: 7px;
  font-size: 0.77rem;
  font-weight: 600;
  background: ${({$err:t})=>t?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.10)"};
  color: ${({$err:t})=>t?"#991B1B":"#166534"};
  border: 1px solid ${({$err:t})=>t?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,Ba=[{key:"SLA",label:"1. SLA & Disponibilidade"},{key:"ENERGY",label:"2. Consumo de Energia"},{key:"PRINTING",label:"3. Auditoria de Impressões (LGPD)"},{key:"INVENTORY",label:"4. Inventário Crítico & Produtividade TI"}];function q(t,i=2){return Number(t||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:i,maximumFractionDigits:i})}function Ee(t,i=1){return Number(t||0).toLocaleString("pt-BR",{minimumFractionDigits:i,maximumFractionDigits:i})}function Bt(t){if(!t)return"—";const i=new Date(t);return Number.isNaN(i.getTime())?String(t):i.toLocaleDateString("pt-BR",{timeZone:"America/Recife"})}function zs(t){if(!t)return"—";const i=new Date(t);return Number.isNaN(i.getTime())?String(t):i.toLocaleString("pt-BR",{timeZone:"America/Recife"})}function D(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const za={PRINTER:"Impressora",SWITCH:"Switch",ROUTER:"Roteador",ACCESS_POINT:"Access Point",UPS:"Nobreak",OTHER:"Rede"};function Us(t){return t.asset_type==="MACHINE"?ps(t.inferred_chassis||t.chassis_type||"DESKTOP"):za[String(t.device_type||"").toUpperCase()]||"Rede"}function Ua(t,i){var A,ce,M,B;const r=new Set(i),C=t.sla||{},T=t.energy||{},p=t.printing||{},_=t.inventory_support||{},g=_.chassis_breakdown||{},k=(t.by_unit_consolidated||[]).map(j=>`<tr>
        <td><strong>${D(b(j.unit_name))}</strong></td>
        <td>${D(b(j.neighborhood))}</td>
        <td class="num">${j.online_machines}/${j.total_machines}</td>
        <td class="num">${j.desktops_count||0}D · ${j.laptops_count||0}NB${j.other_chassis_count?` · ${j.other_chassis_count}O`:""}</td>
        <td class="num">${j.online_network_devices}/${j.total_network_devices}</td>
        <td class="num">${Ee(j.availability_pct,1)}%</td>
        <td class="num">${D(q(j.energy_real_brl))}</td>
        <td class="num">${D(q(j.energy_installed_month_brl))}</td>
        <td class="num">${Number(j.printed_pages||0).toLocaleString("pt-BR")}</td>
        <td class="num">${j.open_alerts}</td>
      </tr>`).join(""),X=r.has("SLA")?`<section class="block">
        <h2>1. SLA, Disponibilidade e Consolidado por Unidade</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Disponibilidade Geral</span><strong>${Ee(C.overall_availability_pct,1)}%</strong></div>
          <div class="kpi"><span>Frota (Desktop × Notebook)</span><strong>${g.desktops||0} Desk · ${g.laptops||0} Note</strong></div>
          <div class="kpi"><span>Ativos de Rede Online</span><strong>${C.online_network_devices||0} / ${C.total_network_devices||0}</strong></div>
          <div class="kpi"><span>Alertas Abertos / Inativos &gt;24h</span><strong>${C.open_alerts||0} / ${C.inactive_24h_count||0}</strong></div>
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
      </section>`:"",Q=(T.top_consumers||[]).slice(0,12).map(j=>`<tr>
        <td><strong>${D(b(j.name))}</strong></td>
        <td>${D(b(j.unit_name))}</td>
        <td>${D(Us(j))}</td>
        <td class="num">${Math.round(Number(j.live_watts||0))} W</td>
        <td class="num">${Ee(j.period_kwh,2)} kWh</td>
        <td class="num">${D(q(j.period_cost_brl))}</td>
      </tr>`).join(""),ee=r.has("ENERGY")?`<section class="block">
        <h2>2. Consumo de Energia Elétrica (${D(T.city_name||"Ipojuca - PE")} · ${D(T.utility_provider||"Neoenergia Pernambuco")})</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Consumo Real (Ligados)</span><strong>${Ee(T.real_kwh,2)} kWh (${D(q(T.real_cost_brl))})</strong></div>
          <div class="kpi"><span>Fora do Expediente</span><strong>${D(q(T.after_hours_cost_brl))}</strong></div>
          <div class="kpi"><span>Frota Instalada (Dia / Mês)</span><strong>${D(q(T.installed_day_brl))} / ${D(q(T.installed_month_brl))}</strong></div>
          <div class="kpi"><span>Tarifa Efetiva / CO₂</span><strong>${D(q(T.effective_tariff_brl,3))}/kWh · ${Ee(T.co2_kg,2)} kg</strong></div>
        </div>
        <table>
          <thead><tr><th>Equipamento</th><th>Unidade</th><th>Tipo</th><th class="num">Potência</th><th class="num">kWh Período</th><th class="num">Custo Real</th></tr></thead>
          <tbody>${Q||'<tr><td colspan="6">Sem registros energéticos no período.</td></tr>'}</tbody>
        </table>
      </section>`:"",te=(p.by_printer||[]).slice(0,15).map(j=>`<tr>
        <td><strong>${D(b(j.name))}</strong></td>
        <td>${D(b(j.unit_name))}</td>
        <td>${D(j.address)}</td>
        <td class="num">${j.min_toner_pct!==null&&j.min_toner_pct!==void 0?`${j.min_toner_pct}%`:"—"}</td>
        <td class="num">${j.jobs_count}</td>
        <td class="num">${Number(j.pages_total||0).toLocaleString("pt-BR")}</td>
        <td class="num"><strong>${Number(j.snmp_pages_period||0).toLocaleString("pt-BR")}</strong></td>
      </tr>`).join(""),y=(p.by_user||[]).slice(0,15).map(j=>`<tr>
        <td><strong>${D(j.user_name)}</strong></td>
        <td>${D((j.machines||[]).join(", ")||"—")}</td>
        <td class="num">${j.jobs_count}</td>
        <td class="num"><strong>${Number(j.pages_total||0).toLocaleString("pt-BR")}</strong></td>
      </tr>`).join(""),Se=r.has("PRINTING")?`<section class="block">
        <h2>3. Auditoria de Impressões (LGPD — Sem Coleta de Nomes de Documentos)</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Auditado (Agentes)</span><strong>${Number(p.total_pages||0).toLocaleString("pt-BR")}</strong></div>
          <div class="kpi"><span>Real Impressoras (SNMP)</span><strong>${Number(p.total_snmp_pages||0).toLocaleString("pt-BR")}</strong></div>
          <div class="kpi"><span>Trabalhos Impressos</span><strong>${Number(p.total_jobs||0).toLocaleString("pt-BR")}</strong></div>
          <div class="kpi"><span>Usuários Auditados / Falhas</span><strong>${p.unique_users||0} / ${p.total_errors||0}</strong></div>
        </div>
        <h3>Por Impressora</h3>
        <table>
          <thead><tr><th>Impressora</th><th>Unidade</th><th>Endereço</th><th class="num">Toner Mín.</th><th class="num">Trabalhos</th><th class="num">Agentes</th><th class="num">Período (SNMP)</th></tr></thead>
          <tbody>${te||'<tr><td colspan="7">Sem impressões auditadas no período.</td></tr>'}</tbody>
        </table>
        <h3>Por Usuário</h3>
        <table>
          <thead><tr><th>Usuário</th><th>Estações</th><th class="num">Trabalhos</th><th class="num">Páginas</th></tr></thead>
          <tbody>${y||'<tr><td colspan="4">Sem impressões por usuário no período.</td></tr>'}</tbody>
        </table>
      </section>`:"",be=(_.critical_machines||[]).slice(0,20).map(j=>`<tr>
        <td><strong>${D(j.hostname)}</strong></td>
        <td>${D(j.chassis_label||ps(j.chassis_type))}</td>
        <td>${D(b(j.unit_name))}</td>
        <td class="num">${j.ram_gb} GB</td>
        <td class="num">${j.disk_usage_pct}%</td>
        <td>${D((j.hardware_flags||[]).join(" · "))}</td>
      </tr>`).join(""),he=r.has("INVENTORY")?`<section class="block">
        <h2>4. Inventário Crítico &amp; Produtividade da Equipe de TI</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Composição da Frota</span><strong>${g.desktops||0} Desktops · ${g.laptops||0} Notebooks</strong></div>
          <div class="kpi"><span>Acessos Remotos / Tarefas / Chat</span><strong>${_.remote_sessions_count||0} / ${_.remote_tasks_count||0} / ${_.chat_messages_count||0}</strong></div>
          <div class="kpi"><span>Desligamentos Auto / Adiamentos</span><strong>${_.auto_shutdowns_count||0} / ${_.user_defers_count||0}</strong></div>
          <div class="kpi"><span>Estações com Alerta Hardware</span><strong>${_.critical_hardware_count||0}</strong></div>
        </div>
        <table>
          <thead><tr><th>Estação</th><th>Tipo</th><th>Unidade</th><th class="num">RAM</th><th class="num">Disco</th><th>Pontos de Atenção</th></tr></thead>
          <tbody>${be||'<tr><td colspan="6">Nenhuma estação com hardware crítico detectado.</td></tr>'}</tbody>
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
      <div class="sub">Prefeitura do Ipojuca · Secretaria Municipal de Saúde · Escopo: <strong>${D(b((A=t.filters)==null?void 0:A.scope_label))}</strong></div>
    </div>
    <div class="meta">
      <div><strong>Período:</strong> ${D((ce=t.period)==null?void 0:ce.label)} (${D(Bt((M=t.period)==null?void 0:M.start_iso))} a ${D(Bt((B=t.period)==null?void 0:B.end_iso))})</div>
      <div><strong>Emitido em:</strong> ${D(zs(t.generated_at))}</div>
      <div><strong>Responsável:</strong> ${D(t.generated_by)}</div>
    </div>
  </header>
  ${X}
  ${ee}
  ${Se}
  ${he}
  <footer>
    <span>Documento institucional gerado pelo Pulso RMM · Conformidade LGPD (sem coleta de conteúdo/títulos de documentos).</span>
    <span>Prefeitura do Ipojuca - PE</span>
  </footer>
</body>
</html>`}function Wa({token:t,units:i=[]}){var Be,ze,x,z,U,re;const[r,C]=l.useState("30D"),[T,p]=l.useState(""),[_,g]=l.useState(""),[ie,k]=l.useState("ALL"),[X,Q]=l.useState("ALL"),[ee,te]=l.useState(["SLA","ENERGY","PRINTING","INVENTORY"]),[y,Se]=l.useState(null),[be,he]=l.useState(!0),[A,ce]=l.useState(!1),[M,B]=l.useState(null),j=l.useMemo(()=>{const d=new Set;for(const S of i)S.neighborhood&&d.add(b(S.neighborhood));return[...d].sort(Bs)},[i]),R=l.useMemo(()=>{const d=ie==="ALL"?i:i.filter(S=>b(S.neighborhood||"").toLowerCase()===ie.toLowerCase());return gt(d,S=>S.name)},[i,ie]),se=l.useCallback(async()=>{if(t){he(!0),B(null);try{const d=await ye.getExecutiveReport(t,{preset:r,startDate:r==="CUSTOM"?T:null,endDate:r==="CUSTOM"?_:null,unitId:X,neighborhood:ie});Se(d)}catch(d){B({err:!0,text:d.message||"Falha ao consolidar relatório executivo."})}finally{he(!1)}}},[t,r,T,_,X,ie]);l.useEffect(()=>{r==="CUSTOM"&&(!T||!_)||se()},[se,r,T,_]);function pe(d){te(S=>S.includes(d)?S.length===1?S:S.filter(me=>me!==d):[...S,d])}async function ae(){if(!(!t||A)){ce(!0),B(null);try{const{blob:d,filename:S}=await ye.downloadExecutiveReportXlsx(t,{preset:r,startDate:r==="CUSTOM"?T:null,endDate:r==="CUSTOM"?_:null,unitId:X,neighborhood:ie,sections:ee}),me=window.URL.createObjectURL(d),le=document.createElement("a");le.href=me,le.download=S,document.body.appendChild(le),le.click(),le.remove(),setTimeout(()=>window.URL.revokeObjectURL(me),5e3),B({err:!1,text:`Planilha Excel (${S}) gerada e registrada na trilha de auditoria.`})}catch(d){B({err:!0,text:d.message||"Falha ao exportar Excel (.xlsx)."})}finally{ce(!1)}}}async function ne(){var me,le;if(!y)return;B(null);try{await ye.auditExecutiveReportExport(t,{format:"PDF",preset:((me=y.period)==null?void 0:me.preset)||r,scope:((le=y.filters)==null?void 0:le.scope_label)||"Rede completa",sections:ee})}catch{}const d=Ua(y,ee),S=window.open("","_blank","width=960,height=760");if(!S){B({err:!0,text:"Permita pop-ups no navegador para abrir a visualização de impressão PDF A4."});return}S.document.open(),S.document.write(d),S.document.close(),S.focus(),setTimeout(()=>{try{S.print()}catch{}},350),B({err:!1,text:"Relatório A4 institucional pronto para salvar em PDF (registrado em auditoria)."})}const J=(y==null?void 0:y.sla)||{},O=(y==null?void 0:y.energy)||{},G=(y==null?void 0:y.printing)||{},V=(y==null?void 0:y.inventory_support)||{},Y=V.chassis_breakdown||{},Le=(y==null?void 0:y.by_unit_consolidated)||[];return e.jsxs($a,{"data-executive-reports":"true",children:[e.jsxs(wa,{children:[e.jsxs(ka,{children:[e.jsxs(La,{children:[e.jsxs("label",{children:["Período",e.jsxs("select",{"data-report-filter":"preset",value:r,onChange:d=>C(d.target.value),children:[e.jsx("option",{value:"TODAY",children:"Últimas 24 horas"}),e.jsx("option",{value:"7D",children:"Últimos 7 dias"}),e.jsx("option",{value:"30D",children:"Últimos 30 dias"}),e.jsx("option",{value:"CURRENT_MONTH",children:"Mês atual"}),e.jsx("option",{value:"PREVIOUS_MONTH",children:"Mês anterior"}),e.jsx("option",{value:"CUSTOM",children:"Personalizado"})]})]}),r==="CUSTOM"&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Data inicial",e.jsx("input",{type:"date",value:T,onChange:d=>p(d.target.value)})]}),e.jsxs("label",{children:["Data final",e.jsx("input",{type:"date",value:_,onChange:d=>g(d.target.value)})]})]}),e.jsxs("label",{children:["Bairro / Distrito",e.jsxs("select",{"data-report-filter":"neighborhood",value:ie,onChange:d=>{k(d.target.value),Q("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todos os bairros"}),j.map(d=>e.jsx("option",{value:d,children:d},d))]})]}),e.jsxs("label",{children:["Unidade de saúde",e.jsxs("select",{"data-report-filter":"unit",value:X,onChange:d=>Q(d.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",R.length,")"]}),R.map(d=>e.jsx("option",{value:d.id,children:b(d.name)},d.id))]})]})]}),e.jsxs(Ra,{children:[e.jsx(Cs,{type:"button",onClick:se,disabled:be,title:"Recarregar relatório",children:e.jsx(hs,{size:14})}),e.jsxs(Cs,{type:"button","data-report-export":"PDF",disabled:!y||be,onClick:ne,children:[e.jsx(os,{size:14}),e.jsx("span",{children:"Exportar PDF (A4)"})]}),e.jsxs(Ca,{type:"button","data-report-export":"XLSX",disabled:!y||be||A,onClick:ae,children:[e.jsx(Mt,{size:14}),e.jsx("span",{children:A?"Gerando Excel...":"Exportar Excel (.xlsx)"})]})]})]}),e.jsxs(Da,{children:[e.jsx("span",{className:"sec-title",children:"Seções incluídas no relatório:"}),Ba.map(d=>{const S=ee.includes(d.key);return e.jsxs(Ta,{type:"button","data-report-section":d.key,$active:S,onClick:()=>pe(d.key),children:[e.jsx("span",{children:S?"✓":"+"}),e.jsx("span",{children:d.label})]},d.key)})]})]}),M&&e.jsx(Ma,{$err:M.err,children:M.text}),be&&!y?e.jsx(dt,{children:e.jsx(ct,{children:e.jsx("span",{style:{fontSize:"0.82rem",color:"#64748B"},children:"Consolidando indicadores executivos da Secretaria de Saúde..."})})}):y?e.jsxs(e.Fragment,{children:[e.jsxs(Ia,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:["Relatório Executivo — ",b((Be=y.filters)==null?void 0:Be.scope_label)]}),e.jsxs("p",{children:["Período: ",e.jsx("strong",{children:(ze=y.period)==null?void 0:ze.label})," (",Bt((x=y.period)==null?void 0:x.start_iso)," a"," ",Bt((z=y.period)==null?void 0:z.end_iso),") · ",((U=y.filters)==null?void 0:U.units_count)||0," unidade(s) consolidada(s)"]})]}),e.jsxs("div",{className:"meta-right",children:[e.jsxs("span",{children:["Emitido por ",e.jsx("strong",{children:b(y.generated_by)})]}),e.jsx("span",{children:zs(y.generated_at)})]})]}),e.jsxs(Pa,{children:[e.jsxs(Lt,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Disponibilidade Geral"]}),e.jsxs("span",{className:"k-val",children:[Ee(J.overall_availability_pct,1),"%"]}),e.jsxs("span",{className:"k-sub",children:[Y.desktops||0," Desk · ",Y.laptops||0," Note · ",J.online_network_devices||0,"/",J.total_network_devices||0," Rede"]})]}),e.jsxs(Lt,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Energia Real / Frota Mês"]}),e.jsx("span",{className:"k-val",children:q(O.real_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[Ee(O.real_kwh,1)," kWh · Frota: ",q(O.installed_month_brl),"/mês"]})]}),e.jsxs(Lt,{$dot:"#7C3AED",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Páginas Impressas (LGPD)"]}),e.jsx("span",{className:"k-val",children:Number(G.total_pages||0).toLocaleString("pt-BR")}),e.jsxs("span",{className:"k-sub",children:[G.total_jobs||0," trabalho(s) · ",G.unique_users||0," usuário(s)"]})]}),e.jsxs(Lt,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Produtividade TI & Críticos"]}),e.jsx("span",{className:"k-val",children:(V.remote_sessions_count||0)+(V.remote_tasks_count||0)+(V.chat_messages_count||0)}),e.jsxs("span",{className:"k-sub",children:[V.critical_hardware_count||0," estação(ões) com alerta de hardware"]})]})]}),ee.includes("SLA")&&e.jsxs(dt,{"data-report-preview":"SLA",children:[e.jsxs(Rt,{children:[e.jsxs("h3",{children:[e.jsx(cs,{size:15})," 1. SLA, Disponibilidade e Consolidado por Unidade"]}),e.jsxs("span",{className:"tag",children:[J.open_alerts||0," alerta(s) aberto(s) · ",J.inactive_24h_count||0," inativo(s) >24h"]})]}),e.jsx(ct,{children:e.jsx(ht,{children:e.jsxs(pt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade de saúde"}),e.jsx("th",{children:"Bairro"}),e.jsx("th",{className:"num",children:"PCs Online"}),e.jsx("th",{className:"num",children:"Desk / Note"}),e.jsx("th",{className:"num",children:"Rede Online"}),e.jsx("th",{className:"num",children:"Disp."}),e.jsx("th",{className:"num",children:"Energia Real"}),e.jsx("th",{className:"num",children:"Frota / Mês"}),e.jsx("th",{className:"num",children:"Páginas"}),e.jsx("th",{className:"num",children:"Alertas"})]})}),e.jsx("tbody",{children:Le.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:10,style:{textAlign:"center",color:"#64748B",padding:18},children:"Nenhuma unidade encontrada para o filtro selecionado."})}):Le.map(d=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:b(d.unit_name)}),e.jsx("td",{style:{color:"#64748B"},children:b(d.neighborhood)}),e.jsxs("td",{className:"num",children:[d.online_machines,"/",d.total_machines]}),e.jsxs("td",{className:"num",children:[d.desktops_count||0,"D · ",d.laptops_count||0,"NB",d.other_chassis_count?` · ${d.other_chassis_count}O`:""]}),e.jsxs("td",{className:"num",children:[d.online_network_devices,"/",d.total_network_devices]}),e.jsxs("td",{className:"num",style:{fontWeight:700,color:d.availability_pct>=90?"#166534":"#B45309"},children:[Ee(d.availability_pct,1),"%"]}),e.jsx("td",{className:"num",children:q(d.energy_real_brl)}),e.jsx("td",{className:"num",children:q(d.energy_installed_month_brl)}),e.jsx("td",{className:"num",children:Number(d.printed_pages||0).toLocaleString("pt-BR")}),e.jsx("td",{className:"num",children:d.open_alerts})]},d.unit_id))})]})})})]}),ee.includes("ENERGY")&&e.jsxs(dt,{"data-report-preview":"ENERGY",children:[e.jsxs(Rt,{children:[e.jsxs("h3",{children:[e.jsx(zt,{size:15})," 2. Consumo de Energia Elétrica (Real + Projeção da Frota Instalada)"]}),e.jsxs("span",{className:"tag",children:[b(O.city_name)," · ",q(O.effective_tariff_brl,3),"/kWh"]})]}),e.jsxs(ct,{children:[e.jsxs(Ds,{children:[e.jsxs(Me,{children:[e.jsx("span",{className:"ms-lbl",children:"Potência Instantânea"}),e.jsxs("strong",{className:"ms-val",children:[Math.round(Number(O.live_watts||0))," W"]}),e.jsx("span",{className:"ms-hint",children:"Equipamentos online agora"})]}),e.jsxs(Me,{children:[e.jsxs("span",{className:"ms-lbl",children:["Consumo Real (",(re=y.period)==null?void 0:re.label,")"]}),e.jsx("strong",{className:"ms-val",children:q(O.real_cost_brl)}),e.jsxs("span",{className:"ms-hint",children:[Ee(O.real_kwh,2)," kWh · ",Ee(O.co2_kg,2)," kg CO₂"]})]}),e.jsxs(Me,{children:[e.jsx("span",{className:"ms-lbl",children:"Gasto Fora do Expediente"}),e.jsx("strong",{className:"ms-val",children:q(O.after_hours_cost_brl)}),e.jsxs("span",{className:"ms-hint",children:["Economia potencial: ",q(O.estimated_monthly_savings_brl),"/mês"]})]}),e.jsxs(Me,{children:[e.jsx("span",{className:"ms-lbl",children:"Frota Instalada (Hora / Dia / Mês)"}),e.jsxs("strong",{className:"ms-val",children:[q(O.installed_month_brl),"/mês"]}),e.jsxs("span",{className:"ms-hint",children:[q(O.installed_hour_brl),"/h · ",q(O.installed_day_brl),"/dia"]})]})]}),(O.top_consumers||[]).length>0&&e.jsx(ht,{children:e.jsxs(pt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Top Consumidores (PCs e Ativos de Rede)"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{children:"Categoria"}),e.jsx("th",{className:"num",children:"Potência"}),e.jsx("th",{className:"num",children:"kWh Período"}),e.jsx("th",{className:"num",children:"Custo Real"})]})}),e.jsx("tbody",{children:O.top_consumers.slice(0,10).map((d,S)=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:b(d.name)}),e.jsx("td",{style:{color:"#64748B"},children:b(d.unit_name)}),e.jsx("td",{children:Us(d)}),e.jsxs("td",{className:"num",children:[Math.round(Number(d.live_watts||0))," W"]}),e.jsx("td",{className:"num",children:Ee(d.period_kwh,2)}),e.jsx("td",{className:"num",style:{fontWeight:700},children:q(d.period_cost_brl)})]},`${d.asset_type}-${d.id||S}`))})]})})]})]}),ee.includes("PRINTING")&&e.jsxs(dt,{"data-report-preview":"PRINTING",children:[e.jsxs(Rt,{children:[e.jsxs("h3",{children:[e.jsx(os,{size:15})," 3. Auditoria de Impressões por Impressora e Usuário"]}),e.jsxs("span",{className:"tag",children:[e.jsx(is,{size:11,style:{verticalAlign:"middle",marginRight:4}}),"LGPD · Sem coleta de títulos de documentos"]})]}),e.jsx(ct,{children:e.jsxs(Oa,{children:[e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:"0.75rem",fontWeight:700,marginBottom:6,color:"#475569"},children:["Ranking por Impressora (",(G.by_printer||[]).length,")"]}),e.jsx(ht,{children:e.jsxs(pt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Impressora"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{className:"num",children:"Toner"}),e.jsx("th",{className:"num",children:"Agentes"}),e.jsx("th",{className:"num",children:"Real (SNMP)"})]})}),e.jsx("tbody",{children:(G.by_printer||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:5,style:{textAlign:"center",color:"#64748B",padding:14},children:"Sem impressões registradas no período."})}):G.by_printer.slice(0,10).map((d,S)=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:b(d.name)}),e.jsx("td",{style:{color:"#64748B"},children:b(d.unit_name)}),e.jsx("td",{className:"num",children:d.min_toner_pct!==null&&d.min_toner_pct!==void 0?`${d.min_toner_pct}%`:"—"}),e.jsx("td",{className:"num",children:Number(d.pages_total||0).toLocaleString("pt-BR")}),e.jsx("td",{className:"num",style:{fontWeight:700},children:Number(d.snmp_pages_period||0).toLocaleString("pt-BR")})]},`${d.device_id||d.name}-${S}`))})]})})]}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:"0.75rem",fontWeight:700,marginBottom:6,color:"#475569"},children:["Ranking por Usuário (",(G.by_user||[]).length,")"]}),e.jsx(ht,{children:e.jsxs(pt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Usuário"}),e.jsx("th",{children:"Estações"}),e.jsx("th",{className:"num",children:"Trab."}),e.jsx("th",{className:"num",children:"Páginas"})]})}),e.jsx("tbody",{children:(G.by_user||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:4,style:{textAlign:"center",color:"#64748B",padding:14},children:"Sem usuários auditados no período."})}):G.by_user.slice(0,10).map(d=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:d.user_name}),e.jsx("td",{style:{color:"#64748B"},children:(d.machines||[]).join(", ")||"—"}),e.jsx("td",{className:"num",children:d.jobs_count}),e.jsx("td",{className:"num",style:{fontWeight:700},children:Number(d.pages_total||0).toLocaleString("pt-BR")})]},d.user_name))})]})})]})]})})]}),ee.includes("INVENTORY")&&e.jsxs(dt,{"data-report-preview":"INVENTORY",children:[e.jsxs(Rt,{children:[e.jsxs("h3",{children:[e.jsx(Ms,{size:15})," 4. Inventário Crítico & Produtividade da Equipe de TI"]}),e.jsxs("span",{className:"tag",children:[e.jsx(ns,{size:11,style:{verticalAlign:"middle",marginRight:4}}),Y.desktops||0," Desktop(s) · ",Y.laptops||0," Notebook(s)",(Y.mini_pcs||0)+(Y.all_in_ones||0)+(Y.servers||0)>0?` · ${(Y.mini_pcs||0)+(Y.all_in_ones||0)+(Y.servers||0)} outro(s)`:""]})]}),e.jsxs(ct,{children:[e.jsxs(Ds,{children:[e.jsxs(Me,{children:[e.jsx("span",{className:"ms-lbl",children:"Desktops × Notebooks"}),e.jsxs("strong",{className:"ms-val",children:[Y.desktops||0," / ",Y.laptops||0]}),e.jsxs("span",{className:"ms-hint",children:["Total: ",V.total_machines||0," estação(ões) no escopo"]})]}),e.jsxs(Me,{children:[e.jsx("span",{className:"ms-lbl",children:"Acessos Remotos (RustDesk)"}),e.jsx("strong",{className:"ms-val",children:V.remote_sessions_count||0}),e.jsx("span",{className:"ms-hint",children:"Sessões iniciadas no período"})]}),e.jsxs(Me,{children:[e.jsx("span",{className:"ms-lbl",children:"Tarefas Remotas / Chat TI"}),e.jsxs("strong",{className:"ms-val",children:[V.remote_tasks_count||0," / ",V.chat_messages_count||0]}),e.jsx("span",{className:"ms-hint",children:"Ações assinadas e mensagens"})]}),e.jsxs(Me,{children:[e.jsx("span",{className:"ms-lbl",children:"Desligamentos Auto / Adiamentos"}),e.jsxs("strong",{className:"ms-val",children:[V.auto_shutdowns_count||0," / ",V.user_defers_count||0]}),e.jsx("span",{className:"ms-hint",children:"Política fora do expediente"})]})]}),e.jsx(ht,{children:e.jsxs(pt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsxs("th",{children:["Estações com Pontos de Atenção (",(V.critical_machines||[]).length,")"]}),e.jsx("th",{children:"Tipo"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{className:"num",children:"RAM"}),e.jsx("th",{className:"num",children:"Disco"}),e.jsx("th",{children:"Alertas de Hardware / Energia"})]})}),e.jsx("tbody",{children:(V.critical_machines||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:6,style:{textAlign:"center",color:"#166534",padding:14,fontWeight:600},children:"Nenhuma estação com disco cheio, RAM crítica ou temperatura elevada neste escopo."})}):V.critical_machines.slice(0,15).map(d=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:d.hostname}),e.jsx("td",{children:d.chassis_label||ps(d.chassis_type)}),e.jsx("td",{style:{color:"#64748B"},children:b(d.unit_name)}),e.jsxs("td",{className:"num",children:[d.ram_gb," GB"]}),e.jsxs("td",{className:"num",children:[d.disk_usage_pct,"%"]}),e.jsx("td",{children:(d.hardware_flags||[]).map(S=>e.jsx(Fa,{$tone:S.includes("Disco")||S.includes("Temperatura")?"crit":"warn",children:S},S))})]},d.id))})]})})]})]})]}):null]})}const Ha=m.div`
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
`,Ga=m.div`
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
`,Va=m.div`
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
`,Ya=m.section`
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
`,Ka=m.div`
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
`,qa=m.div`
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
`,Xa=m.div`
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
`,Qa={CPU_USAGE_PCT:"Uso de CPU",CPU:"Uso de CPU",RAM_USAGE_PCT:"Uso de RAM",RAM:"Uso de RAM",DISK_USAGE_PCT:"Uso de Disco",DISK:"Uso de Disco",TEMPERATURE_C:"Temperatura",TEMP:"Temperatura",INACTIVITY_24H:"Inatividade >24h",OFFLINE:"Offline",OFFLINE_24H:"Offline >24h",SPOOLER_DOWN:"Spooler parado",PRINTER_TONER:"Toner / Suprimento",PRINTER_ERROR:"Erro de impressora",NETWORK_DEVICE:"Ativo de rede",HARDWARE_CHANGE:"Alteração de hardware",TELEMETRY:"Telemetria"};function ut(t){const i=String(t||"").trim().toUpperCase();return i?Qa[i]||i.replace(/_/g," "):"Telemetria"}const Ts=m.div`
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
`,Ja=m.div`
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
`,Za=m.button`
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
`,er=m.div`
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
`,tr=m.button`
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
`,sr=m.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  margin-top: 3px;
`,ar=m.button`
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
`,rr=m.div`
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
`,or=m.div`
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
`,ir=m.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.sm};
  padding: 2px;
`,nr=m.button`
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
`,lr=m.div`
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
`,dr=m.div`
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
`,cr=m.div`
  position: fixed;
  inset: 0;
  z-index: 130;
  background: rgba(15, 23, 42, 0.4);
  backdrop-filter: blur(2px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`,hr=m.div`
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
`,as=m.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:t})=>t.colors.textSecondary};
  font-size: 0.82rem;
`,pr=m.div`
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
`,mr=m.span`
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
`,ur=m.div`
  margin-top: 2px;
  font-size: 0.66rem;
  color: ${({theme:t})=>t.colors.textMuted||t.colors.textSecondary};
  white-space: nowrap;
`;function xt(t){if(!t)return"—";const i=new Date(t);return Number.isNaN(i.getTime())?"—":i.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"})}const Tt={AUTH_LOGIN_SUCCESS:"Login realizado",AUTH_LOGIN_FAILED:"Tentativa de login negada",AUTH_LOGOUT:"Logout realizado",AUTH_PASSWORD_CHANGED:"Senha própria alterada",AUTH_PASSWORD_CHANGE_FAILED:"Falha na troca de senha",USER_CREATED:"Usuário criado",USER_UPDATED:"Usuário editado",USER_PASSWORD_RESET:"Senha redefinida (Admin)",USER_DELETED:"Usuário excluído",REMOTE_SESSION_STARTED:"Acesso remoto iniciado",REMOTE_SESSION_ENDED:"Acesso remoto encerrado",REMOTE_PASSWORD_ROTATED:"Senha remota rotacionada",REMOTE_CONFIG_UPDATED:"Config. de acesso remoto atualizada",REMOTE_RECORDING_VIEWED:"Gravação remota assistida",REMOTE_RECORDING_EXPORTED:"Gravação remota exportada",REMOTE_RECORDING_VERIFIED:"Integridade SHA-256 verificada",REMOTE_RECORDING_PURGED:"Gravação expurgada (retenção)",REMOTE_RECORDING_RECOMPRESS_TRIGGERED:"Compactação MP4 disparada",SECURITY_BLOCKED_RECORDING_SPOOF:"Spoof de gravação bloqueado",SECURITY_RECORDING_POLICY_WEAKENED:"Política de auditoria enfraquecida",AUDIT_CHAIN_VERIFIED:"Cadeia de auditoria verificada",AUDIT_LOG_EXPORTED:"Trilha de auditoria exportada",REMOTE_TASK_DISPATCHED:"Ação remota enviada",REMOTE_TASK_RESULT:"Retorno de ação remota",REMOTE_TASK_DISPATCH_ERROR:"Erro ao despachar ação",MANUAL_TELEMETRY_REFRESH:"Coleta manual de telemetria",AGENT_OTA_UPDATE_REQUESTED:"Atualização OTA enviada",AGENT_OTA_UPDATE_ALL_REQUESTED:"Atualização OTA global",AGENT_INSTALLER_DOWNLOADED:"Instalador baixado",AGENT_AUTO_ENROLLED:"Estação cadastrada",AGENT_REBOUND:"Reassociação de hardware",AGENT_REVOKED:"Agente revogado",AGENT_UNREVOKED:"Agente reativado",AGENT_DISCONNECTED:"Agente desconectado",AGENT_AUTH_FAILED:"Auth de agente recusada",AGENT_MESSAGE_SENT:"Mensagem enviada (TI)",AGENT_MESSAGE_RECEIVED:"Mensagem recebida (PC)",AGENT_MESSAGES_ACKNOWLEDGED:"Conversa visualizada / atendida",ENDPOINT_POLICY_CREATED:"Política de bloqueio criada",ENDPOINT_POLICY_UPDATED:"Política de bloqueio atualizada",ENDPOINT_POLICY_DELETED:"Política de bloqueio removida",ENDPOINT_POLICY_ENFORCED:"Bloqueio aplicado na estação",ENDPOINT_CATEGORY_CREATED:"Categoria de sites criada",ENDPOINT_CATEGORY_UPDATED:"Categoria de sites atualizada",ENDPOINT_CATEGORY_DELETED:"Categoria de sites excluída",ENDPOINT_CATEGORY_RESET:"Categoria de sites restaurada",NETWORK_DEVICE_CREATED:"Ativo de rede cadastrado",NETWORK_DEVICE_UPDATED:"Ativo de rede atualizado",NETWORK_DEVICE_DELETED:"Ativo de rede removido",NETWORK_DEVICE_PROBE_NOW:"Teste manual de ativo de rede",NETWORK_ALERT_ACKNOWLEDGED:"Alerta de ativo reconhecido",NETWORK_DISCOVERY_REQUESTED:"Varredura de rede solicitada",NETWORK_DISCOVERY_COMPLETED:"Varredura de rede concluída",UNIT_PROBE_UPDATED:"Sonda local da unidade atualizada",MACHINE_RELOCATED:"Estação movida",MACHINE_REMOVED_TO_REVOKED:"Estação movida para Revogados",MACHINE_DELETED:"Estação removida",UNIT_CREATED:"Unidade criada",UNIT_UPDATED:"Unidade editada",UNIT_DELETED:"Unidade excluída",UNIT_CORPORATE_TEMPLATE_APPLIED:"Planta empresarial (2 andares) aplicada",UNIT_LAYOUT_REORGANIZED:"Corredores da planta reorganizados",SECTOR_CREATED:"Setor criado",SECTOR_UPDATED:"Setor editado",SECTOR_DELETED:"Setor excluído",SECURITY_BLOCKED_ARBITRARY_COMMAND:"Comando livre bloqueado",SECURITY_BLOCKED_UNKNOWN_TASK:"Tarefa desconhecida bloqueada",SECURITY_BLOCKED_INSUFFICIENT_ROLE:"Ação bloqueada (RBAC)",SECURITY_BLOCKED_TASK_RESULT_SPOOF:"Spoof de tarefa bloqueado",SECURITY_BLOCKED_ACTIVE_AGENT_REBIND:"Rebind ativo bloqueado",HARDWARE_KEY_CONFLICT:"Conflito de hardware",NETWORK_DEVICE_IP_CHANGED:"IP DHCP atualizado automaticamente",ENERGY_SETTINGS_UPDATED:"Tarifa de energia atualizada",UNIT_ENERGY_SETTINGS_UPDATED:"Regime 24h/expediente da unidade atualizado",MACHINE_ENERGY_CALIBRATED:"Potência (W) da estação calibrada",MACHINE_CHASSIS_UPDATED:"Tipo de equipamento atualizado (Desktop/Notebook)",NETDEV_ENERGY_CALIBRATED:"Potência (W) do ativo calibrada",EXECUTIVE_REPORT_EXPORTED:"Relatório executivo exportado",POWER_SCHEDULE_CREATED:"Agenda de desligamento criada",POWER_SCHEDULE_UPDATED:"Agenda de desligamento atualizada",POWER_SCHEDULE_DELETED:"Agenda de desligamento removida",AGENT_POWER_SCHEDULED_SHUTDOWN:"Desligamento automático executado",AGENT_POWER_USER_DEFERRED:"Desligamento adiado pelo usuário",PRINT_QUEUE_ENTRY_DISMISSED:"Erro de fila de impressão excluído"};function ls(t){if(!t)return"—";const i=String(t).split(",")[0].trim().replace(/^::ffff:/i,"");return i?i==="::1"?"127.0.0.1":i:"—"}function ds(t){if(!t)return{};if(typeof t=="object"&&!Array.isArray(t))return t;if(typeof t=="string")try{const i=JSON.parse(t);return i&&typeof i=="object"?i:{}}catch{return{}}return{}}function It(t,i){const r=ds(t==null?void 0:t.details_json),C=[t==null?void 0:t.machine_ip,r==null?void 0:r.machine_ip,t!=null&&t.machine_id?i==null?void 0:i.get(Number(t.machine_id)):null];for(const T of C){const p=ls(T);if(p&&p!=="—"&&p!=="0.0.0.0"&&p!=="127.0.0.1")return p}return null}function xr(t){return!!(!t||t==="—"||t==="127.0.0.1"||t==="0.0.0.0"||t==="localhost"||/^10\./.test(t)||/^192\.168\./.test(t)||/^172\.(1[6-9]|2\d|3[0-1])\./.test(t))}function gr(t){return!t||t==="—"?"":t==="127.0.0.1"?"Localhost (VPS)":xr(t)?"Rede interna":"NAT / Internet"}function fr(t){const i=Math.max(0,Math.round(Number(t||0)));if(i<60)return`${i}s`;const r=Math.floor(i/60),C=i%60;return r<60?`${r}m ${C}s`:`${Math.floor(r/60)}h ${r%60}m`}function Pt(t=""){const i=String(t).toUpperCase();return i.startsWith("REMOTE_SESSION")||i.startsWith("REMOTE_RECORDING")||i==="REMOTE_PASSWORD_ROTATED"||i==="REMOTE_CONFIG_UPDATED"?{category:"REMOTE",color:"#0F766E",bg:"rgba(15, 118, 110, 0.12)"}:i.startsWith("SECURITY_")||i.startsWith("AUDIT_")||i.startsWith("ENDPOINT_POLICY")||i.startsWith("ENDPOINT_CATEGORY")||i.includes("FAILED")||i.includes("REVOKED")||i.includes("CONFLICT")||i.includes("ERROR")?i==="AUDIT_CHAIN_VERIFIED"||i==="AUDIT_LOG_EXPORTED"?{category:"SECURITY",color:"#0F766E",bg:"rgba(15, 118, 110, 0.11)"}:{category:"SECURITY",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"}:i.startsWith("REMOTE_TASK")||i.startsWith("AGENT_OTA")||i.startsWith("AGENT_POWER")||i==="MANUAL_TELEMETRY_REFRESH"||i.startsWith("AGENT_MESSAGE")?{category:"TASKS",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"}:i.startsWith("USER_")||i.startsWith("AUTH_")?{category:"USERS",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"}:{category:"INFRA",color:"#475569",bg:"rgba(100, 116, 139, 0.11)"}}function Ot(t,i=""){if(!t)return"—";let r=t;if(typeof t=="string")try{r=JSON.parse(t)}catch{return t.slice(0,160)}if(typeof r!="object"||r===null)return String(r);const C=String(i||"").toUpperCase();if(C==="REMOTE_SESSION_STARTED"){const p=[];return r.rustdesk_id&&p.push(`RustDesk ID ${r.rustdesk_id}`),r.reason?p.push(`Motivo: ${r.reason}`):p.push("Acesso remoto desassistido"),(r.unit_name||r.sector_name)&&p.push([r.unit_name,r.sector_name].filter(Boolean).join(" · ")),r.session_uuid&&p.push(`Sessão ${String(r.session_uuid).slice(0,8)}`),p.join(" · ")}if(C==="REMOTE_SESSION_ENDED"){const p=[];return r.duration_seconds!==void 0&&r.duration_seconds!==null&&p.push(`Duração: ${fr(r.duration_seconds)}`),r.ended_by==="RUSTDESK_CLOSED"?p.push("Encerrado ao fechar RustDesk"):r.ended_by==="DASHBOARD_OPERATOR"&&p.push("Encerrado pelo painel"),r.password_rotation_requested&&p.push("Rotação de senha solicitada"),(r.unit_name||r.sector_name)&&p.push([r.unit_name,r.sector_name].filter(Boolean).join(" · ")),p.join(" · ")||"Sessão remota encerrada"}if(C==="REMOTE_PASSWORD_ROTATED"){const p=[];return p.push(r.rotation_reason==="POST_SESSION"?"Nova senha aplicada após encerramento da sessão":"Nova senha criptografada aplicada na estação"),r.rustdesk_id&&p.push(`RustDesk ID ${r.rustdesk_id}`),(r.unit_name||r.sector_name)&&p.push([r.unit_name,r.sector_name].filter(Boolean).join(" · ")),(Number(r.unattended_ready)===1||r.unattended_ready===!0)&&p.push("Acesso desassistido pronto"),p.join(" · ")}if(C==="REMOTE_CONFIG_UPDATED"){const p=[];return r.server_host&&p.push(`Servidor ${r.server_host}`),r.default_access_mode&&p.push(`Modo: ${r.default_access_mode==="UNATTENDED"?"Desassistido":r.default_access_mode}`),r.recording_enabled!==void 0&&p.push(Number(r.recording_enabled)||r.recording_enabled===!0?`Gravação ativa (${r.recording_retention_days||30}d)`:"Gravação desativada"),p.push(Number(r.is_enabled)||r.is_enabled===!0?"Acesso ativo":"Acesso desativado"),p.join(" · ")}if(C==="REMOTE_RECORDING_VIEWED"){const p=["Reprodução auditada no player"];return r.session_operator_name&&p.push(`Sessão de ${r.session_operator_name}`),r.frame_count&&p.push(`${r.frame_count} quadro(s)`),r.session_uuid&&p.push(`Sessão ${String(r.session_uuid).slice(0,8)}`),p.join(" · ")}if(C==="REMOTE_RECORDING_EXPORTED"){const p=[`Exportação ${String(r.format||"webm").toUpperCase()}`];return r.frame_count&&p.push(`${r.frame_count} quadro(s)`),r.session_uuid&&p.push(`Sessão ${String(r.session_uuid).slice(0,8)}`),p.join(" · ")}if(C==="REMOTE_RECORDING_VERIFIED"){const _=[r.valid===!0||Number(r.valid)===1?"Selo SHA-256 + AES-256-GCM íntegro":"Divergência de integridade detectada"];return r.total_frames&&_.push(`${r.verified_frames||0}/${r.total_frames} quadros`),r.session_uuid&&_.push(`Sessão ${String(r.session_uuid).slice(0,8)}`),_.join(" · ")}if(C==="SECURITY_RECORDING_POLICY_WEAKENED")return r.summary?`Alerta anti-sabotagem: ${r.summary}`:Array.isArray(r.changes)&&r.changes.length>0?`Alerta anti-sabotagem: ${r.changes.map(p=>`${p.label||p.field}: ${p.before} → ${p.after}`).join(" | ")}`:"Alerta anti-sabotagem: redução de controle de auditoria remota";if(C==="AUDIT_CHAIN_VERIFIED"){const _=r.valid===!0||Number(r.valid)===1?`Cadeia HMAC-SHA-256 íntegra (${r.total_checked||0} registro(s) selado(s))`:`Quebra detectada no registro #${r.first_broken_id||"?"}`;return r.chain_head_hash?`${_} · Selo ${String(r.chain_head_hash).slice(0,14)}…`:_}if(C==="AUDIT_LOG_EXPORTED"){const _=[`Exportação forense ${String(r.format||"csv").toUpperCase()}`,`${r.row_count||0} registro(s)`];return r.export_sha256&&_.push(`SHA-256 ${String(r.export_sha256).slice(0,14)}…`),_.join(" · ")}if(C==="REMOTE_RECORDING_RECOMPRESS_TRIGGERED"){const p=Number(r.pending_frames_count||0),_=Number(r.pending_frames_mb||0).toFixed(1);return`Compactação MP4 H.264 sob demanda · ${p} vídeo(s) pendente(s) (${_} MB em quadros brutos)`}if(C==="REMOTE_RECORDING_PURGED")return`${r.reason==="STORAGE_QUOTA_FIFO"?"Limite de armazenamento (FIFO)":"Prazo de retenção vencido"} · Metadados e selo SHA-256 preservados${r.session_uuid?` · Sessão ${String(r.session_uuid).slice(0,8)}`:""}`;if(r.task_title&&r.output_summary)return`${r.task_title} (${r.status||"OK"}): ${String(r.output_summary).slice(0,160)}`;if(r.task_title&&r.task_code)return`${r.task_title} (${r.task_code}) · ${r.task_id||""}`.replace(/\s*·\s*$/,"");const T=Object.entries(r).filter(([,p])=>p!=null&&p!=="").slice(0,5).map(([p,_])=>{const g=typeof _=="object"?JSON.stringify(_):String(_);return`${p}: ${g}`});return T.length>0?T.join(" · "):"—"}function yr({token:t,units:i=[],allMachines:r=[],alerts:C=[],networkAlerts:T=[],currentUser:p,latestAuditEvent:_=null,auditTargetRequest:g=null,onConsumeAuditTarget:ie=null,initialTab:k=null,onConsumeInitialTab:X=null,energySyncNonce:Q=0,unseenAlertsCount:ee=0,onMarkAlertsSeen:te,onOpenMachineInMap:y,onOpenEnergySettings:Se,onOpenPowerSchedules:be,onRefreshFleet:he}){var As;const A=(p==null?void 0:p.role)==="ADMIN_N2",ce=(p==null?void 0:p.role)==="DEMO",[M,B]=l.useState(()=>A&&(g!=null&&g.machineId)?"AUDIT":"ALERTS"),[j,R]=l.useState(""),[se,pe]=l.useState("ALL"),[ae,ne]=l.useState("ALL"),[J,O]=l.useState("ALL"),[G,V]=l.useState("ALL"),[Y,Le]=l.useState(()=>{try{return window.localStorage.getItem("pulso_alerts_view_mode")||"GROUPED"}catch{return"GROUPED"}}),[Be,ze]=l.useState({});l.useEffect(()=>{try{window.localStorage.setItem("pulso_alerts_view_mode",Y)}catch{}},[Y]),l.useEffect(()=>{if(k){if(k==="REPORTS"&&ce){X==null||X();return}if(k==="AUDIT"&&!A){X==null||X();return}B(k),X==null||X()}},[k,ce,A,X]);const[x,z]=l.useState([]),[U,re]=l.useState(0),[d,S]=l.useState(!1),[me,le]=l.useState(null),[Re,et]=l.useState(0),[ve,qe]=l.useState(!1),[ft,bt]=l.useState(!1),[tt,Pe]=l.useState(""),[_e,Ue]=l.useState(""),[Ne,st]=l.useState(""),[H,We]=l.useState("ALL"),[a,u]=l.useState(()=>A&&(g!=null&&g.machineId)?String(g.machineId):"ALL"),[E,v]=l.useState(()=>A&&(g!=null&&g.machineId)?g:null),[L,ge]=l.useState([]),[N,Oe]=l.useState("ALL"),[de,He]=l.useState(""),[ue,_t]=l.useState(""),[Ws,jt]=l.useState("ALL"),[Ut,ms]=l.useState(!1),[Ae,yt]=l.useState(null),[Xe,us]=l.useState(!1),[xs,Et]=l.useState(""),[Hs,St]=l.useState(!1),[Wt,gs]=l.useState(!1),[fs,Qe]=l.useState(""),[bs,at]=l.useState([]),[_s,js]=l.useState(null),Ge=1e4,ys=Math.max(U,x.length),Ht=Math.min(ys,Ge),vt=l.useRef(0),rt=l.useRef(new Set),Gt=l.useRef(null),Es=100,ot=l.useCallback(s=>{if(!s||s==="ALL")return{userId:null,actorEmail:""};if(s.startsWith("id:")){const o=Number(s.slice(3));return{userId:Number.isFinite(o)&&o>0?o:null,actorEmail:""}}return s.startsWith("email:")?{userId:null,actorEmail:s.slice(6).trim().toLowerCase()}:{userId:null,actorEmail:""}},[]),Gs=l.useCallback(s=>{if(jt(s),s==="ALL"){He(""),_t("");return}const o=new Date,n=$=>`${$.getFullYear()}-${String($.getMonth()+1).padStart(2,"0")}-${String($.getDate()).padStart(2,"0")}`,c=n(o),f=new Date(o);s==="7D"?f.setDate(f.getDate()-6):s==="30D"&&f.setDate(f.getDate()-29),He(n(f)),_t(c)},[]),Vt=l.useCallback(async()=>{if(!(!t||!A))try{const s=await ye.getAuditActors(t);Array.isArray(s==null?void 0:s.actors)&&ge(gt(s.actors,o=>o.name))}catch{}},[t,A]);l.useEffect(()=>{A&&Vt()},[A,Vt]),l.useEffect(()=>{!A||!(g!=null&&g.machineId)||(B("AUDIT"),u(String(g.machineId)),v(g),Oe("ALL"),He(""),_t(""),jt("ALL"),We("ALL"),Ue(""),st(""),ie==null||ie())},[A,g,ie]);const Vs=l.useMemo(()=>{const s=new Map;for(const n of i||[])n!=null&&n.id&&s.set(Number(n.id),b(n.name||`Unidade #${n.id}`));const o=new Map;for(const n of r||[]){if(!(n!=null&&n.id))continue;const c=s.get(Number(n.unit_id))||b(n.unit_name||"Sem unidade");o.has(c)||o.set(c,[]),o.get(c).push(n)}return Array.from(o.entries()).sort(([n],[c])=>Bs(n,c)).map(([n,c])=>({unitName:n,machines:gt(c,f=>f.hostname||"")}))},[i,r]),oe=l.useMemo(()=>{if(a==="ALL")return null;const s=Number(a),o=(r||[]).find(n=>Number(n.id)===s);return o||(E&&Number(E.machineId)===s?{id:s,hostname:E.hostname||`Estação #${s}`,ip_address:E.ipAddress||"",unit_name:E.unitName||"",sector_name:E.sectorName||""}:{id:s,hostname:`Estação #${s}`,ip_address:"",unit_name:"",sector_name:""})},[a,r,E]),Yt=l.useMemo(()=>a==="ALL"?null:(r||[]).find(s=>Number(s.id)===Number(a)&&!Number(s.is_revoked))||null,[a,r]),Ys=!!(oe&&Number(oe.is_revoked)),Kt=l.useCallback((s,o)=>{const n=r||[];let c=s!=null&&s.machine_id&&n.find(I=>Number(I.id)===Number(s.machine_id))||null;if(!c&&o&&o!=="—"){const I=String(o).trim().toLowerCase();c=n.find(h=>!Number(h.is_revoked)&&String(h.hostname||"").trim().toLowerCase()===I)||n.find(h=>String(h.hostname||"").trim().toLowerCase()===I)||null}const f=!!(c&&Number(c.is_revoked));return{machine:c,isActive:!!(c&&!f),isRevoked:f}},[r]),Ks=l.useCallback((s,o)=>{var n;Qe(""),s!=null&&s.machine_id?(u(String(s.machine_id)),v({machineId:Number(s.machine_id),hostname:o&&o!=="—"?o:`Estação #${s.machine_id}`})):o&&o!=="—"&&(u("ALL"),v(null),Ue(o)),(n=Gt.current)==null||n.scrollIntoView({behavior:"smooth",block:"nearest"})},[]),qs=l.useCallback((s,o)=>{var I;const{machine:n,isActive:c,isRevoked:f}=Kt(s,o);if(c&&y){Qe(""),y(n);return}const $=b(o||`Estação #${(s==null?void 0:s.machine_id)||""}`);Qe(f?`A estação ${$} está em Inventário → Revogados (oculta do Mapa 3D). Exibindo os logs dela abaixo.`:`A estação ${$} não está mais cadastrada no painel. Exibindo os logs históricos abaixo.`),s!=null&&s.machine_id?(u(String(s.machine_id)),v({machineId:Number(s.machine_id),hostname:$})):o&&o!=="—"&&(u("ALL"),v(null),Ue(o)),(I=Gt.current)==null||I.scrollIntoView({behavior:"smooth",block:"nearest"})},[Kt,y]);l.useEffect(()=>{const s=setTimeout(()=>{st(_e.trim())},220);return()=>clearTimeout(s)},[_e]);const Je=l.useMemo(()=>{const s=new Map;for(const o of r||[])o!=null&&o.id&&(o!=null&&o.ip_address)&&s.set(Number(o.id),o.ip_address);return s},[r]),Ve=p!=null&&p.id?`rmm.lastSeenAuditId.${p.id}`:"rmm.lastSeenAuditId.anon",[$e,Nt]=l.useState(()=>{try{const s=window.localStorage.getItem(Ve),o=Number(s);return Number.isFinite(o)&&o>0?o:null}catch{return null}});l.useEffect(()=>{try{const s=window.localStorage.getItem(Ve),o=Number(s);Nt(Number.isFinite(o)&&o>0?o:null),at([])}catch{Nt(null),at([])}},[Ve]);const Ce=l.useMemo(()=>{const s=x.reduce((o,n)=>Math.max(o,Number(n.id||0)),0);return Math.max(s,Number(Re||0))},[x,Re]);l.useEffect(()=>{if(!(!A||Ce<=0)&&$e===null){Nt(Ce),at([]);try{window.localStorage.setItem(Ve,String(Ce))}catch{}}},[A,Ce,$e,Ve]),l.useEffect(()=>{if(!(!A||M!=="AUDIT"||Ce<=0)&&(at([]),$e===null||Ce>$e)){Nt(Ce);try{window.localStorage.setItem(Ve,String(Ce))}catch{}}},[A,M,Ce,$e,Ve]);const Ss=l.useMemo(()=>{if(!A||M==="AUDIT"||$e===null)return 0;const s=new Set;for(const o of bs)Number(o)>$e&&s.add(Number(o));if(H==="ALL"&&!Ne&&a==="ALL")for(const o of x){const n=Number(o.id||0);n>$e&&s.add(n)}return s.size>0?s.size:Re>$e?1:0},[A,M,$e,bs,x,H,Ne,a,Re]);l.useEffect(()=>{M==="ALERTS"&&ee>0&&te&&te()},[M,ee,te]);const we=l.useCallback(async({silent:s=!1,append:o=!1,offset:n=0}={})=>{if(!t||!A)return;const c=++vt.current;o?bt(!0):s||qe(!0),Pe("");try{const f=a!=="ALL"?Number(a):null,{userId:$,actorEmail:I}=ot(N),h=await ye.getAuditLogs(t,{category:H,q:Ne,machineId:Number.isFinite(f)&&f>0?f:null,userId:$,actorEmail:I,dateFrom:de,dateTo:ue,limit:Es,offset:n});if(c!==vt.current)return;const P=Array.isArray(h==null?void 0:h.logs)?h.logs:[],K=typeof(h==null?void 0:h.total)=="number"?h.total:P.length;o?z(F=>{const Z=new Set(F.map(Fe=>Number(Fe.id))),xe=[...F,...P.filter(Fe=>!Z.has(Number(Fe.id)))];return S(xe.length<K),xe}):s&&n===0?z(F=>{const Z=new Set(P.map(Qt=>Number(Qt.id))),xe=F.filter(Qt=>!Z.has(Number(Qt.id))),Fe=[...P,...xe];return S(Fe.length<K),Fe}):(z(P),S(!!((h==null?void 0:h.has_more)??P.length<K))),re(K),h!=null&&h.category_counts&&le(h.category_counts);const Ye=Number((h==null?void 0:h.latest_global_id)||0);Ye>0&&et(F=>Math.max(F,Ye))}catch(f){c===vt.current&&Pe((f==null?void 0:f.message)||"Não foi possível carregar a trilha de auditoria.")}finally{c===vt.current&&(o?bt(!1):s||qe(!1))}},[t,A,H,Ne,a,N,de,ue,ot]);l.useEffect(()=>{A&&we({silent:!1,append:!1,offset:0})},[A,we]),l.useEffect(()=>{if(!A||M!=="AUDIT")return;const s=setInterval(()=>{we({silent:!0,append:!1,offset:0})},1e4);return()=>clearInterval(s)},[A,M,we]),l.useEffect(()=>{if(!A||!_||!_.id)return;const s=Number(_.id);if(!s)return;et(F=>Math.max(F,s));const o=a!=="ALL"?Number(a):null,{userId:n,actorEmail:c}=ot(N),f=new Date(_.created_at||Date.now()),$=Number.isNaN(f.getTime())?"":`${f.getFullYear()}-${String(f.getMonth()+1).padStart(2,"0")}-${String(f.getDate()).padStart(2,"0")}`,I=(!o||Number(_.machine_id)===o)&&(!n||Number(_.user_id)===n)&&(!c||String(_.user_email||_.actor_email||"").toLowerCase()===c)&&(!de||$&&$>=de)&&(!ue||$&&$<=ue);if(!rt.current.has(s)){if(rt.current.add(s),rt.current.size>500){const F=rt.current.values().next().value;rt.current.delete(F)}if(M!=="AUDIT"&&at(F=>F.includes(s)?F:[...F,s]),I){const F=Pt(_.action_type).category;le(Z=>{if(!Z)return Z;const xe={...Z,ALL:Number(Z.ALL||0)+1};return F==="REMOTE"?(xe.REMOTE=Number(Z.REMOTE||0)+1,xe.TASKS=Number(Z.TASKS||0)+1):xe[F]!==void 0&&(xe[F]=Number(Z[F]||0)+1),xe})}}if(!I)return;const P=Pt(_.action_type);if(!(H==="ALL"||(H==="TASKS"?P.category==="TASKS"||P.category==="REMOTE":P.category===H)))return;const Ye=Ne.toLowerCase();if(Ye){const F=It(_,Je),Z=typeof _.details_json=="string"?_.details_json:JSON.stringify(_.details_json||{});if(![_.action_type,Tt[_.action_type]||"",_.user_name,_.user_email,_.machine_hostname,F,_.ip_address,Ot(_.details_json,_.action_type),Z].map(Fe=>b(String(Fe||"")).toLowerCase()).join(" ").includes(Ye))return}z(F=>F.some(Z=>Number(Z.id)===s)?F:(re(Z=>Z+1),[_,...F]))},[A,_,M,H,Ne,a,N,de,ue,ot,Je]);const vs=l.useMemo(()=>{const s=Date.now(),o=r.map(c=>{const f=c.health_status==="OFFLINE",$=c.last_seen_at?Math.max(0,Math.floor((s-new Date(c.last_seen_at).getTime())/1e3)):0,I=Math.max(0,Math.floor(Number(c.idle_seconds||0))),h=f?$:I;return h<86400||C.some(K=>Number(K.machine_id)===Number(c.id)&&K.metric_name==="INACTIVITY_24H"&&K.status!=="RESOLVED")?null:{id:`live-inact-${c.id}`,machine_id:c.id,unit_id:c.unit_id,hostname:c.hostname,unit_name:c.unit_name||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"OPEN",message:f?`Estação sem comunicação há mais de 24h (${Math.floor(h/3600)}h).`:`Estação ligada sem interação há mais de 24h (${Math.floor(h/3600)}h).`,created_at:c.last_seen_at||new Date().toISOString()}}).filter(Boolean),n=(T||[]).map(c=>({id:`net-${c.id}`,machine_id:null,network_device_id:c.device_id,unit_id:c.unit_id,hostname:`${c.device_name||"Ativo de Rede"} (${c.device_ip||"LAN"})`,unit_name:c.unit_name||"",severity:c.severity==="OFFLINE"?"CRITICAL":c.severity||"WARNING",metric_name:c.alert_type||"NETWORK_DEVICE",status:c.status||"OPEN",message:c.message,created_at:c.opened_at||new Date().toISOString(),external_ticket_id:c.external_ticket_id||null,is_network_device:!0}));return[...o,...n,...C]},[r,C,T]),it=l.useMemo(()=>{const s=j.trim().toLowerCase();return vs.filter(o=>{if(G!=="ALL"){const n=r.find(f=>Number(f.id)===Number(o.machine_id)),c=o.unit_id||(n==null?void 0:n.unit_id);if(Number(c)!==Number(G))return!1}return!(s&&![o.hostname,o.unit_name,o.message,o.metric_name,ut(o.metric_name),o.status].map(c=>b(String(c||"")).toLowerCase()).join(" ").includes(s))})},[vs,G,j,r]),At=l.useMemo(()=>{let s=0,o=0,n=0,c=0;for(const f of it)f.status==="RESOLVED"?c+=1:(s+=1,f.severity==="CRITICAL"&&(o+=1),f.metric_name==="INACTIVITY_24H"&&(n+=1));return{open:s,critical:o,inactivity:n,resolved:c,total:it.length}},[it]),Ze=l.useMemo(()=>it.filter(s=>!(se!=="ALL"&&s.severity!==se||ae==="OPEN"&&s.status==="RESOLVED"||ae==="RESOLVED"&&s.status!=="RESOLVED"||J==="INACTIVITY_24H"&&s.metric_name!=="INACTIVITY_24H")),[it,se,ae,J]),qt=l.useMemo(()=>{const s=new Map;for(const n of Ze){const c=n.machine_id?`m:${Number(n.machine_id)}`:n.network_device_id?`nd:${Number(n.network_device_id)}`:`h:${String(n.hostname||n.id)}`;s.has(c)||s.set(c,{key:c,machine_id:n.machine_id||null,is_network_device:!!n.is_network_device,hostname:n.hostname||`PC #${n.machine_id}`,unit_name:n.unit_name||"",items:[],openCount:0,criticalCount:0,latestAt:0,topSeverity:"WARNING",latestItem:n});const f=s.get(c);f.items.push(n);const $=Date.parse(n.triggered_at||n.created_at||"")||0;$>=f.latestAt&&(f.latestAt=$,f.latestItem=n),n.status!=="RESOLVED"?(f.openCount+=1,n.severity==="CRITICAL"&&(f.criticalCount+=1,f.topSeverity="CRITICAL")):f.openCount===0&&n.severity==="CRITICAL"&&(f.topSeverity="CRITICAL")}return[...s.values()].map(n=>({...n,items:[...n.items].sort((c,f)=>(Date.parse(f.triggered_at||f.created_at||"")||0)-(Date.parse(c.triggered_at||c.created_at||"")||0))})).sort((n,c)=>c.criticalCount>0!=n.criticalCount>0?c.criticalCount>0?1:-1:c.openCount>0!=n.openCount>0?c.openCount>0?1:-1:c.latestAt-n.latestAt)},[Ze]),Xs=!!j.trim()||se!=="ALL"||ae!=="ALL"||G!=="ALL"||J!=="ALL",Qs=()=>{R(""),pe("ALL"),ne("ALL"),V("ALL"),O("ALL")},Xt=l.useMemo(()=>x.filter(s=>s.action_type==="AGENT_AUTH_FAILED").length,[x]),je=l.useMemo(()=>{const s=_e.trim().toLowerCase(),o=a!=="ALL"?Number(a):null;return x.filter(n=>{if(Wt&&H==="ALL"&&n.action_type==="AGENT_AUTH_FAILED"||o&&Number(n.machine_id)!==o)return!1;const c=Pt(n.action_type);if(H!=="ALL"){if(H==="TASKS"){if(c.category!=="TASKS"&&c.category!=="REMOTE")return!1}else if(c.category!==H)return!1}if(s){const f=It(n,Je),$=typeof n.details_json=="string"?n.details_json:JSON.stringify(n.details_json||{});if(![n.action_type,Tt[n.action_type]||"",n.user_name,n.user_email,n.machine_hostname,f,n.ip_address,Ot(n.details_json,n.action_type),$].map(h=>b(String(h||"")).toLowerCase()).join(" ").includes(s))return!1}return!0})},[x,H,_e,a,Je,Wt]);async function Js(){if(!(!t||!A||Ut)){ms(!0),Pe("");try{const s=await ye.verifyAuditChain(t);yt((s==null?void 0:s.verification)||null),we({silent:!0,append:!1,offset:0})}catch(s){yt({valid:!1,broken_reason:(s==null?void 0:s.message)||"Erro ao verificar a cadeia criptográfica de auditoria."})}finally{ms(!1)}}}async function Zs(){if(!(!t||!A||Xe)){us(!0),Pe(""),Et("");try{const s=a!=="ALL"?Number(a):null,{userId:o,actorEmail:n}=ot(N),{blob:c,filename:f,sha256:$}=await ye.exportAuditLogsCsv(t,{category:H,q:Ne,machineId:Number.isFinite(s)&&s>0?s:null,userId:o,actorEmail:n,dateFrom:de,dateTo:ue}),I=window.URL.createObjectURL(c),h=document.createElement("a");h.href=I,h.download=f,document.body.appendChild(h),h.click(),h.remove(),setTimeout(()=>window.URL.revokeObjectURL(I),4e3),Et($?`CSV forense baixado e auditado · SHA-256: ${$.slice(0,18)}…`:"CSV forense baixado e auditado."),setTimeout(()=>Et(""),7e3),we({silent:!0,append:!1,offset:0})}catch(s){Pe((s==null?void 0:s.message)||"Falha ao exportar CSV forense.")}finally{us(!1)}}}async function ea(){if(!t||!A||je.length===0)return;const s=h=>String(h??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");let o=Ae;if(!o)try{const h=await ye.verifyAuditChain(t);o=(h==null?void 0:h.verification)||null,o&&yt(o)}catch{}const n=[];if(oe&&n.push(`Estação: ${b(oe.hostname)}`),N!=="ALL"){const h=L.find(P=>P.key===N);h&&n.push(`Operador: ${b(h.name)}`)}(de||ue)&&n.push(`Período: ${de||"Início"} até ${ue||"Hoje"}`),H!=="ALL"&&n.push(`Categoria: ${H}`),_e.trim()&&n.push(`Busca: "${_e.trim()}"`);const c=je.map(h=>{const P=ds(h.details_json),K=It(h,Je),Ye=h.machine_hostname||(P==null?void 0:P.hostname)||"—",F=b(h.user_name||h.actor_name||(P==null?void 0:P.operator_name)||"Sistema / Agente"),Z=Tt[h.action_type]||h.action_type,xe=b(Ot(h.details_json,h.action_type));return`<tr>
          <td class="mono">${s(xt(h.created_at))}</td>
          <td><strong>${s(Z)}</strong><div class="sub">${s(h.action_type)}</div></td>
          <td>${s(F)}${h.user_email?`<div class="sub">${s(h.user_email)}</div>`:""}</td>
          <td class="mono">${s(Ye)}${K?`<div class="sub">LAN ${s(K)}</div>`:""}</td>
          <td class="mono">${s(ls(h.ip_address))}</td>
          <td>${s(xe)}</td>
        </tr>`}).join(""),f=`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8" />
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
        <div><strong>Filtros aplicados:</strong> ${s(n.length?n.join(" · "):"Todos os registros")} · <strong>Exibidos:</strong> ${je.length} de ${Math.max(U,je.length)}</div>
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
      </body></html>`,$=window.open("","_blank","width=1100,height=780");$&&($.document.open(),$.document.write(f),$.document.close(),setTimeout(()=>{try{$.focus(),$.print()}catch{}},250));const I=a!=="ALL"?Number(a):null;await ye.auditReportPrint(t,{machine_id:Number.isFinite(I)&&I>0?I:null,row_count:je.length,chain_head_hash:(o==null?void 0:o.chain_head_hash)||null,filters:{category:H,machine_id:I,actor:N,date_from:de||null,date_to:ue||null,q:_e.trim()||null}}).catch(()=>{}),we({silent:!0,append:!1,offset:0})}function Ns(s){const o=r.find(n=>Number(n.id)===Number(s.machine_id));o&&(y==null||y(o))}return e.jsxs(Ha,{children:[e.jsxs(Ga,{children:[e.jsxs("div",{children:[e.jsx("h1",{children:"Monitoramento e auditoria"}),e.jsx("p",{children:"Acompanhamento de incidentes da frota e trilha auditável de ações remotas, acessos e segurança."})]}),e.jsx("div",{style:{display:"inline-flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:e.jsxs(Ke,{type:"button",onClick:()=>{he==null||he(),A&&(we(),Vt())},children:[e.jsx(hs,{size:14}),e.jsx("span",{children:"Atualizar"})]})})]}),e.jsxs(Va,{children:[e.jsxs(Ct,{type:"button","data-monitoring-tab":"ALERTS",$active:M==="ALERTS",onClick:()=>B("ALERTS"),children:[e.jsx("span",{children:"Alertas da frota"}),ee>0&&e.jsx("span",{className:"t-badge","data-alerts-unseen-badge":"true",children:ee})]}),e.jsxs(Ct,{type:"button","data-monitoring-tab":"ENERGY",$active:M==="ENERGY",onClick:()=>B("ENERGY"),children:[e.jsx(zt,{size:13}),e.jsx("span",{children:"Consumo de Energia"})]}),!ce&&e.jsxs(Ct,{type:"button","data-monitoring-tab":"REPORTS",$active:M==="REPORTS",onClick:()=>B("REPORTS"),children:[e.jsx(ns,{size:13}),e.jsx("span",{children:"Relatórios"})]}),A&&e.jsxs(Ct,{type:"button","data-monitoring-tab":"AUDIT",$active:M==="AUDIT",onClick:()=>B("AUDIT"),children:[e.jsx("span",{children:"Trilha de auditoria"}),Ss>0&&e.jsx("span",{className:"t-badge","data-audit-unseen-badge":"true",children:Ss})]})]}),M==="REPORTS"&&!ce?e.jsx(Wa,{token:t,units:i}):M==="ENERGY"?e.jsx(Aa,{token:t,units:i,currentUser:p,energySyncNonce:Q,onOpenMachineInMap:s=>{const o=r.find(n=>Number(n.id)===Number(s));o&&y&&y(o)},onOpenEnergySettings:Se,onOpenPowerSchedules:be}):M==="ALERTS"?e.jsxs(e.Fragment,{children:[e.jsxs(Ts,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(rs,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alertas",placeholder:"Buscar estação, unidade, métrica ou mensagem...",value:j,onChange:s=>R(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por severidade",value:se,onChange:s=>pe(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas severidades"}),e.jsx("option",{value:"CRITICAL",children:"Crítico"}),e.jsx("option",{value:"WARNING",children:"Atenção"})]}),e.jsxs("select",{"aria-label":"Filtrar por situação",value:ae,onChange:s=>ne(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas situações"}),e.jsx("option",{value:"OPEN",children:"Abertos"}),e.jsx("option",{value:"RESOLVED",children:"Resolvidos"})]}),e.jsxs("select",{"aria-label":"Filtrar alertas por unidade",value:G,onChange:s=>V(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),gt(i,s=>s.name).map(s=>e.jsx("option",{value:String(s.id),children:b(s.name)},s.id))]}),e.jsxs(Ka,{role:"group","aria-label":"Modo de visualização dos alertas",children:[e.jsx("button",{type:"button","data-active":Y==="GROUPED",onClick:()=>Le("GROUPED"),children:"Agrupados"}),e.jsx("button",{type:"button","data-active":Y==="LIST",onClick:()=>Le("LIST"),children:"Lista"})]})]}),Xs&&e.jsxs(qa,{"aria-label":"Filtros ativos de alertas",children:[e.jsxs("div",{className:"afs-left",children:[G!=="ALL"&&e.jsxs(mt,{type:"button",onClick:()=>V("ALL"),title:"Remover filtro de unidade",children:[e.jsxs("span",{children:["Unidade:"," ",b(((As=i.find(s=>String(s.id)===String(G)))==null?void 0:As.name)||G)]}),e.jsx(De,{size:11})]}),se!=="ALL"&&e.jsxs(mt,{type:"button",onClick:()=>pe("ALL"),title:"Remover filtro de severidade",children:[e.jsxs("span",{children:["Severidade: ",se==="CRITICAL"?"Crítico":"Atenção"]}),e.jsx(De,{size:11})]}),ae!=="ALL"&&e.jsxs(mt,{type:"button",onClick:()=>ne("ALL"),title:"Remover filtro de situação",children:[e.jsxs("span",{children:["Situação: ",ae==="OPEN"?"Abertos":"Resolvidos"]}),e.jsx(De,{size:11})]}),J!=="ALL"&&e.jsxs(mt,{type:"button",onClick:()=>O("ALL"),title:"Remover filtro de métrica",children:[e.jsxs("span",{children:["Métrica: ",ut(J)]}),e.jsx(De,{size:11})]}),j.trim()&&e.jsxs(mt,{type:"button",onClick:()=>R(""),title:"Limpar busca",children:[e.jsxs("span",{children:["Busca: “",j.trim(),"”"]}),e.jsx(De,{size:11})]})]}),e.jsxs("div",{className:"afs-right",children:[e.jsxs("span",{children:["Exibindo ",e.jsx("strong",{children:Ze.length})," ",Ze.length===1?"alerta":"alertas"," em"," ",e.jsx("strong",{children:qt.length})," ",qt.length===1?"estação":"estações"]}),e.jsx("button",{type:"button",className:"afs-clear",onClick:Qs,children:"Limpar filtros"})]})]}),e.jsxs(Ya,{"aria-label":"Resumo operacional de alertas",children:[e.jsxs(Dt,{type:"button",$color:"#B45309",$active:ae==="OPEN"&&se==="ALL"&&J==="ALL",onClick:()=>{ae==="OPEN"&&se==="ALL"&&J==="ALL"?ne("ALL"):(ne("OPEN"),pe("ALL"),O("ALL"))},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Alertas ativos"]}),e.jsx("span",{className:"k-val",children:At.open})]}),e.jsxs(Dt,{type:"button",$color:"#C81E1E",$active:ae==="OPEN"&&se==="CRITICAL"&&J==="ALL",onClick:()=>{ae==="OPEN"&&se==="CRITICAL"&&J==="ALL"?(ne("ALL"),pe("ALL")):(ne("OPEN"),pe("CRITICAL"),O("ALL"))},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Críticos abertos"]}),e.jsx("span",{className:"k-val",children:At.critical})]}),e.jsxs(Dt,{type:"button",$color:"#B45309",$active:J==="INACTIVITY_24H",onClick:()=>{J==="INACTIVITY_24H"?(O("ALL"),ne("ALL")):(ne("OPEN"),pe("ALL"),O("INACTIVITY_24H"))},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Inatividade >24h"]}),e.jsx("span",{className:"k-val",children:At.inactivity})]}),e.jsxs(Dt,{type:"button",$color:"#2D6A4F",$active:ae==="RESOLVED",onClick:()=>{ae==="RESOLVED"?ne("ALL"):(ne("RESOLVED"),pe("ALL"),O("ALL"))},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Resolvidos"]}),e.jsx("span",{className:"k-val",children:At.resolved})]})]}),e.jsx(Ps,{children:e.jsx(Os,{children:Ze.length===0?e.jsx(as,{children:"Nenhum alerta encontrado para os filtros selecionados."}):Y==="GROUPED"?e.jsxs(ss,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Severidade"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Ocorrência mais recente"}),e.jsx("th",{children:"Situação"}),e.jsx("th",{children:"Registro"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:qt.map(s=>{const o=s.topSeverity==="CRITICAL",n=s.openCount===0,c=s.latestItem,f=!!Be[s.key],$=s.items.length>1,I=()=>ze(h=>({...h,[s.key]:!h[s.key]}));return e.jsxs(la.Fragment,{children:[e.jsxs("tr",{"data-alert-group-row":s.key,style:{cursor:$?"pointer":"default"},onClick:$?I:void 0,children:[e.jsx("td",{children:e.jsx(Ie,{$bg:o?"rgba(200,30,30,0.10)":"rgba(180,83,9,0.11)",$color:o?"#C81E1E":"#B45309",children:o?"Crítico":"Atenção"})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:b(s.hostname)}),e.jsx("div",{className:"sub",children:b(s.unit_name||"—")})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:500},children:b(c.message)}),e.jsxs("div",{className:"sub",style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx("span",{children:ut(c.metric_name)}),c.external_ticket_id&&e.jsxs("span",{children:["· Chamado #",c.external_ticket_id]}),$&&e.jsxs(Ie,{$bg:"rgba(30, 36, 32, 0.07)",$color:"#334155",style:{fontSize:"0.67rem",padding:"1px 6px"},children:["+",s.items.length-1," ",s.items.length-1===1?"ocorrência":"ocorrências"]})]})]}),e.jsx("td",{children:e.jsx(Ie,{$bg:n?"rgba(45,106,79,0.10)":"rgba(180,83,9,0.11)",$color:n?"#2D6A4F":"#B45309",children:n?"Resolvido":s.openCount>1?`${s.openCount} abertos`:c.metric_name==="INACTIVITY_24H"?"Inativo >24h":c.status||"Aberto"})}),e.jsx("td",{className:"mono",children:xt(c.triggered_at||c.created_at)}),e.jsx("td",{onClick:h=>h.stopPropagation(),children:e.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[$&&e.jsxs(fe,{type:"button",onClick:I,title:f?"Recolher ocorrências":"Expandir todas as ocorrências desta estação",children:[f?e.jsx(da,{size:12}):e.jsx(ca,{size:12}),e.jsxs("span",{children:["Detalhes (",s.items.length,")"]})]}),s.machine_id?e.jsxs(fe,{type:"button",onClick:()=>Ns(c),title:"Abrir estação afetada no mapa",children:[e.jsx(Ft,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}):$?null:"—"]})})]}),$&&f&&e.jsx("tr",{"data-alert-group-expanded":"true",children:e.jsx("td",{colSpan:6,style:{padding:0},children:e.jsx(Xa,{children:s.items.map(h=>{const P=h.severity==="CRITICAL",K=h.status==="RESOLVED";return e.jsxs("div",{className:"ag-row",children:[e.jsx("div",{children:e.jsx(Ie,{$bg:P?"rgba(200,30,30,0.10)":"rgba(180,83,9,0.11)",$color:P?"#C81E1E":"#B45309",children:P?"Crítico":"Atenção"})}),e.jsxs("div",{children:[e.jsx("div",{className:"ag-msg",children:b(h.message)}),e.jsxs("div",{className:"ag-metric",children:[ut(h.metric_name),h.external_ticket_id?` · Chamado #${h.external_ticket_id}`:""]})]}),e.jsx("div",{children:e.jsx(Ie,{$bg:K?"rgba(45,106,79,0.10)":"rgba(180,83,9,0.11)",$color:K?"#2D6A4F":"#B45309",children:K?"Resolvido":h.metric_name==="INACTIVITY_24H"?"Inativo >24h":h.status||"Aberto"})}),e.jsx("div",{className:"ag-time",children:xt(h.triggered_at||h.created_at)})]},h.id||h.incident_key)})})})})]},s.key)})})]}):e.jsxs(ss,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Severidade"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Ocorrência"}),e.jsx("th",{children:"Situação"}),e.jsx("th",{children:"Registro"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:Ze.map(s=>{const o=s.severity==="CRITICAL",n=s.status==="RESOLVED";return e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx(Ie,{$bg:o?"rgba(200,30,30,0.10)":"rgba(180,83,9,0.11)",$color:o?"#C81E1E":"#B45309",children:o?"Crítico":"Atenção"})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:b(s.hostname||`PC #${s.machine_id}`)}),e.jsx("div",{className:"sub",children:b(s.unit_name||"—")})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:500},children:b(s.message)}),e.jsxs("div",{className:"sub",children:[ut(s.metric_name),s.external_ticket_id?` · Chamado #${s.external_ticket_id}`:""]})]}),e.jsx("td",{children:e.jsx(Ie,{$bg:n?"rgba(45,106,79,0.10)":"rgba(180,83,9,0.11)",$color:n?"#2D6A4F":"#B45309",children:n?"Resolvido":s.metric_name==="INACTIVITY_24H"?"Inativo >24h":s.status||"Aberto"})}),e.jsx("td",{className:"mono",children:xt(s.triggered_at||s.created_at)}),e.jsx("td",{children:s.machine_id?e.jsxs(fe,{type:"button",onClick:()=>Ns(s),title:"Abrir estação afetada no mapa",children:[e.jsx(Ft,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}):"—"})]},s.id||s.incident_key)})})]})})})]}):e.jsxs(e.Fragment,{children:[A&&e.jsxs(lr,{children:[e.jsxs("span",{className:"aat-info",children:["Trilha imutável (HMAC-SHA-256) ·"," ",e.jsx("strong",{children:ys.toLocaleString("pt-BR")})," registro(s) no filtro atual",U>Ge?` (CSV limitado aos ${Ge.toLocaleString("pt-BR")} mais recentes)`:""]}),e.jsxs("div",{className:"aat-btns",children:[e.jsxs(Ke,{type:"button","data-audit-verify-chain-btn":"true",onClick:Js,disabled:Ut,title:"Verificar integridade criptográfica HMAC-SHA-256 de toda a trilha de auditoria",children:[e.jsx(is,{size:14}),e.jsx("span",{children:Ut?"Verificando...":"Verificar integridade"})]}),e.jsxs(Ke,{type:"button","data-audit-print-report-btn":"true",onClick:ea,disabled:je.length===0,title:"Gerar Relatório Forense imprimível (PDF) com selo de integridade",children:[e.jsx(ns,{size:14}),e.jsx("span",{children:"Relatório (PDF)"})]}),e.jsxs(Ke,{type:"button","data-audit-export-csv-btn":"true",onClick:()=>St(!0),disabled:Ht===0||Xe,title:U>Ge?`Exportar os ${Ge.toLocaleString("pt-BR")} registros mais recentes (limite do servidor) com selo SHA-256`:"Exportar CSV do servidor com selo SHA-256 (auditado)",children:[e.jsx(Mt,{size:14}),e.jsx("span",{children:Xe?"Exportando...":`Exportar CSV (${Ht.toLocaleString("pt-BR")})`})]})]})]}),e.jsxs(Ts,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(rs,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar na trilha de auditoria",placeholder:"Buscar evento, operador, estação, IP (LAN/WAN) ou detalhes...",value:_e,onChange:s=>Ue(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar trilha por computador","data-audit-machine-select":"true",value:a,onChange:s=>{const o=s.target.value;u(o),o==="ALL"&&v(null)},style:{maxWidth:250},children:[e.jsxs("option",{value:"ALL",children:["Todos os computadores (",r.length,")"]}),a!=="ALL"&&!Yt&&oe&&e.jsxs("option",{value:a,children:[b(oe.hostname),oe.ip_address?` · ${oe.ip_address}`:""]}),Vs.map(s=>e.jsx("optgroup",{label:s.unitName,children:s.machines.map(o=>e.jsxs("option",{value:String(o.id),children:[b(o.hostname),o.ip_address?` · ${o.ip_address}`:"",o.sector_name?` (${b(o.sector_name)})`:""]},o.id))},s.unitName))]}),e.jsxs("select",{"aria-label":"Filtrar trilha por operador","data-audit-actor-select":"true",value:N,onChange:s=>Oe(s.target.value),style:{maxWidth:230},children:[e.jsxs("option",{value:"ALL",children:["Todos os operadores (",L.length,")"]}),L.map(s=>e.jsxs("option",{value:s.key,children:[b(s.name),s.is_deleted?" (conta removida)":""]},s.key))]})]}),e.jsxs(or,{children:[e.jsxs("span",{className:"date-grp",children:[e.jsx("label",{htmlFor:"audit-date-from",children:"De:"}),e.jsx("input",{id:"audit-date-from",type:"date","data-audit-date-from":"true",value:de,onChange:s=>{He(s.target.value),jt("CUSTOM")}})]}),e.jsxs("span",{className:"date-grp",children:[e.jsx("label",{htmlFor:"audit-date-to",children:"Até:"}),e.jsx("input",{id:"audit-date-to",type:"date","data-audit-date-to":"true",value:ue,onChange:s=>{_t(s.target.value),jt("CUSTOM")}})]}),e.jsx(ir,{role:"group","aria-label":"Atalhos de período da auditoria",children:[{key:"ALL",label:"Tudo"},{key:"TODAY",label:"Hoje"},{key:"7D",label:"7d"},{key:"30D",label:"30d"}].map(s=>e.jsx(nr,{type:"button","data-audit-date-preset":s.key,$active:Ws===s.key,onClick:()=>Gs(s.key),children:s.label},s.key))}),e.jsx(Ja,{role:"tablist","aria-label":"Filtrar categoria de auditoria",children:[{key:"ALL",label:"Todos"},{key:"REMOTE",label:"Acesso remoto"},{key:"TASKS",label:"Tarefas remotas"},{key:"SECURITY",label:"Segurança"},{key:"USERS",label:"Usuários"},{key:"INFRA",label:"Infraestrutura"}].map(s=>{const o=me?Number(me[s.key]||0):null;return e.jsxs(Za,{type:"button","data-audit-category":s.key,$active:H===s.key,onClick:()=>{s.key==="SECURITY"&&gs(!1),We(s.key)},children:[e.jsx("span",{children:s.label}),o!==null&&e.jsxs(mr,{children:[" (",o,")"]})]},s.key)})})]}),Ae&&e.jsxs(Is,{$valid:!!Ae.valid,"data-audit-chain-result":String(!!Ae.valid),children:[e.jsxs("span",{children:[Ae.valid?"✓ Cadeia íntegra: ":"✕ Alerta de integridade: ",Ae.broken_reason,Ae.legacy_unsealed_count>0?` · ${Ae.legacy_unsealed_count} registro(s) legado(s) pré-cadeia`:""]}),e.jsxs("span",{className:"cb-meta",children:[Ae.chain_head_hash&&e.jsxs("span",{children:["Selo final: ",String(Ae.chain_head_hash).slice(0,16),"…"]}),e.jsx(fe,{type:"button",onClick:()=>yt(null),title:"Ocultar aviso",children:e.jsx(De,{size:11})})]})]}),xs&&e.jsxs(Is,{$valid:!0,"data-audit-export-toast":"true",children:[e.jsxs("span",{children:["✓ ",xs]}),e.jsx(fe,{type:"button",onClick:()=>Et(""),children:e.jsx(De,{size:11})})]}),e.jsxs("div",{ref:Gt,style:{display:"flex",flexDirection:"column",gap:10},children:[fs&&e.jsxs(rr,{"data-audit-host-notice":"true",role:"status",children:[e.jsx("span",{children:fs}),e.jsx(fe,{type:"button",onClick:()=>Qe(""),"aria-label":"Fechar aviso",children:e.jsx(De,{size:11})})]}),oe&&e.jsxs(er,{"data-audit-machine-banner":"true",children:[e.jsxs("div",{className:"amb-info",children:[e.jsx("span",{className:"amb-ico",children:e.jsx(is,{size:15})}),e.jsx("span",{children:"Filtrando auditoria da estação:"}),e.jsx("span",{className:"amb-host",children:b(oe.hostname)}),Ys&&e.jsx(Ie,{$bg:"rgba(200,30,30,0.10)",$color:"#C81E1E",children:"Revogada"}),oe.ip_address&&e.jsxs(Fs,{children:["LAN ",oe.ip_address]}),(oe.unit_name||oe.sector_name)&&e.jsxs("span",{className:"amb-meta",children:["· ",b(oe.unit_name||""),oe.sector_name?` · ${b(oe.sector_name)}`:""]})]}),e.jsxs("div",{className:"amb-actions",children:[Yt&&y&&e.jsxs(fe,{type:"button","data-audit-open-in-map":"true",onClick:()=>y(Yt),title:"Voltar para esta estação no Mapa 3D",children:[e.jsx(Ft,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}),e.jsxs(fe,{type:"button","data-audit-clear-machine":"true",onClick:()=>{u("ALL"),v(null),Qe("")},title:"Remover filtro de estação e ver todos os computadores",children:[e.jsx(De,{size:12}),e.jsx("span",{children:"Ver todos os PCs"})]})]})]})]}),tt&&e.jsx("div",{style:{padding:"10px 14px",borderRadius:8,background:"#FEF2F2",border:"1px solid #FECACA",color:"#991B1B",fontSize:"0.8rem",fontWeight:600},children:tt}),H==="ALL"&&x.length>0&&(Xt>=10||Xt*2>=x.length)&&e.jsxs(dr,{role:"status",children:[e.jsxs("span",{children:[e.jsx("strong",{children:Xt})," de ",x.length," registros carregados são falhas de autenticação de agente (",e.jsx("code",{children:"AGENT_AUTH_FAILED"}),")."]}),e.jsxs("div",{className:"nib-actions",children:[e.jsx(fe,{type:"button",onClick:()=>gs(s=>!s),children:Wt?"Mostrar falhas de agente":"Ocultar nesta página"}),e.jsx(fe,{type:"button",onClick:()=>We("TASKS"),children:"Ver Tarefas"}),e.jsx(fe,{type:"button",onClick:()=>We("USERS"),children:"Ver Usuários"})]})]}),e.jsxs(Ps,{children:[e.jsx(Os,{children:ve?e.jsx(as,{children:"Carregando trilha de auditoria..."}):je.length===0?e.jsx(as,{children:"Nenhum evento de auditoria corresponde ao filtro."}):e.jsxs(ss,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Evento"}),e.jsx("th",{children:"Operador"}),e.jsx("th",{children:"Estação / IP (LAN)"}),e.jsx("th",{title:"IP público da internet (NAT) visto pelo servidor VPS na nuvem",children:"Origem (WAN)"}),e.jsx("th",{children:"Detalhes"})]})}),e.jsx("tbody",{children:je.map(s=>{const o=Pt(s.action_type),n=Tt[s.action_type],c=ds(s.details_json),f=It(s,Je),$=ls(s.ip_address),I=gr($),h=s.machine_hostname||(c==null?void 0:c.hostname)||"—";return e.jsxs("tr",{"data-audit-row-id":s.id,children:[e.jsx("td",{className:"mono",children:xt(s.created_at)}),e.jsxs("td",{children:[e.jsx(Ie,{$bg:o.bg,$color:o.color,children:e.jsx("span",{children:n||s.action_type})}),n&&e.jsx("div",{className:"sub mono",style:{fontSize:"0.66rem"},children:s.action_type})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:b(s.user_name||(c==null?void 0:c.operator_name)||"Sistema / Agente")}),s.user_email&&e.jsx("div",{className:"sub",children:s.user_email})]}),e.jsx("td",{children:(()=>{const P=Kt(s,h),K=h!=="—";return e.jsxs(e.Fragment,{children:[K?e.jsx(tr,{type:"button",$muted:!P.isActive,"data-audit-open-host":s.machine_id||h,title:P.isActive?`Abrir ${h} no Mapa 3D`:P.isRevoked?`${h} está em Revogados — ver logs`:`${h} não está mais cadastrada — ver histórico`,onClick:()=>qs(s,h),children:e.jsx("span",{children:h})}):e.jsx("div",{className:"mono",style:{fontWeight:600},children:h}),(f||K)&&e.jsxs(sr,{children:[f&&e.jsxs(Fs,{"data-audit-lan-ip":f,title:"IP local (LAN) da estação monitorada",style:{marginTop:0},children:["LAN ",f]}),K&&e.jsx(ar,{type:"button","data-audit-filter-host":s.machine_id||h,title:`Filtrar trilha somente por ${h}`,onClick:()=>Ks(s,h),children:"Filtrar"})]})]})})()}),e.jsxs("td",{title:"IP público de saída da internet (NAT) visto pelo servidor VPS na nuvem",children:[e.jsx("div",{className:"mono","data-audit-wan-ip":$,children:$}),I&&e.jsx(ur,{children:I})]}),e.jsxs("td",{style:{maxWidth:"360px",fontSize:"0.74rem",color:"#5B655F"},children:[e.jsx("div",{children:b(Ot(s.details_json,s.action_type))}),A&&(s.action_type==="REMOTE_SESSION_STARTED"||s.action_type==="REMOTE_SESSION_ENDED")&&s.has_recording&&s.recording_session_uuid&&e.jsx("div",{style:{marginTop:6},children:e.jsxs(fe,{type:"button","data-audit-watch-recording":s.recording_session_uuid,onClick:()=>js(s.recording_session_uuid),title:s.recording_media_format==="MP4"?"Assistir vídeo MP4 H.264 criptografado AES-256-GCM":`Assistir gravação criptografada AES-256-GCM (${s.recording_frame_count||0} quadros)`,children:[e.jsx(ha,{size:11}),e.jsx("span",{children:s.recording_media_format==="MP4"?"Assistir vídeo (MP4)":`Assistir gravação (${s.recording_frame_count||0}q)`})]})}),A&&s.action_type==="REMOTE_SESSION_ENDED"&&s.recording_status==="EXPIRED_PURGED"&&e.jsx("div",{className:"sub",style:{fontSize:"0.66rem",color:"#64748B"},children:"Gravação expurgada (selo SHA-256 preservado)"})]})]},s.id)})})]})}),!ve&&(je.length>0||U>0)&&e.jsxs(pr,{"data-audit-footer":"true",children:[e.jsxs("div",{className:"footer-meta",children:[e.jsxs("span",{children:["Exibindo ",e.jsx("span",{className:"cat-count",children:je.length})," de"," ",e.jsx("span",{className:"cat-count",children:Math.max(U,je.length)})," ","registro(s)"]}),e.jsx("span",{children:"·"}),e.jsx("span",{children:"Histórico completo consultado no servidor"})]}),d&&e.jsx(Ke,{type:"button","data-audit-load-more":"true",disabled:ft,onClick:()=>we({silent:!1,append:!0,offset:x.length}),children:e.jsx("span",{children:ft?"Carregando...":`Carregar mais (+${Math.min(Es,Math.max(1,U-x.length))})`})})]})]})]}),Hs&&e.jsx(cr,{onClick:()=>!Xe&&St(!1),children:e.jsxs(hr,{onClick:s=>s.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsx("h3",{children:"Confirmar exportação forense (CSV)"}),e.jsxs("p",{children:["Você está prestes a exportar"," ",e.jsxs("strong",{children:[Ht.toLocaleString("pt-BR")," registro(s)"]}),U>Ge?` (de ${U.toLocaleString("pt-BR")} no total — o servidor limita o CSV aos ${Ge.toLocaleString("pt-BR")} eventos mais recentes).`:" da trilha de auditoria filtrada."]}),e.jsxs("div",{className:"cm-note",children:[e.jsx("strong",{children:"Aviso LGPD & Auditoria:"})," o arquivo contém endereços IP (LAN/WAN), identificadores de estação e e-mails de operadores. Esta exportação será selada com SHA-256 e registrada automaticamente na própria trilha de auditoria."]}),e.jsxs("div",{className:"cm-foot",children:[e.jsx(Ke,{type:"button",disabled:Xe,onClick:()=>St(!1),children:"Cancelar"}),e.jsxs(Ke,{type:"button",style:{background:"#2D6A4F",borderColor:"#2D6A4F",color:"#FFFFFF"},disabled:Xe,onClick:async()=>{St(!1),await Zs()},children:[e.jsx(Mt,{size:14}),e.jsx("span",{children:"Confirmar e baixar CSV"})]})]})]})}),A&&_s&&e.jsx(ma,{token:t,sessionUuid:_s,onClose:()=>{js(null),we({silent:!0,append:!1,offset:0})}})]})}export{yr as MonitoringAuditView};
