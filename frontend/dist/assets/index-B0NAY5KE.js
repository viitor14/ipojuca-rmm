const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DigitalTwin3D-CTz8dwLs.js","assets/assetLoader-Bsr2HXHq.js","assets/ModelShowcase-B1zDAbld.js","assets/InventoryView-PPklKrdg.js","assets/FleetChartsPanel-Iw-_PjoA.js","assets/MonitoringAuditView-CjeMwt31.js","assets/energyInsights-CQrwq_yZ.js","assets/RemoteRecordingPlayerModal-uSpAwPVx.js","assets/SettingsView-BqdSbazL.js","assets/NetworkOverviewView-CVM7X8li.js","assets/AnalyticsDashboardView-DGKFi_Ni.js"])))=>i.map(i=>d[i]);
var Ox=Object.defineProperty;var Fx=(e,s,i)=>s in e?Ox(e,s,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[s]=i;var Ch=(e,s,i)=>Fx(e,typeof s!="symbol"?s+"":s,i);(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))l(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const m of f.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&l(m)}).observe(document,{childList:!0,subtree:!0});function i(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function l(u){if(u.ep)return;u.ep=!0;const f=i(u);fetch(u.href,f)}})();function Dx(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var wu={exports:{}},ja={},Su={exports:{}},et={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $h;function Bx(){if($h)return et;$h=1;var e=Symbol.for("react.element"),s=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.provider"),m=Symbol.for("react.context"),v=Symbol.for("react.forward_ref"),w=Symbol.for("react.suspense"),q=Symbol.for("react.memo"),P=Symbol.for("react.lazy"),O=Symbol.iterator;function X(g){return g===null||typeof g!="object"?null:(g=O&&g[O]||g["@@iterator"],typeof g=="function"?g:null)}var me={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},J=Object.assign,Z={};function L(g,W,de){this.props=g,this.context=W,this.refs=Z,this.updater=de||me}L.prototype.isReactComponent={},L.prototype.setState=function(g,W){if(typeof g!="object"&&typeof g!="function"&&g!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,g,W,"setState")},L.prototype.forceUpdate=function(g){this.updater.enqueueForceUpdate(this,g,"forceUpdate")};function Y(){}Y.prototype=L.prototype;function E(g,W,de){this.props=g,this.context=W,this.refs=Z,this.updater=de||me}var I=E.prototype=new Y;I.constructor=E,J(I,L.prototype),I.isPureReactComponent=!0;var V=Array.isArray,U=Object.prototype.hasOwnProperty,ge={current:null},ee={key:!0,ref:!0,__self:!0,__source:!0};function xe(g,W,de){var ue,je={},Pe=null,ae=null;if(W!=null)for(ue in W.ref!==void 0&&(ae=W.ref),W.key!==void 0&&(Pe=""+W.key),W)U.call(W,ue)&&!ee.hasOwnProperty(ue)&&(je[ue]=W[ue]);var fe=arguments.length-2;if(fe===1)je.children=de;else if(1<fe){for(var He=Array(fe),De=0;De<fe;De++)He[De]=arguments[De+2];je.children=He}if(g&&g.defaultProps)for(ue in fe=g.defaultProps,fe)je[ue]===void 0&&(je[ue]=fe[ue]);return{$$typeof:e,type:g,key:Pe,ref:ae,props:je,_owner:ge.current}}function T(g,W){return{$$typeof:e,type:g.type,key:W,ref:g.ref,props:g.props,_owner:g._owner}}function We(g){return typeof g=="object"&&g!==null&&g.$$typeof===e}function we(g){var W={"=":"=0",":":"=2"};return"$"+g.replace(/[=:]/g,function(de){return W[de]})}var Oe=/\/+/g;function ie(g,W){return typeof g=="object"&&g!==null&&g.key!=null?we(""+g.key):W.toString(36)}function Fe(g,W,de,ue,je){var Pe=typeof g;(Pe==="undefined"||Pe==="boolean")&&(g=null);var ae=!1;if(g===null)ae=!0;else switch(Pe){case"string":case"number":ae=!0;break;case"object":switch(g.$$typeof){case e:case s:ae=!0}}if(ae)return ae=g,je=je(ae),g=ue===""?"."+ie(ae,0):ue,V(je)?(de="",g!=null&&(de=g.replace(Oe,"$&/")+"/"),Fe(je,W,de,"",function(De){return De})):je!=null&&(We(je)&&(je=T(je,de+(!je.key||ae&&ae.key===je.key?"":(""+je.key).replace(Oe,"$&/")+"/")+g)),W.push(je)),1;if(ae=0,ue=ue===""?".":ue+":",V(g))for(var fe=0;fe<g.length;fe++){Pe=g[fe];var He=ue+ie(Pe,fe);ae+=Fe(Pe,W,de,He,je)}else if(He=X(g),typeof He=="function")for(g=He.call(g),fe=0;!(Pe=g.next()).done;)Pe=Pe.value,He=ue+ie(Pe,fe++),ae+=Fe(Pe,W,de,He,je);else if(Pe==="object")throw W=String(g),Error("Objects are not valid as a React child (found: "+(W==="[object Object]"?"object with keys {"+Object.keys(g).join(", ")+"}":W)+"). If you meant to render a collection of children, use an array instead.");return ae}function pt(g,W,de){if(g==null)return g;var ue=[],je=0;return Fe(g,ue,"","",function(Pe){return W.call(de,Pe,je++)}),ue}function B(g){if(g._status===-1){var W=g._result;W=W(),W.then(function(de){(g._status===0||g._status===-1)&&(g._status=1,g._result=de)},function(de){(g._status===0||g._status===-1)&&(g._status=2,g._result=de)}),g._status===-1&&(g._status=0,g._result=W)}if(g._status===1)return g._result.default;throw g._result}var Me={current:null},M={transition:null},G={ReactCurrentDispatcher:Me,ReactCurrentBatchConfig:M,ReactCurrentOwner:ge};function k(){throw Error("act(...) is not supported in production builds of React.")}return et.Children={map:pt,forEach:function(g,W,de){pt(g,function(){W.apply(this,arguments)},de)},count:function(g){var W=0;return pt(g,function(){W++}),W},toArray:function(g){return pt(g,function(W){return W})||[]},only:function(g){if(!We(g))throw Error("React.Children.only expected to receive a single React element child.");return g}},et.Component=L,et.Fragment=i,et.Profiler=u,et.PureComponent=E,et.StrictMode=l,et.Suspense=w,et.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=G,et.act=k,et.cloneElement=function(g,W,de){if(g==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+g+".");var ue=J({},g.props),je=g.key,Pe=g.ref,ae=g._owner;if(W!=null){if(W.ref!==void 0&&(Pe=W.ref,ae=ge.current),W.key!==void 0&&(je=""+W.key),g.type&&g.type.defaultProps)var fe=g.type.defaultProps;for(He in W)U.call(W,He)&&!ee.hasOwnProperty(He)&&(ue[He]=W[He]===void 0&&fe!==void 0?fe[He]:W[He])}var He=arguments.length-2;if(He===1)ue.children=de;else if(1<He){fe=Array(He);for(var De=0;De<He;De++)fe[De]=arguments[De+2];ue.children=fe}return{$$typeof:e,type:g.type,key:je,ref:Pe,props:ue,_owner:ae}},et.createContext=function(g){return g={$$typeof:m,_currentValue:g,_currentValue2:g,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},g.Provider={$$typeof:f,_context:g},g.Consumer=g},et.createElement=xe,et.createFactory=function(g){var W=xe.bind(null,g);return W.type=g,W},et.createRef=function(){return{current:null}},et.forwardRef=function(g){return{$$typeof:v,render:g}},et.isValidElement=We,et.lazy=function(g){return{$$typeof:P,_payload:{_status:-1,_result:g},_init:B}},et.memo=function(g,W){return{$$typeof:q,type:g,compare:W===void 0?null:W}},et.startTransition=function(g){var W=M.transition;M.transition={};try{g()}finally{M.transition=W}},et.unstable_act=k,et.useCallback=function(g,W){return Me.current.useCallback(g,W)},et.useContext=function(g){return Me.current.useContext(g)},et.useDebugValue=function(){},et.useDeferredValue=function(g){return Me.current.useDeferredValue(g)},et.useEffect=function(g,W){return Me.current.useEffect(g,W)},et.useId=function(){return Me.current.useId()},et.useImperativeHandle=function(g,W,de){return Me.current.useImperativeHandle(g,W,de)},et.useInsertionEffect=function(g,W){return Me.current.useInsertionEffect(g,W)},et.useLayoutEffect=function(g,W){return Me.current.useLayoutEffect(g,W)},et.useMemo=function(g,W){return Me.current.useMemo(g,W)},et.useReducer=function(g,W,de){return Me.current.useReducer(g,W,de)},et.useRef=function(g){return Me.current.useRef(g)},et.useState=function(g){return Me.current.useState(g)},et.useSyncExternalStore=function(g,W,de){return Me.current.useSyncExternalStore(g,W,de)},et.useTransition=function(){return Me.current.useTransition()},et.version="18.3.1",et}var Ih;function jp(){return Ih||(Ih=1,Su.exports=Bx()),Su.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rh;function Hx(){if(Rh)return ja;Rh=1;var e=jp(),s=Symbol.for("react.element"),i=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,u=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,f={key:!0,ref:!0,__self:!0,__source:!0};function m(v,w,q){var P,O={},X=null,me=null;q!==void 0&&(X=""+q),w.key!==void 0&&(X=""+w.key),w.ref!==void 0&&(me=w.ref);for(P in w)l.call(w,P)&&!f.hasOwnProperty(P)&&(O[P]=w[P]);if(v&&v.defaultProps)for(P in w=v.defaultProps,w)O[P]===void 0&&(O[P]=w[P]);return{$$typeof:s,type:v,key:X,ref:me,props:O,_owner:u.current}}return ja.Fragment=i,ja.jsx=m,ja.jsxs=m,ja}var Ah;function Ux(){return Ah||(Ah=1,wu.exports=Hx()),wu.exports}var r=Ux(),y=jp();const ln=Dx(y);var cc={},ju={exports:{}},Gn={},Nu={exports:{}},ku={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Th;function Wx(){return Th||(Th=1,(function(e){function s(M,G){var k=M.length;M.push(G);e:for(;0<k;){var g=k-1>>>1,W=M[g];if(0<u(W,G))M[g]=G,M[k]=W,k=g;else break e}}function i(M){return M.length===0?null:M[0]}function l(M){if(M.length===0)return null;var G=M[0],k=M.pop();if(k!==G){M[0]=k;e:for(var g=0,W=M.length,de=W>>>1;g<de;){var ue=2*(g+1)-1,je=M[ue],Pe=ue+1,ae=M[Pe];if(0>u(je,k))Pe<W&&0>u(ae,je)?(M[g]=ae,M[Pe]=k,g=Pe):(M[g]=je,M[ue]=k,g=ue);else if(Pe<W&&0>u(ae,k))M[g]=ae,M[Pe]=k,g=Pe;else break e}}return G}function u(M,G){var k=M.sortIndex-G.sortIndex;return k!==0?k:M.id-G.id}if(typeof performance=="object"&&typeof performance.now=="function"){var f=performance;e.unstable_now=function(){return f.now()}}else{var m=Date,v=m.now();e.unstable_now=function(){return m.now()-v}}var w=[],q=[],P=1,O=null,X=3,me=!1,J=!1,Z=!1,L=typeof setTimeout=="function"?setTimeout:null,Y=typeof clearTimeout=="function"?clearTimeout:null,E=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function I(M){for(var G=i(q);G!==null;){if(G.callback===null)l(q);else if(G.startTime<=M)l(q),G.sortIndex=G.expirationTime,s(w,G);else break;G=i(q)}}function V(M){if(Z=!1,I(M),!J)if(i(w)!==null)J=!0,B(U);else{var G=i(q);G!==null&&Me(V,G.startTime-M)}}function U(M,G){J=!1,Z&&(Z=!1,Y(xe),xe=-1),me=!0;var k=X;try{for(I(G),O=i(w);O!==null&&(!(O.expirationTime>G)||M&&!we());){var g=O.callback;if(typeof g=="function"){O.callback=null,X=O.priorityLevel;var W=g(O.expirationTime<=G);G=e.unstable_now(),typeof W=="function"?O.callback=W:O===i(w)&&l(w),I(G)}else l(w);O=i(w)}if(O!==null)var de=!0;else{var ue=i(q);ue!==null&&Me(V,ue.startTime-G),de=!1}return de}finally{O=null,X=k,me=!1}}var ge=!1,ee=null,xe=-1,T=5,We=-1;function we(){return!(e.unstable_now()-We<T)}function Oe(){if(ee!==null){var M=e.unstable_now();We=M;var G=!0;try{G=ee(!0,M)}finally{G?ie():(ge=!1,ee=null)}}else ge=!1}var ie;if(typeof E=="function")ie=function(){E(Oe)};else if(typeof MessageChannel<"u"){var Fe=new MessageChannel,pt=Fe.port2;Fe.port1.onmessage=Oe,ie=function(){pt.postMessage(null)}}else ie=function(){L(Oe,0)};function B(M){ee=M,ge||(ge=!0,ie())}function Me(M,G){xe=L(function(){M(e.unstable_now())},G)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(M){M.callback=null},e.unstable_continueExecution=function(){J||me||(J=!0,B(U))},e.unstable_forceFrameRate=function(M){0>M||125<M?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):T=0<M?Math.floor(1e3/M):5},e.unstable_getCurrentPriorityLevel=function(){return X},e.unstable_getFirstCallbackNode=function(){return i(w)},e.unstable_next=function(M){switch(X){case 1:case 2:case 3:var G=3;break;default:G=X}var k=X;X=G;try{return M()}finally{X=k}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(M,G){switch(M){case 1:case 2:case 3:case 4:case 5:break;default:M=3}var k=X;X=M;try{return G()}finally{X=k}},e.unstable_scheduleCallback=function(M,G,k){var g=e.unstable_now();switch(typeof k=="object"&&k!==null?(k=k.delay,k=typeof k=="number"&&0<k?g+k:g):k=g,M){case 1:var W=-1;break;case 2:W=250;break;case 5:W=1073741823;break;case 4:W=1e4;break;default:W=5e3}return W=k+W,M={id:P++,callback:G,priorityLevel:M,startTime:k,expirationTime:W,sortIndex:-1},k>g?(M.sortIndex=k,s(q,M),i(w)===null&&M===i(q)&&(Z?(Y(xe),xe=-1):Z=!0,Me(V,k-g))):(M.sortIndex=W,s(w,M),J||me||(J=!0,B(U))),M},e.unstable_shouldYield=we,e.unstable_wrapCallback=function(M){var G=X;return function(){var k=X;X=G;try{return M.apply(this,arguments)}finally{X=k}}}})(ku)),ku}var Mh;function Vx(){return Mh||(Mh=1,Nu.exports=Wx()),Nu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ph;function Gx(){if(Ph)return Gn;Ph=1;var e=jp(),s=Vx();function i(t){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+t,o=1;o<arguments.length;o++)n+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var l=new Set,u={};function f(t,n){m(t,n),m(t+"Capture",n)}function m(t,n){for(u[t]=n,t=0;t<n.length;t++)l.add(n[t])}var v=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),w=Object.prototype.hasOwnProperty,q=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,P={},O={};function X(t){return w.call(O,t)?!0:w.call(P,t)?!1:q.test(t)?O[t]=!0:(P[t]=!0,!1)}function me(t,n,o,a){if(o!==null&&o.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return a?!1:o!==null?!o.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function J(t,n,o,a){if(n===null||typeof n>"u"||me(t,n,o,a))return!0;if(a)return!1;if(o!==null)switch(o.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function Z(t,n,o,a,c,d,h){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=a,this.attributeNamespace=c,this.mustUseProperty=o,this.propertyName=t,this.type=n,this.sanitizeURL=d,this.removeEmptyString=h}var L={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){L[t]=new Z(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var n=t[0];L[n]=new Z(n,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){L[t]=new Z(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){L[t]=new Z(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){L[t]=new Z(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){L[t]=new Z(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){L[t]=new Z(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){L[t]=new Z(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){L[t]=new Z(t,5,!1,t.toLowerCase(),null,!1,!1)});var Y=/[\-:]([a-z])/g;function E(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var n=t.replace(Y,E);L[n]=new Z(n,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var n=t.replace(Y,E);L[n]=new Z(n,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var n=t.replace(Y,E);L[n]=new Z(n,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){L[t]=new Z(t,1,!1,t.toLowerCase(),null,!1,!1)}),L.xlinkHref=new Z("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){L[t]=new Z(t,1,!1,t.toLowerCase(),null,!0,!0)});function I(t,n,o,a){var c=L.hasOwnProperty(n)?L[n]:null;(c!==null?c.type!==0:a||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(J(n,o,c,a)&&(o=null),a||c===null?X(n)&&(o===null?t.removeAttribute(n):t.setAttribute(n,""+o)):c.mustUseProperty?t[c.propertyName]=o===null?c.type===3?!1:"":o:(n=c.attributeName,a=c.attributeNamespace,o===null?t.removeAttribute(n):(c=c.type,o=c===3||c===4&&o===!0?"":""+o,a?t.setAttributeNS(a,n,o):t.setAttribute(n,o))))}var V=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,U=Symbol.for("react.element"),ge=Symbol.for("react.portal"),ee=Symbol.for("react.fragment"),xe=Symbol.for("react.strict_mode"),T=Symbol.for("react.profiler"),We=Symbol.for("react.provider"),we=Symbol.for("react.context"),Oe=Symbol.for("react.forward_ref"),ie=Symbol.for("react.suspense"),Fe=Symbol.for("react.suspense_list"),pt=Symbol.for("react.memo"),B=Symbol.for("react.lazy"),Me=Symbol.for("react.offscreen"),M=Symbol.iterator;function G(t){return t===null||typeof t!="object"?null:(t=M&&t[M]||t["@@iterator"],typeof t=="function"?t:null)}var k=Object.assign,g;function W(t){if(g===void 0)try{throw Error()}catch(o){var n=o.stack.trim().match(/\n( *(at )?)/);g=n&&n[1]||""}return`
`+g+t}var de=!1;function ue(t,n){if(!t||de)return"";de=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(D){var a=D}Reflect.construct(t,[],n)}else{try{n.call()}catch(D){a=D}t.call(n.prototype)}else{try{throw Error()}catch(D){a=D}t()}}catch(D){if(D&&a&&typeof D.stack=="string"){for(var c=D.stack.split(`
`),d=a.stack.split(`
`),h=c.length-1,b=d.length-1;1<=h&&0<=b&&c[h]!==d[b];)b--;for(;1<=h&&0<=b;h--,b--)if(c[h]!==d[b]){if(h!==1||b!==1)do if(h--,b--,0>b||c[h]!==d[b]){var _=`
`+c[h].replace(" at new "," at ");return t.displayName&&_.includes("<anonymous>")&&(_=_.replace("<anonymous>",t.displayName)),_}while(1<=h&&0<=b);break}}}finally{de=!1,Error.prepareStackTrace=o}return(t=t?t.displayName||t.name:"")?W(t):""}function je(t){switch(t.tag){case 5:return W(t.type);case 16:return W("Lazy");case 13:return W("Suspense");case 19:return W("SuspenseList");case 0:case 2:case 15:return t=ue(t.type,!1),t;case 11:return t=ue(t.type.render,!1),t;case 1:return t=ue(t.type,!0),t;default:return""}}function Pe(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ee:return"Fragment";case ge:return"Portal";case T:return"Profiler";case xe:return"StrictMode";case ie:return"Suspense";case Fe:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case we:return(t.displayName||"Context")+".Consumer";case We:return(t._context.displayName||"Context")+".Provider";case Oe:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case pt:return n=t.displayName||null,n!==null?n:Pe(t.type)||"Memo";case B:n=t._payload,t=t._init;try{return Pe(t(n))}catch{}}return null}function ae(t){var n=t.type;switch(t.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=n.render,t=t.displayName||t.name||"",n.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Pe(n);case 8:return n===xe?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function fe(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function He(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function De(t){var n=He(t)?"checked":"value",o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n),a=""+t[n];if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var c=o.get,d=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(h){a=""+h,d.call(this,h)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(h){a=""+h},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Ft(t){t._valueTracker||(t._valueTracker=De(t))}function bt(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var o=n.getValue(),a="";return t&&(a=He(t)?t.checked?"true":"false":t.value),t=a,t!==o?(n.setValue(t),!0):!1}function Gt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Ye(t,n){var o=n.checked;return k({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??t._wrapperState.initialChecked})}function Ke(t,n){var o=n.defaultValue==null?"":n.defaultValue,a=n.checked!=null?n.checked:n.defaultChecked;o=fe(n.value!=null?n.value:o),t._wrapperState={initialChecked:a,initialValue:o,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function Je(t,n){n=n.checked,n!=null&&I(t,"checked",n,!1)}function Ue(t,n){Je(t,n);var o=fe(n.value),a=n.type;if(o!=null)a==="number"?(o===0&&t.value===""||t.value!=o)&&(t.value=""+o):t.value!==""+o&&(t.value=""+o);else if(a==="submit"||a==="reset"){t.removeAttribute("value");return}n.hasOwnProperty("value")?wn(t,n.type,o):n.hasOwnProperty("defaultValue")&&wn(t,n.type,fe(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(t.defaultChecked=!!n.defaultChecked)}function Zt(t,n,o){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var a=n.type;if(!(a!=="submit"&&a!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+t._wrapperState.initialValue,o||n===t.value||(t.value=n),t.defaultValue=n}o=t.name,o!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,o!==""&&(t.name=o)}function wn(t,n,o){(n!=="number"||Gt(t.ownerDocument)!==t)&&(o==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+o&&(t.defaultValue=""+o))}var vt=Array.isArray;function jt(t,n,o,a){if(t=t.options,n){n={};for(var c=0;c<o.length;c++)n["$"+o[c]]=!0;for(o=0;o<t.length;o++)c=n.hasOwnProperty("$"+t[o].value),t[o].selected!==c&&(t[o].selected=c),c&&a&&(t[o].defaultSelected=!0)}else{for(o=""+fe(o),n=null,c=0;c<t.length;c++){if(t[c].value===o){t[c].selected=!0,a&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function mn(t,n){if(n.dangerouslySetInnerHTML!=null)throw Error(i(91));return k({},n,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function rt(t,n){var o=n.value;if(o==null){if(o=n.children,n=n.defaultValue,o!=null){if(n!=null)throw Error(i(92));if(vt(o)){if(1<o.length)throw Error(i(93));o=o[0]}n=o}n==null&&(n=""),o=n}t._wrapperState={initialValue:fe(o)}}function A(t,n){var o=fe(n.value),a=fe(n.defaultValue);o!=null&&(o=""+o,o!==t.value&&(t.value=o),n.defaultValue==null&&t.defaultValue!==o&&(t.defaultValue=o)),a!=null&&(t.defaultValue=""+a)}function _e(t){var n=t.textContent;n===t._wrapperState.initialValue&&n!==""&&n!==null&&(t.value=n)}function Ve(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function tt(t,n){return t==null||t==="http://www.w3.org/1999/xhtml"?Ve(n):t==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Ht,Ct=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,o,a,c){MSApp.execUnsafeLocalFunction(function(){return t(n,o,a,c)})}:t})(function(t,n){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=n;else{for(Ht=Ht||document.createElement("div"),Ht.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=Ht.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;n.firstChild;)t.appendChild(n.firstChild)}});function ht(t,n){if(n){var o=t.firstChild;if(o&&o===t.lastChild&&o.nodeType===3){o.nodeValue=n;return}}t.textContent=n}var lt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},qt=["Webkit","ms","Moz","O"];Object.keys(lt).forEach(function(t){qt.forEach(function(n){n=n+t.charAt(0).toUpperCase()+t.substring(1),lt[n]=lt[t]})});function Ut(t,n,o){return n==null||typeof n=="boolean"||n===""?"":o||typeof n!="number"||n===0||lt.hasOwnProperty(t)&&lt[t]?(""+n).trim():n+"px"}function en(t,n){t=t.style;for(var o in n)if(n.hasOwnProperty(o)){var a=o.indexOf("--")===0,c=Ut(o,n[o],a);o==="float"&&(o="cssFloat"),a?t.setProperty(o,c):t[o]=c}}var ot=k({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Dt(t,n){if(n){if(ot[t]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(i(137,t));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(i(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(i(61))}if(n.style!=null&&typeof n.style!="object")throw Error(i(62))}}function Kn(t,n){if(t.indexOf("-")===-1)return typeof n.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Mr=null;function nt(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Q=null,qe=null,wt=null;function Ko(t){if(t=la(t)){if(typeof Q!="function")throw Error(i(280));var n=t.stateNode;n&&(n=Nl(n),Q(t.stateNode,t.type,n))}}function nr(t){qe?wt?wt.push(t):wt=[t]:qe=t}function rs(){if(qe){var t=qe,n=wt;if(wt=qe=null,Ko(t),n)for(t=0;t<n.length;t++)Ko(n[t])}}function yr(t,n){return t(n)}function ss(){}var Pr=!1;function br(t,n,o){if(Pr)return t(n,o);Pr=!0;try{return yr(t,n,o)}finally{Pr=!1,(qe!==null||wt!==null)&&(ss(),rs())}}function Lr(t,n){var o=t.stateNode;if(o===null)return null;var a=Nl(o);if(a===null)return null;o=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break e;default:t=!1}if(t)return null;if(o&&typeof o!="function")throw Error(i(231,n,typeof o));return o}var os=!1;if(v)try{var rr={};Object.defineProperty(rr,"passive",{get:function(){os=!0}}),window.addEventListener("test",rr,rr),window.removeEventListener("test",rr,rr)}catch{os=!1}function $t(t,n,o,a,c,d,h,b,_){var D=Array.prototype.slice.call(arguments,3);try{n.apply(o,D)}catch(ne){this.onError(ne)}}var It=!1,Yn=null,zr=!1,Qn=null,En={onError:function(t){It=!0,Yn=t}};function Xn(t,n,o,a,c,d,h,b,_){It=!1,Yn=null,$t.apply(En,arguments)}function Or(t,n,o,a,c,d,h,b,_){if(Xn.apply(this,arguments),It){if(It){var D=Yn;It=!1,Yn=null}else throw Error(i(198));zr||(zr=!0,Qn=D)}}function it(t){var n=t,o=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(o=n.return),t=n.return;while(t)}return n.tag===3?o:null}function vr(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function K(t){if(it(t)!==t)throw Error(i(188))}function Yo(t){var n=t.alternate;if(!n){if(n=it(t),n===null)throw Error(i(188));return n!==t?null:t}for(var o=t,a=n;;){var c=o.return;if(c===null)break;var d=c.alternate;if(d===null){if(a=c.return,a!==null){o=a;continue}break}if(c.child===d.child){for(d=c.child;d;){if(d===o)return K(c),t;if(d===a)return K(c),n;d=d.sibling}throw Error(i(188))}if(o.return!==a.return)o=c,a=d;else{for(var h=!1,b=c.child;b;){if(b===o){h=!0,o=c,a=d;break}if(b===a){h=!0,a=c,o=d;break}b=b.sibling}if(!h){for(b=d.child;b;){if(b===o){h=!0,o=d,a=c;break}if(b===a){h=!0,a=d,o=c;break}b=b.sibling}if(!h)throw Error(i(189))}}if(o.alternate!==a)throw Error(i(190))}if(o.tag!==3)throw Error(i(188));return o.stateNode.current===o?t:n}function is(t){return t=Yo(t),t!==null?Ms(t):null}function Ms(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var n=Ms(t);if(n!==null)return n;t=t.sibling}return null}var go=s.unstable_scheduleCallback,cn=s.unstable_cancelCallback,as=s.unstable_shouldYield,Fr=s.unstable_requestPaint,mt=s.unstable_now,Jn=s.unstable_getCurrentPriorityLevel,ls=s.unstable_ImmediatePriority,wr=s.unstable_UserBlockingPriority,Dr=s.unstable_NormalPriority,Cn=s.unstable_LowPriority,Ps=s.unstable_IdlePriority,Br=null,gn=null;function xo(t){if(gn&&typeof gn.onCommitFiberRoot=="function")try{gn.onCommitFiberRoot(Br,t,void 0,(t.current.flags&128)===128)}catch{}}var Kt=Math.clz32?Math.clz32:zs,gt=Math.log,Ls=Math.LN2;function zs(t){return t>>>=0,t===0?32:31-(gt(t)/Ls|0)|0}var Sr=64,cs=4194304;function $n(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Os(t,n){var o=t.pendingLanes;if(o===0)return 0;var a=0,c=t.suspendedLanes,d=t.pingedLanes,h=o&268435455;if(h!==0){var b=h&~c;b!==0?a=$n(b):(d&=h,d!==0&&(a=$n(d)))}else h=o&~c,h!==0?a=$n(h):d!==0&&(a=$n(d));if(a===0)return 0;if(n!==0&&n!==a&&(n&c)===0&&(c=a&-a,d=n&-n,c>=d||c===16&&(d&4194240)!==0))return n;if((a&4)!==0&&(a|=o&16),n=t.entangledLanes,n!==0)for(t=t.entanglements,n&=a;0<n;)o=31-Kt(n),c=1<<o,a|=t[o],n&=~c;return a}function sr(t,n){switch(t){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function zi(t,n){for(var o=t.suspendedLanes,a=t.pingedLanes,c=t.expirationTimes,d=t.pendingLanes;0<d;){var h=31-Kt(d),b=1<<h,_=c[h];_===-1?((b&o)===0||(b&a)!==0)&&(c[h]=sr(b,n)):_<=n&&(t.expiredLanes|=b),d&=~b}}function Hr(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function jr(){var t=Sr;return Sr<<=1,(Sr&4194240)===0&&(Sr=64),t}function Ur(t){for(var n=[],o=0;31>o;o++)n.push(t);return n}function tn(t,n,o){t.pendingLanes|=n,n!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,n=31-Kt(n),t[n]=o}function yo(t,n){var o=t.pendingLanes&~n;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=n,t.mutableReadLanes&=n,t.entangledLanes&=n,n=t.entanglements;var a=t.eventTimes;for(t=t.expirationTimes;0<o;){var c=31-Kt(o),d=1<<c;n[c]=0,a[c]=-1,t[c]=-1,o&=~d}}function Wr(t,n){var o=t.entangledLanes|=n;for(t=t.entanglements;o;){var a=31-Kt(o),c=1<<a;c&n|t[a]&n&&(t[a]|=n),o&=~c}}var Ze=0;function Vr(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var Pn,Fs,bo,vo,ds,Ds=!1,nn=[],Ln=null,dn=null,Sn=null,j=new Map,H=new Map,re=[],Ae="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ge(t,n){switch(t){case"focusin":case"focusout":Ln=null;break;case"dragenter":case"dragleave":dn=null;break;case"mouseover":case"mouseout":Sn=null;break;case"pointerover":case"pointerout":j.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":H.delete(n.pointerId)}}function Ie(t,n,o,a,c,d){return t===null||t.nativeEvent!==d?(t={blockedOn:n,domEventName:o,eventSystemFlags:a,nativeEvent:d,targetContainers:[c]},n!==null&&(n=la(n),n!==null&&Fs(n)),t):(t.eventSystemFlags|=a,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function he(t,n,o,a,c){switch(n){case"focusin":return Ln=Ie(Ln,t,n,o,a,c),!0;case"dragenter":return dn=Ie(dn,t,n,o,a,c),!0;case"mouseover":return Sn=Ie(Sn,t,n,o,a,c),!0;case"pointerover":var d=c.pointerId;return j.set(d,Ie(j.get(d)||null,t,n,o,a,c)),!0;case"gotpointercapture":return d=c.pointerId,H.set(d,Ie(H.get(d)||null,t,n,o,a,c)),!0}return!1}function Qe(t){var n=Co(t.target);if(n!==null){var o=it(n);if(o!==null){if(n=o.tag,n===13){if(n=vr(o),n!==null){t.blockedOn=n,ds(t.priority,function(){bo(o)});return}}else if(n===3&&o.stateNode.current.memoizedState.isDehydrated){t.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Rt(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var o=xt(t.domEventName,t.eventSystemFlags,n[0],t.nativeEvent);if(o===null){o=t.nativeEvent;var a=new o.constructor(o.type,o);Mr=a,o.target.dispatchEvent(a),Mr=null}else return n=la(o),n!==null&&Fs(n),t.blockedOn=o,!1;n.shift()}return!0}function Ne(t,n,o){Rt(t)&&o.delete(n)}function Mt(){Ds=!1,Ln!==null&&Rt(Ln)&&(Ln=null),dn!==null&&Rt(dn)&&(dn=null),Sn!==null&&Rt(Sn)&&(Sn=null),j.forEach(Ne),H.forEach(Ne)}function ct(t,n){t.blockedOn===n&&(t.blockedOn=null,Ds||(Ds=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,Mt)))}function Nt(t){function n(c){return ct(c,t)}if(0<nn.length){ct(nn[0],t);for(var o=1;o<nn.length;o++){var a=nn[o];a.blockedOn===t&&(a.blockedOn=null)}}for(Ln!==null&&ct(Ln,t),dn!==null&&ct(dn,t),Sn!==null&&ct(Sn,t),j.forEach(n),H.forEach(n),o=0;o<re.length;o++)a=re[o],a.blockedOn===t&&(a.blockedOn=null);for(;0<re.length&&(o=re[0],o.blockedOn===null);)Qe(o),o.blockedOn===null&&re.shift()}var be=V.ReactCurrentBatchConfig,In=!0;function Bs(t,n,o,a){var c=Ze,d=be.transition;be.transition=null;try{Ze=1,or(t,n,o,a)}finally{Ze=c,be.transition=d}}function us(t,n,o,a){var c=Ze,d=be.transition;be.transition=null;try{Ze=4,or(t,n,o,a)}finally{Ze=c,be.transition=d}}function or(t,n,o,a){if(In){var c=xt(t,n,o,a);if(c===null)ud(t,n,a,at,o),Ge(t,a);else if(he(c,t,n,o,a))a.stopPropagation();else if(Ge(t,a),n&4&&-1<Ae.indexOf(t)){for(;c!==null;){var d=la(c);if(d!==null&&Pn(d),d=xt(t,n,o,a),d===null&&ud(t,n,a,at,o),d===c)break;c=d}c!==null&&a.stopPropagation()}else ud(t,n,a,null,o)}}var at=null;function xt(t,n,o,a){if(at=null,t=nt(a),t=Co(t),t!==null)if(n=it(t),n===null)t=null;else if(o=n.tag,o===13){if(t=vr(n),t!==null)return t;t=null}else if(o===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null);return at=t,null}function Wt(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Jn()){case ls:return 1;case wr:return 4;case Dr:case Cn:return 16;case Ps:return 536870912;default:return 16}default:return 16}}var zn=null,Gr=null,On=null;function wo(){if(On)return On;var t,n=Gr,o=n.length,a,c="value"in zn?zn.value:zn.textContent,d=c.length;for(t=0;t<o&&n[t]===c[t];t++);var h=o-t;for(a=1;a<=h&&n[o-a]===c[d-a];a++);return On=c.slice(t,1<a?1-a:void 0)}function xn(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Qo(){return!0}function Fn(){return!1}function Yt(t){function n(o,a,c,d,h){this._reactName=o,this._targetInst=c,this.type=a,this.nativeEvent=d,this.target=h,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(o=t[b],this[b]=o?o(d):d[b]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?Qo:Fn,this.isPropagationStopped=Fn,this}return k(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=Qo)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=Qo)},persist:function(){},isPersistent:Qo}),n}var yn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ps=Yt(yn),fs=k({},yn,{view:0,detail:0}),td=Yt(fs),hs,yt,ms,Xo=k({},fs,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Hi,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ms&&(ms&&t.type==="mousemove"?(hs=t.screenX-ms.screenX,yt=t.screenY-ms.screenY):yt=hs=0,ms=t),hs)},movementY:function(t){return"movementY"in t?t.movementY:yt}}),Oi=Yt(Xo),Ja=k({},Xo,{dataTransfer:0}),Za=Yt(Ja),el=k({},fs,{relatedTarget:0}),Fi=Yt(el),tl=k({},yn,{animationName:0,elapsedTime:0,pseudoElement:0}),nl=Yt(tl),Di=k({},yn,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),rl=Yt(Di),qr=k({},yn,{data:0}),Kr=Yt(qr),Bi={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},sl={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},nd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function rd(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=nd[t])?!!n[t]:!1}function Hi(){return rd}var sd=k({},fs,{key:function(t){if(t.key){var n=Bi[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=xn(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?sl[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Hi,charCode:function(t){return t.type==="keypress"?xn(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?xn(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Jo=Yt(sd),So=k({},Xo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gs=Yt(So),Hs=k({},fs,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Hi}),jo=Yt(Hs),No=k({},yn,{propertyName:0,elapsedTime:0,pseudoElement:0}),od=Yt(No),ir=k({},Xo,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),ol=Yt(ir),Ui=[9,13,27,32],Wi=v&&"CompositionEvent"in window,ko=null;v&&"documentMode"in document&&(ko=document.documentMode);var il=v&&"TextEvent"in window&&!ko,Vi=v&&(!Wi||ko&&8<ko&&11>=ko),Gi=" ",al=!1;function qi(t,n){switch(t){case"keyup":return Ui.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ll(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Us=!1;function id(t,n){switch(t){case"compositionend":return ll(n);case"keypress":return n.which!==32?null:(al=!0,Gi);case"textInput":return t=n.data,t===Gi&&al?null:t;default:return null}}function ad(t,n){if(Us)return t==="compositionend"||!Wi&&qi(t,n)?(t=wo(),On=Gr=zn=null,Us=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Vi&&n.locale!=="ko"?null:n.data;default:return null}}var cl={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ki(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!cl[t.type]:n==="textarea"}function Yi(t,n,o,a){nr(a),n=wl(n,"onChange"),0<n.length&&(o=new ps("onChange","change",null,o,a),t.push({event:o,listeners:n}))}var Ws=null,Vs=null;function dl(t){Up(t,0)}function _o(t){var n=si(t);if(bt(n))return t}function ul(t,n){if(t==="change")return n}var Qi=!1;if(v){var Zo;if(v){var ei="oninput"in document;if(!ei){var Xi=document.createElement("div");Xi.setAttribute("oninput","return;"),ei=typeof Xi.oninput=="function"}Zo=ei}else Zo=!1;Qi=Zo&&(!document.documentMode||9<document.documentMode)}function Ji(){Ws&&(Ws.detachEvent("onpropertychange",Zi),Vs=Ws=null)}function Zi(t){if(t.propertyName==="value"&&_o(Vs)){var n=[];Yi(n,Vs,t,nt(t)),br(dl,n)}}function pl(t,n,o){t==="focusin"?(Ji(),Ws=n,Vs=o,Ws.attachEvent("onpropertychange",Zi)):t==="focusout"&&Ji()}function fl(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return _o(Vs)}function hl(t,n){if(t==="click")return _o(n)}function ml(t,n){if(t==="input"||t==="change")return _o(n)}function gl(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Dn=typeof Object.is=="function"?Object.is:gl;function Gs(t,n){if(Dn(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var o=Object.keys(t),a=Object.keys(n);if(o.length!==a.length)return!1;for(a=0;a<o.length;a++){var c=o[a];if(!w.call(n,c)||!Dn(t[c],n[c]))return!1}return!0}function ea(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function ta(t,n){var o=ea(t);t=0;for(var a;o;){if(o.nodeType===3){if(a=t+o.textContent.length,t<=n&&a>=n)return{node:o,offset:n-t};t=a}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=ea(o)}}function na(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?na(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function ra(){for(var t=window,n=Gt();n instanceof t.HTMLIFrameElement;){try{var o=typeof n.contentWindow.location.href=="string"}catch{o=!1}if(o)t=n.contentWindow;else break;n=Gt(t.document)}return n}function ti(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}function xl(t){var n=ra(),o=t.focusedElem,a=t.selectionRange;if(n!==o&&o&&o.ownerDocument&&na(o.ownerDocument.documentElement,o)){if(a!==null&&ti(o)){if(n=a.start,t=a.end,t===void 0&&(t=n),"selectionStart"in o)o.selectionStart=n,o.selectionEnd=Math.min(t,o.value.length);else if(t=(n=o.ownerDocument||document)&&n.defaultView||window,t.getSelection){t=t.getSelection();var c=o.textContent.length,d=Math.min(a.start,c);a=a.end===void 0?d:Math.min(a.end,c),!t.extend&&d>a&&(c=a,a=d,d=c),c=ta(o,d);var h=ta(o,a);c&&h&&(t.rangeCount!==1||t.anchorNode!==c.node||t.anchorOffset!==c.offset||t.focusNode!==h.node||t.focusOffset!==h.offset)&&(n=n.createRange(),n.setStart(c.node,c.offset),t.removeAllRanges(),d>a?(t.addRange(n),t.extend(h.node,h.offset)):(n.setEnd(h.node,h.offset),t.addRange(n)))}}for(n=[],t=o;t=t.parentNode;)t.nodeType===1&&n.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<n.length;o++)t=n[o],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var yl=v&&"documentMode"in document&&11>=document.documentMode,p=null,S=null,x=null,C=!1;function F(t,n,o){var a=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;C||p==null||p!==Gt(a)||(a=p,"selectionStart"in a&&ti(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),x&&Gs(x,a)||(x=a,a=wl(S,"onSelect"),0<a.length&&(n=new ps("onSelect","select",null,n,o),t.push({event:n,listeners:a}),n.target=p)))}function ye(t,n){var o={};return o[t.toLowerCase()]=n.toLowerCase(),o["Webkit"+t]="webkit"+n,o["Moz"+t]="moz"+n,o}var ve={animationend:ye("Animation","AnimationEnd"),animationiteration:ye("Animation","AnimationIteration"),animationstart:ye("Animation","AnimationStart"),transitionend:ye("Transition","TransitionEnd")},rn={},Pt={};v&&(Pt=document.createElement("div").style,"AnimationEvent"in window||(delete ve.animationend.animation,delete ve.animationiteration.animation,delete ve.animationstart.animation),"TransitionEvent"in window||delete ve.transitionend.transition);function At(t){if(rn[t])return rn[t];if(!ve[t])return t;var n=ve[t],o;for(o in n)if(n.hasOwnProperty(o)&&o in Pt)return rn[t]=n[o];return t}var xs=At("animationend"),ys=At("animationiteration"),qs=At("animationstart"),bl=At("transitionend"),bs=new Map,Eo="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ar(t,n){bs.set(t,n),f(n,[t])}for(var ld=0;ld<Eo.length;ld++){var cd=Eo[ld],qg=cd.toLowerCase(),Kg=cd[0].toUpperCase()+cd.slice(1);ar(qg,"on"+Kg)}ar(xs,"onAnimationEnd"),ar(ys,"onAnimationIteration"),ar(qs,"onAnimationStart"),ar("dblclick","onDoubleClick"),ar("focusin","onFocus"),ar("focusout","onBlur"),ar(bl,"onTransitionEnd"),m("onMouseEnter",["mouseout","mouseover"]),m("onMouseLeave",["mouseout","mouseover"]),m("onPointerEnter",["pointerout","pointerover"]),m("onPointerLeave",["pointerout","pointerover"]),f("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),f("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),f("onBeforeInput",["compositionend","keypress","textInput","paste"]),f("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var sa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Yg=new Set("cancel close invalid load scroll toggle".split(" ").concat(sa));function Hp(t,n,o){var a=t.type||"unknown-event";t.currentTarget=o,Or(a,n,void 0,t),t.currentTarget=null}function Up(t,n){n=(n&4)!==0;for(var o=0;o<t.length;o++){var a=t[o],c=a.event;a=a.listeners;e:{var d=void 0;if(n)for(var h=a.length-1;0<=h;h--){var b=a[h],_=b.instance,D=b.currentTarget;if(b=b.listener,_!==d&&c.isPropagationStopped())break e;Hp(c,b,D),d=_}else for(h=0;h<a.length;h++){if(b=a[h],_=b.instance,D=b.currentTarget,b=b.listener,_!==d&&c.isPropagationStopped())break e;Hp(c,b,D),d=_}}}if(zr)throw t=Qn,zr=!1,Qn=null,t}function kt(t,n){var o=n[xd];o===void 0&&(o=n[xd]=new Set);var a=t+"__bubble";o.has(a)||(Wp(n,t,2,!1),o.add(a))}function dd(t,n,o){var a=0;n&&(a|=4),Wp(o,t,a,n)}var vl="_reactListening"+Math.random().toString(36).slice(2);function oa(t){if(!t[vl]){t[vl]=!0,l.forEach(function(o){o!=="selectionchange"&&(Yg.has(o)||dd(o,!1,t),dd(o,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[vl]||(n[vl]=!0,dd("selectionchange",!1,n))}}function Wp(t,n,o,a){switch(Wt(n)){case 1:var c=Bs;break;case 4:c=us;break;default:c=or}o=c.bind(null,n,o,t),c=void 0,!os||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),a?c!==void 0?t.addEventListener(n,o,{capture:!0,passive:c}):t.addEventListener(n,o,!0):c!==void 0?t.addEventListener(n,o,{passive:c}):t.addEventListener(n,o,!1)}function ud(t,n,o,a,c){var d=a;if((n&1)===0&&(n&2)===0&&a!==null)e:for(;;){if(a===null)return;var h=a.tag;if(h===3||h===4){var b=a.stateNode.containerInfo;if(b===c||b.nodeType===8&&b.parentNode===c)break;if(h===4)for(h=a.return;h!==null;){var _=h.tag;if((_===3||_===4)&&(_=h.stateNode.containerInfo,_===c||_.nodeType===8&&_.parentNode===c))return;h=h.return}for(;b!==null;){if(h=Co(b),h===null)return;if(_=h.tag,_===5||_===6){a=d=h;continue e}b=b.parentNode}}a=a.return}br(function(){var D=d,ne=nt(o),se=[];e:{var te=bs.get(t);if(te!==void 0){var Se=ps,Ce=t;switch(t){case"keypress":if(xn(o)===0)break e;case"keydown":case"keyup":Se=Jo;break;case"focusin":Ce="focus",Se=Fi;break;case"focusout":Ce="blur",Se=Fi;break;case"beforeblur":case"afterblur":Se=Fi;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Se=Oi;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Se=Za;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Se=jo;break;case xs:case ys:case qs:Se=nl;break;case bl:Se=od;break;case"scroll":Se=td;break;case"wheel":Se=ol;break;case"copy":case"cut":case"paste":Se=rl;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Se=gs}var $e=(n&4)!==0,Vt=!$e&&t==="scroll",R=$e?te!==null?te+"Capture":null:te;$e=[];for(var $=D,z;$!==null;){z=$;var pe=z.stateNode;if(z.tag===5&&pe!==null&&(z=pe,R!==null&&(pe=Lr($,R),pe!=null&&$e.push(ia($,pe,z)))),Vt)break;$=$.return}0<$e.length&&(te=new Se(te,Ce,null,o,ne),se.push({event:te,listeners:$e}))}}if((n&7)===0){e:{if(te=t==="mouseover"||t==="pointerover",Se=t==="mouseout"||t==="pointerout",te&&o!==Mr&&(Ce=o.relatedTarget||o.fromElement)&&(Co(Ce)||Ce[vs]))break e;if((Se||te)&&(te=ne.window===ne?ne:(te=ne.ownerDocument)?te.defaultView||te.parentWindow:window,Se?(Ce=o.relatedTarget||o.toElement,Se=D,Ce=Ce?Co(Ce):null,Ce!==null&&(Vt=it(Ce),Ce!==Vt||Ce.tag!==5&&Ce.tag!==6)&&(Ce=null)):(Se=null,Ce=D),Se!==Ce)){if($e=Oi,pe="onMouseLeave",R="onMouseEnter",$="mouse",(t==="pointerout"||t==="pointerover")&&($e=gs,pe="onPointerLeave",R="onPointerEnter",$="pointer"),Vt=Se==null?te:si(Se),z=Ce==null?te:si(Ce),te=new $e(pe,$+"leave",Se,o,ne),te.target=Vt,te.relatedTarget=z,pe=null,Co(ne)===D&&($e=new $e(R,$+"enter",Ce,o,ne),$e.target=z,$e.relatedTarget=Vt,pe=$e),Vt=pe,Se&&Ce)t:{for($e=Se,R=Ce,$=0,z=$e;z;z=ni(z))$++;for(z=0,pe=R;pe;pe=ni(pe))z++;for(;0<$-z;)$e=ni($e),$--;for(;0<z-$;)R=ni(R),z--;for(;$--;){if($e===R||R!==null&&$e===R.alternate)break t;$e=ni($e),R=ni(R)}$e=null}else $e=null;Se!==null&&Vp(se,te,Se,$e,!1),Ce!==null&&Vt!==null&&Vp(se,Vt,Ce,$e,!0)}}e:{if(te=D?si(D):window,Se=te.nodeName&&te.nodeName.toLowerCase(),Se==="select"||Se==="input"&&te.type==="file")var Re=ul;else if(Ki(te))if(Qi)Re=ml;else{Re=fl;var Le=pl}else(Se=te.nodeName)&&Se.toLowerCase()==="input"&&(te.type==="checkbox"||te.type==="radio")&&(Re=hl);if(Re&&(Re=Re(t,D))){Yi(se,Re,o,ne);break e}Le&&Le(t,te,D),t==="focusout"&&(Le=te._wrapperState)&&Le.controlled&&te.type==="number"&&wn(te,"number",te.value)}switch(Le=D?si(D):window,t){case"focusin":(Ki(Le)||Le.contentEditable==="true")&&(p=Le,S=D,x=null);break;case"focusout":x=S=p=null;break;case"mousedown":C=!0;break;case"contextmenu":case"mouseup":case"dragend":C=!1,F(se,o,ne);break;case"selectionchange":if(yl)break;case"keydown":case"keyup":F(se,o,ne)}var ze;if(Wi)e:{switch(t){case"compositionstart":var Be="onCompositionStart";break e;case"compositionend":Be="onCompositionEnd";break e;case"compositionupdate":Be="onCompositionUpdate";break e}Be=void 0}else Us?qi(t,o)&&(Be="onCompositionEnd"):t==="keydown"&&o.keyCode===229&&(Be="onCompositionStart");Be&&(Vi&&o.locale!=="ko"&&(Us||Be!=="onCompositionStart"?Be==="onCompositionEnd"&&Us&&(ze=wo()):(zn=ne,Gr="value"in zn?zn.value:zn.textContent,Us=!0)),Le=wl(D,Be),0<Le.length&&(Be=new Kr(Be,t,null,o,ne),se.push({event:Be,listeners:Le}),ze?Be.data=ze:(ze=ll(o),ze!==null&&(Be.data=ze)))),(ze=il?id(t,o):ad(t,o))&&(D=wl(D,"onBeforeInput"),0<D.length&&(ne=new Kr("onBeforeInput","beforeinput",null,o,ne),se.push({event:ne,listeners:D}),ne.data=ze))}Up(se,n)})}function ia(t,n,o){return{instance:t,listener:n,currentTarget:o}}function wl(t,n){for(var o=n+"Capture",a=[];t!==null;){var c=t,d=c.stateNode;c.tag===5&&d!==null&&(c=d,d=Lr(t,o),d!=null&&a.unshift(ia(t,d,c)),d=Lr(t,n),d!=null&&a.push(ia(t,d,c))),t=t.return}return a}function ni(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Vp(t,n,o,a,c){for(var d=n._reactName,h=[];o!==null&&o!==a;){var b=o,_=b.alternate,D=b.stateNode;if(_!==null&&_===a)break;b.tag===5&&D!==null&&(b=D,c?(_=Lr(o,d),_!=null&&h.unshift(ia(o,_,b))):c||(_=Lr(o,d),_!=null&&h.push(ia(o,_,b)))),o=o.return}h.length!==0&&t.push({event:n,listeners:h})}var Qg=/\r\n?/g,Xg=/\u0000|\uFFFD/g;function Gp(t){return(typeof t=="string"?t:""+t).replace(Qg,`
`).replace(Xg,"")}function Sl(t,n,o){if(n=Gp(n),Gp(t)!==n&&o)throw Error(i(425))}function jl(){}var pd=null,fd=null;function hd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var md=typeof setTimeout=="function"?setTimeout:void 0,Jg=typeof clearTimeout=="function"?clearTimeout:void 0,qp=typeof Promise=="function"?Promise:void 0,Zg=typeof queueMicrotask=="function"?queueMicrotask:typeof qp<"u"?function(t){return qp.resolve(null).then(t).catch(ex)}:md;function ex(t){setTimeout(function(){throw t})}function gd(t,n){var o=n,a=0;do{var c=o.nextSibling;if(t.removeChild(o),c&&c.nodeType===8)if(o=c.data,o==="/$"){if(a===0){t.removeChild(c),Nt(n);return}a--}else o!=="$"&&o!=="$?"&&o!=="$!"||a++;o=c}while(o);Nt(n)}function Ks(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return t}function Kp(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var o=t.data;if(o==="$"||o==="$!"||o==="$?"){if(n===0)return t;n--}else o==="/$"&&n++}t=t.previousSibling}return null}var ri=Math.random().toString(36).slice(2),Yr="__reactFiber$"+ri,aa="__reactProps$"+ri,vs="__reactContainer$"+ri,xd="__reactEvents$"+ri,tx="__reactListeners$"+ri,nx="__reactHandles$"+ri;function Co(t){var n=t[Yr];if(n)return n;for(var o=t.parentNode;o;){if(n=o[vs]||o[Yr]){if(o=n.alternate,n.child!==null||o!==null&&o.child!==null)for(t=Kp(t);t!==null;){if(o=t[Yr])return o;t=Kp(t)}return n}t=o,o=t.parentNode}return null}function la(t){return t=t[Yr]||t[vs],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function si(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(i(33))}function Nl(t){return t[aa]||null}var yd=[],oi=-1;function Ys(t){return{current:t}}function _t(t){0>oi||(t.current=yd[oi],yd[oi]=null,oi--)}function St(t,n){oi++,yd[oi]=t.current,t.current=n}var Qs={},jn=Ys(Qs),Bn=Ys(!1),$o=Qs;function ii(t,n){var o=t.type.contextTypes;if(!o)return Qs;var a=t.stateNode;if(a&&a.__reactInternalMemoizedUnmaskedChildContext===n)return a.__reactInternalMemoizedMaskedChildContext;var c={},d;for(d in o)c[d]=n[d];return a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=n,t.__reactInternalMemoizedMaskedChildContext=c),c}function Hn(t){return t=t.childContextTypes,t!=null}function kl(){_t(Bn),_t(jn)}function Yp(t,n,o){if(jn.current!==Qs)throw Error(i(168));St(jn,n),St(Bn,o)}function Qp(t,n,o){var a=t.stateNode;if(n=n.childContextTypes,typeof a.getChildContext!="function")return o;a=a.getChildContext();for(var c in a)if(!(c in n))throw Error(i(108,ae(t)||"Unknown",c));return k({},o,a)}function _l(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Qs,$o=jn.current,St(jn,t),St(Bn,Bn.current),!0}function Xp(t,n,o){var a=t.stateNode;if(!a)throw Error(i(169));o?(t=Qp(t,n,$o),a.__reactInternalMemoizedMergedChildContext=t,_t(Bn),_t(jn),St(jn,t)):_t(Bn),St(Bn,o)}var ws=null,El=!1,bd=!1;function Jp(t){ws===null?ws=[t]:ws.push(t)}function rx(t){El=!0,Jp(t)}function Xs(){if(!bd&&ws!==null){bd=!0;var t=0,n=Ze;try{var o=ws;for(Ze=1;t<o.length;t++){var a=o[t];do a=a(!0);while(a!==null)}ws=null,El=!1}catch(c){throw ws!==null&&(ws=ws.slice(t+1)),go(ls,Xs),c}finally{Ze=n,bd=!1}}return null}var ai=[],li=0,Cl=null,$l=0,lr=[],cr=0,Io=null,Ss=1,js="";function Ro(t,n){ai[li++]=$l,ai[li++]=Cl,Cl=t,$l=n}function Zp(t,n,o){lr[cr++]=Ss,lr[cr++]=js,lr[cr++]=Io,Io=t;var a=Ss;t=js;var c=32-Kt(a)-1;a&=~(1<<c),o+=1;var d=32-Kt(n)+c;if(30<d){var h=c-c%5;d=(a&(1<<h)-1).toString(32),a>>=h,c-=h,Ss=1<<32-Kt(n)+c|o<<c|a,js=d+t}else Ss=1<<d|o<<c|a,js=t}function vd(t){t.return!==null&&(Ro(t,1),Zp(t,1,0))}function wd(t){for(;t===Cl;)Cl=ai[--li],ai[li]=null,$l=ai[--li],ai[li]=null;for(;t===Io;)Io=lr[--cr],lr[cr]=null,js=lr[--cr],lr[cr]=null,Ss=lr[--cr],lr[cr]=null}var Zn=null,er=null,Tt=!1,Nr=null;function ef(t,n){var o=fr(5,null,null,0);o.elementType="DELETED",o.stateNode=n,o.return=t,n=t.deletions,n===null?(t.deletions=[o],t.flags|=16):n.push(o)}function tf(t,n){switch(t.tag){case 5:var o=t.type;return n=n.nodeType!==1||o.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(t.stateNode=n,Zn=t,er=Ks(n.firstChild),!0):!1;case 6:return n=t.pendingProps===""||n.nodeType!==3?null:n,n!==null?(t.stateNode=n,Zn=t,er=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(o=Io!==null?{id:Ss,overflow:js}:null,t.memoizedState={dehydrated:n,treeContext:o,retryLane:1073741824},o=fr(18,null,null,0),o.stateNode=n,o.return=t,t.child=o,Zn=t,er=null,!0):!1;default:return!1}}function Sd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function jd(t){if(Tt){var n=er;if(n){var o=n;if(!tf(t,n)){if(Sd(t))throw Error(i(418));n=Ks(o.nextSibling);var a=Zn;n&&tf(t,n)?ef(a,o):(t.flags=t.flags&-4097|2,Tt=!1,Zn=t)}}else{if(Sd(t))throw Error(i(418));t.flags=t.flags&-4097|2,Tt=!1,Zn=t}}}function nf(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Zn=t}function Il(t){if(t!==Zn)return!1;if(!Tt)return nf(t),Tt=!0,!1;var n;if((n=t.tag!==3)&&!(n=t.tag!==5)&&(n=t.type,n=n!=="head"&&n!=="body"&&!hd(t.type,t.memoizedProps)),n&&(n=er)){if(Sd(t))throw rf(),Error(i(418));for(;n;)ef(t,n),n=Ks(n.nextSibling)}if(nf(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(i(317));e:{for(t=t.nextSibling,n=0;t;){if(t.nodeType===8){var o=t.data;if(o==="/$"){if(n===0){er=Ks(t.nextSibling);break e}n--}else o!=="$"&&o!=="$!"&&o!=="$?"||n++}t=t.nextSibling}er=null}}else er=Zn?Ks(t.stateNode.nextSibling):null;return!0}function rf(){for(var t=er;t;)t=Ks(t.nextSibling)}function ci(){er=Zn=null,Tt=!1}function Nd(t){Nr===null?Nr=[t]:Nr.push(t)}var sx=V.ReactCurrentBatchConfig;function ca(t,n,o){if(t=o.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(i(309));var a=o.stateNode}if(!a)throw Error(i(147,t));var c=a,d=""+t;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===d?n.ref:(n=function(h){var b=c.refs;h===null?delete b[d]:b[d]=h},n._stringRef=d,n)}if(typeof t!="string")throw Error(i(284));if(!o._owner)throw Error(i(290,t))}return t}function Rl(t,n){throw t=Object.prototype.toString.call(n),Error(i(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t))}function sf(t){var n=t._init;return n(t._payload)}function of(t){function n(R,$){if(t){var z=R.deletions;z===null?(R.deletions=[$],R.flags|=16):z.push($)}}function o(R,$){if(!t)return null;for(;$!==null;)n(R,$),$=$.sibling;return null}function a(R,$){for(R=new Map;$!==null;)$.key!==null?R.set($.key,$):R.set($.index,$),$=$.sibling;return R}function c(R,$){return R=oo(R,$),R.index=0,R.sibling=null,R}function d(R,$,z){return R.index=z,t?(z=R.alternate,z!==null?(z=z.index,z<$?(R.flags|=2,$):z):(R.flags|=2,$)):(R.flags|=1048576,$)}function h(R){return t&&R.alternate===null&&(R.flags|=2),R}function b(R,$,z,pe){return $===null||$.tag!==6?($=mu(z,R.mode,pe),$.return=R,$):($=c($,z),$.return=R,$)}function _(R,$,z,pe){var Re=z.type;return Re===ee?ne(R,$,z.props.children,pe,z.key):$!==null&&($.elementType===Re||typeof Re=="object"&&Re!==null&&Re.$$typeof===B&&sf(Re)===$.type)?(pe=c($,z.props),pe.ref=ca(R,$,z),pe.return=R,pe):(pe=tc(z.type,z.key,z.props,null,R.mode,pe),pe.ref=ca(R,$,z),pe.return=R,pe)}function D(R,$,z,pe){return $===null||$.tag!==4||$.stateNode.containerInfo!==z.containerInfo||$.stateNode.implementation!==z.implementation?($=gu(z,R.mode,pe),$.return=R,$):($=c($,z.children||[]),$.return=R,$)}function ne(R,$,z,pe,Re){return $===null||$.tag!==7?($=Fo(z,R.mode,pe,Re),$.return=R,$):($=c($,z),$.return=R,$)}function se(R,$,z){if(typeof $=="string"&&$!==""||typeof $=="number")return $=mu(""+$,R.mode,z),$.return=R,$;if(typeof $=="object"&&$!==null){switch($.$$typeof){case U:return z=tc($.type,$.key,$.props,null,R.mode,z),z.ref=ca(R,null,$),z.return=R,z;case ge:return $=gu($,R.mode,z),$.return=R,$;case B:var pe=$._init;return se(R,pe($._payload),z)}if(vt($)||G($))return $=Fo($,R.mode,z,null),$.return=R,$;Rl(R,$)}return null}function te(R,$,z,pe){var Re=$!==null?$.key:null;if(typeof z=="string"&&z!==""||typeof z=="number")return Re!==null?null:b(R,$,""+z,pe);if(typeof z=="object"&&z!==null){switch(z.$$typeof){case U:return z.key===Re?_(R,$,z,pe):null;case ge:return z.key===Re?D(R,$,z,pe):null;case B:return Re=z._init,te(R,$,Re(z._payload),pe)}if(vt(z)||G(z))return Re!==null?null:ne(R,$,z,pe,null);Rl(R,z)}return null}function Se(R,$,z,pe,Re){if(typeof pe=="string"&&pe!==""||typeof pe=="number")return R=R.get(z)||null,b($,R,""+pe,Re);if(typeof pe=="object"&&pe!==null){switch(pe.$$typeof){case U:return R=R.get(pe.key===null?z:pe.key)||null,_($,R,pe,Re);case ge:return R=R.get(pe.key===null?z:pe.key)||null,D($,R,pe,Re);case B:var Le=pe._init;return Se(R,$,z,Le(pe._payload),Re)}if(vt(pe)||G(pe))return R=R.get(z)||null,ne($,R,pe,Re,null);Rl($,pe)}return null}function Ce(R,$,z,pe){for(var Re=null,Le=null,ze=$,Be=$=0,fn=null;ze!==null&&Be<z.length;Be++){ze.index>Be?(fn=ze,ze=null):fn=ze.sibling;var ut=te(R,ze,z[Be],pe);if(ut===null){ze===null&&(ze=fn);break}t&&ze&&ut.alternate===null&&n(R,ze),$=d(ut,$,Be),Le===null?Re=ut:Le.sibling=ut,Le=ut,ze=fn}if(Be===z.length)return o(R,ze),Tt&&Ro(R,Be),Re;if(ze===null){for(;Be<z.length;Be++)ze=se(R,z[Be],pe),ze!==null&&($=d(ze,$,Be),Le===null?Re=ze:Le.sibling=ze,Le=ze);return Tt&&Ro(R,Be),Re}for(ze=a(R,ze);Be<z.length;Be++)fn=Se(ze,R,Be,z[Be],pe),fn!==null&&(t&&fn.alternate!==null&&ze.delete(fn.key===null?Be:fn.key),$=d(fn,$,Be),Le===null?Re=fn:Le.sibling=fn,Le=fn);return t&&ze.forEach(function(io){return n(R,io)}),Tt&&Ro(R,Be),Re}function $e(R,$,z,pe){var Re=G(z);if(typeof Re!="function")throw Error(i(150));if(z=Re.call(z),z==null)throw Error(i(151));for(var Le=Re=null,ze=$,Be=$=0,fn=null,ut=z.next();ze!==null&&!ut.done;Be++,ut=z.next()){ze.index>Be?(fn=ze,ze=null):fn=ze.sibling;var io=te(R,ze,ut.value,pe);if(io===null){ze===null&&(ze=fn);break}t&&ze&&io.alternate===null&&n(R,ze),$=d(io,$,Be),Le===null?Re=io:Le.sibling=io,Le=io,ze=fn}if(ut.done)return o(R,ze),Tt&&Ro(R,Be),Re;if(ze===null){for(;!ut.done;Be++,ut=z.next())ut=se(R,ut.value,pe),ut!==null&&($=d(ut,$,Be),Le===null?Re=ut:Le.sibling=ut,Le=ut);return Tt&&Ro(R,Be),Re}for(ze=a(R,ze);!ut.done;Be++,ut=z.next())ut=Se(ze,R,Be,ut.value,pe),ut!==null&&(t&&ut.alternate!==null&&ze.delete(ut.key===null?Be:ut.key),$=d(ut,$,Be),Le===null?Re=ut:Le.sibling=ut,Le=ut);return t&&ze.forEach(function(zx){return n(R,zx)}),Tt&&Ro(R,Be),Re}function Vt(R,$,z,pe){if(typeof z=="object"&&z!==null&&z.type===ee&&z.key===null&&(z=z.props.children),typeof z=="object"&&z!==null){switch(z.$$typeof){case U:e:{for(var Re=z.key,Le=$;Le!==null;){if(Le.key===Re){if(Re=z.type,Re===ee){if(Le.tag===7){o(R,Le.sibling),$=c(Le,z.props.children),$.return=R,R=$;break e}}else if(Le.elementType===Re||typeof Re=="object"&&Re!==null&&Re.$$typeof===B&&sf(Re)===Le.type){o(R,Le.sibling),$=c(Le,z.props),$.ref=ca(R,Le,z),$.return=R,R=$;break e}o(R,Le);break}else n(R,Le);Le=Le.sibling}z.type===ee?($=Fo(z.props.children,R.mode,pe,z.key),$.return=R,R=$):(pe=tc(z.type,z.key,z.props,null,R.mode,pe),pe.ref=ca(R,$,z),pe.return=R,R=pe)}return h(R);case ge:e:{for(Le=z.key;$!==null;){if($.key===Le)if($.tag===4&&$.stateNode.containerInfo===z.containerInfo&&$.stateNode.implementation===z.implementation){o(R,$.sibling),$=c($,z.children||[]),$.return=R,R=$;break e}else{o(R,$);break}else n(R,$);$=$.sibling}$=gu(z,R.mode,pe),$.return=R,R=$}return h(R);case B:return Le=z._init,Vt(R,$,Le(z._payload),pe)}if(vt(z))return Ce(R,$,z,pe);if(G(z))return $e(R,$,z,pe);Rl(R,z)}return typeof z=="string"&&z!==""||typeof z=="number"?(z=""+z,$!==null&&$.tag===6?(o(R,$.sibling),$=c($,z),$.return=R,R=$):(o(R,$),$=mu(z,R.mode,pe),$.return=R,R=$),h(R)):o(R,$)}return Vt}var di=of(!0),af=of(!1),Al=Ys(null),Tl=null,ui=null,kd=null;function _d(){kd=ui=Tl=null}function Ed(t){var n=Al.current;_t(Al),t._currentValue=n}function Cd(t,n,o){for(;t!==null;){var a=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),t===o)break;t=t.return}}function pi(t,n){Tl=t,kd=ui=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&n)!==0&&(Un=!0),t.firstContext=null)}function dr(t){var n=t._currentValue;if(kd!==t)if(t={context:t,memoizedValue:n,next:null},ui===null){if(Tl===null)throw Error(i(308));ui=t,Tl.dependencies={lanes:0,firstContext:t}}else ui=ui.next=t;return n}var Ao=null;function $d(t){Ao===null?Ao=[t]:Ao.push(t)}function lf(t,n,o,a){var c=n.interleaved;return c===null?(o.next=o,$d(n)):(o.next=c.next,c.next=o),n.interleaved=o,Ns(t,a)}function Ns(t,n){t.lanes|=n;var o=t.alternate;for(o!==null&&(o.lanes|=n),o=t,t=t.return;t!==null;)t.childLanes|=n,o=t.alternate,o!==null&&(o.childLanes|=n),o=t,t=t.return;return o.tag===3?o.stateNode:null}var Js=!1;function Id(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function cf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function ks(t,n){return{eventTime:t,lane:n,tag:0,payload:null,callback:null,next:null}}function Zs(t,n,o){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(dt&2)!==0){var c=a.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),a.pending=n,Ns(t,o)}return c=a.interleaved,c===null?(n.next=n,$d(a)):(n.next=c.next,c.next=n),a.interleaved=n,Ns(t,o)}function Ml(t,n,o){if(n=n.updateQueue,n!==null&&(n=n.shared,(o&4194240)!==0)){var a=n.lanes;a&=t.pendingLanes,o|=a,n.lanes=o,Wr(t,o)}}function df(t,n){var o=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,o===a)){var c=null,d=null;if(o=o.firstBaseUpdate,o!==null){do{var h={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};d===null?c=d=h:d=d.next=h,o=o.next}while(o!==null);d===null?c=d=n:d=d.next=n}else c=d=n;o={baseState:a.baseState,firstBaseUpdate:c,lastBaseUpdate:d,shared:a.shared,effects:a.effects},t.updateQueue=o;return}t=o.lastBaseUpdate,t===null?o.firstBaseUpdate=n:t.next=n,o.lastBaseUpdate=n}function Pl(t,n,o,a){var c=t.updateQueue;Js=!1;var d=c.firstBaseUpdate,h=c.lastBaseUpdate,b=c.shared.pending;if(b!==null){c.shared.pending=null;var _=b,D=_.next;_.next=null,h===null?d=D:h.next=D,h=_;var ne=t.alternate;ne!==null&&(ne=ne.updateQueue,b=ne.lastBaseUpdate,b!==h&&(b===null?ne.firstBaseUpdate=D:b.next=D,ne.lastBaseUpdate=_))}if(d!==null){var se=c.baseState;h=0,ne=D=_=null,b=d;do{var te=b.lane,Se=b.eventTime;if((a&te)===te){ne!==null&&(ne=ne.next={eventTime:Se,lane:0,tag:b.tag,payload:b.payload,callback:b.callback,next:null});e:{var Ce=t,$e=b;switch(te=n,Se=o,$e.tag){case 1:if(Ce=$e.payload,typeof Ce=="function"){se=Ce.call(Se,se,te);break e}se=Ce;break e;case 3:Ce.flags=Ce.flags&-65537|128;case 0:if(Ce=$e.payload,te=typeof Ce=="function"?Ce.call(Se,se,te):Ce,te==null)break e;se=k({},se,te);break e;case 2:Js=!0}}b.callback!==null&&b.lane!==0&&(t.flags|=64,te=c.effects,te===null?c.effects=[b]:te.push(b))}else Se={eventTime:Se,lane:te,tag:b.tag,payload:b.payload,callback:b.callback,next:null},ne===null?(D=ne=Se,_=se):ne=ne.next=Se,h|=te;if(b=b.next,b===null){if(b=c.shared.pending,b===null)break;te=b,b=te.next,te.next=null,c.lastBaseUpdate=te,c.shared.pending=null}}while(!0);if(ne===null&&(_=se),c.baseState=_,c.firstBaseUpdate=D,c.lastBaseUpdate=ne,n=c.shared.interleaved,n!==null){c=n;do h|=c.lane,c=c.next;while(c!==n)}else d===null&&(c.shared.lanes=0);Po|=h,t.lanes=h,t.memoizedState=se}}function uf(t,n,o){if(t=n.effects,n.effects=null,t!==null)for(n=0;n<t.length;n++){var a=t[n],c=a.callback;if(c!==null){if(a.callback=null,a=o,typeof c!="function")throw Error(i(191,c));c.call(a)}}}var da={},Qr=Ys(da),ua=Ys(da),pa=Ys(da);function To(t){if(t===da)throw Error(i(174));return t}function Rd(t,n){switch(St(pa,n),St(ua,t),St(Qr,da),t=n.nodeType,t){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:tt(null,"");break;default:t=t===8?n.parentNode:n,n=t.namespaceURI||null,t=t.tagName,n=tt(n,t)}_t(Qr),St(Qr,n)}function fi(){_t(Qr),_t(ua),_t(pa)}function pf(t){To(pa.current);var n=To(Qr.current),o=tt(n,t.type);n!==o&&(St(ua,t),St(Qr,o))}function Ad(t){ua.current===t&&(_t(Qr),_t(ua))}var Lt=Ys(0);function Ll(t){for(var n=t;n!==null;){if(n.tag===13){var o=n.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Td=[];function Md(){for(var t=0;t<Td.length;t++)Td[t]._workInProgressVersionPrimary=null;Td.length=0}var zl=V.ReactCurrentDispatcher,Pd=V.ReactCurrentBatchConfig,Mo=0,zt=null,sn=null,un=null,Ol=!1,fa=!1,ha=0,ox=0;function Nn(){throw Error(i(321))}function Ld(t,n){if(n===null)return!1;for(var o=0;o<n.length&&o<t.length;o++)if(!Dn(t[o],n[o]))return!1;return!0}function zd(t,n,o,a,c,d){if(Mo=d,zt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,zl.current=t===null||t.memoizedState===null?cx:dx,t=o(a,c),fa){d=0;do{if(fa=!1,ha=0,25<=d)throw Error(i(301));d+=1,un=sn=null,n.updateQueue=null,zl.current=ux,t=o(a,c)}while(fa)}if(zl.current=Bl,n=sn!==null&&sn.next!==null,Mo=0,un=sn=zt=null,Ol=!1,n)throw Error(i(300));return t}function Od(){var t=ha!==0;return ha=0,t}function Xr(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?zt.memoizedState=un=t:un=un.next=t,un}function ur(){if(sn===null){var t=zt.alternate;t=t!==null?t.memoizedState:null}else t=sn.next;var n=un===null?zt.memoizedState:un.next;if(n!==null)un=n,sn=t;else{if(t===null)throw Error(i(310));sn=t,t={memoizedState:sn.memoizedState,baseState:sn.baseState,baseQueue:sn.baseQueue,queue:sn.queue,next:null},un===null?zt.memoizedState=un=t:un=un.next=t}return un}function ma(t,n){return typeof n=="function"?n(t):n}function Fd(t){var n=ur(),o=n.queue;if(o===null)throw Error(i(311));o.lastRenderedReducer=t;var a=sn,c=a.baseQueue,d=o.pending;if(d!==null){if(c!==null){var h=c.next;c.next=d.next,d.next=h}a.baseQueue=c=d,o.pending=null}if(c!==null){d=c.next,a=a.baseState;var b=h=null,_=null,D=d;do{var ne=D.lane;if((Mo&ne)===ne)_!==null&&(_=_.next={lane:0,action:D.action,hasEagerState:D.hasEagerState,eagerState:D.eagerState,next:null}),a=D.hasEagerState?D.eagerState:t(a,D.action);else{var se={lane:ne,action:D.action,hasEagerState:D.hasEagerState,eagerState:D.eagerState,next:null};_===null?(b=_=se,h=a):_=_.next=se,zt.lanes|=ne,Po|=ne}D=D.next}while(D!==null&&D!==d);_===null?h=a:_.next=b,Dn(a,n.memoizedState)||(Un=!0),n.memoizedState=a,n.baseState=h,n.baseQueue=_,o.lastRenderedState=a}if(t=o.interleaved,t!==null){c=t;do d=c.lane,zt.lanes|=d,Po|=d,c=c.next;while(c!==t)}else c===null&&(o.lanes=0);return[n.memoizedState,o.dispatch]}function Dd(t){var n=ur(),o=n.queue;if(o===null)throw Error(i(311));o.lastRenderedReducer=t;var a=o.dispatch,c=o.pending,d=n.memoizedState;if(c!==null){o.pending=null;var h=c=c.next;do d=t(d,h.action),h=h.next;while(h!==c);Dn(d,n.memoizedState)||(Un=!0),n.memoizedState=d,n.baseQueue===null&&(n.baseState=d),o.lastRenderedState=d}return[d,a]}function ff(){}function hf(t,n){var o=zt,a=ur(),c=n(),d=!Dn(a.memoizedState,c);if(d&&(a.memoizedState=c,Un=!0),a=a.queue,Bd(xf.bind(null,o,a,t),[t]),a.getSnapshot!==n||d||un!==null&&un.memoizedState.tag&1){if(o.flags|=2048,ga(9,gf.bind(null,o,a,c,n),void 0,null),pn===null)throw Error(i(349));(Mo&30)!==0||mf(o,n,c)}return c}function mf(t,n,o){t.flags|=16384,t={getSnapshot:n,value:o},n=zt.updateQueue,n===null?(n={lastEffect:null,stores:null},zt.updateQueue=n,n.stores=[t]):(o=n.stores,o===null?n.stores=[t]:o.push(t))}function gf(t,n,o,a){n.value=o,n.getSnapshot=a,yf(n)&&bf(t)}function xf(t,n,o){return o(function(){yf(n)&&bf(t)})}function yf(t){var n=t.getSnapshot;t=t.value;try{var o=n();return!Dn(t,o)}catch{return!0}}function bf(t){var n=Ns(t,1);n!==null&&Cr(n,t,1,-1)}function vf(t){var n=Xr();return typeof t=="function"&&(t=t()),n.memoizedState=n.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ma,lastRenderedState:t},n.queue=t,t=t.dispatch=lx.bind(null,zt,t),[n.memoizedState,t]}function ga(t,n,o,a){return t={tag:t,create:n,destroy:o,deps:a,next:null},n=zt.updateQueue,n===null?(n={lastEffect:null,stores:null},zt.updateQueue=n,n.lastEffect=t.next=t):(o=n.lastEffect,o===null?n.lastEffect=t.next=t:(a=o.next,o.next=t,t.next=a,n.lastEffect=t)),t}function wf(){return ur().memoizedState}function Fl(t,n,o,a){var c=Xr();zt.flags|=t,c.memoizedState=ga(1|n,o,void 0,a===void 0?null:a)}function Dl(t,n,o,a){var c=ur();a=a===void 0?null:a;var d=void 0;if(sn!==null){var h=sn.memoizedState;if(d=h.destroy,a!==null&&Ld(a,h.deps)){c.memoizedState=ga(n,o,d,a);return}}zt.flags|=t,c.memoizedState=ga(1|n,o,d,a)}function Sf(t,n){return Fl(8390656,8,t,n)}function Bd(t,n){return Dl(2048,8,t,n)}function jf(t,n){return Dl(4,2,t,n)}function Nf(t,n){return Dl(4,4,t,n)}function kf(t,n){if(typeof n=="function")return t=t(),n(t),function(){n(null)};if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function _f(t,n,o){return o=o!=null?o.concat([t]):null,Dl(4,4,kf.bind(null,n,t),o)}function Hd(){}function Ef(t,n){var o=ur();n=n===void 0?null:n;var a=o.memoizedState;return a!==null&&n!==null&&Ld(n,a[1])?a[0]:(o.memoizedState=[t,n],t)}function Cf(t,n){var o=ur();n=n===void 0?null:n;var a=o.memoizedState;return a!==null&&n!==null&&Ld(n,a[1])?a[0]:(t=t(),o.memoizedState=[t,n],t)}function $f(t,n,o){return(Mo&21)===0?(t.baseState&&(t.baseState=!1,Un=!0),t.memoizedState=o):(Dn(o,n)||(o=jr(),zt.lanes|=o,Po|=o,t.baseState=!0),n)}function ix(t,n){var o=Ze;Ze=o!==0&&4>o?o:4,t(!0);var a=Pd.transition;Pd.transition={};try{t(!1),n()}finally{Ze=o,Pd.transition=a}}function If(){return ur().memoizedState}function ax(t,n,o){var a=ro(t);if(o={lane:a,action:o,hasEagerState:!1,eagerState:null,next:null},Rf(t))Af(n,o);else if(o=lf(t,n,o,a),o!==null){var c=An();Cr(o,t,a,c),Tf(o,n,a)}}function lx(t,n,o){var a=ro(t),c={lane:a,action:o,hasEagerState:!1,eagerState:null,next:null};if(Rf(t))Af(n,c);else{var d=t.alternate;if(t.lanes===0&&(d===null||d.lanes===0)&&(d=n.lastRenderedReducer,d!==null))try{var h=n.lastRenderedState,b=d(h,o);if(c.hasEagerState=!0,c.eagerState=b,Dn(b,h)){var _=n.interleaved;_===null?(c.next=c,$d(n)):(c.next=_.next,_.next=c),n.interleaved=c;return}}catch{}finally{}o=lf(t,n,c,a),o!==null&&(c=An(),Cr(o,t,a,c),Tf(o,n,a))}}function Rf(t){var n=t.alternate;return t===zt||n!==null&&n===zt}function Af(t,n){fa=Ol=!0;var o=t.pending;o===null?n.next=n:(n.next=o.next,o.next=n),t.pending=n}function Tf(t,n,o){if((o&4194240)!==0){var a=n.lanes;a&=t.pendingLanes,o|=a,n.lanes=o,Wr(t,o)}}var Bl={readContext:dr,useCallback:Nn,useContext:Nn,useEffect:Nn,useImperativeHandle:Nn,useInsertionEffect:Nn,useLayoutEffect:Nn,useMemo:Nn,useReducer:Nn,useRef:Nn,useState:Nn,useDebugValue:Nn,useDeferredValue:Nn,useTransition:Nn,useMutableSource:Nn,useSyncExternalStore:Nn,useId:Nn,unstable_isNewReconciler:!1},cx={readContext:dr,useCallback:function(t,n){return Xr().memoizedState=[t,n===void 0?null:n],t},useContext:dr,useEffect:Sf,useImperativeHandle:function(t,n,o){return o=o!=null?o.concat([t]):null,Fl(4194308,4,kf.bind(null,n,t),o)},useLayoutEffect:function(t,n){return Fl(4194308,4,t,n)},useInsertionEffect:function(t,n){return Fl(4,2,t,n)},useMemo:function(t,n){var o=Xr();return n=n===void 0?null:n,t=t(),o.memoizedState=[t,n],t},useReducer:function(t,n,o){var a=Xr();return n=o!==void 0?o(n):n,a.memoizedState=a.baseState=n,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},a.queue=t,t=t.dispatch=ax.bind(null,zt,t),[a.memoizedState,t]},useRef:function(t){var n=Xr();return t={current:t},n.memoizedState=t},useState:vf,useDebugValue:Hd,useDeferredValue:function(t){return Xr().memoizedState=t},useTransition:function(){var t=vf(!1),n=t[0];return t=ix.bind(null,t[1]),Xr().memoizedState=t,[n,t]},useMutableSource:function(){},useSyncExternalStore:function(t,n,o){var a=zt,c=Xr();if(Tt){if(o===void 0)throw Error(i(407));o=o()}else{if(o=n(),pn===null)throw Error(i(349));(Mo&30)!==0||mf(a,n,o)}c.memoizedState=o;var d={value:o,getSnapshot:n};return c.queue=d,Sf(xf.bind(null,a,d,t),[t]),a.flags|=2048,ga(9,gf.bind(null,a,d,o,n),void 0,null),o},useId:function(){var t=Xr(),n=pn.identifierPrefix;if(Tt){var o=js,a=Ss;o=(a&~(1<<32-Kt(a)-1)).toString(32)+o,n=":"+n+"R"+o,o=ha++,0<o&&(n+="H"+o.toString(32)),n+=":"}else o=ox++,n=":"+n+"r"+o.toString(32)+":";return t.memoizedState=n},unstable_isNewReconciler:!1},dx={readContext:dr,useCallback:Ef,useContext:dr,useEffect:Bd,useImperativeHandle:_f,useInsertionEffect:jf,useLayoutEffect:Nf,useMemo:Cf,useReducer:Fd,useRef:wf,useState:function(){return Fd(ma)},useDebugValue:Hd,useDeferredValue:function(t){var n=ur();return $f(n,sn.memoizedState,t)},useTransition:function(){var t=Fd(ma)[0],n=ur().memoizedState;return[t,n]},useMutableSource:ff,useSyncExternalStore:hf,useId:If,unstable_isNewReconciler:!1},ux={readContext:dr,useCallback:Ef,useContext:dr,useEffect:Bd,useImperativeHandle:_f,useInsertionEffect:jf,useLayoutEffect:Nf,useMemo:Cf,useReducer:Dd,useRef:wf,useState:function(){return Dd(ma)},useDebugValue:Hd,useDeferredValue:function(t){var n=ur();return sn===null?n.memoizedState=t:$f(n,sn.memoizedState,t)},useTransition:function(){var t=Dd(ma)[0],n=ur().memoizedState;return[t,n]},useMutableSource:ff,useSyncExternalStore:hf,useId:If,unstable_isNewReconciler:!1};function kr(t,n){if(t&&t.defaultProps){n=k({},n),t=t.defaultProps;for(var o in t)n[o]===void 0&&(n[o]=t[o]);return n}return n}function Ud(t,n,o,a){n=t.memoizedState,o=o(a,n),o=o==null?n:k({},n,o),t.memoizedState=o,t.lanes===0&&(t.updateQueue.baseState=o)}var Hl={isMounted:function(t){return(t=t._reactInternals)?it(t)===t:!1},enqueueSetState:function(t,n,o){t=t._reactInternals;var a=An(),c=ro(t),d=ks(a,c);d.payload=n,o!=null&&(d.callback=o),n=Zs(t,d,c),n!==null&&(Cr(n,t,c,a),Ml(n,t,c))},enqueueReplaceState:function(t,n,o){t=t._reactInternals;var a=An(),c=ro(t),d=ks(a,c);d.tag=1,d.payload=n,o!=null&&(d.callback=o),n=Zs(t,d,c),n!==null&&(Cr(n,t,c,a),Ml(n,t,c))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var o=An(),a=ro(t),c=ks(o,a);c.tag=2,n!=null&&(c.callback=n),n=Zs(t,c,a),n!==null&&(Cr(n,t,a,o),Ml(n,t,a))}};function Mf(t,n,o,a,c,d,h){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,d,h):n.prototype&&n.prototype.isPureReactComponent?!Gs(o,a)||!Gs(c,d):!0}function Pf(t,n,o){var a=!1,c=Qs,d=n.contextType;return typeof d=="object"&&d!==null?d=dr(d):(c=Hn(n)?$o:jn.current,a=n.contextTypes,d=(a=a!=null)?ii(t,c):Qs),n=new n(o,d),t.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Hl,t.stateNode=n,n._reactInternals=t,a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=c,t.__reactInternalMemoizedMaskedChildContext=d),n}function Lf(t,n,o,a){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(o,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(o,a),n.state!==t&&Hl.enqueueReplaceState(n,n.state,null)}function Wd(t,n,o,a){var c=t.stateNode;c.props=o,c.state=t.memoizedState,c.refs={},Id(t);var d=n.contextType;typeof d=="object"&&d!==null?c.context=dr(d):(d=Hn(n)?$o:jn.current,c.context=ii(t,d)),c.state=t.memoizedState,d=n.getDerivedStateFromProps,typeof d=="function"&&(Ud(t,n,d,o),c.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(n=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),n!==c.state&&Hl.enqueueReplaceState(c,c.state,null),Pl(t,o,c,a),c.state=t.memoizedState),typeof c.componentDidMount=="function"&&(t.flags|=4194308)}function hi(t,n){try{var o="",a=n;do o+=je(a),a=a.return;while(a);var c=o}catch(d){c=`
Error generating stack: `+d.message+`
`+d.stack}return{value:t,source:n,stack:c,digest:null}}function Vd(t,n,o){return{value:t,source:null,stack:o??null,digest:n??null}}function Gd(t,n){try{console.error(n.value)}catch(o){setTimeout(function(){throw o})}}var px=typeof WeakMap=="function"?WeakMap:Map;function zf(t,n,o){o=ks(-1,o),o.tag=3,o.payload={element:null};var a=n.value;return o.callback=function(){Yl||(Yl=!0,au=a),Gd(t,n)},o}function Of(t,n,o){o=ks(-1,o),o.tag=3;var a=t.type.getDerivedStateFromError;if(typeof a=="function"){var c=n.value;o.payload=function(){return a(c)},o.callback=function(){Gd(t,n)}}var d=t.stateNode;return d!==null&&typeof d.componentDidCatch=="function"&&(o.callback=function(){Gd(t,n),typeof a!="function"&&(to===null?to=new Set([this]):to.add(this));var h=n.stack;this.componentDidCatch(n.value,{componentStack:h!==null?h:""})}),o}function Ff(t,n,o){var a=t.pingCache;if(a===null){a=t.pingCache=new px;var c=new Set;a.set(n,c)}else c=a.get(n),c===void 0&&(c=new Set,a.set(n,c));c.has(o)||(c.add(o),t=_x.bind(null,t,n,o),n.then(t,t))}function Df(t){do{var n;if((n=t.tag===13)&&(n=t.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return t;t=t.return}while(t!==null);return null}function Bf(t,n,o,a,c){return(t.mode&1)===0?(t===n?t.flags|=65536:(t.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(n=ks(-1,1),n.tag=2,Zs(o,n,1))),o.lanes|=1),t):(t.flags|=65536,t.lanes=c,t)}var fx=V.ReactCurrentOwner,Un=!1;function Rn(t,n,o,a){n.child=t===null?af(n,null,o,a):di(n,t.child,o,a)}function Hf(t,n,o,a,c){o=o.render;var d=n.ref;return pi(n,c),a=zd(t,n,o,a,d,c),o=Od(),t!==null&&!Un?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,_s(t,n,c)):(Tt&&o&&vd(n),n.flags|=1,Rn(t,n,a,c),n.child)}function Uf(t,n,o,a,c){if(t===null){var d=o.type;return typeof d=="function"&&!hu(d)&&d.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(n.tag=15,n.type=d,Wf(t,n,d,a,c)):(t=tc(o.type,null,a,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(d=t.child,(t.lanes&c)===0){var h=d.memoizedProps;if(o=o.compare,o=o!==null?o:Gs,o(h,a)&&t.ref===n.ref)return _s(t,n,c)}return n.flags|=1,t=oo(d,a),t.ref=n.ref,t.return=n,n.child=t}function Wf(t,n,o,a,c){if(t!==null){var d=t.memoizedProps;if(Gs(d,a)&&t.ref===n.ref)if(Un=!1,n.pendingProps=a=d,(t.lanes&c)!==0)(t.flags&131072)!==0&&(Un=!0);else return n.lanes=t.lanes,_s(t,n,c)}return qd(t,n,o,a,c)}function Vf(t,n,o){var a=n.pendingProps,c=a.children,d=t!==null?t.memoizedState:null;if(a.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},St(gi,tr),tr|=o;else{if((o&1073741824)===0)return t=d!==null?d.baseLanes|o:o,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:t,cachePool:null,transitions:null},n.updateQueue=null,St(gi,tr),tr|=t,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},a=d!==null?d.baseLanes:o,St(gi,tr),tr|=a}else d!==null?(a=d.baseLanes|o,n.memoizedState=null):a=o,St(gi,tr),tr|=a;return Rn(t,n,c,o),n.child}function Gf(t,n){var o=n.ref;(t===null&&o!==null||t!==null&&t.ref!==o)&&(n.flags|=512,n.flags|=2097152)}function qd(t,n,o,a,c){var d=Hn(o)?$o:jn.current;return d=ii(n,d),pi(n,c),o=zd(t,n,o,a,d,c),a=Od(),t!==null&&!Un?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,_s(t,n,c)):(Tt&&a&&vd(n),n.flags|=1,Rn(t,n,o,c),n.child)}function qf(t,n,o,a,c){if(Hn(o)){var d=!0;_l(n)}else d=!1;if(pi(n,c),n.stateNode===null)Wl(t,n),Pf(n,o,a),Wd(n,o,a,c),a=!0;else if(t===null){var h=n.stateNode,b=n.memoizedProps;h.props=b;var _=h.context,D=o.contextType;typeof D=="object"&&D!==null?D=dr(D):(D=Hn(o)?$o:jn.current,D=ii(n,D));var ne=o.getDerivedStateFromProps,se=typeof ne=="function"||typeof h.getSnapshotBeforeUpdate=="function";se||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(b!==a||_!==D)&&Lf(n,h,a,D),Js=!1;var te=n.memoizedState;h.state=te,Pl(n,a,h,c),_=n.memoizedState,b!==a||te!==_||Bn.current||Js?(typeof ne=="function"&&(Ud(n,o,ne,a),_=n.memoizedState),(b=Js||Mf(n,o,b,a,te,_,D))?(se||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount()),typeof h.componentDidMount=="function"&&(n.flags|=4194308)):(typeof h.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=_),h.props=a,h.state=_,h.context=D,a=b):(typeof h.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{h=n.stateNode,cf(t,n),b=n.memoizedProps,D=n.type===n.elementType?b:kr(n.type,b),h.props=D,se=n.pendingProps,te=h.context,_=o.contextType,typeof _=="object"&&_!==null?_=dr(_):(_=Hn(o)?$o:jn.current,_=ii(n,_));var Se=o.getDerivedStateFromProps;(ne=typeof Se=="function"||typeof h.getSnapshotBeforeUpdate=="function")||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(b!==se||te!==_)&&Lf(n,h,a,_),Js=!1,te=n.memoizedState,h.state=te,Pl(n,a,h,c);var Ce=n.memoizedState;b!==se||te!==Ce||Bn.current||Js?(typeof Se=="function"&&(Ud(n,o,Se,a),Ce=n.memoizedState),(D=Js||Mf(n,o,D,a,te,Ce,_)||!1)?(ne||typeof h.UNSAFE_componentWillUpdate!="function"&&typeof h.componentWillUpdate!="function"||(typeof h.componentWillUpdate=="function"&&h.componentWillUpdate(a,Ce,_),typeof h.UNSAFE_componentWillUpdate=="function"&&h.UNSAFE_componentWillUpdate(a,Ce,_)),typeof h.componentDidUpdate=="function"&&(n.flags|=4),typeof h.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof h.componentDidUpdate!="function"||b===t.memoizedProps&&te===t.memoizedState||(n.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||b===t.memoizedProps&&te===t.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=Ce),h.props=a,h.state=Ce,h.context=_,a=D):(typeof h.componentDidUpdate!="function"||b===t.memoizedProps&&te===t.memoizedState||(n.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||b===t.memoizedProps&&te===t.memoizedState||(n.flags|=1024),a=!1)}return Kd(t,n,o,a,d,c)}function Kd(t,n,o,a,c,d){Gf(t,n);var h=(n.flags&128)!==0;if(!a&&!h)return c&&Xp(n,o,!1),_s(t,n,d);a=n.stateNode,fx.current=n;var b=h&&typeof o.getDerivedStateFromError!="function"?null:a.render();return n.flags|=1,t!==null&&h?(n.child=di(n,t.child,null,d),n.child=di(n,null,b,d)):Rn(t,n,b,d),n.memoizedState=a.state,c&&Xp(n,o,!0),n.child}function Kf(t){var n=t.stateNode;n.pendingContext?Yp(t,n.pendingContext,n.pendingContext!==n.context):n.context&&Yp(t,n.context,!1),Rd(t,n.containerInfo)}function Yf(t,n,o,a,c){return ci(),Nd(c),n.flags|=256,Rn(t,n,o,a),n.child}var Yd={dehydrated:null,treeContext:null,retryLane:0};function Qd(t){return{baseLanes:t,cachePool:null,transitions:null}}function Qf(t,n,o){var a=n.pendingProps,c=Lt.current,d=!1,h=(n.flags&128)!==0,b;if((b=h)||(b=t!==null&&t.memoizedState===null?!1:(c&2)!==0),b?(d=!0,n.flags&=-129):(t===null||t.memoizedState!==null)&&(c|=1),St(Lt,c&1),t===null)return jd(n),t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((n.mode&1)===0?n.lanes=1:t.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(h=a.children,t=a.fallback,d?(a=n.mode,d=n.child,h={mode:"hidden",children:h},(a&1)===0&&d!==null?(d.childLanes=0,d.pendingProps=h):d=nc(h,a,0,null),t=Fo(t,a,o,null),d.return=n,t.return=n,d.sibling=t,n.child=d,n.child.memoizedState=Qd(o),n.memoizedState=Yd,t):Xd(n,h));if(c=t.memoizedState,c!==null&&(b=c.dehydrated,b!==null))return hx(t,n,h,a,b,c,o);if(d){d=a.fallback,h=n.mode,c=t.child,b=c.sibling;var _={mode:"hidden",children:a.children};return(h&1)===0&&n.child!==c?(a=n.child,a.childLanes=0,a.pendingProps=_,n.deletions=null):(a=oo(c,_),a.subtreeFlags=c.subtreeFlags&14680064),b!==null?d=oo(b,d):(d=Fo(d,h,o,null),d.flags|=2),d.return=n,a.return=n,a.sibling=d,n.child=a,a=d,d=n.child,h=t.child.memoizedState,h=h===null?Qd(o):{baseLanes:h.baseLanes|o,cachePool:null,transitions:h.transitions},d.memoizedState=h,d.childLanes=t.childLanes&~o,n.memoizedState=Yd,a}return d=t.child,t=d.sibling,a=oo(d,{mode:"visible",children:a.children}),(n.mode&1)===0&&(a.lanes=o),a.return=n,a.sibling=null,t!==null&&(o=n.deletions,o===null?(n.deletions=[t],n.flags|=16):o.push(t)),n.child=a,n.memoizedState=null,a}function Xd(t,n){return n=nc({mode:"visible",children:n},t.mode,0,null),n.return=t,t.child=n}function Ul(t,n,o,a){return a!==null&&Nd(a),di(n,t.child,null,o),t=Xd(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function hx(t,n,o,a,c,d,h){if(o)return n.flags&256?(n.flags&=-257,a=Vd(Error(i(422))),Ul(t,n,h,a)):n.memoizedState!==null?(n.child=t.child,n.flags|=128,null):(d=a.fallback,c=n.mode,a=nc({mode:"visible",children:a.children},c,0,null),d=Fo(d,c,h,null),d.flags|=2,a.return=n,d.return=n,a.sibling=d,n.child=a,(n.mode&1)!==0&&di(n,t.child,null,h),n.child.memoizedState=Qd(h),n.memoizedState=Yd,d);if((n.mode&1)===0)return Ul(t,n,h,null);if(c.data==="$!"){if(a=c.nextSibling&&c.nextSibling.dataset,a)var b=a.dgst;return a=b,d=Error(i(419)),a=Vd(d,a,void 0),Ul(t,n,h,a)}if(b=(h&t.childLanes)!==0,Un||b){if(a=pn,a!==null){switch(h&-h){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(a.suspendedLanes|h))!==0?0:c,c!==0&&c!==d.retryLane&&(d.retryLane=c,Ns(t,c),Cr(a,t,c,-1))}return fu(),a=Vd(Error(i(421))),Ul(t,n,h,a)}return c.data==="$?"?(n.flags|=128,n.child=t.child,n=Ex.bind(null,t),c._reactRetry=n,null):(t=d.treeContext,er=Ks(c.nextSibling),Zn=n,Tt=!0,Nr=null,t!==null&&(lr[cr++]=Ss,lr[cr++]=js,lr[cr++]=Io,Ss=t.id,js=t.overflow,Io=n),n=Xd(n,a.children),n.flags|=4096,n)}function Xf(t,n,o){t.lanes|=n;var a=t.alternate;a!==null&&(a.lanes|=n),Cd(t.return,n,o)}function Jd(t,n,o,a,c){var d=t.memoizedState;d===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:o,tailMode:c}:(d.isBackwards=n,d.rendering=null,d.renderingStartTime=0,d.last=a,d.tail=o,d.tailMode=c)}function Jf(t,n,o){var a=n.pendingProps,c=a.revealOrder,d=a.tail;if(Rn(t,n,a.children,o),a=Lt.current,(a&2)!==0)a=a&1|2,n.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Xf(t,o,n);else if(t.tag===19)Xf(t,o,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}a&=1}if(St(Lt,a),(n.mode&1)===0)n.memoizedState=null;else switch(c){case"forwards":for(o=n.child,c=null;o!==null;)t=o.alternate,t!==null&&Ll(t)===null&&(c=o),o=o.sibling;o=c,o===null?(c=n.child,n.child=null):(c=o.sibling,o.sibling=null),Jd(n,!1,c,o,d);break;case"backwards":for(o=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&Ll(t)===null){n.child=c;break}t=c.sibling,c.sibling=o,o=c,c=t}Jd(n,!0,o,null,d);break;case"together":Jd(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Wl(t,n){(n.mode&1)===0&&t!==null&&(t.alternate=null,n.alternate=null,n.flags|=2)}function _s(t,n,o){if(t!==null&&(n.dependencies=t.dependencies),Po|=n.lanes,(o&n.childLanes)===0)return null;if(t!==null&&n.child!==t.child)throw Error(i(153));if(n.child!==null){for(t=n.child,o=oo(t,t.pendingProps),n.child=o,o.return=n;t.sibling!==null;)t=t.sibling,o=o.sibling=oo(t,t.pendingProps),o.return=n;o.sibling=null}return n.child}function mx(t,n,o){switch(n.tag){case 3:Kf(n),ci();break;case 5:pf(n);break;case 1:Hn(n.type)&&_l(n);break;case 4:Rd(n,n.stateNode.containerInfo);break;case 10:var a=n.type._context,c=n.memoizedProps.value;St(Al,a._currentValue),a._currentValue=c;break;case 13:if(a=n.memoizedState,a!==null)return a.dehydrated!==null?(St(Lt,Lt.current&1),n.flags|=128,null):(o&n.child.childLanes)!==0?Qf(t,n,o):(St(Lt,Lt.current&1),t=_s(t,n,o),t!==null?t.sibling:null);St(Lt,Lt.current&1);break;case 19:if(a=(o&n.childLanes)!==0,(t.flags&128)!==0){if(a)return Jf(t,n,o);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),St(Lt,Lt.current),a)break;return null;case 22:case 23:return n.lanes=0,Vf(t,n,o)}return _s(t,n,o)}var Zf,Zd,eh,th;Zf=function(t,n){for(var o=n.child;o!==null;){if(o.tag===5||o.tag===6)t.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===n)break;for(;o.sibling===null;){if(o.return===null||o.return===n)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},Zd=function(){},eh=function(t,n,o,a){var c=t.memoizedProps;if(c!==a){t=n.stateNode,To(Qr.current);var d=null;switch(o){case"input":c=Ye(t,c),a=Ye(t,a),d=[];break;case"select":c=k({},c,{value:void 0}),a=k({},a,{value:void 0}),d=[];break;case"textarea":c=mn(t,c),a=mn(t,a),d=[];break;default:typeof c.onClick!="function"&&typeof a.onClick=="function"&&(t.onclick=jl)}Dt(o,a);var h;o=null;for(D in c)if(!a.hasOwnProperty(D)&&c.hasOwnProperty(D)&&c[D]!=null)if(D==="style"){var b=c[D];for(h in b)b.hasOwnProperty(h)&&(o||(o={}),o[h]="")}else D!=="dangerouslySetInnerHTML"&&D!=="children"&&D!=="suppressContentEditableWarning"&&D!=="suppressHydrationWarning"&&D!=="autoFocus"&&(u.hasOwnProperty(D)?d||(d=[]):(d=d||[]).push(D,null));for(D in a){var _=a[D];if(b=c!=null?c[D]:void 0,a.hasOwnProperty(D)&&_!==b&&(_!=null||b!=null))if(D==="style")if(b){for(h in b)!b.hasOwnProperty(h)||_&&_.hasOwnProperty(h)||(o||(o={}),o[h]="");for(h in _)_.hasOwnProperty(h)&&b[h]!==_[h]&&(o||(o={}),o[h]=_[h])}else o||(d||(d=[]),d.push(D,o)),o=_;else D==="dangerouslySetInnerHTML"?(_=_?_.__html:void 0,b=b?b.__html:void 0,_!=null&&b!==_&&(d=d||[]).push(D,_)):D==="children"?typeof _!="string"&&typeof _!="number"||(d=d||[]).push(D,""+_):D!=="suppressContentEditableWarning"&&D!=="suppressHydrationWarning"&&(u.hasOwnProperty(D)?(_!=null&&D==="onScroll"&&kt("scroll",t),d||b===_||(d=[])):(d=d||[]).push(D,_))}o&&(d=d||[]).push("style",o);var D=d;(n.updateQueue=D)&&(n.flags|=4)}},th=function(t,n,o,a){o!==a&&(n.flags|=4)};function xa(t,n){if(!Tt)switch(t.tailMode){case"hidden":n=t.tail;for(var o=null;n!==null;)n.alternate!==null&&(o=n),n=n.sibling;o===null?t.tail=null:o.sibling=null;break;case"collapsed":o=t.tail;for(var a=null;o!==null;)o.alternate!==null&&(a=o),o=o.sibling;a===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null}}function kn(t){var n=t.alternate!==null&&t.alternate.child===t.child,o=0,a=0;if(n)for(var c=t.child;c!==null;)o|=c.lanes|c.childLanes,a|=c.subtreeFlags&14680064,a|=c.flags&14680064,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)o|=c.lanes|c.childLanes,a|=c.subtreeFlags,a|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=a,t.childLanes=o,n}function gx(t,n,o){var a=n.pendingProps;switch(wd(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return kn(n),null;case 1:return Hn(n.type)&&kl(),kn(n),null;case 3:return a=n.stateNode,fi(),_t(Bn),_t(jn),Md(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Il(n)?n.flags|=4:t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Nr!==null&&(du(Nr),Nr=null))),Zd(t,n),kn(n),null;case 5:Ad(n);var c=To(pa.current);if(o=n.type,t!==null&&n.stateNode!=null)eh(t,n,o,a,c),t.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!a){if(n.stateNode===null)throw Error(i(166));return kn(n),null}if(t=To(Qr.current),Il(n)){a=n.stateNode,o=n.type;var d=n.memoizedProps;switch(a[Yr]=n,a[aa]=d,t=(n.mode&1)!==0,o){case"dialog":kt("cancel",a),kt("close",a);break;case"iframe":case"object":case"embed":kt("load",a);break;case"video":case"audio":for(c=0;c<sa.length;c++)kt(sa[c],a);break;case"source":kt("error",a);break;case"img":case"image":case"link":kt("error",a),kt("load",a);break;case"details":kt("toggle",a);break;case"input":Ke(a,d),kt("invalid",a);break;case"select":a._wrapperState={wasMultiple:!!d.multiple},kt("invalid",a);break;case"textarea":rt(a,d),kt("invalid",a)}Dt(o,d),c=null;for(var h in d)if(d.hasOwnProperty(h)){var b=d[h];h==="children"?typeof b=="string"?a.textContent!==b&&(d.suppressHydrationWarning!==!0&&Sl(a.textContent,b,t),c=["children",b]):typeof b=="number"&&a.textContent!==""+b&&(d.suppressHydrationWarning!==!0&&Sl(a.textContent,b,t),c=["children",""+b]):u.hasOwnProperty(h)&&b!=null&&h==="onScroll"&&kt("scroll",a)}switch(o){case"input":Ft(a),Zt(a,d,!0);break;case"textarea":Ft(a),_e(a);break;case"select":case"option":break;default:typeof d.onClick=="function"&&(a.onclick=jl)}a=c,n.updateQueue=a,a!==null&&(n.flags|=4)}else{h=c.nodeType===9?c:c.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Ve(o)),t==="http://www.w3.org/1999/xhtml"?o==="script"?(t=h.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof a.is=="string"?t=h.createElement(o,{is:a.is}):(t=h.createElement(o),o==="select"&&(h=t,a.multiple?h.multiple=!0:a.size&&(h.size=a.size))):t=h.createElementNS(t,o),t[Yr]=n,t[aa]=a,Zf(t,n,!1,!1),n.stateNode=t;e:{switch(h=Kn(o,a),o){case"dialog":kt("cancel",t),kt("close",t),c=a;break;case"iframe":case"object":case"embed":kt("load",t),c=a;break;case"video":case"audio":for(c=0;c<sa.length;c++)kt(sa[c],t);c=a;break;case"source":kt("error",t),c=a;break;case"img":case"image":case"link":kt("error",t),kt("load",t),c=a;break;case"details":kt("toggle",t),c=a;break;case"input":Ke(t,a),c=Ye(t,a),kt("invalid",t);break;case"option":c=a;break;case"select":t._wrapperState={wasMultiple:!!a.multiple},c=k({},a,{value:void 0}),kt("invalid",t);break;case"textarea":rt(t,a),c=mn(t,a),kt("invalid",t);break;default:c=a}Dt(o,c),b=c;for(d in b)if(b.hasOwnProperty(d)){var _=b[d];d==="style"?en(t,_):d==="dangerouslySetInnerHTML"?(_=_?_.__html:void 0,_!=null&&Ct(t,_)):d==="children"?typeof _=="string"?(o!=="textarea"||_!=="")&&ht(t,_):typeof _=="number"&&ht(t,""+_):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(u.hasOwnProperty(d)?_!=null&&d==="onScroll"&&kt("scroll",t):_!=null&&I(t,d,_,h))}switch(o){case"input":Ft(t),Zt(t,a,!1);break;case"textarea":Ft(t),_e(t);break;case"option":a.value!=null&&t.setAttribute("value",""+fe(a.value));break;case"select":t.multiple=!!a.multiple,d=a.value,d!=null?jt(t,!!a.multiple,d,!1):a.defaultValue!=null&&jt(t,!!a.multiple,a.defaultValue,!0);break;default:typeof c.onClick=="function"&&(t.onclick=jl)}switch(o){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}}a&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return kn(n),null;case 6:if(t&&n.stateNode!=null)th(t,n,t.memoizedProps,a);else{if(typeof a!="string"&&n.stateNode===null)throw Error(i(166));if(o=To(pa.current),To(Qr.current),Il(n)){if(a=n.stateNode,o=n.memoizedProps,a[Yr]=n,(d=a.nodeValue!==o)&&(t=Zn,t!==null))switch(t.tag){case 3:Sl(a.nodeValue,o,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Sl(a.nodeValue,o,(t.mode&1)!==0)}d&&(n.flags|=4)}else a=(o.nodeType===9?o:o.ownerDocument).createTextNode(a),a[Yr]=n,n.stateNode=a}return kn(n),null;case 13:if(_t(Lt),a=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Tt&&er!==null&&(n.mode&1)!==0&&(n.flags&128)===0)rf(),ci(),n.flags|=98560,d=!1;else if(d=Il(n),a!==null&&a.dehydrated!==null){if(t===null){if(!d)throw Error(i(318));if(d=n.memoizedState,d=d!==null?d.dehydrated:null,!d)throw Error(i(317));d[Yr]=n}else ci(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;kn(n),d=!1}else Nr!==null&&(du(Nr),Nr=null),d=!0;if(!d)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=o,n):(a=a!==null,a!==(t!==null&&t.memoizedState!==null)&&a&&(n.child.flags|=8192,(n.mode&1)!==0&&(t===null||(Lt.current&1)!==0?on===0&&(on=3):fu())),n.updateQueue!==null&&(n.flags|=4),kn(n),null);case 4:return fi(),Zd(t,n),t===null&&oa(n.stateNode.containerInfo),kn(n),null;case 10:return Ed(n.type._context),kn(n),null;case 17:return Hn(n.type)&&kl(),kn(n),null;case 19:if(_t(Lt),d=n.memoizedState,d===null)return kn(n),null;if(a=(n.flags&128)!==0,h=d.rendering,h===null)if(a)xa(d,!1);else{if(on!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(h=Ll(t),h!==null){for(n.flags|=128,xa(d,!1),a=h.updateQueue,a!==null&&(n.updateQueue=a,n.flags|=4),n.subtreeFlags=0,a=o,o=n.child;o!==null;)d=o,t=a,d.flags&=14680066,h=d.alternate,h===null?(d.childLanes=0,d.lanes=t,d.child=null,d.subtreeFlags=0,d.memoizedProps=null,d.memoizedState=null,d.updateQueue=null,d.dependencies=null,d.stateNode=null):(d.childLanes=h.childLanes,d.lanes=h.lanes,d.child=h.child,d.subtreeFlags=0,d.deletions=null,d.memoizedProps=h.memoizedProps,d.memoizedState=h.memoizedState,d.updateQueue=h.updateQueue,d.type=h.type,t=h.dependencies,d.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),o=o.sibling;return St(Lt,Lt.current&1|2),n.child}t=t.sibling}d.tail!==null&&mt()>xi&&(n.flags|=128,a=!0,xa(d,!1),n.lanes=4194304)}else{if(!a)if(t=Ll(h),t!==null){if(n.flags|=128,a=!0,o=t.updateQueue,o!==null&&(n.updateQueue=o,n.flags|=4),xa(d,!0),d.tail===null&&d.tailMode==="hidden"&&!h.alternate&&!Tt)return kn(n),null}else 2*mt()-d.renderingStartTime>xi&&o!==1073741824&&(n.flags|=128,a=!0,xa(d,!1),n.lanes=4194304);d.isBackwards?(h.sibling=n.child,n.child=h):(o=d.last,o!==null?o.sibling=h:n.child=h,d.last=h)}return d.tail!==null?(n=d.tail,d.rendering=n,d.tail=n.sibling,d.renderingStartTime=mt(),n.sibling=null,o=Lt.current,St(Lt,a?o&1|2:o&1),n):(kn(n),null);case 22:case 23:return pu(),a=n.memoizedState!==null,t!==null&&t.memoizedState!==null!==a&&(n.flags|=8192),a&&(n.mode&1)!==0?(tr&1073741824)!==0&&(kn(n),n.subtreeFlags&6&&(n.flags|=8192)):kn(n),null;case 24:return null;case 25:return null}throw Error(i(156,n.tag))}function xx(t,n){switch(wd(n),n.tag){case 1:return Hn(n.type)&&kl(),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return fi(),_t(Bn),_t(jn),Md(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 5:return Ad(n),null;case 13:if(_t(Lt),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(i(340));ci()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return _t(Lt),null;case 4:return fi(),null;case 10:return Ed(n.type._context),null;case 22:case 23:return pu(),null;case 24:return null;default:return null}}var Vl=!1,_n=!1,yx=typeof WeakSet=="function"?WeakSet:Set,ke=null;function mi(t,n){var o=t.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(a){Bt(t,n,a)}else o.current=null}function eu(t,n,o){try{o()}catch(a){Bt(t,n,a)}}var nh=!1;function bx(t,n){if(pd=In,t=ra(),ti(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var a=o.getSelection&&o.getSelection();if(a&&a.rangeCount!==0){o=a.anchorNode;var c=a.anchorOffset,d=a.focusNode;a=a.focusOffset;try{o.nodeType,d.nodeType}catch{o=null;break e}var h=0,b=-1,_=-1,D=0,ne=0,se=t,te=null;t:for(;;){for(var Se;se!==o||c!==0&&se.nodeType!==3||(b=h+c),se!==d||a!==0&&se.nodeType!==3||(_=h+a),se.nodeType===3&&(h+=se.nodeValue.length),(Se=se.firstChild)!==null;)te=se,se=Se;for(;;){if(se===t)break t;if(te===o&&++D===c&&(b=h),te===d&&++ne===a&&(_=h),(Se=se.nextSibling)!==null)break;se=te,te=se.parentNode}se=Se}o=b===-1||_===-1?null:{start:b,end:_}}else o=null}o=o||{start:0,end:0}}else o=null;for(fd={focusedElem:t,selectionRange:o},In=!1,ke=n;ke!==null;)if(n=ke,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,ke=t;else for(;ke!==null;){n=ke;try{var Ce=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(Ce!==null){var $e=Ce.memoizedProps,Vt=Ce.memoizedState,R=n.stateNode,$=R.getSnapshotBeforeUpdate(n.elementType===n.type?$e:kr(n.type,$e),Vt);R.__reactInternalSnapshotBeforeUpdate=$}break;case 3:var z=n.stateNode.containerInfo;z.nodeType===1?z.textContent="":z.nodeType===9&&z.documentElement&&z.removeChild(z.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(i(163))}}catch(pe){Bt(n,n.return,pe)}if(t=n.sibling,t!==null){t.return=n.return,ke=t;break}ke=n.return}return Ce=nh,nh=!1,Ce}function ya(t,n,o){var a=n.updateQueue;if(a=a!==null?a.lastEffect:null,a!==null){var c=a=a.next;do{if((c.tag&t)===t){var d=c.destroy;c.destroy=void 0,d!==void 0&&eu(n,o,d)}c=c.next}while(c!==a)}}function Gl(t,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var o=n=n.next;do{if((o.tag&t)===t){var a=o.create;o.destroy=a()}o=o.next}while(o!==n)}}function tu(t){var n=t.ref;if(n!==null){var o=t.stateNode;switch(t.tag){case 5:t=o;break;default:t=o}typeof n=="function"?n(t):n.current=t}}function rh(t){var n=t.alternate;n!==null&&(t.alternate=null,rh(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&(delete n[Yr],delete n[aa],delete n[xd],delete n[tx],delete n[nx])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function sh(t){return t.tag===5||t.tag===3||t.tag===4}function oh(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||sh(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function nu(t,n,o){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?o.nodeType===8?o.parentNode.insertBefore(t,n):o.insertBefore(t,n):(o.nodeType===8?(n=o.parentNode,n.insertBefore(t,o)):(n=o,n.appendChild(t)),o=o._reactRootContainer,o!=null||n.onclick!==null||(n.onclick=jl));else if(a!==4&&(t=t.child,t!==null))for(nu(t,n,o),t=t.sibling;t!==null;)nu(t,n,o),t=t.sibling}function ru(t,n,o){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?o.insertBefore(t,n):o.appendChild(t);else if(a!==4&&(t=t.child,t!==null))for(ru(t,n,o),t=t.sibling;t!==null;)ru(t,n,o),t=t.sibling}var bn=null,_r=!1;function eo(t,n,o){for(o=o.child;o!==null;)ih(t,n,o),o=o.sibling}function ih(t,n,o){if(gn&&typeof gn.onCommitFiberUnmount=="function")try{gn.onCommitFiberUnmount(Br,o)}catch{}switch(o.tag){case 5:_n||mi(o,n);case 6:var a=bn,c=_r;bn=null,eo(t,n,o),bn=a,_r=c,bn!==null&&(_r?(t=bn,o=o.stateNode,t.nodeType===8?t.parentNode.removeChild(o):t.removeChild(o)):bn.removeChild(o.stateNode));break;case 18:bn!==null&&(_r?(t=bn,o=o.stateNode,t.nodeType===8?gd(t.parentNode,o):t.nodeType===1&&gd(t,o),Nt(t)):gd(bn,o.stateNode));break;case 4:a=bn,c=_r,bn=o.stateNode.containerInfo,_r=!0,eo(t,n,o),bn=a,_r=c;break;case 0:case 11:case 14:case 15:if(!_n&&(a=o.updateQueue,a!==null&&(a=a.lastEffect,a!==null))){c=a=a.next;do{var d=c,h=d.destroy;d=d.tag,h!==void 0&&((d&2)!==0||(d&4)!==0)&&eu(o,n,h),c=c.next}while(c!==a)}eo(t,n,o);break;case 1:if(!_n&&(mi(o,n),a=o.stateNode,typeof a.componentWillUnmount=="function"))try{a.props=o.memoizedProps,a.state=o.memoizedState,a.componentWillUnmount()}catch(b){Bt(o,n,b)}eo(t,n,o);break;case 21:eo(t,n,o);break;case 22:o.mode&1?(_n=(a=_n)||o.memoizedState!==null,eo(t,n,o),_n=a):eo(t,n,o);break;default:eo(t,n,o)}}function ah(t){var n=t.updateQueue;if(n!==null){t.updateQueue=null;var o=t.stateNode;o===null&&(o=t.stateNode=new yx),n.forEach(function(a){var c=Cx.bind(null,t,a);o.has(a)||(o.add(a),a.then(c,c))})}}function Er(t,n){var o=n.deletions;if(o!==null)for(var a=0;a<o.length;a++){var c=o[a];try{var d=t,h=n,b=h;e:for(;b!==null;){switch(b.tag){case 5:bn=b.stateNode,_r=!1;break e;case 3:bn=b.stateNode.containerInfo,_r=!0;break e;case 4:bn=b.stateNode.containerInfo,_r=!0;break e}b=b.return}if(bn===null)throw Error(i(160));ih(d,h,c),bn=null,_r=!1;var _=c.alternate;_!==null&&(_.return=null),c.return=null}catch(D){Bt(c,n,D)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)lh(n,t),n=n.sibling}function lh(t,n){var o=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Er(n,t),Jr(t),a&4){try{ya(3,t,t.return),Gl(3,t)}catch($e){Bt(t,t.return,$e)}try{ya(5,t,t.return)}catch($e){Bt(t,t.return,$e)}}break;case 1:Er(n,t),Jr(t),a&512&&o!==null&&mi(o,o.return);break;case 5:if(Er(n,t),Jr(t),a&512&&o!==null&&mi(o,o.return),t.flags&32){var c=t.stateNode;try{ht(c,"")}catch($e){Bt(t,t.return,$e)}}if(a&4&&(c=t.stateNode,c!=null)){var d=t.memoizedProps,h=o!==null?o.memoizedProps:d,b=t.type,_=t.updateQueue;if(t.updateQueue=null,_!==null)try{b==="input"&&d.type==="radio"&&d.name!=null&&Je(c,d),Kn(b,h);var D=Kn(b,d);for(h=0;h<_.length;h+=2){var ne=_[h],se=_[h+1];ne==="style"?en(c,se):ne==="dangerouslySetInnerHTML"?Ct(c,se):ne==="children"?ht(c,se):I(c,ne,se,D)}switch(b){case"input":Ue(c,d);break;case"textarea":A(c,d);break;case"select":var te=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!d.multiple;var Se=d.value;Se!=null?jt(c,!!d.multiple,Se,!1):te!==!!d.multiple&&(d.defaultValue!=null?jt(c,!!d.multiple,d.defaultValue,!0):jt(c,!!d.multiple,d.multiple?[]:"",!1))}c[aa]=d}catch($e){Bt(t,t.return,$e)}}break;case 6:if(Er(n,t),Jr(t),a&4){if(t.stateNode===null)throw Error(i(162));c=t.stateNode,d=t.memoizedProps;try{c.nodeValue=d}catch($e){Bt(t,t.return,$e)}}break;case 3:if(Er(n,t),Jr(t),a&4&&o!==null&&o.memoizedState.isDehydrated)try{Nt(n.containerInfo)}catch($e){Bt(t,t.return,$e)}break;case 4:Er(n,t),Jr(t);break;case 13:Er(n,t),Jr(t),c=t.child,c.flags&8192&&(d=c.memoizedState!==null,c.stateNode.isHidden=d,!d||c.alternate!==null&&c.alternate.memoizedState!==null||(iu=mt())),a&4&&ah(t);break;case 22:if(ne=o!==null&&o.memoizedState!==null,t.mode&1?(_n=(D=_n)||ne,Er(n,t),_n=D):Er(n,t),Jr(t),a&8192){if(D=t.memoizedState!==null,(t.stateNode.isHidden=D)&&!ne&&(t.mode&1)!==0)for(ke=t,ne=t.child;ne!==null;){for(se=ke=ne;ke!==null;){switch(te=ke,Se=te.child,te.tag){case 0:case 11:case 14:case 15:ya(4,te,te.return);break;case 1:mi(te,te.return);var Ce=te.stateNode;if(typeof Ce.componentWillUnmount=="function"){a=te,o=te.return;try{n=a,Ce.props=n.memoizedProps,Ce.state=n.memoizedState,Ce.componentWillUnmount()}catch($e){Bt(a,o,$e)}}break;case 5:mi(te,te.return);break;case 22:if(te.memoizedState!==null){uh(se);continue}}Se!==null?(Se.return=te,ke=Se):uh(se)}ne=ne.sibling}e:for(ne=null,se=t;;){if(se.tag===5){if(ne===null){ne=se;try{c=se.stateNode,D?(d=c.style,typeof d.setProperty=="function"?d.setProperty("display","none","important"):d.display="none"):(b=se.stateNode,_=se.memoizedProps.style,h=_!=null&&_.hasOwnProperty("display")?_.display:null,b.style.display=Ut("display",h))}catch($e){Bt(t,t.return,$e)}}}else if(se.tag===6){if(ne===null)try{se.stateNode.nodeValue=D?"":se.memoizedProps}catch($e){Bt(t,t.return,$e)}}else if((se.tag!==22&&se.tag!==23||se.memoizedState===null||se===t)&&se.child!==null){se.child.return=se,se=se.child;continue}if(se===t)break e;for(;se.sibling===null;){if(se.return===null||se.return===t)break e;ne===se&&(ne=null),se=se.return}ne===se&&(ne=null),se.sibling.return=se.return,se=se.sibling}}break;case 19:Er(n,t),Jr(t),a&4&&ah(t);break;case 21:break;default:Er(n,t),Jr(t)}}function Jr(t){var n=t.flags;if(n&2){try{e:{for(var o=t.return;o!==null;){if(sh(o)){var a=o;break e}o=o.return}throw Error(i(160))}switch(a.tag){case 5:var c=a.stateNode;a.flags&32&&(ht(c,""),a.flags&=-33);var d=oh(t);ru(t,d,c);break;case 3:case 4:var h=a.stateNode.containerInfo,b=oh(t);nu(t,b,h);break;default:throw Error(i(161))}}catch(_){Bt(t,t.return,_)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function vx(t,n,o){ke=t,ch(t)}function ch(t,n,o){for(var a=(t.mode&1)!==0;ke!==null;){var c=ke,d=c.child;if(c.tag===22&&a){var h=c.memoizedState!==null||Vl;if(!h){var b=c.alternate,_=b!==null&&b.memoizedState!==null||_n;b=Vl;var D=_n;if(Vl=h,(_n=_)&&!D)for(ke=c;ke!==null;)h=ke,_=h.child,h.tag===22&&h.memoizedState!==null?ph(c):_!==null?(_.return=h,ke=_):ph(c);for(;d!==null;)ke=d,ch(d),d=d.sibling;ke=c,Vl=b,_n=D}dh(t)}else(c.subtreeFlags&8772)!==0&&d!==null?(d.return=c,ke=d):dh(t)}}function dh(t){for(;ke!==null;){var n=ke;if((n.flags&8772)!==0){var o=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:_n||Gl(5,n);break;case 1:var a=n.stateNode;if(n.flags&4&&!_n)if(o===null)a.componentDidMount();else{var c=n.elementType===n.type?o.memoizedProps:kr(n.type,o.memoizedProps);a.componentDidUpdate(c,o.memoizedState,a.__reactInternalSnapshotBeforeUpdate)}var d=n.updateQueue;d!==null&&uf(n,d,a);break;case 3:var h=n.updateQueue;if(h!==null){if(o=null,n.child!==null)switch(n.child.tag){case 5:o=n.child.stateNode;break;case 1:o=n.child.stateNode}uf(n,h,o)}break;case 5:var b=n.stateNode;if(o===null&&n.flags&4){o=b;var _=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":_.autoFocus&&o.focus();break;case"img":_.src&&(o.src=_.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var D=n.alternate;if(D!==null){var ne=D.memoizedState;if(ne!==null){var se=ne.dehydrated;se!==null&&Nt(se)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(i(163))}_n||n.flags&512&&tu(n)}catch(te){Bt(n,n.return,te)}}if(n===t){ke=null;break}if(o=n.sibling,o!==null){o.return=n.return,ke=o;break}ke=n.return}}function uh(t){for(;ke!==null;){var n=ke;if(n===t){ke=null;break}var o=n.sibling;if(o!==null){o.return=n.return,ke=o;break}ke=n.return}}function ph(t){for(;ke!==null;){var n=ke;try{switch(n.tag){case 0:case 11:case 15:var o=n.return;try{Gl(4,n)}catch(_){Bt(n,o,_)}break;case 1:var a=n.stateNode;if(typeof a.componentDidMount=="function"){var c=n.return;try{a.componentDidMount()}catch(_){Bt(n,c,_)}}var d=n.return;try{tu(n)}catch(_){Bt(n,d,_)}break;case 5:var h=n.return;try{tu(n)}catch(_){Bt(n,h,_)}}}catch(_){Bt(n,n.return,_)}if(n===t){ke=null;break}var b=n.sibling;if(b!==null){b.return=n.return,ke=b;break}ke=n.return}}var wx=Math.ceil,ql=V.ReactCurrentDispatcher,su=V.ReactCurrentOwner,pr=V.ReactCurrentBatchConfig,dt=0,pn=null,Qt=null,vn=0,tr=0,gi=Ys(0),on=0,ba=null,Po=0,Kl=0,ou=0,va=null,Wn=null,iu=0,xi=1/0,Es=null,Yl=!1,au=null,to=null,Ql=!1,no=null,Xl=0,wa=0,lu=null,Jl=-1,Zl=0;function An(){return(dt&6)!==0?mt():Jl!==-1?Jl:Jl=mt()}function ro(t){return(t.mode&1)===0?1:(dt&2)!==0&&vn!==0?vn&-vn:sx.transition!==null?(Zl===0&&(Zl=jr()),Zl):(t=Ze,t!==0||(t=window.event,t=t===void 0?16:Wt(t.type)),t)}function Cr(t,n,o,a){if(50<wa)throw wa=0,lu=null,Error(i(185));tn(t,o,a),((dt&2)===0||t!==pn)&&(t===pn&&((dt&2)===0&&(Kl|=o),on===4&&so(t,vn)),Vn(t,a),o===1&&dt===0&&(n.mode&1)===0&&(xi=mt()+500,El&&Xs()))}function Vn(t,n){var o=t.callbackNode;zi(t,n);var a=Os(t,t===pn?vn:0);if(a===0)o!==null&&cn(o),t.callbackNode=null,t.callbackPriority=0;else if(n=a&-a,t.callbackPriority!==n){if(o!=null&&cn(o),n===1)t.tag===0?rx(hh.bind(null,t)):Jp(hh.bind(null,t)),Zg(function(){(dt&6)===0&&Xs()}),o=null;else{switch(Vr(a)){case 1:o=ls;break;case 4:o=wr;break;case 16:o=Dr;break;case 536870912:o=Ps;break;default:o=Dr}o=Sh(o,fh.bind(null,t))}t.callbackPriority=n,t.callbackNode=o}}function fh(t,n){if(Jl=-1,Zl=0,(dt&6)!==0)throw Error(i(327));var o=t.callbackNode;if(yi()&&t.callbackNode!==o)return null;var a=Os(t,t===pn?vn:0);if(a===0)return null;if((a&30)!==0||(a&t.expiredLanes)!==0||n)n=ec(t,a);else{n=a;var c=dt;dt|=2;var d=gh();(pn!==t||vn!==n)&&(Es=null,xi=mt()+500,zo(t,n));do try{Nx();break}catch(b){mh(t,b)}while(!0);_d(),ql.current=d,dt=c,Qt!==null?n=0:(pn=null,vn=0,n=on)}if(n!==0){if(n===2&&(c=Hr(t),c!==0&&(a=c,n=cu(t,c))),n===1)throw o=ba,zo(t,0),so(t,a),Vn(t,mt()),o;if(n===6)so(t,a);else{if(c=t.current.alternate,(a&30)===0&&!Sx(c)&&(n=ec(t,a),n===2&&(d=Hr(t),d!==0&&(a=d,n=cu(t,d))),n===1))throw o=ba,zo(t,0),so(t,a),Vn(t,mt()),o;switch(t.finishedWork=c,t.finishedLanes=a,n){case 0:case 1:throw Error(i(345));case 2:Oo(t,Wn,Es);break;case 3:if(so(t,a),(a&130023424)===a&&(n=iu+500-mt(),10<n)){if(Os(t,0)!==0)break;if(c=t.suspendedLanes,(c&a)!==a){An(),t.pingedLanes|=t.suspendedLanes&c;break}t.timeoutHandle=md(Oo.bind(null,t,Wn,Es),n);break}Oo(t,Wn,Es);break;case 4:if(so(t,a),(a&4194240)===a)break;for(n=t.eventTimes,c=-1;0<a;){var h=31-Kt(a);d=1<<h,h=n[h],h>c&&(c=h),a&=~d}if(a=c,a=mt()-a,a=(120>a?120:480>a?480:1080>a?1080:1920>a?1920:3e3>a?3e3:4320>a?4320:1960*wx(a/1960))-a,10<a){t.timeoutHandle=md(Oo.bind(null,t,Wn,Es),a);break}Oo(t,Wn,Es);break;case 5:Oo(t,Wn,Es);break;default:throw Error(i(329))}}}return Vn(t,mt()),t.callbackNode===o?fh.bind(null,t):null}function cu(t,n){var o=va;return t.current.memoizedState.isDehydrated&&(zo(t,n).flags|=256),t=ec(t,n),t!==2&&(n=Wn,Wn=o,n!==null&&du(n)),t}function du(t){Wn===null?Wn=t:Wn.push.apply(Wn,t)}function Sx(t){for(var n=t;;){if(n.flags&16384){var o=n.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var a=0;a<o.length;a++){var c=o[a],d=c.getSnapshot;c=c.value;try{if(!Dn(d(),c))return!1}catch{return!1}}}if(o=n.child,n.subtreeFlags&16384&&o!==null)o.return=n,n=o;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function so(t,n){for(n&=~ou,n&=~Kl,t.suspendedLanes|=n,t.pingedLanes&=~n,t=t.expirationTimes;0<n;){var o=31-Kt(n),a=1<<o;t[o]=-1,n&=~a}}function hh(t){if((dt&6)!==0)throw Error(i(327));yi();var n=Os(t,0);if((n&1)===0)return Vn(t,mt()),null;var o=ec(t,n);if(t.tag!==0&&o===2){var a=Hr(t);a!==0&&(n=a,o=cu(t,a))}if(o===1)throw o=ba,zo(t,0),so(t,n),Vn(t,mt()),o;if(o===6)throw Error(i(345));return t.finishedWork=t.current.alternate,t.finishedLanes=n,Oo(t,Wn,Es),Vn(t,mt()),null}function uu(t,n){var o=dt;dt|=1;try{return t(n)}finally{dt=o,dt===0&&(xi=mt()+500,El&&Xs())}}function Lo(t){no!==null&&no.tag===0&&(dt&6)===0&&yi();var n=dt;dt|=1;var o=pr.transition,a=Ze;try{if(pr.transition=null,Ze=1,t)return t()}finally{Ze=a,pr.transition=o,dt=n,(dt&6)===0&&Xs()}}function pu(){tr=gi.current,_t(gi)}function zo(t,n){t.finishedWork=null,t.finishedLanes=0;var o=t.timeoutHandle;if(o!==-1&&(t.timeoutHandle=-1,Jg(o)),Qt!==null)for(o=Qt.return;o!==null;){var a=o;switch(wd(a),a.tag){case 1:a=a.type.childContextTypes,a!=null&&kl();break;case 3:fi(),_t(Bn),_t(jn),Md();break;case 5:Ad(a);break;case 4:fi();break;case 13:_t(Lt);break;case 19:_t(Lt);break;case 10:Ed(a.type._context);break;case 22:case 23:pu()}o=o.return}if(pn=t,Qt=t=oo(t.current,null),vn=tr=n,on=0,ba=null,ou=Kl=Po=0,Wn=va=null,Ao!==null){for(n=0;n<Ao.length;n++)if(o=Ao[n],a=o.interleaved,a!==null){o.interleaved=null;var c=a.next,d=o.pending;if(d!==null){var h=d.next;d.next=c,a.next=h}o.pending=a}Ao=null}return t}function mh(t,n){do{var o=Qt;try{if(_d(),zl.current=Bl,Ol){for(var a=zt.memoizedState;a!==null;){var c=a.queue;c!==null&&(c.pending=null),a=a.next}Ol=!1}if(Mo=0,un=sn=zt=null,fa=!1,ha=0,su.current=null,o===null||o.return===null){on=1,ba=n,Qt=null;break}e:{var d=t,h=o.return,b=o,_=n;if(n=vn,b.flags|=32768,_!==null&&typeof _=="object"&&typeof _.then=="function"){var D=_,ne=b,se=ne.tag;if((ne.mode&1)===0&&(se===0||se===11||se===15)){var te=ne.alternate;te?(ne.updateQueue=te.updateQueue,ne.memoizedState=te.memoizedState,ne.lanes=te.lanes):(ne.updateQueue=null,ne.memoizedState=null)}var Se=Df(h);if(Se!==null){Se.flags&=-257,Bf(Se,h,b,d,n),Se.mode&1&&Ff(d,D,n),n=Se,_=D;var Ce=n.updateQueue;if(Ce===null){var $e=new Set;$e.add(_),n.updateQueue=$e}else Ce.add(_);break e}else{if((n&1)===0){Ff(d,D,n),fu();break e}_=Error(i(426))}}else if(Tt&&b.mode&1){var Vt=Df(h);if(Vt!==null){(Vt.flags&65536)===0&&(Vt.flags|=256),Bf(Vt,h,b,d,n),Nd(hi(_,b));break e}}d=_=hi(_,b),on!==4&&(on=2),va===null?va=[d]:va.push(d),d=h;do{switch(d.tag){case 3:d.flags|=65536,n&=-n,d.lanes|=n;var R=zf(d,_,n);df(d,R);break e;case 1:b=_;var $=d.type,z=d.stateNode;if((d.flags&128)===0&&(typeof $.getDerivedStateFromError=="function"||z!==null&&typeof z.componentDidCatch=="function"&&(to===null||!to.has(z)))){d.flags|=65536,n&=-n,d.lanes|=n;var pe=Of(d,b,n);df(d,pe);break e}}d=d.return}while(d!==null)}yh(o)}catch(Re){n=Re,Qt===o&&o!==null&&(Qt=o=o.return);continue}break}while(!0)}function gh(){var t=ql.current;return ql.current=Bl,t===null?Bl:t}function fu(){(on===0||on===3||on===2)&&(on=4),pn===null||(Po&268435455)===0&&(Kl&268435455)===0||so(pn,vn)}function ec(t,n){var o=dt;dt|=2;var a=gh();(pn!==t||vn!==n)&&(Es=null,zo(t,n));do try{jx();break}catch(c){mh(t,c)}while(!0);if(_d(),dt=o,ql.current=a,Qt!==null)throw Error(i(261));return pn=null,vn=0,on}function jx(){for(;Qt!==null;)xh(Qt)}function Nx(){for(;Qt!==null&&!as();)xh(Qt)}function xh(t){var n=wh(t.alternate,t,tr);t.memoizedProps=t.pendingProps,n===null?yh(t):Qt=n,su.current=null}function yh(t){var n=t;do{var o=n.alternate;if(t=n.return,(n.flags&32768)===0){if(o=gx(o,n,tr),o!==null){Qt=o;return}}else{if(o=xx(o,n),o!==null){o.flags&=32767,Qt=o;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{on=6,Qt=null;return}}if(n=n.sibling,n!==null){Qt=n;return}Qt=n=t}while(n!==null);on===0&&(on=5)}function Oo(t,n,o){var a=Ze,c=pr.transition;try{pr.transition=null,Ze=1,kx(t,n,o,a)}finally{pr.transition=c,Ze=a}return null}function kx(t,n,o,a){do yi();while(no!==null);if((dt&6)!==0)throw Error(i(327));o=t.finishedWork;var c=t.finishedLanes;if(o===null)return null;if(t.finishedWork=null,t.finishedLanes=0,o===t.current)throw Error(i(177));t.callbackNode=null,t.callbackPriority=0;var d=o.lanes|o.childLanes;if(yo(t,d),t===pn&&(Qt=pn=null,vn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||Ql||(Ql=!0,Sh(Dr,function(){return yi(),null})),d=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||d){d=pr.transition,pr.transition=null;var h=Ze;Ze=1;var b=dt;dt|=4,su.current=null,bx(t,o),lh(o,t),xl(fd),In=!!pd,fd=pd=null,t.current=o,vx(o),Fr(),dt=b,Ze=h,pr.transition=d}else t.current=o;if(Ql&&(Ql=!1,no=t,Xl=c),d=t.pendingLanes,d===0&&(to=null),xo(o.stateNode),Vn(t,mt()),n!==null)for(a=t.onRecoverableError,o=0;o<n.length;o++)c=n[o],a(c.value,{componentStack:c.stack,digest:c.digest});if(Yl)throw Yl=!1,t=au,au=null,t;return(Xl&1)!==0&&t.tag!==0&&yi(),d=t.pendingLanes,(d&1)!==0?t===lu?wa++:(wa=0,lu=t):wa=0,Xs(),null}function yi(){if(no!==null){var t=Vr(Xl),n=pr.transition,o=Ze;try{if(pr.transition=null,Ze=16>t?16:t,no===null)var a=!1;else{if(t=no,no=null,Xl=0,(dt&6)!==0)throw Error(i(331));var c=dt;for(dt|=4,ke=t.current;ke!==null;){var d=ke,h=d.child;if((ke.flags&16)!==0){var b=d.deletions;if(b!==null){for(var _=0;_<b.length;_++){var D=b[_];for(ke=D;ke!==null;){var ne=ke;switch(ne.tag){case 0:case 11:case 15:ya(8,ne,d)}var se=ne.child;if(se!==null)se.return=ne,ke=se;else for(;ke!==null;){ne=ke;var te=ne.sibling,Se=ne.return;if(rh(ne),ne===D){ke=null;break}if(te!==null){te.return=Se,ke=te;break}ke=Se}}}var Ce=d.alternate;if(Ce!==null){var $e=Ce.child;if($e!==null){Ce.child=null;do{var Vt=$e.sibling;$e.sibling=null,$e=Vt}while($e!==null)}}ke=d}}if((d.subtreeFlags&2064)!==0&&h!==null)h.return=d,ke=h;else e:for(;ke!==null;){if(d=ke,(d.flags&2048)!==0)switch(d.tag){case 0:case 11:case 15:ya(9,d,d.return)}var R=d.sibling;if(R!==null){R.return=d.return,ke=R;break e}ke=d.return}}var $=t.current;for(ke=$;ke!==null;){h=ke;var z=h.child;if((h.subtreeFlags&2064)!==0&&z!==null)z.return=h,ke=z;else e:for(h=$;ke!==null;){if(b=ke,(b.flags&2048)!==0)try{switch(b.tag){case 0:case 11:case 15:Gl(9,b)}}catch(Re){Bt(b,b.return,Re)}if(b===h){ke=null;break e}var pe=b.sibling;if(pe!==null){pe.return=b.return,ke=pe;break e}ke=b.return}}if(dt=c,Xs(),gn&&typeof gn.onPostCommitFiberRoot=="function")try{gn.onPostCommitFiberRoot(Br,t)}catch{}a=!0}return a}finally{Ze=o,pr.transition=n}}return!1}function bh(t,n,o){n=hi(o,n),n=zf(t,n,1),t=Zs(t,n,1),n=An(),t!==null&&(tn(t,1,n),Vn(t,n))}function Bt(t,n,o){if(t.tag===3)bh(t,t,o);else for(;n!==null;){if(n.tag===3){bh(n,t,o);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(to===null||!to.has(a))){t=hi(o,t),t=Of(n,t,1),n=Zs(n,t,1),t=An(),n!==null&&(tn(n,1,t),Vn(n,t));break}}n=n.return}}function _x(t,n,o){var a=t.pingCache;a!==null&&a.delete(n),n=An(),t.pingedLanes|=t.suspendedLanes&o,pn===t&&(vn&o)===o&&(on===4||on===3&&(vn&130023424)===vn&&500>mt()-iu?zo(t,0):ou|=o),Vn(t,n)}function vh(t,n){n===0&&((t.mode&1)===0?n=1:(n=cs,cs<<=1,(cs&130023424)===0&&(cs=4194304)));var o=An();t=Ns(t,n),t!==null&&(tn(t,n,o),Vn(t,o))}function Ex(t){var n=t.memoizedState,o=0;n!==null&&(o=n.retryLane),vh(t,o)}function Cx(t,n){var o=0;switch(t.tag){case 13:var a=t.stateNode,c=t.memoizedState;c!==null&&(o=c.retryLane);break;case 19:a=t.stateNode;break;default:throw Error(i(314))}a!==null&&a.delete(n),vh(t,o)}var wh;wh=function(t,n,o){if(t!==null)if(t.memoizedProps!==n.pendingProps||Bn.current)Un=!0;else{if((t.lanes&o)===0&&(n.flags&128)===0)return Un=!1,mx(t,n,o);Un=(t.flags&131072)!==0}else Un=!1,Tt&&(n.flags&1048576)!==0&&Zp(n,$l,n.index);switch(n.lanes=0,n.tag){case 2:var a=n.type;Wl(t,n),t=n.pendingProps;var c=ii(n,jn.current);pi(n,o),c=zd(null,n,a,t,c,o);var d=Od();return n.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,Hn(a)?(d=!0,_l(n)):d=!1,n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,Id(n),c.updater=Hl,n.stateNode=c,c._reactInternals=n,Wd(n,a,t,o),n=Kd(null,n,a,!0,d,o)):(n.tag=0,Tt&&d&&vd(n),Rn(null,n,c,o),n=n.child),n;case 16:a=n.elementType;e:{switch(Wl(t,n),t=n.pendingProps,c=a._init,a=c(a._payload),n.type=a,c=n.tag=Ix(a),t=kr(a,t),c){case 0:n=qd(null,n,a,t,o);break e;case 1:n=qf(null,n,a,t,o);break e;case 11:n=Hf(null,n,a,t,o);break e;case 14:n=Uf(null,n,a,kr(a.type,t),o);break e}throw Error(i(306,a,""))}return n;case 0:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:kr(a,c),qd(t,n,a,c,o);case 1:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:kr(a,c),qf(t,n,a,c,o);case 3:e:{if(Kf(n),t===null)throw Error(i(387));a=n.pendingProps,d=n.memoizedState,c=d.element,cf(t,n),Pl(n,a,null,o);var h=n.memoizedState;if(a=h.element,d.isDehydrated)if(d={element:a,isDehydrated:!1,cache:h.cache,pendingSuspenseBoundaries:h.pendingSuspenseBoundaries,transitions:h.transitions},n.updateQueue.baseState=d,n.memoizedState=d,n.flags&256){c=hi(Error(i(423)),n),n=Yf(t,n,a,o,c);break e}else if(a!==c){c=hi(Error(i(424)),n),n=Yf(t,n,a,o,c);break e}else for(er=Ks(n.stateNode.containerInfo.firstChild),Zn=n,Tt=!0,Nr=null,o=af(n,null,a,o),n.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(ci(),a===c){n=_s(t,n,o);break e}Rn(t,n,a,o)}n=n.child}return n;case 5:return pf(n),t===null&&jd(n),a=n.type,c=n.pendingProps,d=t!==null?t.memoizedProps:null,h=c.children,hd(a,c)?h=null:d!==null&&hd(a,d)&&(n.flags|=32),Gf(t,n),Rn(t,n,h,o),n.child;case 6:return t===null&&jd(n),null;case 13:return Qf(t,n,o);case 4:return Rd(n,n.stateNode.containerInfo),a=n.pendingProps,t===null?n.child=di(n,null,a,o):Rn(t,n,a,o),n.child;case 11:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:kr(a,c),Hf(t,n,a,c,o);case 7:return Rn(t,n,n.pendingProps,o),n.child;case 8:return Rn(t,n,n.pendingProps.children,o),n.child;case 12:return Rn(t,n,n.pendingProps.children,o),n.child;case 10:e:{if(a=n.type._context,c=n.pendingProps,d=n.memoizedProps,h=c.value,St(Al,a._currentValue),a._currentValue=h,d!==null)if(Dn(d.value,h)){if(d.children===c.children&&!Bn.current){n=_s(t,n,o);break e}}else for(d=n.child,d!==null&&(d.return=n);d!==null;){var b=d.dependencies;if(b!==null){h=d.child;for(var _=b.firstContext;_!==null;){if(_.context===a){if(d.tag===1){_=ks(-1,o&-o),_.tag=2;var D=d.updateQueue;if(D!==null){D=D.shared;var ne=D.pending;ne===null?_.next=_:(_.next=ne.next,ne.next=_),D.pending=_}}d.lanes|=o,_=d.alternate,_!==null&&(_.lanes|=o),Cd(d.return,o,n),b.lanes|=o;break}_=_.next}}else if(d.tag===10)h=d.type===n.type?null:d.child;else if(d.tag===18){if(h=d.return,h===null)throw Error(i(341));h.lanes|=o,b=h.alternate,b!==null&&(b.lanes|=o),Cd(h,o,n),h=d.sibling}else h=d.child;if(h!==null)h.return=d;else for(h=d;h!==null;){if(h===n){h=null;break}if(d=h.sibling,d!==null){d.return=h.return,h=d;break}h=h.return}d=h}Rn(t,n,c.children,o),n=n.child}return n;case 9:return c=n.type,a=n.pendingProps.children,pi(n,o),c=dr(c),a=a(c),n.flags|=1,Rn(t,n,a,o),n.child;case 14:return a=n.type,c=kr(a,n.pendingProps),c=kr(a.type,c),Uf(t,n,a,c,o);case 15:return Wf(t,n,n.type,n.pendingProps,o);case 17:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:kr(a,c),Wl(t,n),n.tag=1,Hn(a)?(t=!0,_l(n)):t=!1,pi(n,o),Pf(n,a,c),Wd(n,a,c,o),Kd(null,n,a,!0,t,o);case 19:return Jf(t,n,o);case 22:return Vf(t,n,o)}throw Error(i(156,n.tag))};function Sh(t,n){return go(t,n)}function $x(t,n,o,a){this.tag=t,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function fr(t,n,o,a){return new $x(t,n,o,a)}function hu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ix(t){if(typeof t=="function")return hu(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Oe)return 11;if(t===pt)return 14}return 2}function oo(t,n){var o=t.alternate;return o===null?(o=fr(t.tag,n,t.key,t.mode),o.elementType=t.elementType,o.type=t.type,o.stateNode=t.stateNode,o.alternate=t,t.alternate=o):(o.pendingProps=n,o.type=t.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=t.flags&14680064,o.childLanes=t.childLanes,o.lanes=t.lanes,o.child=t.child,o.memoizedProps=t.memoizedProps,o.memoizedState=t.memoizedState,o.updateQueue=t.updateQueue,n=t.dependencies,o.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},o.sibling=t.sibling,o.index=t.index,o.ref=t.ref,o}function tc(t,n,o,a,c,d){var h=2;if(a=t,typeof t=="function")hu(t)&&(h=1);else if(typeof t=="string")h=5;else e:switch(t){case ee:return Fo(o.children,c,d,n);case xe:h=8,c|=8;break;case T:return t=fr(12,o,n,c|2),t.elementType=T,t.lanes=d,t;case ie:return t=fr(13,o,n,c),t.elementType=ie,t.lanes=d,t;case Fe:return t=fr(19,o,n,c),t.elementType=Fe,t.lanes=d,t;case Me:return nc(o,c,d,n);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case We:h=10;break e;case we:h=9;break e;case Oe:h=11;break e;case pt:h=14;break e;case B:h=16,a=null;break e}throw Error(i(130,t==null?t:typeof t,""))}return n=fr(h,o,n,c),n.elementType=t,n.type=a,n.lanes=d,n}function Fo(t,n,o,a){return t=fr(7,t,a,n),t.lanes=o,t}function nc(t,n,o,a){return t=fr(22,t,a,n),t.elementType=Me,t.lanes=o,t.stateNode={isHidden:!1},t}function mu(t,n,o){return t=fr(6,t,null,n),t.lanes=o,t}function gu(t,n,o){return n=fr(4,t.children!==null?t.children:[],t.key,n),n.lanes=o,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}function Rx(t,n,o,a,c){this.tag=n,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ur(0),this.expirationTimes=Ur(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ur(0),this.identifierPrefix=a,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function xu(t,n,o,a,c,d,h,b,_){return t=new Rx(t,n,o,b,_),n===1?(n=1,d===!0&&(n|=8)):n=0,d=fr(3,null,null,n),t.current=d,d.stateNode=t,d.memoizedState={element:a,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},Id(d),t}function Ax(t,n,o){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ge,key:a==null?null:""+a,children:t,containerInfo:n,implementation:o}}function jh(t){if(!t)return Qs;t=t._reactInternals;e:{if(it(t)!==t||t.tag!==1)throw Error(i(170));var n=t;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(Hn(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(i(171))}if(t.tag===1){var o=t.type;if(Hn(o))return Qp(t,o,n)}return n}function Nh(t,n,o,a,c,d,h,b,_){return t=xu(o,a,!0,t,c,d,h,b,_),t.context=jh(null),o=t.current,a=An(),c=ro(o),d=ks(a,c),d.callback=n??null,Zs(o,d,c),t.current.lanes=c,tn(t,c,a),Vn(t,a),t}function rc(t,n,o,a){var c=n.current,d=An(),h=ro(c);return o=jh(o),n.context===null?n.context=o:n.pendingContext=o,n=ks(d,h),n.payload={element:t},a=a===void 0?null:a,a!==null&&(n.callback=a),t=Zs(c,n,h),t!==null&&(Cr(t,c,h,d),Ml(t,c,h)),h}function sc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function kh(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var o=t.retryLane;t.retryLane=o!==0&&o<n?o:n}}function yu(t,n){kh(t,n),(t=t.alternate)&&kh(t,n)}function Tx(){return null}var _h=typeof reportError=="function"?reportError:function(t){console.error(t)};function bu(t){this._internalRoot=t}oc.prototype.render=bu.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(i(409));rc(t,n,null,null)},oc.prototype.unmount=bu.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Lo(function(){rc(null,t,null,null)}),n[vs]=null}};function oc(t){this._internalRoot=t}oc.prototype.unstable_scheduleHydration=function(t){if(t){var n=vo();t={blockedOn:null,target:t,priority:n};for(var o=0;o<re.length&&n!==0&&n<re[o].priority;o++);re.splice(o,0,t),o===0&&Qe(t)}};function vu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function ic(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Eh(){}function Mx(t,n,o,a,c){if(c){if(typeof a=="function"){var d=a;a=function(){var D=sc(h);d.call(D)}}var h=Nh(n,a,t,0,null,!1,!1,"",Eh);return t._reactRootContainer=h,t[vs]=h.current,oa(t.nodeType===8?t.parentNode:t),Lo(),h}for(;c=t.lastChild;)t.removeChild(c);if(typeof a=="function"){var b=a;a=function(){var D=sc(_);b.call(D)}}var _=xu(t,0,!1,null,null,!1,!1,"",Eh);return t._reactRootContainer=_,t[vs]=_.current,oa(t.nodeType===8?t.parentNode:t),Lo(function(){rc(n,_,o,a)}),_}function ac(t,n,o,a,c){var d=o._reactRootContainer;if(d){var h=d;if(typeof c=="function"){var b=c;c=function(){var _=sc(h);b.call(_)}}rc(n,h,t,c)}else h=Mx(o,n,t,c,a);return sc(h)}Pn=function(t){switch(t.tag){case 3:var n=t.stateNode;if(n.current.memoizedState.isDehydrated){var o=$n(n.pendingLanes);o!==0&&(Wr(n,o|1),Vn(n,mt()),(dt&6)===0&&(xi=mt()+500,Xs()))}break;case 13:Lo(function(){var a=Ns(t,1);if(a!==null){var c=An();Cr(a,t,1,c)}}),yu(t,1)}},Fs=function(t){if(t.tag===13){var n=Ns(t,134217728);if(n!==null){var o=An();Cr(n,t,134217728,o)}yu(t,134217728)}},bo=function(t){if(t.tag===13){var n=ro(t),o=Ns(t,n);if(o!==null){var a=An();Cr(o,t,n,a)}yu(t,n)}},vo=function(){return Ze},ds=function(t,n){var o=Ze;try{return Ze=t,n()}finally{Ze=o}},Q=function(t,n,o){switch(n){case"input":if(Ue(t,o),n=o.name,o.type==="radio"&&n!=null){for(o=t;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<o.length;n++){var a=o[n];if(a!==t&&a.form===t.form){var c=Nl(a);if(!c)throw Error(i(90));bt(a),Ue(a,c)}}}break;case"textarea":A(t,o);break;case"select":n=o.value,n!=null&&jt(t,!!o.multiple,n,!1)}},yr=uu,ss=Lo;var Px={usingClientEntryPoint:!1,Events:[la,si,Nl,nr,rs,uu]},Sa={findFiberByHostInstance:Co,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Lx={bundleType:Sa.bundleType,version:Sa.version,rendererPackageName:Sa.rendererPackageName,rendererConfig:Sa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:V.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=is(t),t===null?null:t.stateNode},findFiberByHostInstance:Sa.findFiberByHostInstance||Tx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var lc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!lc.isDisabled&&lc.supportsFiber)try{Br=lc.inject(Lx),gn=lc}catch{}}return Gn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Px,Gn.createPortal=function(t,n){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!vu(n))throw Error(i(200));return Ax(t,n,null,o)},Gn.createRoot=function(t,n){if(!vu(t))throw Error(i(299));var o=!1,a="",c=_h;return n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(c=n.onRecoverableError)),n=xu(t,1,!1,null,null,o,!1,a,c),t[vs]=n.current,oa(t.nodeType===8?t.parentNode:t),new bu(n)},Gn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(i(188)):(t=Object.keys(t).join(","),Error(i(268,t)));return t=is(n),t=t===null?null:t.stateNode,t},Gn.flushSync=function(t){return Lo(t)},Gn.hydrate=function(t,n,o){if(!ic(n))throw Error(i(200));return ac(null,t,n,!0,o)},Gn.hydrateRoot=function(t,n,o){if(!vu(t))throw Error(i(405));var a=o!=null&&o.hydratedSources||null,c=!1,d="",h=_h;if(o!=null&&(o.unstable_strictMode===!0&&(c=!0),o.identifierPrefix!==void 0&&(d=o.identifierPrefix),o.onRecoverableError!==void 0&&(h=o.onRecoverableError)),n=Nh(n,null,t,1,o??null,c,!1,d,h),t[vs]=n.current,oa(t),a)for(t=0;t<a.length;t++)o=a[t],c=o._getVersion,c=c(o._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[o,c]:n.mutableSourceEagerHydrationData.push(o,c);return new oc(n)},Gn.render=function(t,n,o){if(!ic(n))throw Error(i(200));return ac(null,t,n,!1,o)},Gn.unmountComponentAtNode=function(t){if(!ic(t))throw Error(i(40));return t._reactRootContainer?(Lo(function(){ac(null,null,t,!1,function(){t._reactRootContainer=null,t[vs]=null})}),!0):!1},Gn.unstable_batchedUpdates=uu,Gn.unstable_renderSubtreeIntoContainer=function(t,n,o,a){if(!ic(o))throw Error(i(200));if(t==null||t._reactInternals===void 0)throw Error(i(38));return ac(t,n,o,!1,a)},Gn.version="18.3.1-next-f1338f8080-20240426",Gn}var Lh;function qx(){if(Lh)return ju.exports;Lh=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(s){console.error(s)}}return e(),ju.exports=Gx(),ju.exports}var zh;function Kx(){if(zh)return cc;zh=1;var e=qx();return cc.createRoot=e.createRoot,cc.hydrateRoot=e.hydrateRoot,cc}var Yx=Kx();const Qx="modulepreload",Xx=function(e){return"/"+e},Oh={},ho=function(s,i,l){let u=Promise.resolve();if(i&&i.length>0){let m=function(q){return Promise.all(q.map(P=>Promise.resolve(P).then(O=>({status:"fulfilled",value:O}),O=>({status:"rejected",reason:O}))))};document.getElementsByTagName("link");const v=document.querySelector("meta[property=csp-nonce]"),w=(v==null?void 0:v.nonce)||(v==null?void 0:v.getAttribute("nonce"));u=m(i.map(q=>{if(q=Xx(q),q in Oh)return;Oh[q]=!0;const P=q.endsWith(".css"),O=P?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${q}"]${O}`))return;const X=document.createElement("link");if(X.rel=P?"stylesheet":Qx,P||(X.as="script"),X.crossOrigin="",X.href=q,w&&X.setAttribute("nonce",w),document.head.appendChild(X),P)return new Promise((me,J)=>{X.addEventListener("load",me),X.addEventListener("error",()=>J(new Error(`Unable to preload CSS for ${q}`)))})}))}function f(m){const v=new Event("vite:preloadError",{cancelable:!0});if(v.payload=m,window.dispatchEvent(v),!v.defaultPrevented)throw m}return u.then(m=>{for(const v of m||[])v.status==="rejected"&&f(v.reason);return s().catch(f)})};var Et="-ms-",Ua="-moz-",ft="-webkit-",Ym="comm",Kc="rule",Np="decl",Jx="@import",Zx="@namespace",Qm="@keyframes",e0="@layer",Xm=Math.abs,kp=String.fromCharCode,op=Object.assign;function t0(e,s){return an(e,0)^45?(((s<<2^an(e,0))<<2^an(e,1))<<2^an(e,2))<<2^an(e,3):0}function Jm(e){return e.trim()}function Rs(e,s){return(e=s.exec(e))?e[0]:e}function Xe(e,s,i){return e.replace(s,i)}function Nc(e,s,i){return e.indexOf(s,i)}function an(e,s){return e.charCodeAt(s)|0}function Go(e,s,i){return e.slice(s,i)}function $r(e){return e.length}function Zm(e){return e.length}function La(e,s){return s.push(e),e}function n0(e,s){return e.map(s).join("")}function Fh(e,s){return e.filter(function(i){return!Rs(i,s)})}var Yc=1,Ri=1,eg=0,xr=0,Xt=0,Mi="";function Qc(e,s,i,l,u,f,m,v){return{value:e,root:s,parent:i,type:l,props:u,children:f,line:Yc,column:Ri,length:m,return:"",siblings:v}}function lo(e,s){return op(Qc("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},s)}function bi(e){for(;e.root;)e=lo(e.root,{children:[e]});La(e,e.siblings)}function r0(){return Xt}function s0(){return Xt=xr>0?an(Mi,--xr):0,Ri--,Xt===10&&(Ri=1,Yc--),Xt}function Tr(){return Xt=xr<eg?an(Mi,xr++):0,Ri++,Xt===10&&(Ri=1,Yc++),Xt}function co(){return an(Mi,xr)}function kc(){return xr}function Xc(e,s){return Go(Mi,e,s)}function qa(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function o0(e){return Yc=Ri=1,eg=$r(Mi=e),xr=0,[]}function i0(e){return Mi="",e}function _u(e){return Jm(Xc(xr-1,ip(e===91?e+2:e===40?e+1:e)))}function a0(e){for(;(Xt=co())&&Xt<33;)Tr();return qa(e)>2||qa(Xt)>3?"":" "}function l0(e,s){for(;--s&&Tr()&&!(Xt<48||Xt>102||Xt>57&&Xt<65||Xt>70&&Xt<97););return Xc(e,kc()+(s<6&&co()==32&&Tr()==32))}function ip(e){for(;Tr();)switch(Xt){case e:return xr;case 34:case 39:e!==34&&e!==39&&ip(Xt);break;case 40:e===41&&ip(e);break;case 92:Tr();break}return xr}function c0(e,s){for(;Tr()&&e+Xt!==57;)if(e+Xt===84&&co()===47)break;return"/*"+Xc(s,xr-1)+"*"+kp(e===47?e:Tr())}function d0(e){for(;!qa(co());)Tr();return Xc(e,xr)}function u0(e){return i0(_c("",null,null,null,[""],e=o0(e),0,[0],e))}function _c(e,s,i,l,u,f,m,v,w){for(var q=0,P=0,O=m,X=0,me=0,J=0,Z=1,L=1,Y=1,E=0,I="",V=u,U=f,ge=l,ee=I;L;)switch(J=E,E=Tr()){case 40:if(J!=108&&an(ee,O-1)==58){Nc(ee+=Xe(_u(E),"&","&\f"),"&\f",Xm(q?v[q-1]:0))!=-1&&(Y=-1);break}case 34:case 39:case 91:ee+=_u(E);break;case 9:case 10:case 13:case 32:ee+=a0(J);break;case 92:ee+=l0(kc()-1,7);continue;case 47:switch(co()){case 42:case 47:La(p0(c0(Tr(),kc()),s,i,w),w),(qa(J||1)==5||qa(co()||1)==5)&&$r(ee)&&Go(ee,-1,void 0)!==" "&&(ee+=" ");break;default:ee+="/"}break;case 123*Z:v[q++]=$r(ee)*Y;case 125*Z:case 59:case 0:switch(E){case 0:case 125:L=0;case 59+P:Y==-1&&(ee=Xe(ee,/\f/g,"")),me>0&&($r(ee)-O||Z===0&&J===47)&&La(me>32?Bh(ee+";",l,i,O-1,w):Bh(Xe(ee," ","")+";",l,i,O-2,w),w);break;case 59:ee+=";";default:if(La(ge=Dh(ee,s,i,q,P,u,v,I,V=[],U=[],O,f),f),E===123)if(P===0)_c(ee,s,ge,ge,V,f,O,v,U);else{switch(X){case 99:if(an(ee,3)===110)break;case 108:if(an(ee,2)===97)break;default:P=0;case 100:case 109:case 115:}P?_c(e,ge,ge,l&&La(Dh(e,ge,ge,0,0,u,v,I,u,V=[],O,U),U),u,U,O,v,l?V:U):_c(ee,ge,ge,ge,[""],U,0,v,U)}}q=P=me=0,Z=Y=1,I=ee="",O=m;break;case 58:O=1+$r(ee),me=J;default:if(Z<1){if(E==123)--Z;else if(E==125&&Z++==0&&s0()==125)continue}switch(ee+=kp(E),E*Z){case 38:Y=P>0?1:(ee+="\f",-1);break;case 44:v[q++]=($r(ee)-1)*Y,Y=1;break;case 64:co()===45&&(ee+=_u(Tr())),X=co(),P=O=$r(I=ee+=d0(kc())),E++;break;case 45:J===45&&$r(ee)==2&&(Z=0)}}return f}function Dh(e,s,i,l,u,f,m,v,w,q,P,O){for(var X=u-1,me=u===0?f:[""],J=Zm(me),Z=0,L=0,Y=0;Z<l;++Z)for(var E=0,I=Go(e,X+1,X=Xm(L=m[Z])),V=e;E<J;++E)(V=Jm(L>0?me[E]+" "+I:Xe(I,/&\f/g,me[E])))&&(w[Y++]=V);return Qc(e,s,i,u===0?Kc:v,w,q,P,O)}function p0(e,s,i,l){return Qc(e,s,i,Ym,kp(r0()),Go(e,2,-2),0,l)}function Bh(e,s,i,l,u){return Qc(e,s,i,Np,Go(e,0,l),Go(e,l+1,-1),l,u)}function tg(e,s,i){switch(t0(e,s)){case 5103:return ft+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return ft+e+e;case 4855:return ft+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return Ua+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return ft+e+Ua+e+Et+e+e;case 5936:switch(an(e,s+11)){case 114:return ft+e+Et+Xe(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return ft+e+Et+Xe(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return ft+e+Et+Xe(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return ft+e+Et+e+e;case 6165:return ft+e+Et+"flex-"+e+e;case 5187:return ft+e+Xe(e,/(\w+).+(:[^]+)/,ft+"box-$1$2"+Et+"flex-$1$2")+e;case 5443:return ft+e+Et+"flex-item-"+Xe(e,/flex-|-self/g,"")+(Rs(e,/flex-|baseline/)?"":Et+"grid-row-"+Xe(e,/flex-|-self/g,""))+e;case 4675:return ft+e+Et+"flex-line-pack"+Xe(e,/align-content|flex-|-self/g,"")+e;case 5548:return ft+e+Et+Xe(e,"shrink","negative")+e;case 5292:return ft+e+Et+Xe(e,"basis","preferred-size")+e;case 6060:return ft+"box-"+Xe(e,"-grow","")+ft+e+Et+Xe(e,"grow","positive")+e;case 4554:return ft+Xe(e,/([^-])(transform)/g,"$1"+ft+"$2")+e;case 6187:return Xe(Xe(Xe(e,/(zoom-|grab)/,ft+"$1"),/(image-set)/,ft+"$1"),e,"")+e;case 5495:case 3959:return Xe(e,/(image-set\([^]*)/,ft+"$1$`$1");case 4968:return Xe(Xe(e,/(.+:)(flex-)?(.*)/,ft+"box-pack:$3"+Et+"flex-pack:$3"),/space-between/,"justify")+ft+e+e;case 4200:if(!Rs(e,/flex-|baseline/))return Et+"grid-column-align"+Go(e,s)+e;break;case 2592:case 3360:return Et+Xe(e,"template-","")+e;case 4384:case 3616:return i&&i.some(function(l,u){return s=u,Rs(l.props,/grid-\w+-end/)})?~Nc(e+(i=i[s].value),"span",0)?e:Et+Xe(e,"-start","")+e+Et+"grid-row-span:"+(~Nc(i,"span",0)?Rs(i,/\d+/):+Rs(i,/\d+/)-+Rs(e,/\d+/))+";":Et+Xe(e,"-start","")+e;case 4896:case 4128:return i&&i.some(function(l){return Rs(l.props,/grid-\w+-start/)})?e:Et+Xe(Xe(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return Xe(e,/(.+)-inline(.+)/,ft+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if($r(e)-1-s>6)switch(an(e,s+1)){case 109:if(an(e,s+4)!==45)break;case 102:return Xe(e,/(.+:)(.+)-([^]+)/,"$1"+ft+"$2-$3$1"+Ua+(an(e,s+3)==108?"$3":"$2-$3"))+e;case 115:return~Nc(e,"stretch",0)?tg(Xe(e,"stretch","fill-available"),s,i)+e:e}break;case 5152:case 5920:return Xe(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(l,u,f,m,v,w,q){return Et+u+":"+f+q+(m?Et+u+"-span:"+(v?w:+w-+f)+q:"")+e});case 4949:if(an(e,s+6)===121)return Xe(e,":",":"+ft)+e;break;case 6444:switch(an(e,an(e,14)===45?18:11)){case 120:return Xe(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+ft+(an(e,14)===45?"inline-":"")+"box$3$1"+ft+"$2$3$1"+Et+"$2box$3")+e;case 100:return Xe(e,":",":"+Et)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Xe(e,"scroll-","scroll-snap-")+e}return e}function Fc(e,s){for(var i="",l=0;l<e.length;l++)i+=s(e[l],l,e,s)||"";return i}function f0(e,s,i,l){switch(e.type){case e0:if(e.children.length)break;case Jx:case Zx:case Np:return e.return=e.return||e.value;case Ym:return"";case Qm:return e.return=e.value+"{"+Fc(e.children,l)+"}";case Kc:if(!$r(e.value=e.props.join(",")))return""}return $r(i=Fc(e.children,l))?e.return=e.value+"{"+i+"}":""}function h0(e){var s=Zm(e);return function(i,l,u,f){for(var m="",v=0;v<s;v++)m+=e[v](i,l,u,f)||"";return m}}function m0(e){return function(s){s.root||(s=s.return)&&e(s)}}function g0(e,s,i,l){if(e.length>-1&&!e.return)switch(e.type){case Np:e.return=tg(e.value,e.length,i);return;case Qm:return Fc([lo(e,{value:Xe(e.value,"@","@"+ft)})],l);case Kc:if(e.length)return n0(i=e.props,function(u){switch(Rs(u,l=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":bi(lo(e,{props:[Xe(u,/:(read-\w+)/,":"+Ua+"$1")]})),bi(lo(e,{props:[u]})),op(e,{props:Fh(i,l)});break;case"::placeholder":bi(lo(e,{props:[Xe(u,/:(plac\w+)/,":"+ft+"input-$1")]})),bi(lo(e,{props:[Xe(u,/:(plac\w+)/,":"+Ua+"$1")]})),bi(lo(e,{props:[Xe(u,/:(plac\w+)/,Et+"input-$1")]})),bi(lo(e,{props:[u]})),op(e,{props:Fh(i,l)});break}return""})}}var Ci={};function Ts(e,...s){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${s.length>0?` Args: ${s.join(", ")}`:""}`)}var Eu,Cu;const Ai=typeof process<"u"&&Ci!==void 0&&(Ci.REACT_APP_SC_ATTR||Ci.SC_ATTR)||"data-styled",ng="active",rg="data-styled-version",Jc="6.6.0",_p=`/*!sc*/
`,Wa=typeof window<"u"&&typeof document<"u";if(!ln.createContext)throw Ts(19);function Hh(e){if(typeof process<"u"&&Ci!==void 0){const s=Ci[e];if(s!==void 0&&s!=="")return s!=="false"}}const x0=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(Cu=(Eu=Hh("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&Eu!==void 0?Eu:Hh("SC_DISABLE_SPEEDY"))!==null&&Cu!==void 0?Cu:typeof process<"u"&&Ci!==void 0&&!1),sg="sc-keyframes-",y0={};let Ec=new Map,Dc=new Map,Cc=1;const za=e=>{if(Ec.has(e))return Ec.get(e);for(;Dc.has(Cc);)Cc++;const s=Cc++;return Ec.set(e,s),Dc.set(s,e),s},b0=e=>Dc.get(e),v0=(e,s)=>{Cc=s+1,Ec.set(e,s),Dc.set(s,e)},Ep=Object.freeze([]),Ti=Object.freeze({});function og(e,s,i=Ti){return e.theme!==i.theme&&e.theme||s||i.theme}const w0=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,S0=/(^-|-$)/g;function ig(e){return e.replace(w0,"-").replace(S0,"")}const j0=/(a)(d)/gi,Uh=e=>String.fromCharCode(e+(e>25?39:97));function Cp(e){let s,i="";for(s=Math.abs(e);s>52;s=s/52|0)i=Uh(s%52)+i;return(Uh(s%52)+i).replace(j0,"$1-$2")}const ap=5381,Wo=(e,s)=>{let i=s.length;for(;i;)e=33*e^s.charCodeAt(--i);return e},ag=e=>Wo(ap,e);function $p(e){return Cp(ag(e)>>>0)}function N0(e){return e.displayName||e.name||"Component"}function lp(e){return typeof e=="string"&&!0}function k0(e){return lp(e)?`styled.${e}`:`Styled(${N0(e)})`}const lg=Symbol.for("react.memo"),_0=Symbol.for("react.forward_ref"),E0={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},C0={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},cg={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},$0={[_0]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[lg]:cg};function Wh(e){return("type"in(s=e)&&s.type.$$typeof)===lg?cg:"$$typeof"in e?$0[e.$$typeof]:E0;var s}const I0=Object.defineProperty,R0=Object.getOwnPropertyNames,A0=Object.getOwnPropertySymbols,T0=Object.getOwnPropertyDescriptor,M0=Object.getPrototypeOf,P0=Object.prototype;function dg(e,s,i){if(typeof s!="string"){const l=M0(s);l&&l!==P0&&dg(e,l,i);const u=R0(s).concat(A0(s)),f=Wh(e),m=Wh(s);for(let v=0;v<u.length;++v){const w=u[v];if(!(w in C0||i&&i[w]||m&&w in m||f&&w in f)){const q=T0(s,w);try{I0(e,w,q)}catch{}}}}return e}function Pi(e){return typeof e=="function"}const L0=Symbol.for("react.forward_ref");function Ip(e){return e!=null&&(typeof e=="object"||typeof e=="function")&&e.$$typeof===L0&&"styledComponentId"in e}function Oa(e,s){return e&&s?e+" "+s:e||s||""}function Bc(e,s){return e.join("")}function Ka(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function cp(e,s,i=!1){if(!i&&!Ka(e)&&!Array.isArray(e))return s;if(Array.isArray(s))for(let l=0;l<s.length;l++)e[l]=cp(e[l],s[l]);else if(Ka(s))for(const l in s)e[l]=cp(e[l],s[l]);return e}function Rp(e,s){Object.defineProperty(e,"toString",{value:s})}const z0=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let s=this._cIndex;if(e>this._cGroup)for(let i=this._cGroup;i<e;i++)s+=this.groupSizes[i];else for(let i=this._cGroup-1;i>=e;i--)s-=this.groupSizes[i];return this._cGroup=e,this._cIndex=s,s}insertRules(e,s){if(e>=this.groupSizes.length){const u=this.groupSizes,f=u.length;let m=f;for(;e>=m;)if(m<<=1,m<0)throw Ts(16,`${e}`);this.groupSizes=new Uint32Array(m),this.groupSizes.set(u),this.length=m;for(let v=f;v<m;v++)this.groupSizes[v]=0}let i=this.indexOfGroup(e+1),l=0;for(let u=0,f=s.length;u<f;u++)this.tag.insertRule(i,s[u])&&(this.groupSizes[e]++,i++,l++);l>0&&this._cGroup>e&&(this._cIndex+=l)}clearGroup(e){if(e<this.length){const s=this.groupSizes[e],i=this.indexOfGroup(e),l=i+s;this.groupSizes[e]=0;for(let u=i;u<l;u++)this.tag.deleteRule(i);s>0&&this._cGroup>e&&(this._cIndex-=s)}}getGroup(e){let s="";if(e>=this.length||this.groupSizes[e]===0)return s;const i=this.groupSizes[e],l=this.indexOfGroup(e),u=l+i;for(let f=l;f<u;f++)s+=this.tag.getRule(f)+_p;return s}},O0=`style[${Ai}][${rg}="${Jc}"]`,F0=new RegExp(`^${Ai}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),Vh=e=>typeof ShadowRoot<"u"&&e instanceof ShadowRoot||"host"in e&&e.nodeType===11,dp=e=>{if(!e)return document;if(Vh(e))return e;if("getRootNode"in e){const s=e.getRootNode();if(Vh(s))return s}return document},D0=(e,s,i)=>{const l=i.split(",");let u;for(let f=0,m=l.length;f<m;f++)(u=l[f])&&e.registerName(s,u)},B0=(e,s)=>{var i;const l=((i=s.textContent)!==null&&i!==void 0?i:"").split(_p),u=[];for(let f=0,m=l.length;f<m;f++){const v=l[f].trim();if(!v)continue;const w=v.match(F0);if(w){const q=0|parseInt(w[1],10),P=w[2];q!==0&&(v0(P,q),D0(e,P,w[3]),e.getTag().insertRules(q,u)),u.length=0}else u.push(v)}},$u=e=>{const i=dp(e.options.target).querySelectorAll(O0);for(let l=0,u=i.length;l<u;l++){const f=i[l];f&&f.getAttribute(Ai)!==ng&&(B0(e,f),f.parentNode&&f.parentNode.removeChild(f))}};let Na=!1;function H0(){if(Na!==!1)return Na;if(typeof document<"u"){const e=document.head.querySelector('meta[property="csp-nonce"]');if(e)return Na=e.nonce||e.getAttribute("content")||void 0;const s=document.head.querySelector('meta[name="sc-nonce"]');if(s)return Na=s.getAttribute("content")||void 0}return Na=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const ug=(e,s)=>{if(typeof document>"u")throw Ts(20);const i=document.head,l=e||i,u=document.createElement("style"),f=(w=>{const q=Array.from(w.querySelectorAll(`style[${Ai}]`));return q[q.length-1]})(l),m=f!==void 0?f.nextSibling:null;u.setAttribute(Ai,ng),u.setAttribute(rg,Jc);const v=s||H0();return v&&u.setAttribute("nonce",v),l.insertBefore(u,m),u},U0=class{constructor(e,s){this.element=ug(e,s),this.element.appendChild(document.createTextNode("")),this.sheet=(i=>{var l;if(i.sheet)return i.sheet;const u=(l=i.getRootNode().styleSheets)!==null&&l!==void 0?l:document.styleSheets;for(let f=0,m=u.length;f<m;f++){const v=u[f];if(v.ownerNode===i)return v}throw Ts(17)})(this.element),this.length=0}insertRule(e,s){try{return this.sheet.insertRule(s,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){const s=this.sheet.cssRules[e];return s&&s.cssText?s.cssText:""}},W0=class{constructor(e,s){this.element=ug(e,s),this.nodes=this.element.childNodes,this.length=0}insertRule(e,s){if(e<=this.length&&e>=0){const i=document.createTextNode(s);return this.element.insertBefore(i,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:""}};let Gh=Wa;const V0={isServer:!Wa,useCSSOMInjection:!x0};class Xa{static registerId(s){return za(s)}constructor(s=Ti,i={},l){this.options=Object.assign(Object.assign({},V0),s),this.gs=i,this.keyframeIds=new Set,this.names=new Map(l),this.server=!!s.isServer,!this.server&&Wa&&Gh&&(Gh=!1,$u(this)),Rp(this,()=>(u=>{const f=u.getTag(),{length:m}=f;let v="";for(let w=0;w<m;w++){const q=b0(w);if(q===void 0)continue;const P=u.names.get(q);if(P===void 0||!P.size)continue;const O=f.getGroup(w);if(O.length===0)continue;const X=Ai+".g"+w+'[id="'+q+'"]';let me="";for(const J of P)J.length>0&&(me+=J+",");v+=O+X+'{content:"'+me+'"}'+_p}return v})(this))}rehydrate(){!this.server&&Wa&&$u(this)}reconstructWithOptions(s,i=!0){const l=new Xa(Object.assign(Object.assign({},this.options),s),this.gs,i&&this.names||void 0);return l.keyframeIds=new Set(this.keyframeIds),!this.server&&Wa&&s.target!==this.options.target&&dp(this.options.target)!==dp(s.target)&&$u(l),l}allocateGSInstance(s){return this.gs[s]=(this.gs[s]||0)+1}getTag(){return this.tag||(this.tag=(s=(({useCSSOMInjection:i,target:l,nonce:u})=>i?new U0(l,u):new W0(l,u))(this.options),new z0(s)));var s}hasNameForId(s,i){var l,u;return(u=(l=this.names.get(s))===null||l===void 0?void 0:l.has(i))!==null&&u!==void 0&&u}registerName(s,i){za(s),s.startsWith(sg)&&this.keyframeIds.add(s);const l=this.names.get(s);l?l.add(i):this.names.set(s,new Set([i]))}insertRules(s,i,l){this.registerName(s,i),this.getTag().insertRules(za(s),l)}clearNames(s){this.names.has(s)&&this.names.get(s).clear()}clearRules(s){this.getTag().clearGroup(za(s)),this.clearNames(s)}clearTag(){this.tag=void 0}}const pg=new WeakSet,G0={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function q0(e,s){return s==null||typeof s=="boolean"||s===""?"":typeof s!="number"||s===0||e in G0||e.startsWith("--")?String(s).trim():s+"px"}const Uo=47;function qh(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let s="";for(let i=0;i<e.length;i++){const l=e.charCodeAt(i);s+=l>=65&&l<=90?"-"+String.fromCharCode(l+32):e[i]}return s.startsWith("ms-")?"-"+s:s}const fg=Symbol.for("sc-keyframes");function K0(e){return typeof e=="object"&&e!==null&&fg in e}function hg(e){return Pi(e)&&!(e.prototype&&e.prototype.isReactComponent)}const mg=e=>e==null||e===!1||e==="",Y0=Symbol.for("react.client.reference");function Kh(e){return e.$$typeof===Y0}function gg(e,s){for(const i in e){const l=e[i];e.hasOwnProperty(i)&&!mg(l)&&(Array.isArray(l)&&pg.has(l)||Pi(l)?s.push(qh(i)+":",l,";"):Ka(l)?(s.push(i+" {"),gg(l,s),s.push("}")):s.push(qh(i)+": "+q0(i,l)+";"))}}function uo(e,s,i,l,u=[]){if(mg(e))return u;const f=typeof e;if(f==="string")return u.push(e),u;if(f==="function"){if(Kh(e))return u;if(hg(e)&&s){const m=e(s);return uo(m,s,i,l,u)}return u.push(e),u}if(Array.isArray(e)){for(let m=0;m<e.length;m++)uo(e[m],s,i,l,u);return u}return Ip(e)?(u.push(`.${e.styledComponentId}`),u):K0(e)?(i?(e.inject(i,l),u.push(e.getName(l))):u.push(e),u):Kh(e)?u:Ka(e)?e.toString!==Object.prototype.toString?(u.push(e.toString()),u):(gg(e,u),u):(u.push(e.toString()),u)}const Q0=ag(Jc);class X0{constructor(s,i,l){this.rules=s,this.componentId=i,this.baseHash=Wo(Q0,i),this.baseStyle=l,Xa.registerId(i)}generateAndInjectStyles(s,i,l){let u=this.baseStyle?this.baseStyle.generateAndInjectStyles(s,i,l):"";{let f="";for(let m=0;m<this.rules.length;m++){const v=this.rules[m];if(typeof v=="string")f+=v;else if(v)if(hg(v)){const w=v(s);typeof w=="string"?f+=w:w!=null&&w!==!1&&(f+=Bc(uo(w,s,i,l)))}else f+=Bc(uo(v,s,i,l))}if(f){this.dynamicNameCache||(this.dynamicNameCache=new Map);const m=l.hash?l.hash+f:f;let v=this.dynamicNameCache.get(m);if(!v){if(v=Cp(Wo(Wo(this.baseHash,l.hash),f)>>>0),this.dynamicNameCache.size>=200){const w=this.dynamicNameCache.keys().next().value;w!==void 0&&this.dynamicNameCache.delete(w)}this.dynamicNameCache.set(m,v)}if(!i.hasNameForId(this.componentId,v)){const w=l(f,"."+v,void 0,this.componentId);i.insertRules(this.componentId,v,w)}u=Oa(u,v)}}return u}}const J0=/&/g;function xg(e,s){let i=0;for(;--s>=0&&e.charCodeAt(s)===92;)i++;return!(1&~i)}function Iu(e){const s=e.length;let i="",l=0,u=0,f=0,m=!1,v=!1;for(let w=0;w<s;w++){const q=e.charCodeAt(w);if(f!==0||m||q!==Uo||e.charCodeAt(w+1)!==42)if(m)q===42&&e.charCodeAt(w+1)===Uo&&(m=!1,w++);else if(q!==34&&q!==39||xg(e,w)){if(f===0)if(q===123)u++;else if(q===125){if(u--,u<0){v=!0;let P=w+1;for(;P<s;){const O=e.charCodeAt(P);if(O===59||O===10)break;P++}P<s&&e.charCodeAt(P)===59&&P++,u=0,w=P-1,l=P;continue}u===0&&(i+=e.substring(l,w+1),l=w+1)}else q===59&&u===0&&(i+=e.substring(l,w+1),l=w+1)}else f===0?f=q:f===q&&(f=0);else m=!0,w++}return v||u!==0||f!==0?(l<s&&u===0&&f===0&&(i+=e.substring(l)),i):e}function yg(e,s){const i=s+" ",l=","+i;for(let u=0;u<e.length;u++){const f=e[u];if(f.type==="rule"){f.value=(i+f.value).replaceAll(",",l);const m=f.props,v=[];for(let w=0;w<m.length;w++)v[w]=i+m[w];f.props=v}Array.isArray(f.children)&&f.type!=="@keyframes"&&yg(f.children,s)}return e}function Z0({options:e=Ti,plugins:s=Ep}=Ti){let i,l,u;const f=(X,me,J)=>J.startsWith(l)&&J.endsWith(l)&&J.replaceAll(l,"").length>0?`.${i}`:X,m=s.slice();m.push(X=>{X.type===Kc&&X.value.includes("&")&&(u||(u=new RegExp(`\\${l}\\b`,"g")),X.props[0]=X.props[0].replace(J0,l).replace(u,f))}),e.prefix&&m.push(g0),m.push(f0);let v=[];const w=h0(m.concat(m0(X=>v.push(X)))),q=(X,me="",J="",Z="&")=>{i=Z,l=me,u=void 0;const L=(function(E){const I=E.indexOf("//")!==-1,V=E.indexOf("}")!==-1;if(!I&&!V)return E;if(!I)return Iu(E);const U=E.length;let ge="",ee=0,xe=0,T=0,We=0,we=0,Oe=!1;for(;xe<U;){const ie=E.charCodeAt(xe);if(ie!==34&&ie!==39||xg(E,xe))if(T===0)if(ie===Uo&&xe+1<U&&E.charCodeAt(xe+1)===42){for(xe+=2;xe+1<U&&(E.charCodeAt(xe)!==42||E.charCodeAt(xe+1)!==Uo);)xe++;xe+=2}else if(ie!==40)if(ie!==41)if(We>0)xe++;else if(ie===42&&xe+1<U&&E.charCodeAt(xe+1)===Uo)ge+=E.substring(ee,xe),xe+=2,ee=xe,Oe=!0;else if(ie===Uo&&xe+1<U&&E.charCodeAt(xe+1)===Uo){for(ge+=E.substring(ee,xe);xe<U&&E.charCodeAt(xe)!==10;)xe++;ee=xe,Oe=!0}else ie===123?we++:ie===125&&we--,xe++;else We>0&&We--,xe++;else We++,xe++;else xe++;else T===0?T=ie:T===ie&&(T=0),xe++}return Oe?(ee<U&&(ge+=E.substring(ee)),we===0?ge:Iu(ge)):we===0?E:Iu(E)})(X);let Y=u0(J||me?J+" "+me+" { "+L+" }":L);return e.namespace&&(Y=yg(Y,e.namespace)),v=[],Fc(Y,w),v},P=e;let O=ap;for(let X=0;X<s.length;X++)s[X].name||Ts(15),O=Wo(O,s[X].name);return P!=null&&P.namespace&&(O=Wo(O,P.namespace)),P!=null&&P.prefix&&(O=Wo(O,"p")),q.hash=O!==ap?O.toString():"",q}const ey=new Xa,up=Z0(),bg=ln.createContext({shouldForwardProp:void 0,styleSheet:ey,stylis:up,stylisPlugins:void 0});bg.Consumer;function vg(){return ln.useContext(bg)}const Ya=ln.createContext(void 0);Ya.Consumer;function $c(e){const s=ln.useContext(Ya),i=ln.useMemo(()=>(function(l,u){if(!l)throw Ts(14);if(Pi(l))return l(u);if(Array.isArray(l)||typeof l!="object")throw Ts(8);return u?Object.assign(Object.assign({},u),l):l})(e.theme,s),[e.theme,s]);return e.children?ln.createElement(Ya.Provider,{value:i},e.children):null}const Ru={};function ty(e,s){const i=typeof e!="string"?"sc":ig(e);Ru[i]=(Ru[i]||0)+1;const l=i+"-"+$p(Jc+i+Ru[i]);return s?s+"-"+l:l}function ny(e,s,i){const l=Ip(e),u=e,f=!lp(e),{attrs:m=Ep,componentId:v=ty(s.displayName,s.parentComponentId),displayName:w=k0(e)}=s,q=s.displayName&&s.componentId?ig(s.displayName)+"-"+s.componentId:s.componentId||v,P=l&&u.attrs?u.attrs.concat(m).filter(Boolean):m;let{shouldForwardProp:O}=s;if(l&&u.shouldForwardProp){const Z=u.shouldForwardProp;if(s.shouldForwardProp){const L=s.shouldForwardProp;O=(Y,E)=>Z(Y,E)&&L(Y,E)}else O=Z}const X=new X0(i,q,l?u.componentStyle:void 0);function me(Z,L){return(function(Y,E,I){const{attrs:V,componentStyle:U,defaultProps:ge,foldedComponentIds:ee,styledComponentId:xe,target:T}=Y,We=ln.useContext(Ya),we=vg(),Oe=Y.shouldForwardProp||we.shouldForwardProp,ie=og(E,We,ge)||Ti,[Fe,pt]=(function(g,W,de){const ue=Object.assign(Object.assign({},W),{className:void 0,theme:de});let je=null;const Pe=g.length>1;for(let ae=0;ae<g.length;ae++){const fe=g[ae],He=Pi(fe)?fe(Pe?Object.assign({},ue):ue):fe;for(const De in He)De==="className"?ue.className=Oa(ue.className,He[De]):De==="style"?ue.style=Object.assign(Object.assign({},ue.style),He[De]):He[De]===void 0?De in ue&&(ue[De]!==void 0&&(je||(je=[])).push(De),ue[De]=void 0):ue[De]=He[De]}return"className"in W&&typeof W.className=="string"&&(ue.className=Oa(ue.className,W.className)),[ue,je]})(V,E,ie),B=U.generateAndInjectStyles(Fe,we.styleSheet,we.stylis),Me=Fe.as||T,M=lp(Me),G=(function(g,W,de,ue,je,Pe){const ae={};for(const fe in g)fe[0]==="$"||fe==="as"||fe==="theme"&&g.theme===de||(fe==="forwardedAs"?g.forwardedAs!==void 0&&(ae.as=g.forwardedAs):g[fe]===void 0?fe==="className"||je||Pe!==null&&Pe.indexOf(fe)!==-1||ue&&!ue(fe,W)||(ae[fe]=void 0):ue&&!ue(fe,W)||(ae[fe]=g[fe]));return ae})(Fe,Me,ie,Oe,M,pt);let k=Oa(ee,xe);return B&&(k+=" "+B),Fe.className&&(k+=" "+Fe.className),G[M&&Me.includes("-")?"class":"className"]=k,I&&(G.ref=I),y.createElement(Me,G)})(J,Z,L)}me.displayName=w;let J=ln.forwardRef(me);return J.attrs=P,J.componentStyle=X,J.displayName=w,J.shouldForwardProp=O,J.foldedComponentIds=l?Oa(u.foldedComponentIds,u.styledComponentId):"",J.styledComponentId=q,J.target=l?u.target:e,Object.defineProperty(J,"defaultProps",{get(){return this._foldedDefaultProps},set(Z){this._foldedDefaultProps=l?(function(L,...Y){for(const E of Y)cp(L,E,!0);return L})({},u.defaultProps,Z):Z}}),Rp(J,()=>`.${J.styledComponentId}`),f&&dg(J,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),J}var ry=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function Yh(e,s){const i=[e[0]];for(let l=0,u=s.length;l<u;l+=1)i.push(s[l],e[l+1]);return i}const Qh=e=>(pg.add(e),e);function Ap(e,...s){if(Pi(e)||Ka(e))return Qh(uo(Yh(Ep,[e,...s])));const i=e;return s.length===0&&i.length===1&&typeof i[0]=="string"?uo(i):Qh(uo(Yh(i,s)))}function pp(e,s,i=Ti){if(!s)throw Ts(1,s);const l=(u,...f)=>e(s,i,Ap(u,...f));return l.attrs=u=>pp(e,s,Object.assign(Object.assign({},i),{attrs:Array.prototype.concat(i.attrs,u).filter(Boolean)})),l.withConfig=u=>pp(e,s,Object.assign(Object.assign({},i),u)),l}const wg=e=>pp(ny,e),N=wg;ry.forEach(e=>{N[e]=wg(e)});class sy{constructor(s,i){this.instanceRules=new Map,this.rules=s,this.componentId=i,this.isStatic=(function(l){for(let u=0;u<l.length;u+=1){const f=l[u];if(Pi(f)&&!Ip(f))return!1}return!0})(s),Xa.registerId(this.componentId)}removeStyles(s,i){this.instanceRules.delete(s),this.rebuildGroup(i)}renderStyles(s,i,l,u){const f=this.componentId;if(this.isStatic){if(l.hasNameForId(f,f+s))this.instanceRules.has(s)||this.computeRules(s,i,l,u);else{const v=this.computeRules(s,i,l,u);l.insertRules(f,v.name,v.rules)}return}const m=this.instanceRules.get(s);if(this.computeRules(s,i,l,u),!l.server&&m){const v=m.rules,w=this.instanceRules.get(s).rules;if(v.length===w.length){let q=!0;for(let P=0;P<v.length;P++)if(v[P]!==w[P]){q=!1;break}if(q)return}}this.rebuildGroup(l)}computeRules(s,i,l,u){const f=Bc(uo(this.rules,i,l,u)),m={name:this.componentId+s,rules:u(f,"")};return this.instanceRules.set(s,m),m}rebuildGroup(s){const i=this.componentId;s.clearRules(i);for(const l of this.instanceRules.values())s.insertRules(i,l.name,l.rules)}}function oy(e,...s){const i=Ap(e,...s),l=`sc-global-${$p(JSON.stringify(i))}`,u=new sy(i,l),f=v=>{const w=vg(),q=ln.useContext(Ya);let P;{const O=ln.useRef(null);O.current===null&&(O.current=w.styleSheet.allocateGSInstance(l)),P=O.current}w.styleSheet.server&&m(P,v,w.styleSheet,q,w.stylis);{const O=u.isStatic?[P,w.styleSheet,u]:[P,v,w.styleSheet,q,w.stylis,u],X=ln.useRef(u);ln.useLayoutEffect(()=>{w.styleSheet.server||(X.current!==u&&(w.styleSheet.clearRules(l),X.current=u),m(P,v,w.styleSheet,q,w.stylis))},O),ln.useLayoutEffect(()=>()=>{w.styleSheet.server||u.removeStyles(P,w.styleSheet)},[P,w.styleSheet,u])}return w.styleSheet.server&&u.instanceRules.delete(P),null};function m(v,w,q,P,O){if(u.isStatic)u.renderStyles(v,y0,q,O);else{const X=Object.assign(Object.assign({},w),{theme:og(w,P,f.defaultProps)});u.renderStyles(v,X,q,O)}}return ln.memo(f)}var Sg;class iy{constructor(s,i){this[Sg]=!0,this.inject=(l,u=up)=>{const f=this.getName(u);if(!l.hasNameForId(this.id,f)){const m=u(this.rules,f,"@keyframes");l.insertRules(this.id,f,m)}},this.name=s,this.id=sg+s,this.rules=i,za(this.id),Rp(this,()=>{throw Ts(12,String(this.name))})}getName(s=up){return s.hash?this.name+Cp(+s.hash>>>0):this.name}}function qo(e,...s){const i=Bc(Ap(e,...s)),l=$p(i);return new iy(l,i)}Sg=fg;const ce={colors:{bgCanvas:"#F4F5F2",bgSurface:"#FFFFFF",bgSurfaceSubtle:"#F6F7F4",bgSurfaceHover:"#EEF1EC",bgElevated:"#FFFFFF",bgGlassHeavy:"rgba(255, 255, 255, 0.96)",borderSubtle:"rgba(30, 36, 32, 0.09)",borderStrong:"rgba(30, 36, 32, 0.18)",textPrimary:"#1E2420",textSecondary:"#5B655F",textMuted:"#7B857F",brandPrimary:"#2D6A4F",brandPrimaryHover:"#23533D",brandPrimaryLight:"#52796B",brandPrimarySubtle:"rgba(45, 106, 79, 0.09)",accentMuted:"#3E5C52",status:{NORMAL:"#2D6A4F",WARNING:"#B45309",CRITICAL:"#C81E1E",OFFLINE:"#64748B"},statusBg:{NORMAL:"rgba(45, 106, 79, 0.10)",WARNING:"rgba(180, 83, 9, 0.10)",CRITICAL:"rgba(200, 30, 30, 0.09)",OFFLINE:"rgba(100, 116, 139, 0.11)"}},radius:{sm:"6px",md:"10px",lg:"12px",pill:"999px"},motion:{ease:"cubic-bezier(0.2, 0.8, 0.2, 1)",fast:"150ms",press:"90ms",panel:"200ms"},shadows:{sm:"0 1px 2px rgba(30, 36, 32, 0.04)",md:"0 6px 20px rgba(30, 36, 32, 0.07)",lg:"0 18px 44px rgba(30, 36, 32, 0.12)"},fonts:{sans:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",display:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",mono:"'JetBrains Mono', 'Consolas', monospace"}},ay={LOW:"Baixo",MEDIUM:"Médio",HIGH:"Alto"};function Tp(e,s="2.3.0"){if(!e||typeof e!="string")return!1;const i=f=>{const m=String(f).match(/(\d+)\.(\d+)(?:\.(\d+))?/);return m?[Number(m[1]),Number(m[2]),Number(m[3]||0)]:null},l=i(e),u=i(s);if(!l||!u)return!1;for(let f=0;f<3;f+=1){if(l[f]<u[f])return!0;if(l[f]>u[f])return!1}return!1}const ly=/Ã[\u0080-\u00BF]|Â[\u0080-\u00BF]/;function le(e){if(!e||typeof e!="string")return e||"";if(!ly.test(e))return e;try{const s=new Uint8Array(e.length);for(let l=0;l<e.length;l++){const u=e.charCodeAt(l);if(u>255)return e;s[l]=u&255}const i=new TextDecoder("utf-8",{fatal:!1}).decode(s);if(!i.includes("�"))return i}catch{}return e.replace(/Ã“/g,"Ó").replace(/Ã§/g,"ç").replace(/Ã£/g,"ã").replace(/Ã¡/g,"á").replace(/Ã©/g,"é").replace(/Ã­/g,"í").replace(/Ã³/g,"ó").replace(/Ãº/g,"ú").replace(/Ã¢/g,"â").replace(/Ãª/g,"ê").replace(/Ã´/g,"ô").replace(/Ã‡/g,"Ç").replace(/Ãƒ/g,"Ã")}const Xh="pulso_rmm_chunk_reload_at",cy=15e3;function fp(e){if(!e)return!1;const s=String((e==null?void 0:e.message)||e||"");return String((e==null?void 0:e.name)||"")==="ChunkLoadError"||/Failed to fetch dynamically imported module/i.test(s)||/Importing a module script failed/i.test(s)||/error loading dynamically imported module/i.test(s)||/Loading chunk [\w-]+ failed/i.test(s)||/Unable to preload CSS/i.test(s)}function Mp(){if(typeof window>"u")return!1;try{const e=Date.now(),s=Number(window.sessionStorage.getItem(Xh)||0);return s>0&&e-s<cy?!1:(window.sessionStorage.setItem(Xh,String(e)),window.location.reload(),!0)}catch{return!1}}function mo(e){return y.lazy(()=>e().catch(s=>{if(fp(s)&&Mp())return new Promise(()=>{});throw s}))}function dy(){typeof window>"u"||window.addEventListener("vite:preloadError",e=>{var s;(s=e==null?void 0:e.preventDefault)==null||s.call(e),Mp()})}const Ic=oy`
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html, body, #root {
    width: 100%;
    height: 100vh;
    height: 100dvh;
    background-color: ${({theme:e})=>e.colors.bgCanvas};
    color: ${({theme:e})=>e.colors.textPrimary};
    font-family: ${({theme:e})=>e.fonts.sans};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
    overflow: hidden;
  }

  button, a, input, select {
    font-family: inherit;
  }

  :focus-visible {
    outline: 2px solid ${({theme:e})=>e.colors.brandPrimary};
    outline-offset: 2px;
  }

  /* Barras de rolagem discretas e refinadas */
  ::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }
  ::-webkit-scrollbar-track {
    background: transparent;
  }
  ::-webkit-scrollbar-thumb {
    background: rgba(30, 36, 32, 0.16);
    border-radius: 999px;
  }
  ::-webkit-scrollbar-thumb:hover {
    background: rgba(30, 36, 32, 0.30);
  }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
`,ns=Object.create(null);ns.open="0";ns.close="1";ns.ping="2";ns.pong="3";ns.message="4";ns.upgrade="5";ns.noop="6";const Rc=Object.create(null);Object.keys(ns).forEach(e=>{Rc[ns[e]]=e});const hp={type:"error",data:"parser error"},jg=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",Ng=typeof ArrayBuffer=="function",kg=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e&&e.buffer instanceof ArrayBuffer,Pp=({type:e,data:s},i,l)=>jg&&s instanceof Blob?i?l(s):Jh(s,l):Ng&&(s instanceof ArrayBuffer||kg(s))?i?l(s):Jh(new Blob([s]),l):l(ns[e]+(s||"")),Jh=(e,s)=>{const i=new FileReader;return i.onload=function(){const l=i.result.split(",")[1];s("b"+(l||""))},i.readAsDataURL(e)};function Zh(e){return e instanceof Uint8Array?e:e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}let Au;function uy(e,s){if(jg&&e.data instanceof Blob)return e.data.arrayBuffer().then(Zh).then(s);if(Ng&&(e.data instanceof ArrayBuffer||kg(e.data)))return s(Zh(e.data));Pp(e,!1,i=>{Au||(Au=new TextEncoder),s(Au.encode(i))})}const em="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Fa=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let e=0;e<em.length;e++)Fa[em.charCodeAt(e)]=e;const py=e=>{let s=e.length*.75,i=e.length,l,u=0,f,m,v,w;e[e.length-1]==="="&&(s--,e[e.length-2]==="="&&s--);const q=new ArrayBuffer(s),P=new Uint8Array(q);for(l=0;l<i;l+=4)f=Fa[e.charCodeAt(l)],m=Fa[e.charCodeAt(l+1)],v=Fa[e.charCodeAt(l+2)],w=Fa[e.charCodeAt(l+3)],P[u++]=f<<2|m>>4,P[u++]=(m&15)<<4|v>>2,P[u++]=(v&3)<<6|w&63;return q},fy=typeof ArrayBuffer=="function",Lp=(e,s)=>{if(typeof e!="string")return{type:"message",data:_g(e,s)};const i=e.charAt(0);return i==="b"?{type:"message",data:hy(e.substring(1),s)}:Rc[i]?e.length>1?{type:Rc[i],data:e.substring(1)}:{type:Rc[i]}:hp},hy=(e,s)=>{if(fy){const i=py(e);return _g(i,s)}else return{base64:!0,data:e}},_g=(e,s)=>{switch(s){case"blob":return e instanceof Blob?e:new Blob([e]);case"arraybuffer":default:return e instanceof ArrayBuffer?e:e.buffer}},Eg="",my=(e,s)=>{const i=e.length,l=new Array(i);let u=0;e.forEach((f,m)=>{Pp(f,!1,v=>{l[m]=v,++u===i&&s(l.join(Eg))})})},gy=(e,s)=>{const i=e.split(Eg),l=[];for(let u=0;u<i.length;u++){const f=Lp(i[u],s);if(l.push(f),f.type==="error")break}return l};function xy(){return new TransformStream({transform(e,s){uy(e,i=>{const l=i.length;let u;if(l<126)u=new Uint8Array(1),new DataView(u.buffer).setUint8(0,l);else if(l<65536){u=new Uint8Array(3);const f=new DataView(u.buffer);f.setUint8(0,126),f.setUint16(1,l)}else{u=new Uint8Array(9);const f=new DataView(u.buffer);f.setUint8(0,127),f.setBigUint64(1,BigInt(l))}e.data&&typeof e.data!="string"&&(u[0]|=128),s.enqueue(u),s.enqueue(i)})}})}let Tu;function dc(e){return e.reduce((s,i)=>s+i.length,0)}function uc(e,s){if(e[0].length===s)return e.shift();const i=new Uint8Array(s);let l=0;for(let u=0;u<s;u++)i[u]=e[0][l++],l===e[0].length&&(e.shift(),l=0);return e.length&&l<e[0].length&&(e[0]=e[0].slice(l)),i}function yy(e,s){Tu||(Tu=new TextDecoder);const i=[];let l=0,u=-1,f=!1;return new TransformStream({transform(m,v){for(i.push(m);;){if(l===0){if(dc(i)<1)break;const w=uc(i,1);f=(w[0]&128)===128,u=w[0]&127,u<126?l=3:u===126?l=1:l=2}else if(l===1){if(dc(i)<2)break;const w=uc(i,2);u=new DataView(w.buffer,w.byteOffset,w.length).getUint16(0),l=3}else if(l===2){if(dc(i)<8)break;const w=uc(i,8),q=new DataView(w.buffer,w.byteOffset,w.length),P=q.getUint32(0);if(P>Math.pow(2,21)-1){v.enqueue(hp);break}u=P*Math.pow(2,32)+q.getUint32(4),l=3}else{if(dc(i)<u)break;const w=uc(i,u);v.enqueue(Lp(f?w:Tu.decode(w),s)),l=0}if(u===0||u>e){v.enqueue(hp);break}}}})}const Cg=4;function Jt(e){if(e)return by(e)}function by(e){for(var s in Jt.prototype)e[s]=Jt.prototype[s];return e}Jt.prototype.on=Jt.prototype.addEventListener=function(e,s){return this._callbacks=this._callbacks||{},(this._callbacks["$"+e]=this._callbacks["$"+e]||[]).push(s),this};Jt.prototype.once=function(e,s){function i(){this.off(e,i),s.apply(this,arguments)}return i.fn=s,this.on(e,i),this};Jt.prototype.off=Jt.prototype.removeListener=Jt.prototype.removeAllListeners=Jt.prototype.removeEventListener=function(e,s){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var i=this._callbacks["$"+e];if(!i)return this;if(arguments.length==1)return delete this._callbacks["$"+e],this;for(var l,u=0;u<i.length;u++)if(l=i[u],l===s||l.fn===s){i.splice(u,1);break}return i.length===0&&delete this._callbacks["$"+e],this};Jt.prototype.emit=function(e){this._callbacks=this._callbacks||{};for(var s=new Array(arguments.length-1),i=this._callbacks["$"+e],l=1;l<arguments.length;l++)s[l-1]=arguments[l];if(i){i=i.slice(0);for(var l=0,u=i.length;l<u;++l)i[l].apply(this,s)}return this};Jt.prototype.emitReserved=Jt.prototype.emit;Jt.prototype.listeners=function(e){return this._callbacks=this._callbacks||{},this._callbacks["$"+e]||[]};Jt.prototype.hasListeners=function(e){return!!this.listeners(e).length};const Zc=typeof Promise=="function"&&typeof Promise.resolve=="function"?s=>Promise.resolve().then(s):(s,i)=>i(s,0),gr=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),vy="arraybuffer";function $g(e,...s){return s.reduce((i,l)=>(e.hasOwnProperty(l)&&(i[l]=e[l]),i),{})}const wy=gr.setTimeout,Sy=gr.clearTimeout;function ed(e,s){s.useNativeTimers?(e.setTimeoutFn=wy.bind(gr),e.clearTimeoutFn=Sy.bind(gr)):(e.setTimeoutFn=gr.setTimeout.bind(gr),e.clearTimeoutFn=gr.clearTimeout.bind(gr))}const jy=1.33;function Ny(e){return typeof e=="string"?ky(e):Math.ceil((e.byteLength||e.size)*jy)}function ky(e){let s=0,i=0;for(let l=0,u=e.length;l<u;l++)s=e.charCodeAt(l),s<128?i+=1:s<2048?i+=2:s<55296||s>=57344?i+=3:(l++,i+=4);return i}function Ig(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function _y(e){let s="";for(let i in e)e.hasOwnProperty(i)&&(s.length&&(s+="&"),s+=encodeURIComponent(i)+"="+encodeURIComponent(e[i]));return s}function Ey(e){let s={},i=e.split("&");for(let l=0,u=i.length;l<u;l++){let f=i[l].split("=");s[decodeURIComponent(f[0])]=decodeURIComponent(f[1])}return s}class Cy extends Error{constructor(s,i,l){super(s),this.description=i,this.context=l,this.type="TransportError"}}class zp extends Jt{constructor(s){super(),this.writable=!1,ed(this,s),this.opts=s,this.query=s.query,this.socket=s.socket,this.supportsBinary=!s.forceBase64}onError(s,i,l){return super.emitReserved("error",new Cy(s,i,l)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(s){this.readyState==="open"&&this.write(s)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(s){const i=Lp(s,this.socket.binaryType);this.onPacket(i)}onPacket(s){super.emitReserved("packet",s)}onClose(s){this.readyState="closed",super.emitReserved("close",s)}pause(s){}createUri(s,i={}){return s+"://"+this._hostname()+this._port()+this.opts.path+this._query(i)}_hostname(){const s=this.opts.hostname;return s.indexOf(":")===-1?s:"["+s+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(s){const i=_y(s);return i.length?"?"+i:""}}class $y extends zp{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(s){this.readyState="pausing";const i=()=>{this.readyState="paused",s()};if(this._polling||!this.writable){let l=0;this._polling&&(l++,this.once("pollComplete",function(){--l||i()})),this.writable||(l++,this.once("drain",function(){--l||i()}))}else i()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(s){const i=l=>{if(this.readyState==="opening"&&l.type==="open"&&this.onOpen(),l.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(l)};gy(s,this.socket.binaryType).forEach(i),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const s=()=>{this.write([{type:"close"}])};this.readyState==="open"?s():this.once("open",s)}write(s){this.writable=!1,my(s,i=>{this.doWrite(i,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const s=this.opts.secure?"https":"http",i=this.query||{};return this.opts.timestampRequests!==!1&&(i[this.opts.timestampParam]=Ig()),!this.supportsBinary&&!i.sid&&(i.b64=1),this.createUri(s,i)}}let Rg=!1;try{Rg=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const Iy=Rg;function Ry(){}class Ay extends $y{constructor(s){if(super(s),typeof location<"u"){const i=location.protocol==="https:";let l=location.port;l||(l=i?"443":"80"),this.xd=typeof location<"u"&&s.hostname!==location.hostname||l!==s.port}}doWrite(s,i){const l=this.request({method:"POST",data:s});l.on("success",i),l.on("error",(u,f)=>{this.onError("xhr post error",u,f)})}doPoll(){const s=this.request();s.on("data",this.onData.bind(this)),s.on("error",(i,l)=>{this.onError("xhr poll error",i,l)}),this.pollXhr=s}}class es extends Jt{constructor(s,i,l){super(),this.createRequest=s,ed(this,l),this._opts=l,this._method=l.method||"GET",this._uri=i,this._data=l.data!==void 0?l.data:null,this._create()}_create(){var s;const i=$g(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");i.xdomain=!!this._opts.xd;const l=this._xhr=this.createRequest(i);try{l.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){l.setDisableHeaderCheck&&l.setDisableHeaderCheck(!0);for(let u in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(u)&&l.setRequestHeader(u,this._opts.extraHeaders[u])}}catch{}if(this._method==="POST")try{l.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{l.setRequestHeader("Accept","*/*")}catch{}(s=this._opts.cookieJar)===null||s===void 0||s.addCookies(l),"withCredentials"in l&&(l.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(l.timeout=this._opts.requestTimeout),l.onreadystatechange=()=>{var u;l.readyState===3&&((u=this._opts.cookieJar)===null||u===void 0||u.parseCookies(l.getResponseHeader("set-cookie"))),l.readyState===4&&(l.status===200||l.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof l.status=="number"?l.status:0)},0))},l.send(this._data)}catch(u){this.setTimeoutFn(()=>{this._onError(u)},0);return}typeof document<"u"&&(this._index=es.requestsCount++,es.requests[this._index]=this)}_onError(s){this.emitReserved("error",s,this._xhr),this._cleanup(!0)}_cleanup(s){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=Ry,s)try{this._xhr.abort()}catch{}typeof document<"u"&&delete es.requests[this._index],this._xhr=null}}_onLoad(){const s=this._xhr.responseText;s!==null&&(this.emitReserved("data",s),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}es.requestsCount=0;es.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",tm);else if(typeof addEventListener=="function"){const e="onpagehide"in gr?"pagehide":"unload";addEventListener(e,tm,!1)}}function tm(){for(let e in es.requests)es.requests.hasOwnProperty(e)&&es.requests[e].abort()}const Ty=(function(){const e=Ag({xdomain:!1});return e&&e.responseType!==null})();class My extends Ay{constructor(s){super(s);const i=s&&s.forceBase64;this.supportsBinary=Ty&&!i}request(s={}){return Object.assign(s,{xd:this.xd},this.opts),new es(Ag,this.uri(),s)}}function Ag(e){const s=e.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!s||Iy))return new XMLHttpRequest}catch{}if(!s)try{return new gr[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const Tg=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class Py extends zp{get name(){return"websocket"}doOpen(){const s=this.uri(),i=this.opts.protocols,l=Tg?{}:$g(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(l.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(s,i,l)}catch(u){return this.emitReserved("error",u)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=s=>this.onClose({description:"websocket connection closed",context:s}),this.ws.onmessage=s=>this.onData(s.data),this.ws.onerror=s=>this.onError("websocket error",s)}write(s){this.writable=!1;for(let i=0;i<s.length;i++){const l=s[i],u=i===s.length-1;Pp(l,this.supportsBinary,f=>{try{this.doWrite(l,f)}catch{}u&&Zc(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const s=this.opts.secure?"wss":"ws",i=this.query||{};return this.opts.timestampRequests&&(i[this.opts.timestampParam]=Ig()),this.supportsBinary||(i.b64=1),this.createUri(s,i)}}const Mu=gr.WebSocket||gr.MozWebSocket;class Ly extends Py{createSocket(s,i,l){return Tg?new Mu(s,i,l):i?new Mu(s,i):new Mu(s)}doWrite(s,i){this.ws.send(i)}}class zy extends zp{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(s){return this.emitReserved("error",s)}this._transport.closed.then(()=>{this.onClose()}).catch(s=>{this.onError("webtransport error",s)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(s=>{const i=yy(Number.MAX_SAFE_INTEGER,this.socket.binaryType),l=s.readable.pipeThrough(i).getReader(),u=xy();u.readable.pipeTo(s.writable),this._writer=u.writable.getWriter();const f=()=>{l.read().then(({done:v,value:w})=>{v||(this.onPacket(w),f())}).catch(v=>{})};f();const m={type:"open"};this.query.sid&&(m.data=`{"sid":"${this.query.sid}"}`),this._writer.write(m).then(()=>this.onOpen())})})}write(s){this.writable=!1;for(let i=0;i<s.length;i++){const l=s[i],u=i===s.length-1;this._writer.write(l).then(()=>{u&&Zc(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var s;(s=this._transport)===null||s===void 0||s.close()}}const Oy={websocket:Ly,webtransport:zy,polling:My},Fy=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,Dy=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function mp(e){if(e.length>8e3)throw"URI too long";const s=e,i=e.indexOf("["),l=e.indexOf("]");i!=-1&&l!=-1&&(e=e.substring(0,i)+e.substring(i,l).replace(/:/g,";")+e.substring(l,e.length));let u=Fy.exec(e||""),f={},m=14;for(;m--;)f[Dy[m]]=u[m]||"";return i!=-1&&l!=-1&&(f.source=s,f.host=f.host.substring(1,f.host.length-1).replace(/;/g,":"),f.authority=f.authority.replace("[","").replace("]","").replace(/;/g,":"),f.ipv6uri=!0),f.pathNames=By(f,f.path),f.queryKey=Hy(f,f.query),f}function By(e,s){const i=/\/{2,9}/g,l=s.replace(i,"/").split("/");return(s.slice(0,1)=="/"||s.length===0)&&l.splice(0,1),s.slice(-1)=="/"&&l.splice(l.length-1,1),l}function Hy(e,s){const i={};return s.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(l,u,f){u&&(i[u]=f)}),i}const gp=typeof addEventListener=="function"&&typeof removeEventListener=="function",Ac=[];gp&&addEventListener("offline",()=>{Ac.forEach(e=>e())},!1);let Mg=class ki extends Jt{constructor(s,i={}){var l,u;if(super(),this.binaryType=vy,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,s&&typeof s=="object"&&(i=s,s=null),s){const f=mp(s);i.hostname=f.host,i.secure=f.protocol==="https"||f.protocol==="wss",i.port=f.port,f.query&&(i.query=f.query)}else i.host&&(i.hostname=mp(i.host).host);if(ed(this,i),this.secure=i.secure!=null?i.secure:typeof location<"u"&&location.protocol==="https:",i.hostname&&!i.port&&(i.port=this.secure?"443":"80"),this.hostname=i.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=i.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),i.transportImplementations&&i.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");i.transportImplementations||!((l=i.transports)===null||l===void 0)&&l.length&&typeof i.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((u=i.transportImplementations)!==null&&u!==void 0?u:i.transports).forEach(f=>{const m=f.prototype.name;this.transports.push(m),this._transportsByName[m]=f})):(this.transports=i.transports?[...i.transports]:["polling","websocket","webtransport"],this._transportsByName=Oy),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},i),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=Ey(this.opts.query)),gp&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},Ac.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(s){const i=Object.assign({},this.opts.query);i.EIO=Cg,i.transport=s,this.id&&(i.sid=this.id);const l=Object.assign({},this.opts,{query:i,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[s]);return new this._transportsByName[s](l)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const s=this.opts.rememberUpgrade&&ki.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const i=this.createTransport(s);i.open(),this.setTransport(i)}setTransport(s){this.transport&&this.transport.removeAllListeners(),this.transport=s,s.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",i=>this._onClose("transport close",i))}_probe(s){let i=this.createTransport(s),l=!1;ki.priorWebsocketSuccess=!1;const u=()=>{l||(i.send([{type:"ping",data:"probe"}]),i.once("packet",O=>{if(!l)if(O.type==="pong"&&O.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",i),!i)return;ki.priorWebsocketSuccess=i.name==="websocket",this.transport.pause(()=>{l||this.readyState!=="closed"&&(P(),this.setTransport(i),i.send([{type:"upgrade"}]),this.emitReserved("upgrade",i),i=null,this.upgrading=!1,this.flush())})}else{const X=new Error("probe error");X.transport=i.name,this.emitReserved("upgradeError",X)}}))};function f(){l||(l=!0,P(),i.close(),i=null)}const m=O=>{const X=new Error("probe error: "+O);X.transport=i.name,f(),this.emitReserved("upgradeError",X)};function v(){m("transport closed")}function w(){m("socket closed")}function q(O){i&&O.name!==i.name&&f()}const P=()=>{i.removeListener("open",u),i.removeListener("error",m),i.removeListener("close",v),this.off("close",w),this.off("upgrading",q)};i.once("open",u),i.once("error",m),i.once("close",v),this.once("close",w),this.once("upgrading",q),this._upgrades.indexOf("webtransport")!==-1&&s!=="webtransport"?this.setTimeoutFn(()=>{l||i.open()},200):i.open()}onOpen(){if(this.readyState="open",ki.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let s=0;s<this._upgrades.length;s++)this._probe(this._upgrades[s])}_onPacket(s){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",s),this.emitReserved("heartbeat"),s.type){case"open":this.onHandshake(JSON.parse(s.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const i=new Error("server error");i.code=s.data,this._onError(i);break;case"message":this.emitReserved("data",s.data),this.emitReserved("message",s.data);break}}onHandshake(s){this.emitReserved("handshake",s),this.id=s.sid,this.transport.query.sid=s.sid,this._upgrades=this._filterUpgrades(s.upgrades),this._pingInterval=s.pingInterval,this._pingTimeout=s.pingTimeout,this._maxPayload=s.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const s=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+s,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},s),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const s=this._getWritablePackets();this.transport.send(s),this._prevBufferLen=s.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let i=1;for(let l=0;l<this.writeBuffer.length;l++){const u=this.writeBuffer[l].data;if(u&&(i+=Ny(u)),l>0&&i>this._maxPayload)return this.writeBuffer.slice(0,l);i+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const s=Date.now()>this._pingTimeoutTime;return s&&(this._pingTimeoutTime=0,Zc(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),s}write(s,i,l){return this._sendPacket("message",s,i,l),this}send(s,i,l){return this._sendPacket("message",s,i,l),this}_sendPacket(s,i,l,u){if(typeof i=="function"&&(u=i,i=void 0),typeof l=="function"&&(u=l,l=null),this.readyState==="closing"||this.readyState==="closed")return;l=l||{},l.compress=l.compress!==!1;const f={type:s,data:i,options:l};this.emitReserved("packetCreate",f),this.writeBuffer.push(f),u&&this.once("flush",u),this.flush()}close(){const s=()=>{this._onClose("forced close"),this.transport.close()},i=()=>{this.off("upgrade",i),this.off("upgradeError",i),s()},l=()=>{this.once("upgrade",i),this.once("upgradeError",i)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?l():s()}):this.upgrading?l():s()),this}_onError(s){if(ki.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",s),this._onClose("transport error",s)}_onClose(s,i){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),gp&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const l=Ac.indexOf(this._offlineEventListener);l!==-1&&Ac.splice(l,1)}this.readyState="closed",this.id=null,this.emitReserved("close",s,i),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(s){const i=[];for(let l=0;l<s.length;l++)~this.transports.indexOf(s[l])&&i.push(s[l]);return i}};Mg.protocol=Cg;function Uy(e,s="",i){let l=e;i=i||typeof location<"u"&&location,e==null&&(e=i.protocol+"//"+i.host),typeof e=="string"&&(e.charAt(0)==="/"&&(e.charAt(1)==="/"?e=i.protocol+e:e=i.host+e),/^(https?|wss?):\/\//.test(e)||(typeof i<"u"?e=i.protocol+"//"+e:e="https://"+e),l=mp(e)),l.port||(/^(http|ws)$/.test(l.protocol)?l.port="80":/^(http|ws)s$/.test(l.protocol)&&(l.port="443")),l.path=l.path||"/";const f=l.host.indexOf(":")!==-1?"["+l.host+"]":l.host;return l.id=l.protocol+"://"+f+":"+l.port+s,l.href=l.protocol+"://"+f+(i&&i.port===l.port?"":":"+l.port),l}const Wy=typeof ArrayBuffer=="function",Vy=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e.buffer instanceof ArrayBuffer,Pg=Object.prototype.toString,Gy=typeof Blob=="function"||typeof Blob<"u"&&Pg.call(Blob)==="[object BlobConstructor]",qy=typeof File=="function"||typeof File<"u"&&Pg.call(File)==="[object FileConstructor]";function Op(e){return Wy&&(e instanceof ArrayBuffer||Vy(e))||Gy&&e instanceof Blob||qy&&e instanceof File}function Tc(e,s){if(!e||typeof e!="object")return!1;if(Array.isArray(e)){for(let i=0,l=e.length;i<l;i++)if(Tc(e[i]))return!0;return!1}if(Op(e))return!0;if(e.toJSON&&typeof e.toJSON=="function"&&arguments.length===1)return Tc(e.toJSON(),!0);for(const i in e)if(Object.prototype.hasOwnProperty.call(e,i)&&Tc(e[i]))return!0;return!1}function Ky(e){const s=[],i=e.data,l=e;return l.data=Mc(i,s),l.attachments=s.length,{packet:l,buffers:s}}function Mc(e,s,i){if(!e)return e;if(Op(e)){const l={_placeholder:!0,num:s.length};return s.push(e),l}else if(Array.isArray(e)){const l=new Array(e.length);for(let u=0;u<e.length;u++)l[u]=Mc(e[u],s);return l}else if(typeof e=="object"&&!(e instanceof Date)){if(e.toJSON&&typeof e.toJSON=="function"&&!i)return Mc(e.toJSON(),s,!0);const l={};for(const u in e)Object.prototype.hasOwnProperty.call(e,u)&&(l[u]=Mc(e[u],s));return l}return e}function Yy(e,s){return e.data=xp(e.data,s),delete e.attachments,e}function xp(e,s){if(!e)return e;if(e&&e._placeholder===!0){if(typeof e.num=="number"&&e.num>=0&&e.num<s.length)return s[e.num];throw new Error("illegal attachments")}else if(Array.isArray(e))for(let i=0;i<e.length;i++)e[i]=xp(e[i],s);else if(typeof e=="object")for(const i in e)Object.prototype.hasOwnProperty.call(e,i)&&(e[i]=xp(e[i],s));return e}const Qy=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var st;(function(e){e[e.CONNECT=0]="CONNECT",e[e.DISCONNECT=1]="DISCONNECT",e[e.EVENT=2]="EVENT",e[e.ACK=3]="ACK",e[e.CONNECT_ERROR=4]="CONNECT_ERROR",e[e.BINARY_EVENT=5]="BINARY_EVENT",e[e.BINARY_ACK=6]="BINARY_ACK"})(st||(st={}));class Xy{constructor(s){this.replacer=s}encode(s){return(s.type===st.EVENT||s.type===st.ACK)&&Tc(s)?this.encodeAsBinary({type:s.type===st.EVENT?st.BINARY_EVENT:st.BINARY_ACK,nsp:s.nsp,data:s.data,id:s.id}):[this.encodeAsString(s)]}encodeAsString(s){let i=""+s.type;return(s.type===st.BINARY_EVENT||s.type===st.BINARY_ACK)&&(i+=s.attachments+"-"),s.nsp&&s.nsp!=="/"&&(i+=s.nsp+","),s.id!=null&&(i+=s.id),s.data!=null&&(i+=JSON.stringify(s.data,this.replacer)),i}encodeAsBinary(s){const i=Ky(s),l=this.encodeAsString(i.packet),u=i.buffers;return u.unshift(l),u}}class Fp extends Jt{constructor(s){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof s=="function"?{reviver:s}:s)}add(s){let i;if(typeof s=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");i=this.decodeString(s);const l=i.type===st.BINARY_EVENT;l||i.type===st.BINARY_ACK?(i.type=l?st.EVENT:st.ACK,this.reconstructor=new Jy(i)):super.emitReserved("decoded",i)}else if(Op(s)||s.base64)if(this.reconstructor)i=this.reconstructor.takeBinaryData(s),i&&(this.reconstructor=null,super.emitReserved("decoded",i));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+s)}decodeString(s){let i=0;const l={type:Number(s.charAt(0))};if(st[l.type]===void 0)throw new Error("unknown packet type "+l.type);if(l.type===st.BINARY_EVENT||l.type===st.BINARY_ACK){const f=i+1;for(;s.charAt(++i)!=="-"&&i!=s.length;);const m=s.substring(f,i);if(m!=Number(m)||s.charAt(i)!=="-")throw new Error("Illegal attachments");const v=Number(m);if(!Zy(v)||v<1)throw new Error("Illegal attachments");if(v>this.opts.maxAttachments)throw new Error("too many attachments");l.attachments=v}if(s.charAt(i+1)==="/"){const f=i+1;for(;++i&&!(s.charAt(i)===","||i===s.length););l.nsp=s.substring(f,i)}else l.nsp="/";const u=s.charAt(i+1);if(u!==""&&Number(u)==u){const f=i+1;for(;++i;){const m=s.charAt(i);if(m==null||Number(m)!=m){--i;break}if(i===s.length)break}l.id=Number(s.substring(f,i+1))}if(s.charAt(++i)){const f=this.tryParse(s.substr(i));if(Fp.isPayloadValid(l.type,f))l.data=f;else throw new Error("invalid payload")}return l}tryParse(s){try{return JSON.parse(s,this.opts.reviver)}catch{return!1}}static isPayloadValid(s,i){switch(s){case st.CONNECT:return nm(i);case st.DISCONNECT:return i===void 0;case st.CONNECT_ERROR:return typeof i=="string"||nm(i);case st.EVENT:case st.BINARY_EVENT:return Array.isArray(i)&&(typeof i[0]=="number"||typeof i[0]=="string"&&Qy.indexOf(i[0])===-1);case st.ACK:case st.BINARY_ACK:return Array.isArray(i)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class Jy{constructor(s){this.packet=s,this.buffers=[],this.reconPack=s}takeBinaryData(s){if(this.buffers.push(s),this.buffers.length===this.reconPack.attachments){const i=Yy(this.reconPack,this.buffers);return this.finishedReconstruction(),i}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const Zy=Number.isInteger||function(e){return typeof e=="number"&&isFinite(e)&&Math.floor(e)===e};function nm(e){return Object.prototype.toString.call(e)==="[object Object]"}const e1=Object.freeze(Object.defineProperty({__proto__:null,Decoder:Fp,Encoder:Xy,get PacketType(){return st}},Symbol.toStringTag,{value:"Module"}));function Ir(e,s,i){return e.on(s,i),function(){e.off(s,i)}}const t1=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class Lg extends Jt{constructor(s,i,l){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=s,this.nsp=i,l&&l.auth&&(this.auth=l.auth),this._opts=Object.assign({},l),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const s=this.io;this.subs=[Ir(s,"open",this.onopen.bind(this)),Ir(s,"packet",this.onpacket.bind(this)),Ir(s,"error",this.onerror.bind(this)),Ir(s,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...s){return s.unshift("message"),this.emit.apply(this,s),this}emit(s,...i){var l,u,f;if(t1.hasOwnProperty(s))throw new Error('"'+s.toString()+'" is a reserved event name');if(i.unshift(s),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(i),this;const m={type:st.EVENT,data:i};if(m.options={},m.options.compress=this.flags.compress!==!1,typeof i[i.length-1]=="function"){const P=this.ids++,O=i.pop();this._registerAckCallback(P,O),m.id=P}const v=(u=(l=this.io.engine)===null||l===void 0?void 0:l.transport)===null||u===void 0?void 0:u.writable,w=this.connected&&!(!((f=this.io.engine)===null||f===void 0)&&f._hasPingExpired());return this.flags.volatile&&!v||(w?(this.notifyOutgoingListeners(m),this.packet(m)):this.sendBuffer.push(m)),this.flags={},this}_registerAckCallback(s,i){var l;const u=(l=this.flags.timeout)!==null&&l!==void 0?l:this._opts.ackTimeout;if(u===void 0){this.acks[s]=i;return}const f=this.io.setTimeoutFn(()=>{delete this.acks[s];for(let v=0;v<this.sendBuffer.length;v++)this.sendBuffer[v].id===s&&this.sendBuffer.splice(v,1);i.call(this,new Error("operation has timed out"))},u),m=(...v)=>{this.io.clearTimeoutFn(f),i.apply(this,v)};m.withError=!0,this.acks[s]=m}emitWithAck(s,...i){return new Promise((l,u)=>{const f=(m,v)=>m?u(m):l(v);f.withError=!0,i.push(f),this.emit(s,...i)})}_addToQueue(s){let i;typeof s[s.length-1]=="function"&&(i=s.pop());const l={id:this._queueSeq++,tryCount:0,pending:!1,args:s,flags:Object.assign({fromQueue:!0},this.flags)};s.push((u,...f)=>(this._queue[0],u!==null?l.tryCount>this._opts.retries&&(this._queue.shift(),i&&i(u)):(this._queue.shift(),i&&i(null,...f)),l.pending=!1,this._drainQueue())),this._queue.push(l),this._drainQueue()}_drainQueue(s=!1){if(!this.connected||this._queue.length===0)return;const i=this._queue[0];i.pending&&!s||(i.pending=!0,i.tryCount++,this.flags=i.flags,this.emit.apply(this,i.args))}packet(s){s.nsp=this.nsp,this.io._packet(s)}onopen(){typeof this.auth=="function"?this.auth(s=>{this._sendConnectPacket(s)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(s){this.packet({type:st.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},s):s})}onerror(s){this.connected||this.emitReserved("connect_error",s)}onclose(s,i){this.connected=!1,delete this.id,this.emitReserved("disconnect",s,i),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(s=>{if(!this.sendBuffer.some(l=>String(l.id)===s)){const l=this.acks[s];delete this.acks[s],l.withError&&l.call(this,new Error("socket has been disconnected"))}})}onpacket(s){if(s.nsp===this.nsp)switch(s.type){case st.CONNECT:s.data&&s.data.sid?this.onconnect(s.data.sid,s.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case st.EVENT:case st.BINARY_EVENT:this.onevent(s);break;case st.ACK:case st.BINARY_ACK:this.onack(s);break;case st.DISCONNECT:this.ondisconnect();break;case st.CONNECT_ERROR:this.destroy();const l=new Error(s.data.message);l.data=s.data.data,this.emitReserved("connect_error",l);break}}onevent(s){const i=s.data||[];s.id!=null&&i.push(this.ack(s.id)),this.connected?this.emitEvent(i):this.receiveBuffer.push(Object.freeze(i))}emitEvent(s){if(this._anyListeners&&this._anyListeners.length){const i=this._anyListeners.slice();for(const l of i)l.apply(this,s)}super.emit.apply(this,s),this._pid&&s.length&&typeof s[s.length-1]=="string"&&(this._lastOffset=s[s.length-1])}ack(s){const i=this;let l=!1;return function(...u){l||(l=!0,i.packet({type:st.ACK,id:s,data:u}))}}onack(s){const i=this.acks[s.id];typeof i=="function"&&(delete this.acks[s.id],i.withError&&s.data.unshift(null),i.apply(this,s.data))}onconnect(s,i){this.id=s,this.recovered=i&&this._pid===i,this._pid=i,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(s=>this.emitEvent(s)),this.receiveBuffer=[],this.sendBuffer.forEach(s=>{this.notifyOutgoingListeners(s),this.packet(s)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(s=>s()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:st.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(s){return this.flags.compress=s,this}get volatile(){return this.flags.volatile=!0,this}timeout(s){return this.flags.timeout=s,this}onAny(s){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(s),this}prependAny(s){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(s),this}offAny(s){if(!this._anyListeners)return this;if(s){const i=this._anyListeners;for(let l=0;l<i.length;l++)if(s===i[l])return i.splice(l,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(s){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(s),this}prependAnyOutgoing(s){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(s),this}offAnyOutgoing(s){if(!this._anyOutgoingListeners)return this;if(s){const i=this._anyOutgoingListeners;for(let l=0;l<i.length;l++)if(s===i[l])return i.splice(l,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(s){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const i=this._anyOutgoingListeners.slice();for(const l of i)l.apply(this,s.data)}}}function Li(e){e=e||{},this.ms=e.min||100,this.max=e.max||1e4,this.factor=e.factor||2,this.jitter=e.jitter>0&&e.jitter<=1?e.jitter:0,this.attempts=0}Li.prototype.duration=function(){var e=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var s=Math.random(),i=Math.floor(s*this.jitter*e);e=(Math.floor(s*10)&1)==0?e-i:e+i}return Math.min(e,this.max)|0};Li.prototype.reset=function(){this.attempts=0};Li.prototype.setMin=function(e){this.ms=e};Li.prototype.setMax=function(e){this.max=e};Li.prototype.setJitter=function(e){this.jitter=e};class yp extends Jt{constructor(s,i){var l;super(),this.nsps={},this.subs=[],s&&typeof s=="object"&&(i=s,s=void 0),i=i||{},i.path=i.path||"/socket.io",this.opts=i,ed(this,i),this.reconnection(i.reconnection!==!1),this.reconnectionAttempts(i.reconnectionAttempts||1/0),this.reconnectionDelay(i.reconnectionDelay||1e3),this.reconnectionDelayMax(i.reconnectionDelayMax||5e3),this.randomizationFactor((l=i.randomizationFactor)!==null&&l!==void 0?l:.5),this.backoff=new Li({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(i.timeout==null?2e4:i.timeout),this._readyState="closed",this.uri=s;const u=i.parser||e1;this.encoder=new u.Encoder,this.decoder=new u.Decoder,this._autoConnect=i.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(s){return arguments.length?(this._reconnection=!!s,s||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(s){return s===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=s,this)}reconnectionDelay(s){var i;return s===void 0?this._reconnectionDelay:(this._reconnectionDelay=s,(i=this.backoff)===null||i===void 0||i.setMin(s),this)}randomizationFactor(s){var i;return s===void 0?this._randomizationFactor:(this._randomizationFactor=s,(i=this.backoff)===null||i===void 0||i.setJitter(s),this)}reconnectionDelayMax(s){var i;return s===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=s,(i=this.backoff)===null||i===void 0||i.setMax(s),this)}timeout(s){return arguments.length?(this._timeout=s,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(s){if(~this._readyState.indexOf("open"))return this;this.engine=new Mg(this.uri,this.opts);const i=this.engine,l=this;this._readyState="opening",this.skipReconnect=!1;const u=Ir(i,"open",function(){l.onopen(),s&&s()}),f=v=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",v),s?s(v):this.maybeReconnectOnOpen()},m=Ir(i,"error",f);if(this._timeout!==!1){const v=this._timeout,w=this.setTimeoutFn(()=>{u(),f(new Error("timeout")),i.close()},v);this.opts.autoUnref&&w.unref(),this.subs.push(()=>{this.clearTimeoutFn(w)})}return this.subs.push(u),this.subs.push(m),this}connect(s){return this.open(s)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const s=this.engine;this.subs.push(Ir(s,"ping",this.onping.bind(this)),Ir(s,"data",this.ondata.bind(this)),Ir(s,"error",this.onerror.bind(this)),Ir(s,"close",this.onclose.bind(this)),Ir(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(s){try{this.decoder.add(s)}catch(i){this.onclose("parse error",i)}}ondecoded(s){Zc(()=>{this.emitReserved("packet",s)},this.setTimeoutFn)}onerror(s){this.emitReserved("error",s)}socket(s,i){let l=this.nsps[s];return l?this._autoConnect&&!l.active&&l.connect():(l=new Lg(this,s,i),this.nsps[s]=l),l}_destroy(s){const i=Object.keys(this.nsps);for(const l of i)if(this.nsps[l].active)return;this._close()}_packet(s){const i=this.encoder.encode(s);for(let l=0;l<i.length;l++)this.engine.write(i[l],s.options)}cleanup(){this.subs.forEach(s=>s()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(s,i){var l;this.cleanup(),(l=this.engine)===null||l===void 0||l.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",s,i),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const s=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const i=this.backoff.duration();this._reconnecting=!0;const l=this.setTimeoutFn(()=>{s.skipReconnect||(this.emitReserved("reconnect_attempt",s.backoff.attempts),!s.skipReconnect&&s.open(u=>{u?(s._reconnecting=!1,s.reconnect(),this.emitReserved("reconnect_error",u)):s.onreconnect()}))},i);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}}onreconnect(){const s=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",s)}}const ka={};function Pc(e,s){typeof e=="object"&&(s=e,e=void 0),s=s||{};const i=Uy(e,s.path||"/socket.io"),l=i.source,u=i.id,f=i.path,m=ka[u]&&f in ka[u].nsps,v=s.forceNew||s["force new connection"]||s.multiplex===!1||m;let w;return v?w=new yp(l,s):(ka[u]||(ka[u]=new yp(l,s)),w=ka[u]),i.query&&!s.query&&(s.query=i.queryKey),w.socket(i.path,s)}Object.assign(Pc,{Manager:yp,Socket:Lg,io:Pc,connect:Pc});const Bo="";async function oe(e,{method:s="GET",token:i,body:l,headers:u={}}={}){const f=await fetch(`${Bo}${e}`,{method:s,cache:"no-store",headers:{"Content-Type":"application/json",...i?{Authorization:`Bearer ${i}`}:{},...u},body:l?JSON.stringify(l):void 0}),m=await f.json().catch(()=>({}));if(!f.ok){const v=new Error(m.error||`Falha na requisição (${f.status})`);throw v.status=f.status,v}return m}const Ee={login(e,s){return oe("/api/auth/login",{method:"POST",body:{email:e,password:s}})},getMe(e){return oe("/api/auth/me",{token:e})},logout(e){return e?oe("/api/auth/logout",{method:"POST",token:e}).catch(()=>{}):Promise.resolve()},changePassword(e,{currentPassword:s,newPassword:i}){return oe("/api/auth/change-password",{method:"POST",token:e,body:{current_password:s,new_password:i}})},getUsers(e){return oe("/api/users",{token:e})},createUser(e,{name:s,email:i,password:l,role:u}){return oe("/api/users",{method:"POST",token:e,body:{name:s,email:i,password:l,role:u}})},updateUser(e,s,i){return oe(`/api/users/${s}`,{method:"PUT",token:e,body:i})},deleteUser(e,s){return oe(`/api/users/${s}`,{method:"DELETE",token:e})},getAuditLogs(e,{category:s="ALL",q:i="",machineId:l=null,userId:u=null,actorEmail:f="",dateFrom:m="",dateTo:v="",limit:w=100,offset:q=0}={}){const P=new URLSearchParams;s&&s!=="ALL"&&P.set("category",String(s)),i&&String(i).trim()&&P.set("q",String(i).trim()),l&&P.set("machine_id",String(l)),u&&P.set("user_id",String(u)),f&&String(f).trim()&&P.set("actor_email",String(f).trim()),m&&String(m).trim()&&P.set("date_from",String(m).trim()),v&&String(v).trim()&&P.set("date_to",String(v).trim()),w&&P.set("limit",String(w)),q>0&&P.set("offset",String(q));const O=P.toString();return oe(`/api/audit-logs${O?`?${O}`:""}`,{token:e})},getAuditActors(e){return oe("/api/audit-logs/actors",{token:e})},verifyAuditChain(e){return oe("/api/audit-logs/verify-chain",{method:"POST",token:e})},async exportAuditLogsCsv(e,{category:s="ALL",q:i="",machineId:l=null,userId:u=null,actorEmail:f="",dateFrom:m="",dateTo:v=""}={}){const w=new URLSearchParams;s&&s!=="ALL"&&w.set("category",String(s)),i&&String(i).trim()&&w.set("q",String(i).trim()),l&&w.set("machine_id",String(l)),u&&w.set("user_id",String(u)),f&&String(f).trim()&&w.set("actor_email",String(f).trim()),m&&String(m).trim()&&w.set("date_from",String(m).trim()),v&&String(v).trim()&&w.set("date_to",String(v).trim());const q=w.toString(),P=await fetch(`${Bo}/api/audit-logs/export${q?`?${q}`:""}`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!P.ok){const L=await P.json().catch(()=>({})),Y=new Error(L.error||`Falha ao exportar trilha (${P.status})`);throw Y.status=P.status,Y}const O=await P.blob(),X=P.headers.get("Content-Disposition")||"",me=/filename="?([^"]+)"?/i.exec(X),J=me?me[1]:`pulso-rmm-auditoria-forense-${new Date().toISOString().slice(0,10)}.csv`,Z=P.headers.get("X-Export-SHA256")||"";return{blob:O,filename:J,sha256:Z}},auditReportPrint(e,s){return oe("/api/audit-logs/audit-report-print",{method:"POST",token:e,body:s})},getInventoryChanges(e,{machineId:s,category:i,limit:l=200}={}){const u=new URLSearchParams;s&&u.set("machine_id",s),i&&i!=="ALL"&&u.set("category",i),l&&u.set("limit",l);const f=u.toString();return oe(`/api/inventory/changes${f?`?${f}`:""}`,{token:e})},getMachineSoftware(e,s){return oe(`/api/machines/${s}/software`,{token:e})},getFleetSoftware(e,{unitId:s=null,sectorId:i=null,scope:l=null,q:u=""}={}){const f=new URLSearchParams;s&&s!=="ALL"&&f.set("unit_id",String(s)),i&&i!=="ALL"&&f.set("sector_id",String(i)),l&&l!=="ALL"&&f.set("scope",String(l)),u&&String(u).trim()&&f.set("q",String(u).trim());const m=f.toString();return oe(`/api/inventory/software${m?`?${m}`:""}`,{token:e})},async downloadAgentInstaller(e){const s=await fetch(`${Bo}/api/agent/download`,{method:"GET",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!s.ok){const f=await s.json().catch(()=>({})),m=new Error(f.error||`Falha ao baixar instalador (${s.status})`);throw m.status=s.status,m}const i=await s.blob(),l=window.URL.createObjectURL(i),u=document.createElement("a");u.href=l,u.download="IpojucaRMM-Setup.exe",document.body.appendChild(u),u.click(),u.remove(),setTimeout(()=>window.URL.revokeObjectURL(l),4e3)},revokeMachine(e,s,i=!0,l=""){return oe(`/api/machines/${s}/revoke`,{method:"POST",token:e,body:{revoked:i,reason:l}})},getUnits(e){return oe("/api/units",{token:e})},createUnit(e,s){return oe("/api/units",{method:"POST",token:e,body:s})},updateUnit(e,s,i){return oe(`/api/units/${s}`,{method:"PUT",token:e,body:i})},applyCorporateTemplate(e,s){return oe(`/api/units/${s}/apply-corporate-template`,{method:"POST",token:e})},reorganizeUnitLayout(e,s,{floorLevel:i=null}={}){return oe(`/api/units/${s}/reorganize-layout`,{method:"POST",token:e,body:i?{floor_level:Number(i)}:{}})},deleteUnit(e,s,i={}){const l=new URLSearchParams;i.target_unit_id&&l.set("target_unit_id",i.target_unit_id),i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const u=l.toString();return oe(`/api/units/${s}${u?`?${u}`:""}`,{method:"DELETE",token:e,body:i})},createSector(e,s,i){return oe(`/api/units/${s}/sectors`,{method:"POST",token:e,body:i})},updateSector(e,s,i){return oe(`/api/sectors/${s}`,{method:"PUT",token:e,body:i})},deleteSector(e,s,i={}){const l=new URLSearchParams;i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const u=l.toString();return oe(`/api/sectors/${s}${u?`?${u}`:""}`,{method:"DELETE",token:e,body:i})},getMachines(e,{unitId:s,status:i}={}){const l=new URLSearchParams;s&&l.set("unit_id",s),i&&l.set("status",i);const u=l.toString();return oe(`/api/machines${u?`?${u}`:""}`,{token:e})},getMachineDiagnostics(e,s){return oe(`/api/machines/${s}/diagnostics`,{token:e})},refreshMachineTelemetryNow(e,s){return oe(`/api/machines/${s}/refresh-telemetry`,{method:"POST",token:e})},deleteMachine(e,s,{permanent:i=!1}={}){return oe(`/api/machines/${s}${i?"?permanent=true":""}`,{method:"DELETE",token:e})},getAgentVersionInfo(){return oe("/api/agent/version")},updateMachineAgent(e,s){return oe(`/api/machines/${s}/update-agent`,{method:"POST",token:e})},updateAllAgents(e){return oe("/api/agent/update-all",{method:"POST",token:e})},getMessagesInbox(e,{filter:s,unitId:i,neighborhood:l,q:u,sort:f,limit:m}={}){const v=new URLSearchParams;s&&s!=="ALL"&&v.set("filter",s),i&&v.set("unit_id",String(i)),l&&v.set("neighborhood",l),u&&v.set("q",u),f&&v.set("sort",f),m&&v.set("limit",String(m));const w=v.toString();return oe(`/api/messages/inbox${w?`?${w}`:""}`,{token:e})},getMachineMessages(e,s){return oe(`/api/machines/${s}/messages`,{token:e})},sendMachineMessage(e,s,i){return oe(`/api/machines/${s}/messages`,{method:"POST",token:e,body:{message:i}})},ackMachineMessages(e,s){return oe(`/api/machines/${s}/messages/ack`,{method:"POST",token:e})},updateMachineLocation(e,s,{unitId:i,sectorId:l}){return oe(`/api/machines/${s}/location`,{method:"POST",token:e,body:{unit_id:i,sector_id:l}})},getTaskCatalog(e){return oe("/api/catalog/tasks",{token:e})},getApprovedPrinters(e,s,i){const l=new URLSearchParams;s&&l.set("unit_id",s),i&&l.set("machine_id",i);const u=l.toString()?`?${l.toString()}`:"";return oe(`/api/printers${u}`,{token:e})},dispatchAuthorizedTask(e,{machineId:s,taskCode:i,parameters:l,reason:u}){return oe("/api/command",{method:"POST",token:e,body:{machine_id:s,task_code:i,parameters:l,reason:u}})},getAlerts(e){return oe("/api/alerts",{token:e})},getPolicyCatalog(e){return oe("/api/policies/catalog",{token:e})},createPolicyCategory(e,s){return oe("/api/policies/categories",{method:"POST",token:e,body:s})},updatePolicyCategory(e,s,i){return oe(`/api/policies/categories/${encodeURIComponent(s)}`,{method:"PUT",token:e,body:i})},resetPolicyCategory(e,s){return oe(`/api/policies/categories/${encodeURIComponent(s)}/reset`,{method:"POST",token:e})},deletePolicyCategory(e,s){return oe(`/api/policies/categories/${encodeURIComponent(s)}`,{method:"DELETE",token:e})},getPolicies(e){return oe("/api/policies",{token:e})},createPolicy(e,s){return oe("/api/policies",{method:"POST",token:e,body:s})},updatePolicy(e,s,i){return oe(`/api/policies/${s}`,{method:"PUT",token:e,body:i})},deletePolicy(e,s){return oe(`/api/policies/${s}`,{method:"DELETE",token:e})},getMachineEffectivePolicy(e,s){return oe(`/api/machines/${s}/effective-policy`,{token:e})},getRemoteConfig(e){return oe("/api/remote/config",{token:e})},updateRemoteConfig(e,s){return oe("/api/remote/config",{method:"PUT",token:e,body:s})},async downloadTechnicianSetupScript(e){const s=await fetch(`${Bo}/api/remote/technician-setup-script`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!s.ok){const m=await s.json().catch(()=>({})),v=new Error(m.error||`Falha ao baixar script (${s.status})`);throw v.status=s.status,v}const i=await s.text(),l=new Blob([i],{type:"text/plain;charset=utf-8"}),u=window.URL.createObjectURL(l),f=document.createElement("a");return f.href=u,f.download="pulso-remote-setup.cmd",document.body.appendChild(f),f.click(),f.remove(),window.URL.revokeObjectURL(u),{filename:"pulso-remote-setup.cmd",size:i.length}},getRemoteSessions(e,{machineId:s,limit:i=40}={}){const l=new URLSearchParams;s&&l.set("machine_id",String(s)),i&&l.set("limit",String(i));const u=l.toString();return oe(`/api/remote/sessions${u?`?${u}`:""}`,{token:e})},getMachineRemoteStatus(e,s){return oe(`/api/machines/${s}/remote-status`,{token:e})},startRemoteSession(e,s,{reason:i=""}={}){return oe(`/api/machines/${s}/remote-sessions`,{method:"POST",token:e,body:{reason:i}})},endRemoteSession(e,s){return oe(`/api/remote/sessions/${encodeURIComponent(s)}/end`,{method:"POST",token:e})},getRemoteRecordingStorage(e){return oe("/api/remote/recordings/storage",{token:e})},recompressRemoteRecordings(e,{limit:s=10}={}){return oe("/api/remote/recordings/recompress",{method:"POST",token:e,body:{limit:s}})},getRemoteSessionRecording(e,s){return oe(`/api/remote/sessions/${encodeURIComponent(s)}/recording`,{token:e})},async fetchRemoteRecordingFrameBlob(e,s,i){const l=await fetch(`${Bo}/api/remote/sessions/${encodeURIComponent(s)}/recording/frames/${Number(i)}`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!l.ok){const u=await l.json().catch(()=>({})),f=new Error(u.error||`Falha ao carregar quadro #${i} (${l.status})`);throw f.status=l.status,f}return l.blob()},async fetchRemoteRecordingVideoBlob(e,s){const i=await fetch(`${Bo}/api/remote/sessions/${encodeURIComponent(s)}/recording/video`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!i.ok){const l=await i.json().catch(()=>({})),u=new Error(l.error||`Falha ao carregar vídeo MP4 (${i.status})`);throw u.status=i.status,u}return i.blob()},verifyRemoteSessionRecording(e,s){return oe(`/api/remote/sessions/${encodeURIComponent(s)}/recording/verify`,{method:"POST",token:e})},auditRemoteRecordingExport(e,s,i="webm"){return oe(`/api/remote/sessions/${encodeURIComponent(s)}/recording/audit-export`,{method:"POST",token:e,body:{format:i}})},getNetworkDevices(e,{unitId:s,type:i,status:l,search:u}={}){const f=new URLSearchParams;s&&f.set("unitId",String(s)),i&&i!=="ALL"&&f.set("type",i),l&&l!=="ALL"&&f.set("status",l),u&&f.set("search",u);const m=f.toString()?`?${f.toString()}`:"";return oe(`/api/network/devices${m}`,{token:e})},getNetworkDeviceDetail(e,s,i=30){const l=i?`?days=${encodeURIComponent(String(i))}`:"";return oe(`/api/network/devices/${s}${l}`,{token:e})},getNetworkDevicePrintAudit(e,s,i=30){return oe(`/api/network/devices/${s}/print-audit?days=${encodeURIComponent(String(i))}`,{token:e})},dismissPrintQueueEntry(e,s){return oe(`/api/network/print-queue/${encodeURIComponent(String(s))}`,{method:"DELETE",token:e})},createNetworkDevice(e,s){return oe("/api/network/devices",{method:"POST",token:e,body:s})},updateNetworkDevice(e,s,i){return oe(`/api/network/devices/${s}`,{method:"PATCH",token:e,body:i})},deleteNetworkDevice(e,s){return oe(`/api/network/devices/${s}`,{method:"DELETE",token:e})},probeNetworkDeviceNow(e,s){return oe(`/api/network/devices/${s}/probe-now`,{method:"POST",token:e})},getUnitProbeSettings(e,s){return oe(`/api/network/units/${s}/probe`,{token:e})},updateUnitProbeSettings(e,s,i){return oe(`/api/network/units/${s}/probe`,{method:"PUT",token:e,body:i})},getDiscoveredNetworkDevices(e,s){return oe(`/api/network/units/${s}/discovered`,{token:e})},triggerUnitNetworkDiscovery(e,s,i={}){return oe(`/api/network/units/${s}/discover`,{method:"POST",token:e,body:i})},getNetworkAlerts(e,{unitId:s,deviceId:i,status:l,limit:u}={}){const f=new URLSearchParams;s&&f.set("unitId",String(s)),i&&f.set("deviceId",String(i)),l&&f.set("status",l),u&&f.set("limit",String(u));const m=f.toString()?`?${f.toString()}`:"";return oe(`/api/network/alerts${m}`,{token:e})},acknowledgeNetworkAlert(e,s){return oe(`/api/network/alerts/${s}/ack`,{method:"POST",token:e})},getHealthThresholds(e){return oe("/api/settings/health-thresholds",{token:e})},updateHealthThresholds(e,s){return oe("/api/settings/health-thresholds",{method:"PUT",token:e,body:s})},getEnergyOverview(e,{days:s=30,unitId:i=null,assetScope:l="ALL"}={}){const u=new URLSearchParams;return u.set("days",String(s)),i&&i!=="ALL"&&u.set("unit_id",String(i)),l&&u.set("asset_scope",String(l)),oe(`/api/energy/overview?${u.toString()}`,{token:e})},getMachineEnergyDetail(e,s,i=30){return oe(`/api/energy/machines/${s}?days=${Number(i)||30}`,{token:e})},getEnergySettings(e){return oe("/api/energy/settings",{token:e})},updateEnergySettings(e,s){return oe("/api/energy/settings",{method:"PUT",token:e,body:s})},updateUnitEnergySettings(e,s,i){return oe(`/api/energy/units/${s}/settings`,{method:"PUT",token:e,body:i})},updateMachineEnergyCalibration(e,s,i){return oe(`/api/energy/machines/${s}/calibration`,{method:"PUT",token:e,body:i})},updateMachineChassisType(e,s,i){return oe(`/api/machines/${s}/chassis`,{method:"PUT",token:e,body:{chassis_type:i}})},updateNetworkDeviceEnergyCalibration(e,s,i){return oe(`/api/energy/network-devices/${s}/calibration`,{method:"PUT",token:e,body:i})},getExecutiveReport(e,{preset:s="30D",startDate:i=null,endDate:l=null,unitId:u=null,neighborhood:f=null}={}){const m=new URLSearchParams;return s&&m.set("preset",s),i&&m.set("start_date",i),l&&m.set("end_date",l),u&&u!=="ALL"&&m.set("unit_id",String(u)),f&&f!=="ALL"&&m.set("neighborhood",String(f)),oe(`/api/reports/executive?${m.toString()}`,{token:e})},async downloadExecutiveReportXlsx(e,{preset:s="30D",startDate:i=null,endDate:l=null,unitId:u=null,neighborhood:f=null,sections:m=["SLA","ENERGY","PRINTING","INVENTORY"]}={}){const v=new URLSearchParams;s&&v.set("preset",s),i&&v.set("start_date",i),l&&v.set("end_date",l),u&&u!=="ALL"&&v.set("unit_id",String(u)),f&&f!=="ALL"&&v.set("neighborhood",String(f)),Array.isArray(m)&&m.length>0&&v.set("sections",m.join(","));const w=await fetch(`${Bo}/api/reports/executive/xlsx?${v.toString()}`,{method:"GET",headers:{Authorization:`Bearer ${e}`}});if(!w.ok){let me=`Falha ao gerar planilha Excel (${w.status})`;try{const J=await w.json();J!=null&&J.error&&(me=J.error)}catch{}throw new Error(me)}const q=await w.blob(),P=w.headers.get("Content-Disposition")||"",O=/filename="?([^"]+)"?/i.exec(P),X=O?O[1]:`pulso-rmm-relatorio-executivo-${new Date().toISOString().slice(0,10)}.xlsx`;return{blob:q,filename:X}},auditExecutiveReportExport(e,s){return oe("/api/reports/executive/audit-export",{method:"POST",token:e,body:s})},getPowerSchedules(e){return oe("/api/power/schedules",{token:e})},createPowerShutdownSchedule(e,s){return oe("/api/power/schedules",{method:"POST",token:e,body:s})},updatePowerShutdownSchedule(e,s,i){return oe(`/api/power/schedules/${s}`,{method:"PUT",token:e,body:i})},deletePowerShutdownSchedule(e,s){return oe(`/api/power/schedules/${s}`,{method:"DELETE",token:e})},bulkShutdownPower(e,s){return oe("/api/power/bulk-shutdown",{method:"POST",token:e,body:s})},wakeMachine(e,s){return oe(`/api/machines/${s}/wake`,{method:"POST",token:e})},simulateAgentHeartbeat({agentUuid:e,agentToken:s,inventory:i,metrics:l}){return oe("/api/heartbeat",{method:"POST",headers:{"X-Agent-Uuid":e,"X-Agent-Token":s},body:{agent_version:"1.0.0",inventory:i,metrics:l}})}};function n1(e,s={}){const l=Pc("/dashboard",{auth:{token:e},reconnection:!0});return s.onMachineUpdated&&l.on("machine:updated",s.onMachineUpdated),s.onMachineDeleted&&l.on("machine:deleted",s.onMachineDeleted),s.onAlertTriggered&&l.on("alert:triggered",s.onAlertTriggered),s.onTaskUpdated&&l.on("task:updated",s.onTaskUpdated),s.onAgentMessage&&l.on("agent:message",s.onAgentMessage),s.onAgentMessagesAck&&l.on("agent:messages_ack",s.onAgentMessagesAck),s.onAgentMessagesDelivered&&l.on("agent:messages_delivered",s.onAgentMessagesDelivered),s.onUnitsUpdated&&l.on("units:updated",s.onUnitsUpdated),s.onAuditCreated&&l.on("audit:created",s.onAuditCreated),s.onPoliciesUpdated&&l.on("policies:updated",s.onPoliciesUpdated),s.onPolicyMachineSynced&&l.on("policy:machine_synced",s.onPolicyMachineSynced),s.onRemoteConfigUpdated&&l.on("remote:config_updated",s.onRemoteConfigUpdated),s.onRemoteSessionUpdated&&l.on("remote:session_updated",s.onRemoteSessionUpdated),s.onRemoteMachineUpdated&&l.on("remote:machine_updated",s.onRemoteMachineUpdated),s.onNetworkDeviceUpdated&&l.on("network:device_updated",s.onNetworkDeviceUpdated),s.onNetworkDiscoveryCompleted&&l.on("network:discovery_completed",s.onNetworkDiscoveryCompleted),s.onNetworkAlert&&l.on("network:alert",s.onNetworkAlert),s.onNetworkProbeUpdated&&l.on("network:probe_updated",s.onNetworkProbeUpdated),s.onNetworkPrintUpdated&&l.on("network:print_updated",s.onNetworkPrintUpdated),s.onEnergyUpdated&&l.on("energy:updated",s.onEnergyUpdated),s.onPowerSchedulesUpdated&&l.on("power:schedules_updated",s.onPowerSchedulesUpdated),s.onMachineSoftwareUpdated&&l.on("machine:software_updated",s.onMachineSoftwareUpdated),s.onHealthThresholdsUpdated&&l.on("settings:health_thresholds_updated",s.onHealthThresholdsUpdated),s.onHardwareChanged&&l.on("inventory:hardware_changed",s.onHardwareChanged),s.onConnect&&l.on("connect",s.onConnect),s.onDisconnect&&l.on("disconnect",s.onDisconnect),l}function Te({size:e=15,strokeWidth:s=1.65,children:i,...l}){return r.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:s,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...l,children:i})}function Hc({size:e=24}){return r.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[r.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"6",fill:"#2D6A4F"}),r.jsx("path",{d:"M7.5 12.25H10.2L11.55 8.5L13.35 15.5L14.7 12.25H16.75",stroke:"#FFFFFF",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]})}function Pu(e){return r.jsx(Te,{...e,children:r.jsx("path",{d:"M12 5v14M5 12h14"})})}function Lc(e){return r.jsxs(Te,{...e,children:[r.jsx("path",{d:"M12 20h9"}),r.jsx("path",{d:"M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"})]})}function $i(e){return r.jsxs(Te,{...e,children:[r.jsx("path",{d:"M3 6h18"}),r.jsx("path",{d:"M8 6V4h8v2"}),r.jsx("path",{d:"M19 6l-1 14H6L5 6"}),r.jsx("path",{d:"M10 11v6M14 11v6"})]})}function Rr(e){return r.jsx(Te,{...e,children:r.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})}function Da(e){return r.jsx(Te,{...e,children:r.jsx("path",{d:"M6 9l6 6 6-6"})})}function Uc(e){return r.jsx(Te,{...e,children:r.jsx("path",{d:"M15 18l-6-6 6-6"})})}function bp(e){return r.jsx(Te,{...e,children:r.jsx("path",{d:"M9 18l6-6-6-6"})})}function rm(e){return r.jsxs(Te,{...e,children:[r.jsx("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),r.jsx("path",{d:"M3 3v5h5"})]})}function sm(e){return r.jsxs(Te,{...e,children:[r.jsx("path",{d:"M12 3v12"}),r.jsx("path",{d:"M7 10l5 5 5-5"}),r.jsx("path",{d:"M5 20h14"})]})}function vp(e){return r.jsxs(Te,{...e,children:[r.jsx("path",{d:"M12 16V7"}),r.jsx("path",{d:"M8.5 10.5L12 7l3.5 3.5"}),r.jsx("path",{d:"M20 16.5A4.5 4.5 0 0 0 17.5 8h-1.26A6.5 6.5 0 1 0 4 14.5"})]})}function om(e){return r.jsxs(Te,{...e,children:[r.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),r.jsx("path",{d:"M16 17l5-5-5-5"}),r.jsx("path",{d:"M21 12H9"})]})}function Va(e){return r.jsxs(Te,{...e,children:[r.jsx("circle",{cx:"11",cy:"11",r:"7"}),r.jsx("path",{d:"M20 20l-3.5-3.5"})]})}function r1(e){return r.jsxs(Te,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"7"}),r.jsx("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3"})]})}function ts(e){return r.jsxs(Te,{...e,children:[r.jsx("path",{d:"M6 9V3h12v6"}),r.jsx("path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}),r.jsx("rect",{x:"6",y:"14",width:"12",height:"7",rx:"1"})]})}function Wc(e){return r.jsxs(Te,{...e,children:[r.jsx("path",{d:"M21 12a9 9 0 0 0-15.5-6.3L3 8"}),r.jsx("path",{d:"M3 3v5h5"}),r.jsx("path",{d:"M3 12a9 9 0 0 0 15.5 6.3L21 16"}),r.jsx("path",{d:"M21 21v-5h-5"})]})}function Qa(e){return r.jsx(Te,{...e,children:r.jsx("path",{d:"M3 12h4l2.5-7 5 14 2.5-7h4"})})}function s1(e){return r.jsxs(Te,{...e,children:[r.jsx("path",{d:"M4 17l6-6-6-6"}),r.jsx("path",{d:"M12 19h8"})]})}function o1(e){return r.jsxs(Te,{...e,children:[r.jsx("path",{d:"M22 2L11 13"}),r.jsx("path",{d:"M22 2l-7 20-4-9-9-4 20-7z"})]})}function po(e){return r.jsxs(Te,{...e,children:[r.jsx("path",{d:"M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"}),r.jsx("path",{d:"M12 9v4M12 17h.01"})]})}function i1(e){return r.jsxs(Te,{...e,children:[r.jsx("path",{d:"M12 3l9 4.5-9 4.5-9-4.5L12 3z"}),r.jsx("path",{d:"M3 12l9 4.5 9-4.5"}),r.jsx("path",{d:"M3 16.5L12 21l9-4.5"})]})}function a1(e){return r.jsxs(Te,{...e,children:[r.jsx("path",{d:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"}),r.jsx("circle",{cx:"7",cy:"7",r:"1.2",fill:"currentColor",stroke:"none"})]})}function l1(e){return r.jsxs(Te,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M9 4v16"})]})}function zg(e){return r.jsxs(Te,{...e,children:[r.jsx("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),r.jsx("circle",{cx:"12",cy:"12",r:"3"})]})}function Og(e){return r.jsxs(Te,{...e,children:[r.jsx("path",{d:"M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94"}),r.jsx("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"}),r.jsx("path",{d:"M14.12 14.12a3 3 0 1 1-4.24-4.24"}),r.jsx("path",{d:"M2 2l20 20"})]})}function Vc(e){return r.jsxs(Te,{...e,children:[r.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),r.jsx("path",{d:"M9 12l2 2 4-4"})]})}function Ga(e){return r.jsxs(Te,{...e,children:[r.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),r.jsx("path",{d:"M8 21h8M12 17v4"})]})}function _i(e){return r.jsxs(Te,{...e,children:[r.jsx("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2"}),r.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function mr(e){return r.jsx(Te,{...e,children:r.jsx("path",{d:"M20 6L9 17l-5-5"})})}function Gc(e){return r.jsxs(Te,{...e,children:[r.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),r.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}function Ho(e){return r.jsx(Te,{...e,children:r.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})})}function As(e){return r.jsxs(Te,{...e,children:[r.jsx("path",{d:"M12 2v10"}),r.jsx("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"})]})}function Dp(e){return r.jsxs(Te,{...e,children:[r.jsx("path",{d:"M22 12H2"}),r.jsx("path",{d:"M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}),r.jsx("circle",{cx:"6",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"}),r.jsx("circle",{cx:"10",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"})]})}function Fg(e){return r.jsxs(Te,{...e,children:[r.jsx("path",{d:"M5 12.55a11 11 0 0 1 14.08 0"}),r.jsx("path",{d:"M8.53 16.11a6 6 0 0 1 6.95 0"}),r.jsx("circle",{cx:"12",cy:"19.5",r:"0.9",fill:"currentColor",stroke:"none"})]})}function c1(e){return r.jsxs(Te,{...e,children:[r.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),r.jsx("rect",{x:"9.5",y:"9.5",width:"5",height:"5",rx:"0.5"}),r.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})}function Dg(e){return r.jsxs(Te,{...e,children:[r.jsx("path",{d:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"}),r.jsx("path",{d:"M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"})]})}function fo(e){return r.jsxs(Te,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M12 7v5l3 2"})]})}function Lu(e){return r.jsxs(Te,{...e,children:[r.jsx("path",{d:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z"}),r.jsx("path",{d:"M9 4v14M15 6v14"})]})}function zu(e){return r.jsxs(Te,{...e,children:[r.jsx("rect",{x:"5",y:"4",width:"14",height:"17",rx:"2"}),r.jsx("path",{d:"M9 4V2.8A1 1 0 0 1 10 2h4a1 1 0 0 1 1 1V4"}),r.jsx("path",{d:"M9 10h6M9 14h6M9 18h4"})]})}function im(e){return r.jsxs(Te,{...e,children:[r.jsx("path",{d:"M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),r.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]})}function Ou(e){return r.jsxs(Te,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"3"}),r.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"})]})}function Lw(e){return r.jsxs(Te,{...e,children:[r.jsx("path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"9",cy:"7",r:"4"}),r.jsx("path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}),r.jsx("path",{d:"M16 3.13a4 4 0 0 1 0 7.75"})]})}function d1(e){return r.jsxs(Te,{...e,children:[r.jsx("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),r.jsx("path",{d:"M21 2l-9.6 9.6"}),r.jsx("path",{d:"M15.5 7.5l3 3L22 7l-3-3"})]})}function u1(e){return r.jsxs(Te,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M5.6 5.6l12.8 12.8"})]})}function zw(e){return r.jsxs(Te,{...e,children:[r.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"1.5"}),r.jsx("path",{d:"M9 21v-4h6v4"}),r.jsx("path",{d:"M8 7h1.5M14.5 7H16M8 11h1.5M14.5 11H16"})]})}function p1(e){return r.jsxs(Te,{...e,children:[r.jsx("polygon",{points:"7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"}),r.jsx("path",{d:"M12 8v4M12 16h.01"})]})}function am(e){return r.jsx(Te,{...e,children:r.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})}function f1(e){return r.jsxs(Te,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M8.5 12.5l2.3 2.3 4.7-5.1"})]})}function _a(e){return r.jsxs(Te,{...e,children:[r.jsx("rect",{x:"2.5",y:"4.5",width:"19",height:"13",rx:"2"}),r.jsx("path",{d:"M8 20.5h8M12 17.5v3"})]})}function Ow(e){return r.jsxs(Te,{...e,children:[r.jsx("rect",{x:"6.5",y:"5",width:"3.5",height:"14",rx:"1"}),r.jsx("rect",{x:"14",y:"5",width:"3.5",height:"14",rx:"1"})]})}function Fw(e){return r.jsx(Te,{...e,children:r.jsx("polygon",{points:"7 5 19 12 7 19 7 5"})})}function Dw(e){return r.jsxs(Te,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"4"}),r.jsx("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"})]})}function Bw(e){return r.jsx(Te,{...e,children:r.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})}function Fu(e){return r.jsxs(Te,{...e,children:[r.jsx("path",{d:"M13 4h4a2 2 0 0 1 2 2v14"}),r.jsx("path",{d:"M2 20h20"}),r.jsx("path",{d:"M13 20V4.5a1 1 0 0 0-1.26-.97L5.74 5.1A1 1 0 0 0 5 6.07V20"}),r.jsx("circle",{cx:"10.2",cy:"12",r:"0.8",fill:"currentColor",stroke:"none"})]})}function h1(e){return r.jsxs(Te,{...e,children:[r.jsx("path",{d:"M18 6L7 17l-5-5"}),r.jsx("path",{d:"M22 10l-7.5 7.5L13 16"})]})}function Hw(e){return r.jsxs(Te,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07"}),r.jsx("path",{d:"M19.07 4.93a10 10 0 0 1 0 14.14"})]})}function Uw(e){return r.jsxs(Te,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M22 9l-6 6M16 9l6 6"})]})}function Ww(e){return r.jsxs(Te,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M15 4v16"})]})}function lm(e){return r.jsx(Te,{...e,children:r.jsx("path",{d:"M4 7h16M4 12h16M4 17h16"})})}function Du(e){return r.jsxs(Te,{...e,children:[r.jsx("path",{d:"M21.21 15.89A10 10 0 1 1 8 2.83"}),r.jsx("path",{d:"M22 12A10 10 0 0 0 12 2v10z"})]})}const m1=qo`
  0% { stroke-dashoffset: 36; }
  100% { stroke-dashoffset: 0; }
`,g1=N.div`
  min-height: 100vh;
  min-height: 100dvh;
  width: 100%;
  background: ${({theme:e})=>e.colors.bgCanvas};
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(420px, 0.85fr);
  overflow-y: auto;
  overflow-x: hidden;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    background: ${({theme:e})=>e.colors.bgSurface};
  }
`,x1=N.section`
  background: ${({theme:e})=>e.colors.bgCanvas};
  padding: 36px 52px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 32px;
  min-width: 0;

  @media (max-width: 1180px), (max-height: 680px) {
    padding: 22px 32px;
    gap: 18px;
  }

  @media (max-width: 960px) {
    display: none;
  }
`,y1=N.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  .brand-left {
    display: inline-flex;
    align-items: center;
    gap: 10px;
  }

  .brand-name {
    font-size: 0.94rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
    letter-spacing: -0.02em;
  }

  .brand-org {
    font-size: 0.78rem;
    font-weight: 500;
    color: ${({theme:e})=>e.colors.textSecondary};
  }
`,b1=N.div`
  display: flex;
  flex-direction: column;
  gap: 28px;
  max-width: 620px;

  h1 {
    font-size: clamp(1.75rem, 2.35vw, 2.35rem);
    font-weight: 700;
    line-height: 1.16;
    letter-spacing: -0.03em;
    color: ${({theme:e})=>e.colors.textPrimary};

    .muted {
      color: ${({theme:e})=>e.colors.textSecondary};
      font-weight: 600;
    }
  }
`,v1=N.div`
  background: ${({theme:e})=>e.colors.bgSurface};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: 14px;
  padding: 22px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;

  .topo-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.76rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textSecondary};
  }

  .topo-proto {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.brandPrimary};
    background: ${({theme:e})=>e.colors.brandPrimarySubtle};
    padding: 3px 9px;
    border-radius: 999px;
  }
`,w1=N.div`
  display: grid;
  grid-template-columns: 164px 1fr 196px;
  align-items: center;
  gap: 0;

  @media (max-width: 1120px) {
    grid-template-columns: 146px 1fr 172px;
  }
`,S1=N.div`
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:e})=>e.colors.borderStrong};
  border-radius: 10px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;

  .hub-icon {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    background: ${({theme:e})=>e.colors.brandPrimarySubtle};
    color: ${({theme:e})=>e.colors.brandPrimary};
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .hub-title {
    font-size: 0.84rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
    letter-spacing: -0.01em;
  }

  .hub-sub {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.7rem;
    color: ${({theme:e})=>e.colors.textSecondary};
  }
`,j1=N.svg`
  width: 100%;
  height: 156px;
  display: block;

  .base-line {
    fill: none;
    stroke: rgba(30, 36, 32, 0.14);
    stroke-width: 1.5;
  }

  .pulse-line {
    fill: none;
    stroke: #2d6a4f;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-dasharray: 8 28;
    animation: ${m1} 3.2s linear infinite;
  }
`,N1=N.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Bu=N.div`
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: 8px;
  padding: 9px 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;

  .ep-left {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: ${({theme:e})=>e.colors.textPrimary};
    font-size: 0.78rem;
    font-weight: 600;
  }

  .ep-icon {
    color: ${({theme:e})=>e.colors.brandPrimary};
    display: inline-flex;
  }

  .ep-tag {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.68rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textSecondary};
  }
`,k1=N.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  padding-top: 20px;
  border-top: 1px solid ${({theme:e})=>e.colors.borderSubtle};

  .pillar {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .p-title {
    font-size: 0.82rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
    letter-spacing: -0.01em;
  }

  .p-desc {
    font-size: 0.78rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    line-height: 1.45;
  }
`,_1=N.main`
  background: ${({theme:e})=>e.colors.bgSurface};
  border-left: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  padding: 36px 48px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-width: 0;

  @media (max-width: 960px) {
    border-left: none;
    padding: 24px 20px 28px;
  }
`,E1=N.header`
  display: none;

  @media (max-width: 960px) {
    display: flex;
    align-items: center;
    gap: 10px;
    padding-bottom: 18px;
    border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};

    .m-title {
      font-size: 0.94rem;
      font-weight: 700;
      color: ${({theme:e})=>e.colors.textPrimary};
      letter-spacing: -0.02em;
    }

    .m-sub {
      font-size: 0.74rem;
      color: ${({theme:e})=>e.colors.textSecondary};
    }
  }
`,C1=N.div`
  width: 100%;
  max-width: 380px;
  margin: auto;
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  gap: 22px;
`,$1=N.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  h2 {
    font-size: 1.48rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
    letter-spacing: -0.025em;
    line-height: 1.2;
  }

  p {
    font-size: 0.9rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    line-height: 1.5;
  }
`,I1=N.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,cm=N.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  label {
    font-size: 0.84rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  .input-box {
    position: relative;
    display: flex;
    align-items: center;
  }

  input {
    width: 100%;
    height: 44px;
    padding: ${({$hasToggle:e})=>e?"0 44px 0 13px":"0 13px"};
    border-radius: 8px;
    border: 1px solid ${({theme:e})=>e.colors.borderStrong};
    background: ${({theme:e})=>e.colors.bgSurface};
    color: ${({theme:e})=>e.colors.textPrimary};
    font-size: 0.95rem;
    transition: border-color 140ms ease, box-shadow 140ms ease;

    &::placeholder {
      color: ${({theme:e})=>e.colors.textMuted};
    }

    &:focus {
      outline: none;
      border-color: ${({theme:e})=>e.colors.brandPrimary};
      box-shadow: 0 0 0 3px rgba(45, 106, 79, 0.14);
    }

    &:disabled {
      background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
      color: ${({theme:e})=>e.colors.textSecondary};
    }
  }

  .pw-toggle {
    position: absolute;
    right: 4px;
    width: 36px;
    height: 36px;
    border: none;
    border-radius: 6px;
    background: transparent;
    color: ${({theme:e})=>e.colors.textSecondary};
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: background 140ms ease, color 140ms ease;

    &:hover {
      background: ${({theme:e})=>e.colors.bgSurfaceHover};
      color: ${({theme:e})=>e.colors.textPrimary};
    }
  }
`,R1=N.button`
  margin-top: 4px;
  height: 44px;
  padding: 0 18px;
  border-radius: 8px;
  border: none;
  background: ${({theme:e})=>e.colors.brandPrimary};
  color: #ffffff;
  font-size: 0.92rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover:not(:disabled) {
    background: ${({theme:e})=>e.colors.brandPrimaryHover};
    transform: translateY(-1px);
  }

  &:active:not(:disabled) {
    transform: translateY(0) scale(0.985);
  }

  &:disabled {
    opacity: 0.55;
    cursor: wait;
  }
`,A1=N.div`
  display: flex;
  align-items: flex-start;
  gap: 9px;
  padding: 11px 13px;
  border-radius: 0 8px 8px 0;
  border-left: 3px solid ${({theme:e})=>e.colors.status.CRITICAL};
  background: rgba(200, 30, 30, 0.06);
  color: #991b1b;
  font-size: 0.82rem;
  font-weight: 500;
  line-height: 1.45;

  .err-icon {
    flex-shrink: 0;
    margin-top: 2px;
    display: inline-flex;
  }
`;N.div`
  padding: 12px 14px;
  border-radius: 8px;
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  border: 1px dashed ${({theme:e})=>e.colors.borderStrong};
  display: flex;
  flex-direction: column;
  gap: 8px;

  span {
    font-size: 0.74rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textSecondary};
  }

  button {
    align-self: flex-start;
    height: 32px;
    padding: 0 12px;
    border-radius: 6px;
    border: 1px solid ${({theme:e})=>e.colors.borderStrong};
    background: ${({theme:e})=>e.colors.bgSurface};
    color: ${({theme:e})=>e.colors.textPrimary};
    font-size: 0.78rem;
    font-weight: 600;
    cursor: pointer;

    &:hover {
      background: ${({theme:e})=>e.colors.bgSurfaceHover};
    }
  }
`;const T1=N.footer`
  width: 100%;
  max-width: 380px;
  margin: 0 auto;
  padding-top: 16px;
  border-top: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 8px;

  .health-row {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    font-size: 0.76rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textSecondary};
  }

  .health-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    display: inline-block;
  }

  .audit-line {
    font-size: 0.74rem;
    color: ${({theme:e})=>e.colors.textMuted};
    line-height: 1.48;
  }
`;function M1({onAuthenticated:e,sessionNotice:s=""}){const[i,l]=y.useState(""),[u,f]=y.useState(""),[m,v]=y.useState(!1),[w,q]=y.useState(!1),[P,O]=y.useState(""),[X,me]=y.useState("checking"),J=!1;y.useEffect(()=>{let Y=!0;const E=new AbortController;return fetch("/api/health",{signal:E.signal}).then(I=>I.ok?I.json():Promise.reject(new Error("HTTP"))).then(I=>{Y&&me((I==null?void 0:I.status)==="ok"?"ok":"down")}).catch(()=>{Y&&me("down")}),()=>{Y=!1,E.abort()}},[]);async function Z(Y){Y.preventDefault(),O("");const E=i.trim();if(!E||!u){O("Informe seu e-mail e senha para continuar.");return}q(!0);try{await e(E,u)}catch(I){O((I==null?void 0:I.message)||"Não foi possível autenticar. Verifique e-mail e senha.")}finally{q(!1)}}const L=X==="ok"?{color:"#2D6A4F",label:"Serviço Pulso RMM operacional"}:X==="down"?{color:"#C81E1E",label:"Servidor de API indisponível no momento"}:{color:"#7B857F",label:"Verificando disponibilidade da API..."};return r.jsxs(g1,{children:[r.jsxs(x1,{"aria-label":"Visão geral do Pulso RMM",children:[r.jsxs(y1,{children:[r.jsxs("div",{className:"brand-left",children:[r.jsx(Hc,{size:28}),r.jsx("span",{className:"brand-name",children:"Pulso RMM"})]}),r.jsx("span",{className:"brand-org",children:"Monitoramento & Gestão de Estações"})]}),r.jsxs(b1,{children:[r.jsxs("h1",{children:["Monitoramento de estações em tempo real."," ",r.jsx("span",{className:"muted",children:"Inventário, telemetria e suporte remoto."})]}),r.jsxs(v1,{role:"img","aria-label":"Esquema da arquitetura de telemetria entre a central Pulso RMM e estações monitoradas",children:[r.jsxs("div",{className:"topo-head",children:[r.jsx("span",{children:"Arquitetura de comunicação autenticada"}),r.jsx("span",{className:"topo-proto",children:"HMAC-SHA256 · OTA"})]}),r.jsxs(w1,{children:[r.jsxs(S1,{children:[r.jsx("span",{className:"hub-icon",children:r.jsx(Vc,{size:17})}),r.jsx("div",{className:"hub-title",children:"Central TI"}),r.jsx("div",{className:"hub-sub",children:"API · Socket.io"})]}),r.jsxs(j1,{viewBox:"0 0 180 156",preserveAspectRatio:"none","aria-hidden":"true",children:[r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"base-line",d:"M 0 78 L 180 78"}),r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 130, 180 130"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 L 180 78",style:{animationDelay:"0.9s"}}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 130, 180 130",style:{animationDelay:"1.8s"}})]}),r.jsxs(N1,{children:[r.jsxs(Bu,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(Ga,{size:14})}),r.jsx("span",{children:"Recepção"})]}),r.jsx("span",{className:"ep-tag",children:"REC"})]}),r.jsxs(Bu,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(Ga,{size:14})}),r.jsx("span",{children:"Consultórios"})]}),r.jsx("span",{className:"ep-tag",children:"CONS"})]}),r.jsxs(Bu,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(Ga,{size:14})}),r.jsx("span",{children:"Farmácia"})]}),r.jsx("span",{className:"ep-tag",children:"FARM"})]})]})]})]})]}),r.jsxs(k1,{children:[r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Telemetria contínua"}),r.jsx("span",{className:"p-desc",children:"Agente Windows nativo em segundo plano sem interromper o atendimento."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Manutenção homologada"}),r.jsx("span",{className:"p-desc",children:"Catálogo de tarefas assinadas por estação e atualizações SHA-256."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Auditoria e LGPD"}),r.jsx("span",{className:"p-desc",children:"Controle por perfil técnico com registro completo das operações."})]})]})]}),r.jsxs(_1,{"aria-label":"Autenticação do painel Pulso RMM",children:[r.jsxs(E1,{children:[r.jsx(Hc,{size:28}),r.jsxs("div",{children:[r.jsx("div",{className:"m-title",children:"Pulso RMM"}),r.jsx("div",{className:"m-sub",children:"Monitoramento & Gestão de Estações"})]})]}),r.jsxs(C1,{children:[r.jsxs($1,{children:[r.jsx("h2",{children:"Entrar no painel"}),r.jsx("p",{children:"Use sua conta autorizada pela equipe de TI."})]}),(P||s)&&r.jsxs(A1,{role:"alert",children:[r.jsx("span",{className:"err-icon",children:r.jsx(po,{size:16})}),r.jsx("span",{children:P||s})]}),r.jsxs(I1,{onSubmit:Z,noValidate:!0,children:[r.jsxs(cm,{children:[r.jsx("label",{htmlFor:"rmm-login-email",children:"E-mail"}),r.jsx("div",{className:"input-box",children:r.jsx("input",{id:"rmm-login-email",type:"email",autoComplete:"username",placeholder:"nome@dominio.com",value:i,onChange:Y=>l(Y.target.value),disabled:w,required:!0})})]}),r.jsxs(cm,{$hasToggle:!0,children:[r.jsx("label",{htmlFor:"rmm-login-password",children:"Senha"}),r.jsxs("div",{className:"input-box",children:[r.jsx("input",{id:"rmm-login-password",type:m?"text":"password",autoComplete:"current-password",placeholder:"Digite sua senha",value:u,onChange:Y=>f(Y.target.value),disabled:w,required:!0}),r.jsx("button",{type:"button",className:"pw-toggle",onClick:()=>v(Y=>!Y),"aria-label":m?"Ocultar senha":"Exibir senha","aria-pressed":m,disabled:w,children:m?r.jsx(Og,{size:17}):r.jsx(zg,{size:17})})]})]}),r.jsx(R1,{type:"submit",disabled:w,children:w?"Validando credenciais...":"Entrar no painel"})]}),J]}),r.jsxs(T1,{children:[r.jsxs("div",{className:"health-row",children:[r.jsx("span",{className:"health-dot",style:{background:L.color}}),r.jsx("span",{children:L.label})]}),r.jsx("p",{className:"audit-line",children:"Sessões, comandos remotos e alterações de infraestrutura são registrados em trilha de auditoria conforme a LGPD."})]})]})]})}const dm=86400,P1=180,L1=[{id:"ALL",label:"Todos"},{id:"ONLINE",label:"Online"},{id:"WARNING",label:"Atenção"},{id:"CRITICAL",label:"Crítico"},{id:"OFFLINE",label:"Offline"},{id:"OFFLINE_24H",label:"Offline >24h"},{id:"IDLE",label:"Ociosos"},{id:"MESSAGES",label:"Mensagens"}],Ot={NORMAL:{key:"NORMAL",accent:"#2D6A4F",beacon:"#2D6A4F",text:"#1B4332",bg:"rgba(255, 255, 255, 0.88)",pillBg:"rgba(45, 106, 79, 0.10)",border:"rgba(30, 36, 32, 0.13)",emissive:1.35},WARNING:{key:"WARNING",accent:"#B45309",beacon:"#D97706",text:"#92400E",bg:"rgba(255, 252, 245, 0.96)",pillBg:"rgba(180, 83, 9, 0.11)",border:"rgba(180, 83, 9, 0.36)",emissive:1.85},CRITICAL:{key:"CRITICAL",accent:"#C81E1E",beacon:"#DC2626",text:"#991B1B",bg:"rgba(255, 250, 250, 0.97)",pillBg:"rgba(200, 30, 30, 0.11)",border:"rgba(200, 30, 30, 0.42)",emissive:2.3},OFFLINE:{key:"OFFLINE",accent:"#64748B",beacon:"#475569",text:"#475569",bg:"rgba(248, 250, 252, 0.91)",pillBg:"rgba(100, 116, 139, 0.11)",border:"rgba(100, 116, 139, 0.28)",emissive:0},OFFLINE_24H:{key:"OFFLINE_24H",accent:"#C2410C",beacon:"#EA580C",text:"#9A3412",bg:"rgba(255, 248, 241, 0.97)",pillBg:"rgba(234, 88, 12, 0.13)",border:"rgba(234, 88, 12, 0.48)",emissive:0}},Vw="#2563EB",Ba="#0F766E",Gw="#475569",Bg={DESKTOP:"Desktop",LAPTOP:"Notebook",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",SERVER:"Servidor",UNKNOWN:"Desktop"},z1=[{value:"DESKTOP",label:"Desktop"},{value:"LAPTOP",label:"Notebook"},{value:"MINI_PC",label:"Mini PC"},{value:"ALL_IN_ONE",label:"All-in-One"},{value:"SERVER",label:"Servidor"}];function zc(e={}){const s=String((e==null?void 0:e.inferred_chassis)||(e==null?void 0:e.chassis_type)||"").trim().toUpperCase().replace(/[\s-]+/g,"_");if(s&&s!=="UNKNOWN"&&Bg[s])return s;if(Number(e==null?void 0:e.battery_present)===1||(e==null?void 0:e.battery_present)===!0)return"LAPTOP";const i=`${(e==null?void 0:e.manufacturer)||""} ${(e==null?void 0:e.model)||""} ${(e==null?void 0:e.cpu_model)||""}`.toLowerCase();return/\b(poweredge|proliant|thinksystem|primergy|server|xeon)\b/.test(i)?"SERVER":/\b(all[- ]?in[- ]?one|aio|optiplex\s*\d{3,4}\s*aio|proone|thinkcentre\s*neo\s*\d+a)\b/.test(i)?"ALL_IN_ONE":/\b(micro|tiny|mini\b|mff|dm\b|nuc|elitedesk\s*\d+\s*mini|prodesk\s*\d+\s*mini|optiplex\s*\d+\s*micro|thinkcentre\s*m\d+q)\b/.test(i)?"MINI_PC":/\b(latitude|thinkpad|ideapad|inspiron\s*1[34567]|vostro\s*3[45]|probook|elitebook|pavilion\s*1|book|notebook|laptop|vivobook|zenbook|aspire\s*[357]|galaxy\s*book)\b/.test(i)||/\bi[3579]-\d{4,5}[upy]\b|\bryzen\s*[3579]\s*\d{4}[uh]\b/i.test(String((e==null?void 0:e.cpu_model)||""))?"LAPTOP":"DESKTOP"}function um(e){const s=typeof e=="string"?String(e).trim().toUpperCase().replace(/[\s-]+/g,"_"):zc(e);return Bg[s]||"Desktop"}const O1=[2,4,6,8,12,16,20,24,32,40,48,64,96,128,256];function F1(e={}){const s=Number((e==null?void 0:e.ram_total_mb)||0),i=s>0?s/1024:Number((e==null?void 0:e.ram_total_gb)||0);if(!Number.isFinite(i)||i<=0)return 0;for(const l of O1)if(i<=l+.25)return l;return Math.ceil(i/2)*2}function Hu(e){const s=Math.max(0,Math.floor(Number(e||0)));if(s<60)return"<1M";const i=Math.floor(s/60);if(i<60)return`${i}M`;const l=Math.floor(i/60);return l<48?`${l}H`:`${Math.floor(l/24)}D`}function qw(e,s=14){const i=String(e||"ESTAÇÃO").trim();if(i.length<=s)return i;const l=i.match(/([-_]?\d{1,3})$/);if(l&&l[1].length<=4){const u=l[1],f=Math.max(5,s-u.length-1);return`${i.slice(0,f)}…${u}`}return`${i.slice(0,s-1)}…`}function Hg(e,s=Date.now()){const i=["NORMAL","WARNING","CRITICAL","OFFLINE"].includes(e==null?void 0:e.health_status)?e.health_status:"NORMAL",l=i==="OFFLINE",u=e!=null&&e.last_seen_at?Date.parse(e.last_seen_at):NaN,f=Number.isFinite(u),m=l&&f?Math.max(0,Math.floor((s-u)/1e3)):null,v=!!(l&&f&&m>=dm),w=Tp(e==null?void 0:e.agent_version,"2.3.0"),q=e==null?void 0:e.idle_seconds,P=!l&&!w&&q!==null&&q!==void 0&&Number.isFinite(Number(q)),O=P?Math.max(0,Math.floor(Number(q))):null,X=!!(P&&O>=P1),me=!!(P&&O>=dm),J=Math.max(0,Math.floor(Number((e==null?void 0:e.pending_messages_count)||0))),Z=v?"OFFLINE_24H":i,L=Ot[Z]||Ot.NORMAL;let Y="ONLINE",E="ONLINE";if(i==="CRITICAL")Y="CRÍTICO",E="CRÍTICO";else if(i==="WARNING")Y="ATENÇÃO",E="ATENÇÃO";else if(l)if(f){const V=Hu(m);Y=`OFFLINE · ${V}`,E=v?`OFF · ${V}`:`OFFLINE · ${V}`}else Y="OFFLINE",E="OFFLINE";else X&&(Y="ONLINE · OCIOSO",E="OCIOSO");let I=15;return i==="CRITICAL"?I=90:v?I=72:i==="WARNING"?I=58:l?I=34:X&&(I=24),J>0&&(I+=50+Math.min(20,J*4)),{rawHealth:i,visualKey:Z,visual:L,isOnline:!l,isOffline:l,isOffline24h:v,hasValidLastSeen:f,offlineSeconds:m,offlineDurationShort:l&&f?Hu(m):null,hasReliableIdle:P,idleSeconds:O,idleDurationShort:P&&O>=60?Hu(O):null,isOnlineIdle:X,isIdle24h:me,pendingMessages:J,statusLabel:Y,compactStatusLabel:E,priority:I}}function D1(e,s="ALL",i=Date.now()){if(!s||s==="ALL")return!0;const l=Hg(e,i);switch(s){case"ONLINE":return l.isOnline;case"WARNING":return l.rawHealth==="WARNING";case"CRITICAL":return l.rawHealth==="CRITICAL";case"OFFLINE":return l.isOffline;case"OFFLINE_24H":return l.isOffline24h;case"IDLE":return l.isOnlineIdle;case"MESSAGES":return l.pendingMessages>0;default:return!0}}function B1(e=[],s=Date.now()){const i={total:0,online:0,normal:0,warning:0,critical:0,offline:0,offline24h:0,idle:0,supportsIdleCount:0,withMessages:0,totalPendingMessages:0};for(const l of e){const u=Hg(l,s);i.total+=1,u.isOnline&&(i.online+=1),u.rawHealth==="NORMAL"?i.normal+=1:u.rawHealth==="WARNING"?i.warning+=1:u.rawHealth==="CRITICAL"?i.critical+=1:u.rawHealth==="OFFLINE"&&(i.offline+=1),u.isOffline24h&&(i.offline24h+=1),u.hasReliableIdle&&(i.supportsIdleCount+=1),u.isOnlineIdle&&(i.idle+=1),u.pendingMessages>0&&(i.withMessages+=1,i.totalPendingMessages+=u.pendingMessages)}return i}function H1(e,s){return le(String(e??"")).localeCompare(le(String(s??"")),"pt-BR",{sensitivity:"base",numeric:!0})}function qc(e,s=i=>i){return Array.isArray(e)?[...e].sort((i,l)=>H1(s(i),s(l))):[]}const pm=[{id:"DIAG",label:"Diagnóstico"},{id:"MAINT",label:"Manutenção"},{id:"SYSTEM",label:"Sistema e periféricos"}],U1={SYNC_TELEMETRY_NOW:{group:"DIAG",label:"Coletar telemetria",subtitle:"Atualiza CPU, RAM, disco e temperatura",Icon:Qa},COLLECT_NETWORK_DIAG:{group:"DIAG",label:"Diagnóstico de rede",subtitle:"IPv4, gateway, DNS e latência local",Icon:Fg},CHECK_DISK_HEALTH:{group:"DIAG",label:"Saúde do disco",subtitle:"Integridade física SMART e volume C:",Icon:Dp},LIST_TOP_PROCESSES:{group:"DIAG",label:"Top processos",subtitle:"Processos com maior uso de CPU e RAM",Icon:c1},RESTART_SPOOLER:{group:"MAINT",label:"Reiniciar spooler",subtitle:"Destrava o serviço e a fila de impressão",Icon:ts},CLEAR_PRINT_QUEUE:{group:"MAINT",label:"Limpar fila de impressão",subtitle:"Cancela trabalhos travados sem reiniciar o Spooler",Icon:ts},CLEAR_TEMP_CACHE:{group:"MAINT",label:"Limpar temporários",subtitle:"Remove cache obsoleto sem tocar arquivos",Icon:Dg},FLUSH_DNS_WINSOCK:{group:"MAINT",label:"Limpar cache DNS",subtitle:"Renova a tabela de resolução de nomes",Icon:Wc},UPDATE_AGENT:{group:"SYSTEM",label:"Atualizar agente (OTA)",subtitle:"Baixa, valida SHA-256 e atualiza em silêncio",Icon:vp},INSTALL_APPROVED_PRINTER:{group:"SYSTEM",label:"Instalar impressora",subtitle:"Mapeia impressora de rede homologada",Icon:ts},REBOOT_WORKSTATION:{group:"SYSTEM",label:"Reiniciar estação",subtitle:"Aviso de 30s na tela antes de reiniciar",Icon:As},SHUTDOWN_WORKSTATION:{group:"SYSTEM",label:"Desligar estação",subtitle:"Aviso na tela antes de desligar (Admin N2)",Icon:As}};function Ea(e){const s=U1[e==null?void 0:e.code];return s||{group:(e==null?void 0:e.riskLevel)==="HIGH"?"SYSTEM":"MAINT",label:le((e==null?void 0:e.title)||(e==null?void 0:e.code)||"Tarefa remota"),subtitle:le((e==null?void 0:e.description)||"Comando remoto homologado"),Icon:s1}}const W1=qo`
  from { opacity: 0; }
  to { opacity: 1; }
`,V1=qo`
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,Bp=qo`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.82); }
`,G1={NORMAL:"Online",WARNING:"Atenção",CRITICAL:"Crítico",OFFLINE:"Offline"};function fm(e){const s=String(e||"2.3.0").trim(),i=s.match(/(\d+\.\d+(?:\.\d+)?)/);return i?`v${i[1]}`:`v${s}`}function pc(e,s=80,i=92){return e>=i?ce.colors.status.CRITICAL:e>=s?ce.colors.status.WARNING:ce.colors.textPrimary}function fc(e,s=80,i=92,l=ce.colors.brandPrimary){return e>=i?ce.colors.status.CRITICAL:e>=s?ce.colors.status.WARNING:l}const hm=N.aside`
  width: ${({$collapsed:e})=>e?"296px":"436px"};
  height: 100%;
  max-height: 100%;
  min-height: 0;
  flex-shrink: 0;
  background: ${({theme:e})=>e.colors.bgSurface};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: ${({theme:e})=>e.radius.lg};
  box-shadow: ${({theme:e})=>e.shadows.sm};
  display: flex;
  flex-direction: column;
  overflow: hidden;
  pointer-events: auto;
  transition: width 200ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (max-width: 1366px) {
    width: ${({$collapsed:e})=>e?"276px":"396px"};
  }

  @media (max-width: 1180px) {
    width: ${({$collapsed:e})=>e?"260px":"372px"};
  }

  @media (max-width: 1023px) {
    position: fixed;
    top: 60px;
    right: 10px;
    bottom: 10px;
    width: min(410px, calc(100vw - 20px));
    height: auto;
    max-height: none;
    z-index: 62;
    box-shadow: -8px 0 28px rgba(15, 23, 42, 0.18);
  }

  @media (max-width: 639px) {
    position: fixed;
    inset: 52px 0 0 0;
    width: 100%;
    height: auto;
    border-radius: 0;
    border: none;
    z-index: 65;
    box-shadow: none;
  }
`,mm=N.header`
  flex-shrink: 0;
  padding: 11px 16px 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};

  @media (max-height: 700px) {
    padding: 8px 14px 8px;
    gap: 4px;
  }
`,q1=N.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`,K1=N.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
`,gm=N.span`
  font-family: ${({theme:e})=>e.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.72rem;
  font-weight: 600;
  color: ${({theme:e})=>e.colors.textSecondary};
  white-space: nowrap;
`,xm=N.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 600;
  color: ${({$color:e})=>e};
  background: ${({$bgColor:e})=>e||"rgba(30, 36, 32, 0.06)"};
  white-space: nowrap;

  .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
  }
`,Y1=N.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
`,Cs=N.button`
  width: 28px;
  height: 28px;
  border-radius: 6px;
  border: 1px solid transparent;
  background: transparent;
  color: ${({$danger:e,$active:s,theme:i})=>e?i.colors.status.CRITICAL:s?i.colors.brandPrimary:i.colors.textSecondary};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    background: ${({$danger:e,theme:s})=>e?"rgba(200, 30, 30, 0.08)":s.colors.bgSurfaceHover};
    color: ${({$danger:e,theme:s})=>e?s.colors.status.CRITICAL:s.colors.textPrimary};
  }

  &:active {
    transform: scale(0.95);
  }

  @media (max-width: 639px) {
    width: 36px;
    height: 36px;
    &[data-desktop-only-tool="true"] {
      display: none;
    }
  }
`,ym=N.h2`
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: ${({theme:e})=>e.colors.textPrimary};
  line-height: 1.18;
  word-break: break-word;

  @media (max-height: 700px) {
    font-size: 1.06rem;
  }
`,bm=N.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 2px;

  .loc-text {
    font-size: 0.78rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    line-height: 1.35;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,vm=N.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 7px;
  border-radius: 5px;
  border: 1px solid
    ${({$open:e,theme:s})=>e?"rgba(45, 106, 79, 0.3)":s.colors.borderSubtle};
  background: ${({$open:e,theme:s})=>e?s.colors.brandPrimarySubtle:"transparent"};
  color: ${({$open:e,theme:s})=>e?s.colors.brandPrimary:s.colors.textSecondary};
  font-size: 0.7rem;
  font-weight: 600;
  cursor: pointer;
  flex-shrink: 0;
  transition: background 150ms ease, color 150ms ease, border-color 150ms ease;

  &:hover {
    background: ${({theme:e})=>e.colors.bgSurfaceHover};
    color: ${({theme:e})=>e.colors.textPrimary};
    border-color: ${({theme:e})=>e.colors.borderStrong};
  }
`,Q1=N.select`
  width: 100%;
  height: 32px;
  padding: 0 10px;
  border-radius: 7px;
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  color: ${({theme:e})=>e.colors.textPrimary};
  border: 1px solid ${({theme:e})=>e.colors.borderStrong};
  font-size: 0.76rem;
  font-weight: 500;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: ${({theme:e})=>e.colors.brandPrimary};
    background: ${({theme:e})=>e.colors.bgSurface};
    box-shadow: 0 0 0 3px rgba(45, 106, 79, 0.12);
  }
`,X1=N.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 9px;
  border-radius: 7px;
  background: ${({$bg:e})=>e};
  font-size: 0.73rem;

  .act-left {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
    color: ${({theme:e})=>e.colors.textPrimary};
    font-weight: 600;
  }

  .act-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: ${({$color:e})=>e};
    flex-shrink: 0;
  }

  .act-headline {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .act-right {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.68rem;
    font-weight: 600;
    color: ${({$color:e})=>e};
    white-space: nowrap;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
`,J1=N.div`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 0 16px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurface};
  overflow-x: auto;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`,Z1=N.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 10px;

  .sw-search {
    position: relative;
    display: flex;
    align-items: center;
  }

  .sw-search svg {
    position: absolute;
    left: 10px;
    color: ${({theme:e})=>e.colors.textMuted};
    pointer-events: none;
  }

  .sw-search input {
    width: 100%;
    height: 32px;
    padding: 0 28px 0 30px;
    border-radius: ${({theme:e})=>e.radius.sm};
    border: 1px solid ${({theme:e})=>e.colors.borderStrong};
    background: ${({theme:e})=>e.colors.bgSurface};
    color: ${({theme:e})=>e.colors.textPrimary};
    font-size: 0.76rem;
    outline: none;
    transition: border-color 140ms ease;
  }

  .sw-search input:focus {
    border-color: ${({theme:e})=>e.colors.brandPrimary};
  }

  .sw-clear {
    position: absolute;
    right: 6px;
    width: 20px;
    height: 20px;
    border: none;
    background: transparent;
    color: ${({theme:e})=>e.colors.textMuted};
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 4px;
  }

  .sw-chips-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    flex-wrap: wrap;
  }

  .sw-chips {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    flex-wrap: wrap;
  }

  .sw-meta {
    font-size: 0.68rem;
    color: ${({theme:e})=>e.colors.textMuted};
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
  }
`,Uu=N.button`
  height: 24px;
  padding: 0 9px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:e,theme:s})=>e?s.colors.brandPrimary:s.colors.borderSubtle};
  background: ${({$active:e})=>e?"rgba(45, 106, 79, 0.11)":"transparent"};
  color: ${({$active:e,theme:s})=>e?s.colors.brandPrimary:s.colors.textSecondary};
  font-size: 0.7rem;
  font-weight: ${({$active:e})=>e?700:500};
  cursor: pointer;
  transition: all 140ms ease;

  &:hover {
    border-color: ${({theme:e})=>e.colors.brandPrimary};
    color: ${({theme:e})=>e.colors.brandPrimary};
  }
`,eb=N.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`,tb=N.div`
  padding: 8px 10px;
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurface};
  display: flex;
  flex-direction: column;
  gap: 3px;
  transition: border-color 140ms ease, background 140ms ease;

  &:hover {
    border-color: ${({theme:e})=>e.colors.borderStrong};
    background: ${({theme:e})=>e.colors.bgSurfaceHover};
  }

  .sw-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 8px;
  }

  .sw-name {
    font-size: 0.78rem;
    font-weight: 650;
    color: ${({theme:e})=>e.colors.textPrimary};
    line-height: 1.28;
    word-break: break-word;
  }

  .sw-ver {
    flex-shrink: 0;
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.68rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textSecondary};
    background: rgba(30, 36, 32, 0.05);
    padding: 1px 6px;
    border-radius: 4px;
    max-width: 130px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .sw-sub {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 0.7rem;
    color: ${({theme:e})=>e.colors.textSecondary};
  }

  .sw-pub {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    min-width: 0;
    flex: 1;
  }

  .sw-tags {
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.66rem;
    color: ${({theme:e})=>e.colors.textMuted};
  }

  .sw-scope-pill {
    padding: 1px 5px;
    border-radius: 4px;
    font-family: ${({theme:e})=>e.fonts.sans};
    font-size: 0.64rem;
    font-weight: 600;
  }

  .sw-scope-pill.user {
    background: rgba(180, 83, 9, 0.1);
    color: #b45309;
  }

  .sw-scope-pill.machine {
    background: rgba(45, 106, 79, 0.09);
    color: #2d6a4f;
  }
`,hc=N.button`
  position: relative;
  height: 34px;
  padding: 0 2px;
  border: none;
  background: transparent;
  color: ${({$active:e,theme:s})=>e?s.colors.textPrimary:s.colors.textSecondary};
  font-size: 0.78rem;
  font-weight: ${({$active:e})=>e?700:500};
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: color 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  &::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: -1px;
    height: 2px;
    border-radius: 2px 2px 0 0;
    background: ${({$active:e,theme:s})=>e?s.colors.brandPrimary:"transparent"};
    transition: background 180ms cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  .tab-count {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.66rem;
    font-weight: 600;
    padding: 1px 6px;
    border-radius: 999px;
    background: ${({$active:e,$highlight:s})=>e||s?"rgba(45, 106, 79, 0.11)":"rgba(30, 36, 32, 0.06)"};
    color: ${({$active:e,$highlight:s,theme:i})=>e||s?i.colors.brandPrimary:i.colors.textSecondary};
  }
`,nb=N.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 10px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Wu=N.footer`
  flex-shrink: 0;
  padding: 8px 16px 10px;
  border-top: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurface};
`,rb=N.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding-bottom: 9px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
`,mc=N.div`
  padding: 0 10px;
  border-right: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;

  &:first-child {
    padding-left: 0;
  }

  &:last-child {
    border-right: none;
    padding-right: 0;
  }

  .m-lbl {
    font-size: 0.69rem;
    font-weight: 500;
    color: ${({theme:e})=>e.colors.textSecondary};
  }

  .m-val {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.06rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: ${({$tone:e})=>e};
    line-height: 1.15;
  }

  .m-track {
    height: 3px;
    background: rgba(30, 36, 32, 0.08);
    border-radius: 2px;
    overflow: hidden;
    margin-top: 2px;

    i {
      display: block;
      height: 100%;
      border-radius: 2px;
      transition: width 300ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }
  }
`,sb=N.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-bottom: 8px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};

  .spark-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textSecondary};
  }

  .spark-legend {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.66rem;
    color: ${({theme:e})=>e.colors.textSecondary};

    span {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    i {
      width: 8px;
      height: 2.5px;
      border-radius: 2px;
      display: inline-block;
    }
  }

  .spark-empty {
    font-size: 0.74rem;
    color: ${({theme:e})=>e.colors.textMuted};
  }
`,ob=N.dl`
  display: flex;
  flex-direction: column;
  margin: 0;
`,Zr=N.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  padding: 5px 0;
  border-bottom: 1px solid rgba(30, 36, 32, 0.06);

  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }

  dt {
    font-size: 0.74rem;
    font-weight: 500;
    color: ${({theme:e})=>e.colors.textSecondary};
    flex-shrink: 0;
  }

  dd {
    margin: 0;
    font-size: 0.78rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textPrimary};
    text-align: right;
    word-break: break-word;
    display: inline-flex;
    align-items: center;
    justify-content: flex-end;
    gap: 6px;
    min-width: 0;

    &.mono {
      font-family: ${({theme:e})=>e.fonts.mono};
      font-variant-numeric: tabular-nums;
      font-size: 0.74rem;
    }
  }
`,Vu=N.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 5px;
  margin: -2px -5px;
  border: none;
  border-radius: 5px;
  background: transparent;
  color: ${({$copied:e,theme:s})=>e?s.colors.brandPrimary:s.colors.textPrimary};
  font-family: ${({theme:e})=>e.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  .copy-ico {
    display: inline-flex;
    color: ${({$copied:e,theme:s})=>e?s.colors.brandPrimary:s.colors.textMuted};
    opacity: ${({$copied:e})=>e?1:.6};
    transition: opacity 150ms ease, color 150ms ease;
  }

  &:hover {
    background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  }

  &:hover .copy-ico {
    opacity: 1;
    color: ${({theme:e})=>e.colors.brandPrimary};
  }
`,ib=N.div`
  font-size: 0.74rem;
  color: ${({theme:e})=>e.colors.textSecondary};
  padding: 8px 10px;
  border-radius: 7px;
  border: 1px dashed ${({theme:e})=>e.colors.borderStrong};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  line-height: 1.42;

  strong {
    color: ${({theme:e})=>e.colors.textPrimary};
  }
`,ab=N.button`
  width: 100%;
  height: 34px;
  padding: 0 14px;
  border-radius: 8px;
  border: none;
  background: ${({theme:e})=>e.colors.brandPrimary};
  color: #ffffff;
  font-size: 0.8rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  cursor: ${({disabled:e})=>e?"wait":"pointer"};
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover:not(:disabled) {
    background: ${({theme:e})=>e.colors.brandPrimaryHover};
    transform: translateY(-1px);
  }

  &:active:not(:disabled) {
    transform: translateY(0) scale(0.985);
  }

  &:disabled {
    opacity: 0.55;
  }
`,wm=N.div`
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: 9px;
  padding: 11px 12px;
  background: #f9faf8;
  display: flex;
  flex-direction: column;
  gap: 7px;

  .ps-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .ps-title {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.74rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
  }
  .ps-pill {
    padding: 2px 7px;
    border-radius: 999px;
    font-size: 0.66rem;
    font-weight: 700;
    white-space: nowrap;
  }
  .ps-counts {
    font-size: 0.72rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    line-height: 1.4;
  }
  .ps-event {
    font-size: 0.69rem;
    color: #9a3412;
    background: rgba(180, 83, 9, 0.08);
    border-radius: 6px;
    padding: 5px 8px;
    line-height: 1.35;
  }
  .ps-error {
    font-size: 0.69rem;
    color: #b91c1c;
    background: rgba(200, 30, 30, 0.08);
    border: 1px solid rgba(200, 30, 30, 0.22);
    border-radius: 6px;
    padding: 6px 8px;
    line-height: 1.38;
  }
  .ps-foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    flex-wrap: wrap;
    font-size: 0.68rem;
    color: ${({theme:e})=>e.colors.textMuted};
  }
  .ps-link {
    border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
    background: #ffffff;
    color: ${({theme:e})=>e.colors.brandPrimary};
    border-radius: 6px;
    padding: 4px 8px;
    font-size: 0.69rem;
    font-weight: 700;
    cursor: pointer;

    &:hover {
      background: ${({theme:e})=>e.colors.brandPrimarySubtle};
    }
  }
`,Sm=N.div`
  border: 1px solid ${({$active:e,theme:s})=>e?"rgba(37, 99, 235, 0.36)":s.colors.borderSubtle};
  background: ${({$active:e,theme:s})=>e?"rgba(37, 99, 235, 0.04)":s.colors.bgSurfaceSubtle};
  border-radius: 10px;
  padding: 11px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;

  .ra-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .ra-title {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.74rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  .ra-pill {
    font-size: 0.65rem;
    font-weight: 700;
    padding: 2px 7px;
    border-radius: 999px;
    white-space: nowrap;
  }

  .ra-meta {
    font-size: 0.73rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    line-height: 1.4;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    flex-wrap: wrap;
  }

  .ra-id {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
    letter-spacing: 0.03em;
  }

  .ra-error {
    font-size: 0.7rem;
    font-weight: 600;
    color: #b91c1c;
    background: rgba(200, 30, 30, 0.08);
    border: 1px solid rgba(200, 30, 30, 0.22);
    border-radius: 6px;
    padding: 6px 8px;
    line-height: 1.38;
  }

  .ra-actions {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    flex-wrap: wrap;
  }

  .ra-connect-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    height: 30px;
    padding: 0 12px;
    border-radius: 7px;
    border: none;
    background: ${({theme:e})=>e.colors.brandPrimary};
    color: #ffffff;
    font-size: 0.74rem;
    font-weight: 700;
    cursor: pointer;

    &:hover:not(:disabled) {
      background: ${({theme:e})=>e.colors.brandPrimaryHover};
    }

    &:disabled {
      opacity: 0.48;
      cursor: not-allowed;
    }
  }

  .ra-end-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    height: 28px;
    padding: 0 10px;
    border-radius: 6px;
    border: 1px solid rgba(200, 30, 30, 0.35);
    background: rgba(200, 30, 30, 0.07);
    color: #b91c1c;
    font-size: 0.71rem;
    font-weight: 700;
    cursor: pointer;

    &:hover:not(:disabled) {
      background: rgba(200, 30, 30, 0.13);
    }
  }
`,lb=N.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  .rf-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    flex-wrap: wrap;
  }

  label {
    font-size: 0.74rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  .rf-status {
    font-size: 0.7rem;
    font-weight: 600;
    color: ${({$ok:e,$invalid:s,theme:i})=>s?i.colors.status.CRITICAL:e?i.colors.brandPrimary:"#92400E"};
  }

  input {
    width: 100%;
    height: 36px;
    border: 1px solid
      ${({$invalid:e,theme:s})=>e?s.colors.status.CRITICAL:s.colors.borderStrong};
    border-radius: 7px;
    background: ${({theme:e})=>e.colors.bgSurface};
    color: ${({theme:e})=>e.colors.textPrimary};
    font-size: 0.8rem;
    padding: 0 11px;
    transition: border-color 140ms ease, box-shadow 140ms ease;

    &:focus {
      outline: none;
      border-color: ${({$invalid:e,theme:s})=>e?s.colors.status.CRITICAL:s.colors.brandPrimary};
      box-shadow: ${({$invalid:e})=>e?"0 0 0 3px rgba(200, 30, 30, 0.14)":"0 0 0 3px rgba(45, 106, 79, 0.12)"};
    }
  }

  .rf-chips {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 2px;
  }

  .rf-chips-label {
    font-size: 0.69rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textMuted};
    margin-right: 2px;
  }

  .rf-chip {
    height: 25px;
    padding: 0 9px;
    border-radius: 999px;
    border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
    background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
    color: ${({theme:e})=>e.colors.textSecondary};
    font-size: 0.71rem;
    font-weight: 500;
    cursor: pointer;
    transition: background 140ms ease, border-color 140ms ease, color 140ms ease;

    &:hover {
      border-color: ${({theme:e})=>e.colors.brandPrimary};
      background: rgba(45, 106, 79, 0.08);
      color: ${({theme:e})=>e.colors.brandPrimary};
    }

    &[data-active="true"] {
      border-color: ${({theme:e})=>e.colors.brandPrimary};
      background: rgba(45, 106, 79, 0.12);
      color: ${({theme:e})=>e.colors.brandPrimary};
      font-weight: 600;
    }
  }
`,cb=N.div`
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  border-radius: 8px;
  padding: 11px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;

  .rc-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    flex-wrap: wrap;
  }

  .rc-k {
    font-size: 0.7rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textSecondary};
  }

  .rc-v {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.82rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
    letter-spacing: 0.03em;
  }

  .rc-btns {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
`,db=N.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;

  a.ra-launch-primary {
    flex: 1;
    min-width: 170px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    height: 36px;
    padding: 0 14px;
    border-radius: 7px;
    background: ${({theme:e})=>e.colors.brandPrimary};
    color: #ffffff;
    font-size: 0.78rem;
    font-weight: 700;
    text-decoration: none;

    &:hover {
      background: ${({theme:e})=>e.colors.brandPrimaryHover};
    }
  }

  a.ra-launch-secondary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    height: 36px;
    padding: 0 12px;
    border-radius: 7px;
    border: 1px solid ${({theme:e})=>e.colors.borderStrong};
    background: ${({theme:e})=>e.colors.bgSurface};
    color: ${({theme:e})=>e.colors.textPrimary};
    font-size: 0.75rem;
    font-weight: 600;
    text-decoration: none;

    &:hover {
      background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
    }
  }
`,ub=N.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.76rem;
  font-weight: 700;
  color: ${({theme:e})=>e.colors.textPrimary};

  .lead-meta {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.68rem;
    font-weight: 500;
    color: ${({theme:e})=>e.colors.textSecondary};
  }
`,pb=N.div`
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
`,jm=N.button`
  height: 25px;
  padding: 0 9px;
  border-radius: 6px;
  border: 1px solid
    ${({$active:e,theme:s})=>e?"rgba(45, 106, 79, 0.28)":s.colors.borderSubtle};
  background: ${({$active:e,theme:s})=>e?s.colors.brandPrimarySubtle:s.colors.bgSurface};
  color: ${({$active:e,theme:s})=>e?s.colors.brandPrimary:s.colors.textSecondary};
  font-size: 0.7rem;
  font-weight: ${({$active:e})=>e?700:500};
  cursor: pointer;
  transition: background 140ms ease, color 140ms ease, border-color 140ms ease;

  &:hover {
    color: ${({$active:e,theme:s})=>e?s.colors.brandPrimary:s.colors.textPrimary};
    border-color: ${({$active:e,theme:s})=>e?"rgba(45, 106, 79, 0.35)":s.colors.borderStrong};
  }
`,fb=N.section`
  display: flex;
  flex-direction: column;
  gap: 3px;
`,hb=N.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 2px 2px 4px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  font-size: 0.69rem;
  font-weight: 700;
  color: ${({theme:e})=>e.colors.textSecondary};

  .grp-count {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.65rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textMuted};
  }
`,mb=N.div`
  display: flex;
  flex-direction: column;
`,gb=N.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 8px;
  margin: 0 -2px;
  border: 1px solid transparent;
  border-bottom-color: rgba(30, 36, 32, 0.055);
  border-radius: 8px;
  background: transparent;
  text-align: left;
  color: ${({disabled:e,theme:s})=>e?s.colors.textMuted:s.colors.textPrimary};
  cursor: ${({disabled:e})=>e?"not-allowed":"pointer"};
  opacity: ${({disabled:e})=>e?.56:1};
  transition: background 140ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 140ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:last-child {
    border-bottom-color: transparent;
  }

  &:hover:not(:disabled) {
    background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
    border-color: ${({theme:e})=>e.colors.borderSubtle};
  }

  &:hover:not(:disabled) .act-ico {
    background: ${({$risk:e,theme:s})=>e==="HIGH"?"rgba(200, 30, 30, 0.12)":e==="MEDIUM"?"rgba(180, 83, 9, 0.12)":s.colors.brandPrimarySubtle};
    color: ${({$risk:e,theme:s})=>e==="HIGH"?s.colors.status.CRITICAL:e==="MEDIUM"?s.colors.status.WARNING:s.colors.brandPrimary};
  }

  &:hover:not(:disabled) .act-chev {
    color: ${({theme:e})=>e.colors.brandPrimary};
    transform: translateX(2px);
  }

  &:active:not(:disabled) {
    transform: scale(0.992);
  }

  .act-ico {
    width: 30px;
    height: 30px;
    border-radius: 7px;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: ${({$risk:e,theme:s})=>e==="HIGH"?"rgba(200, 30, 30, 0.07)":e==="MEDIUM"?"rgba(180, 83, 9, 0.07)":s.colors.bgSurfaceSubtle};
    color: ${({$risk:e,theme:s})=>e==="HIGH"?s.colors.status.CRITICAL:e==="MEDIUM"?s.colors.status.WARNING:s.colors.textSecondary};
    transition: background 140ms ease, color 140ms ease;
  }

  .act-copy {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 1px;
  }

  .act-title {
    font-size: 0.79rem;
    font-weight: 600;
    line-height: 1.25;
    color: inherit;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .act-sub {
    font-size: 0.7rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    line-height: 1.3;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .act-trail {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
  }

  .act-risk-pill {
    padding: 2px 6px;
    border-radius: 5px;
    font-size: 0.65rem;
    font-weight: 600;
    background: ${({$risk:e})=>e==="HIGH"?"rgba(200, 30, 30, 0.08)":"rgba(180, 83, 9, 0.09)"};
    color: ${({$risk:e,theme:s})=>e==="HIGH"?s.colors.status.CRITICAL:s.colors.status.WARNING};
  }

  .act-locked {
    font-size: 0.66rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textMuted};
  }

  .act-busy {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 0.68rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.brandPrimary};

    i {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: currentColor;
      animation: ${Bp} 1.1s ease-in-out infinite;
    }
  }

  .act-chev {
    color: ${({theme:e})=>e.colors.textMuted};
    display: inline-flex;
    transition: transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1), color 150ms ease;
  }
`,xb=N.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;

  .le-left {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }

  .le-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    flex-shrink: 0;
    background: ${({$tone:e})=>e};
    animation: ${({$pulsing:e})=>e?Bp:"none"} 1.2s ease-in-out infinite;
  }

  .le-text {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .le-title {
    font-size: 0.74rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .le-meta {
    font-size: 0.68rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .le-btn {
    height: 28px;
    padding: 0 10px;
    border-radius: 6px;
    border: 1px solid ${({theme:e})=>e.colors.borderStrong};
    background: ${({theme:e})=>e.colors.bgSurface};
    color: ${({theme:e})=>e.colors.textPrimary};
    font-size: 0.72rem;
    font-weight: 600;
    flex-shrink: 0;
    cursor: pointer;
    transition: background 140ms ease, border-color 140ms ease;

    &:hover {
      background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
      border-color: ${({theme:e})=>e.colors.brandPrimary};
      color: ${({theme:e})=>e.colors.brandPrimary};
    }
  }
`,yb=N.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 180px;
`,Ca=N.div`
  margin: auto 0;
  padding: 20px 12px;
  text-align: center;
  color: ${({theme:e})=>e.colors.textSecondary};
  font-size: 0.8rem;
  line-height: 1.5;

  strong {
    display: block;
    color: ${({theme:e})=>e.colors.textPrimary};
    margin-bottom: 4px;
    font-size: 0.84rem;
  }
`,bb=N.div`
  display: flex;
  flex-direction: column;
  align-items: ${({$fromTi:e})=>e?"flex-end":"flex-start"};
`,vb=N.div`
  max-width: 86%;
  padding: 8px 11px;
  border-radius: ${({$fromTi:e})=>e?"11px 11px 3px 11px":"11px 11px 11px 3px"};
  background: ${({$fromTi:e})=>e?"#E9F4EE":"#F3F5F2"};
  border: 1px solid
    ${({$fromTi:e})=>e?"rgba(45, 106, 79, 0.16)":"rgba(30, 36, 32, 0.08)"};
  font-size: 0.8rem;
  line-height: 1.44;
  color: ${({theme:e})=>e.colors.textPrimary};
  word-break: break-word;

  .cb-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 10px;
    margin-bottom: 3px;
  }

  .cb-sender {
    font-size: 0.7rem;
    font-weight: 700;
    color: ${({$fromTi:e,theme:s})=>e?s.colors.brandPrimary:s.colors.textPrimary};
  }

  .cb-time {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.64rem;
    color: ${({theme:e})=>e.colors.textMuted};
  }
`,wb=N.form`
  display: flex;
  gap: 6px;

  input {
    flex: 1;
    height: 36px;
    padding: 0 11px;
    border-radius: 8px;
    background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
    border: 1px solid ${({theme:e})=>e.colors.borderStrong};
    color: ${({theme:e})=>e.colors.textPrimary};
    font-size: 0.8rem;
    transition: border-color 140ms ease, background 140ms ease;

    &::placeholder {
      color: ${({theme:e})=>e.colors.textMuted};
    }

    &:focus {
      outline: none;
      border-color: ${({theme:e})=>e.colors.brandPrimary};
      background: ${({theme:e})=>e.colors.bgSurface};
      box-shadow: 0 0 0 3px rgba(45, 106, 79, 0.12);
    }
  }

  button {
    height: 36px;
    padding: 0 14px;
    border-radius: 8px;
    border: none;
    background: ${({theme:e})=>e.colors.brandPrimary};
    color: #ffffff;
    font-size: 0.78rem;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    cursor: pointer;
    transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
      transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

    &:hover:not(:disabled) {
      background: ${({theme:e})=>e.colors.brandPrimaryHover};
    }

    &:active:not(:disabled) {
      transform: scale(0.985);
    }

    &:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
  }
`,$a=N.div`
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(30, 36, 32, 0.44);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  pointer-events: auto;
  animation: ${W1} 160ms ease-out;
`,Ia=N.div`
  width: 100%;
  max-width: 520px;
  background: ${({theme:e})=>e.colors.bgSurface};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: 14px;
  padding: 20px 22px 18px;
  box-shadow: 0 20px 44px -12px rgba(24, 32, 27, 0.22), 0 4px 12px rgba(24, 32, 27, 0.08);
  display: flex;
  flex-direction: column;
  gap: 14px;
  color: ${({theme:e})=>e.colors.textPrimary};
  animation: ${V1} 190ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ra=N.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};

  .mh-left {
    display: flex;
    align-items: flex-start;
    gap: 11px;
    min-width: 0;
  }

  .mh-copy {
    min-width: 0;
  }

  h3 {
    font-size: 1rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: ${({theme:e})=>e.colors.textPrimary};
    line-height: 1.25;
  }

  .m-sub {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
    font-size: 0.74rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    margin-top: 3px;

    .m-mono {
      font-family: ${({theme:e})=>e.fonts.mono};
      font-variant-numeric: tabular-nums;
      font-size: 0.71rem;
    }
  }

  .mh-right {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
  }
`,Aa=N.div`
  width: 36px;
  height: 36px;
  border-radius: 9px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${({$tone:e,theme:s})=>e==="danger"?"rgba(200, 30, 30, 0.09)":e==="warning"?"rgba(180, 83, 9, 0.1)":s.colors.brandPrimarySubtle};
  color: ${({$tone:e,theme:s})=>e==="danger"?s.colors.status.CRITICAL:e==="warning"?s.colors.status.WARNING:s.colors.brandPrimary};
`,Sb=N.ol`
  list-style: none;
  margin: 0;
  padding: 9px 12px;
  border-radius: 9px;
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
`,Gu=N.li`
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;

  .st-mark {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.65rem;
    font-weight: 700;
    background: ${({$state:e,theme:s})=>e==="done"?s.colors.brandPrimary:e==="error"?s.colors.status.CRITICAL:e==="active"?"rgba(45, 106, 79, 0.15)":"rgba(30, 36, 32, 0.08)"};
    color: ${({$state:e,theme:s})=>e==="done"||e==="error"?"#FFFFFF":e==="active"?s.colors.brandPrimary:s.colors.textMuted};
    animation: ${({$state:e})=>e==="active"?Bp:"none"} 1.25s ease-in-out infinite;
  }

  .st-lbl {
    font-size: 0.72rem;
    font-weight: ${({$state:e})=>e==="pending"?500:600};
    color: ${({$state:e,theme:s})=>e==="error"?s.colors.status.CRITICAL:e==="pending"?s.colors.textMuted:s.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,qu=N.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  padding: 10px 12px;
  border-radius: 9px;
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};

  .ts-cell {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 0 10px;
    border-right: 1px solid ${({theme:e})=>e.colors.borderSubtle};
    min-width: 0;

    &:first-child {
      padding-left: 0;
    }

    &:last-child {
      border-right: none;
      padding-right: 0;
    }
  }

  .ts-k {
    font-size: 0.67rem;
    font-weight: 500;
    color: ${({theme:e})=>e.colors.textSecondary};
  }

  .ts-v {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.77rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,Nm=N.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 9px;
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-left: 3px solid
    ${({$tone:e,theme:s})=>e==="danger"?s.colors.status.CRITICAL:e==="warning"?s.colors.status.WARNING:s.colors.brandPrimary};
  background: ${({$tone:e,theme:s})=>e==="danger"?"rgba(200, 30, 30, 0.05)":e==="warning"?"rgba(180, 83, 9, 0.06)":s.colors.bgSurfaceSubtle};

  .on-ico {
    margin-top: 1px;
    flex-shrink: 0;
    color: ${({$tone:e,theme:s})=>e==="danger"?s.colors.status.CRITICAL:e==="warning"?s.colors.status.WARNING:s.colors.brandPrimary};
  }

  .on-body {
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
  }

  .on-lead {
    font-size: 0.76rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  .on-msg {
    font-size: 0.8rem;
    line-height: 1.5;
    color: ${({theme:e})=>e.colors.textSecondary};
    word-break: break-word;
  }
`,jb=N.dl`
  margin: 0;
  padding: 4px 14px;
  border-radius: 9px;
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  max-height: 260px;
  overflow-y: auto;
`,Nb=N.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 14px;
  padding: 7px 0;
  border-bottom: 1px solid rgba(30, 36, 32, 0.06);

  &:last-child {
    border-bottom: none;
  }

  dt {
    font-size: 0.74rem;
    font-weight: 500;
    color: ${({theme:e})=>e.colors.textSecondary};
    flex-shrink: 0;
  }

  dd {
    margin: 0;
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.76rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textPrimary};
    text-align: right;
    word-break: break-word;
  }
`,kb=N.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  max-height: 260px;
  overflow-y: auto;
`,_b=N.label`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 9px;
  border: 1px solid
    ${({$selected:e,theme:s})=>e?s.colors.brandPrimary:s.colors.borderSubtle};
  background: ${({$selected:e,theme:s})=>e?"rgba(45, 106, 79, 0.06)":s.colors.bgSurface};
  cursor: pointer;
  transition: border-color 140ms ease, background 140ms ease;

  &:hover {
    border-color: ${({$selected:e,theme:s})=>e?s.colors.brandPrimary:s.colors.borderStrong};
  }

  input {
    position: absolute;
    opacity: 0;
    pointer-events: none;
  }

  .pr-left {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }

  .pr-ico {
    width: 30px;
    height: 30px;
    border-radius: 7px;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: ${({$selected:e,theme:s})=>e?s.colors.brandPrimarySubtle:s.colors.bgSurfaceSubtle};
    color: ${({$selected:e,theme:s})=>e?s.colors.brandPrimary:s.colors.textSecondary};
  }

  .pr-info {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  .pr-name {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 0.81rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  .pr-tag {
    padding: 1px 6px;
    border-radius: 999px;
    font-size: 0.64rem;
    font-weight: 600;
    background: ${({$source:e})=>e==="NETWORK"?"rgba(29, 78, 216, 0.09)":e==="INSTALLED"?"rgba(45, 106, 79, 0.1)":"rgba(180, 83, 9, 0.1)"};
    color: ${({$source:e})=>e==="NETWORK"?"#1D4ED8":e==="INSTALLED"?"#2D6A4F":"#92400E"};
  }

  .pr-ip {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.72rem;
    color: ${({theme:e})=>e.colors.textSecondary};
  }

  .pr-check {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 1.5px solid
      ${({$selected:e,theme:s})=>e?s.colors.brandPrimary:s.colors.borderStrong};
    background: ${({$selected:e,theme:s})=>e?s.colors.brandPrimary:"transparent"};
    color: #ffffff;
  }
`,ao=N.div`
  padding: 10px 12px;
  border-radius: 0 8px 8px 0;
  border-left: 3px solid
    ${({$tone:e,theme:s})=>e==="danger"?s.colors.status.CRITICAL:e==="ok"||e==="brand"?s.colors.brandPrimary:s.colors.status.WARNING};
  background: ${({$tone:e})=>e==="danger"?"rgba(200, 30, 30, 0.06)":e==="ok"||e==="brand"?"rgba(45, 106, 79, 0.08)":"rgba(180, 83, 9, 0.07)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":e==="ok"||e==="brand"?"#166534":"#92400E"};
  font-size: 0.79rem;
  line-height: 1.48;
`,vi=N.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding-top: 10px;
  border-top: 1px solid ${({theme:e})=>e.colors.borderSubtle};

  .mf-left,
  .mf-right {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
`,Tn=N.button`
  height: 35px;
  padding: 0 14px;
  border-radius: 8px;
  font-size: 0.79rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  white-space: nowrap;
  flex-shrink: 0;
  cursor: ${({disabled:e})=>e?"not-allowed":"pointer"};
  border: 1px solid
    ${({$variant:e,theme:s})=>e==="primary"?s.colors.brandPrimary:e==="danger"?s.colors.status.CRITICAL:e==="ghost"?"transparent":s.colors.borderStrong};
  background: ${({$variant:e,theme:s})=>e==="primary"?s.colors.brandPrimary:e==="danger"?s.colors.status.CRITICAL:e==="ghost"?"transparent":s.colors.bgSurface};
  color: ${({$variant:e,$copied:s,theme:i})=>e==="primary"||e==="danger"?"#FFFFFF":s?i.colors.brandPrimary:i.colors.textPrimary};
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 150ms ease,
    color 150ms ease,
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover:not(:disabled) {
    background: ${({$variant:e,theme:s})=>e==="primary"?s.colors.brandPrimaryHover:e==="danger"?"#B41A1A":s.colors.bgSurfaceSubtle};
    transform: translateY(-1px);
  }

  &:active:not(:disabled) {
    transform: scale(0.985);
  }

  &:disabled {
    opacity: 0.45;
  }
`;function Ta(e,s=!0){const i=Math.max(0,Math.floor(Number(e||0)));if(i<60)return`${i}s`;const l=Math.floor(i/60),u=i%60;if(l<60)return s&&u>0?`${l}m ${u}s`:`${l} min`;const f=Math.floor(l/60),m=l%60;if(f<24)return m>0?`${f}h ${m}m`:`${f}h`;const v=Math.floor(f/24),w=f%24;return w>0?`${v}d ${w}h`:`${v} dia(s)`}function Eb(e){const s=le(e||"").trim();if(!s)return{structured:!1,items:[],message:""};const i=s.split("|").map(f=>f.trim()).filter(Boolean),l=[];let u=i.length>=2;for(const f of i){const m=f.indexOf(":");m>0&&m<36&&m<f.length-1?l.push({label:f.slice(0,m).trim(),value:f.slice(m+1).trim()}):u=!1}return u&&l.length>=2?{structured:!0,items:l,message:s}:{structured:!1,items:[],message:s}}function km(e){return e==="FAILED"?{label:"Falha",tone:"danger",color:ce.colors.status.CRITICAL,bg:ce.colors.statusBg.CRITICAL,lead:"A tarefa retornou erro durante a execução"}:e==="EXPIRED"?{label:"Expirado",tone:"danger",color:ce.colors.status.CRITICAL,bg:ce.colors.statusBg.CRITICAL,lead:"Tempo limite atingido sem resposta do agente"}:e==="RUNNING"?{label:"Executando",tone:"brand",color:ce.colors.brandPrimary,bg:"rgba(45, 106, 79, 0.1)",lead:"Enviando ordem assinada ao agente Windows"}:e==="DISPATCHED"||e==="PENDING"?{label:"Na fila do agente",tone:"warning",color:ce.colors.status.WARNING,bg:ce.colors.statusBg.WARNING,lead:"Aguardando retorno real do equipamento"}:{label:"Concluído",tone:"ok",color:ce.colors.status.NORMAL,bg:ce.colors.statusBg.NORMAL,lead:"Execução concluída com sucesso"}}function Cb({telemetryHistory:e=[]}){const s=Array.isArray(e)&&e.length>=2,{cpuPath:i,cpuAreaPath:l,ramPath:u,lastCpuPt:f}=y.useMemo(()=>{if(!s)return{cpuPath:"",cpuAreaPath:"",ramPath:"",lastCpuPt:null};const m=e.slice(0,14).reverse(),v=400,w=36,q=(v-6)/Math.max(1,m.length-1),P=L=>m.map((Y,E)=>{const I=Math.min(100,Math.max(0,Number(Y[L]||0)));return{x:Number((E*q+2).toFixed(1)),y:Number((w-I/100*(w-8)-4).toFixed(1))}}),O=P("cpu_usage_pct"),X=P("ram_usage_pct"),me=L=>L.map((Y,E)=>`${E===0?"M":"L"}${Y.x},${Y.y}`).join(" "),J=me(O),Z=`${J} L${O[O.length-1].x},${w} L${O[0].x},${w} Z`;return{cpuPath:J,cpuAreaPath:Z,ramPath:me(X),lastCpuPt:O[O.length-1]}},[s,e]);return r.jsxs(sb,{children:[r.jsxs("div",{className:"spark-head",children:[r.jsxs("span",{children:["Histórico de uso (",e.length,")"]}),r.jsxs("div",{className:"spark-legend",children:[r.jsxs("span",{children:[r.jsx("i",{style:{background:ce.colors.brandPrimary}})," CPU"]}),r.jsxs("span",{children:[r.jsx("i",{style:{background:ce.colors.status.OFFLINE}})," RAM"]})]})]}),s?r.jsxs("svg",{width:"100%",height:"36",viewBox:"0 0 400 36",preserveAspectRatio:"xMidYMid meet",children:[r.jsx("defs",{children:r.jsxs("linearGradient",{id:"pulsoCpuGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[r.jsx("stop",{offset:"0%",stopColor:"#2D6A4F",stopOpacity:"0.2"}),r.jsx("stop",{offset:"100%",stopColor:"#2D6A4F",stopOpacity:"0.01"})]})}),r.jsx("line",{x1:"0",y1:"12",x2:"400",y2:"12",stroke:"rgba(30,36,32,0.06)"}),r.jsx("line",{x1:"0",y1:"24",x2:"400",y2:"24",stroke:"rgba(30,36,32,0.06)"}),r.jsx("path",{d:l,fill:"url(#pulsoCpuGrad)"}),r.jsx("path",{d:u,fill:"none",stroke:"#64748B",strokeWidth:"1.4",strokeDasharray:"3 2"}),r.jsx("path",{d:i,fill:"none",stroke:"#2D6A4F",strokeWidth:"1.9"}),f&&r.jsx("circle",{cx:f.x,cy:f.y,r:"3",fill:"#2D6A4F"})]}):r.jsx("span",{className:"spark-empty",children:"Aguardando ao menos 2 leituras reais para traçar a série temporal."})]})}const $b=["Suporte ao usuário","Configuração de impressora","Verificação de rede / internet","Manutenção preventiva"];function _m(e){if(!e||e.require_session_reason===void 0||e.require_session_reason===null)return!0;const s=e.require_session_reason;if(typeof s=="boolean")return s;if(typeof s=="string"){const i=s.trim().toLowerCase();return i==="true"||Number(i)===1}return!!Number(s)}function gc(e){const s=String(e||"").replace(/\s+/g,"");return s?/^\d{9}$/.test(s)?`${s.slice(0,3)} ${s.slice(3,6)} ${s.slice(6)}`:s:"—"}function Em({token:e=null,diagnostics:s,units:i=[],chatMessages:l=[],taskCatalog:u=[],currentUser:f,requestedTab:m=null,policySyncNonce:v=0,remoteSyncNonce:w=0,energySyncNonce:q=0,softwareSyncNonce:P=0,healthThresholds:O=null,onManageMachinePolicies:X=null,onOpenRemoteSettings:me=null,onOpenMachineAudit:J=null,onDispatchTask:Z,onLoadPrinters:L,onRefreshTelemetryNow:Y,onUpdateMachineAgent:E,onSendMessage:I,onAckMessages:V=null,onUpdateLocation:U,onDeleteMachine:ge,onFocusCamera:ee,onClose:xe=null}){var Wr,Ze,Vr,Pn,Fs,bo,vo,ds,Ds,nn,Ln,dn,Sn;const[T,We]=y.useState(null),[we,Oe]=y.useState(null),[ie,Fe]=y.useState(null),[pt,B]=y.useState(""),[Me,M]=y.useState(null),[G,k]=y.useState(!1),[g,W]=y.useState({idle:"",active:""}),[de,ue]=y.useState(!1),[je,Pe]=y.useState(!1),[ae,fe]=y.useState({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),[He,De]=y.useState(!1),[Ft,bt]=y.useState(""),[Gt,Ye]=y.useState(!1),[Ke,Je]=y.useState(null),[Ue,Zt]=y.useState(null),[wn,vt]=y.useState(null),[jt,mn]=y.useState("ALL"),[rt,A]=y.useState(!1),[_e,Ve]=y.useState("DIAG"),[tt,Ht]=y.useState({loading:!1,items:[],updatedAt:null,loadedMachineId:null,error:""}),[Ct,ht]=y.useState(""),[lt,qt]=y.useState("ALL"),[Ut,en]=y.useState(!1),[ot,Dt]=y.useState(null),[Kn,Mr]=y.useState(Date.now()),[nt,Q]=y.useState(null),[qe,wt]=y.useState({open:!1,task:null,reason:"",delaySeconds:60,hostVerify:"",error:""}),[Ko,nr]=y.useState({busy:!1,okText:"",errText:""}),[rs,yr]=y.useState(!1),ss=y.useRef(null),Pr=y.useRef(null),br=y.useRef(null),Lr=y.useRef(0),os=y.useRef(0);function rr(){os.current=Lr.current,Zt(null)}y.useEffect(()=>{const j=setInterval(()=>Mr(Date.now()),1e3);return()=>clearInterval(j)},[]);const $t=((Wr=s==null?void 0:s.machine)==null?void 0:Wr.id)||null;y.useEffect(()=>{nr({busy:!1,okText:"",errText:""})},[$t]),y.useEffect(()=>{if(!e||!$t){Oe(null);return}let j=!1;return Ee.getMachineEffectivePolicy(e,$t).then(H=>{j||Oe(H||null)}).catch(()=>{j||Oe(null)}),()=>{j=!0}},[e,$t,v]),y.useEffect(()=>{if(!e||!$t){M(null),k(!1);return}let j=!1;return Ee.getMachineEnergyDetail(e,$t,30).then(H=>{var re,Ae;j||(M(H||null),W({idle:((re=H==null?void 0:H.calibration)==null?void 0:re.custom_idle_watts)!=null?String(H.calibration.custom_idle_watts):"",active:((Ae=H==null?void 0:H.calibration)==null?void 0:Ae.custom_active_watts)!=null?String(H.calibration.custom_active_watts):""}))}).catch(()=>{j||M(null)}),()=>{j=!0}},[e,$t,q]),y.useEffect(()=>{if(!e||!$t){Fe(null),B("");return}let j=!1;return B(""),Ee.getMachineRemoteStatus(e,$t).then(H=>{j||(Fe(H||null),B(""),H&&!H.active_session&&fe(re=>re.open&&re.step==="ACTIVE"&&!re.busy?(Je({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),{open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}):re))}).catch(H=>{j||(Fe(null),B((H==null?void 0:H.message)||"Não foi possível consultar o status do acesso remoto."))}),()=>{j=!0}},[e,$t,w]),y.useEffect(()=>{fe({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1})},[$t]),y.useEffect(()=>{if(ae.open&&ae.step==="CONFIRM"){const j=setTimeout(()=>{var H;try{(H=Pr.current)==null||H.focus()}catch{}},40);return()=>clearTimeout(j)}},[ae.open,ae.step]);async function It(){if(!(!e||!$t))try{const j=await Ee.getMachineRemoteStatus(e,$t);Fe(j||null),B("")}catch(j){B((j==null?void 0:j.message)||"Não foi possível consultar o status do acesso remoto.")}}async function Yn(j){var Ae,Ge,Ie;if(j&&j.preventDefault&&j.preventDefault(),!e||!$t)return;const H=_m(ie),re=ae.reason.trim();if(H&&re.length<5){fe(he=>({...he,error:"Informe o motivo ou número do chamado (mínimo 5 caracteres) para iniciar o acesso remoto — ou selecione um atalho rápido abaixo."}));try{(Ae=Pr.current)==null||Ae.focus()}catch{}return}fe(he=>({...he,busy:!0,error:""}));try{const he=await Ee.startRemoteSession(e,$t,{reason:re});if(fe(Qe=>({...Qe,open:!0,step:"ACTIVE",busy:!1,error:"",session:he.session||null,connection:he.connection||null,showPassword:!1,copiedPass:!1})),It(),(Ge=he==null?void 0:he.connection)!=null&&Ge.launch_uri&&typeof window<"u"&&!((Ie=window.navigator)!=null&&Ie.webdriver))try{const Qe=document.createElement("iframe");Qe.style.display="none",Qe.src=he.connection.launch_uri,document.body.appendChild(Qe),setTimeout(()=>{try{Qe.remove()}catch{}},2500)}catch{}}catch(he){fe(Qe=>({...Qe,busy:!1,error:he.message}))}}async function zr(j){if(!(!e||!j)){fe(H=>({...H,ending:!0,error:""}));try{await Ee.endRemoteSession(e,j),Fe(H=>H&&{...H,active_session:null}),fe({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),Je({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),It()}catch(H){fe(re=>({...re,ending:!1,error:H.message}))}}}y.useEffect(()=>()=>{br.current&&clearTimeout(br.current)},[]);const Qn=!!(Ue||nt!=null&&nt.open||qe.open||rs||ae.open);y.useEffect(()=>{if(!Qn)return;function j(H){H.key==="Escape"&&(Ue?rr():ae.open?fe(re=>({...re,open:!1})):nt!=null&&nt.open?Q(null):qe.open?wt({open:!1,task:null}):rs&&yr(!1))}return window.addEventListener("keydown",j),()=>window.removeEventListener("keydown",j)},[Qn,Ue,nt==null?void 0:nt.open,qe.open,rs]),y.useEffect(()=>{_e==="CHAT"&&ss.current&&(ss.current.scrollTop=ss.current.scrollHeight)},[l.length,_e]);const En=((Ze=s==null?void 0:s.machine)==null?void 0:Ze.id)||null,Xn=Math.max(0,Number(((Vr=s==null?void 0:s.machine)==null?void 0:Vr.pending_messages_count)||0)),Or=y.useRef("");y.useEffect(()=>{en(!1),vt(null),ht(""),qt("ALL"),Or.current=""},[En]),y.useEffect(()=>{if(!e||!En||rt||_e!=="SOFTWARE")return;let j=!1;return Ht(H=>({...H,loading:H.loadedMachineId!==En||H.items.length===0,error:""})),Ee.getMachineSoftware(e,En).then(H=>{j||Ht({loading:!1,items:Array.isArray(H==null?void 0:H.items)?H.items:[],updatedAt:(H==null?void 0:H.software_updated_at)||null,loadedMachineId:En,error:""})}).catch(H=>{j||Ht(re=>({...re,loading:!1,loadedMachineId:En,error:(H==null?void 0:H.message)||"Não foi possível carregar os programas instalados."}))}),()=>{j=!0}},[e,En,_e,rt,P,(Pn=s==null?void 0:s.machine)==null?void 0:Pn.software_count,(Fs=s==null?void 0:s.machine)==null?void 0:Fs.software_updated_at]),y.useEffect(()=>{if(_e!=="CHAT"||rt||!En||Xn<=0||!V||(f==null?void 0:f.role)==="VIEWER"||(f==null?void 0:f.role)==="DEMO")return;const j=`${En}:${Xn}:${l.length}`;Or.current!==j&&(Or.current=j,V(En))},[_e,rt,En,Xn,l.length,V,f==null?void 0:f.role]),y.useEffect(()=>{m!=null&&m.tab&&["DIAG","SOFTWARE","ACTIONS","CHAT"].includes(m.tab)&&(Ve(m.tab),A(!1))},[m==null?void 0:m.nonce,m==null?void 0:m.tab]);const it=((bo=s==null?void 0:s.tasks)==null?void 0:bo[0])||null;y.useEffect(()=>{if(!(!it||!Ue)&&(Ue.taskId===it.task_id||Ue.taskCode===it.task_code&&Ue.status==="RUNNING")&&it.output_summary){const j={...Ue,taskId:it.task_id,status:it.status||"COMPLETED",summary:le(it.output_summary),timestamp:new Date(it.completed_at||it.issued_at||Date.now()).toLocaleTimeString("pt-BR")};Zt(j),vt(j),Je({type:"ok",text:`${Ue.title}: ${le(it.output_summary)}`})}},[it==null?void 0:it.task_id,it==null?void 0:it.status,it==null?void 0:it.output_summary]);function vr(j,H){var Ae;const re=String(H||"").trim();re&&((Ae=navigator==null?void 0:navigator.clipboard)!=null&&Ae.writeText&&navigator.clipboard.writeText(re).catch(()=>{}),Dt(j),br.current&&clearTimeout(br.current),br.current=setTimeout(()=>Dt(null),1800))}const K=(s==null?void 0:s.machine)||null;if(!K)return r.jsx(hm,{$collapsed:rt,"aria-label":"Painel de diagnóstico da estação",children:r.jsxs(mm,{style:{borderBottom:"none"},children:[r.jsx(gm,{children:"Aguardando agentes"}),r.jsx(ym,{children:"Nenhuma estação selecionada"}),r.jsx(bm,{children:r.jsx("span",{className:"loc-text",style:{whiteSpace:"normal"},children:"Clique em um equipamento na maquete ou instale o Agente Windows para iniciar o monitoramento."})})]})});const{tasks:Yo=[],telemetry:is=[],telemetryHistory:Ms=[]}=s,go=is.length>0?is:Ms,cn=go[0]||null,as=Number(K.cpu_usage_pct)>0?Number(K.cpu_usage_pct):Number((cn==null?void 0:cn.cpu_usage_pct)||0),Fr=Number(K.ram_usage_pct)>0?Number(K.ram_usage_pct):Number((cn==null?void 0:cn.ram_usage_pct)||0),mt=Number(K.disk_usage_pct)>0?Number(K.disk_usage_pct):Number((cn==null?void 0:cn.disk_usage_pct)||0),Jn=Number(K.temperature_c)>0?Number(K.temperature_c):Number((cn==null?void 0:cn.temperature_c)||0),ls=ce.colors.status[K.health_status]||ce.colors.status.NORMAL,wr=ce.colors.statusBg[K.health_status]||"rgba(30, 36, 32, 0.06)",Dr=Math.max(0,Number(K.idle_seconds||0)),Cn=K.health_status==="OFFLINE",Ps=K.last_seen_at?Math.max(0,Math.floor((Kn-new Date(K.last_seen_at).getTime())/1e3)):0,Br=K.last_seen_at?Math.max(0,Math.floor((Kn-new Date(K.last_seen_at).getTime())/1e3)):0,gn=!Cn&&Dr>0?Dr+Math.min(Br,3):Dr,xo=Tp(K.agent_version,"2.3.0"),Kt=Ta(K.uptime_seconds||0,!1),gt=Cn?Ps>=86400?{badge:"Inativo >24h",alertIcon:!0,color:ce.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Desligado há ${Ta(Ps)}`}:{badge:"Offline",alertIcon:!1,color:ce.colors.status.OFFLINE,bg:ce.colors.bgSurfaceSubtle,headline:`Desligado há ${Ta(Ps)}`}:gn>=86400?{badge:"Inativo >24h",alertIcon:!0,color:ce.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Sem interação há ${Ta(gn)}`}:xo?{badge:fm(K.agent_version||"2.2.0"),alertIcon:!1,color:ce.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.07)",headline:"Agente desatualizado · atualização recomendada"}:gn<180?{badge:`Ligado ${Kt}`,alertIcon:!1,color:ce.colors.status.NORMAL,bg:ce.colors.bgSurfaceSubtle,headline:"Em uso ativo agora"}:{badge:`Ligado ${Kt}`,alertIcon:!1,color:ce.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.06)",headline:`Ocioso há ${Ta(gn)}`};async function Ls(){De(!0),Je(null);try{const j=await Y(K.id);Je({type:"ok",text:j.message||"Telemetria atualizada em tempo real."})}catch(j){Je({type:"err",text:`Falha na coleta: ${j.message}`})}finally{De(!1)}}async function zs(j){if(j.preventDefault(),!(!Ft.trim()||!I)){Ye(!0);try{await I(K.id,Ft.trim()),Je({type:"ok",text:`Mensagem enviada para ${K.hostname}.`}),bt("")}catch(H){Je({type:"err",text:`Falha ao enviar mensagem: ${H.message}`})}finally{Ye(!1)}}}async function Sr(j){const H=j.target.value;if(!H||!U)return;const[re,Ae]=H.split(":").map(Number);if(!(!re||!Ae))try{await U(K.id,{unitId:re,sectorId:Ae}),en(!1),Je({type:"ok",text:"Localização da estação atualizada."})}catch(Ge){Je({type:"err",text:`Erro ao mover estação: ${Ge.message}`})}}async function cs(j){if(j.code==="INSTALL_APPROVED_PRINTER"){Os(j);return}if(j.code==="WAKE_ON_LAN"){await Hr();return}if(j.code==="REBOOT_WORKSTATION"||j.code==="SHUTDOWN_WORKSTATION"){wt({open:!0,task:j,reason:"",delaySeconds:j.code==="SHUTDOWN_WORKSTATION"?60:30,hostVerify:"",error:""});return}await $n(j)}async function $n(j,H={}){var Qe,Rt;const Ae=Ea(j).label||le(j.title),Ge=++Lr.current,Ie=Ne=>{vt(Ne),os.current!==Ge&&Zt(Ne)};We(j.code),Je({type:"busy",text:`Executando "${Ae}" em ${K.hostname}...`});const he={taskId:null,taskCode:j.code,title:Ae,status:"RUNNING",summary:`Enviando "${Ae}" para o Agente Windows (${K.ip_address})...`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:j,paramsRef:H};Zt(he),vt(he);try{if(j.code==="SYNC_TELEMETRY_NOW"&&Y){const Nt=await Y(K.id),be=`Estação: ${K.hostname} | IPv4: ${K.ip_address} | CPU: ${as.toFixed(1)}% | RAM: ${Fr.toFixed(1)}% | Disco: ${mt.toFixed(1)}% | Temperatura: ${Jn>0?`${Jn.toFixed(1)}°C`:"N/D"}`;Je({type:"ok",text:Nt.message||be}),Ie({taskId:`sync_${Date.now().toString().slice(-5)}`,taskCode:j.code,title:Ae,status:"COMPLETED",summary:be,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:j,paramsRef:H});return}if(j.code==="UPDATE_AGENT"&&E){const be=(await E(K.id)).message||"Atualização OTA silenciosa despachada para o computador.";Je({type:"ok",text:`${Ae}: ${be}`}),Ie({taskId:`ota_${Date.now().toString().slice(-5)}`,taskCode:j.code,title:Ae,status:"COMPLETED",summary:be,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:j,paramsRef:H});return}const Ne=await Z({machineId:K.id,taskCode:j.code,parameters:H}),Mt=((Qe=Ne==null?void 0:Ne.task)==null?void 0:Qe.status)||"DISPATCHED",ct=Mt==="DISPATCHED"||Mt==="PENDING";Je({type:ct?"busy":Mt==="FAILED"?"err":"ok",text:ct?`Ordem enfileirada para ${K.hostname} (aguardando execução real do agente).`:`Retorno de ${K.hostname}: ${le(((Rt=Ne==null?void 0:Ne.task)==null?void 0:Rt.output_summary)||Mt)}`}),Ne!=null&&Ne.task&&Ie({taskId:Ne.task.task_id,taskCode:Ne.task.task_code,title:Ae,status:Mt,summary:le(Ne.task.output_summary)||"Ordem autenticada na fila do Agente Windows. O retorno real aparecerá automaticamente assim que a estação concluir a tarefa (TTL 120s).",timestamp:new Date(Ne.task.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:j,paramsRef:H})}catch(Ne){Je({type:"err",text:`Falha: ${Ne.message}`}),Ie({taskId:null,taskCode:j.code,title:Ae,status:"FAILED",summary:`Erro ao despachar comando: ${Ne.message}`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:j,paramsRef:H})}finally{We(null)}}async function Os(j){Q({open:!0,task:j,loading:!0,printers:[],selectedId:null,error:null});try{const H=L?await L(K.unit_id,K.id):[];Q(re=>{var Ae;return re&&{...re,loading:!1,printers:H,selectedId:((Ae=H[0])==null?void 0:Ae.id)??null,error:H.length?null:"Nenhuma impressora encontrada na rede desta estação. Verifique se o agente já enviou um heartbeat com a descoberta."}})}catch(H){const re=String((H==null?void 0:H.message)||""),Ae=/Rota n[ãa]o encontrada|404/i.test(re);Q(Ge=>Ge&&{...Ge,loading:!1,error:Ae?"Servidor desatualizado: a rota /api/printers não existe no backend em execução.":`Falha ao carregar impressoras: ${re}`})}}async function sr(){if(!nt)return;const j=nt.printers.find(re=>re.id===nt.selectedId);if(!j)return;const H=nt.task;Q(null),await $n(H,{printer_ip:j.ip_address,printer_name:j.name})}async function zi(){const j=qe.task;if(!j)return;const H=j.code==="SHUTDOWN_WORKSTATION",re=String(qe.reason||"").trim(),Ae=zc(K)==="SERVER";if(H&&re.length<3){wt(Ie=>({...Ie,error:"Informe o motivo do desligamento (mínimo 3 caracteres) para auditoria."}));return}if(H&&Ae&&String(qe.hostVerify||"").trim().toUpperCase()!==String(K.hostname||"").trim().toUpperCase()){wt(Ie=>({...Ie,error:`Esta estação é um Servidor. Digite "${K.hostname}" para confirmar.`}));return}const Ge=H?{delay_seconds:Number(qe.delaySeconds||60),reason:re}:{};wt({open:!1,task:null,reason:"",delaySeconds:60,hostVerify:"",error:""}),await $n(j,Ge)}async function Hr(){if(!(!e||!(K!=null&&K.id)||Ko.busy)){nr({busy:!0,okText:"",errText:""});try{const j=await Ee.wakeMachine(e,K.id);nr({busy:!1,okText:`Magic Packet enviado via ${j.probe_hostname} para ${j.target_mac}.`,errText:""}),Je({type:"ok",text:`Sinal Wake-on-LAN enviado por ${j.probe_hostname} para ${K.hostname} (${j.target_mac}).`})}catch(j){nr({busy:!1,okText:"",errText:j.message||"Falha ao enviar sinal Wake-on-LAN."})}}}const jr=(f==null?void 0:f.role)==="VIEWER"||(f==null?void 0:f.role)==="DEMO",Ur=(f==null?void 0:f.role)==="DEMO",tn=i.length>0&&!!U&&!jr,yo=!!J&&(f==null?void 0:f.role)==="ADMIN_N2";return r.jsxs(r.Fragment,{children:[r.jsxs(hm,{$collapsed:rt,"aria-label":"Painel inspetor do computador",children:[r.jsxs(mm,{children:[r.jsxs(q1,{children:[r.jsxs(K1,{children:[r.jsxs(gm,{children:["#",K.id," · ",fm(K.agent_version)]}),r.jsxs(xm,{$color:ls,$bgColor:wr,children:[r.jsx("span",{className:"dot"}),G1[K.health_status]||K.health_status]})]}),r.jsxs(Y1,{children:[r.jsx(Cs,{type:"button",onClick:ee,title:"Focar câmera nesta estação","aria-label":"Focar câmera nesta estação",children:r.jsx(r1,{size:15})}),r.jsx(Cs,{type:"button","data-desktop-only-tool":"true",onClick:()=>A(j=>!j),title:rt?"Expandir painel":"Recolher painel","aria-label":rt?"Expandir painel":"Recolher painel",children:rt?r.jsx(Uc,{size:15}):r.jsx(bp,{size:15})}),ge&&!jr&&r.jsx(Cs,{type:"button",$danger:!0,onClick:()=>yr(!0),title:"Remover equipamento do painel","aria-label":"Remover equipamento do painel",children:r.jsx($i,{size:15})}),xe&&r.jsx(Cs,{type:"button","data-drawer-close":"true",onClick:xe,title:"Fechar painel inspetor","aria-label":"Fechar painel inspetor",children:r.jsx(Rr,{size:16})})]})]}),r.jsxs("div",{children:[r.jsx(ym,{children:le(K.hostname)}),r.jsxs(bm,{children:[r.jsxs("span",{className:"loc-text",title:`${le(K.unit_name)} · ${le(K.sector_name)}`,children:[le(K.unit_name)," · ",le(K.sector_name)]}),!rt&&(tn||yo)&&r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5,flexShrink:0},children:[tn&&r.jsxs(vm,{type:"button",$open:Ut,onClick:()=>en(j=>!j),"aria-expanded":Ut,title:"Mover estação para outra unidade ou setor",children:[r.jsx(Gc,{size:11}),r.jsx("span",{children:Ut?"Fechar":"Mover"})]}),yo&&r.jsxs(vm,{type:"button","data-drawer-open-audit":"true",onClick:()=>J(K),title:"Abrir trilha de auditoria filtrada nesta estação",children:[r.jsx(Vc,{size:11}),r.jsx("span",{children:"Auditoria"})]})]})]})]}),Ut&&tn&&!rt&&r.jsx(Q1,{"aria-label":"Selecionar nova unidade e setor da estação",value:`${K.unit_id}:${K.sector_id}`,onChange:Sr,children:qc(i,j=>j.name).map(j=>qc(j.sectors||[],H=>H.name).map(H=>r.jsxs("option",{value:`${j.id}:${H.id}`,children:[le(j.name)," — ",le(H.name)]},`${j.id}:${H.id}`)))}),r.jsxs(X1,{$bg:gt.bg,$color:gt.color,children:[r.jsxs("span",{className:"act-left",children:[r.jsx("span",{className:"act-dot"}),r.jsx("span",{className:"act-headline",children:gt.headline})]}),r.jsxs("span",{className:"act-right",children:[gt.alertIcon&&r.jsx(po,{size:12}),r.jsx("span",{children:gt.badge})]})]})]}),!rt&&r.jsxs(J1,{role:"tablist","aria-label":"Abas do inspetor de estação",children:[r.jsx(hc,{type:"button",role:"tab","aria-selected":_e==="DIAG",$active:_e==="DIAG",onClick:()=>Ve("DIAG"),children:r.jsx("span",{children:"Visão geral"})}),r.jsxs(hc,{type:"button",role:"tab","data-drawer-software-tab":"true","aria-selected":_e==="SOFTWARE",$active:_e==="SOFTWARE",onClick:()=>Ve("SOFTWARE"),children:[r.jsx("span",{children:"Programas"}),(()=>{const j=tt.loadedMachineId===K.id?tt.items.length:Number(K.software_count||0);return j>0?r.jsx("span",{className:"tab-count","data-drawer-software-badge":"true",children:j}):null})()]}),r.jsxs(hc,{type:"button",role:"tab","aria-selected":_e==="ACTIONS",$active:_e==="ACTIONS",onClick:()=>Ve("ACTIONS"),children:[r.jsx("span",{children:"Ações"}),r.jsx("span",{className:"tab-count",children:u.length})]}),I&&r.jsxs(hc,{type:"button",role:"tab","aria-selected":_e==="CHAT",$active:_e==="CHAT",$highlight:Xn>0,"data-drawer-chat-tab":"true",onClick:()=>Ve("CHAT"),children:[r.jsx("span",{children:"Chat"}),Xn>0&&r.jsx("span",{className:"tab-count","data-drawer-chat-badge":"true",children:Xn})]})]}),r.jsxs(nb,{ref:_e==="CHAT"?ss:null,children:[(rt||_e==="DIAG")&&r.jsxs(r.Fragment,{children:[r.jsx(rb,{children:(()=>{const j=(O==null?void 0:O.cpu_warning_pct)??80,H=(O==null?void 0:O.cpu_critical_pct)??95,re=(O==null?void 0:O.ram_warning_pct)??85,Ae=(O==null?void 0:O.ram_critical_pct)??95,Ge=(O==null?void 0:O.disk_warning_pct)??85,Ie=(O==null?void 0:O.disk_critical_pct)??95,he=(O==null?void 0:O.temp_warning_c)??75,Qe=(O==null?void 0:O.temp_critical_c)??85;return r.jsxs(r.Fragment,{children:[r.jsxs(mc,{$tone:pc(as,j,H),children:[r.jsx("span",{className:"m-lbl",children:"CPU"}),r.jsxs("span",{className:"m-val",children:[as.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,as)}%`,background:fc(as,j,H)}})})]}),r.jsxs(mc,{$tone:pc(Fr,re,Ae),children:[r.jsx("span",{className:"m-lbl",children:"RAM"}),r.jsxs("span",{className:"m-val",children:[Fr.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,Fr)}%`,background:fc(Fr,re,Ae,ce.colors.brandPrimaryLight)}})})]}),r.jsxs(mc,{$tone:pc(mt,Ge,Ie),children:[r.jsx("span",{className:"m-lbl",children:"Disco"}),r.jsxs("span",{className:"m-val",children:[mt.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,mt)}%`,background:fc(mt,Ge,Ie,ce.colors.status.OFFLINE)}})})]}),r.jsxs(mc,{$tone:Jn>0?pc(Jn,he,Qe):ce.colors.textMuted,children:[r.jsx("span",{className:"m-lbl",children:"Temp."}),r.jsx("span",{className:"m-val",children:Jn>0?`${Jn.toFixed(0)}°C`:"N/D"}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Jn>0?Math.min(100,Jn/95*100):0}%`,background:fc(Jn,he,Qe,ce.colors.brandPrimaryLight)}})})]})]})})()}),Cn&&r.jsxs(ib,{children:[r.jsx("strong",{children:"Equipamento desconectado."})," Último contato em"," ",K.last_seen_at?new Date(K.last_seen_at).toLocaleString("pt-BR"):"horário anterior","."]}),!rt&&r.jsxs(r.Fragment,{children:[r.jsx(Cb,{telemetryHistory:go}),r.jsxs(ob,{children:[r.jsxs(Zr,{children:[r.jsx("dt",{children:"Endereço IP"}),r.jsx("dd",{className:"mono",children:r.jsxs(Vu,{type:"button",$copied:ot==="ip",onClick:()=>vr("ip",K.ip_address),title:"Copiar endereço IPv4",children:[r.jsx("span",{children:K.ip_address||"0.0.0.0"}),r.jsx("span",{className:"copy-ico",children:ot==="ip"?r.jsx(mr,{size:13}):r.jsx(_i,{size:12})})]})})]}),r.jsxs(Zr,{children:[r.jsx("dt",{children:"Endereço MAC"}),r.jsx("dd",{className:"mono",children:K.mac_address?r.jsxs(Vu,{type:"button",$copied:ot==="mac",onClick:()=>vr("mac",K.mac_address),title:"Copiar endereço MAC",children:[r.jsx("span",{children:K.mac_address}),r.jsx("span",{className:"copy-ico",children:ot==="mac"?r.jsx(mr,{size:13}):r.jsx(_i,{size:12})})]}):r.jsx("span",{style:{color:ce.colors.textMuted},children:"Não informado"})})]}),r.jsxs(Zr,{children:[r.jsx("dt",{children:"Usuário logado"}),r.jsx("dd",{"data-drawer-logged-user":"true",children:K.health_status==="OFFLINE"?r.jsx("span",{style:{color:ce.colors.textMuted},children:"Offline"}):K.logged_user?r.jsxs("span",{children:[r.jsx("strong",{className:"mono",children:K.logged_user}),K.logged_user_display&&K.logged_user_display.toLowerCase()!==String(K.logged_user).toLowerCase()&&r.jsxs("span",{style:{color:ce.colors.textSecondary,fontWeight:400},children:[" ","· ",le(K.logged_user_display)]})]}):r.jsx("span",{style:{color:ce.colors.textMuted},children:"Nenhum usuário ativo"})})]}),r.jsxs(Zr,{children:[r.jsx("dt",{children:"Spooler de impressão"}),r.jsxs("dd",{style:{color:K.spooler_running?ce.colors.status.NORMAL:ce.colors.status.CRITICAL},children:[r.jsx(ts,{size:13}),r.jsx("span",{children:K.spooler_running?"Ativo":"Parado"})]})]}),r.jsxs(Zr,{children:[r.jsx("dt",{children:"Equipamento"}),r.jsxs("dd",{children:[le(K.manufacturer||"N/D")," ",le(K.model||"")]})]}),r.jsxs(Zr,{children:[r.jsx("dt",{children:"Serial"}),r.jsx("dd",{className:"mono",children:K.serial_number?r.jsxs(Vu,{type:"button",$copied:ot==="serial",onClick:()=>vr("serial",K.serial_number),title:`Copiar serial (confiança ${K.identity_confidence||"LOW"})`,children:[r.jsx("span",{children:K.serial_number}),r.jsx("span",{style:{color:ce.colors.textMuted,fontSize:"0.68rem"},children:K.identity_confidence||"LOW"}),r.jsx("span",{className:"copy-ico",children:ot==="serial"?r.jsx(mr,{size:13}):r.jsx(_i,{size:12})})]}):r.jsx("span",{style:{color:ce.colors.textMuted},children:"Não informado"})})]}),r.jsxs(Zr,{children:[r.jsx("dt",{children:"Tipo"}),r.jsx("dd",{children:(f==null?void 0:f.role)==="ADMIN_N2"?r.jsx("select",{"data-drawer-chassis-select":"true",disabled:je,value:zc(K),onChange:async j=>{const H=j.target.value;if(!(!e||!$t)){Pe(!0);try{await Ee.updateMachineChassisType(e,$t,H),Je({type:"ok",text:`Tipo atualizado para ${um(H)} (mapa 3D e energia sincronizados).`})}catch(re){Je({type:"err",text:re.message})}finally{Pe(!1)}}},style:{height:26,padding:"0 8px",borderRadius:5,border:`1px solid ${ce.colors.borderStrong}`,background:ce.colors.bgSurface,color:ce.colors.textPrimary,fontSize:"0.75rem",fontWeight:600,cursor:"pointer"},children:z1.map(j=>r.jsx("option",{value:j.value,children:j.label},j.value))}):r.jsx("span",{children:um(K)})})]}),r.jsxs(Zr,{children:[r.jsx("dt",{children:"Processador"}),r.jsx("dd",{children:le(K.cpu_model||K.processor||"Não informado")})]}),r.jsxs(Zr,{children:[r.jsx("dt",{children:"Memória e disco"}),r.jsxs("dd",{className:"mono",children:[F1(K)||8," GB ·"," ",K.disk_total_gb||0," GB ",K.disk_type||"N/D"]})]}),r.jsxs(Zr,{children:[r.jsx("dt",{children:"Sistema"}),r.jsx("dd",{children:le(K.os_version||"Windows")})]})]}),Me&&(()=>{var Qe,Rt,Ne,Mt;const j=Me.live_estimate||{},H=Me.installed_projection||{},re=Me.period_summary||{},Ae=Me.hardware_profile||{},Ge=(f==null?void 0:f.role)==="ADMIN_N2",Ie=Ae.power_plan==="HIGH_PERFORMANCE"?"Alto Desempenho":Ae.power_plan==="POWER_SAVER"?"Economia":Ae.power_plan==="BALANCED"?"Equilibrado":"Padrão";async function he(ct=!1){if(!(!e||!$t)){ue(!0);try{const Nt=await Ee.updateMachineEnergyCalibration(e,$t,ct?{custom_idle_watts:null,custom_active_watts:null}:{custom_idle_watts:g.idle!==""?Number(g.idle):null,custom_active_watts:g.active!==""?Number(g.active):null});Nt!=null&&Nt.detail&&M(Nt.detail),k(!1),Je({type:"ok",text:ct?"Calibração manual removida — cálculo automático por hardware restaurado.":"Potência (W) calibrada com sucesso para esta estação."})}catch(Nt){Je({type:"err",text:Nt.message})}finally{ue(!1)}}}return r.jsxs(wm,{"data-machine-energy-card":"true",style:{marginTop:10},children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[r.jsx(As,{size:13}),r.jsx("span",{children:"Consumo de energia"})]}),r.jsx("span",{className:"ps-pill",style:{background:j.total_watts>0?"rgba(45,106,79,0.12)":"rgba(100,116,139,0.12)",color:j.total_watts>0?"#166534":"#475569",fontFamily:"monospace"},children:j.total_watts>0?`${Math.round(j.total_watts)} W agora`:"0 W (offline)"})]}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, minmax(0, 1fr))",gap:6},children:[r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Real (30d)"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem"},children:["R$ ",Number(re.cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(re.kwh||0).toFixed(2).replace(".",",")," kWh"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Projeção/mês"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:"#166534"},children:["R$ ",Number(H.cost_per_month_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:["R$ ",Number(H.cost_per_day_brl||0).toFixed(2).replace(".",","),"/dia"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Fora exped."}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:re.after_hours_cost_brl>0?"#B45309":"#334155"},children:["R$ ",Number(re.after_hours_cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(re.after_hours_hours||0).toFixed(1).replace(".",","),"h"]})]})]}),r.jsxs("div",{className:"ps-counts",children:["CPU ",Math.round(((Qe=j.breakdown)==null?void 0:Qe.cpu_watts)||0),"W · Plataforma"," ",Math.round((((Rt=j.breakdown)==null?void 0:Rt.platform_watts)||0)+(((Ne=j.breakdown)==null?void 0:Ne.psu_loss_watts)||0)),"W · Monitor"," ",Math.round(((Mt=j.breakdown)==null?void 0:Mt.monitors_watts)||0),"W · Plano: ",r.jsx("strong",{children:Ie})]}),Array.isArray(j.warnings)&&j.warnings.length>0&&r.jsx("div",{className:"ps-event",children:j.warnings[0]}),G&&Ge?r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6,background:"#fff",padding:8,borderRadius:6,border:"1px solid rgba(30,36,32,0.1)"},children:[r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6},children:[r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Ocioso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 45",value:g.idle,onChange:ct=>W(Nt=>({...Nt,idle:ct.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]}),r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Em uso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 85",value:g.active,onChange:ct=>W(Nt=>({...Nt,active:ct.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]})]}),r.jsxs("div",{style:{display:"flex",gap:6,justifyContent:"flex-end"},children:[r.jsx("button",{type:"button",className:"ps-link",disabled:de,onClick:()=>he(!0),children:"Restaurar auto"}),r.jsx("button",{type:"button",className:"ps-link",disabled:de,onClick:()=>k(!1),children:"Cancelar"}),r.jsx("button",{type:"button",className:"ps-link",disabled:de,style:{background:"#2D6A4F",color:"#fff",borderColor:"#2D6A4F"},onClick:()=>he(!1),children:de?"Salvando...":"Salvar"})]})]}):r.jsxs("div",{className:"ps-foot",children:[r.jsxs("span",{children:[Me.city_name||"Ipojuca - PE"," · R$ ",Number(Me.effective_tariff_brl||1.125).toFixed(3).replace(".",","),"/kWh"]}),Ge&&r.jsx("button",{type:"button",className:"ps-link",onClick:()=>k(!0),children:"Calibrar (W)"})]})]})})()]})]}),!rt&&_e==="ACTIONS"&&(()=>{var be,In,Bs,us,or,at;const j=u.filter(xt=>xt.code!=="WAKE_ON_LAN"),H=pm.map(xt=>({...xt,items:j.filter(Wt=>Ea(Wt).group===xt.id)})).filter(xt=>xt.items.length>0&&(jt==="ALL"||jt===xt.id)),re=((be=we==null?void 0:we.sync)==null?void 0:be.status)||"NONE",Ae=re==="APPLIED"?{label:"Aplicado",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:re==="PENDING"?{label:"Aguardando agente",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:re==="ERROR"?{label:"Erro ao aplicar",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:{label:"Sem bloqueios",bg:"rgba(107,114,128,0.12)",color:"#4B5563"},Ge=((In=we==null?void 0:we.blocked_domains)==null?void 0:In.length)||0,Ie=((Bs=we==null?void 0:we.blocked_apps)==null?void 0:Bs.length)||0,he=((us=we==null?void 0:we.allowed_domains)==null?void 0:us.length)||0,Qe=(f==null?void 0:f.role)==="ADMIN_N2"&&!!X,Rt=(f==null?void 0:f.role)==="ADMIN_N2"||(f==null?void 0:f.role)==="TECH_N1",Ne=(ie==null?void 0:ie.active_session)||null,Mt=!!(ie!=null&&ie.can_connect),ct=!!(ie!=null&&ie.config_enabled),Nt=Ne?{label:"Sessão ativa",bg:"rgba(37,99,235,0.12)",color:"#1D4ED8"}:ct?ie!=null&&ie.last_error?{label:"Atenção",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:Mt?{label:"Pronto · 1 clique",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:{label:"Configurando",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:{label:"Desativado",bg:"rgba(107,114,128,0.12)",color:"#4B5563"};return r.jsxs(r.Fragment,{children:[!ie&&pt&&r.jsxs(Sm,{$active:!1,"data-machine-remote-card":"error",children:[r.jsxs("div",{className:"ra-top",children:[r.jsxs("span",{className:"ra-title",children:[r.jsx(_a,{size:13}),r.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),r.jsx("span",{className:"ra-pill",style:{background:"rgba(200,30,30,0.12)",color:"#B91C1C"},children:"Indisponível"})]}),r.jsx("div",{className:"ra-error",children:pt}),r.jsx("div",{className:"ra-actions",children:r.jsx("button",{type:"button",className:"ra-sec-btn",onClick:()=>It(),children:"Tentar novamente"})})]}),ie&&r.jsxs(Sm,{$active:!!Ne,"data-machine-remote-card":"true",children:[r.jsxs("div",{className:"ra-top",children:[r.jsxs("span",{className:"ra-title",children:[r.jsx(_a,{size:13}),r.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),r.jsx("span",{className:"ra-pill","data-machine-remote-state":Ne?"ACTIVE":ct?Mt?"READY":ie.last_error?"ERROR":"PENDING":"DISABLED",style:{background:Nt.bg,color:Nt.color},children:Nt.label})]}),r.jsx("div",{className:"ra-meta",children:Mt?r.jsxs(r.Fragment,{children:[r.jsxs("span",{children:["ID:"," ",r.jsx("span",{className:"ra-id",children:gc(ie.rustdesk_id)}),ie.rustdesk_version?` · v${ie.rustdesk_version}`:""]}),r.jsx("span",{children:"Cofre AES-256-GCM"})]}):ct?r.jsx("span",{children:"Aguardando agente v2.9.0+ concluir provisionamento desassistido na estação."}):r.jsx("span",{children:"Servidor RustDesk Self-Hosted ainda não está ativado nas Configurações."})}),ie.last_error&&r.jsx("div",{className:"ra-error",children:le(ie.last_error)}),Ne&&r.jsxs("div",{style:{fontSize:"0.7rem",color:"#1D4ED8",fontWeight:600},children:["Em suporte por"," ",r.jsx("strong",{children:le(Ne.user_name||"TI")}),Ne.reason?` · ${le(Ne.reason)}`:""]}),r.jsx("div",{className:"ra-actions",children:Rt?r.jsxs(r.Fragment,{children:[Mt?r.jsxs("button",{type:"button",className:"ra-connect-btn","data-drawer-remote-connect":"true",onClick:()=>fe({open:!0,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),children:[r.jsx(_a,{size:13}),r.jsx("span",{children:"Acesso Remoto"})]}):me&&r.jsx("button",{type:"button",className:"ps-link",style:{border:"1px solid rgba(30,36,32,0.14)",background:"#fff",color:ce.colors.brandPrimary,borderRadius:6,padding:"4px 9px",fontSize:"0.7rem",fontWeight:700,cursor:"pointer"},onClick:()=>me(),children:"Configurar Acesso Remoto"}),Ne&&r.jsxs("button",{type:"button",className:"ra-end-btn","data-drawer-remote-end":"true",disabled:ae.ending,onClick:()=>zr(Ne.session_uuid),children:[r.jsx(As,{size:12}),r.jsx("span",{children:ae.ending?"Encerrando...":"Encerrar sessão"})]})]}):r.jsx("span",{style:{fontSize:"0.69rem",color:ce.colors.textMuted},children:"Somente Suporte N1 / Admin N2 pode iniciar sessões remotas."})})]}),we&&r.jsxs(wm,{"data-machine-policy-card":"true",children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[Ge+Ie>0?r.jsx(u1,{size:13}):r.jsx(Vc,{size:13}),r.jsx("span",{children:"Bloqueios nesta estação"})]}),r.jsx("span",{className:"ps-pill","data-machine-policy-sync":re,style:{background:Ae.bg,color:Ae.color},children:Ae.label})]}),r.jsx("div",{className:"ps-counts",children:Ge+Ie>0?r.jsxs(r.Fragment,{children:[r.jsx("strong",{children:Ge})," ",Ge===1?"site bloqueado":"sites bloqueados"," ·"," ",r.jsx("strong",{children:Ie})," ",Ie===1?"programa bloqueado":"programas bloqueados",he>0?` · ${he} exceção(ões)`:""]}):"Nenhuma restrição ativa para esta estação."}),re==="ERROR"&&((or=we.sync)==null?void 0:or.last_error)&&r.jsx("div",{className:"ps-error",children:le(we.sync.last_error)}),((at=we.sync)==null?void 0:at.last_blocked_event)&&r.jsxs("div",{className:"ps-event",children:["Último bloqueio: ",le(we.sync.last_blocked_event)]}),r.jsxs("div",{className:"ps-foot",children:[r.jsx("span",{children:(we.matched_policies||[]).length>0?`Regras: ${we.matched_policies.map(xt=>le(xt.name)).slice(0,2).join(", ")}${we.matched_policies.length>2?"…":""}`:"Herança: Global → Unidade → Setor → Estação"}),Qe&&r.jsx("button",{type:"button",className:"ps-link","data-drawer-manage-policies":"true",onClick:()=>X(K),children:"Gerenciar bloqueios"})]})]}),r.jsxs(ub,{children:[r.jsx("span",{children:"Catálogo homologado"}),r.jsx("span",{className:"lead-meta",children:"HMAC-SHA256"})]}),r.jsxs(pb,{role:"group","aria-label":"Filtrar ações por categoria",children:[r.jsxs(jm,{type:"button",$active:jt==="ALL",onClick:()=>mn("ALL"),children:["Todas (",j.length,")"]}),pm.map(xt=>r.jsx(jm,{type:"button",$active:jt===xt.id,onClick:()=>mn(xt.id),children:xt.id==="SYSTEM"?"Sistema":xt.label},xt.id))]}),H.map(xt=>r.jsxs(fb,{children:[r.jsxs(hb,{children:[r.jsx("span",{children:xt.label}),r.jsx("span",{className:"grp-count",children:xt.items.length})]}),r.jsx(mb,{children:xt.items.map(Wt=>{const zn=Wt.permittedForCurrentUser,Gr=T===Wt.code,On=Ea(Wt),wo=On.Icon,xn=Wt.riskLevel==="MEDIUM"||Wt.riskLevel==="HIGH";return r.jsxs(gb,{type:"button",$risk:Wt.riskLevel,disabled:!zn||Gr,onClick:()=>cs(Wt),title:le(Wt.description),children:[r.jsx("span",{className:"act-ico",children:r.jsx(wo,{size:15})}),r.jsxs("span",{className:"act-copy",children:[r.jsx("span",{className:"act-title",children:On.label}),r.jsx("span",{className:"act-sub",children:On.subtitle})]}),r.jsx("span",{className:"act-trail",children:zn?Gr?r.jsxs("span",{className:"act-busy",children:[r.jsx("i",{}),"Enviando"]}):r.jsxs(r.Fragment,{children:[xn&&r.jsx("span",{className:"act-risk-pill",children:ay[Wt.riskLevel]||Wt.riskLevel}),r.jsx("span",{className:"act-chev",children:r.jsx(bp,{size:14})})]}):r.jsx("span",{className:"act-locked",children:"Restrito"})})]},Wt.code)})})]},xt.id))]})})(),!rt&&_e==="CHAT"&&I&&r.jsx(yb,{children:l.length===0?r.jsxs(Ca,{children:[r.jsx("strong",{children:"Nenhuma mensagem nesta estação"}),"Envie uma mensagem abaixo para abrir o chat diretamente na tela do usuário logado."]}):l.slice(-40).map(j=>{const H=j.direction==="SERVER_TO_CLIENT",re=j.created_at?new Date(j.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"";return r.jsx(bb,{$fromTi:H,children:r.jsxs(vb,{$fromTi:H,children:[r.jsxs("div",{className:"cb-head",children:[r.jsx("span",{className:"cb-sender",children:le(j.sender)}),re&&r.jsx("span",{className:"cb-time",children:re})]}),r.jsx("div",{children:le(j.message)}),H&&r.jsx("div",{style:{marginTop:4,display:"inline-flex",alignItems:"center",gap:4,fontSize:"0.64rem",opacity:.82},children:Number(j.delivered_to_agent)?r.jsxs(r.Fragment,{children:[r.jsx(h1,{size:11}),r.jsx("span",{children:"Entregue no PC"})]}):r.jsxs(r.Fragment,{children:[r.jsx(fo,{size:10}),r.jsx("span",{children:"Na fila do agente"})]})})]})},j.id)})}),!rt&&_e==="SOFTWARE"&&(()=>{const j=tt.loadedMachineId===K.id?tt.items:[],H=j.filter(he=>he.install_scope!=="USER").length,re=j.filter(he=>he.install_scope==="USER").length,Ae=Ct.trim().toLowerCase(),Ge=j.filter(he=>lt==="MACHINE"&&he.install_scope==="USER"||lt==="USER"&&he.install_scope!=="USER"?!1:Ae?`${he.software_name||""} ${he.publisher||""} ${he.version||""}`.toLowerCase().includes(Ae):!0).slice().sort((he,Qe)=>le(he.software_name||"").localeCompare(le(Qe.software_name||""),"pt-BR",{numeric:!0,sensitivity:"base"})),Ie=(()=>{const he=tt.updatedAt||K.software_updated_at;if(!he)return null;const Qe=new Date(he);return Number.isNaN(Qe.getTime())?null:Qe.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})})();return r.jsxs("div",{"data-drawer-software-panel":"true",children:[r.jsxs(Z1,{children:[r.jsxs("div",{className:"sw-search",children:[r.jsx(Va,{size:13}),r.jsx("input",{type:"text","data-drawer-software-search":"true","aria-label":"Filtrar programas instalados na estação",placeholder:"Buscar programa, fabricante ou versão...",value:Ct,onChange:he=>ht(he.target.value)}),Ct&&r.jsx("button",{type:"button",className:"sw-clear","aria-label":"Limpar busca de programas",onClick:()=>ht(""),children:r.jsx(Rr,{size:12})})]}),r.jsxs("div",{className:"sw-chips-row",children:[r.jsxs("div",{className:"sw-chips",children:[r.jsxs(Uu,{type:"button","data-software-scope":"ALL",$active:lt==="ALL",onClick:()=>qt("ALL"),children:["Todos (",j.length,")"]}),r.jsxs(Uu,{type:"button","data-software-scope":"MACHINE",$active:lt==="MACHINE",onClick:()=>qt("MACHINE"),children:["Sistema (",H,")"]}),r.jsxs(Uu,{type:"button","data-software-scope":"USER",$active:lt==="USER",onClick:()=>qt("USER"),children:["Usuário (",re,")"]})]}),Ie&&r.jsx("span",{className:"sw-meta",children:Ie})]})]}),tt.loading?r.jsx(Ca,{children:"Carregando lista de programas instalados..."}):tt.error?r.jsx(Ca,{children:tt.error}):j.length===0?r.jsx(Ca,{children:r.jsx("div",{children:"Esta estação ainda não enviou a lista de softwares instalados (ou está aguardando a atualização automática para o agente v2.15.0)."})}):Ge.length===0?r.jsx(Ca,{children:"Nenhum programa encontrado para o filtro informado."}):r.jsx(eb,{children:Ge.map((he,Qe)=>{const Rt=Number(he.size_kb)>0?`${(Number(he.size_kb)/1024).toFixed(Number(he.size_kb)>=10240?0:1)} MB`:null,Ne=he.install_date&&/^\d{4}-\d{2}-\d{2}$/.test(he.install_date)?`${he.install_date.slice(8,10)}/${he.install_date.slice(5,7)}/${he.install_date.slice(0,4)}`:he.install_date||null,Mt=he.install_scope==="USER";return r.jsxs(tb,{"data-drawer-software-item":"true",children:[r.jsxs("div",{className:"sw-top",children:[r.jsx("span",{className:"sw-name",children:le(he.software_name)}),he.version&&r.jsxs("span",{className:"sw-ver",title:`Versão ${he.version}`,children:["v",le(he.version)]})]}),r.jsxs("div",{className:"sw-sub",children:[r.jsx("span",{className:"sw-pub",title:le(he.publisher||""),children:le(he.publisher||"Fabricante não informado")}),r.jsxs("span",{className:"sw-tags",children:[Rt&&r.jsx("span",{children:Rt}),Ne&&r.jsx("span",{children:Ne}),r.jsx("span",{className:`sw-scope-pill ${Mt?"user":"machine"}`,children:Mt?"Usuário":"Sistema"})]})]})]},he.id||`${he.software_name}-${he.version}-${Qe}`)})})]})})()]}),!rt&&(_e==="DIAG"||_e==="SOFTWARE")&&!Ur&&!!Y&&r.jsx(Wu,{children:r.jsxs(ab,{type:"button",onClick:Ls,disabled:He,children:[r.jsx(Wc,{size:14}),r.jsx("span",{children:He?"Sincronizando com o agente...":_e==="SOFTWARE"?"Sincronizar lista de programas":"Atualizar telemetria agora"})]})}),!rt&&_e==="ACTIONS"&&(()=>{const j=Yo[0]||null,H=wn||(j?{taskId:j.task_id,taskCode:j.task_code,title:Ea({code:j.task_code,title:j.task_code}).label,status:j.status||"COMPLETED",summary:le(j.output_summary||"Execução registrada no histórico."),timestamp:new Date(j.completed_at||j.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),taskRef:u.find(Ge=>Ge.code===j.task_code)||null}:null),re=H?km(H.status):null,Ae=H&&(H.status==="RUNNING"||H.status==="DISPATCHED"||H.status==="PENDING");return r.jsx(Wu,{children:r.jsxs(xb,{$tone:re?re.color:ce.colors.textMuted,$pulsing:!!Ae,children:[r.jsxs("div",{className:"le-left",children:[r.jsx("span",{className:"le-dot"}),r.jsxs("div",{className:"le-text",children:[r.jsx("span",{className:"le-title",children:H?`Última ação: ${H.title}`:"Pronto para executar ações"}),r.jsx("span",{className:"le-meta",children:H?`${re.label} · ${H.timestamp}`:"Clique em uma ação acima para enviar ao agente"})]})]}),H&&r.jsx("button",{type:"button",className:"le-btn",onClick:()=>Zt(H),children:"Ver retorno"})]})})})(),!rt&&_e==="CHAT"&&I&&r.jsx(Wu,{children:jr?r.jsx("div",{style:{fontSize:"0.74rem",color:ce.colors.textSecondary},children:"Modo somente leitura: apenas Suporte N1 ou Admin N2 pode enviar mensagens."}):r.jsxs(wb,{onSubmit:zs,children:[r.jsx("input",{type:"text","aria-label":"Mensagem para o operador do computador",placeholder:"Escrever mensagem para a estação...",value:Ft,onChange:j=>bt(j.target.value)}),r.jsxs("button",{type:"submit",disabled:Gt||!Ft.trim(),children:[r.jsx(o1,{size:13}),r.jsx("span",{children:"Enviar"})]})]})})]}),(nt==null?void 0:nt.open)&&r.jsx($a,{onClick:()=>Q(null),children:r.jsxs(Ia,{onClick:j=>j.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Instalar impressora homologada",children:[r.jsxs(Ra,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Aa,{$tone:"brand",children:r.jsx(ts,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Instalar impressora homologada"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:le(K.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:K.ip_address})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(Cs,{type:"button",onClick:()=>Q(null),"aria-label":"Fechar",children:r.jsx(Rr,{size:15})})})]}),nt.loading&&r.jsxs(Nm,{$tone:"warning",children:[r.jsx("span",{className:"on-ico",children:r.jsx(fo,{size:15})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:"Buscando impressoras na sub-rede"}),r.jsx("span",{className:"on-msg",children:"Consultando o catálogo homologado e a descoberta de rede da estação..."})]})]}),nt.error&&r.jsx(ao,{$tone:"danger",children:nt.error}),!nt.loading&&nt.printers.length>0&&r.jsx(kb,{children:nt.printers.map(j=>{const H=j.id===nt.selectedId;return r.jsxs(_b,{$selected:H,$source:j.source,children:[r.jsx("input",{type:"radio",name:"approved_printer",checked:H,onChange:()=>Q(re=>re&&{...re,selectedId:j.id})}),r.jsxs("span",{className:"pr-left",children:[r.jsx("span",{className:"pr-ico",children:r.jsx(ts,{size:15})}),r.jsxs("span",{className:"pr-info",children:[r.jsxs("span",{className:"pr-name",children:[r.jsx("span",{children:j.name}),r.jsx("span",{className:"pr-tag",children:j.source==="NETWORK"?"Rede":j.source==="INSTALLED"?"Instalada":"Homologada"})]}),r.jsxs("span",{className:"pr-ip",children:[j.ip_address,j.model?` · ${j.model}`:""]})]})]}),r.jsx("span",{className:"pr-check",children:H&&r.jsx(mr,{size:11,strokeWidth:2.4})})]},j.id)})}),r.jsxs(vi,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:ce.colors.textMuted},children:"Risco Alto · Admin N2"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(Tn,{type:"button",onClick:()=>Q(null),children:"Cancelar"}),r.jsx(Tn,{type:"button",$variant:"primary",disabled:!nt.selectedId,onClick:sr,children:"Instalar impressora"})]})]})]})}),qe.open&&(()=>{var Ge;const j=((Ge=qe.task)==null?void 0:Ge.code)==="SHUTDOWN_WORKSTATION",H=zc(K)==="SERVER",re=K.health_status!=="OFFLINE"&&!!K.logged_user&&Number(K.idle_seconds??999)<180,Ae=()=>wt({open:!1,task:null,reason:"",delaySeconds:60,hostVerify:"",error:""});return r.jsx($a,{onClick:Ae,children:r.jsxs(Ia,{onClick:Ie=>Ie.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":j?"Confirmar desligamento da estação":"Confirmar reinicialização da estação","data-power-confirm-modal":"true",children:[r.jsxs(Ra,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Aa,{$tone:"danger",children:r.jsx(As,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:j?"Desligar estação de trabalho":"Reiniciar estação de trabalho"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Ação de alto impacto · Admin N2"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Auditada"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(Cs,{type:"button",onClick:Ae,"aria-label":"Fechar",children:r.jsx(Rr,{size:15})})})]}),r.jsxs(qu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:le(K.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:K.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Aviso na tela"}),r.jsx("span",{className:"ts-v",children:j?`${qe.delaySeconds} segundos`:"30 segundos"})]})]}),re&&r.jsxs(ao,{$tone:"warning","data-power-active-user-alert":"true",children:[r.jsx("strong",{children:"Atenção — estação em uso agora:"})," o usuário"," ",r.jsx("span",{className:"mono",children:K.logged_user})," está trabalhando neste momento. Salve qualquer atendimento antes de continuar."]}),H&&j&&r.jsxs(ao,{$tone:"warning",style:{borderColor:"#C81E1E",color:"#991B1B",background:"rgba(200,30,30,0.08)"},children:[r.jsx("strong",{children:"Proteção de Servidor ativa:"})," esta máquina está classificada como"," ",r.jsx("strong",{children:"Servidor"}),". Confirme digitando o hostname abaixo antes de desligar."]}),j?r.jsxs("div",{style:{display:"grid",gap:10},children:[r.jsxs("label",{style:{display:"grid",gap:4,fontSize:"0.75rem",fontWeight:600,color:ce.colors.textSecondary},children:["Contagem regressiva na tela do Windows",r.jsxs("select",{"data-power-delay-select":"true",value:qe.delaySeconds,onChange:Ie=>wt(he=>({...he,delaySeconds:Number(Ie.target.value),error:""})),style:{height:34,padding:"0 10px",borderRadius:6,border:`1px solid ${ce.colors.borderStrong}`,fontSize:"0.8rem"},children:[r.jsx("option",{value:30,children:"30 segundos"}),r.jsx("option",{value:60,children:"60 segundos (recomendado)"}),r.jsx("option",{value:120,children:"120 segundos (2 minutos)"})]})]}),r.jsxs("label",{style:{display:"grid",gap:4,fontSize:"0.75rem",fontWeight:600,color:ce.colors.textSecondary},children:["Motivo do desligamento (obrigatório para auditoria)",r.jsx("input",{type:"text","data-power-reason-input":"true",placeholder:"Ex.: Manutenção preventiva, fim do expediente...",value:qe.reason,onChange:Ie=>wt(he=>({...he,reason:Ie.target.value,error:""})),style:{height:34,padding:"0 10px",borderRadius:6,border:`1px solid ${ce.colors.borderStrong}`,fontSize:"0.8rem"}})]}),H&&r.jsxs("label",{style:{display:"grid",gap:4,fontSize:"0.75rem",fontWeight:600,color:"#991B1B"},children:['Confirme digitando "',K.hostname,'"',r.jsx("input",{type:"text","data-power-server-confirm":"true",placeholder:K.hostname,value:qe.hostVerify,onChange:Ie=>wt(he=>({...he,hostVerify:Ie.target.value,error:""})),style:{height:34,padding:"0 10px",borderRadius:6,border:"1px solid rgba(200,30,30,0.45)",fontSize:"0.8rem"}})]}),qe.error&&r.jsx("div",{style:{fontSize:"0.75rem",fontWeight:600,color:"#C81E1E"},children:qe.error})]}):r.jsx(ao,{$tone:"warning",children:"O Windows exibirá um aviso de 30 segundos para que o operador salve os documentos abertos antes da reinicialização. A ordem será registrada na auditoria."}),r.jsxs(vi,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:ce.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(Tn,{type:"button",onClick:Ae,children:"Cancelar"}),r.jsxs(Tn,{type:"button",$variant:"danger","data-power-confirm-btn":"true",onClick:zi,children:[r.jsx(As,{size:13}),r.jsx("span",{children:j?"Confirmar desligamento":"Confirmar reinício"})]})]})]})]})})})(),Ue&&(()=>{const H=Ea({code:Ue.taskCode,title:Ue.title}).Icon,re=km(Ue.status),Ae=Eb(Ue.summary),Ge=Ue.status==="RUNNING"||Ue.status==="DISPATCHED"||Ue.status==="PENDING",Ie=Ue.status==="FAILED"||Ue.status==="EXPIRED",he=Ie?"error":Ge?"active":"done",Qe=Ie?"error":Ge?"pending":"done";return r.jsx($a,{onClick:rr,children:r.jsxs(Ia,{onClick:Rt=>Rt.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":`Execução da ação ${Ue.title}`,children:[r.jsxs(Ra,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Aa,{$tone:re.tone==="danger"?"danger":re.tone==="warning"?"warning":"brand",children:r.jsx(H,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:Ue.title}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:le(K.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:K.ip_address}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:Ue.timestamp})]})]})]}),r.jsxs("div",{className:"mh-right",children:[r.jsxs(xm,{$color:re.color,$bgColor:re.bg,children:[r.jsx("span",{className:"dot"}),re.label]}),r.jsx(Cs,{type:"button",onClick:rr,"aria-label":"Fechar",children:r.jsx(Rr,{size:15})})]})]}),r.jsxs(Sb,{"aria-label":"Etapas da execução remota",children:[r.jsxs(Gu,{$state:"done",children:[r.jsx("span",{className:"st-mark",children:r.jsx(mr,{size:10,strokeWidth:2.5})}),r.jsx("span",{className:"st-lbl",children:"Assinada (HMAC)"})]}),r.jsxs(Gu,{$state:he,children:[r.jsx("span",{className:"st-mark",children:he==="done"?r.jsx(mr,{size:10,strokeWidth:2.5}):he==="error"?"!":"2"}),r.jsx("span",{className:"st-lbl",children:he==="active"?"Na fila do agente":"Enviada ao agente"})]}),r.jsxs(Gu,{$state:Qe,children:[r.jsx("span",{className:"st-mark",children:Qe==="done"?r.jsx(mr,{size:10,strokeWidth:2.5}):Qe==="error"?"!":"3"}),r.jsx("span",{className:"st-lbl",children:Qe==="error"?"Falha / TTL":"Retorno recebido"})]})]}),Ae.structured?r.jsx(jb,{children:Ae.items.map((Rt,Ne)=>r.jsxs(Nb,{children:[r.jsx("dt",{children:Rt.label}),r.jsx("dd",{children:Rt.value})]},Ne))}):r.jsxs(Nm,{$tone:re.tone==="danger"?"danger":re.tone==="warning"?"warning":"brand",children:[r.jsx("span",{className:"on-ico",children:Ie?r.jsx(po,{size:16}):Ge?r.jsx(fo,{size:16}):r.jsx(mr,{size:16})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:re.lead}),r.jsx("span",{className:"on-msg",children:Ae.message})]})]}),r.jsxs(vi,{children:[r.jsx("div",{className:"mf-left",children:r.jsxs(Tn,{type:"button",$variant:"ghost",$copied:ot==="report",onClick:()=>vr("report",Ae.message),title:"Copiar saída completa da tarefa",children:[ot==="report"?r.jsx(mr,{size:13}):r.jsx(_i,{size:13}),r.jsx("span",{children:ot==="report"?"Copiado":"Copiar resultado"})]})}),r.jsxs("div",{className:"mf-right",children:[Ue.taskRef&&!Ge&&r.jsxs(Tn,{type:"button",onClick:()=>$n(Ue.taskRef,Ue.paramsRef||{}),children:[r.jsx(Wc,{size:13}),r.jsx("span",{children:"Executar novamente"})]}),r.jsx(Tn,{type:"button",$variant:"primary",onClick:rr,children:"Fechar"})]})]})]})})})(),rs&&r.jsx($a,{onClick:()=>yr(!1),children:r.jsxs(Ia,{onClick:j=>j.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar remoção de equipamento",children:[r.jsxs(Ra,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Aa,{$tone:"warning",children:r.jsx($i,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Remover estação do painel"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Remoção reversível"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Movida para Inventário → Revogados"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(Cs,{type:"button",onClick:()=>yr(!1),"aria-label":"Fechar",children:r.jsx(Rr,{size:15})})})]}),r.jsxs(qu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:le(K.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:K.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Setor"}),r.jsx("span",{className:"ts-v",children:le(K.sector_name||"N/D")})]})]}),r.jsxs(ao,{$tone:"warning",children:["Esta estação sairá do Mapa 3D e do Painel Rede, mas permanecerá salva em"," ",r.jsx("strong",{children:"Inventário → Computadores → Revogados"}),". Um Admin N2 poderá reativá-la a qualquer momento ou excluí-la definitivamente."]}),r.jsxs(vi,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:ce.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(Tn,{type:"button",onClick:()=>yr(!1),children:"Cancelar"}),r.jsx(Tn,{type:"button",$variant:"danger","data-drawer-confirm-remove":"true",onClick:async()=>{yr(!1),ge&&await ge(K.id)},children:"Mover para Revogados"})]})]})]})}),ae.open&&r.jsx($a,{onClick:()=>!ae.busy&&!ae.ending&&fe(j=>({...j,open:!1})),children:r.jsxs(Ia,{onClick:j=>j.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Acesso remoto desassistido","data-remote-session-modal":"true",children:[r.jsxs(Ra,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Aa,{$tone:"brand",children:r.jsx(_a,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:ae.step==="ACTIVE"?"Sessão remota iniciada (Auditada)":"Iniciar acesso remoto (1 clique)"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:le(K.hostname)}),r.jsx("span",{children:"·"}),r.jsxs("span",{className:"m-mono",children:["ID ",gc(((vo=ae.connection)==null?void 0:vo.rustdesk_id)||(ie==null?void 0:ie.rustdesk_id))]})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(Cs,{type:"button",onClick:()=>fe(j=>({...j,open:!1})),"aria-label":"Fechar",children:r.jsx(Rr,{size:15})})})]}),ae.error&&r.jsx(ao,{$tone:"danger",children:ae.error}),ae.step==="CONFIRM"?(()=>{const j=_m(ie),H=ae.reason.trim().length,re=Math.max(0,5-H),Ae=!j||H>=5,Ge=!!(ae.error&&j&&H<5);return r.jsxs("form",{noValidate:!0,onSubmit:Yn,style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsxs(qu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:le(K.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"RustDesk ID"}),r.jsx("span",{className:"ts-v",children:gc(ie==null?void 0:ie.rustdesk_id)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Servidor"}),r.jsx("span",{className:"ts-v",children:(ie==null?void 0:ie.server_host)||"Self-Hosted"})]})]}),r.jsxs(lb,{$ok:Ae,$invalid:Ge,children:[r.jsxs("div",{className:"rf-head",children:[r.jsx("label",{htmlFor:"remote-session-reason",children:j?"Motivo ou nº do chamado * (obrigatório)":"Motivo ou nº do chamado (opcional — registrado na auditoria)"}),j&&r.jsx("span",{className:"rf-status","data-remote-reason-status":"true",children:Ae?"✓ Pronto para conectar":`Faltam ${re} caractere${re===1?"":"s"}`})]}),r.jsx("input",{ref:Pr,id:"remote-session-reason",type:"text",maxLength:255,"aria-required":j,"aria-invalid":Ge,placeholder:"Ex.: Chamado #4412 — Configuração de impressora na recepção",value:ae.reason,onChange:Ie=>fe(he=>({...he,reason:Ie.target.value,error:""}))}),r.jsxs("div",{className:"rf-chips",role:"group","aria-label":"Atalhos rápidos de motivo",children:[r.jsx("span",{className:"rf-chips-label",children:"Atalhos:"}),$b.map(Ie=>r.jsx("button",{type:"button",className:"rf-chip","data-remote-reason-chip":Ie,"data-active":ae.reason.trim()===Ie?"true":"false",onClick:()=>{var he;fe(Qe=>({...Qe,reason:Ie,error:""}));try{(he=Pr.current)==null||he.focus()}catch{}},children:Ie},Ie))]})]}),r.jsx(ao,{$tone:"brand",children:"Conexão direta sem pedir código ao usuário. Por transparência LGPD, um aviso discreto será exibido na bandeja da estação informando o suporte da TI."}),r.jsxs(vi,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:ce.colors.textMuted},children:"Cofre AES-256-GCM · Rotação automática pós-sessão"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(Tn,{type:"button",disabled:ae.busy,onClick:()=>fe(Ie=>({...Ie,open:!1})),children:"Cancelar"}),r.jsx(Tn,{type:"submit",$variant:"primary",disabled:ae.busy,"data-remote-confirm-connect":"true",children:ae.busy?"Abrindo sessão...":"Conectar agora"})]})]})]})})():r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsx(ao,{$tone:"ok",children:"Sessão auditada registrada e aviso LGPD enviado à estação. Clique abaixo para abrir o RustDesk diretamente (ou copie a senha individual se abrir manualmente)."}),r.jsxs(db,{children:[r.jsxs("a",{className:"ra-launch-primary",href:((ds=ae.connection)==null?void 0:ds.launch_uri)||"#","data-remote-launch-uri":((Ds=ae.connection)==null?void 0:Ds.launch_uri)||"",children:[r.jsx(_a,{size:14}),r.jsx("span",{children:"Abrir 1 clique (pulso-remote://)"})]}),r.jsx("a",{className:"ra-launch-secondary",href:((nn=ae.connection)==null?void 0:nn.fallback_uri)||"#",children:r.jsx("span",{children:"Abrir rustdesk://"})})]}),r.jsxs(cb,{children:[r.jsxs("div",{className:"rc-row",children:[r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"ID da estação"}),r.jsx("div",{className:"rc-v",children:gc((Ln=ae.connection)==null?void 0:Ln.rustdesk_id)})]}),r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"Servidor institucional"}),r.jsx("div",{className:"rc-v",children:((dn=ae.connection)==null?void 0:dn.server_host)||"—"})]})]}),r.jsxs("div",{className:"rc-row",style:{paddingTop:8,borderTop:"1px solid rgba(30,36,32,0.08)"},children:[r.jsxs("div",{children:[r.jsxs("div",{className:"rc-k",children:[r.jsx(d1,{size:11,style:{verticalAlign:"-1px",marginRight:4}}),"Senha individual da estação (uso único — rotaciona ao encerrar)"]}),r.jsx("div",{className:"rc-v","data-remote-session-password":"true",children:ae.showPassword?((Sn=ae.connection)==null?void 0:Sn.session_password)||"—":"••••••••••••••••••••"})]}),r.jsxs("div",{className:"rc-btns",children:[r.jsxs(Tn,{type:"button",onClick:()=>fe(j=>({...j,showPassword:!j.showPassword})),children:[ae.showPassword?r.jsx(Og,{size:13}):r.jsx(zg,{size:13}),r.jsx("span",{children:ae.showPassword?"Ocultar":"Mostrar"})]}),r.jsxs(Tn,{type:"button",$copied:ae.copiedPass,onClick:()=>{var j,H;(j=ae.connection)!=null&&j.session_password&&((H=navigator.clipboard)==null||H.writeText(ae.connection.session_password).catch(()=>{}),fe(re=>({...re,copiedPass:!0})),setTimeout(()=>fe(re=>({...re,copiedPass:!1})),1800))},children:[ae.copiedPass?r.jsx(mr,{size:13}):r.jsx(_i,{size:13}),r.jsx("span",{children:ae.copiedPass?"Copiada":"Copiar senha"})]})]})]})]}),r.jsxs(vi,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:ce.colors.textMuted},children:"Encerre ao finalizar para rotacionar a senha."})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(Tn,{type:"button",disabled:ae.ending,onClick:()=>fe(j=>({...j,open:!1})),children:"Manter aberta"}),r.jsxs(Tn,{type:"button",$variant:"danger",disabled:ae.ending,"data-remote-end-session":"true",onClick:()=>{var j;return zr((j=ae.session)==null?void 0:j.session_uuid)},children:[r.jsx(As,{size:13}),r.jsx("span",{children:ae.ending?"Encerrando...":"Encerrar e rotacionar"})]})]})]})]})]})})]})}const Cm={PRINTER:{label:"Impressora",short:"Impressora",color:"#2D6A4F"},SWITCH:{label:"Switch",short:"Switch",color:"#1D4ED8"},ROUTER:{label:"Roteador",short:"Roteador",color:"#0F766E"},ACCESS_POINT:{label:"Access Point",short:"Wi-Fi AP",color:"#6D28D9"},UPS:{label:"Nobreak (UPS)",short:"Nobreak",color:"#B45309"},OTHER:{label:"Ativo de Rede",short:"Outro",color:"#475569"}},$m={ONLINE:{label:"Online",bg:"rgba(31, 122, 84, 0.12)",fg:"#166534",dot:"#1F7A54"},WARNING:{label:"Atenção",bg:"rgba(217, 119, 6, 0.14)",fg:"#92400E",dot:"#D97706"},CRITICAL:{label:"Crítico",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},OFFLINE:{label:"Offline",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},UNKNOWN:{label:"Aguardando",bg:"rgba(100, 116, 139, 0.12)",fg:"#475569",dot:"#64748B"}},Im={black:"#1F2937",cyan:"#0284C7",magenta:"#BE185D",yellow:"#CA8A04",drum:"#64748B"};function Ib(e,s=15){switch(e){case"PRINTER":return r.jsx(ts,{size:s});case"SWITCH":return r.jsx(Dp,{size:s});case"ROUTER":case"ACCESS_POINT":return r.jsx(Fg,{size:s});case"UPS":return r.jsx(As,{size:s});default:return r.jsx(Qa,{size:s})}}function Rb(e){if(e==null||Number.isNaN(Number(e)))return"—";const s=Math.max(0,Math.floor(Number(e))),i=Math.floor(s/86400),l=Math.floor(s%86400/3600),u=Math.floor(s%3600/60);return i>0?`${i}d ${l}h`:l>0?`${l}h ${u}m`:`${u}m`}const Ab=N.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(15, 23, 42, 0.28);
  display: flex;
  justify-content: flex-end;
  pointer-events: auto;
`,Tb=N.aside`
  width: min(470px, 96vw);
  height: 100vh;
  height: 100dvh;
  background: ${({theme:e})=>e.colors.bgSurface};
  border-left: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  box-shadow: -8px 0 28px rgba(15, 23, 42, 0.14);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  color: ${({theme:e})=>e.colors.textPrimary};

  @media (max-width: 639px) {
    width: 100vw;
    border-left: none;
  }
`,Mb=N.div`
  padding: 16px 20px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};

  .title-wrap {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.72rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.brandPrimary};
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  h2 {
    margin: 0;
    font-size: 1.06rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.25;
    word-break: break-word;
  }

  .sub-meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    font-size: 0.75rem;
    color: ${({theme:e})=>e.colors.textSecondary};
  }
`,Pb=N.button`
  width: 30px;
  height: 30px;
  border-radius: 6px;
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurface};
  color: ${({theme:e})=>e.colors.textSecondary};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;

  @media (max-width: 639px) {
    width: 38px;
    height: 38px;
  }

  &:hover {
    color: ${({theme:e})=>e.colors.textPrimary};
    border-color: ${({theme:e})=>e.colors.borderStrong};
  }
`,Lb=N.div`
  flex: 1;
  overflow-y: auto;
  padding: 16px 20px 26px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Rm=N.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 700;
  background: ${({$bg:e})=>e};
  color: ${({$fg:e})=>e};

  .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: ${({$dot:e})=>e};
  }
`,zb=N.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 7px;
  border-radius: 5px;
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurface};
  color: ${({theme:e})=>e.colors.textPrimary};
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    border-color: ${({theme:e})=>e.colors.brandPrimary};
  }
`,Ob=N.div`
  flex-shrink: 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: ${({theme:e})=>e.radius.md};
  overflow: hidden;
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};

  .cell {
    padding: 10px 10px;
    border-right: 1px solid ${({theme:e})=>e.colors.borderSubtle};
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .cell:last-child {
    border-right: none;
  }

  .lbl {
    font-size: 0.66rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textMuted};
    text-transform: uppercase;
  }

  .val {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.86rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`,$s=N.section`
  flex-shrink: 0;
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: ${({theme:e})=>e.radius.md};
  padding: 13px 14px;
  background: ${({theme:e})=>e.colors.bgSurface};
  display: flex;
  flex-direction: column;
  gap: 10px;

  .sec-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .sec-title {
    font-size: 0.78rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .sec-sub {
    font-size: 0.71rem;
    color: ${({theme:e})=>e.colors.textMuted};
  }
`,Am=N.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  .t-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 0.76rem;
  }

  .t-name {
    color: ${({theme:e})=>e.colors.textPrimary};
    font-weight: 500;
  }

  .t-pct {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-weight: 700;
    color: ${({$warn:e,$crit:s})=>s?"#C81E1E":e?"#B45309":"#1E2420"};
  }

  .t-bar {
    height: 8px;
    border-radius: 999px;
    background: #e7ebe8;
    overflow: hidden;
  }

  .t-fill {
    height: 100%;
    border-radius: 999px;
    background: ${({$color:e})=>e||"#1F2937"};
    transition: width 240ms ease;
  }
`,Fb=N.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(76px, 1fr));
  gap: 6px;
`,Db=N.div`
  border: 1px solid ${({$up:e})=>e?"rgba(31, 122, 84, 0.35)":"#E2E8F0"};
  background: ${({$up:e})=>e?"rgba(31, 122, 84, 0.08)":"#F8FAFC"};
  border-radius: 6px;
  padding: 6px 7px;
  display: flex;
  flex-direction: column;
  gap: 2px;

  .p-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 4px;
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.68rem;
    font-weight: 700;
    color: ${({$up:e})=>e?"#166534":"#64748B"};
  }

  .p-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: ${({$up:e})=>e?"#1F7A54":"#CBD5E1"};
  }

  .p-name {
    font-size: 0.65rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .p-spd {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.63rem;
    color: ${({theme:e})=>e.colors.textMuted};
  }
`,Bb=N.div`
  display: flex;
  align-items: flex-end;
  gap: 3px;
  height: 40px;
  padding-top: 4px;

  .bar {
    flex: 1;
    min-width: 6px;
    border-radius: 3px 3px 0 0;
    transition: height 180ms ease;
  }
`,Hb=N.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,qn=N.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 33px;
  padding: 0 11px;
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid
    ${({$variant:e,theme:s})=>e==="primary"?s.colors.brandPrimary:e==="danger"?"rgba(200, 30, 30, 0.35)":s.colors.borderStrong};
  background: ${({$variant:e,theme:s})=>e==="primary"?s.colors.brandPrimary:e==="danger"?"rgba(200, 30, 30, 0.06)":s.colors.bgSurface};
  color: ${({$variant:e,theme:s})=>e==="primary"?"#FFFFFF":e==="danger"?"#B91C1C":s.colors.textPrimary};
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    filter: brightness(0.97);
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`,xc=N.div`
  flex-shrink: 0;
  padding: 9px 11px;
  border-radius: 6px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:e})=>e==="ok"?"rgba(31, 122, 84, 0.1)":e==="danger"?"rgba(200, 30, 30, 0.09)":"rgba(217, 119, 6, 0.11)"};
  color: ${({$tone:e})=>e==="ok"?"#166534":e==="danger"?"#991B1B":"#92400E"};
  border: 1px solid
    ${({$tone:e})=>e==="ok"?"rgba(31, 122, 84, 0.25)":e==="danger"?"rgba(200, 30, 30, 0.25)":"rgba(217, 119, 6, 0.28)"};
`,Ub=N.div`
  padding: 8px 10px;
  border-radius: 6px;
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 0.74rem;

  .a-msg {
    color: ${({theme:e})=>e.colors.textPrimary};
    line-height: 1.35;
  }

  .a-meta {
    font-size: 0.68rem;
    color: ${({theme:e})=>e.colors.textMuted};
    margin-top: 2px;
  }
`,Tm=N.div`
  display: grid;
  grid-template-columns: 112px 1fr;
  row-gap: 6px;
  column-gap: 10px;
  font-size: 0.75rem;

  .k {
    color: ${({theme:e})=>e.colors.textMuted};
    font-weight: 600;
  }

  .v {
    color: ${({theme:e})=>e.colors.textPrimary};
    word-break: break-word;
  }

  .mono {
    font-family: ${({theme:e})=>e.fonts.mono};
  }
`,Wb=qo`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,Vb=qo`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(260%); }
`,Gb=N.div`
  position: relative;
  height: 2px;
  width: 100%;
  border-radius: 999px;
  background: rgba(45, 106, 79, 0.12);
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 38%;
    border-radius: 999px;
    background: ${({theme:e})=>e.colors.brandPrimary};
    animation: ${Vb} 1.05s cubic-bezier(0.4, 0, 0.2, 1) infinite;
  }
`,qb=N.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.67rem;
  font-weight: 700;
  color: ${({theme:e})=>e.colors.brandPrimary};
  letter-spacing: 0.01em;

  .ring {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    border: 1.6px solid rgba(45, 106, 79, 0.24);
    border-top-color: ${({theme:e})=>e.colors.brandPrimary};
    animation: ${Wb} 0.72s linear infinite;
    flex-shrink: 0;
  }
`,Kb=N.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: opacity 180ms ease;
  opacity: ${({$loading:e})=>e?.56:1};
  pointer-events: ${({$loading:e})=>e?"none":"auto"};
`,Yb=N.div`
  display: inline-flex;
  gap: 3px;
  padding: 2px;
  border-radius: 6px;
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};

  button {
    border: none;
    background: transparent;
    color: ${({theme:e})=>e.colors.textSecondary};
    font-size: 0.68rem;
    font-weight: 700;
    padding: 3px 7px;
    border-radius: 4px;
    cursor: pointer;
    transition: background 140ms ease, color 140ms ease;

    &.active {
      background: ${({theme:e})=>e.colors.bgSurface};
      color: ${({theme:e})=>e.colors.brandPrimary};
      box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08);
    }

    &:disabled {
      cursor: wait;
    }
  }
`,Qb=N.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(84px, 1fr));
  gap: 6px;

  .mk {
    padding: 7px 8px;
    border-radius: 6px;
    border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
    background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .mk-lbl {
    font-size: 0.64rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textMuted};
    text-transform: uppercase;
  }

  .mk-val {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.92rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
  }
`,Xb=N.span`
  display: inline-flex;
  align-items: center;
  margin-left: 4px;
  padding: 1px 4px;
  border-radius: 3px;
  background: rgba(45, 106, 79, 0.12);
  color: #2D6A4F;
  font-size: 0.56rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  vertical-align: middle;
`,Jb=N.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 9px 10px;
  border-radius: 6px;
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: #F4F5F2;

  .chart-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.69rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};

    span.meta {
      font-weight: 600;
      font-size: 0.65rem;
      color: #2D6A4F;
      font-variant-numeric: tabular-nums;
    }
  }

  .bars {
    display: flex;
    align-items: flex-end;
    gap: 3px;
    height: 46px;
    padding-top: 4px;
  }

  .bar-col {
    flex: 1;
    min-width: 6px;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: center;
  }

  .bar-fill {
    width: 100%;
    max-width: 16px;
    border-radius: 2px 2px 0 0;
    background: #2D6A4F;
    min-height: 2px;
    transition: height 180ms ease;

    &.zero {
      background: rgba(100, 116, 139, 0.18);
      min-height: 2px;
    }
  }

  .axis {
    display: flex;
    justify-content: space-between;
    font-size: 0.6rem;
    color: ${({theme:e})=>e.colors.textMuted};
    font-variant-numeric: tabular-nums;
  }
`,Zb=N.div`
  display: flex;
  flex-direction: column;
  gap: 3px;

  .burst-title {
    font-size: 0.68rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textSecondary};
    margin-bottom: 2px;
  }

  .burst-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    font-size: 0.7rem;
    padding: 4px 0;
    border-bottom: 1px solid rgba(148, 163, 184, 0.16);
    font-variant-numeric: tabular-nums;

    &:last-child {
      border-bottom: none;
    }
  }

  .burst-left {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: ${({theme:e})=>e.colors.textSecondary};
  }

  .burst-delta {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-weight: 700;
    color: #2D6A4F;
  }

  .burst-range {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.66rem;
    color: ${({theme:e})=>e.colors.textMuted};
  }
`,ev=N.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 9px 10px;
  border-radius: 6px;
  border: 1px solid rgba(45, 106, 79, 0.22);
  background: #F4F5F2;
  font-variant-numeric: tabular-nums;

  .ce-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
  }

  .ce-title {
    font-size: 0.68rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textSecondary};
    text-transform: uppercase;
    letter-spacing: 0.03em;
  }

  .ce-total {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.98rem;
    font-weight: 800;
    color: #2D6A4F;
  }

  .ce-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 12px;
    font-size: 0.69rem;
    color: ${({theme:e})=>e.colors.textSecondary};

    strong {
      color: ${({theme:e})=>e.colors.textPrimary};
    }

    .warn {
      color: #B45309;
      font-weight: 700;
    }
  }
`,tv=N.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.73rem;

  th {
    text-align: left;
    font-size: 0.64rem;
    text-transform: uppercase;
    letter-spacing: 0.03em;
    color: ${({theme:e})=>e.colors.textMuted};
    padding: 5px 6px;
    border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  }

  td {
    padding: 6px 6px;
    border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
    color: ${({theme:e})=>e.colors.textPrimary};
    vertical-align: middle;
  }

  tr:last-child td {
    border-bottom: none;
  }

  .num {
    text-align: right;
    font-family: ${({theme:e})=>e.fonts.mono};
    font-weight: 700;
  }
`,nv=N.div`
  padding: 8px 10px;
  border-radius: 6px;
  border: 1px solid ${({$err:e,theme:s})=>e?"rgba(200,30,30,0.28)":s.colors.borderSubtle};
  background: ${({$err:e,theme:s})=>e?"rgba(200,30,30,0.06)":s.colors.bgSurfaceSubtle};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 0.74rem;

  .q-main {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .q-title {
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  .q-sub {
    font-size: 0.69rem;
    color: ${({$err:e,theme:s})=>e?"#991B1B":s.colors.textMuted};
  }

  .q-actions {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
  }
`,rv=N.div`
  position: fixed;
  inset: 0;
  z-index: 120;
  background: rgba(16, 22, 19, 0.42);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`,sv=N.div`
  width: min(440px, 100%);
  background: ${({theme:e})=>e.colors.bgSurface};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: 10px;
  box-shadow: 0 18px 46px rgba(15, 23, 20, 0.22);
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;

  .qm-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
  }

  .qm-head h3 {
    margin: 0;
    font-size: 0.96rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  .qm-sub {
    margin: 3px 0 0;
    font-size: 0.74rem;
    color: ${({theme:e})=>e.colors.textMuted};
  }

  .qm-info {
    padding: 10px 12px;
    border-radius: 8px;
    border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
    background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 5px 12px;
    font-size: 0.75rem;
  }

  .qm-info .k {
    color: ${({theme:e})=>e.colors.textMuted};
  }

  .qm-info .v {
    color: ${({theme:e})=>e.colors.textPrimary};
    font-weight: 600;
    text-align: right;
  }

  .qm-note {
    font-size: 0.73rem;
    line-height: 1.45;
    color: ${({theme:e})=>e.colors.textSecondary};
    margin: 0;
  }

  .qm-actions {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .qm-foot {
    display: flex;
    justify-content: flex-end;
  }
`;function ov({token:e,deviceId:s,currentUser:i,syncNonce:l=0,onClose:u,onEditDevice:f,onDeletedDevice:m,onUpdatedDevice:v,onOpenUnitInMap:w,onOpenProbeMachine:q}){var bt,Gt,Ye,Ke,Je,Ue,Zt,wn,vt,jt,mn,rt;const[P,O]=y.useState(null),[X,me]=y.useState(30),[J,Z]=y.useState(!1),[L,Y]=y.useState(!0),[E,I]=y.useState(!1),[V,U]=y.useState(!1),[ge,ee]=y.useState(null),[xe,T]=y.useState(null),We=y.useRef(X);We.current=X;const we=y.useRef(0),Oe=(i==null?void 0:i.role)==="TECH_N1"||(i==null?void 0:i.role)==="ADMIN_N2",ie=(i==null?void 0:i.role)==="ADMIN_N2",Fe=y.useCallback(async()=>{if(!(!e||!s))try{const A=await Ee.getNetworkDeviceDetail(e,s,We.current);O(A)}catch(A){ee({tone:"danger",text:A.message||"Falha ao carregar ativo de rede."})}finally{Y(!1)}},[e,s]);y.useEffect(()=>{Y(!0),Z(!1),ee(null),Fe()},[Fe,l]);const pt=y.useCallback(async A=>{if(!e||!s||A===X)return;me(A),Z(!0);const _e=++we.current;try{const Ve=await Ee.getNetworkDevicePrintAudit(e,s,A);if(we.current!==_e)return;Ve!=null&&Ve.print_audit&&O(tt=>tt&&{...tt,print_audit:Ve.print_audit})}catch(Ve){we.current===_e&&ee({tone:"danger",text:Ve.message||"Falha ao atualizar período de impressões."})}finally{we.current===_e&&Z(!1)}},[e,s,X]);if(!s)return null;const B=(P==null?void 0:P.device)||null,Me=(P==null?void 0:P.snapshots)||[],M=(P==null?void 0:P.alerts)||[],G=(P==null?void 0:P.unit_probe)||null,k=(P==null?void 0:P.print_audit)||null,g=(B==null?void 0:B.metrics)||{},W=Cm[B==null?void 0:B.device_type]||Cm.OTHER,de=B!=null&&B.maintenance_mode?{label:"Em manutenção",bg:"rgba(100, 116, 139, 0.14)",fg:"#334155",dot:"#64748B"}:$m[B==null?void 0:B.health_status]||$m.UNKNOWN,ue=()=>{var _e;const A=(B==null?void 0:B.ip_address)||(B==null?void 0:B.hostname);A&&((_e=navigator.clipboard)==null||_e.writeText(A).catch(()=>{}),U(!0),setTimeout(()=>U(!1),1800))},je=async()=>{var A;if(!(!B||E)){I(!0),ee(null);try{const _e=await Ee.probeNetworkDeviceNow(e,B.id);ee({tone:"ok",text:`Sondagem imediata enviada para a sonda ${((A=_e.probe_machine)==null?void 0:A.hostname)||"da unidade"}. Os dados atualizam em alguns segundos.`})}catch(_e){ee({tone:"danger",text:_e.message})}finally{I(!1)}}},Pe=async()=>{if(!(!B||E)){I(!0),ee(null);try{const A=!B.maintenance_mode,_e=await Ee.updateNetworkDevice(e,B.id,{maintenance_mode:A});ee({tone:"ok",text:A?"Modo manutenção ativado — alertas deste ativo foram silenciados.":"Modo manutenção desativado — monitoramento normal retomado."}),v==null||v(_e.device),await Fe()}catch(A){ee({tone:"danger",text:A.message})}finally{I(!1)}}},ae=async A=>{try{await Ee.acknowledgeNetworkAlert(e,A),await Fe()}catch(_e){ee({tone:"danger",text:_e.message})}},fe=async A=>{if(!(!Oe||E||!(A!=null&&A.machine_id))){I(!0),ee(null);try{await Ee.dispatchAuthorizedTask(e,{machineId:A.machine_id,taskCode:"CLEAR_PRINT_QUEUE",parameters:{job_id:Number(A.spooler_job_id||0),printer_name:A.printer_name||(B==null?void 0:B.name)||""},reason:`Limpar fila da impressora sem reiniciar Spooler (${(B==null?void 0:B.name)||(B==null?void 0:B.ip_address)})`}),A.id&&await Ee.dismissPrintQueueEntry(e,A.id).catch(()=>{}),T(null),await Fe(),ee({tone:"ok",text:`Limpeza da fila enviada para ${A.machine_hostname||"a estação"} sem reiniciar o serviço Spooler.`})}catch(_e){ee({tone:"danger",text:_e.message||"Falha ao limpar fila de impressão."})}finally{I(!1)}}},He=async A=>{if(!(!Oe||E||!(A!=null&&A.id))){I(!0),ee(null);try{await Ee.dismissPrintQueueEntry(e,A.id),(xe==null?void 0:xe.id)===A.id&&T(null),await Fe(),ee({tone:"ok",text:"Erro de fila de impressão removido do painel."})}catch(_e){ee({tone:"danger",text:_e.message||"Falha ao excluir erro da fila."})}finally{I(!1)}}},De=async()=>{if(!(!B||!ie||E)&&window.confirm(`Remover "${B.name}" (${B.ip_address||B.hostname||"sem IP"}) do monitoramento?`)){I(!0);try{await Ee.deleteNetworkDevice(e,B.id),m==null||m(B.id),u==null||u()}catch(A){ee({tone:"danger",text:A.message}),I(!1)}}},Ft=Math.max(20,...Me.map(A=>A.latency_ms!==null&&A.latency_ms!==void 0?Number(A.latency_ms):0));return r.jsxs(Ab,{onClick:u,"data-network-drawer":"true",children:[r.jsxs(Tb,{onClick:A=>A.stopPropagation(),children:[r.jsxs(Mb,{children:[r.jsxs("div",{className:"title-wrap",children:[r.jsxs("span",{className:"eyebrow",children:[Ib(B==null?void 0:B.device_type,13),W.label,B!=null&&B.unit_name?` · ${B.unit_name}`:""]}),r.jsx("h2",{children:(B==null?void 0:B.name)||(L?"Carregando ativo...":"Ativo de Rede")}),B&&r.jsxs("div",{className:"sub-meta",children:[r.jsxs(Rm,{$bg:de.bg,$fg:de.fg,$dot:de.dot,children:[r.jsx("span",{className:"dot"}),de.label]}),r.jsxs(zb,{type:"button",onClick:ue,title:B.ip_address?"Copiar endereço IP":"Copiar hostname",children:[B.ip_address||B.hostname||"Aguardando DHCP",V?r.jsx(mr,{size:12}):r.jsx(_i,{size:12})]}),B.hostname&&B.ip_address&&r.jsx("span",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:B.hostname}),B.sector_name&&r.jsx("span",{children:B.sector_name})]})]}),r.jsx(Pb,{type:"button",onClick:u,"aria-label":"Fechar painel do ativo",children:r.jsx(Rr,{size:16})})]}),r.jsxs(Lb,{children:[L&&!B&&r.jsx(xc,{$tone:"ok",children:"Carregando telemetria do ativo de rede..."}),ge&&r.jsx(xc,{$tone:ge.tone,children:ge.text}),B&&r.jsxs(r.Fragment,{children:[B.status_reason&&B.health_status!=="ONLINE"&&r.jsxs(xc,{$tone:B.health_status==="OFFLINE"||B.health_status==="CRITICAL"?"danger":"warn",children:[r.jsx("strong",{children:"Diagnóstico:"})," ",B.status_reason]}),r.jsxs(Ob,{children:[r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Latência"}),r.jsx("span",{className:"val",children:B.latency_ms!==null&&B.latency_ms!==void 0?`${B.latency_ms} ms`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Perda"}),r.jsx("span",{className:"val",children:B.packet_loss_pct!==null&&B.packet_loss_pct!==void 0?`${B.packet_loss_pct}%`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Uptime"}),r.jsx("span",{className:"val",children:Rb(B.uptime_seconds)})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"SNMP"}),r.jsx("span",{className:"val",children:g.snmp_ok?"Ativo":g.ipp_ok?"IPP":"ICMP/TCP"})]})]}),r.jsxs($s,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Vc,{size:14})," Ações operacionais"]}),(G==null?void 0:G.elected_machine)&&r.jsxs("span",{className:"sec-sub",children:["Sonda: ",r.jsx("strong",{children:G.elected_machine.hostname}),G.failover_active?" (failover)":""]})]}),r.jsxs(Hb,{children:[Oe&&r.jsxs(qn,{type:"button",$variant:"primary",onClick:je,disabled:E,children:[r.jsx(Wc,{size:14})," Testar agora"]}),(G==null?void 0:G.elected_machine)&&q&&r.jsxs(qn,{type:"button",onClick:()=>q(G.elected_machine.id),title:"Abrir estação sonda da mesma LAN (para acessar a interface web via RustDesk)",children:[r.jsx(Ga,{size:14}),G.elected_machine.rustdesk_ready?"Acessar via Sonda (RustDesk)":"Abrir PC Sonda"]}),B.management_url&&r.jsx(qn,{type:"button",onClick:()=>window.open(B.management_url,"_blank","noopener,noreferrer"),children:"Abrir interface web"}),B.sector_id&&w&&r.jsxs(qn,{type:"button",onClick:()=>{w(B.unit_id,B.id),u==null||u()},children:[r.jsx(Gc,{size:14})," Ver no Mapa 3D"]}),Oe&&r.jsx(qn,{type:"button",onClick:Pe,disabled:E,children:B.maintenance_mode?"Sair de manutenção":"Modo manutenção"}),Oe&&f&&r.jsxs(qn,{type:"button",onClick:()=>f(B),children:[r.jsx(Lc,{size:14})," Editar"]}),ie&&r.jsxs(qn,{type:"button",$variant:"danger",onClick:De,disabled:E,children:[r.jsx($i,{size:14})," Excluir"]})]})]}),B.device_type==="PRINTER"&&r.jsxs(r.Fragment,{children:[r.jsxs($s,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(ts,{size:14})," Tinta / Toner & Status de Hardware"]}),r.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[B.is_color_printer&&r.jsx("span",{title:"Impressora colorida (CMYK)",style:{fontSize:"0.62rem",fontWeight:700,padding:"2px 6px",borderRadius:999,background:"rgba(37, 99, 235, 0.1)",color:"#1D4ED8"},children:"Colorida"}),g.printer_status&&r.jsx("span",{style:{fontSize:"0.66rem",fontWeight:700,padding:"2px 7px",borderRadius:999,background:"rgba(31,122,84,0.1)",color:"#166534"},children:g.printer_status}),g.page_count!==null&&g.page_count!==void 0&&r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:Number(g.page_count).toLocaleString("pt-BR")})," págs totais"]})]})]}),Array.isArray(g.printer_errors)&&g.printer_errors.length>0&&r.jsxs(xc,{$tone:"danger",children:[r.jsx(po,{size:13,style:{verticalAlign:"middle",marginRight:5}}),r.jsx("strong",{children:"Erros detectados:"})," ",g.printer_errors.join(" · ")]}),Array.isArray(g.toners)&&g.toners.length>0?g.toners.map((A,_e)=>{var qt;const Ve=A.level_pct,tt=Ve!==null&&Ve<=Number(B.toner_crit_pct??5),Ht=Ve!==null&&!tt&&Ve<=Number(B.toner_warn_pct??15),Ct=A.color&&A.color.startsWith("#")?A.color:Im[A.color]||Im.black,ht=Array.isArray((qt=k==null?void 0:k.toner_forecast)==null?void 0:qt.by_toner)?k.toner_forecast.by_toner:[],lt=ht.find(Ut=>String(Ut.name||"").toLowerCase()===String(A.name||"").toLowerCase())||ht.find(Ut=>Ut.color&&Ut.color===A.color);return r.jsxs(Am,{$color:Ct,$warn:Ht,$crit:tt,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:A.name}),r.jsxs("span",{className:"t-pct",style:{fontVariantNumeric:"tabular-nums"},children:[Ve!==null?`${Ve}%`:A.supply_status||"OK",lt!=null&&lt.days_remaining?r.jsxs("span",{title:`Autonomia estimada (${lt.daily_drop_pct}%/dia em ${lt.sample_days}d)`,style:{marginLeft:6,fontSize:"0.66rem",fontWeight:700,color:lt.days_remaining<=3?"#C81E1E":lt.days_remaining<=7?"#B45309":"#64748B"},children:["· ~",lt.days_remaining," dias"]}):null]})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${Ve!==null?Ve:100}%`}})})]},`${A.name}-${_e}`)}):r.jsx("span",{className:"sec-sub",children:g.snmp_ok||g.ipp_ok?"A impressora respondeu ao protocolo, mas este modelo não expôs os níveis de tinta/toner via SNMP nem IPP.":'Para ler nível de tinta/toner automaticamente, mantenha IPP (porta 631) ou SNMP v2c (community "public") ativos na interface web da impressora.'})]}),r.jsxs($s,{"data-printer-queue":"true",children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(fo,{size:14})," Fila de impressão ao vivo"]}),r.jsxs("span",{className:"sec-sub",children:[((bt=k==null?void 0:k.live_queue)==null?void 0:bt.length)||0," na fila das estações",(k==null?void 0:k.ipp_queued_count)!==null&&(k==null?void 0:k.ipp_queued_count)!==void 0?` · ${k.ipp_queued_count} na impressora (IPP)`:""]})]}),k!=null&&k.live_queue&&k.live_queue.length>0?k.live_queue.map(A=>r.jsxs(nv,{$err:!!A.is_error,children:[r.jsxs("div",{className:"q-main",children:[r.jsxs("span",{className:"q-title",children:[A.user_name," · ",A.machine_hostname]}),r.jsxs("span",{className:"q-sub",children:[A.job_status,A.pages_total>0?` · ${A.pages_printed}/${A.pages_total} pág(s)`:""]})]}),Oe&&r.jsxs("div",{className:"q-actions",children:[A.machine_id&&r.jsx(qn,{type:"button","data-queue-open-modal":"true",style:{height:26,padding:"0 8px",fontSize:"0.7rem"},disabled:E,onClick:()=>T(A),title:"Abrir opções para limpar a fila sem reiniciar o Spooler",children:"Limpar fila"}),A.id&&r.jsx(qn,{type:"button",$variant:"danger","data-queue-dismiss-btn":"true",style:{height:26,width:26,padding:0},disabled:E,onClick:()=>He(A),title:"Excluir este erro da fila no painel","aria-label":"Excluir erro da fila no painel",children:r.jsx($i,{size:12})})]})]},`${A.machine_id}-${A.spooler_job_id}-${A.id}`)):r.jsx("span",{className:"sec-sub",children:"Nenhum trabalho pendente na fila de impressão no momento."})]}),r.jsxs($s,{"data-printer-audit":"true","aria-busy":J,children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Qa,{size:14})," Impressões & Registro SNMP"]}),r.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[J&&r.jsxs(qb,{role:"status","aria-live":"polite",children:[r.jsx("span",{className:"ring","aria-hidden":"true"}),"Atualizando…"]}),r.jsx(Yb,{children:[{d:1,label:"Hoje"},{d:7,label:"7d"},{d:30,label:"30d"}].map(A=>r.jsx("button",{type:"button",disabled:J,className:X===A.d?"active":"",onClick:()=>pt(A.d),children:A.label},A.d))})]})]}),J&&r.jsx(Gb,{"aria-hidden":"true"}),r.jsxs(Kb,{$loading:J,children:[r.jsxs(Qb,{children:[r.jsxs("div",{className:"mk",children:[r.jsxs("span",{className:"mk-lbl",children:["Págs hoje",Number(((Gt=k==null?void 0:k.totals)==null?void 0:Gt.audited_pages_today)||0)===0&&Number(((Ye=k==null?void 0:k.totals)==null?void 0:Ye.snmp_pages_today)||0)>0&&r.jsx(Xb,{title:"Contado automaticamente pela sonda SNMP",children:"SNMP"})]}),r.jsx("span",{className:"mk-val",children:((Ke=k==null?void 0:k.totals)==null?void 0:Ke.pages_today)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsxs("span",{className:"mk-lbl",children:["Audit. (",X,"d)"]}),r.jsx("span",{className:"mk-val",children:((Je=k==null?void 0:k.totals)==null?void 0:Je.pages_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsxs("span",{className:"mk-lbl",children:["Real SNMP (",X,"d)"]}),r.jsx("span",{className:"mk-val",style:{color:"#2D6A4F"},children:((Ue=k==null?void 0:k.totals)==null?void 0:Ue.snmp_pages_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Trabalhos"}),r.jsx("span",{className:"mk-val",children:((Zt=k==null?void 0:k.totals)==null?void 0:Zt.jobs_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Erros"}),r.jsx("span",{className:"mk-val",style:{color:(((wn=k==null?void 0:k.totals)==null?void 0:wn.errors_period)||0)>0?"#C81E1E":void 0},children:((vt=k==null?void 0:k.totals)==null?void 0:vt.errors_period)??0})]})]}),((jt=k==null?void 0:k.cost_estimate)==null?void 0:jt.configured)&&(()=>{const A=k.cost_estimate,_e=Ve=>Number(Ve||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});return r.jsxs(ev,{children:[r.jsxs("div",{className:"ce-head",children:[r.jsxs("span",{className:"ce-title",children:["Custo Estimado & Franquia (",X===1?"1d":`${X}d`,")"]}),r.jsx("span",{className:"ce-total",children:_e(A.total_cost_brl)})]}),r.jsxs("div",{className:"ce-meta",children:[A.fixed_cost_brl>0&&r.jsxs("span",{children:["Fixo: ",r.jsx("strong",{children:_e(A.fixed_cost_brl)})]}),r.jsxs("span",{children:["Variável: ",r.jsx("strong",{children:_e(A.variable_cost_brl)})]}),A.period_franchise_pages>0&&r.jsxs("span",{children:["Franquia: ",r.jsxs("strong",{children:[Number(A.total_pages||0).toLocaleString("pt-BR"),"/",Number(A.period_franchise_pages).toLocaleString("pt-BR")," págs"]}),A.excess_pages>0&&r.jsxs("span",{className:"warn",children:[" ","(",Number(A.excess_pages).toLocaleString("pt-BR")," exced.)"]})]}),A.color_pages>0&&r.jsxs("span",{children:["P&B: ",r.jsx("strong",{children:Number(A.mono_pages||0).toLocaleString("pt-BR")})," · Cor:"," ",r.jsx("strong",{children:Number(A.color_pages||0).toLocaleString("pt-BR")})]})]})]})})(),(()=>{var tt,Ht,Ct,ht,lt,qt,Ut,en;const A=Array.isArray(k==null?void 0:k.snmp_series)?k.snmp_series:[],_e=Array.isArray(k==null?void 0:k.snmp_bursts)?k.snmp_bursts:[],Ve=Math.max(1,...A.map(ot=>Number(ot.pages||0)));return A.length===0&&_e.length===0?null:r.jsxs(Jb,{children:[r.jsxs("div",{className:"chart-head",children:[r.jsx("span",{children:"Atividade via Sonda (SNMP)"}),r.jsxs("span",{className:"meta",children:[Number(((tt=k==null?void 0:k.totals)==null?void 0:tt.snmp_pages_period)||0).toLocaleString("pt-BR")," págs (",X===1?"hoje":`${X}d`,")",(Number(((Ht=k==null?void 0:k.totals)==null?void 0:Ht.snmp_pages_color_period)||0)>0||B.is_color_printer&&Number(((Ct=k==null?void 0:k.totals)==null?void 0:Ct.snmp_pages_mono_period)||0)>0)&&r.jsxs(r.Fragment,{children:[" · ","P&B ",Number(((ht=k==null?void 0:k.totals)==null?void 0:ht.snmp_pages_mono_period)||0).toLocaleString("pt-BR")," · ","Cor ",Number(((lt=k==null?void 0:k.totals)==null?void 0:lt.snmp_pages_color_period)||0).toLocaleString("pt-BR")]})]})]}),A.length>0&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"bars",children:A.map(ot=>{const Dt=Number(ot.pages||0),Kn=Dt>0?Math.max(10,Math.round(Dt/Ve*100)):0;return r.jsx("div",{className:"bar-col",title:`${ot.label}: ${Dt} página${Dt===1?"":"s"}`,children:r.jsx("div",{className:Dt>0?"bar-fill":"bar-fill zero",style:{height:Dt>0?`${Kn}%`:"2px"}})},ot.key)})}),r.jsxs("div",{className:"axis",children:[r.jsx("span",{children:(qt=A[0])==null?void 0:qt.label}),A.length>2&&r.jsx("span",{children:(Ut=A[Math.floor(A.length/2)])==null?void 0:Ut.label}),r.jsx("span",{children:(en=A[A.length-1])==null?void 0:en.label})]})]}),_e.length>0&&r.jsxs(Zb,{style:{marginTop:4},children:[r.jsx("span",{className:"burst-title",children:"Últimos registros do contador"}),_e.slice(0,10).map((ot,Dt)=>r.jsxs("div",{className:"burst-row",children:[r.jsxs("span",{className:"burst-left",children:[r.jsx("span",{children:new Date(ot.at).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}),r.jsxs("span",{className:"burst-delta",children:["+",ot.delta_pages," pág"]})]}),r.jsxs("span",{className:"burst-range",children:[Number(ot.from_count||0).toLocaleString("pt-BR")," →"," ",Number(ot.to_count||0).toLocaleString("pt-BR")]})]},`${ot.at}-${Dt}`))]})]})})(),k!=null&&k.by_user&&k.by_user.length>0?r.jsxs(r.Fragment,{children:[r.jsxs(tv,{children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{children:"Usuário"}),r.jsx("th",{children:"Estação"}),r.jsx("th",{style:{textAlign:"right"},children:"Trabs."}),r.jsx("th",{style:{textAlign:"right"},children:"Págs."})]})}),r.jsx("tbody",{children:k.by_user.slice(0,8).map(A=>r.jsxs("tr",{children:[r.jsx("td",{style:{fontWeight:600},children:A.user_name}),r.jsx("td",{style:{color:"#64748B",fontSize:"0.69rem"},children:(A.machines||[]).join(", ")||"—"}),r.jsx("td",{className:"num",children:A.jobs_count}),r.jsx("td",{className:"num",children:A.pages_total})]},A.user_name))})]}),Number(((mn=k==null?void 0:k.totals)==null?void 0:mn.unattributed_pages_period)||0)>0&&r.jsxs("span",{className:"sec-sub",style:{color:"#2D6A4F",fontWeight:600},children:["+",Number(k.totals.unattributed_pages_period).toLocaleString("pt-BR")," página(s) sem agente/cópias (SNMP)"]}),k.recent_jobs&&k.recent_jobs.length>0&&r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4,marginTop:4},children:[r.jsx("span",{className:"sec-sub",style:{fontWeight:700},children:"Últimas impressões"}),k.recent_jobs.slice(0,6).map(A=>r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"0.71rem",padding:"4px 0",borderBottom:"1px solid rgba(148,163,184,0.16)"},children:[r.jsxs("span",{children:[r.jsx("strong",{children:A.user_name})," · ",A.machine_hostname]}),r.jsxs("span",{style:{fontFamily:"monospace",color:A.status==="ERROR"?"#C81E1E":"#334155"},children:[A.status==="ERROR"?"Erro":`${A.pages} pág`," ·"," ",new Date(A.printed_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})]})]},A.id))]})]}):Number(((rt=k==null?void 0:k.totals)==null?void 0:rt.snmp_pages_period)||0)>0?r.jsx("span",{className:"sec-sub",children:"Monitoramento autônomo ativo via sonda SNMP (volume, horários e histórico diário sem precisar de agente nas estações do setor). O protocolo SNMP não informa o nome do usuário por LGPD; para identificar quem imprimiu, instale o PulsoRMMService v2.20.0+ nas estações."}):r.jsx("span",{className:"sec-sub",children:"Nenhuma impressão auditada neste período ainda. Assim que as estações com PulsoRMMService v2.20.0+ imprimirem nesta impressora, a contagem por usuário aparecerá aqui automaticamente (LGPD: títulos de documentos não são coletados)."})]})]})]}),(B.device_type==="SWITCH"||B.device_type==="ROUTER"||B.device_type==="ACCESS_POINT")&&r.jsxs($s,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Dp,{size:14})," Interfaces & Portas"]}),g.ports_total?r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:g.ports_up??0})," / ",g.ports_total," UP"]}):null]}),Array.isArray(g.ports)&&g.ports.length>0?r.jsx(Fb,{children:g.ports.map(A=>r.jsxs(Db,{$up:A.status==="UP",title:`${A.name} — ${A.status}${A.speed_mbps?` (${A.speed_mbps} Mbps)`:""}`,children:[r.jsxs("div",{className:"p-top",children:[r.jsxs("span",{children:["#",A.index]}),r.jsx("span",{className:"p-dot"})]}),r.jsx("span",{className:"p-name",children:A.name}),r.jsx("span",{className:"p-spd",children:A.status==="UP"?A.speed_mbps>=1e3?`${(A.speed_mbps/1e3).toFixed(0)} Gbps`:A.speed_mbps?`${A.speed_mbps} Mbps`:"UP":"DOWN"})]},`${A.index}-${A.name}`))}):r.jsx("span",{className:"sec-sub",children:g.snmp_ok?"Sem tabela IF-MIB retornada.":"Habilite SNMP v2c no equipamento para visualizar o mapa de portas UP/DOWN."})]}),B.device_type==="UPS"&&r.jsxs($s,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(As,{size:14})," Energia & Bateria (UPS-MIB)"]}),r.jsxs(Rm,{$bg:g.on_battery?"rgba(200,30,30,0.12)":"rgba(31,122,84,0.12)",$fg:g.on_battery?"#991B1B":"#166534",$dot:g.on_battery?"#C81E1E":"#1F7A54",children:[r.jsx("span",{className:"dot"}),g.on_battery?"Em bateria":"Rede elétrica"]})]}),r.jsxs(Am,{$color:g.battery_pct!==null&&g.battery_pct<=25?"#C81E1E":"#1F7A54",$crit:g.battery_pct!==null&&g.battery_pct<=25,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:"Carga da bateria"}),r.jsx("span",{className:"t-pct",children:g.battery_pct!==null&&g.battery_pct!==void 0?`${g.battery_pct}%`:"—"})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${g.battery_pct??0}%`}})})]}),r.jsxs(Tm,{children:[r.jsx("span",{className:"k",children:"Tensão entrada"}),r.jsx("span",{className:"v mono",children:g.input_voltage!==null&&g.input_voltage!==void 0?`${g.input_voltage} V`:"—"}),r.jsx("span",{className:"k",children:"Carga saída"}),r.jsx("span",{className:"v mono",children:g.output_load_pct!==null&&g.output_load_pct!==void 0?`${g.output_load_pct}%`:"—"})]})]}),Me.length>0&&r.jsxs($s,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(fo,{size:14})," Últimas ",Me.length," sondagens"]}),r.jsx("span",{className:"sec-sub",children:"Disponibilidade e latência"})]}),r.jsx(Bb,{children:Me.map((A,_e)=>{const Ve=A.health_status==="OFFLINE"||A.health_status==="CRITICAL",tt=A.health_status==="WARNING",Ht=Ve?100:Math.max(18,Math.min(100,Math.round((A.latency_ms||3)/Ft*100))),Ct=Ve?"#C81E1E":tt?"#D97706":"#1F7A54";return r.jsx("div",{className:"bar",style:{height:`${Ht}%`,background:Ct},title:`${A.health_status} · ${A.latency_ms!==null?`${A.latency_ms}ms`:"sem resposta"}`},A.id||_e)})})]}),M.length>0&&r.jsxs($s,{children:[r.jsx("div",{className:"sec-head",children:r.jsxs("span",{className:"sec-title",children:[r.jsx(po,{size:14})," Histórico de alertas (",M.length,")"]})}),M.slice(0,6).map(A=>r.jsxs(Ub,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"a-msg",children:A.message}),r.jsxs("div",{className:"a-meta",children:[A.status," · ",A.alert_type,A.acknowledged_by?` · Reconhecido por ${A.acknowledged_by}`:""]})]}),A.status==="OPEN"&&Oe&&r.jsxs(qn,{type:"button",onClick:()=>ae(A.id),children:[r.jsx(f1,{size:13})," Reconhecer"]})]},A.id))]}),r.jsxs($s,{children:[r.jsx("div",{className:"sec-head",children:r.jsx("span",{className:"sec-title",children:"Identidade e configuração"})}),r.jsxs(Tm,{children:[r.jsx("span",{className:"k",children:"Fabricante"}),r.jsx("span",{className:"v",children:B.vendor||"—"}),r.jsx("span",{className:"k",children:"Modelo"}),r.jsx("span",{className:"v",children:B.model||"—"}),r.jsx("span",{className:"k",children:"Hostname (DHCP)"}),r.jsx("span",{className:"v mono",children:B.hostname||B.sys_name||"—"}),r.jsx("span",{className:"k",children:"MAC Address"}),r.jsx("span",{className:"v mono",children:B.mac_address||"—"}),r.jsx("span",{className:"k",children:"Rastreio DHCP"}),r.jsx("span",{className:"v",children:B.hostname&&B.mac_address?"Automático (Hostname/DNS + MAC)":B.hostname?"Automático (Hostname/DNS)":B.mac_address?"Automático (MAC Address)":"IP fixo (MAC será capturado na 1ª sonda)"}),r.jsx("span",{className:"k",children:"Portas abertas"}),r.jsx("span",{className:"v mono",children:Array.isArray(g.open_ports)&&g.open_ports.length>0?g.open_ports.join(", "):"—"}),r.jsx("span",{className:"k",children:"sysDescr"}),r.jsx("span",{className:"v",children:B.sys_descr||"—"}),r.jsx("span",{className:"k",children:"Intervalo"}),r.jsxs("span",{className:"v mono",children:[B.poll_interval_sec,"s"]}),r.jsx("span",{className:"k",children:"Última sonda"}),r.jsx("span",{className:"v",children:B.last_checked_at?`${new Date(B.last_checked_at).toLocaleString("pt-BR")} (${B.last_probe_hostname||"sonda"})`:"Aguardando 1ª leitura"})]})]})]})]})]}),xe&&r.jsx(rv,{onClick:()=>!E&&T(null),children:r.jsxs(sv,{role:"dialog","aria-modal":"true","aria-label":"Gerenciar erro na fila de impressão",onClick:A=>A.stopPropagation(),children:[r.jsxs("div",{className:"qm-head",children:[r.jsxs("div",{children:[r.jsx("h3",{children:"Gerenciar fila de impressão"}),r.jsx("p",{className:"qm-sub",children:xe.printer_name||(B==null?void 0:B.name)||"Impressora"})]}),r.jsx(qn,{type:"button",style:{height:28,width:28,padding:0},disabled:E,onClick:()=>T(null),"aria-label":"Fechar modal",title:"Fechar",children:r.jsx(Rr,{size:14})})]}),r.jsxs("div",{className:"qm-info",children:[r.jsx("span",{className:"k",children:"Estação"}),r.jsx("span",{className:"v",children:xe.machine_hostname||"—"}),r.jsx("span",{className:"k",children:"Usuário"}),r.jsx("span",{className:"v",children:xe.user_name||"—"}),r.jsx("span",{className:"k",children:"Status"}),r.jsx("span",{className:"v",children:xe.job_status||"—"}),r.jsx("span",{className:"k",children:"Páginas"}),r.jsx("span",{className:"v",children:xe.pages_total>0?`${xe.pages_printed||0}/${xe.pages_total}`:"—"})]}),r.jsxs("p",{className:"qm-note",children:["A limpeza cancela o trabalho na fila do Windows ",r.jsx("strong",{children:"sem reiniciar o serviço Spooler"}),". Se o erro já foi resolvido localmente ou o computador está offline, você pode apenas excluir o alerta da fila no painel."]}),r.jsxs("div",{className:"qm-actions",children:[xe.machine_id&&r.jsxs(qn,{type:"button",$variant:"primary","data-queue-clear-no-restart":"true",disabled:E,onClick:()=>fe(xe),children:[r.jsx(ts,{size:13}),r.jsx("span",{children:E?"Enviando...":"Limpar fila (sem reiniciar Spooler)"})]}),xe.id&&r.jsxs(qn,{type:"button",$variant:"danger","data-queue-modal-dismiss":"true",disabled:E,onClick:()=>He(xe),children:[r.jsx($i,{size:13}),r.jsx("span",{children:"Excluir erro do painel"})]})]}),r.jsx("div",{className:"qm-foot",children:r.jsx(qn,{type:"button",disabled:E,onClick:()=>T(null),children:"Fechar"})})]})})]})}const Ei="__NO_NEIGHBORHOOD__",iv=["Ipojuca Centro","Nossa Senhora do Ó","Porto de Galinhas","Camela","Serrambi","Maracaípe","Rurópolis","Muro Alto","Cupe","Engenho Maranhão","Suape"],Mm={USF:"USF",POLICLINICA:"Policlínica",CAPS:"CAPS",UPA:"UPA",HOSPITAL:"Hospital",CEO:"CEO",SEDE:"Sede"};function Vo(e){return le(String((e==null?void 0:e.neighborhood)||"").trim())}function Ii(e){return Vo(e)||Ei}function yc(e){return e===Ei?"Sem bairro":e}function Pm(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}const av=qo`
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,lv=N.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  flex: 1 1 160px;

  @media (max-width: 767px) {
    flex: 1 1 110px;
  }
`,cv=N.button`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 32px;
  padding: 0 9px;
  max-width: min(410px, 100%);
  min-width: 140px;
  overflow: hidden;
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid
    ${({$open:e,$hasFilter:s,theme:i})=>e?i.colors.brandPrimary:s?"rgba(45, 106, 79, 0.34)":i.colors.borderStrong};
  background: ${({$open:e,theme:s})=>e?s.colors.bgSurfaceSubtle:s.colors.bgSurface};
  color: ${({theme:e})=>e.colors.textPrimary};
  font-size: 0.77rem;
  cursor: pointer;
  white-space: nowrap;
  transition:
    background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    background: ${({theme:e})=>e.colors.bgSurfaceHover};
    border-color: ${({$open:e,theme:s})=>e?s.colors.brandPrimary:"rgba(30, 36, 32, 0.28)"};
  }

  &:active {
    transform: scale(0.985);
  }

  &:focus-visible {
    outline: 2px solid ${({theme:e})=>e.colors.brandPrimary};
    outline-offset: 2px;
  }

  .p-bairro {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 0.72rem;
    font-weight: ${({$hasFilter:e})=>e?700:500};
    color: ${({$hasFilter:e,theme:s})=>e?s.colors.brandPrimary:s.colors.textSecondary};
    max-width: 124px;
    min-width: 48px;
    flex-shrink: 0;

    svg {
      flex-shrink: 0;
    }

    span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }

  .p-sep {
    width: 1px;
    height: 14px;
    background: ${({theme:e})=>e.colors.borderSubtle};
    flex-shrink: 0;
  }

  .p-unit {
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textPrimary};
    max-width: 195px;
    overflow: hidden;
    text-overflow: ellipsis;
    flex-shrink: 1;
    min-width: 0;
  }

  .p-cnt {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.69rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textSecondary};
    flex-shrink: 0;
  }

  .p-alert-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: ${({$dotColor:e})=>e||Ot.CRITICAL.accent};
    flex-shrink: 0;
  }

  .p-chev {
    display: inline-flex;
    align-items: center;
    color: ${({theme:e})=>e.colors.textSecondary};
    transform: rotate(${({$open:e})=>e?"180deg":"0deg"});
    transition: transform 160ms cubic-bezier(0.2, 0.8, 0.2, 1);
    flex-shrink: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    &:active {
      transform: none;
    }
    .p-chev {
      transition: none;
    }
  }

  @media (max-width: 1540px) {
    gap: 5px;
    padding: 0 8px;
    min-width: 150px;
    .p-bairro,
    .p-sep {
      display: none;
    }
    .p-unit {
      max-width: none;
      flex: 1;
      text-align: left;
    }
  }

  @media (max-width: 1023px) {
    height: 36px;
    padding: 0 10px;
    min-width: 0;
    width: 100%;
    max-width: 100%;
  }
`,dv=N.div`
  display: inline-flex;
  align-items: center;
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: ${({theme:e})=>e.radius.sm};
  background: ${({theme:e})=>e.colors.bgSurface};
  flex-shrink: 0;

  @media (max-width: 1540px) {
    display: none;
  }
  flex-shrink: 0;
`,Lm=N.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 30px;
  border: none;
  background: transparent;
  color: ${({theme:e})=>e.colors.textSecondary};
  cursor: pointer;
  transition:
    background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:first-child {
    border-right: 1px solid ${({theme:e})=>e.colors.borderSubtle};
    border-radius: 5px 0 0 5px;
  }

  &:last-child {
    border-radius: 0 5px 5px 0;
  }

  &:hover:not(:disabled) {
    background: ${({theme:e})=>e.colors.bgSurfaceHover};
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  &:active:not(:disabled) {
    transform: scale(0.985);
  }

  &:focus-visible {
    outline: 2px solid ${({theme:e})=>e.colors.brandPrimary};
    outline-offset: 2px;
    position: relative;
    z-index: 2;
  }

  &:disabled {
    opacity: 0.35;
    cursor: not-allowed;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    &:active:not(:disabled) {
      transform: none;
    }
  }
`,uv=N.div`
  position: absolute;
  top: calc(100% + 7px);
  left: 0;
  width: min(448px, calc(100vw - 32px));
  max-height: min(520px, calc(100dvh - 88px));
  background: ${({theme:e})=>e.colors.bgSurface};
  border: 1px solid ${({theme:e})=>e.colors.borderStrong};
  border-radius: ${({theme:e})=>e.radius.lg};
  box-shadow: ${({theme:e})=>e.shadows.lg};
  z-index: 90;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  pointer-events: auto;
  animation: ${av} 200ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (max-width: 767px) {
    position: fixed;
    top: 58px;
    left: 10px;
    right: 10px;
    width: auto;
    max-height: calc(100dvh - 134px);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,pv=N.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurface};

  .s-ico {
    color: ${({theme:e})=>e.colors.textSecondary};
    display: inline-flex;
    flex-shrink: 0;
  }

  input {
    flex: 1;
    min-width: 0;
    border: none;
    outline: none;
    background: transparent;
    color: ${({theme:e})=>e.colors.textPrimary};
    font-family: ${({theme:e})=>e.fonts.sans};
    font-size: 0.82rem;

    &::placeholder {
      color: ${({theme:e})=>e.colors.textSecondary};
      opacity: 0.85;
    }
  }
`,fv=N.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 5px;
  border: none;
  background: transparent;
  color: ${({theme:e})=>e.colors.textSecondary};
  cursor: pointer;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1), transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    background: ${({theme:e})=>e.colors.bgSurfaceHover};
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  &:active {
    transform: scale(0.985);
  }

  &:focus-visible {
    outline: 2px solid ${({theme:e})=>e.colors.brandPrimary};
    outline-offset: 2px;
  }
`,hv=N.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  max-height: 92px;
  overflow-y: auto;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
`,zm=N.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 24px;
  padding: 0 8px;
  border-radius: 5px;
  border: 1px solid
    ${({$active:e,theme:s})=>e?"rgba(45, 106, 79, 0.48)":s.colors.borderSubtle};
  background: ${({$active:e,theme:s})=>e?"rgba(45, 106, 79, 0.11)":s.colors.bgSurface};
  color: ${({$active:e,theme:s})=>e?s.colors.brandPrimary:s.colors.textSecondary};
  font-size: 0.72rem;
  font-weight: ${({$active:e})=>e?700:500};
  cursor: pointer;
  white-space: nowrap;
  transition:
    background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    background: ${({$active:e,theme:s})=>e?"rgba(45, 106, 79, 0.15)":s.colors.bgSurfaceHover};
    color: ${({$active:e,theme:s})=>e?s.colors.brandPrimary:s.colors.textPrimary};
  }

  &:active {
    transform: scale(0.985);
  }

  &:focus-visible {
    outline: 2px solid ${({theme:e})=>e.colors.brandPrimary};
    outline-offset: 2px;
  }

  .n-dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: ${Ot.CRITICAL.accent};
    flex-shrink: 0;
  }

  .n-cnt {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.67rem;
    font-weight: 600;
    color: ${({$active:e,theme:s})=>e?s.colors.brandPrimary:s.colors.textSecondary};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    &:active {
      transform: none;
    }
  }
`,mv=N.div`
  max-height: min(360px, 52vh);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
`,gv=N.div`
  position: sticky;
  top: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 12px 5px;
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  font-size: 0.69rem;
  font-weight: 700;
  color: ${({theme:e})=>e.colors.textSecondary};

  .g-left {
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }

  .g-cnt {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textSecondary};
  }
`,xv=N.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  min-height: 40px;
  padding: 7px 12px;
  border: none;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({$highlighted:e,$selected:s,theme:i})=>s?"rgba(45, 106, 79, 0.08)":e?i.colors.bgSurfaceHover:i.colors.bgSurface};
  color: ${({theme:e})=>e.colors.textPrimary};
  text-align: left;
  cursor: pointer;
  transition: background 120ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: ${({$selected:e,theme:s})=>e?"rgba(45, 106, 79, 0.12)":s.colors.bgSurfaceHover};
  }

  &:focus-visible {
    outline: 2px solid ${({theme:e})=>e.colors.brandPrimary};
    outline-offset: -2px;
  }

  .u-main {
    display: flex;
    flex-direction: column;
    min-width: 0;
    gap: 1px;
  }

  .u-title {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.8rem;
    font-weight: ${({$selected:e})=>e?700:600};
    color: ${({$selected:e,theme:s})=>e?s.colors.brandPrimary:s.colors.textPrimary};
    min-width: 0;
  }

  .u-name-txt {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .u-sub {
    font-size: 0.69rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    display: inline-flex;
    align-items: center;
    gap: 5px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .u-right {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    flex-shrink: 0;
  }

  .u-stat {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.68rem;
    font-weight: 700;
  }

  .u-stat-crit {
    color: ${Ot.CRITICAL.text};
  }

  .u-stat-off24 {
    color: ${Ot.OFFLINE_24H.text};
  }

  .u-stat-msg {
    color: ${Ba};
  }

  .u-pcs {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.71rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textSecondary};
    min-width: 44px;
    text-align: right;
  }

  .u-check {
    width: 14px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: ${({theme:e})=>e.colors.brandPrimary};
  }
`,yv=N.div`
  padding: 24px 16px;
  text-align: center;
  font-size: 0.79rem;
  color: ${({theme:e})=>e.colors.textSecondary};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;

  button {
    border: 1px solid ${({theme:e})=>e.colors.borderStrong};
    background: ${({theme:e})=>e.colors.bgSurface};
    color: ${({theme:e})=>e.colors.brandPrimary};
    font-size: 0.75rem;
    font-weight: 600;
    padding: 5px 10px;
    border-radius: 6px;
    cursor: pointer;
    transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1), transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

    &:hover {
      background: ${({theme:e})=>e.colors.bgSurfaceHover};
    }

    &:active {
      transform: scale(0.985);
    }

    &:focus-visible {
      outline: 2px solid ${({theme:e})=>e.colors.brandPrimary};
      outline-offset: 2px;
    }
  }
`,bv=N.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 12px;
  border-top: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  font-size: 0.68rem;
  color: ${({theme:e})=>e.colors.textSecondary};
  font-variant-numeric: tabular-nums;
`;function vv({units:e=[],selectedUnitId:s=null,neighborhoodFilter:i="ALL",onNeighborhoodFilterChange:l,onSelectUnit:u}){var pt,B,Me;const[f,m]=y.useState(!1),[v,w]=y.useState(""),[q,P]=y.useState(0),O=y.useRef(null),X=y.useRef(null),me=y.useMemo(()=>e.find(M=>Number(M.id)===Number(s))||e[0]||null,[e,s]),J=y.useMemo(()=>{var G,k;const M=new Map;for(const g of e){const W=Ii(g),de=M.get(W)||{key:W,label:yc(W),count:0,criticalCount:0,totalMachines:0};de.count+=1,de.criticalCount+=Number(((G=g.summary)==null?void 0:G.CRITICAL)||0),de.totalMachines+=Number(((k=g.summary)==null?void 0:k.total)||0),M.set(W,de)}return[...M.values()].sort((g,W)=>g.key===Ei?1:W.key===Ei?-1:g.label.localeCompare(W.label,"pt-BR"))},[e]),Z=y.useMemo(()=>i==="ALL"?"ALL":J.some(M=>M.key===i)?i:"ALL",[i,J]),L=y.useMemo(()=>Z==="ALL"?e:e.filter(M=>Ii(M)===Z),[e,Z]),Y=y.useMemo(()=>{const M=Pm(v.trim());return M?L.filter(G=>Pm(`${le(G.name)} ${G.code||""} ${Vo(G)} ${Mm[G.unit_type]||G.unit_type||""}`).includes(M)):L},[L,v]),E=y.useMemo(()=>{if(!(Z==="ALL"&&!v.trim()&&J.length>1))return[{key:"FLAT",label:null,items:Y}];const G=new Map;for(const k of Y){const g=Ii(k);G.has(g)||G.set(g,{key:g,label:yc(g),items:[]}),G.get(g).items.push(k)}return[...G.values()].sort((k,g)=>k.key===Ei?1:g.key===Ei?-1:k.label.localeCompare(g.label,"pt-BR"))},[Y,Z,v,J.length]),I=y.useMemo(()=>E.flatMap(M=>M.items),[E]);y.useEffect(()=>{if(!f)return;const M=G=>{O.current&&!O.current.contains(G.target)&&m(!1)};return document.addEventListener("mousedown",M),()=>document.removeEventListener("mousedown",M)},[f]),y.useEffect(()=>{const M=G=>{var k,g;if((G.ctrlKey||G.metaKey)&&G.key.toLowerCase()==="k"){const W=String(((k=document.activeElement)==null?void 0:k.tagName)||"").toLowerCase();if(!!((g=document.activeElement)!=null&&g.closest('[role="dialog"]'))&&(W==="input"||W==="textarea"||W==="select"))return;G.preventDefault(),m(ue=>!ue)}else G.key==="Escape"&&f&&m(!1)};return window.addEventListener("keydown",M),()=>window.removeEventListener("keydown",M)},[f]),y.useEffect(()=>{if(f){const M=I.findIndex(G=>Number(G.id)===Number(s));P(M>=0?M:0),setTimeout(()=>{var G;return(G=X.current)==null?void 0:G.focus()},20)}else w("")},[f]),y.useEffect(()=>{P(0)},[Z,v]);const V=M=>{M&&(u&&u(M.id),m(!1))},U=M=>{if(L.length<=1)return;const G=L.findIndex(g=>Number(g.id)===Number(s)),k=G<0?0:(G+M+L.length)%L.length;u&&u(L[k].id)},ge=M=>{if(M.key==="ArrowDown")M.preventDefault(),I.length>0&&P(G=>(G+1)%I.length);else if(M.key==="ArrowUp")M.preventDefault(),I.length>0&&P(G=>(G-1+I.length)%I.length);else if(M.key==="Enter"){M.preventDefault();const G=I[q];G&&V(G)}else M.key==="Escape"&&(M.preventDefault(),m(!1))},ee=Z!=="ALL"?yc(Z):Vo(me)||"Todas",xe=le((me==null?void 0:me.name)||"Selecionar unidade"),T=Number(((pt=me==null?void 0:me.summary)==null?void 0:pt.total)||0),We=Number(((B=me==null?void 0:me.summary)==null?void 0:B.CRITICAL)||0)>0,we=Number(((Me=me==null?void 0:me.summary)==null?void 0:Me.OFFLINE_24H)||0)>0,Oe=We?Ot.CRITICAL.accent:we?Ot.OFFLINE_24H.accent:null,ie=L.findIndex(M=>Number(M.id)===Number(s)),Fe=Z==="ALL"?"todas as unidades":`bairro ${yc(Z)}`;return r.jsxs(lv,{ref:O,"data-unit-picker":"root",children:[r.jsxs(cv,{type:"button","data-unit-picker":"trigger",$open:f,$hasFilter:Z!=="ALL",$dotColor:Oe,"aria-haspopup":"listbox","aria-expanded":f,title:`Unidade ativa: ${xe} · ${ee} (${T} estações) — Clique ou pressione Ctrl+K para filtrar por bairro`,onClick:()=>m(M=>!M),children:[r.jsxs("span",{className:"p-bairro",children:[r.jsx(Gc,{size:12}),r.jsx("span",{children:ee})]}),r.jsx("span",{className:"p-sep","aria-hidden":"true"}),r.jsx("span",{className:"p-unit",children:xe}),r.jsx("span",{className:"p-cnt",children:T}),Oe&&r.jsx("span",{className:"p-alert-dot","aria-hidden":"true"}),r.jsx("span",{className:"p-chev","aria-hidden":"true",children:r.jsx(Da,{size:13})})]}),L.length>1&&r.jsxs(dv,{"aria-label":"Alternar rapidamente entre unidades",children:[r.jsx(Lm,{type:"button","data-unit-picker":"prev",onClick:()=>U(-1),title:`Unidade anterior em ${Fe} (${ie>=0?`${ie+1}/${L.length}`:L.length})`,"aria-label":`Unidade anterior em ${Fe}`,children:r.jsx(Uc,{size:13})}),r.jsx(Lm,{type:"button","data-unit-picker":"next",onClick:()=>U(1),title:`Próxima unidade em ${Fe} (${ie>=0?`${ie+1}/${L.length}`:L.length})`,"aria-label":`Próxima unidade em ${Fe}`,children:r.jsx(bp,{size:13})})]}),f&&r.jsxs(uv,{role:"dialog","aria-label":"Selecionar unidade de saúde por bairro","data-unit-picker":"popover",children:[r.jsxs(pv,{children:[r.jsx("span",{className:"s-ico","aria-hidden":"true",children:r.jsx(Va,{size:14})}),r.jsx("input",{ref:X,type:"text","data-unit-picker":"search",placeholder:"Buscar unidade, sigla ou bairro...","aria-label":"Buscar unidade, sigla ou bairro",value:v,onChange:M=>w(M.target.value),onKeyDown:ge}),v&&r.jsx(fv,{type:"button",onClick:()=>w(""),title:"Limpar busca","aria-label":"Limpar busca",children:r.jsx(Rr,{size:13})})]}),r.jsxs(hv,{role:"tablist","aria-label":"Filtrar unidades por bairro",children:[r.jsxs(zm,{type:"button",role:"tab","aria-selected":Z==="ALL","data-neighborhood-chip":"ALL",$active:Z==="ALL",onClick:()=>l&&l("ALL"),children:[r.jsx("span",{children:"Todos"}),r.jsx("span",{className:"n-cnt",children:e.length})]}),J.map(M=>{const G=Z===M.key;return r.jsxs(zm,{type:"button",role:"tab","aria-selected":G,"data-neighborhood-chip":M.key,$active:G,onClick:()=>l&&l(G?"ALL":M.key),title:`${M.label}: ${M.count} ${M.count===1?"unidade":"unidades"} (${M.totalMachines} PCs)`,children:[M.criticalCount>0&&r.jsx("span",{className:"n-dot","aria-hidden":"true"}),r.jsx("span",{children:M.label}),r.jsx("span",{className:"n-cnt",children:M.count})]},M.key)})]}),r.jsx(mv,{role:"listbox","aria-label":"Lista de unidades de saúde",children:I.length===0?r.jsxs(yv,{children:[r.jsx("span",{children:"Nenhuma unidade encontrada para esse filtro."}),r.jsx("button",{type:"button",onClick:()=>{w(""),l&&l("ALL")},children:"Mostrar todas as unidades"})]}):E.map(M=>r.jsxs(ln.Fragment,{children:[M.label&&r.jsxs(gv,{children:[r.jsxs("span",{className:"g-left",children:[r.jsx(Gc,{size:11}),r.jsx("span",{children:M.label})]}),r.jsxs("span",{className:"g-cnt",children:[M.items.length," ",M.items.length===1?"unidade":"unidades"]})]}),M.items.map(G=>{var De,Ft,bt,Gt;const k=I.findIndex(Ye=>Number(Ye.id)===Number(G.id)),g=Number(G.id)===Number(s),W=k===q,de=le(G.name),ue=Vo(G),je=Mm[G.unit_type]||G.unit_type||"USF",Pe=Number(((De=G.summary)==null?void 0:De.total)||0),ae=Number(((Ft=G.summary)==null?void 0:Ft.CRITICAL)||0),fe=Number(((bt=G.summary)==null?void 0:bt.OFFLINE_24H)||0),He=Number(((Gt=G.summary)==null?void 0:Gt.pending_messages)||0);return r.jsxs(xv,{type:"button",role:"option","aria-selected":g,"data-unit-option":G.id,$selected:g,$highlighted:W,onMouseEnter:()=>P(k),onClick:()=>V(G),children:[r.jsxs("div",{className:"u-main",children:[r.jsx("div",{className:"u-title",children:r.jsx("span",{className:"u-name-txt",children:de})}),r.jsxs("div",{className:"u-sub",children:[r.jsx("span",{children:je}),G.code&&r.jsxs("span",{children:["· ",G.code]}),!M.label&&ue&&r.jsxs("span",{children:["· ",ue]})]})]}),r.jsxs("div",{className:"u-right",children:[ae>0&&r.jsxs("span",{className:"u-stat u-stat-crit",title:`${ae} em estado crítico`,children:["● ",ae]}),fe>0&&r.jsxs("span",{className:"u-stat u-stat-off24",title:`${fe} offline há mais de 24h`,children:[r.jsx(fo,{size:10}),fe]}),He>0&&r.jsxs("span",{className:"u-stat u-stat-msg",title:`${He} mensagem(ns) pendente(s)`,children:[r.jsx(Ho,{size:10}),He]}),r.jsxs("span",{className:"u-pcs",children:[Pe," ",Pe===1?"PC":"PCs"]}),r.jsx("span",{className:"u-check","aria-hidden":"true",children:g&&r.jsx(mr,{size:13,strokeWidth:2.4})})]})]},G.id)})]},M.key))}),r.jsxs(bv,{children:[r.jsxs("span",{children:[I.length," de ",e.length," ",e.length===1?"unidade":"unidades"," · ",J.length," ",J.length===1?"bairro":"bairros"]}),r.jsx("span",{children:"↑↓ navegar · Enter abrir · Esc"})]})]})]})}const wv=[{value:"USF",label:"USF — Unidade de Saúde da Família"},{value:"POLICLINICA",label:"Policlínica Municipal"},{value:"CAPS",label:"CAPS — Centro de Atenção Psicossocial"},{value:"UPA",label:"UPA — Unidade de Pronto Atendimento"},{value:"HOSPITAL",label:"Hospital Municipal"},{value:"CEO",label:"CEO — Centro de Especialidades"},{value:"SEDE",label:"Sede Administrativa / Central TI"}],Ku=[{value:"LOBBY",group:"CORP",label:"Recepção Empresarial",desc:"Balcão corporativo, sofá lounge e TV"},{value:"OPEN",group:"CORP",label:"Escritório Corporativo",desc:"Ilhas de trabalho, vidro e multifuncional"},{value:"EXEC",group:"CORP",label:"Gabinete / Diretoria",desc:"Mesa executiva em L, lounge e credenza"},{value:"MEET",group:"CORP",label:"Sala de Reuniões",desc:'Mesa de conferência, TV 75" e café'},{value:"TI",group:"CORP",label:"Sala Técnica / TI",desc:"Rack de servidores 42U e piso técnico"},{value:"REC",group:"CLINIC",label:"Recepção Clínica",desc:"Balcão em L, longarina e triagem"},{value:"CONS",group:"CLINIC",label:"Consultório",desc:"Maca clínica, pia e biombo"},{value:"FARM",group:"CLINIC",label:"Farmácia / Vacina",desc:"Estantes médicas e câmara fria"},{value:"ADM",group:"CLINIC",label:"Admin / Enfermagem",desc:"Coordenação e apoio assistencial"}],Sv=[{value:1,label:"1º Andar (Térreo)"},{value:2,label:"2º Andar"},{value:3,label:"3º Andar"}];function Om(e,s="SETOR"){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9\s-]/g," ").trim().replace(/\s+/g,"-").replace(/-+/g,"-").slice(0,16)||s}function Fm(e,s=""){const i=String((e==null?void 0:e.room_theme)||"").trim().toUpperCase();if(["REC","CONS","FARM","ADM","TI","LOBBY","OPEN","EXEC","MEET"].includes(i))return i;const l=`${(e==null?void 0:e.code)||""} ${(e==null?void 0:e.name)||""}`.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();return l.includes("GABINET")||l.includes("DIRET")||l.includes("SECRET")?"EXEC":l.includes("REUNI")||l.includes("CONFER")||l.includes("AUDIT")?"MEET":l.includes("LOBBY")||l.includes("HALL")||l.includes("PROTOCOL")?"LOBBY":l.includes("TI")||l.includes("CPD")||(e==null?void 0:e.id)===8?"TI":String(s||"").toUpperCase()==="SEDE"?"OPEN":l.includes("REC")||l.includes("ACOLH")||(e==null?void 0:e.id)===1?"REC":l.includes("CONS")||l.includes("MED")||l.includes("PSI")||(e==null?void 0:e.id)===2?"CONS":l.includes("FAR")||l.includes("VAC")||l.includes("LAB")||(e==null?void 0:e.id)===3?"FARM":"ADM"}const jv=N.div`
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(36, 41, 37, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
`,Nv=N.div`
  width: 100%;
  max-width: 560px;
  max-height: 90vh;
  background: ${({theme:e})=>e.colors.bgSurface};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: ${({theme:e})=>e.radius.lg};
  box-shadow: ${({theme:e})=>e.shadows.lg};
  display: flex;
  flex-direction: column;
  overflow: hidden;
  font-family: ${({theme:e})=>e.fonts.sans};
`,kv=N.div`
  padding: 16px 20px 12px;
  border-bottom: 1px solid #e4e8e3;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;

  .m-kicker {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.66rem;
    font-weight: 700;
    color: #52796b;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  .m-title {
    font-size: 1.05rem;
    font-weight: 700;
    color: #242925;
    margin-top: 2px;
  }
`,_v=N.button`
  background: #f4f5f2;
  border: 1px solid #e4e8e3;
  color: #737b75;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    color: #242925;
    background: #ecefeb;
  }
`,Dm=N.div`
  display: flex;
  gap: 6px;
  padding: 10px 20px 0;
  background: #f8faf8;
  border-bottom: 1px solid #e4e8e3;
  flex-wrap: wrap;
`,wi=N.button`
  padding: 7px 12px;
  border: 1px solid ${({$active:e,$danger:s})=>e?s?"#DC2626":"#52796B":"transparent"};
  border-bottom: none;
  border-radius: 6px 6px 0 0;
  background: ${({$active:e})=>e?"#FFFFFF":"transparent"};
  color: ${({$active:e,$danger:s})=>s?"#DC2626":e?"#242925":"#737B75"};
  font-size: 0.72rem;
  font-weight: 700;
  cursor: pointer;
  margin-bottom: -1px;

  &:hover {
    color: ${({$danger:e})=>e?"#B91C1C":"#242925"};
  }
`,Ev=N.form`
  padding: 16px 20px 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 13px;
`,Si=N.div`
  display: grid;
  grid-template-columns: ${({$cols:e})=>e||"1fr"};
  gap: 10px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`,Mn=N.div`
  display: flex;
  flex-direction: column;
  gap: 5px;

  label {
    font-size: 0.7rem;
    font-weight: 700;
    color: #4a524c;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .hint {
    font-weight: 500;
    color: #737b75;
    font-size: 0.64rem;
  }

  input,
  select {
    width: 100%;
    padding: 8px 10px;
    border-radius: 6px;
    border: 1px solid #cbd3cb;
    background: #ffffff;
    color: #242925;
    font-family: ${({theme:e})=>e.fonts.sans};
    font-size: 0.78rem;
    outline: none;

    &:focus {
      border-color: #52796b;
      box-shadow: 0 0 0 2px rgba(82, 121, 107, 0.14);
    }
  }
`,Cv=N.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;

  @media (max-width: 540px) {
    grid-template-columns: repeat(2, 1fr);
  }
`,$v=N.button`
  padding: 8px 6px;
  border-radius: 7px;
  border: 1px solid ${({$selected:e})=>e?"#52796B":"#E4E8E3"};
  background: ${({$selected:e})=>e?"rgba(82, 121, 107, 0.10)":"#F8FAF8"};
  cursor: pointer;
  text-align: left;
  transition: all 0.14s ease;

  &:hover {
    border-color: #52796b;
  }

  .t-code {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.62rem;
    font-weight: 700;
    color: #52796b;
  }

  .t-name {
    font-size: 0.69rem;
    font-weight: 700;
    color: #242925;
    margin-top: 2px;
  }

  .t-desc {
    font-size: 0.59rem;
    color: #737b75;
    line-height: 1.25;
    margin-top: 3px;
  }
`,Yu=N.label`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 11px;
  border-radius: 7px;
  border: 1px solid #e4e8e3;
  background: #f8faf8;
  font-size: 0.74rem;
  font-weight: 600;
  color: #242925;
  cursor: pointer;

  input {
    accent-color: #52796b;
    width: 15px;
    height: 15px;
  }
`,Iv=N.div`
  border: 1px solid #e4e8e3;
  border-radius: 7px;
  padding: 10px 12px;
  background: #f8faf8;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Rv=N.button`
  align-self: flex-start;
  background: none;
  border: none;
  padding: 0;
  color: #52796b;
  font-size: 0.7rem;
  font-weight: 700;
  cursor: pointer;
  text-decoration: underline;
`,Ma=N.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:e})=>e==="danger"?"rgba(220, 38, 38, 0.08)":"rgba(217, 119, 6, 0.1)"};
  border: 1px solid
    ${({$tone:e})=>e==="danger"?"rgba(220, 38, 38, 0.35)":"rgba(217, 119, 6, 0.35)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":"#92400E"};
`,Av=N.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 6px;
  border-top: 1px solid #e4e8e3;
`,Bm=N.button`
  height: 36px;
  padding: 0 16px;
  border-radius: 7px;
  font-family: ${({theme:e})=>e.fonts.sans};
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid
    ${({$variant:e,theme:s})=>e==="primary"?s.colors.brandPrimary:e==="danger"?s.colors.status.CRITICAL:s.colors.borderStrong};
  background: ${({$variant:e,theme:s})=>e==="primary"?s.colors.brandPrimary:e==="danger"?s.colors.status.CRITICAL:s.colors.bgSurface};
  color: ${({$variant:e,theme:s})=>e==="primary"||e==="danger"?"#FFFFFF":s.colors.textPrimary};
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover:not(:disabled) {
    filter: brightness(0.95);
    transform: translateY(-1px);
  }

  &:active:not(:disabled) {
    transform: scale(0.985);
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`;function Tv({isOpen:e,initialMode:s="CREATE_UNIT",units:i=[],activeUnit:l=null,targetSector:u=null,machines:f=[],onClose:m,onCreateUnit:v,onUpdateUnit:w,onDeleteUnit:q,onCreateSector:P,onUpdateSector:O,onDeleteSector:X,onApplyCorporateTemplate:me=null,onReorganizeUnitLayout:J=null,defaultFloorLevel:Z=1}){var nt;const[L,Y]=y.useState(s),[E,I]=y.useState(!1),[V,U]=y.useState(""),[ge,ee]=y.useState(""),[xe,T]=y.useState(""),[We,we]=y.useState(!1),[Oe,ie]=y.useState("USF"),[Fe,pt]=y.useState(""),[B,Me]=y.useState(""),[M,G]=y.useState(!0),[k,g]=y.useState(""),W=y.useMemo(()=>{const Q=new Set(iv);for(const qe of i){const wt=Vo(qe);wt&&Q.add(wt)}return[...Q].sort((qe,wt)=>qe.localeCompare(wt,"pt-BR"))},[i]),[de,ue]=y.useState(""),[je,Pe]=y.useState(""),[ae,fe]=y.useState(!1),[He,De]=y.useState("CONS"),[Ft,bt]=y.useState(1),[Gt,Ye]=y.useState(!0),[Ke,Je]=y.useState(!0),[Ue,Zt]=y.useState(!1),[wn,vt]=y.useState(""),[jt,mn]=y.useState(""),[rt,A]=y.useState("9"),[_e,Ve]=y.useState("5"),[tt,Ht]=y.useState(""),Ct=y.useMemo(()=>qc(i.filter(Q=>Number(Q.id)!==Number(l==null?void 0:l.id)),Q=>Q.name),[i,l]),ht=y.useMemo(()=>qc(((l==null?void 0:l.sectors)||[]).filter(Q=>Number(Q.id)!==Number(u==null?void 0:u.id)),Q=>Q.name),[l,u]),lt=y.useMemo(()=>u?f.filter(Q=>Number(Q.sector_id)===Number(u.id)).length:0,[f,u]),qt=Number(((nt=l==null?void 0:l.summary)==null?void 0:nt.total)??f.length??0),Ut=l==null?void 0:l.id,en=u==null?void 0:u.id;if(y.useEffect(()=>{var Q,qe;e&&(Y(s),U(""),I(!1),s==="CREATE_UNIT"?(ee(""),T(""),we(!1),ie("USF"),pt(""),Me(""),G(!0)):s==="EDIT_UNIT"&&l?(ee(le(l.name||"")),T(l.code||""),we(!0),ie(l.unit_type||"USF"),pt(Vo(l)),Me(le(l.address||""))):s==="DELETE_UNIT"?g((Q=Ct[0])!=null&&Q.id?String(Ct[0].id):""):s==="CREATE_SECTOR"?(ue(""),Pe(""),fe(!1),De((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),bt(Math.max(1,Number(Z||1))),Ye(!0),Je(!0),Zt(!1),vt(""),mn(""),A((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),Ve((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):s==="EDIT_SECTOR"&&u?(ue(le(u.name||"")),Pe(u.code||""),fe(!0),De(Fm(u,l==null?void 0:l.unit_type)),bt(Math.max(1,Number(u.floor_level||1))),Ye(!1),Zt(!1),vt(String(u.bounds_x??0)),mn(String(u.bounds_z??0)),A(String(u.width_3d??9)),Ve(String(u.depth_3d??5))):s==="DELETE_SECTOR"&&Ht((qe=ht[0])!=null&&qe.id?String(ht[0].id):""))},[e,s,Ut,en]),!e)return null;const ot=Q=>{var qe,wt;U(""),Y(Q),Q==="CREATE_UNIT"?(ee(""),T(""),we(!1),ie("USF"),pt(""),Me(""),G(!0)):Q==="EDIT_UNIT"&&l?(ee(le(l.name||"")),T(l.code||""),we(!0),ie(l.unit_type||"USF"),pt(Vo(l)),Me(le(l.address||""))):Q==="DELETE_UNIT"?g((qe=Ct[0])!=null&&qe.id?String(Ct[0].id):""):Q==="CREATE_SECTOR"?(ue(""),Pe(""),fe(!1),De((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),bt(Math.max(1,Number(Z||1))),Ye(!0),Je(!0),Zt(!1),vt(""),mn(""),A((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),Ve((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):Q==="EDIT_SECTOR"&&u?(ue(le(u.name||"")),Pe(u.code||""),fe(!0),De(Fm(u,l==null?void 0:l.unit_type)),bt(Math.max(1,Number(u.floor_level||1))),Ye(!1),Zt(!1),vt(String(u.bounds_x??0)),mn(String(u.bounds_z??0)),A(String(u.width_3d??9)),Ve(String(u.depth_3d??5))):Q==="DELETE_SECTOR"&&Ht((wt=ht[0])!=null&&wt.id?String(ht[0].id):"")},Dt=async Q=>{Q.preventDefault(),U(""),I(!0);try{L==="CREATE_UNIT"?await v({name:ge,code:xe,unit_type:Oe,neighborhood:Fe,address:B,create_default_sectors:M,corporate_template:Oe==="SEDE"?M:!1}):L==="EDIT_UNIT"&&l?await w(l.id,{name:ge,code:xe,unit_type:Oe,neighborhood:Fe,address:B}):L==="DELETE_UNIT"&&l?await q(l.id,{target_unit_id:k?Number(k):void 0}):L==="CREATE_SECTOR"&&l?await P(l.id,{name:de,code:je,room_theme:He,floor_level:Number(Ft||1),auto_size:Ke,...Ke?{}:{width_3d:Number(rt||9),depth_3d:Number(_e||5)},...Gt?{}:{bounds_x:wn===""?void 0:Number(wn),bounds_z:jt===""?void 0:Number(jt)}}):L==="EDIT_SECTOR"&&u?await O(u.id,{name:de,code:je,room_theme:He,floor_level:Number(Ft||1),width_3d:Number(rt||9),depth_3d:Number(_e||5),bounds_x:wn===""?void 0:Number(wn),bounds_z:jt===""?void 0:Number(jt)}):L==="DELETE_SECTOR"&&u&&await X(u.id,{target_sector_id:tt?Number(tt):void 0}),m()}catch(qe){U((qe==null?void 0:qe.message)||"Não foi possível concluir a operação.")}finally{I(!1)}},Kn=L==="EDIT_SECTOR"||L==="DELETE_SECTOR",Mr={CREATE_UNIT:"Cadastrar Nova Unidade de Saúde",EDIT_UNIT:`Editar Unidade — ${le((l==null?void 0:l.name)||"")}`,DELETE_UNIT:`Excluir Unidade — ${le((l==null?void 0:l.name)||"")}`,CREATE_SECTOR:`Novo Setor em ${le((l==null?void 0:l.name)||"Unidade")}`,EDIT_SECTOR:`Editar Setor — ${le((u==null?void 0:u.name)||"")}`,DELETE_SECTOR:`Excluir Setor — ${le((u==null?void 0:u.name)||"")}`}[L];return r.jsx(jv,{onClick:()=>!E&&m(),children:r.jsxs(Nv,{onClick:Q=>Q.stopPropagation(),role:"dialog","aria-modal":"true",children:[r.jsxs(kv,{children:[r.jsxs("div",{children:[r.jsxs("div",{className:"m-kicker",children:["ESTRUTURA DA REDE // ",l?le(l.code):"RMM"]}),r.jsx("div",{className:"m-title",children:Mr})]}),r.jsx(_v,{type:"button",onClick:()=>!E&&m(),title:"Fechar",children:"✕"})]}),Kn?r.jsxs(Dm,{children:[r.jsx(wi,{type:"button",$active:L==="EDIT_SECTOR",onClick:()=>ot("EDIT_SECTOR"),children:"Editar Setor"}),r.jsx(wi,{type:"button",$danger:!0,$active:L==="DELETE_SECTOR",onClick:()=>ot("DELETE_SECTOR"),children:"Excluir Setor"})]}):r.jsxs(Dm,{children:[r.jsx(wi,{type:"button",$active:L==="CREATE_UNIT",onClick:()=>ot("CREATE_UNIT"),children:"+ Nova Unidade"}),l&&r.jsxs(r.Fragment,{children:[r.jsx(wi,{type:"button",$active:L==="CREATE_SECTOR",onClick:()=>ot("CREATE_SECTOR"),children:"+ Novo Setor"}),r.jsx(wi,{type:"button",$active:L==="EDIT_UNIT",onClick:()=>ot("EDIT_UNIT"),children:"Editar Unidade"}),r.jsx(wi,{type:"button",$danger:!0,$active:L==="DELETE_UNIT",onClick:()=>ot("DELETE_UNIT"),children:"Excluir Unidade"})]})]}),r.jsxs(Ev,{onSubmit:Dt,children:[V&&r.jsx(Ma,{$tone:"danger",children:V}),(L==="CREATE_UNIT"||L==="EDIT_UNIT")&&r.jsxs(r.Fragment,{children:[r.jsxs(Si,{$cols:"2fr 1fr",children:[r.jsxs(Mn,{children:[r.jsx("label",{children:"Nome da Unidade de Saúde *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: USF Camela / UPA Ipojuca",value:ge,onChange:Q=>{const qe=Q.target.value;ee(qe),!We&&L==="CREATE_UNIT"&&T(Om(qe,"UNI"))}})]}),r.jsxs(Mn,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única"})]}),r.jsx("input",{type:"text",placeholder:"Ex: USF-CAM",value:xe,onChange:Q=>{we(!0),T(Q.target.value.toUpperCase())}})]})]}),r.jsxs(Si,{$cols:"1fr 1fr",children:[r.jsxs(Mn,{children:[r.jsx("label",{children:"Tipo de Estabelecimento"}),r.jsx("select",{value:Oe,onChange:Q=>ie(Q.target.value),children:wv.map(Q=>r.jsx("option",{value:Q.value,children:Q.label},Q.value))})]}),r.jsxs(Mn,{children:[r.jsxs("label",{children:["Bairro / Distrito",r.jsx("span",{className:"hint",children:"Filtro da navbar"})]}),r.jsx("input",{type:"text",list:"rmm-ipojuca-neighborhoods",placeholder:"Ex: Camela, Nossa Senhora do Ó...",value:Fe,onChange:Q=>pt(Q.target.value)}),r.jsx("datalist",{id:"rmm-ipojuca-neighborhoods",children:W.map(Q=>r.jsx("option",{value:Q},Q))})]})]}),r.jsxs(Mn,{children:[r.jsx("label",{children:"Endereço / Referência"}),r.jsx("input",{type:"text",placeholder:"Ex: Av. Principal, próximo à praça central",value:B,onChange:Q=>Me(Q.target.value)})]}),L==="CREATE_UNIT"&&r.jsxs(Yu,{children:[r.jsx("input",{type:"checkbox",checked:M,onChange:Q=>G(Q.target.checked)}),r.jsx("span",{children:Oe==="SEDE"?"Gerar planta empresarial pronta (2 andares · 8 salas corporativas: Recepção, Regulação, Vigilância, TI, Gabinete, Reuniões, Financeiro e RH)":"Criar planta inicial com 4 setores padrão (Recepção, Consultório, Farmácia e Adm)"})]}),L==="EDIT_UNIT"&&l&&me&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(45, 106, 79, 0.25)",background:"rgba(45, 106, 79, 0.05)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Edifício Empresarial (2 andares):"})," configura esta unidade como"," ",r.jsx("code",{children:"SEDE"})," e adiciona salas corporativas no 1º e 2º andar preservando setores que já possuem PCs."]}),r.jsx("button",{type:"button",disabled:E,onClick:async()=>{I(!0),U("");try{await me(l.id),m()}catch(Q){U((Q==null?void 0:Q.message)||"Falha ao aplicar planta empresarial.")}finally{I(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #2D6A4F",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Aplicar planta 2 andares"})]}),L==="EDIT_UNIT"&&l&&(l.sectors||[]).length>=2&&J&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(51, 65, 85, 0.22)",background:"rgba(51, 65, 85, 0.04)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Balancear corredores da planta:"})," redistribui automaticamente as"," ",(l.sectors||[]).length," salas em corredores simétricos (com galeria de ligação em 1ª Pessoa), preservando todos os computadores e nomes."]}),r.jsx("button",{type:"button",disabled:E,"data-modal-reorganize":"true",onClick:async()=>{I(!0),U("");try{await J(l.id),m()}catch(Q){U((Q==null?void 0:Q.message)||"Falha ao reorganizar corredores da planta.")}finally{I(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #334155",background:"#FFFFFF",color:"#242925",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Reorganizar corredores"})]})]}),L==="DELETE_UNIT"&&l&&r.jsxs(r.Fragment,{children:[Ct.length===0?r.jsxs(Ma,{$tone:"danger",children:["Esta é a única unidade ativa no painel. Crie outra unidade antes de excluir"," ",r.jsx("strong",{children:le(l.name)}),"."]}):r.jsxs(Ma,{$tone:"warning",children:["A unidade ",r.jsx("strong",{children:le(l.name)})," possui"," ",r.jsxs("strong",{children:[(l.sectors||[]).length," setor(es)"]})," e"," ",r.jsxs("strong",{children:[qt," computador(es)"]})," vinculados. Esta ação remove permanentemente a unidade e todos os seus setores."]}),Ct.length>0&&qt>0&&r.jsxs(Mn,{children:[r.jsx("label",{children:"Realocar computadores existentes para qual unidade?"}),r.jsx("select",{value:k,onChange:Q=>g(Q.target.value),required:!0,children:Ct.map(Q=>r.jsxs("option",{value:Q.id,children:["[",Q.code,"] ",le(Q.name)]},Q.id))})]})]}),(L==="CREATE_SECTOR"||L==="EDIT_SECTOR")&&r.jsxs(r.Fragment,{children:[r.jsxs(Si,{$cols:"2fr 1fr",children:[r.jsxs(Mn,{children:[r.jsx("label",{children:"Nome do Setor *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: Sala de Vacina, Consultório 02, CPD",value:de,onChange:Q=>{const qe=Q.target.value;ue(qe),!ae&&L==="CREATE_SECTOR"&&Pe(Om(qe,"SETOR"))}})]}),r.jsxs(Mn,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única na unidade"})]}),r.jsx("input",{type:"text",placeholder:"Ex: VAC-01",value:je,onChange:Q=>{fe(!0),Pe(Q.target.value.toUpperCase())}})]})]}),r.jsx(Si,{$cols:"1fr",children:r.jsxs(Mn,{children:[r.jsxs("label",{children:["Pavimento (Andar)",r.jsx("span",{className:"hint",children:"Permite prédios empresariais de 2+ andares"})]}),r.jsx("select",{value:Ft,onChange:Q=>bt(Number(Q.target.value)),children:Sv.map(Q=>r.jsx("option",{value:Q.value,children:Q.label},Q.value))})]})}),r.jsxs(Mn,{children:[r.jsxs("label",{children:["Estilo do Ambiente & Mobiliário 3D",r.jsx("span",{className:"hint",children:"Salas empresariais ou clínicas"})]}),r.jsx(Cv,{children:((l==null?void 0:l.unit_type)==="SEDE"?Ku:[...Ku.filter(Q=>Q.group==="CLINIC"),...Ku.filter(Q=>Q.group==="CORP")]).map(Q=>r.jsxs($v,{type:"button",$selected:He===Q.value,onClick:()=>De(Q.value),children:[r.jsx("div",{className:"t-code",children:Q.value}),r.jsx("div",{className:"t-name",children:Q.label}),r.jsx("div",{className:"t-desc",children:Q.desc})]},Q.value))})]}),r.jsx(Rv,{type:"button",onClick:()=>Zt(Q=>!Q),children:Ue?"▾ Ocultar layout e medidas 3D":"▸ Layout e medidas 3D (Avançado)"}),Ue&&r.jsxs(Iv,{children:[L==="CREATE_SECTOR"&&r.jsxs(Yu,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:Gt,onChange:Q=>Ye(Q.target.checked)}),r.jsx("span",{children:"Posicionar automaticamente no próximo espaço livre da planta (sem colisão)"})]}),L==="CREATE_SECTOR"&&r.jsxs(Yu,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:Ke,onChange:Q=>Je(Q.target.checked)}),r.jsx("span",{children:"Tamanho automático — a sala assume a medida predominante da unidade e encaixa na malha existente"})]}),r.jsxs(Si,{$cols:"repeat(2, 1fr)",children:[r.jsxs(Mn,{children:[r.jsx("label",{children:"Largura da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"4",max:"24",value:rt,disabled:L==="CREATE_SECTOR"&&Ke,onChange:Q=>A(Q.target.value)})]}),r.jsxs(Mn,{children:[r.jsx("label",{children:"Profundidade da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"3.5",max:"16",value:_e,disabled:L==="CREATE_SECTOR"&&Ke,onChange:Q=>Ve(Q.target.value)})]})]}),(!Gt||L==="EDIT_SECTOR")&&r.jsxs(Si,{$cols:"repeat(2, 1fr)",children:[r.jsxs(Mn,{children:[r.jsx("label",{children:"Posição X Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:wn,placeholder:"-4.5, 4.5, 13.5...",onChange:Q=>vt(Q.target.value)})]}),r.jsxs(Mn,{children:[r.jsx("label",{children:"Posição Z Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:jt,placeholder:"-3.5 (Norte) ou 3.5 (Sul)",onChange:Q=>mn(Q.target.value)})]})]})]})]}),L==="DELETE_SECTOR"&&u&&r.jsxs(r.Fragment,{children:[ht.length===0&&lt>0?r.jsxs(Ma,{$tone:"danger",children:["O setor ",r.jsx("strong",{children:le(u.name)})," é o único setor desta unidade e contém ",r.jsxs("strong",{children:[lt," computador(es)"]}),". Crie outro setor antes de excluí-lo para permitir a transferência."]}):r.jsxs(Ma,{$tone:"warning",children:["Confirma a exclusão do setor"," ",r.jsx("strong",{children:le(u.name)})," (",u.code,") da unidade ",r.jsx("strong",{children:le((l==null?void 0:l.name)||"")}),"?",lt>0?` Os ${lt} computador(es) alocados serão transferidos para o setor selecionado abaixo.`:" Este setor não possui computadores alocados."]}),ht.length>0&&lt>0&&r.jsxs(Mn,{children:[r.jsx("label",{children:"Transferir computadores deste setor para:"}),r.jsx("select",{value:tt,onChange:Q=>Ht(Q.target.value),required:!0,children:ht.map(Q=>r.jsxs("option",{value:Q.id,children:["[",Q.code,"] ",le(Q.name)]},Q.id))})]})]}),r.jsxs(Av,{children:[r.jsx(Bm,{type:"button",onClick:()=>!E&&m(),disabled:E,children:"Cancelar"}),r.jsx(Bm,{type:"submit",$variant:L==="DELETE_UNIT"||L==="DELETE_SECTOR"?"danger":"primary",disabled:E||L==="DELETE_UNIT"&&Ct.length===0||L==="DELETE_SECTOR"&&ht.length===0&&lt>0,children:E?"Processando...":L==="CREATE_UNIT"?"Criar Unidade":L==="EDIT_UNIT"?"Salvar Unidade":L==="DELETE_UNIT"?"Confirmar Exclusão da Unidade":L==="CREATE_SECTOR"?"Criar Setor 3D":L==="EDIT_SECTOR"?"Salvar Setor":"Confirmar Exclusão do Setor"})]})]})]})})}const bc=.38,Hm=.35,Ug=1.24,Mv=.18,Pv=3.25;function Ar(e){const s=Math.round(Number((e==null?void 0:e.floor_level)||1));return!Number.isFinite(s)||s<1?1:Math.min(5,s)}function Wg(e=1){return(Math.max(1,Math.round(Number(e||1))||1)-1)*Pv}function ji(e=[]){const s=new Set;for(const i of e)s.add(Ar(i));return s.size===0?[1]:Array.from(s).sort((i,l)=>i-l)}function Vg(e){const s=Number(e.bounds_x||0),i=Number(e.bounds_z||0),l=Number(e.width_3d||9),u=Number(e.depth_3d||5),f=l/2,m=u/2,v=Ar(e);return{id:Number(e.id),name:e.name||e.code||`Setor ${e.id}`,roomTheme:String(e.room_theme||"").trim().toUpperCase(),floorLevel:v,floorY:Wg(v),bx:s,bz:i,w:l,d:u,hw:f,hd:m,x0:s-f,x1:s+f,z0:i-m,z1:i+m}}function Ha(e,s,i,l){return Math.min(s,l)-Math.max(e,i)}function Qu(e,s,i=[]){const l=i.map(([m,v])=>[Math.max(e,m),Math.min(s,v)]).filter(([m,v])=>v-m>.04).sort((m,v)=>m[0]-v[0]),u=[];let f=e;for(const[m,v]of l)m-f>.04&&u.push([f,m]),f=Math.max(f,v);return s-f>.04&&u.push([f,s]),u}function Gg(e=[],s=1){var Y;if(!e.length)return{boxes:[],neighborsBySector:new Map,horizontalBands:[],transversalBands:[],corridorBands:[],doors:[],doorBySector:new Map,hasLayoutWarning:!1,layoutWarningReason:""};const i=e.map(Vg),l=((Y=i[0])==null?void 0:Y.floorLevel)||Number(s||1),u=new Map;for(const E of i){let I=!1,V=!1,U=!1,ge=!1;for(const ee of i)ee.id!==E.id&&(Ha(E.x0,E.x1,ee.x0,ee.x1)>Hm&&(Math.abs(ee.z1-E.z0)<bc&&(I=!0),Math.abs(ee.z0-E.z1)<bc&&(V=!0)),Ha(E.z0,E.z1,ee.z0,ee.z1)>Hm&&(Math.abs(ee.x1-E.x0)<bc&&(U=!0),Math.abs(ee.x0-E.x1)<bc&&(ge=!0)));u.set(E.id,{north:I,south:V,west:U,east:ge})}const f=[...i].sort((E,I)=>E.bz-I.bz||E.bx-I.bx),m=[];for(const E of f){let I=m.find(V=>Math.abs(V.bz-E.bz)<.45);I||(I={bz:E.bz,z0:E.z0,z1:E.z1,x0:E.x0,x1:E.x1,boxes:[]},m.push(I)),I.boxes.push(E),I.z0=Math.min(I.z0,E.z0),I.z1=Math.max(I.z1,E.z1),I.x0=Math.min(I.x0,E.x0),I.x1=Math.max(I.x1,E.x1)}m.sort((E,I)=>E.z0-I.z0);const v=i.reduce((E,I)=>Math.min(E,I.x0),1/0),w=[];for(let E=0;E<m.length-1;E+=1){const I=m[E],V=m[E+1],U=V.z0-I.z1;U>=.8&&w.push({kind:"horizontal",x0:Math.min(I.x0,V.x0),x1:Math.max(I.x1,V.x1),z0:I.z1,z1:V.z0,width:U,isOpenNorthEdge:!1,isOpenSouthEdge:!1})}const q=w.length>0?Math.min(2.8,Math.max(1.8,w[0].width)):i.some(E=>E.w>=10)?2.2:2;if(m.length>=2)for(let E=0;E<m.length;E+=1){const I=m[E];if(w.some(ee=>Math.abs(I.z0-ee.z1)<.55||Math.abs(I.z1-ee.z0)<.55))continue;const U=E>0&&Math.abs(I.z0-m[E-1].z1)<.55,ge=E<m.length-1&&Math.abs(m[E+1].z0-I.z1)<.55;U&&!ge?w.push({kind:"horizontal",x0:Math.min(v,I.x0),x1:I.x1,z0:I.z1,z1:I.z1+q,width:q,isOpenNorthEdge:!1,isOpenSouthEdge:!0}):ge&&!U&&w.push({kind:"horizontal",x0:Math.min(v,I.x0),x1:I.x1,z0:I.z0-q,z1:I.z0,width:q,isOpenNorthEdge:!0,isOpenSouthEdge:!1})}w.sort((E,I)=>E.z0-I.z0),w.forEach((E,I)=>{E.index=I,w.length===1?E.label=l>1?`Corredor ${l}º Andar`:"Corredor Central":E.label=l>1?`Corredor ${I+1} (${l}º Andar)`:`Corredor ${I+1}`});const P=i.some(E=>{const I=u.get(E.id);return(I==null?void 0:I.north)&&(I==null?void 0:I.south)}),O=[];if(w.length>=2||w.length>=1&&P){const E=Math.min(2.5,Math.max(2,q));for(const U of w)U.x0=Math.min(U.x0,v);let I=Math.min(...w.map(U=>U.z0)),V=Math.max(...w.map(U=>U.z1));if(P)for(const U of i){const ge=u.get(U.id);ge!=null&&ge.north&&(ge!=null&&ge.south)&&(I=Math.min(I,U.z0),V=Math.max(V,U.z1))}O.push({kind:"transversal",index:0,label:l>1?`Galeria de Circulação (${l}º Andar)`:"Galeria de Circulação",x0:v-E,x1:v,z0:I,z1:V,width:E})}const X=[...w,...O],me=[],J=new Map;for(const E of i){const I=u.get(E.id)||{north:!1,south:!1,west:!1};let V=null;for(const U of w)if(!(Ha(E.x0,E.x1,U.x0,U.x1)<.5)){if(!I.south){const ge=Math.abs(E.z1-U.z0);ge<.6&&(!V||ge<V.distance)&&(V={distance:ge,side:"north",wallSide:"south",x:(E.x0+E.x1)/2,z:E.z1,corridorIndex:U.index})}if(!I.north){const ge=Math.abs(E.z0-U.z1);ge<.6&&(!V||ge<V.distance)&&(V={distance:ge,side:"south",wallSide:"north",x:(E.x0+E.x1)/2,z:E.z0,corridorIndex:U.index})}}if(!V&&!I.west&&O.length>0){const U=O[0];Math.abs(E.x0-U.x1)<.6&&Ha(E.z0,E.z1,U.z0,U.z1)>Ug&&(V={distance:Math.abs(E.x0-U.x1),side:"east",wallSide:"west",x:E.x0,z:(E.z0+E.z1)/2,corridorIndex:-1})}if(V){const U={id:E.id,x:V.x,z:V.z,side:V.side,wallSide:V.wallSide,corridorIndex:V.corridorIndex};me.push(U),J.set(E.id,U)}}let Z=!1,L="";if(P)Z=!0,L="Há salas empilhadas sem corredor entre elas neste pavimento.";else if(i.length>=2&&me.length<i.length)Z=!0,L="Algumas salas estão sem acesso direto a um corredor.";else if(i.length>=4)for(const E of w){const I=me.filter(U=>U.corridorIndex===E.index&&U.wallSide==="south").length,V=me.filter(U=>U.corridorIndex===E.index&&U.wallSide==="north").length;if(Math.abs(I-V)>=2){Z=!0,L="Os lados do corredor estão desbalanceados neste pavimento.";break}}return{boxes:i,neighborsBySector:u,horizontalBands:w,transversalBands:O,corridorBands:X,doors:me,doorBySector:J,hasLayoutWarning:Z,layoutWarningReason:L}}function Kw(e=[],s=null,i=null,l=1){const u=Math.max(1,Math.round(Number(l||1))||1),f=e.filter(T=>Ar(T)===u),m=f.length>0?f:e,v=Wg(u),w=Gg(m,u),{boxes:q,horizontalBands:P,transversalBands:O,corridorBands:X,doors:me,doorBySector:J}=w,Z=[],L=new Map,Y=Mv/2,E=Ug/2,I=(T,We,we,Oe)=>{We-T>.04&&Oe-we>.04&&Z.push({minX:T,maxX:We,minZ:we,maxZ:Oe})};for(const T of q){const We=J.get(T.id)||null,we=(We==null?void 0:We.wallSide)||null,Oe=we==="south",ie=we==="north",Fe=we==="west";if(ie){const k=We.x;I(T.x0,k-E,T.z0-Y,T.z0+Y),I(k+E,T.x1,T.z0-Y,T.z0+Y)}else I(T.x0,T.x1,T.z0-Y,T.z0+Y);if(Oe){const k=We.x;I(T.x0,k-E,T.z1-Y,T.z1+Y),I(k+E,T.x1,T.z1-Y,T.z1+Y)}else I(T.x0,T.x1,T.z1-Y,T.z1+Y);if(Fe){const k=We.z;I(T.x0-Y,T.x0+Y,T.z0,k-E),I(T.x0-Y,T.x0+Y,k+E,T.z1)}else I(T.x0-Y,T.x0+Y,T.z0,T.z1);I(T.x1-Y,T.x1+Y,T.z0,T.z1);const pt=T.roomTheme==="MEET";let B=T.bx,Me=T.bz,M=T.bx,G=T.bz;Fe?(B=T.x0+Math.min(1.02,T.w*.2),Me=T.bz,M=T.bx+T.w*.25,G=T.bz):ie?(B=We?We.x:T.bx,Me=T.z0+Math.min(1.02,T.d*.22),M=pt?T.bx:B,G=T.bz+T.d*.28):(B=We?We.x:T.bx,Me=T.z1-Math.min(1.02,T.d*.22),M=pt?T.bx:B,G=T.bz-T.d*.28),L.set(T.id,{sectorId:T.id,name:T.name,floorLevel:T.floorLevel,floorY:T.floorY,doorWallSide:we,entry:[B,T.floorY+1.62,Me],lookAt:[M,T.floorY+1.32,G],box:T})}const V=O[0]||null;for(const T of P){!!V&&Math.abs(T.x0-V.x1)<.45&&Ha(T.z0,T.z1,V.z0,V.z1)>.6||I(T.x0-Y,T.x0+Y,T.z0,T.z1),I(T.x1-Y,T.x1+Y,T.z0,T.z1);const we=q.filter(ie=>Math.abs(ie.z1-T.z0)<.45).map(ie=>[ie.x0,ie.x1]);for(const[ie,Fe]of Qu(T.x0,T.x1,we))I(ie,Fe,T.z0-Y,T.z0+Y);const Oe=q.filter(ie=>Math.abs(ie.z0-T.z1)<.45).map(ie=>[ie.x0,ie.x1]);for(const[ie,Fe]of Qu(T.x0,T.x1,Oe))I(ie,Fe,T.z1-Y,T.z1+Y)}for(const T of O){I(T.x0-Y,T.x0+Y,T.z0,T.z1),I(T.x0,T.x1,T.z0-Y,T.z0+Y),I(T.x0,T.x1,T.z1-Y,T.z1+Y);const We=[...P.filter(we=>Math.abs(we.x0-T.x1)<.45).map(we=>[we.z0,we.z1]),...q.filter(we=>Math.abs(we.x0-T.x1)<.45).map(we=>[we.z0,we.z1])];for(const[we,Oe]of Qu(T.z0,T.z1,We))I(T.x1-Y,T.x1+Y,we,Oe)}let U=1/0,ge=-1/0,ee=1/0,xe=-1/0;for(const T of q)U=Math.min(U,T.x0),ge=Math.max(ge,T.x1),ee=Math.min(ee,T.z0),xe=Math.max(xe,T.z1);for(const T of X)U=Math.min(U,T.x0),ge=Math.max(ge,T.x1),ee=Math.min(ee,T.z0),xe=Math.max(xe,T.z1);return Number.isFinite(U)||(U=-9,ge=9,ee=-6,xe=6),{floorLevel:u,baseY:v,topology:w,horizontalBands:P,transversalBands:O,corridorBands:X,doors:me,wallColliders:Z,roomEntries:L,roomBoxes:q,walkBounds:{minX:U+.32,maxX:ge-.32,minZ:ee+.32,maxZ:xe-.32}}}function Yw(e,s,i=[],l=[],u=null){const f=u!=null?i.filter(m=>Ar(m)===Number(u)):i;for(const m of f){const v=Vg(m);if(e>=v.x0&&e<=v.x1&&s>=v.z0&&s<=v.z1)return{type:"SECTOR",sectorId:v.id,name:v.name,floorLevel:v.floorLevel}}for(const m of l)if(e>=m.x0&&e<=m.x1&&s>=m.z0&&s<=m.z1)return{type:"CORRIDOR",sectorId:null,name:m.label||(u&&Number(u)>1?`Corredor ${u}º Andar`:"Corredor Central"),floorLevel:Number(u||1)};return{type:"EXTERIOR",sectorId:null,name:"Área Externa",floorLevel:Number(u||1)}}const Lv=mo(()=>ho(()=>import("./DigitalTwin3D-CTz8dwLs.js"),__vite__mapDeps([0,1])).then(e=>({default:e.DigitalTwin3D}))),zv=mo(()=>ho(()=>import("./ModelShowcase-B1zDAbld.js"),__vite__mapDeps([2,1]))),Ov=mo(()=>ho(()=>import("./InventoryView-PPklKrdg.js"),__vite__mapDeps([3,4])).then(e=>({default:e.InventoryView}))),Fv=mo(()=>ho(()=>import("./MonitoringAuditView-CjeMwt31.js"),__vite__mapDeps([5,6,7])).then(e=>({default:e.MonitoringAuditView}))),Dv=mo(()=>ho(()=>import("./SettingsView-BqdSbazL.js"),__vite__mapDeps([8,7])).then(e=>({default:e.SettingsView}))),Bv=mo(()=>ho(()=>import("./NetworkOverviewView-CVM7X8li.js"),__vite__mapDeps([9,4])).then(e=>({default:e.NetworkOverviewView}))),Hv=mo(()=>ho(()=>import("./AnalyticsDashboardView-DGKFi_Ni.js"),__vite__mapDeps([10,6])).then(e=>({default:e.AnalyticsDashboardView}))),Uv=mo(()=>ho(()=>import("./MessagesInboxView-DQgLJp4S.js"),[])),Xu={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão",DEMO:"Teste (Demo)"};function Oc(e){return String(e||"Operador").replace(/\s*\((Admin\s*N2|Suporte\s*N1|Tech\s*N1|Gest[aã]o|Viewer|Teste|Demo)\)\s*$/i,"").trim()}function Um(e){const s=Oc(e).split(/\s+/).filter(Boolean);return s.length===0?"TI":s.length===1?s[0].slice(0,2).toUpperCase():`${s[0][0]}${s[s.length-1][0]}`.toUpperCase()}const Wv=N.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 10;
  display: flex;
  flex-direction: column;
`,Vv=N.header`
  position: relative;
  z-index: 30;
  pointer-events: auto;
  height: 54px;
  flex-shrink: 0;
  background: ${({theme:e})=>e.colors.bgSurface};
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  padding: 0 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;

  @media (max-width: 1366px) {
    height: 52px;
    padding: 0 12px;
    gap: 6px;
  }

  @media (max-width: 1023px) {
    padding: 0 10px;
    gap: 8px;
  }
`,Gv=N.nav`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  flex-shrink: 0;

  @media (max-width: 1023px) {
    display: none;
  }
`,Do=N.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 8px;
  border-radius: 5px;
  border: 1px solid
    ${({$active:e,theme:s})=>e?s.colors.borderSubtle:"transparent"};
  background: ${({$active:e,theme:s})=>e?s.colors.bgSurface:"transparent"};
  box-shadow: ${({$active:e,theme:s})=>e?s.shadows.sm:"none"};
  color: ${({$active:e,theme:s})=>e?s.colors.brandPrimary:s.colors.textSecondary};
  font-size: 0.75rem;
  font-weight: ${({$active:e})=>e?700:500};
  cursor: pointer;
  white-space: nowrap;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    color: ${({$active:e,theme:s})=>e?s.colors.brandPrimary:s.colors.textPrimary};
  }

  .m-badge {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.65rem;
    font-weight: 700;
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(200, 30, 30, 0.11);
    color: #c81e1e;
  }

  .m-badge.msg {
    background: rgba(15, 118, 110, 0.14);
    color: #0f766e;
  }

  @media (max-width: 1380px) {
    padding: 0 7px;
    font-size: 0.72rem;
    gap: 4px;
  }

  @media (max-width: 1180px) {
    padding: 0 6px;
    font-size: 0.71rem;
    gap: 3px;

    svg {
      display: none;
    }
  }
`,qv=N.main`
  pointer-events: auto;
  flex: 1;
  min-height: 0;
  overflow-y: ${({$lockScroll:e})=>e?"hidden":"auto"};
  overflow-x: hidden;
  background: ${({theme:e})=>e.colors.bgCanvas};

  @media (max-width: 767px) {
    padding-bottom: calc(58px + env(safe-area-inset-bottom, 0px));
  }
`,Kv=N.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,Wm=N.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;

  .brand-copy {
    display: flex;
    flex-direction: column;
    line-height: 1.15;
  }

  .brand-title-row {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .brand-title {
    font-size: 0.9rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
    letter-spacing: -0.02em;
    white-space: nowrap;
  }

  .brand-dot-inline {
    display: none;
  }

  .brand-status {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 0.72rem;
    font-weight: 500;
    color: ${({theme:e})=>e.colors.textSecondary};
    margin-top: 1px;
    white-space: nowrap;
  }

  @media (max-width: 1366px) {
    gap: 7px;

    .brand-status {
      display: none;
    }

    .brand-dot-inline {
      display: inline-block;
    }
  }

  @media (max-width: 1180px) {
    .brand-title {
      font-size: 0.84rem;
    }
  }

  @media (max-width: 520px) {
    .brand-copy[data-compact-map='true'] {
      display: none;
    }
  }
`,vc=N.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({$color:e})=>e||"#2D6A4F"};
  display: inline-block;
  flex-shrink: 0;
`,Yv=N.nav`
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 6px;
`;N.div`
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 4px;
  overflow-x: auto;
  padding: 2px 0;

  &::-webkit-scrollbar {
    height: 3px;
  }
`;const Qv=N.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;

  @media (max-width: 560px) {
    display: none;
  }
`;N.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 10px;
  max-width: 210px;
  flex-shrink: 0;
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid
    ${({$active:e,theme:s})=>e?s.colors.borderStrong:"transparent"};
  background: ${({$active:e,theme:s})=>e?s.colors.bgSurfaceSubtle:"transparent"};
  color: ${({$active:e,theme:s})=>e?s.colors.textPrimary:s.colors.textSecondary};
  font-size: 0.76rem;
  font-weight: ${({$active:e})=>e?600:500};
  cursor: pointer;
  white-space: nowrap;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  .u-name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &:hover {
    background: ${({theme:e})=>e.colors.bgSurfaceHover};
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  &:active {
    transform: scale(0.985);
  }

  .u-count {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.68rem;
    font-weight: 600;
    flex-shrink: 0;
    color: ${({$active:e,theme:s})=>e?s.colors.brandPrimary:s.colors.textMuted};
    background: ${({$active:e})=>e?"rgba(45, 106, 79, 0.1)":"rgba(30, 36, 32, 0.05)"};
    padding: 1px 6px;
    border-radius: 999px;
  }

  @media (max-width: 1360px) {
    max-width: 165px;
    padding: 0 8px;
  }
`;const Ju=N.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 32px;
  padding: ${({$iconOnly:e})=>e?"0 8px":"0 10px"};
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid
    ${({$accent:e,theme:s})=>e?"rgba(45, 106, 79, 0.26)":s.colors.borderSubtle};
  background: ${({$accent:e,theme:s})=>e?s.colors.brandPrimarySubtle:s.colors.bgSurface};
  color: ${({$accent:e,$danger:s,theme:i})=>s?i.colors.status.CRITICAL:e?i.colors.brandPrimary:i.colors.textSecondary};
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  text-decoration: none;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover:not(:disabled) {
    background: ${({$accent:e,$danger:s,theme:i})=>s?"rgba(200, 30, 30, 0.08)":e?"rgba(45, 106, 79, 0.16)":i.colors.bgSurfaceHover};
    border-color: ${({$danger:e,theme:s})=>e?"rgba(200, 30, 30, 0.35)":s.colors.borderStrong};
    color: ${({$danger:e,$accent:s,theme:i})=>e?i.colors.status.CRITICAL:s?i.colors.brandPrimaryHover:i.colors.textPrimary};
  }

  &:active:not(:disabled) {
    transform: scale(0.985);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,Xv=N.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;

  @media (max-width: 1360px) {
    .hide-compact {
      display: none;
    }
  }

  @media (max-width: 1023px) {
    display: none;
  }
`,Jv=N.button`
  display: none;
  position: relative;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurface};
  color: ${({theme:e})=>e.colors.textPrimary};
  cursor: pointer;
  flex-shrink: 0;

  &:hover {
    background: ${({theme:e})=>e.colors.bgSurfaceHover};
    border-color: ${({theme:e})=>e.colors.borderStrong};
  }

  .menu-dot {
    position: absolute;
    top: 7px;
    right: 7px;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({$dotColor:e})=>e||"#C81E1E"};
    border: 1.5px solid ${({theme:e})=>e.colors.bgSurface};
  }

  @media (max-width: 1023px) {
    display: inline-flex;
  }
`,Zv=N.div`
  position: fixed;
  inset: 0;
  z-index: 80;
  background: rgba(15, 23, 42, 0.36);
  backdrop-filter: blur(2px);
  display: flex;
  justify-content: flex-end;
  pointer-events: auto;
`,ew=N.aside`
  width: min(320px, 88vw);
  height: 100%;
  background: ${({theme:e})=>e.colors.bgSurface};
  border-left: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  box-shadow: -8px 0 32px rgba(15, 23, 42, 0.16);
  display: flex;
  flex-direction: column;
  overflow-y: auto;

  .m-sheet-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 16px;
    border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  }

  .m-user-card {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 16px;
    background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
    border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  }

  .m-avatar {
    width: 34px;
    height: 34px;
    border-radius: 8px;
    background: rgba(45, 106, 79, 0.14);
    color: ${({theme:e})=>e.colors.brandPrimary};
    font-size: 0.78rem;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .m-user-meta {
    min-width: 0;
    display: flex;
    flex-direction: column;
    line-height: 1.25;
  }

  .m-user-name {
    font-size: 0.84rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .m-user-role {
    font-size: 0.72rem;
    color: ${({theme:e})=>e.colors.textSecondary};
  }

  .m-nav-list {
    padding: 10px 10px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .m-nav-section-label {
    font-size: 0.68rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: ${({theme:e})=>e.colors.textMuted};
    padding: 8px 10px 4px;
  }

  .m-sheet-footer {
    margin-top: auto;
    padding: 12px 10px calc(14px + env(safe-area-inset-bottom, 0px));
    border-top: 1px solid ${({theme:e})=>e.colors.borderSubtle};
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
`,hr=N.button`
  width: 100%;
  min-height: 44px;
  padding: 0 12px;
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid
    ${({$active:e,$danger:s,theme:i})=>s?"rgba(200, 30, 30, 0.22)":e?"rgba(45, 106, 79, 0.3)":"transparent"};
  background: ${({$active:e,$danger:s,theme:i})=>s?"rgba(200, 30, 30, 0.05)":e?i.colors.brandPrimarySubtle:"transparent"};
  color: ${({$active:e,$danger:s,theme:i})=>s?i.colors.status.CRITICAL:e?i.colors.brandPrimary:i.colors.textPrimary};
  font-size: 0.85rem;
  font-weight: ${({$active:e})=>e?700:500};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  cursor: pointer;
  text-align: left;

  .item-left {
    display: inline-flex;
    align-items: center;
    gap: 10px;
  }

  .item-badge {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.7rem;
    font-weight: 700;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(200, 30, 30, 0.12);
    color: #c81e1e;
  }

  .item-badge.msg {
    background: rgba(15, 118, 110, 0.14);
    color: #0f766e;
  }
`,tw=N.nav`
  display: none;
  pointer-events: auto;
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 50;
  height: calc(58px + env(safe-area-inset-bottom, 0px));
  padding-bottom: env(safe-area-inset-bottom, 0px);
  background: ${({theme:e})=>e.colors.bgSurface};
  border-top: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  box-shadow: 0 -2px 12px rgba(15, 23, 42, 0.06);

  @media (max-width: 767px) {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
`,Pa=N.button`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  min-height: 48px;
  border: none;
  background: transparent;
  color: ${({$active:e,theme:s})=>e?s.colors.brandPrimary:s.colors.textSecondary};
  font-size: 0.65rem;
  font-weight: ${({$active:e})=>e?700:500};
  cursor: pointer;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 22%;
    right: 22%;
    height: 2px;
    border-radius: 0 0 2px 2px;
    background: ${({$active:e,theme:s})=>e?s.colors.brandPrimary:"transparent"};
  }

  .b-badge {
    position: absolute;
    top: 5px;
    right: calc(50% - 17px);
    min-width: 15px;
    height: 15px;
    padding: 0 4px;
    border-radius: 999px;
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.6rem;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: ${({$badgeTone:e})=>e==="msg"?"#0F766E":"#C81E1E"};
    color: #ffffff;
  }
`,Is=N.span`
  width: 1px;
  height: 20px;
  background: ${({theme:e})=>e.colors.borderSubtle};
  display: inline-block;
  flex-shrink: 0;

  @media (max-width: 1023px) {
    display: none;
  }
`,nw=N.div`
  position: relative;
  display: inline-flex;
  align-items: center;
`,rw=N.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 3px 8px 3px 4px;
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid
    ${({$open:e,theme:s})=>e?s.colors.brandPrimary:s.colors.borderSubtle};
  background: ${({$open:e,theme:s})=>e?s.colors.bgSurface:s.colors.bgSurfaceSubtle};
  cursor: pointer;
  transition: background 140ms ease, border-color 140ms ease;

  &:hover {
    background: ${({theme:e})=>e.colors.bgSurfaceHover};
    border-color: ${({theme:e})=>e.colors.borderStrong};
  }

  .u-avatar {
    width: 26px;
    height: 26px;
    border-radius: 6px;
    background: rgba(45, 106, 79, 0.12);
    color: ${({theme:e})=>e.colors.brandPrimary};
    font-size: 0.7rem;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    letter-spacing: -0.02em;
    flex-shrink: 0;
  }

  .u-meta {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    line-height: 1.15;
  }

  .u-name {
    font-size: 0.76rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textPrimary};
    max-width: 132px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .u-role {
    font-size: 0.66rem;
    font-weight: 500;
    color: ${({theme:e})=>e.colors.textSecondary};
  }

  .u-caret {
    color: ${({theme:e})=>e.colors.textMuted};
    display: inline-flex;
    transition: transform 140ms ease;
    transform: ${({$open:e})=>e?"rotate(180deg)":"rotate(0deg)"};
  }

  @media (max-width: 1260px) {
    gap: 4px;
    padding: 3px 5px 3px 3px;

    .u-meta {
      display: none;
    }
  }
`,sw=N.div`
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  z-index: 100;
  min-width: 236px;
  background: ${({theme:e})=>e.colors.bgSurface};
  border: 1px solid ${({theme:e})=>e.colors.borderStrong};
  border-radius: 10px;
  box-shadow: 0 14px 34px rgba(15, 23, 42, 0.16);
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 2px;

  .ud-head {
    padding: 8px 10px 10px;
    border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
    margin-bottom: 4px;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .ud-name {
    font-size: 0.82rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  .ud-email {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.69rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    word-break: break-all;
  }

  .ud-role {
    display: inline-flex;
    width: fit-content;
    margin-top: 3px;
    padding: 1px 7px;
    border-radius: 999px;
    font-size: 0.65rem;
    font-weight: 700;
    background: rgba(45, 106, 79, 0.1);
    color: ${({theme:e})=>e.colors.brandPrimary};
  }

  .ud-sep {
    height: 1px;
    background: ${({theme:e})=>e.colors.borderSubtle};
    margin: 4px 2px;
  }
`,wc=N.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 8px 10px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: ${({$danger:e,theme:s})=>e?s.colors.status.CRITICAL:s.colors.textPrimary};
  font-size: 0.78rem;
  font-weight: 600;
  text-align: left;
  cursor: pointer;

  &:hover {
    background: ${({$danger:e,theme:s})=>e?"rgba(200, 30, 30, 0.08)":s.colors.bgSurfaceSubtle};
  }
`,ow=N.button`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 32px;
  padding: 0 9px 0 10px;
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  color: ${({theme:e})=>e.colors.textSecondary};
  font-size: 0.75rem;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: border-color 140ms ease, background 140ms ease, color 140ms ease;

  &:hover {
    border-color: ${({theme:e})=>e.colors.borderStrong};
    background: ${({theme:e})=>e.colors.bgSurface};
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  kbd {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.64rem;
    font-weight: 600;
    padding: 1px 5px;
    border-radius: 4px;
    border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
    background: ${({theme:e})=>e.colors.bgSurface};
    color: ${({theme:e})=>e.colors.textMuted};
  }

  @media (max-width: 1360px) {
    kbd {
      display: none;
    }
  }
`,iw=N.div`
  position: fixed;
  inset: 0;
  z-index: 140;
  background: rgba(15, 23, 42, 0.36);
  backdrop-filter: blur(2px);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 11vh 16px 24px;
  pointer-events: auto;
`,aw=N.div`
  width: min(560px, 100%);
  background: ${({theme:e})=>e.colors.bgSurface};
  border: 1px solid ${({theme:e})=>e.colors.borderStrong};
  border-radius: 12px;
  box-shadow: 0 22px 54px rgba(15, 23, 42, 0.24);
  overflow: hidden;
  display: flex;
  flex-direction: column;

  .qs-input-row {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 14px;
    border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
    color: ${({theme:e})=>e.colors.textMuted};

    input {
      flex: 1;
      border: none;
      outline: none;
      background: transparent;
      font-size: 0.9rem;
      color: ${({theme:e})=>e.colors.textPrimary};
    }

    kbd {
      font-family: ${({theme:e})=>e.fonts.mono};
      font-size: 0.66rem;
      padding: 2px 6px;
      border-radius: 4px;
      border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
      background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
      color: ${({theme:e})=>e.colors.textSecondary};
    }
  }

  .qs-list {
    max-height: 360px;
    overflow-y: auto;
    padding: 6px;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .qs-empty {
    padding: 26px 16px;
    text-align: center;
    font-size: 0.8rem;
    color: ${({theme:e})=>e.colors.textSecondary};
  }

  .qs-foot {
    padding: 8px 14px;
    border-top: 1px solid ${({theme:e})=>e.colors.borderSubtle};
    background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 0.69rem;
    color: ${({theme:e})=>e.colors.textMuted};
  }
`,lw=N.button`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 10px;
  border: none;
  border-radius: 7px;
  background: ${({$active:e,theme:s})=>e?s.colors.brandPrimarySubtle:"transparent"};
  cursor: pointer;
  text-align: left;

  &:hover {
    background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  }

  .qr-left {
    display: flex;
    align-items: center;
    gap: 9px;
    min-width: 0;
  }

  .qr-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
    background: ${({$dot:e})=>e||"#2D6A4F"};
  }

  .qr-copy {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 1px;
  }

  .qr-title {
    font-size: 0.81rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .qr-sub {
    font-size: 0.7rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .qr-right {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.7rem;
    color: ${({theme:e})=>e.colors.textMuted};
    white-space: nowrap;
    flex-shrink: 0;
  }
`,cw=N.div`
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: stretch;
  padding: 8px 16px 14px;
  gap: 12px;
  pointer-events: none;

  @media (max-width: 1366px), (max-height: 700px) {
    padding: 6px 12px 10px;
    gap: 10px;
  }

  @media (max-width: 767px) {
    padding: 6px 10px calc(66px + env(safe-area-inset-bottom, 0px));
    gap: 0;
  }
`,dw=N.div`
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 8px;
  pointer-events: none;

  @media (max-height: 700px) {
    gap: 5px;
  }
`,uw=N.div`
  display: none;

  @media (max-width: 1023px) {
    display: block;
    position: fixed;
    inset: 52px 0 0 0;
    z-index: 53;
    background: rgba(15, 23, 42, 0.28);
    pointer-events: auto;
  }
`,pw=N.div`
  display: none;

  @media (max-width: 1023px) {
    display: block;
    position: fixed;
    inset: 52px 0 0 0;
    background: rgba(15, 23, 42, 0.24);
    z-index: 55;
  }
`,fw=N.div`
  position: fixed;
  top: 60px;
  right: 12px;
  bottom: 12px;
  z-index: 56;
  display: flex;
  pointer-events: none;

  > * {
    pointer-events: auto;
    box-shadow: -10px 0 32px rgba(15, 23, 42, 0.14);
  }

  @media (max-width: 639px) {
    inset: 52px 0 0 0;
    z-index: 65;
  }
`,hw=N.button`
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 36px;
  padding: 0 12px;
  background: ${({theme:e})=>e.colors.bgSurface};
  border: 1px solid ${({theme:e})=>e.colors.borderStrong};
  border-radius: ${({theme:e})=>e.radius.md};
  box-shadow: ${({theme:e})=>e.shadows.sm};
  color: ${({theme:e})=>e.colors.textPrimary};
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  max-width: 220px;

  span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &:hover {
    border-color: ${({theme:e})=>e.colors.brandPrimary};
    color: ${({theme:e})=>e.colors.brandPrimary};
  }
`,mw=N.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  pointer-events: none;
  flex-shrink: 0;
`,gw=N.div`
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(6px);
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: ${({theme:e})=>e.radius.md};
  box-shadow: 0 1px 4px rgba(30, 36, 32, 0.05);
  padding: 2px 4px;
  max-width: 100%;

  @media (max-width: 1180px) {
    flex-wrap: nowrap;
    justify-content: flex-start;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    &::-webkit-scrollbar {
      display: none;
    }
  }
`,xw=N.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 24px;
  padding: 0 7px;
  border-radius: 5px;
  border: 1px solid
    ${({$active:e,$tone:s})=>e?s||"rgba(45, 106, 79, 0.44)":"transparent"};
  background: ${({$active:e,$activeBg:s})=>e?s||"rgba(45, 106, 79, 0.09)":"transparent"};
  color: ${({$active:e,$tone:s,theme:i})=>e?s||i.colors.textPrimary:i.colors.textSecondary};
  opacity: ${({$zero:e,$active:s})=>e&&!s?.46:1};
  font-size: 0.7rem;
  font-weight: ${({$active:e})=>e?700:500};
  cursor: pointer;
  white-space: nowrap;
  transition: background 140ms ease, color 140ms ease, border-color 140ms ease, opacity 140ms ease;

  &:hover {
    opacity: 1;
    background: ${({$active:e,$activeBg:s,theme:i})=>e?s||"rgba(45, 106, 79, 0.14)":i.colors.bgSurfaceHover};
    color: ${({$tone:e,theme:s})=>e||s.colors.textPrimary};
  }

  .f-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: ${({$dot:e})=>e||"#2D6A4F"};
    flex-shrink: 0;
  }

  .f-cnt {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.66rem;
    font-weight: ${({$active:e})=>e?700:600};
    color: ${({$active:e,$tone:s,theme:i})=>e?s||i.colors.textPrimary:i.colors.textSecondary};
    margin-left: 1px;
  }

  &:active {
    transform: scale(0.985);
  }

  &:focus-visible {
    outline: 2px solid ${({theme:e})=>e.colors.brandPrimary};
    outline-offset: 2px;
  }

  @media (max-width: 1180px) {
    padding: 0 5px;
    gap: 3px;
    font-size: 0.67rem;
  }
`,yw=N.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px solid rgba(30, 36, 32, 0.07);
`,Zu=N.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 8px;
  border-radius: 6px;
  border: 1px solid ${({$border:e})=>e};
  background: ${({$bg:e})=>e};
  color: ${({$color:e})=>e};
  font-size: 0.69rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: transform 90ms ease, opacity 140ms ease;

  &:hover {
    transform: translateY(-1px);
  }

  strong {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
  }
`,Vm=N.div`
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 3px;
  background: ${({theme:e})=>e.colors.bgGlassHeavy};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: ${({theme:e})=>e.radius.md};
  box-shadow: ${({theme:e})=>e.shadows.sm};
  padding: 4px;
  max-width: 100%;

  @media (max-height: 700px) {
    padding: 3px;
    gap: 2px;
  }

  @media (max-width: 1180px) {
    flex-wrap: nowrap;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    &::-webkit-scrollbar {
      display: none;
    }
  }
`,hn=N.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 10px;
  border-radius: 6px;
  border: 1px solid
    ${({$active:e,theme:s})=>e?s.colors.borderStrong:"transparent"};
  background: ${({$active:e,theme:s})=>e?s.colors.bgSurfaceSubtle:"transparent"};
  color: ${({$active:e,theme:s})=>e?s.colors.textPrimary:s.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({$active:e})=>e?600:500};
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    background: ${({theme:e})=>e.colors.bgSurfaceHover};
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  &:active {
    transform: scale(0.985);
  }

  @media (max-width: 1366px), (max-height: 700px) {
    height: 26px;
    padding: 0 8px;
    font-size: 0.71rem;
  }
`,bw=N.div`
  flex: 1;
  min-height: 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  pointer-events: none;
  overflow: hidden;
`,vw=N.button`
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 36px;
  padding: 0 12px;
  background: ${({theme:e})=>e.colors.bgSurface};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: ${({theme:e})=>e.radius.md};
  box-shadow: ${({theme:e})=>e.shadows.sm};
  color: ${({theme:e})=>e.colors.textPrimary};
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    transform: translateY(-1px);
    border-color: ${({theme:e})=>e.colors.borderStrong};
    box-shadow: ${({theme:e})=>e.shadows.md};
  }

  .alert-pill {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.68rem;
    font-weight: 700;
    color: #991b1b;
    background: #fef2f2;
    border: 1px solid #fecaca;
    padding: 1px 6px;
    border-radius: 999px;
  }
`,ww=N.aside`
  pointer-events: auto;
  width: 280px;
  max-height: 100%;
  background: ${({theme:e})=>e.colors.bgSurface};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: ${({theme:e})=>e.radius.lg};
  box-shadow: ${({theme:e})=>e.shadows.sm};
  display: flex;
  flex-direction: column;
  overflow-y: auto;

  @media (max-width: 1366px) {
    width: 256px;
  }

  @media (max-width: 1023px) {
    position: fixed;
    top: 60px;
    left: 10px;
    bottom: 10px;
    width: min(304px, calc(100vw - 20px));
    max-height: none;
    z-index: 60;
    box-shadow: 8px 0 28px rgba(15, 23, 42, 0.16);
  }

  @media (max-width: 767px) {
    top: 52px;
    left: 0;
    bottom: 0;
    width: min(320px, 88vw);
    border-radius: 0 12px 12px 0;
  }
`,ep=N.section`
  padding: 14px 16px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};

  &:last-child {
    border-bottom: none;
  }
`,tp=N.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;

  .sec-title {
    font-size: 0.78rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
    letter-spacing: -0.01em;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .sec-meta {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textSecondary};
  }

  .sec-actions {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
`,Sw=N.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
`,Sc=N.div`
  display: flex;
  flex-direction: column;
  padding-top: 7px;
  border-top: 2px solid ${({$color:e})=>e};

  .num {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.15rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
    line-height: 1.15;
  }

  .lbl {
    font-size: 0.68rem;
    font-weight: 500;
    color: ${({theme:e})=>e.colors.textSecondary};
    margin-top: 2px;
  }
`,np=N.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: none;
  border: none;
  padding: 2px 4px;
  border-radius: 4px;
  color: ${({theme:e})=>e.colors.brandPrimary};
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    background: ${({theme:e})=>e.colors.brandPrimarySubtle};
  }
`,jc=N.button`
  width: 24px;
  height: 24px;
  border-radius: 5px;
  border: 1px solid transparent;
  background: transparent;
  color: ${({$danger:e,theme:s})=>e?s.colors.status.CRITICAL:s.colors.textSecondary};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    background: ${({$danger:e,theme:s})=>e?"rgba(200, 30, 30, 0.08)":s.colors.bgSurfaceHover};
    color: ${({$danger:e,theme:s})=>e?s.colors.status.CRITICAL:s.colors.textPrimary};
  }
`,jw=N.div`
  display: flex;
  flex-direction: column;
`,Nw=N.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding: 8px 8px 8px 10px;
  border-bottom: 1px solid rgba(30, 36, 32, 0.06);
  border-radius: 6px;
  background: ${({$selected:e,theme:s})=>e?s.colors.brandPrimarySubtle:"transparent"};
  cursor: pointer;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 6px;
    bottom: 6px;
    width: 2.5px;
    border-radius: 2px;
    background: ${({$selected:e,theme:s})=>e?s.colors.brandPrimary:"transparent"};
  }

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: ${({$selected:e,theme:s})=>e?"rgba(45, 106, 79, 0.13)":s.colors.bgSurfaceSubtle};
  }

  .s-info {
    min-width: 0;
  }

  .s-name {
    font-size: 0.8rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textPrimary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .s-code {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.68rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    margin-top: 1px;
  }

  .s-right {
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
  }

  .s-count {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textSecondary};
    padding: 1px 6px;
    border-radius: 999px;
    background: rgba(30, 36, 32, 0.05);
  }

  .s-controls {
    display: inline-flex;
    align-items: center;
    gap: 1px;
    opacity: 0.45;
    transition: opacity 150ms ease;
  }

  &:hover .s-controls,
  &:focus-within .s-controls {
    opacity: 1;
  }
`,kw=N.button`
  width: 100%;
  text-align: left;
  padding: 8px 10px;
  border: none;
  border-left: 2.5px solid
    ${({$severity:e,theme:s})=>e==="CRITICAL"?s.colors.status.CRITICAL:s.colors.status.WARNING};
  border-radius: 0 6px 6px 0;
  background: ${({$severity:e})=>e==="CRITICAL"?"rgba(200, 30, 30, 0.05)":"rgba(180, 83, 9, 0.05)"};
  margin-bottom: 6px;
  cursor: ${({$clickable:e})=>e?"pointer":"default"};
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:last-child {
    margin-bottom: 0;
  }

  &:hover {
    background: ${({$severity:e,$clickable:s})=>s?e==="CRITICAL"?"rgba(200, 30, 30, 0.09)":"rgba(180, 83, 9, 0.09)":void 0};
  }

  .a-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 6px;
    font-size: 0.76rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  .a-tag {
    font-size: 0.66rem;
    font-weight: 700;
    color: ${({$severity:e,theme:s})=>e==="CRITICAL"?s.colors.status.CRITICAL:s.colors.status.WARNING};
    white-space: nowrap;
  }

  .a-msg {
    font-size: 0.74rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    line-height: 1.38;
    margin-top: 2px;
  }

  .a-meta {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.66rem;
    color: ${({theme:e})=>e.colors.textMuted};
    margin-top: 3px;
  }
`,Gm=N.p`
  font-size: 0.76rem;
  color: ${({theme:e})=>e.colors.textSecondary};
  line-height: 1.45;
`,_w=N.div`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;
`,Ew=N.button`
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 26px;
  padding: 0 14px;
  margin-bottom: -1px;
  background: ${({theme:e})=>e.colors.bgSurface};
  color: ${({theme:e})=>e.colors.textSecondary};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-bottom: ${({$collapsed:e,theme:s})=>e?`1px solid ${s.colors.borderSubtle}`:"1px solid transparent"};
  border-radius: 8px 8px 0 0;
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
  transition: color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    background 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  .arrow {
    display: inline-flex;
    transition: transform 200ms cubic-bezier(0.2, 0.8, 0.2, 1);
    transform: rotate(${({$collapsed:e})=>e?"180deg":"0deg"});
  }

  &:hover {
    background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
    color: ${({theme:e})=>e.colors.textPrimary};
  }
`,Cw=N.footer`
  pointer-events: auto;
  align-self: stretch;
  background: ${({theme:e})=>e.colors.bgGlassHeavy};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: ${({theme:e})=>e.radius.lg};
  box-shadow: ${({theme:e})=>e.shadows.sm};
  padding: ${({$collapsed:e})=>e?"0 14px":"10px 14px"};
  max-height: ${({$collapsed:e})=>e?"0px":"168px"};
  opacity: ${({$collapsed:e})=>e?0:1};
  border-width: ${({$collapsed:e})=>e?"0":"1px"};
  visibility: ${({$collapsed:e})=>e?"hidden":"visible"};
  display: flex;
  align-items: center;
  gap: 10px;
  overflow-x: auto;
  overflow-y: hidden;
  transition: max-height 220ms cubic-bezier(0.2, 0.8, 0.2, 1),
    padding 220ms cubic-bezier(0.2, 0.8, 0.2, 1),
    opacity 180ms ease,
    visibility 220ms;

  @media (max-height: 700px) {
    padding: ${({$collapsed:e})=>e?"0 10px":"7px 10px"};
    max-height: ${({$collapsed:e})=>e?"0px":"128px"};
    gap: 8px;
  }
`,$w=N.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-right: 14px;
  border-right: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  min-width: 204px;
  flex-shrink: 0;

  .dock-title {
    font-size: 0.78rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
    white-space: nowrap;
    letter-spacing: -0.01em;
  }

  .dock-sub {
    font-size: 0.7rem;
    font-weight: 500;
    color: ${({theme:e})=>e.colors.textSecondary};
    font-variant-numeric: tabular-nums;
  }

  .search-wrap {
    position: relative;
    display: flex;
    align-items: center;
    color: ${({theme:e})=>e.colors.textMuted};
  }

  .search-icon {
    position: absolute;
    left: 9px;
    pointer-events: none;
    display: inline-flex;
  }

  .dock-search {
    width: 100%;
    height: 32px;
    background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
    border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
    border-radius: 7px;
    color: ${({theme:e})=>e.colors.textPrimary};
    font-size: 0.76rem;
    padding: 0 10px 0 30px;
    transition: border-color 140ms ease, background 140ms ease;

    &::placeholder {
      color: ${({theme:e})=>e.colors.textMuted};
    }

    &:focus {
      outline: none;
      border-color: ${({theme:e})=>e.colors.brandPrimary};
      background: ${({theme:e})=>e.colors.bgSurface};
      box-shadow: 0 0 0 3px rgba(45, 106, 79, 0.12);
    }
  }
`,Iw=N.button`
  min-width: 188px;
  flex-shrink: 0;
  padding: 9px 12px;
  background: ${({$selected:e,$inact:s})=>e?"#F1F7F4":s?"#FFFDF5":"#FFFFFF"};
  border: 1px solid
    ${({$selected:e,$inact:s,theme:i})=>e?i.colors.brandPrimary:s?"rgba(180, 83, 9, 0.45)":i.colors.borderSubtle};
  border-radius: ${({theme:e})=>e.radius.md};
  color: ${({theme:e})=>e.colors.textPrimary};
  text-align: left;
  cursor: pointer;
  transition: transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    border-color: ${({theme:e})=>e.colors.brandPrimary};
    transform: translateY(-2px);
    box-shadow: ${({theme:e})=>e.shadows.md};
  }

  &:active {
    transform: translateY(0) scale(0.985);
  }

  .n-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    font-size: 0.7rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    font-weight: 500;
  }

  .n-sector {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.68rem;
  }

  .n-host {
    font-size: 0.84rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
    letter-spacing: -0.01em;
    margin: 4px 0 2px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 6px;
  }

  .n-prn {
    display: inline-flex;
    align-items: center;
    color: ${({$prnOk:e,theme:s})=>e?s.colors.brandPrimary:s.colors.status.CRITICAL};
    opacity: ${({$prnOk:e})=>e?.72:1};
  }

  .n-metrics {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.68rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    margin-bottom: 4px;
  }

  .n-activity {
    font-size: 0.7rem;
    font-weight: 600;
    margin-bottom: 6px;
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }

  .n-bars {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 4px;
  }

  .bar-track {
    height: 3px;
    background: rgba(30, 36, 32, 0.08);
    border-radius: 2px;
    overflow: hidden;
    i {
      display: block;
      height: 100%;
      border-radius: 2px;
    }
  }
`;N.div`
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`;N.div`
  width: 100%;
  max-width: 460px;
  background: ${({theme:e})=>e.colors.bgSurface};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: ${({theme:e})=>e.radius.lg};
  padding: 22px 24px;
  box-shadow: ${({theme:e})=>e.shadows.lg};
  display: flex;
  flex-direction: column;
  gap: 14px;
  color: ${({theme:e})=>e.colors.textPrimary};

  h3 {
    font-size: 1.02rem;
    font-weight: 700;
    letter-spacing: -0.015em;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  p {
    font-size: 0.84rem;
    color: ${({theme:e})=>e.colors.textSecondary};
    line-height: 1.5;
  }

  .modal-result {
    padding: 10px 12px;
    border-radius: 8px;
    background: #f0fdf4;
    border: 1px solid #bbf7d0;
    color: #166534;
    font-size: 0.8rem;
    font-weight: 600;
  }

  .modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    padding-top: 6px;
    border-top: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  }
`;N.button`
  height: 36px;
  padding: 0 16px;
  border-radius: 7px;
  border: none;
  background: ${({theme:e})=>e.colors.brandPrimary};
  color: #ffffff;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover:not(:disabled) {
    background: ${({theme:e})=>e.colors.brandPrimaryHover};
    transform: translateY(-1px);
  }

  &:active:not(:disabled) {
    transform: scale(0.985);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;N.button`
  height: 36px;
  padding: 0 14px;
  border-radius: 7px;
  border: 1px solid ${({theme:e})=>e.colors.borderStrong};
  background: ${({theme:e})=>e.colors.bgSurface};
  color: ${({theme:e})=>e.colors.textPrimary};
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover:not(:disabled) {
    background: ${({theme:e})=>e.colors.bgSurfaceHover};
  }

  &:active:not(:disabled) {
    transform: scale(0.985);
  }
`;const wp=N.div`
  position: fixed;
  inset: 0;
  background: ${({theme:e})=>e.colors.bgCanvas};
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,Rw=N.aside`
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 1200;
  width: min(390px, calc(100vw - 24px));
  background: #ffffff;
  border: 1px solid rgba(30, 36, 32, 0.14);
  border-left: 4px solid ${({$downgrade:e})=>e?"#B91C1C":"#B45309"};
  border-radius: 12px;
  box-shadow: 0 18px 40px -12px rgba(15, 23, 42, 0.24);
  padding: 13px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;

  .toast-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .toast-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.02em;
    color: ${({$downgrade:e})=>e?"#B91C1C":"#B45309"};
  }

  .toast-host {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.74rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  .toast-msg {
    font-size: 0.79rem;
    line-height: 1.4;
    color: ${({theme:e})=>e.colors.textSecondary};
  }

  .toast-actions {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 2px;
  }

  .toast-btn {
    border-radius: 8px;
    padding: 6px 11px;
    font-size: 0.76rem;
    font-weight: 600;
    cursor: pointer;
    border: 1px solid rgba(30, 36, 32, 0.14);
    background: #f8faf9;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  .toast-btn.primary {
    border-color: ${({$downgrade:e})=>e?"#B91C1C":"#2D6A4F"};
    background: ${({$downgrade:e})=>e?"#B91C1C":"#2D6A4F"};
    color: #ffffff;
  }
`,qm=86400;function rp(e,s){if(!e)return{isInactive24h:!1,mode:null,seconds:0};const i=e.health_status==="OFFLINE",l=e.last_seen_at?Math.max(0,Math.floor((s-new Date(e.last_seen_at).getTime())/1e3)):0,u=Math.max(0,Math.floor(Number(e.idle_seconds||0)));return i&&l>=qm?{isInactive24h:!0,mode:"OFFLINE",seconds:l}:!i&&u>=qm?{isInactive24h:!0,mode:"IDLE",seconds:u}:{isInactive24h:!1,mode:null,seconds:i?l:u}}function Ni(e){const s=Math.max(0,Math.floor(Number(e||0)));if(s<60)return`${s}s`;const i=Math.floor(s/60);if(i<60)return`${i}m`;const l=Math.floor(i/60);return l<24?`${l}h ${i%60}m`:`${Math.floor(l/24)}d ${l%24}h`}const Sp="rmm.authToken";function Km(){try{return window.sessionStorage.getItem(Sp)||null}catch{return null}}function sp(e){try{e?window.sessionStorage.setItem(Sp,e):window.sessionStorage.removeItem(Sp)}catch{}}function Aw(){const e=y.useMemo(()=>{const s=new URLSearchParams(window.location.search);return s.get("showcase")!=="1"?null:{angle:s.get("angle")||"iso"}},[]);return e?r.jsxs($c,{theme:ce,children:[r.jsx(Ic,{}),r.jsx(y.Suspense,{fallback:r.jsx(wp,{children:"Carregando cena de homologação 3D..."}),children:r.jsx(zv,{angle:e.angle})})]}):r.jsx(Tw,{})}function Tw(){var cl,Ki,Yi,Ws,Vs,dl,_o,ul,Qi,Zo,ei,Xi,Ji,Zi,pl,fl,hl,ml,gl,Dn,Gs,ea,ta,na,ra,ti,xl,yl;const[e,s]=y.useState({token:null,user:null,checking:!0}),[i,l]=y.useState(""),[u,f]=y.useState(!1),[m,v]=y.useState(!1),[w,q]=y.useState(""),[P,O]=y.useState(0),X=y.useRef(null),me=y.useRef(null),[J,Z]=y.useState([]),[L,Y]=y.useState(1),[E,I]=y.useState([]),[V,U]=y.useState("ANALYTICS"),[ge,ee]=y.useState(null),[xe,T]=y.useState(null),[We,we]=y.useState(null),[Oe,ie]=y.useState(null),[Fe,pt]=y.useState(null),[B,Me]=y.useState(null),[M,G]=y.useState(null),[k,g]=y.useState(null),[W,de]=y.useState(null),[ue,je]=y.useState(null),[Pe,ae]=y.useState([]),[fe,He]=y.useState([]),[De,Ft]=y.useState([]),[bt,Gt]=y.useState(!1),[Ye,Ke]=y.useState("ISO"),[Je,Ue]=y.useState("ALL"),[Zt,wn]=y.useState(0),vt=y.useRef(Ye);vt.current=Ye;const[jt,mn]=y.useState(()=>{var p;try{const S=window.localStorage.getItem("rmm.twinQuality");if(S==="FAST"||S==="BALANCED"||S==="HIGH")return S;const x=Number(((p=window.navigator)==null?void 0:p.hardwareConcurrency)||8);return x<=2?"FAST":x<=4?"BALANCED":"HIGH"}catch{return"BALANCED"}}),[rt,A]=y.useState(()=>{try{return window.localStorage.getItem("pulso_rmm_map_label_mode")==="HOST"?"HOST":"USER"}catch{return"USER"}}),_e=y.useCallback(p=>{const S=p==="HOST"?"HOST":"USER";A(S);try{window.localStorage.setItem("pulso_rmm_map_label_mode",S)}catch{}},[]),[Ve,tt]=y.useState("ALL"),[Ht,Ct]=y.useState(null),[ht,lt]=y.useState(0),[qt,Ut]=y.useState(0),[en,ot]=y.useState([]),[Dt,Kn]=y.useState([]),[Mr,nt]=y.useState(0),[Q,qe]=y.useState(0),[wt,Ko]=y.useState(0),[nr,rs]=y.useState(0),[yr,ss]=y.useState(0),[Pr,br]=y.useState(null),[Lr,os]=y.useState(null),[rr,$t]=y.useState(null),[It,Yn]=y.useState(null),[zr,Qn]=y.useState(null),[En,Xn]=y.useState([]),Or=y.useRef(0),[it,vr]=y.useState(null),[K,Yo]=y.useState({latestId:0,ids:[]}),[is,Ms]=y.useState(null),[go,cn]=y.useState("TARIFF"),[as,Fr]=y.useState({}),[mt,Jn]=y.useState(null),[ls,wr]=y.useState(null),[Dr,Cn]=y.useState(null),[Ps,Br]=y.useState(null),[gn,xo]=y.useState(null),[Kt,gt]=y.useState(!1),[Ls,zs]=y.useState(()=>{try{return window.innerWidth>1023}catch{return!0}}),[Sr,cs]=y.useState(()=>{try{const p=window.localStorage.getItem("rmm.topControlsCollapsed");return p==="0"||p==="1"?p==="1":window.innerWidth<=767}catch{return!1}}),[$n,Os]=y.useState(""),[sr,zi]=y.useState(()=>{try{const p=window.localStorage.getItem("rmm.dockCollapsed");return p==="0"||p==="1"?p==="1":window.innerWidth<=1023||window.innerHeight<=640}catch{return!1}}),[Hr,jr]=y.useState(()=>{try{const p=window.localStorage.getItem("rmm.leftRailCollapsed");return p==="0"||p==="1"?p==="1":window.innerWidth<=1366}catch{return!1}}),Ur=y.useRef(L),tn=y.useRef(k),yo=y.useRef(null),Wr=y.useRef(((cl=e.user)==null?void 0:cl.role)||null);y.useEffect(()=>{var p;Wr.current=((p=e.user)==null?void 0:p.role)||null},[(Ki=e.user)==null?void 0:Ki.role]),y.useEffect(()=>{Ur.current=L},[L]),y.useEffect(()=>{tn.current=k},[k]),y.useEffect(()=>{var p;yo.current=(p=ue==null?void 0:ue.machine)!=null&&p.id?Number(ue.machine.id):null},[(Yi=ue==null?void 0:ue.machine)==null?void 0:Yi.id]);const[Ze,Vr]=y.useState(()=>{try{return window.localStorage.getItem("rmm.neighborhoodFilter")||"ALL"}catch{return"ALL"}});y.useEffect(()=>{try{window.localStorage.setItem("rmm.neighborhoodFilter",Ze||"ALL")}catch{}},[Ze]),y.useEffect(()=>{try{window.localStorage.setItem("rmm.dockCollapsed",sr?"1":"0")}catch{}},[sr]),y.useEffect(()=>{try{window.localStorage.setItem("rmm.topControlsCollapsed",Sr?"1":"0")}catch{}},[Sr]),y.useEffect(()=>{try{window.localStorage.setItem("rmm.leftRailCollapsed",Hr?"1":"0")}catch{}},[Hr]);const[Pn,Fs]=y.useState(Date.now()),[bo,vo]=y.useState(()=>Date.now()),[ds,Ds]=y.useState({furniture:!0,labels:!0}),[nn,Ln]=y.useState({isOpen:!1,mode:"CREATE_UNIT",targetSector:null}),dn=y.useCallback((p="")=>{const S=Km();S&&Ee.logout(S),sp(null),s({token:null,user:null,checking:!1}),Gt(!1),Z([]),I([]),U("ANALYTICS"),je(null),ae([]),Ft([]),l(p)},[]),Sn=y.useCallback(async()=>{if(e.token)try{await Ee.downloadAgentInstaller(e.token)}catch(p){(p==null?void 0:p.status)===401&&dn("Sua sessão expirou. Faça login novamente.")}},[e.token,dn]),j=y.useCallback(async(p,S)=>{const x=await Ee.login(p,S);return sp(x.token),l(""),U("ANALYTICS"),s({token:x.token,user:x.user,checking:!1}),x},[]);y.useEffect(()=>{const p=Km();if(!p){s({token:null,user:null,checking:!1});return}Ee.getMe(p).then(S=>{s({token:p,user:S.user,checking:!1})}).catch(()=>{sp(null),s({token:null,user:null,checking:!1})})},[]);const H=((Ws=e.user)==null?void 0:Ws.role)==="ADMIN_N2"||((Vs=e.user)==null?void 0:Vs.role)==="TECH_N1",re=(p,S=null)=>{Ln({isOpen:!0,mode:p,targetSector:S})},Ae=()=>{Ln(p=>({...p,isOpen:!1}))};y.useEffect(()=>{const p=setInterval(()=>Fs(Date.now()),1e3),S=setInterval(()=>vo(Date.now()),3e4);return()=>{clearInterval(p),clearInterval(S)}},[]);const Ge=p=>{Ds(S=>({...S,[p]:!S[p]}))},Ie=y.useRef(null),he=y.useRef(0),Qe=y.useRef(0),Rt=y.useCallback(p=>{p&&(Ie.current&&clearTimeout(Ie.current),Ie.current=setTimeout(()=>{Ie.current=null,Ee.getUnits(p).then(S=>Z(S.units||[])).catch(()=>{})},2500))},[]),Ne=y.useCallback(async(p,S,x,{forceHeavy:C=!1}={})=>{try{const F=C||Date.now()-Qe.current>=6e4,[ye,ve,rn,Pt,At,xs,ys,qs]=await Promise.all([Ee.getUnits(p),Ee.getMachines(p),F?Ee.getTaskCatalog(p):Promise.resolve(null),Ee.getAlerts(p),Ee.getNetworkDevices(p).catch(()=>({devices:[],open_alerts:[]})),F?Ee.getEnergyOverview(p,{days:30}).catch(()=>null):Promise.resolve(null),F?Ee.getHealthThresholds(p).catch(()=>null):Promise.resolve(null),Wr.current==="ADMIN_N2"?Ee.getInventoryChanges(p,{category:"HARDWARE",limit:200}).catch(()=>null):Promise.resolve(null)]);F&&(Qe.current=Date.now());const bl=ve.machines||[];if(Z(ye.units||[]),I(bl),rn!=null&&rn.tasks&&He(rn.tasks),Ft(Pt.alerts||[]),ot(At.devices||[]),Kn(At.open_alerts||[]),qs){const bs=(qs.changes||[]).map(ar=>Number(ar.id||0)).filter(ar=>ar>0),Eo=Math.max(Number(qs.latest_hardware_change_id||0),bs.length>0?Math.max(...bs):0);Yo({latestId:Eo,ids:bs})}if(ys!=null&&ys.thresholds&&Ms(ys.thresholds),xs!=null&&xs.by_unit){const bs={};for(const Eo of xs.by_unit)bs[Number(Eo.unit_id)]=Eo;Fr(bs)}}catch(F){if((F==null?void 0:F.status)===401){dn("Sua sessão expirou. Faça login novamente.");return}throw F}},[dn]);y.useEffect(()=>{e.token&&Ee.getAgentVersionInfo().then(p=>ee(p)).catch(()=>{})},[e.token]),y.useEffect(()=>{if(!e.token)return;const p=e.token,S=n1(p,{onConnect:()=>Gt(!0),onDisconnect:()=>Gt(!1),onMachineUpdated:x=>{const C=Number(Ur.current),F=Number(x.unit_id),ye=C>0&&F===C;I(ve=>ve.some(Pt=>Pt.id===x.id)?ve.map(Pt=>Pt.id===x.id?x:Pt):[...ve,x]),Number(x.is_revoked)===1&&Number(tn.current)===Number(x.id)&&(g(null),zs(!1)),je(ve=>!ve||!ve.machine?ve:ve.machine.id===x.id?!ye||Number(x.is_revoked)===1?null:{...ve,machine:x}:ve),Rt(p)},onMachineDeleted:({id:x})=>{I(C=>C.filter(F=>F.id!==Number(x))),je(C=>{var F;return((F=C==null?void 0:C.machine)==null?void 0:F.id)===Number(x)?null:C}),Rt(p)},onMachineSoftwareUpdated:x=>{if(rs(C=>C+1),x!=null&&x.machine_id){const C=Number(x.machine_id);I(F=>F.map(ye=>Number(ye.id)===C?{...ye,software_count:typeof x.software_count=="number"?x.software_count:ye.software_count,software_updated_at:x.software_updated_at||ye.software_updated_at}:ye)),je(F=>F!=null&&F.machine&&Number(F.machine.id)===C?{...F,machine:{...F.machine,software_count:typeof x.software_count=="number"?x.software_count:F.machine.software_count,software_updated_at:x.software_updated_at||F.machine.software_updated_at}}:F)}},onAlertTriggered:x=>{Ft(C=>[x,...C.filter(F=>F.id!==x.id).slice(0,99)])},onTaskUpdated:x=>{x&&G({event:x,nonce:Date.now()});const C=tn.current;x&&x.machine_id&&je(F=>{var Pt;if(!F||Number((Pt=F.machine)==null?void 0:Pt.id)!==Number(x.machine_id))return F;const ye=F.tasks||[],rn=ye.some(At=>At.task_id===x.task_id)?ye.map(At=>At.task_id===x.task_id?x:At):[x,...ye];return{...F,tasks:rn}}),x!=null&&x.machine_id&&Number(x.machine_id)===Number(C)&&Ee.getMachineDiagnostics(p,x.machine_id).then(F=>{Number(tn.current)===Number(x.machine_id)&&je(F)}).catch(()=>{})},onAgentMessage:x=>{if(!x||!x.machine_id)return;const C=Number(x.machine_id);ie({event:x,nonce:Date.now()}),I(ye=>ye.map(ve=>Number(ve.id)!==C?ve:x.direction==="CLIENT_TO_SERVER"?{...ve,pending_messages_count:Math.max(0,Number(ve.pending_messages_count||0))+1,last_client_message_at:x.created_at||new Date().toISOString(),last_client_message_id:x.id||ve.last_client_message_id||null}:x.direction==="SERVER_TO_CLIENT"?{...ve,pending_messages_count:0}:ve)),je(ye=>!(ye!=null&&ye.machine)||Number(ye.machine.id)!==C?ye:x.direction==="CLIENT_TO_SERVER"?{...ye,machine:{...ye.machine,pending_messages_count:Math.max(0,Number(ye.machine.pending_messages_count||0))+1,last_client_message_at:x.created_at||new Date().toISOString(),last_client_message_id:x.id||ye.machine.last_client_message_id||null}}:x.direction==="SERVER_TO_CLIENT"?{...ye,machine:{...ye.machine,pending_messages_count:0}}:ye),Ee.getUnits(p).then(ye=>Z(ye.units||[])).catch(()=>{});const F=Number(tn.current||yo.current||0);!F||C!==F||ae(ye=>x.id!==void 0&&ye.some(ve=>ve.id===x.id)?ye:[...ye,x])},onAgentMessagesAck:x=>{if(!x||!x.machine_id)return;const C=Number(x.machine_id);pt({event:x,nonce:Date.now()}),I(F=>F.map(ye=>Number(ye.id)===C?{...ye,pending_messages_count:0}:ye)),je(F=>F!=null&&F.machine&&Number(F.machine.id)===C?{...F,machine:{...F.machine,pending_messages_count:0}}:F),Ee.getUnits(p).then(F=>Z(F.units||[])).catch(()=>{})},onAgentMessagesDelivered:x=>{if(!x||!x.machine_id)return;const C=Number(x.machine_id);if(Me({event:x,nonce:Date.now()}),Number(tn.current)===C&&Array.isArray(x.message_ids)){const F=new Set(x.message_ids.map(ye=>Number(ye)));ae(ye=>ye.map(ve=>F.has(Number(ve.id))?{...ve,delivered_to_agent:1}:ve))}},onUnitsUpdated:x=>{Array.isArray(x==null?void 0:x.units)&&Z(x.units)},onAuditCreated:x=>{x&&x.id&&T(x)},onPoliciesUpdated:()=>{lt(x=>x+1)},onPolicyMachineSynced:()=>{lt(x=>x+1)},onRemoteConfigUpdated:()=>{Ut(x=>x+1)},onRemoteSessionUpdated:()=>{Ut(x=>x+1)},onRemoteMachineUpdated:()=>{Ut(x=>x+1)},onNetworkDeviceUpdated:x=>{if(nt(C=>C+1),(x==null?void 0:x.action)==="deleted"&&x.device_id){ot(C=>C.filter(F=>Number(F.id)!==Number(x.device_id)));return}x!=null&&x.device&&ot(C=>C.some(ye=>Number(ye.id)===Number(x.device.id))?C.map(ye=>Number(ye.id)===Number(x.device.id)?x.device:ye):[x.device,...C])},onNetworkDiscoveryCompleted:x=>{Jn({...x,nonce:Date.now()})},onNetworkAlert:x=>{nt(C=>C+1),x!=null&&x.alert&&Kn(C=>{const F=Number(x.alert.id);return x.action==="resolved"?C.filter(ve=>Number(ve.id)!==F):C.some(ve=>Number(ve.id)===F)?C.map(ve=>Number(ve.id)===F?x.alert:ve):[x.alert,...C]})},onNetworkProbeUpdated:()=>{nt(x=>x+1)},onNetworkPrintUpdated:()=>{nt(x=>x+1)},onEnergyUpdated:()=>{qe(x=>x+1),Ee.getEnergyOverview(p,{days:30}).then(x=>{if(x!=null&&x.by_unit){const C={};for(const F of x.by_unit)C[Number(F.unit_id)]=F;Fr(C)}}).catch(()=>{})},onPowerSchedulesUpdated:()=>{Ko(x=>x+1)},onHealthThresholdsUpdated:x=>{x&&Ms(x),Ee.getUnits(p).then(C=>Z(C.units||[])).catch(()=>{}),Ee.getMachines(p).then(C=>I(C.machines||[])).catch(()=>{})},onHardwareChanged:x=>{ss(F=>F+1);const C=Array.isArray(x==null?void 0:x.changes)?x.changes.map(F=>Number(F.id||0)).filter(F=>F>0):[];C.length>0&&Yo(F=>{const ye=Array.from(new Set([...C,...F.ids||[]])).slice(0,200);return{latestId:Math.max(Number(F.latestId||0),...C),ids:ye}}),Wr.current==="ADMIN_N2"&&x&&vr(x)}});return()=>{Ie.current&&(clearTimeout(Ie.current),Ie.current=null),S.close()}},[e.token,Rt]),y.useEffect(()=>{if(!e.token)return;Qe.current=0,Ne(e.token,Ur.current,tn.current,{forceHeavy:!0}).catch(()=>{});const p=setInterval(()=>{typeof document<"u"&&document.hidden||Ne(e.token,Ur.current,tn.current).catch(()=>{})},3e4);return()=>clearInterval(p)},[e.token,Ne]),y.useEffect(()=>{J.length>0&&!J.some(p=>p.id===Number(L))&&(Y(J[0].id),de(null),g(null),je(null))},[J,L]);const Mt=y.useMemo(()=>E.filter(p=>!Number(p.is_revoked)),[E]),ct=y.useMemo(()=>Mt.filter(p=>Number(p.unit_id)===Number(L)),[Mt,L]),Nt=y.useMemo(()=>en.filter(p=>Number(p.unit_id)===Number(L)),[en,L]),be=J.find(p=>p.id===Number(L))||J[0],In=y.useMemo(()=>ji((be==null?void 0:be.sectors)||[]),[be==null?void 0:be.sectors]),Bs=In.length>1,us=y.useRef(be);us.current=be,y.useEffect(()=>{Ue(In.length>1?"ALL":In[0]||1)},[be==null?void 0:be.id,In.length]);const or=y.useCallback(p=>{var C;if(!(p!=null&&p.sector_id))return;const S=((C=us.current)==null?void 0:C.sectors)||[];if(ji(S).length<=1)return;const x=S.find(F=>Number(F.id)===Number(p.sector_id));x&&Ue(Ar(x))},[]),at=ct.find(p=>p.id===Number(k))||ct[0]||null,xt=y.useMemo(()=>((be==null?void 0:be.sectors)||[]).find(p=>p.id===Number(W))||null,[be,W]);y.useEffect(()=>{const p=at!=null&&at.id?Number(at.id):null;if(!e.token||!p){je(null),ae([]);return}je(x=>x!=null&&x.machine&&Number(x.machine.id)===p?x:(ae([]),{machine:at,telemetry:[],alerts:[],tasks:[]}));const S=++he.current;Promise.all([Ee.getMachineDiagnostics(e.token,p),Ee.getMachineMessages(e.token,p).catch(()=>({messages:[]}))]).then(([x,C])=>{he.current===S&&(je(x),ae(C.messages||[]))}).catch(()=>{})},[e.token,at==null?void 0:at.id]);const Wt=(dl=e.user)!=null&&dl.id?`rmm.seenAlertKeys.${e.user.id}`:"rmm.seenAlertKeys.anon",[zn,Gr]=y.useState([]);y.useEffect(()=>{try{const p=window.localStorage.getItem(Wt),S=p?JSON.parse(p):[];Gr(Array.isArray(S)?S:[])}catch{Gr([])}},[Wt]);const On=y.useMemo(()=>{const p=[];for(const S of De)S.status!=="RESOLVED"&&p.push(`alert:${S.id||S.incident_key}`);for(const S of Dt)S.status!=="RESOLVED"&&p.push(`net:${S.id}`);for(const S of E){const x=rp(S,Pn);if(!x.isInactive24h)continue;De.some(F=>Number(F.machine_id)===Number(S.id)&&F.metric_name==="INACTIVITY_24H"&&F.status!=="RESOLVED")||p.push(`inact:${S.id}:${x.mode||"IDLE"}`)}return p},[De,Dt,E,Pn]),wo=y.useMemo(()=>new Set(zn),[zn]),xn=y.useMemo(()=>On.filter(p=>!wo.has(p)).length,[On,wo]),Qo=y.useCallback(()=>{On.length!==0&&Gr(p=>{const S=new Set(p);let x=!1;for(const F of On)S.has(F)||(S.add(F),x=!0);if(!x)return p;const C=Array.from(S).slice(-400);try{window.localStorage.setItem(Wt,JSON.stringify(C))}catch{}return C})},[On,Wt]),Fn=y.useMemo(()=>E.reduce((p,S)=>p+Math.max(0,Number(S.pending_messages_count||0)),0),[E]),Yt=(_o=e.user)!=null&&_o.id?`rmm.seenHwChangeId.${e.user.id}`:"rmm.seenHwChangeId.anon",[yn,ps]=y.useState(null);y.useEffect(()=>{try{const p=window.localStorage.getItem(Yt);if(p===null)ps(null);else{const S=Number(p);ps(Number.isFinite(S)&&S>=0?S:0)}}catch{ps(0)}},[Yt]),y.useEffect(()=>{var S;if(yn!==null||!K||K.latestId===void 0||((S=e.user)==null?void 0:S.role)!=="ADMIN_N2")return;const p=Number(K.latestId||0);if(!(p===0&&(K.ids||[]).length===0)){ps(p);try{window.localStorage.setItem(Yt,String(p))}catch{}}},[yn,K,Yt,(ul=e.user)==null?void 0:ul.role]);const fs=y.useMemo(()=>{var S;if(((S=e.user)==null?void 0:S.role)!=="ADMIN_N2"||yn===null)return 0;const p=K.ids||[];return p.length===0?Number(K.latestId||0)>yn?1:0:p.filter(x=>Number(x)>Number(yn)).length},[(Qi=e.user)==null?void 0:Qi.role,yn,K]),td=y.useCallback((p=0)=>{var x;if(((x=e.user)==null?void 0:x.role)!=="ADMIN_N2")return;const S=Math.max(Number(yn||0),Number(p||0),Number(K.latestId||0));if(!(yn!==null&&S<=yn)){ps(S);try{window.localStorage.setItem(Yt,String(S))}catch{}}},[(Zo=e.user)==null?void 0:Zo.role,yn,K.latestId,Yt]);y.useEffect(()=>{document.title=Fn>0?`(${Fn}) Pulso RMM — Prefeitura do Ipojuca`:"Pulso RMM — Prefeitura do Ipojuca"},[Fn]);const hs=bo,yt=y.useMemo(()=>B1(ct,hs),[ct,hs]),ms=y.useMemo(()=>{let p=ct;if(Ve!=="ALL"&&(p=p.filter(x=>D1(x,Ve,hs))),!$n.trim())return p;const S=$n.toLowerCase();return p.filter(x=>String(x.hostname||"").toLowerCase().includes(S)||String(x.logged_user||"").toLowerCase().includes(S)||le(String(x.logged_user_display||"")).toLowerCase().includes(S)||String(x.ip_address||"").toLowerCase().includes(S)||String(x.sector_name||"").toLowerCase().includes(S))},[ct,Ve,hs,$n]),Xo=J.reduce((p,S)=>{var x,C,F,ye,ve;return{total:p.total+(((x=S.summary)==null?void 0:x.total)||0),NORMAL:p.NORMAL+(((C=S.summary)==null?void 0:C.NORMAL)||0),WARNING:p.WARNING+(((F=S.summary)==null?void 0:F.WARNING)||0),CRITICAL:p.CRITICAL+(((ye=S.summary)==null?void 0:ye.CRITICAL)||0),OFFLINE:p.OFFLINE+(((ve=S.summary)==null?void 0:ve.OFFLINE)||0)}},{total:0,NORMAL:0,WARNING:0,CRITICAL:0,OFFLINE:0});async function Oi(p){const S=await Ee.dispatchAuthorizedTask(e.token,p);return await Ne(e.token,L,p.machineId),S}async function Ja(p,S){return(await Ee.getApprovedPrinters(e.token,p,S)).printers||[]}async function Za(p){const S=await Ee.refreshMachineTelemetryNow(e.token,p);return await Ne(e.token,L,p),S}async function el(p){const S=await Ee.updateMachineAgent(e.token,p);return await Ne(e.token,L,p),S}async function Fi(){const p=await Ee.updateAllAgents(e.token);return await Ne(e.token,L,k),p}async function tl(p,S){const x=await Ee.sendMachineMessage(e.token,p,S);return await Ne(e.token,L,p),x}const nl=y.useCallback(async p=>{var x,C;if(!e.token||!p||((x=e.user)==null?void 0:x.role)!=="TECH_N1"&&((C=e.user)==null?void 0:C.role)!=="ADMIN_N2")return;const S=Number(p);I(F=>F.map(ye=>Number(ye.id)===S?{...ye,pending_messages_count:0}:ye)),je(F=>F!=null&&F.machine&&Number(F.machine.id)===S?{...F,machine:{...F.machine,pending_messages_count:0}}:F);try{await Ee.ackMachineMessages(e.token,S),Ee.getUnits(e.token).then(F=>Z(F.units||[])).catch(()=>{})}catch{}},[e.token,(ei=e.user)==null?void 0:ei.role]);async function Di(p,{unitId:S,sectorId:x}){const C=await Ee.updateMachineLocation(e.token,p,{unitId:S,sectorId:x}),F=V==="MAP"?Number(S):L;return V==="MAP"&&Y(Number(S)),await Ne(e.token,F,p),C}async function rl(p,S){const x=await Ee.revokeMachine(e.token,p,S,S?"Revogado pelo painel Pulso RMM":"Reativado pelo painel Pulso RMM");return await Ne(e.token,L,k),x}const qr=y.useCallback(()=>{zs(!0);try{window.innerWidth<=1366&&jr(!0)}catch{}},[]);y.useEffect(()=>{if(!Kt)return;const p=S=>{S.key==="Escape"&&gt(!1)};return window.addEventListener("keydown",p),()=>window.removeEventListener("keydown",p)},[Kt]);function Kr(p){if(!p)return;const S=J.find(x=>Number(x.id)===Number(p.unit_id));if(p.unit_id&&Y(Number(p.unit_id)),S&&ji(S.sectors||[]).length>1){const x=(S.sectors||[]).find(C=>Number(C.id)===Number(p.sector_id));x&&setTimeout(()=>Ue(Ar(x)),0)}g(Number(p.id)),de(null),Ke("FOCUS"),U("MAP"),qr()}function Bi(p){p&&(Y(Number(p.id)),Vr(Ii(p)),g(null),de(null),tt("ALL"),je(null),Ke("ISO"),U("MAP"))}function sl({unit:p,unitId:S,status:x="ALL",tab:C="EQUIPMENT",ram:F="ALL",diskType:ye="ALL",os:ve="ALL",chassis:rn="ALL",search:Pt=""}={}){const At=p!=null&&p.id?String(p.id):S?String(S):"ALL";$t({unitId:At,status:x||"ALL",tab:C||"EQUIPMENT",ram:F||"ALL",diskType:ye||"ALL",os:ve||"ALL",chassis:rn||"ALL",search:Pt||"",nonce:Date.now()}),U("INVENTORY")}function nd(p,S){!p||!S||(Y(Number(p.id)),Vr(Ii(p)),g(Number(S.id)),we({machineId:Number(S.id),nonce:Date.now()}),U("MESSAGES"))}const rd=y.useCallback(p=>{p&&(g(p.id),or(p),qr(),vt.current!=="FIRST_PERSON"&&(de(null),Ke("FOCUS")))},[or,qr]),Hi=y.useCallback(p=>{p&&(g(p.id),or(p),qr(),vt.current!=="FIRST_PERSON"&&(de(null),Ke("FOCUS")),Ct({tab:"CHAT",nonce:Date.now()}))},[or,qr]),sd=y.useCallback(p=>{var S;p&&(ji(((S=us.current)==null?void 0:S.sectors)||[]).length>1&&Ue(Ar(p)),de(Number(p.id)),Ke("SECTOR"))},[]),Jo=y.useCallback(p=>{var S;p!=null&&p.id&&(de(Number(p.id)),ji(((S=us.current)==null?void 0:S.sectors)||[]).length>1&&Ue(Ar(p))),wn(x=>x+1),Ke("FIRST_PERSON")},[]),So=y.useCallback(()=>{de(null),Ke("ISO")},[]),gs=y.useMemo(()=>It&&E.find(p=>Number(p.id)===Number(It))||null,[E,It]);y.useEffect(()=>{V!=="INVENTORY"&&(Yn(null),Qn(null),Xn([]))},[V]);const Hs=y.useCallback(async p=>{if(!e.token||!p||Number(p)!==Number(It))return;const S=++Or.current;try{const[x,C]=await Promise.all([Ee.getMachineDiagnostics(e.token,Number(p)),Ee.getMachineMessages(e.token,Number(p)).catch(()=>({messages:[]}))]);if(Or.current!==S)return;Qn(x),Xn(C.messages||[])}catch{}},[e.token,It]);y.useEffect(()=>{if(!e.token||!It||V!=="INVENTORY")return;const p=Number(It),S=E.find(C=>Number(C.id)===p)||null;if(!S)return;Qn(C=>C!=null&&C.machine&&Number(C.machine.id)===p?C:(Xn([]),{machine:S,telemetry:[],alerts:[],tasks:[]}));const x=++Or.current;Promise.all([Ee.getMachineDiagnostics(e.token,p),Ee.getMachineMessages(e.token,p).catch(()=>({messages:[]}))]).then(([C,F])=>{Or.current===x&&(Qn(C),Xn(F.messages||[]))}).catch(()=>{})},[e.token,It,V]),y.useEffect(()=>{gs&&Qn(p=>!(p!=null&&p.machine)||Number(p.machine.id)!==Number(gs.id)?p:{...p,machine:{...p.machine,...gs}})},[gs]),y.useEffect(()=>{V==="INVENTORY"&&It&&Hs(It)},[qt,ht,Q,nr]);const jo=V==="MAP"&&!!at&&Ls,No=y.useCallback(()=>{zs(!1),g(null),vt.current!=="FIRST_PERSON"&&(de(null),Ke("ISO"))},[]),od=y.useCallback(()=>{vt.current!=="FREE"&&vt.current!=="FIRST_PERSON"&&Ke("FREE")},[]);y.useEffect(()=>{const p=S=>{var x,C;if((S.ctrlKey||S.metaKey)&&S.key.toLowerCase()==="k"){if(!e.token)return;S.preventDefault(),f(!1),v(F=>!F);return}if(S.key==="Escape"){if(m)S.preventDefault(),v(!1);else if(u)f(!1);else if(V==="INVENTORY"&&It){const F=(((x=document.activeElement)==null?void 0:x.tagName)||"").toUpperCase();F!=="INPUT"&&F!=="TEXTAREA"&&F!=="SELECT"&&(S.preventDefault(),Yn(null))}else if(jo&&vt.current!=="FIRST_PERSON"&&!(nn!=null&&nn.isOpen)){const F=(((C=document.activeElement)==null?void 0:C.tagName)||"").toUpperCase();F!=="INPUT"&&F!=="TEXTAREA"&&F!=="SELECT"&&(S.preventDefault(),No())}}};return window.addEventListener("keydown",p),()=>window.removeEventListener("keydown",p)},[e.token,m,u,V,It,jo,nn==null?void 0:nn.isOpen,No]),y.useEffect(()=>{if(!m)return;O(0);const p=requestAnimationFrame(()=>{var S;return(S=me.current)==null?void 0:S.focus()});return()=>cancelAnimationFrame(p)},[m]),y.useEffect(()=>{if(!u)return;const p=S=>{X.current&&!X.current.contains(S.target)&&f(!1)};return document.addEventListener("mousedown",p),()=>document.removeEventListener("mousedown",p)},[u]);const ir=y.useMemo(()=>{if(!m)return[];const p=w.trim().toLowerCase(),S=(E||[]).filter(C=>!Number(C.is_revoked)).filter(C=>p?[C.hostname,C.logged_user,C.logged_user_display,C.ip_address,C.mac_address,C.serial_number,C.unit_name,C.sector_name].map(F=>le(String(F||"")).toLowerCase()).join(" ").includes(p):!0).slice(0,8).map(C=>({kind:"MACHINE",key:`m-${C.id}`,title:C.hostname,subtitle:[C.logged_user?C.logged_user:null,le(C.unit_name||""),le(C.sector_name||"")].filter(Boolean).join(" · "),right:C.ip_address||"—",dot:C.health_status==="CRITICAL"?"#C81E1E":C.health_status==="WARNING"?"#B45309":C.health_status==="OFFLINE"?"#94A3B8":"#2D6A4F",machine:C})),x=(en||[]).filter(C=>p?[C.name,C.ip_address,C.hostname,C.model,C.vendor,C.unit_name].map(F=>le(String(F||"")).toLowerCase()).join(" ").includes(p):!1).slice(0,4).map(C=>({kind:"NETDEV",key:`n-${C.id}`,title:C.name,subtitle:[C.device_type==="PRINTER"?"Impressora":"Ativo de Rede",le(C.unit_name||"")].filter(Boolean).join(" · "),right:C.ip_address||C.hostname||"—",dot:C.health_status==="OFFLINE"?"#C81E1E":C.health_status==="WARNING"?"#B45309":"#2D6A4F",device:C}));return[...S,...x].slice(0,12)},[m,w,E,en]);function ol(p){if(p){if(v(!1),q(""),p.kind==="MACHINE"&&p.machine)Kr(p.machine);else if(p.kind==="NETDEV"&&p.device){const S=J.find(x=>Number(x.id)===Number(p.device.unit_id));S&&Bi(S),wr(p.device.id)}}}y.useEffect(()=>{if(V!=="MAP"||Ye!=="FIRST_PERSON")return;const p=S=>{var C;if(S.key!=="Escape")return;const x=(((C=document.activeElement)==null?void 0:C.tagName)||"").toUpperCase();x==="INPUT"||x==="TEXTAREA"||x==="SELECT"||nn.open||m||(S.preventDefault(),So())};return window.addEventListener("keydown",p),()=>window.removeEventListener("keydown",p)},[V,Ye,nn.open,m,So]);async function Ui(p,{permanent:S=!1}={}){await Ee.deleteMachine(e.token,p,{permanent:S});const x=Number(tn.current)===Number(p);x&&(g(null),zs(!1),je(null)),await Ne(e.token,L,x?null:k)}async function Wi(p){var C;const S=await Ee.createUnit(e.token,p);Array.isArray(S.units)&&Z(S.units);const x=((C=S.unit)==null?void 0:C.id)||L;if(S.unit&&Ze!=="ALL"){const F=Ii(S.unit);F!==Ze&&Vr(F)}return Y(x),g(null),de(null),je(null),Ke("ISO"),await Ne(e.token,x,null),S}async function ko(p,S){const x=await Ee.updateUnit(e.token,p,S);return Array.isArray(x.units)&&Z(x.units),await Ne(e.token,L,k),x}const[il,Vi]=y.useState(!1),Gi=y.useMemo(()=>{const p=(be==null?void 0:be.sectors)||[];if(p.length<2)return{hasWarning:!1,reason:""};const S=ji(p);for(const x of S){const C=p.filter(ye=>Ar(ye)===x),F=Gg(C,x);if(F.hasLayoutWarning)return{hasWarning:!0,reason:F.layoutWarningReason||"Planta com salas empilhadas ou desbalanceadas."}}return{hasWarning:!1,reason:""}},[be]);async function al(p){const S=await Ee.applyCorporateTemplate(e.token,p);return Array.isArray(S.units)&&Z(S.units),Ue("ALL"),de(null),Ke("ISO"),await Ne(e.token,Number(p),null),S}async function qi(p,S=null){Vi(!0);try{const x=await Ee.reorganizeUnitLayout(e.token,p,{floorLevel:S});return Array.isArray(x.units)&&Z(x.units),de(null),Ye==="FIRST_PERSON"&&Ke("ISO"),await Ne(e.token,Number(p),k),x}finally{Vi(!1)}}async function ll(p,S){var ye;const x=await Ee.deleteUnit(e.token,p,S),C=Array.isArray(x.units)?x.units:[];Z(C);const F=x.target_unit_id||((ye=C[0])==null?void 0:ye.id)||1;return Y(F),g(null),de(null),je(null),Ke("ISO"),await Ne(e.token,F,null),x}async function Us(p,S){var C;const x=await Ee.createSector(e.token,p,S);return Array.isArray(x.units)&&Z(x.units),(C=x.sector)!=null&&C.id&&(de(x.sector.id),Ke("SECTOR")),await Ne(e.token,L,k),x}async function id(p,S){const x=await Ee.updateSector(e.token,p,S);return Array.isArray(x.units)&&Z(x.units),await Ne(e.token,L,k),x}async function ad(p,S){const x=await Ee.deleteSector(e.token,p,S);return Array.isArray(x.units)&&Z(x.units),Number(W)===Number(p)&&(de(null),Ke("ISO")),await Ne(e.token,L,k),x}return e.checking?r.jsxs($c,{theme:ce,children:[r.jsx(Ic,{}),r.jsx(wp,{children:"Validando sessão Pulso RMM..."})]}):!e.token||!e.user?r.jsxs($c,{theme:ce,children:[r.jsx(Ic,{}),r.jsx(M1,{onAuthenticated:j,sessionNotice:i})]}):r.jsxs($c,{theme:ce,children:[r.jsx(Ic,{}),V==="MAP"&&r.jsx(y.Suspense,{fallback:r.jsx(wp,{children:"Carregando Gêmeo Digital 3D..."}),children:r.jsx(Lv,{activeUnit:be,machines:ct,networkDevices:Nt,selectedMachine:at,selectedNetworkDeviceId:ls,selectedSector:xt,activeFloor:Je,activeFilter:Ve,nowTimestamp:hs,cameraMode:Ye,fpEntryNonce:Zt,qualityMode:jt,labelMode:rt,sceneLayers:ds,onUserOrbit:od,onSelectMachine:rd,onSelectNetworkDevice:p=>wr((p==null?void 0:p.id)||null),onOpenMachineChat:Hi,onSelectSector:sd,onEnterSector:Jo,onExitToOverview:So})}),r.jsxs(Wv,{children:[r.jsxs(Vv,{children:[r.jsxs(Wm,{children:[r.jsx(Hc,{size:26}),r.jsxs("div",{className:"brand-copy","data-compact-map":V==="MAP"?"true":"false",children:[r.jsxs("span",{className:"brand-title-row",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx(vc,{className:"brand-dot-inline",$color:bt?ce.colors.status.NORMAL:ce.colors.status.WARNING,title:bt?"Conexão em tempo real ativa (WebSocket)":"Reconectando ao servidor em tempo real...","aria-label":bt?"Tempo real ativo":"Reconectando"})]}),r.jsxs("span",{className:"brand-status",title:bt?"Eventos e telemetria sendo atualizados ao vivo":"Tentando restabelecer conexão ao vivo",children:[r.jsx(vc,{$color:bt?ce.colors.status.NORMAL:ce.colors.status.WARNING}),r.jsx("span",{children:bt?"Tempo real ativo":"Reconectando"})]})]})]}),r.jsx(Is,{"aria-hidden":"true"}),r.jsxs(Gv,{"aria-label":"Módulos do Pulso RMM",children:[r.jsxs(Do,{type:"button",$active:V==="ANALYTICS","aria-current":V==="ANALYTICS"?"page":void 0,onClick:()=>U("ANALYTICS"),"data-testid":"nav-analytics-tab",children:[r.jsx(Du,{size:13}),r.jsx("span",{children:"Dashboard"})]}),r.jsxs(Do,{type:"button",$active:V==="NETWORK","aria-current":V==="NETWORK"?"page":void 0,onClick:()=>U("NETWORK"),children:[r.jsx(Qa,{size:13}),r.jsx("span",{children:"Rede"})]}),r.jsxs(Do,{type:"button",$active:V==="MAP","aria-current":V==="MAP"?"page":void 0,onClick:()=>U("MAP"),children:[r.jsx(Lu,{size:13}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(Do,{type:"button",$active:V==="MESSAGES","aria-current":V==="MESSAGES"?"page":void 0,onClick:()=>U("MESSAGES"),"data-testid":"nav-messages-tab",children:[r.jsx(Ho,{size:13}),r.jsx("span",{children:"Mensagens"}),Fn>0&&r.jsx("span",{className:"m-badge msg","data-testid":"nav-messages-badge",children:Fn})]}),r.jsxs(Do,{type:"button",$active:V==="INVENTORY","aria-current":V==="INVENTORY"?"page":void 0,onClick:()=>U("INVENTORY"),children:[r.jsx(zu,{size:13}),r.jsx("span",{children:"Inventário"}),((Xi=e.user)==null?void 0:Xi.role)==="ADMIN_N2"&&fs>0&&r.jsx("span",{className:"m-badge","data-testid":"nav-inventory-badge",children:fs})]}),r.jsxs(Do,{type:"button",$active:V==="MONITORING","aria-current":V==="MONITORING"?"page":void 0,onClick:()=>U("MONITORING"),"data-testid":"nav-monitoring-tab",children:[r.jsx(im,{size:13}),r.jsx("span",{children:"Monitoramento"}),xn>0&&r.jsx("span",{className:"m-badge","data-testid":"nav-monitoring-badge",children:xn})]}),r.jsxs(Do,{type:"button",$active:V==="SETTINGS","aria-current":V==="SETTINGS"?"page":void 0,onClick:()=>U("SETTINGS"),children:[r.jsx(Ou,{size:13}),r.jsx("span",{children:"Configurações"})]})]}),V==="MAP"?r.jsxs(r.Fragment,{children:[r.jsx(Is,{"aria-hidden":"true"}),r.jsxs(Yv,{"aria-label":"Unidades de Saúde",children:[r.jsx(vv,{units:J,selectedUnitId:L,neighborhoodFilter:Ze,onNeighborhoodFilterChange:Vr,onSelectUnit:p=>{Y(p),g(null),de(null),tt("ALL"),je(null),Ke("ISO")}}),H&&r.jsxs(Qv,{children:[r.jsx(Ju,{type:"button",$accent:!0,$iconOnly:!0,onClick:()=>re("CREATE_UNIT"),title:"Cadastrar nova Unidade de Saúde","aria-label":"Cadastrar nova Unidade de Saúde",children:r.jsx(Pu,{size:14})}),be&&r.jsx(Ju,{type:"button",$iconOnly:!0,onClick:()=>re("EDIT_UNIT"),title:"Editar ou excluir unidade selecionada","aria-label":"Editar unidade selecionada",children:r.jsx(Lc,{size:14})})]})]})]}):r.jsx("div",{style:{flex:1}}),r.jsxs(Xv,{children:[r.jsxs(ow,{type:"button","data-global-search-trigger":"true",onClick:()=>{f(!1),v(!0)},title:"Buscar estação, usuário, IP, MAC ou impressora (Ctrl+K)","aria-label":"Buscar equipamento (Ctrl+K)",children:[r.jsx(Va,{size:13}),r.jsx("span",{className:"hide-compact",children:"Buscar..."}),r.jsx("kbd",{children:"Ctrl K"})]}),r.jsx(Is,{"aria-hidden":"true"}),r.jsxs(nw,{ref:X,children:[r.jsxs(rw,{type:"button",$open:u,"aria-haspopup":"menu","aria-expanded":u,"data-user-menu-trigger":"true",title:`${e.user.name} (${e.user.email})`,onClick:()=>f(p=>!p),children:[r.jsx("span",{className:"u-avatar",children:Um(e.user.name)}),r.jsxs("div",{className:"u-meta",children:[r.jsx("span",{className:"u-name",children:Oc(e.user.name)}),r.jsx("span",{className:"u-role",children:Xu[e.user.role]||e.user.role})]}),r.jsx("span",{className:"u-caret",children:r.jsx(Da,{size:13})})]}),u&&r.jsxs(sw,{role:"menu","aria-label":"Menu da conta",children:[r.jsxs("div",{className:"ud-head",children:[r.jsx("span",{className:"ud-name",children:Oc(e.user.name)}),r.jsx("span",{className:"ud-email",children:e.user.email}),r.jsx("span",{className:"ud-role",children:Xu[e.user.role]||e.user.role})]}),r.jsxs(wc,{type:"button",role:"menuitem",onClick:()=>{f(!1),Cn("ACCOUNT"),U("SETTINGS")},children:[r.jsx(Ou,{size:14}),r.jsx("span",{children:"Minha conta e senha"})]}),((Ji=e.user)==null?void 0:Ji.role)!=="DEMO"&&r.jsxs(wc,{type:"button",role:"menuitem",onClick:()=>{f(!1),Sn()},children:[r.jsx(sm,{size:14}),r.jsx("span",{children:"Baixar instalador (.exe)"})]}),((Zi=e.user)==null?void 0:Zi.role)==="ADMIN_N2"&&r.jsxs(wc,{type:"button",role:"menuitem",onClick:()=>{f(!1),Cn("AGENTS"),U("SETTINGS")},children:[r.jsx(vp,{size:14}),r.jsx("span",{children:"Atualizar agentes (OTA)"})]}),r.jsx("div",{className:"ud-sep"}),r.jsxs(wc,{type:"button",role:"menuitem",$danger:!0,onClick:()=>{f(!1),dn("")},children:[r.jsx(om,{size:14}),r.jsx("span",{children:"Sair da conta"})]})]})]})]}),r.jsxs(Jv,{type:"button","data-mobile-menu-btn":"true",$dotColor:xn>0?"#C81E1E":"#0F766E",onClick:()=>gt(!0),"aria-label":"Abrir menu de navegação","aria-expanded":Kt,children:[r.jsx(lm,{size:19}),(xn>0||Fn>0)&&r.jsx("span",{className:"menu-dot","aria-hidden":"true"})]})]}),V==="MAP"?r.jsxs(cw,{children:[r.jsxs(dw,{children:[r.jsx(mw,{children:jo?r.jsxs(Vm,{"data-map-focus-bar":"true",style:{maxWidth:"100%"},children:[r.jsxs(hn,{type:"button",$active:!0,"data-map-focus-exit":"true",onClick:No,title:"Sair do modo foco e voltar à visão geral da unidade (Esc)",children:[r.jsx(Uc,{size:14}),r.jsx("span",{children:"Voltar à visão geral"})]}),r.jsx(Is,{"aria-hidden":"true"}),r.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:7,padding:"0 8px",fontSize:"0.76rem",minWidth:0},children:[r.jsx(vc,{$color:ce.colors.status[at.health_status]||ce.colors.status.NORMAL}),r.jsx("span",{style:{fontFamily:ce.fonts.mono,fontWeight:700,color:ce.colors.textPrimary,whiteSpace:"nowrap"},children:le(at.hostname)}),at.logged_user&&at.health_status!=="OFFLINE"&&r.jsxs("span",{style:{color:ce.colors.brandPrimary,fontWeight:600,whiteSpace:"nowrap"},children:["· ",at.logged_user]}),r.jsxs("span",{style:{color:ce.colors.textSecondary,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:280},children:[le(at.sector_name||at.sector_code||"Sem setor"),be!=null&&be.name?` · ${le(be.name)}`:""]})]}),r.jsx(Is,{"aria-hidden":"true"}),r.jsx(hn,{type:"button",$active:Ye==="FOCUS",onClick:()=>Ke("FOCUS"),title:"Centralizar câmera no computador selecionado",children:"Foco"}),r.jsxs(hn,{type:"button",$active:Ye==="FIRST_PERSON","data-toolbar-action":"toggle-fp",onClick:()=>{if(Ye==="FIRST_PERSON")So();else{const p=((be==null?void 0:be.sectors)||[]).find(S=>Number(S.id)===Number(at==null?void 0:at.sector_id))||xt||((be==null?void 0:be.sectors)||[])[0]||null;Jo(p)}},title:Ye==="FIRST_PERSON"?"Sair da 1ª pessoa e voltar à visão geral (Esc)":"Entrar na sala desta estação em 1ª pessoa",children:[r.jsx(Fu,{size:13}),r.jsx("span",{children:"1ª Pessoa"})]})]}):r.jsxs(r.Fragment,{children:[r.jsx(Vm,{children:Sr?r.jsxs(r.Fragment,{children:[r.jsx("span",{style:{fontFamily:ce.fonts.mono,fontSize:"0.72rem",fontWeight:600,color:ce.colors.textSecondary,padding:"0 8px"},children:`3D · ${Ye}`}),r.jsxs(hn,{type:"button",onClick:()=>cs(!1),title:"Expandir controles de visualização","aria-expanded":"false",children:[r.jsx(Da,{size:14}),r.jsx("span",{children:"Visualização"})]})]}):r.jsxs(r.Fragment,{children:[r.jsx(hn,{type:"button",$active:Ye==="ISO",onClick:()=>{de(null),Ke("ISO")},title:"Visão geral isométrica da unidade",children:"Geral"}),r.jsx(hn,{type:"button",$active:Ye==="TOP",onClick:()=>Ke("TOP"),title:"Vista superior em planta baixa",children:"Planta"}),r.jsxs(hn,{type:"button",$active:Ye==="FIRST_PERSON","data-toolbar-action":"toggle-fp",onClick:()=>{if(Ye==="FIRST_PERSON")So();else{const p=xt||((be==null?void 0:be.sectors)||[]).find(S=>Number(S.id)===Number(at==null?void 0:at.sector_id))||((be==null?void 0:be.sectors)||[])[0]||null;Jo(p)}},title:Ye==="FIRST_PERSON"?"Sair da 1ª pessoa e voltar à visão geral (Esc)":"Entrar na sala selecionada e navegar em 1ª pessoa",children:[r.jsx(Fu,{size:13}),r.jsx("span",{children:Ye==="FIRST_PERSON"?"1ª Pessoa":"Entrar"})]}),r.jsx(hn,{type:"button",$active:Ye==="FOCUS",onClick:()=>Ke("FOCUS"),title:"Aproximar no computador selecionado",children:"Foco"}),r.jsx(hn,{type:"button",$active:Ye==="ORBIT",onClick:()=>Ke(p=>p==="ORBIT"?"ISO":"ORBIT"),title:"Giro orbital suave ao redor da unidade",children:"360°"}),Bs&&r.jsxs(r.Fragment,{children:[r.jsx(Is,{"aria-hidden":"true"}),r.jsxs(hn,{type:"button","data-floor-btn":"ALL",$active:Je==="ALL",onClick:()=>{Ue("ALL"),de(null),(Ye==="FIRST_PERSON"||Ye==="SECTOR")&&Ke("ISO")},title:"Exibir prédio completo com todos os pavimentos",children:["Prédio (",In.length,")"]}),In.map(p=>r.jsxs(hn,{type:"button","data-floor-btn":String(p),$active:Number(Je)===p,onClick:()=>{Ue(p),de(null),(Ye==="FIRST_PERSON"||Ye==="SECTOR")&&Ke("ISO")},title:`Exibir ${p}º andar em corte aberto`,children:[p,"º Andar"]},`fl-btn-${p}`))]}),r.jsx(Is,{"aria-hidden":"true"}),r.jsxs(hn,{type:"button",$active:ds.furniture,onClick:()=>Ge("furniture"),title:"Alternar mobiliário 3D",children:[r.jsx(i1,{size:13}),r.jsx("span",{children:"Mobiliário"})]}),r.jsxs(hn,{type:"button",$active:ds.labels,onClick:()=>Ge("labels"),title:"Alternar rótulos das estações",children:[r.jsx(a1,{size:13}),r.jsx("span",{children:"Rótulos"})]}),r.jsx(hn,{type:"button","data-map-label-mode":"HOST",$active:rt==="HOST",onClick:()=>_e("HOST"),title:"Exibir hostname nas etiquetas 3D (ex.: DESKTOP-LMJ6I0N)",children:r.jsx("span",{children:"PC"})}),r.jsx(hn,{type:"button","data-map-label-mode":"USER",$active:rt==="USER",onClick:()=>_e("USER"),title:"Exibir login do usuário conectado nas etiquetas 3D (ex.: vitor.franca)",children:r.jsx("span",{children:"Usuário"})}),r.jsxs(hn,{type:"button","data-quality-toggle":"true",$active:jt==="HIGH",onClick:()=>{mn(p=>{const S=p==="HIGH"?"BALANCED":p==="BALANCED"?"FAST":"HIGH";try{window.localStorage.setItem("rmm.twinQuality",S)}catch{}return S})},title:"Alternar perfil gráfico: Realista (sombras 2K assadas) → Equilibrado (1K) → Fluido (máximo FPS para GPUs integradas)",children:[r.jsx(Dg,{size:13}),r.jsx("span",{children:jt==="HIGH"?"Realista":jt==="BALANCED"?"Equilibrado":"Fluido"})]}),((pl=e.user)==null?void 0:pl.role)==="ADMIN_N2"&&be&&Gi.hasWarning&&r.jsxs(r.Fragment,{children:[r.jsx(Is,{"aria-hidden":"true"}),r.jsxs(hn,{type:"button","data-reorganize-layout":"true",disabled:il,onClick:()=>qi(be.id),title:`${Gi.reason} Clique para balancear corredores sem perder nenhum computador.`,style:{color:"#B45309",background:"rgba(180, 83, 9, 0.10)"},children:[r.jsx(po,{size:13}),r.jsx("span",{children:il?"Organizando...":"Organizar corredores"})]})]}),r.jsx(Is,{"aria-hidden":"true"}),r.jsx(hn,{type:"button",onClick:()=>cs(!0),title:"Recolher barra de visualização","aria-label":"Recolher barra de visualização","aria-expanded":"true",children:r.jsx(Da,{size:14,style:{transform:"rotate(180deg)"}})})]})}),(!Sr||Ve!=="ALL")&&r.jsxs(gw,{role:"toolbar","aria-label":"Filtros operacionais do mapa",children:[L1.filter(p=>p.id!=="IDLE"||yt.supportsIdleCount>0||yt.idle>0).map(p=>{const S={ALL:yt.total,ONLINE:yt.online,WARNING:yt.warning,CRITICAL:yt.critical,OFFLINE:yt.offline,OFFLINE_24H:yt.offline24h,IDLE:yt.idle,MESSAGES:yt.withMessages},x={ALL:{dot:ce.colors.textSecondary,tone:ce.colors.textPrimary,bg:"rgba(30, 36, 32, 0.08)"},ONLINE:{dot:Ot.NORMAL.accent,tone:Ot.NORMAL.text,bg:Ot.NORMAL.pillBg},WARNING:{dot:Ot.WARNING.accent,tone:Ot.WARNING.text,bg:Ot.WARNING.pillBg},CRITICAL:{dot:Ot.CRITICAL.accent,tone:Ot.CRITICAL.text,bg:Ot.CRITICAL.pillBg},OFFLINE:{dot:Ot.OFFLINE.accent,tone:Ot.OFFLINE.text,bg:Ot.OFFLINE.pillBg},OFFLINE_24H:{dot:Ot.OFFLINE_24H.accent,tone:Ot.OFFLINE_24H.text,bg:Ot.OFFLINE_24H.pillBg},IDLE:{dot:"#475569",tone:"#334155",bg:"rgba(71, 85, 105, 0.12)"},MESSAGES:{dot:Ba,tone:Ba,bg:"rgba(15, 118, 110, 0.12)"}},C=x[p.id]||x.ALL,F=S[p.id]??0,ye=Ve===p.id;return r.jsxs(xw,{type:"button","data-map-filter":p.id,$active:ye,$zero:F===0&&p.id!=="ALL",$dot:C.dot,$tone:C.tone,$activeBg:C.bg,"aria-pressed":ye,onClick:()=>tt(ve=>ve===p.id&&p.id!=="ALL"?"ALL":p.id),children:[p.id==="MESSAGES"?r.jsx(Ho,{size:11}):p.id==="OFFLINE_24H"?r.jsx(fo,{size:11}):p.id==="IDLE"?r.jsx(am,{size:11}):p.id==="CRITICAL"?r.jsx(p1,{size:11}):r.jsx("span",{className:"f-dot"}),r.jsx("span",{children:p.label}),r.jsx("span",{className:"f-cnt",children:F})]},p.id)}),Ve!=="ALL"&&r.jsxs(np,{type:"button",onClick:()=>tt("ALL"),title:"Limpar filtro e voltar à visão geral",children:[r.jsx(rm,{size:11}),r.jsx("span",{children:"Limpar"})]})]})]})}),r.jsxs(bw,{children:[!jo&&(()=>{const S=[...ct.map(C=>({machine:C,info:rp(C,Pn)})).filter(({info:C})=>C.isInactive24h).filter(({machine:C})=>!De.some(F=>Number(F.machine_id)===Number(C.id)&&F.metric_name==="INACTIVITY_24H"&&F.status!=="RESOLVED")).map(({machine:C,info:F})=>({id:`live-inact-${C.id}`,machine_id:C.id,hostname:C.hostname,unit_name:C.unit_name||(be==null?void 0:be.name)||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"Inativo >24h",message:F.mode==="OFFLINE"?`Sem comunicação há ${Ni(F.seconds)} (>24h).`:`Ligado sem interação há ${Ni(F.seconds)} (>24h).`})),...De],x=S.filter(C=>C.status!=="RESOLVED").length;return Hr?r.jsxs(vw,{type:"button",onClick:()=>jr(!1),title:"Expandir painel lateral de rede, setores e alertas","aria-expanded":"false",children:[r.jsx(l1,{size:15}),r.jsx("span",{children:"Painel"}),x>0&&r.jsx("span",{className:"alert-pill",children:x})]}):r.jsxs(ww,{"data-twin-chrome":"left-rail","aria-label":"Resumo da rede, setores e alertas",children:[r.jsxs(ep,{children:[r.jsxs(tp,{children:[r.jsx("span",{className:"sec-title",children:"Resumo da unidade"}),r.jsxs("div",{className:"sec-actions",children:[r.jsxs("span",{className:"sec-meta",title:`Total global: ${Xo.total} PCs`,children:[yt.total," PCs"]}),r.jsx(jc,{type:"button",onClick:()=>jr(!0),title:"Recolher painel lateral","aria-label":"Recolher painel lateral",children:r.jsx(Uc,{size:14})})]})]}),r.jsxs(Sw,{children:[r.jsxs(Sc,{$color:ce.colors.status.NORMAL,children:[r.jsx("span",{className:"num",children:yt.online}),r.jsx("span",{className:"lbl",children:"Online"})]}),r.jsxs(Sc,{$color:ce.colors.status.WARNING,children:[r.jsx("span",{className:"num",children:yt.warning}),r.jsx("span",{className:"lbl",children:"Atenção"})]}),r.jsxs(Sc,{$color:ce.colors.status.CRITICAL,children:[r.jsx("span",{className:"num",children:yt.critical}),r.jsx("span",{className:"lbl",children:"Crítico"})]}),r.jsxs(Sc,{$color:ce.colors.status.OFFLINE,children:[r.jsx("span",{className:"num",children:yt.offline}),r.jsx("span",{className:"lbl",children:"Offline"})]})]}),(yt.offline24h>0||yt.totalPendingMessages>0||yt.idle>0)&&r.jsxs(yw,{children:[yt.offline24h>0&&r.jsxs(Zu,{type:"button",$color:"#9A3412",$bg:"#FFF7ED",$border:"rgba(234, 88, 12, 0.42)",onClick:()=>tt(C=>C==="OFFLINE_24H"?"ALL":"OFFLINE_24H"),title:"Filtrar máquinas offline há mais de 24 horas",children:[r.jsx(fo,{size:11}),r.jsxs("span",{children:["Offline >24h: ",r.jsx("strong",{children:yt.offline24h})]})]}),yt.totalPendingMessages>0&&r.jsxs(Zu,{type:"button",$color:Ba,$bg:"#F0FDFA",$border:"rgba(15, 118, 110, 0.38)",onClick:()=>tt(C=>C==="MESSAGES"?"ALL":"MESSAGES"),title:"Filtrar máquinas com mensagens pendentes de usuários",children:[r.jsx(Ho,{size:11}),r.jsxs("span",{children:["Mensagens: ",r.jsx("strong",{children:yt.totalPendingMessages})]})]}),yt.idle>0&&r.jsxs(Zu,{type:"button",$color:"#475569",$bg:"#F8FAFC",$border:"rgba(100, 116, 139, 0.32)",onClick:()=>tt(C=>C==="IDLE"?"ALL":"IDLE"),title:"Filtrar máquinas online e ociosas",children:[r.jsx(am,{size:11}),r.jsxs("span",{children:["Ociosos: ",r.jsx("strong",{children:yt.idle})]})]})]})]}),r.jsxs(ep,{children:[r.jsxs(tp,{children:[r.jsxs("span",{className:"sec-title",children:["Setores",r.jsxs("span",{className:"sec-meta",children:["(",((be==null?void 0:be.sectors)||[]).length,")"]})]}),r.jsxs("div",{className:"sec-actions",children:[W&&r.jsxs(np,{type:"button",onClick:()=>{de(null),Ke("ISO")},title:"Voltar para a visão geral da maquete",children:[r.jsx(rm,{size:12}),r.jsx("span",{children:"Geral"})]}),H&&be&&r.jsxs(np,{type:"button",onClick:()=>re("CREATE_SECTOR"),title:"Criar novo setor nesta unidade",children:[r.jsx(Pu,{size:12}),r.jsx("span",{children:"Setor"})]})]})]}),((be==null?void 0:be.sectors)||[]).length===0?r.jsxs(Gm,{children:["Nenhum setor cadastrado."," ",H&&'Use "+ Setor" para adicionar uma sala.']}):r.jsx(jw,{children:(Bs?In:[null]).map(C=>{const ye=[...C===null?(be==null?void 0:be.sectors)||[]:((be==null?void 0:be.sectors)||[]).filter(ve=>Ar(ve)===C)].sort((ve,rn)=>le(ve.name||"").localeCompare(le(rn.name||""),"pt-BR",{numeric:!0,sensitivity:"base"}));return r.jsxs(ln.Fragment,{children:[C!==null&&r.jsxs("button",{type:"button",onClick:()=>{Ue(C),de(null),Ke("ISO")},style:{border:"none",background:Number(Je)===C?"rgba(45, 106, 79, 0.08)":"transparent",color:Number(Je)===C?ce.colors.brandPrimary:ce.colors.textMuted,fontSize:"0.67rem",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em",padding:"4px 6px",marginTop:C>1?6:0,borderRadius:5,display:"flex",justifyContent:"space-between",width:"100%",cursor:"pointer"},children:[r.jsx("span",{children:C===1?"1º Andar (Térreo)":`${C}º Andar`}),r.jsxs("span",{children:[ye.length," salas"]})]}),ye.map(ve=>{const rn=ct.filter(At=>Number(At.sector_id)===Number(ve.id)),Pt=W===ve.id;return r.jsxs(Nw,{$selected:Pt,onClick:()=>{Pt?(de(null),Ke("ISO")):(Bs&&Ue(Ar(ve)),de(ve.id),Ke("SECTOR"))},title:`Filtrar e aproximar no setor ${le(ve.name)}`,children:[r.jsxs("div",{className:"s-info",children:[r.jsx("div",{className:"s-name",children:le(ve.name)}),r.jsx("div",{className:"s-code",children:ve.code})]}),r.jsxs("div",{className:"s-right",children:[r.jsx("span",{className:"s-count",children:rn.length}),r.jsxs("div",{className:"s-controls",children:[r.jsx(jc,{type:"button",title:`Entrar em ${le(ve.name)} (1ª pessoa)`,"aria-label":`Entrar em ${le(ve.name)} em primeira pessoa`,onClick:At=>{At.stopPropagation(),Jo(ve)},children:r.jsx(Fu,{size:13})}),H&&r.jsxs(r.Fragment,{children:[r.jsx(jc,{type:"button",title:`Editar setor ${le(ve.name)}`,"aria-label":`Editar setor ${le(ve.name)}`,onClick:At=>{At.stopPropagation(),re("EDIT_SECTOR",ve)},children:r.jsx(Lc,{size:13})}),r.jsx(jc,{type:"button",$danger:!0,title:`Excluir setor ${le(ve.name)}`,"aria-label":`Excluir setor ${le(ve.name)}`,onClick:At=>{At.stopPropagation(),re("DELETE_SECTOR",ve)},children:r.jsx($i,{size:13})})]})]})]})]},ve.id)})]},`rail-fl-${C??"all"}`)})})]}),r.jsxs(ep,{children:[r.jsxs(tp,{children:[r.jsx("span",{className:"sec-title",children:"Alertas recentes"}),r.jsxs("span",{className:"sec-meta",children:[x," ",x===1?"ativo":"ativos"]})]}),S.length===0?r.jsx(Gm,{children:"Nenhum alerta crítico ou de inatividade (>24h) no momento."}):S.slice(0,5).map(C=>r.jsxs(kw,{type:"button",$severity:C.severity,$clickable:!!C.machine_id,onClick:()=>{C.machine_id&&(g(Number(C.machine_id)),Ke("FOCUS"),qr())},title:C.machine_id?"Clique para focar esta estação":void 0,children:[r.jsxs("div",{className:"a-top",children:[r.jsx("span",{children:le(C.hostname||`PC #${C.machine_id}`)}),r.jsx("span",{className:"a-tag",children:C.metric_name==="INACTIVITY_24H"&&C.status!=="RESOLVED"?"Inativo >24h":C.status||C.severity})]}),r.jsx("div",{className:"a-msg",children:le(C.message)}),r.jsxs("div",{className:"a-meta",children:[le(C.unit_name||""),C.external_ticket_id?` · #${C.external_ticket_id}`:""]})]},C.id||C.incident_key))]})]})})(),!Ls&&(ue==null?void 0:ue.machine)&&r.jsxs(hw,{type:"button","data-drawer-reopen":"true",onClick:()=>qr(),title:`Abrir inspetor de ${le(ue.machine.hostname)}`,children:[r.jsx(Ga,{size:14}),r.jsx("span",{children:le(ue.machine.hostname)})]})]}),!jo&&r.jsxs(_w,{children:[r.jsxs(Ew,{type:"button",$collapsed:sr,onClick:()=>zi(p=>!p),"aria-expanded":!sr,"aria-controls":"rmm-bottom-dock","aria-label":sr?"Expandir lista de computadores":"Recolher lista de computadores",children:[r.jsx("span",{className:"arrow","aria-hidden":"true",children:r.jsx(Da,{size:13})}),r.jsx("span",{children:sr?`${ct.length} ${ct.length===1?"estação":"estações"} na unidade`:"Ocultar estações"})]}),r.jsxs(Cw,{id:"rmm-bottom-dock",$collapsed:sr,"aria-hidden":sr,children:[r.jsxs($w,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"dock-title",children:le((be==null?void 0:be.name)||"Unidade")}),r.jsxs("div",{className:"dock-sub",children:[ms.length," de ",ct.length," estações"]})]}),r.jsxs("div",{className:"search-wrap",children:[r.jsx("span",{className:"search-icon",children:r.jsx(Va,{size:13})}),r.jsx("input",{className:"dock-search",type:"text","aria-label":"Filtrar estações por hostname, usuário, IP ou setor",placeholder:"Filtrar hostname, usuário, IP...",value:$n,onChange:p=>Os(p.target.value)})]})]}),ms.length===0&&r.jsxs("div",{style:{fontSize:"0.78rem",color:ce.colors.textSecondary,display:"flex",alignItems:"center",gap:"12px"},children:[r.jsx("span",{children:"Nenhuma estação encontrada nesta unidade."}),((fl=e.user)==null?void 0:fl.role)!=="DEMO"&&r.jsx("button",{type:"button",onClick:Sn,style:{background:"transparent",border:"none",padding:0,cursor:"pointer",color:ce.colors.brandPrimary,textDecoration:"underline",fontWeight:600,fontSize:"inherit"},children:"Baixar Agente (.exe)"})]}),ms.map(p=>{const S=ce.colors.status[p.health_status]||ce.colors.status.NORMAL,x=(at==null?void 0:at.id)===p.id,C=Math.min(100,Math.max(0,Number(p.cpu_usage_pct||0))),F=Math.min(100,Math.max(0,Number(p.ram_usage_pct||0))),ye=Math.min(100,Math.max(0,Number(p.disk_usage_pct||0))),ve=Math.max(0,Math.floor(Number(p.idle_seconds||0))),rn=Tp(p.agent_version,"2.3.0"),Pt=rp(p,Pn),At=p.last_seen_at?Math.max(0,Math.floor((Pn-new Date(p.last_seen_at).getTime())/1e3)):0,xs=Pt.isInactive24h?`Inativo >24h (${Ni(Pt.seconds)})`:p.health_status==="OFFLINE"?`Desligado há ${Ni(At)}`:rn?`Ativo (${p.agent_version||"2.2.0"})`:ve<180?`Em uso (${Ni(ve)})`:`Ocioso há ${Ni(ve)}`,ys=Pt.isInactive24h?ce.colors.status.CRITICAL:p.health_status==="OFFLINE"?ce.colors.status.OFFLINE:ve<180?ce.colors.status.NORMAL:ce.colors.status.WARNING,qs=p.health_status==="NORMAL"?"Online":p.health_status==="WARNING"?"Atenção":p.health_status==="CRITICAL"?"Crítico":"Offline";return r.jsxs(Iw,{type:"button",$selected:x,$inact:Pt.isInactive24h,$prnOk:!!p.spooler_running,onClick:()=>{g(p.id),or(p),Ke("FOCUS"),qr()},children:[r.jsxs("div",{className:"n-top",children:[r.jsxs("span",{className:"n-sector",children:[r.jsx(vc,{$color:S}),p.sector_code]}),r.jsx("span",{children:qs})]}),r.jsxs("div",{className:"n-host",title:p.logged_user&&p.health_status!=="OFFLINE"?`${p.hostname} · ${p.logged_user}`:p.hostname,children:[r.jsx("span",{children:rt==="USER"&&p.health_status!=="OFFLINE"&&p.logged_user?p.logged_user:p.hostname}),r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[Number(p.pending_messages_count||0)>0&&r.jsxs("span",{title:`${p.pending_messages_count} mensagem(ns) pendente(s)`,style:{display:"inline-flex",alignItems:"center",gap:2,padding:"0 5px",borderRadius:999,background:"#F0FDFA",border:"1px solid rgba(15, 118, 110, 0.4)",color:Ba,fontSize:"0.64rem",fontWeight:700},children:[r.jsx(Ho,{size:10}),p.pending_messages_count]}),r.jsx("span",{className:"n-prn",title:p.spooler_running?"Spooler de impressão ativo":"Spooler de impressão parado",children:r.jsx(ts,{size:13})})]})]}),r.jsxs("div",{className:"n-metrics",children:["CPU ",C.toFixed(0),"% · RAM ",F.toFixed(0),"% · ",p.ip_address]}),r.jsxs("div",{className:"n-activity",style:{color:ys},children:[Pt.isInactive24h&&r.jsx(po,{size:12}),r.jsx("span",{children:xs})]}),r.jsxs("div",{className:"n-bars",children:[r.jsx("div",{className:"bar-track",title:`CPU: ${C.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${C}%`,background:ce.colors.status.NORMAL}})}),r.jsx("div",{className:"bar-track",title:`RAM: ${F.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${F}%`,background:ce.colors.brandPrimaryLight}})}),r.jsx("div",{className:"bar-track",title:`Disco: ${ye.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${ye}%`,background:ce.colors.status.OFFLINE}})})]})]},p.id)})]})]})]}),(!Hr||Ls&&ue)&&r.jsx(uw,{onClick:()=>{jr(!0),No()},"aria-hidden":"true"}),Ls&&ue&&r.jsx(Em,{token:e.token,diagnostics:ue,units:J,chatMessages:Pe,taskCatalog:fe,currentUser:e.user||{name:"Operador",role:"VIEWER"},requestedTab:Ht,policySyncNonce:ht,remoteSyncNonce:qt,energySyncNonce:Q,softwareSyncNonce:nr,healthThresholds:is,onManageMachinePolicies:p=>{Cn("POLICIES"),Br(p||null),U("SETTINGS")},onOpenRemoteSettings:()=>{Cn("REMOTE"),U("SETTINGS")},onOpenMachineAudit:((hl=e.user)==null?void 0:hl.role)==="ADMIN_N2"?p=>{p!=null&&p.id&&(xo({machineId:Number(p.id),hostname:p.hostname||"",ipAddress:p.ip_address||"",unitName:p.unit_name||"",sectorName:p.sector_name||"",nonce:Date.now()}),U("MONITORING"))}:null,onDispatchTask:Oi,onLoadPrinters:Ja,onRefreshTelemetryNow:((ml=e.user)==null?void 0:ml.role)==="DEMO"?null:Za,onUpdateMachineAgent:el,onSendMessage:tl,onAckMessages:nl,onUpdateLocation:Di,onDeleteMachine:Ui,onFocusCamera:()=>Ke("FOCUS"),onClose:No})]}):r.jsx(qv,{$lockScroll:V==="MESSAGES",children:r.jsxs(y.Suspense,{fallback:r.jsx(Kv,{children:"Carregando módulo..."}),children:[V==="NETWORK"&&r.jsx(Bv,{units:J,allMachines:Mt,networkDevices:en,energyByUnit:as,nowTimestamp:Pn,socketConnected:bt,onOpenUnitInMap:Bi,onOpenInventoryWithFilter:sl,onOpenMachineChatInMap:nd,onRefreshFleet:()=>Ne(e.token,L,k)}),V==="ANALYTICS"&&r.jsx(Hv,{token:e.token,units:J,allMachines:Mt,networkDevices:en,alerts:De,networkAlerts:Dt,nowTimestamp:Pn,socketConnected:bt,onOpenInventoryWithFilter:sl,onOpenMachineInMap:Kr,onOpenMonitoring:()=>U("MONITORING"),onOpenEnergy:()=>{os("ENERGY"),U("MONITORING")},onRefreshFleet:()=>Ne(e.token,L,k)}),V==="MESSAGES"&&r.jsx(Uv,{token:e.token,currentUser:e.user,units:J,allMachines:E,alerts:De,nowTimestamp:Pn,targetMachineRequest:We,latestMessageEvent:Oe,latestAckEvent:Fe,latestDeliveredEvent:B,latestTaskEvent:M,onOpenMachineInMap:Kr,onRefreshUnits:()=>Ee.getUnits(e.token).then(p=>Z(p.units||[])).catch(()=>{})}),V==="INVENTORY"&&r.jsx(Ov,{token:e.token,units:J,allMachines:E,networkDevices:en,networkSyncNonce:Mr,softwareSyncNonce:nr,hardwareSyncNonce:yr,initialTab:Pr,onConsumeInitialTab:()=>br(null),filterRequest:rr,onConsumeFilterRequest:()=>$t(null),unseenHardwareCount:((gl=e.user)==null?void 0:gl.role)==="ADMIN_N2"?fs:0,onMarkHardwareChangesSeen:td,latestDiscoveryEvent:mt,currentUser:e.user,latestAgentVersion:(ge==null?void 0:ge.latest_version)||"2.18.0-native-exe",inspectedMachineId:It,onInspectMachine:p=>{p!=null&&p.id&&Yn(Number(p.id))},onOpenMachineInMap:Kr,onOpenUnitInMap:(p,S)=>{const x=J.find(C=>Number(C.id)===Number(p));x&&Bi(x),S&&wr(S)},onUpdateLocation:Di,onRevokeMachine:rl,onDeleteMachine:Ui,onRefreshFleet:()=>Ne(e.token,L,k)}),V==="INVENTORY"&&It&&zr&&r.jsxs(r.Fragment,{children:[r.jsx(pw,{onClick:()=>Yn(null),"aria-hidden":"true"}),r.jsx(fw,{"data-inventory-inspector-host":"true",children:r.jsx(Em,{token:e.token,diagnostics:zr,units:J,chatMessages:En,taskCatalog:fe,currentUser:e.user||{name:"Operador",role:"VIEWER"},policySyncNonce:ht,remoteSyncNonce:qt,energySyncNonce:Q,softwareSyncNonce:nr,healthThresholds:is,onManageMachinePolicies:p=>{Cn("POLICIES"),Br(p||null),U("SETTINGS")},onOpenRemoteSettings:()=>{Cn("REMOTE"),U("SETTINGS")},onOpenMachineAudit:((Dn=e.user)==null?void 0:Dn.role)==="ADMIN_N2"?p=>{p!=null&&p.id&&(xo({machineId:Number(p.id),hostname:p.hostname||"",ipAddress:p.ip_address||"",unitName:p.unit_name||"",sectorName:p.sector_name||"",nonce:Date.now()}),U("MONITORING"))}:null,onDispatchTask:async(p,S)=>{const x=await Oi(p);return Hs(p),x},onLoadPrinters:Ja,onRefreshTelemetryNow:((Gs=e.user)==null?void 0:Gs.role)==="DEMO"?null:async p=>{const S=await Za(p);return Hs(p),S},onUpdateMachineAgent:async p=>{const S=await el(p);return Hs(p),S},onSendMessage:async(p,S)=>{const x=await tl(p,S);return Hs(p),x},onAckMessages:async p=>{await nl(p),Qn(S=>S!=null&&S.machine&&Number(S.machine.id)===Number(p)?{...S,machine:{...S.machine,pending_messages_count:0}}:S)},onUpdateLocation:async(p,S)=>{const x=await Di(p,S);return Hs(p),x},onDeleteMachine:async p=>{const S=await Ui(p);return Yn(null),S},onFocusCamera:()=>{gs&&Kr(gs)},onClose:()=>Yn(null)})})]}),V==="MONITORING"&&r.jsx(Fv,{token:e.token,units:J,allMachines:E,alerts:De,networkAlerts:Dt,currentUser:e.user,latestAuditEvent:xe,auditTargetRequest:gn,onConsumeAuditTarget:()=>xo(null),initialTab:Lr,onConsumeInitialTab:()=>os(null),energySyncNonce:Q,unseenAlertsCount:xn,onMarkAlertsSeen:Qo,onOpenMachineInMap:Kr,onOpenEnergySettings:()=>{cn("TARIFF"),Cn("ENERGY"),U("SETTINGS")},onOpenPowerSchedules:()=>{cn("SHUTDOWN"),Cn("ENERGY"),U("SETTINGS")},onRefreshFleet:()=>Ne(e.token,L,k)}),V==="SETTINGS"&&r.jsx(Dv,{token:e.token,currentUser:e.user,units:J,allMachines:E,agentInfo:ge,onDownloadAgent:((ea=e.user)==null?void 0:ea.role)==="DEMO"?null:Sn,onUpdateAllAgents:((ta=e.user)==null?void 0:ta.role)==="ADMIN_N2"?Fi:null,onRevokeMachine:rl,initialSection:Dr,energyInitialSubTab:go,policySyncNonce:ht,remoteSyncNonce:qt,powerSyncNonce:wt,policyTargetMachine:Ps,onClearPolicyTarget:()=>Br(null),healthThresholds:is,onHealthThresholdsUpdated:p=>{p&&Ms(p),Ne(e.token,L,k)}})]})}),r.jsxs(tw,{"aria-label":"Navegação rápida móvel","data-mobile-bottom-nav":"true",children:[r.jsxs(Pa,{type:"button",$active:V==="ANALYTICS",onClick:()=>{gt(!1),U("ANALYTICS")},children:[r.jsx(Du,{size:18}),r.jsx("span",{children:"Dashboard"})]}),r.jsxs(Pa,{type:"button",$active:V==="MAP",onClick:()=>{gt(!1),U("MAP")},children:[r.jsx(Lu,{size:18}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(Pa,{type:"button",$active:V==="MESSAGES",$badgeTone:"msg",onClick:()=>{gt(!1),U("MESSAGES")},children:[r.jsx(Ho,{size:18}),r.jsx("span",{children:"Mensagens"}),Fn>0&&r.jsx("span",{className:"b-badge",children:Fn>99?"99+":Fn})]}),r.jsxs(Pa,{type:"button",$active:V==="INVENTORY",onClick:()=>{gt(!1),U("INVENTORY")},children:[r.jsx(zu,{size:18}),r.jsx("span",{children:"Inventário"})]}),r.jsxs(Pa,{type:"button",$active:V==="NETWORK"||V==="MONITORING"||V==="SETTINGS"||Kt,onClick:()=>gt(p=>!p),children:[r.jsx(lm,{size:18}),r.jsx("span",{children:"Mais"}),xn>0&&r.jsx("span",{className:"b-badge",children:xn>99?"99+":xn})]})]}),Kt&&r.jsx(Zv,{"data-mobile-nav-backdrop":"true",onClick:()=>gt(!1),children:r.jsxs(ew,{role:"dialog","aria-modal":"true","aria-label":"Menu de navegação Pulso RMM","data-mobile-nav-sheet":"true",onClick:p=>p.stopPropagation(),children:[r.jsxs("div",{className:"m-sheet-head",children:[r.jsxs(Wm,{children:[r.jsx(Hc,{size:24}),r.jsxs("div",{className:"brand-copy",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx("span",{style:{fontSize:"0.7rem",color:ce.colors.textSecondary},children:bt?"Tempo real ativo":"Reconectando"})]})]}),r.jsx(Ju,{type:"button",$iconOnly:!0,onClick:()=>gt(!1),"aria-label":"Fechar menu",style:{width:38,height:38},children:r.jsx(Rr,{size:18})})]}),r.jsxs("div",{className:"m-user-card",children:[r.jsx("span",{className:"m-avatar",children:Um(e.user.name)}),r.jsxs("div",{className:"m-user-meta",children:[r.jsx("span",{className:"m-user-name",children:Oc(e.user.name)}),r.jsxs("span",{className:"m-user-role",children:[Xu[e.user.role]||e.user.role," · ",e.user.email]})]})]}),r.jsxs("div",{className:"m-nav-list",children:[r.jsx("span",{className:"m-nav-section-label",children:"Módulos"}),r.jsx(hr,{type:"button",$active:V==="ANALYTICS",onClick:()=>{U("ANALYTICS"),gt(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Du,{size:17}),r.jsx("span",{children:"Dashboard"})]})}),r.jsx(hr,{type:"button",$active:V==="NETWORK",onClick:()=>{U("NETWORK"),gt(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Qa,{size:17}),r.jsx("span",{children:"Rede (NOC)"})]})}),r.jsx(hr,{type:"button",$active:V==="MAP",onClick:()=>{U("MAP"),gt(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Lu,{size:17}),r.jsx("span",{children:"Mapa 3D"})]})}),r.jsxs(hr,{type:"button",$active:V==="MESSAGES",onClick:()=>{U("MESSAGES"),gt(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(Ho,{size:17}),r.jsx("span",{children:"Mensagens"})]}),Fn>0&&r.jsx("span",{className:"item-badge msg",children:Fn})]}),r.jsx(hr,{type:"button",$active:V==="INVENTORY",onClick:()=>{U("INVENTORY"),gt(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(zu,{size:17}),r.jsx("span",{children:"Inventário"})]})}),r.jsxs(hr,{type:"button",$active:V==="MONITORING",onClick:()=>{U("MONITORING"),gt(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(im,{size:17}),r.jsx("span",{children:"Monitoramento"})]}),xn>0&&r.jsx("span",{className:"item-badge",children:xn})]}),r.jsx(hr,{type:"button",$active:V==="SETTINGS",onClick:()=>{U("SETTINGS"),gt(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Ou,{size:17}),r.jsx("span",{children:"Configurações"})]})}),H&&V==="MAP"&&r.jsxs(r.Fragment,{children:[r.jsx("span",{className:"m-nav-section-label",children:"Unidade atual"}),r.jsx(hr,{type:"button",onClick:()=>{gt(!1),re("CREATE_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Pu,{size:17}),r.jsx("span",{children:"Nova unidade de saúde"})]})}),be&&r.jsx(hr,{type:"button",onClick:()=>{gt(!1),re("EDIT_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Lc,{size:17}),r.jsx("span",{children:"Editar unidade selecionada"})]})})]})]}),r.jsxs("div",{className:"m-sheet-footer",children:[((na=e.user)==null?void 0:na.role)!=="DEMO"&&r.jsx(hr,{type:"button",onClick:()=>{gt(!1),Sn()},children:r.jsxs("span",{className:"item-left",children:[r.jsx(sm,{size:17}),r.jsx("span",{children:"Baixar Agente (.exe)"})]})}),((ra=e.user)==null?void 0:ra.role)==="ADMIN_N2"&&r.jsx(hr,{type:"button",onClick:()=>{gt(!1),Cn("AGENTS"),U("SETTINGS")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(vp,{size:17}),r.jsx("span",{children:"Atualizar agentes (OTA)"})]})}),r.jsx(hr,{type:"button",$danger:!0,onClick:()=>{gt(!1),dn("")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(om,{size:17}),r.jsx("span",{children:"Encerrar sessão"})]})})]})]})})]}),r.jsx(Tv,{isOpen:nn.isOpen,initialMode:nn.mode,units:J,activeUnit:be,targetSector:nn.targetSector,machines:ct,onClose:Ae,onCreateUnit:Wi,onUpdateUnit:ko,onDeleteUnit:ll,onCreateSector:Us,onUpdateSector:id,onDeleteSector:ad,onApplyCorporateTemplate:((ti=e.user)==null?void 0:ti.role)==="ADMIN_N2"?al:null,onReorganizeUnitLayout:((xl=e.user)==null?void 0:xl.role)==="ADMIN_N2"?qi:null,defaultFloorLevel:Je!=="ALL"?Number(Je):1}),ls&&V==="MAP"&&r.jsx(ov,{token:e.token,deviceId:ls,currentUser:e.user,syncNonce:Mr,onClose:()=>wr(null),onDeletedDevice:()=>{wr(null),Ne(e.token,L,k)},onUpdatedDevice:()=>Ne(e.token,L,k),onOpenProbeMachine:p=>{wr(null);const S=E.find(x=>Number(x.id)===Number(p));S&&Kr(S)}}),m&&r.jsx(iw,{onClick:()=>v(!1),children:r.jsxs(aw,{onClick:p=>p.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Busca rápida global","data-global-search-modal":"true",children:[r.jsxs("div",{className:"qs-input-row",children:[r.jsx(Va,{size:16}),r.jsx("input",{ref:me,type:"text",placeholder:"Buscar estação por hostname, usuário, IP, MAC, serial ou impressora...",value:w,onChange:p=>{q(p.target.value),O(0)},onKeyDown:p=>{p.key==="ArrowDown"?(p.preventDefault(),O(S=>ir.length===0?0:(S+1)%ir.length)):p.key==="ArrowUp"?(p.preventDefault(),O(S=>ir.length===0?0:(S-1+ir.length)%ir.length)):p.key==="Enter"&&ir[P]&&(p.preventDefault(),ol(ir[P]))}}),r.jsx("kbd",{children:"ESC"})]}),r.jsx("div",{className:"qs-list",children:ir.length===0?r.jsxs("div",{className:"qs-empty",children:["Nenhuma estação ou ativo de rede encontrado para “",w,"”."]}):ir.map((p,S)=>r.jsxs(lw,{type:"button",$dot:p.dot,$active:S===P,onMouseEnter:()=>O(S),onClick:()=>ol(p),children:[r.jsxs("span",{className:"qr-left",children:[r.jsx("span",{className:"qr-dot"}),r.jsxs("span",{className:"qr-copy",children:[r.jsx("span",{className:"qr-title",children:p.title}),r.jsx("span",{className:"qr-sub",children:p.subtitle||"Sem unidade vinculada"})]})]}),r.jsx("span",{className:"qr-right",children:p.right})]},p.key))}),r.jsxs("div",{className:"qs-foot",children:[r.jsx("span",{children:"↑↓ navegar · Enter abrir no Mapa 3D"}),r.jsxs("span",{children:[ir.length," resultado(s)"]})]})]})}),((yl=e.user)==null?void 0:yl.role)==="ADMIN_N2"&&it&&r.jsxs(Rw,{role:"status","aria-live":"polite",$downgrade:!!it.has_downgrade,children:[r.jsxs("div",{className:"toast-head",children:[r.jsxs("span",{className:"toast-badge",children:[r.jsx(po,{size:13}),it.has_downgrade?"REDUÇÃO / REMOÇÃO DE HARDWARE":"ALTERAÇÃO DE HARDWARE"]}),r.jsx("span",{className:"toast-host",children:it.hostname||`PC #${it.machine_id||""}`})]}),r.jsx("div",{className:"toast-msg",children:it.summary||"Alteração física de hardware detectada pela telemetria."}),r.jsxs("div",{className:"toast-actions",children:[r.jsx("button",{type:"button",className:"toast-btn",onClick:()=>vr(null),children:"Fechar"}),r.jsx("button",{type:"button",className:"toast-btn primary",onClick:()=>{br("CHANGES"),U("INVENTORY"),vr(null)},children:"Ver alterações"})]})]})]})}class Mw extends ln.Component{constructor(i){super(i);Ch(this,"handleReload",()=>{window.location.reload()});this.state={hasError:!1,isChunkError:!1,errorMessage:""}}static getDerivedStateFromError(i){return{hasError:!0,isChunkError:fp(i),errorMessage:String((i==null?void 0:i.message)||i||"")}}componentDidCatch(i){fp(i)&&Mp()}render(){if(!this.state.hasError)return this.props.children;const{isChunkError:i,errorMessage:l}=this.state;return r.jsx("div",{style:{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#F6F7F5",padding:"24px",fontFamily:"'IBM Plex Sans', system-ui, -apple-system, sans-serif",color:"#1E2420"},children:r.jsxs("div",{style:{width:"100%",maxWidth:"460px",background:"#FFFFFF",border:"1px solid rgba(30, 36, 32, 0.12)",borderRadius:"14px",padding:"28px",boxShadow:"0 12px 32px rgba(17, 24, 20, 0.08)"},children:[r.jsx("div",{style:{display:"inline-flex",alignItems:"center",gap:"8px",padding:"4px 10px",borderRadius:"999px",background:"rgba(45, 106, 79, 0.1)",color:"#2D6A4F",fontSize:"0.75rem",fontWeight:600,marginBottom:"14px"},children:"Pulso RMM · Atualização do Painel"}),r.jsx("h1",{style:{margin:"0 0 10px",fontSize:"1.2rem",fontWeight:700,color:"#1E2420"},children:i?"Nova versão do painel disponível":"Não foi possível renderizar esta tela"}),r.jsx("p",{style:{margin:"0 0 18px",fontSize:"0.9rem",lineHeight:1.55,color:"#526056"},children:i?"O servidor recebeu uma atualização enquanto esta aba estava aberta. Recarregue o painel para baixar os arquivos mais recentes.":"Ocorreu uma falha inesperada ao carregar este módulo. Clique abaixo para recarregar o painel com segurança."}),!i&&l&&r.jsx("div",{style:{marginBottom:"18px",padding:"10px 12px",borderRadius:"8px",background:"#F6F7F5",border:"1px solid rgba(30, 36, 32, 0.09)",fontFamily:"'IBM Plex Mono', monospace",fontSize:"0.76rem",color:"#526056",wordBreak:"break-word"},children:l}),r.jsx("button",{type:"button",onClick:this.handleReload,style:{width:"100%",padding:"11px 16px",border:"none",borderRadius:"8px",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.9rem",fontWeight:600,cursor:"pointer"},children:"Recarregar painel"})]})})}}dy();Yx.createRoot(document.getElementById("root")).render(r.jsx(ln.StrictMode,{children:r.jsx(Mw,{children:r.jsx(Aw,{})})}));export{F1 as $,Ee as A,qc as B,H1 as C,Ug as D,Va as E,Pv as F,Cm as G,Wc as H,am as I,Fg as J,Ou as K,Pu as L,Ba as M,$m as N,Ib as O,Gc as P,ov as Q,ln as R,Vw as S,Rr as T,mr as U,qo as V,Mv as W,Ii as X,Ei as Y,Vo as Z,Tp as _,zc as a,ts as a0,sm as a1,Da as a2,bp as a3,yc as a4,um as a5,u1 as a6,zw as a7,i1 as a8,_i as a9,Ww as aA,h1 as aB,o1 as aC,Hu as aD,Dg as aE,Lc as aa,Vc as ab,$i as ac,Qa as ad,Ga as ae,Dp as af,zu as ag,Fw as ah,zg as ai,_a as aj,s1 as ak,Ow as al,d1 as am,Lw as an,Og as ao,vp as ap,Uc as aq,B1 as ar,Hc as as,Ot as at,Dw as au,Bw as av,Hw as aw,Uw as ax,ce as ay,Lu as az,Ar as b,qw as c,Hg as d,Ho as e,le as f,Wg as g,N as h,Gw as i,r as j,p1 as k,po as l,fo as m,As as n,f1 as o,ji as p,Gg as q,y as r,Yw as s,Fu as t,rm as u,Kw as v,D1 as w,Yx as x,jp as y,Dx as z};
