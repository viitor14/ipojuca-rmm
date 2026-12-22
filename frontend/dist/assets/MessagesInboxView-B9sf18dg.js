import{r as n,A,f as p,U as Ge,V as je,ab as we,Y as pt,d as We,j as t,au as ht,av as xt,G as gt,K as Qe,C as Ke,Q as ve,o as bt,aw as g,ar as ft,e as qe,ao as yt,T as Ye,ax as _t,ay as jt,l as wt,M as F,az as vt,m as Nt,aA as $t,a7 as St,aB as kt,ac as Ct,a0 as It,H as At,aC as Et,h as l}from"./index-CzxySNeg.js";const zt=[{id:"checking",label:"Verificando agora",text:"Olá! Já estamos verificando sua estação agora. Assim que concluir, aviso por aqui."},{id:"spooler",label:"Spooler reiniciado",text:"Reiniciamos o serviço de impressão da sua estação. Pode testar imprimir novamente?"},{id:"cache",label:"Temporários limpos",text:"Executamos a limpeza de arquivos temporários da estação. O desempenho melhorou?"},{id:"closing",label:"Encerramento",text:"Atendimento concluído por aqui. Caso volte a ocorrer, pode chamar novamente neste canal."}],Tt=[{code:"SYNC_TELEMETRY_NOW",label:"Coletar telemetria",Icon:Ct},{code:"RESTART_SPOOLER",label:"Reiniciar spooler",Icon:It},{code:"COLLECT_NETWORK_DIAG",label:"Diagnóstico de rede",Icon:At},{code:"CLEAR_TEMP_CACHE",label:"Limpar temporários",Icon:Et}];function Ne(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}function Je(){try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return;const a=new e,d=a.currentTime;[587.33,880].forEach((b,h)=>{const x=a.createOscillator(),j=a.createGain();x.type="sine",x.frequency.setValueAtTime(b,d+h*.11),j.gain.setValueAtTime(1e-4,d+h*.11),j.gain.exponentialRampToValueAtTime(.055,d+h*.11+.02),j.gain.exponentialRampToValueAtTime(1e-4,d+h*.11+.22),x.connect(j),j.connect(a.destination),x.start(d+h*.11),x.stop(d+h*.11+.24)}),setTimeout(()=>{a.close().catch(()=>{})},500)}catch{}}function Lt(e,a){if(!e)return"";const d=Date.parse(e);if(!Number.isFinite(d))return"";const f=Math.max(0,Math.floor((a-d)/1e3));if(f<60)return"agora";if(f<3600)return`${Math.floor(f/60)}m`;const b=new Date(d),h=new Date(a);return b.getDate()===h.getDate()&&b.getMonth()===h.getMonth()&&b.getFullYear()===h.getFullYear()?b.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):b.toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit"})}function Pt(e){if(!e)return"";const a=new Date(e);if(Number.isNaN(a.getTime()))return"";const d=new Date,f=new Date;f.setDate(d.getDate()-1);const b=(h,x)=>h.getDate()===x.getDate()&&h.getMonth()===x.getMonth()&&h.getFullYear()===x.getFullYear();return b(a,d)?"Hoje":b(a,f)?"Ontem":a.toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit",year:"numeric"})}function Ft(e){const a=String(e||"").match(/(\d+\.\d+(?:\.\d+)?)/);return a?`v${a[1]}`:e?`v${e}`:"—"}const Rt=l.div`
  position: relative;
  height: 100%;
  width: 100%;
  display: flex;
  background: ${({theme:e})=>e.colors.bgCanvas};
  color: ${({theme:e})=>e.colors.textPrimary};
  overflow: hidden;
  min-height: 0;
  min-width: 0;
`,Dt=l.aside`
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
`,Mt=l.div`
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
`,Ot=l.div`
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
`,v=l.button`
  height: 28px;
  min-width: 28px;
  padding: ${({$iconOnly:e})=>e?"0":"0 9px"};
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid
    ${({$primary:e,$active:a,theme:d})=>e?d.colors.brandPrimary:a?"rgba(15, 118, 110, 0.35)":d.colors.borderSubtle};
  background: ${({$primary:e,$active:a,theme:d})=>e?d.colors.brandPrimary:a?"#F0FDFA":d.colors.bgSurface};
  color: ${({$primary:e,$active:a,theme:d})=>e?"#FFFFFF":a?F:d.colors.textSecondary};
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
`,Bt=l.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 4px;
  padding: 3px;
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: ${({theme:e})=>e.radius.sm};
`,$e=l.button`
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
    color: ${({$highlight:e,theme:a})=>e?F:a.colors.textSecondary};
  }
`,Xe=l.div`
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
`,Ht=l.div`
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
`,Vt=l.div`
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
`,Gt=l.div`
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
`,Wt=l.button`
  width: 100%;
  text-align: left;
  border: none;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-left: 3px solid
    ${({$pending:e,$selected:a,theme:d})=>e?F:a?d.colors.brandPrimary:"transparent"};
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
    background: ${F};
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
`,G=l.div`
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
`,Qt=l.section`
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
`,Kt=l.button`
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
`,qt=l.header`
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
`,Yt=l.div`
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
`,Jt=l.div`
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
`,Xt=l.div`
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
`,Zt=l.div`
  display: flex;
  justify-content: ${({$fromTi:e})=>e?"flex-end":"flex-start"};
`,Ut=l.div`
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
`,eo=l.div`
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
`,to=l.div`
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
`,oo=l.button`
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
`,so=l.form`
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
`,ro=l.div`
  padding: 10px 12px;
  border-radius: ${({theme:e})=>e.radius.sm};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  font-size: 0.76rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,ao=l.div`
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
    color: ${F};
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
`,no=l.div`
  display: none;

  @media (max-width: 1339px) {
    display: block;
    position: absolute;
    inset: 0;
    z-index: 24;
    background: rgba(15, 23, 42, 0.22);
  }
`,io=l.aside`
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
`,te=l.div`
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
`,lo=l.span`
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
`,co=l.div`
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
`,oe=l.div`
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
`,mo=l.button`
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
`,uo=l.div`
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
`,po=l.div`
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(18, 24, 21, 0.42);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,ho=l.div`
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
`,xo=l.button`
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
`;function bo({token:e,currentUser:a,units:d=[],allMachines:f=[],alerts:b=[],nowTimestamp:h=Date.now(),targetMachineRequest:x=null,latestMessageEvent:j=null,latestAckEvent:W=null,latestDeliveredEvent:Q=null,latestTaskEvent:K=null,onOpenMachineInMap:Se,onRefreshUnits:E}){var He,Ve;const w=(a==null?void 0:a.role)==="TECH_N1"||(a==null?void 0:a.role)==="ADMIN_N2",[R,D]=n.useState([]),[z,Ze]=n.useState({total_conversations:0,pending_conversations:0,pending_messages:0,answered_conversations:0}),[Ue,et]=n.useState(!0),[y,M]=n.useState("ALL"),[S,ke]=n.useState("ALL"),[q,se]=n.useState("ALL"),[re,tt]=n.useState("RECENT"),[N,ae]=n.useState(""),[m,Y]=n.useState(null),[O,k]=n.useState([]),[ne,Ce]=n.useState(!1),[J,ie]=n.useState(""),[le,Ie]=n.useState(!1),[ce,Ae]=n.useState(!1),[Ee,T]=n.useState(""),[de,me]=n.useState(()=>{try{return typeof window<"u"?window.innerWidth>=1340:!0}catch{return!0}}),[X,Z]=n.useState(()=>!!(x!=null&&x.machineId)),[L,ot]=n.useState(()=>{try{return window.localStorage.getItem("rmm.inboxSound")==="1"}catch{return!1}}),[st,B]=n.useState(!1),[ue,pe]=n.useState(""),[ze,Te]=n.useState(!1),[he,Le]=n.useState(null),[C,P]=n.useState(null),U=n.useRef(null),xe=n.useRef(null),Pe=n.useRef(!1),ge=n.useRef(""),be=n.useRef(E);be.current=E;const $=n.useRef(m);$.current=m;const Fe=n.useRef(L);Fe.current=L;const rt=()=>{ot(o=>{const s=!o;try{window.localStorage.setItem("rmm.inboxSound",s?"1":"0")}catch{}return s&&Je(),s})},_=n.useCallback(async({qOverride:o}={})=>{if(e)try{const s=await A.getMessagesInbox(e,{sort:re,q:o!==void 0?o:N.trim()||void 0,limit:200}),r=Array.isArray(s==null?void 0:s.conversations)?s.conversations:[];D(r),s!=null&&s.summary&&Ze(s.summary),Pe.current||(Pe.current=!0,!$.current&&r.length>0&&Y(Number(r[0].machine_id)))}catch{}finally{et(!1)}},[e,re,N]);n.useEffect(()=>{const o=setTimeout(()=>{_()},N?180:0);return()=>clearTimeout(o)},[_,N]),n.useEffect(()=>{if(!(x!=null&&x.machineId))return;const o=Number(x.machineId);Y(o),Z(!0),M("ALL"),ke("ALL"),se("ALL"),ae("")},[x]);const Re=n.useCallback(async o=>{if(!e||!o){k([]);return}Ce(!0),T("");try{const s=await A.getMachineMessages(e,o);Number($.current)===Number(o)&&k(Array.isArray(s==null?void 0:s.messages)?s.messages:[])}catch{Number($.current)===Number(o)&&k([])}finally{Number($.current)===Number(o)&&Ce(!1)}},[e]);n.useEffect(()=>{P(null),T(""),m?Re(m):k([])},[m,Re]),n.useEffect(()=>{U.current&&(U.current.scrollTop=U.current.scrollHeight)},[O.length,m]),n.useEffect(()=>{const o=j==null?void 0:j.event;if(!o||!o.machine_id)return;const s=Number(o.machine_id);o.direction==="CLIENT_TO_SERVER"&&Fe.current&&Je(),Number($.current)===s&&k(r=>o.id!==void 0&&r.some(i=>Number(i.id)===Number(o.id))?r:[...r,o]),_()},[j,_]),n.useEffect(()=>{const o=W==null?void 0:W.event;if(!o||!o.machine_id)return;const s=Number(o.machine_id);D(r=>r.map(i=>Number(i.machine_id)===s?{...i,pending_messages_count:0,oldest_pending_at:null}:i)),_()},[W,_]),n.useEffect(()=>{const o=Q==null?void 0:Q.event;if(!o||!o.machine_id||!Array.isArray(o.message_ids))return;const s=Number(o.machine_id),r=new Set(o.message_ids.map(i=>Number(i)));Number($.current)===s&&k(i=>i.map(u=>r.has(Number(u.id))?{...u,delivered_to_agent:1}:u)),D(i=>i.map(u=>Number(u.machine_id)!==s||!u.last_message||!r.has(Number(u.last_message.id))?u:{...u,last_message:{...u.last_message,delivered_to_agent:1}}))},[Q]),n.useEffect(()=>{const o=K==null?void 0:K.event;!o||!o.machine_id||Number(o.machine_id)===Number($.current)&&P(s=>!s||s.taskId&&s.taskId!==o.task_id?s:{...s,status:o.status||s.status,summary:p(o.output_summary||(o.status==="COMPLETED"?"Ação concluída no agente.":"Execução atualizada."))})},[K]);const H=n.useMemo(()=>{const o=new Map;for(const s of f)o.set(Number(s.id),s);return o},[f]),at=n.useMemo(()=>{const o=new Set;for(const s of d){const r=Ge(s);o.add(r)}return Array.from(o).sort((s,r)=>s===je?1:r===je?-1:we(s).localeCompare(we(r),"pt-BR"))},[d]),nt=n.useMemo(()=>d.filter(o=>S==="ALL"?!0:Ge(o)===S).sort((o,s)=>p(o.name).localeCompare(p(s.name),"pt-BR")),[d,S]),De=n.useMemo(()=>{const o=Ne(N.trim());return R.map(r=>{const i=H.get(Number(r.machine_id));return i?{...r,hostname:i.hostname||r.hostname,ip_address:i.ip_address||r.ip_address,health_status:i.health_status||r.health_status,last_seen_at:i.last_seen_at||r.last_seen_at,idle_seconds:i.idle_seconds??r.idle_seconds,cpu_usage_pct:i.cpu_usage_pct??r.cpu_usage_pct,ram_usage_pct:i.ram_usage_pct??r.ram_usage_pct,disk_usage_pct:i.disk_usage_pct??r.disk_usage_pct,temperature_c:i.temperature_c??r.temperature_c,spooler_running:i.spooler_running??r.spooler_running,agent_version:i.agent_version||r.agent_version}:r}).filter(r=>y==="PENDING"&&Number(r.pending_messages_count||0)<=0||y==="ANSWERED"&&Number(r.pending_messages_count||0)>0||S!=="ALL"&&(r.unit_neighborhood?r.unit_neighborhood:je)!==S||q!=="ALL"&&Number(r.unit_id)!==Number(q)?!1:(o&&R.length>0,!0))},[R,H,y,S,q,N]),c=n.useMemo(()=>{if(!m)return null;const o=R.find(i=>Number(i.machine_id)===Number(m)),s=H.get(Number(m));if(o)return s?{...o,hostname:s.hostname||o.hostname,ip_address:s.ip_address||o.ip_address,health_status:s.health_status||o.health_status,last_seen_at:s.last_seen_at||o.last_seen_at,idle_seconds:s.idle_seconds??o.idle_seconds,cpu_usage_pct:s.cpu_usage_pct??o.cpu_usage_pct,ram_usage_pct:s.ram_usage_pct??o.ram_usage_pct,disk_usage_pct:s.disk_usage_pct??o.disk_usage_pct,temperature_c:s.temperature_c??o.temperature_c,spooler_running:s.spooler_running??o.spooler_running,agent_version:s.agent_version||o.agent_version,unit_name:s.unit_name||o.unit_name,unit_neighborhood:s.unit_neighborhood!==void 0?s.unit_neighborhood:o.unit_neighborhood,sector_name:s.sector_name||o.sector_name,sector_code:s.sector_code||o.sector_code}:o;if(!s)return null;const r=d.find(i=>Number(i.id)===Number(s.unit_id));return{machine_id:Number(s.id),hostname:s.hostname,ip_address:s.ip_address,health_status:s.health_status,is_revoked:Number(s.is_revoked||0),last_seen_at:s.last_seen_at||null,idle_seconds:Number(s.idle_seconds||0),agent_version:s.agent_version||null,cpu_usage_pct:Number(s.cpu_usage_pct||0),ram_usage_pct:Number(s.ram_usage_pct||0),disk_usage_pct:Number(s.disk_usage_pct||0),temperature_c:s.temperature_c??null,spooler_running:Number(s.spooler_running||0),unit_id:Number(s.unit_id),unit_name:s.unit_name||(r==null?void 0:r.name)||"Unidade",unit_code:s.unit_code||(r==null?void 0:r.code)||"UNI",unit_neighborhood:pt(r||{neighborhood:s.unit_neighborhood}),sector_id:Number(s.sector_id),sector_name:s.sector_name||"Setor",sector_code:s.sector_code||"SET",pending_messages_count:Number(s.pending_messages_count||0),total_messages_count:0,last_client_sender:null,last_message:null,last_activity_at:null}},[m,R,H,d]),V=m?H.get(Number(m))||c:null,ee=n.useMemo(()=>V?We(V,h):null,[V,h]),fe=n.useMemo(()=>m?b.filter(o=>Number(o.machine_id)===Number(m)&&o.status==="OPEN"):[],[b,m]),Me=async o=>{o&&o.preventDefault();const s=J.trim();if(!(!s||!m||!w||le)){Ie(!0),T("");try{const r=await A.sendMachineMessage(e,m,s);ie(""),r!=null&&r.message&&k(i=>i.some(u=>Number(u.id)===Number(r.message.id))?i:[...i,r.message]),await _(),E&&E()}catch(r){T((r==null?void 0:r.message)||"Falha ao enviar mensagem.")}finally{Ie(!1)}}},it=async()=>{if(!(!m||!w||ce)){Ae(!0),T("");try{await A.ackMachineMessages(e,m),D(o=>o.map(s=>Number(s.machine_id)===Number(m)?{...s,pending_messages_count:0,oldest_pending_at:null}:s)),await _(),E&&E()}catch(o){T((o==null?void 0:o.message)||"Não foi possível marcar a conversa como atendida.")}finally{Ae(!1)}}},ye=Number((c==null?void 0:c.pending_messages_count)||0),_e=n.useRef(_);_e.current=_,n.useEffect(()=>{if(!e||!w||!m||ne||ye<=0||!(X||typeof window<"u"&&window.innerWidth>=900))return;const s=`${m}:${ye}:${O.length}`;if(ge.current===s)return;ge.current=s;const r=Number(m);D(i=>i.map(u=>Number(u.machine_id)===r?{...u,pending_messages_count:0,oldest_pending_at:null}:u)),A.ackMachineMessages(e,r).then(()=>{_e.current&&_e.current(),be.current&&be.current()}).catch(()=>{ge.current=""})},[e,w,m,ne,ye,X,O.length]);const lt=async o=>{if(!(!m||!w||he)){Le(o.code),P({taskId:null,label:o.label,status:"DISPATCHED",summary:"Enviando comando homologado para a estação..."});try{if(o.code==="SYNC_TELEMETRY_NOW"){const s=await A.refreshMachineTelemetryNow(e,m);P({taskId:null,label:o.label,status:s!=null&&s.refreshed_live?"COMPLETED":"DISPATCHED",summary:p((s==null?void 0:s.message)||(s!=null&&s.refreshed_live?"Telemetria atualizada em tempo real.":"Solicitação enfileirada para o próximo ciclo do agente."))})}else{const s=await A.dispatchAuthorizedTask(e,{machineId:m,taskCode:o.code,parameters:{},reason:`Ação rápida via Central de Mensagens (${o.label})`}),r=(s==null?void 0:s.task)||null;P({taskId:(r==null?void 0:r.task_id)||null,label:o.label,status:(r==null?void 0:r.status)||"DISPATCHED",summary:p((r==null?void 0:r.output_summary)||(s==null?void 0:s.message)||"Comando na fila do agente Windows aguardando retorno.")})}}catch(s){P({taskId:null,label:o.label,status:"FAILED",summary:(s==null?void 0:s.message)||"Falha ao enviar ação remota."})}finally{Le(null)}}},Oe=n.useMemo(()=>{const o=Ne(ue.trim());return f.filter(s=>{if(!o)return!0;const r=d.find(u=>Number(u.id)===Number(s.unit_id));return Ne([s.hostname,s.ip_address,s.unit_name,s.sector_name,s.sector_code,r==null?void 0:r.neighborhood].join(" ")).includes(o)}).sort((s,r)=>String(s.hostname||"").localeCompare(String(r.hostname||""),"pt-BR"))},[f,d,ue]),ct=async()=>{const o=c==null?void 0:c.ip_address;if(o)try{await navigator.clipboard.writeText(o),Te(!0),setTimeout(()=>Te(!1),1600)}catch{}},dt=o=>{ie(o),setTimeout(()=>{var s;(s=xe.current)==null||s.focus()},0)},Be=n.useMemo(()=>{const o=[];let s="";for(const r of O){const i=Pt(r.created_at);i&&i!==s&&(o.push({type:"date",key:`date-${r.id}-${i}`,label:i}),s=i),o.push({type:"msg",key:`msg-${r.id}`,data:r})}return o},[O]);return t.jsxs(Rt,{"data-testid":"messages-inbox-view",children:[t.jsxs(Dt,{$mobileHidden:X,"aria-label":"Fila de conversas da rede",children:[t.jsxs(Mt,{children:[t.jsxs(Ot,{children:[t.jsx("div",{className:"q-title-wrap",children:t.jsx("h1",{children:"Mensagens"})}),t.jsxs("div",{className:"q-actions",children:[t.jsx(v,{type:"button",$iconOnly:!0,$active:L,onClick:rt,title:L?"Desativar alerta sonoro":"Ativar alerta sonoro discreto","aria-label":L?"Desativar alerta sonoro":"Ativar alerta sonoro",children:L?t.jsx(ht,{size:14}):t.jsx(xt,{size:14})}),t.jsx(v,{type:"button",$iconOnly:!0,onClick:()=>_(),title:"Atualizar fila de mensagens","aria-label":"Atualizar fila de mensagens",children:t.jsx(gt,{size:13})}),w&&t.jsxs(v,{type:"button",$primary:!0,onClick:()=>{pe(""),B(!0)},title:"Iniciar conversa proativa com qualquer estação",children:[t.jsx(Qe,{size:13}),t.jsx("span",{children:"Nova"})]})]})]}),t.jsxs(Bt,{role:"tablist","aria-label":"Filtro de atendimento",children:[t.jsxs($e,{type:"button",role:"tab","aria-selected":y==="ALL",$active:y==="ALL",onClick:()=>M("ALL"),children:[t.jsx("span",{children:"Todas"}),t.jsx("span",{className:"cnt",children:z.total_conversations})]}),t.jsxs($e,{type:"button",role:"tab","aria-selected":y==="PENDING",$active:y==="PENDING",$highlight:z.pending_conversations>0,onClick:()=>M("PENDING"),children:[t.jsx("span",{children:"Pendentes"}),t.jsx("span",{className:"cnt",children:z.pending_conversations})]}),t.jsxs($e,{type:"button",role:"tab","aria-selected":y==="ANSWERED",$active:y==="ANSWERED",onClick:()=>M("ANSWERED"),children:[t.jsx("span",{children:"Atendidas"}),t.jsx("span",{className:"cnt",children:z.answered_conversations})]})]}),t.jsxs(Xe,{children:[t.jsx(Ke,{size:13}),t.jsx("input",{type:"text","aria-label":"Buscar conversa por estação, usuário, setor ou texto",placeholder:"Buscar usuário, estação, setor ou texto...",value:N,onChange:o=>ae(o.target.value)}),N&&t.jsx("button",{type:"button",className:"clear-btn",onClick:()=>ae(""),"aria-label":"Limpar busca",children:t.jsx(ve,{size:12})})]}),t.jsxs(Ht,{children:[t.jsxs("select",{"aria-label":"Filtrar conversas por bairro",value:S,onChange:o=>{ke(o.target.value),se("ALL")},children:[t.jsx("option",{value:"ALL",children:"Todos os bairros"}),at.map(o=>t.jsx("option",{value:o,children:we(o)},o))]}),t.jsxs("select",{"aria-label":"Filtrar conversas por unidade",value:q,onChange:o=>se(o.target.value),children:[t.jsx("option",{value:"ALL",children:"Todas as unidades"}),nt.map(o=>t.jsx("option",{value:o.id,children:p(o.name)},o.id))]})]}),t.jsxs(Vt,{children:[t.jsx("span",{children:z.pending_messages>0?`${z.pending_messages} mensagem(ns) aguardando`:"Fila em dia"}),t.jsx("button",{type:"button",onClick:()=>tt(o=>o==="RECENT"?"OLDEST_PENDING":"RECENT"),title:"Alternar ordenação da fila",children:re==="RECENT"?"Ordem: Recentes":"Ordem: Maior espera"})]})]}),t.jsx(Gt,{children:Ue?t.jsxs(G,{children:[t.jsx("strong",{children:"Carregando fila..."}),t.jsx("p",{children:"Buscando conversas em tempo real de todas as unidades."})]}):De.length===0?t.jsxs(G,{children:[t.jsx(bt,{size:24,color:g.colors.brandPrimary}),t.jsx("strong",{children:y==="PENDING"?"Nenhuma mensagem pendente":"Nenhuma conversa encontrada"}),t.jsx("p",{children:y==="PENDING"?"Todas as estações da rede já foram respondidas ou marcadas como atendidas.":'Ajuste os filtros ou clique em "+ Nova" para iniciar um chat com qualquer estação.'}),y!=="ALL"&&t.jsx(v,{type:"button",onClick:()=>M("ALL"),children:"Ver todas as conversas"})]}):De.map(o=>{const s=Number(m)===Number(o.machine_id),r=Number(o.pending_messages_count||0),i=We(o,h),u=i.visual||ft.NORMAL,I=o.last_message,mt=(I==null?void 0:I.direction)==="SERVER_TO_CLIENT"?"TI: ":"",ut=I!=null&&I.message?`${mt}${p(I.message)}`:"Sem mensagens registradas";return t.jsxs(Wt,{type:"button",$selected:s,$pending:r>0,$statusColor:u.accent,onClick:()=>{Y(Number(o.machine_id)),Z(!0)},"data-testid":`inbox-conv-${o.machine_id}`,children:[t.jsxs("div",{className:"c-row-top",children:[t.jsxs("span",{className:"c-host-wrap",children:[t.jsx("span",{className:"c-dot",title:i.statusLabel}),t.jsx("span",{className:"c-host",children:p(o.hostname)})]}),t.jsxs("span",{className:"c-time-wrap",children:[t.jsx("span",{className:"c-time",children:Lt(o.last_activity_at,h)}),r>0&&t.jsx("span",{className:"c-badge",children:r})]})]}),t.jsxs("div",{className:"c-meta",children:[o.last_client_sender&&t.jsxs(t.Fragment,{children:[t.jsx("strong",{children:p(o.last_client_sender)}),t.jsx("span",{children:"·"})]}),t.jsxs("span",{children:[p(o.unit_name)," · ",p(o.sector_code||o.sector_name)]})]}),t.jsx("div",{className:"c-preview",children:ut})]},o.machine_id)})})]}),t.jsx(Qt,{$mobileHidden:!X,"aria-label":"Conversa selecionada",children:c?t.jsxs(t.Fragment,{children:[t.jsxs(qt,{children:[t.jsxs("div",{className:"th-left",children:[t.jsxs(Kt,{type:"button","data-inbox-mobile-back":"true",onClick:()=>Z(!1),"aria-label":"Voltar para a fila de conversas",children:[t.jsx(yt,{size:15}),t.jsx("span",{children:"Conversas"})]}),t.jsxs("div",{className:"th-id",children:[t.jsxs("div",{className:"th-title-row",children:[t.jsx("h2",{className:"th-host",children:p(c.hostname)}),c.last_client_sender&&t.jsx("span",{className:"th-sender-pill",children:p(c.last_client_sender)}),t.jsx("span",{className:"th-mono",children:c.ip_address})]}),t.jsx("div",{className:"th-sub",children:t.jsxs("span",{children:[c.unit_neighborhood?`${p(c.unit_neighborhood)} · `:"",p(c.unit_name)," ·"," ",p(c.sector_name)]})})]})]}),t.jsxs("div",{className:"th-actions",children:[w&&Number(c.pending_messages_count||0)>0&&t.jsxs(v,{type:"button",$active:!0,disabled:ce,onClick:it,title:"Zera a pendência sem precisar enviar nova resposta","data-testid":"inbox-ack-btn",children:[t.jsx(Ye,{size:13}),t.jsx("span",{className:"th-hide-sm",children:ce?"Salvando...":"Marcar atendida"})]}),V&&Se&&t.jsxs(v,{type:"button",onClick:()=>Se(V),title:"Abrir esta estação no Digital Twin 3D","data-testid":"inbox-open-map-btn",children:[t.jsx(_t,{size:13}),t.jsx("span",{className:"th-hide-sm",children:"Mapa 3D"})]}),t.jsx(v,{type:"button",$iconOnly:!0,$active:de,onClick:()=>me(o=>!o),title:de?"Ocultar painel de contexto":"Exibir painel de contexto","aria-label":"Alternar painel de contexto da estação",children:t.jsx(jt,{size:14})})]})]}),c.health_status==="OFFLINE"&&t.jsxs(Yt,{role:"status",children:[t.jsx(wt,{size:14}),t.jsx("span",{children:"Estação offline no momento — sua mensagem ficará na fila e aparecerá na tela do usuário assim que o computador reconectar."})]}),t.jsx(Jt,{ref:U,"data-testid":"inbox-message-stream",children:ne?t.jsx(G,{children:t.jsx("strong",{children:"Carregando histórico..."})}):Be.length===0?t.jsxs(G,{children:[t.jsx(qe,{size:22,color:F}),t.jsxs("strong",{children:["Inicie o atendimento com ",p(c.hostname)]}),t.jsx("p",{children:"Envie uma mensagem abaixo para abrir o balão de chat diretamente na área de trabalho do usuário conectado."})]}):Be.map(o=>{if(o.type==="date")return t.jsx(Xt,{children:t.jsx("span",{children:o.label})},o.key);const s=o.data,r=s.direction==="SERVER_TO_CLIENT",i=s.created_at?new Date(s.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"",u=Number(s.delivered_to_agent)===1;return t.jsx(Zt,{$fromTi:r,children:t.jsxs(Ut,{$fromTi:r,children:[t.jsxs("div",{className:"b-head",children:[t.jsx("span",{className:"b-sender",children:p(s.sender)}),i&&t.jsx("span",{className:"b-time",children:i})]}),t.jsx("div",{className:"b-text",children:p(s.message)}),r&&t.jsx("div",{className:"b-delivery","data-delivery-state":u?"delivered":"queued",children:u?t.jsxs(t.Fragment,{children:[t.jsx(vt,{size:12}),t.jsx("span",{children:"Entregue no PC"})]}):t.jsxs(t.Fragment,{children:[t.jsx(Nt,{size:11}),t.jsx("span",{children:"Na fila do agente"})]})})]})},o.key)})}),t.jsx(eo,{children:w?t.jsxs(t.Fragment,{children:[t.jsxs(to,{"aria-label":"Respostas rápidas homologadas",children:[t.jsx("span",{className:"qr-label",children:"Respostas rápidas:"}),zt.map(o=>t.jsx(oo,{type:"button",onClick:()=>dt(o.text),children:o.label},o.id))]}),Ee&&t.jsx("div",{role:"alert",style:{fontSize:"0.74rem",color:g.colors.status.CRITICAL,fontWeight:600},children:Ee}),t.jsxs(so,{onSubmit:Me,children:[t.jsxs("div",{className:"textarea-box",children:[t.jsx("textarea",{ref:xe,rows:2,maxLength:500,"aria-label":`Responder para ${c.hostname}`,placeholder:`Responder para ${p(c.hostname)}...`,value:J,onChange:o=>ie(o.target.value),onKeyDown:o=>{o.key==="Enter"&&!o.shiftKey&&(o.preventDefault(),Me())}}),t.jsxs("span",{className:"char-count",children:[J.length,"/500"]})]}),t.jsxs("button",{type:"submit",className:"send-btn",disabled:le||!J.trim(),"data-testid":"inbox-send-btn",children:[t.jsx($t,{size:14}),t.jsx("span",{children:le?"Enviando...":"Enviar"})]})]})]}):t.jsxs(ro,{"data-testid":"inbox-readonly-banner",children:["Modo somente leitura (",(a==null?void 0:a.role)==="DEMO"?"Teste (Demo)":(a==null?void 0:a.role)==="VIEWER"?"Gestão":(a==null?void 0:a.role)||"Gestão","): apenas Suporte N1 ou Admin N2 pode responder mensagens ou marcar conversas como atendidas."]})})]}):t.jsxs(ao,{children:[t.jsx("div",{className:"et-icon",children:t.jsx(qe,{size:22})}),t.jsx("h2",{children:"Central Unificada de Atendimento"}),t.jsx("p",{children:"Selecione uma conversa na fila ao lado para responder em tempo real ou inicie um novo chamado direto com qualquer computador da rede de saúde."}),w&&t.jsxs(v,{type:"button",$primary:!0,onClick:()=>{pe(""),B(!0)},children:[t.jsx(Qe,{size:14}),t.jsx("span",{children:"Iniciar nova conversa"})]})]})}),de&&c&&ee&&t.jsxs(t.Fragment,{children:[t.jsx(no,{onClick:()=>me(!1),"aria-hidden":"true"}),t.jsxs(io,{"aria-label":"Contexto técnico da estação",children:[t.jsxs("div",{className:"ctx-overlay-head",children:[t.jsx("span",{children:"Detalhes da estação"}),t.jsx(v,{type:"button",$iconOnly:!0,onClick:()=>me(!1),"aria-label":"Fechar detalhes da estação",children:t.jsx(ve,{size:14})})]}),t.jsxs(te,{children:[t.jsx("span",{className:"cb-title",children:"Estado operacional"}),t.jsxs(lo,{$color:((He=ee.visual)==null?void 0:He.text)||g.colors.textPrimary,$bg:((Ve=ee.visual)==null?void 0:Ve.pillBg)||"rgba(30,36,32,0.08)",children:[t.jsx("span",{className:"dot"}),t.jsx("span",{children:ee.statusLabel})]}),t.jsxs(oe,{children:[t.jsx("span",{className:"lbl",children:"IPv4"}),t.jsxs("span",{className:"val",children:[c.ip_address||"—",c.ip_address&&t.jsx("button",{type:"button",onClick:ct,title:"Copiar IPv4",style:{border:"none",background:"transparent",padding:2,cursor:"pointer",color:ze?g.colors.brandPrimary:g.colors.textMuted,display:"inline-flex"},children:ze?t.jsx(Ye,{size:12}):t.jsx(St,{size:12})})]})]}),t.jsxs(oe,{children:[t.jsx("span",{className:"lbl",children:"Agente"}),t.jsx("span",{className:"val",children:Ft(c.agent_version)})]}),t.jsxs(oe,{children:[t.jsx("span",{className:"lbl",children:"Spooler"}),t.jsx("span",{className:"val",style:{color:Number(c.spooler_running)?g.colors.status.NORMAL:g.colors.status.CRITICAL},children:Number(c.spooler_running)?"Ativo":"Parado"})]}),c.health_status==="OFFLINE"&&c.last_seen_at&&t.jsxs(oe,{children:[t.jsx("span",{className:"lbl",children:"Desligado há"}),t.jsx("span",{className:"val",children:kt(Math.max(0,Math.floor((h-Date.parse(c.last_seen_at))/1e3)))})]})]}),t.jsxs(te,{children:[t.jsx("span",{className:"cb-title",children:"Telemetria ao vivo"}),t.jsxs(co,{children:[t.jsxs("div",{className:"m-tile",children:[t.jsx("span",{className:"m-lbl",children:"CPU"}),t.jsxs("span",{className:"m-val",children:[Number(c.cpu_usage_pct||0).toFixed(0),"%"]})]}),t.jsxs("div",{className:"m-tile",children:[t.jsx("span",{className:"m-lbl",children:"RAM"}),t.jsxs("span",{className:"m-val",children:[Number(c.ram_usage_pct||0).toFixed(0),"%"]})]}),t.jsxs("div",{className:"m-tile",children:[t.jsx("span",{className:"m-lbl",children:"Disco C:"}),t.jsxs("span",{className:"m-val",children:[Number(c.disk_usage_pct||0).toFixed(0),"%"]})]}),t.jsxs("div",{className:"m-tile",children:[t.jsx("span",{className:"m-lbl",children:"Temp."}),t.jsx("span",{className:"m-val",children:c.temperature_c!==null&&c.temperature_c!==void 0?`${Number(c.temperature_c).toFixed(0)}°C`:"—"})]})]})]}),fe.length>0&&t.jsxs(te,{children:[t.jsxs("span",{className:"cb-title",children:["Alertas abertos (",fe.length,")"]}),fe.slice(0,3).map(o=>t.jsx("div",{style:{padding:"7px 9px",borderRadius:g.radius.sm,background:o.severity==="CRITICAL"?g.colors.statusBg.CRITICAL:g.colors.statusBg.WARNING,color:o.severity==="CRITICAL"?g.colors.status.CRITICAL:g.colors.status.WARNING,fontSize:"0.72rem",fontWeight:600,lineHeight:1.35},children:p(o.message||o.title||o.alert_type)},o.id))]}),w&&t.jsxs(te,{children:[t.jsx("span",{className:"cb-title",children:"Ações rápidas de suporte"}),Tt.map(o=>{const s=o.Icon,r=he===o.code;return t.jsxs(mo,{type:"button",disabled:!!he,onClick:()=>lt(o),"data-testid":`inbox-action-${o.code}`,children:[t.jsxs("span",{className:"qa-left",children:[t.jsx(s,{size:14}),t.jsx("span",{children:o.label})]}),t.jsx("span",{className:"qa-state",children:r?"Enviando...":"Executar"})]},o.code)}),C&&t.jsxs(uo,{"data-testid":"inbox-action-feedback",children:[t.jsxs("div",{className:"af-head",children:[t.jsx("span",{children:C.label}),t.jsx("span",{style:{color:C.status==="COMPLETED"?g.colors.status.NORMAL:C.status==="FAILED"?g.colors.status.CRITICAL:g.colors.status.WARNING},children:C.status==="COMPLETED"?"Concluído":C.status==="FAILED"?"Falha":"Na fila"})]}),t.jsx("div",{className:"af-body",children:C.summary})]})]})]})]}),st&&t.jsx(po,{onClick:()=>B(!1),children:t.jsxs(ho,{onClick:o=>o.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Iniciar nova conversa com estação",children:[t.jsxs("div",{className:"m-head",children:[t.jsx("h3",{children:"Iniciar nova conversa"}),t.jsx(v,{type:"button",$iconOnly:!0,onClick:()=>B(!1),"aria-label":"Fechar",children:t.jsx(ve,{size:14})})]}),t.jsx("div",{className:"m-search",children:t.jsxs(Xe,{children:[t.jsx(Ke,{size:13}),t.jsx("input",{type:"text",autoFocus:!0,placeholder:"Filtrar por hostname, IP, unidade ou setor...",value:ue,onChange:o=>pe(o.target.value)})]})}),t.jsx("div",{className:"m-list",children:Oe.length===0?t.jsx(G,{children:t.jsx("strong",{children:"Nenhuma estação encontrada"})}):Oe.map(o=>t.jsxs(xo,{type:"button",onClick:()=>{Y(Number(o.id)),Z(!0),B(!1),setTimeout(()=>{var s;return(s=xe.current)==null?void 0:s.focus()},60)},children:[t.jsxs("div",{className:"pr-left",children:[t.jsx("span",{className:"pr-host",children:p(o.hostname)}),t.jsxs("span",{className:"pr-meta",children:[p(o.unit_name)," · ",p(o.sector_name)]})]}),t.jsx("span",{className:"pr-right",children:o.ip_address})]},o.id))})]})})]})}export{bo as default};
