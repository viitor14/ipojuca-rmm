import{r as h,al as te,T as ke,d as Se,f as Ae,U as R,j as t,am as Fe,an as d,M as S,ao as Ie,I as Le,aj as Ee,aa as Pe,af as Me,ak as ze,P as Te,o as ne,N as se,E as Re,ad as Oe,B as Be,k as ie,l as ae,m as oe,e as re,ap as _e,a4 as He,h as m}from"./index-CoaXDj7q.js";const De={USF:"USF",POLICLINICA:"Policlínica",CAPS:"CAPS",UPA:"UPA",HOSPITAL:"Hospital",CEO:"CEO",SEDE:"Sede"},j=15;function le(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}function ce(e){switch(e){case"CRITICAL":return{label:"Crítico",color:d.CRITICAL.text,stripe:d.CRITICAL.accent};case"OFFLINE_24H":return{label:"Offline >24h",color:d.OFFLINE_24H.text,stripe:d.OFFLINE_24H.beacon};case"WARNING":return{label:"Atenção",color:d.WARNING.text,stripe:d.WARNING.accent};case"OFFLINE":return{label:"Offline",color:d.OFFLINE.text,stripe:null};case"EMPTY":return{label:"Sem estações",color:"#5B655F",stripe:null};default:return{label:"Saudável",color:d.NORMAL.text,stripe:null}}}const We=m.div`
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
`,Ge=m.div`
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
`,W=m.button`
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
`,Ke=m.section`
  background: ${({theme:e})=>e.colors.bgSurface};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: ${({theme:e})=>e.radius.lg};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  overflow: hidden;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,z=m.button`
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
    background: ${({$clickable:e,$active:a,theme:w})=>e?a?"rgba(45, 106, 79, 0.09)":w.colors.bgSurfaceSubtle:w.colors.bgSurface};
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
`,Ye=m.div`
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
`,Ve=m.div`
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
`,Ue=m.div`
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
`,qe=m.div`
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
`,Xe=m.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 9px;
  border-radius: 5px;
  border: 1px solid
    ${({$active:e,$tone:a})=>e?a||"rgba(45, 106, 79, 0.45)":"transparent"};
  background: ${({$active:e,$activeBg:a})=>e?a||"rgba(45, 106, 79, 0.09)":"transparent"};
  color: ${({$active:e,$tone:a,theme:w})=>e?a||w.colors.brandPrimary:w.colors.textSecondary};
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
    background: ${({$active:e,$activeBg:a,theme:w})=>e?a||"rgba(45, 106, 79, 0.13)":w.colors.bgSurfaceHover};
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
`,Je=m.select`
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
`,Qe=m.section`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Ze=m.div`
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
`,et=m.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 12px;
  align-items: stretch;

  @media (max-width: 639px) {
    grid-template-columns: 1fr;
  }
`,tt=m.article`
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
`,de=m.button`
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
`,nt=m.div`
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
`,st=m.div`
  position: fixed;
  inset: 0;
  z-index: 120;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: ${({$dark:e})=>e?"#0B0D0C":"#F4F5F2"};
  color: ${({$dark:e})=>e?"#F2F5F3":"#1E2420"};
`,it=m.header`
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
`,at=m.div`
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
`,P=m.button`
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
`,ot=m.main`
  flex: 1;
  min-height: 0;
  padding: 16px 20px;
  display: grid;
  grid-template-columns: repeat(${({$cols:e})=>e||4}, minmax(0, 1fr));
  grid-template-rows: repeat(2, minmax(0, 1fr));
  gap: 14px;
  overflow: hidden;
`,rt=m.button`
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
`;function dt({units:e=[],allMachines:a=[],networkDevices:w=[],energyByUnit:$={},nowTimestamp:A,socketConnected:me=!1,onOpenUnitInMap:T,onOpenMachineChatInMap:G,onRefreshFleet:K}){const[O,Y]=h.useState(""),[b,N]=h.useState("ALL"),[F,ue]=h.useState("PRIORITY"),[M,V]=h.useState(!1),[B,pe]=h.useState(!1),[c,he]=h.useState(()=>{try{return window.localStorage.getItem("rmm.tvDark")==="1"}catch{return!1}}),[C,fe]=h.useState(()=>typeof window>"u"||!window.matchMedia?!1:window.matchMedia("(prefers-reduced-motion: reduce)").matches),[xe,k]=h.useState(0),[ge,I]=h.useState(j),[be,ye]=h.useState(()=>typeof window<"u"?window.innerWidth:1440);h.useEffect(()=>{const i=()=>ye(window.innerWidth);return window.addEventListener("resize",i),()=>window.removeEventListener("resize",i)},[]),h.useEffect(()=>{try{window.localStorage.setItem("rmm.tvDark",c?"1":"0")}catch{}},[c]);const g=h.useMemo(()=>{const i=new Map;for(const l of a){const s=Number(l.unit_id);i.has(s)||i.set(s,[]),i.get(s).push(l)}const n=new Map;for(const l of w){const s=Number(l.unit_id);n.has(s)||n.set(s,[]),n.get(s).push(l)}return e.map(l=>{const s=i.get(Number(l.id))||[],o=n.get(Number(l.id))||[],u=o.filter(v=>!v.maintenance_mode&&v.health_status==="OFFLINE").length,y=o.filter(v=>!v.maintenance_mode&&v.health_status==="CRITICAL").length,L=o.filter(v=>!v.maintenance_mode&&v.health_status==="WARNING").length,f={total:o.length,offline:u,critical:y,warning:L,issues:u+y+L},p=te(s,A),Z=ke(l),je=He(Z);let E="NORMAL";p.critical>0||y>0||u>0?E="CRITICAL":p.offline24h>0?E="OFFLINE_24H":p.warning>0||L>0?E="WARNING":p.total===0&&f.total===0?E="EMPTY":p.online===0&&p.offline>0&&(E="OFFLINE");const $e=p.critical>0||p.warning>0||p.offline24h>0||p.totalPendingMessages>0||f.issues>0,Ne=p.critical*1e3+(u+y)*600+p.offline24h*260+p.withMessages*140+(p.warning+L)*80+p.offline*15,Ce=p.total>0?Math.round(p.online/p.total*100):null;let ee=null;for(const v of s)if(Se(v,A).pendingMessages>0){ee=v;break}return{unit:l,id:Number(l.id),name:Ae(l.name),code:l.code||"",typeLabel:De[l.unit_type]||l.unit_type||"USF",neighborhoodKey:Z,neighborhoodLabel:je,summary:p,netSummary:f,health:E,hasIncident:$e,severityScore:Ne,availabilityPct:Ce,firstMessageMachine:ee}})},[e,a,w,A]),r=h.useMemo(()=>{const i=te(a,A),n=g.filter(f=>f.hasIncident).length,l=g.filter(f=>f.summary.critical>0).length,s=g.filter(f=>f.summary.offline24h>0).length,o=g.filter(f=>f.summary.totalPendingMessages>0).length,u=g.filter(f=>f.summary.total>0&&!f.hasIncident&&f.summary.offline===0).length,y=i.total>0?Math.round(i.online/i.total*100):100,L=new Set(g.map(f=>f.neighborhoodKey)).size;return{...i,availabilityPct:y,unitsTotal:g.length,unitsWithIncident:n,unitsCritical:l,unitsOff24:s,unitsWithMsgs:o,unitsHealthy:u,neighborhoodCount:L}},[a,g,A]),U=h.useMemo(()=>{const i=le(O.trim());return g.filter(n=>!(b==="ALERTS"&&!n.hasIncident||b==="CRITICAL"&&n.summary.critical===0||b==="OFFLINE_24H"&&n.summary.offline24h===0||b==="MESSAGES"&&n.summary.totalPendingMessages===0||b==="HEALTHY"&&(n.summary.total===0||n.hasIncident||n.summary.offline>0)||i&&!le(`${n.name} ${n.code} ${n.typeLabel} ${n.neighborhoodLabel}`).includes(i)))},[g,b,O]),q=h.useMemo(()=>{const i=new Map;for(const s of U){i.has(s.neighborhoodKey)||i.set(s.neighborhoodKey,{key:s.neighborhoodKey,label:s.neighborhoodLabel,cards:[],total:0,online:0,critical:0,warning:0,offline24h:0,pendingMessages:0,severityScore:0});const o=i.get(s.neighborhoodKey);o.cards.push(s),o.total+=s.summary.total,o.online+=s.summary.online,o.critical+=s.summary.critical,o.warning+=s.summary.warning,o.offline24h+=s.summary.offline24h,o.pendingMessages+=s.summary.totalPendingMessages,o.severityScore+=s.severityScore}const n=s=>[...s].sort((o,u)=>F==="ALPHA"?o.name.localeCompare(u.name,"pt-BR"):F==="MACHINES"?u.summary.total-o.summary.total||o.name.localeCompare(u.name,"pt-BR"):u.severityScore-o.severityScore||u.summary.total-o.summary.total||o.name.localeCompare(u.name,"pt-BR"));return[...i.values()].map(s=>({...s,availabilityPct:s.total>0?Math.round(s.online/s.total*100):null,cards:n(s.cards)})).sort((s,o)=>F==="ALPHA"?s.key===R?1:o.key===R?-1:s.label.localeCompare(o.label,"pt-BR"):F==="MACHINES"?o.total-s.total||s.label.localeCompare(o.label,"pt-BR"):o.severityScore!==s.severityScore?o.severityScore-s.severityScore:s.key===R?1:o.key===R?-1:s.label.localeCompare(o.label,"pt-BR"))},[U,F]),X=h.useMemo(()=>[...B?g.filter(n=>n.hasIncident):g].sort((n,l)=>l.severityScore-n.severityScore||l.summary.total-n.summary.total||n.name.localeCompare(l.name,"pt-BR")),[g,B]),J=be>=1380?4:3,_=J*2,x=Math.max(1,Math.ceil(X.length/_)),H=xe%x,Q=X.slice(H*_,(H+1)*_),D=()=>{V(!1),document.fullscreenElement&&document.exitFullscreen&&document.exitFullscreen().catch(()=>{})},ve=()=>{var i;k(0),I(j),V(!0),(i=document.documentElement)!=null&&i.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{})};h.useEffect(()=>{if(!M)return;const i=n=>{n.key==="Escape"?D():n.key==="ArrowRight"&&x>1?(k(l=>(l+1)%x),I(j)):n.key==="ArrowLeft"&&x>1&&(k(l=>(l-1+x)%x),I(j))};return window.addEventListener("keydown",i),()=>window.removeEventListener("keydown",i)},[M,x]),h.useEffect(()=>{if(!M||C||x<=1)return;const i=setInterval(()=>{I(n=>n<=1?(k(l=>(l+1)%x),j):n-1)},1e3);return()=>clearInterval(i)},[M,C,x]);const we=new Date(A).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"});if(M){const i=x<=1||C?0:Math.round((j-ge)/j*100);return t.jsxs(st,{$dark:c,"data-noc-tv":"active",role:"region","aria-label":"Painel NOC em Modo TV",children:[t.jsxs(it,{$dark:c,children:[t.jsxs("div",{className:"tv-brand",children:[t.jsx(Fe,{size:24}),t.jsx("span",{className:"tv-title",children:"Pulso RMM · NOC"}),t.jsx("span",{className:"tv-clock","aria-label":"Horário atual",children:we})]}),t.jsxs("div",{className:"tv-kpis",children:[t.jsxs("span",{className:"tv-kpi",style:{color:c?"#74C69D":"#1B4332"},children:[r.availabilityPct,"% online (",r.online,"/",r.total,")"]}),t.jsxs("span",{className:"tv-kpi",style:{color:r.critical>0?c?"#FCA5A5":d.CRITICAL.text:c?"#9BA8A0":"#5B655F"},children:["Críticos: ",r.critical]}),t.jsxs("span",{className:"tv-kpi",style:{color:r.offline24h>0?c?"#FDBA74":d.OFFLINE_24H.text:c?"#9BA8A0":"#5B655F"},children:["Offline >24h: ",r.offline24h]}),t.jsxs("span",{className:"tv-kpi",style:{color:r.totalPendingMessages>0?c?"#5EEAD4":S:c?"#9BA8A0":"#5B655F"},children:["Mensagens: ",r.totalPendingMessages]})]}),t.jsxs("div",{className:"tv-controls",children:[t.jsxs(P,{type:"button",$dark:c,$active:B,"data-noc-tv-btn":"incidents",onClick:()=>{pe(n=>!n),k(0)},children:["Só incidentes (",r.unitsWithIncident,")"]}),t.jsxs(P,{type:"button",$dark:c,"data-noc-tv-btn":"theme",onClick:()=>he(n=>!n),title:"Alternar tema Claro / Escuro do Modo TV",children:[c?t.jsx(Ie,{size:13}):t.jsx(Le,{size:13}),t.jsx("span",{children:c?"Claro":"Escuro"})]}),x>1&&t.jsxs(t.Fragment,{children:[t.jsx(P,{type:"button",$dark:c,"aria-label":"Página anterior",onClick:()=>{k(n=>(n-1+x)%x),I(j)},children:t.jsx(Ee,{size:13})}),t.jsxs(P,{type:"button",$dark:c,$active:C,"data-noc-tv-btn":"pause",onClick:()=>fe(n=>!n),title:C?"Retomar rotação automática":"Pausar rotação automática",children:[C?t.jsx(Pe,{size:12}):t.jsx(Me,{size:12}),t.jsx("span",{children:C?"Pausado":`${H+1}/${x}`})]}),t.jsx(P,{type:"button",$dark:c,"aria-label":"Próxima página",onClick:()=>{k(n=>(n+1)%x),I(j)},children:t.jsx(ze,{size:13})})]}),t.jsxs(P,{type:"button",$dark:c,"data-noc-tv-btn":"exit",onClick:D,title:"Sair do Modo TV (Esc)",children:[t.jsx(Te,{size:13}),t.jsx("span",{children:"Sair"})]})]}),t.jsx(at,{"aria-hidden":"true",children:t.jsx("i",{style:{width:`${i}%`}})})]}),Q.length===0?t.jsxs("div",{style:{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"10px",fontSize:"1.05rem",color:c?"#B2BEB7":"#5B655F"},children:[t.jsx(ne,{size:32,color:"#2D6A4F"}),t.jsx("strong",{children:"Nenhuma unidade com incidente ativo no momento."})]}):t.jsx(ot,{$cols:J,children:Q.map(n=>{const l=ce(n.health),{summary:s}=n,o=Math.max(1,s.total),u=Math.max(0,s.offline-s.offline24h),y=c&&n.health==="CRITICAL"?"#FCA5A5":c&&n.health==="OFFLINE_24H"?"#FDBA74":c&&n.health==="WARNING"?"#FCD34D":c&&n.health==="NORMAL"?"#74C69D":l.color;return t.jsxs(rt,{type:"button",$dark:c,$stripe:l.stripe,$stateColor:y,onClick:()=>{D(),T&&T(n.unit)},children:[t.jsxs("div",{children:[t.jsxs("div",{className:"tvc-bairro",children:[t.jsx(se,{size:12}),t.jsx("span",{children:n.neighborhoodLabel}),t.jsxs("span",{children:["· ",n.typeLabel]})]}),t.jsx("div",{className:"tvc-name",children:n.name})]}),t.jsx("div",{children:t.jsxs("div",{className:"tvc-big-row",children:[t.jsx("span",{className:"tvc-avail",children:n.availabilityPct===null?"—":`${n.availabilityPct}%`}),t.jsx("span",{className:"tvc-status",children:l.label})]})}),t.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"10px"},children:[t.jsx("div",{className:"tvc-bar",children:s.total>0&&t.jsxs(t.Fragment,{children:[t.jsx("div",{style:{width:`${s.normal/o*100}%`,background:"#2D6A4F"}}),t.jsx("div",{style:{width:`${s.warning/o*100}%`,background:"#D97706"}}),t.jsx("div",{style:{width:`${s.critical/o*100}%`,background:"#DC2626"}}),t.jsx("div",{style:{width:`${s.offline24h/o*100}%`,background:"#EA580C"}}),t.jsx("div",{style:{width:`${u/o*100}%`,background:"#64748B"}})]})}),t.jsxs("div",{className:"tvc-stats",children:[t.jsxs("span",{children:[s.online,"/",s.total," on"]}),s.critical>0&&t.jsxs("span",{style:{color:c?"#FCA5A5":"#991B1B"},children:[s.critical," crít"]}),s.offline24h>0&&t.jsxs("span",{style:{color:c?"#FDBA74":"#9A3412"},children:[s.offline24h," off >24h"]}),s.totalPendingMessages>0&&t.jsxs("span",{style:{color:c?"#5EEAD4":S},children:[s.totalPendingMessages," msg"]})]})]})]},n.id)})})]})}return t.jsxs(We,{"data-noc-view":"root",children:[t.jsxs(Ge,{children:[t.jsxs("div",{className:"head-copy",children:[t.jsx("h1",{children:"Saúde da rede por bairro"}),t.jsxs("p",{children:[r.unitsTotal," ",r.unitsTotal===1?"unidade":"unidades"," ·"," ",r.neighborhoodCount," ",r.neighborhoodCount===1?"bairro":"bairros"," ·"," ",r.total," ",r.total===1?"estação monitorada":"estações monitoradas",me?" · Tempo real ativo":""]})]}),t.jsxs("div",{className:"head-actions",children:[t.jsxs(W,{type:"button",onClick:()=>K&&K(),children:[t.jsx(Re,{size:13}),t.jsx("span",{children:"Atualizar"})]}),t.jsxs(W,{type:"button",$primary:!0,"data-noc-action":"enter-tv",onClick:ve,title:"Abrir painel em tela cheia para monitor ou TV da sala de TI",children:[t.jsx(Oe,{size:14}),t.jsx("span",{children:"Modo TV / NOC"})]})]})]}),t.jsxs(Ke,{"aria-label":"Resumo global da rede",children:[t.jsxs(z,{type:"button",$clickable:!0,$active:b==="ALL",$color:"#2D6A4F",onClick:()=>N("ALL"),children:[t.jsxs("span",{className:"k-label",children:[t.jsx("span",{className:"k-dot"}),"Disponibilidade da rede"]}),t.jsxs("span",{className:"k-val",children:[r.availabilityPct,"%"]}),t.jsxs("span",{className:"k-sub",children:[r.online," de ",r.total," estações online"]})]}),t.jsxs(z,{type:"button",$clickable:!0,$active:b==="CRITICAL",$color:d.CRITICAL.accent,$valColor:r.critical>0?d.CRITICAL.text:void 0,onClick:()=>N(i=>i==="CRITICAL"?"ALL":"CRITICAL"),children:[t.jsxs("span",{className:"k-label",children:[t.jsx("span",{className:"k-dot"}),"Atenção / Crítico"]}),t.jsx("span",{className:"k-val",children:r.critical+r.warning}),t.jsxs("span",{className:"k-sub",children:[r.critical," ",r.critical===1?"crítico":"críticos"," ·"," ",r.warning," atenção"]})]}),t.jsxs(z,{type:"button",$clickable:!0,$active:b==="OFFLINE_24H",$color:d.OFFLINE_24H.beacon,$valColor:r.offline24h>0?d.OFFLINE_24H.text:void 0,onClick:()=>N(i=>i==="OFFLINE_24H"?"ALL":"OFFLINE_24H"),children:[t.jsxs("span",{className:"k-label",children:[t.jsx("span",{className:"k-dot"}),"Offline >24h"]}),t.jsx("span",{className:"k-val",children:r.offline24h}),t.jsxs("span",{className:"k-sub",children:[r.offline," offline no total · ",r.unitsOff24," unid."]})]}),t.jsxs(z,{type:"button",$clickable:!0,$active:b==="MESSAGES",$color:S,$valColor:r.totalPendingMessages>0?S:void 0,onClick:()=>N(i=>i==="MESSAGES"?"ALL":"MESSAGES"),children:[t.jsxs("span",{className:"k-label",children:[t.jsx("span",{className:"k-dot"}),"Mensagens pendentes"]}),t.jsx("span",{className:"k-val",children:r.totalPendingMessages}),t.jsxs("span",{className:"k-sub",children:["em ",r.unitsWithMsgs," ",r.unitsWithMsgs===1?"unidade":"unidades"]})]}),t.jsxs(z,{type:"button",$clickable:!0,$active:b==="ALERTS",$color:"#334155",onClick:()=>N(i=>i==="ALERTS"?"ALL":"ALERTS"),children:[t.jsxs("span",{className:"k-label",children:[t.jsx("span",{className:"k-dot"}),"Unidades com incidente"]}),t.jsxs("span",{className:"k-val",children:[r.unitsWithIncident,"/",r.unitsTotal]}),t.jsxs("span",{className:"k-sub",children:[r.unitsHealthy," totalmente saudáveis"]})]})]}),t.jsxs(Ye,{role:"toolbar","aria-label":"Filtros da visão geral da rede",children:[t.jsxs(Ve,{children:[t.jsxs(Ue,{children:[t.jsx(Be,{size:13}),t.jsx("input",{type:"text","data-noc-search":"input","aria-label":"Buscar bairro, unidade ou sigla",placeholder:"Buscar bairro, unidade ou sigla...",value:O,onChange:i=>Y(i.target.value)})]}),t.jsx(qe,{children:[{id:"ALL",label:"Todas",count:r.unitsTotal},{id:"ALERTS",label:"Com alertas",count:r.unitsWithIncident,tone:"#1E2420",bg:"rgba(30, 36, 32, 0.08)"},{id:"CRITICAL",label:"Críticas",count:r.unitsCritical,tone:d.CRITICAL.text,bg:d.CRITICAL.pillBg},{id:"OFFLINE_24H",label:"Offline >24h",count:r.unitsOff24,tone:d.OFFLINE_24H.text,bg:d.OFFLINE_24H.pillBg},{id:"MESSAGES",label:"Com mensagens",count:r.unitsWithMsgs,tone:S,bg:"rgba(15, 118, 110, 0.11)"},{id:"HEALTHY",label:"Saudáveis",count:r.unitsHealthy,tone:d.NORMAL.text,bg:d.NORMAL.pillBg}].map(i=>{const n=b===i.id;return t.jsxs(Xe,{type:"button","data-noc-filter":i.id,"aria-pressed":n,$active:n,$zero:i.count===0&&i.id!=="ALL",$tone:i.tone,$activeBg:i.bg,onClick:()=>N(l=>l===i.id&&i.id!=="ALL"?"ALL":i.id),children:[t.jsx("span",{children:i.label}),t.jsx("span",{className:"f-cnt",children:i.count})]},i.id)})})]}),t.jsxs(Je,{"aria-label":"Ordenar bairros e unidades","data-noc-sort":"select",value:F,onChange:i=>ue(i.target.value),children:[t.jsx("option",{value:"PRIORITY",children:"Prioridade operacional"}),t.jsx("option",{value:"ALPHA",children:"Ordem alfabética"}),t.jsx("option",{value:"MACHINES",children:"Mais estações"})]})]}),q.length===0?t.jsxs(nt,{children:[t.jsx("span",{children:"Nenhuma unidade corresponde aos filtros aplicados."}),t.jsx(W,{type:"button",onClick:()=>{Y(""),N("ALL")},children:"Limpar filtros"})]}):q.map(i=>t.jsxs(Qe,{"data-noc-neighborhood":i.key,"aria-label":`Bairro ${i.label}`,children:[t.jsxs(Ze,{children:[t.jsxs("div",{className:"nh-left",children:[t.jsx(se,{size:14,color:"#2D6A4F"}),t.jsx("span",{className:"nh-title",children:i.label}),t.jsxs("span",{className:"nh-meta",children:[i.cards.length," ",i.cards.length===1?"unidade":"unidades"," · ",i.total," ",i.total===1?"PC":"PCs",i.availabilityPct!==null?` · ${i.availabilityPct}% online`:""]})]}),t.jsxs("div",{className:"nh-badges",children:[i.critical>0&&t.jsxs("span",{className:"nh-stat",style:{color:d.CRITICAL.text},children:[t.jsx(ie,{size:12}),i.critical," crít"]}),i.warning>0&&t.jsxs("span",{className:"nh-stat",style:{color:d.WARNING.text},children:[t.jsx(ae,{size:12}),i.warning," aten"]}),i.offline24h>0&&t.jsxs("span",{className:"nh-stat",style:{color:d.OFFLINE_24H.text},children:[t.jsx(oe,{size:12}),i.offline24h," off >24h"]}),i.pendingMessages>0&&t.jsxs("span",{className:"nh-stat",style:{color:S},children:[t.jsx(re,{size:12}),i.pendingMessages," msg"]})]})]}),t.jsx(et,{children:i.cards.map(n=>{var y;const l=ce(n.health),{summary:s}=n,o=Math.max(1,s.total),u=Math.max(0,s.offline-s.offline24h);return t.jsxs(tt,{"data-noc-unit-card":n.id,$stripe:l.stripe,$stateColor:l.color,children:[t.jsxs("div",{className:"uc-top",children:[t.jsxs("div",{className:"uc-title-wrap",children:[t.jsx("span",{className:"uc-name",title:n.name,children:n.name}),t.jsxs("span",{className:"uc-sub",children:[n.typeLabel,n.code?` · ${n.code}`:""," · ",(n.unit.sectors||[]).length," setores"]})]}),t.jsxs("span",{className:"uc-state",children:[n.health==="CRITICAL"&&t.jsx(ie,{size:11}),n.health==="WARNING"&&t.jsx(ae,{size:11}),n.health==="OFFLINE_24H"&&t.jsx(oe,{size:11}),n.health==="NORMAL"&&t.jsx(ne,{size:11}),t.jsx("span",{children:l.label})]})]}),t.jsx("div",{className:"uc-bar","aria-hidden":"true",children:s.total>0&&t.jsxs(t.Fragment,{children:[t.jsx("div",{className:"uc-seg",style:{width:`${s.normal/o*100}%`,background:"#2D6A4F"}}),t.jsx("div",{className:"uc-seg",style:{width:`${s.warning/o*100}%`,background:"#D97706"}}),t.jsx("div",{className:"uc-seg",style:{width:`${s.critical/o*100}%`,background:"#DC2626"}}),t.jsx("div",{className:"uc-seg",style:{width:`${s.offline24h/o*100}%`,background:"#EA580C"}}),t.jsx("div",{className:"uc-seg",style:{width:`${u/o*100}%`,background:"#94A3B8"}})]})}),t.jsxs("div",{className:"uc-metrics",children:[t.jsxs("div",{className:"uc-metrics-left",children:[t.jsxs("span",{children:[s.online,"/",s.total," on"]}),s.critical>0&&t.jsxs("span",{className:"uc-m-crit",children:[s.critical," crít"]}),s.warning>0&&t.jsxs("span",{className:"uc-m-warn",children:[s.warning," aten"]}),s.offline24h>0&&t.jsxs("span",{className:"uc-m-off24",children:[s.offline24h," off >24h"]}),u>0&&t.jsxs("span",{children:[u," off"]}),((y=n.netSummary)==null?void 0:y.total)>0&&t.jsxs("span",{className:n.netSummary.offline+n.netSummary.critical>0?"uc-m-crit":n.netSummary.warning>0?"uc-m-warn":"",title:"Ativos de rede monitorados nesta unidade (impressoras, switches, nobreaks)",children:[n.netSummary.total," rede",n.netSummary.issues>0?` (${n.netSummary.issues} alerta)`:""]}),$[n.id]&&($[n.id].live_watts>0||$[n.id].installed_month_brl>0)&&t.jsxs("span",{title:`Potência agora: ${Math.round($[n.id].live_watts||0)} W · Projeção frota: R$ ${Number($[n.id].installed_month_brl||0).toFixed(2)}/mês`,style:{color:"#2D6A4F",fontWeight:600},children:[Math.round($[n.id].live_watts||0),"W · R$"," ",Number($[n.id].installed_month_brl||0).toLocaleString("pt-BR",{maximumFractionDigits:0}),"/mês"]})]}),t.jsx("span",{children:n.availabilityPct===null?"—":`${n.availabilityPct}%`})]}),t.jsxs("div",{className:"uc-foot",children:[t.jsxs(de,{type:"button","data-noc-open-map":n.id,onClick:()=>T&&T(n.unit),children:[t.jsx("span",{children:"Abrir mapa 3D"}),t.jsx(_e,{size:13,className:"m-arrow"})]}),s.totalPendingMessages>0&&n.firstMessageMachine&&t.jsxs(de,{type:"button",$accent:S,"data-noc-open-chat":n.id,onClick:()=>G&&G(n.unit,n.firstMessageMachine),title:`Responder ${s.totalPendingMessages} mensagem(ns) pendente(s) em ${n.name}`,children:[t.jsx(re,{size:12}),t.jsxs("span",{children:["Chat (",s.totalPendingMessages,")"]})]})]})]},n.id)})})]},i.key))]})}export{dt as NetworkOverviewView};
