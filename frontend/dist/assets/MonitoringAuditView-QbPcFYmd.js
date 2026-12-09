import{r as m,z as De,j as e,a3 as Pe,m as be,f,X as Oe,G as Ue,C as ze,k as Fe,l as Be,A as _e,L as We,e as c,a4 as Me,a5 as He,a6 as Ge,E as Ke}from"./index-HIT0mVEq.js";const qe=c.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Ve=c.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,Ye=c.div`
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
`,Qe=c.div`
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
`,Ne=c.div`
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
`,de=c.button`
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
`,ye=c.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,C=c.div`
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
`,se=c.div`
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
`,Je=c.div`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 16px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,V=c.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  overflow: hidden;
  display: flex;
  flex-direction: column;
`,te=c.div`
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
`,ce=c.div`
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Xe=c.div`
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
`,ve=c.div`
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
`,Ae=c.div`
  overflow-x: auto;
`,ke=c.table`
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
`,Y=c.span`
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
`,Ze=c.div`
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
`,es={DESKTOP:"Desktop",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",LAPTOP:"Notebook",SERVER:"Servidor",PRINTER:"Impressora",SWITCH:"Switch",ROUTER:"Roteador",ACCESS_POINT:"Wi-Fi AP",UPS:"Nobreak",OTHER:"Rede"},ss={SENSOR_BATTERY:"Sensor bateria",CALIBRATED:"Calibrado",HARDWARE_MODEL:"Modelo hardware",OFFLINE:"Desligado"},ts={BALANCED:"Equilibrado",HIGH_PERFORMANCE:"Alto Desempenho",POWER_SAVER:"Economia",ULTIMATE:"Desempenho Máx.",UNKNOWN:"—"};function b(s,r=2){return Number(s||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:r,maximumFractionDigits:r})}function _(s,r=1){return Number(s||0).toLocaleString("pt-BR",{minimumFractionDigits:r,maximumFractionDigits:r})}function w(s){const r=Number(s||0);return r>=1e3?`${_(r/1e3,2)} kW`:`${_(r,0)} W`}function as(s){let r=String(s??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(r)&&(r=`'${r}`),`"${r.replace(/"/g,'""')}"`}function rs(s){return s.asset_type==="MACHINE"?e.jsx(Me,{size:14}):s.device_type==="PRINTER"?e.jsx(He,{size:14}):s.device_type==="SWITCH"?e.jsx(Ge,{size:14}):s.device_type==="ROUTER"||s.device_type==="ACCESS_POINT"?e.jsx(Ke,{size:14}):s.device_type==="UPS"?e.jsx(be,{size:14}):e.jsx(Pe,{size:14})}function is({token:s,units:r=[],currentUser:N,energySyncNonce:k=0,onOpenMachineInMap:R,onOpenEnergySettings:I}){var z,Z,ee,a,i,g,o;const[l,Q]=m.useState("REAL"),[x,re]=m.useState(30),[O,y]=m.useState("ALL"),[v,G]=m.useState("ALL"),[W,ie]=m.useState(""),[$,J]=m.useState("COST"),[u,oe]=m.useState(null),[B,ne]=m.useState(!0),[U,K]=m.useState(""),le=(N==null?void 0:N.role)==="ADMIN_N2",M=m.useCallback(async()=>{if(s){K("");try{const t=await De.getEnergyOverview(s,{days:x,unitId:O!=="ALL"?Number(O):null,assetScope:v});oe(t)}catch(t){K(t.message||"Falha ao carregar telemetria de energia.")}finally{ne(!1)}}},[s,x,O,v]);m.useEffect(()=>{M()},[M,k]);const j=(u==null?void 0:u.real_consumption)||{},S=(u==null?void 0:u.installed_capacity)||{},A=(u==null?void 0:u.settings)||{},X=(u==null?void 0:u.by_unit)||[],D=(u==null?void 0:u.time_series)||[],P=m.useMemo(()=>{const t=[...X];return l==="INSTALLED"?t.sort((d,n)=>n.installed_month_brl-d.installed_month_brl||n.installed_watts-d.installed_watts):t.sort((d,n)=>n.period_cost_brl-d.period_cost_brl||n.live_watts-d.live_watts)},[X,l]),T=m.useMemo(()=>{const t=[...(u==null?void 0:u.top_consumers)||[]],d=W.trim().toLowerCase(),n=d?t.filter(p=>[p.name,p.subtitle,p.unit_name,p.sector_name,p.cpu_model,p.inferred_chassis].map(E=>String(E||"").toLowerCase()).join(" ").includes(d)):t;return l==="INSTALLED"?n.sort((p,E)=>$==="WATTS"?E.installed_watts-p.installed_watts:E.installed_month_brl-p.installed_month_brl||E.installed_watts-p.installed_watts):n.sort((p,E)=>$==="WATTS"?E.live_watts-p.live_watts||E.period_cost_brl-p.period_cost_brl:E.period_cost_brl-p.period_cost_brl||E.live_watts-p.live_watts)},[u,W,$,l]),H=()=>{if(!u)return;const t=l==="INSTALLED"?["Unidade","Bairro","Regime","PCs","Ativos Rede","Potencia Instalada (W)","kWh/Hora","R$/Hora","kWh/Dia","R$/Dia","kWh/Mes","R$/Mes"]:["Unidade","Bairro","Regime","Online/Total PCs","Potencia Agora (W)",`Consumo ${x}d (kWh)`,`Custo ${x}d (R$)`,"Fora Expediente (kWh)","Fora Expediente (R$)"],d=P.map(h=>{var fe,je,Ee,Se;return l==="INSTALLED"?[f(h.unit_name),f(h.neighborhood),h.is_24h?"24h":`${(fe=h.schedule)==null?void 0:fe.work_start_hour}h-${(je=h.schedule)==null?void 0:je.work_end_hour}h`,h.total_machines,h.total_network_devices,h.installed_watts,h.installed_hour_kwh,h.installed_hour_brl,h.installed_day_kwh,h.installed_day_brl,h.installed_month_kwh,h.installed_month_brl]:[f(h.unit_name),f(h.neighborhood),h.is_24h?"24h":`${(Ee=h.schedule)==null?void 0:Ee.work_start_hour}h-${(Se=h.schedule)==null?void 0:Se.work_end_hour}h`,`${h.online_machines}/${h.total_machines}`,h.live_watts,h.period_kwh,h.period_cost_brl,h.after_hours_kwh,h.after_hours_cost_brl]}),n="\uFEFF"+[t,...d].map(h=>h.map(as).join(";")).join(`\r
`),p=new Blob([n],{type:"text/csv;charset=utf-8;"}),E=URL.createObjectURL(p),L=document.createElement("a");L.href=E,L.download=`pulso-energia-${l.toLowerCase()}-${x}d.csv`,L.click(),URL.revokeObjectURL(E)},F=Math.max(.01,...D.map(t=>Number(t.total_kwh||0))),q=Math.max(.01,...P.map(t=>l==="INSTALLED"?Number(t.installed_month_brl||0):Number(t.period_cost_brl||0)||Number(t.live_watts||0)));return e.jsxs(qe,{"data-energy-view":"true",children:[e.jsxs(Ve,{children:[e.jsxs(Ye,{role:"tablist","aria-label":"Modo de cálculo de energia",children:[e.jsxs("button",{type:"button","data-energy-mode":"REAL",className:l==="REAL"?"active":"",onClick:()=>Q("REAL"),children:[e.jsx(Pe,{size:14})," Consumo real (ligados)"]}),e.jsxs("button",{type:"button","data-energy-mode":"INSTALLED",className:l==="INSTALLED"?"active":"",onClick:()=>Q("INSTALLED"),children:[e.jsx(be,{size:14})," Projeção por frota (hora / dia / mês)"]})]}),e.jsxs(Qe,{children:[l==="REAL"&&e.jsx(Ne,{children:[{d:1,label:"24h"},{d:7,label:"7 dias"},{d:30,label:"30 dias"}].map(t=>e.jsx("button",{type:"button",className:x===t.d?"active":"",onClick:()=>re(t.d),children:t.label},t.d))}),e.jsxs("select",{"aria-label":"Filtrar consumo por unidade",value:O,onChange:t=>y(t.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",r.length,")"]}),r.map(t=>e.jsx("option",{value:String(t.id),children:f(t.name)},t.id))]}),e.jsxs("select",{"aria-label":"Filtrar tipo de equipamento","data-energy-scope-select":"true",value:v,onChange:t=>G(t.target.value),children:[e.jsx("option",{value:"ALL",children:"PCs + Ativos de Rede"}),e.jsx("option",{value:"MACHINES",children:"Somente PCs (com agente)"}),e.jsx("option",{value:"NETWORK",children:"Somente Impressoras e Rede"})]}),e.jsxs(de,{type:"button",onClick:H,disabled:!u,children:[e.jsx(Oe,{size:13})," CSV"]}),le&&I&&e.jsxs(de,{type:"button",onClick:I,"data-energy-open-settings":"true",children:[e.jsx(Ue,{size:13})," Tarifa (",b(A.effective_tariff_brl||1.125,3),"/kWh)"]}),e.jsx(de,{type:"button",onClick:M,title:"Atualizar dados de energia",children:e.jsx(ze,{size:13})})]})]}),U&&e.jsx(se,{$tone:"warn",children:e.jsx("span",{children:U})}),B&&!u?e.jsx(V,{children:e.jsx(ce,{children:e.jsx("span",{style:{fontSize:"0.82rem",color:"#64748B"},children:"Calculando telemetria energética das unidades..."})})}):e.jsxs(e.Fragment,{children:[l==="REAL"?e.jsxs(ye,{"data-energy-kpis":"REAL",children:[e.jsxs(C,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Potência agora"]}),e.jsx("span",{className:"k-val",children:w(j.live_watts)}),e.jsxs("span",{className:"k-sub",children:[j.online_assets_count||0," ativo(s) ligado(s) · PCs ",w(j.live_machines_watts)," · Rede ",w(j.live_network_watts)]})]}),e.jsxs(C,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Consumo real (",x===1?"24h":`${x}d`,")"]}),e.jsxs("span",{className:"k-val",children:[_(j.period_kwh,2)," kWh"]}),e.jsxs("span",{className:"k-sub",children:["Projeção mensal: ~",_(j.projected_month_kwh,1)," kWh/mês"]})]}),e.jsxs(C,{$dot:"#1F7A54",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo estimado (",x===1?"24h":`${x}d`,")"]}),e.jsx("span",{className:"k-val",children:b(j.period_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[A.city_name||"Ipojuca - PE"," · ",b(A.effective_tariff_brl||1.125,3),"/kWh"]})]}),e.jsxs(C,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Fora do expediente"]}),e.jsx("span",{className:"k-val",children:b(j.after_hours_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[_(j.after_hours_kwh,2)," kWh (",_(j.after_hours_pct,1),"% do consumo)"]})]}),e.jsxs(C,{$dot:"#475569",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," CO₂ & Eficiência"]}),e.jsxs("span",{className:"k-val",children:[_(j.co2_kg,2)," kg"]}),e.jsx("span",{className:"k-sub",children:j.high_performance_count>0?`${j.high_performance_count} PC(s) em Alto Desempenho`:"Planos de energia monitorados"})]})]}):e.jsxs(ye,{"data-energy-kpis":"INSTALLED",children:[e.jsxs(C,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Potência da frota"]}),e.jsx("span",{className:"k-val",children:w(S.total_installed_watts)}),e.jsxs("span",{className:"k-sub",children:[S.total_assets||0," equipamento(s) (",S.machines_count||0," PCs · ",S.network_devices_count||0," rede)"]})]}),e.jsxs(C,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por hora"]}),e.jsx("span",{className:"k-val",children:b((z=S.per_hour)==null?void 0:z.cost_brl,3)}),e.jsxs("span",{className:"k-sub",children:[_((Z=S.per_hour)==null?void 0:Z.kwh,3)," kWh/hora (todos em operação)"]})]}),e.jsxs(C,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por dia"]}),e.jsx("span",{className:"k-val",children:b((ee=S.per_day)==null?void 0:ee.cost_brl)}),e.jsxs("span",{className:"k-sub",children:[_((a=S.per_day)==null?void 0:a.kwh,2)," kWh/dia (conforme expediente de cada unidade)"]})]}),e.jsxs(C,{$dot:"#0F766E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por mês"]}),e.jsx("span",{className:"k-val",children:b((i=S.per_month)==null?void 0:i.cost_brl)}),e.jsxs("span",{className:"k-sub",children:[_((g=S.per_month)==null?void 0:g.kwh,1)," kWh/mês · ",A.utility_provider||"Neoenergia PE"]})]}),e.jsxs(C,{$dot:"#475569",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Pegada mensal estimada"]}),e.jsxs("span",{className:"k-val",children:[_((o=S.per_month)==null?void 0:o.co2_kg,1)," kg"]}),e.jsx("span",{className:"k-sub",children:"CO₂ eq./mês (matriz elétrica Brasil · SIN)"})]})]}),l==="REAL"?j.after_hours_cost_brl>0?e.jsxs(se,{$tone:"warn",children:[e.jsxs("span",{children:[e.jsx(Fe,{size:14,style:{verticalAlign:"middle",marginRight:6}}),e.jsx("strong",{children:"Oportunidade de economia:"})," desligando estações ociosas fora do expediente (",A.work_start_hour,"h–",A.work_end_hour,"h), a rede pode economizar aproximadamente"," ",e.jsxs("strong",{children:[b(j.estimated_monthly_savings_brl),"/mês"]})," (",_(j.after_hours_kwh*(x===30?1:30/x),1)," kWh/mês)."]}),e.jsx("span",{style:{fontSize:"0.71rem",opacity:.9},children:"Unidades 24h e switches/roteadores não entram como desperdício."})]}):e.jsx(se,{$tone:"ok",children:e.jsxs("span",{children:[e.jsx(Be,{size:14,style:{verticalAlign:"middle",marginRight:6}}),e.jsx("strong",{children:"Medição real ativa (amostragem minuto a minuto):"})," soma kWh apenas enquanto cada equipamento permanece ligado (`ONLINE`). Quer simular o orçamento total mesmo com equipamentos desligados? Alterne para"," ",e.jsx("strong",{children:"Projeção por frota (hora / dia / mês)"})," acima."]})}):e.jsx(se,{$tone:"ok",children:e.jsxs("span",{children:[e.jsx("strong",{children:"Modo Projeção por Frota Cadastrada:"})," calcula o consumo por ",e.jsx("strong",{children:"hora, dia e mês"})," considerando todos os equipamentos cadastrados em cada unidade — ",e.jsx("strong",{children:"mesmo que estejam desligados agora"})," (PCs/impressoras pelo expediente da unidade; switches, roteadores e APs em regime 24h)."]})}),e.jsxs(Je,{children:[e.jsxs(V,{children:[e.jsx(te,{children:e.jsxs("div",{children:[e.jsx("h3",{children:l==="REAL"?`Curva de consumo real (${x===1?"últimas 24h":`últimos ${x} dias`})`:"Custo mensal projetado por unidade (R$/mês)"}),e.jsx("span",{className:"sub",children:l==="REAL"?"Separação automática entre expediente e consumo fora do horário":"Baseado na quantidade e perfil de hardware cadastrado em cada unidade"})]})}),e.jsx(ce,{children:l==="REAL"?D.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B",padding:"18px 0"},children:"Aguardando as primeiras amostras horárias das máquinas online. O acumulador registra o consumo a cada 60 segundos automaticamente."}):e.jsxs(Xe,{children:[e.jsx("div",{className:"bars",children:D.slice(-24).map(t=>{const d=Math.max(4,Math.round(t.total_kwh/F*100)),n=t.total_kwh>0?t.after_hours_kwh/t.total_kwh*d:0,p=Math.max(0,d-n);return e.jsxs("div",{className:"col",title:`${t.label}: ${_(t.total_kwh,3)} kWh (${b(t.cost_brl)}) · Expediente: ${_(t.work_kwh,3)} kWh · Fora: ${_(t.after_hours_kwh,3)} kWh`,children:[n>.5&&e.jsx("div",{className:"seg-after",style:{height:`${n}%`}}),p>.5&&e.jsx("div",{className:"seg-work",style:{height:`${p}%`}})]},t.key)})}),e.jsx("div",{className:"labels",children:D.slice(-24).map((t,d,n)=>e.jsx("span",{className:"lbl",children:n.length<=12||d%2===0?t.label:""},t.key))}),e.jsxs("div",{className:"legend",children:[e.jsxs("span",{children:[e.jsx("span",{className:"dot",style:{background:"#2D6A4F"}}),"Horário de expediente"]}),e.jsxs("span",{children:[e.jsx("span",{className:"dot",style:{background:"#D97706"}}),"Fora do expediente"]})]})]}):P.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma unidade cadastrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:P.slice(0,8).map(t=>{const d=Math.max(4,Math.round(t.installed_month_brl/q*100));return e.jsxs(ve,{children:[e.jsxs("div",{className:"top",children:[e.jsxs("span",{className:"u-name",children:[f(t.unit_name),t.is_24h?" (24h)":""]}),e.jsxs("span",{className:"u-val",children:[b(t.installed_month_brl),"/mês"]})]}),e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill-work",style:{width:`${d}%`}})}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[t.total_machines," PC(s) · ",t.total_network_devices," rede · ",w(t.installed_watts)]}),e.jsxs("span",{children:[b(t.installed_hour_brl,3),"/h · ",b(t.installed_day_brl),"/dia"]})]})]},t.unit_id)})})})]}),e.jsxs(V,{children:[e.jsx(te,{children:e.jsxs("div",{children:[e.jsx("h3",{children:l==="REAL"?"Unidades que mais consomem (real)":"Distribuição por unidade (hora / dia / mês)"}),e.jsxs("span",{className:"sub",children:["Tarifa base: ",b(A.effective_tariff_brl||1.125,3),"/kWh (",A.city_name||"Ipojuca - PE",")"]})]})}),e.jsx(ce,{children:P.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma unidade encontrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:P.slice(0,7).map(t=>{const d=l==="INSTALLED"?t.installed_month_brl:t.period_cost_brl>0?t.period_cost_brl:t.live_watts,n=Math.max(3,Math.round(d/q*100)),p=l==="REAL"&&t.period_kwh>0?t.after_hours_kwh/t.period_kwh:0,E=Math.max(0,n*(1-p)),L=Math.max(0,n*p),h=l==="INSTALLED"?t.top_installed_consumer:t.top_consumer;return e.jsxs(ve,{children:[e.jsxs("div",{className:"top",children:[e.jsxs("span",{className:"u-name",children:[f(t.unit_name),t.is_24h&&e.jsx(Y,{$bg:"rgba(29,78,216,0.1)",$fg:"#1D4ED8",style:{marginLeft:6},children:"24h"})]}),e.jsx("span",{className:"u-val",children:l==="INSTALLED"?`${_(t.installed_month_kwh,1)} kWh/mês`:t.period_cost_brl>0?`${b(t.period_cost_brl)} (${_(t.period_kwh,2)} kWh)`:`${w(t.live_watts)} agora`})]}),e.jsxs("div",{className:"track",children:[e.jsx("div",{className:"fill-work",style:{width:`${E}%`}}),L>.5&&e.jsx("div",{className:"fill-after",style:{width:`${L}%`}})]}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[f(t.neighborhood)," ·"," ",l==="INSTALLED"?`${t.total_machines} PC(s) + ${t.total_network_devices} rede`:`${t.online_machines}/${t.total_machines} PCs ligados · ${w(t.live_watts)}`]}),e.jsx("span",{children:h?`Maior: ${h.name}`:"Sem equipamentos"})]})]},t.unit_id)})})})]})]}),e.jsxs(V,{"data-energy-units-table":"true",children:[e.jsx(te,{children:e.jsxs("div",{children:[e.jsx("h3",{children:"Detalhamento energético por unidade"}),e.jsx("span",{className:"sub",children:l==="INSTALLED"?"Projeção de custo por hora, dia e mês com todos os equipamentos cadastrados na unidade":`Medição real acumulada nos últimos ${x===1?"24h":`${x} dias`} + potência atual ligada`})]})}),e.jsx(Ae,{children:e.jsxs(ke,{children:[e.jsx("thead",{children:l==="INSTALLED"?e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade / Bairro"}),e.jsx("th",{children:"Frota cadastrada"}),e.jsx("th",{children:"Regime"}),e.jsx("th",{className:"num",children:"Potência instalada"}),e.jsx("th",{className:"num",children:"Por hora"}),e.jsx("th",{className:"num",children:"Por dia"}),e.jsx("th",{className:"num",children:"Por mês"}),e.jsx("th",{children:"Maior consumidor"})]}):e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade / Bairro"}),e.jsx("th",{children:"Ligados agora"}),e.jsx("th",{className:"num",children:"Potência agora"}),e.jsxs("th",{className:"num",children:["Consumo (",x===1?"24h":`${x}d`,")"]}),e.jsxs("th",{className:"num",children:["Custo (",x===1?"24h":`${x}d`,")"]}),e.jsx("th",{className:"num",children:"Fora expediente"}),e.jsx("th",{children:"Maior consumidor"})]})}),e.jsx("tbody",{children:P.map(t=>{var n,p,E;const d=l==="INSTALLED"?t.top_installed_consumer:t.top_consumer;return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:f(t.unit_name)}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:f(t.neighborhood)})]}),l==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsxs("td",{children:[e.jsx("strong",{children:t.total_machines})," PC(s) · ",e.jsx("strong",{children:t.total_network_devices})," rede"]}),e.jsx("td",{children:e.jsx(Y,{$bg:t.is_24h?"rgba(29,78,216,0.1)":"rgba(45,106,79,0.1)",$fg:t.is_24h?"#1D4ED8":"#166534",children:t.is_24h?"24h · 30d/mês":`${(n=t.schedule)==null?void 0:n.work_start_hour}h–${(p=t.schedule)==null?void 0:p.work_end_hour}h (${(E=t.schedule)==null?void 0:E.days_per_month}d/mês)`})}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:w(t.installed_watts)})}),e.jsxs("td",{className:"num",children:[e.jsx("div",{children:b(t.installed_hour_brl,3)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[_(t.installed_hour_kwh,3)," kWh"]})]}),e.jsxs("td",{className:"num",children:[e.jsx("div",{children:b(t.installed_day_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[_(t.installed_day_kwh,2)," kWh"]})]}),e.jsxs("td",{className:"num",children:[e.jsx("strong",{style:{color:"#166534"},children:b(t.installed_month_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[_(t.installed_month_kwh,1)," kWh"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("td",{children:[e.jsx("strong",{children:t.online_machines}),"/",t.total_machines," PCs ·"," ",e.jsx("strong",{children:t.online_network_devices}),"/",t.total_network_devices," rede"]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:w(t.live_watts)})}),e.jsxs("td",{className:"num",children:[_(t.period_kwh,2)," kWh"]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:b(t.period_cost_brl)})}),e.jsxs("td",{className:"num",children:[e.jsx("span",{style:{color:t.after_hours_cost_brl>0?"#B45309":"#64748B",fontWeight:600},children:b(t.after_hours_cost_brl)}),t.after_hours_pct>0&&e.jsxs("div",{style:{fontSize:"0.67rem",color:"#B45309"},children:[_(t.after_hours_pct,1),"%"]})]})]}),e.jsx("td",{children:d?e.jsxs("span",{style:{fontSize:"0.74rem",fontWeight:600},children:[d.name," ",e.jsxs("span",{style:{fontFamily:"monospace",color:"#64748B",fontWeight:500},children:["(",w(l==="INSTALLED"?d.installed_watts:d.live_watts),")"]})]}):e.jsx("span",{style:{color:"#94A3B8"},children:"—"})})]},t.unit_id)})})]})})]}),e.jsxs(V,{"data-energy-consumers-table":"true",children:[e.jsxs(te,{children:[e.jsxs("div",{children:[e.jsxs("h3",{children:["Equipamentos que mais consomem energia (",T.length,")"]}),e.jsx("span",{className:"sub",children:"Identifique quais computadores, impressoras ou switches mais puxam potência e pesam na fatura"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[e.jsxs(Ze,{children:[e.jsx("span",{className:"ico",children:e.jsx(_e,{size:13})}),e.jsx("input",{type:"text",placeholder:"Buscar máquina, CPU, unidade ou ativo...",value:W,onChange:t=>ie(t.target.value)})]}),e.jsxs(Ne,{children:[e.jsx("button",{type:"button",className:$==="COST"?"active":"",onClick:()=>J("COST"),children:"Maior custo"}),e.jsx("button",{type:"button",className:$==="WATTS"?"active":"",onClick:()=>J("WATTS"),children:"Maior potência (W)"})]})]})]}),e.jsx(Ae,{children:T.length===0?e.jsx("div",{style:{padding:28,textAlign:"center",fontSize:"0.8rem",color:"#64748B"},children:"Nenhum equipamento encontrado para os filtros aplicados."}):e.jsxs(ke,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Equipamento / Hardware"}),e.jsx("th",{children:"Unidade & Setor"}),e.jsx("th",{children:"Perfil & Origem"}),e.jsx("th",{className:"num",children:l==="INSTALLED"?"Potência típica":"Potência agora"}),l==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsx("th",{className:"num",children:"Por hora"}),e.jsx("th",{className:"num",children:"Por dia"}),e.jsx("th",{className:"num",children:"Por mês"})]}):e.jsxs(e.Fragment,{children:[e.jsxs("th",{className:"num",children:["Consumo (",x===1?"24h":`${x}d`,")"]}),e.jsxs("th",{className:"num",children:["Custo (",x===1?"24h":`${x}d`,")"]}),e.jsx("th",{className:"num",children:"Fora expediente"})]})]})}),e.jsx("tbody",{children:T.slice(0,40).map(t=>{const d=t.asset_type==="MACHINE"&&R,n=t.power_plan==="HIGH_PERFORMANCE"||t.power_plan==="ULTIMATE";return e.jsxs("tr",{className:d?"clickable":"",onClick:()=>{d&&R(t.asset_id)},children:[e.jsx("td",{children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:9},children:[e.jsx("span",{style:{width:28,height:28,borderRadius:7,background:t.is_online?"rgba(45,106,79,0.1)":"rgba(100,116,139,0.1)",color:t.is_online?"#2D6A4F":"#64748B",display:"inline-flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:rs(t)}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontWeight:700,display:"flex",alignItems:"center",gap:6},children:[e.jsx("span",{children:t.name}),e.jsx(Y,{$bg:t.is_online?"rgba(31,122,84,0.11)":"rgba(100,116,139,0.12)",$fg:t.is_online?"#166534":"#475569",children:t.is_online?"Ligado":"Desligado"})]}),e.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[t.subtitle||"—",t.cpu_tdp_watts?` · TDP ${t.cpu_tdp_watts}W`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:f(t.unit_name)}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B",display:"flex",alignItems:"center",gap:3},children:t.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(We,{size:10})," ",f(t.sector_name)]}):"—"})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",gap:5,flexWrap:"wrap"},children:[e.jsx(Y,{$bg:"rgba(30,36,32,0.06)",$fg:"#334155",children:es[t.inferred_chassis]||t.inferred_chassis}),n&&e.jsx(Y,{$bg:"rgba(217,119,6,0.14)",$fg:"#92400E",title:"Plano Windows em Alto Desempenho consome mais em ociosidade",children:ts[t.power_plan]})]}),e.jsx("div",{style:{fontSize:"0.68rem",color:"#64748B",marginTop:2},children:ss[t.estimation_source]||t.estimation_source})]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:w(l==="INSTALLED"?t.installed_watts:t.live_watts)})}),l==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsx("td",{className:"num",children:b(t.installed_hour_brl,3)}),e.jsx("td",{className:"num",children:b(t.installed_day_brl)}),e.jsxs("td",{className:"num",children:[e.jsx("strong",{style:{color:"#166534"},children:b(t.installed_month_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[_(t.installed_month_kwh,1)," kWh"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("td",{className:"num",children:[e.jsxs("div",{children:[_(t.period_kwh,2)," kWh"]}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[_(t.online_hours,1),"h ligado"]})]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:b(t.period_cost_brl)})}),e.jsx("td",{className:"num",children:e.jsx("span",{style:{color:t.after_hours_cost_brl>0?"#B45309":"#64748B",fontWeight:600},children:b(t.after_hours_cost_brl)})})]})]},`${t.asset_type}-${t.asset_id}`)})})]})})]})]})]})}const os=c.div`
  max-width: 1380px;
  margin: 0 auto;
  padding: 24px 28px 44px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  color: ${({theme:s})=>s.colors.textPrimary};
`,ns=c.div`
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
`,we=c.button`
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
`,ls=c.div`
  display: flex;
  align-items: center;
  gap: 20px;
  border-bottom: 1px solid ${({theme:s})=>s.colors.borderSubtle};
`,he=c.button`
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
`,ds=c.section`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,ae=c.div`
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
`,$e=c.div`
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
`,cs=c.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.sm};
  padding: 3px;
`,hs=c.button`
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
`,Te=c.div`
  background: ${({theme:s})=>s.colors.bgSurface};
  border: 1px solid ${({theme:s})=>s.colors.borderSubtle};
  border-radius: ${({theme:s})=>s.radius.lg};
  overflow: hidden;
`,Le=c.div`
  width: 100%;
  overflow-x: auto;
`,Ce=c.table`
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
`,me=c.span`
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
`,ms=c.button`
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
`,xe=c.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:s})=>s.colors.textSecondary};
  font-size: 0.82rem;
`;function pe(s){if(!s)return"—";const r=new Date(s);return Number.isNaN(r.getTime())?"—":r.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"})}const ue={AUTH_LOGIN_SUCCESS:"Login realizado",AUTH_LOGIN_FAILED:"Tentativa de login negada",AUTH_LOGOUT:"Logout realizado",AUTH_PASSWORD_CHANGED:"Senha própria alterada",AUTH_PASSWORD_CHANGE_FAILED:"Falha na troca de senha",USER_CREATED:"Usuário criado",USER_UPDATED:"Usuário editado",USER_PASSWORD_RESET:"Senha redefinida (Admin)",USER_DELETED:"Usuário excluído",REMOTE_TASK_DISPATCHED:"Ação remota enviada",REMOTE_TASK_RESULT:"Retorno de ação remota",REMOTE_TASK_DISPATCH_ERROR:"Erro ao despachar ação",MANUAL_TELEMETRY_REFRESH:"Coleta manual de telemetria",AGENT_OTA_UPDATE_REQUESTED:"Atualização OTA enviada",AGENT_OTA_UPDATE_ALL_REQUESTED:"Atualização OTA global",AGENT_INSTALLER_DOWNLOADED:"Instalador baixado",AGENT_AUTO_ENROLLED:"Estação cadastrada",AGENT_REBOUND:"Reassociação de hardware",AGENT_REVOKED:"Agente revogado",AGENT_UNREVOKED:"Agente reativado",AGENT_DISCONNECTED:"Agente desconectado",AGENT_AUTH_FAILED:"Auth de agente recusada",AGENT_MESSAGE_SENT:"Mensagem enviada (TI)",AGENT_MESSAGE_RECEIVED:"Mensagem recebida (PC)",AGENT_MESSAGES_ACKNOWLEDGED:"Conversa marcada como atendida",MACHINE_RELOCATED:"Estação movida",MACHINE_DELETED:"Estação removida",UNIT_CREATED:"Unidade criada",UNIT_UPDATED:"Unidade editada",UNIT_DELETED:"Unidade excluída",UNIT_CORPORATE_TEMPLATE_APPLIED:"Planta empresarial (2 andares) aplicada",UNIT_LAYOUT_REORGANIZED:"Corredores da planta reorganizados",SECTOR_CREATED:"Setor criado",SECTOR_UPDATED:"Setor editado",SECTOR_DELETED:"Setor excluído",SECURITY_BLOCKED_ARBITRARY_COMMAND:"Comando livre bloqueado",SECURITY_BLOCKED_UNKNOWN_TASK:"Tarefa desconhecida bloqueada",SECURITY_BLOCKED_INSUFFICIENT_ROLE:"Ação bloqueada (RBAC)",SECURITY_BLOCKED_TASK_RESULT_SPOOF:"Spoof de tarefa bloqueado",SECURITY_BLOCKED_ACTIVE_AGENT_REBIND:"Rebind ativo bloqueado",HARDWARE_KEY_CONFLICT:"Conflito de hardware",NETWORK_DEVICE_IP_CHANGED:"IP DHCP atualizado automaticamente",ENERGY_SETTINGS_UPDATED:"Tarifa de energia atualizada",UNIT_ENERGY_SETTINGS_UPDATED:"Regime 24h/expediente da unidade atualizado",MACHINE_ENERGY_CALIBRATED:"Potência (W) da estação calibrada",NETDEV_ENERGY_CALIBRATED:"Potência (W) do ativo calibrada"};function Re(s){let r=String(s??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(r)&&(r=`'${r}`),`"${r.replace(/"/g,'""')}"`}function Ie(s=""){const r=String(s).toUpperCase();return r.startsWith("SECURITY_")||r.includes("FAILED")||r.includes("REVOKED")||r.includes("CONFLICT")||r.includes("ERROR")?{category:"SECURITY",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"}:r.startsWith("REMOTE_TASK")||r.startsWith("AGENT_OTA")||r==="MANUAL_TELEMETRY_REFRESH"||r.startsWith("AGENT_MESSAGE")?{category:"TASKS",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"}:r.startsWith("USER_")||r.startsWith("AUTH_")?{category:"USERS",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"}:{category:"INFRA",color:"#475569",bg:"rgba(100, 116, 139, 0.11)"}}function ge(s){if(!s)return"—";let r=s;if(typeof s=="string")try{r=JSON.parse(s)}catch{return s.slice(0,160)}if(typeof r!="object"||r===null)return String(r);if(r.task_title&&r.output_summary)return`${r.task_title} (${r.status||"OK"}): ${String(r.output_summary).slice(0,160)}`;if(r.task_title&&r.task_code)return`${r.task_title} (${r.task_code}) · ${r.task_id||""}`.replace(/\s*·\s*$/,"");const N=Object.entries(r).filter(([,k])=>k!=null&&k!=="").slice(0,5).map(([k,R])=>{const I=typeof R=="object"?JSON.stringify(R):String(R);return`${k}: ${I}`});return N.length>0?N.join(" · "):"—"}function ps({token:s,units:r=[],allMachines:N=[],alerts:k=[],networkAlerts:R=[],currentUser:I,latestAuditEvent:l=null,energySyncNonce:Q=0,onOpenMachineInMap:x,onOpenEnergySettings:re,onRefreshFleet:O}){const y=(I==null?void 0:I.role)==="ADMIN_N2",[v,G]=m.useState("ALERTS"),[W,ie]=m.useState(""),[$,J]=m.useState("ALL"),[u,oe]=m.useState("ALL"),[B,ne]=m.useState("ALL"),[U,K]=m.useState([]),[le,M]=m.useState(!1),[j,S]=m.useState(""),[A,X]=m.useState(""),[D,P]=m.useState("ALL"),T=m.useCallback(async({silent:a=!1}={})=>{if(!(!s||!y)){a||M(!0),S("");try{const i=await De.getAuditLogs(s);K(i.logs||[])}catch(i){S((i==null?void 0:i.message)||"Não foi possível carregar a trilha de auditoria.")}finally{a||M(!1)}}},[s,y]);m.useEffect(()=>{y&&T()},[y,T]),m.useEffect(()=>{if(!y||v!=="AUDIT")return;T({silent:U.length>0});const a=setInterval(()=>{T({silent:!0})},1e4);return()=>clearInterval(a)},[y,v,T]),m.useEffect(()=>{!y||!l||!l.id||K(a=>a.some(i=>Number(i.id)===Number(l.id))?a:[l,...a].slice(0,250))},[y,l]);const H=m.useMemo(()=>{const a=Date.now(),i=N.map(o=>{const t=o.health_status==="OFFLINE",d=o.last_seen_at?Math.max(0,Math.floor((a-new Date(o.last_seen_at).getTime())/1e3)):0,n=Math.max(0,Math.floor(Number(o.idle_seconds||0))),p=t?d:n;return p<86400||k.some(L=>Number(L.machine_id)===Number(o.id)&&L.metric_name==="INACTIVITY_24H"&&L.status!=="RESOLVED")?null:{id:`live-inact-${o.id}`,machine_id:o.id,unit_id:o.unit_id,hostname:o.hostname,unit_name:o.unit_name||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"OPEN",message:t?`Estação sem comunicação há mais de 24h (${Math.floor(p/3600)}h).`:`Estação ligada sem interação há mais de 24h (${Math.floor(p/3600)}h).`,created_at:o.last_seen_at||new Date().toISOString()}}).filter(Boolean),g=(R||[]).map(o=>({id:`net-${o.id}`,machine_id:null,network_device_id:o.device_id,unit_id:o.unit_id,hostname:`${o.device_name||"Ativo de Rede"} (${o.device_ip||"LAN"})`,unit_name:o.unit_name||"",severity:o.severity==="OFFLINE"?"CRITICAL":o.severity||"WARNING",metric_name:o.alert_type||"NETWORK_DEVICE",status:o.status||"OPEN",message:o.message,created_at:o.opened_at||new Date().toISOString(),external_ticket_id:o.external_ticket_id||null,is_network_device:!0}));return[...i,...g,...k]},[N,k,R]),F=m.useMemo(()=>{let a=0,i=0,g=0,o=0;for(const t of H)t.status==="RESOLVED"?o+=1:(a+=1,t.severity==="CRITICAL"&&(i+=1),t.metric_name==="INACTIVITY_24H"&&(g+=1));return{open:a,critical:i,inactivity:g,resolved:o}},[H]),q=m.useMemo(()=>{const a=W.trim().toLowerCase();return H.filter(i=>{if($!=="ALL"&&i.severity!==$||u==="OPEN"&&i.status==="RESOLVED"||u==="RESOLVED"&&i.status!=="RESOLVED")return!1;if(B!=="ALL"){const g=N.find(t=>Number(t.id)===Number(i.machine_id)),o=i.unit_id||(g==null?void 0:g.unit_id);if(Number(o)!==Number(B))return!1}return!(a&&![i.hostname,i.unit_name,i.message,i.metric_name,i.status].map(o=>f(String(o||"")).toLowerCase()).join(" ").includes(a))})},[H,$,u,B,W,N]),z=m.useMemo(()=>{const a=A.trim().toLowerCase();return U.filter(i=>{const g=Ie(i.action_type);return!(D!=="ALL"&&g.category!==D||a&&![i.action_type,ue[i.action_type]||"",i.user_name,i.user_email,i.machine_hostname,i.ip_address,ge(i.details_json)].map(t=>f(String(t||"")).toLowerCase()).join(" ").includes(a))})},[U,D,A]);function Z(){const a=["Data/Hora","Evento","Codigo","Operador","Email","Estacao","IP","Detalhes"],i=z.map(n=>[pe(n.created_at),ue[n.action_type]||n.action_type,n.action_type,f(n.user_name||"Sistema / Agente"),n.user_email||"",n.machine_hostname||"",n.ip_address||"",ge(n.details_json)]),g=[a.map(Re).join(";"),...i.map(n=>n.map(Re).join(";"))],o=new Blob([`\uFEFF${g.join(`\r
`)}`],{type:"text/csv;charset=utf-8;"}),t=window.URL.createObjectURL(o),d=document.createElement("a");d.href=t,d.download=`pulso-rmm-auditoria-${new Date().toISOString().slice(0,10)}.csv`,document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>window.URL.revokeObjectURL(t),4e3)}function ee(a){const i=N.find(g=>Number(g.id)===Number(a.machine_id));i&&(x==null||x(i))}return e.jsxs(os,{children:[e.jsxs(ns,{children:[e.jsxs("div",{children:[e.jsx("h1",{children:"Monitoramento e auditoria"}),e.jsx("p",{children:"Acompanhamento de incidentes da frota e trilha auditável de ações remotas, acessos e segurança."})]}),e.jsxs("div",{style:{display:"inline-flex",gap:8,alignItems:"center"},children:[v==="AUDIT"&&y&&e.jsxs(we,{type:"button",onClick:Z,disabled:z.length===0,title:"Exportar trilha de auditoria filtrada em CSV",children:[e.jsx(Oe,{size:14}),e.jsxs("span",{children:["Exportar CSV (",z.length,")"]})]}),e.jsxs(we,{type:"button",onClick:()=>{O==null||O(),y&&T()},children:[e.jsx(ze,{size:14}),e.jsx("span",{children:"Atualizar"})]})]})]}),e.jsxs(ls,{children:[e.jsxs(he,{type:"button","data-monitoring-tab":"ALERTS",$active:v==="ALERTS",onClick:()=>G("ALERTS"),children:[e.jsx("span",{children:"Alertas da frota"}),e.jsx("span",{className:"t-badge",children:F.open})]}),e.jsxs(he,{type:"button","data-monitoring-tab":"ENERGY",$active:v==="ENERGY",onClick:()=>G("ENERGY"),children:[e.jsx(be,{size:13}),e.jsx("span",{children:"Consumo de Energia"})]}),y&&e.jsxs(he,{type:"button","data-monitoring-tab":"AUDIT",$active:v==="AUDIT",onClick:()=>G("AUDIT"),children:[e.jsx("span",{children:"Trilha de auditoria"}),e.jsx("span",{className:"t-badge",children:U.length})]})]}),v==="ENERGY"?e.jsx(is,{token:s,units:r,currentUser:I,energySyncNonce:Q,onOpenMachineInMap:a=>{const i=N.find(g=>Number(g.id)===Number(a));i&&x&&x(i)},onOpenEnergySettings:re}):v==="ALERTS"?e.jsxs(e.Fragment,{children:[e.jsxs(ds,{children:[e.jsxs(ae,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Alertas ativos"]}),e.jsx("span",{className:"k-val",children:F.open})]}),e.jsxs(ae,{$color:"#C81E1E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Críticos abertos"]}),e.jsx("span",{className:"k-val",children:F.critical})]}),e.jsxs(ae,{$color:"#B45309",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Inatividade >24h"]}),e.jsx("span",{className:"k-val",children:F.inactivity})]}),e.jsxs(ae,{$color:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Resolvidos"]}),e.jsx("span",{className:"k-val",children:F.resolved})]})]}),e.jsxs($e,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(_e,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alertas",placeholder:"Buscar estação, unidade, métrica ou mensagem...",value:W,onChange:a=>ie(a.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por severidade",value:$,onChange:a=>J(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas severidades"}),e.jsx("option",{value:"CRITICAL",children:"Crítico"}),e.jsx("option",{value:"WARNING",children:"Atenção"})]}),e.jsxs("select",{"aria-label":"Filtrar por situação",value:u,onChange:a=>oe(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas situações"}),e.jsx("option",{value:"OPEN",children:"Abertos"}),e.jsx("option",{value:"RESOLVED",children:"Resolvidos"})]}),e.jsxs("select",{"aria-label":"Filtrar alertas por unidade",value:B,onChange:a=>ne(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),r.map(a=>e.jsx("option",{value:String(a.id),children:f(a.name)},a.id))]})]}),e.jsx(Te,{children:e.jsx(Le,{children:q.length===0?e.jsx(xe,{children:"Nenhum alerta encontrado para os filtros selecionados."}):e.jsxs(Ce,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Severidade"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"Ocorrência"}),e.jsx("th",{children:"Situação"}),e.jsx("th",{children:"Registro"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:q.map(a=>{const i=a.severity==="CRITICAL",g=a.status==="RESOLVED";return e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx(me,{$bg:i?"rgba(200,30,30,0.10)":"rgba(180,83,9,0.11)",$color:i?"#C81E1E":"#B45309",children:i?"Crítico":"Atenção"})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:f(a.hostname||`PC #${a.machine_id}`)}),e.jsx("div",{className:"sub",children:f(a.unit_name||"—")})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:500},children:f(a.message)}),e.jsxs("div",{className:"sub mono",children:[a.metric_name||"TELEMETRY",a.external_ticket_id?` · Chamado #${a.external_ticket_id}`:""]})]}),e.jsx("td",{children:e.jsx(me,{$bg:g?"rgba(45,106,79,0.10)":"rgba(180,83,9,0.11)",$color:g?"#2D6A4F":"#B45309",children:g?"Resolvido":a.metric_name==="INACTIVITY_24H"?"Inativo >24h":a.status||"Aberto"})}),e.jsx("td",{className:"mono",children:pe(a.triggered_at||a.created_at)}),e.jsx("td",{children:a.machine_id?e.jsxs(ms,{type:"button",onClick:()=>ee(a),title:"Abrir estação afetada no mapa",children:[e.jsx(We,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}):"—"})]},a.id||a.incident_key)})})]})})})]}):e.jsxs(e.Fragment,{children:[e.jsxs($e,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(_e,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar na trilha de auditoria",placeholder:"Buscar evento, operador, estação, IP ou detalhes...",value:A,onChange:a=>X(a.target.value)})]}),e.jsx(cs,{role:"tablist","aria-label":"Filtrar categoria de auditoria",children:[{key:"ALL",label:"Todos"},{key:"SECURITY",label:"Segurança"},{key:"TASKS",label:"Tarefas remotas"},{key:"USERS",label:"Usuários"},{key:"INFRA",label:"Infraestrutura"}].map(a=>e.jsx(hs,{type:"button",$active:D===a.key,onClick:()=>P(a.key),children:a.label},a.key))})]}),j&&e.jsx("div",{style:{padding:"10px 14px",borderRadius:8,background:"#FEF2F2",border:"1px solid #FECACA",color:"#991B1B",fontSize:"0.8rem",fontWeight:600},children:j}),e.jsx(Te,{children:e.jsx(Le,{children:le?e.jsx(xe,{children:"Carregando trilha de auditoria..."}):z.length===0?e.jsx(xe,{children:"Nenhum evento de auditoria corresponde ao filtro."}):e.jsxs(Ce,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Evento"}),e.jsx("th",{children:"Operador"}),e.jsx("th",{children:"Estação"}),e.jsx("th",{children:"IP"}),e.jsx("th",{children:"Detalhes"})]})}),e.jsx("tbody",{children:z.map(a=>{const i=Ie(a.action_type),g=ue[a.action_type];return e.jsxs("tr",{children:[e.jsx("td",{className:"mono",children:pe(a.created_at)}),e.jsxs("td",{children:[e.jsx(me,{$bg:i.bg,$color:i.color,children:e.jsx("span",{children:g||a.action_type})}),g&&e.jsx("div",{className:"sub mono",style:{fontSize:"0.66rem"},children:a.action_type})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:f(a.user_name||"Sistema / Agente")}),a.user_email&&e.jsx("div",{className:"sub",children:a.user_email})]}),e.jsx("td",{className:"mono",children:a.machine_hostname||"—"}),e.jsx("td",{className:"mono",children:a.ip_address||"—"}),e.jsx("td",{style:{maxWidth:"340px",fontSize:"0.74rem",color:"#5B655F"},children:ge(a.details_json)})]},a.id)})})]})})})]})]})}export{ps as MonitoringAuditView};
