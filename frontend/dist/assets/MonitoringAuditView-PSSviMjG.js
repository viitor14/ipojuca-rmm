import{r as l,A as ze,j as e,a5 as _s,n as rs,f as u,Z as bs,H as Ys,I as Ks,E as fs,l as qs,m as Xs,B as ms,N as ps,h,a6 as zs,a7 as us,a8 as Zs,G as Js,a2 as Bs,a9 as Us,Y as js,P as Qs,aa as et}from"./index-CoaXDj7q.js";import{R as st}from"./RemoteRecordingPlayerModal-Bol9hF2G.js";const tt=h.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,at=h.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,rt=h.div`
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
`,ot=h.div`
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
`,As=h.div`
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
`,He=h.button`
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
`,$s=h.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,de=h.div`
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
`,Ve=h.div`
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
`,nt=h.div`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 16px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,Ce=h.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  overflow: hidden;
  display: flex;
  flex-direction: column;
`,Ye=h.div`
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
`,is=h.div`
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,it=h.div`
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
`,ws=h.div`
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
`,ks=h.div`
  overflow-x: auto;
`,Rs=h.table`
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
`,Ie=h.span`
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
`,lt=h.div`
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
`,dt={DESKTOP:"Desktop",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",LAPTOP:"Notebook",SERVER:"Servidor",PRINTER:"Impressora",SWITCH:"Switch",ROUTER:"Roteador",ACCESS_POINT:"Wi-Fi AP",UPS:"Nobreak",OTHER:"Rede"},ct={SENSOR_BATTERY:"Sensor bateria",CALIBRATED:"Calibrado",HARDWARE_MODEL:"Modelo hardware",OFFLINE:"Desligado"},ht={BALANCED:"Equilibrado",HIGH_PERFORMANCE:"Alto Desempenho",POWER_SAVER:"Economia",ULTIMATE:"Desempenho Máx.",UNKNOWN:"—"};function z(s,o=2){return Number(s||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:o,maximumFractionDigits:o})}function P(s,o=1){return Number(s||0).toLocaleString("pt-BR",{minimumFractionDigits:o,maximumFractionDigits:o})}function ae(s){const o=Number(s||0);return o>=1e3?`${P(o/1e3,2)} kW`:`${P(o,0)} W`}function mt(s){let o=String(s??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(o)&&(o=`'${o}`),`"${o.replace(/"/g,'""')}"`}function pt(s){return s.asset_type==="MACHINE"?e.jsx(zs,{size:14}):s.device_type==="PRINTER"?e.jsx(us,{size:14}):s.device_type==="SWITCH"?e.jsx(Zs,{size:14}):s.device_type==="ROUTER"||s.device_type==="ACCESS_POINT"?e.jsx(Js,{size:14}):s.device_type==="UPS"?e.jsx(rs,{size:14}):e.jsx(_s,{size:14})}function ut({token:s,units:o=[],currentUser:r,energySyncNonce:L=0,onOpenMachineInMap:k,onOpenEnergySettings:d,onOpenPowerSchedules:_}){var _e,be,fe,n,f,Q,Y;const[m,X]=l.useState("REAL"),[$,ee]=l.useState(30),[se,W]=l.useState("ALL"),[ce,j]=l.useState("ALL"),[te,S]=l.useState(""),[R,Z]=l.useState("COST"),[v,oe]=l.useState(null),[V,x]=l.useState(!0),[ne,xe]=l.useState(""),he=(r==null?void 0:r.role)==="ADMIN_N2",Se=l.useCallback(async()=>{if(s){xe("");try{const t=await ze.getEnergyOverview(s,{days:$,unitId:se!=="ALL"?Number(se):null,assetScope:ce});oe(t)}catch(t){xe(t.message||"Falha ao carregar telemetria de energia.")}finally{x(!1)}}},[s,$,se,ce]);l.useEffect(()=>{Se()},[Se,L]);const D=(v==null?void 0:v.real_consumption)||{},B=(v==null?void 0:v.installed_capacity)||{},T=(v==null?void 0:v.settings)||{},J=(v==null?void 0:v.by_unit)||[],U=(v==null?void 0:v.time_series)||[],O=l.useMemo(()=>{const t=[...J];return m==="INSTALLED"?t.sort((y,C)=>C.installed_month_brl-y.installed_month_brl||C.installed_watts-y.installed_watts):t.sort((y,C)=>C.period_cost_brl-y.period_cost_brl||C.live_watts-y.live_watts)},[J,m]),me=l.useMemo(()=>{const t=[...(v==null?void 0:v.top_consumers)||[]],y=te.trim().toLowerCase(),C=y?t.filter(b=>[b.name,b.subtitle,b.unit_name,b.sector_name,b.cpu_model,b.inferred_chassis].map(F=>String(F||"").toLowerCase()).join(" ").includes(y)):t;return m==="INSTALLED"?C.sort((b,F)=>R==="WATTS"?F.installed_watts-b.installed_watts:F.installed_month_brl-b.installed_month_brl||F.installed_watts-b.installed_watts):C.sort((b,F)=>R==="WATTS"?F.live_watts-b.live_watts||F.period_cost_brl-b.period_cost_brl:F.period_cost_brl-b.period_cost_brl||F.live_watts-b.live_watts)},[v,te,R,m]),ye=()=>{if(!v)return;const t=m==="INSTALLED"?["Unidade","Bairro","Regime","PCs","Ativos Rede","Potencia Instalada (W)","kWh/Hora","R$/Hora","kWh/Dia","R$/Dia","kWh/Mes","R$/Mes"]:["Unidade","Bairro","Regime","Online/Total PCs","Potencia Agora (W)",`Consumo ${$}d (kWh)`,`Custo ${$}d (R$)`,"Fora Expediente (kWh)","Fora Expediente (R$)"],y=O.map(E=>{var ie,$e,Re,je;return m==="INSTALLED"?[u(E.unit_name),u(E.neighborhood),E.is_24h?"24h":`${(ie=E.schedule)==null?void 0:ie.work_start_hour}h-${($e=E.schedule)==null?void 0:$e.work_end_hour}h`,E.total_machines,E.total_network_devices,E.installed_watts,E.installed_hour_kwh,E.installed_hour_brl,E.installed_day_kwh,E.installed_day_brl,E.installed_month_kwh,E.installed_month_brl]:[u(E.unit_name),u(E.neighborhood),E.is_24h?"24h":`${(Re=E.schedule)==null?void 0:Re.work_start_hour}h-${(je=E.schedule)==null?void 0:je.work_end_hour}h`,`${E.online_machines}/${E.total_machines}`,E.live_watts,E.period_kwh,E.period_cost_brl,E.after_hours_kwh,E.after_hours_cost_brl]}),C="\uFEFF"+[t,...y].map(E=>E.map(mt).join(";")).join(`\r
`),b=new Blob([C],{type:"text/csv;charset=utf-8;"}),F=URL.createObjectURL(b),I=document.createElement("a");I.href=F,I.download=`pulso-energia-${m.toLowerCase()}-${$}d.csv`,I.click(),URL.revokeObjectURL(F)},pe=Math.max(.01,...U.map(t=>Number(t.total_kwh||0))),ge=Math.max(.01,...O.map(t=>m==="INSTALLED"?Number(t.installed_month_brl||0):Number(t.period_cost_brl||0)||Number(t.live_watts||0)));return e.jsxs(tt,{"data-energy-view":"true",children:[e.jsxs(at,{children:[e.jsxs(rt,{role:"tablist","aria-label":"Modo de cálculo de energia",children:[e.jsxs("button",{type:"button","data-energy-mode":"REAL",className:m==="REAL"?"active":"",onClick:()=>X("REAL"),children:[e.jsx(_s,{size:14})," Consumo real (ligados)"]}),e.jsxs("button",{type:"button","data-energy-mode":"INSTALLED",className:m==="INSTALLED"?"active":"",onClick:()=>X("INSTALLED"),children:[e.jsx(rs,{size:14})," Projeção por frota (hora / dia / mês)"]})]}),e.jsxs(ot,{children:[m==="REAL"&&e.jsx(As,{children:[{d:1,label:"24h"},{d:7,label:"7 dias"},{d:30,label:"30 dias"}].map(t=>e.jsx("button",{type:"button",className:$===t.d?"active":"",onClick:()=>ee(t.d),children:t.label},t.d))}),e.jsxs("select",{"aria-label":"Filtrar consumo por unidade",value:se,onChange:t=>W(t.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",o.length,")"]}),o.map(t=>e.jsx("option",{value:String(t.id),children:u(t.name)},t.id))]}),e.jsxs("select",{"aria-label":"Filtrar tipo de equipamento","data-energy-scope-select":"true",value:ce,onChange:t=>j(t.target.value),children:[e.jsx("option",{value:"ALL",children:"PCs + Ativos de Rede"}),e.jsx("option",{value:"MACHINES",children:"Somente PCs (com agente)"}),e.jsx("option",{value:"NETWORK",children:"Somente Impressoras e Rede"})]}),e.jsxs(He,{type:"button",onClick:ye,disabled:!v,children:[e.jsx(bs,{size:13})," CSV"]}),he&&d&&e.jsxs(He,{type:"button",onClick:d,"data-energy-open-settings":"true",children:[e.jsx(Ys,{size:13})," Tarifa (",z(T.effective_tariff_brl||1.125,3),"/kWh)"]}),he&&_&&e.jsxs(He,{type:"button",onClick:_,"data-energy-open-shutdown":"true",children:[e.jsx(Ks,{size:13})," Desligamento auto"]}),e.jsx(He,{type:"button",onClick:Se,title:"Atualizar dados de energia",children:e.jsx(fs,{size:13})})]})]}),ne&&e.jsx(Ve,{$tone:"warn",children:e.jsx("span",{children:ne})}),V&&!v?e.jsx(Ce,{children:e.jsx(is,{children:e.jsx("span",{style:{fontSize:"0.82rem",color:"#64748B"},children:"Calculando telemetria energética das unidades..."})})}):e.jsxs(e.Fragment,{children:[m==="REAL"?e.jsxs($s,{"data-energy-kpis":"REAL",children:[e.jsxs(de,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Potência agora"]}),e.jsx("span",{className:"k-val",children:ae(D.live_watts)}),e.jsxs("span",{className:"k-sub",children:[D.online_assets_count||0," ativo(s) ligado(s) · PCs ",ae(D.live_machines_watts)," · Rede ",ae(D.live_network_watts)]})]}),e.jsxs(de,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Consumo real (",$===1?"24h":`${$}d`,")"]}),e.jsxs("span",{className:"k-val",children:[P(D.period_kwh,2)," kWh"]}),e.jsxs("span",{className:"k-sub",children:["Projeção mensal: ~",P(D.projected_month_kwh,1)," kWh/mês"]})]}),e.jsxs(de,{$dot:"#1F7A54",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo estimado (",$===1?"24h":`${$}d`,")"]}),e.jsx("span",{className:"k-val",children:z(D.period_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[T.city_name||"Ipojuca - PE"," · ",z(T.effective_tariff_brl||1.125,3),"/kWh"]})]}),e.jsxs(de,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Fora do expediente"]}),e.jsx("span",{className:"k-val",children:z(D.after_hours_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[P(D.after_hours_kwh,2)," kWh (",P(D.after_hours_pct,1),"% do consumo)"]})]}),e.jsxs(de,{$dot:"#475569",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," CO₂ & Eficiência"]}),e.jsxs("span",{className:"k-val",children:[P(D.co2_kg,2)," kg"]}),e.jsx("span",{className:"k-sub",children:D.high_performance_count>0?`${D.high_performance_count} PC(s) em Alto Desempenho`:"Planos de energia monitorados"})]})]}):e.jsxs($s,{"data-energy-kpis":"INSTALLED",children:[e.jsxs(de,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Potência da frota"]}),e.jsx("span",{className:"k-val",children:ae(B.total_installed_watts)}),e.jsxs("span",{className:"k-sub",children:[B.total_assets||0," equipamento(s) (",B.machines_count||0," PCs · ",B.network_devices_count||0," rede)"]})]}),e.jsxs(de,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por hora"]}),e.jsx("span",{className:"k-val",children:z((_e=B.per_hour)==null?void 0:_e.cost_brl,3)}),e.jsxs("span",{className:"k-sub",children:[P((be=B.per_hour)==null?void 0:be.kwh,3)," kWh/hora (todos em operação)"]})]}),e.jsxs(de,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por dia"]}),e.jsx("span",{className:"k-val",children:z((fe=B.per_day)==null?void 0:fe.cost_brl)}),e.jsxs("span",{className:"k-sub",children:[P((n=B.per_day)==null?void 0:n.kwh,2)," kWh/dia (conforme expediente de cada unidade)"]})]}),e.jsxs(de,{$dot:"#0F766E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por mês"]}),e.jsx("span",{className:"k-val",children:z((f=B.per_month)==null?void 0:f.cost_brl)}),e.jsxs("span",{className:"k-sub",children:[P((Q=B.per_month)==null?void 0:Q.kwh,1)," kWh/mês · ",T.utility_provider||"Neoenergia PE"]})]}),e.jsxs(de,{$dot:"#475569",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Pegada mensal estimada"]}),e.jsxs("span",{className:"k-val",children:[P((Y=B.per_month)==null?void 0:Y.co2_kg,1)," kg"]}),e.jsx("span",{className:"k-sub",children:"CO₂ eq./mês (matriz elétrica Brasil · SIN)"})]})]}),m==="REAL"?D.after_hours_cost_brl>0?e.jsxs(Ve,{$tone:"warn",children:[e.jsxs("span",{children:[e.jsx(qs,{size:14,style:{verticalAlign:"middle",marginRight:6}}),e.jsx("strong",{children:"Oportunidade de economia:"})," desligando estações ociosas fora do expediente (",T.work_start_hour,"h–",T.work_end_hour,"h), a rede pode economizar aproximadamente"," ",e.jsxs("strong",{children:[z(D.estimated_monthly_savings_brl),"/mês"]})," (",P(D.after_hours_kwh*($===30?1:30/$),1)," kWh/mês)."]}),e.jsx("span",{style:{fontSize:"0.71rem",opacity:.9},children:"Unidades 24h e switches/roteadores não entram como desperdício."})]}):e.jsx(Ve,{$tone:"ok",children:e.jsxs("span",{children:[e.jsx(Xs,{size:14,style:{verticalAlign:"middle",marginRight:6}}),e.jsx("strong",{children:"Medição real ativa (amostragem minuto a minuto):"})," soma kWh apenas enquanto cada equipamento permanece ligado (`ONLINE`). Quer simular o orçamento total mesmo com equipamentos desligados? Alterne para"," ",e.jsx("strong",{children:"Projeção por frota (hora / dia / mês)"})," acima."]})}):e.jsx(Ve,{$tone:"ok",children:e.jsxs("span",{children:[e.jsx("strong",{children:"Modo Projeção por Frota Cadastrada:"})," calcula o consumo por ",e.jsx("strong",{children:"hora, dia e mês"})," considerando todos os equipamentos cadastrados em cada unidade — ",e.jsx("strong",{children:"mesmo que estejam desligados agora"})," (PCs/impressoras pelo expediente da unidade; switches, roteadores e APs em regime 24h)."]})}),e.jsxs(nt,{children:[e.jsxs(Ce,{children:[e.jsx(Ye,{children:e.jsxs("div",{children:[e.jsx("h3",{children:m==="REAL"?`Curva de consumo real (${$===1?"últimas 24h":`últimos ${$} dias`})`:"Custo mensal projetado por unidade (R$/mês)"}),e.jsx("span",{className:"sub",children:m==="REAL"?"Separação automática entre expediente e consumo fora do horário":"Baseado na quantidade e perfil de hardware cadastrado em cada unidade"})]})}),e.jsx(is,{children:m==="REAL"?U.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B",padding:"18px 0"},children:"Aguardando as primeiras amostras horárias das máquinas online. O acumulador registra o consumo a cada 60 segundos automaticamente."}):e.jsxs(it,{children:[e.jsx("div",{className:"bars",children:U.slice(-24).map(t=>{const y=Math.max(4,Math.round(t.total_kwh/pe*100)),C=t.total_kwh>0?t.after_hours_kwh/t.total_kwh*y:0,b=Math.max(0,y-C);return e.jsxs("div",{className:"col",title:`${t.label}: ${P(t.total_kwh,3)} kWh (${z(t.cost_brl)}) · Expediente: ${P(t.work_kwh,3)} kWh · Fora: ${P(t.after_hours_kwh,3)} kWh`,children:[C>.5&&e.jsx("div",{className:"seg-after",style:{height:`${C}%`}}),b>.5&&e.jsx("div",{className:"seg-work",style:{height:`${b}%`}})]},t.key)})}),e.jsx("div",{className:"labels",children:U.slice(-24).map((t,y,C)=>e.jsx("span",{className:"lbl",children:C.length<=12||y%2===0?t.label:""},t.key))}),e.jsxs("div",{className:"legend",children:[e.jsxs("span",{children:[e.jsx("span",{className:"dot",style:{background:"#2D6A4F"}}),"Horário de expediente"]}),e.jsxs("span",{children:[e.jsx("span",{className:"dot",style:{background:"#D97706"}}),"Fora do expediente"]})]})]}):O.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma unidade cadastrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:O.slice(0,8).map(t=>{const y=Math.max(4,Math.round(t.installed_month_brl/ge*100));return e.jsxs(ws,{children:[e.jsxs("div",{className:"top",children:[e.jsxs("span",{className:"u-name",children:[u(t.unit_name),t.is_24h?" (24h)":""]}),e.jsxs("span",{className:"u-val",children:[z(t.installed_month_brl),"/mês"]})]}),e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill-work",style:{width:`${y}%`}})}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[t.total_machines," PC(s) · ",t.total_network_devices," rede · ",ae(t.installed_watts)]}),e.jsxs("span",{children:[z(t.installed_hour_brl,3),"/h · ",z(t.installed_day_brl),"/dia"]})]})]},t.unit_id)})})})]}),e.jsxs(Ce,{children:[e.jsx(Ye,{children:e.jsxs("div",{children:[e.jsx("h3",{children:m==="REAL"?"Unidades que mais consomem (real)":"Distribuição por unidade (hora / dia / mês)"}),e.jsxs("span",{className:"sub",children:["Tarifa base: ",z(T.effective_tariff_brl||1.125,3),"/kWh (",T.city_name||"Ipojuca - PE",")"]})]})}),e.jsx(is,{children:O.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma unidade encontrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:O.slice(0,7).map(t=>{const y=m==="INSTALLED"?t.installed_month_brl:t.period_cost_brl>0?t.period_cost_brl:t.live_watts,C=Math.max(3,Math.round(y/ge*100)),b=m==="REAL"&&t.period_kwh>0?t.after_hours_kwh/t.period_kwh:0,F=Math.max(0,C*(1-b)),I=Math.max(0,C*b),E=m==="INSTALLED"?t.top_installed_consumer:t.top_consumer;return e.jsxs(ws,{children:[e.jsxs("div",{className:"top",children:[e.jsxs("span",{className:"u-name",children:[u(t.unit_name),t.is_24h&&e.jsx(Ie,{$bg:"rgba(29,78,216,0.1)",$fg:"#1D4ED8",style:{marginLeft:6},children:"24h"})]}),e.jsx("span",{className:"u-val",children:m==="INSTALLED"?`${P(t.installed_month_kwh,1)} kWh/mês`:t.period_cost_brl>0?`${z(t.period_cost_brl)} (${P(t.period_kwh,2)} kWh)`:`${ae(t.live_watts)} agora`})]}),e.jsxs("div",{className:"track",children:[e.jsx("div",{className:"fill-work",style:{width:`${F}%`}}),I>.5&&e.jsx("div",{className:"fill-after",style:{width:`${I}%`}})]}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[u(t.neighborhood)," ·"," ",m==="INSTALLED"?`${t.total_machines} PC(s) + ${t.total_network_devices} rede`:`${t.online_machines}/${t.total_machines} PCs ligados · ${ae(t.live_watts)}`]}),e.jsx("span",{children:E?`Maior: ${E.name}`:"Sem equipamentos"})]})]},t.unit_id)})})})]})]}),e.jsxs(Ce,{"data-energy-units-table":"true",children:[e.jsx(Ye,{children:e.jsxs("div",{children:[e.jsx("h3",{children:"Detalhamento energético por unidade"}),e.jsx("span",{className:"sub",children:m==="INSTALLED"?"Projeção de custo por hora, dia e mês com todos os equipamentos cadastrados na unidade":`Medição real acumulada nos últimos ${$===1?"24h":`${$} dias`} + potência atual ligada`})]})}),e.jsx(ks,{children:e.jsxs(Rs,{children:[e.jsx("thead",{children:m==="INSTALLED"?e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade / Bairro"}),e.jsx("th",{children:"Frota cadastrada"}),e.jsx("th",{children:"Regime"}),e.jsx("th",{className:"num",children:"Potência instalada"}),e.jsx("th",{className:"num",children:"Por hora"}),e.jsx("th",{className:"num",children:"Por dia"}),e.jsx("th",{className:"num",children:"Por mês"}),e.jsx("th",{children:"Maior consumidor"})]}):e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade / Bairro"}),e.jsx("th",{children:"Ligados agora"}),e.jsx("th",{className:"num",children:"Potência agora"}),e.jsxs("th",{className:"num",children:["Consumo (",$===1?"24h":`${$}d`,")"]}),e.jsxs("th",{className:"num",children:["Custo (",$===1?"24h":`${$}d`,")"]}),e.jsx("th",{className:"num",children:"Fora expediente"}),e.jsx("th",{children:"Maior consumidor"})]})}),e.jsx("tbody",{children:O.map(t=>{var C,b,F;const y=m==="INSTALLED"?t.top_installed_consumer:t.top_consumer;return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:u(t.unit_name)}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:u(t.neighborhood)})]}),m==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsxs("td",{children:[e.jsx("strong",{children:t.total_machines})," PC(s) · ",e.jsx("strong",{children:t.total_network_devices})," rede"]}),e.jsx("td",{children:e.jsx(Ie,{$bg:t.is_24h?"rgba(29,78,216,0.1)":"rgba(45,106,79,0.1)",$fg:t.is_24h?"#1D4ED8":"#166534",children:t.is_24h?"24h · 30d/mês":`${(C=t.schedule)==null?void 0:C.work_start_hour}h–${(b=t.schedule)==null?void 0:b.work_end_hour}h (${(F=t.schedule)==null?void 0:F.days_per_month}d/mês)`})}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:ae(t.installed_watts)})}),e.jsxs("td",{className:"num",children:[e.jsx("div",{children:z(t.installed_hour_brl,3)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[P(t.installed_hour_kwh,3)," kWh"]})]}),e.jsxs("td",{className:"num",children:[e.jsx("div",{children:z(t.installed_day_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[P(t.installed_day_kwh,2)," kWh"]})]}),e.jsxs("td",{className:"num",children:[e.jsx("strong",{style:{color:"#166534"},children:z(t.installed_month_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[P(t.installed_month_kwh,1)," kWh"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("td",{children:[e.jsx("strong",{children:t.online_machines}),"/",t.total_machines," PCs ·"," ",e.jsx("strong",{children:t.online_network_devices}),"/",t.total_network_devices," rede"]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:ae(t.live_watts)})}),e.jsxs("td",{className:"num",children:[P(t.period_kwh,2)," kWh"]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:z(t.period_cost_brl)})}),e.jsxs("td",{className:"num",children:[e.jsx("span",{style:{color:t.after_hours_cost_brl>0?"#B45309":"#64748B",fontWeight:600},children:z(t.after_hours_cost_brl)}),t.after_hours_pct>0&&e.jsxs("div",{style:{fontSize:"0.67rem",color:"#B45309"},children:[P(t.after_hours_pct,1),"%"]})]})]}),e.jsx("td",{children:y?e.jsxs("span",{style:{fontSize:"0.74rem",fontWeight:600},children:[y.name," ",e.jsxs("span",{style:{fontFamily:"monospace",color:"#64748B",fontWeight:500},children:["(",ae(m==="INSTALLED"?y.installed_watts:y.live_watts),")"]})]}):e.jsx("span",{style:{color:"#94A3B8"},children:"—"})})]},t.unit_id)})})]})})]}),e.jsxs(Ce,{"data-energy-consumers-table":"true",children:[e.jsxs(Ye,{children:[e.jsxs("div",{children:[e.jsxs("h3",{children:["Equipamentos que mais consomem energia (",me.length,")"]}),e.jsx("span",{className:"sub",children:"Identifique quais computadores, impressoras ou switches mais puxam potência e pesam na fatura"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[e.jsxs(lt,{children:[e.jsx("span",{className:"ico",children:e.jsx(ms,{size:13})}),e.jsx("input",{type:"text",placeholder:"Buscar máquina, CPU, unidade ou ativo...",value:te,onChange:t=>S(t.target.value)})]}),e.jsxs(As,{children:[e.jsx("button",{type:"button",className:R==="COST"?"active":"",onClick:()=>Z("COST"),children:"Maior custo"}),e.jsx("button",{type:"button",className:R==="WATTS"?"active":"",onClick:()=>Z("WATTS"),children:"Maior potência (W)"})]})]})]}),e.jsx(ks,{children:me.length===0?e.jsx("div",{style:{padding:28,textAlign:"center",fontSize:"0.8rem",color:"#64748B"},children:"Nenhum equipamento encontrado para os filtros aplicados."}):e.jsxs(Rs,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Equipamento / Hardware"}),e.jsx("th",{children:"Unidade & Setor"}),e.jsx("th",{children:"Perfil & Origem"}),e.jsx("th",{className:"num",children:m==="INSTALLED"?"Potência típica":"Potência agora"}),m==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsx("th",{className:"num",children:"Por hora"}),e.jsx("th",{className:"num",children:"Por dia"}),e.jsx("th",{className:"num",children:"Por mês"})]}):e.jsxs(e.Fragment,{children:[e.jsxs("th",{className:"num",children:["Consumo (",$===1?"24h":`${$}d`,")"]}),e.jsxs("th",{className:"num",children:["Custo (",$===1?"24h":`${$}d`,")"]}),e.jsx("th",{className:"num",children:"Fora expediente"})]})]})}),e.jsx("tbody",{children:me.slice(0,40).map(t=>{const y=t.asset_type==="MACHINE"&&k,C=t.power_plan==="HIGH_PERFORMANCE"||t.power_plan==="ULTIMATE";return e.jsxs("tr",{className:y?"clickable":"",onClick:()=>{y&&k(t.asset_id)},children:[e.jsx("td",{children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:9},children:[e.jsx("span",{style:{width:28,height:28,borderRadius:7,background:t.is_online?"rgba(45,106,79,0.1)":"rgba(100,116,139,0.1)",color:t.is_online?"#2D6A4F":"#64748B",display:"inline-flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:pt(t)}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontWeight:700,display:"flex",alignItems:"center",gap:6},children:[e.jsx("span",{children:t.name}),e.jsx(Ie,{$bg:t.is_online?"rgba(31,122,84,0.11)":"rgba(100,116,139,0.12)",$fg:t.is_online?"#166534":"#475569",children:t.is_online?"Ligado":"Desligado"})]}),e.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[t.subtitle||"—",t.cpu_tdp_watts?` · TDP ${t.cpu_tdp_watts}W`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:u(t.unit_name)}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B",display:"flex",alignItems:"center",gap:3},children:t.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(ps,{size:10})," ",u(t.sector_name)]}):"—"})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",gap:5,flexWrap:"wrap"},children:[e.jsx(Ie,{$bg:"rgba(30,36,32,0.06)",$fg:"#334155",children:dt[t.inferred_chassis]||t.inferred_chassis}),C&&e.jsx(Ie,{$bg:"rgba(217,119,6,0.14)",$fg:"#92400E",title:"Plano Windows em Alto Desempenho consome mais em ociosidade",children:ht[t.power_plan]})]}),e.jsx("div",{style:{fontSize:"0.68rem",color:"#64748B",marginTop:2},children:ct[t.estimation_source]||t.estimation_source})]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:ae(m==="INSTALLED"?t.installed_watts:t.live_watts)})}),m==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsx("td",{className:"num",children:z(t.installed_hour_brl,3)}),e.jsx("td",{className:"num",children:z(t.installed_day_brl)}),e.jsxs("td",{className:"num",children:[e.jsx("strong",{style:{color:"#166534"},children:z(t.installed_month_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[P(t.installed_month_kwh,1)," kWh"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("td",{className:"num",children:[e.jsxs("div",{children:[P(t.period_kwh,2)," kWh"]}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[P(t.online_hours,1),"h ligado"]})]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:z(t.period_cost_brl)})}),e.jsx("td",{className:"num",children:e.jsx("span",{style:{color:t.after_hours_cost_brl>0?"#B45309":"#64748B",fontWeight:600},children:z(t.after_hours_cost_brl)})})]})]},`${t.asset_type}-${t.asset_id}`)})})]})})]})]})]})}const xt=h.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,gt=h.section`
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
`,_t=h.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,bt=h.div`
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
`,ft=h.div`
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
`,jt=h.button`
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
`,Ts=h.button`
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
`,Et=h.div`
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
`,Nt=h.button`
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
`,St=h.div`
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
`,yt=h.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Ke=h.div`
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
`,Le=h.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  overflow: hidden;
`,qe=h.div`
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
`,Pe=h.div`
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Ds=h.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
  gap: 10px;
`,Ne=h.div`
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
`,vt=h.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`,Oe=h.div`
  width: 100%;
  overflow-x: auto;
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: 8px;
`,Me=h.table`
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
`,At=h.span`
  display: inline-block;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 700;
  margin: 0 4px 3px 0;
  background: ${({$tone:s})=>s==="crit"?"rgba(200, 30, 30, 0.11)":"rgba(217, 119, 6, 0.13)"};
  color: ${({$tone:s})=>s==="crit"?"#991B1B":"#92400E"};
`,$t=h.div`
  padding: 9px 13px;
  border-radius: 7px;
  font-size: 0.77rem;
  font-weight: 600;
  background: ${({$err:s})=>s?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.10)"};
  color: ${({$err:s})=>s?"#991B1B":"#166534"};
  border: 1px solid ${({$err:s})=>s?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,wt=[{key:"SLA",label:"1. SLA & Disponibilidade"},{key:"ENERGY",label:"2. Consumo de Energia"},{key:"PRINTING",label:"3. Auditoria de Impressões (LGPD)"},{key:"INVENTORY",label:"4. Inventário Crítico & Produtividade TI"}];function G(s,o=2){return Number(s||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:o,maximumFractionDigits:o})}function re(s,o=1){return Number(s||0).toLocaleString("pt-BR",{minimumFractionDigits:o,maximumFractionDigits:o})}function as(s){if(!s)return"—";const o=new Date(s);return Number.isNaN(o.getTime())?String(s):o.toLocaleDateString("pt-BR",{timeZone:"America/Recife"})}function Fs(s){if(!s)return"—";const o=new Date(s);return Number.isNaN(o.getTime())?String(s):o.toLocaleString("pt-BR",{timeZone:"America/Recife"})}function w(s){return String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const kt={PRINTER:"Impressora",SWITCH:"Switch",ROUTER:"Roteador",ACCESS_POINT:"Access Point",UPS:"Nobreak",OTHER:"Rede"};function Ws(s){return s.asset_type==="MACHINE"?js(s.inferred_chassis||s.chassis_type||"DESKTOP"):kt[String(s.device_type||"").toUpperCase()]||"Rede"}function Rt(s,o){var Z,v,oe,V;const r=new Set(o),L=s.sla||{},k=s.energy||{},d=s.printing||{},_=s.inventory_support||{},m=_.chassis_breakdown||{},$=(s.by_unit_consolidated||[]).map(x=>`<tr>
        <td><strong>${w(u(x.unit_name))}</strong></td>
        <td>${w(u(x.neighborhood))}</td>
        <td class="num">${x.online_machines}/${x.total_machines}</td>
        <td class="num">${x.desktops_count||0}D · ${x.laptops_count||0}NB${x.other_chassis_count?` · ${x.other_chassis_count}O`:""}</td>
        <td class="num">${x.online_network_devices}/${x.total_network_devices}</td>
        <td class="num">${re(x.availability_pct,1)}%</td>
        <td class="num">${w(G(x.energy_real_brl))}</td>
        <td class="num">${w(G(x.energy_installed_month_brl))}</td>
        <td class="num">${Number(x.printed_pages||0).toLocaleString("pt-BR")}</td>
        <td class="num">${x.open_alerts}</td>
      </tr>`).join(""),ee=r.has("SLA")?`<section class="block">
        <h2>1. SLA, Disponibilidade e Consolidado por Unidade</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Disponibilidade Geral</span><strong>${re(L.overall_availability_pct,1)}%</strong></div>
          <div class="kpi"><span>Frota (Desktop × Notebook)</span><strong>${m.desktops||0} Desk · ${m.laptops||0} Note</strong></div>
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
          <tbody>${$||'<tr><td colspan="10">Sem unidades no filtro.</td></tr>'}</tbody>
        </table>
      </section>`:"",se=(k.top_consumers||[]).slice(0,12).map(x=>`<tr>
        <td><strong>${w(u(x.name))}</strong></td>
        <td>${w(u(x.unit_name))}</td>
        <td>${w(Ws(x))}</td>
        <td class="num">${Math.round(Number(x.live_watts||0))} W</td>
        <td class="num">${re(x.period_kwh,2)} kWh</td>
        <td class="num">${w(G(x.period_cost_brl))}</td>
      </tr>`).join(""),W=r.has("ENERGY")?`<section class="block">
        <h2>2. Consumo de Energia Elétrica (${w(k.city_name||"Ipojuca - PE")} · ${w(k.utility_provider||"Neoenergia Pernambuco")})</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Consumo Real (Ligados)</span><strong>${re(k.real_kwh,2)} kWh (${w(G(k.real_cost_brl))})</strong></div>
          <div class="kpi"><span>Fora do Expediente</span><strong>${w(G(k.after_hours_cost_brl))}</strong></div>
          <div class="kpi"><span>Frota Instalada (Dia / Mês)</span><strong>${w(G(k.installed_day_brl))} / ${w(G(k.installed_month_brl))}</strong></div>
          <div class="kpi"><span>Tarifa Efetiva / CO₂</span><strong>${w(G(k.effective_tariff_brl,3))}/kWh · ${re(k.co2_kg,2)} kg</strong></div>
        </div>
        <table>
          <thead><tr><th>Equipamento</th><th>Unidade</th><th>Tipo</th><th class="num">Potência</th><th class="num">kWh Período</th><th class="num">Custo Real</th></tr></thead>
          <tbody>${se||'<tr><td colspan="6">Sem registros energéticos no período.</td></tr>'}</tbody>
        </table>
      </section>`:"",ce=(d.by_printer||[]).slice(0,15).map(x=>`<tr>
        <td><strong>${w(u(x.name))}</strong></td>
        <td>${w(u(x.unit_name))}</td>
        <td>${w(x.address)}</td>
        <td class="num">${x.min_toner_pct!==null&&x.min_toner_pct!==void 0?`${x.min_toner_pct}%`:"—"}</td>
        <td class="num">${x.jobs_count}</td>
        <td class="num"><strong>${Number(x.pages_total||0).toLocaleString("pt-BR")}</strong></td>
      </tr>`).join(""),j=(d.by_user||[]).slice(0,15).map(x=>`<tr>
        <td><strong>${w(x.user_name)}</strong></td>
        <td>${w((x.machines||[]).join(", ")||"—")}</td>
        <td class="num">${x.jobs_count}</td>
        <td class="num"><strong>${Number(x.pages_total||0).toLocaleString("pt-BR")}</strong></td>
      </tr>`).join(""),te=r.has("PRINTING")?`<section class="block">
        <h2>3. Auditoria de Impressões (LGPD — Sem Coleta de Nomes de Documentos)</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Total de Páginas</span><strong>${Number(d.total_pages||0).toLocaleString("pt-BR")}</strong></div>
          <div class="kpi"><span>Trabalhos Impressos</span><strong>${Number(d.total_jobs||0).toLocaleString("pt-BR")}</strong></div>
          <div class="kpi"><span>Usuários Auditados</span><strong>${d.unique_users||0}</strong></div>
          <div class="kpi"><span>Falhas de Impressão</span><strong>${d.total_errors||0}</strong></div>
        </div>
        <h3>Por Impressora</h3>
        <table>
          <thead><tr><th>Impressora</th><th>Unidade</th><th>Endereço</th><th class="num">Toner Mín.</th><th class="num">Trabalhos</th><th class="num">Páginas</th></tr></thead>
          <tbody>${ce||'<tr><td colspan="6">Sem impressões auditadas no período.</td></tr>'}</tbody>
        </table>
        <h3>Por Usuário</h3>
        <table>
          <thead><tr><th>Usuário</th><th>Estações</th><th class="num">Trabalhos</th><th class="num">Páginas</th></tr></thead>
          <tbody>${j||'<tr><td colspan="4">Sem impressões por usuário no período.</td></tr>'}</tbody>
        </table>
      </section>`:"",S=(_.critical_machines||[]).slice(0,20).map(x=>`<tr>
        <td><strong>${w(x.hostname)}</strong></td>
        <td>${w(x.chassis_label||js(x.chassis_type))}</td>
        <td>${w(u(x.unit_name))}</td>
        <td class="num">${x.ram_gb} GB</td>
        <td class="num">${x.disk_usage_pct}%</td>
        <td>${w((x.hardware_flags||[]).join(" · "))}</td>
      </tr>`).join(""),R=r.has("INVENTORY")?`<section class="block">
        <h2>4. Inventário Crítico &amp; Produtividade da Equipe de TI</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Composição da Frota</span><strong>${m.desktops||0} Desktops · ${m.laptops||0} Notebooks</strong></div>
          <div class="kpi"><span>Acessos Remotos / Tarefas / Chat</span><strong>${_.remote_sessions_count||0} / ${_.remote_tasks_count||0} / ${_.chat_messages_count||0}</strong></div>
          <div class="kpi"><span>Desligamentos Auto / Adiamentos</span><strong>${_.auto_shutdowns_count||0} / ${_.user_defers_count||0}</strong></div>
          <div class="kpi"><span>Estações com Alerta Hardware</span><strong>${_.critical_hardware_count||0}</strong></div>
        </div>
        <table>
          <thead><tr><th>Estação</th><th>Tipo</th><th>Unidade</th><th class="num">RAM</th><th class="num">Disco</th><th>Pontos de Atenção</th></tr></thead>
          <tbody>${S||'<tr><td colspan="6">Nenhuma estação com hardware crítico detectado.</td></tr>'}</tbody>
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
      <div class="sub">Prefeitura do Ipojuca · Secretaria Municipal de Saúde · Escopo: <strong>${w(u((Z=s.filters)==null?void 0:Z.scope_label))}</strong></div>
    </div>
    <div class="meta">
      <div><strong>Período:</strong> ${w((v=s.period)==null?void 0:v.label)} (${w(as((oe=s.period)==null?void 0:oe.start_iso))} a ${w(as((V=s.period)==null?void 0:V.end_iso))})</div>
      <div><strong>Emitido em:</strong> ${w(Fs(s.generated_at))}</div>
      <div><strong>Responsável:</strong> ${w(s.generated_by)}</div>
    </div>
  </header>
  ${ee}
  ${W}
  ${te}
  ${R}
  <footer>
    <span>Documento institucional gerado pelo Pulso RMM · Conformidade LGPD (sem coleta de conteúdo/títulos de documentos).</span>
    <span>Prefeitura do Ipojuca - PE</span>
  </footer>
</body>
</html>`}function Tt({token:s,units:o=[]}){var ye,pe,ge,_e,be,fe;const[r,L]=l.useState("30D"),[k,d]=l.useState(""),[_,m]=l.useState(""),[X,$]=l.useState("ALL"),[ee,se]=l.useState("ALL"),[W,ce]=l.useState(["SLA","ENERGY","PRINTING","INVENTORY"]),[j,te]=l.useState(null),[S,R]=l.useState(!0),[Z,v]=l.useState(!1),[oe,V]=l.useState(null),x=l.useMemo(()=>{const n=new Set;for(const f of o)f.neighborhood&&n.add(u(f.neighborhood));return[...n].sort((f,Q)=>f.localeCompare(Q,"pt-BR"))},[o]),ne=l.useMemo(()=>X==="ALL"?o:o.filter(n=>u(n.neighborhood||"").toLowerCase()===X.toLowerCase()),[o,X]),xe=l.useCallback(async()=>{if(s){R(!0),V(null);try{const n=await ze.getExecutiveReport(s,{preset:r,startDate:r==="CUSTOM"?k:null,endDate:r==="CUSTOM"?_:null,unitId:ee,neighborhood:X});te(n)}catch(n){V({err:!0,text:n.message||"Falha ao consolidar relatório executivo."})}finally{R(!1)}}},[s,r,k,_,ee,X]);l.useEffect(()=>{r==="CUSTOM"&&(!k||!_)||xe()},[xe,r,k,_]);function he(n){ce(f=>f.includes(n)?f.length===1?f:f.filter(Q=>Q!==n):[...f,n])}async function Se(){if(!(!s||Z)){v(!0),V(null);try{const{blob:n,filename:f}=await ze.downloadExecutiveReportXlsx(s,{preset:r,startDate:r==="CUSTOM"?k:null,endDate:r==="CUSTOM"?_:null,unitId:ee,neighborhood:X,sections:W}),Q=window.URL.createObjectURL(n),Y=document.createElement("a");Y.href=Q,Y.download=f,document.body.appendChild(Y),Y.click(),Y.remove(),setTimeout(()=>window.URL.revokeObjectURL(Q),5e3),V({err:!1,text:`Planilha Excel (${f}) gerada e registrada na trilha de auditoria.`})}catch(n){V({err:!0,text:n.message||"Falha ao exportar Excel (.xlsx)."})}finally{v(!1)}}}async function D(){var Q,Y;if(!j)return;V(null);try{await ze.auditExecutiveReportExport(s,{format:"PDF",preset:((Q=j.period)==null?void 0:Q.preset)||r,scope:((Y=j.filters)==null?void 0:Y.scope_label)||"Rede completa",sections:W})}catch{}const n=Rt(j,W),f=window.open("","_blank","width=960,height=760");if(!f){V({err:!0,text:"Permita pop-ups no navegador para abrir a visualização de impressão PDF A4."});return}f.document.open(),f.document.write(n),f.document.close(),f.focus(),setTimeout(()=>{try{f.print()}catch{}},350),V({err:!1,text:"Relatório A4 institucional pronto para salvar em PDF (registrado em auditoria)."})}const B=(j==null?void 0:j.sla)||{},T=(j==null?void 0:j.energy)||{},J=(j==null?void 0:j.printing)||{},U=(j==null?void 0:j.inventory_support)||{},O=U.chassis_breakdown||{},me=(j==null?void 0:j.by_unit_consolidated)||[];return e.jsxs(xt,{"data-executive-reports":"true",children:[e.jsxs(gt,{children:[e.jsxs(_t,{children:[e.jsxs(bt,{children:[e.jsxs("label",{children:["Período",e.jsxs("select",{"data-report-filter":"preset",value:r,onChange:n=>L(n.target.value),children:[e.jsx("option",{value:"TODAY",children:"Últimas 24 horas"}),e.jsx("option",{value:"7D",children:"Últimos 7 dias"}),e.jsx("option",{value:"30D",children:"Últimos 30 dias"}),e.jsx("option",{value:"CURRENT_MONTH",children:"Mês atual"}),e.jsx("option",{value:"PREVIOUS_MONTH",children:"Mês anterior"}),e.jsx("option",{value:"CUSTOM",children:"Personalizado"})]})]}),r==="CUSTOM"&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Data inicial",e.jsx("input",{type:"date",value:k,onChange:n=>d(n.target.value)})]}),e.jsxs("label",{children:["Data final",e.jsx("input",{type:"date",value:_,onChange:n=>m(n.target.value)})]})]}),e.jsxs("label",{children:["Bairro / Distrito",e.jsxs("select",{"data-report-filter":"neighborhood",value:X,onChange:n=>{$(n.target.value),se("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todos os bairros"}),x.map(n=>e.jsx("option",{value:n,children:n},n))]})]}),e.jsxs("label",{children:["Unidade de saúde",e.jsxs("select",{"data-report-filter":"unit",value:ee,onChange:n=>se(n.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",ne.length,")"]}),ne.map(n=>e.jsx("option",{value:n.id,children:u(n.name)},n.id))]})]})]}),e.jsxs(ft,{children:[e.jsx(Ts,{type:"button",onClick:xe,disabled:S,title:"Recarregar relatório",children:e.jsx(fs,{size:14})}),e.jsxs(Ts,{type:"button","data-report-export":"PDF",disabled:!j||S,onClick:D,children:[e.jsx(us,{size:14}),e.jsx("span",{children:"Exportar PDF (A4)"})]}),e.jsxs(jt,{type:"button","data-report-export":"XLSX",disabled:!j||S||Z,onClick:Se,children:[e.jsx(bs,{size:14}),e.jsx("span",{children:Z?"Gerando Excel...":"Exportar Excel (.xlsx)"})]})]})]}),e.jsxs(Et,{children:[e.jsx("span",{className:"sec-title",children:"Seções incluídas no relatório:"}),wt.map(n=>{const f=W.includes(n.key);return e.jsxs(Nt,{type:"button","data-report-section":n.key,$active:f,onClick:()=>he(n.key),children:[e.jsx("span",{children:f?"✓":"+"}),e.jsx("span",{children:n.label})]},n.key)})]})]}),oe&&e.jsx($t,{$err:oe.err,children:oe.text}),S&&!j?e.jsx(Le,{children:e.jsx(Pe,{children:e.jsx("span",{style:{fontSize:"0.82rem",color:"#64748B"},children:"Consolidando indicadores executivos da Secretaria de Saúde..."})})}):j?e.jsxs(e.Fragment,{children:[e.jsxs(St,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:["Relatório Executivo — ",u((ye=j.filters)==null?void 0:ye.scope_label)]}),e.jsxs("p",{children:["Período: ",e.jsx("strong",{children:(pe=j.period)==null?void 0:pe.label})," (",as((ge=j.period)==null?void 0:ge.start_iso)," a"," ",as((_e=j.period)==null?void 0:_e.end_iso),") · ",((be=j.filters)==null?void 0:be.units_count)||0," unidade(s) consolidada(s)"]})]}),e.jsxs("div",{className:"meta-right",children:[e.jsxs("span",{children:["Emitido por ",e.jsx("strong",{children:u(j.generated_by)})]}),e.jsx("span",{children:Fs(j.generated_at)})]})]}),e.jsxs(yt,{children:[e.jsxs(Ke,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Disponibilidade Geral"]}),e.jsxs("span",{className:"k-val",children:[re(B.overall_availability_pct,1),"%"]}),e.jsxs("span",{className:"k-sub",children:[O.desktops||0," Desk · ",O.laptops||0," Note · ",B.online_network_devices||0,"/",B.total_network_devices||0," Rede"]})]}),e.jsxs(Ke,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Energia Real / Frota Mês"]}),e.jsx("span",{className:"k-val",children:G(T.real_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[re(T.real_kwh,1)," kWh · Frota: ",G(T.installed_month_brl),"/mês"]})]}),e.jsxs(Ke,{$dot:"#7C3AED",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Páginas Impressas (LGPD)"]}),e.jsx("span",{className:"k-val",children:Number(J.total_pages||0).toLocaleString("pt-BR")}),e.jsxs("span",{className:"k-sub",children:[J.total_jobs||0," trabalho(s) · ",J.unique_users||0," usuário(s)"]})]}),e.jsxs(Ke,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Produtividade TI & Críticos"]}),e.jsx("span",{className:"k-val",children:(U.remote_sessions_count||0)+(U.remote_tasks_count||0)+(U.chat_messages_count||0)}),e.jsxs("span",{className:"k-sub",children:[U.critical_hardware_count||0," estação(ões) com alerta de hardware"]})]})]}),W.includes("SLA")&&e.jsxs(Le,{"data-report-preview":"SLA",children:[e.jsxs(qe,{children:[e.jsxs("h3",{children:[e.jsx(_s,{size:15})," 1. SLA, Disponibilidade e Consolidado por Unidade"]}),e.jsxs("span",{className:"tag",children:[B.open_alerts||0," alerta(s) aberto(s) · ",B.inactive_24h_count||0," inativo(s) >24h"]})]}),e.jsx(Pe,{children:e.jsx(Oe,{children:e.jsxs(Me,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade de saúde"}),e.jsx("th",{children:"Bairro"}),e.jsx("th",{className:"num",children:"PCs Online"}),e.jsx("th",{className:"num",children:"Desk / Note"}),e.jsx("th",{className:"num",children:"Rede Online"}),e.jsx("th",{className:"num",children:"Disp."}),e.jsx("th",{className:"num",children:"Energia Real"}),e.jsx("th",{className:"num",children:"Frota / Mês"}),e.jsx("th",{className:"num",children:"Páginas"}),e.jsx("th",{className:"num",children:"Alertas"})]})}),e.jsx("tbody",{children:me.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:10,style:{textAlign:"center",color:"#64748B",padding:18},children:"Nenhuma unidade encontrada para o filtro selecionado."})}):me.map(n=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:u(n.unit_name)}),e.jsx("td",{style:{color:"#64748B"},children:u(n.neighborhood)}),e.jsxs("td",{className:"num",children:[n.online_machines,"/",n.total_machines]}),e.jsxs("td",{className:"num",children:[n.desktops_count||0,"D · ",n.laptops_count||0,"NB",n.other_chassis_count?` · ${n.other_chassis_count}O`:""]}),e.jsxs("td",{className:"num",children:[n.online_network_devices,"/",n.total_network_devices]}),e.jsxs("td",{className:"num",style:{fontWeight:700,color:n.availability_pct>=90?"#166534":"#B45309"},children:[re(n.availability_pct,1),"%"]}),e.jsx("td",{className:"num",children:G(n.energy_real_brl)}),e.jsx("td",{className:"num",children:G(n.energy_installed_month_brl)}),e.jsx("td",{className:"num",children:Number(n.printed_pages||0).toLocaleString("pt-BR")}),e.jsx("td",{className:"num",children:n.open_alerts})]},n.unit_id))})]})})})]}),W.includes("ENERGY")&&e.jsxs(Le,{"data-report-preview":"ENERGY",children:[e.jsxs(qe,{children:[e.jsxs("h3",{children:[e.jsx(rs,{size:15})," 2. Consumo de Energia Elétrica (Real + Projeção da Frota Instalada)"]}),e.jsxs("span",{className:"tag",children:[u(T.city_name)," · ",G(T.effective_tariff_brl,3),"/kWh"]})]}),e.jsxs(Pe,{children:[e.jsxs(Ds,{children:[e.jsxs(Ne,{children:[e.jsx("span",{className:"ms-lbl",children:"Potência Instantânea"}),e.jsxs("strong",{className:"ms-val",children:[Math.round(Number(T.live_watts||0))," W"]}),e.jsx("span",{className:"ms-hint",children:"Equipamentos online agora"})]}),e.jsxs(Ne,{children:[e.jsxs("span",{className:"ms-lbl",children:["Consumo Real (",(fe=j.period)==null?void 0:fe.label,")"]}),e.jsx("strong",{className:"ms-val",children:G(T.real_cost_brl)}),e.jsxs("span",{className:"ms-hint",children:[re(T.real_kwh,2)," kWh · ",re(T.co2_kg,2)," kg CO₂"]})]}),e.jsxs(Ne,{children:[e.jsx("span",{className:"ms-lbl",children:"Gasto Fora do Expediente"}),e.jsx("strong",{className:"ms-val",children:G(T.after_hours_cost_brl)}),e.jsxs("span",{className:"ms-hint",children:["Economia potencial: ",G(T.estimated_monthly_savings_brl),"/mês"]})]}),e.jsxs(Ne,{children:[e.jsx("span",{className:"ms-lbl",children:"Frota Instalada (Hora / Dia / Mês)"}),e.jsxs("strong",{className:"ms-val",children:[G(T.installed_month_brl),"/mês"]}),e.jsxs("span",{className:"ms-hint",children:[G(T.installed_hour_brl),"/h · ",G(T.installed_day_brl),"/dia"]})]})]}),(T.top_consumers||[]).length>0&&e.jsx(Oe,{children:e.jsxs(Me,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Top Consumidores (PCs e Ativos de Rede)"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{children:"Categoria"}),e.jsx("th",{className:"num",children:"Potência"}),e.jsx("th",{className:"num",children:"kWh Período"}),e.jsx("th",{className:"num",children:"Custo Real"})]})}),e.jsx("tbody",{children:T.top_consumers.slice(0,10).map((n,f)=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:u(n.name)}),e.jsx("td",{style:{color:"#64748B"},children:u(n.unit_name)}),e.jsx("td",{children:Ws(n)}),e.jsxs("td",{className:"num",children:[Math.round(Number(n.live_watts||0))," W"]}),e.jsx("td",{className:"num",children:re(n.period_kwh,2)}),e.jsx("td",{className:"num",style:{fontWeight:700},children:G(n.period_cost_brl)})]},`${n.asset_type}-${n.id||f}`))})]})})]})]}),W.includes("PRINTING")&&e.jsxs(Le,{"data-report-preview":"PRINTING",children:[e.jsxs(qe,{children:[e.jsxs("h3",{children:[e.jsx(us,{size:15})," 3. Auditoria de Impressões por Impressora e Usuário"]}),e.jsxs("span",{className:"tag",children:[e.jsx(Bs,{size:11,style:{verticalAlign:"middle",marginRight:4}}),"LGPD · Sem coleta de títulos de documentos"]})]}),e.jsx(Pe,{children:e.jsxs(vt,{children:[e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:"0.75rem",fontWeight:700,marginBottom:6,color:"#475569"},children:["Ranking por Impressora (",(J.by_printer||[]).length,")"]}),e.jsx(Oe,{children:e.jsxs(Me,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Impressora"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{className:"num",children:"Toner"}),e.jsx("th",{className:"num",children:"Páginas"})]})}),e.jsx("tbody",{children:(J.by_printer||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:4,style:{textAlign:"center",color:"#64748B",padding:14},children:"Sem impressões registradas no período."})}):J.by_printer.slice(0,10).map((n,f)=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:u(n.name)}),e.jsx("td",{style:{color:"#64748B"},children:u(n.unit_name)}),e.jsx("td",{className:"num",children:n.min_toner_pct!==null&&n.min_toner_pct!==void 0?`${n.min_toner_pct}%`:"—"}),e.jsx("td",{className:"num",style:{fontWeight:700},children:Number(n.pages_total||0).toLocaleString("pt-BR")})]},`${n.device_id||n.name}-${f}`))})]})})]}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:"0.75rem",fontWeight:700,marginBottom:6,color:"#475569"},children:["Ranking por Usuário (",(J.by_user||[]).length,")"]}),e.jsx(Oe,{children:e.jsxs(Me,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Usuário"}),e.jsx("th",{children:"Estações"}),e.jsx("th",{className:"num",children:"Trab."}),e.jsx("th",{className:"num",children:"Páginas"})]})}),e.jsx("tbody",{children:(J.by_user||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:4,style:{textAlign:"center",color:"#64748B",padding:14},children:"Sem usuários auditados no período."})}):J.by_user.slice(0,10).map(n=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:n.user_name}),e.jsx("td",{style:{color:"#64748B"},children:(n.machines||[]).join(", ")||"—"}),e.jsx("td",{className:"num",children:n.jobs_count}),e.jsx("td",{className:"num",style:{fontWeight:700},children:Number(n.pages_total||0).toLocaleString("pt-BR")})]},n.user_name))})]})})]})]})})]}),W.includes("INVENTORY")&&e.jsxs(Le,{"data-report-preview":"INVENTORY",children:[e.jsxs(qe,{children:[e.jsxs("h3",{children:[e.jsx(zs,{size:15})," 4. Inventário Crítico & Produtividade da Equipe de TI"]}),e.jsxs("span",{className:"tag",children:[e.jsx(Us,{size:11,style:{verticalAlign:"middle",marginRight:4}}),O.desktops||0," Desktop(s) · ",O.laptops||0," Notebook(s)",(O.mini_pcs||0)+(O.all_in_ones||0)+(O.servers||0)>0?` · ${(O.mini_pcs||0)+(O.all_in_ones||0)+(O.servers||0)} outro(s)`:""]})]}),e.jsxs(Pe,{children:[e.jsxs(Ds,{children:[e.jsxs(Ne,{children:[e.jsx("span",{className:"ms-lbl",children:"Desktops × Notebooks"}),e.jsxs("strong",{className:"ms-val",children:[O.desktops||0," / ",O.laptops||0]}),e.jsxs("span",{className:"ms-hint",children:["Total: ",U.total_machines||0," estação(ões) no escopo"]})]}),e.jsxs(Ne,{children:[e.jsx("span",{className:"ms-lbl",children:"Acessos Remotos (RustDesk)"}),e.jsx("strong",{className:"ms-val",children:U.remote_sessions_count||0}),e.jsx("span",{className:"ms-hint",children:"Sessões iniciadas no período"})]}),e.jsxs(Ne,{children:[e.jsx("span",{className:"ms-lbl",children:"Tarefas Remotas / Chat TI"}),e.jsxs("strong",{className:"ms-val",children:[U.remote_tasks_count||0," / ",U.chat_messages_count||0]}),e.jsx("span",{className:"ms-hint",children:"Ações assinadas e mensagens"})]}),e.jsxs(Ne,{children:[e.jsx("span",{className:"ms-lbl",children:"Desligamentos Auto / Adiamentos"}),e.jsxs("strong",{className:"ms-val",children:[U.auto_shutdowns_count||0," / ",U.user_defers_count||0]}),e.jsx("span",{className:"ms-hint",children:"Política fora do expediente"})]})]}),e.jsx(Oe,{children:e.jsxs(Me,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsxs("th",{children:["Estações com Pontos de Atenção (",(U.critical_machines||[]).length,")"]}),e.jsx("th",{children:"Tipo"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{className:"num",children:"RAM"}),e.jsx("th",{className:"num",children:"Disco"}),e.jsx("th",{children:"Alertas de Hardware / Energia"})]})}),e.jsx("tbody",{children:(U.critical_machines||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:6,style:{textAlign:"center",color:"#166534",padding:14,fontWeight:600},children:"Nenhuma estação com disco cheio, RAM crítica ou temperatura elevada neste escopo."})}):U.critical_machines.slice(0,15).map(n=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:n.hostname}),e.jsx("td",{children:n.chassis_label||js(n.chassis_type)}),e.jsx("td",{style:{color:"#64748B"},children:u(n.unit_name)}),e.jsxs("td",{className:"num",children:[n.ram_gb," GB"]}),e.jsxs("td",{className:"num",children:[n.disk_usage_pct,"%"]}),e.jsx("td",{children:(n.hardware_flags||[]).map(f=>e.jsx(At,{$tone:f.includes("Disco")||f.includes("Temperatura")?"crit":"warn",children:f},f))})]},n.id))})]})})]})]})]}):null]})}const Dt=h.div`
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
`,Ct=h.div`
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
`,ls=h.button`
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
`,It=h.div`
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
`,Xe=h.button`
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
`,Lt=h.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Ze=h.div`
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
`,Cs=h.div`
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
`,Pt=h.div`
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
`,Ot=h.button`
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
`,Mt=h.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 10px 14px;
  border-radius: ${({theme:s})=>s.radius.md};
  border: 1px solid rgba(45, 106, 79, 0.28);
  background: rgba(45, 106, 79, 0.06);

  .amb-info {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    min-width: 0;
    font-size: 0.78rem;
    color: ${({theme:s})=>s.colors.textPrimary};
  }

  .amb-ico {
    color: ${({theme:s})=>s.colors.brandPrimary};
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
  }

  .amb-host {
    font-family: ${({theme:s})=>s.fonts.mono};
    font-weight: 700;
    color: ${({theme:s})=>s.colors.brandPrimary};
  }

  .amb-meta {
    font-size: 0.73rem;
    color: ${({theme:s})=>s.colors.textSecondary};
  }

  .amb-actions {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }
`,zt=h.button`
  border: none;
  background: transparent;
  padding: 0;
  margin: 0;
  font-family: ${({theme:s})=>s.fonts.mono};
  font-size: inherit;
  font-weight: 600;
  color: ${({theme:s})=>s.colors.textPrimary};
  cursor: pointer;
  text-align: left;

  &:hover {
    color: ${({theme:s})=>s.colors.brandPrimary};
    text-decoration: underline;
  }
`,Is=h.div`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  overflow: hidden;
`,Ls=h.div`
  width: 100%;
  overflow-x: auto;
`,Ps=h.table`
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
`,ds=h.span`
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
`,Je=h.button`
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
`,cs=h.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:s})=>s.colors.textSecondary};
  font-size: 0.82rem;
`,Bt=h.div`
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
`,Ut=h.span`
  margin-left: 5px;
  font-size: 0.68rem;
  font-weight: 700;
  opacity: 0.78;
  font-variant-numeric: tabular-nums;
`,Os=h.div`
  margin-top: 2px;
  font-family: ${({theme:s})=>s.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.69rem;
  font-weight: 600;
  color: #0f766e;
`,Ft=h.div`
  margin-top: 2px;
  font-size: 0.66rem;
  color: ${({theme:s})=>s.colors.textMuted||s.colors.textSecondary};
  white-space: nowrap;
`;function hs(s){if(!s)return"—";const o=new Date(s);return Number.isNaN(o.getTime())?"—":o.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"})}const Qe={AUTH_LOGIN_SUCCESS:"Login realizado",AUTH_LOGIN_FAILED:"Tentativa de login negada",AUTH_LOGOUT:"Logout realizado",AUTH_PASSWORD_CHANGED:"Senha própria alterada",AUTH_PASSWORD_CHANGE_FAILED:"Falha na troca de senha",USER_CREATED:"Usuário criado",USER_UPDATED:"Usuário editado",USER_PASSWORD_RESET:"Senha redefinida (Admin)",USER_DELETED:"Usuário excluído",REMOTE_SESSION_STARTED:"Acesso remoto iniciado",REMOTE_SESSION_ENDED:"Acesso remoto encerrado",REMOTE_PASSWORD_ROTATED:"Senha remota rotacionada",REMOTE_CONFIG_UPDATED:"Config. de acesso remoto atualizada",REMOTE_RECORDING_VIEWED:"Gravação remota assistida",REMOTE_RECORDING_EXPORTED:"Gravação remota exportada",REMOTE_RECORDING_VERIFIED:"Integridade SHA-256 verificada",REMOTE_RECORDING_PURGED:"Gravação expurgada (retenção)",SECURITY_BLOCKED_RECORDING_SPOOF:"Spoof de gravação bloqueado",REMOTE_TASK_DISPATCHED:"Ação remota enviada",REMOTE_TASK_RESULT:"Retorno de ação remota",REMOTE_TASK_DISPATCH_ERROR:"Erro ao despachar ação",MANUAL_TELEMETRY_REFRESH:"Coleta manual de telemetria",AGENT_OTA_UPDATE_REQUESTED:"Atualização OTA enviada",AGENT_OTA_UPDATE_ALL_REQUESTED:"Atualização OTA global",AGENT_INSTALLER_DOWNLOADED:"Instalador baixado",AGENT_AUTO_ENROLLED:"Estação cadastrada",AGENT_REBOUND:"Reassociação de hardware",AGENT_REVOKED:"Agente revogado",AGENT_UNREVOKED:"Agente reativado",AGENT_DISCONNECTED:"Agente desconectado",AGENT_AUTH_FAILED:"Auth de agente recusada",AGENT_MESSAGE_SENT:"Mensagem enviada (TI)",AGENT_MESSAGE_RECEIVED:"Mensagem recebida (PC)",AGENT_MESSAGES_ACKNOWLEDGED:"Conversa visualizada / atendida",ENDPOINT_POLICY_CREATED:"Política de bloqueio criada",ENDPOINT_POLICY_UPDATED:"Política de bloqueio atualizada",ENDPOINT_POLICY_DELETED:"Política de bloqueio removida",ENDPOINT_POLICY_ENFORCED:"Bloqueio aplicado na estação",ENDPOINT_CATEGORY_CREATED:"Categoria de sites criada",ENDPOINT_CATEGORY_UPDATED:"Categoria de sites atualizada",ENDPOINT_CATEGORY_DELETED:"Categoria de sites excluída",ENDPOINT_CATEGORY_RESET:"Categoria de sites restaurada",NETWORK_DEVICE_CREATED:"Ativo de rede cadastrado",NETWORK_DEVICE_UPDATED:"Ativo de rede atualizado",NETWORK_DEVICE_DELETED:"Ativo de rede removido",NETWORK_DEVICE_PROBE_NOW:"Teste manual de ativo de rede",NETWORK_ALERT_ACKNOWLEDGED:"Alerta de ativo reconhecido",NETWORK_DISCOVERY_REQUESTED:"Varredura de rede solicitada",NETWORK_DISCOVERY_COMPLETED:"Varredura de rede concluída",UNIT_PROBE_UPDATED:"Sonda local da unidade atualizada",MACHINE_RELOCATED:"Estação movida",MACHINE_DELETED:"Estação removida",UNIT_CREATED:"Unidade criada",UNIT_UPDATED:"Unidade editada",UNIT_DELETED:"Unidade excluída",UNIT_CORPORATE_TEMPLATE_APPLIED:"Planta empresarial (2 andares) aplicada",UNIT_LAYOUT_REORGANIZED:"Corredores da planta reorganizados",SECTOR_CREATED:"Setor criado",SECTOR_UPDATED:"Setor editado",SECTOR_DELETED:"Setor excluído",SECURITY_BLOCKED_ARBITRARY_COMMAND:"Comando livre bloqueado",SECURITY_BLOCKED_UNKNOWN_TASK:"Tarefa desconhecida bloqueada",SECURITY_BLOCKED_INSUFFICIENT_ROLE:"Ação bloqueada (RBAC)",SECURITY_BLOCKED_TASK_RESULT_SPOOF:"Spoof de tarefa bloqueado",SECURITY_BLOCKED_ACTIVE_AGENT_REBIND:"Rebind ativo bloqueado",HARDWARE_KEY_CONFLICT:"Conflito de hardware",NETWORK_DEVICE_IP_CHANGED:"IP DHCP atualizado automaticamente",ENERGY_SETTINGS_UPDATED:"Tarifa de energia atualizada",UNIT_ENERGY_SETTINGS_UPDATED:"Regime 24h/expediente da unidade atualizado",MACHINE_ENERGY_CALIBRATED:"Potência (W) da estação calibrada",MACHINE_CHASSIS_UPDATED:"Tipo de equipamento atualizado (Desktop/Notebook)",NETDEV_ENERGY_CALIBRATED:"Potência (W) do ativo calibrada",EXECUTIVE_REPORT_EXPORTED:"Relatório executivo exportado",POWER_SCHEDULE_CREATED:"Agenda de desligamento criada",POWER_SCHEDULE_UPDATED:"Agenda de desligamento atualizada",POWER_SCHEDULE_DELETED:"Agenda de desligamento removida",AGENT_POWER_SCHEDULED_SHUTDOWN:"Desligamento automático executado",AGENT_POWER_USER_DEFERRED:"Desligamento adiado pelo usuário"};function Ms(s){let o=String(s??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(o)&&(o=`'${o}`),`"${o.replace(/"/g,'""')}"`}function xs(s){if(!s)return"—";const o=String(s).split(",")[0].trim().replace(/^::ffff:/i,"");return o?o==="::1"?"127.0.0.1":o:"—"}function gs(s){if(!s)return{};if(typeof s=="object"&&!Array.isArray(s))return s;if(typeof s=="string")try{const o=JSON.parse(s);return o&&typeof o=="object"?o:{}}catch{return{}}return{}}function es(s,o){const r=gs(s==null?void 0:s.details_json),L=[s==null?void 0:s.machine_ip,r==null?void 0:r.machine_ip,s!=null&&s.machine_id?o==null?void 0:o.get(Number(s.machine_id)):null];for(const k of L){const d=xs(k);if(d&&d!=="—"&&d!=="0.0.0.0"&&d!=="127.0.0.1")return d}return null}function Wt(s){return!!(!s||s==="—"||s==="127.0.0.1"||s==="0.0.0.0"||s==="localhost"||/^10\./.test(s)||/^192\.168\./.test(s)||/^172\.(1[6-9]|2\d|3[0-1])\./.test(s))}function Gt(s){return!s||s==="—"?"":s==="127.0.0.1"?"Localhost (VPS)":Wt(s)?"Rede interna":"NAT / Internet"}function Ht(s){const o=Math.max(0,Math.round(Number(s||0)));if(o<60)return`${o}s`;const r=Math.floor(o/60),L=o%60;return r<60?`${r}m ${L}s`:`${Math.floor(r/60)}h ${r%60}m`}function ss(s=""){const o=String(s).toUpperCase();return o.startsWith("REMOTE_SESSION")||o.startsWith("REMOTE_RECORDING")||o==="REMOTE_PASSWORD_ROTATED"||o==="REMOTE_CONFIG_UPDATED"?{category:"REMOTE",color:"#0F766E",bg:"rgba(15, 118, 110, 0.12)"}:o.startsWith("SECURITY_")||o.startsWith("ENDPOINT_POLICY")||o.startsWith("ENDPOINT_CATEGORY")||o.includes("FAILED")||o.includes("REVOKED")||o.includes("CONFLICT")||o.includes("ERROR")?{category:"SECURITY",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"}:o.startsWith("REMOTE_TASK")||o.startsWith("AGENT_OTA")||o.startsWith("AGENT_POWER")||o==="MANUAL_TELEMETRY_REFRESH"||o.startsWith("AGENT_MESSAGE")?{category:"TASKS",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"}:o.startsWith("USER_")||o.startsWith("AUTH_")?{category:"USERS",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"}:{category:"INFRA",color:"#475569",bg:"rgba(100, 116, 139, 0.11)"}}function ts(s,o=""){if(!s)return"—";let r=s;if(typeof s=="string")try{r=JSON.parse(s)}catch{return s.slice(0,160)}if(typeof r!="object"||r===null)return String(r);const L=String(o||"").toUpperCase();if(L==="REMOTE_SESSION_STARTED"){const d=[];return r.rustdesk_id&&d.push(`RustDesk ID ${r.rustdesk_id}`),r.reason?d.push(`Motivo: ${r.reason}`):d.push("Acesso remoto desassistido"),(r.unit_name||r.sector_name)&&d.push([r.unit_name,r.sector_name].filter(Boolean).join(" · ")),r.session_uuid&&d.push(`Sessão ${String(r.session_uuid).slice(0,8)}`),d.join(" · ")}if(L==="REMOTE_SESSION_ENDED"){const d=[];return r.duration_seconds!==void 0&&r.duration_seconds!==null&&d.push(`Duração: ${Ht(r.duration_seconds)}`),r.ended_by==="RUSTDESK_CLOSED"?d.push("Encerrado ao fechar RustDesk"):r.ended_by==="DASHBOARD_OPERATOR"&&d.push("Encerrado pelo painel"),r.password_rotation_requested&&d.push("Rotação de senha solicitada"),(r.unit_name||r.sector_name)&&d.push([r.unit_name,r.sector_name].filter(Boolean).join(" · ")),d.join(" · ")||"Sessão remota encerrada"}if(L==="REMOTE_PASSWORD_ROTATED"){const d=[];return d.push(r.rotation_reason==="POST_SESSION"?"Nova senha aplicada após encerramento da sessão":"Nova senha criptografada aplicada na estação"),r.rustdesk_id&&d.push(`RustDesk ID ${r.rustdesk_id}`),(r.unit_name||r.sector_name)&&d.push([r.unit_name,r.sector_name].filter(Boolean).join(" · ")),(Number(r.unattended_ready)===1||r.unattended_ready===!0)&&d.push("Acesso desassistido pronto"),d.join(" · ")}if(L==="REMOTE_CONFIG_UPDATED"){const d=[];return r.server_host&&d.push(`Servidor ${r.server_host}`),r.default_access_mode&&d.push(`Modo: ${r.default_access_mode==="UNATTENDED"?"Desassistido":r.default_access_mode}`),r.recording_enabled!==void 0&&d.push(Number(r.recording_enabled)||r.recording_enabled===!0?`Gravação ativa (${r.recording_retention_days||30}d)`:"Gravação desativada"),d.push(Number(r.is_enabled)||r.is_enabled===!0?"Acesso ativo":"Acesso desativado"),d.join(" · ")}if(L==="REMOTE_RECORDING_VIEWED"){const d=["Reprodução auditada no player"];return r.session_operator_name&&d.push(`Sessão de ${r.session_operator_name}`),r.frame_count&&d.push(`${r.frame_count} quadro(s)`),r.session_uuid&&d.push(`Sessão ${String(r.session_uuid).slice(0,8)}`),d.join(" · ")}if(L==="REMOTE_RECORDING_EXPORTED"){const d=[`Exportação ${String(r.format||"webm").toUpperCase()}`];return r.frame_count&&d.push(`${r.frame_count} quadro(s)`),r.session_uuid&&d.push(`Sessão ${String(r.session_uuid).slice(0,8)}`),d.join(" · ")}if(L==="REMOTE_RECORDING_VERIFIED"){const _=[r.valid===!0||Number(r.valid)===1?"Selo SHA-256 + AES-256-GCM íntegro":"Divergência de integridade detectada"];return r.total_frames&&_.push(`${r.verified_frames||0}/${r.total_frames} quadros`),r.session_uuid&&_.push(`Sessão ${String(r.session_uuid).slice(0,8)}`),_.join(" · ")}if(L==="REMOTE_RECORDING_PURGED")return`${r.reason==="STORAGE_QUOTA_FIFO"?"Limite de armazenamento (FIFO)":"Prazo de retenção vencido"} · Metadados e selo SHA-256 preservados${r.session_uuid?` · Sessão ${String(r.session_uuid).slice(0,8)}`:""}`;if(r.task_title&&r.output_summary)return`${r.task_title} (${r.status||"OK"}): ${String(r.output_summary).slice(0,160)}`;if(r.task_title&&r.task_code)return`${r.task_title} (${r.task_code}) · ${r.task_id||""}`.replace(/\s*·\s*$/,"");const k=Object.entries(r).filter(([,d])=>d!=null&&d!=="").slice(0,5).map(([d,_])=>{const m=typeof _=="object"?JSON.stringify(_):String(_);return`${d}: ${m}`});return k.length>0?k.join(" · "):"—"}function Kt({token:s,units:o=[],allMachines:r=[],alerts:L=[],networkAlerts:k=[],currentUser:d,latestAuditEvent:_=null,auditTargetRequest:m=null,onConsumeAuditTarget:X=null,energySyncNonce:$=0,unseenAlertsCount:ee=0,onMarkAlertsSeen:se,onOpenMachineInMap:W,onOpenEnergySettings:ce,onOpenPowerSchedules:j,onRefreshFleet:te}){const S=(d==null?void 0:d.role)==="ADMIN_N2",[R,Z]=l.useState(()=>S&&(m!=null&&m.machineId)?"AUDIT":"ALERTS"),[v,oe]=l.useState(""),[V,x]=l.useState("ALL"),[ne,xe]=l.useState("ALL"),[he,Se]=l.useState("ALL"),[D,B]=l.useState([]),[T,J]=l.useState(0),[U,O]=l.useState(!1),[me,ye]=l.useState(null),[pe,ge]=l.useState(0),[_e,be]=l.useState(!1),[fe,n]=l.useState(!1),[f,Q]=l.useState(""),[Y,t]=l.useState(""),[y,C]=l.useState(""),[b,F]=l.useState("ALL"),[I,E]=l.useState(()=>S&&(m!=null&&m.machineId)?String(m.machineId):"ALL"),[ie,$e]=l.useState(()=>S&&(m!=null&&m.machineId)?m:null),[Re,je]=l.useState([]),[Es,Ns]=l.useState(null),Be=l.useRef(0),Te=l.useRef(new Set),Ss=100;l.useEffect(()=>{!S||!(m!=null&&m.machineId)||(Z("AUDIT"),E(String(m.machineId)),$e(m),F("ALL"),t(""),C(""),X==null||X())},[S,m,X]);const Gs=l.useMemo(()=>{const a=new Map;for(const c of o||[])c!=null&&c.id&&a.set(Number(c.id),u(c.name||`Unidade #${c.id}`));const i=new Map;for(const c of r||[]){if(!(c!=null&&c.id))continue;const p=a.get(Number(c.unit_id))||u(c.unit_name||"Sem unidade");i.has(p)||i.set(p,[]),i.get(p).push(c)}return Array.from(i.entries()).sort(([c],[p])=>c.localeCompare(p,"pt-BR")).map(([c,p])=>({unitName:c,machines:[...p].sort((A,N)=>String(A.hostname||"").localeCompare(String(N.hostname||""),"pt-BR"))}))},[o,r]),K=l.useMemo(()=>{if(I==="ALL")return null;const a=Number(I),i=(r||[]).find(c=>Number(c.id)===a);return i||(ie&&Number(ie.machineId)===a?{id:a,hostname:ie.hostname||`Estação #${a}`,ip_address:ie.ipAddress||"",unit_name:ie.unitName||"",sector_name:ie.sectorName||""}:{id:a,hostname:`Estação #${a}`,ip_address:"",unit_name:"",sector_name:""})},[I,r,ie]),os=l.useMemo(()=>I==="ALL"?null:(r||[]).find(a=>Number(a.id)===Number(I))||null,[I,r]);l.useEffect(()=>{const a=setTimeout(()=>{C(Y.trim())},220);return()=>clearTimeout(a)},[Y]);const we=l.useMemo(()=>{const a=new Map;for(const i of r||[])i!=null&&i.id&&(i!=null&&i.ip_address)&&a.set(Number(i.id),i.ip_address);return a},[r]),ve=d!=null&&d.id?`rmm.lastSeenAuditId.${d.id}`:"rmm.lastSeenAuditId.anon",[le,Ue]=l.useState(()=>{try{const a=window.localStorage.getItem(ve),i=Number(a);return Number.isFinite(i)&&i>0?i:null}catch{return null}});l.useEffect(()=>{try{const a=window.localStorage.getItem(ve),i=Number(a);Ue(Number.isFinite(i)&&i>0?i:null),je([])}catch{Ue(null),je([])}},[ve]);const ue=l.useMemo(()=>{const a=D.reduce((i,c)=>Math.max(i,Number(c.id||0)),0);return Math.max(a,Number(pe||0))},[D,pe]);l.useEffect(()=>{if(!(!S||ue<=0)&&le===null){Ue(ue),je([]);try{window.localStorage.setItem(ve,String(ue))}catch{}}},[S,ue,le,ve]),l.useEffect(()=>{if(!(!S||R!=="AUDIT"||ue<=0)&&(je([]),le===null||ue>le)){Ue(ue);try{window.localStorage.setItem(ve,String(ue))}catch{}}},[S,R,ue,le,ve]);const ys=l.useMemo(()=>{if(!S||R==="AUDIT"||le===null)return 0;const a=new Set;for(const i of Re)Number(i)>le&&a.add(Number(i));if(b==="ALL"&&!y&&I==="ALL")for(const i of D){const c=Number(i.id||0);c>le&&a.add(c)}return a.size>0?a.size:pe>le?1:0},[S,R,le,Re,D,b,y,I,pe]);l.useEffect(()=>{R==="ALERTS"&&ee>0&&se&&se()},[R,ee,se]);const Ae=l.useCallback(async({silent:a=!1,append:i=!1,offset:c=0}={})=>{if(!s||!S)return;const p=++Be.current;i?n(!0):a||be(!0),Q("");try{const A=I!=="ALL"?Number(I):null,N=await ze.getAuditLogs(s,{category:b,q:y,machineId:Number.isFinite(A)&&A>0?A:null,limit:Ss,offset:c});if(p!==Be.current)return;const q=Array.isArray(N==null?void 0:N.logs)?N.logs:[],g=typeof(N==null?void 0:N.total)=="number"?N.total:q.length;i?B(H=>{const De=new Set(H.map(ke=>Number(ke.id))),Ge=[...H,...q.filter(ke=>!De.has(Number(ke.id)))];return O(Ge.length<g),Ge}):a&&c===0?B(H=>{const De=new Set(q.map(ns=>Number(ns.id))),Ge=H.filter(ns=>!De.has(Number(ns.id))),ke=[...q,...Ge];return O(ke.length<g),ke}):(B(q),O(!!((N==null?void 0:N.has_more)??q.length<g))),J(g),N!=null&&N.category_counts&&ye(N.category_counts);const M=Number((N==null?void 0:N.latest_global_id)||0);M>0&&ge(H=>Math.max(H,M))}catch(A){p===Be.current&&Q((A==null?void 0:A.message)||"Não foi possível carregar a trilha de auditoria.")}finally{p===Be.current&&(i?n(!1):a||be(!1))}},[s,S,b,y,I]);l.useEffect(()=>{S&&Ae({silent:!1,append:!1,offset:0})},[S,Ae]),l.useEffect(()=>{if(!S||R!=="AUDIT")return;const a=setInterval(()=>{Ae({silent:!0,append:!1,offset:0})},1e4);return()=>clearInterval(a)},[S,R,Ae]),l.useEffect(()=>{if(!S||!_||!_.id)return;const a=Number(_.id);if(!a)return;ge(g=>Math.max(g,a));const i=I!=="ALL"?Number(I):null,c=!i||Number(_.machine_id)===i;if(!Te.current.has(a)){if(Te.current.add(a),Te.current.size>500){const g=Te.current.values().next().value;Te.current.delete(g)}if(R!=="AUDIT"&&je(g=>g.includes(a)?g:[...g,a]),c){const g=ss(_.action_type).category;ye(M=>{if(!M)return M;const H={...M,ALL:Number(M.ALL||0)+1};return g==="REMOTE"?(H.REMOTE=Number(M.REMOTE||0)+1,H.TASKS=Number(M.TASKS||0)+1):H[g]!==void 0&&(H[g]=Number(M[g]||0)+1),H})}}if(!c)return;const A=ss(_.action_type);if(!(b==="ALL"||(b==="TASKS"?A.category==="TASKS"||A.category==="REMOTE":A.category===b)))return;const q=y.toLowerCase();if(q){const g=es(_,we),M=typeof _.details_json=="string"?_.details_json:JSON.stringify(_.details_json||{});if(![_.action_type,Qe[_.action_type]||"",_.user_name,_.user_email,_.machine_hostname,g,_.ip_address,ts(_.details_json,_.action_type),M].map(De=>u(String(De||"")).toLowerCase()).join(" ").includes(q))return}B(g=>g.some(M=>Number(M.id)===a)?g:(J(M=>M+1),[_,...g]))},[S,_,R,b,y,I,we]);const Fe=l.useMemo(()=>{const a=Date.now(),i=r.map(p=>{const A=p.health_status==="OFFLINE",N=p.last_seen_at?Math.max(0,Math.floor((a-new Date(p.last_seen_at).getTime())/1e3)):0,q=Math.max(0,Math.floor(Number(p.idle_seconds||0))),g=A?N:q;return g<86400||L.some(H=>Number(H.machine_id)===Number(p.id)&&H.metric_name==="INACTIVITY_24H"&&H.status!=="RESOLVED")?null:{id:`live-inact-${p.id}`,machine_id:p.id,unit_id:p.unit_id,hostname:p.hostname,unit_name:p.unit_name||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"OPEN",message:A?`Estação sem comunicação há mais de 24h (${Math.floor(g/3600)}h).`:`Estação ligada sem interação há mais de 24h (${Math.floor(g/3600)}h).`,created_at:p.last_seen_at||new Date().toISOString()}}).filter(Boolean),c=(k||[]).map(p=>({id:`net-${p.id}`,machine_id:null,network_device_id:p.device_id,unit_id:p.unit_id,hostname:`${p.device_name||"Ativo de Rede"} (${p.device_ip||"LAN"})`,unit_name:p.unit_name||"",severity:p.severity==="OFFLINE"?"CRITICAL":p.severity||"WARNING",metric_name:p.alert_type||"NETWORK_DEVICE",status:p.status||"OPEN",message:p.message,created_at:p.opened_at||new Date().toISOString(),external_ticket_id:p.external_ticket_id||null,is_network_device:!0}));return[...i,...c,...L]},[r,L,k]),We=l.useMemo(()=>{let a=0,i=0,c=0,p=0;for(const A of Fe)A.status==="RESOLVED"?p+=1:(a+=1,A.severity==="CRITICAL"&&(i+=1),A.metric_name==="INACTIVITY_24H"&&(c+=1));return{open:a,critical:i,inactivity:c,resolved:p}},[Fe]),vs=l.useMemo(()=>{const a=v.trim().toLowerCase();return Fe.filter(i=>{if(V!=="ALL"&&i.severity!==V||ne==="OPEN"&&i.status==="RESOLVED"||ne==="RESOLVED"&&i.status!=="RESOLVED")return!1;if(he!=="ALL"){const c=r.find(A=>Number(A.id)===Number(i.machine_id)),p=i.unit_id||(c==null?void 0:c.unit_id);if(Number(p)!==Number(he))return!1}return!(a&&![i.hostname,i.unit_name,i.message,i.metric_name,i.status].map(p=>u(String(p||"")).toLowerCase()).join(" ").includes(a))})},[Fe,V,ne,he,v,r]),Ee=l.useMemo(()=>{const a=Y.trim().toLowerCase(),i=I!=="ALL"?Number(I):null;return D.filter(c=>{if(i&&Number(c.machine_id)!==i)return!1;const p=ss(c.action_type);if(b!=="ALL"){if(b==="TASKS"){if(p.category!=="TASKS"&&p.category!=="REMOTE")return!1}else if(p.category!==b)return!1}if(a){const A=es(c,we),N=typeof c.details_json=="string"?c.details_json:JSON.stringify(c.details_json||{});if(![c.action_type,Qe[c.action_type]||"",c.user_name,c.user_email,c.machine_hostname,A,c.ip_address,ts(c.details_json,c.action_type),N].map(g=>u(String(g||"")).toLowerCase()).join(" ").includes(a))return!1}return!0})},[D,b,Y,I,we]);function Hs(){const a=["Data/Hora","Evento","Codigo","Operador","Email","Estacao","IP Estacao (LAN)","IP Origem (WAN)","Detalhes"],i=Ee.map(g=>{const M=gs(g.details_json),H=es(g,we)||"";return[hs(g.created_at),Qe[g.action_type]||g.action_type,g.action_type,u(g.user_name||(M==null?void 0:M.operator_name)||"Sistema / Agente"),g.user_email||"",g.machine_hostname||(M==null?void 0:M.hostname)||"",H,xs(g.ip_address),ts(g.details_json,g.action_type)]}),c=[a.map(Ms).join(";"),...i.map(g=>g.map(Ms).join(";"))],p=new Blob([`\uFEFF${c.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),A=window.URL.createObjectURL(p),N=document.createElement("a");N.href=A;const q=K!=null&&K.hostname?`-${String(K.hostname).replace(/[^a-zA-Z0-9_-]/g,"")}`:"";N.download=`pulso-rmm-auditoria${q}-${new Date().toISOString().slice(0,10)}.csv`,document.body.appendChild(N),N.click(),N.remove(),setTimeout(()=>window.URL.revokeObjectURL(A),4e3)}function Vs(a){const i=r.find(c=>Number(c.id)===Number(a.machine_id));i&&(W==null||W(i))}return e.jsxs(Dt,{children:[e.jsxs(Ct,{children:[e.jsxs("div",{children:[e.jsx("h1",{children:"Monitoramento e auditoria"}),e.jsx("p",{children:"Acompanhamento de incidentes da frota e trilha auditável de ações remotas, acessos e segurança."})]}),e.jsxs("div",{style:{display:"inline-flex",gap:8,alignItems:"center"},children:[R==="AUDIT"&&S&&e.jsxs(ls,{type:"button",onClick:Hs,disabled:Ee.length===0,title:"Exportar trilha de auditoria filtrada em CSV",children:[e.jsx(bs,{size:14}),e.jsxs("span",{children:["Exportar CSV (",Ee.length,")"]})]}),e.jsxs(ls,{type:"button",onClick:()=>{te==null||te(),S&&Ae()},children:[e.jsx(fs,{size:14}),e.jsx("span",{children:"Atualizar"})]})]})]}),e.jsxs(It,{children:[e.jsxs(Xe,{type:"button","data-monitoring-tab":"ALERTS",$active:R==="ALERTS",onClick:()=>Z("ALERTS"),children:[e.jsx("span",{children:"Alertas da frota"}),ee>0&&e.jsx("span",{className:"t-badge","data-alerts-unseen-badge":"true",children:ee})]}),e.jsxs(Xe,{type:"button","data-monitoring-tab":"ENERGY",$active:R==="ENERGY",onClick:()=>Z("ENERGY"),children:[e.jsx(rs,{size:13}),e.jsx("span",{children:"Consumo de Energia"})]}),e.jsxs(Xe,{type:"button","data-monitoring-tab":"REPORTS",$active:R==="REPORTS",onClick:()=>Z("REPORTS"),children:[e.jsx(Us,{size:13}),e.jsx("span",{children:"Relatórios"})]}),S&&e.jsxs(Xe,{type:"button","data-monitoring-tab":"AUDIT",$active:R==="AUDIT",onClick:()=>Z("AUDIT"),children:[e.jsx("span",{children:"Trilha de auditoria"}),ys>0&&e.jsx("span",{className:"t-badge","data-audit-unseen-badge":"true",children:ys})]})]}),R==="REPORTS"?e.jsx(Tt,{token:s,units:o}):R==="ENERGY"?e.jsx(ut,{token:s,units:o,currentUser:d,energySyncNonce:$,onOpenMachineInMap:a=>{const i=r.find(c=>Number(c.id)===Number(a));i&&W&&W(i)},onOpenEnergySettings:ce,onOpenPowerSchedules:j}):R==="ALERTS"?e.jsxs(e.Fragment,{children:[e.jsxs(Lt,{children:[e.jsxs(Ze,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Alertas ativos"]}),e.jsx("span",{className:"k-val",children:We.open})]}),e.jsxs(Ze,{$color:"#C81E1E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Críticos abertos"]}),e.jsx("span",{className:"k-val",children:We.critical})]}),e.jsxs(Ze,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Inatividade >24h"]}),e.jsx("span",{className:"k-val",children:We.inactivity})]}),e.jsxs(Ze,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Resolvidos"]}),e.jsx("span",{className:"k-val",children:We.resolved})]})]}),e.jsxs(Cs,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(ms,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alertas",placeholder:"Buscar estação, unidade, métrica ou mensagem...",value:v,onChange:a=>oe(a.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por severidade",value:V,onChange:a=>x(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas severidades"}),e.jsx("option",{value:"CRITICAL",children:"Crítico"}),e.jsx("option",{value:"WARNING",children:"Atenção"})]}),e.jsxs("select",{"aria-label":"Filtrar por situação",value:ne,onChange:a=>xe(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas situações"}),e.jsx("option",{value:"OPEN",children:"Abertos"}),e.jsx("option",{value:"RESOLVED",children:"Resolvidos"})]}),e.jsxs("select",{"aria-label":"Filtrar alertas por unidade",value:he,onChange:a=>Se(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),o.map(a=>e.jsx("option",{value:String(a.id),children:u(a.name)},a.id))]})]}),e.jsx(Is,{children:e.jsx(Ls,{children:vs.length===0?e.jsx(cs,{children:"Nenhum alerta encontrado para os filtros selecionados."}):e.jsxs(Ps,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Severidade"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Ocorrência"}),e.jsx("th",{children:"Situação"}),e.jsx("th",{children:"Registro"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:vs.map(a=>{const i=a.severity==="CRITICAL",c=a.status==="RESOLVED";return e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx(ds,{$bg:i?"rgba(200,30,30,0.10)":"rgba(180,83,9,0.11)",$color:i?"#C81E1E":"#B45309",children:i?"Crítico":"Atenção"})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:u(a.hostname||`PC #${a.machine_id}`)}),e.jsx("div",{className:"sub",children:u(a.unit_name||"—")})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:500},children:u(a.message)}),e.jsxs("div",{className:"sub mono",children:[a.metric_name||"TELEMETRY",a.external_ticket_id?` · Chamado #${a.external_ticket_id}`:""]})]}),e.jsx("td",{children:e.jsx(ds,{$bg:c?"rgba(45,106,79,0.10)":"rgba(180,83,9,0.11)",$color:c?"#2D6A4F":"#B45309",children:c?"Resolvido":a.metric_name==="INACTIVITY_24H"?"Inativo >24h":a.status||"Aberto"})}),e.jsx("td",{className:"mono",children:hs(a.triggered_at||a.created_at)}),e.jsx("td",{children:a.machine_id?e.jsxs(Je,{type:"button",onClick:()=>Vs(a),title:"Abrir estação afetada no mapa",children:[e.jsx(ps,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}):"—"})]},a.id||a.incident_key)})})]})})})]}):e.jsxs(e.Fragment,{children:[e.jsxs(Cs,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(ms,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar na trilha de auditoria",placeholder:"Buscar evento, operador, estação, IP (LAN/WAN) ou detalhes...",value:Y,onChange:a=>t(a.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar trilha por computador","data-audit-machine-select":"true",value:I,onChange:a=>{const i=a.target.value;E(i),i==="ALL"&&$e(null)},style:{maxWidth:280},children:[e.jsxs("option",{value:"ALL",children:["Todos os computadores (",r.length,")"]}),I!=="ALL"&&!os&&K&&e.jsxs("option",{value:I,children:[u(K.hostname),K.ip_address?` · ${K.ip_address}`:""]}),Gs.map(a=>e.jsx("optgroup",{label:a.unitName,children:a.machines.map(i=>e.jsxs("option",{value:String(i.id),children:[u(i.hostname),i.ip_address?` · ${i.ip_address}`:"",i.sector_name?` (${u(i.sector_name)})`:""]},i.id))},a.unitName))]}),e.jsx(Pt,{role:"tablist","aria-label":"Filtrar categoria de auditoria",children:[{key:"ALL",label:"Todos"},{key:"REMOTE",label:"Acesso remoto"},{key:"TASKS",label:"Tarefas remotas"},{key:"SECURITY",label:"Segurança"},{key:"USERS",label:"Usuários"},{key:"INFRA",label:"Infraestrutura"}].map(a=>{const i=me?Number(me[a.key]||0):null;return e.jsxs(Ot,{type:"button","data-audit-category":a.key,$active:b===a.key,onClick:()=>F(a.key),children:[e.jsx("span",{children:a.label}),i!==null&&e.jsxs(Ut,{children:[" (",i,")"]})]},a.key)})})]}),K&&e.jsxs(Mt,{"data-audit-machine-banner":"true",children:[e.jsxs("div",{className:"amb-info",children:[e.jsx("span",{className:"amb-ico",children:e.jsx(Bs,{size:15})}),e.jsx("span",{children:"Filtrando auditoria da estação:"}),e.jsx("span",{className:"amb-host",children:u(K.hostname)}),K.ip_address&&e.jsxs(Os,{children:["LAN ",K.ip_address]}),(K.unit_name||K.sector_name)&&e.jsxs("span",{className:"amb-meta",children:["· ",u(K.unit_name||""),K.sector_name?` · ${u(K.sector_name)}`:""]})]}),e.jsxs("div",{className:"amb-actions",children:[os&&W&&e.jsxs(Je,{type:"button","data-audit-open-in-map":"true",onClick:()=>W(os),title:"Voltar para esta estação no Mapa 3D",children:[e.jsx(ps,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}),e.jsxs(Je,{type:"button","data-audit-clear-machine":"true",onClick:()=>{E("ALL"),$e(null)},title:"Remover filtro de estação e ver todos os computadores",children:[e.jsx(Qs,{size:12}),e.jsx("span",{children:"Ver todos os PCs"})]})]})]}),f&&e.jsx("div",{style:{padding:"10px 14px",borderRadius:8,background:"#FEF2F2",border:"1px solid #FECACA",color:"#991B1B",fontSize:"0.8rem",fontWeight:600},children:f}),e.jsxs(Is,{children:[e.jsx(Ls,{children:_e?e.jsx(cs,{children:"Carregando trilha de auditoria..."}):Ee.length===0?e.jsx(cs,{children:"Nenhum evento de auditoria corresponde ao filtro."}):e.jsxs(Ps,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Evento"}),e.jsx("th",{children:"Operador"}),e.jsx("th",{children:"Estação / IP (LAN)"}),e.jsx("th",{title:"IP público da internet (NAT) visto pelo servidor VPS na nuvem",children:"Origem (WAN)"}),e.jsx("th",{children:"Detalhes"})]})}),e.jsx("tbody",{children:Ee.map(a=>{const i=ss(a.action_type),c=Qe[a.action_type],p=gs(a.details_json),A=es(a,we),N=xs(a.ip_address),q=Gt(N),g=a.machine_hostname||(p==null?void 0:p.hostname)||"—";return e.jsxs("tr",{"data-audit-row-id":a.id,children:[e.jsx("td",{className:"mono",children:hs(a.created_at)}),e.jsxs("td",{children:[e.jsx(ds,{$bg:i.bg,$color:i.color,children:e.jsx("span",{children:c||a.action_type})}),c&&e.jsx("div",{className:"sub mono",style:{fontSize:"0.66rem"},children:a.action_type})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:u(a.user_name||(p==null?void 0:p.operator_name)||"Sistema / Agente")}),a.user_email&&e.jsx("div",{className:"sub",children:a.user_email})]}),e.jsxs("td",{children:[a.machine_id?e.jsx(zt,{type:"button","data-audit-filter-host":a.machine_id,title:`Filtrar trilha somente por ${g}`,onClick:()=>E(String(a.machine_id)),children:g}):e.jsx("div",{className:"mono",style:{fontWeight:600},children:g}),A&&e.jsxs(Os,{"data-audit-lan-ip":A,title:"IP local (LAN) da estação monitorada",children:["LAN ",A]})]}),e.jsxs("td",{title:"IP público de saída da internet (NAT) visto pelo servidor VPS na nuvem",children:[e.jsx("div",{className:"mono","data-audit-wan-ip":N,children:N}),q&&e.jsx(Ft,{children:q})]}),e.jsxs("td",{style:{maxWidth:"360px",fontSize:"0.74rem",color:"#5B655F"},children:[e.jsx("div",{children:u(ts(a.details_json,a.action_type))}),S&&(a.action_type==="REMOTE_SESSION_STARTED"||a.action_type==="REMOTE_SESSION_ENDED")&&a.has_recording&&a.recording_session_uuid&&e.jsx("div",{style:{marginTop:6},children:e.jsxs(Je,{type:"button","data-audit-watch-recording":a.recording_session_uuid,onClick:()=>Ns(a.recording_session_uuid),title:a.recording_media_format==="MP4"?"Assistir vídeo MP4 H.264 criptografado AES-256-GCM":`Assistir gravação criptografada AES-256-GCM (${a.recording_frame_count||0} quadros)`,children:[e.jsx(et,{size:11}),e.jsx("span",{children:a.recording_media_format==="MP4"?"Assistir vídeo (MP4)":`Assistir gravação (${a.recording_frame_count||0}q)`})]})}),S&&a.action_type==="REMOTE_SESSION_ENDED"&&a.recording_status==="EXPIRED_PURGED"&&e.jsx("div",{className:"sub",style:{fontSize:"0.66rem",color:"#64748B"},children:"Gravação expurgada (selo SHA-256 preservado)"})]})]},a.id)})})]})}),!_e&&(Ee.length>0||T>0)&&e.jsxs(Bt,{"data-audit-footer":"true",children:[e.jsxs("div",{className:"footer-meta",children:[e.jsxs("span",{children:["Exibindo ",e.jsx("span",{className:"cat-count",children:Ee.length})," de"," ",e.jsx("span",{className:"cat-count",children:Math.max(T,Ee.length)})," ","registro(s)"]}),e.jsx("span",{children:"·"}),e.jsx("span",{children:"Histórico completo consultado no servidor"})]}),U&&e.jsx(ls,{type:"button","data-audit-load-more":"true",disabled:fe,onClick:()=>Ae({silent:!1,append:!0,offset:D.length}),children:e.jsx("span",{children:fe?"Carregando...":`Carregar mais (+${Math.min(Ss,Math.max(1,T-D.length))})`})})]})]})]}),S&&Es&&e.jsx(st,{token:s,sessionUuid:Es,onClose:()=>{Ns(null),Ae({silent:!0,append:!1,offset:0})}})]})}export{Kt as MonitoringAuditView};
