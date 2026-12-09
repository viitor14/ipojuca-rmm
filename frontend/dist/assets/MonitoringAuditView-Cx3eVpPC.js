import{r as d,z as ue,j as e,a3 as Le,m as Ne,f as c,X as De,G as rs,I as ns,C as Ie,k as is,l as os,A as Te,L as es,e as o,a4 as ss,a5 as Ce,a6 as ls,E as ds,a0 as cs,a7 as ts}from"./index-CoGpoEEE.js";const hs=o.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,ps=o.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,ms=o.div`
  display: inline-flex;
  background: ${({theme:s})=>s.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: 9px;
  padding: 3px;
  gap: 3px;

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
`,xs=o.div`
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
`,Ue=o.div`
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
`,ge=o.button`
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
`,Fe=o.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,ee=o.div`
  padding: 14px 16px;
  border-right: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 4px;

  &:last-child {
    border-right: none;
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
`,be=o.div`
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
`,us=o.div`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 16px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,de=o.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  overflow: hidden;
  display: flex;
  flex-direction: column;
`,_e=o.div`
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
`,Se=o.div`
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,gs=o.div`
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
`,We=o.div`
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
`,Me=o.div`
  overflow-x: auto;
`,Ge=o.table`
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
`,ce=o.span`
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
`,bs=o.div`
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
`,_s={DESKTOP:"Desktop",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",LAPTOP:"Notebook",SERVER:"Servidor",PRINTER:"Impressora",SWITCH:"Switch",ROUTER:"Roteador",ACCESS_POINT:"Wi-Fi AP",UPS:"Nobreak",OTHER:"Rede"},js={SENSOR_BATTERY:"Sensor bateria",CALIBRATED:"Calibrado",HARDWARE_MODEL:"Modelo hardware",OFFLINE:"Desligado"},fs={BALANCED:"Equilibrado",HIGH_PERFORMANCE:"Alto Desempenho",POWER_SAVER:"Economia",ULTIMATE:"Desempenho Máx.",UNKNOWN:"—"};function k(s,r=2){return Number(s||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:r,maximumFractionDigits:r})}function S(s,r=1){return Number(s||0).toLocaleString("pt-BR",{minimumFractionDigits:r,maximumFractionDigits:r})}function Y(s){const r=Number(s||0);return r>=1e3?`${S(r/1e3,2)} kW`:`${S(r,0)} W`}function ys(s){let r=String(s??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(r)&&(r=`'${r}`),`"${r.replace(/"/g,'""')}"`}function vs(s){return s.asset_type==="MACHINE"?e.jsx(ss,{size:14}):s.device_type==="PRINTER"?e.jsx(Ce,{size:14}):s.device_type==="SWITCH"?e.jsx(ls,{size:14}):s.device_type==="ROUTER"||s.device_type==="ACCESS_POINT"?e.jsx(ds,{size:14}):s.device_type==="UPS"?e.jsx(Ne,{size:14}):e.jsx(Le,{size:14})}function Es({token:s,units:r=[],currentUser:_,energySyncNonce:T=0,onOpenMachineInMap:N,onOpenEnergySettings:I,onOpenPowerSchedules:w}){var H,ie,n,a,i,u,p;const[x,P]=d.useState("REAL"),[f,V]=d.useState(30),[U,$]=d.useState("ALL"),[z,h]=d.useState("ALL"),[M,K]=d.useState(""),[O,G]=d.useState("COST"),[b,X]=d.useState(null),[l,le]=d.useState(!0),[Q,se]=d.useState(""),oe=(_==null?void 0:_.role)==="ADMIN_N2",ae=d.useCallback(async()=>{if(s){se("");try{const t=await ue.getEnergyOverview(s,{days:f,unitId:U!=="ALL"?Number(U):null,assetScope:z});X(t)}catch(t){se(t.message||"Falha ao carregar telemetria de energia.")}finally{le(!1)}}},[s,f,U,z]);d.useEffect(()=>{ae()},[ae,T]);const C=(b==null?void 0:b.real_consumption)||{},R=(b==null?void 0:b.installed_capacity)||{},v=(b==null?void 0:b.settings)||{},B=(b==null?void 0:b.by_unit)||[],A=(b==null?void 0:b.time_series)||[],W=d.useMemo(()=>{const t=[...B];return x==="INSTALLED"?t.sort((g,m)=>m.installed_month_brl-g.installed_month_brl||m.installed_watts-g.installed_watts):t.sort((g,m)=>m.period_cost_brl-g.period_cost_brl||m.live_watts-g.live_watts)},[B,x]),F=d.useMemo(()=>{const t=[...(b==null?void 0:b.top_consumers)||[]],g=M.trim().toLowerCase(),m=g?t.filter(y=>[y.name,y.subtitle,y.unit_name,y.sector_name,y.cpu_model,y.inferred_chassis].map(D=>String(D||"").toLowerCase()).join(" ").includes(g)):t;return x==="INSTALLED"?m.sort((y,D)=>O==="WATTS"?D.installed_watts-y.installed_watts:D.installed_month_brl-y.installed_month_brl||D.installed_watts-y.installed_watts):m.sort((y,D)=>O==="WATTS"?D.live_watts-y.live_watts||D.period_cost_brl-y.period_cost_brl:D.period_cost_brl-y.period_cost_brl||D.live_watts-y.live_watts)},[b,M,O,x]),te=()=>{if(!b)return;const t=x==="INSTALLED"?["Unidade","Bairro","Regime","PCs","Ativos Rede","Potencia Instalada (W)","kWh/Hora","R$/Hora","kWh/Dia","R$/Dia","kWh/Mes","R$/Mes"]:["Unidade","Bairro","Regime","Online/Total PCs","Potencia Agora (W)",`Consumo ${f}d (kWh)`,`Custo ${f}d (R$)`,"Fora Expediente (kWh)","Fora Expediente (R$)"],g=W.map(j=>{var Pe,ze,Oe,Be;return x==="INSTALLED"?[c(j.unit_name),c(j.neighborhood),j.is_24h?"24h":`${(Pe=j.schedule)==null?void 0:Pe.work_start_hour}h-${(ze=j.schedule)==null?void 0:ze.work_end_hour}h`,j.total_machines,j.total_network_devices,j.installed_watts,j.installed_hour_kwh,j.installed_hour_brl,j.installed_day_kwh,j.installed_day_brl,j.installed_month_kwh,j.installed_month_brl]:[c(j.unit_name),c(j.neighborhood),j.is_24h?"24h":`${(Oe=j.schedule)==null?void 0:Oe.work_start_hour}h-${(Be=j.schedule)==null?void 0:Be.work_end_hour}h`,`${j.online_machines}/${j.total_machines}`,j.live_watts,j.period_kwh,j.period_cost_brl,j.after_hours_kwh,j.after_hours_cost_brl]}),m="\uFEFF"+[t,...g].map(j=>j.map(ys).join(";")).join(`\r
`),y=new Blob([m],{type:"text/csv;charset=utf-8;"}),D=URL.createObjectURL(y),J=document.createElement("a");J.href=D,J.download=`pulso-energia-${x.toLowerCase()}-${f}d.csv`,J.click(),URL.revokeObjectURL(D)},Z=Math.max(.01,...A.map(t=>Number(t.total_kwh||0))),re=Math.max(.01,...W.map(t=>x==="INSTALLED"?Number(t.installed_month_brl||0):Number(t.period_cost_brl||0)||Number(t.live_watts||0)));return e.jsxs(hs,{"data-energy-view":"true",children:[e.jsxs(ps,{children:[e.jsxs(ms,{role:"tablist","aria-label":"Modo de cálculo de energia",children:[e.jsxs("button",{type:"button","data-energy-mode":"REAL",className:x==="REAL"?"active":"",onClick:()=>P("REAL"),children:[e.jsx(Le,{size:14})," Consumo real (ligados)"]}),e.jsxs("button",{type:"button","data-energy-mode":"INSTALLED",className:x==="INSTALLED"?"active":"",onClick:()=>P("INSTALLED"),children:[e.jsx(Ne,{size:14})," Projeção por frota (hora / dia / mês)"]})]}),e.jsxs(xs,{children:[x==="REAL"&&e.jsx(Ue,{children:[{d:1,label:"24h"},{d:7,label:"7 dias"},{d:30,label:"30 dias"}].map(t=>e.jsx("button",{type:"button",className:f===t.d?"active":"",onClick:()=>V(t.d),children:t.label},t.d))}),e.jsxs("select",{"aria-label":"Filtrar consumo por unidade",value:U,onChange:t=>$(t.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",r.length,")"]}),r.map(t=>e.jsx("option",{value:String(t.id),children:c(t.name)},t.id))]}),e.jsxs("select",{"aria-label":"Filtrar tipo de equipamento","data-energy-scope-select":"true",value:z,onChange:t=>h(t.target.value),children:[e.jsx("option",{value:"ALL",children:"PCs + Ativos de Rede"}),e.jsx("option",{value:"MACHINES",children:"Somente PCs (com agente)"}),e.jsx("option",{value:"NETWORK",children:"Somente Impressoras e Rede"})]}),e.jsxs(ge,{type:"button",onClick:te,disabled:!b,children:[e.jsx(De,{size:13})," CSV"]}),oe&&I&&e.jsxs(ge,{type:"button",onClick:I,"data-energy-open-settings":"true",children:[e.jsx(rs,{size:13})," Tarifa (",k(v.effective_tariff_brl||1.125,3),"/kWh)"]}),oe&&w&&e.jsxs(ge,{type:"button",onClick:w,"data-energy-open-shutdown":"true",children:[e.jsx(ns,{size:13})," Desligamento auto"]}),e.jsx(ge,{type:"button",onClick:ae,title:"Atualizar dados de energia",children:e.jsx(Ie,{size:13})})]})]}),Q&&e.jsx(be,{$tone:"warn",children:e.jsx("span",{children:Q})}),l&&!b?e.jsx(de,{children:e.jsx(Se,{children:e.jsx("span",{style:{fontSize:"0.82rem",color:"#64748B"},children:"Calculando telemetria energética das unidades..."})})}):e.jsxs(e.Fragment,{children:[x==="REAL"?e.jsxs(Fe,{"data-energy-kpis":"REAL",children:[e.jsxs(ee,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Potência agora"]}),e.jsx("span",{className:"k-val",children:Y(C.live_watts)}),e.jsxs("span",{className:"k-sub",children:[C.online_assets_count||0," ativo(s) ligado(s) · PCs ",Y(C.live_machines_watts)," · Rede ",Y(C.live_network_watts)]})]}),e.jsxs(ee,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Consumo real (",f===1?"24h":`${f}d`,")"]}),e.jsxs("span",{className:"k-val",children:[S(C.period_kwh,2)," kWh"]}),e.jsxs("span",{className:"k-sub",children:["Projeção mensal: ~",S(C.projected_month_kwh,1)," kWh/mês"]})]}),e.jsxs(ee,{$dot:"#1F7A54",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo estimado (",f===1?"24h":`${f}d`,")"]}),e.jsx("span",{className:"k-val",children:k(C.period_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[v.city_name||"Ipojuca - PE"," · ",k(v.effective_tariff_brl||1.125,3),"/kWh"]})]}),e.jsxs(ee,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Fora do expediente"]}),e.jsx("span",{className:"k-val",children:k(C.after_hours_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[S(C.after_hours_kwh,2)," kWh (",S(C.after_hours_pct,1),"% do consumo)"]})]}),e.jsxs(ee,{$dot:"#475569",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," CO₂ & Eficiência"]}),e.jsxs("span",{className:"k-val",children:[S(C.co2_kg,2)," kg"]}),e.jsx("span",{className:"k-sub",children:C.high_performance_count>0?`${C.high_performance_count} PC(s) em Alto Desempenho`:"Planos de energia monitorados"})]})]}):e.jsxs(Fe,{"data-energy-kpis":"INSTALLED",children:[e.jsxs(ee,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Potência da frota"]}),e.jsx("span",{className:"k-val",children:Y(R.total_installed_watts)}),e.jsxs("span",{className:"k-sub",children:[R.total_assets||0," equipamento(s) (",R.machines_count||0," PCs · ",R.network_devices_count||0," rede)"]})]}),e.jsxs(ee,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por hora"]}),e.jsx("span",{className:"k-val",children:k((H=R.per_hour)==null?void 0:H.cost_brl,3)}),e.jsxs("span",{className:"k-sub",children:[S((ie=R.per_hour)==null?void 0:ie.kwh,3)," kWh/hora (todos em operação)"]})]}),e.jsxs(ee,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por dia"]}),e.jsx("span",{className:"k-val",children:k((n=R.per_day)==null?void 0:n.cost_brl)}),e.jsxs("span",{className:"k-sub",children:[S((a=R.per_day)==null?void 0:a.kwh,2)," kWh/dia (conforme expediente de cada unidade)"]})]}),e.jsxs(ee,{$dot:"#0F766E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por mês"]}),e.jsx("span",{className:"k-val",children:k((i=R.per_month)==null?void 0:i.cost_brl)}),e.jsxs("span",{className:"k-sub",children:[S((u=R.per_month)==null?void 0:u.kwh,1)," kWh/mês · ",v.utility_provider||"Neoenergia PE"]})]}),e.jsxs(ee,{$dot:"#475569",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Pegada mensal estimada"]}),e.jsxs("span",{className:"k-val",children:[S((p=R.per_month)==null?void 0:p.co2_kg,1)," kg"]}),e.jsx("span",{className:"k-sub",children:"CO₂ eq./mês (matriz elétrica Brasil · SIN)"})]})]}),x==="REAL"?C.after_hours_cost_brl>0?e.jsxs(be,{$tone:"warn",children:[e.jsxs("span",{children:[e.jsx(is,{size:14,style:{verticalAlign:"middle",marginRight:6}}),e.jsx("strong",{children:"Oportunidade de economia:"})," desligando estações ociosas fora do expediente (",v.work_start_hour,"h–",v.work_end_hour,"h), a rede pode economizar aproximadamente"," ",e.jsxs("strong",{children:[k(C.estimated_monthly_savings_brl),"/mês"]})," (",S(C.after_hours_kwh*(f===30?1:30/f),1)," kWh/mês)."]}),e.jsx("span",{style:{fontSize:"0.71rem",opacity:.9},children:"Unidades 24h e switches/roteadores não entram como desperdício."})]}):e.jsx(be,{$tone:"ok",children:e.jsxs("span",{children:[e.jsx(os,{size:14,style:{verticalAlign:"middle",marginRight:6}}),e.jsx("strong",{children:"Medição real ativa (amostragem minuto a minuto):"})," soma kWh apenas enquanto cada equipamento permanece ligado (`ONLINE`). Quer simular o orçamento total mesmo com equipamentos desligados? Alterne para"," ",e.jsx("strong",{children:"Projeção por frota (hora / dia / mês)"})," acima."]})}):e.jsx(be,{$tone:"ok",children:e.jsxs("span",{children:[e.jsx("strong",{children:"Modo Projeção por Frota Cadastrada:"})," calcula o consumo por ",e.jsx("strong",{children:"hora, dia e mês"})," considerando todos os equipamentos cadastrados em cada unidade — ",e.jsx("strong",{children:"mesmo que estejam desligados agora"})," (PCs/impressoras pelo expediente da unidade; switches, roteadores e APs em regime 24h)."]})}),e.jsxs(us,{children:[e.jsxs(de,{children:[e.jsx(_e,{children:e.jsxs("div",{children:[e.jsx("h3",{children:x==="REAL"?`Curva de consumo real (${f===1?"últimas 24h":`últimos ${f} dias`})`:"Custo mensal projetado por unidade (R$/mês)"}),e.jsx("span",{className:"sub",children:x==="REAL"?"Separação automática entre expediente e consumo fora do horário":"Baseado na quantidade e perfil de hardware cadastrado em cada unidade"})]})}),e.jsx(Se,{children:x==="REAL"?A.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B",padding:"18px 0"},children:"Aguardando as primeiras amostras horárias das máquinas online. O acumulador registra o consumo a cada 60 segundos automaticamente."}):e.jsxs(gs,{children:[e.jsx("div",{className:"bars",children:A.slice(-24).map(t=>{const g=Math.max(4,Math.round(t.total_kwh/Z*100)),m=t.total_kwh>0?t.after_hours_kwh/t.total_kwh*g:0,y=Math.max(0,g-m);return e.jsxs("div",{className:"col",title:`${t.label}: ${S(t.total_kwh,3)} kWh (${k(t.cost_brl)}) · Expediente: ${S(t.work_kwh,3)} kWh · Fora: ${S(t.after_hours_kwh,3)} kWh`,children:[m>.5&&e.jsx("div",{className:"seg-after",style:{height:`${m}%`}}),y>.5&&e.jsx("div",{className:"seg-work",style:{height:`${y}%`}})]},t.key)})}),e.jsx("div",{className:"labels",children:A.slice(-24).map((t,g,m)=>e.jsx("span",{className:"lbl",children:m.length<=12||g%2===0?t.label:""},t.key))}),e.jsxs("div",{className:"legend",children:[e.jsxs("span",{children:[e.jsx("span",{className:"dot",style:{background:"#2D6A4F"}}),"Horário de expediente"]}),e.jsxs("span",{children:[e.jsx("span",{className:"dot",style:{background:"#D97706"}}),"Fora do expediente"]})]})]}):W.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma unidade cadastrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:W.slice(0,8).map(t=>{const g=Math.max(4,Math.round(t.installed_month_brl/re*100));return e.jsxs(We,{children:[e.jsxs("div",{className:"top",children:[e.jsxs("span",{className:"u-name",children:[c(t.unit_name),t.is_24h?" (24h)":""]}),e.jsxs("span",{className:"u-val",children:[k(t.installed_month_brl),"/mês"]})]}),e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill-work",style:{width:`${g}%`}})}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[t.total_machines," PC(s) · ",t.total_network_devices," rede · ",Y(t.installed_watts)]}),e.jsxs("span",{children:[k(t.installed_hour_brl,3),"/h · ",k(t.installed_day_brl),"/dia"]})]})]},t.unit_id)})})})]}),e.jsxs(de,{children:[e.jsx(_e,{children:e.jsxs("div",{children:[e.jsx("h3",{children:x==="REAL"?"Unidades que mais consomem (real)":"Distribuição por unidade (hora / dia / mês)"}),e.jsxs("span",{className:"sub",children:["Tarifa base: ",k(v.effective_tariff_brl||1.125,3),"/kWh (",v.city_name||"Ipojuca - PE",")"]})]})}),e.jsx(Se,{children:W.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma unidade encontrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:W.slice(0,7).map(t=>{const g=x==="INSTALLED"?t.installed_month_brl:t.period_cost_brl>0?t.period_cost_brl:t.live_watts,m=Math.max(3,Math.round(g/re*100)),y=x==="REAL"&&t.period_kwh>0?t.after_hours_kwh/t.period_kwh:0,D=Math.max(0,m*(1-y)),J=Math.max(0,m*y),j=x==="INSTALLED"?t.top_installed_consumer:t.top_consumer;return e.jsxs(We,{children:[e.jsxs("div",{className:"top",children:[e.jsxs("span",{className:"u-name",children:[c(t.unit_name),t.is_24h&&e.jsx(ce,{$bg:"rgba(29,78,216,0.1)",$fg:"#1D4ED8",style:{marginLeft:6},children:"24h"})]}),e.jsx("span",{className:"u-val",children:x==="INSTALLED"?`${S(t.installed_month_kwh,1)} kWh/mês`:t.period_cost_brl>0?`${k(t.period_cost_brl)} (${S(t.period_kwh,2)} kWh)`:`${Y(t.live_watts)} agora`})]}),e.jsxs("div",{className:"track",children:[e.jsx("div",{className:"fill-work",style:{width:`${D}%`}}),J>.5&&e.jsx("div",{className:"fill-after",style:{width:`${J}%`}})]}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[c(t.neighborhood)," ·"," ",x==="INSTALLED"?`${t.total_machines} PC(s) + ${t.total_network_devices} rede`:`${t.online_machines}/${t.total_machines} PCs ligados · ${Y(t.live_watts)}`]}),e.jsx("span",{children:j?`Maior: ${j.name}`:"Sem equipamentos"})]})]},t.unit_id)})})})]})]}),e.jsxs(de,{"data-energy-units-table":"true",children:[e.jsx(_e,{children:e.jsxs("div",{children:[e.jsx("h3",{children:"Detalhamento energético por unidade"}),e.jsx("span",{className:"sub",children:x==="INSTALLED"?"Projeção de custo por hora, dia e mês com todos os equipamentos cadastrados na unidade":`Medição real acumulada nos últimos ${f===1?"24h":`${f} dias`} + potência atual ligada`})]})}),e.jsx(Me,{children:e.jsxs(Ge,{children:[e.jsx("thead",{children:x==="INSTALLED"?e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade / Bairro"}),e.jsx("th",{children:"Frota cadastrada"}),e.jsx("th",{children:"Regime"}),e.jsx("th",{className:"num",children:"Potência instalada"}),e.jsx("th",{className:"num",children:"Por hora"}),e.jsx("th",{className:"num",children:"Por dia"}),e.jsx("th",{className:"num",children:"Por mês"}),e.jsx("th",{children:"Maior consumidor"})]}):e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade / Bairro"}),e.jsx("th",{children:"Ligados agora"}),e.jsx("th",{className:"num",children:"Potência agora"}),e.jsxs("th",{className:"num",children:["Consumo (",f===1?"24h":`${f}d`,")"]}),e.jsxs("th",{className:"num",children:["Custo (",f===1?"24h":`${f}d`,")"]}),e.jsx("th",{className:"num",children:"Fora expediente"}),e.jsx("th",{children:"Maior consumidor"})]})}),e.jsx("tbody",{children:W.map(t=>{var m,y,D;const g=x==="INSTALLED"?t.top_installed_consumer:t.top_consumer;return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:c(t.unit_name)}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:c(t.neighborhood)})]}),x==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsxs("td",{children:[e.jsx("strong",{children:t.total_machines})," PC(s) · ",e.jsx("strong",{children:t.total_network_devices})," rede"]}),e.jsx("td",{children:e.jsx(ce,{$bg:t.is_24h?"rgba(29,78,216,0.1)":"rgba(45,106,79,0.1)",$fg:t.is_24h?"#1D4ED8":"#166534",children:t.is_24h?"24h · 30d/mês":`${(m=t.schedule)==null?void 0:m.work_start_hour}h–${(y=t.schedule)==null?void 0:y.work_end_hour}h (${(D=t.schedule)==null?void 0:D.days_per_month}d/mês)`})}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:Y(t.installed_watts)})}),e.jsxs("td",{className:"num",children:[e.jsx("div",{children:k(t.installed_hour_brl,3)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[S(t.installed_hour_kwh,3)," kWh"]})]}),e.jsxs("td",{className:"num",children:[e.jsx("div",{children:k(t.installed_day_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[S(t.installed_day_kwh,2)," kWh"]})]}),e.jsxs("td",{className:"num",children:[e.jsx("strong",{style:{color:"#166534"},children:k(t.installed_month_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[S(t.installed_month_kwh,1)," kWh"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("td",{children:[e.jsx("strong",{children:t.online_machines}),"/",t.total_machines," PCs ·"," ",e.jsx("strong",{children:t.online_network_devices}),"/",t.total_network_devices," rede"]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:Y(t.live_watts)})}),e.jsxs("td",{className:"num",children:[S(t.period_kwh,2)," kWh"]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:k(t.period_cost_brl)})}),e.jsxs("td",{className:"num",children:[e.jsx("span",{style:{color:t.after_hours_cost_brl>0?"#B45309":"#64748B",fontWeight:600},children:k(t.after_hours_cost_brl)}),t.after_hours_pct>0&&e.jsxs("div",{style:{fontSize:"0.67rem",color:"#B45309"},children:[S(t.after_hours_pct,1),"%"]})]})]}),e.jsx("td",{children:g?e.jsxs("span",{style:{fontSize:"0.74rem",fontWeight:600},children:[g.name," ",e.jsxs("span",{style:{fontFamily:"monospace",color:"#64748B",fontWeight:500},children:["(",Y(x==="INSTALLED"?g.installed_watts:g.live_watts),")"]})]}):e.jsx("span",{style:{color:"#94A3B8"},children:"—"})})]},t.unit_id)})})]})})]}),e.jsxs(de,{"data-energy-consumers-table":"true",children:[e.jsxs(_e,{children:[e.jsxs("div",{children:[e.jsxs("h3",{children:["Equipamentos que mais consomem energia (",F.length,")"]}),e.jsx("span",{className:"sub",children:"Identifique quais computadores, impressoras ou switches mais puxam potência e pesam na fatura"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[e.jsxs(bs,{children:[e.jsx("span",{className:"ico",children:e.jsx(Te,{size:13})}),e.jsx("input",{type:"text",placeholder:"Buscar máquina, CPU, unidade ou ativo...",value:M,onChange:t=>K(t.target.value)})]}),e.jsxs(Ue,{children:[e.jsx("button",{type:"button",className:O==="COST"?"active":"",onClick:()=>G("COST"),children:"Maior custo"}),e.jsx("button",{type:"button",className:O==="WATTS"?"active":"",onClick:()=>G("WATTS"),children:"Maior potência (W)"})]})]})]}),e.jsx(Me,{children:F.length===0?e.jsx("div",{style:{padding:28,textAlign:"center",fontSize:"0.8rem",color:"#64748B"},children:"Nenhum equipamento encontrado para os filtros aplicados."}):e.jsxs(Ge,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Equipamento / Hardware"}),e.jsx("th",{children:"Unidade & Setor"}),e.jsx("th",{children:"Perfil & Origem"}),e.jsx("th",{className:"num",children:x==="INSTALLED"?"Potência típica":"Potência agora"}),x==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsx("th",{className:"num",children:"Por hora"}),e.jsx("th",{className:"num",children:"Por dia"}),e.jsx("th",{className:"num",children:"Por mês"})]}):e.jsxs(e.Fragment,{children:[e.jsxs("th",{className:"num",children:["Consumo (",f===1?"24h":`${f}d`,")"]}),e.jsxs("th",{className:"num",children:["Custo (",f===1?"24h":`${f}d`,")"]}),e.jsx("th",{className:"num",children:"Fora expediente"})]})]})}),e.jsx("tbody",{children:F.slice(0,40).map(t=>{const g=t.asset_type==="MACHINE"&&N,m=t.power_plan==="HIGH_PERFORMANCE"||t.power_plan==="ULTIMATE";return e.jsxs("tr",{className:g?"clickable":"",onClick:()=>{g&&N(t.asset_id)},children:[e.jsx("td",{children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:9},children:[e.jsx("span",{style:{width:28,height:28,borderRadius:7,background:t.is_online?"rgba(45,106,79,0.1)":"rgba(100,116,139,0.1)",color:t.is_online?"#2D6A4F":"#64748B",display:"inline-flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:vs(t)}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontWeight:700,display:"flex",alignItems:"center",gap:6},children:[e.jsx("span",{children:t.name}),e.jsx(ce,{$bg:t.is_online?"rgba(31,122,84,0.11)":"rgba(100,116,139,0.12)",$fg:t.is_online?"#166534":"#475569",children:t.is_online?"Ligado":"Desligado"})]}),e.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[t.subtitle||"—",t.cpu_tdp_watts?` · TDP ${t.cpu_tdp_watts}W`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:c(t.unit_name)}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B",display:"flex",alignItems:"center",gap:3},children:t.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(es,{size:10})," ",c(t.sector_name)]}):"—"})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",gap:5,flexWrap:"wrap"},children:[e.jsx(ce,{$bg:"rgba(30,36,32,0.06)",$fg:"#334155",children:_s[t.inferred_chassis]||t.inferred_chassis}),m&&e.jsx(ce,{$bg:"rgba(217,119,6,0.14)",$fg:"#92400E",title:"Plano Windows em Alto Desempenho consome mais em ociosidade",children:fs[t.power_plan]})]}),e.jsx("div",{style:{fontSize:"0.68rem",color:"#64748B",marginTop:2},children:js[t.estimation_source]||t.estimation_source})]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:Y(x==="INSTALLED"?t.installed_watts:t.live_watts)})}),x==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsx("td",{className:"num",children:k(t.installed_hour_brl,3)}),e.jsx("td",{className:"num",children:k(t.installed_day_brl)}),e.jsxs("td",{className:"num",children:[e.jsx("strong",{style:{color:"#166534"},children:k(t.installed_month_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[S(t.installed_month_kwh,1)," kWh"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("td",{className:"num",children:[e.jsxs("div",{children:[S(t.period_kwh,2)," kWh"]}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[S(t.online_hours,1),"h ligado"]})]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:k(t.period_cost_brl)})}),e.jsx("td",{className:"num",children:e.jsx("span",{style:{color:t.after_hours_cost_brl>0?"#B45309":"#64748B",fontWeight:600},children:k(t.after_hours_cost_brl)})})]})]},`${t.asset_type}-${t.asset_id}`)})})]})})]})]})]})}const Ns=o.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Ss=o.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,$s=o.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,ks=o.div`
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
`,ws=o.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
`,As=o.button`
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
`,He=o.button`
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
`,Rs=o.div`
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
`,Ts=o.button`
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
`,Cs=o.div`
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
`,Ls=o.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,je=o.div`
  padding: 14px 16px;
  border-right: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 4px;

  &:last-child {
    border-right: none;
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
`,he=o.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  overflow: hidden;
`,fe=o.div`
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
`,pe=o.div`
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Ye=o.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
  gap: 10px;
`,ne=o.div`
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
`,Ds=o.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`,me=o.div`
  width: 100%;
  overflow-x: auto;
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: 8px;
`,xe=o.table`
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
`,Is=o.span`
  display: inline-block;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 700;
  margin: 0 4px 3px 0;
  background: ${({$tone:s})=>s==="crit"?"rgba(200, 30, 30, 0.11)":"rgba(217, 119, 6, 0.13)"};
  color: ${({$tone:s})=>s==="crit"?"#991B1B":"#92400E"};
`,Ps=o.div`
  padding: 9px 13px;
  border-radius: 7px;
  font-size: 0.77rem;
  font-weight: 600;
  background: ${({$err:s})=>s?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.10)"};
  color: ${({$err:s})=>s?"#991B1B":"#166534"};
  border: 1px solid ${({$err:s})=>s?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,zs=[{key:"SLA",label:"1. SLA & Disponibilidade"},{key:"ENERGY",label:"2. Consumo de Energia"},{key:"PRINTING",label:"3. Auditoria de Impressões (LGPD)"},{key:"INVENTORY",label:"4. Inventário Crítico & Produtividade TI"}];function L(s,r=2){return Number(s||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:r,maximumFractionDigits:r})}function q(s,r=1){return Number(s||0).toLocaleString("pt-BR",{minimumFractionDigits:r,maximumFractionDigits:r})}function Ee(s){if(!s)return"—";const r=new Date(s);return Number.isNaN(r.getTime())?String(s):r.toLocaleDateString("pt-BR",{timeZone:"America/Recife"})}function as(s){if(!s)return"—";const r=new Date(s);return Number.isNaN(r.getTime())?String(s):r.toLocaleString("pt-BR",{timeZone:"America/Recife"})}function E(s){return String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Os(s,r){var O,G,b,X;const _=new Set(r),T=s.sla||{},N=s.energy||{},I=s.printing||{},w=s.inventory_support||{},P=(s.by_unit_consolidated||[]).map(l=>`<tr>
        <td><strong>${E(c(l.unit_name))}</strong></td>
        <td>${E(c(l.neighborhood))}</td>
        <td class="num">${l.online_machines}/${l.total_machines}</td>
        <td class="num">${l.online_network_devices}/${l.total_network_devices}</td>
        <td class="num">${q(l.availability_pct,1)}%</td>
        <td class="num">${E(L(l.energy_real_brl))}</td>
        <td class="num">${E(L(l.energy_installed_month_brl))}</td>
        <td class="num">${Number(l.printed_pages||0).toLocaleString("pt-BR")}</td>
        <td class="num">${l.open_alerts}</td>
      </tr>`).join(""),f=_.has("SLA")?`<section class="block">
        <h2>1. SLA, Disponibilidade e Consolidado por Unidade</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Disponibilidade Geral</span><strong>${q(T.overall_availability_pct,1)}%</strong></div>
          <div class="kpi"><span>PCs Online / Total</span><strong>${T.online_machines||0} / ${T.total_machines||0}</strong></div>
          <div class="kpi"><span>Ativos de Rede Online</span><strong>${T.online_network_devices||0} / ${T.total_network_devices||0}</strong></div>
          <div class="kpi"><span>Alertas Abertos / Inativos &gt;24h</span><strong>${T.open_alerts||0} / ${T.inactive_24h_count||0}</strong></div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Unidade</th><th>Bairro</th><th class="num">PCs</th><th class="num">Rede</th><th class="num">Disp.</th>
              <th class="num">Energia Real</th><th class="num">Frota / Mês</th><th class="num">Páginas</th><th class="num">Alertas</th>
            </tr>
          </thead>
          <tbody>${P||'<tr><td colspan="9">Sem unidades no filtro.</td></tr>'}</tbody>
        </table>
      </section>`:"",V=(N.top_consumers||[]).slice(0,12).map(l=>`<tr>
        <td><strong>${E(c(l.name))}</strong></td>
        <td>${E(c(l.unit_name))}</td>
        <td>${E(l.asset_type==="MACHINE"?l.chassis_type||"PC":l.device_type||"Rede")}</td>
        <td class="num">${Math.round(Number(l.live_watts||0))} W</td>
        <td class="num">${q(l.period_kwh,2)} kWh</td>
        <td class="num">${E(L(l.period_cost_brl))}</td>
      </tr>`).join(""),U=_.has("ENERGY")?`<section class="block">
        <h2>2. Consumo de Energia Elétrica (${E(N.city_name||"Ipojuca - PE")} · ${E(N.utility_provider||"Neoenergia Pernambuco")})</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Consumo Real (Ligados)</span><strong>${q(N.real_kwh,2)} kWh (${E(L(N.real_cost_brl))})</strong></div>
          <div class="kpi"><span>Fora do Expediente</span><strong>${E(L(N.after_hours_cost_brl))}</strong></div>
          <div class="kpi"><span>Frota Instalada (Dia / Mês)</span><strong>${E(L(N.installed_day_brl))} / ${E(L(N.installed_month_brl))}</strong></div>
          <div class="kpi"><span>Tarifa Efetiva / CO₂</span><strong>${E(L(N.effective_tariff_brl,3))}/kWh · ${q(N.co2_kg,2)} kg</strong></div>
        </div>
        <table>
          <thead><tr><th>Equipamento</th><th>Unidade</th><th>Tipo</th><th class="num">Potência</th><th class="num">kWh Período</th><th class="num">Custo Real</th></tr></thead>
          <tbody>${V||'<tr><td colspan="6">Sem registros energéticos no período.</td></tr>'}</tbody>
        </table>
      </section>`:"",$=(I.by_printer||[]).slice(0,15).map(l=>`<tr>
        <td><strong>${E(c(l.name))}</strong></td>
        <td>${E(c(l.unit_name))}</td>
        <td>${E(l.address)}</td>
        <td class="num">${l.min_toner_pct!==null&&l.min_toner_pct!==void 0?`${l.min_toner_pct}%`:"—"}</td>
        <td class="num">${l.jobs_count}</td>
        <td class="num"><strong>${Number(l.pages_total||0).toLocaleString("pt-BR")}</strong></td>
      </tr>`).join(""),z=(I.by_user||[]).slice(0,15).map(l=>`<tr>
        <td><strong>${E(l.user_name)}</strong></td>
        <td>${E((l.machines||[]).join(", ")||"—")}</td>
        <td class="num">${l.jobs_count}</td>
        <td class="num"><strong>${Number(l.pages_total||0).toLocaleString("pt-BR")}</strong></td>
      </tr>`).join(""),h=_.has("PRINTING")?`<section class="block">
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
          <tbody>${$||'<tr><td colspan="6">Sem impressões auditadas no período.</td></tr>'}</tbody>
        </table>
        <h3>Por Usuário</h3>
        <table>
          <thead><tr><th>Usuário</th><th>Estações</th><th class="num">Trabalhos</th><th class="num">Páginas</th></tr></thead>
          <tbody>${z||'<tr><td colspan="4">Sem impressões por usuário no período.</td></tr>'}</tbody>
        </table>
      </section>`:"",M=(w.critical_machines||[]).slice(0,20).map(l=>`<tr>
        <td><strong>${E(l.hostname)}</strong></td>
        <td>${E(c(l.unit_name))}</td>
        <td class="num">${l.ram_gb} GB</td>
        <td class="num">${l.disk_usage_pct}%</td>
        <td>${E((l.hardware_flags||[]).join(" · "))}</td>
      </tr>`).join(""),K=_.has("INVENTORY")?`<section class="block">
        <h2>4. Inventário Crítico &amp; Produtividade da Equipe de TI</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Acessos Remotos RustDesk</span><strong>${w.remote_sessions_count||0}</strong></div>
          <div class="kpi"><span>Tarefas Remotas / Chat TI</span><strong>${w.remote_tasks_count||0} / ${w.chat_messages_count||0}</strong></div>
          <div class="kpi"><span>Desligamentos Auto / Adiamentos</span><strong>${w.auto_shutdowns_count||0} / ${w.user_defers_count||0}</strong></div>
          <div class="kpi"><span>Estações com Alerta Hardware</span><strong>${w.critical_hardware_count||0}</strong></div>
        </div>
        <table>
          <thead><tr><th>Estação</th><th>Unidade</th><th class="num">RAM</th><th class="num">Disco</th><th>Pontos de Atenção</th></tr></thead>
          <tbody>${M||'<tr><td colspan="5">Nenhuma estação com hardware crítico detectado.</td></tr>'}</tbody>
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
      <div class="sub">Prefeitura do Ipojuca · Secretaria Municipal de Saúde · Escopo: <strong>${E(c((O=s.filters)==null?void 0:O.scope_label))}</strong></div>
    </div>
    <div class="meta">
      <div><strong>Período:</strong> ${E((G=s.period)==null?void 0:G.label)} (${E(Ee((b=s.period)==null?void 0:b.start_iso))} a ${E(Ee((X=s.period)==null?void 0:X.end_iso))})</div>
      <div><strong>Emitido em:</strong> ${E(as(s.generated_at))}</div>
      <div><strong>Responsável:</strong> ${E(s.generated_by)}</div>
    </div>
  </header>
  ${f}
  ${U}
  ${h}
  ${K}
  <footer>
    <span>Documento institucional gerado pelo Pulso RMM · Conformidade LGPD (sem coleta de conteúdo/títulos de documentos).</span>
    <span>Prefeitura do Ipojuca - PE</span>
  </footer>
</body>
</html>`}function Bs({token:s,units:r=[]}){var F,te,Z,re,H,ie;const[_,T]=d.useState("30D"),[N,I]=d.useState(""),[w,x]=d.useState(""),[P,f]=d.useState("ALL"),[V,U]=d.useState("ALL"),[$,z]=d.useState(["SLA","ENERGY","PRINTING","INVENTORY"]),[h,M]=d.useState(null),[K,O]=d.useState(!0),[G,b]=d.useState(!1),[X,l]=d.useState(null),le=d.useMemo(()=>{const n=new Set;for(const a of r)a.neighborhood&&n.add(c(a.neighborhood));return[...n].sort((a,i)=>a.localeCompare(i,"pt-BR"))},[r]),Q=d.useMemo(()=>P==="ALL"?r:r.filter(n=>c(n.neighborhood||"").toLowerCase()===P.toLowerCase()),[r,P]),se=d.useCallback(async()=>{if(s){O(!0),l(null);try{const n=await ue.getExecutiveReport(s,{preset:_,startDate:_==="CUSTOM"?N:null,endDate:_==="CUSTOM"?w:null,unitId:V,neighborhood:P});M(n)}catch(n){l({err:!0,text:n.message||"Falha ao consolidar relatório executivo."})}finally{O(!1)}}},[s,_,N,w,V,P]);d.useEffect(()=>{_==="CUSTOM"&&(!N||!w)||se()},[se,_,N,w]);function oe(n){z(a=>a.includes(n)?a.length===1?a:a.filter(i=>i!==n):[...a,n])}async function ae(){if(!(!s||G)){b(!0),l(null);try{const{blob:n,filename:a}=await ue.downloadExecutiveReportXlsx(s,{preset:_,startDate:_==="CUSTOM"?N:null,endDate:_==="CUSTOM"?w:null,unitId:V,neighborhood:P,sections:$}),i=window.URL.createObjectURL(n),u=document.createElement("a");u.href=i,u.download=a,document.body.appendChild(u),u.click(),u.remove(),setTimeout(()=>window.URL.revokeObjectURL(i),5e3),l({err:!1,text:`Planilha Excel (${a}) gerada e registrada na trilha de auditoria.`})}catch(n){l({err:!0,text:n.message||"Falha ao exportar Excel (.xlsx)."})}finally{b(!1)}}}async function C(){var i,u;if(!h)return;l(null);try{await ue.auditExecutiveReportExport(s,{format:"PDF",preset:((i=h.period)==null?void 0:i.preset)||_,scope:((u=h.filters)==null?void 0:u.scope_label)||"Rede completa",sections:$})}catch{}const n=Os(h,$),a=window.open("","_blank","width=960,height=760");if(!a){l({err:!0,text:"Permita pop-ups no navegador para abrir a visualização de impressão PDF A4."});return}a.document.open(),a.document.write(n),a.document.close(),a.focus(),setTimeout(()=>{try{a.print()}catch{}},350),l({err:!1,text:"Relatório A4 institucional pronto para salvar em PDF (registrado em auditoria)."})}const R=(h==null?void 0:h.sla)||{},v=(h==null?void 0:h.energy)||{},B=(h==null?void 0:h.printing)||{},A=(h==null?void 0:h.inventory_support)||{},W=(h==null?void 0:h.by_unit_consolidated)||[];return e.jsxs(Ns,{"data-executive-reports":"true",children:[e.jsxs(Ss,{children:[e.jsxs($s,{children:[e.jsxs(ks,{children:[e.jsxs("label",{children:["Período",e.jsxs("select",{"data-report-filter":"preset",value:_,onChange:n=>T(n.target.value),children:[e.jsx("option",{value:"TODAY",children:"Últimas 24 horas"}),e.jsx("option",{value:"7D",children:"Últimos 7 dias"}),e.jsx("option",{value:"30D",children:"Últimos 30 dias"}),e.jsx("option",{value:"CURRENT_MONTH",children:"Mês atual"}),e.jsx("option",{value:"PREVIOUS_MONTH",children:"Mês anterior"}),e.jsx("option",{value:"CUSTOM",children:"Personalizado"})]})]}),_==="CUSTOM"&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Data inicial",e.jsx("input",{type:"date",value:N,onChange:n=>I(n.target.value)})]}),e.jsxs("label",{children:["Data final",e.jsx("input",{type:"date",value:w,onChange:n=>x(n.target.value)})]})]}),e.jsxs("label",{children:["Bairro / Distrito",e.jsxs("select",{"data-report-filter":"neighborhood",value:P,onChange:n=>{f(n.target.value),U("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todos os bairros"}),le.map(n=>e.jsx("option",{value:n,children:n},n))]})]}),e.jsxs("label",{children:["Unidade de saúde",e.jsxs("select",{"data-report-filter":"unit",value:V,onChange:n=>U(n.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",Q.length,")"]}),Q.map(n=>e.jsx("option",{value:n.id,children:c(n.name)},n.id))]})]})]}),e.jsxs(ws,{children:[e.jsx(He,{type:"button",onClick:se,disabled:K,title:"Recarregar relatório",children:e.jsx(Ie,{size:14})}),e.jsxs(He,{type:"button","data-report-export":"PDF",disabled:!h||K,onClick:C,children:[e.jsx(Ce,{size:14}),e.jsx("span",{children:"Exportar PDF (A4)"})]}),e.jsxs(As,{type:"button","data-report-export":"XLSX",disabled:!h||K||G,onClick:ae,children:[e.jsx(De,{size:14}),e.jsx("span",{children:G?"Gerando Excel...":"Exportar Excel (.xlsx)"})]})]})]}),e.jsxs(Rs,{children:[e.jsx("span",{className:"sec-title",children:"Seções incluídas no relatório:"}),zs.map(n=>{const a=$.includes(n.key);return e.jsxs(Ts,{type:"button","data-report-section":n.key,$active:a,onClick:()=>oe(n.key),children:[e.jsx("span",{children:a?"✓":"+"}),e.jsx("span",{children:n.label})]},n.key)})]})]}),X&&e.jsx(Ps,{$err:X.err,children:X.text}),K&&!h?e.jsx(he,{children:e.jsx(pe,{children:e.jsx("span",{style:{fontSize:"0.82rem",color:"#64748B"},children:"Consolidando indicadores executivos da Secretaria de Saúde..."})})}):h?e.jsxs(e.Fragment,{children:[e.jsxs(Cs,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:["Relatório Executivo — ",c((F=h.filters)==null?void 0:F.scope_label)]}),e.jsxs("p",{children:["Período: ",e.jsx("strong",{children:(te=h.period)==null?void 0:te.label})," (",Ee((Z=h.period)==null?void 0:Z.start_iso)," a"," ",Ee((re=h.period)==null?void 0:re.end_iso),") · ",((H=h.filters)==null?void 0:H.units_count)||0," unidade(s) consolidada(s)"]})]}),e.jsxs("div",{className:"meta-right",children:[e.jsxs("span",{children:["Emitido por ",e.jsx("strong",{children:c(h.generated_by)})]}),e.jsx("span",{children:as(h.generated_at)})]})]}),e.jsxs(Ls,{children:[e.jsxs(je,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Disponibilidade Geral"]}),e.jsxs("span",{className:"k-val",children:[q(R.overall_availability_pct,1),"%"]}),e.jsxs("span",{className:"k-sub",children:[R.online_machines||0,"/",R.total_machines||0," PCs · ",R.online_network_devices||0,"/",R.total_network_devices||0," Rede"]})]}),e.jsxs(je,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Energia Real / Frota Mês"]}),e.jsx("span",{className:"k-val",children:L(v.real_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[q(v.real_kwh,1)," kWh · Frota: ",L(v.installed_month_brl),"/mês"]})]}),e.jsxs(je,{$dot:"#7C3AED",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Páginas Impressas (LGPD)"]}),e.jsx("span",{className:"k-val",children:Number(B.total_pages||0).toLocaleString("pt-BR")}),e.jsxs("span",{className:"k-sub",children:[B.total_jobs||0," trabalho(s) · ",B.unique_users||0," usuário(s)"]})]}),e.jsxs(je,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Produtividade TI & Críticos"]}),e.jsx("span",{className:"k-val",children:(A.remote_sessions_count||0)+(A.remote_tasks_count||0)+(A.chat_messages_count||0)}),e.jsxs("span",{className:"k-sub",children:[A.critical_hardware_count||0," estação(ões) com alerta de hardware"]})]})]}),$.includes("SLA")&&e.jsxs(he,{"data-report-preview":"SLA",children:[e.jsxs(fe,{children:[e.jsxs("h3",{children:[e.jsx(Le,{size:15})," 1. SLA, Disponibilidade e Consolidado por Unidade"]}),e.jsxs("span",{className:"tag",children:[R.open_alerts||0," alerta(s) aberto(s) · ",R.inactive_24h_count||0," inativo(s) >24h"]})]}),e.jsx(pe,{children:e.jsx(me,{children:e.jsxs(xe,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade de saúde"}),e.jsx("th",{children:"Bairro"}),e.jsx("th",{className:"num",children:"PCs Online"}),e.jsx("th",{className:"num",children:"Rede Online"}),e.jsx("th",{className:"num",children:"Disp."}),e.jsx("th",{className:"num",children:"Energia Real"}),e.jsx("th",{className:"num",children:"Frota / Mês"}),e.jsx("th",{className:"num",children:"Páginas"}),e.jsx("th",{className:"num",children:"Alertas"})]})}),e.jsx("tbody",{children:W.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:9,style:{textAlign:"center",color:"#64748B",padding:18},children:"Nenhuma unidade encontrada para o filtro selecionado."})}):W.map(n=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:c(n.unit_name)}),e.jsx("td",{style:{color:"#64748B"},children:c(n.neighborhood)}),e.jsxs("td",{className:"num",children:[n.online_machines,"/",n.total_machines]}),e.jsxs("td",{className:"num",children:[n.online_network_devices,"/",n.total_network_devices]}),e.jsxs("td",{className:"num",style:{fontWeight:700,color:n.availability_pct>=90?"#166534":"#B45309"},children:[q(n.availability_pct,1),"%"]}),e.jsx("td",{className:"num",children:L(n.energy_real_brl)}),e.jsx("td",{className:"num",children:L(n.energy_installed_month_brl)}),e.jsx("td",{className:"num",children:Number(n.printed_pages||0).toLocaleString("pt-BR")}),e.jsx("td",{className:"num",children:n.open_alerts})]},n.unit_id))})]})})})]}),$.includes("ENERGY")&&e.jsxs(he,{"data-report-preview":"ENERGY",children:[e.jsxs(fe,{children:[e.jsxs("h3",{children:[e.jsx(Ne,{size:15})," 2. Consumo de Energia Elétrica (Real + Projeção da Frota Instalada)"]}),e.jsxs("span",{className:"tag",children:[c(v.city_name)," · ",L(v.effective_tariff_brl,3),"/kWh"]})]}),e.jsxs(pe,{children:[e.jsxs(Ye,{children:[e.jsxs(ne,{children:[e.jsx("span",{className:"ms-lbl",children:"Potência Instantânea"}),e.jsxs("strong",{className:"ms-val",children:[Math.round(Number(v.live_watts||0))," W"]}),e.jsx("span",{className:"ms-hint",children:"Equipamentos online agora"})]}),e.jsxs(ne,{children:[e.jsxs("span",{className:"ms-lbl",children:["Consumo Real (",(ie=h.period)==null?void 0:ie.label,")"]}),e.jsx("strong",{className:"ms-val",children:L(v.real_cost_brl)}),e.jsxs("span",{className:"ms-hint",children:[q(v.real_kwh,2)," kWh · ",q(v.co2_kg,2)," kg CO₂"]})]}),e.jsxs(ne,{children:[e.jsx("span",{className:"ms-lbl",children:"Gasto Fora do Expediente"}),e.jsx("strong",{className:"ms-val",children:L(v.after_hours_cost_brl)}),e.jsxs("span",{className:"ms-hint",children:["Economia potencial: ",L(v.estimated_monthly_savings_brl),"/mês"]})]}),e.jsxs(ne,{children:[e.jsx("span",{className:"ms-lbl",children:"Frota Instalada (Hora / Dia / Mês)"}),e.jsxs("strong",{className:"ms-val",children:[L(v.installed_month_brl),"/mês"]}),e.jsxs("span",{className:"ms-hint",children:[L(v.installed_hour_brl),"/h · ",L(v.installed_day_brl),"/dia"]})]})]}),(v.top_consumers||[]).length>0&&e.jsx(me,{children:e.jsxs(xe,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Top Consumidores (PCs e Ativos de Rede)"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{children:"Categoria"}),e.jsx("th",{className:"num",children:"Potência"}),e.jsx("th",{className:"num",children:"kWh Período"}),e.jsx("th",{className:"num",children:"Custo Real"})]})}),e.jsx("tbody",{children:v.top_consumers.slice(0,10).map((n,a)=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:c(n.name)}),e.jsx("td",{style:{color:"#64748B"},children:c(n.unit_name)}),e.jsx("td",{children:n.asset_type==="MACHINE"?n.chassis_type||"PC":n.device_type||"Rede"}),e.jsxs("td",{className:"num",children:[Math.round(Number(n.live_watts||0))," W"]}),e.jsx("td",{className:"num",children:q(n.period_kwh,2)}),e.jsx("td",{className:"num",style:{fontWeight:700},children:L(n.period_cost_brl)})]},`${n.asset_type}-${n.id||a}`))})]})})]})]}),$.includes("PRINTING")&&e.jsxs(he,{"data-report-preview":"PRINTING",children:[e.jsxs(fe,{children:[e.jsxs("h3",{children:[e.jsx(Ce,{size:15})," 3. Auditoria de Impressões por Impressora e Usuário"]}),e.jsxs("span",{className:"tag",children:[e.jsx(cs,{size:11,style:{verticalAlign:"middle",marginRight:4}}),"LGPD · Sem coleta de títulos de documentos"]})]}),e.jsx(pe,{children:e.jsxs(Ds,{children:[e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:"0.75rem",fontWeight:700,marginBottom:6,color:"#475569"},children:["Ranking por Impressora (",(B.by_printer||[]).length,")"]}),e.jsx(me,{children:e.jsxs(xe,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Impressora"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{className:"num",children:"Toner"}),e.jsx("th",{className:"num",children:"Páginas"})]})}),e.jsx("tbody",{children:(B.by_printer||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:4,style:{textAlign:"center",color:"#64748B",padding:14},children:"Sem impressões registradas no período."})}):B.by_printer.slice(0,10).map((n,a)=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:c(n.name)}),e.jsx("td",{style:{color:"#64748B"},children:c(n.unit_name)}),e.jsx("td",{className:"num",children:n.min_toner_pct!==null&&n.min_toner_pct!==void 0?`${n.min_toner_pct}%`:"—"}),e.jsx("td",{className:"num",style:{fontWeight:700},children:Number(n.pages_total||0).toLocaleString("pt-BR")})]},`${n.device_id||n.name}-${a}`))})]})})]}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:"0.75rem",fontWeight:700,marginBottom:6,color:"#475569"},children:["Ranking por Usuário (",(B.by_user||[]).length,")"]}),e.jsx(me,{children:e.jsxs(xe,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Usuário"}),e.jsx("th",{children:"Estações"}),e.jsx("th",{className:"num",children:"Trab."}),e.jsx("th",{className:"num",children:"Páginas"})]})}),e.jsx("tbody",{children:(B.by_user||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:4,style:{textAlign:"center",color:"#64748B",padding:14},children:"Sem usuários auditados no período."})}):B.by_user.slice(0,10).map(n=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:n.user_name}),e.jsx("td",{style:{color:"#64748B"},children:(n.machines||[]).join(", ")||"—"}),e.jsx("td",{className:"num",children:n.jobs_count}),e.jsx("td",{className:"num",style:{fontWeight:700},children:Number(n.pages_total||0).toLocaleString("pt-BR")})]},n.user_name))})]})})]})]})})]}),$.includes("INVENTORY")&&e.jsxs(he,{"data-report-preview":"INVENTORY",children:[e.jsxs(fe,{children:[e.jsxs("h3",{children:[e.jsx(ss,{size:15})," 4. Inventário Crítico & Produtividade da Equipe de TI"]}),e.jsxs("span",{className:"tag",children:[e.jsx(ts,{size:11,style:{verticalAlign:"middle",marginRight:4}}),A.total_machines||0," estação(ões) no escopo"]})]}),e.jsxs(pe,{children:[e.jsxs(Ye,{children:[e.jsxs(ne,{children:[e.jsx("span",{className:"ms-lbl",children:"Acessos Remotos (RustDesk)"}),e.jsx("strong",{className:"ms-val",children:A.remote_sessions_count||0}),e.jsx("span",{className:"ms-hint",children:"Sessões iniciadas no período"})]}),e.jsxs(ne,{children:[e.jsx("span",{className:"ms-lbl",children:"Tarefas Remotas Executadas"}),e.jsx("strong",{className:"ms-val",children:A.remote_tasks_count||0}),e.jsx("span",{className:"ms-hint",children:"Manutenções e scripts assinados"})]}),e.jsxs(ne,{children:[e.jsx("span",{className:"ms-lbl",children:"Atendimentos via Chat TI"}),e.jsx("strong",{className:"ms-val",children:A.chat_messages_count||0}),e.jsx("span",{className:"ms-hint",children:"Mensagens trocadas com unidades"})]}),e.jsxs(ne,{children:[e.jsx("span",{className:"ms-lbl",children:"Desligamentos Auto / Adiamentos"}),e.jsxs("strong",{className:"ms-val",children:[A.auto_shutdowns_count||0," / ",A.user_defers_count||0]}),e.jsx("span",{className:"ms-hint",children:"Política fora do expediente"})]})]}),e.jsx(me,{children:e.jsxs(xe,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsxs("th",{children:["Estações com Pontos de Atenção (",(A.critical_machines||[]).length,")"]}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{className:"num",children:"RAM"}),e.jsx("th",{className:"num",children:"Disco"}),e.jsx("th",{children:"Alertas de Hardware / Energia"})]})}),e.jsx("tbody",{children:(A.critical_machines||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:5,style:{textAlign:"center",color:"#166534",padding:14,fontWeight:600},children:"Nenhuma estação com disco cheio, RAM crítica ou temperatura elevada neste escopo."})}):A.critical_machines.slice(0,15).map(n=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:n.hostname}),e.jsx("td",{style:{color:"#64748B"},children:c(n.unit_name)}),e.jsxs("td",{className:"num",children:[n.ram_gb," GB"]}),e.jsxs("td",{className:"num",children:[n.disk_usage_pct,"%"]}),e.jsx("td",{children:(n.hardware_flags||[]).map(a=>e.jsx(Is,{$tone:a.includes("Disco")||a.includes("Temperatura")?"crit":"warn",children:a},a))})]},n.id))})]})})]})]})]}):null]})}const Us=o.div`
  max-width: 1380px;
  margin: 0 auto;
  padding: 24px 28px 44px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  color: ${({theme:s})=>s.colors.textPrimary};
`,Fs=o.div`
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
`,qe=o.button`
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
`,Ws=o.div`
  display: flex;
  align-items: center;
  gap: 20px;
  border-bottom: 1px solid ${({theme:s})=>s.colors.borderSubtle};
`,ye=o.button`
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
`,Ms=o.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,ve=o.div`
  padding: 14px 18px;
  border-right: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 4px;

  &:last-child {
    border-right: none;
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
`,Ve=o.div`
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
`,Gs=o.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.sm};
  padding: 3px;
`,Hs=o.button`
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
`,Ke=o.div`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  overflow: hidden;
`,Xe=o.div`
  width: 100%;
  overflow-x: auto;
`,Qe=o.table`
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
`,$e=o.span`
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
`,Ys=o.button`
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
`,ke=o.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:s})=>s.colors.textSecondary};
  font-size: 0.82rem;
`;function we(s){if(!s)return"—";const r=new Date(s);return Number.isNaN(r.getTime())?"—":r.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"})}const Ae={AUTH_LOGIN_SUCCESS:"Login realizado",AUTH_LOGIN_FAILED:"Tentativa de login negada",AUTH_LOGOUT:"Logout realizado",AUTH_PASSWORD_CHANGED:"Senha própria alterada",AUTH_PASSWORD_CHANGE_FAILED:"Falha na troca de senha",USER_CREATED:"Usuário criado",USER_UPDATED:"Usuário editado",USER_PASSWORD_RESET:"Senha redefinida (Admin)",USER_DELETED:"Usuário excluído",REMOTE_TASK_DISPATCHED:"Ação remota enviada",REMOTE_TASK_RESULT:"Retorno de ação remota",REMOTE_TASK_DISPATCH_ERROR:"Erro ao despachar ação",MANUAL_TELEMETRY_REFRESH:"Coleta manual de telemetria",AGENT_OTA_UPDATE_REQUESTED:"Atualização OTA enviada",AGENT_OTA_UPDATE_ALL_REQUESTED:"Atualização OTA global",AGENT_INSTALLER_DOWNLOADED:"Instalador baixado",AGENT_AUTO_ENROLLED:"Estação cadastrada",AGENT_REBOUND:"Reassociação de hardware",AGENT_REVOKED:"Agente revogado",AGENT_UNREVOKED:"Agente reativado",AGENT_DISCONNECTED:"Agente desconectado",AGENT_AUTH_FAILED:"Auth de agente recusada",AGENT_MESSAGE_SENT:"Mensagem enviada (TI)",AGENT_MESSAGE_RECEIVED:"Mensagem recebida (PC)",AGENT_MESSAGES_ACKNOWLEDGED:"Conversa marcada como atendida",MACHINE_RELOCATED:"Estação movida",MACHINE_DELETED:"Estação removida",UNIT_CREATED:"Unidade criada",UNIT_UPDATED:"Unidade editada",UNIT_DELETED:"Unidade excluída",UNIT_CORPORATE_TEMPLATE_APPLIED:"Planta empresarial (2 andares) aplicada",UNIT_LAYOUT_REORGANIZED:"Corredores da planta reorganizados",SECTOR_CREATED:"Setor criado",SECTOR_UPDATED:"Setor editado",SECTOR_DELETED:"Setor excluído",SECURITY_BLOCKED_ARBITRARY_COMMAND:"Comando livre bloqueado",SECURITY_BLOCKED_UNKNOWN_TASK:"Tarefa desconhecida bloqueada",SECURITY_BLOCKED_INSUFFICIENT_ROLE:"Ação bloqueada (RBAC)",SECURITY_BLOCKED_TASK_RESULT_SPOOF:"Spoof de tarefa bloqueado",SECURITY_BLOCKED_ACTIVE_AGENT_REBIND:"Rebind ativo bloqueado",HARDWARE_KEY_CONFLICT:"Conflito de hardware",NETWORK_DEVICE_IP_CHANGED:"IP DHCP atualizado automaticamente",ENERGY_SETTINGS_UPDATED:"Tarifa de energia atualizada",UNIT_ENERGY_SETTINGS_UPDATED:"Regime 24h/expediente da unidade atualizado",MACHINE_ENERGY_CALIBRATED:"Potência (W) da estação calibrada",NETDEV_ENERGY_CALIBRATED:"Potência (W) do ativo calibrada",EXECUTIVE_REPORT_EXPORTED:"Relatório executivo exportado",POWER_SCHEDULE_CREATED:"Agenda de desligamento criada",POWER_SCHEDULE_UPDATED:"Agenda de desligamento atualizada",POWER_SCHEDULE_DELETED:"Agenda de desligamento removida",AGENT_POWER_SCHEDULED_SHUTDOWN:"Desligamento automático executado",AGENT_POWER_USER_DEFERRED:"Desligamento adiado pelo usuário"};function Ze(s){let r=String(s??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(r)&&(r=`'${r}`),`"${r.replace(/"/g,'""')}"`}function Je(s=""){const r=String(s).toUpperCase();return r.startsWith("SECURITY_")||r.includes("FAILED")||r.includes("REVOKED")||r.includes("CONFLICT")||r.includes("ERROR")?{category:"SECURITY",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"}:r.startsWith("REMOTE_TASK")||r.startsWith("AGENT_OTA")||r==="MANUAL_TELEMETRY_REFRESH"||r.startsWith("AGENT_MESSAGE")?{category:"TASKS",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"}:r.startsWith("USER_")||r.startsWith("AUTH_")?{category:"USERS",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"}:{category:"INFRA",color:"#475569",bg:"rgba(100, 116, 139, 0.11)"}}function Re(s){if(!s)return"—";let r=s;if(typeof s=="string")try{r=JSON.parse(s)}catch{return s.slice(0,160)}if(typeof r!="object"||r===null)return String(r);if(r.task_title&&r.output_summary)return`${r.task_title} (${r.status||"OK"}): ${String(r.output_summary).slice(0,160)}`;if(r.task_title&&r.task_code)return`${r.task_title} (${r.task_code}) · ${r.task_id||""}`.replace(/\s*·\s*$/,"");const _=Object.entries(r).filter(([,T])=>T!=null&&T!=="").slice(0,5).map(([T,N])=>{const I=typeof N=="object"?JSON.stringify(N):String(N);return`${T}: ${I}`});return _.length>0?_.join(" · "):"—"}function Vs({token:s,units:r=[],allMachines:_=[],alerts:T=[],networkAlerts:N=[],currentUser:I,latestAuditEvent:w=null,energySyncNonce:x=0,onOpenMachineInMap:P,onOpenEnergySettings:f,onOpenPowerSchedules:V,onRefreshFleet:U}){const $=(I==null?void 0:I.role)==="ADMIN_N2",[z,h]=d.useState("ALERTS"),[M,K]=d.useState(""),[O,G]=d.useState("ALL"),[b,X]=d.useState("ALL"),[l,le]=d.useState("ALL"),[Q,se]=d.useState([]),[oe,ae]=d.useState(!1),[C,R]=d.useState(""),[v,B]=d.useState(""),[A,W]=d.useState("ALL"),F=d.useCallback(async({silent:a=!1}={})=>{if(!(!s||!$)){a||ae(!0),R("");try{const i=await ue.getAuditLogs(s);se(i.logs||[])}catch(i){R((i==null?void 0:i.message)||"Não foi possível carregar a trilha de auditoria.")}finally{a||ae(!1)}}},[s,$]);d.useEffect(()=>{$&&F()},[$,F]),d.useEffect(()=>{if(!$||z!=="AUDIT")return;F({silent:Q.length>0});const a=setInterval(()=>{F({silent:!0})},1e4);return()=>clearInterval(a)},[$,z,F]),d.useEffect(()=>{!$||!w||!w.id||se(a=>a.some(i=>Number(i.id)===Number(w.id))?a:[w,...a].slice(0,250))},[$,w]);const te=d.useMemo(()=>{const a=Date.now(),i=_.map(p=>{const t=p.health_status==="OFFLINE",g=p.last_seen_at?Math.max(0,Math.floor((a-new Date(p.last_seen_at).getTime())/1e3)):0,m=Math.max(0,Math.floor(Number(p.idle_seconds||0))),y=t?g:m;return y<86400||T.some(J=>Number(J.machine_id)===Number(p.id)&&J.metric_name==="INACTIVITY_24H"&&J.status!=="RESOLVED")?null:{id:`live-inact-${p.id}`,machine_id:p.id,unit_id:p.unit_id,hostname:p.hostname,unit_name:p.unit_name||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"OPEN",message:t?`Estação sem comunicação há mais de 24h (${Math.floor(y/3600)}h).`:`Estação ligada sem interação há mais de 24h (${Math.floor(y/3600)}h).`,created_at:p.last_seen_at||new Date().toISOString()}}).filter(Boolean),u=(N||[]).map(p=>({id:`net-${p.id}`,machine_id:null,network_device_id:p.device_id,unit_id:p.unit_id,hostname:`${p.device_name||"Ativo de Rede"} (${p.device_ip||"LAN"})`,unit_name:p.unit_name||"",severity:p.severity==="OFFLINE"?"CRITICAL":p.severity||"WARNING",metric_name:p.alert_type||"NETWORK_DEVICE",status:p.status||"OPEN",message:p.message,created_at:p.opened_at||new Date().toISOString(),external_ticket_id:p.external_ticket_id||null,is_network_device:!0}));return[...i,...u,...T]},[_,T,N]),Z=d.useMemo(()=>{let a=0,i=0,u=0,p=0;for(const t of te)t.status==="RESOLVED"?p+=1:(a+=1,t.severity==="CRITICAL"&&(i+=1),t.metric_name==="INACTIVITY_24H"&&(u+=1));return{open:a,critical:i,inactivity:u,resolved:p}},[te]),re=d.useMemo(()=>{const a=M.trim().toLowerCase();return te.filter(i=>{if(O!=="ALL"&&i.severity!==O||b==="OPEN"&&i.status==="RESOLVED"||b==="RESOLVED"&&i.status!=="RESOLVED")return!1;if(l!=="ALL"){const u=_.find(t=>Number(t.id)===Number(i.machine_id)),p=i.unit_id||(u==null?void 0:u.unit_id);if(Number(p)!==Number(l))return!1}return!(a&&![i.hostname,i.unit_name,i.message,i.metric_name,i.status].map(p=>c(String(p||"")).toLowerCase()).join(" ").includes(a))})},[te,O,b,l,M,_]),H=d.useMemo(()=>{const a=v.trim().toLowerCase();return Q.filter(i=>{const u=Je(i.action_type);return!(A!=="ALL"&&u.category!==A||a&&![i.action_type,Ae[i.action_type]||"",i.user_name,i.user_email,i.machine_hostname,i.ip_address,Re(i.details_json)].map(t=>c(String(t||"")).toLowerCase()).join(" ").includes(a))})},[Q,A,v]);function ie(){const a=["Data/Hora","Evento","Codigo","Operador","Email","Estacao","IP","Detalhes"],i=H.map(m=>[we(m.created_at),Ae[m.action_type]||m.action_type,m.action_type,c(m.user_name||"Sistema / Agente"),m.user_email||"",m.machine_hostname||"",m.ip_address||"",Re(m.details_json)]),u=[a.map(Ze).join(";"),...i.map(m=>m.map(Ze).join(";"))],p=new Blob([`\uFEFF${u.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),t=window.URL.createObjectURL(p),g=document.createElement("a");g.href=t,g.download=`pulso-rmm-auditoria-${new Date().toISOString().slice(0,10)}.csv`,document.body.appendChild(g),g.click(),g.remove(),setTimeout(()=>window.URL.revokeObjectURL(t),4e3)}function n(a){const i=_.find(u=>Number(u.id)===Number(a.machine_id));i&&(P==null||P(i))}return e.jsxs(Us,{children:[e.jsxs(Fs,{children:[e.jsxs("div",{children:[e.jsx("h1",{children:"Monitoramento e auditoria"}),e.jsx("p",{children:"Acompanhamento de incidentes da frota e trilha auditável de ações remotas, acessos e segurança."})]}),e.jsxs("div",{style:{display:"inline-flex",gap:8,alignItems:"center"},children:[z==="AUDIT"&&$&&e.jsxs(qe,{type:"button",onClick:ie,disabled:H.length===0,title:"Exportar trilha de auditoria filtrada em CSV",children:[e.jsx(De,{size:14}),e.jsxs("span",{children:["Exportar CSV (",H.length,")"]})]}),e.jsxs(qe,{type:"button",onClick:()=>{U==null||U(),$&&F()},children:[e.jsx(Ie,{size:14}),e.jsx("span",{children:"Atualizar"})]})]})]}),e.jsxs(Ws,{children:[e.jsxs(ye,{type:"button","data-monitoring-tab":"ALERTS",$active:z==="ALERTS",onClick:()=>h("ALERTS"),children:[e.jsx("span",{children:"Alertas da frota"}),e.jsx("span",{className:"t-badge",children:Z.open})]}),e.jsxs(ye,{type:"button","data-monitoring-tab":"ENERGY",$active:z==="ENERGY",onClick:()=>h("ENERGY"),children:[e.jsx(Ne,{size:13}),e.jsx("span",{children:"Consumo de Energia"})]}),e.jsxs(ye,{type:"button","data-monitoring-tab":"REPORTS",$active:z==="REPORTS",onClick:()=>h("REPORTS"),children:[e.jsx(ts,{size:13}),e.jsx("span",{children:"Relatórios"})]}),$&&e.jsxs(ye,{type:"button","data-monitoring-tab":"AUDIT",$active:z==="AUDIT",onClick:()=>h("AUDIT"),children:[e.jsx("span",{children:"Trilha de auditoria"}),e.jsx("span",{className:"t-badge",children:Q.length})]})]}),z==="REPORTS"?e.jsx(Bs,{token:s,units:r}):z==="ENERGY"?e.jsx(Es,{token:s,units:r,currentUser:I,energySyncNonce:x,onOpenMachineInMap:a=>{const i=_.find(u=>Number(u.id)===Number(a));i&&P&&P(i)},onOpenEnergySettings:f,onOpenPowerSchedules:V}):z==="ALERTS"?e.jsxs(e.Fragment,{children:[e.jsxs(Ms,{children:[e.jsxs(ve,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Alertas ativos"]}),e.jsx("span",{className:"k-val",children:Z.open})]}),e.jsxs(ve,{$color:"#C81E1E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Críticos abertos"]}),e.jsx("span",{className:"k-val",children:Z.critical})]}),e.jsxs(ve,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Inatividade >24h"]}),e.jsx("span",{className:"k-val",children:Z.inactivity})]}),e.jsxs(ve,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Resolvidos"]}),e.jsx("span",{className:"k-val",children:Z.resolved})]})]}),e.jsxs(Ve,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(Te,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alertas",placeholder:"Buscar estação, unidade, métrica ou mensagem...",value:M,onChange:a=>K(a.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por severidade",value:O,onChange:a=>G(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas severidades"}),e.jsx("option",{value:"CRITICAL",children:"Crítico"}),e.jsx("option",{value:"WARNING",children:"Atenção"})]}),e.jsxs("select",{"aria-label":"Filtrar por situação",value:b,onChange:a=>X(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas situações"}),e.jsx("option",{value:"OPEN",children:"Abertos"}),e.jsx("option",{value:"RESOLVED",children:"Resolvidos"})]}),e.jsxs("select",{"aria-label":"Filtrar alertas por unidade",value:l,onChange:a=>le(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),r.map(a=>e.jsx("option",{value:String(a.id),children:c(a.name)},a.id))]})]}),e.jsx(Ke,{children:e.jsx(Xe,{children:re.length===0?e.jsx(ke,{children:"Nenhum alerta encontrado para os filtros selecionados."}):e.jsxs(Qe,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Severidade"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Ocorrência"}),e.jsx("th",{children:"Situação"}),e.jsx("th",{children:"Registro"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:re.map(a=>{const i=a.severity==="CRITICAL",u=a.status==="RESOLVED";return e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx($e,{$bg:i?"rgba(200,30,30,0.10)":"rgba(180,83,9,0.11)",$color:i?"#C81E1E":"#B45309",children:i?"Crítico":"Atenção"})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:c(a.hostname||`PC #${a.machine_id}`)}),e.jsx("div",{className:"sub",children:c(a.unit_name||"—")})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:500},children:c(a.message)}),e.jsxs("div",{className:"sub mono",children:[a.metric_name||"TELEMETRY",a.external_ticket_id?` · Chamado #${a.external_ticket_id}`:""]})]}),e.jsx("td",{children:e.jsx($e,{$bg:u?"rgba(45,106,79,0.10)":"rgba(180,83,9,0.11)",$color:u?"#2D6A4F":"#B45309",children:u?"Resolvido":a.metric_name==="INACTIVITY_24H"?"Inativo >24h":a.status||"Aberto"})}),e.jsx("td",{className:"mono",children:we(a.triggered_at||a.created_at)}),e.jsx("td",{children:a.machine_id?e.jsxs(Ys,{type:"button",onClick:()=>n(a),title:"Abrir estação afetada no mapa",children:[e.jsx(es,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}):"—"})]},a.id||a.incident_key)})})]})})})]}):e.jsxs(e.Fragment,{children:[e.jsxs(Ve,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(Te,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar na trilha de auditoria",placeholder:"Buscar evento, operador, estação, IP ou detalhes...",value:v,onChange:a=>B(a.target.value)})]}),e.jsx(Gs,{role:"tablist","aria-label":"Filtrar categoria de auditoria",children:[{key:"ALL",label:"Todos"},{key:"SECURITY",label:"Segurança"},{key:"TASKS",label:"Tarefas remotas"},{key:"USERS",label:"Usuários"},{key:"INFRA",label:"Infraestrutura"}].map(a=>e.jsx(Hs,{type:"button",$active:A===a.key,onClick:()=>W(a.key),children:a.label},a.key))})]}),C&&e.jsx("div",{style:{padding:"10px 14px",borderRadius:8,background:"#FEF2F2",border:"1px solid #FECACA",color:"#991B1B",fontSize:"0.8rem",fontWeight:600},children:C}),e.jsx(Ke,{children:e.jsx(Xe,{children:oe?e.jsx(ke,{children:"Carregando trilha de auditoria..."}):H.length===0?e.jsx(ke,{children:"Nenhum evento de auditoria corresponde ao filtro."}):e.jsxs(Qe,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Evento"}),e.jsx("th",{children:"Operador"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"IP"}),e.jsx("th",{children:"Detalhes"})]})}),e.jsx("tbody",{children:H.map(a=>{const i=Je(a.action_type),u=Ae[a.action_type];return e.jsxs("tr",{children:[e.jsx("td",{className:"mono",children:we(a.created_at)}),e.jsxs("td",{children:[e.jsx($e,{$bg:i.bg,$color:i.color,children:e.jsx("span",{children:u||a.action_type})}),u&&e.jsx("div",{className:"sub mono",style:{fontSize:"0.66rem"},children:a.action_type})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:c(a.user_name||"Sistema / Agente")}),a.user_email&&e.jsx("div",{className:"sub",children:a.user_email})]}),e.jsx("td",{className:"mono",children:a.machine_hostname||"—"}),e.jsx("td",{className:"mono",children:a.ip_address||"—"}),e.jsx("td",{style:{maxWidth:"340px",fontSize:"0.74rem",color:"#5B655F"},children:Re(a.details_json)})]},a.id)})})]})})})]})]})}export{Vs as MonitoringAuditView};
