import{r as N,j as n,h as l}from"./index-CXtGj_o6.js";const M=l.section`
  display: grid;
  grid-template-columns: minmax(290px, 0.92fr) minmax(0, 1.48fr);
  gap: 14px;

  @media (max-width: 940px) {
    grid-template-columns: 1fr;
  }
`,A=l.div`
  background: ${({theme:e})=>e.colors.bgSurface};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: ${({theme:e})=>e.radius.lg};
  padding: 15px 18px 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
`,C=l.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;

  .ch-titles {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  h3 {
    margin: 0;
    font-size: 0.84rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
    letter-spacing: -0.01em;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .ch-sub {
    font-size: 0.7rem;
    color: ${({theme:e})=>e.colors.textMuted};
  }
`,E=l.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  font-size: 0.68rem;
  color: ${({theme:e})=>e.colors.textSecondary};

  .lg-item {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    white-space: nowrap;
  }

  .lg-dot {
    width: 7px;
    height: 7px;
    border-radius: 2px;
    flex-shrink: 0;
  }
`,P=l.div`
  display: flex;
  align-items: center;
  gap: 18px;
  flex: 1;

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }
`,z=l.div`
  position: relative;
  width: 132px;
  height: 132px;
  flex-shrink: 0;

  svg {
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);
    display: block;
  }

  .donut-seg {
    cursor: pointer;
    transition: opacity 150ms ease, stroke-width 150ms ease;

    &:hover {
      opacity: 0.86;
    }
  }

  .donut-center {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    pointer-events: none;
    line-height: 1.05;
  }

  .dc-pct {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.38rem;
    font-weight: 700;
    letter-spacing: -0.03em;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  .dc-lbl {
    font-size: 0.66rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: ${({theme:e})=>e.colors.textMuted};
    margin-top: 2px;
  }
`,T=l.div`
  flex: 1;
  min-width: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 5px;
`,F=l.button`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 9px;
  border-radius: 7px;
  border: 1px solid
    ${({$active:e,$color:o})=>e?`${o}66`:"transparent"};
  background: ${({$active:e,$color:o})=>e?`${o}14`:"transparent"};
  cursor: pointer;
  text-align: left;
  transition: background 140ms ease, border-color 140ms ease;

  &:hover {
    background: ${({$active:e,$color:o,theme:p})=>e?`${o}1c`:p.colors.bgSurfaceSubtle};
  }

  .dl-left {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
    font-size: 0.75rem;
    font-weight: ${({$active:e})=>e?700:500};
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  .dl-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${({$color:e})=>e};
    flex-shrink: 0;
  }

  .dl-right {
    display: inline-flex;
    align-items: baseline;
    gap: 6px;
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
    font-size: 0.67rem;
    color: ${({theme:e})=>e.colors.textMuted};
    min-width: 28px;
    text-align: right;
  }
`,W=l.div`
  padding-top: 8px;
  border-top: 1px solid rgba(30, 36, 32, 0.06);
  font-size: 0.69rem;
  color: ${({theme:e})=>e.colors.textSecondary};
  font-variant-numeric: tabular-nums;
  line-height: 1.35;

  strong {
    color: ${({theme:e})=>e.colors.textPrimary};
    font-weight: 600;
  }
`,G=l.div`
  flex: 1;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 10px;
  min-height: 150px;
  padding: 6px 4px 0;
  overflow-x: auto;
  scrollbar-width: thin;
`,S=l.button`
  flex: 1;
  min-width: 52px;
  max-width: 96px;
  border: none;
  background: transparent;
  padding: 0 2px 4px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  cursor: pointer;
  border-radius: 7px;
  transition: background 140ms ease;

  &:hover {
    background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  }

  .col-val {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.72rem;
    font-weight: 700;
    color: ${({$active:e,theme:o})=>e?o.colors.brandPrimary:o.colors.textPrimary};
    line-height: 1;
  }

  .col-track {
    width: 100%;
    max-width: 34px;
    height: 112px;
    border-radius: 5px 5px 2px 2px;
    background: rgba(30, 36, 32, 0.045);
    display: flex;
    flex-direction: column-reverse;
    overflow: hidden;
    box-shadow: ${({$active:e})=>e?"0 0 0 2px rgba(45, 106, 79, 0.55)":"none"};
    transition: box-shadow 140ms ease;
  }

  .col-seg {
    width: 100%;
    transition: height 220ms cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  .col-lbl {
    width: 100%;
    font-size: 0.67rem;
    font-weight: ${({$active:e})=>e?700:500};
    color: ${({$active:e,theme:o})=>e?o.colors.brandPrimary:o.colors.textSecondary};
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    padding-bottom: 2px;
    border-bottom: 2px solid
      ${({$active:e,theme:o})=>e?o.colors.brandPrimary:"transparent"};
  }
`,D=l.div`
  flex: 1;
  min-height: 132px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.78rem;
  color: ${({theme:e})=>e.colors.textMuted};
  text-align: center;
  padding: 12px;
`,a={NORMAL:"#2D6A4F",WARNING:"#B45309",CRITICAL:"#C81E1E",OFFLINE:"#94A3B8"};function B(e,o=11){const p=String(e||"").trim();return p.length<=o?p:p.slice(0,o-1).trimEnd()+"…"}function q({machines:e=[],unitCounts:o=[],sectorCounts:p=[],unitFilter:j="ALL",sectorFilter:O="ALL",statusFilter:m="ALL",selectedUnitName:$=null,unitBarSubtitle:R="Clique em uma coluna para filtrar a unidade",onSelectStatus:v,onSelectUnit:y,onSelectSector:w}){const r=N.useMemo(()=>{let t=0,s=0,d=0,i=0;for(const h of e)h.health_status==="CRITICAL"?d+=1:h.health_status==="WARNING"?s+=1:h.health_status==="OFFLINE"?i+=1:t+=1;const c=e.length,u=t+s+d,g=c>0?Math.round(u/c*100):0;return{total:c,online:u,onlinePct:g,normal:t,warning:s,critical:d,offline:i}},[e]),k=N.useMemo(()=>{const t=[{key:"NORMAL",label:"Saudáveis",count:r.normal,color:a.NORMAL},{key:"WARNING",label:"Atenção",count:r.warning,color:a.WARNING},{key:"CRITICAL",label:"Críticos",count:r.critical,color:a.CRITICAL},{key:"OFFLINE",label:"Offline",count:r.offline,color:a.OFFLINE}],d=2*Math.PI*52;let i=0;return t.map(c=>{const u=r.total>0?c.count/r.total*100:0,g=r.total>0?c.count/r.total*d:0,h={...c,pct:Math.round(u),dashLen:g,circumference:d,offset:-i};return i+=g,h})},[r]),x=j!=="ALL"&&!!$,f=N.useMemo(()=>{const t=x?p:o,s=t.filter(i=>Number(i.total||0)>0);return(s.length>0?s:t).slice().sort((i,c)=>Number(c.total||0)-Number(i.total||0)).slice(0,8)},[x,p,o]),b=N.useMemo(()=>Math.max(1,...f.map(t=>Number(t.total||0))),[f]),L=t=>{v&&v(m===t?"ALL":t)};return n.jsxs(M,{"aria-label":"Gráficos de saúde e distribuição da frota",children:[n.jsxs(A,{children:[n.jsx(C,{children:n.jsxs("div",{className:"ch-titles",children:[n.jsx("h3",{children:"Saúde da frota"}),n.jsx("span",{className:"ch-sub",children:"Online inclui saudáveis, atenção e críticos"})]})}),n.jsxs(P,{children:[n.jsxs(z,{children:[n.jsxs("svg",{viewBox:"0 0 140 140",role:"img","aria-label":`Saúde da frota: ${r.onlinePct}% online`,children:[n.jsx("circle",{cx:"70",cy:"70",r:"52",fill:"none",stroke:"rgba(30, 36, 32, 0.08)",strokeWidth:"16"}),r.total>0&&k.filter(t=>t.count>0).map(t=>{const s=m!=="ALL"&&m!==t.key&&!(m==="ONLINE"&&t.key!=="OFFLINE")&&!(m==="ATTENTION"&&(t.key==="WARNING"||t.key==="CRITICAL"));return n.jsx("circle",{className:"donut-seg",cx:"70",cy:"70",r:"52",fill:"none",stroke:t.color,strokeWidth:m===t.key?"19":"16",strokeDasharray:`${t.dashLen} ${t.circumference-t.dashLen}`,strokeDashoffset:t.offset,opacity:s?.28:1,onClick:()=>L(t.key),children:n.jsx("title",{children:`${t.label}: ${t.count} (${t.pct}%) — clique para filtrar`})},t.key)})]}),n.jsxs("div",{className:"donut-center",children:[n.jsxs("span",{className:"dc-pct",children:[r.onlinePct,"%"]}),n.jsx("span",{className:"dc-lbl",children:"online"})]})]}),n.jsx(T,{children:k.map(t=>{const s=m===t.key;return n.jsxs(F,{type:"button",$active:s,$color:t.color,onClick:()=>L(t.key),title:`Filtrar estações: ${t.label}`,children:[n.jsxs("span",{className:"dl-left",children:[n.jsx("span",{className:"dl-dot"}),n.jsx("span",{children:t.label})]}),n.jsxs("span",{className:"dl-right",children:[n.jsx("span",{className:"dl-val",children:t.count}),n.jsxs("span",{className:"dl-pct",children:[t.pct,"%"]})]})]},t.key)})})]}),n.jsxs(W,{children:[n.jsxs("strong",{children:["Online: ",r.online]})," (",r.normal," saudáveis · ",r.warning," atenção · ",r.critical," críticos) · ",n.jsxs("strong",{children:["Offline: ",r.offline]})]})]}),n.jsxs(A,{children:[n.jsxs(C,{children:[n.jsxs("div",{className:"ch-titles",children:[n.jsx("h3",{children:x?`Setores — ${$}`:"Distribuição por unidade (Top 8)"}),n.jsx("span",{className:"ch-sub",children:x?"Clique em uma coluna para filtrar o setor":R})]}),n.jsxs(E,{children:[n.jsxs("span",{className:"lg-item",children:[n.jsx("span",{className:"lg-dot",style:{background:a.NORMAL}}),"Saudável"]}),n.jsxs("span",{className:"lg-item",children:[n.jsx("span",{className:"lg-dot",style:{background:a.WARNING}}),"Atenção"]}),n.jsxs("span",{className:"lg-item",children:[n.jsx("span",{className:"lg-dot",style:{background:a.CRITICAL}}),"Crítico"]}),n.jsxs("span",{className:"lg-item",children:[n.jsx("span",{className:"lg-dot",style:{background:a.OFFLINE}}),"Offline"]})]})]}),f.length===0?n.jsxs(D,{children:["Nenhuma ",x?"estação em setor":"unidade"," encontrada para os filtros atuais."]}):n.jsx(G,{children:f.map(t=>{const s=Number(t.total||0),d=Number(t.normal||0)+Number(t.warning||0)+Number(t.critical||0),i=Number(t.warning||0)+Number(t.critical||0),c=x?String(t.id)===String(O):String(t.id)===String(j),u=Number(t.normal||0)/b*100,g=Number(t.warning||0)/b*100,h=Number(t.critical||0)/b*100,I=Number(t.offline||0)/b*100;return n.jsxs(S,{type:"button",$active:c,title:`${t.name}: ${s} PC(s) · ${d} ligado(s) (${i} em alerta) · ${t.offline||0} desligado(s)`,onClick:()=>{x?w==null||w(t.id,t.unitId):y==null||y(t.id)},children:[n.jsx("span",{className:"col-val",children:s}),n.jsxs("div",{className:"col-track",children:[u>0&&n.jsx("div",{className:"col-seg",style:{height:`${u}%`,background:a.NORMAL}}),g>0&&n.jsx("div",{className:"col-seg",style:{height:`${g}%`,background:a.WARNING}}),h>0&&n.jsx("div",{className:"col-seg",style:{height:`${h}%`,background:a.CRITICAL}}),I>0&&n.jsx("div",{className:"col-seg",style:{height:`${I}%`,background:a.OFFLINE}})]}),n.jsx("span",{className:"col-lbl",children:B(t.name,x?10:11)})]},t.id)})})]})]})}export{q as F};
