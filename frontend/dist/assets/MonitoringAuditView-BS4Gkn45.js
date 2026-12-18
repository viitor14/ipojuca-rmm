import{r as l,A as _e,j as e,aa as Ft,n as Et,f as g,$ as zt,H as As,I as $s,E as Bt,l as ws,m as ks,B as Dt,N as Ct,h as p,ab as ps,_ as It,ac as Rs,G as Ts,a7 as Lt,ad as Pt,Z as Ut,P as nt,ae as Ds}from"./index-DdT0PAkw.js";import{R as Cs}from"./RemoteRecordingPlayerModal-CBOBzCzZ.js";const Is=p.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Ls=p.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,Ps=p.div`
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
`,Os=p.div`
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
`,es=p.div`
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
`,dt=p.button`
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
`,ts=p.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,be=p.div`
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
`,lt=p.div`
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
`,Ms=p.div`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 16px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,Ge=p.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
  display: flex;
  flex-direction: column;
`,ct=p.div`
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
`,kt=p.div`
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Fs=p.div`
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
`,ss=p.div`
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
`,as=p.div`
  overflow-x: auto;
`,rs=p.table`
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
`,He=p.span`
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
`,zs=p.div`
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
`,Bs={DESKTOP:"Desktop",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",LAPTOP:"Notebook",SERVER:"Servidor",PRINTER:"Impressora",SWITCH:"Switch",ROUTER:"Roteador",ACCESS_POINT:"Wi-Fi AP",UPS:"Nobreak",OTHER:"Rede"},Us={SENSOR_BATTERY:"Sensor bateria",CALIBRATED:"Calibrado",HARDWARE_MODEL:"Modelo hardware",OFFLINE:"Desligado"},Ws={BALANCED:"Equilibrado",HIGH_PERFORMANCE:"Alto Desempenho",POWER_SAVER:"Economia",ULTIMATE:"Desempenho Máx.",UNKNOWN:"—"};function B(t,i=2){return Number(t||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:i,maximumFractionDigits:i})}function M(t,i=1){return Number(t||0).toLocaleString("pt-BR",{minimumFractionDigits:i,maximumFractionDigits:i})}function ne(t){const i=Number(t||0);return i>=1e3?`${M(i/1e3,2)} kW`:`${M(i,0)} W`}function Gs(t){let i=String(t??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(i)&&(i=`'${i}`),`"${i.replace(/"/g,'""')}"`}function Hs(t){return t.asset_type==="MACHINE"?e.jsx(ps,{size:14}):t.device_type==="PRINTER"?e.jsx(It,{size:14}):t.device_type==="SWITCH"?e.jsx(Rs,{size:14}):t.device_type==="ROUTER"||t.device_type==="ACCESS_POINT"?e.jsx(Ts,{size:14}):t.device_type==="UPS"?e.jsx(Et,{size:14}):e.jsx(Ft,{size:14})}function Vs({token:t,units:i=[],currentUser:r,energySyncNonce:k=0,onOpenMachineInMap:D,onOpenEnergySettings:c,onOpenPowerSchedules:u}){var we,ke,Re,n,y,X,V;const[x,J]=l.useState("REAL"),[R,se]=l.useState(30),[ae,U]=l.useState("ALL"),[je,S]=l.useState("ALL"),[ie,j]=l.useState(""),[C,ee]=l.useState("COST"),[A,le]=l.useState(null),[q,f]=l.useState(!0),[ce,Ae]=l.useState(""),Ee=(r==null?void 0:r.role)==="ADMIN_N2",Ce=l.useCallback(async()=>{if(t){Ae("");try{const a=await _e.getEnergyOverview(t,{days:R,unitId:ae!=="ALL"?Number(ae):null,assetScope:je});le(a)}catch(a){Ae(a.message||"Falha ao carregar telemetria de energia.")}finally{f(!1)}}},[t,R,ae,je]);l.useEffect(()=>{Ce()},[Ce,k]);const I=(A==null?void 0:A.real_consumption)||{},W=(A==null?void 0:A.installed_capacity)||{},$=(A==null?void 0:A.settings)||{},te=(A==null?void 0:A.by_unit)||[],G=(A==null?void 0:A.time_series)||[],F=l.useMemo(()=>{const a=[...te];return x==="INSTALLED"?a.sort((N,L)=>L.installed_month_brl-N.installed_month_brl||L.installed_watts-N.installed_watts):a.sort((N,L)=>L.period_cost_brl-N.period_cost_brl||L.live_watts-N.live_watts)},[te,x]),ye=l.useMemo(()=>{const a=[...(A==null?void 0:A.top_consumers)||[]],N=ie.trim().toLowerCase(),L=N?a.filter(_=>[_.name,_.subtitle,_.unit_name,_.sector_name,_.cpu_model,_.inferred_chassis].map(H=>String(H||"").toLowerCase()).join(" ").includes(N)):a;return x==="INSTALLED"?L.sort((_,H)=>C==="WATTS"?H.installed_watts-_.installed_watts:H.installed_month_brl-_.installed_month_brl||H.installed_watts-_.installed_watts):L.sort((_,H)=>C==="WATTS"?H.live_watts-_.live_watts||H.period_cost_brl-_.period_cost_brl:H.period_cost_brl-_.period_cost_brl||H.live_watts-_.live_watts)},[A,ie,C,x]),Ie=()=>{if(!A)return;const a=x==="INSTALLED"?["Unidade","Bairro","Regime","PCs","Ativos Rede","Potencia Instalada (W)","kWh/Hora","R$/Hora","kWh/Dia","R$/Dia","kWh/Mes","R$/Mes"]:["Unidade","Bairro","Regime","Online/Total PCs","Potencia Agora (W)",`Consumo ${R}d (kWh)`,`Custo ${R}d (R$)`,"Fora Expediente (kWh)","Fora Expediente (R$)"],N=F.map(E=>{var he,me,Me,Qe;return x==="INSTALLED"?[g(E.unit_name),g(E.neighborhood),E.is_24h?"24h":`${(he=E.schedule)==null?void 0:he.work_start_hour}h-${(me=E.schedule)==null?void 0:me.work_end_hour}h`,E.total_machines,E.total_network_devices,E.installed_watts,E.installed_hour_kwh,E.installed_hour_brl,E.installed_day_kwh,E.installed_day_brl,E.installed_month_kwh,E.installed_month_brl]:[g(E.unit_name),g(E.neighborhood),E.is_24h?"24h":`${(Me=E.schedule)==null?void 0:Me.work_start_hour}h-${(Qe=E.schedule)==null?void 0:Qe.work_end_hour}h`,`${E.online_machines}/${E.total_machines}`,E.live_watts,E.period_kwh,E.period_cost_brl,E.after_hours_kwh,E.after_hours_cost_brl]}),L="\uFEFF"+[a,...N].map(E=>E.map(Gs).join(";")).join(`\r
`),_=new Blob([L],{type:"text/csv;charset=utf-8;"}),H=URL.createObjectURL(_),w=document.createElement("a");w.href=H,w.download=`pulso-energia-${x.toLowerCase()}-${R}d.csv`,w.click(),URL.revokeObjectURL(H)},Se=Math.max(.01,...G.map(a=>Number(a.total_kwh||0))),$e=Math.max(.01,...F.map(a=>x==="INSTALLED"?Number(a.installed_month_brl||0):Number(a.period_cost_brl||0)||Number(a.live_watts||0)));return e.jsxs(Is,{"data-energy-view":"true",children:[e.jsxs(Ls,{children:[e.jsxs(Ps,{role:"tablist","aria-label":"Modo de cálculo de energia",children:[e.jsxs("button",{type:"button","data-energy-mode":"REAL",className:x==="REAL"?"active":"",onClick:()=>J("REAL"),children:[e.jsx(Ft,{size:14})," Consumo real (ligados)"]}),e.jsxs("button",{type:"button","data-energy-mode":"INSTALLED",className:x==="INSTALLED"?"active":"",onClick:()=>J("INSTALLED"),children:[e.jsx(Et,{size:14})," Projeção por frota (hora / dia / mês)"]})]}),e.jsxs(Os,{children:[x==="REAL"&&e.jsx(es,{children:[{d:1,label:"24h"},{d:7,label:"7 dias"},{d:30,label:"30 dias"}].map(a=>e.jsx("button",{type:"button",className:R===a.d?"active":"",onClick:()=>se(a.d),children:a.label},a.d))}),e.jsxs("select",{"aria-label":"Filtrar consumo por unidade",value:ae,onChange:a=>U(a.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",i.length,")"]}),i.map(a=>e.jsx("option",{value:String(a.id),children:g(a.name)},a.id))]}),e.jsxs("select",{"aria-label":"Filtrar tipo de equipamento","data-energy-scope-select":"true",value:je,onChange:a=>S(a.target.value),children:[e.jsx("option",{value:"ALL",children:"PCs + Ativos de Rede"}),e.jsx("option",{value:"MACHINES",children:"Somente PCs (com agente)"}),e.jsx("option",{value:"NETWORK",children:"Somente Impressoras e Rede"})]}),e.jsxs(dt,{type:"button",onClick:Ie,disabled:!A,children:[e.jsx(zt,{size:13})," CSV"]}),Ee&&c&&e.jsxs(dt,{type:"button",onClick:c,"data-energy-open-settings":"true",children:[e.jsx(As,{size:13})," Tarifa (",B($.effective_tariff_brl||1.125,3),"/kWh)"]}),Ee&&u&&e.jsxs(dt,{type:"button",onClick:u,"data-energy-open-shutdown":"true",children:[e.jsx($s,{size:13})," Desligamento auto"]}),e.jsx(dt,{type:"button",onClick:Ce,title:"Atualizar dados de energia",children:e.jsx(Bt,{size:13})})]})]}),ce&&e.jsx(lt,{$tone:"warn",children:e.jsx("span",{children:ce})}),q&&!A?e.jsx(Ge,{children:e.jsx(kt,{children:e.jsx("span",{style:{fontSize:"0.82rem",color:"#64748B"},children:"Calculando telemetria energética das unidades..."})})}):e.jsxs(e.Fragment,{children:[x==="REAL"?e.jsxs(ts,{"data-energy-kpis":"REAL",children:[e.jsxs(be,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Potência agora"]}),e.jsx("span",{className:"k-val",children:ne(I.live_watts)}),e.jsxs("span",{className:"k-sub",children:[I.online_assets_count||0," ativo(s) ligado(s) · PCs ",ne(I.live_machines_watts)," · Rede ",ne(I.live_network_watts)]})]}),e.jsxs(be,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Consumo real (",R===1?"24h":`${R}d`,")"]}),e.jsxs("span",{className:"k-val",children:[M(I.period_kwh,2)," kWh"]}),e.jsxs("span",{className:"k-sub",children:["Projeção mensal: ~",M(I.projected_month_kwh,1)," kWh/mês"]})]}),e.jsxs(be,{$dot:"#1F7A54",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo estimado (",R===1?"24h":`${R}d`,")"]}),e.jsx("span",{className:"k-val",children:B(I.period_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[$.city_name||"Ipojuca - PE"," · ",B($.effective_tariff_brl||1.125,3),"/kWh"]})]}),e.jsxs(be,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Fora do expediente"]}),e.jsx("span",{className:"k-val",children:B(I.after_hours_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[M(I.after_hours_kwh,2)," kWh (",M(I.after_hours_pct,1),"% do consumo)"]})]}),e.jsxs(be,{$dot:"#475569",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," CO₂ & Eficiência"]}),e.jsxs("span",{className:"k-val",children:[M(I.co2_kg,2)," kg"]}),e.jsx("span",{className:"k-sub",children:I.high_performance_count>0?`${I.high_performance_count} PC(s) em Alto Desempenho`:"Planos de energia monitorados"})]})]}):e.jsxs(ts,{"data-energy-kpis":"INSTALLED",children:[e.jsxs(be,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Potência da frota"]}),e.jsx("span",{className:"k-val",children:ne(W.total_installed_watts)}),e.jsxs("span",{className:"k-sub",children:[W.total_assets||0," equipamento(s) (",W.machines_count||0," PCs · ",W.network_devices_count||0," rede)"]})]}),e.jsxs(be,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por hora"]}),e.jsx("span",{className:"k-val",children:B((we=W.per_hour)==null?void 0:we.cost_brl,3)}),e.jsxs("span",{className:"k-sub",children:[M((ke=W.per_hour)==null?void 0:ke.kwh,3)," kWh/hora (todos em operação)"]})]}),e.jsxs(be,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por dia"]}),e.jsx("span",{className:"k-val",children:B((Re=W.per_day)==null?void 0:Re.cost_brl)}),e.jsxs("span",{className:"k-sub",children:[M((n=W.per_day)==null?void 0:n.kwh,2)," kWh/dia (conforme expediente de cada unidade)"]})]}),e.jsxs(be,{$dot:"#0F766E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por mês"]}),e.jsx("span",{className:"k-val",children:B((y=W.per_month)==null?void 0:y.cost_brl)}),e.jsxs("span",{className:"k-sub",children:[M((X=W.per_month)==null?void 0:X.kwh,1)," kWh/mês · ",$.utility_provider||"Neoenergia PE"]})]}),e.jsxs(be,{$dot:"#475569",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Pegada mensal estimada"]}),e.jsxs("span",{className:"k-val",children:[M((V=W.per_month)==null?void 0:V.co2_kg,1)," kg"]}),e.jsx("span",{className:"k-sub",children:"CO₂ eq./mês (matriz elétrica Brasil · SIN)"})]})]}),x==="REAL"?I.after_hours_cost_brl>0?e.jsxs(lt,{$tone:"warn",children:[e.jsxs("span",{children:[e.jsx(ws,{size:14,style:{verticalAlign:"middle",marginRight:6}}),e.jsx("strong",{children:"Oportunidade de economia:"})," desligando estações ociosas fora do expediente (",$.work_start_hour,"h–",$.work_end_hour,"h), a rede pode economizar aproximadamente"," ",e.jsxs("strong",{children:[B(I.estimated_monthly_savings_brl),"/mês"]})," (",M(I.after_hours_kwh*(R===30?1:30/R),1)," kWh/mês)."]}),e.jsx("span",{style:{fontSize:"0.71rem",opacity:.9},children:"Unidades 24h e switches/roteadores não entram como desperdício."})]}):e.jsx(lt,{$tone:"ok",children:e.jsxs("span",{children:[e.jsx(ks,{size:14,style:{verticalAlign:"middle",marginRight:6}}),e.jsx("strong",{children:"Medição real ativa (amostragem minuto a minuto):"})," soma kWh apenas enquanto cada equipamento permanece ligado (`ONLINE`). Quer simular o orçamento total mesmo com equipamentos desligados? Alterne para"," ",e.jsx("strong",{children:"Projeção por frota (hora / dia / mês)"})," acima."]})}):e.jsx(lt,{$tone:"ok",children:e.jsxs("span",{children:[e.jsx("strong",{children:"Modo Projeção por Frota Cadastrada:"})," calcula o consumo por ",e.jsx("strong",{children:"hora, dia e mês"})," considerando todos os equipamentos cadastrados em cada unidade — ",e.jsx("strong",{children:"mesmo que estejam desligados agora"})," (PCs/impressoras pelo expediente da unidade; switches, roteadores e APs em regime 24h)."]})}),e.jsxs(Ms,{children:[e.jsxs(Ge,{children:[e.jsx(ct,{children:e.jsxs("div",{children:[e.jsx("h3",{children:x==="REAL"?`Curva de consumo real (${R===1?"últimas 24h":`últimos ${R} dias`})`:"Custo mensal projetado por unidade (R$/mês)"}),e.jsx("span",{className:"sub",children:x==="REAL"?"Separação automática entre expediente e consumo fora do horário":"Baseado na quantidade e perfil de hardware cadastrado em cada unidade"})]})}),e.jsx(kt,{children:x==="REAL"?G.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B",padding:"18px 0"},children:"Aguardando as primeiras amostras horárias das máquinas online. O acumulador registra o consumo a cada 60 segundos automaticamente."}):e.jsxs(Fs,{children:[e.jsx("div",{className:"bars",children:G.slice(-24).map(a=>{const N=Math.max(4,Math.round(a.total_kwh/Se*100)),L=a.total_kwh>0?a.after_hours_kwh/a.total_kwh*N:0,_=Math.max(0,N-L);return e.jsxs("div",{className:"col",title:`${a.label}: ${M(a.total_kwh,3)} kWh (${B(a.cost_brl)}) · Expediente: ${M(a.work_kwh,3)} kWh · Fora: ${M(a.after_hours_kwh,3)} kWh`,children:[L>.5&&e.jsx("div",{className:"seg-after",style:{height:`${L}%`}}),_>.5&&e.jsx("div",{className:"seg-work",style:{height:`${_}%`}})]},a.key)})}),e.jsx("div",{className:"labels",children:G.slice(-24).map((a,N,L)=>e.jsx("span",{className:"lbl",children:L.length<=12||N%2===0?a.label:""},a.key))}),e.jsxs("div",{className:"legend",children:[e.jsxs("span",{children:[e.jsx("span",{className:"dot",style:{background:"#2D6A4F"}}),"Horário de expediente"]}),e.jsxs("span",{children:[e.jsx("span",{className:"dot",style:{background:"#D97706"}}),"Fora do expediente"]})]})]}):F.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma unidade cadastrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:F.slice(0,8).map(a=>{const N=Math.max(4,Math.round(a.installed_month_brl/$e*100));return e.jsxs(ss,{children:[e.jsxs("div",{className:"top",children:[e.jsxs("span",{className:"u-name",children:[g(a.unit_name),a.is_24h?" (24h)":""]}),e.jsxs("span",{className:"u-val",children:[B(a.installed_month_brl),"/mês"]})]}),e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill-work",style:{width:`${N}%`}})}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[a.total_machines," PC(s) · ",a.total_network_devices," rede · ",ne(a.installed_watts)]}),e.jsxs("span",{children:[B(a.installed_hour_brl,3),"/h · ",B(a.installed_day_brl),"/dia"]})]})]},a.unit_id)})})})]}),e.jsxs(Ge,{children:[e.jsx(ct,{children:e.jsxs("div",{children:[e.jsx("h3",{children:x==="REAL"?"Unidades que mais consomem (real)":"Distribuição por unidade (hora / dia / mês)"}),e.jsxs("span",{className:"sub",children:["Tarifa base: ",B($.effective_tariff_brl||1.125,3),"/kWh (",$.city_name||"Ipojuca - PE",")"]})]})}),e.jsx(kt,{children:F.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma unidade encontrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:F.slice(0,7).map(a=>{const N=x==="INSTALLED"?a.installed_month_brl:a.period_cost_brl>0?a.period_cost_brl:a.live_watts,L=Math.max(3,Math.round(N/$e*100)),_=x==="REAL"&&a.period_kwh>0?a.after_hours_kwh/a.period_kwh:0,H=Math.max(0,L*(1-_)),w=Math.max(0,L*_),E=x==="INSTALLED"?a.top_installed_consumer:a.top_consumer;return e.jsxs(ss,{children:[e.jsxs("div",{className:"top",children:[e.jsxs("span",{className:"u-name",children:[g(a.unit_name),a.is_24h&&e.jsx(He,{$bg:"rgba(29,78,216,0.1)",$fg:"#1D4ED8",style:{marginLeft:6},children:"24h"})]}),e.jsx("span",{className:"u-val",children:x==="INSTALLED"?`${M(a.installed_month_kwh,1)} kWh/mês`:a.period_cost_brl>0?`${B(a.period_cost_brl)} (${M(a.period_kwh,2)} kWh)`:`${ne(a.live_watts)} agora`})]}),e.jsxs("div",{className:"track",children:[e.jsx("div",{className:"fill-work",style:{width:`${H}%`}}),w>.5&&e.jsx("div",{className:"fill-after",style:{width:`${w}%`}})]}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[g(a.neighborhood)," ·"," ",x==="INSTALLED"?`${a.total_machines} PC(s) + ${a.total_network_devices} rede`:`${a.online_machines}/${a.total_machines} PCs ligados · ${ne(a.live_watts)}`]}),e.jsx("span",{children:E?`Maior: ${E.name}`:"Sem equipamentos"})]})]},a.unit_id)})})})]})]}),e.jsxs(Ge,{"data-energy-units-table":"true",children:[e.jsx(ct,{children:e.jsxs("div",{children:[e.jsx("h3",{children:"Detalhamento energético por unidade"}),e.jsx("span",{className:"sub",children:x==="INSTALLED"?"Projeção de custo por hora, dia e mês com todos os equipamentos cadastrados na unidade":`Medição real acumulada nos últimos ${R===1?"24h":`${R} dias`} + potência atual ligada`})]})}),e.jsx(as,{children:e.jsxs(rs,{children:[e.jsx("thead",{children:x==="INSTALLED"?e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade / Bairro"}),e.jsx("th",{children:"Frota cadastrada"}),e.jsx("th",{children:"Regime"}),e.jsx("th",{className:"num",children:"Potência instalada"}),e.jsx("th",{className:"num",children:"Por hora"}),e.jsx("th",{className:"num",children:"Por dia"}),e.jsx("th",{className:"num",children:"Por mês"}),e.jsx("th",{children:"Maior consumidor"})]}):e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade / Bairro"}),e.jsx("th",{children:"Ligados agora"}),e.jsx("th",{className:"num",children:"Potência agora"}),e.jsxs("th",{className:"num",children:["Consumo (",R===1?"24h":`${R}d`,")"]}),e.jsxs("th",{className:"num",children:["Custo (",R===1?"24h":`${R}d`,")"]}),e.jsx("th",{className:"num",children:"Fora expediente"}),e.jsx("th",{children:"Maior consumidor"})]})}),e.jsx("tbody",{children:F.map(a=>{var L,_,H;const N=x==="INSTALLED"?a.top_installed_consumer:a.top_consumer;return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:g(a.unit_name)}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:g(a.neighborhood)})]}),x==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsxs("td",{children:[e.jsx("strong",{children:a.total_machines})," PC(s) · ",e.jsx("strong",{children:a.total_network_devices})," rede"]}),e.jsx("td",{children:e.jsx(He,{$bg:a.is_24h?"rgba(29,78,216,0.1)":"rgba(45,106,79,0.1)",$fg:a.is_24h?"#1D4ED8":"#166534",children:a.is_24h?"24h · 30d/mês":`${(L=a.schedule)==null?void 0:L.work_start_hour}h–${(_=a.schedule)==null?void 0:_.work_end_hour}h (${(H=a.schedule)==null?void 0:H.days_per_month}d/mês)`})}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:ne(a.installed_watts)})}),e.jsxs("td",{className:"num",children:[e.jsx("div",{children:B(a.installed_hour_brl,3)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[M(a.installed_hour_kwh,3)," kWh"]})]}),e.jsxs("td",{className:"num",children:[e.jsx("div",{children:B(a.installed_day_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[M(a.installed_day_kwh,2)," kWh"]})]}),e.jsxs("td",{className:"num",children:[e.jsx("strong",{style:{color:"#166534"},children:B(a.installed_month_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[M(a.installed_month_kwh,1)," kWh"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("td",{children:[e.jsx("strong",{children:a.online_machines}),"/",a.total_machines," PCs ·"," ",e.jsx("strong",{children:a.online_network_devices}),"/",a.total_network_devices," rede"]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:ne(a.live_watts)})}),e.jsxs("td",{className:"num",children:[M(a.period_kwh,2)," kWh"]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:B(a.period_cost_brl)})}),e.jsxs("td",{className:"num",children:[e.jsx("span",{style:{color:a.after_hours_cost_brl>0?"#B45309":"#64748B",fontWeight:600},children:B(a.after_hours_cost_brl)}),a.after_hours_pct>0&&e.jsxs("div",{style:{fontSize:"0.67rem",color:"#B45309"},children:[M(a.after_hours_pct,1),"%"]})]})]}),e.jsx("td",{children:N?e.jsxs("span",{style:{fontSize:"0.74rem",fontWeight:600},children:[N.name," ",e.jsxs("span",{style:{fontFamily:"monospace",color:"#64748B",fontWeight:500},children:["(",ne(x==="INSTALLED"?N.installed_watts:N.live_watts),")"]})]}):e.jsx("span",{style:{color:"#94A3B8"},children:"—"})})]},a.unit_id)})})]})})]}),e.jsxs(Ge,{"data-energy-consumers-table":"true",children:[e.jsxs(ct,{children:[e.jsxs("div",{children:[e.jsxs("h3",{children:["Equipamentos que mais consomem energia (",ye.length,")"]}),e.jsx("span",{className:"sub",children:"Identifique quais computadores, impressoras ou switches mais puxam potência e pesam na fatura"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[e.jsxs(zs,{children:[e.jsx("span",{className:"ico",children:e.jsx(Dt,{size:13})}),e.jsx("input",{type:"text",placeholder:"Buscar máquina, CPU, unidade ou ativo...",value:ie,onChange:a=>j(a.target.value)})]}),e.jsxs(es,{children:[e.jsx("button",{type:"button",className:C==="COST"?"active":"",onClick:()=>ee("COST"),children:"Maior custo"}),e.jsx("button",{type:"button",className:C==="WATTS"?"active":"",onClick:()=>ee("WATTS"),children:"Maior potência (W)"})]})]})]}),e.jsx(as,{children:ye.length===0?e.jsx("div",{style:{padding:28,textAlign:"center",fontSize:"0.8rem",color:"#64748B"},children:"Nenhum equipamento encontrado para os filtros aplicados."}):e.jsxs(rs,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Equipamento / Hardware"}),e.jsx("th",{children:"Unidade & Setor"}),e.jsx("th",{children:"Perfil & Origem"}),e.jsx("th",{className:"num",children:x==="INSTALLED"?"Potência típica":"Potência agora"}),x==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsx("th",{className:"num",children:"Por hora"}),e.jsx("th",{className:"num",children:"Por dia"}),e.jsx("th",{className:"num",children:"Por mês"})]}):e.jsxs(e.Fragment,{children:[e.jsxs("th",{className:"num",children:["Consumo (",R===1?"24h":`${R}d`,")"]}),e.jsxs("th",{className:"num",children:["Custo (",R===1?"24h":`${R}d`,")"]}),e.jsx("th",{className:"num",children:"Fora expediente"})]})]})}),e.jsx("tbody",{children:ye.slice(0,40).map(a=>{const N=a.asset_type==="MACHINE"&&D,L=a.power_plan==="HIGH_PERFORMANCE"||a.power_plan==="ULTIMATE";return e.jsxs("tr",{className:N?"clickable":"",onClick:()=>{N&&D(a.asset_id)},children:[e.jsx("td",{children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:9},children:[e.jsx("span",{style:{width:28,height:28,borderRadius:7,background:a.is_online?"rgba(45,106,79,0.1)":"rgba(100,116,139,0.1)",color:a.is_online?"#2D6A4F":"#64748B",display:"inline-flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:Hs(a)}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontWeight:700,display:"flex",alignItems:"center",gap:6},children:[e.jsx("span",{children:a.name}),e.jsx(He,{$bg:a.is_online?"rgba(31,122,84,0.11)":"rgba(100,116,139,0.12)",$fg:a.is_online?"#166534":"#475569",children:a.is_online?"Ligado":"Desligado"})]}),e.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[a.subtitle||"—",a.cpu_tdp_watts?` · TDP ${a.cpu_tdp_watts}W`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:g(a.unit_name)}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B",display:"flex",alignItems:"center",gap:3},children:a.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(Ct,{size:10})," ",g(a.sector_name)]}):"—"})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",gap:5,flexWrap:"wrap"},children:[e.jsx(He,{$bg:"rgba(30,36,32,0.06)",$fg:"#334155",children:Bs[a.inferred_chassis]||a.inferred_chassis}),L&&e.jsx(He,{$bg:"rgba(217,119,6,0.14)",$fg:"#92400E",title:"Plano Windows em Alto Desempenho consome mais em ociosidade",children:Ws[a.power_plan]})]}),e.jsx("div",{style:{fontSize:"0.68rem",color:"#64748B",marginTop:2},children:Us[a.estimation_source]||a.estimation_source})]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:ne(x==="INSTALLED"?a.installed_watts:a.live_watts)})}),x==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsx("td",{className:"num",children:B(a.installed_hour_brl,3)}),e.jsx("td",{className:"num",children:B(a.installed_day_brl)}),e.jsxs("td",{className:"num",children:[e.jsx("strong",{style:{color:"#166534"},children:B(a.installed_month_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[M(a.installed_month_kwh,1)," kWh"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("td",{className:"num",children:[e.jsxs("div",{children:[M(a.period_kwh,2)," kWh"]}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[M(a.online_hours,1),"h ligado"]})]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:B(a.period_cost_brl)})}),e.jsx("td",{className:"num",children:e.jsx("span",{style:{color:a.after_hours_cost_brl>0?"#B45309":"#64748B",fontWeight:600},children:B(a.after_hours_cost_brl)})})]})]},`${a.asset_type}-${a.asset_id}`)})})]})})]})]})]})}const Ys=p.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Ks=p.section`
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
`,qs=p.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,Xs=p.div`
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
`,Qs=p.div`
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
`,Js=p.button`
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
`,os=p.button`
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
`,Zs=p.div`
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
`,ea=p.button`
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
`,ta=p.div`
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
`,sa=p.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,ht=p.div`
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
`,Ve=p.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
`,mt=p.div`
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
`,Ye=p.div`
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,is=p.div`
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
`,aa=p.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`,Ke=p.div`
  width: 100%;
  overflow-x: auto;
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: 8px;
`,qe=p.table`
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
`,ra=p.span`
  display: inline-block;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 700;
  margin: 0 4px 3px 0;
  background: ${({$tone:t})=>t==="crit"?"rgba(200, 30, 30, 0.11)":"rgba(217, 119, 6, 0.13)"};
  color: ${({$tone:t})=>t==="crit"?"#991B1B":"#92400E"};
`,oa=p.div`
  padding: 9px 13px;
  border-radius: 7px;
  font-size: 0.77rem;
  font-weight: 600;
  background: ${({$err:t})=>t?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.10)"};
  color: ${({$err:t})=>t?"#991B1B":"#166534"};
  border: 1px solid ${({$err:t})=>t?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,ia=[{key:"SLA",label:"1. SLA & Disponibilidade"},{key:"ENERGY",label:"2. Consumo de Energia"},{key:"PRINTING",label:"3. Auditoria de Impressões (LGPD)"},{key:"INVENTORY",label:"4. Inventário Crítico & Produtividade TI"}];function Y(t,i=2){return Number(t||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:i,maximumFractionDigits:i})}function de(t,i=1){return Number(t||0).toLocaleString("pt-BR",{minimumFractionDigits:i,maximumFractionDigits:i})}function jt(t){if(!t)return"—";const i=new Date(t);return Number.isNaN(i.getTime())?String(t):i.toLocaleDateString("pt-BR",{timeZone:"America/Recife"})}function us(t){if(!t)return"—";const i=new Date(t);return Number.isNaN(i.getTime())?String(t):i.toLocaleString("pt-BR",{timeZone:"America/Recife"})}function T(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const na={PRINTER:"Impressora",SWITCH:"Switch",ROUTER:"Roteador",ACCESS_POINT:"Access Point",UPS:"Nobreak",OTHER:"Rede"};function xs(t){return t.asset_type==="MACHINE"?Ut(t.inferred_chassis||t.chassis_type||"DESKTOP"):na[String(t.device_type||"").toUpperCase()]||"Rede"}function da(t,i){var ee,A,le,q;const r=new Set(i),k=t.sla||{},D=t.energy||{},c=t.printing||{},u=t.inventory_support||{},x=u.chassis_breakdown||{},R=(t.by_unit_consolidated||[]).map(f=>`<tr>
        <td><strong>${T(g(f.unit_name))}</strong></td>
        <td>${T(g(f.neighborhood))}</td>
        <td class="num">${f.online_machines}/${f.total_machines}</td>
        <td class="num">${f.desktops_count||0}D · ${f.laptops_count||0}NB${f.other_chassis_count?` · ${f.other_chassis_count}O`:""}</td>
        <td class="num">${f.online_network_devices}/${f.total_network_devices}</td>
        <td class="num">${de(f.availability_pct,1)}%</td>
        <td class="num">${T(Y(f.energy_real_brl))}</td>
        <td class="num">${T(Y(f.energy_installed_month_brl))}</td>
        <td class="num">${Number(f.printed_pages||0).toLocaleString("pt-BR")}</td>
        <td class="num">${f.open_alerts}</td>
      </tr>`).join(""),se=r.has("SLA")?`<section class="block">
        <h2>1. SLA, Disponibilidade e Consolidado por Unidade</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Disponibilidade Geral</span><strong>${de(k.overall_availability_pct,1)}%</strong></div>
          <div class="kpi"><span>Frota (Desktop × Notebook)</span><strong>${x.desktops||0} Desk · ${x.laptops||0} Note</strong></div>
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
          <tbody>${R||'<tr><td colspan="10">Sem unidades no filtro.</td></tr>'}</tbody>
        </table>
      </section>`:"",ae=(D.top_consumers||[]).slice(0,12).map(f=>`<tr>
        <td><strong>${T(g(f.name))}</strong></td>
        <td>${T(g(f.unit_name))}</td>
        <td>${T(xs(f))}</td>
        <td class="num">${Math.round(Number(f.live_watts||0))} W</td>
        <td class="num">${de(f.period_kwh,2)} kWh</td>
        <td class="num">${T(Y(f.period_cost_brl))}</td>
      </tr>`).join(""),U=r.has("ENERGY")?`<section class="block">
        <h2>2. Consumo de Energia Elétrica (${T(D.city_name||"Ipojuca - PE")} · ${T(D.utility_provider||"Neoenergia Pernambuco")})</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Consumo Real (Ligados)</span><strong>${de(D.real_kwh,2)} kWh (${T(Y(D.real_cost_brl))})</strong></div>
          <div class="kpi"><span>Fora do Expediente</span><strong>${T(Y(D.after_hours_cost_brl))}</strong></div>
          <div class="kpi"><span>Frota Instalada (Dia / Mês)</span><strong>${T(Y(D.installed_day_brl))} / ${T(Y(D.installed_month_brl))}</strong></div>
          <div class="kpi"><span>Tarifa Efetiva / CO₂</span><strong>${T(Y(D.effective_tariff_brl,3))}/kWh · ${de(D.co2_kg,2)} kg</strong></div>
        </div>
        <table>
          <thead><tr><th>Equipamento</th><th>Unidade</th><th>Tipo</th><th class="num">Potência</th><th class="num">kWh Período</th><th class="num">Custo Real</th></tr></thead>
          <tbody>${ae||'<tr><td colspan="6">Sem registros energéticos no período.</td></tr>'}</tbody>
        </table>
      </section>`:"",je=(c.by_printer||[]).slice(0,15).map(f=>`<tr>
        <td><strong>${T(g(f.name))}</strong></td>
        <td>${T(g(f.unit_name))}</td>
        <td>${T(f.address)}</td>
        <td class="num">${f.min_toner_pct!==null&&f.min_toner_pct!==void 0?`${f.min_toner_pct}%`:"—"}</td>
        <td class="num">${f.jobs_count}</td>
        <td class="num">${Number(f.pages_total||0).toLocaleString("pt-BR")}</td>
        <td class="num"><strong>${Number(f.snmp_pages_period||0).toLocaleString("pt-BR")}</strong></td>
      </tr>`).join(""),S=(c.by_user||[]).slice(0,15).map(f=>`<tr>
        <td><strong>${T(f.user_name)}</strong></td>
        <td>${T((f.machines||[]).join(", ")||"—")}</td>
        <td class="num">${f.jobs_count}</td>
        <td class="num"><strong>${Number(f.pages_total||0).toLocaleString("pt-BR")}</strong></td>
      </tr>`).join(""),ie=r.has("PRINTING")?`<section class="block">
        <h2>3. Auditoria de Impressões (LGPD — Sem Coleta de Nomes de Documentos)</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Auditado (Agentes)</span><strong>${Number(c.total_pages||0).toLocaleString("pt-BR")}</strong></div>
          <div class="kpi"><span>Real Impressoras (SNMP)</span><strong>${Number(c.total_snmp_pages||0).toLocaleString("pt-BR")}</strong></div>
          <div class="kpi"><span>Trabalhos Impressos</span><strong>${Number(c.total_jobs||0).toLocaleString("pt-BR")}</strong></div>
          <div class="kpi"><span>Usuários Auditados / Falhas</span><strong>${c.unique_users||0} / ${c.total_errors||0}</strong></div>
        </div>
        <h3>Por Impressora</h3>
        <table>
          <thead><tr><th>Impressora</th><th>Unidade</th><th>Endereço</th><th class="num">Toner Mín.</th><th class="num">Trabalhos</th><th class="num">Agentes</th><th class="num">Período (SNMP)</th></tr></thead>
          <tbody>${je||'<tr><td colspan="7">Sem impressões auditadas no período.</td></tr>'}</tbody>
        </table>
        <h3>Por Usuário</h3>
        <table>
          <thead><tr><th>Usuário</th><th>Estações</th><th class="num">Trabalhos</th><th class="num">Páginas</th></tr></thead>
          <tbody>${S||'<tr><td colspan="4">Sem impressões por usuário no período.</td></tr>'}</tbody>
        </table>
      </section>`:"",j=(u.critical_machines||[]).slice(0,20).map(f=>`<tr>
        <td><strong>${T(f.hostname)}</strong></td>
        <td>${T(f.chassis_label||Ut(f.chassis_type))}</td>
        <td>${T(g(f.unit_name))}</td>
        <td class="num">${f.ram_gb} GB</td>
        <td class="num">${f.disk_usage_pct}%</td>
        <td>${T((f.hardware_flags||[]).join(" · "))}</td>
      </tr>`).join(""),C=r.has("INVENTORY")?`<section class="block">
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
      <div class="sub">Prefeitura do Ipojuca · Secretaria Municipal de Saúde · Escopo: <strong>${T(g((ee=t.filters)==null?void 0:ee.scope_label))}</strong></div>
    </div>
    <div class="meta">
      <div><strong>Período:</strong> ${T((A=t.period)==null?void 0:A.label)} (${T(jt((le=t.period)==null?void 0:le.start_iso))} a ${T(jt((q=t.period)==null?void 0:q.end_iso))})</div>
      <div><strong>Emitido em:</strong> ${T(us(t.generated_at))}</div>
      <div><strong>Responsável:</strong> ${T(t.generated_by)}</div>
    </div>
  </header>
  ${se}
  ${U}
  ${ie}
  ${C}
  <footer>
    <span>Documento institucional gerado pelo Pulso RMM · Conformidade LGPD (sem coleta de conteúdo/títulos de documentos).</span>
    <span>Prefeitura do Ipojuca - PE</span>
  </footer>
</body>
</html>`}function la({token:t,units:i=[]}){var Ie,Se,$e,we,ke,Re;const[r,k]=l.useState("30D"),[D,c]=l.useState(""),[u,x]=l.useState(""),[J,R]=l.useState("ALL"),[se,ae]=l.useState("ALL"),[U,je]=l.useState(["SLA","ENERGY","PRINTING","INVENTORY"]),[S,ie]=l.useState(null),[j,C]=l.useState(!0),[ee,A]=l.useState(!1),[le,q]=l.useState(null),f=l.useMemo(()=>{const n=new Set;for(const y of i)y.neighborhood&&n.add(g(y.neighborhood));return[...n].sort((y,X)=>y.localeCompare(X,"pt-BR"))},[i]),ce=l.useMemo(()=>J==="ALL"?i:i.filter(n=>g(n.neighborhood||"").toLowerCase()===J.toLowerCase()),[i,J]),Ae=l.useCallback(async()=>{if(t){C(!0),q(null);try{const n=await _e.getExecutiveReport(t,{preset:r,startDate:r==="CUSTOM"?D:null,endDate:r==="CUSTOM"?u:null,unitId:se,neighborhood:J});ie(n)}catch(n){q({err:!0,text:n.message||"Falha ao consolidar relatório executivo."})}finally{C(!1)}}},[t,r,D,u,se,J]);l.useEffect(()=>{r==="CUSTOM"&&(!D||!u)||Ae()},[Ae,r,D,u]);function Ee(n){je(y=>y.includes(n)?y.length===1?y:y.filter(X=>X!==n):[...y,n])}async function Ce(){if(!(!t||ee)){A(!0),q(null);try{const{blob:n,filename:y}=await _e.downloadExecutiveReportXlsx(t,{preset:r,startDate:r==="CUSTOM"?D:null,endDate:r==="CUSTOM"?u:null,unitId:se,neighborhood:J,sections:U}),X=window.URL.createObjectURL(n),V=document.createElement("a");V.href=X,V.download=y,document.body.appendChild(V),V.click(),V.remove(),setTimeout(()=>window.URL.revokeObjectURL(X),5e3),q({err:!1,text:`Planilha Excel (${y}) gerada e registrada na trilha de auditoria.`})}catch(n){q({err:!0,text:n.message||"Falha ao exportar Excel (.xlsx)."})}finally{A(!1)}}}async function I(){var X,V;if(!S)return;q(null);try{await _e.auditExecutiveReportExport(t,{format:"PDF",preset:((X=S.period)==null?void 0:X.preset)||r,scope:((V=S.filters)==null?void 0:V.scope_label)||"Rede completa",sections:U})}catch{}const n=da(S,U),y=window.open("","_blank","width=960,height=760");if(!y){q({err:!0,text:"Permita pop-ups no navegador para abrir a visualização de impressão PDF A4."});return}y.document.open(),y.document.write(n),y.document.close(),y.focus(),setTimeout(()=>{try{y.print()}catch{}},350),q({err:!1,text:"Relatório A4 institucional pronto para salvar em PDF (registrado em auditoria)."})}const W=(S==null?void 0:S.sla)||{},$=(S==null?void 0:S.energy)||{},te=(S==null?void 0:S.printing)||{},G=(S==null?void 0:S.inventory_support)||{},F=G.chassis_breakdown||{},ye=(S==null?void 0:S.by_unit_consolidated)||[];return e.jsxs(Ys,{"data-executive-reports":"true",children:[e.jsxs(Ks,{children:[e.jsxs(qs,{children:[e.jsxs(Xs,{children:[e.jsxs("label",{children:["Período",e.jsxs("select",{"data-report-filter":"preset",value:r,onChange:n=>k(n.target.value),children:[e.jsx("option",{value:"TODAY",children:"Últimas 24 horas"}),e.jsx("option",{value:"7D",children:"Últimos 7 dias"}),e.jsx("option",{value:"30D",children:"Últimos 30 dias"}),e.jsx("option",{value:"CURRENT_MONTH",children:"Mês atual"}),e.jsx("option",{value:"PREVIOUS_MONTH",children:"Mês anterior"}),e.jsx("option",{value:"CUSTOM",children:"Personalizado"})]})]}),r==="CUSTOM"&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Data inicial",e.jsx("input",{type:"date",value:D,onChange:n=>c(n.target.value)})]}),e.jsxs("label",{children:["Data final",e.jsx("input",{type:"date",value:u,onChange:n=>x(n.target.value)})]})]}),e.jsxs("label",{children:["Bairro / Distrito",e.jsxs("select",{"data-report-filter":"neighborhood",value:J,onChange:n=>{R(n.target.value),ae("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todos os bairros"}),f.map(n=>e.jsx("option",{value:n,children:n},n))]})]}),e.jsxs("label",{children:["Unidade de saúde",e.jsxs("select",{"data-report-filter":"unit",value:se,onChange:n=>ae(n.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",ce.length,")"]}),ce.map(n=>e.jsx("option",{value:n.id,children:g(n.name)},n.id))]})]})]}),e.jsxs(Qs,{children:[e.jsx(os,{type:"button",onClick:Ae,disabled:j,title:"Recarregar relatório",children:e.jsx(Bt,{size:14})}),e.jsxs(os,{type:"button","data-report-export":"PDF",disabled:!S||j,onClick:I,children:[e.jsx(It,{size:14}),e.jsx("span",{children:"Exportar PDF (A4)"})]}),e.jsxs(Js,{type:"button","data-report-export":"XLSX",disabled:!S||j||ee,onClick:Ce,children:[e.jsx(zt,{size:14}),e.jsx("span",{children:ee?"Gerando Excel...":"Exportar Excel (.xlsx)"})]})]})]}),e.jsxs(Zs,{children:[e.jsx("span",{className:"sec-title",children:"Seções incluídas no relatório:"}),ia.map(n=>{const y=U.includes(n.key);return e.jsxs(ea,{type:"button","data-report-section":n.key,$active:y,onClick:()=>Ee(n.key),children:[e.jsx("span",{children:y?"✓":"+"}),e.jsx("span",{children:n.label})]},n.key)})]})]}),le&&e.jsx(oa,{$err:le.err,children:le.text}),j&&!S?e.jsx(Ve,{children:e.jsx(Ye,{children:e.jsx("span",{style:{fontSize:"0.82rem",color:"#64748B"},children:"Consolidando indicadores executivos da Secretaria de Saúde..."})})}):S?e.jsxs(e.Fragment,{children:[e.jsxs(ta,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:["Relatório Executivo — ",g((Ie=S.filters)==null?void 0:Ie.scope_label)]}),e.jsxs("p",{children:["Período: ",e.jsx("strong",{children:(Se=S.period)==null?void 0:Se.label})," (",jt(($e=S.period)==null?void 0:$e.start_iso)," a"," ",jt((we=S.period)==null?void 0:we.end_iso),") · ",((ke=S.filters)==null?void 0:ke.units_count)||0," unidade(s) consolidada(s)"]})]}),e.jsxs("div",{className:"meta-right",children:[e.jsxs("span",{children:["Emitido por ",e.jsx("strong",{children:g(S.generated_by)})]}),e.jsx("span",{children:us(S.generated_at)})]})]}),e.jsxs(sa,{children:[e.jsxs(ht,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Disponibilidade Geral"]}),e.jsxs("span",{className:"k-val",children:[de(W.overall_availability_pct,1),"%"]}),e.jsxs("span",{className:"k-sub",children:[F.desktops||0," Desk · ",F.laptops||0," Note · ",W.online_network_devices||0,"/",W.total_network_devices||0," Rede"]})]}),e.jsxs(ht,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Energia Real / Frota Mês"]}),e.jsx("span",{className:"k-val",children:Y($.real_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[de($.real_kwh,1)," kWh · Frota: ",Y($.installed_month_brl),"/mês"]})]}),e.jsxs(ht,{$dot:"#7C3AED",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Páginas Impressas (LGPD)"]}),e.jsx("span",{className:"k-val",children:Number(te.total_pages||0).toLocaleString("pt-BR")}),e.jsxs("span",{className:"k-sub",children:[te.total_jobs||0," trabalho(s) · ",te.unique_users||0," usuário(s)"]})]}),e.jsxs(ht,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Produtividade TI & Críticos"]}),e.jsx("span",{className:"k-val",children:(G.remote_sessions_count||0)+(G.remote_tasks_count||0)+(G.chat_messages_count||0)}),e.jsxs("span",{className:"k-sub",children:[G.critical_hardware_count||0," estação(ões) com alerta de hardware"]})]})]}),U.includes("SLA")&&e.jsxs(Ve,{"data-report-preview":"SLA",children:[e.jsxs(mt,{children:[e.jsxs("h3",{children:[e.jsx(Ft,{size:15})," 1. SLA, Disponibilidade e Consolidado por Unidade"]}),e.jsxs("span",{className:"tag",children:[W.open_alerts||0," alerta(s) aberto(s) · ",W.inactive_24h_count||0," inativo(s) >24h"]})]}),e.jsx(Ye,{children:e.jsx(Ke,{children:e.jsxs(qe,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade de saúde"}),e.jsx("th",{children:"Bairro"}),e.jsx("th",{className:"num",children:"PCs Online"}),e.jsx("th",{className:"num",children:"Desk / Note"}),e.jsx("th",{className:"num",children:"Rede Online"}),e.jsx("th",{className:"num",children:"Disp."}),e.jsx("th",{className:"num",children:"Energia Real"}),e.jsx("th",{className:"num",children:"Frota / Mês"}),e.jsx("th",{className:"num",children:"Páginas"}),e.jsx("th",{className:"num",children:"Alertas"})]})}),e.jsx("tbody",{children:ye.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:10,style:{textAlign:"center",color:"#64748B",padding:18},children:"Nenhuma unidade encontrada para o filtro selecionado."})}):ye.map(n=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:g(n.unit_name)}),e.jsx("td",{style:{color:"#64748B"},children:g(n.neighborhood)}),e.jsxs("td",{className:"num",children:[n.online_machines,"/",n.total_machines]}),e.jsxs("td",{className:"num",children:[n.desktops_count||0,"D · ",n.laptops_count||0,"NB",n.other_chassis_count?` · ${n.other_chassis_count}O`:""]}),e.jsxs("td",{className:"num",children:[n.online_network_devices,"/",n.total_network_devices]}),e.jsxs("td",{className:"num",style:{fontWeight:700,color:n.availability_pct>=90?"#166534":"#B45309"},children:[de(n.availability_pct,1),"%"]}),e.jsx("td",{className:"num",children:Y(n.energy_real_brl)}),e.jsx("td",{className:"num",children:Y(n.energy_installed_month_brl)}),e.jsx("td",{className:"num",children:Number(n.printed_pages||0).toLocaleString("pt-BR")}),e.jsx("td",{className:"num",children:n.open_alerts})]},n.unit_id))})]})})})]}),U.includes("ENERGY")&&e.jsxs(Ve,{"data-report-preview":"ENERGY",children:[e.jsxs(mt,{children:[e.jsxs("h3",{children:[e.jsx(Et,{size:15})," 2. Consumo de Energia Elétrica (Real + Projeção da Frota Instalada)"]}),e.jsxs("span",{className:"tag",children:[g($.city_name)," · ",Y($.effective_tariff_brl,3),"/kWh"]})]}),e.jsxs(Ye,{children:[e.jsxs(is,{children:[e.jsxs(De,{children:[e.jsx("span",{className:"ms-lbl",children:"Potência Instantânea"}),e.jsxs("strong",{className:"ms-val",children:[Math.round(Number($.live_watts||0))," W"]}),e.jsx("span",{className:"ms-hint",children:"Equipamentos online agora"})]}),e.jsxs(De,{children:[e.jsxs("span",{className:"ms-lbl",children:["Consumo Real (",(Re=S.period)==null?void 0:Re.label,")"]}),e.jsx("strong",{className:"ms-val",children:Y($.real_cost_brl)}),e.jsxs("span",{className:"ms-hint",children:[de($.real_kwh,2)," kWh · ",de($.co2_kg,2)," kg CO₂"]})]}),e.jsxs(De,{children:[e.jsx("span",{className:"ms-lbl",children:"Gasto Fora do Expediente"}),e.jsx("strong",{className:"ms-val",children:Y($.after_hours_cost_brl)}),e.jsxs("span",{className:"ms-hint",children:["Economia potencial: ",Y($.estimated_monthly_savings_brl),"/mês"]})]}),e.jsxs(De,{children:[e.jsx("span",{className:"ms-lbl",children:"Frota Instalada (Hora / Dia / Mês)"}),e.jsxs("strong",{className:"ms-val",children:[Y($.installed_month_brl),"/mês"]}),e.jsxs("span",{className:"ms-hint",children:[Y($.installed_hour_brl),"/h · ",Y($.installed_day_brl),"/dia"]})]})]}),($.top_consumers||[]).length>0&&e.jsx(Ke,{children:e.jsxs(qe,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Top Consumidores (PCs e Ativos de Rede)"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{children:"Categoria"}),e.jsx("th",{className:"num",children:"Potência"}),e.jsx("th",{className:"num",children:"kWh Período"}),e.jsx("th",{className:"num",children:"Custo Real"})]})}),e.jsx("tbody",{children:$.top_consumers.slice(0,10).map((n,y)=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:g(n.name)}),e.jsx("td",{style:{color:"#64748B"},children:g(n.unit_name)}),e.jsx("td",{children:xs(n)}),e.jsxs("td",{className:"num",children:[Math.round(Number(n.live_watts||0))," W"]}),e.jsx("td",{className:"num",children:de(n.period_kwh,2)}),e.jsx("td",{className:"num",style:{fontWeight:700},children:Y(n.period_cost_brl)})]},`${n.asset_type}-${n.id||y}`))})]})})]})]}),U.includes("PRINTING")&&e.jsxs(Ve,{"data-report-preview":"PRINTING",children:[e.jsxs(mt,{children:[e.jsxs("h3",{children:[e.jsx(It,{size:15})," 3. Auditoria de Impressões por Impressora e Usuário"]}),e.jsxs("span",{className:"tag",children:[e.jsx(Lt,{size:11,style:{verticalAlign:"middle",marginRight:4}}),"LGPD · Sem coleta de títulos de documentos"]})]}),e.jsx(Ye,{children:e.jsxs(aa,{children:[e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:"0.75rem",fontWeight:700,marginBottom:6,color:"#475569"},children:["Ranking por Impressora (",(te.by_printer||[]).length,")"]}),e.jsx(Ke,{children:e.jsxs(qe,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Impressora"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{className:"num",children:"Toner"}),e.jsx("th",{className:"num",children:"Agentes"}),e.jsx("th",{className:"num",children:"Real (SNMP)"})]})}),e.jsx("tbody",{children:(te.by_printer||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:5,style:{textAlign:"center",color:"#64748B",padding:14},children:"Sem impressões registradas no período."})}):te.by_printer.slice(0,10).map((n,y)=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:g(n.name)}),e.jsx("td",{style:{color:"#64748B"},children:g(n.unit_name)}),e.jsx("td",{className:"num",children:n.min_toner_pct!==null&&n.min_toner_pct!==void 0?`${n.min_toner_pct}%`:"—"}),e.jsx("td",{className:"num",children:Number(n.pages_total||0).toLocaleString("pt-BR")}),e.jsx("td",{className:"num",style:{fontWeight:700},children:Number(n.snmp_pages_period||0).toLocaleString("pt-BR")})]},`${n.device_id||n.name}-${y}`))})]})})]}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:"0.75rem",fontWeight:700,marginBottom:6,color:"#475569"},children:["Ranking por Usuário (",(te.by_user||[]).length,")"]}),e.jsx(Ke,{children:e.jsxs(qe,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Usuário"}),e.jsx("th",{children:"Estações"}),e.jsx("th",{className:"num",children:"Trab."}),e.jsx("th",{className:"num",children:"Páginas"})]})}),e.jsx("tbody",{children:(te.by_user||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:4,style:{textAlign:"center",color:"#64748B",padding:14},children:"Sem usuários auditados no período."})}):te.by_user.slice(0,10).map(n=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:n.user_name}),e.jsx("td",{style:{color:"#64748B"},children:(n.machines||[]).join(", ")||"—"}),e.jsx("td",{className:"num",children:n.jobs_count}),e.jsx("td",{className:"num",style:{fontWeight:700},children:Number(n.pages_total||0).toLocaleString("pt-BR")})]},n.user_name))})]})})]})]})})]}),U.includes("INVENTORY")&&e.jsxs(Ve,{"data-report-preview":"INVENTORY",children:[e.jsxs(mt,{children:[e.jsxs("h3",{children:[e.jsx(ps,{size:15})," 4. Inventário Crítico & Produtividade da Equipe de TI"]}),e.jsxs("span",{className:"tag",children:[e.jsx(Pt,{size:11,style:{verticalAlign:"middle",marginRight:4}}),F.desktops||0," Desktop(s) · ",F.laptops||0," Notebook(s)",(F.mini_pcs||0)+(F.all_in_ones||0)+(F.servers||0)>0?` · ${(F.mini_pcs||0)+(F.all_in_ones||0)+(F.servers||0)} outro(s)`:""]})]}),e.jsxs(Ye,{children:[e.jsxs(is,{children:[e.jsxs(De,{children:[e.jsx("span",{className:"ms-lbl",children:"Desktops × Notebooks"}),e.jsxs("strong",{className:"ms-val",children:[F.desktops||0," / ",F.laptops||0]}),e.jsxs("span",{className:"ms-hint",children:["Total: ",G.total_machines||0," estação(ões) no escopo"]})]}),e.jsxs(De,{children:[e.jsx("span",{className:"ms-lbl",children:"Acessos Remotos (RustDesk)"}),e.jsx("strong",{className:"ms-val",children:G.remote_sessions_count||0}),e.jsx("span",{className:"ms-hint",children:"Sessões iniciadas no período"})]}),e.jsxs(De,{children:[e.jsx("span",{className:"ms-lbl",children:"Tarefas Remotas / Chat TI"}),e.jsxs("strong",{className:"ms-val",children:[G.remote_tasks_count||0," / ",G.chat_messages_count||0]}),e.jsx("span",{className:"ms-hint",children:"Ações assinadas e mensagens"})]}),e.jsxs(De,{children:[e.jsx("span",{className:"ms-lbl",children:"Desligamentos Auto / Adiamentos"}),e.jsxs("strong",{className:"ms-val",children:[G.auto_shutdowns_count||0," / ",G.user_defers_count||0]}),e.jsx("span",{className:"ms-hint",children:"Política fora do expediente"})]})]}),e.jsx(Ke,{children:e.jsxs(qe,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsxs("th",{children:["Estações com Pontos de Atenção (",(G.critical_machines||[]).length,")"]}),e.jsx("th",{children:"Tipo"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{className:"num",children:"RAM"}),e.jsx("th",{className:"num",children:"Disco"}),e.jsx("th",{children:"Alertas de Hardware / Energia"})]})}),e.jsx("tbody",{children:(G.critical_machines||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:6,style:{textAlign:"center",color:"#166534",padding:14,fontWeight:600},children:"Nenhuma estação com disco cheio, RAM crítica ou temperatura elevada neste escopo."})}):G.critical_machines.slice(0,15).map(n=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:n.hostname}),e.jsx("td",{children:n.chassis_label||Ut(n.chassis_type)}),e.jsx("td",{style:{color:"#64748B"},children:g(n.unit_name)}),e.jsxs("td",{className:"num",children:[n.ram_gb," GB"]}),e.jsxs("td",{className:"num",children:[n.disk_usage_pct,"%"]}),e.jsx("td",{children:(n.hardware_flags||[]).map(y=>e.jsx(ra,{$tone:y.includes("Disco")||y.includes("Temperatura")?"crit":"warn",children:y},y))})]},n.id))})]})})]})]})]}):null]})}const ca=p.div`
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
`,ha=p.div`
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
`,Xe=p.button`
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
`,ma=p.div`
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
`,pt=p.button`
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
`,pa=p.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,ut=p.div`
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
`,ns=p.div`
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
`,ua=p.div`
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
`,xa=p.button`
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
`,ga=p.div`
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
`,fa=p.button`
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
`,ba=p.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  margin-top: 3px;
`,_a=p.button`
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
`,ja=p.div`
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
`,Ea=p.div`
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
`,ya=p.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.sm};
  padding: 2px;
`,Sa=p.button`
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
`,ds=p.div`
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
`,ls=p.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
`,cs=p.div`
  width: 100%;
  overflow-x: auto;
`,hs=p.table`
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
`,xt=p.span`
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
`,Rt=p.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:t})=>t.colors.textSecondary};
  font-size: 0.82rem;
`,Na=p.div`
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
`,va=p.span`
  margin-left: 5px;
  font-size: 0.68rem;
  font-weight: 700;
  opacity: 0.78;
  font-variant-numeric: tabular-nums;
`,ms=p.div`
  margin-top: 2px;
  font-family: ${({theme:t})=>t.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.69rem;
  font-weight: 600;
  color: #0f766e;
`,Aa=p.div`
  margin-top: 2px;
  font-size: 0.66rem;
  color: ${({theme:t})=>t.colors.textMuted||t.colors.textSecondary};
  white-space: nowrap;
`;function Tt(t){if(!t)return"—";const i=new Date(t);return Number.isNaN(i.getTime())?"—":i.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"})}const gt={AUTH_LOGIN_SUCCESS:"Login realizado",AUTH_LOGIN_FAILED:"Tentativa de login negada",AUTH_LOGOUT:"Logout realizado",AUTH_PASSWORD_CHANGED:"Senha própria alterada",AUTH_PASSWORD_CHANGE_FAILED:"Falha na troca de senha",USER_CREATED:"Usuário criado",USER_UPDATED:"Usuário editado",USER_PASSWORD_RESET:"Senha redefinida (Admin)",USER_DELETED:"Usuário excluído",REMOTE_SESSION_STARTED:"Acesso remoto iniciado",REMOTE_SESSION_ENDED:"Acesso remoto encerrado",REMOTE_PASSWORD_ROTATED:"Senha remota rotacionada",REMOTE_CONFIG_UPDATED:"Config. de acesso remoto atualizada",REMOTE_RECORDING_VIEWED:"Gravação remota assistida",REMOTE_RECORDING_EXPORTED:"Gravação remota exportada",REMOTE_RECORDING_VERIFIED:"Integridade SHA-256 verificada",REMOTE_RECORDING_PURGED:"Gravação expurgada (retenção)",REMOTE_RECORDING_RECOMPRESS_TRIGGERED:"Compactação MP4 disparada",SECURITY_BLOCKED_RECORDING_SPOOF:"Spoof de gravação bloqueado",SECURITY_RECORDING_POLICY_WEAKENED:"Política de auditoria enfraquecida",AUDIT_CHAIN_VERIFIED:"Cadeia de auditoria verificada",AUDIT_LOG_EXPORTED:"Trilha de auditoria exportada",REMOTE_TASK_DISPATCHED:"Ação remota enviada",REMOTE_TASK_RESULT:"Retorno de ação remota",REMOTE_TASK_DISPATCH_ERROR:"Erro ao despachar ação",MANUAL_TELEMETRY_REFRESH:"Coleta manual de telemetria",AGENT_OTA_UPDATE_REQUESTED:"Atualização OTA enviada",AGENT_OTA_UPDATE_ALL_REQUESTED:"Atualização OTA global",AGENT_INSTALLER_DOWNLOADED:"Instalador baixado",AGENT_AUTO_ENROLLED:"Estação cadastrada",AGENT_REBOUND:"Reassociação de hardware",AGENT_REVOKED:"Agente revogado",AGENT_UNREVOKED:"Agente reativado",AGENT_DISCONNECTED:"Agente desconectado",AGENT_AUTH_FAILED:"Auth de agente recusada",AGENT_MESSAGE_SENT:"Mensagem enviada (TI)",AGENT_MESSAGE_RECEIVED:"Mensagem recebida (PC)",AGENT_MESSAGES_ACKNOWLEDGED:"Conversa visualizada / atendida",ENDPOINT_POLICY_CREATED:"Política de bloqueio criada",ENDPOINT_POLICY_UPDATED:"Política de bloqueio atualizada",ENDPOINT_POLICY_DELETED:"Política de bloqueio removida",ENDPOINT_POLICY_ENFORCED:"Bloqueio aplicado na estação",ENDPOINT_CATEGORY_CREATED:"Categoria de sites criada",ENDPOINT_CATEGORY_UPDATED:"Categoria de sites atualizada",ENDPOINT_CATEGORY_DELETED:"Categoria de sites excluída",ENDPOINT_CATEGORY_RESET:"Categoria de sites restaurada",NETWORK_DEVICE_CREATED:"Ativo de rede cadastrado",NETWORK_DEVICE_UPDATED:"Ativo de rede atualizado",NETWORK_DEVICE_DELETED:"Ativo de rede removido",NETWORK_DEVICE_PROBE_NOW:"Teste manual de ativo de rede",NETWORK_ALERT_ACKNOWLEDGED:"Alerta de ativo reconhecido",NETWORK_DISCOVERY_REQUESTED:"Varredura de rede solicitada",NETWORK_DISCOVERY_COMPLETED:"Varredura de rede concluída",UNIT_PROBE_UPDATED:"Sonda local da unidade atualizada",MACHINE_RELOCATED:"Estação movida",MACHINE_REMOVED_TO_REVOKED:"Estação movida para Revogados",MACHINE_DELETED:"Estação removida",UNIT_CREATED:"Unidade criada",UNIT_UPDATED:"Unidade editada",UNIT_DELETED:"Unidade excluída",UNIT_CORPORATE_TEMPLATE_APPLIED:"Planta empresarial (2 andares) aplicada",UNIT_LAYOUT_REORGANIZED:"Corredores da planta reorganizados",SECTOR_CREATED:"Setor criado",SECTOR_UPDATED:"Setor editado",SECTOR_DELETED:"Setor excluído",SECURITY_BLOCKED_ARBITRARY_COMMAND:"Comando livre bloqueado",SECURITY_BLOCKED_UNKNOWN_TASK:"Tarefa desconhecida bloqueada",SECURITY_BLOCKED_INSUFFICIENT_ROLE:"Ação bloqueada (RBAC)",SECURITY_BLOCKED_TASK_RESULT_SPOOF:"Spoof de tarefa bloqueado",SECURITY_BLOCKED_ACTIVE_AGENT_REBIND:"Rebind ativo bloqueado",HARDWARE_KEY_CONFLICT:"Conflito de hardware",NETWORK_DEVICE_IP_CHANGED:"IP DHCP atualizado automaticamente",ENERGY_SETTINGS_UPDATED:"Tarifa de energia atualizada",UNIT_ENERGY_SETTINGS_UPDATED:"Regime 24h/expediente da unidade atualizado",MACHINE_ENERGY_CALIBRATED:"Potência (W) da estação calibrada",MACHINE_CHASSIS_UPDATED:"Tipo de equipamento atualizado (Desktop/Notebook)",NETDEV_ENERGY_CALIBRATED:"Potência (W) do ativo calibrada",EXECUTIVE_REPORT_EXPORTED:"Relatório executivo exportado",POWER_SCHEDULE_CREATED:"Agenda de desligamento criada",POWER_SCHEDULE_UPDATED:"Agenda de desligamento atualizada",POWER_SCHEDULE_DELETED:"Agenda de desligamento removida",AGENT_POWER_SCHEDULED_SHUTDOWN:"Desligamento automático executado",AGENT_POWER_USER_DEFERRED:"Desligamento adiado pelo usuário"};function Ot(t){if(!t)return"—";const i=String(t).split(",")[0].trim().replace(/^::ffff:/i,"");return i?i==="::1"?"127.0.0.1":i:"—"}function Mt(t){if(!t)return{};if(typeof t=="object"&&!Array.isArray(t))return t;if(typeof t=="string")try{const i=JSON.parse(t);return i&&typeof i=="object"?i:{}}catch{return{}}return{}}function ft(t,i){const r=Mt(t==null?void 0:t.details_json),k=[t==null?void 0:t.machine_ip,r==null?void 0:r.machine_ip,t!=null&&t.machine_id?i==null?void 0:i.get(Number(t.machine_id)):null];for(const D of k){const c=Ot(D);if(c&&c!=="—"&&c!=="0.0.0.0"&&c!=="127.0.0.1")return c}return null}function $a(t){return!!(!t||t==="—"||t==="127.0.0.1"||t==="0.0.0.0"||t==="localhost"||/^10\./.test(t)||/^192\.168\./.test(t)||/^172\.(1[6-9]|2\d|3[0-1])\./.test(t))}function wa(t){return!t||t==="—"?"":t==="127.0.0.1"?"Localhost (VPS)":$a(t)?"Rede interna":"NAT / Internet"}function ka(t){const i=Math.max(0,Math.round(Number(t||0)));if(i<60)return`${i}s`;const r=Math.floor(i/60),k=i%60;return r<60?`${r}m ${k}s`:`${Math.floor(r/60)}h ${r%60}m`}function bt(t=""){const i=String(t).toUpperCase();return i.startsWith("REMOTE_SESSION")||i.startsWith("REMOTE_RECORDING")||i==="REMOTE_PASSWORD_ROTATED"||i==="REMOTE_CONFIG_UPDATED"?{category:"REMOTE",color:"#0F766E",bg:"rgba(15, 118, 110, 0.12)"}:i.startsWith("SECURITY_")||i.startsWith("AUDIT_")||i.startsWith("ENDPOINT_POLICY")||i.startsWith("ENDPOINT_CATEGORY")||i.includes("FAILED")||i.includes("REVOKED")||i.includes("CONFLICT")||i.includes("ERROR")?i==="AUDIT_CHAIN_VERIFIED"||i==="AUDIT_LOG_EXPORTED"?{category:"SECURITY",color:"#0F766E",bg:"rgba(15, 118, 110, 0.11)"}:{category:"SECURITY",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"}:i.startsWith("REMOTE_TASK")||i.startsWith("AGENT_OTA")||i.startsWith("AGENT_POWER")||i==="MANUAL_TELEMETRY_REFRESH"||i.startsWith("AGENT_MESSAGE")?{category:"TASKS",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"}:i.startsWith("USER_")||i.startsWith("AUTH_")?{category:"USERS",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"}:{category:"INFRA",color:"#475569",bg:"rgba(100, 116, 139, 0.11)"}}function _t(t,i=""){if(!t)return"—";let r=t;if(typeof t=="string")try{r=JSON.parse(t)}catch{return t.slice(0,160)}if(typeof r!="object"||r===null)return String(r);const k=String(i||"").toUpperCase();if(k==="REMOTE_SESSION_STARTED"){const c=[];return r.rustdesk_id&&c.push(`RustDesk ID ${r.rustdesk_id}`),r.reason?c.push(`Motivo: ${r.reason}`):c.push("Acesso remoto desassistido"),(r.unit_name||r.sector_name)&&c.push([r.unit_name,r.sector_name].filter(Boolean).join(" · ")),r.session_uuid&&c.push(`Sessão ${String(r.session_uuid).slice(0,8)}`),c.join(" · ")}if(k==="REMOTE_SESSION_ENDED"){const c=[];return r.duration_seconds!==void 0&&r.duration_seconds!==null&&c.push(`Duração: ${ka(r.duration_seconds)}`),r.ended_by==="RUSTDESK_CLOSED"?c.push("Encerrado ao fechar RustDesk"):r.ended_by==="DASHBOARD_OPERATOR"&&c.push("Encerrado pelo painel"),r.password_rotation_requested&&c.push("Rotação de senha solicitada"),(r.unit_name||r.sector_name)&&c.push([r.unit_name,r.sector_name].filter(Boolean).join(" · ")),c.join(" · ")||"Sessão remota encerrada"}if(k==="REMOTE_PASSWORD_ROTATED"){const c=[];return c.push(r.rotation_reason==="POST_SESSION"?"Nova senha aplicada após encerramento da sessão":"Nova senha criptografada aplicada na estação"),r.rustdesk_id&&c.push(`RustDesk ID ${r.rustdesk_id}`),(r.unit_name||r.sector_name)&&c.push([r.unit_name,r.sector_name].filter(Boolean).join(" · ")),(Number(r.unattended_ready)===1||r.unattended_ready===!0)&&c.push("Acesso desassistido pronto"),c.join(" · ")}if(k==="REMOTE_CONFIG_UPDATED"){const c=[];return r.server_host&&c.push(`Servidor ${r.server_host}`),r.default_access_mode&&c.push(`Modo: ${r.default_access_mode==="UNATTENDED"?"Desassistido":r.default_access_mode}`),r.recording_enabled!==void 0&&c.push(Number(r.recording_enabled)||r.recording_enabled===!0?`Gravação ativa (${r.recording_retention_days||30}d)`:"Gravação desativada"),c.push(Number(r.is_enabled)||r.is_enabled===!0?"Acesso ativo":"Acesso desativado"),c.join(" · ")}if(k==="REMOTE_RECORDING_VIEWED"){const c=["Reprodução auditada no player"];return r.session_operator_name&&c.push(`Sessão de ${r.session_operator_name}`),r.frame_count&&c.push(`${r.frame_count} quadro(s)`),r.session_uuid&&c.push(`Sessão ${String(r.session_uuid).slice(0,8)}`),c.join(" · ")}if(k==="REMOTE_RECORDING_EXPORTED"){const c=[`Exportação ${String(r.format||"webm").toUpperCase()}`];return r.frame_count&&c.push(`${r.frame_count} quadro(s)`),r.session_uuid&&c.push(`Sessão ${String(r.session_uuid).slice(0,8)}`),c.join(" · ")}if(k==="REMOTE_RECORDING_VERIFIED"){const u=[r.valid===!0||Number(r.valid)===1?"Selo SHA-256 + AES-256-GCM íntegro":"Divergência de integridade detectada"];return r.total_frames&&u.push(`${r.verified_frames||0}/${r.total_frames} quadros`),r.session_uuid&&u.push(`Sessão ${String(r.session_uuid).slice(0,8)}`),u.join(" · ")}if(k==="SECURITY_RECORDING_POLICY_WEAKENED")return r.summary?`Alerta anti-sabotagem: ${r.summary}`:Array.isArray(r.changes)&&r.changes.length>0?`Alerta anti-sabotagem: ${r.changes.map(c=>`${c.label||c.field}: ${c.before} → ${c.after}`).join(" | ")}`:"Alerta anti-sabotagem: redução de controle de auditoria remota";if(k==="AUDIT_CHAIN_VERIFIED"){const u=r.valid===!0||Number(r.valid)===1?`Cadeia HMAC-SHA-256 íntegra (${r.total_checked||0} registro(s) selado(s))`:`Quebra detectada no registro #${r.first_broken_id||"?"}`;return r.chain_head_hash?`${u} · Selo ${String(r.chain_head_hash).slice(0,14)}…`:u}if(k==="AUDIT_LOG_EXPORTED"){const u=[`Exportação forense ${String(r.format||"csv").toUpperCase()}`,`${r.row_count||0} registro(s)`];return r.export_sha256&&u.push(`SHA-256 ${String(r.export_sha256).slice(0,14)}…`),u.join(" · ")}if(k==="REMOTE_RECORDING_RECOMPRESS_TRIGGERED"){const c=Number(r.pending_frames_count||0),u=Number(r.pending_frames_mb||0).toFixed(1);return`Compactação MP4 H.264 sob demanda · ${c} vídeo(s) pendente(s) (${u} MB em quadros brutos)`}if(k==="REMOTE_RECORDING_PURGED")return`${r.reason==="STORAGE_QUOTA_FIFO"?"Limite de armazenamento (FIFO)":"Prazo de retenção vencido"} · Metadados e selo SHA-256 preservados${r.session_uuid?` · Sessão ${String(r.session_uuid).slice(0,8)}`:""}`;if(r.task_title&&r.output_summary)return`${r.task_title} (${r.status||"OK"}): ${String(r.output_summary).slice(0,160)}`;if(r.task_title&&r.task_code)return`${r.task_title} (${r.task_code}) · ${r.task_id||""}`.replace(/\s*·\s*$/,"");const D=Object.entries(r).filter(([,c])=>c!=null&&c!=="").slice(0,5).map(([c,u])=>{const x=typeof u=="object"?JSON.stringify(u):String(u);return`${c}: ${x}`});return D.length>0?D.join(" · "):"—"}function Da({token:t,units:i=[],allMachines:r=[],alerts:k=[],networkAlerts:D=[],currentUser:c,latestAuditEvent:u=null,auditTargetRequest:x=null,onConsumeAuditTarget:J=null,energySyncNonce:R=0,unseenAlertsCount:se=0,onMarkAlertsSeen:ae,onOpenMachineInMap:U,onOpenEnergySettings:je,onOpenPowerSchedules:S,onRefreshFleet:ie}){const j=(c==null?void 0:c.role)==="ADMIN_N2",[C,ee]=l.useState(()=>j&&(x!=null&&x.machineId)?"AUDIT":"ALERTS"),[A,le]=l.useState(""),[q,f]=l.useState("ALL"),[ce,Ae]=l.useState("ALL"),[Ee,Ce]=l.useState("ALL"),[I,W]=l.useState([]),[$,te]=l.useState(0),[G,F]=l.useState(!1),[ye,Ie]=l.useState(null),[Se,$e]=l.useState(0),[we,ke]=l.useState(!1),[Re,n]=l.useState(!1),[y,X]=l.useState(""),[V,a]=l.useState(""),[N,L]=l.useState(""),[_,H]=l.useState("ALL"),[w,E]=l.useState(()=>j&&(x!=null&&x.machineId)?String(x.machineId):"ALL"),[he,me]=l.useState(()=>j&&(x!=null&&x.machineId)?x:null),[Me,Qe]=l.useState([]),[Ne,Wt]=l.useState("ALL"),[pe,Je]=l.useState(""),[ue,Ze]=l.useState(""),[gs,et]=l.useState("ALL"),[yt,Gt]=l.useState(!1),[xe,tt]=l.useState(null),[St,Ht]=l.useState(!1),[Vt,st]=l.useState(""),[Yt,Fe]=l.useState(""),[Kt,Be]=l.useState([]),[qt,Xt]=l.useState(null),at=l.useRef(0),Ue=l.useRef(new Set),Nt=l.useRef(null),Qt=100,We=l.useCallback(s=>{if(!s||s==="ALL")return{userId:null,actorEmail:""};if(s.startsWith("id:")){const o=Number(s.slice(3));return{userId:Number.isFinite(o)&&o>0?o:null,actorEmail:""}}return s.startsWith("email:")?{userId:null,actorEmail:s.slice(6).trim().toLowerCase()}:{userId:null,actorEmail:""}},[]),fs=l.useCallback(s=>{if(et(s),s==="ALL"){Je(""),Ze("");return}const o=new Date,d=v=>`${v.getFullYear()}-${String(v.getMonth()+1).padStart(2,"0")}-${String(v.getDate()).padStart(2,"0")}`,h=d(o),b=new Date(o);s==="7D"?b.setDate(b.getDate()-6):s==="30D"&&b.setDate(b.getDate()-29),Je(d(b)),Ze(h)},[]),vt=l.useCallback(async()=>{if(!(!t||!j))try{const s=await _e.getAuditActors(t);Array.isArray(s==null?void 0:s.actors)&&Qe(s.actors)}catch{}},[t,j]);l.useEffect(()=>{j&&vt()},[j,vt]),l.useEffect(()=>{!j||!(x!=null&&x.machineId)||(ee("AUDIT"),E(String(x.machineId)),me(x),Wt("ALL"),Je(""),Ze(""),et("ALL"),H("ALL"),a(""),L(""),J==null||J())},[j,x,J]);const bs=l.useMemo(()=>{const s=new Map;for(const d of i||[])d!=null&&d.id&&s.set(Number(d.id),g(d.name||`Unidade #${d.id}`));const o=new Map;for(const d of r||[]){if(!(d!=null&&d.id))continue;const h=s.get(Number(d.unit_id))||g(d.unit_name||"Sem unidade");o.has(h)||o.set(h,[]),o.get(h).push(d)}return Array.from(o.entries()).sort(([d],[h])=>d.localeCompare(h,"pt-BR")).map(([d,h])=>({unitName:d,machines:[...h].sort((b,v)=>String(b.hostname||"").localeCompare(String(v.hostname||""),"pt-BR"))}))},[i,r]),Q=l.useMemo(()=>{if(w==="ALL")return null;const s=Number(w),o=(r||[]).find(d=>Number(d.id)===s);return o||(he&&Number(he.machineId)===s?{id:s,hostname:he.hostname||`Estação #${s}`,ip_address:he.ipAddress||"",unit_name:he.unitName||"",sector_name:he.sectorName||""}:{id:s,hostname:`Estação #${s}`,ip_address:"",unit_name:"",sector_name:""})},[w,r,he]),At=l.useMemo(()=>w==="ALL"?null:(r||[]).find(s=>Number(s.id)===Number(w)&&!Number(s.is_revoked))||null,[w,r]),_s=!!(Q&&Number(Q.is_revoked)),$t=l.useCallback((s,o)=>{const d=r||[];let h=s!=null&&s.machine_id&&d.find(O=>Number(O.id)===Number(s.machine_id))||null;if(!h&&o&&o!=="—"){const O=String(o).trim().toLowerCase();h=d.find(m=>!Number(m.is_revoked)&&String(m.hostname||"").trim().toLowerCase()===O)||d.find(m=>String(m.hostname||"").trim().toLowerCase()===O)||null}const b=!!(h&&Number(h.is_revoked));return{machine:h,isActive:!!(h&&!b),isRevoked:b}},[r]),js=l.useCallback((s,o)=>{var d;Fe(""),s!=null&&s.machine_id?(E(String(s.machine_id)),me({machineId:Number(s.machine_id),hostname:o&&o!=="—"?o:`Estação #${s.machine_id}`})):o&&o!=="—"&&(E("ALL"),me(null),a(o)),(d=Nt.current)==null||d.scrollIntoView({behavior:"smooth",block:"nearest"})},[]),Es=l.useCallback((s,o)=>{var O;const{machine:d,isActive:h,isRevoked:b}=$t(s,o);if(h&&U){Fe(""),U(d);return}const v=g(o||`Estação #${(s==null?void 0:s.machine_id)||""}`);Fe(b?`A estação ${v} está em Inventário → Revogados (oculta do Mapa 3D). Exibindo os logs dela abaixo.`:`A estação ${v} não está mais cadastrada no painel. Exibindo os logs históricos abaixo.`),s!=null&&s.machine_id?(E(String(s.machine_id)),me({machineId:Number(s.machine_id),hostname:v})):o&&o!=="—"&&(E("ALL"),me(null),a(o)),(O=Nt.current)==null||O.scrollIntoView({behavior:"smooth",block:"nearest"})},[$t,U]);l.useEffect(()=>{const s=setTimeout(()=>{L(V.trim())},220);return()=>clearTimeout(s)},[V]);const ze=l.useMemo(()=>{const s=new Map;for(const o of r||[])o!=null&&o.id&&(o!=null&&o.ip_address)&&s.set(Number(o.id),o.ip_address);return s},[r]),Le=c!=null&&c.id?`rmm.lastSeenAuditId.${c.id}`:"rmm.lastSeenAuditId.anon",[ge,rt]=l.useState(()=>{try{const s=window.localStorage.getItem(Le),o=Number(s);return Number.isFinite(o)&&o>0?o:null}catch{return null}});l.useEffect(()=>{try{const s=window.localStorage.getItem(Le),o=Number(s);rt(Number.isFinite(o)&&o>0?o:null),Be([])}catch{rt(null),Be([])}},[Le]);const ve=l.useMemo(()=>{const s=I.reduce((o,d)=>Math.max(o,Number(d.id||0)),0);return Math.max(s,Number(Se||0))},[I,Se]);l.useEffect(()=>{if(!(!j||ve<=0)&&ge===null){rt(ve),Be([]);try{window.localStorage.setItem(Le,String(ve))}catch{}}},[j,ve,ge,Le]),l.useEffect(()=>{if(!(!j||C!=="AUDIT"||ve<=0)&&(Be([]),ge===null||ve>ge)){rt(ve);try{window.localStorage.setItem(Le,String(ve))}catch{}}},[j,C,ve,ge,Le]);const Jt=l.useMemo(()=>{if(!j||C==="AUDIT"||ge===null)return 0;const s=new Set;for(const o of Kt)Number(o)>ge&&s.add(Number(o));if(_==="ALL"&&!N&&w==="ALL")for(const o of I){const d=Number(o.id||0);d>ge&&s.add(d)}return s.size>0?s.size:Se>ge?1:0},[j,C,ge,Kt,I,_,N,w,Se]);l.useEffect(()=>{C==="ALERTS"&&se>0&&ae&&ae()},[C,se,ae]);const fe=l.useCallback(async({silent:s=!1,append:o=!1,offset:d=0}={})=>{if(!t||!j)return;const h=++at.current;o?n(!0):s||ke(!0),X("");try{const b=w!=="ALL"?Number(w):null,{userId:v,actorEmail:O}=We(Ne),m=await _e.getAuditLogs(t,{category:_,q:N,machineId:Number.isFinite(b)&&b>0?b:null,userId:v,actorEmail:O,dateFrom:pe,dateTo:ue,limit:Qt,offset:d});if(h!==at.current)return;const z=Array.isArray(m==null?void 0:m.logs)?m.logs:[],Z=typeof(m==null?void 0:m.total)=="number"?m.total:z.length;o?W(P=>{const K=new Set(P.map(Te=>Number(Te.id))),re=[...P,...z.filter(Te=>!K.has(Number(Te.id)))];return F(re.length<Z),re}):s&&d===0?W(P=>{const K=new Set(z.map(wt=>Number(wt.id))),re=P.filter(wt=>!K.has(Number(wt.id))),Te=[...z,...re];return F(Te.length<Z),Te}):(W(z),F(!!((m==null?void 0:m.has_more)??z.length<Z))),te(Z),m!=null&&m.category_counts&&Ie(m.category_counts);const Pe=Number((m==null?void 0:m.latest_global_id)||0);Pe>0&&$e(P=>Math.max(P,Pe))}catch(b){h===at.current&&X((b==null?void 0:b.message)||"Não foi possível carregar a trilha de auditoria.")}finally{h===at.current&&(o?n(!1):s||ke(!1))}},[t,j,_,N,w,Ne,pe,ue,We]);l.useEffect(()=>{j&&fe({silent:!1,append:!1,offset:0})},[j,fe]),l.useEffect(()=>{if(!j||C!=="AUDIT")return;const s=setInterval(()=>{fe({silent:!0,append:!1,offset:0})},1e4);return()=>clearInterval(s)},[j,C,fe]),l.useEffect(()=>{if(!j||!u||!u.id)return;const s=Number(u.id);if(!s)return;$e(P=>Math.max(P,s));const o=w!=="ALL"?Number(w):null,{userId:d,actorEmail:h}=We(Ne),b=new Date(u.created_at||Date.now()),v=Number.isNaN(b.getTime())?"":`${b.getFullYear()}-${String(b.getMonth()+1).padStart(2,"0")}-${String(b.getDate()).padStart(2,"0")}`,O=(!o||Number(u.machine_id)===o)&&(!d||Number(u.user_id)===d)&&(!h||String(u.user_email||u.actor_email||"").toLowerCase()===h)&&(!pe||v&&v>=pe)&&(!ue||v&&v<=ue);if(!Ue.current.has(s)){if(Ue.current.add(s),Ue.current.size>500){const P=Ue.current.values().next().value;Ue.current.delete(P)}if(C!=="AUDIT"&&Be(P=>P.includes(s)?P:[...P,s]),O){const P=bt(u.action_type).category;Ie(K=>{if(!K)return K;const re={...K,ALL:Number(K.ALL||0)+1};return P==="REMOTE"?(re.REMOTE=Number(K.REMOTE||0)+1,re.TASKS=Number(K.TASKS||0)+1):re[P]!==void 0&&(re[P]=Number(K[P]||0)+1),re})}}if(!O)return;const z=bt(u.action_type);if(!(_==="ALL"||(_==="TASKS"?z.category==="TASKS"||z.category==="REMOTE":z.category===_)))return;const Pe=N.toLowerCase();if(Pe){const P=ft(u,ze),K=typeof u.details_json=="string"?u.details_json:JSON.stringify(u.details_json||{});if(![u.action_type,gt[u.action_type]||"",u.user_name,u.user_email,u.machine_hostname,P,u.ip_address,_t(u.details_json,u.action_type),K].map(Te=>g(String(Te||"")).toLowerCase()).join(" ").includes(Pe))return}W(P=>P.some(K=>Number(K.id)===s)?P:(te(K=>K+1),[u,...P]))},[j,u,C,_,N,w,Ne,pe,ue,We,ze]);const ot=l.useMemo(()=>{const s=Date.now(),o=r.map(h=>{const b=h.health_status==="OFFLINE",v=h.last_seen_at?Math.max(0,Math.floor((s-new Date(h.last_seen_at).getTime())/1e3)):0,O=Math.max(0,Math.floor(Number(h.idle_seconds||0))),m=b?v:O;return m<86400||k.some(Z=>Number(Z.machine_id)===Number(h.id)&&Z.metric_name==="INACTIVITY_24H"&&Z.status!=="RESOLVED")?null:{id:`live-inact-${h.id}`,machine_id:h.id,unit_id:h.unit_id,hostname:h.hostname,unit_name:h.unit_name||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"OPEN",message:b?`Estação sem comunicação há mais de 24h (${Math.floor(m/3600)}h).`:`Estação ligada sem interação há mais de 24h (${Math.floor(m/3600)}h).`,created_at:h.last_seen_at||new Date().toISOString()}}).filter(Boolean),d=(D||[]).map(h=>({id:`net-${h.id}`,machine_id:null,network_device_id:h.device_id,unit_id:h.unit_id,hostname:`${h.device_name||"Ativo de Rede"} (${h.device_ip||"LAN"})`,unit_name:h.unit_name||"",severity:h.severity==="OFFLINE"?"CRITICAL":h.severity||"WARNING",metric_name:h.alert_type||"NETWORK_DEVICE",status:h.status||"OPEN",message:h.message,created_at:h.opened_at||new Date().toISOString(),external_ticket_id:h.external_ticket_id||null,is_network_device:!0}));return[...o,...d,...k]},[r,k,D]),it=l.useMemo(()=>{let s=0,o=0,d=0,h=0;for(const b of ot)b.status==="RESOLVED"?h+=1:(s+=1,b.severity==="CRITICAL"&&(o+=1),b.metric_name==="INACTIVITY_24H"&&(d+=1));return{open:s,critical:o,inactivity:d,resolved:h}},[ot]),Zt=l.useMemo(()=>{const s=A.trim().toLowerCase();return ot.filter(o=>{if(q!=="ALL"&&o.severity!==q||ce==="OPEN"&&o.status==="RESOLVED"||ce==="RESOLVED"&&o.status!=="RESOLVED")return!1;if(Ee!=="ALL"){const d=r.find(b=>Number(b.id)===Number(o.machine_id)),h=o.unit_id||(d==null?void 0:d.unit_id);if(Number(h)!==Number(Ee))return!1}return!(s&&![o.hostname,o.unit_name,o.message,o.metric_name,o.status].map(h=>g(String(h||"")).toLowerCase()).join(" ").includes(s))})},[ot,q,ce,Ee,A,r]),oe=l.useMemo(()=>{const s=V.trim().toLowerCase(),o=w!=="ALL"?Number(w):null;return I.filter(d=>{if(o&&Number(d.machine_id)!==o)return!1;const h=bt(d.action_type);if(_!=="ALL"){if(_==="TASKS"){if(h.category!=="TASKS"&&h.category!=="REMOTE")return!1}else if(h.category!==_)return!1}if(s){const b=ft(d,ze),v=typeof d.details_json=="string"?d.details_json:JSON.stringify(d.details_json||{});if(![d.action_type,gt[d.action_type]||"",d.user_name,d.user_email,d.machine_hostname,b,d.ip_address,_t(d.details_json,d.action_type),v].map(m=>g(String(m||"")).toLowerCase()).join(" ").includes(s))return!1}return!0})},[I,_,V,w,ze]);async function ys(){if(!(!t||!j||yt)){Gt(!0),X("");try{const s=await _e.verifyAuditChain(t);tt((s==null?void 0:s.verification)||null),fe({silent:!0,append:!1,offset:0})}catch(s){tt({valid:!1,broken_reason:(s==null?void 0:s.message)||"Erro ao verificar a cadeia criptográfica de auditoria."})}finally{Gt(!1)}}}async function Ss(){if(!(!t||!j||St)){Ht(!0),X(""),st("");try{const s=w!=="ALL"?Number(w):null,{userId:o,actorEmail:d}=We(Ne),{blob:h,filename:b,sha256:v}=await _e.exportAuditLogsCsv(t,{category:_,q:N,machineId:Number.isFinite(s)&&s>0?s:null,userId:o,actorEmail:d,dateFrom:pe,dateTo:ue}),O=window.URL.createObjectURL(h),m=document.createElement("a");m.href=O,m.download=b,document.body.appendChild(m),m.click(),m.remove(),setTimeout(()=>window.URL.revokeObjectURL(O),4e3),st(v?`CSV forense baixado e auditado · SHA-256: ${v.slice(0,18)}…`:"CSV forense baixado e auditado."),setTimeout(()=>st(""),7e3),fe({silent:!0,append:!1,offset:0})}catch(s){X((s==null?void 0:s.message)||"Falha ao exportar CSV forense.")}finally{Ht(!1)}}}async function Ns(){if(!t||!j||oe.length===0)return;const s=m=>String(m??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");let o=xe;if(!o)try{const m=await _e.verifyAuditChain(t);o=(m==null?void 0:m.verification)||null,o&&tt(o)}catch{}const d=[];if(Q&&d.push(`Estação: ${g(Q.hostname)}`),Ne!=="ALL"){const m=Me.find(z=>z.key===Ne);m&&d.push(`Operador: ${g(m.name)}`)}(pe||ue)&&d.push(`Período: ${pe||"Início"} até ${ue||"Hoje"}`),_!=="ALL"&&d.push(`Categoria: ${_}`),V.trim()&&d.push(`Busca: "${V.trim()}"`);const h=oe.map(m=>{const z=Mt(m.details_json),Z=ft(m,ze),Pe=m.machine_hostname||(z==null?void 0:z.hostname)||"—",P=g(m.user_name||m.actor_name||(z==null?void 0:z.operator_name)||"Sistema / Agente"),K=gt[m.action_type]||m.action_type,re=g(_t(m.details_json,m.action_type));return`<tr>
          <td class="mono">${s(Tt(m.created_at))}</td>
          <td><strong>${s(K)}</strong><div class="sub">${s(m.action_type)}</div></td>
          <td>${s(P)}${m.user_email?`<div class="sub">${s(m.user_email)}</div>`:""}</td>
          <td class="mono">${s(Pe)}${Z?`<div class="sub">LAN ${s(Z)}</div>`:""}</td>
          <td class="mono">${s(Ot(m.ip_address))}</td>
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
        <div><strong>Emitido em:</strong> ${s(new Date().toLocaleString("pt-BR"))} · <strong>Por:</strong> ${s((c==null?void 0:c.name)||(c==null?void 0:c.email)||"Admin N2")}</div>
        <div><strong>Filtros aplicados:</strong> ${s(d.length?d.join(" · "):"Todos os registros")} · <strong>Exibidos:</strong> ${oe.length} de ${Math.max($,oe.length)}</div>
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
      </body></html>`,v=window.open("","_blank","width=1100,height=780");v&&(v.document.open(),v.document.write(b),v.document.close(),setTimeout(()=>{try{v.focus(),v.print()}catch{}},250));const O=w!=="ALL"?Number(w):null;await _e.auditReportPrint(t,{machine_id:Number.isFinite(O)&&O>0?O:null,row_count:oe.length,chain_head_hash:(o==null?void 0:o.chain_head_hash)||null,filters:{category:_,machine_id:O,actor:Ne,date_from:pe||null,date_to:ue||null,q:V.trim()||null}}).catch(()=>{}),fe({silent:!0,append:!1,offset:0})}function vs(s){const o=r.find(d=>Number(d.id)===Number(s.machine_id));o&&(U==null||U(o))}return e.jsxs(ca,{children:[e.jsxs(ha,{children:[e.jsxs("div",{children:[e.jsx("h1",{children:"Monitoramento e auditoria"}),e.jsx("p",{children:"Acompanhamento de incidentes da frota e trilha auditável de ações remotas, acessos e segurança."})]}),e.jsxs("div",{style:{display:"inline-flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[C==="AUDIT"&&j&&e.jsxs(e.Fragment,{children:[e.jsxs(Xe,{type:"button","data-audit-verify-chain-btn":"true",onClick:ys,disabled:yt,title:"Verificar integridade criptográfica HMAC-SHA-256 de toda a trilha de auditoria",children:[e.jsx(Lt,{size:14}),e.jsx("span",{children:yt?"Verificando...":"Verificar integridade"})]}),e.jsxs(Xe,{type:"button","data-audit-print-report-btn":"true",onClick:Ns,disabled:oe.length===0,title:"Gerar Relatório Forense imprimível (PDF) com selo de integridade",children:[e.jsx(Pt,{size:14}),e.jsx("span",{children:"Relatório (PDF)"})]}),e.jsxs(Xe,{type:"button","data-audit-export-csv-btn":"true",onClick:Ss,disabled:$===0||St,title:"Exportar CSV completo do servidor com selo SHA-256 (auditado)",children:[e.jsx(zt,{size:14}),e.jsx("span",{children:St?"Exportando...":`Exportar CSV (${Math.max($,oe.length)})`})]})]}),e.jsxs(Xe,{type:"button",onClick:()=>{ie==null||ie(),j&&(fe(),vt())},children:[e.jsx(Bt,{size:14}),e.jsx("span",{children:"Atualizar"})]})]})]}),e.jsxs(ma,{children:[e.jsxs(pt,{type:"button","data-monitoring-tab":"ALERTS",$active:C==="ALERTS",onClick:()=>ee("ALERTS"),children:[e.jsx("span",{children:"Alertas da frota"}),se>0&&e.jsx("span",{className:"t-badge","data-alerts-unseen-badge":"true",children:se})]}),e.jsxs(pt,{type:"button","data-monitoring-tab":"ENERGY",$active:C==="ENERGY",onClick:()=>ee("ENERGY"),children:[e.jsx(Et,{size:13}),e.jsx("span",{children:"Consumo de Energia"})]}),e.jsxs(pt,{type:"button","data-monitoring-tab":"REPORTS",$active:C==="REPORTS",onClick:()=>ee("REPORTS"),children:[e.jsx(Pt,{size:13}),e.jsx("span",{children:"Relatórios"})]}),j&&e.jsxs(pt,{type:"button","data-monitoring-tab":"AUDIT",$active:C==="AUDIT",onClick:()=>ee("AUDIT"),children:[e.jsx("span",{children:"Trilha de auditoria"}),Jt>0&&e.jsx("span",{className:"t-badge","data-audit-unseen-badge":"true",children:Jt})]})]}),C==="REPORTS"?e.jsx(la,{token:t,units:i}):C==="ENERGY"?e.jsx(Vs,{token:t,units:i,currentUser:c,energySyncNonce:R,onOpenMachineInMap:s=>{const o=r.find(d=>Number(d.id)===Number(s));o&&U&&U(o)},onOpenEnergySettings:je,onOpenPowerSchedules:S}):C==="ALERTS"?e.jsxs(e.Fragment,{children:[e.jsxs(pa,{children:[e.jsxs(ut,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Alertas ativos"]}),e.jsx("span",{className:"k-val",children:it.open})]}),e.jsxs(ut,{$color:"#C81E1E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Críticos abertos"]}),e.jsx("span",{className:"k-val",children:it.critical})]}),e.jsxs(ut,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Inatividade >24h"]}),e.jsx("span",{className:"k-val",children:it.inactivity})]}),e.jsxs(ut,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Resolvidos"]}),e.jsx("span",{className:"k-val",children:it.resolved})]})]}),e.jsxs(ns,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(Dt,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alertas",placeholder:"Buscar estação, unidade, métrica ou mensagem...",value:A,onChange:s=>le(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por severidade",value:q,onChange:s=>f(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas severidades"}),e.jsx("option",{value:"CRITICAL",children:"Crítico"}),e.jsx("option",{value:"WARNING",children:"Atenção"})]}),e.jsxs("select",{"aria-label":"Filtrar por situação",value:ce,onChange:s=>Ae(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas situações"}),e.jsx("option",{value:"OPEN",children:"Abertos"}),e.jsx("option",{value:"RESOLVED",children:"Resolvidos"})]}),e.jsxs("select",{"aria-label":"Filtrar alertas por unidade",value:Ee,onChange:s=>Ce(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),i.map(s=>e.jsx("option",{value:String(s.id),children:g(s.name)},s.id))]})]}),e.jsx(ls,{children:e.jsx(cs,{children:Zt.length===0?e.jsx(Rt,{children:"Nenhum alerta encontrado para os filtros selecionados."}):e.jsxs(hs,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Severidade"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Ocorrência"}),e.jsx("th",{children:"Situação"}),e.jsx("th",{children:"Registro"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:Zt.map(s=>{const o=s.severity==="CRITICAL",d=s.status==="RESOLVED";return e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx(xt,{$bg:o?"rgba(200,30,30,0.10)":"rgba(180,83,9,0.11)",$color:o?"#C81E1E":"#B45309",children:o?"Crítico":"Atenção"})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:g(s.hostname||`PC #${s.machine_id}`)}),e.jsx("div",{className:"sub",children:g(s.unit_name||"—")})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:500},children:g(s.message)}),e.jsxs("div",{className:"sub mono",children:[s.metric_name||"TELEMETRY",s.external_ticket_id?` · Chamado #${s.external_ticket_id}`:""]})]}),e.jsx("td",{children:e.jsx(xt,{$bg:d?"rgba(45,106,79,0.10)":"rgba(180,83,9,0.11)",$color:d?"#2D6A4F":"#B45309",children:d?"Resolvido":s.metric_name==="INACTIVITY_24H"?"Inativo >24h":s.status||"Aberto"})}),e.jsx("td",{className:"mono",children:Tt(s.triggered_at||s.created_at)}),e.jsx("td",{children:s.machine_id?e.jsxs(Oe,{type:"button",onClick:()=>vs(s),title:"Abrir estação afetada no mapa",children:[e.jsx(Ct,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}):"—"})]},s.id||s.incident_key)})})]})})})]}):e.jsxs(e.Fragment,{children:[e.jsxs(ns,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(Dt,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar na trilha de auditoria",placeholder:"Buscar evento, operador, estação, IP (LAN/WAN) ou detalhes...",value:V,onChange:s=>a(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar trilha por computador","data-audit-machine-select":"true",value:w,onChange:s=>{const o=s.target.value;E(o),o==="ALL"&&me(null)},style:{maxWidth:250},children:[e.jsxs("option",{value:"ALL",children:["Todos os computadores (",r.length,")"]}),w!=="ALL"&&!At&&Q&&e.jsxs("option",{value:w,children:[g(Q.hostname),Q.ip_address?` · ${Q.ip_address}`:""]}),bs.map(s=>e.jsx("optgroup",{label:s.unitName,children:s.machines.map(o=>e.jsxs("option",{value:String(o.id),children:[g(o.hostname),o.ip_address?` · ${o.ip_address}`:"",o.sector_name?` (${g(o.sector_name)})`:""]},o.id))},s.unitName))]}),e.jsxs("select",{"aria-label":"Filtrar trilha por operador","data-audit-actor-select":"true",value:Ne,onChange:s=>Wt(s.target.value),style:{maxWidth:230},children:[e.jsxs("option",{value:"ALL",children:["Todos os operadores (",Me.length,")"]}),Me.map(s=>e.jsxs("option",{value:s.key,children:[g(s.name),s.is_deleted?" (conta removida)":""]},s.key))]})]}),e.jsxs(Ea,{children:[e.jsxs("span",{className:"date-grp",children:[e.jsx("label",{htmlFor:"audit-date-from",children:"De:"}),e.jsx("input",{id:"audit-date-from",type:"date","data-audit-date-from":"true",value:pe,onChange:s=>{Je(s.target.value),et("CUSTOM")}})]}),e.jsxs("span",{className:"date-grp",children:[e.jsx("label",{htmlFor:"audit-date-to",children:"Até:"}),e.jsx("input",{id:"audit-date-to",type:"date","data-audit-date-to":"true",value:ue,onChange:s=>{Ze(s.target.value),et("CUSTOM")}})]}),e.jsx(ya,{role:"group","aria-label":"Atalhos de período da auditoria",children:[{key:"ALL",label:"Tudo"},{key:"TODAY",label:"Hoje"},{key:"7D",label:"7d"},{key:"30D",label:"30d"}].map(s=>e.jsx(Sa,{type:"button","data-audit-date-preset":s.key,$active:gs===s.key,onClick:()=>fs(s.key),children:s.label},s.key))}),e.jsx(ua,{role:"tablist","aria-label":"Filtrar categoria de auditoria",children:[{key:"ALL",label:"Todos"},{key:"REMOTE",label:"Acesso remoto"},{key:"TASKS",label:"Tarefas remotas"},{key:"SECURITY",label:"Segurança"},{key:"USERS",label:"Usuários"},{key:"INFRA",label:"Infraestrutura"}].map(s=>{const o=ye?Number(ye[s.key]||0):null;return e.jsxs(xa,{type:"button","data-audit-category":s.key,$active:_===s.key,onClick:()=>H(s.key),children:[e.jsx("span",{children:s.label}),o!==null&&e.jsxs(va,{children:[" (",o,")"]})]},s.key)})})]}),xe&&e.jsxs(ds,{$valid:!!xe.valid,"data-audit-chain-result":String(!!xe.valid),children:[e.jsxs("span",{children:[xe.valid?"✓ Cadeia íntegra: ":"✕ Alerta de integridade: ",xe.broken_reason,xe.legacy_unsealed_count>0?` · ${xe.legacy_unsealed_count} registro(s) legado(s) pré-cadeia`:""]}),e.jsxs("span",{className:"cb-meta",children:[xe.chain_head_hash&&e.jsxs("span",{children:["Selo final: ",String(xe.chain_head_hash).slice(0,16),"…"]}),e.jsx(Oe,{type:"button",onClick:()=>tt(null),title:"Ocultar aviso",children:e.jsx(nt,{size:11})})]})]}),Vt&&e.jsxs(ds,{$valid:!0,"data-audit-export-toast":"true",children:[e.jsxs("span",{children:["✓ ",Vt]}),e.jsx(Oe,{type:"button",onClick:()=>st(""),children:e.jsx(nt,{size:11})})]}),e.jsxs("div",{ref:Nt,style:{display:"flex",flexDirection:"column",gap:10},children:[Yt&&e.jsxs(ja,{"data-audit-host-notice":"true",role:"status",children:[e.jsx("span",{children:Yt}),e.jsx(Oe,{type:"button",onClick:()=>Fe(""),"aria-label":"Fechar aviso",children:e.jsx(nt,{size:11})})]}),Q&&e.jsxs(ga,{"data-audit-machine-banner":"true",children:[e.jsxs("div",{className:"amb-info",children:[e.jsx("span",{className:"amb-ico",children:e.jsx(Lt,{size:15})}),e.jsx("span",{children:"Filtrando auditoria da estação:"}),e.jsx("span",{className:"amb-host",children:g(Q.hostname)}),_s&&e.jsx(xt,{$bg:"rgba(200,30,30,0.10)",$color:"#C81E1E",children:"Revogada"}),Q.ip_address&&e.jsxs(ms,{children:["LAN ",Q.ip_address]}),(Q.unit_name||Q.sector_name)&&e.jsxs("span",{className:"amb-meta",children:["· ",g(Q.unit_name||""),Q.sector_name?` · ${g(Q.sector_name)}`:""]})]}),e.jsxs("div",{className:"amb-actions",children:[At&&U&&e.jsxs(Oe,{type:"button","data-audit-open-in-map":"true",onClick:()=>U(At),title:"Voltar para esta estação no Mapa 3D",children:[e.jsx(Ct,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}),e.jsxs(Oe,{type:"button","data-audit-clear-machine":"true",onClick:()=>{E("ALL"),me(null),Fe("")},title:"Remover filtro de estação e ver todos os computadores",children:[e.jsx(nt,{size:12}),e.jsx("span",{children:"Ver todos os PCs"})]})]})]})]}),y&&e.jsx("div",{style:{padding:"10px 14px",borderRadius:8,background:"#FEF2F2",border:"1px solid #FECACA",color:"#991B1B",fontSize:"0.8rem",fontWeight:600},children:y}),e.jsxs(ls,{children:[e.jsx(cs,{children:we?e.jsx(Rt,{children:"Carregando trilha de auditoria..."}):oe.length===0?e.jsx(Rt,{children:"Nenhum evento de auditoria corresponde ao filtro."}):e.jsxs(hs,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Evento"}),e.jsx("th",{children:"Operador"}),e.jsx("th",{children:"Estação / IP (LAN)"}),e.jsx("th",{title:"IP público da internet (NAT) visto pelo servidor VPS na nuvem",children:"Origem (WAN)"}),e.jsx("th",{children:"Detalhes"})]})}),e.jsx("tbody",{children:oe.map(s=>{const o=bt(s.action_type),d=gt[s.action_type],h=Mt(s.details_json),b=ft(s,ze),v=Ot(s.ip_address),O=wa(v),m=s.machine_hostname||(h==null?void 0:h.hostname)||"—";return e.jsxs("tr",{"data-audit-row-id":s.id,children:[e.jsx("td",{className:"mono",children:Tt(s.created_at)}),e.jsxs("td",{children:[e.jsx(xt,{$bg:o.bg,$color:o.color,children:e.jsx("span",{children:d||s.action_type})}),d&&e.jsx("div",{className:"sub mono",style:{fontSize:"0.66rem"},children:s.action_type})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:g(s.user_name||(h==null?void 0:h.operator_name)||"Sistema / Agente")}),s.user_email&&e.jsx("div",{className:"sub",children:s.user_email})]}),e.jsx("td",{children:(()=>{const z=$t(s,m),Z=m!=="—";return e.jsxs(e.Fragment,{children:[Z?e.jsx(fa,{type:"button",$muted:!z.isActive,"data-audit-open-host":s.machine_id||m,title:z.isActive?`Abrir ${m} no Mapa 3D`:z.isRevoked?`${m} está em Revogados — ver logs`:`${m} não está mais cadastrada — ver histórico`,onClick:()=>Es(s,m),children:e.jsx("span",{children:m})}):e.jsx("div",{className:"mono",style:{fontWeight:600},children:m}),(b||Z)&&e.jsxs(ba,{children:[b&&e.jsxs(ms,{"data-audit-lan-ip":b,title:"IP local (LAN) da estação monitorada",style:{marginTop:0},children:["LAN ",b]}),Z&&e.jsx(_a,{type:"button","data-audit-filter-host":s.machine_id||m,title:`Filtrar trilha somente por ${m}`,onClick:()=>js(s,m),children:"Filtrar"})]})]})})()}),e.jsxs("td",{title:"IP público de saída da internet (NAT) visto pelo servidor VPS na nuvem",children:[e.jsx("div",{className:"mono","data-audit-wan-ip":v,children:v}),O&&e.jsx(Aa,{children:O})]}),e.jsxs("td",{style:{maxWidth:"360px",fontSize:"0.74rem",color:"#5B655F"},children:[e.jsx("div",{children:g(_t(s.details_json,s.action_type))}),j&&(s.action_type==="REMOTE_SESSION_STARTED"||s.action_type==="REMOTE_SESSION_ENDED")&&s.has_recording&&s.recording_session_uuid&&e.jsx("div",{style:{marginTop:6},children:e.jsxs(Oe,{type:"button","data-audit-watch-recording":s.recording_session_uuid,onClick:()=>Xt(s.recording_session_uuid),title:s.recording_media_format==="MP4"?"Assistir vídeo MP4 H.264 criptografado AES-256-GCM":`Assistir gravação criptografada AES-256-GCM (${s.recording_frame_count||0} quadros)`,children:[e.jsx(Ds,{size:11}),e.jsx("span",{children:s.recording_media_format==="MP4"?"Assistir vídeo (MP4)":`Assistir gravação (${s.recording_frame_count||0}q)`})]})}),j&&s.action_type==="REMOTE_SESSION_ENDED"&&s.recording_status==="EXPIRED_PURGED"&&e.jsx("div",{className:"sub",style:{fontSize:"0.66rem",color:"#64748B"},children:"Gravação expurgada (selo SHA-256 preservado)"})]})]},s.id)})})]})}),!we&&(oe.length>0||$>0)&&e.jsxs(Na,{"data-audit-footer":"true",children:[e.jsxs("div",{className:"footer-meta",children:[e.jsxs("span",{children:["Exibindo ",e.jsx("span",{className:"cat-count",children:oe.length})," de"," ",e.jsx("span",{className:"cat-count",children:Math.max($,oe.length)})," ","registro(s)"]}),e.jsx("span",{children:"·"}),e.jsx("span",{children:"Histórico completo consultado no servidor"})]}),G&&e.jsx(Xe,{type:"button","data-audit-load-more":"true",disabled:Re,onClick:()=>fe({silent:!1,append:!0,offset:I.length}),children:e.jsx("span",{children:Re?"Carregando...":`Carregar mais (+${Math.min(Qt,Math.max(1,$-I.length))})`})})]})]})]}),j&&qt&&e.jsx(Cs,{token:t,sessionUuid:qt,onClose:()=>{Xt(null),fe({silent:!0,append:!1,offset:0})}})]})}export{Da as MonitoringAuditView};
