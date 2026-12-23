import{r as d,A as Ae,j as e,ad as as,n as Pt,B as pt,f as g,a1 as Dt,J as Xs,I as Qs,G as rs,l as Js,m as Zs,C as Qt,O as Tt,h as m,ae as Ts,a0 as Jt,af as ea,H as ta,Y as Ds,ab as Zt,ag as es,a5 as os,Q as Ce,R as sa,a2 as aa,a3 as ra,ah as oa}from"./index-CXtGj_o6.js";import{R as ia}from"./RemoteRecordingPlayerModal-C4MT_FTk.js";const na=m.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,la=m.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,da=m.div`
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
`,ca=m.div`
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
`,Es=m.div`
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
`,yt=m.button`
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
`,ys=m.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,ve=m.div`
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
`,St=m.div`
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
`,ha=m.div`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 16px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,at=m.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
  display: flex;
  flex-direction: column;
`,Nt=m.div`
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
`,Kt=m.div`
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,pa=m.div`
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
`,Ss=m.div`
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
`,Ns=m.div`
  overflow-x: auto;
`,vs=m.table`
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
`,rt=m.span`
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
`,ma=m.div`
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
`,ua={DESKTOP:"Desktop",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",LAPTOP:"Notebook",SERVER:"Servidor",PRINTER:"Impressora",SWITCH:"Switch",ROUTER:"Roteador",ACCESS_POINT:"Wi-Fi AP",UPS:"Nobreak",OTHER:"Rede"},xa={SENSOR_BATTERY:"Sensor bateria",CALIBRATED:"Calibrado",HARDWARE_MODEL:"Modelo hardware",OFFLINE:"Desligado"},ga={BALANCED:"Equilibrado",HIGH_PERFORMANCE:"Alto Desempenho",POWER_SAVER:"Economia",ULTIMATE:"Desempenho Máx.",UNKNOWN:"—"};function W(t,i=2){return Number(t||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:i,maximumFractionDigits:i})}function U(t,i=1){return Number(t||0).toLocaleString("pt-BR",{minimumFractionDigits:i,maximumFractionDigits:i})}function be(t){const i=Number(t||0);return i>=1e3?`${U(i/1e3,2)} kW`:`${U(i,0)} W`}function fa(t){let i=String(t??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(i)&&(i=`'${i}`),`"${i.replace(/"/g,'""')}"`}function ba(t){return t.asset_type==="MACHINE"?e.jsx(Ts,{size:14}):t.device_type==="PRINTER"?e.jsx(Jt,{size:14}):t.device_type==="SWITCH"?e.jsx(ea,{size:14}):t.device_type==="ROUTER"||t.device_type==="ACCESS_POINT"?e.jsx(ta,{size:14}):t.device_type==="UPS"?e.jsx(Pt,{size:14}):e.jsx(as,{size:14})}function _a({token:t,units:i=[],currentUser:r,energySyncNonce:R=0,onOpenMachineInMap:D,onOpenEnergySettings:p,onOpenPowerSchedules:f}){var we,l,E,oe,le,Xe,Qe;const[b,ee]=d.useState("REAL"),[C,de]=d.useState(30),[te,G]=d.useState("ALL"),[$e,N]=d.useState("ALL"),[xe,j]=d.useState(""),[ce,O]=d.useState("COST"),[A,ae]=d.useState(null),[J,x]=d.useState(!0),[ie,Y]=d.useState(""),se=(r==null?void 0:r.role)==="ADMIN_N2",re=(r==null?void 0:r.role)==="DEMO",he=d.useCallback(async()=>{if(t){Y("");try{const a=await Ae.getEnergyOverview(t,{days:C,unitId:te!=="ALL"?Number(te):null,assetScope:$e});ae(a)}catch(a){Y(a.message||"Falha ao carregar telemetria de energia.")}finally{x(!1)}}},[t,C,te,$e]);d.useEffect(()=>{he()},[he,R]);const k=(A==null?void 0:A.real_consumption)||{},$=(A==null?void 0:A.installed_capacity)||{},F=(A==null?void 0:A.settings)||{},H=(A==null?void 0:A.by_unit)||[],X=(A==null?void 0:A.time_series)||[],He=d.useMemo(()=>{var L,v;if(te!=="ALL"){const y=H.find(pe=>Number(pe.unit_id)===Number(te));if(y!=null&&y.is_24h)return"regime 24h";if(((L=y==null?void 0:y.schedule)==null?void 0:L.work_start_hour)!==void 0&&((v=y==null?void 0:y.schedule)==null?void 0:v.work_end_hour)!==void 0)return`${y.schedule.work_start_hour}h–${y.schedule.work_end_hour}h`}const a=F.work_start_hour??7,w=F.work_end_hour??17;return`${a}h–${w}h padrão`},[te,H,F.work_start_hour,F.work_end_hour]),B=d.useMemo(()=>{const a=[...H];return b==="INSTALLED"?a.sort((w,L)=>L.installed_month_brl-w.installed_month_brl||L.installed_watts-w.installed_watts):a.sort((w,L)=>L.period_cost_brl-w.period_cost_brl||L.live_watts-w.live_watts)},[H,b]),ge=d.useMemo(()=>{const a=[...(A==null?void 0:A.top_consumers)||[]],w=xe.trim().toLowerCase(),L=w?a.filter(v=>[v.name,v.subtitle,v.unit_name,v.sector_name,v.cpu_model,v.inferred_chassis].map(y=>String(y||"").toLowerCase()).join(" ").includes(w)):a;return b==="INSTALLED"?L.sort((v,y)=>ce==="WATTS"?y.installed_watts-v.installed_watts:y.installed_month_brl-v.installed_month_brl||y.installed_watts-v.installed_watts):L.sort((v,y)=>ce==="WATTS"?y.live_watts-v.live_watts||y.period_cost_brl-v.period_cost_brl:y.period_cost_brl-v.period_cost_brl||y.live_watts-v.live_watts)},[A,xe,ce,b]),ne=()=>{if(!A)return;const a=b==="INSTALLED"?["Unidade","Bairro","Regime","PCs","Ativos Rede","Potencia Instalada (W)","kWh/Hora","R$/Hora","kWh/Dia","R$/Dia","kWh/Mes","R$/Mes"]:["Unidade","Bairro","Regime","Online/Total PCs","Potencia Agora (W)",`Consumo ${C}d (kWh)`,`Custo ${C}d (R$)`,"Fora Expediente (kWh)","Fora Expediente (R$)"],w=B.map(S=>{var Je,V,Oe,M;return b==="INSTALLED"?[g(S.unit_name),g(S.neighborhood),S.is_24h?"24h":`${(Je=S.schedule)==null?void 0:Je.work_start_hour}h-${(V=S.schedule)==null?void 0:V.work_end_hour}h`,S.total_machines,S.total_network_devices,S.installed_watts,S.installed_hour_kwh,S.installed_hour_brl,S.installed_day_kwh,S.installed_day_brl,S.installed_month_kwh,S.installed_month_brl]:[g(S.unit_name),g(S.neighborhood),S.is_24h?"24h":`${(Oe=S.schedule)==null?void 0:Oe.work_start_hour}h-${(M=S.schedule)==null?void 0:M.work_end_hour}h`,`${S.online_machines}/${S.total_machines}`,S.live_watts,S.period_kwh,S.period_cost_brl,S.after_hours_kwh,S.after_hours_cost_brl]}),L="\uFEFF"+[a,...w].map(S=>S.map(fa).join(";")).join(`\r
`),v=new Blob([L],{type:"text/csv;charset=utf-8;"}),y=URL.createObjectURL(v),pe=document.createElement("a");pe.href=y,pe.download=`pulso-energia-${b.toLowerCase()}-${C}d.csv`,pe.click(),URL.revokeObjectURL(y)},Ie=Math.max(.01,...X.map(a=>Number(a.total_kwh||0))),Pe=Math.max(.01,...B.map(a=>b==="INSTALLED"?Number(a.installed_month_brl||0):Number(a.period_cost_brl||0)||Number(a.live_watts||0)));return e.jsxs(na,{"data-energy-view":"true",children:[e.jsxs(la,{children:[e.jsxs(da,{role:"tablist","aria-label":"Modo de cálculo de energia",children:[e.jsxs("button",{type:"button","data-energy-mode":"REAL",className:b==="REAL"?"active":"",onClick:()=>ee("REAL"),title:"Soma kWh real apenas enquanto cada equipamento permanece ligado (ONLINE)",children:[e.jsx(as,{size:14})," Consumo real (ligados)"]}),e.jsxs("button",{type:"button","data-energy-mode":"INSTALLED",className:b==="INSTALLED"?"active":"",onClick:()=>ee("INSTALLED"),title:"Estima orçamento de energia considerando toda a frota cadastrada (mesmo desligados)",children:[e.jsx(Pt,{size:14})," Projeção por frota (hora / dia / mês)"]})]}),e.jsxs(ca,{children:[b==="REAL"&&e.jsx(Es,{children:[{d:1,label:"24h"},{d:7,label:"7 dias"},{d:30,label:"30 dias"}].map(a=>e.jsx("button",{type:"button",className:C===a.d?"active":"",onClick:()=>de(a.d),children:a.label},a.d))}),e.jsxs("select",{"aria-label":"Filtrar consumo por unidade",value:te,onChange:a=>G(a.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",i.length,")"]}),pt(i,a=>a.name).map(a=>e.jsx("option",{value:String(a.id),children:g(a.name)},a.id))]}),e.jsxs("select",{"aria-label":"Filtrar tipo de equipamento","data-energy-scope-select":"true",value:$e,onChange:a=>N(a.target.value),children:[e.jsx("option",{value:"ALL",children:"PCs + Ativos de Rede"}),e.jsx("option",{value:"MACHINES",children:"Somente PCs (com agente)"}),e.jsx("option",{value:"NETWORK",children:"Somente Impressoras e Rede"})]}),!re&&e.jsxs(yt,{type:"button",onClick:ne,disabled:!A,children:[e.jsx(Dt,{size:13})," CSV"]}),se&&p&&e.jsxs(yt,{type:"button",onClick:p,"data-energy-open-settings":"true",children:[e.jsx(Xs,{size:13})," Tarifa (",W(F.effective_tariff_brl||1.125,3),"/kWh)"]}),se&&f&&e.jsxs(yt,{type:"button",onClick:f,"data-energy-open-shutdown":"true",children:[e.jsx(Qs,{size:13})," Desligamento auto"]}),e.jsx(yt,{type:"button",onClick:he,title:"Atualizar dados de energia",children:e.jsx(rs,{size:13})})]})]}),ie&&e.jsx(St,{$tone:"warn",children:e.jsx("span",{children:ie})}),J&&!A?e.jsx(at,{children:e.jsx(Kt,{children:e.jsx("span",{style:{fontSize:"0.82rem",color:"#64748B"},children:"Calculando telemetria energética das unidades..."})})}):e.jsxs(e.Fragment,{children:[b==="REAL"?e.jsxs(ys,{"data-energy-kpis":"REAL",children:[e.jsxs(ve,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Potência agora"]}),e.jsx("span",{className:"k-val",children:be(k.live_watts)}),e.jsxs("span",{className:"k-sub",children:[k.online_assets_count||0," ativo(s) ligado(s) · PCs ",be(k.live_machines_watts)," · Rede ",be(k.live_network_watts)]})]}),e.jsxs(ve,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Consumo real (",C===1?"24h":`${C}d`,")"]}),e.jsxs("span",{className:"k-val",children:[U(k.period_kwh,2)," kWh"]}),e.jsxs("span",{className:"k-sub",children:["Projeção mensal: ~",U(k.projected_month_kwh,1)," kWh/mês"]})]}),e.jsxs(ve,{$dot:"#1F7A54",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo estimado (",C===1?"24h":`${C}d`,")"]}),e.jsx("span",{className:"k-val",children:W(k.period_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[F.city_name||"Ipojuca - PE"," · ",W(F.effective_tariff_brl||1.125,3),"/kWh"]})]}),e.jsxs(ve,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Fora do expediente"]}),e.jsx("span",{className:"k-val",children:W(k.after_hours_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[U(k.after_hours_kwh,2)," kWh (",U(k.after_hours_pct,1),"% do consumo)"]})]}),e.jsxs(ve,{$dot:"#475569",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," CO₂ & Eficiência"]}),e.jsxs("span",{className:"k-val",children:[U(k.co2_kg,2)," kg"]}),e.jsx("span",{className:"k-sub",children:k.high_performance_count>0?`${k.high_performance_count} PC(s) em Alto Desempenho`:"Planos de energia monitorados"})]})]}):e.jsxs(ys,{"data-energy-kpis":"INSTALLED",children:[e.jsxs(ve,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Potência da frota"]}),e.jsx("span",{className:"k-val",children:be($.total_installed_watts)}),e.jsxs("span",{className:"k-sub",children:[$.total_assets||0," equipamento(s) (",$.machines_count||0," PCs · ",$.network_devices_count||0," rede)"]})]}),e.jsxs(ve,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por hora"]}),e.jsx("span",{className:"k-val",children:W((we=$.per_hour)==null?void 0:we.cost_brl,3)}),e.jsxs("span",{className:"k-sub",children:[U((l=$.per_hour)==null?void 0:l.kwh,3)," kWh/hora (todos em operação)"]})]}),e.jsxs(ve,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por dia"]}),e.jsx("span",{className:"k-val",children:W((E=$.per_day)==null?void 0:E.cost_brl)}),e.jsxs("span",{className:"k-sub",children:[U((oe=$.per_day)==null?void 0:oe.kwh,2)," kWh/dia (conforme expediente de cada unidade)"]})]}),e.jsxs(ve,{$dot:"#0F766E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por mês"]}),e.jsx("span",{className:"k-val",children:W((le=$.per_month)==null?void 0:le.cost_brl)}),e.jsxs("span",{className:"k-sub",children:[U((Xe=$.per_month)==null?void 0:Xe.kwh,1)," kWh/mês · ",F.utility_provider||"Neoenergia PE"]})]}),e.jsxs(ve,{$dot:"#475569",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Pegada mensal estimada"]}),e.jsxs("span",{className:"k-val",children:[U((Qe=$.per_month)==null?void 0:Qe.co2_kg,1)," kg"]}),e.jsx("span",{className:"k-sub",children:"CO₂ eq./mês (matriz elétrica Brasil · SIN)"})]})]}),b==="REAL"?k.after_hours_cost_brl>0?e.jsxs(St,{$tone:"warn",children:[e.jsxs("span",{children:[e.jsx(Js,{size:14,style:{verticalAlign:"middle",marginRight:6}}),e.jsx("strong",{children:"Oportunidade de economia:"})," desligando estações ociosas fora do expediente (",He,"), a rede pode economizar aproximadamente"," ",e.jsxs("strong",{children:[W(k.estimated_monthly_savings_brl),"/mês"]})," (",U(k.after_hours_kwh*(C===30?1:30/C),1)," kWh/mês)."]}),e.jsx("span",{style:{fontSize:"0.71rem",opacity:.9},children:"Unidades 24h e switches/roteadores não entram como desperdício."})]}):e.jsx(St,{$tone:"ok",children:e.jsxs("span",{children:[e.jsx(Zs,{size:14,style:{verticalAlign:"middle",marginRight:6}}),e.jsx("strong",{children:"Medição real ativa (amostragem minuto a minuto):"})," soma kWh apenas enquanto cada equipamento permanece ligado (`ONLINE`). Quer simular o orçamento total mesmo com equipamentos desligados? Alterne para"," ",e.jsx("strong",{children:"Projeção por frota (hora / dia / mês)"})," acima."]})}):e.jsx(St,{$tone:"ok",children:e.jsxs("span",{children:[e.jsx("strong",{children:"Modo Projeção por Frota Cadastrada:"})," calcula o consumo por ",e.jsx("strong",{children:"hora, dia e mês"})," considerando todos os equipamentos cadastrados em cada unidade — ",e.jsx("strong",{children:"mesmo que estejam desligados agora"})," (PCs/impressoras pelo expediente da unidade; switches, roteadores e APs em regime 24h)."]})}),e.jsxs(ha,{children:[e.jsxs(at,{children:[e.jsx(Nt,{children:e.jsxs("div",{children:[e.jsx("h3",{children:b==="REAL"?`Curva de consumo real (${C===1?"últimas 24h":`últimos ${C} dias`})`:"Custo mensal projetado por unidade (R$/mês)"}),e.jsx("span",{className:"sub",children:b==="REAL"?"Separação automática entre expediente e consumo fora do horário":"Baseado na quantidade e perfil de hardware cadastrado em cada unidade"})]})}),e.jsx(Kt,{children:b==="REAL"?X.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B",padding:"18px 0"},children:"Aguardando as primeiras amostras horárias das máquinas online. O acumulador registra o consumo a cada 60 segundos automaticamente."}):e.jsxs(pa,{children:[e.jsx("div",{className:"bars",children:X.slice(-24).map(a=>{const w=Math.max(4,Math.round(a.total_kwh/Ie*100)),L=a.total_kwh>0?a.after_hours_kwh/a.total_kwh*w:0,v=Math.max(0,w-L);return e.jsxs("div",{className:"col",title:`${a.label}: ${U(a.total_kwh,3)} kWh (${W(a.cost_brl)}) · Expediente: ${U(a.work_kwh,3)} kWh · Fora: ${U(a.after_hours_kwh,3)} kWh`,children:[L>.5&&e.jsx("div",{className:"seg-after",style:{height:`${L}%`}}),v>.5&&e.jsx("div",{className:"seg-work",style:{height:`${v}%`}})]},a.key)})}),e.jsx("div",{className:"labels",children:X.slice(-24).map((a,w,L)=>e.jsx("span",{className:"lbl",children:L.length<=12||w%2===0?a.label:""},a.key))}),e.jsxs("div",{className:"legend",children:[e.jsxs("span",{children:[e.jsx("span",{className:"dot",style:{background:"#2D6A4F"}}),"Horário de expediente"]}),e.jsxs("span",{children:[e.jsx("span",{className:"dot",style:{background:"#D97706"}}),"Fora do expediente"]})]})]}):B.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma unidade cadastrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:B.slice(0,8).map(a=>{const w=Math.max(4,Math.round(a.installed_month_brl/Pe*100));return e.jsxs(Ss,{children:[e.jsxs("div",{className:"top",children:[e.jsxs("span",{className:"u-name",children:[g(a.unit_name),a.is_24h?" (24h)":""]}),e.jsxs("span",{className:"u-val",children:[W(a.installed_month_brl),"/mês"]})]}),e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill-work",style:{width:`${w}%`}})}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[a.total_machines," PC(s) · ",a.total_network_devices," rede · ",be(a.installed_watts)]}),e.jsxs("span",{children:[W(a.installed_hour_brl,3),"/h · ",W(a.installed_day_brl),"/dia"]})]})]},a.unit_id)})})})]}),e.jsxs(at,{children:[e.jsx(Nt,{children:e.jsxs("div",{children:[e.jsx("h3",{children:b==="REAL"?"Unidades que mais consomem (real)":"Distribuição por unidade (hora / dia / mês)"}),e.jsxs("span",{className:"sub",children:["Tarifa base: ",W(F.effective_tariff_brl||1.125,3),"/kWh (",F.city_name||"Ipojuca - PE",")"]})]})}),e.jsx(Kt,{children:B.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma unidade encontrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:B.slice(0,7).map(a=>{const w=b==="INSTALLED"?a.installed_month_brl:a.period_cost_brl>0?a.period_cost_brl:a.live_watts,L=Math.max(3,Math.round(w/Pe*100)),v=b==="REAL"&&a.period_kwh>0?a.after_hours_kwh/a.period_kwh:0,y=Math.max(0,L*(1-v)),pe=Math.max(0,L*v),S=b==="INSTALLED"?a.top_installed_consumer:a.top_consumer;return e.jsxs(Ss,{children:[e.jsxs("div",{className:"top",children:[e.jsxs("span",{className:"u-name",children:[g(a.unit_name),a.is_24h&&e.jsx(rt,{$bg:"rgba(29,78,216,0.1)",$fg:"#1D4ED8",style:{marginLeft:6},children:"24h"})]}),e.jsx("span",{className:"u-val",children:b==="INSTALLED"?`${U(a.installed_month_kwh,1)} kWh/mês`:a.period_cost_brl>0?`${W(a.period_cost_brl)} (${U(a.period_kwh,2)} kWh)`:`${be(a.live_watts)} agora`})]}),e.jsxs("div",{className:"track",children:[e.jsx("div",{className:"fill-work",style:{width:`${y}%`}}),pe>.5&&e.jsx("div",{className:"fill-after",style:{width:`${pe}%`}})]}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[g(a.neighborhood)," ·"," ",b==="INSTALLED"?`${a.total_machines} PC(s) + ${a.total_network_devices} rede`:`${a.online_machines}/${a.total_machines} PCs ligados · ${be(a.live_watts)}`]}),e.jsx("span",{children:S?`Maior: ${S.name}`:"Sem equipamentos"})]})]},a.unit_id)})})})]})]}),e.jsxs(at,{"data-energy-units-table":"true",children:[e.jsx(Nt,{children:e.jsxs("div",{children:[e.jsx("h3",{children:"Detalhamento energético por unidade"}),e.jsx("span",{className:"sub",children:b==="INSTALLED"?"Projeção de custo por hora, dia e mês com todos os equipamentos cadastrados na unidade":`Medição real acumulada nos últimos ${C===1?"24h":`${C} dias`} + potência atual ligada`})]})}),e.jsx(Ns,{children:e.jsxs(vs,{children:[e.jsx("thead",{children:b==="INSTALLED"?e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade / Bairro"}),e.jsx("th",{children:"Frota cadastrada"}),e.jsx("th",{children:"Regime"}),e.jsx("th",{className:"num",children:"Potência instalada"}),e.jsx("th",{className:"num",children:"Por hora"}),e.jsx("th",{className:"num",children:"Por dia"}),e.jsx("th",{className:"num",children:"Por mês"}),e.jsx("th",{children:"Maior consumidor"})]}):e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade / Bairro"}),e.jsx("th",{children:"Ligados agora"}),e.jsx("th",{className:"num",children:"Potência agora"}),e.jsxs("th",{className:"num",children:["Consumo (",C===1?"24h":`${C}d`,")"]}),e.jsxs("th",{className:"num",children:["Custo (",C===1?"24h":`${C}d`,")"]}),e.jsx("th",{className:"num",children:"Fora expediente"}),e.jsx("th",{children:"Maior consumidor"})]})}),e.jsx("tbody",{children:B.map(a=>{var L,v,y;const w=b==="INSTALLED"?a.top_installed_consumer:a.top_consumer;return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:g(a.unit_name)}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:g(a.neighborhood)})]}),b==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsxs("td",{children:[e.jsx("strong",{children:a.total_machines})," PC(s) · ",e.jsx("strong",{children:a.total_network_devices})," rede"]}),e.jsx("td",{children:e.jsx(rt,{$bg:a.is_24h?"rgba(29,78,216,0.1)":"rgba(45,106,79,0.1)",$fg:a.is_24h?"#1D4ED8":"#166534",children:a.is_24h?"24h · 30d/mês":`${(L=a.schedule)==null?void 0:L.work_start_hour}h–${(v=a.schedule)==null?void 0:v.work_end_hour}h (${(y=a.schedule)==null?void 0:y.days_per_month}d/mês)`})}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:be(a.installed_watts)})}),e.jsxs("td",{className:"num",children:[e.jsx("div",{children:W(a.installed_hour_brl,3)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[U(a.installed_hour_kwh,3)," kWh"]})]}),e.jsxs("td",{className:"num",children:[e.jsx("div",{children:W(a.installed_day_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[U(a.installed_day_kwh,2)," kWh"]})]}),e.jsxs("td",{className:"num",children:[e.jsx("strong",{style:{color:"#166534"},children:W(a.installed_month_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[U(a.installed_month_kwh,1)," kWh"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("td",{children:[e.jsx("strong",{children:a.online_machines}),"/",a.total_machines," PCs ·"," ",e.jsx("strong",{children:a.online_network_devices}),"/",a.total_network_devices," rede"]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:be(a.live_watts)})}),e.jsxs("td",{className:"num",children:[U(a.period_kwh,2)," kWh"]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:W(a.period_cost_brl)})}),e.jsxs("td",{className:"num",children:[e.jsx("span",{style:{color:a.after_hours_cost_brl>0?"#B45309":"#64748B",fontWeight:600},children:W(a.after_hours_cost_brl)}),a.after_hours_pct>0&&e.jsxs("div",{style:{fontSize:"0.67rem",color:"#B45309"},children:[U(a.after_hours_pct,1),"%"]})]})]}),e.jsx("td",{children:w?e.jsxs("span",{style:{fontSize:"0.74rem",fontWeight:600},children:[w.name," ",e.jsxs("span",{style:{fontFamily:"monospace",color:"#64748B",fontWeight:500},children:["(",be(b==="INSTALLED"?w.installed_watts:w.live_watts),")"]})]}):e.jsx("span",{style:{color:"#94A3B8"},children:"—"})})]},a.unit_id)})})]})})]}),e.jsxs(at,{"data-energy-consumers-table":"true",children:[e.jsxs(Nt,{children:[e.jsxs("div",{children:[e.jsxs("h3",{children:["Equipamentos que mais consomem energia (",ge.length,")"]}),e.jsx("span",{className:"sub",children:"Identifique quais computadores, impressoras ou switches mais puxam potência e pesam na fatura"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[e.jsxs(ma,{children:[e.jsx("span",{className:"ico",children:e.jsx(Qt,{size:13})}),e.jsx("input",{type:"text",placeholder:"Buscar máquina, CPU, unidade ou ativo...",value:xe,onChange:a=>j(a.target.value)})]}),e.jsxs(Es,{children:[e.jsx("button",{type:"button",className:ce==="COST"?"active":"",onClick:()=>O("COST"),children:"Maior custo"}),e.jsx("button",{type:"button",className:ce==="WATTS"?"active":"",onClick:()=>O("WATTS"),children:"Maior potência (W)"})]})]})]}),e.jsx(Ns,{children:ge.length===0?e.jsx("div",{style:{padding:28,textAlign:"center",fontSize:"0.8rem",color:"#64748B"},children:"Nenhum equipamento encontrado para os filtros aplicados."}):e.jsxs(vs,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Equipamento / Hardware"}),e.jsx("th",{children:"Unidade & Setor"}),e.jsx("th",{children:"Perfil & Origem"}),e.jsx("th",{className:"num",children:b==="INSTALLED"?"Potência típica":"Potência agora"}),b==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsx("th",{className:"num",children:"Por hora"}),e.jsx("th",{className:"num",children:"Por dia"}),e.jsx("th",{className:"num",children:"Por mês"})]}):e.jsxs(e.Fragment,{children:[e.jsxs("th",{className:"num",children:["Consumo (",C===1?"24h":`${C}d`,")"]}),e.jsxs("th",{className:"num",children:["Custo (",C===1?"24h":`${C}d`,")"]}),e.jsx("th",{className:"num",children:"Fora expediente"})]})]})}),e.jsx("tbody",{children:ge.slice(0,40).map(a=>{const w=a.asset_type==="MACHINE"&&D,L=a.power_plan==="HIGH_PERFORMANCE"||a.power_plan==="ULTIMATE";return e.jsxs("tr",{className:w?"clickable":"",onClick:()=>{w&&D(a.asset_id)},children:[e.jsx("td",{children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:9},children:[e.jsx("span",{style:{width:28,height:28,borderRadius:7,background:a.is_online?"rgba(45,106,79,0.1)":"rgba(100,116,139,0.1)",color:a.is_online?"#2D6A4F":"#64748B",display:"inline-flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:ba(a)}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontWeight:700,display:"flex",alignItems:"center",gap:6},children:[e.jsx("span",{children:a.name}),e.jsx(rt,{$bg:a.is_online?"rgba(31,122,84,0.11)":"rgba(100,116,139,0.12)",$fg:a.is_online?"#166534":"#475569",children:a.is_online?"Ligado":"Desligado"})]}),e.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[a.subtitle||"—",a.cpu_tdp_watts?` · TDP ${a.cpu_tdp_watts}W`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:g(a.unit_name)}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B",display:"flex",alignItems:"center",gap:3},children:a.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(Tt,{size:10})," ",g(a.sector_name)]}):"—"})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",gap:5,flexWrap:"wrap"},children:[e.jsx(rt,{$bg:"rgba(30,36,32,0.06)",$fg:"#334155",children:ua[a.inferred_chassis]||a.inferred_chassis}),L&&e.jsx(rt,{$bg:"rgba(217,119,6,0.14)",$fg:"#92400E",title:"Plano Windows em Alto Desempenho consome mais em ociosidade",children:ga[a.power_plan]})]}),e.jsx("div",{style:{fontSize:"0.68rem",color:"#64748B",marginTop:2},children:xa[a.estimation_source]||a.estimation_source})]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:be(b==="INSTALLED"?a.installed_watts:a.live_watts)})}),b==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsx("td",{className:"num",children:W(a.installed_hour_brl,3)}),e.jsx("td",{className:"num",children:W(a.installed_day_brl)}),e.jsxs("td",{className:"num",children:[e.jsx("strong",{style:{color:"#166534"},children:W(a.installed_month_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[U(a.installed_month_kwh,1)," kWh"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("td",{className:"num",children:[e.jsxs("div",{children:[U(a.period_kwh,2)," kWh"]}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[U(a.online_hours,1),"h ligado"]})]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:W(a.period_cost_brl)})}),e.jsx("td",{className:"num",children:e.jsx("span",{style:{color:a.after_hours_cost_brl>0?"#B45309":"#64748B",fontWeight:600},children:W(a.after_hours_cost_brl)})})]})]},`${a.asset_type}-${a.asset_id}`)})})]})})]})]})]})}const ja=m.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Ea=m.section`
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
`,ya=m.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,Sa=m.div`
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
`,Na=m.div`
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
`,va=m.button`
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
`,As=m.button`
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
`,Aa=m.div`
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
`,$a=m.button`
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
`,wa=m.div`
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
`,ka=m.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,vt=m.div`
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
`,ot=m.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
`,At=m.div`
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
`,it=m.div`
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,$s=m.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
  gap: 10px;
`,De=m.div`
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
`,Ra=m.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`,nt=m.div`
  width: 100%;
  overflow-x: auto;
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: 8px;
`,lt=m.table`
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
`,Ca=m.span`
  display: inline-block;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 700;
  margin: 0 4px 3px 0;
  background: ${({$tone:t})=>t==="crit"?"rgba(200, 30, 30, 0.11)":"rgba(217, 119, 6, 0.13)"};
  color: ${({$tone:t})=>t==="crit"?"#991B1B":"#92400E"};
`,La=m.div`
  padding: 9px 13px;
  border-radius: 7px;
  font-size: 0.77rem;
  font-weight: 600;
  background: ${({$err:t})=>t?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.10)"};
  color: ${({$err:t})=>t?"#991B1B":"#166534"};
  border: 1px solid ${({$err:t})=>t?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,Ta=[{key:"SLA",label:"1. SLA & Disponibilidade"},{key:"ENERGY",label:"2. Consumo de Energia"},{key:"PRINTING",label:"3. Auditoria de Impressões (LGPD)"},{key:"INVENTORY",label:"4. Inventário Crítico & Produtividade TI"}];function q(t,i=2){return Number(t||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:i,maximumFractionDigits:i})}function _e(t,i=1){return Number(t||0).toLocaleString("pt-BR",{minimumFractionDigits:i,maximumFractionDigits:i})}function It(t){if(!t)return"—";const i=new Date(t);return Number.isNaN(i.getTime())?String(t):i.toLocaleDateString("pt-BR",{timeZone:"America/Recife"})}function Is(t){if(!t)return"—";const i=new Date(t);return Number.isNaN(i.getTime())?String(t):i.toLocaleString("pt-BR",{timeZone:"America/Recife"})}function T(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const Da={PRINTER:"Impressora",SWITCH:"Switch",ROUTER:"Roteador",ACCESS_POINT:"Access Point",UPS:"Nobreak",OTHER:"Rede"};function Ps(t){return t.asset_type==="MACHINE"?os(t.inferred_chassis||t.chassis_type||"DESKTOP"):Da[String(t.device_type||"").toUpperCase()]||"Rede"}function Ia(t,i){var O,A,ae,J;const r=new Set(i),R=t.sla||{},D=t.energy||{},p=t.printing||{},f=t.inventory_support||{},b=f.chassis_breakdown||{},C=(t.by_unit_consolidated||[]).map(x=>`<tr>
        <td><strong>${T(g(x.unit_name))}</strong></td>
        <td>${T(g(x.neighborhood))}</td>
        <td class="num">${x.online_machines}/${x.total_machines}</td>
        <td class="num">${x.desktops_count||0}D · ${x.laptops_count||0}NB${x.other_chassis_count?` · ${x.other_chassis_count}O`:""}</td>
        <td class="num">${x.online_network_devices}/${x.total_network_devices}</td>
        <td class="num">${_e(x.availability_pct,1)}%</td>
        <td class="num">${T(q(x.energy_real_brl))}</td>
        <td class="num">${T(q(x.energy_installed_month_brl))}</td>
        <td class="num">${Number(x.printed_pages||0).toLocaleString("pt-BR")}</td>
        <td class="num">${x.open_alerts}</td>
      </tr>`).join(""),de=r.has("SLA")?`<section class="block">
        <h2>1. SLA, Disponibilidade e Consolidado por Unidade</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Disponibilidade Geral</span><strong>${_e(R.overall_availability_pct,1)}%</strong></div>
          <div class="kpi"><span>Frota (Desktop × Notebook)</span><strong>${b.desktops||0} Desk · ${b.laptops||0} Note</strong></div>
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
          <tbody>${C||'<tr><td colspan="10">Sem unidades no filtro.</td></tr>'}</tbody>
        </table>
      </section>`:"",te=(D.top_consumers||[]).slice(0,12).map(x=>`<tr>
        <td><strong>${T(g(x.name))}</strong></td>
        <td>${T(g(x.unit_name))}</td>
        <td>${T(Ps(x))}</td>
        <td class="num">${Math.round(Number(x.live_watts||0))} W</td>
        <td class="num">${_e(x.period_kwh,2)} kWh</td>
        <td class="num">${T(q(x.period_cost_brl))}</td>
      </tr>`).join(""),G=r.has("ENERGY")?`<section class="block">
        <h2>2. Consumo de Energia Elétrica (${T(D.city_name||"Ipojuca - PE")} · ${T(D.utility_provider||"Neoenergia Pernambuco")})</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Consumo Real (Ligados)</span><strong>${_e(D.real_kwh,2)} kWh (${T(q(D.real_cost_brl))})</strong></div>
          <div class="kpi"><span>Fora do Expediente</span><strong>${T(q(D.after_hours_cost_brl))}</strong></div>
          <div class="kpi"><span>Frota Instalada (Dia / Mês)</span><strong>${T(q(D.installed_day_brl))} / ${T(q(D.installed_month_brl))}</strong></div>
          <div class="kpi"><span>Tarifa Efetiva / CO₂</span><strong>${T(q(D.effective_tariff_brl,3))}/kWh · ${_e(D.co2_kg,2)} kg</strong></div>
        </div>
        <table>
          <thead><tr><th>Equipamento</th><th>Unidade</th><th>Tipo</th><th class="num">Potência</th><th class="num">kWh Período</th><th class="num">Custo Real</th></tr></thead>
          <tbody>${te||'<tr><td colspan="6">Sem registros energéticos no período.</td></tr>'}</tbody>
        </table>
      </section>`:"",$e=(p.by_printer||[]).slice(0,15).map(x=>`<tr>
        <td><strong>${T(g(x.name))}</strong></td>
        <td>${T(g(x.unit_name))}</td>
        <td>${T(x.address)}</td>
        <td class="num">${x.min_toner_pct!==null&&x.min_toner_pct!==void 0?`${x.min_toner_pct}%`:"—"}</td>
        <td class="num">${x.jobs_count}</td>
        <td class="num">${Number(x.pages_total||0).toLocaleString("pt-BR")}</td>
        <td class="num"><strong>${Number(x.snmp_pages_period||0).toLocaleString("pt-BR")}</strong></td>
      </tr>`).join(""),N=(p.by_user||[]).slice(0,15).map(x=>`<tr>
        <td><strong>${T(x.user_name)}</strong></td>
        <td>${T((x.machines||[]).join(", ")||"—")}</td>
        <td class="num">${x.jobs_count}</td>
        <td class="num"><strong>${Number(x.pages_total||0).toLocaleString("pt-BR")}</strong></td>
      </tr>`).join(""),xe=r.has("PRINTING")?`<section class="block">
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
          <tbody>${$e||'<tr><td colspan="7">Sem impressões auditadas no período.</td></tr>'}</tbody>
        </table>
        <h3>Por Usuário</h3>
        <table>
          <thead><tr><th>Usuário</th><th>Estações</th><th class="num">Trabalhos</th><th class="num">Páginas</th></tr></thead>
          <tbody>${N||'<tr><td colspan="4">Sem impressões por usuário no período.</td></tr>'}</tbody>
        </table>
      </section>`:"",j=(f.critical_machines||[]).slice(0,20).map(x=>`<tr>
        <td><strong>${T(x.hostname)}</strong></td>
        <td>${T(x.chassis_label||os(x.chassis_type))}</td>
        <td>${T(g(x.unit_name))}</td>
        <td class="num">${x.ram_gb} GB</td>
        <td class="num">${x.disk_usage_pct}%</td>
        <td>${T((x.hardware_flags||[]).join(" · "))}</td>
      </tr>`).join(""),ce=r.has("INVENTORY")?`<section class="block">
        <h2>4. Inventário Crítico &amp; Produtividade da Equipe de TI</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Composição da Frota</span><strong>${b.desktops||0} Desktops · ${b.laptops||0} Notebooks</strong></div>
          <div class="kpi"><span>Acessos Remotos / Tarefas / Chat</span><strong>${f.remote_sessions_count||0} / ${f.remote_tasks_count||0} / ${f.chat_messages_count||0}</strong></div>
          <div class="kpi"><span>Desligamentos Auto / Adiamentos</span><strong>${f.auto_shutdowns_count||0} / ${f.user_defers_count||0}</strong></div>
          <div class="kpi"><span>Estações com Alerta Hardware</span><strong>${f.critical_hardware_count||0}</strong></div>
        </div>
        <table>
          <thead><tr><th>Estação</th><th>Tipo</th><th>Unidade</th><th class="num">RAM</th><th class="num">Disco</th><th>Pontos de Atenção</th></tr></thead>
          <tbody>${j||'<tr><td colspan="6">Nenhuma estação com hardware crítico detectado.</td></tr>'}</tbody>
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
      <div class="sub">Prefeitura do Ipojuca · Secretaria Municipal de Saúde · Escopo: <strong>${T(g((O=t.filters)==null?void 0:O.scope_label))}</strong></div>
    </div>
    <div class="meta">
      <div><strong>Período:</strong> ${T((A=t.period)==null?void 0:A.label)} (${T(It((ae=t.period)==null?void 0:ae.start_iso))} a ${T(It((J=t.period)==null?void 0:J.end_iso))})</div>
      <div><strong>Emitido em:</strong> ${T(Is(t.generated_at))}</div>
      <div><strong>Responsável:</strong> ${T(t.generated_by)}</div>
    </div>
  </header>
  ${de}
  ${G}
  ${xe}
  ${ce}
  <footer>
    <span>Documento institucional gerado pelo Pulso RMM · Conformidade LGPD (sem coleta de conteúdo/títulos de documentos).</span>
    <span>Prefeitura do Ipojuca - PE</span>
  </footer>
</body>
</html>`}function Pa({token:t,units:i=[]}){var B,ge,ne,Ie,Pe,we;const[r,R]=d.useState("30D"),[D,p]=d.useState(""),[f,b]=d.useState(""),[ee,C]=d.useState("ALL"),[de,te]=d.useState("ALL"),[G,$e]=d.useState(["SLA","ENERGY","PRINTING","INVENTORY"]),[N,xe]=d.useState(null),[j,ce]=d.useState(!0),[O,A]=d.useState(!1),[ae,J]=d.useState(null),x=d.useMemo(()=>{const l=new Set;for(const E of i)E.neighborhood&&l.add(g(E.neighborhood));return[...l].sort(Ds)},[i]),ie=d.useMemo(()=>{const l=ee==="ALL"?i:i.filter(E=>g(E.neighborhood||"").toLowerCase()===ee.toLowerCase());return pt(l,E=>E.name)},[i,ee]),Y=d.useCallback(async()=>{if(t){ce(!0),J(null);try{const l=await Ae.getExecutiveReport(t,{preset:r,startDate:r==="CUSTOM"?D:null,endDate:r==="CUSTOM"?f:null,unitId:de,neighborhood:ee});xe(l)}catch(l){J({err:!0,text:l.message||"Falha ao consolidar relatório executivo."})}finally{ce(!1)}}},[t,r,D,f,de,ee]);d.useEffect(()=>{r==="CUSTOM"&&(!D||!f)||Y()},[Y,r,D,f]);function se(l){$e(E=>E.includes(l)?E.length===1?E:E.filter(oe=>oe!==l):[...E,l])}async function re(){if(!(!t||O)){A(!0),J(null);try{const{blob:l,filename:E}=await Ae.downloadExecutiveReportXlsx(t,{preset:r,startDate:r==="CUSTOM"?D:null,endDate:r==="CUSTOM"?f:null,unitId:de,neighborhood:ee,sections:G}),oe=window.URL.createObjectURL(l),le=document.createElement("a");le.href=oe,le.download=E,document.body.appendChild(le),le.click(),le.remove(),setTimeout(()=>window.URL.revokeObjectURL(oe),5e3),J({err:!1,text:`Planilha Excel (${E}) gerada e registrada na trilha de auditoria.`})}catch(l){J({err:!0,text:l.message||"Falha ao exportar Excel (.xlsx)."})}finally{A(!1)}}}async function he(){var oe,le;if(!N)return;J(null);try{await Ae.auditExecutiveReportExport(t,{format:"PDF",preset:((oe=N.period)==null?void 0:oe.preset)||r,scope:((le=N.filters)==null?void 0:le.scope_label)||"Rede completa",sections:G})}catch{}const l=Ia(N,G),E=window.open("","_blank","width=960,height=760");if(!E){J({err:!0,text:"Permita pop-ups no navegador para abrir a visualização de impressão PDF A4."});return}E.document.open(),E.document.write(l),E.document.close(),E.focus(),setTimeout(()=>{try{E.print()}catch{}},350),J({err:!1,text:"Relatório A4 institucional pronto para salvar em PDF (registrado em auditoria)."})}const k=(N==null?void 0:N.sla)||{},$=(N==null?void 0:N.energy)||{},F=(N==null?void 0:N.printing)||{},H=(N==null?void 0:N.inventory_support)||{},X=H.chassis_breakdown||{},He=(N==null?void 0:N.by_unit_consolidated)||[];return e.jsxs(ja,{"data-executive-reports":"true",children:[e.jsxs(Ea,{children:[e.jsxs(ya,{children:[e.jsxs(Sa,{children:[e.jsxs("label",{children:["Período",e.jsxs("select",{"data-report-filter":"preset",value:r,onChange:l=>R(l.target.value),children:[e.jsx("option",{value:"TODAY",children:"Últimas 24 horas"}),e.jsx("option",{value:"7D",children:"Últimos 7 dias"}),e.jsx("option",{value:"30D",children:"Últimos 30 dias"}),e.jsx("option",{value:"CURRENT_MONTH",children:"Mês atual"}),e.jsx("option",{value:"PREVIOUS_MONTH",children:"Mês anterior"}),e.jsx("option",{value:"CUSTOM",children:"Personalizado"})]})]}),r==="CUSTOM"&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Data inicial",e.jsx("input",{type:"date",value:D,onChange:l=>p(l.target.value)})]}),e.jsxs("label",{children:["Data final",e.jsx("input",{type:"date",value:f,onChange:l=>b(l.target.value)})]})]}),e.jsxs("label",{children:["Bairro / Distrito",e.jsxs("select",{"data-report-filter":"neighborhood",value:ee,onChange:l=>{C(l.target.value),te("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todos os bairros"}),x.map(l=>e.jsx("option",{value:l,children:l},l))]})]}),e.jsxs("label",{children:["Unidade de saúde",e.jsxs("select",{"data-report-filter":"unit",value:de,onChange:l=>te(l.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",ie.length,")"]}),ie.map(l=>e.jsx("option",{value:l.id,children:g(l.name)},l.id))]})]})]}),e.jsxs(Na,{children:[e.jsx(As,{type:"button",onClick:Y,disabled:j,title:"Recarregar relatório",children:e.jsx(rs,{size:14})}),e.jsxs(As,{type:"button","data-report-export":"PDF",disabled:!N||j,onClick:he,children:[e.jsx(Jt,{size:14}),e.jsx("span",{children:"Exportar PDF (A4)"})]}),e.jsxs(va,{type:"button","data-report-export":"XLSX",disabled:!N||j||O,onClick:re,children:[e.jsx(Dt,{size:14}),e.jsx("span",{children:O?"Gerando Excel...":"Exportar Excel (.xlsx)"})]})]})]}),e.jsxs(Aa,{children:[e.jsx("span",{className:"sec-title",children:"Seções incluídas no relatório:"}),Ta.map(l=>{const E=G.includes(l.key);return e.jsxs($a,{type:"button","data-report-section":l.key,$active:E,onClick:()=>se(l.key),children:[e.jsx("span",{children:E?"✓":"+"}),e.jsx("span",{children:l.label})]},l.key)})]})]}),ae&&e.jsx(La,{$err:ae.err,children:ae.text}),j&&!N?e.jsx(ot,{children:e.jsx(it,{children:e.jsx("span",{style:{fontSize:"0.82rem",color:"#64748B"},children:"Consolidando indicadores executivos da Secretaria de Saúde..."})})}):N?e.jsxs(e.Fragment,{children:[e.jsxs(wa,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:["Relatório Executivo — ",g((B=N.filters)==null?void 0:B.scope_label)]}),e.jsxs("p",{children:["Período: ",e.jsx("strong",{children:(ge=N.period)==null?void 0:ge.label})," (",It((ne=N.period)==null?void 0:ne.start_iso)," a"," ",It((Ie=N.period)==null?void 0:Ie.end_iso),") · ",((Pe=N.filters)==null?void 0:Pe.units_count)||0," unidade(s) consolidada(s)"]})]}),e.jsxs("div",{className:"meta-right",children:[e.jsxs("span",{children:["Emitido por ",e.jsx("strong",{children:g(N.generated_by)})]}),e.jsx("span",{children:Is(N.generated_at)})]})]}),e.jsxs(ka,{children:[e.jsxs(vt,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Disponibilidade Geral"]}),e.jsxs("span",{className:"k-val",children:[_e(k.overall_availability_pct,1),"%"]}),e.jsxs("span",{className:"k-sub",children:[X.desktops||0," Desk · ",X.laptops||0," Note · ",k.online_network_devices||0,"/",k.total_network_devices||0," Rede"]})]}),e.jsxs(vt,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Energia Real / Frota Mês"]}),e.jsx("span",{className:"k-val",children:q($.real_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[_e($.real_kwh,1)," kWh · Frota: ",q($.installed_month_brl),"/mês"]})]}),e.jsxs(vt,{$dot:"#7C3AED",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Páginas Impressas (LGPD)"]}),e.jsx("span",{className:"k-val",children:Number(F.total_pages||0).toLocaleString("pt-BR")}),e.jsxs("span",{className:"k-sub",children:[F.total_jobs||0," trabalho(s) · ",F.unique_users||0," usuário(s)"]})]}),e.jsxs(vt,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Produtividade TI & Críticos"]}),e.jsx("span",{className:"k-val",children:(H.remote_sessions_count||0)+(H.remote_tasks_count||0)+(H.chat_messages_count||0)}),e.jsxs("span",{className:"k-sub",children:[H.critical_hardware_count||0," estação(ões) com alerta de hardware"]})]})]}),G.includes("SLA")&&e.jsxs(ot,{"data-report-preview":"SLA",children:[e.jsxs(At,{children:[e.jsxs("h3",{children:[e.jsx(as,{size:15})," 1. SLA, Disponibilidade e Consolidado por Unidade"]}),e.jsxs("span",{className:"tag",children:[k.open_alerts||0," alerta(s) aberto(s) · ",k.inactive_24h_count||0," inativo(s) >24h"]})]}),e.jsx(it,{children:e.jsx(nt,{children:e.jsxs(lt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade de saúde"}),e.jsx("th",{children:"Bairro"}),e.jsx("th",{className:"num",children:"PCs Online"}),e.jsx("th",{className:"num",children:"Desk / Note"}),e.jsx("th",{className:"num",children:"Rede Online"}),e.jsx("th",{className:"num",children:"Disp."}),e.jsx("th",{className:"num",children:"Energia Real"}),e.jsx("th",{className:"num",children:"Frota / Mês"}),e.jsx("th",{className:"num",children:"Páginas"}),e.jsx("th",{className:"num",children:"Alertas"})]})}),e.jsx("tbody",{children:He.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:10,style:{textAlign:"center",color:"#64748B",padding:18},children:"Nenhuma unidade encontrada para o filtro selecionado."})}):He.map(l=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:g(l.unit_name)}),e.jsx("td",{style:{color:"#64748B"},children:g(l.neighborhood)}),e.jsxs("td",{className:"num",children:[l.online_machines,"/",l.total_machines]}),e.jsxs("td",{className:"num",children:[l.desktops_count||0,"D · ",l.laptops_count||0,"NB",l.other_chassis_count?` · ${l.other_chassis_count}O`:""]}),e.jsxs("td",{className:"num",children:[l.online_network_devices,"/",l.total_network_devices]}),e.jsxs("td",{className:"num",style:{fontWeight:700,color:l.availability_pct>=90?"#166534":"#B45309"},children:[_e(l.availability_pct,1),"%"]}),e.jsx("td",{className:"num",children:q(l.energy_real_brl)}),e.jsx("td",{className:"num",children:q(l.energy_installed_month_brl)}),e.jsx("td",{className:"num",children:Number(l.printed_pages||0).toLocaleString("pt-BR")}),e.jsx("td",{className:"num",children:l.open_alerts})]},l.unit_id))})]})})})]}),G.includes("ENERGY")&&e.jsxs(ot,{"data-report-preview":"ENERGY",children:[e.jsxs(At,{children:[e.jsxs("h3",{children:[e.jsx(Pt,{size:15})," 2. Consumo de Energia Elétrica (Real + Projeção da Frota Instalada)"]}),e.jsxs("span",{className:"tag",children:[g($.city_name)," · ",q($.effective_tariff_brl,3),"/kWh"]})]}),e.jsxs(it,{children:[e.jsxs($s,{children:[e.jsxs(De,{children:[e.jsx("span",{className:"ms-lbl",children:"Potência Instantânea"}),e.jsxs("strong",{className:"ms-val",children:[Math.round(Number($.live_watts||0))," W"]}),e.jsx("span",{className:"ms-hint",children:"Equipamentos online agora"})]}),e.jsxs(De,{children:[e.jsxs("span",{className:"ms-lbl",children:["Consumo Real (",(we=N.period)==null?void 0:we.label,")"]}),e.jsx("strong",{className:"ms-val",children:q($.real_cost_brl)}),e.jsxs("span",{className:"ms-hint",children:[_e($.real_kwh,2)," kWh · ",_e($.co2_kg,2)," kg CO₂"]})]}),e.jsxs(De,{children:[e.jsx("span",{className:"ms-lbl",children:"Gasto Fora do Expediente"}),e.jsx("strong",{className:"ms-val",children:q($.after_hours_cost_brl)}),e.jsxs("span",{className:"ms-hint",children:["Economia potencial: ",q($.estimated_monthly_savings_brl),"/mês"]})]}),e.jsxs(De,{children:[e.jsx("span",{className:"ms-lbl",children:"Frota Instalada (Hora / Dia / Mês)"}),e.jsxs("strong",{className:"ms-val",children:[q($.installed_month_brl),"/mês"]}),e.jsxs("span",{className:"ms-hint",children:[q($.installed_hour_brl),"/h · ",q($.installed_day_brl),"/dia"]})]})]}),($.top_consumers||[]).length>0&&e.jsx(nt,{children:e.jsxs(lt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Top Consumidores (PCs e Ativos de Rede)"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{children:"Categoria"}),e.jsx("th",{className:"num",children:"Potência"}),e.jsx("th",{className:"num",children:"kWh Período"}),e.jsx("th",{className:"num",children:"Custo Real"})]})}),e.jsx("tbody",{children:$.top_consumers.slice(0,10).map((l,E)=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:g(l.name)}),e.jsx("td",{style:{color:"#64748B"},children:g(l.unit_name)}),e.jsx("td",{children:Ps(l)}),e.jsxs("td",{className:"num",children:[Math.round(Number(l.live_watts||0))," W"]}),e.jsx("td",{className:"num",children:_e(l.period_kwh,2)}),e.jsx("td",{className:"num",style:{fontWeight:700},children:q(l.period_cost_brl)})]},`${l.asset_type}-${l.id||E}`))})]})})]})]}),G.includes("PRINTING")&&e.jsxs(ot,{"data-report-preview":"PRINTING",children:[e.jsxs(At,{children:[e.jsxs("h3",{children:[e.jsx(Jt,{size:15})," 3. Auditoria de Impressões por Impressora e Usuário"]}),e.jsxs("span",{className:"tag",children:[e.jsx(Zt,{size:11,style:{verticalAlign:"middle",marginRight:4}}),"LGPD · Sem coleta de títulos de documentos"]})]}),e.jsx(it,{children:e.jsxs(Ra,{children:[e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:"0.75rem",fontWeight:700,marginBottom:6,color:"#475569"},children:["Ranking por Impressora (",(F.by_printer||[]).length,")"]}),e.jsx(nt,{children:e.jsxs(lt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Impressora"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{className:"num",children:"Toner"}),e.jsx("th",{className:"num",children:"Agentes"}),e.jsx("th",{className:"num",children:"Real (SNMP)"})]})}),e.jsx("tbody",{children:(F.by_printer||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:5,style:{textAlign:"center",color:"#64748B",padding:14},children:"Sem impressões registradas no período."})}):F.by_printer.slice(0,10).map((l,E)=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:g(l.name)}),e.jsx("td",{style:{color:"#64748B"},children:g(l.unit_name)}),e.jsx("td",{className:"num",children:l.min_toner_pct!==null&&l.min_toner_pct!==void 0?`${l.min_toner_pct}%`:"—"}),e.jsx("td",{className:"num",children:Number(l.pages_total||0).toLocaleString("pt-BR")}),e.jsx("td",{className:"num",style:{fontWeight:700},children:Number(l.snmp_pages_period||0).toLocaleString("pt-BR")})]},`${l.device_id||l.name}-${E}`))})]})})]}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:"0.75rem",fontWeight:700,marginBottom:6,color:"#475569"},children:["Ranking por Usuário (",(F.by_user||[]).length,")"]}),e.jsx(nt,{children:e.jsxs(lt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Usuário"}),e.jsx("th",{children:"Estações"}),e.jsx("th",{className:"num",children:"Trab."}),e.jsx("th",{className:"num",children:"Páginas"})]})}),e.jsx("tbody",{children:(F.by_user||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:4,style:{textAlign:"center",color:"#64748B",padding:14},children:"Sem usuários auditados no período."})}):F.by_user.slice(0,10).map(l=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:l.user_name}),e.jsx("td",{style:{color:"#64748B"},children:(l.machines||[]).join(", ")||"—"}),e.jsx("td",{className:"num",children:l.jobs_count}),e.jsx("td",{className:"num",style:{fontWeight:700},children:Number(l.pages_total||0).toLocaleString("pt-BR")})]},l.user_name))})]})})]})]})})]}),G.includes("INVENTORY")&&e.jsxs(ot,{"data-report-preview":"INVENTORY",children:[e.jsxs(At,{children:[e.jsxs("h3",{children:[e.jsx(Ts,{size:15})," 4. Inventário Crítico & Produtividade da Equipe de TI"]}),e.jsxs("span",{className:"tag",children:[e.jsx(es,{size:11,style:{verticalAlign:"middle",marginRight:4}}),X.desktops||0," Desktop(s) · ",X.laptops||0," Notebook(s)",(X.mini_pcs||0)+(X.all_in_ones||0)+(X.servers||0)>0?` · ${(X.mini_pcs||0)+(X.all_in_ones||0)+(X.servers||0)} outro(s)`:""]})]}),e.jsxs(it,{children:[e.jsxs($s,{children:[e.jsxs(De,{children:[e.jsx("span",{className:"ms-lbl",children:"Desktops × Notebooks"}),e.jsxs("strong",{className:"ms-val",children:[X.desktops||0," / ",X.laptops||0]}),e.jsxs("span",{className:"ms-hint",children:["Total: ",H.total_machines||0," estação(ões) no escopo"]})]}),e.jsxs(De,{children:[e.jsx("span",{className:"ms-lbl",children:"Acessos Remotos (RustDesk)"}),e.jsx("strong",{className:"ms-val",children:H.remote_sessions_count||0}),e.jsx("span",{className:"ms-hint",children:"Sessões iniciadas no período"})]}),e.jsxs(De,{children:[e.jsx("span",{className:"ms-lbl",children:"Tarefas Remotas / Chat TI"}),e.jsxs("strong",{className:"ms-val",children:[H.remote_tasks_count||0," / ",H.chat_messages_count||0]}),e.jsx("span",{className:"ms-hint",children:"Ações assinadas e mensagens"})]}),e.jsxs(De,{children:[e.jsx("span",{className:"ms-lbl",children:"Desligamentos Auto / Adiamentos"}),e.jsxs("strong",{className:"ms-val",children:[H.auto_shutdowns_count||0," / ",H.user_defers_count||0]}),e.jsx("span",{className:"ms-hint",children:"Política fora do expediente"})]})]}),e.jsx(nt,{children:e.jsxs(lt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsxs("th",{children:["Estações com Pontos de Atenção (",(H.critical_machines||[]).length,")"]}),e.jsx("th",{children:"Tipo"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{className:"num",children:"RAM"}),e.jsx("th",{className:"num",children:"Disco"}),e.jsx("th",{children:"Alertas de Hardware / Energia"})]})}),e.jsx("tbody",{children:(H.critical_machines||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:6,style:{textAlign:"center",color:"#166534",padding:14,fontWeight:600},children:"Nenhuma estação com disco cheio, RAM crítica ou temperatura elevada neste escopo."})}):H.critical_machines.slice(0,15).map(l=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:l.hostname}),e.jsx("td",{children:l.chassis_label||os(l.chassis_type)}),e.jsx("td",{style:{color:"#64748B"},children:g(l.unit_name)}),e.jsxs("td",{className:"num",children:[l.ram_gb," GB"]}),e.jsxs("td",{className:"num",children:[l.disk_usage_pct,"%"]}),e.jsx("td",{children:(l.hardware_flags||[]).map(E=>e.jsx(Ca,{$tone:E.includes("Disco")||E.includes("Temperatura")?"crit":"warn",children:E},E))})]},l.id))})]})})]})]})]}):null]})}const Oa=m.div`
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
`,Ma=m.div`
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
`,Ge=m.button`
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
`,za=m.div`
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
`,$t=m.button`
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
`,Fa=m.section`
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
`;const wt=m.button`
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
`,Ba=m.div`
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
`,Ua=m.div`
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
`,dt=m.button`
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
`,Wa=m.div`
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
`,Ga={CPU_USAGE_PCT:"Uso de CPU",CPU:"Uso de CPU",RAM_USAGE_PCT:"Uso de RAM",RAM:"Uso de RAM",DISK_USAGE_PCT:"Uso de Disco",DISK:"Uso de Disco",TEMPERATURE_C:"Temperatura",TEMP:"Temperatura",INACTIVITY_24H:"Inatividade >24h",OFFLINE:"Offline",OFFLINE_24H:"Offline >24h",SPOOLER_DOWN:"Spooler parado",PRINTER_TONER:"Toner / Suprimento",PRINTER_ERROR:"Erro de impressora",NETWORK_DEVICE:"Ativo de rede",HARDWARE_CHANGE:"Alteração de hardware",TELEMETRY:"Telemetria"};function ct(t){const i=String(t||"").trim().toUpperCase();return i?Ga[i]||i.replace(/_/g," "):"Telemetria"}const ws=m.div`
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
`,Ha=m.div`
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
`,Va=m.button`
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
`,Ya=m.div`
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
`,Ka=m.button`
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
`,qa=m.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  margin-top: 3px;
`,Xa=m.button`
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
`,Qa=m.div`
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
`,Ja=m.div`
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
`,Za=m.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.sm};
  padding: 2px;
`,er=m.button`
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
`,ks=m.div`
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
`,Rs=m.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
`,Cs=m.div`
  width: 100%;
  overflow-x: auto;
`,qt=m.table`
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
`,Le=m.span`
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
`,ue=m.button`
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
`,tr=m.div`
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
`,sr=m.div`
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
`,ar=m.div`
  position: fixed;
  inset: 0;
  z-index: 130;
  background: rgba(15, 23, 42, 0.4);
  backdrop-filter: blur(2px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`,rr=m.div`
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
`,Xt=m.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:t})=>t.colors.textSecondary};
  font-size: 0.82rem;
`,or=m.div`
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
`,ir=m.span`
  margin-left: 5px;
  font-size: 0.68rem;
  font-weight: 700;
  opacity: 0.78;
  font-variant-numeric: tabular-nums;
`,Ls=m.div`
  margin-top: 2px;
  font-family: ${({theme:t})=>t.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.69rem;
  font-weight: 600;
  color: #0f766e;
`,nr=m.div`
  margin-top: 2px;
  font-size: 0.66rem;
  color: ${({theme:t})=>t.colors.textMuted||t.colors.textSecondary};
  white-space: nowrap;
`;function ht(t){if(!t)return"—";const i=new Date(t);return Number.isNaN(i.getTime())?"—":i.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"})}const kt={AUTH_LOGIN_SUCCESS:"Login realizado",AUTH_LOGIN_FAILED:"Tentativa de login negada",AUTH_LOGOUT:"Logout realizado",AUTH_PASSWORD_CHANGED:"Senha própria alterada",AUTH_PASSWORD_CHANGE_FAILED:"Falha na troca de senha",USER_CREATED:"Usuário criado",USER_UPDATED:"Usuário editado",USER_PASSWORD_RESET:"Senha redefinida (Admin)",USER_DELETED:"Usuário excluído",REMOTE_SESSION_STARTED:"Acesso remoto iniciado",REMOTE_SESSION_ENDED:"Acesso remoto encerrado",REMOTE_PASSWORD_ROTATED:"Senha remota rotacionada",REMOTE_CONFIG_UPDATED:"Config. de acesso remoto atualizada",REMOTE_RECORDING_VIEWED:"Gravação remota assistida",REMOTE_RECORDING_EXPORTED:"Gravação remota exportada",REMOTE_RECORDING_VERIFIED:"Integridade SHA-256 verificada",REMOTE_RECORDING_PURGED:"Gravação expurgada (retenção)",REMOTE_RECORDING_RECOMPRESS_TRIGGERED:"Compactação MP4 disparada",SECURITY_BLOCKED_RECORDING_SPOOF:"Spoof de gravação bloqueado",SECURITY_RECORDING_POLICY_WEAKENED:"Política de auditoria enfraquecida",AUDIT_CHAIN_VERIFIED:"Cadeia de auditoria verificada",AUDIT_LOG_EXPORTED:"Trilha de auditoria exportada",REMOTE_TASK_DISPATCHED:"Ação remota enviada",REMOTE_TASK_RESULT:"Retorno de ação remota",REMOTE_TASK_DISPATCH_ERROR:"Erro ao despachar ação",MANUAL_TELEMETRY_REFRESH:"Coleta manual de telemetria",AGENT_OTA_UPDATE_REQUESTED:"Atualização OTA enviada",AGENT_OTA_UPDATE_ALL_REQUESTED:"Atualização OTA global",AGENT_INSTALLER_DOWNLOADED:"Instalador baixado",AGENT_AUTO_ENROLLED:"Estação cadastrada",AGENT_REBOUND:"Reassociação de hardware",AGENT_REVOKED:"Agente revogado",AGENT_UNREVOKED:"Agente reativado",AGENT_DISCONNECTED:"Agente desconectado",AGENT_AUTH_FAILED:"Auth de agente recusada",AGENT_MESSAGE_SENT:"Mensagem enviada (TI)",AGENT_MESSAGE_RECEIVED:"Mensagem recebida (PC)",AGENT_MESSAGES_ACKNOWLEDGED:"Conversa visualizada / atendida",ENDPOINT_POLICY_CREATED:"Política de bloqueio criada",ENDPOINT_POLICY_UPDATED:"Política de bloqueio atualizada",ENDPOINT_POLICY_DELETED:"Política de bloqueio removida",ENDPOINT_POLICY_ENFORCED:"Bloqueio aplicado na estação",ENDPOINT_CATEGORY_CREATED:"Categoria de sites criada",ENDPOINT_CATEGORY_UPDATED:"Categoria de sites atualizada",ENDPOINT_CATEGORY_DELETED:"Categoria de sites excluída",ENDPOINT_CATEGORY_RESET:"Categoria de sites restaurada",NETWORK_DEVICE_CREATED:"Ativo de rede cadastrado",NETWORK_DEVICE_UPDATED:"Ativo de rede atualizado",NETWORK_DEVICE_DELETED:"Ativo de rede removido",NETWORK_DEVICE_PROBE_NOW:"Teste manual de ativo de rede",NETWORK_ALERT_ACKNOWLEDGED:"Alerta de ativo reconhecido",NETWORK_DISCOVERY_REQUESTED:"Varredura de rede solicitada",NETWORK_DISCOVERY_COMPLETED:"Varredura de rede concluída",UNIT_PROBE_UPDATED:"Sonda local da unidade atualizada",MACHINE_RELOCATED:"Estação movida",MACHINE_REMOVED_TO_REVOKED:"Estação movida para Revogados",MACHINE_DELETED:"Estação removida",UNIT_CREATED:"Unidade criada",UNIT_UPDATED:"Unidade editada",UNIT_DELETED:"Unidade excluída",UNIT_CORPORATE_TEMPLATE_APPLIED:"Planta empresarial (2 andares) aplicada",UNIT_LAYOUT_REORGANIZED:"Corredores da planta reorganizados",SECTOR_CREATED:"Setor criado",SECTOR_UPDATED:"Setor editado",SECTOR_DELETED:"Setor excluído",SECURITY_BLOCKED_ARBITRARY_COMMAND:"Comando livre bloqueado",SECURITY_BLOCKED_UNKNOWN_TASK:"Tarefa desconhecida bloqueada",SECURITY_BLOCKED_INSUFFICIENT_ROLE:"Ação bloqueada (RBAC)",SECURITY_BLOCKED_TASK_RESULT_SPOOF:"Spoof de tarefa bloqueado",SECURITY_BLOCKED_ACTIVE_AGENT_REBIND:"Rebind ativo bloqueado",HARDWARE_KEY_CONFLICT:"Conflito de hardware",NETWORK_DEVICE_IP_CHANGED:"IP DHCP atualizado automaticamente",ENERGY_SETTINGS_UPDATED:"Tarifa de energia atualizada",UNIT_ENERGY_SETTINGS_UPDATED:"Regime 24h/expediente da unidade atualizado",MACHINE_ENERGY_CALIBRATED:"Potência (W) da estação calibrada",MACHINE_CHASSIS_UPDATED:"Tipo de equipamento atualizado (Desktop/Notebook)",NETDEV_ENERGY_CALIBRATED:"Potência (W) do ativo calibrada",EXECUTIVE_REPORT_EXPORTED:"Relatório executivo exportado",POWER_SCHEDULE_CREATED:"Agenda de desligamento criada",POWER_SCHEDULE_UPDATED:"Agenda de desligamento atualizada",POWER_SCHEDULE_DELETED:"Agenda de desligamento removida",AGENT_POWER_SCHEDULED_SHUTDOWN:"Desligamento automático executado",AGENT_POWER_USER_DEFERRED:"Desligamento adiado pelo usuário",PRINT_QUEUE_ENTRY_DISMISSED:"Erro de fila de impressão excluído"};function ts(t){if(!t)return"—";const i=String(t).split(",")[0].trim().replace(/^::ffff:/i,"");return i?i==="::1"?"127.0.0.1":i:"—"}function ss(t){if(!t)return{};if(typeof t=="object"&&!Array.isArray(t))return t;if(typeof t=="string")try{const i=JSON.parse(t);return i&&typeof i=="object"?i:{}}catch{return{}}return{}}function Rt(t,i){const r=ss(t==null?void 0:t.details_json),R=[t==null?void 0:t.machine_ip,r==null?void 0:r.machine_ip,t!=null&&t.machine_id?i==null?void 0:i.get(Number(t.machine_id)):null];for(const D of R){const p=ts(D);if(p&&p!=="—"&&p!=="0.0.0.0"&&p!=="127.0.0.1")return p}return null}function lr(t){return!!(!t||t==="—"||t==="127.0.0.1"||t==="0.0.0.0"||t==="localhost"||/^10\./.test(t)||/^192\.168\./.test(t)||/^172\.(1[6-9]|2\d|3[0-1])\./.test(t))}function dr(t){return!t||t==="—"?"":t==="127.0.0.1"?"Localhost (VPS)":lr(t)?"Rede interna":"NAT / Internet"}function cr(t){const i=Math.max(0,Math.round(Number(t||0)));if(i<60)return`${i}s`;const r=Math.floor(i/60),R=i%60;return r<60?`${r}m ${R}s`:`${Math.floor(r/60)}h ${r%60}m`}function Ct(t=""){const i=String(t).toUpperCase();return i.startsWith("REMOTE_SESSION")||i.startsWith("REMOTE_RECORDING")||i==="REMOTE_PASSWORD_ROTATED"||i==="REMOTE_CONFIG_UPDATED"?{category:"REMOTE",color:"#0F766E",bg:"rgba(15, 118, 110, 0.12)"}:i.startsWith("SECURITY_")||i.startsWith("AUDIT_")||i.startsWith("ENDPOINT_POLICY")||i.startsWith("ENDPOINT_CATEGORY")||i.includes("FAILED")||i.includes("REVOKED")||i.includes("CONFLICT")||i.includes("ERROR")?i==="AUDIT_CHAIN_VERIFIED"||i==="AUDIT_LOG_EXPORTED"?{category:"SECURITY",color:"#0F766E",bg:"rgba(15, 118, 110, 0.11)"}:{category:"SECURITY",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"}:i.startsWith("REMOTE_TASK")||i.startsWith("AGENT_OTA")||i.startsWith("AGENT_POWER")||i==="MANUAL_TELEMETRY_REFRESH"||i.startsWith("AGENT_MESSAGE")?{category:"TASKS",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"}:i.startsWith("USER_")||i.startsWith("AUTH_")?{category:"USERS",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"}:{category:"INFRA",color:"#475569",bg:"rgba(100, 116, 139, 0.11)"}}function Lt(t,i=""){if(!t)return"—";let r=t;if(typeof t=="string")try{r=JSON.parse(t)}catch{return t.slice(0,160)}if(typeof r!="object"||r===null)return String(r);const R=String(i||"").toUpperCase();if(R==="REMOTE_SESSION_STARTED"){const p=[];return r.rustdesk_id&&p.push(`RustDesk ID ${r.rustdesk_id}`),r.reason?p.push(`Motivo: ${r.reason}`):p.push("Acesso remoto desassistido"),(r.unit_name||r.sector_name)&&p.push([r.unit_name,r.sector_name].filter(Boolean).join(" · ")),r.session_uuid&&p.push(`Sessão ${String(r.session_uuid).slice(0,8)}`),p.join(" · ")}if(R==="REMOTE_SESSION_ENDED"){const p=[];return r.duration_seconds!==void 0&&r.duration_seconds!==null&&p.push(`Duração: ${cr(r.duration_seconds)}`),r.ended_by==="RUSTDESK_CLOSED"?p.push("Encerrado ao fechar RustDesk"):r.ended_by==="DASHBOARD_OPERATOR"&&p.push("Encerrado pelo painel"),r.password_rotation_requested&&p.push("Rotação de senha solicitada"),(r.unit_name||r.sector_name)&&p.push([r.unit_name,r.sector_name].filter(Boolean).join(" · ")),p.join(" · ")||"Sessão remota encerrada"}if(R==="REMOTE_PASSWORD_ROTATED"){const p=[];return p.push(r.rotation_reason==="POST_SESSION"?"Nova senha aplicada após encerramento da sessão":"Nova senha criptografada aplicada na estação"),r.rustdesk_id&&p.push(`RustDesk ID ${r.rustdesk_id}`),(r.unit_name||r.sector_name)&&p.push([r.unit_name,r.sector_name].filter(Boolean).join(" · ")),(Number(r.unattended_ready)===1||r.unattended_ready===!0)&&p.push("Acesso desassistido pronto"),p.join(" · ")}if(R==="REMOTE_CONFIG_UPDATED"){const p=[];return r.server_host&&p.push(`Servidor ${r.server_host}`),r.default_access_mode&&p.push(`Modo: ${r.default_access_mode==="UNATTENDED"?"Desassistido":r.default_access_mode}`),r.recording_enabled!==void 0&&p.push(Number(r.recording_enabled)||r.recording_enabled===!0?`Gravação ativa (${r.recording_retention_days||30}d)`:"Gravação desativada"),p.push(Number(r.is_enabled)||r.is_enabled===!0?"Acesso ativo":"Acesso desativado"),p.join(" · ")}if(R==="REMOTE_RECORDING_VIEWED"){const p=["Reprodução auditada no player"];return r.session_operator_name&&p.push(`Sessão de ${r.session_operator_name}`),r.frame_count&&p.push(`${r.frame_count} quadro(s)`),r.session_uuid&&p.push(`Sessão ${String(r.session_uuid).slice(0,8)}`),p.join(" · ")}if(R==="REMOTE_RECORDING_EXPORTED"){const p=[`Exportação ${String(r.format||"webm").toUpperCase()}`];return r.frame_count&&p.push(`${r.frame_count} quadro(s)`),r.session_uuid&&p.push(`Sessão ${String(r.session_uuid).slice(0,8)}`),p.join(" · ")}if(R==="REMOTE_RECORDING_VERIFIED"){const f=[r.valid===!0||Number(r.valid)===1?"Selo SHA-256 + AES-256-GCM íntegro":"Divergência de integridade detectada"];return r.total_frames&&f.push(`${r.verified_frames||0}/${r.total_frames} quadros`),r.session_uuid&&f.push(`Sessão ${String(r.session_uuid).slice(0,8)}`),f.join(" · ")}if(R==="SECURITY_RECORDING_POLICY_WEAKENED")return r.summary?`Alerta anti-sabotagem: ${r.summary}`:Array.isArray(r.changes)&&r.changes.length>0?`Alerta anti-sabotagem: ${r.changes.map(p=>`${p.label||p.field}: ${p.before} → ${p.after}`).join(" | ")}`:"Alerta anti-sabotagem: redução de controle de auditoria remota";if(R==="AUDIT_CHAIN_VERIFIED"){const f=r.valid===!0||Number(r.valid)===1?`Cadeia HMAC-SHA-256 íntegra (${r.total_checked||0} registro(s) selado(s))`:`Quebra detectada no registro #${r.first_broken_id||"?"}`;return r.chain_head_hash?`${f} · Selo ${String(r.chain_head_hash).slice(0,14)}…`:f}if(R==="AUDIT_LOG_EXPORTED"){const f=[`Exportação forense ${String(r.format||"csv").toUpperCase()}`,`${r.row_count||0} registro(s)`];return r.export_sha256&&f.push(`SHA-256 ${String(r.export_sha256).slice(0,14)}…`),f.join(" · ")}if(R==="REMOTE_RECORDING_RECOMPRESS_TRIGGERED"){const p=Number(r.pending_frames_count||0),f=Number(r.pending_frames_mb||0).toFixed(1);return`Compactação MP4 H.264 sob demanda · ${p} vídeo(s) pendente(s) (${f} MB em quadros brutos)`}if(R==="REMOTE_RECORDING_PURGED")return`${r.reason==="STORAGE_QUOTA_FIFO"?"Limite de armazenamento (FIFO)":"Prazo de retenção vencido"} · Metadados e selo SHA-256 preservados${r.session_uuid?` · Sessão ${String(r.session_uuid).slice(0,8)}`:""}`;if(r.task_title&&r.output_summary)return`${r.task_title} (${r.status||"OK"}): ${String(r.output_summary).slice(0,160)}`;if(r.task_title&&r.task_code)return`${r.task_title} (${r.task_code}) · ${r.task_id||""}`.replace(/\s*·\s*$/,"");const D=Object.entries(r).filter(([,p])=>p!=null&&p!=="").slice(0,5).map(([p,f])=>{const b=typeof f=="object"?JSON.stringify(f):String(f);return`${p}: ${b}`});return D.length>0?D.join(" · "):"—"}function mr({token:t,units:i=[],allMachines:r=[],alerts:R=[],networkAlerts:D=[],currentUser:p,latestAuditEvent:f=null,auditTargetRequest:b=null,onConsumeAuditTarget:ee=null,energySyncNonce:C=0,unseenAlertsCount:de=0,onMarkAlertsSeen:te,onOpenMachineInMap:G,onOpenEnergySettings:$e,onOpenPowerSchedules:N,onRefreshFleet:xe}){var js;const j=(p==null?void 0:p.role)==="ADMIN_N2",ce=(p==null?void 0:p.role)==="DEMO",[O,A]=d.useState(()=>j&&(b!=null&&b.machineId)?"AUDIT":"ALERTS"),[ae,J]=d.useState(""),[x,ie]=d.useState("ALL"),[Y,se]=d.useState("ALL"),[re,he]=d.useState("ALL"),[k,$]=d.useState("ALL"),[F,H]=d.useState(()=>{try{return window.localStorage.getItem("pulso_alerts_view_mode")||"GROUPED"}catch{return"GROUPED"}}),[X,He]=d.useState({});d.useEffect(()=>{try{window.localStorage.setItem("pulso_alerts_view_mode",F)}catch{}},[F]);const[B,ge]=d.useState([]),[ne,Ie]=d.useState(0),[Pe,we]=d.useState(!1),[l,E]=d.useState(null),[oe,le]=d.useState(0),[Xe,Qe]=d.useState(!1),[a,w]=d.useState(!1),[L,v]=d.useState(""),[y,pe]=d.useState(""),[S,Je]=d.useState(""),[V,Oe]=d.useState("ALL"),[M,Me]=d.useState(()=>j&&(b!=null&&b.machineId)?String(b.machineId):"ALL"),[ze,Fe]=d.useState(()=>j&&(b!=null&&b.machineId)?b:null),[Ot,Os]=d.useState([]),[ke,is]=d.useState("ALL"),[je,mt]=d.useState(""),[Ee,ut]=d.useState(""),[Ms,xt]=d.useState("ALL"),[Mt,ns]=d.useState(!1),[ye,gt]=d.useState(null),[Ve,ls]=d.useState(!1),[ds,ft]=d.useState(""),[zs,bt]=d.useState(!1),[zt,cs]=d.useState(!1),[hs,Ye]=d.useState(""),[ps,Ze]=d.useState([]),[ms,us]=d.useState(null),Be=1e4,xs=Math.max(ne,B.length),Ft=Math.min(xs,Be),_t=d.useRef(0),et=d.useRef(new Set),Bt=d.useRef(null),gs=100,tt=d.useCallback(s=>{if(!s||s==="ALL")return{userId:null,actorEmail:""};if(s.startsWith("id:")){const o=Number(s.slice(3));return{userId:Number.isFinite(o)&&o>0?o:null,actorEmail:""}}return s.startsWith("email:")?{userId:null,actorEmail:s.slice(6).trim().toLowerCase()}:{userId:null,actorEmail:""}},[]),Fs=d.useCallback(s=>{if(xt(s),s==="ALL"){mt(""),ut("");return}const o=new Date,n=_=>`${_.getFullYear()}-${String(_.getMonth()+1).padStart(2,"0")}-${String(_.getDate()).padStart(2,"0")}`,c=n(o),u=new Date(o);s==="7D"?u.setDate(u.getDate()-6):s==="30D"&&u.setDate(u.getDate()-29),mt(n(u)),ut(c)},[]),Ut=d.useCallback(async()=>{if(!(!t||!j))try{const s=await Ae.getAuditActors(t);Array.isArray(s==null?void 0:s.actors)&&Os(pt(s.actors,o=>o.name))}catch{}},[t,j]);d.useEffect(()=>{j&&Ut()},[j,Ut]),d.useEffect(()=>{!j||!(b!=null&&b.machineId)||(A("AUDIT"),Me(String(b.machineId)),Fe(b),is("ALL"),mt(""),ut(""),xt("ALL"),Oe("ALL"),pe(""),Je(""),ee==null||ee())},[j,b,ee]);const Bs=d.useMemo(()=>{const s=new Map;for(const n of i||[])n!=null&&n.id&&s.set(Number(n.id),g(n.name||`Unidade #${n.id}`));const o=new Map;for(const n of r||[]){if(!(n!=null&&n.id))continue;const c=s.get(Number(n.unit_id))||g(n.unit_name||"Sem unidade");o.has(c)||o.set(c,[]),o.get(c).push(n)}return Array.from(o.entries()).sort(([n],[c])=>Ds(n,c)).map(([n,c])=>({unitName:n,machines:pt(c,u=>u.hostname||"")}))},[i,r]),Z=d.useMemo(()=>{if(M==="ALL")return null;const s=Number(M),o=(r||[]).find(n=>Number(n.id)===s);return o||(ze&&Number(ze.machineId)===s?{id:s,hostname:ze.hostname||`Estação #${s}`,ip_address:ze.ipAddress||"",unit_name:ze.unitName||"",sector_name:ze.sectorName||""}:{id:s,hostname:`Estação #${s}`,ip_address:"",unit_name:"",sector_name:""})},[M,r,ze]),Wt=d.useMemo(()=>M==="ALL"?null:(r||[]).find(s=>Number(s.id)===Number(M)&&!Number(s.is_revoked))||null,[M,r]),Us=!!(Z&&Number(Z.is_revoked)),Gt=d.useCallback((s,o)=>{const n=r||[];let c=s!=null&&s.machine_id&&n.find(I=>Number(I.id)===Number(s.machine_id))||null;if(!c&&o&&o!=="—"){const I=String(o).trim().toLowerCase();c=n.find(h=>!Number(h.is_revoked)&&String(h.hostname||"").trim().toLowerCase()===I)||n.find(h=>String(h.hostname||"").trim().toLowerCase()===I)||null}const u=!!(c&&Number(c.is_revoked));return{machine:c,isActive:!!(c&&!u),isRevoked:u}},[r]),Ws=d.useCallback((s,o)=>{var n;Ye(""),s!=null&&s.machine_id?(Me(String(s.machine_id)),Fe({machineId:Number(s.machine_id),hostname:o&&o!=="—"?o:`Estação #${s.machine_id}`})):o&&o!=="—"&&(Me("ALL"),Fe(null),pe(o)),(n=Bt.current)==null||n.scrollIntoView({behavior:"smooth",block:"nearest"})},[]),Gs=d.useCallback((s,o)=>{var I;const{machine:n,isActive:c,isRevoked:u}=Gt(s,o);if(c&&G){Ye(""),G(n);return}const _=g(o||`Estação #${(s==null?void 0:s.machine_id)||""}`);Ye(u?`A estação ${_} está em Inventário → Revogados (oculta do Mapa 3D). Exibindo os logs dela abaixo.`:`A estação ${_} não está mais cadastrada no painel. Exibindo os logs históricos abaixo.`),s!=null&&s.machine_id?(Me(String(s.machine_id)),Fe({machineId:Number(s.machine_id),hostname:_})):o&&o!=="—"&&(Me("ALL"),Fe(null),pe(o)),(I=Bt.current)==null||I.scrollIntoView({behavior:"smooth",block:"nearest"})},[Gt,G]);d.useEffect(()=>{const s=setTimeout(()=>{Je(y.trim())},220);return()=>clearTimeout(s)},[y]);const Ke=d.useMemo(()=>{const s=new Map;for(const o of r||[])o!=null&&o.id&&(o!=null&&o.ip_address)&&s.set(Number(o.id),o.ip_address);return s},[r]),Ue=p!=null&&p.id?`rmm.lastSeenAuditId.${p.id}`:"rmm.lastSeenAuditId.anon",[Se,jt]=d.useState(()=>{try{const s=window.localStorage.getItem(Ue),o=Number(s);return Number.isFinite(o)&&o>0?o:null}catch{return null}});d.useEffect(()=>{try{const s=window.localStorage.getItem(Ue),o=Number(s);jt(Number.isFinite(o)&&o>0?o:null),Ze([])}catch{jt(null),Ze([])}},[Ue]);const Re=d.useMemo(()=>{const s=B.reduce((o,n)=>Math.max(o,Number(n.id||0)),0);return Math.max(s,Number(oe||0))},[B,oe]);d.useEffect(()=>{if(!(!j||Re<=0)&&Se===null){jt(Re),Ze([]);try{window.localStorage.setItem(Ue,String(Re))}catch{}}},[j,Re,Se,Ue]),d.useEffect(()=>{if(!(!j||O!=="AUDIT"||Re<=0)&&(Ze([]),Se===null||Re>Se)){jt(Re);try{window.localStorage.setItem(Ue,String(Re))}catch{}}},[j,O,Re,Se,Ue]);const fs=d.useMemo(()=>{if(!j||O==="AUDIT"||Se===null)return 0;const s=new Set;for(const o of ps)Number(o)>Se&&s.add(Number(o));if(V==="ALL"&&!S&&M==="ALL")for(const o of B){const n=Number(o.id||0);n>Se&&s.add(n)}return s.size>0?s.size:oe>Se?1:0},[j,O,Se,ps,B,V,S,M,oe]);d.useEffect(()=>{O==="ALERTS"&&de>0&&te&&te()},[O,de,te]);const Ne=d.useCallback(async({silent:s=!1,append:o=!1,offset:n=0}={})=>{if(!t||!j)return;const c=++_t.current;o?w(!0):s||Qe(!0),v("");try{const u=M!=="ALL"?Number(M):null,{userId:_,actorEmail:I}=tt(ke),h=await Ae.getAuditLogs(t,{category:V,q:S,machineId:Number.isFinite(u)&&u>0?u:null,userId:_,actorEmail:I,dateFrom:je,dateTo:Ee,limit:gs,offset:n});if(c!==_t.current)return;const P=Array.isArray(h==null?void 0:h.logs)?h.logs:[],K=typeof(h==null?void 0:h.total)=="number"?h.total:P.length;o?ge(z=>{const Q=new Set(z.map(Te=>Number(Te.id))),me=[...z,...P.filter(Te=>!Q.has(Number(Te.id)))];return we(me.length<K),me}):s&&n===0?ge(z=>{const Q=new Set(P.map(Yt=>Number(Yt.id))),me=z.filter(Yt=>!Q.has(Number(Yt.id))),Te=[...P,...me];return we(Te.length<K),Te}):(ge(P),we(!!((h==null?void 0:h.has_more)??P.length<K))),Ie(K),h!=null&&h.category_counts&&E(h.category_counts);const We=Number((h==null?void 0:h.latest_global_id)||0);We>0&&le(z=>Math.max(z,We))}catch(u){c===_t.current&&v((u==null?void 0:u.message)||"Não foi possível carregar a trilha de auditoria.")}finally{c===_t.current&&(o?w(!1):s||Qe(!1))}},[t,j,V,S,M,ke,je,Ee,tt]);d.useEffect(()=>{j&&Ne({silent:!1,append:!1,offset:0})},[j,Ne]),d.useEffect(()=>{if(!j||O!=="AUDIT")return;const s=setInterval(()=>{Ne({silent:!0,append:!1,offset:0})},1e4);return()=>clearInterval(s)},[j,O,Ne]),d.useEffect(()=>{if(!j||!f||!f.id)return;const s=Number(f.id);if(!s)return;le(z=>Math.max(z,s));const o=M!=="ALL"?Number(M):null,{userId:n,actorEmail:c}=tt(ke),u=new Date(f.created_at||Date.now()),_=Number.isNaN(u.getTime())?"":`${u.getFullYear()}-${String(u.getMonth()+1).padStart(2,"0")}-${String(u.getDate()).padStart(2,"0")}`,I=(!o||Number(f.machine_id)===o)&&(!n||Number(f.user_id)===n)&&(!c||String(f.user_email||f.actor_email||"").toLowerCase()===c)&&(!je||_&&_>=je)&&(!Ee||_&&_<=Ee);if(!et.current.has(s)){if(et.current.add(s),et.current.size>500){const z=et.current.values().next().value;et.current.delete(z)}if(O!=="AUDIT"&&Ze(z=>z.includes(s)?z:[...z,s]),I){const z=Ct(f.action_type).category;E(Q=>{if(!Q)return Q;const me={...Q,ALL:Number(Q.ALL||0)+1};return z==="REMOTE"?(me.REMOTE=Number(Q.REMOTE||0)+1,me.TASKS=Number(Q.TASKS||0)+1):me[z]!==void 0&&(me[z]=Number(Q[z]||0)+1),me})}}if(!I)return;const P=Ct(f.action_type);if(!(V==="ALL"||(V==="TASKS"?P.category==="TASKS"||P.category==="REMOTE":P.category===V)))return;const We=S.toLowerCase();if(We){const z=Rt(f,Ke),Q=typeof f.details_json=="string"?f.details_json:JSON.stringify(f.details_json||{});if(![f.action_type,kt[f.action_type]||"",f.user_name,f.user_email,f.machine_hostname,z,f.ip_address,Lt(f.details_json,f.action_type),Q].map(Te=>g(String(Te||"")).toLowerCase()).join(" ").includes(We))return}ge(z=>z.some(Q=>Number(Q.id)===s)?z:(Ie(Q=>Q+1),[f,...z]))},[j,f,O,V,S,M,ke,je,Ee,tt,Ke]);const bs=d.useMemo(()=>{const s=Date.now(),o=r.map(c=>{const u=c.health_status==="OFFLINE",_=c.last_seen_at?Math.max(0,Math.floor((s-new Date(c.last_seen_at).getTime())/1e3)):0,I=Math.max(0,Math.floor(Number(c.idle_seconds||0))),h=u?_:I;return h<86400||R.some(K=>Number(K.machine_id)===Number(c.id)&&K.metric_name==="INACTIVITY_24H"&&K.status!=="RESOLVED")?null:{id:`live-inact-${c.id}`,machine_id:c.id,unit_id:c.unit_id,hostname:c.hostname,unit_name:c.unit_name||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"OPEN",message:u?`Estação sem comunicação há mais de 24h (${Math.floor(h/3600)}h).`:`Estação ligada sem interação há mais de 24h (${Math.floor(h/3600)}h).`,created_at:c.last_seen_at||new Date().toISOString()}}).filter(Boolean),n=(D||[]).map(c=>({id:`net-${c.id}`,machine_id:null,network_device_id:c.device_id,unit_id:c.unit_id,hostname:`${c.device_name||"Ativo de Rede"} (${c.device_ip||"LAN"})`,unit_name:c.unit_name||"",severity:c.severity==="OFFLINE"?"CRITICAL":c.severity||"WARNING",metric_name:c.alert_type||"NETWORK_DEVICE",status:c.status||"OPEN",message:c.message,created_at:c.opened_at||new Date().toISOString(),external_ticket_id:c.external_ticket_id||null,is_network_device:!0}));return[...o,...n,...R]},[r,R,D]),st=d.useMemo(()=>{const s=ae.trim().toLowerCase();return bs.filter(o=>{if(k!=="ALL"){const n=r.find(u=>Number(u.id)===Number(o.machine_id)),c=o.unit_id||(n==null?void 0:n.unit_id);if(Number(c)!==Number(k))return!1}return!(s&&![o.hostname,o.unit_name,o.message,o.metric_name,ct(o.metric_name),o.status].map(c=>g(String(c||"")).toLowerCase()).join(" ").includes(s))})},[bs,k,ae,r]),Et=d.useMemo(()=>{let s=0,o=0,n=0,c=0;for(const u of st)u.status==="RESOLVED"?c+=1:(s+=1,u.severity==="CRITICAL"&&(o+=1),u.metric_name==="INACTIVITY_24H"&&(n+=1));return{open:s,critical:o,inactivity:n,resolved:c,total:st.length}},[st]),qe=d.useMemo(()=>st.filter(s=>!(x!=="ALL"&&s.severity!==x||Y==="OPEN"&&s.status==="RESOLVED"||Y==="RESOLVED"&&s.status!=="RESOLVED"||re==="INACTIVITY_24H"&&s.metric_name!=="INACTIVITY_24H")),[st,x,Y,re]),Ht=d.useMemo(()=>{const s=new Map;for(const n of qe){const c=n.machine_id?`m:${Number(n.machine_id)}`:n.network_device_id?`nd:${Number(n.network_device_id)}`:`h:${String(n.hostname||n.id)}`;s.has(c)||s.set(c,{key:c,machine_id:n.machine_id||null,is_network_device:!!n.is_network_device,hostname:n.hostname||`PC #${n.machine_id}`,unit_name:n.unit_name||"",items:[],openCount:0,criticalCount:0,latestAt:0,topSeverity:"WARNING",latestItem:n});const u=s.get(c);u.items.push(n);const _=Date.parse(n.triggered_at||n.created_at||"")||0;_>=u.latestAt&&(u.latestAt=_,u.latestItem=n),n.status!=="RESOLVED"?(u.openCount+=1,n.severity==="CRITICAL"&&(u.criticalCount+=1,u.topSeverity="CRITICAL")):u.openCount===0&&n.severity==="CRITICAL"&&(u.topSeverity="CRITICAL")}return[...s.values()].map(n=>({...n,items:[...n.items].sort((c,u)=>(Date.parse(u.triggered_at||u.created_at||"")||0)-(Date.parse(c.triggered_at||c.created_at||"")||0))})).sort((n,c)=>c.criticalCount>0!=n.criticalCount>0?c.criticalCount>0?1:-1:c.openCount>0!=n.openCount>0?c.openCount>0?1:-1:c.latestAt-n.latestAt)},[qe]),Hs=!!ae.trim()||x!=="ALL"||Y!=="ALL"||k!=="ALL"||re!=="ALL",Vs=()=>{J(""),ie("ALL"),se("ALL"),$("ALL"),he("ALL")},Vt=d.useMemo(()=>B.filter(s=>s.action_type==="AGENT_AUTH_FAILED").length,[B]),fe=d.useMemo(()=>{const s=y.trim().toLowerCase(),o=M!=="ALL"?Number(M):null;return B.filter(n=>{if(zt&&V==="ALL"&&n.action_type==="AGENT_AUTH_FAILED"||o&&Number(n.machine_id)!==o)return!1;const c=Ct(n.action_type);if(V!=="ALL"){if(V==="TASKS"){if(c.category!=="TASKS"&&c.category!=="REMOTE")return!1}else if(c.category!==V)return!1}if(s){const u=Rt(n,Ke),_=typeof n.details_json=="string"?n.details_json:JSON.stringify(n.details_json||{});if(![n.action_type,kt[n.action_type]||"",n.user_name,n.user_email,n.machine_hostname,u,n.ip_address,Lt(n.details_json,n.action_type),_].map(h=>g(String(h||"")).toLowerCase()).join(" ").includes(s))return!1}return!0})},[B,V,y,M,Ke,zt]);async function Ys(){if(!(!t||!j||Mt)){ns(!0),v("");try{const s=await Ae.verifyAuditChain(t);gt((s==null?void 0:s.verification)||null),Ne({silent:!0,append:!1,offset:0})}catch(s){gt({valid:!1,broken_reason:(s==null?void 0:s.message)||"Erro ao verificar a cadeia criptográfica de auditoria."})}finally{ns(!1)}}}async function Ks(){if(!(!t||!j||Ve)){ls(!0),v(""),ft("");try{const s=M!=="ALL"?Number(M):null,{userId:o,actorEmail:n}=tt(ke),{blob:c,filename:u,sha256:_}=await Ae.exportAuditLogsCsv(t,{category:V,q:S,machineId:Number.isFinite(s)&&s>0?s:null,userId:o,actorEmail:n,dateFrom:je,dateTo:Ee}),I=window.URL.createObjectURL(c),h=document.createElement("a");h.href=I,h.download=u,document.body.appendChild(h),h.click(),h.remove(),setTimeout(()=>window.URL.revokeObjectURL(I),4e3),ft(_?`CSV forense baixado e auditado · SHA-256: ${_.slice(0,18)}…`:"CSV forense baixado e auditado."),setTimeout(()=>ft(""),7e3),Ne({silent:!0,append:!1,offset:0})}catch(s){v((s==null?void 0:s.message)||"Falha ao exportar CSV forense.")}finally{ls(!1)}}}async function qs(){if(!t||!j||fe.length===0)return;const s=h=>String(h??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");let o=ye;if(!o)try{const h=await Ae.verifyAuditChain(t);o=(h==null?void 0:h.verification)||null,o&&gt(o)}catch{}const n=[];if(Z&&n.push(`Estação: ${g(Z.hostname)}`),ke!=="ALL"){const h=Ot.find(P=>P.key===ke);h&&n.push(`Operador: ${g(h.name)}`)}(je||Ee)&&n.push(`Período: ${je||"Início"} até ${Ee||"Hoje"}`),V!=="ALL"&&n.push(`Categoria: ${V}`),y.trim()&&n.push(`Busca: "${y.trim()}"`);const c=fe.map(h=>{const P=ss(h.details_json),K=Rt(h,Ke),We=h.machine_hostname||(P==null?void 0:P.hostname)||"—",z=g(h.user_name||h.actor_name||(P==null?void 0:P.operator_name)||"Sistema / Agente"),Q=kt[h.action_type]||h.action_type,me=g(Lt(h.details_json,h.action_type));return`<tr>
          <td class="mono">${s(ht(h.created_at))}</td>
          <td><strong>${s(Q)}</strong><div class="sub">${s(h.action_type)}</div></td>
          <td>${s(z)}${h.user_email?`<div class="sub">${s(h.user_email)}</div>`:""}</td>
          <td class="mono">${s(We)}${K?`<div class="sub">LAN ${s(K)}</div>`:""}</td>
          <td class="mono">${s(ts(h.ip_address))}</td>
          <td>${s(me)}</td>
        </tr>`}).join(""),u=`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8" />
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
        <div><strong>Filtros aplicados:</strong> ${s(n.length?n.join(" · "):"Todos os registros")} · <strong>Exibidos:</strong> ${fe.length} de ${Math.max(ne,fe.length)}</div>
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
      </body></html>`,_=window.open("","_blank","width=1100,height=780");_&&(_.document.open(),_.document.write(u),_.document.close(),setTimeout(()=>{try{_.focus(),_.print()}catch{}},250));const I=M!=="ALL"?Number(M):null;await Ae.auditReportPrint(t,{machine_id:Number.isFinite(I)&&I>0?I:null,row_count:fe.length,chain_head_hash:(o==null?void 0:o.chain_head_hash)||null,filters:{category:V,machine_id:I,actor:ke,date_from:je||null,date_to:Ee||null,q:y.trim()||null}}).catch(()=>{}),Ne({silent:!0,append:!1,offset:0})}function _s(s){const o=r.find(n=>Number(n.id)===Number(s.machine_id));o&&(G==null||G(o))}return e.jsxs(Oa,{children:[e.jsxs(Ma,{children:[e.jsxs("div",{children:[e.jsx("h1",{children:"Monitoramento e auditoria"}),e.jsx("p",{children:"Acompanhamento de incidentes da frota e trilha auditável de ações remotas, acessos e segurança."})]}),e.jsx("div",{style:{display:"inline-flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:e.jsxs(Ge,{type:"button",onClick:()=>{xe==null||xe(),j&&(Ne(),Ut())},children:[e.jsx(rs,{size:14}),e.jsx("span",{children:"Atualizar"})]})})]}),e.jsxs(za,{children:[e.jsxs($t,{type:"button","data-monitoring-tab":"ALERTS",$active:O==="ALERTS",onClick:()=>A("ALERTS"),children:[e.jsx("span",{children:"Alertas da frota"}),de>0&&e.jsx("span",{className:"t-badge","data-alerts-unseen-badge":"true",children:de})]}),e.jsxs($t,{type:"button","data-monitoring-tab":"ENERGY",$active:O==="ENERGY",onClick:()=>A("ENERGY"),children:[e.jsx(Pt,{size:13}),e.jsx("span",{children:"Consumo de Energia"})]}),!ce&&e.jsxs($t,{type:"button","data-monitoring-tab":"REPORTS",$active:O==="REPORTS",onClick:()=>A("REPORTS"),children:[e.jsx(es,{size:13}),e.jsx("span",{children:"Relatórios"})]}),j&&e.jsxs($t,{type:"button","data-monitoring-tab":"AUDIT",$active:O==="AUDIT",onClick:()=>A("AUDIT"),children:[e.jsx("span",{children:"Trilha de auditoria"}),fs>0&&e.jsx("span",{className:"t-badge","data-audit-unseen-badge":"true",children:fs})]})]}),O==="REPORTS"&&!ce?e.jsx(Pa,{token:t,units:i}):O==="ENERGY"?e.jsx(_a,{token:t,units:i,currentUser:p,energySyncNonce:C,onOpenMachineInMap:s=>{const o=r.find(n=>Number(n.id)===Number(s));o&&G&&G(o)},onOpenEnergySettings:$e,onOpenPowerSchedules:N}):O==="ALERTS"?e.jsxs(e.Fragment,{children:[e.jsxs(ws,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(Qt,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alertas",placeholder:"Buscar estação, unidade, métrica ou mensagem...",value:ae,onChange:s=>J(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por severidade",value:x,onChange:s=>ie(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas severidades"}),e.jsx("option",{value:"CRITICAL",children:"Crítico"}),e.jsx("option",{value:"WARNING",children:"Atenção"})]}),e.jsxs("select",{"aria-label":"Filtrar por situação",value:Y,onChange:s=>se(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas situações"}),e.jsx("option",{value:"OPEN",children:"Abertos"}),e.jsx("option",{value:"RESOLVED",children:"Resolvidos"})]}),e.jsxs("select",{"aria-label":"Filtrar alertas por unidade",value:k,onChange:s=>$(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),pt(i,s=>s.name).map(s=>e.jsx("option",{value:String(s.id),children:g(s.name)},s.id))]}),e.jsxs(Ba,{role:"group","aria-label":"Modo de visualização dos alertas",children:[e.jsx("button",{type:"button","data-active":F==="GROUPED",onClick:()=>H("GROUPED"),children:"Agrupados"}),e.jsx("button",{type:"button","data-active":F==="LIST",onClick:()=>H("LIST"),children:"Lista"})]})]}),Hs&&e.jsxs(Ua,{"aria-label":"Filtros ativos de alertas",children:[e.jsxs("div",{className:"afs-left",children:[k!=="ALL"&&e.jsxs(dt,{type:"button",onClick:()=>$("ALL"),title:"Remover filtro de unidade",children:[e.jsxs("span",{children:["Unidade:"," ",g(((js=i.find(s=>String(s.id)===String(k)))==null?void 0:js.name)||k)]}),e.jsx(Ce,{size:11})]}),x!=="ALL"&&e.jsxs(dt,{type:"button",onClick:()=>ie("ALL"),title:"Remover filtro de severidade",children:[e.jsxs("span",{children:["Severidade: ",x==="CRITICAL"?"Crítico":"Atenção"]}),e.jsx(Ce,{size:11})]}),Y!=="ALL"&&e.jsxs(dt,{type:"button",onClick:()=>se("ALL"),title:"Remover filtro de situação",children:[e.jsxs("span",{children:["Situação: ",Y==="OPEN"?"Abertos":"Resolvidos"]}),e.jsx(Ce,{size:11})]}),re!=="ALL"&&e.jsxs(dt,{type:"button",onClick:()=>he("ALL"),title:"Remover filtro de métrica",children:[e.jsxs("span",{children:["Métrica: ",ct(re)]}),e.jsx(Ce,{size:11})]}),ae.trim()&&e.jsxs(dt,{type:"button",onClick:()=>J(""),title:"Limpar busca",children:[e.jsxs("span",{children:["Busca: “",ae.trim(),"”"]}),e.jsx(Ce,{size:11})]})]}),e.jsxs("div",{className:"afs-right",children:[e.jsxs("span",{children:["Exibindo ",e.jsx("strong",{children:qe.length})," ",qe.length===1?"alerta":"alertas"," em"," ",e.jsx("strong",{children:Ht.length})," ",Ht.length===1?"estação":"estações"]}),e.jsx("button",{type:"button",className:"afs-clear",onClick:Vs,children:"Limpar filtros"})]})]}),e.jsxs(Fa,{"aria-label":"Resumo operacional de alertas",children:[e.jsxs(wt,{type:"button",$color:"#B45309",$active:Y==="OPEN"&&x==="ALL"&&re==="ALL",onClick:()=>{Y==="OPEN"&&x==="ALL"&&re==="ALL"?se("ALL"):(se("OPEN"),ie("ALL"),he("ALL"))},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Alertas ativos"]}),e.jsx("span",{className:"k-val",children:Et.open})]}),e.jsxs(wt,{type:"button",$color:"#C81E1E",$active:Y==="OPEN"&&x==="CRITICAL"&&re==="ALL",onClick:()=>{Y==="OPEN"&&x==="CRITICAL"&&re==="ALL"?(se("ALL"),ie("ALL")):(se("OPEN"),ie("CRITICAL"),he("ALL"))},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Críticos abertos"]}),e.jsx("span",{className:"k-val",children:Et.critical})]}),e.jsxs(wt,{type:"button",$color:"#B45309",$active:re==="INACTIVITY_24H",onClick:()=>{re==="INACTIVITY_24H"?(he("ALL"),se("ALL")):(se("OPEN"),ie("ALL"),he("INACTIVITY_24H"))},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Inatividade >24h"]}),e.jsx("span",{className:"k-val",children:Et.inactivity})]}),e.jsxs(wt,{type:"button",$color:"#2D6A4F",$active:Y==="RESOLVED",onClick:()=>{Y==="RESOLVED"?se("ALL"):(se("RESOLVED"),ie("ALL"),he("ALL"))},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Resolvidos"]}),e.jsx("span",{className:"k-val",children:Et.resolved})]})]}),e.jsx(Rs,{children:e.jsx(Cs,{children:qe.length===0?e.jsx(Xt,{children:"Nenhum alerta encontrado para os filtros selecionados."}):F==="GROUPED"?e.jsxs(qt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Severidade"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Ocorrência mais recente"}),e.jsx("th",{children:"Situação"}),e.jsx("th",{children:"Registro"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:Ht.map(s=>{const o=s.topSeverity==="CRITICAL",n=s.openCount===0,c=s.latestItem,u=!!X[s.key],_=s.items.length>1,I=()=>He(h=>({...h,[s.key]:!h[s.key]}));return e.jsxs(sa.Fragment,{children:[e.jsxs("tr",{"data-alert-group-row":s.key,style:{cursor:_?"pointer":"default"},onClick:_?I:void 0,children:[e.jsx("td",{children:e.jsx(Le,{$bg:o?"rgba(200,30,30,0.10)":"rgba(180,83,9,0.11)",$color:o?"#C81E1E":"#B45309",children:o?"Crítico":"Atenção"})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:g(s.hostname)}),e.jsx("div",{className:"sub",children:g(s.unit_name||"—")})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:500},children:g(c.message)}),e.jsxs("div",{className:"sub",style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx("span",{children:ct(c.metric_name)}),c.external_ticket_id&&e.jsxs("span",{children:["· Chamado #",c.external_ticket_id]}),_&&e.jsxs(Le,{$bg:"rgba(30, 36, 32, 0.07)",$color:"#334155",style:{fontSize:"0.67rem",padding:"1px 6px"},children:["+",s.items.length-1," ",s.items.length-1===1?"ocorrência":"ocorrências"]})]})]}),e.jsx("td",{children:e.jsx(Le,{$bg:n?"rgba(45,106,79,0.10)":"rgba(180,83,9,0.11)",$color:n?"#2D6A4F":"#B45309",children:n?"Resolvido":s.openCount>1?`${s.openCount} abertos`:c.metric_name==="INACTIVITY_24H"?"Inativo >24h":c.status||"Aberto"})}),e.jsx("td",{className:"mono",children:ht(c.triggered_at||c.created_at)}),e.jsx("td",{onClick:h=>h.stopPropagation(),children:e.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[_&&e.jsxs(ue,{type:"button",onClick:I,title:u?"Recolher ocorrências":"Expandir todas as ocorrências desta estação",children:[u?e.jsx(aa,{size:12}):e.jsx(ra,{size:12}),e.jsxs("span",{children:["Detalhes (",s.items.length,")"]})]}),s.machine_id?e.jsxs(ue,{type:"button",onClick:()=>_s(c),title:"Abrir estação afetada no mapa",children:[e.jsx(Tt,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}):_?null:"—"]})})]}),_&&u&&e.jsx("tr",{"data-alert-group-expanded":"true",children:e.jsx("td",{colSpan:6,style:{padding:0},children:e.jsx(Wa,{children:s.items.map(h=>{const P=h.severity==="CRITICAL",K=h.status==="RESOLVED";return e.jsxs("div",{className:"ag-row",children:[e.jsx("div",{children:e.jsx(Le,{$bg:P?"rgba(200,30,30,0.10)":"rgba(180,83,9,0.11)",$color:P?"#C81E1E":"#B45309",children:P?"Crítico":"Atenção"})}),e.jsxs("div",{children:[e.jsx("div",{className:"ag-msg",children:g(h.message)}),e.jsxs("div",{className:"ag-metric",children:[ct(h.metric_name),h.external_ticket_id?` · Chamado #${h.external_ticket_id}`:""]})]}),e.jsx("div",{children:e.jsx(Le,{$bg:K?"rgba(45,106,79,0.10)":"rgba(180,83,9,0.11)",$color:K?"#2D6A4F":"#B45309",children:K?"Resolvido":h.metric_name==="INACTIVITY_24H"?"Inativo >24h":h.status||"Aberto"})}),e.jsx("div",{className:"ag-time",children:ht(h.triggered_at||h.created_at)})]},h.id||h.incident_key)})})})})]},s.key)})})]}):e.jsxs(qt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Severidade"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Ocorrência"}),e.jsx("th",{children:"Situação"}),e.jsx("th",{children:"Registro"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:qe.map(s=>{const o=s.severity==="CRITICAL",n=s.status==="RESOLVED";return e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx(Le,{$bg:o?"rgba(200,30,30,0.10)":"rgba(180,83,9,0.11)",$color:o?"#C81E1E":"#B45309",children:o?"Crítico":"Atenção"})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:g(s.hostname||`PC #${s.machine_id}`)}),e.jsx("div",{className:"sub",children:g(s.unit_name||"—")})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:500},children:g(s.message)}),e.jsxs("div",{className:"sub",children:[ct(s.metric_name),s.external_ticket_id?` · Chamado #${s.external_ticket_id}`:""]})]}),e.jsx("td",{children:e.jsx(Le,{$bg:n?"rgba(45,106,79,0.10)":"rgba(180,83,9,0.11)",$color:n?"#2D6A4F":"#B45309",children:n?"Resolvido":s.metric_name==="INACTIVITY_24H"?"Inativo >24h":s.status||"Aberto"})}),e.jsx("td",{className:"mono",children:ht(s.triggered_at||s.created_at)}),e.jsx("td",{children:s.machine_id?e.jsxs(ue,{type:"button",onClick:()=>_s(s),title:"Abrir estação afetada no mapa",children:[e.jsx(Tt,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}):"—"})]},s.id||s.incident_key)})})]})})})]}):e.jsxs(e.Fragment,{children:[j&&e.jsxs(tr,{children:[e.jsxs("span",{className:"aat-info",children:["Trilha imutável (HMAC-SHA-256) ·"," ",e.jsx("strong",{children:xs.toLocaleString("pt-BR")})," registro(s) no filtro atual",ne>Be?` (CSV limitado aos ${Be.toLocaleString("pt-BR")} mais recentes)`:""]}),e.jsxs("div",{className:"aat-btns",children:[e.jsxs(Ge,{type:"button","data-audit-verify-chain-btn":"true",onClick:Ys,disabled:Mt,title:"Verificar integridade criptográfica HMAC-SHA-256 de toda a trilha de auditoria",children:[e.jsx(Zt,{size:14}),e.jsx("span",{children:Mt?"Verificando...":"Verificar integridade"})]}),e.jsxs(Ge,{type:"button","data-audit-print-report-btn":"true",onClick:qs,disabled:fe.length===0,title:"Gerar Relatório Forense imprimível (PDF) com selo de integridade",children:[e.jsx(es,{size:14}),e.jsx("span",{children:"Relatório (PDF)"})]}),e.jsxs(Ge,{type:"button","data-audit-export-csv-btn":"true",onClick:()=>bt(!0),disabled:Ft===0||Ve,title:ne>Be?`Exportar os ${Be.toLocaleString("pt-BR")} registros mais recentes (limite do servidor) com selo SHA-256`:"Exportar CSV do servidor com selo SHA-256 (auditado)",children:[e.jsx(Dt,{size:14}),e.jsx("span",{children:Ve?"Exportando...":`Exportar CSV (${Ft.toLocaleString("pt-BR")})`})]})]})]}),e.jsxs(ws,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(Qt,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar na trilha de auditoria",placeholder:"Buscar evento, operador, estação, IP (LAN/WAN) ou detalhes...",value:y,onChange:s=>pe(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar trilha por computador","data-audit-machine-select":"true",value:M,onChange:s=>{const o=s.target.value;Me(o),o==="ALL"&&Fe(null)},style:{maxWidth:250},children:[e.jsxs("option",{value:"ALL",children:["Todos os computadores (",r.length,")"]}),M!=="ALL"&&!Wt&&Z&&e.jsxs("option",{value:M,children:[g(Z.hostname),Z.ip_address?` · ${Z.ip_address}`:""]}),Bs.map(s=>e.jsx("optgroup",{label:s.unitName,children:s.machines.map(o=>e.jsxs("option",{value:String(o.id),children:[g(o.hostname),o.ip_address?` · ${o.ip_address}`:"",o.sector_name?` (${g(o.sector_name)})`:""]},o.id))},s.unitName))]}),e.jsxs("select",{"aria-label":"Filtrar trilha por operador","data-audit-actor-select":"true",value:ke,onChange:s=>is(s.target.value),style:{maxWidth:230},children:[e.jsxs("option",{value:"ALL",children:["Todos os operadores (",Ot.length,")"]}),Ot.map(s=>e.jsxs("option",{value:s.key,children:[g(s.name),s.is_deleted?" (conta removida)":""]},s.key))]})]}),e.jsxs(Ja,{children:[e.jsxs("span",{className:"date-grp",children:[e.jsx("label",{htmlFor:"audit-date-from",children:"De:"}),e.jsx("input",{id:"audit-date-from",type:"date","data-audit-date-from":"true",value:je,onChange:s=>{mt(s.target.value),xt("CUSTOM")}})]}),e.jsxs("span",{className:"date-grp",children:[e.jsx("label",{htmlFor:"audit-date-to",children:"Até:"}),e.jsx("input",{id:"audit-date-to",type:"date","data-audit-date-to":"true",value:Ee,onChange:s=>{ut(s.target.value),xt("CUSTOM")}})]}),e.jsx(Za,{role:"group","aria-label":"Atalhos de período da auditoria",children:[{key:"ALL",label:"Tudo"},{key:"TODAY",label:"Hoje"},{key:"7D",label:"7d"},{key:"30D",label:"30d"}].map(s=>e.jsx(er,{type:"button","data-audit-date-preset":s.key,$active:Ms===s.key,onClick:()=>Fs(s.key),children:s.label},s.key))}),e.jsx(Ha,{role:"tablist","aria-label":"Filtrar categoria de auditoria",children:[{key:"ALL",label:"Todos"},{key:"REMOTE",label:"Acesso remoto"},{key:"TASKS",label:"Tarefas remotas"},{key:"SECURITY",label:"Segurança"},{key:"USERS",label:"Usuários"},{key:"INFRA",label:"Infraestrutura"}].map(s=>{const o=l?Number(l[s.key]||0):null;return e.jsxs(Va,{type:"button","data-audit-category":s.key,$active:V===s.key,onClick:()=>{s.key==="SECURITY"&&cs(!1),Oe(s.key)},children:[e.jsx("span",{children:s.label}),o!==null&&e.jsxs(ir,{children:[" (",o,")"]})]},s.key)})})]}),ye&&e.jsxs(ks,{$valid:!!ye.valid,"data-audit-chain-result":String(!!ye.valid),children:[e.jsxs("span",{children:[ye.valid?"✓ Cadeia íntegra: ":"✕ Alerta de integridade: ",ye.broken_reason,ye.legacy_unsealed_count>0?` · ${ye.legacy_unsealed_count} registro(s) legado(s) pré-cadeia`:""]}),e.jsxs("span",{className:"cb-meta",children:[ye.chain_head_hash&&e.jsxs("span",{children:["Selo final: ",String(ye.chain_head_hash).slice(0,16),"…"]}),e.jsx(ue,{type:"button",onClick:()=>gt(null),title:"Ocultar aviso",children:e.jsx(Ce,{size:11})})]})]}),ds&&e.jsxs(ks,{$valid:!0,"data-audit-export-toast":"true",children:[e.jsxs("span",{children:["✓ ",ds]}),e.jsx(ue,{type:"button",onClick:()=>ft(""),children:e.jsx(Ce,{size:11})})]}),e.jsxs("div",{ref:Bt,style:{display:"flex",flexDirection:"column",gap:10},children:[hs&&e.jsxs(Qa,{"data-audit-host-notice":"true",role:"status",children:[e.jsx("span",{children:hs}),e.jsx(ue,{type:"button",onClick:()=>Ye(""),"aria-label":"Fechar aviso",children:e.jsx(Ce,{size:11})})]}),Z&&e.jsxs(Ya,{"data-audit-machine-banner":"true",children:[e.jsxs("div",{className:"amb-info",children:[e.jsx("span",{className:"amb-ico",children:e.jsx(Zt,{size:15})}),e.jsx("span",{children:"Filtrando auditoria da estação:"}),e.jsx("span",{className:"amb-host",children:g(Z.hostname)}),Us&&e.jsx(Le,{$bg:"rgba(200,30,30,0.10)",$color:"#C81E1E",children:"Revogada"}),Z.ip_address&&e.jsxs(Ls,{children:["LAN ",Z.ip_address]}),(Z.unit_name||Z.sector_name)&&e.jsxs("span",{className:"amb-meta",children:["· ",g(Z.unit_name||""),Z.sector_name?` · ${g(Z.sector_name)}`:""]})]}),e.jsxs("div",{className:"amb-actions",children:[Wt&&G&&e.jsxs(ue,{type:"button","data-audit-open-in-map":"true",onClick:()=>G(Wt),title:"Voltar para esta estação no Mapa 3D",children:[e.jsx(Tt,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}),e.jsxs(ue,{type:"button","data-audit-clear-machine":"true",onClick:()=>{Me("ALL"),Fe(null),Ye("")},title:"Remover filtro de estação e ver todos os computadores",children:[e.jsx(Ce,{size:12}),e.jsx("span",{children:"Ver todos os PCs"})]})]})]})]}),L&&e.jsx("div",{style:{padding:"10px 14px",borderRadius:8,background:"#FEF2F2",border:"1px solid #FECACA",color:"#991B1B",fontSize:"0.8rem",fontWeight:600},children:L}),V==="ALL"&&B.length>0&&(Vt>=10||Vt*2>=B.length)&&e.jsxs(sr,{role:"status",children:[e.jsxs("span",{children:[e.jsx("strong",{children:Vt})," de ",B.length," registros carregados são falhas de autenticação de agente (",e.jsx("code",{children:"AGENT_AUTH_FAILED"}),")."]}),e.jsxs("div",{className:"nib-actions",children:[e.jsx(ue,{type:"button",onClick:()=>cs(s=>!s),children:zt?"Mostrar falhas de agente":"Ocultar nesta página"}),e.jsx(ue,{type:"button",onClick:()=>Oe("TASKS"),children:"Ver Tarefas"}),e.jsx(ue,{type:"button",onClick:()=>Oe("USERS"),children:"Ver Usuários"})]})]}),e.jsxs(Rs,{children:[e.jsx(Cs,{children:Xe?e.jsx(Xt,{children:"Carregando trilha de auditoria..."}):fe.length===0?e.jsx(Xt,{children:"Nenhum evento de auditoria corresponde ao filtro."}):e.jsxs(qt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Evento"}),e.jsx("th",{children:"Operador"}),e.jsx("th",{children:"Estação / IP (LAN)"}),e.jsx("th",{title:"IP público da internet (NAT) visto pelo servidor VPS na nuvem",children:"Origem (WAN)"}),e.jsx("th",{children:"Detalhes"})]})}),e.jsx("tbody",{children:fe.map(s=>{const o=Ct(s.action_type),n=kt[s.action_type],c=ss(s.details_json),u=Rt(s,Ke),_=ts(s.ip_address),I=dr(_),h=s.machine_hostname||(c==null?void 0:c.hostname)||"—";return e.jsxs("tr",{"data-audit-row-id":s.id,children:[e.jsx("td",{className:"mono",children:ht(s.created_at)}),e.jsxs("td",{children:[e.jsx(Le,{$bg:o.bg,$color:o.color,children:e.jsx("span",{children:n||s.action_type})}),n&&e.jsx("div",{className:"sub mono",style:{fontSize:"0.66rem"},children:s.action_type})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:g(s.user_name||(c==null?void 0:c.operator_name)||"Sistema / Agente")}),s.user_email&&e.jsx("div",{className:"sub",children:s.user_email})]}),e.jsx("td",{children:(()=>{const P=Gt(s,h),K=h!=="—";return e.jsxs(e.Fragment,{children:[K?e.jsx(Ka,{type:"button",$muted:!P.isActive,"data-audit-open-host":s.machine_id||h,title:P.isActive?`Abrir ${h} no Mapa 3D`:P.isRevoked?`${h} está em Revogados — ver logs`:`${h} não está mais cadastrada — ver histórico`,onClick:()=>Gs(s,h),children:e.jsx("span",{children:h})}):e.jsx("div",{className:"mono",style:{fontWeight:600},children:h}),(u||K)&&e.jsxs(qa,{children:[u&&e.jsxs(Ls,{"data-audit-lan-ip":u,title:"IP local (LAN) da estação monitorada",style:{marginTop:0},children:["LAN ",u]}),K&&e.jsx(Xa,{type:"button","data-audit-filter-host":s.machine_id||h,title:`Filtrar trilha somente por ${h}`,onClick:()=>Ws(s,h),children:"Filtrar"})]})]})})()}),e.jsxs("td",{title:"IP público de saída da internet (NAT) visto pelo servidor VPS na nuvem",children:[e.jsx("div",{className:"mono","data-audit-wan-ip":_,children:_}),I&&e.jsx(nr,{children:I})]}),e.jsxs("td",{style:{maxWidth:"360px",fontSize:"0.74rem",color:"#5B655F"},children:[e.jsx("div",{children:g(Lt(s.details_json,s.action_type))}),j&&(s.action_type==="REMOTE_SESSION_STARTED"||s.action_type==="REMOTE_SESSION_ENDED")&&s.has_recording&&s.recording_session_uuid&&e.jsx("div",{style:{marginTop:6},children:e.jsxs(ue,{type:"button","data-audit-watch-recording":s.recording_session_uuid,onClick:()=>us(s.recording_session_uuid),title:s.recording_media_format==="MP4"?"Assistir vídeo MP4 H.264 criptografado AES-256-GCM":`Assistir gravação criptografada AES-256-GCM (${s.recording_frame_count||0} quadros)`,children:[e.jsx(oa,{size:11}),e.jsx("span",{children:s.recording_media_format==="MP4"?"Assistir vídeo (MP4)":`Assistir gravação (${s.recording_frame_count||0}q)`})]})}),j&&s.action_type==="REMOTE_SESSION_ENDED"&&s.recording_status==="EXPIRED_PURGED"&&e.jsx("div",{className:"sub",style:{fontSize:"0.66rem",color:"#64748B"},children:"Gravação expurgada (selo SHA-256 preservado)"})]})]},s.id)})})]})}),!Xe&&(fe.length>0||ne>0)&&e.jsxs(or,{"data-audit-footer":"true",children:[e.jsxs("div",{className:"footer-meta",children:[e.jsxs("span",{children:["Exibindo ",e.jsx("span",{className:"cat-count",children:fe.length})," de"," ",e.jsx("span",{className:"cat-count",children:Math.max(ne,fe.length)})," ","registro(s)"]}),e.jsx("span",{children:"·"}),e.jsx("span",{children:"Histórico completo consultado no servidor"})]}),Pe&&e.jsx(Ge,{type:"button","data-audit-load-more":"true",disabled:a,onClick:()=>Ne({silent:!1,append:!0,offset:B.length}),children:e.jsx("span",{children:a?"Carregando...":`Carregar mais (+${Math.min(gs,Math.max(1,ne-B.length))})`})})]})]})]}),zs&&e.jsx(ar,{onClick:()=>!Ve&&bt(!1),children:e.jsxs(rr,{onClick:s=>s.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsx("h3",{children:"Confirmar exportação forense (CSV)"}),e.jsxs("p",{children:["Você está prestes a exportar"," ",e.jsxs("strong",{children:[Ft.toLocaleString("pt-BR")," registro(s)"]}),ne>Be?` (de ${ne.toLocaleString("pt-BR")} no total — o servidor limita o CSV aos ${Be.toLocaleString("pt-BR")} eventos mais recentes).`:" da trilha de auditoria filtrada."]}),e.jsxs("div",{className:"cm-note",children:[e.jsx("strong",{children:"Aviso LGPD & Auditoria:"})," o arquivo contém endereços IP (LAN/WAN), identificadores de estação e e-mails de operadores. Esta exportação será selada com SHA-256 e registrada automaticamente na própria trilha de auditoria."]}),e.jsxs("div",{className:"cm-foot",children:[e.jsx(Ge,{type:"button",disabled:Ve,onClick:()=>bt(!1),children:"Cancelar"}),e.jsxs(Ge,{type:"button",style:{background:"#2D6A4F",borderColor:"#2D6A4F",color:"#FFFFFF"},disabled:Ve,onClick:async()=>{bt(!1),await Ks()},children:[e.jsx(Dt,{size:14}),e.jsx("span",{children:"Confirmar e baixar CSV"})]})]})]})}),j&&ms&&e.jsx(ia,{token:t,sessionUuid:ms,onClose:()=>{us(null),Ne({silent:!0,append:!1,offset:0})}})]})}export{mr as MonitoringAuditView};
