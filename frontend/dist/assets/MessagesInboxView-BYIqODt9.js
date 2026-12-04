import{r as i,V as z,f as u,z as Pe,N as pe,X as he,A as it,d as Fe,j as t,ac as lt,ad as ct,C as dt,a0 as Re,J as Me,U as De,l as mt,ae as g,a4 as ut,b as Oe,K as Be,af as pt,ag as ht,h as xt,M as P,ah as gt,i as bt,ai as ft,L as _t,aj as yt,ak as jt,al as Nt,am as vt,an as wt,g as l}from"./index-DQGkdzyD.js";const $t=[{id:"checking",label:"Verificando agora",text:"Olá! Já estamos verificando sua estação agora. Assim que concluir, aviso por aqui."},{id:"spooler",label:"Spooler reiniciado",text:"Reiniciamos o serviço de impressão da sua estação. Pode testar imprimir novamente?"},{id:"cache",label:"Temporários limpos",text:"Executamos a limpeza de arquivos temporários da estação. O desempenho melhorou?"},{id:"closing",label:"Encerramento",text:"Atendimento concluído por aqui. Caso volte a ocorrer, pode chamar novamente neste canal."}],St=[{code:"SYNC_TELEMETRY_NOW",label:"Coletar telemetria",Icon:jt},{code:"RESTART_SPOOLER",label:"Reiniciar spooler",Icon:Nt},{code:"COLLECT_NETWORK_DIAG",label:"Diagnóstico de rede",Icon:vt},{code:"CLEAR_TEMP_CACHE",label:"Limpar temporários",Icon:wt}];function xe(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}function He(){try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return;const a=new e,d=a.currentTime;[587.33,880].forEach((b,p)=>{const x=a.createOscillator(),y=a.createGain();x.type="sine",x.frequency.setValueAtTime(b,d+p*.11),y.gain.setValueAtTime(1e-4,d+p*.11),y.gain.exponentialRampToValueAtTime(.055,d+p*.11+.02),y.gain.exponentialRampToValueAtTime(1e-4,d+p*.11+.22),x.connect(y),y.connect(a.destination),x.start(d+p*.11),x.stop(d+p*.11+.24)}),setTimeout(()=>{a.close().catch(()=>{})},500)}catch{}}function kt(e,a){if(!e)return"";const d=Date.parse(e);if(!Number.isFinite(d))return"";const f=Math.max(0,Math.floor((a-d)/1e3));if(f<60)return"agora";if(f<3600)return`${Math.floor(f/60)}m`;const b=new Date(d),p=new Date(a);return b.getDate()===p.getDate()&&b.getMonth()===p.getMonth()&&b.getFullYear()===p.getFullYear()?b.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):b.toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit"})}function Ct(e){if(!e)return"";const a=new Date(e);if(Number.isNaN(a.getTime()))return"";const d=new Date,f=new Date;f.setDate(d.getDate()-1);const b=(p,x)=>p.getDate()===x.getDate()&&p.getMonth()===x.getMonth()&&p.getFullYear()===x.getFullYear();return b(a,d)?"Hoje":b(a,f)?"Ontem":a.toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit",year:"numeric"})}function It(e){const a=String(e||"").match(/(\d+\.\d+(?:\.\d+)?)/);return a?`v${a[1]}`:e?`v${e}`:"—"}const At=l.div`
  height: 100%;
  width: 100%;
  display: flex;
  background: ${({theme:e})=>e.colors.bgCanvas};
  color: ${({theme:e})=>e.colors.textPrimary};
  overflow: hidden;
  min-height: 0;
  min-width: 0;
`,Et=l.aside`
  width: 344px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  background: ${({theme:e})=>e.colors.bgSurface};
  border-right: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  min-height: 0;

  @media (max-width: 1360px) {
    width: 308px;
  }
`,Lt=l.div`
  padding: 14px 16px 12px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex-shrink: 0;
`,Tt=l.div`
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
`,N=l.button`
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
`,zt=l.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 4px;
  padding: 3px;
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: ${({theme:e})=>e.radius.sm};
`,ge=l.button`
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
`,qe=l.div`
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
`,Pt=l.div`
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
`,Ft=l.div`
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
`,Rt=l.div`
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
`,Mt=l.button`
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
`,Dt=l.section`
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: ${({theme:e})=>e.colors.bgCanvas};
`,Ot=l.header`
  min-height: 60px;
  padding: 10px 20px;
  background: ${({theme:e})=>e.colors.bgSurface};
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-shrink: 0;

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
`,Bt=l.div`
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
`,Ht=l.div`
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
`,Wt=l.div`
  display: flex;
  justify-content: ${({$fromTi:e})=>e?"flex-end":"flex-start"};
`,Vt=l.div`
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
`,Gt=l.div`
  background: ${({theme:e})=>e.colors.bgSurface};
  border-top: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  padding: 10px 18px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex-shrink: 0;
`,Qt=l.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;

  .qr-label {
    font-size: 0.68rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textMuted};
    margin-right: 2px;
  }
`,Kt=l.button`
  height: 24px;
  padding: 0 9px;
  border-radius: 999px;
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  color: ${({theme:e})=>e.colors.textSecondary};
  font-size: 0.71rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 130ms ease, color 130ms ease, border-color 130ms ease;

  &:hover {
    background: ${({theme:e})=>e.colors.brandPrimarySubtle};
    border-color: rgba(45, 106, 79, 0.35);
    color: ${({theme:e})=>e.colors.brandPrimary};
  }
`,Yt=l.form`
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
`,Jt=l.div`
  padding: 10px 12px;
  border-radius: ${({theme:e})=>e.radius.sm};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  font-size: 0.76rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,Xt=l.div`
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
`,Zt=l.aside`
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

  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background: rgba(30, 36, 32, 0.14);
    border-radius: 999px;
  }
`,Z=l.div`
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
`,Ut=l.span`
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
`,er=l.div`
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
`,U=l.div`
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
`,tr=l.button`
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
`,rr=l.div`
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
`,sr=l.div`
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(18, 24, 21, 0.42);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,or=l.div`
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
`,ar=l.button`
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
`;function ir({token:e,currentUser:a,units:d=[],allMachines:f=[],alerts:b=[],nowTimestamp:p=Date.now(),targetMachineRequest:x=null,latestMessageEvent:y=null,latestAckEvent:H=null,latestDeliveredEvent:q=null,latestTaskEvent:W=null,onOpenMachineInMap:be,onRefreshUnits:V}){var Te,ze;const v=(a==null?void 0:a.role)==="TECH_N1"||(a==null?void 0:a.role)==="ADMIN_N2",[F,G]=i.useState([]),[A,We]=i.useState({total_conversations:0,pending_conversations:0,pending_messages:0,answered_conversations:0}),[Ve,Ge]=i.useState(!0),[_,R]=i.useState("ALL"),[S,fe]=i.useState("ALL"),[Q,ee]=i.useState("ALL"),[te,Qe]=i.useState("RECENT"),[w,re]=i.useState(""),[m,K]=i.useState(null),[se,k]=i.useState([]),[Ke,_e]=i.useState(!1),[Y,oe]=i.useState(""),[ae,ye]=i.useState(!1),[ne,je]=i.useState(!1),[Ne,E]=i.useState(""),[ie,Ye]=i.useState(()=>{try{return typeof window<"u"?window.innerWidth>=1180:!0}catch{return!0}}),[L,Je]=i.useState(()=>{try{return window.localStorage.getItem("rmm.inboxSound")==="1"}catch{return!1}}),[Xe,M]=i.useState(!1),[le,ce]=i.useState(""),[ve,we]=i.useState(!1),[de,$e]=i.useState(null),[C,T]=i.useState(null),J=i.useRef(null),me=i.useRef(null),Se=i.useRef(!1),$=i.useRef(m);$.current=m;const ke=i.useRef(L);ke.current=L;const Ze=()=>{Je(r=>{const s=!r;try{window.localStorage.setItem("rmm.inboxSound",s?"1":"0")}catch{}return s&&He(),s})},j=i.useCallback(async({qOverride:r}={})=>{if(e)try{const s=await z.getMessagesInbox(e,{sort:te,q:r!==void 0?r:w.trim()||void 0,limit:200}),o=Array.isArray(s==null?void 0:s.conversations)?s.conversations:[];G(o),s!=null&&s.summary&&We(s.summary),Se.current||(Se.current=!0,!$.current&&o.length>0&&K(Number(o[0].machine_id)))}catch{}finally{Ge(!1)}},[e,te,w]);i.useEffect(()=>{const r=setTimeout(()=>{j()},w?180:0);return()=>clearTimeout(r)},[j,w]),i.useEffect(()=>{if(!(x!=null&&x.machineId))return;const r=Number(x.machineId);K(r),R("ALL"),fe("ALL"),ee("ALL"),re("")},[x]);const Ce=i.useCallback(async r=>{if(!e||!r){k([]);return}_e(!0),E("");try{const s=await z.getMachineMessages(e,r);Number($.current)===Number(r)&&k(Array.isArray(s==null?void 0:s.messages)?s.messages:[])}catch{Number($.current)===Number(r)&&k([])}finally{Number($.current)===Number(r)&&_e(!1)}},[e]);i.useEffect(()=>{T(null),E(""),m?Ce(m):k([])},[m,Ce]),i.useEffect(()=>{J.current&&(J.current.scrollTop=J.current.scrollHeight)},[se.length,m]),i.useEffect(()=>{const r=y==null?void 0:y.event;if(!r||!r.machine_id)return;const s=Number(r.machine_id);r.direction==="CLIENT_TO_SERVER"&&ke.current&&He(),Number($.current)===s&&k(o=>r.id!==void 0&&o.some(n=>Number(n.id)===Number(r.id))?o:[...o,r]),j()},[y,j]),i.useEffect(()=>{const r=H==null?void 0:H.event;if(!r||!r.machine_id)return;const s=Number(r.machine_id);G(o=>o.map(n=>Number(n.machine_id)===s?{...n,pending_messages_count:0,oldest_pending_at:null}:n)),j()},[H,j]),i.useEffect(()=>{const r=q==null?void 0:q.event;if(!r||!r.machine_id||!Array.isArray(r.message_ids))return;const s=Number(r.machine_id),o=new Set(r.message_ids.map(n=>Number(n)));Number($.current)===s&&k(n=>n.map(h=>o.has(Number(h.id))?{...h,delivered_to_agent:1}:h)),G(n=>n.map(h=>Number(h.machine_id)!==s||!h.last_message||!o.has(Number(h.last_message.id))?h:{...h,last_message:{...h.last_message,delivered_to_agent:1}}))},[q]),i.useEffect(()=>{const r=W==null?void 0:W.event;!r||!r.machine_id||Number(r.machine_id)===Number($.current)&&T(s=>!s||s.taskId&&s.taskId!==r.task_id?s:{...s,status:r.status||s.status,summary:u(r.output_summary||(r.status==="COMPLETED"?"Ação concluída no agente.":"Execução atualizada."))})},[W]);const D=i.useMemo(()=>{const r=new Map;for(const s of f)r.set(Number(s.id),s);return r},[f]),Ue=i.useMemo(()=>{const r=new Set;for(const s of d){const o=Pe(s);r.add(o)}return Array.from(r).sort((s,o)=>s===pe?1:o===pe?-1:he(s).localeCompare(he(o),"pt-BR"))},[d]),et=i.useMemo(()=>d.filter(r=>S==="ALL"?!0:Pe(r)===S).sort((r,s)=>u(r.name).localeCompare(u(s.name),"pt-BR")),[d,S]),Ie=i.useMemo(()=>{const r=xe(w.trim());return F.map(o=>{const n=D.get(Number(o.machine_id));return n?{...o,hostname:n.hostname||o.hostname,ip_address:n.ip_address||o.ip_address,health_status:n.health_status||o.health_status,last_seen_at:n.last_seen_at||o.last_seen_at,idle_seconds:n.idle_seconds??o.idle_seconds,cpu_usage_pct:n.cpu_usage_pct??o.cpu_usage_pct,ram_usage_pct:n.ram_usage_pct??o.ram_usage_pct,disk_usage_pct:n.disk_usage_pct??o.disk_usage_pct,temperature_c:n.temperature_c??o.temperature_c,spooler_running:n.spooler_running??o.spooler_running,agent_version:n.agent_version||o.agent_version}:o}).filter(o=>_==="PENDING"&&Number(o.pending_messages_count||0)<=0||_==="ANSWERED"&&Number(o.pending_messages_count||0)>0||S!=="ALL"&&(o.unit_neighborhood?o.unit_neighborhood:pe)!==S||Q!=="ALL"&&Number(o.unit_id)!==Number(Q)?!1:(r&&F.length>0,!0))},[F,D,_,S,Q,w]),c=i.useMemo(()=>{if(!m)return null;const r=F.find(n=>Number(n.machine_id)===Number(m)),s=D.get(Number(m));if(r)return s?{...r,hostname:s.hostname||r.hostname,ip_address:s.ip_address||r.ip_address,health_status:s.health_status||r.health_status,last_seen_at:s.last_seen_at||r.last_seen_at,idle_seconds:s.idle_seconds??r.idle_seconds,cpu_usage_pct:s.cpu_usage_pct??r.cpu_usage_pct,ram_usage_pct:s.ram_usage_pct??r.ram_usage_pct,disk_usage_pct:s.disk_usage_pct??r.disk_usage_pct,temperature_c:s.temperature_c??r.temperature_c,spooler_running:s.spooler_running??r.spooler_running,agent_version:s.agent_version||r.agent_version,unit_name:s.unit_name||r.unit_name,unit_neighborhood:s.unit_neighborhood!==void 0?s.unit_neighborhood:r.unit_neighborhood,sector_name:s.sector_name||r.sector_name,sector_code:s.sector_code||r.sector_code}:r;if(!s)return null;const o=d.find(n=>Number(n.id)===Number(s.unit_id));return{machine_id:Number(s.id),hostname:s.hostname,ip_address:s.ip_address,health_status:s.health_status,is_revoked:Number(s.is_revoked||0),last_seen_at:s.last_seen_at||null,idle_seconds:Number(s.idle_seconds||0),agent_version:s.agent_version||null,cpu_usage_pct:Number(s.cpu_usage_pct||0),ram_usage_pct:Number(s.ram_usage_pct||0),disk_usage_pct:Number(s.disk_usage_pct||0),temperature_c:s.temperature_c??null,spooler_running:Number(s.spooler_running||0),unit_id:Number(s.unit_id),unit_name:s.unit_name||(o==null?void 0:o.name)||"Unidade",unit_code:s.unit_code||(o==null?void 0:o.code)||"UNI",unit_neighborhood:it(o||{neighborhood:s.unit_neighborhood}),sector_id:Number(s.sector_id),sector_name:s.sector_name||"Setor",sector_code:s.sector_code||"SET",pending_messages_count:Number(s.pending_messages_count||0),total_messages_count:0,last_client_sender:null,last_message:null,last_activity_at:null}},[m,F,D,d]),O=m?D.get(Number(m))||c:null,X=i.useMemo(()=>O?Fe(O,p):null,[O,p]),ue=i.useMemo(()=>m?b.filter(r=>Number(r.machine_id)===Number(m)&&r.status==="OPEN"):[],[b,m]),Ae=async r=>{r&&r.preventDefault();const s=Y.trim();if(!(!s||!m||!v||ae)){ye(!0),E("");try{const o=await z.sendMachineMessage(e,m,s);oe(""),o!=null&&o.message&&k(n=>n.some(h=>Number(h.id)===Number(o.message.id))?n:[...n,o.message]),await j(),V&&V()}catch(o){E((o==null?void 0:o.message)||"Falha ao enviar mensagem.")}finally{ye(!1)}}},tt=async()=>{if(!(!m||!v||ne)){je(!0),E("");try{await z.ackMachineMessages(e,m),G(r=>r.map(s=>Number(s.machine_id)===Number(m)?{...s,pending_messages_count:0,oldest_pending_at:null}:s)),await j(),V&&V()}catch(r){E((r==null?void 0:r.message)||"Não foi possível marcar a conversa como atendida.")}finally{je(!1)}}},rt=async r=>{if(!(!m||!v||de)){$e(r.code),T({taskId:null,label:r.label,status:"DISPATCHED",summary:"Enviando comando homologado para a estação..."});try{if(r.code==="SYNC_TELEMETRY_NOW"){const s=await z.refreshMachineTelemetryNow(e,m);T({taskId:null,label:r.label,status:s!=null&&s.refreshed_live?"COMPLETED":"DISPATCHED",summary:u((s==null?void 0:s.message)||(s!=null&&s.refreshed_live?"Telemetria atualizada em tempo real.":"Solicitação enfileirada para o próximo ciclo do agente."))})}else{const s=await z.dispatchAuthorizedTask(e,{machineId:m,taskCode:r.code,parameters:{},reason:`Ação rápida via Central de Mensagens (${r.label})`}),o=(s==null?void 0:s.task)||null;T({taskId:(o==null?void 0:o.task_id)||null,label:r.label,status:(o==null?void 0:o.status)||"DISPATCHED",summary:u((o==null?void 0:o.output_summary)||(s==null?void 0:s.message)||"Comando na fila do agente Windows aguardando retorno.")})}}catch(s){T({taskId:null,label:r.label,status:"FAILED",summary:(s==null?void 0:s.message)||"Falha ao enviar ação remota."})}finally{$e(null)}}},Ee=i.useMemo(()=>{const r=xe(le.trim());return f.filter(s=>{if(!r)return!0;const o=d.find(h=>Number(h.id)===Number(s.unit_id));return xe([s.hostname,s.ip_address,s.unit_name,s.sector_name,s.sector_code,o==null?void 0:o.neighborhood].join(" ")).includes(r)}).sort((s,o)=>String(s.hostname||"").localeCompare(String(o.hostname||""),"pt-BR"))},[f,d,le]),st=async()=>{const r=c==null?void 0:c.ip_address;if(r)try{await navigator.clipboard.writeText(r),we(!0),setTimeout(()=>we(!1),1600)}catch{}},ot=r=>{oe(r),setTimeout(()=>{var s;(s=me.current)==null||s.focus()},0)},Le=i.useMemo(()=>{const r=[];let s="";for(const o of se){const n=Ct(o.created_at);n&&n!==s&&(r.push({type:"date",key:`date-${o.id}-${n}`,label:n}),s=n),r.push({type:"msg",key:`msg-${o.id}`,data:o})}return r},[se]);return t.jsxs(At,{"data-testid":"messages-inbox-view",children:[t.jsxs(Et,{"aria-label":"Fila de conversas da rede",children:[t.jsxs(Lt,{children:[t.jsxs(Tt,{children:[t.jsx("div",{className:"q-title-wrap",children:t.jsx("h1",{children:"Mensagens"})}),t.jsxs("div",{className:"q-actions",children:[t.jsx(N,{type:"button",$iconOnly:!0,$active:L,onClick:Ze,title:L?"Desativar alerta sonoro":"Ativar alerta sonoro discreto","aria-label":L?"Desativar alerta sonoro":"Ativar alerta sonoro",children:L?t.jsx(lt,{size:14}):t.jsx(ct,{size:14})}),t.jsx(N,{type:"button",$iconOnly:!0,onClick:()=>j(),title:"Atualizar fila de mensagens","aria-label":"Atualizar fila de mensagens",children:t.jsx(dt,{size:13})}),v&&t.jsxs(N,{type:"button",$primary:!0,onClick:()=>{ce(""),M(!0)},title:"Iniciar conversa proativa com qualquer estação",children:[t.jsx(Re,{size:13}),t.jsx("span",{children:"Nova"})]})]})]}),t.jsxs(zt,{role:"tablist","aria-label":"Filtro de atendimento",children:[t.jsxs(ge,{type:"button",role:"tab","aria-selected":_==="ALL",$active:_==="ALL",onClick:()=>R("ALL"),children:[t.jsx("span",{children:"Todas"}),t.jsx("span",{className:"cnt",children:A.total_conversations})]}),t.jsxs(ge,{type:"button",role:"tab","aria-selected":_==="PENDING",$active:_==="PENDING",$highlight:A.pending_conversations>0,onClick:()=>R("PENDING"),children:[t.jsx("span",{children:"Pendentes"}),t.jsx("span",{className:"cnt",children:A.pending_conversations})]}),t.jsxs(ge,{type:"button",role:"tab","aria-selected":_==="ANSWERED",$active:_==="ANSWERED",onClick:()=>R("ANSWERED"),children:[t.jsx("span",{children:"Atendidas"}),t.jsx("span",{className:"cnt",children:A.answered_conversations})]})]}),t.jsxs(qe,{children:[t.jsx(Me,{size:13}),t.jsx("input",{type:"text","aria-label":"Buscar conversa por estação, usuário, setor ou texto",placeholder:"Buscar usuário, estação, setor ou texto...",value:w,onChange:r=>re(r.target.value)}),w&&t.jsx("button",{type:"button",className:"clear-btn",onClick:()=>re(""),"aria-label":"Limpar busca",children:t.jsx(De,{size:12})})]}),t.jsxs(Pt,{children:[t.jsxs("select",{"aria-label":"Filtrar conversas por bairro",value:S,onChange:r=>{fe(r.target.value),ee("ALL")},children:[t.jsx("option",{value:"ALL",children:"Todos os bairros"}),Ue.map(r=>t.jsx("option",{value:r,children:he(r)},r))]}),t.jsxs("select",{"aria-label":"Filtrar conversas por unidade",value:Q,onChange:r=>ee(r.target.value),children:[t.jsx("option",{value:"ALL",children:"Todas as unidades"}),et.map(r=>t.jsx("option",{value:r.id,children:u(r.name)},r.id))]})]}),t.jsxs(Ft,{children:[t.jsx("span",{children:A.pending_messages>0?`${A.pending_messages} mensagem(ns) aguardando`:"Fila em dia"}),t.jsx("button",{type:"button",onClick:()=>Qe(r=>r==="RECENT"?"OLDEST_PENDING":"RECENT"),title:"Alternar ordenação da fila",children:te==="RECENT"?"Ordem: Recentes":"Ordem: Maior espera"})]})]}),t.jsx(Rt,{children:Ve?t.jsxs(B,{children:[t.jsx("strong",{children:"Carregando fila..."}),t.jsx("p",{children:"Buscando conversas em tempo real de todas as unidades."})]}):Ie.length===0?t.jsxs(B,{children:[t.jsx(mt,{size:24,color:g.colors.brandPrimary}),t.jsx("strong",{children:_==="PENDING"?"Nenhuma mensagem pendente":"Nenhuma conversa encontrada"}),t.jsx("p",{children:_==="PENDING"?"Todas as estações da rede já foram respondidas ou marcadas como atendidas.":'Ajuste os filtros ou clique em "+ Nova" para iniciar um chat com qualquer estação.'}),_!=="ALL"&&t.jsx(N,{type:"button",onClick:()=>R("ALL"),children:"Ver todas as conversas"})]}):Ie.map(r=>{const s=Number(m)===Number(r.machine_id),o=Number(r.pending_messages_count||0),n=Fe(r,p),h=n.visual||ut.NORMAL,I=r.last_message,at=(I==null?void 0:I.direction)==="SERVER_TO_CLIENT"?"TI: ":"",nt=I!=null&&I.message?`${at}${u(I.message)}`:"Sem mensagens registradas";return t.jsxs(Mt,{type:"button",$selected:s,$pending:o>0,$statusColor:h.accent,onClick:()=>K(Number(r.machine_id)),"data-testid":`inbox-conv-${r.machine_id}`,children:[t.jsxs("div",{className:"c-row-top",children:[t.jsxs("span",{className:"c-host-wrap",children:[t.jsx("span",{className:"c-dot",title:n.statusLabel}),t.jsx("span",{className:"c-host",children:u(r.hostname)})]}),t.jsxs("span",{className:"c-time-wrap",children:[t.jsx("span",{className:"c-time",children:kt(r.last_activity_at,p)}),o>0&&t.jsx("span",{className:"c-badge",children:o})]})]}),t.jsxs("div",{className:"c-meta",children:[r.last_client_sender&&t.jsxs(t.Fragment,{children:[t.jsx("strong",{children:u(r.last_client_sender)}),t.jsx("span",{children:"·"})]}),t.jsxs("span",{children:[u(r.unit_name)," · ",u(r.sector_code||r.sector_name)]})]}),t.jsx("div",{className:"c-preview",children:nt})]},r.machine_id)})})]}),t.jsx(Dt,{"aria-label":"Conversa selecionada",children:c?t.jsxs(t.Fragment,{children:[t.jsxs(Ot,{children:[t.jsxs("div",{className:"th-id",children:[t.jsxs("div",{className:"th-title-row",children:[t.jsx("h2",{className:"th-host",children:u(c.hostname)}),c.last_client_sender&&t.jsx("span",{className:"th-sender-pill",children:u(c.last_client_sender)}),t.jsx("span",{className:"th-mono",children:c.ip_address})]}),t.jsx("div",{className:"th-sub",children:t.jsxs("span",{children:[c.unit_neighborhood?`${u(c.unit_neighborhood)} · `:"",u(c.unit_name)," ·"," ",u(c.sector_name)]})})]}),t.jsxs("div",{className:"th-actions",children:[v&&Number(c.pending_messages_count||0)>0&&t.jsxs(N,{type:"button",$active:!0,disabled:ne,onClick:tt,title:"Zera a pendência sem precisar enviar nova resposta","data-testid":"inbox-ack-btn",children:[t.jsx(Be,{size:13}),t.jsx("span",{children:ne?"Salvando...":"Marcar atendida"})]}),O&&be&&t.jsxs(N,{type:"button",onClick:()=>be(O),title:"Abrir esta estação no Digital Twin 3D","data-testid":"inbox-open-map-btn",children:[t.jsx(pt,{size:13}),t.jsx("span",{children:"Mapa 3D"})]}),t.jsx(N,{type:"button",$iconOnly:!0,$active:ie,onClick:()=>Ye(r=>!r),title:ie?"Ocultar painel de contexto":"Exibir painel de contexto","aria-label":"Alternar painel de contexto da estação",children:t.jsx(ht,{size:14})})]})]}),c.health_status==="OFFLINE"&&t.jsxs(Bt,{role:"status",children:[t.jsx(xt,{size:14}),t.jsx("span",{children:"Estação offline no momento — sua mensagem ficará na fila e aparecerá na tela do usuário assim que o computador reconectar."})]}),t.jsx(Ht,{ref:J,"data-testid":"inbox-message-stream",children:Ke?t.jsx(B,{children:t.jsx("strong",{children:"Carregando histórico..."})}):Le.length===0?t.jsxs(B,{children:[t.jsx(Oe,{size:22,color:P}),t.jsxs("strong",{children:["Inicie o atendimento com ",u(c.hostname)]}),t.jsx("p",{children:"Envie uma mensagem abaixo para abrir o balão de chat diretamente na área de trabalho do usuário conectado."})]}):Le.map(r=>{if(r.type==="date")return t.jsx(qt,{children:t.jsx("span",{children:r.label})},r.key);const s=r.data,o=s.direction==="SERVER_TO_CLIENT",n=s.created_at?new Date(s.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"",h=Number(s.delivered_to_agent)===1;return t.jsx(Wt,{$fromTi:o,children:t.jsxs(Vt,{$fromTi:o,children:[t.jsxs("div",{className:"b-head",children:[t.jsx("span",{className:"b-sender",children:u(s.sender)}),n&&t.jsx("span",{className:"b-time",children:n})]}),t.jsx("div",{className:"b-text",children:u(s.message)}),o&&t.jsx("div",{className:"b-delivery","data-delivery-state":h?"delivered":"queued",children:h?t.jsxs(t.Fragment,{children:[t.jsx(gt,{size:12}),t.jsx("span",{children:"Entregue no PC"})]}):t.jsxs(t.Fragment,{children:[t.jsx(bt,{size:11}),t.jsx("span",{children:"Na fila do agente"})]})})]})},r.key)})}),t.jsx(Gt,{children:v?t.jsxs(t.Fragment,{children:[t.jsxs(Qt,{"aria-label":"Respostas rápidas homologadas",children:[t.jsx("span",{className:"qr-label",children:"Respostas rápidas:"}),$t.map(r=>t.jsx(Kt,{type:"button",onClick:()=>ot(r.text),children:r.label},r.id))]}),Ne&&t.jsx("div",{role:"alert",style:{fontSize:"0.74rem",color:g.colors.status.CRITICAL,fontWeight:600},children:Ne}),t.jsxs(Yt,{onSubmit:Ae,children:[t.jsxs("div",{className:"textarea-box",children:[t.jsx("textarea",{ref:me,rows:2,maxLength:500,"aria-label":`Responder para ${c.hostname}`,placeholder:`Escrever resposta para ${u(c.hostname)}... (Enter envia, Shift+Enter quebra linha)`,value:Y,onChange:r=>oe(r.target.value),onKeyDown:r=>{r.key==="Enter"&&!r.shiftKey&&(r.preventDefault(),Ae())}}),t.jsxs("span",{className:"char-count",children:[Y.length,"/500"]})]}),t.jsxs("button",{type:"submit",className:"send-btn",disabled:ae||!Y.trim(),"data-testid":"inbox-send-btn",children:[t.jsx(ft,{size:14}),t.jsx("span",{children:ae?"Enviando...":"Enviar"})]})]})]}):t.jsxs(Jt,{"data-testid":"inbox-readonly-banner",children:["Modo somente leitura (",(a==null?void 0:a.role)||"VIEWER","): apenas Suporte N1 ou Admin N2 pode responder mensagens ou marcar conversas como atendidas."]})})]}):t.jsxs(Xt,{children:[t.jsx("div",{className:"et-icon",children:t.jsx(Oe,{size:22})}),t.jsx("h2",{children:"Central Unificada de Atendimento"}),t.jsx("p",{children:"Selecione uma conversa na fila ao lado para responder em tempo real ou inicie um novo chamado direto com qualquer computador da rede de saúde."}),v&&t.jsxs(N,{type:"button",$primary:!0,onClick:()=>{ce(""),M(!0)},children:[t.jsx(Re,{size:14}),t.jsx("span",{children:"Iniciar nova conversa"})]})]})}),ie&&c&&X&&t.jsxs(Zt,{"aria-label":"Contexto técnico da estação",children:[t.jsxs(Z,{children:[t.jsx("span",{className:"cb-title",children:"Estado operacional"}),t.jsxs(Ut,{$color:((Te=X.visual)==null?void 0:Te.text)||g.colors.textPrimary,$bg:((ze=X.visual)==null?void 0:ze.pillBg)||"rgba(30,36,32,0.08)",children:[t.jsx("span",{className:"dot"}),t.jsx("span",{children:X.statusLabel})]}),t.jsxs(U,{children:[t.jsx("span",{className:"lbl",children:"IPv4"}),t.jsxs("span",{className:"val",children:[c.ip_address||"—",c.ip_address&&t.jsx("button",{type:"button",onClick:st,title:"Copiar IPv4",style:{border:"none",background:"transparent",padding:2,cursor:"pointer",color:ve?g.colors.brandPrimary:g.colors.textMuted,display:"inline-flex"},children:ve?t.jsx(Be,{size:12}):t.jsx(_t,{size:12})})]})]}),t.jsxs(U,{children:[t.jsx("span",{className:"lbl",children:"Agente"}),t.jsx("span",{className:"val",children:It(c.agent_version)})]}),t.jsxs(U,{children:[t.jsx("span",{className:"lbl",children:"Spooler"}),t.jsx("span",{className:"val",style:{color:Number(c.spooler_running)?g.colors.status.NORMAL:g.colors.status.CRITICAL},children:Number(c.spooler_running)?"Ativo":"Parado"})]}),c.health_status==="OFFLINE"&&c.last_seen_at&&t.jsxs(U,{children:[t.jsx("span",{className:"lbl",children:"Desligado há"}),t.jsx("span",{className:"val",children:yt(Math.max(0,Math.floor((p-Date.parse(c.last_seen_at))/1e3)))})]})]}),t.jsxs(Z,{children:[t.jsx("span",{className:"cb-title",children:"Telemetria ao vivo"}),t.jsxs(er,{children:[t.jsxs("div",{className:"m-tile",children:[t.jsx("span",{className:"m-lbl",children:"CPU"}),t.jsxs("span",{className:"m-val",children:[Number(c.cpu_usage_pct||0).toFixed(0),"%"]})]}),t.jsxs("div",{className:"m-tile",children:[t.jsx("span",{className:"m-lbl",children:"RAM"}),t.jsxs("span",{className:"m-val",children:[Number(c.ram_usage_pct||0).toFixed(0),"%"]})]}),t.jsxs("div",{className:"m-tile",children:[t.jsx("span",{className:"m-lbl",children:"Disco C:"}),t.jsxs("span",{className:"m-val",children:[Number(c.disk_usage_pct||0).toFixed(0),"%"]})]}),t.jsxs("div",{className:"m-tile",children:[t.jsx("span",{className:"m-lbl",children:"Temp."}),t.jsx("span",{className:"m-val",children:c.temperature_c!==null&&c.temperature_c!==void 0?`${Number(c.temperature_c).toFixed(0)}°C`:"—"})]})]})]}),ue.length>0&&t.jsxs(Z,{children:[t.jsxs("span",{className:"cb-title",children:["Alertas abertos (",ue.length,")"]}),ue.slice(0,3).map(r=>t.jsx("div",{style:{padding:"7px 9px",borderRadius:g.radius.sm,background:r.severity==="CRITICAL"?g.colors.statusBg.CRITICAL:g.colors.statusBg.WARNING,color:r.severity==="CRITICAL"?g.colors.status.CRITICAL:g.colors.status.WARNING,fontSize:"0.72rem",fontWeight:600,lineHeight:1.35},children:u(r.message||r.title||r.alert_type)},r.id))]}),v&&t.jsxs(Z,{children:[t.jsx("span",{className:"cb-title",children:"Ações rápidas de suporte"}),St.map(r=>{const s=r.Icon,o=de===r.code;return t.jsxs(tr,{type:"button",disabled:!!de,onClick:()=>rt(r),"data-testid":`inbox-action-${r.code}`,children:[t.jsxs("span",{className:"qa-left",children:[t.jsx(s,{size:14}),t.jsx("span",{children:r.label})]}),t.jsx("span",{className:"qa-state",children:o?"Enviando...":"Executar"})]},r.code)}),C&&t.jsxs(rr,{"data-testid":"inbox-action-feedback",children:[t.jsxs("div",{className:"af-head",children:[t.jsx("span",{children:C.label}),t.jsx("span",{style:{color:C.status==="COMPLETED"?g.colors.status.NORMAL:C.status==="FAILED"?g.colors.status.CRITICAL:g.colors.status.WARNING},children:C.status==="COMPLETED"?"Concluído":C.status==="FAILED"?"Falha":"Na fila"})]}),t.jsx("div",{className:"af-body",children:C.summary})]})]})]}),Xe&&t.jsx(sr,{onClick:()=>M(!1),children:t.jsxs(or,{onClick:r=>r.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Iniciar nova conversa com estação",children:[t.jsxs("div",{className:"m-head",children:[t.jsx("h3",{children:"Iniciar nova conversa"}),t.jsx(N,{type:"button",$iconOnly:!0,onClick:()=>M(!1),"aria-label":"Fechar",children:t.jsx(De,{size:14})})]}),t.jsx("div",{className:"m-search",children:t.jsxs(qe,{children:[t.jsx(Me,{size:13}),t.jsx("input",{type:"text",autoFocus:!0,placeholder:"Filtrar por hostname, IP, unidade ou setor...",value:le,onChange:r=>ce(r.target.value)})]})}),t.jsx("div",{className:"m-list",children:Ee.length===0?t.jsx(B,{children:t.jsx("strong",{children:"Nenhuma estação encontrada"})}):Ee.map(r=>t.jsxs(ar,{type:"button",onClick:()=>{K(Number(r.id)),M(!1),setTimeout(()=>{var s;return(s=me.current)==null?void 0:s.focus()},60)},children:[t.jsxs("div",{className:"pr-left",children:[t.jsx("span",{className:"pr-host",children:u(r.hostname)}),t.jsxs("span",{className:"pr-meta",children:[u(r.unit_name)," · ",u(r.sector_name)]})]}),t.jsx("span",{className:"pr-right",children:r.ip_address})]},r.id))})]})})]})}export{ir as default};
