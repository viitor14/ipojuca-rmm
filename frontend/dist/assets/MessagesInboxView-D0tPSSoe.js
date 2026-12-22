import{r as n,A,f as p,V as Ke,X as ve,a4 as Ne,Z as bt,d as Ye,j as t,aw as ft,ax as yt,G as _t,K as Xe,C as Ze,Q as $e,o as jt,ay as g,at as wt,e as Je,aq as vt,T as Ue,az as Nt,aA as $t,l as St,M as R,aB as kt,m as Ct,aC as It,a9 as At,aD as Lt,ad as Et,a0 as zt,H as Tt,aE as Ft,h as l}from"./index-MSsQIv21.js";const Pt=[{id:"checking",label:"Verificando agora",text:"Olá! Já estamos verificando sua estação agora. Assim que concluir, aviso por aqui."},{id:"spooler",label:"Spooler reiniciado",text:"Reiniciamos o serviço de impressão da sua estação. Pode testar imprimir novamente?"},{id:"cache",label:"Temporários limpos",text:"Executamos a limpeza de arquivos temporários da estação. O desempenho melhorou?"},{id:"closing",label:"Encerramento",text:"Atendimento concluído por aqui. Caso volte a ocorrer, pode chamar novamente neste canal."}],Rt=[{code:"SYNC_TELEMETRY_NOW",label:"Coletar telemetria",Icon:Et},{code:"RESTART_SPOOLER",label:"Reiniciar spooler",Icon:zt},{code:"COLLECT_NETWORK_DIAG",label:"Diagnóstico de rede",Icon:Tt},{code:"CLEAR_TEMP_CACHE",label:"Limpar temporários",Icon:Ft}];function Se(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}function et(){try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return;const a=new e,d=a.currentTime;[587.33,880].forEach((b,h)=>{const x=a.createOscillator(),j=a.createGain();x.type="sine",x.frequency.setValueAtTime(b,d+h*.11),j.gain.setValueAtTime(1e-4,d+h*.11),j.gain.exponentialRampToValueAtTime(.055,d+h*.11+.02),j.gain.exponentialRampToValueAtTime(1e-4,d+h*.11+.22),x.connect(j),j.connect(a.destination),x.start(d+h*.11),x.stop(d+h*.11+.24)}),setTimeout(()=>{a.close().catch(()=>{})},500)}catch{}}function Dt(e,a){if(!e)return"";const d=Date.parse(e);if(!Number.isFinite(d))return"";const f=Math.max(0,Math.floor((a-d)/1e3));if(f<60)return"agora";if(f<3600)return`${Math.floor(f/60)}m`;const b=new Date(d),h=new Date(a);return b.getDate()===h.getDate()&&b.getMonth()===h.getMonth()&&b.getFullYear()===h.getFullYear()?b.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):b.toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit"})}function Mt(e){if(!e)return"";const a=new Date(e);if(Number.isNaN(a.getTime()))return"";const d=new Date,f=new Date;f.setDate(d.getDate()-1);const b=(h,x)=>h.getDate()===x.getDate()&&h.getMonth()===x.getMonth()&&h.getFullYear()===x.getFullYear();return b(a,d)?"Hoje":b(a,f)?"Ontem":a.toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit",year:"numeric"})}function Ot(e){const a=String(e||"").match(/(\d+\.\d+(?:\.\d+)?)/);return a?`v${a[1]}`:e?`v${e}`:"—"}const Bt=l.div`
  position: relative;
  height: 100%;
  width: 100%;
  display: flex;
  background: ${({theme:e})=>e.colors.bgCanvas};
  color: ${({theme:e})=>e.colors.textPrimary};
  overflow: hidden;
  min-height: 0;
  min-width: 0;
`,Ht=l.aside`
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
`,Wt=l.div`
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
`,Gt=l.div`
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
  color: ${({$primary:e,$active:a,theme:d})=>e?"#FFFFFF":a?R:d.colors.textSecondary};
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
`,Vt=l.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 4px;
  padding: 3px;
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: ${({theme:e})=>e.radius.sm};
`,ke=l.button`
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
    color: ${({$highlight:e,theme:a})=>e?R:a.colors.textSecondary};
  }
`,tt=l.div`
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
`,Qt=l.div`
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
`,qt=l.div`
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
`,Kt=l.div`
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
`,Yt=l.button`
  width: 100%;
  text-align: left;
  border: none;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-left: 3px solid
    ${({$pending:e,$selected:a,theme:d})=>e?R:a?d.colors.brandPrimary:"transparent"};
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
    background: ${R};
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
`,V=l.div`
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
`,Xt=l.section`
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
`,Zt=l.button`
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
`,Jt=l.header`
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
`,Ut=l.div`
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
`,eo=l.div`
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
`,to=l.div`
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
`,oo=l.div`
  display: flex;
  justify-content: ${({$fromTi:e})=>e?"flex-end":"flex-start"};
`,so=l.div`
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
`,ro=l.div`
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
`,ao=l.div`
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
`,no=l.button`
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
`,io=l.form`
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
`,lo=l.div`
  padding: 10px 12px;
  border-radius: ${({theme:e})=>e.radius.sm};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  font-size: 0.76rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,co=l.div`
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
    color: ${R};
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
`,mo=l.div`
  display: none;

  @media (max-width: 1339px) {
    display: block;
    position: absolute;
    inset: 0;
    z-index: 24;
    background: rgba(15, 23, 42, 0.22);
  }
`,uo=l.aside`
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
`,se=l.div`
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
`,po=l.span`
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
`,ho=l.div`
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
`,re=l.div`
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
`,xo=l.button`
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
`,go=l.div`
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
`,bo=l.div`
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(18, 24, 21, 0.42);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,fo=l.div`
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
`,yo=l.button`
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
`;function jo({token:e,currentUser:a,units:d=[],allMachines:f=[],alerts:b=[],nowTimestamp:h=Date.now(),targetMachineRequest:x=null,latestMessageEvent:j=null,latestAckEvent:Q=null,latestDeliveredEvent:q=null,latestTaskEvent:K=null,onOpenMachineInMap:Ce,onRefreshUnits:L}){var Ve,Qe;const w=(a==null?void 0:a.role)==="TECH_N1"||(a==null?void 0:a.role)==="ADMIN_N2",[D,M]=n.useState([]),[E,ot]=n.useState({total_conversations:0,pending_conversations:0,pending_messages:0,answered_conversations:0}),[st,rt]=n.useState(!0),[y,O]=n.useState("ALL"),[$,ae]=n.useState("ALL"),[B,Y]=n.useState("ALL"),[ne,at]=n.useState("RECENT"),[N,X]=n.useState(""),[m,Z]=n.useState(null),[H,k]=n.useState([]),[ie,Ie]=n.useState(!1),[J,le]=n.useState(""),[ce,Ae]=n.useState(!1),[de,Le]=n.useState(!1),[Ee,z]=n.useState(""),[me,ue]=n.useState(()=>{try{return typeof window<"u"?window.innerWidth>=1340:!0}catch{return!0}}),[U,ee]=n.useState(()=>!!(x!=null&&x.machineId)),[T,nt]=n.useState(()=>{try{return window.localStorage.getItem("rmm.inboxSound")==="1"}catch{return!1}}),[it,W]=n.useState(!1),[pe,he]=n.useState(""),[ze,Te]=n.useState(!1),[xe,Fe]=n.useState(null),[C,F]=n.useState(null),te=n.useRef(null),ge=n.useRef(null),Pe=n.useRef(!1),be=n.useRef(""),fe=n.useRef(L);fe.current=L;const S=n.useRef(m);S.current=m;const Re=n.useRef(T);Re.current=T;const lt=()=>{nt(o=>{const s=!o;try{window.localStorage.setItem("rmm.inboxSound",s?"1":"0")}catch{}return s&&et(),s})},_=n.useCallback(async({qOverride:o}={})=>{if(e)try{const s=await A.getMessagesInbox(e,{sort:ne,q:o!==void 0?o:N.trim()||void 0,limit:200}),r=Array.isArray(s==null?void 0:s.conversations)?s.conversations:[];M(r),s!=null&&s.summary&&ot(s.summary),Pe.current||(Pe.current=!0,!S.current&&r.length>0&&Z(Number(r[0].machine_id)))}catch{}finally{rt(!1)}},[e,ne,N]);n.useEffect(()=>{const o=setTimeout(()=>{_()},N?180:0);return()=>clearTimeout(o)},[_,N]),n.useEffect(()=>{if(!(x!=null&&x.machineId))return;const o=Number(x.machineId);Z(o),ee(!0),O("ALL"),ae("ALL"),Y("ALL"),X("")},[x]);const De=n.useCallback(async o=>{if(!e||!o){k([]);return}Ie(!0),z("");try{const s=await A.getMachineMessages(e,o);Number(S.current)===Number(o)&&k(Array.isArray(s==null?void 0:s.messages)?s.messages:[])}catch{Number(S.current)===Number(o)&&k([])}finally{Number(S.current)===Number(o)&&Ie(!1)}},[e]);n.useEffect(()=>{F(null),z(""),m?De(m):k([])},[m,De]),n.useEffect(()=>{te.current&&(te.current.scrollTop=te.current.scrollHeight)},[H.length,m]),n.useEffect(()=>{const o=j==null?void 0:j.event;if(!o||!o.machine_id)return;const s=Number(o.machine_id);o.direction==="CLIENT_TO_SERVER"&&Re.current&&et(),Number(S.current)===s&&k(r=>o.id!==void 0&&r.some(i=>Number(i.id)===Number(o.id))?r:[...r,o]),_()},[j,_]),n.useEffect(()=>{const o=Q==null?void 0:Q.event;if(!o||!o.machine_id)return;const s=Number(o.machine_id);M(r=>r.map(i=>Number(i.machine_id)===s?{...i,pending_messages_count:0,oldest_pending_at:null}:i)),_()},[Q,_]),n.useEffect(()=>{const o=q==null?void 0:q.event;if(!o||!o.machine_id||!Array.isArray(o.message_ids))return;const s=Number(o.machine_id),r=new Set(o.message_ids.map(i=>Number(i)));Number(S.current)===s&&k(i=>i.map(u=>r.has(Number(u.id))?{...u,delivered_to_agent:1}:u)),M(i=>i.map(u=>Number(u.machine_id)!==s||!u.last_message||!r.has(Number(u.last_message.id))?u:{...u,last_message:{...u.last_message,delivered_to_agent:1}}))},[q]),n.useEffect(()=>{const o=K==null?void 0:K.event;!o||!o.machine_id||Number(o.machine_id)===Number(S.current)&&F(s=>!s||s.taskId&&s.taskId!==o.task_id?s:{...s,status:o.status||s.status,summary:p(o.output_summary||(o.status==="COMPLETED"?"Ação concluída no agente.":"Execução atualizada."))})},[K]);const P=n.useMemo(()=>{const o=new Map;for(const s of f)o.set(Number(s.id),s);return o},[f]),ct=n.useMemo(()=>{const o=new Set;for(const s of d){const r=Ke(s);o.add(r)}return Array.from(o).sort((s,r)=>s===ve?1:r===ve?-1:Ne(s).localeCompare(Ne(r),"pt-BR"))},[d]),dt=n.useMemo(()=>d.filter(o=>$==="ALL"?!0:Ke(o)===$).sort((o,s)=>p(o.name).localeCompare(p(s.name),"pt-BR")),[d,$]),Me=n.useMemo(()=>{const o=Se(N.trim());return D.map(r=>{const i=P.get(Number(r.machine_id));return i?{...r,hostname:i.hostname||r.hostname,ip_address:i.ip_address||r.ip_address,health_status:i.health_status||r.health_status,last_seen_at:i.last_seen_at||r.last_seen_at,idle_seconds:i.idle_seconds??r.idle_seconds,cpu_usage_pct:i.cpu_usage_pct??r.cpu_usage_pct,ram_usage_pct:i.ram_usage_pct??r.ram_usage_pct,disk_usage_pct:i.disk_usage_pct??r.disk_usage_pct,temperature_c:i.temperature_c??r.temperature_c,spooler_running:i.spooler_running??r.spooler_running,agent_version:i.agent_version||r.agent_version}:r}).filter(r=>y==="PENDING"&&Number(r.pending_messages_count||0)<=0||y==="ANSWERED"&&Number(r.pending_messages_count||0)>0||$!=="ALL"&&(r.unit_neighborhood?r.unit_neighborhood:ve)!==$||B!=="ALL"&&Number(r.unit_id)!==Number(B)?!1:(o&&D.length>0,!0))},[D,P,y,$,B,N]),c=n.useMemo(()=>{if(!m)return null;const o=D.find(i=>Number(i.machine_id)===Number(m)),s=P.get(Number(m));if(o)return s?{...o,hostname:s.hostname||o.hostname,ip_address:s.ip_address||o.ip_address,health_status:s.health_status||o.health_status,last_seen_at:s.last_seen_at||o.last_seen_at,idle_seconds:s.idle_seconds??o.idle_seconds,cpu_usage_pct:s.cpu_usage_pct??o.cpu_usage_pct,ram_usage_pct:s.ram_usage_pct??o.ram_usage_pct,disk_usage_pct:s.disk_usage_pct??o.disk_usage_pct,temperature_c:s.temperature_c??o.temperature_c,spooler_running:s.spooler_running??o.spooler_running,agent_version:s.agent_version||o.agent_version,unit_name:s.unit_name||o.unit_name,unit_neighborhood:s.unit_neighborhood!==void 0?s.unit_neighborhood:o.unit_neighborhood,sector_name:s.sector_name||o.sector_name,sector_code:s.sector_code||o.sector_code}:o;if(!s)return null;const r=d.find(i=>Number(i.id)===Number(s.unit_id));return{machine_id:Number(s.id),hostname:s.hostname,ip_address:s.ip_address,health_status:s.health_status,is_revoked:Number(s.is_revoked||0),last_seen_at:s.last_seen_at||null,idle_seconds:Number(s.idle_seconds||0),agent_version:s.agent_version||null,cpu_usage_pct:Number(s.cpu_usage_pct||0),ram_usage_pct:Number(s.ram_usage_pct||0),disk_usage_pct:Number(s.disk_usage_pct||0),temperature_c:s.temperature_c??null,spooler_running:Number(s.spooler_running||0),unit_id:Number(s.unit_id),unit_name:s.unit_name||(r==null?void 0:r.name)||"Unidade",unit_code:s.unit_code||(r==null?void 0:r.code)||"UNI",unit_neighborhood:bt(r||{neighborhood:s.unit_neighborhood}),sector_id:Number(s.sector_id),sector_name:s.sector_name||"Setor",sector_code:s.sector_code||"SET",pending_messages_count:Number(s.pending_messages_count||0),total_messages_count:0,last_client_sender:null,last_message:null,last_activity_at:null}},[m,D,P,d]),G=m?P.get(Number(m))||c:null,oe=n.useMemo(()=>G?Ye(G,h):null,[G,h]),ye=n.useMemo(()=>m?b.filter(o=>Number(o.machine_id)===Number(m)&&o.status==="OPEN"):[],[b,m]),Oe=async o=>{o&&o.preventDefault();const s=J.trim();if(!(!s||!m||!w||ce)){Ae(!0),z("");try{const r=await A.sendMachineMessage(e,m,s);le(""),r!=null&&r.message&&k(i=>i.some(u=>Number(u.id)===Number(r.message.id))?i:[...i,r.message]),await _(),L&&L()}catch(r){z((r==null?void 0:r.message)||"Falha ao enviar mensagem.")}finally{Ae(!1)}}},mt=async()=>{if(!(!m||!w||de)){Le(!0),z("");try{await A.ackMachineMessages(e,m),M(o=>o.map(s=>Number(s.machine_id)===Number(m)?{...s,pending_messages_count:0,oldest_pending_at:null}:s)),await _(),L&&L()}catch(o){z((o==null?void 0:o.message)||"Não foi possível marcar a conversa como atendida.")}finally{Le(!1)}}},_e=Number((c==null?void 0:c.pending_messages_count)||0),je=n.useRef(_);je.current=_,n.useEffect(()=>{if(!e||!w||!m||ie||_e<=0||!(U||typeof window<"u"&&window.innerWidth>=900))return;const s=`${m}:${_e}:${H.length}`;if(be.current===s)return;be.current=s;const r=Number(m);M(i=>i.map(u=>Number(u.machine_id)===r?{...u,pending_messages_count:0,oldest_pending_at:null}:u)),A.ackMachineMessages(e,r).then(()=>{je.current&&je.current(),fe.current&&fe.current()}).catch(()=>{be.current=""})},[e,w,m,ie,_e,U,H.length]);const ut=async o=>{if(!(!m||!w||xe)){Fe(o.code),F({taskId:null,label:o.label,status:"DISPATCHED",summary:"Enviando comando homologado para a estação..."});try{if(o.code==="SYNC_TELEMETRY_NOW"){const s=await A.refreshMachineTelemetryNow(e,m);F({taskId:null,label:o.label,status:s!=null&&s.refreshed_live?"COMPLETED":"DISPATCHED",summary:p((s==null?void 0:s.message)||(s!=null&&s.refreshed_live?"Telemetria atualizada em tempo real.":"Solicitação enfileirada para o próximo ciclo do agente."))})}else{const s=await A.dispatchAuthorizedTask(e,{machineId:m,taskCode:o.code,parameters:{},reason:`Ação rápida via Central de Mensagens (${o.label})`}),r=(s==null?void 0:s.task)||null;F({taskId:(r==null?void 0:r.task_id)||null,label:o.label,status:(r==null?void 0:r.status)||"DISPATCHED",summary:p((r==null?void 0:r.output_summary)||(s==null?void 0:s.message)||"Comando na fila do agente Windows aguardando retorno.")})}}catch(s){F({taskId:null,label:o.label,status:"FAILED",summary:(s==null?void 0:s.message)||"Falha ao enviar ação remota."})}finally{Fe(null)}}},Be=n.useMemo(()=>{const o=Se(pe.trim());return f.filter(s=>{if(!o)return!0;const r=d.find(u=>Number(u.id)===Number(s.unit_id));return Se([s.hostname,s.ip_address,s.unit_name,s.sector_name,s.sector_code,r==null?void 0:r.neighborhood].join(" ")).includes(o)}).sort((s,r)=>String(s.hostname||"").localeCompare(String(r.hostname||""),"pt-BR"))},[f,d,pe]),pt=async()=>{const o=c==null?void 0:c.ip_address;if(o)try{await navigator.clipboard.writeText(o),Te(!0),setTimeout(()=>Te(!1),1600)}catch{}},ht=o=>{le(o),setTimeout(()=>{var s;(s=ge.current)==null||s.focus()},0)},He=n.useMemo(()=>{const o=[];let s="";for(const r of H){const i=Mt(r.created_at);i&&i!==s&&(o.push({type:"date",key:`date-${r.id}-${i}`,label:i}),s=i),o.push({type:"msg",key:`msg-${r.id}`,data:r})}return o},[H]),We=y!=="ALL"||$!=="ALL"||B!=="ALL"||!!N.trim(),Ge=()=>{O("ALL"),ae("ALL"),Y("ALL"),X("")};return t.jsxs(Bt,{"data-testid":"messages-inbox-view",children:[t.jsxs(Ht,{$mobileHidden:U,"aria-label":"Fila de conversas da rede",children:[t.jsxs(Wt,{children:[t.jsxs(Gt,{children:[t.jsx("div",{className:"q-title-wrap",children:t.jsx("h1",{children:"Mensagens"})}),t.jsxs("div",{className:"q-actions",children:[t.jsx(v,{type:"button",$iconOnly:!0,$active:T,onClick:lt,title:T?"Desativar alerta sonoro":"Ativar alerta sonoro discreto","aria-label":T?"Desativar alerta sonoro":"Ativar alerta sonoro",children:T?t.jsx(ft,{size:14}):t.jsx(yt,{size:14})}),t.jsx(v,{type:"button",$iconOnly:!0,onClick:()=>_(),title:"Atualizar fila de mensagens","aria-label":"Atualizar fila de mensagens",children:t.jsx(_t,{size:13})}),w&&t.jsxs(v,{type:"button",$primary:!0,onClick:()=>{he(""),W(!0)},title:"Iniciar conversa proativa com qualquer estação",children:[t.jsx(Xe,{size:13}),t.jsx("span",{children:"Nova"})]})]})]}),t.jsxs(Vt,{role:"tablist","aria-label":"Filtro de atendimento",children:[t.jsxs(ke,{type:"button",role:"tab","aria-selected":y==="ALL",$active:y==="ALL",onClick:()=>O("ALL"),children:[t.jsx("span",{children:"Todas"}),t.jsx("span",{className:"cnt",children:E.total_conversations})]}),t.jsxs(ke,{type:"button",role:"tab","aria-selected":y==="PENDING",$active:y==="PENDING",$highlight:E.pending_conversations>0,onClick:()=>O("PENDING"),children:[t.jsx("span",{children:"Pendentes"}),t.jsx("span",{className:"cnt",children:E.pending_conversations})]}),t.jsxs(ke,{type:"button",role:"tab","aria-selected":y==="ANSWERED",$active:y==="ANSWERED",onClick:()=>O("ANSWERED"),children:[t.jsx("span",{children:"Atendidas"}),t.jsx("span",{className:"cnt",children:E.answered_conversations})]})]}),t.jsxs(tt,{children:[t.jsx(Ze,{size:13}),t.jsx("input",{type:"text","aria-label":"Buscar conversa por estação, usuário, setor ou texto",placeholder:"Buscar usuário, estação, setor ou texto...",value:N,onChange:o=>X(o.target.value)}),N&&t.jsx("button",{type:"button",className:"clear-btn",onClick:()=>X(""),"aria-label":"Limpar busca",children:t.jsx($e,{size:12})})]}),t.jsxs(Qt,{children:[t.jsxs("select",{"aria-label":"Filtrar conversas por bairro",value:$,onChange:o=>{ae(o.target.value),Y("ALL")},children:[t.jsx("option",{value:"ALL",children:"Todos os bairros"}),ct.map(o=>t.jsx("option",{value:o,children:Ne(o)},o))]}),t.jsxs("select",{"aria-label":"Filtrar conversas por unidade",value:B,onChange:o=>Y(o.target.value),children:[t.jsx("option",{value:"ALL",children:"Todas as unidades"}),dt.map(o=>t.jsx("option",{value:o.id,children:p(o.name)},o.id))]})]}),t.jsxs(qt,{children:[t.jsxs("span",{children:[E.pending_messages>0?`${E.pending_messages} mensagem(ns) aguardando`:"Fila em dia",We&&t.jsxs(t.Fragment,{children:[" · ",t.jsx("button",{type:"button",onClick:Ge,style:{textDecoration:"underline",fontWeight:600},children:"Limpar filtros"})]})]}),t.jsx("button",{type:"button",onClick:()=>at(o=>o==="RECENT"?"OLDEST_PENDING":"RECENT"),title:"Alternar ordenação da fila",children:ne==="RECENT"?"Ordem: Recentes":"Ordem: Maior espera"})]})]}),t.jsx(Kt,{children:st?t.jsxs(V,{children:[t.jsx("strong",{children:"Carregando fila..."}),t.jsx("p",{children:"Buscando conversas em tempo real de todas as unidades."})]}):Me.length===0?t.jsxs(V,{children:[t.jsx(jt,{size:24,color:g.colors.brandPrimary}),t.jsx("strong",{children:y==="PENDING"?"Nenhuma mensagem pendente":"Nenhuma conversa encontrada"}),t.jsx("p",{children:y==="PENDING"?"Todas as estações da rede já foram respondidas ou marcadas como atendidas.":'Ajuste os filtros ou clique em "+ Nova" para iniciar um chat com qualquer estação.'}),We&&t.jsx(v,{type:"button",onClick:Ge,children:"Limpar filtros"})]}):Me.map(o=>{const s=Number(m)===Number(o.machine_id),r=Number(o.pending_messages_count||0),i=Ye(o,h),u=i.visual||wt.NORMAL,I=o.last_message,xt=(I==null?void 0:I.direction)==="SERVER_TO_CLIENT"?"TI: ":"",gt=I!=null&&I.message?`${xt}${p(I.message)}`:"Sem mensagens registradas";return t.jsxs(Yt,{type:"button",$selected:s,$pending:r>0,$statusColor:u.accent,onClick:()=>{Z(Number(o.machine_id)),ee(!0)},"data-testid":`inbox-conv-${o.machine_id}`,children:[t.jsxs("div",{className:"c-row-top",children:[t.jsxs("span",{className:"c-host-wrap",children:[t.jsx("span",{className:"c-dot",title:i.statusLabel}),t.jsx("span",{className:"c-host",children:p(o.hostname)})]}),t.jsxs("span",{className:"c-time-wrap",children:[t.jsx("span",{className:"c-time",children:Dt(o.last_activity_at,h)}),r>0&&t.jsx("span",{className:"c-badge",children:r})]})]}),t.jsxs("div",{className:"c-meta",children:[(()=>{const we=P.get(Number(o.machine_id)),qe=o.last_client_sender||(o.health_status!=="OFFLINE"?o.logged_user||(we==null?void 0:we.logged_user):null);return qe?t.jsxs(t.Fragment,{children:[t.jsx("strong",{children:p(qe)}),t.jsx("span",{children:"·"})]}):null})(),t.jsxs("span",{children:[p(o.unit_name)," · ",p(o.sector_code||o.sector_name)]})]}),t.jsx("div",{className:"c-preview",children:gt})]},o.machine_id)})})]}),t.jsx(Xt,{$mobileHidden:!U,"aria-label":"Conversa selecionada",children:c?t.jsxs(t.Fragment,{children:[t.jsxs(Jt,{children:[t.jsxs("div",{className:"th-left",children:[t.jsxs(Zt,{type:"button","data-inbox-mobile-back":"true",onClick:()=>ee(!1),"aria-label":"Voltar para a fila de conversas",children:[t.jsx(vt,{size:15}),t.jsx("span",{children:"Conversas"})]}),t.jsxs("div",{className:"th-id",children:[t.jsxs("div",{className:"th-title-row",children:[t.jsx("h2",{className:"th-host",children:p(c.hostname)}),c.last_client_sender&&t.jsx("span",{className:"th-sender-pill",children:p(c.last_client_sender)}),t.jsx("span",{className:"th-mono",children:c.ip_address})]}),t.jsx("div",{className:"th-sub",children:t.jsxs("span",{children:[c.unit_neighborhood?`${p(c.unit_neighborhood)} · `:"",p(c.unit_name)," ·"," ",p(c.sector_name)]})})]})]}),t.jsxs("div",{className:"th-actions",children:[w&&Number(c.pending_messages_count||0)>0&&t.jsxs(v,{type:"button",$active:!0,disabled:de,onClick:mt,title:"Zera a pendência sem precisar enviar nova resposta","data-testid":"inbox-ack-btn",children:[t.jsx(Ue,{size:13}),t.jsx("span",{className:"th-hide-sm",children:de?"Salvando...":"Marcar atendida"})]}),G&&Ce&&t.jsxs(v,{type:"button",onClick:()=>Ce(G),title:"Abrir esta estação no Digital Twin 3D","data-testid":"inbox-open-map-btn",children:[t.jsx(Nt,{size:13}),t.jsx("span",{className:"th-hide-sm",children:"Mapa 3D"})]}),t.jsx(v,{type:"button",$iconOnly:!0,$active:me,onClick:()=>ue(o=>!o),title:me?"Ocultar painel de contexto":"Exibir painel de contexto","aria-label":"Alternar painel de contexto da estação",children:t.jsx($t,{size:14})})]})]}),c.health_status==="OFFLINE"&&t.jsxs(Ut,{role:"status",children:[t.jsx(St,{size:14}),t.jsx("span",{children:"Estação offline no momento — sua mensagem ficará na fila e aparecerá na tela do usuário assim que o computador reconectar."})]}),t.jsx(eo,{ref:te,"data-testid":"inbox-message-stream",children:ie?t.jsx(V,{children:t.jsx("strong",{children:"Carregando histórico..."})}):He.length===0?t.jsxs(V,{children:[t.jsx(Je,{size:22,color:R}),t.jsxs("strong",{children:["Inicie o atendimento com ",p(c.hostname)]}),t.jsx("p",{children:"Envie uma mensagem abaixo para abrir o balão de chat diretamente na área de trabalho do usuário conectado."})]}):He.map(o=>{if(o.type==="date")return t.jsx(to,{children:t.jsx("span",{children:o.label})},o.key);const s=o.data,r=s.direction==="SERVER_TO_CLIENT",i=s.created_at?new Date(s.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"",u=Number(s.delivered_to_agent)===1;return t.jsx(oo,{$fromTi:r,children:t.jsxs(so,{$fromTi:r,children:[t.jsxs("div",{className:"b-head",children:[t.jsx("span",{className:"b-sender",children:p(s.sender)}),i&&t.jsx("span",{className:"b-time",children:i})]}),t.jsx("div",{className:"b-text",children:p(s.message)}),r&&t.jsx("div",{className:"b-delivery","data-delivery-state":u?"delivered":"queued",children:u?t.jsxs(t.Fragment,{children:[t.jsx(kt,{size:12}),t.jsx("span",{children:"Entregue no PC"})]}):t.jsxs(t.Fragment,{children:[t.jsx(Ct,{size:11}),t.jsx("span",{children:"Na fila do agente"})]})})]})},o.key)})}),t.jsx(ro,{children:w?t.jsxs(t.Fragment,{children:[t.jsxs(ao,{"aria-label":"Respostas rápidas homologadas",children:[t.jsx("span",{className:"qr-label",children:"Respostas rápidas:"}),Pt.map(o=>t.jsx(no,{type:"button",onClick:()=>ht(o.text),children:o.label},o.id))]}),Ee&&t.jsx("div",{role:"alert",style:{fontSize:"0.74rem",color:g.colors.status.CRITICAL,fontWeight:600},children:Ee}),t.jsxs(io,{onSubmit:Oe,children:[t.jsxs("div",{className:"textarea-box",children:[t.jsx("textarea",{ref:ge,rows:2,maxLength:500,"aria-label":`Responder para ${c.hostname}`,placeholder:`Responder para ${p(c.hostname)}...`,value:J,onChange:o=>le(o.target.value),onKeyDown:o=>{o.key==="Enter"&&!o.shiftKey&&(o.preventDefault(),Oe())}}),t.jsxs("span",{className:"char-count",children:[J.length,"/500"]})]}),t.jsxs("button",{type:"submit",className:"send-btn",disabled:ce||!J.trim(),"data-testid":"inbox-send-btn",children:[t.jsx(It,{size:14}),t.jsx("span",{children:ce?"Enviando...":"Enviar"})]})]})]}):t.jsxs(lo,{"data-testid":"inbox-readonly-banner",children:["Modo somente leitura (",(a==null?void 0:a.role)==="DEMO"?"Teste (Demo)":(a==null?void 0:a.role)==="VIEWER"?"Gestão":(a==null?void 0:a.role)||"Gestão","): apenas Suporte N1 ou Admin N2 pode responder mensagens ou marcar conversas como atendidas."]})})]}):t.jsxs(co,{children:[t.jsx("div",{className:"et-icon",children:t.jsx(Je,{size:22})}),t.jsx("h2",{children:"Central Unificada de Atendimento"}),t.jsx("p",{children:"Selecione uma conversa na fila ao lado para responder em tempo real ou inicie um novo chamado direto com qualquer computador da rede de saúde."}),w&&t.jsxs(v,{type:"button",$primary:!0,onClick:()=>{he(""),W(!0)},children:[t.jsx(Xe,{size:14}),t.jsx("span",{children:"Iniciar nova conversa"})]})]})}),me&&c&&oe&&t.jsxs(t.Fragment,{children:[t.jsx(mo,{onClick:()=>ue(!1),"aria-hidden":"true"}),t.jsxs(uo,{"aria-label":"Contexto técnico da estação",children:[t.jsxs("div",{className:"ctx-overlay-head",children:[t.jsx("span",{children:"Detalhes da estação"}),t.jsx(v,{type:"button",$iconOnly:!0,onClick:()=>ue(!1),"aria-label":"Fechar detalhes da estação",children:t.jsx($e,{size:14})})]}),t.jsxs(se,{children:[t.jsx("span",{className:"cb-title",children:"Estado operacional"}),t.jsxs(po,{$color:((Ve=oe.visual)==null?void 0:Ve.text)||g.colors.textPrimary,$bg:((Qe=oe.visual)==null?void 0:Qe.pillBg)||"rgba(30,36,32,0.08)",children:[t.jsx("span",{className:"dot"}),t.jsx("span",{children:oe.statusLabel})]}),t.jsxs(re,{children:[t.jsx("span",{className:"lbl",children:"IPv4"}),t.jsxs("span",{className:"val",children:[c.ip_address||"—",c.ip_address&&t.jsx("button",{type:"button",onClick:pt,title:"Copiar IPv4",style:{border:"none",background:"transparent",padding:2,cursor:"pointer",color:ze?g.colors.brandPrimary:g.colors.textMuted,display:"inline-flex"},children:ze?t.jsx(Ue,{size:12}):t.jsx(At,{size:12})})]})]}),t.jsxs(re,{children:[t.jsx("span",{className:"lbl",children:"Agente"}),t.jsx("span",{className:"val",children:Ot(c.agent_version)})]}),t.jsxs(re,{children:[t.jsx("span",{className:"lbl",children:"Spooler"}),t.jsx("span",{className:"val",style:{color:Number(c.spooler_running)?g.colors.status.NORMAL:g.colors.status.CRITICAL},children:Number(c.spooler_running)?"Ativo":"Parado"})]}),c.health_status==="OFFLINE"&&c.last_seen_at&&t.jsxs(re,{children:[t.jsx("span",{className:"lbl",children:"Desligado há"}),t.jsx("span",{className:"val",children:Lt(Math.max(0,Math.floor((h-Date.parse(c.last_seen_at))/1e3)))})]})]}),t.jsxs(se,{children:[t.jsx("span",{className:"cb-title",children:"Telemetria ao vivo"}),t.jsxs(ho,{children:[t.jsxs("div",{className:"m-tile",children:[t.jsx("span",{className:"m-lbl",children:"CPU"}),t.jsxs("span",{className:"m-val",children:[Number(c.cpu_usage_pct||0).toFixed(0),"%"]})]}),t.jsxs("div",{className:"m-tile",children:[t.jsx("span",{className:"m-lbl",children:"RAM"}),t.jsxs("span",{className:"m-val",children:[Number(c.ram_usage_pct||0).toFixed(0),"%"]})]}),t.jsxs("div",{className:"m-tile",children:[t.jsx("span",{className:"m-lbl",children:"Disco C:"}),t.jsxs("span",{className:"m-val",children:[Number(c.disk_usage_pct||0).toFixed(0),"%"]})]}),t.jsxs("div",{className:"m-tile",children:[t.jsx("span",{className:"m-lbl",children:"Temp."}),t.jsx("span",{className:"m-val",children:c.temperature_c!==null&&c.temperature_c!==void 0?`${Number(c.temperature_c).toFixed(0)}°C`:"—"})]})]})]}),ye.length>0&&t.jsxs(se,{children:[t.jsxs("span",{className:"cb-title",children:["Alertas abertos (",ye.length,")"]}),ye.slice(0,3).map(o=>t.jsx("div",{style:{padding:"7px 9px",borderRadius:g.radius.sm,background:o.severity==="CRITICAL"?g.colors.statusBg.CRITICAL:g.colors.statusBg.WARNING,color:o.severity==="CRITICAL"?g.colors.status.CRITICAL:g.colors.status.WARNING,fontSize:"0.72rem",fontWeight:600,lineHeight:1.35},children:p(o.message||o.title||o.alert_type)},o.id))]}),w&&t.jsxs(se,{children:[t.jsx("span",{className:"cb-title",children:"Ações rápidas de suporte"}),Rt.map(o=>{const s=o.Icon,r=xe===o.code;return t.jsxs(xo,{type:"button",disabled:!!xe,onClick:()=>ut(o),"data-testid":`inbox-action-${o.code}`,children:[t.jsxs("span",{className:"qa-left",children:[t.jsx(s,{size:14}),t.jsx("span",{children:o.label})]}),t.jsx("span",{className:"qa-state",children:r?"Enviando...":"Executar"})]},o.code)}),C&&t.jsxs(go,{"data-testid":"inbox-action-feedback",children:[t.jsxs("div",{className:"af-head",children:[t.jsx("span",{children:C.label}),t.jsx("span",{style:{color:C.status==="COMPLETED"?g.colors.status.NORMAL:C.status==="FAILED"?g.colors.status.CRITICAL:g.colors.status.WARNING},children:C.status==="COMPLETED"?"Concluído":C.status==="FAILED"?"Falha":"Na fila"})]}),t.jsx("div",{className:"af-body",children:C.summary})]})]})]})]}),it&&t.jsx(bo,{onClick:()=>W(!1),children:t.jsxs(fo,{onClick:o=>o.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Iniciar nova conversa com estação",children:[t.jsxs("div",{className:"m-head",children:[t.jsx("h3",{children:"Iniciar nova conversa"}),t.jsx(v,{type:"button",$iconOnly:!0,onClick:()=>W(!1),"aria-label":"Fechar",children:t.jsx($e,{size:14})})]}),t.jsx("div",{className:"m-search",children:t.jsxs(tt,{children:[t.jsx(Ze,{size:13}),t.jsx("input",{type:"text",autoFocus:!0,placeholder:"Filtrar por hostname, IP, unidade ou setor...",value:pe,onChange:o=>he(o.target.value)})]})}),t.jsx("div",{className:"m-list",children:Be.length===0?t.jsx(V,{children:t.jsx("strong",{children:"Nenhuma estação encontrada"})}):Be.map(o=>t.jsxs(yo,{type:"button",onClick:()=>{Z(Number(o.id)),ee(!0),W(!1),setTimeout(()=>{var s;return(s=ge.current)==null?void 0:s.focus()},60)},children:[t.jsxs("div",{className:"pr-left",children:[t.jsx("span",{className:"pr-host",children:p(o.hostname)}),t.jsxs("span",{className:"pr-meta",children:[p(o.unit_name)," · ",p(o.sector_name)]})]}),t.jsx("span",{className:"pr-right",children:o.ip_address})]},o.id))})]})})]})}export{jo as default};
