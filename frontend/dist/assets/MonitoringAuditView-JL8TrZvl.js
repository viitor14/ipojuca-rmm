import{r as d,A as _e,j as e,a5 as Pt,n as _t,f as g,Z as Ot,H as bs,I as js,E as Mt,l as Es,m as ys,B as kt,N as Rt,h,a6 as ds,a7 as Tt,a8 as Ss,G as Ns,a2 as Dt,a9 as Ct,Y as zt,P as Nt,aa as vs}from"./index-JmMxNgXT.js";import{R as As}from"./RemoteRecordingPlayerModal-DFuXmBTf.js";const $s=h.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,ws=h.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,ks=h.div`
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
`,Rs=h.div`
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
`,Xt=h.div`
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
`,it=h.button`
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
`,Qt=h.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,fe=h.div`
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
`,nt=h.div`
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
`,Ts=h.div`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 16px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,We=h.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
  display: flex;
  flex-direction: column;
`,lt=h.div`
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
`,vt=h.div`
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Ds=h.div`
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
`,Jt=h.div`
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
`,Zt=h.div`
  overflow-x: auto;
`,es=h.table`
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
`,Ge=h.span`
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
`,Cs=h.div`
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
`,Is={DESKTOP:"Desktop",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",LAPTOP:"Notebook",SERVER:"Servidor",PRINTER:"Impressora",SWITCH:"Switch",ROUTER:"Roteador",ACCESS_POINT:"Wi-Fi AP",UPS:"Nobreak",OTHER:"Rede"},Ls={SENSOR_BATTERY:"Sensor bateria",CALIBRATED:"Calibrado",HARDWARE_MODEL:"Modelo hardware",OFFLINE:"Desligado"},Ps={BALANCED:"Equilibrado",HIGH_PERFORMANCE:"Alto Desempenho",POWER_SAVER:"Economia",ULTIMATE:"Desempenho Máx.",UNKNOWN:"—"};function z(t,o=2){return Number(t||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:o,maximumFractionDigits:o})}function O(t,o=1){return Number(t||0).toLocaleString("pt-BR",{minimumFractionDigits:o,maximumFractionDigits:o})}function ne(t){const o=Number(t||0);return o>=1e3?`${O(o/1e3,2)} kW`:`${O(o,0)} W`}function Os(t){let o=String(t??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(o)&&(o=`'${o}`),`"${o.replace(/"/g,'""')}"`}function Ms(t){return t.asset_type==="MACHINE"?e.jsx(ds,{size:14}):t.device_type==="PRINTER"?e.jsx(Tt,{size:14}):t.device_type==="SWITCH"?e.jsx(Ss,{size:14}):t.device_type==="ROUTER"||t.device_type==="ACCESS_POINT"?e.jsx(Ns,{size:14}):t.device_type==="UPS"?e.jsx(_t,{size:14}):e.jsx(Pt,{size:14})}function zs({token:t,units:o=[],currentUser:r,energySyncNonce:w=0,onOpenMachineInMap:D,onOpenEnergySettings:l,onOpenPowerSchedules:p}){var $e,we,ke,n,E,q,G;const[x,Q]=d.useState("REAL"),[k,te]=d.useState(30),[se,W]=d.useState("ALL"),[be,y]=d.useState("ALL"),[ie,b]=d.useState(""),[C,J]=d.useState("COST"),[v,de]=d.useState(null),[K,f]=d.useState(!0),[ce,ve]=d.useState(""),je=(r==null?void 0:r.role)==="ADMIN_N2",De=d.useCallback(async()=>{if(t){ve("");try{const a=await _e.getEnergyOverview(t,{days:k,unitId:se!=="ALL"?Number(se):null,assetScope:be});de(a)}catch(a){ve(a.message||"Falha ao carregar telemetria de energia.")}finally{f(!1)}}},[t,k,se,be]);d.useEffect(()=>{De()},[De,w]);const I=(v==null?void 0:v.real_consumption)||{},F=(v==null?void 0:v.installed_capacity)||{},A=(v==null?void 0:v.settings)||{},Z=(v==null?void 0:v.by_unit)||[],B=(v==null?void 0:v.time_series)||[],M=d.useMemo(()=>{const a=[...Z];return x==="INSTALLED"?a.sort((N,L)=>L.installed_month_brl-N.installed_month_brl||L.installed_watts-N.installed_watts):a.sort((N,L)=>L.period_cost_brl-N.period_cost_brl||L.live_watts-N.live_watts)},[Z,x]),Ee=d.useMemo(()=>{const a=[...(v==null?void 0:v.top_consumers)||[]],N=ie.trim().toLowerCase(),L=N?a.filter(_=>[_.name,_.subtitle,_.unit_name,_.sector_name,_.cpu_model,_.inferred_chassis].map(U=>String(U||"").toLowerCase()).join(" ").includes(N)):a;return x==="INSTALLED"?L.sort((_,U)=>C==="WATTS"?U.installed_watts-_.installed_watts:U.installed_month_brl-_.installed_month_brl||U.installed_watts-_.installed_watts):L.sort((_,U)=>C==="WATTS"?U.live_watts-_.live_watts||U.period_cost_brl-_.period_cost_brl:U.period_cost_brl-_.period_cost_brl||U.live_watts-_.live_watts)},[v,ie,C,x]),Ce=()=>{if(!v)return;const a=x==="INSTALLED"?["Unidade","Bairro","Regime","PCs","Ativos Rede","Potencia Instalada (W)","kWh/Hora","R$/Hora","kWh/Dia","R$/Dia","kWh/Mes","R$/Mes"]:["Unidade","Bairro","Regime","Online/Total PCs","Potencia Agora (W)",`Consumo ${k}d (kWh)`,`Custo ${k}d (R$)`,"Fora Expediente (kWh)","Fora Expediente (R$)"],N=M.map(S=>{var he,Pe,Oe,Xe;return x==="INSTALLED"?[g(S.unit_name),g(S.neighborhood),S.is_24h?"24h":`${(he=S.schedule)==null?void 0:he.work_start_hour}h-${(Pe=S.schedule)==null?void 0:Pe.work_end_hour}h`,S.total_machines,S.total_network_devices,S.installed_watts,S.installed_hour_kwh,S.installed_hour_brl,S.installed_day_kwh,S.installed_day_brl,S.installed_month_kwh,S.installed_month_brl]:[g(S.unit_name),g(S.neighborhood),S.is_24h?"24h":`${(Oe=S.schedule)==null?void 0:Oe.work_start_hour}h-${(Xe=S.schedule)==null?void 0:Xe.work_end_hour}h`,`${S.online_machines}/${S.total_machines}`,S.live_watts,S.period_kwh,S.period_cost_brl,S.after_hours_kwh,S.after_hours_cost_brl]}),L="\uFEFF"+[a,...N].map(S=>S.map(Os).join(";")).join(`\r
`),_=new Blob([L],{type:"text/csv;charset=utf-8;"}),U=URL.createObjectURL(_),$=document.createElement("a");$.href=U,$.download=`pulso-energia-${x.toLowerCase()}-${k}d.csv`,$.click(),URL.revokeObjectURL(U)},ye=Math.max(.01,...B.map(a=>Number(a.total_kwh||0))),Ae=Math.max(.01,...M.map(a=>x==="INSTALLED"?Number(a.installed_month_brl||0):Number(a.period_cost_brl||0)||Number(a.live_watts||0)));return e.jsxs($s,{"data-energy-view":"true",children:[e.jsxs(ws,{children:[e.jsxs(ks,{role:"tablist","aria-label":"Modo de cálculo de energia",children:[e.jsxs("button",{type:"button","data-energy-mode":"REAL",className:x==="REAL"?"active":"",onClick:()=>Q("REAL"),children:[e.jsx(Pt,{size:14})," Consumo real (ligados)"]}),e.jsxs("button",{type:"button","data-energy-mode":"INSTALLED",className:x==="INSTALLED"?"active":"",onClick:()=>Q("INSTALLED"),children:[e.jsx(_t,{size:14})," Projeção por frota (hora / dia / mês)"]})]}),e.jsxs(Rs,{children:[x==="REAL"&&e.jsx(Xt,{children:[{d:1,label:"24h"},{d:7,label:"7 dias"},{d:30,label:"30 dias"}].map(a=>e.jsx("button",{type:"button",className:k===a.d?"active":"",onClick:()=>te(a.d),children:a.label},a.d))}),e.jsxs("select",{"aria-label":"Filtrar consumo por unidade",value:se,onChange:a=>W(a.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",o.length,")"]}),o.map(a=>e.jsx("option",{value:String(a.id),children:g(a.name)},a.id))]}),e.jsxs("select",{"aria-label":"Filtrar tipo de equipamento","data-energy-scope-select":"true",value:be,onChange:a=>y(a.target.value),children:[e.jsx("option",{value:"ALL",children:"PCs + Ativos de Rede"}),e.jsx("option",{value:"MACHINES",children:"Somente PCs (com agente)"}),e.jsx("option",{value:"NETWORK",children:"Somente Impressoras e Rede"})]}),e.jsxs(it,{type:"button",onClick:Ce,disabled:!v,children:[e.jsx(Ot,{size:13})," CSV"]}),je&&l&&e.jsxs(it,{type:"button",onClick:l,"data-energy-open-settings":"true",children:[e.jsx(bs,{size:13})," Tarifa (",z(A.effective_tariff_brl||1.125,3),"/kWh)"]}),je&&p&&e.jsxs(it,{type:"button",onClick:p,"data-energy-open-shutdown":"true",children:[e.jsx(js,{size:13})," Desligamento auto"]}),e.jsx(it,{type:"button",onClick:De,title:"Atualizar dados de energia",children:e.jsx(Mt,{size:13})})]})]}),ce&&e.jsx(nt,{$tone:"warn",children:e.jsx("span",{children:ce})}),K&&!v?e.jsx(We,{children:e.jsx(vt,{children:e.jsx("span",{style:{fontSize:"0.82rem",color:"#64748B"},children:"Calculando telemetria energética das unidades..."})})}):e.jsxs(e.Fragment,{children:[x==="REAL"?e.jsxs(Qt,{"data-energy-kpis":"REAL",children:[e.jsxs(fe,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Potência agora"]}),e.jsx("span",{className:"k-val",children:ne(I.live_watts)}),e.jsxs("span",{className:"k-sub",children:[I.online_assets_count||0," ativo(s) ligado(s) · PCs ",ne(I.live_machines_watts)," · Rede ",ne(I.live_network_watts)]})]}),e.jsxs(fe,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Consumo real (",k===1?"24h":`${k}d`,")"]}),e.jsxs("span",{className:"k-val",children:[O(I.period_kwh,2)," kWh"]}),e.jsxs("span",{className:"k-sub",children:["Projeção mensal: ~",O(I.projected_month_kwh,1)," kWh/mês"]})]}),e.jsxs(fe,{$dot:"#1F7A54",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo estimado (",k===1?"24h":`${k}d`,")"]}),e.jsx("span",{className:"k-val",children:z(I.period_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[A.city_name||"Ipojuca - PE"," · ",z(A.effective_tariff_brl||1.125,3),"/kWh"]})]}),e.jsxs(fe,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Fora do expediente"]}),e.jsx("span",{className:"k-val",children:z(I.after_hours_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[O(I.after_hours_kwh,2)," kWh (",O(I.after_hours_pct,1),"% do consumo)"]})]}),e.jsxs(fe,{$dot:"#475569",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," CO₂ & Eficiência"]}),e.jsxs("span",{className:"k-val",children:[O(I.co2_kg,2)," kg"]}),e.jsx("span",{className:"k-sub",children:I.high_performance_count>0?`${I.high_performance_count} PC(s) em Alto Desempenho`:"Planos de energia monitorados"})]})]}):e.jsxs(Qt,{"data-energy-kpis":"INSTALLED",children:[e.jsxs(fe,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Potência da frota"]}),e.jsx("span",{className:"k-val",children:ne(F.total_installed_watts)}),e.jsxs("span",{className:"k-sub",children:[F.total_assets||0," equipamento(s) (",F.machines_count||0," PCs · ",F.network_devices_count||0," rede)"]})]}),e.jsxs(fe,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por hora"]}),e.jsx("span",{className:"k-val",children:z(($e=F.per_hour)==null?void 0:$e.cost_brl,3)}),e.jsxs("span",{className:"k-sub",children:[O((we=F.per_hour)==null?void 0:we.kwh,3)," kWh/hora (todos em operação)"]})]}),e.jsxs(fe,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por dia"]}),e.jsx("span",{className:"k-val",children:z((ke=F.per_day)==null?void 0:ke.cost_brl)}),e.jsxs("span",{className:"k-sub",children:[O((n=F.per_day)==null?void 0:n.kwh,2)," kWh/dia (conforme expediente de cada unidade)"]})]}),e.jsxs(fe,{$dot:"#0F766E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por mês"]}),e.jsx("span",{className:"k-val",children:z((E=F.per_month)==null?void 0:E.cost_brl)}),e.jsxs("span",{className:"k-sub",children:[O((q=F.per_month)==null?void 0:q.kwh,1)," kWh/mês · ",A.utility_provider||"Neoenergia PE"]})]}),e.jsxs(fe,{$dot:"#475569",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Pegada mensal estimada"]}),e.jsxs("span",{className:"k-val",children:[O((G=F.per_month)==null?void 0:G.co2_kg,1)," kg"]}),e.jsx("span",{className:"k-sub",children:"CO₂ eq./mês (matriz elétrica Brasil · SIN)"})]})]}),x==="REAL"?I.after_hours_cost_brl>0?e.jsxs(nt,{$tone:"warn",children:[e.jsxs("span",{children:[e.jsx(Es,{size:14,style:{verticalAlign:"middle",marginRight:6}}),e.jsx("strong",{children:"Oportunidade de economia:"})," desligando estações ociosas fora do expediente (",A.work_start_hour,"h–",A.work_end_hour,"h), a rede pode economizar aproximadamente"," ",e.jsxs("strong",{children:[z(I.estimated_monthly_savings_brl),"/mês"]})," (",O(I.after_hours_kwh*(k===30?1:30/k),1)," kWh/mês)."]}),e.jsx("span",{style:{fontSize:"0.71rem",opacity:.9},children:"Unidades 24h e switches/roteadores não entram como desperdício."})]}):e.jsx(nt,{$tone:"ok",children:e.jsxs("span",{children:[e.jsx(ys,{size:14,style:{verticalAlign:"middle",marginRight:6}}),e.jsx("strong",{children:"Medição real ativa (amostragem minuto a minuto):"})," soma kWh apenas enquanto cada equipamento permanece ligado (`ONLINE`). Quer simular o orçamento total mesmo com equipamentos desligados? Alterne para"," ",e.jsx("strong",{children:"Projeção por frota (hora / dia / mês)"})," acima."]})}):e.jsx(nt,{$tone:"ok",children:e.jsxs("span",{children:[e.jsx("strong",{children:"Modo Projeção por Frota Cadastrada:"})," calcula o consumo por ",e.jsx("strong",{children:"hora, dia e mês"})," considerando todos os equipamentos cadastrados em cada unidade — ",e.jsx("strong",{children:"mesmo que estejam desligados agora"})," (PCs/impressoras pelo expediente da unidade; switches, roteadores e APs em regime 24h)."]})}),e.jsxs(Ts,{children:[e.jsxs(We,{children:[e.jsx(lt,{children:e.jsxs("div",{children:[e.jsx("h3",{children:x==="REAL"?`Curva de consumo real (${k===1?"últimas 24h":`últimos ${k} dias`})`:"Custo mensal projetado por unidade (R$/mês)"}),e.jsx("span",{className:"sub",children:x==="REAL"?"Separação automática entre expediente e consumo fora do horário":"Baseado na quantidade e perfil de hardware cadastrado em cada unidade"})]})}),e.jsx(vt,{children:x==="REAL"?B.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B",padding:"18px 0"},children:"Aguardando as primeiras amostras horárias das máquinas online. O acumulador registra o consumo a cada 60 segundos automaticamente."}):e.jsxs(Ds,{children:[e.jsx("div",{className:"bars",children:B.slice(-24).map(a=>{const N=Math.max(4,Math.round(a.total_kwh/ye*100)),L=a.total_kwh>0?a.after_hours_kwh/a.total_kwh*N:0,_=Math.max(0,N-L);return e.jsxs("div",{className:"col",title:`${a.label}: ${O(a.total_kwh,3)} kWh (${z(a.cost_brl)}) · Expediente: ${O(a.work_kwh,3)} kWh · Fora: ${O(a.after_hours_kwh,3)} kWh`,children:[L>.5&&e.jsx("div",{className:"seg-after",style:{height:`${L}%`}}),_>.5&&e.jsx("div",{className:"seg-work",style:{height:`${_}%`}})]},a.key)})}),e.jsx("div",{className:"labels",children:B.slice(-24).map((a,N,L)=>e.jsx("span",{className:"lbl",children:L.length<=12||N%2===0?a.label:""},a.key))}),e.jsxs("div",{className:"legend",children:[e.jsxs("span",{children:[e.jsx("span",{className:"dot",style:{background:"#2D6A4F"}}),"Horário de expediente"]}),e.jsxs("span",{children:[e.jsx("span",{className:"dot",style:{background:"#D97706"}}),"Fora do expediente"]})]})]}):M.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma unidade cadastrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:M.slice(0,8).map(a=>{const N=Math.max(4,Math.round(a.installed_month_brl/Ae*100));return e.jsxs(Jt,{children:[e.jsxs("div",{className:"top",children:[e.jsxs("span",{className:"u-name",children:[g(a.unit_name),a.is_24h?" (24h)":""]}),e.jsxs("span",{className:"u-val",children:[z(a.installed_month_brl),"/mês"]})]}),e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill-work",style:{width:`${N}%`}})}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[a.total_machines," PC(s) · ",a.total_network_devices," rede · ",ne(a.installed_watts)]}),e.jsxs("span",{children:[z(a.installed_hour_brl,3),"/h · ",z(a.installed_day_brl),"/dia"]})]})]},a.unit_id)})})})]}),e.jsxs(We,{children:[e.jsx(lt,{children:e.jsxs("div",{children:[e.jsx("h3",{children:x==="REAL"?"Unidades que mais consomem (real)":"Distribuição por unidade (hora / dia / mês)"}),e.jsxs("span",{className:"sub",children:["Tarifa base: ",z(A.effective_tariff_brl||1.125,3),"/kWh (",A.city_name||"Ipojuca - PE",")"]})]})}),e.jsx(vt,{children:M.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma unidade encontrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:M.slice(0,7).map(a=>{const N=x==="INSTALLED"?a.installed_month_brl:a.period_cost_brl>0?a.period_cost_brl:a.live_watts,L=Math.max(3,Math.round(N/Ae*100)),_=x==="REAL"&&a.period_kwh>0?a.after_hours_kwh/a.period_kwh:0,U=Math.max(0,L*(1-_)),$=Math.max(0,L*_),S=x==="INSTALLED"?a.top_installed_consumer:a.top_consumer;return e.jsxs(Jt,{children:[e.jsxs("div",{className:"top",children:[e.jsxs("span",{className:"u-name",children:[g(a.unit_name),a.is_24h&&e.jsx(Ge,{$bg:"rgba(29,78,216,0.1)",$fg:"#1D4ED8",style:{marginLeft:6},children:"24h"})]}),e.jsx("span",{className:"u-val",children:x==="INSTALLED"?`${O(a.installed_month_kwh,1)} kWh/mês`:a.period_cost_brl>0?`${z(a.period_cost_brl)} (${O(a.period_kwh,2)} kWh)`:`${ne(a.live_watts)} agora`})]}),e.jsxs("div",{className:"track",children:[e.jsx("div",{className:"fill-work",style:{width:`${U}%`}}),$>.5&&e.jsx("div",{className:"fill-after",style:{width:`${$}%`}})]}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[g(a.neighborhood)," ·"," ",x==="INSTALLED"?`${a.total_machines} PC(s) + ${a.total_network_devices} rede`:`${a.online_machines}/${a.total_machines} PCs ligados · ${ne(a.live_watts)}`]}),e.jsx("span",{children:S?`Maior: ${S.name}`:"Sem equipamentos"})]})]},a.unit_id)})})})]})]}),e.jsxs(We,{"data-energy-units-table":"true",children:[e.jsx(lt,{children:e.jsxs("div",{children:[e.jsx("h3",{children:"Detalhamento energético por unidade"}),e.jsx("span",{className:"sub",children:x==="INSTALLED"?"Projeção de custo por hora, dia e mês com todos os equipamentos cadastrados na unidade":`Medição real acumulada nos últimos ${k===1?"24h":`${k} dias`} + potência atual ligada`})]})}),e.jsx(Zt,{children:e.jsxs(es,{children:[e.jsx("thead",{children:x==="INSTALLED"?e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade / Bairro"}),e.jsx("th",{children:"Frota cadastrada"}),e.jsx("th",{children:"Regime"}),e.jsx("th",{className:"num",children:"Potência instalada"}),e.jsx("th",{className:"num",children:"Por hora"}),e.jsx("th",{className:"num",children:"Por dia"}),e.jsx("th",{className:"num",children:"Por mês"}),e.jsx("th",{children:"Maior consumidor"})]}):e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade / Bairro"}),e.jsx("th",{children:"Ligados agora"}),e.jsx("th",{className:"num",children:"Potência agora"}),e.jsxs("th",{className:"num",children:["Consumo (",k===1?"24h":`${k}d`,")"]}),e.jsxs("th",{className:"num",children:["Custo (",k===1?"24h":`${k}d`,")"]}),e.jsx("th",{className:"num",children:"Fora expediente"}),e.jsx("th",{children:"Maior consumidor"})]})}),e.jsx("tbody",{children:M.map(a=>{var L,_,U;const N=x==="INSTALLED"?a.top_installed_consumer:a.top_consumer;return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:g(a.unit_name)}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:g(a.neighborhood)})]}),x==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsxs("td",{children:[e.jsx("strong",{children:a.total_machines})," PC(s) · ",e.jsx("strong",{children:a.total_network_devices})," rede"]}),e.jsx("td",{children:e.jsx(Ge,{$bg:a.is_24h?"rgba(29,78,216,0.1)":"rgba(45,106,79,0.1)",$fg:a.is_24h?"#1D4ED8":"#166534",children:a.is_24h?"24h · 30d/mês":`${(L=a.schedule)==null?void 0:L.work_start_hour}h–${(_=a.schedule)==null?void 0:_.work_end_hour}h (${(U=a.schedule)==null?void 0:U.days_per_month}d/mês)`})}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:ne(a.installed_watts)})}),e.jsxs("td",{className:"num",children:[e.jsx("div",{children:z(a.installed_hour_brl,3)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[O(a.installed_hour_kwh,3)," kWh"]})]}),e.jsxs("td",{className:"num",children:[e.jsx("div",{children:z(a.installed_day_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[O(a.installed_day_kwh,2)," kWh"]})]}),e.jsxs("td",{className:"num",children:[e.jsx("strong",{style:{color:"#166534"},children:z(a.installed_month_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[O(a.installed_month_kwh,1)," kWh"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("td",{children:[e.jsx("strong",{children:a.online_machines}),"/",a.total_machines," PCs ·"," ",e.jsx("strong",{children:a.online_network_devices}),"/",a.total_network_devices," rede"]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:ne(a.live_watts)})}),e.jsxs("td",{className:"num",children:[O(a.period_kwh,2)," kWh"]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:z(a.period_cost_brl)})}),e.jsxs("td",{className:"num",children:[e.jsx("span",{style:{color:a.after_hours_cost_brl>0?"#B45309":"#64748B",fontWeight:600},children:z(a.after_hours_cost_brl)}),a.after_hours_pct>0&&e.jsxs("div",{style:{fontSize:"0.67rem",color:"#B45309"},children:[O(a.after_hours_pct,1),"%"]})]})]}),e.jsx("td",{children:N?e.jsxs("span",{style:{fontSize:"0.74rem",fontWeight:600},children:[N.name," ",e.jsxs("span",{style:{fontFamily:"monospace",color:"#64748B",fontWeight:500},children:["(",ne(x==="INSTALLED"?N.installed_watts:N.live_watts),")"]})]}):e.jsx("span",{style:{color:"#94A3B8"},children:"—"})})]},a.unit_id)})})]})})]}),e.jsxs(We,{"data-energy-consumers-table":"true",children:[e.jsxs(lt,{children:[e.jsxs("div",{children:[e.jsxs("h3",{children:["Equipamentos que mais consomem energia (",Ee.length,")"]}),e.jsx("span",{className:"sub",children:"Identifique quais computadores, impressoras ou switches mais puxam potência e pesam na fatura"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[e.jsxs(Cs,{children:[e.jsx("span",{className:"ico",children:e.jsx(kt,{size:13})}),e.jsx("input",{type:"text",placeholder:"Buscar máquina, CPU, unidade ou ativo...",value:ie,onChange:a=>b(a.target.value)})]}),e.jsxs(Xt,{children:[e.jsx("button",{type:"button",className:C==="COST"?"active":"",onClick:()=>J("COST"),children:"Maior custo"}),e.jsx("button",{type:"button",className:C==="WATTS"?"active":"",onClick:()=>J("WATTS"),children:"Maior potência (W)"})]})]})]}),e.jsx(Zt,{children:Ee.length===0?e.jsx("div",{style:{padding:28,textAlign:"center",fontSize:"0.8rem",color:"#64748B"},children:"Nenhum equipamento encontrado para os filtros aplicados."}):e.jsxs(es,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Equipamento / Hardware"}),e.jsx("th",{children:"Unidade & Setor"}),e.jsx("th",{children:"Perfil & Origem"}),e.jsx("th",{className:"num",children:x==="INSTALLED"?"Potência típica":"Potência agora"}),x==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsx("th",{className:"num",children:"Por hora"}),e.jsx("th",{className:"num",children:"Por dia"}),e.jsx("th",{className:"num",children:"Por mês"})]}):e.jsxs(e.Fragment,{children:[e.jsxs("th",{className:"num",children:["Consumo (",k===1?"24h":`${k}d`,")"]}),e.jsxs("th",{className:"num",children:["Custo (",k===1?"24h":`${k}d`,")"]}),e.jsx("th",{className:"num",children:"Fora expediente"})]})]})}),e.jsx("tbody",{children:Ee.slice(0,40).map(a=>{const N=a.asset_type==="MACHINE"&&D,L=a.power_plan==="HIGH_PERFORMANCE"||a.power_plan==="ULTIMATE";return e.jsxs("tr",{className:N?"clickable":"",onClick:()=>{N&&D(a.asset_id)},children:[e.jsx("td",{children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:9},children:[e.jsx("span",{style:{width:28,height:28,borderRadius:7,background:a.is_online?"rgba(45,106,79,0.1)":"rgba(100,116,139,0.1)",color:a.is_online?"#2D6A4F":"#64748B",display:"inline-flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:Ms(a)}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontWeight:700,display:"flex",alignItems:"center",gap:6},children:[e.jsx("span",{children:a.name}),e.jsx(Ge,{$bg:a.is_online?"rgba(31,122,84,0.11)":"rgba(100,116,139,0.12)",$fg:a.is_online?"#166534":"#475569",children:a.is_online?"Ligado":"Desligado"})]}),e.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[a.subtitle||"—",a.cpu_tdp_watts?` · TDP ${a.cpu_tdp_watts}W`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:g(a.unit_name)}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B",display:"flex",alignItems:"center",gap:3},children:a.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(Rt,{size:10})," ",g(a.sector_name)]}):"—"})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",gap:5,flexWrap:"wrap"},children:[e.jsx(Ge,{$bg:"rgba(30,36,32,0.06)",$fg:"#334155",children:Is[a.inferred_chassis]||a.inferred_chassis}),L&&e.jsx(Ge,{$bg:"rgba(217,119,6,0.14)",$fg:"#92400E",title:"Plano Windows em Alto Desempenho consome mais em ociosidade",children:Ps[a.power_plan]})]}),e.jsx("div",{style:{fontSize:"0.68rem",color:"#64748B",marginTop:2},children:Ls[a.estimation_source]||a.estimation_source})]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:ne(x==="INSTALLED"?a.installed_watts:a.live_watts)})}),x==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsx("td",{className:"num",children:z(a.installed_hour_brl,3)}),e.jsx("td",{className:"num",children:z(a.installed_day_brl)}),e.jsxs("td",{className:"num",children:[e.jsx("strong",{style:{color:"#166534"},children:z(a.installed_month_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[O(a.installed_month_kwh,1)," kWh"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("td",{className:"num",children:[e.jsxs("div",{children:[O(a.period_kwh,2)," kWh"]}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[O(a.online_hours,1),"h ligado"]})]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:z(a.period_cost_brl)})}),e.jsx("td",{className:"num",children:e.jsx("span",{style:{color:a.after_hours_cost_brl>0?"#B45309":"#64748B",fontWeight:600},children:z(a.after_hours_cost_brl)})})]})]},`${a.asset_type}-${a.asset_id}`)})})]})})]})]})]})}const Fs=h.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Bs=h.section`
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
`,Us=h.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,Ws=h.div`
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
`,Gs=h.div`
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
`,Hs=h.button`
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
`,ts=h.button`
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
`,Vs=h.div`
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
`,Ys=h.button`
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
`,Ks=h.div`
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
`,qs=h.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,dt=h.div`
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
`,He=h.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
`,ct=h.div`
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
`,Ve=h.div`
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,ss=h.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
  gap: 10px;
`,Te=h.div`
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
`,Xs=h.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`,Ye=h.div`
  width: 100%;
  overflow-x: auto;
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: 8px;
`,Ke=h.table`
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
`,Qs=h.span`
  display: inline-block;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 700;
  margin: 0 4px 3px 0;
  background: ${({$tone:t})=>t==="crit"?"rgba(200, 30, 30, 0.11)":"rgba(217, 119, 6, 0.13)"};
  color: ${({$tone:t})=>t==="crit"?"#991B1B":"#92400E"};
`,Js=h.div`
  padding: 9px 13px;
  border-radius: 7px;
  font-size: 0.77rem;
  font-weight: 600;
  background: ${({$err:t})=>t?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.10)"};
  color: ${({$err:t})=>t?"#991B1B":"#166534"};
  border: 1px solid ${({$err:t})=>t?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,Zs=[{key:"SLA",label:"1. SLA & Disponibilidade"},{key:"ENERGY",label:"2. Consumo de Energia"},{key:"PRINTING",label:"3. Auditoria de Impressões (LGPD)"},{key:"INVENTORY",label:"4. Inventário Crítico & Produtividade TI"}];function V(t,o=2){return Number(t||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:o,maximumFractionDigits:o})}function le(t,o=1){return Number(t||0).toLocaleString("pt-BR",{minimumFractionDigits:o,maximumFractionDigits:o})}function ft(t){if(!t)return"—";const o=new Date(t);return Number.isNaN(o.getTime())?String(t):o.toLocaleDateString("pt-BR",{timeZone:"America/Recife"})}function cs(t){if(!t)return"—";const o=new Date(t);return Number.isNaN(o.getTime())?String(t):o.toLocaleString("pt-BR",{timeZone:"America/Recife"})}function T(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const ea={PRINTER:"Impressora",SWITCH:"Switch",ROUTER:"Roteador",ACCESS_POINT:"Access Point",UPS:"Nobreak",OTHER:"Rede"};function hs(t){return t.asset_type==="MACHINE"?zt(t.inferred_chassis||t.chassis_type||"DESKTOP"):ea[String(t.device_type||"").toUpperCase()]||"Rede"}function ta(t,o){var J,v,de,K;const r=new Set(o),w=t.sla||{},D=t.energy||{},l=t.printing||{},p=t.inventory_support||{},x=p.chassis_breakdown||{},k=(t.by_unit_consolidated||[]).map(f=>`<tr>
        <td><strong>${T(g(f.unit_name))}</strong></td>
        <td>${T(g(f.neighborhood))}</td>
        <td class="num">${f.online_machines}/${f.total_machines}</td>
        <td class="num">${f.desktops_count||0}D · ${f.laptops_count||0}NB${f.other_chassis_count?` · ${f.other_chassis_count}O`:""}</td>
        <td class="num">${f.online_network_devices}/${f.total_network_devices}</td>
        <td class="num">${le(f.availability_pct,1)}%</td>
        <td class="num">${T(V(f.energy_real_brl))}</td>
        <td class="num">${T(V(f.energy_installed_month_brl))}</td>
        <td class="num">${Number(f.printed_pages||0).toLocaleString("pt-BR")}</td>
        <td class="num">${f.open_alerts}</td>
      </tr>`).join(""),te=r.has("SLA")?`<section class="block">
        <h2>1. SLA, Disponibilidade e Consolidado por Unidade</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Disponibilidade Geral</span><strong>${le(w.overall_availability_pct,1)}%</strong></div>
          <div class="kpi"><span>Frota (Desktop × Notebook)</span><strong>${x.desktops||0} Desk · ${x.laptops||0} Note</strong></div>
          <div class="kpi"><span>Ativos de Rede Online</span><strong>${w.online_network_devices||0} / ${w.total_network_devices||0}</strong></div>
          <div class="kpi"><span>Alertas Abertos / Inativos &gt;24h</span><strong>${w.open_alerts||0} / ${w.inactive_24h_count||0}</strong></div>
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
      </section>`:"",se=(D.top_consumers||[]).slice(0,12).map(f=>`<tr>
        <td><strong>${T(g(f.name))}</strong></td>
        <td>${T(g(f.unit_name))}</td>
        <td>${T(hs(f))}</td>
        <td class="num">${Math.round(Number(f.live_watts||0))} W</td>
        <td class="num">${le(f.period_kwh,2)} kWh</td>
        <td class="num">${T(V(f.period_cost_brl))}</td>
      </tr>`).join(""),W=r.has("ENERGY")?`<section class="block">
        <h2>2. Consumo de Energia Elétrica (${T(D.city_name||"Ipojuca - PE")} · ${T(D.utility_provider||"Neoenergia Pernambuco")})</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Consumo Real (Ligados)</span><strong>${le(D.real_kwh,2)} kWh (${T(V(D.real_cost_brl))})</strong></div>
          <div class="kpi"><span>Fora do Expediente</span><strong>${T(V(D.after_hours_cost_brl))}</strong></div>
          <div class="kpi"><span>Frota Instalada (Dia / Mês)</span><strong>${T(V(D.installed_day_brl))} / ${T(V(D.installed_month_brl))}</strong></div>
          <div class="kpi"><span>Tarifa Efetiva / CO₂</span><strong>${T(V(D.effective_tariff_brl,3))}/kWh · ${le(D.co2_kg,2)} kg</strong></div>
        </div>
        <table>
          <thead><tr><th>Equipamento</th><th>Unidade</th><th>Tipo</th><th class="num">Potência</th><th class="num">kWh Período</th><th class="num">Custo Real</th></tr></thead>
          <tbody>${se||'<tr><td colspan="6">Sem registros energéticos no período.</td></tr>'}</tbody>
        </table>
      </section>`:"",be=(l.by_printer||[]).slice(0,15).map(f=>`<tr>
        <td><strong>${T(g(f.name))}</strong></td>
        <td>${T(g(f.unit_name))}</td>
        <td>${T(f.address)}</td>
        <td class="num">${f.min_toner_pct!==null&&f.min_toner_pct!==void 0?`${f.min_toner_pct}%`:"—"}</td>
        <td class="num">${f.jobs_count}</td>
        <td class="num"><strong>${Number(f.pages_total||0).toLocaleString("pt-BR")}</strong></td>
      </tr>`).join(""),y=(l.by_user||[]).slice(0,15).map(f=>`<tr>
        <td><strong>${T(f.user_name)}</strong></td>
        <td>${T((f.machines||[]).join(", ")||"—")}</td>
        <td class="num">${f.jobs_count}</td>
        <td class="num"><strong>${Number(f.pages_total||0).toLocaleString("pt-BR")}</strong></td>
      </tr>`).join(""),ie=r.has("PRINTING")?`<section class="block">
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
          <tbody>${be||'<tr><td colspan="6">Sem impressões auditadas no período.</td></tr>'}</tbody>
        </table>
        <h3>Por Usuário</h3>
        <table>
          <thead><tr><th>Usuário</th><th>Estações</th><th class="num">Trabalhos</th><th class="num">Páginas</th></tr></thead>
          <tbody>${y||'<tr><td colspan="4">Sem impressões por usuário no período.</td></tr>'}</tbody>
        </table>
      </section>`:"",b=(p.critical_machines||[]).slice(0,20).map(f=>`<tr>
        <td><strong>${T(f.hostname)}</strong></td>
        <td>${T(f.chassis_label||zt(f.chassis_type))}</td>
        <td>${T(g(f.unit_name))}</td>
        <td class="num">${f.ram_gb} GB</td>
        <td class="num">${f.disk_usage_pct}%</td>
        <td>${T((f.hardware_flags||[]).join(" · "))}</td>
      </tr>`).join(""),C=r.has("INVENTORY")?`<section class="block">
        <h2>4. Inventário Crítico &amp; Produtividade da Equipe de TI</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Composição da Frota</span><strong>${x.desktops||0} Desktops · ${x.laptops||0} Notebooks</strong></div>
          <div class="kpi"><span>Acessos Remotos / Tarefas / Chat</span><strong>${p.remote_sessions_count||0} / ${p.remote_tasks_count||0} / ${p.chat_messages_count||0}</strong></div>
          <div class="kpi"><span>Desligamentos Auto / Adiamentos</span><strong>${p.auto_shutdowns_count||0} / ${p.user_defers_count||0}</strong></div>
          <div class="kpi"><span>Estações com Alerta Hardware</span><strong>${p.critical_hardware_count||0}</strong></div>
        </div>
        <table>
          <thead><tr><th>Estação</th><th>Tipo</th><th>Unidade</th><th class="num">RAM</th><th class="num">Disco</th><th>Pontos de Atenção</th></tr></thead>
          <tbody>${b||'<tr><td colspan="6">Nenhuma estação com hardware crítico detectado.</td></tr>'}</tbody>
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
      <div class="sub">Prefeitura do Ipojuca · Secretaria Municipal de Saúde · Escopo: <strong>${T(g((J=t.filters)==null?void 0:J.scope_label))}</strong></div>
    </div>
    <div class="meta">
      <div><strong>Período:</strong> ${T((v=t.period)==null?void 0:v.label)} (${T(ft((de=t.period)==null?void 0:de.start_iso))} a ${T(ft((K=t.period)==null?void 0:K.end_iso))})</div>
      <div><strong>Emitido em:</strong> ${T(cs(t.generated_at))}</div>
      <div><strong>Responsável:</strong> ${T(t.generated_by)}</div>
    </div>
  </header>
  ${te}
  ${W}
  ${ie}
  ${C}
  <footer>
    <span>Documento institucional gerado pelo Pulso RMM · Conformidade LGPD (sem coleta de conteúdo/títulos de documentos).</span>
    <span>Prefeitura do Ipojuca - PE</span>
  </footer>
</body>
</html>`}function sa({token:t,units:o=[]}){var Ce,ye,Ae,$e,we,ke;const[r,w]=d.useState("30D"),[D,l]=d.useState(""),[p,x]=d.useState(""),[Q,k]=d.useState("ALL"),[te,se]=d.useState("ALL"),[W,be]=d.useState(["SLA","ENERGY","PRINTING","INVENTORY"]),[y,ie]=d.useState(null),[b,C]=d.useState(!0),[J,v]=d.useState(!1),[de,K]=d.useState(null),f=d.useMemo(()=>{const n=new Set;for(const E of o)E.neighborhood&&n.add(g(E.neighborhood));return[...n].sort((E,q)=>E.localeCompare(q,"pt-BR"))},[o]),ce=d.useMemo(()=>Q==="ALL"?o:o.filter(n=>g(n.neighborhood||"").toLowerCase()===Q.toLowerCase()),[o,Q]),ve=d.useCallback(async()=>{if(t){C(!0),K(null);try{const n=await _e.getExecutiveReport(t,{preset:r,startDate:r==="CUSTOM"?D:null,endDate:r==="CUSTOM"?p:null,unitId:te,neighborhood:Q});ie(n)}catch(n){K({err:!0,text:n.message||"Falha ao consolidar relatório executivo."})}finally{C(!1)}}},[t,r,D,p,te,Q]);d.useEffect(()=>{r==="CUSTOM"&&(!D||!p)||ve()},[ve,r,D,p]);function je(n){be(E=>E.includes(n)?E.length===1?E:E.filter(q=>q!==n):[...E,n])}async function De(){if(!(!t||J)){v(!0),K(null);try{const{blob:n,filename:E}=await _e.downloadExecutiveReportXlsx(t,{preset:r,startDate:r==="CUSTOM"?D:null,endDate:r==="CUSTOM"?p:null,unitId:te,neighborhood:Q,sections:W}),q=window.URL.createObjectURL(n),G=document.createElement("a");G.href=q,G.download=E,document.body.appendChild(G),G.click(),G.remove(),setTimeout(()=>window.URL.revokeObjectURL(q),5e3),K({err:!1,text:`Planilha Excel (${E}) gerada e registrada na trilha de auditoria.`})}catch(n){K({err:!0,text:n.message||"Falha ao exportar Excel (.xlsx)."})}finally{v(!1)}}}async function I(){var q,G;if(!y)return;K(null);try{await _e.auditExecutiveReportExport(t,{format:"PDF",preset:((q=y.period)==null?void 0:q.preset)||r,scope:((G=y.filters)==null?void 0:G.scope_label)||"Rede completa",sections:W})}catch{}const n=ta(y,W),E=window.open("","_blank","width=960,height=760");if(!E){K({err:!0,text:"Permita pop-ups no navegador para abrir a visualização de impressão PDF A4."});return}E.document.open(),E.document.write(n),E.document.close(),E.focus(),setTimeout(()=>{try{E.print()}catch{}},350),K({err:!1,text:"Relatório A4 institucional pronto para salvar em PDF (registrado em auditoria)."})}const F=(y==null?void 0:y.sla)||{},A=(y==null?void 0:y.energy)||{},Z=(y==null?void 0:y.printing)||{},B=(y==null?void 0:y.inventory_support)||{},M=B.chassis_breakdown||{},Ee=(y==null?void 0:y.by_unit_consolidated)||[];return e.jsxs(Fs,{"data-executive-reports":"true",children:[e.jsxs(Bs,{children:[e.jsxs(Us,{children:[e.jsxs(Ws,{children:[e.jsxs("label",{children:["Período",e.jsxs("select",{"data-report-filter":"preset",value:r,onChange:n=>w(n.target.value),children:[e.jsx("option",{value:"TODAY",children:"Últimas 24 horas"}),e.jsx("option",{value:"7D",children:"Últimos 7 dias"}),e.jsx("option",{value:"30D",children:"Últimos 30 dias"}),e.jsx("option",{value:"CURRENT_MONTH",children:"Mês atual"}),e.jsx("option",{value:"PREVIOUS_MONTH",children:"Mês anterior"}),e.jsx("option",{value:"CUSTOM",children:"Personalizado"})]})]}),r==="CUSTOM"&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Data inicial",e.jsx("input",{type:"date",value:D,onChange:n=>l(n.target.value)})]}),e.jsxs("label",{children:["Data final",e.jsx("input",{type:"date",value:p,onChange:n=>x(n.target.value)})]})]}),e.jsxs("label",{children:["Bairro / Distrito",e.jsxs("select",{"data-report-filter":"neighborhood",value:Q,onChange:n=>{k(n.target.value),se("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todos os bairros"}),f.map(n=>e.jsx("option",{value:n,children:n},n))]})]}),e.jsxs("label",{children:["Unidade de saúde",e.jsxs("select",{"data-report-filter":"unit",value:te,onChange:n=>se(n.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",ce.length,")"]}),ce.map(n=>e.jsx("option",{value:n.id,children:g(n.name)},n.id))]})]})]}),e.jsxs(Gs,{children:[e.jsx(ts,{type:"button",onClick:ve,disabled:b,title:"Recarregar relatório",children:e.jsx(Mt,{size:14})}),e.jsxs(ts,{type:"button","data-report-export":"PDF",disabled:!y||b,onClick:I,children:[e.jsx(Tt,{size:14}),e.jsx("span",{children:"Exportar PDF (A4)"})]}),e.jsxs(Hs,{type:"button","data-report-export":"XLSX",disabled:!y||b||J,onClick:De,children:[e.jsx(Ot,{size:14}),e.jsx("span",{children:J?"Gerando Excel...":"Exportar Excel (.xlsx)"})]})]})]}),e.jsxs(Vs,{children:[e.jsx("span",{className:"sec-title",children:"Seções incluídas no relatório:"}),Zs.map(n=>{const E=W.includes(n.key);return e.jsxs(Ys,{type:"button","data-report-section":n.key,$active:E,onClick:()=>je(n.key),children:[e.jsx("span",{children:E?"✓":"+"}),e.jsx("span",{children:n.label})]},n.key)})]})]}),de&&e.jsx(Js,{$err:de.err,children:de.text}),b&&!y?e.jsx(He,{children:e.jsx(Ve,{children:e.jsx("span",{style:{fontSize:"0.82rem",color:"#64748B"},children:"Consolidando indicadores executivos da Secretaria de Saúde..."})})}):y?e.jsxs(e.Fragment,{children:[e.jsxs(Ks,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:["Relatório Executivo — ",g((Ce=y.filters)==null?void 0:Ce.scope_label)]}),e.jsxs("p",{children:["Período: ",e.jsx("strong",{children:(ye=y.period)==null?void 0:ye.label})," (",ft((Ae=y.period)==null?void 0:Ae.start_iso)," a"," ",ft(($e=y.period)==null?void 0:$e.end_iso),") · ",((we=y.filters)==null?void 0:we.units_count)||0," unidade(s) consolidada(s)"]})]}),e.jsxs("div",{className:"meta-right",children:[e.jsxs("span",{children:["Emitido por ",e.jsx("strong",{children:g(y.generated_by)})]}),e.jsx("span",{children:cs(y.generated_at)})]})]}),e.jsxs(qs,{children:[e.jsxs(dt,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Disponibilidade Geral"]}),e.jsxs("span",{className:"k-val",children:[le(F.overall_availability_pct,1),"%"]}),e.jsxs("span",{className:"k-sub",children:[M.desktops||0," Desk · ",M.laptops||0," Note · ",F.online_network_devices||0,"/",F.total_network_devices||0," Rede"]})]}),e.jsxs(dt,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Energia Real / Frota Mês"]}),e.jsx("span",{className:"k-val",children:V(A.real_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[le(A.real_kwh,1)," kWh · Frota: ",V(A.installed_month_brl),"/mês"]})]}),e.jsxs(dt,{$dot:"#7C3AED",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Páginas Impressas (LGPD)"]}),e.jsx("span",{className:"k-val",children:Number(Z.total_pages||0).toLocaleString("pt-BR")}),e.jsxs("span",{className:"k-sub",children:[Z.total_jobs||0," trabalho(s) · ",Z.unique_users||0," usuário(s)"]})]}),e.jsxs(dt,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Produtividade TI & Críticos"]}),e.jsx("span",{className:"k-val",children:(B.remote_sessions_count||0)+(B.remote_tasks_count||0)+(B.chat_messages_count||0)}),e.jsxs("span",{className:"k-sub",children:[B.critical_hardware_count||0," estação(ões) com alerta de hardware"]})]})]}),W.includes("SLA")&&e.jsxs(He,{"data-report-preview":"SLA",children:[e.jsxs(ct,{children:[e.jsxs("h3",{children:[e.jsx(Pt,{size:15})," 1. SLA, Disponibilidade e Consolidado por Unidade"]}),e.jsxs("span",{className:"tag",children:[F.open_alerts||0," alerta(s) aberto(s) · ",F.inactive_24h_count||0," inativo(s) >24h"]})]}),e.jsx(Ve,{children:e.jsx(Ye,{children:e.jsxs(Ke,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade de saúde"}),e.jsx("th",{children:"Bairro"}),e.jsx("th",{className:"num",children:"PCs Online"}),e.jsx("th",{className:"num",children:"Desk / Note"}),e.jsx("th",{className:"num",children:"Rede Online"}),e.jsx("th",{className:"num",children:"Disp."}),e.jsx("th",{className:"num",children:"Energia Real"}),e.jsx("th",{className:"num",children:"Frota / Mês"}),e.jsx("th",{className:"num",children:"Páginas"}),e.jsx("th",{className:"num",children:"Alertas"})]})}),e.jsx("tbody",{children:Ee.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:10,style:{textAlign:"center",color:"#64748B",padding:18},children:"Nenhuma unidade encontrada para o filtro selecionado."})}):Ee.map(n=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:g(n.unit_name)}),e.jsx("td",{style:{color:"#64748B"},children:g(n.neighborhood)}),e.jsxs("td",{className:"num",children:[n.online_machines,"/",n.total_machines]}),e.jsxs("td",{className:"num",children:[n.desktops_count||0,"D · ",n.laptops_count||0,"NB",n.other_chassis_count?` · ${n.other_chassis_count}O`:""]}),e.jsxs("td",{className:"num",children:[n.online_network_devices,"/",n.total_network_devices]}),e.jsxs("td",{className:"num",style:{fontWeight:700,color:n.availability_pct>=90?"#166534":"#B45309"},children:[le(n.availability_pct,1),"%"]}),e.jsx("td",{className:"num",children:V(n.energy_real_brl)}),e.jsx("td",{className:"num",children:V(n.energy_installed_month_brl)}),e.jsx("td",{className:"num",children:Number(n.printed_pages||0).toLocaleString("pt-BR")}),e.jsx("td",{className:"num",children:n.open_alerts})]},n.unit_id))})]})})})]}),W.includes("ENERGY")&&e.jsxs(He,{"data-report-preview":"ENERGY",children:[e.jsxs(ct,{children:[e.jsxs("h3",{children:[e.jsx(_t,{size:15})," 2. Consumo de Energia Elétrica (Real + Projeção da Frota Instalada)"]}),e.jsxs("span",{className:"tag",children:[g(A.city_name)," · ",V(A.effective_tariff_brl,3),"/kWh"]})]}),e.jsxs(Ve,{children:[e.jsxs(ss,{children:[e.jsxs(Te,{children:[e.jsx("span",{className:"ms-lbl",children:"Potência Instantânea"}),e.jsxs("strong",{className:"ms-val",children:[Math.round(Number(A.live_watts||0))," W"]}),e.jsx("span",{className:"ms-hint",children:"Equipamentos online agora"})]}),e.jsxs(Te,{children:[e.jsxs("span",{className:"ms-lbl",children:["Consumo Real (",(ke=y.period)==null?void 0:ke.label,")"]}),e.jsx("strong",{className:"ms-val",children:V(A.real_cost_brl)}),e.jsxs("span",{className:"ms-hint",children:[le(A.real_kwh,2)," kWh · ",le(A.co2_kg,2)," kg CO₂"]})]}),e.jsxs(Te,{children:[e.jsx("span",{className:"ms-lbl",children:"Gasto Fora do Expediente"}),e.jsx("strong",{className:"ms-val",children:V(A.after_hours_cost_brl)}),e.jsxs("span",{className:"ms-hint",children:["Economia potencial: ",V(A.estimated_monthly_savings_brl),"/mês"]})]}),e.jsxs(Te,{children:[e.jsx("span",{className:"ms-lbl",children:"Frota Instalada (Hora / Dia / Mês)"}),e.jsxs("strong",{className:"ms-val",children:[V(A.installed_month_brl),"/mês"]}),e.jsxs("span",{className:"ms-hint",children:[V(A.installed_hour_brl),"/h · ",V(A.installed_day_brl),"/dia"]})]})]}),(A.top_consumers||[]).length>0&&e.jsx(Ye,{children:e.jsxs(Ke,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Top Consumidores (PCs e Ativos de Rede)"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{children:"Categoria"}),e.jsx("th",{className:"num",children:"Potência"}),e.jsx("th",{className:"num",children:"kWh Período"}),e.jsx("th",{className:"num",children:"Custo Real"})]})}),e.jsx("tbody",{children:A.top_consumers.slice(0,10).map((n,E)=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:g(n.name)}),e.jsx("td",{style:{color:"#64748B"},children:g(n.unit_name)}),e.jsx("td",{children:hs(n)}),e.jsxs("td",{className:"num",children:[Math.round(Number(n.live_watts||0))," W"]}),e.jsx("td",{className:"num",children:le(n.period_kwh,2)}),e.jsx("td",{className:"num",style:{fontWeight:700},children:V(n.period_cost_brl)})]},`${n.asset_type}-${n.id||E}`))})]})})]})]}),W.includes("PRINTING")&&e.jsxs(He,{"data-report-preview":"PRINTING",children:[e.jsxs(ct,{children:[e.jsxs("h3",{children:[e.jsx(Tt,{size:15})," 3. Auditoria de Impressões por Impressora e Usuário"]}),e.jsxs("span",{className:"tag",children:[e.jsx(Dt,{size:11,style:{verticalAlign:"middle",marginRight:4}}),"LGPD · Sem coleta de títulos de documentos"]})]}),e.jsx(Ve,{children:e.jsxs(Xs,{children:[e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:"0.75rem",fontWeight:700,marginBottom:6,color:"#475569"},children:["Ranking por Impressora (",(Z.by_printer||[]).length,")"]}),e.jsx(Ye,{children:e.jsxs(Ke,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Impressora"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{className:"num",children:"Toner"}),e.jsx("th",{className:"num",children:"Páginas"})]})}),e.jsx("tbody",{children:(Z.by_printer||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:4,style:{textAlign:"center",color:"#64748B",padding:14},children:"Sem impressões registradas no período."})}):Z.by_printer.slice(0,10).map((n,E)=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:g(n.name)}),e.jsx("td",{style:{color:"#64748B"},children:g(n.unit_name)}),e.jsx("td",{className:"num",children:n.min_toner_pct!==null&&n.min_toner_pct!==void 0?`${n.min_toner_pct}%`:"—"}),e.jsx("td",{className:"num",style:{fontWeight:700},children:Number(n.pages_total||0).toLocaleString("pt-BR")})]},`${n.device_id||n.name}-${E}`))})]})})]}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:"0.75rem",fontWeight:700,marginBottom:6,color:"#475569"},children:["Ranking por Usuário (",(Z.by_user||[]).length,")"]}),e.jsx(Ye,{children:e.jsxs(Ke,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Usuário"}),e.jsx("th",{children:"Estações"}),e.jsx("th",{className:"num",children:"Trab."}),e.jsx("th",{className:"num",children:"Páginas"})]})}),e.jsx("tbody",{children:(Z.by_user||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:4,style:{textAlign:"center",color:"#64748B",padding:14},children:"Sem usuários auditados no período."})}):Z.by_user.slice(0,10).map(n=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:n.user_name}),e.jsx("td",{style:{color:"#64748B"},children:(n.machines||[]).join(", ")||"—"}),e.jsx("td",{className:"num",children:n.jobs_count}),e.jsx("td",{className:"num",style:{fontWeight:700},children:Number(n.pages_total||0).toLocaleString("pt-BR")})]},n.user_name))})]})})]})]})})]}),W.includes("INVENTORY")&&e.jsxs(He,{"data-report-preview":"INVENTORY",children:[e.jsxs(ct,{children:[e.jsxs("h3",{children:[e.jsx(ds,{size:15})," 4. Inventário Crítico & Produtividade da Equipe de TI"]}),e.jsxs("span",{className:"tag",children:[e.jsx(Ct,{size:11,style:{verticalAlign:"middle",marginRight:4}}),M.desktops||0," Desktop(s) · ",M.laptops||0," Notebook(s)",(M.mini_pcs||0)+(M.all_in_ones||0)+(M.servers||0)>0?` · ${(M.mini_pcs||0)+(M.all_in_ones||0)+(M.servers||0)} outro(s)`:""]})]}),e.jsxs(Ve,{children:[e.jsxs(ss,{children:[e.jsxs(Te,{children:[e.jsx("span",{className:"ms-lbl",children:"Desktops × Notebooks"}),e.jsxs("strong",{className:"ms-val",children:[M.desktops||0," / ",M.laptops||0]}),e.jsxs("span",{className:"ms-hint",children:["Total: ",B.total_machines||0," estação(ões) no escopo"]})]}),e.jsxs(Te,{children:[e.jsx("span",{className:"ms-lbl",children:"Acessos Remotos (RustDesk)"}),e.jsx("strong",{className:"ms-val",children:B.remote_sessions_count||0}),e.jsx("span",{className:"ms-hint",children:"Sessões iniciadas no período"})]}),e.jsxs(Te,{children:[e.jsx("span",{className:"ms-lbl",children:"Tarefas Remotas / Chat TI"}),e.jsxs("strong",{className:"ms-val",children:[B.remote_tasks_count||0," / ",B.chat_messages_count||0]}),e.jsx("span",{className:"ms-hint",children:"Ações assinadas e mensagens"})]}),e.jsxs(Te,{children:[e.jsx("span",{className:"ms-lbl",children:"Desligamentos Auto / Adiamentos"}),e.jsxs("strong",{className:"ms-val",children:[B.auto_shutdowns_count||0," / ",B.user_defers_count||0]}),e.jsx("span",{className:"ms-hint",children:"Política fora do expediente"})]})]}),e.jsx(Ye,{children:e.jsxs(Ke,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsxs("th",{children:["Estações com Pontos de Atenção (",(B.critical_machines||[]).length,")"]}),e.jsx("th",{children:"Tipo"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{className:"num",children:"RAM"}),e.jsx("th",{className:"num",children:"Disco"}),e.jsx("th",{children:"Alertas de Hardware / Energia"})]})}),e.jsx("tbody",{children:(B.critical_machines||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:6,style:{textAlign:"center",color:"#166534",padding:14,fontWeight:600},children:"Nenhuma estação com disco cheio, RAM crítica ou temperatura elevada neste escopo."})}):B.critical_machines.slice(0,15).map(n=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:n.hostname}),e.jsx("td",{children:n.chassis_label||zt(n.chassis_type)}),e.jsx("td",{style:{color:"#64748B"},children:g(n.unit_name)}),e.jsxs("td",{className:"num",children:[n.ram_gb," GB"]}),e.jsxs("td",{className:"num",children:[n.disk_usage_pct,"%"]}),e.jsx("td",{children:(n.hardware_flags||[]).map(E=>e.jsx(Qs,{$tone:E.includes("Disco")||E.includes("Temperatura")?"crit":"warn",children:E},E))})]},n.id))})]})})]})]})]}):null]})}const aa=h.div`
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
`,ra=h.div`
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
`,qe=h.button`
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
`,oa=h.div`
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
`,ht=h.button`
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
`,ia=h.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,mt=h.div`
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
`,as=h.div`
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
`,na=h.div`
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
`,la=h.button`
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
`,da=h.div`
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
`,ca=h.button`
  border: none;
  background: transparent;
  padding: 0;
  margin: 0;
  font-family: ${({theme:t})=>t.fonts.mono};
  font-size: inherit;
  font-weight: 600;
  color: ${({theme:t})=>t.colors.textPrimary};
  cursor: pointer;
  text-align: left;

  &:hover {
    color: ${({theme:t})=>t.colors.brandPrimary};
    text-decoration: underline;
  }
`,ha=h.div`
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
`,ma=h.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.sm};
  padding: 2px;
`,pa=h.button`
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
`,rs=h.div`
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
`,os=h.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
`,is=h.div`
  width: 100%;
  overflow-x: auto;
`,ns=h.table`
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
`,At=h.span`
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
`,ze=h.button`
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
`,$t=h.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:t})=>t.colors.textSecondary};
  font-size: 0.82rem;
`,ua=h.div`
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
`,xa=h.span`
  margin-left: 5px;
  font-size: 0.68rem;
  font-weight: 700;
  opacity: 0.78;
  font-variant-numeric: tabular-nums;
`,ls=h.div`
  margin-top: 2px;
  font-family: ${({theme:t})=>t.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.69rem;
  font-weight: 600;
  color: #0f766e;
`,ga=h.div`
  margin-top: 2px;
  font-size: 0.66rem;
  color: ${({theme:t})=>t.colors.textMuted||t.colors.textSecondary};
  white-space: nowrap;
`;function wt(t){if(!t)return"—";const o=new Date(t);return Number.isNaN(o.getTime())?"—":o.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"})}const pt={AUTH_LOGIN_SUCCESS:"Login realizado",AUTH_LOGIN_FAILED:"Tentativa de login negada",AUTH_LOGOUT:"Logout realizado",AUTH_PASSWORD_CHANGED:"Senha própria alterada",AUTH_PASSWORD_CHANGE_FAILED:"Falha na troca de senha",USER_CREATED:"Usuário criado",USER_UPDATED:"Usuário editado",USER_PASSWORD_RESET:"Senha redefinida (Admin)",USER_DELETED:"Usuário excluído",REMOTE_SESSION_STARTED:"Acesso remoto iniciado",REMOTE_SESSION_ENDED:"Acesso remoto encerrado",REMOTE_PASSWORD_ROTATED:"Senha remota rotacionada",REMOTE_CONFIG_UPDATED:"Config. de acesso remoto atualizada",REMOTE_RECORDING_VIEWED:"Gravação remota assistida",REMOTE_RECORDING_EXPORTED:"Gravação remota exportada",REMOTE_RECORDING_VERIFIED:"Integridade SHA-256 verificada",REMOTE_RECORDING_PURGED:"Gravação expurgada (retenção)",REMOTE_RECORDING_RECOMPRESS_TRIGGERED:"Compactação MP4 disparada",SECURITY_BLOCKED_RECORDING_SPOOF:"Spoof de gravação bloqueado",SECURITY_RECORDING_POLICY_WEAKENED:"Política de auditoria enfraquecida",AUDIT_CHAIN_VERIFIED:"Cadeia de auditoria verificada",AUDIT_LOG_EXPORTED:"Trilha de auditoria exportada",REMOTE_TASK_DISPATCHED:"Ação remota enviada",REMOTE_TASK_RESULT:"Retorno de ação remota",REMOTE_TASK_DISPATCH_ERROR:"Erro ao despachar ação",MANUAL_TELEMETRY_REFRESH:"Coleta manual de telemetria",AGENT_OTA_UPDATE_REQUESTED:"Atualização OTA enviada",AGENT_OTA_UPDATE_ALL_REQUESTED:"Atualização OTA global",AGENT_INSTALLER_DOWNLOADED:"Instalador baixado",AGENT_AUTO_ENROLLED:"Estação cadastrada",AGENT_REBOUND:"Reassociação de hardware",AGENT_REVOKED:"Agente revogado",AGENT_UNREVOKED:"Agente reativado",AGENT_DISCONNECTED:"Agente desconectado",AGENT_AUTH_FAILED:"Auth de agente recusada",AGENT_MESSAGE_SENT:"Mensagem enviada (TI)",AGENT_MESSAGE_RECEIVED:"Mensagem recebida (PC)",AGENT_MESSAGES_ACKNOWLEDGED:"Conversa visualizada / atendida",ENDPOINT_POLICY_CREATED:"Política de bloqueio criada",ENDPOINT_POLICY_UPDATED:"Política de bloqueio atualizada",ENDPOINT_POLICY_DELETED:"Política de bloqueio removida",ENDPOINT_POLICY_ENFORCED:"Bloqueio aplicado na estação",ENDPOINT_CATEGORY_CREATED:"Categoria de sites criada",ENDPOINT_CATEGORY_UPDATED:"Categoria de sites atualizada",ENDPOINT_CATEGORY_DELETED:"Categoria de sites excluída",ENDPOINT_CATEGORY_RESET:"Categoria de sites restaurada",NETWORK_DEVICE_CREATED:"Ativo de rede cadastrado",NETWORK_DEVICE_UPDATED:"Ativo de rede atualizado",NETWORK_DEVICE_DELETED:"Ativo de rede removido",NETWORK_DEVICE_PROBE_NOW:"Teste manual de ativo de rede",NETWORK_ALERT_ACKNOWLEDGED:"Alerta de ativo reconhecido",NETWORK_DISCOVERY_REQUESTED:"Varredura de rede solicitada",NETWORK_DISCOVERY_COMPLETED:"Varredura de rede concluída",UNIT_PROBE_UPDATED:"Sonda local da unidade atualizada",MACHINE_RELOCATED:"Estação movida",MACHINE_DELETED:"Estação removida",UNIT_CREATED:"Unidade criada",UNIT_UPDATED:"Unidade editada",UNIT_DELETED:"Unidade excluída",UNIT_CORPORATE_TEMPLATE_APPLIED:"Planta empresarial (2 andares) aplicada",UNIT_LAYOUT_REORGANIZED:"Corredores da planta reorganizados",SECTOR_CREATED:"Setor criado",SECTOR_UPDATED:"Setor editado",SECTOR_DELETED:"Setor excluído",SECURITY_BLOCKED_ARBITRARY_COMMAND:"Comando livre bloqueado",SECURITY_BLOCKED_UNKNOWN_TASK:"Tarefa desconhecida bloqueada",SECURITY_BLOCKED_INSUFFICIENT_ROLE:"Ação bloqueada (RBAC)",SECURITY_BLOCKED_TASK_RESULT_SPOOF:"Spoof de tarefa bloqueado",SECURITY_BLOCKED_ACTIVE_AGENT_REBIND:"Rebind ativo bloqueado",HARDWARE_KEY_CONFLICT:"Conflito de hardware",NETWORK_DEVICE_IP_CHANGED:"IP DHCP atualizado automaticamente",ENERGY_SETTINGS_UPDATED:"Tarifa de energia atualizada",UNIT_ENERGY_SETTINGS_UPDATED:"Regime 24h/expediente da unidade atualizado",MACHINE_ENERGY_CALIBRATED:"Potência (W) da estação calibrada",MACHINE_CHASSIS_UPDATED:"Tipo de equipamento atualizado (Desktop/Notebook)",NETDEV_ENERGY_CALIBRATED:"Potência (W) do ativo calibrada",EXECUTIVE_REPORT_EXPORTED:"Relatório executivo exportado",POWER_SCHEDULE_CREATED:"Agenda de desligamento criada",POWER_SCHEDULE_UPDATED:"Agenda de desligamento atualizada",POWER_SCHEDULE_DELETED:"Agenda de desligamento removida",AGENT_POWER_SCHEDULED_SHUTDOWN:"Desligamento automático executado",AGENT_POWER_USER_DEFERRED:"Desligamento adiado pelo usuário"};function It(t){if(!t)return"—";const o=String(t).split(",")[0].trim().replace(/^::ffff:/i,"");return o?o==="::1"?"127.0.0.1":o:"—"}function Lt(t){if(!t)return{};if(typeof t=="object"&&!Array.isArray(t))return t;if(typeof t=="string")try{const o=JSON.parse(t);return o&&typeof o=="object"?o:{}}catch{return{}}return{}}function ut(t,o){const r=Lt(t==null?void 0:t.details_json),w=[t==null?void 0:t.machine_ip,r==null?void 0:r.machine_ip,t!=null&&t.machine_id?o==null?void 0:o.get(Number(t.machine_id)):null];for(const D of w){const l=It(D);if(l&&l!=="—"&&l!=="0.0.0.0"&&l!=="127.0.0.1")return l}return null}function fa(t){return!!(!t||t==="—"||t==="127.0.0.1"||t==="0.0.0.0"||t==="localhost"||/^10\./.test(t)||/^192\.168\./.test(t)||/^172\.(1[6-9]|2\d|3[0-1])\./.test(t))}function _a(t){return!t||t==="—"?"":t==="127.0.0.1"?"Localhost (VPS)":fa(t)?"Rede interna":"NAT / Internet"}function ba(t){const o=Math.max(0,Math.round(Number(t||0)));if(o<60)return`${o}s`;const r=Math.floor(o/60),w=o%60;return r<60?`${r}m ${w}s`:`${Math.floor(r/60)}h ${r%60}m`}function xt(t=""){const o=String(t).toUpperCase();return o.startsWith("REMOTE_SESSION")||o.startsWith("REMOTE_RECORDING")||o==="REMOTE_PASSWORD_ROTATED"||o==="REMOTE_CONFIG_UPDATED"?{category:"REMOTE",color:"#0F766E",bg:"rgba(15, 118, 110, 0.12)"}:o.startsWith("SECURITY_")||o.startsWith("AUDIT_")||o.startsWith("ENDPOINT_POLICY")||o.startsWith("ENDPOINT_CATEGORY")||o.includes("FAILED")||o.includes("REVOKED")||o.includes("CONFLICT")||o.includes("ERROR")?o==="AUDIT_CHAIN_VERIFIED"||o==="AUDIT_LOG_EXPORTED"?{category:"SECURITY",color:"#0F766E",bg:"rgba(15, 118, 110, 0.11)"}:{category:"SECURITY",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"}:o.startsWith("REMOTE_TASK")||o.startsWith("AGENT_OTA")||o.startsWith("AGENT_POWER")||o==="MANUAL_TELEMETRY_REFRESH"||o.startsWith("AGENT_MESSAGE")?{category:"TASKS",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"}:o.startsWith("USER_")||o.startsWith("AUTH_")?{category:"USERS",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"}:{category:"INFRA",color:"#475569",bg:"rgba(100, 116, 139, 0.11)"}}function gt(t,o=""){if(!t)return"—";let r=t;if(typeof t=="string")try{r=JSON.parse(t)}catch{return t.slice(0,160)}if(typeof r!="object"||r===null)return String(r);const w=String(o||"").toUpperCase();if(w==="REMOTE_SESSION_STARTED"){const l=[];return r.rustdesk_id&&l.push(`RustDesk ID ${r.rustdesk_id}`),r.reason?l.push(`Motivo: ${r.reason}`):l.push("Acesso remoto desassistido"),(r.unit_name||r.sector_name)&&l.push([r.unit_name,r.sector_name].filter(Boolean).join(" · ")),r.session_uuid&&l.push(`Sessão ${String(r.session_uuid).slice(0,8)}`),l.join(" · ")}if(w==="REMOTE_SESSION_ENDED"){const l=[];return r.duration_seconds!==void 0&&r.duration_seconds!==null&&l.push(`Duração: ${ba(r.duration_seconds)}`),r.ended_by==="RUSTDESK_CLOSED"?l.push("Encerrado ao fechar RustDesk"):r.ended_by==="DASHBOARD_OPERATOR"&&l.push("Encerrado pelo painel"),r.password_rotation_requested&&l.push("Rotação de senha solicitada"),(r.unit_name||r.sector_name)&&l.push([r.unit_name,r.sector_name].filter(Boolean).join(" · ")),l.join(" · ")||"Sessão remota encerrada"}if(w==="REMOTE_PASSWORD_ROTATED"){const l=[];return l.push(r.rotation_reason==="POST_SESSION"?"Nova senha aplicada após encerramento da sessão":"Nova senha criptografada aplicada na estação"),r.rustdesk_id&&l.push(`RustDesk ID ${r.rustdesk_id}`),(r.unit_name||r.sector_name)&&l.push([r.unit_name,r.sector_name].filter(Boolean).join(" · ")),(Number(r.unattended_ready)===1||r.unattended_ready===!0)&&l.push("Acesso desassistido pronto"),l.join(" · ")}if(w==="REMOTE_CONFIG_UPDATED"){const l=[];return r.server_host&&l.push(`Servidor ${r.server_host}`),r.default_access_mode&&l.push(`Modo: ${r.default_access_mode==="UNATTENDED"?"Desassistido":r.default_access_mode}`),r.recording_enabled!==void 0&&l.push(Number(r.recording_enabled)||r.recording_enabled===!0?`Gravação ativa (${r.recording_retention_days||30}d)`:"Gravação desativada"),l.push(Number(r.is_enabled)||r.is_enabled===!0?"Acesso ativo":"Acesso desativado"),l.join(" · ")}if(w==="REMOTE_RECORDING_VIEWED"){const l=["Reprodução auditada no player"];return r.session_operator_name&&l.push(`Sessão de ${r.session_operator_name}`),r.frame_count&&l.push(`${r.frame_count} quadro(s)`),r.session_uuid&&l.push(`Sessão ${String(r.session_uuid).slice(0,8)}`),l.join(" · ")}if(w==="REMOTE_RECORDING_EXPORTED"){const l=[`Exportação ${String(r.format||"webm").toUpperCase()}`];return r.frame_count&&l.push(`${r.frame_count} quadro(s)`),r.session_uuid&&l.push(`Sessão ${String(r.session_uuid).slice(0,8)}`),l.join(" · ")}if(w==="REMOTE_RECORDING_VERIFIED"){const p=[r.valid===!0||Number(r.valid)===1?"Selo SHA-256 + AES-256-GCM íntegro":"Divergência de integridade detectada"];return r.total_frames&&p.push(`${r.verified_frames||0}/${r.total_frames} quadros`),r.session_uuid&&p.push(`Sessão ${String(r.session_uuid).slice(0,8)}`),p.join(" · ")}if(w==="SECURITY_RECORDING_POLICY_WEAKENED")return r.summary?`Alerta anti-sabotagem: ${r.summary}`:Array.isArray(r.changes)&&r.changes.length>0?`Alerta anti-sabotagem: ${r.changes.map(l=>`${l.label||l.field}: ${l.before} → ${l.after}`).join(" | ")}`:"Alerta anti-sabotagem: redução de controle de auditoria remota";if(w==="AUDIT_CHAIN_VERIFIED"){const p=r.valid===!0||Number(r.valid)===1?`Cadeia HMAC-SHA-256 íntegra (${r.total_checked||0} registro(s) selado(s))`:`Quebra detectada no registro #${r.first_broken_id||"?"}`;return r.chain_head_hash?`${p} · Selo ${String(r.chain_head_hash).slice(0,14)}…`:p}if(w==="AUDIT_LOG_EXPORTED"){const p=[`Exportação forense ${String(r.format||"csv").toUpperCase()}`,`${r.row_count||0} registro(s)`];return r.export_sha256&&p.push(`SHA-256 ${String(r.export_sha256).slice(0,14)}…`),p.join(" · ")}if(w==="REMOTE_RECORDING_RECOMPRESS_TRIGGERED"){const l=Number(r.pending_frames_count||0),p=Number(r.pending_frames_mb||0).toFixed(1);return`Compactação MP4 H.264 sob demanda · ${l} vídeo(s) pendente(s) (${p} MB em quadros brutos)`}if(w==="REMOTE_RECORDING_PURGED")return`${r.reason==="STORAGE_QUOTA_FIFO"?"Limite de armazenamento (FIFO)":"Prazo de retenção vencido"} · Metadados e selo SHA-256 preservados${r.session_uuid?` · Sessão ${String(r.session_uuid).slice(0,8)}`:""}`;if(r.task_title&&r.output_summary)return`${r.task_title} (${r.status||"OK"}): ${String(r.output_summary).slice(0,160)}`;if(r.task_title&&r.task_code)return`${r.task_title} (${r.task_code}) · ${r.task_id||""}`.replace(/\s*·\s*$/,"");const D=Object.entries(r).filter(([,l])=>l!=null&&l!=="").slice(0,5).map(([l,p])=>{const x=typeof p=="object"?JSON.stringify(p):String(p);return`${l}: ${x}`});return D.length>0?D.join(" · "):"—"}function ya({token:t,units:o=[],allMachines:r=[],alerts:w=[],networkAlerts:D=[],currentUser:l,latestAuditEvent:p=null,auditTargetRequest:x=null,onConsumeAuditTarget:Q=null,energySyncNonce:k=0,unseenAlertsCount:te=0,onMarkAlertsSeen:se,onOpenMachineInMap:W,onOpenEnergySettings:be,onOpenPowerSchedules:y,onRefreshFleet:ie}){const b=(l==null?void 0:l.role)==="ADMIN_N2",[C,J]=d.useState(()=>b&&(x!=null&&x.machineId)?"AUDIT":"ALERTS"),[v,de]=d.useState(""),[K,f]=d.useState("ALL"),[ce,ve]=d.useState("ALL"),[je,De]=d.useState("ALL"),[I,F]=d.useState([]),[A,Z]=d.useState(0),[B,M]=d.useState(!1),[Ee,Ce]=d.useState(null),[ye,Ae]=d.useState(0),[$e,we]=d.useState(!1),[ke,n]=d.useState(!1),[E,q]=d.useState(""),[G,a]=d.useState(""),[N,L]=d.useState(""),[_,U]=d.useState("ALL"),[$,S]=d.useState(()=>b&&(x!=null&&x.machineId)?String(x.machineId):"ALL"),[he,Pe]=d.useState(()=>b&&(x!=null&&x.machineId)?x:null),[Oe,Xe]=d.useState([]),[Se,Ft]=d.useState("ALL"),[me,Qe]=d.useState(""),[pe,Je]=d.useState(""),[ms,Ze]=d.useState("ALL"),[bt,Bt]=d.useState(!1),[ue,et]=d.useState(null),[jt,Ut]=d.useState(!1),[Wt,tt]=d.useState(""),[Gt,Fe]=d.useState([]),[Ht,Vt]=d.useState(null),st=d.useRef(0),Be=d.useRef(new Set),Yt=100,Ue=d.useCallback(s=>{if(!s||s==="ALL")return{userId:null,actorEmail:""};if(s.startsWith("id:")){const i=Number(s.slice(3));return{userId:Number.isFinite(i)&&i>0?i:null,actorEmail:""}}return s.startsWith("email:")?{userId:null,actorEmail:s.slice(6).trim().toLowerCase()}:{userId:null,actorEmail:""}},[]),ps=d.useCallback(s=>{if(Ze(s),s==="ALL"){Qe(""),Je("");return}const i=new Date,c=R=>`${R.getFullYear()}-${String(R.getMonth()+1).padStart(2,"0")}-${String(R.getDate()).padStart(2,"0")}`,m=c(i),j=new Date(i);s==="7D"?j.setDate(j.getDate()-6):s==="30D"&&j.setDate(j.getDate()-29),Qe(c(j)),Je(m)},[]),Et=d.useCallback(async()=>{if(!(!t||!b))try{const s=await _e.getAuditActors(t);Array.isArray(s==null?void 0:s.actors)&&Xe(s.actors)}catch{}},[t,b]);d.useEffect(()=>{b&&Et()},[b,Et]),d.useEffect(()=>{!b||!(x!=null&&x.machineId)||(J("AUDIT"),S(String(x.machineId)),Pe(x),Ft("ALL"),Qe(""),Je(""),Ze("ALL"),U("ALL"),a(""),L(""),Q==null||Q())},[b,x,Q]);const us=d.useMemo(()=>{const s=new Map;for(const c of o||[])c!=null&&c.id&&s.set(Number(c.id),g(c.name||`Unidade #${c.id}`));const i=new Map;for(const c of r||[]){if(!(c!=null&&c.id))continue;const m=s.get(Number(c.unit_id))||g(c.unit_name||"Sem unidade");i.has(m)||i.set(m,[]),i.get(m).push(c)}return Array.from(i.entries()).sort(([c],[m])=>c.localeCompare(m,"pt-BR")).map(([c,m])=>({unitName:c,machines:[...m].sort((j,R)=>String(j.hostname||"").localeCompare(String(R.hostname||""),"pt-BR"))}))},[o,r]),ee=d.useMemo(()=>{if($==="ALL")return null;const s=Number($),i=(r||[]).find(c=>Number(c.id)===s);return i||(he&&Number(he.machineId)===s?{id:s,hostname:he.hostname||`Estação #${s}`,ip_address:he.ipAddress||"",unit_name:he.unitName||"",sector_name:he.sectorName||""}:{id:s,hostname:`Estação #${s}`,ip_address:"",unit_name:"",sector_name:""})},[$,r,he]),yt=d.useMemo(()=>$==="ALL"?null:(r||[]).find(s=>Number(s.id)===Number($))||null,[$,r]);d.useEffect(()=>{const s=setTimeout(()=>{L(G.trim())},220);return()=>clearTimeout(s)},[G]);const Me=d.useMemo(()=>{const s=new Map;for(const i of r||[])i!=null&&i.id&&(i!=null&&i.ip_address)&&s.set(Number(i.id),i.ip_address);return s},[r]),Ie=l!=null&&l.id?`rmm.lastSeenAuditId.${l.id}`:"rmm.lastSeenAuditId.anon",[xe,at]=d.useState(()=>{try{const s=window.localStorage.getItem(Ie),i=Number(s);return Number.isFinite(i)&&i>0?i:null}catch{return null}});d.useEffect(()=>{try{const s=window.localStorage.getItem(Ie),i=Number(s);at(Number.isFinite(i)&&i>0?i:null),Fe([])}catch{at(null),Fe([])}},[Ie]);const Ne=d.useMemo(()=>{const s=I.reduce((i,c)=>Math.max(i,Number(c.id||0)),0);return Math.max(s,Number(ye||0))},[I,ye]);d.useEffect(()=>{if(!(!b||Ne<=0)&&xe===null){at(Ne),Fe([]);try{window.localStorage.setItem(Ie,String(Ne))}catch{}}},[b,Ne,xe,Ie]),d.useEffect(()=>{if(!(!b||C!=="AUDIT"||Ne<=0)&&(Fe([]),xe===null||Ne>xe)){at(Ne);try{window.localStorage.setItem(Ie,String(Ne))}catch{}}},[b,C,Ne,xe,Ie]);const Kt=d.useMemo(()=>{if(!b||C==="AUDIT"||xe===null)return 0;const s=new Set;for(const i of Gt)Number(i)>xe&&s.add(Number(i));if(_==="ALL"&&!N&&$==="ALL")for(const i of I){const c=Number(i.id||0);c>xe&&s.add(c)}return s.size>0?s.size:ye>xe?1:0},[b,C,xe,Gt,I,_,N,$,ye]);d.useEffect(()=>{C==="ALERTS"&&te>0&&se&&se()},[C,te,se]);const ge=d.useCallback(async({silent:s=!1,append:i=!1,offset:c=0}={})=>{if(!t||!b)return;const m=++st.current;i?n(!0):s||we(!0),q("");try{const j=$!=="ALL"?Number($):null,{userId:R,actorEmail:X}=Ue(Se),u=await _e.getAuditLogs(t,{category:_,q:N,machineId:Number.isFinite(j)&&j>0?j:null,userId:R,actorEmail:X,dateFrom:me,dateTo:pe,limit:Yt,offset:c});if(m!==st.current)return;const H=Array.isArray(u==null?void 0:u.logs)?u.logs:[],oe=typeof(u==null?void 0:u.total)=="number"?u.total:H.length;i?F(P=>{const Y=new Set(P.map(Re=>Number(Re.id))),ae=[...P,...H.filter(Re=>!Y.has(Number(Re.id)))];return M(ae.length<oe),ae}):s&&c===0?F(P=>{const Y=new Set(H.map(St=>Number(St.id))),ae=P.filter(St=>!Y.has(Number(St.id))),Re=[...H,...ae];return M(Re.length<oe),Re}):(F(H),M(!!((u==null?void 0:u.has_more)??H.length<oe))),Z(oe),u!=null&&u.category_counts&&Ce(u.category_counts);const Le=Number((u==null?void 0:u.latest_global_id)||0);Le>0&&Ae(P=>Math.max(P,Le))}catch(j){m===st.current&&q((j==null?void 0:j.message)||"Não foi possível carregar a trilha de auditoria.")}finally{m===st.current&&(i?n(!1):s||we(!1))}},[t,b,_,N,$,Se,me,pe,Ue]);d.useEffect(()=>{b&&ge({silent:!1,append:!1,offset:0})},[b,ge]),d.useEffect(()=>{if(!b||C!=="AUDIT")return;const s=setInterval(()=>{ge({silent:!0,append:!1,offset:0})},1e4);return()=>clearInterval(s)},[b,C,ge]),d.useEffect(()=>{if(!b||!p||!p.id)return;const s=Number(p.id);if(!s)return;Ae(P=>Math.max(P,s));const i=$!=="ALL"?Number($):null,{userId:c,actorEmail:m}=Ue(Se),j=new Date(p.created_at||Date.now()),R=Number.isNaN(j.getTime())?"":`${j.getFullYear()}-${String(j.getMonth()+1).padStart(2,"0")}-${String(j.getDate()).padStart(2,"0")}`,X=(!i||Number(p.machine_id)===i)&&(!c||Number(p.user_id)===c)&&(!m||String(p.user_email||p.actor_email||"").toLowerCase()===m)&&(!me||R&&R>=me)&&(!pe||R&&R<=pe);if(!Be.current.has(s)){if(Be.current.add(s),Be.current.size>500){const P=Be.current.values().next().value;Be.current.delete(P)}if(C!=="AUDIT"&&Fe(P=>P.includes(s)?P:[...P,s]),X){const P=xt(p.action_type).category;Ce(Y=>{if(!Y)return Y;const ae={...Y,ALL:Number(Y.ALL||0)+1};return P==="REMOTE"?(ae.REMOTE=Number(Y.REMOTE||0)+1,ae.TASKS=Number(Y.TASKS||0)+1):ae[P]!==void 0&&(ae[P]=Number(Y[P]||0)+1),ae})}}if(!X)return;const H=xt(p.action_type);if(!(_==="ALL"||(_==="TASKS"?H.category==="TASKS"||H.category==="REMOTE":H.category===_)))return;const Le=N.toLowerCase();if(Le){const P=ut(p,Me),Y=typeof p.details_json=="string"?p.details_json:JSON.stringify(p.details_json||{});if(![p.action_type,pt[p.action_type]||"",p.user_name,p.user_email,p.machine_hostname,P,p.ip_address,gt(p.details_json,p.action_type),Y].map(Re=>g(String(Re||"")).toLowerCase()).join(" ").includes(Le))return}F(P=>P.some(Y=>Number(Y.id)===s)?P:(Z(Y=>Y+1),[p,...P]))},[b,p,C,_,N,$,Se,me,pe,Ue,Me]);const rt=d.useMemo(()=>{const s=Date.now(),i=r.map(m=>{const j=m.health_status==="OFFLINE",R=m.last_seen_at?Math.max(0,Math.floor((s-new Date(m.last_seen_at).getTime())/1e3)):0,X=Math.max(0,Math.floor(Number(m.idle_seconds||0))),u=j?R:X;return u<86400||w.some(oe=>Number(oe.machine_id)===Number(m.id)&&oe.metric_name==="INACTIVITY_24H"&&oe.status!=="RESOLVED")?null:{id:`live-inact-${m.id}`,machine_id:m.id,unit_id:m.unit_id,hostname:m.hostname,unit_name:m.unit_name||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"OPEN",message:j?`Estação sem comunicação há mais de 24h (${Math.floor(u/3600)}h).`:`Estação ligada sem interação há mais de 24h (${Math.floor(u/3600)}h).`,created_at:m.last_seen_at||new Date().toISOString()}}).filter(Boolean),c=(D||[]).map(m=>({id:`net-${m.id}`,machine_id:null,network_device_id:m.device_id,unit_id:m.unit_id,hostname:`${m.device_name||"Ativo de Rede"} (${m.device_ip||"LAN"})`,unit_name:m.unit_name||"",severity:m.severity==="OFFLINE"?"CRITICAL":m.severity||"WARNING",metric_name:m.alert_type||"NETWORK_DEVICE",status:m.status||"OPEN",message:m.message,created_at:m.opened_at||new Date().toISOString(),external_ticket_id:m.external_ticket_id||null,is_network_device:!0}));return[...i,...c,...w]},[r,w,D]),ot=d.useMemo(()=>{let s=0,i=0,c=0,m=0;for(const j of rt)j.status==="RESOLVED"?m+=1:(s+=1,j.severity==="CRITICAL"&&(i+=1),j.metric_name==="INACTIVITY_24H"&&(c+=1));return{open:s,critical:i,inactivity:c,resolved:m}},[rt]),qt=d.useMemo(()=>{const s=v.trim().toLowerCase();return rt.filter(i=>{if(K!=="ALL"&&i.severity!==K||ce==="OPEN"&&i.status==="RESOLVED"||ce==="RESOLVED"&&i.status!=="RESOLVED")return!1;if(je!=="ALL"){const c=r.find(j=>Number(j.id)===Number(i.machine_id)),m=i.unit_id||(c==null?void 0:c.unit_id);if(Number(m)!==Number(je))return!1}return!(s&&![i.hostname,i.unit_name,i.message,i.metric_name,i.status].map(m=>g(String(m||"")).toLowerCase()).join(" ").includes(s))})},[rt,K,ce,je,v,r]),re=d.useMemo(()=>{const s=G.trim().toLowerCase(),i=$!=="ALL"?Number($):null;return I.filter(c=>{if(i&&Number(c.machine_id)!==i)return!1;const m=xt(c.action_type);if(_!=="ALL"){if(_==="TASKS"){if(m.category!=="TASKS"&&m.category!=="REMOTE")return!1}else if(m.category!==_)return!1}if(s){const j=ut(c,Me),R=typeof c.details_json=="string"?c.details_json:JSON.stringify(c.details_json||{});if(![c.action_type,pt[c.action_type]||"",c.user_name,c.user_email,c.machine_hostname,j,c.ip_address,gt(c.details_json,c.action_type),R].map(u=>g(String(u||"")).toLowerCase()).join(" ").includes(s))return!1}return!0})},[I,_,G,$,Me]);async function xs(){if(!(!t||!b||bt)){Bt(!0),q("");try{const s=await _e.verifyAuditChain(t);et((s==null?void 0:s.verification)||null),ge({silent:!0,append:!1,offset:0})}catch(s){et({valid:!1,broken_reason:(s==null?void 0:s.message)||"Erro ao verificar a cadeia criptográfica de auditoria."})}finally{Bt(!1)}}}async function gs(){if(!(!t||!b||jt)){Ut(!0),q(""),tt("");try{const s=$!=="ALL"?Number($):null,{userId:i,actorEmail:c}=Ue(Se),{blob:m,filename:j,sha256:R}=await _e.exportAuditLogsCsv(t,{category:_,q:N,machineId:Number.isFinite(s)&&s>0?s:null,userId:i,actorEmail:c,dateFrom:me,dateTo:pe}),X=window.URL.createObjectURL(m),u=document.createElement("a");u.href=X,u.download=j,document.body.appendChild(u),u.click(),u.remove(),setTimeout(()=>window.URL.revokeObjectURL(X),4e3),tt(R?`CSV forense baixado e auditado · SHA-256: ${R.slice(0,18)}…`:"CSV forense baixado e auditado."),setTimeout(()=>tt(""),7e3),ge({silent:!0,append:!1,offset:0})}catch(s){q((s==null?void 0:s.message)||"Falha ao exportar CSV forense.")}finally{Ut(!1)}}}async function fs(){if(!t||!b||re.length===0)return;const s=u=>String(u??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");let i=ue;if(!i)try{const u=await _e.verifyAuditChain(t);i=(u==null?void 0:u.verification)||null,i&&et(i)}catch{}const c=[];if(ee&&c.push(`Estação: ${g(ee.hostname)}`),Se!=="ALL"){const u=Oe.find(H=>H.key===Se);u&&c.push(`Operador: ${g(u.name)}`)}(me||pe)&&c.push(`Período: ${me||"Início"} até ${pe||"Hoje"}`),_!=="ALL"&&c.push(`Categoria: ${_}`),G.trim()&&c.push(`Busca: "${G.trim()}"`);const m=re.map(u=>{const H=Lt(u.details_json),oe=ut(u,Me),Le=u.machine_hostname||(H==null?void 0:H.hostname)||"—",P=g(u.user_name||u.actor_name||(H==null?void 0:H.operator_name)||"Sistema / Agente"),Y=pt[u.action_type]||u.action_type,ae=g(gt(u.details_json,u.action_type));return`<tr>
          <td class="mono">${s(wt(u.created_at))}</td>
          <td><strong>${s(Y)}</strong><div class="sub">${s(u.action_type)}</div></td>
          <td>${s(P)}${u.user_email?`<div class="sub">${s(u.user_email)}</div>`:""}</td>
          <td class="mono">${s(Le)}${oe?`<div class="sub">LAN ${s(oe)}</div>`:""}</td>
          <td class="mono">${s(It(u.ip_address))}</td>
          <td>${s(ae)}</td>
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
        <div><strong>Emitido em:</strong> ${s(new Date().toLocaleString("pt-BR"))} · <strong>Por:</strong> ${s((l==null?void 0:l.name)||(l==null?void 0:l.email)||"Admin N2")}</div>
        <div><strong>Filtros aplicados:</strong> ${s(c.length?c.join(" · "):"Todos os registros")} · <strong>Exibidos:</strong> ${re.length} de ${Math.max(A,re.length)}</div>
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
      </body></html>`,R=window.open("","_blank","width=1100,height=780");R&&(R.document.open(),R.document.write(j),R.document.close(),setTimeout(()=>{try{R.focus(),R.print()}catch{}},250));const X=$!=="ALL"?Number($):null;await _e.auditReportPrint(t,{machine_id:Number.isFinite(X)&&X>0?X:null,row_count:re.length,chain_head_hash:(i==null?void 0:i.chain_head_hash)||null,filters:{category:_,machine_id:X,actor:Se,date_from:me||null,date_to:pe||null,q:G.trim()||null}}).catch(()=>{}),ge({silent:!0,append:!1,offset:0})}function _s(s){const i=r.find(c=>Number(c.id)===Number(s.machine_id));i&&(W==null||W(i))}return e.jsxs(aa,{children:[e.jsxs(ra,{children:[e.jsxs("div",{children:[e.jsx("h1",{children:"Monitoramento e auditoria"}),e.jsx("p",{children:"Acompanhamento de incidentes da frota e trilha auditável de ações remotas, acessos e segurança."})]}),e.jsxs("div",{style:{display:"inline-flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[C==="AUDIT"&&b&&e.jsxs(e.Fragment,{children:[e.jsxs(qe,{type:"button","data-audit-verify-chain-btn":"true",onClick:xs,disabled:bt,title:"Verificar integridade criptográfica HMAC-SHA-256 de toda a trilha de auditoria",children:[e.jsx(Dt,{size:14}),e.jsx("span",{children:bt?"Verificando...":"Verificar integridade"})]}),e.jsxs(qe,{type:"button","data-audit-print-report-btn":"true",onClick:fs,disabled:re.length===0,title:"Gerar Relatório Forense imprimível (PDF) com selo de integridade",children:[e.jsx(Ct,{size:14}),e.jsx("span",{children:"Relatório (PDF)"})]}),e.jsxs(qe,{type:"button","data-audit-export-csv-btn":"true",onClick:gs,disabled:A===0||jt,title:"Exportar CSV completo do servidor com selo SHA-256 (auditado)",children:[e.jsx(Ot,{size:14}),e.jsx("span",{children:jt?"Exportando...":`Exportar CSV (${Math.max(A,re.length)})`})]})]}),e.jsxs(qe,{type:"button",onClick:()=>{ie==null||ie(),b&&(ge(),Et())},children:[e.jsx(Mt,{size:14}),e.jsx("span",{children:"Atualizar"})]})]})]}),e.jsxs(oa,{children:[e.jsxs(ht,{type:"button","data-monitoring-tab":"ALERTS",$active:C==="ALERTS",onClick:()=>J("ALERTS"),children:[e.jsx("span",{children:"Alertas da frota"}),te>0&&e.jsx("span",{className:"t-badge","data-alerts-unseen-badge":"true",children:te})]}),e.jsxs(ht,{type:"button","data-monitoring-tab":"ENERGY",$active:C==="ENERGY",onClick:()=>J("ENERGY"),children:[e.jsx(_t,{size:13}),e.jsx("span",{children:"Consumo de Energia"})]}),e.jsxs(ht,{type:"button","data-monitoring-tab":"REPORTS",$active:C==="REPORTS",onClick:()=>J("REPORTS"),children:[e.jsx(Ct,{size:13}),e.jsx("span",{children:"Relatórios"})]}),b&&e.jsxs(ht,{type:"button","data-monitoring-tab":"AUDIT",$active:C==="AUDIT",onClick:()=>J("AUDIT"),children:[e.jsx("span",{children:"Trilha de auditoria"}),Kt>0&&e.jsx("span",{className:"t-badge","data-audit-unseen-badge":"true",children:Kt})]})]}),C==="REPORTS"?e.jsx(sa,{token:t,units:o}):C==="ENERGY"?e.jsx(zs,{token:t,units:o,currentUser:l,energySyncNonce:k,onOpenMachineInMap:s=>{const i=r.find(c=>Number(c.id)===Number(s));i&&W&&W(i)},onOpenEnergySettings:be,onOpenPowerSchedules:y}):C==="ALERTS"?e.jsxs(e.Fragment,{children:[e.jsxs(ia,{children:[e.jsxs(mt,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Alertas ativos"]}),e.jsx("span",{className:"k-val",children:ot.open})]}),e.jsxs(mt,{$color:"#C81E1E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Críticos abertos"]}),e.jsx("span",{className:"k-val",children:ot.critical})]}),e.jsxs(mt,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Inatividade >24h"]}),e.jsx("span",{className:"k-val",children:ot.inactivity})]}),e.jsxs(mt,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Resolvidos"]}),e.jsx("span",{className:"k-val",children:ot.resolved})]})]}),e.jsxs(as,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(kt,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alertas",placeholder:"Buscar estação, unidade, métrica ou mensagem...",value:v,onChange:s=>de(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por severidade",value:K,onChange:s=>f(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas severidades"}),e.jsx("option",{value:"CRITICAL",children:"Crítico"}),e.jsx("option",{value:"WARNING",children:"Atenção"})]}),e.jsxs("select",{"aria-label":"Filtrar por situação",value:ce,onChange:s=>ve(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas situações"}),e.jsx("option",{value:"OPEN",children:"Abertos"}),e.jsx("option",{value:"RESOLVED",children:"Resolvidos"})]}),e.jsxs("select",{"aria-label":"Filtrar alertas por unidade",value:je,onChange:s=>De(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),o.map(s=>e.jsx("option",{value:String(s.id),children:g(s.name)},s.id))]})]}),e.jsx(os,{children:e.jsx(is,{children:qt.length===0?e.jsx($t,{children:"Nenhum alerta encontrado para os filtros selecionados."}):e.jsxs(ns,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Severidade"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Ocorrência"}),e.jsx("th",{children:"Situação"}),e.jsx("th",{children:"Registro"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:qt.map(s=>{const i=s.severity==="CRITICAL",c=s.status==="RESOLVED";return e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx(At,{$bg:i?"rgba(200,30,30,0.10)":"rgba(180,83,9,0.11)",$color:i?"#C81E1E":"#B45309",children:i?"Crítico":"Atenção"})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:g(s.hostname||`PC #${s.machine_id}`)}),e.jsx("div",{className:"sub",children:g(s.unit_name||"—")})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:500},children:g(s.message)}),e.jsxs("div",{className:"sub mono",children:[s.metric_name||"TELEMETRY",s.external_ticket_id?` · Chamado #${s.external_ticket_id}`:""]})]}),e.jsx("td",{children:e.jsx(At,{$bg:c?"rgba(45,106,79,0.10)":"rgba(180,83,9,0.11)",$color:c?"#2D6A4F":"#B45309",children:c?"Resolvido":s.metric_name==="INACTIVITY_24H"?"Inativo >24h":s.status||"Aberto"})}),e.jsx("td",{className:"mono",children:wt(s.triggered_at||s.created_at)}),e.jsx("td",{children:s.machine_id?e.jsxs(ze,{type:"button",onClick:()=>_s(s),title:"Abrir estação afetada no mapa",children:[e.jsx(Rt,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}):"—"})]},s.id||s.incident_key)})})]})})})]}):e.jsxs(e.Fragment,{children:[e.jsxs(as,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(kt,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar na trilha de auditoria",placeholder:"Buscar evento, operador, estação, IP (LAN/WAN) ou detalhes...",value:G,onChange:s=>a(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar trilha por computador","data-audit-machine-select":"true",value:$,onChange:s=>{const i=s.target.value;S(i),i==="ALL"&&Pe(null)},style:{maxWidth:250},children:[e.jsxs("option",{value:"ALL",children:["Todos os computadores (",r.length,")"]}),$!=="ALL"&&!yt&&ee&&e.jsxs("option",{value:$,children:[g(ee.hostname),ee.ip_address?` · ${ee.ip_address}`:""]}),us.map(s=>e.jsx("optgroup",{label:s.unitName,children:s.machines.map(i=>e.jsxs("option",{value:String(i.id),children:[g(i.hostname),i.ip_address?` · ${i.ip_address}`:"",i.sector_name?` (${g(i.sector_name)})`:""]},i.id))},s.unitName))]}),e.jsxs("select",{"aria-label":"Filtrar trilha por operador","data-audit-actor-select":"true",value:Se,onChange:s=>Ft(s.target.value),style:{maxWidth:230},children:[e.jsxs("option",{value:"ALL",children:["Todos os operadores (",Oe.length,")"]}),Oe.map(s=>e.jsxs("option",{value:s.key,children:[g(s.name),s.is_deleted?" (conta removida)":""]},s.key))]})]}),e.jsxs(ha,{children:[e.jsxs("span",{className:"date-grp",children:[e.jsx("label",{htmlFor:"audit-date-from",children:"De:"}),e.jsx("input",{id:"audit-date-from",type:"date","data-audit-date-from":"true",value:me,onChange:s=>{Qe(s.target.value),Ze("CUSTOM")}})]}),e.jsxs("span",{className:"date-grp",children:[e.jsx("label",{htmlFor:"audit-date-to",children:"Até:"}),e.jsx("input",{id:"audit-date-to",type:"date","data-audit-date-to":"true",value:pe,onChange:s=>{Je(s.target.value),Ze("CUSTOM")}})]}),e.jsx(ma,{role:"group","aria-label":"Atalhos de período da auditoria",children:[{key:"ALL",label:"Tudo"},{key:"TODAY",label:"Hoje"},{key:"7D",label:"7d"},{key:"30D",label:"30d"}].map(s=>e.jsx(pa,{type:"button","data-audit-date-preset":s.key,$active:ms===s.key,onClick:()=>ps(s.key),children:s.label},s.key))}),e.jsx(na,{role:"tablist","aria-label":"Filtrar categoria de auditoria",children:[{key:"ALL",label:"Todos"},{key:"REMOTE",label:"Acesso remoto"},{key:"TASKS",label:"Tarefas remotas"},{key:"SECURITY",label:"Segurança"},{key:"USERS",label:"Usuários"},{key:"INFRA",label:"Infraestrutura"}].map(s=>{const i=Ee?Number(Ee[s.key]||0):null;return e.jsxs(la,{type:"button","data-audit-category":s.key,$active:_===s.key,onClick:()=>U(s.key),children:[e.jsx("span",{children:s.label}),i!==null&&e.jsxs(xa,{children:[" (",i,")"]})]},s.key)})})]}),ue&&e.jsxs(rs,{$valid:!!ue.valid,"data-audit-chain-result":String(!!ue.valid),children:[e.jsxs("span",{children:[ue.valid?"✓ Cadeia íntegra: ":"✕ Alerta de integridade: ",ue.broken_reason,ue.legacy_unsealed_count>0?` · ${ue.legacy_unsealed_count} registro(s) legado(s) pré-cadeia`:""]}),e.jsxs("span",{className:"cb-meta",children:[ue.chain_head_hash&&e.jsxs("span",{children:["Selo final: ",String(ue.chain_head_hash).slice(0,16),"…"]}),e.jsx(ze,{type:"button",onClick:()=>et(null),title:"Ocultar aviso",children:e.jsx(Nt,{size:11})})]})]}),Wt&&e.jsxs(rs,{$valid:!0,"data-audit-export-toast":"true",children:[e.jsxs("span",{children:["✓ ",Wt]}),e.jsx(ze,{type:"button",onClick:()=>tt(""),children:e.jsx(Nt,{size:11})})]}),ee&&e.jsxs(da,{"data-audit-machine-banner":"true",children:[e.jsxs("div",{className:"amb-info",children:[e.jsx("span",{className:"amb-ico",children:e.jsx(Dt,{size:15})}),e.jsx("span",{children:"Filtrando auditoria da estação:"}),e.jsx("span",{className:"amb-host",children:g(ee.hostname)}),ee.ip_address&&e.jsxs(ls,{children:["LAN ",ee.ip_address]}),(ee.unit_name||ee.sector_name)&&e.jsxs("span",{className:"amb-meta",children:["· ",g(ee.unit_name||""),ee.sector_name?` · ${g(ee.sector_name)}`:""]})]}),e.jsxs("div",{className:"amb-actions",children:[yt&&W&&e.jsxs(ze,{type:"button","data-audit-open-in-map":"true",onClick:()=>W(yt),title:"Voltar para esta estação no Mapa 3D",children:[e.jsx(Rt,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}),e.jsxs(ze,{type:"button","data-audit-clear-machine":"true",onClick:()=>{S("ALL"),Pe(null)},title:"Remover filtro de estação e ver todos os computadores",children:[e.jsx(Nt,{size:12}),e.jsx("span",{children:"Ver todos os PCs"})]})]})]}),E&&e.jsx("div",{style:{padding:"10px 14px",borderRadius:8,background:"#FEF2F2",border:"1px solid #FECACA",color:"#991B1B",fontSize:"0.8rem",fontWeight:600},children:E}),e.jsxs(os,{children:[e.jsx(is,{children:$e?e.jsx($t,{children:"Carregando trilha de auditoria..."}):re.length===0?e.jsx($t,{children:"Nenhum evento de auditoria corresponde ao filtro."}):e.jsxs(ns,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Evento"}),e.jsx("th",{children:"Operador"}),e.jsx("th",{children:"Estação / IP (LAN)"}),e.jsx("th",{title:"IP público da internet (NAT) visto pelo servidor VPS na nuvem",children:"Origem (WAN)"}),e.jsx("th",{children:"Detalhes"})]})}),e.jsx("tbody",{children:re.map(s=>{const i=xt(s.action_type),c=pt[s.action_type],m=Lt(s.details_json),j=ut(s,Me),R=It(s.ip_address),X=_a(R),u=s.machine_hostname||(m==null?void 0:m.hostname)||"—";return e.jsxs("tr",{"data-audit-row-id":s.id,children:[e.jsx("td",{className:"mono",children:wt(s.created_at)}),e.jsxs("td",{children:[e.jsx(At,{$bg:i.bg,$color:i.color,children:e.jsx("span",{children:c||s.action_type})}),c&&e.jsx("div",{className:"sub mono",style:{fontSize:"0.66rem"},children:s.action_type})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:g(s.user_name||(m==null?void 0:m.operator_name)||"Sistema / Agente")}),s.user_email&&e.jsx("div",{className:"sub",children:s.user_email})]}),e.jsxs("td",{children:[s.machine_id?e.jsx(ca,{type:"button","data-audit-filter-host":s.machine_id,title:`Filtrar trilha somente por ${u}`,onClick:()=>S(String(s.machine_id)),children:u}):e.jsx("div",{className:"mono",style:{fontWeight:600},children:u}),j&&e.jsxs(ls,{"data-audit-lan-ip":j,title:"IP local (LAN) da estação monitorada",children:["LAN ",j]})]}),e.jsxs("td",{title:"IP público de saída da internet (NAT) visto pelo servidor VPS na nuvem",children:[e.jsx("div",{className:"mono","data-audit-wan-ip":R,children:R}),X&&e.jsx(ga,{children:X})]}),e.jsxs("td",{style:{maxWidth:"360px",fontSize:"0.74rem",color:"#5B655F"},children:[e.jsx("div",{children:g(gt(s.details_json,s.action_type))}),b&&(s.action_type==="REMOTE_SESSION_STARTED"||s.action_type==="REMOTE_SESSION_ENDED")&&s.has_recording&&s.recording_session_uuid&&e.jsx("div",{style:{marginTop:6},children:e.jsxs(ze,{type:"button","data-audit-watch-recording":s.recording_session_uuid,onClick:()=>Vt(s.recording_session_uuid),title:s.recording_media_format==="MP4"?"Assistir vídeo MP4 H.264 criptografado AES-256-GCM":`Assistir gravação criptografada AES-256-GCM (${s.recording_frame_count||0} quadros)`,children:[e.jsx(vs,{size:11}),e.jsx("span",{children:s.recording_media_format==="MP4"?"Assistir vídeo (MP4)":`Assistir gravação (${s.recording_frame_count||0}q)`})]})}),b&&s.action_type==="REMOTE_SESSION_ENDED"&&s.recording_status==="EXPIRED_PURGED"&&e.jsx("div",{className:"sub",style:{fontSize:"0.66rem",color:"#64748B"},children:"Gravação expurgada (selo SHA-256 preservado)"})]})]},s.id)})})]})}),!$e&&(re.length>0||A>0)&&e.jsxs(ua,{"data-audit-footer":"true",children:[e.jsxs("div",{className:"footer-meta",children:[e.jsxs("span",{children:["Exibindo ",e.jsx("span",{className:"cat-count",children:re.length})," de"," ",e.jsx("span",{className:"cat-count",children:Math.max(A,re.length)})," ","registro(s)"]}),e.jsx("span",{children:"·"}),e.jsx("span",{children:"Histórico completo consultado no servidor"})]}),B&&e.jsx(qe,{type:"button","data-audit-load-more":"true",disabled:ke,onClick:()=>ge({silent:!1,append:!0,offset:I.length}),children:e.jsx("span",{children:ke?"Carregando...":`Carregar mais (+${Math.min(Yt,Math.max(1,A-I.length))})`})})]})]})]}),b&&Ht&&e.jsx(As,{token:t,sessionUuid:Ht,onClose:()=>{Vt(null),ge({silent:!0,append:!1,offset:0})}})]})}export{ya as MonitoringAuditView};
