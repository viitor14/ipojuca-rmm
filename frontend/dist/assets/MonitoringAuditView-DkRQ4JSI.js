import{r as c,A as fe,Z as ds,a6 as va,_ as Us,B as ht,j as e,ag as vs,n as Zt,f as E,a3 as Xt,L as Aa,I as $a,J as As,H as bs,Q as Yt,h,ah as ca,a2 as _s,ai as wa,K as Ca,E as qt,ad as js,aj as Es,a7 as $s,U as ze,R as Ra,V as cs,a4 as ka,a5 as Ta,ak as Da}from"./index-Erwiw5SE.js";import{c as Ws,f as Hs}from"./energyInsights-DGmNrk_r.js";import{R as La}from"./RemoteRecordingPlayerModal-Y2GHikum.js";const Ia=h.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Pa=h.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,Oa=h.div`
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
`,Ba=h.div`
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
`,ms=h.div`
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
`,Mt=h.button`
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
`,Gs=h.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,ct=h.div`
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
`,Vs=h.div`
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
`,Ma=h.div`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 16px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,St=h.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
  display: flex;
  flex-direction: column;
`,Ft=h.div`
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
`,ps=h.div`
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Fa=h.div`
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
`,us=h.div`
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
`,Ks=h.div`
  overflow-x: auto;
`,Ys=h.table`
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
`,mt=h.span`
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
`,za=h.div`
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
`,Ua=h.div`
  padding: 9px 13px;
  border-radius: ${({theme:t})=>t.radius.md};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  color: ${({theme:t})=>t.colors.textSecondary};
  font-size: 0.75rem;
  line-height: 1.45;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
`,qs=h.div`
  font-size: 0.69rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: ${({theme:t})=>t.colors.textSecondary};
  margin-top: 2px;
`,Wa=h.section`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 1180px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 639px) {
    grid-template-columns: 1fr;
  }
`,Ge=h.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  padding: 15px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;

  .ec-title {
    font-size: 0.85rem;
    font-weight: 700;
    color: ${({theme:t})=>t.colors.textPrimary};
    margin: 0;
  }

  .ec-sub {
    font-size: 0.71rem;
    color: ${({theme:t})=>t.colors.textMuted};
    margin-top: 2px;
  }

  .ec-big {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.65rem;
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.1;
    color: ${({theme:t})=>t.colors.textPrimary};

    .unit {
      font-size: 0.86rem;
      font-weight: 500;
      color: ${({theme:t})=>t.colors.textMuted};
      margin-left: 2px;
    }

    &.green {
      color: #2d6a4f;
    }

    &.amber {
      color: #b45309;
    }
  }

  .ec-callout {
    background: rgba(45, 106, 79, 0.08);
    border: 1px solid rgba(45, 106, 79, 0.14);
    border-radius: ${({theme:t})=>t.radius.md};
    padding: 9px 11px;
    display: flex;
    flex-direction: column;
    gap: 2px;
    font-size: 0.71rem;
    color: #1e2420;

    strong.val {
      font-family: ${({theme:t})=>t.fonts.mono};
      font-variant-numeric: tabular-nums;
      font-size: 1.08rem;
      color: #2d6a4f;
    }

    .muted {
      color: ${({theme:t})=>t.colors.textSecondary};
      font-size: 0.68rem;
    }
  }

  .ec-row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
    font-size: 0.73rem;
    color: ${({theme:t})=>t.colors.textSecondary};
    padding-top: 6px;
    border-top: 1px solid ${({theme:t})=>t.colors.borderSubtle};

    .rv {
      font-family: ${({theme:t})=>t.fonts.mono};
      font-variant-numeric: tabular-nums;
      font-weight: 700;
      color: ${({theme:t})=>t.colors.textPrimary};
      white-space: nowrap;
    }
  }

  .ec-legend {
    display: flex;
    flex-direction: column;
    gap: 5px;
    font-size: 0.73rem;
    min-width: 0;
    flex: 1;
  }

  .ec-leg-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    color: ${({theme:t})=>t.colors.textSecondary};

    .lbl {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      flex-shrink: 0;
    }

    .val {
      font-family: ${({theme:t})=>t.fonts.mono};
      font-variant-numeric: tabular-nums;
      font-weight: 700;
      color: ${({theme:t})=>t.colors.textPrimary};
      white-space: nowrap;
    }
  }
`,Ha=h.section`
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 10px;

  @media (max-width: 1240px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  @media (max-width: 639px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Ga=h.button`
  text-align: left;
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid
    ${({$active:t,theme:o})=>t?"#2D6A4F":o.colors.borderSubtle};
  box-shadow: ${({$active:t})=>t?"0 0 0 1px rgba(45,106,79,0.2)":"none"};
  border-radius: ${({theme:t})=>t.radius.lg};
  padding: 12px 13px;
  display: flex;
  flex-direction: column;
  gap: 7px;
  cursor: ${({$interactive:t})=>t?"pointer":"default"};
  transition: border-color 140ms ease, background 140ms ease;
  min-width: 0;

  &:hover {
    border-color: ${({$interactive:t,$active:o,theme:x})=>o?"#2D6A4F":t?x.colors.borderStrong:x.colors.borderSubtle};
  }

  .pt-label {
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.textSecondary};
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 4px;
  }

  .pt-tag {
    font-size: 0.62rem;
    color: ${({theme:t})=>t.colors.textMuted};
    font-weight: 500;
  }

  .pt-val {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.22rem;
    font-weight: 700;
    letter-spacing: -0.025em;
    color: ${({theme:t})=>t.colors.textPrimary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .pt-bar {
    height: 5px;
    border-radius: 999px;
    background: #e7ebe8;
    overflow: hidden;
    display: flex;

    .work {
      background: #2d6a4f;
      height: 100%;
    }
    .after {
      background: #92400e;
      height: 100%;
    }
  }

  .pt-line {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 0.68rem;
    color: ${({theme:t})=>t.colors.textSecondary};

    .lbl {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    .dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
    }

    .num {
      font-family: ${({theme:t})=>t.fonts.mono};
      font-variant-numeric: tabular-nums;
      font-weight: 700;
      color: ${({theme:t})=>t.colors.textPrimary};
    }
  }
`,Va=h.section`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`,Ka=h.section`
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  gap: 12px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,Ya=h.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 9px;

  @media (max-width: 639px) {
    grid-template-columns: 1fr;
  }
`,hs=h.div`
  background: rgba(45, 106, 79, 0.08);
  border: 1px solid rgba(45, 106, 79, 0.14);
  border-radius: ${({theme:t})=>t.radius.md};
  padding: 11px 12px;
  display: flex;
  flex-direction: column;
  gap: 3px;

  .sp-lbl {
    font-size: 0.69rem;
    color: ${({theme:t})=>t.colors.textSecondary};
    font-weight: 600;
  }

  .sp-val {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.18rem;
    font-weight: 700;
    color: #2d6a4f;
  }
`,qa=h.button`
  border: none;
  background: transparent;
  padding: 0;
  color: #2d6a4f;
  font-size: 0.72rem;
  font-weight: 700;
  cursor: pointer;
  text-align: left;

  &:hover {
    text-decoration: underline;
  }
`;function Xs({segments:t=[],size:o=86,stroke:x=11,centerLabel:r="0",centerSub:u=""}){const C=(o-x)/2,R=2*Math.PI*C,j=t.reduce((A,l)=>A+Math.max(0,Number(l.value||0)),0);let se=0;return e.jsxs("svg",{width:o,height:o,viewBox:`0 0 ${o} ${o}`,style:{flexShrink:0},"aria-hidden":"true",children:[e.jsx("circle",{cx:o/2,cy:o/2,r:C,fill:"none",stroke:"#E4E8E5",strokeWidth:x}),j>0&&t.map((A,l)=>{const y=Math.max(0,Number(A.value||0));if(y<=0)return null;const H=y/j*R,P=e.jsx("circle",{cx:o/2,cy:o/2,r:C,fill:"none",stroke:A.color,strokeWidth:x,strokeDasharray:`${H} ${R-H}`,strokeDashoffset:-se,transform:`rotate(-90 ${o/2} ${o/2})`,strokeLinecap:"butt"},l);return se+=H,P}),e.jsx("text",{x:"50%",y:u?"48%":"52%",textAnchor:"middle",dominantBaseline:"middle",fill:"#1E2420",fontSize:o>=90?18:16,fontWeight:"700",fontFamily:"'JetBrains Mono', monospace",children:r}),u&&e.jsx("text",{x:"50%",y:"65%",textAnchor:"middle",dominantBaseline:"middle",fill:"#64748B",fontSize:"9",fontWeight:"600",children:u})]})}function Xa(t){return t.asset_type==="MACHINE"?t.inferred_chassis==="LAPTOP"?"NOTEBOOKS":"DESKTOPS":t.device_type==="PRINTER"||t.inferred_chassis==="PRINTER"?"PRINTERS":"NETWORK"}function Qa(t="America/Recife"){var o,x;try{const r=new Intl.DateTimeFormat("en-US",{timeZone:t,hour:"2-digit",minute:"2-digit",hour12:!1}).formatToParts(new Date),u=Number(((o=r.find(R=>R.type==="hour"))==null?void 0:o.value)??0),C=Number(((x=r.find(R=>R.type==="minute"))==null?void 0:x.value)??0);return{hour:u===24?0:u,minute:C}}catch{const r=new Date;return{hour:r.getHours(),minute:r.getMinutes()}}}const Ja={DESKTOP:"Desktop",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",LAPTOP:"Notebook",SERVER:"Servidor",PRINTER:"Impressora",SWITCH:"Switch",ROUTER:"Roteador",ACCESS_POINT:"Wi-Fi AP",UPS:"Nobreak",OTHER:"Rede"},Za={SENSOR_BATTERY:"Sensor bateria",CALIBRATED:"Calibrado",HARDWARE_MODEL:"Modelo hardware",OFFLINE:"Desligado"},er={BALANCED:"Equilibrado",HIGH_PERFORMANCE:"Alto Desempenho",POWER_SAVER:"Economia",ULTIMATE:"Desempenho Máx.",UNKNOWN:"—"};function D(t,o=2){return Number(t||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:o,maximumFractionDigits:o})}function ie(t,o=1){return Number(t||0).toLocaleString("pt-BR",{minimumFractionDigits:o,maximumFractionDigits:o})}function qe(t){const o=Number(t||0);return o>=1e3?`${ie(o/1e3,2)} kW`:`${ie(o,0)} W`}function tr(t){let o=String(t??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(o)&&(o=`'${o}`),`"${o.replace(/"/g,'""')}"`}function sr(t){return t.asset_type==="MACHINE"?e.jsx(ca,{size:14}):t.device_type==="PRINTER"?e.jsx(_s,{size:14}):t.device_type==="SWITCH"?e.jsx(wa,{size:14}):t.device_type==="ROUTER"||t.device_type==="ACCESS_POINT"?e.jsx(Ca,{size:14}):t.device_type==="UPS"?e.jsx(Zt,{size:14}):e.jsx(vs,{size:14})}function ar({token:t,units:o=[],currentUser:x,energySyncNonce:r=0,onOpenMachineInMap:u,onOpenEnergySettings:C,onOpenPowerSchedules:R}){var gt,Ke,ke,Qe,Pe,ft,re;const[j,se]=c.useState("REAL"),[A,l]=c.useState(30),[y,H]=c.useState("ALL"),[P,U]=c.useState("ALL"),[ye,O]=c.useState("UNIT"),[Ee,q]=c.useState("ALL"),[L,be]=c.useState(""),[ne,pe]=c.useState("COST"),[$,f]=c.useState(null),[ce,$e]=c.useState(null),[Ue,Ne]=c.useState(!0),[ve,te]=c.useState(""),ae=(x==null?void 0:x.role)==="ADMIN_N2",V=(x==null?void 0:x.role)==="DEMO",K=c.useCallback(async()=>{if(t){te("");try{const a=P!=="ALL"?Number(P):null,p=[fe.getEnergyOverview(t,{days:A,unitId:a,assetScope:Ee})];A!==30&&p.push(fe.getEnergyOverview(t,{days:30,unitId:a,assetScope:Ee}));const[N,v]=await Promise.all(p);f(N),$e(A===30?N:v||null)}catch(a){te(a.message||"Falha ao carregar telemetria de energia.")}finally{Ne(!1)}}},[t,A,P,Ee]);c.useEffect(()=>{K()},[K,r]);const Y=c.useMemo(()=>{const a=new Map;for(const p of o){const N=ds(p);a.has(N)||a.set(N,va(N))}return[...a.entries()].sort((p,N)=>p[0]===Us?1:N[0]===Us?-1:p[1].localeCompare(N[1],"pt-BR",{sensitivity:"base"})).map(([p,N])=>({key:p,label:N}))},[o]),le=c.useMemo(()=>{const a=y==="ALL"?o:o.filter(p=>ds(p)===y);return ht(a,p=>p.name)},[o,y]),g=c.useMemo(()=>Ws(A===30?$:ce,$,{neighborhoodFilter:y,unitFilter:P}),[A,$,ce,y,P]),We=c.useMemo(()=>Ws(ce||$,ce||$,{neighborhoodFilter:y,unitFilter:P}),[ce,$,y,P]),Re=($==null?void 0:$.real_consumption)||{},ue=($==null?void 0:$.installed_capacity)||{},J=($==null?void 0:$.settings)||{},Ve=($==null?void 0:$.by_unit)||[],X=c.useMemo(()=>y==="ALL"?Ve:Ve.filter(a=>ds({neighborhood:a.neighborhood})===y),[Ve,y]),d=c.useMemo(()=>new Set(X.map(a=>Number(a.unit_id))),[X]),S=(g==null?void 0:g.byLocality)||[],de=($==null?void 0:$.time_series)||[],Q=c.useMemo(()=>{const a=Number(J.work_start_hour??7),p=Number(J.work_end_hour??17),N=J.timezone||"America/Recife",{hour:v,minute:w}=Qa(N),G=v+w/60,k=G>=a&&G<p,B=k?Math.max(.5,p-G):0,Z=Number((g==null?void 0:g.liveCostPerHourBrl)||0);return{startH:a,endH:p,hour:v,minute:w,isInShift:k,remainingHours:B,remainingLabel:`${Math.floor(B)}h${Math.round(B%1*60).toString().padStart(2,"0")}`,forecastUntilEndBrl:k?Z*B:Z*8}},[J.work_start_hour,J.work_end_hour,J.timezone,g==null?void 0:g.liveCostPerHourBrl]),Le=c.useMemo(()=>{const a={DESKTOPS:{key:"DESKTOPS",label:"Desktops",color:"#92400E",liveWatts:0,liveBrlPerHour:0,periodCostBrl:0,onlineCount:0},NOTEBOOKS:{key:"NOTEBOOKS",label:"Notebooks",color:"#2D6A4F",liveWatts:0,liveBrlPerHour:0,periodCostBrl:0,onlineCount:0},PRINTERS:{key:"PRINTERS",label:"Impressoras",color:"#0F766E",liveWatts:0,liveBrlPerHour:0,periodCostBrl:0,onlineCount:0},NETWORK:{key:"NETWORK",label:"Rede",color:"#334155",liveWatts:0,liveBrlPerHour:0,periodCostBrl:0,onlineCount:0}},p=Number(J.effective_tariff_brl||1.125),N=(($==null?void 0:$.top_consumers)||[]).filter(Z=>y==="ALL"||d.has(Number(Z.unit_id)));let v=0,w=0;for(const Z of N){const oe=Xa(Z),_e=a[oe],he=Z.is_online?Number(Z.live_watts||0):0,Oe=Number(Z.period_cost_brl||0);_e.liveWatts+=he,_e.liveBrlPerHour+=he/1e3*p,_e.periodCostBrl+=Oe,Z.is_online&&(_e.onlineCount+=1),v+=he,w+=Oe}const G=Object.values(a),k=Math.max(0,Number((g==null?void 0:g.liveCostPerHourBrl)||0)-v/1e3*p),B=Math.max(0,Number((g==null?void 0:g.periodCostBrl)||0)-w);return{items:G,liveTotalBrlPerHour:G.reduce((Z,oe)=>Z+oe.liveBrlPerHour,0),periodTotalBrl:G.reduce((Z,oe)=>Z+oe.periodCostBrl,0),liveGapBrl:k,periodGapBrl:B,sampleCount:N.length}},[$==null?void 0:$.top_consumers,y,d,J.effective_tariff_brl,g==null?void 0:g.liveCostPerHourBrl,g==null?void 0:g.periodCostBrl]),we=c.useMemo(()=>{const a=new Set(X.filter(B=>B.is_24h).map(B=>Number(B.unit_id))),N=(($==null?void 0:$.top_consumers)||[]).filter(B=>y==="ALL"||d.has(Number(B.unit_id))).filter(B=>Number(B.after_hours_cost_brl||0)>0),v=N.filter(B=>a.has(Number(B.unit_id))).length,w=Number((g==null?void 0:g.afterHoursCostBrl)||0),G=Math.max(1,Number(A||30)),k=w/G*30*.7;return{count:N.length,in24hUnits:v,totalCostBrl:w,units24hCount:a.size,savingsDay:k/30,savingsMonth:k,savingsYear:k*12}},[X,$==null?void 0:$.top_consumers,y,d,g==null?void 0:g.afterHoursCostBrl,A]),Rt=c.useMemo(()=>{var k,B,Z,oe,_e,he,Oe,Dt,Je,ot,bt,Ae,Ze;const a=We,p=Number((a==null?void 0:a.periodCostBrl)||0),N=Number((a==null?void 0:a.workCostBrl)||0),v=Number((a==null?void 0:a.afterHoursCostBrl)||0),w=A===1&&g?{total:g.periodCostBrl,work:g.workCostBrl,after:g.afterHoursCostBrl,hasData:g.periodCostBrl>0||g.periodKwh>0,tag:"ativo"}:{total:((k=a==null?void 0:a.today)==null?void 0:k.totalBrl)||0,work:((B=a==null?void 0:a.today)==null?void 0:B.workBrl)||0,after:((Z=a==null?void 0:a.today)==null?void 0:Z.afterHoursBrl)||0,hasData:!!((oe=a==null?void 0:a.today)!=null&&oe.hasData),tag:"hoje"},G=A===7&&g?{total:g.periodCostBrl,work:g.workCostBrl,after:g.afterHoursCostBrl,hasData:g.periodCostBrl>0||g.periodKwh>0,tag:"ativo"}:{total:((_e=a==null?void 0:a.thisWeek7d)==null?void 0:_e.totalBrl)||0,work:((he=a==null?void 0:a.thisWeek7d)==null?void 0:he.workBrl)||0,after:((Oe=a==null?void 0:a.thisWeek7d)==null?void 0:Oe.afterHoursBrl)||0,hasData:!!((Dt=a==null?void 0:a.thisWeek7d)!=null&&Dt.hasData),tag:"7 dias"};return[{key:"yesterday",label:"Ontem",tag:(Je=a==null?void 0:a.yesterday)!=null&&Je.hasData?"real":"sem reg.",total:((ot=a==null?void 0:a.yesterday)==null?void 0:ot.totalBrl)||0,work:((bt=a==null?void 0:a.yesterday)==null?void 0:bt.workBrl)||0,after:((Ae=a==null?void 0:a.yesterday)==null?void 0:Ae.afterHoursBrl)||0,hasData:!!((Ze=a==null?void 0:a.yesterday)!=null&&Ze.hasData),active:!1,onClick:null},{key:"24h",label:"24 horas",tag:w.tag,total:w.total,work:w.work,after:w.after,hasData:w.hasData,active:A===1,onClick:()=>l(1)},{key:"7d",label:"7 dias",tag:G.tag,total:G.total,work:G.work,after:G.after,hasData:G.hasData,active:A===7,onClick:()=>l(7)},{key:"30d",label:"30 dias",tag:A===30?"ativo":"real",total:p,work:N,after:v,hasData:p>0||Number((a==null?void 0:a.periodKwh)||0)>0,active:A===30,onClick:()=>l(30)},{key:"6m",label:"6 meses",tag:"projeção",total:p*6,work:N*6,after:v*6,hasData:p>0,active:!1,onClick:null},{key:"1y",label:"1 ano",tag:"projeção",total:p*12,work:N*12,after:v*12,hasData:p>0,active:!1,onClick:null}]},[We,g,A]),at=c.useMemo(()=>{var N,v;if(P!=="ALL"){const w=X.find(G=>Number(G.unit_id)===Number(P));if(w!=null&&w.is_24h)return"regime 24h";if(((N=w==null?void 0:w.schedule)==null?void 0:N.work_start_hour)!==void 0&&((v=w==null?void 0:w.schedule)==null?void 0:v.work_end_hour)!==void 0)return`${w.schedule.work_start_hour}h–${w.schedule.work_end_hour}h`}const a=J.work_start_hour??7,p=J.work_end_hour??17;return`${a}h–${p}h padrão`},[P,X,J.work_start_hour,J.work_end_hour]),Ie=c.useMemo(()=>{const a=[...X];return j==="INSTALLED"?a.sort((p,N)=>N.installed_month_brl-p.installed_month_brl||N.installed_watts-p.installed_watts):a.sort((p,N)=>N.period_cost_brl-p.period_cost_brl||N.live_watts-p.live_watts)},[X,j]),rt=c.useMemo(()=>{const a=[...($==null?void 0:$.top_consumers)||[]].filter(v=>y==="ALL"||d.has(Number(v.unit_id))),p=L.trim().toLowerCase(),N=p?a.filter(v=>[v.name,v.subtitle,v.unit_name,v.sector_name,v.cpu_model,v.inferred_chassis].map(w=>String(w||"").toLowerCase()).join(" ").includes(p)):a;return j==="INSTALLED"?N.sort((v,w)=>ne==="WATTS"?w.installed_watts-v.installed_watts:w.installed_month_brl-v.installed_month_brl||w.installed_watts-v.installed_watts):N.sort((v,w)=>ne==="WATTS"?w.live_watts-v.live_watts||w.period_cost_brl-v.period_cost_brl:w.period_cost_brl-v.period_cost_brl||w.live_watts-v.live_watts)},[$,L,ne,j,y,d]),kt=()=>{if(!$)return;const a=j==="INSTALLED"?["Unidade","Bairro","Regime","PCs","Ativos Rede","Potencia Instalada (W)","kWh/Hora","R$/Hora","kWh/Dia","R$/Dia","kWh/Mes","R$/Mes"]:["Unidade","Bairro","Regime","Online/Total PCs","Potencia Agora (W)",`Consumo ${A}d (kWh)`,`Custo ${A}d (R$)`,"Fora Expediente (kWh)","Fora Expediente (R$)"],p=Ie.map(k=>{var B,Z,oe,_e;return j==="INSTALLED"?[E(k.unit_name),E(k.neighborhood),k.is_24h?"24h":`${(B=k.schedule)==null?void 0:B.work_start_hour}h-${(Z=k.schedule)==null?void 0:Z.work_end_hour}h`,k.total_machines,k.total_network_devices,k.installed_watts,k.installed_hour_kwh,k.installed_hour_brl,k.installed_day_kwh,k.installed_day_brl,k.installed_month_kwh,k.installed_month_brl]:[E(k.unit_name),E(k.neighborhood),k.is_24h?"24h":`${(oe=k.schedule)==null?void 0:oe.work_start_hour}h-${(_e=k.schedule)==null?void 0:_e.work_end_hour}h`,`${k.online_machines}/${k.total_machines}`,k.live_watts,k.period_kwh,k.period_cost_brl,k.after_hours_kwh,k.after_hours_cost_brl]}),N="\uFEFF"+[a,...p].map(k=>k.map(tr).join(";")).join(`\r
`),v=new Blob([N],{type:"text/csv;charset=utf-8;"}),w=URL.createObjectURL(v),G=document.createElement("a");G.href=w,G.download=`pulso-energia-${j.toLowerCase()}-${A}d.csv`,G.click(),URL.revokeObjectURL(w)},Tt=Math.max(.01,...de.map(a=>Number(a.total_kwh||0))),xt=Math.max(.01,...Ie.map(a=>j==="INSTALLED"?Number(a.installed_month_brl||0):Number(a.period_cost_brl||0)||Number(a.live_watts||0)));return e.jsxs(Ia,{"data-energy-view":"true",children:[e.jsxs(Pa,{children:[e.jsxs(Oa,{role:"tablist","aria-label":"Modo de cálculo de energia",children:[e.jsxs("button",{type:"button","data-energy-mode":"REAL",className:j==="REAL"?"active":"",onClick:()=>se("REAL"),title:"Soma kWh real apenas enquanto cada equipamento permanece ligado (ONLINE)",children:[e.jsx(vs,{size:14})," Consumo real (ligados)"]}),e.jsxs("button",{type:"button","data-energy-mode":"INSTALLED",className:j==="INSTALLED"?"active":"",onClick:()=>se("INSTALLED"),title:"Estima orçamento de energia considerando toda a frota cadastrada (mesmo desligados)",children:[e.jsx(Zt,{size:14})," Projeção por frota (hora / dia / mês)"]})]}),e.jsxs(Ba,{children:[j==="REAL"&&e.jsx(ms,{children:[{d:1,label:"24h"},{d:7,label:"7 dias"},{d:30,label:"30 dias"}].map(a=>e.jsx("button",{type:"button",className:A===a.d?"active":"",onClick:()=>l(a.d),children:a.label},a.d))}),e.jsxs("select",{"aria-label":"Filtrar consumo por localidade",value:y,onChange:a=>{H(a.target.value),U("ALL")},children:[e.jsxs("option",{value:"ALL",children:["Todas as localidades (",Y.length,")"]}),Y.map(a=>e.jsx("option",{value:a.key,children:a.label},a.key))]}),e.jsxs("select",{"aria-label":"Filtrar consumo por unidade",value:P,onChange:a=>U(a.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",le.length,")"]}),le.map(a=>e.jsx("option",{value:String(a.id),children:E(a.name)},a.id))]}),e.jsxs("select",{"aria-label":"Filtrar tipo de equipamento","data-energy-scope-select":"true",value:Ee,onChange:a=>q(a.target.value),children:[e.jsx("option",{value:"ALL",children:"PCs + Ativos de Rede"}),e.jsx("option",{value:"MACHINES",children:"Somente PCs (com agente)"}),e.jsx("option",{value:"NETWORK",children:"Somente Impressoras e Rede"})]}),!V&&e.jsxs(Mt,{type:"button",onClick:kt,disabled:!$,children:[e.jsx(Xt,{size:13})," CSV"]}),ae&&C&&e.jsxs(Mt,{type:"button",onClick:C,"data-energy-open-settings":"true",children:[e.jsx(Aa,{size:13})," Tarifa (",D(J.effective_tariff_brl||1.125,3),"/kWh)"]}),ae&&R&&e.jsxs(Mt,{type:"button",onClick:R,"data-energy-open-shutdown":"true",children:[e.jsx($a,{size:13})," Desligamento auto"]}),e.jsx(Mt,{type:"button",onClick:K,title:"Atualizar dados de energia",children:e.jsx(As,{size:13})})]})]}),ve&&e.jsx(Vs,{$tone:"warn",children:e.jsx("span",{children:ve})}),Ue&&!$?e.jsx(St,{children:e.jsx(ps,{children:e.jsx("span",{style:{fontSize:"0.82rem",color:"#64748B"},children:"Calculando telemetria energética das unidades..."})})}):e.jsxs(e.Fragment,{children:[j==="REAL"&&g?e.jsxs(e.Fragment,{children:[e.jsxs(Ua,{children:[e.jsxs("span",{children:["Expediente padrão considerado: ",e.jsxs("strong",{children:[String(Q.startH).padStart(2,"0"),"h00 às ",String(Q.endH).padStart(2,"0"),"h00"]})," ","(",J.timezone||"America/Recife","). Fora do expediente: das"," ",e.jsxs("strong",{children:[String(Q.endH).padStart(2,"0"),"h01 às ",String(Math.max(0,Q.startH-1)).padStart(2,"0"),"h59"]}),". Valores medidos em tempo real pelo servidor; 6 meses e 1 ano são projeções lineares da base de 30 dias."]}),g.lastWeek7d.hasData&&g.weekDeltaPct!==null&&e.jsxs(mt,{$bg:g.weekDeltaPct<=0?"rgba(45,106,79,0.12)":"rgba(180,83,9,0.12)",$fg:g.weekDeltaPct<=0?"#166534":"#92400E",children:["7d vs semana anterior: ",g.weekDeltaPct>0?`+${g.weekDeltaPct}%`:`${g.weekDeltaPct}%`]})]}),e.jsx(qs,{children:Q.isInShift?`Agora, em expediente (${String(Q.startH).padStart(2,"0")}h às ${String(Q.endH).padStart(2,"0")}h)`:`Agora, fora do expediente (${String(Q.hour).padStart(2,"0")}h${String(Q.minute).padStart(2,"0")})`}),e.jsxs(Wa,{"data-energy-quick-summary":"true","data-energy-kpis":"REAL",children:[e.jsxs(Ge,{children:[e.jsxs("div",{children:[e.jsx("h4",{className:"ec-title",children:"Máquinas ligadas e desligadas"}),e.jsxs("div",{className:"ec-sub",children:[g.totalAssets," equipamentos monitorados"]})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14},children:[e.jsx(Xs,{size:88,stroke:11,centerLabel:String(g.onlineAssets),segments:[{value:g.onlineAssets,color:"#2D6A4F"},{value:g.offlineAssets,color:"#CBD5D1"}]}),e.jsxs("div",{className:"ec-legend",children:[e.jsxs("div",{className:"ec-leg-row",children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:"#2D6A4F"}}),"Online"]}),e.jsx("span",{className:"val",children:g.onlineAssets})]}),e.jsxs("div",{className:"ec-leg-row",children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:"#CBD5D1"}}),"Offline"]}),e.jsx("span",{className:"val",children:g.offlineAssets})]}),e.jsxs("div",{className:"ec-leg-row",style:{fontSize:"0.68rem",paddingTop:4,borderTop:"1px solid rgba(30,36,32,0.07)"},children:[e.jsx("span",{className:"lbl",children:"Computadores online"}),e.jsx("span",{className:"val",children:g.onlineMachines})]}),e.jsxs("div",{className:"ec-leg-row",style:{fontSize:"0.68rem"},children:[e.jsx("span",{className:"lbl",children:"Impressoras e rede"}),e.jsx("span",{className:"val",children:g.onlineNet})]})]})]})]}),e.jsxs(Ge,{children:[e.jsxs("div",{children:[e.jsx("h4",{className:"ec-title",children:"Gastando agora"}),e.jsx("div",{className:"ec-sub",children:"Só o que está online"})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"ec-big",children:[D(g.liveCostPerHourBrl),e.jsx("span",{className:"unit",children:"/h"})]}),e.jsxs("div",{className:"ec-sub",style:{marginTop:4},children:[Hs(g.liveWatts)," de potência ativa"]})]}),e.jsxs("div",{className:"ec-callout",children:[e.jsx("span",{children:Q.isInShift?`Previsão até as ${String(Q.endH).padStart(2,"0")}h00 (${Q.remainingLabel} restantes)`:"Projeção para 8h no ritmo atual"}),e.jsx("strong",{className:"val",children:D(Q.forecastUntilEndBrl)}),e.jsx("span",{className:"muted",children:"Conta simples: ritmo atual × horas restantes"})]})]}),e.jsxs(Ge,{children:[e.jsxs("div",{children:[e.jsx("h4",{className:"ec-title",children:"Economia das desligadas"}),e.jsx("div",{className:"ec-sub",children:"O que deixa de gastar agora"})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"ec-big green",children:[D(g.offlineSavedPerHourBrl),e.jsx("span",{className:"unit",children:"/h"})]}),e.jsxs("div",{className:"ec-sub",style:{marginTop:4},children:[g.offlineAssets," equipamentos sem consumo"]})]}),e.jsxs("div",{style:{marginTop:"auto",display:"flex",flexDirection:"column",gap:2},children:[e.jsxs("div",{className:"ec-row",children:[e.jsx("span",{children:"Hoje, de 00h até agora"}),e.jsx("span",{className:"rv",children:g.today.hasData?D(g.today.totalBrl):"Sem registro"})]}),e.jsxs("div",{className:"ec-row",children:[e.jsxs("span",{children:["Gasto delas em ",A===1?"24h":`${A}d`]}),e.jsx("span",{className:"rv",children:D(g.offlineHistoricalCostBrl)})]})]})]}),e.jsxs(Ge,{children:[e.jsxs("div",{children:[e.jsx("h4",{className:"ec-title",children:"Quem gasta agora"}),e.jsx("div",{className:"ec-sub",children:"Por categoria (online)"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14,marginTop:"auto",marginBottom:"auto"},children:[e.jsxs("div",{style:{fontFamily:"monospace",fontVariantNumeric:"tabular-nums",fontSize:"1.08rem",fontWeight:700,color:"#1E2420",whiteSpace:"nowrap"},children:[D(g.liveCostPerHourBrl),e.jsx("div",{style:{fontSize:"0.67rem",color:"#7B857F",fontWeight:500},children:"/hora"})]}),e.jsxs("div",{className:"ec-legend",children:[Le.items.map(a=>e.jsxs("div",{className:"ec-leg-row",children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:a.color}}),a.label]}),e.jsx("span",{className:"val",children:D(a.liveBrlPerHour)})]},a.key)),Le.liveGapBrl>.05&&e.jsxs("div",{className:"ec-leg-row",style:{fontSize:"0.66rem"},children:[e.jsx("span",{className:"lbl",children:"Demais online"}),e.jsx("span",{className:"val",children:D(Le.liveGapBrl)})]})]})]})]})]}),e.jsx(qs,{children:"Consumo por período, todo o parque"}),e.jsx(Ha,{children:Rt.map(a=>{const p=a.total>0?a.total:0,N=p>0?a.work/p*100:0,v=p>0?a.after/p*100:0;return e.jsxs(Ga,{type:"button",$active:a.active,$interactive:!!a.onClick,onClick:()=>a.onClick&&a.onClick(),title:a.onClick?`Clique para analisar o período de ${a.label}`:void 0,children:[e.jsxs("div",{className:"pt-label",children:[e.jsx("span",{children:a.label}),e.jsx("span",{className:"pt-tag",children:a.tag})]}),e.jsx("div",{className:"pt-val",children:a.hasData?D(a.total):"Sem reg."}),e.jsxs("div",{className:"pt-bar","aria-hidden":"true",children:[e.jsx("div",{className:"work",style:{width:`${N}%`}}),e.jsx("div",{className:"after",style:{width:`${v}%`}})]}),e.jsxs("div",{className:"pt-line",children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:"#2D6A4F"}}),"Dentro"]}),e.jsx("span",{className:"num",children:a.hasData?D(a.work):"—"})]}),e.jsxs("div",{className:"pt-line",children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:"#92400E"}}),"Fora"]}),e.jsx("span",{className:"num",children:a.hasData?D(a.after):"—"})]})]},a.key)})}),e.jsxs(Va,{children:[e.jsxs(Ge,{children:[e.jsxs("div",{children:[e.jsx("h4",{className:"ec-title",children:"Dentro × fora do expediente"}),e.jsx("div",{className:"ec-sub",children:A===1?"Últimas 24 horas":`Últimos ${A} dias`})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14},children:[e.jsx(Xs,{size:88,stroke:12,centerLabel:`${Math.round(g.afterHoursPct)}%`,segments:[{value:g.afterHoursKwh,color:"#92400E"},{value:g.workKwh,color:"#2D6A4F"}]}),e.jsxs("div",{className:"ec-legend",children:[e.jsxs("div",{className:"ec-leg-row",children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:"#2D6A4F"}}),"Dentro (",at,")"]}),e.jsx("span",{className:"val",children:D(g.workCostBrl)})]}),e.jsxs("div",{className:"ec-leg-row",children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:"#92400E"}}),"Fora do expediente"]}),e.jsx("span",{className:"val",children:D(g.afterHoursCostBrl)})]}),e.jsxs("div",{style:{fontSize:"0.68rem",color:"#7B857F",marginTop:4,lineHeight:1.35},children:[ie(g.periodKwh,2)," kWh totais · ",ie(g.afterHoursKwh,2)," kWh fora do horário."]})]})]})]}),e.jsxs(Ge,{children:[e.jsxs("div",{children:[e.jsx("h4",{className:"ec-title",children:"Por categoria"}),e.jsxs("div",{className:"ec-sub",children:["Acumulado em ",A===1?"24 horas":`${A} dias`]})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14,marginTop:"auto",marginBottom:"auto"},children:[e.jsx("div",{style:{fontFamily:"monospace",fontVariantNumeric:"tabular-nums",fontSize:"1.08rem",fontWeight:700,color:"#1E2420",whiteSpace:"nowrap"},children:D(g.periodCostBrl)}),e.jsxs("div",{className:"ec-legend",children:[Le.items.map(a=>e.jsxs("div",{className:"ec-leg-row",children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:a.color}}),a.label]}),e.jsx("span",{className:"val",children:D(a.periodCostBrl)})]},a.key)),Le.periodGapBrl>.25&&e.jsxs("div",{className:"ec-leg-row",style:{fontSize:"0.66rem"},children:[e.jsx("span",{className:"lbl",children:"Demais equipamentos"}),e.jsx("span",{className:"val",children:D(Le.periodGapBrl)})]})]})]})]}),e.jsxs(Ge,{children:[e.jsxs("div",{children:[e.jsx("h4",{className:"ec-title",children:"Fora do expediente"}),e.jsx("div",{className:"ec-sub",children:"Equipamentos com gasto fora do horário"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"baseline",gap:14,flexWrap:"wrap"},children:[e.jsxs("div",{children:[e.jsx("span",{className:"ec-big amber",children:we.count})," ",e.jsx("span",{style:{fontSize:"0.73rem",color:"#64748B"},children:"ativos"})]}),e.jsxs("div",{children:[e.jsx("span",{className:"ec-big",children:D(we.totalCostBrl)})," ",e.jsx("span",{style:{fontSize:"0.73rem",color:"#64748B"},children:"gasto"})]})]}),e.jsx("div",{style:{fontSize:"0.72rem",color:"#5B655F",lineHeight:1.4,marginTop:"auto"},children:we.in24hUnits>0?`Desses, ${we.in24hUnits} ficam em unidades 24h e podem ser considerados normais.`:"Estações ligadas fora do expediente são candidatas a desligamento automático."}),ae&&R&&e.jsx(qa,{type:"button",onClick:R,children:"Configurar desligamento automático ›"})]})]})]}):j==="REAL"?e.jsx(Gs,{"data-energy-kpis":"REAL",children:e.jsxs(ct,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Total no período (",A===1?"24h":`${A}d`,")"]}),e.jsx("span",{className:"k-val",children:D(Re.period_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[ie(Re.period_kwh,2)," kWh"]})]})}):e.jsxs(e.Fragment,{children:[e.jsxs(Gs,{"data-energy-kpis":"INSTALLED",children:[e.jsxs(ct,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Potência da frota"]}),e.jsx("span",{className:"k-val",children:qe(ue.total_installed_watts)}),e.jsxs("span",{className:"k-sub",children:[ue.total_assets||0," equipamento(s) (",ue.machines_count||0," PCs · ",ue.network_devices_count||0," rede)"]})]}),e.jsxs(ct,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por hora"]}),e.jsx("span",{className:"k-val",children:D((gt=ue.per_hour)==null?void 0:gt.cost_brl,3)}),e.jsxs("span",{className:"k-sub",children:[ie((Ke=ue.per_hour)==null?void 0:Ke.kwh,3)," kWh/hora (todos em operação)"]})]}),e.jsxs(ct,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por dia"]}),e.jsx("span",{className:"k-val",children:D((ke=ue.per_day)==null?void 0:ke.cost_brl)}),e.jsxs("span",{className:"k-sub",children:[ie((Qe=ue.per_day)==null?void 0:Qe.kwh,2)," kWh/dia (conforme expediente de cada unidade)"]})]}),e.jsxs(ct,{$dot:"#0F766E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por mês"]}),e.jsx("span",{className:"k-val",children:D((Pe=ue.per_month)==null?void 0:Pe.cost_brl)}),e.jsxs("span",{className:"k-sub",children:[ie((ft=ue.per_month)==null?void 0:ft.kwh,1)," kWh/mês · ",J.utility_provider||"Neoenergia PE"]})]}),e.jsxs(ct,{$dot:"#475569",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Pegada mensal estimada"]}),e.jsxs("span",{className:"k-val",children:[ie((re=ue.per_month)==null?void 0:re.co2_kg,1)," kg"]}),e.jsx("span",{className:"k-sub",children:"CO₂ eq./mês (matriz elétrica Brasil · SIN)"})]})]}),e.jsx(Vs,{$tone:"ok",children:e.jsxs("span",{children:[e.jsx("strong",{children:"Modo Projeção por Frota Cadastrada:"})," calcula o consumo por ",e.jsx("strong",{children:"hora, dia e mês"})," considerando todos os equipamentos cadastrados em cada unidade — ",e.jsx("strong",{children:"mesmo que estejam desligados agora"})," (PCs/impressoras pelo expediente da unidade; switches, roteadores e APs em regime 24h)."]})})]}),e.jsxs(Ma,{children:[e.jsxs(St,{children:[e.jsx(Ft,{children:e.jsxs("div",{children:[e.jsx("h3",{children:j==="REAL"?`Curva de consumo real (${A===1?"últimas 24h":`últimos ${A} dias`})`:"Custo mensal projetado por unidade (R$/mês)"}),e.jsx("span",{className:"sub",children:j==="REAL"?"Separação automática entre expediente e consumo fora do horário":"Baseado na quantidade e perfil de hardware cadastrado em cada unidade"})]})}),e.jsx(ps,{children:j==="REAL"?de.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B",padding:"18px 0"},children:"Aguardando as primeiras amostras horárias das máquinas online. O acumulador registra o consumo a cada 60 segundos automaticamente."}):e.jsxs(Fa,{children:[e.jsx("div",{className:"bars",children:de.slice(-24).map(a=>{const p=Math.max(4,Math.round(a.total_kwh/Tt*100)),N=a.total_kwh>0?a.after_hours_kwh/a.total_kwh*p:0,v=Math.max(0,p-N);return e.jsxs("div",{className:"col",title:`${a.label}: ${ie(a.total_kwh,3)} kWh (${D(a.cost_brl)}) · Expediente: ${ie(a.work_kwh,3)} kWh · Fora: ${ie(a.after_hours_kwh,3)} kWh`,children:[N>.5&&e.jsx("div",{className:"seg-after",style:{height:`${N}%`}}),v>.5&&e.jsx("div",{className:"seg-work",style:{height:`${v}%`}})]},a.key)})}),e.jsx("div",{className:"labels",children:de.slice(-24).map((a,p,N)=>e.jsx("span",{className:"lbl",children:N.length<=12||p%2===0?a.label:""},a.key))}),e.jsxs("div",{className:"legend",children:[e.jsxs("span",{children:[e.jsx("span",{className:"dot",style:{background:"#2D6A4F"}}),"Horário de expediente"]}),e.jsxs("span",{children:[e.jsx("span",{className:"dot",style:{background:"#D97706"}}),"Fora do expediente"]})]})]}):Ie.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma unidade cadastrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:Ie.slice(0,8).map(a=>{const p=Math.max(4,Math.round(a.installed_month_brl/xt*100));return e.jsxs(us,{children:[e.jsxs("div",{className:"top",children:[e.jsxs("span",{className:"u-name",children:[E(a.unit_name),a.is_24h?" (24h)":""]}),e.jsxs("span",{className:"u-val",children:[D(a.installed_month_brl),"/mês"]})]}),e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill-work",style:{width:`${p}%`}})}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[a.total_machines," PC(s) · ",a.total_network_devices," rede · ",qe(a.installed_watts)]}),e.jsxs("span",{children:[D(a.installed_hour_brl,3),"/h · ",D(a.installed_day_brl),"/dia"]})]})]},a.unit_id)})})})]}),e.jsxs(St,{children:[e.jsxs(Ft,{children:[e.jsxs("div",{children:[e.jsx("h3",{children:ye==="LOCALITY"?"Consumo por localidade (bairro)":j==="REAL"?"Unidades que mais consomem (real)":"Distribuição por unidade (hora / dia / mês)"}),e.jsxs("span",{className:"sub",children:["Clique em um item para filtrar · Tarifa: ",D(J.effective_tariff_brl||1.125,3),"/kWh"]})]}),e.jsxs(ms,{children:[e.jsx("button",{type:"button",className:ye==="UNIT"?"active":"",onClick:()=>O("UNIT"),children:"Unidades"}),e.jsx("button",{type:"button",className:ye==="LOCALITY"?"active":"",onClick:()=>O("LOCALITY"),children:"Localidades"})]})]}),e.jsx(ps,{children:ye==="LOCALITY"?S.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma localidade encontrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:(()=>{const a=Math.max(.01,...S.map(p=>j==="INSTALLED"?p.installedMonthBrl:p.periodCostBrl||p.liveWatts));return S.slice(0,8).map(p=>{const N=j==="INSTALLED"?p.installedMonthBrl:p.periodCostBrl>0?p.periodCostBrl:p.liveWatts,v=Math.max(3,Math.round(N/a*100)),w=j==="REAL"&&p.periodKwh>0?p.afterHoursKwh/p.periodKwh:0,G=Math.max(0,v*(1-w)),k=Math.max(0,v*w);return e.jsxs(us,{onClick:()=>{H(y===p.key?"ALL":p.key),U("ALL")},style:{cursor:"pointer"},title:`Clique para filtrar pela localidade ${p.label}`,children:[e.jsxs("div",{className:"top",children:[e.jsx("span",{className:"u-name",children:p.label}),e.jsx("span",{className:"u-val",children:j==="INSTALLED"?`${D(p.installedMonthBrl)}/mês`:`${D(p.periodCostBrl)} · ${D(p.liveCostPerHourBrl)}/h`})]}),e.jsxs("div",{className:"track",children:[e.jsx("div",{className:"fill-work",style:{width:`${G}%`}}),k>.5&&e.jsx("div",{className:"fill-after",style:{width:`${k}%`}})]}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[p.unitsCount," unidade(s) · ",p.onlineAssets,"/",p.totalAssets," ligados (",Hs(p.liveWatts),")"]}),e.jsxs("span",{children:["Fora exp.: ",D(p.afterHoursCostBrl)]})]})]},p.key)})})()}):Ie.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma unidade encontrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:Ie.slice(0,7).map(a=>{const p=j==="INSTALLED"?a.installed_month_brl:a.period_cost_brl>0?a.period_cost_brl:a.live_watts,N=Math.max(3,Math.round(p/xt*100)),v=j==="REAL"&&a.period_kwh>0?a.after_hours_kwh/a.period_kwh:0,w=Math.max(0,N*(1-v)),G=Math.max(0,N*v),k=j==="INSTALLED"?a.top_installed_consumer:a.top_consumer,B=Number(a.live_watts||0)/1e3*Number(a.effective_tariff_brl||J.effective_tariff_brl||1.125);return e.jsxs(us,{onClick:()=>U(Z=>String(Z)===String(a.unit_id)?"ALL":String(a.unit_id)),style:{cursor:"pointer"},title:`Clique para filtrar por ${E(a.unit_name)}`,children:[e.jsxs("div",{className:"top",children:[e.jsxs("span",{className:"u-name",children:[E(a.unit_name),a.is_24h&&e.jsx(mt,{$bg:"rgba(29,78,216,0.1)",$fg:"#1D4ED8",style:{marginLeft:6},children:"24h"})]}),e.jsx("span",{className:"u-val",children:j==="INSTALLED"?`${ie(a.installed_month_kwh,1)} kWh/mês`:a.period_cost_brl>0?`${D(a.period_cost_brl)} · ${D(B)}/h`:`${D(B)}/h (${qe(a.live_watts)})`})]}),e.jsxs("div",{className:"track",children:[e.jsx("div",{className:"fill-work",style:{width:`${w}%`}}),G>.5&&e.jsx("div",{className:"fill-after",style:{width:`${G}%`}})]}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[E(a.neighborhood)," ·"," ",j==="INSTALLED"?`${a.total_machines} PC(s) + ${a.total_network_devices} rede`:`${a.online_machines}/${a.total_machines} PCs ligados · ${qe(a.live_watts)}`]}),e.jsx("span",{children:k?`Maior: ${k.name}`:"Sem equipamentos"})]})]},a.unit_id)})})})]})]}),j==="REAL"&&g&&e.jsxs(Ka,{children:[e.jsxs(Ge,{children:[e.jsxs("div",{children:[e.jsx("h4",{className:"ec-title",children:"Simulação de economia"}),e.jsx("div",{className:"ec-sub",children:"Se máquinas ociosas desligarem automaticamente após o expediente"})]}),e.jsxs(Ya,{children:[e.jsxs(hs,{children:[e.jsx("span",{className:"sp-lbl",children:"Economia por dia"}),e.jsx("span",{className:"sp-val",children:D(we.savingsDay)})]}),e.jsxs(hs,{children:[e.jsx("span",{className:"sp-lbl",children:"Economia por mês"}),e.jsx("span",{className:"sp-val",children:D(we.savingsMonth)})]}),e.jsxs(hs,{children:[e.jsx("span",{className:"sp-lbl",children:"Economia por ano"}),e.jsx("span",{className:"sp-val",children:D(we.savingsYear)})]})]}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#7B857F",lineHeight:1.4},children:"Estimativa conservadora: 70% do gasto fora do expediente, preservando unidades 24h e ativos essenciais de rede."})]}),e.jsxs(Ge,{children:[e.jsxs("div",{children:[e.jsx("h4",{className:"ec-title",children:"Regras do cálculo"}),e.jsx("div",{className:"ec-sub",children:"Parâmetros ativos neste servidor"})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:2},children:[e.jsxs("div",{className:"ec-row",children:[e.jsx("span",{children:"Expediente padrão"}),e.jsxs("span",{className:"rv",children:[String(Q.startH).padStart(2,"0"),"h00 às ",String(Q.endH).padStart(2,"0"),"h00"]})]}),e.jsxs("div",{className:"ec-row",children:[e.jsx("span",{children:"Unidades em plantão 24h"}),e.jsx("span",{className:"rv",children:we.units24hCount>0?`${we.units24hCount} unidade(s)`:"Nenhuma cadastrada"})]}),e.jsxs("div",{className:"ec-row",children:[e.jsx("span",{children:"Impressoras e rede"}),e.jsx("span",{className:"rv",children:"Medição contínua"})]}),e.jsxs("div",{className:"ec-row",children:[e.jsxs("span",{children:["Tarifa configurada (",J.city_name||"Ipojuca - PE",")"]}),e.jsxs("span",{className:"rv",children:[D(J.effective_tariff_brl||1.125,3),"/kWh"]})]}),e.jsxs("div",{className:"ec-row",children:[e.jsx("span",{children:"Pegada CO₂ no período (SIN)"}),e.jsxs("span",{className:"rv",children:[ie(g.periodKwh*Number(J.co2_kg_per_kwh||.0385),2)," kg"]})]})]})]})]}),e.jsxs(St,{"data-energy-units-table":"true",children:[e.jsx(Ft,{children:e.jsxs("div",{children:[e.jsx("h3",{children:"Detalhamento energético por unidade"}),e.jsx("span",{className:"sub",children:j==="INSTALLED"?"Projeção de custo por hora, dia e mês com todos os equipamentos cadastrados na unidade":`Medição real acumulada nos últimos ${A===1?"24h":`${A} dias`} + potência atual ligada`})]})}),e.jsx(Ks,{children:e.jsxs(Ys,{children:[e.jsx("thead",{children:j==="INSTALLED"?e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade / Bairro"}),e.jsx("th",{children:"Frota cadastrada"}),e.jsx("th",{children:"Regime"}),e.jsx("th",{className:"num",children:"Potência instalada"}),e.jsx("th",{className:"num",children:"Por hora"}),e.jsx("th",{className:"num",children:"Por dia"}),e.jsx("th",{className:"num",children:"Por mês"}),e.jsx("th",{children:"Maior consumidor"})]}):e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade / Bairro"}),e.jsx("th",{children:"Ligados agora"}),e.jsx("th",{className:"num",children:"Potência agora"}),e.jsxs("th",{className:"num",children:["Consumo (",A===1?"24h":`${A}d`,")"]}),e.jsxs("th",{className:"num",children:["Custo (",A===1?"24h":`${A}d`,")"]}),e.jsx("th",{className:"num",children:"Fora expediente"}),e.jsx("th",{children:"Maior consumidor"})]})}),e.jsx("tbody",{children:Ie.map(a=>{var N,v,w;const p=j==="INSTALLED"?a.top_installed_consumer:a.top_consumer;return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:E(a.unit_name)}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:E(a.neighborhood)})]}),j==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsxs("td",{children:[e.jsx("strong",{children:a.total_machines})," PC(s) · ",e.jsx("strong",{children:a.total_network_devices})," rede"]}),e.jsx("td",{children:e.jsx(mt,{$bg:a.is_24h?"rgba(29,78,216,0.1)":"rgba(45,106,79,0.1)",$fg:a.is_24h?"#1D4ED8":"#166534",children:a.is_24h?"24h · 30d/mês":`${(N=a.schedule)==null?void 0:N.work_start_hour}h–${(v=a.schedule)==null?void 0:v.work_end_hour}h (${(w=a.schedule)==null?void 0:w.days_per_month}d/mês)`})}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:qe(a.installed_watts)})}),e.jsxs("td",{className:"num",children:[e.jsx("div",{children:D(a.installed_hour_brl,3)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[ie(a.installed_hour_kwh,3)," kWh"]})]}),e.jsxs("td",{className:"num",children:[e.jsx("div",{children:D(a.installed_day_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[ie(a.installed_day_kwh,2)," kWh"]})]}),e.jsxs("td",{className:"num",children:[e.jsx("strong",{style:{color:"#166534"},children:D(a.installed_month_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[ie(a.installed_month_kwh,1)," kWh"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("td",{children:[e.jsx("strong",{children:a.online_machines}),"/",a.total_machines," PCs ·"," ",e.jsx("strong",{children:a.online_network_devices}),"/",a.total_network_devices," rede"]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:qe(a.live_watts)})}),e.jsxs("td",{className:"num",children:[ie(a.period_kwh,2)," kWh"]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:D(a.period_cost_brl)})}),e.jsxs("td",{className:"num",children:[e.jsx("span",{style:{color:a.after_hours_cost_brl>0?"#B45309":"#64748B",fontWeight:600},children:D(a.after_hours_cost_brl)}),a.after_hours_pct>0&&e.jsxs("div",{style:{fontSize:"0.67rem",color:"#B45309"},children:[ie(a.after_hours_pct,1),"%"]})]})]}),e.jsx("td",{children:p?e.jsxs("span",{style:{fontSize:"0.74rem",fontWeight:600},children:[p.name," ",e.jsxs("span",{style:{fontFamily:"monospace",color:"#64748B",fontWeight:500},children:["(",qe(j==="INSTALLED"?p.installed_watts:p.live_watts),")"]})]}):e.jsx("span",{style:{color:"#94A3B8"},children:"—"})})]},a.unit_id)})})]})})]}),e.jsxs(St,{"data-energy-consumers-table":"true",children:[e.jsxs(Ft,{children:[e.jsxs("div",{children:[e.jsxs("h3",{children:["Equipamentos que mais consomem energia (",rt.length,")"]}),e.jsx("span",{className:"sub",children:"Identifique quais computadores, impressoras ou switches mais puxam potência e pesam na fatura"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[e.jsxs(za,{children:[e.jsx("span",{className:"ico",children:e.jsx(bs,{size:13})}),e.jsx("input",{type:"text",placeholder:"Buscar máquina, CPU, unidade ou ativo...",value:L,onChange:a=>be(a.target.value)})]}),e.jsxs(ms,{children:[e.jsx("button",{type:"button",className:ne==="COST"?"active":"",onClick:()=>pe("COST"),children:"Maior custo"}),e.jsx("button",{type:"button",className:ne==="WATTS"?"active":"",onClick:()=>pe("WATTS"),children:"Maior potência (W)"})]})]})]}),e.jsx(Ks,{children:rt.length===0?e.jsx("div",{style:{padding:28,textAlign:"center",fontSize:"0.8rem",color:"#64748B"},children:"Nenhum equipamento encontrado para os filtros aplicados."}):e.jsxs(Ys,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Equipamento / Hardware"}),e.jsx("th",{children:"Unidade & Setor"}),e.jsx("th",{children:"Perfil & Origem"}),e.jsx("th",{className:"num",children:j==="INSTALLED"?"Potência típica":"Potência agora"}),j==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsx("th",{className:"num",children:"Por hora"}),e.jsx("th",{className:"num",children:"Por dia"}),e.jsx("th",{className:"num",children:"Por mês"})]}):e.jsxs(e.Fragment,{children:[e.jsxs("th",{className:"num",children:["Consumo (",A===1?"24h":`${A}d`,")"]}),e.jsxs("th",{className:"num",children:["Custo (",A===1?"24h":`${A}d`,")"]}),e.jsx("th",{className:"num",children:"Fora expediente"})]})]})}),e.jsx("tbody",{children:rt.slice(0,40).map(a=>{const p=a.asset_type==="MACHINE"&&u,N=a.power_plan==="HIGH_PERFORMANCE"||a.power_plan==="ULTIMATE";return e.jsxs("tr",{className:p?"clickable":"",onClick:()=>{p&&u(a.asset_id)},children:[e.jsx("td",{children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:9},children:[e.jsx("span",{style:{width:28,height:28,borderRadius:7,background:a.is_online?"rgba(45,106,79,0.1)":"rgba(100,116,139,0.1)",color:a.is_online?"#2D6A4F":"#64748B",display:"inline-flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:sr(a)}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontWeight:700,display:"flex",alignItems:"center",gap:6},children:[e.jsx("span",{children:a.name}),e.jsx(mt,{$bg:a.is_online?"rgba(31,122,84,0.11)":"rgba(100,116,139,0.12)",$fg:a.is_online?"#166534":"#475569",children:a.is_online?"Ligado":"Desligado"})]}),e.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[a.subtitle||"—",a.cpu_tdp_watts?` · TDP ${a.cpu_tdp_watts}W`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:E(a.unit_name)}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B",display:"flex",alignItems:"center",gap:3},children:a.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(Yt,{size:10})," ",E(a.sector_name)]}):"—"})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",gap:5,flexWrap:"wrap"},children:[e.jsx(mt,{$bg:"rgba(30,36,32,0.06)",$fg:"#334155",children:Ja[a.inferred_chassis]||a.inferred_chassis}),N&&e.jsx(mt,{$bg:"rgba(217,119,6,0.14)",$fg:"#92400E",title:"Plano Windows em Alto Desempenho consome mais em ociosidade",children:er[a.power_plan]})]}),e.jsx("div",{style:{fontSize:"0.68rem",color:"#64748B",marginTop:2},children:Za[a.estimation_source]||a.estimation_source})]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:qe(j==="INSTALLED"?a.installed_watts:a.live_watts)})}),j==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsx("td",{className:"num",children:D(a.installed_hour_brl,3)}),e.jsx("td",{className:"num",children:D(a.installed_day_brl)}),e.jsxs("td",{className:"num",children:[e.jsx("strong",{style:{color:"#166534"},children:D(a.installed_month_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[ie(a.installed_month_kwh,1)," kWh"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("td",{className:"num",children:[e.jsxs("div",{children:[ie(a.period_kwh,2)," kWh"]}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[ie(a.online_hours,1),"h ligado"]})]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:D(a.period_cost_brl)})}),e.jsx("td",{className:"num",children:e.jsx("span",{style:{color:a.after_hours_cost_brl>0?"#B45309":"#64748B",fontWeight:600},children:D(a.after_hours_cost_brl)})})]})]},`${a.asset_type}-${a.asset_id}`)})})]})})]})]})]})}const rr=h.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,or=h.section`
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
`,ir=h.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,nr=h.div`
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
`,lr=h.div`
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
`,dr=h.button`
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
`,Qs=h.button`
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
`,cr=h.div`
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
`,mr=h.button`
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
`,pr=h.div`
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
`,ur=h.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,zt=h.div`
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
`,yt=h.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
`,Ut=h.div`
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
`,vt=h.div`
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Js=h.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
  gap: 10px;
`,Xe=h.div`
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
`,hr=h.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`,At=h.div`
  width: 100%;
  overflow-x: auto;
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: 8px;
`,$t=h.table`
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
`,xr=h.span`
  display: inline-block;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 700;
  margin: 0 4px 3px 0;
  background: ${({$tone:t})=>t==="crit"?"rgba(200, 30, 30, 0.11)":"rgba(217, 119, 6, 0.13)"};
  color: ${({$tone:t})=>t==="crit"?"#991B1B":"#92400E"};
`,gr=h.div`
  padding: 9px 13px;
  border-radius: 7px;
  font-size: 0.77rem;
  font-weight: 600;
  background: ${({$err:t})=>t?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.10)"};
  color: ${({$err:t})=>t?"#991B1B":"#166534"};
  border: 1px solid ${({$err:t})=>t?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,fr=[{key:"SLA",label:"1. SLA & Disponibilidade"},{key:"ENERGY",label:"2. Consumo de Energia"},{key:"PRINTING",label:"3. Auditoria de Impressões (LGPD)"},{key:"INVENTORY",label:"4. Inventário Crítico & Produtividade TI"}];function me(t,o=2){return Number(t||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:o,maximumFractionDigits:o})}function De(t,o=1){return Number(t||0).toLocaleString("pt-BR",{minimumFractionDigits:o,maximumFractionDigits:o})}function Qt(t){if(!t)return"—";const o=new Date(t);return Number.isNaN(o.getTime())?String(t):o.toLocaleDateString("pt-BR",{timeZone:"America/Recife"})}function ma(t){if(!t)return"—";const o=new Date(t);return Number.isNaN(o.getTime())?String(t):o.toLocaleString("pt-BR",{timeZone:"America/Recife"})}function z(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const br={PRINTER:"Impressora",SWITCH:"Switch",ROUTER:"Roteador",ACCESS_POINT:"Access Point",UPS:"Nobreak",OTHER:"Rede"};function pa(t){return t.asset_type==="MACHINE"?$s(t.inferred_chassis||t.chassis_type||"DESKTOP"):br[String(t.device_type||"").toUpperCase()]||"Rede"}function _r(t,o){var be,ne,pe,$;const x=new Set(o),r=t.sla||{},u=t.energy||{},C=t.printing||{},R=t.inventory_support||{},j=R.chassis_breakdown||{},A=(t.by_unit_consolidated||[]).map(f=>`<tr>
        <td><strong>${z(E(f.unit_name))}</strong></td>
        <td>${z(E(f.neighborhood))}</td>
        <td class="num">${f.online_machines}/${f.total_machines}</td>
        <td class="num">${f.desktops_count||0}D · ${f.laptops_count||0}NB${f.other_chassis_count?` · ${f.other_chassis_count}O`:""}</td>
        <td class="num">${f.online_network_devices}/${f.total_network_devices}</td>
        <td class="num">${De(f.availability_pct,1)}%</td>
        <td class="num">${z(me(f.energy_real_brl))}</td>
        <td class="num">${z(me(f.energy_installed_month_brl))}</td>
        <td class="num">${Number(f.printed_pages||0).toLocaleString("pt-BR")}</td>
        <td class="num">${f.open_alerts}</td>
      </tr>`).join(""),l=x.has("SLA")?`<section class="block">
        <h2>1. SLA, Disponibilidade e Consolidado por Unidade</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Disponibilidade Geral</span><strong>${De(r.overall_availability_pct,1)}%</strong></div>
          <div class="kpi"><span>Frota (Desktop × Notebook)</span><strong>${j.desktops||0} Desk · ${j.laptops||0} Note</strong></div>
          <div class="kpi"><span>Ativos de Rede Online</span><strong>${r.online_network_devices||0} / ${r.total_network_devices||0}</strong></div>
          <div class="kpi"><span>Alertas Abertos / Inativos &gt;24h</span><strong>${r.open_alerts||0} / ${r.inactive_24h_count||0}</strong></div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Unidade</th><th>Bairro</th><th class="num">PCs</th><th class="num">Desk/Note</th><th class="num">Rede</th><th class="num">Disp.</th>
              <th class="num">Energia Real</th><th class="num">Frota / Mês</th><th class="num">Páginas</th><th class="num">Alertas</th>
            </tr>
          </thead>
          <tbody>${A||'<tr><td colspan="10">Sem unidades no filtro.</td></tr>'}</tbody>
        </table>
      </section>`:"",y=(u.top_consumers||[]).slice(0,12).map(f=>`<tr>
        <td><strong>${z(E(f.name))}</strong></td>
        <td>${z(E(f.unit_name))}</td>
        <td>${z(pa(f))}</td>
        <td class="num">${Math.round(Number(f.live_watts||0))} W</td>
        <td class="num">${De(f.period_kwh,2)} kWh</td>
        <td class="num">${z(me(f.period_cost_brl))}</td>
      </tr>`).join(""),H=x.has("ENERGY")?`<section class="block">
        <h2>2. Consumo de Energia Elétrica (${z(u.city_name||"Ipojuca - PE")} · ${z(u.utility_provider||"Neoenergia Pernambuco")})</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Consumo Real (Ligados)</span><strong>${De(u.real_kwh,2)} kWh (${z(me(u.real_cost_brl))})</strong></div>
          <div class="kpi"><span>Fora do Expediente</span><strong>${z(me(u.after_hours_cost_brl))}</strong></div>
          <div class="kpi"><span>Frota Instalada (Dia / Mês)</span><strong>${z(me(u.installed_day_brl))} / ${z(me(u.installed_month_brl))}</strong></div>
          <div class="kpi"><span>Tarifa Efetiva / CO₂</span><strong>${z(me(u.effective_tariff_brl,3))}/kWh · ${De(u.co2_kg,2)} kg</strong></div>
        </div>
        <table>
          <thead><tr><th>Equipamento</th><th>Unidade</th><th>Tipo</th><th class="num">Potência</th><th class="num">kWh Período</th><th class="num">Custo Real</th></tr></thead>
          <tbody>${y||'<tr><td colspan="6">Sem registros energéticos no período.</td></tr>'}</tbody>
        </table>
      </section>`:"",P=!!C.has_cost_configured,U=f=>f!=null?Number(f).toLocaleString("pt-BR",{style:"currency",currency:"BRL"}):"—",ye=(C.by_printer||[]).slice(0,15).map(f=>{const ce=Number(f.snmp_color_pages_period||0)>0?`${Number(f.snmp_pages_period||0).toLocaleString("pt-BR")} <small style="color:#64748B">(P&amp;B ${Number(f.snmp_mono_pages_period||0).toLocaleString("pt-BR")} / Cor ${Number(f.snmp_color_pages_period||0).toLocaleString("pt-BR")})</small>`:Number(f.snmp_pages_period||0).toLocaleString("pt-BR");return`<tr>
          <td><strong>${z(E(f.name))}</strong>${f.is_color_printer?' <small style="color:#1D4ED8">[Cor]</small>':""}</td>
          <td>${z(E(f.unit_name))}</td>
          <td>${z(f.address)}</td>
          <td class="num">${f.min_toner_pct!==null&&f.min_toner_pct!==void 0?`${f.min_toner_pct}%`:"—"}</td>
          <td class="num">${f.jobs_count}</td>
          <td class="num">${Number(f.pages_total||0).toLocaleString("pt-BR")}</td>
          <td class="num"><strong>${ce}</strong></td>
          ${P?`<td class="num">${f.cost_configured?z(U(f.estimated_cost_brl)):"—"}</td>`:""}
        </tr>`}).join(""),O=(C.by_user||[]).slice(0,15).map(f=>`<tr>
        <td><strong>${z(f.user_name)}</strong></td>
        <td>${z((f.machines||[]).join(", ")||"—")}</td>
        <td class="num">${f.jobs_count}</td>
        <td class="num"><strong>${Number(f.pages_total||0).toLocaleString("pt-BR")}</strong></td>
      </tr>`).join(""),Ee=x.has("PRINTING")?`<section class="block">
        <h2>3. Auditoria de Impressões (LGPD — Sem Coleta de Nomes de Documentos)</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Auditado (Agentes)</span><strong>${Number(C.total_pages||0).toLocaleString("pt-BR")}</strong></div>
          <div class="kpi"><span>Real Impressoras (SNMP)</span><strong>${Number(C.total_snmp_pages||0).toLocaleString("pt-BR")}</strong></div>
          <div class="kpi"><span>Trabalhos Impressos</span><strong>${Number(C.total_jobs||0).toLocaleString("pt-BR")}</strong></div>
          ${P?`<div class="kpi"><span>Custo Estimado</span><strong>${z(U(C.total_estimated_cost_brl))}</strong></div>`:`<div class="kpi"><span>Usuários Auditados / Falhas</span><strong>${C.unique_users||0} / ${C.total_errors||0}</strong></div>`}
        </div>
        <h3>Por Impressora</h3>
        <table>
          <thead><tr><th>Impressora</th><th>Unidade</th><th>Endereço</th><th class="num">Toner Mín.</th><th class="num">Trabalhos</th><th class="num">Agentes</th><th class="num">Período (SNMP)</th>${P?'<th class="num">Custo (R$)</th>':""}</tr></thead>
          <tbody>${ye||`<tr><td colspan="${P?8:7}">Sem impressões auditadas no período.</td></tr>`}</tbody>
        </table>
        <h3>Por Usuário</h3>
        <table>
          <thead><tr><th>Usuário</th><th>Estações</th><th class="num">Trabalhos</th><th class="num">Páginas</th></tr></thead>
          <tbody>${O||'<tr><td colspan="4">Sem impressões por usuário no período.</td></tr>'}</tbody>
        </table>
      </section>`:"",q=(R.critical_machines||[]).slice(0,20).map(f=>`<tr>
        <td><strong>${z(f.hostname)}</strong></td>
        <td>${z(f.chassis_label||$s(f.chassis_type))}</td>
        <td>${z(E(f.unit_name))}</td>
        <td class="num">${f.ram_gb} GB</td>
        <td class="num">${f.disk_usage_pct}%</td>
        <td>${z((f.hardware_flags||[]).join(" · "))}</td>
      </tr>`).join(""),L=x.has("INVENTORY")?`<section class="block">
        <h2>4. Inventário Crítico &amp; Produtividade da Equipe de TI</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Composição da Frota</span><strong>${j.desktops||0} Desktops · ${j.laptops||0} Notebooks</strong></div>
          <div class="kpi"><span>Acessos Remotos / Tarefas / Chat</span><strong>${R.remote_sessions_count||0} / ${R.remote_tasks_count||0} / ${R.chat_messages_count||0}</strong></div>
          <div class="kpi"><span>Desligamentos Auto / Adiamentos</span><strong>${R.auto_shutdowns_count||0} / ${R.user_defers_count||0}</strong></div>
          <div class="kpi"><span>Estações com Alerta Hardware</span><strong>${R.critical_hardware_count||0}</strong></div>
        </div>
        <table>
          <thead><tr><th>Estação</th><th>Tipo</th><th>Unidade</th><th class="num">RAM</th><th class="num">Disco</th><th>Pontos de Atenção</th></tr></thead>
          <tbody>${q||'<tr><td colspan="6">Nenhuma estação com hardware crítico detectado.</td></tr>'}</tbody>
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
      <div class="sub">Prefeitura do Ipojuca · Secretaria Municipal de Saúde · Escopo: <strong>${z(E((be=t.filters)==null?void 0:be.scope_label))}</strong></div>
    </div>
    <div class="meta">
      <div><strong>Período:</strong> ${z((ne=t.period)==null?void 0:ne.label)} (${z(Qt((pe=t.period)==null?void 0:pe.start_iso))} a ${z(Qt(($=t.period)==null?void 0:$.end_iso))})</div>
      <div><strong>Emitido em:</strong> ${z(ma(t.generated_at))}</div>
      <div><strong>Responsável:</strong> ${z(t.generated_by)}</div>
    </div>
  </header>
  ${l}
  ${H}
  ${Ee}
  ${L}
  <footer>
    <span>Documento institucional gerado pelo Pulso RMM · Conformidade LGPD (sem coleta de conteúdo/títulos de documentos).</span>
    <span>Prefeitura do Ipojuca - PE</span>
  </footer>
</body>
</html>`}function jr({token:t,units:o=[]}){var We,Re,ue,J,Ve,X;const[x,r]=c.useState("30D"),[u,C]=c.useState(""),[R,j]=c.useState(""),[se,A]=c.useState("ALL"),[l,y]=c.useState("ALL"),[H,P]=c.useState("ALL"),[U,ye]=c.useState(["SLA","ENERGY","PRINTING","INVENTORY"]),[O,Ee]=c.useState(null),[q,L]=c.useState(!0),[be,ne]=c.useState(!1),[pe,$]=c.useState(null),f=c.useMemo(()=>{const d=new Set;for(const S of o)S.neighborhood&&d.add(E(S.neighborhood));return[...d].sort(qt)},[o]),ce=c.useMemo(()=>{const d=se==="ALL"?o:o.filter(S=>E(S.neighborhood||"").toLowerCase()===se.toLowerCase());return ht(d,S=>S.name)},[o,se]),$e=c.useMemo(()=>{const d=l==="ALL"?ce.flatMap(S=>(S.sectors||[]).map(de=>({...de,unitName:E(S.name)}))):(()=>{const S=ce.find(de=>Number(de.id)===Number(l));return((S==null?void 0:S.sectors)||[]).map(de=>({...de,unitName:E(S.name)}))})();return ht(d,S=>`${S.name||""} ${S.unitName||""}`)},[ce,l]),Ue=c.useCallback(async()=>{if(t){L(!0),$(null);try{const d=await fe.getExecutiveReport(t,{preset:x,startDate:x==="CUSTOM"?u:null,endDate:x==="CUSTOM"?R:null,unitId:l,sectorId:H,neighborhood:se});Ee(d)}catch(d){$({err:!0,text:d.message||"Falha ao consolidar relatório executivo."})}finally{L(!1)}}},[t,x,u,R,l,H,se]);c.useEffect(()=>{x==="CUSTOM"&&(!u||!R)||Ue()},[Ue,x,u,R]);function Ne(d){ye(S=>S.includes(d)?S.length===1?S:S.filter(de=>de!==d):[...S,d])}async function ve(){if(!(!t||be)){ne(!0),$(null);try{const{blob:d,filename:S}=await fe.downloadExecutiveReportXlsx(t,{preset:x,startDate:x==="CUSTOM"?u:null,endDate:x==="CUSTOM"?R:null,unitId:l,sectorId:H,neighborhood:se,sections:U}),de=window.URL.createObjectURL(d),Q=document.createElement("a");Q.href=de,Q.download=S,document.body.appendChild(Q),Q.click(),Q.remove(),setTimeout(()=>window.URL.revokeObjectURL(de),5e3),$({err:!1,text:`Planilha Excel (${S}) gerada e registrada na trilha de auditoria.`})}catch(d){$({err:!0,text:d.message||"Falha ao exportar Excel (.xlsx)."})}finally{ne(!1)}}}async function te(){var de,Q;if(!O)return;$(null);try{await fe.auditExecutiveReportExport(t,{format:"PDF",preset:((de=O.period)==null?void 0:de.preset)||x,scope:((Q=O.filters)==null?void 0:Q.scope_label)||"Rede completa",sections:U})}catch{}const d=_r(O,U),S=window.open("","_blank","width=960,height=760");if(!S){$({err:!0,text:"Permita pop-ups no navegador para abrir a visualização de impressão PDF A4."});return}S.document.open(),S.document.write(d),S.document.close(),S.focus(),setTimeout(()=>{try{S.print()}catch{}},350),$({err:!1,text:"Relatório A4 institucional pronto para salvar em PDF (registrado em auditoria)."})}const ae=(O==null?void 0:O.sla)||{},V=(O==null?void 0:O.energy)||{},K=(O==null?void 0:O.printing)||{},Y=(O==null?void 0:O.inventory_support)||{},le=Y.chassis_breakdown||{},g=(O==null?void 0:O.by_unit_consolidated)||[];return e.jsxs(rr,{"data-executive-reports":"true",children:[e.jsxs(or,{children:[e.jsxs(ir,{children:[e.jsxs(nr,{children:[e.jsxs("label",{children:["Período",e.jsxs("select",{"data-report-filter":"preset",value:x,onChange:d=>r(d.target.value),children:[e.jsx("option",{value:"TODAY",children:"Últimas 24 horas"}),e.jsx("option",{value:"7D",children:"Últimos 7 dias"}),e.jsx("option",{value:"30D",children:"Últimos 30 dias"}),e.jsx("option",{value:"CURRENT_MONTH",children:"Mês atual"}),e.jsx("option",{value:"PREVIOUS_MONTH",children:"Mês anterior"}),e.jsx("option",{value:"CUSTOM",children:"Personalizado"})]})]}),x==="CUSTOM"&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Data inicial",e.jsx("input",{type:"date",value:u,onChange:d=>C(d.target.value)})]}),e.jsxs("label",{children:["Data final",e.jsx("input",{type:"date",value:R,onChange:d=>j(d.target.value)})]})]}),e.jsxs("label",{children:["Bairro / Distrito",e.jsxs("select",{"data-report-filter":"neighborhood",value:se,onChange:d=>{A(d.target.value),y("ALL"),P("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todos os bairros"}),f.map(d=>e.jsx("option",{value:d,children:d},d))]})]}),e.jsxs("label",{children:["Unidade de saúde",e.jsxs("select",{"data-report-filter":"unit",value:l,onChange:d=>{y(d.target.value),P("ALL")},children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",ce.length,")"]}),ce.map(d=>e.jsx("option",{value:d.id,children:E(d.name)},d.id))]})]}),e.jsxs("label",{children:["Setor",e.jsxs("select",{"data-report-filter":"sector",value:H,onChange:d=>P(d.target.value),children:[e.jsx("option",{value:"ALL",children:l==="ALL"?`Todos os setores (${$e.length})`:`Todos os setores da unidade (${$e.length})`}),$e.map(d=>e.jsx("option",{value:String(d.id),children:l==="ALL"?`${E(d.name)} — ${d.unitName}`:E(d.name)},d.id))]})]})]}),e.jsxs(lr,{children:[e.jsx(Qs,{type:"button",onClick:Ue,disabled:q,title:"Recarregar relatório",children:e.jsx(As,{size:14})}),e.jsxs(Qs,{type:"button","data-report-export":"PDF",disabled:!O||q,onClick:te,children:[e.jsx(_s,{size:14}),e.jsx("span",{children:"Exportar PDF (A4)"})]}),e.jsxs(dr,{type:"button","data-report-export":"XLSX",disabled:!O||q||be,onClick:ve,children:[e.jsx(Xt,{size:14}),e.jsx("span",{children:be?"Gerando Excel...":"Exportar Excel (.xlsx)"})]})]})]}),e.jsxs(cr,{children:[e.jsx("span",{className:"sec-title",children:"Seções incluídas no relatório:"}),fr.map(d=>{const S=U.includes(d.key);return e.jsxs(mr,{type:"button","data-report-section":d.key,$active:S,onClick:()=>Ne(d.key),children:[e.jsx("span",{children:S?"✓":"+"}),e.jsx("span",{children:d.label})]},d.key)})]})]}),pe&&e.jsx(gr,{$err:pe.err,children:pe.text}),q&&!O?e.jsx(yt,{children:e.jsx(vt,{children:e.jsx("span",{style:{fontSize:"0.82rem",color:"#64748B"},children:"Consolidando indicadores executivos da Secretaria de Saúde..."})})}):O?e.jsxs(e.Fragment,{children:[e.jsxs(pr,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:["Relatório Executivo — ",E((We=O.filters)==null?void 0:We.scope_label)]}),e.jsxs("p",{children:["Período: ",e.jsx("strong",{children:(Re=O.period)==null?void 0:Re.label})," (",Qt((ue=O.period)==null?void 0:ue.start_iso)," a"," ",Qt((J=O.period)==null?void 0:J.end_iso),") · ",((Ve=O.filters)==null?void 0:Ve.units_count)||0," unidade(s) consolidada(s)"]})]}),e.jsxs("div",{className:"meta-right",children:[e.jsxs("span",{children:["Emitido por ",e.jsx("strong",{children:E(O.generated_by)})]}),e.jsx("span",{children:ma(O.generated_at)})]})]}),e.jsxs(ur,{children:[e.jsxs(zt,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Disponibilidade Geral"]}),e.jsxs("span",{className:"k-val",children:[De(ae.overall_availability_pct,1),"%"]}),e.jsxs("span",{className:"k-sub",children:[le.desktops||0," Desk · ",le.laptops||0," Note · ",ae.online_network_devices||0,"/",ae.total_network_devices||0," Rede"]})]}),e.jsxs(zt,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Energia Real / Frota Mês"]}),e.jsx("span",{className:"k-val",children:me(V.real_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[De(V.real_kwh,1)," kWh · Frota: ",me(V.installed_month_brl),"/mês"]})]}),e.jsxs(zt,{$dot:"#7C3AED",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Páginas Impressas (LGPD)"]}),e.jsx("span",{className:"k-val",children:Number(K.total_pages||0).toLocaleString("pt-BR")}),e.jsxs("span",{className:"k-sub",children:[K.total_jobs||0," trabalho(s) · ",K.unique_users||0," usuário(s)"]})]}),e.jsxs(zt,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Produtividade TI & Críticos"]}),e.jsx("span",{className:"k-val",children:(Y.remote_sessions_count||0)+(Y.remote_tasks_count||0)+(Y.chat_messages_count||0)}),e.jsxs("span",{className:"k-sub",children:[Y.critical_hardware_count||0," estação(ões) com alerta de hardware"]})]})]}),U.includes("SLA")&&e.jsxs(yt,{"data-report-preview":"SLA",children:[e.jsxs(Ut,{children:[e.jsxs("h3",{children:[e.jsx(vs,{size:15})," 1. SLA, Disponibilidade e Consolidado por Unidade"]}),e.jsxs("span",{className:"tag",children:[ae.open_alerts||0," alerta(s) aberto(s) · ",ae.inactive_24h_count||0," inativo(s) >24h"]})]}),e.jsx(vt,{children:e.jsx(At,{children:e.jsxs($t,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade de saúde"}),e.jsx("th",{children:"Bairro"}),e.jsx("th",{className:"num",children:"PCs Online"}),e.jsx("th",{className:"num",children:"Desk / Note"}),e.jsx("th",{className:"num",children:"Rede Online"}),e.jsx("th",{className:"num",children:"Disp."}),e.jsx("th",{className:"num",children:"Energia Real"}),e.jsx("th",{className:"num",children:"Frota / Mês"}),e.jsx("th",{className:"num",children:"Páginas"}),e.jsx("th",{className:"num",children:"Alertas"})]})}),e.jsx("tbody",{children:g.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:10,style:{textAlign:"center",color:"#64748B",padding:18},children:"Nenhuma unidade encontrada para o filtro selecionado."})}):g.map(d=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:E(d.unit_name)}),e.jsx("td",{style:{color:"#64748B"},children:E(d.neighborhood)}),e.jsxs("td",{className:"num",children:[d.online_machines,"/",d.total_machines]}),e.jsxs("td",{className:"num",children:[d.desktops_count||0,"D · ",d.laptops_count||0,"NB",d.other_chassis_count?` · ${d.other_chassis_count}O`:""]}),e.jsxs("td",{className:"num",children:[d.online_network_devices,"/",d.total_network_devices]}),e.jsxs("td",{className:"num",style:{fontWeight:700,color:d.availability_pct>=90?"#166534":"#B45309"},children:[De(d.availability_pct,1),"%"]}),e.jsx("td",{className:"num",children:me(d.energy_real_brl)}),e.jsx("td",{className:"num",children:me(d.energy_installed_month_brl)}),e.jsx("td",{className:"num",children:Number(d.printed_pages||0).toLocaleString("pt-BR")}),e.jsx("td",{className:"num",children:d.open_alerts})]},d.unit_id))})]})})})]}),U.includes("ENERGY")&&e.jsxs(yt,{"data-report-preview":"ENERGY",children:[e.jsxs(Ut,{children:[e.jsxs("h3",{children:[e.jsx(Zt,{size:15})," 2. Consumo de Energia Elétrica (Real + Projeção da Frota Instalada)"]}),e.jsxs("span",{className:"tag",children:[E(V.city_name)," · ",me(V.effective_tariff_brl,3),"/kWh"]})]}),e.jsxs(vt,{children:[e.jsxs(Js,{children:[e.jsxs(Xe,{children:[e.jsx("span",{className:"ms-lbl",children:"Potência Instantânea"}),e.jsxs("strong",{className:"ms-val",children:[Math.round(Number(V.live_watts||0))," W"]}),e.jsx("span",{className:"ms-hint",children:"Equipamentos online agora"})]}),e.jsxs(Xe,{children:[e.jsxs("span",{className:"ms-lbl",children:["Consumo Real (",(X=O.period)==null?void 0:X.label,")"]}),e.jsx("strong",{className:"ms-val",children:me(V.real_cost_brl)}),e.jsxs("span",{className:"ms-hint",children:[De(V.real_kwh,2)," kWh · ",De(V.co2_kg,2)," kg CO₂"]})]}),e.jsxs(Xe,{children:[e.jsx("span",{className:"ms-lbl",children:"Gasto Fora do Expediente"}),e.jsx("strong",{className:"ms-val",children:me(V.after_hours_cost_brl)}),e.jsxs("span",{className:"ms-hint",children:["Economia potencial: ",me(V.estimated_monthly_savings_brl),"/mês"]})]}),e.jsxs(Xe,{children:[e.jsx("span",{className:"ms-lbl",children:"Frota Instalada (Hora / Dia / Mês)"}),e.jsxs("strong",{className:"ms-val",children:[me(V.installed_month_brl),"/mês"]}),e.jsxs("span",{className:"ms-hint",children:[me(V.installed_hour_brl),"/h · ",me(V.installed_day_brl),"/dia"]})]})]}),(V.top_consumers||[]).length>0&&e.jsx(At,{children:e.jsxs($t,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Top Consumidores (PCs e Ativos de Rede)"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{children:"Categoria"}),e.jsx("th",{className:"num",children:"Potência"}),e.jsx("th",{className:"num",children:"kWh Período"}),e.jsx("th",{className:"num",children:"Custo Real"})]})}),e.jsx("tbody",{children:V.top_consumers.slice(0,10).map((d,S)=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:E(d.name)}),e.jsx("td",{style:{color:"#64748B"},children:E(d.unit_name)}),e.jsx("td",{children:pa(d)}),e.jsxs("td",{className:"num",children:[Math.round(Number(d.live_watts||0))," W"]}),e.jsx("td",{className:"num",children:De(d.period_kwh,2)}),e.jsx("td",{className:"num",style:{fontWeight:700},children:me(d.period_cost_brl)})]},`${d.asset_type}-${d.id||S}`))})]})})]})]}),U.includes("PRINTING")&&e.jsxs(yt,{"data-report-preview":"PRINTING",children:[e.jsxs(Ut,{children:[e.jsxs("h3",{children:[e.jsx(_s,{size:15})," 3. Auditoria de Impressões por Impressora e Usuário"]}),e.jsxs("span",{className:"tag",children:[e.jsx(js,{size:11,style:{verticalAlign:"middle",marginRight:4}}),"LGPD · Sem coleta de títulos de documentos"]})]}),e.jsx(vt,{children:e.jsxs(hr,{children:[e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:"0.75rem",fontWeight:700,marginBottom:6,color:"#475569",display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsxs("span",{children:["Ranking por Impressora (",(K.by_printer||[]).length,")"]}),K.has_cost_configured&&e.jsxs("span",{style:{color:"#2D6A4F",fontVariantNumeric:"tabular-nums"},children:["Total estimado: ",Number(K.total_estimated_cost_brl||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})]})]}),e.jsx(At,{children:e.jsxs($t,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Impressora"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{className:"num",children:"Toner"}),e.jsx("th",{className:"num",children:"Agentes"}),e.jsx("th",{className:"num",children:"Real (SNMP)"}),K.has_cost_configured&&e.jsx("th",{className:"num",children:"Custo (R$)"})]})}),e.jsx("tbody",{children:(K.by_printer||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:K.has_cost_configured?6:5,style:{textAlign:"center",color:"#64748B",padding:14},children:"Sem impressões registradas no período."})}):K.by_printer.slice(0,10).map((d,S)=>e.jsxs("tr",{children:[e.jsxs("td",{style:{fontWeight:700},children:[E(d.name),d.is_color_printer&&e.jsx("span",{style:{marginLeft:5,fontSize:"0.6rem",color:"#1D4ED8",fontWeight:700},children:"Cor"})]}),e.jsx("td",{style:{color:"#64748B"},children:E(d.unit_name)}),e.jsx("td",{className:"num",children:d.min_toner_pct!==null&&d.min_toner_pct!==void 0?`${d.min_toner_pct}%`:"—"}),e.jsx("td",{className:"num",children:Number(d.pages_total||0).toLocaleString("pt-BR")}),e.jsxs("td",{className:"num",style:{fontWeight:700},children:[Number(d.snmp_pages_period||0).toLocaleString("pt-BR"),Number(d.snmp_color_pages_period||0)>0&&e.jsxs("div",{style:{fontSize:"0.62rem",fontWeight:500,color:"#64748B"},children:["P&B ",Number(d.snmp_mono_pages_period||0).toLocaleString("pt-BR")," · Cor ",Number(d.snmp_color_pages_period||0).toLocaleString("pt-BR")]})]}),K.has_cost_configured&&e.jsx("td",{className:"num",style:{fontWeight:700,color:"#2D6A4F"},children:d.cost_configured?Number(d.estimated_cost_brl||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"}):"—"})]},`${d.device_id||d.name}-${S}`))})]})})]}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:"0.75rem",fontWeight:700,marginBottom:6,color:"#475569"},children:["Ranking por Usuário (",(K.by_user||[]).length,")"]}),e.jsx(At,{children:e.jsxs($t,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Usuário"}),e.jsx("th",{children:"Estações"}),e.jsx("th",{className:"num",children:"Trab."}),e.jsx("th",{className:"num",children:"Páginas"})]})}),e.jsx("tbody",{children:(K.by_user||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:4,style:{textAlign:"center",color:"#64748B",padding:14},children:"Sem usuários auditados no período."})}):K.by_user.slice(0,10).map(d=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:d.user_name}),e.jsx("td",{style:{color:"#64748B"},children:(d.machines||[]).join(", ")||"—"}),e.jsx("td",{className:"num",children:d.jobs_count}),e.jsx("td",{className:"num",style:{fontWeight:700},children:Number(d.pages_total||0).toLocaleString("pt-BR")})]},d.user_name))})]})})]})]})})]}),U.includes("INVENTORY")&&e.jsxs(yt,{"data-report-preview":"INVENTORY",children:[e.jsxs(Ut,{children:[e.jsxs("h3",{children:[e.jsx(ca,{size:15})," 4. Inventário Crítico & Produtividade da Equipe de TI"]}),e.jsxs("span",{className:"tag",children:[e.jsx(Es,{size:11,style:{verticalAlign:"middle",marginRight:4}}),le.desktops||0," Desktop(s) · ",le.laptops||0," Notebook(s)",(le.mini_pcs||0)+(le.all_in_ones||0)+(le.servers||0)>0?` · ${(le.mini_pcs||0)+(le.all_in_ones||0)+(le.servers||0)} outro(s)`:""]})]}),e.jsxs(vt,{children:[e.jsxs(Js,{children:[e.jsxs(Xe,{children:[e.jsx("span",{className:"ms-lbl",children:"Desktops × Notebooks"}),e.jsxs("strong",{className:"ms-val",children:[le.desktops||0," / ",le.laptops||0]}),e.jsxs("span",{className:"ms-hint",children:["Total: ",Y.total_machines||0," estação(ões) no escopo"]})]}),e.jsxs(Xe,{children:[e.jsx("span",{className:"ms-lbl",children:"Acessos Remotos (RustDesk)"}),e.jsx("strong",{className:"ms-val",children:Y.remote_sessions_count||0}),e.jsx("span",{className:"ms-hint",children:"Sessões iniciadas no período"})]}),e.jsxs(Xe,{children:[e.jsx("span",{className:"ms-lbl",children:"Tarefas Remotas / Chat TI"}),e.jsxs("strong",{className:"ms-val",children:[Y.remote_tasks_count||0," / ",Y.chat_messages_count||0]}),e.jsx("span",{className:"ms-hint",children:"Ações assinadas e mensagens"})]}),e.jsxs(Xe,{children:[e.jsx("span",{className:"ms-lbl",children:"Desligamentos Auto / Adiamentos"}),e.jsxs("strong",{className:"ms-val",children:[Y.auto_shutdowns_count||0," / ",Y.user_defers_count||0]}),e.jsx("span",{className:"ms-hint",children:"Política fora do expediente"})]})]}),e.jsx(At,{children:e.jsxs($t,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsxs("th",{children:["Estações com Pontos de Atenção (",(Y.critical_machines||[]).length,")"]}),e.jsx("th",{children:"Tipo"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{className:"num",children:"RAM"}),e.jsx("th",{className:"num",children:"Disco"}),e.jsx("th",{children:"Alertas de Hardware / Energia"})]})}),e.jsx("tbody",{children:(Y.critical_machines||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:6,style:{textAlign:"center",color:"#166534",padding:14,fontWeight:600},children:"Nenhuma estação com disco cheio, RAM crítica ou temperatura elevada neste escopo."})}):Y.critical_machines.slice(0,15).map(d=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:d.hostname}),e.jsx("td",{children:d.chassis_label||$s(d.chassis_type)}),e.jsx("td",{style:{color:"#64748B"},children:E(d.unit_name)}),e.jsxs("td",{className:"num",children:[d.ram_gb," GB"]}),e.jsxs("td",{className:"num",children:[d.disk_usage_pct,"%"]}),e.jsx("td",{children:(d.hardware_flags||[]).map(S=>e.jsx(xr,{$tone:S.includes("Disco")||S.includes("Temperatura")?"crit":"warn",children:S},S))})]},d.id))})]})})]})]})]}):null]})}const Er=h.div`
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
`,Nr=h.div`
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
`,st=h.button`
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
`,Sr=h.div`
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
`,Wt=h.button`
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
`,yr=h.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;h.div`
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

  .k-sub {
    font-size: 0.7rem;
    color: ${({theme:t})=>t.colors.textMuted||t.colors.textSecondary};
  }
`;const Ht=h.button`
  padding: 14px 18px;
  border: none;
  border-right: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({$active:t,theme:o})=>t?"rgba(45, 106, 79, 0.08)":o.colors.bgSurface};
  box-shadow: ${({$active:t,theme:o})=>t?`inset 0 -2px 0 ${o.colors.brandPrimary}`:"none"};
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
    background: ${({$active:t,theme:o})=>t?"rgba(45, 106, 79, 0.11)":o.colors.bgSurfaceSubtle};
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

  .k-sub {
    font-size: 0.7rem;
    color: ${({theme:t})=>t.colors.textMuted||t.colors.textSecondary};
  }
`,vr=h.div`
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
`,Ar=h.div`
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
`,pt=h.button`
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
`,$r=h.div`
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  border-top: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  padding: 10px 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;

  .ag-row {
    display: grid;
    grid-template-columns: 90px minmax(0, 1fr) 150px auto;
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
`,wr={CPU_USAGE_PCT:"Uso de CPU",CPU:"Uso de CPU",RAM_USAGE_PCT:"Uso de RAM",RAM:"Uso de RAM",DISK_USAGE_PCT:"Uso de Disco",DISK:"Uso de Disco",TEMPERATURE_C:"Temperatura",TEMP:"Temperatura",INACTIVITY_24H:"Inatividade >24h",OFFLINE:"Offline",OFFLINE_24H:"Offline >24h",SPOOLER_DOWN:"Spooler parado",PRINTER_TONER:"Toner / Suprimento",PRINTER_ERROR:"Erro de impressora",TONER_LOW:"Toner baixo",TONER_CRITICAL:"Toner crítico",TONER_PREMATURE_SWAP:"Troca prematura de toner",UPS_ON_BATTERY:"Nobreak em bateria",UPS_BATTERY_LOW:"Bateria baixa (nobreak)",PORTS_DOWN:"Portas desconectadas",HIGH_LATENCY:"Latência elevada",PACKET_LOSS:"Perda de pacotes",IP_CHANGED:"Alteração de IP",HARDWARE_RAM:"Alteração de RAM",HARDWARE_DISK:"Alteração de disco",HARDWARE_IP:"Alteração de IP",NETWORK_DEVICE:"Ativo de rede",HARDWARE_CHANGE:"Alteração de hardware",TELEMETRY:"Telemetria"};function wt(t){const o=String(t||"").trim().toUpperCase();return o?wr[o]||o.replace(/_/g," "):"Telemetria"}function Ns(t){if(!(t!=null&&t.is_network_device))return"COMPUTERS";const o=String(t.device_type||"").toUpperCase(),x=String(t.metric_name||"").toUpperCase(),r=String(t.hostname||"");return o==="PRINTER"||/PRINTER|TONER|SPOOLER/.test(x)||/impressora|laserjet|ecotank|brother|epson|kyocera|lexmark|ricoh/i.test(r)?"PRINTERS":"NETWORK"}const Cr=h.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;

  .aq-group {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }

  .aq-sep {
    width: 1px;
    height: 18px;
    background: rgba(30, 36, 32, 0.12);
    margin: 0 2px;
  }
`,ut=h.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:t,$tone:o})=>t?o==="danger"?"#B91C1C":"#1E2420":"rgba(30, 36, 32, 0.12)"};
  background: ${({$active:t,$tone:o})=>t?o==="danger"?"#B91C1C":"#1E2420":"#FFFFFF"};
  color: ${({$active:t,theme:o})=>t?"#FFFFFF":o.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({$active:t})=>t?700:600};
  cursor: pointer;
  white-space: nowrap;
  transition: background 140ms ease, border-color 140ms ease, color 140ms ease;

  .aq-cnt {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.71rem;
    font-weight: 700;
    opacity: ${({$active:t})=>t?.92:.85};
  }

  &:hover {
    border-color: ${({$tone:t,theme:o})=>t==="danger"?"rgba(185, 28, 28, 0.48)":o.colors.borderStrong};
    color: ${({$active:t,theme:o})=>t?"#FFFFFF":o.colors.textPrimary};
  }

  &:focus-visible {
    outline: 2px solid ${({theme:t})=>t.colors.brandPrimary};
    outline-offset: 2px;
  }
`,Zs=h.div`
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
`,Rr=h.div`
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
`,kr=h.button`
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
`,Tr=h.div`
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
`,Dr=h.button`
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
  color: ${({$muted:t,theme:o})=>t?o.colors.textSecondary:o.colors.brandPrimary};
  cursor: pointer;
  text-align: left;

  &:hover {
    color: ${({theme:t})=>t.colors.brandPrimaryHover||t.colors.brandPrimary};
    text-decoration: underline;
  }
`,Lr=h.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  margin-top: 3px;
`,Ir=h.button`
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
`,Pr=h.div`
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
`,Or=h.div`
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
`,Br=h.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.sm};
  padding: 2px;
`,Mr=h.button`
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
`,ea=h.div`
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
`,ta=h.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
`,sa=h.div`
  width: 100%;
  overflow-x: auto;
`,xs=h.table`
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
`,Ce=h.span`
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
`,je=h.button`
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
`,Fr=h.div`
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
`,zr=h.div`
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
`,Ur=h.div`
  position: fixed;
  inset: 0;
  z-index: 130;
  background: rgba(15, 23, 42, 0.4);
  backdrop-filter: blur(2px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`,Wr=h.div`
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
`,gs=h.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:t})=>t.colors.textSecondary};
  font-size: 0.82rem;
`,Hr=h.div`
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
`,Gr=h.span`
  margin-left: 5px;
  font-size: 0.68rem;
  font-weight: 700;
  opacity: 0.78;
  font-variant-numeric: tabular-nums;
`,aa=h.div`
  margin-top: 2px;
  font-family: ${({theme:t})=>t.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.69rem;
  font-weight: 600;
  color: #0f766e;
`,Vr=h.div`
  margin-top: 2px;
  font-size: 0.66rem;
  color: ${({theme:t})=>t.colors.textMuted||t.colors.textSecondary};
  white-space: nowrap;
`;function Ct(t){if(!t)return"—";const o=new Date(t);return Number.isNaN(o.getTime())?"—":o.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"})}function ra(t){if(!t)return"—";const o=new Date(t);if(Number.isNaN(o.getTime()))return"—";const x=Math.floor((Date.now()-o.getTime())/6e4);if(x<1)return"agora";if(x<60)return`há ${x} min`;const r=Math.floor(x/60);return r<24?`há ${r}h`:`há ${Math.floor(r/24)}d`}function oa(t){if(!t)return"—";const o=new Date(t);if(Number.isNaN(o.getTime()))return"—";const x=String(o.getDate()).padStart(2,"0"),r=String(o.getMonth()+1).padStart(2,"0"),u=String(o.getHours()).padStart(2,"0"),C=String(o.getMinutes()).padStart(2,"0");return`${x}/${r} · ${u}:${C}`}function ia(t){const o=Ns(t);return o==="PRINTERS"?{label:"Impressora",bg:"rgba(45,106,79,0.10)",color:"#1B4332"}:o==="NETWORK"?{label:"Rede",bg:"rgba(15,118,110,0.10)",color:"#0F766E"}:null}const Jt={AUTH_LOGIN_SUCCESS:"Login realizado",AUTH_LOGIN_FAILED:"Tentativa de login negada",AUTH_LOGOUT:"Logout realizado",AUTH_PASSWORD_CHANGED:"Senha própria alterada",AUTH_PASSWORD_CHANGE_FAILED:"Falha na troca de senha",USER_CREATED:"Usuário criado",USER_UPDATED:"Usuário editado",USER_PASSWORD_RESET:"Senha redefinida (Admin)",USER_DELETED:"Usuário excluído",REMOTE_SESSION_STARTED:"Acesso remoto iniciado",REMOTE_SESSION_ENDED:"Acesso remoto encerrado",REMOTE_PASSWORD_ROTATED:"Senha remota rotacionada",REMOTE_CONFIG_UPDATED:"Config. de acesso remoto atualizada",REMOTE_RECORDING_VIEWED:"Gravação remota assistida",REMOTE_RECORDING_EXPORTED:"Gravação remota exportada",REMOTE_RECORDING_VERIFIED:"Integridade SHA-256 verificada",REMOTE_RECORDING_PURGED:"Gravação expurgada (retenção)",REMOTE_RECORDING_RECOMPRESS_TRIGGERED:"Compactação MP4 disparada",SECURITY_BLOCKED_RECORDING_SPOOF:"Spoof de gravação bloqueado",SECURITY_RECORDING_POLICY_WEAKENED:"Política de auditoria enfraquecida",AUDIT_CHAIN_VERIFIED:"Cadeia de auditoria verificada",AUDIT_LOG_EXPORTED:"Trilha de auditoria exportada",REMOTE_TASK_DISPATCHED:"Ação remota enviada",REMOTE_TASK_RESULT:"Retorno de ação remota",REMOTE_TASK_DISPATCH_ERROR:"Erro ao despachar ação",MANUAL_TELEMETRY_REFRESH:"Coleta manual de telemetria",AGENT_OTA_UPDATE_REQUESTED:"Atualização OTA enviada",AGENT_OTA_UPDATE_ALL_REQUESTED:"Atualização OTA global",AGENT_INSTALLER_DOWNLOADED:"Instalador baixado",AGENT_AUTO_ENROLLED:"Estação cadastrada",AGENT_REBOUND:"Reassociação de hardware",AGENT_REVOKED:"Agente revogado",AGENT_UNREVOKED:"Agente reativado",AGENT_DISCONNECTED:"Agente desconectado",AGENT_AUTH_FAILED:"Auth de agente recusada",AGENT_MESSAGE_SENT:"Mensagem enviada (TI)",AGENT_MESSAGE_RECEIVED:"Mensagem recebida (PC)",AGENT_MESSAGES_ACKNOWLEDGED:"Conversa visualizada / atendida",ENDPOINT_POLICY_CREATED:"Política de bloqueio criada",ENDPOINT_POLICY_UPDATED:"Política de bloqueio atualizada",ENDPOINT_POLICY_DELETED:"Política de bloqueio removida",ENDPOINT_POLICY_ENFORCED:"Bloqueio aplicado na estação",ENDPOINT_CATEGORY_CREATED:"Categoria de sites criada",ENDPOINT_CATEGORY_UPDATED:"Categoria de sites atualizada",ENDPOINT_CATEGORY_DELETED:"Categoria de sites excluída",ENDPOINT_CATEGORY_RESET:"Categoria de sites restaurada",NETWORK_DEVICE_CREATED:"Ativo de rede cadastrado",NETWORK_DEVICE_UPDATED:"Ativo de rede atualizado",NETWORK_DEVICE_DELETED:"Ativo de rede removido",NETWORK_DEVICE_PROBE_NOW:"Teste manual de ativo de rede",NETWORK_ALERT_ACKNOWLEDGED:"Alerta de ativo reconhecido",NETWORK_DISCOVERY_REQUESTED:"Varredura de rede solicitada",NETWORK_DISCOVERY_COMPLETED:"Varredura de rede concluída",UNIT_PROBE_UPDATED:"Sonda local da unidade atualizada",MACHINE_RELOCATED:"Estação movida",MACHINE_REMOVED_TO_REVOKED:"Estação movida para Revogados",MACHINE_DELETED:"Estação removida",UNIT_CREATED:"Unidade criada",UNIT_UPDATED:"Unidade editada",UNIT_DELETED:"Unidade excluída",UNIT_CORPORATE_TEMPLATE_APPLIED:"Planta empresarial (2 andares) aplicada",UNIT_LAYOUT_REORGANIZED:"Corredores da planta reorganizados",SECTOR_CREATED:"Setor criado",SECTOR_UPDATED:"Setor editado",SECTOR_DELETED:"Setor excluído",SECURITY_BLOCKED_ARBITRARY_COMMAND:"Comando livre bloqueado",SECURITY_BLOCKED_UNKNOWN_TASK:"Tarefa desconhecida bloqueada",SECURITY_BLOCKED_INSUFFICIENT_ROLE:"Ação bloqueada (RBAC)",SECURITY_BLOCKED_TASK_RESULT_SPOOF:"Spoof de tarefa bloqueado",SECURITY_BLOCKED_ACTIVE_AGENT_REBIND:"Rebind ativo bloqueado",HARDWARE_KEY_CONFLICT:"Conflito de hardware",NETWORK_DEVICE_IP_CHANGED:"IP DHCP atualizado automaticamente",ENERGY_SETTINGS_UPDATED:"Tarifa de energia atualizada",UNIT_ENERGY_SETTINGS_UPDATED:"Regime 24h/expediente da unidade atualizado",MACHINE_ENERGY_CALIBRATED:"Potência (W) da estação calibrada",MACHINE_CHASSIS_UPDATED:"Tipo de equipamento atualizado (Desktop/Notebook)",NETDEV_ENERGY_CALIBRATED:"Potência (W) do ativo calibrada",EXECUTIVE_REPORT_EXPORTED:"Relatório executivo exportado",POWER_SCHEDULE_CREATED:"Agenda de desligamento criada",POWER_SCHEDULE_UPDATED:"Agenda de desligamento atualizada",POWER_SCHEDULE_DELETED:"Agenda de desligamento removida",AGENT_POWER_SCHEDULED_SHUTDOWN:"Desligamento automático executado",AGENT_POWER_USER_DEFERRED:"Desligamento adiado pelo usuário",PRINT_QUEUE_ENTRY_DISMISSED:"Erro de fila de impressão excluído",ALERT_RESOLVED:"Alerta confirmado como resolvido",ALERT_GROUP_RESOLVED:"Alertas do equipamento resolvidos",NETWORK_ALERT_RESOLVED:"Alerta de rede resolvido"};function na(t){const o=String(t||"").trim();if(!o)return"Evento";if(Jt[o])return Jt[o];const x=o.toLowerCase().replace(/_/g," ");return x.charAt(0).toUpperCase()+x.slice(1)}function Ss(t){if(!t)return"—";const o=String(t).split(",")[0].trim().replace(/^::ffff:/i,"");return o?o==="::1"?"127.0.0.1":o:"—"}function ys(t){if(!t)return{};if(typeof t=="object"&&!Array.isArray(t))return t;if(typeof t=="string")try{const o=JSON.parse(t);return o&&typeof o=="object"?o:{}}catch{return{}}return{}}function Gt(t,o){const x=ys(t==null?void 0:t.details_json),r=[t==null?void 0:t.machine_ip,x==null?void 0:x.machine_ip,t!=null&&t.machine_id?o==null?void 0:o.get(Number(t.machine_id)):null];for(const u of r){const C=Ss(u);if(C&&C!=="—"&&C!=="0.0.0.0"&&C!=="127.0.0.1")return C}return null}function Kr(t){return!!(!t||t==="—"||t==="127.0.0.1"||t==="0.0.0.0"||t==="localhost"||/^10\./.test(t)||/^192\.168\./.test(t)||/^172\.(1[6-9]|2\d|3[0-1])\./.test(t))}function Yr(t){return!t||t==="—"?"":t==="127.0.0.1"?"Localhost (VPS)":Kr(t)?"Rede interna":"NAT / Internet"}function qr(t){const o=Math.max(0,Math.round(Number(t||0)));if(o<60)return`${o}s`;const x=Math.floor(o/60),r=o%60;return x<60?`${x}m ${r}s`:`${Math.floor(x/60)}h ${x%60}m`}function Vt(t=""){const o=String(t).toUpperCase();return o.startsWith("REMOTE_SESSION")||o.startsWith("REMOTE_RECORDING")||o==="REMOTE_PASSWORD_ROTATED"||o==="REMOTE_CONFIG_UPDATED"?{category:"REMOTE",color:"#0F766E",bg:"rgba(15, 118, 110, 0.12)"}:o.startsWith("SECURITY_")||o.startsWith("AUDIT_")||o.startsWith("ENDPOINT_POLICY")||o.startsWith("ENDPOINT_CATEGORY")||o.includes("FAILED")||o.includes("REVOKED")||o.includes("CONFLICT")||o.includes("ERROR")?o==="AUDIT_CHAIN_VERIFIED"||o==="AUDIT_LOG_EXPORTED"?{category:"SECURITY",color:"#0F766E",bg:"rgba(15, 118, 110, 0.11)"}:{category:"SECURITY",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"}:o.startsWith("REMOTE_TASK")||o.startsWith("AGENT_OTA")||o.startsWith("AGENT_POWER")||o==="MANUAL_TELEMETRY_REFRESH"||o.startsWith("AGENT_MESSAGE")?{category:"TASKS",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"}:o.startsWith("USER_")||o.startsWith("AUTH_")?{category:"USERS",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"}:{category:"INFRA",color:"#475569",bg:"rgba(100, 116, 139, 0.11)"}}const Xr=new Set(["hostname","machine_hostname","machine_ip","ip_address","agentUuid","agent_uuid","machine_id","unit_id","sector_id","device_id","user_id","operator_name","task_id","session_uuid","task_code"]),Qr={reason:"Motivo",status:"Status",name:"Nome",code:"Sigla",email:"E-mail",role:"Perfil",version:"Versão",agent_version:"Versão",ip:"IP",old_ip:"IP anterior",new_ip:"Novo IP",unit_name:"Unidade",sector_name:"Setor",printer_name:"Impressora",user_name:"Usuário",pages:"Páginas",count:"Quantidade",format:"Formato",preset:"Período",shutdown_time:"Horário",path:"Ação"};function la(t){const o=String(t||"").toLowerCase();return o?o.includes("/pending")?"verificação de tarefas":o.includes("/heartbeat")?"envio de status":o.includes("network-probe")?"sondagem de rede":o.includes("print-audit")?"auditoria de impressão":o.includes("remote-status")?"status do acesso remoto":o.includes("software")?"inventário de programas":o.replace(/^\/api/,"").replace(/^\/+/,""):""}function da(t){const o=String(t||"").toUpperCase();return o==="ADMIN_N2"?"Administrador":o==="TECH_N1"?"Técnico":o==="VIEWER"?"Visualizador":o==="DEMO"?"Demonstração":t||""}function fs(t){const o=String(t||"").toUpperCase();return o==="COMPLETED"||o==="OK"||o==="SUCCESS"?"Concluída":o==="FAILED"||o==="ERROR"?"Falhou":o==="PENDING"||o==="QUEUED"?"Pendente":o==="RUNNING"||o==="IN_PROGRESS"?"Em execução":t||"OK"}function Kt(t,o="",x=null){var R,j,se,A;if(!t)return"—";let r=t;if(typeof t=="string")try{r=JSON.parse(t)}catch{return t.slice(0,160)}if(typeof r!="object"||r===null)return String(r);const u=String(o||"").toUpperCase();if(u==="AGENT_AUTH_FAILED"){const l=la(r.path);return l?`Token do agente inválido ou revogado durante ${l}`:"Token do agente inválido ou revogado"}if(u==="AGENT_AUTO_ENROLLED"){const l=["Estação registrada automaticamente"];return r.agent_version&&l.push(`Agente v${r.agent_version}`),(r.unit_name||r.sector_name)&&l.push([r.unit_name,r.sector_name].filter(Boolean).join(" · ")),l.join(" · ")}if(u==="AGENT_REBOUND")return r.reason?`Identidade de hardware atualizada automaticamente (${r.reason})`:"Identidade de hardware atualizada automaticamente";if(u==="AGENT_REVOKED"||u==="MACHINE_REMOVED_TO_REVOKED")return r.reason?`Movida para Revogados · Motivo: ${r.reason}`:"Agente movido para Revogados";if(u==="AGENT_UNREVOKED")return r.reason?`Agente reativado · Motivo: ${r.reason}`:"Agente reativado pelo administrador";if(u==="MACHINE_DELETED")return r.reason?`Estação excluída · Motivo: ${r.reason}`:"Estação removida definitivamente";if(u==="MACHINE_RELOCATED"){const l=r.from_unit_name||((R=x==null?void 0:x.unitNameById)==null?void 0:R.get(Number(r.from_unit_id)))||"",y=r.from_sector_name||((j=x==null?void 0:x.sectorNameById)==null?void 0:j.get(Number(r.from_sector_id)))||"",H=r.unit_name||r.to_unit_name||((se=x==null?void 0:x.unitNameById)==null?void 0:se.get(Number(r.unit_id)))||"",P=r.sector_name||r.to_sector_name||((A=x==null?void 0:x.sectorNameById)==null?void 0:A.get(Number(r.sector_id)))||"",U=!!(l||y),ye=!!(H||P);if(U&&ye){if(l&&H&&l===H||!l&&!H||r.from_unit_id&&r.unit_id&&Number(r.from_unit_id)===Number(r.unit_id)){const L=y||l,be=P||H,ne=H&&y&&P?` (${H})`:"";return`${L} → ${be}${ne}`}const Ee=[l,y].filter(Boolean).join(" · "),q=[H,P].filter(Boolean).join(" · ");return`${Ee} → ${q}`}return ye?`Movida para ${[P,H].filter(Boolean).join(" · ")}`:"Posição atualizada na planta"}if(u==="AGENT_MESSAGE_SENT")return r.preview?`Mensagem enviada: “${String(r.preview).slice(0,90)}”`:"Mensagem enviada ao usuário da estação";if(u==="AGENT_MESSAGE_RECEIVED")return r.preview?`Resposta recebida: “${String(r.preview).slice(0,90)}”`:"Nova mensagem recebida da estação";if(u==="AGENT_MESSAGES_ACKNOWLEDGED")return"Conversa marcada como atendida";if(u==="LOGIN_SUCCESS")return r.email?`Acesso realizado por ${r.email}`:"Acesso realizado com sucesso";if(u==="LOGIN_FAILED")return r.email?`Tentativa de login recusada para ${r.email}`:"Credenciais inválidas informadas";if(u==="LOGOUT")return"Sessão encerrada pelo usuário";if(u==="USER_CREATED"||u==="USER_UPDATED"||u==="USER_DELETED"){const l=[];return(r.name||r.target_name)&&l.push(r.name||r.target_name),(r.email||r.target_email)&&l.push(r.email||r.target_email),(r.role||r.new_role)&&l.push(`Perfil: ${da(r.role||r.new_role)}`),l.join(" · ")||"Operação de usuário registrada"}if(u==="PASSWORD_CHANGED")return r.email?`Senha atualizada (${r.email})`:"Senha da conta atualizada";if(u==="UNIT_CREATED"||u==="UNIT_UPDATED"||u==="UNIT_DELETED"){const l=[];return r.name&&l.push(r.name),r.code&&l.push(`Sigla ${r.code}`),r.sectors_count!==void 0&&l.push(`${r.sectors_count} setor(es)`),r.relocated_machines_count>0&&l.push(`${r.relocated_machines_count} estação(ões) realocada(s)`),l.join(" · ")||"Unidade atualizada"}if(u==="SECTOR_CREATED"||u==="SECTOR_UPDATED"||u==="SECTOR_DELETED"){const l=[];return r.name&&l.push(r.name),r.code&&l.push(`Sigla ${r.code}`),r.unit_name&&l.push(r.unit_name),l.join(" · ")||"Setor atualizado"}if(u==="NETWORK_DEVICE_IP_CHANGED")return`${r.name?`${r.name} · `:""}IP atualizado de ${r.old_ip||"—"} para ${r.new_ip||"—"}`;if(u==="NETWORK_DEVICE_CREATED"||u==="NETWORK_DEVICE_UPDATED"||u==="NETWORK_DEVICE_DELETED"||u==="NETWORK_DEVICE_PROBE_NOW"){const l=[];return r.name&&l.push(r.name),(r.ip_address||r.ip)&&l.push(r.ip_address||r.ip),r.unit_name&&l.push(r.unit_name),l.join(" · ")||"Operação em ativo de rede"}if(u==="NETWORK_ALERT_ACKNOWLEDGED")return r.name?`Alerta reconhecido em ${r.name}`:"Alerta de ativo reconhecido";if(u==="NETWORK_DISCOVERY_REQUESTED")return r.unit_name?`Varredura iniciada na unidade ${r.unit_name}`:"Varredura de rede iniciada";if(u==="NETWORK_DISCOVERY_COMPLETED"){const l=r.found_count??r.devices_found??r.count;return l!==void 0?`${l} equipamento(s) encontrado(s) na rede`:"Varredura concluída"}if(u==="PRINT_QUEUE_ENTRY_DISMISSED")return[r.printer_name,r.user_name?`usuário ${r.user_name}`:""].filter(Boolean).join(" · ")||"Erro removido da fila de impressão";if(u==="POWER_SCHEDULE_CREATED"||u==="POWER_SCHEDULE_UPDATED"||u==="POWER_SCHEDULE_DELETED"){const l=[];return r.name&&l.push(r.name),r.shutdown_time&&l.push(`às ${r.shutdown_time}`),l.join(" · ")||"Agenda de desligamento atualizada"}if(u==="AGENT_POWER_USER_DEFERRED")return r.defer_minutes?`Adiado por ${r.defer_minutes} min pelo usuário`:"Desligamento adiado pelo usuário";if(u==="AGENT_POWER_SCHEDULED_SHUTDOWN")return r.schedule_name?`Executado pela agenda “${r.schedule_name}”`:"Desligamento automático executado";if(u==="ENERGY_SETTINGS_UPDATED")return r.tariff_brl!==void 0?`Tarifa definida em R$ ${Number(r.tariff_brl).toFixed(4)}/kWh`:"Parâmetros de tarifa atualizados";if(u==="UNIT_ENERGY_SETTINGS_UPDATED")return r.is_24h?"Regime alterado para 24h":"Horário de expediente atualizado";if(u==="MACHINE_ENERGY_CALIBRATED")return r.watts?`Potência ajustada para ${r.watts} W`:"Consumo estimado calibrado";if(u.startsWith("ENDPOINT_POLICY_")||u.startsWith("ENDPOINT_CATEGORY_"))return r.name||r.label||"Regra atualizada";if(u==="EXECUTIVE_REPORT_EXPORTED"){const l=["Relatório executivo"];return r.format&&l.push(String(r.format).toUpperCase()),r.preset&&l.push(`Período ${r.preset}`),l.join(" · ")}if(u==="REMOTE_SESSION_STARTED"){const l=[];return r.rustdesk_id&&l.push(`RustDesk ID ${r.rustdesk_id}`),r.reason?l.push(`Motivo: ${r.reason}`):l.push("Acesso remoto desassistido"),(r.unit_name||r.sector_name)&&l.push([r.unit_name,r.sector_name].filter(Boolean).join(" · ")),r.session_uuid&&l.push(`Sessão ${String(r.session_uuid).slice(0,8)}`),l.join(" · ")}if(u==="REMOTE_SESSION_ENDED"){const l=[];return r.duration_seconds!==void 0&&r.duration_seconds!==null&&l.push(`Duração: ${qr(r.duration_seconds)}`),r.ended_by==="RUSTDESK_CLOSED"?l.push("Encerrado ao fechar RustDesk"):r.ended_by==="DASHBOARD_OPERATOR"&&l.push("Encerrado pelo painel"),r.password_rotation_requested&&l.push("Rotação de senha solicitada"),(r.unit_name||r.sector_name)&&l.push([r.unit_name,r.sector_name].filter(Boolean).join(" · ")),l.join(" · ")||"Sessão remota encerrada"}if(u==="REMOTE_PASSWORD_ROTATED"){const l=[];return l.push(r.rotation_reason==="POST_SESSION"?"Nova senha aplicada após encerramento da sessão":"Nova senha criptografada aplicada na estação"),r.rustdesk_id&&l.push(`RustDesk ID ${r.rustdesk_id}`),(r.unit_name||r.sector_name)&&l.push([r.unit_name,r.sector_name].filter(Boolean).join(" · ")),(Number(r.unattended_ready)===1||r.unattended_ready===!0)&&l.push("Acesso desassistido pronto"),l.join(" · ")}if(u==="REMOTE_CONFIG_UPDATED"){const l=[];return r.server_host&&l.push(`Servidor ${r.server_host}`),r.default_access_mode&&l.push(`Modo: ${r.default_access_mode==="UNATTENDED"?"Desassistido":r.default_access_mode}`),r.recording_enabled!==void 0&&l.push(Number(r.recording_enabled)||r.recording_enabled===!0?`Gravação ativa (${r.recording_retention_days||30}d)`:"Gravação desativada"),l.push(Number(r.is_enabled)||r.is_enabled===!0?"Acesso ativo":"Acesso desativado"),l.join(" · ")}if(u==="REMOTE_RECORDING_VIEWED"){const l=["Reprodução auditada no player"];return r.session_operator_name&&l.push(`Sessão de ${r.session_operator_name}`),r.frame_count&&l.push(`${r.frame_count} quadro(s)`),r.session_uuid&&l.push(`Sessão ${String(r.session_uuid).slice(0,8)}`),l.join(" · ")}if(u==="REMOTE_RECORDING_EXPORTED"){const l=[`Exportação ${String(r.format||"webm").toUpperCase()}`];return r.frame_count&&l.push(`${r.frame_count} quadro(s)`),r.session_uuid&&l.push(`Sessão ${String(r.session_uuid).slice(0,8)}`),l.join(" · ")}if(u==="REMOTE_RECORDING_VERIFIED"){const y=[r.valid===!0||Number(r.valid)===1?"Selo SHA-256 + AES-256-GCM íntegro":"Divergência de integridade detectada"];return r.total_frames&&y.push(`${r.verified_frames||0}/${r.total_frames} quadros`),r.session_uuid&&y.push(`Sessão ${String(r.session_uuid).slice(0,8)}`),y.join(" · ")}if(u==="SECURITY_RECORDING_POLICY_WEAKENED")return r.summary?`Alerta anti-sabotagem: ${r.summary}`:Array.isArray(r.changes)&&r.changes.length>0?`Alerta anti-sabotagem: ${r.changes.map(l=>`${l.label||l.field}: ${l.before} → ${l.after}`).join(" | ")}`:"Alerta anti-sabotagem: redução de controle de auditoria remota";if(u==="AUDIT_CHAIN_VERIFIED"){const y=r.valid===!0||Number(r.valid)===1?`Cadeia HMAC-SHA-256 íntegra (${r.total_checked||0} registro(s) selado(s))`:`Quebra detectada no registro #${r.first_broken_id||"?"}`;return r.chain_head_hash?`${y} · Selo ${String(r.chain_head_hash).slice(0,14)}…`:y}if(u==="AUDIT_LOG_EXPORTED"){const y=[`Exportação forense ${String(r.format||"csv").toUpperCase()}`,`${r.row_count||0} registro(s)`];return r.export_sha256&&y.push(`SHA-256 ${String(r.export_sha256).slice(0,14)}…`),y.join(" · ")}if(u==="REMOTE_RECORDING_RECOMPRESS_TRIGGERED"){const l=Number(r.pending_frames_count||0),y=Number(r.pending_frames_mb||0).toFixed(1);return`Compactação MP4 H.264 sob demanda · ${l} vídeo(s) pendente(s) (${y} MB em quadros brutos)`}if(u==="REMOTE_RECORDING_PURGED")return`${r.reason==="STORAGE_QUOTA_FIFO"?"Limite de armazenamento (FIFO)":"Prazo de retenção vencido"} · Metadados e selo SHA-256 preservados${r.session_uuid?` · Sessão ${String(r.session_uuid).slice(0,8)}`:""}`;if(r.task_title&&r.output_summary)return`${r.task_title} (${fs(r.status)}): ${String(r.output_summary).slice(0,140)}`;if(r.task_title)return`${r.task_title}${r.status?` (${fs(r.status)})`:""}`;const C=Object.entries(r).filter(([l,y])=>!Xr.has(l)&&y!==null&&y!==void 0&&y!=="").slice(0,3).map(([l,y])=>{const H=Qr[l]||l.replace(/_/g," ").replace(/^\w/,U=>U.toUpperCase());let P;return typeof y=="boolean"?P=y?"Sim":"Não":l==="path"?P=la(y):l==="role"?P=da(y):l==="status"?P=fs(y):typeof y=="object"?P=JSON.stringify(y):P=String(y),`${H}: ${P}`});return C.length>0?C.join(" · "):"—"}function to({token:t,units:o=[],allMachines:x=[],alerts:r=[],networkAlerts:u=[],currentUser:C,latestAuditEvent:R=null,auditTargetRequest:j=null,onConsumeAuditTarget:se=null,initialTab:A=null,onConsumeInitialTab:l=null,energySyncNonce:y=0,unseenAlertsCount:H=0,onMarkAlertsSeen:P,onOpenMachineInMap:U,onOpenEnergySettings:ye,onOpenPowerSchedules:O,onRefreshFleet:Ee,onAlertResolvedLocally:q}){var zs;const L=(C==null?void 0:C.role)==="ADMIN_N2",be=(C==null?void 0:C.role)==="DEMO",ne=(C==null?void 0:C.role)==="TECH_N1"||(C==null?void 0:C.role)==="ADMIN_N2",[pe,$]=c.useState(null),[f,ce]=c.useState(()=>L&&(j!=null&&j.machineId)?"AUDIT":"ALERTS"),[$e,Ue]=c.useState(""),[Ne,ve]=c.useState("ALL"),[te,ae]=c.useState("OPEN"),[V,K]=c.useState("ALL"),[Y,le]=c.useState("ALL"),[g,We]=c.useState("ALL"),[Re,ue]=c.useState(()=>{try{return window.localStorage.getItem("pulso_alerts_view_mode")||"GROUPED"}catch{return"GROUPED"}}),[J,Ve]=c.useState({});c.useEffect(()=>{try{window.localStorage.setItem("pulso_alerts_view_mode",Re)}catch{}},[Re]),c.useEffect(()=>{if(A){if(A==="REPORTS"&&be){l==null||l();return}if(A==="AUDIT"&&!L){l==null||l();return}ce(A),l==null||l()}},[A,be,L,l]);const[X,d]=c.useState([]),[S,de]=c.useState(0),[Q,Le]=c.useState(!1),[we,Rt]=c.useState(null),[at,Ie]=c.useState(0),[rt,kt]=c.useState(!1),[Tt,xt]=c.useState(!1),[gt,Ke]=c.useState(""),[ke,Qe]=c.useState(""),[Pe,ft]=c.useState(""),[re,a]=c.useState("ALL"),[p,N]=c.useState(()=>L&&(j!=null&&j.machineId)?String(j.machineId):"ALL"),[v,w]=c.useState(()=>L&&(j!=null&&j.machineId)?j:null),[G,k]=c.useState([]),[B,Z]=c.useState("ALL"),[oe,_e]=c.useState(""),[he,Oe]=c.useState(""),[Dt,Je]=c.useState("ALL"),[ot,bt]=c.useState(!1),[Ae,Ze]=c.useState(null),[it,ws]=c.useState(!1),[Cs,Lt]=c.useState(""),[ua,It]=c.useState(!1),[es,Rs]=c.useState(!1),[ks,nt]=c.useState(""),[Ts,_t]=c.useState([]),[Ds,Ls]=c.useState(null),et=1e4,Is=Math.max(S,X.length),ts=Math.min(Is,et),Pt=c.useRef(0),jt=c.useRef(new Set),ss=c.useRef(null),Ps=100,Et=c.useCallback(s=>{if(!s||s==="ALL")return{userId:null,actorEmail:""};if(s.startsWith("id:")){const n=Number(s.slice(3));return{userId:Number.isFinite(n)&&n>0?n:null,actorEmail:""}}return s.startsWith("email:")?{userId:null,actorEmail:s.slice(6).trim().toLowerCase()}:{userId:null,actorEmail:""}},[]),ha=c.useCallback(s=>{if(Je(s),s==="ALL"){_e(""),Oe("");return}const n=new Date,i=T=>`${T.getFullYear()}-${String(T.getMonth()+1).padStart(2,"0")}-${String(T.getDate()).padStart(2,"0")}`,m=i(n),_=new Date(n);s==="7D"?_.setDate(_.getDate()-6):s==="30D"&&_.setDate(_.getDate()-29),_e(i(_)),Oe(m)},[]),as=c.useCallback(async()=>{if(!(!t||!L))try{const s=await fe.getAuditActors(t);Array.isArray(s==null?void 0:s.actors)&&k(ht(s.actors,n=>n.name))}catch{}},[t,L]);c.useEffect(()=>{L&&as()},[L,as]),c.useEffect(()=>{!L||!(j!=null&&j.machineId)||(ce("AUDIT"),N(String(j.machineId)),w(j),Z("ALL"),_e(""),Oe(""),Je("ALL"),a("ALL"),Qe(""),ft(""),se==null||se())},[L,j,se]);const xa=c.useMemo(()=>{const s=new Map;for(const i of o||[])i!=null&&i.id&&s.set(Number(i.id),E(i.name||`Unidade #${i.id}`));const n=new Map;for(const i of x||[]){if(!(i!=null&&i.id))continue;const m=s.get(Number(i.unit_id))||E(i.unit_name||"Sem unidade");n.has(m)||n.set(m,[]),n.get(m).push(i)}return Array.from(n.entries()).sort(([i],[m])=>qt(i,m)).map(([i,m])=>({unitName:i,machines:ht(m,_=>_.hostname||"")}))},[o,x]),xe=c.useMemo(()=>{if(p==="ALL")return null;const s=Number(p),n=(x||[]).find(i=>Number(i.id)===s);return n||(v&&Number(v.machineId)===s?{id:s,hostname:v.hostname||`Estação #${s}`,ip_address:v.ipAddress||"",unit_name:v.unitName||"",sector_name:v.sectorName||""}:{id:s,hostname:`Estação #${s}`,ip_address:"",unit_name:"",sector_name:""})},[p,x,v]),rs=c.useMemo(()=>p==="ALL"?null:(x||[]).find(s=>Number(s.id)===Number(p)&&!Number(s.is_revoked))||null,[p,x]),ga=!!(xe&&Number(xe.is_revoked)),os=c.useCallback((s,n)=>{const i=x||[];let m=s!=null&&s.machine_id&&i.find(M=>Number(M.id)===Number(s.machine_id))||null;if(!m&&n&&n!=="—"){const M=String(n).trim().toLowerCase();m=i.find(b=>!Number(b.is_revoked)&&String(b.hostname||"").trim().toLowerCase()===M)||i.find(b=>String(b.hostname||"").trim().toLowerCase()===M)||null}const _=!!(m&&Number(m.is_revoked));return{machine:m,isActive:!!(m&&!_),isRevoked:_}},[x]),fa=c.useCallback((s,n)=>{var i;nt(""),s!=null&&s.machine_id?(N(String(s.machine_id)),w({machineId:Number(s.machine_id),hostname:n&&n!=="—"?n:`Estação #${s.machine_id}`})):n&&n!=="—"&&(N("ALL"),w(null),Qe(n)),(i=ss.current)==null||i.scrollIntoView({behavior:"smooth",block:"nearest"})},[]),ba=c.useCallback((s,n)=>{var M;const{machine:i,isActive:m,isRevoked:_}=os(s,n);if(m&&U){nt(""),U(i);return}const T=E(n||`Estação #${(s==null?void 0:s.machine_id)||""}`);nt(_?`A estação ${T} está em Inventário → Revogados (oculta do Mapa 3D). Exibindo os logs dela abaixo.`:`A estação ${T} não está mais cadastrada no painel. Exibindo os logs históricos abaixo.`),s!=null&&s.machine_id?(N(String(s.machine_id)),w({machineId:Number(s.machine_id),hostname:T})):n&&n!=="—"&&(N("ALL"),w(null),Qe(n)),(M=ss.current)==null||M.scrollIntoView({behavior:"smooth",block:"nearest"})},[os,U]);c.useEffect(()=>{const s=setTimeout(()=>{ft(ke.trim())},220);return()=>clearTimeout(s)},[ke]);const lt=c.useMemo(()=>{const s=new Map;for(const n of x||[])n!=null&&n.id&&(n!=null&&n.ip_address)&&s.set(Number(n.id),n.ip_address);return s},[x]),Ot=c.useMemo(()=>{const s=new Map,n=new Map;for(const i of o||[]){i!=null&&i.id&&(i!=null&&i.name)&&s.set(Number(i.id),i.name);for(const m of(i==null?void 0:i.sectors)||[])m!=null&&m.id&&(m!=null&&m.name)&&n.set(Number(m.id),m.name)}return{unitNameById:s,sectorNameById:n}},[o]),tt=C!=null&&C.id?`rmm.lastSeenAuditId.${C.id}`:"rmm.lastSeenAuditId.anon",[Be,Bt]=c.useState(()=>{try{const s=window.localStorage.getItem(tt),n=Number(s);return Number.isFinite(n)&&n>0?n:null}catch{return null}});c.useEffect(()=>{try{const s=window.localStorage.getItem(tt),n=Number(s);Bt(Number.isFinite(n)&&n>0?n:null),_t([])}catch{Bt(null),_t([])}},[tt]);const He=c.useMemo(()=>{const s=X.reduce((n,i)=>Math.max(n,Number(i.id||0)),0);return Math.max(s,Number(at||0))},[X,at]);c.useEffect(()=>{if(!(!L||He<=0)&&Be===null){Bt(He),_t([]);try{window.localStorage.setItem(tt,String(He))}catch{}}},[L,He,Be,tt]),c.useEffect(()=>{if(!(!L||f!=="AUDIT"||He<=0)&&(_t([]),Be===null||He>Be)){Bt(He);try{window.localStorage.setItem(tt,String(He))}catch{}}},[L,f,He,Be,tt]);const Os=c.useMemo(()=>{if(!L||f==="AUDIT"||Be===null)return 0;const s=new Set;for(const n of Ts)Number(n)>Be&&s.add(Number(n));if(re==="ALL"&&!Pe&&p==="ALL")for(const n of X){const i=Number(n.id||0);i>Be&&s.add(i)}return s.size>0?s.size:at>Be?1:0},[L,f,Be,Ts,X,re,Pe,p,at]);c.useEffect(()=>{f==="ALERTS"&&H>0&&P&&P()},[f,H,P]);const Me=c.useCallback(async({silent:s=!1,append:n=!1,offset:i=0}={})=>{if(!t||!L)return;const m=++Pt.current;n?xt(!0):s||kt(!0),Ke("");try{const _=p!=="ALL"?Number(p):null,{userId:T,actorEmail:M}=Et(B),b=await fe.getAuditLogs(t,{category:re,q:Pe,machineId:Number.isFinite(_)&&_>0?_:null,userId:T,actorEmail:M,dateFrom:oe,dateTo:he,limit:Ps,offset:i});if(m!==Pt.current)return;const W=Array.isArray(b==null?void 0:b.logs)?b.logs:[],F=typeof(b==null?void 0:b.total)=="number"?b.total:W.length;n?d(I=>{const ee=new Set(I.map(Ye=>Number(Ye.id))),Se=[...I,...W.filter(Ye=>!ee.has(Number(Ye.id)))];return Le(Se.length<F),Se}):s&&i===0?d(I=>{const ee=new Set(W.map(ls=>Number(ls.id))),Se=I.filter(ls=>!ee.has(Number(ls.id))),Ye=[...W,...Se];return Le(Ye.length<F),Ye}):(d(W),Le(!!((b==null?void 0:b.has_more)??W.length<F))),de(F),b!=null&&b.category_counts&&Rt(b.category_counts);const ge=Number((b==null?void 0:b.latest_global_id)||0);ge>0&&Ie(I=>Math.max(I,ge))}catch(_){m===Pt.current&&Ke((_==null?void 0:_.message)||"Não foi possível carregar a trilha de auditoria.")}finally{m===Pt.current&&(n?xt(!1):s||kt(!1))}},[t,L,re,Pe,p,B,oe,he,Et]);c.useEffect(()=>{L&&Me({silent:!1,append:!1,offset:0})},[L,Me]),c.useEffect(()=>{if(!L||f!=="AUDIT")return;const s=setInterval(()=>{Me({silent:!0,append:!1,offset:0})},1e4);return()=>clearInterval(s)},[L,f,Me]),c.useEffect(()=>{if(!L||!R||!R.id)return;const s=Number(R.id);if(!s)return;Ie(I=>Math.max(I,s));const n=p!=="ALL"?Number(p):null,{userId:i,actorEmail:m}=Et(B),_=new Date(R.created_at||Date.now()),T=Number.isNaN(_.getTime())?"":`${_.getFullYear()}-${String(_.getMonth()+1).padStart(2,"0")}-${String(_.getDate()).padStart(2,"0")}`,M=(!n||Number(R.machine_id)===n)&&(!i||Number(R.user_id)===i)&&(!m||String(R.user_email||R.actor_email||"").toLowerCase()===m)&&(!oe||T&&T>=oe)&&(!he||T&&T<=he);if(!jt.current.has(s)){if(jt.current.add(s),jt.current.size>500){const I=jt.current.values().next().value;jt.current.delete(I)}if(f!=="AUDIT"&&_t(I=>I.includes(s)?I:[...I,s]),M){const I=Vt(R.action_type).category;Rt(ee=>{if(!ee)return ee;const Se={...ee,ALL:Number(ee.ALL||0)+1};return I==="REMOTE"?(Se.REMOTE=Number(ee.REMOTE||0)+1,Se.TASKS=Number(ee.TASKS||0)+1):Se[I]!==void 0&&(Se[I]=Number(ee[I]||0)+1),Se})}}if(!M)return;const W=Vt(R.action_type);if(!(re==="ALL"||(re==="TASKS"?W.category==="TASKS"||W.category==="REMOTE":W.category===re)))return;const ge=Pe.toLowerCase();if(ge){const I=Gt(R,lt),ee=typeof R.details_json=="string"?R.details_json:JSON.stringify(R.details_json||{});if(![R.action_type,Jt[R.action_type]||"",R.user_name,R.user_email,R.machine_hostname,I,R.ip_address,Kt(R.details_json,R.action_type,Ot),ee].map(Ye=>E(String(Ye||"")).toLowerCase()).join(" ").includes(ge))return}d(I=>I.some(ee=>Number(ee.id)===s)?I:(de(ee=>ee+1),[R,...I]))},[L,R,f,re,Pe,p,B,oe,he,Et,lt]);const Bs=c.useMemo(()=>{const s=Date.now(),n=x.map(m=>{const _=m.health_status==="OFFLINE",T=m.last_seen_at?Math.max(0,Math.floor((s-new Date(m.last_seen_at).getTime())/1e3)):0,M=Math.max(0,Math.floor(Number(m.idle_seconds||0))),b=_?T:M;if(b<86400)return null;const W=s-24*3600*1e3;if(r.some(I=>Number(I.machine_id)===Number(m.id)&&I.metric_name==="INACTIVITY_24H"&&(I.status!=="RESOLVED"||I.resolved_at&&Date.parse(I.resolved_at)>=W)))return null;const ge=_?m.last_seen_at||new Date(Math.floor(s/36e5)*36e5).toISOString():new Date(Math.floor((s-M*1e3)/36e5)*36e5).toISOString();return{id:`live-inact-${m.id}`,machine_id:m.id,unit_id:m.unit_id,hostname:m.hostname,unit_name:m.unit_name||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"OPEN",message:_?`Estação sem comunicação há mais de 24h (${Math.floor(b/3600)}h).`:`Estação ligada sem interação há mais de 24h (${Math.floor(b/3600)}h).`,created_at:ge}}).filter(Boolean),i=(u||[]).map(m=>({id:`net-${m.id}`,raw_id:m.id,machine_id:null,network_device_id:m.device_id,unit_id:m.unit_id,hostname:`${m.device_name||"Ativo de Rede"} (${m.device_ip||"LAN"})`,unit_name:m.unit_name||"",severity:m.severity==="OFFLINE"?"CRITICAL":m.severity||"WARNING",metric_name:m.alert_type||"NETWORK_DEVICE",status:m.status||"OPEN",message:m.message,created_at:m.opened_at||new Date().toISOString(),external_ticket_id:m.external_ticket_id||null,device_type:m.device_type||null,is_network_device:!0}));return[...n,...i,...r]},[x,r,u]),Nt=c.useMemo(()=>{const s=$e.trim().toLowerCase();return Bs.filter(n=>{if(g!=="ALL"){const i=x.find(_=>Number(_.id)===Number(n.machine_id)),m=n.unit_id||(i==null?void 0:i.unit_id);if(Number(m)!==Number(g))return!1}return!(s&&![n.hostname,n.unit_name,n.message,n.metric_name,wt(n.metric_name),n.status].map(m=>E(String(m||"")).toLowerCase()).join(" ").includes(s))})},[Bs,g,$e,x]),Fe=c.useMemo(()=>{let s=0,n=0,i=0,m=0,_=0,T=0,M=0,b=0,W=0,F=0,ge=0;for(const I of Nt){const ee=Ns(I);(te==="ALL"||te==="OPEN"&&I.status!=="RESOLVED"||te==="RESOLVED"&&I.status==="RESOLVED")&&(ee==="PRINTERS"?F+=1:ee==="NETWORK"?ge+=1:W+=1),I.status==="RESOLVED"?_+=1:(s+=1,I.severity==="CRITICAL"?n+=1:i+=1,I.metric_name==="INACTIVITY_24H"&&(m+=1),ee==="PRINTERS"?M+=1:ee==="NETWORK"?b+=1:T+=1)}return{open:s,critical:n,warning:i,inactivity:m,resolved:_,computers:T,printers:M,network:b,catComputers:W,catPrinters:F,catNetwork:ge,total:Nt.length}},[Nt,te]),dt=c.useMemo(()=>Nt.filter(s=>!(Ne!=="ALL"&&s.severity!==Ne||te==="OPEN"&&s.status==="RESOLVED"||te==="RESOLVED"&&s.status!=="RESOLVED"||V==="INACTIVITY_24H"&&s.metric_name!=="INACTIVITY_24H"||Y!=="ALL"&&Ns(s)!==Y)).sort((s,n)=>{const i=s.status!=="RESOLVED"?1:0,m=n.status!=="RESOLVED"?1:0;if(i!==m)return m-i;const _=Date.parse(s.triggered_at||s.created_at||"")||0,T=Date.parse(n.triggered_at||n.created_at||"")||0;return _!==T?T-_:qt(s.hostname,n.hostname)}),[Nt,Ne,te,V,Y]),is=c.useMemo(()=>{const s=new Map;for(const i of dt){const m=i.machine_id?`m:${Number(i.machine_id)}`:i.network_device_id?`nd:${Number(i.network_device_id)}`:`h:${String(i.hostname||i.id)}`;s.has(m)||s.set(m,{key:m,machine_id:i.machine_id||null,network_device_id:i.network_device_id||null,is_network_device:!!i.is_network_device,hostname:i.hostname||`PC #${i.machine_id}`,unit_name:i.unit_name||"",items:[],openCount:0,criticalCount:0,latestAt:0,topSeverity:"WARNING",latestItem:i});const _=s.get(m);_.items.push(i);const T=Date.parse(i.triggered_at||i.created_at||"")||0;T>=_.latestAt&&(_.latestAt=T,_.latestItem=i),i.status!=="RESOLVED"?(_.openCount+=1,i.severity==="CRITICAL"&&(_.criticalCount+=1,_.topSeverity="CRITICAL")):_.openCount===0&&i.severity==="CRITICAL"&&(_.topSeverity="CRITICAL")}return[...s.values()].map(i=>({...i,items:[...i.items].sort((m,_)=>(Date.parse(_.triggered_at||_.created_at||"")||0)-(Date.parse(m.triggered_at||m.created_at||"")||0))})).sort((i,m)=>m.openCount>0!=i.openCount>0?m.openCount>0?1:-1:m.latestAt!==i.latestAt?m.latestAt-i.latestAt:qt(i.hostname,m.hostname))},[dt]),_a=async s=>{if(!(!ne||!s||pe)){$(s.key);try{if(s.is_network_device&&s.network_device_id){const n=await fe.resolveAlertGroup(t,{network_device_id:Number(s.network_device_id)});q==null||q({networkAlerts:(n==null?void 0:n.alerts)||[]})}else if(s.machine_id){const n=s.items.some(m=>m.metric_name==="INACTIVITY_24H"&&m.status!=="RESOLVED"),i=await fe.resolveAlertGroup(t,{machine_id:Number(s.machine_id),include_inactivity_ack:n});q==null||q({alerts:(i==null?void 0:i.alerts)||[]})}}finally{$(null)}}},Ms=async s=>{if(!ne||!s||pe)return;const n=String(s.id||s.incident_key);$(n);try{if(s.is_network_device&&s.raw_id){const i=await fe.resolveNetworkAlert(t,s.raw_id);i!=null&&i.alert&&(q==null||q({networkAlerts:[i.alert]}))}else if(String(s.id||"").startsWith("live-inact-")&&s.machine_id){const i=await fe.resolveAlertGroup(t,{machine_id:Number(s.machine_id),include_inactivity_ack:!0});q==null||q({alerts:(i==null?void 0:i.alerts)||[]})}else if(s.id){const i=await fe.resolveAlert(t,s.id);i!=null&&i.alert&&(q==null||q({alerts:[i.alert]}))}}finally{$(null)}},ja=!!$e.trim()||Ne!=="ALL"||te!=="OPEN"||g!=="ALL"||V!=="ALL"||Y!=="ALL",Ea=()=>{Ue(""),ve("ALL"),ae("OPEN"),We("ALL"),K("ALL"),le("ALL")},ns=c.useMemo(()=>X.filter(s=>s.action_type==="AGENT_AUTH_FAILED").length,[X]),Te=c.useMemo(()=>{const s=ke.trim().toLowerCase(),n=p!=="ALL"?Number(p):null;return X.filter(i=>{if(es&&re==="ALL"&&i.action_type==="AGENT_AUTH_FAILED"||n&&Number(i.machine_id)!==n)return!1;const m=Vt(i.action_type);if(re!=="ALL"){if(re==="TASKS"){if(m.category!=="TASKS"&&m.category!=="REMOTE")return!1}else if(m.category!==re)return!1}if(s){const _=Gt(i,lt),T=typeof i.details_json=="string"?i.details_json:JSON.stringify(i.details_json||{});if(![i.action_type,Jt[i.action_type]||"",i.user_name,i.user_email,i.machine_hostname,_,i.ip_address,Kt(i.details_json,i.action_type,Ot),T].map(b=>E(String(b||"")).toLowerCase()).join(" ").includes(s))return!1}return!0})},[X,re,ke,p,lt,es]);async function Na(){if(!(!t||!L||ot)){bt(!0),Ke("");try{const s=await fe.verifyAuditChain(t);Ze((s==null?void 0:s.verification)||null),Me({silent:!0,append:!1,offset:0})}catch(s){Ze({valid:!1,broken_reason:(s==null?void 0:s.message)||"Erro ao verificar a cadeia criptográfica de auditoria."})}finally{bt(!1)}}}async function Sa(){if(!(!t||!L||it)){ws(!0),Ke(""),Lt("");try{const s=p!=="ALL"?Number(p):null,{userId:n,actorEmail:i}=Et(B),{blob:m,filename:_,sha256:T}=await fe.exportAuditLogsCsv(t,{category:re,q:Pe,machineId:Number.isFinite(s)&&s>0?s:null,userId:n,actorEmail:i,dateFrom:oe,dateTo:he}),M=window.URL.createObjectURL(m),b=document.createElement("a");b.href=M,b.download=_,document.body.appendChild(b),b.click(),b.remove(),setTimeout(()=>window.URL.revokeObjectURL(M),4e3),Lt(T?`CSV forense baixado e auditado · SHA-256: ${T.slice(0,18)}…`:"CSV forense baixado e auditado."),setTimeout(()=>Lt(""),7e3),Me({silent:!0,append:!1,offset:0})}catch(s){Ke((s==null?void 0:s.message)||"Falha ao exportar CSV forense.")}finally{ws(!1)}}}async function ya(){if(!t||!L||Te.length===0)return;const s=b=>String(b??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");let n=Ae;if(!n)try{const b=await fe.verifyAuditChain(t);n=(b==null?void 0:b.verification)||null,n&&Ze(n)}catch{}const i=[];if(xe&&i.push(`Estação: ${E(xe.hostname)}`),B!=="ALL"){const b=G.find(W=>W.key===B);b&&i.push(`Operador: ${E(b.name)}`)}(oe||he)&&i.push(`Período: ${oe||"Início"} até ${he||"Hoje"}`),re!=="ALL"&&i.push(`Categoria: ${re}`),ke.trim()&&i.push(`Busca: "${ke.trim()}"`);const m=Te.map(b=>{const W=ys(b.details_json),F=Gt(b,lt),ge=b.machine_hostname||(W==null?void 0:W.hostname)||"—",I=E(b.user_name||b.actor_name||(W==null?void 0:W.operator_name)||"Sistema / Agente"),ee=na(b.action_type),Se=E(Kt(b.details_json,b.action_type,Ot));return`<tr>
          <td class="mono">${s(Ct(b.created_at))}</td>
          <td><strong>${s(ee)}</strong></td>
          <td>${s(I)}${b.user_email?`<div class="sub">${s(b.user_email)}</div>`:""}</td>
          <td class="mono">${s(ge)}${F?`<div class="sub">LAN ${s(F)}</div>`:""}</td>
          <td class="mono">${s(Ss(b.ip_address))}</td>
          <td>${s(Se)}</td>
        </tr>`}).join(""),_=`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8" />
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
        <div><strong>Emitido em:</strong> ${s(new Date().toLocaleString("pt-BR"))} · <strong>Por:</strong> ${s((C==null?void 0:C.name)||(C==null?void 0:C.email)||"Admin N2")}</div>
        <div><strong>Filtros aplicados:</strong> ${s(i.length?i.join(" · "):"Todos os registros")} · <strong>Exibidos:</strong> ${Te.length} de ${Math.max(S,Te.length)}</div>
      </div>
      <div class="seal">
        Cadeia Criptográfica HMAC-SHA-256: ${n?n.valid?"ÍNTEGRA":"ALERTA DE QUEBRA":"N/A"}
        ${n!=null&&n.total_checked?` · ${n.total_checked} registros selados verificados`:""}
        ${n!=null&&n.chain_head_hash?` · Head SHA-256: ${s(n.chain_head_hash)}`:""}
      </div>
      <table>
        <thead><tr><th>Data / Hora</th><th>Evento</th><th>Operador</th><th>Estação / LAN</th><th>Origem (WAN)</th><th>Detalhes</th></tr></thead>
        <tbody>${m}</tbody>
      </table>
      </body></html>`,T=window.open("","_blank","width=1100,height=780");T&&(T.document.open(),T.document.write(_),T.document.close(),setTimeout(()=>{try{T.focus(),T.print()}catch{}},250));const M=p!=="ALL"?Number(p):null;await fe.auditReportPrint(t,{machine_id:Number.isFinite(M)&&M>0?M:null,row_count:Te.length,chain_head_hash:(n==null?void 0:n.chain_head_hash)||null,filters:{category:re,machine_id:M,actor:B,date_from:oe||null,date_to:he||null,q:ke.trim()||null}}).catch(()=>{}),Me({silent:!0,append:!1,offset:0})}function Fs(s){const n=x.find(i=>Number(i.id)===Number(s.machine_id));n&&(U==null||U(n))}return e.jsxs(Er,{children:[e.jsxs(Nr,{children:[e.jsxs("div",{children:[e.jsx("h1",{children:"Monitoramento e auditoria"}),e.jsx("p",{children:"Acompanhamento de incidentes da frota e trilha auditável de ações remotas, acessos e segurança."})]}),e.jsx("div",{style:{display:"inline-flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:e.jsxs(st,{type:"button",onClick:()=>{Ee==null||Ee(),L&&(Me(),as())},children:[e.jsx(As,{size:14}),e.jsx("span",{children:"Atualizar"})]})})]}),e.jsxs(Sr,{children:[e.jsxs(Wt,{type:"button","data-monitoring-tab":"ALERTS",$active:f==="ALERTS",onClick:()=>ce("ALERTS"),children:[e.jsx("span",{children:"Alertas da frota"}),H>0&&e.jsx("span",{className:"t-badge","data-alerts-unseen-badge":"true",children:H})]}),e.jsxs(Wt,{type:"button","data-monitoring-tab":"ENERGY",$active:f==="ENERGY",onClick:()=>ce("ENERGY"),children:[e.jsx(Zt,{size:13}),e.jsx("span",{children:"Consumo de Energia"})]}),!be&&e.jsxs(Wt,{type:"button","data-monitoring-tab":"REPORTS",$active:f==="REPORTS",onClick:()=>ce("REPORTS"),children:[e.jsx(Es,{size:13}),e.jsx("span",{children:"Relatórios"})]}),L&&e.jsxs(Wt,{type:"button","data-monitoring-tab":"AUDIT",$active:f==="AUDIT",onClick:()=>ce("AUDIT"),children:[e.jsx("span",{children:"Trilha de auditoria"}),Os>0&&e.jsx("span",{className:"t-badge","data-audit-unseen-badge":"true",children:Os})]})]}),f==="REPORTS"&&!be?e.jsx(jr,{token:t,units:o}):f==="ENERGY"?e.jsx(ar,{token:t,units:o,currentUser:C,energySyncNonce:y,onOpenMachineInMap:s=>{const n=x.find(i=>Number(i.id)===Number(s));n&&U&&U(n)},onOpenEnergySettings:ye,onOpenPowerSchedules:O}):f==="ALERTS"?e.jsxs(e.Fragment,{children:[e.jsxs(yr,{"aria-label":"Resumo operacional de alertas",children:[e.jsxs(Ht,{type:"button",$color:"#B45309",$active:te==="OPEN"&&Ne==="ALL"&&V==="ALL",onClick:()=>{ae("OPEN"),ve("ALL"),K("ALL")},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Alertas ativos"]}),e.jsx("span",{className:"k-val",children:Fe.open}),e.jsx("span",{className:"k-sub",children:"abertos agora"})]}),e.jsxs(Ht,{type:"button",$color:"#C81E1E",$active:te==="OPEN"&&Ne==="CRITICAL"&&V==="ALL",onClick:()=>{te==="OPEN"&&Ne==="CRITICAL"&&V==="ALL"?(ae("OPEN"),ve("ALL")):(ae("OPEN"),ve("CRITICAL"),K("ALL"))},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Críticos abertos"]}),e.jsx("span",{className:"k-val",children:Fe.critical}),e.jsx("span",{className:"k-sub",children:"ação imediata"})]}),e.jsxs(Ht,{type:"button",$color:"#B45309",$active:V==="INACTIVITY_24H",onClick:()=>{V==="INACTIVITY_24H"?(K("ALL"),ae("OPEN")):(ae("OPEN"),ve("ALL"),K("INACTIVITY_24H"))},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Inatividade >24h"]}),e.jsx("span",{className:"k-val",children:Fe.inactivity}),e.jsx("span",{className:"k-sub",children:"sem uso recente"})]}),e.jsxs(Ht,{type:"button",$color:"#2D6A4F",$active:te==="RESOLVED",onClick:()=>{te==="RESOLVED"?ae("OPEN"):(ae("RESOLVED"),ve("ALL"),K("ALL"))},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Resolvidos"]}),e.jsx("span",{className:"k-val",children:Fe.resolved}),e.jsx("span",{className:"k-sub",children:"histórico concluído"})]})]}),e.jsxs(Cr,{"aria-label":"Filtros rápidos de alertas",children:[e.jsxs("div",{className:"aq-group",role:"group","aria-label":"Filtrar por situação",children:[e.jsxs(ut,{type:"button",$active:te==="OPEN",onClick:()=>ae("OPEN"),children:[e.jsx("span",{children:"Abertos"}),e.jsx("span",{className:"aq-cnt",children:Fe.open})]}),e.jsxs(ut,{type:"button",$active:te==="RESOLVED",onClick:()=>{ae("RESOLVED"),K("ALL")},children:[e.jsx("span",{children:"Resolvidos"}),e.jsx("span",{className:"aq-cnt",children:Fe.resolved})]}),e.jsxs(ut,{type:"button",$active:te==="ALL",onClick:()=>{ae("ALL"),K("ALL")},children:[e.jsx("span",{children:"Todos"}),e.jsx("span",{className:"aq-cnt",children:Fe.total})]})]}),e.jsxs("div",{className:"aq-group",role:"group","aria-label":"Filtrar por tipo de ativo",children:[e.jsxs(ut,{type:"button",$active:Y==="COMPUTERS",onClick:()=>{le(s=>s==="COMPUTERS"?"ALL":"COMPUTERS")},children:[e.jsx("span",{children:"Computadores"}),e.jsx("span",{className:"aq-cnt",children:Fe.catComputers})]}),e.jsxs(ut,{type:"button",$active:Y==="PRINTERS",onClick:()=>{le(s=>s==="PRINTERS"?"ALL":"PRINTERS")},children:[e.jsx("span",{children:"Impressoras"}),e.jsx("span",{className:"aq-cnt",children:Fe.catPrinters})]}),e.jsxs(ut,{type:"button",$active:Y==="NETWORK",onClick:()=>{le(s=>s==="NETWORK"?"ALL":"NETWORK")},children:[e.jsx("span",{children:"Rede"}),e.jsx("span",{className:"aq-cnt",children:Fe.catNetwork})]})]})]}),e.jsxs(Zs,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(bs,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alertas",placeholder:"Buscar equipamento, unidade, métrica ou mensagem...",value:$e,onChange:s=>Ue(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por severidade",value:Ne,onChange:s=>ve(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas severidades"}),e.jsx("option",{value:"CRITICAL",children:"Crítico"}),e.jsx("option",{value:"WARNING",children:"Atenção"})]}),e.jsxs("select",{"aria-label":"Filtrar alertas por unidade",value:g,onChange:s=>We(s.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),ht(o,s=>s.name).map(s=>e.jsx("option",{value:String(s.id),children:E(s.name)},s.id))]}),e.jsxs(vr,{role:"group","aria-label":"Modo de visualização dos alertas",children:[e.jsx("button",{type:"button","data-active":Re==="GROUPED",onClick:()=>ue("GROUPED"),children:"Agrupados"}),e.jsx("button",{type:"button","data-active":Re==="LIST",onClick:()=>ue("LIST"),children:"Lista"})]})]}),ja&&e.jsxs(Ar,{"aria-label":"Filtros ativos de alertas",children:[e.jsxs("div",{className:"afs-left",children:[g!=="ALL"&&e.jsxs(pt,{type:"button",onClick:()=>We("ALL"),title:"Remover filtro de unidade",children:[e.jsxs("span",{children:["Unidade:"," ",E(((zs=o.find(s=>String(s.id)===String(g)))==null?void 0:zs.name)||g)]}),e.jsx(ze,{size:11})]}),Ne!=="ALL"&&e.jsxs(pt,{type:"button",onClick:()=>ve("ALL"),title:"Remover filtro de severidade",children:[e.jsxs("span",{children:["Severidade: ",Ne==="CRITICAL"?"Crítico":"Atenção"]}),e.jsx(ze,{size:11})]}),te!=="OPEN"&&e.jsxs(pt,{type:"button",onClick:()=>ae("OPEN"),title:"Voltar para alertas abertos",children:[e.jsxs("span",{children:["Situação: ",te==="ALL"?"Todos":"Resolvidos"]}),e.jsx(ze,{size:11})]}),V!=="ALL"&&e.jsxs(pt,{type:"button",onClick:()=>K("ALL"),title:"Remover filtro de métrica",children:[e.jsxs("span",{children:["Métrica: ",wt(V)]}),e.jsx(ze,{size:11})]}),Y!=="ALL"&&e.jsxs(pt,{type:"button",onClick:()=>le("ALL"),title:"Remover filtro de categoria",children:[e.jsxs("span",{children:["Categoria:"," ",Y==="COMPUTERS"?"Computadores":Y==="PRINTERS"?"Impressoras":"Rede"]}),e.jsx(ze,{size:11})]}),$e.trim()&&e.jsxs(pt,{type:"button",onClick:()=>Ue(""),title:"Limpar busca",children:[e.jsxs("span",{children:["Busca: “",$e.trim(),"”"]}),e.jsx(ze,{size:11})]})]}),e.jsxs("div",{className:"afs-right",children:[e.jsxs("span",{children:["Exibindo ",e.jsx("strong",{children:dt.length})," ",dt.length===1?"alerta":"alertas"," em"," ",e.jsx("strong",{children:is.length})," ",is.length===1?"equipamento":"equipamentos"]}),e.jsx("button",{type:"button",className:"afs-clear",onClick:Ea,children:"Limpar filtros"})]})]}),e.jsx(ta,{children:e.jsx(sa,{children:dt.length===0?e.jsx(gs,{children:"Nenhum alerta encontrado para os filtros selecionados."}):Re==="GROUPED"?e.jsxs(xs,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Severidade"}),e.jsx("th",{children:"Equipamento"}),e.jsx("th",{children:"Ocorrência mais recente"}),e.jsx("th",{children:"Registro"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:is.map(s=>{const n=s.topSeverity==="CRITICAL",i=s.openCount===0,m=s.latestItem,_=!!J[s.key],T=s.items.length>1,M=ia(m),b=m.triggered_at||m.created_at,W=()=>Ve(F=>({...F,[s.key]:!F[s.key]}));return e.jsxs(Ra.Fragment,{children:[e.jsxs("tr",{"data-alert-group-row":s.key,style:{cursor:T?"pointer":"default"},onClick:T?W:void 0,children:[e.jsx("td",{style:{borderLeft:n&&!i?"3px solid #C81E1E":"3px solid transparent"},children:e.jsx(Ce,{$bg:n?"rgba(200,30,30,0.10)":"rgba(180,83,9,0.11)",$color:n?"#C81E1E":"#B45309",children:n?"Crítico":"Atenção"})}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx("span",{style:{fontWeight:700},children:E(s.hostname)}),M&&e.jsx(Ce,{$bg:M.bg,$color:M.color,style:{fontSize:"0.64rem",padding:"1px 6px"},children:M.label})]}),e.jsx("div",{className:"sub",children:E(s.unit_name||"—")})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:500},children:E(m.message)}),e.jsxs("div",{className:"sub",style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx("span",{children:wt(m.metric_name)}),i&&e.jsx(Ce,{$bg:"rgba(45,106,79,0.10)",$color:"#2D6A4F",style:{fontSize:"0.65rem",padding:"1px 6px"},children:"Resolvido"}),!i&&s.openCount>1&&e.jsxs(Ce,{$bg:"rgba(180,83,9,0.11)",$color:"#B45309",style:{fontSize:"0.65rem",padding:"1px 6px"},children:[s.openCount," abertos"]}),T&&e.jsxs(Ce,{$bg:"rgba(30, 36, 32, 0.07)",$color:"#334155",style:{fontSize:"0.67rem",padding:"1px 6px"},children:["+",s.items.length-1," ",s.items.length-1===1?"ocorrência":"ocorrências"]})]})]}),e.jsxs("td",{className:"mono",style:{whiteSpace:"nowrap"},title:Ct(b),children:[e.jsx("div",{style:{fontWeight:600},children:ra(b)}),e.jsx("div",{className:"sub",children:oa(b)})]}),e.jsx("td",{onClick:F=>F.stopPropagation(),style:{whiteSpace:"nowrap"},children:e.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:6,flexWrap:"nowrap"},children:[ne&&!i&&e.jsxs(je,{type:"button",disabled:pe===s.key,onClick:()=>_a(s),title:"Confirmar que o incidente foi resolvido",style:{borderColor:"rgba(45, 106, 79, 0.35)",background:"rgba(45, 106, 79, 0.08)",color:"#1B4332"},children:[e.jsx(cs,{size:12}),e.jsx("span",{children:pe===s.key?"Salvando...":"Confirmar resolvido"})]}),T&&e.jsxs(je,{type:"button",onClick:W,title:_?"Recolher ocorrências":"Expandir todas as ocorrências deste equipamento",children:[_?e.jsx(ka,{size:12}):e.jsx(Ta,{size:12}),e.jsxs("span",{children:["Detalhes (",s.items.length,")"]})]}),s.machine_id?e.jsxs(je,{type:"button",onClick:()=>Fs(m),title:"Abrir estação afetada no mapa",children:[e.jsx(Yt,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}):!T&&!(ne&&!i)?"—":null]})})]}),T&&_&&e.jsx("tr",{"data-alert-group-expanded":"true",children:e.jsx("td",{colSpan:5,style:{padding:0},children:e.jsx($r,{children:s.items.map(F=>{const ge=F.severity==="CRITICAL",I=F.status==="RESOLVED";return e.jsxs("div",{className:"ag-row",children:[e.jsx("div",{children:e.jsx(Ce,{$bg:ge?"rgba(200,30,30,0.10)":"rgba(180,83,9,0.11)",$color:ge?"#C81E1E":"#B45309",children:ge?"Crítico":"Atenção"})}),e.jsxs("div",{children:[e.jsx("div",{className:"ag-msg",children:E(F.message)}),e.jsxs("div",{className:"ag-metric",style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx("span",{children:wt(F.metric_name)}),I&&e.jsx(Ce,{$bg:"rgba(45,106,79,0.10)",$color:"#2D6A4F",style:{fontSize:"0.64rem",padding:"1px 6px"},children:"Resolvido"})]})]}),e.jsx("div",{className:"ag-time",children:Ct(F.triggered_at||F.created_at)}),e.jsx("div",{children:ne&&!I&&e.jsxs(je,{type:"button",disabled:pe===String(F.id||F.incident_key),onClick:()=>Ms(F),title:"Confirmar que esta ocorrência foi resolvida",style:{borderColor:"rgba(45, 106, 79, 0.35)",background:"rgba(45, 106, 79, 0.08)",color:"#1B4332",height:24,fontSize:"0.68rem"},children:[e.jsx(cs,{size:11}),e.jsx("span",{children:pe===String(F.id||F.incident_key)?"Salvando...":"Confirmar resolvido"})]})})]},F.id||F.incident_key)})})})})]},s.key)})})]}):e.jsxs(xs,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Severidade"}),e.jsx("th",{children:"Equipamento"}),e.jsx("th",{children:"Ocorrência"}),e.jsx("th",{children:"Registro"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:dt.map(s=>{const n=s.severity==="CRITICAL",i=s.status==="RESOLVED",m=ia(s),_=s.triggered_at||s.created_at;return e.jsxs("tr",{children:[e.jsx("td",{style:{borderLeft:n&&!i?"3px solid #C81E1E":"3px solid transparent"},children:e.jsx(Ce,{$bg:n?"rgba(200,30,30,0.10)":"rgba(180,83,9,0.11)",$color:n?"#C81E1E":"#B45309",children:n?"Crítico":"Atenção"})}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx("span",{style:{fontWeight:700},children:E(s.hostname||`PC #${s.machine_id}`)}),m&&e.jsx(Ce,{$bg:m.bg,$color:m.color,style:{fontSize:"0.64rem",padding:"1px 6px"},children:m.label})]}),e.jsx("div",{className:"sub",children:E(s.unit_name||"—")})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:500},children:E(s.message)}),e.jsxs("div",{className:"sub",style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx("span",{children:wt(s.metric_name)}),i&&e.jsx(Ce,{$bg:"rgba(45,106,79,0.10)",$color:"#2D6A4F",style:{fontSize:"0.65rem",padding:"1px 6px"},children:"Resolvido"})]})]}),e.jsxs("td",{className:"mono",style:{whiteSpace:"nowrap"},title:Ct(_),children:[e.jsx("div",{style:{fontWeight:600},children:ra(_)}),e.jsx("div",{className:"sub",children:oa(_)})]}),e.jsx("td",{style:{whiteSpace:"nowrap"},children:e.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:6,flexWrap:"nowrap"},children:[ne&&!i&&e.jsxs(je,{type:"button",disabled:pe===String(s.id||s.incident_key),onClick:()=>Ms(s),title:"Confirmar que este alerta foi resolvido",style:{borderColor:"rgba(45, 106, 79, 0.35)",background:"rgba(45, 106, 79, 0.08)",color:"#1B4332"},children:[e.jsx(cs,{size:12}),e.jsx("span",{children:pe===String(s.id||s.incident_key)?"Salvando...":"Confirmar resolvido"})]}),s.machine_id?e.jsxs(je,{type:"button",onClick:()=>Fs(s),title:"Abrir estação afetada no mapa",children:[e.jsx(Yt,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}):ne&&!i?null:"—"]})})]},s.id||s.incident_key)})})]})})})]}):e.jsxs(e.Fragment,{children:[L&&e.jsxs(Fr,{children:[e.jsxs("span",{className:"aat-info",children:["Trilha imutável (HMAC-SHA-256) ·"," ",e.jsx("strong",{children:Is.toLocaleString("pt-BR")})," registro(s) no filtro atual",S>et?` (CSV limitado aos ${et.toLocaleString("pt-BR")} mais recentes)`:""]}),e.jsxs("div",{className:"aat-btns",children:[e.jsxs(st,{type:"button","data-audit-verify-chain-btn":"true",onClick:Na,disabled:ot,title:"Verificar integridade criptográfica HMAC-SHA-256 de toda a trilha de auditoria",children:[e.jsx(js,{size:14}),e.jsx("span",{children:ot?"Verificando...":"Verificar integridade"})]}),e.jsxs(st,{type:"button","data-audit-print-report-btn":"true",onClick:ya,disabled:Te.length===0,title:"Gerar Relatório Forense imprimível (PDF) com selo de integridade",children:[e.jsx(Es,{size:14}),e.jsx("span",{children:"Relatório (PDF)"})]}),e.jsxs(st,{type:"button","data-audit-export-csv-btn":"true",onClick:()=>It(!0),disabled:ts===0||it,title:S>et?`Exportar os ${et.toLocaleString("pt-BR")} registros mais recentes (limite do servidor) com selo SHA-256`:"Exportar CSV do servidor com selo SHA-256 (auditado)",children:[e.jsx(Xt,{size:14}),e.jsx("span",{children:it?"Exportando...":`Exportar CSV (${ts.toLocaleString("pt-BR")})`})]})]})]}),e.jsxs(Zs,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(bs,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar na trilha de auditoria",placeholder:"Buscar evento, operador, estação, IP (LAN/WAN) ou detalhes...",value:ke,onChange:s=>Qe(s.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar trilha por computador","data-audit-machine-select":"true",value:p,onChange:s=>{const n=s.target.value;N(n),n==="ALL"&&w(null)},style:{maxWidth:250},children:[e.jsxs("option",{value:"ALL",children:["Todos os computadores (",x.length,")"]}),p!=="ALL"&&!rs&&xe&&e.jsxs("option",{value:p,children:[E(xe.hostname),xe.ip_address?` · ${xe.ip_address}`:""]}),xa.map(s=>e.jsx("optgroup",{label:s.unitName,children:s.machines.map(n=>e.jsxs("option",{value:String(n.id),children:[E(n.hostname),n.ip_address?` · ${n.ip_address}`:"",n.sector_name?` (${E(n.sector_name)})`:""]},n.id))},s.unitName))]}),e.jsxs("select",{"aria-label":"Filtrar trilha por operador","data-audit-actor-select":"true",value:B,onChange:s=>Z(s.target.value),style:{maxWidth:230},children:[e.jsxs("option",{value:"ALL",children:["Todos os operadores (",G.length,")"]}),G.map(s=>e.jsxs("option",{value:s.key,children:[E(s.name),s.is_deleted?" (conta removida)":""]},s.key))]})]}),e.jsxs(Or,{children:[e.jsxs("span",{className:"date-grp",children:[e.jsx("label",{htmlFor:"audit-date-from",children:"De:"}),e.jsx("input",{id:"audit-date-from",type:"date","data-audit-date-from":"true",value:oe,onChange:s=>{_e(s.target.value),Je("CUSTOM")}})]}),e.jsxs("span",{className:"date-grp",children:[e.jsx("label",{htmlFor:"audit-date-to",children:"Até:"}),e.jsx("input",{id:"audit-date-to",type:"date","data-audit-date-to":"true",value:he,onChange:s=>{Oe(s.target.value),Je("CUSTOM")}})]}),e.jsx(Br,{role:"group","aria-label":"Atalhos de período da auditoria",children:[{key:"ALL",label:"Tudo"},{key:"TODAY",label:"Hoje"},{key:"7D",label:"7d"},{key:"30D",label:"30d"}].map(s=>e.jsx(Mr,{type:"button","data-audit-date-preset":s.key,$active:Dt===s.key,onClick:()=>ha(s.key),children:s.label},s.key))}),e.jsx(Rr,{role:"tablist","aria-label":"Filtrar categoria de auditoria",children:[{key:"ALL",label:"Todos"},{key:"REMOTE",label:"Acesso remoto"},{key:"TASKS",label:"Tarefas remotas"},{key:"SECURITY",label:"Segurança"},{key:"USERS",label:"Usuários"},{key:"INFRA",label:"Infraestrutura"}].map(s=>{const n=we?Number(we[s.key]||0):null;return e.jsxs(kr,{type:"button","data-audit-category":s.key,$active:re===s.key,onClick:()=>{s.key==="SECURITY"&&Rs(!1),a(s.key)},children:[e.jsx("span",{children:s.label}),n!==null&&e.jsxs(Gr,{children:[" (",n,")"]})]},s.key)})})]}),Ae&&e.jsxs(ea,{$valid:!!Ae.valid,"data-audit-chain-result":String(!!Ae.valid),children:[e.jsxs("span",{children:[Ae.valid?"✓ Cadeia íntegra: ":"✕ Alerta de integridade: ",Ae.broken_reason,Ae.legacy_unsealed_count>0?` · ${Ae.legacy_unsealed_count} registro(s) legado(s) pré-cadeia`:""]}),e.jsxs("span",{className:"cb-meta",children:[Ae.chain_head_hash&&e.jsxs("span",{children:["Selo final: ",String(Ae.chain_head_hash).slice(0,16),"…"]}),e.jsx(je,{type:"button",onClick:()=>Ze(null),title:"Ocultar aviso",children:e.jsx(ze,{size:11})})]})]}),Cs&&e.jsxs(ea,{$valid:!0,"data-audit-export-toast":"true",children:[e.jsxs("span",{children:["✓ ",Cs]}),e.jsx(je,{type:"button",onClick:()=>Lt(""),children:e.jsx(ze,{size:11})})]}),e.jsxs("div",{ref:ss,style:{display:"flex",flexDirection:"column",gap:10},children:[ks&&e.jsxs(Pr,{"data-audit-host-notice":"true",role:"status",children:[e.jsx("span",{children:ks}),e.jsx(je,{type:"button",onClick:()=>nt(""),"aria-label":"Fechar aviso",children:e.jsx(ze,{size:11})})]}),xe&&e.jsxs(Tr,{"data-audit-machine-banner":"true",children:[e.jsxs("div",{className:"amb-info",children:[e.jsx("span",{className:"amb-ico",children:e.jsx(js,{size:15})}),e.jsx("span",{children:"Filtrando auditoria da estação:"}),e.jsx("span",{className:"amb-host",children:E(xe.hostname)}),ga&&e.jsx(Ce,{$bg:"rgba(200,30,30,0.10)",$color:"#C81E1E",children:"Revogada"}),xe.ip_address&&e.jsxs(aa,{children:["LAN ",xe.ip_address]}),(xe.unit_name||xe.sector_name)&&e.jsxs("span",{className:"amb-meta",children:["· ",E(xe.unit_name||""),xe.sector_name?` · ${E(xe.sector_name)}`:""]})]}),e.jsxs("div",{className:"amb-actions",children:[rs&&U&&e.jsxs(je,{type:"button","data-audit-open-in-map":"true",onClick:()=>U(rs),title:"Voltar para esta estação no Mapa 3D",children:[e.jsx(Yt,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}),e.jsxs(je,{type:"button","data-audit-clear-machine":"true",onClick:()=>{N("ALL"),w(null),nt("")},title:"Remover filtro de estação e ver todos os computadores",children:[e.jsx(ze,{size:12}),e.jsx("span",{children:"Ver todos os PCs"})]})]})]})]}),gt&&e.jsx("div",{style:{padding:"10px 14px",borderRadius:8,background:"#FEF2F2",border:"1px solid #FECACA",color:"#991B1B",fontSize:"0.8rem",fontWeight:600},children:gt}),re==="ALL"&&X.length>0&&(ns>=10||ns*2>=X.length)&&e.jsxs(zr,{role:"status",children:[e.jsxs("span",{children:[e.jsx("strong",{children:ns})," de ",X.length," registros carregados são falhas de autenticação de agente."]}),e.jsxs("div",{className:"nib-actions",children:[e.jsx(je,{type:"button",onClick:()=>Rs(s=>!s),children:es?"Mostrar falhas de agente":"Ocultar nesta página"}),e.jsx(je,{type:"button",onClick:()=>a("TASKS"),children:"Ver Tarefas"}),e.jsx(je,{type:"button",onClick:()=>a("USERS"),children:"Ver Usuários"})]})]}),e.jsxs(ta,{children:[e.jsx(sa,{children:rt?e.jsx(gs,{children:"Carregando trilha de auditoria..."}):Te.length===0?e.jsx(gs,{children:"Nenhum evento de auditoria corresponde ao filtro."}):e.jsxs(xs,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Evento"}),e.jsx("th",{children:"Operador"}),e.jsx("th",{children:"Estação / IP (LAN)"}),e.jsx("th",{title:"IP público da internet (NAT) visto pelo servidor VPS na nuvem",children:"Origem (WAN)"}),e.jsx("th",{children:"Detalhes"})]})}),e.jsx("tbody",{children:Te.map(s=>{const n=Vt(s.action_type),i=na(s.action_type),m=ys(s.details_json),_=Gt(s,lt),T=Ss(s.ip_address),M=Yr(T),b=s.machine_hostname||(m==null?void 0:m.hostname)||"—";return e.jsxs("tr",{"data-audit-row-id":s.id,children:[e.jsx("td",{className:"mono",children:Ct(s.created_at)}),e.jsx("td",{children:e.jsx(Ce,{$bg:n.bg,$color:n.color,children:e.jsx("span",{children:i})})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:E(s.user_name||(m==null?void 0:m.operator_name)||"Sistema / Agente")}),s.user_email&&e.jsx("div",{className:"sub",children:s.user_email})]}),e.jsx("td",{children:(()=>{const W=os(s,b),F=b!=="—";return e.jsxs(e.Fragment,{children:[F?e.jsx(Dr,{type:"button",$muted:!W.isActive,"data-audit-open-host":s.machine_id||b,title:W.isActive?`Abrir ${b} no Mapa 3D`:W.isRevoked?`${b} está em Revogados — ver logs`:`${b} não está mais cadastrada — ver histórico`,onClick:()=>ba(s,b),children:e.jsx("span",{children:b})}):e.jsx("div",{className:"mono",style:{fontWeight:600},children:b}),(_||F)&&e.jsxs(Lr,{children:[_&&e.jsxs(aa,{"data-audit-lan-ip":_,title:"IP local (LAN) da estação monitorada",style:{marginTop:0},children:["LAN ",_]}),F&&e.jsx(Ir,{type:"button","data-audit-filter-host":s.machine_id||b,title:`Filtrar trilha somente por ${b}`,onClick:()=>fa(s,b),children:"Filtrar"})]})]})})()}),e.jsxs("td",{title:"IP público de saída da internet (NAT) visto pelo servidor VPS na nuvem",children:[e.jsx("div",{className:"mono","data-audit-wan-ip":T,children:T}),M&&e.jsx(Vr,{children:M})]}),e.jsxs("td",{style:{maxWidth:"360px",fontSize:"0.74rem",color:"#5B655F"},children:[e.jsx("div",{children:E(Kt(s.details_json,s.action_type,Ot))}),L&&(s.action_type==="REMOTE_SESSION_STARTED"||s.action_type==="REMOTE_SESSION_ENDED")&&s.has_recording&&s.recording_session_uuid&&e.jsx("div",{style:{marginTop:6},children:e.jsxs(je,{type:"button","data-audit-watch-recording":s.recording_session_uuid,onClick:()=>Ls(s.recording_session_uuid),title:s.recording_media_format==="MP4"?"Assistir vídeo MP4 H.264 criptografado AES-256-GCM":`Assistir gravação criptografada AES-256-GCM (${s.recording_frame_count||0} quadros)`,children:[e.jsx(Da,{size:11}),e.jsx("span",{children:s.recording_media_format==="MP4"?"Assistir vídeo (MP4)":`Assistir gravação (${s.recording_frame_count||0}q)`})]})}),L&&s.action_type==="REMOTE_SESSION_ENDED"&&s.recording_status==="EXPIRED_PURGED"&&e.jsx("div",{className:"sub",style:{fontSize:"0.66rem",color:"#64748B"},children:"Gravação expurgada (selo SHA-256 preservado)"})]})]},s.id)})})]})}),!rt&&(Te.length>0||S>0)&&e.jsxs(Hr,{"data-audit-footer":"true",children:[e.jsxs("div",{className:"footer-meta",children:[e.jsxs("span",{children:["Exibindo ",e.jsx("span",{className:"cat-count",children:Te.length})," de"," ",e.jsx("span",{className:"cat-count",children:Math.max(S,Te.length)})," ","registro(s)"]}),e.jsx("span",{children:"·"}),e.jsx("span",{children:"Histórico completo consultado no servidor"})]}),Q&&e.jsx(st,{type:"button","data-audit-load-more":"true",disabled:Tt,onClick:()=>Me({silent:!1,append:!0,offset:X.length}),children:e.jsx("span",{children:Tt?"Carregando...":`Carregar mais (+${Math.min(Ps,Math.max(1,S-X.length))})`})})]})]})]}),ua&&e.jsx(Ur,{onClick:()=>!it&&It(!1),children:e.jsxs(Wr,{onClick:s=>s.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsx("h3",{children:"Confirmar exportação forense (CSV)"}),e.jsxs("p",{children:["Você está prestes a exportar"," ",e.jsxs("strong",{children:[ts.toLocaleString("pt-BR")," registro(s)"]}),S>et?` (de ${S.toLocaleString("pt-BR")} no total — o servidor limita o CSV aos ${et.toLocaleString("pt-BR")} eventos mais recentes).`:" da trilha de auditoria filtrada."]}),e.jsxs("div",{className:"cm-note",children:[e.jsx("strong",{children:"Aviso LGPD & Auditoria:"})," o arquivo contém endereços IP (LAN/WAN), identificadores de estação e e-mails de operadores. Esta exportação será selada com SHA-256 e registrada automaticamente na própria trilha de auditoria."]}),e.jsxs("div",{className:"cm-foot",children:[e.jsx(st,{type:"button",disabled:it,onClick:()=>It(!1),children:"Cancelar"}),e.jsxs(st,{type:"button",style:{background:"#2D6A4F",borderColor:"#2D6A4F",color:"#FFFFFF"},disabled:it,onClick:async()=>{It(!1),await Sa()},children:[e.jsx(Xt,{size:14}),e.jsx("span",{children:"Confirmar e baixar CSV"})]})]})]})}),L&&Ds&&e.jsx(La,{token:t,sessionUuid:Ds,onClose:()=>{Ls(null),Me({silent:!0,append:!1,offset:0})}})]})}export{to as MonitoringAuditView};
