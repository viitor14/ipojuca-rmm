import{r as m,A as Me,Z as He,a6 as yt,_ as Ve,B as Nt,f as $,d as he,a as xe,a1 as Ke,a0 as vt,j as t,J as jt,o as _e,h as d}from"./index-D5b9MZny.js";import{c as kt,a as re,f as wt}from"./energyInsights-DRFJSXaG.js";const Ct=d.div`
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
`,St=d.header`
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
`,Ue=d.select`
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
`,$t=d.button`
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
`,Et=d.nav`
  display: flex;
  align-items: center;
  gap: 6px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  overflow-x: auto;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`,Ee=d.button`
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
`;d.section`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 1020px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 540px) {
    grid-template-columns: 1fr;
  }
`;d.button`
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
`;const H=d.section`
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
`,V=d.div`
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
`,ce=d.button`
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
`,At=d.div`
  display: grid;
  grid-template-columns: minmax(0, 1.18fr) minmax(0, 0.92fr);
  gap: 16px;

  @media (max-width: 1020px) {
    grid-template-columns: 1fr;
  }
`;d.div`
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
`;const Rt=d.div`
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
`;d.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-top: 2px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;d.button`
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
`;const _t=d.div`
  display: flex;
  flex-direction: column;
`,It=d.button`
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
`,Dt=d.span`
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
`;d.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`;d.button`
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
`;d.div`
  width: 100%;
  overflow-x: auto;
`;d.table`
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
`;const Ge=d.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 1180px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 580px) {
    grid-template-columns: 1fr;
  }
`,Lt=d.div`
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
`,at=d.div`
  display: flex;
  flex-direction: column;
  margin-top: 4px;
  border-top: 1px solid rgba(30, 36, 32, 0.06);
  padding-top: 8px;
`,st=d.button`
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
`,Ye=d.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`,Tt=d.div`
  display: flex;
  flex-direction: column;
  gap: 11px;
`,Pt=d.button`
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
`,qe=d.div`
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
`,K=d.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 24px 12px;
  font-size: 0.79rem;
  color: ${({theme:e})=>e.colors.textSecondary};
  text-align: center;
`;d.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 1080px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;d.div`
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
`;const Ot=d.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 12px;
  border-radius: ${({theme:e})=>e.radius.sm};
  font-size: 0.76rem;
  font-weight: 700;
  white-space: nowrap;
  border: 1px solid
    ${({$inShift:e})=>e?"rgba(180, 83, 9, 0.28)":"rgba(100, 116, 139, 0.26)"};
  background: ${({$inShift:e})=>e?"#FDF3DD":"#F1F5F9"};
  color: ${({$inShift:e})=>e?"#8A5200":"#475569"};

  .sb-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({$inShift:e})=>e?"#B45309":"#64748B"};
  }
`,Ze=d.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(238px, 1fr));
  gap: 12px;
`,Bt=d.button`
  text-align: left;
  font-family: inherit;
  background: ${({theme:e})=>e.colors.bgSurface};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: ${({theme:e})=>e.radius.lg};
  padding: 15px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  cursor: pointer;
  transition: border-color 150ms ease, box-shadow 150ms ease, transform 120ms ease;

  &:hover {
    border-color: rgba(45, 106, 79, 0.36);
    box-shadow: 0 6px 18px rgba(30, 36, 32, 0.06);
    transform: translateY(-1px);
  }

  &:focus-visible {
    outline: 2px solid ${({theme:e})=>e.colors.brandPrimary};
    outline-offset: 2px;
  }

  .cat-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .cat-id {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }

  .cat-code {
    width: 24px;
    height: 24px;
    border-radius: 6px;
    background: rgba(45, 106, 79, 0.1);
    color: #1b4332;
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.66rem;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .cat-name {
    font-size: 0.88rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .cat-cta {
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textSecondary};
    flex-shrink: 0;
  }

  .cat-top {
    display: grid;
    grid-template-columns: 76px minmax(0, 1fr);
    align-items: center;
    gap: 12px;
  }

  .cat-donut-wrap {
    position: relative;
    width: 76px;
    height: 76px;
  }

  .cat-donut-wrap svg {
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);
  }

  .cat-donut-center {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.05rem;
    font-weight: 800;
    font-variant-numeric: tabular-nums;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  .cat-legend {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .cat-leg-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 0.74rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    font-variant-numeric: tabular-nums;
  }

  .cat-leg-left {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .cat-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  .cat-leg-val {
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  .cat-bars {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding-top: 10px;
    border-top: 1px solid rgba(30, 36, 32, 0.06);
  }

  .cat-bar-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 44px 28px;
    align-items: center;
    gap: 8px;
    font-size: 0.71rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    font-variant-numeric: tabular-nums;
  }

  .cat-bar-label {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .cat-bar-track {
    height: 4px;
    border-radius: 999px;
    background: rgba(30, 36, 32, 0.08);
    overflow: hidden;
  }

  .cat-bar-fill {
    height: 100%;
    border-radius: 999px;
  }

  .cat-bar-num {
    text-align: right;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
  }
`,Wt=d.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding: 9px 14px;
  border-radius: ${({theme:e})=>e.radius.md};
  border: 1px dashed ${({theme:e})=>e.colors.borderStrong};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  font-size: 0.75rem;
  color: ${({theme:e})=>e.colors.textSecondary};

  .ecb-actions {
    display: inline-flex;
    align-items: center;
    gap: 10px;
  }
`,Ft=d.section`
  background: ${({theme:e})=>e.colors.bgSurface};
  border: 1px solid
    ${({$hasIssues:e})=>e?"rgba(200, 30, 30, 0.36)":"rgba(45, 106, 79, 0.25)"};
  border-radius: ${({theme:e})=>e.radius.lg};
  padding: 14px 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;

  .as-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    flex-wrap: wrap;
  }

  .as-title {
    font-size: 0.84rem;
    font-weight: 700;
    color: ${({$hasIssues:e})=>e?"#B91C1C":"#1B4332"};
  }

  .as-hint {
    font-size: 0.72rem;
    color: ${({theme:e})=>e.colors.textMuted};
  }

  .as-grid {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 12px;

    @media (max-width: 1180px) {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    @media (max-width: 640px) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
`,oe=d.button`
  border: none;
  background: transparent;
  padding: 4px 8px 4px 12px;
  border-left: 3px solid ${({$accent:e})=>e||"#94A3B8"};
  border-radius: 0 6px 6px 0;
  text-align: left;
  font-family: inherit;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 2px;
  transition: background 140ms ease;

  &:hover {
    background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  }

  &:focus-visible {
    outline: 2px solid ${({theme:e})=>e.colors.brandPrimary};
    outline-offset: 2px;
  }

  .am-num {
    font-size: 1.4rem;
    font-weight: 800;
    line-height: 1.05;
    font-variant-numeric: tabular-nums;
    color: ${({$accent:e})=>e||"#1E2420"};
  }

  .am-lbl {
    font-size: 0.71rem;
    line-height: 1.3;
    color: ${({theme:e})=>e.colors.textSecondary};
  }
`,zt=d.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.35fr) minmax(0, 1fr);
  gap: 14px;

  @media (max-width: 1180px) {
    grid-template-columns: 1fr;
  }
`,Mt=d.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;

  @media (max-width: 620px) {
    grid-template-columns: 1fr;
  }
`,Ae=d.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;

  .mdc-title {
    font-size: 0.72rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  .mdc-body {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .mdc-ring {
    position: relative;
    width: 64px;
    height: 64px;
    flex-shrink: 0;
  }

  .mdc-ring svg {
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);
  }

  .mdc-center {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.78rem;
    font-weight: 800;
    font-variant-numeric: tabular-nums;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  .mdc-leg {
    display: flex;
    flex-direction: column;
    gap: 2px;
    font-size: 0.69rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    font-variant-numeric: tabular-nums;
    min-width: 0;
  }

  .mdc-leg button {
    border: none;
    background: transparent;
    padding: 1px 2px;
    border-radius: 4px;
    text-align: left;
    font-family: inherit;
    font-size: 0.69rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    cursor: pointer;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;

    &:hover {
      background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
      color: ${({theme:e})=>e.colors.textPrimary};
    }
  }
`,Je=d.div`
  background: #fbf3e0;
  border: 1px solid rgba(180, 83, 9, 0.22);
  border-radius: ${({theme:e})=>e.radius.sm};
  padding: 8px 11px;
  font-size: 0.73rem;
  line-height: 1.4;
  color: #5c3d0e;

  strong {
    color: #3d2807;
  }
`,Ht=d.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;

  .eh-val {
    font-size: 1.4rem;
    font-weight: 800;
    letter-spacing: -0.025em;
    font-variant-numeric: tabular-nums;
    color: ${({theme:e})=>e.colors.textPrimary};
    line-height: 1.1;
  }

  .eh-unit {
    font-size: 0.85rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textSecondary};
  }

  .eh-sub {
    font-size: 0.71rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    font-variant-numeric: tabular-nums;
    margin-top: 2px;
  }
`,Vt=d.button`
  width: 100%;
  border: none;
  background: transparent;
  padding: 4px 4px;
  border-radius: 6px;
  display: grid;
  grid-template-columns: minmax(110px, 34%) minmax(0, 1fr) 42px;
  align-items: center;
  gap: 10px;
  text-align: left;
  font-family: inherit;
  cursor: pointer;
  transition: background 130ms ease;

  &:hover {
    background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  }

  .su-name {
    font-size: 0.77rem;
    font-weight: 500;
    color: ${({theme:e})=>e.colors.textPrimary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .su-track {
    height: 10px;
    border-radius: 999px;
    background: rgba(30, 36, 32, 0.08);
    overflow: hidden;
    display: flex;
  }

  .su-val {
    font-size: 0.78rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    color: ${({theme:e})=>e.colors.textPrimary};
    text-align: right;
  }
`,Kt=d.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 1080px) {
    grid-template-columns: 1fr;
  }
`,Re=d.button`
  width: 100%;
  border: none;
  background: transparent;
  padding: 5px 4px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  text-align: left;
  font-family: inherit;
  cursor: ${({$clickable:e})=>e?"pointer":"default"};
  transition: background 130ms ease;

  &:hover {
    background: ${({$clickable:e,theme:i})=>e?i.colors.bgSurfaceSubtle:"transparent"};
  }

  .sr-lbl {
    font-size: 0.77rem;
    color: ${({theme:e})=>e.colors.textPrimary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .sr-val {
    font-size: 0.79rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    color: ${({theme:e})=>e.colors.textPrimary};
    flex-shrink: 0;
  }
`,Ut=/^(to be filled by o\.?e\.?m\.?|system product name|default string|not specified|none|unknown|o\.?e\.?m\.?|invalid|n\/a|-+|0+|system manufacturer)$/i;function Gt(e){const p=[e==null?void 0:e.manufacturer,e==null?void 0:e.hardware_model,e==null?void 0:e.model].map(y=>$(String(y||"")).trim()).filter(y=>y&&!Ut.test(y)).join(" ");return/dell|optiplex|latitude|inspiron|vostro|precision/i.test(p)?"Dell":/lenovo|thinkpad|thinkcentre|ideapad|ideacentre/i.test(p)?"Lenovo":/\bhp\b|hewlett|prodesk|elitedesk|probook|pavilion|compaq/i.test(p)?"HP":/positivo|motion|master\s*d/i.test(p)?"Positivo":/acer|aspire|veriton|travelmate/i.test(p)?"Acer":/asus|vivobook|zenbook|expertcenter/i.test(p)?"Asus":/samsung|galaxy\s*book/i.test(p)?"Samsung":/gigabyte|asrock|msi|biostar/i.test(p)?"Placa OEM":/\blg\b/i.test(p)?"LG":"Outros"}function ge(e,i){if(!e)return"—";const p=Date.parse(e);if(!Number.isFinite(p))return"—";const y=Math.max(0,Math.floor((i-p)/1e3));if(y<60)return"agora";const N=Math.floor(y/60);if(N<60)return`há ${N} min`;const R=Math.floor(N/60);if(R<24)return`há ${R} h`;const w=Math.floor(R/24);return`há ${w} ${w===1?"dia":"dias"}`}function Qe(e,i){return!i||i<=0?"0,0%":`${(e/i*100).toFixed(1).replace(".",",")}%`}function Xe(e){const i=String((e==null?void 0:e.os_version)||"").toLowerCase();return/windows\s*11/.test(i)?"WIN11":/windows\s*10/.test(i)?"WIN10":/server/.test(i)?"SERVER":"OTHER"}function et(e){const i=String((e==null?void 0:e.disk_type)||"").toLowerCase();return i.trim()?i.includes("nvme")||i.includes("ssd")?"SSD":/\bhdd\b|\bhd\b|sata\s*hd|mecan/.test(i)?"HDD":"UNKNOWN":"UNKNOWN"}function Yt(e,i){if(e.health_status==="OFFLINE")return ge(e.last_seen_at,i);const p=Number(e.cpu_usage_pct||0),y=Number(e.ram_usage_pct||0),N=Number(e.disk_usage_pct||0);return N>=85?`Disco ${Math.round(N)}%`:y>=80?`RAM ${Math.round(y)}%`:p>=80?`CPU ${Math.round(p)}%`:e.health_reason?$(String(e.health_reason)).slice(0,28):ge(e.last_seen_at,i)}function Q({title:e,subtitle:i,totalLabel:p,items:y=[]}){const N=y.reduce((l,P)=>l+Math.max(0,Number(P.count||0)),0),R=56,w=2*Math.PI*R;let B=0;const f=y.map(l=>{const P=Math.max(0,Number(l.count||0)),X=N>0?P/N*w:0,Y=N>0&&P>0&&y.filter(q=>q.count>0).length>1?2.5:0,A=Math.max(0,X-Y),ie={...l,val:P,dashLen:A,offset:-B};return B+=X,ie}),S=y.some(l=>typeof l.onClick=="function");return t.jsxs(H,{children:[t.jsx(V,{children:t.jsxs("div",{className:"ch-titles",children:[t.jsx("h2",{children:e}),i&&t.jsx("span",{className:"ch-sub",children:i})]})}),t.jsxs(Lt,{$clickable:S,children:[t.jsxs("svg",{viewBox:"0 0 156 156",role:"img","aria-label":`${e}: ${N} ${p}`,children:[t.jsx("circle",{cx:"78",cy:"78",r:R,fill:"none",stroke:"rgba(30, 36, 32, 0.08)",strokeWidth:"16"}),N>0&&f.filter(l=>l.val>0).map(l=>t.jsx("circle",{className:"d-seg",cx:"78",cy:"78",r:R,fill:"none",stroke:l.color,strokeWidth:"16",strokeDasharray:`${l.dashLen} ${w-l.dashLen}`,strokeDashoffset:l.offset,onClick:l.onClick,children:t.jsx("title",{children:`${l.label}: ${l.val} (${Qe(l.val,N)})`})},l.key))]}),t.jsxs("div",{className:"d-center",children:[t.jsx("span",{className:"d-num",children:N.toLocaleString("pt-BR")}),t.jsx("span",{className:"d-unit",children:p})]})]}),t.jsx(at,{children:f.map(l=>t.jsxs(st,{type:"button",$clickable:!!l.onClick,onClick:l.onClick,disabled:!l.onClick,title:l.onClick?`Ver ${l.label} no Inventário`:void 0,children:[t.jsxs("span",{className:"dl-left",children:[t.jsx("span",{className:"dl-dot",style:{background:l.color}}),t.jsx("span",{children:l.label})]}),t.jsxs("span",{className:"dl-right",children:[t.jsx("span",{className:"dl-val",children:l.val.toLocaleString("pt-BR")}),t.jsx("span",{className:"dl-pct",children:Qe(l.val,N)})]})]},l.key))})]})}function fe({title:e,subtitle:i,headerRight:p=null,items:y=[],emptyText:N="Sem dados no escopo selecionado.",loading:R=!1,barColor:w="#2D6A4F"}){const B=Math.max(1,...y.map(f=>Number(f.value||0)));return t.jsxs(H,{children:[t.jsxs(V,{children:[t.jsxs("div",{className:"ch-titles",children:[t.jsx("h2",{children:e}),i&&t.jsx("span",{className:"ch-sub",children:i})]}),p]}),R?t.jsx(K,{children:"Carregando dados..."}):y.length===0?t.jsxs(K,{children:[t.jsx(_e,{size:16,color:"#2D6A4F"}),t.jsx("span",{children:N})]}):t.jsx(Tt,{children:y.map(f=>{const S=Math.max(4,Math.round(Number(f.value||0)/B*100));return t.jsxs(Pt,{type:"button",$clickable:!!f.onClick,onClick:f.onClick,disabled:!f.onClick,title:f.title||`${f.label}: ${f.valueLabel??f.value}`,children:[t.jsx("span",{className:"br-label",children:f.label}),t.jsx("div",{className:"br-track",children:t.jsx("div",{className:"br-fill",style:{width:`${S}%`,background:f.color||w}})}),t.jsx("span",{className:"br-val",children:f.valueLabel??Number(f.value||0).toLocaleString("pt-BR")})]},f.key)})})]})}function qt(e){if(!e)return"";const i=new Date(e);if(Number.isNaN(i.getTime()))return"";try{return i.toLocaleTimeString("pt-BR",{timeZone:"America/Recife",hour:"2-digit",minute:"2-digit"}).replace(":","h")}catch{return""}}function Zt(e){try{const i=new Intl.DateTimeFormat("en-US",{timeZone:"America/Recife",hour:"2-digit",hour12:!1}).format(new Date(e));return Number(i)%24}catch{return new Date(e).getHours()}}function de({segments:e=[],size:i=64,stroke:p=8,centerText:y=""}){const N=(i-p)/2,R=2*Math.PI*N,w=e.reduce((S,l)=>S+Math.max(0,Number(l.count||0)),0),B=e.filter(S=>Number(S.count||0)>0).length;let f=0;return t.jsxs("svg",{viewBox:`0 0 ${i} ${i}`,"aria-hidden":"true",children:[t.jsx("circle",{cx:i/2,cy:i/2,r:N,fill:"none",stroke:"rgba(30, 36, 32, 0.08)",strokeWidth:p}),w>0&&e.filter(S=>Number(S.count||0)>0).map(S=>{const P=Number(S.count||0)/w*R,X=B>1?1.8:0,Y=Math.max(0,P-X),A=-f;return f+=P,t.jsx("circle",{cx:i/2,cy:i/2,r:N,fill:"none",stroke:S.color,strokeWidth:p,strokeDasharray:`${Y} ${R-Y}`,strokeDashoffset:A},S.key)}),y?t.jsx("title",{children:y}):null]})}function tt({code:e,name:i,online:p=0,offline:y=0,critical:N=0,bars:R=[],onClick:w}){const B=p+y,f=[{key:"on",count:Math.max(0,p-N),color:"#2D6A4F"},{key:"crit",count:N,color:"#C81E1E"},{key:"off",count:y,color:"#CBD5E1"}],S=Math.max(1,B);return t.jsxs(Bt,{type:"button",onClick:w,children:[t.jsxs("div",{className:"cat-head",children:[t.jsxs("span",{className:"cat-id",children:[t.jsx("span",{className:"cat-code",children:e}),t.jsx("span",{className:"cat-name",children:i})]}),t.jsx("span",{className:"cat-cta",children:"abrir ›"})]}),t.jsxs("div",{className:"cat-top",children:[t.jsxs("div",{className:"cat-donut-wrap",children:[t.jsx(de,{segments:f,size:76,stroke:9,centerText:`${B} ${i}`}),t.jsx("div",{className:"cat-donut-center",children:B.toLocaleString("pt-BR")})]}),t.jsxs("div",{className:"cat-legend",children:[t.jsxs("div",{className:"cat-leg-row",children:[t.jsxs("span",{className:"cat-leg-left",children:[t.jsx("span",{className:"cat-dot",style:{background:"#2D6A4F"}}),"Online"]}),t.jsx("span",{className:"cat-leg-val",children:p.toLocaleString("pt-BR")})]}),t.jsxs("div",{className:"cat-leg-row",children:[t.jsxs("span",{className:"cat-leg-left",children:[t.jsx("span",{className:"cat-dot",style:{background:"#94A3B8"}}),"Offline"]}),t.jsx("span",{className:"cat-leg-val",children:y.toLocaleString("pt-BR")})]}),t.jsxs("div",{className:"cat-leg-row",children:[t.jsxs("span",{className:"cat-leg-left",children:[t.jsx("span",{className:"cat-dot",style:{background:"#C81E1E"}}),"Críticos"]}),t.jsx("span",{className:"cat-leg-val",children:N.toLocaleString("pt-BR")})]})]})]}),R.length>0&&t.jsx("div",{className:"cat-bars",children:R.map(l=>{const P=l.value>0?Math.max(6,Math.round(l.value/S*100)):0;return t.jsxs("div",{className:"cat-bar-row",children:[t.jsx("span",{className:"cat-bar-label",children:l.label}),t.jsx("div",{className:"cat-bar-track",children:t.jsx("div",{className:"cat-bar-fill",style:{width:`${P}%`,background:l.color}})}),t.jsx("span",{className:"cat-bar-num",children:l.value.toLocaleString("pt-BR")})]},l.label)})})]})}function ea({token:e,units:i=[],allMachines:p=[],networkDevices:y=[],alerts:N=[],networkAlerts:R=[],nowTimestamp:w=Date.now(),socketConnected:B=!1,onOpenInventoryWithFilter:f,onOpenMachineInMap:S,onOpenMonitoring:l,onOpenEnergy:P,latestAgentVersion:X="2.22.0-native-exe",onRefreshFleet:Y}){const[A,ie]=m.useState("OVERVIEW"),[q,rt]=m.useState("ALL"),[C,Ie]=m.useState("ALL"),[be,Jt]=m.useState("ALL"),[U,me]=m.useState("TOTAL"),[De,Le]=m.useState([]),[Te,Pe]=m.useState(!1),[ye,Oe]=m.useState(null),[ot,Be]=m.useState(!1),[We,it]=m.useState(!1);m.useEffect(()=>{if(A!=="OVERVIEW"||!e)return;let a=!1;return Be(!0),Me.getEnergyOverview(e,{days:30,unitId:C!=="ALL"?Number(C):null,assetScope:"ALL"}).then(s=>{a||Oe(s||null)}).catch(()=>{a||Oe(null)}).finally(()=>{a||Be(!1)}),()=>{a=!0}},[A,e,C]);const x=m.useMemo(()=>kt(ye,ye,{neighborhoodFilter:q,unitFilter:C}),[ye,q,C]),Ne=m.useMemo(()=>{const a=new Map;for(const s of i){const o=He(s);a.has(o)||a.set(o,yt(o))}return[...a.entries()].sort((s,o)=>s[0]===Ve?1:o[0]===Ve?-1:s[1].localeCompare(o[1],"pt-BR",{sensitivity:"base"})).map(([s,o])=>({key:s,label:o}))},[i]),ue=m.useMemo(()=>{const a=q==="ALL"?i:i.filter(s=>He(s)===q);return Nt(a,s=>s.name)},[i,q]),ve=m.useMemo(()=>C!=="ALL"?i.filter(a=>String(a.id)===String(C)):ue,[i,ue,C]),ee=m.useMemo(()=>new Set(ve.map(a=>Number(a.id))),[ve]),D=m.useMemo(()=>{const a=new Map;for(const s of i)a.set(Number(s.id),$(s.name));return a},[i]),h=m.useMemo(()=>p.filter(a=>!Number(a.is_revoked)&&ee.has(Number(a.unit_id))),[p,ee]),_=m.useMemo(()=>y.filter(a=>ee.has(Number(a.unit_id))),[y,ee]),ne=m.useMemo(()=>{const a=[];for(const s of N){if(s.status==="RESOLVED")continue;const o=p.find(n=>Number(n.id)===Number(s.machine_id)),r=Number(s.unit_id||(o==null?void 0:o.unit_id)||0);r&&!ee.has(r)||a.push({id:`al-${s.id||s.incident_key}`,machine_id:s.machine_id?Number(s.machine_id):null,severity:s.severity==="CRITICAL"?"CRITICAL":"WARNING",message:$(s.message||s.metric_name||"Alerta aberto"),location:$(s.unit_name||D.get(r)||"Rede"),created_at:s.triggered_at||s.created_at||null})}for(const s of R){if(s.status==="RESOLVED")continue;const o=Number(s.unit_id||0);o&&!ee.has(o)||a.push({id:`na-${s.id}`,machine_id:null,severity:s.severity==="CRITICAL"||s.severity==="OFFLINE"?"CRITICAL":"WARNING",message:$(s.message||s.device_name||"Alerta de rede"),location:$(s.unit_name||D.get(o)||"LAN"),created_at:s.opened_at||null})}for(const s of h)!he(s,w).isOffline24h||N.some(n=>Number(n.machine_id)===Number(s.id)&&n.metric_name==="INACTIVITY_24H"&&n.status!=="RESOLVED")||a.push({id:`inact-${s.id}`,machine_id:Number(s.id),severity:"WARNING",message:`${$(s.hostname)} sem comunicação há mais de 24h`,location:$(s.unit_name||D.get(Number(s.unit_id))||""),created_at:s.last_seen_at||null});return a.sort((s,o)=>s.severity!==o.severity?s.severity==="CRITICAL"?-1:1:(Date.parse(o.created_at||"")||0)-(Date.parse(s.created_at||"")||0))},[N,R,h,p,ee,D,w]);m.useEffect(()=>{if(A!=="INVENTORY"&&A!=="OVERVIEW"||!e)return;let a=!1;return Pe(!0),Me.getFleetSoftware(e,{unitId:C!=="ALL"?C:null}).then(s=>{a||Le(Array.isArray(s==null?void 0:s.catalog)?s.catalog:[])}).catch(()=>{a||Le([])}).finally(()=>{a||Pe(!1)}),()=>{a=!0}},[A,e,C]);const g=m.useMemo(()=>{var M;let a=0,s=0,o=0,r=0,n=0,u=0,b=0,k=0;for(const I of h){const se=xe(I),E=I.health_status==="OFFLINE";se==="LAPTOP"?(b+=1,E&&(k+=1)):(n+=1,E&&(u+=1)),I.health_status==="CRITICAL"?o+=1:I.health_status==="WARNING"?s+=1:E?r+=1:a+=1}let F=0,T=0,G=0,Z=0,v=0,W=0,J=0;for(const I of _){const se=!I.maintenance_mode&&I.health_status==="OFFLINE";if(I.device_type==="PRINTER"){v+=1,se&&(W+=1);const E=(M=I.metrics)==null?void 0:M.min_toner_pct;E!=null&&Number(E)<=15&&(J+=1)}I.maintenance_mode||(I.health_status==="CRITICAL"?G+=1:I.health_status==="WARNING"?T+=1:se?Z+=1:F+=1)}const O=h.length+_.length,z=a+s+o+F+T+G,te=O>0?Math.round(z/O*100):0,ae=ne.filter(I=>I.severity==="CRITICAL").length;return{total:O,online:z,onlinePct:te,pcNormal:a,pcWarning:s,pcCritical:o,pcOffline:r,netNormal:F,netWarning:T,netCritical:G,netOffline:Z,desktops:n,desktopsOff:u,laptops:b,laptopsOff:k,printers:v,printersOff:W,lowToner:J,criticalAlerts:ae}},[h,_,ne]);m.useMemo(()=>{var s,o;const a=[];for(const r of h){if(r.health_status==="NORMAL")continue;const u=xe(r)==="LAPTOP",b=he(r,w),k=r.health_status==="CRITICAL"?0:b.isOffline24h?1:r.health_status==="WARNING"?2:3;a.push({key:`m-${r.id}`,kind:u?"LAPTOP":"DESKTOP",typeLabel:u?"Notebook":"Desktop",name:$(r.hostname),sub:[r.os_version?$(String(r.os_version)).replace(/^Microsoft\s+/i,""):null,r.logged_user&&r.health_status!=="OFFLINE"?`usuário ${r.logged_user}`:r.ip_address].filter(Boolean).join(" · "),location:[$(r.unit_name||D.get(Number(r.unit_id))||"—"),r.sector_name?$(r.sector_name):null].filter(Boolean).join(" · "),status:r.health_status,detail:Yt(r,w),priority:k,onClick:()=>S==null?void 0:S(r)})}for(const r of _){if(r.maintenance_mode)continue;const n=r.device_type==="PRINTER"&&((s=r.metrics)==null?void 0:s.min_toner_pct)!==null&&((o=r.metrics)==null?void 0:o.min_toner_pct)!==void 0&&Number(r.metrics.min_toner_pct)<=15;if(r.health_status==="NORMAL"&&!n)continue;const u=r.health_status==="NORMAL"&&n?"WARNING":r.health_status;a.push({key:`nd-${r.id}`,kind:r.device_type==="PRINTER"?"PRINTER":"NET",typeLabel:r.device_type==="PRINTER"?"Impressora":r.device_type==="UPS"?"Nobreak":r.device_type==="ACCESS_POINT"?"Access Point":"Switch / Rede",name:$(r.name||r.ip_address),sub:`${r.ip_address||""}${r.model?` · ${$(r.model)}`:""}`,location:$(D.get(Number(r.unit_id))||r.unit_name||"—"),status:u,detail:n?`Toner ${Number(r.metrics.min_toner_pct)}%`:r.health_status==="OFFLINE"?ge(r.last_seen_at,w):"Verificar ativo",priority:u==="CRITICAL"?0:u==="WARNING"?2:3,onClick:()=>f==null?void 0:f({unitId:r.unit_id,tab:r.device_type==="PRINTER"?"PRINTERS":"NETWORK_DEVICES"})})}return a.filter(r=>be==="ALL"||r.kind===be).sort((r,n)=>r.priority-n.priority||r.name.localeCompare(n.name,"pt-BR"))},[h,_,be,w,D,S,f]);const c=(a={})=>f==null?void 0:f({unitId:C!=="ALL"?C:void 0,...a}),nt=m.useMemo(()=>{const a=new Map;let s=0;for(const n of h){const u=Ke(n);u>0?a.set(u,(a.get(u)||0)+1):s+=1}const o=["#D97706","#52B788","#2D6A4F","#1B4332","#0F766E"],r=[...a.entries()].sort((n,u)=>n[0]-u[0]).map(([n,u],b)=>({key:`ram-${n}`,label:`${n} GB`,count:u,color:n<=4?"#D97706":o[Math.min(b+(n<=4?0:1),o.length-1)],onClick:()=>c({ram:String(n)})}));return s>0&&r.push({key:"ram-unknown",label:"Não informada",count:s,color:"#94A3B8",onClick:()=>c({ram:"UNKNOWN"})}),r},[h,C]),lt=m.useMemo(()=>{const a={WIN11:0,WIN10:0,SERVER:0,OTHER:0};for(const s of h)a[Xe(s)]+=1;return[{key:"WIN11",label:"Windows 11",count:a.WIN11,color:"#2D6A4F",onClick:()=>c({os:"WIN11"})},{key:"WIN10",label:"Windows 10",count:a.WIN10,color:"#52B788",onClick:()=>c({os:"WIN10"})},{key:"SERVER",label:"Windows Server",count:a.SERVER,color:"#0F766E",onClick:()=>c({os:"SERVER"})},{key:"OTHER",label:"Outros / Linux",count:a.OTHER,color:"#94A3B8",onClick:()=>c({os:"OTHER"})}].filter(s=>s.count>0||s.key==="WIN11"||s.key==="WIN10")},[h,C]),ct=m.useMemo(()=>{const a={SSD:0,HDD:0,UNKNOWN:0};for(const o of h)a[et(o)]+=1;const s=[{key:"SSD",label:"SSD / NVMe",count:a.SSD,color:"#2D6A4F",onClick:()=>c({diskType:"SSD"})},{key:"HDD",label:"HD (Mecânico)",count:a.HDD,color:"#D97706",onClick:()=>c({diskType:"HDD"})}];return a.UNKNOWN>0&&s.push({key:"UNKNOWN",label:"Não informado",count:a.UNKNOWN,color:"#94A3B8"}),s},[h,C]),dt=m.useMemo(()=>{const a=new Map;for(const b of h){const k=Gt(b);a.set(k,(a.get(k)||0)+1)}const s=[...a.entries()].sort((b,k)=>k[1]-b[1]),o=s.slice(0,4),r=s.slice(4).reduce((b,[,k])=>b+k,0),n=["#1B4332","#2D6A4F","#52B788","#0F766E","#94A3B8"],u=o.map(([b,k],F)=>({key:`br-${b}`,label:b,count:k,color:b==="Outros"?"#94A3B8":n[F%n.length],onClick:b!=="Outros"?()=>c({search:b}):void 0}));return r>0&&u.push({key:"br-rest",label:"Outros",count:r,color:"#94A3B8"}),u},[h,C]),je=m.useMemo(()=>[...De].filter(a=>Number(a.machine_count||0)>0).sort((a,s)=>Number(s.machine_count||0)-Number(a.machine_count||0)).slice(0,8).map(a=>({key:a.key||a.software_name,label:$(a.software_name),value:Number(a.machine_count||0),color:"#2D6A4F",onClick:()=>c({tab:"SOFTWARE"})})),[De,C]),ke=m.useMemo(()=>{const a=new Map;for(const s of h){if(Number(s.disk_usage_pct||0)<85)continue;const o=Number(s.unit_id||0),r=$(s.unit_name||D.get(o)||"Unidade");a.has(o)||a.set(o,{uid:o,name:r,count:0}),a.get(o).count+=1}return[...a.values()].sort((s,o)=>o.count-s.count).slice(0,8).map(s=>({key:`df-${s.uid}`,label:s.name,value:s.count,color:"#D97706",onClick:()=>c({unitId:s.uid,status:"ALL"})}))},[h,D]),mt=m.useMemo(()=>[{key:"NORMAL",label:"Online",count:g.netNormal,color:"#2D6A4F",onClick:()=>c({tab:"NETWORK_DEVICES"})},{key:"WARNING",label:"Atenção",count:g.netWarning,color:"#D97706",onClick:()=>c({tab:"NETWORK_DEVICES"})},{key:"CRITICAL",label:"Crítico",count:g.netCritical,color:"#C81E1E",onClick:()=>c({tab:"NETWORK_DEVICES"})},{key:"OFFLINE",label:"Offline",count:g.netOffline,color:"#94A3B8",onClick:()=>c({tab:"NETWORK_DEVICES"})}],[g,C]),ut=m.useMemo(()=>{const a={PRINTER:0,SWITCH:0,AP:0,UPS:0};for(const s of _)s.device_type==="PRINTER"?a.PRINTER+=1:s.device_type==="SWITCH"||s.device_type==="ROUTER"?a.SWITCH+=1:s.device_type==="ACCESS_POINT"?a.AP+=1:s.device_type==="UPS"&&(a.UPS+=1);return[{key:"PRINTER",label:"Impressoras",count:a.PRINTER,color:"#1B4332",onClick:()=>c({tab:"PRINTERS"})},{key:"SWITCH",label:"Switches / Roteadores",count:a.SWITCH,color:"#2D6A4F",onClick:()=>c({tab:"NETWORK_DEVICES"})},{key:"AP",label:"Access Points",count:a.AP,color:"#52B788",onClick:()=>c({tab:"NETWORK_DEVICES"})},{key:"UPS",label:"Nobreaks",count:a.UPS,color:"#0F766E",onClick:()=>c({tab:"NETWORK_DEVICES"})}]},[_,C]),pt=m.useMemo(()=>{var n;let a=0,s=0,o=0,r=0;for(const u of _){if(u.device_type!=="PRINTER")continue;const b=(n=u.metrics)==null?void 0:n.min_toner_pct;if(b==null||!Number.isFinite(Number(b)))r+=1;else{const k=Number(b);k>50?a+=1:k>=15?s+=1:o+=1}}return[{key:"HIGH",label:"Acima de 50%",count:a,color:"#2D6A4F",onClick:()=>c({tab:"PRINTERS"})},{key:"MID",label:"De 15% a 50%",count:s,color:"#D97706",onClick:()=>c({tab:"PRINTERS"})},{key:"LOW",label:"Abaixo de 15%",count:o,color:"#C81E1E",onClick:()=>c({tab:"PRINTERS"})},{key:"UNK",label:"OK / Sem % numérico",count:r,color:"#94A3B8",onClick:()=>c({tab:"PRINTERS"})}]},[_,C]),ht=m.useMemo(()=>[{key:"NORMAL",label:"Saudáveis",count:g.pcNormal,color:"#2D6A4F",onClick:()=>c({status:"NORMAL"})},{key:"WARNING",label:"Atenção",count:g.pcWarning,color:"#D97706",onClick:()=>c({status:"WARNING"})},{key:"CRITICAL",label:"Críticos",count:g.pcCritical,color:"#C81E1E",onClick:()=>c({status:"CRITICAL"})},{key:"OFFLINE",label:"Offline",count:g.pcOffline,color:"#94A3B8",onClick:()=>c({status:"OFFLINE"})}],[g,C]),we=m.useMemo(()=>{var s;const a=new Map;for(const o of _){if(o.device_type!=="PRINTER")continue;const r=Number(U==="TODAY"?o.pages_today||0:((s=o.metrics)==null?void 0:s.page_count)||0);if(r<=0)continue;const n=Number(o.unit_id||0),u=$(D.get(n)||o.unit_name||"Unidade");a.has(n)||a.set(n,{uid:n,name:u,value:0}),a.get(n).value+=r}return[...a.values()].sort((o,r)=>r.value-o.value).slice(0,8).map(o=>({key:`pg-${o.uid}`,label:o.name,value:o.value,color:"#2D6A4F",onClick:()=>c({unitId:o.uid,tab:"PRINTERS"})}))},[_,U,D]),xt=m.useMemo(()=>{var s,o;const a=new Map;for(const r of _){if(r.maintenance_mode)continue;const n=r.device_type==="PRINTER"&&((s=r.metrics)==null?void 0:s.min_toner_pct)!==null&&((o=r.metrics)==null?void 0:o.min_toner_pct)!==void 0&&Number(r.metrics.min_toner_pct)<=15;if(r.health_status==="NORMAL"&&!n)continue;const u=Number(r.unit_id||0),b=$(D.get(u)||r.unit_name||"Unidade");a.has(u)||a.set(u,{uid:u,name:b,value:0,crit:!1});const k=a.get(u);k.value+=1,(r.health_status==="CRITICAL"||r.health_status==="OFFLINE")&&(k.crit=!0)}return[...a.values()].sort((r,n)=>n.value-r.value).slice(0,8).map(r=>({key:`ni-${r.uid}`,label:r.name,value:r.value,color:r.crit?"#C81E1E":"#D97706",onClick:()=>c({unitId:r.uid,tab:"NETWORK_DEVICES"})}))},[_,D]),ft=`${g.total} equipamento(s) monitorado(s) em ${ve.length} unidade(s) e ${Ne.length} bairro(s)${B?" · tempo real ativo":""}`,pe=Zt(w),Fe=Number((x==null?void 0:x.workStartHour)??8),ze=Number((x==null?void 0:x.workEndHour)??16),Ce=pe>=Fe&&pe<ze,le=m.useMemo(()=>{var Z;const a=(v,W,J)=>{const O=h.filter(E=>J==="LAPTOP"?xe(E)==="LAPTOP":xe(E)!=="LAPTOP"),z=O.filter(E=>E.health_status==="OFFLINE").length,te=O.length-z,ae=O.filter(E=>E.health_status==="CRITICAL").length,M=O.filter(E=>E.health_status!=="OFFLINE"&&Number(E.ram_usage_pct||0)>=80).length,I=O.filter(E=>Number(E.disk_usage_pct||0)>=85).length,se=O.filter(E=>he(E,w).isOffline24h).length;return{key:J,code:v,name:W,total:O.length,online:te,offline:z,critical:ae,bars:[{label:"Críticos",value:ae,color:"#C81E1E"},{label:"RAM em uso ≥80%",value:M,color:"#B45309"},{label:"Disco ≥85%",value:I,color:"#B45309"},{label:"Inativos >24h",value:se,color:"#64748B"}],onClick:()=>c({chassis:J})}},s=_.filter(v=>v.device_type==="PRINTER"),o=s.filter(v=>!v.maintenance_mode&&v.health_status==="OFFLINE").length,r=s.length-o,n=s.filter(v=>!v.maintenance_mode&&v.health_status==="CRITICAL").length;let u=0,b=0,k=0;for(const v of s){const W=(Z=v.metrics)==null?void 0:Z.min_toner_pct;W==null||!Number.isFinite(Number(W))?k+=1:Number(W)<15?b+=1:Number(W)<=50?u+=1:k+=1}const F={key:"PRINTER",code:"IM",name:"Impressoras",total:s.length,online:r,offline:o,critical:n,bars:[{label:"Offline",value:o,color:"#C81E1E"},{label:"Toner 15% a 50%",value:u,color:"#B45309"},{label:"Toner abaixo de 15%",value:b,color:"#C81E1E"},{label:"OK ou sem %",value:k,color:"#475569"}],onClick:()=>c({tab:"PRINTERS"})},T=(v,W,J,O)=>{const z=_.filter(O),te=z.filter(M=>!M.maintenance_mode&&M.health_status==="OFFLINE").length,ae=z.filter(M=>!M.maintenance_mode&&M.health_status==="CRITICAL").length;return{key:v,code:W,name:J,total:z.length,online:z.length-te,offline:te,critical:ae,bars:[{label:"Offline",value:te,color:"#64748B"},{label:"Críticos",value:ae,color:"#C81E1E"}],onClick:()=>c({tab:"NETWORK_DEVICES"})}},G=[a("NB","Notebooks","LAPTOP"),a("DT","Desktops","DESKTOP"),F,T("AP","AP","Access points",v=>v.device_type==="ACCESS_POINT"),T("SW","SW","Switches",v=>v.device_type==="SWITCH"),T("RT","RT","Roteadores",v=>v.device_type==="ROUTER"),T("NO","NO","Nobreaks",v=>v.device_type==="UPS")];return{active:G.filter(v=>v.total>0),empty:G.filter(v=>v.total===0)}},[h,_,w,C]),L=m.useMemo(()=>{const a=h.filter(r=>Number(r.disk_usage_pct||0)>=85).length,s=h.filter(r=>he(r,w).isOffline24h).length,o=h.filter(r=>r.agent_version&&vt(r.agent_version,X)).length;return{criticalPcs:g.pcCritical,warningPcs:g.pcWarning,diskHigh:a,printersOff:g.printersOff,printersTotal:g.printers,inact24:s,outdated:o,hasIssues:g.pcCritical>0||g.pcWarning>0||a>0||g.printersOff>0||s>0||o>0}},[h,g,w,X]),j=m.useMemo(()=>{let a=0,s=0,o=0,r=0,n=0,u=0,b=0;for(const F of h){const T=Ke(F);T>0&&T<=4?a+=1:T>4&&T<=8?s+=1:T>8&&(o+=1);const G=Xe(F);G==="WIN10"?r+=1:G==="WIN11"&&(n+=1);const Z=et(F);Z==="SSD"?u+=1:Z==="HDD"&&(b+=1)}const k=Math.max(1,h.length);return{total:h.length,ramLow:a,ram8:s,ram16:o,win10:r,win11:n,ssd:u,hdd:b,win10Pct:Math.round(r/k*100),ramLowPct:Math.round(a/k*100)}},[h]),Se=m.useMemo(()=>{const a=new Map;for(const s of h){const o=Number(s.unit_id||0);a.has(o)||a.set(o,{uid:o,name:$(s.unit_name||D.get(o)||"Unidade"),online:0,critical:0,offline:0,total:0});const r=a.get(o);r.total+=1,s.health_status==="OFFLINE"?r.offline+=1:s.health_status==="CRITICAL"?r.critical+=1:r.online+=1}return[...a.values()].sort((s,o)=>o.total-s.total).slice(0,6)},[h,D]),gt=Math.max(1,...Se.map(a=>a.total)),bt=g.pcNormal+g.pcWarning+g.pcCritical,$e=h.length>0?Math.round(bt/h.length*100):0;return t.jsxs(Ct,{"data-analytics-view":"root",children:[t.jsxs(St,{children:[t.jsxs("div",{className:"h-copy",children:[t.jsx("h1",{children:A==="OVERVIEW"?"Inventário do parque":A==="INVENTORY"?"Inventário em gráficos":"Rede e impressoras em gráficos"}),t.jsx("p",{children:ft})]}),t.jsxs("div",{className:"h-controls",children:[t.jsxs(Ue,{"aria-label":"Filtrar gráficos por bairro",value:q,onChange:a=>{rt(a.target.value),Ie("ALL")},children:[t.jsxs("option",{value:"ALL",children:["Todos os bairros (",Ne.length,")"]}),Ne.map(a=>t.jsx("option",{value:a.key,children:a.label},a.key))]}),t.jsxs(Ue,{"aria-label":"Filtrar gráficos por unidade",value:C,onChange:a=>Ie(a.target.value),children:[t.jsxs("option",{value:"ALL",children:["Todas as unidades (",ue.length,")"]}),ue.map(a=>t.jsx("option",{value:String(a.id),children:$(a.name)},a.id))]}),t.jsxs(Ot,{$inShift:Ce,title:`Expediente padrão configurado: ${String(Fe).padStart(2,"0")}h às ${String(ze).padStart(2,"0")}h`,children:[t.jsx("span",{className:"sb-dot"}),Ce?"Agora: em expediente":"Agora: fora do expediente"]}),t.jsxs($t,{type:"button",onClick:()=>Y==null?void 0:Y(),children:[t.jsx(jt,{size:13}),t.jsx("span",{children:"Atualizar"})]})]})]}),t.jsxs(Et,{role:"tablist","aria-label":"Visões analíticas",children:[t.jsx(Ee,{type:"button",role:"tab","aria-selected":A==="OVERVIEW",$active:A==="OVERVIEW",onClick:()=>ie("OVERVIEW"),children:"Visão geral"}),t.jsx(Ee,{type:"button",role:"tab","aria-selected":A==="INVENTORY",$active:A==="INVENTORY",onClick:()=>ie("INVENTORY"),children:"Inventário e hardware"}),t.jsx(Ee,{type:"button",role:"tab","aria-selected":A==="NETWORK",$active:A==="NETWORK",onClick:()=>ie("NETWORK"),children:"Rede e impressoras"})]}),A==="OVERVIEW"&&t.jsxs(t.Fragment,{children:[t.jsx(Ze,{"aria-label":"Inventário do parque por categoria",children:le.active.map(a=>t.jsx(tt,{code:a.code,name:a.name,online:a.online,offline:a.offline,critical:a.critical,bars:a.bars,onClick:a.onClick},a.key))}),le.empty.length>0&&t.jsxs(Wt,{children:[t.jsxs("span",{children:["Outras categorias sem equipamentos cadastrados neste escopo:"," ",t.jsx("strong",{children:le.empty.map(a=>a.name).join(", ")})]}),t.jsxs("div",{className:"ecb-actions",children:[t.jsx(ce,{type:"button",onClick:()=>it(a=>!a),children:t.jsx("span",{children:We?"Ocultar":"Mostrar cards"})}),t.jsx(ce,{type:"button",onClick:()=>c({tab:"NETWORK_DEVICES"}),children:t.jsx("span",{children:"Cadastrar ›"})})]})]}),We&&le.empty.length>0&&t.jsx(Ze,{"aria-label":"Categorias sem equipamentos cadastrados",children:le.empty.map(a=>t.jsx(tt,{code:a.code,name:a.name,online:0,offline:0,critical:0,bars:[],onClick:a.onClick},a.key))}),t.jsxs(Ft,{$hasIssues:L.hasIssues,"aria-label":"Precisa da sua atenção agora",children:[t.jsxs("div",{className:"as-head",children:[t.jsx("span",{className:"as-title",children:L.hasIssues?"Precisa da sua atenção agora":"Tudo saudável — nenhuma pendência crítica no momento"}),t.jsx("span",{className:"as-hint",children:"clique para abrir a lista já filtrada"})]}),t.jsxs("div",{className:"as-grid",children:[t.jsxs(oe,{type:"button",$accent:L.criticalPcs>0?"#C81E1E":"#94A3B8",onClick:()=>c({status:"CRITICAL"}),children:[t.jsx("span",{className:"am-num",children:L.criticalPcs}),t.jsx("span",{className:"am-lbl",children:"estações críticas (RAM, CPU ou disco)"})]}),t.jsxs(oe,{type:"button",$accent:L.warningPcs>0?"#B45309":"#94A3B8",onClick:()=>c({status:"WARNING"}),children:[t.jsx("span",{className:"am-num",children:L.warningPcs}),t.jsx("span",{className:"am-lbl",children:"estações em atenção"})]}),t.jsxs(oe,{type:"button",$accent:L.diskHigh>0?"#B45309":"#94A3B8",onClick:()=>c({status:"CRITICAL"}),children:[t.jsx("span",{className:"am-num",children:L.diskHigh}),t.jsx("span",{className:"am-lbl",children:"com disco quase cheio (85% ou mais)"})]}),t.jsxs(oe,{type:"button",$accent:L.printersOff>0?"#C81E1E":"#94A3B8",onClick:()=>c({tab:"PRINTERS"}),children:[t.jsx("span",{className:"am-num",children:L.printersOff}),t.jsxs("span",{className:"am-lbl",children:["impressoras offline (de ",L.printersTotal,")"]})]}),t.jsxs(oe,{type:"button",$accent:L.inact24>0?"#475569":"#94A3B8",onClick:()=>c({status:"OFFLINE_24H"}),children:[t.jsx("span",{className:"am-num",children:L.inact24}),t.jsx("span",{className:"am-lbl",children:"com inatividade acima de 24 h"})]}),t.jsxs(oe,{type:"button",$accent:L.outdated>0?"#475569":"#94A3B8",onClick:()=>c({version:"OUTDATED"}),children:[t.jsx("span",{className:"am-num",children:L.outdated}),t.jsx("span",{className:"am-lbl",children:"agentes desatualizados"})]})]})]}),t.jsxs(zt,{children:[t.jsxs(H,{children:[t.jsx(V,{children:t.jsxs("div",{className:"ch-titles",children:[t.jsx("h2",{children:"Saúde dos computadores"}),t.jsxs("span",{className:"ch-sub",children:[h.length," estações"]})]})}),t.jsxs("div",{style:{display:"grid",gridTemplateColumns:"112px minmax(0, 1fr)",alignItems:"center",gap:14},children:[t.jsxs("div",{style:{position:"relative",width:112,height:112},children:[t.jsx(de,{size:112,stroke:14,centerText:`${$e}% online`,segments:[{key:"ok",count:g.pcNormal,color:"#2D6A4F"},{key:"w",count:g.pcWarning,color:"#B45309"},{key:"c",count:g.pcCritical,color:"#C81E1E"},{key:"o",count:g.pcOffline,color:"#CBD5E1"}]}),t.jsxs("div",{style:{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.15rem",fontWeight:800,fontVariantNumeric:"tabular-nums"},children:[$e,"%"]})]}),t.jsx(at,{children:[{key:"NORMAL",label:"Saudáveis",count:g.pcNormal,color:"#2D6A4F"},{key:"WARNING",label:"Atenção",count:g.pcWarning,color:"#B45309"},{key:"CRITICAL",label:"Críticos",count:g.pcCritical,color:"#C81E1E"},{key:"OFFLINE",label:"Offline",count:g.pcOffline,color:"#CBD5E1"}].map(a=>t.jsxs(st,{type:"button",$clickable:!0,onClick:()=>c({status:a.key}),children:[t.jsxs("span",{className:"dl-left",children:[t.jsx("span",{className:"dl-dot",style:{background:a.color}}),t.jsx("span",{children:a.label})]}),t.jsx("span",{className:"dl-right",children:t.jsx("span",{className:"dl-val",children:a.count})})]},a.key))})]}),t.jsx("span",{style:{fontSize:"0.73rem",color:"#5B655F",lineHeight:1.4},children:Ce?`Agora são cerca de ${pe}h (expediente ativo) e ${100-$e}% das estações estão offline.`:`Agora são cerca de ${pe}h (fora do expediente). Estações desligadas fora do horário geram economia automática.`})]}),t.jsxs(H,{children:[t.jsx(V,{children:t.jsxs("div",{className:"ch-titles",children:[t.jsx("h2",{children:"Hardware do parque"}),t.jsx("span",{className:"ch-sub",children:"Base real para decisão de renovação e upgrades"})]})}),t.jsxs(Mt,{children:[t.jsxs(Ae,{children:[t.jsx("span",{className:"mdc-title",children:"Memória RAM"}),t.jsxs("div",{className:"mdc-body",children:[t.jsxs("div",{className:"mdc-ring",children:[t.jsx(de,{size:64,stroke:8,segments:[{key:"r4",count:j.ramLow,color:"#9A6700"},{key:"r8",count:j.ram8,color:"#2D6A4F"},{key:"r16",count:j.ram16,color:"#1B4332"}]}),t.jsx("div",{className:"mdc-center",children:j.total})]}),t.jsxs("div",{className:"mdc-leg",children:[t.jsxs("button",{type:"button",onClick:()=>c({ram:"4"}),children:["≤4 GB · ",j.ramLow]}),t.jsxs("button",{type:"button",onClick:()=>c({ram:"8"}),children:["8 GB · ",j.ram8]}),t.jsxs("button",{type:"button",onClick:()=>c({ram:"16"}),children:["16+ GB · ",j.ram16]})]})]})]}),t.jsxs(Ae,{children:[t.jsx("span",{className:"mdc-title",children:"Sistema"}),t.jsxs("div",{className:"mdc-body",children:[t.jsxs("div",{className:"mdc-ring",children:[t.jsx(de,{size:64,stroke:8,segments:[{key:"w10",count:j.win10,color:"#9A6700"},{key:"w11",count:j.win11,color:"#2D6A4F"}]}),t.jsx("div",{className:"mdc-center",children:j.total})]}),t.jsxs("div",{className:"mdc-leg",children:[t.jsxs("button",{type:"button",onClick:()=>c({os:"WIN10"}),children:["Win 10 · ",j.win10]}),t.jsxs("button",{type:"button",onClick:()=>c({os:"WIN11"}),children:["Win 11 · ",j.win11]})]})]})]}),t.jsxs(Ae,{children:[t.jsx("span",{className:"mdc-title",children:"Armazenamento"}),t.jsxs("div",{className:"mdc-body",children:[t.jsxs("div",{className:"mdc-ring",children:[t.jsx(de,{size:64,stroke:8,segments:[{key:"ssd",count:j.ssd,color:"#2D6A4F"},{key:"hdd",count:j.hdd,color:"#9A6700"}]}),t.jsx("div",{className:"mdc-center",children:j.total})]}),t.jsxs("div",{className:"mdc-leg",children:[t.jsxs("button",{type:"button",onClick:()=>c({diskType:"SSD"}),children:["SSD · ",j.ssd]}),t.jsxs("button",{type:"button",onClick:()=>c({diskType:"HDD"}),children:["HD · ",j.hdd]})]})]})]})]}),j.win10>0&&t.jsxs(Je,{children:[t.jsxs("strong",{children:[j.win10," máquina(s) (",j.win10Pct,"%) usam Windows 10"]}),", cujo suporte padrão da Microsoft terminou em 14/10/2025 (salvo licença ESU)."]}),(j.ramLow>0||j.hdd>0)&&t.jsxs(Je,{children:[t.jsxs("strong",{children:[j.ramLow," máquina(s) (",j.ramLowPct,"%) têm ≤4 GB de RAM"]}),j.hdd>0?` e ${j.hdd} usam HD mecânico`:"",": candidatas prioritárias a upgrade."]})]}),t.jsxs(H,{"data-dashboard-energy-card":"true",children:[t.jsxs(V,{children:[t.jsxs("div",{className:"ch-titles",children:[t.jsx("h2",{children:"Energia"}),t.jsx("span",{className:"ch-sub",children:"Consumo em reais em tempo real"})]}),t.jsx(ce,{type:"button",onClick:()=>P?P():l==null?void 0:l(),children:t.jsx("span",{children:"abrir ›"})})]}),ot&&!x?t.jsx(K,{children:"Calculando custos de energia..."}):x?t.jsxs(t.Fragment,{children:[t.jsxs(Ht,{children:[t.jsxs("div",{children:[t.jsxs("div",{className:"eh-val",children:[re(x.liveCostPerHourBrl),t.jsx("span",{className:"eh-unit",children:"/h"})]}),t.jsxs("div",{className:"eh-sub",children:["agora, ",x.onlineAssets," ligado(s) · ",wt(x.liveWatts)]})]}),t.jsxs("div",{children:[t.jsx("div",{className:"eh-val",children:re(x.thisWeek7d.totalBrl)}),t.jsxs("div",{className:"eh-sub",children:["7 dias",x.weekDeltaPct!==null&&t.jsx("strong",{style:{marginLeft:5,color:x.weekDeltaPct<=0?"#2D6A4F":"#B45309"},children:x.weekDeltaPct>0?`+${x.weekDeltaPct}%`:`${x.weekDeltaPct}%`})]})]})]}),x.yesterday.hasData?t.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:5},children:[t.jsxs("div",{style:{fontSize:"0.73rem",color:"#5B655F",fontVariantNumeric:"tabular-nums"},children:["Gasto de ontem: ",t.jsx("strong",{style:{color:"#1E2420"},children:re(x.yesterday.totalBrl)})]}),t.jsxs("div",{style:{height:8,borderRadius:999,background:"rgba(30,36,32,0.08)",overflow:"hidden",display:"flex"},children:[t.jsx("div",{style:{width:`${x.yesterday.totalKwh>0?x.yesterday.workKwh/x.yesterday.totalKwh*100:100}%`,background:"#2D6A4F"}}),t.jsx("div",{style:{width:`${x.yesterday.totalKwh>0?x.yesterday.afterHoursKwh/x.yesterday.totalKwh*100:0}%`,background:"#9A6700"}})]}),t.jsxs("div",{style:{fontSize:"0.72rem",color:"#5B655F",fontVariantNumeric:"tabular-nums",lineHeight:1.35},children:[t.jsxs("strong",{style:{color:"#8A5200"},children:[x.yesterday.totalKwh>0?Math.round(x.yesterday.afterHoursKwh/x.yesterday.totalKwh*100):0,"% (",re(x.yesterday.afterHoursBrl),")"]})," ","fora do expediente. Dentro: ",re(x.yesterday.workBrl),"."]})]}):t.jsx("div",{style:{fontSize:"0.72rem",color:"#64748B"},children:"Aguardando fechamento do ciclo diário de ontem."}),t.jsxs("div",{style:{paddingTop:8,borderTop:"1px solid rgba(30,36,32,0.06)",fontSize:"0.72rem",color:"#5B655F",fontVariantNumeric:"tabular-nums"},children:["Economia das desligadas: ",t.jsxs("strong",{style:{color:"#2D6A4F"},children:["~",re(x.offlineSavedPerHourBrl),"/h"]})," (",x.offlineAssets," off)"]})]}):t.jsx(K,{children:"Dados de energia indisponíveis no momento."})]})]}),t.jsxs(At,{children:[t.jsxs(H,{children:[t.jsxs(V,{children:[t.jsxs("div",{className:"ch-titles",children:[t.jsx("h2",{children:"Unidades"}),t.jsx("span",{className:"ch-sub",children:"Computadores por unidade. Clique para abrir."})]}),t.jsx(ce,{type:"button",onClick:()=>c({status:"ALL"}),children:t.jsx("span",{children:"ver todas ›"})})]}),Se.length===0?t.jsx(K,{children:"Nenhuma unidade com estações cadastradas neste escopo."}):t.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8},children:[Se.map(a=>{const s=Math.max(8,Math.round(a.total/gt*100)),o=a.total>0?a.online/a.total*100:0,r=a.total>0?a.critical/a.total*100:0,n=Math.max(0,100-o-r);return t.jsxs(Vt,{type:"button",onClick:()=>c({unitId:a.uid,status:"ALL"}),title:`${a.name}: ${a.online} online, ${a.critical} crítico(s), ${a.offline} offline`,children:[t.jsx("span",{className:"su-name",children:a.name}),t.jsx("div",{className:"su-track",children:t.jsxs("div",{style:{width:`${s}%`,display:"flex",height:"100%"},children:[o>0&&t.jsx("div",{style:{width:`${o}%`,background:"#2D6A4F"}}),r>0&&t.jsx("div",{style:{width:`${r}%`,background:"#C81E1E"}}),n>0&&t.jsx("div",{style:{width:`${n}%`,background:"#CBD5E1"}})]})}),t.jsx("span",{className:"su-val",children:a.total})]},a.uid)}),t.jsxs(Rt,{style:{marginTop:4},children:[t.jsxs("span",{className:"hl-item",children:[t.jsx("span",{className:"hl-dot",style:{background:"#2D6A4F"}}),"Online"]}),t.jsxs("span",{className:"hl-item",children:[t.jsx("span",{className:"hl-dot",style:{background:"#C81E1E"}}),"Crítico"]}),t.jsxs("span",{className:"hl-item",children:[t.jsx("span",{className:"hl-dot",style:{background:"#CBD5E1"}}),"Offline"]})]})]})]}),t.jsxs(H,{children:[t.jsxs(V,{children:[t.jsxs("div",{className:"ch-titles",children:[t.jsx("h2",{children:"Alertas abertos"}),t.jsx("span",{className:"ch-sub",children:"Ocorrências priorizadas por gravidade"})]}),t.jsx(ce,{type:"button",onClick:()=>l==null?void 0:l(),children:t.jsxs("span",{children:[ne.length," no total, ",g.criticalAlerts," críticos ›"]})})]}),ne.length===0?t.jsxs(K,{children:[t.jsx(_e,{size:18,color:"#2D6A4F"}),t.jsx("span",{children:"Nenhum alerta aberto no escopo atual."})]}):t.jsx(_t,{children:ne.slice(0,5).map(a=>{const s=a.severity==="CRITICAL",o=qt(a.created_at);return t.jsxs(It,{type:"button",onClick:()=>{if(a.machine_id){const r=p.find(n=>Number(n.id)===Number(a.machine_id));if(r){S==null||S(r);return}}l==null||l()},children:[t.jsx(Dt,{$bg:s?"rgba(200, 30, 30, 0.10)":"rgba(180, 83, 9, 0.12)",$color:s?"#C81E1E":"#B45309",children:s?"Crítico":"Atenção"}),t.jsxs("div",{style:{minWidth:0},children:[t.jsx("div",{className:"al-msg",children:a.message}),t.jsxs("div",{className:"al-meta",children:[a.location,o?` · ${o}`:a.created_at?` · ${ge(a.created_at,w)}`:""]})]})]},a.id)})})]})]}),t.jsxs(Kt,{children:[t.jsxs(H,{children:[t.jsxs(V,{children:[t.jsxs("div",{className:"ch-titles",children:[t.jsx("h2",{children:"Impressão"}),t.jsx("span",{className:"ch-sub",children:"Páginas impressas (contador real)"})]}),t.jsxs(qe,{role:"group","aria-label":"Período de impressão",children:[t.jsx("button",{type:"button","data-active":U==="TODAY",onClick:()=>me("TODAY"),children:"Hoje"}),t.jsx("button",{type:"button","data-active":U==="TOTAL",onClick:()=>me("TOTAL"),children:"Total"})]})]}),we.length===0?t.jsx(K,{children:U==="TODAY"?"Nenhuma página registrada hoje.":"Nenhum contador reportado ainda."}):t.jsx("div",{style:{display:"flex",flexDirection:"column",gap:4},children:we.slice(0,5).map(a=>t.jsxs(Re,{type:"button",$clickable:!0,onClick:a.onClick,children:[t.jsx("span",{className:"sr-lbl",children:a.label}),t.jsx("span",{className:"sr-val",children:Number(a.value||0).toLocaleString("pt-BR")})]},a.key))})]}),t.jsxs(H,{children:[t.jsx(V,{children:t.jsxs("div",{className:"ch-titles",children:[t.jsx("h2",{children:"Programas mais instalados"}),t.jsxs("span",{className:"ch-sub",children:["Entre ",h.length," computadores"]})]})}),Te?t.jsx(K,{children:"Carregando programas..."}):je.length===0?t.jsx(K,{children:"Nenhum software inventariado neste escopo."}):t.jsx("div",{style:{display:"flex",flexDirection:"column",gap:4},children:je.slice(0,5).map(a=>t.jsxs(Re,{type:"button",$clickable:!0,onClick:a.onClick,children:[t.jsx("span",{className:"sr-lbl",children:a.label}),t.jsx("span",{className:"sr-val",children:Number(a.value||0).toLocaleString("pt-BR")})]},a.key))})]}),t.jsxs(H,{children:[t.jsx(V,{children:t.jsxs("div",{className:"ch-titles",children:[t.jsx("h2",{children:"Disco quase cheio"}),t.jsx("span",{className:"ch-sub",children:"Computadores com 85% ou mais de uso"})]})}),ke.length===0?t.jsxs(K,{children:[t.jsx(_e,{size:16,color:"#2D6A4F"}),t.jsx("span",{children:"Nenhuma estação com disco acima de 85%."})]}):t.jsx("div",{style:{display:"flex",flexDirection:"column",gap:4},children:ke.slice(0,5).map(a=>t.jsxs(Re,{type:"button",$clickable:!0,onClick:a.onClick,children:[t.jsx("span",{className:"sr-lbl",children:a.label}),t.jsx("span",{className:"sr-val",children:Number(a.value||0).toLocaleString("pt-BR")})]},a.key))})]})]})]}),A==="INVENTORY"&&t.jsxs(t.Fragment,{children:[t.jsxs(Ge,{"aria-label":"Distribuição de hardware do parque",children:[t.jsx(Q,{title:"Memória RAM instalada",subtitle:"Por computador (capacidade nominal)",totalLabel:"computadores",items:nt}),t.jsx(Q,{title:"Sistema operacional",subtitle:"Versão do Windows reportada",totalLabel:"computadores",items:lt}),t.jsx(Q,{title:"Tipo de armazenamento",subtitle:"Disco principal do sistema",totalLabel:"computadores",items:ct}),t.jsx(Q,{title:"Fabricantes",subtitle:"Marca identificada no inventário",totalLabel:"computadores",items:dt})]}),t.jsxs(Ye,{children:[t.jsx(fe,{title:"Programas mais instalados",subtitle:`Top 8 no escopo (${h.length} computadores)`,items:je,loading:Te,emptyText:"Nenhum software inventariado neste escopo ainda.",barColor:"#2D6A4F"}),t.jsx(fe,{title:"Disco quase cheio, por local",subtitle:"Computadores com ≥85% do disco ocupado",items:ke,emptyText:"Nenhuma estação com disco acima de 85%.",barColor:"#D97706"})]})]}),A==="NETWORK"&&t.jsxs(t.Fragment,{children:[t.jsxs(Ge,{"aria-label":"Indicadores de rede e impressoras",children:[t.jsx(Q,{title:"Status dos ativos de rede",subtitle:"SNMP, IPP e sondagem LAN",totalLabel:"ativos",items:mt}),t.jsx(Q,{title:"Tipos de ativos",subtitle:"Infraestrutura monitorada",totalLabel:"ativos",items:ut}),t.jsx(Q,{title:"Toner das impressoras",subtitle:"Menor nível reportado",totalLabel:"impressoras",items:pt}),t.jsx(Q,{title:"Saúde das estações",subtitle:"Computadores no escopo",totalLabel:"computadores",items:ht})]}),t.jsxs(Ye,{children:[t.jsx(fe,{title:U==="TODAY"?"Páginas impressas hoje":"Páginas impressas (total)",subtitle:"Contadores reais por unidade",headerRight:t.jsxs(qe,{role:"group","aria-label":"Período de impressão",children:[t.jsx("button",{type:"button","data-active":U==="TODAY",onClick:()=>me("TODAY"),children:"Hoje"}),t.jsx("button",{type:"button","data-active":U==="TOTAL",onClick:()=>me("TOTAL"),children:"Total"})]}),items:we,emptyText:U==="TODAY"?"Nenhuma página impressa registrada hoje.":"Nenhum contador SNMP/IPP reportado ainda.",barColor:"#2D6A4F"}),t.jsx(fe,{title:"Incidentes de rede e toner",subtitle:"Ativos com alerta, offline ou toner ≤15%",items:xt,emptyText:"Nenhum incidente de rede ou toner no escopo.",barColor:"#C81E1E"})]})]})]})}export{ea as AnalyticsDashboardView,ea as default};
