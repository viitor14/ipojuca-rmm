import{r as m,A as De,Z as ns,a6 as ba,_ as Ps,B as gt,j as e,ag as Ns,n as Qt,f as E,a3 as Yt,L as _a,I as ja,J as ys,H as xs,Q as Vt,h,ah as ra,a2 as gs,ai as Ea,K as Na,E as Kt,ad as fs,aj as bs,a7 as Ss,U as We,R as ya,a4 as Sa,a5 as va,ak as Aa}from"./index-D5b9MZny.js";import{c as Os,f as Bs}from"./energyInsights-DRFJSXaG.js";import{R as $a}from"./RemoteRecordingPlayerModal-B56FNxI7.js";const wa=h.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Ra=h.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,Ca=h.div`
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
`,Ta=h.div`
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
`,ls=h.div`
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
`,Ot=h.button`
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
`,Ms=h.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,pt=h.div`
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
`,Fs=h.div`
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
`,Da=h.div`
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
`,Bt=h.div`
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
`,ds=h.div`
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,ka=h.div`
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
`,cs=h.div`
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
`,zs=h.div`
  overflow-x: auto;
`,Us=h.table`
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
`,ut=h.span`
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
`,La=h.div`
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
`,Ia=h.div`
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
`,Ws=h.div`
  font-size: 0.69rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: ${({theme:t})=>t.colors.textSecondary};
  margin-top: 2px;
`,Pa=h.section`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 1180px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 639px) {
    grid-template-columns: 1fr;
  }
`,Ye=h.div`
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
`,Oa=h.section`
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 10px;

  @media (max-width: 1240px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  @media (max-width: 639px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Ba=h.button`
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
`,Ma=h.section`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`,Fa=h.section`
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  gap: 12px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,za=h.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 9px;

  @media (max-width: 639px) {
    grid-template-columns: 1fr;
  }
`,ms=h.div`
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
`,Ua=h.button`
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
`;function Hs({segments:t=[],size:o=86,stroke:x=11,centerLabel:r="0",centerSub:p=""}){const T=(o-x)/2,$=2*Math.PI*T,_=t.reduce((S,l)=>S+Math.max(0,Number(l.value||0)),0);let te=0;return e.jsxs("svg",{width:o,height:o,viewBox:`0 0 ${o} ${o}`,style:{flexShrink:0},"aria-hidden":"true",children:[e.jsx("circle",{cx:o/2,cy:o/2,r:T,fill:"none",stroke:"#E4E8E5",strokeWidth:x}),_>0&&t.map((S,l)=>{const y=Math.max(0,Number(S.value||0));if(y<=0)return null;const G=y/_*$,I=e.jsx("circle",{cx:o/2,cy:o/2,r:T,fill:"none",stroke:S.color,strokeWidth:x,strokeDasharray:`${G} ${$-G}`,strokeDashoffset:-te,transform:`rotate(-90 ${o/2} ${o/2})`,strokeLinecap:"butt"},l);return te+=G,I}),e.jsx("text",{x:"50%",y:p?"48%":"52%",textAnchor:"middle",dominantBaseline:"middle",fill:"#1E2420",fontSize:o>=90?18:16,fontWeight:"700",fontFamily:"'JetBrains Mono', monospace",children:r}),p&&e.jsx("text",{x:"50%",y:"65%",textAnchor:"middle",dominantBaseline:"middle",fill:"#64748B",fontSize:"9",fontWeight:"600",children:p})]})}function Wa(t){return t.asset_type==="MACHINE"?t.inferred_chassis==="LAPTOP"?"NOTEBOOKS":"DESKTOPS":t.device_type==="PRINTER"||t.inferred_chassis==="PRINTER"?"PRINTERS":"NETWORK"}function Ha(t="America/Recife"){var o,x;try{const r=new Intl.DateTimeFormat("en-US",{timeZone:t,hour:"2-digit",minute:"2-digit",hour12:!1}).formatToParts(new Date),p=Number(((o=r.find($=>$.type==="hour"))==null?void 0:o.value)??0),T=Number(((x=r.find($=>$.type==="minute"))==null?void 0:x.value)??0);return{hour:p===24?0:p,minute:T}}catch{const r=new Date;return{hour:r.getHours(),minute:r.getMinutes()}}}const Ga={DESKTOP:"Desktop",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",LAPTOP:"Notebook",SERVER:"Servidor",PRINTER:"Impressora",SWITCH:"Switch",ROUTER:"Roteador",ACCESS_POINT:"Wi-Fi AP",UPS:"Nobreak",OTHER:"Rede"},Va={SENSOR_BATTERY:"Sensor bateria",CALIBRATED:"Calibrado",HARDWARE_MODEL:"Modelo hardware",OFFLINE:"Desligado"},Ka={BALANCED:"Equilibrado",HIGH_PERFORMANCE:"Alto Desempenho",POWER_SAVER:"Economia",ULTIMATE:"Desempenho Máx.",UNKNOWN:"—"};function D(t,o=2){return Number(t||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:o,maximumFractionDigits:o})}function oe(t,o=1){return Number(t||0).toLocaleString("pt-BR",{minimumFractionDigits:o,maximumFractionDigits:o})}function Qe(t){const o=Number(t||0);return o>=1e3?`${oe(o/1e3,2)} kW`:`${oe(o,0)} W`}function Ya(t){let o=String(t??"").replace(/\r?\n/g," ").trim();return/^[=+\-@\t\r]/.test(o)&&(o=`'${o}`),`"${o.replace(/"/g,'""')}"`}function qa(t){return t.asset_type==="MACHINE"?e.jsx(ra,{size:14}):t.device_type==="PRINTER"?e.jsx(gs,{size:14}):t.device_type==="SWITCH"?e.jsx(Ea,{size:14}):t.device_type==="ROUTER"||t.device_type==="ACCESS_POINT"?e.jsx(Na,{size:14}):t.device_type==="UPS"?e.jsx(Qt,{size:14}):e.jsx(Ns,{size:14})}function Xa({token:t,units:o=[],currentUser:x,energySyncNonce:r=0,onOpenMachineInMap:p,onOpenEnergySettings:T,onOpenPowerSchedules:$}){var Pe,ft,re,st,X,Oe,Be;const[_,te]=m.useState("REAL"),[S,l]=m.useState(30),[y,G]=m.useState("ALL"),[I,W]=m.useState("ALL"),[Se,P]=m.useState("UNIT"),[je,L]=m.useState("ALL"),[ge,Y]=m.useState(""),[ne,xe]=m.useState("COST"),[A,b]=m.useState(null),[se,J]=m.useState(null),[me,Ee]=m.useState(!0),[Ne,fe]=m.useState(""),be=(x==null?void 0:x.role)==="ADMIN_N2",q=(x==null?void 0:x.role)==="DEMO",ae=m.useCallback(async()=>{if(t){fe("");try{const s=I!=="ALL"?Number(I):null,u=[De.getEnergyOverview(t,{days:S,unitId:s,assetScope:je})];S!==30&&u.push(De.getEnergyOverview(t,{days:30,unitId:s,assetScope:je}));const[v,N]=await Promise.all(u);b(v),J(S===30?v:N||null)}catch(s){fe(s.message||"Falha ao carregar telemetria de energia.")}finally{Ee(!1)}}},[t,S,I,je]);m.useEffect(()=>{ae()},[ae,r]);const ee=m.useMemo(()=>{const s=new Map;for(const u of o){const v=ns(u);s.has(v)||s.set(v,ba(v))}return[...s.entries()].sort((u,v)=>u[0]===Ps?1:v[0]===Ps?-1:u[1].localeCompare(v[1],"pt-BR",{sensitivity:"base"})).map(([u,v])=>({key:u,label:v}))},[o]),pe=m.useMemo(()=>{const s=y==="ALL"?o:o.filter(u=>ns(u)===y);return gt(s,u=>u.name)},[o,y]),g=m.useMemo(()=>Os(S===30?A:se,A,{neighborhoodFilter:y,unitFilter:I}),[S,A,se,y,I]),Ze=m.useMemo(()=>Os(se||A,se||A,{neighborhoodFilter:y,unitFilter:I}),[se,A,y,I]),le=(A==null?void 0:A.real_consumption)||{},ce=(A==null?void 0:A.installed_capacity)||{},z=(A==null?void 0:A.settings)||{},He=(A==null?void 0:A.by_unit)||[],ve=m.useMemo(()=>y==="ALL"?He:He.filter(s=>ns({neighborhood:s.neighborhood})===y),[He,y]),d=m.useMemo(()=>new Set(ve.map(s=>Number(s.unit_id))),[ve]),w=(g==null?void 0:g.byLocality)||[],ie=(A==null?void 0:A.time_series)||[],K=m.useMemo(()=>{const s=Number(z.work_start_hour??7),u=Number(z.work_end_hour??17),v=z.timezone||"America/Recife",{hour:N,minute:C}=Ha(v),O=N+C/60,R=O>=s&&O<u,B=R?Math.max(.5,u-O):0,Q=Number((g==null?void 0:g.liveCostPerHourBrl)||0);return{startH:s,endH:u,hour:N,minute:C,isInShift:R,remainingHours:B,remainingLabel:`${Math.floor(B)}h${Math.round(B%1*60).toString().padStart(2,"0")}`,forecastUntilEndBrl:R?Q*B:Q*8}},[z.work_start_hour,z.work_end_hour,z.timezone,g==null?void 0:g.liveCostPerHourBrl]),Ge=m.useMemo(()=>{const s={DESKTOPS:{key:"DESKTOPS",label:"Desktops",color:"#92400E",liveWatts:0,liveBrlPerHour:0,periodCostBrl:0,onlineCount:0},NOTEBOOKS:{key:"NOTEBOOKS",label:"Notebooks",color:"#2D6A4F",liveWatts:0,liveBrlPerHour:0,periodCostBrl:0,onlineCount:0},PRINTERS:{key:"PRINTERS",label:"Impressoras",color:"#0F766E",liveWatts:0,liveBrlPerHour:0,periodCostBrl:0,onlineCount:0},NETWORK:{key:"NETWORK",label:"Rede",color:"#334155",liveWatts:0,liveBrlPerHour:0,periodCostBrl:0,onlineCount:0}},u=Number(z.effective_tariff_brl||1.125),v=((A==null?void 0:A.top_consumers)||[]).filter(Q=>y==="ALL"||d.has(Number(Q.unit_id)));let N=0,C=0;for(const Q of v){const Ae=Wa(Q),_e=s[Ae],Me=Q.is_online?Number(Q.live_watts||0):0,qe=Number(Q.period_cost_brl||0);_e.liveWatts+=Me,_e.liveBrlPerHour+=Me/1e3*u,_e.periodCostBrl+=qe,Q.is_online&&(_e.onlineCount+=1),N+=Me,C+=qe}const O=Object.values(s),R=Math.max(0,Number((g==null?void 0:g.liveCostPerHourBrl)||0)-N/1e3*u),B=Math.max(0,Number((g==null?void 0:g.periodCostBrl)||0)-C);return{items:O,liveTotalBrlPerHour:O.reduce((Q,Ae)=>Q+Ae.liveBrlPerHour,0),periodTotalBrl:O.reduce((Q,Ae)=>Q+Ae.periodCostBrl,0),liveGapBrl:R,periodGapBrl:B,sampleCount:v.length}},[A==null?void 0:A.top_consumers,y,d,z.effective_tariff_brl,g==null?void 0:g.liveCostPerHourBrl,g==null?void 0:g.periodCostBrl]),we=m.useMemo(()=>{const s=new Set(ve.filter(B=>B.is_24h).map(B=>Number(B.unit_id))),v=((A==null?void 0:A.top_consumers)||[]).filter(B=>y==="ALL"||d.has(Number(B.unit_id))).filter(B=>Number(B.after_hours_cost_brl||0)>0),N=v.filter(B=>s.has(Number(B.unit_id))).length,C=Number((g==null?void 0:g.afterHoursCostBrl)||0),O=Math.max(1,Number(S||30)),R=C/O*30*.7;return{count:v.length,in24hUnits:N,totalCostBrl:C,units24hCount:s.size,savingsDay:R/30,savingsMonth:R,savingsYear:R*12}},[ve,A==null?void 0:A.top_consumers,y,d,g==null?void 0:g.afterHoursCostBrl,S]),Tt=m.useMemo(()=>{var R,B,Q,Ae,_e,Me,qe,$e,at,Ve,bt,_t,rt;const s=Ze,u=Number((s==null?void 0:s.periodCostBrl)||0),v=Number((s==null?void 0:s.workCostBrl)||0),N=Number((s==null?void 0:s.afterHoursCostBrl)||0),C=S===1&&g?{total:g.periodCostBrl,work:g.workCostBrl,after:g.afterHoursCostBrl,hasData:g.periodCostBrl>0||g.periodKwh>0,tag:"ativo"}:{total:((R=s==null?void 0:s.today)==null?void 0:R.totalBrl)||0,work:((B=s==null?void 0:s.today)==null?void 0:B.workBrl)||0,after:((Q=s==null?void 0:s.today)==null?void 0:Q.afterHoursBrl)||0,hasData:!!((Ae=s==null?void 0:s.today)!=null&&Ae.hasData),tag:"hoje"},O=S===7&&g?{total:g.periodCostBrl,work:g.workCostBrl,after:g.afterHoursCostBrl,hasData:g.periodCostBrl>0||g.periodKwh>0,tag:"ativo"}:{total:((_e=s==null?void 0:s.thisWeek7d)==null?void 0:_e.totalBrl)||0,work:((Me=s==null?void 0:s.thisWeek7d)==null?void 0:Me.workBrl)||0,after:((qe=s==null?void 0:s.thisWeek7d)==null?void 0:qe.afterHoursBrl)||0,hasData:!!(($e=s==null?void 0:s.thisWeek7d)!=null&&$e.hasData),tag:"7 dias"};return[{key:"yesterday",label:"Ontem",tag:(at=s==null?void 0:s.yesterday)!=null&&at.hasData?"real":"sem reg.",total:((Ve=s==null?void 0:s.yesterday)==null?void 0:Ve.totalBrl)||0,work:((bt=s==null?void 0:s.yesterday)==null?void 0:bt.workBrl)||0,after:((_t=s==null?void 0:s.yesterday)==null?void 0:_t.afterHoursBrl)||0,hasData:!!((rt=s==null?void 0:s.yesterday)!=null&&rt.hasData),active:!1,onClick:null},{key:"24h",label:"24 horas",tag:C.tag,total:C.total,work:C.work,after:C.after,hasData:C.hasData,active:S===1,onClick:()=>l(1)},{key:"7d",label:"7 dias",tag:O.tag,total:O.total,work:O.work,after:O.after,hasData:O.hasData,active:S===7,onClick:()=>l(7)},{key:"30d",label:"30 dias",tag:S===30?"ativo":"real",total:u,work:v,after:N,hasData:u>0||Number((s==null?void 0:s.periodKwh)||0)>0,active:S===30,onClick:()=>l(30)},{key:"6m",label:"6 meses",tag:"projeção",total:u*6,work:v*6,after:N*6,hasData:u>0,active:!1,onClick:null},{key:"1y",label:"1 ano",tag:"projeção",total:u*12,work:v*12,after:N*12,hasData:u>0,active:!1,onClick:null}]},[Ze,g,S]),Dt=m.useMemo(()=>{var v,N;if(I!=="ALL"){const C=ve.find(O=>Number(O.unit_id)===Number(I));if(C!=null&&C.is_24h)return"regime 24h";if(((v=C==null?void 0:C.schedule)==null?void 0:v.work_start_hour)!==void 0&&((N=C==null?void 0:C.schedule)==null?void 0:N.work_end_hour)!==void 0)return`${C.schedule.work_start_hour}h–${C.schedule.work_end_hour}h`}const s=z.work_start_hour??7,u=z.work_end_hour??17;return`${s}h–${u}h padrão`},[I,ve,z.work_start_hour,z.work_end_hour]),Le=m.useMemo(()=>{const s=[...ve];return _==="INSTALLED"?s.sort((u,v)=>v.installed_month_brl-u.installed_month_brl||v.installed_watts-u.installed_watts):s.sort((u,v)=>v.period_cost_brl-u.period_cost_brl||v.live_watts-u.live_watts)},[ve,_]),lt=m.useMemo(()=>{const s=[...(A==null?void 0:A.top_consumers)||[]].filter(N=>y==="ALL"||d.has(Number(N.unit_id))),u=ge.trim().toLowerCase(),v=u?s.filter(N=>[N.name,N.subtitle,N.unit_name,N.sector_name,N.cpu_model,N.inferred_chassis].map(C=>String(C||"").toLowerCase()).join(" ").includes(u)):s;return _==="INSTALLED"?v.sort((N,C)=>ne==="WATTS"?C.installed_watts-N.installed_watts:C.installed_month_brl-N.installed_month_brl||C.installed_watts-N.installed_watts):v.sort((N,C)=>ne==="WATTS"?C.live_watts-N.live_watts||C.period_cost_brl-N.period_cost_brl:C.period_cost_brl-N.period_cost_brl||C.live_watts-N.live_watts)},[A,ge,ne,_,y,d]),et=()=>{if(!A)return;const s=_==="INSTALLED"?["Unidade","Bairro","Regime","PCs","Ativos Rede","Potencia Instalada (W)","kWh/Hora","R$/Hora","kWh/Dia","R$/Dia","kWh/Mes","R$/Mes"]:["Unidade","Bairro","Regime","Online/Total PCs","Potencia Agora (W)",`Consumo ${S}d (kWh)`,`Custo ${S}d (R$)`,"Fora Expediente (kWh)","Fora Expediente (R$)"],u=Le.map(R=>{var B,Q,Ae,_e;return _==="INSTALLED"?[E(R.unit_name),E(R.neighborhood),R.is_24h?"24h":`${(B=R.schedule)==null?void 0:B.work_start_hour}h-${(Q=R.schedule)==null?void 0:Q.work_end_hour}h`,R.total_machines,R.total_network_devices,R.installed_watts,R.installed_hour_kwh,R.installed_hour_brl,R.installed_day_kwh,R.installed_day_brl,R.installed_month_kwh,R.installed_month_brl]:[E(R.unit_name),E(R.neighborhood),R.is_24h?"24h":`${(Ae=R.schedule)==null?void 0:Ae.work_start_hour}h-${(_e=R.schedule)==null?void 0:_e.work_end_hour}h`,`${R.online_machines}/${R.total_machines}`,R.live_watts,R.period_kwh,R.period_cost_brl,R.after_hours_kwh,R.after_hours_cost_brl]}),v="\uFEFF"+[s,...u].map(R=>R.map(Ya).join(";")).join(`\r
`),N=new Blob([v],{type:"text/csv;charset=utf-8;"}),C=URL.createObjectURL(N),O=document.createElement("a");O.href=C,O.download=`pulso-energia-${_.toLowerCase()}-${S}d.csv`,O.click(),URL.revokeObjectURL(C)},Ie=Math.max(.01,...ie.map(s=>Number(s.total_kwh||0))),tt=Math.max(.01,...Le.map(s=>_==="INSTALLED"?Number(s.installed_month_brl||0):Number(s.period_cost_brl||0)||Number(s.live_watts||0)));return e.jsxs(wa,{"data-energy-view":"true",children:[e.jsxs(Ra,{children:[e.jsxs(Ca,{role:"tablist","aria-label":"Modo de cálculo de energia",children:[e.jsxs("button",{type:"button","data-energy-mode":"REAL",className:_==="REAL"?"active":"",onClick:()=>te("REAL"),title:"Soma kWh real apenas enquanto cada equipamento permanece ligado (ONLINE)",children:[e.jsx(Ns,{size:14})," Consumo real (ligados)"]}),e.jsxs("button",{type:"button","data-energy-mode":"INSTALLED",className:_==="INSTALLED"?"active":"",onClick:()=>te("INSTALLED"),title:"Estima orçamento de energia considerando toda a frota cadastrada (mesmo desligados)",children:[e.jsx(Qt,{size:14})," Projeção por frota (hora / dia / mês)"]})]}),e.jsxs(Ta,{children:[_==="REAL"&&e.jsx(ls,{children:[{d:1,label:"24h"},{d:7,label:"7 dias"},{d:30,label:"30 dias"}].map(s=>e.jsx("button",{type:"button",className:S===s.d?"active":"",onClick:()=>l(s.d),children:s.label},s.d))}),e.jsxs("select",{"aria-label":"Filtrar consumo por localidade",value:y,onChange:s=>{G(s.target.value),W("ALL")},children:[e.jsxs("option",{value:"ALL",children:["Todas as localidades (",ee.length,")"]}),ee.map(s=>e.jsx("option",{value:s.key,children:s.label},s.key))]}),e.jsxs("select",{"aria-label":"Filtrar consumo por unidade",value:I,onChange:s=>W(s.target.value),children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",pe.length,")"]}),pe.map(s=>e.jsx("option",{value:String(s.id),children:E(s.name)},s.id))]}),e.jsxs("select",{"aria-label":"Filtrar tipo de equipamento","data-energy-scope-select":"true",value:je,onChange:s=>L(s.target.value),children:[e.jsx("option",{value:"ALL",children:"PCs + Ativos de Rede"}),e.jsx("option",{value:"MACHINES",children:"Somente PCs (com agente)"}),e.jsx("option",{value:"NETWORK",children:"Somente Impressoras e Rede"})]}),!q&&e.jsxs(Ot,{type:"button",onClick:et,disabled:!A,children:[e.jsx(Yt,{size:13})," CSV"]}),be&&T&&e.jsxs(Ot,{type:"button",onClick:T,"data-energy-open-settings":"true",children:[e.jsx(_a,{size:13})," Tarifa (",D(z.effective_tariff_brl||1.125,3),"/kWh)"]}),be&&$&&e.jsxs(Ot,{type:"button",onClick:$,"data-energy-open-shutdown":"true",children:[e.jsx(ja,{size:13})," Desligamento auto"]}),e.jsx(Ot,{type:"button",onClick:ae,title:"Atualizar dados de energia",children:e.jsx(ys,{size:13})})]})]}),Ne&&e.jsx(Fs,{$tone:"warn",children:e.jsx("span",{children:Ne})}),me&&!A?e.jsx(St,{children:e.jsx(ds,{children:e.jsx("span",{style:{fontSize:"0.82rem",color:"#64748B"},children:"Calculando telemetria energética das unidades..."})})}):e.jsxs(e.Fragment,{children:[_==="REAL"&&g?e.jsxs(e.Fragment,{children:[e.jsxs(Ia,{children:[e.jsxs("span",{children:["Expediente padrão considerado: ",e.jsxs("strong",{children:[String(K.startH).padStart(2,"0"),"h00 às ",String(K.endH).padStart(2,"0"),"h00"]})," ","(",z.timezone||"America/Recife","). Fora do expediente: das"," ",e.jsxs("strong",{children:[String(K.endH).padStart(2,"0"),"h01 às ",String(Math.max(0,K.startH-1)).padStart(2,"0"),"h59"]}),". Valores medidos em tempo real pelo servidor; 6 meses e 1 ano são projeções lineares da base de 30 dias."]}),g.lastWeek7d.hasData&&g.weekDeltaPct!==null&&e.jsxs(ut,{$bg:g.weekDeltaPct<=0?"rgba(45,106,79,0.12)":"rgba(180,83,9,0.12)",$fg:g.weekDeltaPct<=0?"#166534":"#92400E",children:["7d vs semana anterior: ",g.weekDeltaPct>0?`+${g.weekDeltaPct}%`:`${g.weekDeltaPct}%`]})]}),e.jsx(Ws,{children:K.isInShift?`Agora, em expediente (${String(K.startH).padStart(2,"0")}h às ${String(K.endH).padStart(2,"0")}h)`:`Agora, fora do expediente (${String(K.hour).padStart(2,"0")}h${String(K.minute).padStart(2,"0")})`}),e.jsxs(Pa,{"data-energy-quick-summary":"true","data-energy-kpis":"REAL",children:[e.jsxs(Ye,{children:[e.jsxs("div",{children:[e.jsx("h4",{className:"ec-title",children:"Máquinas ligadas e desligadas"}),e.jsxs("div",{className:"ec-sub",children:[g.totalAssets," equipamentos monitorados"]})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14},children:[e.jsx(Hs,{size:88,stroke:11,centerLabel:String(g.onlineAssets),segments:[{value:g.onlineAssets,color:"#2D6A4F"},{value:g.offlineAssets,color:"#CBD5D1"}]}),e.jsxs("div",{className:"ec-legend",children:[e.jsxs("div",{className:"ec-leg-row",children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:"#2D6A4F"}}),"Online"]}),e.jsx("span",{className:"val",children:g.onlineAssets})]}),e.jsxs("div",{className:"ec-leg-row",children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:"#CBD5D1"}}),"Offline"]}),e.jsx("span",{className:"val",children:g.offlineAssets})]}),e.jsxs("div",{className:"ec-leg-row",style:{fontSize:"0.68rem",paddingTop:4,borderTop:"1px solid rgba(30,36,32,0.07)"},children:[e.jsx("span",{className:"lbl",children:"Computadores online"}),e.jsx("span",{className:"val",children:g.onlineMachines})]}),e.jsxs("div",{className:"ec-leg-row",style:{fontSize:"0.68rem"},children:[e.jsx("span",{className:"lbl",children:"Impressoras e rede"}),e.jsx("span",{className:"val",children:g.onlineNet})]})]})]})]}),e.jsxs(Ye,{children:[e.jsxs("div",{children:[e.jsx("h4",{className:"ec-title",children:"Gastando agora"}),e.jsx("div",{className:"ec-sub",children:"Só o que está online"})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"ec-big",children:[D(g.liveCostPerHourBrl),e.jsx("span",{className:"unit",children:"/h"})]}),e.jsxs("div",{className:"ec-sub",style:{marginTop:4},children:[Bs(g.liveWatts)," de potência ativa"]})]}),e.jsxs("div",{className:"ec-callout",children:[e.jsx("span",{children:K.isInShift?`Previsão até as ${String(K.endH).padStart(2,"0")}h00 (${K.remainingLabel} restantes)`:"Projeção para 8h no ritmo atual"}),e.jsx("strong",{className:"val",children:D(K.forecastUntilEndBrl)}),e.jsx("span",{className:"muted",children:"Conta simples: ritmo atual × horas restantes"})]})]}),e.jsxs(Ye,{children:[e.jsxs("div",{children:[e.jsx("h4",{className:"ec-title",children:"Economia das desligadas"}),e.jsx("div",{className:"ec-sub",children:"O que deixa de gastar agora"})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"ec-big green",children:[D(g.offlineSavedPerHourBrl),e.jsx("span",{className:"unit",children:"/h"})]}),e.jsxs("div",{className:"ec-sub",style:{marginTop:4},children:[g.offlineAssets," equipamentos sem consumo"]})]}),e.jsxs("div",{style:{marginTop:"auto",display:"flex",flexDirection:"column",gap:2},children:[e.jsxs("div",{className:"ec-row",children:[e.jsx("span",{children:"Hoje, de 00h até agora"}),e.jsx("span",{className:"rv",children:g.today.hasData?D(g.today.totalBrl):"Sem registro"})]}),e.jsxs("div",{className:"ec-row",children:[e.jsxs("span",{children:["Gasto delas em ",S===1?"24h":`${S}d`]}),e.jsx("span",{className:"rv",children:D(g.offlineHistoricalCostBrl)})]})]})]}),e.jsxs(Ye,{children:[e.jsxs("div",{children:[e.jsx("h4",{className:"ec-title",children:"Quem gasta agora"}),e.jsx("div",{className:"ec-sub",children:"Por categoria (online)"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14,marginTop:"auto",marginBottom:"auto"},children:[e.jsxs("div",{style:{fontFamily:"monospace",fontVariantNumeric:"tabular-nums",fontSize:"1.08rem",fontWeight:700,color:"#1E2420",whiteSpace:"nowrap"},children:[D(g.liveCostPerHourBrl),e.jsx("div",{style:{fontSize:"0.67rem",color:"#7B857F",fontWeight:500},children:"/hora"})]}),e.jsxs("div",{className:"ec-legend",children:[Ge.items.map(s=>e.jsxs("div",{className:"ec-leg-row",children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:s.color}}),s.label]}),e.jsx("span",{className:"val",children:D(s.liveBrlPerHour)})]},s.key)),Ge.liveGapBrl>.05&&e.jsxs("div",{className:"ec-leg-row",style:{fontSize:"0.66rem"},children:[e.jsx("span",{className:"lbl",children:"Demais online"}),e.jsx("span",{className:"val",children:D(Ge.liveGapBrl)})]})]})]})]})]}),e.jsx(Ws,{children:"Consumo por período, todo o parque"}),e.jsx(Oa,{children:Tt.map(s=>{const u=s.total>0?s.total:0,v=u>0?s.work/u*100:0,N=u>0?s.after/u*100:0;return e.jsxs(Ba,{type:"button",$active:s.active,$interactive:!!s.onClick,onClick:()=>s.onClick&&s.onClick(),title:s.onClick?`Clique para analisar o período de ${s.label}`:void 0,children:[e.jsxs("div",{className:"pt-label",children:[e.jsx("span",{children:s.label}),e.jsx("span",{className:"pt-tag",children:s.tag})]}),e.jsx("div",{className:"pt-val",children:s.hasData?D(s.total):"Sem reg."}),e.jsxs("div",{className:"pt-bar","aria-hidden":"true",children:[e.jsx("div",{className:"work",style:{width:`${v}%`}}),e.jsx("div",{className:"after",style:{width:`${N}%`}})]}),e.jsxs("div",{className:"pt-line",children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:"#2D6A4F"}}),"Dentro"]}),e.jsx("span",{className:"num",children:s.hasData?D(s.work):"—"})]}),e.jsxs("div",{className:"pt-line",children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:"#92400E"}}),"Fora"]}),e.jsx("span",{className:"num",children:s.hasData?D(s.after):"—"})]})]},s.key)})}),e.jsxs(Ma,{children:[e.jsxs(Ye,{children:[e.jsxs("div",{children:[e.jsx("h4",{className:"ec-title",children:"Dentro × fora do expediente"}),e.jsx("div",{className:"ec-sub",children:S===1?"Últimas 24 horas":`Últimos ${S} dias`})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14},children:[e.jsx(Hs,{size:88,stroke:12,centerLabel:`${Math.round(g.afterHoursPct)}%`,segments:[{value:g.afterHoursKwh,color:"#92400E"},{value:g.workKwh,color:"#2D6A4F"}]}),e.jsxs("div",{className:"ec-legend",children:[e.jsxs("div",{className:"ec-leg-row",children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:"#2D6A4F"}}),"Dentro (",Dt,")"]}),e.jsx("span",{className:"val",children:D(g.workCostBrl)})]}),e.jsxs("div",{className:"ec-leg-row",children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:"#92400E"}}),"Fora do expediente"]}),e.jsx("span",{className:"val",children:D(g.afterHoursCostBrl)})]}),e.jsxs("div",{style:{fontSize:"0.68rem",color:"#7B857F",marginTop:4,lineHeight:1.35},children:[oe(g.periodKwh,2)," kWh totais · ",oe(g.afterHoursKwh,2)," kWh fora do horário."]})]})]})]}),e.jsxs(Ye,{children:[e.jsxs("div",{children:[e.jsx("h4",{className:"ec-title",children:"Por categoria"}),e.jsxs("div",{className:"ec-sub",children:["Acumulado em ",S===1?"24 horas":`${S} dias`]})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14,marginTop:"auto",marginBottom:"auto"},children:[e.jsx("div",{style:{fontFamily:"monospace",fontVariantNumeric:"tabular-nums",fontSize:"1.08rem",fontWeight:700,color:"#1E2420",whiteSpace:"nowrap"},children:D(g.periodCostBrl)}),e.jsxs("div",{className:"ec-legend",children:[Ge.items.map(s=>e.jsxs("div",{className:"ec-leg-row",children:[e.jsxs("span",{className:"lbl",children:[e.jsx("span",{className:"dot",style:{background:s.color}}),s.label]}),e.jsx("span",{className:"val",children:D(s.periodCostBrl)})]},s.key)),Ge.periodGapBrl>.25&&e.jsxs("div",{className:"ec-leg-row",style:{fontSize:"0.66rem"},children:[e.jsx("span",{className:"lbl",children:"Demais equipamentos"}),e.jsx("span",{className:"val",children:D(Ge.periodGapBrl)})]})]})]})]}),e.jsxs(Ye,{children:[e.jsxs("div",{children:[e.jsx("h4",{className:"ec-title",children:"Fora do expediente"}),e.jsx("div",{className:"ec-sub",children:"Equipamentos com gasto fora do horário"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"baseline",gap:14,flexWrap:"wrap"},children:[e.jsxs("div",{children:[e.jsx("span",{className:"ec-big amber",children:we.count})," ",e.jsx("span",{style:{fontSize:"0.73rem",color:"#64748B"},children:"ativos"})]}),e.jsxs("div",{children:[e.jsx("span",{className:"ec-big",children:D(we.totalCostBrl)})," ",e.jsx("span",{style:{fontSize:"0.73rem",color:"#64748B"},children:"gasto"})]})]}),e.jsx("div",{style:{fontSize:"0.72rem",color:"#5B655F",lineHeight:1.4,marginTop:"auto"},children:we.in24hUnits>0?`Desses, ${we.in24hUnits} ficam em unidades 24h e podem ser considerados normais.`:"Estações ligadas fora do expediente são candidatas a desligamento automático."}),be&&$&&e.jsx(Ua,{type:"button",onClick:$,children:"Configurar desligamento automático ›"})]})]})]}):_==="REAL"?e.jsx(Ms,{"data-energy-kpis":"REAL",children:e.jsxs(pt,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Total no período (",S===1?"24h":`${S}d`,")"]}),e.jsx("span",{className:"k-val",children:D(le.period_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[oe(le.period_kwh,2)," kWh"]})]})}):e.jsxs(e.Fragment,{children:[e.jsxs(Ms,{"data-energy-kpis":"INSTALLED",children:[e.jsxs(pt,{$dot:"#1E2420",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Potência da frota"]}),e.jsx("span",{className:"k-val",children:Qe(ce.total_installed_watts)}),e.jsxs("span",{className:"k-sub",children:[ce.total_assets||0," equipamento(s) (",ce.machines_count||0," PCs · ",ce.network_devices_count||0," rede)"]})]}),e.jsxs(pt,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por hora"]}),e.jsx("span",{className:"k-val",children:D((Pe=ce.per_hour)==null?void 0:Pe.cost_brl,3)}),e.jsxs("span",{className:"k-sub",children:[oe((ft=ce.per_hour)==null?void 0:ft.kwh,3)," kWh/hora (todos em operação)"]})]}),e.jsxs(pt,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por dia"]}),e.jsx("span",{className:"k-val",children:D((re=ce.per_day)==null?void 0:re.cost_brl)}),e.jsxs("span",{className:"k-sub",children:[oe((st=ce.per_day)==null?void 0:st.kwh,2)," kWh/dia (conforme expediente de cada unidade)"]})]}),e.jsxs(pt,{$dot:"#0F766E",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Custo por mês"]}),e.jsx("span",{className:"k-val",children:D((X=ce.per_month)==null?void 0:X.cost_brl)}),e.jsxs("span",{className:"k-sub",children:[oe((Oe=ce.per_month)==null?void 0:Oe.kwh,1)," kWh/mês · ",z.utility_provider||"Neoenergia PE"]})]}),e.jsxs(pt,{$dot:"#475569",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Pegada mensal estimada"]}),e.jsxs("span",{className:"k-val",children:[oe((Be=ce.per_month)==null?void 0:Be.co2_kg,1)," kg"]}),e.jsx("span",{className:"k-sub",children:"CO₂ eq./mês (matriz elétrica Brasil · SIN)"})]})]}),e.jsx(Fs,{$tone:"ok",children:e.jsxs("span",{children:[e.jsx("strong",{children:"Modo Projeção por Frota Cadastrada:"})," calcula o consumo por ",e.jsx("strong",{children:"hora, dia e mês"})," considerando todos os equipamentos cadastrados em cada unidade — ",e.jsx("strong",{children:"mesmo que estejam desligados agora"})," (PCs/impressoras pelo expediente da unidade; switches, roteadores e APs em regime 24h)."]})})]}),e.jsxs(Da,{children:[e.jsxs(St,{children:[e.jsx(Bt,{children:e.jsxs("div",{children:[e.jsx("h3",{children:_==="REAL"?`Curva de consumo real (${S===1?"últimas 24h":`últimos ${S} dias`})`:"Custo mensal projetado por unidade (R$/mês)"}),e.jsx("span",{className:"sub",children:_==="REAL"?"Separação automática entre expediente e consumo fora do horário":"Baseado na quantidade e perfil de hardware cadastrado em cada unidade"})]})}),e.jsx(ds,{children:_==="REAL"?ie.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B",padding:"18px 0"},children:"Aguardando as primeiras amostras horárias das máquinas online. O acumulador registra o consumo a cada 60 segundos automaticamente."}):e.jsxs(ka,{children:[e.jsx("div",{className:"bars",children:ie.slice(-24).map(s=>{const u=Math.max(4,Math.round(s.total_kwh/Ie*100)),v=s.total_kwh>0?s.after_hours_kwh/s.total_kwh*u:0,N=Math.max(0,u-v);return e.jsxs("div",{className:"col",title:`${s.label}: ${oe(s.total_kwh,3)} kWh (${D(s.cost_brl)}) · Expediente: ${oe(s.work_kwh,3)} kWh · Fora: ${oe(s.after_hours_kwh,3)} kWh`,children:[v>.5&&e.jsx("div",{className:"seg-after",style:{height:`${v}%`}}),N>.5&&e.jsx("div",{className:"seg-work",style:{height:`${N}%`}})]},s.key)})}),e.jsx("div",{className:"labels",children:ie.slice(-24).map((s,u,v)=>e.jsx("span",{className:"lbl",children:v.length<=12||u%2===0?s.label:""},s.key))}),e.jsxs("div",{className:"legend",children:[e.jsxs("span",{children:[e.jsx("span",{className:"dot",style:{background:"#2D6A4F"}}),"Horário de expediente"]}),e.jsxs("span",{children:[e.jsx("span",{className:"dot",style:{background:"#D97706"}}),"Fora do expediente"]})]})]}):Le.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma unidade cadastrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:Le.slice(0,8).map(s=>{const u=Math.max(4,Math.round(s.installed_month_brl/tt*100));return e.jsxs(cs,{children:[e.jsxs("div",{className:"top",children:[e.jsxs("span",{className:"u-name",children:[E(s.unit_name),s.is_24h?" (24h)":""]}),e.jsxs("span",{className:"u-val",children:[D(s.installed_month_brl),"/mês"]})]}),e.jsx("div",{className:"track",children:e.jsx("div",{className:"fill-work",style:{width:`${u}%`}})}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[s.total_machines," PC(s) · ",s.total_network_devices," rede · ",Qe(s.installed_watts)]}),e.jsxs("span",{children:[D(s.installed_hour_brl,3),"/h · ",D(s.installed_day_brl),"/dia"]})]})]},s.unit_id)})})})]}),e.jsxs(St,{children:[e.jsxs(Bt,{children:[e.jsxs("div",{children:[e.jsx("h3",{children:Se==="LOCALITY"?"Consumo por localidade (bairro)":_==="REAL"?"Unidades que mais consomem (real)":"Distribuição por unidade (hora / dia / mês)"}),e.jsxs("span",{className:"sub",children:["Clique em um item para filtrar · Tarifa: ",D(z.effective_tariff_brl||1.125,3),"/kWh"]})]}),e.jsxs(ls,{children:[e.jsx("button",{type:"button",className:Se==="UNIT"?"active":"",onClick:()=>P("UNIT"),children:"Unidades"}),e.jsx("button",{type:"button",className:Se==="LOCALITY"?"active":"",onClick:()=>P("LOCALITY"),children:"Localidades"})]})]}),e.jsx(ds,{children:Se==="LOCALITY"?w.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma localidade encontrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:(()=>{const s=Math.max(.01,...w.map(u=>_==="INSTALLED"?u.installedMonthBrl:u.periodCostBrl||u.liveWatts));return w.slice(0,8).map(u=>{const v=_==="INSTALLED"?u.installedMonthBrl:u.periodCostBrl>0?u.periodCostBrl:u.liveWatts,N=Math.max(3,Math.round(v/s*100)),C=_==="REAL"&&u.periodKwh>0?u.afterHoursKwh/u.periodKwh:0,O=Math.max(0,N*(1-C)),R=Math.max(0,N*C);return e.jsxs(cs,{onClick:()=>{G(y===u.key?"ALL":u.key),W("ALL")},style:{cursor:"pointer"},title:`Clique para filtrar pela localidade ${u.label}`,children:[e.jsxs("div",{className:"top",children:[e.jsx("span",{className:"u-name",children:u.label}),e.jsx("span",{className:"u-val",children:_==="INSTALLED"?`${D(u.installedMonthBrl)}/mês`:`${D(u.periodCostBrl)} · ${D(u.liveCostPerHourBrl)}/h`})]}),e.jsxs("div",{className:"track",children:[e.jsx("div",{className:"fill-work",style:{width:`${O}%`}}),R>.5&&e.jsx("div",{className:"fill-after",style:{width:`${R}%`}})]}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[u.unitsCount," unidade(s) · ",u.onlineAssets,"/",u.totalAssets," ligados (",Bs(u.liveWatts),")"]}),e.jsxs("span",{children:["Fora exp.: ",D(u.afterHoursCostBrl)]})]})]},u.key)})})()}):Le.length===0?e.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Nenhuma unidade encontrada."}):e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:Le.slice(0,7).map(s=>{const u=_==="INSTALLED"?s.installed_month_brl:s.period_cost_brl>0?s.period_cost_brl:s.live_watts,v=Math.max(3,Math.round(u/tt*100)),N=_==="REAL"&&s.period_kwh>0?s.after_hours_kwh/s.period_kwh:0,C=Math.max(0,v*(1-N)),O=Math.max(0,v*N),R=_==="INSTALLED"?s.top_installed_consumer:s.top_consumer,B=Number(s.live_watts||0)/1e3*Number(s.effective_tariff_brl||z.effective_tariff_brl||1.125);return e.jsxs(cs,{onClick:()=>W(Q=>String(Q)===String(s.unit_id)?"ALL":String(s.unit_id)),style:{cursor:"pointer"},title:`Clique para filtrar por ${E(s.unit_name)}`,children:[e.jsxs("div",{className:"top",children:[e.jsxs("span",{className:"u-name",children:[E(s.unit_name),s.is_24h&&e.jsx(ut,{$bg:"rgba(29,78,216,0.1)",$fg:"#1D4ED8",style:{marginLeft:6},children:"24h"})]}),e.jsx("span",{className:"u-val",children:_==="INSTALLED"?`${oe(s.installed_month_kwh,1)} kWh/mês`:s.period_cost_brl>0?`${D(s.period_cost_brl)} · ${D(B)}/h`:`${D(B)}/h (${Qe(s.live_watts)})`})]}),e.jsxs("div",{className:"track",children:[e.jsx("div",{className:"fill-work",style:{width:`${C}%`}}),O>.5&&e.jsx("div",{className:"fill-after",style:{width:`${O}%`}})]}),e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[E(s.neighborhood)," ·"," ",_==="INSTALLED"?`${s.total_machines} PC(s) + ${s.total_network_devices} rede`:`${s.online_machines}/${s.total_machines} PCs ligados · ${Qe(s.live_watts)}`]}),e.jsx("span",{children:R?`Maior: ${R.name}`:"Sem equipamentos"})]})]},s.unit_id)})})})]})]}),_==="REAL"&&g&&e.jsxs(Fa,{children:[e.jsxs(Ye,{children:[e.jsxs("div",{children:[e.jsx("h4",{className:"ec-title",children:"Simulação de economia"}),e.jsx("div",{className:"ec-sub",children:"Se máquinas ociosas desligarem automaticamente após o expediente"})]}),e.jsxs(za,{children:[e.jsxs(ms,{children:[e.jsx("span",{className:"sp-lbl",children:"Economia por dia"}),e.jsx("span",{className:"sp-val",children:D(we.savingsDay)})]}),e.jsxs(ms,{children:[e.jsx("span",{className:"sp-lbl",children:"Economia por mês"}),e.jsx("span",{className:"sp-val",children:D(we.savingsMonth)})]}),e.jsxs(ms,{children:[e.jsx("span",{className:"sp-lbl",children:"Economia por ano"}),e.jsx("span",{className:"sp-val",children:D(we.savingsYear)})]})]}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#7B857F",lineHeight:1.4},children:"Estimativa conservadora: 70% do gasto fora do expediente, preservando unidades 24h e ativos essenciais de rede."})]}),e.jsxs(Ye,{children:[e.jsxs("div",{children:[e.jsx("h4",{className:"ec-title",children:"Regras do cálculo"}),e.jsx("div",{className:"ec-sub",children:"Parâmetros ativos neste servidor"})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:2},children:[e.jsxs("div",{className:"ec-row",children:[e.jsx("span",{children:"Expediente padrão"}),e.jsxs("span",{className:"rv",children:[String(K.startH).padStart(2,"0"),"h00 às ",String(K.endH).padStart(2,"0"),"h00"]})]}),e.jsxs("div",{className:"ec-row",children:[e.jsx("span",{children:"Unidades em plantão 24h"}),e.jsx("span",{className:"rv",children:we.units24hCount>0?`${we.units24hCount} unidade(s)`:"Nenhuma cadastrada"})]}),e.jsxs("div",{className:"ec-row",children:[e.jsx("span",{children:"Impressoras e rede"}),e.jsx("span",{className:"rv",children:"Medição contínua"})]}),e.jsxs("div",{className:"ec-row",children:[e.jsxs("span",{children:["Tarifa configurada (",z.city_name||"Ipojuca - PE",")"]}),e.jsxs("span",{className:"rv",children:[D(z.effective_tariff_brl||1.125,3),"/kWh"]})]}),e.jsxs("div",{className:"ec-row",children:[e.jsx("span",{children:"Pegada CO₂ no período (SIN)"}),e.jsxs("span",{className:"rv",children:[oe(g.periodKwh*Number(z.co2_kg_per_kwh||.0385),2)," kg"]})]})]})]})]}),e.jsxs(St,{"data-energy-units-table":"true",children:[e.jsx(Bt,{children:e.jsxs("div",{children:[e.jsx("h3",{children:"Detalhamento energético por unidade"}),e.jsx("span",{className:"sub",children:_==="INSTALLED"?"Projeção de custo por hora, dia e mês com todos os equipamentos cadastrados na unidade":`Medição real acumulada nos últimos ${S===1?"24h":`${S} dias`} + potência atual ligada`})]})}),e.jsx(zs,{children:e.jsxs(Us,{children:[e.jsx("thead",{children:_==="INSTALLED"?e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade / Bairro"}),e.jsx("th",{children:"Frota cadastrada"}),e.jsx("th",{children:"Regime"}),e.jsx("th",{className:"num",children:"Potência instalada"}),e.jsx("th",{className:"num",children:"Por hora"}),e.jsx("th",{className:"num",children:"Por dia"}),e.jsx("th",{className:"num",children:"Por mês"}),e.jsx("th",{children:"Maior consumidor"})]}):e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade / Bairro"}),e.jsx("th",{children:"Ligados agora"}),e.jsx("th",{className:"num",children:"Potência agora"}),e.jsxs("th",{className:"num",children:["Consumo (",S===1?"24h":`${S}d`,")"]}),e.jsxs("th",{className:"num",children:["Custo (",S===1?"24h":`${S}d`,")"]}),e.jsx("th",{className:"num",children:"Fora expediente"}),e.jsx("th",{children:"Maior consumidor"})]})}),e.jsx("tbody",{children:Le.map(s=>{var v,N,C;const u=_==="INSTALLED"?s.top_installed_consumer:s.top_consumer;return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700},children:E(s.unit_name)}),e.jsx("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:E(s.neighborhood)})]}),_==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsxs("td",{children:[e.jsx("strong",{children:s.total_machines})," PC(s) · ",e.jsx("strong",{children:s.total_network_devices})," rede"]}),e.jsx("td",{children:e.jsx(ut,{$bg:s.is_24h?"rgba(29,78,216,0.1)":"rgba(45,106,79,0.1)",$fg:s.is_24h?"#1D4ED8":"#166534",children:s.is_24h?"24h · 30d/mês":`${(v=s.schedule)==null?void 0:v.work_start_hour}h–${(N=s.schedule)==null?void 0:N.work_end_hour}h (${(C=s.schedule)==null?void 0:C.days_per_month}d/mês)`})}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:Qe(s.installed_watts)})}),e.jsxs("td",{className:"num",children:[e.jsx("div",{children:D(s.installed_hour_brl,3)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[oe(s.installed_hour_kwh,3)," kWh"]})]}),e.jsxs("td",{className:"num",children:[e.jsx("div",{children:D(s.installed_day_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[oe(s.installed_day_kwh,2)," kWh"]})]}),e.jsxs("td",{className:"num",children:[e.jsx("strong",{style:{color:"#166534"},children:D(s.installed_month_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[oe(s.installed_month_kwh,1)," kWh"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("td",{children:[e.jsx("strong",{children:s.online_machines}),"/",s.total_machines," PCs ·"," ",e.jsx("strong",{children:s.online_network_devices}),"/",s.total_network_devices," rede"]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:Qe(s.live_watts)})}),e.jsxs("td",{className:"num",children:[oe(s.period_kwh,2)," kWh"]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:D(s.period_cost_brl)})}),e.jsxs("td",{className:"num",children:[e.jsx("span",{style:{color:s.after_hours_cost_brl>0?"#B45309":"#64748B",fontWeight:600},children:D(s.after_hours_cost_brl)}),s.after_hours_pct>0&&e.jsxs("div",{style:{fontSize:"0.67rem",color:"#B45309"},children:[oe(s.after_hours_pct,1),"%"]})]})]}),e.jsx("td",{children:u?e.jsxs("span",{style:{fontSize:"0.74rem",fontWeight:600},children:[u.name," ",e.jsxs("span",{style:{fontFamily:"monospace",color:"#64748B",fontWeight:500},children:["(",Qe(_==="INSTALLED"?u.installed_watts:u.live_watts),")"]})]}):e.jsx("span",{style:{color:"#94A3B8"},children:"—"})})]},s.unit_id)})})]})})]}),e.jsxs(St,{"data-energy-consumers-table":"true",children:[e.jsxs(Bt,{children:[e.jsxs("div",{children:[e.jsxs("h3",{children:["Equipamentos que mais consomem energia (",lt.length,")"]}),e.jsx("span",{className:"sub",children:"Identifique quais computadores, impressoras ou switches mais puxam potência e pesam na fatura"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[e.jsxs(La,{children:[e.jsx("span",{className:"ico",children:e.jsx(xs,{size:13})}),e.jsx("input",{type:"text",placeholder:"Buscar máquina, CPU, unidade ou ativo...",value:ge,onChange:s=>Y(s.target.value)})]}),e.jsxs(ls,{children:[e.jsx("button",{type:"button",className:ne==="COST"?"active":"",onClick:()=>xe("COST"),children:"Maior custo"}),e.jsx("button",{type:"button",className:ne==="WATTS"?"active":"",onClick:()=>xe("WATTS"),children:"Maior potência (W)"})]})]})]}),e.jsx(zs,{children:lt.length===0?e.jsx("div",{style:{padding:28,textAlign:"center",fontSize:"0.8rem",color:"#64748B"},children:"Nenhum equipamento encontrado para os filtros aplicados."}):e.jsxs(Us,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Equipamento / Hardware"}),e.jsx("th",{children:"Unidade & Setor"}),e.jsx("th",{children:"Perfil & Origem"}),e.jsx("th",{className:"num",children:_==="INSTALLED"?"Potência típica":"Potência agora"}),_==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsx("th",{className:"num",children:"Por hora"}),e.jsx("th",{className:"num",children:"Por dia"}),e.jsx("th",{className:"num",children:"Por mês"})]}):e.jsxs(e.Fragment,{children:[e.jsxs("th",{className:"num",children:["Consumo (",S===1?"24h":`${S}d`,")"]}),e.jsxs("th",{className:"num",children:["Custo (",S===1?"24h":`${S}d`,")"]}),e.jsx("th",{className:"num",children:"Fora expediente"})]})]})}),e.jsx("tbody",{children:lt.slice(0,40).map(s=>{const u=s.asset_type==="MACHINE"&&p,v=s.power_plan==="HIGH_PERFORMANCE"||s.power_plan==="ULTIMATE";return e.jsxs("tr",{className:u?"clickable":"",onClick:()=>{u&&p(s.asset_id)},children:[e.jsx("td",{children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:9},children:[e.jsx("span",{style:{width:28,height:28,borderRadius:7,background:s.is_online?"rgba(45,106,79,0.1)":"rgba(100,116,139,0.1)",color:s.is_online?"#2D6A4F":"#64748B",display:"inline-flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:qa(s)}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontWeight:700,display:"flex",alignItems:"center",gap:6},children:[e.jsx("span",{children:s.name}),e.jsx(ut,{$bg:s.is_online?"rgba(31,122,84,0.11)":"rgba(100,116,139,0.12)",$fg:s.is_online?"#166534":"#475569",children:s.is_online?"Ligado":"Desligado"})]}),e.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[s.subtitle||"—",s.cpu_tdp_watts?` · TDP ${s.cpu_tdp_watts}W`:""]})]})]})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:E(s.unit_name)}),e.jsx("div",{style:{fontSize:"0.69rem",color:"#64748B",display:"flex",alignItems:"center",gap:3},children:s.sector_name?e.jsxs(e.Fragment,{children:[e.jsx(Vt,{size:10})," ",E(s.sector_name)]}):"—"})]}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",gap:5,flexWrap:"wrap"},children:[e.jsx(ut,{$bg:"rgba(30,36,32,0.06)",$fg:"#334155",children:Ga[s.inferred_chassis]||s.inferred_chassis}),v&&e.jsx(ut,{$bg:"rgba(217,119,6,0.14)",$fg:"#92400E",title:"Plano Windows em Alto Desempenho consome mais em ociosidade",children:Ka[s.power_plan]})]}),e.jsx("div",{style:{fontSize:"0.68rem",color:"#64748B",marginTop:2},children:Va[s.estimation_source]||s.estimation_source})]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:Qe(_==="INSTALLED"?s.installed_watts:s.live_watts)})}),_==="INSTALLED"?e.jsxs(e.Fragment,{children:[e.jsx("td",{className:"num",children:D(s.installed_hour_brl,3)}),e.jsx("td",{className:"num",children:D(s.installed_day_brl)}),e.jsxs("td",{className:"num",children:[e.jsx("strong",{style:{color:"#166534"},children:D(s.installed_month_brl)}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[oe(s.installed_month_kwh,1)," kWh"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("td",{className:"num",children:[e.jsxs("div",{children:[oe(s.period_kwh,2)," kWh"]}),e.jsxs("div",{style:{fontSize:"0.67rem",color:"#64748B"},children:[oe(s.online_hours,1),"h ligado"]})]}),e.jsx("td",{className:"num",children:e.jsx("strong",{children:D(s.period_cost_brl)})}),e.jsx("td",{className:"num",children:e.jsx("span",{style:{color:s.after_hours_cost_brl>0?"#B45309":"#64748B",fontWeight:600},children:D(s.after_hours_cost_brl)})})]})]},`${s.asset_type}-${s.asset_id}`)})})]})})]})]})]})}const Qa=h.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Ja=h.section`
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
`,Za=h.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,er=h.div`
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
`,tr=h.div`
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
`,sr=h.button`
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
`,Gs=h.button`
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
`,ar=h.div`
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
`,rr=h.button`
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
`,or=h.div`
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
`,ir=h.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Mt=h.div`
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
`,vt=h.section`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
`,Ft=h.div`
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
`,At=h.div`
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Vs=h.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
  gap: 10px;
`,Je=h.div`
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
`,nr=h.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`,$t=h.div`
  width: 100%;
  overflow-x: auto;
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: 8px;
`,wt=h.table`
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
`,lr=h.span`
  display: inline-block;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 700;
  margin: 0 4px 3px 0;
  background: ${({$tone:t})=>t==="crit"?"rgba(200, 30, 30, 0.11)":"rgba(217, 119, 6, 0.13)"};
  color: ${({$tone:t})=>t==="crit"?"#991B1B":"#92400E"};
`,dr=h.div`
  padding: 9px 13px;
  border-radius: 7px;
  font-size: 0.77rem;
  font-weight: 600;
  background: ${({$err:t})=>t?"rgba(200,30,30,0.09)":"rgba(31,122,84,0.10)"};
  color: ${({$err:t})=>t?"#991B1B":"#166534"};
  border: 1px solid ${({$err:t})=>t?"rgba(200,30,30,0.24)":"rgba(31,122,84,0.24)"};
`,cr=[{key:"SLA",label:"1. SLA & Disponibilidade"},{key:"ENERGY",label:"2. Consumo de Energia"},{key:"PRINTING",label:"3. Auditoria de Impressões (LGPD)"},{key:"INVENTORY",label:"4. Inventário Crítico & Produtividade TI"}];function de(t,o=2){return Number(t||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:o,maximumFractionDigits:o})}function ke(t,o=1){return Number(t||0).toLocaleString("pt-BR",{minimumFractionDigits:o,maximumFractionDigits:o})}function qt(t){if(!t)return"—";const o=new Date(t);return Number.isNaN(o.getTime())?String(t):o.toLocaleDateString("pt-BR",{timeZone:"America/Recife"})}function oa(t){if(!t)return"—";const o=new Date(t);return Number.isNaN(o.getTime())?String(t):o.toLocaleString("pt-BR",{timeZone:"America/Recife"})}function U(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const mr={PRINTER:"Impressora",SWITCH:"Switch",ROUTER:"Roteador",ACCESS_POINT:"Access Point",UPS:"Nobreak",OTHER:"Rede"};function ia(t){return t.asset_type==="MACHINE"?Ss(t.inferred_chassis||t.chassis_type||"DESKTOP"):mr[String(t.device_type||"").toUpperCase()]||"Rede"}function pr(t,o){var Y,ne,xe,A;const x=new Set(o),r=t.sla||{},p=t.energy||{},T=t.printing||{},$=t.inventory_support||{},_=$.chassis_breakdown||{},S=(t.by_unit_consolidated||[]).map(b=>`<tr>
        <td><strong>${U(E(b.unit_name))}</strong></td>
        <td>${U(E(b.neighborhood))}</td>
        <td class="num">${b.online_machines}/${b.total_machines}</td>
        <td class="num">${b.desktops_count||0}D · ${b.laptops_count||0}NB${b.other_chassis_count?` · ${b.other_chassis_count}O`:""}</td>
        <td class="num">${b.online_network_devices}/${b.total_network_devices}</td>
        <td class="num">${ke(b.availability_pct,1)}%</td>
        <td class="num">${U(de(b.energy_real_brl))}</td>
        <td class="num">${U(de(b.energy_installed_month_brl))}</td>
        <td class="num">${Number(b.printed_pages||0).toLocaleString("pt-BR")}</td>
        <td class="num">${b.open_alerts}</td>
      </tr>`).join(""),l=x.has("SLA")?`<section class="block">
        <h2>1. SLA, Disponibilidade e Consolidado por Unidade</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Disponibilidade Geral</span><strong>${ke(r.overall_availability_pct,1)}%</strong></div>
          <div class="kpi"><span>Frota (Desktop × Notebook)</span><strong>${_.desktops||0} Desk · ${_.laptops||0} Note</strong></div>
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
          <tbody>${S||'<tr><td colspan="10">Sem unidades no filtro.</td></tr>'}</tbody>
        </table>
      </section>`:"",y=(p.top_consumers||[]).slice(0,12).map(b=>`<tr>
        <td><strong>${U(E(b.name))}</strong></td>
        <td>${U(E(b.unit_name))}</td>
        <td>${U(ia(b))}</td>
        <td class="num">${Math.round(Number(b.live_watts||0))} W</td>
        <td class="num">${ke(b.period_kwh,2)} kWh</td>
        <td class="num">${U(de(b.period_cost_brl))}</td>
      </tr>`).join(""),G=x.has("ENERGY")?`<section class="block">
        <h2>2. Consumo de Energia Elétrica (${U(p.city_name||"Ipojuca - PE")} · ${U(p.utility_provider||"Neoenergia Pernambuco")})</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Consumo Real (Ligados)</span><strong>${ke(p.real_kwh,2)} kWh (${U(de(p.real_cost_brl))})</strong></div>
          <div class="kpi"><span>Fora do Expediente</span><strong>${U(de(p.after_hours_cost_brl))}</strong></div>
          <div class="kpi"><span>Frota Instalada (Dia / Mês)</span><strong>${U(de(p.installed_day_brl))} / ${U(de(p.installed_month_brl))}</strong></div>
          <div class="kpi"><span>Tarifa Efetiva / CO₂</span><strong>${U(de(p.effective_tariff_brl,3))}/kWh · ${ke(p.co2_kg,2)} kg</strong></div>
        </div>
        <table>
          <thead><tr><th>Equipamento</th><th>Unidade</th><th>Tipo</th><th class="num">Potência</th><th class="num">kWh Período</th><th class="num">Custo Real</th></tr></thead>
          <tbody>${y||'<tr><td colspan="6">Sem registros energéticos no período.</td></tr>'}</tbody>
        </table>
      </section>`:"",I=!!T.has_cost_configured,W=b=>b!=null?Number(b).toLocaleString("pt-BR",{style:"currency",currency:"BRL"}):"—",Se=(T.by_printer||[]).slice(0,15).map(b=>{const se=Number(b.snmp_color_pages_period||0)>0?`${Number(b.snmp_pages_period||0).toLocaleString("pt-BR")} <small style="color:#64748B">(P&amp;B ${Number(b.snmp_mono_pages_period||0).toLocaleString("pt-BR")} / Cor ${Number(b.snmp_color_pages_period||0).toLocaleString("pt-BR")})</small>`:Number(b.snmp_pages_period||0).toLocaleString("pt-BR");return`<tr>
          <td><strong>${U(E(b.name))}</strong>${b.is_color_printer?' <small style="color:#1D4ED8">[Cor]</small>':""}</td>
          <td>${U(E(b.unit_name))}</td>
          <td>${U(b.address)}</td>
          <td class="num">${b.min_toner_pct!==null&&b.min_toner_pct!==void 0?`${b.min_toner_pct}%`:"—"}</td>
          <td class="num">${b.jobs_count}</td>
          <td class="num">${Number(b.pages_total||0).toLocaleString("pt-BR")}</td>
          <td class="num"><strong>${se}</strong></td>
          ${I?`<td class="num">${b.cost_configured?U(W(b.estimated_cost_brl)):"—"}</td>`:""}
        </tr>`}).join(""),P=(T.by_user||[]).slice(0,15).map(b=>`<tr>
        <td><strong>${U(b.user_name)}</strong></td>
        <td>${U((b.machines||[]).join(", ")||"—")}</td>
        <td class="num">${b.jobs_count}</td>
        <td class="num"><strong>${Number(b.pages_total||0).toLocaleString("pt-BR")}</strong></td>
      </tr>`).join(""),je=x.has("PRINTING")?`<section class="block">
        <h2>3. Auditoria de Impressões (LGPD — Sem Coleta de Nomes de Documentos)</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Auditado (Agentes)</span><strong>${Number(T.total_pages||0).toLocaleString("pt-BR")}</strong></div>
          <div class="kpi"><span>Real Impressoras (SNMP)</span><strong>${Number(T.total_snmp_pages||0).toLocaleString("pt-BR")}</strong></div>
          <div class="kpi"><span>Trabalhos Impressos</span><strong>${Number(T.total_jobs||0).toLocaleString("pt-BR")}</strong></div>
          ${I?`<div class="kpi"><span>Custo Estimado</span><strong>${U(W(T.total_estimated_cost_brl))}</strong></div>`:`<div class="kpi"><span>Usuários Auditados / Falhas</span><strong>${T.unique_users||0} / ${T.total_errors||0}</strong></div>`}
        </div>
        <h3>Por Impressora</h3>
        <table>
          <thead><tr><th>Impressora</th><th>Unidade</th><th>Endereço</th><th class="num">Toner Mín.</th><th class="num">Trabalhos</th><th class="num">Agentes</th><th class="num">Período (SNMP)</th>${I?'<th class="num">Custo (R$)</th>':""}</tr></thead>
          <tbody>${Se||`<tr><td colspan="${I?8:7}">Sem impressões auditadas no período.</td></tr>`}</tbody>
        </table>
        <h3>Por Usuário</h3>
        <table>
          <thead><tr><th>Usuário</th><th>Estações</th><th class="num">Trabalhos</th><th class="num">Páginas</th></tr></thead>
          <tbody>${P||'<tr><td colspan="4">Sem impressões por usuário no período.</td></tr>'}</tbody>
        </table>
      </section>`:"",L=($.critical_machines||[]).slice(0,20).map(b=>`<tr>
        <td><strong>${U(b.hostname)}</strong></td>
        <td>${U(b.chassis_label||Ss(b.chassis_type))}</td>
        <td>${U(E(b.unit_name))}</td>
        <td class="num">${b.ram_gb} GB</td>
        <td class="num">${b.disk_usage_pct}%</td>
        <td>${U((b.hardware_flags||[]).join(" · "))}</td>
      </tr>`).join(""),ge=x.has("INVENTORY")?`<section class="block">
        <h2>4. Inventário Crítico &amp; Produtividade da Equipe de TI</h2>
        <div class="kpi-row">
          <div class="kpi"><span>Composição da Frota</span><strong>${_.desktops||0} Desktops · ${_.laptops||0} Notebooks</strong></div>
          <div class="kpi"><span>Acessos Remotos / Tarefas / Chat</span><strong>${$.remote_sessions_count||0} / ${$.remote_tasks_count||0} / ${$.chat_messages_count||0}</strong></div>
          <div class="kpi"><span>Desligamentos Auto / Adiamentos</span><strong>${$.auto_shutdowns_count||0} / ${$.user_defers_count||0}</strong></div>
          <div class="kpi"><span>Estações com Alerta Hardware</span><strong>${$.critical_hardware_count||0}</strong></div>
        </div>
        <table>
          <thead><tr><th>Estação</th><th>Tipo</th><th>Unidade</th><th class="num">RAM</th><th class="num">Disco</th><th>Pontos de Atenção</th></tr></thead>
          <tbody>${L||'<tr><td colspan="6">Nenhuma estação com hardware crítico detectado.</td></tr>'}</tbody>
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
      <div class="sub">Prefeitura do Ipojuca · Secretaria Municipal de Saúde · Escopo: <strong>${U(E((Y=t.filters)==null?void 0:Y.scope_label))}</strong></div>
    </div>
    <div class="meta">
      <div><strong>Período:</strong> ${U((ne=t.period)==null?void 0:ne.label)} (${U(qt((xe=t.period)==null?void 0:xe.start_iso))} a ${U(qt((A=t.period)==null?void 0:A.end_iso))})</div>
      <div><strong>Emitido em:</strong> ${U(oa(t.generated_at))}</div>
      <div><strong>Responsável:</strong> ${U(t.generated_by)}</div>
    </div>
  </header>
  ${l}
  ${G}
  ${je}
  ${ge}
  <footer>
    <span>Documento institucional gerado pelo Pulso RMM · Conformidade LGPD (sem coleta de conteúdo/títulos de documentos).</span>
    <span>Prefeitura do Ipojuca - PE</span>
  </footer>
</body>
</html>`}function ur({token:t,units:o=[]}){var Ze,le,ce,z,He,ve;const[x,r]=m.useState("30D"),[p,T]=m.useState(""),[$,_]=m.useState(""),[te,S]=m.useState("ALL"),[l,y]=m.useState("ALL"),[G,I]=m.useState("ALL"),[W,Se]=m.useState(["SLA","ENERGY","PRINTING","INVENTORY"]),[P,je]=m.useState(null),[L,ge]=m.useState(!0),[Y,ne]=m.useState(!1),[xe,A]=m.useState(null),b=m.useMemo(()=>{const d=new Set;for(const w of o)w.neighborhood&&d.add(E(w.neighborhood));return[...d].sort(Kt)},[o]),se=m.useMemo(()=>{const d=te==="ALL"?o:o.filter(w=>E(w.neighborhood||"").toLowerCase()===te.toLowerCase());return gt(d,w=>w.name)},[o,te]),J=m.useMemo(()=>{const d=l==="ALL"?se.flatMap(w=>(w.sectors||[]).map(ie=>({...ie,unitName:E(w.name)}))):(()=>{const w=se.find(ie=>Number(ie.id)===Number(l));return((w==null?void 0:w.sectors)||[]).map(ie=>({...ie,unitName:E(w.name)}))})();return gt(d,w=>`${w.name||""} ${w.unitName||""}`)},[se,l]),me=m.useCallback(async()=>{if(t){ge(!0),A(null);try{const d=await De.getExecutiveReport(t,{preset:x,startDate:x==="CUSTOM"?p:null,endDate:x==="CUSTOM"?$:null,unitId:l,sectorId:G,neighborhood:te});je(d)}catch(d){A({err:!0,text:d.message||"Falha ao consolidar relatório executivo."})}finally{ge(!1)}}},[t,x,p,$,l,G,te]);m.useEffect(()=>{x==="CUSTOM"&&(!p||!$)||me()},[me,x,p,$]);function Ee(d){Se(w=>w.includes(d)?w.length===1?w:w.filter(ie=>ie!==d):[...w,d])}async function Ne(){if(!(!t||Y)){ne(!0),A(null);try{const{blob:d,filename:w}=await De.downloadExecutiveReportXlsx(t,{preset:x,startDate:x==="CUSTOM"?p:null,endDate:x==="CUSTOM"?$:null,unitId:l,sectorId:G,neighborhood:te,sections:W}),ie=window.URL.createObjectURL(d),K=document.createElement("a");K.href=ie,K.download=w,document.body.appendChild(K),K.click(),K.remove(),setTimeout(()=>window.URL.revokeObjectURL(ie),5e3),A({err:!1,text:`Planilha Excel (${w}) gerada e registrada na trilha de auditoria.`})}catch(d){A({err:!0,text:d.message||"Falha ao exportar Excel (.xlsx)."})}finally{ne(!1)}}}async function fe(){var ie,K;if(!P)return;A(null);try{await De.auditExecutiveReportExport(t,{format:"PDF",preset:((ie=P.period)==null?void 0:ie.preset)||x,scope:((K=P.filters)==null?void 0:K.scope_label)||"Rede completa",sections:W})}catch{}const d=pr(P,W),w=window.open("","_blank","width=960,height=760");if(!w){A({err:!0,text:"Permita pop-ups no navegador para abrir a visualização de impressão PDF A4."});return}w.document.open(),w.document.write(d),w.document.close(),w.focus(),setTimeout(()=>{try{w.print()}catch{}},350),A({err:!1,text:"Relatório A4 institucional pronto para salvar em PDF (registrado em auditoria)."})}const be=(P==null?void 0:P.sla)||{},q=(P==null?void 0:P.energy)||{},ae=(P==null?void 0:P.printing)||{},ee=(P==null?void 0:P.inventory_support)||{},pe=ee.chassis_breakdown||{},g=(P==null?void 0:P.by_unit_consolidated)||[];return e.jsxs(Qa,{"data-executive-reports":"true",children:[e.jsxs(Ja,{children:[e.jsxs(Za,{children:[e.jsxs(er,{children:[e.jsxs("label",{children:["Período",e.jsxs("select",{"data-report-filter":"preset",value:x,onChange:d=>r(d.target.value),children:[e.jsx("option",{value:"TODAY",children:"Últimas 24 horas"}),e.jsx("option",{value:"7D",children:"Últimos 7 dias"}),e.jsx("option",{value:"30D",children:"Últimos 30 dias"}),e.jsx("option",{value:"CURRENT_MONTH",children:"Mês atual"}),e.jsx("option",{value:"PREVIOUS_MONTH",children:"Mês anterior"}),e.jsx("option",{value:"CUSTOM",children:"Personalizado"})]})]}),x==="CUSTOM"&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Data inicial",e.jsx("input",{type:"date",value:p,onChange:d=>T(d.target.value)})]}),e.jsxs("label",{children:["Data final",e.jsx("input",{type:"date",value:$,onChange:d=>_(d.target.value)})]})]}),e.jsxs("label",{children:["Bairro / Distrito",e.jsxs("select",{"data-report-filter":"neighborhood",value:te,onChange:d=>{S(d.target.value),y("ALL"),I("ALL")},children:[e.jsx("option",{value:"ALL",children:"Todos os bairros"}),b.map(d=>e.jsx("option",{value:d,children:d},d))]})]}),e.jsxs("label",{children:["Unidade de saúde",e.jsxs("select",{"data-report-filter":"unit",value:l,onChange:d=>{y(d.target.value),I("ALL")},children:[e.jsxs("option",{value:"ALL",children:["Todas as unidades (",se.length,")"]}),se.map(d=>e.jsx("option",{value:d.id,children:E(d.name)},d.id))]})]}),e.jsxs("label",{children:["Setor",e.jsxs("select",{"data-report-filter":"sector",value:G,onChange:d=>I(d.target.value),children:[e.jsx("option",{value:"ALL",children:l==="ALL"?`Todos os setores (${J.length})`:`Todos os setores da unidade (${J.length})`}),J.map(d=>e.jsx("option",{value:String(d.id),children:l==="ALL"?`${E(d.name)} — ${d.unitName}`:E(d.name)},d.id))]})]})]}),e.jsxs(tr,{children:[e.jsx(Gs,{type:"button",onClick:me,disabled:L,title:"Recarregar relatório",children:e.jsx(ys,{size:14})}),e.jsxs(Gs,{type:"button","data-report-export":"PDF",disabled:!P||L,onClick:fe,children:[e.jsx(gs,{size:14}),e.jsx("span",{children:"Exportar PDF (A4)"})]}),e.jsxs(sr,{type:"button","data-report-export":"XLSX",disabled:!P||L||Y,onClick:Ne,children:[e.jsx(Yt,{size:14}),e.jsx("span",{children:Y?"Gerando Excel...":"Exportar Excel (.xlsx)"})]})]})]}),e.jsxs(ar,{children:[e.jsx("span",{className:"sec-title",children:"Seções incluídas no relatório:"}),cr.map(d=>{const w=W.includes(d.key);return e.jsxs(rr,{type:"button","data-report-section":d.key,$active:w,onClick:()=>Ee(d.key),children:[e.jsx("span",{children:w?"✓":"+"}),e.jsx("span",{children:d.label})]},d.key)})]})]}),xe&&e.jsx(dr,{$err:xe.err,children:xe.text}),L&&!P?e.jsx(vt,{children:e.jsx(At,{children:e.jsx("span",{style:{fontSize:"0.82rem",color:"#64748B"},children:"Consolidando indicadores executivos da Secretaria de Saúde..."})})}):P?e.jsxs(e.Fragment,{children:[e.jsxs(or,{children:[e.jsxs("div",{children:[e.jsxs("h2",{children:["Relatório Executivo — ",E((Ze=P.filters)==null?void 0:Ze.scope_label)]}),e.jsxs("p",{children:["Período: ",e.jsx("strong",{children:(le=P.period)==null?void 0:le.label})," (",qt((ce=P.period)==null?void 0:ce.start_iso)," a"," ",qt((z=P.period)==null?void 0:z.end_iso),") · ",((He=P.filters)==null?void 0:He.units_count)||0," unidade(s) consolidada(s)"]})]}),e.jsxs("div",{className:"meta-right",children:[e.jsxs("span",{children:["Emitido por ",e.jsx("strong",{children:E(P.generated_by)})]}),e.jsx("span",{children:oa(P.generated_at)})]})]}),e.jsxs(ir,{children:[e.jsxs(Mt,{$dot:"#2D6A4F",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Disponibilidade Geral"]}),e.jsxs("span",{className:"k-val",children:[ke(be.overall_availability_pct,1),"%"]}),e.jsxs("span",{className:"k-sub",children:[pe.desktops||0," Desk · ",pe.laptops||0," Note · ",be.online_network_devices||0,"/",be.total_network_devices||0," Rede"]})]}),e.jsxs(Mt,{$dot:"#1D4ED8",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Energia Real / Frota Mês"]}),e.jsx("span",{className:"k-val",children:de(q.real_cost_brl)}),e.jsxs("span",{className:"k-sub",children:[ke(q.real_kwh,1)," kWh · Frota: ",de(q.installed_month_brl),"/mês"]})]}),e.jsxs(Mt,{$dot:"#7C3AED",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Páginas Impressas (LGPD)"]}),e.jsx("span",{className:"k-val",children:Number(ae.total_pages||0).toLocaleString("pt-BR")}),e.jsxs("span",{className:"k-sub",children:[ae.total_jobs||0," trabalho(s) · ",ae.unique_users||0," usuário(s)"]})]}),e.jsxs(Mt,{$dot:"#D97706",children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"})," Produtividade TI & Críticos"]}),e.jsx("span",{className:"k-val",children:(ee.remote_sessions_count||0)+(ee.remote_tasks_count||0)+(ee.chat_messages_count||0)}),e.jsxs("span",{className:"k-sub",children:[ee.critical_hardware_count||0," estação(ões) com alerta de hardware"]})]})]}),W.includes("SLA")&&e.jsxs(vt,{"data-report-preview":"SLA",children:[e.jsxs(Ft,{children:[e.jsxs("h3",{children:[e.jsx(Ns,{size:15})," 1. SLA, Disponibilidade e Consolidado por Unidade"]}),e.jsxs("span",{className:"tag",children:[be.open_alerts||0," alerta(s) aberto(s) · ",be.inactive_24h_count||0," inativo(s) >24h"]})]}),e.jsx(At,{children:e.jsx($t,{children:e.jsxs(wt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Unidade de saúde"}),e.jsx("th",{children:"Bairro"}),e.jsx("th",{className:"num",children:"PCs Online"}),e.jsx("th",{className:"num",children:"Desk / Note"}),e.jsx("th",{className:"num",children:"Rede Online"}),e.jsx("th",{className:"num",children:"Disp."}),e.jsx("th",{className:"num",children:"Energia Real"}),e.jsx("th",{className:"num",children:"Frota / Mês"}),e.jsx("th",{className:"num",children:"Páginas"}),e.jsx("th",{className:"num",children:"Alertas"})]})}),e.jsx("tbody",{children:g.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:10,style:{textAlign:"center",color:"#64748B",padding:18},children:"Nenhuma unidade encontrada para o filtro selecionado."})}):g.map(d=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:E(d.unit_name)}),e.jsx("td",{style:{color:"#64748B"},children:E(d.neighborhood)}),e.jsxs("td",{className:"num",children:[d.online_machines,"/",d.total_machines]}),e.jsxs("td",{className:"num",children:[d.desktops_count||0,"D · ",d.laptops_count||0,"NB",d.other_chassis_count?` · ${d.other_chassis_count}O`:""]}),e.jsxs("td",{className:"num",children:[d.online_network_devices,"/",d.total_network_devices]}),e.jsxs("td",{className:"num",style:{fontWeight:700,color:d.availability_pct>=90?"#166534":"#B45309"},children:[ke(d.availability_pct,1),"%"]}),e.jsx("td",{className:"num",children:de(d.energy_real_brl)}),e.jsx("td",{className:"num",children:de(d.energy_installed_month_brl)}),e.jsx("td",{className:"num",children:Number(d.printed_pages||0).toLocaleString("pt-BR")}),e.jsx("td",{className:"num",children:d.open_alerts})]},d.unit_id))})]})})})]}),W.includes("ENERGY")&&e.jsxs(vt,{"data-report-preview":"ENERGY",children:[e.jsxs(Ft,{children:[e.jsxs("h3",{children:[e.jsx(Qt,{size:15})," 2. Consumo de Energia Elétrica (Real + Projeção da Frota Instalada)"]}),e.jsxs("span",{className:"tag",children:[E(q.city_name)," · ",de(q.effective_tariff_brl,3),"/kWh"]})]}),e.jsxs(At,{children:[e.jsxs(Vs,{children:[e.jsxs(Je,{children:[e.jsx("span",{className:"ms-lbl",children:"Potência Instantânea"}),e.jsxs("strong",{className:"ms-val",children:[Math.round(Number(q.live_watts||0))," W"]}),e.jsx("span",{className:"ms-hint",children:"Equipamentos online agora"})]}),e.jsxs(Je,{children:[e.jsxs("span",{className:"ms-lbl",children:["Consumo Real (",(ve=P.period)==null?void 0:ve.label,")"]}),e.jsx("strong",{className:"ms-val",children:de(q.real_cost_brl)}),e.jsxs("span",{className:"ms-hint",children:[ke(q.real_kwh,2)," kWh · ",ke(q.co2_kg,2)," kg CO₂"]})]}),e.jsxs(Je,{children:[e.jsx("span",{className:"ms-lbl",children:"Gasto Fora do Expediente"}),e.jsx("strong",{className:"ms-val",children:de(q.after_hours_cost_brl)}),e.jsxs("span",{className:"ms-hint",children:["Economia potencial: ",de(q.estimated_monthly_savings_brl),"/mês"]})]}),e.jsxs(Je,{children:[e.jsx("span",{className:"ms-lbl",children:"Frota Instalada (Hora / Dia / Mês)"}),e.jsxs("strong",{className:"ms-val",children:[de(q.installed_month_brl),"/mês"]}),e.jsxs("span",{className:"ms-hint",children:[de(q.installed_hour_brl),"/h · ",de(q.installed_day_brl),"/dia"]})]})]}),(q.top_consumers||[]).length>0&&e.jsx($t,{children:e.jsxs(wt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Top Consumidores (PCs e Ativos de Rede)"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{children:"Categoria"}),e.jsx("th",{className:"num",children:"Potência"}),e.jsx("th",{className:"num",children:"kWh Período"}),e.jsx("th",{className:"num",children:"Custo Real"})]})}),e.jsx("tbody",{children:q.top_consumers.slice(0,10).map((d,w)=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:E(d.name)}),e.jsx("td",{style:{color:"#64748B"},children:E(d.unit_name)}),e.jsx("td",{children:ia(d)}),e.jsxs("td",{className:"num",children:[Math.round(Number(d.live_watts||0))," W"]}),e.jsx("td",{className:"num",children:ke(d.period_kwh,2)}),e.jsx("td",{className:"num",style:{fontWeight:700},children:de(d.period_cost_brl)})]},`${d.asset_type}-${d.id||w}`))})]})})]})]}),W.includes("PRINTING")&&e.jsxs(vt,{"data-report-preview":"PRINTING",children:[e.jsxs(Ft,{children:[e.jsxs("h3",{children:[e.jsx(gs,{size:15})," 3. Auditoria de Impressões por Impressora e Usuário"]}),e.jsxs("span",{className:"tag",children:[e.jsx(fs,{size:11,style:{verticalAlign:"middle",marginRight:4}}),"LGPD · Sem coleta de títulos de documentos"]})]}),e.jsx(At,{children:e.jsxs(nr,{children:[e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:"0.75rem",fontWeight:700,marginBottom:6,color:"#475569",display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsxs("span",{children:["Ranking por Impressora (",(ae.by_printer||[]).length,")"]}),ae.has_cost_configured&&e.jsxs("span",{style:{color:"#2D6A4F",fontVariantNumeric:"tabular-nums"},children:["Total estimado: ",Number(ae.total_estimated_cost_brl||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})]})]}),e.jsx($t,{children:e.jsxs(wt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Impressora"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{className:"num",children:"Toner"}),e.jsx("th",{className:"num",children:"Agentes"}),e.jsx("th",{className:"num",children:"Real (SNMP)"}),ae.has_cost_configured&&e.jsx("th",{className:"num",children:"Custo (R$)"})]})}),e.jsx("tbody",{children:(ae.by_printer||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:ae.has_cost_configured?6:5,style:{textAlign:"center",color:"#64748B",padding:14},children:"Sem impressões registradas no período."})}):ae.by_printer.slice(0,10).map((d,w)=>e.jsxs("tr",{children:[e.jsxs("td",{style:{fontWeight:700},children:[E(d.name),d.is_color_printer&&e.jsx("span",{style:{marginLeft:5,fontSize:"0.6rem",color:"#1D4ED8",fontWeight:700},children:"Cor"})]}),e.jsx("td",{style:{color:"#64748B"},children:E(d.unit_name)}),e.jsx("td",{className:"num",children:d.min_toner_pct!==null&&d.min_toner_pct!==void 0?`${d.min_toner_pct}%`:"—"}),e.jsx("td",{className:"num",children:Number(d.pages_total||0).toLocaleString("pt-BR")}),e.jsxs("td",{className:"num",style:{fontWeight:700},children:[Number(d.snmp_pages_period||0).toLocaleString("pt-BR"),Number(d.snmp_color_pages_period||0)>0&&e.jsxs("div",{style:{fontSize:"0.62rem",fontWeight:500,color:"#64748B"},children:["P&B ",Number(d.snmp_mono_pages_period||0).toLocaleString("pt-BR")," · Cor ",Number(d.snmp_color_pages_period||0).toLocaleString("pt-BR")]})]}),ae.has_cost_configured&&e.jsx("td",{className:"num",style:{fontWeight:700,color:"#2D6A4F"},children:d.cost_configured?Number(d.estimated_cost_brl||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"}):"—"})]},`${d.device_id||d.name}-${w}`))})]})})]}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:"0.75rem",fontWeight:700,marginBottom:6,color:"#475569"},children:["Ranking por Usuário (",(ae.by_user||[]).length,")"]}),e.jsx($t,{children:e.jsxs(wt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Usuário"}),e.jsx("th",{children:"Estações"}),e.jsx("th",{className:"num",children:"Trab."}),e.jsx("th",{className:"num",children:"Páginas"})]})}),e.jsx("tbody",{children:(ae.by_user||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:4,style:{textAlign:"center",color:"#64748B",padding:14},children:"Sem usuários auditados no período."})}):ae.by_user.slice(0,10).map(d=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:d.user_name}),e.jsx("td",{style:{color:"#64748B"},children:(d.machines||[]).join(", ")||"—"}),e.jsx("td",{className:"num",children:d.jobs_count}),e.jsx("td",{className:"num",style:{fontWeight:700},children:Number(d.pages_total||0).toLocaleString("pt-BR")})]},d.user_name))})]})})]})]})})]}),W.includes("INVENTORY")&&e.jsxs(vt,{"data-report-preview":"INVENTORY",children:[e.jsxs(Ft,{children:[e.jsxs("h3",{children:[e.jsx(ra,{size:15})," 4. Inventário Crítico & Produtividade da Equipe de TI"]}),e.jsxs("span",{className:"tag",children:[e.jsx(bs,{size:11,style:{verticalAlign:"middle",marginRight:4}}),pe.desktops||0," Desktop(s) · ",pe.laptops||0," Notebook(s)",(pe.mini_pcs||0)+(pe.all_in_ones||0)+(pe.servers||0)>0?` · ${(pe.mini_pcs||0)+(pe.all_in_ones||0)+(pe.servers||0)} outro(s)`:""]})]}),e.jsxs(At,{children:[e.jsxs(Vs,{children:[e.jsxs(Je,{children:[e.jsx("span",{className:"ms-lbl",children:"Desktops × Notebooks"}),e.jsxs("strong",{className:"ms-val",children:[pe.desktops||0," / ",pe.laptops||0]}),e.jsxs("span",{className:"ms-hint",children:["Total: ",ee.total_machines||0," estação(ões) no escopo"]})]}),e.jsxs(Je,{children:[e.jsx("span",{className:"ms-lbl",children:"Acessos Remotos (RustDesk)"}),e.jsx("strong",{className:"ms-val",children:ee.remote_sessions_count||0}),e.jsx("span",{className:"ms-hint",children:"Sessões iniciadas no período"})]}),e.jsxs(Je,{children:[e.jsx("span",{className:"ms-lbl",children:"Tarefas Remotas / Chat TI"}),e.jsxs("strong",{className:"ms-val",children:[ee.remote_tasks_count||0," / ",ee.chat_messages_count||0]}),e.jsx("span",{className:"ms-hint",children:"Ações assinadas e mensagens"})]}),e.jsxs(Je,{children:[e.jsx("span",{className:"ms-lbl",children:"Desligamentos Auto / Adiamentos"}),e.jsxs("strong",{className:"ms-val",children:[ee.auto_shutdowns_count||0," / ",ee.user_defers_count||0]}),e.jsx("span",{className:"ms-hint",children:"Política fora do expediente"})]})]}),e.jsx($t,{children:e.jsxs(wt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsxs("th",{children:["Estações com Pontos de Atenção (",(ee.critical_machines||[]).length,")"]}),e.jsx("th",{children:"Tipo"}),e.jsx("th",{children:"Unidade"}),e.jsx("th",{className:"num",children:"RAM"}),e.jsx("th",{className:"num",children:"Disco"}),e.jsx("th",{children:"Alertas de Hardware / Energia"})]})}),e.jsx("tbody",{children:(ee.critical_machines||[]).length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:6,style:{textAlign:"center",color:"#166534",padding:14,fontWeight:600},children:"Nenhuma estação com disco cheio, RAM crítica ou temperatura elevada neste escopo."})}):ee.critical_machines.slice(0,15).map(d=>e.jsxs("tr",{children:[e.jsx("td",{style:{fontWeight:700},children:d.hostname}),e.jsx("td",{children:d.chassis_label||Ss(d.chassis_type)}),e.jsx("td",{style:{color:"#64748B"},children:E(d.unit_name)}),e.jsxs("td",{className:"num",children:[d.ram_gb," GB"]}),e.jsxs("td",{className:"num",children:[d.disk_usage_pct,"%"]}),e.jsx("td",{children:(d.hardware_flags||[]).map(w=>e.jsx(lr,{$tone:w.includes("Disco")||w.includes("Temperatura")?"crit":"warn",children:w},w))})]},d.id))})]})})]})]})]}):null]})}const hr=h.div`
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
`,xr=h.div`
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
`,nt=h.button`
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
`,gr=h.div`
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
`,zt=h.button`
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
`,fr=h.section`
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
`;const Ut=h.button`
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
`,br=h.div`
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
`,_r=h.div`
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
`,ht=h.button`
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
`,jr=h.div`
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  border-top: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  padding: 10px 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;

  .ag-row {
    display: grid;
    grid-template-columns: 90px minmax(0, 1fr) 150px;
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
`,Er={CPU_USAGE_PCT:"Uso de CPU",CPU:"Uso de CPU",RAM_USAGE_PCT:"Uso de RAM",RAM:"Uso de RAM",DISK_USAGE_PCT:"Uso de Disco",DISK:"Uso de Disco",TEMPERATURE_C:"Temperatura",TEMP:"Temperatura",INACTIVITY_24H:"Inatividade >24h",OFFLINE:"Offline",OFFLINE_24H:"Offline >24h",SPOOLER_DOWN:"Spooler parado",PRINTER_TONER:"Toner / Suprimento",PRINTER_ERROR:"Erro de impressora",TONER_LOW:"Toner baixo",TONER_CRITICAL:"Toner crítico",TONER_PREMATURE_SWAP:"Troca prematura de toner",UPS_ON_BATTERY:"Nobreak em bateria",UPS_BATTERY_LOW:"Bateria baixa (nobreak)",PORTS_DOWN:"Portas desconectadas",HIGH_LATENCY:"Latência elevada",PACKET_LOSS:"Perda de pacotes",IP_CHANGED:"Alteração de IP",HARDWARE_RAM:"Alteração de RAM",HARDWARE_DISK:"Alteração de disco",HARDWARE_IP:"Alteração de IP",NETWORK_DEVICE:"Ativo de rede",HARDWARE_CHANGE:"Alteração de hardware",TELEMETRY:"Telemetria"};function Rt(t){const o=String(t||"").trim().toUpperCase();return o?Er[o]||o.replace(/_/g," "):"Telemetria"}function _s(t){if(!(t!=null&&t.is_network_device))return"COMPUTERS";const o=String(t.device_type||"").toUpperCase(),x=String(t.metric_name||"").toUpperCase(),r=String(t.hostname||"");return o==="PRINTER"||/PRINTER|TONER|SPOOLER/.test(x)||/impressora|laserjet|ecotank|brother|epson|kyocera|lexmark|ricoh/i.test(r)?"PRINTERS":"NETWORK"}const Nr=h.div`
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
`,xt=h.button`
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
`,Ks=h.div`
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
`,yr=h.div`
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
`,Sr=h.button`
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
`,vr=h.div`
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
`,Ar=h.button`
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
`,$r=h.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  margin-top: 3px;
`,wr=h.button`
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
`,Rr=h.div`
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
`,Cr=h.div`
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
`,Tr=h.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.sm};
  padding: 2px;
`,Dr=h.button`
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
`,Ys=h.div`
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
`,qs=h.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  overflow: hidden;
`,Xs=h.div`
  width: 100%;
  overflow-x: auto;
`,ps=h.table`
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
`,Re=h.span`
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
`,Ce=h.button`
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
`,kr=h.div`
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
`,Lr=h.div`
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
`,Ir=h.div`
  position: fixed;
  inset: 0;
  z-index: 130;
  background: rgba(15, 23, 42, 0.4);
  backdrop-filter: blur(2px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`,Pr=h.div`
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
`,us=h.div`
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:t})=>t.colors.textSecondary};
  font-size: 0.82rem;
`,Or=h.div`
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
`,Br=h.span`
  margin-left: 5px;
  font-size: 0.68rem;
  font-weight: 700;
  opacity: 0.78;
  font-variant-numeric: tabular-nums;
`,Qs=h.div`
  margin-top: 2px;
  font-family: ${({theme:t})=>t.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.69rem;
  font-weight: 600;
  color: #0f766e;
`,Mr=h.div`
  margin-top: 2px;
  font-size: 0.66rem;
  color: ${({theme:t})=>t.colors.textMuted||t.colors.textSecondary};
  white-space: nowrap;
`;function Ct(t){if(!t)return"—";const o=new Date(t);return Number.isNaN(o.getTime())?"—":o.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"})}function Js(t){if(!t)return"—";const o=new Date(t);if(Number.isNaN(o.getTime()))return"—";const x=Math.floor((Date.now()-o.getTime())/6e4);if(x<1)return"agora";if(x<60)return`há ${x} min`;const r=Math.floor(x/60);return r<24?`há ${r}h`:`há ${Math.floor(r/24)}d`}function Zs(t){if(!t)return"—";const o=new Date(t);if(Number.isNaN(o.getTime()))return"—";const x=String(o.getDate()).padStart(2,"0"),r=String(o.getMonth()+1).padStart(2,"0"),p=String(o.getHours()).padStart(2,"0"),T=String(o.getMinutes()).padStart(2,"0");return`${x}/${r} · ${p}:${T}`}function ea(t){const o=_s(t);return o==="PRINTERS"?{label:"Impressora",bg:"rgba(45,106,79,0.10)",color:"#1B4332"}:o==="NETWORK"?{label:"Rede",bg:"rgba(15,118,110,0.10)",color:"#0F766E"}:null}const Xt={AUTH_LOGIN_SUCCESS:"Login realizado",AUTH_LOGIN_FAILED:"Tentativa de login negada",AUTH_LOGOUT:"Logout realizado",AUTH_PASSWORD_CHANGED:"Senha própria alterada",AUTH_PASSWORD_CHANGE_FAILED:"Falha na troca de senha",USER_CREATED:"Usuário criado",USER_UPDATED:"Usuário editado",USER_PASSWORD_RESET:"Senha redefinida (Admin)",USER_DELETED:"Usuário excluído",REMOTE_SESSION_STARTED:"Acesso remoto iniciado",REMOTE_SESSION_ENDED:"Acesso remoto encerrado",REMOTE_PASSWORD_ROTATED:"Senha remota rotacionada",REMOTE_CONFIG_UPDATED:"Config. de acesso remoto atualizada",REMOTE_RECORDING_VIEWED:"Gravação remota assistida",REMOTE_RECORDING_EXPORTED:"Gravação remota exportada",REMOTE_RECORDING_VERIFIED:"Integridade SHA-256 verificada",REMOTE_RECORDING_PURGED:"Gravação expurgada (retenção)",REMOTE_RECORDING_RECOMPRESS_TRIGGERED:"Compactação MP4 disparada",SECURITY_BLOCKED_RECORDING_SPOOF:"Spoof de gravação bloqueado",SECURITY_RECORDING_POLICY_WEAKENED:"Política de auditoria enfraquecida",AUDIT_CHAIN_VERIFIED:"Cadeia de auditoria verificada",AUDIT_LOG_EXPORTED:"Trilha de auditoria exportada",REMOTE_TASK_DISPATCHED:"Ação remota enviada",REMOTE_TASK_RESULT:"Retorno de ação remota",REMOTE_TASK_DISPATCH_ERROR:"Erro ao despachar ação",MANUAL_TELEMETRY_REFRESH:"Coleta manual de telemetria",AGENT_OTA_UPDATE_REQUESTED:"Atualização OTA enviada",AGENT_OTA_UPDATE_ALL_REQUESTED:"Atualização OTA global",AGENT_INSTALLER_DOWNLOADED:"Instalador baixado",AGENT_AUTO_ENROLLED:"Estação cadastrada",AGENT_REBOUND:"Reassociação de hardware",AGENT_REVOKED:"Agente revogado",AGENT_UNREVOKED:"Agente reativado",AGENT_DISCONNECTED:"Agente desconectado",AGENT_AUTH_FAILED:"Auth de agente recusada",AGENT_MESSAGE_SENT:"Mensagem enviada (TI)",AGENT_MESSAGE_RECEIVED:"Mensagem recebida (PC)",AGENT_MESSAGES_ACKNOWLEDGED:"Conversa visualizada / atendida",ENDPOINT_POLICY_CREATED:"Política de bloqueio criada",ENDPOINT_POLICY_UPDATED:"Política de bloqueio atualizada",ENDPOINT_POLICY_DELETED:"Política de bloqueio removida",ENDPOINT_POLICY_ENFORCED:"Bloqueio aplicado na estação",ENDPOINT_CATEGORY_CREATED:"Categoria de sites criada",ENDPOINT_CATEGORY_UPDATED:"Categoria de sites atualizada",ENDPOINT_CATEGORY_DELETED:"Categoria de sites excluída",ENDPOINT_CATEGORY_RESET:"Categoria de sites restaurada",NETWORK_DEVICE_CREATED:"Ativo de rede cadastrado",NETWORK_DEVICE_UPDATED:"Ativo de rede atualizado",NETWORK_DEVICE_DELETED:"Ativo de rede removido",NETWORK_DEVICE_PROBE_NOW:"Teste manual de ativo de rede",NETWORK_ALERT_ACKNOWLEDGED:"Alerta de ativo reconhecido",NETWORK_DISCOVERY_REQUESTED:"Varredura de rede solicitada",NETWORK_DISCOVERY_COMPLETED:"Varredura de rede concluída",UNIT_PROBE_UPDATED:"Sonda local da unidade atualizada",MACHINE_RELOCATED:"Estação movida",MACHINE_REMOVED_TO_REVOKED:"Estação movida para Revogados",MACHINE_DELETED:"Estação removida",UNIT_CREATED:"Unidade criada",UNIT_UPDATED:"Unidade editada",UNIT_DELETED:"Unidade excluída",UNIT_CORPORATE_TEMPLATE_APPLIED:"Planta empresarial (2 andares) aplicada",UNIT_LAYOUT_REORGANIZED:"Corredores da planta reorganizados",SECTOR_CREATED:"Setor criado",SECTOR_UPDATED:"Setor editado",SECTOR_DELETED:"Setor excluído",SECURITY_BLOCKED_ARBITRARY_COMMAND:"Comando livre bloqueado",SECURITY_BLOCKED_UNKNOWN_TASK:"Tarefa desconhecida bloqueada",SECURITY_BLOCKED_INSUFFICIENT_ROLE:"Ação bloqueada (RBAC)",SECURITY_BLOCKED_TASK_RESULT_SPOOF:"Spoof de tarefa bloqueado",SECURITY_BLOCKED_ACTIVE_AGENT_REBIND:"Rebind ativo bloqueado",HARDWARE_KEY_CONFLICT:"Conflito de hardware",NETWORK_DEVICE_IP_CHANGED:"IP DHCP atualizado automaticamente",ENERGY_SETTINGS_UPDATED:"Tarifa de energia atualizada",UNIT_ENERGY_SETTINGS_UPDATED:"Regime 24h/expediente da unidade atualizado",MACHINE_ENERGY_CALIBRATED:"Potência (W) da estação calibrada",MACHINE_CHASSIS_UPDATED:"Tipo de equipamento atualizado (Desktop/Notebook)",NETDEV_ENERGY_CALIBRATED:"Potência (W) do ativo calibrada",EXECUTIVE_REPORT_EXPORTED:"Relatório executivo exportado",POWER_SCHEDULE_CREATED:"Agenda de desligamento criada",POWER_SCHEDULE_UPDATED:"Agenda de desligamento atualizada",POWER_SCHEDULE_DELETED:"Agenda de desligamento removida",AGENT_POWER_SCHEDULED_SHUTDOWN:"Desligamento automático executado",AGENT_POWER_USER_DEFERRED:"Desligamento adiado pelo usuário",PRINT_QUEUE_ENTRY_DISMISSED:"Erro de fila de impressão excluído"};function ta(t){const o=String(t||"").trim();if(!o)return"Evento";if(Xt[o])return Xt[o];const x=o.toLowerCase().replace(/_/g," ");return x.charAt(0).toUpperCase()+x.slice(1)}function js(t){if(!t)return"—";const o=String(t).split(",")[0].trim().replace(/^::ffff:/i,"");return o?o==="::1"?"127.0.0.1":o:"—"}function Es(t){if(!t)return{};if(typeof t=="object"&&!Array.isArray(t))return t;if(typeof t=="string")try{const o=JSON.parse(t);return o&&typeof o=="object"?o:{}}catch{return{}}return{}}function Wt(t,o){const x=Es(t==null?void 0:t.details_json),r=[t==null?void 0:t.machine_ip,x==null?void 0:x.machine_ip,t!=null&&t.machine_id?o==null?void 0:o.get(Number(t.machine_id)):null];for(const p of r){const T=js(p);if(T&&T!=="—"&&T!=="0.0.0.0"&&T!=="127.0.0.1")return T}return null}function Fr(t){return!!(!t||t==="—"||t==="127.0.0.1"||t==="0.0.0.0"||t==="localhost"||/^10\./.test(t)||/^192\.168\./.test(t)||/^172\.(1[6-9]|2\d|3[0-1])\./.test(t))}function zr(t){return!t||t==="—"?"":t==="127.0.0.1"?"Localhost (VPS)":Fr(t)?"Rede interna":"NAT / Internet"}function Ur(t){const o=Math.max(0,Math.round(Number(t||0)));if(o<60)return`${o}s`;const x=Math.floor(o/60),r=o%60;return x<60?`${x}m ${r}s`:`${Math.floor(x/60)}h ${x%60}m`}function Ht(t=""){const o=String(t).toUpperCase();return o.startsWith("REMOTE_SESSION")||o.startsWith("REMOTE_RECORDING")||o==="REMOTE_PASSWORD_ROTATED"||o==="REMOTE_CONFIG_UPDATED"?{category:"REMOTE",color:"#0F766E",bg:"rgba(15, 118, 110, 0.12)"}:o.startsWith("SECURITY_")||o.startsWith("AUDIT_")||o.startsWith("ENDPOINT_POLICY")||o.startsWith("ENDPOINT_CATEGORY")||o.includes("FAILED")||o.includes("REVOKED")||o.includes("CONFLICT")||o.includes("ERROR")?o==="AUDIT_CHAIN_VERIFIED"||o==="AUDIT_LOG_EXPORTED"?{category:"SECURITY",color:"#0F766E",bg:"rgba(15, 118, 110, 0.11)"}:{category:"SECURITY",color:"#C81E1E",bg:"rgba(200, 30, 30, 0.10)"}:o.startsWith("REMOTE_TASK")||o.startsWith("AGENT_OTA")||o.startsWith("AGENT_POWER")||o==="MANUAL_TELEMETRY_REFRESH"||o.startsWith("AGENT_MESSAGE")?{category:"TASKS",color:"#B45309",bg:"rgba(180, 83, 9, 0.11)"}:o.startsWith("USER_")||o.startsWith("AUTH_")?{category:"USERS",color:"#2D6A4F",bg:"rgba(45, 106, 79, 0.11)"}:{category:"INFRA",color:"#475569",bg:"rgba(100, 116, 139, 0.11)"}}const Wr=new Set(["hostname","machine_hostname","machine_ip","ip_address","agentUuid","agent_uuid","machine_id","unit_id","sector_id","device_id","user_id","operator_name","task_id","session_uuid","task_code"]),Hr={reason:"Motivo",status:"Status",name:"Nome",code:"Sigla",email:"E-mail",role:"Perfil",version:"Versão",agent_version:"Versão",ip:"IP",old_ip:"IP anterior",new_ip:"Novo IP",unit_name:"Unidade",sector_name:"Setor",printer_name:"Impressora",user_name:"Usuário",pages:"Páginas",count:"Quantidade",format:"Formato",preset:"Período",shutdown_time:"Horário",path:"Ação"};function sa(t){const o=String(t||"").toLowerCase();return o?o.includes("/pending")?"verificação de tarefas":o.includes("/heartbeat")?"envio de status":o.includes("network-probe")?"sondagem de rede":o.includes("print-audit")?"auditoria de impressão":o.includes("remote-status")?"status do acesso remoto":o.includes("software")?"inventário de programas":o.replace(/^\/api/,"").replace(/^\/+/,""):""}function aa(t){const o=String(t||"").toUpperCase();return o==="ADMIN_N2"?"Administrador":o==="TECH_N1"?"Técnico":o==="VIEWER"?"Visualizador":o==="DEMO"?"Demonstração":t||""}function hs(t){const o=String(t||"").toUpperCase();return o==="COMPLETED"||o==="OK"||o==="SUCCESS"?"Concluída":o==="FAILED"||o==="ERROR"?"Falhou":o==="PENDING"||o==="QUEUED"?"Pendente":o==="RUNNING"||o==="IN_PROGRESS"?"Em execução":t||"OK"}function Gt(t,o="",x=null){var $,_,te,S;if(!t)return"—";let r=t;if(typeof t=="string")try{r=JSON.parse(t)}catch{return t.slice(0,160)}if(typeof r!="object"||r===null)return String(r);const p=String(o||"").toUpperCase();if(p==="AGENT_AUTH_FAILED"){const l=sa(r.path);return l?`Token do agente inválido ou revogado durante ${l}`:"Token do agente inválido ou revogado"}if(p==="AGENT_AUTO_ENROLLED"){const l=["Estação registrada automaticamente"];return r.agent_version&&l.push(`Agente v${r.agent_version}`),(r.unit_name||r.sector_name)&&l.push([r.unit_name,r.sector_name].filter(Boolean).join(" · ")),l.join(" · ")}if(p==="AGENT_REBOUND")return r.reason?`Identidade de hardware atualizada automaticamente (${r.reason})`:"Identidade de hardware atualizada automaticamente";if(p==="AGENT_REVOKED"||p==="MACHINE_REMOVED_TO_REVOKED")return r.reason?`Movida para Revogados · Motivo: ${r.reason}`:"Agente movido para Revogados";if(p==="AGENT_UNREVOKED")return r.reason?`Agente reativado · Motivo: ${r.reason}`:"Agente reativado pelo administrador";if(p==="MACHINE_DELETED")return r.reason?`Estação excluída · Motivo: ${r.reason}`:"Estação removida definitivamente";if(p==="MACHINE_RELOCATED"){const l=r.from_unit_name||(($=x==null?void 0:x.unitNameById)==null?void 0:$.get(Number(r.from_unit_id)))||"",y=r.from_sector_name||((_=x==null?void 0:x.sectorNameById)==null?void 0:_.get(Number(r.from_sector_id)))||"",G=r.unit_name||r.to_unit_name||((te=x==null?void 0:x.unitNameById)==null?void 0:te.get(Number(r.unit_id)))||"",I=r.sector_name||r.to_sector_name||((S=x==null?void 0:x.sectorNameById)==null?void 0:S.get(Number(r.sector_id)))||"",W=!!(l||y),Se=!!(G||I);if(W&&Se){if(l&&G&&l===G||!l&&!G||r.from_unit_id&&r.unit_id&&Number(r.from_unit_id)===Number(r.unit_id)){const ge=y||l,Y=I||G,ne=G&&y&&I?` (${G})`:"";return`${ge} → ${Y}${ne}`}const je=[l,y].filter(Boolean).join(" · "),L=[G,I].filter(Boolean).join(" · ");return`${je} → ${L}`}return Se?`Movida para ${[I,G].filter(Boolean).join(" · ")}`:"Posição atualizada na planta"}if(p==="AGENT_MESSAGE_SENT")return r.preview?`Mensagem enviada: “${String(r.preview).slice(0,90)}”`:"Mensagem enviada ao usuário da estação";if(p==="AGENT_MESSAGE_RECEIVED")return r.preview?`Resposta recebida: “${String(r.preview).slice(0,90)}”`:"Nova mensagem recebida da estação";if(p==="AGENT_MESSAGES_ACKNOWLEDGED")return"Conversa marcada como atendida";if(p==="LOGIN_SUCCESS")return r.email?`Acesso realizado por ${r.email}`:"Acesso realizado com sucesso";if(p==="LOGIN_FAILED")return r.email?`Tentativa de login recusada para ${r.email}`:"Credenciais inválidas informadas";if(p==="LOGOUT")return"Sessão encerrada pelo usuário";if(p==="USER_CREATED"||p==="USER_UPDATED"||p==="USER_DELETED"){const l=[];return(r.name||r.target_name)&&l.push(r.name||r.target_name),(r.email||r.target_email)&&l.push(r.email||r.target_email),(r.role||r.new_role)&&l.push(`Perfil: ${aa(r.role||r.new_role)}`),l.join(" · ")||"Operação de usuário registrada"}if(p==="PASSWORD_CHANGED")return r.email?`Senha atualizada (${r.email})`:"Senha da conta atualizada";if(p==="UNIT_CREATED"||p==="UNIT_UPDATED"||p==="UNIT_DELETED"){const l=[];return r.name&&l.push(r.name),r.code&&l.push(`Sigla ${r.code}`),r.sectors_count!==void 0&&l.push(`${r.sectors_count} setor(es)`),r.relocated_machines_count>0&&l.push(`${r.relocated_machines_count} estação(ões) realocada(s)`),l.join(" · ")||"Unidade atualizada"}if(p==="SECTOR_CREATED"||p==="SECTOR_UPDATED"||p==="SECTOR_DELETED"){const l=[];return r.name&&l.push(r.name),r.code&&l.push(`Sigla ${r.code}`),r.unit_name&&l.push(r.unit_name),l.join(" · ")||"Setor atualizado"}if(p==="NETWORK_DEVICE_IP_CHANGED")return`${r.name?`${r.name} · `:""}IP atualizado de ${r.old_ip||"—"} para ${r.new_ip||"—"}`;if(p==="NETWORK_DEVICE_CREATED"||p==="NETWORK_DEVICE_UPDATED"||p==="NETWORK_DEVICE_DELETED"||p==="NETWORK_DEVICE_PROBE_NOW"){const l=[];return r.name&&l.push(r.name),(r.ip_address||r.ip)&&l.push(r.ip_address||r.ip),r.unit_name&&l.push(r.unit_name),l.join(" · ")||"Operação em ativo de rede"}if(p==="NETWORK_ALERT_ACKNOWLEDGED")return r.name?`Alerta reconhecido em ${r.name}`:"Alerta de ativo reconhecido";if(p==="NETWORK_DISCOVERY_REQUESTED")return r.unit_name?`Varredura iniciada na unidade ${r.unit_name}`:"Varredura de rede iniciada";if(p==="NETWORK_DISCOVERY_COMPLETED"){const l=r.found_count??r.devices_found??r.count;return l!==void 0?`${l} equipamento(s) encontrado(s) na rede`:"Varredura concluída"}if(p==="PRINT_QUEUE_ENTRY_DISMISSED")return[r.printer_name,r.user_name?`usuário ${r.user_name}`:""].filter(Boolean).join(" · ")||"Erro removido da fila de impressão";if(p==="POWER_SCHEDULE_CREATED"||p==="POWER_SCHEDULE_UPDATED"||p==="POWER_SCHEDULE_DELETED"){const l=[];return r.name&&l.push(r.name),r.shutdown_time&&l.push(`às ${r.shutdown_time}`),l.join(" · ")||"Agenda de desligamento atualizada"}if(p==="AGENT_POWER_USER_DEFERRED")return r.defer_minutes?`Adiado por ${r.defer_minutes} min pelo usuário`:"Desligamento adiado pelo usuário";if(p==="AGENT_POWER_SCHEDULED_SHUTDOWN")return r.schedule_name?`Executado pela agenda “${r.schedule_name}”`:"Desligamento automático executado";if(p==="ENERGY_SETTINGS_UPDATED")return r.tariff_brl!==void 0?`Tarifa definida em R$ ${Number(r.tariff_brl).toFixed(4)}/kWh`:"Parâmetros de tarifa atualizados";if(p==="UNIT_ENERGY_SETTINGS_UPDATED")return r.is_24h?"Regime alterado para 24h":"Horário de expediente atualizado";if(p==="MACHINE_ENERGY_CALIBRATED")return r.watts?`Potência ajustada para ${r.watts} W`:"Consumo estimado calibrado";if(p.startsWith("ENDPOINT_POLICY_")||p.startsWith("ENDPOINT_CATEGORY_"))return r.name||r.label||"Regra atualizada";if(p==="EXECUTIVE_REPORT_EXPORTED"){const l=["Relatório executivo"];return r.format&&l.push(String(r.format).toUpperCase()),r.preset&&l.push(`Período ${r.preset}`),l.join(" · ")}if(p==="REMOTE_SESSION_STARTED"){const l=[];return r.rustdesk_id&&l.push(`RustDesk ID ${r.rustdesk_id}`),r.reason?l.push(`Motivo: ${r.reason}`):l.push("Acesso remoto desassistido"),(r.unit_name||r.sector_name)&&l.push([r.unit_name,r.sector_name].filter(Boolean).join(" · ")),r.session_uuid&&l.push(`Sessão ${String(r.session_uuid).slice(0,8)}`),l.join(" · ")}if(p==="REMOTE_SESSION_ENDED"){const l=[];return r.duration_seconds!==void 0&&r.duration_seconds!==null&&l.push(`Duração: ${Ur(r.duration_seconds)}`),r.ended_by==="RUSTDESK_CLOSED"?l.push("Encerrado ao fechar RustDesk"):r.ended_by==="DASHBOARD_OPERATOR"&&l.push("Encerrado pelo painel"),r.password_rotation_requested&&l.push("Rotação de senha solicitada"),(r.unit_name||r.sector_name)&&l.push([r.unit_name,r.sector_name].filter(Boolean).join(" · ")),l.join(" · ")||"Sessão remota encerrada"}if(p==="REMOTE_PASSWORD_ROTATED"){const l=[];return l.push(r.rotation_reason==="POST_SESSION"?"Nova senha aplicada após encerramento da sessão":"Nova senha criptografada aplicada na estação"),r.rustdesk_id&&l.push(`RustDesk ID ${r.rustdesk_id}`),(r.unit_name||r.sector_name)&&l.push([r.unit_name,r.sector_name].filter(Boolean).join(" · ")),(Number(r.unattended_ready)===1||r.unattended_ready===!0)&&l.push("Acesso desassistido pronto"),l.join(" · ")}if(p==="REMOTE_CONFIG_UPDATED"){const l=[];return r.server_host&&l.push(`Servidor ${r.server_host}`),r.default_access_mode&&l.push(`Modo: ${r.default_access_mode==="UNATTENDED"?"Desassistido":r.default_access_mode}`),r.recording_enabled!==void 0&&l.push(Number(r.recording_enabled)||r.recording_enabled===!0?`Gravação ativa (${r.recording_retention_days||30}d)`:"Gravação desativada"),l.push(Number(r.is_enabled)||r.is_enabled===!0?"Acesso ativo":"Acesso desativado"),l.join(" · ")}if(p==="REMOTE_RECORDING_VIEWED"){const l=["Reprodução auditada no player"];return r.session_operator_name&&l.push(`Sessão de ${r.session_operator_name}`),r.frame_count&&l.push(`${r.frame_count} quadro(s)`),r.session_uuid&&l.push(`Sessão ${String(r.session_uuid).slice(0,8)}`),l.join(" · ")}if(p==="REMOTE_RECORDING_EXPORTED"){const l=[`Exportação ${String(r.format||"webm").toUpperCase()}`];return r.frame_count&&l.push(`${r.frame_count} quadro(s)`),r.session_uuid&&l.push(`Sessão ${String(r.session_uuid).slice(0,8)}`),l.join(" · ")}if(p==="REMOTE_RECORDING_VERIFIED"){const y=[r.valid===!0||Number(r.valid)===1?"Selo SHA-256 + AES-256-GCM íntegro":"Divergência de integridade detectada"];return r.total_frames&&y.push(`${r.verified_frames||0}/${r.total_frames} quadros`),r.session_uuid&&y.push(`Sessão ${String(r.session_uuid).slice(0,8)}`),y.join(" · ")}if(p==="SECURITY_RECORDING_POLICY_WEAKENED")return r.summary?`Alerta anti-sabotagem: ${r.summary}`:Array.isArray(r.changes)&&r.changes.length>0?`Alerta anti-sabotagem: ${r.changes.map(l=>`${l.label||l.field}: ${l.before} → ${l.after}`).join(" | ")}`:"Alerta anti-sabotagem: redução de controle de auditoria remota";if(p==="AUDIT_CHAIN_VERIFIED"){const y=r.valid===!0||Number(r.valid)===1?`Cadeia HMAC-SHA-256 íntegra (${r.total_checked||0} registro(s) selado(s))`:`Quebra detectada no registro #${r.first_broken_id||"?"}`;return r.chain_head_hash?`${y} · Selo ${String(r.chain_head_hash).slice(0,14)}…`:y}if(p==="AUDIT_LOG_EXPORTED"){const y=[`Exportação forense ${String(r.format||"csv").toUpperCase()}`,`${r.row_count||0} registro(s)`];return r.export_sha256&&y.push(`SHA-256 ${String(r.export_sha256).slice(0,14)}…`),y.join(" · ")}if(p==="REMOTE_RECORDING_RECOMPRESS_TRIGGERED"){const l=Number(r.pending_frames_count||0),y=Number(r.pending_frames_mb||0).toFixed(1);return`Compactação MP4 H.264 sob demanda · ${l} vídeo(s) pendente(s) (${y} MB em quadros brutos)`}if(p==="REMOTE_RECORDING_PURGED")return`${r.reason==="STORAGE_QUOTA_FIFO"?"Limite de armazenamento (FIFO)":"Prazo de retenção vencido"} · Metadados e selo SHA-256 preservados${r.session_uuid?` · Sessão ${String(r.session_uuid).slice(0,8)}`:""}`;if(r.task_title&&r.output_summary)return`${r.task_title} (${hs(r.status)}): ${String(r.output_summary).slice(0,140)}`;if(r.task_title)return`${r.task_title}${r.status?` (${hs(r.status)})`:""}`;const T=Object.entries(r).filter(([l,y])=>!Wr.has(l)&&y!==null&&y!==void 0&&y!=="").slice(0,3).map(([l,y])=>{const G=Hr[l]||l.replace(/_/g," ").replace(/^\w/,W=>W.toUpperCase());let I;return typeof y=="boolean"?I=y?"Sim":"Não":l==="path"?I=sa(y):l==="role"?I=aa(y):l==="status"?I=hs(y):typeof y=="object"?I=JSON.stringify(y):I=String(y),`${G}: ${I}`});return T.length>0?T.join(" · "):"—"}function Yr({token:t,units:o=[],allMachines:x=[],alerts:r=[],networkAlerts:p=[],currentUser:T,latestAuditEvent:$=null,auditTargetRequest:_=null,onConsumeAuditTarget:te=null,initialTab:S=null,onConsumeInitialTab:l=null,energySyncNonce:y=0,unseenAlertsCount:G=0,onMarkAlertsSeen:I,onOpenMachineInMap:W,onOpenEnergySettings:Se,onOpenPowerSchedules:P,onRefreshFleet:je}){var Is;const L=(T==null?void 0:T.role)==="ADMIN_N2",ge=(T==null?void 0:T.role)==="DEMO",[Y,ne]=m.useState(()=>L&&(_!=null&&_.machineId)?"AUDIT":"ALERTS"),[xe,A]=m.useState(""),[b,se]=m.useState("ALL"),[J,me]=m.useState("OPEN"),[Ee,Ne]=m.useState("ALL"),[fe,be]=m.useState("ALL"),[q,ae]=m.useState("ALL"),[ee,pe]=m.useState(()=>{try{return window.localStorage.getItem("pulso_alerts_view_mode")||"GROUPED"}catch{return"GROUPED"}}),[g,Ze]=m.useState({});m.useEffect(()=>{try{window.localStorage.setItem("pulso_alerts_view_mode",ee)}catch{}},[ee]),m.useEffect(()=>{if(S){if(S==="REPORTS"&&ge){l==null||l();return}if(S==="AUDIT"&&!L){l==null||l();return}ne(S),l==null||l()}},[S,ge,L,l]);const[le,ce]=m.useState([]),[z,He]=m.useState(0),[ve,d]=m.useState(!1),[w,ie]=m.useState(null),[K,Ge]=m.useState(0),[we,Tt]=m.useState(!1),[Dt,Le]=m.useState(!1),[lt,et]=m.useState(""),[Ie,tt]=m.useState(""),[Pe,ft]=m.useState(""),[re,st]=m.useState("ALL"),[X,Oe]=m.useState(()=>L&&(_!=null&&_.machineId)?String(_.machineId):"ALL"),[Be,s]=m.useState(()=>L&&(_!=null&&_.machineId)?_:null),[u,v]=m.useState([]),[N,C]=m.useState("ALL"),[O,R]=m.useState(""),[B,Q]=m.useState(""),[Ae,_e]=m.useState("ALL"),[Me,qe]=m.useState(!1),[$e,at]=m.useState(null),[Ve,bt]=m.useState(!1),[_t,rt]=m.useState(""),[na,kt]=m.useState(!1),[Jt,vs]=m.useState(!1),[As,dt]=m.useState(""),[$s,jt]=m.useState([]),[ws,Rs]=m.useState(null),ot=1e4,Cs=Math.max(z,le.length),Zt=Math.min(Cs,ot),Lt=m.useRef(0),Et=m.useRef(new Set),es=m.useRef(null),Ts=100,Nt=m.useCallback(a=>{if(!a||a==="ALL")return{userId:null,actorEmail:""};if(a.startsWith("id:")){const i=Number(a.slice(3));return{userId:Number.isFinite(i)&&i>0?i:null,actorEmail:""}}return a.startsWith("email:")?{userId:null,actorEmail:a.slice(6).trim().toLowerCase()}:{userId:null,actorEmail:""}},[]),la=m.useCallback(a=>{if(_e(a),a==="ALL"){R(""),Q("");return}const i=new Date,n=k=>`${k.getFullYear()}-${String(k.getMonth()+1).padStart(2,"0")}-${String(k.getDate()).padStart(2,"0")}`,c=n(i),j=new Date(i);a==="7D"?j.setDate(j.getDate()-6):a==="30D"&&j.setDate(j.getDate()-29),R(n(j)),Q(c)},[]),ts=m.useCallback(async()=>{if(!(!t||!L))try{const a=await De.getAuditActors(t);Array.isArray(a==null?void 0:a.actors)&&v(gt(a.actors,i=>i.name))}catch{}},[t,L]);m.useEffect(()=>{L&&ts()},[L,ts]),m.useEffect(()=>{!L||!(_!=null&&_.machineId)||(ne("AUDIT"),Oe(String(_.machineId)),s(_),C("ALL"),R(""),Q(""),_e("ALL"),st("ALL"),tt(""),ft(""),te==null||te())},[L,_,te]);const da=m.useMemo(()=>{const a=new Map;for(const n of o||[])n!=null&&n.id&&a.set(Number(n.id),E(n.name||`Unidade #${n.id}`));const i=new Map;for(const n of x||[]){if(!(n!=null&&n.id))continue;const c=a.get(Number(n.unit_id))||E(n.unit_name||"Sem unidade");i.has(c)||i.set(c,[]),i.get(c).push(n)}return Array.from(i.entries()).sort(([n],[c])=>Kt(n,c)).map(([n,c])=>({unitName:n,machines:gt(c,j=>j.hostname||"")}))},[o,x]),he=m.useMemo(()=>{if(X==="ALL")return null;const a=Number(X),i=(x||[]).find(n=>Number(n.id)===a);return i||(Be&&Number(Be.machineId)===a?{id:a,hostname:Be.hostname||`Estação #${a}`,ip_address:Be.ipAddress||"",unit_name:Be.unitName||"",sector_name:Be.sectorName||""}:{id:a,hostname:`Estação #${a}`,ip_address:"",unit_name:"",sector_name:""})},[X,x,Be]),ss=m.useMemo(()=>X==="ALL"?null:(x||[]).find(a=>Number(a.id)===Number(X)&&!Number(a.is_revoked))||null,[X,x]),ca=!!(he&&Number(he.is_revoked)),as=m.useCallback((a,i)=>{const n=x||[];let c=a!=null&&a.machine_id&&n.find(F=>Number(F.id)===Number(a.machine_id))||null;if(!c&&i&&i!=="—"){const F=String(i).trim().toLowerCase();c=n.find(f=>!Number(f.is_revoked)&&String(f.hostname||"").trim().toLowerCase()===F)||n.find(f=>String(f.hostname||"").trim().toLowerCase()===F)||null}const j=!!(c&&Number(c.is_revoked));return{machine:c,isActive:!!(c&&!j),isRevoked:j}},[x]),ma=m.useCallback((a,i)=>{var n;dt(""),a!=null&&a.machine_id?(Oe(String(a.machine_id)),s({machineId:Number(a.machine_id),hostname:i&&i!=="—"?i:`Estação #${a.machine_id}`})):i&&i!=="—"&&(Oe("ALL"),s(null),tt(i)),(n=es.current)==null||n.scrollIntoView({behavior:"smooth",block:"nearest"})},[]),pa=m.useCallback((a,i)=>{var F;const{machine:n,isActive:c,isRevoked:j}=as(a,i);if(c&&W){dt(""),W(n);return}const k=E(i||`Estação #${(a==null?void 0:a.machine_id)||""}`);dt(j?`A estação ${k} está em Inventário → Revogados (oculta do Mapa 3D). Exibindo os logs dela abaixo.`:`A estação ${k} não está mais cadastrada no painel. Exibindo os logs históricos abaixo.`),a!=null&&a.machine_id?(Oe(String(a.machine_id)),s({machineId:Number(a.machine_id),hostname:k})):i&&i!=="—"&&(Oe("ALL"),s(null),tt(i)),(F=es.current)==null||F.scrollIntoView({behavior:"smooth",block:"nearest"})},[as,W]);m.useEffect(()=>{const a=setTimeout(()=>{ft(Ie.trim())},220);return()=>clearTimeout(a)},[Ie]);const ct=m.useMemo(()=>{const a=new Map;for(const i of x||[])i!=null&&i.id&&(i!=null&&i.ip_address)&&a.set(Number(i.id),i.ip_address);return a},[x]),It=m.useMemo(()=>{const a=new Map,i=new Map;for(const n of o||[]){n!=null&&n.id&&(n!=null&&n.name)&&a.set(Number(n.id),n.name);for(const c of(n==null?void 0:n.sectors)||[])c!=null&&c.id&&(c!=null&&c.name)&&i.set(Number(c.id),c.name)}return{unitNameById:a,sectorNameById:i}},[o]),it=T!=null&&T.id?`rmm.lastSeenAuditId.${T.id}`:"rmm.lastSeenAuditId.anon",[Fe,Pt]=m.useState(()=>{try{const a=window.localStorage.getItem(it),i=Number(a);return Number.isFinite(i)&&i>0?i:null}catch{return null}});m.useEffect(()=>{try{const a=window.localStorage.getItem(it),i=Number(a);Pt(Number.isFinite(i)&&i>0?i:null),jt([])}catch{Pt(null),jt([])}},[it]);const Ke=m.useMemo(()=>{const a=le.reduce((i,n)=>Math.max(i,Number(n.id||0)),0);return Math.max(a,Number(K||0))},[le,K]);m.useEffect(()=>{if(!(!L||Ke<=0)&&Fe===null){Pt(Ke),jt([]);try{window.localStorage.setItem(it,String(Ke))}catch{}}},[L,Ke,Fe,it]),m.useEffect(()=>{if(!(!L||Y!=="AUDIT"||Ke<=0)&&(jt([]),Fe===null||Ke>Fe)){Pt(Ke);try{window.localStorage.setItem(it,String(Ke))}catch{}}},[L,Y,Ke,Fe,it]);const Ds=m.useMemo(()=>{if(!L||Y==="AUDIT"||Fe===null)return 0;const a=new Set;for(const i of $s)Number(i)>Fe&&a.add(Number(i));if(re==="ALL"&&!Pe&&X==="ALL")for(const i of le){const n=Number(i.id||0);n>Fe&&a.add(n)}return a.size>0?a.size:K>Fe?1:0},[L,Y,Fe,$s,le,re,Pe,X,K]);m.useEffect(()=>{Y==="ALERTS"&&G>0&&I&&I()},[Y,G,I]);const ze=m.useCallback(async({silent:a=!1,append:i=!1,offset:n=0}={})=>{if(!t||!L)return;const c=++Lt.current;i?Le(!0):a||Tt(!0),et("");try{const j=X!=="ALL"?Number(X):null,{userId:k,actorEmail:F}=Nt(N),f=await De.getAuditLogs(t,{category:re,q:Pe,machineId:Number.isFinite(j)&&j>0?j:null,userId:k,actorEmail:F,dateFrom:O,dateTo:B,limit:Ts,offset:n});if(c!==Lt.current)return;const V=Array.isArray(f==null?void 0:f.logs)?f.logs:[],H=typeof(f==null?void 0:f.total)=="number"?f.total:V.length;i?ce(M=>{const Z=new Set(M.map(Xe=>Number(Xe.id))),ye=[...M,...V.filter(Xe=>!Z.has(Number(Xe.id)))];return d(ye.length<H),ye}):a&&n===0?ce(M=>{const Z=new Set(V.map(is=>Number(is.id))),ye=M.filter(is=>!Z.has(Number(is.id))),Xe=[...V,...ye];return d(Xe.length<H),Xe}):(ce(V),d(!!((f==null?void 0:f.has_more)??V.length<H))),He(H),f!=null&&f.category_counts&&ie(f.category_counts);const ue=Number((f==null?void 0:f.latest_global_id)||0);ue>0&&Ge(M=>Math.max(M,ue))}catch(j){c===Lt.current&&et((j==null?void 0:j.message)||"Não foi possível carregar a trilha de auditoria.")}finally{c===Lt.current&&(i?Le(!1):a||Tt(!1))}},[t,L,re,Pe,X,N,O,B,Nt]);m.useEffect(()=>{L&&ze({silent:!1,append:!1,offset:0})},[L,ze]),m.useEffect(()=>{if(!L||Y!=="AUDIT")return;const a=setInterval(()=>{ze({silent:!0,append:!1,offset:0})},1e4);return()=>clearInterval(a)},[L,Y,ze]),m.useEffect(()=>{if(!L||!$||!$.id)return;const a=Number($.id);if(!a)return;Ge(M=>Math.max(M,a));const i=X!=="ALL"?Number(X):null,{userId:n,actorEmail:c}=Nt(N),j=new Date($.created_at||Date.now()),k=Number.isNaN(j.getTime())?"":`${j.getFullYear()}-${String(j.getMonth()+1).padStart(2,"0")}-${String(j.getDate()).padStart(2,"0")}`,F=(!i||Number($.machine_id)===i)&&(!n||Number($.user_id)===n)&&(!c||String($.user_email||$.actor_email||"").toLowerCase()===c)&&(!O||k&&k>=O)&&(!B||k&&k<=B);if(!Et.current.has(a)){if(Et.current.add(a),Et.current.size>500){const M=Et.current.values().next().value;Et.current.delete(M)}if(Y!=="AUDIT"&&jt(M=>M.includes(a)?M:[...M,a]),F){const M=Ht($.action_type).category;ie(Z=>{if(!Z)return Z;const ye={...Z,ALL:Number(Z.ALL||0)+1};return M==="REMOTE"?(ye.REMOTE=Number(Z.REMOTE||0)+1,ye.TASKS=Number(Z.TASKS||0)+1):ye[M]!==void 0&&(ye[M]=Number(Z[M]||0)+1),ye})}}if(!F)return;const V=Ht($.action_type);if(!(re==="ALL"||(re==="TASKS"?V.category==="TASKS"||V.category==="REMOTE":V.category===re)))return;const ue=Pe.toLowerCase();if(ue){const M=Wt($,ct),Z=typeof $.details_json=="string"?$.details_json:JSON.stringify($.details_json||{});if(![$.action_type,Xt[$.action_type]||"",$.user_name,$.user_email,$.machine_hostname,M,$.ip_address,Gt($.details_json,$.action_type,It),Z].map(Xe=>E(String(Xe||"")).toLowerCase()).join(" ").includes(ue))return}ce(M=>M.some(Z=>Number(Z.id)===a)?M:(He(Z=>Z+1),[$,...M]))},[L,$,Y,re,Pe,X,N,O,B,Nt,ct]);const ks=m.useMemo(()=>{const a=Date.now(),i=x.map(c=>{const j=c.health_status==="OFFLINE",k=c.last_seen_at?Math.max(0,Math.floor((a-new Date(c.last_seen_at).getTime())/1e3)):0,F=Math.max(0,Math.floor(Number(c.idle_seconds||0))),f=j?k:F;if(f<86400||r.some(ue=>Number(ue.machine_id)===Number(c.id)&&ue.metric_name==="INACTIVITY_24H"&&ue.status!=="RESOLVED"))return null;const H=j?c.last_seen_at||new Date(Math.floor(a/36e5)*36e5).toISOString():new Date(Math.floor((a-F*1e3)/36e5)*36e5).toISOString();return{id:`live-inact-${c.id}`,machine_id:c.id,unit_id:c.unit_id,hostname:c.hostname,unit_name:c.unit_name||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"OPEN",message:j?`Estação sem comunicação há mais de 24h (${Math.floor(f/3600)}h).`:`Estação ligada sem interação há mais de 24h (${Math.floor(f/3600)}h).`,created_at:H}}).filter(Boolean),n=(p||[]).map(c=>({id:`net-${c.id}`,machine_id:null,network_device_id:c.device_id,unit_id:c.unit_id,hostname:`${c.device_name||"Ativo de Rede"} (${c.device_ip||"LAN"})`,unit_name:c.unit_name||"",severity:c.severity==="OFFLINE"?"CRITICAL":c.severity||"WARNING",metric_name:c.alert_type||"NETWORK_DEVICE",status:c.status||"OPEN",message:c.message,created_at:c.opened_at||new Date().toISOString(),external_ticket_id:c.external_ticket_id||null,device_type:c.device_type||null,is_network_device:!0}));return[...i,...n,...r]},[x,r,p]),yt=m.useMemo(()=>{const a=xe.trim().toLowerCase();return ks.filter(i=>{if(q!=="ALL"){const n=x.find(j=>Number(j.id)===Number(i.machine_id)),c=i.unit_id||(n==null?void 0:n.unit_id);if(Number(c)!==Number(q))return!1}return!(a&&![i.hostname,i.unit_name,i.message,i.metric_name,Rt(i.metric_name),i.status].map(c=>E(String(c||"")).toLowerCase()).join(" ").includes(a))})},[ks,q,xe,x]),Ue=m.useMemo(()=>{let a=0,i=0,n=0,c=0,j=0,k=0,F=0,f=0,V=0,H=0,ue=0;for(const M of yt){const Z=_s(M);(J==="ALL"||J==="OPEN"&&M.status!=="RESOLVED"||J==="RESOLVED"&&M.status==="RESOLVED")&&(Z==="PRINTERS"?H+=1:Z==="NETWORK"?ue+=1:V+=1),M.status==="RESOLVED"?j+=1:(a+=1,M.severity==="CRITICAL"?i+=1:n+=1,M.metric_name==="INACTIVITY_24H"&&(c+=1),Z==="PRINTERS"?F+=1:Z==="NETWORK"?f+=1:k+=1)}return{open:a,critical:i,warning:n,inactivity:c,resolved:j,computers:k,printers:F,network:f,catComputers:V,catPrinters:H,catNetwork:ue,total:yt.length}},[yt,J]),mt=m.useMemo(()=>yt.filter(a=>!(b!=="ALL"&&a.severity!==b||J==="OPEN"&&a.status==="RESOLVED"||J==="RESOLVED"&&a.status!=="RESOLVED"||Ee==="INACTIVITY_24H"&&a.metric_name!=="INACTIVITY_24H"||fe!=="ALL"&&_s(a)!==fe)),[yt,b,J,Ee,fe]),rs=m.useMemo(()=>{const a=new Map;for(const n of mt){const c=n.machine_id?`m:${Number(n.machine_id)}`:n.network_device_id?`nd:${Number(n.network_device_id)}`:`h:${String(n.hostname||n.id)}`;a.has(c)||a.set(c,{key:c,machine_id:n.machine_id||null,is_network_device:!!n.is_network_device,hostname:n.hostname||`PC #${n.machine_id}`,unit_name:n.unit_name||"",items:[],openCount:0,criticalCount:0,latestAt:0,topSeverity:"WARNING",latestItem:n});const j=a.get(c);j.items.push(n);const k=Date.parse(n.triggered_at||n.created_at||"")||0;k>=j.latestAt&&(j.latestAt=k,j.latestItem=n),n.status!=="RESOLVED"?(j.openCount+=1,n.severity==="CRITICAL"&&(j.criticalCount+=1,j.topSeverity="CRITICAL")):j.openCount===0&&n.severity==="CRITICAL"&&(j.topSeverity="CRITICAL")}return[...a.values()].map(n=>({...n,isOnlyInactivity:n.items.every(c=>c.metric_name==="INACTIVITY_24H"),items:[...n.items].sort((c,j)=>(Date.parse(j.triggered_at||j.created_at||"")||0)-(Date.parse(c.triggered_at||c.created_at||"")||0))})).sort((n,c)=>c.criticalCount>0!=n.criticalCount>0?c.criticalCount>0?1:-1:c.openCount>0!=n.openCount>0?c.openCount>0?1:-1:n.isOnlyInactivity!==c.isOnlyInactivity?n.isOnlyInactivity?1:-1:n.isOnlyInactivity&&c.isOnlyInactivity?Kt(n.hostname,c.hostname):c.latestAt!==n.latestAt?c.latestAt-n.latestAt:Kt(n.hostname,c.hostname))},[mt]),ua=!!xe.trim()||b!=="ALL"||J!=="OPEN"||q!=="ALL"||Ee!=="ALL"||fe!=="ALL",ha=()=>{A(""),se("ALL"),me("OPEN"),ae("ALL"),Ne("ALL"),be("ALL")},os=m.useMemo(()=>le.filter(a=>a.action_type==="AGENT_AUTH_FAILED").length,[le]),Te=m.useMemo(()=>{const a=Ie.trim().toLowerCase(),i=X!=="ALL"?Number(X):null;return le.filter(n=>{if(Jt&&re==="ALL"&&n.action_type==="AGENT_AUTH_FAILED"||i&&Number(n.machine_id)!==i)return!1;const c=Ht(n.action_type);if(re!=="ALL"){if(re==="TASKS"){if(c.category!=="TASKS"&&c.category!=="REMOTE")return!1}else if(c.category!==re)return!1}if(a){const j=Wt(n,ct),k=typeof n.details_json=="string"?n.details_json:JSON.stringify(n.details_json||{});if(![n.action_type,Xt[n.action_type]||"",n.user_name,n.user_email,n.machine_hostname,j,n.ip_address,Gt(n.details_json,n.action_type,It),k].map(f=>E(String(f||"")).toLowerCase()).join(" ").includes(a))return!1}return!0})},[le,re,Ie,X,ct,Jt]);async function xa(){if(!(!t||!L||Me)){qe(!0),et("");try{const a=await De.verifyAuditChain(t);at((a==null?void 0:a.verification)||null),ze({silent:!0,append:!1,offset:0})}catch(a){at({valid:!1,broken_reason:(a==null?void 0:a.message)||"Erro ao verificar a cadeia criptográfica de auditoria."})}finally{qe(!1)}}}async function ga(){if(!(!t||!L||Ve)){bt(!0),et(""),rt("");try{const a=X!=="ALL"?Number(X):null,{userId:i,actorEmail:n}=Nt(N),{blob:c,filename:j,sha256:k}=await De.exportAuditLogsCsv(t,{category:re,q:Pe,machineId:Number.isFinite(a)&&a>0?a:null,userId:i,actorEmail:n,dateFrom:O,dateTo:B}),F=window.URL.createObjectURL(c),f=document.createElement("a");f.href=F,f.download=j,document.body.appendChild(f),f.click(),f.remove(),setTimeout(()=>window.URL.revokeObjectURL(F),4e3),rt(k?`CSV forense baixado e auditado · SHA-256: ${k.slice(0,18)}…`:"CSV forense baixado e auditado."),setTimeout(()=>rt(""),7e3),ze({silent:!0,append:!1,offset:0})}catch(a){et((a==null?void 0:a.message)||"Falha ao exportar CSV forense.")}finally{bt(!1)}}}async function fa(){if(!t||!L||Te.length===0)return;const a=f=>String(f??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");let i=$e;if(!i)try{const f=await De.verifyAuditChain(t);i=(f==null?void 0:f.verification)||null,i&&at(i)}catch{}const n=[];if(he&&n.push(`Estação: ${E(he.hostname)}`),N!=="ALL"){const f=u.find(V=>V.key===N);f&&n.push(`Operador: ${E(f.name)}`)}(O||B)&&n.push(`Período: ${O||"Início"} até ${B||"Hoje"}`),re!=="ALL"&&n.push(`Categoria: ${re}`),Ie.trim()&&n.push(`Busca: "${Ie.trim()}"`);const c=Te.map(f=>{const V=Es(f.details_json),H=Wt(f,ct),ue=f.machine_hostname||(V==null?void 0:V.hostname)||"—",M=E(f.user_name||f.actor_name||(V==null?void 0:V.operator_name)||"Sistema / Agente"),Z=ta(f.action_type),ye=E(Gt(f.details_json,f.action_type,It));return`<tr>
          <td class="mono">${a(Ct(f.created_at))}</td>
          <td><strong>${a(Z)}</strong></td>
          <td>${a(M)}${f.user_email?`<div class="sub">${a(f.user_email)}</div>`:""}</td>
          <td class="mono">${a(ue)}${H?`<div class="sub">LAN ${a(H)}</div>`:""}</td>
          <td class="mono">${a(js(f.ip_address))}</td>
          <td>${a(ye)}</td>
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
        <div><strong>Emitido em:</strong> ${a(new Date().toLocaleString("pt-BR"))} · <strong>Por:</strong> ${a((T==null?void 0:T.name)||(T==null?void 0:T.email)||"Admin N2")}</div>
        <div><strong>Filtros aplicados:</strong> ${a(n.length?n.join(" · "):"Todos os registros")} · <strong>Exibidos:</strong> ${Te.length} de ${Math.max(z,Te.length)}</div>
      </div>
      <div class="seal">
        Cadeia Criptográfica HMAC-SHA-256: ${i?i.valid?"ÍNTEGRA":"ALERTA DE QUEBRA":"N/A"}
        ${i!=null&&i.total_checked?` · ${i.total_checked} registros selados verificados`:""}
        ${i!=null&&i.chain_head_hash?` · Head SHA-256: ${a(i.chain_head_hash)}`:""}
      </div>
      <table>
        <thead><tr><th>Data / Hora</th><th>Evento</th><th>Operador</th><th>Estação / LAN</th><th>Origem (WAN)</th><th>Detalhes</th></tr></thead>
        <tbody>${c}</tbody>
      </table>
      </body></html>`,k=window.open("","_blank","width=1100,height=780");k&&(k.document.open(),k.document.write(j),k.document.close(),setTimeout(()=>{try{k.focus(),k.print()}catch{}},250));const F=X!=="ALL"?Number(X):null;await De.auditReportPrint(t,{machine_id:Number.isFinite(F)&&F>0?F:null,row_count:Te.length,chain_head_hash:(i==null?void 0:i.chain_head_hash)||null,filters:{category:re,machine_id:F,actor:N,date_from:O||null,date_to:B||null,q:Ie.trim()||null}}).catch(()=>{}),ze({silent:!0,append:!1,offset:0})}function Ls(a){const i=x.find(n=>Number(n.id)===Number(a.machine_id));i&&(W==null||W(i))}return e.jsxs(hr,{children:[e.jsxs(xr,{children:[e.jsxs("div",{children:[e.jsx("h1",{children:"Monitoramento e auditoria"}),e.jsx("p",{children:"Acompanhamento de incidentes da frota e trilha auditável de ações remotas, acessos e segurança."})]}),e.jsx("div",{style:{display:"inline-flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:e.jsxs(nt,{type:"button",onClick:()=>{je==null||je(),L&&(ze(),ts())},children:[e.jsx(ys,{size:14}),e.jsx("span",{children:"Atualizar"})]})})]}),e.jsxs(gr,{children:[e.jsxs(zt,{type:"button","data-monitoring-tab":"ALERTS",$active:Y==="ALERTS",onClick:()=>ne("ALERTS"),children:[e.jsx("span",{children:"Alertas da frota"}),G>0&&e.jsx("span",{className:"t-badge","data-alerts-unseen-badge":"true",children:G})]}),e.jsxs(zt,{type:"button","data-monitoring-tab":"ENERGY",$active:Y==="ENERGY",onClick:()=>ne("ENERGY"),children:[e.jsx(Qt,{size:13}),e.jsx("span",{children:"Consumo de Energia"})]}),!ge&&e.jsxs(zt,{type:"button","data-monitoring-tab":"REPORTS",$active:Y==="REPORTS",onClick:()=>ne("REPORTS"),children:[e.jsx(bs,{size:13}),e.jsx("span",{children:"Relatórios"})]}),L&&e.jsxs(zt,{type:"button","data-monitoring-tab":"AUDIT",$active:Y==="AUDIT",onClick:()=>ne("AUDIT"),children:[e.jsx("span",{children:"Trilha de auditoria"}),Ds>0&&e.jsx("span",{className:"t-badge","data-audit-unseen-badge":"true",children:Ds})]})]}),Y==="REPORTS"&&!ge?e.jsx(ur,{token:t,units:o}):Y==="ENERGY"?e.jsx(Xa,{token:t,units:o,currentUser:T,energySyncNonce:y,onOpenMachineInMap:a=>{const i=x.find(n=>Number(n.id)===Number(a));i&&W&&W(i)},onOpenEnergySettings:Se,onOpenPowerSchedules:P}):Y==="ALERTS"?e.jsxs(e.Fragment,{children:[e.jsxs(fr,{"aria-label":"Resumo operacional de alertas",children:[e.jsxs(Ut,{type:"button",$color:"#B45309",$active:J==="OPEN"&&b==="ALL"&&Ee==="ALL",onClick:()=>{me("OPEN"),se("ALL"),Ne("ALL")},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Alertas ativos"]}),e.jsx("span",{className:"k-val",children:Ue.open}),e.jsx("span",{className:"k-sub",children:"abertos agora"})]}),e.jsxs(Ut,{type:"button",$color:"#C81E1E",$active:J==="OPEN"&&b==="CRITICAL"&&Ee==="ALL",onClick:()=>{J==="OPEN"&&b==="CRITICAL"&&Ee==="ALL"?(me("OPEN"),se("ALL")):(me("OPEN"),se("CRITICAL"),Ne("ALL"))},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Críticos abertos"]}),e.jsx("span",{className:"k-val",children:Ue.critical}),e.jsx("span",{className:"k-sub",children:"ação imediata"})]}),e.jsxs(Ut,{type:"button",$color:"#B45309",$active:Ee==="INACTIVITY_24H",onClick:()=>{Ee==="INACTIVITY_24H"?(Ne("ALL"),me("OPEN")):(me("OPEN"),se("ALL"),Ne("INACTIVITY_24H"))},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Inatividade >24h"]}),e.jsx("span",{className:"k-val",children:Ue.inactivity}),e.jsx("span",{className:"k-sub",children:"sem uso recente"})]}),e.jsxs(Ut,{type:"button",$color:"#2D6A4F",$active:J==="RESOLVED",onClick:()=>{J==="RESOLVED"?me("OPEN"):(me("RESOLVED"),se("ALL"),Ne("ALL"))},children:[e.jsxs("span",{className:"k-label",children:[e.jsx("span",{className:"k-dot"}),"Resolvidos"]}),e.jsx("span",{className:"k-val",children:Ue.resolved}),e.jsx("span",{className:"k-sub",children:"histórico concluído"})]})]}),e.jsxs(Nr,{"aria-label":"Filtros rápidos de alertas",children:[e.jsxs("div",{className:"aq-group",role:"group","aria-label":"Filtrar por situação",children:[e.jsxs(xt,{type:"button",$active:J==="OPEN",onClick:()=>me("OPEN"),children:[e.jsx("span",{children:"Abertos"}),e.jsx("span",{className:"aq-cnt",children:Ue.open})]}),e.jsxs(xt,{type:"button",$active:J==="RESOLVED",onClick:()=>{me("RESOLVED"),Ne("ALL")},children:[e.jsx("span",{children:"Resolvidos"}),e.jsx("span",{className:"aq-cnt",children:Ue.resolved})]}),e.jsxs(xt,{type:"button",$active:J==="ALL",onClick:()=>{me("ALL"),Ne("ALL")},children:[e.jsx("span",{children:"Todos"}),e.jsx("span",{className:"aq-cnt",children:Ue.total})]})]}),e.jsxs("div",{className:"aq-group",role:"group","aria-label":"Filtrar por tipo de ativo",children:[e.jsxs(xt,{type:"button",$active:fe==="COMPUTERS",onClick:()=>{be(a=>a==="COMPUTERS"?"ALL":"COMPUTERS")},children:[e.jsx("span",{children:"Computadores"}),e.jsx("span",{className:"aq-cnt",children:Ue.catComputers})]}),e.jsxs(xt,{type:"button",$active:fe==="PRINTERS",onClick:()=>{be(a=>a==="PRINTERS"?"ALL":"PRINTERS")},children:[e.jsx("span",{children:"Impressoras"}),e.jsx("span",{className:"aq-cnt",children:Ue.catPrinters})]}),e.jsxs(xt,{type:"button",$active:fe==="NETWORK",onClick:()=>{be(a=>a==="NETWORK"?"ALL":"NETWORK")},children:[e.jsx("span",{children:"Rede"}),e.jsx("span",{className:"aq-cnt",children:Ue.catNetwork})]})]})]}),e.jsxs(Ks,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(xs,{size:14})}),e.jsx("input",{type:"text","aria-label":"Filtrar alertas",placeholder:"Buscar equipamento, unidade, métrica ou mensagem...",value:xe,onChange:a=>A(a.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar por severidade",value:b,onChange:a=>se(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas severidades"}),e.jsx("option",{value:"CRITICAL",children:"Crítico"}),e.jsx("option",{value:"WARNING",children:"Atenção"})]}),e.jsxs("select",{"aria-label":"Filtrar alertas por unidade",value:q,onChange:a=>ae(a.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas as unidades"}),gt(o,a=>a.name).map(a=>e.jsx("option",{value:String(a.id),children:E(a.name)},a.id))]}),e.jsxs(br,{role:"group","aria-label":"Modo de visualização dos alertas",children:[e.jsx("button",{type:"button","data-active":ee==="GROUPED",onClick:()=>pe("GROUPED"),children:"Agrupados"}),e.jsx("button",{type:"button","data-active":ee==="LIST",onClick:()=>pe("LIST"),children:"Lista"})]})]}),ua&&e.jsxs(_r,{"aria-label":"Filtros ativos de alertas",children:[e.jsxs("div",{className:"afs-left",children:[q!=="ALL"&&e.jsxs(ht,{type:"button",onClick:()=>ae("ALL"),title:"Remover filtro de unidade",children:[e.jsxs("span",{children:["Unidade:"," ",E(((Is=o.find(a=>String(a.id)===String(q)))==null?void 0:Is.name)||q)]}),e.jsx(We,{size:11})]}),b!=="ALL"&&e.jsxs(ht,{type:"button",onClick:()=>se("ALL"),title:"Remover filtro de severidade",children:[e.jsxs("span",{children:["Severidade: ",b==="CRITICAL"?"Crítico":"Atenção"]}),e.jsx(We,{size:11})]}),J!=="OPEN"&&e.jsxs(ht,{type:"button",onClick:()=>me("OPEN"),title:"Voltar para alertas abertos",children:[e.jsxs("span",{children:["Situação: ",J==="ALL"?"Todos":"Resolvidos"]}),e.jsx(We,{size:11})]}),Ee!=="ALL"&&e.jsxs(ht,{type:"button",onClick:()=>Ne("ALL"),title:"Remover filtro de métrica",children:[e.jsxs("span",{children:["Métrica: ",Rt(Ee)]}),e.jsx(We,{size:11})]}),fe!=="ALL"&&e.jsxs(ht,{type:"button",onClick:()=>be("ALL"),title:"Remover filtro de categoria",children:[e.jsxs("span",{children:["Categoria:"," ",fe==="COMPUTERS"?"Computadores":fe==="PRINTERS"?"Impressoras":"Rede"]}),e.jsx(We,{size:11})]}),xe.trim()&&e.jsxs(ht,{type:"button",onClick:()=>A(""),title:"Limpar busca",children:[e.jsxs("span",{children:["Busca: “",xe.trim(),"”"]}),e.jsx(We,{size:11})]})]}),e.jsxs("div",{className:"afs-right",children:[e.jsxs("span",{children:["Exibindo ",e.jsx("strong",{children:mt.length})," ",mt.length===1?"alerta":"alertas"," em"," ",e.jsx("strong",{children:rs.length})," ",rs.length===1?"equipamento":"equipamentos"]}),e.jsx("button",{type:"button",className:"afs-clear",onClick:ha,children:"Limpar filtros"})]})]}),e.jsx(qs,{children:e.jsx(Xs,{children:mt.length===0?e.jsx(us,{children:"Nenhum alerta encontrado para os filtros selecionados."}):ee==="GROUPED"?e.jsxs(ps,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Severidade"}),e.jsx("th",{children:"Equipamento"}),e.jsx("th",{children:"Ocorrência mais recente"}),e.jsx("th",{children:"Registro"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:rs.map(a=>{const i=a.topSeverity==="CRITICAL",n=a.openCount===0,c=a.latestItem,j=!!g[a.key],k=a.items.length>1,F=ea(c),f=c.triggered_at||c.created_at,V=()=>Ze(H=>({...H,[a.key]:!H[a.key]}));return e.jsxs(ya.Fragment,{children:[e.jsxs("tr",{"data-alert-group-row":a.key,style:{cursor:k?"pointer":"default"},onClick:k?V:void 0,children:[e.jsx("td",{style:{borderLeft:i&&!n?"3px solid #C81E1E":"3px solid transparent"},children:e.jsx(Re,{$bg:i?"rgba(200,30,30,0.10)":"rgba(180,83,9,0.11)",$color:i?"#C81E1E":"#B45309",children:i?"Crítico":"Atenção"})}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx("span",{style:{fontWeight:700},children:E(a.hostname)}),F&&e.jsx(Re,{$bg:F.bg,$color:F.color,style:{fontSize:"0.64rem",padding:"1px 6px"},children:F.label})]}),e.jsx("div",{className:"sub",children:E(a.unit_name||"—")})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:500},children:E(c.message)}),e.jsxs("div",{className:"sub",style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx("span",{children:Rt(c.metric_name)}),n&&e.jsx(Re,{$bg:"rgba(45,106,79,0.10)",$color:"#2D6A4F",style:{fontSize:"0.65rem",padding:"1px 6px"},children:"Resolvido"}),!n&&a.openCount>1&&e.jsxs(Re,{$bg:"rgba(180,83,9,0.11)",$color:"#B45309",style:{fontSize:"0.65rem",padding:"1px 6px"},children:[a.openCount," abertos"]}),k&&e.jsxs(Re,{$bg:"rgba(30, 36, 32, 0.07)",$color:"#334155",style:{fontSize:"0.67rem",padding:"1px 6px"},children:["+",a.items.length-1," ",a.items.length-1===1?"ocorrência":"ocorrências"]})]})]}),e.jsxs("td",{className:"mono",style:{whiteSpace:"nowrap"},title:Ct(f),children:[e.jsx("div",{style:{fontWeight:600},children:Js(f)}),e.jsx("div",{className:"sub",children:Zs(f)})]}),e.jsx("td",{onClick:H=>H.stopPropagation(),style:{whiteSpace:"nowrap"},children:e.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:6,flexWrap:"nowrap"},children:[k&&e.jsxs(Ce,{type:"button",onClick:V,title:j?"Recolher ocorrências":"Expandir todas as ocorrências deste equipamento",children:[j?e.jsx(Sa,{size:12}):e.jsx(va,{size:12}),e.jsxs("span",{children:["Detalhes (",a.items.length,")"]})]}),a.machine_id?e.jsxs(Ce,{type:"button",onClick:()=>Ls(c),title:"Abrir estação afetada no mapa",children:[e.jsx(Vt,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}):k?null:"—"]})})]}),k&&j&&e.jsx("tr",{"data-alert-group-expanded":"true",children:e.jsx("td",{colSpan:5,style:{padding:0},children:e.jsx(jr,{children:a.items.map(H=>{const ue=H.severity==="CRITICAL",M=H.status==="RESOLVED";return e.jsxs("div",{className:"ag-row",children:[e.jsx("div",{children:e.jsx(Re,{$bg:ue?"rgba(200,30,30,0.10)":"rgba(180,83,9,0.11)",$color:ue?"#C81E1E":"#B45309",children:ue?"Crítico":"Atenção"})}),e.jsxs("div",{children:[e.jsx("div",{className:"ag-msg",children:E(H.message)}),e.jsxs("div",{className:"ag-metric",style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx("span",{children:Rt(H.metric_name)}),M&&e.jsx(Re,{$bg:"rgba(45,106,79,0.10)",$color:"#2D6A4F",style:{fontSize:"0.64rem",padding:"1px 6px"},children:"Resolvido"})]})]}),e.jsx("div",{className:"ag-time",children:Ct(H.triggered_at||H.created_at)})]},H.id||H.incident_key)})})})})]},a.key)})})]}):e.jsxs(ps,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Severidade"}),e.jsx("th",{children:"Equipamento"}),e.jsx("th",{children:"Ocorrência"}),e.jsx("th",{children:"Registro"}),e.jsx("th",{children:"Ação"})]})}),e.jsx("tbody",{children:mt.map(a=>{const i=a.severity==="CRITICAL",n=a.status==="RESOLVED",c=ea(a),j=a.triggered_at||a.created_at;return e.jsxs("tr",{children:[e.jsx("td",{style:{borderLeft:i&&!n?"3px solid #C81E1E":"3px solid transparent"},children:e.jsx(Re,{$bg:i?"rgba(200,30,30,0.10)":"rgba(180,83,9,0.11)",$color:i?"#C81E1E":"#B45309",children:i?"Crítico":"Atenção"})}),e.jsxs("td",{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx("span",{style:{fontWeight:700},children:E(a.hostname||`PC #${a.machine_id}`)}),c&&e.jsx(Re,{$bg:c.bg,$color:c.color,style:{fontSize:"0.64rem",padding:"1px 6px"},children:c.label})]}),e.jsx("div",{className:"sub",children:E(a.unit_name||"—")})]}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:500},children:E(a.message)}),e.jsxs("div",{className:"sub",style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[e.jsx("span",{children:Rt(a.metric_name)}),n&&e.jsx(Re,{$bg:"rgba(45,106,79,0.10)",$color:"#2D6A4F",style:{fontSize:"0.65rem",padding:"1px 6px"},children:"Resolvido"})]})]}),e.jsxs("td",{className:"mono",style:{whiteSpace:"nowrap"},title:Ct(j),children:[e.jsx("div",{style:{fontWeight:600},children:Js(j)}),e.jsx("div",{className:"sub",children:Zs(j)})]}),e.jsx("td",{style:{whiteSpace:"nowrap"},children:a.machine_id?e.jsxs(Ce,{type:"button",onClick:()=>Ls(a),title:"Abrir estação afetada no mapa",children:[e.jsx(Vt,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}):"—"})]},a.id||a.incident_key)})})]})})})]}):e.jsxs(e.Fragment,{children:[L&&e.jsxs(kr,{children:[e.jsxs("span",{className:"aat-info",children:["Trilha imutável (HMAC-SHA-256) ·"," ",e.jsx("strong",{children:Cs.toLocaleString("pt-BR")})," registro(s) no filtro atual",z>ot?` (CSV limitado aos ${ot.toLocaleString("pt-BR")} mais recentes)`:""]}),e.jsxs("div",{className:"aat-btns",children:[e.jsxs(nt,{type:"button","data-audit-verify-chain-btn":"true",onClick:xa,disabled:Me,title:"Verificar integridade criptográfica HMAC-SHA-256 de toda a trilha de auditoria",children:[e.jsx(fs,{size:14}),e.jsx("span",{children:Me?"Verificando...":"Verificar integridade"})]}),e.jsxs(nt,{type:"button","data-audit-print-report-btn":"true",onClick:fa,disabled:Te.length===0,title:"Gerar Relatório Forense imprimível (PDF) com selo de integridade",children:[e.jsx(bs,{size:14}),e.jsx("span",{children:"Relatório (PDF)"})]}),e.jsxs(nt,{type:"button","data-audit-export-csv-btn":"true",onClick:()=>kt(!0),disabled:Zt===0||Ve,title:z>ot?`Exportar os ${ot.toLocaleString("pt-BR")} registros mais recentes (limite do servidor) com selo SHA-256`:"Exportar CSV do servidor com selo SHA-256 (auditado)",children:[e.jsx(Yt,{size:14}),e.jsx("span",{children:Ve?"Exportando...":`Exportar CSV (${Zt.toLocaleString("pt-BR")})`})]})]})]}),e.jsxs(Ks,{children:[e.jsxs("div",{className:"search-box",children:[e.jsx("span",{className:"search-ico",children:e.jsx(xs,{size:14})}),e.jsx("input",{type:"text","aria-label":"Buscar na trilha de auditoria",placeholder:"Buscar evento, operador, estação, IP (LAN/WAN) ou detalhes...",value:Ie,onChange:a=>tt(a.target.value)})]}),e.jsxs("select",{"aria-label":"Filtrar trilha por computador","data-audit-machine-select":"true",value:X,onChange:a=>{const i=a.target.value;Oe(i),i==="ALL"&&s(null)},style:{maxWidth:250},children:[e.jsxs("option",{value:"ALL",children:["Todos os computadores (",x.length,")"]}),X!=="ALL"&&!ss&&he&&e.jsxs("option",{value:X,children:[E(he.hostname),he.ip_address?` · ${he.ip_address}`:""]}),da.map(a=>e.jsx("optgroup",{label:a.unitName,children:a.machines.map(i=>e.jsxs("option",{value:String(i.id),children:[E(i.hostname),i.ip_address?` · ${i.ip_address}`:"",i.sector_name?` (${E(i.sector_name)})`:""]},i.id))},a.unitName))]}),e.jsxs("select",{"aria-label":"Filtrar trilha por operador","data-audit-actor-select":"true",value:N,onChange:a=>C(a.target.value),style:{maxWidth:230},children:[e.jsxs("option",{value:"ALL",children:["Todos os operadores (",u.length,")"]}),u.map(a=>e.jsxs("option",{value:a.key,children:[E(a.name),a.is_deleted?" (conta removida)":""]},a.key))]})]}),e.jsxs(Cr,{children:[e.jsxs("span",{className:"date-grp",children:[e.jsx("label",{htmlFor:"audit-date-from",children:"De:"}),e.jsx("input",{id:"audit-date-from",type:"date","data-audit-date-from":"true",value:O,onChange:a=>{R(a.target.value),_e("CUSTOM")}})]}),e.jsxs("span",{className:"date-grp",children:[e.jsx("label",{htmlFor:"audit-date-to",children:"Até:"}),e.jsx("input",{id:"audit-date-to",type:"date","data-audit-date-to":"true",value:B,onChange:a=>{Q(a.target.value),_e("CUSTOM")}})]}),e.jsx(Tr,{role:"group","aria-label":"Atalhos de período da auditoria",children:[{key:"ALL",label:"Tudo"},{key:"TODAY",label:"Hoje"},{key:"7D",label:"7d"},{key:"30D",label:"30d"}].map(a=>e.jsx(Dr,{type:"button","data-audit-date-preset":a.key,$active:Ae===a.key,onClick:()=>la(a.key),children:a.label},a.key))}),e.jsx(yr,{role:"tablist","aria-label":"Filtrar categoria de auditoria",children:[{key:"ALL",label:"Todos"},{key:"REMOTE",label:"Acesso remoto"},{key:"TASKS",label:"Tarefas remotas"},{key:"SECURITY",label:"Segurança"},{key:"USERS",label:"Usuários"},{key:"INFRA",label:"Infraestrutura"}].map(a=>{const i=w?Number(w[a.key]||0):null;return e.jsxs(Sr,{type:"button","data-audit-category":a.key,$active:re===a.key,onClick:()=>{a.key==="SECURITY"&&vs(!1),st(a.key)},children:[e.jsx("span",{children:a.label}),i!==null&&e.jsxs(Br,{children:[" (",i,")"]})]},a.key)})})]}),$e&&e.jsxs(Ys,{$valid:!!$e.valid,"data-audit-chain-result":String(!!$e.valid),children:[e.jsxs("span",{children:[$e.valid?"✓ Cadeia íntegra: ":"✕ Alerta de integridade: ",$e.broken_reason,$e.legacy_unsealed_count>0?` · ${$e.legacy_unsealed_count} registro(s) legado(s) pré-cadeia`:""]}),e.jsxs("span",{className:"cb-meta",children:[$e.chain_head_hash&&e.jsxs("span",{children:["Selo final: ",String($e.chain_head_hash).slice(0,16),"…"]}),e.jsx(Ce,{type:"button",onClick:()=>at(null),title:"Ocultar aviso",children:e.jsx(We,{size:11})})]})]}),_t&&e.jsxs(Ys,{$valid:!0,"data-audit-export-toast":"true",children:[e.jsxs("span",{children:["✓ ",_t]}),e.jsx(Ce,{type:"button",onClick:()=>rt(""),children:e.jsx(We,{size:11})})]}),e.jsxs("div",{ref:es,style:{display:"flex",flexDirection:"column",gap:10},children:[As&&e.jsxs(Rr,{"data-audit-host-notice":"true",role:"status",children:[e.jsx("span",{children:As}),e.jsx(Ce,{type:"button",onClick:()=>dt(""),"aria-label":"Fechar aviso",children:e.jsx(We,{size:11})})]}),he&&e.jsxs(vr,{"data-audit-machine-banner":"true",children:[e.jsxs("div",{className:"amb-info",children:[e.jsx("span",{className:"amb-ico",children:e.jsx(fs,{size:15})}),e.jsx("span",{children:"Filtrando auditoria da estação:"}),e.jsx("span",{className:"amb-host",children:E(he.hostname)}),ca&&e.jsx(Re,{$bg:"rgba(200,30,30,0.10)",$color:"#C81E1E",children:"Revogada"}),he.ip_address&&e.jsxs(Qs,{children:["LAN ",he.ip_address]}),(he.unit_name||he.sector_name)&&e.jsxs("span",{className:"amb-meta",children:["· ",E(he.unit_name||""),he.sector_name?` · ${E(he.sector_name)}`:""]})]}),e.jsxs("div",{className:"amb-actions",children:[ss&&W&&e.jsxs(Ce,{type:"button","data-audit-open-in-map":"true",onClick:()=>W(ss),title:"Voltar para esta estação no Mapa 3D",children:[e.jsx(Vt,{size:12}),e.jsx("span",{children:"Abrir no mapa"})]}),e.jsxs(Ce,{type:"button","data-audit-clear-machine":"true",onClick:()=>{Oe("ALL"),s(null),dt("")},title:"Remover filtro de estação e ver todos os computadores",children:[e.jsx(We,{size:12}),e.jsx("span",{children:"Ver todos os PCs"})]})]})]})]}),lt&&e.jsx("div",{style:{padding:"10px 14px",borderRadius:8,background:"#FEF2F2",border:"1px solid #FECACA",color:"#991B1B",fontSize:"0.8rem",fontWeight:600},children:lt}),re==="ALL"&&le.length>0&&(os>=10||os*2>=le.length)&&e.jsxs(Lr,{role:"status",children:[e.jsxs("span",{children:[e.jsx("strong",{children:os})," de ",le.length," registros carregados são falhas de autenticação de agente."]}),e.jsxs("div",{className:"nib-actions",children:[e.jsx(Ce,{type:"button",onClick:()=>vs(a=>!a),children:Jt?"Mostrar falhas de agente":"Ocultar nesta página"}),e.jsx(Ce,{type:"button",onClick:()=>st("TASKS"),children:"Ver Tarefas"}),e.jsx(Ce,{type:"button",onClick:()=>st("USERS"),children:"Ver Usuários"})]})]}),e.jsxs(qs,{children:[e.jsx(Xs,{children:we?e.jsx(us,{children:"Carregando trilha de auditoria..."}):Te.length===0?e.jsx(us,{children:"Nenhum evento de auditoria corresponde ao filtro."}):e.jsxs(ps,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data / Hora"}),e.jsx("th",{children:"Evento"}),e.jsx("th",{children:"Operador"}),e.jsx("th",{children:"Estação / IP (LAN)"}),e.jsx("th",{title:"IP público da internet (NAT) visto pelo servidor VPS na nuvem",children:"Origem (WAN)"}),e.jsx("th",{children:"Detalhes"})]})}),e.jsx("tbody",{children:Te.map(a=>{const i=Ht(a.action_type),n=ta(a.action_type),c=Es(a.details_json),j=Wt(a,ct),k=js(a.ip_address),F=zr(k),f=a.machine_hostname||(c==null?void 0:c.hostname)||"—";return e.jsxs("tr",{"data-audit-row-id":a.id,children:[e.jsx("td",{className:"mono",children:Ct(a.created_at)}),e.jsx("td",{children:e.jsx(Re,{$bg:i.bg,$color:i.color,children:e.jsx("span",{children:n})})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:600},children:E(a.user_name||(c==null?void 0:c.operator_name)||"Sistema / Agente")}),a.user_email&&e.jsx("div",{className:"sub",children:a.user_email})]}),e.jsx("td",{children:(()=>{const V=as(a,f),H=f!=="—";return e.jsxs(e.Fragment,{children:[H?e.jsx(Ar,{type:"button",$muted:!V.isActive,"data-audit-open-host":a.machine_id||f,title:V.isActive?`Abrir ${f} no Mapa 3D`:V.isRevoked?`${f} está em Revogados — ver logs`:`${f} não está mais cadastrada — ver histórico`,onClick:()=>pa(a,f),children:e.jsx("span",{children:f})}):e.jsx("div",{className:"mono",style:{fontWeight:600},children:f}),(j||H)&&e.jsxs($r,{children:[j&&e.jsxs(Qs,{"data-audit-lan-ip":j,title:"IP local (LAN) da estação monitorada",style:{marginTop:0},children:["LAN ",j]}),H&&e.jsx(wr,{type:"button","data-audit-filter-host":a.machine_id||f,title:`Filtrar trilha somente por ${f}`,onClick:()=>ma(a,f),children:"Filtrar"})]})]})})()}),e.jsxs("td",{title:"IP público de saída da internet (NAT) visto pelo servidor VPS na nuvem",children:[e.jsx("div",{className:"mono","data-audit-wan-ip":k,children:k}),F&&e.jsx(Mr,{children:F})]}),e.jsxs("td",{style:{maxWidth:"360px",fontSize:"0.74rem",color:"#5B655F"},children:[e.jsx("div",{children:E(Gt(a.details_json,a.action_type,It))}),L&&(a.action_type==="REMOTE_SESSION_STARTED"||a.action_type==="REMOTE_SESSION_ENDED")&&a.has_recording&&a.recording_session_uuid&&e.jsx("div",{style:{marginTop:6},children:e.jsxs(Ce,{type:"button","data-audit-watch-recording":a.recording_session_uuid,onClick:()=>Rs(a.recording_session_uuid),title:a.recording_media_format==="MP4"?"Assistir vídeo MP4 H.264 criptografado AES-256-GCM":`Assistir gravação criptografada AES-256-GCM (${a.recording_frame_count||0} quadros)`,children:[e.jsx(Aa,{size:11}),e.jsx("span",{children:a.recording_media_format==="MP4"?"Assistir vídeo (MP4)":`Assistir gravação (${a.recording_frame_count||0}q)`})]})}),L&&a.action_type==="REMOTE_SESSION_ENDED"&&a.recording_status==="EXPIRED_PURGED"&&e.jsx("div",{className:"sub",style:{fontSize:"0.66rem",color:"#64748B"},children:"Gravação expurgada (selo SHA-256 preservado)"})]})]},a.id)})})]})}),!we&&(Te.length>0||z>0)&&e.jsxs(Or,{"data-audit-footer":"true",children:[e.jsxs("div",{className:"footer-meta",children:[e.jsxs("span",{children:["Exibindo ",e.jsx("span",{className:"cat-count",children:Te.length})," de"," ",e.jsx("span",{className:"cat-count",children:Math.max(z,Te.length)})," ","registro(s)"]}),e.jsx("span",{children:"·"}),e.jsx("span",{children:"Histórico completo consultado no servidor"})]}),ve&&e.jsx(nt,{type:"button","data-audit-load-more":"true",disabled:Dt,onClick:()=>ze({silent:!1,append:!0,offset:le.length}),children:e.jsx("span",{children:Dt?"Carregando...":`Carregar mais (+${Math.min(Ts,Math.max(1,z-le.length))})`})})]})]})]}),na&&e.jsx(Ir,{onClick:()=>!Ve&&kt(!1),children:e.jsxs(Pr,{onClick:a=>a.stopPropagation(),role:"dialog","aria-modal":"true",children:[e.jsx("h3",{children:"Confirmar exportação forense (CSV)"}),e.jsxs("p",{children:["Você está prestes a exportar"," ",e.jsxs("strong",{children:[Zt.toLocaleString("pt-BR")," registro(s)"]}),z>ot?` (de ${z.toLocaleString("pt-BR")} no total — o servidor limita o CSV aos ${ot.toLocaleString("pt-BR")} eventos mais recentes).`:" da trilha de auditoria filtrada."]}),e.jsxs("div",{className:"cm-note",children:[e.jsx("strong",{children:"Aviso LGPD & Auditoria:"})," o arquivo contém endereços IP (LAN/WAN), identificadores de estação e e-mails de operadores. Esta exportação será selada com SHA-256 e registrada automaticamente na própria trilha de auditoria."]}),e.jsxs("div",{className:"cm-foot",children:[e.jsx(nt,{type:"button",disabled:Ve,onClick:()=>kt(!1),children:"Cancelar"}),e.jsxs(nt,{type:"button",style:{background:"#2D6A4F",borderColor:"#2D6A4F",color:"#FFFFFF"},disabled:Ve,onClick:async()=>{kt(!1),await ga()},children:[e.jsx(Yt,{size:14}),e.jsx("span",{children:"Confirmar e baixar CSV"})]})]})]})}),L&&ws&&e.jsx($a,{token:t,sessionUuid:ws,onClose:()=>{Rs(null),ze({silent:!0,append:!1,offset:0})}})]})}export{Yr as MonitoringAuditView};
