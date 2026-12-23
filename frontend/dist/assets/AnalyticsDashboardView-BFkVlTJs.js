import{r as m,V as ke,a4 as Je,X as ve,B as Xe,f as y,d as je,A as Qe,a as Ce,$ as Ze,j as t,G as et,ae as Ee,a0 as tt,av as $e,o as ne,h as u}from"./index-CXtGj_o6.js";const ot=u.div`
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
`,st=u.header`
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
`,_e=u.select`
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
`,rt=u.button`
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
`,it=u.nav`
  display: flex;
  align-items: center;
  gap: 6px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  overflow-x: auto;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`,ie=u.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 38px;
  padding: 0 14px;
  border: none;
  background: transparent;
  color: ${({$active:e,theme:a})=>e?a.colors.brandPrimary:a.colors.textSecondary};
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
    background: ${({$active:e,theme:a})=>e?a.colors.brandPrimary:"transparent"};
  }
`,at=u.section`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 1020px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 540px) {
    grid-template-columns: 1fr;
  }
`,G=u.button`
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
`,V=u.section`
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
`,F=u.div`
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
`,Se=u.button`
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
`,nt=u.div`
  display: grid;
  grid-template-columns: minmax(0, 1.18fr) minmax(0, 0.92fr);
  gap: 16px;

  @media (max-width: 1020px) {
    grid-template-columns: 1fr;
  }
`,lt=u.div`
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
`,ct=u.div`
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
`,dt=u.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-top: 2px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`,ae=u.button`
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
`,ut=u.div`
  display: flex;
  flex-direction: column;
`,pt=u.button`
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
`,Re=u.span`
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
`,mt=u.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,ft=u.button`
  height: 28px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:e,theme:a})=>e?"rgba(45, 106, 79, 0.35)":a.colors.borderSubtle};
  background: ${({$active:e,theme:a})=>e?a.colors.brandPrimarySubtle:a.colors.bgSurface};
  color: ${({$active:e,theme:a})=>e?a.colors.brandPrimary:a.colors.textSecondary};
  font-family: inherit;
  font-size: 0.74rem;
  font-weight: ${({$active:e})=>e?700:500};
  cursor: pointer;
  transition: background 130ms ease, color 130ms ease, border-color 130ms ease;

  &:hover {
    color: ${({theme:e})=>e.colors.textPrimary};
    border-color: ${({theme:e})=>e.colors.borderStrong};
  }
`,ht=u.div`
  width: 100%;
  overflow-x: auto;
`,xt=u.table`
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
`,Ae=u.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 1180px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 580px) {
    grid-template-columns: 1fr;
  }
`,bt=u.div`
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
`,gt=u.div`
  display: flex;
  flex-direction: column;
  margin-top: 4px;
  border-top: 1px solid rgba(30, 36, 32, 0.06);
  padding-top: 8px;
`,Nt=u.button`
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
    background: ${({$clickable:e,theme:a})=>e?a.colors.bgSurfaceSubtle:"transparent"};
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
`,Ie=u.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`,yt=u.div`
  display: flex;
  flex-direction: column;
  gap: 11px;
`,kt=u.button`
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
    background: ${({$clickable:e,theme:a})=>e?a.colors.bgSurfaceSubtle:"transparent"};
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
`,vt=u.div`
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
`,q=u.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 24px 12px;
  font-size: 0.79rem;
  color: ${({theme:e})=>e.colors.textSecondary};
  text-align: center;
`,jt=/^(to be filled by o\.?e\.?m\.?|system product name|default string|not specified|none|unknown|o\.?e\.?m\.?|invalid|n\/a|-+|0+|system manufacturer)$/i;function Ct(e){const f=[e==null?void 0:e.manufacturer,e==null?void 0:e.hardware_model,e==null?void 0:e.model].map(b=>y(String(b||"")).trim()).filter(b=>b&&!jt.test(b)).join(" ");return/dell|optiplex|latitude|inspiron|vostro|precision/i.test(f)?"Dell":/lenovo|thinkpad|thinkcentre|ideapad|ideacentre/i.test(f)?"Lenovo":/\bhp\b|hewlett|prodesk|elitedesk|probook|pavilion|compaq/i.test(f)?"HP":/positivo|motion|master\s*d/i.test(f)?"Positivo":/acer|aspire|veriton|travelmate/i.test(f)?"Acer":/asus|vivobook|zenbook|expertcenter/i.test(f)?"Asus":/samsung|galaxy\s*book/i.test(f)?"Samsung":/gigabyte|asrock|msi|biostar/i.test(f)?"Placa OEM":/\blg\b/i.test(f)?"LG":"Outros"}function J(e,a){if(!e)return"—";const f=Date.parse(e);if(!Number.isFinite(f))return"—";const b=Math.max(0,Math.floor((a-f)/1e3));if(b<60)return"agora";const g=Math.floor(b/60);if(g<60)return`há ${g} min`;const S=Math.floor(g/60);if(S<24)return`há ${S} h`;const E=Math.floor(S/24);return`há ${E} ${E===1?"dia":"dias"}`}function Te(e,a){return!a||a<=0?"0,0%":`${(e/a*100).toFixed(1).replace(".",",")}%`}function Et(e){const a=String((e==null?void 0:e.os_version)||"").toLowerCase();return/windows\s*11/.test(a)?"WIN11":/windows\s*10/.test(a)?"WIN10":/server/.test(a)?"SERVER":"OTHER"}function $t(e){const a=String((e==null?void 0:e.disk_type)||"").toLowerCase();return a.trim()?a.includes("nvme")||a.includes("ssd")?"SSD":/\bhdd\b|\bhd\b|sata\s*hd|mecan/.test(a)?"HDD":"UNKNOWN":"UNKNOWN"}function _t(e,a){if(e.health_status==="OFFLINE")return J(e.last_seen_at,a);const f=Number(e.cpu_usage_pct||0),b=Number(e.ram_usage_pct||0),g=Number(e.disk_usage_pct||0);return g>=85?`Disco ${Math.round(g)}%`:b>=80?`RAM ${Math.round(b)}%`:f>=80?`CPU ${Math.round(f)}%`:e.health_reason?y(String(e.health_reason)).slice(0,28):J(e.last_seen_at,a)}function T({title:e,subtitle:a,totalLabel:f,items:b=[]}){const g=b.reduce((c,A)=>c+Math.max(0,Number(A.count||0)),0),S=56,E=2*Math.PI*S;let D=0;const h=b.map(c=>{const A=Math.max(0,Number(c.count||0)),C=g>0?A/g*E:0,B=g>0&&A>0&&b.filter(k=>k.count>0).length>1?2.5:0,O=Math.max(0,C-B),X={...c,val:A,dashLen:O,offset:-D};return D+=C,X}),R=b.some(c=>typeof c.onClick=="function");return t.jsxs(V,{children:[t.jsx(F,{children:t.jsxs("div",{className:"ch-titles",children:[t.jsx("h2",{children:e}),a&&t.jsx("span",{className:"ch-sub",children:a})]})}),t.jsxs(bt,{$clickable:R,children:[t.jsxs("svg",{viewBox:"0 0 156 156",role:"img","aria-label":`${e}: ${g} ${f}`,children:[t.jsx("circle",{cx:"78",cy:"78",r:S,fill:"none",stroke:"rgba(30, 36, 32, 0.08)",strokeWidth:"16"}),g>0&&h.filter(c=>c.val>0).map(c=>t.jsx("circle",{className:"d-seg",cx:"78",cy:"78",r:S,fill:"none",stroke:c.color,strokeWidth:"16",strokeDasharray:`${c.dashLen} ${E-c.dashLen}`,strokeDashoffset:c.offset,onClick:c.onClick,children:t.jsx("title",{children:`${c.label}: ${c.val} (${Te(c.val,g)})`})},c.key))]}),t.jsxs("div",{className:"d-center",children:[t.jsx("span",{className:"d-num",children:g.toLocaleString("pt-BR")}),t.jsx("span",{className:"d-unit",children:f})]})]}),t.jsx(gt,{children:h.map(c=>t.jsxs(Nt,{type:"button",$clickable:!!c.onClick,onClick:c.onClick,disabled:!c.onClick,title:c.onClick?`Ver ${c.label} no Inventário`:void 0,children:[t.jsxs("span",{className:"dl-left",children:[t.jsx("span",{className:"dl-dot",style:{background:c.color}}),t.jsx("span",{children:c.label})]}),t.jsxs("span",{className:"dl-right",children:[t.jsx("span",{className:"dl-val",children:c.val.toLocaleString("pt-BR")}),t.jsx("span",{className:"dl-pct",children:Te(c.val,g)})]})]},c.key))})]})}function Y({title:e,subtitle:a,headerRight:f=null,items:b=[],emptyText:g="Sem dados no escopo selecionado.",loading:S=!1,barColor:E="#2D6A4F"}){const D=Math.max(1,...b.map(h=>Number(h.value||0)));return t.jsxs(V,{children:[t.jsxs(F,{children:[t.jsxs("div",{className:"ch-titles",children:[t.jsx("h2",{children:e}),a&&t.jsx("span",{className:"ch-sub",children:a})]}),f]}),S?t.jsx(q,{children:"Carregando dados..."}):b.length===0?t.jsxs(q,{children:[t.jsx(ne,{size:16,color:"#2D6A4F"}),t.jsx("span",{children:g})]}):t.jsx(yt,{children:b.map(h=>{const R=Math.max(4,Math.round(Number(h.value||0)/D*100));return t.jsxs(kt,{type:"button",$clickable:!!h.onClick,onClick:h.onClick,disabled:!h.onClick,title:h.title||`${h.label}: ${h.valueLabel??h.value}`,children:[t.jsx("span",{className:"br-label",children:h.label}),t.jsx("div",{className:"br-track",children:t.jsx("div",{className:"br-fill",style:{width:`${R}%`,background:h.color||E}})}),t.jsx("span",{className:"br-val",children:h.valueLabel??Number(h.value||0).toLocaleString("pt-BR")})]},h.key)})})]})}function Rt({token:e,units:a=[],allMachines:f=[],networkDevices:b=[],alerts:g=[],networkAlerts:S=[],nowTimestamp:E=Date.now(),socketConnected:D=!1,onOpenInventoryWithFilter:h,onOpenMachineInMap:R,onOpenMonitoring:c,onRefreshFleet:A}){const[C,B]=m.useState("OVERVIEW"),[O,X]=m.useState("ALL"),[k,le]=m.useState("ALL"),[z,we]=m.useState("ALL"),[P,ce]=m.useState("TOTAL"),[de,ue]=m.useState([]),[Le,pe]=m.useState(!1),me=m.useMemo(()=>{const o=new Map;for(const s of a){const i=ke(s);o.has(i)||o.set(i,Je(i))}return[...o.entries()].sort((s,i)=>s[0]===ve?1:i[0]===ve?-1:s[1].localeCompare(i[1],"pt-BR",{sensitivity:"base"})).map(([s,i])=>({key:s,label:i}))},[a]),M=m.useMemo(()=>{const o=O==="ALL"?a:a.filter(s=>ke(s)===O);return Xe(o,s=>s.name)},[a,O]),fe=m.useMemo(()=>k!=="ALL"?a.filter(o=>String(o.id)===String(k)):M,[a,M,k]),w=m.useMemo(()=>new Set(fe.map(o=>Number(o.id))),[fe]),_=m.useMemo(()=>{const o=new Map;for(const s of a)o.set(Number(s.id),y(s.name));return o},[a]),N=m.useMemo(()=>f.filter(o=>!Number(o.is_revoked)&&w.has(Number(o.unit_id))),[f,w]),j=m.useMemo(()=>b.filter(o=>w.has(Number(o.unit_id))),[b,w]),I=m.useMemo(()=>{const o=[];for(const s of g){if(s.status==="RESOLVED")continue;const i=f.find(l=>Number(l.id)===Number(s.machine_id)),r=Number(s.unit_id||(i==null?void 0:i.unit_id)||0);r&&!w.has(r)||o.push({id:`al-${s.id||s.incident_key}`,machine_id:s.machine_id?Number(s.machine_id):null,severity:s.severity==="CRITICAL"?"CRITICAL":"WARNING",message:y(s.message||s.metric_name||"Alerta aberto"),location:y(s.unit_name||_.get(r)||"Rede"),created_at:s.triggered_at||s.created_at||null})}for(const s of S){if(s.status==="RESOLVED")continue;const i=Number(s.unit_id||0);i&&!w.has(i)||o.push({id:`na-${s.id}`,machine_id:null,severity:s.severity==="CRITICAL"||s.severity==="OFFLINE"?"CRITICAL":"WARNING",message:y(s.message||s.device_name||"Alerta de rede"),location:y(s.unit_name||_.get(i)||"LAN"),created_at:s.opened_at||null})}for(const s of N)!je(s,E).isOffline24h||g.some(l=>Number(l.machine_id)===Number(s.id)&&l.metric_name==="INACTIVITY_24H"&&l.status!=="RESOLVED")||o.push({id:`inact-${s.id}`,machine_id:Number(s.id),severity:"WARNING",message:`${y(s.hostname)} sem comunicação há mais de 24h`,location:y(s.unit_name||_.get(Number(s.unit_id))||""),created_at:s.last_seen_at||null});return o.sort((s,i)=>s.severity!==i.severity?s.severity==="CRITICAL"?-1:1:(Date.parse(i.created_at||"")||0)-(Date.parse(s.created_at||"")||0))},[g,S,N,f,w,_,E]);m.useEffect(()=>{if(C!=="INVENTORY"||!e)return;let o=!1;return pe(!0),Qe.getFleetSoftware(e,{unitId:k!=="ALL"?k:null}).then(s=>{o||ue(Array.isArray(s==null?void 0:s.catalog)?s.catalog:[])}).catch(()=>{o||ue([])}).finally(()=>{o||pe(!1)}),()=>{o=!0}},[C,e,k]);const n=m.useMemo(()=>{var ye;let o=0,s=0,i=0,r=0,l=0,p=0,x=0,v=0;for(const $ of N){const U=Ce($),L=$.health_status==="OFFLINE";U==="LAPTOP"?(x+=1,L&&(v+=1)):(l+=1,L&&(p+=1)),$.health_status==="CRITICAL"?i+=1:$.health_status==="WARNING"?s+=1:L?r+=1:o+=1}let W=0,oe=0,se=0,he=0,xe=0,be=0,ge=0;for(const $ of j){const U=!$.maintenance_mode&&$.health_status==="OFFLINE";if($.device_type==="PRINTER"){xe+=1,U&&(be+=1);const L=(ye=$.metrics)==null?void 0:ye.min_toner_pct;L!=null&&Number(L)<=15&&(ge+=1)}$.maintenance_mode||($.health_status==="CRITICAL"?se+=1:$.health_status==="WARNING"?oe+=1:U?he+=1:W+=1)}const re=N.length+j.length,Ne=o+s+i+W+oe+se,Ye=re>0?Math.round(Ne/re*100):0,qe=I.filter($=>$.severity==="CRITICAL").length;return{total:re,online:Ne,onlinePct:Ye,pcNormal:o,pcWarning:s,pcCritical:i,pcOffline:r,netNormal:W,netWarning:oe,netCritical:se,netOffline:he,desktops:l,desktopsOff:p,laptops:x,laptopsOff:v,printers:xe,printersOff:be,lowToner:ge,criticalAlerts:qe}},[N,j,I]),K=m.useMemo(()=>{var s,i;const o=[];for(const r of N){if(r.health_status==="NORMAL")continue;const p=Ce(r)==="LAPTOP",x=je(r,E),v=r.health_status==="CRITICAL"?0:x.isOffline24h?1:r.health_status==="WARNING"?2:3;o.push({key:`m-${r.id}`,kind:p?"LAPTOP":"DESKTOP",typeLabel:p?"Notebook":"Desktop",name:y(r.hostname),sub:[r.os_version?y(String(r.os_version)).replace(/^Microsoft\s+/i,""):null,r.logged_user&&r.health_status!=="OFFLINE"?`usuário ${r.logged_user}`:r.ip_address].filter(Boolean).join(" · "),location:[y(r.unit_name||_.get(Number(r.unit_id))||"—"),r.sector_name?y(r.sector_name):null].filter(Boolean).join(" · "),status:r.health_status,detail:_t(r,E),priority:v,onClick:()=>R==null?void 0:R(r)})}for(const r of j){if(r.maintenance_mode)continue;const l=r.device_type==="PRINTER"&&((s=r.metrics)==null?void 0:s.min_toner_pct)!==null&&((i=r.metrics)==null?void 0:i.min_toner_pct)!==void 0&&Number(r.metrics.min_toner_pct)<=15;if(r.health_status==="NORMAL"&&!l)continue;const p=r.health_status==="NORMAL"&&l?"WARNING":r.health_status;o.push({key:`nd-${r.id}`,kind:r.device_type==="PRINTER"?"PRINTER":"NET",typeLabel:r.device_type==="PRINTER"?"Impressora":r.device_type==="UPS"?"Nobreak":r.device_type==="ACCESS_POINT"?"Access Point":"Switch / Rede",name:y(r.name||r.ip_address),sub:`${r.ip_address||""}${r.model?` · ${y(r.model)}`:""}`,location:y(_.get(Number(r.unit_id))||r.unit_name||"—"),status:p,detail:l?`Toner ${Number(r.metrics.min_toner_pct)}%`:r.health_status==="OFFLINE"?J(r.last_seen_at,E):"Verificar ativo",priority:p==="CRITICAL"?0:p==="WARNING"?2:3,onClick:()=>h==null?void 0:h({unitId:r.unit_id,tab:"NETWORK_DEVICES"})})}return o.filter(r=>z==="ALL"||r.kind===z).sort((r,l)=>r.priority-l.priority||r.name.localeCompare(l.name,"pt-BR"))},[N,j,z,E,_,R,h]),d=(o={})=>h==null?void 0:h({unitId:k!=="ALL"?k:void 0,...o}),De=m.useMemo(()=>{const o=new Map;let s=0;for(const l of N){const p=Ze(l);p>0?o.set(p,(o.get(p)||0)+1):s+=1}const i=["#D97706","#52B788","#2D6A4F","#1B4332","#0F766E"],r=[...o.entries()].sort((l,p)=>l[0]-p[0]).map(([l,p],x)=>({key:`ram-${l}`,label:`${l} GB`,count:p,color:l<=4?"#D97706":i[Math.min(x+(l<=4?0:1),i.length-1)],onClick:()=>d({ram:String(l)})}));return s>0&&r.push({key:"ram-unknown",label:"Não informada",count:s,color:"#94A3B8",onClick:()=>d({ram:"UNKNOWN"})}),r},[N,k]),Oe=m.useMemo(()=>{const o={WIN11:0,WIN10:0,SERVER:0,OTHER:0};for(const s of N)o[Et(s)]+=1;return[{key:"WIN11",label:"Windows 11",count:o.WIN11,color:"#2D6A4F",onClick:()=>d({os:"WIN11"})},{key:"WIN10",label:"Windows 10",count:o.WIN10,color:"#52B788",onClick:()=>d({os:"WIN10"})},{key:"SERVER",label:"Windows Server",count:o.SERVER,color:"#0F766E",onClick:()=>d({os:"SERVER"})},{key:"OTHER",label:"Outros / Linux",count:o.OTHER,color:"#94A3B8",onClick:()=>d({os:"OTHER"})}].filter(s=>s.count>0||s.key==="WIN11"||s.key==="WIN10")},[N,k]),Pe=m.useMemo(()=>{const o={SSD:0,HDD:0,UNKNOWN:0};for(const i of N)o[$t(i)]+=1;const s=[{key:"SSD",label:"SSD / NVMe",count:o.SSD,color:"#2D6A4F",onClick:()=>d({diskType:"SSD"})},{key:"HDD",label:"HD (Mecânico)",count:o.HDD,color:"#D97706",onClick:()=>d({diskType:"HDD"})}];return o.UNKNOWN>0&&s.push({key:"UNKNOWN",label:"Não informado",count:o.UNKNOWN,color:"#94A3B8"}),s},[N,k]),Be=m.useMemo(()=>{const o=new Map;for(const x of N){const v=Ct(x);o.set(v,(o.get(v)||0)+1)}const s=[...o.entries()].sort((x,v)=>v[1]-x[1]),i=s.slice(0,4),r=s.slice(4).reduce((x,[,v])=>x+v,0),l=["#1B4332","#2D6A4F","#52B788","#0F766E","#94A3B8"],p=i.map(([x,v],W)=>({key:`br-${x}`,label:x,count:v,color:x==="Outros"?"#94A3B8":l[W%l.length],onClick:x!=="Outros"?()=>d({search:x}):void 0}));return r>0&&p.push({key:"br-rest",label:"Outros",count:r,color:"#94A3B8"}),p},[N,k]),We=m.useMemo(()=>[...de].filter(o=>Number(o.machine_count||0)>0).sort((o,s)=>Number(s.machine_count||0)-Number(o.machine_count||0)).slice(0,8).map(o=>({key:o.key||o.software_name,label:y(o.software_name),value:Number(o.machine_count||0),color:"#2D6A4F",onClick:()=>d({tab:"SOFTWARE"})})),[de,k]),Ve=m.useMemo(()=>{const o=new Map;for(const s of N){if(Number(s.disk_usage_pct||0)<85)continue;const i=Number(s.unit_id||0),r=y(s.unit_name||_.get(i)||"Unidade");o.has(i)||o.set(i,{uid:i,name:r,count:0}),o.get(i).count+=1}return[...o.values()].sort((s,i)=>i.count-s.count).slice(0,8).map(s=>({key:`df-${s.uid}`,label:s.name,value:s.count,color:"#D97706",onClick:()=>d({unitId:s.uid,status:"ALL"})}))},[N,_]),Fe=m.useMemo(()=>[{key:"NORMAL",label:"Online",count:n.netNormal,color:"#2D6A4F",onClick:()=>d({tab:"NETWORK_DEVICES"})},{key:"WARNING",label:"Atenção",count:n.netWarning,color:"#D97706",onClick:()=>d({tab:"NETWORK_DEVICES"})},{key:"CRITICAL",label:"Crítico",count:n.netCritical,color:"#C81E1E",onClick:()=>d({tab:"NETWORK_DEVICES"})},{key:"OFFLINE",label:"Offline",count:n.netOffline,color:"#94A3B8",onClick:()=>d({tab:"NETWORK_DEVICES"})}],[n,k]),ze=m.useMemo(()=>{const o={PRINTER:0,SWITCH:0,AP:0,UPS:0};for(const s of j)s.device_type==="PRINTER"?o.PRINTER+=1:s.device_type==="SWITCH"||s.device_type==="ROUTER"?o.SWITCH+=1:s.device_type==="ACCESS_POINT"?o.AP+=1:s.device_type==="UPS"&&(o.UPS+=1);return[{key:"PRINTER",label:"Impressoras",count:o.PRINTER,color:"#1B4332",onClick:()=>d({tab:"NETWORK_DEVICES"})},{key:"SWITCH",label:"Switches / Roteadores",count:o.SWITCH,color:"#2D6A4F",onClick:()=>d({tab:"NETWORK_DEVICES"})},{key:"AP",label:"Access Points",count:o.AP,color:"#52B788",onClick:()=>d({tab:"NETWORK_DEVICES"})},{key:"UPS",label:"Nobreaks",count:o.UPS,color:"#0F766E",onClick:()=>d({tab:"NETWORK_DEVICES"})}]},[j,k]),Me=m.useMemo(()=>{var l;let o=0,s=0,i=0,r=0;for(const p of j){if(p.device_type!=="PRINTER")continue;const x=(l=p.metrics)==null?void 0:l.min_toner_pct;if(x==null||!Number.isFinite(Number(x)))r+=1;else{const v=Number(x);v>50?o+=1:v>=15?s+=1:i+=1}}return[{key:"HIGH",label:"Acima de 50%",count:o,color:"#2D6A4F",onClick:()=>d({tab:"NETWORK_DEVICES"})},{key:"MID",label:"De 15% a 50%",count:s,color:"#D97706",onClick:()=>d({tab:"NETWORK_DEVICES"})},{key:"LOW",label:"Abaixo de 15%",count:i,color:"#C81E1E",onClick:()=>d({tab:"NETWORK_DEVICES"})},{key:"UNK",label:"OK / Sem % numérico",count:r,color:"#94A3B8",onClick:()=>d({tab:"NETWORK_DEVICES"})}]},[j,k]),Ke=m.useMemo(()=>[{key:"NORMAL",label:"Saudáveis",count:n.pcNormal,color:"#2D6A4F",onClick:()=>d({status:"NORMAL"})},{key:"WARNING",label:"Atenção",count:n.pcWarning,color:"#D97706",onClick:()=>d({status:"WARNING"})},{key:"CRITICAL",label:"Críticos",count:n.pcCritical,color:"#C81E1E",onClick:()=>d({status:"CRITICAL"})},{key:"OFFLINE",label:"Offline",count:n.pcOffline,color:"#94A3B8",onClick:()=>d({status:"OFFLINE"})}],[n,k]),He=m.useMemo(()=>{var s;const o=new Map;for(const i of j){if(i.device_type!=="PRINTER")continue;const r=Number(P==="TODAY"?i.pages_today||0:((s=i.metrics)==null?void 0:s.page_count)||0);if(r<=0)continue;const l=Number(i.unit_id||0),p=y(_.get(l)||i.unit_name||"Unidade");o.has(l)||o.set(l,{uid:l,name:p,value:0}),o.get(l).value+=r}return[...o.values()].sort((i,r)=>r.value-i.value).slice(0,8).map(i=>({key:`pg-${i.uid}`,label:i.name,value:i.value,color:"#2D6A4F",onClick:()=>d({unitId:i.uid,tab:"NETWORK_DEVICES"})}))},[j,P,_]),Ue=m.useMemo(()=>{var s,i;const o=new Map;for(const r of j){if(r.maintenance_mode)continue;const l=r.device_type==="PRINTER"&&((s=r.metrics)==null?void 0:s.min_toner_pct)!==null&&((i=r.metrics)==null?void 0:i.min_toner_pct)!==void 0&&Number(r.metrics.min_toner_pct)<=15;if(r.health_status==="NORMAL"&&!l)continue;const p=Number(r.unit_id||0),x=y(_.get(p)||r.unit_name||"Unidade");o.has(p)||o.set(p,{uid:p,name:x,value:0,crit:!1});const v=o.get(p);v.value+=1,(r.health_status==="CRITICAL"||r.health_status==="OFFLINE")&&(v.crit=!0)}return[...o.values()].sort((r,l)=>l.value-r.value).slice(0,8).map(r=>({key:`ni-${r.uid}`,label:r.name,value:r.value,color:r.crit?"#C81E1E":"#D97706",onClick:()=>d({unitId:r.uid,tab:"NETWORK_DEVICES"})}))},[j,_]),Ge=`${N.length} ${N.length===1?"computador":"computadores"} · ${j.length} ${j.length===1?"ativo de rede":"ativos de rede"}${D?" · Tempo real ativo":""}`,H=Math.max(1,n.total),Q=n.pcNormal+n.netNormal,Z=n.pcWarning+n.netWarning,ee=n.pcCritical+n.netCritical,te=n.pcOffline+n.netOffline;return t.jsxs(ot,{"data-analytics-view":"root",children:[t.jsxs(st,{children:[t.jsxs("div",{className:"h-copy",children:[t.jsx("h1",{children:C==="OVERVIEW"?"Visão geral do parque":C==="INVENTORY"?"Inventário em gráficos":"Rede e impressoras em gráficos"}),t.jsx("p",{children:Ge})]}),t.jsxs("div",{className:"h-controls",children:[t.jsxs(_e,{"aria-label":"Filtrar gráficos por bairro",value:O,onChange:o=>{X(o.target.value),le("ALL")},children:[t.jsxs("option",{value:"ALL",children:["Todos os bairros (",me.length,")"]}),me.map(o=>t.jsx("option",{value:o.key,children:o.label},o.key))]}),t.jsxs(_e,{"aria-label":"Filtrar gráficos por unidade",value:k,onChange:o=>le(o.target.value),children:[t.jsxs("option",{value:"ALL",children:["Todas as unidades (",M.length,")"]}),M.map(o=>t.jsx("option",{value:String(o.id),children:y(o.name)},o.id))]}),t.jsxs(rt,{type:"button",onClick:()=>A==null?void 0:A(),children:[t.jsx(et,{size:13}),t.jsx("span",{children:"Atualizar"})]})]})]}),t.jsxs(it,{role:"tablist","aria-label":"Visões analíticas",children:[t.jsx(ie,{type:"button",role:"tab","aria-selected":C==="OVERVIEW",$active:C==="OVERVIEW",onClick:()=>B("OVERVIEW"),children:"Visão geral"}),t.jsx(ie,{type:"button",role:"tab","aria-selected":C==="INVENTORY",$active:C==="INVENTORY",onClick:()=>B("INVENTORY"),children:"Inventário e hardware"}),t.jsx(ie,{type:"button",role:"tab","aria-selected":C==="NETWORK",$active:C==="NETWORK",onClick:()=>B("NETWORK"),children:"Rede e impressoras"})]}),C==="OVERVIEW"&&t.jsxs(t.Fragment,{children:[t.jsxs(at,{"aria-label":"Indicadores executivos do parque",children:[t.jsxs(G,{type:"button",$pillBg:"rgba(45, 106, 79, 0.10)",$pillColor:"#1B4332",onClick:()=>d({status:"ALL"}),children:[t.jsx("span",{className:"k-title",children:"Dispositivos monitorados"}),t.jsx("span",{className:"k-value",children:n.total.toLocaleString("pt-BR")}),t.jsxs("span",{className:"k-pill",children:[N.length," PCs · ",j.length," rede"]})]}),t.jsxs(G,{type:"button",$pillBg:"rgba(45, 106, 79, 0.10)",$pillColor:"#1B4332",onClick:()=>d({status:"ONLINE"}),children:[t.jsx("span",{className:"k-title",children:"Online agora"}),t.jsx("span",{className:"k-value",children:n.online.toLocaleString("pt-BR")}),t.jsxs("span",{className:"k-pill",children:[n.onlinePct,"% do parque"]})]}),t.jsxs(G,{type:"button",$pillBg:n.criticalAlerts>0?"rgba(200, 30, 30, 0.10)":I.length>0?"rgba(180, 83, 9, 0.11)":"rgba(45, 106, 79, 0.10)",$pillColor:n.criticalAlerts>0?"#C81E1E":I.length>0?"#B45309":"#1B4332",onClick:()=>c==null?void 0:c(),children:[t.jsx("span",{className:"k-title",children:"Alertas abertos"}),t.jsx("span",{className:"k-value",children:I.length.toLocaleString("pt-BR")}),t.jsx("span",{className:"k-pill",children:n.criticalAlerts>0?`${n.criticalAlerts} ${n.criticalAlerts===1?"crítico":"críticos"}`:I.length>0?"Nenhum crítico":"Tudo normal"})]}),t.jsxs(G,{type:"button",$pillBg:n.lowToner>0?"rgba(180, 83, 9, 0.12)":"rgba(45, 106, 79, 0.10)",$pillColor:n.lowToner>0?"#B45309":"#1B4332",onClick:()=>d({tab:"NETWORK_DEVICES"}),children:[t.jsx("span",{className:"k-title",children:"Toner crítico"}),t.jsx("span",{className:"k-value",children:n.lowToner.toLocaleString("pt-BR")}),t.jsx("span",{className:"k-pill",children:n.lowToner>0?"abaixo de 15%":"Níveis normais"})]})]}),t.jsxs(nt,{children:[t.jsxs(V,{children:[t.jsx(F,{children:t.jsxs("div",{className:"ch-titles",children:[t.jsx("h2",{children:"Saúde do parque"}),t.jsx("span",{className:"ch-sub",children:"Distribuição combinada de estações e ativos de rede"})]})}),t.jsxs(lt,{"aria-hidden":"true",children:[Q>0&&t.jsx("div",{className:"hb-seg",style:{width:`${Q/H*100}%`,background:"#2D6A4F"}}),Z>0&&t.jsx("div",{className:"hb-seg",style:{width:`${Z/H*100}%`,background:"#D97706"}}),ee>0&&t.jsx("div",{className:"hb-seg",style:{width:`${ee/H*100}%`,background:"#C81E1E"}}),te>0&&t.jsx("div",{className:"hb-seg",style:{width:`${te/H*100}%`,background:"#94A3B8"}})]}),t.jsxs(ct,{children:[t.jsxs("span",{className:"hl-item",children:[t.jsx("span",{className:"hl-dot",style:{background:"#2D6A4F"}}),"Saudáveis ",t.jsx("strong",{children:Q})]}),t.jsxs("span",{className:"hl-item",children:[t.jsx("span",{className:"hl-dot",style:{background:"#D97706"}}),"Atenção ",t.jsx("strong",{children:Z})]}),t.jsxs("span",{className:"hl-item",children:[t.jsx("span",{className:"hl-dot",style:{background:"#C81E1E"}}),"Críticos ",t.jsx("strong",{children:ee})]}),t.jsxs("span",{className:"hl-item",children:[t.jsx("span",{className:"hl-dot",style:{background:"#94A3B8"}}),"Offline ",t.jsx("strong",{children:te})]})]}),t.jsxs(dt,{children:[t.jsxs(ae,{type:"button",$footColor:n.desktopsOff>0?"#B45309":"#2D6A4F",onClick:()=>d({chassis:"DESKTOP"}),children:[t.jsxs("span",{className:"mc-head",children:[t.jsx(Ee,{size:13}),"Desktops"]}),t.jsx("span",{className:"mc-val",children:n.desktops}),t.jsx("span",{className:"mc-foot",children:n.desktopsOff>0?`${n.desktopsOff} offline`:"Todos online"})]}),t.jsxs(ae,{type:"button",$footColor:n.laptopsOff>0?"#B45309":"#2D6A4F",onClick:()=>d({chassis:"LAPTOP"}),children:[t.jsxs("span",{className:"mc-head",children:[t.jsx(Ee,{size:13}),"Notebooks"]}),t.jsx("span",{className:"mc-val",children:n.laptops}),t.jsx("span",{className:"mc-foot",children:n.laptopsOff>0?`${n.laptopsOff} offline`:"Todos online"})]}),t.jsxs(ae,{type:"button",$footColor:n.printersOff>0?"#C81E1E":"#2D6A4F",onClick:()=>d({tab:"NETWORK_DEVICES"}),children:[t.jsxs("span",{className:"mc-head",children:[t.jsx(tt,{size:13}),"Impressoras"]}),t.jsx("span",{className:"mc-val",children:n.printers}),t.jsx("span",{className:"mc-foot",children:n.printersOff>0?`${n.printersOff} offline`:j.length>n.printers?`+${j.length-n.printers} rede`:"Todas online"})]})]})]}),t.jsxs(V,{children:[t.jsxs(F,{children:[t.jsxs("div",{className:"ch-titles",children:[t.jsx("h2",{children:"Alertas recentes"}),t.jsx("span",{className:"ch-sub",children:"Ocorrências abertas priorizadas por gravidade"})]}),t.jsxs(Se,{type:"button",onClick:()=>c==null?void 0:c(),children:[t.jsx("span",{children:"Ver todos"}),t.jsx($e,{size:13})]})]}),I.length===0?t.jsxs(q,{children:[t.jsx(ne,{size:18,color:"#2D6A4F"}),t.jsx("span",{children:"Nenhum alerta aberto no escopo atual."})]}):t.jsx(ut,{children:I.slice(0,5).map(o=>{const s=o.severity==="CRITICAL";return t.jsxs(pt,{type:"button",onClick:()=>{if(o.machine_id){const i=f.find(r=>Number(r.id)===Number(o.machine_id));if(i){R==null||R(i);return}}c==null||c()},children:[t.jsx(Re,{$bg:s?"rgba(200, 30, 30, 0.10)":"rgba(180, 83, 9, 0.12)",$color:s?"#C81E1E":"#B45309",children:s?"Crítico":"Atenção"}),t.jsxs("div",{style:{minWidth:0},children:[t.jsx("div",{className:"al-msg",children:o.message}),t.jsxs("div",{className:"al-meta",children:[o.location,o.created_at?` · ${J(o.created_at,E)}`:""]})]})]},o.id)})})]})]}),t.jsxs(V,{children:[t.jsxs(F,{children:[t.jsxs("div",{className:"ch-titles",children:[t.jsx("h2",{children:"Dispositivos que precisam de atenção"}),t.jsx("span",{className:"ch-sub",children:"Estações críticas, em atenção, desligadas ou impressoras com toner baixo"})]}),t.jsx(mt,{role:"group","aria-label":"Filtrar dispositivos por tipo",children:[{id:"ALL",label:"Todos"},{id:"DESKTOP",label:"Desktops"},{id:"LAPTOP",label:"Notebooks"},{id:"PRINTER",label:"Impressoras"}].map(o=>t.jsx(ft,{type:"button",$active:z===o.id,onClick:()=>we(o.id),children:o.label},o.id))})]}),K.length===0?t.jsxs(q,{children:[t.jsx(ne,{size:18,color:"#2D6A4F"}),t.jsx("span",{children:"Nenhum dispositivo precisando de atenção neste filtro."})]}):t.jsxs(t.Fragment,{children:[t.jsx(ht,{children:t.jsxs(xt,{children:[t.jsx("thead",{children:t.jsxs("tr",{children:[t.jsx("th",{children:"Dispositivo"}),t.jsx("th",{children:"Tipo"}),t.jsx("th",{children:"Local"}),t.jsx("th",{children:"Status"}),t.jsx("th",{className:"t-right",children:"Detalhe / Conexão"})]})}),t.jsx("tbody",{children:K.slice(0,10).map(o=>{const s=o.status==="CRITICAL",i=o.status==="WARNING";return t.jsxs("tr",{onClick:o.onClick,children:[t.jsxs("td",{children:[t.jsx("div",{className:"t-main",children:o.name}),o.sub&&t.jsx("div",{className:"t-sub",children:o.sub})]}),t.jsx("td",{children:o.typeLabel}),t.jsx("td",{children:o.location}),t.jsx("td",{children:t.jsx(Re,{$bg:s?"rgba(200, 30, 30, 0.10)":i?"rgba(180, 83, 9, 0.12)":"rgba(100, 116, 139, 0.12)",$color:s?"#C81E1E":i?"#B45309":"#475569",children:s?"Crítico":i?"Atenção":"Offline"})}),t.jsx("td",{className:"t-right",style:{color:"#526058"},children:o.detail})]},o.key)})})]})}),K.length>10&&t.jsx("div",{style:{display:"flex",justifyContent:"flex-end"},children:t.jsxs(Se,{type:"button",onClick:()=>d({status:"ATTENTION"}),children:[t.jsxs("span",{children:["Ver todos os ",K.length," no Inventário"]}),t.jsx($e,{size:13})]})})]})]})]}),C==="INVENTORY"&&t.jsxs(t.Fragment,{children:[t.jsxs(Ae,{"aria-label":"Distribuição de hardware do parque",children:[t.jsx(T,{title:"Memória RAM instalada",subtitle:"Por computador (capacidade nominal)",totalLabel:"computadores",items:De}),t.jsx(T,{title:"Sistema operacional",subtitle:"Versão do Windows reportada",totalLabel:"computadores",items:Oe}),t.jsx(T,{title:"Tipo de armazenamento",subtitle:"Disco principal do sistema",totalLabel:"computadores",items:Pe}),t.jsx(T,{title:"Fabricantes",subtitle:"Marca identificada no inventário",totalLabel:"computadores",items:Be})]}),t.jsxs(Ie,{children:[t.jsx(Y,{title:"Programas mais instalados",subtitle:`Top 8 no escopo (${N.length} computadores)`,items:We,loading:Le,emptyText:"Nenhum software inventariado neste escopo ainda.",barColor:"#2D6A4F"}),t.jsx(Y,{title:"Disco quase cheio, por local",subtitle:"Computadores com ≥85% do disco ocupado",items:Ve,emptyText:"Nenhuma estação com disco acima de 85%.",barColor:"#D97706"})]})]}),C==="NETWORK"&&t.jsxs(t.Fragment,{children:[t.jsxs(Ae,{"aria-label":"Indicadores de rede e impressoras",children:[t.jsx(T,{title:"Status dos ativos de rede",subtitle:"SNMP, IPP e sondagem LAN",totalLabel:"ativos",items:Fe}),t.jsx(T,{title:"Tipos de ativos",subtitle:"Infraestrutura monitorada",totalLabel:"ativos",items:ze}),t.jsx(T,{title:"Toner das impressoras",subtitle:"Menor nível reportado",totalLabel:"impressoras",items:Me}),t.jsx(T,{title:"Saúde das estações",subtitle:"Computadores no escopo",totalLabel:"computadores",items:Ke})]}),t.jsxs(Ie,{children:[t.jsx(Y,{title:P==="TODAY"?"Páginas impressas hoje":"Páginas impressas (total)",subtitle:"Contadores reais por unidade",headerRight:t.jsxs(vt,{role:"group","aria-label":"Período de impressão",children:[t.jsx("button",{type:"button","data-active":P==="TODAY",onClick:()=>ce("TODAY"),children:"Hoje"}),t.jsx("button",{type:"button","data-active":P==="TOTAL",onClick:()=>ce("TOTAL"),children:"Total"})]}),items:He,emptyText:P==="TODAY"?"Nenhuma página impressa registrada hoje.":"Nenhum contador SNMP/IPP reportado ainda.",barColor:"#2D6A4F"}),t.jsx(Y,{title:"Incidentes de rede e toner",subtitle:"Ativos com alerta, offline ou toner ≤15%",items:Ue,emptyText:"Nenhum incidente de rede ou toner no escopo.",barColor:"#C81E1E"})]})]})]})}export{Rt as AnalyticsDashboardView,Rt as default};
