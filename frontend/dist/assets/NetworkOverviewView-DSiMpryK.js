import{r as p,ar as oe,X as Ve,d as Ue,f as Ye,Y as D,j as t,as as qe,at as c,M as R,au as Xe,I as Je,aq as Qe,ah as Ze,al as et,a3 as tt,T as q,o as re,P as je,a4 as $e,H as nt,aj as at,E as it,a2 as st,k as le,l as ce,m as de,e as Ce,J as ot,n as rt,av as lt,h as d}from"./index-3J4qNXwf.js";import{F as ct}from"./FleetChartsPanel-DjtEnSSg.js";const dt={USF:"USF",POLICLINICA:"Policlínica",CAPS:"CAPS",UPA:"UPA",HOSPITAL:"Hospital",CEO:"CEO",SEDE:"Sede"},L=15;function ke(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}function Ie(e){switch(e){case"CRITICAL":return{label:"Crítico",color:c.CRITICAL.text,pillBg:"rgba(220, 38, 38, 0.09)",stripe:c.CRITICAL.accent};case"OFFLINE_24H":return{label:"Offline >24h",color:c.OFFLINE_24H.text,pillBg:"rgba(234, 88, 12, 0.09)",stripe:c.OFFLINE_24H.beacon};case"WARNING":return{label:"Atenção",color:c.WARNING.text,pillBg:"rgba(217, 119, 6, 0.11)",stripe:c.WARNING.accent};case"OFFLINE":return{label:"Offline",color:"#475569",pillBg:"rgba(100, 116, 139, 0.11)",stripe:null};case"EMPTY":return{label:"Sem estações",color:"#5B655F",pillBg:"rgba(91, 101, 95, 0.09)",stripe:null};default:return{label:"Saudável",color:c.NORMAL.text,pillBg:"rgba(45, 106, 79, 0.10)",stripe:null}}}const ut=d.div`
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
`,mt=d.div`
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
`,ue=d.button`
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
`,pt=d.section`
  background: ${({theme:e})=>e.colors.bgSurface};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: ${({theme:e})=>e.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,V=d.button`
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
    background: ${({$clickable:e,$active:s,theme:I})=>e?s?"rgba(45, 106, 79, 0.09)":I.colors.bgSurfaceSubtle:I.colors.bgSurface};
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
`,ht=d.div`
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
`,ft=d.div`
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
`,xt=d.div`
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
`,gt=d.div`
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
`,bt=d.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 9px;
  border-radius: 5px;
  border: 1px solid
    ${({$active:e,$tone:s})=>e?s||"rgba(45, 106, 79, 0.45)":"transparent"};
  background: ${({$active:e,$activeBg:s})=>e?s||"rgba(45, 106, 79, 0.09)":"transparent"};
  color: ${({$active:e,$tone:s,theme:I})=>e?s||I.colors.brandPrimary:I.colors.textSecondary};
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
    background: ${({$active:e,$activeBg:s,theme:I})=>e?s||"rgba(45, 106, 79, 0.13)":I.colors.bgSurfaceHover};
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
`,Le=d.select`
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
`,yt=d(Le)`
  min-width: 170px;
  max-width: 230px;

  @media (max-width: 900px) {
    min-width: 0;
    max-width: none;
    width: 100%;
    height: 34px;
  }
`,vt=d.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding: 0 2px;
  font-size: 0.74rem;
  color: ${({theme:e})=>e.colors.textSecondary};

  .af-left {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }

  .af-right {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-variant-numeric: tabular-nums;
  }

  .af-clear {
    border: none;
    background: transparent;
    padding: 0;
    font-size: 0.74rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.brandPrimary};
    cursor: pointer;
    text-decoration: underline;
    text-underline-offset: 2px;

    &:hover {
      color: ${({theme:e})=>e.colors.brandPrimaryHover};
    }
  }
`,me=d.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 24px;
  padding: 0 8px;
  border-radius: 999px;
  border: 1px solid ${({theme:e})=>e.colors.borderStrong};
  background: ${({theme:e})=>e.colors.bgSurface};
  color: ${({theme:e})=>e.colors.textPrimary};
  font-size: 0.71rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 140ms ease, border-color 140ms ease;

  &:hover {
    background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
    border-color: ${({theme:e})=>e.colors.brandPrimary};
  }
`,wt=d.section`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Nt=d.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding: 0 2px;

  .ct-meta {
    display: inline-flex;
    align-items: baseline;
    gap: 8px;
    flex-wrap: wrap;
  }

  .ct-title {
    font-size: 0.8rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
    letter-spacing: -0.01em;
  }

  .ct-sub {
    font-size: 0.72rem;
    color: ${({theme:e})=>e.colors.textMuted};
    font-variant-numeric: tabular-nums;
  }

  .ct-btn {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
    background: ${({theme:e})=>e.colors.bgSurface};
    color: ${({theme:e})=>e.colors.textSecondary};
    border-radius: ${({theme:e})=>e.radius.sm};
    padding: 4px 10px;
    font-size: 0.72rem;
    font-weight: 600;
    cursor: pointer;
    transition: background 140ms ease, color 140ms ease, border-color 140ms ease;

    &:hover {
      background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
      color: ${({theme:e})=>e.colors.textPrimary};
      border-color: ${({theme:e})=>e.colors.borderStrong};
    }
  }
`,jt=d.span`
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  border-radius: 999px;
  background: ${({$active:e})=>e?"#EA580C":"rgba(234, 88, 12, 0.12)"};
  color: ${({$active:e})=>e?"#FFFFFF":"#9A3412"};
  font-weight: 700;
  font-size: 0.67rem;
  line-height: 1.4;
  margin-right: 5px;
  cursor: pointer;
  transition: background 140ms ease, color 140ms ease;

  &:hover {
    background: ${({$active:e})=>e?"#C2410C":"rgba(234, 88, 12, 0.2)"};
  }
`,$t=d.section`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Ct=d.div`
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
`,kt=d.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
  gap: 14px;
  align-items: stretch;

  @media (max-width: 639px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`,It=d.article`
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
    border: 1px solid transparent;
    font-family: inherit;
    font-size: 0.72rem;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    cursor: pointer;
    transition:
      filter 130ms ease,
      border-color 130ms ease,
      transform 100ms ease;

    &:hover {
      filter: brightness(0.95);
      border-color: currentColor;
    }

    &:active {
      transform: scale(0.97);
    }

    &:focus-visible {
      outline: 2px solid #2d6a4f;
      outline-offset: 1px;
    }

    i {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      flex-shrink: 0;
    }
  }

  .uc-link-btn {
    border: none;
    background: transparent;
    padding: 0;
    cursor: pointer;
    font: inherit;
    color: inherit;
    text-align: left;

    &:hover {
      text-decoration: underline;
      text-underline-offset: 2px;
    }

    &:focus-visible {
      outline: 2px solid #2d6a4f;
      outline-offset: 2px;
      border-radius: 3px;
    }
  }

  button.uc-state {
    border: 1px solid transparent;
    font-family: inherit;
    cursor: pointer;
    transition:
      filter 130ms ease,
      border-color 130ms ease,
      transform 100ms ease;

    &:hover {
      filter: brightness(0.96);
      border-color: currentColor;
    }

    &:active {
      transform: scale(0.97);
    }

    &:focus-visible {
      outline: 2px solid #2d6a4f;
      outline-offset: 1px;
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
`,Ae=d.button`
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
`,At=d.div`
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
`,Lt=d.div`
  position: fixed;
  inset: 0;
  z-index: 120;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: ${({$dark:e})=>e?"#0B0D0C":"#F4F5F2"};
  color: ${({$dark:e})=>e?"#F2F5F3":"#1E2420"};
`,St=d.header`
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
`,Ft=d.div`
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
`,W=d.button`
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
`,Et=d.main`
  flex: 1;
  min-height: 0;
  padding: 16px 20px;
  display: grid;
  grid-template-columns: repeat(${({$cols:e})=>e||4}, minmax(0, 1fr));
  grid-template-rows: repeat(2, minmax(0, 1fr));
  gap: 14px;
  overflow: hidden;
`,Pt=d.button`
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
`;function Mt({units:e=[],allMachines:s=[],networkDevices:I=[],energyByUnit:Se={},nowTimestamp:S,socketConnected:Fe=!1,onOpenUnitInMap:M,onOpenInventoryWithFilter:$,onOpenMachineChatInMap:pe,onRefreshFleet:he}){var Ne;const[O,X]=p.useState(""),[F,J]=p.useState("ALL"),[h,C]=p.useState("ALL"),[B,Ee]=p.useState("PRIORITY"),[_,Pe]=p.useState(()=>{try{return window.localStorage.getItem("pulso_net_charts_open")!=="0"}catch{return!0}}),[G,fe]=p.useState(!1),[Q,Te]=p.useState(!1),[u,ze]=p.useState(()=>{try{return window.localStorage.getItem("rmm.tvDark")==="1"}catch{return!1}}),[E,Re]=p.useState(()=>typeof window>"u"||!window.matchMedia?!1:window.matchMedia("(prefers-reduced-motion: reduce)").matches),[Me,P]=p.useState(0),[Oe,H]=p.useState(L),[Be,_e]=p.useState(()=>typeof window<"u"?window.innerWidth:1440);p.useEffect(()=>{const a=()=>_e(window.innerWidth);return window.addEventListener("resize",a),()=>window.removeEventListener("resize",a)},[]),p.useEffect(()=>{try{window.localStorage.setItem("rmm.tvDark",u?"1":"0")}catch{}},[u]),p.useEffect(()=>{try{window.localStorage.setItem("pulso_net_charts_open",_?"1":"0")}catch{}},[_]);const b=p.useMemo(()=>{const a=new Map;for(const o of s){const i=Number(o.unit_id);a.has(i)||a.set(i,[]),a.get(i).push(o)}const n=new Map;for(const o of I){const i=Number(o.unit_id);n.has(i)||n.set(i,[]),n.get(i).push(o)}return e.map(o=>{const i=a.get(Number(o.id))||[],r=n.get(Number(o.id))||[],f=r.filter(k=>!k.maintenance_mode&&k.health_status==="OFFLINE").length,j=r.filter(k=>!k.maintenance_mode&&k.health_status==="CRITICAL").length,A=r.filter(k=>!k.maintenance_mode&&k.health_status==="WARNING").length,m={total:r.length,offline:f,critical:j,warning:A,issues:f+j+A},x=oe(i,S),g=Ve(o),ie=$e(g);let N="NORMAL";x.critical>0||j>0||f>0?N="CRITICAL":x.offline24h>0?N="OFFLINE_24H":x.warning>0||A>0?N="WARNING":x.total===0&&m.total===0?N="EMPTY":x.online===0&&x.offline>0&&(N="OFFLINE");const se=x.critical>0||x.warning>0||x.offline24h>0||x.totalPendingMessages>0||m.issues>0,U=x.critical*1e3+(f+j)*600+x.offline24h*260+x.withMessages*140+(x.warning+A)*80+x.offline*15,z=x.total>0?Math.round(x.online/x.total*100):null;let Y=null;for(const k of i)if(Ue(k,S).pendingMessages>0){Y=k;break}return{unit:o,id:Number(o.id),name:Ye(o.name),code:o.code||"",typeLabel:dt[o.unit_type]||o.unit_type||"USF",neighborhoodKey:g,neighborhoodLabel:ie,summary:x,netSummary:m,health:N,hasIncident:se,severityScore:U,availabilityPct:z,firstMessageMachine:Y}})},[e,s,I,S]),y=p.useMemo(()=>{const a=oe(s,S),n=b.filter(m=>m.hasIncident).length,o=b.filter(m=>m.summary.critical>0).length,i=b.filter(m=>m.summary.offline24h>0).length,r=b.filter(m=>m.summary.totalPendingMessages>0).length,f=b.filter(m=>m.summary.total>0&&!m.hasIncident&&m.summary.offline===0).length,j=a.total>0?Math.round(a.online/a.total*100):100,A=new Set(b.map(m=>m.neighborhoodKey)).size;return{...a,availabilityPct:j,unitsTotal:b.length,unitsWithIncident:n,unitsCritical:o,unitsOff24:i,unitsWithMsgs:r,unitsHealthy:f,neighborhoodCount:A}},[s,b,S]),Z=p.useMemo(()=>{const a=new Map;for(const n of b)a.has(n.neighborhoodKey)||a.set(n.neighborhoodKey,{key:n.neighborhoodKey,label:n.neighborhoodLabel,count:0}),a.get(n.neighborhoodKey).count+=1;return[...a.values()].sort((n,o)=>n.key===D?1:o.key===D?-1:n.label.localeCompare(o.label,"pt-BR",{sensitivity:"base"}))},[b]),v=p.useMemo(()=>{const a=ke(O.trim());return b.filter(n=>!(F!=="ALL"&&n.neighborhoodKey!==F||a&&!ke(`${n.name} ${n.code} ${n.typeLabel} ${n.neighborhoodLabel}`).includes(a)))},[b,F,O]),K=p.useMemo(()=>{const a=new Set(v.map(n=>Number(n.id)));return s.filter(n=>a.has(Number(n.unit_id)))},[s,v]),l=p.useMemo(()=>{const a=oe(K,S),n=v.filter(g=>g.hasIncident).length,o=v.filter(g=>g.summary.critical>0).length,i=v.filter(g=>g.summary.critical>0||g.summary.warning>0).length,r=v.filter(g=>g.summary.offline>0).length,f=v.filter(g=>g.summary.offline24h>0).length,j=v.filter(g=>g.summary.totalPendingMessages>0).length,A=v.filter(g=>g.summary.total>0&&!g.hasIncident&&g.summary.offline===0).length,m=a.total>0?Math.round(a.online/a.total*100):null,x=new Set(v.map(g=>g.neighborhoodKey)).size;return{...a,availabilityPct:m,unitsTotal:v.length,unitsWithIncident:n,unitsCritical:o,unitsAttention:i,unitsOffline:r,unitsOff24:f,unitsWithMsgs:j,unitsHealthy:A,neighborhoodCount:x}},[K,v,S]),He=p.useMemo(()=>v.map(a=>({id:a.id,name:a.name,total:a.summary.total,normal:a.summary.normal,warning:a.summary.warning,critical:a.summary.critical,offline:a.summary.offline})),[v]),T=!!O.trim()||F!=="ALL",De=T||h!=="ALL",ee=p.useMemo(()=>v.filter(a=>!(h==="ALERTS"&&!a.hasIncident||h==="ATTENTION"&&a.summary.critical===0&&a.summary.warning===0||h==="CRITICAL"&&a.summary.critical===0||h==="WARNING"&&a.summary.warning===0||h==="NORMAL"&&a.summary.normal===0||h==="OFFLINE"&&a.summary.offline===0||h==="OFFLINE_24H"&&a.summary.offline24h===0||h==="MESSAGES"&&a.summary.totalPendingMessages===0||h==="HEALTHY"&&(a.summary.total===0||a.hasIncident||a.summary.offline>0))),[v,h]),xe=p.useMemo(()=>{const a=new Map;for(const i of ee){a.has(i.neighborhoodKey)||a.set(i.neighborhoodKey,{key:i.neighborhoodKey,label:i.neighborhoodLabel,cards:[],total:0,online:0,critical:0,warning:0,offline24h:0,pendingMessages:0,severityScore:0});const r=a.get(i.neighborhoodKey);r.cards.push(i),r.total+=i.summary.total,r.online+=i.summary.online,r.critical+=i.summary.critical,r.warning+=i.summary.warning,r.offline24h+=i.summary.offline24h,r.pendingMessages+=i.summary.totalPendingMessages,r.severityScore+=i.severityScore}const n=i=>[...i].sort((r,f)=>B==="ALPHA"?r.name.localeCompare(f.name,"pt-BR"):B==="MACHINES"?f.summary.total-r.summary.total||r.name.localeCompare(f.name,"pt-BR"):f.severityScore-r.severityScore||f.summary.total-r.summary.total||r.name.localeCompare(f.name,"pt-BR"));return[...a.values()].map(i=>({...i,availabilityPct:i.total>0?Math.round(i.online/i.total*100):null,cards:n(i.cards)})).sort((i,r)=>B==="ALPHA"?i.key===D?1:r.key===D?-1:i.label.localeCompare(r.label,"pt-BR"):B==="MACHINES"?r.total-i.total||i.label.localeCompare(r.label,"pt-BR"):r.severityScore!==i.severityScore?r.severityScore-i.severityScore:i.key===D?1:r.key===D?-1:i.label.localeCompare(r.label,"pt-BR"))},[ee,B]),ge=p.useMemo(()=>[...Q?b.filter(n=>n.hasIncident):b].sort((n,o)=>o.severityScore-n.severityScore||o.summary.total-n.summary.total||n.name.localeCompare(o.name,"pt-BR")),[b,Q]),be=Be>=1380?4:3,te=be*2,w=Math.max(1,Math.ceil(ge.length/te)),ne=Me%w,ye=ge.slice(ne*te,(ne+1)*te),ae=()=>{fe(!1),document.fullscreenElement&&document.exitFullscreen&&document.exitFullscreen().catch(()=>{})},We=()=>{var a;P(0),H(L),fe(!0),(a=document.documentElement)!=null&&a.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{})};p.useEffect(()=>{if(!G)return;const a=n=>{n.key==="Escape"?ae():n.key==="ArrowRight"&&w>1?(P(o=>(o+1)%w),H(L)):n.key==="ArrowLeft"&&w>1&&(P(o=>(o-1+w)%w),H(L))};return window.addEventListener("keydown",a),()=>window.removeEventListener("keydown",a)},[G,w]),p.useEffect(()=>{if(!G||E||w<=1)return;const a=setInterval(()=>{H(n=>n<=1?(P(o=>(o+1)%w),L):n-1)},1e3);return()=>clearInterval(a)},[G,E,w]);const Ge=new Date(S).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"});if(G){const a=w<=1||E?0:Math.round((L-Oe)/L*100);return t.jsxs(Lt,{$dark:u,"data-noc-tv":"active",role:"region","aria-label":"Painel NOC em Modo TV",children:[t.jsxs(St,{$dark:u,children:[t.jsxs("div",{className:"tv-brand",children:[t.jsx(qe,{size:24}),t.jsx("span",{className:"tv-title",children:"Pulso RMM · NOC"}),t.jsx("span",{className:"tv-clock","aria-label":"Horário atual",children:Ge})]}),t.jsxs("div",{className:"tv-kpis",children:[t.jsxs("span",{className:"tv-kpi",style:{color:u?"#74C69D":"#1B4332"},children:[y.availabilityPct,"% online (",y.online,"/",y.total,")"]}),t.jsxs("span",{className:"tv-kpi",style:{color:y.critical>0?u?"#FCA5A5":c.CRITICAL.text:u?"#9BA8A0":"#5B655F"},children:["Críticos: ",y.critical]}),t.jsxs("span",{className:"tv-kpi",style:{color:y.offline24h>0?u?"#FDBA74":c.OFFLINE_24H.text:u?"#9BA8A0":"#5B655F"},children:["Offline >24h: ",y.offline24h]}),t.jsxs("span",{className:"tv-kpi",style:{color:y.totalPendingMessages>0?u?"#5EEAD4":R:u?"#9BA8A0":"#5B655F"},children:["Mensagens: ",y.totalPendingMessages]})]}),t.jsxs("div",{className:"tv-controls",children:[t.jsxs(W,{type:"button",$dark:u,$active:Q,"data-noc-tv-btn":"incidents",onClick:()=>{Te(n=>!n),P(0)},children:["Só incidentes (",y.unitsWithIncident,")"]}),t.jsxs(W,{type:"button",$dark:u,"data-noc-tv-btn":"theme",onClick:()=>ze(n=>!n),title:"Alternar tema Claro / Escuro do Modo TV",children:[u?t.jsx(Xe,{size:13}):t.jsx(Je,{size:13}),t.jsx("span",{children:u?"Claro":"Escuro"})]}),w>1&&t.jsxs(t.Fragment,{children:[t.jsx(W,{type:"button",$dark:u,"aria-label":"Página anterior",onClick:()=>{P(n=>(n-1+w)%w),H(L)},children:t.jsx(Qe,{size:13})}),t.jsxs(W,{type:"button",$dark:u,$active:E,"data-noc-tv-btn":"pause",onClick:()=>Re(n=>!n),title:E?"Retomar rotação automática":"Pausar rotação automática",children:[E?t.jsx(Ze,{size:12}):t.jsx(et,{size:12}),t.jsx("span",{children:E?"Pausado":`${ne+1}/${w}`})]}),t.jsx(W,{type:"button",$dark:u,"aria-label":"Próxima página",onClick:()=>{P(n=>(n+1)%w),H(L)},children:t.jsx(tt,{size:13})})]}),t.jsxs(W,{type:"button",$dark:u,"data-noc-tv-btn":"exit",onClick:ae,title:"Sair do Modo TV (Esc)",children:[t.jsx(q,{size:13}),t.jsx("span",{children:"Sair"})]})]}),t.jsx(Ft,{"aria-hidden":"true",children:t.jsx("i",{style:{width:`${a}%`}})})]}),ye.length===0?t.jsxs("div",{style:{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"10px",fontSize:"1.05rem",color:u?"#B2BEB7":"#5B655F"},children:[t.jsx(re,{size:32,color:"#2D6A4F"}),t.jsx("strong",{children:"Nenhuma unidade com incidente ativo no momento."})]}):t.jsx(Et,{$cols:be,children:ye.map(n=>{const o=Ie(n.health),{summary:i}=n,r=Math.max(1,i.total),f=Math.max(0,i.offline-i.offline24h),j=u&&n.health==="CRITICAL"?"#FCA5A5":u&&n.health==="OFFLINE_24H"?"#FDBA74":u&&n.health==="WARNING"?"#FCD34D":u&&n.health==="NORMAL"?"#74C69D":o.color;return t.jsxs(Pt,{type:"button",$dark:u,$stripe:o.stripe,$stateColor:j,onClick:()=>{ae(),M&&M(n.unit)},children:[t.jsxs("div",{children:[t.jsxs("div",{className:"tvc-bairro",children:[t.jsx(je,{size:12}),t.jsx("span",{children:n.neighborhoodLabel}),t.jsxs("span",{children:["· ",n.typeLabel]})]}),t.jsx("div",{className:"tvc-name",children:n.name})]}),t.jsx("div",{children:t.jsxs("div",{className:"tvc-big-row",children:[t.jsx("span",{className:"tvc-avail",children:n.availabilityPct===null?"—":`${n.availabilityPct}%`}),t.jsx("span",{className:"tvc-status",children:o.label})]})}),t.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"10px"},children:[t.jsx("div",{className:"tvc-bar",children:i.total>0&&t.jsxs(t.Fragment,{children:[t.jsx("div",{style:{width:`${i.normal/r*100}%`,background:"#2D6A4F"}}),t.jsx("div",{style:{width:`${i.warning/r*100}%`,background:"#D97706"}}),t.jsx("div",{style:{width:`${i.critical/r*100}%`,background:"#DC2626"}}),t.jsx("div",{style:{width:`${i.offline24h/r*100}%`,background:"#EA580C"}}),t.jsx("div",{style:{width:`${f/r*100}%`,background:"#64748B"}})]})}),t.jsxs("div",{className:"tvc-stats",children:[t.jsxs("span",{children:[i.online," de ",i.total," online"]}),i.critical>0&&t.jsxs("span",{style:{color:u?"#FCA5A5":"#991B1B"},children:[i.critical," ",i.critical===1?"crítico":"críticos"]}),i.offline24h>0&&t.jsxs("span",{style:{color:u?"#FDBA74":"#9A3412"},children:[i.offline24h," ",i.offline24h===1?"parado >24h":"parados >24h"]}),i.totalPendingMessages>0&&t.jsxs("span",{style:{color:u?"#5EEAD4":R},children:[i.totalPendingMessages," ",i.totalPendingMessages===1?"mensagem":"mensagens"]})]})]})]},n.id)})})]})}const Ke={ALERTS:"Com alertas",ATTENTION:"Atenção / Crítico",CRITICAL:"Críticas",WARNING:"Em atenção",NORMAL:"Com estações saudáveis",OFFLINE:"Com estações offline",OFFLINE_24H:"Offline >24h",MESSAGES:"Com mensagens",HEALTHY:"Totalmente saudáveis"},ve=F==="ALL"?null:((Ne=Z.find(a=>a.key===F))==null?void 0:Ne.label)||$e(F),we=()=>{X(""),J("ALL"),C("ALL")};return t.jsxs(ut,{"data-noc-view":"root",children:[t.jsxs(mt,{children:[t.jsxs("div",{className:"head-copy",children:[t.jsx("h1",{children:"Saúde da rede por bairro"}),t.jsxs("p",{children:[T?`${l.unitsTotal} de ${y.unitsTotal} ${y.unitsTotal===1?"unidade":"unidades"}`:`${y.unitsTotal} ${y.unitsTotal===1?"unidade":"unidades"}`," ","· ",T?l.neighborhoodCount:y.neighborhoodCount," ",(T?l.neighborhoodCount:y.neighborhoodCount)===1?"bairro":"bairros"," ","· ",T?l.total:y.total," ",(T?l.total:y.total)===1?"estação monitorada":"estações monitoradas",Fe?" · Tempo real ativo":""]})]}),t.jsxs("div",{className:"head-actions",children:[t.jsxs(ue,{type:"button",onClick:()=>he&&he(),children:[t.jsx(nt,{size:13}),t.jsx("span",{children:"Atualizar"})]}),t.jsxs(ue,{type:"button",$primary:!0,"data-noc-action":"enter-tv",onClick:We,title:"Abrir painel em tela cheia para monitor ou TV da sala de TI",children:[t.jsx(at,{size:14}),t.jsx("span",{children:"Modo TV / NOC"})]})]})]}),t.jsxs(ht,{role:"toolbar","aria-label":"Filtros da visão geral da rede",children:[t.jsxs(ft,{children:[t.jsxs(xt,{children:[t.jsx(it,{size:13}),t.jsx("input",{type:"text","data-noc-search":"input","aria-label":"Buscar bairro, unidade ou sigla",placeholder:"Buscar bairro, unidade ou sigla...",value:O,onChange:a=>X(a.target.value)})]}),t.jsxs(yt,{"aria-label":"Filtrar por bairro","data-noc-neighborhood-filter":"select",value:F,onChange:a=>J(a.target.value),children:[t.jsxs("option",{value:"ALL",children:["Todos os bairros (",Z.length,")"]}),Z.map(a=>t.jsxs("option",{value:a.key,children:[a.label," (",a.count,")"]},a.key))]}),t.jsx(gt,{children:[{id:"ALL",label:"Todas",count:l.unitsTotal},{id:"ALERTS",label:"Com alertas",count:l.unitsWithIncident,tone:"#1E2420",bg:"rgba(30, 36, 32, 0.08)"},{id:"CRITICAL",label:"Críticas",count:l.unitsCritical,tone:c.CRITICAL.text,bg:c.CRITICAL.pillBg},{id:"OFFLINE_24H",label:"Offline >24h",count:l.unitsOff24,tone:c.OFFLINE_24H.text,bg:c.OFFLINE_24H.pillBg},{id:"MESSAGES",label:"Com mensagens",count:l.unitsWithMsgs,tone:R,bg:"rgba(15, 118, 110, 0.11)"},{id:"HEALTHY",label:"Saudáveis",count:l.unitsHealthy,tone:c.NORMAL.text,bg:c.NORMAL.pillBg}].map(a=>{const n=h===a.id;return t.jsxs(bt,{type:"button","data-noc-filter":a.id,"aria-pressed":n,$active:n,$zero:a.count===0&&a.id!=="ALL",$tone:a.tone,$activeBg:a.bg,onClick:()=>C(o=>o===a.id&&a.id!=="ALL"?"ALL":a.id),children:[t.jsx("span",{children:a.label}),t.jsx("span",{className:"f-cnt",children:a.count})]},a.id)})})]}),t.jsxs(Le,{"aria-label":"Ordenar bairros e unidades","data-noc-sort":"select",value:B,onChange:a=>Ee(a.target.value),children:[t.jsx("option",{value:"PRIORITY",children:"Prioridade operacional"}),t.jsx("option",{value:"ALPHA",children:"Ordem alfabética"}),t.jsx("option",{value:"MACHINES",children:"Mais estações"})]})]}),De&&t.jsxs(vt,{"aria-label":"Filtros ativos",children:[t.jsxs("div",{className:"af-left",children:[ve&&t.jsxs(me,{type:"button",onClick:()=>J("ALL"),title:"Remover filtro de bairro",children:[t.jsxs("span",{children:["Bairro: ",ve]}),t.jsx(q,{size:11})]}),O.trim()&&t.jsxs(me,{type:"button",onClick:()=>X(""),title:"Remover busca",children:[t.jsxs("span",{children:["Busca: “",O.trim(),"”"]}),t.jsx(q,{size:11})]}),h!=="ALL"&&t.jsxs(me,{type:"button",onClick:()=>C("ALL"),title:"Remover filtro de status",children:[t.jsxs("span",{children:["Status: ",Ke[h]||h]}),t.jsx(q,{size:11})]})]}),t.jsxs("div",{className:"af-right",children:[t.jsxs("span",{children:["Exibindo ",t.jsx("strong",{children:ee.length})," de ",b.length," ",b.length===1?"unidade":"unidades"]}),t.jsx("button",{type:"button",className:"af-clear",onClick:we,children:"Limpar tudo"})]})]}),t.jsxs(pt,{"aria-label":"Resumo operacional da rede",children:[t.jsxs(V,{type:"button",$clickable:!0,$active:h==="ALL",$color:"#2D6A4F",onClick:()=>C("ALL"),children:[t.jsxs("span",{className:"k-label",children:[t.jsx("span",{className:"k-dot"}),"Disponibilidade / Online"]}),t.jsx("span",{className:"k-val",children:l.availabilityPct===null?"—":`${l.availabilityPct}%`}),t.jsxs("span",{className:"k-sub",children:[l.online," de ",l.total," online"]}),t.jsxs("span",{className:"k-sub",style:{fontSize:"0.68rem",opacity:.9},children:[l.normal," saudáveis · ",l.warning," atenção · ",l.critical," críticos"]})]}),t.jsxs(V,{type:"button",$clickable:!0,$active:h==="ATTENTION"||h==="CRITICAL"||h==="WARNING",$color:c.CRITICAL.accent,$valColor:l.critical>0?c.CRITICAL.text:l.warning>0?c.WARNING.text:void 0,onClick:()=>C(a=>a==="ATTENTION"?"ALL":"ATTENTION"),children:[t.jsxs("span",{className:"k-label",children:[t.jsx("span",{className:"k-dot"}),"Atenção / Crítico"]}),t.jsx("span",{className:"k-val",children:l.critical+l.warning}),t.jsxs("span",{className:"k-sub",children:[l.critical," ",l.critical===1?"crítico":"críticos"," ·"," ",l.warning," atenção"]})]}),t.jsxs(V,{type:"button",$clickable:!0,$active:h==="OFFLINE"||h==="OFFLINE_24H",$color:c.OFFLINE_24H.beacon,$valColor:l.offline24h>0?c.OFFLINE_24H.text:void 0,onClick:()=>C(a=>a==="OFFLINE"?"ALL":"OFFLINE"),children:[t.jsxs("span",{className:"k-label",children:[t.jsx("span",{className:"k-dot"}),"Offline"]}),t.jsx("span",{className:"k-val",children:l.offline}),t.jsx("span",{className:"k-sub",children:l.offline24h>0?t.jsxs(t.Fragment,{children:[t.jsxs(jt,{$active:h==="OFFLINE_24H",role:"button",tabIndex:0,title:"Filtrar apenas unidades com máquinas offline há mais de 24h",onClick:a=>{a.stopPropagation(),C(n=>n==="OFFLINE_24H"?"ALL":"OFFLINE_24H")},onKeyDown:a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),a.stopPropagation(),C(n=>n==="OFFLINE_24H"?"ALL":"OFFLINE_24H"))},children:[">24h: ",l.offline24h]}),l.unitsOffline," unid."]}):"Nenhuma parada >24h"})]}),t.jsxs(V,{type:"button",$clickable:!0,$active:h==="MESSAGES",$color:R,$valColor:l.totalPendingMessages>0?R:void 0,onClick:()=>C(a=>a==="MESSAGES"?"ALL":"MESSAGES"),children:[t.jsxs("span",{className:"k-label",children:[t.jsx("span",{className:"k-dot"}),"Mensagens pendentes"]}),t.jsx("span",{className:"k-val",children:l.totalPendingMessages}),t.jsxs("span",{className:"k-sub",children:["em ",l.unitsWithMsgs," ",l.unitsWithMsgs===1?"unidade":"unidades"]})]}),t.jsxs(V,{type:"button",$clickable:!0,$active:h==="ALERTS",$color:"#334155",onClick:()=>C(a=>a==="ALERTS"?"ALL":"ALERTS"),children:[t.jsxs("span",{className:"k-label",children:[t.jsx("span",{className:"k-dot"}),"Unidades com incidente"]}),t.jsxs("span",{className:"k-val",children:[l.unitsWithIncident,"/",l.unitsTotal]}),t.jsxs("span",{className:"k-sub",children:[l.unitsHealthy," totalmente saudáveis"]})]})]}),t.jsxs(wt,{"aria-label":"Visão gráfica da rede",children:[t.jsxs(Nt,{children:[t.jsxs("div",{className:"ct-meta",children:[t.jsx("span",{className:"ct-title",children:"Visão gráfica da rede"}),t.jsxs("span",{className:"ct-sub",children:[K.length," ",K.length===1?"estação":"estações"," · ",v.length," ",v.length===1?"unidade":"unidades",T?" (filtrado)":""]})]}),t.jsxs("button",{type:"button",className:"ct-btn","aria-expanded":_,onClick:()=>Pe(a=>!a),children:[t.jsx("span",{children:_?"Recolher gráficos":"Mostrar gráficos"}),t.jsx(st,{size:13,style:{transform:_?"rotate(180deg)":"rotate(0deg)",transition:"transform 150ms ease"}})]})]}),_&&t.jsx(ct,{machines:K,unitCounts:He,statusFilter:["NORMAL","WARNING","CRITICAL","OFFLINE","ATTENTION"].includes(h)?h:"ALL",unitBarSubtitle:"Clique em uma coluna para abrir a unidade no Mapa 3D",onSelectStatus:a=>C(a||"ALL"),onSelectUnit:a=>{const n=b.find(o=>Number(o.id)===Number(a));n&&M&&M(n.unit)}})]}),xe.length===0?t.jsxs(At,{children:[t.jsx("span",{children:"Nenhuma unidade corresponde aos filtros aplicados."}),t.jsx(ue,{type:"button",onClick:we,children:"Limpar filtros"})]}):xe.map(a=>t.jsxs($t,{"data-noc-neighborhood":a.key,"aria-label":`Bairro ${a.label}`,children:[t.jsxs(Ct,{children:[t.jsxs("div",{className:"nh-left",children:[t.jsx(je,{size:14,color:"#2D6A4F"}),t.jsx("span",{className:"nh-title",children:a.label}),t.jsxs("span",{className:"nh-meta",children:[a.cards.length," ",a.cards.length===1?"unidade":"unidades"," · ",a.total," ",a.total===1?"PC":"PCs",a.availabilityPct!==null?` · ${a.availabilityPct}% online`:""]})]}),t.jsxs("div",{className:"nh-badges",children:[a.critical>0&&t.jsxs("span",{className:"nh-stat",style:{color:c.CRITICAL.text},children:[t.jsx(le,{size:12}),a.critical," ",a.critical===1?"crítico":"críticos"]}),a.warning>0&&t.jsxs("span",{className:"nh-stat",style:{color:c.WARNING.text},children:[t.jsx(ce,{size:12}),a.warning," em atenção"]}),a.offline24h>0&&t.jsxs("span",{className:"nh-stat",style:{color:c.OFFLINE_24H.text},children:[t.jsx(de,{size:12}),a.offline24h," ",a.offline24h===1?"parado >24h":"parados >24h"]}),a.pendingMessages>0&&t.jsxs("span",{className:"nh-stat",style:{color:R},children:[t.jsx(Ce,{size:12}),a.pendingMessages," ",a.pendingMessages===1?"mensagem":"mensagens"]})]})]}),t.jsx(kt,{children:a.cards.map(n=>{var U;const o=Ie(n.health),{summary:i}=n,r=Math.max(1,i.total),f=Math.max(0,i.offline-i.offline24h),j=(n.unit.sectors||[]).length,A=i.critical>0||i.warning>0||i.offline24h>0||f>0,m=Se[n.id],x=!!(m&&(Number(m.live_watts||0)>0||Number(m.installed_month_brl||0)>0)),g=Number(((U=n.netSummary)==null?void 0:U.total)||0)>0,ie=n.availabilityPct===null?"#5B655F":n.health==="CRITICAL"?c.CRITICAL.text:n.health==="OFFLINE_24H"?c.OFFLINE_24H.text:n.health==="WARNING"?c.WARNING.text:"#1B4332",N=(z,Y="EQUIPMENT")=>$&&$({unit:n.unit,status:z,tab:Y}),se=n.health==="CRITICAL"?"CRITICAL":n.health==="WARNING"?"WARNING":n.health==="OFFLINE_24H"?"OFFLINE_24H":n.health==="OFFLINE"?"OFFLINE":"ONLINE";return t.jsxs(It,{"data-noc-unit-card":n.id,$stripe:o.stripe,$stateColor:o.color,$pillBg:o.pillBg,$pctColor:ie,children:[t.jsxs("div",{className:"uc-top",children:[t.jsxs("div",{className:"uc-title-wrap",children:[t.jsx("span",{className:"uc-name",title:n.name,children:n.name}),t.jsxs("span",{className:"uc-sub",title:n.code?`Código da unidade: ${n.code}`:void 0,children:[n.typeLabel," · ",j," ",j===1?"setor":"setores"]})]}),i.total>0&&$?t.jsxs("button",{type:"button",className:"uc-state","data-noc-unit-status":n.health,onClick:()=>N(se),title:`Ver estações (${o.label}) de ${n.name} no Inventário`,children:[n.health==="CRITICAL"&&t.jsx(le,{size:12}),n.health==="WARNING"&&t.jsx(ce,{size:12}),n.health==="OFFLINE_24H"&&t.jsx(de,{size:12}),n.health==="NORMAL"&&t.jsx(re,{size:12}),t.jsx("span",{children:o.label})]}):t.jsxs("span",{className:"uc-state","data-noc-unit-status":n.health,children:[n.health==="CRITICAL"&&t.jsx(le,{size:12}),n.health==="WARNING"&&t.jsx(ce,{size:12}),n.health==="OFFLINE_24H"&&t.jsx(de,{size:12}),n.health==="NORMAL"&&t.jsx(re,{size:12}),t.jsx("span",{children:o.label})]})]}),t.jsxs("div",{className:"uc-avail-block",children:[t.jsxs("div",{className:"uc-avail-row",children:[t.jsx("span",{className:"uc-avail-copy",children:i.total>0?$?t.jsxs("button",{type:"button",className:"uc-link-btn",onClick:()=>N(i.online>0?"ONLINE":"ALL"),title:`Ver estações ${i.online>0?"online":""} de ${n.name} no Inventário`,children:[t.jsxs("strong",{children:[i.online," de ",i.total]})," ",i.total===1?"estação online":"estações online"]}):t.jsxs(t.Fragment,{children:[t.jsxs("strong",{children:[i.online," de ",i.total]})," ",i.total===1?"estação online":"estações online"]}):"Sem estações vinculadas"}),t.jsx("span",{className:"uc-avail-pct","data-noc-unit-pct":n.id,children:n.availabilityPct===null?"—":`${n.availabilityPct}%`})]}),t.jsx("div",{className:"uc-bar","aria-hidden":"true",children:i.total>0&&t.jsxs(t.Fragment,{children:[i.normal>0&&t.jsx("div",{className:"uc-seg",title:`${i.normal} operando normalmente`,style:{width:`${i.normal/r*100}%`,background:"#2D6A4F"}}),i.warning>0&&t.jsx("div",{className:"uc-seg",title:`${i.warning} em atenção`,style:{width:`${i.warning/r*100}%`,background:"#D97706"}}),i.critical>0&&t.jsx("div",{className:"uc-seg",title:`${i.critical} em estado crítico`,style:{width:`${i.critical/r*100}%`,background:"#DC2626"}}),i.offline24h>0&&t.jsx("div",{className:"uc-seg",title:`${i.offline24h} parados há mais de 24h`,style:{width:`${i.offline24h/r*100}%`,background:"#EA580C"}}),f>0&&t.jsx("div",{className:"uc-seg",title:`${f} desligados`,style:{width:`${f/r*100}%`,background:"#94A3B8"}})]})})]}),t.jsx("div",{className:"uc-tags","data-noc-unit-breakdown":n.id,children:A?t.jsxs(t.Fragment,{children:[i.critical>0&&t.jsxs("button",{type:"button",className:"uc-tag uc-tag--crit",onClick:()=>N("CRITICAL"),title:`Ver ${i.critical} estação(ões) crítica(s) de ${n.name} no Inventário`,children:[t.jsx("i",{"aria-hidden":"true"}),i.critical," ",i.critical===1?"crítico":"críticos"]}),i.warning>0&&t.jsxs("button",{type:"button",className:"uc-tag uc-tag--warn",onClick:()=>N("WARNING"),title:`Ver ${i.warning} estação(ões) em atenção de ${n.name} no Inventário`,children:[t.jsx("i",{"aria-hidden":"true"}),i.warning," em atenção"]}),i.offline24h>0&&t.jsxs("button",{type:"button",className:"uc-tag uc-tag--off24",onClick:()=>N("OFFLINE_24H"),title:`Ver ${i.offline24h} estação(ões) paradas >24h de ${n.name} no Inventário`,children:[t.jsx("i",{"aria-hidden":"true"}),i.offline24h," ",i.offline24h===1?"parado >24h":"parados >24h"]}),f>0&&t.jsxs("button",{type:"button",className:"uc-tag uc-tag--off",onClick:()=>N("OFFLINE"),title:`Ver estações desligadas de ${n.name} no Inventário`,children:[t.jsx("i",{"aria-hidden":"true"}),f," ",f===1?"desligado":"desligados"]})]}):i.total>0?$?t.jsx("button",{type:"button",className:"uc-link-btn uc-healthy-note",onClick:()=>N("ONLINE"),title:`Ver estações saudáveis de ${n.name} no Inventário`,children:"Todas as estações operando normalmente"}):t.jsx("span",{className:"uc-healthy-note",children:"Todas as estações operando normalmente"}):t.jsx("span",{className:"uc-empty-note",children:"Nenhuma estação cadastrada nesta unidade"})}),(g||x)&&t.jsxs("div",{className:"uc-infra","data-noc-unit-infra":n.id,children:[g&&t.jsxs("div",{className:"uc-infra-row",title:$?`Ver ativos de rede de ${n.name} no Inventário`:"Impressoras, switches, roteadores e nobreaks monitorados nesta unidade",style:$?{cursor:"pointer"}:void 0,role:$?"button":void 0,tabIndex:$?0:void 0,onClick:$?()=>N("ALL","NETWORK_DEVICES"):void 0,onKeyDown:$?z=>{(z.key==="Enter"||z.key===" ")&&(z.preventDefault(),N("ALL","NETWORK_DEVICES"))}:void 0,children:[t.jsxs("span",{className:"uc-ir-left",children:[t.jsx(ot,{size:13}),t.jsxs("span",{children:[n.netSummary.total," ",n.netSummary.total===1?"ativo de rede":"ativos de rede"]})]}),t.jsx("span",{className:"uc-ir-right",children:n.netSummary.offline+n.netSummary.critical>0?t.jsxs("span",{className:"uc-ir-alert",children:[n.netSummary.issues," ",(n.netSummary.issues===1,"com alerta")]}):n.netSummary.warning>0?t.jsxs("span",{className:"uc-ir-warn",children:[n.netSummary.warning," em atenção"]}):t.jsx("span",{className:"uc-ir-ok",children:"Todos online"})})]}),x&&t.jsxs("div",{className:"uc-infra-row",title:`Potência agora: ${Math.round(m.live_watts||0)} W · Projeção da frota: R$ ${Number(m.installed_month_brl||0).toFixed(2)}/mês`,children:[t.jsxs("span",{className:"uc-ir-left",children:[t.jsx(rt,{size:13}),t.jsx("span",{children:"Consumo elétrico"})]}),t.jsxs("span",{className:"uc-ir-energy",children:[t.jsxs("strong",{children:[Math.round(m.live_watts||0)," W"]})," · R$"," ",Number(m.installed_month_brl||0).toLocaleString("pt-BR",{maximumFractionDigits:0}),"/mês"]})]})]}),t.jsxs("div",{className:"uc-foot",children:[t.jsxs(Ae,{type:"button","data-noc-open-map":n.id,onClick:()=>M&&M(n.unit),children:[t.jsx("span",{children:"Abrir mapa 3D"}),t.jsx(lt,{size:13,className:"m-arrow"})]}),i.totalPendingMessages>0&&n.firstMessageMachine&&t.jsxs(Ae,{type:"button",$accent:R,"data-noc-open-chat":n.id,onClick:()=>pe&&pe(n.unit,n.firstMessageMachine),title:`Responder ${i.totalPendingMessages} mensagem(ns) pendente(s) em ${n.name}`,children:[t.jsx(Ce,{size:12}),t.jsxs("span",{children:["Chat (",i.totalPendingMessages,")"]})]})]})]},n.id)})})]},a.key))]})}export{Mt as NetworkOverviewView};
