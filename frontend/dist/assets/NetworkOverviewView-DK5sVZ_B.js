import{r as x,al as te,T as Ce,d as Se,f as Ae,U as T,j as t,am as Ie,an as c,M as A,ao as Fe,I as Le,aj as Pe,aa as Ee,af as ze,ak as Me,P as Re,o as ae,N as ne,E as Te,ad as Be,B as Oe,k as ie,l as se,m as oe,e as re,G as _e,n as He,ap as De,a4 as We,h as p}from"./index-JmMxNgXT.js";const Ge={USF:"USF",POLICLINICA:"Policlínica",CAPS:"CAPS",UPA:"UPA",HOSPITAL:"Hospital",CEO:"CEO",SEDE:"Sede"},$=15;function le(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}function ce(e){switch(e){case"CRITICAL":return{label:"Crítico",color:c.CRITICAL.text,pillBg:"rgba(220, 38, 38, 0.09)",stripe:c.CRITICAL.accent};case"OFFLINE_24H":return{label:"Offline >24h",color:c.OFFLINE_24H.text,pillBg:"rgba(234, 88, 12, 0.09)",stripe:c.OFFLINE_24H.beacon};case"WARNING":return{label:"Atenção",color:c.WARNING.text,pillBg:"rgba(217, 119, 6, 0.11)",stripe:c.WARNING.accent};case"OFFLINE":return{label:"Offline",color:"#475569",pillBg:"rgba(100, 116, 139, 0.11)",stripe:null};case"EMPTY":return{label:"Sem estações",color:"#5B655F",pillBg:"rgba(91, 101, 95, 0.09)",stripe:null};default:return{label:"Saudável",color:c.NORMAL.text,pillBg:"rgba(45, 106, 79, 0.10)",stripe:null}}}const Ue=p.div`
  max-width: 1380px;
  margin: 0 auto;
  padding: 24px 28px 48px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  color: ${({theme:e})=>e.colors.textPrimary};

  @media (max-width: 1366px) {
    padding: 16px 20px 34px;
    gap: 14px;
  }

  @media (max-width: 767px) {
    padding: 14px 12px 28px;
    gap: 12px;
  }
`,Ke=p.div`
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
`,G=p.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 13px;
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid
    ${({$primary:e,theme:s})=>e?s.colors.brandPrimary:s.colors.borderStrong};
  background: ${({$primary:e,theme:s})=>e?s.colors.brandPrimary:s.colors.bgSurface};
  color: ${({$primary:e,theme:s})=>e?"#FFFFFF":s.colors.textPrimary};
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition:
    background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover:not(:disabled) {
    background: ${({$primary:e,theme:s})=>e?s.colors.brandPrimaryHover:s.colors.bgSurfaceHover};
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
`,Ye=p.section`
  background: ${({theme:e})=>e.colors.bgSurface};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: ${({theme:e})=>e.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,M=p.button`
  padding: 15px 18px;
  border: none;
  border-right: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({$active:e,theme:s})=>e?"rgba(45, 106, 79, 0.06)":s.colors.bgSurface};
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

  @media (max-width: 1366px) {
    padding: 12px 14px;
  }

  @media (max-width: 960px) {
    border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};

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

  &:hover {
    background: ${({$clickable:e,$active:s,theme:w})=>e?s?"rgba(45, 106, 79, 0.09)":w.colors.bgSurfaceSubtle:w.colors.bgSurface};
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
    color: ${({$valColor:e,theme:s})=>e||s.colors.textPrimary};
    line-height: 1.1;
  }

  .k-sub {
    font-size: 0.72rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    font-variant-numeric: tabular-nums;
  }
`,Ve=p.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  background: ${({theme:e})=>e.colors.bgSurface};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: ${({theme:e})=>e.radius.md};
  padding: 8px 10px;

  @media (max-width: 900px) {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
  }
`,qe=p.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  flex: 1;
  min-width: 0;

  @media (max-width: 900px) {
    flex-direction: column;
    align-items: stretch;
    width: 100%;
  }
`,Xe=p.div`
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

  @media (max-width: 900px) {
    min-width: 0;
    max-width: none;
    width: 100%;
    height: 36px;
  }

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
`,Je=p.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex-wrap: wrap;

  @media (max-width: 900px) {
    display: flex;
    flex-wrap: nowrap;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    width: 100%;
    padding-bottom: 2px;

    &::-webkit-scrollbar {
      display: none;
    }
  }
`,Qe=p.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 9px;
  border-radius: 5px;
  border: 1px solid
    ${({$active:e,$tone:s})=>e?s||"rgba(45, 106, 79, 0.45)":"transparent"};
  background: ${({$active:e,$activeBg:s})=>e?s||"rgba(45, 106, 79, 0.09)":"transparent"};
  color: ${({$active:e,$tone:s,theme:w})=>e?s||w.colors.brandPrimary:w.colors.textSecondary};
  opacity: ${({$zero:e,$active:s})=>e&&!s?.52:1};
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
    background: ${({$active:e,$activeBg:s,theme:w})=>e?s||"rgba(45, 106, 79, 0.13)":w.colors.bgSurfaceHover};
    color: ${({$tone:e,theme:s})=>e||s.colors.textPrimary};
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
`,Ze=p.select`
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
`,et=p.section`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,tt=p.div`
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
`,at=p.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
  gap: 14px;
  align-items: stretch;

  @media (max-width: 639px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`,nt=p.article`
  background: ${({theme:e})=>e.colors.bgSurface};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-left: ${({$stripe:e,theme:s})=>e?`3px solid ${e}`:`1px solid ${s.colors.borderSubtle}`};
  border-radius: ${({theme:e})=>e.radius.md};
  padding: 16px 18px 13px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition:
    transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 180ms cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow 180ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    transform: translateY(-2px);
    border-color: ${({theme:e})=>e.colors.borderStrong};
    border-left-color: ${({$stripe:e,theme:s})=>e||s.colors.borderStrong};
    box-shadow: 0 8px 22px rgba(30, 36, 32, 0.07);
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
    gap: 3px;
    min-width: 0;
    flex: 1;
  }

  .uc-name {
    font-size: 0.94rem;
    font-weight: 700;
    line-height: 1.25;
    color: ${({theme:e})=>e.colors.textPrimary};
    letter-spacing: -0.018em;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .uc-sub {
    font-size: 0.74rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    font-variant-numeric: tabular-nums;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .uc-state {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    height: 24px;
    padding: 0 9px;
    border-radius: 999px;
    background: ${({$pillBg:e})=>e||"rgba(45, 106, 79, 0.10)"};
    color: ${({$stateColor:e})=>e||"#1B4332"};
    font-size: 0.71rem;
    font-weight: 600;
    white-space: nowrap;
    flex-shrink: 0;
  }

  .uc-avail-block {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }

  .uc-avail-row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 10px;
  }

  .uc-avail-copy {
    font-size: 0.79rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    font-variant-numeric: tabular-nums;
    min-width: 0;

    strong {
      font-weight: 700;
      color: ${({theme:e})=>e.colors.textPrimary};
    }
  }

  .uc-avail-pct {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.96rem;
    font-weight: 700;
    letter-spacing: -0.025em;
    color: ${({$pctColor:e,theme:s})=>e||s.colors.textPrimary};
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

  .uc-tags {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
    min-height: 22px;
  }

  .uc-tag {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    height: 22px;
    padding: 0 8px;
    border-radius: 6px;
    font-size: 0.72rem;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;

    i {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      flex-shrink: 0;
    }
  }

  .uc-tag--crit {
    background: rgba(220, 38, 38, 0.08);
    color: ${c.CRITICAL.text};
    i { background: ${c.CRITICAL.accent}; }
  }

  .uc-tag--warn {
    background: rgba(217, 119, 6, 0.10);
    color: ${c.WARNING.text};
    i { background: ${c.WARNING.accent}; }
  }

  .uc-tag--off24 {
    background: rgba(234, 88, 12, 0.09);
    color: ${c.OFFLINE_24H.text};
    i { background: ${c.OFFLINE_24H.beacon}; }
  }

  .uc-tag--off {
    background: rgba(100, 116, 139, 0.10);
    color: #475569;
    i { background: #94A3B8; }
  }

  .uc-healthy-note {
    font-size: 0.76rem;
    font-weight: 500;
    color: ${c.NORMAL.text};
  }

  .uc-empty-note {
    font-size: 0.76rem;
    color: ${({theme:e})=>e.colors.textSecondary};
  }

  .uc-infra {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding-top: 9px;
    border-top: 1px solid rgba(30, 36, 32, 0.07);
  }

  .uc-infra-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 0.75rem;
    line-height: 1.3;
  }

  .uc-ir-left {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: ${({theme:e})=>e.colors.textSecondary};
    font-weight: 500;
    min-width: 0;

    svg {
      flex-shrink: 0;
      opacity: 0.75;
    }
  }

  .uc-ir-right {
    display: inline-flex;
    align-items: baseline;
    gap: 5px;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    flex-shrink: 0;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  .uc-ir-energy {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.73rem;
    font-variant-numeric: tabular-nums;
    color: ${({theme:e})=>e.colors.textSecondary};

    strong {
      color: ${({theme:e})=>e.colors.brandPrimary};
      font-weight: 700;
    }
  }

  .uc-ir-alert {
    font-size: 0.72rem;
    font-weight: 700;
    color: ${c.CRITICAL.text};
  }

  .uc-ir-warn {
    font-size: 0.72rem;
    font-weight: 700;
    color: ${c.WARNING.text};
  }

  .uc-ir-ok {
    font-size: 0.72rem;
    font-weight: 600;
    color: ${c.NORMAL.text};
  }

  .uc-foot {
    margin-top: auto;
    padding-top: 10px;
    border-top: 1px solid ${({theme:e})=>e.colors.borderSubtle};
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
`,de=p.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 0;
  border: none;
  background: transparent;
  color: ${({$accent:e,theme:s})=>e||s.colors.brandPrimary};
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  transition: color 150ms cubic-bezier(0.2, 0.8, 0.2, 1), transform 90ms ease;

  .m-arrow {
    transition: transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  &:hover {
    color: ${({$accent:e,theme:s})=>e||s.colors.brandPrimaryHover};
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
`,it=p.div`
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
`,st=p.div`
  position: fixed;
  inset: 0;
  z-index: 120;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: ${({$dark:e})=>e?"#0B0D0C":"#F4F5F2"};
  color: ${({$dark:e})=>e?"#F2F5F3":"#1E2420"};
`,ot=p.header`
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
`,rt=p.div`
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
`,P=p.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 30px;
  padding: 0 9px;
  border-radius: 6px;
  border: 1px solid
    ${({$active:e,$dark:s})=>e?"#2D6A4F":s?"rgba(242, 245, 243, 0.16)":"rgba(30, 36, 32, 0.16)"};
  background: ${({$active:e,$dark:s})=>e?"rgba(45, 106, 79, 0.22)":s?"#1A1F1D":"#F6F7F4"};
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
`,lt=p.main`
  flex: 1;
  min-height: 0;
  padding: 16px 20px;
  display: grid;
  grid-template-columns: repeat(${({$cols:e})=>e||4}, minmax(0, 1fr));
  grid-template-rows: repeat(2, minmax(0, 1fr));
  gap: 14px;
  overflow: hidden;
`,ct=p.button`
  background: ${({$dark:e})=>e?"#141816":"#FFFFFF"};
  border: 1px solid
    ${({$dark:e})=>e?"rgba(242, 245, 243, 0.10)":"rgba(30, 36, 32, 0.10)"};
  border-left: ${({$stripe:e,$dark:s})=>e?`4px solid ${e}`:s?"1px solid rgba(242, 245, 243, 0.10)":"1px solid rgba(30, 36, 32, 0.10)"};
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
`;function ut({units:e=[],allMachines:s=[],networkDevices:w=[],energyByUnit:me={},nowTimestamp:I,socketConnected:ue=!1,onOpenUnitInMap:R,onOpenMachineChatInMap:U,onRefreshFleet:K}){const[B,Y]=x.useState(""),[b,k]=x.useState("ALL"),[F,pe]=x.useState("PRIORITY"),[E,V]=x.useState(!1),[O,he]=x.useState(!1),[d,xe]=x.useState(()=>{try{return window.localStorage.getItem("rmm.tvDark")==="1"}catch{return!1}}),[C,fe]=x.useState(()=>typeof window>"u"||!window.matchMedia?!1:window.matchMedia("(prefers-reduced-motion: reduce)").matches),[ge,S]=x.useState(0),[be,L]=x.useState($),[ye,ve]=x.useState(()=>typeof window<"u"?window.innerWidth:1440);x.useEffect(()=>{const i=()=>ve(window.innerWidth);return window.addEventListener("resize",i),()=>window.removeEventListener("resize",i)},[]),x.useEffect(()=>{try{window.localStorage.setItem("rmm.tvDark",d?"1":"0")}catch{}},[d]);const g=x.useMemo(()=>{const i=new Map;for(const l of s){const n=Number(l.unit_id);i.has(n)||i.set(n,[]),i.get(n).push(l)}const a=new Map;for(const l of w){const n=Number(l.unit_id);a.has(n)||a.set(n,[]),a.get(n).push(l)}return e.map(l=>{const n=i.get(Number(l.id))||[],o=a.get(Number(l.id))||[],u=o.filter(v=>!v.maintenance_mode&&v.health_status==="OFFLINE").length,y=o.filter(v=>!v.maintenance_mode&&v.health_status==="CRITICAL").length,N=o.filter(v=>!v.maintenance_mode&&v.health_status==="WARNING").length,m={total:o.length,offline:u,critical:y,warning:N,issues:u+y+N},h=te(n,I),z=Ce(l),W=We(z);let j="NORMAL";h.critical>0||y>0||u>0?j="CRITICAL":h.offline24h>0?j="OFFLINE_24H":h.warning>0||N>0?j="WARNING":h.total===0&&m.total===0?j="EMPTY":h.online===0&&h.offline>0&&(j="OFFLINE");const $e=h.critical>0||h.warning>0||h.offline24h>0||h.totalPendingMessages>0||m.issues>0,Ne=h.critical*1e3+(u+y)*600+h.offline24h*260+h.withMessages*140+(h.warning+N)*80+h.offline*15,ke=h.total>0?Math.round(h.online/h.total*100):null;let ee=null;for(const v of n)if(Se(v,I).pendingMessages>0){ee=v;break}return{unit:l,id:Number(l.id),name:Ae(l.name),code:l.code||"",typeLabel:Ge[l.unit_type]||l.unit_type||"USF",neighborhoodKey:z,neighborhoodLabel:W,summary:h,netSummary:m,health:j,hasIncident:$e,severityScore:Ne,availabilityPct:ke,firstMessageMachine:ee}})},[e,s,w,I]),r=x.useMemo(()=>{const i=te(s,I),a=g.filter(m=>m.hasIncident).length,l=g.filter(m=>m.summary.critical>0).length,n=g.filter(m=>m.summary.offline24h>0).length,o=g.filter(m=>m.summary.totalPendingMessages>0).length,u=g.filter(m=>m.summary.total>0&&!m.hasIncident&&m.summary.offline===0).length,y=i.total>0?Math.round(i.online/i.total*100):100,N=new Set(g.map(m=>m.neighborhoodKey)).size;return{...i,availabilityPct:y,unitsTotal:g.length,unitsWithIncident:a,unitsCritical:l,unitsOff24:n,unitsWithMsgs:o,unitsHealthy:u,neighborhoodCount:N}},[s,g,I]),q=x.useMemo(()=>{const i=le(B.trim());return g.filter(a=>!(b==="ALERTS"&&!a.hasIncident||b==="CRITICAL"&&a.summary.critical===0||b==="OFFLINE_24H"&&a.summary.offline24h===0||b==="MESSAGES"&&a.summary.totalPendingMessages===0||b==="HEALTHY"&&(a.summary.total===0||a.hasIncident||a.summary.offline>0)||i&&!le(`${a.name} ${a.code} ${a.typeLabel} ${a.neighborhoodLabel}`).includes(i)))},[g,b,B]),X=x.useMemo(()=>{const i=new Map;for(const n of q){i.has(n.neighborhoodKey)||i.set(n.neighborhoodKey,{key:n.neighborhoodKey,label:n.neighborhoodLabel,cards:[],total:0,online:0,critical:0,warning:0,offline24h:0,pendingMessages:0,severityScore:0});const o=i.get(n.neighborhoodKey);o.cards.push(n),o.total+=n.summary.total,o.online+=n.summary.online,o.critical+=n.summary.critical,o.warning+=n.summary.warning,o.offline24h+=n.summary.offline24h,o.pendingMessages+=n.summary.totalPendingMessages,o.severityScore+=n.severityScore}const a=n=>[...n].sort((o,u)=>F==="ALPHA"?o.name.localeCompare(u.name,"pt-BR"):F==="MACHINES"?u.summary.total-o.summary.total||o.name.localeCompare(u.name,"pt-BR"):u.severityScore-o.severityScore||u.summary.total-o.summary.total||o.name.localeCompare(u.name,"pt-BR"));return[...i.values()].map(n=>({...n,availabilityPct:n.total>0?Math.round(n.online/n.total*100):null,cards:a(n.cards)})).sort((n,o)=>F==="ALPHA"?n.key===T?1:o.key===T?-1:n.label.localeCompare(o.label,"pt-BR"):F==="MACHINES"?o.total-n.total||n.label.localeCompare(o.label,"pt-BR"):o.severityScore!==n.severityScore?o.severityScore-n.severityScore:n.key===T?1:o.key===T?-1:n.label.localeCompare(o.label,"pt-BR"))},[q,F]),J=x.useMemo(()=>[...O?g.filter(a=>a.hasIncident):g].sort((a,l)=>l.severityScore-a.severityScore||l.summary.total-a.summary.total||a.name.localeCompare(l.name,"pt-BR")),[g,O]),Q=ye>=1380?4:3,_=Q*2,f=Math.max(1,Math.ceil(J.length/_)),H=ge%f,Z=J.slice(H*_,(H+1)*_),D=()=>{V(!1),document.fullscreenElement&&document.exitFullscreen&&document.exitFullscreen().catch(()=>{})},we=()=>{var i;S(0),L($),V(!0),(i=document.documentElement)!=null&&i.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{})};x.useEffect(()=>{if(!E)return;const i=a=>{a.key==="Escape"?D():a.key==="ArrowRight"&&f>1?(S(l=>(l+1)%f),L($)):a.key==="ArrowLeft"&&f>1&&(S(l=>(l-1+f)%f),L($))};return window.addEventListener("keydown",i),()=>window.removeEventListener("keydown",i)},[E,f]),x.useEffect(()=>{if(!E||C||f<=1)return;const i=setInterval(()=>{L(a=>a<=1?(S(l=>(l+1)%f),$):a-1)},1e3);return()=>clearInterval(i)},[E,C,f]);const je=new Date(I).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"});if(E){const i=f<=1||C?0:Math.round(($-be)/$*100);return t.jsxs(st,{$dark:d,"data-noc-tv":"active",role:"region","aria-label":"Painel NOC em Modo TV",children:[t.jsxs(ot,{$dark:d,children:[t.jsxs("div",{className:"tv-brand",children:[t.jsx(Ie,{size:24}),t.jsx("span",{className:"tv-title",children:"Pulso RMM · NOC"}),t.jsx("span",{className:"tv-clock","aria-label":"Horário atual",children:je})]}),t.jsxs("div",{className:"tv-kpis",children:[t.jsxs("span",{className:"tv-kpi",style:{color:d?"#74C69D":"#1B4332"},children:[r.availabilityPct,"% online (",r.online,"/",r.total,")"]}),t.jsxs("span",{className:"tv-kpi",style:{color:r.critical>0?d?"#FCA5A5":c.CRITICAL.text:d?"#9BA8A0":"#5B655F"},children:["Críticos: ",r.critical]}),t.jsxs("span",{className:"tv-kpi",style:{color:r.offline24h>0?d?"#FDBA74":c.OFFLINE_24H.text:d?"#9BA8A0":"#5B655F"},children:["Offline >24h: ",r.offline24h]}),t.jsxs("span",{className:"tv-kpi",style:{color:r.totalPendingMessages>0?d?"#5EEAD4":A:d?"#9BA8A0":"#5B655F"},children:["Mensagens: ",r.totalPendingMessages]})]}),t.jsxs("div",{className:"tv-controls",children:[t.jsxs(P,{type:"button",$dark:d,$active:O,"data-noc-tv-btn":"incidents",onClick:()=>{he(a=>!a),S(0)},children:["Só incidentes (",r.unitsWithIncident,")"]}),t.jsxs(P,{type:"button",$dark:d,"data-noc-tv-btn":"theme",onClick:()=>xe(a=>!a),title:"Alternar tema Claro / Escuro do Modo TV",children:[d?t.jsx(Fe,{size:13}):t.jsx(Le,{size:13}),t.jsx("span",{children:d?"Claro":"Escuro"})]}),f>1&&t.jsxs(t.Fragment,{children:[t.jsx(P,{type:"button",$dark:d,"aria-label":"Página anterior",onClick:()=>{S(a=>(a-1+f)%f),L($)},children:t.jsx(Pe,{size:13})}),t.jsxs(P,{type:"button",$dark:d,$active:C,"data-noc-tv-btn":"pause",onClick:()=>fe(a=>!a),title:C?"Retomar rotação automática":"Pausar rotação automática",children:[C?t.jsx(Ee,{size:12}):t.jsx(ze,{size:12}),t.jsx("span",{children:C?"Pausado":`${H+1}/${f}`})]}),t.jsx(P,{type:"button",$dark:d,"aria-label":"Próxima página",onClick:()=>{S(a=>(a+1)%f),L($)},children:t.jsx(Me,{size:13})})]}),t.jsxs(P,{type:"button",$dark:d,"data-noc-tv-btn":"exit",onClick:D,title:"Sair do Modo TV (Esc)",children:[t.jsx(Re,{size:13}),t.jsx("span",{children:"Sair"})]})]}),t.jsx(rt,{"aria-hidden":"true",children:t.jsx("i",{style:{width:`${i}%`}})})]}),Z.length===0?t.jsxs("div",{style:{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"10px",fontSize:"1.05rem",color:d?"#B2BEB7":"#5B655F"},children:[t.jsx(ae,{size:32,color:"#2D6A4F"}),t.jsx("strong",{children:"Nenhuma unidade com incidente ativo no momento."})]}):t.jsx(lt,{$cols:Q,children:Z.map(a=>{const l=ce(a.health),{summary:n}=a,o=Math.max(1,n.total),u=Math.max(0,n.offline-n.offline24h),y=d&&a.health==="CRITICAL"?"#FCA5A5":d&&a.health==="OFFLINE_24H"?"#FDBA74":d&&a.health==="WARNING"?"#FCD34D":d&&a.health==="NORMAL"?"#74C69D":l.color;return t.jsxs(ct,{type:"button",$dark:d,$stripe:l.stripe,$stateColor:y,onClick:()=>{D(),R&&R(a.unit)},children:[t.jsxs("div",{children:[t.jsxs("div",{className:"tvc-bairro",children:[t.jsx(ne,{size:12}),t.jsx("span",{children:a.neighborhoodLabel}),t.jsxs("span",{children:["· ",a.typeLabel]})]}),t.jsx("div",{className:"tvc-name",children:a.name})]}),t.jsx("div",{children:t.jsxs("div",{className:"tvc-big-row",children:[t.jsx("span",{className:"tvc-avail",children:a.availabilityPct===null?"—":`${a.availabilityPct}%`}),t.jsx("span",{className:"tvc-status",children:l.label})]})}),t.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"10px"},children:[t.jsx("div",{className:"tvc-bar",children:n.total>0&&t.jsxs(t.Fragment,{children:[t.jsx("div",{style:{width:`${n.normal/o*100}%`,background:"#2D6A4F"}}),t.jsx("div",{style:{width:`${n.warning/o*100}%`,background:"#D97706"}}),t.jsx("div",{style:{width:`${n.critical/o*100}%`,background:"#DC2626"}}),t.jsx("div",{style:{width:`${n.offline24h/o*100}%`,background:"#EA580C"}}),t.jsx("div",{style:{width:`${u/o*100}%`,background:"#64748B"}})]})}),t.jsxs("div",{className:"tvc-stats",children:[t.jsxs("span",{children:[n.online," de ",n.total," online"]}),n.critical>0&&t.jsxs("span",{style:{color:d?"#FCA5A5":"#991B1B"},children:[n.critical," ",n.critical===1?"crítico":"críticos"]}),n.offline24h>0&&t.jsxs("span",{style:{color:d?"#FDBA74":"#9A3412"},children:[n.offline24h," ",n.offline24h===1?"parado >24h":"parados >24h"]}),n.totalPendingMessages>0&&t.jsxs("span",{style:{color:d?"#5EEAD4":A},children:[n.totalPendingMessages," ",n.totalPendingMessages===1?"mensagem":"mensagens"]})]})]})]},a.id)})})]})}return t.jsxs(Ue,{"data-noc-view":"root",children:[t.jsxs(Ke,{children:[t.jsxs("div",{className:"head-copy",children:[t.jsx("h1",{children:"Saúde da rede por bairro"}),t.jsxs("p",{children:[r.unitsTotal," ",r.unitsTotal===1?"unidade":"unidades"," ·"," ",r.neighborhoodCount," ",r.neighborhoodCount===1?"bairro":"bairros"," ·"," ",r.total," ",r.total===1?"estação monitorada":"estações monitoradas",ue?" · Tempo real ativo":""]})]}),t.jsxs("div",{className:"head-actions",children:[t.jsxs(G,{type:"button",onClick:()=>K&&K(),children:[t.jsx(Te,{size:13}),t.jsx("span",{children:"Atualizar"})]}),t.jsxs(G,{type:"button",$primary:!0,"data-noc-action":"enter-tv",onClick:we,title:"Abrir painel em tela cheia para monitor ou TV da sala de TI",children:[t.jsx(Be,{size:14}),t.jsx("span",{children:"Modo TV / NOC"})]})]})]}),t.jsxs(Ye,{"aria-label":"Resumo global da rede",children:[t.jsxs(M,{type:"button",$clickable:!0,$active:b==="ALL",$color:"#2D6A4F",onClick:()=>k("ALL"),children:[t.jsxs("span",{className:"k-label",children:[t.jsx("span",{className:"k-dot"}),"Disponibilidade da rede"]}),t.jsxs("span",{className:"k-val",children:[r.availabilityPct,"%"]}),t.jsxs("span",{className:"k-sub",children:[r.online," de ",r.total," estações online"]})]}),t.jsxs(M,{type:"button",$clickable:!0,$active:b==="CRITICAL",$color:c.CRITICAL.accent,$valColor:r.critical>0?c.CRITICAL.text:void 0,onClick:()=>k(i=>i==="CRITICAL"?"ALL":"CRITICAL"),children:[t.jsxs("span",{className:"k-label",children:[t.jsx("span",{className:"k-dot"}),"Atenção / Crítico"]}),t.jsx("span",{className:"k-val",children:r.critical+r.warning}),t.jsxs("span",{className:"k-sub",children:[r.critical," ",r.critical===1?"crítico":"críticos"," ·"," ",r.warning," atenção"]})]}),t.jsxs(M,{type:"button",$clickable:!0,$active:b==="OFFLINE_24H",$color:c.OFFLINE_24H.beacon,$valColor:r.offline24h>0?c.OFFLINE_24H.text:void 0,onClick:()=>k(i=>i==="OFFLINE_24H"?"ALL":"OFFLINE_24H"),children:[t.jsxs("span",{className:"k-label",children:[t.jsx("span",{className:"k-dot"}),"Offline >24h"]}),t.jsx("span",{className:"k-val",children:r.offline24h}),t.jsxs("span",{className:"k-sub",children:[r.offline," offline no total · ",r.unitsOff24," unid."]})]}),t.jsxs(M,{type:"button",$clickable:!0,$active:b==="MESSAGES",$color:A,$valColor:r.totalPendingMessages>0?A:void 0,onClick:()=>k(i=>i==="MESSAGES"?"ALL":"MESSAGES"),children:[t.jsxs("span",{className:"k-label",children:[t.jsx("span",{className:"k-dot"}),"Mensagens pendentes"]}),t.jsx("span",{className:"k-val",children:r.totalPendingMessages}),t.jsxs("span",{className:"k-sub",children:["em ",r.unitsWithMsgs," ",r.unitsWithMsgs===1?"unidade":"unidades"]})]}),t.jsxs(M,{type:"button",$clickable:!0,$active:b==="ALERTS",$color:"#334155",onClick:()=>k(i=>i==="ALERTS"?"ALL":"ALERTS"),children:[t.jsxs("span",{className:"k-label",children:[t.jsx("span",{className:"k-dot"}),"Unidades com incidente"]}),t.jsxs("span",{className:"k-val",children:[r.unitsWithIncident,"/",r.unitsTotal]}),t.jsxs("span",{className:"k-sub",children:[r.unitsHealthy," totalmente saudáveis"]})]})]}),t.jsxs(Ve,{role:"toolbar","aria-label":"Filtros da visão geral da rede",children:[t.jsxs(qe,{children:[t.jsxs(Xe,{children:[t.jsx(Oe,{size:13}),t.jsx("input",{type:"text","data-noc-search":"input","aria-label":"Buscar bairro, unidade ou sigla",placeholder:"Buscar bairro, unidade ou sigla...",value:B,onChange:i=>Y(i.target.value)})]}),t.jsx(Je,{children:[{id:"ALL",label:"Todas",count:r.unitsTotal},{id:"ALERTS",label:"Com alertas",count:r.unitsWithIncident,tone:"#1E2420",bg:"rgba(30, 36, 32, 0.08)"},{id:"CRITICAL",label:"Críticas",count:r.unitsCritical,tone:c.CRITICAL.text,bg:c.CRITICAL.pillBg},{id:"OFFLINE_24H",label:"Offline >24h",count:r.unitsOff24,tone:c.OFFLINE_24H.text,bg:c.OFFLINE_24H.pillBg},{id:"MESSAGES",label:"Com mensagens",count:r.unitsWithMsgs,tone:A,bg:"rgba(15, 118, 110, 0.11)"},{id:"HEALTHY",label:"Saudáveis",count:r.unitsHealthy,tone:c.NORMAL.text,bg:c.NORMAL.pillBg}].map(i=>{const a=b===i.id;return t.jsxs(Qe,{type:"button","data-noc-filter":i.id,"aria-pressed":a,$active:a,$zero:i.count===0&&i.id!=="ALL",$tone:i.tone,$activeBg:i.bg,onClick:()=>k(l=>l===i.id&&i.id!=="ALL"?"ALL":i.id),children:[t.jsx("span",{children:i.label}),t.jsx("span",{className:"f-cnt",children:i.count})]},i.id)})})]}),t.jsxs(Ze,{"aria-label":"Ordenar bairros e unidades","data-noc-sort":"select",value:F,onChange:i=>pe(i.target.value),children:[t.jsx("option",{value:"PRIORITY",children:"Prioridade operacional"}),t.jsx("option",{value:"ALPHA",children:"Ordem alfabética"}),t.jsx("option",{value:"MACHINES",children:"Mais estações"})]})]}),X.length===0?t.jsxs(it,{children:[t.jsx("span",{children:"Nenhuma unidade corresponde aos filtros aplicados."}),t.jsx(G,{type:"button",onClick:()=>{Y(""),k("ALL")},children:"Limpar filtros"})]}):X.map(i=>t.jsxs(et,{"data-noc-neighborhood":i.key,"aria-label":`Bairro ${i.label}`,children:[t.jsxs(tt,{children:[t.jsxs("div",{className:"nh-left",children:[t.jsx(ne,{size:14,color:"#2D6A4F"}),t.jsx("span",{className:"nh-title",children:i.label}),t.jsxs("span",{className:"nh-meta",children:[i.cards.length," ",i.cards.length===1?"unidade":"unidades"," · ",i.total," ",i.total===1?"PC":"PCs",i.availabilityPct!==null?` · ${i.availabilityPct}% online`:""]})]}),t.jsxs("div",{className:"nh-badges",children:[i.critical>0&&t.jsxs("span",{className:"nh-stat",style:{color:c.CRITICAL.text},children:[t.jsx(ie,{size:12}),i.critical," ",i.critical===1?"crítico":"críticos"]}),i.warning>0&&t.jsxs("span",{className:"nh-stat",style:{color:c.WARNING.text},children:[t.jsx(se,{size:12}),i.warning," em atenção"]}),i.offline24h>0&&t.jsxs("span",{className:"nh-stat",style:{color:c.OFFLINE_24H.text},children:[t.jsx(oe,{size:12}),i.offline24h," ",i.offline24h===1?"parado >24h":"parados >24h"]}),i.pendingMessages>0&&t.jsxs("span",{className:"nh-stat",style:{color:A},children:[t.jsx(re,{size:12}),i.pendingMessages," ",i.pendingMessages===1?"mensagem":"mensagens"]})]})]}),t.jsx(at,{children:i.cards.map(a=>{var j;const l=ce(a.health),{summary:n}=a,o=Math.max(1,n.total),u=Math.max(0,n.offline-n.offline24h),y=(a.unit.sectors||[]).length,N=n.critical>0||n.warning>0||n.offline24h>0||u>0,m=me[a.id],h=!!(m&&(Number(m.live_watts||0)>0||Number(m.installed_month_brl||0)>0)),z=Number(((j=a.netSummary)==null?void 0:j.total)||0)>0,W=a.availabilityPct===null?"#5B655F":a.health==="CRITICAL"?c.CRITICAL.text:a.health==="OFFLINE_24H"?c.OFFLINE_24H.text:a.health==="WARNING"?c.WARNING.text:"#1B4332";return t.jsxs(nt,{"data-noc-unit-card":a.id,$stripe:l.stripe,$stateColor:l.color,$pillBg:l.pillBg,$pctColor:W,children:[t.jsxs("div",{className:"uc-top",children:[t.jsxs("div",{className:"uc-title-wrap",children:[t.jsx("span",{className:"uc-name",title:a.name,children:a.name}),t.jsxs("span",{className:"uc-sub",title:a.code?`Código da unidade: ${a.code}`:void 0,children:[a.typeLabel," · ",y," ",y===1?"setor":"setores"]})]}),t.jsxs("span",{className:"uc-state","data-noc-unit-status":a.health,children:[a.health==="CRITICAL"&&t.jsx(ie,{size:12}),a.health==="WARNING"&&t.jsx(se,{size:12}),a.health==="OFFLINE_24H"&&t.jsx(oe,{size:12}),a.health==="NORMAL"&&t.jsx(ae,{size:12}),t.jsx("span",{children:l.label})]})]}),t.jsxs("div",{className:"uc-avail-block",children:[t.jsxs("div",{className:"uc-avail-row",children:[t.jsx("span",{className:"uc-avail-copy",children:n.total>0?t.jsxs(t.Fragment,{children:[t.jsxs("strong",{children:[n.online," de ",n.total]})," ",n.total===1?"estação online":"estações online"]}):"Sem estações vinculadas"}),t.jsx("span",{className:"uc-avail-pct","data-noc-unit-pct":a.id,children:a.availabilityPct===null?"—":`${a.availabilityPct}%`})]}),t.jsx("div",{className:"uc-bar","aria-hidden":"true",children:n.total>0&&t.jsxs(t.Fragment,{children:[n.normal>0&&t.jsx("div",{className:"uc-seg",title:`${n.normal} operando normalmente`,style:{width:`${n.normal/o*100}%`,background:"#2D6A4F"}}),n.warning>0&&t.jsx("div",{className:"uc-seg",title:`${n.warning} em atenção`,style:{width:`${n.warning/o*100}%`,background:"#D97706"}}),n.critical>0&&t.jsx("div",{className:"uc-seg",title:`${n.critical} em estado crítico`,style:{width:`${n.critical/o*100}%`,background:"#DC2626"}}),n.offline24h>0&&t.jsx("div",{className:"uc-seg",title:`${n.offline24h} parados há mais de 24h`,style:{width:`${n.offline24h/o*100}%`,background:"#EA580C"}}),u>0&&t.jsx("div",{className:"uc-seg",title:`${u} desligados`,style:{width:`${u/o*100}%`,background:"#94A3B8"}})]})})]}),t.jsx("div",{className:"uc-tags","data-noc-unit-breakdown":a.id,children:N?t.jsxs(t.Fragment,{children:[n.critical>0&&t.jsxs("span",{className:"uc-tag uc-tag--crit",children:[t.jsx("i",{"aria-hidden":"true"}),n.critical," ",n.critical===1?"crítico":"críticos"]}),n.warning>0&&t.jsxs("span",{className:"uc-tag uc-tag--warn",children:[t.jsx("i",{"aria-hidden":"true"}),n.warning," em atenção"]}),n.offline24h>0&&t.jsxs("span",{className:"uc-tag uc-tag--off24",children:[t.jsx("i",{"aria-hidden":"true"}),n.offline24h," ",n.offline24h===1?"parado >24h":"parados >24h"]}),u>0&&t.jsxs("span",{className:"uc-tag uc-tag--off",children:[t.jsx("i",{"aria-hidden":"true"}),u," ",u===1?"desligado":"desligados"]})]}):n.total>0?t.jsx("span",{className:"uc-healthy-note",children:"Todas as estações operando normalmente"}):t.jsx("span",{className:"uc-empty-note",children:"Nenhuma estação cadastrada nesta unidade"})}),(z||h)&&t.jsxs("div",{className:"uc-infra","data-noc-unit-infra":a.id,children:[z&&t.jsxs("div",{className:"uc-infra-row",title:"Impressoras, switches, roteadores e nobreaks monitorados nesta unidade",children:[t.jsxs("span",{className:"uc-ir-left",children:[t.jsx(_e,{size:13}),t.jsxs("span",{children:[a.netSummary.total," ",a.netSummary.total===1?"ativo de rede":"ativos de rede"]})]}),t.jsx("span",{className:"uc-ir-right",children:a.netSummary.offline+a.netSummary.critical>0?t.jsxs("span",{className:"uc-ir-alert",children:[a.netSummary.issues," ",(a.netSummary.issues===1,"com alerta")]}):a.netSummary.warning>0?t.jsxs("span",{className:"uc-ir-warn",children:[a.netSummary.warning," em atenção"]}):t.jsx("span",{className:"uc-ir-ok",children:"Todos online"})})]}),h&&t.jsxs("div",{className:"uc-infra-row",title:`Potência agora: ${Math.round(m.live_watts||0)} W · Projeção da frota: R$ ${Number(m.installed_month_brl||0).toFixed(2)}/mês`,children:[t.jsxs("span",{className:"uc-ir-left",children:[t.jsx(He,{size:13}),t.jsx("span",{children:"Consumo elétrico"})]}),t.jsxs("span",{className:"uc-ir-energy",children:[t.jsxs("strong",{children:[Math.round(m.live_watts||0)," W"]})," · R$"," ",Number(m.installed_month_brl||0).toLocaleString("pt-BR",{maximumFractionDigits:0}),"/mês"]})]})]}),t.jsxs("div",{className:"uc-foot",children:[t.jsxs(de,{type:"button","data-noc-open-map":a.id,onClick:()=>R&&R(a.unit),children:[t.jsx("span",{children:"Abrir mapa 3D"}),t.jsx(De,{size:13,className:"m-arrow"})]}),n.totalPendingMessages>0&&a.firstMessageMachine&&t.jsxs(de,{type:"button",$accent:A,"data-noc-open-chat":a.id,onClick:()=>U&&U(a.unit,a.firstMessageMachine),title:`Responder ${n.totalPendingMessages} mensagem(ns) pendente(s) em ${a.name}`,children:[t.jsx(re,{size:12}),t.jsxs("span",{children:["Chat (",n.totalPendingMessages,")"]})]})]})]},a.id)})})]},i.key))]})}export{ut as NetworkOverviewView};
