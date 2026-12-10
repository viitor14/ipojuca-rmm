import{r as l,A as Ce,j as e,a5 as is,n as Xe,f as g,Z as ls,H as Ds,I as Cs,E as ds,l as Ls,m as Is,B as as,N as vs,h as d,a6 as ws,a7 as rs,a8 as Ps,G as Os,a2 as zs,a9 as As,Y as cs}from"./index-BJfWxgr8.js";const Bs=d.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Ms=d.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,Us=d.div`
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
`,Ws=d.div`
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
`,ms=d.div`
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
`,ze=d.button`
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
`,us=d.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,he=d.div`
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
`,Be=d.div`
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
`,Fs=d.div`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 16px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,Ae=d.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  overflow: hidden;
  display: flex;
  flex-direction: column;
`,Me=d.div`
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
`,Ze=d.div`
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Gs=d.div`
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
`,xs=d.div`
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
`,gs=d.div`
  overflow-x: auto;
`,bs=d.table`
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
`,$e=d.span`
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
`,Hs=d.div`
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
`,Ys={DESKTOP:"Desktop",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",LAPTOP:"Notebook",SERVER:"Servidor",PRINTER:"Impressora",SWITCH:"Switch",ROUTER:"Roteador",ACCESS_POINT:"Wi-Fi AP",UPS:"Nobreak",OTHER:"Rede"},Ks={SENSOR_BATTERY:"Sensor bateria",CALIBRATED:"Calibrado",HARDWARE_MODEL:"Modelo hardware",OFFLINE:"Desligado"},Vs={BALANCED:"Equilibrado",HIGH_PERFORMANCE:"Alto Desempenho",POWER_SAVER:"Economia",ULTIMATE:"Desempenho Máx.",UNKNOWN:"—"};function L(s,a=2){return Number(s||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:a,maximumFractionDigits:a})}function D(s,a=1){return Number(s||0).toLocaleString("pt-BR",{minimumFractionDigits:a,maximumFractionDigits:a})}function oe(s){const a=Number(s||0);return a>=1e3?`${D(a/1e3,2)} kW`:`${D(a,0)} W`}function qs(s){let a=String(s??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(a)&&(a=`'${a}`),`"${a.replace(/"/g,'""')}"`}function Xs(s){return s.asset_type==="MACHINE"?e.jsx(ws,{size:14}):s.device_type==="PRINTER"?e.jsx(rs,{size:14}):s.device_type==="SWITCH"?e.jsx(Ps,{size:14}):s.device_type==="ROUTER"||s.device_type==="ACCESS_POINT"?e.jsx(Os,{size:14}):s.device_type==="UPS"?e.jsx(Xe,{size:14}):e.jsx(is,{size:14})}function Js({token:s,units:a=[],currentUser:n,energySyncNonce:P=0,onOpenMachineInMap:A,onOpenEnergySettings:c,onOpenPowerSchedules:b}){var ge,be,_e,o,f,q,F;const[_,G]=l.useState("REAL"),[y,Y]=l.useState(30),[Q,K]=l.useState("ALL"),[ee,h]=l.useState("ALL"),[T,X]=l.useState(""),[V,se]=l.useState("COST"),[S,ie]=l.useState(null),[W,p]=l.useState(!0),[le,ue]=l.useState(""),J=(n==null?void 0:n.role)==="ADMIN_N2",de=l.useCallback(async()=>{if(s){ue("");try{const t=await Ce.getEnergyOverview(s,{days:y,unitId:Q!=="ALL"?Number(Q):null,assetScope:ee});ie(t)}catch(t){ue(t.message||"Falha ao carregar telemetria de energia.")}finally{p(!1)}}},[s,y,Q,ee]);l.useEffect(()=>{de()},[de,P]);const O=(S==null?void 0:S.real_consumption)||{},M=(S==null?void 0:S.installed_capacity)||{},k=(S==null?void 0:S.settings)||{},H=(S==null?void 0:S.by_unit)||[],z=(S==null?void 0:S.time_series)||[],I=l.useMemo(()=>{const t=[...H];return _==="INSTALLED"?t.sort((j,R)=>R.installed_month_brl-j.installed_month_brl||R.installed_watts-j.installed_watts):t.sort((j,R)=>R.period_cost_brl-j.period_cost_brl||R.live_watts-j.live_watts)},[H,_]),te=l.useMemo(()=>{const t=[...(S==null?void 0:S.top_consumers)||[]],j=T.trim().toLowerCase(),R=j?t.filter($=>[$.name,$.subtitle,$.unit_name,$.sector_name,$.cpu_model,$.inferred_chassis].map(C=>String(C||"").toLowerCase()).join(" ").includes(j)):t;return _==="INSTALLED"?R.sort(($,C)=>V==="WATTS"?C.installed_watts-$.installed_watts:C.installed_month_brl-$.installed_month_brl||C.installed_watts-$.installed_watts):R.sort(($,C)=>V==="WATTS"?C.live_watts-$.live_watts||C.period_cost_brl-$.period_cost_brl:C.period_cost_brl-$.period_cost_brl||C.live_watts-$.live_watts)},[S,T,V,_]),Ee=()=>{if(!S)return;const t=_==="INSTALLED"?["Unidade","Bairro","Regime","PCs","Ativos Rede","Potencia Instalada (W)","kWh/Hora","R$/Hora","kWh/Dia","R$/Dia","kWh/Mes","R$/Mes"]:["Unidade","Bairro","Regime","Online/Total PCs","Potencia Agora (W)",`Consumo ${y}d (kWh)`,`Custo ${y}d (R$)`,"Fora Expediente (kWh)","Fora Expediente (R$)"],j=I.map(N=>{var we,pe,ce,Z;return _==="INSTALLED"?[g(N.unit_name),g(N.neighborhood),N.is_24h?"24h":`${(we=N.schedule)==null?void 0:we.work_start_hour}h-${(pe=N.schedule)==null?void 0:pe.work_end_hour}h`,N.total_machines,N.total_network_devices,N.installed_watts,N.installed_hour_kwh,N.installed_hour_brl,N.installed_day_kwh,N.installed_day_brl,N.installed_month_kwh,N.installed_month_brl]:[g(N.unit_name),g(N.neighborhood),N.is_24h?"24h":`${(ce=N.schedule)==null?void 0:ce.work_start_hour}h-${(Z=N.schedule)==null?void 0:Z.work_end_hour}h`,`${N.online_machines}/${N.total_machines}`,N.live_watts,N.period_kwh,N.period_cost_brl,N.after_hours_kwh,N.after_hours_cost_brl]}),R="\uFEFF"+[t,...j].map(N=>N.map(qs).join(";")).join(`\r
`),$=new Blob([R],{type:"text/csv;charset=utf-8;"}),C=URL.createObjectURL($),ae=document.createElement("a");ae.href=C,ae.download=`pulso-energia-${_.toLowerCase()}-${y}d.csv`,ae.click(),URL.revokeObjectURL(C)},Ne=Math.max(.01,...z.map(t=>Number(t.total_kwh||0))),xe=Math.max(.01,...I.map(t=>_==="INSTALLED"?Number(t.installed_month_brl||0):Number(t.period_cost_brl||0)||Number(t.live_watts||0)));return e.jsxs(Bs,{"data-energy-view":"true",children:[e.jsxs(Ms,{children:[e.jsxs(Us,{role:"tablist","aria-label":"Modo de cálculo de energia",children:[e.jsxs("button",{type:"button","data-energy-mode":"REAL",className:_==="REAL"?"active":"",onClick:()=>G("REAL"),children:[e.jsx(is,{size:14})," Consumo real (ligados)"]}),e.jsxs("button",{type:"button","data-energy-mode":"INSTALLED",className:_==="INSTALLED"?"active":"",onClick:()=>G("INSTALLED"),children:[e.jsx(Xe,{size:14})," Projeção por frota (hora / dia / mês)"]})]}),e.jsxs(Ws,{children:[_==="REAL"&&e.jsx(ms,{children:[{d:1,label:"24h"},{d:7,label:"7 dias"},{d:30,label:"30 dias"}].map(t=>e.jsx("button",{type:"button",className:y===t.d?"active":"",onClick:()=>Y(t.d),children:t.label},t.d))}),e.jsxs("select",{"aria-label":"Filtrar consumo por unidade",value:Q,onChange:t=>K(t.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",a.length,")"]}),a.map(t=>e.jsx("option",{value:String(t.id),children:g(t.name)},t.id))]}),e.jsxs("select",{"aria-label":"Filtrar tipo de equipamento","data-energy-scope-select":"true",value:ee,onChange:t=>h(t.target.value),children:[e.jsx("option",{value:"ALL",children:"PCs + Ativos de Rede"}),e.jsx("option",{value:"MACHINES",children:"Somente PCs (com agente)"}),e.jsx("option",{value:"NETWORK",children:"Somente Impressoras e Rede"})]}),e.jsxs(ze,{type:"button",onClick:Ee,disabled:!S,children:[e.jsx(ls,{size:13})," CSV"]}),J&&c&&e.jsxs(ze,{type:"button",onClick:c,"data-energy-open-settings":"true",children:[e.jsx(Ds,{size:13})," Tarifa (",L(k.effective_tariff_brl||1.125,3),"/kWh)"]}),J&&b&&e.jsxs(ze,{type:"button",onClick:b,"data-energy-open-shutdown":"true",children:[e.jsx(Cs,{size:13})," Desligamento auto"]}),e.jsx(ze,{type:"button",onClick:de,title:"Atualizar dados de energia",children:e.jsx(ds,{size:13})})]})]}),le&&e.jsx(Be,{$tone:"warn",children:e.jsx("span",{children:le})}),W&&!S?e.jsx(Ae,{children:e.jsx(Ze,{children:e.jsx("span",{style:{fontSize:"0.82rem",color:"#64748B"},children:"Calculando telemetria energética das unidades..."})})}):e.jsxs(e.Fragment,{children:[_==="REAL"?e.jsxs(us,{"data-energy-kpis":"REAL",children:[e.jsxs(he,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Potência agora"]}),e.jsx("span",{className:"k-val",children:oe(O.live_watts)}),e.jsxs("span",{className:"k-sub",children:[O.online_assets_count||0," ativo(s) ligado(s) · PCs ",oe(O.live_machines_watts)," · Rede ",oe(O.live_network_watts)]})]}),e.jsxs(he,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Consumo real (",y===1?"24h":`${y}d`,")"]}),e.jsxs("span",{className:"k-val",children:[D(O.period_kwh,2)," kWh"]}),e.jsxs("span",{className:"k-sub",children:["Projeção mensal: ~",D(O.projected_month_kwh,1)," kWh/mês"]})]}),e.jsxs(he,{$dot:"#1F7A54",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo estimado (",y===1?"24h":`${y}d`,")"]}),e.jsx("span",{className:"k-val",children:L(O.period_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[k.city_name||"Ipojuca - PE"," · ",L(k.effective_tariff_brl||1.125,3),"/kWh"]})]}),e.jsxs(he,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Fora do expediente"]}),e.jsx("span",{className:"k-val",children:L(O.after_hours_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[D(O.after_hours_kwh,2)," kWh (",D(O.after_hours_pct,1),"% do consumo)"]})]}),e.jsxs(he,{$dot:"#475569",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," CO₂ & Eficiência"]}),e.jsxs("span",{className:"k-val",children:[D(O.co2_kg,2)," kg"]}),e.jsx("span",{className:"k-sub",children:O.high_performance_count>0?`${O.high_performance_count} PC(s) em Alto Desempenho`:"Planos de energia monitorados"})]})]}):e.jsxs(us,{"data-energy-kpis":"INSTALLED",children:[e.jsxs(he,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Potência da frota"]}),e.jsx("span",{className:"k-val",children:oe(M.total_installed_watts)}),e.jsxs("span",{className:"k-sub",children:[M.total_assets||0," equipamento(s) (",M.machines_count||0," PCs · ",M.network_devices_count||0," rede)"]})]}),e.jsxs(he,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por hora"]}),e.jsx("span",{className:"k-val",children:L((ge=M.per_hour)==null?void 0:ge.cost_brl,3)}),e.jsxs("span",{className:"k-sub",children:[D((be=M.per_hour)==null?void 0:be.kwh,3)," kWh/hora (todos em operação)"]})]}),e.jsxs(he,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por dia"]}),e.jsx("span",{className:"k-val",children:L((_e=M.per_day)==null?void 0:_e.cost_brl)}),e.jsxs("span",{className:"k-sub",children:[D((o=M.per_day)==null?void 0:o.kwh,2)," kWh/dia (conforme expediente de cada unidade)"]})]}),e.jsxs(he,{$dot:"#0F766E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por mês"]}),e.jsx("span",{className:"k-val",children:L((f=M.per_month)==null?void 0:f.cost_brl)}),e.jsxs("span",{className:"k-sub",children:[D((q=M.per_month)==null?void 0:q.kwh,1)," kWh/mês · ",k.utility_provider||"Neoenergia PE"]})]}),e.jsxs(he,{$dot:"#475569",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Pegada mensal estimada"]}),e.jsxs("span",{className:"k-val",children:[D((F=M.per_month)==null?void 0:F.co2_kg,1)," kg"]}),e.jsx("span",{className:"k-sub",children:"CO₂ eq./mês (matriz elétrica Brasil · SIN)"})]})]}),_==="REAL"?O.after_hours_cost_brl>0?e.jsxs(Be,{$tone:"warn",children:[e.jsxs("span",{children:[e.jsx(Ls,{size:14,style:{verticalAlign:"middle",marginRight:6}}),e.jsx("strong",{children:"Oportunidade de economia:"})," desligando estações ociosas fora do expediente (",k.work_start_hour,"h–",k.work_end_hour,"h), a rede pode economizar aproximadamente"," ",e.jsxs("strong",{children:[L(O.estimated_monthly_savings_brl),"/mês"]})," (",D(O.after_hours_kwh*(y===30?1:30/y),1)," kWh/mês)."]}),e.jsx("span",{style:{fontSize:"0.71rem",opacity:.9},children:"Unidades 24h e switches/roteadores não entram como desperdício."})]}):e.jsx(Be,{$tone:"ok",children:e.jsxs("span",{children:[e.jsx(Is,{size:14,style:{verticalAlign:"middle",marginRight:6}}),e.jsx("strong",{children:"Medição real ativa (amostragem minuto a minuto):"})," soma kWh apenas enquanto cada equipamento permanece ligado (`ONLINE`). Quer simular o orçamento total mesmo com equipamentos desligados? Alterne para"," ",e.jsx("strong",{children:"Projeção por frota (hora / dia / mês)"})," acima."]})}):e.jsx(Be,{$tone:"ok",children:e.jsxs("span",{children:[e.jsx("strong",{children:"Modo Projeção por Frota Cadastrada:"})," calcula o consumo por ",e.jsx("strong",{children:"hora, dia e mês"})," considerando todos os equipamentos cadastrados em cada unidade — ",e.jsx("strong",{children:"mesmo que estejam desligados agora"})," (PCs/impressoras pelo expediente da unidade; switches, roteadores e APs em regime 24h)."]})}),e.jsxs(Fs,{children:[e.jsxs(Ae,{children:[e.jsx(Me,{children:e.jsxs("div",{children:[e.jsx("h3",{children:_==="REAL"?`Curva de consumo real (${y===1?"últimas 24h":`últimos ${y} dias`})`:"Custo mensal projetado por unidade (R$/mês)"}),e.jsx("span",{className:"sub",children:_==="REAL"?"Separação automática entre expediente e consumo fora do horário":"Baseado na quantidade e perfil de hardware cadastrado em cada unidade"})]})}),e.jsx(Ze,{children:_==="REAL"?z.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B",padding:"18px 0"},children:"Aguardando as primeiras amostras horárias das máquinas online. O acumulador registra o consumo a cada 60 segundos automaticamente."}):e.jsxs(Gs,{children:[e.jsx("div",{className:"bars",children:z.slice(-24).map(t=>{const j=Math.max(4,Math.round(t.total_kwh/Ne*100)),R=t.total_kwh>0?t.after_hours_kwh/t.total_kwh*j:0,$=Math.max(0,j-R);return e.jsxs("div",{className:"col",title:`${t.label}: ${D(t.total_kwh,3)} kWh (${L(t.cost_brl)}) · Expediente: ${D(t.work_kwh,3)} kWh · Fora: ${D(t.after_hours_kwh,3)} kWh`,children:[R>.5&&e.jsx("div",{className:"seg-after",style:{height:`${R}%`}}),$>.5&&e.jsx("div",{className:"seg-work",style:{height:`${$}%`}})]},t.key)})}),e.jsx("div",{className:"labels",children:z.slice(-24).map((t,j,R)=>e.jsx("span",{className:"lbl",children:R.length<=12||j%2===0?t.label:""},t.key))}),e.jsxs("div",{className:"legend",children:[e.jsxs("span",{children:[e.jsx("span",{className:"dot",style:{background:"#2D6A4F"}}),"Horário de expediente"]}),e.jsxs("span",{children:[e.jsx("span",{className:"dot",style:{background:"#D97706"}}),"Fora do expediente"]})]})]}):I.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma unidade cadastrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:I.slice(0,8).map(t=>{const j=Math.max(4,Math.round(t.installed_month_brl/xe*100));return e.jsxs(xs,{children:[e.jsxs("div",{className:"top",children:[e.jsxs("span",{className:"u-name",children:[g(t.unit_name),t.is_24h?" (24h)":""]}),e.jsxs("span",{className:"u-val",children:[L(t.installed_month_brl),"/mês"]})]}),e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill-work",style:{width:`${j}%`}})}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[t.total_machines," PC(s) · ",t.total_network_devices," rede · ",oe(t.installed_watts)]}),e.jsxs("span",{children:[L(t.installed_hour_brl,3),"/h · ",L(t.installed_day_brl),"/dia"]})]})]},t.unit_id)})})})]}),e.jsxs(Ae,{children:[e.jsx(Me,{children:e.jsxs("div",{children:[e.jsx("h3",{children:_==="REAL"?"Unidades que mais consomem (real)":"Distribuição por unidade (hora / dia / mês)"}),e.jsxs("span",{className:"sub",children:["Tarifa base: ",L(k.effective_tariff_brl||1.125,3),"/kWh (",k.city_name||"Ipojuca - PE",")"]})]})}),e.jsx(Ze,{children:I.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma unidade encontrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:I.slice(0,7).map(t=>{const j=_==="INSTALLED"?t.installed_month_brl:t.period_cost_brl>0?t.period_cost_brl:t.live_watts,R=Math.max(3,Math.round(j/xe*100)),$=_==="REAL"&&t.period_kwh>0?t.after_hours_kwh/t.period_kwh:0,C=Math.max(0,R*(1-$)),ae=Math.max(0,R*$),N=_==="INSTALLED"?t.top_installed_consumer:t.top_consumer;return e.jsxs(xs,{children:[e.jsxs("div",{className:"top",children:[e.jsxs("span",{className:"u-name",children:[g(t.unit_name),t.is_24h&&e.jsx($e,{$bg:"rgba(29,78,216,0.1)",$fg:"#1D4ED8",style:{marginLeft:6},children:"24h"})]}),e.jsx("span",{className:"u-val",children:_==="INSTALLED"?`${D(t.installed_month_kwh,1)} kWh/mês`:t.period_cost_brl>0?`${L(t.period_cost_brl)} (${D(t.period_kwh,2)} kWh)`:`${oe(t.live_watts)} agora`})]}),e.jsxs("div",{className:"track",children:[e.jsx("div",{className:"fill-work",style:{width:`${C}%`}}),ae>.5&&e.jsx("div",{className:"fill-after",style:{width:`${ae}%`}})]}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[g(t.neighborhood)," ·"," ",_==="INSTALLED"?`${t.total_machines} PC(s) + ${t.total_network_devices} rede`:`${t.online_machines}/${t.total_machines} PCs ligados · ${oe(t.live_watts)}`]}),e.jsx("span",{children:N?`Maior: ${N.name}`:"Sem equipamentos"})]})]},t.unit_id)})})})]})]}),e.jsxs(Ae,{"data-energy-units-table":"true",children:[e.jsx(Me,{children:e.jsxs("div",{children:[e.jsx("h3",{children:"Detalhamento energético por unidade"}),e.jsx("span",{className:"sub",children:_==="INSTALLED"?"Projeção de custo por hora, dia e mês com todos os equipamentos cadastrados na unidade":`Medição real acumulada nos últimos ${y===1?"24h":`${y} dias`} + potência atual ligada`})]})}),e.jsx(gs,{children:e.jsxs(bs,{children:[e.jsx("thead",{children:_==="INSTALLED"?e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade / Bairro"}),e.jsx("th",{children:"Frota cadastrada"}),e.jsx("th",{children:"Regime"}),e.jsx("th",{className:"num",children:"Potência instalada"}),e.jsx("th",{className:"num",children:"Por hora"}),e.jsx("th",{className:"num",children:"Por dia"}),e.jsx("th",{className:"num",children:"Por mês"}),e.jsx("th",{children:"Maior consumidor"})]}):e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade / Bairro"}),e.jsx("th",{children:"Ligados agora"}),e.jsx("th",{className:"num",children:"Potência agora"}),e.jsxs("th",{className:"num",children:["Consumo (",y===1?"24h":`${y}d`,")"]}),e.jsxs("th",{className:"num",children:["Custo (",y===1?"24h":`${y}d`,")"]}),e.jsx("th",{className:"num",children:"Fora expediente"}),e.jsx("th",{children:"Maior consumidor"})]})}),e.jsx("tbody",{children:I.map(t=>{var R,$,C;const j=_==="INSTALLED"?t.top_installed_consumer:t.top_consumer;return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:g(t.unit_name)}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:g(t.neighborhood)})]}),_==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsxs("td",{children:[e.jsx("strong",{children:t.total_machines})," PC(s) · ",e.jsx("strong",{children:t.total_network_devices})," rede"]}),e.jsx("td",{children:e.jsx($e,{$bg:t.is_24h?"rgba(29,78,216,0.1)":"rgba(45,106,79,0.1)",$fg:t.is_24h?"#1D4ED8":"#166534",children:t.is_24h?"24h · 30d/mês":`${(R=t.schedule)==null?void 0:R.work_start_hour}h–${($=t.schedule)==null?void 0:$.work_end_hour}h (${(C=t.schedule)==null?void 0:C.days_per_month}d/mês)`})}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:oe(t.installed_watts)})}),e.jsxs("td",{className:"num",children:[e.jsx("div",{children:L(t.installed_hour_brl,3)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[D(t.installed_hour_kwh,3)," kWh"]})]}),e.jsxs("td",{className:"num",children:[e.jsx("div",{children:L(t.installed_day_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[D(t.installed_day_kwh,2)," kWh"]})]}),e.jsxs("td",{className:"num",children:[e.jsx("strong",{style:{color:"#166534"},children:L(t.installed_month_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[D(t.installed_month_kwh,1)," kWh"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("td",{children:[e.jsx("strong",{children:t.online_machines}),"/",t.total_machines," PCs ·"," ",e.jsx("strong",{children:t.online_network_devices}),"/",t.total_network_devices," rede"]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:oe(t.live_watts)})}),e.jsxs("td",{className:"num",children:[D(t.period_kwh,2)," kWh"]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:L(t.period_cost_brl)})}),e.jsxs("td",{className:"num",children:[e.jsx("span",{style:{color:t.after_hours_cost_brl>0?"#B45309":"#64748B",fontWeight:600},children:L(t.after_hours_cost_brl)}),t.after_hours_pct>0&&e.jsxs("div",{style:{fontSize:"0.67rem",color:"#B45309"},children:[D(t.after_hours_pct,1),"%"]})]})]}),e.jsx("td",{children:j?e.jsxs("span",{style:{fontSize:"0.74rem",fontWeight:600},children:[j.name," ",e.jsxs("span",{style:{fontFamily:"monospace",color:"#64748B",fontWeight:500},children:["(",oe(_==="INSTALLED"?j.installed_watts:j.live_watts),")"]})]}):e.jsx("span",{style:{color:"#94A3B8"},children:"—"})})]},t.unit_id)})})]})})]}),e.jsxs(Ae,{"data-energy-consumers-table":"true",children:[e.jsxs(Me,{children:[e.jsxs("div",{children:[e.jsxs("h3",{children:["Equipamentos que mais consomem energia (",te.length,")"]}),e.jsx("span",{className:"sub",children:"Identifique quais computadores, impressoras ou switches mais puxam potência e pesam na fatura"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[e.jsxs(Hs,{children:[e.jsx("span",{className:"ico",children:e.jsx(as,{size:13})}),e.jsx("input",{type:"text",placeholder:"Buscar máquina, CPU, unidade ou ativo...",value:T,onChange:t=>X(t.target.value)})]}),e.jsxs(ms,{children:[e.jsx("button",{type:"button",className:V==="COST"?"active":"",onClick:()=>se("COST"),children:"Maior custo"}),e.jsx("button",{type:"button",className:V==="WATTS"?"active":"",onClick:()=>se("WATTS"),children:"Maior potência (W)"})]})]})]}),e.jsx(gs,{children:te.length===0?e.jsx("div",{style:{padding:28,textAlign:"center",fontSize:"0.8rem",color:"#64748B"},children:"Nenhum equipamento encontrado para os filtros aplicados."}):e.jsxs(bs,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Equipamento / Hardware"}),e.jsx("th",{children:"Unidade & Setor"}),e.jsx("th",{children:"Perfil & Origem"}),e.jsx("th",{className:"num",children:_==="INSTALLED"?"Potência típica":"Potência agora"}),_==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsx("th",{className:"num",children:"Por hora"}),e.jsx("th",{className:"num",children:"Por dia"}),e.jsx("th",{className:"num",children:"Por mês"})]}):e.jsxs(e.Fragment,{children:[e.jsxs("th",{className:"num",children:["Consumo (",y===1?"24h":`${y}d`,")"]}),e.jsxs("th",{className:"num",children:["Custo (",y===1?"24h":`${y}d`,")"]}),e.jsx("th",{className:"num",children:"Fora expediente"})]})]})}),e.jsx("tbody",{children:te.slice(0,40).map(t=>{const j=t.asset_type==="MACHINE"&&A,R=t.power_plan==="HIGH_PERFORMANCE"||t.power_plan==="ULTIMATE";return e.jsxs("tr",{className:j?"clickable":"",onClick:()=>{j&&A(t.asset_id)},children:[e.jsx("td",{children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:9},children:[e.jsx("span",{style:{width:28,height:28,borderRadius:7,background:t.is_online?"rgba(45,106,79,0.1)":"rgba(100,116,139,0.1)",color:t.is_online?"#2D6A4F":"#64748B",display:"inline-flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:Xs(t)}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontWeight:700,display:"flex",alignItems:"center",gap:6},children:[e.jsx("span",{children:t.name}),e.jsx($e,{$bg:t.is_online?"rgba(31,122,84,0.11)":"rgba(100,116,139,0.12)",$fg:t.is_online?"#166534":"#475569",children:t.is_online?"Ligado":"Desligado"})]}),e.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[t.subtitle||"—",t.cpu_tdp_watts?` · TDP ${t.cpu_tdp_watts}W`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:g(t.unit_name)}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B",display:"flex",alignItems:"center",gap:3},children:t.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(vs,{size:10})," ",g(t.sector_name)]}):"—"})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",gap:5,flexWrap:"wrap"},children:[e.jsx($e,{$bg:"rgba(30,36,32,0.06)",$fg:"#334155",children:Ys[t.inferred_chassis]||t.inferred_chassis}),R&&e.jsx($e,{$bg:"rgba(217,119,6,0.14)",$fg:"#92400E",title:"Plano Windows em Alto Desempenho consome mais em ociosidade",children:Vs[t.power_plan]})]}),e.jsx("div",{style:{fontSize:"0.68rem",color:"#64748B",marginTop:2},children:Ks[t.estimation_source]||t.estimation_source})]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:oe(_==="INSTALLED"?t.installed_watts:t.live_watts)})}),_==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsx("td",{className:"num",children:L(t.installed_hour_brl,3)}),e.jsx("td",{className:"num",children:L(t.installed_day_brl)}),e.jsxs("td",{className:"num",children:[e.jsx("strong",{style:{color:"#166534"},children:L(t.installed_month_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[D(t.installed_month_kwh,1)," kWh"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("td",{className:"num",children:[e.jsxs("div",{children:[D(t.period_kwh,2)," kWh"]}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[D(t.online_hours,1),"h ligado"]})]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:L(t.period_cost_brl)})}),e.jsx("td",{className:"num",children:e.jsx("span",{style:{color:t.after_hours_cost_brl>0?"#B45309":"#64748B",fontWeight:600},children:L(t.after_hours_cost_brl)})})]})]},`${t.asset_type}-${t.asset_id}`)})})]})})]})]})]})}const Zs=d.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Qs=d.section`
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
`,et=d.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,st=d.div`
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
`,tt=d.div`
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
`,at=d.button`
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
`,_s=d.button`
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
`,rt=d.div`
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
`,ot=d.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:s,theme:a})=>s?a.colors.brandPrimary:a.colors.borderStrong};
  background: ${({$active:s})=>s?"rgba(45, 106, 79, 0.11)":"transparent"};
  color: ${({$active:s,theme:a})=>s?a.colors.brandPrimary:a.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({$active:s})=>s?700:500};
  cursor: pointer;
`,nt=d.div`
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
`,it=d.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Ue=d.div`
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
`,ke=d.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  overflow: hidden;
`,We=d.div`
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
`,Te=d.div`
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,fs=d.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
  gap: 10px;
`,je=d.div`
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
`,lt=d.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`,Re=d.div`
  width: 100%;
  overflow-x: auto;
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: 8px;
`,De=d.table`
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
`,dt=d.span`
  display: inline-block;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 700;
  margin: 0 4px 3px 0;
  background: ${({$tone:s})=>s==="crit"?"rgba(200, 30, 30, 0.11)":"rgba(217, 119, 6, 0.13)"};
  color: ${({$tone:s})=>s==="crit"?"#991B1B":"#92400E"};
`,ct=d.div`
  padding: 9px 13px;
  border-radius: 7px;
  font-size: 0.77rem;
  font-weight: 600;
  background: ${({$err:s})=>s?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.10)"};
  color: ${({$err:s})=>s?"#991B1B":"#166534"};
  border: 1px solid ${({$err:s})=>s?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,ht=[{key:"SLA",label:"1. SLA & Disponibilidade"},{key:"ENERGY",label:"2. Consumo de Energia"},{key:"PRINTING",label:"3. Auditoria de Impressões (LGPD)"},{key:"INVENTORY",label:"4. Inventário Crítico & Produtividade TI"}];function U(s,a=2){return Number(s||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:a,maximumFractionDigits:a})}function ne(s,a=1){return Number(s||0).toLocaleString("pt-BR",{minimumFractionDigits:a,maximumFractionDigits:a})}function qe(s){if(!s)return"—";const a=new Date(s);return Number.isNaN(a.getTime())?String(s):a.toLocaleDateString("pt-BR",{timeZone:"America/Recife"})}function $s(s){if(!s)return"—";const a=new Date(s);return Number.isNaN(a.getTime())?String(s):a.toLocaleString("pt-BR",{timeZone:"America/Recife"})}function w(s){return String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const pt={PRINTER:"Impressora",SWITCH:"Switch",ROUTER:"Roteador",ACCESS_POINT:"Access Point",UPS:"Nobreak",OTHER:"Rede"};function ks(s){return s.asset_type==="MACHINE"?cs(s.inferred_chassis||s.chassis_type||"DESKTOP"):pt[String(s.device_type||"").toUpperCase()]||"Rede"}function mt(s,a){var se,S,ie,W;const n=new Set(a),P=s.sla||{},A=s.energy||{},c=s.printing||{},b=s.inventory_support||{},_=b.chassis_breakdown||{},y=(s.by_unit_consolidated||[]).map(p=>`<tr>
        <td><strong>${w(g(p.unit_name))}</strong></td>
        <td>${w(g(p.neighborhood))}</td>
        <td class="num">${p.online_machines}/${p.total_machines}</td>
        <td class="num">${p.desktops_count||0}D · ${p.laptops_count||0}NB${p.other_chassis_count?` · ${p.other_chassis_count}O`:""}</td>
        <td class="num">${p.online_network_devices}/${p.total_network_devices}</td>
        <td class="num">${ne(p.availability_pct,1)}%</td>
        <td class="num">${w(U(p.energy_real_brl))}</td>
        <td class="num">${w(U(p.energy_installed_month_brl))}</td>
        <td class="num">${Number(p.printed_pages||0).toLocaleString("pt-BR")}</td>
        <td class="num">${p.open_alerts}</td>
      </tr>`).join(""),Y=n.has("SLA")?`<section class="block">
        <h2>1. SLA, Disponibilidade e Consolidado por Unidade</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Disponibilidade Geral</span><strong>${ne(P.overall_availability_pct,1)}%</strong></div>
          <div class="kpi"><span>Frota (Desktop × Notebook)</span><strong>${_.desktops||0} Desk · ${_.laptops||0} Note</strong></div>
          <div class="kpi"><span>Ativos de Rede Online</span><strong>${P.online_network_devices||0} / ${P.total_network_devices||0}</strong></div>
          <div class="kpi"><span>Alertas Abertos / Inativos &gt;24h</span><strong>${P.open_alerts||0} / ${P.inactive_24h_count||0}</strong></div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Unidade</th><th>Bairro</th><th class="num">PCs</th><th class="num">Desk/Note</th><th class="num">Rede</th><th class="num">Disp.</th>
              <th class="num">Energia Real</th><th class="num">Frota / Mês</th><th class="num">Páginas</th><th class="num">Alertas</th>
            </tr>
          </thead>
          <tbody>${y||'<tr><td colspan="10">Sem unidades no filtro.</td></tr>'}</tbody>
        </table>
      </section>`:"",Q=(A.top_consumers||[]).slice(0,12).map(p=>`<tr>
        <td><strong>${w(g(p.name))}</strong></td>
        <td>${w(g(p.unit_name))}</td>
        <td>${w(ks(p))}</td>
        <td class="num">${Math.round(Number(p.live_watts||0))} W</td>
        <td class="num">${ne(p.period_kwh,2)} kWh</td>
        <td class="num">${w(U(p.period_cost_brl))}</td>
      </tr>`).join(""),K=n.has("ENERGY")?`<section class="block">
        <h2>2. Consumo de Energia Elétrica (${w(A.city_name||"Ipojuca - PE")} · ${w(A.utility_provider||"Neoenergia Pernambuco")})</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Consumo Real (Ligados)</span><strong>${ne(A.real_kwh,2)} kWh (${w(U(A.real_cost_brl))})</strong></div>
          <div class="kpi"><span>Fora do Expediente</span><strong>${w(U(A.after_hours_cost_brl))}</strong></div>
          <div class="kpi"><span>Frota Instalada (Dia / Mês)</span><strong>${w(U(A.installed_day_brl))} / ${w(U(A.installed_month_brl))}</strong></div>
          <div class="kpi"><span>Tarifa Efetiva / CO₂</span><strong>${w(U(A.effective_tariff_brl,3))}/kWh · ${ne(A.co2_kg,2)} kg</strong></div>
        </div>
        <table>
          <thead><tr><th>Equipamento</th><th>Unidade</th><th>Tipo</th><th class="num">Potência</th><th class="num">kWh Período</th><th class="num">Custo Real</th></tr></thead>
          <tbody>${Q||'<tr><td colspan="6">Sem registros energéticos no período.</td></tr>'}</tbody>
        </table>
      </section>`:"",ee=(c.by_printer||[]).slice(0,15).map(p=>`<tr>
        <td><strong>${w(g(p.name))}</strong></td>
        <td>${w(g(p.unit_name))}</td>
        <td>${w(p.address)}</td>
        <td class="num">${p.min_toner_pct!==null&&p.min_toner_pct!==void 0?`${p.min_toner_pct}%`:"—"}</td>
        <td class="num">${p.jobs_count}</td>
        <td class="num"><strong>${Number(p.pages_total||0).toLocaleString("pt-BR")}</strong></td>
      </tr>`).join(""),h=(c.by_user||[]).slice(0,15).map(p=>`<tr>
        <td><strong>${w(p.user_name)}</strong></td>
        <td>${w((p.machines||[]).join(", ")||"—")}</td>
        <td class="num">${p.jobs_count}</td>
        <td class="num"><strong>${Number(p.pages_total||0).toLocaleString("pt-BR")}</strong></td>
      </tr>`).join(""),T=n.has("PRINTING")?`<section class="block">
        <h2>3. Auditoria de Impressões (LGPD — Sem Coleta de Nomes de Documentos)</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Total de Páginas</span><strong>${Number(c.total_pages||0).toLocaleString("pt-BR")}</strong></div>
          <div class="kpi"><span>Trabalhos Impressos</span><strong>${Number(c.total_jobs||0).toLocaleString("pt-BR")}</strong></div>
          <div class="kpi"><span>Usuários Auditados</span><strong>${c.unique_users||0}</strong></div>
          <div class="kpi"><span>Falhas de Impressão</span><strong>${c.total_errors||0}</strong></div>
        </div>
        <h3>Por Impressora</h3>
        <table>
          <thead><tr><th>Impressora</th><th>Unidade</th><th>Endereço</th><th class="num">Toner Mín.</th><th class="num">Trabalhos</th><th class="num">Páginas</th></tr></thead>
          <tbody>${ee||'<tr><td colspan="6">Sem impressões auditadas no período.</td></tr>'}</tbody>
        </table>
        <h3>Por Usuário</h3>
        <table>
          <thead><tr><th>Usuário</th><th>Estações</th><th class="num">Trabalhos</th><th class="num">Páginas</th></tr></thead>
          <tbody>${h||'<tr><td colspan="4">Sem impressões por usuário no período.</td></tr>'}</tbody>
        </table>
      </section>`:"",X=(b.critical_machines||[]).slice(0,20).map(p=>`<tr>
        <td><strong>${w(p.hostname)}</strong></td>
        <td>${w(p.chassis_label||cs(p.chassis_type))}</td>
        <td>${w(g(p.unit_name))}</td>
        <td class="num">${p.ram_gb} GB</td>
        <td class="num">${p.disk_usage_pct}%</td>
        <td>${w((p.hardware_flags||[]).join(" · "))}</td>
      </tr>`).join(""),V=n.has("INVENTORY")?`<section class="block">
        <h2>4. Inventário Crítico &amp; Produtividade da Equipe de TI</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Composição da Frota</span><strong>${_.desktops||0} Desktops · ${_.laptops||0} Notebooks</strong></div>
          <div class="kpi"><span>Acessos Remotos / Tarefas / Chat</span><strong>${b.remote_sessions_count||0} / ${b.remote_tasks_count||0} / ${b.chat_messages_count||0}</strong></div>
          <div class="kpi"><span>Desligamentos Auto / Adiamentos</span><strong>${b.auto_shutdowns_count||0} / ${b.user_defers_count||0}</strong></div>
          <div class="kpi"><span>Estações com Alerta Hardware</span><strong>${b.critical_hardware_count||0}</strong></div>
        </div>
        <table>
          <thead><tr><th>Estação</th><th>Tipo</th><th>Unidade</th><th class="num">RAM</th><th class="num">Disco</th><th>Pontos de Atenção</th></tr></thead>
          <tbody>${X||'<tr><td colspan="6">Nenhuma estação com hardware crítico detectado.</td></tr>'}</tbody>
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
      <div class="sub">Prefeitura do Ipojuca · Secretaria Municipal de Saúde · Escopo: <strong>${w(g((se=s.filters)==null?void 0:se.scope_label))}</strong></div>
    </div>
    <div class="meta">
      <div><strong>Período:</strong> ${w((S=s.period)==null?void 0:S.label)} (${w(qe((ie=s.period)==null?void 0:ie.start_iso))} a ${w(qe((W=s.period)==null?void 0:W.end_iso))})</div>
      <div><strong>Emitido em:</strong> ${w($s(s.generated_at))}</div>
      <div><strong>Responsável:</strong> ${w(s.generated_by)}</div>
    </div>
  </header>
  ${Y}
  ${K}
  ${T}
  ${V}
  <footer>
    <span>Documento institucional gerado pelo Pulso RMM · Conformidade LGPD (sem coleta de conteúdo/títulos de documentos).</span>
    <span>Prefeitura do Ipojuca - PE</span>
  </footer>
</body>
</html>`}function ut({token:s,units:a=[]}){var Ee,Ne,xe,ge,be,_e;const[n,P]=l.useState("30D"),[A,c]=l.useState(""),[b,_]=l.useState(""),[G,y]=l.useState("ALL"),[Y,Q]=l.useState("ALL"),[K,ee]=l.useState(["SLA","ENERGY","PRINTING","INVENTORY"]),[h,T]=l.useState(null),[X,V]=l.useState(!0),[se,S]=l.useState(!1),[ie,W]=l.useState(null),p=l.useMemo(()=>{const o=new Set;for(const f of a)f.neighborhood&&o.add(g(f.neighborhood));return[...o].sort((f,q)=>f.localeCompare(q,"pt-BR"))},[a]),le=l.useMemo(()=>G==="ALL"?a:a.filter(o=>g(o.neighborhood||"").toLowerCase()===G.toLowerCase()),[a,G]),ue=l.useCallback(async()=>{if(s){V(!0),W(null);try{const o=await Ce.getExecutiveReport(s,{preset:n,startDate:n==="CUSTOM"?A:null,endDate:n==="CUSTOM"?b:null,unitId:Y,neighborhood:G});T(o)}catch(o){W({err:!0,text:o.message||"Falha ao consolidar relatório executivo."})}finally{V(!1)}}},[s,n,A,b,Y,G]);l.useEffect(()=>{n==="CUSTOM"&&(!A||!b)||ue()},[ue,n,A,b]);function J(o){ee(f=>f.includes(o)?f.length===1?f:f.filter(q=>q!==o):[...f,o])}async function de(){if(!(!s||se)){S(!0),W(null);try{const{blob:o,filename:f}=await Ce.downloadExecutiveReportXlsx(s,{preset:n,startDate:n==="CUSTOM"?A:null,endDate:n==="CUSTOM"?b:null,unitId:Y,neighborhood:G,sections:K}),q=window.URL.createObjectURL(o),F=document.createElement("a");F.href=q,F.download=f,document.body.appendChild(F),F.click(),F.remove(),setTimeout(()=>window.URL.revokeObjectURL(q),5e3),W({err:!1,text:`Planilha Excel (${f}) gerada e registrada na trilha de auditoria.`})}catch(o){W({err:!0,text:o.message||"Falha ao exportar Excel (.xlsx)."})}finally{S(!1)}}}async function O(){var q,F;if(!h)return;W(null);try{await Ce.auditExecutiveReportExport(s,{format:"PDF",preset:((q=h.period)==null?void 0:q.preset)||n,scope:((F=h.filters)==null?void 0:F.scope_label)||"Rede completa",sections:K})}catch{}const o=mt(h,K),f=window.open("","_blank","width=960,height=760");if(!f){W({err:!0,text:"Permita pop-ups no navegador para abrir a visualização de impressão PDF A4."});return}f.document.open(),f.document.write(o),f.document.close(),f.focus(),setTimeout(()=>{try{f.print()}catch{}},350),W({err:!1,text:"Relatório A4 institucional pronto para salvar em PDF (registrado em auditoria)."})}const M=(h==null?void 0:h.sla)||{},k=(h==null?void 0:h.energy)||{},H=(h==null?void 0:h.printing)||{},z=(h==null?void 0:h.inventory_support)||{},I=z.chassis_breakdown||{},te=(h==null?void 0:h.by_unit_consolidated)||[];return e.jsxs(Zs,{"data-executive-reports":"true",children:[e.jsxs(Qs,{children:[e.jsxs(et,{children:[e.jsxs(st,{children:[e.jsxs("label",{children:["Período",e.jsxs("select",{"data-report-filter":"preset",value:n,onChange:o=>P(o.target.value),children:[e.jsx("option",{value:"TODAY",children:"Últimas 24 horas"}),e.jsx("option",{value:"7D",children:"Últimos 7 dias"}),e.jsx("option",{value:"30D",children:"Últimos 30 dias"}),e.jsx("option",{value:"CURRENT_MONTH",children:"Mês atual"}),e.jsx("option",{value:"PREVIOUS_MONTH",children:"Mês anterior"}),e.jsx("option",{value:"CUSTOM",children:"Personalizado"})]})]}),n==="CUSTOM"&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Data inicial",e.jsx("input",{type:"date",value:A,onChange:o=>c(o.target.value)})]}),e.jsxs("label",{children:["Data final",e.jsx("input",{type:"date",value:b,onChange:o=>_(o.target.value)})]})]}),e.jsxs("label",{children:["Bairro / Distrito",e.jsxs("select",{"data-report-filter":"neighborhood",value:G,onChange:o=>{y(o.target.value),Q("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todos os bairros"}),p.map(o=>e.jsx("option",{value:o,children:o},o))]})]}),e.jsxs("label",{children:["Unidade de saúde",e.jsxs("select",{"data-report-filter":"unit",value:Y,onChange:o=>Q(o.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",le.length,")"]}),le.map(o=>e.jsx("option",{value:o.id,children:g(o.name)},o.id))]})]})]}),e.jsxs(tt,{children:[e.jsx(_s,{type:"button",onClick:ue,disabled:X,title:"Recarregar relatório",children:e.jsx(ds,{size:14})}),e.jsxs(_s,{type:"button","data-report-export":"PDF",disabled:!h||X,onClick:O,children:[e.jsx(rs,{size:14}),e.jsx("span",{children:"Exportar PDF (A4)"})]}),e.jsxs(at,{type:"button","data-report-export":"XLSX",disabled:!h||X||se,onClick:de,children:[e.jsx(ls,{size:14}),e.jsx("span",{children:se?"Gerando Excel...":"Exportar Excel (.xlsx)"})]})]})]}),e.jsxs(rt,{children:[e.jsx("span",{className:"sec-title",children:"Seções incluídas no relatório:"}),ht.map(o=>{const f=K.includes(o.key);return e.jsxs(ot,{type:"button","data-report-section":o.key,$active:f,onClick:()=>J(o.key),children:[e.jsx("span",{children:f?"✓":"+"}),e.jsx("span",{children:o.label})]},o.key)})]})]}),ie&&e.jsx(ct,{$err:ie.err,children:ie.text}),X&&!h?e.jsx(ke,{children:e.jsx(Te,{children:e.jsx("span",{style:{fontSize:"0.82rem",color:"#64748B"},children:"Consolidando indicadores executivos da Secretaria de Saúde..."})})}):h?e.jsxs(e.Fragment,{children:[e.jsxs(nt,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:["Relatório Executivo — ",g((Ee=h.filters)==null?void 0:Ee.scope_label)]}),e.jsxs("p",{children:["Período: ",e.jsx("strong",{children:(Ne=h.period)==null?void 0:Ne.label})," (",qe((xe=h.period)==null?void 0:xe.start_iso)," a"," ",qe((ge=h.period)==null?void 0:ge.end_iso),") · ",((be=h.filters)==null?void 0:be.units_count)||0," unidade(s) consolidada(s)"]})]}),e.jsxs("div",{className:"meta-right",children:[e.jsxs("span",{children:["Emitido por ",e.jsx("strong",{children:g(h.generated_by)})]}),e.jsx("span",{children:$s(h.generated_at)})]})]}),e.jsxs(it,{children:[e.jsxs(Ue,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Disponibilidade Geral"]}),e.jsxs("span",{className:"k-val",children:[ne(M.overall_availability_pct,1),"%"]}),e.jsxs("span",{className:"k-sub",children:[I.desktops||0," Desk · ",I.laptops||0," Note · ",M.online_network_devices||0,"/",M.total_network_devices||0," Rede"]})]}),e.jsxs(Ue,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Energia Real / Frota Mês"]}),e.jsx("span",{className:"k-val",children:U(k.real_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[ne(k.real_kwh,1)," kWh · Frota: ",U(k.installed_month_brl),"/mês"]})]}),e.jsxs(Ue,{$dot:"#7C3AED",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Páginas Impressas (LGPD)"]}),e.jsx("span",{className:"k-val",children:Number(H.total_pages||0).toLocaleString("pt-BR")}),e.jsxs("span",{className:"k-sub",children:[H.total_jobs||0," trabalho(s) · ",H.unique_users||0," usuário(s)"]})]}),e.jsxs(Ue,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Produtividade TI & Críticos"]}),e.jsx("span",{className:"k-val",children:(z.remote_sessions_count||0)+(z.remote_tasks_count||0)+(z.chat_messages_count||0)}),e.jsxs("span",{className:"k-sub",children:[z.critical_hardware_count||0," estação(ões) com alerta de hardware"]})]})]}),K.includes("SLA")&&e.jsxs(ke,{"data-report-preview":"SLA",children:[e.jsxs(We,{children:[e.jsxs("h3",{children:[e.jsx(is,{size:15})," 1. SLA, Disponibilidade e Consolidado por Unidade"]}),e.jsxs("span",{className:"tag",children:[M.open_alerts||0," alerta(s) aberto(s) · ",M.inactive_24h_count||0," inativo(s) >24h"]})]}),e.jsx(Te,{children:e.jsx(Re,{children:e.jsxs(De,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade de saúde"}),e.jsx("th",{children:"Bairro"}),e.jsx("th",{className:"num",children:"PCs Online"}),e.jsx("th",{className:"num",children:"Desk / Note"}),e.jsx("th",{className:"num",children:"Rede Online"}),e.jsx("th",{className:"num",children:"Disp."}),e.jsx("th",{className:"num",children:"Energia Real"}),e.jsx("th",{className:"num",children:"Frota / Mês"}),e.jsx("th",{className:"num",children:"Páginas"}),e.jsx("th",{className:"num",children:"Alertas"})]})}),e.jsx("tbody",{children:te.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:10,style:{textAlign:"center",color:"#64748B",padding:18},children:"Nenhuma unidade encontrada para o filtro selecionado."})}):te.map(o=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:g(o.unit_name)}),e.jsx("td",{style:{color:"#64748B"},children:g(o.neighborhood)}),e.jsxs("td",{className:"num",children:[o.online_machines,"/",o.total_machines]}),e.jsxs("td",{className:"num",children:[o.desktops_count||0,"D · ",o.laptops_count||0,"NB",o.other_chassis_count?` · ${o.other_chassis_count}O`:""]}),e.jsxs("td",{className:"num",children:[o.online_network_devices,"/",o.total_network_devices]}),e.jsxs("td",{className:"num",style:{fontWeight:700,color:o.availability_pct>=90?"#166534":"#B45309"},children:[ne(o.availability_pct,1),"%"]}),e.jsx("td",{className:"num",children:U(o.energy_real_brl)}),e.jsx("td",{className:"num",children:U(o.energy_installed_month_brl)}),e.jsx("td",{className:"num",children:Number(o.printed_pages||0).toLocaleString("pt-BR")}),e.jsx("td",{className:"num",children:o.open_alerts})]},o.unit_id))})]})})})]}),K.includes("ENERGY")&&e.jsxs(ke,{"data-report-preview":"ENERGY",children:[e.jsxs(We,{children:[e.jsxs("h3",{children:[e.jsx(Xe,{size:15})," 2. Consumo de Energia Elétrica (Real + Projeção da Frota Instalada)"]}),e.jsxs("span",{className:"tag",children:[g(k.city_name)," · ",U(k.effective_tariff_brl,3),"/kWh"]})]}),e.jsxs(Te,{children:[e.jsxs(fs,{children:[e.jsxs(je,{children:[e.jsx("span",{className:"ms-lbl",children:"Potência Instantânea"}),e.jsxs("strong",{className:"ms-val",children:[Math.round(Number(k.live_watts||0))," W"]}),e.jsx("span",{className:"ms-hint",children:"Equipamentos online agora"})]}),e.jsxs(je,{children:[e.jsxs("span",{className:"ms-lbl",children:["Consumo Real (",(_e=h.period)==null?void 0:_e.label,")"]}),e.jsx("strong",{className:"ms-val",children:U(k.real_cost_brl)}),e.jsxs("span",{className:"ms-hint",children:[ne(k.real_kwh,2)," kWh · ",ne(k.co2_kg,2)," kg CO₂"]})]}),e.jsxs(je,{children:[e.jsx("span",{className:"ms-lbl",children:"Gasto Fora do Expediente"}),e.jsx("strong",{className:"ms-val",children:U(k.after_hours_cost_brl)}),e.jsxs("span",{className:"ms-hint",children:["Economia potencial: ",U(k.estimated_monthly_savings_brl),"/mês"]})]}),e.jsxs(je,{children:[e.jsx("span",{className:"ms-lbl",children:"Frota Instalada (Hora / Dia / Mês)"}),e.jsxs("strong",{className:"ms-val",children:[U(k.installed_month_brl),"/mês"]}),e.jsxs("span",{className:"ms-hint",children:[U(k.installed_hour_brl),"/h · ",U(k.installed_day_brl),"/dia"]})]})]}),(k.top_consumers||[]).length>0&&e.jsx(Re,{children:e.jsxs(De,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Top Consumidores (PCs e Ativos de Rede)"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{children:"Categoria"}),e.jsx("th",{className:"num",children:"Potência"}),e.jsx("th",{className:"num",children:"kWh Período"}),e.jsx("th",{className:"num",children:"Custo Real"})]})}),e.jsx("tbody",{children:k.top_consumers.slice(0,10).map((o,f)=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:g(o.name)}),e.jsx("td",{style:{color:"#64748B"},children:g(o.unit_name)}),e.jsx("td",{children:ks(o)}),e.jsxs("td",{className:"num",children:[Math.round(Number(o.live_watts||0))," W"]}),e.jsx("td",{className:"num",children:ne(o.period_kwh,2)}),e.jsx("td",{className:"num",style:{fontWeight:700},children:U(o.period_cost_brl)})]},`${o.asset_type}-${o.id||f}`))})]})})]})]}),K.includes("PRINTING")&&e.jsxs(ke,{"data-report-preview":"PRINTING",children:[e.jsxs(We,{children:[e.jsxs("h3",{children:[e.jsx(rs,{size:15})," 3. Auditoria de Impressões por Impressora e Usuário"]}),e.jsxs("span",{className:"tag",children:[e.jsx(zs,{size:11,style:{verticalAlign:"middle",marginRight:4}}),"LGPD · Sem coleta de títulos de documentos"]})]}),e.jsx(Te,{children:e.jsxs(lt,{children:[e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:"0.75rem",fontWeight:700,marginBottom:6,color:"#475569"},children:["Ranking por Impressora (",(H.by_printer||[]).length,")"]}),e.jsx(Re,{children:e.jsxs(De,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Impressora"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{className:"num",children:"Toner"}),e.jsx("th",{className:"num",children:"Páginas"})]})}),e.jsx("tbody",{children:(H.by_printer||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:4,style:{textAlign:"center",color:"#64748B",padding:14},children:"Sem impressões registradas no período."})}):H.by_printer.slice(0,10).map((o,f)=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:g(o.name)}),e.jsx("td",{style:{color:"#64748B"},children:g(o.unit_name)}),e.jsx("td",{className:"num",children:o.min_toner_pct!==null&&o.min_toner_pct!==void 0?`${o.min_toner_pct}%`:"—"}),e.jsx("td",{className:"num",style:{fontWeight:700},children:Number(o.pages_total||0).toLocaleString("pt-BR")})]},`${o.device_id||o.name}-${f}`))})]})})]}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:"0.75rem",fontWeight:700,marginBottom:6,color:"#475569"},children:["Ranking por Usuário (",(H.by_user||[]).length,")"]}),e.jsx(Re,{children:e.jsxs(De,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Usuário"}),e.jsx("th",{children:"Estações"}),e.jsx("th",{className:"num",children:"Trab."}),e.jsx("th",{className:"num",children:"Páginas"})]})}),e.jsx("tbody",{children:(H.by_user||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:4,style:{textAlign:"center",color:"#64748B",padding:14},children:"Sem usuários auditados no período."})}):H.by_user.slice(0,10).map(o=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:o.user_name}),e.jsx("td",{style:{color:"#64748B"},children:(o.machines||[]).join(", ")||"—"}),e.jsx("td",{className:"num",children:o.jobs_count}),e.jsx("td",{className:"num",style:{fontWeight:700},children:Number(o.pages_total||0).toLocaleString("pt-BR")})]},o.user_name))})]})})]})]})})]}),K.includes("INVENTORY")&&e.jsxs(ke,{"data-report-preview":"INVENTORY",children:[e.jsxs(We,{children:[e.jsxs("h3",{children:[e.jsx(ws,{size:15})," 4. Inventário Crítico & Produtividade da Equipe de TI"]}),e.jsxs("span",{className:"tag",children:[e.jsx(As,{size:11,style:{verticalAlign:"middle",marginRight:4}}),I.desktops||0," Desktop(s) · ",I.laptops||0," Notebook(s)",(I.mini_pcs||0)+(I.all_in_ones||0)+(I.servers||0)>0?` · ${(I.mini_pcs||0)+(I.all_in_ones||0)+(I.servers||0)} outro(s)`:""]})]}),e.jsxs(Te,{children:[e.jsxs(fs,{children:[e.jsxs(je,{children:[e.jsx("span",{className:"ms-lbl",children:"Desktops × Notebooks"}),e.jsxs("strong",{className:"ms-val",children:[I.desktops||0," / ",I.laptops||0]}),e.jsxs("span",{className:"ms-hint",children:["Total: ",z.total_machines||0," estação(ões) no escopo"]})]}),e.jsxs(je,{children:[e.jsx("span",{className:"ms-lbl",children:"Acessos Remotos (RustDesk)"}),e.jsx("strong",{className:"ms-val",children:z.remote_sessions_count||0}),e.jsx("span",{className:"ms-hint",children:"Sessões iniciadas no período"})]}),e.jsxs(je,{children:[e.jsx("span",{className:"ms-lbl",children:"Tarefas Remotas / Chat TI"}),e.jsxs("strong",{className:"ms-val",children:[z.remote_tasks_count||0," / ",z.chat_messages_count||0]}),e.jsx("span",{className:"ms-hint",children:"Ações assinadas e mensagens"})]}),e.jsxs(je,{children:[e.jsx("span",{className:"ms-lbl",children:"Desligamentos Auto / Adiamentos"}),e.jsxs("strong",{className:"ms-val",children:[z.auto_shutdowns_count||0," / ",z.user_defers_count||0]}),e.jsx("span",{className:"ms-hint",children:"Política fora do expediente"})]})]}),e.jsx(Re,{children:e.jsxs(De,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsxs("th",{children:["Estações com Pontos de Atenção (",(z.critical_machines||[]).length,")"]}),e.jsx("th",{children:"Tipo"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{className:"num",children:"RAM"}),e.jsx("th",{className:"num",children:"Disco"}),e.jsx("th",{children:"Alertas de Hardware / Energia"})]})}),e.jsx("tbody",{children:(z.critical_machines||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:6,style:{textAlign:"center",color:"#166534",padding:14,fontWeight:600},children:"Nenhuma estação com disco cheio, RAM crítica ou temperatura elevada neste escopo."})}):z.critical_machines.slice(0,15).map(o=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:o.hostname}),e.jsx("td",{children:o.chassis_label||cs(o.chassis_type)}),e.jsx("td",{style:{color:"#64748B"},children:g(o.unit_name)}),e.jsxs("td",{className:"num",children:[o.ram_gb," GB"]}),e.jsxs("td",{className:"num",children:[o.disk_usage_pct,"%"]}),e.jsx("td",{children:(o.hardware_flags||[]).map(f=>e.jsx(dt,{$tone:f.includes("Disco")||f.includes("Temperatura")?"crit":"warn",children:f},f))})]},o.id))})]})})]})]})]}):null]})}const xt=d.div`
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
`,gt=d.div`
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
`,Qe=d.button`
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
`,bt=d.div`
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
`,Fe=d.button`
  position: relative;
  border: none;
  background: transparent;
  padding: 9px 2px 11px;
  font-size: 0.84rem;
  font-weight: ${({$active:s})=>s?700:500};
  color: ${({$active:s,theme:a})=>s?a.colors.textPrimary:a.colors.textSecondary};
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
    background: ${({$active:s,theme:a})=>s?a.colors.brandPrimary:"transparent"};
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
    color: ${({$active:s,theme:a})=>s?a.colors.brandPrimary:a.colors.textSecondary};
  }
`,_t=d.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Ge=d.div`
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
`,js=d.div`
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
`,ft=d.div`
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
`,jt=d.button`
  height: 26px;
  padding: 0 10px;
  border-radius: 5px;
  border: none;
  background: ${({$active:s,theme:a})=>s?a.colors.brandPrimarySubtle:"transparent"};
  color: ${({$active:s,theme:a})=>s?a.colors.brandPrimary:a.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({$active:s})=>s?700:500};
  cursor: pointer;

  &:hover {
    color: ${({theme:s})=>s.colors.textPrimary};
  }
`,Es=d.div`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  overflow: hidden;
`,Ns=d.div`
  width: 100%;
  overflow-x: auto;
`,Ss=d.table`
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
`,es=d.span`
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
`,Et=d.button`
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
`,ss=d.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:s})=>s.colors.textSecondary};
  font-size: 0.82rem;
`,Nt=d.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 10px 14px;
  border-top: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  background: ${({theme:s})=>s.colors.bgSurfaceSubtle};
  font-size: 0.74rem;
  color: ${({theme:s})=>s.colors.textSecondary};

  .footer-meta {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .cat-count {
    font-variant-numeric: tabular-nums;
    font-weight: 600;
    color: ${({theme:s})=>s.colors.textPrimary};
  }
`,St=d.span`
  margin-left: 5px;
  font-size: 0.68rem;
  font-weight: 700;
  opacity: 0.78;
  font-variant-numeric: tabular-nums;
`,yt=d.div`
  margin-top: 2px;
  font-family: ${({theme:s})=>s.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.69rem;
  font-weight: 600;
  color: #0f766e;
`,vt=d.div`
  margin-top: 2px;
  font-size: 0.66rem;
  color: ${({theme:s})=>s.colors.textMuted||s.colors.textSecondary};
  white-space: nowrap;
`;function ts(s){if(!s)return"—";const a=new Date(s);return Number.isNaN(a.getTime())?"—":a.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"})}const He={AUTH_LOGIN_SUCCESS:"Login realizado",AUTH_LOGIN_FAILED:"Tentativa de login negada",AUTH_LOGOUT:"Logout realizado",AUTH_PASSWORD_CHANGED:"Senha própria alterada",AUTH_PASSWORD_CHANGE_FAILED:"Falha na troca de senha",USER_CREATED:"Usuário criado",USER_UPDATED:"Usuário editado",USER_PASSWORD_RESET:"Senha redefinida (Admin)",USER_DELETED:"Usuário excluído",REMOTE_SESSION_STARTED:"Acesso remoto iniciado",REMOTE_SESSION_ENDED:"Acesso remoto encerrado",REMOTE_PASSWORD_ROTATED:"Senha remota rotacionada",REMOTE_CONFIG_UPDATED:"Config. de acesso remoto atualizada",REMOTE_TASK_DISPATCHED:"Ação remota enviada",REMOTE_TASK_RESULT:"Retorno de ação remota",REMOTE_TASK_DISPATCH_ERROR:"Erro ao despachar ação",MANUAL_TELEMETRY_REFRESH:"Coleta manual de telemetria",AGENT_OTA_UPDATE_REQUESTED:"Atualização OTA enviada",AGENT_OTA_UPDATE_ALL_REQUESTED:"Atualização OTA global",AGENT_INSTALLER_DOWNLOADED:"Instalador baixado",AGENT_AUTO_ENROLLED:"Estação cadastrada",AGENT_REBOUND:"Reassociação de hardware",AGENT_REVOKED:"Agente revogado",AGENT_UNREVOKED:"Agente reativado",AGENT_DISCONNECTED:"Agente desconectado",AGENT_AUTH_FAILED:"Auth de agente recusada",AGENT_MESSAGE_SENT:"Mensagem enviada (TI)",AGENT_MESSAGE_RECEIVED:"Mensagem recebida (PC)",AGENT_MESSAGES_ACKNOWLEDGED:"Conversa visualizada / atendida",ENDPOINT_POLICY_CREATED:"Política de bloqueio criada",ENDPOINT_POLICY_UPDATED:"Política de bloqueio atualizada",ENDPOINT_POLICY_DELETED:"Política de bloqueio removida",ENDPOINT_POLICY_ENFORCED:"Bloqueio aplicado na estação",ENDPOINT_CATEGORY_CREATED:"Categoria de sites criada",ENDPOINT_CATEGORY_UPDATED:"Categoria de sites atualizada",ENDPOINT_CATEGORY_DELETED:"Categoria de sites excluída",ENDPOINT_CATEGORY_RESET:"Categoria de sites restaurada",NETWORK_DEVICE_CREATED:"Ativo de rede cadastrado",NETWORK_DEVICE_UPDATED:"Ativo de rede atualizado",NETWORK_DEVICE_DELETED:"Ativo de rede removido",NETWORK_DEVICE_PROBE_NOW:"Teste manual de ativo de rede",NETWORK_ALERT_ACKNOWLEDGED:"Alerta de ativo reconhecido",NETWORK_DISCOVERY_REQUESTED:"Varredura de rede solicitada",NETWORK_DISCOVERY_COMPLETED:"Varredura de rede concluída",UNIT_PROBE_UPDATED:"Sonda local da unidade atualizada",MACHINE_RELOCATED:"Estação movida",MACHINE_DELETED:"Estação removida",UNIT_CREATED:"Unidade criada",UNIT_UPDATED:"Unidade editada",UNIT_DELETED:"Unidade excluída",UNIT_CORPORATE_TEMPLATE_APPLIED:"Planta empresarial (2 andares) aplicada",UNIT_LAYOUT_REORGANIZED:"Corredores da planta reorganizados",SECTOR_CREATED:"Setor criado",SECTOR_UPDATED:"Setor editado",SECTOR_DELETED:"Setor excluído",SECURITY_BLOCKED_ARBITRARY_COMMAND:"Comando livre bloqueado",SECURITY_BLOCKED_UNKNOWN_TASK:"Tarefa desconhecida bloqueada",SECURITY_BLOCKED_INSUFFICIENT_ROLE:"Ação bloqueada (RBAC)",SECURITY_BLOCKED_TASK_RESULT_SPOOF:"Spoof de tarefa bloqueado",SECURITY_BLOCKED_ACTIVE_AGENT_REBIND:"Rebind ativo bloqueado",HARDWARE_KEY_CONFLICT:"Conflito de hardware",NETWORK_DEVICE_IP_CHANGED:"IP DHCP atualizado automaticamente",ENERGY_SETTINGS_UPDATED:"Tarifa de energia atualizada",UNIT_ENERGY_SETTINGS_UPDATED:"Regime 24h/expediente da unidade atualizado",MACHINE_ENERGY_CALIBRATED:"Potência (W) da estação calibrada",MACHINE_CHASSIS_UPDATED:"Tipo de equipamento atualizado (Desktop/Notebook)",NETDEV_ENERGY_CALIBRATED:"Potência (W) do ativo calibrada",EXECUTIVE_REPORT_EXPORTED:"Relatório executivo exportado",POWER_SCHEDULE_CREATED:"Agenda de desligamento criada",POWER_SCHEDULE_UPDATED:"Agenda de desligamento atualizada",POWER_SCHEDULE_DELETED:"Agenda de desligamento removida",AGENT_POWER_SCHEDULED_SHUTDOWN:"Desligamento automático executado",AGENT_POWER_USER_DEFERRED:"Desligamento adiado pelo usuário"};function ys(s){let a=String(s??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(a)&&(a=`'${a}`),`"${a.replace(/"/g,'""')}"`}function os(s){if(!s)return"—";const a=String(s).split(",")[0].trim().replace(/^::ffff:/i,"");return a?a==="::1"?"127.0.0.1":a:"—"}function ns(s){if(!s)return{};if(typeof s=="object"&&!Array.isArray(s))return s;if(typeof s=="string")try{const a=JSON.parse(s);return a&&typeof a=="object"?a:{}}catch{return{}}return{}}function Ye(s,a){const n=ns(s==null?void 0:s.details_json),P=[s==null?void 0:s.machine_ip,n==null?void 0:n.machine_ip,s!=null&&s.machine_id?a==null?void 0:a.get(Number(s.machine_id)):null];for(const A of P){const c=os(A);if(c&&c!=="—"&&c!=="0.0.0.0"&&c!=="127.0.0.1")return c}return null}function wt(s){return!!(!s||s==="—"||s==="127.0.0.1"||s==="0.0.0.0"||s==="localhost"||/^10\./.test(s)||/^192\.168\./.test(s)||/^172\.(1[6-9]|2\d|3[0-1])\./.test(s))}function At(s){return!s||s==="—"?"":s==="127.0.0.1"?"Localhost (VPS)":wt(s)?"Rede interna":"NAT / Internet"}function $t(s){const a=Math.max(0,Math.round(Number(s||0)));if(a<60)return`${a}s`;const n=Math.floor(a/60),P=a%60;return n<60?`${n}m ${P}s`:`${Math.floor(n/60)}h ${n%60}m`}function Ke(s=""){const a=String(s).toUpperCase();return a.startsWith("REMOTE_SESSION")||a==="REMOTE_PASSWORD_ROTATED"||a==="REMOTE_CONFIG_UPDATED"?{category:"REMOTE",color:"#0F766E",bg:"rgba(15, 118, 110, 0.12)"}:a.startsWith("SECURITY_")||a.startsWith("ENDPOINT_POLICY")||a.startsWith("ENDPOINT_CATEGORY")||a.includes("FAILED")||a.includes("REVOKED")||a.includes("CONFLICT")||a.includes("ERROR")?{category:"SECURITY",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"}:a.startsWith("REMOTE_TASK")||a.startsWith("AGENT_OTA")||a.startsWith("AGENT_POWER")||a==="MANUAL_TELEMETRY_REFRESH"||a.startsWith("AGENT_MESSAGE")?{category:"TASKS",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"}:a.startsWith("USER_")||a.startsWith("AUTH_")?{category:"USERS",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"}:{category:"INFRA",color:"#475569",bg:"rgba(100, 116, 139, 0.11)"}}function Ve(s,a=""){if(!s)return"—";let n=s;if(typeof s=="string")try{n=JSON.parse(s)}catch{return s.slice(0,160)}if(typeof n!="object"||n===null)return String(n);const P=String(a||"").toUpperCase();if(P==="REMOTE_SESSION_STARTED"){const c=[];return n.rustdesk_id&&c.push(`RustDesk ID ${n.rustdesk_id}`),n.reason?c.push(`Motivo: ${n.reason}`):c.push("Acesso remoto desassistido"),(n.unit_name||n.sector_name)&&c.push([n.unit_name,n.sector_name].filter(Boolean).join(" · ")),n.session_uuid&&c.push(`Sessão ${String(n.session_uuid).slice(0,8)}`),c.join(" · ")}if(P==="REMOTE_SESSION_ENDED"){const c=[];return n.duration_seconds!==void 0&&n.duration_seconds!==null&&c.push(`Duração: ${$t(n.duration_seconds)}`),n.ended_by==="RUSTDESK_CLOSED"?c.push("Encerrado ao fechar RustDesk"):n.ended_by==="DASHBOARD_OPERATOR"&&c.push("Encerrado pelo painel"),n.password_rotation_requested&&c.push("Rotação de senha solicitada"),(n.unit_name||n.sector_name)&&c.push([n.unit_name,n.sector_name].filter(Boolean).join(" · ")),c.join(" · ")||"Sessão remota encerrada"}if(P==="REMOTE_PASSWORD_ROTATED"){const c=[];return c.push(n.rotation_reason==="POST_SESSION"?"Nova senha aplicada após encerramento da sessão":"Nova senha criptografada aplicada na estação"),n.rustdesk_id&&c.push(`RustDesk ID ${n.rustdesk_id}`),(n.unit_name||n.sector_name)&&c.push([n.unit_name,n.sector_name].filter(Boolean).join(" · ")),(Number(n.unattended_ready)===1||n.unattended_ready===!0)&&c.push("Acesso desassistido pronto"),c.join(" · ")}if(P==="REMOTE_CONFIG_UPDATED"){const c=[];return n.server_host&&c.push(`Servidor ${n.server_host}`),n.default_access_mode&&c.push(`Modo: ${n.default_access_mode==="UNATTENDED"?"Desassistido":n.default_access_mode}`),c.push(Number(n.is_enabled)||n.is_enabled===!0?"Acesso ativo":"Acesso desativado"),c.join(" · ")}if(n.task_title&&n.output_summary)return`${n.task_title} (${n.status||"OK"}): ${String(n.output_summary).slice(0,160)}`;if(n.task_title&&n.task_code)return`${n.task_title} (${n.task_code}) · ${n.task_id||""}`.replace(/\s*·\s*$/,"");const A=Object.entries(n).filter(([,c])=>c!=null&&c!=="").slice(0,5).map(([c,b])=>{const _=typeof b=="object"?JSON.stringify(b):String(b);return`${c}: ${_}`});return A.length>0?A.join(" · "):"—"}function Tt({token:s,units:a=[],allMachines:n=[],alerts:P=[],networkAlerts:A=[],currentUser:c,latestAuditEvent:b=null,energySyncNonce:_=0,unseenAlertsCount:G=0,onMarkAlertsSeen:y,onOpenMachineInMap:Y,onOpenEnergySettings:Q,onOpenPowerSchedules:K,onRefreshFleet:ee}){const h=(c==null?void 0:c.role)==="ADMIN_N2",[T,X]=l.useState("ALERTS"),[V,se]=l.useState(""),[S,ie]=l.useState("ALL"),[W,p]=l.useState("ALL"),[le,ue]=l.useState("ALL"),[J,de]=l.useState([]),[O,M]=l.useState(0),[k,H]=l.useState(!1),[z,I]=l.useState(null),[te,Ee]=l.useState(0),[Ne,xe]=l.useState(!1),[ge,be]=l.useState(!1),[_e,o]=l.useState(""),[f,q]=l.useState(""),[F,t]=l.useState(""),[j,R]=l.useState("ALL"),[$,C]=l.useState([]),ae=l.useRef(0),N=l.useRef(new Set),we=100;l.useEffect(()=>{const r=setTimeout(()=>{t(f.trim())},220);return()=>clearTimeout(r)},[f]);const pe=l.useMemo(()=>{const r=new Map;for(const i of n||[])i!=null&&i.id&&(i!=null&&i.ip_address)&&r.set(Number(i.id),i.ip_address);return r},[n]),ce=c!=null&&c.id?`rmm.lastSeenAuditId.${c.id}`:"rmm.lastSeenAuditId.anon",[Z,Le]=l.useState(()=>{try{const r=window.localStorage.getItem(ce),i=Number(r);return Number.isFinite(i)&&i>0?i:null}catch{return null}});l.useEffect(()=>{try{const r=window.localStorage.getItem(ce),i=Number(r);Le(Number.isFinite(i)&&i>0?i:null),C([])}catch{Le(null),C([])}},[ce]);const me=l.useMemo(()=>{const r=J.reduce((i,E)=>Math.max(i,Number(E.id||0)),0);return Math.max(r,Number(te||0))},[J,te]);l.useEffect(()=>{if(!(!h||me<=0)&&Z===null){Le(me),C([]);try{window.localStorage.setItem(ce,String(me))}catch{}}},[h,me,Z,ce]),l.useEffect(()=>{if(!(!h||T!=="AUDIT"||me<=0)&&(C([]),Z===null||me>Z)){Le(me);try{window.localStorage.setItem(ce,String(me))}catch{}}},[h,T,me,Z,ce]);const hs=l.useMemo(()=>{if(!h||T==="AUDIT"||Z===null)return 0;const r=new Set;for(const i of $)Number(i)>Z&&r.add(Number(i));if(j==="ALL"&&!F)for(const i of J){const E=Number(i.id||0);E>Z&&r.add(E)}return r.size>0?r.size:te>Z?1:0},[h,T,Z,$,J,j,F,te]);l.useEffect(()=>{T==="ALERTS"&&G>0&&y&&y()},[T,G,y]);const ye=l.useCallback(async({silent:r=!1,append:i=!1,offset:E=0}={})=>{if(!s||!h)return;const m=++ae.current;i?be(!0):r||xe(!0),o("");try{const x=await Ce.getAuditLogs(s,{category:j,q:F,limit:we,offset:E});if(m!==ae.current)return;const v=Array.isArray(x==null?void 0:x.logs)?x.logs:[],u=typeof(x==null?void 0:x.total)=="number"?x.total:v.length;i?de(re=>{const Se=new Set(re.map(ve=>Number(ve.id))),Oe=[...re,...v.filter(ve=>!Se.has(Number(ve.id)))];return H(Oe.length<u),Oe}):r&&E===0?de(re=>{const Se=new Set(v.map(Je=>Number(Je.id))),Oe=re.filter(Je=>!Se.has(Number(Je.id))),ve=[...v,...Oe];return H(ve.length<u),ve}):(de(v),H(!!((x==null?void 0:x.has_more)??v.length<u))),M(u),x!=null&&x.category_counts&&I(x.category_counts);const B=Number((x==null?void 0:x.latest_global_id)||0);B>0&&Ee(re=>Math.max(re,B))}catch(x){m===ae.current&&o((x==null?void 0:x.message)||"Não foi possível carregar a trilha de auditoria.")}finally{m===ae.current&&(i?be(!1):r||xe(!1))}},[s,h,j,F]);l.useEffect(()=>{h&&ye({silent:!1,append:!1,offset:0})},[h,ye]),l.useEffect(()=>{if(!h||T!=="AUDIT")return;const r=setInterval(()=>{ye({silent:!0,append:!1,offset:0})},1e4);return()=>clearInterval(r)},[h,T,ye]),l.useEffect(()=>{if(!h||!b||!b.id)return;const r=Number(b.id);if(!r)return;if(Ee(v=>Math.max(v,r)),!N.current.has(r)){if(N.current.add(r),N.current.size>500){const u=N.current.values().next().value;N.current.delete(u)}T!=="AUDIT"&&C(u=>u.includes(r)?u:[...u,r]);const v=Ke(b.action_type).category;I(u=>{if(!u)return u;const B={...u,ALL:Number(u.ALL||0)+1};return v==="REMOTE"?(B.REMOTE=Number(u.REMOTE||0)+1,B.TASKS=Number(u.TASKS||0)+1):B[v]!==void 0&&(B[v]=Number(u[v]||0)+1),B})}const E=Ke(b.action_type);if(!(j==="ALL"||(j==="TASKS"?E.category==="TASKS"||E.category==="REMOTE":E.category===j)))return;const x=F.toLowerCase();if(x){const v=Ye(b,pe),u=typeof b.details_json=="string"?b.details_json:JSON.stringify(b.details_json||{});if(![b.action_type,He[b.action_type]||"",b.user_name,b.user_email,b.machine_hostname,v,b.ip_address,Ve(b.details_json,b.action_type),u].map(re=>g(String(re||"")).toLowerCase()).join(" ").includes(x))return}de(v=>v.some(u=>Number(u.id)===r)?v:(M(u=>u+1),[b,...v]))},[h,b,T,j,F,pe]);const Ie=l.useMemo(()=>{const r=Date.now(),i=n.map(m=>{const x=m.health_status==="OFFLINE",v=m.last_seen_at?Math.max(0,Math.floor((r-new Date(m.last_seen_at).getTime())/1e3)):0,u=Math.max(0,Math.floor(Number(m.idle_seconds||0))),B=x?v:u;return B<86400||P.some(Se=>Number(Se.machine_id)===Number(m.id)&&Se.metric_name==="INACTIVITY_24H"&&Se.status!=="RESOLVED")?null:{id:`live-inact-${m.id}`,machine_id:m.id,unit_id:m.unit_id,hostname:m.hostname,unit_name:m.unit_name||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"OPEN",message:x?`Estação sem comunicação há mais de 24h (${Math.floor(B/3600)}h).`:`Estação ligada sem interação há mais de 24h (${Math.floor(B/3600)}h).`,created_at:m.last_seen_at||new Date().toISOString()}}).filter(Boolean),E=(A||[]).map(m=>({id:`net-${m.id}`,machine_id:null,network_device_id:m.device_id,unit_id:m.unit_id,hostname:`${m.device_name||"Ativo de Rede"} (${m.device_ip||"LAN"})`,unit_name:m.unit_name||"",severity:m.severity==="OFFLINE"?"CRITICAL":m.severity||"WARNING",metric_name:m.alert_type||"NETWORK_DEVICE",status:m.status||"OPEN",message:m.message,created_at:m.opened_at||new Date().toISOString(),external_ticket_id:m.external_ticket_id||null,is_network_device:!0}));return[...i,...E,...P]},[n,P,A]),Pe=l.useMemo(()=>{let r=0,i=0,E=0,m=0;for(const x of Ie)x.status==="RESOLVED"?m+=1:(r+=1,x.severity==="CRITICAL"&&(i+=1),x.metric_name==="INACTIVITY_24H"&&(E+=1));return{open:r,critical:i,inactivity:E,resolved:m}},[Ie]),ps=l.useMemo(()=>{const r=V.trim().toLowerCase();return Ie.filter(i=>{if(S!=="ALL"&&i.severity!==S||W==="OPEN"&&i.status==="RESOLVED"||W==="RESOLVED"&&i.status!=="RESOLVED")return!1;if(le!=="ALL"){const E=n.find(x=>Number(x.id)===Number(i.machine_id)),m=i.unit_id||(E==null?void 0:E.unit_id);if(Number(m)!==Number(le))return!1}return!(r&&![i.hostname,i.unit_name,i.message,i.metric_name,i.status].map(m=>g(String(m||"")).toLowerCase()).join(" ").includes(r))})},[Ie,S,W,le,V,n]),fe=l.useMemo(()=>{const r=f.trim().toLowerCase();return J.filter(i=>{const E=Ke(i.action_type);if(j!=="ALL"){if(j==="TASKS"){if(E.category!=="TASKS"&&E.category!=="REMOTE")return!1}else if(E.category!==j)return!1}if(r){const m=Ye(i,pe),x=typeof i.details_json=="string"?i.details_json:JSON.stringify(i.details_json||{});if(![i.action_type,He[i.action_type]||"",i.user_name,i.user_email,i.machine_hostname,m,i.ip_address,Ve(i.details_json,i.action_type),x].map(u=>g(String(u||"")).toLowerCase()).join(" ").includes(r))return!1}return!0})},[J,j,f,pe]);function Ts(){const r=["Data/Hora","Evento","Codigo","Operador","Email","Estacao","IP Estacao (LAN)","IP Origem (WAN)","Detalhes"],i=fe.map(u=>{const B=ns(u.details_json),re=Ye(u,pe)||"";return[ts(u.created_at),He[u.action_type]||u.action_type,u.action_type,g(u.user_name||(B==null?void 0:B.operator_name)||"Sistema / Agente"),u.user_email||"",u.machine_hostname||(B==null?void 0:B.hostname)||"",re,os(u.ip_address),Ve(u.details_json,u.action_type)]}),E=[r.map(ys).join(";"),...i.map(u=>u.map(ys).join(";"))],m=new Blob([`\uFEFF${E.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),x=window.URL.createObjectURL(m),v=document.createElement("a");v.href=x,v.download=`pulso-rmm-auditoria-${new Date().toISOString().slice(0,10)}.csv`,document.body.appendChild(v),v.click(),v.remove(),setTimeout(()=>window.URL.revokeObjectURL(x),4e3)}function Rs(r){const i=n.find(E=>Number(E.id)===Number(r.machine_id));i&&(Y==null||Y(i))}return e.jsxs(xt,{children:[e.jsxs(gt,{children:[e.jsxs("div",{children:[e.jsx("h1",{children:"Monitoramento e auditoria"}),e.jsx("p",{children:"Acompanhamento de incidentes da frota e trilha auditável de ações remotas, acessos e segurança."})]}),e.jsxs("div",{style:{display:"inline-flex",gap:8,alignItems:"center"},children:[T==="AUDIT"&&h&&e.jsxs(Qe,{type:"button",onClick:Ts,disabled:fe.length===0,title:"Exportar trilha de auditoria filtrada em CSV",children:[e.jsx(ls,{size:14}),e.jsxs("span",{children:["Exportar CSV (",fe.length,")"]})]}),e.jsxs(Qe,{type:"button",onClick:()=>{ee==null||ee(),h&&ye()},children:[e.jsx(ds,{size:14}),e.jsx("span",{children:"Atualizar"})]})]})]}),e.jsxs(bt,{children:[e.jsxs(Fe,{type:"button","data-monitoring-tab":"ALERTS",$active:T==="ALERTS",onClick:()=>X("ALERTS"),children:[e.jsx("span",{children:"Alertas da frota"}),G>0&&e.jsx("span",{className:"t-badge","data-alerts-unseen-badge":"true",children:G})]}),e.jsxs(Fe,{type:"button","data-monitoring-tab":"ENERGY",$active:T==="ENERGY",onClick:()=>X("ENERGY"),children:[e.jsx(Xe,{size:13}),e.jsx("span",{children:"Consumo de Energia"})]}),e.jsxs(Fe,{type:"button","data-monitoring-tab":"REPORTS",$active:T==="REPORTS",onClick:()=>X("REPORTS"),children:[e.jsx(As,{size:13}),e.jsx("span",{children:"Relatórios"})]}),h&&e.jsxs(Fe,{type:"button","data-monitoring-tab":"AUDIT",$active:T==="AUDIT",onClick:()=>X("AUDIT"),children:[e.jsx("span",{children:"Trilha de auditoria"}),hs>0&&e.jsx("span",{className:"t-badge","data-audit-unseen-badge":"true",children:hs})]})]}),T==="REPORTS"?e.jsx(ut,{token:s,units:a}):T==="ENERGY"?e.jsx(Js,{token:s,units:a,currentUser:c,energySyncNonce:_,onOpenMachineInMap:r=>{const i=n.find(E=>Number(E.id)===Number(r));i&&Y&&Y(i)},onOpenEnergySettings:Q,onOpenPowerSchedules:K}):T==="ALERTS"?e.jsxs(e.Fragment,{children:[e.jsxs(_t,{children:[e.jsxs(Ge,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Alertas ativos"]}),e.jsx("span",{className:"k-val",children:Pe.open})]}),e.jsxs(Ge,{$color:"#C81E1E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Críticos abertos"]}),e.jsx("span",{className:"k-val",children:Pe.critical})]}),e.jsxs(Ge,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Inatividade >24h"]}),e.jsx("span",{className:"k-val",children:Pe.inactivity})]}),e.jsxs(Ge,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Resolvidos"]}),e.jsx("span",{className:"k-val",children:Pe.resolved})]})]}),e.jsxs(js,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(as,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alertas",placeholder:"Buscar estação, unidade, métrica ou mensagem...",value:V,onChange:r=>se(r.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por severidade",value:S,onChange:r=>ie(r.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas severidades"}),e.jsx("option",{value:"CRITICAL",children:"Crítico"}),e.jsx("option",{value:"WARNING",children:"Atenção"})]}),e.jsxs("select",{"aria-label":"Filtrar por situação",value:W,onChange:r=>p(r.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas situações"}),e.jsx("option",{value:"OPEN",children:"Abertos"}),e.jsx("option",{value:"RESOLVED",children:"Resolvidos"})]}),e.jsxs("select",{"aria-label":"Filtrar alertas por unidade",value:le,onChange:r=>ue(r.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),a.map(r=>e.jsx("option",{value:String(r.id),children:g(r.name)},r.id))]})]}),e.jsx(Es,{children:e.jsx(Ns,{children:ps.length===0?e.jsx(ss,{children:"Nenhum alerta encontrado para os filtros selecionados."}):e.jsxs(Ss,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Severidade"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Ocorrência"}),e.jsx("th",{children:"Situação"}),e.jsx("th",{children:"Registro"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:ps.map(r=>{const i=r.severity==="CRITICAL",E=r.status==="RESOLVED";return e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx(es,{$bg:i?"rgba(200,30,30,0.10)":"rgba(180,83,9,0.11)",$color:i?"#C81E1E":"#B45309",children:i?"Crítico":"Atenção"})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:g(r.hostname||`PC #${r.machine_id}`)}),e.jsx("div",{className:"sub",children:g(r.unit_name||"—")})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:500},children:g(r.message)}),e.jsxs("div",{className:"sub mono",children:[r.metric_name||"TELEMETRY",r.external_ticket_id?` · Chamado #${r.external_ticket_id}`:""]})]}),e.jsx("td",{children:e.jsx(es,{$bg:E?"rgba(45,106,79,0.10)":"rgba(180,83,9,0.11)",$color:E?"#2D6A4F":"#B45309",children:E?"Resolvido":r.metric_name==="INACTIVITY_24H"?"Inativo >24h":r.status||"Aberto"})}),e.jsx("td",{className:"mono",children:ts(r.triggered_at||r.created_at)}),e.jsx("td",{children:r.machine_id?e.jsxs(Et,{type:"button",onClick:()=>Rs(r),title:"Abrir estação afetada no mapa",children:[e.jsx(vs,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}):"—"})]},r.id||r.incident_key)})})]})})})]}):e.jsxs(e.Fragment,{children:[e.jsxs(js,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(as,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar na trilha de auditoria",placeholder:"Buscar evento, operador, estação, IP (LAN/WAN) ou detalhes...",value:f,onChange:r=>q(r.target.value)})]}),e.jsx(ft,{role:"tablist","aria-label":"Filtrar categoria de auditoria",children:[{key:"ALL",label:"Todos"},{key:"REMOTE",label:"Acesso remoto"},{key:"TASKS",label:"Tarefas remotas"},{key:"SECURITY",label:"Segurança"},{key:"USERS",label:"Usuários"},{key:"INFRA",label:"Infraestrutura"}].map(r=>{const i=z?Number(z[r.key]||0):null;return e.jsxs(jt,{type:"button","data-audit-category":r.key,$active:j===r.key,onClick:()=>R(r.key),children:[e.jsx("span",{children:r.label}),i!==null&&e.jsxs(St,{children:[" (",i,")"]})]},r.key)})})]}),_e&&e.jsx("div",{style:{padding:"10px 14px",borderRadius:8,background:"#FEF2F2",border:"1px solid #FECACA",color:"#991B1B",fontSize:"0.8rem",fontWeight:600},children:_e}),e.jsxs(Es,{children:[e.jsx(Ns,{children:Ne?e.jsx(ss,{children:"Carregando trilha de auditoria..."}):fe.length===0?e.jsx(ss,{children:"Nenhum evento de auditoria corresponde ao filtro."}):e.jsxs(Ss,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Evento"}),e.jsx("th",{children:"Operador"}),e.jsx("th",{children:"Estação / IP (LAN)"}),e.jsx("th",{title:"IP público da internet (NAT) visto pelo servidor VPS na nuvem",children:"Origem (WAN)"}),e.jsx("th",{children:"Detalhes"})]})}),e.jsx("tbody",{children:fe.map(r=>{const i=Ke(r.action_type),E=He[r.action_type],m=ns(r.details_json),x=Ye(r,pe),v=os(r.ip_address),u=At(v),B=r.machine_hostname||(m==null?void 0:m.hostname)||"—";return e.jsxs("tr",{"data-audit-row-id":r.id,children:[e.jsx("td",{className:"mono",children:ts(r.created_at)}),e.jsxs("td",{children:[e.jsx(es,{$bg:i.bg,$color:i.color,children:e.jsx("span",{children:E||r.action_type})}),E&&e.jsx("div",{className:"sub mono",style:{fontSize:"0.66rem"},children:r.action_type})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:g(r.user_name||(m==null?void 0:m.operator_name)||"Sistema / Agente")}),r.user_email&&e.jsx("div",{className:"sub",children:r.user_email})]}),e.jsxs("td",{children:[e.jsx("div",{className:"mono",style:{fontWeight:600},children:B}),x&&e.jsxs(yt,{"data-audit-lan-ip":x,title:"IP local (LAN) da estação monitorada",children:["LAN ",x]})]}),e.jsxs("td",{title:"IP público de saída da internet (NAT) visto pelo servidor VPS na nuvem",children:[e.jsx("div",{className:"mono","data-audit-wan-ip":v,children:v}),u&&e.jsx(vt,{children:u})]}),e.jsx("td",{style:{maxWidth:"340px",fontSize:"0.74rem",color:"#5B655F"},children:g(Ve(r.details_json,r.action_type))})]},r.id)})})]})}),!Ne&&(fe.length>0||O>0)&&e.jsxs(Nt,{"data-audit-footer":"true",children:[e.jsxs("div",{className:"footer-meta",children:[e.jsxs("span",{children:["Exibindo ",e.jsx("span",{className:"cat-count",children:fe.length})," de"," ",e.jsx("span",{className:"cat-count",children:Math.max(O,fe.length)})," ","registro(s)"]}),e.jsx("span",{children:"·"}),e.jsx("span",{children:"Histórico completo consultado no servidor"})]}),k&&e.jsx(Qe,{type:"button","data-audit-load-more":"true",disabled:ge,onClick:()=>ye({silent:!1,append:!0,offset:J.length}),children:e.jsx("span",{children:ge?"Carregando...":`Carregar mais (+${Math.min(we,Math.max(1,O-J.length))})`})})]})]})]})]})}export{Tt as MonitoringAuditView};
