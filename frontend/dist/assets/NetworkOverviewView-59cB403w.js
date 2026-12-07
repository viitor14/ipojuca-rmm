import{r as p,a2 as X,z as be,d as ye,f as ve,N as L,j as t,a3 as je,a4 as d,M as C,a5 as $e,I as we,a6 as Ce,a7 as ke,a8 as Ne,a9 as Se,U as Ae,l as J,O as Q,C as Fe,aa as Ie,J as Le,e as Z,h as ee,i as te,b as se,ab as Ee,X as Pe,g as u}from"./index-C2gjww-U.js";const ze={USF:"USF",POLICLINICA:"Policlínica",CAPS:"CAPS",UPA:"UPA",HOSPITAL:"Hospital",CEO:"CEO",SEDE:"Sede"},v=15;function ne(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}function ie(e){switch(e){case"CRITICAL":return{label:"Crítico",color:d.CRITICAL.text,stripe:d.CRITICAL.accent};case"OFFLINE_24H":return{label:"Offline >24h",color:d.OFFLINE_24H.text,stripe:d.OFFLINE_24H.beacon};case"WARNING":return{label:"Atenção",color:d.WARNING.text,stripe:d.WARNING.accent};case"OFFLINE":return{label:"Offline",color:d.OFFLINE.text,stripe:null};case"EMPTY":return{label:"Sem estações",color:"#5B655F",stripe:null};default:return{label:"Saudável",color:d.NORMAL.text,stripe:null}}}const Me=u.div`
  max-width: 1380px;
  margin: 0 auto;
  padding: 24px 28px 48px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  color: ${({theme:e})=>e.colors.textPrimary};

  @media (max-width: 900px) {
    padding: 18px 16px 36px;
  }
`,Te=u.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;

  .head-copy {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  h1 {
    font-size: 1.32rem;
    font-weight: 700;
    letter-spacing: -0.025em;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  p {
    font-size: 0.82rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    font-variant-numeric: tabular-nums;
  }

  .head-actions {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
`,O=u.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 13px;
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid
    ${({$primary:e,theme:a})=>e?a.colors.brandPrimary:a.colors.borderStrong};
  background: ${({$primary:e,theme:a})=>e?a.colors.brandPrimary:a.colors.bgSurface};
  color: ${({$primary:e,theme:a})=>e?"#FFFFFF":a.colors.textPrimary};
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition:
    background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover:not(:disabled) {
    background: ${({$primary:e,theme:a})=>e?a.colors.brandPrimaryHover:a.colors.bgSurfaceHover};
  }

  &:active:not(:disabled) {
    transform: scale(0.985);
  }

  &:focus-visible {
    outline: 2px solid ${({theme:e})=>e.colors.brandPrimary};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    &:active:not(:disabled) {
      transform: none;
    }
  }
`,Re=u.section`
  background: ${({theme:e})=>e.colors.bgSurface};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: ${({theme:e})=>e.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,F=u.button`
  padding: 15px 18px;
  border: none;
  border-right: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({$active:e,theme:a})=>e?"rgba(45, 106, 79, 0.06)":a.colors.bgSurface};
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  text-align: left;
  cursor: ${({$clickable:e})=>e?"pointer":"default"};
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:last-child {
    border-right: none;
  }

  &:hover {
    background: ${({$clickable:e,$active:a,theme:h})=>e?a?"rgba(45, 106, 79, 0.09)":h.colors.bgSurfaceSubtle:h.colors.bgSurface};
  }

  &:focus-visible {
    outline: 2px solid ${({theme:e})=>e.colors.brandPrimary};
    outline-offset: -2px;
  }

  .k-label {
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textSecondary};
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .k-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({$color:e})=>e||"#2D6A4F"};
    flex-shrink: 0;
  }

  .k-val {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.52rem;
    font-weight: 700;
    letter-spacing: -0.03em;
    color: ${({$valColor:e,theme:a})=>e||a.colors.textPrimary};
    line-height: 1.1;
  }

  .k-sub {
    font-size: 0.72rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    font-variant-numeric: tabular-nums;
  }
`,Oe=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  background: ${({theme:e})=>e.colors.bgSurface};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: ${({theme:e})=>e.radius.md};
  padding: 8px 10px;
`,Be=u.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  flex: 1;
  min-width: 0;
`,He=u.div`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 30px;
  padding: 0 10px;
  min-width: 210px;
  max-width: 280px;
  flex: 1;
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  color: ${({theme:e})=>e.colors.textSecondary};

  &:focus-within {
    border-color: ${({theme:e})=>e.colors.brandPrimary};
    background: ${({theme:e})=>e.colors.bgSurface};
  }

  input {
    border: none;
    outline: none;
    background: transparent;
    width: 100%;
    font-size: 0.77rem;
    color: ${({theme:e})=>e.colors.textPrimary};
    font-family: ${({theme:e})=>e.fonts.sans};

    &::placeholder {
      color: ${({theme:e})=>e.colors.textSecondary};
      opacity: 0.85;
    }
  }
`,De=u.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex-wrap: wrap;
`,_e=u.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 9px;
  border-radius: 5px;
  border: 1px solid
    ${({$active:e,$tone:a})=>e?a||"rgba(45, 106, 79, 0.45)":"transparent"};
  background: ${({$active:e,$activeBg:a})=>e?a||"rgba(45, 106, 79, 0.09)":"transparent"};
  color: ${({$active:e,$tone:a,theme:h})=>e?a||h.colors.brandPrimary:h.colors.textSecondary};
  opacity: ${({$zero:e,$active:a})=>e&&!a?.52:1};
  font-size: 0.74rem;
  font-weight: ${({$active:e})=>e?700:500};
  cursor: pointer;
  white-space: nowrap;
  transition:
    background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    opacity 150ms ease,
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    opacity: 1;
    background: ${({$active:e,$activeBg:a,theme:h})=>e?a||"rgba(45, 106, 79, 0.13)":h.colors.bgSurfaceHover};
    color: ${({$tone:e,theme:a})=>e||a.colors.textPrimary};
  }

  &:active {
    transform: scale(0.985);
  }

  &:focus-visible {
    outline: 2px solid ${({theme:e})=>e.colors.brandPrimary};
    outline-offset: 2px;
  }

  .f-cnt {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.69rem;
    font-weight: 700;
  }
`,We=u.select`
  height: 30px;
  padding: 0 10px;
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid ${({theme:e})=>e.colors.borderStrong};
  background: ${({theme:e})=>e.colors.bgSurface};
  color: ${({theme:e})=>e.colors.textPrimary};
  font-family: ${({theme:e})=>e.fonts.sans};
  font-size: 0.76rem;
  font-weight: 500;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${({theme:e})=>e.colors.brandPrimary};
    outline-offset: 2px;
  }
`,Ge=u.section`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Ke=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding-bottom: 6px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};

  .nh-left {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  .nh-title {
    font-size: 0.92rem;
    font-weight: 700;
    letter-spacing: -0.015em;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  .nh-meta {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.72rem;
    color: ${({theme:e})=>e.colors.textSecondary};
  }

  .nh-badges {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.71rem;
    font-weight: 700;
  }

  .nh-stat {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
`,Ue=u.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(292px, 1fr));
  gap: 12px;
  align-items: stretch;
`,Ye=u.article`
  background: ${({theme:e})=>e.colors.bgSurface};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-left: ${({$stripe:e,theme:a})=>e?`3px solid ${e}`:`1px solid ${a.colors.borderSubtle}`};
  border-radius: ${({theme:e})=>e.radius.md};
  padding: 14px 15px 11px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition:
    transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 180ms cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow 180ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    transform: translateY(-2px);
    border-color: ${({$stripe:e,theme:a})=>e||a.colors.borderStrong};
    box-shadow: 0 8px 22px rgba(30, 36, 32, 0.08);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    &:hover {
      transform: none;
    }
  }

  .uc-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 10px;
  }

  .uc-title-wrap {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  .uc-name {
    font-size: 0.88rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
    letter-spacing: -0.015em;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .uc-sub {
    font-size: 0.72rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    font-variant-numeric: tabular-nums;
  }

  .uc-state {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.68rem;
    font-weight: 700;
    color: ${({$stateColor:e})=>e||"#1B4332"};
    white-space: nowrap;
    flex-shrink: 0;
  }

  .uc-bar {
    height: 6px;
    border-radius: 999px;
    background: rgba(30, 36, 32, 0.08);
    overflow: hidden;
    display: flex;
  }

  .uc-seg {
    height: 100%;
    transition: width 240ms cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  .uc-metrics {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.72rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    flex-wrap: wrap;
  }

  .uc-metrics-left {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .uc-m-crit {
    color: ${d.CRITICAL.text};
    font-weight: 700;
  }

  .uc-m-warn {
    color: ${d.WARNING.text};
    font-weight: 700;
  }

  .uc-m-off24 {
    color: ${d.OFFLINE_24H.text};
    font-weight: 700;
  }

  .uc-foot {
    margin-top: auto;
    padding-top: 9px;
    border-top: 1px solid ${({theme:e})=>e.colors.borderSubtle};
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
`,ae=u.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 0;
  border: none;
  background: transparent;
  color: ${({$accent:e,theme:a})=>e||a.colors.brandPrimary};
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  transition: color 150ms cubic-bezier(0.2, 0.8, 0.2, 1), transform 90ms ease;

  .m-arrow {
    transition: transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  &:hover {
    color: ${({$accent:e,theme:a})=>e||a.colors.brandPrimaryHover};
    .m-arrow {
      transform: translateX(3px);
    }
  }

  &:active {
    transform: scale(0.985);
  }

  &:focus-visible {
    outline: 2px solid ${({theme:e})=>e.colors.brandPrimary};
    outline-offset: 2px;
    border-radius: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    .m-arrow {
      transition: none;
    }
    &:hover .m-arrow {
      transform: none;
    }
  }
`,Ve=u.div`
  background: ${({theme:e})=>e.colors.bgSurface};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: ${({theme:e})=>e.radius.lg};
  padding: 36px 20px;
  text-align: center;
  color: ${({theme:e})=>e.colors.textSecondary};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  font-size: 0.84rem;
`,qe=u.div`
  position: fixed;
  inset: 0;
  z-index: 120;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: ${({$dark:e})=>e?"#0B0D0C":"#F4F5F2"};
  color: ${({$dark:e})=>e?"#F2F5F3":"#1E2420"};
`,Xe=u.header`
  position: relative;
  height: 56px;
  flex-shrink: 0;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  background: ${({$dark:e})=>e?"#121514":"#FFFFFF"};
  border-bottom: 1px solid
    ${({$dark:e})=>e?"rgba(242, 245, 243, 0.10)":"rgba(30, 36, 32, 0.10)"};

  .tv-brand {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
  }

  .tv-title {
    font-size: 0.94rem;
    font-weight: 700;
    letter-spacing: -0.02em;
  }

  .tv-clock {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.82rem;
    font-weight: 700;
    color: ${({$dark:e})=>e?"#B8C4BD":"#5B655F"};
    padding-left: 10px;
    border-left: 1px solid
      ${({$dark:e})=>e?"rgba(242, 245, 243, 0.12)":"rgba(30, 36, 32, 0.12)"};
  }

  .tv-kpis {
    display: inline-flex;
    align-items: center;
    gap: 16px;
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.8rem;
    font-weight: 700;
  }

  .tv-kpi {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .tv-controls {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
  }
`,Je=u.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  background: transparent;

  > i {
    display: block;
    height: 100%;
    background: #2d6a4f;
    transition: width 950ms linear;
  }
`,S=u.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 30px;
  padding: 0 9px;
  border-radius: 6px;
  border: 1px solid
    ${({$active:e,$dark:a})=>e?"#2D6A4F":a?"rgba(242, 245, 243, 0.16)":"rgba(30, 36, 32, 0.16)"};
  background: ${({$active:e,$dark:a})=>e?"rgba(45, 106, 79, 0.22)":a?"#1A1F1D":"#F6F7F4"};
  color: ${({$dark:e})=>e?"#F2F5F3":"#1E2420"};
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background 140ms ease, transform 90ms ease;

  &:hover {
    background: ${({$dark:e})=>e?"#232A27":"#EEF1EC"};
  }

  &:active {
    transform: scale(0.985);
  }

  &:focus-visible {
    outline: 2px solid #2d6a4f;
    outline-offset: 2px;
  }
`,Qe=u.main`
  flex: 1;
  min-height: 0;
  padding: 16px 20px;
  display: grid;
  grid-template-columns: repeat(${({$cols:e})=>e||4}, minmax(0, 1fr));
  grid-template-rows: repeat(2, minmax(0, 1fr));
  gap: 14px;
  overflow: hidden;
`,Ze=u.button`
  background: ${({$dark:e})=>e?"#141816":"#FFFFFF"};
  border: 1px solid
    ${({$dark:e})=>e?"rgba(242, 245, 243, 0.10)":"rgba(30, 36, 32, 0.10)"};
  border-left: ${({$stripe:e,$dark:a})=>e?`4px solid ${e}`:a?"1px solid rgba(242, 245, 243, 0.10)":"1px solid rgba(30, 36, 32, 0.10)"};
  border-radius: 10px;
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
  text-align: left;
  color: inherit;
  cursor: pointer;
  min-height: 0;
  transition: border-color 150ms ease, transform 160ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    transform: translateY(-2px);
    border-color: ${({$stripe:e})=>e||"#2D6A4F"};
  }

  &:focus-visible {
    outline: 2px solid #2d6a4f;
    outline-offset: 2px;
  }

  .tvc-bairro {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 0.78rem;
    font-weight: 600;
    color: ${({$dark:e})=>e?"#B2BEB7":"#5B655F"};
  }

  .tvc-name {
    font-size: 1.15rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.2;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .tvc-big-row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 10px;
  }

  .tvc-avail {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 2.05rem;
    font-weight: 700;
    letter-spacing: -0.04em;
    line-height: 1;
  }

  .tvc-status {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.82rem;
    font-weight: 700;
    color: ${({$stateColor:e})=>e};
  }

  .tvc-bar {
    height: 8px;
    border-radius: 999px;
    background: ${({$dark:e})=>e?"rgba(242, 245, 243, 0.10)":"rgba(30, 36, 32, 0.08)"};
    overflow: hidden;
    display: flex;
  }

  .tvc-stats {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    flex-wrap: wrap;
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.82rem;
    font-weight: 600;
    color: ${({$dark:e})=>e?"#C3CFC8":"#5B655F"};
  }
`;function st({units:e=[],allMachines:a=[],nowTimestamp:h,socketConnected:oe=!1,onOpenUnitInMap:I,onOpenMachineChatInMap:B,onRefreshFleet:H}){const[E,D]=p.useState(""),[b,j]=p.useState("ALL"),[k,re]=p.useState("PRIORITY"),[A,_]=p.useState(!1),[P,le]=p.useState(!1),[c,ce]=p.useState(()=>{try{return window.localStorage.getItem("rmm.tvDark")==="1"}catch{return!1}}),[$,de]=p.useState(()=>typeof window>"u"||!window.matchMedia?!1:window.matchMedia("(prefers-reduced-motion: reduce)").matches),[ue,w]=p.useState(0),[pe,N]=p.useState(v),[me,fe]=p.useState(()=>typeof window<"u"?window.innerWidth:1440);p.useEffect(()=>{const i=()=>fe(window.innerWidth);return window.addEventListener("resize",i),()=>window.removeEventListener("resize",i)},[]),p.useEffect(()=>{try{window.localStorage.setItem("rmm.tvDark",c?"1":"0")}catch{}},[c]);const g=p.useMemo(()=>{const i=new Map;for(const s of a){const l=Number(s.unit_id);i.has(l)||i.set(l,[]),i.get(l).push(s)}return e.map(s=>{const l=i.get(Number(s.id))||[],n=X(l,h),r=be(s),f=Pe(r);let y="NORMAL";n.critical>0?y="CRITICAL":n.offline24h>0?y="OFFLINE_24H":n.warning>0?y="WARNING":n.total===0?y="EMPTY":n.online===0&&n.offline>0&&(y="OFFLINE");const R=n.critical>0||n.warning>0||n.offline24h>0||n.totalPendingMessages>0,x=n.critical*1e3+n.offline24h*260+n.withMessages*140+n.warning*80+n.offline*15,ge=n.total>0?Math.round(n.online/n.total*100):null;let V=null;for(const q of l)if(ye(q,h).pendingMessages>0){V=q;break}return{unit:s,id:Number(s.id),name:ve(s.name),code:s.code||"",typeLabel:ze[s.unit_type]||s.unit_type||"USF",neighborhoodKey:r,neighborhoodLabel:f,summary:n,health:y,hasIncident:R,severityScore:x,availabilityPct:ge,firstMessageMachine:V}})},[e,a,h]),o=p.useMemo(()=>{const i=X(a,h),s=g.filter(x=>x.hasIncident).length,l=g.filter(x=>x.summary.critical>0).length,n=g.filter(x=>x.summary.offline24h>0).length,r=g.filter(x=>x.summary.totalPendingMessages>0).length,f=g.filter(x=>x.summary.total>0&&!x.hasIncident&&x.summary.offline===0).length,y=i.total>0?Math.round(i.online/i.total*100):100,R=new Set(g.map(x=>x.neighborhoodKey)).size;return{...i,availabilityPct:y,unitsTotal:g.length,unitsWithIncident:s,unitsCritical:l,unitsOff24:n,unitsWithMsgs:r,unitsHealthy:f,neighborhoodCount:R}},[a,g,h]),W=p.useMemo(()=>{const i=ne(E.trim());return g.filter(s=>!(b==="ALERTS"&&!s.hasIncident||b==="CRITICAL"&&s.summary.critical===0||b==="OFFLINE_24H"&&s.summary.offline24h===0||b==="MESSAGES"&&s.summary.totalPendingMessages===0||b==="HEALTHY"&&(s.summary.total===0||s.hasIncident||s.summary.offline>0)||i&&!ne(`${s.name} ${s.code} ${s.typeLabel} ${s.neighborhoodLabel}`).includes(i)))},[g,b,E]),G=p.useMemo(()=>{const i=new Map;for(const n of W){i.has(n.neighborhoodKey)||i.set(n.neighborhoodKey,{key:n.neighborhoodKey,label:n.neighborhoodLabel,cards:[],total:0,online:0,critical:0,warning:0,offline24h:0,pendingMessages:0,severityScore:0});const r=i.get(n.neighborhoodKey);r.cards.push(n),r.total+=n.summary.total,r.online+=n.summary.online,r.critical+=n.summary.critical,r.warning+=n.summary.warning,r.offline24h+=n.summary.offline24h,r.pendingMessages+=n.summary.totalPendingMessages,r.severityScore+=n.severityScore}const s=n=>[...n].sort((r,f)=>k==="ALPHA"?r.name.localeCompare(f.name,"pt-BR"):k==="MACHINES"?f.summary.total-r.summary.total||r.name.localeCompare(f.name,"pt-BR"):f.severityScore-r.severityScore||f.summary.total-r.summary.total||r.name.localeCompare(f.name,"pt-BR"));return[...i.values()].map(n=>({...n,availabilityPct:n.total>0?Math.round(n.online/n.total*100):null,cards:s(n.cards)})).sort((n,r)=>k==="ALPHA"?n.key===L?1:r.key===L?-1:n.label.localeCompare(r.label,"pt-BR"):k==="MACHINES"?r.total-n.total||n.label.localeCompare(r.label,"pt-BR"):r.severityScore!==n.severityScore?r.severityScore-n.severityScore:n.key===L?1:r.key===L?-1:n.label.localeCompare(r.label,"pt-BR"))},[W,k]),K=p.useMemo(()=>[...P?g.filter(s=>s.hasIncident):g].sort((s,l)=>l.severityScore-s.severityScore||l.summary.total-s.summary.total||s.name.localeCompare(l.name,"pt-BR")),[g,P]),U=me>=1380?4:3,z=U*2,m=Math.max(1,Math.ceil(K.length/z)),M=ue%m,Y=K.slice(M*z,(M+1)*z),T=()=>{_(!1),document.fullscreenElement&&document.exitFullscreen&&document.exitFullscreen().catch(()=>{})},xe=()=>{var i;w(0),N(v),_(!0),(i=document.documentElement)!=null&&i.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{})};p.useEffect(()=>{if(!A)return;const i=s=>{s.key==="Escape"?T():s.key==="ArrowRight"&&m>1?(w(l=>(l+1)%m),N(v)):s.key==="ArrowLeft"&&m>1&&(w(l=>(l-1+m)%m),N(v))};return window.addEventListener("keydown",i),()=>window.removeEventListener("keydown",i)},[A,m]),p.useEffect(()=>{if(!A||$||m<=1)return;const i=setInterval(()=>{N(s=>s<=1?(w(l=>(l+1)%m),v):s-1)},1e3);return()=>clearInterval(i)},[A,$,m]);const he=new Date(h).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"});if(A){const i=m<=1||$?0:Math.round((v-pe)/v*100);return t.jsxs(qe,{$dark:c,"data-noc-tv":"active",role:"region","aria-label":"Painel NOC em Modo TV",children:[t.jsxs(Xe,{$dark:c,children:[t.jsxs("div",{className:"tv-brand",children:[t.jsx(je,{size:24}),t.jsx("span",{className:"tv-title",children:"Pulso RMM · NOC"}),t.jsx("span",{className:"tv-clock","aria-label":"Horário atual",children:he})]}),t.jsxs("div",{className:"tv-kpis",children:[t.jsxs("span",{className:"tv-kpi",style:{color:c?"#74C69D":"#1B4332"},children:[o.availabilityPct,"% online (",o.online,"/",o.total,")"]}),t.jsxs("span",{className:"tv-kpi",style:{color:o.critical>0?c?"#FCA5A5":d.CRITICAL.text:c?"#9BA8A0":"#5B655F"},children:["Críticos: ",o.critical]}),t.jsxs("span",{className:"tv-kpi",style:{color:o.offline24h>0?c?"#FDBA74":d.OFFLINE_24H.text:c?"#9BA8A0":"#5B655F"},children:["Offline >24h: ",o.offline24h]}),t.jsxs("span",{className:"tv-kpi",style:{color:o.totalPendingMessages>0?c?"#5EEAD4":C:c?"#9BA8A0":"#5B655F"},children:["Mensagens: ",o.totalPendingMessages]})]}),t.jsxs("div",{className:"tv-controls",children:[t.jsxs(S,{type:"button",$dark:c,$active:P,"data-noc-tv-btn":"incidents",onClick:()=>{le(s=>!s),w(0)},children:["Só incidentes (",o.unitsWithIncident,")"]}),t.jsxs(S,{type:"button",$dark:c,"data-noc-tv-btn":"theme",onClick:()=>ce(s=>!s),title:"Alternar tema Claro / Escuro do Modo TV",children:[c?t.jsx($e,{size:13}):t.jsx(we,{size:13}),t.jsx("span",{children:c?"Claro":"Escuro"})]}),m>1&&t.jsxs(t.Fragment,{children:[t.jsx(S,{type:"button",$dark:c,"aria-label":"Página anterior",onClick:()=>{w(s=>(s-1+m)%m),N(v)},children:t.jsx(Ce,{size:13})}),t.jsxs(S,{type:"button",$dark:c,$active:$,"data-noc-tv-btn":"pause",onClick:()=>de(s=>!s),title:$?"Retomar rotação automática":"Pausar rotação automática",children:[$?t.jsx(ke,{size:12}):t.jsx(Ne,{size:12}),t.jsx("span",{children:$?"Pausado":`${M+1}/${m}`})]}),t.jsx(S,{type:"button",$dark:c,"aria-label":"Próxima página",onClick:()=>{w(s=>(s+1)%m),N(v)},children:t.jsx(Se,{size:13})})]}),t.jsxs(S,{type:"button",$dark:c,"data-noc-tv-btn":"exit",onClick:T,title:"Sair do Modo TV (Esc)",children:[t.jsx(Ae,{size:13}),t.jsx("span",{children:"Sair"})]})]}),t.jsx(Je,{"aria-hidden":"true",children:t.jsx("i",{style:{width:`${i}%`}})})]}),Y.length===0?t.jsxs("div",{style:{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"10px",fontSize:"1.05rem",color:c?"#B2BEB7":"#5B655F"},children:[t.jsx(J,{size:32,color:"#2D6A4F"}),t.jsx("strong",{children:"Nenhuma unidade com incidente ativo no momento."})]}):t.jsx(Qe,{$cols:U,children:Y.map(s=>{const l=ie(s.health),{summary:n}=s,r=Math.max(1,n.total),f=Math.max(0,n.offline-n.offline24h),y=c&&s.health==="CRITICAL"?"#FCA5A5":c&&s.health==="OFFLINE_24H"?"#FDBA74":c&&s.health==="WARNING"?"#FCD34D":c&&s.health==="NORMAL"?"#74C69D":l.color;return t.jsxs(Ze,{type:"button",$dark:c,$stripe:l.stripe,$stateColor:y,onClick:()=>{T(),I&&I(s.unit)},children:[t.jsxs("div",{children:[t.jsxs("div",{className:"tvc-bairro",children:[t.jsx(Q,{size:12}),t.jsx("span",{children:s.neighborhoodLabel}),t.jsxs("span",{children:["· ",s.typeLabel]})]}),t.jsx("div",{className:"tvc-name",children:s.name})]}),t.jsx("div",{children:t.jsxs("div",{className:"tvc-big-row",children:[t.jsx("span",{className:"tvc-avail",children:s.availabilityPct===null?"—":`${s.availabilityPct}%`}),t.jsx("span",{className:"tvc-status",children:l.label})]})}),t.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"10px"},children:[t.jsx("div",{className:"tvc-bar",children:n.total>0&&t.jsxs(t.Fragment,{children:[t.jsx("div",{style:{width:`${n.normal/r*100}%`,background:"#2D6A4F"}}),t.jsx("div",{style:{width:`${n.warning/r*100}%`,background:"#D97706"}}),t.jsx("div",{style:{width:`${n.critical/r*100}%`,background:"#DC2626"}}),t.jsx("div",{style:{width:`${n.offline24h/r*100}%`,background:"#EA580C"}}),t.jsx("div",{style:{width:`${f/r*100}%`,background:"#64748B"}})]})}),t.jsxs("div",{className:"tvc-stats",children:[t.jsxs("span",{children:[n.online,"/",n.total," on"]}),n.critical>0&&t.jsxs("span",{style:{color:c?"#FCA5A5":"#991B1B"},children:[n.critical," crít"]}),n.offline24h>0&&t.jsxs("span",{style:{color:c?"#FDBA74":"#9A3412"},children:[n.offline24h," off >24h"]}),n.totalPendingMessages>0&&t.jsxs("span",{style:{color:c?"#5EEAD4":C},children:[n.totalPendingMessages," msg"]})]})]})]},s.id)})})]})}return t.jsxs(Me,{"data-noc-view":"root",children:[t.jsxs(Te,{children:[t.jsxs("div",{className:"head-copy",children:[t.jsx("h1",{children:"Saúde da rede por bairro"}),t.jsxs("p",{children:[o.unitsTotal," ",o.unitsTotal===1?"unidade":"unidades"," ·"," ",o.neighborhoodCount," ",o.neighborhoodCount===1?"bairro":"bairros"," ·"," ",o.total," ",o.total===1?"estação monitorada":"estações monitoradas",oe?" · Tempo real ativo":""]})]}),t.jsxs("div",{className:"head-actions",children:[t.jsxs(O,{type:"button",onClick:()=>H&&H(),children:[t.jsx(Fe,{size:13}),t.jsx("span",{children:"Atualizar"})]}),t.jsxs(O,{type:"button",$primary:!0,"data-noc-action":"enter-tv",onClick:xe,title:"Abrir painel em tela cheia para monitor ou TV da sala de TI",children:[t.jsx(Ie,{size:14}),t.jsx("span",{children:"Modo TV / NOC"})]})]})]}),t.jsxs(Re,{"aria-label":"Resumo global da rede",children:[t.jsxs(F,{type:"button",$clickable:!0,$active:b==="ALL",$color:"#2D6A4F",onClick:()=>j("ALL"),children:[t.jsxs("span",{className:"k-label",children:[t.jsx("span",{className:"k-dot"}),"Disponibilidade da rede"]}),t.jsxs("span",{className:"k-val",children:[o.availabilityPct,"%"]}),t.jsxs("span",{className:"k-sub",children:[o.online," de ",o.total," estações online"]})]}),t.jsxs(F,{type:"button",$clickable:!0,$active:b==="CRITICAL",$color:d.CRITICAL.accent,$valColor:o.critical>0?d.CRITICAL.text:void 0,onClick:()=>j(i=>i==="CRITICAL"?"ALL":"CRITICAL"),children:[t.jsxs("span",{className:"k-label",children:[t.jsx("span",{className:"k-dot"}),"Atenção / Crítico"]}),t.jsx("span",{className:"k-val",children:o.critical+o.warning}),t.jsxs("span",{className:"k-sub",children:[o.critical," ",o.critical===1?"crítico":"críticos"," ·"," ",o.warning," atenção"]})]}),t.jsxs(F,{type:"button",$clickable:!0,$active:b==="OFFLINE_24H",$color:d.OFFLINE_24H.beacon,$valColor:o.offline24h>0?d.OFFLINE_24H.text:void 0,onClick:()=>j(i=>i==="OFFLINE_24H"?"ALL":"OFFLINE_24H"),children:[t.jsxs("span",{className:"k-label",children:[t.jsx("span",{className:"k-dot"}),"Offline >24h"]}),t.jsx("span",{className:"k-val",children:o.offline24h}),t.jsxs("span",{className:"k-sub",children:[o.offline," offline no total · ",o.unitsOff24," unid."]})]}),t.jsxs(F,{type:"button",$clickable:!0,$active:b==="MESSAGES",$color:C,$valColor:o.totalPendingMessages>0?C:void 0,onClick:()=>j(i=>i==="MESSAGES"?"ALL":"MESSAGES"),children:[t.jsxs("span",{className:"k-label",children:[t.jsx("span",{className:"k-dot"}),"Mensagens pendentes"]}),t.jsx("span",{className:"k-val",children:o.totalPendingMessages}),t.jsxs("span",{className:"k-sub",children:["em ",o.unitsWithMsgs," ",o.unitsWithMsgs===1?"unidade":"unidades"]})]}),t.jsxs(F,{type:"button",$clickable:!0,$active:b==="ALERTS",$color:"#334155",onClick:()=>j(i=>i==="ALERTS"?"ALL":"ALERTS"),children:[t.jsxs("span",{className:"k-label",children:[t.jsx("span",{className:"k-dot"}),"Unidades com incidente"]}),t.jsxs("span",{className:"k-val",children:[o.unitsWithIncident,"/",o.unitsTotal]}),t.jsxs("span",{className:"k-sub",children:[o.unitsHealthy," totalmente saudáveis"]})]})]}),t.jsxs(Oe,{role:"toolbar","aria-label":"Filtros da visão geral da rede",children:[t.jsxs(Be,{children:[t.jsxs(He,{children:[t.jsx(Le,{size:13}),t.jsx("input",{type:"text","data-noc-search":"input","aria-label":"Buscar bairro, unidade ou sigla",placeholder:"Buscar bairro, unidade ou sigla...",value:E,onChange:i=>D(i.target.value)})]}),t.jsx(De,{children:[{id:"ALL",label:"Todas",count:o.unitsTotal},{id:"ALERTS",label:"Com alertas",count:o.unitsWithIncident,tone:"#1E2420",bg:"rgba(30, 36, 32, 0.08)"},{id:"CRITICAL",label:"Críticas",count:o.unitsCritical,tone:d.CRITICAL.text,bg:d.CRITICAL.pillBg},{id:"OFFLINE_24H",label:"Offline >24h",count:o.unitsOff24,tone:d.OFFLINE_24H.text,bg:d.OFFLINE_24H.pillBg},{id:"MESSAGES",label:"Com mensagens",count:o.unitsWithMsgs,tone:C,bg:"rgba(15, 118, 110, 0.11)"},{id:"HEALTHY",label:"Saudáveis",count:o.unitsHealthy,tone:d.NORMAL.text,bg:d.NORMAL.pillBg}].map(i=>{const s=b===i.id;return t.jsxs(_e,{type:"button","data-noc-filter":i.id,"aria-pressed":s,$active:s,$zero:i.count===0&&i.id!=="ALL",$tone:i.tone,$activeBg:i.bg,onClick:()=>j(l=>l===i.id&&i.id!=="ALL"?"ALL":i.id),children:[t.jsx("span",{children:i.label}),t.jsx("span",{className:"f-cnt",children:i.count})]},i.id)})})]}),t.jsxs(We,{"aria-label":"Ordenar bairros e unidades","data-noc-sort":"select",value:k,onChange:i=>re(i.target.value),children:[t.jsx("option",{value:"PRIORITY",children:"Prioridade operacional"}),t.jsx("option",{value:"ALPHA",children:"Ordem alfabética"}),t.jsx("option",{value:"MACHINES",children:"Mais estações"})]})]}),G.length===0?t.jsxs(Ve,{children:[t.jsx("span",{children:"Nenhuma unidade corresponde aos filtros aplicados."}),t.jsx(O,{type:"button",onClick:()=>{D(""),j("ALL")},children:"Limpar filtros"})]}):G.map(i=>t.jsxs(Ge,{"data-noc-neighborhood":i.key,"aria-label":`Bairro ${i.label}`,children:[t.jsxs(Ke,{children:[t.jsxs("div",{className:"nh-left",children:[t.jsx(Q,{size:14,color:"#2D6A4F"}),t.jsx("span",{className:"nh-title",children:i.label}),t.jsxs("span",{className:"nh-meta",children:[i.cards.length," ",i.cards.length===1?"unidade":"unidades"," · ",i.total," ",i.total===1?"PC":"PCs",i.availabilityPct!==null?` · ${i.availabilityPct}% online`:""]})]}),t.jsxs("div",{className:"nh-badges",children:[i.critical>0&&t.jsxs("span",{className:"nh-stat",style:{color:d.CRITICAL.text},children:[t.jsx(Z,{size:12}),i.critical," crít"]}),i.warning>0&&t.jsxs("span",{className:"nh-stat",style:{color:d.WARNING.text},children:[t.jsx(ee,{size:12}),i.warning," aten"]}),i.offline24h>0&&t.jsxs("span",{className:"nh-stat",style:{color:d.OFFLINE_24H.text},children:[t.jsx(te,{size:12}),i.offline24h," off >24h"]}),i.pendingMessages>0&&t.jsxs("span",{className:"nh-stat",style:{color:C},children:[t.jsx(se,{size:12}),i.pendingMessages," msg"]})]})]}),t.jsx(Ue,{children:i.cards.map(s=>{const l=ie(s.health),{summary:n}=s,r=Math.max(1,n.total),f=Math.max(0,n.offline-n.offline24h);return t.jsxs(Ye,{"data-noc-unit-card":s.id,$stripe:l.stripe,$stateColor:l.color,children:[t.jsxs("div",{className:"uc-top",children:[t.jsxs("div",{className:"uc-title-wrap",children:[t.jsx("span",{className:"uc-name",title:s.name,children:s.name}),t.jsxs("span",{className:"uc-sub",children:[s.typeLabel,s.code?` · ${s.code}`:""," · ",(s.unit.sectors||[]).length," setores"]})]}),t.jsxs("span",{className:"uc-state",children:[s.health==="CRITICAL"&&t.jsx(Z,{size:11}),s.health==="WARNING"&&t.jsx(ee,{size:11}),s.health==="OFFLINE_24H"&&t.jsx(te,{size:11}),s.health==="NORMAL"&&t.jsx(J,{size:11}),t.jsx("span",{children:l.label})]})]}),t.jsx("div",{className:"uc-bar","aria-hidden":"true",children:n.total>0&&t.jsxs(t.Fragment,{children:[t.jsx("div",{className:"uc-seg",style:{width:`${n.normal/r*100}%`,background:"#2D6A4F"}}),t.jsx("div",{className:"uc-seg",style:{width:`${n.warning/r*100}%`,background:"#D97706"}}),t.jsx("div",{className:"uc-seg",style:{width:`${n.critical/r*100}%`,background:"#DC2626"}}),t.jsx("div",{className:"uc-seg",style:{width:`${n.offline24h/r*100}%`,background:"#EA580C"}}),t.jsx("div",{className:"uc-seg",style:{width:`${f/r*100}%`,background:"#94A3B8"}})]})}),t.jsxs("div",{className:"uc-metrics",children:[t.jsxs("div",{className:"uc-metrics-left",children:[t.jsxs("span",{children:[n.online,"/",n.total," on"]}),n.critical>0&&t.jsxs("span",{className:"uc-m-crit",children:[n.critical," crít"]}),n.warning>0&&t.jsxs("span",{className:"uc-m-warn",children:[n.warning," aten"]}),n.offline24h>0&&t.jsxs("span",{className:"uc-m-off24",children:[n.offline24h," off >24h"]}),f>0&&t.jsxs("span",{children:[f," off"]})]}),t.jsx("span",{children:s.availabilityPct===null?"—":`${s.availabilityPct}%`})]}),t.jsxs("div",{className:"uc-foot",children:[t.jsxs(ae,{type:"button","data-noc-open-map":s.id,onClick:()=>I&&I(s.unit),children:[t.jsx("span",{children:"Abrir mapa 3D"}),t.jsx(Ee,{size:13,className:"m-arrow"})]}),n.totalPendingMessages>0&&s.firstMessageMachine&&t.jsxs(ae,{type:"button",$accent:C,"data-noc-open-chat":s.id,onClick:()=>B&&B(s.unit,s.firstMessageMachine),title:`Responder ${n.totalPendingMessages} mensagem(ns) pendente(s) em ${s.name}`,children:[t.jsx(se,{size:12}),t.jsxs("span",{children:["Chat (",n.totalPendingMessages,")"]})]})]})]},s.id)})})]},i.key))]})}export{st as NetworkOverviewView};
