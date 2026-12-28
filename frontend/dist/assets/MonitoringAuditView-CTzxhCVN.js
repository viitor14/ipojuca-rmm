import{r as c,A as ve,X as Zt,a4 as ia,Y as ws,B as tt,j as e,ae as ps,n as Ut,f as b,a1 as Bt,K as na,I as da,H as hs,l as la,m as ca,E as is,P as Mt,h as u,af as Gs,a0 as ns,ag as ma,J as pa,C as Hs,ab as ds,ah as ls,a5 as us,T as ke,R as ha,a2 as ua,a3 as xa,ai as ga}from"./index-B8WbEA4p.js";import{c as fa,f as Cs}from"./energyInsights-D7pg09P8.js";import{R as _a}from"./RemoteRecordingPlayerModal-BvBx6MwJ.js";const ba=u.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Ea=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,ja=u.div`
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
`,Sa=u.div`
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
`,es=u.div`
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
`,Rt=u.button`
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
`,Ds=u.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Le=u.div`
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
`,wt=u.div`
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
`,ya=u.div`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 16px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,dt=u.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
  display: flex;
  flex-direction: column;
`,Ct=u.div`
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
`,ts=u.div`
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Na=u.div`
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
`,ss=u.div`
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
`,Ls=u.div`
  overflow-x: auto;
`,Ts=u.table`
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
`,lt=u.span`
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
`,Aa=u.div`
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
`,va={DESKTOP:"Desktop",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",LAPTOP:"Notebook",SERVER:"Servidor",PRINTER:"Impressora",SWITCH:"Switch",ROUTER:"Roteador",ACCESS_POINT:"Wi-Fi AP",UPS:"Nobreak",OTHER:"Rede"},$a={SENSOR_BATTERY:"Sensor bateria",CALIBRATED:"Calibrado",HARDWARE_MODEL:"Modelo hardware",OFFLINE:"Desligado"},Ra={BALANCED:"Equilibrado",HIGH_PERFORMANCE:"Alto Desempenho",POWER_SAVER:"Economia",ULTIMATE:"Desempenho Máx.",UNKNOWN:"—"};function T(t,o=2){return Number(t||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:o,maximumFractionDigits:o})}function K(t,o=1){return Number(t||0).toLocaleString("pt-BR",{minimumFractionDigits:o,maximumFractionDigits:o})}function Ie(t){const o=Number(t||0);return o>=1e3?`${K(o/1e3,2)} kW`:`${K(o,0)} W`}function wa(t){let o=String(t??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(o)&&(o=`'${o}`),`"${o.replace(/"/g,'""')}"`}function Ca(t){return t.asset_type==="MACHINE"?e.jsx(Gs,{size:14}):t.device_type==="PRINTER"?e.jsx(ns,{size:14}):t.device_type==="SWITCH"?e.jsx(ma,{size:14}):t.device_type==="ROUTER"||t.device_type==="ACCESS_POINT"?e.jsx(pa,{size:14}):t.device_type==="UPS"?e.jsx(Ut,{size:14}):e.jsx(ps,{size:14})}function Da({token:t,units:o=[],currentUser:_,energySyncNonce:a=0,onOpenMachineInMap:h,onOpenEnergySettings:C,onOpenPowerSchedules:A}){var Be,Ne,We,Re,at,Y,Ge;const[E,Z]=c.useState("REAL"),[D,d]=c.useState(30),[y,W]=c.useState("ALL"),[P,M]=c.useState("ALL"),[xe,k]=c.useState("UNIT"),[ue,v]=c.useState("ALL"),[me,F]=c.useState(""),[X,ce]=c.useState("COST"),[L,f]=c.useState(null),[ee,te]=c.useState(null),[ie,pe]=c.useState(!0),[Ee,ge]=c.useState(""),je=(_==null?void 0:_.role)==="ADMIN_N2",G=(_==null?void 0:_.role)==="DEMO",q=c.useCallback(async()=>{if(t){ge("");try{const r=P!=="ALL"?Number(P):null,x=[ve.getEnergyOverview(t,{days:D,unitId:r,assetScope:ue})];D!==30&&x.push(ve.getEnergyOverview(t,{days:30,unitId:r,assetScope:ue}));const[N,$]=await Promise.all(x);f(N),te(D===30?N:$||null)}catch(r){ge(r.message||"Falha ao carregar telemetria de energia.")}finally{pe(!1)}}},[t,D,P,ue]);c.useEffect(()=>{q()},[q,a]);const se=c.useMemo(()=>{const r=new Map;for(const x of o){const N=Zt(x);r.has(N)||r.set(N,ia(N))}return[...r.entries()].sort((x,N)=>x[0]===ws?1:N[0]===ws?-1:x[1].localeCompare(N[1],"pt-BR",{sensitivity:"base"})).map(([x,N])=>({key:x,label:N}))},[o]),ne=c.useMemo(()=>{const r=y==="ALL"?o:o.filter(x=>Zt(x)===y);return tt(r,x=>x.name)},[o,y]),g=c.useMemo(()=>fa(D===30?L:ee,L,{neighborhoodFilter:y,unitFilter:P}),[D,L,ee,y,P]),H=(L==null?void 0:L.real_consumption)||{},V=(L==null?void 0:L.installed_capacity)||{},de=(L==null?void 0:L.settings)||{},Oe=(L==null?void 0:L.by_unit)||[],fe=c.useMemo(()=>y==="ALL"?Oe:Oe.filter(r=>Zt({neighborhood:r.neighborhood})===y),[Oe,y]),Me=c.useMemo(()=>new Set(fe.map(r=>Number(r.unit_id))),[fe]),l=(g==null?void 0:g.byLocality)||[],S=(L==null?void 0:L.time_series)||[],ae=c.useMemo(()=>{var N,$;if(P!=="ALL"){const I=fe.find(Se=>Number(Se.unit_id)===Number(P));if(I!=null&&I.is_24h)return"regime 24h";if(((N=I==null?void 0:I.schedule)==null?void 0:N.work_start_hour)!==void 0&&(($=I==null?void 0:I.schedule)==null?void 0:$.work_end_hour)!==void 0)return`${I.schedule.work_start_hour}h–${I.schedule.work_end_hour}h`}const r=de.work_start_hour??7,x=de.work_end_hour??17;return`${r}h–${x}h padrão`},[P,fe,de.work_start_hour,de.work_end_hour]),re=c.useMemo(()=>{const r=[...fe];return E==="INSTALLED"?r.sort((x,N)=>N.installed_month_brl-x.installed_month_brl||N.installed_watts-x.installed_watts):r.sort((x,N)=>N.period_cost_brl-x.period_cost_brl||N.live_watts-x.live_watts)},[fe,E]),Xe=c.useMemo(()=>{const r=[...(L==null?void 0:L.top_consumers)||[]].filter($=>y==="ALL"||Me.has(Number($.unit_id))),x=me.trim().toLowerCase(),N=x?r.filter($=>[$.name,$.subtitle,$.unit_name,$.sector_name,$.cpu_model,$.inferred_chassis].map(I=>String(I||"").toLowerCase()).join(" ").includes(x)):r;return E==="INSTALLED"?N.sort(($,I)=>X==="WATTS"?I.installed_watts-$.installed_watts:I.installed_month_brl-$.installed_month_brl||I.installed_watts-$.installed_watts):N.sort(($,I)=>X==="WATTS"?I.live_watts-$.live_watts||I.period_cost_brl-$.period_cost_brl:I.period_cost_brl-$.period_cost_brl||I.live_watts-$.live_watts)},[L,me,X,E,y,Me]),ft=()=>{if(!L)return;const r=E==="INSTALLED"?["Unidade","Bairro","Regime","PCs","Ativos Rede","Potencia Instalada (W)","kWh/Hora","R$/Hora","kWh/Dia","R$/Dia","kWh/Mes","R$/Mes"]:["Unidade","Bairro","Regime","Online/Total PCs","Potencia Agora (W)",`Consumo ${D}d (kWh)`,`Custo ${D}d (R$)`,"Fora Expediente (kWh)","Fora Expediente (R$)"],x=re.map(R=>{var Fe,he,He,_e;return E==="INSTALLED"?[b(R.unit_name),b(R.neighborhood),R.is_24h?"24h":`${(Fe=R.schedule)==null?void 0:Fe.work_start_hour}h-${(he=R.schedule)==null?void 0:he.work_end_hour}h`,R.total_machines,R.total_network_devices,R.installed_watts,R.installed_hour_kwh,R.installed_hour_brl,R.installed_day_kwh,R.installed_day_brl,R.installed_month_kwh,R.installed_month_brl]:[b(R.unit_name),b(R.neighborhood),R.is_24h?"24h":`${(He=R.schedule)==null?void 0:He.work_start_hour}h-${(_e=R.schedule)==null?void 0:_e.work_end_hour}h`,`${R.online_machines}/${R.total_machines}`,R.live_watts,R.period_kwh,R.period_cost_brl,R.after_hours_kwh,R.after_hours_cost_brl]}),N="\uFEFF"+[r,...x].map(R=>R.map(wa).join(";")).join(`\r
`),$=new Blob([N],{type:"text/csv;charset=utf-8;"}),I=URL.createObjectURL($),Se=document.createElement("a");Se.href=I,Se.download=`pulso-energia-${E.toLowerCase()}-${D}d.csv`,Se.click(),URL.revokeObjectURL(I)},_t=Math.max(.01,...S.map(r=>Number(r.total_kwh||0))),st=Math.max(.01,...re.map(r=>E==="INSTALLED"?Number(r.installed_month_brl||0):Number(r.period_cost_brl||0)||Number(r.live_watts||0)));return e.jsxs(ba,{"data-energy-view":"true",children:[e.jsxs(Ea,{children:[e.jsxs(ja,{role:"tablist","aria-label":"Modo de cálculo de energia",children:[e.jsxs("button",{type:"button","data-energy-mode":"REAL",className:E==="REAL"?"active":"",onClick:()=>Z("REAL"),title:"Soma kWh real apenas enquanto cada equipamento permanece ligado (ONLINE)",children:[e.jsx(ps,{size:14})," Consumo real (ligados)"]}),e.jsxs("button",{type:"button","data-energy-mode":"INSTALLED",className:E==="INSTALLED"?"active":"",onClick:()=>Z("INSTALLED"),title:"Estima orçamento de energia considerando toda a frota cadastrada (mesmo desligados)",children:[e.jsx(Ut,{size:14})," Projeção por frota (hora / dia / mês)"]})]}),e.jsxs(Sa,{children:[E==="REAL"&&e.jsx(es,{children:[{d:1,label:"24h"},{d:7,label:"7 dias"},{d:30,label:"30 dias"}].map(r=>e.jsx("button",{type:"button",className:D===r.d?"active":"",onClick:()=>d(r.d),children:r.label},r.d))}),e.jsxs("select",{"aria-label":"Filtrar consumo por localidade",value:y,onChange:r=>{W(r.target.value),M("ALL")},children:[e.jsxs("option",{value:"ALL",children:["Todas as localidades (",se.length,")"]}),se.map(r=>e.jsx("option",{value:r.key,children:r.label},r.key))]}),e.jsxs("select",{"aria-label":"Filtrar consumo por unidade",value:P,onChange:r=>M(r.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",ne.length,")"]}),ne.map(r=>e.jsx("option",{value:String(r.id),children:b(r.name)},r.id))]}),e.jsxs("select",{"aria-label":"Filtrar tipo de equipamento","data-energy-scope-select":"true",value:ue,onChange:r=>v(r.target.value),children:[e.jsx("option",{value:"ALL",children:"PCs + Ativos de Rede"}),e.jsx("option",{value:"MACHINES",children:"Somente PCs (com agente)"}),e.jsx("option",{value:"NETWORK",children:"Somente Impressoras e Rede"})]}),!G&&e.jsxs(Rt,{type:"button",onClick:ft,disabled:!L,children:[e.jsx(Bt,{size:13})," CSV"]}),je&&C&&e.jsxs(Rt,{type:"button",onClick:C,"data-energy-open-settings":"true",children:[e.jsx(na,{size:13})," Tarifa (",T(de.effective_tariff_brl||1.125,3),"/kWh)"]}),je&&A&&e.jsxs(Rt,{type:"button",onClick:A,"data-energy-open-shutdown":"true",children:[e.jsx(da,{size:13})," Desligamento auto"]}),e.jsx(Rt,{type:"button",onClick:q,title:"Atualizar dados de energia",children:e.jsx(hs,{size:13})})]})]}),Ee&&e.jsx(wt,{$tone:"warn",children:e.jsx("span",{children:Ee})}),ie&&!L?e.jsx(dt,{children:e.jsx(ts,{children:e.jsx("span",{style:{fontSize:"0.82rem",color:"#64748B"},children:"Calculando telemetria energética das unidades..."})})}):e.jsxs(e.Fragment,{children:[E==="REAL"&&g&&e.jsxs("div",{"data-energy-quick-summary":"true",style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))",gap:12},children:[e.jsxs("div",{style:{background:"#FFFFFF",border:"1px solid rgba(30, 36, 32, 0.09)",borderLeft:"3px solid #2D6A4F",borderRadius:12,padding:"14px 16px",display:"flex",flexDirection:"column",gap:5},children:[e.jsx("span",{style:{fontSize:"0.73rem",fontWeight:600,color:"#526058"},children:"Gastando agora (Online)"}),e.jsxs("span",{style:{fontFamily:"monospace",fontSize:"1.38rem",fontWeight:700,color:"#1E2420"},children:[T(g.liveCostPerHourBrl),"/hora"]}),e.jsxs("span",{style:{fontSize:"0.72rem",color:"#526058"},children:[e.jsx("strong",{children:g.onlineAssets})," ativos ligados · ",Cs(g.liveWatts)," agora"]})]}),e.jsxs("div",{style:{background:"#FFFFFF",border:"1px solid rgba(30, 36, 32, 0.09)",borderLeft:"3px solid #D97706",borderRadius:12,padding:"14px 16px",display:"flex",flexDirection:"column",gap:5},children:[e.jsx("span",{style:{fontSize:"0.73rem",fontWeight:600,color:"#526058"},children:"Ontem (dentro vs fora do expediente)"}),e.jsx("span",{style:{fontFamily:"monospace",fontSize:"1.38rem",fontWeight:700,color:"#1E2420"},children:g.yesterday.hasData?T(g.yesterday.totalBrl):"Sem registro"}),g.yesterday.hasData&&e.jsxs("div",{"aria-hidden":"true",style:{height:6,borderRadius:999,background:"rgba(30,36,32,0.08)",overflow:"hidden",display:"flex"},children:[e.jsx("div",{style:{width:`${g.yesterday.totalKwh>0?g.yesterday.workKwh/g.yesterday.totalKwh*100:100}%`,background:"#2D6A4F"}}),e.jsx("div",{style:{width:`${g.yesterday.totalKwh>0?g.yesterday.afterHoursKwh/g.yesterday.totalKwh*100:0}%`,background:"#D97706"}})]}),e.jsx("span",{style:{fontSize:"0.72rem",color:"#526058"},children:g.yesterday.hasData?e.jsxs(e.Fragment,{children:["Expediente: ",e.jsx("strong",{children:T(g.yesterday.workBrl)})," · Fora:"," ",e.jsx("strong",{style:{color:"#B45309"},children:T(g.yesterday.afterHoursBrl)})]}):"Aguardando fechamento diário desta seleção"})]}),e.jsxs("div",{style:{background:"#FFFFFF",border:"1px solid rgba(30, 36, 32, 0.09)",borderLeft:"3px solid #0F766E",borderRadius:12,padding:"14px 16px",display:"flex",flexDirection:"column",gap:5},children:[e.jsx("span",{style:{fontSize:"0.73rem",fontWeight:600,color:"#526058"},children:"Últimos 7 dias vs semana passada"}),e.jsx("span",{style:{fontFamily:"monospace",fontSize:"1.38rem",fontWeight:700,color:"#1E2420"},children:T(g.thisWeek7d.totalBrl)}),e.jsx("span",{style:{fontSize:"0.72rem",color:"#526058"},children:g.lastWeek7d.hasData?e.jsxs(e.Fragment,{children:["Semana passada: ",e.jsx("strong",{children:T(g.lastWeek7d.totalBrl)}),g.weekDeltaPct!==null&&e.jsxs("strong",{style:{marginLeft:6,color:g.weekDeltaPct<=0?"#2D6A4F":"#B45309"},children:["(",g.weekDeltaPct>0?`+${g.weekDeltaPct}%`:`${g.weekDeltaPct}%`,")"]})]}):"Sem 14 dias completos de histórico ainda"})]}),e.jsxs("div",{style:{background:"#FFFFFF",border:"1px solid rgba(30, 36, 32, 0.09)",borderLeft:"3px solid #64748B",borderRadius:12,padding:"14px 16px",display:"flex",flexDirection:"column",gap:5},children:[e.jsx("span",{style:{fontSize:"0.73rem",fontWeight:600,color:"#526058"},children:"Equipamentos desligados (Off)"}),e.jsx("span",{style:{fontFamily:"monospace",fontSize:"1.38rem",fontWeight:700,color:"#1E2420"},children:T(g.offlineHistoricalCostBrl)}),e.jsxs("span",{style:{fontSize:"0.72rem",color:"#526058"},children:["Gasto deles em ",D===1?"24h":`${D}d`," · ",e.jsx("strong",{children:g.offlineAssets})," off agora (poupam ~",T(g.offlineSavedPerHourBrl),"/h)"]})]})]}),E==="REAL"?e.jsxs(Ds,{"data-energy-kpis":"REAL",children:[e.jsxs(Le,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Total no período (",D===1?"24h":`${D}d`,")"]}),e.jsx("span",{className:"k-val",children:T(g?g.periodCostBrl:H.period_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[K(g?g.periodKwh:H.period_kwh,2)," kWh · Projeção ~",T(g?g.projectedMonthCostBrl:H.projected_month_cost_brl),"/mês"]})]}),e.jsxs(Le,{$dot:"#1F7A54",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Dentro do expediente"]}),e.jsx("span",{className:"k-val",children:T(g?g.workCostBrl:Math.max(0,Number(H.period_cost_brl||0)-Number(H.after_hours_cost_brl||0)))}),e.jsxs("span",{className:"k-sub",children:[K(g?g.workKwh:Math.max(0,Number(H.period_kwh||0)-Number(H.after_hours_kwh||0)),2)," kWh · ",ae]})]}),e.jsxs(Le,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Fora do expediente"]}),e.jsx("span",{className:"k-val",children:T(g?g.afterHoursCostBrl:H.after_hours_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[K(g?g.afterHoursKwh:H.after_hours_kwh,2)," kWh (",K(g?g.afterHoursPct:H.after_hours_pct,1),"% do consumo)"]})]}),e.jsxs(Le,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Potência online agora"]}),e.jsx("span",{className:"k-val",children:Ie(g?g.liveWatts:H.live_watts)}),e.jsx("span",{className:"k-sub",children:g?`${g.onlineMachines}/${g.totalMachines} PCs · ${g.onlineNet}/${g.totalNet} rede`:`${H.online_assets_count||0} ativo(s) ligado(s)`})]}),e.jsxs(Le,{$dot:"#475569",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Tarifa & CO₂"]}),e.jsxs("span",{className:"k-val",children:[K((g?g.periodKwh:Number(H.period_kwh||0))*Number(de.co2_kg_per_kwh||.0385),2)," kg"]}),e.jsxs("span",{className:"k-sub",children:[de.city_name||"Ipojuca - PE"," · ",T(de.effective_tariff_brl||1.125,3),"/kWh"]})]})]}):e.jsxs(Ds,{"data-energy-kpis":"INSTALLED",children:[e.jsxs(Le,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Potência da frota"]}),e.jsx("span",{className:"k-val",children:Ie(V.total_installed_watts)}),e.jsxs("span",{className:"k-sub",children:[V.total_assets||0," equipamento(s) (",V.machines_count||0," PCs · ",V.network_devices_count||0," rede)"]})]}),e.jsxs(Le,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por hora"]}),e.jsx("span",{className:"k-val",children:T((Be=V.per_hour)==null?void 0:Be.cost_brl,3)}),e.jsxs("span",{className:"k-sub",children:[K((Ne=V.per_hour)==null?void 0:Ne.kwh,3)," kWh/hora (todos em operação)"]})]}),e.jsxs(Le,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por dia"]}),e.jsx("span",{className:"k-val",children:T((We=V.per_day)==null?void 0:We.cost_brl)}),e.jsxs("span",{className:"k-sub",children:[K((Re=V.per_day)==null?void 0:Re.kwh,2)," kWh/dia (conforme expediente de cada unidade)"]})]}),e.jsxs(Le,{$dot:"#0F766E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por mês"]}),e.jsx("span",{className:"k-val",children:T((at=V.per_month)==null?void 0:at.cost_brl)}),e.jsxs("span",{className:"k-sub",children:[K((Y=V.per_month)==null?void 0:Y.kwh,1)," kWh/mês · ",de.utility_provider||"Neoenergia PE"]})]}),e.jsxs(Le,{$dot:"#475569",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Pegada mensal estimada"]}),e.jsxs("span",{className:"k-val",children:[K((Ge=V.per_month)==null?void 0:Ge.co2_kg,1)," kg"]}),e.jsx("span",{className:"k-sub",children:"CO₂ eq./mês (matriz elétrica Brasil · SIN)"})]})]}),E==="REAL"?H.after_hours_cost_brl>0?e.jsxs(wt,{$tone:"warn",children:[e.jsxs("span",{children:[e.jsx(la,{size:14,style:{verticalAlign:"middle",marginRight:6}}),e.jsx("strong",{children:"Oportunidade de economia:"})," desligando estações ociosas fora do expediente (",ae,"), a rede pode economizar aproximadamente"," ",e.jsxs("strong",{children:[T(H.estimated_monthly_savings_brl),"/mês"]})," (",K(H.after_hours_kwh*(D===30?1:30/D),1)," kWh/mês)."]}),e.jsx("span",{style:{fontSize:"0.71rem",opacity:.9},children:"Unidades 24h e switches/roteadores não entram como desperdício."})]}):e.jsx(wt,{$tone:"ok",children:e.jsxs("span",{children:[e.jsx(ca,{size:14,style:{verticalAlign:"middle",marginRight:6}}),e.jsx("strong",{children:"Medição real ativa (amostragem minuto a minuto):"})," soma kWh apenas enquanto cada equipamento permanece ligado (`ONLINE`). Quer simular o orçamento total mesmo com equipamentos desligados? Alterne para"," ",e.jsx("strong",{children:"Projeção por frota (hora / dia / mês)"})," acima."]})}):e.jsx(wt,{$tone:"ok",children:e.jsxs("span",{children:[e.jsx("strong",{children:"Modo Projeção por Frota Cadastrada:"})," calcula o consumo por ",e.jsx("strong",{children:"hora, dia e mês"})," considerando todos os equipamentos cadastrados em cada unidade — ",e.jsx("strong",{children:"mesmo que estejam desligados agora"})," (PCs/impressoras pelo expediente da unidade; switches, roteadores e APs em regime 24h)."]})}),e.jsxs(ya,{children:[e.jsxs(dt,{children:[e.jsx(Ct,{children:e.jsxs("div",{children:[e.jsx("h3",{children:E==="REAL"?`Curva de consumo real (${D===1?"últimas 24h":`últimos ${D} dias`})`:"Custo mensal projetado por unidade (R$/mês)"}),e.jsx("span",{className:"sub",children:E==="REAL"?"Separação automática entre expediente e consumo fora do horário":"Baseado na quantidade e perfil de hardware cadastrado em cada unidade"})]})}),e.jsx(ts,{children:E==="REAL"?S.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B",padding:"18px 0"},children:"Aguardando as primeiras amostras horárias das máquinas online. O acumulador registra o consumo a cada 60 segundos automaticamente."}):e.jsxs(Na,{children:[e.jsx("div",{className:"bars",children:S.slice(-24).map(r=>{const x=Math.max(4,Math.round(r.total_kwh/_t*100)),N=r.total_kwh>0?r.after_hours_kwh/r.total_kwh*x:0,$=Math.max(0,x-N);return e.jsxs("div",{className:"col",title:`${r.label}: ${K(r.total_kwh,3)} kWh (${T(r.cost_brl)}) · Expediente: ${K(r.work_kwh,3)} kWh · Fora: ${K(r.after_hours_kwh,3)} kWh`,children:[N>.5&&e.jsx("div",{className:"seg-after",style:{height:`${N}%`}}),$>.5&&e.jsx("div",{className:"seg-work",style:{height:`${$}%`}})]},r.key)})}),e.jsx("div",{className:"labels",children:S.slice(-24).map((r,x,N)=>e.jsx("span",{className:"lbl",children:N.length<=12||x%2===0?r.label:""},r.key))}),e.jsxs("div",{className:"legend",children:[e.jsxs("span",{children:[e.jsx("span",{className:"dot",style:{background:"#2D6A4F"}}),"Horário de expediente"]}),e.jsxs("span",{children:[e.jsx("span",{className:"dot",style:{background:"#D97706"}}),"Fora do expediente"]})]})]}):re.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma unidade cadastrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:re.slice(0,8).map(r=>{const x=Math.max(4,Math.round(r.installed_month_brl/st*100));return e.jsxs(ss,{children:[e.jsxs("div",{className:"top",children:[e.jsxs("span",{className:"u-name",children:[b(r.unit_name),r.is_24h?" (24h)":""]}),e.jsxs("span",{className:"u-val",children:[T(r.installed_month_brl),"/mês"]})]}),e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill-work",style:{width:`${x}%`}})}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[r.total_machines," PC(s) · ",r.total_network_devices," rede · ",Ie(r.installed_watts)]}),e.jsxs("span",{children:[T(r.installed_hour_brl,3),"/h · ",T(r.installed_day_brl),"/dia"]})]})]},r.unit_id)})})})]}),e.jsxs(dt,{children:[e.jsxs(Ct,{children:[e.jsxs("div",{children:[e.jsx("h3",{children:xe==="LOCALITY"?"Consumo por localidade (bairro)":E==="REAL"?"Unidades que mais consomem (real)":"Distribuição por unidade (hora / dia / mês)"}),e.jsxs("span",{className:"sub",children:["Clique em um item para filtrar · Tarifa: ",T(de.effective_tariff_brl||1.125,3),"/kWh"]})]}),e.jsxs(es,{children:[e.jsx("button",{type:"button",className:xe==="UNIT"?"active":"",onClick:()=>k("UNIT"),children:"Unidades"}),e.jsx("button",{type:"button",className:xe==="LOCALITY"?"active":"",onClick:()=>k("LOCALITY"),children:"Localidades"})]})]}),e.jsx(ts,{children:xe==="LOCALITY"?l.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma localidade encontrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:(()=>{const r=Math.max(.01,...l.map(x=>E==="INSTALLED"?x.installedMonthBrl:x.periodCostBrl||x.liveWatts));return l.slice(0,8).map(x=>{const N=E==="INSTALLED"?x.installedMonthBrl:x.periodCostBrl>0?x.periodCostBrl:x.liveWatts,$=Math.max(3,Math.round(N/r*100)),I=E==="REAL"&&x.periodKwh>0?x.afterHoursKwh/x.periodKwh:0,Se=Math.max(0,$*(1-I)),R=Math.max(0,$*I);return e.jsxs(ss,{onClick:()=>{W(y===x.key?"ALL":x.key),M("ALL")},style:{cursor:"pointer"},title:`Clique para filtrar pela localidade ${x.label}`,children:[e.jsxs("div",{className:"top",children:[e.jsx("span",{className:"u-name",children:x.label}),e.jsx("span",{className:"u-val",children:E==="INSTALLED"?`${T(x.installedMonthBrl)}/mês`:`${T(x.periodCostBrl)} · ${T(x.liveCostPerHourBrl)}/h`})]}),e.jsxs("div",{className:"track",children:[e.jsx("div",{className:"fill-work",style:{width:`${Se}%`}}),R>.5&&e.jsx("div",{className:"fill-after",style:{width:`${R}%`}})]}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[x.unitsCount," unidade(s) · ",x.onlineAssets,"/",x.totalAssets," ligados (",Cs(x.liveWatts),")"]}),e.jsxs("span",{children:["Fora exp.: ",T(x.afterHoursCostBrl)]})]})]},x.key)})})()}):re.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma unidade encontrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:re.slice(0,7).map(r=>{const x=E==="INSTALLED"?r.installed_month_brl:r.period_cost_brl>0?r.period_cost_brl:r.live_watts,N=Math.max(3,Math.round(x/st*100)),$=E==="REAL"&&r.period_kwh>0?r.after_hours_kwh/r.period_kwh:0,I=Math.max(0,N*(1-$)),Se=Math.max(0,N*$),R=E==="INSTALLED"?r.top_installed_consumer:r.top_consumer,Fe=Number(r.live_watts||0)/1e3*Number(r.effective_tariff_brl||de.effective_tariff_brl||1.125);return e.jsxs(ss,{onClick:()=>M(he=>String(he)===String(r.unit_id)?"ALL":String(r.unit_id)),style:{cursor:"pointer"},title:`Clique para filtrar por ${b(r.unit_name)}`,children:[e.jsxs("div",{className:"top",children:[e.jsxs("span",{className:"u-name",children:[b(r.unit_name),r.is_24h&&e.jsx(lt,{$bg:"rgba(29,78,216,0.1)",$fg:"#1D4ED8",style:{marginLeft:6},children:"24h"})]}),e.jsx("span",{className:"u-val",children:E==="INSTALLED"?`${K(r.installed_month_kwh,1)} kWh/mês`:r.period_cost_brl>0?`${T(r.period_cost_brl)} · ${T(Fe)}/h`:`${T(Fe)}/h (${Ie(r.live_watts)})`})]}),e.jsxs("div",{className:"track",children:[e.jsx("div",{className:"fill-work",style:{width:`${I}%`}}),Se>.5&&e.jsx("div",{className:"fill-after",style:{width:`${Se}%`}})]}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[b(r.neighborhood)," ·"," ",E==="INSTALLED"?`${r.total_machines} PC(s) + ${r.total_network_devices} rede`:`${r.online_machines}/${r.total_machines} PCs ligados · ${Ie(r.live_watts)}`]}),e.jsx("span",{children:R?`Maior: ${R.name}`:"Sem equipamentos"})]})]},r.unit_id)})})})]})]}),e.jsxs(dt,{"data-energy-units-table":"true",children:[e.jsx(Ct,{children:e.jsxs("div",{children:[e.jsx("h3",{children:"Detalhamento energético por unidade"}),e.jsx("span",{className:"sub",children:E==="INSTALLED"?"Projeção de custo por hora, dia e mês com todos os equipamentos cadastrados na unidade":`Medição real acumulada nos últimos ${D===1?"24h":`${D} dias`} + potência atual ligada`})]})}),e.jsx(Ls,{children:e.jsxs(Ts,{children:[e.jsx("thead",{children:E==="INSTALLED"?e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade / Bairro"}),e.jsx("th",{children:"Frota cadastrada"}),e.jsx("th",{children:"Regime"}),e.jsx("th",{className:"num",children:"Potência instalada"}),e.jsx("th",{className:"num",children:"Por hora"}),e.jsx("th",{className:"num",children:"Por dia"}),e.jsx("th",{className:"num",children:"Por mês"}),e.jsx("th",{children:"Maior consumidor"})]}):e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade / Bairro"}),e.jsx("th",{children:"Ligados agora"}),e.jsx("th",{className:"num",children:"Potência agora"}),e.jsxs("th",{className:"num",children:["Consumo (",D===1?"24h":`${D}d`,")"]}),e.jsxs("th",{className:"num",children:["Custo (",D===1?"24h":`${D}d`,")"]}),e.jsx("th",{className:"num",children:"Fora expediente"}),e.jsx("th",{children:"Maior consumidor"})]})}),e.jsx("tbody",{children:re.map(r=>{var N,$,I;const x=E==="INSTALLED"?r.top_installed_consumer:r.top_consumer;return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:b(r.unit_name)}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:b(r.neighborhood)})]}),E==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsxs("td",{children:[e.jsx("strong",{children:r.total_machines})," PC(s) · ",e.jsx("strong",{children:r.total_network_devices})," rede"]}),e.jsx("td",{children:e.jsx(lt,{$bg:r.is_24h?"rgba(29,78,216,0.1)":"rgba(45,106,79,0.1)",$fg:r.is_24h?"#1D4ED8":"#166534",children:r.is_24h?"24h · 30d/mês":`${(N=r.schedule)==null?void 0:N.work_start_hour}h–${($=r.schedule)==null?void 0:$.work_end_hour}h (${(I=r.schedule)==null?void 0:I.days_per_month}d/mês)`})}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:Ie(r.installed_watts)})}),e.jsxs("td",{className:"num",children:[e.jsx("div",{children:T(r.installed_hour_brl,3)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[K(r.installed_hour_kwh,3)," kWh"]})]}),e.jsxs("td",{className:"num",children:[e.jsx("div",{children:T(r.installed_day_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[K(r.installed_day_kwh,2)," kWh"]})]}),e.jsxs("td",{className:"num",children:[e.jsx("strong",{style:{color:"#166534"},children:T(r.installed_month_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[K(r.installed_month_kwh,1)," kWh"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("td",{children:[e.jsx("strong",{children:r.online_machines}),"/",r.total_machines," PCs ·"," ",e.jsx("strong",{children:r.online_network_devices}),"/",r.total_network_devices," rede"]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:Ie(r.live_watts)})}),e.jsxs("td",{className:"num",children:[K(r.period_kwh,2)," kWh"]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:T(r.period_cost_brl)})}),e.jsxs("td",{className:"num",children:[e.jsx("span",{style:{color:r.after_hours_cost_brl>0?"#B45309":"#64748B",fontWeight:600},children:T(r.after_hours_cost_brl)}),r.after_hours_pct>0&&e.jsxs("div",{style:{fontSize:"0.67rem",color:"#B45309"},children:[K(r.after_hours_pct,1),"%"]})]})]}),e.jsx("td",{children:x?e.jsxs("span",{style:{fontSize:"0.74rem",fontWeight:600},children:[x.name," ",e.jsxs("span",{style:{fontFamily:"monospace",color:"#64748B",fontWeight:500},children:["(",Ie(E==="INSTALLED"?x.installed_watts:x.live_watts),")"]})]}):e.jsx("span",{style:{color:"#94A3B8"},children:"—"})})]},r.unit_id)})})]})})]}),e.jsxs(dt,{"data-energy-consumers-table":"true",children:[e.jsxs(Ct,{children:[e.jsxs("div",{children:[e.jsxs("h3",{children:["Equipamentos que mais consomem energia (",Xe.length,")"]}),e.jsx("span",{className:"sub",children:"Identifique quais computadores, impressoras ou switches mais puxam potência e pesam na fatura"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[e.jsxs(Aa,{children:[e.jsx("span",{className:"ico",children:e.jsx(is,{size:13})}),e.jsx("input",{type:"text",placeholder:"Buscar máquina, CPU, unidade ou ativo...",value:me,onChange:r=>F(r.target.value)})]}),e.jsxs(es,{children:[e.jsx("button",{type:"button",className:X==="COST"?"active":"",onClick:()=>ce("COST"),children:"Maior custo"}),e.jsx("button",{type:"button",className:X==="WATTS"?"active":"",onClick:()=>ce("WATTS"),children:"Maior potência (W)"})]})]})]}),e.jsx(Ls,{children:Xe.length===0?e.jsx("div",{style:{padding:28,textAlign:"center",fontSize:"0.8rem",color:"#64748B"},children:"Nenhum equipamento encontrado para os filtros aplicados."}):e.jsxs(Ts,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Equipamento / Hardware"}),e.jsx("th",{children:"Unidade & Setor"}),e.jsx("th",{children:"Perfil & Origem"}),e.jsx("th",{className:"num",children:E==="INSTALLED"?"Potência típica":"Potência agora"}),E==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsx("th",{className:"num",children:"Por hora"}),e.jsx("th",{className:"num",children:"Por dia"}),e.jsx("th",{className:"num",children:"Por mês"})]}):e.jsxs(e.Fragment,{children:[e.jsxs("th",{className:"num",children:["Consumo (",D===1?"24h":`${D}d`,")"]}),e.jsxs("th",{className:"num",children:["Custo (",D===1?"24h":`${D}d`,")"]}),e.jsx("th",{className:"num",children:"Fora expediente"})]})]})}),e.jsx("tbody",{children:Xe.slice(0,40).map(r=>{const x=r.asset_type==="MACHINE"&&h,N=r.power_plan==="HIGH_PERFORMANCE"||r.power_plan==="ULTIMATE";return e.jsxs("tr",{className:x?"clickable":"",onClick:()=>{x&&h(r.asset_id)},children:[e.jsx("td",{children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:9},children:[e.jsx("span",{style:{width:28,height:28,borderRadius:7,background:r.is_online?"rgba(45,106,79,0.1)":"rgba(100,116,139,0.1)",color:r.is_online?"#2D6A4F":"#64748B",display:"inline-flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:Ca(r)}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontWeight:700,display:"flex",alignItems:"center",gap:6},children:[e.jsx("span",{children:r.name}),e.jsx(lt,{$bg:r.is_online?"rgba(31,122,84,0.11)":"rgba(100,116,139,0.12)",$fg:r.is_online?"#166534":"#475569",children:r.is_online?"Ligado":"Desligado"})]}),e.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[r.subtitle||"—",r.cpu_tdp_watts?` · TDP ${r.cpu_tdp_watts}W`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:b(r.unit_name)}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B",display:"flex",alignItems:"center",gap:3},children:r.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(Mt,{size:10})," ",b(r.sector_name)]}):"—"})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",gap:5,flexWrap:"wrap"},children:[e.jsx(lt,{$bg:"rgba(30,36,32,0.06)",$fg:"#334155",children:va[r.inferred_chassis]||r.inferred_chassis}),N&&e.jsx(lt,{$bg:"rgba(217,119,6,0.14)",$fg:"#92400E",title:"Plano Windows em Alto Desempenho consome mais em ociosidade",children:Ra[r.power_plan]})]}),e.jsx("div",{style:{fontSize:"0.68rem",color:"#64748B",marginTop:2},children:$a[r.estimation_source]||r.estimation_source})]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:Ie(E==="INSTALLED"?r.installed_watts:r.live_watts)})}),E==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsx("td",{className:"num",children:T(r.installed_hour_brl,3)}),e.jsx("td",{className:"num",children:T(r.installed_day_brl)}),e.jsxs("td",{className:"num",children:[e.jsx("strong",{style:{color:"#166534"},children:T(r.installed_month_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[K(r.installed_month_kwh,1)," kWh"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("td",{className:"num",children:[e.jsxs("div",{children:[K(r.period_kwh,2)," kWh"]}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[K(r.online_hours,1),"h ligado"]})]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:T(r.period_cost_brl)})}),e.jsx("td",{className:"num",children:e.jsx("span",{style:{color:r.after_hours_cost_brl>0?"#B45309":"#64748B",fontWeight:600},children:T(r.after_hours_cost_brl)})})]})]},`${r.asset_type}-${r.asset_id}`)})})]})})]})]})]})}const La=u.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Ta=u.section`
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
`,ka=u.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,Ia=u.div`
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
`,Pa=u.div`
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
`,Oa=u.button`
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
`,ks=u.button`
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
`,Ma=u.div`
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
`,Ba=u.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:t,theme:o})=>t?o.colors.brandPrimary:o.colors.borderStrong};
  background: ${({$active:t})=>t?"rgba(45, 106, 79, 0.11)":"transparent"};
  color: ${({$active:t,theme:o})=>t?o.colors.brandPrimary:o.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({$active:t})=>t?700:500};
  cursor: pointer;
`,Fa=u.div`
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
`,za=u.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Dt=u.div`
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
`,ct=u.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
`,Lt=u.div`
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
`,mt=u.div`
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Is=u.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
  gap: 10px;
`,Ue=u.div`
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
`,Ua=u.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`,pt=u.div`
  width: 100%;
  overflow-x: auto;
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: 8px;
`,ht=u.table`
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
`,Wa=u.span`
  display: inline-block;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 700;
  margin: 0 4px 3px 0;
  background: ${({$tone:t})=>t==="crit"?"rgba(200, 30, 30, 0.11)":"rgba(217, 119, 6, 0.13)"};
  color: ${({$tone:t})=>t==="crit"?"#991B1B":"#92400E"};
`,Ga=u.div`
  padding: 9px 13px;
  border-radius: 7px;
  font-size: 0.77rem;
  font-weight: 600;
  background: ${({$err:t})=>t?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.10)"};
  color: ${({$err:t})=>t?"#991B1B":"#166534"};
  border: 1px solid ${({$err:t})=>t?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,Ha=[{key:"SLA",label:"1. SLA & Disponibilidade"},{key:"ENERGY",label:"2. Consumo de Energia"},{key:"PRINTING",label:"3. Auditoria de Impressões (LGPD)"},{key:"INVENTORY",label:"4. Inventário Crítico & Produtividade TI"}];function J(t,o=2){return Number(t||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:o,maximumFractionDigits:o})}function $e(t,o=1){return Number(t||0).toLocaleString("pt-BR",{minimumFractionDigits:o,maximumFractionDigits:o})}function Ft(t){if(!t)return"—";const o=new Date(t);return Number.isNaN(o.getTime())?String(t):o.toLocaleDateString("pt-BR",{timeZone:"America/Recife"})}function Vs(t){if(!t)return"—";const o=new Date(t);return Number.isNaN(o.getTime())?String(t):o.toLocaleString("pt-BR",{timeZone:"America/Recife"})}function O(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const Va={PRINTER:"Impressora",SWITCH:"Switch",ROUTER:"Roteador",ACCESS_POINT:"Access Point",UPS:"Nobreak",OTHER:"Rede"};function Ks(t){return t.asset_type==="MACHINE"?us(t.inferred_chassis||t.chassis_type||"DESKTOP"):Va[String(t.device_type||"").toUpperCase()]||"Rede"}function Ka(t,o){var F,X,ce,L;const _=new Set(o),a=t.sla||{},h=t.energy||{},C=t.printing||{},A=t.inventory_support||{},E=A.chassis_breakdown||{},D=(t.by_unit_consolidated||[]).map(f=>`<tr>
        <td><strong>${O(b(f.unit_name))}</strong></td>
        <td>${O(b(f.neighborhood))}</td>
        <td class="num">${f.online_machines}/${f.total_machines}</td>
        <td class="num">${f.desktops_count||0}D · ${f.laptops_count||0}NB${f.other_chassis_count?` · ${f.other_chassis_count}O`:""}</td>
        <td class="num">${f.online_network_devices}/${f.total_network_devices}</td>
        <td class="num">${$e(f.availability_pct,1)}%</td>
        <td class="num">${O(J(f.energy_real_brl))}</td>
        <td class="num">${O(J(f.energy_installed_month_brl))}</td>
        <td class="num">${Number(f.printed_pages||0).toLocaleString("pt-BR")}</td>
        <td class="num">${f.open_alerts}</td>
      </tr>`).join(""),d=_.has("SLA")?`<section class="block">
        <h2>1. SLA, Disponibilidade e Consolidado por Unidade</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Disponibilidade Geral</span><strong>${$e(a.overall_availability_pct,1)}%</strong></div>
          <div class="kpi"><span>Frota (Desktop × Notebook)</span><strong>${E.desktops||0} Desk · ${E.laptops||0} Note</strong></div>
          <div class="kpi"><span>Ativos de Rede Online</span><strong>${a.online_network_devices||0} / ${a.total_network_devices||0}</strong></div>
          <div class="kpi"><span>Alertas Abertos / Inativos &gt;24h</span><strong>${a.open_alerts||0} / ${a.inactive_24h_count||0}</strong></div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Unidade</th><th>Bairro</th><th class="num">PCs</th><th class="num">Desk/Note</th><th class="num">Rede</th><th class="num">Disp.</th>
              <th class="num">Energia Real</th><th class="num">Frota / Mês</th><th class="num">Páginas</th><th class="num">Alertas</th>
            </tr>
          </thead>
          <tbody>${D||'<tr><td colspan="10">Sem unidades no filtro.</td></tr>'}</tbody>
        </table>
      </section>`:"",y=(h.top_consumers||[]).slice(0,12).map(f=>`<tr>
        <td><strong>${O(b(f.name))}</strong></td>
        <td>${O(b(f.unit_name))}</td>
        <td>${O(Ks(f))}</td>
        <td class="num">${Math.round(Number(f.live_watts||0))} W</td>
        <td class="num">${$e(f.period_kwh,2)} kWh</td>
        <td class="num">${O(J(f.period_cost_brl))}</td>
      </tr>`).join(""),W=_.has("ENERGY")?`<section class="block">
        <h2>2. Consumo de Energia Elétrica (${O(h.city_name||"Ipojuca - PE")} · ${O(h.utility_provider||"Neoenergia Pernambuco")})</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Consumo Real (Ligados)</span><strong>${$e(h.real_kwh,2)} kWh (${O(J(h.real_cost_brl))})</strong></div>
          <div class="kpi"><span>Fora do Expediente</span><strong>${O(J(h.after_hours_cost_brl))}</strong></div>
          <div class="kpi"><span>Frota Instalada (Dia / Mês)</span><strong>${O(J(h.installed_day_brl))} / ${O(J(h.installed_month_brl))}</strong></div>
          <div class="kpi"><span>Tarifa Efetiva / CO₂</span><strong>${O(J(h.effective_tariff_brl,3))}/kWh · ${$e(h.co2_kg,2)} kg</strong></div>
        </div>
        <table>
          <thead><tr><th>Equipamento</th><th>Unidade</th><th>Tipo</th><th class="num">Potência</th><th class="num">kWh Período</th><th class="num">Custo Real</th></tr></thead>
          <tbody>${y||'<tr><td colspan="6">Sem registros energéticos no período.</td></tr>'}</tbody>
        </table>
      </section>`:"",P=!!C.has_cost_configured,M=f=>f!=null?Number(f).toLocaleString("pt-BR",{style:"currency",currency:"BRL"}):"—",xe=(C.by_printer||[]).slice(0,15).map(f=>{const ee=Number(f.snmp_color_pages_period||0)>0?`${Number(f.snmp_pages_period||0).toLocaleString("pt-BR")} <small style="color:#64748B">(P&amp;B ${Number(f.snmp_mono_pages_period||0).toLocaleString("pt-BR")} / Cor ${Number(f.snmp_color_pages_period||0).toLocaleString("pt-BR")})</small>`:Number(f.snmp_pages_period||0).toLocaleString("pt-BR");return`<tr>
          <td><strong>${O(b(f.name))}</strong>${f.is_color_printer?' <small style="color:#1D4ED8">[Cor]</small>':""}</td>
          <td>${O(b(f.unit_name))}</td>
          <td>${O(f.address)}</td>
          <td class="num">${f.min_toner_pct!==null&&f.min_toner_pct!==void 0?`${f.min_toner_pct}%`:"—"}</td>
          <td class="num">${f.jobs_count}</td>
          <td class="num">${Number(f.pages_total||0).toLocaleString("pt-BR")}</td>
          <td class="num"><strong>${ee}</strong></td>
          ${P?`<td class="num">${f.cost_configured?O(M(f.estimated_cost_brl)):"—"}</td>`:""}
        </tr>`}).join(""),k=(C.by_user||[]).slice(0,15).map(f=>`<tr>
        <td><strong>${O(f.user_name)}</strong></td>
        <td>${O((f.machines||[]).join(", ")||"—")}</td>
        <td class="num">${f.jobs_count}</td>
        <td class="num"><strong>${Number(f.pages_total||0).toLocaleString("pt-BR")}</strong></td>
      </tr>`).join(""),ue=_.has("PRINTING")?`<section class="block">
        <h2>3. Auditoria de Impressões (LGPD — Sem Coleta de Nomes de Documentos)</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Auditado (Agentes)</span><strong>${Number(C.total_pages||0).toLocaleString("pt-BR")}</strong></div>
          <div class="kpi"><span>Real Impressoras (SNMP)</span><strong>${Number(C.total_snmp_pages||0).toLocaleString("pt-BR")}</strong></div>
          <div class="kpi"><span>Trabalhos Impressos</span><strong>${Number(C.total_jobs||0).toLocaleString("pt-BR")}</strong></div>
          ${P?`<div class="kpi"><span>Custo Estimado</span><strong>${O(M(C.total_estimated_cost_brl))}</strong></div>`:`<div class="kpi"><span>Usuários Auditados / Falhas</span><strong>${C.unique_users||0} / ${C.total_errors||0}</strong></div>`}
        </div>
        <h3>Por Impressora</h3>
        <table>
          <thead><tr><th>Impressora</th><th>Unidade</th><th>Endereço</th><th class="num">Toner Mín.</th><th class="num">Trabalhos</th><th class="num">Agentes</th><th class="num">Período (SNMP)</th>${P?'<th class="num">Custo (R$)</th>':""}</tr></thead>
          <tbody>${xe||`<tr><td colspan="${P?8:7}">Sem impressões auditadas no período.</td></tr>`}</tbody>
        </table>
        <h3>Por Usuário</h3>
        <table>
          <thead><tr><th>Usuário</th><th>Estações</th><th class="num">Trabalhos</th><th class="num">Páginas</th></tr></thead>
          <tbody>${k||'<tr><td colspan="4">Sem impressões por usuário no período.</td></tr>'}</tbody>
        </table>
      </section>`:"",v=(A.critical_machines||[]).slice(0,20).map(f=>`<tr>
        <td><strong>${O(f.hostname)}</strong></td>
        <td>${O(f.chassis_label||us(f.chassis_type))}</td>
        <td>${O(b(f.unit_name))}</td>
        <td class="num">${f.ram_gb} GB</td>
        <td class="num">${f.disk_usage_pct}%</td>
        <td>${O((f.hardware_flags||[]).join(" · "))}</td>
      </tr>`).join(""),me=_.has("INVENTORY")?`<section class="block">
        <h2>4. Inventário Crítico &amp; Produtividade da Equipe de TI</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Composição da Frota</span><strong>${E.desktops||0} Desktops · ${E.laptops||0} Notebooks</strong></div>
          <div class="kpi"><span>Acessos Remotos / Tarefas / Chat</span><strong>${A.remote_sessions_count||0} / ${A.remote_tasks_count||0} / ${A.chat_messages_count||0}</strong></div>
          <div class="kpi"><span>Desligamentos Auto / Adiamentos</span><strong>${A.auto_shutdowns_count||0} / ${A.user_defers_count||0}</strong></div>
          <div class="kpi"><span>Estações com Alerta Hardware</span><strong>${A.critical_hardware_count||0}</strong></div>
        </div>
        <table>
          <thead><tr><th>Estação</th><th>Tipo</th><th>Unidade</th><th class="num">RAM</th><th class="num">Disco</th><th>Pontos de Atenção</th></tr></thead>
          <tbody>${v||'<tr><td colspan="6">Nenhuma estação com hardware crítico detectado.</td></tr>'}</tbody>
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
      <div class="sub">Prefeitura do Ipojuca · Secretaria Municipal de Saúde · Escopo: <strong>${O(b((F=t.filters)==null?void 0:F.scope_label))}</strong></div>
    </div>
    <div class="meta">
      <div><strong>Período:</strong> ${O((X=t.period)==null?void 0:X.label)} (${O(Ft((ce=t.period)==null?void 0:ce.start_iso))} a ${O(Ft((L=t.period)==null?void 0:L.end_iso))})</div>
      <div><strong>Emitido em:</strong> ${O(Vs(t.generated_at))}</div>
      <div><strong>Responsável:</strong> ${O(t.generated_by)}</div>
    </div>
  </header>
  ${d}
  ${W}
  ${ue}
  ${me}
  <footer>
    <span>Documento institucional gerado pelo Pulso RMM · Conformidade LGPD (sem coleta de conteúdo/títulos de documentos).</span>
    <span>Prefeitura do Ipojuca - PE</span>
  </footer>
</body>
</html>`}function Ya({token:t,units:o=[]}){var H,V,de,Oe,fe,Me;const[_,a]=c.useState("30D"),[h,C]=c.useState(""),[A,E]=c.useState(""),[Z,D]=c.useState("ALL"),[d,y]=c.useState("ALL"),[W,P]=c.useState("ALL"),[M,xe]=c.useState(["SLA","ENERGY","PRINTING","INVENTORY"]),[k,ue]=c.useState(null),[v,me]=c.useState(!0),[F,X]=c.useState(!1),[ce,L]=c.useState(null),f=c.useMemo(()=>{const l=new Set;for(const S of o)S.neighborhood&&l.add(b(S.neighborhood));return[...l].sort(Hs)},[o]),ee=c.useMemo(()=>{const l=Z==="ALL"?o:o.filter(S=>b(S.neighborhood||"").toLowerCase()===Z.toLowerCase());return tt(l,S=>S.name)},[o,Z]),te=c.useMemo(()=>{const l=d==="ALL"?ee.flatMap(S=>(S.sectors||[]).map(ae=>({...ae,unitName:b(S.name)}))):(()=>{const S=ee.find(ae=>Number(ae.id)===Number(d));return((S==null?void 0:S.sectors)||[]).map(ae=>({...ae,unitName:b(S.name)}))})();return tt(l,S=>`${S.name||""} ${S.unitName||""}`)},[ee,d]),ie=c.useCallback(async()=>{if(t){me(!0),L(null);try{const l=await ve.getExecutiveReport(t,{preset:_,startDate:_==="CUSTOM"?h:null,endDate:_==="CUSTOM"?A:null,unitId:d,sectorId:W,neighborhood:Z});ue(l)}catch(l){L({err:!0,text:l.message||"Falha ao consolidar relatório executivo."})}finally{me(!1)}}},[t,_,h,A,d,W,Z]);c.useEffect(()=>{_==="CUSTOM"&&(!h||!A)||ie()},[ie,_,h,A]);function pe(l){xe(S=>S.includes(l)?S.length===1?S:S.filter(ae=>ae!==l):[...S,l])}async function Ee(){if(!(!t||F)){X(!0),L(null);try{const{blob:l,filename:S}=await ve.downloadExecutiveReportXlsx(t,{preset:_,startDate:_==="CUSTOM"?h:null,endDate:_==="CUSTOM"?A:null,unitId:d,sectorId:W,neighborhood:Z,sections:M}),ae=window.URL.createObjectURL(l),re=document.createElement("a");re.href=ae,re.download=S,document.body.appendChild(re),re.click(),re.remove(),setTimeout(()=>window.URL.revokeObjectURL(ae),5e3),L({err:!1,text:`Planilha Excel (${S}) gerada e registrada na trilha de auditoria.`})}catch(l){L({err:!0,text:l.message||"Falha ao exportar Excel (.xlsx)."})}finally{X(!1)}}}async function ge(){var ae,re;if(!k)return;L(null);try{await ve.auditExecutiveReportExport(t,{format:"PDF",preset:((ae=k.period)==null?void 0:ae.preset)||_,scope:((re=k.filters)==null?void 0:re.scope_label)||"Rede completa",sections:M})}catch{}const l=Ka(k,M),S=window.open("","_blank","width=960,height=760");if(!S){L({err:!0,text:"Permita pop-ups no navegador para abrir a visualização de impressão PDF A4."});return}S.document.open(),S.document.write(l),S.document.close(),S.focus(),setTimeout(()=>{try{S.print()}catch{}},350),L({err:!1,text:"Relatório A4 institucional pronto para salvar em PDF (registrado em auditoria)."})}const je=(k==null?void 0:k.sla)||{},G=(k==null?void 0:k.energy)||{},q=(k==null?void 0:k.printing)||{},se=(k==null?void 0:k.inventory_support)||{},ne=se.chassis_breakdown||{},g=(k==null?void 0:k.by_unit_consolidated)||[];return e.jsxs(La,{"data-executive-reports":"true",children:[e.jsxs(Ta,{children:[e.jsxs(ka,{children:[e.jsxs(Ia,{children:[e.jsxs("label",{children:["Período",e.jsxs("select",{"data-report-filter":"preset",value:_,onChange:l=>a(l.target.value),children:[e.jsx("option",{value:"TODAY",children:"Últimas 24 horas"}),e.jsx("option",{value:"7D",children:"Últimos 7 dias"}),e.jsx("option",{value:"30D",children:"Últimos 30 dias"}),e.jsx("option",{value:"CURRENT_MONTH",children:"Mês atual"}),e.jsx("option",{value:"PREVIOUS_MONTH",children:"Mês anterior"}),e.jsx("option",{value:"CUSTOM",children:"Personalizado"})]})]}),_==="CUSTOM"&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Data inicial",e.jsx("input",{type:"date",value:h,onChange:l=>C(l.target.value)})]}),e.jsxs("label",{children:["Data final",e.jsx("input",{type:"date",value:A,onChange:l=>E(l.target.value)})]})]}),e.jsxs("label",{children:["Bairro / Distrito",e.jsxs("select",{"data-report-filter":"neighborhood",value:Z,onChange:l=>{D(l.target.value),y("ALL"),P("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todos os bairros"}),f.map(l=>e.jsx("option",{value:l,children:l},l))]})]}),e.jsxs("label",{children:["Unidade de saúde",e.jsxs("select",{"data-report-filter":"unit",value:d,onChange:l=>{y(l.target.value),P("ALL")},children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",ee.length,")"]}),ee.map(l=>e.jsx("option",{value:l.id,children:b(l.name)},l.id))]})]}),e.jsxs("label",{children:["Setor",e.jsxs("select",{"data-report-filter":"sector",value:W,onChange:l=>P(l.target.value),children:[e.jsx("option",{value:"ALL",children:d==="ALL"?`Todos os setores (${te.length})`:`Todos os setores da unidade (${te.length})`}),te.map(l=>e.jsx("option",{value:String(l.id),children:d==="ALL"?`${b(l.name)} — ${l.unitName}`:b(l.name)},l.id))]})]})]}),e.jsxs(Pa,{children:[e.jsx(ks,{type:"button",onClick:ie,disabled:v,title:"Recarregar relatório",children:e.jsx(hs,{size:14})}),e.jsxs(ks,{type:"button","data-report-export":"PDF",disabled:!k||v,onClick:ge,children:[e.jsx(ns,{size:14}),e.jsx("span",{children:"Exportar PDF (A4)"})]}),e.jsxs(Oa,{type:"button","data-report-export":"XLSX",disabled:!k||v||F,onClick:Ee,children:[e.jsx(Bt,{size:14}),e.jsx("span",{children:F?"Gerando Excel...":"Exportar Excel (.xlsx)"})]})]})]}),e.jsxs(Ma,{children:[e.jsx("span",{className:"sec-title",children:"Seções incluídas no relatório:"}),Ha.map(l=>{const S=M.includes(l.key);return e.jsxs(Ba,{type:"button","data-report-section":l.key,$active:S,onClick:()=>pe(l.key),children:[e.jsx("span",{children:S?"✓":"+"}),e.jsx("span",{children:l.label})]},l.key)})]})]}),ce&&e.jsx(Ga,{$err:ce.err,children:ce.text}),v&&!k?e.jsx(ct,{children:e.jsx(mt,{children:e.jsx("span",{style:{fontSize:"0.82rem",color:"#64748B"},children:"Consolidando indicadores executivos da Secretaria de Saúde..."})})}):k?e.jsxs(e.Fragment,{children:[e.jsxs(Fa,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:["Relatório Executivo — ",b((H=k.filters)==null?void 0:H.scope_label)]}),e.jsxs("p",{children:["Período: ",e.jsx("strong",{children:(V=k.period)==null?void 0:V.label})," (",Ft((de=k.period)==null?void 0:de.start_iso)," a"," ",Ft((Oe=k.period)==null?void 0:Oe.end_iso),") · ",((fe=k.filters)==null?void 0:fe.units_count)||0," unidade(s) consolidada(s)"]})]}),e.jsxs("div",{className:"meta-right",children:[e.jsxs("span",{children:["Emitido por ",e.jsx("strong",{children:b(k.generated_by)})]}),e.jsx("span",{children:Vs(k.generated_at)})]})]}),e.jsxs(za,{children:[e.jsxs(Dt,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Disponibilidade Geral"]}),e.jsxs("span",{className:"k-val",children:[$e(je.overall_availability_pct,1),"%"]}),e.jsxs("span",{className:"k-sub",children:[ne.desktops||0," Desk · ",ne.laptops||0," Note · ",je.online_network_devices||0,"/",je.total_network_devices||0," Rede"]})]}),e.jsxs(Dt,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Energia Real / Frota Mês"]}),e.jsx("span",{className:"k-val",children:J(G.real_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[$e(G.real_kwh,1)," kWh · Frota: ",J(G.installed_month_brl),"/mês"]})]}),e.jsxs(Dt,{$dot:"#7C3AED",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Páginas Impressas (LGPD)"]}),e.jsx("span",{className:"k-val",children:Number(q.total_pages||0).toLocaleString("pt-BR")}),e.jsxs("span",{className:"k-sub",children:[q.total_jobs||0," trabalho(s) · ",q.unique_users||0," usuário(s)"]})]}),e.jsxs(Dt,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Produtividade TI & Críticos"]}),e.jsx("span",{className:"k-val",children:(se.remote_sessions_count||0)+(se.remote_tasks_count||0)+(se.chat_messages_count||0)}),e.jsxs("span",{className:"k-sub",children:[se.critical_hardware_count||0," estação(ões) com alerta de hardware"]})]})]}),M.includes("SLA")&&e.jsxs(ct,{"data-report-preview":"SLA",children:[e.jsxs(Lt,{children:[e.jsxs("h3",{children:[e.jsx(ps,{size:15})," 1. SLA, Disponibilidade e Consolidado por Unidade"]}),e.jsxs("span",{className:"tag",children:[je.open_alerts||0," alerta(s) aberto(s) · ",je.inactive_24h_count||0," inativo(s) >24h"]})]}),e.jsx(mt,{children:e.jsx(pt,{children:e.jsxs(ht,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade de saúde"}),e.jsx("th",{children:"Bairro"}),e.jsx("th",{className:"num",children:"PCs Online"}),e.jsx("th",{className:"num",children:"Desk / Note"}),e.jsx("th",{className:"num",children:"Rede Online"}),e.jsx("th",{className:"num",children:"Disp."}),e.jsx("th",{className:"num",children:"Energia Real"}),e.jsx("th",{className:"num",children:"Frota / Mês"}),e.jsx("th",{className:"num",children:"Páginas"}),e.jsx("th",{className:"num",children:"Alertas"})]})}),e.jsx("tbody",{children:g.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:10,style:{textAlign:"center",color:"#64748B",padding:18},children:"Nenhuma unidade encontrada para o filtro selecionado."})}):g.map(l=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:b(l.unit_name)}),e.jsx("td",{style:{color:"#64748B"},children:b(l.neighborhood)}),e.jsxs("td",{className:"num",children:[l.online_machines,"/",l.total_machines]}),e.jsxs("td",{className:"num",children:[l.desktops_count||0,"D · ",l.laptops_count||0,"NB",l.other_chassis_count?` · ${l.other_chassis_count}O`:""]}),e.jsxs("td",{className:"num",children:[l.online_network_devices,"/",l.total_network_devices]}),e.jsxs("td",{className:"num",style:{fontWeight:700,color:l.availability_pct>=90?"#166534":"#B45309"},children:[$e(l.availability_pct,1),"%"]}),e.jsx("td",{className:"num",children:J(l.energy_real_brl)}),e.jsx("td",{className:"num",children:J(l.energy_installed_month_brl)}),e.jsx("td",{className:"num",children:Number(l.printed_pages||0).toLocaleString("pt-BR")}),e.jsx("td",{className:"num",children:l.open_alerts})]},l.unit_id))})]})})})]}),M.includes("ENERGY")&&e.jsxs(ct,{"data-report-preview":"ENERGY",children:[e.jsxs(Lt,{children:[e.jsxs("h3",{children:[e.jsx(Ut,{size:15})," 2. Consumo de Energia Elétrica (Real + Projeção da Frota Instalada)"]}),e.jsxs("span",{className:"tag",children:[b(G.city_name)," · ",J(G.effective_tariff_brl,3),"/kWh"]})]}),e.jsxs(mt,{children:[e.jsxs(Is,{children:[e.jsxs(Ue,{children:[e.jsx("span",{className:"ms-lbl",children:"Potência Instantânea"}),e.jsxs("strong",{className:"ms-val",children:[Math.round(Number(G.live_watts||0))," W"]}),e.jsx("span",{className:"ms-hint",children:"Equipamentos online agora"})]}),e.jsxs(Ue,{children:[e.jsxs("span",{className:"ms-lbl",children:["Consumo Real (",(Me=k.period)==null?void 0:Me.label,")"]}),e.jsx("strong",{className:"ms-val",children:J(G.real_cost_brl)}),e.jsxs("span",{className:"ms-hint",children:[$e(G.real_kwh,2)," kWh · ",$e(G.co2_kg,2)," kg CO₂"]})]}),e.jsxs(Ue,{children:[e.jsx("span",{className:"ms-lbl",children:"Gasto Fora do Expediente"}),e.jsx("strong",{className:"ms-val",children:J(G.after_hours_cost_brl)}),e.jsxs("span",{className:"ms-hint",children:["Economia potencial: ",J(G.estimated_monthly_savings_brl),"/mês"]})]}),e.jsxs(Ue,{children:[e.jsx("span",{className:"ms-lbl",children:"Frota Instalada (Hora / Dia / Mês)"}),e.jsxs("strong",{className:"ms-val",children:[J(G.installed_month_brl),"/mês"]}),e.jsxs("span",{className:"ms-hint",children:[J(G.installed_hour_brl),"/h · ",J(G.installed_day_brl),"/dia"]})]})]}),(G.top_consumers||[]).length>0&&e.jsx(pt,{children:e.jsxs(ht,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Top Consumidores (PCs e Ativos de Rede)"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{children:"Categoria"}),e.jsx("th",{className:"num",children:"Potência"}),e.jsx("th",{className:"num",children:"kWh Período"}),e.jsx("th",{className:"num",children:"Custo Real"})]})}),e.jsx("tbody",{children:G.top_consumers.slice(0,10).map((l,S)=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:b(l.name)}),e.jsx("td",{style:{color:"#64748B"},children:b(l.unit_name)}),e.jsx("td",{children:Ks(l)}),e.jsxs("td",{className:"num",children:[Math.round(Number(l.live_watts||0))," W"]}),e.jsx("td",{className:"num",children:$e(l.period_kwh,2)}),e.jsx("td",{className:"num",style:{fontWeight:700},children:J(l.period_cost_brl)})]},`${l.asset_type}-${l.id||S}`))})]})})]})]}),M.includes("PRINTING")&&e.jsxs(ct,{"data-report-preview":"PRINTING",children:[e.jsxs(Lt,{children:[e.jsxs("h3",{children:[e.jsx(ns,{size:15})," 3. Auditoria de Impressões por Impressora e Usuário"]}),e.jsxs("span",{className:"tag",children:[e.jsx(ds,{size:11,style:{verticalAlign:"middle",marginRight:4}}),"LGPD · Sem coleta de títulos de documentos"]})]}),e.jsx(mt,{children:e.jsxs(Ua,{children:[e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:"0.75rem",fontWeight:700,marginBottom:6,color:"#475569",display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsxs("span",{children:["Ranking por Impressora (",(q.by_printer||[]).length,")"]}),q.has_cost_configured&&e.jsxs("span",{style:{color:"#2D6A4F",fontVariantNumeric:"tabular-nums"},children:["Total estimado: ",Number(q.total_estimated_cost_brl||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})]})]}),e.jsx(pt,{children:e.jsxs(ht,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Impressora"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{className:"num",children:"Toner"}),e.jsx("th",{className:"num",children:"Agentes"}),e.jsx("th",{className:"num",children:"Real (SNMP)"}),q.has_cost_configured&&e.jsx("th",{className:"num",children:"Custo (R$)"})]})}),e.jsx("tbody",{children:(q.by_printer||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:q.has_cost_configured?6:5,style:{textAlign:"center",color:"#64748B",padding:14},children:"Sem impressões registradas no período."})}):q.by_printer.slice(0,10).map((l,S)=>e.jsxs("tr",{children:[e.jsxs("td",{style:{fontWeight:700},children:[b(l.name),l.is_color_printer&&e.jsx("span",{style:{marginLeft:5,fontSize:"0.6rem",color:"#1D4ED8",fontWeight:700},children:"Cor"})]}),e.jsx("td",{style:{color:"#64748B"},children:b(l.unit_name)}),e.jsx("td",{className:"num",children:l.min_toner_pct!==null&&l.min_toner_pct!==void 0?`${l.min_toner_pct}%`:"—"}),e.jsx("td",{className:"num",children:Number(l.pages_total||0).toLocaleString("pt-BR")}),e.jsxs("td",{className:"num",style:{fontWeight:700},children:[Number(l.snmp_pages_period||0).toLocaleString("pt-BR"),Number(l.snmp_color_pages_period||0)>0&&e.jsxs("div",{style:{fontSize:"0.62rem",fontWeight:500,color:"#64748B"},children:["P&B ",Number(l.snmp_mono_pages_period||0).toLocaleString("pt-BR")," · Cor ",Number(l.snmp_color_pages_period||0).toLocaleString("pt-BR")]})]}),q.has_cost_configured&&e.jsx("td",{className:"num",style:{fontWeight:700,color:"#2D6A4F"},children:l.cost_configured?Number(l.estimated_cost_brl||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"}):"—"})]},`${l.device_id||l.name}-${S}`))})]})})]}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:"0.75rem",fontWeight:700,marginBottom:6,color:"#475569"},children:["Ranking por Usuário (",(q.by_user||[]).length,")"]}),e.jsx(pt,{children:e.jsxs(ht,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Usuário"}),e.jsx("th",{children:"Estações"}),e.jsx("th",{className:"num",children:"Trab."}),e.jsx("th",{className:"num",children:"Páginas"})]})}),e.jsx("tbody",{children:(q.by_user||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:4,style:{textAlign:"center",color:"#64748B",padding:14},children:"Sem usuários auditados no período."})}):q.by_user.slice(0,10).map(l=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:l.user_name}),e.jsx("td",{style:{color:"#64748B"},children:(l.machines||[]).join(", ")||"—"}),e.jsx("td",{className:"num",children:l.jobs_count}),e.jsx("td",{className:"num",style:{fontWeight:700},children:Number(l.pages_total||0).toLocaleString("pt-BR")})]},l.user_name))})]})})]})]})})]}),M.includes("INVENTORY")&&e.jsxs(ct,{"data-report-preview":"INVENTORY",children:[e.jsxs(Lt,{children:[e.jsxs("h3",{children:[e.jsx(Gs,{size:15})," 4. Inventário Crítico & Produtividade da Equipe de TI"]}),e.jsxs("span",{className:"tag",children:[e.jsx(ls,{size:11,style:{verticalAlign:"middle",marginRight:4}}),ne.desktops||0," Desktop(s) · ",ne.laptops||0," Notebook(s)",(ne.mini_pcs||0)+(ne.all_in_ones||0)+(ne.servers||0)>0?` · ${(ne.mini_pcs||0)+(ne.all_in_ones||0)+(ne.servers||0)} outro(s)`:""]})]}),e.jsxs(mt,{children:[e.jsxs(Is,{children:[e.jsxs(Ue,{children:[e.jsx("span",{className:"ms-lbl",children:"Desktops × Notebooks"}),e.jsxs("strong",{className:"ms-val",children:[ne.desktops||0," / ",ne.laptops||0]}),e.jsxs("span",{className:"ms-hint",children:["Total: ",se.total_machines||0," estação(ões) no escopo"]})]}),e.jsxs(Ue,{children:[e.jsx("span",{className:"ms-lbl",children:"Acessos Remotos (RustDesk)"}),e.jsx("strong",{className:"ms-val",children:se.remote_sessions_count||0}),e.jsx("span",{className:"ms-hint",children:"Sessões iniciadas no período"})]}),e.jsxs(Ue,{children:[e.jsx("span",{className:"ms-lbl",children:"Tarefas Remotas / Chat TI"}),e.jsxs("strong",{className:"ms-val",children:[se.remote_tasks_count||0," / ",se.chat_messages_count||0]}),e.jsx("span",{className:"ms-hint",children:"Ações assinadas e mensagens"})]}),e.jsxs(Ue,{children:[e.jsx("span",{className:"ms-lbl",children:"Desligamentos Auto / Adiamentos"}),e.jsxs("strong",{className:"ms-val",children:[se.auto_shutdowns_count||0," / ",se.user_defers_count||0]}),e.jsx("span",{className:"ms-hint",children:"Política fora do expediente"})]})]}),e.jsx(pt,{children:e.jsxs(ht,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsxs("th",{children:["Estações com Pontos de Atenção (",(se.critical_machines||[]).length,")"]}),e.jsx("th",{children:"Tipo"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{className:"num",children:"RAM"}),e.jsx("th",{className:"num",children:"Disco"}),e.jsx("th",{children:"Alertas de Hardware / Energia"})]})}),e.jsx("tbody",{children:(se.critical_machines||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:6,style:{textAlign:"center",color:"#166534",padding:14,fontWeight:600},children:"Nenhuma estação com disco cheio, RAM crítica ou temperatura elevada neste escopo."})}):se.critical_machines.slice(0,15).map(l=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:l.hostname}),e.jsx("td",{children:l.chassis_label||us(l.chassis_type)}),e.jsx("td",{style:{color:"#64748B"},children:b(l.unit_name)}),e.jsxs("td",{className:"num",children:[l.ram_gb," GB"]}),e.jsxs("td",{className:"num",children:[l.disk_usage_pct,"%"]}),e.jsx("td",{children:(l.hardware_flags||[]).map(S=>e.jsx(Wa,{$tone:S.includes("Disco")||S.includes("Temperatura")?"crit":"warn",children:S},S))})]},l.id))})]})})]})]})]}):null]})}const qa=u.div`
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
`,Xa=u.div`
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
`,qe=u.button`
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
`,Qa=u.div`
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
`,Tt=u.button`
  position: relative;
  border: none;
  background: transparent;
  padding: 9px 2px 11px;
  font-size: 0.84rem;
  font-weight: ${({$active:t})=>t?700:500};
  color: ${({$active:t,theme:o})=>t?o.colors.textPrimary:o.colors.textSecondary};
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
    background: ${({$active:t,theme:o})=>t?o.colors.brandPrimary:"transparent"};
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
    color: ${({$active:t,theme:o})=>t?o.colors.brandPrimary:o.colors.textSecondary};
  }
`,Ja=u.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;u.div`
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
`;const kt=u.button`
  padding: 14px 18px;
  border: none;
  border-right: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({$active:t,theme:o})=>t?"rgba(45, 106, 79, 0.08)":o.colors.bgSurface};
  box-shadow: ${({$active:t,theme:o})=>t?`inset 0 -2px 0 ${o.colors.brandPrimary}`:"none"};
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
    background: ${({$active:t,theme:o})=>t?"rgba(45, 106, 79, 0.11)":o.colors.bgSurfaceSubtle};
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
`,Za=u.div`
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
`,er=u.div`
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
`,ut=u.button`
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
`,tr=u.div`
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
`,sr={CPU_USAGE_PCT:"Uso de CPU",CPU:"Uso de CPU",RAM_USAGE_PCT:"Uso de RAM",RAM:"Uso de RAM",DISK_USAGE_PCT:"Uso de Disco",DISK:"Uso de Disco",TEMPERATURE_C:"Temperatura",TEMP:"Temperatura",INACTIVITY_24H:"Inatividade >24h",OFFLINE:"Offline",OFFLINE_24H:"Offline >24h",SPOOLER_DOWN:"Spooler parado",PRINTER_TONER:"Toner / Suprimento",PRINTER_ERROR:"Erro de impressora",TONER_LOW:"Toner baixo",TONER_CRITICAL:"Toner crítico",TONER_PREMATURE_SWAP:"Troca prematura de toner",UPS_ON_BATTERY:"Nobreak em bateria",UPS_BATTERY_LOW:"Bateria baixa (nobreak)",PORTS_DOWN:"Portas desconectadas",HIGH_LATENCY:"Latência elevada",PACKET_LOSS:"Perda de pacotes",IP_CHANGED:"Alteração de IP",HARDWARE_RAM:"Alteração de RAM",HARDWARE_DISK:"Alteração de disco",HARDWARE_IP:"Alteração de IP",NETWORK_DEVICE:"Ativo de rede",HARDWARE_CHANGE:"Alteração de hardware",TELEMETRY:"Telemetria"};function xt(t){const o=String(t||"").trim().toUpperCase();return o?sr[o]||o.replace(/_/g," "):"Telemetria"}const Ps=u.div`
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
`,ar=u.div`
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
`,rr=u.button`
  height: 26px;
  padding: 0 10px;
  border-radius: 5px;
  border: none;
  background: ${({$active:t,theme:o})=>t?o.colors.brandPrimarySubtle:"transparent"};
  color: ${({$active:t,theme:o})=>t?o.colors.brandPrimary:o.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({$active:t})=>t?700:500};
  cursor: pointer;

  &:hover {
    color: ${({theme:t})=>t.colors.textPrimary};
  }
`,or=u.div`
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
`,ir=u.button`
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
  color: ${({$muted:t,theme:o})=>t?o.colors.textSecondary:o.colors.brandPrimary};
  cursor: pointer;
  text-align: left;

  &:hover {
    color: ${({theme:t})=>t.colors.brandPrimaryHover||t.colors.brandPrimary};
    text-decoration: underline;
  }
`,nr=u.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  margin-top: 3px;
`,dr=u.button`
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
`,lr=u.div`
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
`,cr=u.div`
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
`,mr=u.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.sm};
  padding: 2px;
`,pr=u.button`
  height: 26px;
  padding: 0 8px;
  border-radius: 5px;
  border: none;
  background: ${({$active:t,theme:o})=>t?o.colors.brandPrimarySubtle:"transparent"};
  color: ${({$active:t,theme:o})=>t?o.colors.brandPrimary:o.colors.textSecondary};
  font-size: 0.72rem;
  font-weight: ${({$active:t})=>t?700:500};
  cursor: pointer;

  &:hover {
    color: ${({theme:t})=>t.colors.textPrimary};
  }
`,Os=u.div`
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
`,Ms=u.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
`,Bs=u.div`
  width: 100%;
  overflow-x: auto;
`,as=u.table`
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
`,Pe=u.span`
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
`,ye=u.button`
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
`,hr=u.div`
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
`,ur=u.div`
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
`,xr=u.div`
  position: fixed;
  inset: 0;
  z-index: 130;
  background: rgba(15, 23, 42, 0.4);
  backdrop-filter: blur(2px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`,gr=u.div`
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
`,rs=u.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:t})=>t.colors.textSecondary};
  font-size: 0.82rem;
`,fr=u.div`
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
`,_r=u.span`
  margin-left: 5px;
  font-size: 0.68rem;
  font-weight: 700;
  opacity: 0.78;
  font-variant-numeric: tabular-nums;
`,Fs=u.div`
  margin-top: 2px;
  font-family: ${({theme:t})=>t.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.69rem;
  font-weight: 600;
  color: #0f766e;
`,br=u.div`
  margin-top: 2px;
  font-size: 0.66rem;
  color: ${({theme:t})=>t.colors.textMuted||t.colors.textSecondary};
  white-space: nowrap;
`;function gt(t){if(!t)return"—";const o=new Date(t);return Number.isNaN(o.getTime())?"—":o.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"})}const zt={AUTH_LOGIN_SUCCESS:"Login realizado",AUTH_LOGIN_FAILED:"Tentativa de login negada",AUTH_LOGOUT:"Logout realizado",AUTH_PASSWORD_CHANGED:"Senha própria alterada",AUTH_PASSWORD_CHANGE_FAILED:"Falha na troca de senha",USER_CREATED:"Usuário criado",USER_UPDATED:"Usuário editado",USER_PASSWORD_RESET:"Senha redefinida (Admin)",USER_DELETED:"Usuário excluído",REMOTE_SESSION_STARTED:"Acesso remoto iniciado",REMOTE_SESSION_ENDED:"Acesso remoto encerrado",REMOTE_PASSWORD_ROTATED:"Senha remota rotacionada",REMOTE_CONFIG_UPDATED:"Config. de acesso remoto atualizada",REMOTE_RECORDING_VIEWED:"Gravação remota assistida",REMOTE_RECORDING_EXPORTED:"Gravação remota exportada",REMOTE_RECORDING_VERIFIED:"Integridade SHA-256 verificada",REMOTE_RECORDING_PURGED:"Gravação expurgada (retenção)",REMOTE_RECORDING_RECOMPRESS_TRIGGERED:"Compactação MP4 disparada",SECURITY_BLOCKED_RECORDING_SPOOF:"Spoof de gravação bloqueado",SECURITY_RECORDING_POLICY_WEAKENED:"Política de auditoria enfraquecida",AUDIT_CHAIN_VERIFIED:"Cadeia de auditoria verificada",AUDIT_LOG_EXPORTED:"Trilha de auditoria exportada",REMOTE_TASK_DISPATCHED:"Ação remota enviada",REMOTE_TASK_RESULT:"Retorno de ação remota",REMOTE_TASK_DISPATCH_ERROR:"Erro ao despachar ação",MANUAL_TELEMETRY_REFRESH:"Coleta manual de telemetria",AGENT_OTA_UPDATE_REQUESTED:"Atualização OTA enviada",AGENT_OTA_UPDATE_ALL_REQUESTED:"Atualização OTA global",AGENT_INSTALLER_DOWNLOADED:"Instalador baixado",AGENT_AUTO_ENROLLED:"Estação cadastrada",AGENT_REBOUND:"Reassociação de hardware",AGENT_REVOKED:"Agente revogado",AGENT_UNREVOKED:"Agente reativado",AGENT_DISCONNECTED:"Agente desconectado",AGENT_AUTH_FAILED:"Auth de agente recusada",AGENT_MESSAGE_SENT:"Mensagem enviada (TI)",AGENT_MESSAGE_RECEIVED:"Mensagem recebida (PC)",AGENT_MESSAGES_ACKNOWLEDGED:"Conversa visualizada / atendida",ENDPOINT_POLICY_CREATED:"Política de bloqueio criada",ENDPOINT_POLICY_UPDATED:"Política de bloqueio atualizada",ENDPOINT_POLICY_DELETED:"Política de bloqueio removida",ENDPOINT_POLICY_ENFORCED:"Bloqueio aplicado na estação",ENDPOINT_CATEGORY_CREATED:"Categoria de sites criada",ENDPOINT_CATEGORY_UPDATED:"Categoria de sites atualizada",ENDPOINT_CATEGORY_DELETED:"Categoria de sites excluída",ENDPOINT_CATEGORY_RESET:"Categoria de sites restaurada",NETWORK_DEVICE_CREATED:"Ativo de rede cadastrado",NETWORK_DEVICE_UPDATED:"Ativo de rede atualizado",NETWORK_DEVICE_DELETED:"Ativo de rede removido",NETWORK_DEVICE_PROBE_NOW:"Teste manual de ativo de rede",NETWORK_ALERT_ACKNOWLEDGED:"Alerta de ativo reconhecido",NETWORK_DISCOVERY_REQUESTED:"Varredura de rede solicitada",NETWORK_DISCOVERY_COMPLETED:"Varredura de rede concluída",UNIT_PROBE_UPDATED:"Sonda local da unidade atualizada",MACHINE_RELOCATED:"Estação movida",MACHINE_REMOVED_TO_REVOKED:"Estação movida para Revogados",MACHINE_DELETED:"Estação removida",UNIT_CREATED:"Unidade criada",UNIT_UPDATED:"Unidade editada",UNIT_DELETED:"Unidade excluída",UNIT_CORPORATE_TEMPLATE_APPLIED:"Planta empresarial (2 andares) aplicada",UNIT_LAYOUT_REORGANIZED:"Corredores da planta reorganizados",SECTOR_CREATED:"Setor criado",SECTOR_UPDATED:"Setor editado",SECTOR_DELETED:"Setor excluído",SECURITY_BLOCKED_ARBITRARY_COMMAND:"Comando livre bloqueado",SECURITY_BLOCKED_UNKNOWN_TASK:"Tarefa desconhecida bloqueada",SECURITY_BLOCKED_INSUFFICIENT_ROLE:"Ação bloqueada (RBAC)",SECURITY_BLOCKED_TASK_RESULT_SPOOF:"Spoof de tarefa bloqueado",SECURITY_BLOCKED_ACTIVE_AGENT_REBIND:"Rebind ativo bloqueado",HARDWARE_KEY_CONFLICT:"Conflito de hardware",NETWORK_DEVICE_IP_CHANGED:"IP DHCP atualizado automaticamente",ENERGY_SETTINGS_UPDATED:"Tarifa de energia atualizada",UNIT_ENERGY_SETTINGS_UPDATED:"Regime 24h/expediente da unidade atualizado",MACHINE_ENERGY_CALIBRATED:"Potência (W) da estação calibrada",MACHINE_CHASSIS_UPDATED:"Tipo de equipamento atualizado (Desktop/Notebook)",NETDEV_ENERGY_CALIBRATED:"Potência (W) do ativo calibrada",EXECUTIVE_REPORT_EXPORTED:"Relatório executivo exportado",POWER_SCHEDULE_CREATED:"Agenda de desligamento criada",POWER_SCHEDULE_UPDATED:"Agenda de desligamento atualizada",POWER_SCHEDULE_DELETED:"Agenda de desligamento removida",AGENT_POWER_SCHEDULED_SHUTDOWN:"Desligamento automático executado",AGENT_POWER_USER_DEFERRED:"Desligamento adiado pelo usuário",PRINT_QUEUE_ENTRY_DISMISSED:"Erro de fila de impressão excluído"};function zs(t){const o=String(t||"").trim();if(!o)return"Evento";if(zt[o])return zt[o];const _=o.toLowerCase().replace(/_/g," ");return _.charAt(0).toUpperCase()+_.slice(1)}function cs(t){if(!t)return"—";const o=String(t).split(",")[0].trim().replace(/^::ffff:/i,"");return o?o==="::1"?"127.0.0.1":o:"—"}function ms(t){if(!t)return{};if(typeof t=="object"&&!Array.isArray(t))return t;if(typeof t=="string")try{const o=JSON.parse(t);return o&&typeof o=="object"?o:{}}catch{return{}}return{}}function It(t,o){const _=ms(t==null?void 0:t.details_json),a=[t==null?void 0:t.machine_ip,_==null?void 0:_.machine_ip,t!=null&&t.machine_id?o==null?void 0:o.get(Number(t.machine_id)):null];for(const h of a){const C=cs(h);if(C&&C!=="—"&&C!=="0.0.0.0"&&C!=="127.0.0.1")return C}return null}function Er(t){return!!(!t||t==="—"||t==="127.0.0.1"||t==="0.0.0.0"||t==="localhost"||/^10\./.test(t)||/^192\.168\./.test(t)||/^172\.(1[6-9]|2\d|3[0-1])\./.test(t))}function jr(t){return!t||t==="—"?"":t==="127.0.0.1"?"Localhost (VPS)":Er(t)?"Rede interna":"NAT / Internet"}function Sr(t){const o=Math.max(0,Math.round(Number(t||0)));if(o<60)return`${o}s`;const _=Math.floor(o/60),a=o%60;return _<60?`${_}m ${a}s`:`${Math.floor(_/60)}h ${_%60}m`}function Pt(t=""){const o=String(t).toUpperCase();return o.startsWith("REMOTE_SESSION")||o.startsWith("REMOTE_RECORDING")||o==="REMOTE_PASSWORD_ROTATED"||o==="REMOTE_CONFIG_UPDATED"?{category:"REMOTE",color:"#0F766E",bg:"rgba(15, 118, 110, 0.12)"}:o.startsWith("SECURITY_")||o.startsWith("AUDIT_")||o.startsWith("ENDPOINT_POLICY")||o.startsWith("ENDPOINT_CATEGORY")||o.includes("FAILED")||o.includes("REVOKED")||o.includes("CONFLICT")||o.includes("ERROR")?o==="AUDIT_CHAIN_VERIFIED"||o==="AUDIT_LOG_EXPORTED"?{category:"SECURITY",color:"#0F766E",bg:"rgba(15, 118, 110, 0.11)"}:{category:"SECURITY",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"}:o.startsWith("REMOTE_TASK")||o.startsWith("AGENT_OTA")||o.startsWith("AGENT_POWER")||o==="MANUAL_TELEMETRY_REFRESH"||o.startsWith("AGENT_MESSAGE")?{category:"TASKS",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"}:o.startsWith("USER_")||o.startsWith("AUTH_")?{category:"USERS",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"}:{category:"INFRA",color:"#475569",bg:"rgba(100, 116, 139, 0.11)"}}const yr=new Set(["hostname","machine_hostname","machine_ip","ip_address","agentUuid","agent_uuid","machine_id","unit_id","sector_id","device_id","user_id","operator_name","task_id","session_uuid","task_code"]),Nr={reason:"Motivo",status:"Status",name:"Nome",code:"Sigla",email:"E-mail",role:"Perfil",version:"Versão",agent_version:"Versão",ip:"IP",old_ip:"IP anterior",new_ip:"Novo IP",unit_name:"Unidade",sector_name:"Setor",printer_name:"Impressora",user_name:"Usuário",pages:"Páginas",count:"Quantidade",format:"Formato",preset:"Período",shutdown_time:"Horário",path:"Ação"};function Us(t){const o=String(t||"").toLowerCase();return o?o.includes("/pending")?"verificação de tarefas":o.includes("/heartbeat")?"envio de status":o.includes("network-probe")?"sondagem de rede":o.includes("print-audit")?"auditoria de impressão":o.includes("remote-status")?"status do acesso remoto":o.includes("software")?"inventário de programas":o.replace(/^\/api/,"").replace(/^\/+/,""):""}function Ws(t){const o=String(t||"").toUpperCase();return o==="ADMIN_N2"?"Administrador":o==="TECH_N1"?"Técnico":o==="VIEWER"?"Visualizador":o==="DEMO"?"Demonstração":t||""}function os(t){const o=String(t||"").toUpperCase();return o==="COMPLETED"||o==="OK"||o==="SUCCESS"?"Concluída":o==="FAILED"||o==="ERROR"?"Falhou":o==="PENDING"||o==="QUEUED"?"Pendente":o==="RUNNING"||o==="IN_PROGRESS"?"Em execução":t||"OK"}function Ot(t,o="",_=null){var A,E,Z,D;if(!t)return"—";let a=t;if(typeof t=="string")try{a=JSON.parse(t)}catch{return t.slice(0,160)}if(typeof a!="object"||a===null)return String(a);const h=String(o||"").toUpperCase();if(h==="AGENT_AUTH_FAILED"){const d=Us(a.path);return d?`Token do agente inválido ou revogado durante ${d}`:"Token do agente inválido ou revogado"}if(h==="AGENT_AUTO_ENROLLED"){const d=["Estação registrada automaticamente"];return a.agent_version&&d.push(`Agente v${a.agent_version}`),(a.unit_name||a.sector_name)&&d.push([a.unit_name,a.sector_name].filter(Boolean).join(" · ")),d.join(" · ")}if(h==="AGENT_REBOUND")return a.reason?`Identidade de hardware atualizada automaticamente (${a.reason})`:"Identidade de hardware atualizada automaticamente";if(h==="AGENT_REVOKED"||h==="MACHINE_REMOVED_TO_REVOKED")return a.reason?`Movida para Revogados · Motivo: ${a.reason}`:"Agente movido para Revogados";if(h==="AGENT_UNREVOKED")return a.reason?`Agente reativado · Motivo: ${a.reason}`:"Agente reativado pelo administrador";if(h==="MACHINE_DELETED")return a.reason?`Estação excluída · Motivo: ${a.reason}`:"Estação removida definitivamente";if(h==="MACHINE_RELOCATED"){const d=a.from_unit_name||((A=_==null?void 0:_.unitNameById)==null?void 0:A.get(Number(a.from_unit_id)))||"",y=a.from_sector_name||((E=_==null?void 0:_.sectorNameById)==null?void 0:E.get(Number(a.from_sector_id)))||"",W=a.unit_name||a.to_unit_name||((Z=_==null?void 0:_.unitNameById)==null?void 0:Z.get(Number(a.unit_id)))||"",P=a.sector_name||a.to_sector_name||((D=_==null?void 0:_.sectorNameById)==null?void 0:D.get(Number(a.sector_id)))||"",M=!!(d||y),xe=!!(W||P);if(M&&xe){if(d&&W&&d===W||!d&&!W||a.from_unit_id&&a.unit_id&&Number(a.from_unit_id)===Number(a.unit_id)){const me=y||d,F=P||W,X=W&&y&&P?` (${W})`:"";return`${me} → ${F}${X}`}const ue=[d,y].filter(Boolean).join(" · "),v=[W,P].filter(Boolean).join(" · ");return`${ue} → ${v}`}return xe?`Movida para ${[P,W].filter(Boolean).join(" · ")}`:"Posição atualizada na planta"}if(h==="AGENT_MESSAGE_SENT")return a.preview?`Mensagem enviada: “${String(a.preview).slice(0,90)}”`:"Mensagem enviada ao usuário da estação";if(h==="AGENT_MESSAGE_RECEIVED")return a.preview?`Resposta recebida: “${String(a.preview).slice(0,90)}”`:"Nova mensagem recebida da estação";if(h==="AGENT_MESSAGES_ACKNOWLEDGED")return"Conversa marcada como atendida";if(h==="LOGIN_SUCCESS")return a.email?`Acesso realizado por ${a.email}`:"Acesso realizado com sucesso";if(h==="LOGIN_FAILED")return a.email?`Tentativa de login recusada para ${a.email}`:"Credenciais inválidas informadas";if(h==="LOGOUT")return"Sessão encerrada pelo usuário";if(h==="USER_CREATED"||h==="USER_UPDATED"||h==="USER_DELETED"){const d=[];return(a.name||a.target_name)&&d.push(a.name||a.target_name),(a.email||a.target_email)&&d.push(a.email||a.target_email),(a.role||a.new_role)&&d.push(`Perfil: ${Ws(a.role||a.new_role)}`),d.join(" · ")||"Operação de usuário registrada"}if(h==="PASSWORD_CHANGED")return a.email?`Senha atualizada (${a.email})`:"Senha da conta atualizada";if(h==="UNIT_CREATED"||h==="UNIT_UPDATED"||h==="UNIT_DELETED"){const d=[];return a.name&&d.push(a.name),a.code&&d.push(`Sigla ${a.code}`),a.sectors_count!==void 0&&d.push(`${a.sectors_count} setor(es)`),a.relocated_machines_count>0&&d.push(`${a.relocated_machines_count} estação(ões) realocada(s)`),d.join(" · ")||"Unidade atualizada"}if(h==="SECTOR_CREATED"||h==="SECTOR_UPDATED"||h==="SECTOR_DELETED"){const d=[];return a.name&&d.push(a.name),a.code&&d.push(`Sigla ${a.code}`),a.unit_name&&d.push(a.unit_name),d.join(" · ")||"Setor atualizado"}if(h==="NETWORK_DEVICE_IP_CHANGED")return`${a.name?`${a.name} · `:""}IP atualizado de ${a.old_ip||"—"} para ${a.new_ip||"—"}`;if(h==="NETWORK_DEVICE_CREATED"||h==="NETWORK_DEVICE_UPDATED"||h==="NETWORK_DEVICE_DELETED"||h==="NETWORK_DEVICE_PROBE_NOW"){const d=[];return a.name&&d.push(a.name),(a.ip_address||a.ip)&&d.push(a.ip_address||a.ip),a.unit_name&&d.push(a.unit_name),d.join(" · ")||"Operação em ativo de rede"}if(h==="NETWORK_ALERT_ACKNOWLEDGED")return a.name?`Alerta reconhecido em ${a.name}`:"Alerta de ativo reconhecido";if(h==="NETWORK_DISCOVERY_REQUESTED")return a.unit_name?`Varredura iniciada na unidade ${a.unit_name}`:"Varredura de rede iniciada";if(h==="NETWORK_DISCOVERY_COMPLETED"){const d=a.found_count??a.devices_found??a.count;return d!==void 0?`${d} equipamento(s) encontrado(s) na rede`:"Varredura concluída"}if(h==="PRINT_QUEUE_ENTRY_DISMISSED")return[a.printer_name,a.user_name?`usuário ${a.user_name}`:""].filter(Boolean).join(" · ")||"Erro removido da fila de impressão";if(h==="POWER_SCHEDULE_CREATED"||h==="POWER_SCHEDULE_UPDATED"||h==="POWER_SCHEDULE_DELETED"){const d=[];return a.name&&d.push(a.name),a.shutdown_time&&d.push(`às ${a.shutdown_time}`),d.join(" · ")||"Agenda de desligamento atualizada"}if(h==="AGENT_POWER_USER_DEFERRED")return a.defer_minutes?`Adiado por ${a.defer_minutes} min pelo usuário`:"Desligamento adiado pelo usuário";if(h==="AGENT_POWER_SCHEDULED_SHUTDOWN")return a.schedule_name?`Executado pela agenda “${a.schedule_name}”`:"Desligamento automático executado";if(h==="ENERGY_SETTINGS_UPDATED")return a.tariff_brl!==void 0?`Tarifa definida em R$ ${Number(a.tariff_brl).toFixed(4)}/kWh`:"Parâmetros de tarifa atualizados";if(h==="UNIT_ENERGY_SETTINGS_UPDATED")return a.is_24h?"Regime alterado para 24h":"Horário de expediente atualizado";if(h==="MACHINE_ENERGY_CALIBRATED")return a.watts?`Potência ajustada para ${a.watts} W`:"Consumo estimado calibrado";if(h.startsWith("ENDPOINT_POLICY_")||h.startsWith("ENDPOINT_CATEGORY_"))return a.name||a.label||"Regra atualizada";if(h==="EXECUTIVE_REPORT_EXPORTED"){const d=["Relatório executivo"];return a.format&&d.push(String(a.format).toUpperCase()),a.preset&&d.push(`Período ${a.preset}`),d.join(" · ")}if(h==="REMOTE_SESSION_STARTED"){const d=[];return a.rustdesk_id&&d.push(`RustDesk ID ${a.rustdesk_id}`),a.reason?d.push(`Motivo: ${a.reason}`):d.push("Acesso remoto desassistido"),(a.unit_name||a.sector_name)&&d.push([a.unit_name,a.sector_name].filter(Boolean).join(" · ")),a.session_uuid&&d.push(`Sessão ${String(a.session_uuid).slice(0,8)}`),d.join(" · ")}if(h==="REMOTE_SESSION_ENDED"){const d=[];return a.duration_seconds!==void 0&&a.duration_seconds!==null&&d.push(`Duração: ${Sr(a.duration_seconds)}`),a.ended_by==="RUSTDESK_CLOSED"?d.push("Encerrado ao fechar RustDesk"):a.ended_by==="DASHBOARD_OPERATOR"&&d.push("Encerrado pelo painel"),a.password_rotation_requested&&d.push("Rotação de senha solicitada"),(a.unit_name||a.sector_name)&&d.push([a.unit_name,a.sector_name].filter(Boolean).join(" · ")),d.join(" · ")||"Sessão remota encerrada"}if(h==="REMOTE_PASSWORD_ROTATED"){const d=[];return d.push(a.rotation_reason==="POST_SESSION"?"Nova senha aplicada após encerramento da sessão":"Nova senha criptografada aplicada na estação"),a.rustdesk_id&&d.push(`RustDesk ID ${a.rustdesk_id}`),(a.unit_name||a.sector_name)&&d.push([a.unit_name,a.sector_name].filter(Boolean).join(" · ")),(Number(a.unattended_ready)===1||a.unattended_ready===!0)&&d.push("Acesso desassistido pronto"),d.join(" · ")}if(h==="REMOTE_CONFIG_UPDATED"){const d=[];return a.server_host&&d.push(`Servidor ${a.server_host}`),a.default_access_mode&&d.push(`Modo: ${a.default_access_mode==="UNATTENDED"?"Desassistido":a.default_access_mode}`),a.recording_enabled!==void 0&&d.push(Number(a.recording_enabled)||a.recording_enabled===!0?`Gravação ativa (${a.recording_retention_days||30}d)`:"Gravação desativada"),d.push(Number(a.is_enabled)||a.is_enabled===!0?"Acesso ativo":"Acesso desativado"),d.join(" · ")}if(h==="REMOTE_RECORDING_VIEWED"){const d=["Reprodução auditada no player"];return a.session_operator_name&&d.push(`Sessão de ${a.session_operator_name}`),a.frame_count&&d.push(`${a.frame_count} quadro(s)`),a.session_uuid&&d.push(`Sessão ${String(a.session_uuid).slice(0,8)}`),d.join(" · ")}if(h==="REMOTE_RECORDING_EXPORTED"){const d=[`Exportação ${String(a.format||"webm").toUpperCase()}`];return a.frame_count&&d.push(`${a.frame_count} quadro(s)`),a.session_uuid&&d.push(`Sessão ${String(a.session_uuid).slice(0,8)}`),d.join(" · ")}if(h==="REMOTE_RECORDING_VERIFIED"){const y=[a.valid===!0||Number(a.valid)===1?"Selo SHA-256 + AES-256-GCM íntegro":"Divergência de integridade detectada"];return a.total_frames&&y.push(`${a.verified_frames||0}/${a.total_frames} quadros`),a.session_uuid&&y.push(`Sessão ${String(a.session_uuid).slice(0,8)}`),y.join(" · ")}if(h==="SECURITY_RECORDING_POLICY_WEAKENED")return a.summary?`Alerta anti-sabotagem: ${a.summary}`:Array.isArray(a.changes)&&a.changes.length>0?`Alerta anti-sabotagem: ${a.changes.map(d=>`${d.label||d.field}: ${d.before} → ${d.after}`).join(" | ")}`:"Alerta anti-sabotagem: redução de controle de auditoria remota";if(h==="AUDIT_CHAIN_VERIFIED"){const y=a.valid===!0||Number(a.valid)===1?`Cadeia HMAC-SHA-256 íntegra (${a.total_checked||0} registro(s) selado(s))`:`Quebra detectada no registro #${a.first_broken_id||"?"}`;return a.chain_head_hash?`${y} · Selo ${String(a.chain_head_hash).slice(0,14)}…`:y}if(h==="AUDIT_LOG_EXPORTED"){const y=[`Exportação forense ${String(a.format||"csv").toUpperCase()}`,`${a.row_count||0} registro(s)`];return a.export_sha256&&y.push(`SHA-256 ${String(a.export_sha256).slice(0,14)}…`),y.join(" · ")}if(h==="REMOTE_RECORDING_RECOMPRESS_TRIGGERED"){const d=Number(a.pending_frames_count||0),y=Number(a.pending_frames_mb||0).toFixed(1);return`Compactação MP4 H.264 sob demanda · ${d} vídeo(s) pendente(s) (${y} MB em quadros brutos)`}if(h==="REMOTE_RECORDING_PURGED")return`${a.reason==="STORAGE_QUOTA_FIFO"?"Limite de armazenamento (FIFO)":"Prazo de retenção vencido"} · Metadados e selo SHA-256 preservados${a.session_uuid?` · Sessão ${String(a.session_uuid).slice(0,8)}`:""}`;if(a.task_title&&a.output_summary)return`${a.task_title} (${os(a.status)}): ${String(a.output_summary).slice(0,140)}`;if(a.task_title)return`${a.task_title}${a.status?` (${os(a.status)})`:""}`;const C=Object.entries(a).filter(([d,y])=>!yr.has(d)&&y!==null&&y!==void 0&&y!=="").slice(0,3).map(([d,y])=>{const W=Nr[d]||d.replace(/_/g," ").replace(/^\w/,M=>M.toUpperCase());let P;return typeof y=="boolean"?P=y?"Sim":"Não":d==="path"?P=Us(y):d==="role"?P=Ws(y):d==="status"?P=os(y):typeof y=="object"?P=JSON.stringify(y):P=String(y),`${W}: ${P}`});return C.length>0?C.join(" · "):"—"}function Rr({token:t,units:o=[],allMachines:_=[],alerts:a=[],networkAlerts:h=[],currentUser:C,latestAuditEvent:A=null,auditTargetRequest:E=null,onConsumeAuditTarget:Z=null,initialTab:D=null,onConsumeInitialTab:d=null,energySyncNonce:y=0,unseenAlertsCount:W=0,onMarkAlertsSeen:P,onOpenMachineInMap:M,onOpenEnergySettings:xe,onOpenPowerSchedules:k,onRefreshFleet:ue}){var Rs;const v=(C==null?void 0:C.role)==="ADMIN_N2",me=(C==null?void 0:C.role)==="DEMO",[F,X]=c.useState(()=>v&&(E!=null&&E.machineId)?"AUDIT":"ALERTS"),[ce,L]=c.useState(""),[f,ee]=c.useState("ALL"),[te,ie]=c.useState("ALL"),[pe,Ee]=c.useState("ALL"),[ge,je]=c.useState("ALL"),[G,q]=c.useState(()=>{try{return window.localStorage.getItem("pulso_alerts_view_mode")||"GROUPED"}catch{return"GROUPED"}}),[se,ne]=c.useState({});c.useEffect(()=>{try{window.localStorage.setItem("pulso_alerts_view_mode",G)}catch{}},[G]),c.useEffect(()=>{if(D){if(D==="REPORTS"&&me){d==null||d();return}if(D==="AUDIT"&&!v){d==null||d();return}X(D),d==null||d()}},[D,me,v,d]);const[g,H]=c.useState([]),[V,de]=c.useState(0),[Oe,fe]=c.useState(!1),[Me,l]=c.useState(null),[S,ae]=c.useState(0),[re,Xe]=c.useState(!1),[ft,_t]=c.useState(!1),[st,Be]=c.useState(""),[Ne,We]=c.useState(""),[Re,at]=c.useState(""),[Y,Ge]=c.useState("ALL"),[r,x]=c.useState(()=>v&&(E!=null&&E.machineId)?String(E.machineId):"ALL"),[N,$]=c.useState(()=>v&&(E!=null&&E.machineId)?E:null),[I,Se]=c.useState([]),[R,Fe]=c.useState("ALL"),[he,He]=c.useState(""),[_e,bt]=c.useState(""),[Ys,Et]=c.useState("ALL"),[Wt,xs]=c.useState(!1),[we,jt]=c.useState(null),[Qe,gs]=c.useState(!1),[fs,St]=c.useState(""),[qs,yt]=c.useState(!1),[Gt,_s]=c.useState(!1),[bs,Je]=c.useState(""),[Es,rt]=c.useState([]),[js,Ss]=c.useState(null),Ve=1e4,ys=Math.max(V,g.length),Ht=Math.min(ys,Ve),Nt=c.useRef(0),ot=c.useRef(new Set),Vt=c.useRef(null),Ns=100,it=c.useCallback(s=>{if(!s||s==="ALL")return{userId:null,actorEmail:""};if(s.startsWith("id:")){const i=Number(s.slice(3));return{userId:Number.isFinite(i)&&i>0?i:null,actorEmail:""}}return s.startsWith("email:")?{userId:null,actorEmail:s.slice(6).trim().toLowerCase()}:{userId:null,actorEmail:""}},[]),Xs=c.useCallback(s=>{if(Et(s),s==="ALL"){He(""),bt("");return}const i=new Date,n=w=>`${w.getFullYear()}-${String(w.getMonth()+1).padStart(2,"0")}-${String(w.getDate()).padStart(2,"0")}`,m=n(i),j=new Date(i);s==="7D"?j.setDate(j.getDate()-6):s==="30D"&&j.setDate(j.getDate()-29),He(n(j)),bt(m)},[]),Kt=c.useCallback(async()=>{if(!(!t||!v))try{const s=await ve.getAuditActors(t);Array.isArray(s==null?void 0:s.actors)&&Se(tt(s.actors,i=>i.name))}catch{}},[t,v]);c.useEffect(()=>{v&&Kt()},[v,Kt]),c.useEffect(()=>{!v||!(E!=null&&E.machineId)||(X("AUDIT"),x(String(E.machineId)),$(E),Fe("ALL"),He(""),bt(""),Et("ALL"),Ge("ALL"),We(""),at(""),Z==null||Z())},[v,E,Z]);const Qs=c.useMemo(()=>{const s=new Map;for(const n of o||[])n!=null&&n.id&&s.set(Number(n.id),b(n.name||`Unidade #${n.id}`));const i=new Map;for(const n of _||[]){if(!(n!=null&&n.id))continue;const m=s.get(Number(n.unit_id))||b(n.unit_name||"Sem unidade");i.has(m)||i.set(m,[]),i.get(m).push(n)}return Array.from(i.entries()).sort(([n],[m])=>Hs(n,m)).map(([n,m])=>({unitName:n,machines:tt(m,j=>j.hostname||"")}))},[o,_]),le=c.useMemo(()=>{if(r==="ALL")return null;const s=Number(r),i=(_||[]).find(n=>Number(n.id)===s);return i||(N&&Number(N.machineId)===s?{id:s,hostname:N.hostname||`Estação #${s}`,ip_address:N.ipAddress||"",unit_name:N.unitName||"",sector_name:N.sectorName||""}:{id:s,hostname:`Estação #${s}`,ip_address:"",unit_name:"",sector_name:""})},[r,_,N]),Yt=c.useMemo(()=>r==="ALL"?null:(_||[]).find(s=>Number(s.id)===Number(r)&&!Number(s.is_revoked))||null,[r,_]),Js=!!(le&&Number(le.is_revoked)),qt=c.useCallback((s,i)=>{const n=_||[];let m=s!=null&&s.machine_id&&n.find(B=>Number(B.id)===Number(s.machine_id))||null;if(!m&&i&&i!=="—"){const B=String(i).trim().toLowerCase();m=n.find(p=>!Number(p.is_revoked)&&String(p.hostname||"").trim().toLowerCase()===B)||n.find(p=>String(p.hostname||"").trim().toLowerCase()===B)||null}const j=!!(m&&Number(m.is_revoked));return{machine:m,isActive:!!(m&&!j),isRevoked:j}},[_]),Zs=c.useCallback((s,i)=>{var n;Je(""),s!=null&&s.machine_id?(x(String(s.machine_id)),$({machineId:Number(s.machine_id),hostname:i&&i!=="—"?i:`Estação #${s.machine_id}`})):i&&i!=="—"&&(x("ALL"),$(null),We(i)),(n=Vt.current)==null||n.scrollIntoView({behavior:"smooth",block:"nearest"})},[]),ea=c.useCallback((s,i)=>{var B;const{machine:n,isActive:m,isRevoked:j}=qt(s,i);if(m&&M){Je(""),M(n);return}const w=b(i||`Estação #${(s==null?void 0:s.machine_id)||""}`);Je(j?`A estação ${w} está em Inventário → Revogados (oculta do Mapa 3D). Exibindo os logs dela abaixo.`:`A estação ${w} não está mais cadastrada no painel. Exibindo os logs históricos abaixo.`),s!=null&&s.machine_id?(x(String(s.machine_id)),$({machineId:Number(s.machine_id),hostname:w})):i&&i!=="—"&&(x("ALL"),$(null),We(i)),(B=Vt.current)==null||B.scrollIntoView({behavior:"smooth",block:"nearest"})},[qt,M]);c.useEffect(()=>{const s=setTimeout(()=>{at(Ne.trim())},220);return()=>clearTimeout(s)},[Ne]);const Ze=c.useMemo(()=>{const s=new Map;for(const i of _||[])i!=null&&i.id&&(i!=null&&i.ip_address)&&s.set(Number(i.id),i.ip_address);return s},[_]),At=c.useMemo(()=>{const s=new Map,i=new Map;for(const n of o||[]){n!=null&&n.id&&(n!=null&&n.name)&&s.set(Number(n.id),n.name);for(const m of(n==null?void 0:n.sectors)||[])m!=null&&m.id&&(m!=null&&m.name)&&i.set(Number(m.id),m.name)}return{unitNameById:s,sectorNameById:i}},[o]),Ke=C!=null&&C.id?`rmm.lastSeenAuditId.${C.id}`:"rmm.lastSeenAuditId.anon",[Ce,vt]=c.useState(()=>{try{const s=window.localStorage.getItem(Ke),i=Number(s);return Number.isFinite(i)&&i>0?i:null}catch{return null}});c.useEffect(()=>{try{const s=window.localStorage.getItem(Ke),i=Number(s);vt(Number.isFinite(i)&&i>0?i:null),rt([])}catch{vt(null),rt([])}},[Ke]);const Te=c.useMemo(()=>{const s=g.reduce((i,n)=>Math.max(i,Number(n.id||0)),0);return Math.max(s,Number(S||0))},[g,S]);c.useEffect(()=>{if(!(!v||Te<=0)&&Ce===null){vt(Te),rt([]);try{window.localStorage.setItem(Ke,String(Te))}catch{}}},[v,Te,Ce,Ke]),c.useEffect(()=>{if(!(!v||F!=="AUDIT"||Te<=0)&&(rt([]),Ce===null||Te>Ce)){vt(Te);try{window.localStorage.setItem(Ke,String(Te))}catch{}}},[v,F,Te,Ce,Ke]);const As=c.useMemo(()=>{if(!v||F==="AUDIT"||Ce===null)return 0;const s=new Set;for(const i of Es)Number(i)>Ce&&s.add(Number(i));if(Y==="ALL"&&!Re&&r==="ALL")for(const i of g){const n=Number(i.id||0);n>Ce&&s.add(n)}return s.size>0?s.size:S>Ce?1:0},[v,F,Ce,Es,g,Y,Re,r,S]);c.useEffect(()=>{F==="ALERTS"&&W>0&&P&&P()},[F,W,P]);const De=c.useCallback(async({silent:s=!1,append:i=!1,offset:n=0}={})=>{if(!t||!v)return;const m=++Nt.current;i?_t(!0):s||Xe(!0),Be("");try{const j=r!=="ALL"?Number(r):null,{userId:w,actorEmail:B}=it(R),p=await ve.getAuditLogs(t,{category:Y,q:Re,machineId:Number.isFinite(j)&&j>0?j:null,userId:w,actorEmail:B,dateFrom:he,dateTo:_e,limit:Ns,offset:n});if(m!==Nt.current)return;const z=Array.isArray(p==null?void 0:p.logs)?p.logs:[],Q=typeof(p==null?void 0:p.total)=="number"?p.total:z.length;i?H(U=>{const oe=new Set(U.map(ze=>Number(ze.id))),be=[...U,...z.filter(ze=>!oe.has(Number(ze.id)))];return fe(be.length<Q),be}):s&&n===0?H(U=>{const oe=new Set(z.map(Jt=>Number(Jt.id))),be=U.filter(Jt=>!oe.has(Number(Jt.id))),ze=[...z,...be];return fe(ze.length<Q),ze}):(H(z),fe(!!((p==null?void 0:p.has_more)??z.length<Q))),de(Q),p!=null&&p.category_counts&&l(p.category_counts);const Ye=Number((p==null?void 0:p.latest_global_id)||0);Ye>0&&ae(U=>Math.max(U,Ye))}catch(j){m===Nt.current&&Be((j==null?void 0:j.message)||"Não foi possível carregar a trilha de auditoria.")}finally{m===Nt.current&&(i?_t(!1):s||Xe(!1))}},[t,v,Y,Re,r,R,he,_e,it]);c.useEffect(()=>{v&&De({silent:!1,append:!1,offset:0})},[v,De]),c.useEffect(()=>{if(!v||F!=="AUDIT")return;const s=setInterval(()=>{De({silent:!0,append:!1,offset:0})},1e4);return()=>clearInterval(s)},[v,F,De]),c.useEffect(()=>{if(!v||!A||!A.id)return;const s=Number(A.id);if(!s)return;ae(U=>Math.max(U,s));const i=r!=="ALL"?Number(r):null,{userId:n,actorEmail:m}=it(R),j=new Date(A.created_at||Date.now()),w=Number.isNaN(j.getTime())?"":`${j.getFullYear()}-${String(j.getMonth()+1).padStart(2,"0")}-${String(j.getDate()).padStart(2,"0")}`,B=(!i||Number(A.machine_id)===i)&&(!n||Number(A.user_id)===n)&&(!m||String(A.user_email||A.actor_email||"").toLowerCase()===m)&&(!he||w&&w>=he)&&(!_e||w&&w<=_e);if(!ot.current.has(s)){if(ot.current.add(s),ot.current.size>500){const U=ot.current.values().next().value;ot.current.delete(U)}if(F!=="AUDIT"&&rt(U=>U.includes(s)?U:[...U,s]),B){const U=Pt(A.action_type).category;l(oe=>{if(!oe)return oe;const be={...oe,ALL:Number(oe.ALL||0)+1};return U==="REMOTE"?(be.REMOTE=Number(oe.REMOTE||0)+1,be.TASKS=Number(oe.TASKS||0)+1):be[U]!==void 0&&(be[U]=Number(oe[U]||0)+1),be})}}if(!B)return;const z=Pt(A.action_type);if(!(Y==="ALL"||(Y==="TASKS"?z.category==="TASKS"||z.category==="REMOTE":z.category===Y)))return;const Ye=Re.toLowerCase();if(Ye){const U=It(A,Ze),oe=typeof A.details_json=="string"?A.details_json:JSON.stringify(A.details_json||{});if(![A.action_type,zt[A.action_type]||"",A.user_name,A.user_email,A.machine_hostname,U,A.ip_address,Ot(A.details_json,A.action_type,At),oe].map(ze=>b(String(ze||"")).toLowerCase()).join(" ").includes(Ye))return}H(U=>U.some(oe=>Number(oe.id)===s)?U:(de(oe=>oe+1),[A,...U]))},[v,A,F,Y,Re,r,R,he,_e,it,Ze]);const vs=c.useMemo(()=>{const s=Date.now(),i=_.map(m=>{const j=m.health_status==="OFFLINE",w=m.last_seen_at?Math.max(0,Math.floor((s-new Date(m.last_seen_at).getTime())/1e3)):0,B=Math.max(0,Math.floor(Number(m.idle_seconds||0))),p=j?w:B;return p<86400||a.some(Q=>Number(Q.machine_id)===Number(m.id)&&Q.metric_name==="INACTIVITY_24H"&&Q.status!=="RESOLVED")?null:{id:`live-inact-${m.id}`,machine_id:m.id,unit_id:m.unit_id,hostname:m.hostname,unit_name:m.unit_name||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"OPEN",message:j?`Estação sem comunicação há mais de 24h (${Math.floor(p/3600)}h).`:`Estação ligada sem interação há mais de 24h (${Math.floor(p/3600)}h).`,created_at:m.last_seen_at||new Date().toISOString()}}).filter(Boolean),n=(h||[]).map(m=>({id:`net-${m.id}`,machine_id:null,network_device_id:m.device_id,unit_id:m.unit_id,hostname:`${m.device_name||"Ativo de Rede"} (${m.device_ip||"LAN"})`,unit_name:m.unit_name||"",severity:m.severity==="OFFLINE"?"CRITICAL":m.severity||"WARNING",metric_name:m.alert_type||"NETWORK_DEVICE",status:m.status||"OPEN",message:m.message,created_at:m.opened_at||new Date().toISOString(),external_ticket_id:m.external_ticket_id||null,is_network_device:!0}));return[...i,...n,...a]},[_,a,h]),nt=c.useMemo(()=>{const s=ce.trim().toLowerCase();return vs.filter(i=>{if(ge!=="ALL"){const n=_.find(j=>Number(j.id)===Number(i.machine_id)),m=i.unit_id||(n==null?void 0:n.unit_id);if(Number(m)!==Number(ge))return!1}return!(s&&![i.hostname,i.unit_name,i.message,i.metric_name,xt(i.metric_name),i.status].map(m=>b(String(m||"")).toLowerCase()).join(" ").includes(s))})},[vs,ge,ce,_]),$t=c.useMemo(()=>{let s=0,i=0,n=0,m=0;for(const j of nt)j.status==="RESOLVED"?m+=1:(s+=1,j.severity==="CRITICAL"&&(i+=1),j.metric_name==="INACTIVITY_24H"&&(n+=1));return{open:s,critical:i,inactivity:n,resolved:m,total:nt.length}},[nt]),et=c.useMemo(()=>nt.filter(s=>!(f!=="ALL"&&s.severity!==f||te==="OPEN"&&s.status==="RESOLVED"||te==="RESOLVED"&&s.status!=="RESOLVED"||pe==="INACTIVITY_24H"&&s.metric_name!=="INACTIVITY_24H")),[nt,f,te,pe]),Xt=c.useMemo(()=>{const s=new Map;for(const n of et){const m=n.machine_id?`m:${Number(n.machine_id)}`:n.network_device_id?`nd:${Number(n.network_device_id)}`:`h:${String(n.hostname||n.id)}`;s.has(m)||s.set(m,{key:m,machine_id:n.machine_id||null,is_network_device:!!n.is_network_device,hostname:n.hostname||`PC #${n.machine_id}`,unit_name:n.unit_name||"",items:[],openCount:0,criticalCount:0,latestAt:0,topSeverity:"WARNING",latestItem:n});const j=s.get(m);j.items.push(n);const w=Date.parse(n.triggered_at||n.created_at||"")||0;w>=j.latestAt&&(j.latestAt=w,j.latestItem=n),n.status!=="RESOLVED"?(j.openCount+=1,n.severity==="CRITICAL"&&(j.criticalCount+=1,j.topSeverity="CRITICAL")):j.openCount===0&&n.severity==="CRITICAL"&&(j.topSeverity="CRITICAL")}return[...s.values()].map(n=>({...n,items:[...n.items].sort((m,j)=>(Date.parse(j.triggered_at||j.created_at||"")||0)-(Date.parse(m.triggered_at||m.created_at||"")||0))})).sort((n,m)=>m.criticalCount>0!=n.criticalCount>0?m.criticalCount>0?1:-1:m.openCount>0!=n.openCount>0?m.openCount>0?1:-1:m.latestAt-n.latestAt)},[et]),ta=!!ce.trim()||f!=="ALL"||te!=="ALL"||ge!=="ALL"||pe!=="ALL",sa=()=>{L(""),ee("ALL"),ie("ALL"),je("ALL"),Ee("ALL")},Qt=c.useMemo(()=>g.filter(s=>s.action_type==="AGENT_AUTH_FAILED").length,[g]),Ae=c.useMemo(()=>{const s=Ne.trim().toLowerCase(),i=r!=="ALL"?Number(r):null;return g.filter(n=>{if(Gt&&Y==="ALL"&&n.action_type==="AGENT_AUTH_FAILED"||i&&Number(n.machine_id)!==i)return!1;const m=Pt(n.action_type);if(Y!=="ALL"){if(Y==="TASKS"){if(m.category!=="TASKS"&&m.category!=="REMOTE")return!1}else if(m.category!==Y)return!1}if(s){const j=It(n,Ze),w=typeof n.details_json=="string"?n.details_json:JSON.stringify(n.details_json||{});if(![n.action_type,zt[n.action_type]||"",n.user_name,n.user_email,n.machine_hostname,j,n.ip_address,Ot(n.details_json,n.action_type,At),w].map(p=>b(String(p||"")).toLowerCase()).join(" ").includes(s))return!1}return!0})},[g,Y,Ne,r,Ze,Gt]);async function aa(){if(!(!t||!v||Wt)){xs(!0),Be("");try{const s=await ve.verifyAuditChain(t);jt((s==null?void 0:s.verification)||null),De({silent:!0,append:!1,offset:0})}catch(s){jt({valid:!1,broken_reason:(s==null?void 0:s.message)||"Erro ao verificar a cadeia criptográfica de auditoria."})}finally{xs(!1)}}}async function ra(){if(!(!t||!v||Qe)){gs(!0),Be(""),St("");try{const s=r!=="ALL"?Number(r):null,{userId:i,actorEmail:n}=it(R),{blob:m,filename:j,sha256:w}=await ve.exportAuditLogsCsv(t,{category:Y,q:Re,machineId:Number.isFinite(s)&&s>0?s:null,userId:i,actorEmail:n,dateFrom:he,dateTo:_e}),B=window.URL.createObjectURL(m),p=document.createElement("a");p.href=B,p.download=j,document.body.appendChild(p),p.click(),p.remove(),setTimeout(()=>window.URL.revokeObjectURL(B),4e3),St(w?`CSV forense baixado e auditado · SHA-256: ${w.slice(0,18)}…`:"CSV forense baixado e auditado."),setTimeout(()=>St(""),7e3),De({silent:!0,append:!1,offset:0})}catch(s){Be((s==null?void 0:s.message)||"Falha ao exportar CSV forense.")}finally{gs(!1)}}}async function oa(){if(!t||!v||Ae.length===0)return;const s=p=>String(p??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");let i=we;if(!i)try{const p=await ve.verifyAuditChain(t);i=(p==null?void 0:p.verification)||null,i&&jt(i)}catch{}const n=[];if(le&&n.push(`Estação: ${b(le.hostname)}`),R!=="ALL"){const p=I.find(z=>z.key===R);p&&n.push(`Operador: ${b(p.name)}`)}(he||_e)&&n.push(`Período: ${he||"Início"} até ${_e||"Hoje"}`),Y!=="ALL"&&n.push(`Categoria: ${Y}`),Ne.trim()&&n.push(`Busca: "${Ne.trim()}"`);const m=Ae.map(p=>{const z=ms(p.details_json),Q=It(p,Ze),Ye=p.machine_hostname||(z==null?void 0:z.hostname)||"—",U=b(p.user_name||p.actor_name||(z==null?void 0:z.operator_name)||"Sistema / Agente"),oe=zs(p.action_type),be=b(Ot(p.details_json,p.action_type,At));return`<tr>
          <td class="mono">${s(gt(p.created_at))}</td>
          <td><strong>${s(oe)}</strong></td>
          <td>${s(U)}${p.user_email?`<div class="sub">${s(p.user_email)}</div>`:""}</td>
          <td class="mono">${s(Ye)}${Q?`<div class="sub">LAN ${s(Q)}</div>`:""}</td>
          <td class="mono">${s(cs(p.ip_address))}</td>
          <td>${s(be)}</td>
        </tr>`}).join(""),j=`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8" />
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
        <div><strong>Emitido em:</strong> ${s(new Date().toLocaleString("pt-BR"))} · <strong>Por:</strong> ${s((C==null?void 0:C.name)||(C==null?void 0:C.email)||"Admin N2")}</div>
        <div><strong>Filtros aplicados:</strong> ${s(n.length?n.join(" · "):"Todos os registros")} · <strong>Exibidos:</strong> ${Ae.length} de ${Math.max(V,Ae.length)}</div>
      </div>
      <div class="seal">
        Cadeia Criptográfica HMAC-SHA-256: ${i?i.valid?"ÍNTEGRA":"ALERTA DE QUEBRA":"N/A"}
        ${i!=null&&i.total_checked?` · ${i.total_checked} registros selados verificados`:""}
        ${i!=null&&i.chain_head_hash?` · Head SHA-256: ${s(i.chain_head_hash)}`:""}
      </div>
      <table>
        <thead><tr><th>Data / Hora</th><th>Evento</th><th>Operador</th><th>Estação / LAN</th><th>Origem (WAN)</th><th>Detalhes</th></tr></thead>
        <tbody>${m}</tbody>
      </table>
      </body></html>`,w=window.open("","_blank","width=1100,height=780");w&&(w.document.open(),w.document.write(j),w.document.close(),setTimeout(()=>{try{w.focus(),w.print()}catch{}},250));const B=r!=="ALL"?Number(r):null;await ve.auditReportPrint(t,{machine_id:Number.isFinite(B)&&B>0?B:null,row_count:Ae.length,chain_head_hash:(i==null?void 0:i.chain_head_hash)||null,filters:{category:Y,machine_id:B,actor:R,date_from:he||null,date_to:_e||null,q:Ne.trim()||null}}).catch(()=>{}),De({silent:!0,append:!1,offset:0})}function $s(s){const i=_.find(n=>Number(n.id)===Number(s.machine_id));i&&(M==null||M(i))}return e.jsxs(qa,{children:[e.jsxs(Xa,{children:[e.jsxs("div",{children:[e.jsx("h1",{children:"Monitoramento e auditoria"}),e.jsx("p",{children:"Acompanhamento de incidentes da frota e trilha auditável de ações remotas, acessos e segurança."})]}),e.jsx("div",{style:{display:"inline-flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:e.jsxs(qe,{type:"button",onClick:()=>{ue==null||ue(),v&&(De(),Kt())},children:[e.jsx(hs,{size:14}),e.jsx("span",{children:"Atualizar"})]})})]}),e.jsxs(Qa,{children:[e.jsxs(Tt,{type:"button","data-monitoring-tab":"ALERTS",$active:F==="ALERTS",onClick:()=>X("ALERTS"),children:[e.jsx("span",{children:"Alertas da frota"}),W>0&&e.jsx("span",{className:"t-badge","data-alerts-unseen-badge":"true",children:W})]}),e.jsxs(Tt,{type:"button","data-monitoring-tab":"ENERGY",$active:F==="ENERGY",onClick:()=>X("ENERGY"),children:[e.jsx(Ut,{size:13}),e.jsx("span",{children:"Consumo de Energia"})]}),!me&&e.jsxs(Tt,{type:"button","data-monitoring-tab":"REPORTS",$active:F==="REPORTS",onClick:()=>X("REPORTS"),children:[e.jsx(ls,{size:13}),e.jsx("span",{children:"Relatórios"})]}),v&&e.jsxs(Tt,{type:"button","data-monitoring-tab":"AUDIT",$active:F==="AUDIT",onClick:()=>X("AUDIT"),children:[e.jsx("span",{children:"Trilha de auditoria"}),As>0&&e.jsx("span",{className:"t-badge","data-audit-unseen-badge":"true",children:As})]})]}),F==="REPORTS"&&!me?e.jsx(Ya,{token:t,units:o}):F==="ENERGY"?e.jsx(Da,{token:t,units:o,currentUser:C,energySyncNonce:y,onOpenMachineInMap:s=>{const i=_.find(n=>Number(n.id)===Number(s));i&&M&&M(i)},onOpenEnergySettings:xe,onOpenPowerSchedules:k}):F==="ALERTS"?e.jsxs(e.Fragment,{children:[e.jsxs(Ps,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(is,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alertas",placeholder:"Buscar estação, unidade, métrica ou mensagem...",value:ce,onChange:s=>L(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por severidade",value:f,onChange:s=>ee(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas severidades"}),e.jsx("option",{value:"CRITICAL",children:"Crítico"}),e.jsx("option",{value:"WARNING",children:"Atenção"})]}),e.jsxs("select",{"aria-label":"Filtrar por situação",value:te,onChange:s=>ie(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas situações"}),e.jsx("option",{value:"OPEN",children:"Abertos"}),e.jsx("option",{value:"RESOLVED",children:"Resolvidos"})]}),e.jsxs("select",{"aria-label":"Filtrar alertas por unidade",value:ge,onChange:s=>je(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),tt(o,s=>s.name).map(s=>e.jsx("option",{value:String(s.id),children:b(s.name)},s.id))]}),e.jsxs(Za,{role:"group","aria-label":"Modo de visualização dos alertas",children:[e.jsx("button",{type:"button","data-active":G==="GROUPED",onClick:()=>q("GROUPED"),children:"Agrupados"}),e.jsx("button",{type:"button","data-active":G==="LIST",onClick:()=>q("LIST"),children:"Lista"})]})]}),ta&&e.jsxs(er,{"aria-label":"Filtros ativos de alertas",children:[e.jsxs("div",{className:"afs-left",children:[ge!=="ALL"&&e.jsxs(ut,{type:"button",onClick:()=>je("ALL"),title:"Remover filtro de unidade",children:[e.jsxs("span",{children:["Unidade:"," ",b(((Rs=o.find(s=>String(s.id)===String(ge)))==null?void 0:Rs.name)||ge)]}),e.jsx(ke,{size:11})]}),f!=="ALL"&&e.jsxs(ut,{type:"button",onClick:()=>ee("ALL"),title:"Remover filtro de severidade",children:[e.jsxs("span",{children:["Severidade: ",f==="CRITICAL"?"Crítico":"Atenção"]}),e.jsx(ke,{size:11})]}),te!=="ALL"&&e.jsxs(ut,{type:"button",onClick:()=>ie("ALL"),title:"Remover filtro de situação",children:[e.jsxs("span",{children:["Situação: ",te==="OPEN"?"Abertos":"Resolvidos"]}),e.jsx(ke,{size:11})]}),pe!=="ALL"&&e.jsxs(ut,{type:"button",onClick:()=>Ee("ALL"),title:"Remover filtro de métrica",children:[e.jsxs("span",{children:["Métrica: ",xt(pe)]}),e.jsx(ke,{size:11})]}),ce.trim()&&e.jsxs(ut,{type:"button",onClick:()=>L(""),title:"Limpar busca",children:[e.jsxs("span",{children:["Busca: “",ce.trim(),"”"]}),e.jsx(ke,{size:11})]})]}),e.jsxs("div",{className:"afs-right",children:[e.jsxs("span",{children:["Exibindo ",e.jsx("strong",{children:et.length})," ",et.length===1?"alerta":"alertas"," em"," ",e.jsx("strong",{children:Xt.length})," ",Xt.length===1?"estação":"estações"]}),e.jsx("button",{type:"button",className:"afs-clear",onClick:sa,children:"Limpar filtros"})]})]}),e.jsxs(Ja,{"aria-label":"Resumo operacional de alertas",children:[e.jsxs(kt,{type:"button",$color:"#B45309",$active:te==="OPEN"&&f==="ALL"&&pe==="ALL",onClick:()=>{te==="OPEN"&&f==="ALL"&&pe==="ALL"?ie("ALL"):(ie("OPEN"),ee("ALL"),Ee("ALL"))},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Alertas ativos"]}),e.jsx("span",{className:"k-val",children:$t.open})]}),e.jsxs(kt,{type:"button",$color:"#C81E1E",$active:te==="OPEN"&&f==="CRITICAL"&&pe==="ALL",onClick:()=>{te==="OPEN"&&f==="CRITICAL"&&pe==="ALL"?(ie("ALL"),ee("ALL")):(ie("OPEN"),ee("CRITICAL"),Ee("ALL"))},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Críticos abertos"]}),e.jsx("span",{className:"k-val",children:$t.critical})]}),e.jsxs(kt,{type:"button",$color:"#B45309",$active:pe==="INACTIVITY_24H",onClick:()=>{pe==="INACTIVITY_24H"?(Ee("ALL"),ie("ALL")):(ie("OPEN"),ee("ALL"),Ee("INACTIVITY_24H"))},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Inatividade >24h"]}),e.jsx("span",{className:"k-val",children:$t.inactivity})]}),e.jsxs(kt,{type:"button",$color:"#2D6A4F",$active:te==="RESOLVED",onClick:()=>{te==="RESOLVED"?ie("ALL"):(ie("RESOLVED"),ee("ALL"),Ee("ALL"))},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Resolvidos"]}),e.jsx("span",{className:"k-val",children:$t.resolved})]})]}),e.jsx(Ms,{children:e.jsx(Bs,{children:et.length===0?e.jsx(rs,{children:"Nenhum alerta encontrado para os filtros selecionados."}):G==="GROUPED"?e.jsxs(as,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Severidade"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Ocorrência mais recente"}),e.jsx("th",{children:"Situação"}),e.jsx("th",{children:"Registro"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:Xt.map(s=>{const i=s.topSeverity==="CRITICAL",n=s.openCount===0,m=s.latestItem,j=!!se[s.key],w=s.items.length>1,B=()=>ne(p=>({...p,[s.key]:!p[s.key]}));return e.jsxs(ha.Fragment,{children:[e.jsxs("tr",{"data-alert-group-row":s.key,style:{cursor:w?"pointer":"default"},onClick:w?B:void 0,children:[e.jsx("td",{children:e.jsx(Pe,{$bg:i?"rgba(200,30,30,0.10)":"rgba(180,83,9,0.11)",$color:i?"#C81E1E":"#B45309",children:i?"Crítico":"Atenção"})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:b(s.hostname)}),e.jsx("div",{className:"sub",children:b(s.unit_name||"—")})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:500},children:b(m.message)}),e.jsxs("div",{className:"sub",style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx("span",{children:xt(m.metric_name)}),m.external_ticket_id&&e.jsxs("span",{children:["· Chamado #",m.external_ticket_id]}),w&&e.jsxs(Pe,{$bg:"rgba(30, 36, 32, 0.07)",$color:"#334155",style:{fontSize:"0.67rem",padding:"1px 6px"},children:["+",s.items.length-1," ",s.items.length-1===1?"ocorrência":"ocorrências"]})]})]}),e.jsx("td",{children:e.jsx(Pe,{$bg:n?"rgba(45,106,79,0.10)":"rgba(180,83,9,0.11)",$color:n?"#2D6A4F":"#B45309",children:n?"Resolvido":s.openCount>1?`${s.openCount} abertos`:m.metric_name==="INACTIVITY_24H"?"Inativo >24h":m.status||"Aberto"})}),e.jsx("td",{className:"mono",children:gt(m.triggered_at||m.created_at)}),e.jsx("td",{onClick:p=>p.stopPropagation(),children:e.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[w&&e.jsxs(ye,{type:"button",onClick:B,title:j?"Recolher ocorrências":"Expandir todas as ocorrências desta estação",children:[j?e.jsx(ua,{size:12}):e.jsx(xa,{size:12}),e.jsxs("span",{children:["Detalhes (",s.items.length,")"]})]}),s.machine_id?e.jsxs(ye,{type:"button",onClick:()=>$s(m),title:"Abrir estação afetada no mapa",children:[e.jsx(Mt,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}):w?null:"—"]})})]}),w&&j&&e.jsx("tr",{"data-alert-group-expanded":"true",children:e.jsx("td",{colSpan:6,style:{padding:0},children:e.jsx(tr,{children:s.items.map(p=>{const z=p.severity==="CRITICAL",Q=p.status==="RESOLVED";return e.jsxs("div",{className:"ag-row",children:[e.jsx("div",{children:e.jsx(Pe,{$bg:z?"rgba(200,30,30,0.10)":"rgba(180,83,9,0.11)",$color:z?"#C81E1E":"#B45309",children:z?"Crítico":"Atenção"})}),e.jsxs("div",{children:[e.jsx("div",{className:"ag-msg",children:b(p.message)}),e.jsxs("div",{className:"ag-metric",children:[xt(p.metric_name),p.external_ticket_id?` · Chamado #${p.external_ticket_id}`:""]})]}),e.jsx("div",{children:e.jsx(Pe,{$bg:Q?"rgba(45,106,79,0.10)":"rgba(180,83,9,0.11)",$color:Q?"#2D6A4F":"#B45309",children:Q?"Resolvido":p.metric_name==="INACTIVITY_24H"?"Inativo >24h":p.status||"Aberto"})}),e.jsx("div",{className:"ag-time",children:gt(p.triggered_at||p.created_at)})]},p.id||p.incident_key)})})})})]},s.key)})})]}):e.jsxs(as,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Severidade"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Ocorrência"}),e.jsx("th",{children:"Situação"}),e.jsx("th",{children:"Registro"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:et.map(s=>{const i=s.severity==="CRITICAL",n=s.status==="RESOLVED";return e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx(Pe,{$bg:i?"rgba(200,30,30,0.10)":"rgba(180,83,9,0.11)",$color:i?"#C81E1E":"#B45309",children:i?"Crítico":"Atenção"})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:b(s.hostname||`PC #${s.machine_id}`)}),e.jsx("div",{className:"sub",children:b(s.unit_name||"—")})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:500},children:b(s.message)}),e.jsxs("div",{className:"sub",children:[xt(s.metric_name),s.external_ticket_id?` · Chamado #${s.external_ticket_id}`:""]})]}),e.jsx("td",{children:e.jsx(Pe,{$bg:n?"rgba(45,106,79,0.10)":"rgba(180,83,9,0.11)",$color:n?"#2D6A4F":"#B45309",children:n?"Resolvido":s.metric_name==="INACTIVITY_24H"?"Inativo >24h":s.status||"Aberto"})}),e.jsx("td",{className:"mono",children:gt(s.triggered_at||s.created_at)}),e.jsx("td",{children:s.machine_id?e.jsxs(ye,{type:"button",onClick:()=>$s(s),title:"Abrir estação afetada no mapa",children:[e.jsx(Mt,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}):"—"})]},s.id||s.incident_key)})})]})})})]}):e.jsxs(e.Fragment,{children:[v&&e.jsxs(hr,{children:[e.jsxs("span",{className:"aat-info",children:["Trilha imutável (HMAC-SHA-256) ·"," ",e.jsx("strong",{children:ys.toLocaleString("pt-BR")})," registro(s) no filtro atual",V>Ve?` (CSV limitado aos ${Ve.toLocaleString("pt-BR")} mais recentes)`:""]}),e.jsxs("div",{className:"aat-btns",children:[e.jsxs(qe,{type:"button","data-audit-verify-chain-btn":"true",onClick:aa,disabled:Wt,title:"Verificar integridade criptográfica HMAC-SHA-256 de toda a trilha de auditoria",children:[e.jsx(ds,{size:14}),e.jsx("span",{children:Wt?"Verificando...":"Verificar integridade"})]}),e.jsxs(qe,{type:"button","data-audit-print-report-btn":"true",onClick:oa,disabled:Ae.length===0,title:"Gerar Relatório Forense imprimível (PDF) com selo de integridade",children:[e.jsx(ls,{size:14}),e.jsx("span",{children:"Relatório (PDF)"})]}),e.jsxs(qe,{type:"button","data-audit-export-csv-btn":"true",onClick:()=>yt(!0),disabled:Ht===0||Qe,title:V>Ve?`Exportar os ${Ve.toLocaleString("pt-BR")} registros mais recentes (limite do servidor) com selo SHA-256`:"Exportar CSV do servidor com selo SHA-256 (auditado)",children:[e.jsx(Bt,{size:14}),e.jsx("span",{children:Qe?"Exportando...":`Exportar CSV (${Ht.toLocaleString("pt-BR")})`})]})]})]}),e.jsxs(Ps,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(is,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar na trilha de auditoria",placeholder:"Buscar evento, operador, estação, IP (LAN/WAN) ou detalhes...",value:Ne,onChange:s=>We(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar trilha por computador","data-audit-machine-select":"true",value:r,onChange:s=>{const i=s.target.value;x(i),i==="ALL"&&$(null)},style:{maxWidth:250},children:[e.jsxs("option",{value:"ALL",children:["Todos os computadores (",_.length,")"]}),r!=="ALL"&&!Yt&&le&&e.jsxs("option",{value:r,children:[b(le.hostname),le.ip_address?` · ${le.ip_address}`:""]}),Qs.map(s=>e.jsx("optgroup",{label:s.unitName,children:s.machines.map(i=>e.jsxs("option",{value:String(i.id),children:[b(i.hostname),i.ip_address?` · ${i.ip_address}`:"",i.sector_name?` (${b(i.sector_name)})`:""]},i.id))},s.unitName))]}),e.jsxs("select",{"aria-label":"Filtrar trilha por operador","data-audit-actor-select":"true",value:R,onChange:s=>Fe(s.target.value),style:{maxWidth:230},children:[e.jsxs("option",{value:"ALL",children:["Todos os operadores (",I.length,")"]}),I.map(s=>e.jsxs("option",{value:s.key,children:[b(s.name),s.is_deleted?" (conta removida)":""]},s.key))]})]}),e.jsxs(cr,{children:[e.jsxs("span",{className:"date-grp",children:[e.jsx("label",{htmlFor:"audit-date-from",children:"De:"}),e.jsx("input",{id:"audit-date-from",type:"date","data-audit-date-from":"true",value:he,onChange:s=>{He(s.target.value),Et("CUSTOM")}})]}),e.jsxs("span",{className:"date-grp",children:[e.jsx("label",{htmlFor:"audit-date-to",children:"Até:"}),e.jsx("input",{id:"audit-date-to",type:"date","data-audit-date-to":"true",value:_e,onChange:s=>{bt(s.target.value),Et("CUSTOM")}})]}),e.jsx(mr,{role:"group","aria-label":"Atalhos de período da auditoria",children:[{key:"ALL",label:"Tudo"},{key:"TODAY",label:"Hoje"},{key:"7D",label:"7d"},{key:"30D",label:"30d"}].map(s=>e.jsx(pr,{type:"button","data-audit-date-preset":s.key,$active:Ys===s.key,onClick:()=>Xs(s.key),children:s.label},s.key))}),e.jsx(ar,{role:"tablist","aria-label":"Filtrar categoria de auditoria",children:[{key:"ALL",label:"Todos"},{key:"REMOTE",label:"Acesso remoto"},{key:"TASKS",label:"Tarefas remotas"},{key:"SECURITY",label:"Segurança"},{key:"USERS",label:"Usuários"},{key:"INFRA",label:"Infraestrutura"}].map(s=>{const i=Me?Number(Me[s.key]||0):null;return e.jsxs(rr,{type:"button","data-audit-category":s.key,$active:Y===s.key,onClick:()=>{s.key==="SECURITY"&&_s(!1),Ge(s.key)},children:[e.jsx("span",{children:s.label}),i!==null&&e.jsxs(_r,{children:[" (",i,")"]})]},s.key)})})]}),we&&e.jsxs(Os,{$valid:!!we.valid,"data-audit-chain-result":String(!!we.valid),children:[e.jsxs("span",{children:[we.valid?"✓ Cadeia íntegra: ":"✕ Alerta de integridade: ",we.broken_reason,we.legacy_unsealed_count>0?` · ${we.legacy_unsealed_count} registro(s) legado(s) pré-cadeia`:""]}),e.jsxs("span",{className:"cb-meta",children:[we.chain_head_hash&&e.jsxs("span",{children:["Selo final: ",String(we.chain_head_hash).slice(0,16),"…"]}),e.jsx(ye,{type:"button",onClick:()=>jt(null),title:"Ocultar aviso",children:e.jsx(ke,{size:11})})]})]}),fs&&e.jsxs(Os,{$valid:!0,"data-audit-export-toast":"true",children:[e.jsxs("span",{children:["✓ ",fs]}),e.jsx(ye,{type:"button",onClick:()=>St(""),children:e.jsx(ke,{size:11})})]}),e.jsxs("div",{ref:Vt,style:{display:"flex",flexDirection:"column",gap:10},children:[bs&&e.jsxs(lr,{"data-audit-host-notice":"true",role:"status",children:[e.jsx("span",{children:bs}),e.jsx(ye,{type:"button",onClick:()=>Je(""),"aria-label":"Fechar aviso",children:e.jsx(ke,{size:11})})]}),le&&e.jsxs(or,{"data-audit-machine-banner":"true",children:[e.jsxs("div",{className:"amb-info",children:[e.jsx("span",{className:"amb-ico",children:e.jsx(ds,{size:15})}),e.jsx("span",{children:"Filtrando auditoria da estação:"}),e.jsx("span",{className:"amb-host",children:b(le.hostname)}),Js&&e.jsx(Pe,{$bg:"rgba(200,30,30,0.10)",$color:"#C81E1E",children:"Revogada"}),le.ip_address&&e.jsxs(Fs,{children:["LAN ",le.ip_address]}),(le.unit_name||le.sector_name)&&e.jsxs("span",{className:"amb-meta",children:["· ",b(le.unit_name||""),le.sector_name?` · ${b(le.sector_name)}`:""]})]}),e.jsxs("div",{className:"amb-actions",children:[Yt&&M&&e.jsxs(ye,{type:"button","data-audit-open-in-map":"true",onClick:()=>M(Yt),title:"Voltar para esta estação no Mapa 3D",children:[e.jsx(Mt,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}),e.jsxs(ye,{type:"button","data-audit-clear-machine":"true",onClick:()=>{x("ALL"),$(null),Je("")},title:"Remover filtro de estação e ver todos os computadores",children:[e.jsx(ke,{size:12}),e.jsx("span",{children:"Ver todos os PCs"})]})]})]})]}),st&&e.jsx("div",{style:{padding:"10px 14px",borderRadius:8,background:"#FEF2F2",border:"1px solid #FECACA",color:"#991B1B",fontSize:"0.8rem",fontWeight:600},children:st}),Y==="ALL"&&g.length>0&&(Qt>=10||Qt*2>=g.length)&&e.jsxs(ur,{role:"status",children:[e.jsxs("span",{children:[e.jsx("strong",{children:Qt})," de ",g.length," registros carregados são falhas de autenticação de agente."]}),e.jsxs("div",{className:"nib-actions",children:[e.jsx(ye,{type:"button",onClick:()=>_s(s=>!s),children:Gt?"Mostrar falhas de agente":"Ocultar nesta página"}),e.jsx(ye,{type:"button",onClick:()=>Ge("TASKS"),children:"Ver Tarefas"}),e.jsx(ye,{type:"button",onClick:()=>Ge("USERS"),children:"Ver Usuários"})]})]}),e.jsxs(Ms,{children:[e.jsx(Bs,{children:re?e.jsx(rs,{children:"Carregando trilha de auditoria..."}):Ae.length===0?e.jsx(rs,{children:"Nenhum evento de auditoria corresponde ao filtro."}):e.jsxs(as,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Evento"}),e.jsx("th",{children:"Operador"}),e.jsx("th",{children:"Estação / IP (LAN)"}),e.jsx("th",{title:"IP público da internet (NAT) visto pelo servidor VPS na nuvem",children:"Origem (WAN)"}),e.jsx("th",{children:"Detalhes"})]})}),e.jsx("tbody",{children:Ae.map(s=>{const i=Pt(s.action_type),n=zs(s.action_type),m=ms(s.details_json),j=It(s,Ze),w=cs(s.ip_address),B=jr(w),p=s.machine_hostname||(m==null?void 0:m.hostname)||"—";return e.jsxs("tr",{"data-audit-row-id":s.id,children:[e.jsx("td",{className:"mono",children:gt(s.created_at)}),e.jsx("td",{children:e.jsx(Pe,{$bg:i.bg,$color:i.color,children:e.jsx("span",{children:n})})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:b(s.user_name||(m==null?void 0:m.operator_name)||"Sistema / Agente")}),s.user_email&&e.jsx("div",{className:"sub",children:s.user_email})]}),e.jsx("td",{children:(()=>{const z=qt(s,p),Q=p!=="—";return e.jsxs(e.Fragment,{children:[Q?e.jsx(ir,{type:"button",$muted:!z.isActive,"data-audit-open-host":s.machine_id||p,title:z.isActive?`Abrir ${p} no Mapa 3D`:z.isRevoked?`${p} está em Revogados — ver logs`:`${p} não está mais cadastrada — ver histórico`,onClick:()=>ea(s,p),children:e.jsx("span",{children:p})}):e.jsx("div",{className:"mono",style:{fontWeight:600},children:p}),(j||Q)&&e.jsxs(nr,{children:[j&&e.jsxs(Fs,{"data-audit-lan-ip":j,title:"IP local (LAN) da estação monitorada",style:{marginTop:0},children:["LAN ",j]}),Q&&e.jsx(dr,{type:"button","data-audit-filter-host":s.machine_id||p,title:`Filtrar trilha somente por ${p}`,onClick:()=>Zs(s,p),children:"Filtrar"})]})]})})()}),e.jsxs("td",{title:"IP público de saída da internet (NAT) visto pelo servidor VPS na nuvem",children:[e.jsx("div",{className:"mono","data-audit-wan-ip":w,children:w}),B&&e.jsx(br,{children:B})]}),e.jsxs("td",{style:{maxWidth:"360px",fontSize:"0.74rem",color:"#5B655F"},children:[e.jsx("div",{children:b(Ot(s.details_json,s.action_type,At))}),v&&(s.action_type==="REMOTE_SESSION_STARTED"||s.action_type==="REMOTE_SESSION_ENDED")&&s.has_recording&&s.recording_session_uuid&&e.jsx("div",{style:{marginTop:6},children:e.jsxs(ye,{type:"button","data-audit-watch-recording":s.recording_session_uuid,onClick:()=>Ss(s.recording_session_uuid),title:s.recording_media_format==="MP4"?"Assistir vídeo MP4 H.264 criptografado AES-256-GCM":`Assistir gravação criptografada AES-256-GCM (${s.recording_frame_count||0} quadros)`,children:[e.jsx(ga,{size:11}),e.jsx("span",{children:s.recording_media_format==="MP4"?"Assistir vídeo (MP4)":`Assistir gravação (${s.recording_frame_count||0}q)`})]})}),v&&s.action_type==="REMOTE_SESSION_ENDED"&&s.recording_status==="EXPIRED_PURGED"&&e.jsx("div",{className:"sub",style:{fontSize:"0.66rem",color:"#64748B"},children:"Gravação expurgada (selo SHA-256 preservado)"})]})]},s.id)})})]})}),!re&&(Ae.length>0||V>0)&&e.jsxs(fr,{"data-audit-footer":"true",children:[e.jsxs("div",{className:"footer-meta",children:[e.jsxs("span",{children:["Exibindo ",e.jsx("span",{className:"cat-count",children:Ae.length})," de"," ",e.jsx("span",{className:"cat-count",children:Math.max(V,Ae.length)})," ","registro(s)"]}),e.jsx("span",{children:"·"}),e.jsx("span",{children:"Histórico completo consultado no servidor"})]}),Oe&&e.jsx(qe,{type:"button","data-audit-load-more":"true",disabled:ft,onClick:()=>De({silent:!1,append:!0,offset:g.length}),children:e.jsx("span",{children:ft?"Carregando...":`Carregar mais (+${Math.min(Ns,Math.max(1,V-g.length))})`})})]})]})]}),qs&&e.jsx(xr,{onClick:()=>!Qe&&yt(!1),children:e.jsxs(gr,{onClick:s=>s.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsx("h3",{children:"Confirmar exportação forense (CSV)"}),e.jsxs("p",{children:["Você está prestes a exportar"," ",e.jsxs("strong",{children:[Ht.toLocaleString("pt-BR")," registro(s)"]}),V>Ve?` (de ${V.toLocaleString("pt-BR")} no total — o servidor limita o CSV aos ${Ve.toLocaleString("pt-BR")} eventos mais recentes).`:" da trilha de auditoria filtrada."]}),e.jsxs("div",{className:"cm-note",children:[e.jsx("strong",{children:"Aviso LGPD & Auditoria:"})," o arquivo contém endereços IP (LAN/WAN), identificadores de estação e e-mails de operadores. Esta exportação será selada com SHA-256 e registrada automaticamente na própria trilha de auditoria."]}),e.jsxs("div",{className:"cm-foot",children:[e.jsx(qe,{type:"button",disabled:Qe,onClick:()=>yt(!1),children:"Cancelar"}),e.jsxs(qe,{type:"button",style:{background:"#2D6A4F",borderColor:"#2D6A4F",color:"#FFFFFF"},disabled:Qe,onClick:async()=>{yt(!1),await ra()},children:[e.jsx(Bt,{size:14}),e.jsx("span",{children:"Confirmar e baixar CSV"})]})]})]})}),v&&js&&e.jsx(_a,{token:t,sessionUuid:js,onClose:()=>{Ss(null),De({silent:!0,append:!1,offset:0})}})]})}export{Rr as MonitoringAuditView};
