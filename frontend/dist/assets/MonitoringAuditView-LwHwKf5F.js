import{r as d,A as ue,j as e,a5 as Le,n as Ee,f as c,Z as De,H as ns,I as is,E as Ie,l as ls,m as ds,B as Re,N as ss,h as n,a6 as ts,a7 as Ce,a8 as cs,G as hs,a2 as ps,a9 as as,Y as Pe}from"./index-tJAj784W.js";const ms=n.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,xs=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,us=n.div`
  display: inline-flex;
  background: ${({theme:s})=>s.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: 9px;
  padding: 3px;
  gap: 3px;
  max-width: 100%;

  button {
    border: none;
    background: transparent;
    color: ${({theme:s})=>s.colors.textSecondary};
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
      background: ${({theme:s})=>s.colors.bgSurface};
      color: ${({theme:s})=>s.colors.brandPrimary};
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
`,gs=n.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;

  select {
    height: 34px;
    padding: 0 10px;
    border-radius: ${({theme:s})=>s.radius.sm};
    border: 1px solid ${({theme:s})=>s.colors.borderStrong};
    background: ${({theme:s})=>s.colors.bgSurface};
    color: ${({theme:s})=>s.colors.textPrimary};
    font-size: 0.77rem;
  }

  @media (max-width: 639px) {
    width: 100%;
    select {
      flex: 1 1 100%;
    }
  }
`,Fe=n.div`
  display: inline-flex;
  border: 1px solid ${({theme:s})=>s.colors.borderStrong};
  border-radius: ${({theme:s})=>s.radius.sm};
  overflow: hidden;
  background: ${({theme:s})=>s.colors.bgSurface};

  button {
    height: 32px;
    padding: 0 10px;
    border: none;
    border-right: 1px solid ${({theme:s})=>s.colors.borderSubtle};
    background: transparent;
    color: ${({theme:s})=>s.colors.textSecondary};
    font-size: 0.75rem;
    font-weight: 600;
    cursor: pointer;

    &:last-child {
      border-right: none;
    }

    &.active {
      background: ${({theme:s})=>s.colors.brandPrimarySubtle};
      color: ${({theme:s})=>s.colors.brandPrimary};
      font-weight: 700;
    }
  }
`,ge=n.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 11px;
  border-radius: ${({theme:s})=>s.radius.sm};
  border: 1px solid ${({theme:s})=>s.colors.borderStrong};
  background: ${({theme:s})=>s.colors.bgSurface};
  color: ${({theme:s})=>s.colors.textPrimary};
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${({theme:s})=>s.colors.bgSurfaceHover};
  }
`,We=n.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,ee=n.div`
  padding: 14px 16px;
  border-right: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 4px;

  &:last-child {
    border-right: none;
  }

  @media (max-width: 960px) {
    border-bottom: 1px solid ${({theme:s})=>s.colors.borderSubtle};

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
    color: ${({theme:s})=>s.colors.textSecondary};
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .k-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({$dot:s})=>s||"#1E2420"};
  }

  .k-val {
    font-family: ${({theme:s})=>s.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.32rem;
    font-weight: 700;
    letter-spacing: -0.03em;
    color: ${({theme:s})=>s.colors.textPrimary};
  }

  .k-sub {
    font-size: 0.7rem;
    color: ${({theme:s})=>s.colors.textMuted};
    line-height: 1.3;
  }
`,be=n.div`
  padding: 10px 14px;
  border-radius: ${({theme:s})=>s.radius.md};
  border: 1px solid ${({$tone:s})=>s==="warn"?"rgba(217,119,6,0.28)":"rgba(45,106,79,0.24)"};
  background: ${({$tone:s})=>s==="warn"?"rgba(217,119,6,0.08)":"rgba(45,106,79,0.07)"};
  color: ${({$tone:s})=>s==="warn"?"#92400E":"#166534"};
  font-size: 0.78rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  line-height: 1.4;
`,bs=n.div`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 16px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,de=n.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  overflow: hidden;
  display: flex;
  flex-direction: column;
`,_e=n.div`
  padding: 13px 16px;
  border-bottom: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  background: ${({theme:s})=>s.colors.bgSurfaceSubtle};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;

  h3 {
    margin: 0;
    font-size: 0.86rem;
    font-weight: 700;
    color: ${({theme:s})=>s.colors.textPrimary};
  }

  .sub {
    font-size: 0.72rem;
    color: ${({theme:s})=>s.colors.textMuted};
  }
`,Se=n.div`
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,_s=n.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  .bars {
    display: flex;
    align-items: flex-end;
    gap: 5px;
    height: 150px;
    padding: 8px 4px 2px;
    border-bottom: 1px solid ${({theme:s})=>s.colors.borderSubtle};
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
    font-family: ${({theme:s})=>s.fonts.mono};
    font-size: 0.64rem;
    color: ${({theme:s})=>s.colors.textMuted};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .legend {
    display: flex;
    align-items: center;
    gap: 14px;
    font-size: 0.71rem;
    color: ${({theme:s})=>s.colors.textSecondary};
  }

  .dot {
    display: inline-block;
    width: 8px;
    height: 8px;
    border-radius: 2px;
    margin-right: 5px;
  }
`,Me=n.div`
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
    color: ${({theme:s})=>s.colors.textPrimary};
  }

  .u-val {
    font-family: ${({theme:s})=>s.fonts.mono};
    font-weight: 700;
    color: ${({theme:s})=>s.colors.textPrimary};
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
    color: ${({theme:s})=>s.colors.textMuted};
    display: flex;
    justify-content: space-between;
    gap: 8px;
  }
`,Ge=n.div`
  overflow-x: auto;
`,He=n.table`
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
    color: ${({theme:s})=>s.colors.textMuted};
    border-bottom: 1px solid ${({theme:s})=>s.colors.borderSubtle};
    background: ${({theme:s})=>s.colors.bgSurfaceSubtle};
    white-space: nowrap;
  }

  tbody tr {
    border-bottom: 1px solid ${({theme:s})=>s.colors.borderSubtle};
    transition: background 120ms ease;

    &.clickable {
      cursor: pointer;
    }

    &:hover {
      background: ${({theme:s})=>s.colors.bgSurfaceHover};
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
    font-family: ${({theme:s})=>s.fonts.mono};
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
`,ce=n.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 0.67rem;
  font-weight: 700;
  background: ${({$bg:s})=>s||"rgba(100,116,139,0.12)"};
  color: ${({$fg:s})=>s||"#475569"};
  white-space: nowrap;
`,js=n.div`
  position: relative;
  min-width: 220px;

  .ico {
    position: absolute;
    left: 9px;
    top: 50%;
    transform: translateY(-50%);
    color: ${({theme:s})=>s.colors.textMuted};
    display: inline-flex;
  }

  input {
    width: 100%;
    height: 31px;
    padding: 0 10px 0 28px;
    border-radius: 6px;
    border: 1px solid ${({theme:s})=>s.colors.borderStrong};
    background: ${({theme:s})=>s.colors.bgSurface};
    color: ${({theme:s})=>s.colors.textPrimary};
    font-size: 0.76rem;
  }
`,fs={DESKTOP:"Desktop",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",LAPTOP:"Notebook",SERVER:"Servidor",PRINTER:"Impressora",SWITCH:"Switch",ROUTER:"Roteador",ACCESS_POINT:"Wi-Fi AP",UPS:"Nobreak",OTHER:"Rede"},ys={SENSOR_BATTERY:"Sensor bateria",CALIBRATED:"Calibrado",HARDWARE_MODEL:"Modelo hardware",OFFLINE:"Desligado"},vs={BALANCED:"Equilibrado",HIGH_PERFORMANCE:"Alto Desempenho",POWER_SAVER:"Economia",ULTIMATE:"Desempenho Máx.",UNKNOWN:"—"};function w(s,r=2){return Number(s||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:r,maximumFractionDigits:r})}function E(s,r=1){return Number(s||0).toLocaleString("pt-BR",{minimumFractionDigits:r,maximumFractionDigits:r})}function Y(s){const r=Number(s||0);return r>=1e3?`${E(r/1e3,2)} kW`:`${E(r,0)} W`}function Ns(s){let r=String(s??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(r)&&(r=`'${r}`),`"${r.replace(/"/g,'""')}"`}function Es(s){return s.asset_type==="MACHINE"?e.jsx(ts,{size:14}):s.device_type==="PRINTER"?e.jsx(Ce,{size:14}):s.device_type==="SWITCH"?e.jsx(cs,{size:14}):s.device_type==="ROUTER"||s.device_type==="ACCESS_POINT"?e.jsx(hs,{size:14}):s.device_type==="UPS"?e.jsx(Ee,{size:14}):e.jsx(Le,{size:14})}function Ss({token:s,units:r=[],currentUser:b,energySyncNonce:L=0,onOpenMachineInMap:N,onOpenEnergySettings:I,onOpenPowerSchedules:S}){var H,ne,ie,t,o,x,l;const[h,z]=d.useState("REAL"),[j,V]=d.useState(30),[F,k]=d.useState("ALL"),[P,p]=d.useState("ALL"),[M,K]=d.useState(""),[B,G]=d.useState("COST"),[g,X]=d.useState(null),[O,i]=d.useState(!0),[Z,se]=d.useState(""),le=(b==null?void 0:b.role)==="ADMIN_N2",ae=d.useCallback(async()=>{if(s){se("");try{const a=await ue.getEnergyOverview(s,{days:j,unitId:F!=="ALL"?Number(F):null,assetScope:P});X(a)}catch(a){se(a.message||"Falha ao carregar telemetria de energia.")}finally{i(!1)}}},[s,j,F,P]);d.useEffect(()=>{ae()},[ae,L]);const T=(g==null?void 0:g.real_consumption)||{},R=(g==null?void 0:g.installed_capacity)||{},v=(g==null?void 0:g.settings)||{},U=(g==null?void 0:g.by_unit)||[],$=(g==null?void 0:g.time_series)||[],A=d.useMemo(()=>{const a=[...U];return h==="INSTALLED"?a.sort((u,m)=>m.installed_month_brl-u.installed_month_brl||m.installed_watts-u.installed_watts):a.sort((u,m)=>m.period_cost_brl-u.period_cost_brl||m.live_watts-u.live_watts)},[U,h]),W=d.useMemo(()=>{const a=[...(g==null?void 0:g.top_consumers)||[]],u=M.trim().toLowerCase(),m=u?a.filter(f=>[f.name,f.subtitle,f.unit_name,f.sector_name,f.cpu_model,f.inferred_chassis].map(D=>String(D||"").toLowerCase()).join(" ").includes(u)):a;return h==="INSTALLED"?m.sort((f,D)=>B==="WATTS"?D.installed_watts-f.installed_watts:D.installed_month_brl-f.installed_month_brl||D.installed_watts-f.installed_watts):m.sort((f,D)=>B==="WATTS"?D.live_watts-f.live_watts||D.period_cost_brl-f.period_cost_brl:D.period_cost_brl-f.period_cost_brl||D.live_watts-f.live_watts)},[g,M,B,h]),te=()=>{if(!g)return;const a=h==="INSTALLED"?["Unidade","Bairro","Regime","PCs","Ativos Rede","Potencia Instalada (W)","kWh/Hora","R$/Hora","kWh/Dia","R$/Dia","kWh/Mes","R$/Mes"]:["Unidade","Bairro","Regime","Online/Total PCs","Potencia Agora (W)",`Consumo ${j}d (kWh)`,`Custo ${j}d (R$)`,"Fora Expediente (kWh)","Fora Expediente (R$)"],u=A.map(_=>{var Oe,ze,Be,Ue;return h==="INSTALLED"?[c(_.unit_name),c(_.neighborhood),_.is_24h?"24h":`${(Oe=_.schedule)==null?void 0:Oe.work_start_hour}h-${(ze=_.schedule)==null?void 0:ze.work_end_hour}h`,_.total_machines,_.total_network_devices,_.installed_watts,_.installed_hour_kwh,_.installed_hour_brl,_.installed_day_kwh,_.installed_day_brl,_.installed_month_kwh,_.installed_month_brl]:[c(_.unit_name),c(_.neighborhood),_.is_24h?"24h":`${(Be=_.schedule)==null?void 0:Be.work_start_hour}h-${(Ue=_.schedule)==null?void 0:Ue.work_end_hour}h`,`${_.online_machines}/${_.total_machines}`,_.live_watts,_.period_kwh,_.period_cost_brl,_.after_hours_kwh,_.after_hours_cost_brl]}),m="\uFEFF"+[a,...u].map(_=>_.map(Ns).join(";")).join(`\r
`),f=new Blob([m],{type:"text/csv;charset=utf-8;"}),D=URL.createObjectURL(f),J=document.createElement("a");J.href=D,J.download=`pulso-energia-${h.toLowerCase()}-${j}d.csv`,J.click(),URL.revokeObjectURL(D)},Q=Math.max(.01,...$.map(a=>Number(a.total_kwh||0))),re=Math.max(.01,...A.map(a=>h==="INSTALLED"?Number(a.installed_month_brl||0):Number(a.period_cost_brl||0)||Number(a.live_watts||0)));return e.jsxs(ms,{"data-energy-view":"true",children:[e.jsxs(xs,{children:[e.jsxs(us,{role:"tablist","aria-label":"Modo de cálculo de energia",children:[e.jsxs("button",{type:"button","data-energy-mode":"REAL",className:h==="REAL"?"active":"",onClick:()=>z("REAL"),children:[e.jsx(Le,{size:14})," Consumo real (ligados)"]}),e.jsxs("button",{type:"button","data-energy-mode":"INSTALLED",className:h==="INSTALLED"?"active":"",onClick:()=>z("INSTALLED"),children:[e.jsx(Ee,{size:14})," Projeção por frota (hora / dia / mês)"]})]}),e.jsxs(gs,{children:[h==="REAL"&&e.jsx(Fe,{children:[{d:1,label:"24h"},{d:7,label:"7 dias"},{d:30,label:"30 dias"}].map(a=>e.jsx("button",{type:"button",className:j===a.d?"active":"",onClick:()=>V(a.d),children:a.label},a.d))}),e.jsxs("select",{"aria-label":"Filtrar consumo por unidade",value:F,onChange:a=>k(a.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",r.length,")"]}),r.map(a=>e.jsx("option",{value:String(a.id),children:c(a.name)},a.id))]}),e.jsxs("select",{"aria-label":"Filtrar tipo de equipamento","data-energy-scope-select":"true",value:P,onChange:a=>p(a.target.value),children:[e.jsx("option",{value:"ALL",children:"PCs + Ativos de Rede"}),e.jsx("option",{value:"MACHINES",children:"Somente PCs (com agente)"}),e.jsx("option",{value:"NETWORK",children:"Somente Impressoras e Rede"})]}),e.jsxs(ge,{type:"button",onClick:te,disabled:!g,children:[e.jsx(De,{size:13})," CSV"]}),le&&I&&e.jsxs(ge,{type:"button",onClick:I,"data-energy-open-settings":"true",children:[e.jsx(ns,{size:13})," Tarifa (",w(v.effective_tariff_brl||1.125,3),"/kWh)"]}),le&&S&&e.jsxs(ge,{type:"button",onClick:S,"data-energy-open-shutdown":"true",children:[e.jsx(is,{size:13})," Desligamento auto"]}),e.jsx(ge,{type:"button",onClick:ae,title:"Atualizar dados de energia",children:e.jsx(Ie,{size:13})})]})]}),Z&&e.jsx(be,{$tone:"warn",children:e.jsx("span",{children:Z})}),O&&!g?e.jsx(de,{children:e.jsx(Se,{children:e.jsx("span",{style:{fontSize:"0.82rem",color:"#64748B"},children:"Calculando telemetria energética das unidades..."})})}):e.jsxs(e.Fragment,{children:[h==="REAL"?e.jsxs(We,{"data-energy-kpis":"REAL",children:[e.jsxs(ee,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Potência agora"]}),e.jsx("span",{className:"k-val",children:Y(T.live_watts)}),e.jsxs("span",{className:"k-sub",children:[T.online_assets_count||0," ativo(s) ligado(s) · PCs ",Y(T.live_machines_watts)," · Rede ",Y(T.live_network_watts)]})]}),e.jsxs(ee,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Consumo real (",j===1?"24h":`${j}d`,")"]}),e.jsxs("span",{className:"k-val",children:[E(T.period_kwh,2)," kWh"]}),e.jsxs("span",{className:"k-sub",children:["Projeção mensal: ~",E(T.projected_month_kwh,1)," kWh/mês"]})]}),e.jsxs(ee,{$dot:"#1F7A54",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo estimado (",j===1?"24h":`${j}d`,")"]}),e.jsx("span",{className:"k-val",children:w(T.period_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[v.city_name||"Ipojuca - PE"," · ",w(v.effective_tariff_brl||1.125,3),"/kWh"]})]}),e.jsxs(ee,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Fora do expediente"]}),e.jsx("span",{className:"k-val",children:w(T.after_hours_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[E(T.after_hours_kwh,2)," kWh (",E(T.after_hours_pct,1),"% do consumo)"]})]}),e.jsxs(ee,{$dot:"#475569",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," CO₂ & Eficiência"]}),e.jsxs("span",{className:"k-val",children:[E(T.co2_kg,2)," kg"]}),e.jsx("span",{className:"k-sub",children:T.high_performance_count>0?`${T.high_performance_count} PC(s) em Alto Desempenho`:"Planos de energia monitorados"})]})]}):e.jsxs(We,{"data-energy-kpis":"INSTALLED",children:[e.jsxs(ee,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Potência da frota"]}),e.jsx("span",{className:"k-val",children:Y(R.total_installed_watts)}),e.jsxs("span",{className:"k-sub",children:[R.total_assets||0," equipamento(s) (",R.machines_count||0," PCs · ",R.network_devices_count||0," rede)"]})]}),e.jsxs(ee,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por hora"]}),e.jsx("span",{className:"k-val",children:w((H=R.per_hour)==null?void 0:H.cost_brl,3)}),e.jsxs("span",{className:"k-sub",children:[E((ne=R.per_hour)==null?void 0:ne.kwh,3)," kWh/hora (todos em operação)"]})]}),e.jsxs(ee,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por dia"]}),e.jsx("span",{className:"k-val",children:w((ie=R.per_day)==null?void 0:ie.cost_brl)}),e.jsxs("span",{className:"k-sub",children:[E((t=R.per_day)==null?void 0:t.kwh,2)," kWh/dia (conforme expediente de cada unidade)"]})]}),e.jsxs(ee,{$dot:"#0F766E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por mês"]}),e.jsx("span",{className:"k-val",children:w((o=R.per_month)==null?void 0:o.cost_brl)}),e.jsxs("span",{className:"k-sub",children:[E((x=R.per_month)==null?void 0:x.kwh,1)," kWh/mês · ",v.utility_provider||"Neoenergia PE"]})]}),e.jsxs(ee,{$dot:"#475569",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Pegada mensal estimada"]}),e.jsxs("span",{className:"k-val",children:[E((l=R.per_month)==null?void 0:l.co2_kg,1)," kg"]}),e.jsx("span",{className:"k-sub",children:"CO₂ eq./mês (matriz elétrica Brasil · SIN)"})]})]}),h==="REAL"?T.after_hours_cost_brl>0?e.jsxs(be,{$tone:"warn",children:[e.jsxs("span",{children:[e.jsx(ls,{size:14,style:{verticalAlign:"middle",marginRight:6}}),e.jsx("strong",{children:"Oportunidade de economia:"})," desligando estações ociosas fora do expediente (",v.work_start_hour,"h–",v.work_end_hour,"h), a rede pode economizar aproximadamente"," ",e.jsxs("strong",{children:[w(T.estimated_monthly_savings_brl),"/mês"]})," (",E(T.after_hours_kwh*(j===30?1:30/j),1)," kWh/mês)."]}),e.jsx("span",{style:{fontSize:"0.71rem",opacity:.9},children:"Unidades 24h e switches/roteadores não entram como desperdício."})]}):e.jsx(be,{$tone:"ok",children:e.jsxs("span",{children:[e.jsx(ds,{size:14,style:{verticalAlign:"middle",marginRight:6}}),e.jsx("strong",{children:"Medição real ativa (amostragem minuto a minuto):"})," soma kWh apenas enquanto cada equipamento permanece ligado (`ONLINE`). Quer simular o orçamento total mesmo com equipamentos desligados? Alterne para"," ",e.jsx("strong",{children:"Projeção por frota (hora / dia / mês)"})," acima."]})}):e.jsx(be,{$tone:"ok",children:e.jsxs("span",{children:[e.jsx("strong",{children:"Modo Projeção por Frota Cadastrada:"})," calcula o consumo por ",e.jsx("strong",{children:"hora, dia e mês"})," considerando todos os equipamentos cadastrados em cada unidade — ",e.jsx("strong",{children:"mesmo que estejam desligados agora"})," (PCs/impressoras pelo expediente da unidade; switches, roteadores e APs em regime 24h)."]})}),e.jsxs(bs,{children:[e.jsxs(de,{children:[e.jsx(_e,{children:e.jsxs("div",{children:[e.jsx("h3",{children:h==="REAL"?`Curva de consumo real (${j===1?"últimas 24h":`últimos ${j} dias`})`:"Custo mensal projetado por unidade (R$/mês)"}),e.jsx("span",{className:"sub",children:h==="REAL"?"Separação automática entre expediente e consumo fora do horário":"Baseado na quantidade e perfil de hardware cadastrado em cada unidade"})]})}),e.jsx(Se,{children:h==="REAL"?$.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B",padding:"18px 0"},children:"Aguardando as primeiras amostras horárias das máquinas online. O acumulador registra o consumo a cada 60 segundos automaticamente."}):e.jsxs(_s,{children:[e.jsx("div",{className:"bars",children:$.slice(-24).map(a=>{const u=Math.max(4,Math.round(a.total_kwh/Q*100)),m=a.total_kwh>0?a.after_hours_kwh/a.total_kwh*u:0,f=Math.max(0,u-m);return e.jsxs("div",{className:"col",title:`${a.label}: ${E(a.total_kwh,3)} kWh (${w(a.cost_brl)}) · Expediente: ${E(a.work_kwh,3)} kWh · Fora: ${E(a.after_hours_kwh,3)} kWh`,children:[m>.5&&e.jsx("div",{className:"seg-after",style:{height:`${m}%`}}),f>.5&&e.jsx("div",{className:"seg-work",style:{height:`${f}%`}})]},a.key)})}),e.jsx("div",{className:"labels",children:$.slice(-24).map((a,u,m)=>e.jsx("span",{className:"lbl",children:m.length<=12||u%2===0?a.label:""},a.key))}),e.jsxs("div",{className:"legend",children:[e.jsxs("span",{children:[e.jsx("span",{className:"dot",style:{background:"#2D6A4F"}}),"Horário de expediente"]}),e.jsxs("span",{children:[e.jsx("span",{className:"dot",style:{background:"#D97706"}}),"Fora do expediente"]})]})]}):A.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma unidade cadastrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:A.slice(0,8).map(a=>{const u=Math.max(4,Math.round(a.installed_month_brl/re*100));return e.jsxs(Me,{children:[e.jsxs("div",{className:"top",children:[e.jsxs("span",{className:"u-name",children:[c(a.unit_name),a.is_24h?" (24h)":""]}),e.jsxs("span",{className:"u-val",children:[w(a.installed_month_brl),"/mês"]})]}),e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill-work",style:{width:`${u}%`}})}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[a.total_machines," PC(s) · ",a.total_network_devices," rede · ",Y(a.installed_watts)]}),e.jsxs("span",{children:[w(a.installed_hour_brl,3),"/h · ",w(a.installed_day_brl),"/dia"]})]})]},a.unit_id)})})})]}),e.jsxs(de,{children:[e.jsx(_e,{children:e.jsxs("div",{children:[e.jsx("h3",{children:h==="REAL"?"Unidades que mais consomem (real)":"Distribuição por unidade (hora / dia / mês)"}),e.jsxs("span",{className:"sub",children:["Tarifa base: ",w(v.effective_tariff_brl||1.125,3),"/kWh (",v.city_name||"Ipojuca - PE",")"]})]})}),e.jsx(Se,{children:A.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma unidade encontrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:A.slice(0,7).map(a=>{const u=h==="INSTALLED"?a.installed_month_brl:a.period_cost_brl>0?a.period_cost_brl:a.live_watts,m=Math.max(3,Math.round(u/re*100)),f=h==="REAL"&&a.period_kwh>0?a.after_hours_kwh/a.period_kwh:0,D=Math.max(0,m*(1-f)),J=Math.max(0,m*f),_=h==="INSTALLED"?a.top_installed_consumer:a.top_consumer;return e.jsxs(Me,{children:[e.jsxs("div",{className:"top",children:[e.jsxs("span",{className:"u-name",children:[c(a.unit_name),a.is_24h&&e.jsx(ce,{$bg:"rgba(29,78,216,0.1)",$fg:"#1D4ED8",style:{marginLeft:6},children:"24h"})]}),e.jsx("span",{className:"u-val",children:h==="INSTALLED"?`${E(a.installed_month_kwh,1)} kWh/mês`:a.period_cost_brl>0?`${w(a.period_cost_brl)} (${E(a.period_kwh,2)} kWh)`:`${Y(a.live_watts)} agora`})]}),e.jsxs("div",{className:"track",children:[e.jsx("div",{className:"fill-work",style:{width:`${D}%`}}),J>.5&&e.jsx("div",{className:"fill-after",style:{width:`${J}%`}})]}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[c(a.neighborhood)," ·"," ",h==="INSTALLED"?`${a.total_machines} PC(s) + ${a.total_network_devices} rede`:`${a.online_machines}/${a.total_machines} PCs ligados · ${Y(a.live_watts)}`]}),e.jsx("span",{children:_?`Maior: ${_.name}`:"Sem equipamentos"})]})]},a.unit_id)})})})]})]}),e.jsxs(de,{"data-energy-units-table":"true",children:[e.jsx(_e,{children:e.jsxs("div",{children:[e.jsx("h3",{children:"Detalhamento energético por unidade"}),e.jsx("span",{className:"sub",children:h==="INSTALLED"?"Projeção de custo por hora, dia e mês com todos os equipamentos cadastrados na unidade":`Medição real acumulada nos últimos ${j===1?"24h":`${j} dias`} + potência atual ligada`})]})}),e.jsx(Ge,{children:e.jsxs(He,{children:[e.jsx("thead",{children:h==="INSTALLED"?e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade / Bairro"}),e.jsx("th",{children:"Frota cadastrada"}),e.jsx("th",{children:"Regime"}),e.jsx("th",{className:"num",children:"Potência instalada"}),e.jsx("th",{className:"num",children:"Por hora"}),e.jsx("th",{className:"num",children:"Por dia"}),e.jsx("th",{className:"num",children:"Por mês"}),e.jsx("th",{children:"Maior consumidor"})]}):e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade / Bairro"}),e.jsx("th",{children:"Ligados agora"}),e.jsx("th",{className:"num",children:"Potência agora"}),e.jsxs("th",{className:"num",children:["Consumo (",j===1?"24h":`${j}d`,")"]}),e.jsxs("th",{className:"num",children:["Custo (",j===1?"24h":`${j}d`,")"]}),e.jsx("th",{className:"num",children:"Fora expediente"}),e.jsx("th",{children:"Maior consumidor"})]})}),e.jsx("tbody",{children:A.map(a=>{var m,f,D;const u=h==="INSTALLED"?a.top_installed_consumer:a.top_consumer;return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:c(a.unit_name)}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:c(a.neighborhood)})]}),h==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsxs("td",{children:[e.jsx("strong",{children:a.total_machines})," PC(s) · ",e.jsx("strong",{children:a.total_network_devices})," rede"]}),e.jsx("td",{children:e.jsx(ce,{$bg:a.is_24h?"rgba(29,78,216,0.1)":"rgba(45,106,79,0.1)",$fg:a.is_24h?"#1D4ED8":"#166534",children:a.is_24h?"24h · 30d/mês":`${(m=a.schedule)==null?void 0:m.work_start_hour}h–${(f=a.schedule)==null?void 0:f.work_end_hour}h (${(D=a.schedule)==null?void 0:D.days_per_month}d/mês)`})}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:Y(a.installed_watts)})}),e.jsxs("td",{className:"num",children:[e.jsx("div",{children:w(a.installed_hour_brl,3)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[E(a.installed_hour_kwh,3)," kWh"]})]}),e.jsxs("td",{className:"num",children:[e.jsx("div",{children:w(a.installed_day_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[E(a.installed_day_kwh,2)," kWh"]})]}),e.jsxs("td",{className:"num",children:[e.jsx("strong",{style:{color:"#166534"},children:w(a.installed_month_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[E(a.installed_month_kwh,1)," kWh"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("td",{children:[e.jsx("strong",{children:a.online_machines}),"/",a.total_machines," PCs ·"," ",e.jsx("strong",{children:a.online_network_devices}),"/",a.total_network_devices," rede"]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:Y(a.live_watts)})}),e.jsxs("td",{className:"num",children:[E(a.period_kwh,2)," kWh"]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:w(a.period_cost_brl)})}),e.jsxs("td",{className:"num",children:[e.jsx("span",{style:{color:a.after_hours_cost_brl>0?"#B45309":"#64748B",fontWeight:600},children:w(a.after_hours_cost_brl)}),a.after_hours_pct>0&&e.jsxs("div",{style:{fontSize:"0.67rem",color:"#B45309"},children:[E(a.after_hours_pct,1),"%"]})]})]}),e.jsx("td",{children:u?e.jsxs("span",{style:{fontSize:"0.74rem",fontWeight:600},children:[u.name," ",e.jsxs("span",{style:{fontFamily:"monospace",color:"#64748B",fontWeight:500},children:["(",Y(h==="INSTALLED"?u.installed_watts:u.live_watts),")"]})]}):e.jsx("span",{style:{color:"#94A3B8"},children:"—"})})]},a.unit_id)})})]})})]}),e.jsxs(de,{"data-energy-consumers-table":"true",children:[e.jsxs(_e,{children:[e.jsxs("div",{children:[e.jsxs("h3",{children:["Equipamentos que mais consomem energia (",W.length,")"]}),e.jsx("span",{className:"sub",children:"Identifique quais computadores, impressoras ou switches mais puxam potência e pesam na fatura"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[e.jsxs(js,{children:[e.jsx("span",{className:"ico",children:e.jsx(Re,{size:13})}),e.jsx("input",{type:"text",placeholder:"Buscar máquina, CPU, unidade ou ativo...",value:M,onChange:a=>K(a.target.value)})]}),e.jsxs(Fe,{children:[e.jsx("button",{type:"button",className:B==="COST"?"active":"",onClick:()=>G("COST"),children:"Maior custo"}),e.jsx("button",{type:"button",className:B==="WATTS"?"active":"",onClick:()=>G("WATTS"),children:"Maior potência (W)"})]})]})]}),e.jsx(Ge,{children:W.length===0?e.jsx("div",{style:{padding:28,textAlign:"center",fontSize:"0.8rem",color:"#64748B"},children:"Nenhum equipamento encontrado para os filtros aplicados."}):e.jsxs(He,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Equipamento / Hardware"}),e.jsx("th",{children:"Unidade & Setor"}),e.jsx("th",{children:"Perfil & Origem"}),e.jsx("th",{className:"num",children:h==="INSTALLED"?"Potência típica":"Potência agora"}),h==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsx("th",{className:"num",children:"Por hora"}),e.jsx("th",{className:"num",children:"Por dia"}),e.jsx("th",{className:"num",children:"Por mês"})]}):e.jsxs(e.Fragment,{children:[e.jsxs("th",{className:"num",children:["Consumo (",j===1?"24h":`${j}d`,")"]}),e.jsxs("th",{className:"num",children:["Custo (",j===1?"24h":`${j}d`,")"]}),e.jsx("th",{className:"num",children:"Fora expediente"})]})]})}),e.jsx("tbody",{children:W.slice(0,40).map(a=>{const u=a.asset_type==="MACHINE"&&N,m=a.power_plan==="HIGH_PERFORMANCE"||a.power_plan==="ULTIMATE";return e.jsxs("tr",{className:u?"clickable":"",onClick:()=>{u&&N(a.asset_id)},children:[e.jsx("td",{children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:9},children:[e.jsx("span",{style:{width:28,height:28,borderRadius:7,background:a.is_online?"rgba(45,106,79,0.1)":"rgba(100,116,139,0.1)",color:a.is_online?"#2D6A4F":"#64748B",display:"inline-flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:Es(a)}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontWeight:700,display:"flex",alignItems:"center",gap:6},children:[e.jsx("span",{children:a.name}),e.jsx(ce,{$bg:a.is_online?"rgba(31,122,84,0.11)":"rgba(100,116,139,0.12)",$fg:a.is_online?"#166534":"#475569",children:a.is_online?"Ligado":"Desligado"})]}),e.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[a.subtitle||"—",a.cpu_tdp_watts?` · TDP ${a.cpu_tdp_watts}W`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:c(a.unit_name)}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B",display:"flex",alignItems:"center",gap:3},children:a.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(ss,{size:10})," ",c(a.sector_name)]}):"—"})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",gap:5,flexWrap:"wrap"},children:[e.jsx(ce,{$bg:"rgba(30,36,32,0.06)",$fg:"#334155",children:fs[a.inferred_chassis]||a.inferred_chassis}),m&&e.jsx(ce,{$bg:"rgba(217,119,6,0.14)",$fg:"#92400E",title:"Plano Windows em Alto Desempenho consome mais em ociosidade",children:vs[a.power_plan]})]}),e.jsx("div",{style:{fontSize:"0.68rem",color:"#64748B",marginTop:2},children:ys[a.estimation_source]||a.estimation_source})]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:Y(h==="INSTALLED"?a.installed_watts:a.live_watts)})}),h==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsx("td",{className:"num",children:w(a.installed_hour_brl,3)}),e.jsx("td",{className:"num",children:w(a.installed_day_brl)}),e.jsxs("td",{className:"num",children:[e.jsx("strong",{style:{color:"#166534"},children:w(a.installed_month_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[E(a.installed_month_kwh,1)," kWh"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("td",{className:"num",children:[e.jsxs("div",{children:[E(a.period_kwh,2)," kWh"]}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[E(a.online_hours,1),"h ligado"]})]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:w(a.period_cost_brl)})}),e.jsx("td",{className:"num",children:e.jsx("span",{style:{color:a.after_hours_cost_brl>0?"#B45309":"#64748B",fontWeight:600},children:w(a.after_hours_cost_brl)})})]})]},`${a.asset_type}-${a.asset_id}`)})})]})})]})]})]})}const ks=n.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,$s=n.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;

  @media (max-width: 639px) {
    padding: 12px;
  }
`,ws=n.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,As=n.div`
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
    color: ${({theme:s})=>s.colors.textSecondary};
  }

  select,
  input[type='date'] {
    height: 34px;
    border-radius: 6px;
    border: 1px solid ${({theme:s})=>s.colors.borderStrong};
    background: ${({theme:s})=>s.colors.bgSurface};
    color: ${({theme:s})=>s.colors.textPrimary};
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
`,Ts=n.div`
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
`,Rs=n.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 14px;
  border-radius: 6px;
  border: 1px solid ${({theme:s})=>s.colors.brandPrimary};
  background: ${({theme:s})=>s.colors.brandPrimary};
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
`,Ye=n.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 13px;
  border-radius: 6px;
  border: 1px solid ${({theme:s})=>s.colors.borderStrong};
  background: ${({theme:s})=>s.colors.bgSurface};
  color: ${({theme:s})=>s.colors.textPrimary};
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({theme:s})=>s.colors.bgSurfaceHover};
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`,Cs=n.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  padding-top: 10px;
  border-top: 1px solid ${({theme:s})=>s.colors.borderSubtle};

  .sec-title {
    font-size: 0.72rem;
    font-weight: 700;
    color: ${({theme:s})=>s.colors.textSecondary};
    margin-right: 4px;
  }
`,Ls=n.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:s,theme:r})=>s?r.colors.brandPrimary:r.colors.borderStrong};
  background: ${({$active:s})=>s?"rgba(45, 106, 79, 0.11)":"transparent"};
  color: ${({$active:s,theme:r})=>s?r.colors.brandPrimary:r.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({$active:s})=>s?700:500};
  cursor: pointer;
`,Ds=n.div`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-left: 4px solid ${({theme:s})=>s.colors.brandPrimary};
  border-radius: ${({theme:s})=>s.radius.lg};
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
    color: ${({theme:s})=>s.colors.textSecondary};
  }

  .meta-right {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 2px;
    font-size: 0.74rem;
    color: ${({theme:s})=>s.colors.textSecondary};

    strong {
      color: ${({theme:s})=>s.colors.textPrimary};
    }
  }
`,Is=n.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,je=n.div`
  padding: 14px 16px;
  border-right: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 4px;

  &:last-child {
    border-right: none;
  }

  @media (max-width: 900px) {
    border-bottom: 1px solid ${({theme:s})=>s.colors.borderSubtle};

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
    color: ${({theme:s})=>s.colors.textSecondary};
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .k-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({$dot:s})=>s||"#2D6A4F"};
  }

  .k-val {
    font-family: ${({theme:s})=>s.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.42rem;
    font-weight: 700;
    line-height: 1.1;
  }

  .k-sub {
    font-size: 0.72rem;
    color: ${({theme:s})=>s.colors.textMuted};
  }
`,he=n.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  overflow: hidden;
`,fe=n.div`
  padding: 13px 18px;
  border-bottom: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  background: ${({theme:s})=>s.colors.bgSurfaceSubtle};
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
`,pe=n.div`
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,qe=n.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
  gap: 10px;
`,oe=n.div`
  padding: 11px 13px;
  border-radius: 8px;
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  background: ${({theme:s})=>s.colors.bgSurfaceSubtle};
  display: flex;
  flex-direction: column;
  gap: 3px;

  span.ms-lbl {
    font-size: 0.71rem;
    font-weight: 600;
    color: ${({theme:s})=>s.colors.textSecondary};
  }

  strong.ms-val {
    font-family: ${({theme:s})=>s.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.05rem;
    font-weight: 700;
    color: ${({theme:s})=>s.colors.textPrimary};
  }

  span.ms-hint {
    font-size: 0.69rem;
    color: ${({theme:s})=>s.colors.textMuted};
  }
`,Ps=n.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`,me=n.div`
  width: 100%;
  overflow-x: auto;
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: 8px;
`,xe=n.table`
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
    color: ${({theme:s})=>s.colors.textSecondary};
    background: ${({theme:s})=>s.colors.bgSurfaceSubtle};
    border-bottom: 1px solid ${({theme:s})=>s.colors.borderSubtle};
    white-space: nowrap;
  }

  tbody td {
    padding: 8px 11px;
    border-bottom: 1px solid ${({theme:s})=>s.colors.borderSubtle};
    vertical-align: middle;
  }

  tbody tr:last-child td {
    border-bottom: none;
  }

  .num {
    font-family: ${({theme:s})=>s.fonts.mono};
    font-variant-numeric: tabular-nums;
    text-align: right;
    white-space: nowrap;
  }
`,Os=n.span`
  display: inline-block;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 700;
  margin: 0 4px 3px 0;
  background: ${({$tone:s})=>s==="crit"?"rgba(200, 30, 30, 0.11)":"rgba(217, 119, 6, 0.13)"};
  color: ${({$tone:s})=>s==="crit"?"#991B1B":"#92400E"};
`,zs=n.div`
  padding: 9px 13px;
  border-radius: 7px;
  font-size: 0.77rem;
  font-weight: 600;
  background: ${({$err:s})=>s?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.10)"};
  color: ${({$err:s})=>s?"#991B1B":"#166534"};
  border: 1px solid ${({$err:s})=>s?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,Bs=[{key:"SLA",label:"1. SLA & Disponibilidade"},{key:"ENERGY",label:"2. Consumo de Energia"},{key:"PRINTING",label:"3. Auditoria de Impressões (LGPD)"},{key:"INVENTORY",label:"4. Inventário Crítico & Produtividade TI"}];function C(s,r=2){return Number(s||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:r,maximumFractionDigits:r})}function q(s,r=1){return Number(s||0).toLocaleString("pt-BR",{minimumFractionDigits:r,maximumFractionDigits:r})}function Ne(s){if(!s)return"—";const r=new Date(s);return Number.isNaN(r.getTime())?String(s):r.toLocaleDateString("pt-BR",{timeZone:"America/Recife"})}function rs(s){if(!s)return"—";const r=new Date(s);return Number.isNaN(r.getTime())?String(s):r.toLocaleString("pt-BR",{timeZone:"America/Recife"})}function y(s){return String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const Us={PRINTER:"Impressora",SWITCH:"Switch",ROUTER:"Roteador",ACCESS_POINT:"Access Point",UPS:"Nobreak",OTHER:"Rede"};function os(s){return s.asset_type==="MACHINE"?Pe(s.inferred_chassis||s.chassis_type||"DESKTOP"):Us[String(s.device_type||"").toUpperCase()]||"Rede"}function Fs(s,r){var G,g,X,O;const b=new Set(r),L=s.sla||{},N=s.energy||{},I=s.printing||{},S=s.inventory_support||{},h=S.chassis_breakdown||{},j=(s.by_unit_consolidated||[]).map(i=>`<tr>
        <td><strong>${y(c(i.unit_name))}</strong></td>
        <td>${y(c(i.neighborhood))}</td>
        <td class="num">${i.online_machines}/${i.total_machines}</td>
        <td class="num">${i.desktops_count||0}D · ${i.laptops_count||0}NB${i.other_chassis_count?` · ${i.other_chassis_count}O`:""}</td>
        <td class="num">${i.online_network_devices}/${i.total_network_devices}</td>
        <td class="num">${q(i.availability_pct,1)}%</td>
        <td class="num">${y(C(i.energy_real_brl))}</td>
        <td class="num">${y(C(i.energy_installed_month_brl))}</td>
        <td class="num">${Number(i.printed_pages||0).toLocaleString("pt-BR")}</td>
        <td class="num">${i.open_alerts}</td>
      </tr>`).join(""),V=b.has("SLA")?`<section class="block">
        <h2>1. SLA, Disponibilidade e Consolidado por Unidade</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Disponibilidade Geral</span><strong>${q(L.overall_availability_pct,1)}%</strong></div>
          <div class="kpi"><span>Frota (Desktop × Notebook)</span><strong>${h.desktops||0} Desk · ${h.laptops||0} Note</strong></div>
          <div class="kpi"><span>Ativos de Rede Online</span><strong>${L.online_network_devices||0} / ${L.total_network_devices||0}</strong></div>
          <div class="kpi"><span>Alertas Abertos / Inativos &gt;24h</span><strong>${L.open_alerts||0} / ${L.inactive_24h_count||0}</strong></div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Unidade</th><th>Bairro</th><th class="num">PCs</th><th class="num">Desk/Note</th><th class="num">Rede</th><th class="num">Disp.</th>
              <th class="num">Energia Real</th><th class="num">Frota / Mês</th><th class="num">Páginas</th><th class="num">Alertas</th>
            </tr>
          </thead>
          <tbody>${j||'<tr><td colspan="10">Sem unidades no filtro.</td></tr>'}</tbody>
        </table>
      </section>`:"",F=(N.top_consumers||[]).slice(0,12).map(i=>`<tr>
        <td><strong>${y(c(i.name))}</strong></td>
        <td>${y(c(i.unit_name))}</td>
        <td>${y(os(i))}</td>
        <td class="num">${Math.round(Number(i.live_watts||0))} W</td>
        <td class="num">${q(i.period_kwh,2)} kWh</td>
        <td class="num">${y(C(i.period_cost_brl))}</td>
      </tr>`).join(""),k=b.has("ENERGY")?`<section class="block">
        <h2>2. Consumo de Energia Elétrica (${y(N.city_name||"Ipojuca - PE")} · ${y(N.utility_provider||"Neoenergia Pernambuco")})</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Consumo Real (Ligados)</span><strong>${q(N.real_kwh,2)} kWh (${y(C(N.real_cost_brl))})</strong></div>
          <div class="kpi"><span>Fora do Expediente</span><strong>${y(C(N.after_hours_cost_brl))}</strong></div>
          <div class="kpi"><span>Frota Instalada (Dia / Mês)</span><strong>${y(C(N.installed_day_brl))} / ${y(C(N.installed_month_brl))}</strong></div>
          <div class="kpi"><span>Tarifa Efetiva / CO₂</span><strong>${y(C(N.effective_tariff_brl,3))}/kWh · ${q(N.co2_kg,2)} kg</strong></div>
        </div>
        <table>
          <thead><tr><th>Equipamento</th><th>Unidade</th><th>Tipo</th><th class="num">Potência</th><th class="num">kWh Período</th><th class="num">Custo Real</th></tr></thead>
          <tbody>${F||'<tr><td colspan="6">Sem registros energéticos no período.</td></tr>'}</tbody>
        </table>
      </section>`:"",P=(I.by_printer||[]).slice(0,15).map(i=>`<tr>
        <td><strong>${y(c(i.name))}</strong></td>
        <td>${y(c(i.unit_name))}</td>
        <td>${y(i.address)}</td>
        <td class="num">${i.min_toner_pct!==null&&i.min_toner_pct!==void 0?`${i.min_toner_pct}%`:"—"}</td>
        <td class="num">${i.jobs_count}</td>
        <td class="num"><strong>${Number(i.pages_total||0).toLocaleString("pt-BR")}</strong></td>
      </tr>`).join(""),p=(I.by_user||[]).slice(0,15).map(i=>`<tr>
        <td><strong>${y(i.user_name)}</strong></td>
        <td>${y((i.machines||[]).join(", ")||"—")}</td>
        <td class="num">${i.jobs_count}</td>
        <td class="num"><strong>${Number(i.pages_total||0).toLocaleString("pt-BR")}</strong></td>
      </tr>`).join(""),M=b.has("PRINTING")?`<section class="block">
        <h2>3. Auditoria de Impressões (LGPD — Sem Coleta de Nomes de Documentos)</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Total de Páginas</span><strong>${Number(I.total_pages||0).toLocaleString("pt-BR")}</strong></div>
          <div class="kpi"><span>Trabalhos Impressos</span><strong>${Number(I.total_jobs||0).toLocaleString("pt-BR")}</strong></div>
          <div class="kpi"><span>Usuários Auditados</span><strong>${I.unique_users||0}</strong></div>
          <div class="kpi"><span>Falhas de Impressão</span><strong>${I.total_errors||0}</strong></div>
        </div>
        <h3>Por Impressora</h3>
        <table>
          <thead><tr><th>Impressora</th><th>Unidade</th><th>Endereço</th><th class="num">Toner Mín.</th><th class="num">Trabalhos</th><th class="num">Páginas</th></tr></thead>
          <tbody>${P||'<tr><td colspan="6">Sem impressões auditadas no período.</td></tr>'}</tbody>
        </table>
        <h3>Por Usuário</h3>
        <table>
          <thead><tr><th>Usuário</th><th>Estações</th><th class="num">Trabalhos</th><th class="num">Páginas</th></tr></thead>
          <tbody>${p||'<tr><td colspan="4">Sem impressões por usuário no período.</td></tr>'}</tbody>
        </table>
      </section>`:"",K=(S.critical_machines||[]).slice(0,20).map(i=>`<tr>
        <td><strong>${y(i.hostname)}</strong></td>
        <td>${y(i.chassis_label||Pe(i.chassis_type))}</td>
        <td>${y(c(i.unit_name))}</td>
        <td class="num">${i.ram_gb} GB</td>
        <td class="num">${i.disk_usage_pct}%</td>
        <td>${y((i.hardware_flags||[]).join(" · "))}</td>
      </tr>`).join(""),B=b.has("INVENTORY")?`<section class="block">
        <h2>4. Inventário Crítico &amp; Produtividade da Equipe de TI</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Composição da Frota</span><strong>${h.desktops||0} Desktops · ${h.laptops||0} Notebooks</strong></div>
          <div class="kpi"><span>Acessos Remotos / Tarefas / Chat</span><strong>${S.remote_sessions_count||0} / ${S.remote_tasks_count||0} / ${S.chat_messages_count||0}</strong></div>
          <div class="kpi"><span>Desligamentos Auto / Adiamentos</span><strong>${S.auto_shutdowns_count||0} / ${S.user_defers_count||0}</strong></div>
          <div class="kpi"><span>Estações com Alerta Hardware</span><strong>${S.critical_hardware_count||0}</strong></div>
        </div>
        <table>
          <thead><tr><th>Estação</th><th>Tipo</th><th>Unidade</th><th class="num">RAM</th><th class="num">Disco</th><th>Pontos de Atenção</th></tr></thead>
          <tbody>${K||'<tr><td colspan="6">Nenhuma estação com hardware crítico detectado.</td></tr>'}</tbody>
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
      <div class="sub">Prefeitura do Ipojuca · Secretaria Municipal de Saúde · Escopo: <strong>${y(c((G=s.filters)==null?void 0:G.scope_label))}</strong></div>
    </div>
    <div class="meta">
      <div><strong>Período:</strong> ${y((g=s.period)==null?void 0:g.label)} (${y(Ne((X=s.period)==null?void 0:X.start_iso))} a ${y(Ne((O=s.period)==null?void 0:O.end_iso))})</div>
      <div><strong>Emitido em:</strong> ${y(rs(s.generated_at))}</div>
      <div><strong>Responsável:</strong> ${y(s.generated_by)}</div>
    </div>
  </header>
  ${V}
  ${k}
  ${M}
  ${B}
  <footer>
    <span>Documento institucional gerado pelo Pulso RMM · Conformidade LGPD (sem coleta de conteúdo/títulos de documentos).</span>
    <span>Prefeitura do Ipojuca - PE</span>
  </footer>
</body>
</html>`}function Ws({token:s,units:r=[]}){var te,Q,re,H,ne,ie;const[b,L]=d.useState("30D"),[N,I]=d.useState(""),[S,h]=d.useState(""),[z,j]=d.useState("ALL"),[V,F]=d.useState("ALL"),[k,P]=d.useState(["SLA","ENERGY","PRINTING","INVENTORY"]),[p,M]=d.useState(null),[K,B]=d.useState(!0),[G,g]=d.useState(!1),[X,O]=d.useState(null),i=d.useMemo(()=>{const t=new Set;for(const o of r)o.neighborhood&&t.add(c(o.neighborhood));return[...t].sort((o,x)=>o.localeCompare(x,"pt-BR"))},[r]),Z=d.useMemo(()=>z==="ALL"?r:r.filter(t=>c(t.neighborhood||"").toLowerCase()===z.toLowerCase()),[r,z]),se=d.useCallback(async()=>{if(s){B(!0),O(null);try{const t=await ue.getExecutiveReport(s,{preset:b,startDate:b==="CUSTOM"?N:null,endDate:b==="CUSTOM"?S:null,unitId:V,neighborhood:z});M(t)}catch(t){O({err:!0,text:t.message||"Falha ao consolidar relatório executivo."})}finally{B(!1)}}},[s,b,N,S,V,z]);d.useEffect(()=>{b==="CUSTOM"&&(!N||!S)||se()},[se,b,N,S]);function le(t){P(o=>o.includes(t)?o.length===1?o:o.filter(x=>x!==t):[...o,t])}async function ae(){if(!(!s||G)){g(!0),O(null);try{const{blob:t,filename:o}=await ue.downloadExecutiveReportXlsx(s,{preset:b,startDate:b==="CUSTOM"?N:null,endDate:b==="CUSTOM"?S:null,unitId:V,neighborhood:z,sections:k}),x=window.URL.createObjectURL(t),l=document.createElement("a");l.href=x,l.download=o,document.body.appendChild(l),l.click(),l.remove(),setTimeout(()=>window.URL.revokeObjectURL(x),5e3),O({err:!1,text:`Planilha Excel (${o}) gerada e registrada na trilha de auditoria.`})}catch(t){O({err:!0,text:t.message||"Falha ao exportar Excel (.xlsx)."})}finally{g(!1)}}}async function T(){var x,l;if(!p)return;O(null);try{await ue.auditExecutiveReportExport(s,{format:"PDF",preset:((x=p.period)==null?void 0:x.preset)||b,scope:((l=p.filters)==null?void 0:l.scope_label)||"Rede completa",sections:k})}catch{}const t=Fs(p,k),o=window.open("","_blank","width=960,height=760");if(!o){O({err:!0,text:"Permita pop-ups no navegador para abrir a visualização de impressão PDF A4."});return}o.document.open(),o.document.write(t),o.document.close(),o.focus(),setTimeout(()=>{try{o.print()}catch{}},350),O({err:!1,text:"Relatório A4 institucional pronto para salvar em PDF (registrado em auditoria)."})}const R=(p==null?void 0:p.sla)||{},v=(p==null?void 0:p.energy)||{},U=(p==null?void 0:p.printing)||{},$=(p==null?void 0:p.inventory_support)||{},A=$.chassis_breakdown||{},W=(p==null?void 0:p.by_unit_consolidated)||[];return e.jsxs(ks,{"data-executive-reports":"true",children:[e.jsxs($s,{children:[e.jsxs(ws,{children:[e.jsxs(As,{children:[e.jsxs("label",{children:["Período",e.jsxs("select",{"data-report-filter":"preset",value:b,onChange:t=>L(t.target.value),children:[e.jsx("option",{value:"TODAY",children:"Últimas 24 horas"}),e.jsx("option",{value:"7D",children:"Últimos 7 dias"}),e.jsx("option",{value:"30D",children:"Últimos 30 dias"}),e.jsx("option",{value:"CURRENT_MONTH",children:"Mês atual"}),e.jsx("option",{value:"PREVIOUS_MONTH",children:"Mês anterior"}),e.jsx("option",{value:"CUSTOM",children:"Personalizado"})]})]}),b==="CUSTOM"&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Data inicial",e.jsx("input",{type:"date",value:N,onChange:t=>I(t.target.value)})]}),e.jsxs("label",{children:["Data final",e.jsx("input",{type:"date",value:S,onChange:t=>h(t.target.value)})]})]}),e.jsxs("label",{children:["Bairro / Distrito",e.jsxs("select",{"data-report-filter":"neighborhood",value:z,onChange:t=>{j(t.target.value),F("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todos os bairros"}),i.map(t=>e.jsx("option",{value:t,children:t},t))]})]}),e.jsxs("label",{children:["Unidade de saúde",e.jsxs("select",{"data-report-filter":"unit",value:V,onChange:t=>F(t.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",Z.length,")"]}),Z.map(t=>e.jsx("option",{value:t.id,children:c(t.name)},t.id))]})]})]}),e.jsxs(Ts,{children:[e.jsx(Ye,{type:"button",onClick:se,disabled:K,title:"Recarregar relatório",children:e.jsx(Ie,{size:14})}),e.jsxs(Ye,{type:"button","data-report-export":"PDF",disabled:!p||K,onClick:T,children:[e.jsx(Ce,{size:14}),e.jsx("span",{children:"Exportar PDF (A4)"})]}),e.jsxs(Rs,{type:"button","data-report-export":"XLSX",disabled:!p||K||G,onClick:ae,children:[e.jsx(De,{size:14}),e.jsx("span",{children:G?"Gerando Excel...":"Exportar Excel (.xlsx)"})]})]})]}),e.jsxs(Cs,{children:[e.jsx("span",{className:"sec-title",children:"Seções incluídas no relatório:"}),Bs.map(t=>{const o=k.includes(t.key);return e.jsxs(Ls,{type:"button","data-report-section":t.key,$active:o,onClick:()=>le(t.key),children:[e.jsx("span",{children:o?"✓":"+"}),e.jsx("span",{children:t.label})]},t.key)})]})]}),X&&e.jsx(zs,{$err:X.err,children:X.text}),K&&!p?e.jsx(he,{children:e.jsx(pe,{children:e.jsx("span",{style:{fontSize:"0.82rem",color:"#64748B"},children:"Consolidando indicadores executivos da Secretaria de Saúde..."})})}):p?e.jsxs(e.Fragment,{children:[e.jsxs(Ds,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:["Relatório Executivo — ",c((te=p.filters)==null?void 0:te.scope_label)]}),e.jsxs("p",{children:["Período: ",e.jsx("strong",{children:(Q=p.period)==null?void 0:Q.label})," (",Ne((re=p.period)==null?void 0:re.start_iso)," a"," ",Ne((H=p.period)==null?void 0:H.end_iso),") · ",((ne=p.filters)==null?void 0:ne.units_count)||0," unidade(s) consolidada(s)"]})]}),e.jsxs("div",{className:"meta-right",children:[e.jsxs("span",{children:["Emitido por ",e.jsx("strong",{children:c(p.generated_by)})]}),e.jsx("span",{children:rs(p.generated_at)})]})]}),e.jsxs(Is,{children:[e.jsxs(je,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Disponibilidade Geral"]}),e.jsxs("span",{className:"k-val",children:[q(R.overall_availability_pct,1),"%"]}),e.jsxs("span",{className:"k-sub",children:[A.desktops||0," Desk · ",A.laptops||0," Note · ",R.online_network_devices||0,"/",R.total_network_devices||0," Rede"]})]}),e.jsxs(je,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Energia Real / Frota Mês"]}),e.jsx("span",{className:"k-val",children:C(v.real_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[q(v.real_kwh,1)," kWh · Frota: ",C(v.installed_month_brl),"/mês"]})]}),e.jsxs(je,{$dot:"#7C3AED",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Páginas Impressas (LGPD)"]}),e.jsx("span",{className:"k-val",children:Number(U.total_pages||0).toLocaleString("pt-BR")}),e.jsxs("span",{className:"k-sub",children:[U.total_jobs||0," trabalho(s) · ",U.unique_users||0," usuário(s)"]})]}),e.jsxs(je,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Produtividade TI & Críticos"]}),e.jsx("span",{className:"k-val",children:($.remote_sessions_count||0)+($.remote_tasks_count||0)+($.chat_messages_count||0)}),e.jsxs("span",{className:"k-sub",children:[$.critical_hardware_count||0," estação(ões) com alerta de hardware"]})]})]}),k.includes("SLA")&&e.jsxs(he,{"data-report-preview":"SLA",children:[e.jsxs(fe,{children:[e.jsxs("h3",{children:[e.jsx(Le,{size:15})," 1. SLA, Disponibilidade e Consolidado por Unidade"]}),e.jsxs("span",{className:"tag",children:[R.open_alerts||0," alerta(s) aberto(s) · ",R.inactive_24h_count||0," inativo(s) >24h"]})]}),e.jsx(pe,{children:e.jsx(me,{children:e.jsxs(xe,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade de saúde"}),e.jsx("th",{children:"Bairro"}),e.jsx("th",{className:"num",children:"PCs Online"}),e.jsx("th",{className:"num",children:"Desk / Note"}),e.jsx("th",{className:"num",children:"Rede Online"}),e.jsx("th",{className:"num",children:"Disp."}),e.jsx("th",{className:"num",children:"Energia Real"}),e.jsx("th",{className:"num",children:"Frota / Mês"}),e.jsx("th",{className:"num",children:"Páginas"}),e.jsx("th",{className:"num",children:"Alertas"})]})}),e.jsx("tbody",{children:W.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:10,style:{textAlign:"center",color:"#64748B",padding:18},children:"Nenhuma unidade encontrada para o filtro selecionado."})}):W.map(t=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:c(t.unit_name)}),e.jsx("td",{style:{color:"#64748B"},children:c(t.neighborhood)}),e.jsxs("td",{className:"num",children:[t.online_machines,"/",t.total_machines]}),e.jsxs("td",{className:"num",children:[t.desktops_count||0,"D · ",t.laptops_count||0,"NB",t.other_chassis_count?` · ${t.other_chassis_count}O`:""]}),e.jsxs("td",{className:"num",children:[t.online_network_devices,"/",t.total_network_devices]}),e.jsxs("td",{className:"num",style:{fontWeight:700,color:t.availability_pct>=90?"#166534":"#B45309"},children:[q(t.availability_pct,1),"%"]}),e.jsx("td",{className:"num",children:C(t.energy_real_brl)}),e.jsx("td",{className:"num",children:C(t.energy_installed_month_brl)}),e.jsx("td",{className:"num",children:Number(t.printed_pages||0).toLocaleString("pt-BR")}),e.jsx("td",{className:"num",children:t.open_alerts})]},t.unit_id))})]})})})]}),k.includes("ENERGY")&&e.jsxs(he,{"data-report-preview":"ENERGY",children:[e.jsxs(fe,{children:[e.jsxs("h3",{children:[e.jsx(Ee,{size:15})," 2. Consumo de Energia Elétrica (Real + Projeção da Frota Instalada)"]}),e.jsxs("span",{className:"tag",children:[c(v.city_name)," · ",C(v.effective_tariff_brl,3),"/kWh"]})]}),e.jsxs(pe,{children:[e.jsxs(qe,{children:[e.jsxs(oe,{children:[e.jsx("span",{className:"ms-lbl",children:"Potência Instantânea"}),e.jsxs("strong",{className:"ms-val",children:[Math.round(Number(v.live_watts||0))," W"]}),e.jsx("span",{className:"ms-hint",children:"Equipamentos online agora"})]}),e.jsxs(oe,{children:[e.jsxs("span",{className:"ms-lbl",children:["Consumo Real (",(ie=p.period)==null?void 0:ie.label,")"]}),e.jsx("strong",{className:"ms-val",children:C(v.real_cost_brl)}),e.jsxs("span",{className:"ms-hint",children:[q(v.real_kwh,2)," kWh · ",q(v.co2_kg,2)," kg CO₂"]})]}),e.jsxs(oe,{children:[e.jsx("span",{className:"ms-lbl",children:"Gasto Fora do Expediente"}),e.jsx("strong",{className:"ms-val",children:C(v.after_hours_cost_brl)}),e.jsxs("span",{className:"ms-hint",children:["Economia potencial: ",C(v.estimated_monthly_savings_brl),"/mês"]})]}),e.jsxs(oe,{children:[e.jsx("span",{className:"ms-lbl",children:"Frota Instalada (Hora / Dia / Mês)"}),e.jsxs("strong",{className:"ms-val",children:[C(v.installed_month_brl),"/mês"]}),e.jsxs("span",{className:"ms-hint",children:[C(v.installed_hour_brl),"/h · ",C(v.installed_day_brl),"/dia"]})]})]}),(v.top_consumers||[]).length>0&&e.jsx(me,{children:e.jsxs(xe,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Top Consumidores (PCs e Ativos de Rede)"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{children:"Categoria"}),e.jsx("th",{className:"num",children:"Potência"}),e.jsx("th",{className:"num",children:"kWh Período"}),e.jsx("th",{className:"num",children:"Custo Real"})]})}),e.jsx("tbody",{children:v.top_consumers.slice(0,10).map((t,o)=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:c(t.name)}),e.jsx("td",{style:{color:"#64748B"},children:c(t.unit_name)}),e.jsx("td",{children:os(t)}),e.jsxs("td",{className:"num",children:[Math.round(Number(t.live_watts||0))," W"]}),e.jsx("td",{className:"num",children:q(t.period_kwh,2)}),e.jsx("td",{className:"num",style:{fontWeight:700},children:C(t.period_cost_brl)})]},`${t.asset_type}-${t.id||o}`))})]})})]})]}),k.includes("PRINTING")&&e.jsxs(he,{"data-report-preview":"PRINTING",children:[e.jsxs(fe,{children:[e.jsxs("h3",{children:[e.jsx(Ce,{size:15})," 3. Auditoria de Impressões por Impressora e Usuário"]}),e.jsxs("span",{className:"tag",children:[e.jsx(ps,{size:11,style:{verticalAlign:"middle",marginRight:4}}),"LGPD · Sem coleta de títulos de documentos"]})]}),e.jsx(pe,{children:e.jsxs(Ps,{children:[e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:"0.75rem",fontWeight:700,marginBottom:6,color:"#475569"},children:["Ranking por Impressora (",(U.by_printer||[]).length,")"]}),e.jsx(me,{children:e.jsxs(xe,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Impressora"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{className:"num",children:"Toner"}),e.jsx("th",{className:"num",children:"Páginas"})]})}),e.jsx("tbody",{children:(U.by_printer||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:4,style:{textAlign:"center",color:"#64748B",padding:14},children:"Sem impressões registradas no período."})}):U.by_printer.slice(0,10).map((t,o)=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:c(t.name)}),e.jsx("td",{style:{color:"#64748B"},children:c(t.unit_name)}),e.jsx("td",{className:"num",children:t.min_toner_pct!==null&&t.min_toner_pct!==void 0?`${t.min_toner_pct}%`:"—"}),e.jsx("td",{className:"num",style:{fontWeight:700},children:Number(t.pages_total||0).toLocaleString("pt-BR")})]},`${t.device_id||t.name}-${o}`))})]})})]}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:"0.75rem",fontWeight:700,marginBottom:6,color:"#475569"},children:["Ranking por Usuário (",(U.by_user||[]).length,")"]}),e.jsx(me,{children:e.jsxs(xe,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Usuário"}),e.jsx("th",{children:"Estações"}),e.jsx("th",{className:"num",children:"Trab."}),e.jsx("th",{className:"num",children:"Páginas"})]})}),e.jsx("tbody",{children:(U.by_user||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:4,style:{textAlign:"center",color:"#64748B",padding:14},children:"Sem usuários auditados no período."})}):U.by_user.slice(0,10).map(t=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:t.user_name}),e.jsx("td",{style:{color:"#64748B"},children:(t.machines||[]).join(", ")||"—"}),e.jsx("td",{className:"num",children:t.jobs_count}),e.jsx("td",{className:"num",style:{fontWeight:700},children:Number(t.pages_total||0).toLocaleString("pt-BR")})]},t.user_name))})]})})]})]})})]}),k.includes("INVENTORY")&&e.jsxs(he,{"data-report-preview":"INVENTORY",children:[e.jsxs(fe,{children:[e.jsxs("h3",{children:[e.jsx(ts,{size:15})," 4. Inventário Crítico & Produtividade da Equipe de TI"]}),e.jsxs("span",{className:"tag",children:[e.jsx(as,{size:11,style:{verticalAlign:"middle",marginRight:4}}),A.desktops||0," Desktop(s) · ",A.laptops||0," Notebook(s)",(A.mini_pcs||0)+(A.all_in_ones||0)+(A.servers||0)>0?` · ${(A.mini_pcs||0)+(A.all_in_ones||0)+(A.servers||0)} outro(s)`:""]})]}),e.jsxs(pe,{children:[e.jsxs(qe,{children:[e.jsxs(oe,{children:[e.jsx("span",{className:"ms-lbl",children:"Desktops × Notebooks"}),e.jsxs("strong",{className:"ms-val",children:[A.desktops||0," / ",A.laptops||0]}),e.jsxs("span",{className:"ms-hint",children:["Total: ",$.total_machines||0," estação(ões) no escopo"]})]}),e.jsxs(oe,{children:[e.jsx("span",{className:"ms-lbl",children:"Acessos Remotos (RustDesk)"}),e.jsx("strong",{className:"ms-val",children:$.remote_sessions_count||0}),e.jsx("span",{className:"ms-hint",children:"Sessões iniciadas no período"})]}),e.jsxs(oe,{children:[e.jsx("span",{className:"ms-lbl",children:"Tarefas Remotas / Chat TI"}),e.jsxs("strong",{className:"ms-val",children:[$.remote_tasks_count||0," / ",$.chat_messages_count||0]}),e.jsx("span",{className:"ms-hint",children:"Ações assinadas e mensagens"})]}),e.jsxs(oe,{children:[e.jsx("span",{className:"ms-lbl",children:"Desligamentos Auto / Adiamentos"}),e.jsxs("strong",{className:"ms-val",children:[$.auto_shutdowns_count||0," / ",$.user_defers_count||0]}),e.jsx("span",{className:"ms-hint",children:"Política fora do expediente"})]})]}),e.jsx(me,{children:e.jsxs(xe,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsxs("th",{children:["Estações com Pontos de Atenção (",($.critical_machines||[]).length,")"]}),e.jsx("th",{children:"Tipo"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{className:"num",children:"RAM"}),e.jsx("th",{className:"num",children:"Disco"}),e.jsx("th",{children:"Alertas de Hardware / Energia"})]})}),e.jsx("tbody",{children:($.critical_machines||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:6,style:{textAlign:"center",color:"#166534",padding:14,fontWeight:600},children:"Nenhuma estação com disco cheio, RAM crítica ou temperatura elevada neste escopo."})}):$.critical_machines.slice(0,15).map(t=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:t.hostname}),e.jsx("td",{children:t.chassis_label||Pe(t.chassis_type)}),e.jsx("td",{style:{color:"#64748B"},children:c(t.unit_name)}),e.jsxs("td",{className:"num",children:[t.ram_gb," GB"]}),e.jsxs("td",{className:"num",children:[t.disk_usage_pct,"%"]}),e.jsx("td",{children:(t.hardware_flags||[]).map(o=>e.jsx(Os,{$tone:o.includes("Disco")||o.includes("Temperatura")?"crit":"warn",children:o},o))})]},t.id))})]})})]})]})]}):null]})}const Ms=n.div`
  max-width: 1380px;
  margin: 0 auto;
  padding: 24px 28px 44px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  color: ${({theme:s})=>s.colors.textPrimary};

  @media (max-width: 1366px) {
    padding: 16px 20px 32px;
    gap: 14px;
  }

  @media (max-width: 767px) {
    padding: 14px 12px 28px;
    gap: 12px;
  }
`,Gs=n.div`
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
    color: ${({theme:s})=>s.colors.textSecondary};
    margin-top: 3px;
  }
`,Ve=n.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 13px;
  border-radius: ${({theme:s})=>s.radius.sm};
  border: 1px solid ${({theme:s})=>s.colors.borderStrong};
  background: ${({theme:s})=>s.colors.bgSurface};
  color: ${({theme:s})=>s.colors.textPrimary};
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({theme:s})=>s.colors.bgSurfaceHover};
  }
`,Hs=n.div`
  display: flex;
  align-items: center;
  gap: 20px;
  border-bottom: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }

  @media (max-width: 639px) {
    gap: 14px;
  }
`,ye=n.button`
  position: relative;
  border: none;
  background: transparent;
  padding: 9px 2px 11px;
  font-size: 0.84rem;
  font-weight: ${({$active:s})=>s?700:500};
  color: ${({$active:s,theme:r})=>s?r.colors.textPrimary:r.colors.textSecondary};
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
    background: ${({$active:s,theme:r})=>s?r.colors.brandPrimary:"transparent"};
    border-radius: 2px 2px 0 0;
  }

  .t-badge {
    font-family: ${({theme:s})=>s.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.7rem;
    font-weight: 600;
    padding: 1px 6px;
    border-radius: 999px;
    background: ${({$active:s})=>s?"rgba(45, 106, 79, 0.12)":"rgba(30, 36, 32, 0.06)"};
    color: ${({$active:s,theme:r})=>s?r.colors.brandPrimary:r.colors.textSecondary};
  }
`,Ys=n.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,ve=n.div`
  padding: 14px 18px;
  border-right: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 4px;

  &:last-child {
    border-right: none;
  }

  @media (max-width: 820px) {
    border-bottom: 1px solid ${({theme:s})=>s.colors.borderSubtle};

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
    color: ${({theme:s})=>s.colors.textSecondary};
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .k-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({$color:s})=>s};
  }

  .k-val {
    font-family: ${({theme:s})=>s.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.5rem;
    font-weight: 700;
    line-height: 1.1;
  }
`,Ke=n.div`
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
    color: ${({theme:s})=>s.colors.textMuted};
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
    border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
    border-radius: ${({theme:s})=>s.radius.sm};
    background: ${({theme:s})=>s.colors.bgSurface};
    color: ${({theme:s})=>s.colors.textPrimary};
    font-size: 0.78rem;
    padding: 0 10px;

    &:focus {
      outline: none;
      border-color: ${({theme:s})=>s.colors.brandPrimary};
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
`,qs=n.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.sm};
  padding: 3px;
  max-width: 100%;
  overflow-x: auto;
  white-space: nowrap;
`,Vs=n.button`
  height: 26px;
  padding: 0 10px;
  border-radius: 5px;
  border: none;
  background: ${({$active:s,theme:r})=>s?r.colors.brandPrimarySubtle:"transparent"};
  color: ${({$active:s,theme:r})=>s?r.colors.brandPrimary:r.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({$active:s})=>s?700:500};
  cursor: pointer;

  &:hover {
    color: ${({theme:s})=>s.colors.textPrimary};
  }
`,Xe=n.div`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  overflow: hidden;
`,Ze=n.div`
  width: 100%;
  overflow-x: auto;
`,Qe=n.table`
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
    color: ${({theme:s})=>s.colors.textSecondary};
    background: ${({theme:s})=>s.colors.bgSurfaceSubtle};
    border-bottom: 1px solid ${({theme:s})=>s.colors.borderSubtle};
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
    font-family: ${({theme:s})=>s.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.73rem;
  }

  .sub {
    font-size: 0.71rem;
    color: ${({theme:s})=>s.colors.textSecondary};
    margin-top: 2px;
  }
`,ke=n.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 700;
  white-space: nowrap;
  background: ${({$bg:s})=>s};
  color: ${({$color:s})=>s};
`,Ks=n.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 27px;
  padding: 0 9px;
  border-radius: 5px;
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  background: ${({theme:s})=>s.colors.bgSurface};
  color: ${({theme:s})=>s.colors.brandPrimary};
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover {
    background: ${({theme:s})=>s.colors.brandPrimarySubtle};
    border-color: rgba(45, 106, 79, 0.3);
  }
`,$e=n.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:s})=>s.colors.textSecondary};
  font-size: 0.82rem;
`;function we(s){if(!s)return"—";const r=new Date(s);return Number.isNaN(r.getTime())?"—":r.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"})}const Ae={AUTH_LOGIN_SUCCESS:"Login realizado",AUTH_LOGIN_FAILED:"Tentativa de login negada",AUTH_LOGOUT:"Logout realizado",AUTH_PASSWORD_CHANGED:"Senha própria alterada",AUTH_PASSWORD_CHANGE_FAILED:"Falha na troca de senha",USER_CREATED:"Usuário criado",USER_UPDATED:"Usuário editado",USER_PASSWORD_RESET:"Senha redefinida (Admin)",USER_DELETED:"Usuário excluído",REMOTE_TASK_DISPATCHED:"Ação remota enviada",REMOTE_TASK_RESULT:"Retorno de ação remota",REMOTE_TASK_DISPATCH_ERROR:"Erro ao despachar ação",MANUAL_TELEMETRY_REFRESH:"Coleta manual de telemetria",AGENT_OTA_UPDATE_REQUESTED:"Atualização OTA enviada",AGENT_OTA_UPDATE_ALL_REQUESTED:"Atualização OTA global",AGENT_INSTALLER_DOWNLOADED:"Instalador baixado",AGENT_AUTO_ENROLLED:"Estação cadastrada",AGENT_REBOUND:"Reassociação de hardware",AGENT_REVOKED:"Agente revogado",AGENT_UNREVOKED:"Agente reativado",AGENT_DISCONNECTED:"Agente desconectado",AGENT_AUTH_FAILED:"Auth de agente recusada",AGENT_MESSAGE_SENT:"Mensagem enviada (TI)",AGENT_MESSAGE_RECEIVED:"Mensagem recebida (PC)",AGENT_MESSAGES_ACKNOWLEDGED:"Conversa marcada como atendida",MACHINE_RELOCATED:"Estação movida",MACHINE_DELETED:"Estação removida",UNIT_CREATED:"Unidade criada",UNIT_UPDATED:"Unidade editada",UNIT_DELETED:"Unidade excluída",UNIT_CORPORATE_TEMPLATE_APPLIED:"Planta empresarial (2 andares) aplicada",UNIT_LAYOUT_REORGANIZED:"Corredores da planta reorganizados",SECTOR_CREATED:"Setor criado",SECTOR_UPDATED:"Setor editado",SECTOR_DELETED:"Setor excluído",SECURITY_BLOCKED_ARBITRARY_COMMAND:"Comando livre bloqueado",SECURITY_BLOCKED_UNKNOWN_TASK:"Tarefa desconhecida bloqueada",SECURITY_BLOCKED_INSUFFICIENT_ROLE:"Ação bloqueada (RBAC)",SECURITY_BLOCKED_TASK_RESULT_SPOOF:"Spoof de tarefa bloqueado",SECURITY_BLOCKED_ACTIVE_AGENT_REBIND:"Rebind ativo bloqueado",HARDWARE_KEY_CONFLICT:"Conflito de hardware",NETWORK_DEVICE_IP_CHANGED:"IP DHCP atualizado automaticamente",ENERGY_SETTINGS_UPDATED:"Tarifa de energia atualizada",UNIT_ENERGY_SETTINGS_UPDATED:"Regime 24h/expediente da unidade atualizado",MACHINE_ENERGY_CALIBRATED:"Potência (W) da estação calibrada",MACHINE_CHASSIS_UPDATED:"Tipo de equipamento atualizado (Desktop/Notebook)",NETDEV_ENERGY_CALIBRATED:"Potência (W) do ativo calibrada",EXECUTIVE_REPORT_EXPORTED:"Relatório executivo exportado",POWER_SCHEDULE_CREATED:"Agenda de desligamento criada",POWER_SCHEDULE_UPDATED:"Agenda de desligamento atualizada",POWER_SCHEDULE_DELETED:"Agenda de desligamento removida",AGENT_POWER_SCHEDULED_SHUTDOWN:"Desligamento automático executado",AGENT_POWER_USER_DEFERRED:"Desligamento adiado pelo usuário"};function Je(s){let r=String(s??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(r)&&(r=`'${r}`),`"${r.replace(/"/g,'""')}"`}function es(s=""){const r=String(s).toUpperCase();return r.startsWith("SECURITY_")||r.includes("FAILED")||r.includes("REVOKED")||r.includes("CONFLICT")||r.includes("ERROR")?{category:"SECURITY",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"}:r.startsWith("REMOTE_TASK")||r.startsWith("AGENT_OTA")||r==="MANUAL_TELEMETRY_REFRESH"||r.startsWith("AGENT_MESSAGE")?{category:"TASKS",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"}:r.startsWith("USER_")||r.startsWith("AUTH_")?{category:"USERS",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"}:{category:"INFRA",color:"#475569",bg:"rgba(100, 116, 139, 0.11)"}}function Te(s){if(!s)return"—";let r=s;if(typeof s=="string")try{r=JSON.parse(s)}catch{return s.slice(0,160)}if(typeof r!="object"||r===null)return String(r);if(r.task_title&&r.output_summary)return`${r.task_title} (${r.status||"OK"}): ${String(r.output_summary).slice(0,160)}`;if(r.task_title&&r.task_code)return`${r.task_title} (${r.task_code}) · ${r.task_id||""}`.replace(/\s*·\s*$/,"");const b=Object.entries(r).filter(([,L])=>L!=null&&L!=="").slice(0,5).map(([L,N])=>{const I=typeof N=="object"?JSON.stringify(N):String(N);return`${L}: ${I}`});return b.length>0?b.join(" · "):"—"}function Zs({token:s,units:r=[],allMachines:b=[],alerts:L=[],networkAlerts:N=[],currentUser:I,latestAuditEvent:S=null,energySyncNonce:h=0,onOpenMachineInMap:z,onOpenEnergySettings:j,onOpenPowerSchedules:V,onRefreshFleet:F}){const k=(I==null?void 0:I.role)==="ADMIN_N2",[P,p]=d.useState("ALERTS"),[M,K]=d.useState(""),[B,G]=d.useState("ALL"),[g,X]=d.useState("ALL"),[O,i]=d.useState("ALL"),[Z,se]=d.useState([]),[le,ae]=d.useState(!1),[T,R]=d.useState(""),[v,U]=d.useState(""),[$,A]=d.useState("ALL"),W=d.useCallback(async({silent:t=!1}={})=>{if(!(!s||!k)){t||ae(!0),R("");try{const o=await ue.getAuditLogs(s);se(o.logs||[])}catch(o){R((o==null?void 0:o.message)||"Não foi possível carregar a trilha de auditoria.")}finally{t||ae(!1)}}},[s,k]);d.useEffect(()=>{k&&W()},[k,W]),d.useEffect(()=>{if(!k||P!=="AUDIT")return;W({silent:Z.length>0});const t=setInterval(()=>{W({silent:!0})},1e4);return()=>clearInterval(t)},[k,P,W]),d.useEffect(()=>{!k||!S||!S.id||se(t=>t.some(o=>Number(o.id)===Number(S.id))?t:[S,...t].slice(0,250))},[k,S]);const te=d.useMemo(()=>{const t=Date.now(),o=b.map(l=>{const a=l.health_status==="OFFLINE",u=l.last_seen_at?Math.max(0,Math.floor((t-new Date(l.last_seen_at).getTime())/1e3)):0,m=Math.max(0,Math.floor(Number(l.idle_seconds||0))),f=a?u:m;return f<86400||L.some(J=>Number(J.machine_id)===Number(l.id)&&J.metric_name==="INACTIVITY_24H"&&J.status!=="RESOLVED")?null:{id:`live-inact-${l.id}`,machine_id:l.id,unit_id:l.unit_id,hostname:l.hostname,unit_name:l.unit_name||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"OPEN",message:a?`Estação sem comunicação há mais de 24h (${Math.floor(f/3600)}h).`:`Estação ligada sem interação há mais de 24h (${Math.floor(f/3600)}h).`,created_at:l.last_seen_at||new Date().toISOString()}}).filter(Boolean),x=(N||[]).map(l=>({id:`net-${l.id}`,machine_id:null,network_device_id:l.device_id,unit_id:l.unit_id,hostname:`${l.device_name||"Ativo de Rede"} (${l.device_ip||"LAN"})`,unit_name:l.unit_name||"",severity:l.severity==="OFFLINE"?"CRITICAL":l.severity||"WARNING",metric_name:l.alert_type||"NETWORK_DEVICE",status:l.status||"OPEN",message:l.message,created_at:l.opened_at||new Date().toISOString(),external_ticket_id:l.external_ticket_id||null,is_network_device:!0}));return[...o,...x,...L]},[b,L,N]),Q=d.useMemo(()=>{let t=0,o=0,x=0,l=0;for(const a of te)a.status==="RESOLVED"?l+=1:(t+=1,a.severity==="CRITICAL"&&(o+=1),a.metric_name==="INACTIVITY_24H"&&(x+=1));return{open:t,critical:o,inactivity:x,resolved:l}},[te]),re=d.useMemo(()=>{const t=M.trim().toLowerCase();return te.filter(o=>{if(B!=="ALL"&&o.severity!==B||g==="OPEN"&&o.status==="RESOLVED"||g==="RESOLVED"&&o.status!=="RESOLVED")return!1;if(O!=="ALL"){const x=b.find(a=>Number(a.id)===Number(o.machine_id)),l=o.unit_id||(x==null?void 0:x.unit_id);if(Number(l)!==Number(O))return!1}return!(t&&![o.hostname,o.unit_name,o.message,o.metric_name,o.status].map(l=>c(String(l||"")).toLowerCase()).join(" ").includes(t))})},[te,B,g,O,M,b]),H=d.useMemo(()=>{const t=v.trim().toLowerCase();return Z.filter(o=>{const x=es(o.action_type);return!($!=="ALL"&&x.category!==$||t&&![o.action_type,Ae[o.action_type]||"",o.user_name,o.user_email,o.machine_hostname,o.ip_address,Te(o.details_json)].map(a=>c(String(a||"")).toLowerCase()).join(" ").includes(t))})},[Z,$,v]);function ne(){const t=["Data/Hora","Evento","Codigo","Operador","Email","Estacao","IP","Detalhes"],o=H.map(m=>[we(m.created_at),Ae[m.action_type]||m.action_type,m.action_type,c(m.user_name||"Sistema / Agente"),m.user_email||"",m.machine_hostname||"",m.ip_address||"",Te(m.details_json)]),x=[t.map(Je).join(";"),...o.map(m=>m.map(Je).join(";"))],l=new Blob([`\uFEFF${x.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),a=window.URL.createObjectURL(l),u=document.createElement("a");u.href=a,u.download=`pulso-rmm-auditoria-${new Date().toISOString().slice(0,10)}.csv`,document.body.appendChild(u),u.click(),u.remove(),setTimeout(()=>window.URL.revokeObjectURL(a),4e3)}function ie(t){const o=b.find(x=>Number(x.id)===Number(t.machine_id));o&&(z==null||z(o))}return e.jsxs(Ms,{children:[e.jsxs(Gs,{children:[e.jsxs("div",{children:[e.jsx("h1",{children:"Monitoramento e auditoria"}),e.jsx("p",{children:"Acompanhamento de incidentes da frota e trilha auditável de ações remotas, acessos e segurança."})]}),e.jsxs("div",{style:{display:"inline-flex",gap:8,alignItems:"center"},children:[P==="AUDIT"&&k&&e.jsxs(Ve,{type:"button",onClick:ne,disabled:H.length===0,title:"Exportar trilha de auditoria filtrada em CSV",children:[e.jsx(De,{size:14}),e.jsxs("span",{children:["Exportar CSV (",H.length,")"]})]}),e.jsxs(Ve,{type:"button",onClick:()=>{F==null||F(),k&&W()},children:[e.jsx(Ie,{size:14}),e.jsx("span",{children:"Atualizar"})]})]})]}),e.jsxs(Hs,{children:[e.jsxs(ye,{type:"button","data-monitoring-tab":"ALERTS",$active:P==="ALERTS",onClick:()=>p("ALERTS"),children:[e.jsx("span",{children:"Alertas da frota"}),e.jsx("span",{className:"t-badge",children:Q.open})]}),e.jsxs(ye,{type:"button","data-monitoring-tab":"ENERGY",$active:P==="ENERGY",onClick:()=>p("ENERGY"),children:[e.jsx(Ee,{size:13}),e.jsx("span",{children:"Consumo de Energia"})]}),e.jsxs(ye,{type:"button","data-monitoring-tab":"REPORTS",$active:P==="REPORTS",onClick:()=>p("REPORTS"),children:[e.jsx(as,{size:13}),e.jsx("span",{children:"Relatórios"})]}),k&&e.jsxs(ye,{type:"button","data-monitoring-tab":"AUDIT",$active:P==="AUDIT",onClick:()=>p("AUDIT"),children:[e.jsx("span",{children:"Trilha de auditoria"}),e.jsx("span",{className:"t-badge",children:Z.length})]})]}),P==="REPORTS"?e.jsx(Ws,{token:s,units:r}):P==="ENERGY"?e.jsx(Ss,{token:s,units:r,currentUser:I,energySyncNonce:h,onOpenMachineInMap:t=>{const o=b.find(x=>Number(x.id)===Number(t));o&&z&&z(o)},onOpenEnergySettings:j,onOpenPowerSchedules:V}):P==="ALERTS"?e.jsxs(e.Fragment,{children:[e.jsxs(Ys,{children:[e.jsxs(ve,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Alertas ativos"]}),e.jsx("span",{className:"k-val",children:Q.open})]}),e.jsxs(ve,{$color:"#C81E1E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Críticos abertos"]}),e.jsx("span",{className:"k-val",children:Q.critical})]}),e.jsxs(ve,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Inatividade >24h"]}),e.jsx("span",{className:"k-val",children:Q.inactivity})]}),e.jsxs(ve,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Resolvidos"]}),e.jsx("span",{className:"k-val",children:Q.resolved})]})]}),e.jsxs(Ke,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(Re,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alertas",placeholder:"Buscar estação, unidade, métrica ou mensagem...",value:M,onChange:t=>K(t.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por severidade",value:B,onChange:t=>G(t.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas severidades"}),e.jsx("option",{value:"CRITICAL",children:"Crítico"}),e.jsx("option",{value:"WARNING",children:"Atenção"})]}),e.jsxs("select",{"aria-label":"Filtrar por situação",value:g,onChange:t=>X(t.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas situações"}),e.jsx("option",{value:"OPEN",children:"Abertos"}),e.jsx("option",{value:"RESOLVED",children:"Resolvidos"})]}),e.jsxs("select",{"aria-label":"Filtrar alertas por unidade",value:O,onChange:t=>i(t.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),r.map(t=>e.jsx("option",{value:String(t.id),children:c(t.name)},t.id))]})]}),e.jsx(Xe,{children:e.jsx(Ze,{children:re.length===0?e.jsx($e,{children:"Nenhum alerta encontrado para os filtros selecionados."}):e.jsxs(Qe,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Severidade"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Ocorrência"}),e.jsx("th",{children:"Situação"}),e.jsx("th",{children:"Registro"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:re.map(t=>{const o=t.severity==="CRITICAL",x=t.status==="RESOLVED";return e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx(ke,{$bg:o?"rgba(200,30,30,0.10)":"rgba(180,83,9,0.11)",$color:o?"#C81E1E":"#B45309",children:o?"Crítico":"Atenção"})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:c(t.hostname||`PC #${t.machine_id}`)}),e.jsx("div",{className:"sub",children:c(t.unit_name||"—")})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:500},children:c(t.message)}),e.jsxs("div",{className:"sub mono",children:[t.metric_name||"TELEMETRY",t.external_ticket_id?` · Chamado #${t.external_ticket_id}`:""]})]}),e.jsx("td",{children:e.jsx(ke,{$bg:x?"rgba(45,106,79,0.10)":"rgba(180,83,9,0.11)",$color:x?"#2D6A4F":"#B45309",children:x?"Resolvido":t.metric_name==="INACTIVITY_24H"?"Inativo >24h":t.status||"Aberto"})}),e.jsx("td",{className:"mono",children:we(t.triggered_at||t.created_at)}),e.jsx("td",{children:t.machine_id?e.jsxs(Ks,{type:"button",onClick:()=>ie(t),title:"Abrir estação afetada no mapa",children:[e.jsx(ss,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}):"—"})]},t.id||t.incident_key)})})]})})})]}):e.jsxs(e.Fragment,{children:[e.jsxs(Ke,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(Re,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar na trilha de auditoria",placeholder:"Buscar evento, operador, estação, IP ou detalhes...",value:v,onChange:t=>U(t.target.value)})]}),e.jsx(qs,{role:"tablist","aria-label":"Filtrar categoria de auditoria",children:[{key:"ALL",label:"Todos"},{key:"SECURITY",label:"Segurança"},{key:"TASKS",label:"Tarefas remotas"},{key:"USERS",label:"Usuários"},{key:"INFRA",label:"Infraestrutura"}].map(t=>e.jsx(Vs,{type:"button",$active:$===t.key,onClick:()=>A(t.key),children:t.label},t.key))})]}),T&&e.jsx("div",{style:{padding:"10px 14px",borderRadius:8,background:"#FEF2F2",border:"1px solid #FECACA",color:"#991B1B",fontSize:"0.8rem",fontWeight:600},children:T}),e.jsx(Xe,{children:e.jsx(Ze,{children:le?e.jsx($e,{children:"Carregando trilha de auditoria..."}):H.length===0?e.jsx($e,{children:"Nenhum evento de auditoria corresponde ao filtro."}):e.jsxs(Qe,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Evento"}),e.jsx("th",{children:"Operador"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"IP"}),e.jsx("th",{children:"Detalhes"})]})}),e.jsx("tbody",{children:H.map(t=>{const o=es(t.action_type),x=Ae[t.action_type];return e.jsxs("tr",{children:[e.jsx("td",{className:"mono",children:we(t.created_at)}),e.jsxs("td",{children:[e.jsx(ke,{$bg:o.bg,$color:o.color,children:e.jsx("span",{children:x||t.action_type})}),x&&e.jsx("div",{className:"sub mono",style:{fontSize:"0.66rem"},children:t.action_type})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:c(t.user_name||"Sistema / Agente")}),t.user_email&&e.jsx("div",{className:"sub",children:t.user_email})]}),e.jsx("td",{className:"mono",children:t.machine_hostname||"—"}),e.jsx("td",{className:"mono",children:t.ip_address||"—"}),e.jsx("td",{style:{maxWidth:"340px",fontSize:"0.74rem",color:"#5B655F"},children:Te(t.details_json)})]},t.id)})})]})})})]})]})}export{Zs as MonitoringAuditView};
