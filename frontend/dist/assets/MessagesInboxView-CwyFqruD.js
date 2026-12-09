import{r as n,A as L,f as u,T as Me,U as xe,a4 as ge,V as ct,d as Oe,j as t,aq as dt,ar as mt,E as ut,J as Be,B as He,P as be,o as pt,as as g,al as ht,e as Ve,an as xt,Q as We,at as gt,au as bt,l as ft,M as P,av as yt,m as _t,aw as jt,a0 as wt,ax as vt,a5 as Nt,a7 as $t,G as St,ay as kt,h as l}from"./index-Dxrf-grW.js";const Ct=[{id:"checking",label:"Verificando agora",text:"Olá! Já estamos verificando sua estação agora. Assim que concluir, aviso por aqui."},{id:"spooler",label:"Spooler reiniciado",text:"Reiniciamos o serviço de impressão da sua estação. Pode testar imprimir novamente?"},{id:"cache",label:"Temporários limpos",text:"Executamos a limpeza de arquivos temporários da estação. O desempenho melhorou?"},{id:"closing",label:"Encerramento",text:"Atendimento concluído por aqui. Caso volte a ocorrer, pode chamar novamente neste canal."}],It=[{code:"SYNC_TELEMETRY_NOW",label:"Coletar telemetria",Icon:Nt},{code:"RESTART_SPOOLER",label:"Reiniciar spooler",Icon:$t},{code:"COLLECT_NETWORK_DIAG",label:"Diagnóstico de rede",Icon:St},{code:"CLEAR_TEMP_CACHE",label:"Limpar temporários",Icon:kt}];function fe(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}function Ge(){try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return;const a=new e,d=a.currentTime;[587.33,880].forEach((b,p)=>{const x=a.createOscillator(),_=a.createGain();x.type="sine",x.frequency.setValueAtTime(b,d+p*.11),_.gain.setValueAtTime(1e-4,d+p*.11),_.gain.exponentialRampToValueAtTime(.055,d+p*.11+.02),_.gain.exponentialRampToValueAtTime(1e-4,d+p*.11+.22),x.connect(_),_.connect(a.destination),x.start(d+p*.11),x.stop(d+p*.11+.24)}),setTimeout(()=>{a.close().catch(()=>{})},500)}catch{}}function At(e,a){if(!e)return"";const d=Date.parse(e);if(!Number.isFinite(d))return"";const f=Math.max(0,Math.floor((a-d)/1e3));if(f<60)return"agora";if(f<3600)return`${Math.floor(f/60)}m`;const b=new Date(d),p=new Date(a);return b.getDate()===p.getDate()&&b.getMonth()===p.getMonth()&&b.getFullYear()===p.getFullYear()?b.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):b.toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit"})}function Et(e){if(!e)return"";const a=new Date(e);if(Number.isNaN(a.getTime()))return"";const d=new Date,f=new Date;f.setDate(d.getDate()-1);const b=(p,x)=>p.getDate()===x.getDate()&&p.getMonth()===x.getMonth()&&p.getFullYear()===x.getFullYear();return b(a,d)?"Hoje":b(a,f)?"Ontem":a.toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit",year:"numeric"})}function zt(e){const a=String(e||"").match(/(\d+\.\d+(?:\.\d+)?)/);return a?`v${a[1]}`:e?`v${e}`:"—"}const Tt=l.div`
  position: relative;
  height: 100%;
  width: 100%;
  display: flex;
  background: ${({theme:e})=>e.colors.bgCanvas};
  color: ${({theme:e})=>e.colors.textPrimary};
  overflow: hidden;
  min-height: 0;
  min-width: 0;
`,Lt=l.aside`
  width: 344px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  background: ${({theme:e})=>e.colors.bgSurface};
  border-right: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  min-height: 0;

  @media (max-width: 1360px) {
    width: 300px;
  }

  @media (max-width: 899px) {
    width: 100%;
    border-right: none;
    display: ${({$mobileHidden:e})=>e?"none":"flex"};
  }
`,Pt=l.div`
  padding: 14px 16px 12px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex-shrink: 0;

  @media (max-height: 700px) {
    padding: 10px 12px;
    gap: 7px;
  }
`,Ft=l.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;

  .q-title-wrap {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }

  h1 {
    margin: 0;
    font-size: 0.96rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: ${({theme:e})=>e.colors.textPrimary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .q-actions {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
  }
`,j=l.button`
  height: 28px;
  min-width: 28px;
  padding: ${({$iconOnly:e})=>e?"0":"0 9px"};
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid
    ${({$primary:e,$active:a,theme:d})=>e?d.colors.brandPrimary:a?"rgba(15, 118, 110, 0.35)":d.colors.borderSubtle};
  background: ${({$primary:e,$active:a,theme:d})=>e?d.colors.brandPrimary:a?"#F0FDFA":d.colors.bgSurface};
  color: ${({$primary:e,$active:a,theme:d})=>e?"#FFFFFF":a?P:d.colors.textSecondary};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background 140ms ease, color 140ms ease, border-color 140ms ease;

  &:hover:not(:disabled) {
    background: ${({$primary:e,theme:a})=>e?a.colors.brandPrimaryHover:a.colors.bgSurfaceHover};
    color: ${({$primary:e,theme:a})=>e?"#FFFFFF":a.colors.textPrimary};
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`,Rt=l.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 4px;
  padding: 3px;
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: ${({theme:e})=>e.radius.sm};
`,ye=l.button`
  height: 26px;
  border: none;
  border-radius: 4px;
  background: ${({$active:e,theme:a})=>e?a.colors.bgSurface:"transparent"};
  color: ${({$active:e,theme:a})=>e?a.colors.textPrimary:a.colors.textSecondary};
  box-shadow: ${({$active:e,theme:a})=>e?a.shadows.sm:"none"};
  font-size: 0.72rem;
  font-weight: ${({$active:e})=>e?700:500};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  cursor: pointer;
  white-space: nowrap;

  .cnt {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.65rem;
    font-weight: 700;
    padding: 0 5px;
    border-radius: 999px;
    background: ${({$highlight:e})=>e?"rgba(15, 118, 110, 0.13)":"rgba(30, 36, 32, 0.06)"};
    color: ${({$highlight:e,theme:a})=>e?P:a.colors.textSecondary};
  }
`,Qe=l.div`
  position: relative;
  display: flex;
  align-items: center;

  svg {
    position: absolute;
    left: 10px;
    color: ${({theme:e})=>e.colors.textMuted};
    pointer-events: none;
  }

  input {
    width: 100%;
    height: 32px;
    padding: 0 28px 0 30px;
    border-radius: ${({theme:e})=>e.radius.sm};
    border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
    background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
    color: ${({theme:e})=>e.colors.textPrimary};
    font-size: 0.78rem;
    outline: none;

    &:focus {
      background: ${({theme:e})=>e.colors.bgSurface};
      border-color: ${({theme:e})=>e.colors.brandPrimary};
    }

    &::placeholder {
      color: ${({theme:e})=>e.colors.textMuted};
    }
  }

  .clear-btn {
    position: absolute;
    right: 6px;
    width: 20px;
    height: 20px;
    border: none;
    background: transparent;
    color: ${({theme:e})=>e.colors.textMuted};
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 4px;
    cursor: pointer;

    &:hover {
      background: ${({theme:e})=>e.colors.bgSurfaceHover};
      color: ${({theme:e})=>e.colors.textPrimary};
    }
  }
`,Dt=l.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;

  select {
    width: 100%;
    min-width: 0;
    height: 28px;
    padding: 0 8px;
    border-radius: ${({theme:e})=>e.radius.sm};
    border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
    background: ${({theme:e})=>e.colors.bgSurface};
    color: ${({theme:e})=>e.colors.textPrimary};
    font-size: 0.72rem;
    font-weight: 500;
    outline: none;

    &:focus {
      border-color: ${({theme:e})=>e.colors.brandPrimary};
    }
  }
`,Mt=l.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.7rem;
  color: ${({theme:e})=>e.colors.textMuted};

  button {
    border: none;
    background: transparent;
    color: ${({theme:e})=>e.colors.textSecondary};
    font-size: 0.7rem;
    font-weight: 600;
    cursor: pointer;
    padding: 2px 4px;
    border-radius: 4px;

    &:hover {
      background: ${({theme:e})=>e.colors.bgSurfaceHover};
      color: ${({theme:e})=>e.colors.textPrimary};
    }
  }
`,Ot=l.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;

  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background: rgba(30, 36, 32, 0.14);
    border-radius: 999px;
  }
`,Bt=l.button`
  width: 100%;
  text-align: left;
  border: none;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-left: 3px solid
    ${({$pending:e,$selected:a,theme:d})=>e?P:a?d.colors.brandPrimary:"transparent"};
  background: ${({$selected:e,theme:a})=>e?a.colors.brandPrimarySubtle:a.colors.bgSurface};
  padding: 11px 14px 11px 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  cursor: pointer;
  transition: background 130ms ease;

  &:hover {
    background: ${({$selected:e,theme:a})=>e?a.colors.brandPrimarySubtle:a.colors.bgSurfaceHover};
  }

  .c-row-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .c-host-wrap {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }

  .c-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    flex-shrink: 0;
    background: ${({$statusColor:e})=>e||"#2D6A4F"};
  }

  .c-host {
    font-size: 0.82rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .c-time-wrap {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
  }

  .c-time {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.67rem;
    color: ${({theme:e})=>e.colors.textMuted};
  }

  .c-badge {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.66rem;
    font-weight: 700;
    padding: 1px 6px;
    border-radius: 999px;
    background: ${P};
    color: #ffffff;
  }

  .c-meta {
    font-size: 0.72rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;

    strong {
      color: ${({theme:e})=>e.colors.textPrimary};
      font-weight: 600;
    }
  }

  .c-preview {
    font-size: 0.75rem;
    color: ${({$pending:e,theme:a})=>e?a.colors.textPrimary:a.colors.textSecondary};
    font-weight: ${({$pending:e})=>e?500:400};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,B=l.div`
  padding: 36px 20px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: ${({theme:e})=>e.colors.textSecondary};

  strong {
    color: ${({theme:e})=>e.colors.textPrimary};
    font-size: 0.86rem;
  }

  p {
    margin: 0;
    font-size: 0.76rem;
    line-height: 1.45;
    max-width: 240px;
  }
`,Ht=l.section`
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: ${({theme:e})=>e.colors.bgCanvas};

  @media (max-width: 899px) {
    width: 100%;
    display: ${({$mobileHidden:e})=>e?"none":"flex"};
  }
`,Vt=l.button`
  display: none;
  align-items: center;
  gap: 4px;
  height: 34px;
  padding: 0 9px 0 6px;
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  color: ${({theme:e})=>e.colors.textPrimary};
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  flex-shrink: 0;

  @media (max-width: 899px) {
    display: inline-flex;
  }
`,Wt=l.header`
  min-height: 60px;
  padding: 10px 20px;
  background: ${({theme:e})=>e.colors.bgSurface};
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-shrink: 0;

  @media (max-width: 639px) {
    padding: 8px 12px;
    gap: 8px;
    min-height: 54px;
  }

  .th-left {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
    flex: 1;
  }

  .th-id {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  .th-title-row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    flex-wrap: wrap;
  }

  .th-host {
    margin: 0;
    font-size: 0.98rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
    letter-spacing: -0.015em;
  }

  .th-sender-pill {
    display: inline-flex;
    align-items: center;
    padding: 1px 8px;
    border-radius: 999px;
    background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
    border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  .th-sub {
    font-size: 0.74rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }

  .th-mono {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.71rem;
    color: ${({theme:e})=>e.colors.textMuted};
  }

  .th-actions {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
  }

  @media (max-width: 639px) {
    .th-host {
      font-size: 0.88rem;
    }
    .th-mono,
    .th-hide-sm {
      display: none;
    }
  }
`,Gt=l.div`
  padding: 8px 20px;
  background: #fffbeb;
  border-bottom: 1px solid rgba(180, 83, 9, 0.22);
  color: #92400e;
  font-size: 0.75rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
`,Qt=l.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 18px 22px;
  display: flex;
  flex-direction: column;
  gap: 10px;

  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background: rgba(30, 36, 32, 0.14);
    border-radius: 999px;
  }
`,qt=l.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 6px 0 4px;

  span {
    padding: 2px 10px;
    border-radius: 999px;
    background: rgba(30, 36, 32, 0.06);
    color: ${({theme:e})=>e.colors.textSecondary};
    font-size: 0.68rem;
    font-weight: 600;
  }
`,Kt=l.div`
  display: flex;
  justify-content: ${({$fromTi:e})=>e?"flex-end":"flex-start"};
`,Yt=l.div`
  max-width: min(74%, 560px);
  padding: 9px 13px;
  border-radius: ${({$fromTi:e})=>e?"12px 12px 3px 12px":"12px 12px 12px 3px"};
  background: ${({$fromTi:e,theme:a})=>e?a.colors.brandPrimary:a.colors.bgSurface};
  color: ${({$fromTi:e,theme:a})=>e?"#FFFFFF":a.colors.textPrimary};
  border: 1px solid
    ${({$fromTi:e,theme:a})=>e?"transparent":a.colors.borderSubtle};
  box-shadow: ${({theme:e})=>e.shadows.sm};
  display: flex;
  flex-direction: column;
  gap: 4px;
  word-break: break-word;

  .b-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    font-size: 0.69rem;
    opacity: ${({$fromTi:e})=>e?.88:1};
  }

  .b-sender {
    font-weight: 700;
    color: ${({$fromTi:e,theme:a})=>e?"#FFFFFF":a.colors.textPrimary};
  }

  .b-time {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.66rem;
    color: ${({$fromTi:e,theme:a})=>e?"rgba(255,255,255,0.82)":a.colors.textMuted};
  }

  .b-text {
    font-size: 0.83rem;
    line-height: 1.45;
    white-space: pre-wrap;
  }

  .b-delivery {
    margin-top: 2px;
    display: inline-flex;
    align-items: center;
    justify-content: flex-end;
    gap: 4px;
    font-size: 0.65rem;
    color: rgba(255, 255, 255, 0.84);
  }
`,Jt=l.div`
  background: ${({theme:e})=>e.colors.bgSurface};
  border-top: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  padding: 10px 18px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex-shrink: 0;

  @media (max-height: 700px) {
    padding: 8px 14px 10px;
    gap: 6px;
  }

  @media (max-width: 639px) {
    padding: 8px 12px 10px;
  }
`,Xt=l.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: nowrap;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  padding-bottom: 1px;

  &::-webkit-scrollbar {
    display: none;
  }

  .qr-label {
    font-size: 0.68rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textMuted};
    margin-right: 2px;
    white-space: nowrap;
    flex-shrink: 0;
  }
`,Zt=l.button`
  height: 24px;
  padding: 0 9px;
  border-radius: 999px;
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  color: ${({theme:e})=>e.colors.textSecondary};
  font-size: 0.71rem;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: background 130ms ease, color 130ms ease, border-color 130ms ease;

  &:hover {
    background: ${({theme:e})=>e.colors.brandPrimarySubtle};
    border-color: rgba(45, 106, 79, 0.35);
    color: ${({theme:e})=>e.colors.brandPrimary};
  }
`,Ut=l.form`
  display: flex;
  align-items: flex-end;
  gap: 10px;

  .textarea-box {
    flex: 1;
    position: relative;
    display: flex;
    flex-direction: column;
  }

  textarea {
    width: 100%;
    min-height: 44px;
    max-height: 112px;
    resize: none;
    padding: 10px 54px 10px 12px;
    border-radius: ${({theme:e})=>e.radius.md};
    border: 1px solid ${({theme:e})=>e.colors.borderStrong};
    background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
    color: ${({theme:e})=>e.colors.textPrimary};
    font-family: ${({theme:e})=>e.fonts.sans};
    font-size: 0.83rem;
    line-height: 1.4;
    outline: none;

    &:focus {
      background: ${({theme:e})=>e.colors.bgSurface};
      border-color: ${({theme:e})=>e.colors.brandPrimary};
    }
  }

  .char-count {
    position: absolute;
    right: 10px;
    bottom: 8px;
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.65rem;
    color: ${({theme:e})=>e.colors.textMuted};
    pointer-events: none;
  }

  .send-btn {
    height: 44px;
    padding: 0 16px;
    border-radius: ${({theme:e})=>e.radius.md};
    border: none;
    background: ${({theme:e})=>e.colors.brandPrimary};
    color: #ffffff;
    font-size: 0.8rem;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    cursor: pointer;
    flex-shrink: 0;
    transition: background 140ms ease;

    &:hover:not(:disabled) {
      background: ${({theme:e})=>e.colors.brandPrimaryHover};
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }
`,eo=l.div`
  padding: 10px 12px;
  border-radius: ${({theme:e})=>e.radius.sm};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  font-size: 0.76rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,to=l.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 32px;
  text-align: center;
  gap: 10px;
  color: ${({theme:e})=>e.colors.textSecondary};

  .et-icon {
    width: 46px;
    height: 46px;
    border-radius: 12px;
    background: ${({theme:e})=>e.colors.bgSurface};
    border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
    color: ${P};
    display: flex;
    align-items: center;
    justify-content: center;
  }

  h2 {
    margin: 0;
    font-size: 1rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  p {
    margin: 0;
    font-size: 0.8rem;
    max-width: 340px;
    line-height: 1.5;
  }
`,oo=l.div`
  display: none;

  @media (max-width: 1339px) {
    display: block;
    position: absolute;
    inset: 0;
    z-index: 24;
    background: rgba(15, 23, 42, 0.22);
  }
`,so=l.aside`
  width: 292px;
  flex-shrink: 0;
  background: ${({theme:e})=>e.colors.bgSurface};
  border-left: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow-y: auto;
  padding: 14px 16px 20px;
  gap: 14px;

  .ctx-overlay-head {
    display: none;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 10px;
    border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
    font-size: 0.8rem;
    font-weight: 700;
  }

  @media (max-width: 1339px) {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    width: min(312px, 90vw);
    z-index: 25;
    box-shadow: -8px 0 28px rgba(15, 23, 42, 0.16);

    .ctx-overlay-head {
      display: flex;
    }
  }

  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background: rgba(30, 36, 32, 0.14);
    border-radius: 999px;
  }
`,U=l.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-bottom: 12px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};

  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }

  .cb-title {
    font-size: 0.69rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: ${({theme:e})=>e.colors.textMuted};
  }
`,ro=l.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 700;
  color: ${({$color:e})=>e};
  background: ${({$bg:e})=>e};
  width: fit-content;

  .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
  }
`,ao=l.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 7px;

  .m-tile {
    padding: 8px 10px;
    border-radius: ${({theme:e})=>e.radius.sm};
    background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
    border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .m-lbl {
    font-size: 0.66rem;
    color: ${({theme:e})=>e.colors.textMuted};
    font-weight: 600;
  }

  .m-val {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.86rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
  }
`,ee=l.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 0.75rem;

  .lbl {
    color: ${({theme:e})=>e.colors.textSecondary};
  }

  .val {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.73rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textPrimary};
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }
`,no=l.button`
  width: 100%;
  height: 34px;
  padding: 0 10px;
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurface};
  color: ${({theme:e})=>e.colors.textPrimary};
  font-size: 0.76rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  cursor: pointer;
  transition: background 130ms ease, border-color 130ms ease;

  .qa-left {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: ${({theme:e})=>e.colors.brandPrimary};
    span {
      color: ${({theme:e})=>e.colors.textPrimary};
    }
  }

  .qa-state {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.66rem;
    color: ${({theme:e})=>e.colors.textMuted};
  }

  &:hover:not(:disabled) {
    background: ${({theme:e})=>e.colors.bgSurfaceHover};
    border-color: ${({theme:e})=>e.colors.borderStrong};
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`,io=l.div`
  padding: 9px 10px;
  border-radius: ${({theme:e})=>e.radius.sm};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  font-size: 0.72rem;
  line-height: 1.4;
  color: ${({theme:e})=>e.colors.textPrimary};

  .af-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-weight: 700;
    margin-bottom: 3px;
  }

  .af-body {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.68rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    white-space: pre-wrap;
    max-height: 110px;
    overflow-y: auto;
  }
`,lo=l.div`
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(18, 24, 21, 0.42);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,co=l.div`
  width: 100%;
  max-width: 520px;
  max-height: 78vh;
  background: ${({theme:e})=>e.colors.bgSurface};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: ${({theme:e})=>e.radius.lg};
  box-shadow: ${({theme:e})=>e.shadows.lg};
  display: flex;
  flex-direction: column;
  overflow: hidden;

  .m-head {
    padding: 14px 18px;
    border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;

    h3 {
      margin: 0;
      font-size: 0.94rem;
      font-weight: 700;
    }
  }

  .m-search {
    padding: 12px 18px 8px;
  }

  .m-list {
    flex: 1;
    overflow-y: auto;
    padding: 4px 10px 12px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
`,mo=l.button`
  width: 100%;
  text-align: left;
  border: 1px solid transparent;
  background: transparent;
  border-radius: ${({theme:e})=>e.radius.sm};
  padding: 9px 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  cursor: pointer;

  &:hover {
    background: ${({theme:e})=>e.colors.bgSurfaceHover};
    border-color: ${({theme:e})=>e.colors.borderSubtle};
  }

  .pr-left {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  .pr-host {
    font-size: 0.82rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  .pr-meta {
    font-size: 0.72rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .pr-right {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.71rem;
    color: ${({theme:e})=>e.colors.textMuted};
    flex-shrink: 0;
  }
`;function po({token:e,currentUser:a,units:d=[],allMachines:f=[],alerts:b=[],nowTimestamp:p=Date.now(),targetMachineRequest:x=null,latestMessageEvent:_=null,latestAckEvent:H=null,latestDeliveredEvent:V=null,latestTaskEvent:W=null,onOpenMachineInMap:_e,onRefreshUnits:G}){var Re,De;const v=(a==null?void 0:a.role)==="TECH_N1"||(a==null?void 0:a.role)==="ADMIN_N2",[F,Q]=n.useState([]),[A,qe]=n.useState({total_conversations:0,pending_conversations:0,pending_messages:0,answered_conversations:0}),[Ke,Ye]=n.useState(!0),[y,R]=n.useState("ALL"),[S,je]=n.useState("ALL"),[q,te]=n.useState("ALL"),[oe,Je]=n.useState("RECENT"),[N,se]=n.useState(""),[m,K]=n.useState(null),[re,k]=n.useState([]),[Xe,we]=n.useState(!1),[Y,ae]=n.useState(""),[ne,ve]=n.useState(!1),[ie,Ne]=n.useState(!1),[$e,E]=n.useState(""),[le,ce]=n.useState(()=>{try{return typeof window<"u"?window.innerWidth>=1340:!0}catch{return!0}}),[Se,J]=n.useState(()=>!!(x!=null&&x.machineId)),[z,Ze]=n.useState(()=>{try{return window.localStorage.getItem("rmm.inboxSound")==="1"}catch{return!1}}),[Ue,D]=n.useState(!1),[de,me]=n.useState(""),[ke,Ce]=n.useState(!1),[ue,Ie]=n.useState(null),[C,T]=n.useState(null),X=n.useRef(null),pe=n.useRef(null),Ae=n.useRef(!1),$=n.useRef(m);$.current=m;const Ee=n.useRef(z);Ee.current=z;const et=()=>{Ze(o=>{const s=!o;try{window.localStorage.setItem("rmm.inboxSound",s?"1":"0")}catch{}return s&&Ge(),s})},w=n.useCallback(async({qOverride:o}={})=>{if(e)try{const s=await L.getMessagesInbox(e,{sort:oe,q:o!==void 0?o:N.trim()||void 0,limit:200}),r=Array.isArray(s==null?void 0:s.conversations)?s.conversations:[];Q(r),s!=null&&s.summary&&qe(s.summary),Ae.current||(Ae.current=!0,!$.current&&r.length>0&&K(Number(r[0].machine_id)))}catch{}finally{Ye(!1)}},[e,oe,N]);n.useEffect(()=>{const o=setTimeout(()=>{w()},N?180:0);return()=>clearTimeout(o)},[w,N]),n.useEffect(()=>{if(!(x!=null&&x.machineId))return;const o=Number(x.machineId);K(o),J(!0),R("ALL"),je("ALL"),te("ALL"),se("")},[x]);const ze=n.useCallback(async o=>{if(!e||!o){k([]);return}we(!0),E("");try{const s=await L.getMachineMessages(e,o);Number($.current)===Number(o)&&k(Array.isArray(s==null?void 0:s.messages)?s.messages:[])}catch{Number($.current)===Number(o)&&k([])}finally{Number($.current)===Number(o)&&we(!1)}},[e]);n.useEffect(()=>{T(null),E(""),m?ze(m):k([])},[m,ze]),n.useEffect(()=>{X.current&&(X.current.scrollTop=X.current.scrollHeight)},[re.length,m]),n.useEffect(()=>{const o=_==null?void 0:_.event;if(!o||!o.machine_id)return;const s=Number(o.machine_id);o.direction==="CLIENT_TO_SERVER"&&Ee.current&&Ge(),Number($.current)===s&&k(r=>o.id!==void 0&&r.some(i=>Number(i.id)===Number(o.id))?r:[...r,o]),w()},[_,w]),n.useEffect(()=>{const o=H==null?void 0:H.event;if(!o||!o.machine_id)return;const s=Number(o.machine_id);Q(r=>r.map(i=>Number(i.machine_id)===s?{...i,pending_messages_count:0,oldest_pending_at:null}:i)),w()},[H,w]),n.useEffect(()=>{const o=V==null?void 0:V.event;if(!o||!o.machine_id||!Array.isArray(o.message_ids))return;const s=Number(o.machine_id),r=new Set(o.message_ids.map(i=>Number(i)));Number($.current)===s&&k(i=>i.map(h=>r.has(Number(h.id))?{...h,delivered_to_agent:1}:h)),Q(i=>i.map(h=>Number(h.machine_id)!==s||!h.last_message||!r.has(Number(h.last_message.id))?h:{...h,last_message:{...h.last_message,delivered_to_agent:1}}))},[V]),n.useEffect(()=>{const o=W==null?void 0:W.event;!o||!o.machine_id||Number(o.machine_id)===Number($.current)&&T(s=>!s||s.taskId&&s.taskId!==o.task_id?s:{...s,status:o.status||s.status,summary:u(o.output_summary||(o.status==="COMPLETED"?"Ação concluída no agente.":"Execução atualizada."))})},[W]);const M=n.useMemo(()=>{const o=new Map;for(const s of f)o.set(Number(s.id),s);return o},[f]),tt=n.useMemo(()=>{const o=new Set;for(const s of d){const r=Me(s);o.add(r)}return Array.from(o).sort((s,r)=>s===xe?1:r===xe?-1:ge(s).localeCompare(ge(r),"pt-BR"))},[d]),ot=n.useMemo(()=>d.filter(o=>S==="ALL"?!0:Me(o)===S).sort((o,s)=>u(o.name).localeCompare(u(s.name),"pt-BR")),[d,S]),Te=n.useMemo(()=>{const o=fe(N.trim());return F.map(r=>{const i=M.get(Number(r.machine_id));return i?{...r,hostname:i.hostname||r.hostname,ip_address:i.ip_address||r.ip_address,health_status:i.health_status||r.health_status,last_seen_at:i.last_seen_at||r.last_seen_at,idle_seconds:i.idle_seconds??r.idle_seconds,cpu_usage_pct:i.cpu_usage_pct??r.cpu_usage_pct,ram_usage_pct:i.ram_usage_pct??r.ram_usage_pct,disk_usage_pct:i.disk_usage_pct??r.disk_usage_pct,temperature_c:i.temperature_c??r.temperature_c,spooler_running:i.spooler_running??r.spooler_running,agent_version:i.agent_version||r.agent_version}:r}).filter(r=>y==="PENDING"&&Number(r.pending_messages_count||0)<=0||y==="ANSWERED"&&Number(r.pending_messages_count||0)>0||S!=="ALL"&&(r.unit_neighborhood?r.unit_neighborhood:xe)!==S||q!=="ALL"&&Number(r.unit_id)!==Number(q)?!1:(o&&F.length>0,!0))},[F,M,y,S,q,N]),c=n.useMemo(()=>{if(!m)return null;const o=F.find(i=>Number(i.machine_id)===Number(m)),s=M.get(Number(m));if(o)return s?{...o,hostname:s.hostname||o.hostname,ip_address:s.ip_address||o.ip_address,health_status:s.health_status||o.health_status,last_seen_at:s.last_seen_at||o.last_seen_at,idle_seconds:s.idle_seconds??o.idle_seconds,cpu_usage_pct:s.cpu_usage_pct??o.cpu_usage_pct,ram_usage_pct:s.ram_usage_pct??o.ram_usage_pct,disk_usage_pct:s.disk_usage_pct??o.disk_usage_pct,temperature_c:s.temperature_c??o.temperature_c,spooler_running:s.spooler_running??o.spooler_running,agent_version:s.agent_version||o.agent_version,unit_name:s.unit_name||o.unit_name,unit_neighborhood:s.unit_neighborhood!==void 0?s.unit_neighborhood:o.unit_neighborhood,sector_name:s.sector_name||o.sector_name,sector_code:s.sector_code||o.sector_code}:o;if(!s)return null;const r=d.find(i=>Number(i.id)===Number(s.unit_id));return{machine_id:Number(s.id),hostname:s.hostname,ip_address:s.ip_address,health_status:s.health_status,is_revoked:Number(s.is_revoked||0),last_seen_at:s.last_seen_at||null,idle_seconds:Number(s.idle_seconds||0),agent_version:s.agent_version||null,cpu_usage_pct:Number(s.cpu_usage_pct||0),ram_usage_pct:Number(s.ram_usage_pct||0),disk_usage_pct:Number(s.disk_usage_pct||0),temperature_c:s.temperature_c??null,spooler_running:Number(s.spooler_running||0),unit_id:Number(s.unit_id),unit_name:s.unit_name||(r==null?void 0:r.name)||"Unidade",unit_code:s.unit_code||(r==null?void 0:r.code)||"UNI",unit_neighborhood:ct(r||{neighborhood:s.unit_neighborhood}),sector_id:Number(s.sector_id),sector_name:s.sector_name||"Setor",sector_code:s.sector_code||"SET",pending_messages_count:Number(s.pending_messages_count||0),total_messages_count:0,last_client_sender:null,last_message:null,last_activity_at:null}},[m,F,M,d]),O=m?M.get(Number(m))||c:null,Z=n.useMemo(()=>O?Oe(O,p):null,[O,p]),he=n.useMemo(()=>m?b.filter(o=>Number(o.machine_id)===Number(m)&&o.status==="OPEN"):[],[b,m]),Le=async o=>{o&&o.preventDefault();const s=Y.trim();if(!(!s||!m||!v||ne)){ve(!0),E("");try{const r=await L.sendMachineMessage(e,m,s);ae(""),r!=null&&r.message&&k(i=>i.some(h=>Number(h.id)===Number(r.message.id))?i:[...i,r.message]),await w(),G&&G()}catch(r){E((r==null?void 0:r.message)||"Falha ao enviar mensagem.")}finally{ve(!1)}}},st=async()=>{if(!(!m||!v||ie)){Ne(!0),E("");try{await L.ackMachineMessages(e,m),Q(o=>o.map(s=>Number(s.machine_id)===Number(m)?{...s,pending_messages_count:0,oldest_pending_at:null}:s)),await w(),G&&G()}catch(o){E((o==null?void 0:o.message)||"Não foi possível marcar a conversa como atendida.")}finally{Ne(!1)}}},rt=async o=>{if(!(!m||!v||ue)){Ie(o.code),T({taskId:null,label:o.label,status:"DISPATCHED",summary:"Enviando comando homologado para a estação..."});try{if(o.code==="SYNC_TELEMETRY_NOW"){const s=await L.refreshMachineTelemetryNow(e,m);T({taskId:null,label:o.label,status:s!=null&&s.refreshed_live?"COMPLETED":"DISPATCHED",summary:u((s==null?void 0:s.message)||(s!=null&&s.refreshed_live?"Telemetria atualizada em tempo real.":"Solicitação enfileirada para o próximo ciclo do agente."))})}else{const s=await L.dispatchAuthorizedTask(e,{machineId:m,taskCode:o.code,parameters:{},reason:`Ação rápida via Central de Mensagens (${o.label})`}),r=(s==null?void 0:s.task)||null;T({taskId:(r==null?void 0:r.task_id)||null,label:o.label,status:(r==null?void 0:r.status)||"DISPATCHED",summary:u((r==null?void 0:r.output_summary)||(s==null?void 0:s.message)||"Comando na fila do agente Windows aguardando retorno.")})}}catch(s){T({taskId:null,label:o.label,status:"FAILED",summary:(s==null?void 0:s.message)||"Falha ao enviar ação remota."})}finally{Ie(null)}}},Pe=n.useMemo(()=>{const o=fe(de.trim());return f.filter(s=>{if(!o)return!0;const r=d.find(h=>Number(h.id)===Number(s.unit_id));return fe([s.hostname,s.ip_address,s.unit_name,s.sector_name,s.sector_code,r==null?void 0:r.neighborhood].join(" ")).includes(o)}).sort((s,r)=>String(s.hostname||"").localeCompare(String(r.hostname||""),"pt-BR"))},[f,d,de]),at=async()=>{const o=c==null?void 0:c.ip_address;if(o)try{await navigator.clipboard.writeText(o),Ce(!0),setTimeout(()=>Ce(!1),1600)}catch{}},nt=o=>{ae(o),setTimeout(()=>{var s;(s=pe.current)==null||s.focus()},0)},Fe=n.useMemo(()=>{const o=[];let s="";for(const r of re){const i=Et(r.created_at);i&&i!==s&&(o.push({type:"date",key:`date-${r.id}-${i}`,label:i}),s=i),o.push({type:"msg",key:`msg-${r.id}`,data:r})}return o},[re]);return t.jsxs(Tt,{"data-testid":"messages-inbox-view",children:[t.jsxs(Lt,{$mobileHidden:Se,"aria-label":"Fila de conversas da rede",children:[t.jsxs(Pt,{children:[t.jsxs(Ft,{children:[t.jsx("div",{className:"q-title-wrap",children:t.jsx("h1",{children:"Mensagens"})}),t.jsxs("div",{className:"q-actions",children:[t.jsx(j,{type:"button",$iconOnly:!0,$active:z,onClick:et,title:z?"Desativar alerta sonoro":"Ativar alerta sonoro discreto","aria-label":z?"Desativar alerta sonoro":"Ativar alerta sonoro",children:z?t.jsx(dt,{size:14}):t.jsx(mt,{size:14})}),t.jsx(j,{type:"button",$iconOnly:!0,onClick:()=>w(),title:"Atualizar fila de mensagens","aria-label":"Atualizar fila de mensagens",children:t.jsx(ut,{size:13})}),v&&t.jsxs(j,{type:"button",$primary:!0,onClick:()=>{me(""),D(!0)},title:"Iniciar conversa proativa com qualquer estação",children:[t.jsx(Be,{size:13}),t.jsx("span",{children:"Nova"})]})]})]}),t.jsxs(Rt,{role:"tablist","aria-label":"Filtro de atendimento",children:[t.jsxs(ye,{type:"button",role:"tab","aria-selected":y==="ALL",$active:y==="ALL",onClick:()=>R("ALL"),children:[t.jsx("span",{children:"Todas"}),t.jsx("span",{className:"cnt",children:A.total_conversations})]}),t.jsxs(ye,{type:"button",role:"tab","aria-selected":y==="PENDING",$active:y==="PENDING",$highlight:A.pending_conversations>0,onClick:()=>R("PENDING"),children:[t.jsx("span",{children:"Pendentes"}),t.jsx("span",{className:"cnt",children:A.pending_conversations})]}),t.jsxs(ye,{type:"button",role:"tab","aria-selected":y==="ANSWERED",$active:y==="ANSWERED",onClick:()=>R("ANSWERED"),children:[t.jsx("span",{children:"Atendidas"}),t.jsx("span",{className:"cnt",children:A.answered_conversations})]})]}),t.jsxs(Qe,{children:[t.jsx(He,{size:13}),t.jsx("input",{type:"text","aria-label":"Buscar conversa por estação, usuário, setor ou texto",placeholder:"Buscar usuário, estação, setor ou texto...",value:N,onChange:o=>se(o.target.value)}),N&&t.jsx("button",{type:"button",className:"clear-btn",onClick:()=>se(""),"aria-label":"Limpar busca",children:t.jsx(be,{size:12})})]}),t.jsxs(Dt,{children:[t.jsxs("select",{"aria-label":"Filtrar conversas por bairro",value:S,onChange:o=>{je(o.target.value),te("ALL")},children:[t.jsx("option",{value:"ALL",children:"Todos os bairros"}),tt.map(o=>t.jsx("option",{value:o,children:ge(o)},o))]}),t.jsxs("select",{"aria-label":"Filtrar conversas por unidade",value:q,onChange:o=>te(o.target.value),children:[t.jsx("option",{value:"ALL",children:"Todas as unidades"}),ot.map(o=>t.jsx("option",{value:o.id,children:u(o.name)},o.id))]})]}),t.jsxs(Mt,{children:[t.jsx("span",{children:A.pending_messages>0?`${A.pending_messages} mensagem(ns) aguardando`:"Fila em dia"}),t.jsx("button",{type:"button",onClick:()=>Je(o=>o==="RECENT"?"OLDEST_PENDING":"RECENT"),title:"Alternar ordenação da fila",children:oe==="RECENT"?"Ordem: Recentes":"Ordem: Maior espera"})]})]}),t.jsx(Ot,{children:Ke?t.jsxs(B,{children:[t.jsx("strong",{children:"Carregando fila..."}),t.jsx("p",{children:"Buscando conversas em tempo real de todas as unidades."})]}):Te.length===0?t.jsxs(B,{children:[t.jsx(pt,{size:24,color:g.colors.brandPrimary}),t.jsx("strong",{children:y==="PENDING"?"Nenhuma mensagem pendente":"Nenhuma conversa encontrada"}),t.jsx("p",{children:y==="PENDING"?"Todas as estações da rede já foram respondidas ou marcadas como atendidas.":'Ajuste os filtros ou clique em "+ Nova" para iniciar um chat com qualquer estação.'}),y!=="ALL"&&t.jsx(j,{type:"button",onClick:()=>R("ALL"),children:"Ver todas as conversas"})]}):Te.map(o=>{const s=Number(m)===Number(o.machine_id),r=Number(o.pending_messages_count||0),i=Oe(o,p),h=i.visual||ht.NORMAL,I=o.last_message,it=(I==null?void 0:I.direction)==="SERVER_TO_CLIENT"?"TI: ":"",lt=I!=null&&I.message?`${it}${u(I.message)}`:"Sem mensagens registradas";return t.jsxs(Bt,{type:"button",$selected:s,$pending:r>0,$statusColor:h.accent,onClick:()=>{K(Number(o.machine_id)),J(!0)},"data-testid":`inbox-conv-${o.machine_id}`,children:[t.jsxs("div",{className:"c-row-top",children:[t.jsxs("span",{className:"c-host-wrap",children:[t.jsx("span",{className:"c-dot",title:i.statusLabel}),t.jsx("span",{className:"c-host",children:u(o.hostname)})]}),t.jsxs("span",{className:"c-time-wrap",children:[t.jsx("span",{className:"c-time",children:At(o.last_activity_at,p)}),r>0&&t.jsx("span",{className:"c-badge",children:r})]})]}),t.jsxs("div",{className:"c-meta",children:[o.last_client_sender&&t.jsxs(t.Fragment,{children:[t.jsx("strong",{children:u(o.last_client_sender)}),t.jsx("span",{children:"·"})]}),t.jsxs("span",{children:[u(o.unit_name)," · ",u(o.sector_code||o.sector_name)]})]}),t.jsx("div",{className:"c-preview",children:lt})]},o.machine_id)})})]}),t.jsx(Ht,{$mobileHidden:!Se,"aria-label":"Conversa selecionada",children:c?t.jsxs(t.Fragment,{children:[t.jsxs(Wt,{children:[t.jsxs("div",{className:"th-left",children:[t.jsxs(Vt,{type:"button","data-inbox-mobile-back":"true",onClick:()=>J(!1),"aria-label":"Voltar para a fila de conversas",children:[t.jsx(xt,{size:15}),t.jsx("span",{children:"Conversas"})]}),t.jsxs("div",{className:"th-id",children:[t.jsxs("div",{className:"th-title-row",children:[t.jsx("h2",{className:"th-host",children:u(c.hostname)}),c.last_client_sender&&t.jsx("span",{className:"th-sender-pill",children:u(c.last_client_sender)}),t.jsx("span",{className:"th-mono",children:c.ip_address})]}),t.jsx("div",{className:"th-sub",children:t.jsxs("span",{children:[c.unit_neighborhood?`${u(c.unit_neighborhood)} · `:"",u(c.unit_name)," ·"," ",u(c.sector_name)]})})]})]}),t.jsxs("div",{className:"th-actions",children:[v&&Number(c.pending_messages_count||0)>0&&t.jsxs(j,{type:"button",$active:!0,disabled:ie,onClick:st,title:"Zera a pendência sem precisar enviar nova resposta","data-testid":"inbox-ack-btn",children:[t.jsx(We,{size:13}),t.jsx("span",{className:"th-hide-sm",children:ie?"Salvando...":"Marcar atendida"})]}),O&&_e&&t.jsxs(j,{type:"button",onClick:()=>_e(O),title:"Abrir esta estação no Digital Twin 3D","data-testid":"inbox-open-map-btn",children:[t.jsx(gt,{size:13}),t.jsx("span",{className:"th-hide-sm",children:"Mapa 3D"})]}),t.jsx(j,{type:"button",$iconOnly:!0,$active:le,onClick:()=>ce(o=>!o),title:le?"Ocultar painel de contexto":"Exibir painel de contexto","aria-label":"Alternar painel de contexto da estação",children:t.jsx(bt,{size:14})})]})]}),c.health_status==="OFFLINE"&&t.jsxs(Gt,{role:"status",children:[t.jsx(ft,{size:14}),t.jsx("span",{children:"Estação offline no momento — sua mensagem ficará na fila e aparecerá na tela do usuário assim que o computador reconectar."})]}),t.jsx(Qt,{ref:X,"data-testid":"inbox-message-stream",children:Xe?t.jsx(B,{children:t.jsx("strong",{children:"Carregando histórico..."})}):Fe.length===0?t.jsxs(B,{children:[t.jsx(Ve,{size:22,color:P}),t.jsxs("strong",{children:["Inicie o atendimento com ",u(c.hostname)]}),t.jsx("p",{children:"Envie uma mensagem abaixo para abrir o balão de chat diretamente na área de trabalho do usuário conectado."})]}):Fe.map(o=>{if(o.type==="date")return t.jsx(qt,{children:t.jsx("span",{children:o.label})},o.key);const s=o.data,r=s.direction==="SERVER_TO_CLIENT",i=s.created_at?new Date(s.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"",h=Number(s.delivered_to_agent)===1;return t.jsx(Kt,{$fromTi:r,children:t.jsxs(Yt,{$fromTi:r,children:[t.jsxs("div",{className:"b-head",children:[t.jsx("span",{className:"b-sender",children:u(s.sender)}),i&&t.jsx("span",{className:"b-time",children:i})]}),t.jsx("div",{className:"b-text",children:u(s.message)}),r&&t.jsx("div",{className:"b-delivery","data-delivery-state":h?"delivered":"queued",children:h?t.jsxs(t.Fragment,{children:[t.jsx(yt,{size:12}),t.jsx("span",{children:"Entregue no PC"})]}):t.jsxs(t.Fragment,{children:[t.jsx(_t,{size:11}),t.jsx("span",{children:"Na fila do agente"})]})})]})},o.key)})}),t.jsx(Jt,{children:v?t.jsxs(t.Fragment,{children:[t.jsxs(Xt,{"aria-label":"Respostas rápidas homologadas",children:[t.jsx("span",{className:"qr-label",children:"Respostas rápidas:"}),Ct.map(o=>t.jsx(Zt,{type:"button",onClick:()=>nt(o.text),children:o.label},o.id))]}),$e&&t.jsx("div",{role:"alert",style:{fontSize:"0.74rem",color:g.colors.status.CRITICAL,fontWeight:600},children:$e}),t.jsxs(Ut,{onSubmit:Le,children:[t.jsxs("div",{className:"textarea-box",children:[t.jsx("textarea",{ref:pe,rows:2,maxLength:500,"aria-label":`Responder para ${c.hostname}`,placeholder:`Responder para ${u(c.hostname)}...`,value:Y,onChange:o=>ae(o.target.value),onKeyDown:o=>{o.key==="Enter"&&!o.shiftKey&&(o.preventDefault(),Le())}}),t.jsxs("span",{className:"char-count",children:[Y.length,"/500"]})]}),t.jsxs("button",{type:"submit",className:"send-btn",disabled:ne||!Y.trim(),"data-testid":"inbox-send-btn",children:[t.jsx(jt,{size:14}),t.jsx("span",{children:ne?"Enviando...":"Enviar"})]})]})]}):t.jsxs(eo,{"data-testid":"inbox-readonly-banner",children:["Modo somente leitura (",(a==null?void 0:a.role)||"VIEWER","): apenas Suporte N1 ou Admin N2 pode responder mensagens ou marcar conversas como atendidas."]})})]}):t.jsxs(to,{children:[t.jsx("div",{className:"et-icon",children:t.jsx(Ve,{size:22})}),t.jsx("h2",{children:"Central Unificada de Atendimento"}),t.jsx("p",{children:"Selecione uma conversa na fila ao lado para responder em tempo real ou inicie um novo chamado direto com qualquer computador da rede de saúde."}),v&&t.jsxs(j,{type:"button",$primary:!0,onClick:()=>{me(""),D(!0)},children:[t.jsx(Be,{size:14}),t.jsx("span",{children:"Iniciar nova conversa"})]})]})}),le&&c&&Z&&t.jsxs(t.Fragment,{children:[t.jsx(oo,{onClick:()=>ce(!1),"aria-hidden":"true"}),t.jsxs(so,{"aria-label":"Contexto técnico da estação",children:[t.jsxs("div",{className:"ctx-overlay-head",children:[t.jsx("span",{children:"Detalhes da estação"}),t.jsx(j,{type:"button",$iconOnly:!0,onClick:()=>ce(!1),"aria-label":"Fechar detalhes da estação",children:t.jsx(be,{size:14})})]}),t.jsxs(U,{children:[t.jsx("span",{className:"cb-title",children:"Estado operacional"}),t.jsxs(ro,{$color:((Re=Z.visual)==null?void 0:Re.text)||g.colors.textPrimary,$bg:((De=Z.visual)==null?void 0:De.pillBg)||"rgba(30,36,32,0.08)",children:[t.jsx("span",{className:"dot"}),t.jsx("span",{children:Z.statusLabel})]}),t.jsxs(ee,{children:[t.jsx("span",{className:"lbl",children:"IPv4"}),t.jsxs("span",{className:"val",children:[c.ip_address||"—",c.ip_address&&t.jsx("button",{type:"button",onClick:at,title:"Copiar IPv4",style:{border:"none",background:"transparent",padding:2,cursor:"pointer",color:ke?g.colors.brandPrimary:g.colors.textMuted,display:"inline-flex"},children:ke?t.jsx(We,{size:12}):t.jsx(wt,{size:12})})]})]}),t.jsxs(ee,{children:[t.jsx("span",{className:"lbl",children:"Agente"}),t.jsx("span",{className:"val",children:zt(c.agent_version)})]}),t.jsxs(ee,{children:[t.jsx("span",{className:"lbl",children:"Spooler"}),t.jsx("span",{className:"val",style:{color:Number(c.spooler_running)?g.colors.status.NORMAL:g.colors.status.CRITICAL},children:Number(c.spooler_running)?"Ativo":"Parado"})]}),c.health_status==="OFFLINE"&&c.last_seen_at&&t.jsxs(ee,{children:[t.jsx("span",{className:"lbl",children:"Desligado há"}),t.jsx("span",{className:"val",children:vt(Math.max(0,Math.floor((p-Date.parse(c.last_seen_at))/1e3)))})]})]}),t.jsxs(U,{children:[t.jsx("span",{className:"cb-title",children:"Telemetria ao vivo"}),t.jsxs(ao,{children:[t.jsxs("div",{className:"m-tile",children:[t.jsx("span",{className:"m-lbl",children:"CPU"}),t.jsxs("span",{className:"m-val",children:[Number(c.cpu_usage_pct||0).toFixed(0),"%"]})]}),t.jsxs("div",{className:"m-tile",children:[t.jsx("span",{className:"m-lbl",children:"RAM"}),t.jsxs("span",{className:"m-val",children:[Number(c.ram_usage_pct||0).toFixed(0),"%"]})]}),t.jsxs("div",{className:"m-tile",children:[t.jsx("span",{className:"m-lbl",children:"Disco C:"}),t.jsxs("span",{className:"m-val",children:[Number(c.disk_usage_pct||0).toFixed(0),"%"]})]}),t.jsxs("div",{className:"m-tile",children:[t.jsx("span",{className:"m-lbl",children:"Temp."}),t.jsx("span",{className:"m-val",children:c.temperature_c!==null&&c.temperature_c!==void 0?`${Number(c.temperature_c).toFixed(0)}°C`:"—"})]})]})]}),he.length>0&&t.jsxs(U,{children:[t.jsxs("span",{className:"cb-title",children:["Alertas abertos (",he.length,")"]}),he.slice(0,3).map(o=>t.jsx("div",{style:{padding:"7px 9px",borderRadius:g.radius.sm,background:o.severity==="CRITICAL"?g.colors.statusBg.CRITICAL:g.colors.statusBg.WARNING,color:o.severity==="CRITICAL"?g.colors.status.CRITICAL:g.colors.status.WARNING,fontSize:"0.72rem",fontWeight:600,lineHeight:1.35},children:u(o.message||o.title||o.alert_type)},o.id))]}),v&&t.jsxs(U,{children:[t.jsx("span",{className:"cb-title",children:"Ações rápidas de suporte"}),It.map(o=>{const s=o.Icon,r=ue===o.code;return t.jsxs(no,{type:"button",disabled:!!ue,onClick:()=>rt(o),"data-testid":`inbox-action-${o.code}`,children:[t.jsxs("span",{className:"qa-left",children:[t.jsx(s,{size:14}),t.jsx("span",{children:o.label})]}),t.jsx("span",{className:"qa-state",children:r?"Enviando...":"Executar"})]},o.code)}),C&&t.jsxs(io,{"data-testid":"inbox-action-feedback",children:[t.jsxs("div",{className:"af-head",children:[t.jsx("span",{children:C.label}),t.jsx("span",{style:{color:C.status==="COMPLETED"?g.colors.status.NORMAL:C.status==="FAILED"?g.colors.status.CRITICAL:g.colors.status.WARNING},children:C.status==="COMPLETED"?"Concluído":C.status==="FAILED"?"Falha":"Na fila"})]}),t.jsx("div",{className:"af-body",children:C.summary})]})]})]})]}),Ue&&t.jsx(lo,{onClick:()=>D(!1),children:t.jsxs(co,{onClick:o=>o.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Iniciar nova conversa com estação",children:[t.jsxs("div",{className:"m-head",children:[t.jsx("h3",{children:"Iniciar nova conversa"}),t.jsx(j,{type:"button",$iconOnly:!0,onClick:()=>D(!1),"aria-label":"Fechar",children:t.jsx(be,{size:14})})]}),t.jsx("div",{className:"m-search",children:t.jsxs(Qe,{children:[t.jsx(He,{size:13}),t.jsx("input",{type:"text",autoFocus:!0,placeholder:"Filtrar por hostname, IP, unidade ou setor...",value:de,onChange:o=>me(o.target.value)})]})}),t.jsx("div",{className:"m-list",children:Pe.length===0?t.jsx(B,{children:t.jsx("strong",{children:"Nenhuma estação encontrada"})}):Pe.map(o=>t.jsxs(mo,{type:"button",onClick:()=>{K(Number(o.id)),J(!0),D(!1),setTimeout(()=>{var s;return(s=pe.current)==null?void 0:s.focus()},60)},children:[t.jsxs("div",{className:"pr-left",children:[t.jsx("span",{className:"pr-host",children:u(o.hostname)}),t.jsxs("span",{className:"pr-meta",children:[u(o.unit_name)," · ",u(o.sector_name)]})]}),t.jsx("span",{className:"pr-right",children:o.ip_address})]},o.id))})]})})]})}export{po as default};
