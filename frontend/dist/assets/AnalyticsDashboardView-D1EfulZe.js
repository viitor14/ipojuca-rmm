import{r as u,A as _e,X as Ae,a4 as rt,Y as Ie,B as it,f as v,d as Te,a as De,$ as nt,j as t,H as lt,av as de,ae as Le,a0 as ct,o as he,h as m}from"./index-3J4qNXwf.js";import{c as dt,a as A,f as ut}from"./energyInsights-52-dYCLv.js";const mt=m.div`
  max-width: 1380px;
  margin: 0 auto;
  padding: 24px 28px 52px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  color: ${({theme:e})=>e.colors.textPrimary};

  @media (max-width: 1366px) {
    padding: 18px 20px 38px;
    gap: 15px;
  }

  @media (max-width: 767px) {
    padding: 14px 12px 32px;
    gap: 12px;
  }
`,pt=m.header`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;

  .h-copy {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  h1 {
    margin: 0;
    font-size: 1.42rem;
    font-weight: 700;
    letter-spacing: -0.025em;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  p {
    margin: 0;
    font-size: 0.82rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    font-variant-numeric: tabular-nums;
  }

  .h-controls {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
`,Pe=m.select`
  height: 34px;
  padding: 0 11px;
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid ${({theme:e})=>e.colors.borderStrong};
  background: ${({theme:e})=>e.colors.bgSurface};
  color: ${({theme:e})=>e.colors.textPrimary};
  font-family: ${({theme:e})=>e.fonts.sans};
  font-size: 0.78rem;
  font-weight: 500;
  cursor: pointer;
  min-width: 162px;
  max-width: 240px;

  &:focus-visible {
    outline: 2px solid ${({theme:e})=>e.colors.brandPrimary};
    outline-offset: 2px;
  }

  @media (max-width: 640px) {
    min-width: 0;
    flex: 1;
  }
`,ht=m.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 13px;
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid ${({theme:e})=>e.colors.borderStrong};
  background: ${({theme:e})=>e.colors.bgSurface};
  color: ${({theme:e})=>e.colors.textPrimary};
  font-family: ${({theme:e})=>e.fonts.sans};
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background 140ms ease, border-color 140ms ease, transform 90ms ease;

  &:hover {
    background: ${({theme:e})=>e.colors.bgSurfaceHover};
  }

  &:active {
    transform: scale(0.985);
  }
`,xt=m.nav`
  display: flex;
  align-items: center;
  gap: 6px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  overflow-x: auto;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`,ue=m.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 38px;
  padding: 0 14px;
  border: none;
  background: transparent;
  color: ${({$active:e,theme:i})=>e?i.colors.brandPrimary:i.colors.textSecondary};
  font-family: ${({theme:e})=>e.fonts.sans};
  font-size: 0.82rem;
  font-weight: ${({$active:e})=>e?700:500};
  cursor: pointer;
  white-space: nowrap;
  transition: color 140ms ease;

  &:hover {
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: -1px;
    height: 2px;
    border-radius: 2px 2px 0 0;
    background: ${({$active:e,theme:i})=>e?i.colors.brandPrimary:"transparent"};
  }
`,ft=m.section`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 1020px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 540px) {
    grid-template-columns: 1fr;
  }
`,Q=m.button`
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurface};
  border-radius: ${({theme:e})=>e.radius.lg};
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  text-align: left;
  cursor: pointer;
  font-family: inherit;
  transition: transform 140ms ease, border-color 140ms ease, box-shadow 140ms ease;

  &:hover {
    transform: translateY(-2px);
    border-color: ${({theme:e})=>e.colors.borderStrong};
    box-shadow: 0 6px 18px rgba(20, 26, 22, 0.05);
  }

  &:active {
    transform: translateY(0);
  }

  &:focus-visible {
    outline: 2px solid ${({theme:e})=>e.colors.brandPrimary};
    outline-offset: 2px;
  }

  .k-title {
    font-size: 0.78rem;
    font-weight: 500;
    color: ${({theme:e})=>e.colors.textSecondary};
  }

  .k-value {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 2rem;
    font-weight: 700;
    letter-spacing: -0.04em;
    line-height: 1;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  .k-pill {
    display: inline-flex;
    align-items: center;
    padding: 3px 9px;
    border-radius: 999px;
    font-size: 0.71rem;
    font-weight: 600;
    background: ${({$pillBg:e})=>e||"rgba(45, 106, 79, 0.10)"};
    color: ${({$pillColor:e})=>e||"#1B4332"};
    font-variant-numeric: tabular-nums;
  }
`,z=m.section`
  background: ${({theme:e})=>e.colors.bgSurface};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: ${({theme:e})=>e.radius.lg};
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;

  @media (max-width: 640px) {
    padding: 15px 14px;
    gap: 12px;
  }
`,V=m.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;

  .ch-titles {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  h2 {
    margin: 0;
    font-size: 0.96rem;
    font-weight: 700;
    letter-spacing: -0.015em;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  .ch-sub {
    font-size: 0.74rem;
    color: ${({theme:e})=>e.colors.textSecondary};
  }
`,me=m.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  border: none;
  background: transparent;
  padding: 0;
  font-family: inherit;
  font-size: 0.78rem;
  font-weight: 600;
  color: ${({theme:e})=>e.colors.brandPrimary};
  cursor: pointer;

  &:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`,bt=m.div`
  display: grid;
  grid-template-columns: minmax(0, 1.18fr) minmax(0, 0.92fr);
  gap: 16px;

  @media (max-width: 1020px) {
    grid-template-columns: 1fr;
  }
`,gt=m.div`
  height: 11px;
  border-radius: 999px;
  background: rgba(30, 36, 32, 0.07);
  overflow: hidden;
  display: flex;
  gap: 2px;

  .hb-seg {
    height: 100%;
    transition: width 280ms cubic-bezier(0.2, 0.8, 0.2, 1);
  }
`,Nt=m.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  font-size: 0.76rem;
  color: ${({theme:e})=>e.colors.textSecondary};
  font-variant-numeric: tabular-nums;

  .hl-item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .hl-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  strong {
    color: ${({theme:e})=>e.colors.textPrimary};
    font-family: ${({theme:e})=>e.fonts.mono};
    font-weight: 700;
  }
`,yt=m.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-top: 2px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`,pe=m.button`
  border: 1px solid rgba(30, 36, 32, 0.07);
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  border-radius: ${({theme:e})=>e.radius.md};
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  text-align: left;
  cursor: pointer;
  font-family: inherit;
  transition: background 140ms ease, border-color 140ms ease, transform 140ms ease;

  &:hover {
    background: ${({theme:e})=>e.colors.bgSurface};
    border-color: ${({theme:e})=>e.colors.borderStrong};
    transform: translateY(-1px);
  }

  .mc-head {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.75rem;
    font-weight: 500;
    color: ${({theme:e})=>e.colors.textSecondary};
  }

  .mc-val {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.45rem;
    font-weight: 700;
    letter-spacing: -0.03em;
    color: ${({theme:e})=>e.colors.textPrimary};
    line-height: 1.1;
  }

  .mc-foot {
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({$footColor:e})=>e||"#2D6A4F"};
  }
`,jt=m.div`
  display: flex;
  flex-direction: column;
`,vt=m.button`
  width: 100%;
  border: none;
  border-bottom: 1px solid rgba(30, 36, 32, 0.06);
  background: transparent;
  padding: 11px 6px;
  display: grid;
  grid-template-columns: 74px minmax(0, 1fr);
  align-items: start;
  gap: 10px;
  text-align: left;
  cursor: pointer;
  font-family: inherit;
  border-radius: 6px;
  transition: background 130ms ease;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  }

  .al-msg {
    font-size: 0.81rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textPrimary};
    line-height: 1.3;
  }

  .al-meta {
    font-size: 0.72rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    margin-top: 2px;
  }
`,Oe=m.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 2px 9px;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 700;
  white-space: nowrap;
  background: ${({$bg:e})=>e||"rgba(45, 106, 79, 0.10)"};
  color: ${({$color:e})=>e||"#1B4332"};
`,kt=m.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,Ct=m.button`
  height: 28px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:e,theme:i})=>e?"rgba(45, 106, 79, 0.35)":i.colors.borderSubtle};
  background: ${({$active:e,theme:i})=>e?i.colors.brandPrimarySubtle:i.colors.bgSurface};
  color: ${({$active:e,theme:i})=>e?i.colors.brandPrimary:i.colors.textSecondary};
  font-family: inherit;
  font-size: 0.74rem;
  font-weight: ${({$active:e})=>e?700:500};
  cursor: pointer;
  transition: background 130ms ease, color 130ms ease, border-color 130ms ease;

  &:hover {
    color: ${({theme:e})=>e.colors.textPrimary};
    border-color: ${({theme:e})=>e.colors.borderStrong};
  }
`,$t=m.div`
  width: 100%;
  overflow-x: auto;
`,St=m.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.8rem;

  th {
    text-align: left;
    padding: 9px 10px;
    font-size: 0.68rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: ${({theme:e})=>e.colors.textMuted};
    border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
    white-space: nowrap;
  }

  td {
    padding: 12px 10px;
    border-bottom: 1px solid rgba(30, 36, 32, 0.06);
    vertical-align: middle;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  tbody tr {
    cursor: pointer;
    transition: background 130ms ease;
  }

  tbody tr:hover {
    background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  }

  tbody tr:last-child td {
    border-bottom: none;
  }

  .t-main {
    font-weight: 700;
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.79rem;
  }

  .t-sub {
    font-size: 0.72rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    margin-top: 2px;
  }

  .t-right {
    text-align: right;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }
`,Be=m.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 1180px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 580px) {
    grid-template-columns: 1fr;
  }
`,Et=m.div`
  position: relative;
  width: 152px;
  height: 152px;
  margin: 4px auto 6px;
  flex-shrink: 0;

  svg {
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);
    display: block;
  }

  .d-seg {
    transition: opacity 150ms ease;
    cursor: ${({$clickable:e})=>e?"pointer":"default"};

    &:hover {
      opacity: 0.85;
    }
  }

  .d-center {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    pointer-events: none;
    line-height: 1.05;
  }

  .d-num {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.72rem;
    font-weight: 700;
    letter-spacing: -0.04em;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  .d-unit {
    font-size: 0.7rem;
    font-weight: 500;
    color: ${({theme:e})=>e.colors.textMuted};
    margin-top: 3px;
  }
`,Rt=m.div`
  display: flex;
  flex-direction: column;
  margin-top: 4px;
  border-top: 1px solid rgba(30, 36, 32, 0.06);
  padding-top: 8px;
`,wt=m.button`
  width: 100%;
  border: none;
  background: transparent;
  padding: 5px 6px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  text-align: left;
  font-family: inherit;
  cursor: ${({$clickable:e})=>e?"pointer":"default"};
  transition: background 130ms ease;

  &:hover {
    background: ${({$clickable:e,theme:i})=>e?i.colors.bgSurfaceSubtle:"transparent"};
  }

  .dl-left {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    font-size: 0.77rem;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  .dl-dot {
    width: 9px;
    height: 9px;
    border-radius: 2px;
    flex-shrink: 0;
  }

  .dl-right {
    display: inline-flex;
    align-items: baseline;
    gap: 10px;
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    flex-shrink: 0;
  }

  .dl-val {
    font-size: 0.78rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  .dl-pct {
    font-size: 0.71rem;
    color: ${({theme:e})=>e.colors.textMuted};
    min-width: 40px;
    text-align: right;
  }
`,We=m.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`,_t=m.div`
  display: flex;
  flex-direction: column;
  gap: 11px;
`,At=m.button`
  width: 100%;
  border: none;
  background: transparent;
  padding: 3px 4px;
  border-radius: 6px;
  display: grid;
  grid-template-columns: minmax(110px, 34%) minmax(0, 1fr) 68px;
  align-items: center;
  gap: 12px;
  text-align: left;
  font-family: inherit;
  cursor: ${({$clickable:e})=>e?"pointer":"default"};
  transition: background 130ms ease;

  &:hover {
    background: ${({$clickable:e,theme:i})=>e?i.colors.bgSurfaceSubtle:"transparent"};
  }

  .br-label {
    font-size: 0.78rem;
    font-weight: 500;
    color: ${({theme:e})=>e.colors.textPrimary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .br-track {
    height: 10px;
    border-radius: 999px;
    background: rgba(30, 36, 32, 0.065);
    overflow: hidden;
  }

  .br-fill {
    height: 100%;
    border-radius: 999px;
    transition: width 260ms cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  .br-val {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.8rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
    text-align: right;
    white-space: nowrap;
  }
`,It=m.div`
  display: inline-flex;
  align-items: center;
  padding: 2px;
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  gap: 2px;

  button {
    border: none;
    background: transparent;
    padding: 3px 9px;
    border-radius: 5px;
    font-family: inherit;
    font-size: 0.71rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textSecondary};
    cursor: pointer;

    &[data-active='true'] {
      background: ${({theme:e})=>e.colors.bgSurface};
      color: ${({theme:e})=>e.colors.textPrimary};
      box-shadow: 0 1px 2px rgba(20, 26, 22, 0.08);
    }
  }
`,M=m.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 24px 12px;
  font-size: 0.79rem;
  color: ${({theme:e})=>e.colors.textSecondary};
  text-align: center;
`,Tt=m.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 1080px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`,X=m.div`
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  border: 1px solid rgba(30, 36, 32, 0.07);
  border-radius: ${({theme:e})=>e.radius.md};
  padding: 13px 15px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;

  .em-label {
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textSecondary};
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .em-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({$dot:e})=>e||"#2D6A4F"};
    flex-shrink: 0;
  }

  .em-val {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.35rem;
    font-weight: 700;
    letter-spacing: -0.03em;
    color: ${({theme:e})=>e.colors.textPrimary};
    line-height: 1.1;
  }

  .em-sub {
    font-size: 0.71rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    font-variant-numeric: tabular-nums;
    line-height: 1.35;
  }

  .em-bar {
    height: 5px;
    border-radius: 999px;
    background: rgba(30, 36, 32, 0.09);
    overflow: hidden;
    display: flex;
    margin: 2px 0 1px;
  }
`,Dt=/^(to be filled by o\.?e\.?m\.?|system product name|default string|not specified|none|unknown|o\.?e\.?m\.?|invalid|n\/a|-+|0+|system manufacturer)$/i;function Lt(e){const x=[e==null?void 0:e.manufacturer,e==null?void 0:e.hardware_model,e==null?void 0:e.model].map(N=>v(String(N||"")).trim()).filter(N=>N&&!Dt.test(N)).join(" ");return/dell|optiplex|latitude|inspiron|vostro|precision/i.test(x)?"Dell":/lenovo|thinkpad|thinkcentre|ideapad|ideacentre/i.test(x)?"Lenovo":/\bhp\b|hewlett|prodesk|elitedesk|probook|pavilion|compaq/i.test(x)?"HP":/positivo|motion|master\s*d/i.test(x)?"Positivo":/acer|aspire|veriton|travelmate/i.test(x)?"Acer":/asus|vivobook|zenbook|expertcenter/i.test(x)?"Asus":/samsung|galaxy\s*book/i.test(x)?"Samsung":/gigabyte|asrock|msi|biostar/i.test(x)?"Placa OEM":/\blg\b/i.test(x)?"LG":"Outros"}function ee(e,i){if(!e)return"—";const x=Date.parse(e);if(!Number.isFinite(x))return"—";const N=Math.max(0,Math.floor((i-x)/1e3));if(N<60)return"agora";const y=Math.floor(N/60);if(y<60)return`há ${y} min`;const w=Math.floor(y/60);if(w<24)return`há ${w} h`;const S=Math.floor(w/24);return`há ${S} ${S===1?"dia":"dias"}`}function Fe(e,i){return!i||i<=0?"0,0%":`${(e/i*100).toFixed(1).replace(".",",")}%`}function Pt(e){const i=String((e==null?void 0:e.os_version)||"").toLowerCase();return/windows\s*11/.test(i)?"WIN11":/windows\s*10/.test(i)?"WIN10":/server/.test(i)?"SERVER":"OTHER"}function Ot(e){const i=String((e==null?void 0:e.disk_type)||"").toLowerCase();return i.trim()?i.includes("nvme")||i.includes("ssd")?"SSD":/\bhdd\b|\bhd\b|sata\s*hd|mecan/.test(i)?"HDD":"UNKNOWN":"UNKNOWN"}function Bt(e,i){if(e.health_status==="OFFLINE")return ee(e.last_seen_at,i);const x=Number(e.cpu_usage_pct||0),N=Number(e.ram_usage_pct||0),y=Number(e.disk_usage_pct||0);return y>=85?`Disco ${Math.round(y)}%`:N>=80?`RAM ${Math.round(N)}%`:x>=80?`CPU ${Math.round(x)}%`:e.health_reason?v(String(e.health_reason)).slice(0,28):ee(e.last_seen_at,i)}function L({title:e,subtitle:i,totalLabel:x,items:N=[]}){const y=N.reduce((l,I)=>l+Math.max(0,Number(I.count||0)),0),w=56,S=2*Math.PI*w;let B=0;const f=N.map(l=>{const I=Math.max(0,Number(l.count||0)),W=y>0?I/y*S:0,$=y>0&&I>0&&N.filter(te=>te.count>0).length>1?2.5:0,H=Math.max(0,W-$),T={...l,val:I,dashLen:H,offset:-B};return B+=W,T}),_=N.some(l=>typeof l.onClick=="function");return t.jsxs(z,{children:[t.jsx(V,{children:t.jsxs("div",{className:"ch-titles",children:[t.jsx("h2",{children:e}),i&&t.jsx("span",{className:"ch-sub",children:i})]})}),t.jsxs(Et,{$clickable:_,children:[t.jsxs("svg",{viewBox:"0 0 156 156",role:"img","aria-label":`${e}: ${y} ${x}`,children:[t.jsx("circle",{cx:"78",cy:"78",r:w,fill:"none",stroke:"rgba(30, 36, 32, 0.08)",strokeWidth:"16"}),y>0&&f.filter(l=>l.val>0).map(l=>t.jsx("circle",{className:"d-seg",cx:"78",cy:"78",r:w,fill:"none",stroke:l.color,strokeWidth:"16",strokeDasharray:`${l.dashLen} ${S-l.dashLen}`,strokeDashoffset:l.offset,onClick:l.onClick,children:t.jsx("title",{children:`${l.label}: ${l.val} (${Fe(l.val,y)})`})},l.key))]}),t.jsxs("div",{className:"d-center",children:[t.jsx("span",{className:"d-num",children:y.toLocaleString("pt-BR")}),t.jsx("span",{className:"d-unit",children:x})]})]}),t.jsx(Rt,{children:f.map(l=>t.jsxs(wt,{type:"button",$clickable:!!l.onClick,onClick:l.onClick,disabled:!l.onClick,title:l.onClick?`Ver ${l.label} no Inventário`:void 0,children:[t.jsxs("span",{className:"dl-left",children:[t.jsx("span",{className:"dl-dot",style:{background:l.color}}),t.jsx("span",{children:l.label})]}),t.jsxs("span",{className:"dl-right",children:[t.jsx("span",{className:"dl-val",children:l.val.toLocaleString("pt-BR")}),t.jsx("span",{className:"dl-pct",children:Fe(l.val,y)})]})]},l.key))})]})}function Z({title:e,subtitle:i,headerRight:x=null,items:N=[],emptyText:y="Sem dados no escopo selecionado.",loading:w=!1,barColor:S="#2D6A4F"}){const B=Math.max(1,...N.map(f=>Number(f.value||0)));return t.jsxs(z,{children:[t.jsxs(V,{children:[t.jsxs("div",{className:"ch-titles",children:[t.jsx("h2",{children:e}),i&&t.jsx("span",{className:"ch-sub",children:i})]}),x]}),w?t.jsx(M,{children:"Carregando dados..."}):N.length===0?t.jsxs(M,{children:[t.jsx(he,{size:16,color:"#2D6A4F"}),t.jsx("span",{children:y})]}):t.jsx(_t,{children:N.map(f=>{const _=Math.max(4,Math.round(Number(f.value||0)/B*100));return t.jsxs(At,{type:"button",$clickable:!!f.onClick,onClick:f.onClick,disabled:!f.onClick,title:f.title||`${f.label}: ${f.valueLabel??f.value}`,children:[t.jsx("span",{className:"br-label",children:f.label}),t.jsx("div",{className:"br-track",children:t.jsx("div",{className:"br-fill",style:{width:`${_}%`,background:f.color||S}})}),t.jsx("span",{className:"br-val",children:f.valueLabel??Number(f.value||0).toLocaleString("pt-BR")})]},f.key)})})]})}function zt({token:e,units:i=[],allMachines:x=[],networkDevices:N=[],alerts:y=[],networkAlerts:w=[],nowTimestamp:S=Date.now(),socketConnected:B=!1,onOpenInventoryWithFilter:f,onOpenMachineInMap:_,onOpenMonitoring:l,onOpenEnergy:I,onRefreshFleet:W}){const[$,H]=u.useState("OVERVIEW"),[T,te]=u.useState("ALL"),[g,xe]=u.useState("ALL"),[U,ze]=u.useState("ALL"),[F,fe]=u.useState("TOTAL"),[be,ge]=u.useState([]),[Ve,Ne]=u.useState(!1),[se,ye]=u.useState(null),[Me,je]=u.useState(!1);u.useEffect(()=>{if($!=="OVERVIEW"||!e)return;let s=!1;return je(!0),_e.getEnergyOverview(e,{days:30,unitId:g!=="ALL"?Number(g):null,assetScope:"ALL"}).then(o=>{s||ye(o||null)}).catch(()=>{s||ye(null)}).finally(()=>{s||je(!1)}),()=>{s=!0}},[$,e,g]);const p=u.useMemo(()=>dt(se,se,{neighborhoodFilter:T,unitFilter:g}),[se,T,g]),ve=u.useMemo(()=>{const s=new Map;for(const o of i){const r=Ae(o);s.has(r)||s.set(r,rt(r))}return[...s.entries()].sort((o,r)=>o[0]===Ie?1:r[0]===Ie?-1:o[1].localeCompare(r[1],"pt-BR",{sensitivity:"base"})).map(([o,r])=>({key:o,label:r}))},[i]),G=u.useMemo(()=>{const s=T==="ALL"?i:i.filter(o=>Ae(o)===T);return it(s,o=>o.name)},[i,T]),ke=u.useMemo(()=>g!=="ALL"?i.filter(s=>String(s.id)===String(g)):G,[i,G,g]),P=u.useMemo(()=>new Set(ke.map(s=>Number(s.id))),[ke]),R=u.useMemo(()=>{const s=new Map;for(const o of i)s.set(Number(o.id),v(o.name));return s},[i]),j=u.useMemo(()=>x.filter(s=>!Number(s.is_revoked)&&P.has(Number(s.unit_id))),[x,P]),C=u.useMemo(()=>N.filter(s=>P.has(Number(s.unit_id))),[N,P]),D=u.useMemo(()=>{const s=[];for(const o of y){if(o.status==="RESOLVED")continue;const r=x.find(c=>Number(c.id)===Number(o.machine_id)),a=Number(o.unit_id||(r==null?void 0:r.unit_id)||0);a&&!P.has(a)||s.push({id:`al-${o.id||o.incident_key}`,machine_id:o.machine_id?Number(o.machine_id):null,severity:o.severity==="CRITICAL"?"CRITICAL":"WARNING",message:v(o.message||o.metric_name||"Alerta aberto"),location:v(o.unit_name||R.get(a)||"Rede"),created_at:o.triggered_at||o.created_at||null})}for(const o of w){if(o.status==="RESOLVED")continue;const r=Number(o.unit_id||0);r&&!P.has(r)||s.push({id:`na-${o.id}`,machine_id:null,severity:o.severity==="CRITICAL"||o.severity==="OFFLINE"?"CRITICAL":"WARNING",message:v(o.message||o.device_name||"Alerta de rede"),location:v(o.unit_name||R.get(r)||"LAN"),created_at:o.opened_at||null})}for(const o of j)!Te(o,S).isOffline24h||y.some(c=>Number(c.machine_id)===Number(o.id)&&c.metric_name==="INACTIVITY_24H"&&c.status!=="RESOLVED")||s.push({id:`inact-${o.id}`,machine_id:Number(o.id),severity:"WARNING",message:`${v(o.hostname)} sem comunicação há mais de 24h`,location:v(o.unit_name||R.get(Number(o.unit_id))||""),created_at:o.last_seen_at||null});return s.sort((o,r)=>o.severity!==r.severity?o.severity==="CRITICAL"?-1:1:(Date.parse(r.created_at||"")||0)-(Date.parse(o.created_at||"")||0))},[y,w,j,x,P,R,S]);u.useEffect(()=>{if($!=="INVENTORY"||!e)return;let s=!1;return Ne(!0),_e.getFleetSoftware(e,{unitId:g!=="ALL"?g:null}).then(o=>{s||ge(Array.isArray(o==null?void 0:o.catalog)?o.catalog:[])}).catch(()=>{s||ge([])}).finally(()=>{s||Ne(!1)}),()=>{s=!0}},[$,e,g]);const n=u.useMemo(()=>{var we;let s=0,o=0,r=0,a=0,c=0,h=0,b=0,k=0;for(const E of j){const J=De(E),O=E.health_status==="OFFLINE";J==="LAPTOP"?(b+=1,O&&(k+=1)):(c+=1,O&&(h+=1)),E.health_status==="CRITICAL"?r+=1:E.health_status==="WARNING"?o+=1:O?a+=1:s+=1}let K=0,ne=0,le=0,Ce=0,$e=0,Se=0,Ee=0;for(const E of C){const J=!E.maintenance_mode&&E.health_status==="OFFLINE";if(E.device_type==="PRINTER"){$e+=1,J&&(Se+=1);const O=(we=E.metrics)==null?void 0:we.min_toner_pct;O!=null&&Number(O)<=15&&(Ee+=1)}E.maintenance_mode||(E.health_status==="CRITICAL"?le+=1:E.health_status==="WARNING"?ne+=1:J?Ce+=1:K+=1)}const ce=j.length+C.length,Re=s+o+r+K+ne+le,ot=ce>0?Math.round(Re/ce*100):0,at=D.filter(E=>E.severity==="CRITICAL").length;return{total:ce,online:Re,onlinePct:ot,pcNormal:s,pcWarning:o,pcCritical:r,pcOffline:a,netNormal:K,netWarning:ne,netCritical:le,netOffline:Ce,desktops:c,desktopsOff:h,laptops:b,laptopsOff:k,printers:$e,printersOff:Se,lowToner:Ee,criticalAlerts:at}},[j,C,D]),Y=u.useMemo(()=>{var o,r;const s=[];for(const a of j){if(a.health_status==="NORMAL")continue;const h=De(a)==="LAPTOP",b=Te(a,S),k=a.health_status==="CRITICAL"?0:b.isOffline24h?1:a.health_status==="WARNING"?2:3;s.push({key:`m-${a.id}`,kind:h?"LAPTOP":"DESKTOP",typeLabel:h?"Notebook":"Desktop",name:v(a.hostname),sub:[a.os_version?v(String(a.os_version)).replace(/^Microsoft\s+/i,""):null,a.logged_user&&a.health_status!=="OFFLINE"?`usuário ${a.logged_user}`:a.ip_address].filter(Boolean).join(" · "),location:[v(a.unit_name||R.get(Number(a.unit_id))||"—"),a.sector_name?v(a.sector_name):null].filter(Boolean).join(" · "),status:a.health_status,detail:Bt(a,S),priority:k,onClick:()=>_==null?void 0:_(a)})}for(const a of C){if(a.maintenance_mode)continue;const c=a.device_type==="PRINTER"&&((o=a.metrics)==null?void 0:o.min_toner_pct)!==null&&((r=a.metrics)==null?void 0:r.min_toner_pct)!==void 0&&Number(a.metrics.min_toner_pct)<=15;if(a.health_status==="NORMAL"&&!c)continue;const h=a.health_status==="NORMAL"&&c?"WARNING":a.health_status;s.push({key:`nd-${a.id}`,kind:a.device_type==="PRINTER"?"PRINTER":"NET",typeLabel:a.device_type==="PRINTER"?"Impressora":a.device_type==="UPS"?"Nobreak":a.device_type==="ACCESS_POINT"?"Access Point":"Switch / Rede",name:v(a.name||a.ip_address),sub:`${a.ip_address||""}${a.model?` · ${v(a.model)}`:""}`,location:v(R.get(Number(a.unit_id))||a.unit_name||"—"),status:h,detail:c?`Toner ${Number(a.metrics.min_toner_pct)}%`:a.health_status==="OFFLINE"?ee(a.last_seen_at,S):"Verificar ativo",priority:h==="CRITICAL"?0:h==="WARNING"?2:3,onClick:()=>f==null?void 0:f({unitId:a.unit_id,tab:a.device_type==="PRINTER"?"PRINTERS":"NETWORK_DEVICES"})})}return s.filter(a=>U==="ALL"||a.kind===U).sort((a,c)=>a.priority-c.priority||a.name.localeCompare(c.name,"pt-BR"))},[j,C,U,S,R,_,f]),d=(s={})=>f==null?void 0:f({unitId:g!=="ALL"?g:void 0,...s}),He=u.useMemo(()=>{const s=new Map;let o=0;for(const c of j){const h=nt(c);h>0?s.set(h,(s.get(h)||0)+1):o+=1}const r=["#D97706","#52B788","#2D6A4F","#1B4332","#0F766E"],a=[...s.entries()].sort((c,h)=>c[0]-h[0]).map(([c,h],b)=>({key:`ram-${c}`,label:`${c} GB`,count:h,color:c<=4?"#D97706":r[Math.min(b+(c<=4?0:1),r.length-1)],onClick:()=>d({ram:String(c)})}));return o>0&&a.push({key:"ram-unknown",label:"Não informada",count:o,color:"#94A3B8",onClick:()=>d({ram:"UNKNOWN"})}),a},[j,g]),Ke=u.useMemo(()=>{const s={WIN11:0,WIN10:0,SERVER:0,OTHER:0};for(const o of j)s[Pt(o)]+=1;return[{key:"WIN11",label:"Windows 11",count:s.WIN11,color:"#2D6A4F",onClick:()=>d({os:"WIN11"})},{key:"WIN10",label:"Windows 10",count:s.WIN10,color:"#52B788",onClick:()=>d({os:"WIN10"})},{key:"SERVER",label:"Windows Server",count:s.SERVER,color:"#0F766E",onClick:()=>d({os:"SERVER"})},{key:"OTHER",label:"Outros / Linux",count:s.OTHER,color:"#94A3B8",onClick:()=>d({os:"OTHER"})}].filter(o=>o.count>0||o.key==="WIN11"||o.key==="WIN10")},[j,g]),Ue=u.useMemo(()=>{const s={SSD:0,HDD:0,UNKNOWN:0};for(const r of j)s[Ot(r)]+=1;const o=[{key:"SSD",label:"SSD / NVMe",count:s.SSD,color:"#2D6A4F",onClick:()=>d({diskType:"SSD"})},{key:"HDD",label:"HD (Mecânico)",count:s.HDD,color:"#D97706",onClick:()=>d({diskType:"HDD"})}];return s.UNKNOWN>0&&o.push({key:"UNKNOWN",label:"Não informado",count:s.UNKNOWN,color:"#94A3B8"}),o},[j,g]),Ge=u.useMemo(()=>{const s=new Map;for(const b of j){const k=Lt(b);s.set(k,(s.get(k)||0)+1)}const o=[...s.entries()].sort((b,k)=>k[1]-b[1]),r=o.slice(0,4),a=o.slice(4).reduce((b,[,k])=>b+k,0),c=["#1B4332","#2D6A4F","#52B788","#0F766E","#94A3B8"],h=r.map(([b,k],K)=>({key:`br-${b}`,label:b,count:k,color:b==="Outros"?"#94A3B8":c[K%c.length],onClick:b!=="Outros"?()=>d({search:b}):void 0}));return a>0&&h.push({key:"br-rest",label:"Outros",count:a,color:"#94A3B8"}),h},[j,g]),Ye=u.useMemo(()=>[...be].filter(s=>Number(s.machine_count||0)>0).sort((s,o)=>Number(o.machine_count||0)-Number(s.machine_count||0)).slice(0,8).map(s=>({key:s.key||s.software_name,label:v(s.software_name),value:Number(s.machine_count||0),color:"#2D6A4F",onClick:()=>d({tab:"SOFTWARE"})})),[be,g]),qe=u.useMemo(()=>{const s=new Map;for(const o of j){if(Number(o.disk_usage_pct||0)<85)continue;const r=Number(o.unit_id||0),a=v(o.unit_name||R.get(r)||"Unidade");s.has(r)||s.set(r,{uid:r,name:a,count:0}),s.get(r).count+=1}return[...s.values()].sort((o,r)=>r.count-o.count).slice(0,8).map(o=>({key:`df-${o.uid}`,label:o.name,value:o.count,color:"#D97706",onClick:()=>d({unitId:o.uid,status:"ALL"})}))},[j,R]),Je=u.useMemo(()=>[{key:"NORMAL",label:"Online",count:n.netNormal,color:"#2D6A4F",onClick:()=>d({tab:"NETWORK_DEVICES"})},{key:"WARNING",label:"Atenção",count:n.netWarning,color:"#D97706",onClick:()=>d({tab:"NETWORK_DEVICES"})},{key:"CRITICAL",label:"Crítico",count:n.netCritical,color:"#C81E1E",onClick:()=>d({tab:"NETWORK_DEVICES"})},{key:"OFFLINE",label:"Offline",count:n.netOffline,color:"#94A3B8",onClick:()=>d({tab:"NETWORK_DEVICES"})}],[n,g]),Qe=u.useMemo(()=>{const s={PRINTER:0,SWITCH:0,AP:0,UPS:0};for(const o of C)o.device_type==="PRINTER"?s.PRINTER+=1:o.device_type==="SWITCH"||o.device_type==="ROUTER"?s.SWITCH+=1:o.device_type==="ACCESS_POINT"?s.AP+=1:o.device_type==="UPS"&&(s.UPS+=1);return[{key:"PRINTER",label:"Impressoras",count:s.PRINTER,color:"#1B4332",onClick:()=>d({tab:"PRINTERS"})},{key:"SWITCH",label:"Switches / Roteadores",count:s.SWITCH,color:"#2D6A4F",onClick:()=>d({tab:"NETWORK_DEVICES"})},{key:"AP",label:"Access Points",count:s.AP,color:"#52B788",onClick:()=>d({tab:"NETWORK_DEVICES"})},{key:"UPS",label:"Nobreaks",count:s.UPS,color:"#0F766E",onClick:()=>d({tab:"NETWORK_DEVICES"})}]},[C,g]),Xe=u.useMemo(()=>{var c;let s=0,o=0,r=0,a=0;for(const h of C){if(h.device_type!=="PRINTER")continue;const b=(c=h.metrics)==null?void 0:c.min_toner_pct;if(b==null||!Number.isFinite(Number(b)))a+=1;else{const k=Number(b);k>50?s+=1:k>=15?o+=1:r+=1}}return[{key:"HIGH",label:"Acima de 50%",count:s,color:"#2D6A4F",onClick:()=>d({tab:"PRINTERS"})},{key:"MID",label:"De 15% a 50%",count:o,color:"#D97706",onClick:()=>d({tab:"PRINTERS"})},{key:"LOW",label:"Abaixo de 15%",count:r,color:"#C81E1E",onClick:()=>d({tab:"PRINTERS"})},{key:"UNK",label:"OK / Sem % numérico",count:a,color:"#94A3B8",onClick:()=>d({tab:"PRINTERS"})}]},[C,g]),Ze=u.useMemo(()=>[{key:"NORMAL",label:"Saudáveis",count:n.pcNormal,color:"#2D6A4F",onClick:()=>d({status:"NORMAL"})},{key:"WARNING",label:"Atenção",count:n.pcWarning,color:"#D97706",onClick:()=>d({status:"WARNING"})},{key:"CRITICAL",label:"Críticos",count:n.pcCritical,color:"#C81E1E",onClick:()=>d({status:"CRITICAL"})},{key:"OFFLINE",label:"Offline",count:n.pcOffline,color:"#94A3B8",onClick:()=>d({status:"OFFLINE"})}],[n,g]),et=u.useMemo(()=>{var o;const s=new Map;for(const r of C){if(r.device_type!=="PRINTER")continue;const a=Number(F==="TODAY"?r.pages_today||0:((o=r.metrics)==null?void 0:o.page_count)||0);if(a<=0)continue;const c=Number(r.unit_id||0),h=v(R.get(c)||r.unit_name||"Unidade");s.has(c)||s.set(c,{uid:c,name:h,value:0}),s.get(c).value+=a}return[...s.values()].sort((r,a)=>a.value-r.value).slice(0,8).map(r=>({key:`pg-${r.uid}`,label:r.name,value:r.value,color:"#2D6A4F",onClick:()=>d({unitId:r.uid,tab:"PRINTERS"})}))},[C,F,R]),tt=u.useMemo(()=>{var o,r;const s=new Map;for(const a of C){if(a.maintenance_mode)continue;const c=a.device_type==="PRINTER"&&((o=a.metrics)==null?void 0:o.min_toner_pct)!==null&&((r=a.metrics)==null?void 0:r.min_toner_pct)!==void 0&&Number(a.metrics.min_toner_pct)<=15;if(a.health_status==="NORMAL"&&!c)continue;const h=Number(a.unit_id||0),b=v(R.get(h)||a.unit_name||"Unidade");s.has(h)||s.set(h,{uid:h,name:b,value:0,crit:!1});const k=s.get(h);k.value+=1,(a.health_status==="CRITICAL"||a.health_status==="OFFLINE")&&(k.crit=!0)}return[...s.values()].sort((a,c)=>c.value-a.value).slice(0,8).map(a=>({key:`ni-${a.uid}`,label:a.name,value:a.value,color:a.crit?"#C81E1E":"#D97706",onClick:()=>d({unitId:a.uid,tab:"NETWORK_DEVICES"})}))},[C,R]),st=`${j.length} ${j.length===1?"computador":"computadores"} · ${C.length} ${C.length===1?"ativo de rede":"ativos de rede"}${B?" · Tempo real ativo":""}`,q=Math.max(1,n.total),oe=n.pcNormal+n.netNormal,ae=n.pcWarning+n.netWarning,re=n.pcCritical+n.netCritical,ie=n.pcOffline+n.netOffline;return t.jsxs(mt,{"data-analytics-view":"root",children:[t.jsxs(pt,{children:[t.jsxs("div",{className:"h-copy",children:[t.jsx("h1",{children:$==="OVERVIEW"?"Visão geral do parque":$==="INVENTORY"?"Inventário em gráficos":"Rede e impressoras em gráficos"}),t.jsx("p",{children:st})]}),t.jsxs("div",{className:"h-controls",children:[t.jsxs(Pe,{"aria-label":"Filtrar gráficos por bairro",value:T,onChange:s=>{te(s.target.value),xe("ALL")},children:[t.jsxs("option",{value:"ALL",children:["Todos os bairros (",ve.length,")"]}),ve.map(s=>t.jsx("option",{value:s.key,children:s.label},s.key))]}),t.jsxs(Pe,{"aria-label":"Filtrar gráficos por unidade",value:g,onChange:s=>xe(s.target.value),children:[t.jsxs("option",{value:"ALL",children:["Todas as unidades (",G.length,")"]}),G.map(s=>t.jsx("option",{value:String(s.id),children:v(s.name)},s.id))]}),t.jsxs(ht,{type:"button",onClick:()=>W==null?void 0:W(),children:[t.jsx(lt,{size:13}),t.jsx("span",{children:"Atualizar"})]})]})]}),t.jsxs(xt,{role:"tablist","aria-label":"Visões analíticas",children:[t.jsx(ue,{type:"button",role:"tab","aria-selected":$==="OVERVIEW",$active:$==="OVERVIEW",onClick:()=>H("OVERVIEW"),children:"Visão geral"}),t.jsx(ue,{type:"button",role:"tab","aria-selected":$==="INVENTORY",$active:$==="INVENTORY",onClick:()=>H("INVENTORY"),children:"Inventário e hardware"}),t.jsx(ue,{type:"button",role:"tab","aria-selected":$==="NETWORK",$active:$==="NETWORK",onClick:()=>H("NETWORK"),children:"Rede e impressoras"})]}),$==="OVERVIEW"&&t.jsxs(t.Fragment,{children:[t.jsxs(ft,{"aria-label":"Indicadores executivos do parque",children:[t.jsxs(Q,{type:"button",$pillBg:"rgba(45, 106, 79, 0.10)",$pillColor:"#1B4332",onClick:()=>d({status:"ALL"}),children:[t.jsx("span",{className:"k-title",children:"Dispositivos monitorados"}),t.jsx("span",{className:"k-value",children:n.total.toLocaleString("pt-BR")}),t.jsxs("span",{className:"k-pill",children:[j.length," PCs · ",C.length," rede"]})]}),t.jsxs(Q,{type:"button",$pillBg:"rgba(45, 106, 79, 0.10)",$pillColor:"#1B4332",onClick:()=>d({status:"ONLINE"}),children:[t.jsx("span",{className:"k-title",children:"Online agora"}),t.jsx("span",{className:"k-value",children:n.online.toLocaleString("pt-BR")}),t.jsxs("span",{className:"k-pill",children:[n.onlinePct,"% do parque"]})]}),t.jsxs(Q,{type:"button",$pillBg:n.criticalAlerts>0?"rgba(200, 30, 30, 0.10)":D.length>0?"rgba(180, 83, 9, 0.11)":"rgba(45, 106, 79, 0.10)",$pillColor:n.criticalAlerts>0?"#C81E1E":D.length>0?"#B45309":"#1B4332",onClick:()=>l==null?void 0:l(),children:[t.jsx("span",{className:"k-title",children:"Alertas abertos"}),t.jsx("span",{className:"k-value",children:D.length.toLocaleString("pt-BR")}),t.jsx("span",{className:"k-pill",children:n.criticalAlerts>0?`${n.criticalAlerts} ${n.criticalAlerts===1?"crítico":"críticos"}`:D.length>0?"Nenhum crítico":"Tudo normal"})]}),t.jsxs(Q,{type:"button",$pillBg:n.lowToner>0?"rgba(180, 83, 9, 0.12)":"rgba(45, 106, 79, 0.10)",$pillColor:n.lowToner>0?"#B45309":"#1B4332",onClick:()=>d({tab:"PRINTERS"}),children:[t.jsx("span",{className:"k-title",children:"Toner crítico"}),t.jsx("span",{className:"k-value",children:n.lowToner.toLocaleString("pt-BR")}),t.jsx("span",{className:"k-pill",children:n.lowToner>0?"abaixo de 15%":"Níveis normais"})]})]}),t.jsxs(z,{"data-dashboard-energy-card":"true",children:[t.jsxs(V,{children:[t.jsxs("div",{className:"ch-titles",children:[t.jsx("h2",{children:"Energia elétrica — leitura rápida em reais"}),t.jsxs("span",{className:"ch-sub",children:["Quanto os equipamentos ligados estão gastando agora, o custo de ontem e a comparação semanal",p!=null&&p.isScaledEstimate?" (estimativa proporcional por localidade)":""]})]}),t.jsxs(me,{type:"button",onClick:()=>I?I():l==null?void 0:l(),children:[t.jsx("span",{children:"Abrir análise de energia"}),t.jsx(de,{size:13})]})]}),Me&&!p?t.jsx(M,{children:"Calculando custos de energia em tempo real..."}):p?t.jsxs(Tt,{children:[t.jsxs(X,{$dot:"#2D6A4F",children:[t.jsxs("span",{className:"em-label",children:[t.jsx("span",{className:"em-dot"}),"Online agora (gastando)"]}),t.jsxs("span",{className:"em-val",children:[A(p.liveCostPerHourBrl),"/h"]}),t.jsxs("span",{className:"em-sub",children:[p.onlineAssets," ativos ligados · ",ut(p.liveWatts)," agora"]})]}),t.jsxs(X,{$dot:"#D97706",children:[t.jsxs("span",{className:"em-label",children:[t.jsx("span",{className:"em-dot"}),"Gasto de ontem"]}),t.jsx("span",{className:"em-val",children:p.yesterday.hasData?A(p.yesterday.totalBrl):"Sem registro"}),p.yesterday.hasData&&t.jsxs("div",{className:"em-bar","aria-hidden":"true",children:[t.jsx("div",{style:{width:`${p.yesterday.totalKwh>0?p.yesterday.workKwh/p.yesterday.totalKwh*100:100}%`,background:"#2D6A4F"}}),t.jsx("div",{style:{width:`${p.yesterday.totalKwh>0?p.yesterday.afterHoursKwh/p.yesterday.totalKwh*100:0}%`,background:"#D97706"}})]}),t.jsx("span",{className:"em-sub",children:p.yesterday.hasData?`Expediente ${A(p.yesterday.workBrl)} · Fora ${A(p.yesterday.afterHoursBrl)}`:"Aguardando fechamento do ciclo diário"})]}),t.jsxs(X,{$dot:"#0F766E",children:[t.jsxs("span",{className:"em-label",children:[t.jsx("span",{className:"em-dot"}),"Últimos 7 dias"]}),t.jsx("span",{className:"em-val",children:A(p.thisWeek7d.totalBrl)}),t.jsx("span",{className:"em-sub",children:p.lastWeek7d.hasData?t.jsxs(t.Fragment,{children:["Semana anterior: ",t.jsx("strong",{children:A(p.lastWeek7d.totalBrl)}),p.weekDeltaPct!==null&&t.jsxs("span",{style:{marginLeft:6,fontWeight:700,color:p.weekDeltaPct<=0?"#2D6A4F":"#B45309"},children:["(",p.weekDeltaPct>0?`+${p.weekDeltaPct}%`:`${p.weekDeltaPct}%`,")"]})]}):`Projeção mensal: ~${A(p.projectedMonthCostBrl)}`})]}),t.jsxs(X,{$dot:"#64748B",children:[t.jsxs("span",{className:"em-label",children:[t.jsx("span",{className:"em-dot"}),"Desligados agora (Off)"]}),t.jsxs("span",{className:"em-val",children:[p.offlineAssets," ativos"]}),t.jsxs("span",{className:"em-sub",children:["Economizando ~",A(p.offlineSavedPerHourBrl),"/h · Gasto deles (30d):"," ",t.jsx("strong",{children:A(p.offlineHistoricalCostBrl)})]})]})]}):t.jsx(M,{children:"Dados de energia indisponíveis no momento."})]}),t.jsxs(bt,{children:[t.jsxs(z,{children:[t.jsx(V,{children:t.jsxs("div",{className:"ch-titles",children:[t.jsx("h2",{children:"Saúde do parque"}),t.jsx("span",{className:"ch-sub",children:"Distribuição combinada de estações e ativos de rede"})]})}),t.jsxs(gt,{"aria-hidden":"true",children:[oe>0&&t.jsx("div",{className:"hb-seg",style:{width:`${oe/q*100}%`,background:"#2D6A4F"}}),ae>0&&t.jsx("div",{className:"hb-seg",style:{width:`${ae/q*100}%`,background:"#D97706"}}),re>0&&t.jsx("div",{className:"hb-seg",style:{width:`${re/q*100}%`,background:"#C81E1E"}}),ie>0&&t.jsx("div",{className:"hb-seg",style:{width:`${ie/q*100}%`,background:"#94A3B8"}})]}),t.jsxs(Nt,{children:[t.jsxs("span",{className:"hl-item",children:[t.jsx("span",{className:"hl-dot",style:{background:"#2D6A4F"}}),"Saudáveis ",t.jsx("strong",{children:oe})]}),t.jsxs("span",{className:"hl-item",children:[t.jsx("span",{className:"hl-dot",style:{background:"#D97706"}}),"Atenção ",t.jsx("strong",{children:ae})]}),t.jsxs("span",{className:"hl-item",children:[t.jsx("span",{className:"hl-dot",style:{background:"#C81E1E"}}),"Críticos ",t.jsx("strong",{children:re})]}),t.jsxs("span",{className:"hl-item",children:[t.jsx("span",{className:"hl-dot",style:{background:"#94A3B8"}}),"Offline ",t.jsx("strong",{children:ie})]})]}),t.jsxs(yt,{children:[t.jsxs(pe,{type:"button",$footColor:n.desktopsOff>0?"#B45309":"#2D6A4F",onClick:()=>d({chassis:"DESKTOP"}),children:[t.jsxs("span",{className:"mc-head",children:[t.jsx(Le,{size:13}),"Desktops"]}),t.jsx("span",{className:"mc-val",children:n.desktops}),t.jsx("span",{className:"mc-foot",children:n.desktopsOff>0?`${n.desktopsOff} offline`:"Todos online"})]}),t.jsxs(pe,{type:"button",$footColor:n.laptopsOff>0?"#B45309":"#2D6A4F",onClick:()=>d({chassis:"LAPTOP"}),children:[t.jsxs("span",{className:"mc-head",children:[t.jsx(Le,{size:13}),"Notebooks"]}),t.jsx("span",{className:"mc-val",children:n.laptops}),t.jsx("span",{className:"mc-foot",children:n.laptopsOff>0?`${n.laptopsOff} offline`:"Todos online"})]}),t.jsxs(pe,{type:"button",$footColor:n.printersOff>0?"#C81E1E":"#2D6A4F",onClick:()=>d({tab:"PRINTERS"}),children:[t.jsxs("span",{className:"mc-head",children:[t.jsx(ct,{size:13}),"Impressoras"]}),t.jsx("span",{className:"mc-val",children:n.printers}),t.jsx("span",{className:"mc-foot",children:n.printersOff>0?`${n.printersOff} offline`:C.length>n.printers?`+${C.length-n.printers} rede`:"Todas online"})]})]})]}),t.jsxs(z,{children:[t.jsxs(V,{children:[t.jsxs("div",{className:"ch-titles",children:[t.jsx("h2",{children:"Alertas recentes"}),t.jsx("span",{className:"ch-sub",children:"Ocorrências abertas priorizadas por gravidade"})]}),t.jsxs(me,{type:"button",onClick:()=>l==null?void 0:l(),children:[t.jsx("span",{children:"Ver todos"}),t.jsx(de,{size:13})]})]}),D.length===0?t.jsxs(M,{children:[t.jsx(he,{size:18,color:"#2D6A4F"}),t.jsx("span",{children:"Nenhum alerta aberto no escopo atual."})]}):t.jsx(jt,{children:D.slice(0,5).map(s=>{const o=s.severity==="CRITICAL";return t.jsxs(vt,{type:"button",onClick:()=>{if(s.machine_id){const r=x.find(a=>Number(a.id)===Number(s.machine_id));if(r){_==null||_(r);return}}l==null||l()},children:[t.jsx(Oe,{$bg:o?"rgba(200, 30, 30, 0.10)":"rgba(180, 83, 9, 0.12)",$color:o?"#C81E1E":"#B45309",children:o?"Crítico":"Atenção"}),t.jsxs("div",{style:{minWidth:0},children:[t.jsx("div",{className:"al-msg",children:s.message}),t.jsxs("div",{className:"al-meta",children:[s.location,s.created_at?` · ${ee(s.created_at,S)}`:""]})]})]},s.id)})})]})]}),t.jsxs(z,{children:[t.jsxs(V,{children:[t.jsxs("div",{className:"ch-titles",children:[t.jsx("h2",{children:"Dispositivos que precisam de atenção"}),t.jsx("span",{className:"ch-sub",children:"Estações críticas, em atenção, desligadas ou impressoras com toner baixo"})]}),t.jsx(kt,{role:"group","aria-label":"Filtrar dispositivos por tipo",children:[{id:"ALL",label:"Todos"},{id:"DESKTOP",label:"Desktops"},{id:"LAPTOP",label:"Notebooks"},{id:"PRINTER",label:"Impressoras"}].map(s=>t.jsx(Ct,{type:"button",$active:U===s.id,onClick:()=>ze(s.id),children:s.label},s.id))})]}),Y.length===0?t.jsxs(M,{children:[t.jsx(he,{size:18,color:"#2D6A4F"}),t.jsx("span",{children:"Nenhum dispositivo precisando de atenção neste filtro."})]}):t.jsxs(t.Fragment,{children:[t.jsx($t,{children:t.jsxs(St,{children:[t.jsx("thead",{children:t.jsxs("tr",{children:[t.jsx("th",{children:"Dispositivo"}),t.jsx("th",{children:"Tipo"}),t.jsx("th",{children:"Local"}),t.jsx("th",{children:"Status"}),t.jsx("th",{className:"t-right",children:"Detalhe / Conexão"})]})}),t.jsx("tbody",{children:Y.slice(0,10).map(s=>{const o=s.status==="CRITICAL",r=s.status==="WARNING";return t.jsxs("tr",{onClick:s.onClick,children:[t.jsxs("td",{children:[t.jsx("div",{className:"t-main",children:s.name}),s.sub&&t.jsx("div",{className:"t-sub",children:s.sub})]}),t.jsx("td",{children:s.typeLabel}),t.jsx("td",{children:s.location}),t.jsx("td",{children:t.jsx(Oe,{$bg:o?"rgba(200, 30, 30, 0.10)":r?"rgba(180, 83, 9, 0.12)":"rgba(100, 116, 139, 0.12)",$color:o?"#C81E1E":r?"#B45309":"#475569",children:o?"Crítico":r?"Atenção":"Offline"})}),t.jsx("td",{className:"t-right",style:{color:"#526058"},children:s.detail})]},s.key)})})]})}),Y.length>10&&t.jsx("div",{style:{display:"flex",justifyContent:"flex-end"},children:t.jsxs(me,{type:"button",onClick:()=>d({status:"ATTENTION"}),children:[t.jsxs("span",{children:["Ver todos os ",Y.length," no Inventário"]}),t.jsx(de,{size:13})]})})]})]})]}),$==="INVENTORY"&&t.jsxs(t.Fragment,{children:[t.jsxs(Be,{"aria-label":"Distribuição de hardware do parque",children:[t.jsx(L,{title:"Memória RAM instalada",subtitle:"Por computador (capacidade nominal)",totalLabel:"computadores",items:He}),t.jsx(L,{title:"Sistema operacional",subtitle:"Versão do Windows reportada",totalLabel:"computadores",items:Ke}),t.jsx(L,{title:"Tipo de armazenamento",subtitle:"Disco principal do sistema",totalLabel:"computadores",items:Ue}),t.jsx(L,{title:"Fabricantes",subtitle:"Marca identificada no inventário",totalLabel:"computadores",items:Ge})]}),t.jsxs(We,{children:[t.jsx(Z,{title:"Programas mais instalados",subtitle:`Top 8 no escopo (${j.length} computadores)`,items:Ye,loading:Ve,emptyText:"Nenhum software inventariado neste escopo ainda.",barColor:"#2D6A4F"}),t.jsx(Z,{title:"Disco quase cheio, por local",subtitle:"Computadores com ≥85% do disco ocupado",items:qe,emptyText:"Nenhuma estação com disco acima de 85%.",barColor:"#D97706"})]})]}),$==="NETWORK"&&t.jsxs(t.Fragment,{children:[t.jsxs(Be,{"aria-label":"Indicadores de rede e impressoras",children:[t.jsx(L,{title:"Status dos ativos de rede",subtitle:"SNMP, IPP e sondagem LAN",totalLabel:"ativos",items:Je}),t.jsx(L,{title:"Tipos de ativos",subtitle:"Infraestrutura monitorada",totalLabel:"ativos",items:Qe}),t.jsx(L,{title:"Toner das impressoras",subtitle:"Menor nível reportado",totalLabel:"impressoras",items:Xe}),t.jsx(L,{title:"Saúde das estações",subtitle:"Computadores no escopo",totalLabel:"computadores",items:Ze})]}),t.jsxs(We,{children:[t.jsx(Z,{title:F==="TODAY"?"Páginas impressas hoje":"Páginas impressas (total)",subtitle:"Contadores reais por unidade",headerRight:t.jsxs(It,{role:"group","aria-label":"Período de impressão",children:[t.jsx("button",{type:"button","data-active":F==="TODAY",onClick:()=>fe("TODAY"),children:"Hoje"}),t.jsx("button",{type:"button","data-active":F==="TOTAL",onClick:()=>fe("TOTAL"),children:"Total"})]}),items:et,emptyText:F==="TODAY"?"Nenhuma página impressa registrada hoje.":"Nenhum contador SNMP/IPP reportado ainda.",barColor:"#2D6A4F"}),t.jsx(Z,{title:"Incidentes de rede e toner",subtitle:"Ativos com alerta, offline ou toner ≤15%",items:tt,emptyText:"Nenhum incidente de rede ou toner no escopo.",barColor:"#C81E1E"})]})]})]})}export{zt as AnalyticsDashboardView,zt as default};
