import{r as l,A as I,j as a,a2 as re,f as Q,Z as ye,P as ve,af as je,aa as Se,aj as $e,ak as ke,m as Me,Q as Re,a0 as _e,h as c}from"./index-Ce9nfcPM.js";const Ne=c.div`
  position: fixed;
  inset: 0;
  z-index: 1200;
  background: rgba(15, 23, 42, 0.72);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;

  @media (max-width: 767px) {
    padding: 0;
  }
`,ze=c.div`
  width: 100%;
  max-width: 1180px;
  max-height: 92vh;
  background: ${({theme:e})=>e.colors.bgSurface};
  border: 1px solid ${({theme:e})=>e.colors.borderStrong};
  border-radius: ${({theme:e})=>e.radius.lg};
  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.35);
  display: flex;
  flex-direction: column;
  overflow: hidden;

  @media (max-width: 767px) {
    max-height: 100vh;
    height: 100vh;
    border-radius: 0;
  }
`,Ee=c.div`
  padding: 12px 16px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: nowrap;

  @media (max-width: 900px) {
    flex-wrap: wrap;
  }

  .hdr-left {
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
  }

  .hdr-title {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 0.94rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
    flex-wrap: wrap;
  }

  .hdr-meta {
    font-size: 0.74rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .mono {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
  }

  .hdr-actions {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
`,ne=c.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 700;
  white-space: nowrap;
  background: ${({$bg:e})=>e||"rgba(15, 118, 110, 0.12)"};
  color: ${({$color:e})=>e||"#0F766E"};
`,Z=c.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 33px;
  padding: 0 11px;
  border-radius: 7px;
  border: 1px solid
    ${({$primary:e,theme:i})=>e?i.colors.brandPrimary:i.colors.borderStrong};
  background: ${({$primary:e,theme:i})=>e?i.colors.brandPrimary:i.colors.bgSurface};
  color: ${({$primary:e,theme:i})=>e?"#ffffff":i.colors.textPrimary};
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${({$primary:e,theme:i})=>e?i.colors.brandPrimaryHover:i.colors.bgSurfaceHover};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,Ce=c.div`
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 310px;
  overflow: hidden;

  @media (max-width: 960px) {
    grid-template-columns: minmax(0, 1fr);
    overflow-y: auto;
  }
`,Pe=c.div`
  display: flex;
  flex-direction: column;
  background: #0b1120;
  min-height: 320px;
  overflow: hidden;
`,Ie=c.div`
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  overflow: hidden;

  canvas {
    max-width: 100%;
    max-height: 100%;
    width: auto;
    height: auto;
    object-fit: contain;
    border-radius: 6px;
    background: #020617;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
  }
`,Fe=c.div`
  position: absolute;
  top: 18px;
  left: 18px;
  padding: 5px 10px;
  border-radius: 6px;
  background: rgba(15, 23, 42, 0.82);
  color: #e2e8f0;
  font-size: 0.72rem;
  font-weight: 600;
  font-family: ${({theme:e})=>e.fonts.mono};
  pointer-events: none;
`,Be=c.div`
  padding: 10px 14px 12px;
  background: #111827;
  border-top: 1px solid rgba(148, 163, 184, 0.16);
  display: flex;
  flex-direction: column;
  gap: 8px;
  color: #f1f5f9;
`,Ae=c.div`
  position: relative;
  display: flex;
  align-items: center;
  height: 22px;

  input[type='range'] {
    width: 100%;
    accent-color: #10b981;
    cursor: pointer;
    position: relative;
    z-index: 2;
  }

  .win-marker {
    position: absolute;
    top: 50%;
    width: 6px;
    height: 6px;
    border-radius: 999px;
    background: #f59e0b;
    transform: translate(-50%, -50%);
    pointer-events: none;
    z-index: 1;
  }
`,Le=c.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;

  .ctrl-group {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }

  .time-readout {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.74rem;
    font-variant-numeric: tabular-nums;
    color: #cbd5e1;
    margin-left: 4px;
  }
`,F=c.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 30px;
  padding: 0 10px;
  border-radius: 6px;
  border: 1px solid ${({$active:e})=>e?"#10B981":"rgba(148, 163, 184, 0.25)"};
  background: ${({$active:e})=>e?"rgba(16, 185, 129, 0.2)":"rgba(30, 41, 59, 0.85)"};
  color: ${({$active:e})=>e?"#6EE7B7":"#E2E8F0"};
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: rgba(51, 65, 85, 0.95);
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`,De=c.aside`
  border-left: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurface};
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;

  @media (max-width: 960px) {
    border-left: none;
    border-top: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  }
`,Te=c.div`
  padding: 11px 14px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  font-size: 0.76rem;
  font-weight: 700;
  color: ${({theme:e})=>e.colors.textPrimary};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
`,He=c.div`
  flex: 1;
  min-height: 120px;
  overflow-y: auto;
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 5px;
`,Oe=c.button`
  text-align: left;
  width: 100%;
  padding: 8px 10px;
  border-radius: 7px;
  border: 1px solid
    ${({$active:e,theme:i})=>e?"rgba(15, 118, 110, 0.4)":i.colors.borderSubtle};
  background: ${({$active:e,theme:i})=>e?"rgba(15, 118, 110, 0.08)":i.colors.bgSurface};
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 2px;

  &:hover {
    background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  }

  .tl-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    font-size: 0.7rem;
  }

  .tl-time {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-weight: 700;
    color: #0f766e;
  }

  .tl-proc {
    font-family: ${({theme:e})=>e.fonts.mono};
    color: ${({theme:e})=>e.colors.textSecondary};
    font-size: 0.67rem;
  }

  .tl-title {
    font-size: 0.73rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,Ge=c.div`
  padding: 11px 14px;
  border-top: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 0.71rem;
  color: ${({theme:e})=>e.colors.textSecondary};

  .hash-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    background: ${({theme:e})=>e.colors.bgSurface};
    border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
    border-radius: 6px;
    padding: 5px 8px;
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.66rem;
    color: ${({theme:e})=>e.colors.textPrimary};
    word-break: break-all;
  }
`,oe=c.div`
  padding: 9px 14px;
  font-size: 0.75rem;
  font-weight: 600;
  border-bottom: 1px solid ${({$valid:e})=>e?"#BBF7D0":"#FECACA"};
  background: ${({$valid:e})=>e?"#F0FDF4":"#FEF2F2"};
  color: ${({$valid:e})=>e?"#166534":"#991B1B"};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
`;function B(e){const i=Math.max(0,Math.floor(Number(e||0)/1e3)),h=Math.floor(i/60),$=i%60;return`${String(h).padStart(2,"0")}:${String($).padStart(2,"0")}`}function We(e){const i=Math.max(0,Number(e||0));return i<1024?`${i} B`:i<1024*1024?`${(i/1024).toFixed(1)} KB`:`${(i/(1024*1024)).toFixed(2)} MB`}function ie(e){if(!e)return"—";const i=new Date(e);return Number.isNaN(i.getTime())?"—":i.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"})}function qe({token:e,sessionUuid:i,onClose:h}){var Y,ee;const[$,J]=l.useState(!0),[K,N]=l.useState(""),[n,se]=l.useState(null),[o,le]=l.useState([]),[w,de]=l.useState([]),[f,x]=l.useState(0),[k,u]=l.useState(!1),[A,ce]=l.useState(1),[fe,z]=l.useState(!1),[L,U]=l.useState(!1),[g,D]=l.useState(null),[pe,X]=l.useState(!1),[j,T]=l.useState(null),H=l.useRef(null),M=l.useRef(new Map),R=l.useRef(new Map),O=l.useCallback(()=>{for(const t of M.current.values())try{window.URL.revokeObjectURL(t)}catch{}M.current.clear(),R.current.clear()},[]);l.useEffect(()=>{if(!e||!i)return;let t=!1;return J(!0),N(""),D(null),u(!1),x(0),O(),I.getRemoteSessionRecording(e,i).then(r=>{t||(se((r==null?void 0:r.recording)||null),le(Array.isArray(r==null?void 0:r.frames)?r.frames:[]),de(Array.isArray(r==null?void 0:r.window_events)?r.window_events:[]))}).catch(r=>{t||N((r==null?void 0:r.message)||"Não foi possível abrir a gravação desta sessão.")}).finally(()=>{t||J(!1)}),()=>{t=!0,O()}},[e,i,O]);const E=l.useCallback(async t=>{if(M.current.has(t))return M.current.get(t);if(R.current.has(t))return R.current.get(t);const r=I.fetchRemoteRecordingFrameBlob(e,i,t).then(d=>{const s=window.URL.createObjectURL(d);return M.current.set(t,s),s}).finally(()=>{R.current.delete(t)});return R.current.set(t,r),r},[e,i]);l.useEffect(()=>{if(!o.length||f<0||f>=o.length)return;let t=!1;const r=o[f];z(!0),E(r.seq).then(d=>{if(t)return;const s=new Image;s.onload=()=>{if(t)return;const p=H.current;if(p){const y=s.naturalWidth||r.width||1280,b=s.naturalHeight||r.height||720;(p.width!==y||p.height!==b)&&(p.width=y,p.height=b);const v=p.getContext("2d");v&&v.drawImage(s,0,0,y,b)}z(!1)},s.onerror=()=>{t||z(!1)},s.src=d}).catch(()=>{t||z(!1)});for(let d=1;d<=4;d+=1){const s=o[f+d];s&&E(s.seq).catch(()=>{})}return()=>{t=!0}},[o,f,E]),l.useEffect(()=>{var y,b;if(!k||o.length<=1)return;if(f>=o.length-1){u(!1);return}const t=Number(((y=o[f])==null?void 0:y.offset_ms)||0),r=Number(((b=o[f+1])==null?void 0:b.offset_ms)||t+1e3),d=Math.max(250,Math.min(4e3,r-t||1e3)),s=Math.max(110,Math.round(d/A)),p=setTimeout(()=>{x(v=>v+1<o.length?v+1:v)},s);return()=>clearTimeout(p)},[k,f,o,A]),l.useEffect(()=>{const t=r=>{r.key==="Escape"?h==null||h():r.key===" "&&o.length>0?(r.preventDefault(),u(d=>(!d&&f>=o.length-1&&x(0),!d))):r.key==="ArrowRight"&&o.length>0?(u(!1),x(d=>Math.min(o.length-1,d+1))):r.key==="ArrowLeft"&&o.length>0&&(u(!1),x(d=>Math.max(0,d-1)))};return window.addEventListener("keydown",t),()=>window.removeEventListener("keydown",t)},[h,o.length,f]);const G=l.useMemo(()=>{var t;return o.length?Math.max(Number(((t=o[o.length-1])==null?void 0:t.offset_ms)||0),Number((n==null?void 0:n.duration_seconds)||0)*1e3):Number((n==null?void 0:n.duration_seconds)||0)*1e3},[o,n]),W=Number(((Y=o[f])==null?void 0:Y.offset_ms)||0),ue=l.useMemo(()=>{if(!w.length)return-1;let t=0;for(let r=0;r<w.length;r+=1)Number(w[r].offset_ms||0)<=W+500&&(t=r);return t},[w,W]);function me(t){if(!o.length)return;u(!1);let r=0,d=Number.POSITIVE_INFINITY;for(let s=0;s<o.length;s+=1){const p=Math.abs(Number(o[s].offset_ms||0)-Number(t||0));p<d&&(d=p,r=s)}x(r)}async function he(){if(!(!e||!i||L)){U(!0);try{const t=await I.verifyRemoteSessionRecording(e,i);D((t==null?void 0:t.verification)||null)}catch(t){D({valid:!1,reason:(t==null?void 0:t.message)||"Erro ao verificar integridade criptográfica."})}finally{U(!1)}}}async function xe(){if(!o.length||j!==null)return;const t=H.current;if(!t||typeof t.captureStream!="function"||typeof window.MediaRecorder>"u"){N("Seu navegador não suporta exportação nativa de vídeo .webm (Canvas MediaRecorder).");return}u(!1),T(1);try{const r=window.MediaRecorder.isTypeSupported("video/webm;codecs=vp9")?"video/webm;codecs=vp9":"video/webm",d=t.captureStream(10),s=new window.MediaRecorder(d,{mimeType:r,videoBitsPerSecond:12e5}),p=[];s.ondataavailable=m=>{m.data&&m.data.size>0&&p.push(m.data)};const y=new Promise(m=>{s.onstop=m});s.start();const b=t.getContext("2d");for(let m=0;m<o.length;m+=1){const C=o[m],be=await E(C.seq);await new Promise(P=>{const S=new Image;S.onload=()=>{const V=S.naturalWidth||C.width||1280,q=S.naturalHeight||C.height||720;(t.width!==V||t.height!==q)&&(t.width=V,t.height=q),b==null||b.drawImage(S,0,0,V,q),P()},S.onerror=P,S.src=be}),T(Math.max(2,Math.round((m+1)/o.length*100)));const ae=o[m+1],we=ae?Math.max(180,Math.min(1800,Math.round((Number(ae.offset_ms||0)-Number(C.offset_ms||0))/2))):500;await new Promise(P=>setTimeout(P,we))}s.stop(),await y;const v=new Blob(p,{type:r}),te=window.URL.createObjectURL(v),_=document.createElement("a");_.href=te;const ge=String((n==null?void 0:n.hostname)||"estacao").replace(/[^a-zA-Z0-9_-]/g,"");_.download=`pulso-rmm-auditoria-${ge}-${String(i).slice(0,8)}.webm`,document.body.appendChild(_),_.click(),_.remove(),setTimeout(()=>window.URL.revokeObjectURL(te),5e3),await I.auditRemoteRecordingExport(e,i,"webm").catch(()=>{})}catch(r){N((r==null?void 0:r.message)||"Falha ao exportar vídeo .webm.")}finally{T(null)}}return i?a.jsx(Ne,{role:"dialog","aria-modal":"true","aria-label":"Player de gravação auditável de sessão remota","data-recording-player-modal":"true",onClick:t=>{t.target===t.currentTarget&&(h==null||h())},children:a.jsxs(ze,{children:[a.jsxs(Ee,{children:[a.jsxs("div",{className:"hdr-left",children:[a.jsxs("div",{className:"hdr-title",children:[a.jsx("span",{children:"Gravação Auditável de Sessão Remota"}),a.jsxs(ne,{$bg:"rgba(15, 118, 110, 0.12)",$color:"#0F766E",children:[a.jsx(re,{size:12}),a.jsx("span",{children:(n==null?void 0:n.encryption_algo)||"AES-256-GCM"})]}),(n==null?void 0:n.status)==="RECORDING"&&a.jsx(ne,{$bg:"rgba(220, 38, 38, 0.12)",$color:"#B91C1C",children:"● Gravando ao vivo"})]}),a.jsxs("div",{className:"hdr-meta",children:[a.jsxs("span",{children:[a.jsx("strong",{children:Q((n==null?void 0:n.hostname)||"Estação")}),n!=null&&n.machine_ip?a.jsxs("span",{className:"mono",children:[" · LAN ",n.machine_ip]}):""]}),a.jsx("span",{children:"·"}),a.jsxs("span",{children:["Operador: ",a.jsx("strong",{children:Q((n==null?void 0:n.operator_name)||"—")})]}),a.jsx("span",{children:"·"}),a.jsx("span",{className:"mono",children:ie((n==null?void 0:n.session_started_at)||(n==null?void 0:n.started_at))}),a.jsx("span",{children:"·"}),a.jsxs("span",{className:"mono",children:[o.length," quadro(s) · ",We(n==null?void 0:n.file_size_bytes)]})]})]}),a.jsxs("div",{className:"hdr-actions",children:[a.jsxs(Z,{type:"button","data-recording-verify-btn":"true",disabled:$||L||!n,onClick:he,title:"Recalcular SHA-256 e validar tags AES-256-GCM de todos os quadros",children:[a.jsx(re,{size:14}),a.jsx("span",{children:L?"Verificando...":"Verificar integridade"})]}),a.jsxs(Z,{type:"button",$primary:!0,"data-recording-export-btn":"true",disabled:$||o.length===0||j!==null,onClick:xe,title:"Renderizar vídeo .webm com carimbo forense e registrar exportação na auditoria",children:[a.jsx(ye,{size:14}),a.jsx("span",{children:j!==null?`Exportando ${j}%...`:"Exportar vídeo (.webm)"})]}),a.jsx(Z,{type:"button",onClick:h,"aria-label":"Fechar player","data-recording-close-btn":"true",children:a.jsx(ve,{size:14})})]})]}),g&&a.jsxs(oe,{$valid:!!g.valid,"data-recording-verify-result":String(!!g.valid),children:[a.jsxs("span",{children:[g.valid?"✓ Selo íntegro: ":"✕ Alerta de integridade: ",g.reason,g.total_frames>0?` (${g.verified_frames}/${g.total_frames} quadros validados)`:""]}),g.computed_sha256&&a.jsxs("span",{style:{fontFamily:"monospace",fontSize:"0.7rem"},children:["SHA-256: ",String(g.computed_sha256).slice(0,16),"…"]})]}),K&&a.jsx(oe,{$valid:!1,children:a.jsx("span",{children:K})}),a.jsxs(Ce,{children:[a.jsxs(Pe,{children:[a.jsx(Ie,{children:$?a.jsx("div",{style:{color:"#94A3B8",fontSize:"0.84rem"},children:"Decifrando índice da gravação (AES-256-GCM)..."}):o.length===0?a.jsx("div",{style:{color:"#94A3B8",fontSize:"0.84rem",textAlign:"center",maxWidth:380},children:(n==null?void 0:n.status)==="EXPIRED_PURGED"?"O arquivo visual desta gravação já foi expurgado automaticamente pela política de retenção, mas o selo SHA-256 e os metadados de auditoria seguem preservados.":"Nenhum quadro capturado para esta sessão (estação com agente anterior à v2.13.0 ou sessão encerrada antes do primeiro quadro)."}):a.jsxs(a.Fragment,{children:[a.jsx("canvas",{ref:H,"data-recording-canvas":"true"}),(fe||j!==null)&&a.jsx(Fe,{children:j!==null?`Gerando vídeo .webm (${j}%)...`:`Decifrando quadro #${((ee=o[f])==null?void 0:ee.seq)||1}...`})]})}),a.jsxs(Be,{children:[a.jsxs(Ae,{children:[G>0&&w.map((t,r)=>{const d=Math.min(100,Math.max(0,Number(t.offset_ms||0)/G*100));return a.jsx("span",{className:"win-marker",style:{left:`${d}%`},title:`${B(t.offset_ms)} · ${t.process_name}: ${t.window_title}`},`${t.offset_ms}-${r}`)}),a.jsx("input",{type:"range","aria-label":"Linha do tempo da gravação",min:0,max:Math.max(0,o.length-1),value:Math.min(f,Math.max(0,o.length-1)),disabled:o.length===0,onChange:t=>{u(!1),x(Number(t.target.value))}})]}),a.jsxs(Le,{children:[a.jsxs("div",{className:"ctrl-group",children:[a.jsxs(F,{type:"button","data-recording-play-btn":"true",disabled:o.length===0,onClick:()=>{!k&&f>=o.length-1&&x(0),u(t=>!t)},children:[k?a.jsx(je,{size:13}):a.jsx(Se,{size:13}),a.jsx("span",{children:k?"Pausar":"Reproduzir"})]}),a.jsx(F,{type:"button",disabled:o.length===0||f<=0,onClick:()=>{u(!1),x(t=>Math.max(0,t-1))},title:"Quadro anterior (←)",children:a.jsx($e,{size:13})}),a.jsx(F,{type:"button",disabled:o.length===0||f>=o.length-1,onClick:()=>{u(!1),x(t=>Math.min(o.length-1,t+1))},title:"Próximo quadro (→)",children:a.jsx(ke,{size:13})}),a.jsxs("span",{className:"time-readout","data-recording-time-readout":"true",children:[B(W)," / ",B(G)," · Quadro"," ",o.length>0?f+1:0,"/",o.length]})]}),a.jsx("div",{className:"ctrl-group",children:[1,2,4,8].map(t=>a.jsxs(F,{type:"button",$active:A===t,"data-recording-speed":t,onClick:()=>ce(t),children:[t,"×"]},t))})]})]})]}),a.jsxs(De,{children:[a.jsxs(Te,{children:[a.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6},children:[a.jsx(Me,{size:14}),a.jsx("span",{children:"Janelas ativas na sessão"})]}),a.jsx("span",{style:{fontSize:"0.68rem",color:"#64748B"},children:w.length})]}),a.jsx(He,{"data-recording-window-timeline":"true",children:w.length===0?a.jsx("div",{style:{padding:"18px 10px",fontSize:"0.75rem",color:"#64748B",textAlign:"center"},children:"Nenhuma troca de janela registrada nesta sessão."}):w.map((t,r)=>a.jsxs(Oe,{type:"button",$active:r===ue,"data-recording-window-item":r,onClick:()=>me(t.offset_ms),children:[a.jsxs("div",{className:"tl-top",children:[a.jsx("span",{className:"tl-time",children:B(t.offset_ms)}),a.jsx("span",{className:"tl-proc",children:t.process_name||"sistema"})]}),a.jsx("div",{className:"tl-title",title:t.window_title,children:Q(t.window_title||t.process_name||"Janela")})]},`${t.offset_ms}-${r}`))}),a.jsxs(Ge,{children:[a.jsx("div",{style:{fontWeight:700,color:"#1E2420"},children:"Cadeia de Custódia (LGPD)"}),a.jsxs("div",{children:["Sessão: ",a.jsx("strong",{style:{fontFamily:"monospace"},children:String(i).slice(0,8)})," · Retenção até"," ",a.jsx("strong",{children:ie(n==null?void 0:n.retention_until)})]}),(n==null?void 0:n.sha256_hash)&&a.jsxs("div",{className:"hash-row",children:[a.jsxs("span",{title:n.sha256_hash,children:["SHA-256: ",String(n.sha256_hash).slice(0,22),"…"]}),a.jsx("button",{type:"button",style:{border:"none",background:"transparent",cursor:"pointer",color:"#0F766E",display:"inline-flex",alignItems:"center"},title:"Copiar hash SHA-256 completo",onClick:()=>{var t;(t=navigator.clipboard)==null||t.writeText(n.sha256_hash).catch(()=>{}),X(!0),setTimeout(()=>X(!1),1600)},children:pe?a.jsx(Re,{size:12}):a.jsx(_e,{size:12})})]}),a.jsx("div",{style:{fontSize:"0.67rem",color:"#64748B",lineHeight:1.4},children:"Zero keylogger · Apenas telas da sessão autorizada · Este acesso ao player foi registrado na trilha de auditoria."})]})]})]})]})}):null}export{qe as R};
