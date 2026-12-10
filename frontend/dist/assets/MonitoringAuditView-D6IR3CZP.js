import{r as h,A as fe,j as e,a5 as ze,n as we,f as u,Z as Be,H as ls,I as ds,E as Ue,l as cs,m as hs,B as Pe,N as as,h as d,a6 as rs,a7 as Oe,a8 as ps,G as ms,a2 as xs,a9 as os,Y as Fe}from"./index-sHaKFvak.js";const us=d.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,gs=d.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,bs=d.div`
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
`,_s=d.div`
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
`,We=d.div`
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
`,je=d.button`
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
`,Me=d.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,ie=d.div`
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
`,Ee=d.div`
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
`,fs=d.div`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 16px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,me=d.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  overflow: hidden;
  display: flex;
  flex-direction: column;
`,Ne=d.div`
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
`,Te=d.div`
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,js=d.div`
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
`,Ge=d.div`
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
`,He=d.div`
  overflow-x: auto;
`,Ye=d.table`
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
`,xe=d.span`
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
`,Es=d.div`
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
`,Ns={DESKTOP:"Desktop",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",LAPTOP:"Notebook",SERVER:"Servidor",PRINTER:"Impressora",SWITCH:"Switch",ROUTER:"Roteador",ACCESS_POINT:"Wi-Fi AP",UPS:"Nobreak",OTHER:"Rede"},Ss={SENSOR_BATTERY:"Sensor bateria",CALIBRATED:"Calibrado",HARDWARE_MODEL:"Modelo hardware",OFFLINE:"Desligado"},ys={BALANCED:"Equilibrado",HIGH_PERFORMANCE:"Alto Desempenho",POWER_SAVER:"Economia",ULTIMATE:"Desempenho Máx.",UNKNOWN:"—"};function k(s,o=2){return Number(s||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:o,maximumFractionDigits:o})}function $(s,o=1){return Number(s||0).toLocaleString("pt-BR",{minimumFractionDigits:o,maximumFractionDigits:o})}function ee(s){const o=Number(s||0);return o>=1e3?`${$(o/1e3,2)} kW`:`${$(o,0)} W`}function vs(s){let o=String(s??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(o)&&(o=`'${o}`),`"${o.replace(/"/g,'""')}"`}function $s(s){return s.asset_type==="MACHINE"?e.jsx(rs,{size:14}):s.device_type==="PRINTER"?e.jsx(Oe,{size:14}):s.device_type==="SWITCH"?e.jsx(ps,{size:14}):s.device_type==="ROUTER"||s.device_type==="ACCESS_POINT"?e.jsx(ms,{size:14}):s.device_type==="UPS"?e.jsx(we,{size:14}):e.jsx(ze,{size:14})}function ks({token:s,units:o=[],currentUser:i,energySyncNonce:R=0,onOpenMachineInMap:y,onOpenEnergySettings:p,onOpenPowerSchedules:N}){var re,F,de,r,g,P,Y;const[x,z]=h.useState("REAL"),[f,W]=h.useState(30),[Q,M]=h.useState("ALL"),[Z,c]=h.useState("ALL"),[A,K]=h.useState(""),[G,J]=h.useState("COST"),[b,te]=h.useState(null),[I,m]=h.useState(!0),[ae,ne]=h.useState(""),V=(i==null?void 0:i.role)==="ADMIN_N2",le=h.useCallback(async()=>{if(s){ne("");try{const t=await fe.getEnergyOverview(s,{days:f,unitId:Q!=="ALL"?Number(Q):null,assetScope:Z});te(t)}catch(t){ne(t.message||"Falha ao carregar telemetria de energia.")}finally{m(!1)}}},[s,f,Q,Z]);h.useEffect(()=>{le()},[le,R]);const D=(b==null?void 0:b.real_consumption)||{},C=(b==null?void 0:b.installed_capacity)||{},S=(b==null?void 0:b.settings)||{},U=(b==null?void 0:b.by_unit)||[],w=(b==null?void 0:b.time_series)||[],T=h.useMemo(()=>{const t=[...U];return x==="INSTALLED"?t.sort((E,v)=>v.installed_month_brl-E.installed_month_brl||v.installed_watts-E.installed_watts):t.sort((E,v)=>v.period_cost_brl-E.period_cost_brl||v.live_watts-E.live_watts)},[U,x]),q=h.useMemo(()=>{const t=[...(b==null?void 0:b.top_consumers)||[]],E=A.trim().toLowerCase(),v=E?t.filter(a=>[a.name,a.subtitle,a.unit_name,a.sector_name,a.cpu_model,a.inferred_chassis].map(n=>String(n||"").toLowerCase()).join(" ").includes(E)):t;return x==="INSTALLED"?v.sort((a,n)=>G==="WATTS"?n.installed_watts-a.installed_watts:n.installed_month_brl-a.installed_month_brl||n.installed_watts-a.installed_watts):v.sort((a,n)=>G==="WATTS"?n.live_watts-a.live_watts||n.period_cost_brl-a.period_cost_brl:n.period_cost_brl-a.period_cost_brl||n.live_watts-a.live_watts)},[b,A,G,x]),he=()=>{if(!b)return;const t=x==="INSTALLED"?["Unidade","Bairro","Regime","PCs","Ativos Rede","Potencia Instalada (W)","kWh/Hora","R$/Hora","kWh/Dia","R$/Dia","kWh/Mes","R$/Mes"]:["Unidade","Bairro","Regime","Online/Total PCs","Potencia Agora (W)",`Consumo ${f}d (kWh)`,`Custo ${f}d (R$)`,"Fora Expediente (kWh)","Fora Expediente (R$)"],E=T.map(l=>{var B,oe,O,pe;return x==="INSTALLED"?[u(l.unit_name),u(l.neighborhood),l.is_24h?"24h":`${(B=l.schedule)==null?void 0:B.work_start_hour}h-${(oe=l.schedule)==null?void 0:oe.work_end_hour}h`,l.total_machines,l.total_network_devices,l.installed_watts,l.installed_hour_kwh,l.installed_hour_brl,l.installed_day_kwh,l.installed_day_brl,l.installed_month_kwh,l.installed_month_brl]:[u(l.unit_name),u(l.neighborhood),l.is_24h?"24h":`${(O=l.schedule)==null?void 0:O.work_start_hour}h-${(pe=l.schedule)==null?void 0:pe.work_end_hour}h`,`${l.online_machines}/${l.total_machines}`,l.live_watts,l.period_kwh,l.period_cost_brl,l.after_hours_kwh,l.after_hours_cost_brl]}),v="\uFEFF"+[t,...E].map(l=>l.map(vs).join(";")).join(`\r
`),a=new Blob([v],{type:"text/csv;charset=utf-8;"}),n=URL.createObjectURL(a),_=document.createElement("a");_.href=n,_.download=`pulso-energia-${x.toLowerCase()}-${f}d.csv`,_.click(),URL.revokeObjectURL(n)},X=Math.max(.01,...w.map(t=>Number(t.total_kwh||0))),H=Math.max(.01,...T.map(t=>x==="INSTALLED"?Number(t.installed_month_brl||0):Number(t.period_cost_brl||0)||Number(t.live_watts||0)));return e.jsxs(us,{"data-energy-view":"true",children:[e.jsxs(gs,{children:[e.jsxs(bs,{role:"tablist","aria-label":"Modo de cálculo de energia",children:[e.jsxs("button",{type:"button","data-energy-mode":"REAL",className:x==="REAL"?"active":"",onClick:()=>z("REAL"),children:[e.jsx(ze,{size:14})," Consumo real (ligados)"]}),e.jsxs("button",{type:"button","data-energy-mode":"INSTALLED",className:x==="INSTALLED"?"active":"",onClick:()=>z("INSTALLED"),children:[e.jsx(we,{size:14})," Projeção por frota (hora / dia / mês)"]})]}),e.jsxs(_s,{children:[x==="REAL"&&e.jsx(We,{children:[{d:1,label:"24h"},{d:7,label:"7 dias"},{d:30,label:"30 dias"}].map(t=>e.jsx("button",{type:"button",className:f===t.d?"active":"",onClick:()=>W(t.d),children:t.label},t.d))}),e.jsxs("select",{"aria-label":"Filtrar consumo por unidade",value:Q,onChange:t=>M(t.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",o.length,")"]}),o.map(t=>e.jsx("option",{value:String(t.id),children:u(t.name)},t.id))]}),e.jsxs("select",{"aria-label":"Filtrar tipo de equipamento","data-energy-scope-select":"true",value:Z,onChange:t=>c(t.target.value),children:[e.jsx("option",{value:"ALL",children:"PCs + Ativos de Rede"}),e.jsx("option",{value:"MACHINES",children:"Somente PCs (com agente)"}),e.jsx("option",{value:"NETWORK",children:"Somente Impressoras e Rede"})]}),e.jsxs(je,{type:"button",onClick:he,disabled:!b,children:[e.jsx(Be,{size:13})," CSV"]}),V&&p&&e.jsxs(je,{type:"button",onClick:p,"data-energy-open-settings":"true",children:[e.jsx(ls,{size:13})," Tarifa (",k(S.effective_tariff_brl||1.125,3),"/kWh)"]}),V&&N&&e.jsxs(je,{type:"button",onClick:N,"data-energy-open-shutdown":"true",children:[e.jsx(ds,{size:13})," Desligamento auto"]}),e.jsx(je,{type:"button",onClick:le,title:"Atualizar dados de energia",children:e.jsx(Ue,{size:13})})]})]}),ae&&e.jsx(Ee,{$tone:"warn",children:e.jsx("span",{children:ae})}),I&&!b?e.jsx(me,{children:e.jsx(Te,{children:e.jsx("span",{style:{fontSize:"0.82rem",color:"#64748B"},children:"Calculando telemetria energética das unidades..."})})}):e.jsxs(e.Fragment,{children:[x==="REAL"?e.jsxs(Me,{"data-energy-kpis":"REAL",children:[e.jsxs(ie,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Potência agora"]}),e.jsx("span",{className:"k-val",children:ee(D.live_watts)}),e.jsxs("span",{className:"k-sub",children:[D.online_assets_count||0," ativo(s) ligado(s) · PCs ",ee(D.live_machines_watts)," · Rede ",ee(D.live_network_watts)]})]}),e.jsxs(ie,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Consumo real (",f===1?"24h":`${f}d`,")"]}),e.jsxs("span",{className:"k-val",children:[$(D.period_kwh,2)," kWh"]}),e.jsxs("span",{className:"k-sub",children:["Projeção mensal: ~",$(D.projected_month_kwh,1)," kWh/mês"]})]}),e.jsxs(ie,{$dot:"#1F7A54",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo estimado (",f===1?"24h":`${f}d`,")"]}),e.jsx("span",{className:"k-val",children:k(D.period_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[S.city_name||"Ipojuca - PE"," · ",k(S.effective_tariff_brl||1.125,3),"/kWh"]})]}),e.jsxs(ie,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Fora do expediente"]}),e.jsx("span",{className:"k-val",children:k(D.after_hours_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[$(D.after_hours_kwh,2)," kWh (",$(D.after_hours_pct,1),"% do consumo)"]})]}),e.jsxs(ie,{$dot:"#475569",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," CO₂ & Eficiência"]}),e.jsxs("span",{className:"k-val",children:[$(D.co2_kg,2)," kg"]}),e.jsx("span",{className:"k-sub",children:D.high_performance_count>0?`${D.high_performance_count} PC(s) em Alto Desempenho`:"Planos de energia monitorados"})]})]}):e.jsxs(Me,{"data-energy-kpis":"INSTALLED",children:[e.jsxs(ie,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Potência da frota"]}),e.jsx("span",{className:"k-val",children:ee(C.total_installed_watts)}),e.jsxs("span",{className:"k-sub",children:[C.total_assets||0," equipamento(s) (",C.machines_count||0," PCs · ",C.network_devices_count||0," rede)"]})]}),e.jsxs(ie,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por hora"]}),e.jsx("span",{className:"k-val",children:k((re=C.per_hour)==null?void 0:re.cost_brl,3)}),e.jsxs("span",{className:"k-sub",children:[$((F=C.per_hour)==null?void 0:F.kwh,3)," kWh/hora (todos em operação)"]})]}),e.jsxs(ie,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por dia"]}),e.jsx("span",{className:"k-val",children:k((de=C.per_day)==null?void 0:de.cost_brl)}),e.jsxs("span",{className:"k-sub",children:[$((r=C.per_day)==null?void 0:r.kwh,2)," kWh/dia (conforme expediente de cada unidade)"]})]}),e.jsxs(ie,{$dot:"#0F766E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por mês"]}),e.jsx("span",{className:"k-val",children:k((g=C.per_month)==null?void 0:g.cost_brl)}),e.jsxs("span",{className:"k-sub",children:[$((P=C.per_month)==null?void 0:P.kwh,1)," kWh/mês · ",S.utility_provider||"Neoenergia PE"]})]}),e.jsxs(ie,{$dot:"#475569",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Pegada mensal estimada"]}),e.jsxs("span",{className:"k-val",children:[$((Y=C.per_month)==null?void 0:Y.co2_kg,1)," kg"]}),e.jsx("span",{className:"k-sub",children:"CO₂ eq./mês (matriz elétrica Brasil · SIN)"})]})]}),x==="REAL"?D.after_hours_cost_brl>0?e.jsxs(Ee,{$tone:"warn",children:[e.jsxs("span",{children:[e.jsx(cs,{size:14,style:{verticalAlign:"middle",marginRight:6}}),e.jsx("strong",{children:"Oportunidade de economia:"})," desligando estações ociosas fora do expediente (",S.work_start_hour,"h–",S.work_end_hour,"h), a rede pode economizar aproximadamente"," ",e.jsxs("strong",{children:[k(D.estimated_monthly_savings_brl),"/mês"]})," (",$(D.after_hours_kwh*(f===30?1:30/f),1)," kWh/mês)."]}),e.jsx("span",{style:{fontSize:"0.71rem",opacity:.9},children:"Unidades 24h e switches/roteadores não entram como desperdício."})]}):e.jsx(Ee,{$tone:"ok",children:e.jsxs("span",{children:[e.jsx(hs,{size:14,style:{verticalAlign:"middle",marginRight:6}}),e.jsx("strong",{children:"Medição real ativa (amostragem minuto a minuto):"})," soma kWh apenas enquanto cada equipamento permanece ligado (`ONLINE`). Quer simular o orçamento total mesmo com equipamentos desligados? Alterne para"," ",e.jsx("strong",{children:"Projeção por frota (hora / dia / mês)"})," acima."]})}):e.jsx(Ee,{$tone:"ok",children:e.jsxs("span",{children:[e.jsx("strong",{children:"Modo Projeção por Frota Cadastrada:"})," calcula o consumo por ",e.jsx("strong",{children:"hora, dia e mês"})," considerando todos os equipamentos cadastrados em cada unidade — ",e.jsx("strong",{children:"mesmo que estejam desligados agora"})," (PCs/impressoras pelo expediente da unidade; switches, roteadores e APs em regime 24h)."]})}),e.jsxs(fs,{children:[e.jsxs(me,{children:[e.jsx(Ne,{children:e.jsxs("div",{children:[e.jsx("h3",{children:x==="REAL"?`Curva de consumo real (${f===1?"últimas 24h":`últimos ${f} dias`})`:"Custo mensal projetado por unidade (R$/mês)"}),e.jsx("span",{className:"sub",children:x==="REAL"?"Separação automática entre expediente e consumo fora do horário":"Baseado na quantidade e perfil de hardware cadastrado em cada unidade"})]})}),e.jsx(Te,{children:x==="REAL"?w.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B",padding:"18px 0"},children:"Aguardando as primeiras amostras horárias das máquinas online. O acumulador registra o consumo a cada 60 segundos automaticamente."}):e.jsxs(js,{children:[e.jsx("div",{className:"bars",children:w.slice(-24).map(t=>{const E=Math.max(4,Math.round(t.total_kwh/X*100)),v=t.total_kwh>0?t.after_hours_kwh/t.total_kwh*E:0,a=Math.max(0,E-v);return e.jsxs("div",{className:"col",title:`${t.label}: ${$(t.total_kwh,3)} kWh (${k(t.cost_brl)}) · Expediente: ${$(t.work_kwh,3)} kWh · Fora: ${$(t.after_hours_kwh,3)} kWh`,children:[v>.5&&e.jsx("div",{className:"seg-after",style:{height:`${v}%`}}),a>.5&&e.jsx("div",{className:"seg-work",style:{height:`${a}%`}})]},t.key)})}),e.jsx("div",{className:"labels",children:w.slice(-24).map((t,E,v)=>e.jsx("span",{className:"lbl",children:v.length<=12||E%2===0?t.label:""},t.key))}),e.jsxs("div",{className:"legend",children:[e.jsxs("span",{children:[e.jsx("span",{className:"dot",style:{background:"#2D6A4F"}}),"Horário de expediente"]}),e.jsxs("span",{children:[e.jsx("span",{className:"dot",style:{background:"#D97706"}}),"Fora do expediente"]})]})]}):T.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma unidade cadastrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:T.slice(0,8).map(t=>{const E=Math.max(4,Math.round(t.installed_month_brl/H*100));return e.jsxs(Ge,{children:[e.jsxs("div",{className:"top",children:[e.jsxs("span",{className:"u-name",children:[u(t.unit_name),t.is_24h?" (24h)":""]}),e.jsxs("span",{className:"u-val",children:[k(t.installed_month_brl),"/mês"]})]}),e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill-work",style:{width:`${E}%`}})}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[t.total_machines," PC(s) · ",t.total_network_devices," rede · ",ee(t.installed_watts)]}),e.jsxs("span",{children:[k(t.installed_hour_brl,3),"/h · ",k(t.installed_day_brl),"/dia"]})]})]},t.unit_id)})})})]}),e.jsxs(me,{children:[e.jsx(Ne,{children:e.jsxs("div",{children:[e.jsx("h3",{children:x==="REAL"?"Unidades que mais consomem (real)":"Distribuição por unidade (hora / dia / mês)"}),e.jsxs("span",{className:"sub",children:["Tarifa base: ",k(S.effective_tariff_brl||1.125,3),"/kWh (",S.city_name||"Ipojuca - PE",")"]})]})}),e.jsx(Te,{children:T.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma unidade encontrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:T.slice(0,7).map(t=>{const E=x==="INSTALLED"?t.installed_month_brl:t.period_cost_brl>0?t.period_cost_brl:t.live_watts,v=Math.max(3,Math.round(E/H*100)),a=x==="REAL"&&t.period_kwh>0?t.after_hours_kwh/t.period_kwh:0,n=Math.max(0,v*(1-a)),_=Math.max(0,v*a),l=x==="INSTALLED"?t.top_installed_consumer:t.top_consumer;return e.jsxs(Ge,{children:[e.jsxs("div",{className:"top",children:[e.jsxs("span",{className:"u-name",children:[u(t.unit_name),t.is_24h&&e.jsx(xe,{$bg:"rgba(29,78,216,0.1)",$fg:"#1D4ED8",style:{marginLeft:6},children:"24h"})]}),e.jsx("span",{className:"u-val",children:x==="INSTALLED"?`${$(t.installed_month_kwh,1)} kWh/mês`:t.period_cost_brl>0?`${k(t.period_cost_brl)} (${$(t.period_kwh,2)} kWh)`:`${ee(t.live_watts)} agora`})]}),e.jsxs("div",{className:"track",children:[e.jsx("div",{className:"fill-work",style:{width:`${n}%`}}),_>.5&&e.jsx("div",{className:"fill-after",style:{width:`${_}%`}})]}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[u(t.neighborhood)," ·"," ",x==="INSTALLED"?`${t.total_machines} PC(s) + ${t.total_network_devices} rede`:`${t.online_machines}/${t.total_machines} PCs ligados · ${ee(t.live_watts)}`]}),e.jsx("span",{children:l?`Maior: ${l.name}`:"Sem equipamentos"})]})]},t.unit_id)})})})]})]}),e.jsxs(me,{"data-energy-units-table":"true",children:[e.jsx(Ne,{children:e.jsxs("div",{children:[e.jsx("h3",{children:"Detalhamento energético por unidade"}),e.jsx("span",{className:"sub",children:x==="INSTALLED"?"Projeção de custo por hora, dia e mês com todos os equipamentos cadastrados na unidade":`Medição real acumulada nos últimos ${f===1?"24h":`${f} dias`} + potência atual ligada`})]})}),e.jsx(He,{children:e.jsxs(Ye,{children:[e.jsx("thead",{children:x==="INSTALLED"?e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade / Bairro"}),e.jsx("th",{children:"Frota cadastrada"}),e.jsx("th",{children:"Regime"}),e.jsx("th",{className:"num",children:"Potência instalada"}),e.jsx("th",{className:"num",children:"Por hora"}),e.jsx("th",{className:"num",children:"Por dia"}),e.jsx("th",{className:"num",children:"Por mês"}),e.jsx("th",{children:"Maior consumidor"})]}):e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade / Bairro"}),e.jsx("th",{children:"Ligados agora"}),e.jsx("th",{className:"num",children:"Potência agora"}),e.jsxs("th",{className:"num",children:["Consumo (",f===1?"24h":`${f}d`,")"]}),e.jsxs("th",{className:"num",children:["Custo (",f===1?"24h":`${f}d`,")"]}),e.jsx("th",{className:"num",children:"Fora expediente"}),e.jsx("th",{children:"Maior consumidor"})]})}),e.jsx("tbody",{children:T.map(t=>{var v,a,n;const E=x==="INSTALLED"?t.top_installed_consumer:t.top_consumer;return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:u(t.unit_name)}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:u(t.neighborhood)})]}),x==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsxs("td",{children:[e.jsx("strong",{children:t.total_machines})," PC(s) · ",e.jsx("strong",{children:t.total_network_devices})," rede"]}),e.jsx("td",{children:e.jsx(xe,{$bg:t.is_24h?"rgba(29,78,216,0.1)":"rgba(45,106,79,0.1)",$fg:t.is_24h?"#1D4ED8":"#166534",children:t.is_24h?"24h · 30d/mês":`${(v=t.schedule)==null?void 0:v.work_start_hour}h–${(a=t.schedule)==null?void 0:a.work_end_hour}h (${(n=t.schedule)==null?void 0:n.days_per_month}d/mês)`})}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:ee(t.installed_watts)})}),e.jsxs("td",{className:"num",children:[e.jsx("div",{children:k(t.installed_hour_brl,3)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[$(t.installed_hour_kwh,3)," kWh"]})]}),e.jsxs("td",{className:"num",children:[e.jsx("div",{children:k(t.installed_day_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[$(t.installed_day_kwh,2)," kWh"]})]}),e.jsxs("td",{className:"num",children:[e.jsx("strong",{style:{color:"#166534"},children:k(t.installed_month_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[$(t.installed_month_kwh,1)," kWh"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("td",{children:[e.jsx("strong",{children:t.online_machines}),"/",t.total_machines," PCs ·"," ",e.jsx("strong",{children:t.online_network_devices}),"/",t.total_network_devices," rede"]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:ee(t.live_watts)})}),e.jsxs("td",{className:"num",children:[$(t.period_kwh,2)," kWh"]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:k(t.period_cost_brl)})}),e.jsxs("td",{className:"num",children:[e.jsx("span",{style:{color:t.after_hours_cost_brl>0?"#B45309":"#64748B",fontWeight:600},children:k(t.after_hours_cost_brl)}),t.after_hours_pct>0&&e.jsxs("div",{style:{fontSize:"0.67rem",color:"#B45309"},children:[$(t.after_hours_pct,1),"%"]})]})]}),e.jsx("td",{children:E?e.jsxs("span",{style:{fontSize:"0.74rem",fontWeight:600},children:[E.name," ",e.jsxs("span",{style:{fontFamily:"monospace",color:"#64748B",fontWeight:500},children:["(",ee(x==="INSTALLED"?E.installed_watts:E.live_watts),")"]})]}):e.jsx("span",{style:{color:"#94A3B8"},children:"—"})})]},t.unit_id)})})]})})]}),e.jsxs(me,{"data-energy-consumers-table":"true",children:[e.jsxs(Ne,{children:[e.jsxs("div",{children:[e.jsxs("h3",{children:["Equipamentos que mais consomem energia (",q.length,")"]}),e.jsx("span",{className:"sub",children:"Identifique quais computadores, impressoras ou switches mais puxam potência e pesam na fatura"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[e.jsxs(Es,{children:[e.jsx("span",{className:"ico",children:e.jsx(Pe,{size:13})}),e.jsx("input",{type:"text",placeholder:"Buscar máquina, CPU, unidade ou ativo...",value:A,onChange:t=>K(t.target.value)})]}),e.jsxs(We,{children:[e.jsx("button",{type:"button",className:G==="COST"?"active":"",onClick:()=>J("COST"),children:"Maior custo"}),e.jsx("button",{type:"button",className:G==="WATTS"?"active":"",onClick:()=>J("WATTS"),children:"Maior potência (W)"})]})]})]}),e.jsx(He,{children:q.length===0?e.jsx("div",{style:{padding:28,textAlign:"center",fontSize:"0.8rem",color:"#64748B"},children:"Nenhum equipamento encontrado para os filtros aplicados."}):e.jsxs(Ye,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Equipamento / Hardware"}),e.jsx("th",{children:"Unidade & Setor"}),e.jsx("th",{children:"Perfil & Origem"}),e.jsx("th",{className:"num",children:x==="INSTALLED"?"Potência típica":"Potência agora"}),x==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsx("th",{className:"num",children:"Por hora"}),e.jsx("th",{className:"num",children:"Por dia"}),e.jsx("th",{className:"num",children:"Por mês"})]}):e.jsxs(e.Fragment,{children:[e.jsxs("th",{className:"num",children:["Consumo (",f===1?"24h":`${f}d`,")"]}),e.jsxs("th",{className:"num",children:["Custo (",f===1?"24h":`${f}d`,")"]}),e.jsx("th",{className:"num",children:"Fora expediente"})]})]})}),e.jsx("tbody",{children:q.slice(0,40).map(t=>{const E=t.asset_type==="MACHINE"&&y,v=t.power_plan==="HIGH_PERFORMANCE"||t.power_plan==="ULTIMATE";return e.jsxs("tr",{className:E?"clickable":"",onClick:()=>{E&&y(t.asset_id)},children:[e.jsx("td",{children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:9},children:[e.jsx("span",{style:{width:28,height:28,borderRadius:7,background:t.is_online?"rgba(45,106,79,0.1)":"rgba(100,116,139,0.1)",color:t.is_online?"#2D6A4F":"#64748B",display:"inline-flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:$s(t)}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontWeight:700,display:"flex",alignItems:"center",gap:6},children:[e.jsx("span",{children:t.name}),e.jsx(xe,{$bg:t.is_online?"rgba(31,122,84,0.11)":"rgba(100,116,139,0.12)",$fg:t.is_online?"#166534":"#475569",children:t.is_online?"Ligado":"Desligado"})]}),e.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[t.subtitle||"—",t.cpu_tdp_watts?` · TDP ${t.cpu_tdp_watts}W`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:u(t.unit_name)}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B",display:"flex",alignItems:"center",gap:3},children:t.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(as,{size:10})," ",u(t.sector_name)]}):"—"})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",gap:5,flexWrap:"wrap"},children:[e.jsx(xe,{$bg:"rgba(30,36,32,0.06)",$fg:"#334155",children:Ns[t.inferred_chassis]||t.inferred_chassis}),v&&e.jsx(xe,{$bg:"rgba(217,119,6,0.14)",$fg:"#92400E",title:"Plano Windows em Alto Desempenho consome mais em ociosidade",children:ys[t.power_plan]})]}),e.jsx("div",{style:{fontSize:"0.68rem",color:"#64748B",marginTop:2},children:Ss[t.estimation_source]||t.estimation_source})]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:ee(x==="INSTALLED"?t.installed_watts:t.live_watts)})}),x==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsx("td",{className:"num",children:k(t.installed_hour_brl,3)}),e.jsx("td",{className:"num",children:k(t.installed_day_brl)}),e.jsxs("td",{className:"num",children:[e.jsx("strong",{style:{color:"#166534"},children:k(t.installed_month_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[$(t.installed_month_kwh,1)," kWh"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("td",{className:"num",children:[e.jsxs("div",{children:[$(t.period_kwh,2)," kWh"]}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[$(t.online_hours,1),"h ligado"]})]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:k(t.period_cost_brl)})}),e.jsx("td",{className:"num",children:e.jsx("span",{style:{color:t.after_hours_cost_brl>0?"#B45309":"#64748B",fontWeight:600},children:k(t.after_hours_cost_brl)})})]})]},`${t.asset_type}-${t.asset_id}`)})})]})})]})]})]})}const ws=d.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,As=d.section`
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
`,Ts=d.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,Rs=d.div`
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
`,Ds=d.div`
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
`,Cs=d.button`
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
`,Ke=d.button`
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
`,Ls=d.div`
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
`,Is=d.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:s,theme:o})=>s?o.colors.brandPrimary:o.colors.borderStrong};
  background: ${({$active:s})=>s?"rgba(45, 106, 79, 0.11)":"transparent"};
  color: ${({$active:s,theme:o})=>s?o.colors.brandPrimary:o.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({$active:s})=>s?700:500};
  cursor: pointer;
`,Ps=d.div`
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
`,Os=d.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Se=d.div`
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
`,ue=d.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  overflow: hidden;
`,ye=d.div`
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
`,ge=d.div`
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Ve=d.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
  gap: 10px;
`,ce=d.div`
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
`,zs=d.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`,be=d.div`
  width: 100%;
  overflow-x: auto;
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: 8px;
`,_e=d.table`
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
`,Bs=d.span`
  display: inline-block;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 700;
  margin: 0 4px 3px 0;
  background: ${({$tone:s})=>s==="crit"?"rgba(200, 30, 30, 0.11)":"rgba(217, 119, 6, 0.13)"};
  color: ${({$tone:s})=>s==="crit"?"#991B1B":"#92400E"};
`,Us=d.div`
  padding: 9px 13px;
  border-radius: 7px;
  font-size: 0.77rem;
  font-weight: 600;
  background: ${({$err:s})=>s?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.10)"};
  color: ${({$err:s})=>s?"#991B1B":"#166534"};
  border: 1px solid ${({$err:s})=>s?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,Fs=[{key:"SLA",label:"1. SLA & Disponibilidade"},{key:"ENERGY",label:"2. Consumo de Energia"},{key:"PRINTING",label:"3. Auditoria de Impressões (LGPD)"},{key:"INVENTORY",label:"4. Inventário Crítico & Produtividade TI"}];function L(s,o=2){return Number(s||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:o,maximumFractionDigits:o})}function se(s,o=1){return Number(s||0).toLocaleString("pt-BR",{minimumFractionDigits:o,maximumFractionDigits:o})}function ke(s){if(!s)return"—";const o=new Date(s);return Number.isNaN(o.getTime())?String(s):o.toLocaleDateString("pt-BR",{timeZone:"America/Recife"})}function is(s){if(!s)return"—";const o=new Date(s);return Number.isNaN(o.getTime())?String(s):o.toLocaleString("pt-BR",{timeZone:"America/Recife"})}function j(s){return String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const Ws={PRINTER:"Impressora",SWITCH:"Switch",ROUTER:"Roteador",ACCESS_POINT:"Access Point",UPS:"Nobreak",OTHER:"Rede"};function ns(s){return s.asset_type==="MACHINE"?Fe(s.inferred_chassis||s.chassis_type||"DESKTOP"):Ws[String(s.device_type||"").toUpperCase()]||"Rede"}function Ms(s,o){var J,b,te,I;const i=new Set(o),R=s.sla||{},y=s.energy||{},p=s.printing||{},N=s.inventory_support||{},x=N.chassis_breakdown||{},f=(s.by_unit_consolidated||[]).map(m=>`<tr>
        <td><strong>${j(u(m.unit_name))}</strong></td>
        <td>${j(u(m.neighborhood))}</td>
        <td class="num">${m.online_machines}/${m.total_machines}</td>
        <td class="num">${m.desktops_count||0}D · ${m.laptops_count||0}NB${m.other_chassis_count?` · ${m.other_chassis_count}O`:""}</td>
        <td class="num">${m.online_network_devices}/${m.total_network_devices}</td>
        <td class="num">${se(m.availability_pct,1)}%</td>
        <td class="num">${j(L(m.energy_real_brl))}</td>
        <td class="num">${j(L(m.energy_installed_month_brl))}</td>
        <td class="num">${Number(m.printed_pages||0).toLocaleString("pt-BR")}</td>
        <td class="num">${m.open_alerts}</td>
      </tr>`).join(""),W=i.has("SLA")?`<section class="block">
        <h2>1. SLA, Disponibilidade e Consolidado por Unidade</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Disponibilidade Geral</span><strong>${se(R.overall_availability_pct,1)}%</strong></div>
          <div class="kpi"><span>Frota (Desktop × Notebook)</span><strong>${x.desktops||0} Desk · ${x.laptops||0} Note</strong></div>
          <div class="kpi"><span>Ativos de Rede Online</span><strong>${R.online_network_devices||0} / ${R.total_network_devices||0}</strong></div>
          <div class="kpi"><span>Alertas Abertos / Inativos &gt;24h</span><strong>${R.open_alerts||0} / ${R.inactive_24h_count||0}</strong></div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Unidade</th><th>Bairro</th><th class="num">PCs</th><th class="num">Desk/Note</th><th class="num">Rede</th><th class="num">Disp.</th>
              <th class="num">Energia Real</th><th class="num">Frota / Mês</th><th class="num">Páginas</th><th class="num">Alertas</th>
            </tr>
          </thead>
          <tbody>${f||'<tr><td colspan="10">Sem unidades no filtro.</td></tr>'}</tbody>
        </table>
      </section>`:"",Q=(y.top_consumers||[]).slice(0,12).map(m=>`<tr>
        <td><strong>${j(u(m.name))}</strong></td>
        <td>${j(u(m.unit_name))}</td>
        <td>${j(ns(m))}</td>
        <td class="num">${Math.round(Number(m.live_watts||0))} W</td>
        <td class="num">${se(m.period_kwh,2)} kWh</td>
        <td class="num">${j(L(m.period_cost_brl))}</td>
      </tr>`).join(""),M=i.has("ENERGY")?`<section class="block">
        <h2>2. Consumo de Energia Elétrica (${j(y.city_name||"Ipojuca - PE")} · ${j(y.utility_provider||"Neoenergia Pernambuco")})</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Consumo Real (Ligados)</span><strong>${se(y.real_kwh,2)} kWh (${j(L(y.real_cost_brl))})</strong></div>
          <div class="kpi"><span>Fora do Expediente</span><strong>${j(L(y.after_hours_cost_brl))}</strong></div>
          <div class="kpi"><span>Frota Instalada (Dia / Mês)</span><strong>${j(L(y.installed_day_brl))} / ${j(L(y.installed_month_brl))}</strong></div>
          <div class="kpi"><span>Tarifa Efetiva / CO₂</span><strong>${j(L(y.effective_tariff_brl,3))}/kWh · ${se(y.co2_kg,2)} kg</strong></div>
        </div>
        <table>
          <thead><tr><th>Equipamento</th><th>Unidade</th><th>Tipo</th><th class="num">Potência</th><th class="num">kWh Período</th><th class="num">Custo Real</th></tr></thead>
          <tbody>${Q||'<tr><td colspan="6">Sem registros energéticos no período.</td></tr>'}</tbody>
        </table>
      </section>`:"",Z=(p.by_printer||[]).slice(0,15).map(m=>`<tr>
        <td><strong>${j(u(m.name))}</strong></td>
        <td>${j(u(m.unit_name))}</td>
        <td>${j(m.address)}</td>
        <td class="num">${m.min_toner_pct!==null&&m.min_toner_pct!==void 0?`${m.min_toner_pct}%`:"—"}</td>
        <td class="num">${m.jobs_count}</td>
        <td class="num"><strong>${Number(m.pages_total||0).toLocaleString("pt-BR")}</strong></td>
      </tr>`).join(""),c=(p.by_user||[]).slice(0,15).map(m=>`<tr>
        <td><strong>${j(m.user_name)}</strong></td>
        <td>${j((m.machines||[]).join(", ")||"—")}</td>
        <td class="num">${m.jobs_count}</td>
        <td class="num"><strong>${Number(m.pages_total||0).toLocaleString("pt-BR")}</strong></td>
      </tr>`).join(""),A=i.has("PRINTING")?`<section class="block">
        <h2>3. Auditoria de Impressões (LGPD — Sem Coleta de Nomes de Documentos)</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Total de Páginas</span><strong>${Number(p.total_pages||0).toLocaleString("pt-BR")}</strong></div>
          <div class="kpi"><span>Trabalhos Impressos</span><strong>${Number(p.total_jobs||0).toLocaleString("pt-BR")}</strong></div>
          <div class="kpi"><span>Usuários Auditados</span><strong>${p.unique_users||0}</strong></div>
          <div class="kpi"><span>Falhas de Impressão</span><strong>${p.total_errors||0}</strong></div>
        </div>
        <h3>Por Impressora</h3>
        <table>
          <thead><tr><th>Impressora</th><th>Unidade</th><th>Endereço</th><th class="num">Toner Mín.</th><th class="num">Trabalhos</th><th class="num">Páginas</th></tr></thead>
          <tbody>${Z||'<tr><td colspan="6">Sem impressões auditadas no período.</td></tr>'}</tbody>
        </table>
        <h3>Por Usuário</h3>
        <table>
          <thead><tr><th>Usuário</th><th>Estações</th><th class="num">Trabalhos</th><th class="num">Páginas</th></tr></thead>
          <tbody>${c||'<tr><td colspan="4">Sem impressões por usuário no período.</td></tr>'}</tbody>
        </table>
      </section>`:"",K=(N.critical_machines||[]).slice(0,20).map(m=>`<tr>
        <td><strong>${j(m.hostname)}</strong></td>
        <td>${j(m.chassis_label||Fe(m.chassis_type))}</td>
        <td>${j(u(m.unit_name))}</td>
        <td class="num">${m.ram_gb} GB</td>
        <td class="num">${m.disk_usage_pct}%</td>
        <td>${j((m.hardware_flags||[]).join(" · "))}</td>
      </tr>`).join(""),G=i.has("INVENTORY")?`<section class="block">
        <h2>4. Inventário Crítico &amp; Produtividade da Equipe de TI</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Composição da Frota</span><strong>${x.desktops||0} Desktops · ${x.laptops||0} Notebooks</strong></div>
          <div class="kpi"><span>Acessos Remotos / Tarefas / Chat</span><strong>${N.remote_sessions_count||0} / ${N.remote_tasks_count||0} / ${N.chat_messages_count||0}</strong></div>
          <div class="kpi"><span>Desligamentos Auto / Adiamentos</span><strong>${N.auto_shutdowns_count||0} / ${N.user_defers_count||0}</strong></div>
          <div class="kpi"><span>Estações com Alerta Hardware</span><strong>${N.critical_hardware_count||0}</strong></div>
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
      <div class="sub">Prefeitura do Ipojuca · Secretaria Municipal de Saúde · Escopo: <strong>${j(u((J=s.filters)==null?void 0:J.scope_label))}</strong></div>
    </div>
    <div class="meta">
      <div><strong>Período:</strong> ${j((b=s.period)==null?void 0:b.label)} (${j(ke((te=s.period)==null?void 0:te.start_iso))} a ${j(ke((I=s.period)==null?void 0:I.end_iso))})</div>
      <div><strong>Emitido em:</strong> ${j(is(s.generated_at))}</div>
      <div><strong>Responsável:</strong> ${j(s.generated_by)}</div>
    </div>
  </header>
  ${W}
  ${M}
  ${A}
  ${G}
  <footer>
    <span>Documento institucional gerado pelo Pulso RMM · Conformidade LGPD (sem coleta de conteúdo/títulos de documentos).</span>
    <span>Prefeitura do Ipojuca - PE</span>
  </footer>
</body>
</html>`}function Gs({token:s,units:o=[]}){var he,X,H,re,F,de;const[i,R]=h.useState("30D"),[y,p]=h.useState(""),[N,x]=h.useState(""),[z,f]=h.useState("ALL"),[W,Q]=h.useState("ALL"),[M,Z]=h.useState(["SLA","ENERGY","PRINTING","INVENTORY"]),[c,A]=h.useState(null),[K,G]=h.useState(!0),[J,b]=h.useState(!1),[te,I]=h.useState(null),m=h.useMemo(()=>{const r=new Set;for(const g of o)g.neighborhood&&r.add(u(g.neighborhood));return[...r].sort((g,P)=>g.localeCompare(P,"pt-BR"))},[o]),ae=h.useMemo(()=>z==="ALL"?o:o.filter(r=>u(r.neighborhood||"").toLowerCase()===z.toLowerCase()),[o,z]),ne=h.useCallback(async()=>{if(s){G(!0),I(null);try{const r=await fe.getExecutiveReport(s,{preset:i,startDate:i==="CUSTOM"?y:null,endDate:i==="CUSTOM"?N:null,unitId:W,neighborhood:z});A(r)}catch(r){I({err:!0,text:r.message||"Falha ao consolidar relatório executivo."})}finally{G(!1)}}},[s,i,y,N,W,z]);h.useEffect(()=>{i==="CUSTOM"&&(!y||!N)||ne()},[ne,i,y,N]);function V(r){Z(g=>g.includes(r)?g.length===1?g:g.filter(P=>P!==r):[...g,r])}async function le(){if(!(!s||J)){b(!0),I(null);try{const{blob:r,filename:g}=await fe.downloadExecutiveReportXlsx(s,{preset:i,startDate:i==="CUSTOM"?y:null,endDate:i==="CUSTOM"?N:null,unitId:W,neighborhood:z,sections:M}),P=window.URL.createObjectURL(r),Y=document.createElement("a");Y.href=P,Y.download=g,document.body.appendChild(Y),Y.click(),Y.remove(),setTimeout(()=>window.URL.revokeObjectURL(P),5e3),I({err:!1,text:`Planilha Excel (${g}) gerada e registrada na trilha de auditoria.`})}catch(r){I({err:!0,text:r.message||"Falha ao exportar Excel (.xlsx)."})}finally{b(!1)}}}async function D(){var P,Y;if(!c)return;I(null);try{await fe.auditExecutiveReportExport(s,{format:"PDF",preset:((P=c.period)==null?void 0:P.preset)||i,scope:((Y=c.filters)==null?void 0:Y.scope_label)||"Rede completa",sections:M})}catch{}const r=Ms(c,M),g=window.open("","_blank","width=960,height=760");if(!g){I({err:!0,text:"Permita pop-ups no navegador para abrir a visualização de impressão PDF A4."});return}g.document.open(),g.document.write(r),g.document.close(),g.focus(),setTimeout(()=>{try{g.print()}catch{}},350),I({err:!1,text:"Relatório A4 institucional pronto para salvar em PDF (registrado em auditoria)."})}const C=(c==null?void 0:c.sla)||{},S=(c==null?void 0:c.energy)||{},U=(c==null?void 0:c.printing)||{},w=(c==null?void 0:c.inventory_support)||{},T=w.chassis_breakdown||{},q=(c==null?void 0:c.by_unit_consolidated)||[];return e.jsxs(ws,{"data-executive-reports":"true",children:[e.jsxs(As,{children:[e.jsxs(Ts,{children:[e.jsxs(Rs,{children:[e.jsxs("label",{children:["Período",e.jsxs("select",{"data-report-filter":"preset",value:i,onChange:r=>R(r.target.value),children:[e.jsx("option",{value:"TODAY",children:"Últimas 24 horas"}),e.jsx("option",{value:"7D",children:"Últimos 7 dias"}),e.jsx("option",{value:"30D",children:"Últimos 30 dias"}),e.jsx("option",{value:"CURRENT_MONTH",children:"Mês atual"}),e.jsx("option",{value:"PREVIOUS_MONTH",children:"Mês anterior"}),e.jsx("option",{value:"CUSTOM",children:"Personalizado"})]})]}),i==="CUSTOM"&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Data inicial",e.jsx("input",{type:"date",value:y,onChange:r=>p(r.target.value)})]}),e.jsxs("label",{children:["Data final",e.jsx("input",{type:"date",value:N,onChange:r=>x(r.target.value)})]})]}),e.jsxs("label",{children:["Bairro / Distrito",e.jsxs("select",{"data-report-filter":"neighborhood",value:z,onChange:r=>{f(r.target.value),Q("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todos os bairros"}),m.map(r=>e.jsx("option",{value:r,children:r},r))]})]}),e.jsxs("label",{children:["Unidade de saúde",e.jsxs("select",{"data-report-filter":"unit",value:W,onChange:r=>Q(r.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",ae.length,")"]}),ae.map(r=>e.jsx("option",{value:r.id,children:u(r.name)},r.id))]})]})]}),e.jsxs(Ds,{children:[e.jsx(Ke,{type:"button",onClick:ne,disabled:K,title:"Recarregar relatório",children:e.jsx(Ue,{size:14})}),e.jsxs(Ke,{type:"button","data-report-export":"PDF",disabled:!c||K,onClick:D,children:[e.jsx(Oe,{size:14}),e.jsx("span",{children:"Exportar PDF (A4)"})]}),e.jsxs(Cs,{type:"button","data-report-export":"XLSX",disabled:!c||K||J,onClick:le,children:[e.jsx(Be,{size:14}),e.jsx("span",{children:J?"Gerando Excel...":"Exportar Excel (.xlsx)"})]})]})]}),e.jsxs(Ls,{children:[e.jsx("span",{className:"sec-title",children:"Seções incluídas no relatório:"}),Fs.map(r=>{const g=M.includes(r.key);return e.jsxs(Is,{type:"button","data-report-section":r.key,$active:g,onClick:()=>V(r.key),children:[e.jsx("span",{children:g?"✓":"+"}),e.jsx("span",{children:r.label})]},r.key)})]})]}),te&&e.jsx(Us,{$err:te.err,children:te.text}),K&&!c?e.jsx(ue,{children:e.jsx(ge,{children:e.jsx("span",{style:{fontSize:"0.82rem",color:"#64748B"},children:"Consolidando indicadores executivos da Secretaria de Saúde..."})})}):c?e.jsxs(e.Fragment,{children:[e.jsxs(Ps,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:["Relatório Executivo — ",u((he=c.filters)==null?void 0:he.scope_label)]}),e.jsxs("p",{children:["Período: ",e.jsx("strong",{children:(X=c.period)==null?void 0:X.label})," (",ke((H=c.period)==null?void 0:H.start_iso)," a"," ",ke((re=c.period)==null?void 0:re.end_iso),") · ",((F=c.filters)==null?void 0:F.units_count)||0," unidade(s) consolidada(s)"]})]}),e.jsxs("div",{className:"meta-right",children:[e.jsxs("span",{children:["Emitido por ",e.jsx("strong",{children:u(c.generated_by)})]}),e.jsx("span",{children:is(c.generated_at)})]})]}),e.jsxs(Os,{children:[e.jsxs(Se,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Disponibilidade Geral"]}),e.jsxs("span",{className:"k-val",children:[se(C.overall_availability_pct,1),"%"]}),e.jsxs("span",{className:"k-sub",children:[T.desktops||0," Desk · ",T.laptops||0," Note · ",C.online_network_devices||0,"/",C.total_network_devices||0," Rede"]})]}),e.jsxs(Se,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Energia Real / Frota Mês"]}),e.jsx("span",{className:"k-val",children:L(S.real_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[se(S.real_kwh,1)," kWh · Frota: ",L(S.installed_month_brl),"/mês"]})]}),e.jsxs(Se,{$dot:"#7C3AED",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Páginas Impressas (LGPD)"]}),e.jsx("span",{className:"k-val",children:Number(U.total_pages||0).toLocaleString("pt-BR")}),e.jsxs("span",{className:"k-sub",children:[U.total_jobs||0," trabalho(s) · ",U.unique_users||0," usuário(s)"]})]}),e.jsxs(Se,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Produtividade TI & Críticos"]}),e.jsx("span",{className:"k-val",children:(w.remote_sessions_count||0)+(w.remote_tasks_count||0)+(w.chat_messages_count||0)}),e.jsxs("span",{className:"k-sub",children:[w.critical_hardware_count||0," estação(ões) com alerta de hardware"]})]})]}),M.includes("SLA")&&e.jsxs(ue,{"data-report-preview":"SLA",children:[e.jsxs(ye,{children:[e.jsxs("h3",{children:[e.jsx(ze,{size:15})," 1. SLA, Disponibilidade e Consolidado por Unidade"]}),e.jsxs("span",{className:"tag",children:[C.open_alerts||0," alerta(s) aberto(s) · ",C.inactive_24h_count||0," inativo(s) >24h"]})]}),e.jsx(ge,{children:e.jsx(be,{children:e.jsxs(_e,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade de saúde"}),e.jsx("th",{children:"Bairro"}),e.jsx("th",{className:"num",children:"PCs Online"}),e.jsx("th",{className:"num",children:"Desk / Note"}),e.jsx("th",{className:"num",children:"Rede Online"}),e.jsx("th",{className:"num",children:"Disp."}),e.jsx("th",{className:"num",children:"Energia Real"}),e.jsx("th",{className:"num",children:"Frota / Mês"}),e.jsx("th",{className:"num",children:"Páginas"}),e.jsx("th",{className:"num",children:"Alertas"})]})}),e.jsx("tbody",{children:q.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:10,style:{textAlign:"center",color:"#64748B",padding:18},children:"Nenhuma unidade encontrada para o filtro selecionado."})}):q.map(r=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:u(r.unit_name)}),e.jsx("td",{style:{color:"#64748B"},children:u(r.neighborhood)}),e.jsxs("td",{className:"num",children:[r.online_machines,"/",r.total_machines]}),e.jsxs("td",{className:"num",children:[r.desktops_count||0,"D · ",r.laptops_count||0,"NB",r.other_chassis_count?` · ${r.other_chassis_count}O`:""]}),e.jsxs("td",{className:"num",children:[r.online_network_devices,"/",r.total_network_devices]}),e.jsxs("td",{className:"num",style:{fontWeight:700,color:r.availability_pct>=90?"#166534":"#B45309"},children:[se(r.availability_pct,1),"%"]}),e.jsx("td",{className:"num",children:L(r.energy_real_brl)}),e.jsx("td",{className:"num",children:L(r.energy_installed_month_brl)}),e.jsx("td",{className:"num",children:Number(r.printed_pages||0).toLocaleString("pt-BR")}),e.jsx("td",{className:"num",children:r.open_alerts})]},r.unit_id))})]})})})]}),M.includes("ENERGY")&&e.jsxs(ue,{"data-report-preview":"ENERGY",children:[e.jsxs(ye,{children:[e.jsxs("h3",{children:[e.jsx(we,{size:15})," 2. Consumo de Energia Elétrica (Real + Projeção da Frota Instalada)"]}),e.jsxs("span",{className:"tag",children:[u(S.city_name)," · ",L(S.effective_tariff_brl,3),"/kWh"]})]}),e.jsxs(ge,{children:[e.jsxs(Ve,{children:[e.jsxs(ce,{children:[e.jsx("span",{className:"ms-lbl",children:"Potência Instantânea"}),e.jsxs("strong",{className:"ms-val",children:[Math.round(Number(S.live_watts||0))," W"]}),e.jsx("span",{className:"ms-hint",children:"Equipamentos online agora"})]}),e.jsxs(ce,{children:[e.jsxs("span",{className:"ms-lbl",children:["Consumo Real (",(de=c.period)==null?void 0:de.label,")"]}),e.jsx("strong",{className:"ms-val",children:L(S.real_cost_brl)}),e.jsxs("span",{className:"ms-hint",children:[se(S.real_kwh,2)," kWh · ",se(S.co2_kg,2)," kg CO₂"]})]}),e.jsxs(ce,{children:[e.jsx("span",{className:"ms-lbl",children:"Gasto Fora do Expediente"}),e.jsx("strong",{className:"ms-val",children:L(S.after_hours_cost_brl)}),e.jsxs("span",{className:"ms-hint",children:["Economia potencial: ",L(S.estimated_monthly_savings_brl),"/mês"]})]}),e.jsxs(ce,{children:[e.jsx("span",{className:"ms-lbl",children:"Frota Instalada (Hora / Dia / Mês)"}),e.jsxs("strong",{className:"ms-val",children:[L(S.installed_month_brl),"/mês"]}),e.jsxs("span",{className:"ms-hint",children:[L(S.installed_hour_brl),"/h · ",L(S.installed_day_brl),"/dia"]})]})]}),(S.top_consumers||[]).length>0&&e.jsx(be,{children:e.jsxs(_e,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Top Consumidores (PCs e Ativos de Rede)"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{children:"Categoria"}),e.jsx("th",{className:"num",children:"Potência"}),e.jsx("th",{className:"num",children:"kWh Período"}),e.jsx("th",{className:"num",children:"Custo Real"})]})}),e.jsx("tbody",{children:S.top_consumers.slice(0,10).map((r,g)=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:u(r.name)}),e.jsx("td",{style:{color:"#64748B"},children:u(r.unit_name)}),e.jsx("td",{children:ns(r)}),e.jsxs("td",{className:"num",children:[Math.round(Number(r.live_watts||0))," W"]}),e.jsx("td",{className:"num",children:se(r.period_kwh,2)}),e.jsx("td",{className:"num",style:{fontWeight:700},children:L(r.period_cost_brl)})]},`${r.asset_type}-${r.id||g}`))})]})})]})]}),M.includes("PRINTING")&&e.jsxs(ue,{"data-report-preview":"PRINTING",children:[e.jsxs(ye,{children:[e.jsxs("h3",{children:[e.jsx(Oe,{size:15})," 3. Auditoria de Impressões por Impressora e Usuário"]}),e.jsxs("span",{className:"tag",children:[e.jsx(xs,{size:11,style:{verticalAlign:"middle",marginRight:4}}),"LGPD · Sem coleta de títulos de documentos"]})]}),e.jsx(ge,{children:e.jsxs(zs,{children:[e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:"0.75rem",fontWeight:700,marginBottom:6,color:"#475569"},children:["Ranking por Impressora (",(U.by_printer||[]).length,")"]}),e.jsx(be,{children:e.jsxs(_e,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Impressora"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{className:"num",children:"Toner"}),e.jsx("th",{className:"num",children:"Páginas"})]})}),e.jsx("tbody",{children:(U.by_printer||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:4,style:{textAlign:"center",color:"#64748B",padding:14},children:"Sem impressões registradas no período."})}):U.by_printer.slice(0,10).map((r,g)=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:u(r.name)}),e.jsx("td",{style:{color:"#64748B"},children:u(r.unit_name)}),e.jsx("td",{className:"num",children:r.min_toner_pct!==null&&r.min_toner_pct!==void 0?`${r.min_toner_pct}%`:"—"}),e.jsx("td",{className:"num",style:{fontWeight:700},children:Number(r.pages_total||0).toLocaleString("pt-BR")})]},`${r.device_id||r.name}-${g}`))})]})})]}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:"0.75rem",fontWeight:700,marginBottom:6,color:"#475569"},children:["Ranking por Usuário (",(U.by_user||[]).length,")"]}),e.jsx(be,{children:e.jsxs(_e,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Usuário"}),e.jsx("th",{children:"Estações"}),e.jsx("th",{className:"num",children:"Trab."}),e.jsx("th",{className:"num",children:"Páginas"})]})}),e.jsx("tbody",{children:(U.by_user||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:4,style:{textAlign:"center",color:"#64748B",padding:14},children:"Sem usuários auditados no período."})}):U.by_user.slice(0,10).map(r=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:r.user_name}),e.jsx("td",{style:{color:"#64748B"},children:(r.machines||[]).join(", ")||"—"}),e.jsx("td",{className:"num",children:r.jobs_count}),e.jsx("td",{className:"num",style:{fontWeight:700},children:Number(r.pages_total||0).toLocaleString("pt-BR")})]},r.user_name))})]})})]})]})})]}),M.includes("INVENTORY")&&e.jsxs(ue,{"data-report-preview":"INVENTORY",children:[e.jsxs(ye,{children:[e.jsxs("h3",{children:[e.jsx(rs,{size:15})," 4. Inventário Crítico & Produtividade da Equipe de TI"]}),e.jsxs("span",{className:"tag",children:[e.jsx(os,{size:11,style:{verticalAlign:"middle",marginRight:4}}),T.desktops||0," Desktop(s) · ",T.laptops||0," Notebook(s)",(T.mini_pcs||0)+(T.all_in_ones||0)+(T.servers||0)>0?` · ${(T.mini_pcs||0)+(T.all_in_ones||0)+(T.servers||0)} outro(s)`:""]})]}),e.jsxs(ge,{children:[e.jsxs(Ve,{children:[e.jsxs(ce,{children:[e.jsx("span",{className:"ms-lbl",children:"Desktops × Notebooks"}),e.jsxs("strong",{className:"ms-val",children:[T.desktops||0," / ",T.laptops||0]}),e.jsxs("span",{className:"ms-hint",children:["Total: ",w.total_machines||0," estação(ões) no escopo"]})]}),e.jsxs(ce,{children:[e.jsx("span",{className:"ms-lbl",children:"Acessos Remotos (RustDesk)"}),e.jsx("strong",{className:"ms-val",children:w.remote_sessions_count||0}),e.jsx("span",{className:"ms-hint",children:"Sessões iniciadas no período"})]}),e.jsxs(ce,{children:[e.jsx("span",{className:"ms-lbl",children:"Tarefas Remotas / Chat TI"}),e.jsxs("strong",{className:"ms-val",children:[w.remote_tasks_count||0," / ",w.chat_messages_count||0]}),e.jsx("span",{className:"ms-hint",children:"Ações assinadas e mensagens"})]}),e.jsxs(ce,{children:[e.jsx("span",{className:"ms-lbl",children:"Desligamentos Auto / Adiamentos"}),e.jsxs("strong",{className:"ms-val",children:[w.auto_shutdowns_count||0," / ",w.user_defers_count||0]}),e.jsx("span",{className:"ms-hint",children:"Política fora do expediente"})]})]}),e.jsx(be,{children:e.jsxs(_e,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsxs("th",{children:["Estações com Pontos de Atenção (",(w.critical_machines||[]).length,")"]}),e.jsx("th",{children:"Tipo"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{className:"num",children:"RAM"}),e.jsx("th",{className:"num",children:"Disco"}),e.jsx("th",{children:"Alertas de Hardware / Energia"})]})}),e.jsx("tbody",{children:(w.critical_machines||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:6,style:{textAlign:"center",color:"#166534",padding:14,fontWeight:600},children:"Nenhuma estação com disco cheio, RAM crítica ou temperatura elevada neste escopo."})}):w.critical_machines.slice(0,15).map(r=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:r.hostname}),e.jsx("td",{children:r.chassis_label||Fe(r.chassis_type)}),e.jsx("td",{style:{color:"#64748B"},children:u(r.unit_name)}),e.jsxs("td",{className:"num",children:[r.ram_gb," GB"]}),e.jsxs("td",{className:"num",children:[r.disk_usage_pct,"%"]}),e.jsx("td",{children:(r.hardware_flags||[]).map(g=>e.jsx(Bs,{$tone:g.includes("Disco")||g.includes("Temperatura")?"crit":"warn",children:g},g))})]},r.id))})]})})]})]})]}):null]})}const Hs=d.div`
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
`,Ys=d.div`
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
`,qe=d.button`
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
`,Ks=d.div`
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
`,ve=d.button`
  position: relative;
  border: none;
  background: transparent;
  padding: 9px 2px 11px;
  font-size: 0.84rem;
  font-weight: ${({$active:s})=>s?700:500};
  color: ${({$active:s,theme:o})=>s?o.colors.textPrimary:o.colors.textSecondary};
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
    background: ${({$active:s,theme:o})=>s?o.colors.brandPrimary:"transparent"};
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
    color: ${({$active:s,theme:o})=>s?o.colors.brandPrimary:o.colors.textSecondary};
  }
`,Vs=d.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,$e=d.div`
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
`,Xe=d.div`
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
`,qs=d.div`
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
`,Xs=d.button`
  height: 26px;
  padding: 0 10px;
  border-radius: 5px;
  border: none;
  background: ${({$active:s,theme:o})=>s?o.colors.brandPrimarySubtle:"transparent"};
  color: ${({$active:s,theme:o})=>s?o.colors.brandPrimary:o.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({$active:s})=>s?700:500};
  cursor: pointer;

  &:hover {
    color: ${({theme:s})=>s.colors.textPrimary};
  }
`,Qe=d.div`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  overflow: hidden;
`,Ze=d.div`
  width: 100%;
  overflow-x: auto;
`,Je=d.table`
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
`,Re=d.span`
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
`,Qs=d.button`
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
`,De=d.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:s})=>s.colors.textSecondary};
  font-size: 0.82rem;
`;function Ce(s){if(!s)return"—";const o=new Date(s);return Number.isNaN(o.getTime())?"—":o.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"})}const Le={AUTH_LOGIN_SUCCESS:"Login realizado",AUTH_LOGIN_FAILED:"Tentativa de login negada",AUTH_LOGOUT:"Logout realizado",AUTH_PASSWORD_CHANGED:"Senha própria alterada",AUTH_PASSWORD_CHANGE_FAILED:"Falha na troca de senha",USER_CREATED:"Usuário criado",USER_UPDATED:"Usuário editado",USER_PASSWORD_RESET:"Senha redefinida (Admin)",USER_DELETED:"Usuário excluído",REMOTE_SESSION_STARTED:"Acesso remoto iniciado",REMOTE_SESSION_ENDED:"Acesso remoto encerrado",REMOTE_PASSWORD_ROTATED:"Senha remota rotacionada",REMOTE_CONFIG_UPDATED:"Config. de acesso remoto atualizada",REMOTE_TASK_DISPATCHED:"Ação remota enviada",REMOTE_TASK_RESULT:"Retorno de ação remota",REMOTE_TASK_DISPATCH_ERROR:"Erro ao despachar ação",MANUAL_TELEMETRY_REFRESH:"Coleta manual de telemetria",AGENT_OTA_UPDATE_REQUESTED:"Atualização OTA enviada",AGENT_OTA_UPDATE_ALL_REQUESTED:"Atualização OTA global",AGENT_INSTALLER_DOWNLOADED:"Instalador baixado",AGENT_AUTO_ENROLLED:"Estação cadastrada",AGENT_REBOUND:"Reassociação de hardware",AGENT_REVOKED:"Agente revogado",AGENT_UNREVOKED:"Agente reativado",AGENT_DISCONNECTED:"Agente desconectado",AGENT_AUTH_FAILED:"Auth de agente recusada",AGENT_MESSAGE_SENT:"Mensagem enviada (TI)",AGENT_MESSAGE_RECEIVED:"Mensagem recebida (PC)",AGENT_MESSAGES_ACKNOWLEDGED:"Conversa visualizada / atendida",ENDPOINT_POLICY_CREATED:"Política de bloqueio criada",ENDPOINT_POLICY_UPDATED:"Política de bloqueio atualizada",ENDPOINT_POLICY_DELETED:"Política de bloqueio removida",ENDPOINT_POLICY_ENFORCED:"Bloqueio aplicado na estação",ENDPOINT_CATEGORY_CREATED:"Categoria de sites criada",ENDPOINT_CATEGORY_UPDATED:"Categoria de sites atualizada",ENDPOINT_CATEGORY_DELETED:"Categoria de sites excluída",ENDPOINT_CATEGORY_RESET:"Categoria de sites restaurada",NETWORK_DEVICE_CREATED:"Ativo de rede cadastrado",NETWORK_DEVICE_UPDATED:"Ativo de rede atualizado",NETWORK_DEVICE_DELETED:"Ativo de rede removido",NETWORK_DEVICE_PROBE_NOW:"Teste manual de ativo de rede",NETWORK_ALERT_ACKNOWLEDGED:"Alerta de ativo reconhecido",NETWORK_DISCOVERY_REQUESTED:"Varredura de rede solicitada",NETWORK_DISCOVERY_COMPLETED:"Varredura de rede concluída",UNIT_PROBE_UPDATED:"Sonda local da unidade atualizada",MACHINE_RELOCATED:"Estação movida",MACHINE_DELETED:"Estação removida",UNIT_CREATED:"Unidade criada",UNIT_UPDATED:"Unidade editada",UNIT_DELETED:"Unidade excluída",UNIT_CORPORATE_TEMPLATE_APPLIED:"Planta empresarial (2 andares) aplicada",UNIT_LAYOUT_REORGANIZED:"Corredores da planta reorganizados",SECTOR_CREATED:"Setor criado",SECTOR_UPDATED:"Setor editado",SECTOR_DELETED:"Setor excluído",SECURITY_BLOCKED_ARBITRARY_COMMAND:"Comando livre bloqueado",SECURITY_BLOCKED_UNKNOWN_TASK:"Tarefa desconhecida bloqueada",SECURITY_BLOCKED_INSUFFICIENT_ROLE:"Ação bloqueada (RBAC)",SECURITY_BLOCKED_TASK_RESULT_SPOOF:"Spoof de tarefa bloqueado",SECURITY_BLOCKED_ACTIVE_AGENT_REBIND:"Rebind ativo bloqueado",HARDWARE_KEY_CONFLICT:"Conflito de hardware",NETWORK_DEVICE_IP_CHANGED:"IP DHCP atualizado automaticamente",ENERGY_SETTINGS_UPDATED:"Tarifa de energia atualizada",UNIT_ENERGY_SETTINGS_UPDATED:"Regime 24h/expediente da unidade atualizado",MACHINE_ENERGY_CALIBRATED:"Potência (W) da estação calibrada",MACHINE_CHASSIS_UPDATED:"Tipo de equipamento atualizado (Desktop/Notebook)",NETDEV_ENERGY_CALIBRATED:"Potência (W) do ativo calibrada",EXECUTIVE_REPORT_EXPORTED:"Relatório executivo exportado",POWER_SCHEDULE_CREATED:"Agenda de desligamento criada",POWER_SCHEDULE_UPDATED:"Agenda de desligamento atualizada",POWER_SCHEDULE_DELETED:"Agenda de desligamento removida",AGENT_POWER_SCHEDULED_SHUTDOWN:"Desligamento automático executado",AGENT_POWER_USER_DEFERRED:"Desligamento adiado pelo usuário"};function es(s){let o=String(s??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(o)&&(o=`'${o}`),`"${o.replace(/"/g,'""')}"`}function ss(s){if(!s)return"—";const o=String(s).split(",")[0].trim().replace(/^::ffff:/i,"");return o?o==="::1"?"127.0.0.1":o:"—"}function Zs(s){const o=Math.max(0,Math.round(Number(s||0)));if(o<60)return`${o}s`;const i=Math.floor(o/60),R=o%60;return i<60?`${i}m ${R}s`:`${Math.floor(i/60)}h ${i%60}m`}function ts(s=""){const o=String(s).toUpperCase();return o.startsWith("REMOTE_SESSION")||o==="REMOTE_PASSWORD_ROTATED"||o==="REMOTE_CONFIG_UPDATED"?{category:"REMOTE",color:"#0F766E",bg:"rgba(15, 118, 110, 0.12)"}:o.startsWith("SECURITY_")||o.startsWith("ENDPOINT_POLICY")||o.startsWith("ENDPOINT_CATEGORY")||o.includes("FAILED")||o.includes("REVOKED")||o.includes("CONFLICT")||o.includes("ERROR")?{category:"SECURITY",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"}:o.startsWith("REMOTE_TASK")||o.startsWith("AGENT_OTA")||o.startsWith("AGENT_POWER")||o==="MANUAL_TELEMETRY_REFRESH"||o.startsWith("AGENT_MESSAGE")?{category:"TASKS",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"}:o.startsWith("USER_")||o.startsWith("AUTH_")?{category:"USERS",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"}:{category:"INFRA",color:"#475569",bg:"rgba(100, 116, 139, 0.11)"}}function Ie(s,o=""){if(!s)return"—";let i=s;if(typeof s=="string")try{i=JSON.parse(s)}catch{return s.slice(0,160)}if(typeof i!="object"||i===null)return String(i);const R=String(o||"").toUpperCase();if(R==="REMOTE_SESSION_STARTED"){const p=[];return i.rustdesk_id&&p.push(`RustDesk ID ${i.rustdesk_id}`),i.reason?p.push(`Motivo: ${i.reason}`):p.push("Acesso remoto desassistido"),(i.unit_name||i.sector_name)&&p.push([i.unit_name,i.sector_name].filter(Boolean).join(" · ")),i.session_uuid&&p.push(`Sessão ${String(i.session_uuid).slice(0,8)}`),p.join(" · ")}if(R==="REMOTE_SESSION_ENDED"){const p=[];return i.duration_seconds!==void 0&&i.duration_seconds!==null&&p.push(`Duração: ${Zs(i.duration_seconds)}`),i.ended_by==="RUSTDESK_CLOSED"?p.push("Encerrado ao fechar RustDesk"):i.ended_by==="DASHBOARD_OPERATOR"&&p.push("Encerrado pelo painel"),i.password_rotation_requested&&p.push("Rotação de senha solicitada"),(i.unit_name||i.sector_name)&&p.push([i.unit_name,i.sector_name].filter(Boolean).join(" · ")),p.join(" · ")||"Sessão remota encerrada"}if(R==="REMOTE_PASSWORD_ROTATED"){const p=[];return p.push(i.rotation_reason==="POST_SESSION"?"Nova senha aplicada após encerramento da sessão":"Nova senha criptografada aplicada na estação"),i.rustdesk_id&&p.push(`RustDesk ID ${i.rustdesk_id}`),(i.unit_name||i.sector_name)&&p.push([i.unit_name,i.sector_name].filter(Boolean).join(" · ")),(Number(i.unattended_ready)===1||i.unattended_ready===!0)&&p.push("Acesso desassistido pronto"),p.join(" · ")}if(R==="REMOTE_CONFIG_UPDATED"){const p=[];return i.server_host&&p.push(`Servidor ${i.server_host}`),i.default_access_mode&&p.push(`Modo: ${i.default_access_mode==="UNATTENDED"?"Desassistido":i.default_access_mode}`),p.push(Number(i.is_enabled)||i.is_enabled===!0?"Acesso ativo":"Acesso desativado"),p.join(" · ")}if(i.task_title&&i.output_summary)return`${i.task_title} (${i.status||"OK"}): ${String(i.output_summary).slice(0,160)}`;if(i.task_title&&i.task_code)return`${i.task_title} (${i.task_code}) · ${i.task_id||""}`.replace(/\s*·\s*$/,"");const y=Object.entries(i).filter(([,p])=>p!=null&&p!=="").slice(0,5).map(([p,N])=>{const x=typeof N=="object"?JSON.stringify(N):String(N);return`${p}: ${x}`});return y.length>0?y.join(" · "):"—"}function st({token:s,units:o=[],allMachines:i=[],alerts:R=[],networkAlerts:y=[],currentUser:p,latestAuditEvent:N=null,energySyncNonce:x=0,unseenAlertsCount:z=0,onMarkAlertsSeen:f,onOpenMachineInMap:W,onOpenEnergySettings:Q,onOpenPowerSchedules:M,onRefreshFleet:Z}){const c=(p==null?void 0:p.role)==="ADMIN_N2",[A,K]=h.useState("ALERTS"),[G,J]=h.useState(""),[b,te]=h.useState("ALL"),[I,m]=h.useState("ALL"),[ae,ne]=h.useState("ALL"),[V,le]=h.useState([]),[D,C]=h.useState(!1),[S,U]=h.useState(""),[w,T]=h.useState(""),[q,he]=h.useState("ALL"),X=p!=null&&p.id?`rmm.lastSeenAuditId.${p.id}`:"rmm.lastSeenAuditId.anon",[H,re]=h.useState(()=>{try{const a=window.localStorage.getItem(X),n=Number(a);return Number.isFinite(n)&&n>0?n:null}catch{return null}});h.useEffect(()=>{try{const a=window.localStorage.getItem(X),n=Number(a);re(Number.isFinite(n)&&n>0?n:null)}catch{re(null)}},[X]);const F=h.useMemo(()=>V.reduce((a,n)=>Math.max(a,Number(n.id||0)),0),[V]);h.useEffect(()=>{if(!(!c||F<=0)&&H===null){re(F);try{window.localStorage.setItem(X,String(F))}catch{}}},[c,F,H,X]),h.useEffect(()=>{if(!(!c||A!=="AUDIT"||F<=0)&&(H===null||F>H)){re(F);try{window.localStorage.setItem(X,String(F))}catch{}}},[c,A,F,H,X]);const de=h.useMemo(()=>!c||H===null?0:V.filter(a=>Number(a.id||0)>H).length,[c,V,H]);h.useEffect(()=>{A==="ALERTS"&&z>0&&f&&f()},[A,z,f]);const r=h.useCallback(async({silent:a=!1}={})=>{if(!(!s||!c)){a||C(!0),U("");try{const n=await fe.getAuditLogs(s);le(n.logs||[])}catch(n){U((n==null?void 0:n.message)||"Não foi possível carregar a trilha de auditoria.")}finally{a||C(!1)}}},[s,c]);h.useEffect(()=>{c&&r()},[c,r]),h.useEffect(()=>{if(!c||A!=="AUDIT")return;r({silent:V.length>0});const a=setInterval(()=>{r({silent:!0})},1e4);return()=>clearInterval(a)},[c,A,r]),h.useEffect(()=>{!c||!N||!N.id||le(a=>a.some(n=>Number(n.id)===Number(N.id))?a:[N,...a].slice(0,250))},[c,N]);const g=h.useMemo(()=>{const a=Date.now(),n=i.map(l=>{const B=l.health_status==="OFFLINE",oe=l.last_seen_at?Math.max(0,Math.floor((a-new Date(l.last_seen_at).getTime())/1e3)):0,O=Math.max(0,Math.floor(Number(l.idle_seconds||0))),pe=B?oe:O;return pe<86400||R.some(Ae=>Number(Ae.machine_id)===Number(l.id)&&Ae.metric_name==="INACTIVITY_24H"&&Ae.status!=="RESOLVED")?null:{id:`live-inact-${l.id}`,machine_id:l.id,unit_id:l.unit_id,hostname:l.hostname,unit_name:l.unit_name||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"OPEN",message:B?`Estação sem comunicação há mais de 24h (${Math.floor(pe/3600)}h).`:`Estação ligada sem interação há mais de 24h (${Math.floor(pe/3600)}h).`,created_at:l.last_seen_at||new Date().toISOString()}}).filter(Boolean),_=(y||[]).map(l=>({id:`net-${l.id}`,machine_id:null,network_device_id:l.device_id,unit_id:l.unit_id,hostname:`${l.device_name||"Ativo de Rede"} (${l.device_ip||"LAN"})`,unit_name:l.unit_name||"",severity:l.severity==="OFFLINE"?"CRITICAL":l.severity||"WARNING",metric_name:l.alert_type||"NETWORK_DEVICE",status:l.status||"OPEN",message:l.message,created_at:l.opened_at||new Date().toISOString(),external_ticket_id:l.external_ticket_id||null,is_network_device:!0}));return[...n,..._,...R]},[i,R,y]),P=h.useMemo(()=>{let a=0,n=0,_=0,l=0;for(const B of g)B.status==="RESOLVED"?l+=1:(a+=1,B.severity==="CRITICAL"&&(n+=1),B.metric_name==="INACTIVITY_24H"&&(_+=1));return{open:a,critical:n,inactivity:_,resolved:l}},[g]),Y=h.useMemo(()=>{const a=G.trim().toLowerCase();return g.filter(n=>{if(b!=="ALL"&&n.severity!==b||I==="OPEN"&&n.status==="RESOLVED"||I==="RESOLVED"&&n.status!=="RESOLVED")return!1;if(ae!=="ALL"){const _=i.find(B=>Number(B.id)===Number(n.machine_id)),l=n.unit_id||(_==null?void 0:_.unit_id);if(Number(l)!==Number(ae))return!1}return!(a&&![n.hostname,n.unit_name,n.message,n.metric_name,n.status].map(l=>u(String(l||"")).toLowerCase()).join(" ").includes(a))})},[g,b,I,ae,G,i]),t=h.useMemo(()=>{const a=w.trim().toLowerCase();return V.filter(n=>{const _=ts(n.action_type);if(q!=="ALL"){if(q==="TASKS"){if(_.category!=="TASKS"&&_.category!=="REMOTE")return!1}else if(_.category!==q)return!1}return!(a&&![n.action_type,Le[n.action_type]||"",n.user_name,n.user_email,n.machine_hostname,n.ip_address,Ie(n.details_json,n.action_type)].map(B=>u(String(B||"")).toLowerCase()).join(" ").includes(a))})},[V,q,w]);function E(){const a=["Data/Hora","Evento","Codigo","Operador","Email","Estacao","IP","Detalhes"],n=t.map(O=>[Ce(O.created_at),Le[O.action_type]||O.action_type,O.action_type,u(O.user_name||"Sistema / Agente"),O.user_email||"",O.machine_hostname||"",ss(O.ip_address),Ie(O.details_json,O.action_type)]),_=[a.map(es).join(";"),...n.map(O=>O.map(es).join(";"))],l=new Blob([`\uFEFF${_.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),B=window.URL.createObjectURL(l),oe=document.createElement("a");oe.href=B,oe.download=`pulso-rmm-auditoria-${new Date().toISOString().slice(0,10)}.csv`,document.body.appendChild(oe),oe.click(),oe.remove(),setTimeout(()=>window.URL.revokeObjectURL(B),4e3)}function v(a){const n=i.find(_=>Number(_.id)===Number(a.machine_id));n&&(W==null||W(n))}return e.jsxs(Hs,{children:[e.jsxs(Ys,{children:[e.jsxs("div",{children:[e.jsx("h1",{children:"Monitoramento e auditoria"}),e.jsx("p",{children:"Acompanhamento de incidentes da frota e trilha auditável de ações remotas, acessos e segurança."})]}),e.jsxs("div",{style:{display:"inline-flex",gap:8,alignItems:"center"},children:[A==="AUDIT"&&c&&e.jsxs(qe,{type:"button",onClick:E,disabled:t.length===0,title:"Exportar trilha de auditoria filtrada em CSV",children:[e.jsx(Be,{size:14}),e.jsxs("span",{children:["Exportar CSV (",t.length,")"]})]}),e.jsxs(qe,{type:"button",onClick:()=>{Z==null||Z(),c&&r()},children:[e.jsx(Ue,{size:14}),e.jsx("span",{children:"Atualizar"})]})]})]}),e.jsxs(Ks,{children:[e.jsxs(ve,{type:"button","data-monitoring-tab":"ALERTS",$active:A==="ALERTS",onClick:()=>K("ALERTS"),children:[e.jsx("span",{children:"Alertas da frota"}),z>0&&e.jsx("span",{className:"t-badge","data-alerts-unseen-badge":"true",children:z})]}),e.jsxs(ve,{type:"button","data-monitoring-tab":"ENERGY",$active:A==="ENERGY",onClick:()=>K("ENERGY"),children:[e.jsx(we,{size:13}),e.jsx("span",{children:"Consumo de Energia"})]}),e.jsxs(ve,{type:"button","data-monitoring-tab":"REPORTS",$active:A==="REPORTS",onClick:()=>K("REPORTS"),children:[e.jsx(os,{size:13}),e.jsx("span",{children:"Relatórios"})]}),c&&e.jsxs(ve,{type:"button","data-monitoring-tab":"AUDIT",$active:A==="AUDIT",onClick:()=>K("AUDIT"),children:[e.jsx("span",{children:"Trilha de auditoria"}),de>0&&e.jsx("span",{className:"t-badge","data-audit-unseen-badge":"true",children:de})]})]}),A==="REPORTS"?e.jsx(Gs,{token:s,units:o}):A==="ENERGY"?e.jsx(ks,{token:s,units:o,currentUser:p,energySyncNonce:x,onOpenMachineInMap:a=>{const n=i.find(_=>Number(_.id)===Number(a));n&&W&&W(n)},onOpenEnergySettings:Q,onOpenPowerSchedules:M}):A==="ALERTS"?e.jsxs(e.Fragment,{children:[e.jsxs(Vs,{children:[e.jsxs($e,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Alertas ativos"]}),e.jsx("span",{className:"k-val",children:P.open})]}),e.jsxs($e,{$color:"#C81E1E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Críticos abertos"]}),e.jsx("span",{className:"k-val",children:P.critical})]}),e.jsxs($e,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Inatividade >24h"]}),e.jsx("span",{className:"k-val",children:P.inactivity})]}),e.jsxs($e,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Resolvidos"]}),e.jsx("span",{className:"k-val",children:P.resolved})]})]}),e.jsxs(Xe,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(Pe,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alertas",placeholder:"Buscar estação, unidade, métrica ou mensagem...",value:G,onChange:a=>J(a.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por severidade",value:b,onChange:a=>te(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas severidades"}),e.jsx("option",{value:"CRITICAL",children:"Crítico"}),e.jsx("option",{value:"WARNING",children:"Atenção"})]}),e.jsxs("select",{"aria-label":"Filtrar por situação",value:I,onChange:a=>m(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas situações"}),e.jsx("option",{value:"OPEN",children:"Abertos"}),e.jsx("option",{value:"RESOLVED",children:"Resolvidos"})]}),e.jsxs("select",{"aria-label":"Filtrar alertas por unidade",value:ae,onChange:a=>ne(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),o.map(a=>e.jsx("option",{value:String(a.id),children:u(a.name)},a.id))]})]}),e.jsx(Qe,{children:e.jsx(Ze,{children:Y.length===0?e.jsx(De,{children:"Nenhum alerta encontrado para os filtros selecionados."}):e.jsxs(Je,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Severidade"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Ocorrência"}),e.jsx("th",{children:"Situação"}),e.jsx("th",{children:"Registro"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:Y.map(a=>{const n=a.severity==="CRITICAL",_=a.status==="RESOLVED";return e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx(Re,{$bg:n?"rgba(200,30,30,0.10)":"rgba(180,83,9,0.11)",$color:n?"#C81E1E":"#B45309",children:n?"Crítico":"Atenção"})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:u(a.hostname||`PC #${a.machine_id}`)}),e.jsx("div",{className:"sub",children:u(a.unit_name||"—")})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:500},children:u(a.message)}),e.jsxs("div",{className:"sub mono",children:[a.metric_name||"TELEMETRY",a.external_ticket_id?` · Chamado #${a.external_ticket_id}`:""]})]}),e.jsx("td",{children:e.jsx(Re,{$bg:_?"rgba(45,106,79,0.10)":"rgba(180,83,9,0.11)",$color:_?"#2D6A4F":"#B45309",children:_?"Resolvido":a.metric_name==="INACTIVITY_24H"?"Inativo >24h":a.status||"Aberto"})}),e.jsx("td",{className:"mono",children:Ce(a.triggered_at||a.created_at)}),e.jsx("td",{children:a.machine_id?e.jsxs(Qs,{type:"button",onClick:()=>v(a),title:"Abrir estação afetada no mapa",children:[e.jsx(as,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}):"—"})]},a.id||a.incident_key)})})]})})})]}):e.jsxs(e.Fragment,{children:[e.jsxs(Xe,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(Pe,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar na trilha de auditoria",placeholder:"Buscar evento, operador, estação, IP ou detalhes...",value:w,onChange:a=>T(a.target.value)})]}),e.jsx(qs,{role:"tablist","aria-label":"Filtrar categoria de auditoria",children:[{key:"ALL",label:"Todos"},{key:"REMOTE",label:"Acesso remoto"},{key:"TASKS",label:"Tarefas remotas"},{key:"SECURITY",label:"Segurança"},{key:"USERS",label:"Usuários"},{key:"INFRA",label:"Infraestrutura"}].map(a=>e.jsx(Xs,{type:"button","data-audit-category":a.key,$active:q===a.key,onClick:()=>he(a.key),children:a.label},a.key))})]}),S&&e.jsx("div",{style:{padding:"10px 14px",borderRadius:8,background:"#FEF2F2",border:"1px solid #FECACA",color:"#991B1B",fontSize:"0.8rem",fontWeight:600},children:S}),e.jsx(Qe,{children:e.jsx(Ze,{children:D?e.jsx(De,{children:"Carregando trilha de auditoria..."}):t.length===0?e.jsx(De,{children:"Nenhum evento de auditoria corresponde ao filtro."}):e.jsxs(Je,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Evento"}),e.jsx("th",{children:"Operador"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"IP"}),e.jsx("th",{children:"Detalhes"})]})}),e.jsx("tbody",{children:t.map(a=>{var l;const n=ts(a.action_type),_=Le[a.action_type];return e.jsxs("tr",{children:[e.jsx("td",{className:"mono",children:Ce(a.created_at)}),e.jsxs("td",{children:[e.jsx(Re,{$bg:n.bg,$color:n.color,children:e.jsx("span",{children:_||a.action_type})}),_&&e.jsx("div",{className:"sub mono",style:{fontSize:"0.66rem"},children:a.action_type})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:u(a.user_name||(typeof a.details_json=="object"?(l=a.details_json)==null?void 0:l.operator_name:null)||"Sistema / Agente")}),a.user_email&&e.jsx("div",{className:"sub",children:a.user_email})]}),e.jsx("td",{className:"mono",children:a.machine_hostname||"—"}),e.jsx("td",{className:"mono",children:ss(a.ip_address)}),e.jsx("td",{style:{maxWidth:"340px",fontSize:"0.74rem",color:"#5B655F"},children:u(Ie(a.details_json,a.action_type))})]},a.id)})})]})})})]})]})}export{st as MonitoringAuditView};
