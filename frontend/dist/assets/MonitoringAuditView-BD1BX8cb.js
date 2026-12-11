import{r as d,A as Le,j as e,a5 as ds,n as Qe,f as _,Z as cs,H as Ls,I as Ps,E as hs,l as Os,m as Ms,B as os,N as ws,h as c,a6 as Ts,a7 as ns,a8 as zs,G as Bs,a2 as Us,a9 as ks,Y as ps,aa as Fs}from"./index-x14ld0i5.js";import{R as Ws}from"./RemoteRecordingPlayerModal-hrmKh6wR.js";const Gs=c.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Hs=c.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,Ys=c.div`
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
`,qs=c.div`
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
`,xs=c.div`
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
`,Be=c.button`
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
`,gs=c.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,de=c.div`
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
`,Ue=c.div`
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
`,Ks=c.div`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 16px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,Te=c.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  overflow: hidden;
  display: flex;
  flex-direction: column;
`,Fe=c.div`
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
`,es=c.div`
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Vs=c.div`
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
`,_s=c.div`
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
`,bs=c.div`
  overflow-x: auto;
`,fs=c.table`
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
`,ke=c.span`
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
`,Xs=c.div`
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
`,Js={DESKTOP:"Desktop",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",LAPTOP:"Notebook",SERVER:"Servidor",PRINTER:"Impressora",SWITCH:"Switch",ROUTER:"Roteador",ACCESS_POINT:"Wi-Fi AP",UPS:"Nobreak",OTHER:"Rede"},Qs={SENSOR_BATTERY:"Sensor bateria",CALIBRATED:"Calibrado",HARDWARE_MODEL:"Modelo hardware",OFFLINE:"Desligado"},Zs={BALANCED:"Equilibrado",HIGH_PERFORMANCE:"Alto Desempenho",POWER_SAVER:"Economia",ULTIMATE:"Desempenho Máx.",UNKNOWN:"—"};function L(s,o=2){return Number(s||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:o,maximumFractionDigits:o})}function C(s,o=1){return Number(s||0).toLocaleString("pt-BR",{minimumFractionDigits:o,maximumFractionDigits:o})}function ae(s){const o=Number(s||0);return o>=1e3?`${C(o/1e3,2)} kW`:`${C(o,0)} W`}function et(s){let o=String(s??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(o)&&(o=`'${o}`),`"${o.replace(/"/g,'""')}"`}function st(s){return s.asset_type==="MACHINE"?e.jsx(Ts,{size:14}):s.device_type==="PRINTER"?e.jsx(ns,{size:14}):s.device_type==="SWITCH"?e.jsx(zs,{size:14}):s.device_type==="ROUTER"||s.device_type==="ACCESS_POINT"?e.jsx(Bs,{size:14}):s.device_type==="UPS"?e.jsx(Qe,{size:14}):e.jsx(ds,{size:14})}function tt({token:s,units:o=[],currentUser:a,energySyncNonce:k=0,onOpenMachineInMap:$,onOpenEnergySettings:l,onOpenPowerSchedules:u}){var xe,ge,_e,n,f,V,W;const[b,G]=d.useState("REAL"),[y,Y]=d.useState(30),[Q,q]=d.useState("ALL"),[Z,h]=d.useState("ALL"),[R,X]=d.useState(""),[K,ee]=d.useState("COST"),[N,oe]=d.useState(null),[F,p]=d.useState(!0),[ne,me]=d.useState(""),J=(a==null?void 0:a.role)==="ADMIN_N2",ie=d.useCallback(async()=>{if(s){me("");try{const t=await Le.getEnergyOverview(s,{days:y,unitId:Q!=="ALL"?Number(Q):null,assetScope:Z});oe(t)}catch(t){me(t.message||"Falha ao carregar telemetria de energia.")}finally{p(!1)}}},[s,y,Q,Z]);d.useEffect(()=>{ie()},[ie,k]);const O=(N==null?void 0:N.real_consumption)||{},B=(N==null?void 0:N.installed_capacity)||{},T=(N==null?void 0:N.settings)||{},H=(N==null?void 0:N.by_unit)||[],M=(N==null?void 0:N.time_series)||[],P=d.useMemo(()=>{const t=[...H];return b==="INSTALLED"?t.sort((j,D)=>D.installed_month_brl-j.installed_month_brl||D.installed_watts-j.installed_watts):t.sort((j,D)=>D.period_cost_brl-j.period_cost_brl||D.live_watts-j.live_watts)},[H,b]),se=d.useMemo(()=>{const t=[...(N==null?void 0:N.top_consumers)||[]],j=R.trim().toLowerCase(),D=j?t.filter(w=>[w.name,w.subtitle,w.unit_name,w.sector_name,w.cpu_model,w.inferred_chassis].map(I=>String(I||"").toLowerCase()).join(" ").includes(j)):t;return b==="INSTALLED"?D.sort((w,I)=>K==="WATTS"?I.installed_watts-w.installed_watts:I.installed_month_brl-w.installed_month_brl||I.installed_watts-w.installed_watts):D.sort((w,I)=>K==="WATTS"?I.live_watts-w.live_watts||I.period_cost_brl-w.period_cost_brl:I.period_cost_brl-w.period_cost_brl||I.live_watts-w.live_watts)},[N,R,K,b]),Ee=()=>{if(!N)return;const t=b==="INSTALLED"?["Unidade","Bairro","Regime","PCs","Ativos Rede","Potencia Instalada (W)","kWh/Hora","R$/Hora","kWh/Dia","R$/Dia","kWh/Mes","R$/Mes"]:["Unidade","Bairro","Regime","Online/Total PCs","Potencia Agora (W)",`Consumo ${y}d (kWh)`,`Custo ${y}d (R$)`,"Fora Expediente (kWh)","Fora Expediente (R$)"],j=P.map(S=>{var Ne,be,we,he;return b==="INSTALLED"?[_(S.unit_name),_(S.neighborhood),S.is_24h?"24h":`${(Ne=S.schedule)==null?void 0:Ne.work_start_hour}h-${(be=S.schedule)==null?void 0:be.work_end_hour}h`,S.total_machines,S.total_network_devices,S.installed_watts,S.installed_hour_kwh,S.installed_hour_brl,S.installed_day_kwh,S.installed_day_brl,S.installed_month_kwh,S.installed_month_brl]:[_(S.unit_name),_(S.neighborhood),S.is_24h?"24h":`${(we=S.schedule)==null?void 0:we.work_start_hour}h-${(he=S.schedule)==null?void 0:he.work_end_hour}h`,`${S.online_machines}/${S.total_machines}`,S.live_watts,S.period_kwh,S.period_cost_brl,S.after_hours_kwh,S.after_hours_cost_brl]}),D="\uFEFF"+[t,...j].map(S=>S.map(et).join(";")).join(`\r
`),w=new Blob([D],{type:"text/csv;charset=utf-8;"}),I=URL.createObjectURL(w),ce=document.createElement("a");ce.href=I,ce.download=`pulso-energia-${b.toLowerCase()}-${y}d.csv`,ce.click(),URL.revokeObjectURL(I)},Se=Math.max(.01,...M.map(t=>Number(t.total_kwh||0))),ue=Math.max(.01,...P.map(t=>b==="INSTALLED"?Number(t.installed_month_brl||0):Number(t.period_cost_brl||0)||Number(t.live_watts||0)));return e.jsxs(Gs,{"data-energy-view":"true",children:[e.jsxs(Hs,{children:[e.jsxs(Ys,{role:"tablist","aria-label":"Modo de cálculo de energia",children:[e.jsxs("button",{type:"button","data-energy-mode":"REAL",className:b==="REAL"?"active":"",onClick:()=>G("REAL"),children:[e.jsx(ds,{size:14})," Consumo real (ligados)"]}),e.jsxs("button",{type:"button","data-energy-mode":"INSTALLED",className:b==="INSTALLED"?"active":"",onClick:()=>G("INSTALLED"),children:[e.jsx(Qe,{size:14})," Projeção por frota (hora / dia / mês)"]})]}),e.jsxs(qs,{children:[b==="REAL"&&e.jsx(xs,{children:[{d:1,label:"24h"},{d:7,label:"7 dias"},{d:30,label:"30 dias"}].map(t=>e.jsx("button",{type:"button",className:y===t.d?"active":"",onClick:()=>Y(t.d),children:t.label},t.d))}),e.jsxs("select",{"aria-label":"Filtrar consumo por unidade",value:Q,onChange:t=>q(t.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",o.length,")"]}),o.map(t=>e.jsx("option",{value:String(t.id),children:_(t.name)},t.id))]}),e.jsxs("select",{"aria-label":"Filtrar tipo de equipamento","data-energy-scope-select":"true",value:Z,onChange:t=>h(t.target.value),children:[e.jsx("option",{value:"ALL",children:"PCs + Ativos de Rede"}),e.jsx("option",{value:"MACHINES",children:"Somente PCs (com agente)"}),e.jsx("option",{value:"NETWORK",children:"Somente Impressoras e Rede"})]}),e.jsxs(Be,{type:"button",onClick:Ee,disabled:!N,children:[e.jsx(cs,{size:13})," CSV"]}),J&&l&&e.jsxs(Be,{type:"button",onClick:l,"data-energy-open-settings":"true",children:[e.jsx(Ls,{size:13})," Tarifa (",L(T.effective_tariff_brl||1.125,3),"/kWh)"]}),J&&u&&e.jsxs(Be,{type:"button",onClick:u,"data-energy-open-shutdown":"true",children:[e.jsx(Ps,{size:13})," Desligamento auto"]}),e.jsx(Be,{type:"button",onClick:ie,title:"Atualizar dados de energia",children:e.jsx(hs,{size:13})})]})]}),ne&&e.jsx(Ue,{$tone:"warn",children:e.jsx("span",{children:ne})}),F&&!N?e.jsx(Te,{children:e.jsx(es,{children:e.jsx("span",{style:{fontSize:"0.82rem",color:"#64748B"},children:"Calculando telemetria energética das unidades..."})})}):e.jsxs(e.Fragment,{children:[b==="REAL"?e.jsxs(gs,{"data-energy-kpis":"REAL",children:[e.jsxs(de,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Potência agora"]}),e.jsx("span",{className:"k-val",children:ae(O.live_watts)}),e.jsxs("span",{className:"k-sub",children:[O.online_assets_count||0," ativo(s) ligado(s) · PCs ",ae(O.live_machines_watts)," · Rede ",ae(O.live_network_watts)]})]}),e.jsxs(de,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Consumo real (",y===1?"24h":`${y}d`,")"]}),e.jsxs("span",{className:"k-val",children:[C(O.period_kwh,2)," kWh"]}),e.jsxs("span",{className:"k-sub",children:["Projeção mensal: ~",C(O.projected_month_kwh,1)," kWh/mês"]})]}),e.jsxs(de,{$dot:"#1F7A54",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo estimado (",y===1?"24h":`${y}d`,")"]}),e.jsx("span",{className:"k-val",children:L(O.period_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[T.city_name||"Ipojuca - PE"," · ",L(T.effective_tariff_brl||1.125,3),"/kWh"]})]}),e.jsxs(de,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Fora do expediente"]}),e.jsx("span",{className:"k-val",children:L(O.after_hours_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[C(O.after_hours_kwh,2)," kWh (",C(O.after_hours_pct,1),"% do consumo)"]})]}),e.jsxs(de,{$dot:"#475569",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," CO₂ & Eficiência"]}),e.jsxs("span",{className:"k-val",children:[C(O.co2_kg,2)," kg"]}),e.jsx("span",{className:"k-sub",children:O.high_performance_count>0?`${O.high_performance_count} PC(s) em Alto Desempenho`:"Planos de energia monitorados"})]})]}):e.jsxs(gs,{"data-energy-kpis":"INSTALLED",children:[e.jsxs(de,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Potência da frota"]}),e.jsx("span",{className:"k-val",children:ae(B.total_installed_watts)}),e.jsxs("span",{className:"k-sub",children:[B.total_assets||0," equipamento(s) (",B.machines_count||0," PCs · ",B.network_devices_count||0," rede)"]})]}),e.jsxs(de,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por hora"]}),e.jsx("span",{className:"k-val",children:L((xe=B.per_hour)==null?void 0:xe.cost_brl,3)}),e.jsxs("span",{className:"k-sub",children:[C((ge=B.per_hour)==null?void 0:ge.kwh,3)," kWh/hora (todos em operação)"]})]}),e.jsxs(de,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por dia"]}),e.jsx("span",{className:"k-val",children:L((_e=B.per_day)==null?void 0:_e.cost_brl)}),e.jsxs("span",{className:"k-sub",children:[C((n=B.per_day)==null?void 0:n.kwh,2)," kWh/dia (conforme expediente de cada unidade)"]})]}),e.jsxs(de,{$dot:"#0F766E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por mês"]}),e.jsx("span",{className:"k-val",children:L((f=B.per_month)==null?void 0:f.cost_brl)}),e.jsxs("span",{className:"k-sub",children:[C((V=B.per_month)==null?void 0:V.kwh,1)," kWh/mês · ",T.utility_provider||"Neoenergia PE"]})]}),e.jsxs(de,{$dot:"#475569",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Pegada mensal estimada"]}),e.jsxs("span",{className:"k-val",children:[C((W=B.per_month)==null?void 0:W.co2_kg,1)," kg"]}),e.jsx("span",{className:"k-sub",children:"CO₂ eq./mês (matriz elétrica Brasil · SIN)"})]})]}),b==="REAL"?O.after_hours_cost_brl>0?e.jsxs(Ue,{$tone:"warn",children:[e.jsxs("span",{children:[e.jsx(Os,{size:14,style:{verticalAlign:"middle",marginRight:6}}),e.jsx("strong",{children:"Oportunidade de economia:"})," desligando estações ociosas fora do expediente (",T.work_start_hour,"h–",T.work_end_hour,"h), a rede pode economizar aproximadamente"," ",e.jsxs("strong",{children:[L(O.estimated_monthly_savings_brl),"/mês"]})," (",C(O.after_hours_kwh*(y===30?1:30/y),1)," kWh/mês)."]}),e.jsx("span",{style:{fontSize:"0.71rem",opacity:.9},children:"Unidades 24h e switches/roteadores não entram como desperdício."})]}):e.jsx(Ue,{$tone:"ok",children:e.jsxs("span",{children:[e.jsx(Ms,{size:14,style:{verticalAlign:"middle",marginRight:6}}),e.jsx("strong",{children:"Medição real ativa (amostragem minuto a minuto):"})," soma kWh apenas enquanto cada equipamento permanece ligado (`ONLINE`). Quer simular o orçamento total mesmo com equipamentos desligados? Alterne para"," ",e.jsx("strong",{children:"Projeção por frota (hora / dia / mês)"})," acima."]})}):e.jsx(Ue,{$tone:"ok",children:e.jsxs("span",{children:[e.jsx("strong",{children:"Modo Projeção por Frota Cadastrada:"})," calcula o consumo por ",e.jsx("strong",{children:"hora, dia e mês"})," considerando todos os equipamentos cadastrados em cada unidade — ",e.jsx("strong",{children:"mesmo que estejam desligados agora"})," (PCs/impressoras pelo expediente da unidade; switches, roteadores e APs em regime 24h)."]})}),e.jsxs(Ks,{children:[e.jsxs(Te,{children:[e.jsx(Fe,{children:e.jsxs("div",{children:[e.jsx("h3",{children:b==="REAL"?`Curva de consumo real (${y===1?"últimas 24h":`últimos ${y} dias`})`:"Custo mensal projetado por unidade (R$/mês)"}),e.jsx("span",{className:"sub",children:b==="REAL"?"Separação automática entre expediente e consumo fora do horário":"Baseado na quantidade e perfil de hardware cadastrado em cada unidade"})]})}),e.jsx(es,{children:b==="REAL"?M.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B",padding:"18px 0"},children:"Aguardando as primeiras amostras horárias das máquinas online. O acumulador registra o consumo a cada 60 segundos automaticamente."}):e.jsxs(Vs,{children:[e.jsx("div",{className:"bars",children:M.slice(-24).map(t=>{const j=Math.max(4,Math.round(t.total_kwh/Se*100)),D=t.total_kwh>0?t.after_hours_kwh/t.total_kwh*j:0,w=Math.max(0,j-D);return e.jsxs("div",{className:"col",title:`${t.label}: ${C(t.total_kwh,3)} kWh (${L(t.cost_brl)}) · Expediente: ${C(t.work_kwh,3)} kWh · Fora: ${C(t.after_hours_kwh,3)} kWh`,children:[D>.5&&e.jsx("div",{className:"seg-after",style:{height:`${D}%`}}),w>.5&&e.jsx("div",{className:"seg-work",style:{height:`${w}%`}})]},t.key)})}),e.jsx("div",{className:"labels",children:M.slice(-24).map((t,j,D)=>e.jsx("span",{className:"lbl",children:D.length<=12||j%2===0?t.label:""},t.key))}),e.jsxs("div",{className:"legend",children:[e.jsxs("span",{children:[e.jsx("span",{className:"dot",style:{background:"#2D6A4F"}}),"Horário de expediente"]}),e.jsxs("span",{children:[e.jsx("span",{className:"dot",style:{background:"#D97706"}}),"Fora do expediente"]})]})]}):P.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma unidade cadastrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:P.slice(0,8).map(t=>{const j=Math.max(4,Math.round(t.installed_month_brl/ue*100));return e.jsxs(_s,{children:[e.jsxs("div",{className:"top",children:[e.jsxs("span",{className:"u-name",children:[_(t.unit_name),t.is_24h?" (24h)":""]}),e.jsxs("span",{className:"u-val",children:[L(t.installed_month_brl),"/mês"]})]}),e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill-work",style:{width:`${j}%`}})}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[t.total_machines," PC(s) · ",t.total_network_devices," rede · ",ae(t.installed_watts)]}),e.jsxs("span",{children:[L(t.installed_hour_brl,3),"/h · ",L(t.installed_day_brl),"/dia"]})]})]},t.unit_id)})})})]}),e.jsxs(Te,{children:[e.jsx(Fe,{children:e.jsxs("div",{children:[e.jsx("h3",{children:b==="REAL"?"Unidades que mais consomem (real)":"Distribuição por unidade (hora / dia / mês)"}),e.jsxs("span",{className:"sub",children:["Tarifa base: ",L(T.effective_tariff_brl||1.125,3),"/kWh (",T.city_name||"Ipojuca - PE",")"]})]})}),e.jsx(es,{children:P.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma unidade encontrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:P.slice(0,7).map(t=>{const j=b==="INSTALLED"?t.installed_month_brl:t.period_cost_brl>0?t.period_cost_brl:t.live_watts,D=Math.max(3,Math.round(j/ue*100)),w=b==="REAL"&&t.period_kwh>0?t.after_hours_kwh/t.period_kwh:0,I=Math.max(0,D*(1-w)),ce=Math.max(0,D*w),S=b==="INSTALLED"?t.top_installed_consumer:t.top_consumer;return e.jsxs(_s,{children:[e.jsxs("div",{className:"top",children:[e.jsxs("span",{className:"u-name",children:[_(t.unit_name),t.is_24h&&e.jsx(ke,{$bg:"rgba(29,78,216,0.1)",$fg:"#1D4ED8",style:{marginLeft:6},children:"24h"})]}),e.jsx("span",{className:"u-val",children:b==="INSTALLED"?`${C(t.installed_month_kwh,1)} kWh/mês`:t.period_cost_brl>0?`${L(t.period_cost_brl)} (${C(t.period_kwh,2)} kWh)`:`${ae(t.live_watts)} agora`})]}),e.jsxs("div",{className:"track",children:[e.jsx("div",{className:"fill-work",style:{width:`${I}%`}}),ce>.5&&e.jsx("div",{className:"fill-after",style:{width:`${ce}%`}})]}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[_(t.neighborhood)," ·"," ",b==="INSTALLED"?`${t.total_machines} PC(s) + ${t.total_network_devices} rede`:`${t.online_machines}/${t.total_machines} PCs ligados · ${ae(t.live_watts)}`]}),e.jsx("span",{children:S?`Maior: ${S.name}`:"Sem equipamentos"})]})]},t.unit_id)})})})]})]}),e.jsxs(Te,{"data-energy-units-table":"true",children:[e.jsx(Fe,{children:e.jsxs("div",{children:[e.jsx("h3",{children:"Detalhamento energético por unidade"}),e.jsx("span",{className:"sub",children:b==="INSTALLED"?"Projeção de custo por hora, dia e mês com todos os equipamentos cadastrados na unidade":`Medição real acumulada nos últimos ${y===1?"24h":`${y} dias`} + potência atual ligada`})]})}),e.jsx(bs,{children:e.jsxs(fs,{children:[e.jsx("thead",{children:b==="INSTALLED"?e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade / Bairro"}),e.jsx("th",{children:"Frota cadastrada"}),e.jsx("th",{children:"Regime"}),e.jsx("th",{className:"num",children:"Potência instalada"}),e.jsx("th",{className:"num",children:"Por hora"}),e.jsx("th",{className:"num",children:"Por dia"}),e.jsx("th",{className:"num",children:"Por mês"}),e.jsx("th",{children:"Maior consumidor"})]}):e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade / Bairro"}),e.jsx("th",{children:"Ligados agora"}),e.jsx("th",{className:"num",children:"Potência agora"}),e.jsxs("th",{className:"num",children:["Consumo (",y===1?"24h":`${y}d`,")"]}),e.jsxs("th",{className:"num",children:["Custo (",y===1?"24h":`${y}d`,")"]}),e.jsx("th",{className:"num",children:"Fora expediente"}),e.jsx("th",{children:"Maior consumidor"})]})}),e.jsx("tbody",{children:P.map(t=>{var D,w,I;const j=b==="INSTALLED"?t.top_installed_consumer:t.top_consumer;return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:_(t.unit_name)}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:_(t.neighborhood)})]}),b==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsxs("td",{children:[e.jsx("strong",{children:t.total_machines})," PC(s) · ",e.jsx("strong",{children:t.total_network_devices})," rede"]}),e.jsx("td",{children:e.jsx(ke,{$bg:t.is_24h?"rgba(29,78,216,0.1)":"rgba(45,106,79,0.1)",$fg:t.is_24h?"#1D4ED8":"#166534",children:t.is_24h?"24h · 30d/mês":`${(D=t.schedule)==null?void 0:D.work_start_hour}h–${(w=t.schedule)==null?void 0:w.work_end_hour}h (${(I=t.schedule)==null?void 0:I.days_per_month}d/mês)`})}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:ae(t.installed_watts)})}),e.jsxs("td",{className:"num",children:[e.jsx("div",{children:L(t.installed_hour_brl,3)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[C(t.installed_hour_kwh,3)," kWh"]})]}),e.jsxs("td",{className:"num",children:[e.jsx("div",{children:L(t.installed_day_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[C(t.installed_day_kwh,2)," kWh"]})]}),e.jsxs("td",{className:"num",children:[e.jsx("strong",{style:{color:"#166534"},children:L(t.installed_month_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[C(t.installed_month_kwh,1)," kWh"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("td",{children:[e.jsx("strong",{children:t.online_machines}),"/",t.total_machines," PCs ·"," ",e.jsx("strong",{children:t.online_network_devices}),"/",t.total_network_devices," rede"]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:ae(t.live_watts)})}),e.jsxs("td",{className:"num",children:[C(t.period_kwh,2)," kWh"]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:L(t.period_cost_brl)})}),e.jsxs("td",{className:"num",children:[e.jsx("span",{style:{color:t.after_hours_cost_brl>0?"#B45309":"#64748B",fontWeight:600},children:L(t.after_hours_cost_brl)}),t.after_hours_pct>0&&e.jsxs("div",{style:{fontSize:"0.67rem",color:"#B45309"},children:[C(t.after_hours_pct,1),"%"]})]})]}),e.jsx("td",{children:j?e.jsxs("span",{style:{fontSize:"0.74rem",fontWeight:600},children:[j.name," ",e.jsxs("span",{style:{fontFamily:"monospace",color:"#64748B",fontWeight:500},children:["(",ae(b==="INSTALLED"?j.installed_watts:j.live_watts),")"]})]}):e.jsx("span",{style:{color:"#94A3B8"},children:"—"})})]},t.unit_id)})})]})})]}),e.jsxs(Te,{"data-energy-consumers-table":"true",children:[e.jsxs(Fe,{children:[e.jsxs("div",{children:[e.jsxs("h3",{children:["Equipamentos que mais consomem energia (",se.length,")"]}),e.jsx("span",{className:"sub",children:"Identifique quais computadores, impressoras ou switches mais puxam potência e pesam na fatura"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[e.jsxs(Xs,{children:[e.jsx("span",{className:"ico",children:e.jsx(os,{size:13})}),e.jsx("input",{type:"text",placeholder:"Buscar máquina, CPU, unidade ou ativo...",value:R,onChange:t=>X(t.target.value)})]}),e.jsxs(xs,{children:[e.jsx("button",{type:"button",className:K==="COST"?"active":"",onClick:()=>ee("COST"),children:"Maior custo"}),e.jsx("button",{type:"button",className:K==="WATTS"?"active":"",onClick:()=>ee("WATTS"),children:"Maior potência (W)"})]})]})]}),e.jsx(bs,{children:se.length===0?e.jsx("div",{style:{padding:28,textAlign:"center",fontSize:"0.8rem",color:"#64748B"},children:"Nenhum equipamento encontrado para os filtros aplicados."}):e.jsxs(fs,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Equipamento / Hardware"}),e.jsx("th",{children:"Unidade & Setor"}),e.jsx("th",{children:"Perfil & Origem"}),e.jsx("th",{className:"num",children:b==="INSTALLED"?"Potência típica":"Potência agora"}),b==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsx("th",{className:"num",children:"Por hora"}),e.jsx("th",{className:"num",children:"Por dia"}),e.jsx("th",{className:"num",children:"Por mês"})]}):e.jsxs(e.Fragment,{children:[e.jsxs("th",{className:"num",children:["Consumo (",y===1?"24h":`${y}d`,")"]}),e.jsxs("th",{className:"num",children:["Custo (",y===1?"24h":`${y}d`,")"]}),e.jsx("th",{className:"num",children:"Fora expediente"})]})]})}),e.jsx("tbody",{children:se.slice(0,40).map(t=>{const j=t.asset_type==="MACHINE"&&$,D=t.power_plan==="HIGH_PERFORMANCE"||t.power_plan==="ULTIMATE";return e.jsxs("tr",{className:j?"clickable":"",onClick:()=>{j&&$(t.asset_id)},children:[e.jsx("td",{children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:9},children:[e.jsx("span",{style:{width:28,height:28,borderRadius:7,background:t.is_online?"rgba(45,106,79,0.1)":"rgba(100,116,139,0.1)",color:t.is_online?"#2D6A4F":"#64748B",display:"inline-flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:st(t)}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontWeight:700,display:"flex",alignItems:"center",gap:6},children:[e.jsx("span",{children:t.name}),e.jsx(ke,{$bg:t.is_online?"rgba(31,122,84,0.11)":"rgba(100,116,139,0.12)",$fg:t.is_online?"#166534":"#475569",children:t.is_online?"Ligado":"Desligado"})]}),e.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[t.subtitle||"—",t.cpu_tdp_watts?` · TDP ${t.cpu_tdp_watts}W`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:_(t.unit_name)}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B",display:"flex",alignItems:"center",gap:3},children:t.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(ws,{size:10})," ",_(t.sector_name)]}):"—"})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",gap:5,flexWrap:"wrap"},children:[e.jsx(ke,{$bg:"rgba(30,36,32,0.06)",$fg:"#334155",children:Js[t.inferred_chassis]||t.inferred_chassis}),D&&e.jsx(ke,{$bg:"rgba(217,119,6,0.14)",$fg:"#92400E",title:"Plano Windows em Alto Desempenho consome mais em ociosidade",children:Zs[t.power_plan]})]}),e.jsx("div",{style:{fontSize:"0.68rem",color:"#64748B",marginTop:2},children:Qs[t.estimation_source]||t.estimation_source})]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:ae(b==="INSTALLED"?t.installed_watts:t.live_watts)})}),b==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsx("td",{className:"num",children:L(t.installed_hour_brl,3)}),e.jsx("td",{className:"num",children:L(t.installed_day_brl)}),e.jsxs("td",{className:"num",children:[e.jsx("strong",{style:{color:"#166534"},children:L(t.installed_month_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[C(t.installed_month_kwh,1)," kWh"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("td",{className:"num",children:[e.jsxs("div",{children:[C(t.period_kwh,2)," kWh"]}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[C(t.online_hours,1),"h ligado"]})]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:L(t.period_cost_brl)})}),e.jsx("td",{className:"num",children:e.jsx("span",{style:{color:t.after_hours_cost_brl>0?"#B45309":"#64748B",fontWeight:600},children:L(t.after_hours_cost_brl)})})]})]},`${t.asset_type}-${t.asset_id}`)})})]})})]})]})]})}const at=c.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,rt=c.section`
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
`,ot=c.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,nt=c.div`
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
`,it=c.div`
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
`,lt=c.button`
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
`,js=c.button`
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
`,dt=c.div`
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
`,ct=c.button`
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
`,ht=c.div`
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
`,pt=c.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,We=c.div`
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
`,Re=c.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  overflow: hidden;
`,Ge=c.div`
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
`,De=c.div`
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Es=c.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
  gap: 10px;
`,je=c.div`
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
`,mt=c.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`,Ce=c.div`
  width: 100%;
  overflow-x: auto;
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: 8px;
`,Ie=c.table`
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
`,ut=c.span`
  display: inline-block;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 700;
  margin: 0 4px 3px 0;
  background: ${({$tone:s})=>s==="crit"?"rgba(200, 30, 30, 0.11)":"rgba(217, 119, 6, 0.13)"};
  color: ${({$tone:s})=>s==="crit"?"#991B1B":"#92400E"};
`,xt=c.div`
  padding: 9px 13px;
  border-radius: 7px;
  font-size: 0.77rem;
  font-weight: 600;
  background: ${({$err:s})=>s?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.10)"};
  color: ${({$err:s})=>s?"#991B1B":"#166534"};
  border: 1px solid ${({$err:s})=>s?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,gt=[{key:"SLA",label:"1. SLA & Disponibilidade"},{key:"ENERGY",label:"2. Consumo de Energia"},{key:"PRINTING",label:"3. Auditoria de Impressões (LGPD)"},{key:"INVENTORY",label:"4. Inventário Crítico & Produtividade TI"}];function U(s,o=2){return Number(s||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:o,maximumFractionDigits:o})}function re(s,o=1){return Number(s||0).toLocaleString("pt-BR",{minimumFractionDigits:o,maximumFractionDigits:o})}function Je(s){if(!s)return"—";const o=new Date(s);return Number.isNaN(o.getTime())?String(s):o.toLocaleDateString("pt-BR",{timeZone:"America/Recife"})}function Rs(s){if(!s)return"—";const o=new Date(s);return Number.isNaN(o.getTime())?String(s):o.toLocaleString("pt-BR",{timeZone:"America/Recife"})}function A(s){return String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const _t={PRINTER:"Impressora",SWITCH:"Switch",ROUTER:"Roteador",ACCESS_POINT:"Access Point",UPS:"Nobreak",OTHER:"Rede"};function Ds(s){return s.asset_type==="MACHINE"?ps(s.inferred_chassis||s.chassis_type||"DESKTOP"):_t[String(s.device_type||"").toUpperCase()]||"Rede"}function bt(s,o){var ee,N,oe,F;const a=new Set(o),k=s.sla||{},$=s.energy||{},l=s.printing||{},u=s.inventory_support||{},b=u.chassis_breakdown||{},y=(s.by_unit_consolidated||[]).map(p=>`<tr>
        <td><strong>${A(_(p.unit_name))}</strong></td>
        <td>${A(_(p.neighborhood))}</td>
        <td class="num">${p.online_machines}/${p.total_machines}</td>
        <td class="num">${p.desktops_count||0}D · ${p.laptops_count||0}NB${p.other_chassis_count?` · ${p.other_chassis_count}O`:""}</td>
        <td class="num">${p.online_network_devices}/${p.total_network_devices}</td>
        <td class="num">${re(p.availability_pct,1)}%</td>
        <td class="num">${A(U(p.energy_real_brl))}</td>
        <td class="num">${A(U(p.energy_installed_month_brl))}</td>
        <td class="num">${Number(p.printed_pages||0).toLocaleString("pt-BR")}</td>
        <td class="num">${p.open_alerts}</td>
      </tr>`).join(""),Y=a.has("SLA")?`<section class="block">
        <h2>1. SLA, Disponibilidade e Consolidado por Unidade</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Disponibilidade Geral</span><strong>${re(k.overall_availability_pct,1)}%</strong></div>
          <div class="kpi"><span>Frota (Desktop × Notebook)</span><strong>${b.desktops||0} Desk · ${b.laptops||0} Note</strong></div>
          <div class="kpi"><span>Ativos de Rede Online</span><strong>${k.online_network_devices||0} / ${k.total_network_devices||0}</strong></div>
          <div class="kpi"><span>Alertas Abertos / Inativos &gt;24h</span><strong>${k.open_alerts||0} / ${k.inactive_24h_count||0}</strong></div>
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
      </section>`:"",Q=($.top_consumers||[]).slice(0,12).map(p=>`<tr>
        <td><strong>${A(_(p.name))}</strong></td>
        <td>${A(_(p.unit_name))}</td>
        <td>${A(Ds(p))}</td>
        <td class="num">${Math.round(Number(p.live_watts||0))} W</td>
        <td class="num">${re(p.period_kwh,2)} kWh</td>
        <td class="num">${A(U(p.period_cost_brl))}</td>
      </tr>`).join(""),q=a.has("ENERGY")?`<section class="block">
        <h2>2. Consumo de Energia Elétrica (${A($.city_name||"Ipojuca - PE")} · ${A($.utility_provider||"Neoenergia Pernambuco")})</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Consumo Real (Ligados)</span><strong>${re($.real_kwh,2)} kWh (${A(U($.real_cost_brl))})</strong></div>
          <div class="kpi"><span>Fora do Expediente</span><strong>${A(U($.after_hours_cost_brl))}</strong></div>
          <div class="kpi"><span>Frota Instalada (Dia / Mês)</span><strong>${A(U($.installed_day_brl))} / ${A(U($.installed_month_brl))}</strong></div>
          <div class="kpi"><span>Tarifa Efetiva / CO₂</span><strong>${A(U($.effective_tariff_brl,3))}/kWh · ${re($.co2_kg,2)} kg</strong></div>
        </div>
        <table>
          <thead><tr><th>Equipamento</th><th>Unidade</th><th>Tipo</th><th class="num">Potência</th><th class="num">kWh Período</th><th class="num">Custo Real</th></tr></thead>
          <tbody>${Q||'<tr><td colspan="6">Sem registros energéticos no período.</td></tr>'}</tbody>
        </table>
      </section>`:"",Z=(l.by_printer||[]).slice(0,15).map(p=>`<tr>
        <td><strong>${A(_(p.name))}</strong></td>
        <td>${A(_(p.unit_name))}</td>
        <td>${A(p.address)}</td>
        <td class="num">${p.min_toner_pct!==null&&p.min_toner_pct!==void 0?`${p.min_toner_pct}%`:"—"}</td>
        <td class="num">${p.jobs_count}</td>
        <td class="num"><strong>${Number(p.pages_total||0).toLocaleString("pt-BR")}</strong></td>
      </tr>`).join(""),h=(l.by_user||[]).slice(0,15).map(p=>`<tr>
        <td><strong>${A(p.user_name)}</strong></td>
        <td>${A((p.machines||[]).join(", ")||"—")}</td>
        <td class="num">${p.jobs_count}</td>
        <td class="num"><strong>${Number(p.pages_total||0).toLocaleString("pt-BR")}</strong></td>
      </tr>`).join(""),R=a.has("PRINTING")?`<section class="block">
        <h2>3. Auditoria de Impressões (LGPD — Sem Coleta de Nomes de Documentos)</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Total de Páginas</span><strong>${Number(l.total_pages||0).toLocaleString("pt-BR")}</strong></div>
          <div class="kpi"><span>Trabalhos Impressos</span><strong>${Number(l.total_jobs||0).toLocaleString("pt-BR")}</strong></div>
          <div class="kpi"><span>Usuários Auditados</span><strong>${l.unique_users||0}</strong></div>
          <div class="kpi"><span>Falhas de Impressão</span><strong>${l.total_errors||0}</strong></div>
        </div>
        <h3>Por Impressora</h3>
        <table>
          <thead><tr><th>Impressora</th><th>Unidade</th><th>Endereço</th><th class="num">Toner Mín.</th><th class="num">Trabalhos</th><th class="num">Páginas</th></tr></thead>
          <tbody>${Z||'<tr><td colspan="6">Sem impressões auditadas no período.</td></tr>'}</tbody>
        </table>
        <h3>Por Usuário</h3>
        <table>
          <thead><tr><th>Usuário</th><th>Estações</th><th class="num">Trabalhos</th><th class="num">Páginas</th></tr></thead>
          <tbody>${h||'<tr><td colspan="4">Sem impressões por usuário no período.</td></tr>'}</tbody>
        </table>
      </section>`:"",X=(u.critical_machines||[]).slice(0,20).map(p=>`<tr>
        <td><strong>${A(p.hostname)}</strong></td>
        <td>${A(p.chassis_label||ps(p.chassis_type))}</td>
        <td>${A(_(p.unit_name))}</td>
        <td class="num">${p.ram_gb} GB</td>
        <td class="num">${p.disk_usage_pct}%</td>
        <td>${A((p.hardware_flags||[]).join(" · "))}</td>
      </tr>`).join(""),K=a.has("INVENTORY")?`<section class="block">
        <h2>4. Inventário Crítico &amp; Produtividade da Equipe de TI</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Composição da Frota</span><strong>${b.desktops||0} Desktops · ${b.laptops||0} Notebooks</strong></div>
          <div class="kpi"><span>Acessos Remotos / Tarefas / Chat</span><strong>${u.remote_sessions_count||0} / ${u.remote_tasks_count||0} / ${u.chat_messages_count||0}</strong></div>
          <div class="kpi"><span>Desligamentos Auto / Adiamentos</span><strong>${u.auto_shutdowns_count||0} / ${u.user_defers_count||0}</strong></div>
          <div class="kpi"><span>Estações com Alerta Hardware</span><strong>${u.critical_hardware_count||0}</strong></div>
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
      <div class="sub">Prefeitura do Ipojuca · Secretaria Municipal de Saúde · Escopo: <strong>${A(_((ee=s.filters)==null?void 0:ee.scope_label))}</strong></div>
    </div>
    <div class="meta">
      <div><strong>Período:</strong> ${A((N=s.period)==null?void 0:N.label)} (${A(Je((oe=s.period)==null?void 0:oe.start_iso))} a ${A(Je((F=s.period)==null?void 0:F.end_iso))})</div>
      <div><strong>Emitido em:</strong> ${A(Rs(s.generated_at))}</div>
      <div><strong>Responsável:</strong> ${A(s.generated_by)}</div>
    </div>
  </header>
  ${Y}
  ${q}
  ${R}
  ${K}
  <footer>
    <span>Documento institucional gerado pelo Pulso RMM · Conformidade LGPD (sem coleta de conteúdo/títulos de documentos).</span>
    <span>Prefeitura do Ipojuca - PE</span>
  </footer>
</body>
</html>`}function ft({token:s,units:o=[]}){var Ee,Se,ue,xe,ge,_e;const[a,k]=d.useState("30D"),[$,l]=d.useState(""),[u,b]=d.useState(""),[G,y]=d.useState("ALL"),[Y,Q]=d.useState("ALL"),[q,Z]=d.useState(["SLA","ENERGY","PRINTING","INVENTORY"]),[h,R]=d.useState(null),[X,K]=d.useState(!0),[ee,N]=d.useState(!1),[oe,F]=d.useState(null),p=d.useMemo(()=>{const n=new Set;for(const f of o)f.neighborhood&&n.add(_(f.neighborhood));return[...n].sort((f,V)=>f.localeCompare(V,"pt-BR"))},[o]),ne=d.useMemo(()=>G==="ALL"?o:o.filter(n=>_(n.neighborhood||"").toLowerCase()===G.toLowerCase()),[o,G]),me=d.useCallback(async()=>{if(s){K(!0),F(null);try{const n=await Le.getExecutiveReport(s,{preset:a,startDate:a==="CUSTOM"?$:null,endDate:a==="CUSTOM"?u:null,unitId:Y,neighborhood:G});R(n)}catch(n){F({err:!0,text:n.message||"Falha ao consolidar relatório executivo."})}finally{K(!1)}}},[s,a,$,u,Y,G]);d.useEffect(()=>{a==="CUSTOM"&&(!$||!u)||me()},[me,a,$,u]);function J(n){Z(f=>f.includes(n)?f.length===1?f:f.filter(V=>V!==n):[...f,n])}async function ie(){if(!(!s||ee)){N(!0),F(null);try{const{blob:n,filename:f}=await Le.downloadExecutiveReportXlsx(s,{preset:a,startDate:a==="CUSTOM"?$:null,endDate:a==="CUSTOM"?u:null,unitId:Y,neighborhood:G,sections:q}),V=window.URL.createObjectURL(n),W=document.createElement("a");W.href=V,W.download=f,document.body.appendChild(W),W.click(),W.remove(),setTimeout(()=>window.URL.revokeObjectURL(V),5e3),F({err:!1,text:`Planilha Excel (${f}) gerada e registrada na trilha de auditoria.`})}catch(n){F({err:!0,text:n.message||"Falha ao exportar Excel (.xlsx)."})}finally{N(!1)}}}async function O(){var V,W;if(!h)return;F(null);try{await Le.auditExecutiveReportExport(s,{format:"PDF",preset:((V=h.period)==null?void 0:V.preset)||a,scope:((W=h.filters)==null?void 0:W.scope_label)||"Rede completa",sections:q})}catch{}const n=bt(h,q),f=window.open("","_blank","width=960,height=760");if(!f){F({err:!0,text:"Permita pop-ups no navegador para abrir a visualização de impressão PDF A4."});return}f.document.open(),f.document.write(n),f.document.close(),f.focus(),setTimeout(()=>{try{f.print()}catch{}},350),F({err:!1,text:"Relatório A4 institucional pronto para salvar em PDF (registrado em auditoria)."})}const B=(h==null?void 0:h.sla)||{},T=(h==null?void 0:h.energy)||{},H=(h==null?void 0:h.printing)||{},M=(h==null?void 0:h.inventory_support)||{},P=M.chassis_breakdown||{},se=(h==null?void 0:h.by_unit_consolidated)||[];return e.jsxs(at,{"data-executive-reports":"true",children:[e.jsxs(rt,{children:[e.jsxs(ot,{children:[e.jsxs(nt,{children:[e.jsxs("label",{children:["Período",e.jsxs("select",{"data-report-filter":"preset",value:a,onChange:n=>k(n.target.value),children:[e.jsx("option",{value:"TODAY",children:"Últimas 24 horas"}),e.jsx("option",{value:"7D",children:"Últimos 7 dias"}),e.jsx("option",{value:"30D",children:"Últimos 30 dias"}),e.jsx("option",{value:"CURRENT_MONTH",children:"Mês atual"}),e.jsx("option",{value:"PREVIOUS_MONTH",children:"Mês anterior"}),e.jsx("option",{value:"CUSTOM",children:"Personalizado"})]})]}),a==="CUSTOM"&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Data inicial",e.jsx("input",{type:"date",value:$,onChange:n=>l(n.target.value)})]}),e.jsxs("label",{children:["Data final",e.jsx("input",{type:"date",value:u,onChange:n=>b(n.target.value)})]})]}),e.jsxs("label",{children:["Bairro / Distrito",e.jsxs("select",{"data-report-filter":"neighborhood",value:G,onChange:n=>{y(n.target.value),Q("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todos os bairros"}),p.map(n=>e.jsx("option",{value:n,children:n},n))]})]}),e.jsxs("label",{children:["Unidade de saúde",e.jsxs("select",{"data-report-filter":"unit",value:Y,onChange:n=>Q(n.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",ne.length,")"]}),ne.map(n=>e.jsx("option",{value:n.id,children:_(n.name)},n.id))]})]})]}),e.jsxs(it,{children:[e.jsx(js,{type:"button",onClick:me,disabled:X,title:"Recarregar relatório",children:e.jsx(hs,{size:14})}),e.jsxs(js,{type:"button","data-report-export":"PDF",disabled:!h||X,onClick:O,children:[e.jsx(ns,{size:14}),e.jsx("span",{children:"Exportar PDF (A4)"})]}),e.jsxs(lt,{type:"button","data-report-export":"XLSX",disabled:!h||X||ee,onClick:ie,children:[e.jsx(cs,{size:14}),e.jsx("span",{children:ee?"Gerando Excel...":"Exportar Excel (.xlsx)"})]})]})]}),e.jsxs(dt,{children:[e.jsx("span",{className:"sec-title",children:"Seções incluídas no relatório:"}),gt.map(n=>{const f=q.includes(n.key);return e.jsxs(ct,{type:"button","data-report-section":n.key,$active:f,onClick:()=>J(n.key),children:[e.jsx("span",{children:f?"✓":"+"}),e.jsx("span",{children:n.label})]},n.key)})]})]}),oe&&e.jsx(xt,{$err:oe.err,children:oe.text}),X&&!h?e.jsx(Re,{children:e.jsx(De,{children:e.jsx("span",{style:{fontSize:"0.82rem",color:"#64748B"},children:"Consolidando indicadores executivos da Secretaria de Saúde..."})})}):h?e.jsxs(e.Fragment,{children:[e.jsxs(ht,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:["Relatório Executivo — ",_((Ee=h.filters)==null?void 0:Ee.scope_label)]}),e.jsxs("p",{children:["Período: ",e.jsx("strong",{children:(Se=h.period)==null?void 0:Se.label})," (",Je((ue=h.period)==null?void 0:ue.start_iso)," a"," ",Je((xe=h.period)==null?void 0:xe.end_iso),") · ",((ge=h.filters)==null?void 0:ge.units_count)||0," unidade(s) consolidada(s)"]})]}),e.jsxs("div",{className:"meta-right",children:[e.jsxs("span",{children:["Emitido por ",e.jsx("strong",{children:_(h.generated_by)})]}),e.jsx("span",{children:Rs(h.generated_at)})]})]}),e.jsxs(pt,{children:[e.jsxs(We,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Disponibilidade Geral"]}),e.jsxs("span",{className:"k-val",children:[re(B.overall_availability_pct,1),"%"]}),e.jsxs("span",{className:"k-sub",children:[P.desktops||0," Desk · ",P.laptops||0," Note · ",B.online_network_devices||0,"/",B.total_network_devices||0," Rede"]})]}),e.jsxs(We,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Energia Real / Frota Mês"]}),e.jsx("span",{className:"k-val",children:U(T.real_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[re(T.real_kwh,1)," kWh · Frota: ",U(T.installed_month_brl),"/mês"]})]}),e.jsxs(We,{$dot:"#7C3AED",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Páginas Impressas (LGPD)"]}),e.jsx("span",{className:"k-val",children:Number(H.total_pages||0).toLocaleString("pt-BR")}),e.jsxs("span",{className:"k-sub",children:[H.total_jobs||0," trabalho(s) · ",H.unique_users||0," usuário(s)"]})]}),e.jsxs(We,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Produtividade TI & Críticos"]}),e.jsx("span",{className:"k-val",children:(M.remote_sessions_count||0)+(M.remote_tasks_count||0)+(M.chat_messages_count||0)}),e.jsxs("span",{className:"k-sub",children:[M.critical_hardware_count||0," estação(ões) com alerta de hardware"]})]})]}),q.includes("SLA")&&e.jsxs(Re,{"data-report-preview":"SLA",children:[e.jsxs(Ge,{children:[e.jsxs("h3",{children:[e.jsx(ds,{size:15})," 1. SLA, Disponibilidade e Consolidado por Unidade"]}),e.jsxs("span",{className:"tag",children:[B.open_alerts||0," alerta(s) aberto(s) · ",B.inactive_24h_count||0," inativo(s) >24h"]})]}),e.jsx(De,{children:e.jsx(Ce,{children:e.jsxs(Ie,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade de saúde"}),e.jsx("th",{children:"Bairro"}),e.jsx("th",{className:"num",children:"PCs Online"}),e.jsx("th",{className:"num",children:"Desk / Note"}),e.jsx("th",{className:"num",children:"Rede Online"}),e.jsx("th",{className:"num",children:"Disp."}),e.jsx("th",{className:"num",children:"Energia Real"}),e.jsx("th",{className:"num",children:"Frota / Mês"}),e.jsx("th",{className:"num",children:"Páginas"}),e.jsx("th",{className:"num",children:"Alertas"})]})}),e.jsx("tbody",{children:se.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:10,style:{textAlign:"center",color:"#64748B",padding:18},children:"Nenhuma unidade encontrada para o filtro selecionado."})}):se.map(n=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:_(n.unit_name)}),e.jsx("td",{style:{color:"#64748B"},children:_(n.neighborhood)}),e.jsxs("td",{className:"num",children:[n.online_machines,"/",n.total_machines]}),e.jsxs("td",{className:"num",children:[n.desktops_count||0,"D · ",n.laptops_count||0,"NB",n.other_chassis_count?` · ${n.other_chassis_count}O`:""]}),e.jsxs("td",{className:"num",children:[n.online_network_devices,"/",n.total_network_devices]}),e.jsxs("td",{className:"num",style:{fontWeight:700,color:n.availability_pct>=90?"#166534":"#B45309"},children:[re(n.availability_pct,1),"%"]}),e.jsx("td",{className:"num",children:U(n.energy_real_brl)}),e.jsx("td",{className:"num",children:U(n.energy_installed_month_brl)}),e.jsx("td",{className:"num",children:Number(n.printed_pages||0).toLocaleString("pt-BR")}),e.jsx("td",{className:"num",children:n.open_alerts})]},n.unit_id))})]})})})]}),q.includes("ENERGY")&&e.jsxs(Re,{"data-report-preview":"ENERGY",children:[e.jsxs(Ge,{children:[e.jsxs("h3",{children:[e.jsx(Qe,{size:15})," 2. Consumo de Energia Elétrica (Real + Projeção da Frota Instalada)"]}),e.jsxs("span",{className:"tag",children:[_(T.city_name)," · ",U(T.effective_tariff_brl,3),"/kWh"]})]}),e.jsxs(De,{children:[e.jsxs(Es,{children:[e.jsxs(je,{children:[e.jsx("span",{className:"ms-lbl",children:"Potência Instantânea"}),e.jsxs("strong",{className:"ms-val",children:[Math.round(Number(T.live_watts||0))," W"]}),e.jsx("span",{className:"ms-hint",children:"Equipamentos online agora"})]}),e.jsxs(je,{children:[e.jsxs("span",{className:"ms-lbl",children:["Consumo Real (",(_e=h.period)==null?void 0:_e.label,")"]}),e.jsx("strong",{className:"ms-val",children:U(T.real_cost_brl)}),e.jsxs("span",{className:"ms-hint",children:[re(T.real_kwh,2)," kWh · ",re(T.co2_kg,2)," kg CO₂"]})]}),e.jsxs(je,{children:[e.jsx("span",{className:"ms-lbl",children:"Gasto Fora do Expediente"}),e.jsx("strong",{className:"ms-val",children:U(T.after_hours_cost_brl)}),e.jsxs("span",{className:"ms-hint",children:["Economia potencial: ",U(T.estimated_monthly_savings_brl),"/mês"]})]}),e.jsxs(je,{children:[e.jsx("span",{className:"ms-lbl",children:"Frota Instalada (Hora / Dia / Mês)"}),e.jsxs("strong",{className:"ms-val",children:[U(T.installed_month_brl),"/mês"]}),e.jsxs("span",{className:"ms-hint",children:[U(T.installed_hour_brl),"/h · ",U(T.installed_day_brl),"/dia"]})]})]}),(T.top_consumers||[]).length>0&&e.jsx(Ce,{children:e.jsxs(Ie,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Top Consumidores (PCs e Ativos de Rede)"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{children:"Categoria"}),e.jsx("th",{className:"num",children:"Potência"}),e.jsx("th",{className:"num",children:"kWh Período"}),e.jsx("th",{className:"num",children:"Custo Real"})]})}),e.jsx("tbody",{children:T.top_consumers.slice(0,10).map((n,f)=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:_(n.name)}),e.jsx("td",{style:{color:"#64748B"},children:_(n.unit_name)}),e.jsx("td",{children:Ds(n)}),e.jsxs("td",{className:"num",children:[Math.round(Number(n.live_watts||0))," W"]}),e.jsx("td",{className:"num",children:re(n.period_kwh,2)}),e.jsx("td",{className:"num",style:{fontWeight:700},children:U(n.period_cost_brl)})]},`${n.asset_type}-${n.id||f}`))})]})})]})]}),q.includes("PRINTING")&&e.jsxs(Re,{"data-report-preview":"PRINTING",children:[e.jsxs(Ge,{children:[e.jsxs("h3",{children:[e.jsx(ns,{size:15})," 3. Auditoria de Impressões por Impressora e Usuário"]}),e.jsxs("span",{className:"tag",children:[e.jsx(Us,{size:11,style:{verticalAlign:"middle",marginRight:4}}),"LGPD · Sem coleta de títulos de documentos"]})]}),e.jsx(De,{children:e.jsxs(mt,{children:[e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:"0.75rem",fontWeight:700,marginBottom:6,color:"#475569"},children:["Ranking por Impressora (",(H.by_printer||[]).length,")"]}),e.jsx(Ce,{children:e.jsxs(Ie,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Impressora"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{className:"num",children:"Toner"}),e.jsx("th",{className:"num",children:"Páginas"})]})}),e.jsx("tbody",{children:(H.by_printer||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:4,style:{textAlign:"center",color:"#64748B",padding:14},children:"Sem impressões registradas no período."})}):H.by_printer.slice(0,10).map((n,f)=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:_(n.name)}),e.jsx("td",{style:{color:"#64748B"},children:_(n.unit_name)}),e.jsx("td",{className:"num",children:n.min_toner_pct!==null&&n.min_toner_pct!==void 0?`${n.min_toner_pct}%`:"—"}),e.jsx("td",{className:"num",style:{fontWeight:700},children:Number(n.pages_total||0).toLocaleString("pt-BR")})]},`${n.device_id||n.name}-${f}`))})]})})]}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:"0.75rem",fontWeight:700,marginBottom:6,color:"#475569"},children:["Ranking por Usuário (",(H.by_user||[]).length,")"]}),e.jsx(Ce,{children:e.jsxs(Ie,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Usuário"}),e.jsx("th",{children:"Estações"}),e.jsx("th",{className:"num",children:"Trab."}),e.jsx("th",{className:"num",children:"Páginas"})]})}),e.jsx("tbody",{children:(H.by_user||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:4,style:{textAlign:"center",color:"#64748B",padding:14},children:"Sem usuários auditados no período."})}):H.by_user.slice(0,10).map(n=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:n.user_name}),e.jsx("td",{style:{color:"#64748B"},children:(n.machines||[]).join(", ")||"—"}),e.jsx("td",{className:"num",children:n.jobs_count}),e.jsx("td",{className:"num",style:{fontWeight:700},children:Number(n.pages_total||0).toLocaleString("pt-BR")})]},n.user_name))})]})})]})]})})]}),q.includes("INVENTORY")&&e.jsxs(Re,{"data-report-preview":"INVENTORY",children:[e.jsxs(Ge,{children:[e.jsxs("h3",{children:[e.jsx(Ts,{size:15})," 4. Inventário Crítico & Produtividade da Equipe de TI"]}),e.jsxs("span",{className:"tag",children:[e.jsx(ks,{size:11,style:{verticalAlign:"middle",marginRight:4}}),P.desktops||0," Desktop(s) · ",P.laptops||0," Notebook(s)",(P.mini_pcs||0)+(P.all_in_ones||0)+(P.servers||0)>0?` · ${(P.mini_pcs||0)+(P.all_in_ones||0)+(P.servers||0)} outro(s)`:""]})]}),e.jsxs(De,{children:[e.jsxs(Es,{children:[e.jsxs(je,{children:[e.jsx("span",{className:"ms-lbl",children:"Desktops × Notebooks"}),e.jsxs("strong",{className:"ms-val",children:[P.desktops||0," / ",P.laptops||0]}),e.jsxs("span",{className:"ms-hint",children:["Total: ",M.total_machines||0," estação(ões) no escopo"]})]}),e.jsxs(je,{children:[e.jsx("span",{className:"ms-lbl",children:"Acessos Remotos (RustDesk)"}),e.jsx("strong",{className:"ms-val",children:M.remote_sessions_count||0}),e.jsx("span",{className:"ms-hint",children:"Sessões iniciadas no período"})]}),e.jsxs(je,{children:[e.jsx("span",{className:"ms-lbl",children:"Tarefas Remotas / Chat TI"}),e.jsxs("strong",{className:"ms-val",children:[M.remote_tasks_count||0," / ",M.chat_messages_count||0]}),e.jsx("span",{className:"ms-hint",children:"Ações assinadas e mensagens"})]}),e.jsxs(je,{children:[e.jsx("span",{className:"ms-lbl",children:"Desligamentos Auto / Adiamentos"}),e.jsxs("strong",{className:"ms-val",children:[M.auto_shutdowns_count||0," / ",M.user_defers_count||0]}),e.jsx("span",{className:"ms-hint",children:"Política fora do expediente"})]})]}),e.jsx(Ce,{children:e.jsxs(Ie,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsxs("th",{children:["Estações com Pontos de Atenção (",(M.critical_machines||[]).length,")"]}),e.jsx("th",{children:"Tipo"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{className:"num",children:"RAM"}),e.jsx("th",{className:"num",children:"Disco"}),e.jsx("th",{children:"Alertas de Hardware / Energia"})]})}),e.jsx("tbody",{children:(M.critical_machines||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:6,style:{textAlign:"center",color:"#166534",padding:14,fontWeight:600},children:"Nenhuma estação com disco cheio, RAM crítica ou temperatura elevada neste escopo."})}):M.critical_machines.slice(0,15).map(n=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:n.hostname}),e.jsx("td",{children:n.chassis_label||ps(n.chassis_type)}),e.jsx("td",{style:{color:"#64748B"},children:_(n.unit_name)}),e.jsxs("td",{className:"num",children:[n.ram_gb," GB"]}),e.jsxs("td",{className:"num",children:[n.disk_usage_pct,"%"]}),e.jsx("td",{children:(n.hardware_flags||[]).map(f=>e.jsx(ut,{$tone:f.includes("Disco")||f.includes("Temperatura")?"crit":"warn",children:f},f))})]},n.id))})]})})]})]})]}):null]})}const jt=c.div`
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
`,Et=c.div`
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
`,ss=c.button`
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
`,St=c.div`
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
`,He=c.button`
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
`,Nt=c.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Ye=c.div`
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
`,Ss=c.div`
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
`,yt=c.div`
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
`,vt=c.button`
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
`,Ns=c.div`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  overflow: hidden;
`,ys=c.div`
  width: 100%;
  overflow-x: auto;
`,vs=c.table`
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
`,ts=c.span`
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
`,As=c.button`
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
`,as=c.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:s})=>s.colors.textSecondary};
  font-size: 0.82rem;
`,At=c.div`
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
`,$t=c.span`
  margin-left: 5px;
  font-size: 0.68rem;
  font-weight: 700;
  opacity: 0.78;
  font-variant-numeric: tabular-nums;
`,wt=c.div`
  margin-top: 2px;
  font-family: ${({theme:s})=>s.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.69rem;
  font-weight: 600;
  color: #0f766e;
`,Tt=c.div`
  margin-top: 2px;
  font-size: 0.66rem;
  color: ${({theme:s})=>s.colors.textMuted||s.colors.textSecondary};
  white-space: nowrap;
`;function rs(s){if(!s)return"—";const o=new Date(s);return Number.isNaN(o.getTime())?"—":o.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"})}const qe={AUTH_LOGIN_SUCCESS:"Login realizado",AUTH_LOGIN_FAILED:"Tentativa de login negada",AUTH_LOGOUT:"Logout realizado",AUTH_PASSWORD_CHANGED:"Senha própria alterada",AUTH_PASSWORD_CHANGE_FAILED:"Falha na troca de senha",USER_CREATED:"Usuário criado",USER_UPDATED:"Usuário editado",USER_PASSWORD_RESET:"Senha redefinida (Admin)",USER_DELETED:"Usuário excluído",REMOTE_SESSION_STARTED:"Acesso remoto iniciado",REMOTE_SESSION_ENDED:"Acesso remoto encerrado",REMOTE_PASSWORD_ROTATED:"Senha remota rotacionada",REMOTE_CONFIG_UPDATED:"Config. de acesso remoto atualizada",REMOTE_RECORDING_VIEWED:"Gravação remota assistida",REMOTE_RECORDING_EXPORTED:"Gravação remota exportada",REMOTE_RECORDING_VERIFIED:"Integridade SHA-256 verificada",REMOTE_RECORDING_PURGED:"Gravação expurgada (retenção)",SECURITY_BLOCKED_RECORDING_SPOOF:"Spoof de gravação bloqueado",REMOTE_TASK_DISPATCHED:"Ação remota enviada",REMOTE_TASK_RESULT:"Retorno de ação remota",REMOTE_TASK_DISPATCH_ERROR:"Erro ao despachar ação",MANUAL_TELEMETRY_REFRESH:"Coleta manual de telemetria",AGENT_OTA_UPDATE_REQUESTED:"Atualização OTA enviada",AGENT_OTA_UPDATE_ALL_REQUESTED:"Atualização OTA global",AGENT_INSTALLER_DOWNLOADED:"Instalador baixado",AGENT_AUTO_ENROLLED:"Estação cadastrada",AGENT_REBOUND:"Reassociação de hardware",AGENT_REVOKED:"Agente revogado",AGENT_UNREVOKED:"Agente reativado",AGENT_DISCONNECTED:"Agente desconectado",AGENT_AUTH_FAILED:"Auth de agente recusada",AGENT_MESSAGE_SENT:"Mensagem enviada (TI)",AGENT_MESSAGE_RECEIVED:"Mensagem recebida (PC)",AGENT_MESSAGES_ACKNOWLEDGED:"Conversa visualizada / atendida",ENDPOINT_POLICY_CREATED:"Política de bloqueio criada",ENDPOINT_POLICY_UPDATED:"Política de bloqueio atualizada",ENDPOINT_POLICY_DELETED:"Política de bloqueio removida",ENDPOINT_POLICY_ENFORCED:"Bloqueio aplicado na estação",ENDPOINT_CATEGORY_CREATED:"Categoria de sites criada",ENDPOINT_CATEGORY_UPDATED:"Categoria de sites atualizada",ENDPOINT_CATEGORY_DELETED:"Categoria de sites excluída",ENDPOINT_CATEGORY_RESET:"Categoria de sites restaurada",NETWORK_DEVICE_CREATED:"Ativo de rede cadastrado",NETWORK_DEVICE_UPDATED:"Ativo de rede atualizado",NETWORK_DEVICE_DELETED:"Ativo de rede removido",NETWORK_DEVICE_PROBE_NOW:"Teste manual de ativo de rede",NETWORK_ALERT_ACKNOWLEDGED:"Alerta de ativo reconhecido",NETWORK_DISCOVERY_REQUESTED:"Varredura de rede solicitada",NETWORK_DISCOVERY_COMPLETED:"Varredura de rede concluída",UNIT_PROBE_UPDATED:"Sonda local da unidade atualizada",MACHINE_RELOCATED:"Estação movida",MACHINE_DELETED:"Estação removida",UNIT_CREATED:"Unidade criada",UNIT_UPDATED:"Unidade editada",UNIT_DELETED:"Unidade excluída",UNIT_CORPORATE_TEMPLATE_APPLIED:"Planta empresarial (2 andares) aplicada",UNIT_LAYOUT_REORGANIZED:"Corredores da planta reorganizados",SECTOR_CREATED:"Setor criado",SECTOR_UPDATED:"Setor editado",SECTOR_DELETED:"Setor excluído",SECURITY_BLOCKED_ARBITRARY_COMMAND:"Comando livre bloqueado",SECURITY_BLOCKED_UNKNOWN_TASK:"Tarefa desconhecida bloqueada",SECURITY_BLOCKED_INSUFFICIENT_ROLE:"Ação bloqueada (RBAC)",SECURITY_BLOCKED_TASK_RESULT_SPOOF:"Spoof de tarefa bloqueado",SECURITY_BLOCKED_ACTIVE_AGENT_REBIND:"Rebind ativo bloqueado",HARDWARE_KEY_CONFLICT:"Conflito de hardware",NETWORK_DEVICE_IP_CHANGED:"IP DHCP atualizado automaticamente",ENERGY_SETTINGS_UPDATED:"Tarifa de energia atualizada",UNIT_ENERGY_SETTINGS_UPDATED:"Regime 24h/expediente da unidade atualizado",MACHINE_ENERGY_CALIBRATED:"Potência (W) da estação calibrada",MACHINE_CHASSIS_UPDATED:"Tipo de equipamento atualizado (Desktop/Notebook)",NETDEV_ENERGY_CALIBRATED:"Potência (W) do ativo calibrada",EXECUTIVE_REPORT_EXPORTED:"Relatório executivo exportado",POWER_SCHEDULE_CREATED:"Agenda de desligamento criada",POWER_SCHEDULE_UPDATED:"Agenda de desligamento atualizada",POWER_SCHEDULE_DELETED:"Agenda de desligamento removida",AGENT_POWER_SCHEDULED_SHUTDOWN:"Desligamento automático executado",AGENT_POWER_USER_DEFERRED:"Desligamento adiado pelo usuário"};function $s(s){let o=String(s??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(o)&&(o=`'${o}`),`"${o.replace(/"/g,'""')}"`}function is(s){if(!s)return"—";const o=String(s).split(",")[0].trim().replace(/^::ffff:/i,"");return o?o==="::1"?"127.0.0.1":o:"—"}function ls(s){if(!s)return{};if(typeof s=="object"&&!Array.isArray(s))return s;if(typeof s=="string")try{const o=JSON.parse(s);return o&&typeof o=="object"?o:{}}catch{return{}}return{}}function Ke(s,o){const a=ls(s==null?void 0:s.details_json),k=[s==null?void 0:s.machine_ip,a==null?void 0:a.machine_ip,s!=null&&s.machine_id?o==null?void 0:o.get(Number(s.machine_id)):null];for(const $ of k){const l=is($);if(l&&l!=="—"&&l!=="0.0.0.0"&&l!=="127.0.0.1")return l}return null}function kt(s){return!!(!s||s==="—"||s==="127.0.0.1"||s==="0.0.0.0"||s==="localhost"||/^10\./.test(s)||/^192\.168\./.test(s)||/^172\.(1[6-9]|2\d|3[0-1])\./.test(s))}function Rt(s){return!s||s==="—"?"":s==="127.0.0.1"?"Localhost (VPS)":kt(s)?"Rede interna":"NAT / Internet"}function Dt(s){const o=Math.max(0,Math.round(Number(s||0)));if(o<60)return`${o}s`;const a=Math.floor(o/60),k=o%60;return a<60?`${a}m ${k}s`:`${Math.floor(a/60)}h ${a%60}m`}function Ve(s=""){const o=String(s).toUpperCase();return o.startsWith("REMOTE_SESSION")||o.startsWith("REMOTE_RECORDING")||o==="REMOTE_PASSWORD_ROTATED"||o==="REMOTE_CONFIG_UPDATED"?{category:"REMOTE",color:"#0F766E",bg:"rgba(15, 118, 110, 0.12)"}:o.startsWith("SECURITY_")||o.startsWith("ENDPOINT_POLICY")||o.startsWith("ENDPOINT_CATEGORY")||o.includes("FAILED")||o.includes("REVOKED")||o.includes("CONFLICT")||o.includes("ERROR")?{category:"SECURITY",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"}:o.startsWith("REMOTE_TASK")||o.startsWith("AGENT_OTA")||o.startsWith("AGENT_POWER")||o==="MANUAL_TELEMETRY_REFRESH"||o.startsWith("AGENT_MESSAGE")?{category:"TASKS",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"}:o.startsWith("USER_")||o.startsWith("AUTH_")?{category:"USERS",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"}:{category:"INFRA",color:"#475569",bg:"rgba(100, 116, 139, 0.11)"}}function Xe(s,o=""){if(!s)return"—";let a=s;if(typeof s=="string")try{a=JSON.parse(s)}catch{return s.slice(0,160)}if(typeof a!="object"||a===null)return String(a);const k=String(o||"").toUpperCase();if(k==="REMOTE_SESSION_STARTED"){const l=[];return a.rustdesk_id&&l.push(`RustDesk ID ${a.rustdesk_id}`),a.reason?l.push(`Motivo: ${a.reason}`):l.push("Acesso remoto desassistido"),(a.unit_name||a.sector_name)&&l.push([a.unit_name,a.sector_name].filter(Boolean).join(" · ")),a.session_uuid&&l.push(`Sessão ${String(a.session_uuid).slice(0,8)}`),l.join(" · ")}if(k==="REMOTE_SESSION_ENDED"){const l=[];return a.duration_seconds!==void 0&&a.duration_seconds!==null&&l.push(`Duração: ${Dt(a.duration_seconds)}`),a.ended_by==="RUSTDESK_CLOSED"?l.push("Encerrado ao fechar RustDesk"):a.ended_by==="DASHBOARD_OPERATOR"&&l.push("Encerrado pelo painel"),a.password_rotation_requested&&l.push("Rotação de senha solicitada"),(a.unit_name||a.sector_name)&&l.push([a.unit_name,a.sector_name].filter(Boolean).join(" · ")),l.join(" · ")||"Sessão remota encerrada"}if(k==="REMOTE_PASSWORD_ROTATED"){const l=[];return l.push(a.rotation_reason==="POST_SESSION"?"Nova senha aplicada após encerramento da sessão":"Nova senha criptografada aplicada na estação"),a.rustdesk_id&&l.push(`RustDesk ID ${a.rustdesk_id}`),(a.unit_name||a.sector_name)&&l.push([a.unit_name,a.sector_name].filter(Boolean).join(" · ")),(Number(a.unattended_ready)===1||a.unattended_ready===!0)&&l.push("Acesso desassistido pronto"),l.join(" · ")}if(k==="REMOTE_CONFIG_UPDATED"){const l=[];return a.server_host&&l.push(`Servidor ${a.server_host}`),a.default_access_mode&&l.push(`Modo: ${a.default_access_mode==="UNATTENDED"?"Desassistido":a.default_access_mode}`),a.recording_enabled!==void 0&&l.push(Number(a.recording_enabled)||a.recording_enabled===!0?`Gravação ativa (${a.recording_retention_days||30}d)`:"Gravação desativada"),l.push(Number(a.is_enabled)||a.is_enabled===!0?"Acesso ativo":"Acesso desativado"),l.join(" · ")}if(k==="REMOTE_RECORDING_VIEWED"){const l=["Reprodução auditada no player"];return a.session_operator_name&&l.push(`Sessão de ${a.session_operator_name}`),a.frame_count&&l.push(`${a.frame_count} quadro(s)`),a.session_uuid&&l.push(`Sessão ${String(a.session_uuid).slice(0,8)}`),l.join(" · ")}if(k==="REMOTE_RECORDING_EXPORTED"){const l=[`Exportação ${String(a.format||"webm").toUpperCase()}`];return a.frame_count&&l.push(`${a.frame_count} quadro(s)`),a.session_uuid&&l.push(`Sessão ${String(a.session_uuid).slice(0,8)}`),l.join(" · ")}if(k==="REMOTE_RECORDING_VERIFIED"){const u=[a.valid===!0||Number(a.valid)===1?"Selo SHA-256 + AES-256-GCM íntegro":"Divergência de integridade detectada"];return a.total_frames&&u.push(`${a.verified_frames||0}/${a.total_frames} quadros`),a.session_uuid&&u.push(`Sessão ${String(a.session_uuid).slice(0,8)}`),u.join(" · ")}if(k==="REMOTE_RECORDING_PURGED")return`${a.reason==="STORAGE_QUOTA_FIFO"?"Limite de armazenamento (FIFO)":"Prazo de retenção vencido"} · Metadados e selo SHA-256 preservados${a.session_uuid?` · Sessão ${String(a.session_uuid).slice(0,8)}`:""}`;if(a.task_title&&a.output_summary)return`${a.task_title} (${a.status||"OK"}): ${String(a.output_summary).slice(0,160)}`;if(a.task_title&&a.task_code)return`${a.task_title} (${a.task_code}) · ${a.task_id||""}`.replace(/\s*·\s*$/,"");const $=Object.entries(a).filter(([,l])=>l!=null&&l!=="").slice(0,5).map(([l,u])=>{const b=typeof u=="object"?JSON.stringify(u):String(u);return`${l}: ${b}`});return $.length>0?$.join(" · "):"—"}function Lt({token:s,units:o=[],allMachines:a=[],alerts:k=[],networkAlerts:$=[],currentUser:l,latestAuditEvent:u=null,energySyncNonce:b=0,unseenAlertsCount:G=0,onMarkAlertsSeen:y,onOpenMachineInMap:Y,onOpenEnergySettings:Q,onOpenPowerSchedules:q,onRefreshFleet:Z}){const h=(l==null?void 0:l.role)==="ADMIN_N2",[R,X]=d.useState("ALERTS"),[K,ee]=d.useState(""),[N,oe]=d.useState("ALL"),[F,p]=d.useState("ALL"),[ne,me]=d.useState("ALL"),[J,ie]=d.useState([]),[O,B]=d.useState(0),[T,H]=d.useState(!1),[M,P]=d.useState(null),[se,Ee]=d.useState(0),[Se,ue]=d.useState(!1),[xe,ge]=d.useState(!1),[_e,n]=d.useState(""),[f,V]=d.useState(""),[W,t]=d.useState(""),[j,D]=d.useState("ALL"),[w,I]=d.useState([]),[ce,S]=d.useState(null),Ne=d.useRef(0),be=d.useRef(new Set),we=100;d.useEffect(()=>{const r=setTimeout(()=>{t(f.trim())},220);return()=>clearTimeout(r)},[f]);const he=d.useMemo(()=>{const r=new Map;for(const i of a||[])i!=null&&i.id&&(i!=null&&i.ip_address)&&r.set(Number(i.id),i.ip_address);return r},[a]),ye=l!=null&&l.id?`rmm.lastSeenAuditId.${l.id}`:"rmm.lastSeenAuditId.anon",[le,Pe]=d.useState(()=>{try{const r=window.localStorage.getItem(ye),i=Number(r);return Number.isFinite(i)&&i>0?i:null}catch{return null}});d.useEffect(()=>{try{const r=window.localStorage.getItem(ye),i=Number(r);Pe(Number.isFinite(i)&&i>0?i:null),I([])}catch{Pe(null),I([])}},[ye]);const pe=d.useMemo(()=>{const r=J.reduce((i,E)=>Math.max(i,Number(E.id||0)),0);return Math.max(r,Number(se||0))},[J,se]);d.useEffect(()=>{if(!(!h||pe<=0)&&le===null){Pe(pe),I([]);try{window.localStorage.setItem(ye,String(pe))}catch{}}},[h,pe,le,ye]),d.useEffect(()=>{if(!(!h||R!=="AUDIT"||pe<=0)&&(I([]),le===null||pe>le)){Pe(pe);try{window.localStorage.setItem(ye,String(pe))}catch{}}},[h,R,pe,le,ye]);const ms=d.useMemo(()=>{if(!h||R==="AUDIT"||le===null)return 0;const r=new Set;for(const i of w)Number(i)>le&&r.add(Number(i));if(j==="ALL"&&!W)for(const i of J){const E=Number(i.id||0);E>le&&r.add(E)}return r.size>0?r.size:se>le?1:0},[h,R,le,w,J,j,W,se]);d.useEffect(()=>{R==="ALERTS"&&G>0&&y&&y()},[R,G,y]);const ve=d.useCallback(async({silent:r=!1,append:i=!1,offset:E=0}={})=>{if(!s||!h)return;const m=++Ne.current;i?ge(!0):r||ue(!0),n("");try{const g=await Le.getAuditLogs(s,{category:j,q:W,limit:we,offset:E});if(m!==Ne.current)return;const v=Array.isArray(g==null?void 0:g.logs)?g.logs:[],x=typeof(g==null?void 0:g.total)=="number"?g.total:v.length;i?ie(te=>{const Ae=new Set(te.map($e=>Number($e.id))),ze=[...te,...v.filter($e=>!Ae.has(Number($e.id)))];return H(ze.length<x),ze}):r&&E===0?ie(te=>{const Ae=new Set(v.map(Ze=>Number(Ze.id))),ze=te.filter(Ze=>!Ae.has(Number(Ze.id))),$e=[...v,...ze];return H($e.length<x),$e}):(ie(v),H(!!((g==null?void 0:g.has_more)??v.length<x))),B(x),g!=null&&g.category_counts&&P(g.category_counts);const z=Number((g==null?void 0:g.latest_global_id)||0);z>0&&Ee(te=>Math.max(te,z))}catch(g){m===Ne.current&&n((g==null?void 0:g.message)||"Não foi possível carregar a trilha de auditoria.")}finally{m===Ne.current&&(i?ge(!1):r||ue(!1))}},[s,h,j,W]);d.useEffect(()=>{h&&ve({silent:!1,append:!1,offset:0})},[h,ve]),d.useEffect(()=>{if(!h||R!=="AUDIT")return;const r=setInterval(()=>{ve({silent:!0,append:!1,offset:0})},1e4);return()=>clearInterval(r)},[h,R,ve]),d.useEffect(()=>{if(!h||!u||!u.id)return;const r=Number(u.id);if(!r)return;if(Ee(v=>Math.max(v,r)),!be.current.has(r)){if(be.current.add(r),be.current.size>500){const x=be.current.values().next().value;be.current.delete(x)}R!=="AUDIT"&&I(x=>x.includes(r)?x:[...x,r]);const v=Ve(u.action_type).category;P(x=>{if(!x)return x;const z={...x,ALL:Number(x.ALL||0)+1};return v==="REMOTE"?(z.REMOTE=Number(x.REMOTE||0)+1,z.TASKS=Number(x.TASKS||0)+1):z[v]!==void 0&&(z[v]=Number(x[v]||0)+1),z})}const E=Ve(u.action_type);if(!(j==="ALL"||(j==="TASKS"?E.category==="TASKS"||E.category==="REMOTE":E.category===j)))return;const g=W.toLowerCase();if(g){const v=Ke(u,he),x=typeof u.details_json=="string"?u.details_json:JSON.stringify(u.details_json||{});if(![u.action_type,qe[u.action_type]||"",u.user_name,u.user_email,u.machine_hostname,v,u.ip_address,Xe(u.details_json,u.action_type),x].map(te=>_(String(te||"")).toLowerCase()).join(" ").includes(g))return}ie(v=>v.some(x=>Number(x.id)===r)?v:(B(x=>x+1),[u,...v]))},[h,u,R,j,W,he]);const Oe=d.useMemo(()=>{const r=Date.now(),i=a.map(m=>{const g=m.health_status==="OFFLINE",v=m.last_seen_at?Math.max(0,Math.floor((r-new Date(m.last_seen_at).getTime())/1e3)):0,x=Math.max(0,Math.floor(Number(m.idle_seconds||0))),z=g?v:x;return z<86400||k.some(Ae=>Number(Ae.machine_id)===Number(m.id)&&Ae.metric_name==="INACTIVITY_24H"&&Ae.status!=="RESOLVED")?null:{id:`live-inact-${m.id}`,machine_id:m.id,unit_id:m.unit_id,hostname:m.hostname,unit_name:m.unit_name||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"OPEN",message:g?`Estação sem comunicação há mais de 24h (${Math.floor(z/3600)}h).`:`Estação ligada sem interação há mais de 24h (${Math.floor(z/3600)}h).`,created_at:m.last_seen_at||new Date().toISOString()}}).filter(Boolean),E=($||[]).map(m=>({id:`net-${m.id}`,machine_id:null,network_device_id:m.device_id,unit_id:m.unit_id,hostname:`${m.device_name||"Ativo de Rede"} (${m.device_ip||"LAN"})`,unit_name:m.unit_name||"",severity:m.severity==="OFFLINE"?"CRITICAL":m.severity||"WARNING",metric_name:m.alert_type||"NETWORK_DEVICE",status:m.status||"OPEN",message:m.message,created_at:m.opened_at||new Date().toISOString(),external_ticket_id:m.external_ticket_id||null,is_network_device:!0}));return[...i,...E,...k]},[a,k,$]),Me=d.useMemo(()=>{let r=0,i=0,E=0,m=0;for(const g of Oe)g.status==="RESOLVED"?m+=1:(r+=1,g.severity==="CRITICAL"&&(i+=1),g.metric_name==="INACTIVITY_24H"&&(E+=1));return{open:r,critical:i,inactivity:E,resolved:m}},[Oe]),us=d.useMemo(()=>{const r=K.trim().toLowerCase();return Oe.filter(i=>{if(N!=="ALL"&&i.severity!==N||F==="OPEN"&&i.status==="RESOLVED"||F==="RESOLVED"&&i.status!=="RESOLVED")return!1;if(ne!=="ALL"){const E=a.find(g=>Number(g.id)===Number(i.machine_id)),m=i.unit_id||(E==null?void 0:E.unit_id);if(Number(m)!==Number(ne))return!1}return!(r&&![i.hostname,i.unit_name,i.message,i.metric_name,i.status].map(m=>_(String(m||"")).toLowerCase()).join(" ").includes(r))})},[Oe,N,F,ne,K,a]),fe=d.useMemo(()=>{const r=f.trim().toLowerCase();return J.filter(i=>{const E=Ve(i.action_type);if(j!=="ALL"){if(j==="TASKS"){if(E.category!=="TASKS"&&E.category!=="REMOTE")return!1}else if(E.category!==j)return!1}if(r){const m=Ke(i,he),g=typeof i.details_json=="string"?i.details_json:JSON.stringify(i.details_json||{});if(![i.action_type,qe[i.action_type]||"",i.user_name,i.user_email,i.machine_hostname,m,i.ip_address,Xe(i.details_json,i.action_type),g].map(x=>_(String(x||"")).toLowerCase()).join(" ").includes(r))return!1}return!0})},[J,j,f,he]);function Cs(){const r=["Data/Hora","Evento","Codigo","Operador","Email","Estacao","IP Estacao (LAN)","IP Origem (WAN)","Detalhes"],i=fe.map(x=>{const z=ls(x.details_json),te=Ke(x,he)||"";return[rs(x.created_at),qe[x.action_type]||x.action_type,x.action_type,_(x.user_name||(z==null?void 0:z.operator_name)||"Sistema / Agente"),x.user_email||"",x.machine_hostname||(z==null?void 0:z.hostname)||"",te,is(x.ip_address),Xe(x.details_json,x.action_type)]}),E=[r.map($s).join(";"),...i.map(x=>x.map($s).join(";"))],m=new Blob([`\uFEFF${E.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),g=window.URL.createObjectURL(m),v=document.createElement("a");v.href=g,v.download=`pulso-rmm-auditoria-${new Date().toISOString().slice(0,10)}.csv`,document.body.appendChild(v),v.click(),v.remove(),setTimeout(()=>window.URL.revokeObjectURL(g),4e3)}function Is(r){const i=a.find(E=>Number(E.id)===Number(r.machine_id));i&&(Y==null||Y(i))}return e.jsxs(jt,{children:[e.jsxs(Et,{children:[e.jsxs("div",{children:[e.jsx("h1",{children:"Monitoramento e auditoria"}),e.jsx("p",{children:"Acompanhamento de incidentes da frota e trilha auditável de ações remotas, acessos e segurança."})]}),e.jsxs("div",{style:{display:"inline-flex",gap:8,alignItems:"center"},children:[R==="AUDIT"&&h&&e.jsxs(ss,{type:"button",onClick:Cs,disabled:fe.length===0,title:"Exportar trilha de auditoria filtrada em CSV",children:[e.jsx(cs,{size:14}),e.jsxs("span",{children:["Exportar CSV (",fe.length,")"]})]}),e.jsxs(ss,{type:"button",onClick:()=>{Z==null||Z(),h&&ve()},children:[e.jsx(hs,{size:14}),e.jsx("span",{children:"Atualizar"})]})]})]}),e.jsxs(St,{children:[e.jsxs(He,{type:"button","data-monitoring-tab":"ALERTS",$active:R==="ALERTS",onClick:()=>X("ALERTS"),children:[e.jsx("span",{children:"Alertas da frota"}),G>0&&e.jsx("span",{className:"t-badge","data-alerts-unseen-badge":"true",children:G})]}),e.jsxs(He,{type:"button","data-monitoring-tab":"ENERGY",$active:R==="ENERGY",onClick:()=>X("ENERGY"),children:[e.jsx(Qe,{size:13}),e.jsx("span",{children:"Consumo de Energia"})]}),e.jsxs(He,{type:"button","data-monitoring-tab":"REPORTS",$active:R==="REPORTS",onClick:()=>X("REPORTS"),children:[e.jsx(ks,{size:13}),e.jsx("span",{children:"Relatórios"})]}),h&&e.jsxs(He,{type:"button","data-monitoring-tab":"AUDIT",$active:R==="AUDIT",onClick:()=>X("AUDIT"),children:[e.jsx("span",{children:"Trilha de auditoria"}),ms>0&&e.jsx("span",{className:"t-badge","data-audit-unseen-badge":"true",children:ms})]})]}),R==="REPORTS"?e.jsx(ft,{token:s,units:o}):R==="ENERGY"?e.jsx(tt,{token:s,units:o,currentUser:l,energySyncNonce:b,onOpenMachineInMap:r=>{const i=a.find(E=>Number(E.id)===Number(r));i&&Y&&Y(i)},onOpenEnergySettings:Q,onOpenPowerSchedules:q}):R==="ALERTS"?e.jsxs(e.Fragment,{children:[e.jsxs(Nt,{children:[e.jsxs(Ye,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Alertas ativos"]}),e.jsx("span",{className:"k-val",children:Me.open})]}),e.jsxs(Ye,{$color:"#C81E1E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Críticos abertos"]}),e.jsx("span",{className:"k-val",children:Me.critical})]}),e.jsxs(Ye,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Inatividade >24h"]}),e.jsx("span",{className:"k-val",children:Me.inactivity})]}),e.jsxs(Ye,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Resolvidos"]}),e.jsx("span",{className:"k-val",children:Me.resolved})]})]}),e.jsxs(Ss,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(os,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alertas",placeholder:"Buscar estação, unidade, métrica ou mensagem...",value:K,onChange:r=>ee(r.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por severidade",value:N,onChange:r=>oe(r.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas severidades"}),e.jsx("option",{value:"CRITICAL",children:"Crítico"}),e.jsx("option",{value:"WARNING",children:"Atenção"})]}),e.jsxs("select",{"aria-label":"Filtrar por situação",value:F,onChange:r=>p(r.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas situações"}),e.jsx("option",{value:"OPEN",children:"Abertos"}),e.jsx("option",{value:"RESOLVED",children:"Resolvidos"})]}),e.jsxs("select",{"aria-label":"Filtrar alertas por unidade",value:ne,onChange:r=>me(r.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),o.map(r=>e.jsx("option",{value:String(r.id),children:_(r.name)},r.id))]})]}),e.jsx(Ns,{children:e.jsx(ys,{children:us.length===0?e.jsx(as,{children:"Nenhum alerta encontrado para os filtros selecionados."}):e.jsxs(vs,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Severidade"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Ocorrência"}),e.jsx("th",{children:"Situação"}),e.jsx("th",{children:"Registro"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:us.map(r=>{const i=r.severity==="CRITICAL",E=r.status==="RESOLVED";return e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx(ts,{$bg:i?"rgba(200,30,30,0.10)":"rgba(180,83,9,0.11)",$color:i?"#C81E1E":"#B45309",children:i?"Crítico":"Atenção"})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:_(r.hostname||`PC #${r.machine_id}`)}),e.jsx("div",{className:"sub",children:_(r.unit_name||"—")})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:500},children:_(r.message)}),e.jsxs("div",{className:"sub mono",children:[r.metric_name||"TELEMETRY",r.external_ticket_id?` · Chamado #${r.external_ticket_id}`:""]})]}),e.jsx("td",{children:e.jsx(ts,{$bg:E?"rgba(45,106,79,0.10)":"rgba(180,83,9,0.11)",$color:E?"#2D6A4F":"#B45309",children:E?"Resolvido":r.metric_name==="INACTIVITY_24H"?"Inativo >24h":r.status||"Aberto"})}),e.jsx("td",{className:"mono",children:rs(r.triggered_at||r.created_at)}),e.jsx("td",{children:r.machine_id?e.jsxs(As,{type:"button",onClick:()=>Is(r),title:"Abrir estação afetada no mapa",children:[e.jsx(ws,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}):"—"})]},r.id||r.incident_key)})})]})})})]}):e.jsxs(e.Fragment,{children:[e.jsxs(Ss,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(os,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar na trilha de auditoria",placeholder:"Buscar evento, operador, estação, IP (LAN/WAN) ou detalhes...",value:f,onChange:r=>V(r.target.value)})]}),e.jsx(yt,{role:"tablist","aria-label":"Filtrar categoria de auditoria",children:[{key:"ALL",label:"Todos"},{key:"REMOTE",label:"Acesso remoto"},{key:"TASKS",label:"Tarefas remotas"},{key:"SECURITY",label:"Segurança"},{key:"USERS",label:"Usuários"},{key:"INFRA",label:"Infraestrutura"}].map(r=>{const i=M?Number(M[r.key]||0):null;return e.jsxs(vt,{type:"button","data-audit-category":r.key,$active:j===r.key,onClick:()=>D(r.key),children:[e.jsx("span",{children:r.label}),i!==null&&e.jsxs($t,{children:[" (",i,")"]})]},r.key)})})]}),_e&&e.jsx("div",{style:{padding:"10px 14px",borderRadius:8,background:"#FEF2F2",border:"1px solid #FECACA",color:"#991B1B",fontSize:"0.8rem",fontWeight:600},children:_e}),e.jsxs(Ns,{children:[e.jsx(ys,{children:Se?e.jsx(as,{children:"Carregando trilha de auditoria..."}):fe.length===0?e.jsx(as,{children:"Nenhum evento de auditoria corresponde ao filtro."}):e.jsxs(vs,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Evento"}),e.jsx("th",{children:"Operador"}),e.jsx("th",{children:"Estação / IP (LAN)"}),e.jsx("th",{title:"IP público da internet (NAT) visto pelo servidor VPS na nuvem",children:"Origem (WAN)"}),e.jsx("th",{children:"Detalhes"})]})}),e.jsx("tbody",{children:fe.map(r=>{const i=Ve(r.action_type),E=qe[r.action_type],m=ls(r.details_json),g=Ke(r,he),v=is(r.ip_address),x=Rt(v),z=r.machine_hostname||(m==null?void 0:m.hostname)||"—";return e.jsxs("tr",{"data-audit-row-id":r.id,children:[e.jsx("td",{className:"mono",children:rs(r.created_at)}),e.jsxs("td",{children:[e.jsx(ts,{$bg:i.bg,$color:i.color,children:e.jsx("span",{children:E||r.action_type})}),E&&e.jsx("div",{className:"sub mono",style:{fontSize:"0.66rem"},children:r.action_type})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:_(r.user_name||(m==null?void 0:m.operator_name)||"Sistema / Agente")}),r.user_email&&e.jsx("div",{className:"sub",children:r.user_email})]}),e.jsxs("td",{children:[e.jsx("div",{className:"mono",style:{fontWeight:600},children:z}),g&&e.jsxs(wt,{"data-audit-lan-ip":g,title:"IP local (LAN) da estação monitorada",children:["LAN ",g]})]}),e.jsxs("td",{title:"IP público de saída da internet (NAT) visto pelo servidor VPS na nuvem",children:[e.jsx("div",{className:"mono","data-audit-wan-ip":v,children:v}),x&&e.jsx(Tt,{children:x})]}),e.jsxs("td",{style:{maxWidth:"360px",fontSize:"0.74rem",color:"#5B655F"},children:[e.jsx("div",{children:_(Xe(r.details_json,r.action_type))}),h&&(r.action_type==="REMOTE_SESSION_STARTED"||r.action_type==="REMOTE_SESSION_ENDED")&&r.has_recording&&r.recording_session_uuid&&e.jsx("div",{style:{marginTop:6},children:e.jsxs(As,{type:"button","data-audit-watch-recording":r.recording_session_uuid,onClick:()=>S(r.recording_session_uuid),title:r.recording_media_format==="MP4"?"Assistir vídeo MP4 H.264 criptografado AES-256-GCM":`Assistir gravação criptografada AES-256-GCM (${r.recording_frame_count||0} quadros)`,children:[e.jsx(Fs,{size:11}),e.jsx("span",{children:r.recording_media_format==="MP4"?"Assistir vídeo (MP4)":`Assistir gravação (${r.recording_frame_count||0}q)`})]})}),h&&r.action_type==="REMOTE_SESSION_ENDED"&&r.recording_status==="EXPIRED_PURGED"&&e.jsx("div",{className:"sub",style:{fontSize:"0.66rem",color:"#64748B"},children:"Gravação expurgada (selo SHA-256 preservado)"})]})]},r.id)})})]})}),!Se&&(fe.length>0||O>0)&&e.jsxs(At,{"data-audit-footer":"true",children:[e.jsxs("div",{className:"footer-meta",children:[e.jsxs("span",{children:["Exibindo ",e.jsx("span",{className:"cat-count",children:fe.length})," de"," ",e.jsx("span",{className:"cat-count",children:Math.max(O,fe.length)})," ","registro(s)"]}),e.jsx("span",{children:"·"}),e.jsx("span",{children:"Histórico completo consultado no servidor"})]}),T&&e.jsx(ss,{type:"button","data-audit-load-more":"true",disabled:xe,onClick:()=>ve({silent:!1,append:!0,offset:J.length}),children:e.jsx("span",{children:xe?"Carregando...":`Carregar mais (+${Math.min(we,Math.max(1,O-J.length))})`})})]})]})]}),h&&ce&&e.jsx(Ws,{token:s,sessionUuid:ce,onClose:()=>{S(null),ve({silent:!0,append:!1,offset:0})}})]})}export{Lt as MonitoringAuditView};
