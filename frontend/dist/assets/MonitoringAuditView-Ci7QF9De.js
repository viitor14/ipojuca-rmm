import{r as c,A as je,j as e,aa as zt,n as yt,f as g,$ as Bt,H as $s,I as ws,E as Ut,l as ks,m as Rs,B as Ct,N as It,h as p,ab as us,_ as Lt,ac as Ds,G as Ts,a7 as Pt,ad as Ot,Z as Wt,P as dt,ae as Cs}from"./index-DIqvEJmj.js";import{R as Is}from"./RemoteRecordingPlayerModal-zNSSaQ45.js";const Ls=p.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Ps=p.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,Os=p.div`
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
`,Ms=p.div`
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
`,ts=p.div`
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
`,lt=p.button`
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
`,ss=p.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,_e=p.div`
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
`,ct=p.div`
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
`,Fs=p.div`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 16px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,He=p.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
  display: flex;
  flex-direction: column;
`,ht=p.div`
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
`,Rt=p.div`
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,zs=p.div`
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
`,as=p.div`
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
`,rs=p.div`
  overflow-x: auto;
`,os=p.table`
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
`,Ve=p.span`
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
`,Bs=p.div`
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
`,Us={DESKTOP:"Desktop",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",LAPTOP:"Notebook",SERVER:"Servidor",PRINTER:"Impressora",SWITCH:"Switch",ROUTER:"Roteador",ACCESS_POINT:"Wi-Fi AP",UPS:"Nobreak",OTHER:"Rede"},Ws={SENSOR_BATTERY:"Sensor bateria",CALIBRATED:"Calibrado",HARDWARE_MODEL:"Modelo hardware",OFFLINE:"Desligado"},Gs={BALANCED:"Equilibrado",HIGH_PERFORMANCE:"Alto Desempenho",POWER_SAVER:"Economia",ULTIMATE:"Desempenho Máx.",UNKNOWN:"—"};function B(t,i=2){return Number(t||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:i,maximumFractionDigits:i})}function F(t,i=1){return Number(t||0).toLocaleString("pt-BR",{minimumFractionDigits:i,maximumFractionDigits:i})}function ce(t){const i=Number(t||0);return i>=1e3?`${F(i/1e3,2)} kW`:`${F(i,0)} W`}function Hs(t){let i=String(t??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(i)&&(i=`'${i}`),`"${i.replace(/"/g,'""')}"`}function Vs(t){return t.asset_type==="MACHINE"?e.jsx(us,{size:14}):t.device_type==="PRINTER"?e.jsx(Lt,{size:14}):t.device_type==="SWITCH"?e.jsx(Ds,{size:14}):t.device_type==="ROUTER"||t.device_type==="ACCESS_POINT"?e.jsx(Ts,{size:14}):t.device_type==="UPS"?e.jsx(yt,{size:14}):e.jsx(zt,{size:14})}function Ys({token:t,units:i=[],currentUser:r,energySyncNonce:R=0,onOpenMachineInMap:C,onOpenEnergySettings:d,onOpenPowerSchedules:u}){var we,ke,n,y,Z,K,le;const[x,X]=c.useState("REAL"),[D,te]=c.useState(30),[se,U]=c.useState("ALL"),[Ee,S]=c.useState("ALL"),[ne,j]=c.useState(""),[ae,I]=c.useState("COST"),[A,oe]=c.useState(null),[J,f]=c.useState(!0),[Te,de]=c.useState(""),Me=(r==null?void 0:r.role)==="ADMIN_N2",Ae=(r==null?void 0:r.role)==="DEMO",Ce=c.useCallback(async()=>{if(t){de("");try{const a=await je.getEnergyOverview(t,{days:D,unitId:se!=="ALL"?Number(se):null,assetScope:Ee});oe(a)}catch(a){de(a.message||"Falha ao carregar telemetria de energia.")}finally{f(!1)}}},[t,D,se,Ee]);c.useEffect(()=>{Ce()},[Ce,R]);const w=(A==null?void 0:A.real_consumption)||{},$=(A==null?void 0:A.installed_capacity)||{},M=(A==null?void 0:A.settings)||{},G=(A==null?void 0:A.by_unit)||[],V=(A==null?void 0:A.time_series)||[],ee=c.useMemo(()=>{const a=[...G];return x==="INSTALLED"?a.sort((N,L)=>L.installed_month_brl-N.installed_month_brl||L.installed_watts-N.installed_watts):a.sort((N,L)=>L.period_cost_brl-N.period_cost_brl||L.live_watts-N.live_watts)},[G,x]),ye=c.useMemo(()=>{const a=[...(A==null?void 0:A.top_consumers)||[]],N=ne.trim().toLowerCase(),L=N?a.filter(_=>[_.name,_.subtitle,_.unit_name,_.sector_name,_.cpu_model,_.inferred_chassis].map(W=>String(W||"").toLowerCase()).join(" ").includes(N)):a;return x==="INSTALLED"?L.sort((_,W)=>ae==="WATTS"?W.installed_watts-_.installed_watts:W.installed_month_brl-_.installed_month_brl||W.installed_watts-_.installed_watts):L.sort((_,W)=>ae==="WATTS"?W.live_watts-_.live_watts||W.period_cost_brl-_.period_cost_brl:W.period_cost_brl-_.period_cost_brl||W.live_watts-_.live_watts)},[A,ne,ae,x]),Ie=()=>{if(!A)return;const a=x==="INSTALLED"?["Unidade","Bairro","Regime","PCs","Ativos Rede","Potencia Instalada (W)","kWh/Hora","R$/Hora","kWh/Dia","R$/Dia","kWh/Mes","R$/Mes"]:["Unidade","Bairro","Regime","Online/Total PCs","Potencia Agora (W)",`Consumo ${D}d (kWh)`,`Custo ${D}d (R$)`,"Fora Expediente (kWh)","Fora Expediente (R$)"],N=ee.map(E=>{var me,pe,Fe,Je;return x==="INSTALLED"?[g(E.unit_name),g(E.neighborhood),E.is_24h?"24h":`${(me=E.schedule)==null?void 0:me.work_start_hour}h-${(pe=E.schedule)==null?void 0:pe.work_end_hour}h`,E.total_machines,E.total_network_devices,E.installed_watts,E.installed_hour_kwh,E.installed_hour_brl,E.installed_day_kwh,E.installed_day_brl,E.installed_month_kwh,E.installed_month_brl]:[g(E.unit_name),g(E.neighborhood),E.is_24h?"24h":`${(Fe=E.schedule)==null?void 0:Fe.work_start_hour}h-${(Je=E.schedule)==null?void 0:Je.work_end_hour}h`,`${E.online_machines}/${E.total_machines}`,E.live_watts,E.period_kwh,E.period_cost_brl,E.after_hours_kwh,E.after_hours_cost_brl]}),L="\uFEFF"+[a,...N].map(E=>E.map(Hs).join(";")).join(`\r
`),_=new Blob([L],{type:"text/csv;charset=utf-8;"}),W=URL.createObjectURL(_),k=document.createElement("a");k.href=W,k.download=`pulso-energia-${x.toLowerCase()}-${D}d.csv`,k.click(),URL.revokeObjectURL(W)},Se=Math.max(.01,...V.map(a=>Number(a.total_kwh||0))),$e=Math.max(.01,...ee.map(a=>x==="INSTALLED"?Number(a.installed_month_brl||0):Number(a.period_cost_brl||0)||Number(a.live_watts||0)));return e.jsxs(Ls,{"data-energy-view":"true",children:[e.jsxs(Ps,{children:[e.jsxs(Os,{role:"tablist","aria-label":"Modo de cálculo de energia",children:[e.jsxs("button",{type:"button","data-energy-mode":"REAL",className:x==="REAL"?"active":"",onClick:()=>X("REAL"),children:[e.jsx(zt,{size:14})," Consumo real (ligados)"]}),e.jsxs("button",{type:"button","data-energy-mode":"INSTALLED",className:x==="INSTALLED"?"active":"",onClick:()=>X("INSTALLED"),children:[e.jsx(yt,{size:14})," Projeção por frota (hora / dia / mês)"]})]}),e.jsxs(Ms,{children:[x==="REAL"&&e.jsx(ts,{children:[{d:1,label:"24h"},{d:7,label:"7 dias"},{d:30,label:"30 dias"}].map(a=>e.jsx("button",{type:"button",className:D===a.d?"active":"",onClick:()=>te(a.d),children:a.label},a.d))}),e.jsxs("select",{"aria-label":"Filtrar consumo por unidade",value:se,onChange:a=>U(a.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",i.length,")"]}),i.map(a=>e.jsx("option",{value:String(a.id),children:g(a.name)},a.id))]}),e.jsxs("select",{"aria-label":"Filtrar tipo de equipamento","data-energy-scope-select":"true",value:Ee,onChange:a=>S(a.target.value),children:[e.jsx("option",{value:"ALL",children:"PCs + Ativos de Rede"}),e.jsx("option",{value:"MACHINES",children:"Somente PCs (com agente)"}),e.jsx("option",{value:"NETWORK",children:"Somente Impressoras e Rede"})]}),!Ae&&e.jsxs(lt,{type:"button",onClick:Ie,disabled:!A,children:[e.jsx(Bt,{size:13})," CSV"]}),Me&&d&&e.jsxs(lt,{type:"button",onClick:d,"data-energy-open-settings":"true",children:[e.jsx($s,{size:13})," Tarifa (",B(M.effective_tariff_brl||1.125,3),"/kWh)"]}),Me&&u&&e.jsxs(lt,{type:"button",onClick:u,"data-energy-open-shutdown":"true",children:[e.jsx(ws,{size:13})," Desligamento auto"]}),e.jsx(lt,{type:"button",onClick:Ce,title:"Atualizar dados de energia",children:e.jsx(Ut,{size:13})})]})]}),Te&&e.jsx(ct,{$tone:"warn",children:e.jsx("span",{children:Te})}),J&&!A?e.jsx(He,{children:e.jsx(Rt,{children:e.jsx("span",{style:{fontSize:"0.82rem",color:"#64748B"},children:"Calculando telemetria energética das unidades..."})})}):e.jsxs(e.Fragment,{children:[x==="REAL"?e.jsxs(ss,{"data-energy-kpis":"REAL",children:[e.jsxs(_e,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Potência agora"]}),e.jsx("span",{className:"k-val",children:ce(w.live_watts)}),e.jsxs("span",{className:"k-sub",children:[w.online_assets_count||0," ativo(s) ligado(s) · PCs ",ce(w.live_machines_watts)," · Rede ",ce(w.live_network_watts)]})]}),e.jsxs(_e,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Consumo real (",D===1?"24h":`${D}d`,")"]}),e.jsxs("span",{className:"k-val",children:[F(w.period_kwh,2)," kWh"]}),e.jsxs("span",{className:"k-sub",children:["Projeção mensal: ~",F(w.projected_month_kwh,1)," kWh/mês"]})]}),e.jsxs(_e,{$dot:"#1F7A54",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo estimado (",D===1?"24h":`${D}d`,")"]}),e.jsx("span",{className:"k-val",children:B(w.period_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[M.city_name||"Ipojuca - PE"," · ",B(M.effective_tariff_brl||1.125,3),"/kWh"]})]}),e.jsxs(_e,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Fora do expediente"]}),e.jsx("span",{className:"k-val",children:B(w.after_hours_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[F(w.after_hours_kwh,2)," kWh (",F(w.after_hours_pct,1),"% do consumo)"]})]}),e.jsxs(_e,{$dot:"#475569",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," CO₂ & Eficiência"]}),e.jsxs("span",{className:"k-val",children:[F(w.co2_kg,2)," kg"]}),e.jsx("span",{className:"k-sub",children:w.high_performance_count>0?`${w.high_performance_count} PC(s) em Alto Desempenho`:"Planos de energia monitorados"})]})]}):e.jsxs(ss,{"data-energy-kpis":"INSTALLED",children:[e.jsxs(_e,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Potência da frota"]}),e.jsx("span",{className:"k-val",children:ce($.total_installed_watts)}),e.jsxs("span",{className:"k-sub",children:[$.total_assets||0," equipamento(s) (",$.machines_count||0," PCs · ",$.network_devices_count||0," rede)"]})]}),e.jsxs(_e,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por hora"]}),e.jsx("span",{className:"k-val",children:B((we=$.per_hour)==null?void 0:we.cost_brl,3)}),e.jsxs("span",{className:"k-sub",children:[F((ke=$.per_hour)==null?void 0:ke.kwh,3)," kWh/hora (todos em operação)"]})]}),e.jsxs(_e,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por dia"]}),e.jsx("span",{className:"k-val",children:B((n=$.per_day)==null?void 0:n.cost_brl)}),e.jsxs("span",{className:"k-sub",children:[F((y=$.per_day)==null?void 0:y.kwh,2)," kWh/dia (conforme expediente de cada unidade)"]})]}),e.jsxs(_e,{$dot:"#0F766E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por mês"]}),e.jsx("span",{className:"k-val",children:B((Z=$.per_month)==null?void 0:Z.cost_brl)}),e.jsxs("span",{className:"k-sub",children:[F((K=$.per_month)==null?void 0:K.kwh,1)," kWh/mês · ",M.utility_provider||"Neoenergia PE"]})]}),e.jsxs(_e,{$dot:"#475569",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Pegada mensal estimada"]}),e.jsxs("span",{className:"k-val",children:[F((le=$.per_month)==null?void 0:le.co2_kg,1)," kg"]}),e.jsx("span",{className:"k-sub",children:"CO₂ eq./mês (matriz elétrica Brasil · SIN)"})]})]}),x==="REAL"?w.after_hours_cost_brl>0?e.jsxs(ct,{$tone:"warn",children:[e.jsxs("span",{children:[e.jsx(ks,{size:14,style:{verticalAlign:"middle",marginRight:6}}),e.jsx("strong",{children:"Oportunidade de economia:"})," desligando estações ociosas fora do expediente (",M.work_start_hour,"h–",M.work_end_hour,"h), a rede pode economizar aproximadamente"," ",e.jsxs("strong",{children:[B(w.estimated_monthly_savings_brl),"/mês"]})," (",F(w.after_hours_kwh*(D===30?1:30/D),1)," kWh/mês)."]}),e.jsx("span",{style:{fontSize:"0.71rem",opacity:.9},children:"Unidades 24h e switches/roteadores não entram como desperdício."})]}):e.jsx(ct,{$tone:"ok",children:e.jsxs("span",{children:[e.jsx(Rs,{size:14,style:{verticalAlign:"middle",marginRight:6}}),e.jsx("strong",{children:"Medição real ativa (amostragem minuto a minuto):"})," soma kWh apenas enquanto cada equipamento permanece ligado (`ONLINE`). Quer simular o orçamento total mesmo com equipamentos desligados? Alterne para"," ",e.jsx("strong",{children:"Projeção por frota (hora / dia / mês)"})," acima."]})}):e.jsx(ct,{$tone:"ok",children:e.jsxs("span",{children:[e.jsx("strong",{children:"Modo Projeção por Frota Cadastrada:"})," calcula o consumo por ",e.jsx("strong",{children:"hora, dia e mês"})," considerando todos os equipamentos cadastrados em cada unidade — ",e.jsx("strong",{children:"mesmo que estejam desligados agora"})," (PCs/impressoras pelo expediente da unidade; switches, roteadores e APs em regime 24h)."]})}),e.jsxs(Fs,{children:[e.jsxs(He,{children:[e.jsx(ht,{children:e.jsxs("div",{children:[e.jsx("h3",{children:x==="REAL"?`Curva de consumo real (${D===1?"últimas 24h":`últimos ${D} dias`})`:"Custo mensal projetado por unidade (R$/mês)"}),e.jsx("span",{className:"sub",children:x==="REAL"?"Separação automática entre expediente e consumo fora do horário":"Baseado na quantidade e perfil de hardware cadastrado em cada unidade"})]})}),e.jsx(Rt,{children:x==="REAL"?V.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B",padding:"18px 0"},children:"Aguardando as primeiras amostras horárias das máquinas online. O acumulador registra o consumo a cada 60 segundos automaticamente."}):e.jsxs(zs,{children:[e.jsx("div",{className:"bars",children:V.slice(-24).map(a=>{const N=Math.max(4,Math.round(a.total_kwh/Se*100)),L=a.total_kwh>0?a.after_hours_kwh/a.total_kwh*N:0,_=Math.max(0,N-L);return e.jsxs("div",{className:"col",title:`${a.label}: ${F(a.total_kwh,3)} kWh (${B(a.cost_brl)}) · Expediente: ${F(a.work_kwh,3)} kWh · Fora: ${F(a.after_hours_kwh,3)} kWh`,children:[L>.5&&e.jsx("div",{className:"seg-after",style:{height:`${L}%`}}),_>.5&&e.jsx("div",{className:"seg-work",style:{height:`${_}%`}})]},a.key)})}),e.jsx("div",{className:"labels",children:V.slice(-24).map((a,N,L)=>e.jsx("span",{className:"lbl",children:L.length<=12||N%2===0?a.label:""},a.key))}),e.jsxs("div",{className:"legend",children:[e.jsxs("span",{children:[e.jsx("span",{className:"dot",style:{background:"#2D6A4F"}}),"Horário de expediente"]}),e.jsxs("span",{children:[e.jsx("span",{className:"dot",style:{background:"#D97706"}}),"Fora do expediente"]})]})]}):ee.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma unidade cadastrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:ee.slice(0,8).map(a=>{const N=Math.max(4,Math.round(a.installed_month_brl/$e*100));return e.jsxs(as,{children:[e.jsxs("div",{className:"top",children:[e.jsxs("span",{className:"u-name",children:[g(a.unit_name),a.is_24h?" (24h)":""]}),e.jsxs("span",{className:"u-val",children:[B(a.installed_month_brl),"/mês"]})]}),e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill-work",style:{width:`${N}%`}})}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[a.total_machines," PC(s) · ",a.total_network_devices," rede · ",ce(a.installed_watts)]}),e.jsxs("span",{children:[B(a.installed_hour_brl,3),"/h · ",B(a.installed_day_brl),"/dia"]})]})]},a.unit_id)})})})]}),e.jsxs(He,{children:[e.jsx(ht,{children:e.jsxs("div",{children:[e.jsx("h3",{children:x==="REAL"?"Unidades que mais consomem (real)":"Distribuição por unidade (hora / dia / mês)"}),e.jsxs("span",{className:"sub",children:["Tarifa base: ",B(M.effective_tariff_brl||1.125,3),"/kWh (",M.city_name||"Ipojuca - PE",")"]})]})}),e.jsx(Rt,{children:ee.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma unidade encontrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:ee.slice(0,7).map(a=>{const N=x==="INSTALLED"?a.installed_month_brl:a.period_cost_brl>0?a.period_cost_brl:a.live_watts,L=Math.max(3,Math.round(N/$e*100)),_=x==="REAL"&&a.period_kwh>0?a.after_hours_kwh/a.period_kwh:0,W=Math.max(0,L*(1-_)),k=Math.max(0,L*_),E=x==="INSTALLED"?a.top_installed_consumer:a.top_consumer;return e.jsxs(as,{children:[e.jsxs("div",{className:"top",children:[e.jsxs("span",{className:"u-name",children:[g(a.unit_name),a.is_24h&&e.jsx(Ve,{$bg:"rgba(29,78,216,0.1)",$fg:"#1D4ED8",style:{marginLeft:6},children:"24h"})]}),e.jsx("span",{className:"u-val",children:x==="INSTALLED"?`${F(a.installed_month_kwh,1)} kWh/mês`:a.period_cost_brl>0?`${B(a.period_cost_brl)} (${F(a.period_kwh,2)} kWh)`:`${ce(a.live_watts)} agora`})]}),e.jsxs("div",{className:"track",children:[e.jsx("div",{className:"fill-work",style:{width:`${W}%`}}),k>.5&&e.jsx("div",{className:"fill-after",style:{width:`${k}%`}})]}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[g(a.neighborhood)," ·"," ",x==="INSTALLED"?`${a.total_machines} PC(s) + ${a.total_network_devices} rede`:`${a.online_machines}/${a.total_machines} PCs ligados · ${ce(a.live_watts)}`]}),e.jsx("span",{children:E?`Maior: ${E.name}`:"Sem equipamentos"})]})]},a.unit_id)})})})]})]}),e.jsxs(He,{"data-energy-units-table":"true",children:[e.jsx(ht,{children:e.jsxs("div",{children:[e.jsx("h3",{children:"Detalhamento energético por unidade"}),e.jsx("span",{className:"sub",children:x==="INSTALLED"?"Projeção de custo por hora, dia e mês com todos os equipamentos cadastrados na unidade":`Medição real acumulada nos últimos ${D===1?"24h":`${D} dias`} + potência atual ligada`})]})}),e.jsx(rs,{children:e.jsxs(os,{children:[e.jsx("thead",{children:x==="INSTALLED"?e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade / Bairro"}),e.jsx("th",{children:"Frota cadastrada"}),e.jsx("th",{children:"Regime"}),e.jsx("th",{className:"num",children:"Potência instalada"}),e.jsx("th",{className:"num",children:"Por hora"}),e.jsx("th",{className:"num",children:"Por dia"}),e.jsx("th",{className:"num",children:"Por mês"}),e.jsx("th",{children:"Maior consumidor"})]}):e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade / Bairro"}),e.jsx("th",{children:"Ligados agora"}),e.jsx("th",{className:"num",children:"Potência agora"}),e.jsxs("th",{className:"num",children:["Consumo (",D===1?"24h":`${D}d`,")"]}),e.jsxs("th",{className:"num",children:["Custo (",D===1?"24h":`${D}d`,")"]}),e.jsx("th",{className:"num",children:"Fora expediente"}),e.jsx("th",{children:"Maior consumidor"})]})}),e.jsx("tbody",{children:ee.map(a=>{var L,_,W;const N=x==="INSTALLED"?a.top_installed_consumer:a.top_consumer;return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:g(a.unit_name)}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:g(a.neighborhood)})]}),x==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsxs("td",{children:[e.jsx("strong",{children:a.total_machines})," PC(s) · ",e.jsx("strong",{children:a.total_network_devices})," rede"]}),e.jsx("td",{children:e.jsx(Ve,{$bg:a.is_24h?"rgba(29,78,216,0.1)":"rgba(45,106,79,0.1)",$fg:a.is_24h?"#1D4ED8":"#166534",children:a.is_24h?"24h · 30d/mês":`${(L=a.schedule)==null?void 0:L.work_start_hour}h–${(_=a.schedule)==null?void 0:_.work_end_hour}h (${(W=a.schedule)==null?void 0:W.days_per_month}d/mês)`})}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:ce(a.installed_watts)})}),e.jsxs("td",{className:"num",children:[e.jsx("div",{children:B(a.installed_hour_brl,3)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[F(a.installed_hour_kwh,3)," kWh"]})]}),e.jsxs("td",{className:"num",children:[e.jsx("div",{children:B(a.installed_day_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[F(a.installed_day_kwh,2)," kWh"]})]}),e.jsxs("td",{className:"num",children:[e.jsx("strong",{style:{color:"#166534"},children:B(a.installed_month_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[F(a.installed_month_kwh,1)," kWh"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("td",{children:[e.jsx("strong",{children:a.online_machines}),"/",a.total_machines," PCs ·"," ",e.jsx("strong",{children:a.online_network_devices}),"/",a.total_network_devices," rede"]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:ce(a.live_watts)})}),e.jsxs("td",{className:"num",children:[F(a.period_kwh,2)," kWh"]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:B(a.period_cost_brl)})}),e.jsxs("td",{className:"num",children:[e.jsx("span",{style:{color:a.after_hours_cost_brl>0?"#B45309":"#64748B",fontWeight:600},children:B(a.after_hours_cost_brl)}),a.after_hours_pct>0&&e.jsxs("div",{style:{fontSize:"0.67rem",color:"#B45309"},children:[F(a.after_hours_pct,1),"%"]})]})]}),e.jsx("td",{children:N?e.jsxs("span",{style:{fontSize:"0.74rem",fontWeight:600},children:[N.name," ",e.jsxs("span",{style:{fontFamily:"monospace",color:"#64748B",fontWeight:500},children:["(",ce(x==="INSTALLED"?N.installed_watts:N.live_watts),")"]})]}):e.jsx("span",{style:{color:"#94A3B8"},children:"—"})})]},a.unit_id)})})]})})]}),e.jsxs(He,{"data-energy-consumers-table":"true",children:[e.jsxs(ht,{children:[e.jsxs("div",{children:[e.jsxs("h3",{children:["Equipamentos que mais consomem energia (",ye.length,")"]}),e.jsx("span",{className:"sub",children:"Identifique quais computadores, impressoras ou switches mais puxam potência e pesam na fatura"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[e.jsxs(Bs,{children:[e.jsx("span",{className:"ico",children:e.jsx(Ct,{size:13})}),e.jsx("input",{type:"text",placeholder:"Buscar máquina, CPU, unidade ou ativo...",value:ne,onChange:a=>j(a.target.value)})]}),e.jsxs(ts,{children:[e.jsx("button",{type:"button",className:ae==="COST"?"active":"",onClick:()=>I("COST"),children:"Maior custo"}),e.jsx("button",{type:"button",className:ae==="WATTS"?"active":"",onClick:()=>I("WATTS"),children:"Maior potência (W)"})]})]})]}),e.jsx(rs,{children:ye.length===0?e.jsx("div",{style:{padding:28,textAlign:"center",fontSize:"0.8rem",color:"#64748B"},children:"Nenhum equipamento encontrado para os filtros aplicados."}):e.jsxs(os,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Equipamento / Hardware"}),e.jsx("th",{children:"Unidade & Setor"}),e.jsx("th",{children:"Perfil & Origem"}),e.jsx("th",{className:"num",children:x==="INSTALLED"?"Potência típica":"Potência agora"}),x==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsx("th",{className:"num",children:"Por hora"}),e.jsx("th",{className:"num",children:"Por dia"}),e.jsx("th",{className:"num",children:"Por mês"})]}):e.jsxs(e.Fragment,{children:[e.jsxs("th",{className:"num",children:["Consumo (",D===1?"24h":`${D}d`,")"]}),e.jsxs("th",{className:"num",children:["Custo (",D===1?"24h":`${D}d`,")"]}),e.jsx("th",{className:"num",children:"Fora expediente"})]})]})}),e.jsx("tbody",{children:ye.slice(0,40).map(a=>{const N=a.asset_type==="MACHINE"&&C,L=a.power_plan==="HIGH_PERFORMANCE"||a.power_plan==="ULTIMATE";return e.jsxs("tr",{className:N?"clickable":"",onClick:()=>{N&&C(a.asset_id)},children:[e.jsx("td",{children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:9},children:[e.jsx("span",{style:{width:28,height:28,borderRadius:7,background:a.is_online?"rgba(45,106,79,0.1)":"rgba(100,116,139,0.1)",color:a.is_online?"#2D6A4F":"#64748B",display:"inline-flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:Vs(a)}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontWeight:700,display:"flex",alignItems:"center",gap:6},children:[e.jsx("span",{children:a.name}),e.jsx(Ve,{$bg:a.is_online?"rgba(31,122,84,0.11)":"rgba(100,116,139,0.12)",$fg:a.is_online?"#166534":"#475569",children:a.is_online?"Ligado":"Desligado"})]}),e.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[a.subtitle||"—",a.cpu_tdp_watts?` · TDP ${a.cpu_tdp_watts}W`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:g(a.unit_name)}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B",display:"flex",alignItems:"center",gap:3},children:a.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(It,{size:10})," ",g(a.sector_name)]}):"—"})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",gap:5,flexWrap:"wrap"},children:[e.jsx(Ve,{$bg:"rgba(30,36,32,0.06)",$fg:"#334155",children:Us[a.inferred_chassis]||a.inferred_chassis}),L&&e.jsx(Ve,{$bg:"rgba(217,119,6,0.14)",$fg:"#92400E",title:"Plano Windows em Alto Desempenho consome mais em ociosidade",children:Gs[a.power_plan]})]}),e.jsx("div",{style:{fontSize:"0.68rem",color:"#64748B",marginTop:2},children:Ws[a.estimation_source]||a.estimation_source})]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:ce(x==="INSTALLED"?a.installed_watts:a.live_watts)})}),x==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsx("td",{className:"num",children:B(a.installed_hour_brl,3)}),e.jsx("td",{className:"num",children:B(a.installed_day_brl)}),e.jsxs("td",{className:"num",children:[e.jsx("strong",{style:{color:"#166534"},children:B(a.installed_month_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[F(a.installed_month_kwh,1)," kWh"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("td",{className:"num",children:[e.jsxs("div",{children:[F(a.period_kwh,2)," kWh"]}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[F(a.online_hours,1),"h ligado"]})]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:B(a.period_cost_brl)})}),e.jsx("td",{className:"num",children:e.jsx("span",{style:{color:a.after_hours_cost_brl>0?"#B45309":"#64748B",fontWeight:600},children:B(a.after_hours_cost_brl)})})]})]},`${a.asset_type}-${a.asset_id}`)})})]})})]})]})]})}const Ks=p.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,qs=p.section`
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
`,Xs=p.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,Qs=p.div`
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
`,Js=p.div`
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
`,Zs=p.button`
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
`,is=p.button`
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
`,ea=p.div`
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
`,ta=p.button`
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
`,sa=p.div`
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
`,aa=p.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,mt=p.div`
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
`,Ye=p.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
`,pt=p.div`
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
`,Ke=p.div`
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,ns=p.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
  gap: 10px;
`,De=p.div`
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
`,ra=p.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`,qe=p.div`
  width: 100%;
  overflow-x: auto;
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: 8px;
`,Xe=p.table`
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
`,oa=p.span`
  display: inline-block;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 700;
  margin: 0 4px 3px 0;
  background: ${({$tone:t})=>t==="crit"?"rgba(200, 30, 30, 0.11)":"rgba(217, 119, 6, 0.13)"};
  color: ${({$tone:t})=>t==="crit"?"#991B1B":"#92400E"};
`,ia=p.div`
  padding: 9px 13px;
  border-radius: 7px;
  font-size: 0.77rem;
  font-weight: 600;
  background: ${({$err:t})=>t?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.10)"};
  color: ${({$err:t})=>t?"#991B1B":"#166534"};
  border: 1px solid ${({$err:t})=>t?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,na=[{key:"SLA",label:"1. SLA & Disponibilidade"},{key:"ENERGY",label:"2. Consumo de Energia"},{key:"PRINTING",label:"3. Auditoria de Impressões (LGPD)"},{key:"INVENTORY",label:"4. Inventário Crítico & Produtividade TI"}];function H(t,i=2){return Number(t||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:i,maximumFractionDigits:i})}function he(t,i=1){return Number(t||0).toLocaleString("pt-BR",{minimumFractionDigits:i,maximumFractionDigits:i})}function Et(t){if(!t)return"—";const i=new Date(t);return Number.isNaN(i.getTime())?String(t):i.toLocaleDateString("pt-BR",{timeZone:"America/Recife"})}function xs(t){if(!t)return"—";const i=new Date(t);return Number.isNaN(i.getTime())?String(t):i.toLocaleString("pt-BR",{timeZone:"America/Recife"})}function T(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const da={PRINTER:"Impressora",SWITCH:"Switch",ROUTER:"Roteador",ACCESS_POINT:"Access Point",UPS:"Nobreak",OTHER:"Rede"};function gs(t){return t.asset_type==="MACHINE"?Wt(t.inferred_chassis||t.chassis_type||"DESKTOP"):da[String(t.device_type||"").toUpperCase()]||"Rede"}function la(t,i){var I,A,oe,J;const r=new Set(i),R=t.sla||{},C=t.energy||{},d=t.printing||{},u=t.inventory_support||{},x=u.chassis_breakdown||{},D=(t.by_unit_consolidated||[]).map(f=>`<tr>
        <td><strong>${T(g(f.unit_name))}</strong></td>
        <td>${T(g(f.neighborhood))}</td>
        <td class="num">${f.online_machines}/${f.total_machines}</td>
        <td class="num">${f.desktops_count||0}D · ${f.laptops_count||0}NB${f.other_chassis_count?` · ${f.other_chassis_count}O`:""}</td>
        <td class="num">${f.online_network_devices}/${f.total_network_devices}</td>
        <td class="num">${he(f.availability_pct,1)}%</td>
        <td class="num">${T(H(f.energy_real_brl))}</td>
        <td class="num">${T(H(f.energy_installed_month_brl))}</td>
        <td class="num">${Number(f.printed_pages||0).toLocaleString("pt-BR")}</td>
        <td class="num">${f.open_alerts}</td>
      </tr>`).join(""),te=r.has("SLA")?`<section class="block">
        <h2>1. SLA, Disponibilidade e Consolidado por Unidade</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Disponibilidade Geral</span><strong>${he(R.overall_availability_pct,1)}%</strong></div>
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
          <tbody>${D||'<tr><td colspan="10">Sem unidades no filtro.</td></tr>'}</tbody>
        </table>
      </section>`:"",se=(C.top_consumers||[]).slice(0,12).map(f=>`<tr>
        <td><strong>${T(g(f.name))}</strong></td>
        <td>${T(g(f.unit_name))}</td>
        <td>${T(gs(f))}</td>
        <td class="num">${Math.round(Number(f.live_watts||0))} W</td>
        <td class="num">${he(f.period_kwh,2)} kWh</td>
        <td class="num">${T(H(f.period_cost_brl))}</td>
      </tr>`).join(""),U=r.has("ENERGY")?`<section class="block">
        <h2>2. Consumo de Energia Elétrica (${T(C.city_name||"Ipojuca - PE")} · ${T(C.utility_provider||"Neoenergia Pernambuco")})</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Consumo Real (Ligados)</span><strong>${he(C.real_kwh,2)} kWh (${T(H(C.real_cost_brl))})</strong></div>
          <div class="kpi"><span>Fora do Expediente</span><strong>${T(H(C.after_hours_cost_brl))}</strong></div>
          <div class="kpi"><span>Frota Instalada (Dia / Mês)</span><strong>${T(H(C.installed_day_brl))} / ${T(H(C.installed_month_brl))}</strong></div>
          <div class="kpi"><span>Tarifa Efetiva / CO₂</span><strong>${T(H(C.effective_tariff_brl,3))}/kWh · ${he(C.co2_kg,2)} kg</strong></div>
        </div>
        <table>
          <thead><tr><th>Equipamento</th><th>Unidade</th><th>Tipo</th><th class="num">Potência</th><th class="num">kWh Período</th><th class="num">Custo Real</th></tr></thead>
          <tbody>${se||'<tr><td colspan="6">Sem registros energéticos no período.</td></tr>'}</tbody>
        </table>
      </section>`:"",Ee=(d.by_printer||[]).slice(0,15).map(f=>`<tr>
        <td><strong>${T(g(f.name))}</strong></td>
        <td>${T(g(f.unit_name))}</td>
        <td>${T(f.address)}</td>
        <td class="num">${f.min_toner_pct!==null&&f.min_toner_pct!==void 0?`${f.min_toner_pct}%`:"—"}</td>
        <td class="num">${f.jobs_count}</td>
        <td class="num">${Number(f.pages_total||0).toLocaleString("pt-BR")}</td>
        <td class="num"><strong>${Number(f.snmp_pages_period||0).toLocaleString("pt-BR")}</strong></td>
      </tr>`).join(""),S=(d.by_user||[]).slice(0,15).map(f=>`<tr>
        <td><strong>${T(f.user_name)}</strong></td>
        <td>${T((f.machines||[]).join(", ")||"—")}</td>
        <td class="num">${f.jobs_count}</td>
        <td class="num"><strong>${Number(f.pages_total||0).toLocaleString("pt-BR")}</strong></td>
      </tr>`).join(""),ne=r.has("PRINTING")?`<section class="block">
        <h2>3. Auditoria de Impressões (LGPD — Sem Coleta de Nomes de Documentos)</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Auditado (Agentes)</span><strong>${Number(d.total_pages||0).toLocaleString("pt-BR")}</strong></div>
          <div class="kpi"><span>Real Impressoras (SNMP)</span><strong>${Number(d.total_snmp_pages||0).toLocaleString("pt-BR")}</strong></div>
          <div class="kpi"><span>Trabalhos Impressos</span><strong>${Number(d.total_jobs||0).toLocaleString("pt-BR")}</strong></div>
          <div class="kpi"><span>Usuários Auditados / Falhas</span><strong>${d.unique_users||0} / ${d.total_errors||0}</strong></div>
        </div>
        <h3>Por Impressora</h3>
        <table>
          <thead><tr><th>Impressora</th><th>Unidade</th><th>Endereço</th><th class="num">Toner Mín.</th><th class="num">Trabalhos</th><th class="num">Agentes</th><th class="num">Período (SNMP)</th></tr></thead>
          <tbody>${Ee||'<tr><td colspan="7">Sem impressões auditadas no período.</td></tr>'}</tbody>
        </table>
        <h3>Por Usuário</h3>
        <table>
          <thead><tr><th>Usuário</th><th>Estações</th><th class="num">Trabalhos</th><th class="num">Páginas</th></tr></thead>
          <tbody>${S||'<tr><td colspan="4">Sem impressões por usuário no período.</td></tr>'}</tbody>
        </table>
      </section>`:"",j=(u.critical_machines||[]).slice(0,20).map(f=>`<tr>
        <td><strong>${T(f.hostname)}</strong></td>
        <td>${T(f.chassis_label||Wt(f.chassis_type))}</td>
        <td>${T(g(f.unit_name))}</td>
        <td class="num">${f.ram_gb} GB</td>
        <td class="num">${f.disk_usage_pct}%</td>
        <td>${T((f.hardware_flags||[]).join(" · "))}</td>
      </tr>`).join(""),ae=r.has("INVENTORY")?`<section class="block">
        <h2>4. Inventário Crítico &amp; Produtividade da Equipe de TI</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Composição da Frota</span><strong>${x.desktops||0} Desktops · ${x.laptops||0} Notebooks</strong></div>
          <div class="kpi"><span>Acessos Remotos / Tarefas / Chat</span><strong>${u.remote_sessions_count||0} / ${u.remote_tasks_count||0} / ${u.chat_messages_count||0}</strong></div>
          <div class="kpi"><span>Desligamentos Auto / Adiamentos</span><strong>${u.auto_shutdowns_count||0} / ${u.user_defers_count||0}</strong></div>
          <div class="kpi"><span>Estações com Alerta Hardware</span><strong>${u.critical_hardware_count||0}</strong></div>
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
      <div class="sub">Prefeitura do Ipojuca · Secretaria Municipal de Saúde · Escopo: <strong>${T(g((I=t.filters)==null?void 0:I.scope_label))}</strong></div>
    </div>
    <div class="meta">
      <div><strong>Período:</strong> ${T((A=t.period)==null?void 0:A.label)} (${T(Et((oe=t.period)==null?void 0:oe.start_iso))} a ${T(Et((J=t.period)==null?void 0:J.end_iso))})</div>
      <div><strong>Emitido em:</strong> ${T(xs(t.generated_at))}</div>
      <div><strong>Responsável:</strong> ${T(t.generated_by)}</div>
    </div>
  </header>
  ${te}
  ${U}
  ${ne}
  ${ae}
  <footer>
    <span>Documento institucional gerado pelo Pulso RMM · Conformidade LGPD (sem coleta de conteúdo/títulos de documentos).</span>
    <span>Prefeitura do Ipojuca - PE</span>
  </footer>
</body>
</html>`}function ca({token:t,units:i=[]}){var ye,Ie,Se,$e,we,ke;const[r,R]=c.useState("30D"),[C,d]=c.useState(""),[u,x]=c.useState(""),[X,D]=c.useState("ALL"),[te,se]=c.useState("ALL"),[U,Ee]=c.useState(["SLA","ENERGY","PRINTING","INVENTORY"]),[S,ne]=c.useState(null),[j,ae]=c.useState(!0),[I,A]=c.useState(!1),[oe,J]=c.useState(null),f=c.useMemo(()=>{const n=new Set;for(const y of i)y.neighborhood&&n.add(g(y.neighborhood));return[...n].sort((y,Z)=>y.localeCompare(Z,"pt-BR"))},[i]),Te=c.useMemo(()=>X==="ALL"?i:i.filter(n=>g(n.neighborhood||"").toLowerCase()===X.toLowerCase()),[i,X]),de=c.useCallback(async()=>{if(t){ae(!0),J(null);try{const n=await je.getExecutiveReport(t,{preset:r,startDate:r==="CUSTOM"?C:null,endDate:r==="CUSTOM"?u:null,unitId:te,neighborhood:X});ne(n)}catch(n){J({err:!0,text:n.message||"Falha ao consolidar relatório executivo."})}finally{ae(!1)}}},[t,r,C,u,te,X]);c.useEffect(()=>{r==="CUSTOM"&&(!C||!u)||de()},[de,r,C,u]);function Me(n){Ee(y=>y.includes(n)?y.length===1?y:y.filter(Z=>Z!==n):[...y,n])}async function Ae(){if(!(!t||I)){A(!0),J(null);try{const{blob:n,filename:y}=await je.downloadExecutiveReportXlsx(t,{preset:r,startDate:r==="CUSTOM"?C:null,endDate:r==="CUSTOM"?u:null,unitId:te,neighborhood:X,sections:U}),Z=window.URL.createObjectURL(n),K=document.createElement("a");K.href=Z,K.download=y,document.body.appendChild(K),K.click(),K.remove(),setTimeout(()=>window.URL.revokeObjectURL(Z),5e3),J({err:!1,text:`Planilha Excel (${y}) gerada e registrada na trilha de auditoria.`})}catch(n){J({err:!0,text:n.message||"Falha ao exportar Excel (.xlsx)."})}finally{A(!1)}}}async function Ce(){var Z,K;if(!S)return;J(null);try{await je.auditExecutiveReportExport(t,{format:"PDF",preset:((Z=S.period)==null?void 0:Z.preset)||r,scope:((K=S.filters)==null?void 0:K.scope_label)||"Rede completa",sections:U})}catch{}const n=la(S,U),y=window.open("","_blank","width=960,height=760");if(!y){J({err:!0,text:"Permita pop-ups no navegador para abrir a visualização de impressão PDF A4."});return}y.document.open(),y.document.write(n),y.document.close(),y.focus(),setTimeout(()=>{try{y.print()}catch{}},350),J({err:!1,text:"Relatório A4 institucional pronto para salvar em PDF (registrado em auditoria)."})}const w=(S==null?void 0:S.sla)||{},$=(S==null?void 0:S.energy)||{},M=(S==null?void 0:S.printing)||{},G=(S==null?void 0:S.inventory_support)||{},V=G.chassis_breakdown||{},ee=(S==null?void 0:S.by_unit_consolidated)||[];return e.jsxs(Ks,{"data-executive-reports":"true",children:[e.jsxs(qs,{children:[e.jsxs(Xs,{children:[e.jsxs(Qs,{children:[e.jsxs("label",{children:["Período",e.jsxs("select",{"data-report-filter":"preset",value:r,onChange:n=>R(n.target.value),children:[e.jsx("option",{value:"TODAY",children:"Últimas 24 horas"}),e.jsx("option",{value:"7D",children:"Últimos 7 dias"}),e.jsx("option",{value:"30D",children:"Últimos 30 dias"}),e.jsx("option",{value:"CURRENT_MONTH",children:"Mês atual"}),e.jsx("option",{value:"PREVIOUS_MONTH",children:"Mês anterior"}),e.jsx("option",{value:"CUSTOM",children:"Personalizado"})]})]}),r==="CUSTOM"&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Data inicial",e.jsx("input",{type:"date",value:C,onChange:n=>d(n.target.value)})]}),e.jsxs("label",{children:["Data final",e.jsx("input",{type:"date",value:u,onChange:n=>x(n.target.value)})]})]}),e.jsxs("label",{children:["Bairro / Distrito",e.jsxs("select",{"data-report-filter":"neighborhood",value:X,onChange:n=>{D(n.target.value),se("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todos os bairros"}),f.map(n=>e.jsx("option",{value:n,children:n},n))]})]}),e.jsxs("label",{children:["Unidade de saúde",e.jsxs("select",{"data-report-filter":"unit",value:te,onChange:n=>se(n.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",Te.length,")"]}),Te.map(n=>e.jsx("option",{value:n.id,children:g(n.name)},n.id))]})]})]}),e.jsxs(Js,{children:[e.jsx(is,{type:"button",onClick:de,disabled:j,title:"Recarregar relatório",children:e.jsx(Ut,{size:14})}),e.jsxs(is,{type:"button","data-report-export":"PDF",disabled:!S||j,onClick:Ce,children:[e.jsx(Lt,{size:14}),e.jsx("span",{children:"Exportar PDF (A4)"})]}),e.jsxs(Zs,{type:"button","data-report-export":"XLSX",disabled:!S||j||I,onClick:Ae,children:[e.jsx(Bt,{size:14}),e.jsx("span",{children:I?"Gerando Excel...":"Exportar Excel (.xlsx)"})]})]})]}),e.jsxs(ea,{children:[e.jsx("span",{className:"sec-title",children:"Seções incluídas no relatório:"}),na.map(n=>{const y=U.includes(n.key);return e.jsxs(ta,{type:"button","data-report-section":n.key,$active:y,onClick:()=>Me(n.key),children:[e.jsx("span",{children:y?"✓":"+"}),e.jsx("span",{children:n.label})]},n.key)})]})]}),oe&&e.jsx(ia,{$err:oe.err,children:oe.text}),j&&!S?e.jsx(Ye,{children:e.jsx(Ke,{children:e.jsx("span",{style:{fontSize:"0.82rem",color:"#64748B"},children:"Consolidando indicadores executivos da Secretaria de Saúde..."})})}):S?e.jsxs(e.Fragment,{children:[e.jsxs(sa,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:["Relatório Executivo — ",g((ye=S.filters)==null?void 0:ye.scope_label)]}),e.jsxs("p",{children:["Período: ",e.jsx("strong",{children:(Ie=S.period)==null?void 0:Ie.label})," (",Et((Se=S.period)==null?void 0:Se.start_iso)," a"," ",Et(($e=S.period)==null?void 0:$e.end_iso),") · ",((we=S.filters)==null?void 0:we.units_count)||0," unidade(s) consolidada(s)"]})]}),e.jsxs("div",{className:"meta-right",children:[e.jsxs("span",{children:["Emitido por ",e.jsx("strong",{children:g(S.generated_by)})]}),e.jsx("span",{children:xs(S.generated_at)})]})]}),e.jsxs(aa,{children:[e.jsxs(mt,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Disponibilidade Geral"]}),e.jsxs("span",{className:"k-val",children:[he(w.overall_availability_pct,1),"%"]}),e.jsxs("span",{className:"k-sub",children:[V.desktops||0," Desk · ",V.laptops||0," Note · ",w.online_network_devices||0,"/",w.total_network_devices||0," Rede"]})]}),e.jsxs(mt,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Energia Real / Frota Mês"]}),e.jsx("span",{className:"k-val",children:H($.real_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[he($.real_kwh,1)," kWh · Frota: ",H($.installed_month_brl),"/mês"]})]}),e.jsxs(mt,{$dot:"#7C3AED",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Páginas Impressas (LGPD)"]}),e.jsx("span",{className:"k-val",children:Number(M.total_pages||0).toLocaleString("pt-BR")}),e.jsxs("span",{className:"k-sub",children:[M.total_jobs||0," trabalho(s) · ",M.unique_users||0," usuário(s)"]})]}),e.jsxs(mt,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Produtividade TI & Críticos"]}),e.jsx("span",{className:"k-val",children:(G.remote_sessions_count||0)+(G.remote_tasks_count||0)+(G.chat_messages_count||0)}),e.jsxs("span",{className:"k-sub",children:[G.critical_hardware_count||0," estação(ões) com alerta de hardware"]})]})]}),U.includes("SLA")&&e.jsxs(Ye,{"data-report-preview":"SLA",children:[e.jsxs(pt,{children:[e.jsxs("h3",{children:[e.jsx(zt,{size:15})," 1. SLA, Disponibilidade e Consolidado por Unidade"]}),e.jsxs("span",{className:"tag",children:[w.open_alerts||0," alerta(s) aberto(s) · ",w.inactive_24h_count||0," inativo(s) >24h"]})]}),e.jsx(Ke,{children:e.jsx(qe,{children:e.jsxs(Xe,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade de saúde"}),e.jsx("th",{children:"Bairro"}),e.jsx("th",{className:"num",children:"PCs Online"}),e.jsx("th",{className:"num",children:"Desk / Note"}),e.jsx("th",{className:"num",children:"Rede Online"}),e.jsx("th",{className:"num",children:"Disp."}),e.jsx("th",{className:"num",children:"Energia Real"}),e.jsx("th",{className:"num",children:"Frota / Mês"}),e.jsx("th",{className:"num",children:"Páginas"}),e.jsx("th",{className:"num",children:"Alertas"})]})}),e.jsx("tbody",{children:ee.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:10,style:{textAlign:"center",color:"#64748B",padding:18},children:"Nenhuma unidade encontrada para o filtro selecionado."})}):ee.map(n=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:g(n.unit_name)}),e.jsx("td",{style:{color:"#64748B"},children:g(n.neighborhood)}),e.jsxs("td",{className:"num",children:[n.online_machines,"/",n.total_machines]}),e.jsxs("td",{className:"num",children:[n.desktops_count||0,"D · ",n.laptops_count||0,"NB",n.other_chassis_count?` · ${n.other_chassis_count}O`:""]}),e.jsxs("td",{className:"num",children:[n.online_network_devices,"/",n.total_network_devices]}),e.jsxs("td",{className:"num",style:{fontWeight:700,color:n.availability_pct>=90?"#166534":"#B45309"},children:[he(n.availability_pct,1),"%"]}),e.jsx("td",{className:"num",children:H(n.energy_real_brl)}),e.jsx("td",{className:"num",children:H(n.energy_installed_month_brl)}),e.jsx("td",{className:"num",children:Number(n.printed_pages||0).toLocaleString("pt-BR")}),e.jsx("td",{className:"num",children:n.open_alerts})]},n.unit_id))})]})})})]}),U.includes("ENERGY")&&e.jsxs(Ye,{"data-report-preview":"ENERGY",children:[e.jsxs(pt,{children:[e.jsxs("h3",{children:[e.jsx(yt,{size:15})," 2. Consumo de Energia Elétrica (Real + Projeção da Frota Instalada)"]}),e.jsxs("span",{className:"tag",children:[g($.city_name)," · ",H($.effective_tariff_brl,3),"/kWh"]})]}),e.jsxs(Ke,{children:[e.jsxs(ns,{children:[e.jsxs(De,{children:[e.jsx("span",{className:"ms-lbl",children:"Potência Instantânea"}),e.jsxs("strong",{className:"ms-val",children:[Math.round(Number($.live_watts||0))," W"]}),e.jsx("span",{className:"ms-hint",children:"Equipamentos online agora"})]}),e.jsxs(De,{children:[e.jsxs("span",{className:"ms-lbl",children:["Consumo Real (",(ke=S.period)==null?void 0:ke.label,")"]}),e.jsx("strong",{className:"ms-val",children:H($.real_cost_brl)}),e.jsxs("span",{className:"ms-hint",children:[he($.real_kwh,2)," kWh · ",he($.co2_kg,2)," kg CO₂"]})]}),e.jsxs(De,{children:[e.jsx("span",{className:"ms-lbl",children:"Gasto Fora do Expediente"}),e.jsx("strong",{className:"ms-val",children:H($.after_hours_cost_brl)}),e.jsxs("span",{className:"ms-hint",children:["Economia potencial: ",H($.estimated_monthly_savings_brl),"/mês"]})]}),e.jsxs(De,{children:[e.jsx("span",{className:"ms-lbl",children:"Frota Instalada (Hora / Dia / Mês)"}),e.jsxs("strong",{className:"ms-val",children:[H($.installed_month_brl),"/mês"]}),e.jsxs("span",{className:"ms-hint",children:[H($.installed_hour_brl),"/h · ",H($.installed_day_brl),"/dia"]})]})]}),($.top_consumers||[]).length>0&&e.jsx(qe,{children:e.jsxs(Xe,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Top Consumidores (PCs e Ativos de Rede)"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{children:"Categoria"}),e.jsx("th",{className:"num",children:"Potência"}),e.jsx("th",{className:"num",children:"kWh Período"}),e.jsx("th",{className:"num",children:"Custo Real"})]})}),e.jsx("tbody",{children:$.top_consumers.slice(0,10).map((n,y)=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:g(n.name)}),e.jsx("td",{style:{color:"#64748B"},children:g(n.unit_name)}),e.jsx("td",{children:gs(n)}),e.jsxs("td",{className:"num",children:[Math.round(Number(n.live_watts||0))," W"]}),e.jsx("td",{className:"num",children:he(n.period_kwh,2)}),e.jsx("td",{className:"num",style:{fontWeight:700},children:H(n.period_cost_brl)})]},`${n.asset_type}-${n.id||y}`))})]})})]})]}),U.includes("PRINTING")&&e.jsxs(Ye,{"data-report-preview":"PRINTING",children:[e.jsxs(pt,{children:[e.jsxs("h3",{children:[e.jsx(Lt,{size:15})," 3. Auditoria de Impressões por Impressora e Usuário"]}),e.jsxs("span",{className:"tag",children:[e.jsx(Pt,{size:11,style:{verticalAlign:"middle",marginRight:4}}),"LGPD · Sem coleta de títulos de documentos"]})]}),e.jsx(Ke,{children:e.jsxs(ra,{children:[e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:"0.75rem",fontWeight:700,marginBottom:6,color:"#475569"},children:["Ranking por Impressora (",(M.by_printer||[]).length,")"]}),e.jsx(qe,{children:e.jsxs(Xe,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Impressora"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{className:"num",children:"Toner"}),e.jsx("th",{className:"num",children:"Agentes"}),e.jsx("th",{className:"num",children:"Real (SNMP)"})]})}),e.jsx("tbody",{children:(M.by_printer||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:5,style:{textAlign:"center",color:"#64748B",padding:14},children:"Sem impressões registradas no período."})}):M.by_printer.slice(0,10).map((n,y)=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:g(n.name)}),e.jsx("td",{style:{color:"#64748B"},children:g(n.unit_name)}),e.jsx("td",{className:"num",children:n.min_toner_pct!==null&&n.min_toner_pct!==void 0?`${n.min_toner_pct}%`:"—"}),e.jsx("td",{className:"num",children:Number(n.pages_total||0).toLocaleString("pt-BR")}),e.jsx("td",{className:"num",style:{fontWeight:700},children:Number(n.snmp_pages_period||0).toLocaleString("pt-BR")})]},`${n.device_id||n.name}-${y}`))})]})})]}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:"0.75rem",fontWeight:700,marginBottom:6,color:"#475569"},children:["Ranking por Usuário (",(M.by_user||[]).length,")"]}),e.jsx(qe,{children:e.jsxs(Xe,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Usuário"}),e.jsx("th",{children:"Estações"}),e.jsx("th",{className:"num",children:"Trab."}),e.jsx("th",{className:"num",children:"Páginas"})]})}),e.jsx("tbody",{children:(M.by_user||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:4,style:{textAlign:"center",color:"#64748B",padding:14},children:"Sem usuários auditados no período."})}):M.by_user.slice(0,10).map(n=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:n.user_name}),e.jsx("td",{style:{color:"#64748B"},children:(n.machines||[]).join(", ")||"—"}),e.jsx("td",{className:"num",children:n.jobs_count}),e.jsx("td",{className:"num",style:{fontWeight:700},children:Number(n.pages_total||0).toLocaleString("pt-BR")})]},n.user_name))})]})})]})]})})]}),U.includes("INVENTORY")&&e.jsxs(Ye,{"data-report-preview":"INVENTORY",children:[e.jsxs(pt,{children:[e.jsxs("h3",{children:[e.jsx(us,{size:15})," 4. Inventário Crítico & Produtividade da Equipe de TI"]}),e.jsxs("span",{className:"tag",children:[e.jsx(Ot,{size:11,style:{verticalAlign:"middle",marginRight:4}}),V.desktops||0," Desktop(s) · ",V.laptops||0," Notebook(s)",(V.mini_pcs||0)+(V.all_in_ones||0)+(V.servers||0)>0?` · ${(V.mini_pcs||0)+(V.all_in_ones||0)+(V.servers||0)} outro(s)`:""]})]}),e.jsxs(Ke,{children:[e.jsxs(ns,{children:[e.jsxs(De,{children:[e.jsx("span",{className:"ms-lbl",children:"Desktops × Notebooks"}),e.jsxs("strong",{className:"ms-val",children:[V.desktops||0," / ",V.laptops||0]}),e.jsxs("span",{className:"ms-hint",children:["Total: ",G.total_machines||0," estação(ões) no escopo"]})]}),e.jsxs(De,{children:[e.jsx("span",{className:"ms-lbl",children:"Acessos Remotos (RustDesk)"}),e.jsx("strong",{className:"ms-val",children:G.remote_sessions_count||0}),e.jsx("span",{className:"ms-hint",children:"Sessões iniciadas no período"})]}),e.jsxs(De,{children:[e.jsx("span",{className:"ms-lbl",children:"Tarefas Remotas / Chat TI"}),e.jsxs("strong",{className:"ms-val",children:[G.remote_tasks_count||0," / ",G.chat_messages_count||0]}),e.jsx("span",{className:"ms-hint",children:"Ações assinadas e mensagens"})]}),e.jsxs(De,{children:[e.jsx("span",{className:"ms-lbl",children:"Desligamentos Auto / Adiamentos"}),e.jsxs("strong",{className:"ms-val",children:[G.auto_shutdowns_count||0," / ",G.user_defers_count||0]}),e.jsx("span",{className:"ms-hint",children:"Política fora do expediente"})]})]}),e.jsx(qe,{children:e.jsxs(Xe,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsxs("th",{children:["Estações com Pontos de Atenção (",(G.critical_machines||[]).length,")"]}),e.jsx("th",{children:"Tipo"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{className:"num",children:"RAM"}),e.jsx("th",{className:"num",children:"Disco"}),e.jsx("th",{children:"Alertas de Hardware / Energia"})]})}),e.jsx("tbody",{children:(G.critical_machines||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:6,style:{textAlign:"center",color:"#166534",padding:14,fontWeight:600},children:"Nenhuma estação com disco cheio, RAM crítica ou temperatura elevada neste escopo."})}):G.critical_machines.slice(0,15).map(n=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:n.hostname}),e.jsx("td",{children:n.chassis_label||Wt(n.chassis_type)}),e.jsx("td",{style:{color:"#64748B"},children:g(n.unit_name)}),e.jsxs("td",{className:"num",children:[n.ram_gb," GB"]}),e.jsxs("td",{className:"num",children:[n.disk_usage_pct,"%"]}),e.jsx("td",{children:(n.hardware_flags||[]).map(y=>e.jsx(oa,{$tone:y.includes("Disco")||y.includes("Temperatura")?"crit":"warn",children:y},y))})]},n.id))})]})})]})]})]}):null]})}const ha=p.div`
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
`,ma=p.div`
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
`,Qe=p.button`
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
`,pa=p.div`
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
`,ut=p.button`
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
`,ua=p.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,xt=p.div`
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
`,ds=p.div`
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
`,xa=p.div`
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
`,ga=p.button`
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
`,fa=p.div`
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
`,ba=p.button`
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
`,_a=p.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  margin-top: 3px;
`,ja=p.button`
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
`,Ea=p.div`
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
`,ya=p.div`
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
`,Sa=p.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.sm};
  padding: 2px;
`,Na=p.button`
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
`,ls=p.div`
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
`,cs=p.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
`,hs=p.div`
  width: 100%;
  overflow-x: auto;
`,ms=p.table`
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
`,gt=p.span`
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
`,Oe=p.button`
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
`,Dt=p.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:t})=>t.colors.textSecondary};
  font-size: 0.82rem;
`,va=p.div`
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
`,Aa=p.span`
  margin-left: 5px;
  font-size: 0.68rem;
  font-weight: 700;
  opacity: 0.78;
  font-variant-numeric: tabular-nums;
`,ps=p.div`
  margin-top: 2px;
  font-family: ${({theme:t})=>t.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.69rem;
  font-weight: 600;
  color: #0f766e;
`,$a=p.div`
  margin-top: 2px;
  font-size: 0.66rem;
  color: ${({theme:t})=>t.colors.textMuted||t.colors.textSecondary};
  white-space: nowrap;
`;function Tt(t){if(!t)return"—";const i=new Date(t);return Number.isNaN(i.getTime())?"—":i.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"})}const ft={AUTH_LOGIN_SUCCESS:"Login realizado",AUTH_LOGIN_FAILED:"Tentativa de login negada",AUTH_LOGOUT:"Logout realizado",AUTH_PASSWORD_CHANGED:"Senha própria alterada",AUTH_PASSWORD_CHANGE_FAILED:"Falha na troca de senha",USER_CREATED:"Usuário criado",USER_UPDATED:"Usuário editado",USER_PASSWORD_RESET:"Senha redefinida (Admin)",USER_DELETED:"Usuário excluído",REMOTE_SESSION_STARTED:"Acesso remoto iniciado",REMOTE_SESSION_ENDED:"Acesso remoto encerrado",REMOTE_PASSWORD_ROTATED:"Senha remota rotacionada",REMOTE_CONFIG_UPDATED:"Config. de acesso remoto atualizada",REMOTE_RECORDING_VIEWED:"Gravação remota assistida",REMOTE_RECORDING_EXPORTED:"Gravação remota exportada",REMOTE_RECORDING_VERIFIED:"Integridade SHA-256 verificada",REMOTE_RECORDING_PURGED:"Gravação expurgada (retenção)",REMOTE_RECORDING_RECOMPRESS_TRIGGERED:"Compactação MP4 disparada",SECURITY_BLOCKED_RECORDING_SPOOF:"Spoof de gravação bloqueado",SECURITY_RECORDING_POLICY_WEAKENED:"Política de auditoria enfraquecida",AUDIT_CHAIN_VERIFIED:"Cadeia de auditoria verificada",AUDIT_LOG_EXPORTED:"Trilha de auditoria exportada",REMOTE_TASK_DISPATCHED:"Ação remota enviada",REMOTE_TASK_RESULT:"Retorno de ação remota",REMOTE_TASK_DISPATCH_ERROR:"Erro ao despachar ação",MANUAL_TELEMETRY_REFRESH:"Coleta manual de telemetria",AGENT_OTA_UPDATE_REQUESTED:"Atualização OTA enviada",AGENT_OTA_UPDATE_ALL_REQUESTED:"Atualização OTA global",AGENT_INSTALLER_DOWNLOADED:"Instalador baixado",AGENT_AUTO_ENROLLED:"Estação cadastrada",AGENT_REBOUND:"Reassociação de hardware",AGENT_REVOKED:"Agente revogado",AGENT_UNREVOKED:"Agente reativado",AGENT_DISCONNECTED:"Agente desconectado",AGENT_AUTH_FAILED:"Auth de agente recusada",AGENT_MESSAGE_SENT:"Mensagem enviada (TI)",AGENT_MESSAGE_RECEIVED:"Mensagem recebida (PC)",AGENT_MESSAGES_ACKNOWLEDGED:"Conversa visualizada / atendida",ENDPOINT_POLICY_CREATED:"Política de bloqueio criada",ENDPOINT_POLICY_UPDATED:"Política de bloqueio atualizada",ENDPOINT_POLICY_DELETED:"Política de bloqueio removida",ENDPOINT_POLICY_ENFORCED:"Bloqueio aplicado na estação",ENDPOINT_CATEGORY_CREATED:"Categoria de sites criada",ENDPOINT_CATEGORY_UPDATED:"Categoria de sites atualizada",ENDPOINT_CATEGORY_DELETED:"Categoria de sites excluída",ENDPOINT_CATEGORY_RESET:"Categoria de sites restaurada",NETWORK_DEVICE_CREATED:"Ativo de rede cadastrado",NETWORK_DEVICE_UPDATED:"Ativo de rede atualizado",NETWORK_DEVICE_DELETED:"Ativo de rede removido",NETWORK_DEVICE_PROBE_NOW:"Teste manual de ativo de rede",NETWORK_ALERT_ACKNOWLEDGED:"Alerta de ativo reconhecido",NETWORK_DISCOVERY_REQUESTED:"Varredura de rede solicitada",NETWORK_DISCOVERY_COMPLETED:"Varredura de rede concluída",UNIT_PROBE_UPDATED:"Sonda local da unidade atualizada",MACHINE_RELOCATED:"Estação movida",MACHINE_REMOVED_TO_REVOKED:"Estação movida para Revogados",MACHINE_DELETED:"Estação removida",UNIT_CREATED:"Unidade criada",UNIT_UPDATED:"Unidade editada",UNIT_DELETED:"Unidade excluída",UNIT_CORPORATE_TEMPLATE_APPLIED:"Planta empresarial (2 andares) aplicada",UNIT_LAYOUT_REORGANIZED:"Corredores da planta reorganizados",SECTOR_CREATED:"Setor criado",SECTOR_UPDATED:"Setor editado",SECTOR_DELETED:"Setor excluído",SECURITY_BLOCKED_ARBITRARY_COMMAND:"Comando livre bloqueado",SECURITY_BLOCKED_UNKNOWN_TASK:"Tarefa desconhecida bloqueada",SECURITY_BLOCKED_INSUFFICIENT_ROLE:"Ação bloqueada (RBAC)",SECURITY_BLOCKED_TASK_RESULT_SPOOF:"Spoof de tarefa bloqueado",SECURITY_BLOCKED_ACTIVE_AGENT_REBIND:"Rebind ativo bloqueado",HARDWARE_KEY_CONFLICT:"Conflito de hardware",NETWORK_DEVICE_IP_CHANGED:"IP DHCP atualizado automaticamente",ENERGY_SETTINGS_UPDATED:"Tarifa de energia atualizada",UNIT_ENERGY_SETTINGS_UPDATED:"Regime 24h/expediente da unidade atualizado",MACHINE_ENERGY_CALIBRATED:"Potência (W) da estação calibrada",MACHINE_CHASSIS_UPDATED:"Tipo de equipamento atualizado (Desktop/Notebook)",NETDEV_ENERGY_CALIBRATED:"Potência (W) do ativo calibrada",EXECUTIVE_REPORT_EXPORTED:"Relatório executivo exportado",POWER_SCHEDULE_CREATED:"Agenda de desligamento criada",POWER_SCHEDULE_UPDATED:"Agenda de desligamento atualizada",POWER_SCHEDULE_DELETED:"Agenda de desligamento removida",AGENT_POWER_SCHEDULED_SHUTDOWN:"Desligamento automático executado",AGENT_POWER_USER_DEFERRED:"Desligamento adiado pelo usuário"};function Mt(t){if(!t)return"—";const i=String(t).split(",")[0].trim().replace(/^::ffff:/i,"");return i?i==="::1"?"127.0.0.1":i:"—"}function Ft(t){if(!t)return{};if(typeof t=="object"&&!Array.isArray(t))return t;if(typeof t=="string")try{const i=JSON.parse(t);return i&&typeof i=="object"?i:{}}catch{return{}}return{}}function bt(t,i){const r=Ft(t==null?void 0:t.details_json),R=[t==null?void 0:t.machine_ip,r==null?void 0:r.machine_ip,t!=null&&t.machine_id?i==null?void 0:i.get(Number(t.machine_id)):null];for(const C of R){const d=Mt(C);if(d&&d!=="—"&&d!=="0.0.0.0"&&d!=="127.0.0.1")return d}return null}function wa(t){return!!(!t||t==="—"||t==="127.0.0.1"||t==="0.0.0.0"||t==="localhost"||/^10\./.test(t)||/^192\.168\./.test(t)||/^172\.(1[6-9]|2\d|3[0-1])\./.test(t))}function ka(t){return!t||t==="—"?"":t==="127.0.0.1"?"Localhost (VPS)":wa(t)?"Rede interna":"NAT / Internet"}function Ra(t){const i=Math.max(0,Math.round(Number(t||0)));if(i<60)return`${i}s`;const r=Math.floor(i/60),R=i%60;return r<60?`${r}m ${R}s`:`${Math.floor(r/60)}h ${r%60}m`}function _t(t=""){const i=String(t).toUpperCase();return i.startsWith("REMOTE_SESSION")||i.startsWith("REMOTE_RECORDING")||i==="REMOTE_PASSWORD_ROTATED"||i==="REMOTE_CONFIG_UPDATED"?{category:"REMOTE",color:"#0F766E",bg:"rgba(15, 118, 110, 0.12)"}:i.startsWith("SECURITY_")||i.startsWith("AUDIT_")||i.startsWith("ENDPOINT_POLICY")||i.startsWith("ENDPOINT_CATEGORY")||i.includes("FAILED")||i.includes("REVOKED")||i.includes("CONFLICT")||i.includes("ERROR")?i==="AUDIT_CHAIN_VERIFIED"||i==="AUDIT_LOG_EXPORTED"?{category:"SECURITY",color:"#0F766E",bg:"rgba(15, 118, 110, 0.11)"}:{category:"SECURITY",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"}:i.startsWith("REMOTE_TASK")||i.startsWith("AGENT_OTA")||i.startsWith("AGENT_POWER")||i==="MANUAL_TELEMETRY_REFRESH"||i.startsWith("AGENT_MESSAGE")?{category:"TASKS",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"}:i.startsWith("USER_")||i.startsWith("AUTH_")?{category:"USERS",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"}:{category:"INFRA",color:"#475569",bg:"rgba(100, 116, 139, 0.11)"}}function jt(t,i=""){if(!t)return"—";let r=t;if(typeof t=="string")try{r=JSON.parse(t)}catch{return t.slice(0,160)}if(typeof r!="object"||r===null)return String(r);const R=String(i||"").toUpperCase();if(R==="REMOTE_SESSION_STARTED"){const d=[];return r.rustdesk_id&&d.push(`RustDesk ID ${r.rustdesk_id}`),r.reason?d.push(`Motivo: ${r.reason}`):d.push("Acesso remoto desassistido"),(r.unit_name||r.sector_name)&&d.push([r.unit_name,r.sector_name].filter(Boolean).join(" · ")),r.session_uuid&&d.push(`Sessão ${String(r.session_uuid).slice(0,8)}`),d.join(" · ")}if(R==="REMOTE_SESSION_ENDED"){const d=[];return r.duration_seconds!==void 0&&r.duration_seconds!==null&&d.push(`Duração: ${Ra(r.duration_seconds)}`),r.ended_by==="RUSTDESK_CLOSED"?d.push("Encerrado ao fechar RustDesk"):r.ended_by==="DASHBOARD_OPERATOR"&&d.push("Encerrado pelo painel"),r.password_rotation_requested&&d.push("Rotação de senha solicitada"),(r.unit_name||r.sector_name)&&d.push([r.unit_name,r.sector_name].filter(Boolean).join(" · ")),d.join(" · ")||"Sessão remota encerrada"}if(R==="REMOTE_PASSWORD_ROTATED"){const d=[];return d.push(r.rotation_reason==="POST_SESSION"?"Nova senha aplicada após encerramento da sessão":"Nova senha criptografada aplicada na estação"),r.rustdesk_id&&d.push(`RustDesk ID ${r.rustdesk_id}`),(r.unit_name||r.sector_name)&&d.push([r.unit_name,r.sector_name].filter(Boolean).join(" · ")),(Number(r.unattended_ready)===1||r.unattended_ready===!0)&&d.push("Acesso desassistido pronto"),d.join(" · ")}if(R==="REMOTE_CONFIG_UPDATED"){const d=[];return r.server_host&&d.push(`Servidor ${r.server_host}`),r.default_access_mode&&d.push(`Modo: ${r.default_access_mode==="UNATTENDED"?"Desassistido":r.default_access_mode}`),r.recording_enabled!==void 0&&d.push(Number(r.recording_enabled)||r.recording_enabled===!0?`Gravação ativa (${r.recording_retention_days||30}d)`:"Gravação desativada"),d.push(Number(r.is_enabled)||r.is_enabled===!0?"Acesso ativo":"Acesso desativado"),d.join(" · ")}if(R==="REMOTE_RECORDING_VIEWED"){const d=["Reprodução auditada no player"];return r.session_operator_name&&d.push(`Sessão de ${r.session_operator_name}`),r.frame_count&&d.push(`${r.frame_count} quadro(s)`),r.session_uuid&&d.push(`Sessão ${String(r.session_uuid).slice(0,8)}`),d.join(" · ")}if(R==="REMOTE_RECORDING_EXPORTED"){const d=[`Exportação ${String(r.format||"webm").toUpperCase()}`];return r.frame_count&&d.push(`${r.frame_count} quadro(s)`),r.session_uuid&&d.push(`Sessão ${String(r.session_uuid).slice(0,8)}`),d.join(" · ")}if(R==="REMOTE_RECORDING_VERIFIED"){const u=[r.valid===!0||Number(r.valid)===1?"Selo SHA-256 + AES-256-GCM íntegro":"Divergência de integridade detectada"];return r.total_frames&&u.push(`${r.verified_frames||0}/${r.total_frames} quadros`),r.session_uuid&&u.push(`Sessão ${String(r.session_uuid).slice(0,8)}`),u.join(" · ")}if(R==="SECURITY_RECORDING_POLICY_WEAKENED")return r.summary?`Alerta anti-sabotagem: ${r.summary}`:Array.isArray(r.changes)&&r.changes.length>0?`Alerta anti-sabotagem: ${r.changes.map(d=>`${d.label||d.field}: ${d.before} → ${d.after}`).join(" | ")}`:"Alerta anti-sabotagem: redução de controle de auditoria remota";if(R==="AUDIT_CHAIN_VERIFIED"){const u=r.valid===!0||Number(r.valid)===1?`Cadeia HMAC-SHA-256 íntegra (${r.total_checked||0} registro(s) selado(s))`:`Quebra detectada no registro #${r.first_broken_id||"?"}`;return r.chain_head_hash?`${u} · Selo ${String(r.chain_head_hash).slice(0,14)}…`:u}if(R==="AUDIT_LOG_EXPORTED"){const u=[`Exportação forense ${String(r.format||"csv").toUpperCase()}`,`${r.row_count||0} registro(s)`];return r.export_sha256&&u.push(`SHA-256 ${String(r.export_sha256).slice(0,14)}…`),u.join(" · ")}if(R==="REMOTE_RECORDING_RECOMPRESS_TRIGGERED"){const d=Number(r.pending_frames_count||0),u=Number(r.pending_frames_mb||0).toFixed(1);return`Compactação MP4 H.264 sob demanda · ${d} vídeo(s) pendente(s) (${u} MB em quadros brutos)`}if(R==="REMOTE_RECORDING_PURGED")return`${r.reason==="STORAGE_QUOTA_FIFO"?"Limite de armazenamento (FIFO)":"Prazo de retenção vencido"} · Metadados e selo SHA-256 preservados${r.session_uuid?` · Sessão ${String(r.session_uuid).slice(0,8)}`:""}`;if(r.task_title&&r.output_summary)return`${r.task_title} (${r.status||"OK"}): ${String(r.output_summary).slice(0,160)}`;if(r.task_title&&r.task_code)return`${r.task_title} (${r.task_code}) · ${r.task_id||""}`.replace(/\s*·\s*$/,"");const C=Object.entries(r).filter(([,d])=>d!=null&&d!=="").slice(0,5).map(([d,u])=>{const x=typeof u=="object"?JSON.stringify(u):String(u);return`${d}: ${x}`});return C.length>0?C.join(" · "):"—"}function Ca({token:t,units:i=[],allMachines:r=[],alerts:R=[],networkAlerts:C=[],currentUser:d,latestAuditEvent:u=null,auditTargetRequest:x=null,onConsumeAuditTarget:X=null,energySyncNonce:D=0,unseenAlertsCount:te=0,onMarkAlertsSeen:se,onOpenMachineInMap:U,onOpenEnergySettings:Ee,onOpenPowerSchedules:S,onRefreshFleet:ne}){const j=(d==null?void 0:d.role)==="ADMIN_N2",ae=(d==null?void 0:d.role)==="DEMO",[I,A]=c.useState(()=>j&&(x!=null&&x.machineId)?"AUDIT":"ALERTS"),[oe,J]=c.useState(""),[f,Te]=c.useState("ALL"),[de,Me]=c.useState("ALL"),[Ae,Ce]=c.useState("ALL"),[w,$]=c.useState([]),[M,G]=c.useState(0),[V,ee]=c.useState(!1),[ye,Ie]=c.useState(null),[Se,$e]=c.useState(0),[we,ke]=c.useState(!1),[n,y]=c.useState(!1),[Z,K]=c.useState(""),[le,a]=c.useState(""),[N,L]=c.useState(""),[_,W]=c.useState("ALL"),[k,E]=c.useState(()=>j&&(x!=null&&x.machineId)?String(x.machineId):"ALL"),[me,pe]=c.useState(()=>j&&(x!=null&&x.machineId)?x:null),[Fe,Je]=c.useState([]),[Ne,Gt]=c.useState("ALL"),[ue,Ze]=c.useState(""),[xe,et]=c.useState(""),[fs,tt]=c.useState("ALL"),[St,Ht]=c.useState(!1),[ge,st]=c.useState(null),[Nt,Vt]=c.useState(!1),[Yt,at]=c.useState(""),[Kt,ze]=c.useState(""),[qt,Ue]=c.useState([]),[Xt,Qt]=c.useState(null),rt=c.useRef(0),We=c.useRef(new Set),vt=c.useRef(null),Jt=100,Ge=c.useCallback(s=>{if(!s||s==="ALL")return{userId:null,actorEmail:""};if(s.startsWith("id:")){const o=Number(s.slice(3));return{userId:Number.isFinite(o)&&o>0?o:null,actorEmail:""}}return s.startsWith("email:")?{userId:null,actorEmail:s.slice(6).trim().toLowerCase()}:{userId:null,actorEmail:""}},[]),bs=c.useCallback(s=>{if(tt(s),s==="ALL"){Ze(""),et("");return}const o=new Date,l=v=>`${v.getFullYear()}-${String(v.getMonth()+1).padStart(2,"0")}-${String(v.getDate()).padStart(2,"0")}`,h=l(o),b=new Date(o);s==="7D"?b.setDate(b.getDate()-6):s==="30D"&&b.setDate(b.getDate()-29),Ze(l(b)),et(h)},[]),At=c.useCallback(async()=>{if(!(!t||!j))try{const s=await je.getAuditActors(t);Array.isArray(s==null?void 0:s.actors)&&Je(s.actors)}catch{}},[t,j]);c.useEffect(()=>{j&&At()},[j,At]),c.useEffect(()=>{!j||!(x!=null&&x.machineId)||(A("AUDIT"),E(String(x.machineId)),pe(x),Gt("ALL"),Ze(""),et(""),tt("ALL"),W("ALL"),a(""),L(""),X==null||X())},[j,x,X]);const _s=c.useMemo(()=>{const s=new Map;for(const l of i||[])l!=null&&l.id&&s.set(Number(l.id),g(l.name||`Unidade #${l.id}`));const o=new Map;for(const l of r||[]){if(!(l!=null&&l.id))continue;const h=s.get(Number(l.unit_id))||g(l.unit_name||"Sem unidade");o.has(h)||o.set(h,[]),o.get(h).push(l)}return Array.from(o.entries()).sort(([l],[h])=>l.localeCompare(h,"pt-BR")).map(([l,h])=>({unitName:l,machines:[...h].sort((b,v)=>String(b.hostname||"").localeCompare(String(v.hostname||""),"pt-BR"))}))},[i,r]),q=c.useMemo(()=>{if(k==="ALL")return null;const s=Number(k),o=(r||[]).find(l=>Number(l.id)===s);return o||(me&&Number(me.machineId)===s?{id:s,hostname:me.hostname||`Estação #${s}`,ip_address:me.ipAddress||"",unit_name:me.unitName||"",sector_name:me.sectorName||""}:{id:s,hostname:`Estação #${s}`,ip_address:"",unit_name:"",sector_name:""})},[k,r,me]),$t=c.useMemo(()=>k==="ALL"?null:(r||[]).find(s=>Number(s.id)===Number(k)&&!Number(s.is_revoked))||null,[k,r]),js=!!(q&&Number(q.is_revoked)),wt=c.useCallback((s,o)=>{const l=r||[];let h=s!=null&&s.machine_id&&l.find(O=>Number(O.id)===Number(s.machine_id))||null;if(!h&&o&&o!=="—"){const O=String(o).trim().toLowerCase();h=l.find(m=>!Number(m.is_revoked)&&String(m.hostname||"").trim().toLowerCase()===O)||l.find(m=>String(m.hostname||"").trim().toLowerCase()===O)||null}const b=!!(h&&Number(h.is_revoked));return{machine:h,isActive:!!(h&&!b),isRevoked:b}},[r]),Es=c.useCallback((s,o)=>{var l;ze(""),s!=null&&s.machine_id?(E(String(s.machine_id)),pe({machineId:Number(s.machine_id),hostname:o&&o!=="—"?o:`Estação #${s.machine_id}`})):o&&o!=="—"&&(E("ALL"),pe(null),a(o)),(l=vt.current)==null||l.scrollIntoView({behavior:"smooth",block:"nearest"})},[]),ys=c.useCallback((s,o)=>{var O;const{machine:l,isActive:h,isRevoked:b}=wt(s,o);if(h&&U){ze(""),U(l);return}const v=g(o||`Estação #${(s==null?void 0:s.machine_id)||""}`);ze(b?`A estação ${v} está em Inventário → Revogados (oculta do Mapa 3D). Exibindo os logs dela abaixo.`:`A estação ${v} não está mais cadastrada no painel. Exibindo os logs históricos abaixo.`),s!=null&&s.machine_id?(E(String(s.machine_id)),pe({machineId:Number(s.machine_id),hostname:v})):o&&o!=="—"&&(E("ALL"),pe(null),a(o)),(O=vt.current)==null||O.scrollIntoView({behavior:"smooth",block:"nearest"})},[wt,U]);c.useEffect(()=>{const s=setTimeout(()=>{L(le.trim())},220);return()=>clearTimeout(s)},[le]);const Be=c.useMemo(()=>{const s=new Map;for(const o of r||[])o!=null&&o.id&&(o!=null&&o.ip_address)&&s.set(Number(o.id),o.ip_address);return s},[r]),Le=d!=null&&d.id?`rmm.lastSeenAuditId.${d.id}`:"rmm.lastSeenAuditId.anon",[fe,ot]=c.useState(()=>{try{const s=window.localStorage.getItem(Le),o=Number(s);return Number.isFinite(o)&&o>0?o:null}catch{return null}});c.useEffect(()=>{try{const s=window.localStorage.getItem(Le),o=Number(s);ot(Number.isFinite(o)&&o>0?o:null),Ue([])}catch{ot(null),Ue([])}},[Le]);const ve=c.useMemo(()=>{const s=w.reduce((o,l)=>Math.max(o,Number(l.id||0)),0);return Math.max(s,Number(Se||0))},[w,Se]);c.useEffect(()=>{if(!(!j||ve<=0)&&fe===null){ot(ve),Ue([]);try{window.localStorage.setItem(Le,String(ve))}catch{}}},[j,ve,fe,Le]),c.useEffect(()=>{if(!(!j||I!=="AUDIT"||ve<=0)&&(Ue([]),fe===null||ve>fe)){ot(ve);try{window.localStorage.setItem(Le,String(ve))}catch{}}},[j,I,ve,fe,Le]);const Zt=c.useMemo(()=>{if(!j||I==="AUDIT"||fe===null)return 0;const s=new Set;for(const o of qt)Number(o)>fe&&s.add(Number(o));if(_==="ALL"&&!N&&k==="ALL")for(const o of w){const l=Number(o.id||0);l>fe&&s.add(l)}return s.size>0?s.size:Se>fe?1:0},[j,I,fe,qt,w,_,N,k,Se]);c.useEffect(()=>{I==="ALERTS"&&te>0&&se&&se()},[I,te,se]);const be=c.useCallback(async({silent:s=!1,append:o=!1,offset:l=0}={})=>{if(!t||!j)return;const h=++rt.current;o?y(!0):s||ke(!0),K("");try{const b=k!=="ALL"?Number(k):null,{userId:v,actorEmail:O}=Ge(Ne),m=await je.getAuditLogs(t,{category:_,q:N,machineId:Number.isFinite(b)&&b>0?b:null,userId:v,actorEmail:O,dateFrom:ue,dateTo:xe,limit:Jt,offset:l});if(h!==rt.current)return;const z=Array.isArray(m==null?void 0:m.logs)?m.logs:[],Q=typeof(m==null?void 0:m.total)=="number"?m.total:z.length;o?$(P=>{const Y=new Set(P.map(Re=>Number(Re.id))),re=[...P,...z.filter(Re=>!Y.has(Number(Re.id)))];return ee(re.length<Q),re}):s&&l===0?$(P=>{const Y=new Set(z.map(kt=>Number(kt.id))),re=P.filter(kt=>!Y.has(Number(kt.id))),Re=[...z,...re];return ee(Re.length<Q),Re}):($(z),ee(!!((m==null?void 0:m.has_more)??z.length<Q))),G(Q),m!=null&&m.category_counts&&Ie(m.category_counts);const Pe=Number((m==null?void 0:m.latest_global_id)||0);Pe>0&&$e(P=>Math.max(P,Pe))}catch(b){h===rt.current&&K((b==null?void 0:b.message)||"Não foi possível carregar a trilha de auditoria.")}finally{h===rt.current&&(o?y(!1):s||ke(!1))}},[t,j,_,N,k,Ne,ue,xe,Ge]);c.useEffect(()=>{j&&be({silent:!1,append:!1,offset:0})},[j,be]),c.useEffect(()=>{if(!j||I!=="AUDIT")return;const s=setInterval(()=>{be({silent:!0,append:!1,offset:0})},1e4);return()=>clearInterval(s)},[j,I,be]),c.useEffect(()=>{if(!j||!u||!u.id)return;const s=Number(u.id);if(!s)return;$e(P=>Math.max(P,s));const o=k!=="ALL"?Number(k):null,{userId:l,actorEmail:h}=Ge(Ne),b=new Date(u.created_at||Date.now()),v=Number.isNaN(b.getTime())?"":`${b.getFullYear()}-${String(b.getMonth()+1).padStart(2,"0")}-${String(b.getDate()).padStart(2,"0")}`,O=(!o||Number(u.machine_id)===o)&&(!l||Number(u.user_id)===l)&&(!h||String(u.user_email||u.actor_email||"").toLowerCase()===h)&&(!ue||v&&v>=ue)&&(!xe||v&&v<=xe);if(!We.current.has(s)){if(We.current.add(s),We.current.size>500){const P=We.current.values().next().value;We.current.delete(P)}if(I!=="AUDIT"&&Ue(P=>P.includes(s)?P:[...P,s]),O){const P=_t(u.action_type).category;Ie(Y=>{if(!Y)return Y;const re={...Y,ALL:Number(Y.ALL||0)+1};return P==="REMOTE"?(re.REMOTE=Number(Y.REMOTE||0)+1,re.TASKS=Number(Y.TASKS||0)+1):re[P]!==void 0&&(re[P]=Number(Y[P]||0)+1),re})}}if(!O)return;const z=_t(u.action_type);if(!(_==="ALL"||(_==="TASKS"?z.category==="TASKS"||z.category==="REMOTE":z.category===_)))return;const Pe=N.toLowerCase();if(Pe){const P=bt(u,Be),Y=typeof u.details_json=="string"?u.details_json:JSON.stringify(u.details_json||{});if(![u.action_type,ft[u.action_type]||"",u.user_name,u.user_email,u.machine_hostname,P,u.ip_address,jt(u.details_json,u.action_type),Y].map(Re=>g(String(Re||"")).toLowerCase()).join(" ").includes(Pe))return}$(P=>P.some(Y=>Number(Y.id)===s)?P:(G(Y=>Y+1),[u,...P]))},[j,u,I,_,N,k,Ne,ue,xe,Ge,Be]);const it=c.useMemo(()=>{const s=Date.now(),o=r.map(h=>{const b=h.health_status==="OFFLINE",v=h.last_seen_at?Math.max(0,Math.floor((s-new Date(h.last_seen_at).getTime())/1e3)):0,O=Math.max(0,Math.floor(Number(h.idle_seconds||0))),m=b?v:O;return m<86400||R.some(Q=>Number(Q.machine_id)===Number(h.id)&&Q.metric_name==="INACTIVITY_24H"&&Q.status!=="RESOLVED")?null:{id:`live-inact-${h.id}`,machine_id:h.id,unit_id:h.unit_id,hostname:h.hostname,unit_name:h.unit_name||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"OPEN",message:b?`Estação sem comunicação há mais de 24h (${Math.floor(m/3600)}h).`:`Estação ligada sem interação há mais de 24h (${Math.floor(m/3600)}h).`,created_at:h.last_seen_at||new Date().toISOString()}}).filter(Boolean),l=(C||[]).map(h=>({id:`net-${h.id}`,machine_id:null,network_device_id:h.device_id,unit_id:h.unit_id,hostname:`${h.device_name||"Ativo de Rede"} (${h.device_ip||"LAN"})`,unit_name:h.unit_name||"",severity:h.severity==="OFFLINE"?"CRITICAL":h.severity||"WARNING",metric_name:h.alert_type||"NETWORK_DEVICE",status:h.status||"OPEN",message:h.message,created_at:h.opened_at||new Date().toISOString(),external_ticket_id:h.external_ticket_id||null,is_network_device:!0}));return[...o,...l,...R]},[r,R,C]),nt=c.useMemo(()=>{let s=0,o=0,l=0,h=0;for(const b of it)b.status==="RESOLVED"?h+=1:(s+=1,b.severity==="CRITICAL"&&(o+=1),b.metric_name==="INACTIVITY_24H"&&(l+=1));return{open:s,critical:o,inactivity:l,resolved:h}},[it]),es=c.useMemo(()=>{const s=oe.trim().toLowerCase();return it.filter(o=>{if(f!=="ALL"&&o.severity!==f||de==="OPEN"&&o.status==="RESOLVED"||de==="RESOLVED"&&o.status!=="RESOLVED")return!1;if(Ae!=="ALL"){const l=r.find(b=>Number(b.id)===Number(o.machine_id)),h=o.unit_id||(l==null?void 0:l.unit_id);if(Number(h)!==Number(Ae))return!1}return!(s&&![o.hostname,o.unit_name,o.message,o.metric_name,o.status].map(h=>g(String(h||"")).toLowerCase()).join(" ").includes(s))})},[it,f,de,Ae,oe,r]),ie=c.useMemo(()=>{const s=le.trim().toLowerCase(),o=k!=="ALL"?Number(k):null;return w.filter(l=>{if(o&&Number(l.machine_id)!==o)return!1;const h=_t(l.action_type);if(_!=="ALL"){if(_==="TASKS"){if(h.category!=="TASKS"&&h.category!=="REMOTE")return!1}else if(h.category!==_)return!1}if(s){const b=bt(l,Be),v=typeof l.details_json=="string"?l.details_json:JSON.stringify(l.details_json||{});if(![l.action_type,ft[l.action_type]||"",l.user_name,l.user_email,l.machine_hostname,b,l.ip_address,jt(l.details_json,l.action_type),v].map(m=>g(String(m||"")).toLowerCase()).join(" ").includes(s))return!1}return!0})},[w,_,le,k,Be]);async function Ss(){if(!(!t||!j||St)){Ht(!0),K("");try{const s=await je.verifyAuditChain(t);st((s==null?void 0:s.verification)||null),be({silent:!0,append:!1,offset:0})}catch(s){st({valid:!1,broken_reason:(s==null?void 0:s.message)||"Erro ao verificar a cadeia criptográfica de auditoria."})}finally{Ht(!1)}}}async function Ns(){if(!(!t||!j||Nt)){Vt(!0),K(""),at("");try{const s=k!=="ALL"?Number(k):null,{userId:o,actorEmail:l}=Ge(Ne),{blob:h,filename:b,sha256:v}=await je.exportAuditLogsCsv(t,{category:_,q:N,machineId:Number.isFinite(s)&&s>0?s:null,userId:o,actorEmail:l,dateFrom:ue,dateTo:xe}),O=window.URL.createObjectURL(h),m=document.createElement("a");m.href=O,m.download=b,document.body.appendChild(m),m.click(),m.remove(),setTimeout(()=>window.URL.revokeObjectURL(O),4e3),at(v?`CSV forense baixado e auditado · SHA-256: ${v.slice(0,18)}…`:"CSV forense baixado e auditado."),setTimeout(()=>at(""),7e3),be({silent:!0,append:!1,offset:0})}catch(s){K((s==null?void 0:s.message)||"Falha ao exportar CSV forense.")}finally{Vt(!1)}}}async function vs(){if(!t||!j||ie.length===0)return;const s=m=>String(m??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");let o=ge;if(!o)try{const m=await je.verifyAuditChain(t);o=(m==null?void 0:m.verification)||null,o&&st(o)}catch{}const l=[];if(q&&l.push(`Estação: ${g(q.hostname)}`),Ne!=="ALL"){const m=Fe.find(z=>z.key===Ne);m&&l.push(`Operador: ${g(m.name)}`)}(ue||xe)&&l.push(`Período: ${ue||"Início"} até ${xe||"Hoje"}`),_!=="ALL"&&l.push(`Categoria: ${_}`),le.trim()&&l.push(`Busca: "${le.trim()}"`);const h=ie.map(m=>{const z=Ft(m.details_json),Q=bt(m,Be),Pe=m.machine_hostname||(z==null?void 0:z.hostname)||"—",P=g(m.user_name||m.actor_name||(z==null?void 0:z.operator_name)||"Sistema / Agente"),Y=ft[m.action_type]||m.action_type,re=g(jt(m.details_json,m.action_type));return`<tr>
          <td class="mono">${s(Tt(m.created_at))}</td>
          <td><strong>${s(Y)}</strong><div class="sub">${s(m.action_type)}</div></td>
          <td>${s(P)}${m.user_email?`<div class="sub">${s(m.user_email)}</div>`:""}</td>
          <td class="mono">${s(Pe)}${Q?`<div class="sub">LAN ${s(Q)}</div>`:""}</td>
          <td class="mono">${s(Mt(m.ip_address))}</td>
          <td>${s(re)}</td>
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
        <div><strong>Emitido em:</strong> ${s(new Date().toLocaleString("pt-BR"))} · <strong>Por:</strong> ${s((d==null?void 0:d.name)||(d==null?void 0:d.email)||"Admin N2")}</div>
        <div><strong>Filtros aplicados:</strong> ${s(l.length?l.join(" · "):"Todos os registros")} · <strong>Exibidos:</strong> ${ie.length} de ${Math.max(M,ie.length)}</div>
      </div>
      <div class="seal">
        Cadeia Criptográfica HMAC-SHA-256: ${o?o.valid?"ÍNTEGRA":"ALERTA DE QUEBRA":"N/A"}
        ${o!=null&&o.total_checked?` · ${o.total_checked} registros selados verificados`:""}
        ${o!=null&&o.chain_head_hash?` · Head SHA-256: ${s(o.chain_head_hash)}`:""}
      </div>
      <table>
        <thead><tr><th>Data / Hora</th><th>Evento</th><th>Operador</th><th>Estação / LAN</th><th>Origem (WAN)</th><th>Detalhes</th></tr></thead>
        <tbody>${h}</tbody>
      </table>
      </body></html>`,v=window.open("","_blank","width=1100,height=780");v&&(v.document.open(),v.document.write(b),v.document.close(),setTimeout(()=>{try{v.focus(),v.print()}catch{}},250));const O=k!=="ALL"?Number(k):null;await je.auditReportPrint(t,{machine_id:Number.isFinite(O)&&O>0?O:null,row_count:ie.length,chain_head_hash:(o==null?void 0:o.chain_head_hash)||null,filters:{category:_,machine_id:O,actor:Ne,date_from:ue||null,date_to:xe||null,q:le.trim()||null}}).catch(()=>{}),be({silent:!0,append:!1,offset:0})}function As(s){const o=r.find(l=>Number(l.id)===Number(s.machine_id));o&&(U==null||U(o))}return e.jsxs(ha,{children:[e.jsxs(ma,{children:[e.jsxs("div",{children:[e.jsx("h1",{children:"Monitoramento e auditoria"}),e.jsx("p",{children:"Acompanhamento de incidentes da frota e trilha auditável de ações remotas, acessos e segurança."})]}),e.jsxs("div",{style:{display:"inline-flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[I==="AUDIT"&&j&&e.jsxs(e.Fragment,{children:[e.jsxs(Qe,{type:"button","data-audit-verify-chain-btn":"true",onClick:Ss,disabled:St,title:"Verificar integridade criptográfica HMAC-SHA-256 de toda a trilha de auditoria",children:[e.jsx(Pt,{size:14}),e.jsx("span",{children:St?"Verificando...":"Verificar integridade"})]}),e.jsxs(Qe,{type:"button","data-audit-print-report-btn":"true",onClick:vs,disabled:ie.length===0,title:"Gerar Relatório Forense imprimível (PDF) com selo de integridade",children:[e.jsx(Ot,{size:14}),e.jsx("span",{children:"Relatório (PDF)"})]}),e.jsxs(Qe,{type:"button","data-audit-export-csv-btn":"true",onClick:Ns,disabled:M===0||Nt,title:"Exportar CSV completo do servidor com selo SHA-256 (auditado)",children:[e.jsx(Bt,{size:14}),e.jsx("span",{children:Nt?"Exportando...":`Exportar CSV (${Math.max(M,ie.length)})`})]})]}),e.jsxs(Qe,{type:"button",onClick:()=>{ne==null||ne(),j&&(be(),At())},children:[e.jsx(Ut,{size:14}),e.jsx("span",{children:"Atualizar"})]})]})]}),e.jsxs(pa,{children:[e.jsxs(ut,{type:"button","data-monitoring-tab":"ALERTS",$active:I==="ALERTS",onClick:()=>A("ALERTS"),children:[e.jsx("span",{children:"Alertas da frota"}),te>0&&e.jsx("span",{className:"t-badge","data-alerts-unseen-badge":"true",children:te})]}),e.jsxs(ut,{type:"button","data-monitoring-tab":"ENERGY",$active:I==="ENERGY",onClick:()=>A("ENERGY"),children:[e.jsx(yt,{size:13}),e.jsx("span",{children:"Consumo de Energia"})]}),!ae&&e.jsxs(ut,{type:"button","data-monitoring-tab":"REPORTS",$active:I==="REPORTS",onClick:()=>A("REPORTS"),children:[e.jsx(Ot,{size:13}),e.jsx("span",{children:"Relatórios"})]}),j&&e.jsxs(ut,{type:"button","data-monitoring-tab":"AUDIT",$active:I==="AUDIT",onClick:()=>A("AUDIT"),children:[e.jsx("span",{children:"Trilha de auditoria"}),Zt>0&&e.jsx("span",{className:"t-badge","data-audit-unseen-badge":"true",children:Zt})]})]}),I==="REPORTS"&&!ae?e.jsx(ca,{token:t,units:i}):I==="ENERGY"?e.jsx(Ys,{token:t,units:i,currentUser:d,energySyncNonce:D,onOpenMachineInMap:s=>{const o=r.find(l=>Number(l.id)===Number(s));o&&U&&U(o)},onOpenEnergySettings:Ee,onOpenPowerSchedules:S}):I==="ALERTS"?e.jsxs(e.Fragment,{children:[e.jsxs(ua,{children:[e.jsxs(xt,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Alertas ativos"]}),e.jsx("span",{className:"k-val",children:nt.open})]}),e.jsxs(xt,{$color:"#C81E1E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Críticos abertos"]}),e.jsx("span",{className:"k-val",children:nt.critical})]}),e.jsxs(xt,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Inatividade >24h"]}),e.jsx("span",{className:"k-val",children:nt.inactivity})]}),e.jsxs(xt,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Resolvidos"]}),e.jsx("span",{className:"k-val",children:nt.resolved})]})]}),e.jsxs(ds,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(Ct,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alertas",placeholder:"Buscar estação, unidade, métrica ou mensagem...",value:oe,onChange:s=>J(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por severidade",value:f,onChange:s=>Te(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas severidades"}),e.jsx("option",{value:"CRITICAL",children:"Crítico"}),e.jsx("option",{value:"WARNING",children:"Atenção"})]}),e.jsxs("select",{"aria-label":"Filtrar por situação",value:de,onChange:s=>Me(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas situações"}),e.jsx("option",{value:"OPEN",children:"Abertos"}),e.jsx("option",{value:"RESOLVED",children:"Resolvidos"})]}),e.jsxs("select",{"aria-label":"Filtrar alertas por unidade",value:Ae,onChange:s=>Ce(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),i.map(s=>e.jsx("option",{value:String(s.id),children:g(s.name)},s.id))]})]}),e.jsx(cs,{children:e.jsx(hs,{children:es.length===0?e.jsx(Dt,{children:"Nenhum alerta encontrado para os filtros selecionados."}):e.jsxs(ms,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Severidade"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Ocorrência"}),e.jsx("th",{children:"Situação"}),e.jsx("th",{children:"Registro"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:es.map(s=>{const o=s.severity==="CRITICAL",l=s.status==="RESOLVED";return e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx(gt,{$bg:o?"rgba(200,30,30,0.10)":"rgba(180,83,9,0.11)",$color:o?"#C81E1E":"#B45309",children:o?"Crítico":"Atenção"})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:g(s.hostname||`PC #${s.machine_id}`)}),e.jsx("div",{className:"sub",children:g(s.unit_name||"—")})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:500},children:g(s.message)}),e.jsxs("div",{className:"sub mono",children:[s.metric_name||"TELEMETRY",s.external_ticket_id?` · Chamado #${s.external_ticket_id}`:""]})]}),e.jsx("td",{children:e.jsx(gt,{$bg:l?"rgba(45,106,79,0.10)":"rgba(180,83,9,0.11)",$color:l?"#2D6A4F":"#B45309",children:l?"Resolvido":s.metric_name==="INACTIVITY_24H"?"Inativo >24h":s.status||"Aberto"})}),e.jsx("td",{className:"mono",children:Tt(s.triggered_at||s.created_at)}),e.jsx("td",{children:s.machine_id?e.jsxs(Oe,{type:"button",onClick:()=>As(s),title:"Abrir estação afetada no mapa",children:[e.jsx(It,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}):"—"})]},s.id||s.incident_key)})})]})})})]}):e.jsxs(e.Fragment,{children:[e.jsxs(ds,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(Ct,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar na trilha de auditoria",placeholder:"Buscar evento, operador, estação, IP (LAN/WAN) ou detalhes...",value:le,onChange:s=>a(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar trilha por computador","data-audit-machine-select":"true",value:k,onChange:s=>{const o=s.target.value;E(o),o==="ALL"&&pe(null)},style:{maxWidth:250},children:[e.jsxs("option",{value:"ALL",children:["Todos os computadores (",r.length,")"]}),k!=="ALL"&&!$t&&q&&e.jsxs("option",{value:k,children:[g(q.hostname),q.ip_address?` · ${q.ip_address}`:""]}),_s.map(s=>e.jsx("optgroup",{label:s.unitName,children:s.machines.map(o=>e.jsxs("option",{value:String(o.id),children:[g(o.hostname),o.ip_address?` · ${o.ip_address}`:"",o.sector_name?` (${g(o.sector_name)})`:""]},o.id))},s.unitName))]}),e.jsxs("select",{"aria-label":"Filtrar trilha por operador","data-audit-actor-select":"true",value:Ne,onChange:s=>Gt(s.target.value),style:{maxWidth:230},children:[e.jsxs("option",{value:"ALL",children:["Todos os operadores (",Fe.length,")"]}),Fe.map(s=>e.jsxs("option",{value:s.key,children:[g(s.name),s.is_deleted?" (conta removida)":""]},s.key))]})]}),e.jsxs(ya,{children:[e.jsxs("span",{className:"date-grp",children:[e.jsx("label",{htmlFor:"audit-date-from",children:"De:"}),e.jsx("input",{id:"audit-date-from",type:"date","data-audit-date-from":"true",value:ue,onChange:s=>{Ze(s.target.value),tt("CUSTOM")}})]}),e.jsxs("span",{className:"date-grp",children:[e.jsx("label",{htmlFor:"audit-date-to",children:"Até:"}),e.jsx("input",{id:"audit-date-to",type:"date","data-audit-date-to":"true",value:xe,onChange:s=>{et(s.target.value),tt("CUSTOM")}})]}),e.jsx(Sa,{role:"group","aria-label":"Atalhos de período da auditoria",children:[{key:"ALL",label:"Tudo"},{key:"TODAY",label:"Hoje"},{key:"7D",label:"7d"},{key:"30D",label:"30d"}].map(s=>e.jsx(Na,{type:"button","data-audit-date-preset":s.key,$active:fs===s.key,onClick:()=>bs(s.key),children:s.label},s.key))}),e.jsx(xa,{role:"tablist","aria-label":"Filtrar categoria de auditoria",children:[{key:"ALL",label:"Todos"},{key:"REMOTE",label:"Acesso remoto"},{key:"TASKS",label:"Tarefas remotas"},{key:"SECURITY",label:"Segurança"},{key:"USERS",label:"Usuários"},{key:"INFRA",label:"Infraestrutura"}].map(s=>{const o=ye?Number(ye[s.key]||0):null;return e.jsxs(ga,{type:"button","data-audit-category":s.key,$active:_===s.key,onClick:()=>W(s.key),children:[e.jsx("span",{children:s.label}),o!==null&&e.jsxs(Aa,{children:[" (",o,")"]})]},s.key)})})]}),ge&&e.jsxs(ls,{$valid:!!ge.valid,"data-audit-chain-result":String(!!ge.valid),children:[e.jsxs("span",{children:[ge.valid?"✓ Cadeia íntegra: ":"✕ Alerta de integridade: ",ge.broken_reason,ge.legacy_unsealed_count>0?` · ${ge.legacy_unsealed_count} registro(s) legado(s) pré-cadeia`:""]}),e.jsxs("span",{className:"cb-meta",children:[ge.chain_head_hash&&e.jsxs("span",{children:["Selo final: ",String(ge.chain_head_hash).slice(0,16),"…"]}),e.jsx(Oe,{type:"button",onClick:()=>st(null),title:"Ocultar aviso",children:e.jsx(dt,{size:11})})]})]}),Yt&&e.jsxs(ls,{$valid:!0,"data-audit-export-toast":"true",children:[e.jsxs("span",{children:["✓ ",Yt]}),e.jsx(Oe,{type:"button",onClick:()=>at(""),children:e.jsx(dt,{size:11})})]}),e.jsxs("div",{ref:vt,style:{display:"flex",flexDirection:"column",gap:10},children:[Kt&&e.jsxs(Ea,{"data-audit-host-notice":"true",role:"status",children:[e.jsx("span",{children:Kt}),e.jsx(Oe,{type:"button",onClick:()=>ze(""),"aria-label":"Fechar aviso",children:e.jsx(dt,{size:11})})]}),q&&e.jsxs(fa,{"data-audit-machine-banner":"true",children:[e.jsxs("div",{className:"amb-info",children:[e.jsx("span",{className:"amb-ico",children:e.jsx(Pt,{size:15})}),e.jsx("span",{children:"Filtrando auditoria da estação:"}),e.jsx("span",{className:"amb-host",children:g(q.hostname)}),js&&e.jsx(gt,{$bg:"rgba(200,30,30,0.10)",$color:"#C81E1E",children:"Revogada"}),q.ip_address&&e.jsxs(ps,{children:["LAN ",q.ip_address]}),(q.unit_name||q.sector_name)&&e.jsxs("span",{className:"amb-meta",children:["· ",g(q.unit_name||""),q.sector_name?` · ${g(q.sector_name)}`:""]})]}),e.jsxs("div",{className:"amb-actions",children:[$t&&U&&e.jsxs(Oe,{type:"button","data-audit-open-in-map":"true",onClick:()=>U($t),title:"Voltar para esta estação no Mapa 3D",children:[e.jsx(It,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}),e.jsxs(Oe,{type:"button","data-audit-clear-machine":"true",onClick:()=>{E("ALL"),pe(null),ze("")},title:"Remover filtro de estação e ver todos os computadores",children:[e.jsx(dt,{size:12}),e.jsx("span",{children:"Ver todos os PCs"})]})]})]})]}),Z&&e.jsx("div",{style:{padding:"10px 14px",borderRadius:8,background:"#FEF2F2",border:"1px solid #FECACA",color:"#991B1B",fontSize:"0.8rem",fontWeight:600},children:Z}),e.jsxs(cs,{children:[e.jsx(hs,{children:we?e.jsx(Dt,{children:"Carregando trilha de auditoria..."}):ie.length===0?e.jsx(Dt,{children:"Nenhum evento de auditoria corresponde ao filtro."}):e.jsxs(ms,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Evento"}),e.jsx("th",{children:"Operador"}),e.jsx("th",{children:"Estação / IP (LAN)"}),e.jsx("th",{title:"IP público da internet (NAT) visto pelo servidor VPS na nuvem",children:"Origem (WAN)"}),e.jsx("th",{children:"Detalhes"})]})}),e.jsx("tbody",{children:ie.map(s=>{const o=_t(s.action_type),l=ft[s.action_type],h=Ft(s.details_json),b=bt(s,Be),v=Mt(s.ip_address),O=ka(v),m=s.machine_hostname||(h==null?void 0:h.hostname)||"—";return e.jsxs("tr",{"data-audit-row-id":s.id,children:[e.jsx("td",{className:"mono",children:Tt(s.created_at)}),e.jsxs("td",{children:[e.jsx(gt,{$bg:o.bg,$color:o.color,children:e.jsx("span",{children:l||s.action_type})}),l&&e.jsx("div",{className:"sub mono",style:{fontSize:"0.66rem"},children:s.action_type})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:g(s.user_name||(h==null?void 0:h.operator_name)||"Sistema / Agente")}),s.user_email&&e.jsx("div",{className:"sub",children:s.user_email})]}),e.jsx("td",{children:(()=>{const z=wt(s,m),Q=m!=="—";return e.jsxs(e.Fragment,{children:[Q?e.jsx(ba,{type:"button",$muted:!z.isActive,"data-audit-open-host":s.machine_id||m,title:z.isActive?`Abrir ${m} no Mapa 3D`:z.isRevoked?`${m} está em Revogados — ver logs`:`${m} não está mais cadastrada — ver histórico`,onClick:()=>ys(s,m),children:e.jsx("span",{children:m})}):e.jsx("div",{className:"mono",style:{fontWeight:600},children:m}),(b||Q)&&e.jsxs(_a,{children:[b&&e.jsxs(ps,{"data-audit-lan-ip":b,title:"IP local (LAN) da estação monitorada",style:{marginTop:0},children:["LAN ",b]}),Q&&e.jsx(ja,{type:"button","data-audit-filter-host":s.machine_id||m,title:`Filtrar trilha somente por ${m}`,onClick:()=>Es(s,m),children:"Filtrar"})]})]})})()}),e.jsxs("td",{title:"IP público de saída da internet (NAT) visto pelo servidor VPS na nuvem",children:[e.jsx("div",{className:"mono","data-audit-wan-ip":v,children:v}),O&&e.jsx($a,{children:O})]}),e.jsxs("td",{style:{maxWidth:"360px",fontSize:"0.74rem",color:"#5B655F"},children:[e.jsx("div",{children:g(jt(s.details_json,s.action_type))}),j&&(s.action_type==="REMOTE_SESSION_STARTED"||s.action_type==="REMOTE_SESSION_ENDED")&&s.has_recording&&s.recording_session_uuid&&e.jsx("div",{style:{marginTop:6},children:e.jsxs(Oe,{type:"button","data-audit-watch-recording":s.recording_session_uuid,onClick:()=>Qt(s.recording_session_uuid),title:s.recording_media_format==="MP4"?"Assistir vídeo MP4 H.264 criptografado AES-256-GCM":`Assistir gravação criptografada AES-256-GCM (${s.recording_frame_count||0} quadros)`,children:[e.jsx(Cs,{size:11}),e.jsx("span",{children:s.recording_media_format==="MP4"?"Assistir vídeo (MP4)":`Assistir gravação (${s.recording_frame_count||0}q)`})]})}),j&&s.action_type==="REMOTE_SESSION_ENDED"&&s.recording_status==="EXPIRED_PURGED"&&e.jsx("div",{className:"sub",style:{fontSize:"0.66rem",color:"#64748B"},children:"Gravação expurgada (selo SHA-256 preservado)"})]})]},s.id)})})]})}),!we&&(ie.length>0||M>0)&&e.jsxs(va,{"data-audit-footer":"true",children:[e.jsxs("div",{className:"footer-meta",children:[e.jsxs("span",{children:["Exibindo ",e.jsx("span",{className:"cat-count",children:ie.length})," de"," ",e.jsx("span",{className:"cat-count",children:Math.max(M,ie.length)})," ","registro(s)"]}),e.jsx("span",{children:"·"}),e.jsx("span",{children:"Histórico completo consultado no servidor"})]}),V&&e.jsx(Qe,{type:"button","data-audit-load-more":"true",disabled:n,onClick:()=>be({silent:!1,append:!0,offset:w.length}),children:e.jsx("span",{children:n?"Carregando...":`Carregar mais (+${Math.min(Jt,Math.max(1,M-w.length))})`})})]})]})]}),j&&Xt&&e.jsx(Is,{token:t,sessionUuid:Xt,onClose:()=>{Qt(null),be({silent:!0,append:!1,offset:0})}})]})}export{Ca as MonitoringAuditView};
