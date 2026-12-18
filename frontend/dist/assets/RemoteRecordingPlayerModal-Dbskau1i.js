import{r as s,A as E,j as a,a9 as $e,f as se,a1 as Re,Q as qe,ak as Qe,ag as Ze,ao as Je,a5 as Ke,m as Xe,T as Ye,a7 as et,h as f}from"./index-CKw2jd1q.js";const tt=f.div`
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
`,at=f.div`
  width: 100%;
  max-width: 1180px;
  max-height: 92vh;
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderStrong};
  border-radius: ${({theme:t})=>t.radius.lg};
  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.35);
  display: flex;
  flex-direction: column;
  overflow: hidden;

  @media (max-width: 767px) {
    max-height: 100vh;
    height: 100vh;
    border-radius: 0;
  }
`,rt=f.div`
  padding: 12px 16px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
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
    color: ${({theme:t})=>t.colors.textPrimary};
    flex-wrap: wrap;
  }

  .hdr-meta {
    font-size: 0.74rem;
    color: ${({theme:t})=>t.colors.textSecondary};
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .mono {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
  }

  .hdr-actions {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
`,_e=f.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 700;
  white-space: nowrap;
  background: ${({$bg:t})=>t||"rgba(15, 118, 110, 0.12)"};
  color: ${({$color:t})=>t||"#0F766E"};
`,Z=f.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 33px;
  padding: 0 11px;
  border-radius: 7px;
  border: 1px solid
    ${({$primary:t,theme:i})=>t?i.colors.brandPrimary:i.colors.borderStrong};
  background: ${({$primary:t,theme:i})=>t?i.colors.brandPrimary:i.colors.bgSurface};
  color: ${({$primary:t,theme:i})=>t?"#ffffff":i.colors.textPrimary};
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${({$primary:t,theme:i})=>t?i.colors.brandPrimaryHover:i.colors.bgSurfaceHover};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,nt=f.div`
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 310px;
  overflow: hidden;

  @media (max-width: 960px) {
    grid-template-columns: minmax(0, 1fr);
    overflow-y: auto;
  }
`,ot=f.div`
  display: flex;
  flex-direction: column;
  background: #0b1120;
  min-height: 320px;
  overflow: hidden;
`,it=f.div`
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  overflow: hidden;

  canvas,
  video {
    max-width: 100%;
    max-height: 100%;
    width: auto;
    height: auto;
    object-fit: contain;
    border-radius: 6px;
    background: #020617;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
  }
`,Ee=f.div`
  position: absolute;
  top: 18px;
  left: 18px;
  padding: 5px 10px;
  border-radius: 6px;
  background: rgba(15, 23, 42, 0.82);
  color: #e2e8f0;
  font-size: 0.72rem;
  font-weight: 600;
  font-family: ${({theme:t})=>t.fonts.mono};
  pointer-events: none;
`,st=f.div`
  padding: 10px 14px 12px;
  background: #111827;
  border-top: 1px solid rgba(148, 163, 184, 0.16);
  display: flex;
  flex-direction: column;
  gap: 8px;
  color: #f1f5f9;
`,lt=f.div`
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
`,dt=f.div`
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
    font-family: ${({theme:t})=>t.fonts.mono};
    font-size: 0.74rem;
    font-variant-numeric: tabular-nums;
    color: #cbd5e1;
    margin-left: 4px;
  }
`,J=f.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 30px;
  padding: 0 10px;
  border-radius: 6px;
  border: 1px solid ${({$active:t})=>t?"#10B981":"rgba(148, 163, 184, 0.25)"};
  background: ${({$active:t})=>t?"rgba(16, 185, 129, 0.2)":"rgba(30, 41, 59, 0.85)"};
  color: ${({$active:t})=>t?"#6EE7B7":"#E2E8F0"};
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
`,ct=f.aside`
  border-left: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurface};
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;

  @media (max-width: 960px) {
    border-left: none;
    border-top: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  }
`,ut=f.div`
  padding: 11px 14px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  font-size: 0.76rem;
  font-weight: 700;
  color: ${({theme:t})=>t.colors.textPrimary};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
`,ft=f.div`
  flex: 1;
  min-height: 120px;
  overflow-y: auto;
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 5px;
`,pt=f.button`
  text-align: left;
  width: 100%;
  padding: 8px 10px;
  border-radius: 7px;
  border: 1px solid
    ${({$active:t,theme:i})=>t?"rgba(15, 118, 110, 0.4)":i.colors.borderSubtle};
  background: ${({$active:t,theme:i})=>t?"rgba(15, 118, 110, 0.08)":i.colors.bgSurface};
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 2px;

  &:hover {
    background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  }

  .tl-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    font-size: 0.7rem;
  }

  .tl-time {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-weight: 700;
    color: #0f766e;
  }

  .tl-proc {
    font-family: ${({theme:t})=>t.fonts.mono};
    color: ${({theme:t})=>t.colors.textSecondary};
    font-size: 0.67rem;
  }

  .tl-title {
    font-size: 0.73rem;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,mt=f.div`
  padding: 11px 14px;
  border-top: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 0.71rem;
  color: ${({theme:t})=>t.colors.textSecondary};

  .hash-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    background: ${({theme:t})=>t.colors.bgSurface};
    border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
    border-radius: 6px;
    padding: 5px 8px;
    font-family: ${({theme:t})=>t.fonts.mono};
    font-size: 0.66rem;
    color: ${({theme:t})=>t.colors.textPrimary};
    word-break: break-all;
  }
`,ke=f.div`
  padding: 9px 14px;
  font-size: 0.75rem;
  font-weight: 600;
  border-bottom: 1px solid ${({$valid:t})=>t?"#BBF7D0":"#FECACA"};
  background: ${({$valid:t})=>t?"#F0FDF4":"#FEF2F2"};
  color: ${({$valid:t})=>t?"#166534":"#991B1B"};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
`;function F(t){const i=Math.max(0,Math.floor(Number(t||0)/1e3)),y=Math.floor(i/60),k=i%60;return`${String(y).padStart(2,"0")}:${String(k).padStart(2,"0")}`}function Pe(t){const i=Math.max(0,Number(t||0));return i<1024?`${i} B`:i<1024*1024?`${(i/1024).toFixed(1)} KB`:`${(i/(1024*1024)).toFixed(2)} MB`}function Ne(t){if(!t)return"—";const i=new Date(t);return Number.isNaN(i.getTime())?"—":i.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"})}function xt({token:t,sessionUuid:i,onClose:y}){var ve,je;const[k,le]=s.useState(!0),[de,M]=s.useState(""),[n,Ce]=s.useState(null),[ce,ue]=s.useState("FRAMES"),[$,fe]=s.useState(null),[o,ze]=s.useState([]),[j,Fe]=s.useState([]),[x,pe]=s.useState(""),[K,me]=s.useState(!1),[Be,D]=s.useState(0),[H,he]=s.useState(0),[X,xe]=s.useState(!1),[p,P]=s.useState(0),[O,v]=s.useState(!1),[S,ge]=s.useState(1),[Ae,V]=s.useState(!1),[Y,be]=s.useState(!1),[g,ee]=s.useState(null),[Le,we]=s.useState(!1),[R,te]=s.useState(null),ae=s.useRef(null),N=s.useRef(null),C=s.useRef(""),G=s.useRef(null),B=s.useRef(new Map),A=s.useRef(new Map),l=ce==="MP4",re=s.useCallback(()=>{for(const e of B.current.values())try{window.URL.revokeObjectURL(e)}catch{}if(B.current.clear(),A.current.clear(),C.current){try{window.URL.revokeObjectURL(C.current)}catch{}C.current=""}G.current=null,pe("")},[]);s.useEffect(()=>{if(!t||!i)return;let e=!1;return le(!0),M(""),ee(null),v(!1),ge(1),P(0),D(0),he(0),ue("FRAMES"),fe(null),re(),E.getRemoteSessionRecording(t,i).then(r=>{if(e)return;const d=(r==null?void 0:r.recording)||null,c=String((r==null?void 0:r.media_format)||(d==null?void 0:d.media_format)||"FRAMES").toUpperCase()==="MP4"?"MP4":"FRAMES";Ce(d),ue(c),fe((r==null?void 0:r.mp4_meta)||null),ze(Array.isArray(r==null?void 0:r.frames)?r.frames:[]),Fe(Array.isArray(r==null?void 0:r.window_events)?r.window_events:[])}).catch(r=>{e||M((r==null?void 0:r.message)||"Não foi possível abrir a gravação desta sessão.")}).finally(()=>{e||le(!1)}),()=>{e=!0,re()}},[t,i,re]),s.useEffect(()=>{if(!t||!i||!l||!n||n.status==="EXPIRED_PURGED")return;let e=!1;return me(!0),E.fetchRemoteRecordingVideoBlob(t,i).then(r=>{if(e)return;if(C.current)try{window.URL.revokeObjectURL(C.current)}catch{}const d=window.URL.createObjectURL(r);G.current=r,C.current=d,pe(d)}).catch(r=>{e||M((r==null?void 0:r.message)||"Falha ao decifrar o vídeo MP4 desta sessão.")}).finally(()=>{e||me(!1)}),()=>{e=!0}},[t,i,l,n]),s.useEffect(()=>{l&&N.current&&(N.current.playbackRate=S)},[l,S,x]);const U=s.useCallback(async e=>{if(B.current.has(e))return B.current.get(e);if(A.current.has(e))return A.current.get(e);const r=E.fetchRemoteRecordingFrameBlob(t,i,e).then(d=>{const c=window.URL.createObjectURL(d);return B.current.set(e,c),c}).finally(()=>{A.current.delete(e)});return A.current.set(e,r),r},[t,i]);s.useEffect(()=>{if(l||!o.length||p<0||p>=o.length)return;let e=!1;const r=o[p];V(!0),U(r.seq).then(d=>{if(e)return;const c=new Image;c.onload=()=>{if(e)return;const u=ae.current;if(u){const m=c.naturalWidth||r.width||1280,h=c.naturalHeight||r.height||720;(u.width!==m||u.height!==h)&&(u.width=m,u.height=h);const b=u.getContext("2d");b&&b.drawImage(c,0,0,m,h)}V(!1)},c.onerror=()=>{e||V(!1)},c.src=d}).catch(()=>{e||V(!1)});for(let d=1;d<=4;d+=1){const c=o[p+d];c&&U(c.seq).catch(()=>{})}return()=>{e=!0}},[l,o,p,U]),s.useEffect(()=>{var m,h;if(l||!O||o.length<=1)return;if(p>=o.length-1){v(!1);return}const e=Number(((m=o[p])==null?void 0:m.offset_ms)||0),r=Number(((h=o[p+1])==null?void 0:h.offset_ms)||e+1e3),d=Math.max(250,Math.min(4e3,r-e||1e3)),c=Math.max(110,Math.round(d/S)),u=setTimeout(()=>{P(b=>b+1<o.length?b+1:b)},c);return()=>clearTimeout(u)},[l,O,p,o,S]);const W=s.useCallback(()=>{if(l){const e=N.current;if(!e)return;e.paused||e.ended?(e.ended&&(e.currentTime=0),e.playbackRate=S,e.play().catch(()=>{})):e.pause();return}o.length&&v(e=>(!e&&p>=o.length-1&&P(0),!e))},[l,S,o.length,p]),L=s.useCallback(e=>{if(l){const r=N.current;if(!r)return;const d=Number.isFinite(r.duration)&&r.duration>0?r.duration:H,c=Math.max(0,Math.min(d||0,(r.currentTime||0)+e*5));r.currentTime=c,D(c);return}o.length&&(v(!1),P(r=>Math.max(0,Math.min(o.length-1,r+e))))},[l,H,o.length]);s.useEffect(()=>{const e=r=>{r.key==="Escape"?y==null||y():r.key===" "&&(l?x:o.length>0)?(r.preventDefault(),W()):r.key==="ArrowRight"&&(l?x:o.length>0)?L(1):r.key==="ArrowLeft"&&(l?x:o.length>0)&&L(-1)};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[y,l,x,o.length,W,L]);const _=s.useMemo(()=>{var e;return l?Math.max(Math.round(Number(H||0)*1e3),Number(($==null?void 0:$.duration_ms)||0),Number((n==null?void 0:n.duration_seconds)||0)*1e3):o.length?Math.max(Number(((e=o[o.length-1])==null?void 0:e.offset_ms)||0),Number((n==null?void 0:n.duration_seconds)||0)*1e3):Number((n==null?void 0:n.duration_seconds)||0)*1e3},[l,H,$,o,n]),I=l?Math.round(Number(Be||0)*1e3):Number(((ve=o[p])==null?void 0:ve.offset_ms)||0),Ie=s.useMemo(()=>{if(!j.length)return-1;let e=0;for(let r=0;r<j.length;r+=1)Number(j[r].offset_ms||0)<=I+500&&(e=r);return e},[j,I]);function ye(e){const r=Math.max(0,Number(e||0));if(l){const u=N.current;if(u){const m=r/1e3,h=Number.isFinite(u.duration)&&u.duration>0?u.duration:_/1e3,b=h>0?Math.min(h,m):m;u.currentTime=b,D(b)}return}if(!o.length)return;v(!1);let d=0,c=Number.POSITIVE_INFINITY;for(let u=0;u<o.length;u+=1){const m=Math.abs(Number(o[u].offset_ms||0)-r);m<c&&(c=m,d=u)}P(d)}async function Te(){if(!(!t||!i||Y)){be(!0);try{const e=await E.verifyRemoteSessionRecording(t,i);ee((e==null?void 0:e.verification)||null)}catch(e){ee({valid:!1,reason:(e==null?void 0:e.message)||"Erro ao verificar integridade criptográfica."})}finally{be(!1)}}}async function De(){if(!(!t||!i||X)){xe(!0),M("");try{let e=G.current;e||(e=await E.fetchRemoteRecordingVideoBlob(t,i),G.current=e);const r=window.URL.createObjectURL(e),d=document.createElement("a");d.href=r;const c=String((n==null?void 0:n.hostname)||"estacao").replace(/[^a-zA-Z0-9_-]/g,"");d.download=`pulso-rmm-auditoria-${c}-${String(i).slice(0,8)}.mp4`,document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>window.URL.revokeObjectURL(r),5e3),await E.auditRemoteRecordingExport(t,i,"mp4").catch(()=>{})}catch(e){M((e==null?void 0:e.message)||"Falha ao baixar o vídeo MP4.")}finally{xe(!1)}}}async function He(){if(!o.length||R!==null)return;const e=ae.current;if(!e||typeof e.captureStream!="function"||typeof window.MediaRecorder>"u"){M("Seu navegador não suporta exportação nativa de vídeo .webm (Canvas MediaRecorder).");return}v(!1),te(1);try{const r=window.MediaRecorder.isTypeSupported("video/webm;codecs=vp9")?"video/webm;codecs=vp9":"video/webm",d=e.captureStream(10),c=new window.MediaRecorder(d,{mimeType:r,videoBitsPerSecond:12e5}),u=[];c.ondataavailable=w=>{w.data&&w.data.size>0&&u.push(w.data)};const m=new Promise(w=>{c.onstop=w});c.start();const h=e.getContext("2d");for(let w=0;w<o.length;w+=1){const q=o[w],Ue=await U(q.seq);await new Promise(Q=>{const z=new Image;z.onload=()=>{const oe=z.naturalWidth||q.width||1280,ie=z.naturalHeight||q.height||720;(e.width!==oe||e.height!==ie)&&(e.width=oe,e.height=ie),h==null||h.drawImage(z,0,0,oe,ie),Q()},z.onerror=Q,z.src=Ue}),te(Math.max(2,Math.round((w+1)/o.length*100)));const Me=o[w+1],We=Me?Math.max(180,Math.min(1800,Math.round((Number(Me.offset_ms||0)-Number(q.offset_ms||0))/2))):500;await new Promise(Q=>setTimeout(Q,We))}c.stop(),await m;const b=new Blob(u,{type:r}),Se=window.URL.createObjectURL(b),T=document.createElement("a");T.href=Se;const Ge=String((n==null?void 0:n.hostname)||"estacao").replace(/[^a-zA-Z0-9_-]/g,"");T.download=`pulso-rmm-auditoria-${Ge}-${String(i).slice(0,8)}.webm`,document.body.appendChild(T),T.click(),T.remove(),setTimeout(()=>window.URL.revokeObjectURL(Se),5e3),await E.auditRemoteRecordingExport(t,i,"webm").catch(()=>{})}catch(r){M((r==null?void 0:r.message)||"Falha ao exportar vídeo .webm.")}finally{te(null)}}if(!i)return null;const ne=(n==null?void 0:n.status)==="EXPIRED_PURGED",Oe=!ne&&(l?!!(x||K):o.length>0),Ve=l?[.5,1,2,4]:[1,2,4,8];return a.jsx(tt,{role:"dialog","aria-modal":"true","aria-label":"Player de gravação auditável de sessão remota","data-recording-player-modal":"true","data-recording-media-format":ce,onClick:e=>{e.target===e.currentTarget&&(y==null||y())},children:a.jsxs(at,{children:[a.jsxs(rt,{children:[a.jsxs("div",{className:"hdr-left",children:[a.jsxs("div",{className:"hdr-title",children:[a.jsx("span",{children:"Gravação Auditável de Sessão Remota"}),a.jsxs(_e,{$bg:"rgba(15, 118, 110, 0.12)",$color:"#0F766E","data-recording-format-pill":"true",children:[a.jsx($e,{size:12}),a.jsx("span",{children:l?`MP4 H.264 · ${(n==null?void 0:n.encryption_algo)||"AES-256-GCM"}`:(n==null?void 0:n.encryption_algo)||"AES-256-GCM"})]}),(n==null?void 0:n.status)==="RECORDING"&&a.jsx(_e,{$bg:"rgba(220, 38, 38, 0.12)",$color:"#B91C1C",children:"● Gravando ao vivo"})]}),a.jsxs("div",{className:"hdr-meta",children:[a.jsxs("span",{children:[a.jsx("strong",{children:se((n==null?void 0:n.hostname)||"Estação")}),n!=null&&n.machine_ip?a.jsxs("span",{className:"mono",children:[" · LAN ",n.machine_ip]}):""]}),a.jsx("span",{children:"·"}),a.jsxs("span",{children:["Operador: ",a.jsx("strong",{children:se((n==null?void 0:n.operator_name)||"—")})]}),a.jsx("span",{children:"·"}),a.jsx("span",{className:"mono",children:Ne((n==null?void 0:n.session_started_at)||(n==null?void 0:n.started_at))}),a.jsx("span",{children:"·"}),a.jsx("span",{className:"mono",children:l?`MP4 ${($==null?void 0:$.fps)||(n==null?void 0:n.fps)||8} FPS · ${Pe(n==null?void 0:n.file_size_bytes)}`:`${o.length} quadro(s) · ${Pe(n==null?void 0:n.file_size_bytes)}`})]})]}),a.jsxs("div",{className:"hdr-actions",children:[a.jsxs(Z,{type:"button","data-recording-verify-btn":"true",disabled:k||Y||!n,onClick:Te,title:"Recalcular SHA-256 e validar integridade criptográfica AES-256-GCM",children:[a.jsx($e,{size:14}),a.jsx("span",{children:Y?"Verificando...":"Verificar integridade"})]}),l?a.jsxs(Z,{type:"button",$primary:!0,"data-recording-export-btn":"true",disabled:k||K||ne||X,onClick:De,title:"Baixar vídeo MP4 H.264 fluido pronto para Windows Media Player, VLC ou WhatsApp e registrar na auditoria",children:[a.jsx(Re,{size:14}),a.jsx("span",{children:X?"Baixando MP4...":"Baixar vídeo (.mp4)"})]}):a.jsxs(Z,{type:"button",$primary:!0,"data-recording-export-btn":"true",disabled:k||o.length===0||R!==null,onClick:He,title:"Renderizar vídeo .webm com carimbo forense e registrar exportação na auditoria",children:[a.jsx(Re,{size:14}),a.jsx("span",{children:R!==null?`Exportando ${R}%...`:"Exportar vídeo (.webm)"})]}),a.jsx(Z,{type:"button",onClick:y,"aria-label":"Fechar player","data-recording-close-btn":"true",children:a.jsx(qe,{size:14})})]})]}),g&&a.jsxs(ke,{$valid:!!g.valid,"data-recording-verify-result":String(!!g.valid),children:[a.jsxs("span",{children:[g.valid?"✓ Selo íntegro: ":"✕ Alerta de integridade: ",g.reason,g.media_format==="MP4"?" (MP4 H.264 íntegro)":g.total_frames>0?` (${g.verified_frames}/${g.total_frames} quadros validados)`:""]}),g.computed_sha256&&a.jsxs("span",{style:{fontFamily:"monospace",fontSize:"0.7rem"},children:["SHA-256: ",String(g.computed_sha256).slice(0,16),"…"]})]}),de&&a.jsx(ke,{$valid:!1,children:a.jsx("span",{children:de})}),a.jsxs(nt,{children:[a.jsxs(ot,{children:[a.jsx(it,{children:k?a.jsx("div",{style:{color:"#94A3B8",fontSize:"0.84rem"},children:"Decifrando gravação criptografada (AES-256-GCM)..."}):Oe?l?a.jsxs(a.Fragment,{children:[x&&a.jsx("video",{ref:N,src:x,playsInline:!0,preload:"auto","data-recording-video":"true",onClick:W,onLoadedMetadata:e=>{const r=e.currentTarget.duration;Number.isFinite(r)&&r>0&&he(r),e.currentTarget.playbackRate=S},onTimeUpdate:e=>{D(e.currentTarget.currentTime||0)},onPlay:()=>v(!0),onPause:()=>v(!1),onEnded:()=>v(!1)}),K&&a.jsx(Ee,{children:"Decifrando vídeo MP4 H.264 (AES-256-GCM)..."})]}):a.jsxs(a.Fragment,{children:[a.jsx("canvas",{ref:ae,"data-recording-canvas":"true"}),(Ae||R!==null)&&a.jsx(Ee,{children:R!==null?`Gerando vídeo .webm (${R}%)...`:`Decifrando quadro #${((je=o[p])==null?void 0:je.seq)||1}...`})]}):a.jsx("div",{style:{color:"#94A3B8",fontSize:"0.84rem",textAlign:"center",maxWidth:380},children:ne?"O arquivo visual desta gravação já foi expurgado automaticamente pela política de retenção, mas o selo SHA-256 e os metadados de auditoria seguem preservados.":"Nenhum quadro capturado para esta sessão (estação com agente anterior à v2.13.0 ou sessão encerrada antes do primeiro quadro)."})}),a.jsxs(st,{children:[a.jsxs(lt,{children:[_>0&&j.map((e,r)=>{const d=Math.min(100,Math.max(0,Number(e.offset_ms||0)/_*100));return a.jsx("span",{className:"win-marker",style:{left:`${d}%`},title:`${F(e.offset_ms)} · ${e.process_name}: ${e.window_title}`},`${e.offset_ms}-${r}`)}),l?a.jsx("input",{type:"range","aria-label":"Linha do tempo da gravação MP4",min:0,max:Math.max(100,_),step:50,value:Math.min(I,Math.max(100,_)),disabled:!x,onChange:e=>ye(Number(e.target.value))}):a.jsx("input",{type:"range","aria-label":"Linha do tempo da gravação",min:0,max:Math.max(0,o.length-1),value:Math.min(p,Math.max(0,o.length-1)),disabled:o.length===0,onChange:e=>{v(!1),P(Number(e.target.value))}})]}),a.jsxs(dt,{children:[a.jsxs("div",{className:"ctrl-group",children:[a.jsxs(J,{type:"button","data-recording-play-btn":"true",disabled:l?!x:o.length===0,onClick:W,children:[O?a.jsx(Qe,{size:13}):a.jsx(Ze,{size:13}),a.jsx("span",{children:O?"Pausar":"Reproduzir"})]}),a.jsx(J,{type:"button",disabled:l?!x:o.length===0||p<=0,onClick:()=>L(-1),title:l?"Voltar 5 segundos (←)":"Quadro anterior (←)",children:a.jsx(Je,{size:13})}),a.jsx(J,{type:"button",disabled:l?!x:o.length===0||p>=o.length-1,onClick:()=>L(1),title:l?"Avançar 5 segundos (→)":"Próximo quadro (→)",children:a.jsx(Ke,{size:13})}),a.jsx("span",{className:"time-readout","data-recording-time-readout":"true",children:l?`${F(I)} / ${F(_)} · MP4 Fluido`:`${F(I)} / ${F(_)} · Quadro ${o.length>0?p+1:0}/${o.length}`})]}),a.jsx("div",{className:"ctrl-group",children:Ve.map(e=>a.jsxs(J,{type:"button",$active:S===e,"data-recording-speed":e,onClick:()=>ge(e),children:[e,"×"]},e))})]})]})]}),a.jsxs(ct,{children:[a.jsxs(ut,{children:[a.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6},children:[a.jsx(Xe,{size:14}),a.jsx("span",{children:"Janelas ativas na sessão"})]}),a.jsx("span",{style:{fontSize:"0.68rem",color:"#64748B"},children:j.length})]}),a.jsx(ft,{"data-recording-window-timeline":"true",children:j.length===0?a.jsx("div",{style:{padding:"18px 10px",fontSize:"0.75rem",color:"#64748B",textAlign:"center"},children:"Nenhuma troca de janela registrada nesta sessão."}):j.map((e,r)=>a.jsxs(pt,{type:"button",$active:r===Ie,"data-recording-window-item":r,onClick:()=>ye(e.offset_ms),children:[a.jsxs("div",{className:"tl-top",children:[a.jsx("span",{className:"tl-time",children:F(e.offset_ms)}),a.jsx("span",{className:"tl-proc",children:e.process_name||"sistema"})]}),a.jsx("div",{className:"tl-title",title:e.window_title,children:se(e.window_title||e.process_name||"Janela")})]},`${e.offset_ms}-${r}`))}),a.jsxs(mt,{children:[a.jsx("div",{style:{fontWeight:700,color:"#1E2420"},children:"Cadeia de Custódia (LGPD)"}),a.jsxs("div",{children:["Sessão: ",a.jsx("strong",{style:{fontFamily:"monospace"},children:String(i).slice(0,8)})," · Retenção até"," ",a.jsx("strong",{children:Ne(n==null?void 0:n.retention_until)})]}),(n==null?void 0:n.sha256_hash)&&a.jsxs("div",{className:"hash-row",children:[a.jsxs("span",{title:n.sha256_hash,children:["SHA-256: ",String(n.sha256_hash).slice(0,22),"…"]}),a.jsx("button",{type:"button",style:{border:"none",background:"transparent",cursor:"pointer",color:"#0F766E",display:"inline-flex",alignItems:"center"},title:"Copiar hash SHA-256 completo",onClick:()=>{var e;(e=navigator.clipboard)==null||e.writeText(n.sha256_hash).catch(()=>{}),we(!0),setTimeout(()=>we(!1),1600)},children:Le?a.jsx(Ye,{size:12}):a.jsx(et,{size:12})})]}),a.jsx("div",{style:{fontSize:"0.67rem",color:"#64748B",lineHeight:1.4},children:"Zero keylogger · Apenas telas da sessão autorizada · Este acesso ao player foi registrado na trilha de auditoria."})]})]})]})]})})}export{xt as R};
