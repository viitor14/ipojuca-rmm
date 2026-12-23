const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DigitalTwin3D-09YJIqg8.js","assets/assetLoader-CW4ru7WZ.js","assets/ModelShowcase-z7rpE46t.js","assets/InventoryView-AklGODm-.js","assets/FleetChartsPanel-DjtEnSSg.js","assets/MonitoringAuditView-zQf9L2O3.js","assets/energyInsights-52-dYCLv.js","assets/RemoteRecordingPlayerModal-DMwyM6W9.js","assets/SettingsView-CpcnxLPD.js","assets/NetworkOverviewView-DSiMpryK.js","assets/AnalyticsDashboardView-D1EfulZe.js"])))=>i.map(i=>d[i]);
var Ox=Object.defineProperty;var Fx=(e,o,i)=>o in e?Ox(e,o,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[o]=i;var Ch=(e,o,i)=>Fx(e,typeof o!="symbol"?o+"":o,i);(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))l(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const m of f.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&l(m)}).observe(document,{childList:!0,subtree:!0});function i(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function l(u){if(u.ep)return;u.ep=!0;const f=i(u);fetch(u.href,f)}})();function Dx(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var wu={exports:{}},ja={},Su={exports:{}},et={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $h;function Bx(){if($h)return et;$h=1;var e=Symbol.for("react.element"),o=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.provider"),m=Symbol.for("react.context"),v=Symbol.for("react.forward_ref"),w=Symbol.for("react.suspense"),q=Symbol.for("react.memo"),P=Symbol.for("react.lazy"),L=Symbol.iterator;function J(g){return g===null||typeof g!="object"?null:(g=L&&g[L]||g["@@iterator"],typeof g=="function"?g:null)}var me={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},X=Object.assign,Z={};function M(g,U,de){this.props=g,this.context=U,this.refs=Z,this.updater=de||me}M.prototype.isReactComponent={},M.prototype.setState=function(g,U){if(typeof g!="object"&&typeof g!="function"&&g!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,g,U,"setState")},M.prototype.forceUpdate=function(g){this.updater.enqueueForceUpdate(this,g,"forceUpdate")};function Y(){}Y.prototype=M.prototype;function k(g,U,de){this.props=g,this.context=U,this.refs=Z,this.updater=de||me}var $=k.prototype=new Y;$.constructor=k,X($,M.prototype),$.isPureReactComponent=!0;var W=Array.isArray,H=Object.prototype.hasOwnProperty,ge={current:null},ee={key:!0,ref:!0,__self:!0,__source:!0};function xe(g,U,de){var ue,je={},Pe=null,ae=null;if(U!=null)for(ue in U.ref!==void 0&&(ae=U.ref),U.key!==void 0&&(Pe=""+U.key),U)H.call(U,ue)&&!ee.hasOwnProperty(ue)&&(je[ue]=U[ue]);var fe=arguments.length-2;if(fe===1)je.children=de;else if(1<fe){for(var He=Array(fe),Fe=0;Fe<fe;Fe++)He[Fe]=arguments[Fe+2];je.children=He}if(g&&g.defaultProps)for(ue in fe=g.defaultProps,fe)je[ue]===void 0&&(je[ue]=fe[ue]);return{$$typeof:e,type:g,key:Pe,ref:ae,props:je,_owner:ge.current}}function A(g,U){return{$$typeof:e,type:g.type,key:U,ref:g.ref,props:g.props,_owner:g._owner}}function We(g){return typeof g=="object"&&g!==null&&g.$$typeof===e}function we(g){var U={"=":"=0",":":"=2"};return"$"+g.replace(/[=:]/g,function(de){return U[de]})}var Le=/\/+/g;function ie(g,U){return typeof g=="object"&&g!==null&&g.key!=null?we(""+g.key):U.toString(36)}function Oe(g,U,de,ue,je){var Pe=typeof g;(Pe==="undefined"||Pe==="boolean")&&(g=null);var ae=!1;if(g===null)ae=!0;else switch(Pe){case"string":case"number":ae=!0;break;case"object":switch(g.$$typeof){case e:case o:ae=!0}}if(ae)return ae=g,je=je(ae),g=ue===""?"."+ie(ae,0):ue,W(je)?(de="",g!=null&&(de=g.replace(Le,"$&/")+"/"),Oe(je,U,de,"",function(Fe){return Fe})):je!=null&&(We(je)&&(je=A(je,de+(!je.key||ae&&ae.key===je.key?"":(""+je.key).replace(Le,"$&/")+"/")+g)),U.push(je)),1;if(ae=0,ue=ue===""?".":ue+":",W(g))for(var fe=0;fe<g.length;fe++){Pe=g[fe];var He=ue+ie(Pe,fe);ae+=Oe(Pe,U,de,He,je)}else if(He=J(g),typeof He=="function")for(g=He.call(g),fe=0;!(Pe=g.next()).done;)Pe=Pe.value,He=ue+ie(Pe,fe++),ae+=Oe(Pe,U,de,He,je);else if(Pe==="object")throw U=String(g),Error("Objects are not valid as a React child (found: "+(U==="[object Object]"?"object with keys {"+Object.keys(g).join(", ")+"}":U)+"). If you meant to render a collection of children, use an array instead.");return ae}function dt(g,U,de){if(g==null)return g;var ue=[],je=0;return Oe(g,ue,"","",function(Pe){return U.call(de,Pe,je++)}),ue}function D(g){if(g._status===-1){var U=g._result;U=U(),U.then(function(de){(g._status===0||g._status===-1)&&(g._status=1,g._result=de)},function(de){(g._status===0||g._status===-1)&&(g._status=2,g._result=de)}),g._status===-1&&(g._status=0,g._result=U)}if(g._status===1)return g._result.default;throw g._result}var Te={current:null},T={transition:null},G={ReactCurrentDispatcher:Te,ReactCurrentBatchConfig:T,ReactCurrentOwner:ge};function I(){throw Error("act(...) is not supported in production builds of React.")}return et.Children={map:dt,forEach:function(g,U,de){dt(g,function(){U.apply(this,arguments)},de)},count:function(g){var U=0;return dt(g,function(){U++}),U},toArray:function(g){return dt(g,function(U){return U})||[]},only:function(g){if(!We(g))throw Error("React.Children.only expected to receive a single React element child.");return g}},et.Component=M,et.Fragment=i,et.Profiler=u,et.PureComponent=k,et.StrictMode=l,et.Suspense=w,et.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=G,et.act=I,et.cloneElement=function(g,U,de){if(g==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+g+".");var ue=X({},g.props),je=g.key,Pe=g.ref,ae=g._owner;if(U!=null){if(U.ref!==void 0&&(Pe=U.ref,ae=ge.current),U.key!==void 0&&(je=""+U.key),g.type&&g.type.defaultProps)var fe=g.type.defaultProps;for(He in U)H.call(U,He)&&!ee.hasOwnProperty(He)&&(ue[He]=U[He]===void 0&&fe!==void 0?fe[He]:U[He])}var He=arguments.length-2;if(He===1)ue.children=de;else if(1<He){fe=Array(He);for(var Fe=0;Fe<He;Fe++)fe[Fe]=arguments[Fe+2];ue.children=fe}return{$$typeof:e,type:g.type,key:je,ref:Pe,props:ue,_owner:ae}},et.createContext=function(g){return g={$$typeof:m,_currentValue:g,_currentValue2:g,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},g.Provider={$$typeof:f,_context:g},g.Consumer=g},et.createElement=xe,et.createFactory=function(g){var U=xe.bind(null,g);return U.type=g,U},et.createRef=function(){return{current:null}},et.forwardRef=function(g){return{$$typeof:v,render:g}},et.isValidElement=We,et.lazy=function(g){return{$$typeof:P,_payload:{_status:-1,_result:g},_init:D}},et.memo=function(g,U){return{$$typeof:q,type:g,compare:U===void 0?null:U}},et.startTransition=function(g){var U=T.transition;T.transition={};try{g()}finally{T.transition=U}},et.unstable_act=I,et.useCallback=function(g,U){return Te.current.useCallback(g,U)},et.useContext=function(g){return Te.current.useContext(g)},et.useDebugValue=function(){},et.useDeferredValue=function(g){return Te.current.useDeferredValue(g)},et.useEffect=function(g,U){return Te.current.useEffect(g,U)},et.useId=function(){return Te.current.useId()},et.useImperativeHandle=function(g,U,de){return Te.current.useImperativeHandle(g,U,de)},et.useInsertionEffect=function(g,U){return Te.current.useInsertionEffect(g,U)},et.useLayoutEffect=function(g,U){return Te.current.useLayoutEffect(g,U)},et.useMemo=function(g,U){return Te.current.useMemo(g,U)},et.useReducer=function(g,U,de){return Te.current.useReducer(g,U,de)},et.useRef=function(g){return Te.current.useRef(g)},et.useState=function(g){return Te.current.useState(g)},et.useSyncExternalStore=function(g,U,de){return Te.current.useSyncExternalStore(g,U,de)},et.useTransition=function(){return Te.current.useTransition()},et.version="18.3.1",et}var Ih;function jp(){return Ih||(Ih=1,Su.exports=Bx()),Su.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rh;function Hx(){if(Rh)return ja;Rh=1;var e=jp(),o=Symbol.for("react.element"),i=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,u=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,f={key:!0,ref:!0,__self:!0,__source:!0};function m(v,w,q){var P,L={},J=null,me=null;q!==void 0&&(J=""+q),w.key!==void 0&&(J=""+w.key),w.ref!==void 0&&(me=w.ref);for(P in w)l.call(w,P)&&!f.hasOwnProperty(P)&&(L[P]=w[P]);if(v&&v.defaultProps)for(P in w=v.defaultProps,w)L[P]===void 0&&(L[P]=w[P]);return{$$typeof:o,type:v,key:J,ref:me,props:L,_owner:u.current}}return ja.Fragment=i,ja.jsx=m,ja.jsxs=m,ja}var Ah;function Ux(){return Ah||(Ah=1,wu.exports=Hx()),wu.exports}var r=Ux(),y=jp();const nn=Dx(y);var cc={},ju={exports:{}},Wn={},Nu={exports:{}},ku={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Th;function Wx(){return Th||(Th=1,(function(e){function o(T,G){var I=T.length;T.push(G);e:for(;0<I;){var g=I-1>>>1,U=T[g];if(0<u(U,G))T[g]=G,T[I]=U,I=g;else break e}}function i(T){return T.length===0?null:T[0]}function l(T){if(T.length===0)return null;var G=T[0],I=T.pop();if(I!==G){T[0]=I;e:for(var g=0,U=T.length,de=U>>>1;g<de;){var ue=2*(g+1)-1,je=T[ue],Pe=ue+1,ae=T[Pe];if(0>u(je,I))Pe<U&&0>u(ae,je)?(T[g]=ae,T[Pe]=I,g=Pe):(T[g]=je,T[ue]=I,g=ue);else if(Pe<U&&0>u(ae,I))T[g]=ae,T[Pe]=I,g=Pe;else break e}}return G}function u(T,G){var I=T.sortIndex-G.sortIndex;return I!==0?I:T.id-G.id}if(typeof performance=="object"&&typeof performance.now=="function"){var f=performance;e.unstable_now=function(){return f.now()}}else{var m=Date,v=m.now();e.unstable_now=function(){return m.now()-v}}var w=[],q=[],P=1,L=null,J=3,me=!1,X=!1,Z=!1,M=typeof setTimeout=="function"?setTimeout:null,Y=typeof clearTimeout=="function"?clearTimeout:null,k=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function $(T){for(var G=i(q);G!==null;){if(G.callback===null)l(q);else if(G.startTime<=T)l(q),G.sortIndex=G.expirationTime,o(w,G);else break;G=i(q)}}function W(T){if(Z=!1,$(T),!X)if(i(w)!==null)X=!0,D(H);else{var G=i(q);G!==null&&Te(W,G.startTime-T)}}function H(T,G){X=!1,Z&&(Z=!1,Y(xe),xe=-1),me=!0;var I=J;try{for($(G),L=i(w);L!==null&&(!(L.expirationTime>G)||T&&!we());){var g=L.callback;if(typeof g=="function"){L.callback=null,J=L.priorityLevel;var U=g(L.expirationTime<=G);G=e.unstable_now(),typeof U=="function"?L.callback=U:L===i(w)&&l(w),$(G)}else l(w);L=i(w)}if(L!==null)var de=!0;else{var ue=i(q);ue!==null&&Te(W,ue.startTime-G),de=!1}return de}finally{L=null,J=I,me=!1}}var ge=!1,ee=null,xe=-1,A=5,We=-1;function we(){return!(e.unstable_now()-We<A)}function Le(){if(ee!==null){var T=e.unstable_now();We=T;var G=!0;try{G=ee(!0,T)}finally{G?ie():(ge=!1,ee=null)}}else ge=!1}var ie;if(typeof k=="function")ie=function(){k(Le)};else if(typeof MessageChannel<"u"){var Oe=new MessageChannel,dt=Oe.port2;Oe.port1.onmessage=Le,ie=function(){dt.postMessage(null)}}else ie=function(){M(Le,0)};function D(T){ee=T,ge||(ge=!0,ie())}function Te(T,G){xe=M(function(){T(e.unstable_now())},G)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(T){T.callback=null},e.unstable_continueExecution=function(){X||me||(X=!0,D(H))},e.unstable_forceFrameRate=function(T){0>T||125<T?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):A=0<T?Math.floor(1e3/T):5},e.unstable_getCurrentPriorityLevel=function(){return J},e.unstable_getFirstCallbackNode=function(){return i(w)},e.unstable_next=function(T){switch(J){case 1:case 2:case 3:var G=3;break;default:G=J}var I=J;J=G;try{return T()}finally{J=I}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(T,G){switch(T){case 1:case 2:case 3:case 4:case 5:break;default:T=3}var I=J;J=T;try{return G()}finally{J=I}},e.unstable_scheduleCallback=function(T,G,I){var g=e.unstable_now();switch(typeof I=="object"&&I!==null?(I=I.delay,I=typeof I=="number"&&0<I?g+I:g):I=g,T){case 1:var U=-1;break;case 2:U=250;break;case 5:U=1073741823;break;case 4:U=1e4;break;default:U=5e3}return U=I+U,T={id:P++,callback:G,priorityLevel:T,startTime:I,expirationTime:U,sortIndex:-1},I>g?(T.sortIndex=I,o(q,T),i(w)===null&&T===i(q)&&(Z?(Y(xe),xe=-1):Z=!0,Te(W,I-g))):(T.sortIndex=U,o(w,T),X||me||(X=!0,D(H))),T},e.unstable_shouldYield=we,e.unstable_wrapCallback=function(T){var G=J;return function(){var I=J;J=G;try{return T.apply(this,arguments)}finally{J=I}}}})(ku)),ku}var Ph;function Vx(){return Ph||(Ph=1,Nu.exports=Wx()),Nu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mh;function Gx(){if(Mh)return Wn;Mh=1;var e=jp(),o=Vx();function i(t){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+t,s=1;s<arguments.length;s++)n+="&args[]="+encodeURIComponent(arguments[s]);return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var l=new Set,u={};function f(t,n){m(t,n),m(t+"Capture",n)}function m(t,n){for(u[t]=n,t=0;t<n.length;t++)l.add(n[t])}var v=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),w=Object.prototype.hasOwnProperty,q=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,P={},L={};function J(t){return w.call(L,t)?!0:w.call(P,t)?!1:q.test(t)?L[t]=!0:(P[t]=!0,!1)}function me(t,n,s,a){if(s!==null&&s.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return a?!1:s!==null?!s.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function X(t,n,s,a){if(n===null||typeof n>"u"||me(t,n,s,a))return!0;if(a)return!1;if(s!==null)switch(s.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function Z(t,n,s,a,c,d,h){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=a,this.attributeNamespace=c,this.mustUseProperty=s,this.propertyName=t,this.type=n,this.sanitizeURL=d,this.removeEmptyString=h}var M={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){M[t]=new Z(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var n=t[0];M[n]=new Z(n,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){M[t]=new Z(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){M[t]=new Z(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){M[t]=new Z(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){M[t]=new Z(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){M[t]=new Z(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){M[t]=new Z(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){M[t]=new Z(t,5,!1,t.toLowerCase(),null,!1,!1)});var Y=/[\-:]([a-z])/g;function k(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var n=t.replace(Y,k);M[n]=new Z(n,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var n=t.replace(Y,k);M[n]=new Z(n,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var n=t.replace(Y,k);M[n]=new Z(n,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){M[t]=new Z(t,1,!1,t.toLowerCase(),null,!1,!1)}),M.xlinkHref=new Z("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){M[t]=new Z(t,1,!1,t.toLowerCase(),null,!0,!0)});function $(t,n,s,a){var c=M.hasOwnProperty(n)?M[n]:null;(c!==null?c.type!==0:a||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(X(n,s,c,a)&&(s=null),a||c===null?J(n)&&(s===null?t.removeAttribute(n):t.setAttribute(n,""+s)):c.mustUseProperty?t[c.propertyName]=s===null?c.type===3?!1:"":s:(n=c.attributeName,a=c.attributeNamespace,s===null?t.removeAttribute(n):(c=c.type,s=c===3||c===4&&s===!0?"":""+s,a?t.setAttributeNS(a,n,s):t.setAttribute(n,s))))}var W=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,H=Symbol.for("react.element"),ge=Symbol.for("react.portal"),ee=Symbol.for("react.fragment"),xe=Symbol.for("react.strict_mode"),A=Symbol.for("react.profiler"),We=Symbol.for("react.provider"),we=Symbol.for("react.context"),Le=Symbol.for("react.forward_ref"),ie=Symbol.for("react.suspense"),Oe=Symbol.for("react.suspense_list"),dt=Symbol.for("react.memo"),D=Symbol.for("react.lazy"),Te=Symbol.for("react.offscreen"),T=Symbol.iterator;function G(t){return t===null||typeof t!="object"?null:(t=T&&t[T]||t["@@iterator"],typeof t=="function"?t:null)}var I=Object.assign,g;function U(t){if(g===void 0)try{throw Error()}catch(s){var n=s.stack.trim().match(/\n( *(at )?)/);g=n&&n[1]||""}return`
`+g+t}var de=!1;function ue(t,n){if(!t||de)return"";de=!0;var s=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(F){var a=F}Reflect.construct(t,[],n)}else{try{n.call()}catch(F){a=F}t.call(n.prototype)}else{try{throw Error()}catch(F){a=F}t()}}catch(F){if(F&&a&&typeof F.stack=="string"){for(var c=F.stack.split(`
`),d=a.stack.split(`
`),h=c.length-1,b=d.length-1;1<=h&&0<=b&&c[h]!==d[b];)b--;for(;1<=h&&0<=b;h--,b--)if(c[h]!==d[b]){if(h!==1||b!==1)do if(h--,b--,0>b||c[h]!==d[b]){var N=`
`+c[h].replace(" at new "," at ");return t.displayName&&N.includes("<anonymous>")&&(N=N.replace("<anonymous>",t.displayName)),N}while(1<=h&&0<=b);break}}}finally{de=!1,Error.prepareStackTrace=s}return(t=t?t.displayName||t.name:"")?U(t):""}function je(t){switch(t.tag){case 5:return U(t.type);case 16:return U("Lazy");case 13:return U("Suspense");case 19:return U("SuspenseList");case 0:case 2:case 15:return t=ue(t.type,!1),t;case 11:return t=ue(t.type.render,!1),t;case 1:return t=ue(t.type,!0),t;default:return""}}function Pe(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ee:return"Fragment";case ge:return"Portal";case A:return"Profiler";case xe:return"StrictMode";case ie:return"Suspense";case Oe:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case we:return(t.displayName||"Context")+".Consumer";case We:return(t._context.displayName||"Context")+".Provider";case Le:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case dt:return n=t.displayName||null,n!==null?n:Pe(t.type)||"Memo";case D:n=t._payload,t=t._init;try{return Pe(t(n))}catch{}}return null}function ae(t){var n=t.type;switch(t.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=n.render,t=t.displayName||t.name||"",n.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Pe(n);case 8:return n===xe?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function fe(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function He(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Fe(t){var n=He(t)?"checked":"value",s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n),a=""+t[n];if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var c=s.get,d=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(h){a=""+h,d.call(this,h)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(h){a=""+h},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function zt(t){t._valueTracker||(t._valueTracker=Fe(t))}function gt(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var s=n.getValue(),a="";return t&&(a=He(t)?t.checked?"true":"false":t.value),t=a,t!==s?(n.setValue(t),!0):!1}function Ut(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Ke(t,n){var s=n.checked;return I({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:s??t._wrapperState.initialChecked})}function qe(t,n){var s=n.defaultValue==null?"":n.defaultValue,a=n.checked!=null?n.checked:n.defaultChecked;s=fe(n.value!=null?n.value:s),t._wrapperState={initialChecked:a,initialValue:s,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function Je(t,n){n=n.checked,n!=null&&$(t,"checked",n,!1)}function Ue(t,n){Je(t,n);var s=fe(n.value),a=n.type;if(s!=null)a==="number"?(s===0&&t.value===""||t.value!=s)&&(t.value=""+s):t.value!==""+s&&(t.value=""+s);else if(a==="submit"||a==="reset"){t.removeAttribute("value");return}n.hasOwnProperty("value")?V(t,n.type,s):n.hasOwnProperty("defaultValue")&&V(t,n.type,fe(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(t.defaultChecked=!!n.defaultChecked)}function Yt(t,n,s){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var a=n.type;if(!(a!=="submit"&&a!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+t._wrapperState.initialValue,s||n===t.value||(t.value=n),t.defaultValue=n}s=t.name,s!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,s!==""&&(t.name=s)}function V(t,n,s){(n!=="number"||Ut(t.ownerDocument)!==t)&&(s==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+s&&(t.defaultValue=""+s))}var De=Array.isArray;function Ye(t,n,s,a){if(t=t.options,n){n={};for(var c=0;c<s.length;c++)n["$"+s[c]]=!0;for(s=0;s<t.length;s++)c=n.hasOwnProperty("$"+t[s].value),t[s].selected!==c&&(t[s].selected=c),c&&a&&(t[s].defaultSelected=!0)}else{for(s=""+fe(s),n=null,c=0;c<t.length;c++){if(t[c].value===s){t[c].selected=!0,a&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function $t(t,n){if(n.dangerouslySetInnerHTML!=null)throw Error(i(91));return I({},n,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function tt(t,n){var s=n.value;if(s==null){if(s=n.children,n=n.defaultValue,s!=null){if(n!=null)throw Error(i(92));if(De(s)){if(1<s.length)throw Error(i(93));s=s[0]}n=s}n==null&&(n=""),s=n}t._wrapperState={initialValue:fe(s)}}function dn(t,n){var s=fe(n.value),a=fe(n.defaultValue);s!=null&&(s=""+s,s!==t.value&&(t.value=s),n.defaultValue==null&&t.defaultValue!==s&&(t.defaultValue=s)),a!=null&&(t.defaultValue=""+a)}function ot(t){var n=t.textContent;n===t._wrapperState.initialValue&&n!==""&&n!==null&&(t.value=n)}function Lt(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function jt(t,n){return t==null||t==="http://www.w3.org/1999/xhtml"?Lt(n):t==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Rn,un=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,s,a,c){MSApp.execUnsafeLocalFunction(function(){return t(n,s,a,c)})}:t})(function(t,n){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=n;else{for(Rn=Rn||document.createElement("div"),Rn.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=Rn.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;n.firstChild;)t.appendChild(n.firstChild)}});function It(t,n){if(n){var s=t.firstChild;if(s&&s===t.lastChild&&s.nodeType===3){s.nodeValue=n;return}}t.textContent=n}var Dt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},An=["Webkit","ms","Moz","O"];Object.keys(Dt).forEach(function(t){An.forEach(function(n){n=n+t.charAt(0).toUpperCase()+t.substring(1),Dt[n]=Dt[t]})});function Gn(t,n,s){return n==null||typeof n=="boolean"||n===""?"":s||typeof n!="number"||n===0||Dt.hasOwnProperty(t)&&Dt[t]?(""+n).trim():n+"px"}function xn(t,n){t=t.style;for(var s in n)if(n.hasOwnProperty(s)){var a=s.indexOf("--")===0,c=Gn(s,n[s],a);s==="float"&&(s="cssFloat"),a?t.setProperty(s,c):t[s]=c}}var Ot=I({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function qn(t,n){if(n){if(Ot[t]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(i(137,t));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(i(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(i(61))}if(n.style!=null&&typeof n.style!="object")throw Error(i(62))}}function xr(t,n){if(t.indexOf("-")===-1)return typeof n.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Pr=null;function nt(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Q=null,Ge=null,xt=null;function Ks(t){if(t=la(t)){if(typeof Q!="function")throw Error(i(280));var n=t.stateNode;n&&(n=Nl(n),Q(t.stateNode,t.type,n))}}function tr(t){Ge?xt?xt.push(t):xt=[t]:Ge=t}function ro(){if(Ge){var t=Ge,n=xt;if(xt=Ge=null,Ks(t),n)for(t=0;t<n.length;t++)Ks(n[t])}}function yr(t,n){return t(n)}function oo(){}var Mr=!1;function br(t,n,s){if(Mr)return t(n,s);Mr=!0;try{return yr(t,n,s)}finally{Mr=!1,(Ge!==null||xt!==null)&&(oo(),ro())}}function zr(t,n){var s=t.stateNode;if(s===null)return null;var a=Nl(s);if(a===null)return null;s=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break e;default:t=!1}if(t)return null;if(s&&typeof s!="function")throw Error(i(231,n,typeof s));return s}var so=!1;if(v)try{var nr={};Object.defineProperty(nr,"passive",{get:function(){so=!0}}),window.addEventListener("test",nr,nr),window.removeEventListener("test",nr,nr)}catch{so=!1}function Nt(t,n,s,a,c,d,h,b,N){var F=Array.prototype.slice.call(arguments,3);try{n.apply(s,F)}catch(ne){this.onError(ne)}}var kt=!1,Kn=null,Lr=!1,Yn=null,jn={onError:function(t){kt=!0,Kn=t}};function Qn(t,n,s,a,c,d,h,b,N){kt=!1,Kn=null,Nt.apply(jn,arguments)}function Or(t,n,s,a,c,d,h,b,N){if(Qn.apply(this,arguments),kt){if(kt){var F=Kn;kt=!1,Kn=null}else throw Error(i(198));Lr||(Lr=!0,Yn=F)}}function st(t){var n=t,s=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(s=n.return),t=n.return;while(t)}return n.tag===3?s:null}function vr(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function K(t){if(st(t)!==t)throw Error(i(188))}function Ys(t){var n=t.alternate;if(!n){if(n=st(t),n===null)throw Error(i(188));return n!==t?null:t}for(var s=t,a=n;;){var c=s.return;if(c===null)break;var d=c.alternate;if(d===null){if(a=c.return,a!==null){s=a;continue}break}if(c.child===d.child){for(d=c.child;d;){if(d===s)return K(c),t;if(d===a)return K(c),n;d=d.sibling}throw Error(i(188))}if(s.return!==a.return)s=c,a=d;else{for(var h=!1,b=c.child;b;){if(b===s){h=!0,s=c,a=d;break}if(b===a){h=!0,a=c,s=d;break}b=b.sibling}if(!h){for(b=d.child;b;){if(b===s){h=!0,s=d,a=c;break}if(b===a){h=!0,a=d,s=c;break}b=b.sibling}if(!h)throw Error(i(189))}}if(s.alternate!==a)throw Error(i(190))}if(s.tag!==3)throw Error(i(188));return s.stateNode.current===s?t:n}function io(t){return t=Ys(t),t!==null?Mo(t):null}function Mo(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var n=Mo(t);if(n!==null)return n;t=t.sibling}return null}var gs=o.unstable_scheduleCallback,rn=o.unstable_cancelCallback,ao=o.unstable_shouldYield,Fr=o.unstable_requestPaint,pt=o.unstable_now,Xn=o.unstable_getCurrentPriorityLevel,lo=o.unstable_ImmediatePriority,wr=o.unstable_UserBlockingPriority,Dr=o.unstable_NormalPriority,Nn=o.unstable_LowPriority,zo=o.unstable_IdlePriority,Br=null,pn=null;function xs(t){if(pn&&typeof pn.onCommitFiberRoot=="function")try{pn.onCommitFiberRoot(Br,t,void 0,(t.current.flags&128)===128)}catch{}}var Wt=Math.clz32?Math.clz32:Oo,ft=Math.log,Lo=Math.LN2;function Oo(t){return t>>>=0,t===0?32:31-(ft(t)/Lo|0)|0}var Sr=64,co=4194304;function kn(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Fo(t,n){var s=t.pendingLanes;if(s===0)return 0;var a=0,c=t.suspendedLanes,d=t.pingedLanes,h=s&268435455;if(h!==0){var b=h&~c;b!==0?a=kn(b):(d&=h,d!==0&&(a=kn(d)))}else h=s&~c,h!==0?a=kn(h):d!==0&&(a=kn(d));if(a===0)return 0;if(n!==0&&n!==a&&(n&c)===0&&(c=a&-a,d=n&-n,c>=d||c===16&&(d&4194240)!==0))return n;if((a&4)!==0&&(a|=s&16),n=t.entangledLanes,n!==0)for(t=t.entanglements,n&=a;0<n;)s=31-Wt(n),c=1<<s,a|=t[s],n&=~c;return a}function rr(t,n){switch(t){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Li(t,n){for(var s=t.suspendedLanes,a=t.pingedLanes,c=t.expirationTimes,d=t.pendingLanes;0<d;){var h=31-Wt(d),b=1<<h,N=c[h];N===-1?((b&s)===0||(b&a)!==0)&&(c[h]=rr(b,n)):N<=n&&(t.expiredLanes|=b),d&=~b}}function Hr(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function jr(){var t=Sr;return Sr<<=1,(Sr&4194240)===0&&(Sr=64),t}function Ur(t){for(var n=[],s=0;31>s;s++)n.push(t);return n}function Qt(t,n,s){t.pendingLanes|=n,n!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,n=31-Wt(n),t[n]=s}function ys(t,n){var s=t.pendingLanes&~n;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=n,t.mutableReadLanes&=n,t.entangledLanes&=n,n=t.entanglements;var a=t.eventTimes;for(t=t.expirationTimes;0<s;){var c=31-Wt(s),d=1<<c;n[c]=0,a[c]=-1,t[c]=-1,s&=~d}}function Wr(t,n){var s=t.entangledLanes|=n;for(t=t.entanglements;s;){var a=31-Wt(s),c=1<<a;c&n|t[a]&n&&(t[a]|=n),s&=~c}}var Ze=0;function Vr(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var Tn,Do,bs,vs,uo,Bo=!1,Xt=[],Pn=null,on=null,yn=null,j=new Map,B=new Map,re=[],Re="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ve(t,n){switch(t){case"focusin":case"focusout":Pn=null;break;case"dragenter":case"dragleave":on=null;break;case"mouseover":case"mouseout":yn=null;break;case"pointerover":case"pointerout":j.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":B.delete(n.pointerId)}}function $e(t,n,s,a,c,d){return t===null||t.nativeEvent!==d?(t={blockedOn:n,domEventName:s,eventSystemFlags:a,nativeEvent:d,targetContainers:[c]},n!==null&&(n=la(n),n!==null&&Do(n)),t):(t.eventSystemFlags|=a,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function he(t,n,s,a,c){switch(n){case"focusin":return Pn=$e(Pn,t,n,s,a,c),!0;case"dragenter":return on=$e(on,t,n,s,a,c),!0;case"mouseover":return yn=$e(yn,t,n,s,a,c),!0;case"pointerover":var d=c.pointerId;return j.set(d,$e(j.get(d)||null,t,n,s,a,c)),!0;case"gotpointercapture":return d=c.pointerId,B.set(d,$e(B.get(d)||null,t,n,s,a,c)),!0}return!1}function Qe(t){var n=Cs(t.target);if(n!==null){var s=st(n);if(s!==null){if(n=s.tag,n===13){if(n=vr(s),n!==null){t.blockedOn=n,uo(t.priority,function(){bs(s)});return}}else if(n===3&&s.stateNode.current.memoizedState.isDehydrated){t.blockedOn=s.tag===3?s.stateNode.containerInfo:null;return}}}t.blockedOn=null}function _t(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var s=ht(t.domEventName,t.eventSystemFlags,n[0],t.nativeEvent);if(s===null){s=t.nativeEvent;var a=new s.constructor(s.type,s);Pr=a,s.target.dispatchEvent(a),Pr=null}else return n=la(s),n!==null&&Do(n),t.blockedOn=s,!1;n.shift()}return!0}function Ne(t,n,s){_t(t)&&s.delete(n)}function Rt(){Bo=!1,Pn!==null&&_t(Pn)&&(Pn=null),on!==null&&_t(on)&&(on=null),yn!==null&&_t(yn)&&(yn=null),j.forEach(Ne),B.forEach(Ne)}function at(t,n){t.blockedOn===n&&(t.blockedOn=null,Bo||(Bo=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Rt)))}function bt(t){function n(c){return at(c,t)}if(0<Xt.length){at(Xt[0],t);for(var s=1;s<Xt.length;s++){var a=Xt[s];a.blockedOn===t&&(a.blockedOn=null)}}for(Pn!==null&&at(Pn,t),on!==null&&at(on,t),yn!==null&&at(yn,t),j.forEach(n),B.forEach(n),s=0;s<re.length;s++)a=re[s],a.blockedOn===t&&(a.blockedOn=null);for(;0<re.length&&(s=re[0],s.blockedOn===null);)Qe(s),s.blockedOn===null&&re.shift()}var be=W.ReactCurrentBatchConfig,_n=!0;function Ho(t,n,s,a){var c=Ze,d=be.transition;be.transition=null;try{Ze=1,or(t,n,s,a)}finally{Ze=c,be.transition=d}}function po(t,n,s,a){var c=Ze,d=be.transition;be.transition=null;try{Ze=4,or(t,n,s,a)}finally{Ze=c,be.transition=d}}function or(t,n,s,a){if(_n){var c=ht(t,n,s,a);if(c===null)ud(t,n,a,it,s),Ve(t,a);else if(he(c,t,n,s,a))a.stopPropagation();else if(Ve(t,a),n&4&&-1<Re.indexOf(t)){for(;c!==null;){var d=la(c);if(d!==null&&Tn(d),d=ht(t,n,s,a),d===null&&ud(t,n,a,it,s),d===c)break;c=d}c!==null&&a.stopPropagation()}else ud(t,n,a,null,s)}}var it=null;function ht(t,n,s,a){if(it=null,t=nt(a),t=Cs(t),t!==null)if(n=st(t),n===null)t=null;else if(s=n.tag,s===13){if(t=vr(n),t!==null)return t;t=null}else if(s===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null);return it=t,null}function Bt(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Xn()){case lo:return 1;case wr:return 4;case Dr:case Nn:return 16;case zo:return 536870912;default:return 16}default:return 16}}var Mn=null,Gr=null,zn=null;function ws(){if(zn)return zn;var t,n=Gr,s=n.length,a,c="value"in Mn?Mn.value:Mn.textContent,d=c.length;for(t=0;t<s&&n[t]===c[t];t++);var h=s-t;for(a=1;a<=h&&n[s-a]===c[d-a];a++);return zn=c.slice(t,1<a?1-a:void 0)}function fn(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Qs(){return!0}function Ln(){return!1}function Vt(t){function n(s,a,c,d,h){this._reactName=s,this._targetInst=c,this.type=a,this.nativeEvent=d,this.target=h,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(s=t[b],this[b]=s?s(d):d[b]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?Qs:Ln,this.isPropagationStopped=Ln,this}return I(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var s=this.nativeEvent;s&&(s.preventDefault?s.preventDefault():typeof s.returnValue!="unknown"&&(s.returnValue=!1),this.isDefaultPrevented=Qs)},stopPropagation:function(){var s=this.nativeEvent;s&&(s.stopPropagation?s.stopPropagation():typeof s.cancelBubble!="unknown"&&(s.cancelBubble=!0),this.isPropagationStopped=Qs)},persist:function(){},isPersistent:Qs}),n}var hn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},fo=Vt(hn),ho=I({},hn,{view:0,detail:0}),td=Vt(ho),mo,mt,go,Xs=I({},ho,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Hi,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==go&&(go&&t.type==="mousemove"?(mo=t.screenX-go.screenX,mt=t.screenY-go.screenY):mt=mo=0,go=t),mo)},movementY:function(t){return"movementY"in t?t.movementY:mt}}),Oi=Vt(Xs),Ja=I({},Xs,{dataTransfer:0}),Za=Vt(Ja),el=I({},ho,{relatedTarget:0}),Fi=Vt(el),tl=I({},hn,{animationName:0,elapsedTime:0,pseudoElement:0}),nl=Vt(tl),Di=I({},hn,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),rl=Vt(Di),qr=I({},hn,{data:0}),Kr=Vt(qr),Bi={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ol={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},nd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function rd(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=nd[t])?!!n[t]:!1}function Hi(){return rd}var od=I({},ho,{key:function(t){if(t.key){var n=Bi[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=fn(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?ol[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Hi,charCode:function(t){return t.type==="keypress"?fn(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?fn(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Js=Vt(od),Ss=I({},Xs,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),xo=Vt(Ss),Uo=I({},ho,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Hi}),js=Vt(Uo),Ns=I({},hn,{propertyName:0,elapsedTime:0,pseudoElement:0}),sd=Vt(Ns),sr=I({},Xs,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),sl=Vt(sr),Ui=[9,13,27,32],Wi=v&&"CompositionEvent"in window,ks=null;v&&"documentMode"in document&&(ks=document.documentMode);var il=v&&"TextEvent"in window&&!ks,Vi=v&&(!Wi||ks&&8<ks&&11>=ks),Gi=" ",al=!1;function qi(t,n){switch(t){case"keyup":return Ui.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ll(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Wo=!1;function id(t,n){switch(t){case"compositionend":return ll(n);case"keypress":return n.which!==32?null:(al=!0,Gi);case"textInput":return t=n.data,t===Gi&&al?null:t;default:return null}}function ad(t,n){if(Wo)return t==="compositionend"||!Wi&&qi(t,n)?(t=ws(),zn=Gr=Mn=null,Wo=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Vi&&n.locale!=="ko"?null:n.data;default:return null}}var cl={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ki(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!cl[t.type]:n==="textarea"}function Yi(t,n,s,a){tr(a),n=wl(n,"onChange"),0<n.length&&(s=new fo("onChange","change",null,s,a),t.push({event:s,listeners:n}))}var Vo=null,Go=null;function dl(t){Up(t,0)}function _s(t){var n=oi(t);if(gt(n))return t}function ul(t,n){if(t==="change")return n}var Qi=!1;if(v){var Zs;if(v){var ei="oninput"in document;if(!ei){var Xi=document.createElement("div");Xi.setAttribute("oninput","return;"),ei=typeof Xi.oninput=="function"}Zs=ei}else Zs=!1;Qi=Zs&&(!document.documentMode||9<document.documentMode)}function Ji(){Vo&&(Vo.detachEvent("onpropertychange",Zi),Go=Vo=null)}function Zi(t){if(t.propertyName==="value"&&_s(Go)){var n=[];Yi(n,Go,t,nt(t)),br(dl,n)}}function pl(t,n,s){t==="focusin"?(Ji(),Vo=n,Go=s,Vo.attachEvent("onpropertychange",Zi)):t==="focusout"&&Ji()}function fl(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return _s(Go)}function hl(t,n){if(t==="click")return _s(n)}function ml(t,n){if(t==="input"||t==="change")return _s(n)}function gl(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var On=typeof Object.is=="function"?Object.is:gl;function qo(t,n){if(On(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var s=Object.keys(t),a=Object.keys(n);if(s.length!==a.length)return!1;for(a=0;a<s.length;a++){var c=s[a];if(!w.call(n,c)||!On(t[c],n[c]))return!1}return!0}function ea(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function ta(t,n){var s=ea(t);t=0;for(var a;s;){if(s.nodeType===3){if(a=t+s.textContent.length,t<=n&&a>=n)return{node:s,offset:n-t};t=a}e:{for(;s;){if(s.nextSibling){s=s.nextSibling;break e}s=s.parentNode}s=void 0}s=ea(s)}}function na(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?na(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function ra(){for(var t=window,n=Ut();n instanceof t.HTMLIFrameElement;){try{var s=typeof n.contentWindow.location.href=="string"}catch{s=!1}if(s)t=n.contentWindow;else break;n=Ut(t.document)}return n}function ti(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}function xl(t){var n=ra(),s=t.focusedElem,a=t.selectionRange;if(n!==s&&s&&s.ownerDocument&&na(s.ownerDocument.documentElement,s)){if(a!==null&&ti(s)){if(n=a.start,t=a.end,t===void 0&&(t=n),"selectionStart"in s)s.selectionStart=n,s.selectionEnd=Math.min(t,s.value.length);else if(t=(n=s.ownerDocument||document)&&n.defaultView||window,t.getSelection){t=t.getSelection();var c=s.textContent.length,d=Math.min(a.start,c);a=a.end===void 0?d:Math.min(a.end,c),!t.extend&&d>a&&(c=a,a=d,d=c),c=ta(s,d);var h=ta(s,a);c&&h&&(t.rangeCount!==1||t.anchorNode!==c.node||t.anchorOffset!==c.offset||t.focusNode!==h.node||t.focusOffset!==h.offset)&&(n=n.createRange(),n.setStart(c.node,c.offset),t.removeAllRanges(),d>a?(t.addRange(n),t.extend(h.node,h.offset)):(n.setEnd(h.node,h.offset),t.addRange(n)))}}for(n=[],t=s;t=t.parentNode;)t.nodeType===1&&n.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<n.length;s++)t=n[s],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var yl=v&&"documentMode"in document&&11>=document.documentMode,p=null,S=null,x=null,_=!1;function O(t,n,s){var a=s.window===s?s.document:s.nodeType===9?s:s.ownerDocument;_||p==null||p!==Ut(a)||(a=p,"selectionStart"in a&&ti(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),x&&qo(x,a)||(x=a,a=wl(S,"onSelect"),0<a.length&&(n=new fo("onSelect","select",null,n,s),t.push({event:n,listeners:a}),n.target=p)))}function ye(t,n){var s={};return s[t.toLowerCase()]=n.toLowerCase(),s["Webkit"+t]="webkit"+n,s["Moz"+t]="moz"+n,s}var ve={animationend:ye("Animation","AnimationEnd"),animationiteration:ye("Animation","AnimationIteration"),animationstart:ye("Animation","AnimationStart"),transitionend:ye("Transition","TransitionEnd")},Jt={},At={};v&&(At=document.createElement("div").style,"AnimationEvent"in window||(delete ve.animationend.animation,delete ve.animationiteration.animation,delete ve.animationstart.animation),"TransitionEvent"in window||delete ve.transitionend.transition);function Et(t){if(Jt[t])return Jt[t];if(!ve[t])return t;var n=ve[t],s;for(s in n)if(n.hasOwnProperty(s)&&s in At)return Jt[t]=n[s];return t}var yo=Et("animationend"),bo=Et("animationiteration"),Ko=Et("animationstart"),bl=Et("transitionend"),vo=new Map,Es="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ir(t,n){vo.set(t,n),f(n,[t])}for(var ld=0;ld<Es.length;ld++){var cd=Es[ld],qg=cd.toLowerCase(),Kg=cd[0].toUpperCase()+cd.slice(1);ir(qg,"on"+Kg)}ir(yo,"onAnimationEnd"),ir(bo,"onAnimationIteration"),ir(Ko,"onAnimationStart"),ir("dblclick","onDoubleClick"),ir("focusin","onFocus"),ir("focusout","onBlur"),ir(bl,"onTransitionEnd"),m("onMouseEnter",["mouseout","mouseover"]),m("onMouseLeave",["mouseout","mouseover"]),m("onPointerEnter",["pointerout","pointerover"]),m("onPointerLeave",["pointerout","pointerover"]),f("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),f("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),f("onBeforeInput",["compositionend","keypress","textInput","paste"]),f("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var oa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Yg=new Set("cancel close invalid load scroll toggle".split(" ").concat(oa));function Hp(t,n,s){var a=t.type||"unknown-event";t.currentTarget=s,Or(a,n,void 0,t),t.currentTarget=null}function Up(t,n){n=(n&4)!==0;for(var s=0;s<t.length;s++){var a=t[s],c=a.event;a=a.listeners;e:{var d=void 0;if(n)for(var h=a.length-1;0<=h;h--){var b=a[h],N=b.instance,F=b.currentTarget;if(b=b.listener,N!==d&&c.isPropagationStopped())break e;Hp(c,b,F),d=N}else for(h=0;h<a.length;h++){if(b=a[h],N=b.instance,F=b.currentTarget,b=b.listener,N!==d&&c.isPropagationStopped())break e;Hp(c,b,F),d=N}}}if(Lr)throw t=Yn,Lr=!1,Yn=null,t}function vt(t,n){var s=n[xd];s===void 0&&(s=n[xd]=new Set);var a=t+"__bubble";s.has(a)||(Wp(n,t,2,!1),s.add(a))}function dd(t,n,s){var a=0;n&&(a|=4),Wp(s,t,a,n)}var vl="_reactListening"+Math.random().toString(36).slice(2);function sa(t){if(!t[vl]){t[vl]=!0,l.forEach(function(s){s!=="selectionchange"&&(Yg.has(s)||dd(s,!1,t),dd(s,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[vl]||(n[vl]=!0,dd("selectionchange",!1,n))}}function Wp(t,n,s,a){switch(Bt(n)){case 1:var c=Ho;break;case 4:c=po;break;default:c=or}s=c.bind(null,n,s,t),c=void 0,!so||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),a?c!==void 0?t.addEventListener(n,s,{capture:!0,passive:c}):t.addEventListener(n,s,!0):c!==void 0?t.addEventListener(n,s,{passive:c}):t.addEventListener(n,s,!1)}function ud(t,n,s,a,c){var d=a;if((n&1)===0&&(n&2)===0&&a!==null)e:for(;;){if(a===null)return;var h=a.tag;if(h===3||h===4){var b=a.stateNode.containerInfo;if(b===c||b.nodeType===8&&b.parentNode===c)break;if(h===4)for(h=a.return;h!==null;){var N=h.tag;if((N===3||N===4)&&(N=h.stateNode.containerInfo,N===c||N.nodeType===8&&N.parentNode===c))return;h=h.return}for(;b!==null;){if(h=Cs(b),h===null)return;if(N=h.tag,N===5||N===6){a=d=h;continue e}b=b.parentNode}}a=a.return}br(function(){var F=d,ne=nt(s),oe=[];e:{var te=vo.get(t);if(te!==void 0){var Se=fo,Ee=t;switch(t){case"keypress":if(fn(s)===0)break e;case"keydown":case"keyup":Se=Js;break;case"focusin":Ee="focus",Se=Fi;break;case"focusout":Ee="blur",Se=Fi;break;case"beforeblur":case"afterblur":Se=Fi;break;case"click":if(s.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Se=Oi;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Se=Za;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Se=js;break;case yo:case bo:case Ko:Se=nl;break;case bl:Se=sd;break;case"scroll":Se=td;break;case"wheel":Se=sl;break;case"copy":case"cut":case"paste":Se=rl;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Se=xo}var Ce=(n&4)!==0,Ht=!Ce&&t==="scroll",R=Ce?te!==null?te+"Capture":null:te;Ce=[];for(var C=F,z;C!==null;){z=C;var pe=z.stateNode;if(z.tag===5&&pe!==null&&(z=pe,R!==null&&(pe=zr(C,R),pe!=null&&Ce.push(ia(C,pe,z)))),Ht)break;C=C.return}0<Ce.length&&(te=new Se(te,Ee,null,s,ne),oe.push({event:te,listeners:Ce}))}}if((n&7)===0){e:{if(te=t==="mouseover"||t==="pointerover",Se=t==="mouseout"||t==="pointerout",te&&s!==Pr&&(Ee=s.relatedTarget||s.fromElement)&&(Cs(Ee)||Ee[wo]))break e;if((Se||te)&&(te=ne.window===ne?ne:(te=ne.ownerDocument)?te.defaultView||te.parentWindow:window,Se?(Ee=s.relatedTarget||s.toElement,Se=F,Ee=Ee?Cs(Ee):null,Ee!==null&&(Ht=st(Ee),Ee!==Ht||Ee.tag!==5&&Ee.tag!==6)&&(Ee=null)):(Se=null,Ee=F),Se!==Ee)){if(Ce=Oi,pe="onMouseLeave",R="onMouseEnter",C="mouse",(t==="pointerout"||t==="pointerover")&&(Ce=xo,pe="onPointerLeave",R="onPointerEnter",C="pointer"),Ht=Se==null?te:oi(Se),z=Ee==null?te:oi(Ee),te=new Ce(pe,C+"leave",Se,s,ne),te.target=Ht,te.relatedTarget=z,pe=null,Cs(ne)===F&&(Ce=new Ce(R,C+"enter",Ee,s,ne),Ce.target=z,Ce.relatedTarget=Ht,pe=Ce),Ht=pe,Se&&Ee)t:{for(Ce=Se,R=Ee,C=0,z=Ce;z;z=ni(z))C++;for(z=0,pe=R;pe;pe=ni(pe))z++;for(;0<C-z;)Ce=ni(Ce),C--;for(;0<z-C;)R=ni(R),z--;for(;C--;){if(Ce===R||R!==null&&Ce===R.alternate)break t;Ce=ni(Ce),R=ni(R)}Ce=null}else Ce=null;Se!==null&&Vp(oe,te,Se,Ce,!1),Ee!==null&&Ht!==null&&Vp(oe,Ht,Ee,Ce,!0)}}e:{if(te=F?oi(F):window,Se=te.nodeName&&te.nodeName.toLowerCase(),Se==="select"||Se==="input"&&te.type==="file")var Ie=ul;else if(Ki(te))if(Qi)Ie=ml;else{Ie=fl;var Me=pl}else(Se=te.nodeName)&&Se.toLowerCase()==="input"&&(te.type==="checkbox"||te.type==="radio")&&(Ie=hl);if(Ie&&(Ie=Ie(t,F))){Yi(oe,Ie,s,ne);break e}Me&&Me(t,te,F),t==="focusout"&&(Me=te._wrapperState)&&Me.controlled&&te.type==="number"&&V(te,"number",te.value)}switch(Me=F?oi(F):window,t){case"focusin":(Ki(Me)||Me.contentEditable==="true")&&(p=Me,S=F,x=null);break;case"focusout":x=S=p=null;break;case"mousedown":_=!0;break;case"contextmenu":case"mouseup":case"dragend":_=!1,O(oe,s,ne);break;case"selectionchange":if(yl)break;case"keydown":case"keyup":O(oe,s,ne)}var ze;if(Wi)e:{switch(t){case"compositionstart":var Be="onCompositionStart";break e;case"compositionend":Be="onCompositionEnd";break e;case"compositionupdate":Be="onCompositionUpdate";break e}Be=void 0}else Wo?qi(t,s)&&(Be="onCompositionEnd"):t==="keydown"&&s.keyCode===229&&(Be="onCompositionStart");Be&&(Vi&&s.locale!=="ko"&&(Wo||Be!=="onCompositionStart"?Be==="onCompositionEnd"&&Wo&&(ze=ws()):(Mn=ne,Gr="value"in Mn?Mn.value:Mn.textContent,Wo=!0)),Me=wl(F,Be),0<Me.length&&(Be=new Kr(Be,t,null,s,ne),oe.push({event:Be,listeners:Me}),ze?Be.data=ze:(ze=ll(s),ze!==null&&(Be.data=ze)))),(ze=il?id(t,s):ad(t,s))&&(F=wl(F,"onBeforeInput"),0<F.length&&(ne=new Kr("onBeforeInput","beforeinput",null,s,ne),oe.push({event:ne,listeners:F}),ne.data=ze))}Up(oe,n)})}function ia(t,n,s){return{instance:t,listener:n,currentTarget:s}}function wl(t,n){for(var s=n+"Capture",a=[];t!==null;){var c=t,d=c.stateNode;c.tag===5&&d!==null&&(c=d,d=zr(t,s),d!=null&&a.unshift(ia(t,d,c)),d=zr(t,n),d!=null&&a.push(ia(t,d,c))),t=t.return}return a}function ni(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Vp(t,n,s,a,c){for(var d=n._reactName,h=[];s!==null&&s!==a;){var b=s,N=b.alternate,F=b.stateNode;if(N!==null&&N===a)break;b.tag===5&&F!==null&&(b=F,c?(N=zr(s,d),N!=null&&h.unshift(ia(s,N,b))):c||(N=zr(s,d),N!=null&&h.push(ia(s,N,b)))),s=s.return}h.length!==0&&t.push({event:n,listeners:h})}var Qg=/\r\n?/g,Xg=/\u0000|\uFFFD/g;function Gp(t){return(typeof t=="string"?t:""+t).replace(Qg,`
`).replace(Xg,"")}function Sl(t,n,s){if(n=Gp(n),Gp(t)!==n&&s)throw Error(i(425))}function jl(){}var pd=null,fd=null;function hd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var md=typeof setTimeout=="function"?setTimeout:void 0,Jg=typeof clearTimeout=="function"?clearTimeout:void 0,qp=typeof Promise=="function"?Promise:void 0,Zg=typeof queueMicrotask=="function"?queueMicrotask:typeof qp<"u"?function(t){return qp.resolve(null).then(t).catch(ex)}:md;function ex(t){setTimeout(function(){throw t})}function gd(t,n){var s=n,a=0;do{var c=s.nextSibling;if(t.removeChild(s),c&&c.nodeType===8)if(s=c.data,s==="/$"){if(a===0){t.removeChild(c),bt(n);return}a--}else s!=="$"&&s!=="$?"&&s!=="$!"||a++;s=c}while(s);bt(n)}function Yo(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return t}function Kp(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var s=t.data;if(s==="$"||s==="$!"||s==="$?"){if(n===0)return t;n--}else s==="/$"&&n++}t=t.previousSibling}return null}var ri=Math.random().toString(36).slice(2),Yr="__reactFiber$"+ri,aa="__reactProps$"+ri,wo="__reactContainer$"+ri,xd="__reactEvents$"+ri,tx="__reactListeners$"+ri,nx="__reactHandles$"+ri;function Cs(t){var n=t[Yr];if(n)return n;for(var s=t.parentNode;s;){if(n=s[wo]||s[Yr]){if(s=n.alternate,n.child!==null||s!==null&&s.child!==null)for(t=Kp(t);t!==null;){if(s=t[Yr])return s;t=Kp(t)}return n}t=s,s=t.parentNode}return null}function la(t){return t=t[Yr]||t[wo],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function oi(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(i(33))}function Nl(t){return t[aa]||null}var yd=[],si=-1;function Qo(t){return{current:t}}function wt(t){0>si||(t.current=yd[si],yd[si]=null,si--)}function yt(t,n){si++,yd[si]=t.current,t.current=n}var Xo={},bn=Qo(Xo),Fn=Qo(!1),$s=Xo;function ii(t,n){var s=t.type.contextTypes;if(!s)return Xo;var a=t.stateNode;if(a&&a.__reactInternalMemoizedUnmaskedChildContext===n)return a.__reactInternalMemoizedMaskedChildContext;var c={},d;for(d in s)c[d]=n[d];return a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=n,t.__reactInternalMemoizedMaskedChildContext=c),c}function Dn(t){return t=t.childContextTypes,t!=null}function kl(){wt(Fn),wt(bn)}function Yp(t,n,s){if(bn.current!==Xo)throw Error(i(168));yt(bn,n),yt(Fn,s)}function Qp(t,n,s){var a=t.stateNode;if(n=n.childContextTypes,typeof a.getChildContext!="function")return s;a=a.getChildContext();for(var c in a)if(!(c in n))throw Error(i(108,ae(t)||"Unknown",c));return I({},s,a)}function _l(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Xo,$s=bn.current,yt(bn,t),yt(Fn,Fn.current),!0}function Xp(t,n,s){var a=t.stateNode;if(!a)throw Error(i(169));s?(t=Qp(t,n,$s),a.__reactInternalMemoizedMergedChildContext=t,wt(Fn),wt(bn),yt(bn,t)):wt(Fn),yt(Fn,s)}var So=null,El=!1,bd=!1;function Jp(t){So===null?So=[t]:So.push(t)}function rx(t){El=!0,Jp(t)}function Jo(){if(!bd&&So!==null){bd=!0;var t=0,n=Ze;try{var s=So;for(Ze=1;t<s.length;t++){var a=s[t];do a=a(!0);while(a!==null)}So=null,El=!1}catch(c){throw So!==null&&(So=So.slice(t+1)),gs(lo,Jo),c}finally{Ze=n,bd=!1}}return null}var ai=[],li=0,Cl=null,$l=0,ar=[],lr=0,Is=null,jo=1,No="";function Rs(t,n){ai[li++]=$l,ai[li++]=Cl,Cl=t,$l=n}function Zp(t,n,s){ar[lr++]=jo,ar[lr++]=No,ar[lr++]=Is,Is=t;var a=jo;t=No;var c=32-Wt(a)-1;a&=~(1<<c),s+=1;var d=32-Wt(n)+c;if(30<d){var h=c-c%5;d=(a&(1<<h)-1).toString(32),a>>=h,c-=h,jo=1<<32-Wt(n)+c|s<<c|a,No=d+t}else jo=1<<d|s<<c|a,No=t}function vd(t){t.return!==null&&(Rs(t,1),Zp(t,1,0))}function wd(t){for(;t===Cl;)Cl=ai[--li],ai[li]=null,$l=ai[--li],ai[li]=null;for(;t===Is;)Is=ar[--lr],ar[lr]=null,No=ar[--lr],ar[lr]=null,jo=ar[--lr],ar[lr]=null}var Jn=null,Zn=null,Ct=!1,Nr=null;function ef(t,n){var s=pr(5,null,null,0);s.elementType="DELETED",s.stateNode=n,s.return=t,n=t.deletions,n===null?(t.deletions=[s],t.flags|=16):n.push(s)}function tf(t,n){switch(t.tag){case 5:var s=t.type;return n=n.nodeType!==1||s.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(t.stateNode=n,Jn=t,Zn=Yo(n.firstChild),!0):!1;case 6:return n=t.pendingProps===""||n.nodeType!==3?null:n,n!==null?(t.stateNode=n,Jn=t,Zn=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(s=Is!==null?{id:jo,overflow:No}:null,t.memoizedState={dehydrated:n,treeContext:s,retryLane:1073741824},s=pr(18,null,null,0),s.stateNode=n,s.return=t,t.child=s,Jn=t,Zn=null,!0):!1;default:return!1}}function Sd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function jd(t){if(Ct){var n=Zn;if(n){var s=n;if(!tf(t,n)){if(Sd(t))throw Error(i(418));n=Yo(s.nextSibling);var a=Jn;n&&tf(t,n)?ef(a,s):(t.flags=t.flags&-4097|2,Ct=!1,Jn=t)}}else{if(Sd(t))throw Error(i(418));t.flags=t.flags&-4097|2,Ct=!1,Jn=t}}}function nf(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Jn=t}function Il(t){if(t!==Jn)return!1;if(!Ct)return nf(t),Ct=!0,!1;var n;if((n=t.tag!==3)&&!(n=t.tag!==5)&&(n=t.type,n=n!=="head"&&n!=="body"&&!hd(t.type,t.memoizedProps)),n&&(n=Zn)){if(Sd(t))throw rf(),Error(i(418));for(;n;)ef(t,n),n=Yo(n.nextSibling)}if(nf(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(i(317));e:{for(t=t.nextSibling,n=0;t;){if(t.nodeType===8){var s=t.data;if(s==="/$"){if(n===0){Zn=Yo(t.nextSibling);break e}n--}else s!=="$"&&s!=="$!"&&s!=="$?"||n++}t=t.nextSibling}Zn=null}}else Zn=Jn?Yo(t.stateNode.nextSibling):null;return!0}function rf(){for(var t=Zn;t;)t=Yo(t.nextSibling)}function ci(){Zn=Jn=null,Ct=!1}function Nd(t){Nr===null?Nr=[t]:Nr.push(t)}var ox=W.ReactCurrentBatchConfig;function ca(t,n,s){if(t=s.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(s._owner){if(s=s._owner,s){if(s.tag!==1)throw Error(i(309));var a=s.stateNode}if(!a)throw Error(i(147,t));var c=a,d=""+t;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===d?n.ref:(n=function(h){var b=c.refs;h===null?delete b[d]:b[d]=h},n._stringRef=d,n)}if(typeof t!="string")throw Error(i(284));if(!s._owner)throw Error(i(290,t))}return t}function Rl(t,n){throw t=Object.prototype.toString.call(n),Error(i(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t))}function of(t){var n=t._init;return n(t._payload)}function sf(t){function n(R,C){if(t){var z=R.deletions;z===null?(R.deletions=[C],R.flags|=16):z.push(C)}}function s(R,C){if(!t)return null;for(;C!==null;)n(R,C),C=C.sibling;return null}function a(R,C){for(R=new Map;C!==null;)C.key!==null?R.set(C.key,C):R.set(C.index,C),C=C.sibling;return R}function c(R,C){return R=is(R,C),R.index=0,R.sibling=null,R}function d(R,C,z){return R.index=z,t?(z=R.alternate,z!==null?(z=z.index,z<C?(R.flags|=2,C):z):(R.flags|=2,C)):(R.flags|=1048576,C)}function h(R){return t&&R.alternate===null&&(R.flags|=2),R}function b(R,C,z,pe){return C===null||C.tag!==6?(C=mu(z,R.mode,pe),C.return=R,C):(C=c(C,z),C.return=R,C)}function N(R,C,z,pe){var Ie=z.type;return Ie===ee?ne(R,C,z.props.children,pe,z.key):C!==null&&(C.elementType===Ie||typeof Ie=="object"&&Ie!==null&&Ie.$$typeof===D&&of(Ie)===C.type)?(pe=c(C,z.props),pe.ref=ca(R,C,z),pe.return=R,pe):(pe=tc(z.type,z.key,z.props,null,R.mode,pe),pe.ref=ca(R,C,z),pe.return=R,pe)}function F(R,C,z,pe){return C===null||C.tag!==4||C.stateNode.containerInfo!==z.containerInfo||C.stateNode.implementation!==z.implementation?(C=gu(z,R.mode,pe),C.return=R,C):(C=c(C,z.children||[]),C.return=R,C)}function ne(R,C,z,pe,Ie){return C===null||C.tag!==7?(C=Fs(z,R.mode,pe,Ie),C.return=R,C):(C=c(C,z),C.return=R,C)}function oe(R,C,z){if(typeof C=="string"&&C!==""||typeof C=="number")return C=mu(""+C,R.mode,z),C.return=R,C;if(typeof C=="object"&&C!==null){switch(C.$$typeof){case H:return z=tc(C.type,C.key,C.props,null,R.mode,z),z.ref=ca(R,null,C),z.return=R,z;case ge:return C=gu(C,R.mode,z),C.return=R,C;case D:var pe=C._init;return oe(R,pe(C._payload),z)}if(De(C)||G(C))return C=Fs(C,R.mode,z,null),C.return=R,C;Rl(R,C)}return null}function te(R,C,z,pe){var Ie=C!==null?C.key:null;if(typeof z=="string"&&z!==""||typeof z=="number")return Ie!==null?null:b(R,C,""+z,pe);if(typeof z=="object"&&z!==null){switch(z.$$typeof){case H:return z.key===Ie?N(R,C,z,pe):null;case ge:return z.key===Ie?F(R,C,z,pe):null;case D:return Ie=z._init,te(R,C,Ie(z._payload),pe)}if(De(z)||G(z))return Ie!==null?null:ne(R,C,z,pe,null);Rl(R,z)}return null}function Se(R,C,z,pe,Ie){if(typeof pe=="string"&&pe!==""||typeof pe=="number")return R=R.get(z)||null,b(C,R,""+pe,Ie);if(typeof pe=="object"&&pe!==null){switch(pe.$$typeof){case H:return R=R.get(pe.key===null?z:pe.key)||null,N(C,R,pe,Ie);case ge:return R=R.get(pe.key===null?z:pe.key)||null,F(C,R,pe,Ie);case D:var Me=pe._init;return Se(R,C,z,Me(pe._payload),Ie)}if(De(pe)||G(pe))return R=R.get(z)||null,ne(C,R,pe,Ie,null);Rl(C,pe)}return null}function Ee(R,C,z,pe){for(var Ie=null,Me=null,ze=C,Be=C=0,ln=null;ze!==null&&Be<z.length;Be++){ze.index>Be?(ln=ze,ze=null):ln=ze.sibling;var ct=te(R,ze,z[Be],pe);if(ct===null){ze===null&&(ze=ln);break}t&&ze&&ct.alternate===null&&n(R,ze),C=d(ct,C,Be),Me===null?Ie=ct:Me.sibling=ct,Me=ct,ze=ln}if(Be===z.length)return s(R,ze),Ct&&Rs(R,Be),Ie;if(ze===null){for(;Be<z.length;Be++)ze=oe(R,z[Be],pe),ze!==null&&(C=d(ze,C,Be),Me===null?Ie=ze:Me.sibling=ze,Me=ze);return Ct&&Rs(R,Be),Ie}for(ze=a(R,ze);Be<z.length;Be++)ln=Se(ze,R,Be,z[Be],pe),ln!==null&&(t&&ln.alternate!==null&&ze.delete(ln.key===null?Be:ln.key),C=d(ln,C,Be),Me===null?Ie=ln:Me.sibling=ln,Me=ln);return t&&ze.forEach(function(as){return n(R,as)}),Ct&&Rs(R,Be),Ie}function Ce(R,C,z,pe){var Ie=G(z);if(typeof Ie!="function")throw Error(i(150));if(z=Ie.call(z),z==null)throw Error(i(151));for(var Me=Ie=null,ze=C,Be=C=0,ln=null,ct=z.next();ze!==null&&!ct.done;Be++,ct=z.next()){ze.index>Be?(ln=ze,ze=null):ln=ze.sibling;var as=te(R,ze,ct.value,pe);if(as===null){ze===null&&(ze=ln);break}t&&ze&&as.alternate===null&&n(R,ze),C=d(as,C,Be),Me===null?Ie=as:Me.sibling=as,Me=as,ze=ln}if(ct.done)return s(R,ze),Ct&&Rs(R,Be),Ie;if(ze===null){for(;!ct.done;Be++,ct=z.next())ct=oe(R,ct.value,pe),ct!==null&&(C=d(ct,C,Be),Me===null?Ie=ct:Me.sibling=ct,Me=ct);return Ct&&Rs(R,Be),Ie}for(ze=a(R,ze);!ct.done;Be++,ct=z.next())ct=Se(ze,R,Be,ct.value,pe),ct!==null&&(t&&ct.alternate!==null&&ze.delete(ct.key===null?Be:ct.key),C=d(ct,C,Be),Me===null?Ie=ct:Me.sibling=ct,Me=ct);return t&&ze.forEach(function(Lx){return n(R,Lx)}),Ct&&Rs(R,Be),Ie}function Ht(R,C,z,pe){if(typeof z=="object"&&z!==null&&z.type===ee&&z.key===null&&(z=z.props.children),typeof z=="object"&&z!==null){switch(z.$$typeof){case H:e:{for(var Ie=z.key,Me=C;Me!==null;){if(Me.key===Ie){if(Ie=z.type,Ie===ee){if(Me.tag===7){s(R,Me.sibling),C=c(Me,z.props.children),C.return=R,R=C;break e}}else if(Me.elementType===Ie||typeof Ie=="object"&&Ie!==null&&Ie.$$typeof===D&&of(Ie)===Me.type){s(R,Me.sibling),C=c(Me,z.props),C.ref=ca(R,Me,z),C.return=R,R=C;break e}s(R,Me);break}else n(R,Me);Me=Me.sibling}z.type===ee?(C=Fs(z.props.children,R.mode,pe,z.key),C.return=R,R=C):(pe=tc(z.type,z.key,z.props,null,R.mode,pe),pe.ref=ca(R,C,z),pe.return=R,R=pe)}return h(R);case ge:e:{for(Me=z.key;C!==null;){if(C.key===Me)if(C.tag===4&&C.stateNode.containerInfo===z.containerInfo&&C.stateNode.implementation===z.implementation){s(R,C.sibling),C=c(C,z.children||[]),C.return=R,R=C;break e}else{s(R,C);break}else n(R,C);C=C.sibling}C=gu(z,R.mode,pe),C.return=R,R=C}return h(R);case D:return Me=z._init,Ht(R,C,Me(z._payload),pe)}if(De(z))return Ee(R,C,z,pe);if(G(z))return Ce(R,C,z,pe);Rl(R,z)}return typeof z=="string"&&z!==""||typeof z=="number"?(z=""+z,C!==null&&C.tag===6?(s(R,C.sibling),C=c(C,z),C.return=R,R=C):(s(R,C),C=mu(z,R.mode,pe),C.return=R,R=C),h(R)):s(R,C)}return Ht}var di=sf(!0),af=sf(!1),Al=Qo(null),Tl=null,ui=null,kd=null;function _d(){kd=ui=Tl=null}function Ed(t){var n=Al.current;wt(Al),t._currentValue=n}function Cd(t,n,s){for(;t!==null;){var a=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),t===s)break;t=t.return}}function pi(t,n){Tl=t,kd=ui=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&n)!==0&&(Bn=!0),t.firstContext=null)}function cr(t){var n=t._currentValue;if(kd!==t)if(t={context:t,memoizedValue:n,next:null},ui===null){if(Tl===null)throw Error(i(308));ui=t,Tl.dependencies={lanes:0,firstContext:t}}else ui=ui.next=t;return n}var As=null;function $d(t){As===null?As=[t]:As.push(t)}function lf(t,n,s,a){var c=n.interleaved;return c===null?(s.next=s,$d(n)):(s.next=c.next,c.next=s),n.interleaved=s,ko(t,a)}function ko(t,n){t.lanes|=n;var s=t.alternate;for(s!==null&&(s.lanes|=n),s=t,t=t.return;t!==null;)t.childLanes|=n,s=t.alternate,s!==null&&(s.childLanes|=n),s=t,t=t.return;return s.tag===3?s.stateNode:null}var Zo=!1;function Id(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function cf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function _o(t,n){return{eventTime:t,lane:n,tag:0,payload:null,callback:null,next:null}}function es(t,n,s){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(lt&2)!==0){var c=a.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),a.pending=n,ko(t,s)}return c=a.interleaved,c===null?(n.next=n,$d(a)):(n.next=c.next,c.next=n),a.interleaved=n,ko(t,s)}function Pl(t,n,s){if(n=n.updateQueue,n!==null&&(n=n.shared,(s&4194240)!==0)){var a=n.lanes;a&=t.pendingLanes,s|=a,n.lanes=s,Wr(t,s)}}function df(t,n){var s=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,s===a)){var c=null,d=null;if(s=s.firstBaseUpdate,s!==null){do{var h={eventTime:s.eventTime,lane:s.lane,tag:s.tag,payload:s.payload,callback:s.callback,next:null};d===null?c=d=h:d=d.next=h,s=s.next}while(s!==null);d===null?c=d=n:d=d.next=n}else c=d=n;s={baseState:a.baseState,firstBaseUpdate:c,lastBaseUpdate:d,shared:a.shared,effects:a.effects},t.updateQueue=s;return}t=s.lastBaseUpdate,t===null?s.firstBaseUpdate=n:t.next=n,s.lastBaseUpdate=n}function Ml(t,n,s,a){var c=t.updateQueue;Zo=!1;var d=c.firstBaseUpdate,h=c.lastBaseUpdate,b=c.shared.pending;if(b!==null){c.shared.pending=null;var N=b,F=N.next;N.next=null,h===null?d=F:h.next=F,h=N;var ne=t.alternate;ne!==null&&(ne=ne.updateQueue,b=ne.lastBaseUpdate,b!==h&&(b===null?ne.firstBaseUpdate=F:b.next=F,ne.lastBaseUpdate=N))}if(d!==null){var oe=c.baseState;h=0,ne=F=N=null,b=d;do{var te=b.lane,Se=b.eventTime;if((a&te)===te){ne!==null&&(ne=ne.next={eventTime:Se,lane:0,tag:b.tag,payload:b.payload,callback:b.callback,next:null});e:{var Ee=t,Ce=b;switch(te=n,Se=s,Ce.tag){case 1:if(Ee=Ce.payload,typeof Ee=="function"){oe=Ee.call(Se,oe,te);break e}oe=Ee;break e;case 3:Ee.flags=Ee.flags&-65537|128;case 0:if(Ee=Ce.payload,te=typeof Ee=="function"?Ee.call(Se,oe,te):Ee,te==null)break e;oe=I({},oe,te);break e;case 2:Zo=!0}}b.callback!==null&&b.lane!==0&&(t.flags|=64,te=c.effects,te===null?c.effects=[b]:te.push(b))}else Se={eventTime:Se,lane:te,tag:b.tag,payload:b.payload,callback:b.callback,next:null},ne===null?(F=ne=Se,N=oe):ne=ne.next=Se,h|=te;if(b=b.next,b===null){if(b=c.shared.pending,b===null)break;te=b,b=te.next,te.next=null,c.lastBaseUpdate=te,c.shared.pending=null}}while(!0);if(ne===null&&(N=oe),c.baseState=N,c.firstBaseUpdate=F,c.lastBaseUpdate=ne,n=c.shared.interleaved,n!==null){c=n;do h|=c.lane,c=c.next;while(c!==n)}else d===null&&(c.shared.lanes=0);Ms|=h,t.lanes=h,t.memoizedState=oe}}function uf(t,n,s){if(t=n.effects,n.effects=null,t!==null)for(n=0;n<t.length;n++){var a=t[n],c=a.callback;if(c!==null){if(a.callback=null,a=s,typeof c!="function")throw Error(i(191,c));c.call(a)}}}var da={},Qr=Qo(da),ua=Qo(da),pa=Qo(da);function Ts(t){if(t===da)throw Error(i(174));return t}function Rd(t,n){switch(yt(pa,n),yt(ua,t),yt(Qr,da),t=n.nodeType,t){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:jt(null,"");break;default:t=t===8?n.parentNode:n,n=t.namespaceURI||null,t=t.tagName,n=jt(n,t)}wt(Qr),yt(Qr,n)}function fi(){wt(Qr),wt(ua),wt(pa)}function pf(t){Ts(pa.current);var n=Ts(Qr.current),s=jt(n,t.type);n!==s&&(yt(ua,t),yt(Qr,s))}function Ad(t){ua.current===t&&(wt(Qr),wt(ua))}var Tt=Qo(0);function zl(t){for(var n=t;n!==null;){if(n.tag===13){var s=n.memoizedState;if(s!==null&&(s=s.dehydrated,s===null||s.data==="$?"||s.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Td=[];function Pd(){for(var t=0;t<Td.length;t++)Td[t]._workInProgressVersionPrimary=null;Td.length=0}var Ll=W.ReactCurrentDispatcher,Md=W.ReactCurrentBatchConfig,Ps=0,Pt=null,Zt=null,sn=null,Ol=!1,fa=!1,ha=0,sx=0;function vn(){throw Error(i(321))}function zd(t,n){if(n===null)return!1;for(var s=0;s<n.length&&s<t.length;s++)if(!On(t[s],n[s]))return!1;return!0}function Ld(t,n,s,a,c,d){if(Ps=d,Pt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Ll.current=t===null||t.memoizedState===null?cx:dx,t=s(a,c),fa){d=0;do{if(fa=!1,ha=0,25<=d)throw Error(i(301));d+=1,sn=Zt=null,n.updateQueue=null,Ll.current=ux,t=s(a,c)}while(fa)}if(Ll.current=Bl,n=Zt!==null&&Zt.next!==null,Ps=0,sn=Zt=Pt=null,Ol=!1,n)throw Error(i(300));return t}function Od(){var t=ha!==0;return ha=0,t}function Xr(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?Pt.memoizedState=sn=t:sn=sn.next=t,sn}function dr(){if(Zt===null){var t=Pt.alternate;t=t!==null?t.memoizedState:null}else t=Zt.next;var n=sn===null?Pt.memoizedState:sn.next;if(n!==null)sn=n,Zt=t;else{if(t===null)throw Error(i(310));Zt=t,t={memoizedState:Zt.memoizedState,baseState:Zt.baseState,baseQueue:Zt.baseQueue,queue:Zt.queue,next:null},sn===null?Pt.memoizedState=sn=t:sn=sn.next=t}return sn}function ma(t,n){return typeof n=="function"?n(t):n}function Fd(t){var n=dr(),s=n.queue;if(s===null)throw Error(i(311));s.lastRenderedReducer=t;var a=Zt,c=a.baseQueue,d=s.pending;if(d!==null){if(c!==null){var h=c.next;c.next=d.next,d.next=h}a.baseQueue=c=d,s.pending=null}if(c!==null){d=c.next,a=a.baseState;var b=h=null,N=null,F=d;do{var ne=F.lane;if((Ps&ne)===ne)N!==null&&(N=N.next={lane:0,action:F.action,hasEagerState:F.hasEagerState,eagerState:F.eagerState,next:null}),a=F.hasEagerState?F.eagerState:t(a,F.action);else{var oe={lane:ne,action:F.action,hasEagerState:F.hasEagerState,eagerState:F.eagerState,next:null};N===null?(b=N=oe,h=a):N=N.next=oe,Pt.lanes|=ne,Ms|=ne}F=F.next}while(F!==null&&F!==d);N===null?h=a:N.next=b,On(a,n.memoizedState)||(Bn=!0),n.memoizedState=a,n.baseState=h,n.baseQueue=N,s.lastRenderedState=a}if(t=s.interleaved,t!==null){c=t;do d=c.lane,Pt.lanes|=d,Ms|=d,c=c.next;while(c!==t)}else c===null&&(s.lanes=0);return[n.memoizedState,s.dispatch]}function Dd(t){var n=dr(),s=n.queue;if(s===null)throw Error(i(311));s.lastRenderedReducer=t;var a=s.dispatch,c=s.pending,d=n.memoizedState;if(c!==null){s.pending=null;var h=c=c.next;do d=t(d,h.action),h=h.next;while(h!==c);On(d,n.memoizedState)||(Bn=!0),n.memoizedState=d,n.baseQueue===null&&(n.baseState=d),s.lastRenderedState=d}return[d,a]}function ff(){}function hf(t,n){var s=Pt,a=dr(),c=n(),d=!On(a.memoizedState,c);if(d&&(a.memoizedState=c,Bn=!0),a=a.queue,Bd(xf.bind(null,s,a,t),[t]),a.getSnapshot!==n||d||sn!==null&&sn.memoizedState.tag&1){if(s.flags|=2048,ga(9,gf.bind(null,s,a,c,n),void 0,null),an===null)throw Error(i(349));(Ps&30)!==0||mf(s,n,c)}return c}function mf(t,n,s){t.flags|=16384,t={getSnapshot:n,value:s},n=Pt.updateQueue,n===null?(n={lastEffect:null,stores:null},Pt.updateQueue=n,n.stores=[t]):(s=n.stores,s===null?n.stores=[t]:s.push(t))}function gf(t,n,s,a){n.value=s,n.getSnapshot=a,yf(n)&&bf(t)}function xf(t,n,s){return s(function(){yf(n)&&bf(t)})}function yf(t){var n=t.getSnapshot;t=t.value;try{var s=n();return!On(t,s)}catch{return!0}}function bf(t){var n=ko(t,1);n!==null&&Cr(n,t,1,-1)}function vf(t){var n=Xr();return typeof t=="function"&&(t=t()),n.memoizedState=n.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ma,lastRenderedState:t},n.queue=t,t=t.dispatch=lx.bind(null,Pt,t),[n.memoizedState,t]}function ga(t,n,s,a){return t={tag:t,create:n,destroy:s,deps:a,next:null},n=Pt.updateQueue,n===null?(n={lastEffect:null,stores:null},Pt.updateQueue=n,n.lastEffect=t.next=t):(s=n.lastEffect,s===null?n.lastEffect=t.next=t:(a=s.next,s.next=t,t.next=a,n.lastEffect=t)),t}function wf(){return dr().memoizedState}function Fl(t,n,s,a){var c=Xr();Pt.flags|=t,c.memoizedState=ga(1|n,s,void 0,a===void 0?null:a)}function Dl(t,n,s,a){var c=dr();a=a===void 0?null:a;var d=void 0;if(Zt!==null){var h=Zt.memoizedState;if(d=h.destroy,a!==null&&zd(a,h.deps)){c.memoizedState=ga(n,s,d,a);return}}Pt.flags|=t,c.memoizedState=ga(1|n,s,d,a)}function Sf(t,n){return Fl(8390656,8,t,n)}function Bd(t,n){return Dl(2048,8,t,n)}function jf(t,n){return Dl(4,2,t,n)}function Nf(t,n){return Dl(4,4,t,n)}function kf(t,n){if(typeof n=="function")return t=t(),n(t),function(){n(null)};if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function _f(t,n,s){return s=s!=null?s.concat([t]):null,Dl(4,4,kf.bind(null,n,t),s)}function Hd(){}function Ef(t,n){var s=dr();n=n===void 0?null:n;var a=s.memoizedState;return a!==null&&n!==null&&zd(n,a[1])?a[0]:(s.memoizedState=[t,n],t)}function Cf(t,n){var s=dr();n=n===void 0?null:n;var a=s.memoizedState;return a!==null&&n!==null&&zd(n,a[1])?a[0]:(t=t(),s.memoizedState=[t,n],t)}function $f(t,n,s){return(Ps&21)===0?(t.baseState&&(t.baseState=!1,Bn=!0),t.memoizedState=s):(On(s,n)||(s=jr(),Pt.lanes|=s,Ms|=s,t.baseState=!0),n)}function ix(t,n){var s=Ze;Ze=s!==0&&4>s?s:4,t(!0);var a=Md.transition;Md.transition={};try{t(!1),n()}finally{Ze=s,Md.transition=a}}function If(){return dr().memoizedState}function ax(t,n,s){var a=os(t);if(s={lane:a,action:s,hasEagerState:!1,eagerState:null,next:null},Rf(t))Af(n,s);else if(s=lf(t,n,s,a),s!==null){var c=Cn();Cr(s,t,a,c),Tf(s,n,a)}}function lx(t,n,s){var a=os(t),c={lane:a,action:s,hasEagerState:!1,eagerState:null,next:null};if(Rf(t))Af(n,c);else{var d=t.alternate;if(t.lanes===0&&(d===null||d.lanes===0)&&(d=n.lastRenderedReducer,d!==null))try{var h=n.lastRenderedState,b=d(h,s);if(c.hasEagerState=!0,c.eagerState=b,On(b,h)){var N=n.interleaved;N===null?(c.next=c,$d(n)):(c.next=N.next,N.next=c),n.interleaved=c;return}}catch{}finally{}s=lf(t,n,c,a),s!==null&&(c=Cn(),Cr(s,t,a,c),Tf(s,n,a))}}function Rf(t){var n=t.alternate;return t===Pt||n!==null&&n===Pt}function Af(t,n){fa=Ol=!0;var s=t.pending;s===null?n.next=n:(n.next=s.next,s.next=n),t.pending=n}function Tf(t,n,s){if((s&4194240)!==0){var a=n.lanes;a&=t.pendingLanes,s|=a,n.lanes=s,Wr(t,s)}}var Bl={readContext:cr,useCallback:vn,useContext:vn,useEffect:vn,useImperativeHandle:vn,useInsertionEffect:vn,useLayoutEffect:vn,useMemo:vn,useReducer:vn,useRef:vn,useState:vn,useDebugValue:vn,useDeferredValue:vn,useTransition:vn,useMutableSource:vn,useSyncExternalStore:vn,useId:vn,unstable_isNewReconciler:!1},cx={readContext:cr,useCallback:function(t,n){return Xr().memoizedState=[t,n===void 0?null:n],t},useContext:cr,useEffect:Sf,useImperativeHandle:function(t,n,s){return s=s!=null?s.concat([t]):null,Fl(4194308,4,kf.bind(null,n,t),s)},useLayoutEffect:function(t,n){return Fl(4194308,4,t,n)},useInsertionEffect:function(t,n){return Fl(4,2,t,n)},useMemo:function(t,n){var s=Xr();return n=n===void 0?null:n,t=t(),s.memoizedState=[t,n],t},useReducer:function(t,n,s){var a=Xr();return n=s!==void 0?s(n):n,a.memoizedState=a.baseState=n,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},a.queue=t,t=t.dispatch=ax.bind(null,Pt,t),[a.memoizedState,t]},useRef:function(t){var n=Xr();return t={current:t},n.memoizedState=t},useState:vf,useDebugValue:Hd,useDeferredValue:function(t){return Xr().memoizedState=t},useTransition:function(){var t=vf(!1),n=t[0];return t=ix.bind(null,t[1]),Xr().memoizedState=t,[n,t]},useMutableSource:function(){},useSyncExternalStore:function(t,n,s){var a=Pt,c=Xr();if(Ct){if(s===void 0)throw Error(i(407));s=s()}else{if(s=n(),an===null)throw Error(i(349));(Ps&30)!==0||mf(a,n,s)}c.memoizedState=s;var d={value:s,getSnapshot:n};return c.queue=d,Sf(xf.bind(null,a,d,t),[t]),a.flags|=2048,ga(9,gf.bind(null,a,d,s,n),void 0,null),s},useId:function(){var t=Xr(),n=an.identifierPrefix;if(Ct){var s=No,a=jo;s=(a&~(1<<32-Wt(a)-1)).toString(32)+s,n=":"+n+"R"+s,s=ha++,0<s&&(n+="H"+s.toString(32)),n+=":"}else s=sx++,n=":"+n+"r"+s.toString(32)+":";return t.memoizedState=n},unstable_isNewReconciler:!1},dx={readContext:cr,useCallback:Ef,useContext:cr,useEffect:Bd,useImperativeHandle:_f,useInsertionEffect:jf,useLayoutEffect:Nf,useMemo:Cf,useReducer:Fd,useRef:wf,useState:function(){return Fd(ma)},useDebugValue:Hd,useDeferredValue:function(t){var n=dr();return $f(n,Zt.memoizedState,t)},useTransition:function(){var t=Fd(ma)[0],n=dr().memoizedState;return[t,n]},useMutableSource:ff,useSyncExternalStore:hf,useId:If,unstable_isNewReconciler:!1},ux={readContext:cr,useCallback:Ef,useContext:cr,useEffect:Bd,useImperativeHandle:_f,useInsertionEffect:jf,useLayoutEffect:Nf,useMemo:Cf,useReducer:Dd,useRef:wf,useState:function(){return Dd(ma)},useDebugValue:Hd,useDeferredValue:function(t){var n=dr();return Zt===null?n.memoizedState=t:$f(n,Zt.memoizedState,t)},useTransition:function(){var t=Dd(ma)[0],n=dr().memoizedState;return[t,n]},useMutableSource:ff,useSyncExternalStore:hf,useId:If,unstable_isNewReconciler:!1};function kr(t,n){if(t&&t.defaultProps){n=I({},n),t=t.defaultProps;for(var s in t)n[s]===void 0&&(n[s]=t[s]);return n}return n}function Ud(t,n,s,a){n=t.memoizedState,s=s(a,n),s=s==null?n:I({},n,s),t.memoizedState=s,t.lanes===0&&(t.updateQueue.baseState=s)}var Hl={isMounted:function(t){return(t=t._reactInternals)?st(t)===t:!1},enqueueSetState:function(t,n,s){t=t._reactInternals;var a=Cn(),c=os(t),d=_o(a,c);d.payload=n,s!=null&&(d.callback=s),n=es(t,d,c),n!==null&&(Cr(n,t,c,a),Pl(n,t,c))},enqueueReplaceState:function(t,n,s){t=t._reactInternals;var a=Cn(),c=os(t),d=_o(a,c);d.tag=1,d.payload=n,s!=null&&(d.callback=s),n=es(t,d,c),n!==null&&(Cr(n,t,c,a),Pl(n,t,c))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var s=Cn(),a=os(t),c=_o(s,a);c.tag=2,n!=null&&(c.callback=n),n=es(t,c,a),n!==null&&(Cr(n,t,a,s),Pl(n,t,a))}};function Pf(t,n,s,a,c,d,h){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,d,h):n.prototype&&n.prototype.isPureReactComponent?!qo(s,a)||!qo(c,d):!0}function Mf(t,n,s){var a=!1,c=Xo,d=n.contextType;return typeof d=="object"&&d!==null?d=cr(d):(c=Dn(n)?$s:bn.current,a=n.contextTypes,d=(a=a!=null)?ii(t,c):Xo),n=new n(s,d),t.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Hl,t.stateNode=n,n._reactInternals=t,a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=c,t.__reactInternalMemoizedMaskedChildContext=d),n}function zf(t,n,s,a){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(s,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(s,a),n.state!==t&&Hl.enqueueReplaceState(n,n.state,null)}function Wd(t,n,s,a){var c=t.stateNode;c.props=s,c.state=t.memoizedState,c.refs={},Id(t);var d=n.contextType;typeof d=="object"&&d!==null?c.context=cr(d):(d=Dn(n)?$s:bn.current,c.context=ii(t,d)),c.state=t.memoizedState,d=n.getDerivedStateFromProps,typeof d=="function"&&(Ud(t,n,d,s),c.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(n=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),n!==c.state&&Hl.enqueueReplaceState(c,c.state,null),Ml(t,s,c,a),c.state=t.memoizedState),typeof c.componentDidMount=="function"&&(t.flags|=4194308)}function hi(t,n){try{var s="",a=n;do s+=je(a),a=a.return;while(a);var c=s}catch(d){c=`
Error generating stack: `+d.message+`
`+d.stack}return{value:t,source:n,stack:c,digest:null}}function Vd(t,n,s){return{value:t,source:null,stack:s??null,digest:n??null}}function Gd(t,n){try{console.error(n.value)}catch(s){setTimeout(function(){throw s})}}var px=typeof WeakMap=="function"?WeakMap:Map;function Lf(t,n,s){s=_o(-1,s),s.tag=3,s.payload={element:null};var a=n.value;return s.callback=function(){Yl||(Yl=!0,au=a),Gd(t,n)},s}function Of(t,n,s){s=_o(-1,s),s.tag=3;var a=t.type.getDerivedStateFromError;if(typeof a=="function"){var c=n.value;s.payload=function(){return a(c)},s.callback=function(){Gd(t,n)}}var d=t.stateNode;return d!==null&&typeof d.componentDidCatch=="function"&&(s.callback=function(){Gd(t,n),typeof a!="function"&&(ns===null?ns=new Set([this]):ns.add(this));var h=n.stack;this.componentDidCatch(n.value,{componentStack:h!==null?h:""})}),s}function Ff(t,n,s){var a=t.pingCache;if(a===null){a=t.pingCache=new px;var c=new Set;a.set(n,c)}else c=a.get(n),c===void 0&&(c=new Set,a.set(n,c));c.has(s)||(c.add(s),t=_x.bind(null,t,n,s),n.then(t,t))}function Df(t){do{var n;if((n=t.tag===13)&&(n=t.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return t;t=t.return}while(t!==null);return null}function Bf(t,n,s,a,c){return(t.mode&1)===0?(t===n?t.flags|=65536:(t.flags|=128,s.flags|=131072,s.flags&=-52805,s.tag===1&&(s.alternate===null?s.tag=17:(n=_o(-1,1),n.tag=2,es(s,n,1))),s.lanes|=1),t):(t.flags|=65536,t.lanes=c,t)}var fx=W.ReactCurrentOwner,Bn=!1;function En(t,n,s,a){n.child=t===null?af(n,null,s,a):di(n,t.child,s,a)}function Hf(t,n,s,a,c){s=s.render;var d=n.ref;return pi(n,c),a=Ld(t,n,s,a,d,c),s=Od(),t!==null&&!Bn?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,Eo(t,n,c)):(Ct&&s&&vd(n),n.flags|=1,En(t,n,a,c),n.child)}function Uf(t,n,s,a,c){if(t===null){var d=s.type;return typeof d=="function"&&!hu(d)&&d.defaultProps===void 0&&s.compare===null&&s.defaultProps===void 0?(n.tag=15,n.type=d,Wf(t,n,d,a,c)):(t=tc(s.type,null,a,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(d=t.child,(t.lanes&c)===0){var h=d.memoizedProps;if(s=s.compare,s=s!==null?s:qo,s(h,a)&&t.ref===n.ref)return Eo(t,n,c)}return n.flags|=1,t=is(d,a),t.ref=n.ref,t.return=n,n.child=t}function Wf(t,n,s,a,c){if(t!==null){var d=t.memoizedProps;if(qo(d,a)&&t.ref===n.ref)if(Bn=!1,n.pendingProps=a=d,(t.lanes&c)!==0)(t.flags&131072)!==0&&(Bn=!0);else return n.lanes=t.lanes,Eo(t,n,c)}return qd(t,n,s,a,c)}function Vf(t,n,s){var a=n.pendingProps,c=a.children,d=t!==null?t.memoizedState:null;if(a.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},yt(gi,er),er|=s;else{if((s&1073741824)===0)return t=d!==null?d.baseLanes|s:s,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:t,cachePool:null,transitions:null},n.updateQueue=null,yt(gi,er),er|=t,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},a=d!==null?d.baseLanes:s,yt(gi,er),er|=a}else d!==null?(a=d.baseLanes|s,n.memoizedState=null):a=s,yt(gi,er),er|=a;return En(t,n,c,s),n.child}function Gf(t,n){var s=n.ref;(t===null&&s!==null||t!==null&&t.ref!==s)&&(n.flags|=512,n.flags|=2097152)}function qd(t,n,s,a,c){var d=Dn(s)?$s:bn.current;return d=ii(n,d),pi(n,c),s=Ld(t,n,s,a,d,c),a=Od(),t!==null&&!Bn?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,Eo(t,n,c)):(Ct&&a&&vd(n),n.flags|=1,En(t,n,s,c),n.child)}function qf(t,n,s,a,c){if(Dn(s)){var d=!0;_l(n)}else d=!1;if(pi(n,c),n.stateNode===null)Wl(t,n),Mf(n,s,a),Wd(n,s,a,c),a=!0;else if(t===null){var h=n.stateNode,b=n.memoizedProps;h.props=b;var N=h.context,F=s.contextType;typeof F=="object"&&F!==null?F=cr(F):(F=Dn(s)?$s:bn.current,F=ii(n,F));var ne=s.getDerivedStateFromProps,oe=typeof ne=="function"||typeof h.getSnapshotBeforeUpdate=="function";oe||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(b!==a||N!==F)&&zf(n,h,a,F),Zo=!1;var te=n.memoizedState;h.state=te,Ml(n,a,h,c),N=n.memoizedState,b!==a||te!==N||Fn.current||Zo?(typeof ne=="function"&&(Ud(n,s,ne,a),N=n.memoizedState),(b=Zo||Pf(n,s,b,a,te,N,F))?(oe||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount()),typeof h.componentDidMount=="function"&&(n.flags|=4194308)):(typeof h.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=N),h.props=a,h.state=N,h.context=F,a=b):(typeof h.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{h=n.stateNode,cf(t,n),b=n.memoizedProps,F=n.type===n.elementType?b:kr(n.type,b),h.props=F,oe=n.pendingProps,te=h.context,N=s.contextType,typeof N=="object"&&N!==null?N=cr(N):(N=Dn(s)?$s:bn.current,N=ii(n,N));var Se=s.getDerivedStateFromProps;(ne=typeof Se=="function"||typeof h.getSnapshotBeforeUpdate=="function")||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(b!==oe||te!==N)&&zf(n,h,a,N),Zo=!1,te=n.memoizedState,h.state=te,Ml(n,a,h,c);var Ee=n.memoizedState;b!==oe||te!==Ee||Fn.current||Zo?(typeof Se=="function"&&(Ud(n,s,Se,a),Ee=n.memoizedState),(F=Zo||Pf(n,s,F,a,te,Ee,N)||!1)?(ne||typeof h.UNSAFE_componentWillUpdate!="function"&&typeof h.componentWillUpdate!="function"||(typeof h.componentWillUpdate=="function"&&h.componentWillUpdate(a,Ee,N),typeof h.UNSAFE_componentWillUpdate=="function"&&h.UNSAFE_componentWillUpdate(a,Ee,N)),typeof h.componentDidUpdate=="function"&&(n.flags|=4),typeof h.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof h.componentDidUpdate!="function"||b===t.memoizedProps&&te===t.memoizedState||(n.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||b===t.memoizedProps&&te===t.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=Ee),h.props=a,h.state=Ee,h.context=N,a=F):(typeof h.componentDidUpdate!="function"||b===t.memoizedProps&&te===t.memoizedState||(n.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||b===t.memoizedProps&&te===t.memoizedState||(n.flags|=1024),a=!1)}return Kd(t,n,s,a,d,c)}function Kd(t,n,s,a,c,d){Gf(t,n);var h=(n.flags&128)!==0;if(!a&&!h)return c&&Xp(n,s,!1),Eo(t,n,d);a=n.stateNode,fx.current=n;var b=h&&typeof s.getDerivedStateFromError!="function"?null:a.render();return n.flags|=1,t!==null&&h?(n.child=di(n,t.child,null,d),n.child=di(n,null,b,d)):En(t,n,b,d),n.memoizedState=a.state,c&&Xp(n,s,!0),n.child}function Kf(t){var n=t.stateNode;n.pendingContext?Yp(t,n.pendingContext,n.pendingContext!==n.context):n.context&&Yp(t,n.context,!1),Rd(t,n.containerInfo)}function Yf(t,n,s,a,c){return ci(),Nd(c),n.flags|=256,En(t,n,s,a),n.child}var Yd={dehydrated:null,treeContext:null,retryLane:0};function Qd(t){return{baseLanes:t,cachePool:null,transitions:null}}function Qf(t,n,s){var a=n.pendingProps,c=Tt.current,d=!1,h=(n.flags&128)!==0,b;if((b=h)||(b=t!==null&&t.memoizedState===null?!1:(c&2)!==0),b?(d=!0,n.flags&=-129):(t===null||t.memoizedState!==null)&&(c|=1),yt(Tt,c&1),t===null)return jd(n),t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((n.mode&1)===0?n.lanes=1:t.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(h=a.children,t=a.fallback,d?(a=n.mode,d=n.child,h={mode:"hidden",children:h},(a&1)===0&&d!==null?(d.childLanes=0,d.pendingProps=h):d=nc(h,a,0,null),t=Fs(t,a,s,null),d.return=n,t.return=n,d.sibling=t,n.child=d,n.child.memoizedState=Qd(s),n.memoizedState=Yd,t):Xd(n,h));if(c=t.memoizedState,c!==null&&(b=c.dehydrated,b!==null))return hx(t,n,h,a,b,c,s);if(d){d=a.fallback,h=n.mode,c=t.child,b=c.sibling;var N={mode:"hidden",children:a.children};return(h&1)===0&&n.child!==c?(a=n.child,a.childLanes=0,a.pendingProps=N,n.deletions=null):(a=is(c,N),a.subtreeFlags=c.subtreeFlags&14680064),b!==null?d=is(b,d):(d=Fs(d,h,s,null),d.flags|=2),d.return=n,a.return=n,a.sibling=d,n.child=a,a=d,d=n.child,h=t.child.memoizedState,h=h===null?Qd(s):{baseLanes:h.baseLanes|s,cachePool:null,transitions:h.transitions},d.memoizedState=h,d.childLanes=t.childLanes&~s,n.memoizedState=Yd,a}return d=t.child,t=d.sibling,a=is(d,{mode:"visible",children:a.children}),(n.mode&1)===0&&(a.lanes=s),a.return=n,a.sibling=null,t!==null&&(s=n.deletions,s===null?(n.deletions=[t],n.flags|=16):s.push(t)),n.child=a,n.memoizedState=null,a}function Xd(t,n){return n=nc({mode:"visible",children:n},t.mode,0,null),n.return=t,t.child=n}function Ul(t,n,s,a){return a!==null&&Nd(a),di(n,t.child,null,s),t=Xd(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function hx(t,n,s,a,c,d,h){if(s)return n.flags&256?(n.flags&=-257,a=Vd(Error(i(422))),Ul(t,n,h,a)):n.memoizedState!==null?(n.child=t.child,n.flags|=128,null):(d=a.fallback,c=n.mode,a=nc({mode:"visible",children:a.children},c,0,null),d=Fs(d,c,h,null),d.flags|=2,a.return=n,d.return=n,a.sibling=d,n.child=a,(n.mode&1)!==0&&di(n,t.child,null,h),n.child.memoizedState=Qd(h),n.memoizedState=Yd,d);if((n.mode&1)===0)return Ul(t,n,h,null);if(c.data==="$!"){if(a=c.nextSibling&&c.nextSibling.dataset,a)var b=a.dgst;return a=b,d=Error(i(419)),a=Vd(d,a,void 0),Ul(t,n,h,a)}if(b=(h&t.childLanes)!==0,Bn||b){if(a=an,a!==null){switch(h&-h){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(a.suspendedLanes|h))!==0?0:c,c!==0&&c!==d.retryLane&&(d.retryLane=c,ko(t,c),Cr(a,t,c,-1))}return fu(),a=Vd(Error(i(421))),Ul(t,n,h,a)}return c.data==="$?"?(n.flags|=128,n.child=t.child,n=Ex.bind(null,t),c._reactRetry=n,null):(t=d.treeContext,Zn=Yo(c.nextSibling),Jn=n,Ct=!0,Nr=null,t!==null&&(ar[lr++]=jo,ar[lr++]=No,ar[lr++]=Is,jo=t.id,No=t.overflow,Is=n),n=Xd(n,a.children),n.flags|=4096,n)}function Xf(t,n,s){t.lanes|=n;var a=t.alternate;a!==null&&(a.lanes|=n),Cd(t.return,n,s)}function Jd(t,n,s,a,c){var d=t.memoizedState;d===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:s,tailMode:c}:(d.isBackwards=n,d.rendering=null,d.renderingStartTime=0,d.last=a,d.tail=s,d.tailMode=c)}function Jf(t,n,s){var a=n.pendingProps,c=a.revealOrder,d=a.tail;if(En(t,n,a.children,s),a=Tt.current,(a&2)!==0)a=a&1|2,n.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Xf(t,s,n);else if(t.tag===19)Xf(t,s,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}a&=1}if(yt(Tt,a),(n.mode&1)===0)n.memoizedState=null;else switch(c){case"forwards":for(s=n.child,c=null;s!==null;)t=s.alternate,t!==null&&zl(t)===null&&(c=s),s=s.sibling;s=c,s===null?(c=n.child,n.child=null):(c=s.sibling,s.sibling=null),Jd(n,!1,c,s,d);break;case"backwards":for(s=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&zl(t)===null){n.child=c;break}t=c.sibling,c.sibling=s,s=c,c=t}Jd(n,!0,s,null,d);break;case"together":Jd(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Wl(t,n){(n.mode&1)===0&&t!==null&&(t.alternate=null,n.alternate=null,n.flags|=2)}function Eo(t,n,s){if(t!==null&&(n.dependencies=t.dependencies),Ms|=n.lanes,(s&n.childLanes)===0)return null;if(t!==null&&n.child!==t.child)throw Error(i(153));if(n.child!==null){for(t=n.child,s=is(t,t.pendingProps),n.child=s,s.return=n;t.sibling!==null;)t=t.sibling,s=s.sibling=is(t,t.pendingProps),s.return=n;s.sibling=null}return n.child}function mx(t,n,s){switch(n.tag){case 3:Kf(n),ci();break;case 5:pf(n);break;case 1:Dn(n.type)&&_l(n);break;case 4:Rd(n,n.stateNode.containerInfo);break;case 10:var a=n.type._context,c=n.memoizedProps.value;yt(Al,a._currentValue),a._currentValue=c;break;case 13:if(a=n.memoizedState,a!==null)return a.dehydrated!==null?(yt(Tt,Tt.current&1),n.flags|=128,null):(s&n.child.childLanes)!==0?Qf(t,n,s):(yt(Tt,Tt.current&1),t=Eo(t,n,s),t!==null?t.sibling:null);yt(Tt,Tt.current&1);break;case 19:if(a=(s&n.childLanes)!==0,(t.flags&128)!==0){if(a)return Jf(t,n,s);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),yt(Tt,Tt.current),a)break;return null;case 22:case 23:return n.lanes=0,Vf(t,n,s)}return Eo(t,n,s)}var Zf,Zd,eh,th;Zf=function(t,n){for(var s=n.child;s!==null;){if(s.tag===5||s.tag===6)t.appendChild(s.stateNode);else if(s.tag!==4&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===n)break;for(;s.sibling===null;){if(s.return===null||s.return===n)return;s=s.return}s.sibling.return=s.return,s=s.sibling}},Zd=function(){},eh=function(t,n,s,a){var c=t.memoizedProps;if(c!==a){t=n.stateNode,Ts(Qr.current);var d=null;switch(s){case"input":c=Ke(t,c),a=Ke(t,a),d=[];break;case"select":c=I({},c,{value:void 0}),a=I({},a,{value:void 0}),d=[];break;case"textarea":c=$t(t,c),a=$t(t,a),d=[];break;default:typeof c.onClick!="function"&&typeof a.onClick=="function"&&(t.onclick=jl)}qn(s,a);var h;s=null;for(F in c)if(!a.hasOwnProperty(F)&&c.hasOwnProperty(F)&&c[F]!=null)if(F==="style"){var b=c[F];for(h in b)b.hasOwnProperty(h)&&(s||(s={}),s[h]="")}else F!=="dangerouslySetInnerHTML"&&F!=="children"&&F!=="suppressContentEditableWarning"&&F!=="suppressHydrationWarning"&&F!=="autoFocus"&&(u.hasOwnProperty(F)?d||(d=[]):(d=d||[]).push(F,null));for(F in a){var N=a[F];if(b=c!=null?c[F]:void 0,a.hasOwnProperty(F)&&N!==b&&(N!=null||b!=null))if(F==="style")if(b){for(h in b)!b.hasOwnProperty(h)||N&&N.hasOwnProperty(h)||(s||(s={}),s[h]="");for(h in N)N.hasOwnProperty(h)&&b[h]!==N[h]&&(s||(s={}),s[h]=N[h])}else s||(d||(d=[]),d.push(F,s)),s=N;else F==="dangerouslySetInnerHTML"?(N=N?N.__html:void 0,b=b?b.__html:void 0,N!=null&&b!==N&&(d=d||[]).push(F,N)):F==="children"?typeof N!="string"&&typeof N!="number"||(d=d||[]).push(F,""+N):F!=="suppressContentEditableWarning"&&F!=="suppressHydrationWarning"&&(u.hasOwnProperty(F)?(N!=null&&F==="onScroll"&&vt("scroll",t),d||b===N||(d=[])):(d=d||[]).push(F,N))}s&&(d=d||[]).push("style",s);var F=d;(n.updateQueue=F)&&(n.flags|=4)}},th=function(t,n,s,a){s!==a&&(n.flags|=4)};function xa(t,n){if(!Ct)switch(t.tailMode){case"hidden":n=t.tail;for(var s=null;n!==null;)n.alternate!==null&&(s=n),n=n.sibling;s===null?t.tail=null:s.sibling=null;break;case"collapsed":s=t.tail;for(var a=null;s!==null;)s.alternate!==null&&(a=s),s=s.sibling;a===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null}}function wn(t){var n=t.alternate!==null&&t.alternate.child===t.child,s=0,a=0;if(n)for(var c=t.child;c!==null;)s|=c.lanes|c.childLanes,a|=c.subtreeFlags&14680064,a|=c.flags&14680064,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)s|=c.lanes|c.childLanes,a|=c.subtreeFlags,a|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=a,t.childLanes=s,n}function gx(t,n,s){var a=n.pendingProps;switch(wd(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return wn(n),null;case 1:return Dn(n.type)&&kl(),wn(n),null;case 3:return a=n.stateNode,fi(),wt(Fn),wt(bn),Pd(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Il(n)?n.flags|=4:t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Nr!==null&&(du(Nr),Nr=null))),Zd(t,n),wn(n),null;case 5:Ad(n);var c=Ts(pa.current);if(s=n.type,t!==null&&n.stateNode!=null)eh(t,n,s,a,c),t.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!a){if(n.stateNode===null)throw Error(i(166));return wn(n),null}if(t=Ts(Qr.current),Il(n)){a=n.stateNode,s=n.type;var d=n.memoizedProps;switch(a[Yr]=n,a[aa]=d,t=(n.mode&1)!==0,s){case"dialog":vt("cancel",a),vt("close",a);break;case"iframe":case"object":case"embed":vt("load",a);break;case"video":case"audio":for(c=0;c<oa.length;c++)vt(oa[c],a);break;case"source":vt("error",a);break;case"img":case"image":case"link":vt("error",a),vt("load",a);break;case"details":vt("toggle",a);break;case"input":qe(a,d),vt("invalid",a);break;case"select":a._wrapperState={wasMultiple:!!d.multiple},vt("invalid",a);break;case"textarea":tt(a,d),vt("invalid",a)}qn(s,d),c=null;for(var h in d)if(d.hasOwnProperty(h)){var b=d[h];h==="children"?typeof b=="string"?a.textContent!==b&&(d.suppressHydrationWarning!==!0&&Sl(a.textContent,b,t),c=["children",b]):typeof b=="number"&&a.textContent!==""+b&&(d.suppressHydrationWarning!==!0&&Sl(a.textContent,b,t),c=["children",""+b]):u.hasOwnProperty(h)&&b!=null&&h==="onScroll"&&vt("scroll",a)}switch(s){case"input":zt(a),Yt(a,d,!0);break;case"textarea":zt(a),ot(a);break;case"select":case"option":break;default:typeof d.onClick=="function"&&(a.onclick=jl)}a=c,n.updateQueue=a,a!==null&&(n.flags|=4)}else{h=c.nodeType===9?c:c.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Lt(s)),t==="http://www.w3.org/1999/xhtml"?s==="script"?(t=h.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof a.is=="string"?t=h.createElement(s,{is:a.is}):(t=h.createElement(s),s==="select"&&(h=t,a.multiple?h.multiple=!0:a.size&&(h.size=a.size))):t=h.createElementNS(t,s),t[Yr]=n,t[aa]=a,Zf(t,n,!1,!1),n.stateNode=t;e:{switch(h=xr(s,a),s){case"dialog":vt("cancel",t),vt("close",t),c=a;break;case"iframe":case"object":case"embed":vt("load",t),c=a;break;case"video":case"audio":for(c=0;c<oa.length;c++)vt(oa[c],t);c=a;break;case"source":vt("error",t),c=a;break;case"img":case"image":case"link":vt("error",t),vt("load",t),c=a;break;case"details":vt("toggle",t),c=a;break;case"input":qe(t,a),c=Ke(t,a),vt("invalid",t);break;case"option":c=a;break;case"select":t._wrapperState={wasMultiple:!!a.multiple},c=I({},a,{value:void 0}),vt("invalid",t);break;case"textarea":tt(t,a),c=$t(t,a),vt("invalid",t);break;default:c=a}qn(s,c),b=c;for(d in b)if(b.hasOwnProperty(d)){var N=b[d];d==="style"?xn(t,N):d==="dangerouslySetInnerHTML"?(N=N?N.__html:void 0,N!=null&&un(t,N)):d==="children"?typeof N=="string"?(s!=="textarea"||N!=="")&&It(t,N):typeof N=="number"&&It(t,""+N):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(u.hasOwnProperty(d)?N!=null&&d==="onScroll"&&vt("scroll",t):N!=null&&$(t,d,N,h))}switch(s){case"input":zt(t),Yt(t,a,!1);break;case"textarea":zt(t),ot(t);break;case"option":a.value!=null&&t.setAttribute("value",""+fe(a.value));break;case"select":t.multiple=!!a.multiple,d=a.value,d!=null?Ye(t,!!a.multiple,d,!1):a.defaultValue!=null&&Ye(t,!!a.multiple,a.defaultValue,!0);break;default:typeof c.onClick=="function"&&(t.onclick=jl)}switch(s){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}}a&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return wn(n),null;case 6:if(t&&n.stateNode!=null)th(t,n,t.memoizedProps,a);else{if(typeof a!="string"&&n.stateNode===null)throw Error(i(166));if(s=Ts(pa.current),Ts(Qr.current),Il(n)){if(a=n.stateNode,s=n.memoizedProps,a[Yr]=n,(d=a.nodeValue!==s)&&(t=Jn,t!==null))switch(t.tag){case 3:Sl(a.nodeValue,s,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Sl(a.nodeValue,s,(t.mode&1)!==0)}d&&(n.flags|=4)}else a=(s.nodeType===9?s:s.ownerDocument).createTextNode(a),a[Yr]=n,n.stateNode=a}return wn(n),null;case 13:if(wt(Tt),a=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Ct&&Zn!==null&&(n.mode&1)!==0&&(n.flags&128)===0)rf(),ci(),n.flags|=98560,d=!1;else if(d=Il(n),a!==null&&a.dehydrated!==null){if(t===null){if(!d)throw Error(i(318));if(d=n.memoizedState,d=d!==null?d.dehydrated:null,!d)throw Error(i(317));d[Yr]=n}else ci(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;wn(n),d=!1}else Nr!==null&&(du(Nr),Nr=null),d=!0;if(!d)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=s,n):(a=a!==null,a!==(t!==null&&t.memoizedState!==null)&&a&&(n.child.flags|=8192,(n.mode&1)!==0&&(t===null||(Tt.current&1)!==0?en===0&&(en=3):fu())),n.updateQueue!==null&&(n.flags|=4),wn(n),null);case 4:return fi(),Zd(t,n),t===null&&sa(n.stateNode.containerInfo),wn(n),null;case 10:return Ed(n.type._context),wn(n),null;case 17:return Dn(n.type)&&kl(),wn(n),null;case 19:if(wt(Tt),d=n.memoizedState,d===null)return wn(n),null;if(a=(n.flags&128)!==0,h=d.rendering,h===null)if(a)xa(d,!1);else{if(en!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(h=zl(t),h!==null){for(n.flags|=128,xa(d,!1),a=h.updateQueue,a!==null&&(n.updateQueue=a,n.flags|=4),n.subtreeFlags=0,a=s,s=n.child;s!==null;)d=s,t=a,d.flags&=14680066,h=d.alternate,h===null?(d.childLanes=0,d.lanes=t,d.child=null,d.subtreeFlags=0,d.memoizedProps=null,d.memoizedState=null,d.updateQueue=null,d.dependencies=null,d.stateNode=null):(d.childLanes=h.childLanes,d.lanes=h.lanes,d.child=h.child,d.subtreeFlags=0,d.deletions=null,d.memoizedProps=h.memoizedProps,d.memoizedState=h.memoizedState,d.updateQueue=h.updateQueue,d.type=h.type,t=h.dependencies,d.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),s=s.sibling;return yt(Tt,Tt.current&1|2),n.child}t=t.sibling}d.tail!==null&&pt()>xi&&(n.flags|=128,a=!0,xa(d,!1),n.lanes=4194304)}else{if(!a)if(t=zl(h),t!==null){if(n.flags|=128,a=!0,s=t.updateQueue,s!==null&&(n.updateQueue=s,n.flags|=4),xa(d,!0),d.tail===null&&d.tailMode==="hidden"&&!h.alternate&&!Ct)return wn(n),null}else 2*pt()-d.renderingStartTime>xi&&s!==1073741824&&(n.flags|=128,a=!0,xa(d,!1),n.lanes=4194304);d.isBackwards?(h.sibling=n.child,n.child=h):(s=d.last,s!==null?s.sibling=h:n.child=h,d.last=h)}return d.tail!==null?(n=d.tail,d.rendering=n,d.tail=n.sibling,d.renderingStartTime=pt(),n.sibling=null,s=Tt.current,yt(Tt,a?s&1|2:s&1),n):(wn(n),null);case 22:case 23:return pu(),a=n.memoizedState!==null,t!==null&&t.memoizedState!==null!==a&&(n.flags|=8192),a&&(n.mode&1)!==0?(er&1073741824)!==0&&(wn(n),n.subtreeFlags&6&&(n.flags|=8192)):wn(n),null;case 24:return null;case 25:return null}throw Error(i(156,n.tag))}function xx(t,n){switch(wd(n),n.tag){case 1:return Dn(n.type)&&kl(),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return fi(),wt(Fn),wt(bn),Pd(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 5:return Ad(n),null;case 13:if(wt(Tt),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(i(340));ci()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return wt(Tt),null;case 4:return fi(),null;case 10:return Ed(n.type._context),null;case 22:case 23:return pu(),null;case 24:return null;default:return null}}var Vl=!1,Sn=!1,yx=typeof WeakSet=="function"?WeakSet:Set,ke=null;function mi(t,n){var s=t.ref;if(s!==null)if(typeof s=="function")try{s(null)}catch(a){Ft(t,n,a)}else s.current=null}function eu(t,n,s){try{s()}catch(a){Ft(t,n,a)}}var nh=!1;function bx(t,n){if(pd=_n,t=ra(),ti(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else e:{s=(s=t.ownerDocument)&&s.defaultView||window;var a=s.getSelection&&s.getSelection();if(a&&a.rangeCount!==0){s=a.anchorNode;var c=a.anchorOffset,d=a.focusNode;a=a.focusOffset;try{s.nodeType,d.nodeType}catch{s=null;break e}var h=0,b=-1,N=-1,F=0,ne=0,oe=t,te=null;t:for(;;){for(var Se;oe!==s||c!==0&&oe.nodeType!==3||(b=h+c),oe!==d||a!==0&&oe.nodeType!==3||(N=h+a),oe.nodeType===3&&(h+=oe.nodeValue.length),(Se=oe.firstChild)!==null;)te=oe,oe=Se;for(;;){if(oe===t)break t;if(te===s&&++F===c&&(b=h),te===d&&++ne===a&&(N=h),(Se=oe.nextSibling)!==null)break;oe=te,te=oe.parentNode}oe=Se}s=b===-1||N===-1?null:{start:b,end:N}}else s=null}s=s||{start:0,end:0}}else s=null;for(fd={focusedElem:t,selectionRange:s},_n=!1,ke=n;ke!==null;)if(n=ke,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,ke=t;else for(;ke!==null;){n=ke;try{var Ee=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(Ee!==null){var Ce=Ee.memoizedProps,Ht=Ee.memoizedState,R=n.stateNode,C=R.getSnapshotBeforeUpdate(n.elementType===n.type?Ce:kr(n.type,Ce),Ht);R.__reactInternalSnapshotBeforeUpdate=C}break;case 3:var z=n.stateNode.containerInfo;z.nodeType===1?z.textContent="":z.nodeType===9&&z.documentElement&&z.removeChild(z.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(i(163))}}catch(pe){Ft(n,n.return,pe)}if(t=n.sibling,t!==null){t.return=n.return,ke=t;break}ke=n.return}return Ee=nh,nh=!1,Ee}function ya(t,n,s){var a=n.updateQueue;if(a=a!==null?a.lastEffect:null,a!==null){var c=a=a.next;do{if((c.tag&t)===t){var d=c.destroy;c.destroy=void 0,d!==void 0&&eu(n,s,d)}c=c.next}while(c!==a)}}function Gl(t,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var s=n=n.next;do{if((s.tag&t)===t){var a=s.create;s.destroy=a()}s=s.next}while(s!==n)}}function tu(t){var n=t.ref;if(n!==null){var s=t.stateNode;switch(t.tag){case 5:t=s;break;default:t=s}typeof n=="function"?n(t):n.current=t}}function rh(t){var n=t.alternate;n!==null&&(t.alternate=null,rh(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&(delete n[Yr],delete n[aa],delete n[xd],delete n[tx],delete n[nx])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function oh(t){return t.tag===5||t.tag===3||t.tag===4}function sh(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||oh(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function nu(t,n,s){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?s.nodeType===8?s.parentNode.insertBefore(t,n):s.insertBefore(t,n):(s.nodeType===8?(n=s.parentNode,n.insertBefore(t,s)):(n=s,n.appendChild(t)),s=s._reactRootContainer,s!=null||n.onclick!==null||(n.onclick=jl));else if(a!==4&&(t=t.child,t!==null))for(nu(t,n,s),t=t.sibling;t!==null;)nu(t,n,s),t=t.sibling}function ru(t,n,s){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?s.insertBefore(t,n):s.appendChild(t);else if(a!==4&&(t=t.child,t!==null))for(ru(t,n,s),t=t.sibling;t!==null;)ru(t,n,s),t=t.sibling}var mn=null,_r=!1;function ts(t,n,s){for(s=s.child;s!==null;)ih(t,n,s),s=s.sibling}function ih(t,n,s){if(pn&&typeof pn.onCommitFiberUnmount=="function")try{pn.onCommitFiberUnmount(Br,s)}catch{}switch(s.tag){case 5:Sn||mi(s,n);case 6:var a=mn,c=_r;mn=null,ts(t,n,s),mn=a,_r=c,mn!==null&&(_r?(t=mn,s=s.stateNode,t.nodeType===8?t.parentNode.removeChild(s):t.removeChild(s)):mn.removeChild(s.stateNode));break;case 18:mn!==null&&(_r?(t=mn,s=s.stateNode,t.nodeType===8?gd(t.parentNode,s):t.nodeType===1&&gd(t,s),bt(t)):gd(mn,s.stateNode));break;case 4:a=mn,c=_r,mn=s.stateNode.containerInfo,_r=!0,ts(t,n,s),mn=a,_r=c;break;case 0:case 11:case 14:case 15:if(!Sn&&(a=s.updateQueue,a!==null&&(a=a.lastEffect,a!==null))){c=a=a.next;do{var d=c,h=d.destroy;d=d.tag,h!==void 0&&((d&2)!==0||(d&4)!==0)&&eu(s,n,h),c=c.next}while(c!==a)}ts(t,n,s);break;case 1:if(!Sn&&(mi(s,n),a=s.stateNode,typeof a.componentWillUnmount=="function"))try{a.props=s.memoizedProps,a.state=s.memoizedState,a.componentWillUnmount()}catch(b){Ft(s,n,b)}ts(t,n,s);break;case 21:ts(t,n,s);break;case 22:s.mode&1?(Sn=(a=Sn)||s.memoizedState!==null,ts(t,n,s),Sn=a):ts(t,n,s);break;default:ts(t,n,s)}}function ah(t){var n=t.updateQueue;if(n!==null){t.updateQueue=null;var s=t.stateNode;s===null&&(s=t.stateNode=new yx),n.forEach(function(a){var c=Cx.bind(null,t,a);s.has(a)||(s.add(a),a.then(c,c))})}}function Er(t,n){var s=n.deletions;if(s!==null)for(var a=0;a<s.length;a++){var c=s[a];try{var d=t,h=n,b=h;e:for(;b!==null;){switch(b.tag){case 5:mn=b.stateNode,_r=!1;break e;case 3:mn=b.stateNode.containerInfo,_r=!0;break e;case 4:mn=b.stateNode.containerInfo,_r=!0;break e}b=b.return}if(mn===null)throw Error(i(160));ih(d,h,c),mn=null,_r=!1;var N=c.alternate;N!==null&&(N.return=null),c.return=null}catch(F){Ft(c,n,F)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)lh(n,t),n=n.sibling}function lh(t,n){var s=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Er(n,t),Jr(t),a&4){try{ya(3,t,t.return),Gl(3,t)}catch(Ce){Ft(t,t.return,Ce)}try{ya(5,t,t.return)}catch(Ce){Ft(t,t.return,Ce)}}break;case 1:Er(n,t),Jr(t),a&512&&s!==null&&mi(s,s.return);break;case 5:if(Er(n,t),Jr(t),a&512&&s!==null&&mi(s,s.return),t.flags&32){var c=t.stateNode;try{It(c,"")}catch(Ce){Ft(t,t.return,Ce)}}if(a&4&&(c=t.stateNode,c!=null)){var d=t.memoizedProps,h=s!==null?s.memoizedProps:d,b=t.type,N=t.updateQueue;if(t.updateQueue=null,N!==null)try{b==="input"&&d.type==="radio"&&d.name!=null&&Je(c,d),xr(b,h);var F=xr(b,d);for(h=0;h<N.length;h+=2){var ne=N[h],oe=N[h+1];ne==="style"?xn(c,oe):ne==="dangerouslySetInnerHTML"?un(c,oe):ne==="children"?It(c,oe):$(c,ne,oe,F)}switch(b){case"input":Ue(c,d);break;case"textarea":dn(c,d);break;case"select":var te=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!d.multiple;var Se=d.value;Se!=null?Ye(c,!!d.multiple,Se,!1):te!==!!d.multiple&&(d.defaultValue!=null?Ye(c,!!d.multiple,d.defaultValue,!0):Ye(c,!!d.multiple,d.multiple?[]:"",!1))}c[aa]=d}catch(Ce){Ft(t,t.return,Ce)}}break;case 6:if(Er(n,t),Jr(t),a&4){if(t.stateNode===null)throw Error(i(162));c=t.stateNode,d=t.memoizedProps;try{c.nodeValue=d}catch(Ce){Ft(t,t.return,Ce)}}break;case 3:if(Er(n,t),Jr(t),a&4&&s!==null&&s.memoizedState.isDehydrated)try{bt(n.containerInfo)}catch(Ce){Ft(t,t.return,Ce)}break;case 4:Er(n,t),Jr(t);break;case 13:Er(n,t),Jr(t),c=t.child,c.flags&8192&&(d=c.memoizedState!==null,c.stateNode.isHidden=d,!d||c.alternate!==null&&c.alternate.memoizedState!==null||(iu=pt())),a&4&&ah(t);break;case 22:if(ne=s!==null&&s.memoizedState!==null,t.mode&1?(Sn=(F=Sn)||ne,Er(n,t),Sn=F):Er(n,t),Jr(t),a&8192){if(F=t.memoizedState!==null,(t.stateNode.isHidden=F)&&!ne&&(t.mode&1)!==0)for(ke=t,ne=t.child;ne!==null;){for(oe=ke=ne;ke!==null;){switch(te=ke,Se=te.child,te.tag){case 0:case 11:case 14:case 15:ya(4,te,te.return);break;case 1:mi(te,te.return);var Ee=te.stateNode;if(typeof Ee.componentWillUnmount=="function"){a=te,s=te.return;try{n=a,Ee.props=n.memoizedProps,Ee.state=n.memoizedState,Ee.componentWillUnmount()}catch(Ce){Ft(a,s,Ce)}}break;case 5:mi(te,te.return);break;case 22:if(te.memoizedState!==null){uh(oe);continue}}Se!==null?(Se.return=te,ke=Se):uh(oe)}ne=ne.sibling}e:for(ne=null,oe=t;;){if(oe.tag===5){if(ne===null){ne=oe;try{c=oe.stateNode,F?(d=c.style,typeof d.setProperty=="function"?d.setProperty("display","none","important"):d.display="none"):(b=oe.stateNode,N=oe.memoizedProps.style,h=N!=null&&N.hasOwnProperty("display")?N.display:null,b.style.display=Gn("display",h))}catch(Ce){Ft(t,t.return,Ce)}}}else if(oe.tag===6){if(ne===null)try{oe.stateNode.nodeValue=F?"":oe.memoizedProps}catch(Ce){Ft(t,t.return,Ce)}}else if((oe.tag!==22&&oe.tag!==23||oe.memoizedState===null||oe===t)&&oe.child!==null){oe.child.return=oe,oe=oe.child;continue}if(oe===t)break e;for(;oe.sibling===null;){if(oe.return===null||oe.return===t)break e;ne===oe&&(ne=null),oe=oe.return}ne===oe&&(ne=null),oe.sibling.return=oe.return,oe=oe.sibling}}break;case 19:Er(n,t),Jr(t),a&4&&ah(t);break;case 21:break;default:Er(n,t),Jr(t)}}function Jr(t){var n=t.flags;if(n&2){try{e:{for(var s=t.return;s!==null;){if(oh(s)){var a=s;break e}s=s.return}throw Error(i(160))}switch(a.tag){case 5:var c=a.stateNode;a.flags&32&&(It(c,""),a.flags&=-33);var d=sh(t);ru(t,d,c);break;case 3:case 4:var h=a.stateNode.containerInfo,b=sh(t);nu(t,b,h);break;default:throw Error(i(161))}}catch(N){Ft(t,t.return,N)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function vx(t,n,s){ke=t,ch(t)}function ch(t,n,s){for(var a=(t.mode&1)!==0;ke!==null;){var c=ke,d=c.child;if(c.tag===22&&a){var h=c.memoizedState!==null||Vl;if(!h){var b=c.alternate,N=b!==null&&b.memoizedState!==null||Sn;b=Vl;var F=Sn;if(Vl=h,(Sn=N)&&!F)for(ke=c;ke!==null;)h=ke,N=h.child,h.tag===22&&h.memoizedState!==null?ph(c):N!==null?(N.return=h,ke=N):ph(c);for(;d!==null;)ke=d,ch(d),d=d.sibling;ke=c,Vl=b,Sn=F}dh(t)}else(c.subtreeFlags&8772)!==0&&d!==null?(d.return=c,ke=d):dh(t)}}function dh(t){for(;ke!==null;){var n=ke;if((n.flags&8772)!==0){var s=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:Sn||Gl(5,n);break;case 1:var a=n.stateNode;if(n.flags&4&&!Sn)if(s===null)a.componentDidMount();else{var c=n.elementType===n.type?s.memoizedProps:kr(n.type,s.memoizedProps);a.componentDidUpdate(c,s.memoizedState,a.__reactInternalSnapshotBeforeUpdate)}var d=n.updateQueue;d!==null&&uf(n,d,a);break;case 3:var h=n.updateQueue;if(h!==null){if(s=null,n.child!==null)switch(n.child.tag){case 5:s=n.child.stateNode;break;case 1:s=n.child.stateNode}uf(n,h,s)}break;case 5:var b=n.stateNode;if(s===null&&n.flags&4){s=b;var N=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":N.autoFocus&&s.focus();break;case"img":N.src&&(s.src=N.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var F=n.alternate;if(F!==null){var ne=F.memoizedState;if(ne!==null){var oe=ne.dehydrated;oe!==null&&bt(oe)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(i(163))}Sn||n.flags&512&&tu(n)}catch(te){Ft(n,n.return,te)}}if(n===t){ke=null;break}if(s=n.sibling,s!==null){s.return=n.return,ke=s;break}ke=n.return}}function uh(t){for(;ke!==null;){var n=ke;if(n===t){ke=null;break}var s=n.sibling;if(s!==null){s.return=n.return,ke=s;break}ke=n.return}}function ph(t){for(;ke!==null;){var n=ke;try{switch(n.tag){case 0:case 11:case 15:var s=n.return;try{Gl(4,n)}catch(N){Ft(n,s,N)}break;case 1:var a=n.stateNode;if(typeof a.componentDidMount=="function"){var c=n.return;try{a.componentDidMount()}catch(N){Ft(n,c,N)}}var d=n.return;try{tu(n)}catch(N){Ft(n,d,N)}break;case 5:var h=n.return;try{tu(n)}catch(N){Ft(n,h,N)}}}catch(N){Ft(n,n.return,N)}if(n===t){ke=null;break}var b=n.sibling;if(b!==null){b.return=n.return,ke=b;break}ke=n.return}}var wx=Math.ceil,ql=W.ReactCurrentDispatcher,ou=W.ReactCurrentOwner,ur=W.ReactCurrentBatchConfig,lt=0,an=null,Gt=null,gn=0,er=0,gi=Qo(0),en=0,ba=null,Ms=0,Kl=0,su=0,va=null,Hn=null,iu=0,xi=1/0,Co=null,Yl=!1,au=null,ns=null,Ql=!1,rs=null,Xl=0,wa=0,lu=null,Jl=-1,Zl=0;function Cn(){return(lt&6)!==0?pt():Jl!==-1?Jl:Jl=pt()}function os(t){return(t.mode&1)===0?1:(lt&2)!==0&&gn!==0?gn&-gn:ox.transition!==null?(Zl===0&&(Zl=jr()),Zl):(t=Ze,t!==0||(t=window.event,t=t===void 0?16:Bt(t.type)),t)}function Cr(t,n,s,a){if(50<wa)throw wa=0,lu=null,Error(i(185));Qt(t,s,a),((lt&2)===0||t!==an)&&(t===an&&((lt&2)===0&&(Kl|=s),en===4&&ss(t,gn)),Un(t,a),s===1&&lt===0&&(n.mode&1)===0&&(xi=pt()+500,El&&Jo()))}function Un(t,n){var s=t.callbackNode;Li(t,n);var a=Fo(t,t===an?gn:0);if(a===0)s!==null&&rn(s),t.callbackNode=null,t.callbackPriority=0;else if(n=a&-a,t.callbackPriority!==n){if(s!=null&&rn(s),n===1)t.tag===0?rx(hh.bind(null,t)):Jp(hh.bind(null,t)),Zg(function(){(lt&6)===0&&Jo()}),s=null;else{switch(Vr(a)){case 1:s=lo;break;case 4:s=wr;break;case 16:s=Dr;break;case 536870912:s=zo;break;default:s=Dr}s=Sh(s,fh.bind(null,t))}t.callbackPriority=n,t.callbackNode=s}}function fh(t,n){if(Jl=-1,Zl=0,(lt&6)!==0)throw Error(i(327));var s=t.callbackNode;if(yi()&&t.callbackNode!==s)return null;var a=Fo(t,t===an?gn:0);if(a===0)return null;if((a&30)!==0||(a&t.expiredLanes)!==0||n)n=ec(t,a);else{n=a;var c=lt;lt|=2;var d=gh();(an!==t||gn!==n)&&(Co=null,xi=pt()+500,Ls(t,n));do try{Nx();break}catch(b){mh(t,b)}while(!0);_d(),ql.current=d,lt=c,Gt!==null?n=0:(an=null,gn=0,n=en)}if(n!==0){if(n===2&&(c=Hr(t),c!==0&&(a=c,n=cu(t,c))),n===1)throw s=ba,Ls(t,0),ss(t,a),Un(t,pt()),s;if(n===6)ss(t,a);else{if(c=t.current.alternate,(a&30)===0&&!Sx(c)&&(n=ec(t,a),n===2&&(d=Hr(t),d!==0&&(a=d,n=cu(t,d))),n===1))throw s=ba,Ls(t,0),ss(t,a),Un(t,pt()),s;switch(t.finishedWork=c,t.finishedLanes=a,n){case 0:case 1:throw Error(i(345));case 2:Os(t,Hn,Co);break;case 3:if(ss(t,a),(a&130023424)===a&&(n=iu+500-pt(),10<n)){if(Fo(t,0)!==0)break;if(c=t.suspendedLanes,(c&a)!==a){Cn(),t.pingedLanes|=t.suspendedLanes&c;break}t.timeoutHandle=md(Os.bind(null,t,Hn,Co),n);break}Os(t,Hn,Co);break;case 4:if(ss(t,a),(a&4194240)===a)break;for(n=t.eventTimes,c=-1;0<a;){var h=31-Wt(a);d=1<<h,h=n[h],h>c&&(c=h),a&=~d}if(a=c,a=pt()-a,a=(120>a?120:480>a?480:1080>a?1080:1920>a?1920:3e3>a?3e3:4320>a?4320:1960*wx(a/1960))-a,10<a){t.timeoutHandle=md(Os.bind(null,t,Hn,Co),a);break}Os(t,Hn,Co);break;case 5:Os(t,Hn,Co);break;default:throw Error(i(329))}}}return Un(t,pt()),t.callbackNode===s?fh.bind(null,t):null}function cu(t,n){var s=va;return t.current.memoizedState.isDehydrated&&(Ls(t,n).flags|=256),t=ec(t,n),t!==2&&(n=Hn,Hn=s,n!==null&&du(n)),t}function du(t){Hn===null?Hn=t:Hn.push.apply(Hn,t)}function Sx(t){for(var n=t;;){if(n.flags&16384){var s=n.updateQueue;if(s!==null&&(s=s.stores,s!==null))for(var a=0;a<s.length;a++){var c=s[a],d=c.getSnapshot;c=c.value;try{if(!On(d(),c))return!1}catch{return!1}}}if(s=n.child,n.subtreeFlags&16384&&s!==null)s.return=n,n=s;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ss(t,n){for(n&=~su,n&=~Kl,t.suspendedLanes|=n,t.pingedLanes&=~n,t=t.expirationTimes;0<n;){var s=31-Wt(n),a=1<<s;t[s]=-1,n&=~a}}function hh(t){if((lt&6)!==0)throw Error(i(327));yi();var n=Fo(t,0);if((n&1)===0)return Un(t,pt()),null;var s=ec(t,n);if(t.tag!==0&&s===2){var a=Hr(t);a!==0&&(n=a,s=cu(t,a))}if(s===1)throw s=ba,Ls(t,0),ss(t,n),Un(t,pt()),s;if(s===6)throw Error(i(345));return t.finishedWork=t.current.alternate,t.finishedLanes=n,Os(t,Hn,Co),Un(t,pt()),null}function uu(t,n){var s=lt;lt|=1;try{return t(n)}finally{lt=s,lt===0&&(xi=pt()+500,El&&Jo())}}function zs(t){rs!==null&&rs.tag===0&&(lt&6)===0&&yi();var n=lt;lt|=1;var s=ur.transition,a=Ze;try{if(ur.transition=null,Ze=1,t)return t()}finally{Ze=a,ur.transition=s,lt=n,(lt&6)===0&&Jo()}}function pu(){er=gi.current,wt(gi)}function Ls(t,n){t.finishedWork=null,t.finishedLanes=0;var s=t.timeoutHandle;if(s!==-1&&(t.timeoutHandle=-1,Jg(s)),Gt!==null)for(s=Gt.return;s!==null;){var a=s;switch(wd(a),a.tag){case 1:a=a.type.childContextTypes,a!=null&&kl();break;case 3:fi(),wt(Fn),wt(bn),Pd();break;case 5:Ad(a);break;case 4:fi();break;case 13:wt(Tt);break;case 19:wt(Tt);break;case 10:Ed(a.type._context);break;case 22:case 23:pu()}s=s.return}if(an=t,Gt=t=is(t.current,null),gn=er=n,en=0,ba=null,su=Kl=Ms=0,Hn=va=null,As!==null){for(n=0;n<As.length;n++)if(s=As[n],a=s.interleaved,a!==null){s.interleaved=null;var c=a.next,d=s.pending;if(d!==null){var h=d.next;d.next=c,a.next=h}s.pending=a}As=null}return t}function mh(t,n){do{var s=Gt;try{if(_d(),Ll.current=Bl,Ol){for(var a=Pt.memoizedState;a!==null;){var c=a.queue;c!==null&&(c.pending=null),a=a.next}Ol=!1}if(Ps=0,sn=Zt=Pt=null,fa=!1,ha=0,ou.current=null,s===null||s.return===null){en=1,ba=n,Gt=null;break}e:{var d=t,h=s.return,b=s,N=n;if(n=gn,b.flags|=32768,N!==null&&typeof N=="object"&&typeof N.then=="function"){var F=N,ne=b,oe=ne.tag;if((ne.mode&1)===0&&(oe===0||oe===11||oe===15)){var te=ne.alternate;te?(ne.updateQueue=te.updateQueue,ne.memoizedState=te.memoizedState,ne.lanes=te.lanes):(ne.updateQueue=null,ne.memoizedState=null)}var Se=Df(h);if(Se!==null){Se.flags&=-257,Bf(Se,h,b,d,n),Se.mode&1&&Ff(d,F,n),n=Se,N=F;var Ee=n.updateQueue;if(Ee===null){var Ce=new Set;Ce.add(N),n.updateQueue=Ce}else Ee.add(N);break e}else{if((n&1)===0){Ff(d,F,n),fu();break e}N=Error(i(426))}}else if(Ct&&b.mode&1){var Ht=Df(h);if(Ht!==null){(Ht.flags&65536)===0&&(Ht.flags|=256),Bf(Ht,h,b,d,n),Nd(hi(N,b));break e}}d=N=hi(N,b),en!==4&&(en=2),va===null?va=[d]:va.push(d),d=h;do{switch(d.tag){case 3:d.flags|=65536,n&=-n,d.lanes|=n;var R=Lf(d,N,n);df(d,R);break e;case 1:b=N;var C=d.type,z=d.stateNode;if((d.flags&128)===0&&(typeof C.getDerivedStateFromError=="function"||z!==null&&typeof z.componentDidCatch=="function"&&(ns===null||!ns.has(z)))){d.flags|=65536,n&=-n,d.lanes|=n;var pe=Of(d,b,n);df(d,pe);break e}}d=d.return}while(d!==null)}yh(s)}catch(Ie){n=Ie,Gt===s&&s!==null&&(Gt=s=s.return);continue}break}while(!0)}function gh(){var t=ql.current;return ql.current=Bl,t===null?Bl:t}function fu(){(en===0||en===3||en===2)&&(en=4),an===null||(Ms&268435455)===0&&(Kl&268435455)===0||ss(an,gn)}function ec(t,n){var s=lt;lt|=2;var a=gh();(an!==t||gn!==n)&&(Co=null,Ls(t,n));do try{jx();break}catch(c){mh(t,c)}while(!0);if(_d(),lt=s,ql.current=a,Gt!==null)throw Error(i(261));return an=null,gn=0,en}function jx(){for(;Gt!==null;)xh(Gt)}function Nx(){for(;Gt!==null&&!ao();)xh(Gt)}function xh(t){var n=wh(t.alternate,t,er);t.memoizedProps=t.pendingProps,n===null?yh(t):Gt=n,ou.current=null}function yh(t){var n=t;do{var s=n.alternate;if(t=n.return,(n.flags&32768)===0){if(s=gx(s,n,er),s!==null){Gt=s;return}}else{if(s=xx(s,n),s!==null){s.flags&=32767,Gt=s;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{en=6,Gt=null;return}}if(n=n.sibling,n!==null){Gt=n;return}Gt=n=t}while(n!==null);en===0&&(en=5)}function Os(t,n,s){var a=Ze,c=ur.transition;try{ur.transition=null,Ze=1,kx(t,n,s,a)}finally{ur.transition=c,Ze=a}return null}function kx(t,n,s,a){do yi();while(rs!==null);if((lt&6)!==0)throw Error(i(327));s=t.finishedWork;var c=t.finishedLanes;if(s===null)return null;if(t.finishedWork=null,t.finishedLanes=0,s===t.current)throw Error(i(177));t.callbackNode=null,t.callbackPriority=0;var d=s.lanes|s.childLanes;if(ys(t,d),t===an&&(Gt=an=null,gn=0),(s.subtreeFlags&2064)===0&&(s.flags&2064)===0||Ql||(Ql=!0,Sh(Dr,function(){return yi(),null})),d=(s.flags&15990)!==0,(s.subtreeFlags&15990)!==0||d){d=ur.transition,ur.transition=null;var h=Ze;Ze=1;var b=lt;lt|=4,ou.current=null,bx(t,s),lh(s,t),xl(fd),_n=!!pd,fd=pd=null,t.current=s,vx(s),Fr(),lt=b,Ze=h,ur.transition=d}else t.current=s;if(Ql&&(Ql=!1,rs=t,Xl=c),d=t.pendingLanes,d===0&&(ns=null),xs(s.stateNode),Un(t,pt()),n!==null)for(a=t.onRecoverableError,s=0;s<n.length;s++)c=n[s],a(c.value,{componentStack:c.stack,digest:c.digest});if(Yl)throw Yl=!1,t=au,au=null,t;return(Xl&1)!==0&&t.tag!==0&&yi(),d=t.pendingLanes,(d&1)!==0?t===lu?wa++:(wa=0,lu=t):wa=0,Jo(),null}function yi(){if(rs!==null){var t=Vr(Xl),n=ur.transition,s=Ze;try{if(ur.transition=null,Ze=16>t?16:t,rs===null)var a=!1;else{if(t=rs,rs=null,Xl=0,(lt&6)!==0)throw Error(i(331));var c=lt;for(lt|=4,ke=t.current;ke!==null;){var d=ke,h=d.child;if((ke.flags&16)!==0){var b=d.deletions;if(b!==null){for(var N=0;N<b.length;N++){var F=b[N];for(ke=F;ke!==null;){var ne=ke;switch(ne.tag){case 0:case 11:case 15:ya(8,ne,d)}var oe=ne.child;if(oe!==null)oe.return=ne,ke=oe;else for(;ke!==null;){ne=ke;var te=ne.sibling,Se=ne.return;if(rh(ne),ne===F){ke=null;break}if(te!==null){te.return=Se,ke=te;break}ke=Se}}}var Ee=d.alternate;if(Ee!==null){var Ce=Ee.child;if(Ce!==null){Ee.child=null;do{var Ht=Ce.sibling;Ce.sibling=null,Ce=Ht}while(Ce!==null)}}ke=d}}if((d.subtreeFlags&2064)!==0&&h!==null)h.return=d,ke=h;else e:for(;ke!==null;){if(d=ke,(d.flags&2048)!==0)switch(d.tag){case 0:case 11:case 15:ya(9,d,d.return)}var R=d.sibling;if(R!==null){R.return=d.return,ke=R;break e}ke=d.return}}var C=t.current;for(ke=C;ke!==null;){h=ke;var z=h.child;if((h.subtreeFlags&2064)!==0&&z!==null)z.return=h,ke=z;else e:for(h=C;ke!==null;){if(b=ke,(b.flags&2048)!==0)try{switch(b.tag){case 0:case 11:case 15:Gl(9,b)}}catch(Ie){Ft(b,b.return,Ie)}if(b===h){ke=null;break e}var pe=b.sibling;if(pe!==null){pe.return=b.return,ke=pe;break e}ke=b.return}}if(lt=c,Jo(),pn&&typeof pn.onPostCommitFiberRoot=="function")try{pn.onPostCommitFiberRoot(Br,t)}catch{}a=!0}return a}finally{Ze=s,ur.transition=n}}return!1}function bh(t,n,s){n=hi(s,n),n=Lf(t,n,1),t=es(t,n,1),n=Cn(),t!==null&&(Qt(t,1,n),Un(t,n))}function Ft(t,n,s){if(t.tag===3)bh(t,t,s);else for(;n!==null;){if(n.tag===3){bh(n,t,s);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(ns===null||!ns.has(a))){t=hi(s,t),t=Of(n,t,1),n=es(n,t,1),t=Cn(),n!==null&&(Qt(n,1,t),Un(n,t));break}}n=n.return}}function _x(t,n,s){var a=t.pingCache;a!==null&&a.delete(n),n=Cn(),t.pingedLanes|=t.suspendedLanes&s,an===t&&(gn&s)===s&&(en===4||en===3&&(gn&130023424)===gn&&500>pt()-iu?Ls(t,0):su|=s),Un(t,n)}function vh(t,n){n===0&&((t.mode&1)===0?n=1:(n=co,co<<=1,(co&130023424)===0&&(co=4194304)));var s=Cn();t=ko(t,n),t!==null&&(Qt(t,n,s),Un(t,s))}function Ex(t){var n=t.memoizedState,s=0;n!==null&&(s=n.retryLane),vh(t,s)}function Cx(t,n){var s=0;switch(t.tag){case 13:var a=t.stateNode,c=t.memoizedState;c!==null&&(s=c.retryLane);break;case 19:a=t.stateNode;break;default:throw Error(i(314))}a!==null&&a.delete(n),vh(t,s)}var wh;wh=function(t,n,s){if(t!==null)if(t.memoizedProps!==n.pendingProps||Fn.current)Bn=!0;else{if((t.lanes&s)===0&&(n.flags&128)===0)return Bn=!1,mx(t,n,s);Bn=(t.flags&131072)!==0}else Bn=!1,Ct&&(n.flags&1048576)!==0&&Zp(n,$l,n.index);switch(n.lanes=0,n.tag){case 2:var a=n.type;Wl(t,n),t=n.pendingProps;var c=ii(n,bn.current);pi(n,s),c=Ld(null,n,a,t,c,s);var d=Od();return n.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,Dn(a)?(d=!0,_l(n)):d=!1,n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,Id(n),c.updater=Hl,n.stateNode=c,c._reactInternals=n,Wd(n,a,t,s),n=Kd(null,n,a,!0,d,s)):(n.tag=0,Ct&&d&&vd(n),En(null,n,c,s),n=n.child),n;case 16:a=n.elementType;e:{switch(Wl(t,n),t=n.pendingProps,c=a._init,a=c(a._payload),n.type=a,c=n.tag=Ix(a),t=kr(a,t),c){case 0:n=qd(null,n,a,t,s);break e;case 1:n=qf(null,n,a,t,s);break e;case 11:n=Hf(null,n,a,t,s);break e;case 14:n=Uf(null,n,a,kr(a.type,t),s);break e}throw Error(i(306,a,""))}return n;case 0:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:kr(a,c),qd(t,n,a,c,s);case 1:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:kr(a,c),qf(t,n,a,c,s);case 3:e:{if(Kf(n),t===null)throw Error(i(387));a=n.pendingProps,d=n.memoizedState,c=d.element,cf(t,n),Ml(n,a,null,s);var h=n.memoizedState;if(a=h.element,d.isDehydrated)if(d={element:a,isDehydrated:!1,cache:h.cache,pendingSuspenseBoundaries:h.pendingSuspenseBoundaries,transitions:h.transitions},n.updateQueue.baseState=d,n.memoizedState=d,n.flags&256){c=hi(Error(i(423)),n),n=Yf(t,n,a,s,c);break e}else if(a!==c){c=hi(Error(i(424)),n),n=Yf(t,n,a,s,c);break e}else for(Zn=Yo(n.stateNode.containerInfo.firstChild),Jn=n,Ct=!0,Nr=null,s=af(n,null,a,s),n.child=s;s;)s.flags=s.flags&-3|4096,s=s.sibling;else{if(ci(),a===c){n=Eo(t,n,s);break e}En(t,n,a,s)}n=n.child}return n;case 5:return pf(n),t===null&&jd(n),a=n.type,c=n.pendingProps,d=t!==null?t.memoizedProps:null,h=c.children,hd(a,c)?h=null:d!==null&&hd(a,d)&&(n.flags|=32),Gf(t,n),En(t,n,h,s),n.child;case 6:return t===null&&jd(n),null;case 13:return Qf(t,n,s);case 4:return Rd(n,n.stateNode.containerInfo),a=n.pendingProps,t===null?n.child=di(n,null,a,s):En(t,n,a,s),n.child;case 11:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:kr(a,c),Hf(t,n,a,c,s);case 7:return En(t,n,n.pendingProps,s),n.child;case 8:return En(t,n,n.pendingProps.children,s),n.child;case 12:return En(t,n,n.pendingProps.children,s),n.child;case 10:e:{if(a=n.type._context,c=n.pendingProps,d=n.memoizedProps,h=c.value,yt(Al,a._currentValue),a._currentValue=h,d!==null)if(On(d.value,h)){if(d.children===c.children&&!Fn.current){n=Eo(t,n,s);break e}}else for(d=n.child,d!==null&&(d.return=n);d!==null;){var b=d.dependencies;if(b!==null){h=d.child;for(var N=b.firstContext;N!==null;){if(N.context===a){if(d.tag===1){N=_o(-1,s&-s),N.tag=2;var F=d.updateQueue;if(F!==null){F=F.shared;var ne=F.pending;ne===null?N.next=N:(N.next=ne.next,ne.next=N),F.pending=N}}d.lanes|=s,N=d.alternate,N!==null&&(N.lanes|=s),Cd(d.return,s,n),b.lanes|=s;break}N=N.next}}else if(d.tag===10)h=d.type===n.type?null:d.child;else if(d.tag===18){if(h=d.return,h===null)throw Error(i(341));h.lanes|=s,b=h.alternate,b!==null&&(b.lanes|=s),Cd(h,s,n),h=d.sibling}else h=d.child;if(h!==null)h.return=d;else for(h=d;h!==null;){if(h===n){h=null;break}if(d=h.sibling,d!==null){d.return=h.return,h=d;break}h=h.return}d=h}En(t,n,c.children,s),n=n.child}return n;case 9:return c=n.type,a=n.pendingProps.children,pi(n,s),c=cr(c),a=a(c),n.flags|=1,En(t,n,a,s),n.child;case 14:return a=n.type,c=kr(a,n.pendingProps),c=kr(a.type,c),Uf(t,n,a,c,s);case 15:return Wf(t,n,n.type,n.pendingProps,s);case 17:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:kr(a,c),Wl(t,n),n.tag=1,Dn(a)?(t=!0,_l(n)):t=!1,pi(n,s),Mf(n,a,c),Wd(n,a,c,s),Kd(null,n,a,!0,t,s);case 19:return Jf(t,n,s);case 22:return Vf(t,n,s)}throw Error(i(156,n.tag))};function Sh(t,n){return gs(t,n)}function $x(t,n,s,a){this.tag=t,this.key=s,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function pr(t,n,s,a){return new $x(t,n,s,a)}function hu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ix(t){if(typeof t=="function")return hu(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Le)return 11;if(t===dt)return 14}return 2}function is(t,n){var s=t.alternate;return s===null?(s=pr(t.tag,n,t.key,t.mode),s.elementType=t.elementType,s.type=t.type,s.stateNode=t.stateNode,s.alternate=t,t.alternate=s):(s.pendingProps=n,s.type=t.type,s.flags=0,s.subtreeFlags=0,s.deletions=null),s.flags=t.flags&14680064,s.childLanes=t.childLanes,s.lanes=t.lanes,s.child=t.child,s.memoizedProps=t.memoizedProps,s.memoizedState=t.memoizedState,s.updateQueue=t.updateQueue,n=t.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},s.sibling=t.sibling,s.index=t.index,s.ref=t.ref,s}function tc(t,n,s,a,c,d){var h=2;if(a=t,typeof t=="function")hu(t)&&(h=1);else if(typeof t=="string")h=5;else e:switch(t){case ee:return Fs(s.children,c,d,n);case xe:h=8,c|=8;break;case A:return t=pr(12,s,n,c|2),t.elementType=A,t.lanes=d,t;case ie:return t=pr(13,s,n,c),t.elementType=ie,t.lanes=d,t;case Oe:return t=pr(19,s,n,c),t.elementType=Oe,t.lanes=d,t;case Te:return nc(s,c,d,n);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case We:h=10;break e;case we:h=9;break e;case Le:h=11;break e;case dt:h=14;break e;case D:h=16,a=null;break e}throw Error(i(130,t==null?t:typeof t,""))}return n=pr(h,s,n,c),n.elementType=t,n.type=a,n.lanes=d,n}function Fs(t,n,s,a){return t=pr(7,t,a,n),t.lanes=s,t}function nc(t,n,s,a){return t=pr(22,t,a,n),t.elementType=Te,t.lanes=s,t.stateNode={isHidden:!1},t}function mu(t,n,s){return t=pr(6,t,null,n),t.lanes=s,t}function gu(t,n,s){return n=pr(4,t.children!==null?t.children:[],t.key,n),n.lanes=s,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}function Rx(t,n,s,a,c){this.tag=n,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ur(0),this.expirationTimes=Ur(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ur(0),this.identifierPrefix=a,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function xu(t,n,s,a,c,d,h,b,N){return t=new Rx(t,n,s,b,N),n===1?(n=1,d===!0&&(n|=8)):n=0,d=pr(3,null,null,n),t.current=d,d.stateNode=t,d.memoizedState={element:a,isDehydrated:s,cache:null,transitions:null,pendingSuspenseBoundaries:null},Id(d),t}function Ax(t,n,s){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ge,key:a==null?null:""+a,children:t,containerInfo:n,implementation:s}}function jh(t){if(!t)return Xo;t=t._reactInternals;e:{if(st(t)!==t||t.tag!==1)throw Error(i(170));var n=t;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(Dn(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(i(171))}if(t.tag===1){var s=t.type;if(Dn(s))return Qp(t,s,n)}return n}function Nh(t,n,s,a,c,d,h,b,N){return t=xu(s,a,!0,t,c,d,h,b,N),t.context=jh(null),s=t.current,a=Cn(),c=os(s),d=_o(a,c),d.callback=n??null,es(s,d,c),t.current.lanes=c,Qt(t,c,a),Un(t,a),t}function rc(t,n,s,a){var c=n.current,d=Cn(),h=os(c);return s=jh(s),n.context===null?n.context=s:n.pendingContext=s,n=_o(d,h),n.payload={element:t},a=a===void 0?null:a,a!==null&&(n.callback=a),t=es(c,n,h),t!==null&&(Cr(t,c,h,d),Pl(t,c,h)),h}function oc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function kh(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var s=t.retryLane;t.retryLane=s!==0&&s<n?s:n}}function yu(t,n){kh(t,n),(t=t.alternate)&&kh(t,n)}function Tx(){return null}var _h=typeof reportError=="function"?reportError:function(t){console.error(t)};function bu(t){this._internalRoot=t}sc.prototype.render=bu.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(i(409));rc(t,n,null,null)},sc.prototype.unmount=bu.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;zs(function(){rc(null,t,null,null)}),n[wo]=null}};function sc(t){this._internalRoot=t}sc.prototype.unstable_scheduleHydration=function(t){if(t){var n=vs();t={blockedOn:null,target:t,priority:n};for(var s=0;s<re.length&&n!==0&&n<re[s].priority;s++);re.splice(s,0,t),s===0&&Qe(t)}};function vu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function ic(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Eh(){}function Px(t,n,s,a,c){if(c){if(typeof a=="function"){var d=a;a=function(){var F=oc(h);d.call(F)}}var h=Nh(n,a,t,0,null,!1,!1,"",Eh);return t._reactRootContainer=h,t[wo]=h.current,sa(t.nodeType===8?t.parentNode:t),zs(),h}for(;c=t.lastChild;)t.removeChild(c);if(typeof a=="function"){var b=a;a=function(){var F=oc(N);b.call(F)}}var N=xu(t,0,!1,null,null,!1,!1,"",Eh);return t._reactRootContainer=N,t[wo]=N.current,sa(t.nodeType===8?t.parentNode:t),zs(function(){rc(n,N,s,a)}),N}function ac(t,n,s,a,c){var d=s._reactRootContainer;if(d){var h=d;if(typeof c=="function"){var b=c;c=function(){var N=oc(h);b.call(N)}}rc(n,h,t,c)}else h=Px(s,n,t,c,a);return oc(h)}Tn=function(t){switch(t.tag){case 3:var n=t.stateNode;if(n.current.memoizedState.isDehydrated){var s=kn(n.pendingLanes);s!==0&&(Wr(n,s|1),Un(n,pt()),(lt&6)===0&&(xi=pt()+500,Jo()))}break;case 13:zs(function(){var a=ko(t,1);if(a!==null){var c=Cn();Cr(a,t,1,c)}}),yu(t,1)}},Do=function(t){if(t.tag===13){var n=ko(t,134217728);if(n!==null){var s=Cn();Cr(n,t,134217728,s)}yu(t,134217728)}},bs=function(t){if(t.tag===13){var n=os(t),s=ko(t,n);if(s!==null){var a=Cn();Cr(s,t,n,a)}yu(t,n)}},vs=function(){return Ze},uo=function(t,n){var s=Ze;try{return Ze=t,n()}finally{Ze=s}},Q=function(t,n,s){switch(n){case"input":if(Ue(t,s),n=s.name,s.type==="radio"&&n!=null){for(s=t;s.parentNode;)s=s.parentNode;for(s=s.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<s.length;n++){var a=s[n];if(a!==t&&a.form===t.form){var c=Nl(a);if(!c)throw Error(i(90));gt(a),Ue(a,c)}}}break;case"textarea":dn(t,s);break;case"select":n=s.value,n!=null&&Ye(t,!!s.multiple,n,!1)}},yr=uu,oo=zs;var Mx={usingClientEntryPoint:!1,Events:[la,oi,Nl,tr,ro,uu]},Sa={findFiberByHostInstance:Cs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},zx={bundleType:Sa.bundleType,version:Sa.version,rendererPackageName:Sa.rendererPackageName,rendererConfig:Sa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:W.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=io(t),t===null?null:t.stateNode},findFiberByHostInstance:Sa.findFiberByHostInstance||Tx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var lc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!lc.isDisabled&&lc.supportsFiber)try{Br=lc.inject(zx),pn=lc}catch{}}return Wn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Mx,Wn.createPortal=function(t,n){var s=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!vu(n))throw Error(i(200));return Ax(t,n,null,s)},Wn.createRoot=function(t,n){if(!vu(t))throw Error(i(299));var s=!1,a="",c=_h;return n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(c=n.onRecoverableError)),n=xu(t,1,!1,null,null,s,!1,a,c),t[wo]=n.current,sa(t.nodeType===8?t.parentNode:t),new bu(n)},Wn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(i(188)):(t=Object.keys(t).join(","),Error(i(268,t)));return t=io(n),t=t===null?null:t.stateNode,t},Wn.flushSync=function(t){return zs(t)},Wn.hydrate=function(t,n,s){if(!ic(n))throw Error(i(200));return ac(null,t,n,!0,s)},Wn.hydrateRoot=function(t,n,s){if(!vu(t))throw Error(i(405));var a=s!=null&&s.hydratedSources||null,c=!1,d="",h=_h;if(s!=null&&(s.unstable_strictMode===!0&&(c=!0),s.identifierPrefix!==void 0&&(d=s.identifierPrefix),s.onRecoverableError!==void 0&&(h=s.onRecoverableError)),n=Nh(n,null,t,1,s??null,c,!1,d,h),t[wo]=n.current,sa(t),a)for(t=0;t<a.length;t++)s=a[t],c=s._getVersion,c=c(s._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[s,c]:n.mutableSourceEagerHydrationData.push(s,c);return new sc(n)},Wn.render=function(t,n,s){if(!ic(n))throw Error(i(200));return ac(null,t,n,!1,s)},Wn.unmountComponentAtNode=function(t){if(!ic(t))throw Error(i(40));return t._reactRootContainer?(zs(function(){ac(null,null,t,!1,function(){t._reactRootContainer=null,t[wo]=null})}),!0):!1},Wn.unstable_batchedUpdates=uu,Wn.unstable_renderSubtreeIntoContainer=function(t,n,s,a){if(!ic(s))throw Error(i(200));if(t==null||t._reactInternals===void 0)throw Error(i(38));return ac(t,n,s,!1,a)},Wn.version="18.3.1-next-f1338f8080-20240426",Wn}var zh;function qx(){if(zh)return ju.exports;zh=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(o){console.error(o)}}return e(),ju.exports=Gx(),ju.exports}var Lh;function Kx(){if(Lh)return cc;Lh=1;var e=qx();return cc.createRoot=e.createRoot,cc.hydrateRoot=e.hydrateRoot,cc}var Yx=Kx();const Qx="modulepreload",Xx=function(e){return"/"+e},Oh={},hs=function(o,i,l){let u=Promise.resolve();if(i&&i.length>0){let m=function(q){return Promise.all(q.map(P=>Promise.resolve(P).then(L=>({status:"fulfilled",value:L}),L=>({status:"rejected",reason:L}))))};document.getElementsByTagName("link");const v=document.querySelector("meta[property=csp-nonce]"),w=(v==null?void 0:v.nonce)||(v==null?void 0:v.getAttribute("nonce"));u=m(i.map(q=>{if(q=Xx(q),q in Oh)return;Oh[q]=!0;const P=q.endsWith(".css"),L=P?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${q}"]${L}`))return;const J=document.createElement("link");if(J.rel=P?"stylesheet":Qx,P||(J.as="script"),J.crossOrigin="",J.href=q,w&&J.setAttribute("nonce",w),document.head.appendChild(J),P)return new Promise((me,X)=>{J.addEventListener("load",me),J.addEventListener("error",()=>X(new Error(`Unable to preload CSS for ${q}`)))})}))}function f(m){const v=new Event("vite:preloadError",{cancelable:!0});if(v.payload=m,window.dispatchEvent(v),!v.defaultPrevented)throw m}return u.then(m=>{for(const v of m||[])v.status==="rejected"&&f(v.reason);return o().catch(f)})};var St="-ms-",Ua="-moz-",ut="-webkit-",Ym="comm",Kc="rule",Np="decl",Jx="@import",Zx="@namespace",Qm="@keyframes",e0="@layer",Xm=Math.abs,kp=String.fromCharCode,sp=Object.assign;function t0(e,o){return tn(e,0)^45?(((o<<2^tn(e,0))<<2^tn(e,1))<<2^tn(e,2))<<2^tn(e,3):0}function Jm(e){return e.trim()}function Ao(e,o){return(e=o.exec(e))?e[0]:e}function Xe(e,o,i){return e.replace(o,i)}function Nc(e,o,i){return e.indexOf(o,i)}function tn(e,o){return e.charCodeAt(o)|0}function Gs(e,o,i){return e.slice(o,i)}function $r(e){return e.length}function Zm(e){return e.length}function za(e,o){return o.push(e),e}function n0(e,o){return e.map(o).join("")}function Fh(e,o){return e.filter(function(i){return!Ao(i,o)})}var Yc=1,Ri=1,eg=0,gr=0,qt=0,Pi="";function Qc(e,o,i,l,u,f,m,v){return{value:e,root:o,parent:i,type:l,props:u,children:f,line:Yc,column:Ri,length:m,return:"",siblings:v}}function cs(e,o){return sp(Qc("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},o)}function bi(e){for(;e.root;)e=cs(e.root,{children:[e]});za(e,e.siblings)}function r0(){return qt}function o0(){return qt=gr>0?tn(Pi,--gr):0,Ri--,qt===10&&(Ri=1,Yc--),qt}function Tr(){return qt=gr<eg?tn(Pi,gr++):0,Ri++,qt===10&&(Ri=1,Yc++),qt}function ds(){return tn(Pi,gr)}function kc(){return gr}function Xc(e,o){return Gs(Pi,e,o)}function qa(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function s0(e){return Yc=Ri=1,eg=$r(Pi=e),gr=0,[]}function i0(e){return Pi="",e}function _u(e){return Jm(Xc(gr-1,ip(e===91?e+2:e===40?e+1:e)))}function a0(e){for(;(qt=ds())&&qt<33;)Tr();return qa(e)>2||qa(qt)>3?"":" "}function l0(e,o){for(;--o&&Tr()&&!(qt<48||qt>102||qt>57&&qt<65||qt>70&&qt<97););return Xc(e,kc()+(o<6&&ds()==32&&Tr()==32))}function ip(e){for(;Tr();)switch(qt){case e:return gr;case 34:case 39:e!==34&&e!==39&&ip(qt);break;case 40:e===41&&ip(e);break;case 92:Tr();break}return gr}function c0(e,o){for(;Tr()&&e+qt!==57;)if(e+qt===84&&ds()===47)break;return"/*"+Xc(o,gr-1)+"*"+kp(e===47?e:Tr())}function d0(e){for(;!qa(ds());)Tr();return Xc(e,gr)}function u0(e){return i0(_c("",null,null,null,[""],e=s0(e),0,[0],e))}function _c(e,o,i,l,u,f,m,v,w){for(var q=0,P=0,L=m,J=0,me=0,X=0,Z=1,M=1,Y=1,k=0,$="",W=u,H=f,ge=l,ee=$;M;)switch(X=k,k=Tr()){case 40:if(X!=108&&tn(ee,L-1)==58){Nc(ee+=Xe(_u(k),"&","&\f"),"&\f",Xm(q?v[q-1]:0))!=-1&&(Y=-1);break}case 34:case 39:case 91:ee+=_u(k);break;case 9:case 10:case 13:case 32:ee+=a0(X);break;case 92:ee+=l0(kc()-1,7);continue;case 47:switch(ds()){case 42:case 47:za(p0(c0(Tr(),kc()),o,i,w),w),(qa(X||1)==5||qa(ds()||1)==5)&&$r(ee)&&Gs(ee,-1,void 0)!==" "&&(ee+=" ");break;default:ee+="/"}break;case 123*Z:v[q++]=$r(ee)*Y;case 125*Z:case 59:case 0:switch(k){case 0:case 125:M=0;case 59+P:Y==-1&&(ee=Xe(ee,/\f/g,"")),me>0&&($r(ee)-L||Z===0&&X===47)&&za(me>32?Bh(ee+";",l,i,L-1,w):Bh(Xe(ee," ","")+";",l,i,L-2,w),w);break;case 59:ee+=";";default:if(za(ge=Dh(ee,o,i,q,P,u,v,$,W=[],H=[],L,f),f),k===123)if(P===0)_c(ee,o,ge,ge,W,f,L,v,H);else{switch(J){case 99:if(tn(ee,3)===110)break;case 108:if(tn(ee,2)===97)break;default:P=0;case 100:case 109:case 115:}P?_c(e,ge,ge,l&&za(Dh(e,ge,ge,0,0,u,v,$,u,W=[],L,H),H),u,H,L,v,l?W:H):_c(ee,ge,ge,ge,[""],H,0,v,H)}}q=P=me=0,Z=Y=1,$=ee="",L=m;break;case 58:L=1+$r(ee),me=X;default:if(Z<1){if(k==123)--Z;else if(k==125&&Z++==0&&o0()==125)continue}switch(ee+=kp(k),k*Z){case 38:Y=P>0?1:(ee+="\f",-1);break;case 44:v[q++]=($r(ee)-1)*Y,Y=1;break;case 64:ds()===45&&(ee+=_u(Tr())),J=ds(),P=L=$r($=ee+=d0(kc())),k++;break;case 45:X===45&&$r(ee)==2&&(Z=0)}}return f}function Dh(e,o,i,l,u,f,m,v,w,q,P,L){for(var J=u-1,me=u===0?f:[""],X=Zm(me),Z=0,M=0,Y=0;Z<l;++Z)for(var k=0,$=Gs(e,J+1,J=Xm(M=m[Z])),W=e;k<X;++k)(W=Jm(M>0?me[k]+" "+$:Xe($,/&\f/g,me[k])))&&(w[Y++]=W);return Qc(e,o,i,u===0?Kc:v,w,q,P,L)}function p0(e,o,i,l){return Qc(e,o,i,Ym,kp(r0()),Gs(e,2,-2),0,l)}function Bh(e,o,i,l,u){return Qc(e,o,i,Np,Gs(e,0,l),Gs(e,l+1,-1),l,u)}function tg(e,o,i){switch(t0(e,o)){case 5103:return ut+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return ut+e+e;case 4855:return ut+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return Ua+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return ut+e+Ua+e+St+e+e;case 5936:switch(tn(e,o+11)){case 114:return ut+e+St+Xe(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return ut+e+St+Xe(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return ut+e+St+Xe(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return ut+e+St+e+e;case 6165:return ut+e+St+"flex-"+e+e;case 5187:return ut+e+Xe(e,/(\w+).+(:[^]+)/,ut+"box-$1$2"+St+"flex-$1$2")+e;case 5443:return ut+e+St+"flex-item-"+Xe(e,/flex-|-self/g,"")+(Ao(e,/flex-|baseline/)?"":St+"grid-row-"+Xe(e,/flex-|-self/g,""))+e;case 4675:return ut+e+St+"flex-line-pack"+Xe(e,/align-content|flex-|-self/g,"")+e;case 5548:return ut+e+St+Xe(e,"shrink","negative")+e;case 5292:return ut+e+St+Xe(e,"basis","preferred-size")+e;case 6060:return ut+"box-"+Xe(e,"-grow","")+ut+e+St+Xe(e,"grow","positive")+e;case 4554:return ut+Xe(e,/([^-])(transform)/g,"$1"+ut+"$2")+e;case 6187:return Xe(Xe(Xe(e,/(zoom-|grab)/,ut+"$1"),/(image-set)/,ut+"$1"),e,"")+e;case 5495:case 3959:return Xe(e,/(image-set\([^]*)/,ut+"$1$`$1");case 4968:return Xe(Xe(e,/(.+:)(flex-)?(.*)/,ut+"box-pack:$3"+St+"flex-pack:$3"),/space-between/,"justify")+ut+e+e;case 4200:if(!Ao(e,/flex-|baseline/))return St+"grid-column-align"+Gs(e,o)+e;break;case 2592:case 3360:return St+Xe(e,"template-","")+e;case 4384:case 3616:return i&&i.some(function(l,u){return o=u,Ao(l.props,/grid-\w+-end/)})?~Nc(e+(i=i[o].value),"span",0)?e:St+Xe(e,"-start","")+e+St+"grid-row-span:"+(~Nc(i,"span",0)?Ao(i,/\d+/):+Ao(i,/\d+/)-+Ao(e,/\d+/))+";":St+Xe(e,"-start","")+e;case 4896:case 4128:return i&&i.some(function(l){return Ao(l.props,/grid-\w+-start/)})?e:St+Xe(Xe(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return Xe(e,/(.+)-inline(.+)/,ut+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if($r(e)-1-o>6)switch(tn(e,o+1)){case 109:if(tn(e,o+4)!==45)break;case 102:return Xe(e,/(.+:)(.+)-([^]+)/,"$1"+ut+"$2-$3$1"+Ua+(tn(e,o+3)==108?"$3":"$2-$3"))+e;case 115:return~Nc(e,"stretch",0)?tg(Xe(e,"stretch","fill-available"),o,i)+e:e}break;case 5152:case 5920:return Xe(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(l,u,f,m,v,w,q){return St+u+":"+f+q+(m?St+u+"-span:"+(v?w:+w-+f)+q:"")+e});case 4949:if(tn(e,o+6)===121)return Xe(e,":",":"+ut)+e;break;case 6444:switch(tn(e,tn(e,14)===45?18:11)){case 120:return Xe(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+ut+(tn(e,14)===45?"inline-":"")+"box$3$1"+ut+"$2$3$1"+St+"$2box$3")+e;case 100:return Xe(e,":",":"+St)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Xe(e,"scroll-","scroll-snap-")+e}return e}function Fc(e,o){for(var i="",l=0;l<e.length;l++)i+=o(e[l],l,e,o)||"";return i}function f0(e,o,i,l){switch(e.type){case e0:if(e.children.length)break;case Jx:case Zx:case Np:return e.return=e.return||e.value;case Ym:return"";case Qm:return e.return=e.value+"{"+Fc(e.children,l)+"}";case Kc:if(!$r(e.value=e.props.join(",")))return""}return $r(i=Fc(e.children,l))?e.return=e.value+"{"+i+"}":""}function h0(e){var o=Zm(e);return function(i,l,u,f){for(var m="",v=0;v<o;v++)m+=e[v](i,l,u,f)||"";return m}}function m0(e){return function(o){o.root||(o=o.return)&&e(o)}}function g0(e,o,i,l){if(e.length>-1&&!e.return)switch(e.type){case Np:e.return=tg(e.value,e.length,i);return;case Qm:return Fc([cs(e,{value:Xe(e.value,"@","@"+ut)})],l);case Kc:if(e.length)return n0(i=e.props,function(u){switch(Ao(u,l=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":bi(cs(e,{props:[Xe(u,/:(read-\w+)/,":"+Ua+"$1")]})),bi(cs(e,{props:[u]})),sp(e,{props:Fh(i,l)});break;case"::placeholder":bi(cs(e,{props:[Xe(u,/:(plac\w+)/,":"+ut+"input-$1")]})),bi(cs(e,{props:[Xe(u,/:(plac\w+)/,":"+Ua+"$1")]})),bi(cs(e,{props:[Xe(u,/:(plac\w+)/,St+"input-$1")]})),bi(cs(e,{props:[u]})),sp(e,{props:Fh(i,l)});break}return""})}}var Ci={};function Po(e,...o){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${o.length>0?` Args: ${o.join(", ")}`:""}`)}var Eu,Cu;const Ai=typeof process<"u"&&Ci!==void 0&&(Ci.REACT_APP_SC_ATTR||Ci.SC_ATTR)||"data-styled",ng="active",rg="data-styled-version",Jc="6.6.0",_p=`/*!sc*/
`,Wa=typeof window<"u"&&typeof document<"u";if(!nn.createContext)throw Po(19);function Hh(e){if(typeof process<"u"&&Ci!==void 0){const o=Ci[e];if(o!==void 0&&o!=="")return o!=="false"}}const x0=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(Cu=(Eu=Hh("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&Eu!==void 0?Eu:Hh("SC_DISABLE_SPEEDY"))!==null&&Cu!==void 0?Cu:typeof process<"u"&&Ci!==void 0&&!1),og="sc-keyframes-",y0={};let Ec=new Map,Dc=new Map,Cc=1;const La=e=>{if(Ec.has(e))return Ec.get(e);for(;Dc.has(Cc);)Cc++;const o=Cc++;return Ec.set(e,o),Dc.set(o,e),o},b0=e=>Dc.get(e),v0=(e,o)=>{Cc=o+1,Ec.set(e,o),Dc.set(o,e)},Ep=Object.freeze([]),Ti=Object.freeze({});function sg(e,o,i=Ti){return e.theme!==i.theme&&e.theme||o||i.theme}const w0=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,S0=/(^-|-$)/g;function ig(e){return e.replace(w0,"-").replace(S0,"")}const j0=/(a)(d)/gi,Uh=e=>String.fromCharCode(e+(e>25?39:97));function Cp(e){let o,i="";for(o=Math.abs(e);o>52;o=o/52|0)i=Uh(o%52)+i;return(Uh(o%52)+i).replace(j0,"$1-$2")}const ap=5381,Ws=(e,o)=>{let i=o.length;for(;i;)e=33*e^o.charCodeAt(--i);return e},ag=e=>Ws(ap,e);function $p(e){return Cp(ag(e)>>>0)}function N0(e){return e.displayName||e.name||"Component"}function lp(e){return typeof e=="string"&&!0}function k0(e){return lp(e)?`styled.${e}`:`Styled(${N0(e)})`}const lg=Symbol.for("react.memo"),_0=Symbol.for("react.forward_ref"),E0={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},C0={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},cg={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},$0={[_0]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[lg]:cg};function Wh(e){return("type"in(o=e)&&o.type.$$typeof)===lg?cg:"$$typeof"in e?$0[e.$$typeof]:E0;var o}const I0=Object.defineProperty,R0=Object.getOwnPropertyNames,A0=Object.getOwnPropertySymbols,T0=Object.getOwnPropertyDescriptor,P0=Object.getPrototypeOf,M0=Object.prototype;function dg(e,o,i){if(typeof o!="string"){const l=P0(o);l&&l!==M0&&dg(e,l,i);const u=R0(o).concat(A0(o)),f=Wh(e),m=Wh(o);for(let v=0;v<u.length;++v){const w=u[v];if(!(w in C0||i&&i[w]||m&&w in m||f&&w in f)){const q=T0(o,w);try{I0(e,w,q)}catch{}}}}return e}function Mi(e){return typeof e=="function"}const z0=Symbol.for("react.forward_ref");function Ip(e){return e!=null&&(typeof e=="object"||typeof e=="function")&&e.$$typeof===z0&&"styledComponentId"in e}function Oa(e,o){return e&&o?e+" "+o:e||o||""}function Bc(e,o){return e.join("")}function Ka(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function cp(e,o,i=!1){if(!i&&!Ka(e)&&!Array.isArray(e))return o;if(Array.isArray(o))for(let l=0;l<o.length;l++)e[l]=cp(e[l],o[l]);else if(Ka(o))for(const l in o)e[l]=cp(e[l],o[l]);return e}function Rp(e,o){Object.defineProperty(e,"toString",{value:o})}const L0=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let o=this._cIndex;if(e>this._cGroup)for(let i=this._cGroup;i<e;i++)o+=this.groupSizes[i];else for(let i=this._cGroup-1;i>=e;i--)o-=this.groupSizes[i];return this._cGroup=e,this._cIndex=o,o}insertRules(e,o){if(e>=this.groupSizes.length){const u=this.groupSizes,f=u.length;let m=f;for(;e>=m;)if(m<<=1,m<0)throw Po(16,`${e}`);this.groupSizes=new Uint32Array(m),this.groupSizes.set(u),this.length=m;for(let v=f;v<m;v++)this.groupSizes[v]=0}let i=this.indexOfGroup(e+1),l=0;for(let u=0,f=o.length;u<f;u++)this.tag.insertRule(i,o[u])&&(this.groupSizes[e]++,i++,l++);l>0&&this._cGroup>e&&(this._cIndex+=l)}clearGroup(e){if(e<this.length){const o=this.groupSizes[e],i=this.indexOfGroup(e),l=i+o;this.groupSizes[e]=0;for(let u=i;u<l;u++)this.tag.deleteRule(i);o>0&&this._cGroup>e&&(this._cIndex-=o)}}getGroup(e){let o="";if(e>=this.length||this.groupSizes[e]===0)return o;const i=this.groupSizes[e],l=this.indexOfGroup(e),u=l+i;for(let f=l;f<u;f++)o+=this.tag.getRule(f)+_p;return o}},O0=`style[${Ai}][${rg}="${Jc}"]`,F0=new RegExp(`^${Ai}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),Vh=e=>typeof ShadowRoot<"u"&&e instanceof ShadowRoot||"host"in e&&e.nodeType===11,dp=e=>{if(!e)return document;if(Vh(e))return e;if("getRootNode"in e){const o=e.getRootNode();if(Vh(o))return o}return document},D0=(e,o,i)=>{const l=i.split(",");let u;for(let f=0,m=l.length;f<m;f++)(u=l[f])&&e.registerName(o,u)},B0=(e,o)=>{var i;const l=((i=o.textContent)!==null&&i!==void 0?i:"").split(_p),u=[];for(let f=0,m=l.length;f<m;f++){const v=l[f].trim();if(!v)continue;const w=v.match(F0);if(w){const q=0|parseInt(w[1],10),P=w[2];q!==0&&(v0(P,q),D0(e,P,w[3]),e.getTag().insertRules(q,u)),u.length=0}else u.push(v)}},$u=e=>{const i=dp(e.options.target).querySelectorAll(O0);for(let l=0,u=i.length;l<u;l++){const f=i[l];f&&f.getAttribute(Ai)!==ng&&(B0(e,f),f.parentNode&&f.parentNode.removeChild(f))}};let Na=!1;function H0(){if(Na!==!1)return Na;if(typeof document<"u"){const e=document.head.querySelector('meta[property="csp-nonce"]');if(e)return Na=e.nonce||e.getAttribute("content")||void 0;const o=document.head.querySelector('meta[name="sc-nonce"]');if(o)return Na=o.getAttribute("content")||void 0}return Na=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const ug=(e,o)=>{if(typeof document>"u")throw Po(20);const i=document.head,l=e||i,u=document.createElement("style"),f=(w=>{const q=Array.from(w.querySelectorAll(`style[${Ai}]`));return q[q.length-1]})(l),m=f!==void 0?f.nextSibling:null;u.setAttribute(Ai,ng),u.setAttribute(rg,Jc);const v=o||H0();return v&&u.setAttribute("nonce",v),l.insertBefore(u,m),u},U0=class{constructor(e,o){this.element=ug(e,o),this.element.appendChild(document.createTextNode("")),this.sheet=(i=>{var l;if(i.sheet)return i.sheet;const u=(l=i.getRootNode().styleSheets)!==null&&l!==void 0?l:document.styleSheets;for(let f=0,m=u.length;f<m;f++){const v=u[f];if(v.ownerNode===i)return v}throw Po(17)})(this.element),this.length=0}insertRule(e,o){try{return this.sheet.insertRule(o,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){const o=this.sheet.cssRules[e];return o&&o.cssText?o.cssText:""}},W0=class{constructor(e,o){this.element=ug(e,o),this.nodes=this.element.childNodes,this.length=0}insertRule(e,o){if(e<=this.length&&e>=0){const i=document.createTextNode(o);return this.element.insertBefore(i,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:""}};let Gh=Wa;const V0={isServer:!Wa,useCSSOMInjection:!x0};class Xa{static registerId(o){return La(o)}constructor(o=Ti,i={},l){this.options=Object.assign(Object.assign({},V0),o),this.gs=i,this.keyframeIds=new Set,this.names=new Map(l),this.server=!!o.isServer,!this.server&&Wa&&Gh&&(Gh=!1,$u(this)),Rp(this,()=>(u=>{const f=u.getTag(),{length:m}=f;let v="";for(let w=0;w<m;w++){const q=b0(w);if(q===void 0)continue;const P=u.names.get(q);if(P===void 0||!P.size)continue;const L=f.getGroup(w);if(L.length===0)continue;const J=Ai+".g"+w+'[id="'+q+'"]';let me="";for(const X of P)X.length>0&&(me+=X+",");v+=L+J+'{content:"'+me+'"}'+_p}return v})(this))}rehydrate(){!this.server&&Wa&&$u(this)}reconstructWithOptions(o,i=!0){const l=new Xa(Object.assign(Object.assign({},this.options),o),this.gs,i&&this.names||void 0);return l.keyframeIds=new Set(this.keyframeIds),!this.server&&Wa&&o.target!==this.options.target&&dp(this.options.target)!==dp(o.target)&&$u(l),l}allocateGSInstance(o){return this.gs[o]=(this.gs[o]||0)+1}getTag(){return this.tag||(this.tag=(o=(({useCSSOMInjection:i,target:l,nonce:u})=>i?new U0(l,u):new W0(l,u))(this.options),new L0(o)));var o}hasNameForId(o,i){var l,u;return(u=(l=this.names.get(o))===null||l===void 0?void 0:l.has(i))!==null&&u!==void 0&&u}registerName(o,i){La(o),o.startsWith(og)&&this.keyframeIds.add(o);const l=this.names.get(o);l?l.add(i):this.names.set(o,new Set([i]))}insertRules(o,i,l){this.registerName(o,i),this.getTag().insertRules(La(o),l)}clearNames(o){this.names.has(o)&&this.names.get(o).clear()}clearRules(o){this.getTag().clearGroup(La(o)),this.clearNames(o)}clearTag(){this.tag=void 0}}const pg=new WeakSet,G0={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function q0(e,o){return o==null||typeof o=="boolean"||o===""?"":typeof o!="number"||o===0||e in G0||e.startsWith("--")?String(o).trim():o+"px"}const Us=47;function qh(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let o="";for(let i=0;i<e.length;i++){const l=e.charCodeAt(i);o+=l>=65&&l<=90?"-"+String.fromCharCode(l+32):e[i]}return o.startsWith("ms-")?"-"+o:o}const fg=Symbol.for("sc-keyframes");function K0(e){return typeof e=="object"&&e!==null&&fg in e}function hg(e){return Mi(e)&&!(e.prototype&&e.prototype.isReactComponent)}const mg=e=>e==null||e===!1||e==="",Y0=Symbol.for("react.client.reference");function Kh(e){return e.$$typeof===Y0}function gg(e,o){for(const i in e){const l=e[i];e.hasOwnProperty(i)&&!mg(l)&&(Array.isArray(l)&&pg.has(l)||Mi(l)?o.push(qh(i)+":",l,";"):Ka(l)?(o.push(i+" {"),gg(l,o),o.push("}")):o.push(qh(i)+": "+q0(i,l)+";"))}}function us(e,o,i,l,u=[]){if(mg(e))return u;const f=typeof e;if(f==="string")return u.push(e),u;if(f==="function"){if(Kh(e))return u;if(hg(e)&&o){const m=e(o);return us(m,o,i,l,u)}return u.push(e),u}if(Array.isArray(e)){for(let m=0;m<e.length;m++)us(e[m],o,i,l,u);return u}return Ip(e)?(u.push(`.${e.styledComponentId}`),u):K0(e)?(i?(e.inject(i,l),u.push(e.getName(l))):u.push(e),u):Kh(e)?u:Ka(e)?e.toString!==Object.prototype.toString?(u.push(e.toString()),u):(gg(e,u),u):(u.push(e.toString()),u)}const Q0=ag(Jc);class X0{constructor(o,i,l){this.rules=o,this.componentId=i,this.baseHash=Ws(Q0,i),this.baseStyle=l,Xa.registerId(i)}generateAndInjectStyles(o,i,l){let u=this.baseStyle?this.baseStyle.generateAndInjectStyles(o,i,l):"";{let f="";for(let m=0;m<this.rules.length;m++){const v=this.rules[m];if(typeof v=="string")f+=v;else if(v)if(hg(v)){const w=v(o);typeof w=="string"?f+=w:w!=null&&w!==!1&&(f+=Bc(us(w,o,i,l)))}else f+=Bc(us(v,o,i,l))}if(f){this.dynamicNameCache||(this.dynamicNameCache=new Map);const m=l.hash?l.hash+f:f;let v=this.dynamicNameCache.get(m);if(!v){if(v=Cp(Ws(Ws(this.baseHash,l.hash),f)>>>0),this.dynamicNameCache.size>=200){const w=this.dynamicNameCache.keys().next().value;w!==void 0&&this.dynamicNameCache.delete(w)}this.dynamicNameCache.set(m,v)}if(!i.hasNameForId(this.componentId,v)){const w=l(f,"."+v,void 0,this.componentId);i.insertRules(this.componentId,v,w)}u=Oa(u,v)}}return u}}const J0=/&/g;function xg(e,o){let i=0;for(;--o>=0&&e.charCodeAt(o)===92;)i++;return!(1&~i)}function Iu(e){const o=e.length;let i="",l=0,u=0,f=0,m=!1,v=!1;for(let w=0;w<o;w++){const q=e.charCodeAt(w);if(f!==0||m||q!==Us||e.charCodeAt(w+1)!==42)if(m)q===42&&e.charCodeAt(w+1)===Us&&(m=!1,w++);else if(q!==34&&q!==39||xg(e,w)){if(f===0)if(q===123)u++;else if(q===125){if(u--,u<0){v=!0;let P=w+1;for(;P<o;){const L=e.charCodeAt(P);if(L===59||L===10)break;P++}P<o&&e.charCodeAt(P)===59&&P++,u=0,w=P-1,l=P;continue}u===0&&(i+=e.substring(l,w+1),l=w+1)}else q===59&&u===0&&(i+=e.substring(l,w+1),l=w+1)}else f===0?f=q:f===q&&(f=0);else m=!0,w++}return v||u!==0||f!==0?(l<o&&u===0&&f===0&&(i+=e.substring(l)),i):e}function yg(e,o){const i=o+" ",l=","+i;for(let u=0;u<e.length;u++){const f=e[u];if(f.type==="rule"){f.value=(i+f.value).replaceAll(",",l);const m=f.props,v=[];for(let w=0;w<m.length;w++)v[w]=i+m[w];f.props=v}Array.isArray(f.children)&&f.type!=="@keyframes"&&yg(f.children,o)}return e}function Z0({options:e=Ti,plugins:o=Ep}=Ti){let i,l,u;const f=(J,me,X)=>X.startsWith(l)&&X.endsWith(l)&&X.replaceAll(l,"").length>0?`.${i}`:J,m=o.slice();m.push(J=>{J.type===Kc&&J.value.includes("&")&&(u||(u=new RegExp(`\\${l}\\b`,"g")),J.props[0]=J.props[0].replace(J0,l).replace(u,f))}),e.prefix&&m.push(g0),m.push(f0);let v=[];const w=h0(m.concat(m0(J=>v.push(J)))),q=(J,me="",X="",Z="&")=>{i=Z,l=me,u=void 0;const M=(function(k){const $=k.indexOf("//")!==-1,W=k.indexOf("}")!==-1;if(!$&&!W)return k;if(!$)return Iu(k);const H=k.length;let ge="",ee=0,xe=0,A=0,We=0,we=0,Le=!1;for(;xe<H;){const ie=k.charCodeAt(xe);if(ie!==34&&ie!==39||xg(k,xe))if(A===0)if(ie===Us&&xe+1<H&&k.charCodeAt(xe+1)===42){for(xe+=2;xe+1<H&&(k.charCodeAt(xe)!==42||k.charCodeAt(xe+1)!==Us);)xe++;xe+=2}else if(ie!==40)if(ie!==41)if(We>0)xe++;else if(ie===42&&xe+1<H&&k.charCodeAt(xe+1)===Us)ge+=k.substring(ee,xe),xe+=2,ee=xe,Le=!0;else if(ie===Us&&xe+1<H&&k.charCodeAt(xe+1)===Us){for(ge+=k.substring(ee,xe);xe<H&&k.charCodeAt(xe)!==10;)xe++;ee=xe,Le=!0}else ie===123?we++:ie===125&&we--,xe++;else We>0&&We--,xe++;else We++,xe++;else xe++;else A===0?A=ie:A===ie&&(A=0),xe++}return Le?(ee<H&&(ge+=k.substring(ee)),we===0?ge:Iu(ge)):we===0?k:Iu(k)})(J);let Y=u0(X||me?X+" "+me+" { "+M+" }":M);return e.namespace&&(Y=yg(Y,e.namespace)),v=[],Fc(Y,w),v},P=e;let L=ap;for(let J=0;J<o.length;J++)o[J].name||Po(15),L=Ws(L,o[J].name);return P!=null&&P.namespace&&(L=Ws(L,P.namespace)),P!=null&&P.prefix&&(L=Ws(L,"p")),q.hash=L!==ap?L.toString():"",q}const ey=new Xa,up=Z0(),bg=nn.createContext({shouldForwardProp:void 0,styleSheet:ey,stylis:up,stylisPlugins:void 0});bg.Consumer;function vg(){return nn.useContext(bg)}const Ya=nn.createContext(void 0);Ya.Consumer;function $c(e){const o=nn.useContext(Ya),i=nn.useMemo(()=>(function(l,u){if(!l)throw Po(14);if(Mi(l))return l(u);if(Array.isArray(l)||typeof l!="object")throw Po(8);return u?Object.assign(Object.assign({},u),l):l})(e.theme,o),[e.theme,o]);return e.children?nn.createElement(Ya.Provider,{value:i},e.children):null}const Ru={};function ty(e,o){const i=typeof e!="string"?"sc":ig(e);Ru[i]=(Ru[i]||0)+1;const l=i+"-"+$p(Jc+i+Ru[i]);return o?o+"-"+l:l}function ny(e,o,i){const l=Ip(e),u=e,f=!lp(e),{attrs:m=Ep,componentId:v=ty(o.displayName,o.parentComponentId),displayName:w=k0(e)}=o,q=o.displayName&&o.componentId?ig(o.displayName)+"-"+o.componentId:o.componentId||v,P=l&&u.attrs?u.attrs.concat(m).filter(Boolean):m;let{shouldForwardProp:L}=o;if(l&&u.shouldForwardProp){const Z=u.shouldForwardProp;if(o.shouldForwardProp){const M=o.shouldForwardProp;L=(Y,k)=>Z(Y,k)&&M(Y,k)}else L=Z}const J=new X0(i,q,l?u.componentStyle:void 0);function me(Z,M){return(function(Y,k,$){const{attrs:W,componentStyle:H,defaultProps:ge,foldedComponentIds:ee,styledComponentId:xe,target:A}=Y,We=nn.useContext(Ya),we=vg(),Le=Y.shouldForwardProp||we.shouldForwardProp,ie=sg(k,We,ge)||Ti,[Oe,dt]=(function(g,U,de){const ue=Object.assign(Object.assign({},U),{className:void 0,theme:de});let je=null;const Pe=g.length>1;for(let ae=0;ae<g.length;ae++){const fe=g[ae],He=Mi(fe)?fe(Pe?Object.assign({},ue):ue):fe;for(const Fe in He)Fe==="className"?ue.className=Oa(ue.className,He[Fe]):Fe==="style"?ue.style=Object.assign(Object.assign({},ue.style),He[Fe]):He[Fe]===void 0?Fe in ue&&(ue[Fe]!==void 0&&(je||(je=[])).push(Fe),ue[Fe]=void 0):ue[Fe]=He[Fe]}return"className"in U&&typeof U.className=="string"&&(ue.className=Oa(ue.className,U.className)),[ue,je]})(W,k,ie),D=H.generateAndInjectStyles(Oe,we.styleSheet,we.stylis),Te=Oe.as||A,T=lp(Te),G=(function(g,U,de,ue,je,Pe){const ae={};for(const fe in g)fe[0]==="$"||fe==="as"||fe==="theme"&&g.theme===de||(fe==="forwardedAs"?g.forwardedAs!==void 0&&(ae.as=g.forwardedAs):g[fe]===void 0?fe==="className"||je||Pe!==null&&Pe.indexOf(fe)!==-1||ue&&!ue(fe,U)||(ae[fe]=void 0):ue&&!ue(fe,U)||(ae[fe]=g[fe]));return ae})(Oe,Te,ie,Le,T,dt);let I=Oa(ee,xe);return D&&(I+=" "+D),Oe.className&&(I+=" "+Oe.className),G[T&&Te.includes("-")?"class":"className"]=I,$&&(G.ref=$),y.createElement(Te,G)})(X,Z,M)}me.displayName=w;let X=nn.forwardRef(me);return X.attrs=P,X.componentStyle=J,X.displayName=w,X.shouldForwardProp=L,X.foldedComponentIds=l?Oa(u.foldedComponentIds,u.styledComponentId):"",X.styledComponentId=q,X.target=l?u.target:e,Object.defineProperty(X,"defaultProps",{get(){return this._foldedDefaultProps},set(Z){this._foldedDefaultProps=l?(function(M,...Y){for(const k of Y)cp(M,k,!0);return M})({},u.defaultProps,Z):Z}}),Rp(X,()=>`.${X.styledComponentId}`),f&&dg(X,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),X}var ry=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function Yh(e,o){const i=[e[0]];for(let l=0,u=o.length;l<u;l+=1)i.push(o[l],e[l+1]);return i}const Qh=e=>(pg.add(e),e);function Ap(e,...o){if(Mi(e)||Ka(e))return Qh(us(Yh(Ep,[e,...o])));const i=e;return o.length===0&&i.length===1&&typeof i[0]=="string"?us(i):Qh(us(Yh(i,o)))}function pp(e,o,i=Ti){if(!o)throw Po(1,o);const l=(u,...f)=>e(o,i,Ap(u,...f));return l.attrs=u=>pp(e,o,Object.assign(Object.assign({},i),{attrs:Array.prototype.concat(i.attrs,u).filter(Boolean)})),l.withConfig=u=>pp(e,o,Object.assign(Object.assign({},i),u)),l}const wg=e=>pp(ny,e),E=wg;ry.forEach(e=>{E[e]=wg(e)});class oy{constructor(o,i){this.instanceRules=new Map,this.rules=o,this.componentId=i,this.isStatic=(function(l){for(let u=0;u<l.length;u+=1){const f=l[u];if(Mi(f)&&!Ip(f))return!1}return!0})(o),Xa.registerId(this.componentId)}removeStyles(o,i){this.instanceRules.delete(o),this.rebuildGroup(i)}renderStyles(o,i,l,u){const f=this.componentId;if(this.isStatic){if(l.hasNameForId(f,f+o))this.instanceRules.has(o)||this.computeRules(o,i,l,u);else{const v=this.computeRules(o,i,l,u);l.insertRules(f,v.name,v.rules)}return}const m=this.instanceRules.get(o);if(this.computeRules(o,i,l,u),!l.server&&m){const v=m.rules,w=this.instanceRules.get(o).rules;if(v.length===w.length){let q=!0;for(let P=0;P<v.length;P++)if(v[P]!==w[P]){q=!1;break}if(q)return}}this.rebuildGroup(l)}computeRules(o,i,l,u){const f=Bc(us(this.rules,i,l,u)),m={name:this.componentId+o,rules:u(f,"")};return this.instanceRules.set(o,m),m}rebuildGroup(o){const i=this.componentId;o.clearRules(i);for(const l of this.instanceRules.values())o.insertRules(i,l.name,l.rules)}}function sy(e,...o){const i=Ap(e,...o),l=`sc-global-${$p(JSON.stringify(i))}`,u=new oy(i,l),f=v=>{const w=vg(),q=nn.useContext(Ya);let P;{const L=nn.useRef(null);L.current===null&&(L.current=w.styleSheet.allocateGSInstance(l)),P=L.current}w.styleSheet.server&&m(P,v,w.styleSheet,q,w.stylis);{const L=u.isStatic?[P,w.styleSheet,u]:[P,v,w.styleSheet,q,w.stylis,u],J=nn.useRef(u);nn.useLayoutEffect(()=>{w.styleSheet.server||(J.current!==u&&(w.styleSheet.clearRules(l),J.current=u),m(P,v,w.styleSheet,q,w.stylis))},L),nn.useLayoutEffect(()=>()=>{w.styleSheet.server||u.removeStyles(P,w.styleSheet)},[P,w.styleSheet,u])}return w.styleSheet.server&&u.instanceRules.delete(P),null};function m(v,w,q,P,L){if(u.isStatic)u.renderStyles(v,y0,q,L);else{const J=Object.assign(Object.assign({},w),{theme:sg(w,P,f.defaultProps)});u.renderStyles(v,J,q,L)}}return nn.memo(f)}var Sg;class iy{constructor(o,i){this[Sg]=!0,this.inject=(l,u=up)=>{const f=this.getName(u);if(!l.hasNameForId(this.id,f)){const m=u(this.rules,f,"@keyframes");l.insertRules(this.id,f,m)}},this.name=o,this.id=og+o,this.rules=i,La(this.id),Rp(this,()=>{throw Po(12,String(this.name))})}getName(o=up){return o.hash?this.name+Cp(+o.hash>>>0):this.name}}function qs(e,...o){const i=Bc(Ap(e,...o)),l=$p(i);return new iy(l,i)}Sg=fg;const ce={colors:{bgCanvas:"#F4F5F2",bgSurface:"#FFFFFF",bgSurfaceSubtle:"#F6F7F4",bgSurfaceHover:"#EEF1EC",bgElevated:"#FFFFFF",bgGlassHeavy:"rgba(255, 255, 255, 0.96)",borderSubtle:"rgba(30, 36, 32, 0.09)",borderStrong:"rgba(30, 36, 32, 0.18)",textPrimary:"#1E2420",textSecondary:"#5B655F",textMuted:"#7B857F",brandPrimary:"#2D6A4F",brandPrimaryHover:"#23533D",brandPrimaryLight:"#52796B",brandPrimarySubtle:"rgba(45, 106, 79, 0.09)",accentMuted:"#3E5C52",status:{NORMAL:"#2D6A4F",WARNING:"#B45309",CRITICAL:"#C81E1E",OFFLINE:"#64748B"},statusBg:{NORMAL:"rgba(45, 106, 79, 0.10)",WARNING:"rgba(180, 83, 9, 0.10)",CRITICAL:"rgba(200, 30, 30, 0.09)",OFFLINE:"rgba(100, 116, 139, 0.11)"}},radius:{sm:"6px",md:"10px",lg:"12px",pill:"999px"},motion:{ease:"cubic-bezier(0.2, 0.8, 0.2, 1)",fast:"150ms",press:"90ms",panel:"200ms"},shadows:{sm:"0 1px 2px rgba(30, 36, 32, 0.04)",md:"0 6px 20px rgba(30, 36, 32, 0.07)",lg:"0 18px 44px rgba(30, 36, 32, 0.12)"},fonts:{sans:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",display:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",mono:"'JetBrains Mono', 'Consolas', monospace"}},ay={LOW:"Baixo",MEDIUM:"Médio",HIGH:"Alto"};function Tp(e,o="2.3.0"){if(!e||typeof e!="string")return!1;const i=f=>{const m=String(f).match(/(\d+)\.(\d+)(?:\.(\d+))?/);return m?[Number(m[1]),Number(m[2]),Number(m[3]||0)]:null},l=i(e),u=i(o);if(!l||!u)return!1;for(let f=0;f<3;f+=1){if(l[f]<u[f])return!0;if(l[f]>u[f])return!1}return!1}const ly=/Ã[\u0080-\u00BF]|Â[\u0080-\u00BF]/;function le(e){if(!e||typeof e!="string")return e||"";if(!ly.test(e))return e;try{const o=new Uint8Array(e.length);for(let l=0;l<e.length;l++){const u=e.charCodeAt(l);if(u>255)return e;o[l]=u&255}const i=new TextDecoder("utf-8",{fatal:!1}).decode(o);if(!i.includes("�"))return i}catch{}return e.replace(/Ã“/g,"Ó").replace(/Ã§/g,"ç").replace(/Ã£/g,"ã").replace(/Ã¡/g,"á").replace(/Ã©/g,"é").replace(/Ã­/g,"í").replace(/Ã³/g,"ó").replace(/Ãº/g,"ú").replace(/Ã¢/g,"â").replace(/Ãª/g,"ê").replace(/Ã´/g,"ô").replace(/Ã‡/g,"Ç").replace(/Ãƒ/g,"Ã")}const Xh="pulso_rmm_chunk_reload_at",cy=15e3;function fp(e){if(!e)return!1;const o=String((e==null?void 0:e.message)||e||"");return String((e==null?void 0:e.name)||"")==="ChunkLoadError"||/Failed to fetch dynamically imported module/i.test(o)||/Importing a module script failed/i.test(o)||/error loading dynamically imported module/i.test(o)||/Loading chunk [\w-]+ failed/i.test(o)||/Unable to preload CSS/i.test(o)}function Pp(){if(typeof window>"u")return!1;try{const e=Date.now(),o=Number(window.sessionStorage.getItem(Xh)||0);return o>0&&e-o<cy?!1:(window.sessionStorage.setItem(Xh,String(e)),window.location.reload(),!0)}catch{return!1}}function ms(e){return y.lazy(()=>e().catch(o=>{if(fp(o)&&Pp())return new Promise(()=>{});throw o}))}function dy(){typeof window>"u"||window.addEventListener("vite:preloadError",e=>{var o;(o=e==null?void 0:e.preventDefault)==null||o.call(e),Pp()})}const Ic=sy`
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
`,no=Object.create(null);no.open="0";no.close="1";no.ping="2";no.pong="3";no.message="4";no.upgrade="5";no.noop="6";const Rc=Object.create(null);Object.keys(no).forEach(e=>{Rc[no[e]]=e});const hp={type:"error",data:"parser error"},jg=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",Ng=typeof ArrayBuffer=="function",kg=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e&&e.buffer instanceof ArrayBuffer,Mp=({type:e,data:o},i,l)=>jg&&o instanceof Blob?i?l(o):Jh(o,l):Ng&&(o instanceof ArrayBuffer||kg(o))?i?l(o):Jh(new Blob([o]),l):l(no[e]+(o||"")),Jh=(e,o)=>{const i=new FileReader;return i.onload=function(){const l=i.result.split(",")[1];o("b"+(l||""))},i.readAsDataURL(e)};function Zh(e){return e instanceof Uint8Array?e:e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}let Au;function uy(e,o){if(jg&&e.data instanceof Blob)return e.data.arrayBuffer().then(Zh).then(o);if(Ng&&(e.data instanceof ArrayBuffer||kg(e.data)))return o(Zh(e.data));Mp(e,!1,i=>{Au||(Au=new TextEncoder),o(Au.encode(i))})}const em="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Fa=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let e=0;e<em.length;e++)Fa[em.charCodeAt(e)]=e;const py=e=>{let o=e.length*.75,i=e.length,l,u=0,f,m,v,w;e[e.length-1]==="="&&(o--,e[e.length-2]==="="&&o--);const q=new ArrayBuffer(o),P=new Uint8Array(q);for(l=0;l<i;l+=4)f=Fa[e.charCodeAt(l)],m=Fa[e.charCodeAt(l+1)],v=Fa[e.charCodeAt(l+2)],w=Fa[e.charCodeAt(l+3)],P[u++]=f<<2|m>>4,P[u++]=(m&15)<<4|v>>2,P[u++]=(v&3)<<6|w&63;return q},fy=typeof ArrayBuffer=="function",zp=(e,o)=>{if(typeof e!="string")return{type:"message",data:_g(e,o)};const i=e.charAt(0);return i==="b"?{type:"message",data:hy(e.substring(1),o)}:Rc[i]?e.length>1?{type:Rc[i],data:e.substring(1)}:{type:Rc[i]}:hp},hy=(e,o)=>{if(fy){const i=py(e);return _g(i,o)}else return{base64:!0,data:e}},_g=(e,o)=>{switch(o){case"blob":return e instanceof Blob?e:new Blob([e]);case"arraybuffer":default:return e instanceof ArrayBuffer?e:e.buffer}},Eg="",my=(e,o)=>{const i=e.length,l=new Array(i);let u=0;e.forEach((f,m)=>{Mp(f,!1,v=>{l[m]=v,++u===i&&o(l.join(Eg))})})},gy=(e,o)=>{const i=e.split(Eg),l=[];for(let u=0;u<i.length;u++){const f=zp(i[u],o);if(l.push(f),f.type==="error")break}return l};function xy(){return new TransformStream({transform(e,o){uy(e,i=>{const l=i.length;let u;if(l<126)u=new Uint8Array(1),new DataView(u.buffer).setUint8(0,l);else if(l<65536){u=new Uint8Array(3);const f=new DataView(u.buffer);f.setUint8(0,126),f.setUint16(1,l)}else{u=new Uint8Array(9);const f=new DataView(u.buffer);f.setUint8(0,127),f.setBigUint64(1,BigInt(l))}e.data&&typeof e.data!="string"&&(u[0]|=128),o.enqueue(u),o.enqueue(i)})}})}let Tu;function dc(e){return e.reduce((o,i)=>o+i.length,0)}function uc(e,o){if(e[0].length===o)return e.shift();const i=new Uint8Array(o);let l=0;for(let u=0;u<o;u++)i[u]=e[0][l++],l===e[0].length&&(e.shift(),l=0);return e.length&&l<e[0].length&&(e[0]=e[0].slice(l)),i}function yy(e,o){Tu||(Tu=new TextDecoder);const i=[];let l=0,u=-1,f=!1;return new TransformStream({transform(m,v){for(i.push(m);;){if(l===0){if(dc(i)<1)break;const w=uc(i,1);f=(w[0]&128)===128,u=w[0]&127,u<126?l=3:u===126?l=1:l=2}else if(l===1){if(dc(i)<2)break;const w=uc(i,2);u=new DataView(w.buffer,w.byteOffset,w.length).getUint16(0),l=3}else if(l===2){if(dc(i)<8)break;const w=uc(i,8),q=new DataView(w.buffer,w.byteOffset,w.length),P=q.getUint32(0);if(P>Math.pow(2,21)-1){v.enqueue(hp);break}u=P*Math.pow(2,32)+q.getUint32(4),l=3}else{if(dc(i)<u)break;const w=uc(i,u);v.enqueue(zp(f?w:Tu.decode(w),o)),l=0}if(u===0||u>e){v.enqueue(hp);break}}}})}const Cg=4;function Kt(e){if(e)return by(e)}function by(e){for(var o in Kt.prototype)e[o]=Kt.prototype[o];return e}Kt.prototype.on=Kt.prototype.addEventListener=function(e,o){return this._callbacks=this._callbacks||{},(this._callbacks["$"+e]=this._callbacks["$"+e]||[]).push(o),this};Kt.prototype.once=function(e,o){function i(){this.off(e,i),o.apply(this,arguments)}return i.fn=o,this.on(e,i),this};Kt.prototype.off=Kt.prototype.removeListener=Kt.prototype.removeAllListeners=Kt.prototype.removeEventListener=function(e,o){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var i=this._callbacks["$"+e];if(!i)return this;if(arguments.length==1)return delete this._callbacks["$"+e],this;for(var l,u=0;u<i.length;u++)if(l=i[u],l===o||l.fn===o){i.splice(u,1);break}return i.length===0&&delete this._callbacks["$"+e],this};Kt.prototype.emit=function(e){this._callbacks=this._callbacks||{};for(var o=new Array(arguments.length-1),i=this._callbacks["$"+e],l=1;l<arguments.length;l++)o[l-1]=arguments[l];if(i){i=i.slice(0);for(var l=0,u=i.length;l<u;++l)i[l].apply(this,o)}return this};Kt.prototype.emitReserved=Kt.prototype.emit;Kt.prototype.listeners=function(e){return this._callbacks=this._callbacks||{},this._callbacks["$"+e]||[]};Kt.prototype.hasListeners=function(e){return!!this.listeners(e).length};const Zc=typeof Promise=="function"&&typeof Promise.resolve=="function"?o=>Promise.resolve().then(o):(o,i)=>i(o,0),mr=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),vy="arraybuffer";function $g(e,...o){return o.reduce((i,l)=>(e.hasOwnProperty(l)&&(i[l]=e[l]),i),{})}const wy=mr.setTimeout,Sy=mr.clearTimeout;function ed(e,o){o.useNativeTimers?(e.setTimeoutFn=wy.bind(mr),e.clearTimeoutFn=Sy.bind(mr)):(e.setTimeoutFn=mr.setTimeout.bind(mr),e.clearTimeoutFn=mr.clearTimeout.bind(mr))}const jy=1.33;function Ny(e){return typeof e=="string"?ky(e):Math.ceil((e.byteLength||e.size)*jy)}function ky(e){let o=0,i=0;for(let l=0,u=e.length;l<u;l++)o=e.charCodeAt(l),o<128?i+=1:o<2048?i+=2:o<55296||o>=57344?i+=3:(l++,i+=4);return i}function Ig(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function _y(e){let o="";for(let i in e)e.hasOwnProperty(i)&&(o.length&&(o+="&"),o+=encodeURIComponent(i)+"="+encodeURIComponent(e[i]));return o}function Ey(e){let o={},i=e.split("&");for(let l=0,u=i.length;l<u;l++){let f=i[l].split("=");o[decodeURIComponent(f[0])]=decodeURIComponent(f[1])}return o}class Cy extends Error{constructor(o,i,l){super(o),this.description=i,this.context=l,this.type="TransportError"}}class Lp extends Kt{constructor(o){super(),this.writable=!1,ed(this,o),this.opts=o,this.query=o.query,this.socket=o.socket,this.supportsBinary=!o.forceBase64}onError(o,i,l){return super.emitReserved("error",new Cy(o,i,l)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(o){this.readyState==="open"&&this.write(o)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(o){const i=zp(o,this.socket.binaryType);this.onPacket(i)}onPacket(o){super.emitReserved("packet",o)}onClose(o){this.readyState="closed",super.emitReserved("close",o)}pause(o){}createUri(o,i={}){return o+"://"+this._hostname()+this._port()+this.opts.path+this._query(i)}_hostname(){const o=this.opts.hostname;return o.indexOf(":")===-1?o:"["+o+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(o){const i=_y(o);return i.length?"?"+i:""}}class $y extends Lp{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(o){this.readyState="pausing";const i=()=>{this.readyState="paused",o()};if(this._polling||!this.writable){let l=0;this._polling&&(l++,this.once("pollComplete",function(){--l||i()})),this.writable||(l++,this.once("drain",function(){--l||i()}))}else i()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(o){const i=l=>{if(this.readyState==="opening"&&l.type==="open"&&this.onOpen(),l.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(l)};gy(o,this.socket.binaryType).forEach(i),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const o=()=>{this.write([{type:"close"}])};this.readyState==="open"?o():this.once("open",o)}write(o){this.writable=!1,my(o,i=>{this.doWrite(i,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const o=this.opts.secure?"https":"http",i=this.query||{};return this.opts.timestampRequests!==!1&&(i[this.opts.timestampParam]=Ig()),!this.supportsBinary&&!i.sid&&(i.b64=1),this.createUri(o,i)}}let Rg=!1;try{Rg=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const Iy=Rg;function Ry(){}class Ay extends $y{constructor(o){if(super(o),typeof location<"u"){const i=location.protocol==="https:";let l=location.port;l||(l=i?"443":"80"),this.xd=typeof location<"u"&&o.hostname!==location.hostname||l!==o.port}}doWrite(o,i){const l=this.request({method:"POST",data:o});l.on("success",i),l.on("error",(u,f)=>{this.onError("xhr post error",u,f)})}doPoll(){const o=this.request();o.on("data",this.onData.bind(this)),o.on("error",(i,l)=>{this.onError("xhr poll error",i,l)}),this.pollXhr=o}}class eo extends Kt{constructor(o,i,l){super(),this.createRequest=o,ed(this,l),this._opts=l,this._method=l.method||"GET",this._uri=i,this._data=l.data!==void 0?l.data:null,this._create()}_create(){var o;const i=$g(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");i.xdomain=!!this._opts.xd;const l=this._xhr=this.createRequest(i);try{l.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){l.setDisableHeaderCheck&&l.setDisableHeaderCheck(!0);for(let u in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(u)&&l.setRequestHeader(u,this._opts.extraHeaders[u])}}catch{}if(this._method==="POST")try{l.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{l.setRequestHeader("Accept","*/*")}catch{}(o=this._opts.cookieJar)===null||o===void 0||o.addCookies(l),"withCredentials"in l&&(l.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(l.timeout=this._opts.requestTimeout),l.onreadystatechange=()=>{var u;l.readyState===3&&((u=this._opts.cookieJar)===null||u===void 0||u.parseCookies(l.getResponseHeader("set-cookie"))),l.readyState===4&&(l.status===200||l.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof l.status=="number"?l.status:0)},0))},l.send(this._data)}catch(u){this.setTimeoutFn(()=>{this._onError(u)},0);return}typeof document<"u"&&(this._index=eo.requestsCount++,eo.requests[this._index]=this)}_onError(o){this.emitReserved("error",o,this._xhr),this._cleanup(!0)}_cleanup(o){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=Ry,o)try{this._xhr.abort()}catch{}typeof document<"u"&&delete eo.requests[this._index],this._xhr=null}}_onLoad(){const o=this._xhr.responseText;o!==null&&(this.emitReserved("data",o),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}eo.requestsCount=0;eo.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",tm);else if(typeof addEventListener=="function"){const e="onpagehide"in mr?"pagehide":"unload";addEventListener(e,tm,!1)}}function tm(){for(let e in eo.requests)eo.requests.hasOwnProperty(e)&&eo.requests[e].abort()}const Ty=(function(){const e=Ag({xdomain:!1});return e&&e.responseType!==null})();class Py extends Ay{constructor(o){super(o);const i=o&&o.forceBase64;this.supportsBinary=Ty&&!i}request(o={}){return Object.assign(o,{xd:this.xd},this.opts),new eo(Ag,this.uri(),o)}}function Ag(e){const o=e.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!o||Iy))return new XMLHttpRequest}catch{}if(!o)try{return new mr[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const Tg=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class My extends Lp{get name(){return"websocket"}doOpen(){const o=this.uri(),i=this.opts.protocols,l=Tg?{}:$g(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(l.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(o,i,l)}catch(u){return this.emitReserved("error",u)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=o=>this.onClose({description:"websocket connection closed",context:o}),this.ws.onmessage=o=>this.onData(o.data),this.ws.onerror=o=>this.onError("websocket error",o)}write(o){this.writable=!1;for(let i=0;i<o.length;i++){const l=o[i],u=i===o.length-1;Mp(l,this.supportsBinary,f=>{try{this.doWrite(l,f)}catch{}u&&Zc(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const o=this.opts.secure?"wss":"ws",i=this.query||{};return this.opts.timestampRequests&&(i[this.opts.timestampParam]=Ig()),this.supportsBinary||(i.b64=1),this.createUri(o,i)}}const Pu=mr.WebSocket||mr.MozWebSocket;class zy extends My{createSocket(o,i,l){return Tg?new Pu(o,i,l):i?new Pu(o,i):new Pu(o)}doWrite(o,i){this.ws.send(i)}}class Ly extends Lp{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(o){return this.emitReserved("error",o)}this._transport.closed.then(()=>{this.onClose()}).catch(o=>{this.onError("webtransport error",o)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(o=>{const i=yy(Number.MAX_SAFE_INTEGER,this.socket.binaryType),l=o.readable.pipeThrough(i).getReader(),u=xy();u.readable.pipeTo(o.writable),this._writer=u.writable.getWriter();const f=()=>{l.read().then(({done:v,value:w})=>{v||(this.onPacket(w),f())}).catch(v=>{})};f();const m={type:"open"};this.query.sid&&(m.data=`{"sid":"${this.query.sid}"}`),this._writer.write(m).then(()=>this.onOpen())})})}write(o){this.writable=!1;for(let i=0;i<o.length;i++){const l=o[i],u=i===o.length-1;this._writer.write(l).then(()=>{u&&Zc(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var o;(o=this._transport)===null||o===void 0||o.close()}}const Oy={websocket:zy,webtransport:Ly,polling:Py},Fy=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,Dy=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function mp(e){if(e.length>8e3)throw"URI too long";const o=e,i=e.indexOf("["),l=e.indexOf("]");i!=-1&&l!=-1&&(e=e.substring(0,i)+e.substring(i,l).replace(/:/g,";")+e.substring(l,e.length));let u=Fy.exec(e||""),f={},m=14;for(;m--;)f[Dy[m]]=u[m]||"";return i!=-1&&l!=-1&&(f.source=o,f.host=f.host.substring(1,f.host.length-1).replace(/;/g,":"),f.authority=f.authority.replace("[","").replace("]","").replace(/;/g,":"),f.ipv6uri=!0),f.pathNames=By(f,f.path),f.queryKey=Hy(f,f.query),f}function By(e,o){const i=/\/{2,9}/g,l=o.replace(i,"/").split("/");return(o.slice(0,1)=="/"||o.length===0)&&l.splice(0,1),o.slice(-1)=="/"&&l.splice(l.length-1,1),l}function Hy(e,o){const i={};return o.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(l,u,f){u&&(i[u]=f)}),i}const gp=typeof addEventListener=="function"&&typeof removeEventListener=="function",Ac=[];gp&&addEventListener("offline",()=>{Ac.forEach(e=>e())},!1);let Pg=class ki extends Kt{constructor(o,i={}){var l,u;if(super(),this.binaryType=vy,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,o&&typeof o=="object"&&(i=o,o=null),o){const f=mp(o);i.hostname=f.host,i.secure=f.protocol==="https"||f.protocol==="wss",i.port=f.port,f.query&&(i.query=f.query)}else i.host&&(i.hostname=mp(i.host).host);if(ed(this,i),this.secure=i.secure!=null?i.secure:typeof location<"u"&&location.protocol==="https:",i.hostname&&!i.port&&(i.port=this.secure?"443":"80"),this.hostname=i.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=i.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),i.transportImplementations&&i.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");i.transportImplementations||!((l=i.transports)===null||l===void 0)&&l.length&&typeof i.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((u=i.transportImplementations)!==null&&u!==void 0?u:i.transports).forEach(f=>{const m=f.prototype.name;this.transports.push(m),this._transportsByName[m]=f})):(this.transports=i.transports?[...i.transports]:["polling","websocket","webtransport"],this._transportsByName=Oy),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},i),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=Ey(this.opts.query)),gp&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},Ac.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(o){const i=Object.assign({},this.opts.query);i.EIO=Cg,i.transport=o,this.id&&(i.sid=this.id);const l=Object.assign({},this.opts,{query:i,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[o]);return new this._transportsByName[o](l)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const o=this.opts.rememberUpgrade&&ki.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const i=this.createTransport(o);i.open(),this.setTransport(i)}setTransport(o){this.transport&&this.transport.removeAllListeners(),this.transport=o,o.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",i=>this._onClose("transport close",i))}_probe(o){let i=this.createTransport(o),l=!1;ki.priorWebsocketSuccess=!1;const u=()=>{l||(i.send([{type:"ping",data:"probe"}]),i.once("packet",L=>{if(!l)if(L.type==="pong"&&L.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",i),!i)return;ki.priorWebsocketSuccess=i.name==="websocket",this.transport.pause(()=>{l||this.readyState!=="closed"&&(P(),this.setTransport(i),i.send([{type:"upgrade"}]),this.emitReserved("upgrade",i),i=null,this.upgrading=!1,this.flush())})}else{const J=new Error("probe error");J.transport=i.name,this.emitReserved("upgradeError",J)}}))};function f(){l||(l=!0,P(),i.close(),i=null)}const m=L=>{const J=new Error("probe error: "+L);J.transport=i.name,f(),this.emitReserved("upgradeError",J)};function v(){m("transport closed")}function w(){m("socket closed")}function q(L){i&&L.name!==i.name&&f()}const P=()=>{i.removeListener("open",u),i.removeListener("error",m),i.removeListener("close",v),this.off("close",w),this.off("upgrading",q)};i.once("open",u),i.once("error",m),i.once("close",v),this.once("close",w),this.once("upgrading",q),this._upgrades.indexOf("webtransport")!==-1&&o!=="webtransport"?this.setTimeoutFn(()=>{l||i.open()},200):i.open()}onOpen(){if(this.readyState="open",ki.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let o=0;o<this._upgrades.length;o++)this._probe(this._upgrades[o])}_onPacket(o){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",o),this.emitReserved("heartbeat"),o.type){case"open":this.onHandshake(JSON.parse(o.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const i=new Error("server error");i.code=o.data,this._onError(i);break;case"message":this.emitReserved("data",o.data),this.emitReserved("message",o.data);break}}onHandshake(o){this.emitReserved("handshake",o),this.id=o.sid,this.transport.query.sid=o.sid,this._upgrades=this._filterUpgrades(o.upgrades),this._pingInterval=o.pingInterval,this._pingTimeout=o.pingTimeout,this._maxPayload=o.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const o=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+o,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},o),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const o=this._getWritablePackets();this.transport.send(o),this._prevBufferLen=o.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let i=1;for(let l=0;l<this.writeBuffer.length;l++){const u=this.writeBuffer[l].data;if(u&&(i+=Ny(u)),l>0&&i>this._maxPayload)return this.writeBuffer.slice(0,l);i+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const o=Date.now()>this._pingTimeoutTime;return o&&(this._pingTimeoutTime=0,Zc(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),o}write(o,i,l){return this._sendPacket("message",o,i,l),this}send(o,i,l){return this._sendPacket("message",o,i,l),this}_sendPacket(o,i,l,u){if(typeof i=="function"&&(u=i,i=void 0),typeof l=="function"&&(u=l,l=null),this.readyState==="closing"||this.readyState==="closed")return;l=l||{},l.compress=l.compress!==!1;const f={type:o,data:i,options:l};this.emitReserved("packetCreate",f),this.writeBuffer.push(f),u&&this.once("flush",u),this.flush()}close(){const o=()=>{this._onClose("forced close"),this.transport.close()},i=()=>{this.off("upgrade",i),this.off("upgradeError",i),o()},l=()=>{this.once("upgrade",i),this.once("upgradeError",i)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?l():o()}):this.upgrading?l():o()),this}_onError(o){if(ki.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",o),this._onClose("transport error",o)}_onClose(o,i){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),gp&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const l=Ac.indexOf(this._offlineEventListener);l!==-1&&Ac.splice(l,1)}this.readyState="closed",this.id=null,this.emitReserved("close",o,i),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(o){const i=[];for(let l=0;l<o.length;l++)~this.transports.indexOf(o[l])&&i.push(o[l]);return i}};Pg.protocol=Cg;function Uy(e,o="",i){let l=e;i=i||typeof location<"u"&&location,e==null&&(e=i.protocol+"//"+i.host),typeof e=="string"&&(e.charAt(0)==="/"&&(e.charAt(1)==="/"?e=i.protocol+e:e=i.host+e),/^(https?|wss?):\/\//.test(e)||(typeof i<"u"?e=i.protocol+"//"+e:e="https://"+e),l=mp(e)),l.port||(/^(http|ws)$/.test(l.protocol)?l.port="80":/^(http|ws)s$/.test(l.protocol)&&(l.port="443")),l.path=l.path||"/";const f=l.host.indexOf(":")!==-1?"["+l.host+"]":l.host;return l.id=l.protocol+"://"+f+":"+l.port+o,l.href=l.protocol+"://"+f+(i&&i.port===l.port?"":":"+l.port),l}const Wy=typeof ArrayBuffer=="function",Vy=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e.buffer instanceof ArrayBuffer,Mg=Object.prototype.toString,Gy=typeof Blob=="function"||typeof Blob<"u"&&Mg.call(Blob)==="[object BlobConstructor]",qy=typeof File=="function"||typeof File<"u"&&Mg.call(File)==="[object FileConstructor]";function Op(e){return Wy&&(e instanceof ArrayBuffer||Vy(e))||Gy&&e instanceof Blob||qy&&e instanceof File}function Tc(e,o){if(!e||typeof e!="object")return!1;if(Array.isArray(e)){for(let i=0,l=e.length;i<l;i++)if(Tc(e[i]))return!0;return!1}if(Op(e))return!0;if(e.toJSON&&typeof e.toJSON=="function"&&arguments.length===1)return Tc(e.toJSON(),!0);for(const i in e)if(Object.prototype.hasOwnProperty.call(e,i)&&Tc(e[i]))return!0;return!1}function Ky(e){const o=[],i=e.data,l=e;return l.data=Pc(i,o),l.attachments=o.length,{packet:l,buffers:o}}function Pc(e,o,i){if(!e)return e;if(Op(e)){const l={_placeholder:!0,num:o.length};return o.push(e),l}else if(Array.isArray(e)){const l=new Array(e.length);for(let u=0;u<e.length;u++)l[u]=Pc(e[u],o);return l}else if(typeof e=="object"&&!(e instanceof Date)){if(e.toJSON&&typeof e.toJSON=="function"&&!i)return Pc(e.toJSON(),o,!0);const l={};for(const u in e)Object.prototype.hasOwnProperty.call(e,u)&&(l[u]=Pc(e[u],o));return l}return e}function Yy(e,o){return e.data=xp(e.data,o),delete e.attachments,e}function xp(e,o){if(!e)return e;if(e&&e._placeholder===!0){if(typeof e.num=="number"&&e.num>=0&&e.num<o.length)return o[e.num];throw new Error("illegal attachments")}else if(Array.isArray(e))for(let i=0;i<e.length;i++)e[i]=xp(e[i],o);else if(typeof e=="object")for(const i in e)Object.prototype.hasOwnProperty.call(e,i)&&(e[i]=xp(e[i],o));return e}const Qy=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var rt;(function(e){e[e.CONNECT=0]="CONNECT",e[e.DISCONNECT=1]="DISCONNECT",e[e.EVENT=2]="EVENT",e[e.ACK=3]="ACK",e[e.CONNECT_ERROR=4]="CONNECT_ERROR",e[e.BINARY_EVENT=5]="BINARY_EVENT",e[e.BINARY_ACK=6]="BINARY_ACK"})(rt||(rt={}));class Xy{constructor(o){this.replacer=o}encode(o){return(o.type===rt.EVENT||o.type===rt.ACK)&&Tc(o)?this.encodeAsBinary({type:o.type===rt.EVENT?rt.BINARY_EVENT:rt.BINARY_ACK,nsp:o.nsp,data:o.data,id:o.id}):[this.encodeAsString(o)]}encodeAsString(o){let i=""+o.type;return(o.type===rt.BINARY_EVENT||o.type===rt.BINARY_ACK)&&(i+=o.attachments+"-"),o.nsp&&o.nsp!=="/"&&(i+=o.nsp+","),o.id!=null&&(i+=o.id),o.data!=null&&(i+=JSON.stringify(o.data,this.replacer)),i}encodeAsBinary(o){const i=Ky(o),l=this.encodeAsString(i.packet),u=i.buffers;return u.unshift(l),u}}class Fp extends Kt{constructor(o){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof o=="function"?{reviver:o}:o)}add(o){let i;if(typeof o=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");i=this.decodeString(o);const l=i.type===rt.BINARY_EVENT;l||i.type===rt.BINARY_ACK?(i.type=l?rt.EVENT:rt.ACK,this.reconstructor=new Jy(i)):super.emitReserved("decoded",i)}else if(Op(o)||o.base64)if(this.reconstructor)i=this.reconstructor.takeBinaryData(o),i&&(this.reconstructor=null,super.emitReserved("decoded",i));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+o)}decodeString(o){let i=0;const l={type:Number(o.charAt(0))};if(rt[l.type]===void 0)throw new Error("unknown packet type "+l.type);if(l.type===rt.BINARY_EVENT||l.type===rt.BINARY_ACK){const f=i+1;for(;o.charAt(++i)!=="-"&&i!=o.length;);const m=o.substring(f,i);if(m!=Number(m)||o.charAt(i)!=="-")throw new Error("Illegal attachments");const v=Number(m);if(!Zy(v)||v<1)throw new Error("Illegal attachments");if(v>this.opts.maxAttachments)throw new Error("too many attachments");l.attachments=v}if(o.charAt(i+1)==="/"){const f=i+1;for(;++i&&!(o.charAt(i)===","||i===o.length););l.nsp=o.substring(f,i)}else l.nsp="/";const u=o.charAt(i+1);if(u!==""&&Number(u)==u){const f=i+1;for(;++i;){const m=o.charAt(i);if(m==null||Number(m)!=m){--i;break}if(i===o.length)break}l.id=Number(o.substring(f,i+1))}if(o.charAt(++i)){const f=this.tryParse(o.substr(i));if(Fp.isPayloadValid(l.type,f))l.data=f;else throw new Error("invalid payload")}return l}tryParse(o){try{return JSON.parse(o,this.opts.reviver)}catch{return!1}}static isPayloadValid(o,i){switch(o){case rt.CONNECT:return nm(i);case rt.DISCONNECT:return i===void 0;case rt.CONNECT_ERROR:return typeof i=="string"||nm(i);case rt.EVENT:case rt.BINARY_EVENT:return Array.isArray(i)&&(typeof i[0]=="number"||typeof i[0]=="string"&&Qy.indexOf(i[0])===-1);case rt.ACK:case rt.BINARY_ACK:return Array.isArray(i)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class Jy{constructor(o){this.packet=o,this.buffers=[],this.reconPack=o}takeBinaryData(o){if(this.buffers.push(o),this.buffers.length===this.reconPack.attachments){const i=Yy(this.reconPack,this.buffers);return this.finishedReconstruction(),i}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const Zy=Number.isInteger||function(e){return typeof e=="number"&&isFinite(e)&&Math.floor(e)===e};function nm(e){return Object.prototype.toString.call(e)==="[object Object]"}const e1=Object.freeze(Object.defineProperty({__proto__:null,Decoder:Fp,Encoder:Xy,get PacketType(){return rt}},Symbol.toStringTag,{value:"Module"}));function Ir(e,o,i){return e.on(o,i),function(){e.off(o,i)}}const t1=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class zg extends Kt{constructor(o,i,l){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=o,this.nsp=i,l&&l.auth&&(this.auth=l.auth),this._opts=Object.assign({},l),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const o=this.io;this.subs=[Ir(o,"open",this.onopen.bind(this)),Ir(o,"packet",this.onpacket.bind(this)),Ir(o,"error",this.onerror.bind(this)),Ir(o,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...o){return o.unshift("message"),this.emit.apply(this,o),this}emit(o,...i){var l,u,f;if(t1.hasOwnProperty(o))throw new Error('"'+o.toString()+'" is a reserved event name');if(i.unshift(o),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(i),this;const m={type:rt.EVENT,data:i};if(m.options={},m.options.compress=this.flags.compress!==!1,typeof i[i.length-1]=="function"){const P=this.ids++,L=i.pop();this._registerAckCallback(P,L),m.id=P}const v=(u=(l=this.io.engine)===null||l===void 0?void 0:l.transport)===null||u===void 0?void 0:u.writable,w=this.connected&&!(!((f=this.io.engine)===null||f===void 0)&&f._hasPingExpired());return this.flags.volatile&&!v||(w?(this.notifyOutgoingListeners(m),this.packet(m)):this.sendBuffer.push(m)),this.flags={},this}_registerAckCallback(o,i){var l;const u=(l=this.flags.timeout)!==null&&l!==void 0?l:this._opts.ackTimeout;if(u===void 0){this.acks[o]=i;return}const f=this.io.setTimeoutFn(()=>{delete this.acks[o];for(let v=0;v<this.sendBuffer.length;v++)this.sendBuffer[v].id===o&&this.sendBuffer.splice(v,1);i.call(this,new Error("operation has timed out"))},u),m=(...v)=>{this.io.clearTimeoutFn(f),i.apply(this,v)};m.withError=!0,this.acks[o]=m}emitWithAck(o,...i){return new Promise((l,u)=>{const f=(m,v)=>m?u(m):l(v);f.withError=!0,i.push(f),this.emit(o,...i)})}_addToQueue(o){let i;typeof o[o.length-1]=="function"&&(i=o.pop());const l={id:this._queueSeq++,tryCount:0,pending:!1,args:o,flags:Object.assign({fromQueue:!0},this.flags)};o.push((u,...f)=>(this._queue[0],u!==null?l.tryCount>this._opts.retries&&(this._queue.shift(),i&&i(u)):(this._queue.shift(),i&&i(null,...f)),l.pending=!1,this._drainQueue())),this._queue.push(l),this._drainQueue()}_drainQueue(o=!1){if(!this.connected||this._queue.length===0)return;const i=this._queue[0];i.pending&&!o||(i.pending=!0,i.tryCount++,this.flags=i.flags,this.emit.apply(this,i.args))}packet(o){o.nsp=this.nsp,this.io._packet(o)}onopen(){typeof this.auth=="function"?this.auth(o=>{this._sendConnectPacket(o)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(o){this.packet({type:rt.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},o):o})}onerror(o){this.connected||this.emitReserved("connect_error",o)}onclose(o,i){this.connected=!1,delete this.id,this.emitReserved("disconnect",o,i),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(o=>{if(!this.sendBuffer.some(l=>String(l.id)===o)){const l=this.acks[o];delete this.acks[o],l.withError&&l.call(this,new Error("socket has been disconnected"))}})}onpacket(o){if(o.nsp===this.nsp)switch(o.type){case rt.CONNECT:o.data&&o.data.sid?this.onconnect(o.data.sid,o.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case rt.EVENT:case rt.BINARY_EVENT:this.onevent(o);break;case rt.ACK:case rt.BINARY_ACK:this.onack(o);break;case rt.DISCONNECT:this.ondisconnect();break;case rt.CONNECT_ERROR:this.destroy();const l=new Error(o.data.message);l.data=o.data.data,this.emitReserved("connect_error",l);break}}onevent(o){const i=o.data||[];o.id!=null&&i.push(this.ack(o.id)),this.connected?this.emitEvent(i):this.receiveBuffer.push(Object.freeze(i))}emitEvent(o){if(this._anyListeners&&this._anyListeners.length){const i=this._anyListeners.slice();for(const l of i)l.apply(this,o)}super.emit.apply(this,o),this._pid&&o.length&&typeof o[o.length-1]=="string"&&(this._lastOffset=o[o.length-1])}ack(o){const i=this;let l=!1;return function(...u){l||(l=!0,i.packet({type:rt.ACK,id:o,data:u}))}}onack(o){const i=this.acks[o.id];typeof i=="function"&&(delete this.acks[o.id],i.withError&&o.data.unshift(null),i.apply(this,o.data))}onconnect(o,i){this.id=o,this.recovered=i&&this._pid===i,this._pid=i,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(o=>this.emitEvent(o)),this.receiveBuffer=[],this.sendBuffer.forEach(o=>{this.notifyOutgoingListeners(o),this.packet(o)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(o=>o()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:rt.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(o){return this.flags.compress=o,this}get volatile(){return this.flags.volatile=!0,this}timeout(o){return this.flags.timeout=o,this}onAny(o){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(o),this}prependAny(o){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(o),this}offAny(o){if(!this._anyListeners)return this;if(o){const i=this._anyListeners;for(let l=0;l<i.length;l++)if(o===i[l])return i.splice(l,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(o){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(o),this}prependAnyOutgoing(o){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(o),this}offAnyOutgoing(o){if(!this._anyOutgoingListeners)return this;if(o){const i=this._anyOutgoingListeners;for(let l=0;l<i.length;l++)if(o===i[l])return i.splice(l,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(o){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const i=this._anyOutgoingListeners.slice();for(const l of i)l.apply(this,o.data)}}}function zi(e){e=e||{},this.ms=e.min||100,this.max=e.max||1e4,this.factor=e.factor||2,this.jitter=e.jitter>0&&e.jitter<=1?e.jitter:0,this.attempts=0}zi.prototype.duration=function(){var e=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var o=Math.random(),i=Math.floor(o*this.jitter*e);e=(Math.floor(o*10)&1)==0?e-i:e+i}return Math.min(e,this.max)|0};zi.prototype.reset=function(){this.attempts=0};zi.prototype.setMin=function(e){this.ms=e};zi.prototype.setMax=function(e){this.max=e};zi.prototype.setJitter=function(e){this.jitter=e};class yp extends Kt{constructor(o,i){var l;super(),this.nsps={},this.subs=[],o&&typeof o=="object"&&(i=o,o=void 0),i=i||{},i.path=i.path||"/socket.io",this.opts=i,ed(this,i),this.reconnection(i.reconnection!==!1),this.reconnectionAttempts(i.reconnectionAttempts||1/0),this.reconnectionDelay(i.reconnectionDelay||1e3),this.reconnectionDelayMax(i.reconnectionDelayMax||5e3),this.randomizationFactor((l=i.randomizationFactor)!==null&&l!==void 0?l:.5),this.backoff=new zi({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(i.timeout==null?2e4:i.timeout),this._readyState="closed",this.uri=o;const u=i.parser||e1;this.encoder=new u.Encoder,this.decoder=new u.Decoder,this._autoConnect=i.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(o){return arguments.length?(this._reconnection=!!o,o||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(o){return o===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=o,this)}reconnectionDelay(o){var i;return o===void 0?this._reconnectionDelay:(this._reconnectionDelay=o,(i=this.backoff)===null||i===void 0||i.setMin(o),this)}randomizationFactor(o){var i;return o===void 0?this._randomizationFactor:(this._randomizationFactor=o,(i=this.backoff)===null||i===void 0||i.setJitter(o),this)}reconnectionDelayMax(o){var i;return o===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=o,(i=this.backoff)===null||i===void 0||i.setMax(o),this)}timeout(o){return arguments.length?(this._timeout=o,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(o){if(~this._readyState.indexOf("open"))return this;this.engine=new Pg(this.uri,this.opts);const i=this.engine,l=this;this._readyState="opening",this.skipReconnect=!1;const u=Ir(i,"open",function(){l.onopen(),o&&o()}),f=v=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",v),o?o(v):this.maybeReconnectOnOpen()},m=Ir(i,"error",f);if(this._timeout!==!1){const v=this._timeout,w=this.setTimeoutFn(()=>{u(),f(new Error("timeout")),i.close()},v);this.opts.autoUnref&&w.unref(),this.subs.push(()=>{this.clearTimeoutFn(w)})}return this.subs.push(u),this.subs.push(m),this}connect(o){return this.open(o)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const o=this.engine;this.subs.push(Ir(o,"ping",this.onping.bind(this)),Ir(o,"data",this.ondata.bind(this)),Ir(o,"error",this.onerror.bind(this)),Ir(o,"close",this.onclose.bind(this)),Ir(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(o){try{this.decoder.add(o)}catch(i){this.onclose("parse error",i)}}ondecoded(o){Zc(()=>{this.emitReserved("packet",o)},this.setTimeoutFn)}onerror(o){this.emitReserved("error",o)}socket(o,i){let l=this.nsps[o];return l?this._autoConnect&&!l.active&&l.connect():(l=new zg(this,o,i),this.nsps[o]=l),l}_destroy(o){const i=Object.keys(this.nsps);for(const l of i)if(this.nsps[l].active)return;this._close()}_packet(o){const i=this.encoder.encode(o);for(let l=0;l<i.length;l++)this.engine.write(i[l],o.options)}cleanup(){this.subs.forEach(o=>o()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(o,i){var l;this.cleanup(),(l=this.engine)===null||l===void 0||l.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",o,i),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const o=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const i=this.backoff.duration();this._reconnecting=!0;const l=this.setTimeoutFn(()=>{o.skipReconnect||(this.emitReserved("reconnect_attempt",o.backoff.attempts),!o.skipReconnect&&o.open(u=>{u?(o._reconnecting=!1,o.reconnect(),this.emitReserved("reconnect_error",u)):o.onreconnect()}))},i);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}}onreconnect(){const o=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",o)}}const ka={};function Mc(e,o){typeof e=="object"&&(o=e,e=void 0),o=o||{};const i=Uy(e,o.path||"/socket.io"),l=i.source,u=i.id,f=i.path,m=ka[u]&&f in ka[u].nsps,v=o.forceNew||o["force new connection"]||o.multiplex===!1||m;let w;return v?w=new yp(l,o):(ka[u]||(ka[u]=new yp(l,o)),w=ka[u]),i.query&&!o.query&&(o.query=i.queryKey),w.socket(i.path,o)}Object.assign(Mc,{Manager:yp,Socket:zg,io:Mc,connect:Mc});const Bs="";async function se(e,{method:o="GET",token:i,body:l,headers:u={}}={}){const f=await fetch(`${Bs}${e}`,{method:o,cache:"no-store",headers:{"Content-Type":"application/json",...i?{Authorization:`Bearer ${i}`}:{},...u},body:l?JSON.stringify(l):void 0}),m=await f.json().catch(()=>({}));if(!f.ok){const v=new Error(m.error||`Falha na requisição (${f.status})`);throw v.status=f.status,v}return m}const _e={login(e,o){return se("/api/auth/login",{method:"POST",body:{email:e,password:o}})},getMe(e){return se("/api/auth/me",{token:e})},logout(e){return e?se("/api/auth/logout",{method:"POST",token:e}).catch(()=>{}):Promise.resolve()},changePassword(e,{currentPassword:o,newPassword:i}){return se("/api/auth/change-password",{method:"POST",token:e,body:{current_password:o,new_password:i}})},getUsers(e){return se("/api/users",{token:e})},createUser(e,{name:o,email:i,password:l,role:u}){return se("/api/users",{method:"POST",token:e,body:{name:o,email:i,password:l,role:u}})},updateUser(e,o,i){return se(`/api/users/${o}`,{method:"PUT",token:e,body:i})},deleteUser(e,o){return se(`/api/users/${o}`,{method:"DELETE",token:e})},getAuditLogs(e,{category:o="ALL",q:i="",machineId:l=null,userId:u=null,actorEmail:f="",dateFrom:m="",dateTo:v="",limit:w=100,offset:q=0}={}){const P=new URLSearchParams;o&&o!=="ALL"&&P.set("category",String(o)),i&&String(i).trim()&&P.set("q",String(i).trim()),l&&P.set("machine_id",String(l)),u&&P.set("user_id",String(u)),f&&String(f).trim()&&P.set("actor_email",String(f).trim()),m&&String(m).trim()&&P.set("date_from",String(m).trim()),v&&String(v).trim()&&P.set("date_to",String(v).trim()),w&&P.set("limit",String(w)),q>0&&P.set("offset",String(q));const L=P.toString();return se(`/api/audit-logs${L?`?${L}`:""}`,{token:e})},getAuditActors(e){return se("/api/audit-logs/actors",{token:e})},verifyAuditChain(e){return se("/api/audit-logs/verify-chain",{method:"POST",token:e})},async exportAuditLogsCsv(e,{category:o="ALL",q:i="",machineId:l=null,userId:u=null,actorEmail:f="",dateFrom:m="",dateTo:v=""}={}){const w=new URLSearchParams;o&&o!=="ALL"&&w.set("category",String(o)),i&&String(i).trim()&&w.set("q",String(i).trim()),l&&w.set("machine_id",String(l)),u&&w.set("user_id",String(u)),f&&String(f).trim()&&w.set("actor_email",String(f).trim()),m&&String(m).trim()&&w.set("date_from",String(m).trim()),v&&String(v).trim()&&w.set("date_to",String(v).trim());const q=w.toString(),P=await fetch(`${Bs}/api/audit-logs/export${q?`?${q}`:""}`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!P.ok){const M=await P.json().catch(()=>({})),Y=new Error(M.error||`Falha ao exportar trilha (${P.status})`);throw Y.status=P.status,Y}const L=await P.blob(),J=P.headers.get("Content-Disposition")||"",me=/filename="?([^"]+)"?/i.exec(J),X=me?me[1]:`pulso-rmm-auditoria-forense-${new Date().toISOString().slice(0,10)}.csv`,Z=P.headers.get("X-Export-SHA256")||"";return{blob:L,filename:X,sha256:Z}},auditReportPrint(e,o){return se("/api/audit-logs/audit-report-print",{method:"POST",token:e,body:o})},getInventoryChanges(e,{machineId:o,category:i,limit:l=200}={}){const u=new URLSearchParams;o&&u.set("machine_id",o),i&&i!=="ALL"&&u.set("category",i),l&&u.set("limit",l);const f=u.toString();return se(`/api/inventory/changes${f?`?${f}`:""}`,{token:e})},getMachineSoftware(e,o){return se(`/api/machines/${o}/software`,{token:e})},getFleetSoftware(e,{unitId:o=null,sectorId:i=null,scope:l=null,q:u=""}={}){const f=new URLSearchParams;o&&o!=="ALL"&&f.set("unit_id",String(o)),i&&i!=="ALL"&&f.set("sector_id",String(i)),l&&l!=="ALL"&&f.set("scope",String(l)),u&&String(u).trim()&&f.set("q",String(u).trim());const m=f.toString();return se(`/api/inventory/software${m?`?${m}`:""}`,{token:e})},async downloadAgentInstaller(e){const o=await fetch(`${Bs}/api/agent/download`,{method:"GET",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!o.ok){const f=await o.json().catch(()=>({})),m=new Error(f.error||`Falha ao baixar instalador (${o.status})`);throw m.status=o.status,m}const i=await o.blob(),l=window.URL.createObjectURL(i),u=document.createElement("a");u.href=l,u.download="IpojucaRMM-Setup.exe",document.body.appendChild(u),u.click(),u.remove(),setTimeout(()=>window.URL.revokeObjectURL(l),4e3)},revokeMachine(e,o,i=!0,l=""){return se(`/api/machines/${o}/revoke`,{method:"POST",token:e,body:{revoked:i,reason:l}})},getUnits(e){return se("/api/units",{token:e})},createUnit(e,o){return se("/api/units",{method:"POST",token:e,body:o})},updateUnit(e,o,i){return se(`/api/units/${o}`,{method:"PUT",token:e,body:i})},applyCorporateTemplate(e,o){return se(`/api/units/${o}/apply-corporate-template`,{method:"POST",token:e})},reorganizeUnitLayout(e,o,{floorLevel:i=null}={}){return se(`/api/units/${o}/reorganize-layout`,{method:"POST",token:e,body:i?{floor_level:Number(i)}:{}})},deleteUnit(e,o,i={}){const l=new URLSearchParams;i.target_unit_id&&l.set("target_unit_id",i.target_unit_id),i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const u=l.toString();return se(`/api/units/${o}${u?`?${u}`:""}`,{method:"DELETE",token:e,body:i})},createSector(e,o,i){return se(`/api/units/${o}/sectors`,{method:"POST",token:e,body:i})},updateSector(e,o,i){return se(`/api/sectors/${o}`,{method:"PUT",token:e,body:i})},deleteSector(e,o,i={}){const l=new URLSearchParams;i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const u=l.toString();return se(`/api/sectors/${o}${u?`?${u}`:""}`,{method:"DELETE",token:e,body:i})},getMachines(e,{unitId:o,status:i}={}){const l=new URLSearchParams;o&&l.set("unit_id",o),i&&l.set("status",i);const u=l.toString();return se(`/api/machines${u?`?${u}`:""}`,{token:e})},getMachineDiagnostics(e,o){return se(`/api/machines/${o}/diagnostics`,{token:e})},refreshMachineTelemetryNow(e,o){return se(`/api/machines/${o}/refresh-telemetry`,{method:"POST",token:e})},deleteMachine(e,o,{permanent:i=!1}={}){return se(`/api/machines/${o}${i?"?permanent=true":""}`,{method:"DELETE",token:e})},getAgentVersionInfo(){return se("/api/agent/version")},updateMachineAgent(e,o){return se(`/api/machines/${o}/update-agent`,{method:"POST",token:e})},updateAllAgents(e){return se("/api/agent/update-all",{method:"POST",token:e})},getMessagesInbox(e,{filter:o,unitId:i,neighborhood:l,q:u,sort:f,limit:m}={}){const v=new URLSearchParams;o&&o!=="ALL"&&v.set("filter",o),i&&v.set("unit_id",String(i)),l&&v.set("neighborhood",l),u&&v.set("q",u),f&&v.set("sort",f),m&&v.set("limit",String(m));const w=v.toString();return se(`/api/messages/inbox${w?`?${w}`:""}`,{token:e})},getMachineMessages(e,o){return se(`/api/machines/${o}/messages`,{token:e})},sendMachineMessage(e,o,i){return se(`/api/machines/${o}/messages`,{method:"POST",token:e,body:{message:i}})},ackMachineMessages(e,o){return se(`/api/machines/${o}/messages/ack`,{method:"POST",token:e})},updateMachineLocation(e,o,{unitId:i,sectorId:l}){return se(`/api/machines/${o}/location`,{method:"POST",token:e,body:{unit_id:i,sector_id:l}})},getTaskCatalog(e){return se("/api/catalog/tasks",{token:e})},getApprovedPrinters(e,o,i){const l=new URLSearchParams;o&&l.set("unit_id",o),i&&l.set("machine_id",i);const u=l.toString()?`?${l.toString()}`:"";return se(`/api/printers${u}`,{token:e})},dispatchAuthorizedTask(e,{machineId:o,taskCode:i,parameters:l,reason:u}){return se("/api/command",{method:"POST",token:e,body:{machine_id:o,task_code:i,parameters:l,reason:u}})},getAlerts(e){return se("/api/alerts",{token:e})},getPolicyCatalog(e){return se("/api/policies/catalog",{token:e})},createPolicyCategory(e,o){return se("/api/policies/categories",{method:"POST",token:e,body:o})},updatePolicyCategory(e,o,i){return se(`/api/policies/categories/${encodeURIComponent(o)}`,{method:"PUT",token:e,body:i})},resetPolicyCategory(e,o){return se(`/api/policies/categories/${encodeURIComponent(o)}/reset`,{method:"POST",token:e})},deletePolicyCategory(e,o){return se(`/api/policies/categories/${encodeURIComponent(o)}`,{method:"DELETE",token:e})},getPolicies(e){return se("/api/policies",{token:e})},createPolicy(e,o){return se("/api/policies",{method:"POST",token:e,body:o})},updatePolicy(e,o,i){return se(`/api/policies/${o}`,{method:"PUT",token:e,body:i})},deletePolicy(e,o){return se(`/api/policies/${o}`,{method:"DELETE",token:e})},getMachineEffectivePolicy(e,o){return se(`/api/machines/${o}/effective-policy`,{token:e})},getRemoteConfig(e){return se("/api/remote/config",{token:e})},updateRemoteConfig(e,o){return se("/api/remote/config",{method:"PUT",token:e,body:o})},async downloadTechnicianSetupScript(e){const o=await fetch(`${Bs}/api/remote/technician-setup-script`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!o.ok){const m=await o.json().catch(()=>({})),v=new Error(m.error||`Falha ao baixar script (${o.status})`);throw v.status=o.status,v}const i=await o.text(),l=new Blob([i],{type:"text/plain;charset=utf-8"}),u=window.URL.createObjectURL(l),f=document.createElement("a");return f.href=u,f.download="pulso-remote-setup.cmd",document.body.appendChild(f),f.click(),f.remove(),window.URL.revokeObjectURL(u),{filename:"pulso-remote-setup.cmd",size:i.length}},getRemoteSessions(e,{machineId:o,limit:i=40}={}){const l=new URLSearchParams;o&&l.set("machine_id",String(o)),i&&l.set("limit",String(i));const u=l.toString();return se(`/api/remote/sessions${u?`?${u}`:""}`,{token:e})},getMachineRemoteStatus(e,o){return se(`/api/machines/${o}/remote-status`,{token:e})},startRemoteSession(e,o,{reason:i=""}={}){return se(`/api/machines/${o}/remote-sessions`,{method:"POST",token:e,body:{reason:i}})},endRemoteSession(e,o){return se(`/api/remote/sessions/${encodeURIComponent(o)}/end`,{method:"POST",token:e})},getRemoteRecordingStorage(e){return se("/api/remote/recordings/storage",{token:e})},recompressRemoteRecordings(e,{limit:o=10}={}){return se("/api/remote/recordings/recompress",{method:"POST",token:e,body:{limit:o}})},getRemoteSessionRecording(e,o){return se(`/api/remote/sessions/${encodeURIComponent(o)}/recording`,{token:e})},async fetchRemoteRecordingFrameBlob(e,o,i){const l=await fetch(`${Bs}/api/remote/sessions/${encodeURIComponent(o)}/recording/frames/${Number(i)}`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!l.ok){const u=await l.json().catch(()=>({})),f=new Error(u.error||`Falha ao carregar quadro #${i} (${l.status})`);throw f.status=l.status,f}return l.blob()},async fetchRemoteRecordingVideoBlob(e,o){const i=await fetch(`${Bs}/api/remote/sessions/${encodeURIComponent(o)}/recording/video`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!i.ok){const l=await i.json().catch(()=>({})),u=new Error(l.error||`Falha ao carregar vídeo MP4 (${i.status})`);throw u.status=i.status,u}return i.blob()},verifyRemoteSessionRecording(e,o){return se(`/api/remote/sessions/${encodeURIComponent(o)}/recording/verify`,{method:"POST",token:e})},auditRemoteRecordingExport(e,o,i="webm"){return se(`/api/remote/sessions/${encodeURIComponent(o)}/recording/audit-export`,{method:"POST",token:e,body:{format:i}})},getNetworkDevices(e,{unitId:o,type:i,status:l,search:u}={}){const f=new URLSearchParams;o&&f.set("unitId",String(o)),i&&i!=="ALL"&&f.set("type",i),l&&l!=="ALL"&&f.set("status",l),u&&f.set("search",u);const m=f.toString()?`?${f.toString()}`:"";return se(`/api/network/devices${m}`,{token:e})},getNetworkDeviceDetail(e,o,i=30){const l=i?`?days=${encodeURIComponent(String(i))}`:"";return se(`/api/network/devices/${o}${l}`,{token:e})},getNetworkDevicePrintAudit(e,o,i=30){return se(`/api/network/devices/${o}/print-audit?days=${encodeURIComponent(String(i))}`,{token:e})},dismissPrintQueueEntry(e,o){return se(`/api/network/print-queue/${encodeURIComponent(String(o))}`,{method:"DELETE",token:e})},createNetworkDevice(e,o){return se("/api/network/devices",{method:"POST",token:e,body:o})},updateNetworkDevice(e,o,i){return se(`/api/network/devices/${o}`,{method:"PATCH",token:e,body:i})},deleteNetworkDevice(e,o){return se(`/api/network/devices/${o}`,{method:"DELETE",token:e})},probeNetworkDeviceNow(e,o){return se(`/api/network/devices/${o}/probe-now`,{method:"POST",token:e})},getUnitProbeSettings(e,o){return se(`/api/network/units/${o}/probe`,{token:e})},updateUnitProbeSettings(e,o,i){return se(`/api/network/units/${o}/probe`,{method:"PUT",token:e,body:i})},getDiscoveredNetworkDevices(e,o){return se(`/api/network/units/${o}/discovered`,{token:e})},triggerUnitNetworkDiscovery(e,o,i={}){return se(`/api/network/units/${o}/discover`,{method:"POST",token:e,body:i})},getNetworkAlerts(e,{unitId:o,deviceId:i,status:l,limit:u}={}){const f=new URLSearchParams;o&&f.set("unitId",String(o)),i&&f.set("deviceId",String(i)),l&&f.set("status",l),u&&f.set("limit",String(u));const m=f.toString()?`?${f.toString()}`:"";return se(`/api/network/alerts${m}`,{token:e})},acknowledgeNetworkAlert(e,o){return se(`/api/network/alerts/${o}/ack`,{method:"POST",token:e})},getHealthThresholds(e){return se("/api/settings/health-thresholds",{token:e})},updateHealthThresholds(e,o){return se("/api/settings/health-thresholds",{method:"PUT",token:e,body:o})},getEnergyOverview(e,{days:o=30,unitId:i=null,assetScope:l="ALL"}={}){const u=new URLSearchParams;return u.set("days",String(o)),i&&i!=="ALL"&&u.set("unit_id",String(i)),l&&u.set("asset_scope",String(l)),se(`/api/energy/overview?${u.toString()}`,{token:e})},getMachineEnergyDetail(e,o,i=30){return se(`/api/energy/machines/${o}?days=${Number(i)||30}`,{token:e})},getEnergySettings(e){return se("/api/energy/settings",{token:e})},updateEnergySettings(e,o){return se("/api/energy/settings",{method:"PUT",token:e,body:o})},updateUnitEnergySettings(e,o,i){return se(`/api/energy/units/${o}/settings`,{method:"PUT",token:e,body:i})},updateMachineEnergyCalibration(e,o,i){return se(`/api/energy/machines/${o}/calibration`,{method:"PUT",token:e,body:i})},updateMachineChassisType(e,o,i){return se(`/api/machines/${o}/chassis`,{method:"PUT",token:e,body:{chassis_type:i}})},updateNetworkDeviceEnergyCalibration(e,o,i){return se(`/api/energy/network-devices/${o}/calibration`,{method:"PUT",token:e,body:i})},getExecutiveReport(e,{preset:o="30D",startDate:i=null,endDate:l=null,unitId:u=null,neighborhood:f=null}={}){const m=new URLSearchParams;return o&&m.set("preset",o),i&&m.set("start_date",i),l&&m.set("end_date",l),u&&u!=="ALL"&&m.set("unit_id",String(u)),f&&f!=="ALL"&&m.set("neighborhood",String(f)),se(`/api/reports/executive?${m.toString()}`,{token:e})},async downloadExecutiveReportXlsx(e,{preset:o="30D",startDate:i=null,endDate:l=null,unitId:u=null,neighborhood:f=null,sections:m=["SLA","ENERGY","PRINTING","INVENTORY"]}={}){const v=new URLSearchParams;o&&v.set("preset",o),i&&v.set("start_date",i),l&&v.set("end_date",l),u&&u!=="ALL"&&v.set("unit_id",String(u)),f&&f!=="ALL"&&v.set("neighborhood",String(f)),Array.isArray(m)&&m.length>0&&v.set("sections",m.join(","));const w=await fetch(`${Bs}/api/reports/executive/xlsx?${v.toString()}`,{method:"GET",headers:{Authorization:`Bearer ${e}`}});if(!w.ok){let me=`Falha ao gerar planilha Excel (${w.status})`;try{const X=await w.json();X!=null&&X.error&&(me=X.error)}catch{}throw new Error(me)}const q=await w.blob(),P=w.headers.get("Content-Disposition")||"",L=/filename="?([^"]+)"?/i.exec(P),J=L?L[1]:`pulso-rmm-relatorio-executivo-${new Date().toISOString().slice(0,10)}.xlsx`;return{blob:q,filename:J}},auditExecutiveReportExport(e,o){return se("/api/reports/executive/audit-export",{method:"POST",token:e,body:o})},getPowerSchedules(e){return se("/api/power/schedules",{token:e})},createPowerShutdownSchedule(e,o){return se("/api/power/schedules",{method:"POST",token:e,body:o})},updatePowerShutdownSchedule(e,o,i){return se(`/api/power/schedules/${o}`,{method:"PUT",token:e,body:i})},deletePowerShutdownSchedule(e,o){return se(`/api/power/schedules/${o}`,{method:"DELETE",token:e})},bulkShutdownPower(e,o){return se("/api/power/bulk-shutdown",{method:"POST",token:e,body:o})},wakeMachine(e,o){return se(`/api/machines/${o}/wake`,{method:"POST",token:e})},simulateAgentHeartbeat({agentUuid:e,agentToken:o,inventory:i,metrics:l}){return se("/api/heartbeat",{method:"POST",headers:{"X-Agent-Uuid":e,"X-Agent-Token":o},body:{agent_version:"1.0.0",inventory:i,metrics:l}})}};function n1(e,o={}){const l=Mc("/dashboard",{auth:{token:e},reconnection:!0});return o.onMachineUpdated&&l.on("machine:updated",o.onMachineUpdated),o.onMachineDeleted&&l.on("machine:deleted",o.onMachineDeleted),o.onAlertTriggered&&l.on("alert:triggered",o.onAlertTriggered),o.onTaskUpdated&&l.on("task:updated",o.onTaskUpdated),o.onAgentMessage&&l.on("agent:message",o.onAgentMessage),o.onAgentMessagesAck&&l.on("agent:messages_ack",o.onAgentMessagesAck),o.onAgentMessagesDelivered&&l.on("agent:messages_delivered",o.onAgentMessagesDelivered),o.onUnitsUpdated&&l.on("units:updated",o.onUnitsUpdated),o.onAuditCreated&&l.on("audit:created",o.onAuditCreated),o.onPoliciesUpdated&&l.on("policies:updated",o.onPoliciesUpdated),o.onPolicyMachineSynced&&l.on("policy:machine_synced",o.onPolicyMachineSynced),o.onRemoteConfigUpdated&&l.on("remote:config_updated",o.onRemoteConfigUpdated),o.onRemoteSessionUpdated&&l.on("remote:session_updated",o.onRemoteSessionUpdated),o.onRemoteMachineUpdated&&l.on("remote:machine_updated",o.onRemoteMachineUpdated),o.onNetworkDeviceUpdated&&l.on("network:device_updated",o.onNetworkDeviceUpdated),o.onNetworkDiscoveryCompleted&&l.on("network:discovery_completed",o.onNetworkDiscoveryCompleted),o.onNetworkAlert&&l.on("network:alert",o.onNetworkAlert),o.onNetworkProbeUpdated&&l.on("network:probe_updated",o.onNetworkProbeUpdated),o.onNetworkPrintUpdated&&l.on("network:print_updated",o.onNetworkPrintUpdated),o.onEnergyUpdated&&l.on("energy:updated",o.onEnergyUpdated),o.onPowerSchedulesUpdated&&l.on("power:schedules_updated",o.onPowerSchedulesUpdated),o.onMachineSoftwareUpdated&&l.on("machine:software_updated",o.onMachineSoftwareUpdated),o.onHealthThresholdsUpdated&&l.on("settings:health_thresholds_updated",o.onHealthThresholdsUpdated),o.onHardwareChanged&&l.on("inventory:hardware_changed",o.onHardwareChanged),o.onConnect&&l.on("connect",o.onConnect),o.onDisconnect&&l.on("disconnect",o.onDisconnect),l}function Ae({size:e=15,strokeWidth:o=1.65,children:i,...l}){return r.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:o,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...l,children:i})}function Hc({size:e=24}){return r.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[r.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"6",fill:"#2D6A4F"}),r.jsx("path",{d:"M7.5 12.25H10.2L11.55 8.5L13.35 15.5L14.7 12.25H16.75",stroke:"#FFFFFF",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]})}function Mu(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M12 5v14M5 12h14"})})}function zc(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 20h9"}),r.jsx("path",{d:"M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"})]})}function $i(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M3 6h18"}),r.jsx("path",{d:"M8 6V4h8v2"}),r.jsx("path",{d:"M19 6l-1 14H6L5 6"}),r.jsx("path",{d:"M10 11v6M14 11v6"})]})}function Rr(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})}function Da(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M6 9l6 6 6-6"})})}function Uc(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M15 18l-6-6 6-6"})})}function bp(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M9 18l6-6-6-6"})})}function rm(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),r.jsx("path",{d:"M3 3v5h5"})]})}function om(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 3v12"}),r.jsx("path",{d:"M7 10l5 5 5-5"}),r.jsx("path",{d:"M5 20h14"})]})}function vp(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 16V7"}),r.jsx("path",{d:"M8.5 10.5L12 7l3.5 3.5"}),r.jsx("path",{d:"M20 16.5A4.5 4.5 0 0 0 17.5 8h-1.26A6.5 6.5 0 1 0 4 14.5"})]})}function sm(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),r.jsx("path",{d:"M16 17l5-5-5-5"}),r.jsx("path",{d:"M21 12H9"})]})}function Va(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"11",cy:"11",r:"7"}),r.jsx("path",{d:"M20 20l-3.5-3.5"})]})}function r1(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"7"}),r.jsx("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3"})]})}function to(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M6 9V3h12v6"}),r.jsx("path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}),r.jsx("rect",{x:"6",y:"14",width:"12",height:"7",rx:"1"})]})}function Wc(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M21 12a9 9 0 0 0-15.5-6.3L3 8"}),r.jsx("path",{d:"M3 3v5h5"}),r.jsx("path",{d:"M3 12a9 9 0 0 0 15.5 6.3L21 16"}),r.jsx("path",{d:"M21 21v-5h-5"})]})}function Qa(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M3 12h4l2.5-7 5 14 2.5-7h4"})})}function o1(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M4 17l6-6-6-6"}),r.jsx("path",{d:"M12 19h8"})]})}function s1(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M22 2L11 13"}),r.jsx("path",{d:"M22 2l-7 20-4-9-9-4 20-7z"})]})}function ps(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"}),r.jsx("path",{d:"M12 9v4M12 17h.01"})]})}function i1(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 3l9 4.5-9 4.5-9-4.5L12 3z"}),r.jsx("path",{d:"M3 12l9 4.5 9-4.5"}),r.jsx("path",{d:"M3 16.5L12 21l9-4.5"})]})}function a1(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"}),r.jsx("circle",{cx:"7",cy:"7",r:"1.2",fill:"currentColor",stroke:"none"})]})}function l1(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M9 4v16"})]})}function Lg(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),r.jsx("circle",{cx:"12",cy:"12",r:"3"})]})}function Og(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94"}),r.jsx("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"}),r.jsx("path",{d:"M14.12 14.12a3 3 0 1 1-4.24-4.24"}),r.jsx("path",{d:"M2 2l20 20"})]})}function Vc(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),r.jsx("path",{d:"M9 12l2 2 4-4"})]})}function Ga(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),r.jsx("path",{d:"M8 21h8M12 17v4"})]})}function _i(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2"}),r.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function hr(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M20 6L9 17l-5-5"})})}function Gc(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),r.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}function Hs(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})})}function To(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 2v10"}),r.jsx("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"})]})}function Dp(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M22 12H2"}),r.jsx("path",{d:"M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}),r.jsx("circle",{cx:"6",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"}),r.jsx("circle",{cx:"10",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"})]})}function Fg(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M5 12.55a11 11 0 0 1 14.08 0"}),r.jsx("path",{d:"M8.53 16.11a6 6 0 0 1 6.95 0"}),r.jsx("circle",{cx:"12",cy:"19.5",r:"0.9",fill:"currentColor",stroke:"none"})]})}function c1(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),r.jsx("rect",{x:"9.5",y:"9.5",width:"5",height:"5",rx:"0.5"}),r.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})}function Dg(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"}),r.jsx("path",{d:"M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"})]})}function fs(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M12 7v5l3 2"})]})}function zu(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z"}),r.jsx("path",{d:"M9 4v14M15 6v14"})]})}function Lu(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"5",y:"4",width:"14",height:"17",rx:"2"}),r.jsx("path",{d:"M9 4V2.8A1 1 0 0 1 10 2h4a1 1 0 0 1 1 1V4"}),r.jsx("path",{d:"M9 10h6M9 14h6M9 18h4"})]})}function im(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),r.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]})}function Ou(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"3"}),r.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"})]})}function Aw(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"9",cy:"7",r:"4"}),r.jsx("path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}),r.jsx("path",{d:"M16 3.13a4 4 0 0 1 0 7.75"})]})}function d1(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),r.jsx("path",{d:"M21 2l-9.6 9.6"}),r.jsx("path",{d:"M15.5 7.5l3 3L22 7l-3-3"})]})}function u1(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M5.6 5.6l12.8 12.8"})]})}function Tw(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"1.5"}),r.jsx("path",{d:"M9 21v-4h6v4"}),r.jsx("path",{d:"M8 7h1.5M14.5 7H16M8 11h1.5M14.5 11H16"})]})}function p1(e){return r.jsxs(Ae,{...e,children:[r.jsx("polygon",{points:"7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"}),r.jsx("path",{d:"M12 8v4M12 16h.01"})]})}function am(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})}function f1(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M8.5 12.5l2.3 2.3 4.7-5.1"})]})}function _a(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"2.5",y:"4.5",width:"19",height:"13",rx:"2"}),r.jsx("path",{d:"M8 20.5h8M12 17.5v3"})]})}function Pw(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"6.5",y:"5",width:"3.5",height:"14",rx:"1"}),r.jsx("rect",{x:"14",y:"5",width:"3.5",height:"14",rx:"1"})]})}function Mw(e){return r.jsx(Ae,{...e,children:r.jsx("polygon",{points:"7 5 19 12 7 19 7 5"})})}function zw(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"4"}),r.jsx("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"})]})}function Lw(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})}function Fu(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M13 4h4a2 2 0 0 1 2 2v14"}),r.jsx("path",{d:"M2 20h20"}),r.jsx("path",{d:"M13 20V4.5a1 1 0 0 0-1.26-.97L5.74 5.1A1 1 0 0 0 5 6.07V20"}),r.jsx("circle",{cx:"10.2",cy:"12",r:"0.8",fill:"currentColor",stroke:"none"})]})}function h1(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M18 6L7 17l-5-5"}),r.jsx("path",{d:"M22 10l-7.5 7.5L13 16"})]})}function Ow(e){return r.jsxs(Ae,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07"}),r.jsx("path",{d:"M19.07 4.93a10 10 0 0 1 0 14.14"})]})}function Fw(e){return r.jsxs(Ae,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M22 9l-6 6M16 9l6 6"})]})}function Dw(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M15 4v16"})]})}function lm(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M4 7h16M4 12h16M4 17h16"})})}function Du(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M21.21 15.89A10 10 0 1 1 8 2.83"}),r.jsx("path",{d:"M22 12A10 10 0 0 0 12 2v10z"})]})}const m1=qs`
  0% { stroke-dashoffset: 36; }
  100% { stroke-dashoffset: 0; }
`,g1=E.div`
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
`,x1=E.section`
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
`,y1=E.header`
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
`,b1=E.div`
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
`,v1=E.div`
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
`,w1=E.div`
  display: grid;
  grid-template-columns: 164px 1fr 196px;
  align-items: center;
  gap: 0;

  @media (max-width: 1120px) {
    grid-template-columns: 146px 1fr 172px;
  }
`,S1=E.div`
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
`,j1=E.svg`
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
`,N1=E.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Bu=E.div`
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
`,k1=E.div`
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
`,_1=E.main`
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
`,E1=E.header`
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
`,C1=E.div`
  width: 100%;
  max-width: 380px;
  margin: auto;
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  gap: 22px;
`,$1=E.div`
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
`,I1=E.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,cm=E.div`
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
`,R1=E.button`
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
`,A1=E.div`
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
`;E.div`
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
`;const T1=E.footer`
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
`;function P1({onAuthenticated:e,sessionNotice:o=""}){const[i,l]=y.useState(""),[u,f]=y.useState(""),[m,v]=y.useState(!1),[w,q]=y.useState(!1),[P,L]=y.useState(""),[J,me]=y.useState("checking"),X=!1;y.useEffect(()=>{let Y=!0;const k=new AbortController;return fetch("/api/health",{signal:k.signal}).then($=>$.ok?$.json():Promise.reject(new Error("HTTP"))).then($=>{Y&&me(($==null?void 0:$.status)==="ok"?"ok":"down")}).catch(()=>{Y&&me("down")}),()=>{Y=!1,k.abort()}},[]);async function Z(Y){Y.preventDefault(),L("");const k=i.trim();if(!k||!u){L("Informe seu e-mail e senha para continuar.");return}q(!0);try{await e(k,u)}catch($){L(($==null?void 0:$.message)||"Não foi possível autenticar. Verifique e-mail e senha.")}finally{q(!1)}}const M=J==="ok"?{color:"#2D6A4F",label:"Serviço Pulso RMM operacional"}:J==="down"?{color:"#C81E1E",label:"Servidor de API indisponível no momento"}:{color:"#7B857F",label:"Verificando disponibilidade da API..."};return r.jsxs(g1,{children:[r.jsxs(x1,{"aria-label":"Visão geral do Pulso RMM",children:[r.jsxs(y1,{children:[r.jsxs("div",{className:"brand-left",children:[r.jsx(Hc,{size:28}),r.jsx("span",{className:"brand-name",children:"Pulso RMM"})]}),r.jsx("span",{className:"brand-org",children:"Monitoramento & Gestão de Estações"})]}),r.jsxs(b1,{children:[r.jsxs("h1",{children:["Monitoramento de estações em tempo real."," ",r.jsx("span",{className:"muted",children:"Inventário, telemetria e suporte remoto."})]}),r.jsxs(v1,{role:"img","aria-label":"Esquema da arquitetura de telemetria entre a central Pulso RMM e estações monitoradas",children:[r.jsxs("div",{className:"topo-head",children:[r.jsx("span",{children:"Arquitetura de comunicação autenticada"}),r.jsx("span",{className:"topo-proto",children:"HMAC-SHA256 · OTA"})]}),r.jsxs(w1,{children:[r.jsxs(S1,{children:[r.jsx("span",{className:"hub-icon",children:r.jsx(Vc,{size:17})}),r.jsx("div",{className:"hub-title",children:"Central TI"}),r.jsx("div",{className:"hub-sub",children:"API · Socket.io"})]}),r.jsxs(j1,{viewBox:"0 0 180 156",preserveAspectRatio:"none","aria-hidden":"true",children:[r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"base-line",d:"M 0 78 L 180 78"}),r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 130, 180 130"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 L 180 78",style:{animationDelay:"0.9s"}}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 130, 180 130",style:{animationDelay:"1.8s"}})]}),r.jsxs(N1,{children:[r.jsxs(Bu,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(Ga,{size:14})}),r.jsx("span",{children:"Recepção"})]}),r.jsx("span",{className:"ep-tag",children:"REC"})]}),r.jsxs(Bu,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(Ga,{size:14})}),r.jsx("span",{children:"Consultórios"})]}),r.jsx("span",{className:"ep-tag",children:"CONS"})]}),r.jsxs(Bu,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(Ga,{size:14})}),r.jsx("span",{children:"Farmácia"})]}),r.jsx("span",{className:"ep-tag",children:"FARM"})]})]})]})]})]}),r.jsxs(k1,{children:[r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Telemetria contínua"}),r.jsx("span",{className:"p-desc",children:"Agente Windows nativo em segundo plano sem interromper o atendimento."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Manutenção homologada"}),r.jsx("span",{className:"p-desc",children:"Catálogo de tarefas assinadas por estação e atualizações SHA-256."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Auditoria e LGPD"}),r.jsx("span",{className:"p-desc",children:"Controle por perfil técnico com registro completo das operações."})]})]})]}),r.jsxs(_1,{"aria-label":"Autenticação do painel Pulso RMM",children:[r.jsxs(E1,{children:[r.jsx(Hc,{size:28}),r.jsxs("div",{children:[r.jsx("div",{className:"m-title",children:"Pulso RMM"}),r.jsx("div",{className:"m-sub",children:"Monitoramento & Gestão de Estações"})]})]}),r.jsxs(C1,{children:[r.jsxs($1,{children:[r.jsx("h2",{children:"Entrar no painel"}),r.jsx("p",{children:"Use sua conta autorizada pela equipe de TI."})]}),(P||o)&&r.jsxs(A1,{role:"alert",children:[r.jsx("span",{className:"err-icon",children:r.jsx(ps,{size:16})}),r.jsx("span",{children:P||o})]}),r.jsxs(I1,{onSubmit:Z,noValidate:!0,children:[r.jsxs(cm,{children:[r.jsx("label",{htmlFor:"rmm-login-email",children:"E-mail"}),r.jsx("div",{className:"input-box",children:r.jsx("input",{id:"rmm-login-email",type:"email",autoComplete:"username",placeholder:"nome@dominio.com",value:i,onChange:Y=>l(Y.target.value),disabled:w,required:!0})})]}),r.jsxs(cm,{$hasToggle:!0,children:[r.jsx("label",{htmlFor:"rmm-login-password",children:"Senha"}),r.jsxs("div",{className:"input-box",children:[r.jsx("input",{id:"rmm-login-password",type:m?"text":"password",autoComplete:"current-password",placeholder:"Digite sua senha",value:u,onChange:Y=>f(Y.target.value),disabled:w,required:!0}),r.jsx("button",{type:"button",className:"pw-toggle",onClick:()=>v(Y=>!Y),"aria-label":m?"Ocultar senha":"Exibir senha","aria-pressed":m,disabled:w,children:m?r.jsx(Og,{size:17}):r.jsx(Lg,{size:17})})]})]}),r.jsx(R1,{type:"submit",disabled:w,children:w?"Validando credenciais...":"Entrar no painel"})]}),X]}),r.jsxs(T1,{children:[r.jsxs("div",{className:"health-row",children:[r.jsx("span",{className:"health-dot",style:{background:M.color}}),r.jsx("span",{children:M.label})]}),r.jsx("p",{className:"audit-line",children:"Sessões, comandos remotos e alterações de infraestrutura são registrados em trilha de auditoria conforme a LGPD."})]})]})]})}const dm=86400,M1=180,z1=[{id:"ALL",label:"Todos"},{id:"ONLINE",label:"Online"},{id:"WARNING",label:"Atenção"},{id:"CRITICAL",label:"Crítico"},{id:"OFFLINE",label:"Offline"},{id:"OFFLINE_24H",label:"Offline >24h"},{id:"IDLE",label:"Ociosos"},{id:"MESSAGES",label:"Mensagens"}],Mt={NORMAL:{key:"NORMAL",accent:"#2D6A4F",beacon:"#2D6A4F",text:"#1B4332",bg:"rgba(255, 255, 255, 0.88)",pillBg:"rgba(45, 106, 79, 0.10)",border:"rgba(30, 36, 32, 0.13)",emissive:1.35},WARNING:{key:"WARNING",accent:"#B45309",beacon:"#D97706",text:"#92400E",bg:"rgba(255, 252, 245, 0.96)",pillBg:"rgba(180, 83, 9, 0.11)",border:"rgba(180, 83, 9, 0.36)",emissive:1.85},CRITICAL:{key:"CRITICAL",accent:"#C81E1E",beacon:"#DC2626",text:"#991B1B",bg:"rgba(255, 250, 250, 0.97)",pillBg:"rgba(200, 30, 30, 0.11)",border:"rgba(200, 30, 30, 0.42)",emissive:2.3},OFFLINE:{key:"OFFLINE",accent:"#64748B",beacon:"#475569",text:"#475569",bg:"rgba(248, 250, 252, 0.91)",pillBg:"rgba(100, 116, 139, 0.11)",border:"rgba(100, 116, 139, 0.28)",emissive:0},OFFLINE_24H:{key:"OFFLINE_24H",accent:"#C2410C",beacon:"#EA580C",text:"#9A3412",bg:"rgba(255, 248, 241, 0.97)",pillBg:"rgba(234, 88, 12, 0.13)",border:"rgba(234, 88, 12, 0.48)",emissive:0}},Bw="#2563EB",Ba="#0F766E",Hw="#475569",Bg={DESKTOP:"Desktop",LAPTOP:"Notebook",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",SERVER:"Servidor",UNKNOWN:"Desktop"},L1=[{value:"DESKTOP",label:"Desktop"},{value:"LAPTOP",label:"Notebook"},{value:"MINI_PC",label:"Mini PC"},{value:"ALL_IN_ONE",label:"All-in-One"},{value:"SERVER",label:"Servidor"}];function Lc(e={}){const o=String((e==null?void 0:e.inferred_chassis)||(e==null?void 0:e.chassis_type)||"").trim().toUpperCase().replace(/[\s-]+/g,"_");if(o&&o!=="UNKNOWN"&&Bg[o])return o;if(Number(e==null?void 0:e.battery_present)===1||(e==null?void 0:e.battery_present)===!0)return"LAPTOP";const i=`${(e==null?void 0:e.manufacturer)||""} ${(e==null?void 0:e.model)||""} ${(e==null?void 0:e.cpu_model)||""}`.toLowerCase();return/\b(poweredge|proliant|thinksystem|primergy|server|xeon)\b/.test(i)?"SERVER":/\b(all[- ]?in[- ]?one|aio|optiplex\s*\d{3,4}\s*aio|proone|thinkcentre\s*neo\s*\d+a)\b/.test(i)?"ALL_IN_ONE":/\b(micro|tiny|mini\b|mff|dm\b|nuc|elitedesk\s*\d+\s*mini|prodesk\s*\d+\s*mini|optiplex\s*\d+\s*micro|thinkcentre\s*m\d+q)\b/.test(i)?"MINI_PC":/\b(latitude|thinkpad|ideapad|inspiron\s*1[34567]|vostro\s*3[45]|probook|elitebook|pavilion\s*1|book|notebook|laptop|vivobook|zenbook|aspire\s*[357]|galaxy\s*book)\b/.test(i)||/\bi[3579]-\d{4,5}[upy]\b|\bryzen\s*[3579]\s*\d{4}[uh]\b/i.test(String((e==null?void 0:e.cpu_model)||""))?"LAPTOP":"DESKTOP"}function um(e){const o=typeof e=="string"?String(e).trim().toUpperCase().replace(/[\s-]+/g,"_"):Lc(e);return Bg[o]||"Desktop"}const O1=[2,4,6,8,12,16,20,24,32,40,48,64,96,128,256];function F1(e={}){const o=Number((e==null?void 0:e.ram_total_mb)||0),i=o>0?o/1024:Number((e==null?void 0:e.ram_total_gb)||0);if(!Number.isFinite(i)||i<=0)return 0;for(const l of O1)if(i<=l+.25)return l;return Math.ceil(i/2)*2}function Hu(e){const o=Math.max(0,Math.floor(Number(e||0)));if(o<60)return"<1M";const i=Math.floor(o/60);if(i<60)return`${i}M`;const l=Math.floor(i/60);return l<48?`${l}H`:`${Math.floor(l/24)}D`}function Uw(e,o=14){const i=String(e||"ESTAÇÃO").trim();if(i.length<=o)return i;const l=i.match(/([-_]?\d{1,3})$/);if(l&&l[1].length<=4){const u=l[1],f=Math.max(5,o-u.length-1);return`${i.slice(0,f)}…${u}`}return`${i.slice(0,o-1)}…`}function Hg(e,o=Date.now()){const i=["NORMAL","WARNING","CRITICAL","OFFLINE"].includes(e==null?void 0:e.health_status)?e.health_status:"NORMAL",l=i==="OFFLINE",u=e!=null&&e.last_seen_at?Date.parse(e.last_seen_at):NaN,f=Number.isFinite(u),m=l&&f?Math.max(0,Math.floor((o-u)/1e3)):null,v=!!(l&&f&&m>=dm),w=Tp(e==null?void 0:e.agent_version,"2.3.0"),q=e==null?void 0:e.idle_seconds,P=!l&&!w&&q!==null&&q!==void 0&&Number.isFinite(Number(q)),L=P?Math.max(0,Math.floor(Number(q))):null,J=!!(P&&L>=M1),me=!!(P&&L>=dm),X=Math.max(0,Math.floor(Number((e==null?void 0:e.pending_messages_count)||0))),Z=v?"OFFLINE_24H":i,M=Mt[Z]||Mt.NORMAL;let Y="ONLINE",k="ONLINE";if(i==="CRITICAL")Y="CRÍTICO",k="CRÍTICO";else if(i==="WARNING")Y="ATENÇÃO",k="ATENÇÃO";else if(l)if(f){const W=Hu(m);Y=`OFFLINE · ${W}`,k=v?`OFF · ${W}`:`OFFLINE · ${W}`}else Y="OFFLINE",k="OFFLINE";else J&&(Y="ONLINE · OCIOSO",k="OCIOSO");let $=15;return i==="CRITICAL"?$=90:v?$=72:i==="WARNING"?$=58:l?$=34:J&&($=24),X>0&&($+=50+Math.min(20,X*4)),{rawHealth:i,visualKey:Z,visual:M,isOnline:!l,isOffline:l,isOffline24h:v,hasValidLastSeen:f,offlineSeconds:m,offlineDurationShort:l&&f?Hu(m):null,hasReliableIdle:P,idleSeconds:L,idleDurationShort:P&&L>=60?Hu(L):null,isOnlineIdle:J,isIdle24h:me,pendingMessages:X,statusLabel:Y,compactStatusLabel:k,priority:$}}function D1(e,o="ALL",i=Date.now()){if(!o||o==="ALL")return!0;const l=Hg(e,i);switch(o){case"ONLINE":return l.isOnline;case"WARNING":return l.rawHealth==="WARNING";case"CRITICAL":return l.rawHealth==="CRITICAL";case"OFFLINE":return l.isOffline;case"OFFLINE_24H":return l.isOffline24h;case"IDLE":return l.isOnlineIdle;case"MESSAGES":return l.pendingMessages>0;default:return!0}}function B1(e=[],o=Date.now()){const i={total:0,online:0,normal:0,warning:0,critical:0,offline:0,offline24h:0,idle:0,supportsIdleCount:0,withMessages:0,totalPendingMessages:0};for(const l of e){const u=Hg(l,o);i.total+=1,u.isOnline&&(i.online+=1),u.rawHealth==="NORMAL"?i.normal+=1:u.rawHealth==="WARNING"?i.warning+=1:u.rawHealth==="CRITICAL"?i.critical+=1:u.rawHealth==="OFFLINE"&&(i.offline+=1),u.isOffline24h&&(i.offline24h+=1),u.hasReliableIdle&&(i.supportsIdleCount+=1),u.isOnlineIdle&&(i.idle+=1),u.pendingMessages>0&&(i.withMessages+=1,i.totalPendingMessages+=u.pendingMessages)}return i}function H1(e,o){return le(String(e??"")).localeCompare(le(String(o??"")),"pt-BR",{sensitivity:"base",numeric:!0})}function qc(e,o=i=>i){return Array.isArray(e)?[...e].sort((i,l)=>H1(o(i),o(l))):[]}const pm=[{id:"DIAG",label:"Diagnóstico"},{id:"MAINT",label:"Manutenção"},{id:"SYSTEM",label:"Sistema e periféricos"}],U1={SYNC_TELEMETRY_NOW:{group:"DIAG",label:"Coletar telemetria",subtitle:"Atualiza CPU, RAM, disco e temperatura",Icon:Qa},COLLECT_NETWORK_DIAG:{group:"DIAG",label:"Diagnóstico de rede",subtitle:"IPv4, gateway, DNS e latência local",Icon:Fg},CHECK_DISK_HEALTH:{group:"DIAG",label:"Saúde do disco",subtitle:"Integridade física SMART e volume C:",Icon:Dp},LIST_TOP_PROCESSES:{group:"DIAG",label:"Top processos",subtitle:"Processos com maior uso de CPU e RAM",Icon:c1},RESTART_SPOOLER:{group:"MAINT",label:"Reiniciar spooler",subtitle:"Destrava o serviço e a fila de impressão",Icon:to},CLEAR_PRINT_QUEUE:{group:"MAINT",label:"Limpar fila de impressão",subtitle:"Cancela trabalhos travados sem reiniciar o Spooler",Icon:to},CLEAR_TEMP_CACHE:{group:"MAINT",label:"Limpar temporários",subtitle:"Remove cache obsoleto sem tocar arquivos",Icon:Dg},FLUSH_DNS_WINSOCK:{group:"MAINT",label:"Limpar cache DNS",subtitle:"Renova a tabela de resolução de nomes",Icon:Wc},UPDATE_AGENT:{group:"SYSTEM",label:"Atualizar agente (OTA)",subtitle:"Baixa, valida SHA-256 e atualiza em silêncio",Icon:vp},INSTALL_APPROVED_PRINTER:{group:"SYSTEM",label:"Instalar impressora",subtitle:"Mapeia impressora de rede homologada",Icon:to},REBOOT_WORKSTATION:{group:"SYSTEM",label:"Reiniciar estação",subtitle:"Aviso de 30s na tela antes de reiniciar",Icon:To},SHUTDOWN_WORKSTATION:{group:"SYSTEM",label:"Desligar estação",subtitle:"Aviso na tela antes de desligar (Admin N2)",Icon:To}};function Ea(e){const o=U1[e==null?void 0:e.code];return o||{group:(e==null?void 0:e.riskLevel)==="HIGH"?"SYSTEM":"MAINT",label:le((e==null?void 0:e.title)||(e==null?void 0:e.code)||"Tarefa remota"),subtitle:le((e==null?void 0:e.description)||"Comando remoto homologado"),Icon:o1}}const W1=qs`
  from { opacity: 0; }
  to { opacity: 1; }
`,V1=qs`
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,Bp=qs`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.82); }
`,G1={NORMAL:"Online",WARNING:"Atenção",CRITICAL:"Crítico",OFFLINE:"Offline"};function fm(e){const o=String(e||"2.3.0").trim(),i=o.match(/(\d+\.\d+(?:\.\d+)?)/);return i?`v${i[1]}`:`v${o}`}function pc(e,o=80,i=92){return e>=i?ce.colors.status.CRITICAL:e>=o?ce.colors.status.WARNING:ce.colors.textPrimary}function fc(e,o=80,i=92,l=ce.colors.brandPrimary){return e>=i?ce.colors.status.CRITICAL:e>=o?ce.colors.status.WARNING:l}const hm=E.aside`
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
`,mm=E.header`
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
`,q1=E.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`,K1=E.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
`,gm=E.span`
  font-family: ${({theme:e})=>e.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.72rem;
  font-weight: 600;
  color: ${({theme:e})=>e.colors.textSecondary};
  white-space: nowrap;
`,xm=E.span`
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
`,Y1=E.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
`,$o=E.button`
  width: 28px;
  height: 28px;
  border-radius: 6px;
  border: 1px solid transparent;
  background: transparent;
  color: ${({$danger:e,$active:o,theme:i})=>e?i.colors.status.CRITICAL:o?i.colors.brandPrimary:i.colors.textSecondary};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    background: ${({$danger:e,theme:o})=>e?"rgba(200, 30, 30, 0.08)":o.colors.bgSurfaceHover};
    color: ${({$danger:e,theme:o})=>e?o.colors.status.CRITICAL:o.colors.textPrimary};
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
`,ym=E.h2`
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: ${({theme:e})=>e.colors.textPrimary};
  line-height: 1.18;
  word-break: break-word;

  @media (max-height: 700px) {
    font-size: 1.06rem;
  }
`,bm=E.div`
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
`,vm=E.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 7px;
  border-radius: 5px;
  border: 1px solid
    ${({$open:e,theme:o})=>e?"rgba(45, 106, 79, 0.3)":o.colors.borderSubtle};
  background: ${({$open:e,theme:o})=>e?o.colors.brandPrimarySubtle:"transparent"};
  color: ${({$open:e,theme:o})=>e?o.colors.brandPrimary:o.colors.textSecondary};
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
`,Q1=E.select`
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
`,X1=E.div`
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
`,J1=E.div`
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
`,Z1=E.div`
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
`,Uu=E.button`
  height: 24px;
  padding: 0 9px;
  border-radius: 999px;
  border: 1px solid
    ${({$active:e,theme:o})=>e?o.colors.brandPrimary:o.colors.borderSubtle};
  background: ${({$active:e})=>e?"rgba(45, 106, 79, 0.11)":"transparent"};
  color: ${({$active:e,theme:o})=>e?o.colors.brandPrimary:o.colors.textSecondary};
  font-size: 0.7rem;
  font-weight: ${({$active:e})=>e?700:500};
  cursor: pointer;
  transition: all 140ms ease;

  &:hover {
    border-color: ${({theme:e})=>e.colors.brandPrimary};
    color: ${({theme:e})=>e.colors.brandPrimary};
  }
`,eb=E.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`,tb=E.div`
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
`,hc=E.button`
  position: relative;
  height: 34px;
  padding: 0 2px;
  border: none;
  background: transparent;
  color: ${({$active:e,theme:o})=>e?o.colors.textPrimary:o.colors.textSecondary};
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
    background: ${({$active:e,theme:o})=>e?o.colors.brandPrimary:"transparent"};
    transition: background 180ms cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  .tab-count {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.66rem;
    font-weight: 600;
    padding: 1px 6px;
    border-radius: 999px;
    background: ${({$active:e,$highlight:o})=>e||o?"rgba(45, 106, 79, 0.11)":"rgba(30, 36, 32, 0.06)"};
    color: ${({$active:e,$highlight:o,theme:i})=>e||o?i.colors.brandPrimary:i.colors.textSecondary};
  }
`,nb=E.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 10px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Wu=E.footer`
  flex-shrink: 0;
  padding: 8px 16px 10px;
  border-top: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurface};
`,rb=E.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding-bottom: 9px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
`,mc=E.div`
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
`,ob=E.div`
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
`,sb=E.dl`
  display: flex;
  flex-direction: column;
  margin: 0;
`,Zr=E.div`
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
`,Vu=E.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 5px;
  margin: -2px -5px;
  border: none;
  border-radius: 5px;
  background: transparent;
  color: ${({$copied:e,theme:o})=>e?o.colors.brandPrimary:o.colors.textPrimary};
  font-family: ${({theme:e})=>e.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  .copy-ico {
    display: inline-flex;
    color: ${({$copied:e,theme:o})=>e?o.colors.brandPrimary:o.colors.textMuted};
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
`,ib=E.div`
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
`,ab=E.button`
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
`,wm=E.div`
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
`,Sm=E.div`
  border: 1px solid ${({$active:e,theme:o})=>e?"rgba(37, 99, 235, 0.36)":o.colors.borderSubtle};
  background: ${({$active:e,theme:o})=>e?"rgba(37, 99, 235, 0.04)":o.colors.bgSurfaceSubtle};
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
`,lb=E.div`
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
    color: ${({$ok:e,$invalid:o,theme:i})=>o?i.colors.status.CRITICAL:e?i.colors.brandPrimary:"#92400E"};
  }

  input {
    width: 100%;
    height: 36px;
    border: 1px solid
      ${({$invalid:e,theme:o})=>e?o.colors.status.CRITICAL:o.colors.borderStrong};
    border-radius: 7px;
    background: ${({theme:e})=>e.colors.bgSurface};
    color: ${({theme:e})=>e.colors.textPrimary};
    font-size: 0.8rem;
    padding: 0 11px;
    transition: border-color 140ms ease, box-shadow 140ms ease;

    &:focus {
      outline: none;
      border-color: ${({$invalid:e,theme:o})=>e?o.colors.status.CRITICAL:o.colors.brandPrimary};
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
`,cb=E.div`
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
`,db=E.div`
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
`,ub=E.div`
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
`,pb=E.div`
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
`,jm=E.button`
  height: 25px;
  padding: 0 9px;
  border-radius: 6px;
  border: 1px solid
    ${({$active:e,theme:o})=>e?"rgba(45, 106, 79, 0.28)":o.colors.borderSubtle};
  background: ${({$active:e,theme:o})=>e?o.colors.brandPrimarySubtle:o.colors.bgSurface};
  color: ${({$active:e,theme:o})=>e?o.colors.brandPrimary:o.colors.textSecondary};
  font-size: 0.7rem;
  font-weight: ${({$active:e})=>e?700:500};
  cursor: pointer;
  transition: background 140ms ease, color 140ms ease, border-color 140ms ease;

  &:hover {
    color: ${({$active:e,theme:o})=>e?o.colors.brandPrimary:o.colors.textPrimary};
    border-color: ${({$active:e,theme:o})=>e?"rgba(45, 106, 79, 0.35)":o.colors.borderStrong};
  }
`,fb=E.section`
  display: flex;
  flex-direction: column;
  gap: 3px;
`,hb=E.div`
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
`,mb=E.div`
  display: flex;
  flex-direction: column;
`,gb=E.button`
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
  color: ${({disabled:e,theme:o})=>e?o.colors.textMuted:o.colors.textPrimary};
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
    background: ${({$risk:e,theme:o})=>e==="HIGH"?"rgba(200, 30, 30, 0.12)":e==="MEDIUM"?"rgba(180, 83, 9, 0.12)":o.colors.brandPrimarySubtle};
    color: ${({$risk:e,theme:o})=>e==="HIGH"?o.colors.status.CRITICAL:e==="MEDIUM"?o.colors.status.WARNING:o.colors.brandPrimary};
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
    background: ${({$risk:e,theme:o})=>e==="HIGH"?"rgba(200, 30, 30, 0.07)":e==="MEDIUM"?"rgba(180, 83, 9, 0.07)":o.colors.bgSurfaceSubtle};
    color: ${({$risk:e,theme:o})=>e==="HIGH"?o.colors.status.CRITICAL:e==="MEDIUM"?o.colors.status.WARNING:o.colors.textSecondary};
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
    color: ${({$risk:e,theme:o})=>e==="HIGH"?o.colors.status.CRITICAL:o.colors.status.WARNING};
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
`,xb=E.div`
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
`,yb=E.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 180px;
`,Ca=E.div`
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
`,bb=E.div`
  display: flex;
  flex-direction: column;
  align-items: ${({$fromTi:e})=>e?"flex-end":"flex-start"};
`,vb=E.div`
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
    color: ${({$fromTi:e,theme:o})=>e?o.colors.brandPrimary:o.colors.textPrimary};
  }

  .cb-time {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.64rem;
    color: ${({theme:e})=>e.colors.textMuted};
  }
`,wb=E.form`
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
`,$a=E.div`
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
`,Ia=E.div`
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
`,Ra=E.div`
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
`,Aa=E.div`
  width: 36px;
  height: 36px;
  border-radius: 9px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${({$tone:e,theme:o})=>e==="danger"?"rgba(200, 30, 30, 0.09)":e==="warning"?"rgba(180, 83, 9, 0.1)":o.colors.brandPrimarySubtle};
  color: ${({$tone:e,theme:o})=>e==="danger"?o.colors.status.CRITICAL:e==="warning"?o.colors.status.WARNING:o.colors.brandPrimary};
`,Sb=E.ol`
  list-style: none;
  margin: 0;
  padding: 9px 12px;
  border-radius: 9px;
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
`,Gu=E.li`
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
    background: ${({$state:e,theme:o})=>e==="done"?o.colors.brandPrimary:e==="error"?o.colors.status.CRITICAL:e==="active"?"rgba(45, 106, 79, 0.15)":"rgba(30, 36, 32, 0.08)"};
    color: ${({$state:e,theme:o})=>e==="done"||e==="error"?"#FFFFFF":e==="active"?o.colors.brandPrimary:o.colors.textMuted};
    animation: ${({$state:e})=>e==="active"?Bp:"none"} 1.25s ease-in-out infinite;
  }

  .st-lbl {
    font-size: 0.72rem;
    font-weight: ${({$state:e})=>e==="pending"?500:600};
    color: ${({$state:e,theme:o})=>e==="error"?o.colors.status.CRITICAL:e==="pending"?o.colors.textMuted:o.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,qu=E.div`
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
`,Nm=E.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 9px;
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-left: 3px solid
    ${({$tone:e,theme:o})=>e==="danger"?o.colors.status.CRITICAL:e==="warning"?o.colors.status.WARNING:o.colors.brandPrimary};
  background: ${({$tone:e,theme:o})=>e==="danger"?"rgba(200, 30, 30, 0.05)":e==="warning"?"rgba(180, 83, 9, 0.06)":o.colors.bgSurfaceSubtle};

  .on-ico {
    margin-top: 1px;
    flex-shrink: 0;
    color: ${({$tone:e,theme:o})=>e==="danger"?o.colors.status.CRITICAL:e==="warning"?o.colors.status.WARNING:o.colors.brandPrimary};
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
`,jb=E.dl`
  margin: 0;
  padding: 4px 14px;
  border-radius: 9px;
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  max-height: 260px;
  overflow-y: auto;
`,Nb=E.div`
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
`,kb=E.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  max-height: 260px;
  overflow-y: auto;
`,_b=E.label`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 9px;
  border: 1px solid
    ${({$selected:e,theme:o})=>e?o.colors.brandPrimary:o.colors.borderSubtle};
  background: ${({$selected:e,theme:o})=>e?"rgba(45, 106, 79, 0.06)":o.colors.bgSurface};
  cursor: pointer;
  transition: border-color 140ms ease, background 140ms ease;

  &:hover {
    border-color: ${({$selected:e,theme:o})=>e?o.colors.brandPrimary:o.colors.borderStrong};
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
    background: ${({$selected:e,theme:o})=>e?o.colors.brandPrimarySubtle:o.colors.bgSurfaceSubtle};
    color: ${({$selected:e,theme:o})=>e?o.colors.brandPrimary:o.colors.textSecondary};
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
      ${({$selected:e,theme:o})=>e?o.colors.brandPrimary:o.colors.borderStrong};
    background: ${({$selected:e,theme:o})=>e?o.colors.brandPrimary:"transparent"};
    color: #ffffff;
  }
`,ls=E.div`
  padding: 10px 12px;
  border-radius: 0 8px 8px 0;
  border-left: 3px solid
    ${({$tone:e,theme:o})=>e==="danger"?o.colors.status.CRITICAL:e==="ok"||e==="brand"?o.colors.brandPrimary:o.colors.status.WARNING};
  background: ${({$tone:e})=>e==="danger"?"rgba(200, 30, 30, 0.06)":e==="ok"||e==="brand"?"rgba(45, 106, 79, 0.08)":"rgba(180, 83, 9, 0.07)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":e==="ok"||e==="brand"?"#166534":"#92400E"};
  font-size: 0.79rem;
  line-height: 1.48;
`,vi=E.div`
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
`,$n=E.button`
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
    ${({$variant:e,theme:o})=>e==="primary"?o.colors.brandPrimary:e==="danger"?o.colors.status.CRITICAL:e==="ghost"?"transparent":o.colors.borderStrong};
  background: ${({$variant:e,theme:o})=>e==="primary"?o.colors.brandPrimary:e==="danger"?o.colors.status.CRITICAL:e==="ghost"?"transparent":o.colors.bgSurface};
  color: ${({$variant:e,$copied:o,theme:i})=>e==="primary"||e==="danger"?"#FFFFFF":o?i.colors.brandPrimary:i.colors.textPrimary};
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 150ms ease,
    color 150ms ease,
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover:not(:disabled) {
    background: ${({$variant:e,theme:o})=>e==="primary"?o.colors.brandPrimaryHover:e==="danger"?"#B41A1A":o.colors.bgSurfaceSubtle};
    transform: translateY(-1px);
  }

  &:active:not(:disabled) {
    transform: scale(0.985);
  }

  &:disabled {
    opacity: 0.45;
  }
`;function Ta(e,o=!0){const i=Math.max(0,Math.floor(Number(e||0)));if(i<60)return`${i}s`;const l=Math.floor(i/60),u=i%60;if(l<60)return o&&u>0?`${l}m ${u}s`:`${l} min`;const f=Math.floor(l/60),m=l%60;if(f<24)return m>0?`${f}h ${m}m`:`${f}h`;const v=Math.floor(f/24),w=f%24;return w>0?`${v}d ${w}h`:`${v} dia(s)`}function Eb(e){const o=le(e||"").trim();if(!o)return{structured:!1,items:[],message:""};const i=o.split("|").map(f=>f.trim()).filter(Boolean),l=[];let u=i.length>=2;for(const f of i){const m=f.indexOf(":");m>0&&m<36&&m<f.length-1?l.push({label:f.slice(0,m).trim(),value:f.slice(m+1).trim()}):u=!1}return u&&l.length>=2?{structured:!0,items:l,message:o}:{structured:!1,items:[],message:o}}function km(e){return e==="FAILED"?{label:"Falha",tone:"danger",color:ce.colors.status.CRITICAL,bg:ce.colors.statusBg.CRITICAL,lead:"A tarefa retornou erro durante a execução"}:e==="EXPIRED"?{label:"Expirado",tone:"danger",color:ce.colors.status.CRITICAL,bg:ce.colors.statusBg.CRITICAL,lead:"Tempo limite atingido sem resposta do agente"}:e==="RUNNING"?{label:"Executando",tone:"brand",color:ce.colors.brandPrimary,bg:"rgba(45, 106, 79, 0.1)",lead:"Enviando ordem assinada ao agente Windows"}:e==="DISPATCHED"||e==="PENDING"?{label:"Na fila do agente",tone:"warning",color:ce.colors.status.WARNING,bg:ce.colors.statusBg.WARNING,lead:"Aguardando retorno real do equipamento"}:{label:"Concluído",tone:"ok",color:ce.colors.status.NORMAL,bg:ce.colors.statusBg.NORMAL,lead:"Execução concluída com sucesso"}}function Cb({telemetryHistory:e=[]}){const o=Array.isArray(e)&&e.length>=2,{cpuPath:i,cpuAreaPath:l,ramPath:u,lastCpuPt:f}=y.useMemo(()=>{if(!o)return{cpuPath:"",cpuAreaPath:"",ramPath:"",lastCpuPt:null};const m=e.slice(0,14).reverse(),v=400,w=36,q=(v-6)/Math.max(1,m.length-1),P=M=>m.map((Y,k)=>{const $=Math.min(100,Math.max(0,Number(Y[M]||0)));return{x:Number((k*q+2).toFixed(1)),y:Number((w-$/100*(w-8)-4).toFixed(1))}}),L=P("cpu_usage_pct"),J=P("ram_usage_pct"),me=M=>M.map((Y,k)=>`${k===0?"M":"L"}${Y.x},${Y.y}`).join(" "),X=me(L),Z=`${X} L${L[L.length-1].x},${w} L${L[0].x},${w} Z`;return{cpuPath:X,cpuAreaPath:Z,ramPath:me(J),lastCpuPt:L[L.length-1]}},[o,e]);return r.jsxs(ob,{children:[r.jsxs("div",{className:"spark-head",children:[r.jsxs("span",{children:["Histórico de uso (",e.length,")"]}),r.jsxs("div",{className:"spark-legend",children:[r.jsxs("span",{children:[r.jsx("i",{style:{background:ce.colors.brandPrimary}})," CPU"]}),r.jsxs("span",{children:[r.jsx("i",{style:{background:ce.colors.status.OFFLINE}})," RAM"]})]})]}),o?r.jsxs("svg",{width:"100%",height:"36",viewBox:"0 0 400 36",preserveAspectRatio:"xMidYMid meet",children:[r.jsx("defs",{children:r.jsxs("linearGradient",{id:"pulsoCpuGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[r.jsx("stop",{offset:"0%",stopColor:"#2D6A4F",stopOpacity:"0.2"}),r.jsx("stop",{offset:"100%",stopColor:"#2D6A4F",stopOpacity:"0.01"})]})}),r.jsx("line",{x1:"0",y1:"12",x2:"400",y2:"12",stroke:"rgba(30,36,32,0.06)"}),r.jsx("line",{x1:"0",y1:"24",x2:"400",y2:"24",stroke:"rgba(30,36,32,0.06)"}),r.jsx("path",{d:l,fill:"url(#pulsoCpuGrad)"}),r.jsx("path",{d:u,fill:"none",stroke:"#64748B",strokeWidth:"1.4",strokeDasharray:"3 2"}),r.jsx("path",{d:i,fill:"none",stroke:"#2D6A4F",strokeWidth:"1.9"}),f&&r.jsx("circle",{cx:f.x,cy:f.y,r:"3",fill:"#2D6A4F"})]}):r.jsx("span",{className:"spark-empty",children:"Aguardando ao menos 2 leituras reais para traçar a série temporal."})]})}const $b=["Suporte ao usuário","Configuração de impressora","Verificação de rede / internet","Manutenção preventiva"];function _m(e){if(!e||e.require_session_reason===void 0||e.require_session_reason===null)return!0;const o=e.require_session_reason;if(typeof o=="boolean")return o;if(typeof o=="string"){const i=o.trim().toLowerCase();return i==="true"||Number(i)===1}return!!Number(o)}function gc(e){const o=String(e||"").replace(/\s+/g,"");return o?/^\d{9}$/.test(o)?`${o.slice(0,3)} ${o.slice(3,6)} ${o.slice(6)}`:o:"—"}function Em({token:e=null,diagnostics:o,units:i=[],chatMessages:l=[],taskCatalog:u=[],currentUser:f,requestedTab:m=null,policySyncNonce:v=0,remoteSyncNonce:w=0,energySyncNonce:q=0,softwareSyncNonce:P=0,healthThresholds:L=null,onManageMachinePolicies:J=null,onOpenRemoteSettings:me=null,onOpenMachineAudit:X=null,onDispatchTask:Z,onLoadPrinters:M,onRefreshTelemetryNow:Y,onUpdateMachineAgent:k,onSendMessage:$,onAckMessages:W=null,onUpdateLocation:H,onDeleteMachine:ge,onFocusCamera:ee,onClose:xe=null}){var Wr,Ze,Vr,Tn,Do,bs,vs,uo,Bo,Xt,Pn,on,yn;const[A,We]=y.useState(null),[we,Le]=y.useState(null),[ie,Oe]=y.useState(null),[dt,D]=y.useState(""),[Te,T]=y.useState(null),[G,I]=y.useState(!1),[g,U]=y.useState({idle:"",active:""}),[de,ue]=y.useState(!1),[je,Pe]=y.useState(!1),[ae,fe]=y.useState({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),[He,Fe]=y.useState(!1),[zt,gt]=y.useState(""),[Ut,Ke]=y.useState(!1),[qe,Je]=y.useState(null),[Ue,Yt]=y.useState(null),[V,De]=y.useState(null),[Ye,$t]=y.useState("ALL"),[tt,dn]=y.useState(!1),[ot,Lt]=y.useState("DIAG"),[jt,Rn]=y.useState({loading:!1,items:[],updatedAt:null,loadedMachineId:null,error:""}),[un,It]=y.useState(""),[Dt,An]=y.useState("ALL"),[Gn,xn]=y.useState(!1),[Ot,qn]=y.useState(null),[xr,Pr]=y.useState(Date.now()),[nt,Q]=y.useState(null),[Ge,xt]=y.useState({open:!1,task:null,reason:"",delaySeconds:60,hostVerify:"",error:""}),[Ks,tr]=y.useState({busy:!1,okText:"",errText:""}),[ro,yr]=y.useState(!1),oo=y.useRef(null),Mr=y.useRef(null),br=y.useRef(null),zr=y.useRef(0),so=y.useRef(0);function nr(){so.current=zr.current,Yt(null)}y.useEffect(()=>{const j=setInterval(()=>Pr(Date.now()),1e3);return()=>clearInterval(j)},[]);const Nt=((Wr=o==null?void 0:o.machine)==null?void 0:Wr.id)||null;y.useEffect(()=>{tr({busy:!1,okText:"",errText:""})},[Nt]),y.useEffect(()=>{if(!e||!Nt){Le(null);return}let j=!1;return _e.getMachineEffectivePolicy(e,Nt).then(B=>{j||Le(B||null)}).catch(()=>{j||Le(null)}),()=>{j=!0}},[e,Nt,v]),y.useEffect(()=>{if(!e||!Nt){T(null),I(!1);return}let j=!1;return _e.getMachineEnergyDetail(e,Nt,30).then(B=>{var re,Re;j||(T(B||null),U({idle:((re=B==null?void 0:B.calibration)==null?void 0:re.custom_idle_watts)!=null?String(B.calibration.custom_idle_watts):"",active:((Re=B==null?void 0:B.calibration)==null?void 0:Re.custom_active_watts)!=null?String(B.calibration.custom_active_watts):""}))}).catch(()=>{j||T(null)}),()=>{j=!0}},[e,Nt,q]),y.useEffect(()=>{if(!e||!Nt){Oe(null),D("");return}let j=!1;return D(""),_e.getMachineRemoteStatus(e,Nt).then(B=>{j||(Oe(B||null),D(""),B&&!B.active_session&&fe(re=>re.open&&re.step==="ACTIVE"&&!re.busy?(Je({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),{open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}):re))}).catch(B=>{j||(Oe(null),D((B==null?void 0:B.message)||"Não foi possível consultar o status do acesso remoto."))}),()=>{j=!0}},[e,Nt,w]),y.useEffect(()=>{fe({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1})},[Nt]),y.useEffect(()=>{if(ae.open&&ae.step==="CONFIRM"){const j=setTimeout(()=>{var B;try{(B=Mr.current)==null||B.focus()}catch{}},40);return()=>clearTimeout(j)}},[ae.open,ae.step]);async function kt(){if(!(!e||!Nt))try{const j=await _e.getMachineRemoteStatus(e,Nt);Oe(j||null),D("")}catch(j){D((j==null?void 0:j.message)||"Não foi possível consultar o status do acesso remoto.")}}async function Kn(j){var Re,Ve,$e;if(j&&j.preventDefault&&j.preventDefault(),!e||!Nt)return;const B=_m(ie),re=ae.reason.trim();if(B&&re.length<5){fe(he=>({...he,error:"Informe o motivo ou número do chamado (mínimo 5 caracteres) para iniciar o acesso remoto — ou selecione um atalho rápido abaixo."}));try{(Re=Mr.current)==null||Re.focus()}catch{}return}fe(he=>({...he,busy:!0,error:""}));try{const he=await _e.startRemoteSession(e,Nt,{reason:re});if(fe(Qe=>({...Qe,open:!0,step:"ACTIVE",busy:!1,error:"",session:he.session||null,connection:he.connection||null,showPassword:!1,copiedPass:!1})),kt(),(Ve=he==null?void 0:he.connection)!=null&&Ve.launch_uri&&typeof window<"u"&&!(($e=window.navigator)!=null&&$e.webdriver))try{const Qe=document.createElement("iframe");Qe.style.display="none",Qe.src=he.connection.launch_uri,document.body.appendChild(Qe),setTimeout(()=>{try{Qe.remove()}catch{}},2500)}catch{}}catch(he){fe(Qe=>({...Qe,busy:!1,error:he.message}))}}async function Lr(j){if(!(!e||!j)){fe(B=>({...B,ending:!0,error:""}));try{await _e.endRemoteSession(e,j),Oe(B=>B&&{...B,active_session:null}),fe({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),Je({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),kt()}catch(B){fe(re=>({...re,ending:!1,error:B.message}))}}}y.useEffect(()=>()=>{br.current&&clearTimeout(br.current)},[]);const Yn=!!(Ue||nt!=null&&nt.open||Ge.open||ro||ae.open);y.useEffect(()=>{if(!Yn)return;function j(B){B.key==="Escape"&&(Ue?nr():ae.open?fe(re=>({...re,open:!1})):nt!=null&&nt.open?Q(null):Ge.open?xt({open:!1,task:null}):ro&&yr(!1))}return window.addEventListener("keydown",j),()=>window.removeEventListener("keydown",j)},[Yn,Ue,nt==null?void 0:nt.open,Ge.open,ro]),y.useEffect(()=>{ot==="CHAT"&&oo.current&&(oo.current.scrollTop=oo.current.scrollHeight)},[l.length,ot]);const jn=((Ze=o==null?void 0:o.machine)==null?void 0:Ze.id)||null,Qn=Math.max(0,Number(((Vr=o==null?void 0:o.machine)==null?void 0:Vr.pending_messages_count)||0)),Or=y.useRef("");y.useEffect(()=>{xn(!1),De(null),It(""),An("ALL"),Or.current=""},[jn]),y.useEffect(()=>{if(!e||!jn||tt||ot!=="SOFTWARE")return;let j=!1;return Rn(B=>({...B,loading:B.loadedMachineId!==jn||B.items.length===0,error:""})),_e.getMachineSoftware(e,jn).then(B=>{j||Rn({loading:!1,items:Array.isArray(B==null?void 0:B.items)?B.items:[],updatedAt:(B==null?void 0:B.software_updated_at)||null,loadedMachineId:jn,error:""})}).catch(B=>{j||Rn(re=>({...re,loading:!1,loadedMachineId:jn,error:(B==null?void 0:B.message)||"Não foi possível carregar os programas instalados."}))}),()=>{j=!0}},[e,jn,ot,tt,P,(Tn=o==null?void 0:o.machine)==null?void 0:Tn.software_count,(Do=o==null?void 0:o.machine)==null?void 0:Do.software_updated_at]),y.useEffect(()=>{if(ot!=="CHAT"||tt||!jn||Qn<=0||!W||(f==null?void 0:f.role)==="VIEWER"||(f==null?void 0:f.role)==="DEMO")return;const j=`${jn}:${Qn}:${l.length}`;Or.current!==j&&(Or.current=j,W(jn))},[ot,tt,jn,Qn,l.length,W,f==null?void 0:f.role]),y.useEffect(()=>{m!=null&&m.tab&&["DIAG","SOFTWARE","ACTIONS","CHAT"].includes(m.tab)&&(Lt(m.tab),dn(!1))},[m==null?void 0:m.nonce,m==null?void 0:m.tab]);const st=((bs=o==null?void 0:o.tasks)==null?void 0:bs[0])||null;y.useEffect(()=>{if(!(!st||!Ue)&&(Ue.taskId===st.task_id||Ue.taskCode===st.task_code&&Ue.status==="RUNNING")&&st.output_summary){const j={...Ue,taskId:st.task_id,status:st.status||"COMPLETED",summary:le(st.output_summary),timestamp:new Date(st.completed_at||st.issued_at||Date.now()).toLocaleTimeString("pt-BR")};Yt(j),De(j),Je({type:"ok",text:`${Ue.title}: ${le(st.output_summary)}`})}},[st==null?void 0:st.task_id,st==null?void 0:st.status,st==null?void 0:st.output_summary]);function vr(j,B){var Re;const re=String(B||"").trim();re&&((Re=navigator==null?void 0:navigator.clipboard)!=null&&Re.writeText&&navigator.clipboard.writeText(re).catch(()=>{}),qn(j),br.current&&clearTimeout(br.current),br.current=setTimeout(()=>qn(null),1800))}const K=(o==null?void 0:o.machine)||null;if(!K)return r.jsx(hm,{$collapsed:tt,"aria-label":"Painel de diagnóstico da estação",children:r.jsxs(mm,{style:{borderBottom:"none"},children:[r.jsx(gm,{children:"Aguardando agentes"}),r.jsx(ym,{children:"Nenhuma estação selecionada"}),r.jsx(bm,{children:r.jsx("span",{className:"loc-text",style:{whiteSpace:"normal"},children:"Clique em um equipamento na maquete ou instale o Agente Windows para iniciar o monitoramento."})})]})});const{tasks:Ys=[],telemetry:io=[],telemetryHistory:Mo=[]}=o,gs=io.length>0?io:Mo,rn=gs[0]||null,ao=Number(K.cpu_usage_pct)>0?Number(K.cpu_usage_pct):Number((rn==null?void 0:rn.cpu_usage_pct)||0),Fr=Number(K.ram_usage_pct)>0?Number(K.ram_usage_pct):Number((rn==null?void 0:rn.ram_usage_pct)||0),pt=Number(K.disk_usage_pct)>0?Number(K.disk_usage_pct):Number((rn==null?void 0:rn.disk_usage_pct)||0),Xn=Number(K.temperature_c)>0?Number(K.temperature_c):Number((rn==null?void 0:rn.temperature_c)||0),lo=ce.colors.status[K.health_status]||ce.colors.status.NORMAL,wr=ce.colors.statusBg[K.health_status]||"rgba(30, 36, 32, 0.06)",Dr=Math.max(0,Number(K.idle_seconds||0)),Nn=K.health_status==="OFFLINE",zo=K.last_seen_at?Math.max(0,Math.floor((xr-new Date(K.last_seen_at).getTime())/1e3)):0,Br=K.last_seen_at?Math.max(0,Math.floor((xr-new Date(K.last_seen_at).getTime())/1e3)):0,pn=!Nn&&Dr>0?Dr+Math.min(Br,3):Dr,xs=Tp(K.agent_version,"2.3.0"),Wt=Ta(K.uptime_seconds||0,!1),ft=Nn?zo>=86400?{badge:"Inativo >24h",alertIcon:!0,color:ce.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Desligado há ${Ta(zo)}`}:{badge:"Offline",alertIcon:!1,color:ce.colors.status.OFFLINE,bg:ce.colors.bgSurfaceSubtle,headline:`Desligado há ${Ta(zo)}`}:pn>=86400?{badge:"Inativo >24h",alertIcon:!0,color:ce.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Sem interação há ${Ta(pn)}`}:xs?{badge:fm(K.agent_version||"2.2.0"),alertIcon:!1,color:ce.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.07)",headline:"Agente desatualizado · atualização recomendada"}:pn<180?{badge:`Ligado ${Wt}`,alertIcon:!1,color:ce.colors.status.NORMAL,bg:ce.colors.bgSurfaceSubtle,headline:"Em uso ativo agora"}:{badge:`Ligado ${Wt}`,alertIcon:!1,color:ce.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.06)",headline:`Ocioso há ${Ta(pn)}`};async function Lo(){Fe(!0),Je(null);try{const j=await Y(K.id);Je({type:"ok",text:j.message||"Telemetria atualizada em tempo real."})}catch(j){Je({type:"err",text:`Falha na coleta: ${j.message}`})}finally{Fe(!1)}}async function Oo(j){if(j.preventDefault(),!(!zt.trim()||!$)){Ke(!0);try{await $(K.id,zt.trim()),Je({type:"ok",text:`Mensagem enviada para ${K.hostname}.`}),gt("")}catch(B){Je({type:"err",text:`Falha ao enviar mensagem: ${B.message}`})}finally{Ke(!1)}}}async function Sr(j){const B=j.target.value;if(!B||!H)return;const[re,Re]=B.split(":").map(Number);if(!(!re||!Re))try{await H(K.id,{unitId:re,sectorId:Re}),xn(!1),Je({type:"ok",text:"Localização da estação atualizada."})}catch(Ve){Je({type:"err",text:`Erro ao mover estação: ${Ve.message}`})}}async function co(j){if(j.code==="INSTALL_APPROVED_PRINTER"){Fo(j);return}if(j.code==="WAKE_ON_LAN"){await Hr();return}if(j.code==="REBOOT_WORKSTATION"||j.code==="SHUTDOWN_WORKSTATION"){xt({open:!0,task:j,reason:"",delaySeconds:j.code==="SHUTDOWN_WORKSTATION"?60:30,hostVerify:"",error:""});return}await kn(j)}async function kn(j,B={}){var Qe,_t;const Re=Ea(j).label||le(j.title),Ve=++zr.current,$e=Ne=>{De(Ne),so.current!==Ve&&Yt(Ne)};We(j.code),Je({type:"busy",text:`Executando "${Re}" em ${K.hostname}...`});const he={taskId:null,taskCode:j.code,title:Re,status:"RUNNING",summary:`Enviando "${Re}" para o Agente Windows (${K.ip_address})...`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:j,paramsRef:B};Yt(he),De(he);try{if(j.code==="SYNC_TELEMETRY_NOW"&&Y){const bt=await Y(K.id),be=`Estação: ${K.hostname} | IPv4: ${K.ip_address} | CPU: ${ao.toFixed(1)}% | RAM: ${Fr.toFixed(1)}% | Disco: ${pt.toFixed(1)}% | Temperatura: ${Xn>0?`${Xn.toFixed(1)}°C`:"N/D"}`;Je({type:"ok",text:bt.message||be}),$e({taskId:`sync_${Date.now().toString().slice(-5)}`,taskCode:j.code,title:Re,status:"COMPLETED",summary:be,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:j,paramsRef:B});return}if(j.code==="UPDATE_AGENT"&&k){const be=(await k(K.id)).message||"Atualização OTA silenciosa despachada para o computador.";Je({type:"ok",text:`${Re}: ${be}`}),$e({taskId:`ota_${Date.now().toString().slice(-5)}`,taskCode:j.code,title:Re,status:"COMPLETED",summary:be,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:j,paramsRef:B});return}const Ne=await Z({machineId:K.id,taskCode:j.code,parameters:B}),Rt=((Qe=Ne==null?void 0:Ne.task)==null?void 0:Qe.status)||"DISPATCHED",at=Rt==="DISPATCHED"||Rt==="PENDING";Je({type:at?"busy":Rt==="FAILED"?"err":"ok",text:at?`Ordem enfileirada para ${K.hostname} (aguardando execução real do agente).`:`Retorno de ${K.hostname}: ${le(((_t=Ne==null?void 0:Ne.task)==null?void 0:_t.output_summary)||Rt)}`}),Ne!=null&&Ne.task&&$e({taskId:Ne.task.task_id,taskCode:Ne.task.task_code,title:Re,status:Rt,summary:le(Ne.task.output_summary)||"Ordem autenticada na fila do Agente Windows. O retorno real aparecerá automaticamente assim que a estação concluir a tarefa (TTL 120s).",timestamp:new Date(Ne.task.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:j,paramsRef:B})}catch(Ne){Je({type:"err",text:`Falha: ${Ne.message}`}),$e({taskId:null,taskCode:j.code,title:Re,status:"FAILED",summary:`Erro ao despachar comando: ${Ne.message}`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:j,paramsRef:B})}finally{We(null)}}async function Fo(j){Q({open:!0,task:j,loading:!0,printers:[],selectedId:null,error:null});try{const B=M?await M(K.unit_id,K.id):[];Q(re=>{var Re;return re&&{...re,loading:!1,printers:B,selectedId:((Re=B[0])==null?void 0:Re.id)??null,error:B.length?null:"Nenhuma impressora encontrada na rede desta estação. Verifique se o agente já enviou um heartbeat com a descoberta."}})}catch(B){const re=String((B==null?void 0:B.message)||""),Re=/Rota n[ãa]o encontrada|404/i.test(re);Q(Ve=>Ve&&{...Ve,loading:!1,error:Re?"Servidor desatualizado: a rota /api/printers não existe no backend em execução.":`Falha ao carregar impressoras: ${re}`})}}async function rr(){if(!nt)return;const j=nt.printers.find(re=>re.id===nt.selectedId);if(!j)return;const B=nt.task;Q(null),await kn(B,{printer_ip:j.ip_address,printer_name:j.name})}async function Li(){const j=Ge.task;if(!j)return;const B=j.code==="SHUTDOWN_WORKSTATION",re=String(Ge.reason||"").trim(),Re=Lc(K)==="SERVER";if(B&&re.length<3){xt($e=>({...$e,error:"Informe o motivo do desligamento (mínimo 3 caracteres) para auditoria."}));return}if(B&&Re&&String(Ge.hostVerify||"").trim().toUpperCase()!==String(K.hostname||"").trim().toUpperCase()){xt($e=>({...$e,error:`Esta estação é um Servidor. Digite "${K.hostname}" para confirmar.`}));return}const Ve=B?{delay_seconds:Number(Ge.delaySeconds||60),reason:re}:{};xt({open:!1,task:null,reason:"",delaySeconds:60,hostVerify:"",error:""}),await kn(j,Ve)}async function Hr(){if(!(!e||!(K!=null&&K.id)||Ks.busy)){tr({busy:!0,okText:"",errText:""});try{const j=await _e.wakeMachine(e,K.id);tr({busy:!1,okText:`Magic Packet enviado via ${j.probe_hostname} para ${j.target_mac}.`,errText:""}),Je({type:"ok",text:`Sinal Wake-on-LAN enviado por ${j.probe_hostname} para ${K.hostname} (${j.target_mac}).`})}catch(j){tr({busy:!1,okText:"",errText:j.message||"Falha ao enviar sinal Wake-on-LAN."})}}}const jr=(f==null?void 0:f.role)==="VIEWER"||(f==null?void 0:f.role)==="DEMO",Ur=(f==null?void 0:f.role)==="DEMO",Qt=i.length>0&&!!H&&!jr,ys=!!X&&(f==null?void 0:f.role)==="ADMIN_N2";return r.jsxs(r.Fragment,{children:[r.jsxs(hm,{$collapsed:tt,"aria-label":"Painel inspetor do computador",children:[r.jsxs(mm,{children:[r.jsxs(q1,{children:[r.jsxs(K1,{children:[r.jsxs(gm,{children:["#",K.id," · ",fm(K.agent_version)]}),r.jsxs(xm,{$color:lo,$bgColor:wr,children:[r.jsx("span",{className:"dot"}),G1[K.health_status]||K.health_status]})]}),r.jsxs(Y1,{children:[r.jsx($o,{type:"button",onClick:ee,title:"Focar câmera nesta estação","aria-label":"Focar câmera nesta estação",children:r.jsx(r1,{size:15})}),r.jsx($o,{type:"button","data-desktop-only-tool":"true",onClick:()=>dn(j=>!j),title:tt?"Expandir painel":"Recolher painel","aria-label":tt?"Expandir painel":"Recolher painel",children:tt?r.jsx(Uc,{size:15}):r.jsx(bp,{size:15})}),ge&&!jr&&r.jsx($o,{type:"button",$danger:!0,onClick:()=>yr(!0),title:"Remover equipamento do painel","aria-label":"Remover equipamento do painel",children:r.jsx($i,{size:15})}),xe&&r.jsx($o,{type:"button","data-drawer-close":"true",onClick:xe,title:"Fechar painel inspetor","aria-label":"Fechar painel inspetor",children:r.jsx(Rr,{size:16})})]})]}),r.jsxs("div",{children:[r.jsx(ym,{children:le(K.hostname)}),r.jsxs(bm,{children:[r.jsxs("span",{className:"loc-text",title:`${le(K.unit_name)} · ${le(K.sector_name)}`,children:[le(K.unit_name)," · ",le(K.sector_name)]}),!tt&&(Qt||ys)&&r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5,flexShrink:0},children:[Qt&&r.jsxs(vm,{type:"button",$open:Gn,onClick:()=>xn(j=>!j),"aria-expanded":Gn,title:"Mover estação para outra unidade ou setor",children:[r.jsx(Gc,{size:11}),r.jsx("span",{children:Gn?"Fechar":"Mover"})]}),ys&&r.jsxs(vm,{type:"button","data-drawer-open-audit":"true",onClick:()=>X(K),title:"Abrir trilha de auditoria filtrada nesta estação",children:[r.jsx(Vc,{size:11}),r.jsx("span",{children:"Auditoria"})]})]})]})]}),Gn&&Qt&&!tt&&r.jsx(Q1,{"aria-label":"Selecionar nova unidade e setor da estação",value:`${K.unit_id}:${K.sector_id}`,onChange:Sr,children:qc(i,j=>j.name).map(j=>qc(j.sectors||[],B=>B.name).map(B=>r.jsxs("option",{value:`${j.id}:${B.id}`,children:[le(j.name)," — ",le(B.name)]},`${j.id}:${B.id}`)))}),r.jsxs(X1,{$bg:ft.bg,$color:ft.color,children:[r.jsxs("span",{className:"act-left",children:[r.jsx("span",{className:"act-dot"}),r.jsx("span",{className:"act-headline",children:ft.headline})]}),r.jsxs("span",{className:"act-right",children:[ft.alertIcon&&r.jsx(ps,{size:12}),r.jsx("span",{children:ft.badge})]})]})]}),!tt&&r.jsxs(J1,{role:"tablist","aria-label":"Abas do inspetor de estação",children:[r.jsx(hc,{type:"button",role:"tab","aria-selected":ot==="DIAG",$active:ot==="DIAG",onClick:()=>Lt("DIAG"),children:r.jsx("span",{children:"Visão geral"})}),r.jsxs(hc,{type:"button",role:"tab","data-drawer-software-tab":"true","aria-selected":ot==="SOFTWARE",$active:ot==="SOFTWARE",onClick:()=>Lt("SOFTWARE"),children:[r.jsx("span",{children:"Programas"}),(()=>{const j=jt.loadedMachineId===K.id?jt.items.length:Number(K.software_count||0);return j>0?r.jsx("span",{className:"tab-count","data-drawer-software-badge":"true",children:j}):null})()]}),r.jsxs(hc,{type:"button",role:"tab","aria-selected":ot==="ACTIONS",$active:ot==="ACTIONS",onClick:()=>Lt("ACTIONS"),children:[r.jsx("span",{children:"Ações"}),r.jsx("span",{className:"tab-count",children:u.length})]}),$&&r.jsxs(hc,{type:"button",role:"tab","aria-selected":ot==="CHAT",$active:ot==="CHAT",$highlight:Qn>0,"data-drawer-chat-tab":"true",onClick:()=>Lt("CHAT"),children:[r.jsx("span",{children:"Chat"}),Qn>0&&r.jsx("span",{className:"tab-count","data-drawer-chat-badge":"true",children:Qn})]})]}),r.jsxs(nb,{ref:ot==="CHAT"?oo:null,children:[(tt||ot==="DIAG")&&r.jsxs(r.Fragment,{children:[r.jsx(rb,{children:(()=>{const j=(L==null?void 0:L.cpu_warning_pct)??80,B=(L==null?void 0:L.cpu_critical_pct)??95,re=(L==null?void 0:L.ram_warning_pct)??85,Re=(L==null?void 0:L.ram_critical_pct)??95,Ve=(L==null?void 0:L.disk_warning_pct)??85,$e=(L==null?void 0:L.disk_critical_pct)??95,he=(L==null?void 0:L.temp_warning_c)??75,Qe=(L==null?void 0:L.temp_critical_c)??85;return r.jsxs(r.Fragment,{children:[r.jsxs(mc,{$tone:pc(ao,j,B),children:[r.jsx("span",{className:"m-lbl",children:"CPU"}),r.jsxs("span",{className:"m-val",children:[ao.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,ao)}%`,background:fc(ao,j,B)}})})]}),r.jsxs(mc,{$tone:pc(Fr,re,Re),children:[r.jsx("span",{className:"m-lbl",children:"RAM"}),r.jsxs("span",{className:"m-val",children:[Fr.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,Fr)}%`,background:fc(Fr,re,Re,ce.colors.brandPrimaryLight)}})})]}),r.jsxs(mc,{$tone:pc(pt,Ve,$e),children:[r.jsx("span",{className:"m-lbl",children:"Disco"}),r.jsxs("span",{className:"m-val",children:[pt.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,pt)}%`,background:fc(pt,Ve,$e,ce.colors.status.OFFLINE)}})})]}),r.jsxs(mc,{$tone:Xn>0?pc(Xn,he,Qe):ce.colors.textMuted,children:[r.jsx("span",{className:"m-lbl",children:"Temp."}),r.jsx("span",{className:"m-val",children:Xn>0?`${Xn.toFixed(0)}°C`:"N/D"}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Xn>0?Math.min(100,Xn/95*100):0}%`,background:fc(Xn,he,Qe,ce.colors.brandPrimaryLight)}})})]})]})})()}),Nn&&r.jsxs(ib,{children:[r.jsx("strong",{children:"Equipamento desconectado."})," Último contato em"," ",K.last_seen_at?new Date(K.last_seen_at).toLocaleString("pt-BR"):"horário anterior","."]}),!tt&&r.jsxs(r.Fragment,{children:[r.jsx(Cb,{telemetryHistory:gs}),r.jsxs(sb,{children:[r.jsxs(Zr,{children:[r.jsx("dt",{children:"Endereço IP"}),r.jsx("dd",{className:"mono",children:r.jsxs(Vu,{type:"button",$copied:Ot==="ip",onClick:()=>vr("ip",K.ip_address),title:"Copiar endereço IPv4",children:[r.jsx("span",{children:K.ip_address||"0.0.0.0"}),r.jsx("span",{className:"copy-ico",children:Ot==="ip"?r.jsx(hr,{size:13}):r.jsx(_i,{size:12})})]})})]}),r.jsxs(Zr,{children:[r.jsx("dt",{children:"Endereço MAC"}),r.jsx("dd",{className:"mono",children:K.mac_address?r.jsxs(Vu,{type:"button",$copied:Ot==="mac",onClick:()=>vr("mac",K.mac_address),title:"Copiar endereço MAC",children:[r.jsx("span",{children:K.mac_address}),r.jsx("span",{className:"copy-ico",children:Ot==="mac"?r.jsx(hr,{size:13}):r.jsx(_i,{size:12})})]}):r.jsx("span",{style:{color:ce.colors.textMuted},children:"Não informado"})})]}),r.jsxs(Zr,{children:[r.jsx("dt",{children:"Usuário logado"}),r.jsx("dd",{"data-drawer-logged-user":"true",children:K.health_status==="OFFLINE"?r.jsx("span",{style:{color:ce.colors.textMuted},children:"Offline"}):K.logged_user?r.jsxs("span",{children:[r.jsx("strong",{className:"mono",children:K.logged_user}),K.logged_user_display&&K.logged_user_display.toLowerCase()!==String(K.logged_user).toLowerCase()&&r.jsxs("span",{style:{color:ce.colors.textSecondary,fontWeight:400},children:[" ","· ",le(K.logged_user_display)]})]}):r.jsx("span",{style:{color:ce.colors.textMuted},children:"Nenhum usuário ativo"})})]}),r.jsxs(Zr,{children:[r.jsx("dt",{children:"Spooler de impressão"}),r.jsxs("dd",{style:{color:K.spooler_running?ce.colors.status.NORMAL:ce.colors.status.CRITICAL},children:[r.jsx(to,{size:13}),r.jsx("span",{children:K.spooler_running?"Ativo":"Parado"})]})]}),r.jsxs(Zr,{children:[r.jsx("dt",{children:"Equipamento"}),r.jsxs("dd",{children:[le(K.manufacturer||"N/D")," ",le(K.model||"")]})]}),r.jsxs(Zr,{children:[r.jsx("dt",{children:"Serial"}),r.jsx("dd",{className:"mono",children:K.serial_number?r.jsxs(Vu,{type:"button",$copied:Ot==="serial",onClick:()=>vr("serial",K.serial_number),title:`Copiar serial (confiança ${K.identity_confidence||"LOW"})`,children:[r.jsx("span",{children:K.serial_number}),r.jsx("span",{style:{color:ce.colors.textMuted,fontSize:"0.68rem"},children:K.identity_confidence||"LOW"}),r.jsx("span",{className:"copy-ico",children:Ot==="serial"?r.jsx(hr,{size:13}):r.jsx(_i,{size:12})})]}):r.jsx("span",{style:{color:ce.colors.textMuted},children:"Não informado"})})]}),r.jsxs(Zr,{children:[r.jsx("dt",{children:"Tipo"}),r.jsx("dd",{children:(f==null?void 0:f.role)==="ADMIN_N2"?r.jsx("select",{"data-drawer-chassis-select":"true",disabled:je,value:Lc(K),onChange:async j=>{const B=j.target.value;if(!(!e||!Nt)){Pe(!0);try{await _e.updateMachineChassisType(e,Nt,B),Je({type:"ok",text:`Tipo atualizado para ${um(B)} (mapa 3D e energia sincronizados).`})}catch(re){Je({type:"err",text:re.message})}finally{Pe(!1)}}},style:{height:26,padding:"0 8px",borderRadius:5,border:`1px solid ${ce.colors.borderStrong}`,background:ce.colors.bgSurface,color:ce.colors.textPrimary,fontSize:"0.75rem",fontWeight:600,cursor:"pointer"},children:L1.map(j=>r.jsx("option",{value:j.value,children:j.label},j.value))}):r.jsx("span",{children:um(K)})})]}),r.jsxs(Zr,{children:[r.jsx("dt",{children:"Processador"}),r.jsx("dd",{children:le(K.cpu_model||K.processor||"Não informado")})]}),r.jsxs(Zr,{children:[r.jsx("dt",{children:"Memória e disco"}),r.jsxs("dd",{className:"mono",children:[F1(K)||8," GB ·"," ",K.disk_total_gb||0," GB ",K.disk_type||"N/D"]})]}),r.jsxs(Zr,{children:[r.jsx("dt",{children:"Sistema"}),r.jsx("dd",{children:le(K.os_version||"Windows")})]})]}),Te&&(()=>{var Qe,_t,Ne,Rt;const j=Te.live_estimate||{},B=Te.installed_projection||{},re=Te.period_summary||{},Re=Te.hardware_profile||{},Ve=(f==null?void 0:f.role)==="ADMIN_N2",$e=Re.power_plan==="HIGH_PERFORMANCE"?"Alto Desempenho":Re.power_plan==="POWER_SAVER"?"Economia":Re.power_plan==="BALANCED"?"Equilibrado":"Padrão";async function he(at=!1){if(!(!e||!Nt)){ue(!0);try{const bt=await _e.updateMachineEnergyCalibration(e,Nt,at?{custom_idle_watts:null,custom_active_watts:null}:{custom_idle_watts:g.idle!==""?Number(g.idle):null,custom_active_watts:g.active!==""?Number(g.active):null});bt!=null&&bt.detail&&T(bt.detail),I(!1),Je({type:"ok",text:at?"Calibração manual removida — cálculo automático por hardware restaurado.":"Potência (W) calibrada com sucesso para esta estação."})}catch(bt){Je({type:"err",text:bt.message})}finally{ue(!1)}}}return r.jsxs(wm,{"data-machine-energy-card":"true",style:{marginTop:10},children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[r.jsx(To,{size:13}),r.jsx("span",{children:"Consumo de energia"})]}),r.jsx("span",{className:"ps-pill",style:{background:j.total_watts>0?"rgba(45,106,79,0.12)":"rgba(100,116,139,0.12)",color:j.total_watts>0?"#166534":"#475569",fontFamily:"monospace"},children:j.total_watts>0?`${Math.round(j.total_watts)} W agora`:"0 W (offline)"})]}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, minmax(0, 1fr))",gap:6},children:[r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Real (30d)"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem"},children:["R$ ",Number(re.cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(re.kwh||0).toFixed(2).replace(".",",")," kWh"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Projeção/mês"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:"#166534"},children:["R$ ",Number(B.cost_per_month_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:["R$ ",Number(B.cost_per_day_brl||0).toFixed(2).replace(".",","),"/dia"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Fora exped."}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:re.after_hours_cost_brl>0?"#B45309":"#334155"},children:["R$ ",Number(re.after_hours_cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(re.after_hours_hours||0).toFixed(1).replace(".",","),"h"]})]})]}),r.jsxs("div",{className:"ps-counts",children:["CPU ",Math.round(((Qe=j.breakdown)==null?void 0:Qe.cpu_watts)||0),"W · Plataforma"," ",Math.round((((_t=j.breakdown)==null?void 0:_t.platform_watts)||0)+(((Ne=j.breakdown)==null?void 0:Ne.psu_loss_watts)||0)),"W · Monitor"," ",Math.round(((Rt=j.breakdown)==null?void 0:Rt.monitors_watts)||0),"W · Plano: ",r.jsx("strong",{children:$e})]}),Array.isArray(j.warnings)&&j.warnings.length>0&&r.jsx("div",{className:"ps-event",children:j.warnings[0]}),G&&Ve?r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6,background:"#fff",padding:8,borderRadius:6,border:"1px solid rgba(30,36,32,0.1)"},children:[r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6},children:[r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Ocioso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 45",value:g.idle,onChange:at=>U(bt=>({...bt,idle:at.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]}),r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Em uso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 85",value:g.active,onChange:at=>U(bt=>({...bt,active:at.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]})]}),r.jsxs("div",{style:{display:"flex",gap:6,justifyContent:"flex-end"},children:[r.jsx("button",{type:"button",className:"ps-link",disabled:de,onClick:()=>he(!0),children:"Restaurar auto"}),r.jsx("button",{type:"button",className:"ps-link",disabled:de,onClick:()=>I(!1),children:"Cancelar"}),r.jsx("button",{type:"button",className:"ps-link",disabled:de,style:{background:"#2D6A4F",color:"#fff",borderColor:"#2D6A4F"},onClick:()=>he(!1),children:de?"Salvando...":"Salvar"})]})]}):r.jsxs("div",{className:"ps-foot",children:[r.jsxs("span",{children:[Te.city_name||"Ipojuca - PE"," · R$ ",Number(Te.effective_tariff_brl||1.125).toFixed(3).replace(".",","),"/kWh"]}),Ve&&r.jsx("button",{type:"button",className:"ps-link",onClick:()=>I(!0),children:"Calibrar (W)"})]})]})})()]})]}),!tt&&ot==="ACTIONS"&&(()=>{var be,_n,Ho,po,or,it;const j=u.filter(ht=>ht.code!=="WAKE_ON_LAN"),B=pm.map(ht=>({...ht,items:j.filter(Bt=>Ea(Bt).group===ht.id)})).filter(ht=>ht.items.length>0&&(Ye==="ALL"||Ye===ht.id)),re=((be=we==null?void 0:we.sync)==null?void 0:be.status)||"NONE",Re=re==="APPLIED"?{label:"Aplicado",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:re==="PENDING"?{label:"Aguardando agente",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:re==="ERROR"?{label:"Erro ao aplicar",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:{label:"Sem bloqueios",bg:"rgba(107,114,128,0.12)",color:"#4B5563"},Ve=((_n=we==null?void 0:we.blocked_domains)==null?void 0:_n.length)||0,$e=((Ho=we==null?void 0:we.blocked_apps)==null?void 0:Ho.length)||0,he=((po=we==null?void 0:we.allowed_domains)==null?void 0:po.length)||0,Qe=(f==null?void 0:f.role)==="ADMIN_N2"&&!!J,_t=(f==null?void 0:f.role)==="ADMIN_N2"||(f==null?void 0:f.role)==="TECH_N1",Ne=(ie==null?void 0:ie.active_session)||null,Rt=!!(ie!=null&&ie.can_connect),at=!!(ie!=null&&ie.config_enabled),bt=Ne?{label:"Sessão ativa",bg:"rgba(37,99,235,0.12)",color:"#1D4ED8"}:at?ie!=null&&ie.last_error?{label:"Atenção",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:Rt?{label:"Pronto · 1 clique",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:{label:"Configurando",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:{label:"Desativado",bg:"rgba(107,114,128,0.12)",color:"#4B5563"};return r.jsxs(r.Fragment,{children:[!ie&&dt&&r.jsxs(Sm,{$active:!1,"data-machine-remote-card":"error",children:[r.jsxs("div",{className:"ra-top",children:[r.jsxs("span",{className:"ra-title",children:[r.jsx(_a,{size:13}),r.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),r.jsx("span",{className:"ra-pill",style:{background:"rgba(200,30,30,0.12)",color:"#B91C1C"},children:"Indisponível"})]}),r.jsx("div",{className:"ra-error",children:dt}),r.jsx("div",{className:"ra-actions",children:r.jsx("button",{type:"button",className:"ra-sec-btn",onClick:()=>kt(),children:"Tentar novamente"})})]}),ie&&r.jsxs(Sm,{$active:!!Ne,"data-machine-remote-card":"true",children:[r.jsxs("div",{className:"ra-top",children:[r.jsxs("span",{className:"ra-title",children:[r.jsx(_a,{size:13}),r.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),r.jsx("span",{className:"ra-pill","data-machine-remote-state":Ne?"ACTIVE":at?Rt?"READY":ie.last_error?"ERROR":"PENDING":"DISABLED",style:{background:bt.bg,color:bt.color},children:bt.label})]}),r.jsx("div",{className:"ra-meta",children:Rt?r.jsxs(r.Fragment,{children:[r.jsxs("span",{children:["ID:"," ",r.jsx("span",{className:"ra-id",children:gc(ie.rustdesk_id)}),ie.rustdesk_version?` · v${ie.rustdesk_version}`:""]}),r.jsx("span",{children:"Cofre AES-256-GCM"})]}):at?r.jsx("span",{children:"Aguardando agente v2.9.0+ concluir provisionamento desassistido na estação."}):r.jsx("span",{children:"Servidor RustDesk Self-Hosted ainda não está ativado nas Configurações."})}),ie.last_error&&r.jsx("div",{className:"ra-error",children:le(ie.last_error)}),Ne&&r.jsxs("div",{style:{fontSize:"0.7rem",color:"#1D4ED8",fontWeight:600},children:["Em suporte por"," ",r.jsx("strong",{children:le(Ne.user_name||"TI")}),Ne.reason?` · ${le(Ne.reason)}`:""]}),r.jsx("div",{className:"ra-actions",children:_t?r.jsxs(r.Fragment,{children:[Rt?r.jsxs("button",{type:"button",className:"ra-connect-btn","data-drawer-remote-connect":"true",onClick:()=>fe({open:!0,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),children:[r.jsx(_a,{size:13}),r.jsx("span",{children:"Acesso Remoto"})]}):me&&r.jsx("button",{type:"button",className:"ps-link",style:{border:"1px solid rgba(30,36,32,0.14)",background:"#fff",color:ce.colors.brandPrimary,borderRadius:6,padding:"4px 9px",fontSize:"0.7rem",fontWeight:700,cursor:"pointer"},onClick:()=>me(),children:"Configurar Acesso Remoto"}),Ne&&r.jsxs("button",{type:"button",className:"ra-end-btn","data-drawer-remote-end":"true",disabled:ae.ending,onClick:()=>Lr(Ne.session_uuid),children:[r.jsx(To,{size:12}),r.jsx("span",{children:ae.ending?"Encerrando...":"Encerrar sessão"})]})]}):r.jsx("span",{style:{fontSize:"0.69rem",color:ce.colors.textMuted},children:"Somente Suporte N1 / Admin N2 pode iniciar sessões remotas."})})]}),we&&r.jsxs(wm,{"data-machine-policy-card":"true",children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[Ve+$e>0?r.jsx(u1,{size:13}):r.jsx(Vc,{size:13}),r.jsx("span",{children:"Bloqueios nesta estação"})]}),r.jsx("span",{className:"ps-pill","data-machine-policy-sync":re,style:{background:Re.bg,color:Re.color},children:Re.label})]}),r.jsx("div",{className:"ps-counts",children:Ve+$e>0?r.jsxs(r.Fragment,{children:[r.jsx("strong",{children:Ve})," ",Ve===1?"site bloqueado":"sites bloqueados"," ·"," ",r.jsx("strong",{children:$e})," ",$e===1?"programa bloqueado":"programas bloqueados",he>0?` · ${he} exceção(ões)`:""]}):"Nenhuma restrição ativa para esta estação."}),re==="ERROR"&&((or=we.sync)==null?void 0:or.last_error)&&r.jsx("div",{className:"ps-error",children:le(we.sync.last_error)}),((it=we.sync)==null?void 0:it.last_blocked_event)&&r.jsxs("div",{className:"ps-event",children:["Último bloqueio: ",le(we.sync.last_blocked_event)]}),r.jsxs("div",{className:"ps-foot",children:[r.jsx("span",{children:(we.matched_policies||[]).length>0?`Regras: ${we.matched_policies.map(ht=>le(ht.name)).slice(0,2).join(", ")}${we.matched_policies.length>2?"…":""}`:"Herança: Global → Unidade → Setor → Estação"}),Qe&&r.jsx("button",{type:"button",className:"ps-link","data-drawer-manage-policies":"true",onClick:()=>J(K),children:"Gerenciar bloqueios"})]})]}),r.jsxs(ub,{children:[r.jsx("span",{children:"Catálogo homologado"}),r.jsx("span",{className:"lead-meta",children:"HMAC-SHA256"})]}),r.jsxs(pb,{role:"group","aria-label":"Filtrar ações por categoria",children:[r.jsxs(jm,{type:"button",$active:Ye==="ALL",onClick:()=>$t("ALL"),children:["Todas (",j.length,")"]}),pm.map(ht=>r.jsx(jm,{type:"button",$active:Ye===ht.id,onClick:()=>$t(ht.id),children:ht.id==="SYSTEM"?"Sistema":ht.label},ht.id))]}),B.map(ht=>r.jsxs(fb,{children:[r.jsxs(hb,{children:[r.jsx("span",{children:ht.label}),r.jsx("span",{className:"grp-count",children:ht.items.length})]}),r.jsx(mb,{children:ht.items.map(Bt=>{const Mn=Bt.permittedForCurrentUser,Gr=A===Bt.code,zn=Ea(Bt),ws=zn.Icon,fn=Bt.riskLevel==="MEDIUM"||Bt.riskLevel==="HIGH";return r.jsxs(gb,{type:"button",$risk:Bt.riskLevel,disabled:!Mn||Gr,onClick:()=>co(Bt),title:le(Bt.description),children:[r.jsx("span",{className:"act-ico",children:r.jsx(ws,{size:15})}),r.jsxs("span",{className:"act-copy",children:[r.jsx("span",{className:"act-title",children:zn.label}),r.jsx("span",{className:"act-sub",children:zn.subtitle})]}),r.jsx("span",{className:"act-trail",children:Mn?Gr?r.jsxs("span",{className:"act-busy",children:[r.jsx("i",{}),"Enviando"]}):r.jsxs(r.Fragment,{children:[fn&&r.jsx("span",{className:"act-risk-pill",children:ay[Bt.riskLevel]||Bt.riskLevel}),r.jsx("span",{className:"act-chev",children:r.jsx(bp,{size:14})})]}):r.jsx("span",{className:"act-locked",children:"Restrito"})})]},Bt.code)})})]},ht.id))]})})(),!tt&&ot==="CHAT"&&$&&r.jsx(yb,{children:l.length===0?r.jsxs(Ca,{children:[r.jsx("strong",{children:"Nenhuma mensagem nesta estação"}),"Envie uma mensagem abaixo para abrir o chat diretamente na tela do usuário logado."]}):l.slice(-40).map(j=>{const B=j.direction==="SERVER_TO_CLIENT",re=j.created_at?new Date(j.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"";return r.jsx(bb,{$fromTi:B,children:r.jsxs(vb,{$fromTi:B,children:[r.jsxs("div",{className:"cb-head",children:[r.jsx("span",{className:"cb-sender",children:le(j.sender)}),re&&r.jsx("span",{className:"cb-time",children:re})]}),r.jsx("div",{children:le(j.message)}),B&&r.jsx("div",{style:{marginTop:4,display:"inline-flex",alignItems:"center",gap:4,fontSize:"0.64rem",opacity:.82},children:Number(j.delivered_to_agent)?r.jsxs(r.Fragment,{children:[r.jsx(h1,{size:11}),r.jsx("span",{children:"Entregue no PC"})]}):r.jsxs(r.Fragment,{children:[r.jsx(fs,{size:10}),r.jsx("span",{children:"Na fila do agente"})]})})]})},j.id)})}),!tt&&ot==="SOFTWARE"&&(()=>{const j=jt.loadedMachineId===K.id?jt.items:[],B=j.filter(he=>he.install_scope!=="USER").length,re=j.filter(he=>he.install_scope==="USER").length,Re=un.trim().toLowerCase(),Ve=j.filter(he=>Dt==="MACHINE"&&he.install_scope==="USER"||Dt==="USER"&&he.install_scope!=="USER"?!1:Re?`${he.software_name||""} ${he.publisher||""} ${he.version||""}`.toLowerCase().includes(Re):!0).slice().sort((he,Qe)=>le(he.software_name||"").localeCompare(le(Qe.software_name||""),"pt-BR",{numeric:!0,sensitivity:"base"})),$e=(()=>{const he=jt.updatedAt||K.software_updated_at;if(!he)return null;const Qe=new Date(he);return Number.isNaN(Qe.getTime())?null:Qe.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})})();return r.jsxs("div",{"data-drawer-software-panel":"true",children:[r.jsxs(Z1,{children:[r.jsxs("div",{className:"sw-search",children:[r.jsx(Va,{size:13}),r.jsx("input",{type:"text","data-drawer-software-search":"true","aria-label":"Filtrar programas instalados na estação",placeholder:"Buscar programa, fabricante ou versão...",value:un,onChange:he=>It(he.target.value)}),un&&r.jsx("button",{type:"button",className:"sw-clear","aria-label":"Limpar busca de programas",onClick:()=>It(""),children:r.jsx(Rr,{size:12})})]}),r.jsxs("div",{className:"sw-chips-row",children:[r.jsxs("div",{className:"sw-chips",children:[r.jsxs(Uu,{type:"button","data-software-scope":"ALL",$active:Dt==="ALL",onClick:()=>An("ALL"),children:["Todos (",j.length,")"]}),r.jsxs(Uu,{type:"button","data-software-scope":"MACHINE",$active:Dt==="MACHINE",onClick:()=>An("MACHINE"),children:["Sistema (",B,")"]}),r.jsxs(Uu,{type:"button","data-software-scope":"USER",$active:Dt==="USER",onClick:()=>An("USER"),children:["Usuário (",re,")"]})]}),$e&&r.jsx("span",{className:"sw-meta",children:$e})]})]}),jt.loading?r.jsx(Ca,{children:"Carregando lista de programas instalados..."}):jt.error?r.jsx(Ca,{children:jt.error}):j.length===0?r.jsx(Ca,{children:r.jsx("div",{children:"Esta estação ainda não enviou a lista de softwares instalados (ou está aguardando a atualização automática para o agente v2.15.0)."})}):Ve.length===0?r.jsx(Ca,{children:"Nenhum programa encontrado para o filtro informado."}):r.jsx(eb,{children:Ve.map((he,Qe)=>{const _t=Number(he.size_kb)>0?`${(Number(he.size_kb)/1024).toFixed(Number(he.size_kb)>=10240?0:1)} MB`:null,Ne=he.install_date&&/^\d{4}-\d{2}-\d{2}$/.test(he.install_date)?`${he.install_date.slice(8,10)}/${he.install_date.slice(5,7)}/${he.install_date.slice(0,4)}`:he.install_date||null,Rt=he.install_scope==="USER";return r.jsxs(tb,{"data-drawer-software-item":"true",children:[r.jsxs("div",{className:"sw-top",children:[r.jsx("span",{className:"sw-name",children:le(he.software_name)}),he.version&&r.jsxs("span",{className:"sw-ver",title:`Versão ${he.version}`,children:["v",le(he.version)]})]}),r.jsxs("div",{className:"sw-sub",children:[r.jsx("span",{className:"sw-pub",title:le(he.publisher||""),children:le(he.publisher||"Fabricante não informado")}),r.jsxs("span",{className:"sw-tags",children:[_t&&r.jsx("span",{children:_t}),Ne&&r.jsx("span",{children:Ne}),r.jsx("span",{className:`sw-scope-pill ${Rt?"user":"machine"}`,children:Rt?"Usuário":"Sistema"})]})]})]},he.id||`${he.software_name}-${he.version}-${Qe}`)})})]})})()]}),!tt&&(ot==="DIAG"||ot==="SOFTWARE")&&!Ur&&!!Y&&r.jsx(Wu,{children:r.jsxs(ab,{type:"button",onClick:Lo,disabled:He,children:[r.jsx(Wc,{size:14}),r.jsx("span",{children:He?"Sincronizando com o agente...":ot==="SOFTWARE"?"Sincronizar lista de programas":"Atualizar telemetria agora"})]})}),!tt&&ot==="ACTIONS"&&(()=>{const j=Ys[0]||null,B=V||(j?{taskId:j.task_id,taskCode:j.task_code,title:Ea({code:j.task_code,title:j.task_code}).label,status:j.status||"COMPLETED",summary:le(j.output_summary||"Execução registrada no histórico."),timestamp:new Date(j.completed_at||j.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),taskRef:u.find(Ve=>Ve.code===j.task_code)||null}:null),re=B?km(B.status):null,Re=B&&(B.status==="RUNNING"||B.status==="DISPATCHED"||B.status==="PENDING");return r.jsx(Wu,{children:r.jsxs(xb,{$tone:re?re.color:ce.colors.textMuted,$pulsing:!!Re,children:[r.jsxs("div",{className:"le-left",children:[r.jsx("span",{className:"le-dot"}),r.jsxs("div",{className:"le-text",children:[r.jsx("span",{className:"le-title",children:B?`Última ação: ${B.title}`:"Pronto para executar ações"}),r.jsx("span",{className:"le-meta",children:B?`${re.label} · ${B.timestamp}`:"Clique em uma ação acima para enviar ao agente"})]})]}),B&&r.jsx("button",{type:"button",className:"le-btn",onClick:()=>Yt(B),children:"Ver retorno"})]})})})(),!tt&&ot==="CHAT"&&$&&r.jsx(Wu,{children:jr?r.jsx("div",{style:{fontSize:"0.74rem",color:ce.colors.textSecondary},children:"Modo somente leitura: apenas Suporte N1 ou Admin N2 pode enviar mensagens."}):r.jsxs(wb,{onSubmit:Oo,children:[r.jsx("input",{type:"text","aria-label":"Mensagem para o operador do computador",placeholder:"Escrever mensagem para a estação...",value:zt,onChange:j=>gt(j.target.value)}),r.jsxs("button",{type:"submit",disabled:Ut||!zt.trim(),children:[r.jsx(s1,{size:13}),r.jsx("span",{children:"Enviar"})]})]})})]}),(nt==null?void 0:nt.open)&&r.jsx($a,{onClick:()=>Q(null),children:r.jsxs(Ia,{onClick:j=>j.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Instalar impressora homologada",children:[r.jsxs(Ra,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Aa,{$tone:"brand",children:r.jsx(to,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Instalar impressora homologada"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:le(K.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:K.ip_address})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx($o,{type:"button",onClick:()=>Q(null),"aria-label":"Fechar",children:r.jsx(Rr,{size:15})})})]}),nt.loading&&r.jsxs(Nm,{$tone:"warning",children:[r.jsx("span",{className:"on-ico",children:r.jsx(fs,{size:15})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:"Buscando impressoras na sub-rede"}),r.jsx("span",{className:"on-msg",children:"Consultando o catálogo homologado e a descoberta de rede da estação..."})]})]}),nt.error&&r.jsx(ls,{$tone:"danger",children:nt.error}),!nt.loading&&nt.printers.length>0&&r.jsx(kb,{children:nt.printers.map(j=>{const B=j.id===nt.selectedId;return r.jsxs(_b,{$selected:B,$source:j.source,children:[r.jsx("input",{type:"radio",name:"approved_printer",checked:B,onChange:()=>Q(re=>re&&{...re,selectedId:j.id})}),r.jsxs("span",{className:"pr-left",children:[r.jsx("span",{className:"pr-ico",children:r.jsx(to,{size:15})}),r.jsxs("span",{className:"pr-info",children:[r.jsxs("span",{className:"pr-name",children:[r.jsx("span",{children:j.name}),r.jsx("span",{className:"pr-tag",children:j.source==="NETWORK"?"Rede":j.source==="INSTALLED"?"Instalada":"Homologada"})]}),r.jsxs("span",{className:"pr-ip",children:[j.ip_address,j.model?` · ${j.model}`:""]})]})]}),r.jsx("span",{className:"pr-check",children:B&&r.jsx(hr,{size:11,strokeWidth:2.4})})]},j.id)})}),r.jsxs(vi,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:ce.colors.textMuted},children:"Risco Alto · Admin N2"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx($n,{type:"button",onClick:()=>Q(null),children:"Cancelar"}),r.jsx($n,{type:"button",$variant:"primary",disabled:!nt.selectedId,onClick:rr,children:"Instalar impressora"})]})]})]})}),Ge.open&&(()=>{var Ve;const j=((Ve=Ge.task)==null?void 0:Ve.code)==="SHUTDOWN_WORKSTATION",B=Lc(K)==="SERVER",re=K.health_status!=="OFFLINE"&&!!K.logged_user&&Number(K.idle_seconds??999)<180,Re=()=>xt({open:!1,task:null,reason:"",delaySeconds:60,hostVerify:"",error:""});return r.jsx($a,{onClick:Re,children:r.jsxs(Ia,{onClick:$e=>$e.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":j?"Confirmar desligamento da estação":"Confirmar reinicialização da estação","data-power-confirm-modal":"true",children:[r.jsxs(Ra,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Aa,{$tone:"danger",children:r.jsx(To,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:j?"Desligar estação de trabalho":"Reiniciar estação de trabalho"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Ação de alto impacto · Admin N2"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Auditada"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx($o,{type:"button",onClick:Re,"aria-label":"Fechar",children:r.jsx(Rr,{size:15})})})]}),r.jsxs(qu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:le(K.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:K.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Aviso na tela"}),r.jsx("span",{className:"ts-v",children:j?`${Ge.delaySeconds} segundos`:"30 segundos"})]})]}),re&&r.jsxs(ls,{$tone:"warning","data-power-active-user-alert":"true",children:[r.jsx("strong",{children:"Atenção — estação em uso agora:"})," o usuário"," ",r.jsx("span",{className:"mono",children:K.logged_user})," está trabalhando neste momento. Salve qualquer atendimento antes de continuar."]}),B&&j&&r.jsxs(ls,{$tone:"warning",style:{borderColor:"#C81E1E",color:"#991B1B",background:"rgba(200,30,30,0.08)"},children:[r.jsx("strong",{children:"Proteção de Servidor ativa:"})," esta máquina está classificada como"," ",r.jsx("strong",{children:"Servidor"}),". Confirme digitando o hostname abaixo antes de desligar."]}),j?r.jsxs("div",{style:{display:"grid",gap:10},children:[r.jsxs("label",{style:{display:"grid",gap:4,fontSize:"0.75rem",fontWeight:600,color:ce.colors.textSecondary},children:["Contagem regressiva na tela do Windows",r.jsxs("select",{"data-power-delay-select":"true",value:Ge.delaySeconds,onChange:$e=>xt(he=>({...he,delaySeconds:Number($e.target.value),error:""})),style:{height:34,padding:"0 10px",borderRadius:6,border:`1px solid ${ce.colors.borderStrong}`,fontSize:"0.8rem"},children:[r.jsx("option",{value:30,children:"30 segundos"}),r.jsx("option",{value:60,children:"60 segundos (recomendado)"}),r.jsx("option",{value:120,children:"120 segundos (2 minutos)"})]})]}),r.jsxs("label",{style:{display:"grid",gap:4,fontSize:"0.75rem",fontWeight:600,color:ce.colors.textSecondary},children:["Motivo do desligamento (obrigatório para auditoria)",r.jsx("input",{type:"text","data-power-reason-input":"true",placeholder:"Ex.: Manutenção preventiva, fim do expediente...",value:Ge.reason,onChange:$e=>xt(he=>({...he,reason:$e.target.value,error:""})),style:{height:34,padding:"0 10px",borderRadius:6,border:`1px solid ${ce.colors.borderStrong}`,fontSize:"0.8rem"}})]}),B&&r.jsxs("label",{style:{display:"grid",gap:4,fontSize:"0.75rem",fontWeight:600,color:"#991B1B"},children:['Confirme digitando "',K.hostname,'"',r.jsx("input",{type:"text","data-power-server-confirm":"true",placeholder:K.hostname,value:Ge.hostVerify,onChange:$e=>xt(he=>({...he,hostVerify:$e.target.value,error:""})),style:{height:34,padding:"0 10px",borderRadius:6,border:"1px solid rgba(200,30,30,0.45)",fontSize:"0.8rem"}})]}),Ge.error&&r.jsx("div",{style:{fontSize:"0.75rem",fontWeight:600,color:"#C81E1E"},children:Ge.error})]}):r.jsx(ls,{$tone:"warning",children:"O Windows exibirá um aviso de 30 segundos para que o operador salve os documentos abertos antes da reinicialização. A ordem será registrada na auditoria."}),r.jsxs(vi,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:ce.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx($n,{type:"button",onClick:Re,children:"Cancelar"}),r.jsxs($n,{type:"button",$variant:"danger","data-power-confirm-btn":"true",onClick:Li,children:[r.jsx(To,{size:13}),r.jsx("span",{children:j?"Confirmar desligamento":"Confirmar reinício"})]})]})]})]})})})(),Ue&&(()=>{const B=Ea({code:Ue.taskCode,title:Ue.title}).Icon,re=km(Ue.status),Re=Eb(Ue.summary),Ve=Ue.status==="RUNNING"||Ue.status==="DISPATCHED"||Ue.status==="PENDING",$e=Ue.status==="FAILED"||Ue.status==="EXPIRED",he=$e?"error":Ve?"active":"done",Qe=$e?"error":Ve?"pending":"done";return r.jsx($a,{onClick:nr,children:r.jsxs(Ia,{onClick:_t=>_t.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":`Execução da ação ${Ue.title}`,children:[r.jsxs(Ra,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Aa,{$tone:re.tone==="danger"?"danger":re.tone==="warning"?"warning":"brand",children:r.jsx(B,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:Ue.title}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:le(K.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:K.ip_address}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:Ue.timestamp})]})]})]}),r.jsxs("div",{className:"mh-right",children:[r.jsxs(xm,{$color:re.color,$bgColor:re.bg,children:[r.jsx("span",{className:"dot"}),re.label]}),r.jsx($o,{type:"button",onClick:nr,"aria-label":"Fechar",children:r.jsx(Rr,{size:15})})]})]}),r.jsxs(Sb,{"aria-label":"Etapas da execução remota",children:[r.jsxs(Gu,{$state:"done",children:[r.jsx("span",{className:"st-mark",children:r.jsx(hr,{size:10,strokeWidth:2.5})}),r.jsx("span",{className:"st-lbl",children:"Assinada (HMAC)"})]}),r.jsxs(Gu,{$state:he,children:[r.jsx("span",{className:"st-mark",children:he==="done"?r.jsx(hr,{size:10,strokeWidth:2.5}):he==="error"?"!":"2"}),r.jsx("span",{className:"st-lbl",children:he==="active"?"Na fila do agente":"Enviada ao agente"})]}),r.jsxs(Gu,{$state:Qe,children:[r.jsx("span",{className:"st-mark",children:Qe==="done"?r.jsx(hr,{size:10,strokeWidth:2.5}):Qe==="error"?"!":"3"}),r.jsx("span",{className:"st-lbl",children:Qe==="error"?"Falha / TTL":"Retorno recebido"})]})]}),Re.structured?r.jsx(jb,{children:Re.items.map((_t,Ne)=>r.jsxs(Nb,{children:[r.jsx("dt",{children:_t.label}),r.jsx("dd",{children:_t.value})]},Ne))}):r.jsxs(Nm,{$tone:re.tone==="danger"?"danger":re.tone==="warning"?"warning":"brand",children:[r.jsx("span",{className:"on-ico",children:$e?r.jsx(ps,{size:16}):Ve?r.jsx(fs,{size:16}):r.jsx(hr,{size:16})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:re.lead}),r.jsx("span",{className:"on-msg",children:Re.message})]})]}),r.jsxs(vi,{children:[r.jsx("div",{className:"mf-left",children:r.jsxs($n,{type:"button",$variant:"ghost",$copied:Ot==="report",onClick:()=>vr("report",Re.message),title:"Copiar saída completa da tarefa",children:[Ot==="report"?r.jsx(hr,{size:13}):r.jsx(_i,{size:13}),r.jsx("span",{children:Ot==="report"?"Copiado":"Copiar resultado"})]})}),r.jsxs("div",{className:"mf-right",children:[Ue.taskRef&&!Ve&&r.jsxs($n,{type:"button",onClick:()=>kn(Ue.taskRef,Ue.paramsRef||{}),children:[r.jsx(Wc,{size:13}),r.jsx("span",{children:"Executar novamente"})]}),r.jsx($n,{type:"button",$variant:"primary",onClick:nr,children:"Fechar"})]})]})]})})})(),ro&&r.jsx($a,{onClick:()=>yr(!1),children:r.jsxs(Ia,{onClick:j=>j.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar remoção de equipamento",children:[r.jsxs(Ra,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Aa,{$tone:"warning",children:r.jsx($i,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Remover estação do painel"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Remoção reversível"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Movida para Inventário → Revogados"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx($o,{type:"button",onClick:()=>yr(!1),"aria-label":"Fechar",children:r.jsx(Rr,{size:15})})})]}),r.jsxs(qu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:le(K.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:K.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Setor"}),r.jsx("span",{className:"ts-v",children:le(K.sector_name||"N/D")})]})]}),r.jsxs(ls,{$tone:"warning",children:["Esta estação sairá do Mapa 3D e do Painel Rede, mas permanecerá salva em"," ",r.jsx("strong",{children:"Inventário → Computadores → Revogados"}),". Um Admin N2 poderá reativá-la a qualquer momento ou excluí-la definitivamente."]}),r.jsxs(vi,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:ce.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx($n,{type:"button",onClick:()=>yr(!1),children:"Cancelar"}),r.jsx($n,{type:"button",$variant:"danger","data-drawer-confirm-remove":"true",onClick:async()=>{yr(!1),ge&&await ge(K.id)},children:"Mover para Revogados"})]})]})]})}),ae.open&&r.jsx($a,{onClick:()=>!ae.busy&&!ae.ending&&fe(j=>({...j,open:!1})),children:r.jsxs(Ia,{onClick:j=>j.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Acesso remoto desassistido","data-remote-session-modal":"true",children:[r.jsxs(Ra,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Aa,{$tone:"brand",children:r.jsx(_a,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:ae.step==="ACTIVE"?"Sessão remota iniciada (Auditada)":"Iniciar acesso remoto (1 clique)"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:le(K.hostname)}),r.jsx("span",{children:"·"}),r.jsxs("span",{className:"m-mono",children:["ID ",gc(((vs=ae.connection)==null?void 0:vs.rustdesk_id)||(ie==null?void 0:ie.rustdesk_id))]})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx($o,{type:"button",onClick:()=>fe(j=>({...j,open:!1})),"aria-label":"Fechar",children:r.jsx(Rr,{size:15})})})]}),ae.error&&r.jsx(ls,{$tone:"danger",children:ae.error}),ae.step==="CONFIRM"?(()=>{const j=_m(ie),B=ae.reason.trim().length,re=Math.max(0,5-B),Re=!j||B>=5,Ve=!!(ae.error&&j&&B<5);return r.jsxs("form",{noValidate:!0,onSubmit:Kn,style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsxs(qu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:le(K.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"RustDesk ID"}),r.jsx("span",{className:"ts-v",children:gc(ie==null?void 0:ie.rustdesk_id)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Servidor"}),r.jsx("span",{className:"ts-v",children:(ie==null?void 0:ie.server_host)||"Self-Hosted"})]})]}),r.jsxs(lb,{$ok:Re,$invalid:Ve,children:[r.jsxs("div",{className:"rf-head",children:[r.jsx("label",{htmlFor:"remote-session-reason",children:j?"Motivo ou nº do chamado * (obrigatório)":"Motivo ou nº do chamado (opcional — registrado na auditoria)"}),j&&r.jsx("span",{className:"rf-status","data-remote-reason-status":"true",children:Re?"✓ Pronto para conectar":`Faltam ${re} caractere${re===1?"":"s"}`})]}),r.jsx("input",{ref:Mr,id:"remote-session-reason",type:"text",maxLength:255,"aria-required":j,"aria-invalid":Ve,placeholder:"Ex.: Chamado #4412 — Configuração de impressora na recepção",value:ae.reason,onChange:$e=>fe(he=>({...he,reason:$e.target.value,error:""}))}),r.jsxs("div",{className:"rf-chips",role:"group","aria-label":"Atalhos rápidos de motivo",children:[r.jsx("span",{className:"rf-chips-label",children:"Atalhos:"}),$b.map($e=>r.jsx("button",{type:"button",className:"rf-chip","data-remote-reason-chip":$e,"data-active":ae.reason.trim()===$e?"true":"false",onClick:()=>{var he;fe(Qe=>({...Qe,reason:$e,error:""}));try{(he=Mr.current)==null||he.focus()}catch{}},children:$e},$e))]})]}),r.jsx(ls,{$tone:"brand",children:"Conexão direta sem pedir código ao usuário. Por transparência LGPD, um aviso discreto será exibido na bandeja da estação informando o suporte da TI."}),r.jsxs(vi,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:ce.colors.textMuted},children:"Cofre AES-256-GCM · Rotação automática pós-sessão"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx($n,{type:"button",disabled:ae.busy,onClick:()=>fe($e=>({...$e,open:!1})),children:"Cancelar"}),r.jsx($n,{type:"submit",$variant:"primary",disabled:ae.busy,"data-remote-confirm-connect":"true",children:ae.busy?"Abrindo sessão...":"Conectar agora"})]})]})]})})():r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsx(ls,{$tone:"ok",children:"Sessão auditada registrada e aviso LGPD enviado à estação. Clique abaixo para abrir o RustDesk diretamente (ou copie a senha individual se abrir manualmente)."}),r.jsxs(db,{children:[r.jsxs("a",{className:"ra-launch-primary",href:((uo=ae.connection)==null?void 0:uo.launch_uri)||"#","data-remote-launch-uri":((Bo=ae.connection)==null?void 0:Bo.launch_uri)||"",children:[r.jsx(_a,{size:14}),r.jsx("span",{children:"Abrir 1 clique (pulso-remote://)"})]}),r.jsx("a",{className:"ra-launch-secondary",href:((Xt=ae.connection)==null?void 0:Xt.fallback_uri)||"#",children:r.jsx("span",{children:"Abrir rustdesk://"})})]}),r.jsxs(cb,{children:[r.jsxs("div",{className:"rc-row",children:[r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"ID da estação"}),r.jsx("div",{className:"rc-v",children:gc((Pn=ae.connection)==null?void 0:Pn.rustdesk_id)})]}),r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"Servidor institucional"}),r.jsx("div",{className:"rc-v",children:((on=ae.connection)==null?void 0:on.server_host)||"—"})]})]}),r.jsxs("div",{className:"rc-row",style:{paddingTop:8,borderTop:"1px solid rgba(30,36,32,0.08)"},children:[r.jsxs("div",{children:[r.jsxs("div",{className:"rc-k",children:[r.jsx(d1,{size:11,style:{verticalAlign:"-1px",marginRight:4}}),"Senha individual da estação (uso único — rotaciona ao encerrar)"]}),r.jsx("div",{className:"rc-v","data-remote-session-password":"true",children:ae.showPassword?((yn=ae.connection)==null?void 0:yn.session_password)||"—":"••••••••••••••••••••"})]}),r.jsxs("div",{className:"rc-btns",children:[r.jsxs($n,{type:"button",onClick:()=>fe(j=>({...j,showPassword:!j.showPassword})),children:[ae.showPassword?r.jsx(Og,{size:13}):r.jsx(Lg,{size:13}),r.jsx("span",{children:ae.showPassword?"Ocultar":"Mostrar"})]}),r.jsxs($n,{type:"button",$copied:ae.copiedPass,onClick:()=>{var j,B;(j=ae.connection)!=null&&j.session_password&&((B=navigator.clipboard)==null||B.writeText(ae.connection.session_password).catch(()=>{}),fe(re=>({...re,copiedPass:!0})),setTimeout(()=>fe(re=>({...re,copiedPass:!1})),1800))},children:[ae.copiedPass?r.jsx(hr,{size:13}):r.jsx(_i,{size:13}),r.jsx("span",{children:ae.copiedPass?"Copiada":"Copiar senha"})]})]})]})]}),r.jsxs(vi,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:ce.colors.textMuted},children:"Encerre ao finalizar para rotacionar a senha."})}),r.jsxs("div",{className:"mf-right",children:[r.jsx($n,{type:"button",disabled:ae.ending,onClick:()=>fe(j=>({...j,open:!1})),children:"Manter aberta"}),r.jsxs($n,{type:"button",$variant:"danger",disabled:ae.ending,"data-remote-end-session":"true",onClick:()=>{var j;return Lr((j=ae.session)==null?void 0:j.session_uuid)},children:[r.jsx(To,{size:13}),r.jsx("span",{children:ae.ending?"Encerrando...":"Encerrar e rotacionar"})]})]})]})]})]})})]})}const Cm={PRINTER:{label:"Impressora",short:"Impressora",color:"#2D6A4F"},SWITCH:{label:"Switch",short:"Switch",color:"#1D4ED8"},ROUTER:{label:"Roteador",short:"Roteador",color:"#0F766E"},ACCESS_POINT:{label:"Access Point",short:"Wi-Fi AP",color:"#6D28D9"},UPS:{label:"Nobreak (UPS)",short:"Nobreak",color:"#B45309"},OTHER:{label:"Ativo de Rede",short:"Outro",color:"#475569"}},$m={ONLINE:{label:"Online",bg:"rgba(31, 122, 84, 0.12)",fg:"#166534",dot:"#1F7A54"},WARNING:{label:"Atenção",bg:"rgba(217, 119, 6, 0.14)",fg:"#92400E",dot:"#D97706"},CRITICAL:{label:"Crítico",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},OFFLINE:{label:"Offline",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},UNKNOWN:{label:"Aguardando",bg:"rgba(100, 116, 139, 0.12)",fg:"#475569",dot:"#64748B"}},Im={black:"#1F2937",cyan:"#0284C7",magenta:"#BE185D",yellow:"#CA8A04",drum:"#64748B"};function Ib(e,o=15){switch(e){case"PRINTER":return r.jsx(to,{size:o});case"SWITCH":return r.jsx(Dp,{size:o});case"ROUTER":case"ACCESS_POINT":return r.jsx(Fg,{size:o});case"UPS":return r.jsx(To,{size:o});default:return r.jsx(Qa,{size:o})}}function Rb(e){if(e==null||Number.isNaN(Number(e)))return"—";const o=Math.max(0,Math.floor(Number(e))),i=Math.floor(o/86400),l=Math.floor(o%86400/3600),u=Math.floor(o%3600/60);return i>0?`${i}d ${l}h`:l>0?`${l}h ${u}m`:`${u}m`}const Ab=E.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(15, 23, 42, 0.28);
  display: flex;
  justify-content: flex-end;
  pointer-events: auto;
`,Tb=E.aside`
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
`,Pb=E.div`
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
`,Mb=E.button`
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
`,zb=E.div`
  flex: 1;
  overflow-y: auto;
  padding: 16px 20px 26px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Rm=E.span`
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
`,Lb=E.button`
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
`,Ob=E.div`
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
`,Io=E.section`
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
`,Am=E.div`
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
    color: ${({$warn:e,$crit:o})=>o?"#C81E1E":e?"#B45309":"#1E2420"};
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
`,Fb=E.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(76px, 1fr));
  gap: 6px;
`,Db=E.div`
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
`,Bb=E.div`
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
`,Hb=E.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,Vn=E.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 33px;
  padding: 0 11px;
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid
    ${({$variant:e,theme:o})=>e==="primary"?o.colors.brandPrimary:e==="danger"?"rgba(200, 30, 30, 0.35)":o.colors.borderStrong};
  background: ${({$variant:e,theme:o})=>e==="primary"?o.colors.brandPrimary:e==="danger"?"rgba(200, 30, 30, 0.06)":o.colors.bgSurface};
  color: ${({$variant:e,theme:o})=>e==="primary"?"#FFFFFF":e==="danger"?"#B91C1C":o.colors.textPrimary};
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
`,xc=E.div`
  flex-shrink: 0;
  padding: 9px 11px;
  border-radius: 6px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:e})=>e==="ok"?"rgba(31, 122, 84, 0.1)":e==="danger"?"rgba(200, 30, 30, 0.09)":"rgba(217, 119, 6, 0.11)"};
  color: ${({$tone:e})=>e==="ok"?"#166534":e==="danger"?"#991B1B":"#92400E"};
  border: 1px solid
    ${({$tone:e})=>e==="ok"?"rgba(31, 122, 84, 0.25)":e==="danger"?"rgba(200, 30, 30, 0.25)":"rgba(217, 119, 6, 0.28)"};
`,Ub=E.div`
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
`,Tm=E.div`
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
`,Wb=qs`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,Vb=qs`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(260%); }
`,Gb=E.div`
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
`,qb=E.span`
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
`,Kb=E.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: opacity 180ms ease;
  opacity: ${({$loading:e})=>e?.56:1};
  pointer-events: ${({$loading:e})=>e?"none":"auto"};
`,Yb=E.div`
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
`,Qb=E.div`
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
`,Xb=E.table`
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
`,Jb=E.div`
  padding: 8px 10px;
  border-radius: 6px;
  border: 1px solid ${({$err:e,theme:o})=>e?"rgba(200,30,30,0.28)":o.colors.borderSubtle};
  background: ${({$err:e,theme:o})=>e?"rgba(200,30,30,0.06)":o.colors.bgSurfaceSubtle};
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
    color: ${({$err:e,theme:o})=>e?"#991B1B":o.colors.textMuted};
  }

  .q-actions {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
  }
`,Zb=E.div`
  position: fixed;
  inset: 0;
  z-index: 120;
  background: rgba(16, 22, 19, 0.42);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`,ev=E.div`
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
`;function tv({token:e,deviceId:o,currentUser:i,syncNonce:l=0,onClose:u,onEditDevice:f,onDeletedDevice:m,onUpdatedDevice:v,onOpenUnitInMap:w,onOpenProbeMachine:q}){var gt,Ut,Ke,qe,Je,Ue,Yt;const[P,L]=y.useState(null),[J,me]=y.useState(30),[X,Z]=y.useState(!1),[M,Y]=y.useState(!0),[k,$]=y.useState(!1),[W,H]=y.useState(!1),[ge,ee]=y.useState(null),[xe,A]=y.useState(null),We=y.useRef(J);We.current=J;const we=y.useRef(0),Le=(i==null?void 0:i.role)==="TECH_N1"||(i==null?void 0:i.role)==="ADMIN_N2",ie=(i==null?void 0:i.role)==="ADMIN_N2",Oe=y.useCallback(async()=>{if(!(!e||!o))try{const V=await _e.getNetworkDeviceDetail(e,o,We.current);L(V)}catch(V){ee({tone:"danger",text:V.message||"Falha ao carregar ativo de rede."})}finally{Y(!1)}},[e,o]);y.useEffect(()=>{Y(!0),Z(!1),ee(null),Oe()},[Oe,l]);const dt=y.useCallback(async V=>{if(!e||!o||V===J)return;me(V),Z(!0);const De=++we.current;try{const Ye=await _e.getNetworkDevicePrintAudit(e,o,V);if(we.current!==De)return;Ye!=null&&Ye.print_audit&&L($t=>$t&&{...$t,print_audit:Ye.print_audit})}catch(Ye){we.current===De&&ee({tone:"danger",text:Ye.message||"Falha ao atualizar período de impressões."})}finally{we.current===De&&Z(!1)}},[e,o,J]);if(!o)return null;const D=(P==null?void 0:P.device)||null,Te=(P==null?void 0:P.snapshots)||[],T=(P==null?void 0:P.alerts)||[],G=(P==null?void 0:P.unit_probe)||null,I=(P==null?void 0:P.print_audit)||null,g=(D==null?void 0:D.metrics)||{},U=Cm[D==null?void 0:D.device_type]||Cm.OTHER,de=D!=null&&D.maintenance_mode?{label:"Em manutenção",bg:"rgba(100, 116, 139, 0.14)",fg:"#334155",dot:"#64748B"}:$m[D==null?void 0:D.health_status]||$m.UNKNOWN,ue=()=>{var De;const V=(D==null?void 0:D.ip_address)||(D==null?void 0:D.hostname);V&&((De=navigator.clipboard)==null||De.writeText(V).catch(()=>{}),H(!0),setTimeout(()=>H(!1),1800))},je=async()=>{var V;if(!(!D||k)){$(!0),ee(null);try{const De=await _e.probeNetworkDeviceNow(e,D.id);ee({tone:"ok",text:`Sondagem imediata enviada para a sonda ${((V=De.probe_machine)==null?void 0:V.hostname)||"da unidade"}. Os dados atualizam em alguns segundos.`})}catch(De){ee({tone:"danger",text:De.message})}finally{$(!1)}}},Pe=async()=>{if(!(!D||k)){$(!0),ee(null);try{const V=!D.maintenance_mode,De=await _e.updateNetworkDevice(e,D.id,{maintenance_mode:V});ee({tone:"ok",text:V?"Modo manutenção ativado — alertas deste ativo foram silenciados.":"Modo manutenção desativado — monitoramento normal retomado."}),v==null||v(De.device),await Oe()}catch(V){ee({tone:"danger",text:V.message})}finally{$(!1)}}},ae=async V=>{try{await _e.acknowledgeNetworkAlert(e,V),await Oe()}catch(De){ee({tone:"danger",text:De.message})}},fe=async V=>{if(!(!Le||k||!(V!=null&&V.machine_id))){$(!0),ee(null);try{await _e.dispatchAuthorizedTask(e,{machineId:V.machine_id,taskCode:"CLEAR_PRINT_QUEUE",parameters:{job_id:Number(V.spooler_job_id||0),printer_name:V.printer_name||(D==null?void 0:D.name)||""},reason:`Limpar fila da impressora sem reiniciar Spooler (${(D==null?void 0:D.name)||(D==null?void 0:D.ip_address)})`}),V.id&&await _e.dismissPrintQueueEntry(e,V.id).catch(()=>{}),A(null),await Oe(),ee({tone:"ok",text:`Limpeza da fila enviada para ${V.machine_hostname||"a estação"} sem reiniciar o serviço Spooler.`})}catch(De){ee({tone:"danger",text:De.message||"Falha ao limpar fila de impressão."})}finally{$(!1)}}},He=async V=>{if(!(!Le||k||!(V!=null&&V.id))){$(!0),ee(null);try{await _e.dismissPrintQueueEntry(e,V.id),(xe==null?void 0:xe.id)===V.id&&A(null),await Oe(),ee({tone:"ok",text:"Erro de fila de impressão removido do painel."})}catch(De){ee({tone:"danger",text:De.message||"Falha ao excluir erro da fila."})}finally{$(!1)}}},Fe=async()=>{if(!(!D||!ie||k)&&window.confirm(`Remover "${D.name}" (${D.ip_address||D.hostname||"sem IP"}) do monitoramento?`)){$(!0);try{await _e.deleteNetworkDevice(e,D.id),m==null||m(D.id),u==null||u()}catch(V){ee({tone:"danger",text:V.message}),$(!1)}}},zt=Math.max(20,...Te.map(V=>V.latency_ms!==null&&V.latency_ms!==void 0?Number(V.latency_ms):0));return r.jsxs(Ab,{onClick:u,"data-network-drawer":"true",children:[r.jsxs(Tb,{onClick:V=>V.stopPropagation(),children:[r.jsxs(Pb,{children:[r.jsxs("div",{className:"title-wrap",children:[r.jsxs("span",{className:"eyebrow",children:[Ib(D==null?void 0:D.device_type,13),U.label,D!=null&&D.unit_name?` · ${D.unit_name}`:""]}),r.jsx("h2",{children:(D==null?void 0:D.name)||(M?"Carregando ativo...":"Ativo de Rede")}),D&&r.jsxs("div",{className:"sub-meta",children:[r.jsxs(Rm,{$bg:de.bg,$fg:de.fg,$dot:de.dot,children:[r.jsx("span",{className:"dot"}),de.label]}),r.jsxs(Lb,{type:"button",onClick:ue,title:D.ip_address?"Copiar endereço IP":"Copiar hostname",children:[D.ip_address||D.hostname||"Aguardando DHCP",W?r.jsx(hr,{size:12}):r.jsx(_i,{size:12})]}),D.hostname&&D.ip_address&&r.jsx("span",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:D.hostname}),D.sector_name&&r.jsx("span",{children:D.sector_name})]})]}),r.jsx(Mb,{type:"button",onClick:u,"aria-label":"Fechar painel do ativo",children:r.jsx(Rr,{size:16})})]}),r.jsxs(zb,{children:[M&&!D&&r.jsx(xc,{$tone:"ok",children:"Carregando telemetria do ativo de rede..."}),ge&&r.jsx(xc,{$tone:ge.tone,children:ge.text}),D&&r.jsxs(r.Fragment,{children:[D.status_reason&&D.health_status!=="ONLINE"&&r.jsxs(xc,{$tone:D.health_status==="OFFLINE"||D.health_status==="CRITICAL"?"danger":"warn",children:[r.jsx("strong",{children:"Diagnóstico:"})," ",D.status_reason]}),r.jsxs(Ob,{children:[r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Latência"}),r.jsx("span",{className:"val",children:D.latency_ms!==null&&D.latency_ms!==void 0?`${D.latency_ms} ms`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Perda"}),r.jsx("span",{className:"val",children:D.packet_loss_pct!==null&&D.packet_loss_pct!==void 0?`${D.packet_loss_pct}%`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Uptime"}),r.jsx("span",{className:"val",children:Rb(D.uptime_seconds)})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"SNMP"}),r.jsx("span",{className:"val",children:g.snmp_ok?"Ativo":g.ipp_ok?"IPP":"ICMP/TCP"})]})]}),r.jsxs(Io,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Vc,{size:14})," Ações operacionais"]}),(G==null?void 0:G.elected_machine)&&r.jsxs("span",{className:"sec-sub",children:["Sonda: ",r.jsx("strong",{children:G.elected_machine.hostname}),G.failover_active?" (failover)":""]})]}),r.jsxs(Hb,{children:[Le&&r.jsxs(Vn,{type:"button",$variant:"primary",onClick:je,disabled:k,children:[r.jsx(Wc,{size:14})," Testar agora"]}),(G==null?void 0:G.elected_machine)&&q&&r.jsxs(Vn,{type:"button",onClick:()=>q(G.elected_machine.id),title:"Abrir estação sonda da mesma LAN (para acessar a interface web via RustDesk)",children:[r.jsx(Ga,{size:14}),G.elected_machine.rustdesk_ready?"Acessar via Sonda (RustDesk)":"Abrir PC Sonda"]}),D.management_url&&r.jsx(Vn,{type:"button",onClick:()=>window.open(D.management_url,"_blank","noopener,noreferrer"),children:"Abrir interface web"}),D.sector_id&&w&&r.jsxs(Vn,{type:"button",onClick:()=>{w(D.unit_id,D.id),u==null||u()},children:[r.jsx(Gc,{size:14})," Ver no Mapa 3D"]}),Le&&r.jsx(Vn,{type:"button",onClick:Pe,disabled:k,children:D.maintenance_mode?"Sair de manutenção":"Modo manutenção"}),Le&&f&&r.jsxs(Vn,{type:"button",onClick:()=>f(D),children:[r.jsx(zc,{size:14})," Editar"]}),ie&&r.jsxs(Vn,{type:"button",$variant:"danger",onClick:Fe,disabled:k,children:[r.jsx($i,{size:14})," Excluir"]})]})]}),D.device_type==="PRINTER"&&r.jsxs(r.Fragment,{children:[r.jsxs(Io,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(to,{size:14})," Tinta / Toner & Status de Hardware"]}),r.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[g.printer_status&&r.jsx("span",{style:{fontSize:"0.66rem",fontWeight:700,padding:"2px 7px",borderRadius:999,background:"rgba(31,122,84,0.1)",color:"#166534"},children:g.printer_status}),g.page_count!==null&&g.page_count!==void 0&&r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:Number(g.page_count).toLocaleString("pt-BR")})," págs totais"]})]})]}),Array.isArray(g.printer_errors)&&g.printer_errors.length>0&&r.jsxs(xc,{$tone:"danger",children:[r.jsx(ps,{size:13,style:{verticalAlign:"middle",marginRight:5}}),r.jsx("strong",{children:"Erros detectados:"})," ",g.printer_errors.join(" · ")]}),Array.isArray(g.toners)&&g.toners.length>0?g.toners.map((V,De)=>{const Ye=V.level_pct,$t=Ye!==null&&Ye<=Number(D.toner_crit_pct??5),tt=Ye!==null&&!$t&&Ye<=Number(D.toner_warn_pct??15),dn=V.color&&V.color.startsWith("#")?V.color:Im[V.color]||Im.black;return r.jsxs(Am,{$color:dn,$warn:tt,$crit:$t,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:V.name}),r.jsx("span",{className:"t-pct",children:Ye!==null?`${Ye}%`:V.supply_status||"OK"})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${Ye!==null?Ye:100}%`}})})]},`${V.name}-${De}`)}):r.jsx("span",{className:"sec-sub",children:g.snmp_ok||g.ipp_ok?"A impressora respondeu ao protocolo, mas este modelo não expôs os níveis de tinta/toner via SNMP nem IPP.":'Para ler nível de tinta/toner automaticamente, mantenha IPP (porta 631) ou SNMP v2c (community "public") ativos na interface web da impressora.'})]}),r.jsxs(Io,{"data-printer-queue":"true",children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(fs,{size:14})," Fila de impressão ao vivo"]}),r.jsxs("span",{className:"sec-sub",children:[((gt=I==null?void 0:I.live_queue)==null?void 0:gt.length)||0," na fila das estações",(I==null?void 0:I.ipp_queued_count)!==null&&(I==null?void 0:I.ipp_queued_count)!==void 0?` · ${I.ipp_queued_count} na impressora (IPP)`:""]})]}),I!=null&&I.live_queue&&I.live_queue.length>0?I.live_queue.map(V=>r.jsxs(Jb,{$err:!!V.is_error,children:[r.jsxs("div",{className:"q-main",children:[r.jsxs("span",{className:"q-title",children:[V.user_name," · ",V.machine_hostname]}),r.jsxs("span",{className:"q-sub",children:[V.job_status,V.pages_total>0?` · ${V.pages_printed}/${V.pages_total} pág(s)`:""]})]}),Le&&r.jsxs("div",{className:"q-actions",children:[V.machine_id&&r.jsx(Vn,{type:"button","data-queue-open-modal":"true",style:{height:26,padding:"0 8px",fontSize:"0.7rem"},disabled:k,onClick:()=>A(V),title:"Abrir opções para limpar a fila sem reiniciar o Spooler",children:"Limpar fila"}),V.id&&r.jsx(Vn,{type:"button",$variant:"danger","data-queue-dismiss-btn":"true",style:{height:26,width:26,padding:0},disabled:k,onClick:()=>He(V),title:"Excluir este erro da fila no painel","aria-label":"Excluir erro da fila no painel",children:r.jsx($i,{size:12})})]})]},`${V.machine_id}-${V.spooler_job_id}-${V.id}`)):r.jsx("span",{className:"sec-sub",children:"Nenhum trabalho pendente na fila de impressão no momento."})]}),r.jsxs(Io,{"data-printer-audit":"true","aria-busy":X,children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Qa,{size:14})," Impressões auditadas (por quem)"]}),r.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[X&&r.jsxs(qb,{role:"status","aria-live":"polite",children:[r.jsx("span",{className:"ring","aria-hidden":"true"}),"Atualizando…"]}),r.jsx(Yb,{children:[{d:1,label:"Hoje"},{d:7,label:"7d"},{d:30,label:"30d"}].map(V=>r.jsx("button",{type:"button",disabled:X,className:J===V.d?"active":"",onClick:()=>dt(V.d),children:V.label},V.d))})]})]}),X&&r.jsx(Gb,{"aria-hidden":"true"}),r.jsxs(Kb,{$loading:X,children:[r.jsxs(Qb,{children:[r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Págs hoje"}),r.jsx("span",{className:"mk-val",children:((Ut=I==null?void 0:I.totals)==null?void 0:Ut.pages_today)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsxs("span",{className:"mk-lbl",children:["Audit. (",J,"d)"]}),r.jsx("span",{className:"mk-val",children:((Ke=I==null?void 0:I.totals)==null?void 0:Ke.pages_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsxs("span",{className:"mk-lbl",children:["Real SNMP (",J,"d)"]}),r.jsx("span",{className:"mk-val",style:{color:"#2D6A4F"},children:((qe=I==null?void 0:I.totals)==null?void 0:qe.snmp_pages_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Trabalhos"}),r.jsx("span",{className:"mk-val",children:((Je=I==null?void 0:I.totals)==null?void 0:Je.jobs_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Erros"}),r.jsx("span",{className:"mk-val",style:{color:(((Ue=I==null?void 0:I.totals)==null?void 0:Ue.errors_period)||0)>0?"#C81E1E":void 0},children:((Yt=I==null?void 0:I.totals)==null?void 0:Yt.errors_period)??0})]})]}),I!=null&&I.by_user&&I.by_user.length>0?r.jsxs(r.Fragment,{children:[r.jsxs(Xb,{children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{children:"Usuário"}),r.jsx("th",{children:"Estação"}),r.jsx("th",{style:{textAlign:"right"},children:"Trabs."}),r.jsx("th",{style:{textAlign:"right"},children:"Págs."})]})}),r.jsx("tbody",{children:I.by_user.slice(0,8).map(V=>r.jsxs("tr",{children:[r.jsx("td",{style:{fontWeight:600},children:V.user_name}),r.jsx("td",{style:{color:"#64748B",fontSize:"0.69rem"},children:(V.machines||[]).join(", ")||"—"}),r.jsx("td",{className:"num",children:V.jobs_count}),r.jsx("td",{className:"num",children:V.pages_total})]},V.user_name))})]}),I.recent_jobs&&I.recent_jobs.length>0&&r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4,marginTop:4},children:[r.jsx("span",{className:"sec-sub",style:{fontWeight:700},children:"Últimas impressões"}),I.recent_jobs.slice(0,6).map(V=>r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"0.71rem",padding:"4px 0",borderBottom:"1px solid rgba(148,163,184,0.16)"},children:[r.jsxs("span",{children:[r.jsx("strong",{children:V.user_name})," · ",V.machine_hostname]}),r.jsxs("span",{style:{fontFamily:"monospace",color:V.status==="ERROR"?"#C81E1E":"#334155"},children:[V.status==="ERROR"?"Erro":`${V.pages} pág`," ·"," ",new Date(V.printed_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})]})]},V.id))]})]}):r.jsx("span",{className:"sec-sub",children:"Nenhuma impressão auditada neste período ainda. Assim que as estações com PulsoRMMService v2.20.0+ imprimirem nesta impressora, a contagem por usuário aparecerá aqui automaticamente (LGPD: títulos de documentos não são coletados)."})]})]})]}),(D.device_type==="SWITCH"||D.device_type==="ROUTER"||D.device_type==="ACCESS_POINT")&&r.jsxs(Io,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Dp,{size:14})," Interfaces & Portas"]}),g.ports_total?r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:g.ports_up??0})," / ",g.ports_total," UP"]}):null]}),Array.isArray(g.ports)&&g.ports.length>0?r.jsx(Fb,{children:g.ports.map(V=>r.jsxs(Db,{$up:V.status==="UP",title:`${V.name} — ${V.status}${V.speed_mbps?` (${V.speed_mbps} Mbps)`:""}`,children:[r.jsxs("div",{className:"p-top",children:[r.jsxs("span",{children:["#",V.index]}),r.jsx("span",{className:"p-dot"})]}),r.jsx("span",{className:"p-name",children:V.name}),r.jsx("span",{className:"p-spd",children:V.status==="UP"?V.speed_mbps>=1e3?`${(V.speed_mbps/1e3).toFixed(0)} Gbps`:V.speed_mbps?`${V.speed_mbps} Mbps`:"UP":"DOWN"})]},`${V.index}-${V.name}`))}):r.jsx("span",{className:"sec-sub",children:g.snmp_ok?"Sem tabela IF-MIB retornada.":"Habilite SNMP v2c no equipamento para visualizar o mapa de portas UP/DOWN."})]}),D.device_type==="UPS"&&r.jsxs(Io,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(To,{size:14})," Energia & Bateria (UPS-MIB)"]}),r.jsxs(Rm,{$bg:g.on_battery?"rgba(200,30,30,0.12)":"rgba(31,122,84,0.12)",$fg:g.on_battery?"#991B1B":"#166534",$dot:g.on_battery?"#C81E1E":"#1F7A54",children:[r.jsx("span",{className:"dot"}),g.on_battery?"Em bateria":"Rede elétrica"]})]}),r.jsxs(Am,{$color:g.battery_pct!==null&&g.battery_pct<=25?"#C81E1E":"#1F7A54",$crit:g.battery_pct!==null&&g.battery_pct<=25,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:"Carga da bateria"}),r.jsx("span",{className:"t-pct",children:g.battery_pct!==null&&g.battery_pct!==void 0?`${g.battery_pct}%`:"—"})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${g.battery_pct??0}%`}})})]}),r.jsxs(Tm,{children:[r.jsx("span",{className:"k",children:"Tensão entrada"}),r.jsx("span",{className:"v mono",children:g.input_voltage!==null&&g.input_voltage!==void 0?`${g.input_voltage} V`:"—"}),r.jsx("span",{className:"k",children:"Carga saída"}),r.jsx("span",{className:"v mono",children:g.output_load_pct!==null&&g.output_load_pct!==void 0?`${g.output_load_pct}%`:"—"})]})]}),Te.length>0&&r.jsxs(Io,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(fs,{size:14})," Últimas ",Te.length," sondagens"]}),r.jsx("span",{className:"sec-sub",children:"Disponibilidade e latência"})]}),r.jsx(Bb,{children:Te.map((V,De)=>{const Ye=V.health_status==="OFFLINE"||V.health_status==="CRITICAL",$t=V.health_status==="WARNING",tt=Ye?100:Math.max(18,Math.min(100,Math.round((V.latency_ms||3)/zt*100))),dn=Ye?"#C81E1E":$t?"#D97706":"#1F7A54";return r.jsx("div",{className:"bar",style:{height:`${tt}%`,background:dn},title:`${V.health_status} · ${V.latency_ms!==null?`${V.latency_ms}ms`:"sem resposta"}`},V.id||De)})})]}),T.length>0&&r.jsxs(Io,{children:[r.jsx("div",{className:"sec-head",children:r.jsxs("span",{className:"sec-title",children:[r.jsx(ps,{size:14})," Histórico de alertas (",T.length,")"]})}),T.slice(0,6).map(V=>r.jsxs(Ub,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"a-msg",children:V.message}),r.jsxs("div",{className:"a-meta",children:[V.status," · ",V.alert_type,V.acknowledged_by?` · Reconhecido por ${V.acknowledged_by}`:""]})]}),V.status==="OPEN"&&Le&&r.jsxs(Vn,{type:"button",onClick:()=>ae(V.id),children:[r.jsx(f1,{size:13})," Reconhecer"]})]},V.id))]}),r.jsxs(Io,{children:[r.jsx("div",{className:"sec-head",children:r.jsx("span",{className:"sec-title",children:"Identidade e configuração"})}),r.jsxs(Tm,{children:[r.jsx("span",{className:"k",children:"Fabricante"}),r.jsx("span",{className:"v",children:D.vendor||"—"}),r.jsx("span",{className:"k",children:"Modelo"}),r.jsx("span",{className:"v",children:D.model||"—"}),r.jsx("span",{className:"k",children:"Hostname (DHCP)"}),r.jsx("span",{className:"v mono",children:D.hostname||D.sys_name||"—"}),r.jsx("span",{className:"k",children:"MAC Address"}),r.jsx("span",{className:"v mono",children:D.mac_address||"—"}),r.jsx("span",{className:"k",children:"Rastreio DHCP"}),r.jsx("span",{className:"v",children:D.hostname&&D.mac_address?"Automático (Hostname/DNS + MAC)":D.hostname?"Automático (Hostname/DNS)":D.mac_address?"Automático (MAC Address)":"IP fixo (MAC será capturado na 1ª sonda)"}),r.jsx("span",{className:"k",children:"Portas abertas"}),r.jsx("span",{className:"v mono",children:Array.isArray(g.open_ports)&&g.open_ports.length>0?g.open_ports.join(", "):"—"}),r.jsx("span",{className:"k",children:"sysDescr"}),r.jsx("span",{className:"v",children:D.sys_descr||"—"}),r.jsx("span",{className:"k",children:"Intervalo"}),r.jsxs("span",{className:"v mono",children:[D.poll_interval_sec,"s"]}),r.jsx("span",{className:"k",children:"Última sonda"}),r.jsx("span",{className:"v",children:D.last_checked_at?`${new Date(D.last_checked_at).toLocaleString("pt-BR")} (${D.last_probe_hostname||"sonda"})`:"Aguardando 1ª leitura"})]})]})]})]})]}),xe&&r.jsx(Zb,{onClick:()=>!k&&A(null),children:r.jsxs(ev,{role:"dialog","aria-modal":"true","aria-label":"Gerenciar erro na fila de impressão",onClick:V=>V.stopPropagation(),children:[r.jsxs("div",{className:"qm-head",children:[r.jsxs("div",{children:[r.jsx("h3",{children:"Gerenciar fila de impressão"}),r.jsx("p",{className:"qm-sub",children:xe.printer_name||(D==null?void 0:D.name)||"Impressora"})]}),r.jsx(Vn,{type:"button",style:{height:28,width:28,padding:0},disabled:k,onClick:()=>A(null),"aria-label":"Fechar modal",title:"Fechar",children:r.jsx(Rr,{size:14})})]}),r.jsxs("div",{className:"qm-info",children:[r.jsx("span",{className:"k",children:"Estação"}),r.jsx("span",{className:"v",children:xe.machine_hostname||"—"}),r.jsx("span",{className:"k",children:"Usuário"}),r.jsx("span",{className:"v",children:xe.user_name||"—"}),r.jsx("span",{className:"k",children:"Status"}),r.jsx("span",{className:"v",children:xe.job_status||"—"}),r.jsx("span",{className:"k",children:"Páginas"}),r.jsx("span",{className:"v",children:xe.pages_total>0?`${xe.pages_printed||0}/${xe.pages_total}`:"—"})]}),r.jsxs("p",{className:"qm-note",children:["A limpeza cancela o trabalho na fila do Windows ",r.jsx("strong",{children:"sem reiniciar o serviço Spooler"}),". Se o erro já foi resolvido localmente ou o computador está offline, você pode apenas excluir o alerta da fila no painel."]}),r.jsxs("div",{className:"qm-actions",children:[xe.machine_id&&r.jsxs(Vn,{type:"button",$variant:"primary","data-queue-clear-no-restart":"true",disabled:k,onClick:()=>fe(xe),children:[r.jsx(to,{size:13}),r.jsx("span",{children:k?"Enviando...":"Limpar fila (sem reiniciar Spooler)"})]}),xe.id&&r.jsxs(Vn,{type:"button",$variant:"danger","data-queue-modal-dismiss":"true",disabled:k,onClick:()=>He(xe),children:[r.jsx($i,{size:13}),r.jsx("span",{children:"Excluir erro do painel"})]})]}),r.jsx("div",{className:"qm-foot",children:r.jsx(Vn,{type:"button",disabled:k,onClick:()=>A(null),children:"Fechar"})})]})})]})}const Ei="__NO_NEIGHBORHOOD__",nv=["Ipojuca Centro","Nossa Senhora do Ó","Porto de Galinhas","Camela","Serrambi","Maracaípe","Rurópolis","Muro Alto","Cupe","Engenho Maranhão","Suape"],Pm={USF:"USF",POLICLINICA:"Policlínica",CAPS:"CAPS",UPA:"UPA",HOSPITAL:"Hospital",CEO:"CEO",SEDE:"Sede"};function Vs(e){return le(String((e==null?void 0:e.neighborhood)||"").trim())}function Ii(e){return Vs(e)||Ei}function yc(e){return e===Ei?"Sem bairro":e}function Mm(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}const rv=qs`
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,ov=E.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  flex: 1 1 160px;

  @media (max-width: 767px) {
    flex: 1 1 110px;
  }
`,sv=E.button`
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
    ${({$open:e,$hasFilter:o,theme:i})=>e?i.colors.brandPrimary:o?"rgba(45, 106, 79, 0.34)":i.colors.borderStrong};
  background: ${({$open:e,theme:o})=>e?o.colors.bgSurfaceSubtle:o.colors.bgSurface};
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
    border-color: ${({$open:e,theme:o})=>e?o.colors.brandPrimary:"rgba(30, 36, 32, 0.28)"};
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
    color: ${({$hasFilter:e,theme:o})=>e?o.colors.brandPrimary:o.colors.textSecondary};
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
    background: ${({$dotColor:e})=>e||Mt.CRITICAL.accent};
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
`,iv=E.div`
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
`,zm=E.button`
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
`,av=E.div`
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
  animation: ${rv} 200ms cubic-bezier(0.2, 0.8, 0.2, 1);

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
`,lv=E.div`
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
`,cv=E.button`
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
`,dv=E.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  max-height: 92px;
  overflow-y: auto;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
`,Lm=E.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 24px;
  padding: 0 8px;
  border-radius: 5px;
  border: 1px solid
    ${({$active:e,theme:o})=>e?"rgba(45, 106, 79, 0.48)":o.colors.borderSubtle};
  background: ${({$active:e,theme:o})=>e?"rgba(45, 106, 79, 0.11)":o.colors.bgSurface};
  color: ${({$active:e,theme:o})=>e?o.colors.brandPrimary:o.colors.textSecondary};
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
    background: ${({$active:e,theme:o})=>e?"rgba(45, 106, 79, 0.15)":o.colors.bgSurfaceHover};
    color: ${({$active:e,theme:o})=>e?o.colors.brandPrimary:o.colors.textPrimary};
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
    background: ${Mt.CRITICAL.accent};
    flex-shrink: 0;
  }

  .n-cnt {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.67rem;
    font-weight: 600;
    color: ${({$active:e,theme:o})=>e?o.colors.brandPrimary:o.colors.textSecondary};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    &:active {
      transform: none;
    }
  }
`,uv=E.div`
  max-height: min(360px, 52vh);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
`,pv=E.div`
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
`,fv=E.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  min-height: 40px;
  padding: 7px 12px;
  border: none;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({$highlighted:e,$selected:o,theme:i})=>o?"rgba(45, 106, 79, 0.08)":e?i.colors.bgSurfaceHover:i.colors.bgSurface};
  color: ${({theme:e})=>e.colors.textPrimary};
  text-align: left;
  cursor: pointer;
  transition: background 120ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: ${({$selected:e,theme:o})=>e?"rgba(45, 106, 79, 0.12)":o.colors.bgSurfaceHover};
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
    color: ${({$selected:e,theme:o})=>e?o.colors.brandPrimary:o.colors.textPrimary};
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
    color: ${Mt.CRITICAL.text};
  }

  .u-stat-off24 {
    color: ${Mt.OFFLINE_24H.text};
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
`,hv=E.div`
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
`,mv=E.div`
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
`;function gv({units:e=[],selectedUnitId:o=null,neighborhoodFilter:i="ALL",onNeighborhoodFilterChange:l,onSelectUnit:u}){var dt,D,Te;const[f,m]=y.useState(!1),[v,w]=y.useState(""),[q,P]=y.useState(0),L=y.useRef(null),J=y.useRef(null),me=y.useMemo(()=>e.find(T=>Number(T.id)===Number(o))||e[0]||null,[e,o]),X=y.useMemo(()=>{var G,I;const T=new Map;for(const g of e){const U=Ii(g),de=T.get(U)||{key:U,label:yc(U),count:0,criticalCount:0,totalMachines:0};de.count+=1,de.criticalCount+=Number(((G=g.summary)==null?void 0:G.CRITICAL)||0),de.totalMachines+=Number(((I=g.summary)==null?void 0:I.total)||0),T.set(U,de)}return[...T.values()].sort((g,U)=>g.key===Ei?1:U.key===Ei?-1:g.label.localeCompare(U.label,"pt-BR"))},[e]),Z=y.useMemo(()=>i==="ALL"?"ALL":X.some(T=>T.key===i)?i:"ALL",[i,X]),M=y.useMemo(()=>Z==="ALL"?e:e.filter(T=>Ii(T)===Z),[e,Z]),Y=y.useMemo(()=>{const T=Mm(v.trim());return T?M.filter(G=>Mm(`${le(G.name)} ${G.code||""} ${Vs(G)} ${Pm[G.unit_type]||G.unit_type||""}`).includes(T)):M},[M,v]),k=y.useMemo(()=>{if(!(Z==="ALL"&&!v.trim()&&X.length>1))return[{key:"FLAT",label:null,items:Y}];const G=new Map;for(const I of Y){const g=Ii(I);G.has(g)||G.set(g,{key:g,label:yc(g),items:[]}),G.get(g).items.push(I)}return[...G.values()].sort((I,g)=>I.key===Ei?1:g.key===Ei?-1:I.label.localeCompare(g.label,"pt-BR"))},[Y,Z,v,X.length]),$=y.useMemo(()=>k.flatMap(T=>T.items),[k]);y.useEffect(()=>{if(!f)return;const T=G=>{L.current&&!L.current.contains(G.target)&&m(!1)};return document.addEventListener("mousedown",T),()=>document.removeEventListener("mousedown",T)},[f]),y.useEffect(()=>{const T=G=>{var I,g;if((G.ctrlKey||G.metaKey)&&G.key.toLowerCase()==="k"){const U=String(((I=document.activeElement)==null?void 0:I.tagName)||"").toLowerCase();if(!!((g=document.activeElement)!=null&&g.closest('[role="dialog"]'))&&(U==="input"||U==="textarea"||U==="select"))return;G.preventDefault(),m(ue=>!ue)}else G.key==="Escape"&&f&&m(!1)};return window.addEventListener("keydown",T),()=>window.removeEventListener("keydown",T)},[f]),y.useEffect(()=>{if(f){const T=$.findIndex(G=>Number(G.id)===Number(o));P(T>=0?T:0),setTimeout(()=>{var G;return(G=J.current)==null?void 0:G.focus()},20)}else w("")},[f]),y.useEffect(()=>{P(0)},[Z,v]);const W=T=>{T&&(u&&u(T.id),m(!1))},H=T=>{if(M.length<=1)return;const G=M.findIndex(g=>Number(g.id)===Number(o)),I=G<0?0:(G+T+M.length)%M.length;u&&u(M[I].id)},ge=T=>{if(T.key==="ArrowDown")T.preventDefault(),$.length>0&&P(G=>(G+1)%$.length);else if(T.key==="ArrowUp")T.preventDefault(),$.length>0&&P(G=>(G-1+$.length)%$.length);else if(T.key==="Enter"){T.preventDefault();const G=$[q];G&&W(G)}else T.key==="Escape"&&(T.preventDefault(),m(!1))},ee=Z!=="ALL"?yc(Z):Vs(me)||"Todas",xe=le((me==null?void 0:me.name)||"Selecionar unidade"),A=Number(((dt=me==null?void 0:me.summary)==null?void 0:dt.total)||0),We=Number(((D=me==null?void 0:me.summary)==null?void 0:D.CRITICAL)||0)>0,we=Number(((Te=me==null?void 0:me.summary)==null?void 0:Te.OFFLINE_24H)||0)>0,Le=We?Mt.CRITICAL.accent:we?Mt.OFFLINE_24H.accent:null,ie=M.findIndex(T=>Number(T.id)===Number(o)),Oe=Z==="ALL"?"todas as unidades":`bairro ${yc(Z)}`;return r.jsxs(ov,{ref:L,"data-unit-picker":"root",children:[r.jsxs(sv,{type:"button","data-unit-picker":"trigger",$open:f,$hasFilter:Z!=="ALL",$dotColor:Le,"aria-haspopup":"listbox","aria-expanded":f,title:`Unidade ativa: ${xe} · ${ee} (${A} estações) — Clique ou pressione Ctrl+K para filtrar por bairro`,onClick:()=>m(T=>!T),children:[r.jsxs("span",{className:"p-bairro",children:[r.jsx(Gc,{size:12}),r.jsx("span",{children:ee})]}),r.jsx("span",{className:"p-sep","aria-hidden":"true"}),r.jsx("span",{className:"p-unit",children:xe}),r.jsx("span",{className:"p-cnt",children:A}),Le&&r.jsx("span",{className:"p-alert-dot","aria-hidden":"true"}),r.jsx("span",{className:"p-chev","aria-hidden":"true",children:r.jsx(Da,{size:13})})]}),M.length>1&&r.jsxs(iv,{"aria-label":"Alternar rapidamente entre unidades",children:[r.jsx(zm,{type:"button","data-unit-picker":"prev",onClick:()=>H(-1),title:`Unidade anterior em ${Oe} (${ie>=0?`${ie+1}/${M.length}`:M.length})`,"aria-label":`Unidade anterior em ${Oe}`,children:r.jsx(Uc,{size:13})}),r.jsx(zm,{type:"button","data-unit-picker":"next",onClick:()=>H(1),title:`Próxima unidade em ${Oe} (${ie>=0?`${ie+1}/${M.length}`:M.length})`,"aria-label":`Próxima unidade em ${Oe}`,children:r.jsx(bp,{size:13})})]}),f&&r.jsxs(av,{role:"dialog","aria-label":"Selecionar unidade de saúde por bairro","data-unit-picker":"popover",children:[r.jsxs(lv,{children:[r.jsx("span",{className:"s-ico","aria-hidden":"true",children:r.jsx(Va,{size:14})}),r.jsx("input",{ref:J,type:"text","data-unit-picker":"search",placeholder:"Buscar unidade, sigla ou bairro...","aria-label":"Buscar unidade, sigla ou bairro",value:v,onChange:T=>w(T.target.value),onKeyDown:ge}),v&&r.jsx(cv,{type:"button",onClick:()=>w(""),title:"Limpar busca","aria-label":"Limpar busca",children:r.jsx(Rr,{size:13})})]}),r.jsxs(dv,{role:"tablist","aria-label":"Filtrar unidades por bairro",children:[r.jsxs(Lm,{type:"button",role:"tab","aria-selected":Z==="ALL","data-neighborhood-chip":"ALL",$active:Z==="ALL",onClick:()=>l&&l("ALL"),children:[r.jsx("span",{children:"Todos"}),r.jsx("span",{className:"n-cnt",children:e.length})]}),X.map(T=>{const G=Z===T.key;return r.jsxs(Lm,{type:"button",role:"tab","aria-selected":G,"data-neighborhood-chip":T.key,$active:G,onClick:()=>l&&l(G?"ALL":T.key),title:`${T.label}: ${T.count} ${T.count===1?"unidade":"unidades"} (${T.totalMachines} PCs)`,children:[T.criticalCount>0&&r.jsx("span",{className:"n-dot","aria-hidden":"true"}),r.jsx("span",{children:T.label}),r.jsx("span",{className:"n-cnt",children:T.count})]},T.key)})]}),r.jsx(uv,{role:"listbox","aria-label":"Lista de unidades de saúde",children:$.length===0?r.jsxs(hv,{children:[r.jsx("span",{children:"Nenhuma unidade encontrada para esse filtro."}),r.jsx("button",{type:"button",onClick:()=>{w(""),l&&l("ALL")},children:"Mostrar todas as unidades"})]}):k.map(T=>r.jsxs(nn.Fragment,{children:[T.label&&r.jsxs(pv,{children:[r.jsxs("span",{className:"g-left",children:[r.jsx(Gc,{size:11}),r.jsx("span",{children:T.label})]}),r.jsxs("span",{className:"g-cnt",children:[T.items.length," ",T.items.length===1?"unidade":"unidades"]})]}),T.items.map(G=>{var Fe,zt,gt,Ut;const I=$.findIndex(Ke=>Number(Ke.id)===Number(G.id)),g=Number(G.id)===Number(o),U=I===q,de=le(G.name),ue=Vs(G),je=Pm[G.unit_type]||G.unit_type||"USF",Pe=Number(((Fe=G.summary)==null?void 0:Fe.total)||0),ae=Number(((zt=G.summary)==null?void 0:zt.CRITICAL)||0),fe=Number(((gt=G.summary)==null?void 0:gt.OFFLINE_24H)||0),He=Number(((Ut=G.summary)==null?void 0:Ut.pending_messages)||0);return r.jsxs(fv,{type:"button",role:"option","aria-selected":g,"data-unit-option":G.id,$selected:g,$highlighted:U,onMouseEnter:()=>P(I),onClick:()=>W(G),children:[r.jsxs("div",{className:"u-main",children:[r.jsx("div",{className:"u-title",children:r.jsx("span",{className:"u-name-txt",children:de})}),r.jsxs("div",{className:"u-sub",children:[r.jsx("span",{children:je}),G.code&&r.jsxs("span",{children:["· ",G.code]}),!T.label&&ue&&r.jsxs("span",{children:["· ",ue]})]})]}),r.jsxs("div",{className:"u-right",children:[ae>0&&r.jsxs("span",{className:"u-stat u-stat-crit",title:`${ae} em estado crítico`,children:["● ",ae]}),fe>0&&r.jsxs("span",{className:"u-stat u-stat-off24",title:`${fe} offline há mais de 24h`,children:[r.jsx(fs,{size:10}),fe]}),He>0&&r.jsxs("span",{className:"u-stat u-stat-msg",title:`${He} mensagem(ns) pendente(s)`,children:[r.jsx(Hs,{size:10}),He]}),r.jsxs("span",{className:"u-pcs",children:[Pe," ",Pe===1?"PC":"PCs"]}),r.jsx("span",{className:"u-check","aria-hidden":"true",children:g&&r.jsx(hr,{size:13,strokeWidth:2.4})})]})]},G.id)})]},T.key))}),r.jsxs(mv,{children:[r.jsxs("span",{children:[$.length," de ",e.length," ",e.length===1?"unidade":"unidades"," · ",X.length," ",X.length===1?"bairro":"bairros"]}),r.jsx("span",{children:"↑↓ navegar · Enter abrir · Esc"})]})]})]})}const xv=[{value:"USF",label:"USF — Unidade de Saúde da Família"},{value:"POLICLINICA",label:"Policlínica Municipal"},{value:"CAPS",label:"CAPS — Centro de Atenção Psicossocial"},{value:"UPA",label:"UPA — Unidade de Pronto Atendimento"},{value:"HOSPITAL",label:"Hospital Municipal"},{value:"CEO",label:"CEO — Centro de Especialidades"},{value:"SEDE",label:"Sede Administrativa / Central TI"}],Ku=[{value:"LOBBY",group:"CORP",label:"Recepção Empresarial",desc:"Balcão corporativo, sofá lounge e TV"},{value:"OPEN",group:"CORP",label:"Escritório Corporativo",desc:"Ilhas de trabalho, vidro e multifuncional"},{value:"EXEC",group:"CORP",label:"Gabinete / Diretoria",desc:"Mesa executiva em L, lounge e credenza"},{value:"MEET",group:"CORP",label:"Sala de Reuniões",desc:'Mesa de conferência, TV 75" e café'},{value:"TI",group:"CORP",label:"Sala Técnica / TI",desc:"Rack de servidores 42U e piso técnico"},{value:"REC",group:"CLINIC",label:"Recepção Clínica",desc:"Balcão em L, longarina e triagem"},{value:"CONS",group:"CLINIC",label:"Consultório",desc:"Maca clínica, pia e biombo"},{value:"FARM",group:"CLINIC",label:"Farmácia / Vacina",desc:"Estantes médicas e câmara fria"},{value:"ADM",group:"CLINIC",label:"Admin / Enfermagem",desc:"Coordenação e apoio assistencial"}],yv=[{value:1,label:"1º Andar (Térreo)"},{value:2,label:"2º Andar"},{value:3,label:"3º Andar"}];function Om(e,o="SETOR"){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9\s-]/g," ").trim().replace(/\s+/g,"-").replace(/-+/g,"-").slice(0,16)||o}function Fm(e,o=""){const i=String((e==null?void 0:e.room_theme)||"").trim().toUpperCase();if(["REC","CONS","FARM","ADM","TI","LOBBY","OPEN","EXEC","MEET"].includes(i))return i;const l=`${(e==null?void 0:e.code)||""} ${(e==null?void 0:e.name)||""}`.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();return l.includes("GABINET")||l.includes("DIRET")||l.includes("SECRET")?"EXEC":l.includes("REUNI")||l.includes("CONFER")||l.includes("AUDIT")?"MEET":l.includes("LOBBY")||l.includes("HALL")||l.includes("PROTOCOL")?"LOBBY":l.includes("TI")||l.includes("CPD")||(e==null?void 0:e.id)===8?"TI":String(o||"").toUpperCase()==="SEDE"?"OPEN":l.includes("REC")||l.includes("ACOLH")||(e==null?void 0:e.id)===1?"REC":l.includes("CONS")||l.includes("MED")||l.includes("PSI")||(e==null?void 0:e.id)===2?"CONS":l.includes("FAR")||l.includes("VAC")||l.includes("LAB")||(e==null?void 0:e.id)===3?"FARM":"ADM"}const bv=E.div`
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(36, 41, 37, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
`,vv=E.div`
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
`,wv=E.div`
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
`,Sv=E.button`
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
`,Dm=E.div`
  display: flex;
  gap: 6px;
  padding: 10px 20px 0;
  background: #f8faf8;
  border-bottom: 1px solid #e4e8e3;
  flex-wrap: wrap;
`,wi=E.button`
  padding: 7px 12px;
  border: 1px solid ${({$active:e,$danger:o})=>e?o?"#DC2626":"#52796B":"transparent"};
  border-bottom: none;
  border-radius: 6px 6px 0 0;
  background: ${({$active:e})=>e?"#FFFFFF":"transparent"};
  color: ${({$active:e,$danger:o})=>o?"#DC2626":e?"#242925":"#737B75"};
  font-size: 0.72rem;
  font-weight: 700;
  cursor: pointer;
  margin-bottom: -1px;

  &:hover {
    color: ${({$danger:e})=>e?"#B91C1C":"#242925"};
  }
`,jv=E.form`
  padding: 16px 20px 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 13px;
`,Si=E.div`
  display: grid;
  grid-template-columns: ${({$cols:e})=>e||"1fr"};
  gap: 10px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`,In=E.div`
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
`,Nv=E.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;

  @media (max-width: 540px) {
    grid-template-columns: repeat(2, 1fr);
  }
`,kv=E.button`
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
`,Yu=E.label`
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
`,_v=E.div`
  border: 1px solid #e4e8e3;
  border-radius: 7px;
  padding: 10px 12px;
  background: #f8faf8;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Ev=E.button`
  align-self: flex-start;
  background: none;
  border: none;
  padding: 0;
  color: #52796b;
  font-size: 0.7rem;
  font-weight: 700;
  cursor: pointer;
  text-decoration: underline;
`,Pa=E.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:e})=>e==="danger"?"rgba(220, 38, 38, 0.08)":"rgba(217, 119, 6, 0.1)"};
  border: 1px solid
    ${({$tone:e})=>e==="danger"?"rgba(220, 38, 38, 0.35)":"rgba(217, 119, 6, 0.35)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":"#92400E"};
`,Cv=E.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 6px;
  border-top: 1px solid #e4e8e3;
`,Bm=E.button`
  height: 36px;
  padding: 0 16px;
  border-radius: 7px;
  font-family: ${({theme:e})=>e.fonts.sans};
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid
    ${({$variant:e,theme:o})=>e==="primary"?o.colors.brandPrimary:e==="danger"?o.colors.status.CRITICAL:o.colors.borderStrong};
  background: ${({$variant:e,theme:o})=>e==="primary"?o.colors.brandPrimary:e==="danger"?o.colors.status.CRITICAL:o.colors.bgSurface};
  color: ${({$variant:e,theme:o})=>e==="primary"||e==="danger"?"#FFFFFF":o.colors.textPrimary};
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
`;function $v({isOpen:e,initialMode:o="CREATE_UNIT",units:i=[],activeUnit:l=null,targetSector:u=null,machines:f=[],onClose:m,onCreateUnit:v,onUpdateUnit:w,onDeleteUnit:q,onCreateSector:P,onUpdateSector:L,onDeleteSector:J,onApplyCorporateTemplate:me=null,onReorganizeUnitLayout:X=null,defaultFloorLevel:Z=1}){var nt;const[M,Y]=y.useState(o),[k,$]=y.useState(!1),[W,H]=y.useState(""),[ge,ee]=y.useState(""),[xe,A]=y.useState(""),[We,we]=y.useState(!1),[Le,ie]=y.useState("USF"),[Oe,dt]=y.useState(""),[D,Te]=y.useState(""),[T,G]=y.useState(!0),[I,g]=y.useState(""),U=y.useMemo(()=>{const Q=new Set(nv);for(const Ge of i){const xt=Vs(Ge);xt&&Q.add(xt)}return[...Q].sort((Ge,xt)=>Ge.localeCompare(xt,"pt-BR"))},[i]),[de,ue]=y.useState(""),[je,Pe]=y.useState(""),[ae,fe]=y.useState(!1),[He,Fe]=y.useState("CONS"),[zt,gt]=y.useState(1),[Ut,Ke]=y.useState(!0),[qe,Je]=y.useState(!0),[Ue,Yt]=y.useState(!1),[V,De]=y.useState(""),[Ye,$t]=y.useState(""),[tt,dn]=y.useState("9"),[ot,Lt]=y.useState("5"),[jt,Rn]=y.useState(""),un=y.useMemo(()=>qc(i.filter(Q=>Number(Q.id)!==Number(l==null?void 0:l.id)),Q=>Q.name),[i,l]),It=y.useMemo(()=>qc(((l==null?void 0:l.sectors)||[]).filter(Q=>Number(Q.id)!==Number(u==null?void 0:u.id)),Q=>Q.name),[l,u]),Dt=y.useMemo(()=>u?f.filter(Q=>Number(Q.sector_id)===Number(u.id)).length:0,[f,u]),An=Number(((nt=l==null?void 0:l.summary)==null?void 0:nt.total)??f.length??0),Gn=l==null?void 0:l.id,xn=u==null?void 0:u.id;if(y.useEffect(()=>{var Q,Ge;e&&(Y(o),H(""),$(!1),o==="CREATE_UNIT"?(ee(""),A(""),we(!1),ie("USF"),dt(""),Te(""),G(!0)):o==="EDIT_UNIT"&&l?(ee(le(l.name||"")),A(l.code||""),we(!0),ie(l.unit_type||"USF"),dt(Vs(l)),Te(le(l.address||""))):o==="DELETE_UNIT"?g((Q=un[0])!=null&&Q.id?String(un[0].id):""):o==="CREATE_SECTOR"?(ue(""),Pe(""),fe(!1),Fe((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),gt(Math.max(1,Number(Z||1))),Ke(!0),Je(!0),Yt(!1),De(""),$t(""),dn((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),Lt((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):o==="EDIT_SECTOR"&&u?(ue(le(u.name||"")),Pe(u.code||""),fe(!0),Fe(Fm(u,l==null?void 0:l.unit_type)),gt(Math.max(1,Number(u.floor_level||1))),Ke(!1),Yt(!1),De(String(u.bounds_x??0)),$t(String(u.bounds_z??0)),dn(String(u.width_3d??9)),Lt(String(u.depth_3d??5))):o==="DELETE_SECTOR"&&Rn((Ge=It[0])!=null&&Ge.id?String(It[0].id):""))},[e,o,Gn,xn]),!e)return null;const Ot=Q=>{var Ge,xt;H(""),Y(Q),Q==="CREATE_UNIT"?(ee(""),A(""),we(!1),ie("USF"),dt(""),Te(""),G(!0)):Q==="EDIT_UNIT"&&l?(ee(le(l.name||"")),A(l.code||""),we(!0),ie(l.unit_type||"USF"),dt(Vs(l)),Te(le(l.address||""))):Q==="DELETE_UNIT"?g((Ge=un[0])!=null&&Ge.id?String(un[0].id):""):Q==="CREATE_SECTOR"?(ue(""),Pe(""),fe(!1),Fe((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),gt(Math.max(1,Number(Z||1))),Ke(!0),Je(!0),Yt(!1),De(""),$t(""),dn((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),Lt((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):Q==="EDIT_SECTOR"&&u?(ue(le(u.name||"")),Pe(u.code||""),fe(!0),Fe(Fm(u,l==null?void 0:l.unit_type)),gt(Math.max(1,Number(u.floor_level||1))),Ke(!1),Yt(!1),De(String(u.bounds_x??0)),$t(String(u.bounds_z??0)),dn(String(u.width_3d??9)),Lt(String(u.depth_3d??5))):Q==="DELETE_SECTOR"&&Rn((xt=It[0])!=null&&xt.id?String(It[0].id):"")},qn=async Q=>{Q.preventDefault(),H(""),$(!0);try{M==="CREATE_UNIT"?await v({name:ge,code:xe,unit_type:Le,neighborhood:Oe,address:D,create_default_sectors:T,corporate_template:Le==="SEDE"?T:!1}):M==="EDIT_UNIT"&&l?await w(l.id,{name:ge,code:xe,unit_type:Le,neighborhood:Oe,address:D}):M==="DELETE_UNIT"&&l?await q(l.id,{target_unit_id:I?Number(I):void 0}):M==="CREATE_SECTOR"&&l?await P(l.id,{name:de,code:je,room_theme:He,floor_level:Number(zt||1),auto_size:qe,...qe?{}:{width_3d:Number(tt||9),depth_3d:Number(ot||5)},...Ut?{}:{bounds_x:V===""?void 0:Number(V),bounds_z:Ye===""?void 0:Number(Ye)}}):M==="EDIT_SECTOR"&&u?await L(u.id,{name:de,code:je,room_theme:He,floor_level:Number(zt||1),width_3d:Number(tt||9),depth_3d:Number(ot||5),bounds_x:V===""?void 0:Number(V),bounds_z:Ye===""?void 0:Number(Ye)}):M==="DELETE_SECTOR"&&u&&await J(u.id,{target_sector_id:jt?Number(jt):void 0}),m()}catch(Ge){H((Ge==null?void 0:Ge.message)||"Não foi possível concluir a operação.")}finally{$(!1)}},xr=M==="EDIT_SECTOR"||M==="DELETE_SECTOR",Pr={CREATE_UNIT:"Cadastrar Nova Unidade de Saúde",EDIT_UNIT:`Editar Unidade — ${le((l==null?void 0:l.name)||"")}`,DELETE_UNIT:`Excluir Unidade — ${le((l==null?void 0:l.name)||"")}`,CREATE_SECTOR:`Novo Setor em ${le((l==null?void 0:l.name)||"Unidade")}`,EDIT_SECTOR:`Editar Setor — ${le((u==null?void 0:u.name)||"")}`,DELETE_SECTOR:`Excluir Setor — ${le((u==null?void 0:u.name)||"")}`}[M];return r.jsx(bv,{onClick:()=>!k&&m(),children:r.jsxs(vv,{onClick:Q=>Q.stopPropagation(),role:"dialog","aria-modal":"true",children:[r.jsxs(wv,{children:[r.jsxs("div",{children:[r.jsxs("div",{className:"m-kicker",children:["ESTRUTURA DA REDE // ",l?le(l.code):"RMM"]}),r.jsx("div",{className:"m-title",children:Pr})]}),r.jsx(Sv,{type:"button",onClick:()=>!k&&m(),title:"Fechar",children:"✕"})]}),xr?r.jsxs(Dm,{children:[r.jsx(wi,{type:"button",$active:M==="EDIT_SECTOR",onClick:()=>Ot("EDIT_SECTOR"),children:"Editar Setor"}),r.jsx(wi,{type:"button",$danger:!0,$active:M==="DELETE_SECTOR",onClick:()=>Ot("DELETE_SECTOR"),children:"Excluir Setor"})]}):r.jsxs(Dm,{children:[r.jsx(wi,{type:"button",$active:M==="CREATE_UNIT",onClick:()=>Ot("CREATE_UNIT"),children:"+ Nova Unidade"}),l&&r.jsxs(r.Fragment,{children:[r.jsx(wi,{type:"button",$active:M==="CREATE_SECTOR",onClick:()=>Ot("CREATE_SECTOR"),children:"+ Novo Setor"}),r.jsx(wi,{type:"button",$active:M==="EDIT_UNIT",onClick:()=>Ot("EDIT_UNIT"),children:"Editar Unidade"}),r.jsx(wi,{type:"button",$danger:!0,$active:M==="DELETE_UNIT",onClick:()=>Ot("DELETE_UNIT"),children:"Excluir Unidade"})]})]}),r.jsxs(jv,{onSubmit:qn,children:[W&&r.jsx(Pa,{$tone:"danger",children:W}),(M==="CREATE_UNIT"||M==="EDIT_UNIT")&&r.jsxs(r.Fragment,{children:[r.jsxs(Si,{$cols:"2fr 1fr",children:[r.jsxs(In,{children:[r.jsx("label",{children:"Nome da Unidade de Saúde *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: USF Camela / UPA Ipojuca",value:ge,onChange:Q=>{const Ge=Q.target.value;ee(Ge),!We&&M==="CREATE_UNIT"&&A(Om(Ge,"UNI"))}})]}),r.jsxs(In,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única"})]}),r.jsx("input",{type:"text",placeholder:"Ex: USF-CAM",value:xe,onChange:Q=>{we(!0),A(Q.target.value.toUpperCase())}})]})]}),r.jsxs(Si,{$cols:"1fr 1fr",children:[r.jsxs(In,{children:[r.jsx("label",{children:"Tipo de Estabelecimento"}),r.jsx("select",{value:Le,onChange:Q=>ie(Q.target.value),children:xv.map(Q=>r.jsx("option",{value:Q.value,children:Q.label},Q.value))})]}),r.jsxs(In,{children:[r.jsxs("label",{children:["Bairro / Distrito",r.jsx("span",{className:"hint",children:"Filtro da navbar"})]}),r.jsx("input",{type:"text",list:"rmm-ipojuca-neighborhoods",placeholder:"Ex: Camela, Nossa Senhora do Ó...",value:Oe,onChange:Q=>dt(Q.target.value)}),r.jsx("datalist",{id:"rmm-ipojuca-neighborhoods",children:U.map(Q=>r.jsx("option",{value:Q},Q))})]})]}),r.jsxs(In,{children:[r.jsx("label",{children:"Endereço / Referência"}),r.jsx("input",{type:"text",placeholder:"Ex: Av. Principal, próximo à praça central",value:D,onChange:Q=>Te(Q.target.value)})]}),M==="CREATE_UNIT"&&r.jsxs(Yu,{children:[r.jsx("input",{type:"checkbox",checked:T,onChange:Q=>G(Q.target.checked)}),r.jsx("span",{children:Le==="SEDE"?"Gerar planta empresarial pronta (2 andares · 8 salas corporativas: Recepção, Regulação, Vigilância, TI, Gabinete, Reuniões, Financeiro e RH)":"Criar planta inicial com 4 setores padrão (Recepção, Consultório, Farmácia e Adm)"})]}),M==="EDIT_UNIT"&&l&&me&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(45, 106, 79, 0.25)",background:"rgba(45, 106, 79, 0.05)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Edifício Empresarial (2 andares):"})," configura esta unidade como"," ",r.jsx("code",{children:"SEDE"})," e adiciona salas corporativas no 1º e 2º andar preservando setores que já possuem PCs."]}),r.jsx("button",{type:"button",disabled:k,onClick:async()=>{$(!0),H("");try{await me(l.id),m()}catch(Q){H((Q==null?void 0:Q.message)||"Falha ao aplicar planta empresarial.")}finally{$(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #2D6A4F",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Aplicar planta 2 andares"})]}),M==="EDIT_UNIT"&&l&&(l.sectors||[]).length>=2&&X&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(51, 65, 85, 0.22)",background:"rgba(51, 65, 85, 0.04)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Balancear corredores da planta:"})," redistribui automaticamente as"," ",(l.sectors||[]).length," salas em corredores simétricos (com galeria de ligação em 1ª Pessoa), preservando todos os computadores e nomes."]}),r.jsx("button",{type:"button",disabled:k,"data-modal-reorganize":"true",onClick:async()=>{$(!0),H("");try{await X(l.id),m()}catch(Q){H((Q==null?void 0:Q.message)||"Falha ao reorganizar corredores da planta.")}finally{$(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #334155",background:"#FFFFFF",color:"#242925",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Reorganizar corredores"})]})]}),M==="DELETE_UNIT"&&l&&r.jsxs(r.Fragment,{children:[un.length===0?r.jsxs(Pa,{$tone:"danger",children:["Esta é a única unidade ativa no painel. Crie outra unidade antes de excluir"," ",r.jsx("strong",{children:le(l.name)}),"."]}):r.jsxs(Pa,{$tone:"warning",children:["A unidade ",r.jsx("strong",{children:le(l.name)})," possui"," ",r.jsxs("strong",{children:[(l.sectors||[]).length," setor(es)"]})," e"," ",r.jsxs("strong",{children:[An," computador(es)"]})," vinculados. Esta ação remove permanentemente a unidade e todos os seus setores."]}),un.length>0&&An>0&&r.jsxs(In,{children:[r.jsx("label",{children:"Realocar computadores existentes para qual unidade?"}),r.jsx("select",{value:I,onChange:Q=>g(Q.target.value),required:!0,children:un.map(Q=>r.jsxs("option",{value:Q.id,children:["[",Q.code,"] ",le(Q.name)]},Q.id))})]})]}),(M==="CREATE_SECTOR"||M==="EDIT_SECTOR")&&r.jsxs(r.Fragment,{children:[r.jsxs(Si,{$cols:"2fr 1fr",children:[r.jsxs(In,{children:[r.jsx("label",{children:"Nome do Setor *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: Sala de Vacina, Consultório 02, CPD",value:de,onChange:Q=>{const Ge=Q.target.value;ue(Ge),!ae&&M==="CREATE_SECTOR"&&Pe(Om(Ge,"SETOR"))}})]}),r.jsxs(In,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única na unidade"})]}),r.jsx("input",{type:"text",placeholder:"Ex: VAC-01",value:je,onChange:Q=>{fe(!0),Pe(Q.target.value.toUpperCase())}})]})]}),r.jsx(Si,{$cols:"1fr",children:r.jsxs(In,{children:[r.jsxs("label",{children:["Pavimento (Andar)",r.jsx("span",{className:"hint",children:"Permite prédios empresariais de 2+ andares"})]}),r.jsx("select",{value:zt,onChange:Q=>gt(Number(Q.target.value)),children:yv.map(Q=>r.jsx("option",{value:Q.value,children:Q.label},Q.value))})]})}),r.jsxs(In,{children:[r.jsxs("label",{children:["Estilo do Ambiente & Mobiliário 3D",r.jsx("span",{className:"hint",children:"Salas empresariais ou clínicas"})]}),r.jsx(Nv,{children:((l==null?void 0:l.unit_type)==="SEDE"?Ku:[...Ku.filter(Q=>Q.group==="CLINIC"),...Ku.filter(Q=>Q.group==="CORP")]).map(Q=>r.jsxs(kv,{type:"button",$selected:He===Q.value,onClick:()=>Fe(Q.value),children:[r.jsx("div",{className:"t-code",children:Q.value}),r.jsx("div",{className:"t-name",children:Q.label}),r.jsx("div",{className:"t-desc",children:Q.desc})]},Q.value))})]}),r.jsx(Ev,{type:"button",onClick:()=>Yt(Q=>!Q),children:Ue?"▾ Ocultar layout e medidas 3D":"▸ Layout e medidas 3D (Avançado)"}),Ue&&r.jsxs(_v,{children:[M==="CREATE_SECTOR"&&r.jsxs(Yu,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:Ut,onChange:Q=>Ke(Q.target.checked)}),r.jsx("span",{children:"Posicionar automaticamente no próximo espaço livre da planta (sem colisão)"})]}),M==="CREATE_SECTOR"&&r.jsxs(Yu,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:qe,onChange:Q=>Je(Q.target.checked)}),r.jsx("span",{children:"Tamanho automático — a sala assume a medida predominante da unidade e encaixa na malha existente"})]}),r.jsxs(Si,{$cols:"repeat(2, 1fr)",children:[r.jsxs(In,{children:[r.jsx("label",{children:"Largura da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"4",max:"24",value:tt,disabled:M==="CREATE_SECTOR"&&qe,onChange:Q=>dn(Q.target.value)})]}),r.jsxs(In,{children:[r.jsx("label",{children:"Profundidade da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"3.5",max:"16",value:ot,disabled:M==="CREATE_SECTOR"&&qe,onChange:Q=>Lt(Q.target.value)})]})]}),(!Ut||M==="EDIT_SECTOR")&&r.jsxs(Si,{$cols:"repeat(2, 1fr)",children:[r.jsxs(In,{children:[r.jsx("label",{children:"Posição X Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:V,placeholder:"-4.5, 4.5, 13.5...",onChange:Q=>De(Q.target.value)})]}),r.jsxs(In,{children:[r.jsx("label",{children:"Posição Z Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:Ye,placeholder:"-3.5 (Norte) ou 3.5 (Sul)",onChange:Q=>$t(Q.target.value)})]})]})]})]}),M==="DELETE_SECTOR"&&u&&r.jsxs(r.Fragment,{children:[It.length===0&&Dt>0?r.jsxs(Pa,{$tone:"danger",children:["O setor ",r.jsx("strong",{children:le(u.name)})," é o único setor desta unidade e contém ",r.jsxs("strong",{children:[Dt," computador(es)"]}),". Crie outro setor antes de excluí-lo para permitir a transferência."]}):r.jsxs(Pa,{$tone:"warning",children:["Confirma a exclusão do setor"," ",r.jsx("strong",{children:le(u.name)})," (",u.code,") da unidade ",r.jsx("strong",{children:le((l==null?void 0:l.name)||"")}),"?",Dt>0?` Os ${Dt} computador(es) alocados serão transferidos para o setor selecionado abaixo.`:" Este setor não possui computadores alocados."]}),It.length>0&&Dt>0&&r.jsxs(In,{children:[r.jsx("label",{children:"Transferir computadores deste setor para:"}),r.jsx("select",{value:jt,onChange:Q=>Rn(Q.target.value),required:!0,children:It.map(Q=>r.jsxs("option",{value:Q.id,children:["[",Q.code,"] ",le(Q.name)]},Q.id))})]})]}),r.jsxs(Cv,{children:[r.jsx(Bm,{type:"button",onClick:()=>!k&&m(),disabled:k,children:"Cancelar"}),r.jsx(Bm,{type:"submit",$variant:M==="DELETE_UNIT"||M==="DELETE_SECTOR"?"danger":"primary",disabled:k||M==="DELETE_UNIT"&&un.length===0||M==="DELETE_SECTOR"&&It.length===0&&Dt>0,children:k?"Processando...":M==="CREATE_UNIT"?"Criar Unidade":M==="EDIT_UNIT"?"Salvar Unidade":M==="DELETE_UNIT"?"Confirmar Exclusão da Unidade":M==="CREATE_SECTOR"?"Criar Setor 3D":M==="EDIT_SECTOR"?"Salvar Setor":"Confirmar Exclusão do Setor"})]})]})]})})}const bc=.38,Hm=.35,Ug=1.24,Iv=.18,Rv=3.25;function Ar(e){const o=Math.round(Number((e==null?void 0:e.floor_level)||1));return!Number.isFinite(o)||o<1?1:Math.min(5,o)}function Wg(e=1){return(Math.max(1,Math.round(Number(e||1))||1)-1)*Rv}function ji(e=[]){const o=new Set;for(const i of e)o.add(Ar(i));return o.size===0?[1]:Array.from(o).sort((i,l)=>i-l)}function Vg(e){const o=Number(e.bounds_x||0),i=Number(e.bounds_z||0),l=Number(e.width_3d||9),u=Number(e.depth_3d||5),f=l/2,m=u/2,v=Ar(e);return{id:Number(e.id),name:e.name||e.code||`Setor ${e.id}`,roomTheme:String(e.room_theme||"").trim().toUpperCase(),floorLevel:v,floorY:Wg(v),bx:o,bz:i,w:l,d:u,hw:f,hd:m,x0:o-f,x1:o+f,z0:i-m,z1:i+m}}function Ha(e,o,i,l){return Math.min(o,l)-Math.max(e,i)}function Qu(e,o,i=[]){const l=i.map(([m,v])=>[Math.max(e,m),Math.min(o,v)]).filter(([m,v])=>v-m>.04).sort((m,v)=>m[0]-v[0]),u=[];let f=e;for(const[m,v]of l)m-f>.04&&u.push([f,m]),f=Math.max(f,v);return o-f>.04&&u.push([f,o]),u}function Gg(e=[],o=1){var Y;if(!e.length)return{boxes:[],neighborsBySector:new Map,horizontalBands:[],transversalBands:[],corridorBands:[],doors:[],doorBySector:new Map,hasLayoutWarning:!1,layoutWarningReason:""};const i=e.map(Vg),l=((Y=i[0])==null?void 0:Y.floorLevel)||Number(o||1),u=new Map;for(const k of i){let $=!1,W=!1,H=!1,ge=!1;for(const ee of i)ee.id!==k.id&&(Ha(k.x0,k.x1,ee.x0,ee.x1)>Hm&&(Math.abs(ee.z1-k.z0)<bc&&($=!0),Math.abs(ee.z0-k.z1)<bc&&(W=!0)),Ha(k.z0,k.z1,ee.z0,ee.z1)>Hm&&(Math.abs(ee.x1-k.x0)<bc&&(H=!0),Math.abs(ee.x0-k.x1)<bc&&(ge=!0)));u.set(k.id,{north:$,south:W,west:H,east:ge})}const f=[...i].sort((k,$)=>k.bz-$.bz||k.bx-$.bx),m=[];for(const k of f){let $=m.find(W=>Math.abs(W.bz-k.bz)<.45);$||($={bz:k.bz,z0:k.z0,z1:k.z1,x0:k.x0,x1:k.x1,boxes:[]},m.push($)),$.boxes.push(k),$.z0=Math.min($.z0,k.z0),$.z1=Math.max($.z1,k.z1),$.x0=Math.min($.x0,k.x0),$.x1=Math.max($.x1,k.x1)}m.sort((k,$)=>k.z0-$.z0);const v=i.reduce((k,$)=>Math.min(k,$.x0),1/0),w=[];for(let k=0;k<m.length-1;k+=1){const $=m[k],W=m[k+1],H=W.z0-$.z1;H>=.8&&w.push({kind:"horizontal",x0:Math.min($.x0,W.x0),x1:Math.max($.x1,W.x1),z0:$.z1,z1:W.z0,width:H,isOpenNorthEdge:!1,isOpenSouthEdge:!1})}const q=w.length>0?Math.min(2.8,Math.max(1.8,w[0].width)):i.some(k=>k.w>=10)?2.2:2;if(m.length>=2)for(let k=0;k<m.length;k+=1){const $=m[k];if(w.some(ee=>Math.abs($.z0-ee.z1)<.55||Math.abs($.z1-ee.z0)<.55))continue;const H=k>0&&Math.abs($.z0-m[k-1].z1)<.55,ge=k<m.length-1&&Math.abs(m[k+1].z0-$.z1)<.55;H&&!ge?w.push({kind:"horizontal",x0:Math.min(v,$.x0),x1:$.x1,z0:$.z1,z1:$.z1+q,width:q,isOpenNorthEdge:!1,isOpenSouthEdge:!0}):ge&&!H&&w.push({kind:"horizontal",x0:Math.min(v,$.x0),x1:$.x1,z0:$.z0-q,z1:$.z0,width:q,isOpenNorthEdge:!0,isOpenSouthEdge:!1})}w.sort((k,$)=>k.z0-$.z0),w.forEach((k,$)=>{k.index=$,w.length===1?k.label=l>1?`Corredor ${l}º Andar`:"Corredor Central":k.label=l>1?`Corredor ${$+1} (${l}º Andar)`:`Corredor ${$+1}`});const P=i.some(k=>{const $=u.get(k.id);return($==null?void 0:$.north)&&($==null?void 0:$.south)}),L=[];if(w.length>=2||w.length>=1&&P){const k=Math.min(2.5,Math.max(2,q));for(const H of w)H.x0=Math.min(H.x0,v);let $=Math.min(...w.map(H=>H.z0)),W=Math.max(...w.map(H=>H.z1));if(P)for(const H of i){const ge=u.get(H.id);ge!=null&&ge.north&&(ge!=null&&ge.south)&&($=Math.min($,H.z0),W=Math.max(W,H.z1))}L.push({kind:"transversal",index:0,label:l>1?`Galeria de Circulação (${l}º Andar)`:"Galeria de Circulação",x0:v-k,x1:v,z0:$,z1:W,width:k})}const J=[...w,...L],me=[],X=new Map;for(const k of i){const $=u.get(k.id)||{north:!1,south:!1,west:!1};let W=null;for(const H of w)if(!(Ha(k.x0,k.x1,H.x0,H.x1)<.5)){if(!$.south){const ge=Math.abs(k.z1-H.z0);ge<.6&&(!W||ge<W.distance)&&(W={distance:ge,side:"north",wallSide:"south",x:(k.x0+k.x1)/2,z:k.z1,corridorIndex:H.index})}if(!$.north){const ge=Math.abs(k.z0-H.z1);ge<.6&&(!W||ge<W.distance)&&(W={distance:ge,side:"south",wallSide:"north",x:(k.x0+k.x1)/2,z:k.z0,corridorIndex:H.index})}}if(!W&&!$.west&&L.length>0){const H=L[0];Math.abs(k.x0-H.x1)<.6&&Ha(k.z0,k.z1,H.z0,H.z1)>Ug&&(W={distance:Math.abs(k.x0-H.x1),side:"east",wallSide:"west",x:k.x0,z:(k.z0+k.z1)/2,corridorIndex:-1})}if(W){const H={id:k.id,x:W.x,z:W.z,side:W.side,wallSide:W.wallSide,corridorIndex:W.corridorIndex};me.push(H),X.set(k.id,H)}}let Z=!1,M="";if(P)Z=!0,M="Há salas empilhadas sem corredor entre elas neste pavimento.";else if(i.length>=2&&me.length<i.length)Z=!0,M="Algumas salas estão sem acesso direto a um corredor.";else if(i.length>=4)for(const k of w){const $=me.filter(H=>H.corridorIndex===k.index&&H.wallSide==="south").length,W=me.filter(H=>H.corridorIndex===k.index&&H.wallSide==="north").length;if(Math.abs($-W)>=2){Z=!0,M="Os lados do corredor estão desbalanceados neste pavimento.";break}}return{boxes:i,neighborsBySector:u,horizontalBands:w,transversalBands:L,corridorBands:J,doors:me,doorBySector:X,hasLayoutWarning:Z,layoutWarningReason:M}}function Ww(e=[],o=null,i=null,l=1){const u=Math.max(1,Math.round(Number(l||1))||1),f=e.filter(A=>Ar(A)===u),m=f.length>0?f:e,v=Wg(u),w=Gg(m,u),{boxes:q,horizontalBands:P,transversalBands:L,corridorBands:J,doors:me,doorBySector:X}=w,Z=[],M=new Map,Y=Iv/2,k=Ug/2,$=(A,We,we,Le)=>{We-A>.04&&Le-we>.04&&Z.push({minX:A,maxX:We,minZ:we,maxZ:Le})};for(const A of q){const We=X.get(A.id)||null,we=(We==null?void 0:We.wallSide)||null,Le=we==="south",ie=we==="north",Oe=we==="west";if(ie){const I=We.x;$(A.x0,I-k,A.z0-Y,A.z0+Y),$(I+k,A.x1,A.z0-Y,A.z0+Y)}else $(A.x0,A.x1,A.z0-Y,A.z0+Y);if(Le){const I=We.x;$(A.x0,I-k,A.z1-Y,A.z1+Y),$(I+k,A.x1,A.z1-Y,A.z1+Y)}else $(A.x0,A.x1,A.z1-Y,A.z1+Y);if(Oe){const I=We.z;$(A.x0-Y,A.x0+Y,A.z0,I-k),$(A.x0-Y,A.x0+Y,I+k,A.z1)}else $(A.x0-Y,A.x0+Y,A.z0,A.z1);$(A.x1-Y,A.x1+Y,A.z0,A.z1);const dt=A.roomTheme==="MEET";let D=A.bx,Te=A.bz,T=A.bx,G=A.bz;Oe?(D=A.x0+Math.min(1.02,A.w*.2),Te=A.bz,T=A.bx+A.w*.25,G=A.bz):ie?(D=We?We.x:A.bx,Te=A.z0+Math.min(1.02,A.d*.22),T=dt?A.bx:D,G=A.bz+A.d*.28):(D=We?We.x:A.bx,Te=A.z1-Math.min(1.02,A.d*.22),T=dt?A.bx:D,G=A.bz-A.d*.28),M.set(A.id,{sectorId:A.id,name:A.name,floorLevel:A.floorLevel,floorY:A.floorY,doorWallSide:we,entry:[D,A.floorY+1.62,Te],lookAt:[T,A.floorY+1.32,G],box:A})}const W=L[0]||null;for(const A of P){!!W&&Math.abs(A.x0-W.x1)<.45&&Ha(A.z0,A.z1,W.z0,W.z1)>.6||$(A.x0-Y,A.x0+Y,A.z0,A.z1),$(A.x1-Y,A.x1+Y,A.z0,A.z1);const we=q.filter(ie=>Math.abs(ie.z1-A.z0)<.45).map(ie=>[ie.x0,ie.x1]);for(const[ie,Oe]of Qu(A.x0,A.x1,we))$(ie,Oe,A.z0-Y,A.z0+Y);const Le=q.filter(ie=>Math.abs(ie.z0-A.z1)<.45).map(ie=>[ie.x0,ie.x1]);for(const[ie,Oe]of Qu(A.x0,A.x1,Le))$(ie,Oe,A.z1-Y,A.z1+Y)}for(const A of L){$(A.x0-Y,A.x0+Y,A.z0,A.z1),$(A.x0,A.x1,A.z0-Y,A.z0+Y),$(A.x0,A.x1,A.z1-Y,A.z1+Y);const We=[...P.filter(we=>Math.abs(we.x0-A.x1)<.45).map(we=>[we.z0,we.z1]),...q.filter(we=>Math.abs(we.x0-A.x1)<.45).map(we=>[we.z0,we.z1])];for(const[we,Le]of Qu(A.z0,A.z1,We))$(A.x1-Y,A.x1+Y,we,Le)}let H=1/0,ge=-1/0,ee=1/0,xe=-1/0;for(const A of q)H=Math.min(H,A.x0),ge=Math.max(ge,A.x1),ee=Math.min(ee,A.z0),xe=Math.max(xe,A.z1);for(const A of J)H=Math.min(H,A.x0),ge=Math.max(ge,A.x1),ee=Math.min(ee,A.z0),xe=Math.max(xe,A.z1);return Number.isFinite(H)||(H=-9,ge=9,ee=-6,xe=6),{floorLevel:u,baseY:v,topology:w,horizontalBands:P,transversalBands:L,corridorBands:J,doors:me,wallColliders:Z,roomEntries:M,roomBoxes:q,walkBounds:{minX:H+.32,maxX:ge-.32,minZ:ee+.32,maxZ:xe-.32}}}function Vw(e,o,i=[],l=[],u=null){const f=u!=null?i.filter(m=>Ar(m)===Number(u)):i;for(const m of f){const v=Vg(m);if(e>=v.x0&&e<=v.x1&&o>=v.z0&&o<=v.z1)return{type:"SECTOR",sectorId:v.id,name:v.name,floorLevel:v.floorLevel}}for(const m of l)if(e>=m.x0&&e<=m.x1&&o>=m.z0&&o<=m.z1)return{type:"CORRIDOR",sectorId:null,name:m.label||(u&&Number(u)>1?`Corredor ${u}º Andar`:"Corredor Central"),floorLevel:Number(u||1)};return{type:"EXTERIOR",sectorId:null,name:"Área Externa",floorLevel:Number(u||1)}}const Av=ms(()=>hs(()=>import("./DigitalTwin3D-09YJIqg8.js"),__vite__mapDeps([0,1])).then(e=>({default:e.DigitalTwin3D}))),Tv=ms(()=>hs(()=>import("./ModelShowcase-z7rpE46t.js"),__vite__mapDeps([2,1]))),Pv=ms(()=>hs(()=>import("./InventoryView-AklGODm-.js"),__vite__mapDeps([3,4])).then(e=>({default:e.InventoryView}))),Mv=ms(()=>hs(()=>import("./MonitoringAuditView-zQf9L2O3.js"),__vite__mapDeps([5,6,7])).then(e=>({default:e.MonitoringAuditView}))),zv=ms(()=>hs(()=>import("./SettingsView-CpcnxLPD.js"),__vite__mapDeps([8,7])).then(e=>({default:e.SettingsView}))),Lv=ms(()=>hs(()=>import("./NetworkOverviewView-DSiMpryK.js"),__vite__mapDeps([9,4])).then(e=>({default:e.NetworkOverviewView}))),Ov=ms(()=>hs(()=>import("./AnalyticsDashboardView-D1EfulZe.js"),__vite__mapDeps([10,6])).then(e=>({default:e.AnalyticsDashboardView}))),Fv=ms(()=>hs(()=>import("./MessagesInboxView-Ct0Uj6dV.js"),[])),Xu={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão",DEMO:"Teste (Demo)"};function Oc(e){return String(e||"Operador").replace(/\s*\((Admin\s*N2|Suporte\s*N1|Tech\s*N1|Gest[aã]o|Viewer|Teste|Demo)\)\s*$/i,"").trim()}function Um(e){const o=Oc(e).split(/\s+/).filter(Boolean);return o.length===0?"TI":o.length===1?o[0].slice(0,2).toUpperCase():`${o[0][0]}${o[o.length-1][0]}`.toUpperCase()}const Dv=E.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 10;
  display: flex;
  flex-direction: column;
`,Bv=E.header`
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
`,Hv=E.nav`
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
`,Ds=E.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 8px;
  border-radius: 5px;
  border: 1px solid
    ${({$active:e,theme:o})=>e?o.colors.borderSubtle:"transparent"};
  background: ${({$active:e,theme:o})=>e?o.colors.bgSurface:"transparent"};
  box-shadow: ${({$active:e,theme:o})=>e?o.shadows.sm:"none"};
  color: ${({$active:e,theme:o})=>e?o.colors.brandPrimary:o.colors.textSecondary};
  font-size: 0.75rem;
  font-weight: ${({$active:e})=>e?700:500};
  cursor: pointer;
  white-space: nowrap;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    color: ${({$active:e,theme:o})=>e?o.colors.brandPrimary:o.colors.textPrimary};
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
`,Uv=E.main`
  pointer-events: auto;
  flex: 1;
  min-height: 0;
  overflow-y: ${({$lockScroll:e})=>e?"hidden":"auto"};
  overflow-x: hidden;
  background: ${({theme:e})=>e.colors.bgCanvas};

  @media (max-width: 767px) {
    padding-bottom: calc(58px + env(safe-area-inset-bottom, 0px));
  }
`,Wv=E.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,Wm=E.div`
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
`,vc=E.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({$color:e})=>e||"#2D6A4F"};
  display: inline-block;
  flex-shrink: 0;
`,Vv=E.nav`
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 6px;
`;E.div`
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
`;const Gv=E.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;

  @media (max-width: 560px) {
    display: none;
  }
`;E.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 10px;
  max-width: 210px;
  flex-shrink: 0;
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid
    ${({$active:e,theme:o})=>e?o.colors.borderStrong:"transparent"};
  background: ${({$active:e,theme:o})=>e?o.colors.bgSurfaceSubtle:"transparent"};
  color: ${({$active:e,theme:o})=>e?o.colors.textPrimary:o.colors.textSecondary};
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
    color: ${({$active:e,theme:o})=>e?o.colors.brandPrimary:o.colors.textMuted};
    background: ${({$active:e})=>e?"rgba(45, 106, 79, 0.1)":"rgba(30, 36, 32, 0.05)"};
    padding: 1px 6px;
    border-radius: 999px;
  }

  @media (max-width: 1360px) {
    max-width: 165px;
    padding: 0 8px;
  }
`;const Ju=E.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 32px;
  padding: ${({$iconOnly:e})=>e?"0 8px":"0 10px"};
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid
    ${({$accent:e,theme:o})=>e?"rgba(45, 106, 79, 0.26)":o.colors.borderSubtle};
  background: ${({$accent:e,theme:o})=>e?o.colors.brandPrimarySubtle:o.colors.bgSurface};
  color: ${({$accent:e,$danger:o,theme:i})=>o?i.colors.status.CRITICAL:e?i.colors.brandPrimary:i.colors.textSecondary};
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
    background: ${({$accent:e,$danger:o,theme:i})=>o?"rgba(200, 30, 30, 0.08)":e?"rgba(45, 106, 79, 0.16)":i.colors.bgSurfaceHover};
    border-color: ${({$danger:e,theme:o})=>e?"rgba(200, 30, 30, 0.35)":o.colors.borderStrong};
    color: ${({$danger:e,$accent:o,theme:i})=>e?i.colors.status.CRITICAL:o?i.colors.brandPrimaryHover:i.colors.textPrimary};
  }

  &:active:not(:disabled) {
    transform: scale(0.985);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,qv=E.div`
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
`,Kv=E.button`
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
`,Yv=E.div`
  position: fixed;
  inset: 0;
  z-index: 80;
  background: rgba(15, 23, 42, 0.36);
  backdrop-filter: blur(2px);
  display: flex;
  justify-content: flex-end;
  pointer-events: auto;
`,Qv=E.aside`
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
`,fr=E.button`
  width: 100%;
  min-height: 44px;
  padding: 0 12px;
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid
    ${({$active:e,$danger:o,theme:i})=>o?"rgba(200, 30, 30, 0.22)":e?"rgba(45, 106, 79, 0.3)":"transparent"};
  background: ${({$active:e,$danger:o,theme:i})=>o?"rgba(200, 30, 30, 0.05)":e?i.colors.brandPrimarySubtle:"transparent"};
  color: ${({$active:e,$danger:o,theme:i})=>o?i.colors.status.CRITICAL:e?i.colors.brandPrimary:i.colors.textPrimary};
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
`,Xv=E.nav`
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
`,Ma=E.button`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  min-height: 48px;
  border: none;
  background: transparent;
  color: ${({$active:e,theme:o})=>e?o.colors.brandPrimary:o.colors.textSecondary};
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
    background: ${({$active:e,theme:o})=>e?o.colors.brandPrimary:"transparent"};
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
`,Ro=E.span`
  width: 1px;
  height: 20px;
  background: ${({theme:e})=>e.colors.borderSubtle};
  display: inline-block;
  flex-shrink: 0;

  @media (max-width: 1023px) {
    display: none;
  }
`,Jv=E.div`
  position: relative;
  display: inline-flex;
  align-items: center;
`,Zv=E.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 3px 8px 3px 4px;
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid
    ${({$open:e,theme:o})=>e?o.colors.brandPrimary:o.colors.borderSubtle};
  background: ${({$open:e,theme:o})=>e?o.colors.bgSurface:o.colors.bgSurfaceSubtle};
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
`,ew=E.div`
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
`,wc=E.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 8px 10px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: ${({$danger:e,theme:o})=>e?o.colors.status.CRITICAL:o.colors.textPrimary};
  font-size: 0.78rem;
  font-weight: 600;
  text-align: left;
  cursor: pointer;

  &:hover {
    background: ${({$danger:e,theme:o})=>e?"rgba(200, 30, 30, 0.08)":o.colors.bgSurfaceSubtle};
  }
`,tw=E.button`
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
`,nw=E.div`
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
`,rw=E.div`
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
`,ow=E.button`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 10px;
  border: none;
  border-radius: 7px;
  background: ${({$active:e,theme:o})=>e?o.colors.brandPrimarySubtle:"transparent"};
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
`,sw=E.div`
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
`,iw=E.div`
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
`,aw=E.div`
  display: none;

  @media (max-width: 1023px) {
    display: block;
    position: fixed;
    inset: 52px 0 0 0;
    z-index: 53;
    background: rgba(15, 23, 42, 0.28);
    pointer-events: auto;
  }
`,lw=E.div`
  display: none;

  @media (max-width: 1023px) {
    display: block;
    position: fixed;
    inset: 52px 0 0 0;
    background: rgba(15, 23, 42, 0.24);
    z-index: 55;
  }
`,cw=E.div`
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
`,dw=E.button`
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
`,uw=E.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  pointer-events: none;
  flex-shrink: 0;
`,pw=E.div`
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
`,fw=E.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 24px;
  padding: 0 7px;
  border-radius: 5px;
  border: 1px solid
    ${({$active:e,$tone:o})=>e?o||"rgba(45, 106, 79, 0.44)":"transparent"};
  background: ${({$active:e,$activeBg:o})=>e?o||"rgba(45, 106, 79, 0.09)":"transparent"};
  color: ${({$active:e,$tone:o,theme:i})=>e?o||i.colors.textPrimary:i.colors.textSecondary};
  opacity: ${({$zero:e,$active:o})=>e&&!o?.46:1};
  font-size: 0.7rem;
  font-weight: ${({$active:e})=>e?700:500};
  cursor: pointer;
  white-space: nowrap;
  transition: background 140ms ease, color 140ms ease, border-color 140ms ease, opacity 140ms ease;

  &:hover {
    opacity: 1;
    background: ${({$active:e,$activeBg:o,theme:i})=>e?o||"rgba(45, 106, 79, 0.14)":i.colors.bgSurfaceHover};
    color: ${({$tone:e,theme:o})=>e||o.colors.textPrimary};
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
    color: ${({$active:e,$tone:o,theme:i})=>e?o||i.colors.textPrimary:i.colors.textSecondary};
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
`,hw=E.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px solid rgba(30, 36, 32, 0.07);
`,Zu=E.button`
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
`,Vm=E.div`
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
`,cn=E.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 10px;
  border-radius: 6px;
  border: 1px solid
    ${({$active:e,theme:o})=>e?o.colors.borderStrong:"transparent"};
  background: ${({$active:e,theme:o})=>e?o.colors.bgSurfaceSubtle:"transparent"};
  color: ${({$active:e,theme:o})=>e?o.colors.textPrimary:o.colors.textSecondary};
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
`,mw=E.div`
  flex: 1;
  min-height: 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  pointer-events: none;
  overflow: hidden;
`,gw=E.button`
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
`,xw=E.aside`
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
`,ep=E.section`
  padding: 14px 16px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};

  &:last-child {
    border-bottom: none;
  }
`,tp=E.div`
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
`,yw=E.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
`,Sc=E.div`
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
`,np=E.button`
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
`,jc=E.button`
  width: 24px;
  height: 24px;
  border-radius: 5px;
  border: 1px solid transparent;
  background: transparent;
  color: ${({$danger:e,theme:o})=>e?o.colors.status.CRITICAL:o.colors.textSecondary};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    background: ${({$danger:e,theme:o})=>e?"rgba(200, 30, 30, 0.08)":o.colors.bgSurfaceHover};
    color: ${({$danger:e,theme:o})=>e?o.colors.status.CRITICAL:o.colors.textPrimary};
  }
`,bw=E.div`
  display: flex;
  flex-direction: column;
`,vw=E.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding: 8px 8px 8px 10px;
  border-bottom: 1px solid rgba(30, 36, 32, 0.06);
  border-radius: 6px;
  background: ${({$selected:e,theme:o})=>e?o.colors.brandPrimarySubtle:"transparent"};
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
    background: ${({$selected:e,theme:o})=>e?o.colors.brandPrimary:"transparent"};
  }

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: ${({$selected:e,theme:o})=>e?"rgba(45, 106, 79, 0.13)":o.colors.bgSurfaceSubtle};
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
`,ww=E.button`
  width: 100%;
  text-align: left;
  padding: 8px 10px;
  border: none;
  border-left: 2.5px solid
    ${({$severity:e,theme:o})=>e==="CRITICAL"?o.colors.status.CRITICAL:o.colors.status.WARNING};
  border-radius: 0 6px 6px 0;
  background: ${({$severity:e})=>e==="CRITICAL"?"rgba(200, 30, 30, 0.05)":"rgba(180, 83, 9, 0.05)"};
  margin-bottom: 6px;
  cursor: ${({$clickable:e})=>e?"pointer":"default"};
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:last-child {
    margin-bottom: 0;
  }

  &:hover {
    background: ${({$severity:e,$clickable:o})=>o?e==="CRITICAL"?"rgba(200, 30, 30, 0.09)":"rgba(180, 83, 9, 0.09)":void 0};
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
    color: ${({$severity:e,theme:o})=>e==="CRITICAL"?o.colors.status.CRITICAL:o.colors.status.WARNING};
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
`,Gm=E.p`
  font-size: 0.76rem;
  color: ${({theme:e})=>e.colors.textSecondary};
  line-height: 1.45;
`,Sw=E.div`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;
`,jw=E.button`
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
  border-bottom: ${({$collapsed:e,theme:o})=>e?`1px solid ${o.colors.borderSubtle}`:"1px solid transparent"};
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
`,Nw=E.footer`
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
`,kw=E.div`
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
`,_w=E.button`
  min-width: 188px;
  flex-shrink: 0;
  padding: 9px 12px;
  background: ${({$selected:e,$inact:o})=>e?"#F1F7F4":o?"#FFFDF5":"#FFFFFF"};
  border: 1px solid
    ${({$selected:e,$inact:o,theme:i})=>e?i.colors.brandPrimary:o?"rgba(180, 83, 9, 0.45)":i.colors.borderSubtle};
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
    color: ${({$prnOk:e,theme:o})=>e?o.colors.brandPrimary:o.colors.status.CRITICAL};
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
`;E.div`
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`;E.div`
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
`;E.button`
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
`;E.button`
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
`;const wp=E.div`
  position: fixed;
  inset: 0;
  background: ${({theme:e})=>e.colors.bgCanvas};
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,Ew=E.aside`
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
`,qm=86400;function rp(e,o){if(!e)return{isInactive24h:!1,mode:null,seconds:0};const i=e.health_status==="OFFLINE",l=e.last_seen_at?Math.max(0,Math.floor((o-new Date(e.last_seen_at).getTime())/1e3)):0,u=Math.max(0,Math.floor(Number(e.idle_seconds||0)));return i&&l>=qm?{isInactive24h:!0,mode:"OFFLINE",seconds:l}:!i&&u>=qm?{isInactive24h:!0,mode:"IDLE",seconds:u}:{isInactive24h:!1,mode:null,seconds:i?l:u}}function Ni(e){const o=Math.max(0,Math.floor(Number(e||0)));if(o<60)return`${o}s`;const i=Math.floor(o/60);if(i<60)return`${i}m`;const l=Math.floor(i/60);return l<24?`${l}h ${i%60}m`:`${Math.floor(l/24)}d ${l%24}h`}const Sp="rmm.authToken";function Km(){try{return window.sessionStorage.getItem(Sp)||null}catch{return null}}function op(e){try{e?window.sessionStorage.setItem(Sp,e):window.sessionStorage.removeItem(Sp)}catch{}}function Cw(){const e=y.useMemo(()=>{const o=new URLSearchParams(window.location.search);return o.get("showcase")!=="1"?null:{angle:o.get("angle")||"iso"}},[]);return e?r.jsxs($c,{theme:ce,children:[r.jsx(Ic,{}),r.jsx(y.Suspense,{fallback:r.jsx(wp,{children:"Carregando cena de homologação 3D..."}),children:r.jsx(Tv,{angle:e.angle})})]}):r.jsx($w,{})}function $w(){var cl,Ki,Yi,Vo,Go,dl,_s,ul,Qi,Zs,ei,Xi,Ji,Zi,pl,fl,hl,ml,gl,On,qo,ea,ta,na,ra,ti,xl,yl;const[e,o]=y.useState({token:null,user:null,checking:!0}),[i,l]=y.useState(""),[u,f]=y.useState(!1),[m,v]=y.useState(!1),[w,q]=y.useState(""),[P,L]=y.useState(0),J=y.useRef(null),me=y.useRef(null),[X,Z]=y.useState([]),[M,Y]=y.useState(1),[k,$]=y.useState([]),[W,H]=y.useState("ANALYTICS"),[ge,ee]=y.useState(null),[xe,A]=y.useState(null),[We,we]=y.useState(null),[Le,ie]=y.useState(null),[Oe,dt]=y.useState(null),[D,Te]=y.useState(null),[T,G]=y.useState(null),[I,g]=y.useState(null),[U,de]=y.useState(null),[ue,je]=y.useState(null),[Pe,ae]=y.useState([]),[fe,He]=y.useState([]),[Fe,zt]=y.useState([]),[gt,Ut]=y.useState(!1),[Ke,qe]=y.useState("ISO"),[Je,Ue]=y.useState("ALL"),[Yt,V]=y.useState(0),De=y.useRef(Ke);De.current=Ke;const[Ye,$t]=y.useState(()=>{var p;try{const S=window.localStorage.getItem("rmm.twinQuality");if(S==="FAST"||S==="BALANCED"||S==="HIGH")return S;const x=Number(((p=window.navigator)==null?void 0:p.hardwareConcurrency)||8);return x<=2?"FAST":x<=4?"BALANCED":"HIGH"}catch{return"BALANCED"}}),[tt,dn]=y.useState(()=>{try{return window.localStorage.getItem("pulso_rmm_map_label_mode")==="HOST"?"HOST":"USER"}catch{return"USER"}}),ot=y.useCallback(p=>{const S=p==="HOST"?"HOST":"USER";dn(S);try{window.localStorage.setItem("pulso_rmm_map_label_mode",S)}catch{}},[]),[Lt,jt]=y.useState("ALL"),[Rn,un]=y.useState(null),[It,Dt]=y.useState(0),[An,Gn]=y.useState(0),[xn,Ot]=y.useState([]),[qn,xr]=y.useState([]),[Pr,nt]=y.useState(0),[Q,Ge]=y.useState(0),[xt,Ks]=y.useState(0),[tr,ro]=y.useState(0),[yr,oo]=y.useState(0),[Mr,br]=y.useState(null),[zr,so]=y.useState(null),[nr,Nt]=y.useState(null),[kt,Kn]=y.useState(null),[Lr,Yn]=y.useState(null),[jn,Qn]=y.useState([]),Or=y.useRef(0),[st,vr]=y.useState(null),[K,Ys]=y.useState({latestId:0,ids:[]}),[io,Mo]=y.useState(null),[gs,rn]=y.useState("TARIFF"),[ao,Fr]=y.useState({}),[pt,Xn]=y.useState(null),[lo,wr]=y.useState(null),[Dr,Nn]=y.useState(null),[zo,Br]=y.useState(null),[pn,xs]=y.useState(null),[Wt,ft]=y.useState(!1),[Lo,Oo]=y.useState(()=>{try{return window.innerWidth>1023}catch{return!0}}),[Sr,co]=y.useState(()=>{try{const p=window.localStorage.getItem("rmm.topControlsCollapsed");return p==="0"||p==="1"?p==="1":window.innerWidth<=767}catch{return!1}}),[kn,Fo]=y.useState(""),[rr,Li]=y.useState(()=>{try{const p=window.localStorage.getItem("rmm.dockCollapsed");return p==="0"||p==="1"?p==="1":window.innerWidth<=1023||window.innerHeight<=640}catch{return!1}}),[Hr,jr]=y.useState(()=>{try{const p=window.localStorage.getItem("rmm.leftRailCollapsed");return p==="0"||p==="1"?p==="1":window.innerWidth<=1366}catch{return!1}}),Ur=y.useRef(M),Qt=y.useRef(I),ys=y.useRef(null),Wr=y.useRef(((cl=e.user)==null?void 0:cl.role)||null);y.useEffect(()=>{var p;Wr.current=((p=e.user)==null?void 0:p.role)||null},[(Ki=e.user)==null?void 0:Ki.role]),y.useEffect(()=>{Ur.current=M},[M]),y.useEffect(()=>{Qt.current=I},[I]),y.useEffect(()=>{var p;ys.current=(p=ue==null?void 0:ue.machine)!=null&&p.id?Number(ue.machine.id):null},[(Yi=ue==null?void 0:ue.machine)==null?void 0:Yi.id]);const[Ze,Vr]=y.useState(()=>{try{return window.localStorage.getItem("rmm.neighborhoodFilter")||"ALL"}catch{return"ALL"}});y.useEffect(()=>{try{window.localStorage.setItem("rmm.neighborhoodFilter",Ze||"ALL")}catch{}},[Ze]),y.useEffect(()=>{try{window.localStorage.setItem("rmm.dockCollapsed",rr?"1":"0")}catch{}},[rr]),y.useEffect(()=>{try{window.localStorage.setItem("rmm.topControlsCollapsed",Sr?"1":"0")}catch{}},[Sr]),y.useEffect(()=>{try{window.localStorage.setItem("rmm.leftRailCollapsed",Hr?"1":"0")}catch{}},[Hr]);const[Tn,Do]=y.useState(Date.now()),[bs,vs]=y.useState(()=>Date.now()),[uo,Bo]=y.useState({furniture:!0,labels:!0}),[Xt,Pn]=y.useState({isOpen:!1,mode:"CREATE_UNIT",targetSector:null}),on=y.useCallback((p="")=>{const S=Km();S&&_e.logout(S),op(null),o({token:null,user:null,checking:!1}),Ut(!1),Z([]),$([]),H("ANALYTICS"),je(null),ae([]),zt([]),l(p)},[]),yn=y.useCallback(async()=>{if(e.token)try{await _e.downloadAgentInstaller(e.token)}catch(p){(p==null?void 0:p.status)===401&&on("Sua sessão expirou. Faça login novamente.")}},[e.token,on]),j=y.useCallback(async(p,S)=>{const x=await _e.login(p,S);return op(x.token),l(""),H("ANALYTICS"),o({token:x.token,user:x.user,checking:!1}),x},[]);y.useEffect(()=>{const p=Km();if(!p){o({token:null,user:null,checking:!1});return}_e.getMe(p).then(S=>{o({token:p,user:S.user,checking:!1})}).catch(()=>{op(null),o({token:null,user:null,checking:!1})})},[]);const B=((Vo=e.user)==null?void 0:Vo.role)==="ADMIN_N2"||((Go=e.user)==null?void 0:Go.role)==="TECH_N1",re=(p,S=null)=>{Pn({isOpen:!0,mode:p,targetSector:S})},Re=()=>{Pn(p=>({...p,isOpen:!1}))};y.useEffect(()=>{const p=setInterval(()=>Do(Date.now()),1e3),S=setInterval(()=>vs(Date.now()),3e4);return()=>{clearInterval(p),clearInterval(S)}},[]);const Ve=p=>{Bo(S=>({...S,[p]:!S[p]}))},$e=y.useRef(null),he=y.useRef(0),Qe=y.useRef(0),_t=y.useCallback(p=>{p&&($e.current&&clearTimeout($e.current),$e.current=setTimeout(()=>{$e.current=null,_e.getUnits(p).then(S=>Z(S.units||[])).catch(()=>{})},2500))},[]),Ne=y.useCallback(async(p,S,x,{forceHeavy:_=!1}={})=>{try{const O=_||Date.now()-Qe.current>=6e4,[ye,ve,Jt,At,Et,yo,bo,Ko]=await Promise.all([_e.getUnits(p),_e.getMachines(p),O?_e.getTaskCatalog(p):Promise.resolve(null),_e.getAlerts(p),_e.getNetworkDevices(p).catch(()=>({devices:[],open_alerts:[]})),O?_e.getEnergyOverview(p,{days:30}).catch(()=>null):Promise.resolve(null),O?_e.getHealthThresholds(p).catch(()=>null):Promise.resolve(null),Wr.current==="ADMIN_N2"?_e.getInventoryChanges(p,{category:"HARDWARE",limit:200}).catch(()=>null):Promise.resolve(null)]);O&&(Qe.current=Date.now());const bl=ve.machines||[];if(Z(ye.units||[]),$(bl),Jt!=null&&Jt.tasks&&He(Jt.tasks),zt(At.alerts||[]),Ot(Et.devices||[]),xr(Et.open_alerts||[]),Ko){const vo=(Ko.changes||[]).map(ir=>Number(ir.id||0)).filter(ir=>ir>0),Es=Math.max(Number(Ko.latest_hardware_change_id||0),vo.length>0?Math.max(...vo):0);Ys({latestId:Es,ids:vo})}if(bo!=null&&bo.thresholds&&Mo(bo.thresholds),yo!=null&&yo.by_unit){const vo={};for(const Es of yo.by_unit)vo[Number(Es.unit_id)]=Es;Fr(vo)}}catch(O){if((O==null?void 0:O.status)===401){on("Sua sessão expirou. Faça login novamente.");return}throw O}},[on]);y.useEffect(()=>{e.token&&_e.getAgentVersionInfo().then(p=>ee(p)).catch(()=>{})},[e.token]),y.useEffect(()=>{if(!e.token)return;const p=e.token,S=n1(p,{onConnect:()=>Ut(!0),onDisconnect:()=>Ut(!1),onMachineUpdated:x=>{const _=Number(Ur.current),O=Number(x.unit_id),ye=_>0&&O===_;$(ve=>ve.some(At=>At.id===x.id)?ve.map(At=>At.id===x.id?x:At):[...ve,x]),Number(x.is_revoked)===1&&Number(Qt.current)===Number(x.id)&&(g(null),Oo(!1)),je(ve=>!ve||!ve.machine?ve:ve.machine.id===x.id?!ye||Number(x.is_revoked)===1?null:{...ve,machine:x}:ve),_t(p)},onMachineDeleted:({id:x})=>{$(_=>_.filter(O=>O.id!==Number(x))),je(_=>{var O;return((O=_==null?void 0:_.machine)==null?void 0:O.id)===Number(x)?null:_}),_t(p)},onMachineSoftwareUpdated:x=>{if(ro(_=>_+1),x!=null&&x.machine_id){const _=Number(x.machine_id);$(O=>O.map(ye=>Number(ye.id)===_?{...ye,software_count:typeof x.software_count=="number"?x.software_count:ye.software_count,software_updated_at:x.software_updated_at||ye.software_updated_at}:ye)),je(O=>O!=null&&O.machine&&Number(O.machine.id)===_?{...O,machine:{...O.machine,software_count:typeof x.software_count=="number"?x.software_count:O.machine.software_count,software_updated_at:x.software_updated_at||O.machine.software_updated_at}}:O)}},onAlertTriggered:x=>{zt(_=>[x,..._.filter(O=>O.id!==x.id).slice(0,99)])},onTaskUpdated:x=>{x&&G({event:x,nonce:Date.now()});const _=Qt.current;x&&x.machine_id&&je(O=>{var At;if(!O||Number((At=O.machine)==null?void 0:At.id)!==Number(x.machine_id))return O;const ye=O.tasks||[],Jt=ye.some(Et=>Et.task_id===x.task_id)?ye.map(Et=>Et.task_id===x.task_id?x:Et):[x,...ye];return{...O,tasks:Jt}}),x!=null&&x.machine_id&&Number(x.machine_id)===Number(_)&&_e.getMachineDiagnostics(p,x.machine_id).then(O=>{Number(Qt.current)===Number(x.machine_id)&&je(O)}).catch(()=>{})},onAgentMessage:x=>{if(!x||!x.machine_id)return;const _=Number(x.machine_id);ie({event:x,nonce:Date.now()}),$(ye=>ye.map(ve=>Number(ve.id)!==_?ve:x.direction==="CLIENT_TO_SERVER"?{...ve,pending_messages_count:Math.max(0,Number(ve.pending_messages_count||0))+1,last_client_message_at:x.created_at||new Date().toISOString(),last_client_message_id:x.id||ve.last_client_message_id||null}:x.direction==="SERVER_TO_CLIENT"?{...ve,pending_messages_count:0}:ve)),je(ye=>!(ye!=null&&ye.machine)||Number(ye.machine.id)!==_?ye:x.direction==="CLIENT_TO_SERVER"?{...ye,machine:{...ye.machine,pending_messages_count:Math.max(0,Number(ye.machine.pending_messages_count||0))+1,last_client_message_at:x.created_at||new Date().toISOString(),last_client_message_id:x.id||ye.machine.last_client_message_id||null}}:x.direction==="SERVER_TO_CLIENT"?{...ye,machine:{...ye.machine,pending_messages_count:0}}:ye),_e.getUnits(p).then(ye=>Z(ye.units||[])).catch(()=>{});const O=Number(Qt.current||ys.current||0);!O||_!==O||ae(ye=>x.id!==void 0&&ye.some(ve=>ve.id===x.id)?ye:[...ye,x])},onAgentMessagesAck:x=>{if(!x||!x.machine_id)return;const _=Number(x.machine_id);dt({event:x,nonce:Date.now()}),$(O=>O.map(ye=>Number(ye.id)===_?{...ye,pending_messages_count:0}:ye)),je(O=>O!=null&&O.machine&&Number(O.machine.id)===_?{...O,machine:{...O.machine,pending_messages_count:0}}:O),_e.getUnits(p).then(O=>Z(O.units||[])).catch(()=>{})},onAgentMessagesDelivered:x=>{if(!x||!x.machine_id)return;const _=Number(x.machine_id);if(Te({event:x,nonce:Date.now()}),Number(Qt.current)===_&&Array.isArray(x.message_ids)){const O=new Set(x.message_ids.map(ye=>Number(ye)));ae(ye=>ye.map(ve=>O.has(Number(ve.id))?{...ve,delivered_to_agent:1}:ve))}},onUnitsUpdated:x=>{Array.isArray(x==null?void 0:x.units)&&Z(x.units)},onAuditCreated:x=>{x&&x.id&&A(x)},onPoliciesUpdated:()=>{Dt(x=>x+1)},onPolicyMachineSynced:()=>{Dt(x=>x+1)},onRemoteConfigUpdated:()=>{Gn(x=>x+1)},onRemoteSessionUpdated:()=>{Gn(x=>x+1)},onRemoteMachineUpdated:()=>{Gn(x=>x+1)},onNetworkDeviceUpdated:x=>{if(nt(_=>_+1),(x==null?void 0:x.action)==="deleted"&&x.device_id){Ot(_=>_.filter(O=>Number(O.id)!==Number(x.device_id)));return}x!=null&&x.device&&Ot(_=>_.some(ye=>Number(ye.id)===Number(x.device.id))?_.map(ye=>Number(ye.id)===Number(x.device.id)?x.device:ye):[x.device,..._])},onNetworkDiscoveryCompleted:x=>{Xn({...x,nonce:Date.now()})},onNetworkAlert:x=>{nt(_=>_+1),x!=null&&x.alert&&xr(_=>{const O=Number(x.alert.id);return x.action==="resolved"?_.filter(ve=>Number(ve.id)!==O):_.some(ve=>Number(ve.id)===O)?_.map(ve=>Number(ve.id)===O?x.alert:ve):[x.alert,..._]})},onNetworkProbeUpdated:()=>{nt(x=>x+1)},onNetworkPrintUpdated:()=>{nt(x=>x+1)},onEnergyUpdated:()=>{Ge(x=>x+1),_e.getEnergyOverview(p,{days:30}).then(x=>{if(x!=null&&x.by_unit){const _={};for(const O of x.by_unit)_[Number(O.unit_id)]=O;Fr(_)}}).catch(()=>{})},onPowerSchedulesUpdated:()=>{Ks(x=>x+1)},onHealthThresholdsUpdated:x=>{x&&Mo(x),_e.getUnits(p).then(_=>Z(_.units||[])).catch(()=>{}),_e.getMachines(p).then(_=>$(_.machines||[])).catch(()=>{})},onHardwareChanged:x=>{oo(O=>O+1);const _=Array.isArray(x==null?void 0:x.changes)?x.changes.map(O=>Number(O.id||0)).filter(O=>O>0):[];_.length>0&&Ys(O=>{const ye=Array.from(new Set([..._,...O.ids||[]])).slice(0,200);return{latestId:Math.max(Number(O.latestId||0),..._),ids:ye}}),Wr.current==="ADMIN_N2"&&x&&vr(x)}});return()=>{$e.current&&(clearTimeout($e.current),$e.current=null),S.close()}},[e.token,_t]),y.useEffect(()=>{if(!e.token)return;Qe.current=0,Ne(e.token,Ur.current,Qt.current,{forceHeavy:!0}).catch(()=>{});const p=setInterval(()=>{typeof document<"u"&&document.hidden||Ne(e.token,Ur.current,Qt.current).catch(()=>{})},3e4);return()=>clearInterval(p)},[e.token,Ne]),y.useEffect(()=>{X.length>0&&!X.some(p=>p.id===Number(M))&&(Y(X[0].id),de(null),g(null),je(null))},[X,M]);const Rt=y.useMemo(()=>k.filter(p=>!Number(p.is_revoked)),[k]),at=y.useMemo(()=>Rt.filter(p=>Number(p.unit_id)===Number(M)),[Rt,M]),bt=y.useMemo(()=>xn.filter(p=>Number(p.unit_id)===Number(M)),[xn,M]),be=X.find(p=>p.id===Number(M))||X[0],_n=y.useMemo(()=>ji((be==null?void 0:be.sectors)||[]),[be==null?void 0:be.sectors]),Ho=_n.length>1,po=y.useRef(be);po.current=be,y.useEffect(()=>{Ue(_n.length>1?"ALL":_n[0]||1)},[be==null?void 0:be.id,_n.length]);const or=y.useCallback(p=>{var _;if(!(p!=null&&p.sector_id))return;const S=((_=po.current)==null?void 0:_.sectors)||[];if(ji(S).length<=1)return;const x=S.find(O=>Number(O.id)===Number(p.sector_id));x&&Ue(Ar(x))},[]),it=at.find(p=>p.id===Number(I))||at[0]||null,ht=y.useMemo(()=>((be==null?void 0:be.sectors)||[]).find(p=>p.id===Number(U))||null,[be,U]);y.useEffect(()=>{const p=it!=null&&it.id?Number(it.id):null;if(!e.token||!p){je(null),ae([]);return}je(x=>x!=null&&x.machine&&Number(x.machine.id)===p?x:(ae([]),{machine:it,telemetry:[],alerts:[],tasks:[]}));const S=++he.current;Promise.all([_e.getMachineDiagnostics(e.token,p),_e.getMachineMessages(e.token,p).catch(()=>({messages:[]}))]).then(([x,_])=>{he.current===S&&(je(x),ae(_.messages||[]))}).catch(()=>{})},[e.token,it==null?void 0:it.id]);const Bt=(dl=e.user)!=null&&dl.id?`rmm.seenAlertKeys.${e.user.id}`:"rmm.seenAlertKeys.anon",[Mn,Gr]=y.useState([]);y.useEffect(()=>{try{const p=window.localStorage.getItem(Bt),S=p?JSON.parse(p):[];Gr(Array.isArray(S)?S:[])}catch{Gr([])}},[Bt]);const zn=y.useMemo(()=>{const p=[];for(const S of Fe)S.status!=="RESOLVED"&&p.push(`alert:${S.id||S.incident_key}`);for(const S of qn)S.status!=="RESOLVED"&&p.push(`net:${S.id}`);for(const S of k){const x=rp(S,Tn);if(!x.isInactive24h)continue;Fe.some(O=>Number(O.machine_id)===Number(S.id)&&O.metric_name==="INACTIVITY_24H"&&O.status!=="RESOLVED")||p.push(`inact:${S.id}:${x.mode||"IDLE"}`)}return p},[Fe,qn,k,Tn]),ws=y.useMemo(()=>new Set(Mn),[Mn]),fn=y.useMemo(()=>zn.filter(p=>!ws.has(p)).length,[zn,ws]),Qs=y.useCallback(()=>{zn.length!==0&&Gr(p=>{const S=new Set(p);let x=!1;for(const O of zn)S.has(O)||(S.add(O),x=!0);if(!x)return p;const _=Array.from(S).slice(-400);try{window.localStorage.setItem(Bt,JSON.stringify(_))}catch{}return _})},[zn,Bt]),Ln=y.useMemo(()=>k.reduce((p,S)=>p+Math.max(0,Number(S.pending_messages_count||0)),0),[k]),Vt=(_s=e.user)!=null&&_s.id?`rmm.seenHwChangeId.${e.user.id}`:"rmm.seenHwChangeId.anon",[hn,fo]=y.useState(null);y.useEffect(()=>{try{const p=window.localStorage.getItem(Vt);if(p===null)fo(null);else{const S=Number(p);fo(Number.isFinite(S)&&S>=0?S:0)}}catch{fo(0)}},[Vt]),y.useEffect(()=>{var S;if(hn!==null||!K||K.latestId===void 0||((S=e.user)==null?void 0:S.role)!=="ADMIN_N2")return;const p=Number(K.latestId||0);if(!(p===0&&(K.ids||[]).length===0)){fo(p);try{window.localStorage.setItem(Vt,String(p))}catch{}}},[hn,K,Vt,(ul=e.user)==null?void 0:ul.role]);const ho=y.useMemo(()=>{var S;if(((S=e.user)==null?void 0:S.role)!=="ADMIN_N2"||hn===null)return 0;const p=K.ids||[];return p.length===0?Number(K.latestId||0)>hn?1:0:p.filter(x=>Number(x)>Number(hn)).length},[(Qi=e.user)==null?void 0:Qi.role,hn,K]),td=y.useCallback((p=0)=>{var x;if(((x=e.user)==null?void 0:x.role)!=="ADMIN_N2")return;const S=Math.max(Number(hn||0),Number(p||0),Number(K.latestId||0));if(!(hn!==null&&S<=hn)){fo(S);try{window.localStorage.setItem(Vt,String(S))}catch{}}},[(Zs=e.user)==null?void 0:Zs.role,hn,K.latestId,Vt]);y.useEffect(()=>{document.title=Ln>0?`(${Ln}) Pulso RMM — Prefeitura do Ipojuca`:"Pulso RMM — Prefeitura do Ipojuca"},[Ln]);const mo=bs,mt=y.useMemo(()=>B1(at,mo),[at,mo]),go=y.useMemo(()=>{let p=at;if(Lt!=="ALL"&&(p=p.filter(x=>D1(x,Lt,mo))),!kn.trim())return p;const S=kn.toLowerCase();return p.filter(x=>String(x.hostname||"").toLowerCase().includes(S)||String(x.logged_user||"").toLowerCase().includes(S)||le(String(x.logged_user_display||"")).toLowerCase().includes(S)||String(x.ip_address||"").toLowerCase().includes(S)||String(x.sector_name||"").toLowerCase().includes(S))},[at,Lt,mo,kn]),Xs=X.reduce((p,S)=>{var x,_,O,ye,ve;return{total:p.total+(((x=S.summary)==null?void 0:x.total)||0),NORMAL:p.NORMAL+(((_=S.summary)==null?void 0:_.NORMAL)||0),WARNING:p.WARNING+(((O=S.summary)==null?void 0:O.WARNING)||0),CRITICAL:p.CRITICAL+(((ye=S.summary)==null?void 0:ye.CRITICAL)||0),OFFLINE:p.OFFLINE+(((ve=S.summary)==null?void 0:ve.OFFLINE)||0)}},{total:0,NORMAL:0,WARNING:0,CRITICAL:0,OFFLINE:0});async function Oi(p){const S=await _e.dispatchAuthorizedTask(e.token,p);return await Ne(e.token,M,p.machineId),S}async function Ja(p,S){return(await _e.getApprovedPrinters(e.token,p,S)).printers||[]}async function Za(p){const S=await _e.refreshMachineTelemetryNow(e.token,p);return await Ne(e.token,M,p),S}async function el(p){const S=await _e.updateMachineAgent(e.token,p);return await Ne(e.token,M,p),S}async function Fi(){const p=await _e.updateAllAgents(e.token);return await Ne(e.token,M,I),p}async function tl(p,S){const x=await _e.sendMachineMessage(e.token,p,S);return await Ne(e.token,M,p),x}const nl=y.useCallback(async p=>{var x,_;if(!e.token||!p||((x=e.user)==null?void 0:x.role)!=="TECH_N1"&&((_=e.user)==null?void 0:_.role)!=="ADMIN_N2")return;const S=Number(p);$(O=>O.map(ye=>Number(ye.id)===S?{...ye,pending_messages_count:0}:ye)),je(O=>O!=null&&O.machine&&Number(O.machine.id)===S?{...O,machine:{...O.machine,pending_messages_count:0}}:O);try{await _e.ackMachineMessages(e.token,S),_e.getUnits(e.token).then(O=>Z(O.units||[])).catch(()=>{})}catch{}},[e.token,(ei=e.user)==null?void 0:ei.role]);async function Di(p,{unitId:S,sectorId:x}){const _=await _e.updateMachineLocation(e.token,p,{unitId:S,sectorId:x}),O=W==="MAP"?Number(S):M;return W==="MAP"&&Y(Number(S)),await Ne(e.token,O,p),_}async function rl(p,S){const x=await _e.revokeMachine(e.token,p,S,S?"Revogado pelo painel Pulso RMM":"Reativado pelo painel Pulso RMM");return await Ne(e.token,M,I),x}const qr=y.useCallback(()=>{Oo(!0);try{window.innerWidth<=1366&&jr(!0)}catch{}},[]);y.useEffect(()=>{if(!Wt)return;const p=S=>{S.key==="Escape"&&ft(!1)};return window.addEventListener("keydown",p),()=>window.removeEventListener("keydown",p)},[Wt]);function Kr(p){if(!p)return;const S=X.find(x=>Number(x.id)===Number(p.unit_id));if(p.unit_id&&Y(Number(p.unit_id)),S&&ji(S.sectors||[]).length>1){const x=(S.sectors||[]).find(_=>Number(_.id)===Number(p.sector_id));x&&setTimeout(()=>Ue(Ar(x)),0)}g(Number(p.id)),de(null),qe("FOCUS"),H("MAP"),qr()}function Bi(p){p&&(Y(Number(p.id)),Vr(Ii(p)),g(null),de(null),jt("ALL"),je(null),qe("ISO"),H("MAP"))}function ol({unit:p,unitId:S,status:x="ALL",tab:_="EQUIPMENT",ram:O="ALL",diskType:ye="ALL",os:ve="ALL",chassis:Jt="ALL",search:At=""}={}){const Et=p!=null&&p.id?String(p.id):S?String(S):"ALL";Nt({unitId:Et,status:x||"ALL",tab:_||"EQUIPMENT",ram:O||"ALL",diskType:ye||"ALL",os:ve||"ALL",chassis:Jt||"ALL",search:At||"",nonce:Date.now()}),H("INVENTORY")}function nd(p,S){!p||!S||(Y(Number(p.id)),Vr(Ii(p)),g(Number(S.id)),we({machineId:Number(S.id),nonce:Date.now()}),H("MESSAGES"))}const rd=y.useCallback(p=>{p&&(g(p.id),or(p),qr(),De.current!=="FIRST_PERSON"&&(de(null),qe("FOCUS")))},[or,qr]),Hi=y.useCallback(p=>{p&&(g(p.id),or(p),qr(),De.current!=="FIRST_PERSON"&&(de(null),qe("FOCUS")),un({tab:"CHAT",nonce:Date.now()}))},[or,qr]),od=y.useCallback(p=>{var S;p&&(ji(((S=po.current)==null?void 0:S.sectors)||[]).length>1&&Ue(Ar(p)),de(Number(p.id)),qe("SECTOR"))},[]),Js=y.useCallback(p=>{var S;p!=null&&p.id&&(de(Number(p.id)),ji(((S=po.current)==null?void 0:S.sectors)||[]).length>1&&Ue(Ar(p))),V(x=>x+1),qe("FIRST_PERSON")},[]),Ss=y.useCallback(()=>{de(null),qe("ISO")},[]),xo=y.useMemo(()=>kt&&k.find(p=>Number(p.id)===Number(kt))||null,[k,kt]);y.useEffect(()=>{W!=="INVENTORY"&&(Kn(null),Yn(null),Qn([]))},[W]);const Uo=y.useCallback(async p=>{if(!e.token||!p||Number(p)!==Number(kt))return;const S=++Or.current;try{const[x,_]=await Promise.all([_e.getMachineDiagnostics(e.token,Number(p)),_e.getMachineMessages(e.token,Number(p)).catch(()=>({messages:[]}))]);if(Or.current!==S)return;Yn(x),Qn(_.messages||[])}catch{}},[e.token,kt]);y.useEffect(()=>{if(!e.token||!kt||W!=="INVENTORY")return;const p=Number(kt),S=k.find(_=>Number(_.id)===p)||null;if(!S)return;Yn(_=>_!=null&&_.machine&&Number(_.machine.id)===p?_:(Qn([]),{machine:S,telemetry:[],alerts:[],tasks:[]}));const x=++Or.current;Promise.all([_e.getMachineDiagnostics(e.token,p),_e.getMachineMessages(e.token,p).catch(()=>({messages:[]}))]).then(([_,O])=>{Or.current===x&&(Yn(_),Qn(O.messages||[]))}).catch(()=>{})},[e.token,kt,W]),y.useEffect(()=>{xo&&Yn(p=>!(p!=null&&p.machine)||Number(p.machine.id)!==Number(xo.id)?p:{...p,machine:{...p.machine,...xo}})},[xo]),y.useEffect(()=>{W==="INVENTORY"&&kt&&Uo(kt)},[An,It,Q,tr]);const js=W==="MAP"&&!!it&&Lo,Ns=y.useCallback(()=>{Oo(!1),g(null),De.current!=="FIRST_PERSON"&&(de(null),qe("ISO"))},[]),sd=y.useCallback(()=>{De.current!=="FREE"&&De.current!=="FIRST_PERSON"&&qe("FREE")},[]);y.useEffect(()=>{const p=S=>{var x,_;if((S.ctrlKey||S.metaKey)&&S.key.toLowerCase()==="k"){if(!e.token)return;S.preventDefault(),f(!1),v(O=>!O);return}if(S.key==="Escape"){if(m)S.preventDefault(),v(!1);else if(u)f(!1);else if(W==="INVENTORY"&&kt){const O=(((x=document.activeElement)==null?void 0:x.tagName)||"").toUpperCase();O!=="INPUT"&&O!=="TEXTAREA"&&O!=="SELECT"&&(S.preventDefault(),Kn(null))}else if(js&&De.current!=="FIRST_PERSON"&&!(Xt!=null&&Xt.isOpen)){const O=(((_=document.activeElement)==null?void 0:_.tagName)||"").toUpperCase();O!=="INPUT"&&O!=="TEXTAREA"&&O!=="SELECT"&&(S.preventDefault(),Ns())}}};return window.addEventListener("keydown",p),()=>window.removeEventListener("keydown",p)},[e.token,m,u,W,kt,js,Xt==null?void 0:Xt.isOpen,Ns]),y.useEffect(()=>{if(!m)return;L(0);const p=requestAnimationFrame(()=>{var S;return(S=me.current)==null?void 0:S.focus()});return()=>cancelAnimationFrame(p)},[m]),y.useEffect(()=>{if(!u)return;const p=S=>{J.current&&!J.current.contains(S.target)&&f(!1)};return document.addEventListener("mousedown",p),()=>document.removeEventListener("mousedown",p)},[u]);const sr=y.useMemo(()=>{if(!m)return[];const p=w.trim().toLowerCase(),S=(k||[]).filter(_=>!Number(_.is_revoked)).filter(_=>p?[_.hostname,_.logged_user,_.logged_user_display,_.ip_address,_.mac_address,_.serial_number,_.unit_name,_.sector_name].map(O=>le(String(O||"")).toLowerCase()).join(" ").includes(p):!0).slice(0,8).map(_=>({kind:"MACHINE",key:`m-${_.id}`,title:_.hostname,subtitle:[_.logged_user?_.logged_user:null,le(_.unit_name||""),le(_.sector_name||"")].filter(Boolean).join(" · "),right:_.ip_address||"—",dot:_.health_status==="CRITICAL"?"#C81E1E":_.health_status==="WARNING"?"#B45309":_.health_status==="OFFLINE"?"#94A3B8":"#2D6A4F",machine:_})),x=(xn||[]).filter(_=>p?[_.name,_.ip_address,_.hostname,_.model,_.vendor,_.unit_name].map(O=>le(String(O||"")).toLowerCase()).join(" ").includes(p):!1).slice(0,4).map(_=>({kind:"NETDEV",key:`n-${_.id}`,title:_.name,subtitle:[_.device_type==="PRINTER"?"Impressora":"Ativo de Rede",le(_.unit_name||"")].filter(Boolean).join(" · "),right:_.ip_address||_.hostname||"—",dot:_.health_status==="OFFLINE"?"#C81E1E":_.health_status==="WARNING"?"#B45309":"#2D6A4F",device:_}));return[...S,...x].slice(0,12)},[m,w,k,xn]);function sl(p){if(p){if(v(!1),q(""),p.kind==="MACHINE"&&p.machine)Kr(p.machine);else if(p.kind==="NETDEV"&&p.device){const S=X.find(x=>Number(x.id)===Number(p.device.unit_id));S&&Bi(S),wr(p.device.id)}}}y.useEffect(()=>{if(W!=="MAP"||Ke!=="FIRST_PERSON")return;const p=S=>{var _;if(S.key!=="Escape")return;const x=(((_=document.activeElement)==null?void 0:_.tagName)||"").toUpperCase();x==="INPUT"||x==="TEXTAREA"||x==="SELECT"||Xt.open||m||(S.preventDefault(),Ss())};return window.addEventListener("keydown",p),()=>window.removeEventListener("keydown",p)},[W,Ke,Xt.open,m,Ss]);async function Ui(p,{permanent:S=!1}={}){await _e.deleteMachine(e.token,p,{permanent:S});const x=Number(Qt.current)===Number(p);x&&(g(null),Oo(!1),je(null)),await Ne(e.token,M,x?null:I)}async function Wi(p){var _;const S=await _e.createUnit(e.token,p);Array.isArray(S.units)&&Z(S.units);const x=((_=S.unit)==null?void 0:_.id)||M;if(S.unit&&Ze!=="ALL"){const O=Ii(S.unit);O!==Ze&&Vr(O)}return Y(x),g(null),de(null),je(null),qe("ISO"),await Ne(e.token,x,null),S}async function ks(p,S){const x=await _e.updateUnit(e.token,p,S);return Array.isArray(x.units)&&Z(x.units),await Ne(e.token,M,I),x}const[il,Vi]=y.useState(!1),Gi=y.useMemo(()=>{const p=(be==null?void 0:be.sectors)||[];if(p.length<2)return{hasWarning:!1,reason:""};const S=ji(p);for(const x of S){const _=p.filter(ye=>Ar(ye)===x),O=Gg(_,x);if(O.hasLayoutWarning)return{hasWarning:!0,reason:O.layoutWarningReason||"Planta com salas empilhadas ou desbalanceadas."}}return{hasWarning:!1,reason:""}},[be]);async function al(p){const S=await _e.applyCorporateTemplate(e.token,p);return Array.isArray(S.units)&&Z(S.units),Ue("ALL"),de(null),qe("ISO"),await Ne(e.token,Number(p),null),S}async function qi(p,S=null){Vi(!0);try{const x=await _e.reorganizeUnitLayout(e.token,p,{floorLevel:S});return Array.isArray(x.units)&&Z(x.units),de(null),Ke==="FIRST_PERSON"&&qe("ISO"),await Ne(e.token,Number(p),I),x}finally{Vi(!1)}}async function ll(p,S){var ye;const x=await _e.deleteUnit(e.token,p,S),_=Array.isArray(x.units)?x.units:[];Z(_);const O=x.target_unit_id||((ye=_[0])==null?void 0:ye.id)||1;return Y(O),g(null),de(null),je(null),qe("ISO"),await Ne(e.token,O,null),x}async function Wo(p,S){var _;const x=await _e.createSector(e.token,p,S);return Array.isArray(x.units)&&Z(x.units),(_=x.sector)!=null&&_.id&&(de(x.sector.id),qe("SECTOR")),await Ne(e.token,M,I),x}async function id(p,S){const x=await _e.updateSector(e.token,p,S);return Array.isArray(x.units)&&Z(x.units),await Ne(e.token,M,I),x}async function ad(p,S){const x=await _e.deleteSector(e.token,p,S);return Array.isArray(x.units)&&Z(x.units),Number(U)===Number(p)&&(de(null),qe("ISO")),await Ne(e.token,M,I),x}return e.checking?r.jsxs($c,{theme:ce,children:[r.jsx(Ic,{}),r.jsx(wp,{children:"Validando sessão Pulso RMM..."})]}):!e.token||!e.user?r.jsxs($c,{theme:ce,children:[r.jsx(Ic,{}),r.jsx(P1,{onAuthenticated:j,sessionNotice:i})]}):r.jsxs($c,{theme:ce,children:[r.jsx(Ic,{}),W==="MAP"&&r.jsx(y.Suspense,{fallback:r.jsx(wp,{children:"Carregando Gêmeo Digital 3D..."}),children:r.jsx(Av,{activeUnit:be,machines:at,networkDevices:bt,selectedMachine:it,selectedNetworkDeviceId:lo,selectedSector:ht,activeFloor:Je,activeFilter:Lt,nowTimestamp:mo,cameraMode:Ke,fpEntryNonce:Yt,qualityMode:Ye,labelMode:tt,sceneLayers:uo,onUserOrbit:sd,onSelectMachine:rd,onSelectNetworkDevice:p=>wr((p==null?void 0:p.id)||null),onOpenMachineChat:Hi,onSelectSector:od,onEnterSector:Js,onExitToOverview:Ss})}),r.jsxs(Dv,{children:[r.jsxs(Bv,{children:[r.jsxs(Wm,{children:[r.jsx(Hc,{size:26}),r.jsxs("div",{className:"brand-copy","data-compact-map":W==="MAP"?"true":"false",children:[r.jsxs("span",{className:"brand-title-row",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx(vc,{className:"brand-dot-inline",$color:gt?ce.colors.status.NORMAL:ce.colors.status.WARNING,title:gt?"Conexão em tempo real ativa (WebSocket)":"Reconectando ao servidor em tempo real...","aria-label":gt?"Tempo real ativo":"Reconectando"})]}),r.jsxs("span",{className:"brand-status",title:gt?"Eventos e telemetria sendo atualizados ao vivo":"Tentando restabelecer conexão ao vivo",children:[r.jsx(vc,{$color:gt?ce.colors.status.NORMAL:ce.colors.status.WARNING}),r.jsx("span",{children:gt?"Tempo real ativo":"Reconectando"})]})]})]}),r.jsx(Ro,{"aria-hidden":"true"}),r.jsxs(Hv,{"aria-label":"Módulos do Pulso RMM",children:[r.jsxs(Ds,{type:"button",$active:W==="ANALYTICS","aria-current":W==="ANALYTICS"?"page":void 0,onClick:()=>H("ANALYTICS"),"data-testid":"nav-analytics-tab",children:[r.jsx(Du,{size:13}),r.jsx("span",{children:"Dashboard"})]}),r.jsxs(Ds,{type:"button",$active:W==="NETWORK","aria-current":W==="NETWORK"?"page":void 0,onClick:()=>H("NETWORK"),children:[r.jsx(Qa,{size:13}),r.jsx("span",{children:"Rede"})]}),r.jsxs(Ds,{type:"button",$active:W==="MAP","aria-current":W==="MAP"?"page":void 0,onClick:()=>H("MAP"),children:[r.jsx(zu,{size:13}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(Ds,{type:"button",$active:W==="MESSAGES","aria-current":W==="MESSAGES"?"page":void 0,onClick:()=>H("MESSAGES"),"data-testid":"nav-messages-tab",children:[r.jsx(Hs,{size:13}),r.jsx("span",{children:"Mensagens"}),Ln>0&&r.jsx("span",{className:"m-badge msg","data-testid":"nav-messages-badge",children:Ln})]}),r.jsxs(Ds,{type:"button",$active:W==="INVENTORY","aria-current":W==="INVENTORY"?"page":void 0,onClick:()=>H("INVENTORY"),children:[r.jsx(Lu,{size:13}),r.jsx("span",{children:"Inventário"}),((Xi=e.user)==null?void 0:Xi.role)==="ADMIN_N2"&&ho>0&&r.jsx("span",{className:"m-badge","data-testid":"nav-inventory-badge",children:ho})]}),r.jsxs(Ds,{type:"button",$active:W==="MONITORING","aria-current":W==="MONITORING"?"page":void 0,onClick:()=>H("MONITORING"),"data-testid":"nav-monitoring-tab",children:[r.jsx(im,{size:13}),r.jsx("span",{children:"Monitoramento"}),fn>0&&r.jsx("span",{className:"m-badge","data-testid":"nav-monitoring-badge",children:fn})]}),r.jsxs(Ds,{type:"button",$active:W==="SETTINGS","aria-current":W==="SETTINGS"?"page":void 0,onClick:()=>H("SETTINGS"),children:[r.jsx(Ou,{size:13}),r.jsx("span",{children:"Configurações"})]})]}),W==="MAP"?r.jsxs(r.Fragment,{children:[r.jsx(Ro,{"aria-hidden":"true"}),r.jsxs(Vv,{"aria-label":"Unidades de Saúde",children:[r.jsx(gv,{units:X,selectedUnitId:M,neighborhoodFilter:Ze,onNeighborhoodFilterChange:Vr,onSelectUnit:p=>{Y(p),g(null),de(null),jt("ALL"),je(null),qe("ISO")}}),B&&r.jsxs(Gv,{children:[r.jsx(Ju,{type:"button",$accent:!0,$iconOnly:!0,onClick:()=>re("CREATE_UNIT"),title:"Cadastrar nova Unidade de Saúde","aria-label":"Cadastrar nova Unidade de Saúde",children:r.jsx(Mu,{size:14})}),be&&r.jsx(Ju,{type:"button",$iconOnly:!0,onClick:()=>re("EDIT_UNIT"),title:"Editar ou excluir unidade selecionada","aria-label":"Editar unidade selecionada",children:r.jsx(zc,{size:14})})]})]})]}):r.jsx("div",{style:{flex:1}}),r.jsxs(qv,{children:[r.jsxs(tw,{type:"button","data-global-search-trigger":"true",onClick:()=>{f(!1),v(!0)},title:"Buscar estação, usuário, IP, MAC ou impressora (Ctrl+K)","aria-label":"Buscar equipamento (Ctrl+K)",children:[r.jsx(Va,{size:13}),r.jsx("span",{className:"hide-compact",children:"Buscar..."}),r.jsx("kbd",{children:"Ctrl K"})]}),r.jsx(Ro,{"aria-hidden":"true"}),r.jsxs(Jv,{ref:J,children:[r.jsxs(Zv,{type:"button",$open:u,"aria-haspopup":"menu","aria-expanded":u,"data-user-menu-trigger":"true",title:`${e.user.name} (${e.user.email})`,onClick:()=>f(p=>!p),children:[r.jsx("span",{className:"u-avatar",children:Um(e.user.name)}),r.jsxs("div",{className:"u-meta",children:[r.jsx("span",{className:"u-name",children:Oc(e.user.name)}),r.jsx("span",{className:"u-role",children:Xu[e.user.role]||e.user.role})]}),r.jsx("span",{className:"u-caret",children:r.jsx(Da,{size:13})})]}),u&&r.jsxs(ew,{role:"menu","aria-label":"Menu da conta",children:[r.jsxs("div",{className:"ud-head",children:[r.jsx("span",{className:"ud-name",children:Oc(e.user.name)}),r.jsx("span",{className:"ud-email",children:e.user.email}),r.jsx("span",{className:"ud-role",children:Xu[e.user.role]||e.user.role})]}),r.jsxs(wc,{type:"button",role:"menuitem",onClick:()=>{f(!1),Nn("ACCOUNT"),H("SETTINGS")},children:[r.jsx(Ou,{size:14}),r.jsx("span",{children:"Minha conta e senha"})]}),((Ji=e.user)==null?void 0:Ji.role)!=="DEMO"&&r.jsxs(wc,{type:"button",role:"menuitem",onClick:()=>{f(!1),yn()},children:[r.jsx(om,{size:14}),r.jsx("span",{children:"Baixar instalador (.exe)"})]}),((Zi=e.user)==null?void 0:Zi.role)==="ADMIN_N2"&&r.jsxs(wc,{type:"button",role:"menuitem",onClick:()=>{f(!1),Nn("AGENTS"),H("SETTINGS")},children:[r.jsx(vp,{size:14}),r.jsx("span",{children:"Atualizar agentes (OTA)"})]}),r.jsx("div",{className:"ud-sep"}),r.jsxs(wc,{type:"button",role:"menuitem",$danger:!0,onClick:()=>{f(!1),on("")},children:[r.jsx(sm,{size:14}),r.jsx("span",{children:"Sair da conta"})]})]})]})]}),r.jsxs(Kv,{type:"button","data-mobile-menu-btn":"true",$dotColor:fn>0?"#C81E1E":"#0F766E",onClick:()=>ft(!0),"aria-label":"Abrir menu de navegação","aria-expanded":Wt,children:[r.jsx(lm,{size:19}),(fn>0||Ln>0)&&r.jsx("span",{className:"menu-dot","aria-hidden":"true"})]})]}),W==="MAP"?r.jsxs(sw,{children:[r.jsxs(iw,{children:[r.jsx(uw,{children:js?r.jsxs(Vm,{"data-map-focus-bar":"true",style:{maxWidth:"100%"},children:[r.jsxs(cn,{type:"button",$active:!0,"data-map-focus-exit":"true",onClick:Ns,title:"Sair do modo foco e voltar à visão geral da unidade (Esc)",children:[r.jsx(Uc,{size:14}),r.jsx("span",{children:"Voltar à visão geral"})]}),r.jsx(Ro,{"aria-hidden":"true"}),r.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:7,padding:"0 8px",fontSize:"0.76rem",minWidth:0},children:[r.jsx(vc,{$color:ce.colors.status[it.health_status]||ce.colors.status.NORMAL}),r.jsx("span",{style:{fontFamily:ce.fonts.mono,fontWeight:700,color:ce.colors.textPrimary,whiteSpace:"nowrap"},children:le(it.hostname)}),it.logged_user&&it.health_status!=="OFFLINE"&&r.jsxs("span",{style:{color:ce.colors.brandPrimary,fontWeight:600,whiteSpace:"nowrap"},children:["· ",it.logged_user]}),r.jsxs("span",{style:{color:ce.colors.textSecondary,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:280},children:[le(it.sector_name||it.sector_code||"Sem setor"),be!=null&&be.name?` · ${le(be.name)}`:""]})]}),r.jsx(Ro,{"aria-hidden":"true"}),r.jsx(cn,{type:"button",$active:Ke==="FOCUS",onClick:()=>qe("FOCUS"),title:"Centralizar câmera no computador selecionado",children:"Foco"}),r.jsxs(cn,{type:"button",$active:Ke==="FIRST_PERSON","data-toolbar-action":"toggle-fp",onClick:()=>{if(Ke==="FIRST_PERSON")Ss();else{const p=((be==null?void 0:be.sectors)||[]).find(S=>Number(S.id)===Number(it==null?void 0:it.sector_id))||ht||((be==null?void 0:be.sectors)||[])[0]||null;Js(p)}},title:Ke==="FIRST_PERSON"?"Sair da 1ª pessoa e voltar à visão geral (Esc)":"Entrar na sala desta estação em 1ª pessoa",children:[r.jsx(Fu,{size:13}),r.jsx("span",{children:"1ª Pessoa"})]})]}):r.jsxs(r.Fragment,{children:[r.jsx(Vm,{children:Sr?r.jsxs(r.Fragment,{children:[r.jsx("span",{style:{fontFamily:ce.fonts.mono,fontSize:"0.72rem",fontWeight:600,color:ce.colors.textSecondary,padding:"0 8px"},children:`3D · ${Ke}`}),r.jsxs(cn,{type:"button",onClick:()=>co(!1),title:"Expandir controles de visualização","aria-expanded":"false",children:[r.jsx(Da,{size:14}),r.jsx("span",{children:"Visualização"})]})]}):r.jsxs(r.Fragment,{children:[r.jsx(cn,{type:"button",$active:Ke==="ISO",onClick:()=>{de(null),qe("ISO")},title:"Visão geral isométrica da unidade",children:"Geral"}),r.jsx(cn,{type:"button",$active:Ke==="TOP",onClick:()=>qe("TOP"),title:"Vista superior em planta baixa",children:"Planta"}),r.jsxs(cn,{type:"button",$active:Ke==="FIRST_PERSON","data-toolbar-action":"toggle-fp",onClick:()=>{if(Ke==="FIRST_PERSON")Ss();else{const p=ht||((be==null?void 0:be.sectors)||[]).find(S=>Number(S.id)===Number(it==null?void 0:it.sector_id))||((be==null?void 0:be.sectors)||[])[0]||null;Js(p)}},title:Ke==="FIRST_PERSON"?"Sair da 1ª pessoa e voltar à visão geral (Esc)":"Entrar na sala selecionada e navegar em 1ª pessoa",children:[r.jsx(Fu,{size:13}),r.jsx("span",{children:Ke==="FIRST_PERSON"?"1ª Pessoa":"Entrar"})]}),r.jsx(cn,{type:"button",$active:Ke==="FOCUS",onClick:()=>qe("FOCUS"),title:"Aproximar no computador selecionado",children:"Foco"}),r.jsx(cn,{type:"button",$active:Ke==="ORBIT",onClick:()=>qe(p=>p==="ORBIT"?"ISO":"ORBIT"),title:"Giro orbital suave ao redor da unidade",children:"360°"}),Ho&&r.jsxs(r.Fragment,{children:[r.jsx(Ro,{"aria-hidden":"true"}),r.jsxs(cn,{type:"button","data-floor-btn":"ALL",$active:Je==="ALL",onClick:()=>{Ue("ALL"),de(null),(Ke==="FIRST_PERSON"||Ke==="SECTOR")&&qe("ISO")},title:"Exibir prédio completo com todos os pavimentos",children:["Prédio (",_n.length,")"]}),_n.map(p=>r.jsxs(cn,{type:"button","data-floor-btn":String(p),$active:Number(Je)===p,onClick:()=>{Ue(p),de(null),(Ke==="FIRST_PERSON"||Ke==="SECTOR")&&qe("ISO")},title:`Exibir ${p}º andar em corte aberto`,children:[p,"º Andar"]},`fl-btn-${p}`))]}),r.jsx(Ro,{"aria-hidden":"true"}),r.jsxs(cn,{type:"button",$active:uo.furniture,onClick:()=>Ve("furniture"),title:"Alternar mobiliário 3D",children:[r.jsx(i1,{size:13}),r.jsx("span",{children:"Mobiliário"})]}),r.jsxs(cn,{type:"button",$active:uo.labels,onClick:()=>Ve("labels"),title:"Alternar rótulos das estações",children:[r.jsx(a1,{size:13}),r.jsx("span",{children:"Rótulos"})]}),r.jsx(cn,{type:"button","data-map-label-mode":"HOST",$active:tt==="HOST",onClick:()=>ot("HOST"),title:"Exibir hostname nas etiquetas 3D (ex.: DESKTOP-LMJ6I0N)",children:r.jsx("span",{children:"PC"})}),r.jsx(cn,{type:"button","data-map-label-mode":"USER",$active:tt==="USER",onClick:()=>ot("USER"),title:"Exibir login do usuário conectado nas etiquetas 3D (ex.: vitor.franca)",children:r.jsx("span",{children:"Usuário"})}),r.jsxs(cn,{type:"button","data-quality-toggle":"true",$active:Ye==="HIGH",onClick:()=>{$t(p=>{const S=p==="HIGH"?"BALANCED":p==="BALANCED"?"FAST":"HIGH";try{window.localStorage.setItem("rmm.twinQuality",S)}catch{}return S})},title:"Alternar perfil gráfico: Realista (sombras 2K assadas) → Equilibrado (1K) → Fluido (máximo FPS para GPUs integradas)",children:[r.jsx(Dg,{size:13}),r.jsx("span",{children:Ye==="HIGH"?"Realista":Ye==="BALANCED"?"Equilibrado":"Fluido"})]}),((pl=e.user)==null?void 0:pl.role)==="ADMIN_N2"&&be&&Gi.hasWarning&&r.jsxs(r.Fragment,{children:[r.jsx(Ro,{"aria-hidden":"true"}),r.jsxs(cn,{type:"button","data-reorganize-layout":"true",disabled:il,onClick:()=>qi(be.id),title:`${Gi.reason} Clique para balancear corredores sem perder nenhum computador.`,style:{color:"#B45309",background:"rgba(180, 83, 9, 0.10)"},children:[r.jsx(ps,{size:13}),r.jsx("span",{children:il?"Organizando...":"Organizar corredores"})]})]}),r.jsx(Ro,{"aria-hidden":"true"}),r.jsx(cn,{type:"button",onClick:()=>co(!0),title:"Recolher barra de visualização","aria-label":"Recolher barra de visualização","aria-expanded":"true",children:r.jsx(Da,{size:14,style:{transform:"rotate(180deg)"}})})]})}),(!Sr||Lt!=="ALL")&&r.jsxs(pw,{role:"toolbar","aria-label":"Filtros operacionais do mapa",children:[z1.filter(p=>p.id!=="IDLE"||mt.supportsIdleCount>0||mt.idle>0).map(p=>{const S={ALL:mt.total,ONLINE:mt.online,WARNING:mt.warning,CRITICAL:mt.critical,OFFLINE:mt.offline,OFFLINE_24H:mt.offline24h,IDLE:mt.idle,MESSAGES:mt.withMessages},x={ALL:{dot:ce.colors.textSecondary,tone:ce.colors.textPrimary,bg:"rgba(30, 36, 32, 0.08)"},ONLINE:{dot:Mt.NORMAL.accent,tone:Mt.NORMAL.text,bg:Mt.NORMAL.pillBg},WARNING:{dot:Mt.WARNING.accent,tone:Mt.WARNING.text,bg:Mt.WARNING.pillBg},CRITICAL:{dot:Mt.CRITICAL.accent,tone:Mt.CRITICAL.text,bg:Mt.CRITICAL.pillBg},OFFLINE:{dot:Mt.OFFLINE.accent,tone:Mt.OFFLINE.text,bg:Mt.OFFLINE.pillBg},OFFLINE_24H:{dot:Mt.OFFLINE_24H.accent,tone:Mt.OFFLINE_24H.text,bg:Mt.OFFLINE_24H.pillBg},IDLE:{dot:"#475569",tone:"#334155",bg:"rgba(71, 85, 105, 0.12)"},MESSAGES:{dot:Ba,tone:Ba,bg:"rgba(15, 118, 110, 0.12)"}},_=x[p.id]||x.ALL,O=S[p.id]??0,ye=Lt===p.id;return r.jsxs(fw,{type:"button","data-map-filter":p.id,$active:ye,$zero:O===0&&p.id!=="ALL",$dot:_.dot,$tone:_.tone,$activeBg:_.bg,"aria-pressed":ye,onClick:()=>jt(ve=>ve===p.id&&p.id!=="ALL"?"ALL":p.id),children:[p.id==="MESSAGES"?r.jsx(Hs,{size:11}):p.id==="OFFLINE_24H"?r.jsx(fs,{size:11}):p.id==="IDLE"?r.jsx(am,{size:11}):p.id==="CRITICAL"?r.jsx(p1,{size:11}):r.jsx("span",{className:"f-dot"}),r.jsx("span",{children:p.label}),r.jsx("span",{className:"f-cnt",children:O})]},p.id)}),Lt!=="ALL"&&r.jsxs(np,{type:"button",onClick:()=>jt("ALL"),title:"Limpar filtro e voltar à visão geral",children:[r.jsx(rm,{size:11}),r.jsx("span",{children:"Limpar"})]})]})]})}),r.jsxs(mw,{children:[!js&&(()=>{const S=[...at.map(_=>({machine:_,info:rp(_,Tn)})).filter(({info:_})=>_.isInactive24h).filter(({machine:_})=>!Fe.some(O=>Number(O.machine_id)===Number(_.id)&&O.metric_name==="INACTIVITY_24H"&&O.status!=="RESOLVED")).map(({machine:_,info:O})=>({id:`live-inact-${_.id}`,machine_id:_.id,hostname:_.hostname,unit_name:_.unit_name||(be==null?void 0:be.name)||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"Inativo >24h",message:O.mode==="OFFLINE"?`Sem comunicação há ${Ni(O.seconds)} (>24h).`:`Ligado sem interação há ${Ni(O.seconds)} (>24h).`})),...Fe],x=S.filter(_=>_.status!=="RESOLVED").length;return Hr?r.jsxs(gw,{type:"button",onClick:()=>jr(!1),title:"Expandir painel lateral de rede, setores e alertas","aria-expanded":"false",children:[r.jsx(l1,{size:15}),r.jsx("span",{children:"Painel"}),x>0&&r.jsx("span",{className:"alert-pill",children:x})]}):r.jsxs(xw,{"data-twin-chrome":"left-rail","aria-label":"Resumo da rede, setores e alertas",children:[r.jsxs(ep,{children:[r.jsxs(tp,{children:[r.jsx("span",{className:"sec-title",children:"Resumo da unidade"}),r.jsxs("div",{className:"sec-actions",children:[r.jsxs("span",{className:"sec-meta",title:`Total global: ${Xs.total} PCs`,children:[mt.total," PCs"]}),r.jsx(jc,{type:"button",onClick:()=>jr(!0),title:"Recolher painel lateral","aria-label":"Recolher painel lateral",children:r.jsx(Uc,{size:14})})]})]}),r.jsxs(yw,{children:[r.jsxs(Sc,{$color:ce.colors.status.NORMAL,children:[r.jsx("span",{className:"num",children:mt.online}),r.jsx("span",{className:"lbl",children:"Online"})]}),r.jsxs(Sc,{$color:ce.colors.status.WARNING,children:[r.jsx("span",{className:"num",children:mt.warning}),r.jsx("span",{className:"lbl",children:"Atenção"})]}),r.jsxs(Sc,{$color:ce.colors.status.CRITICAL,children:[r.jsx("span",{className:"num",children:mt.critical}),r.jsx("span",{className:"lbl",children:"Crítico"})]}),r.jsxs(Sc,{$color:ce.colors.status.OFFLINE,children:[r.jsx("span",{className:"num",children:mt.offline}),r.jsx("span",{className:"lbl",children:"Offline"})]})]}),(mt.offline24h>0||mt.totalPendingMessages>0||mt.idle>0)&&r.jsxs(hw,{children:[mt.offline24h>0&&r.jsxs(Zu,{type:"button",$color:"#9A3412",$bg:"#FFF7ED",$border:"rgba(234, 88, 12, 0.42)",onClick:()=>jt(_=>_==="OFFLINE_24H"?"ALL":"OFFLINE_24H"),title:"Filtrar máquinas offline há mais de 24 horas",children:[r.jsx(fs,{size:11}),r.jsxs("span",{children:["Offline >24h: ",r.jsx("strong",{children:mt.offline24h})]})]}),mt.totalPendingMessages>0&&r.jsxs(Zu,{type:"button",$color:Ba,$bg:"#F0FDFA",$border:"rgba(15, 118, 110, 0.38)",onClick:()=>jt(_=>_==="MESSAGES"?"ALL":"MESSAGES"),title:"Filtrar máquinas com mensagens pendentes de usuários",children:[r.jsx(Hs,{size:11}),r.jsxs("span",{children:["Mensagens: ",r.jsx("strong",{children:mt.totalPendingMessages})]})]}),mt.idle>0&&r.jsxs(Zu,{type:"button",$color:"#475569",$bg:"#F8FAFC",$border:"rgba(100, 116, 139, 0.32)",onClick:()=>jt(_=>_==="IDLE"?"ALL":"IDLE"),title:"Filtrar máquinas online e ociosas",children:[r.jsx(am,{size:11}),r.jsxs("span",{children:["Ociosos: ",r.jsx("strong",{children:mt.idle})]})]})]})]}),r.jsxs(ep,{children:[r.jsxs(tp,{children:[r.jsxs("span",{className:"sec-title",children:["Setores",r.jsxs("span",{className:"sec-meta",children:["(",((be==null?void 0:be.sectors)||[]).length,")"]})]}),r.jsxs("div",{className:"sec-actions",children:[U&&r.jsxs(np,{type:"button",onClick:()=>{de(null),qe("ISO")},title:"Voltar para a visão geral da maquete",children:[r.jsx(rm,{size:12}),r.jsx("span",{children:"Geral"})]}),B&&be&&r.jsxs(np,{type:"button",onClick:()=>re("CREATE_SECTOR"),title:"Criar novo setor nesta unidade",children:[r.jsx(Mu,{size:12}),r.jsx("span",{children:"Setor"})]})]})]}),((be==null?void 0:be.sectors)||[]).length===0?r.jsxs(Gm,{children:["Nenhum setor cadastrado."," ",B&&'Use "+ Setor" para adicionar uma sala.']}):r.jsx(bw,{children:(Ho?_n:[null]).map(_=>{const ye=[..._===null?(be==null?void 0:be.sectors)||[]:((be==null?void 0:be.sectors)||[]).filter(ve=>Ar(ve)===_)].sort((ve,Jt)=>le(ve.name||"").localeCompare(le(Jt.name||""),"pt-BR",{numeric:!0,sensitivity:"base"}));return r.jsxs(nn.Fragment,{children:[_!==null&&r.jsxs("button",{type:"button",onClick:()=>{Ue(_),de(null),qe("ISO")},style:{border:"none",background:Number(Je)===_?"rgba(45, 106, 79, 0.08)":"transparent",color:Number(Je)===_?ce.colors.brandPrimary:ce.colors.textMuted,fontSize:"0.67rem",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em",padding:"4px 6px",marginTop:_>1?6:0,borderRadius:5,display:"flex",justifyContent:"space-between",width:"100%",cursor:"pointer"},children:[r.jsx("span",{children:_===1?"1º Andar (Térreo)":`${_}º Andar`}),r.jsxs("span",{children:[ye.length," salas"]})]}),ye.map(ve=>{const Jt=at.filter(Et=>Number(Et.sector_id)===Number(ve.id)),At=U===ve.id;return r.jsxs(vw,{$selected:At,onClick:()=>{At?(de(null),qe("ISO")):(Ho&&Ue(Ar(ve)),de(ve.id),qe("SECTOR"))},title:`Filtrar e aproximar no setor ${le(ve.name)}`,children:[r.jsxs("div",{className:"s-info",children:[r.jsx("div",{className:"s-name",children:le(ve.name)}),r.jsx("div",{className:"s-code",children:ve.code})]}),r.jsxs("div",{className:"s-right",children:[r.jsx("span",{className:"s-count",children:Jt.length}),r.jsxs("div",{className:"s-controls",children:[r.jsx(jc,{type:"button",title:`Entrar em ${le(ve.name)} (1ª pessoa)`,"aria-label":`Entrar em ${le(ve.name)} em primeira pessoa`,onClick:Et=>{Et.stopPropagation(),Js(ve)},children:r.jsx(Fu,{size:13})}),B&&r.jsxs(r.Fragment,{children:[r.jsx(jc,{type:"button",title:`Editar setor ${le(ve.name)}`,"aria-label":`Editar setor ${le(ve.name)}`,onClick:Et=>{Et.stopPropagation(),re("EDIT_SECTOR",ve)},children:r.jsx(zc,{size:13})}),r.jsx(jc,{type:"button",$danger:!0,title:`Excluir setor ${le(ve.name)}`,"aria-label":`Excluir setor ${le(ve.name)}`,onClick:Et=>{Et.stopPropagation(),re("DELETE_SECTOR",ve)},children:r.jsx($i,{size:13})})]})]})]})]},ve.id)})]},`rail-fl-${_??"all"}`)})})]}),r.jsxs(ep,{children:[r.jsxs(tp,{children:[r.jsx("span",{className:"sec-title",children:"Alertas recentes"}),r.jsxs("span",{className:"sec-meta",children:[x," ",x===1?"ativo":"ativos"]})]}),S.length===0?r.jsx(Gm,{children:"Nenhum alerta crítico ou de inatividade (>24h) no momento."}):S.slice(0,5).map(_=>r.jsxs(ww,{type:"button",$severity:_.severity,$clickable:!!_.machine_id,onClick:()=>{_.machine_id&&(g(Number(_.machine_id)),qe("FOCUS"),qr())},title:_.machine_id?"Clique para focar esta estação":void 0,children:[r.jsxs("div",{className:"a-top",children:[r.jsx("span",{children:le(_.hostname||`PC #${_.machine_id}`)}),r.jsx("span",{className:"a-tag",children:_.metric_name==="INACTIVITY_24H"&&_.status!=="RESOLVED"?"Inativo >24h":_.status||_.severity})]}),r.jsx("div",{className:"a-msg",children:le(_.message)}),r.jsxs("div",{className:"a-meta",children:[le(_.unit_name||""),_.external_ticket_id?` · #${_.external_ticket_id}`:""]})]},_.id||_.incident_key))]})]})})(),!Lo&&(ue==null?void 0:ue.machine)&&r.jsxs(dw,{type:"button","data-drawer-reopen":"true",onClick:()=>qr(),title:`Abrir inspetor de ${le(ue.machine.hostname)}`,children:[r.jsx(Ga,{size:14}),r.jsx("span",{children:le(ue.machine.hostname)})]})]}),!js&&r.jsxs(Sw,{children:[r.jsxs(jw,{type:"button",$collapsed:rr,onClick:()=>Li(p=>!p),"aria-expanded":!rr,"aria-controls":"rmm-bottom-dock","aria-label":rr?"Expandir lista de computadores":"Recolher lista de computadores",children:[r.jsx("span",{className:"arrow","aria-hidden":"true",children:r.jsx(Da,{size:13})}),r.jsx("span",{children:rr?`${at.length} ${at.length===1?"estação":"estações"} na unidade`:"Ocultar estações"})]}),r.jsxs(Nw,{id:"rmm-bottom-dock",$collapsed:rr,"aria-hidden":rr,children:[r.jsxs(kw,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"dock-title",children:le((be==null?void 0:be.name)||"Unidade")}),r.jsxs("div",{className:"dock-sub",children:[go.length," de ",at.length," estações"]})]}),r.jsxs("div",{className:"search-wrap",children:[r.jsx("span",{className:"search-icon",children:r.jsx(Va,{size:13})}),r.jsx("input",{className:"dock-search",type:"text","aria-label":"Filtrar estações por hostname, usuário, IP ou setor",placeholder:"Filtrar hostname, usuário, IP...",value:kn,onChange:p=>Fo(p.target.value)})]})]}),go.length===0&&r.jsxs("div",{style:{fontSize:"0.78rem",color:ce.colors.textSecondary,display:"flex",alignItems:"center",gap:"12px"},children:[r.jsx("span",{children:"Nenhuma estação encontrada nesta unidade."}),((fl=e.user)==null?void 0:fl.role)!=="DEMO"&&r.jsx("button",{type:"button",onClick:yn,style:{background:"transparent",border:"none",padding:0,cursor:"pointer",color:ce.colors.brandPrimary,textDecoration:"underline",fontWeight:600,fontSize:"inherit"},children:"Baixar Agente (.exe)"})]}),go.map(p=>{const S=ce.colors.status[p.health_status]||ce.colors.status.NORMAL,x=(it==null?void 0:it.id)===p.id,_=Math.min(100,Math.max(0,Number(p.cpu_usage_pct||0))),O=Math.min(100,Math.max(0,Number(p.ram_usage_pct||0))),ye=Math.min(100,Math.max(0,Number(p.disk_usage_pct||0))),ve=Math.max(0,Math.floor(Number(p.idle_seconds||0))),Jt=Tp(p.agent_version,"2.3.0"),At=rp(p,Tn),Et=p.last_seen_at?Math.max(0,Math.floor((Tn-new Date(p.last_seen_at).getTime())/1e3)):0,yo=At.isInactive24h?`Inativo >24h (${Ni(At.seconds)})`:p.health_status==="OFFLINE"?`Desligado há ${Ni(Et)}`:Jt?`Ativo (${p.agent_version||"2.2.0"})`:ve<180?`Em uso (${Ni(ve)})`:`Ocioso há ${Ni(ve)}`,bo=At.isInactive24h?ce.colors.status.CRITICAL:p.health_status==="OFFLINE"?ce.colors.status.OFFLINE:ve<180?ce.colors.status.NORMAL:ce.colors.status.WARNING,Ko=p.health_status==="NORMAL"?"Online":p.health_status==="WARNING"?"Atenção":p.health_status==="CRITICAL"?"Crítico":"Offline";return r.jsxs(_w,{type:"button",$selected:x,$inact:At.isInactive24h,$prnOk:!!p.spooler_running,onClick:()=>{g(p.id),or(p),qe("FOCUS"),qr()},children:[r.jsxs("div",{className:"n-top",children:[r.jsxs("span",{className:"n-sector",children:[r.jsx(vc,{$color:S}),p.sector_code]}),r.jsx("span",{children:Ko})]}),r.jsxs("div",{className:"n-host",title:p.logged_user&&p.health_status!=="OFFLINE"?`${p.hostname} · ${p.logged_user}`:p.hostname,children:[r.jsx("span",{children:tt==="USER"&&p.health_status!=="OFFLINE"&&p.logged_user?p.logged_user:p.hostname}),r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[Number(p.pending_messages_count||0)>0&&r.jsxs("span",{title:`${p.pending_messages_count} mensagem(ns) pendente(s)`,style:{display:"inline-flex",alignItems:"center",gap:2,padding:"0 5px",borderRadius:999,background:"#F0FDFA",border:"1px solid rgba(15, 118, 110, 0.4)",color:Ba,fontSize:"0.64rem",fontWeight:700},children:[r.jsx(Hs,{size:10}),p.pending_messages_count]}),r.jsx("span",{className:"n-prn",title:p.spooler_running?"Spooler de impressão ativo":"Spooler de impressão parado",children:r.jsx(to,{size:13})})]})]}),r.jsxs("div",{className:"n-metrics",children:["CPU ",_.toFixed(0),"% · RAM ",O.toFixed(0),"% · ",p.ip_address]}),r.jsxs("div",{className:"n-activity",style:{color:bo},children:[At.isInactive24h&&r.jsx(ps,{size:12}),r.jsx("span",{children:yo})]}),r.jsxs("div",{className:"n-bars",children:[r.jsx("div",{className:"bar-track",title:`CPU: ${_.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${_}%`,background:ce.colors.status.NORMAL}})}),r.jsx("div",{className:"bar-track",title:`RAM: ${O.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${O}%`,background:ce.colors.brandPrimaryLight}})}),r.jsx("div",{className:"bar-track",title:`Disco: ${ye.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${ye}%`,background:ce.colors.status.OFFLINE}})})]})]},p.id)})]})]})]}),(!Hr||Lo&&ue)&&r.jsx(aw,{onClick:()=>{jr(!0),Ns()},"aria-hidden":"true"}),Lo&&ue&&r.jsx(Em,{token:e.token,diagnostics:ue,units:X,chatMessages:Pe,taskCatalog:fe,currentUser:e.user||{name:"Operador",role:"VIEWER"},requestedTab:Rn,policySyncNonce:It,remoteSyncNonce:An,energySyncNonce:Q,softwareSyncNonce:tr,healthThresholds:io,onManageMachinePolicies:p=>{Nn("POLICIES"),Br(p||null),H("SETTINGS")},onOpenRemoteSettings:()=>{Nn("REMOTE"),H("SETTINGS")},onOpenMachineAudit:((hl=e.user)==null?void 0:hl.role)==="ADMIN_N2"?p=>{p!=null&&p.id&&(xs({machineId:Number(p.id),hostname:p.hostname||"",ipAddress:p.ip_address||"",unitName:p.unit_name||"",sectorName:p.sector_name||"",nonce:Date.now()}),H("MONITORING"))}:null,onDispatchTask:Oi,onLoadPrinters:Ja,onRefreshTelemetryNow:((ml=e.user)==null?void 0:ml.role)==="DEMO"?null:Za,onUpdateMachineAgent:el,onSendMessage:tl,onAckMessages:nl,onUpdateLocation:Di,onDeleteMachine:Ui,onFocusCamera:()=>qe("FOCUS"),onClose:Ns})]}):r.jsx(Uv,{$lockScroll:W==="MESSAGES",children:r.jsxs(y.Suspense,{fallback:r.jsx(Wv,{children:"Carregando módulo..."}),children:[W==="NETWORK"&&r.jsx(Lv,{units:X,allMachines:Rt,networkDevices:xn,energyByUnit:ao,nowTimestamp:Tn,socketConnected:gt,onOpenUnitInMap:Bi,onOpenInventoryWithFilter:ol,onOpenMachineChatInMap:nd,onRefreshFleet:()=>Ne(e.token,M,I)}),W==="ANALYTICS"&&r.jsx(Ov,{token:e.token,units:X,allMachines:Rt,networkDevices:xn,alerts:Fe,networkAlerts:qn,nowTimestamp:Tn,socketConnected:gt,onOpenInventoryWithFilter:ol,onOpenMachineInMap:Kr,onOpenMonitoring:()=>H("MONITORING"),onOpenEnergy:()=>{so("ENERGY"),H("MONITORING")},onRefreshFleet:()=>Ne(e.token,M,I)}),W==="MESSAGES"&&r.jsx(Fv,{token:e.token,currentUser:e.user,units:X,allMachines:k,alerts:Fe,nowTimestamp:Tn,targetMachineRequest:We,latestMessageEvent:Le,latestAckEvent:Oe,latestDeliveredEvent:D,latestTaskEvent:T,onOpenMachineInMap:Kr,onRefreshUnits:()=>_e.getUnits(e.token).then(p=>Z(p.units||[])).catch(()=>{})}),W==="INVENTORY"&&r.jsx(Pv,{token:e.token,units:X,allMachines:k,networkDevices:xn,networkSyncNonce:Pr,softwareSyncNonce:tr,hardwareSyncNonce:yr,initialTab:Mr,onConsumeInitialTab:()=>br(null),filterRequest:nr,onConsumeFilterRequest:()=>Nt(null),unseenHardwareCount:((gl=e.user)==null?void 0:gl.role)==="ADMIN_N2"?ho:0,onMarkHardwareChangesSeen:td,latestDiscoveryEvent:pt,currentUser:e.user,latestAgentVersion:(ge==null?void 0:ge.latest_version)||"2.18.0-native-exe",inspectedMachineId:kt,onInspectMachine:p=>{p!=null&&p.id&&Kn(Number(p.id))},onOpenMachineInMap:Kr,onOpenUnitInMap:(p,S)=>{const x=X.find(_=>Number(_.id)===Number(p));x&&Bi(x),S&&wr(S)},onUpdateLocation:Di,onRevokeMachine:rl,onDeleteMachine:Ui,onRefreshFleet:()=>Ne(e.token,M,I)}),W==="INVENTORY"&&kt&&Lr&&r.jsxs(r.Fragment,{children:[r.jsx(lw,{onClick:()=>Kn(null),"aria-hidden":"true"}),r.jsx(cw,{"data-inventory-inspector-host":"true",children:r.jsx(Em,{token:e.token,diagnostics:Lr,units:X,chatMessages:jn,taskCatalog:fe,currentUser:e.user||{name:"Operador",role:"VIEWER"},policySyncNonce:It,remoteSyncNonce:An,energySyncNonce:Q,softwareSyncNonce:tr,healthThresholds:io,onManageMachinePolicies:p=>{Nn("POLICIES"),Br(p||null),H("SETTINGS")},onOpenRemoteSettings:()=>{Nn("REMOTE"),H("SETTINGS")},onOpenMachineAudit:((On=e.user)==null?void 0:On.role)==="ADMIN_N2"?p=>{p!=null&&p.id&&(xs({machineId:Number(p.id),hostname:p.hostname||"",ipAddress:p.ip_address||"",unitName:p.unit_name||"",sectorName:p.sector_name||"",nonce:Date.now()}),H("MONITORING"))}:null,onDispatchTask:async(p,S)=>{const x=await Oi(p);return Uo(p),x},onLoadPrinters:Ja,onRefreshTelemetryNow:((qo=e.user)==null?void 0:qo.role)==="DEMO"?null:async p=>{const S=await Za(p);return Uo(p),S},onUpdateMachineAgent:async p=>{const S=await el(p);return Uo(p),S},onSendMessage:async(p,S)=>{const x=await tl(p,S);return Uo(p),x},onAckMessages:async p=>{await nl(p),Yn(S=>S!=null&&S.machine&&Number(S.machine.id)===Number(p)?{...S,machine:{...S.machine,pending_messages_count:0}}:S)},onUpdateLocation:async(p,S)=>{const x=await Di(p,S);return Uo(p),x},onDeleteMachine:async p=>{const S=await Ui(p);return Kn(null),S},onFocusCamera:()=>{xo&&Kr(xo)},onClose:()=>Kn(null)})})]}),W==="MONITORING"&&r.jsx(Mv,{token:e.token,units:X,allMachines:k,alerts:Fe,networkAlerts:qn,currentUser:e.user,latestAuditEvent:xe,auditTargetRequest:pn,onConsumeAuditTarget:()=>xs(null),initialTab:zr,onConsumeInitialTab:()=>so(null),energySyncNonce:Q,unseenAlertsCount:fn,onMarkAlertsSeen:Qs,onOpenMachineInMap:Kr,onOpenEnergySettings:()=>{rn("TARIFF"),Nn("ENERGY"),H("SETTINGS")},onOpenPowerSchedules:()=>{rn("SHUTDOWN"),Nn("ENERGY"),H("SETTINGS")},onRefreshFleet:()=>Ne(e.token,M,I)}),W==="SETTINGS"&&r.jsx(zv,{token:e.token,currentUser:e.user,units:X,allMachines:k,agentInfo:ge,onDownloadAgent:((ea=e.user)==null?void 0:ea.role)==="DEMO"?null:yn,onUpdateAllAgents:((ta=e.user)==null?void 0:ta.role)==="ADMIN_N2"?Fi:null,onRevokeMachine:rl,initialSection:Dr,energyInitialSubTab:gs,policySyncNonce:It,remoteSyncNonce:An,powerSyncNonce:xt,policyTargetMachine:zo,onClearPolicyTarget:()=>Br(null),healthThresholds:io,onHealthThresholdsUpdated:p=>{p&&Mo(p),Ne(e.token,M,I)}})]})}),r.jsxs(Xv,{"aria-label":"Navegação rápida móvel","data-mobile-bottom-nav":"true",children:[r.jsxs(Ma,{type:"button",$active:W==="ANALYTICS",onClick:()=>{ft(!1),H("ANALYTICS")},children:[r.jsx(Du,{size:18}),r.jsx("span",{children:"Dashboard"})]}),r.jsxs(Ma,{type:"button",$active:W==="MAP",onClick:()=>{ft(!1),H("MAP")},children:[r.jsx(zu,{size:18}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(Ma,{type:"button",$active:W==="MESSAGES",$badgeTone:"msg",onClick:()=>{ft(!1),H("MESSAGES")},children:[r.jsx(Hs,{size:18}),r.jsx("span",{children:"Mensagens"}),Ln>0&&r.jsx("span",{className:"b-badge",children:Ln>99?"99+":Ln})]}),r.jsxs(Ma,{type:"button",$active:W==="INVENTORY",onClick:()=>{ft(!1),H("INVENTORY")},children:[r.jsx(Lu,{size:18}),r.jsx("span",{children:"Inventário"})]}),r.jsxs(Ma,{type:"button",$active:W==="NETWORK"||W==="MONITORING"||W==="SETTINGS"||Wt,onClick:()=>ft(p=>!p),children:[r.jsx(lm,{size:18}),r.jsx("span",{children:"Mais"}),fn>0&&r.jsx("span",{className:"b-badge",children:fn>99?"99+":fn})]})]}),Wt&&r.jsx(Yv,{"data-mobile-nav-backdrop":"true",onClick:()=>ft(!1),children:r.jsxs(Qv,{role:"dialog","aria-modal":"true","aria-label":"Menu de navegação Pulso RMM","data-mobile-nav-sheet":"true",onClick:p=>p.stopPropagation(),children:[r.jsxs("div",{className:"m-sheet-head",children:[r.jsxs(Wm,{children:[r.jsx(Hc,{size:24}),r.jsxs("div",{className:"brand-copy",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx("span",{style:{fontSize:"0.7rem",color:ce.colors.textSecondary},children:gt?"Tempo real ativo":"Reconectando"})]})]}),r.jsx(Ju,{type:"button",$iconOnly:!0,onClick:()=>ft(!1),"aria-label":"Fechar menu",style:{width:38,height:38},children:r.jsx(Rr,{size:18})})]}),r.jsxs("div",{className:"m-user-card",children:[r.jsx("span",{className:"m-avatar",children:Um(e.user.name)}),r.jsxs("div",{className:"m-user-meta",children:[r.jsx("span",{className:"m-user-name",children:Oc(e.user.name)}),r.jsxs("span",{className:"m-user-role",children:[Xu[e.user.role]||e.user.role," · ",e.user.email]})]})]}),r.jsxs("div",{className:"m-nav-list",children:[r.jsx("span",{className:"m-nav-section-label",children:"Módulos"}),r.jsx(fr,{type:"button",$active:W==="ANALYTICS",onClick:()=>{H("ANALYTICS"),ft(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Du,{size:17}),r.jsx("span",{children:"Dashboard"})]})}),r.jsx(fr,{type:"button",$active:W==="NETWORK",onClick:()=>{H("NETWORK"),ft(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Qa,{size:17}),r.jsx("span",{children:"Rede (NOC)"})]})}),r.jsx(fr,{type:"button",$active:W==="MAP",onClick:()=>{H("MAP"),ft(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(zu,{size:17}),r.jsx("span",{children:"Mapa 3D"})]})}),r.jsxs(fr,{type:"button",$active:W==="MESSAGES",onClick:()=>{H("MESSAGES"),ft(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(Hs,{size:17}),r.jsx("span",{children:"Mensagens"})]}),Ln>0&&r.jsx("span",{className:"item-badge msg",children:Ln})]}),r.jsx(fr,{type:"button",$active:W==="INVENTORY",onClick:()=>{H("INVENTORY"),ft(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Lu,{size:17}),r.jsx("span",{children:"Inventário"})]})}),r.jsxs(fr,{type:"button",$active:W==="MONITORING",onClick:()=>{H("MONITORING"),ft(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(im,{size:17}),r.jsx("span",{children:"Monitoramento"})]}),fn>0&&r.jsx("span",{className:"item-badge",children:fn})]}),r.jsx(fr,{type:"button",$active:W==="SETTINGS",onClick:()=>{H("SETTINGS"),ft(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Ou,{size:17}),r.jsx("span",{children:"Configurações"})]})}),B&&W==="MAP"&&r.jsxs(r.Fragment,{children:[r.jsx("span",{className:"m-nav-section-label",children:"Unidade atual"}),r.jsx(fr,{type:"button",onClick:()=>{ft(!1),re("CREATE_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Mu,{size:17}),r.jsx("span",{children:"Nova unidade de saúde"})]})}),be&&r.jsx(fr,{type:"button",onClick:()=>{ft(!1),re("EDIT_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(zc,{size:17}),r.jsx("span",{children:"Editar unidade selecionada"})]})})]})]}),r.jsxs("div",{className:"m-sheet-footer",children:[((na=e.user)==null?void 0:na.role)!=="DEMO"&&r.jsx(fr,{type:"button",onClick:()=>{ft(!1),yn()},children:r.jsxs("span",{className:"item-left",children:[r.jsx(om,{size:17}),r.jsx("span",{children:"Baixar Agente (.exe)"})]})}),((ra=e.user)==null?void 0:ra.role)==="ADMIN_N2"&&r.jsx(fr,{type:"button",onClick:()=>{ft(!1),Nn("AGENTS"),H("SETTINGS")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(vp,{size:17}),r.jsx("span",{children:"Atualizar agentes (OTA)"})]})}),r.jsx(fr,{type:"button",$danger:!0,onClick:()=>{ft(!1),on("")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(sm,{size:17}),r.jsx("span",{children:"Encerrar sessão"})]})})]})]})})]}),r.jsx($v,{isOpen:Xt.isOpen,initialMode:Xt.mode,units:X,activeUnit:be,targetSector:Xt.targetSector,machines:at,onClose:Re,onCreateUnit:Wi,onUpdateUnit:ks,onDeleteUnit:ll,onCreateSector:Wo,onUpdateSector:id,onDeleteSector:ad,onApplyCorporateTemplate:((ti=e.user)==null?void 0:ti.role)==="ADMIN_N2"?al:null,onReorganizeUnitLayout:((xl=e.user)==null?void 0:xl.role)==="ADMIN_N2"?qi:null,defaultFloorLevel:Je!=="ALL"?Number(Je):1}),lo&&W==="MAP"&&r.jsx(tv,{token:e.token,deviceId:lo,currentUser:e.user,syncNonce:Pr,onClose:()=>wr(null),onDeletedDevice:()=>{wr(null),Ne(e.token,M,I)},onUpdatedDevice:()=>Ne(e.token,M,I),onOpenProbeMachine:p=>{wr(null);const S=k.find(x=>Number(x.id)===Number(p));S&&Kr(S)}}),m&&r.jsx(nw,{onClick:()=>v(!1),children:r.jsxs(rw,{onClick:p=>p.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Busca rápida global","data-global-search-modal":"true",children:[r.jsxs("div",{className:"qs-input-row",children:[r.jsx(Va,{size:16}),r.jsx("input",{ref:me,type:"text",placeholder:"Buscar estação por hostname, usuário, IP, MAC, serial ou impressora...",value:w,onChange:p=>{q(p.target.value),L(0)},onKeyDown:p=>{p.key==="ArrowDown"?(p.preventDefault(),L(S=>sr.length===0?0:(S+1)%sr.length)):p.key==="ArrowUp"?(p.preventDefault(),L(S=>sr.length===0?0:(S-1+sr.length)%sr.length)):p.key==="Enter"&&sr[P]&&(p.preventDefault(),sl(sr[P]))}}),r.jsx("kbd",{children:"ESC"})]}),r.jsx("div",{className:"qs-list",children:sr.length===0?r.jsxs("div",{className:"qs-empty",children:["Nenhuma estação ou ativo de rede encontrado para “",w,"”."]}):sr.map((p,S)=>r.jsxs(ow,{type:"button",$dot:p.dot,$active:S===P,onMouseEnter:()=>L(S),onClick:()=>sl(p),children:[r.jsxs("span",{className:"qr-left",children:[r.jsx("span",{className:"qr-dot"}),r.jsxs("span",{className:"qr-copy",children:[r.jsx("span",{className:"qr-title",children:p.title}),r.jsx("span",{className:"qr-sub",children:p.subtitle||"Sem unidade vinculada"})]})]}),r.jsx("span",{className:"qr-right",children:p.right})]},p.key))}),r.jsxs("div",{className:"qs-foot",children:[r.jsx("span",{children:"↑↓ navegar · Enter abrir no Mapa 3D"}),r.jsxs("span",{children:[sr.length," resultado(s)"]})]})]})}),((yl=e.user)==null?void 0:yl.role)==="ADMIN_N2"&&st&&r.jsxs(Ew,{role:"status","aria-live":"polite",$downgrade:!!st.has_downgrade,children:[r.jsxs("div",{className:"toast-head",children:[r.jsxs("span",{className:"toast-badge",children:[r.jsx(ps,{size:13}),st.has_downgrade?"REDUÇÃO / REMOÇÃO DE HARDWARE":"ALTERAÇÃO DE HARDWARE"]}),r.jsx("span",{className:"toast-host",children:st.hostname||`PC #${st.machine_id||""}`})]}),r.jsx("div",{className:"toast-msg",children:st.summary||"Alteração física de hardware detectada pela telemetria."}),r.jsxs("div",{className:"toast-actions",children:[r.jsx("button",{type:"button",className:"toast-btn",onClick:()=>vr(null),children:"Fechar"}),r.jsx("button",{type:"button",className:"toast-btn primary",onClick:()=>{br("CHANGES"),H("INVENTORY"),vr(null)},children:"Ver alterações"})]})]})]})}class Iw extends nn.Component{constructor(i){super(i);Ch(this,"handleReload",()=>{window.location.reload()});this.state={hasError:!1,isChunkError:!1,errorMessage:""}}static getDerivedStateFromError(i){return{hasError:!0,isChunkError:fp(i),errorMessage:String((i==null?void 0:i.message)||i||"")}}componentDidCatch(i){fp(i)&&Pp()}render(){if(!this.state.hasError)return this.props.children;const{isChunkError:i,errorMessage:l}=this.state;return r.jsx("div",{style:{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#F6F7F5",padding:"24px",fontFamily:"'IBM Plex Sans', system-ui, -apple-system, sans-serif",color:"#1E2420"},children:r.jsxs("div",{style:{width:"100%",maxWidth:"460px",background:"#FFFFFF",border:"1px solid rgba(30, 36, 32, 0.12)",borderRadius:"14px",padding:"28px",boxShadow:"0 12px 32px rgba(17, 24, 20, 0.08)"},children:[r.jsx("div",{style:{display:"inline-flex",alignItems:"center",gap:"8px",padding:"4px 10px",borderRadius:"999px",background:"rgba(45, 106, 79, 0.1)",color:"#2D6A4F",fontSize:"0.75rem",fontWeight:600,marginBottom:"14px"},children:"Pulso RMM · Atualização do Painel"}),r.jsx("h1",{style:{margin:"0 0 10px",fontSize:"1.2rem",fontWeight:700,color:"#1E2420"},children:i?"Nova versão do painel disponível":"Não foi possível renderizar esta tela"}),r.jsx("p",{style:{margin:"0 0 18px",fontSize:"0.9rem",lineHeight:1.55,color:"#526056"},children:i?"O servidor recebeu uma atualização enquanto esta aba estava aberta. Recarregue o painel para baixar os arquivos mais recentes.":"Ocorreu uma falha inesperada ao carregar este módulo. Clique abaixo para recarregar o painel com segurança."}),!i&&l&&r.jsx("div",{style:{marginBottom:"18px",padding:"10px 12px",borderRadius:"8px",background:"#F6F7F5",border:"1px solid rgba(30, 36, 32, 0.09)",fontFamily:"'IBM Plex Mono', monospace",fontSize:"0.76rem",color:"#526056",wordBreak:"break-word"},children:l}),r.jsx("button",{type:"button",onClick:this.handleReload,style:{width:"100%",padding:"11px 16px",border:"none",borderRadius:"8px",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.9rem",fontWeight:600,cursor:"pointer"},children:"Recarregar painel"})]})})}}dy();Yx.createRoot(document.getElementById("root")).render(r.jsx(nn.StrictMode,{children:r.jsx(Iw,{children:r.jsx(Cw,{})})}));export{F1 as $,_e as A,qc as B,H1 as C,Ug as D,Va as E,Rv as F,Cm as G,Wc as H,am as I,Fg as J,Ou as K,Mu as L,Ba as M,$m as N,Ib as O,Gc as P,tv as Q,nn as R,Bw as S,Rr as T,hr as U,qs as V,Iv as W,Ii as X,Ei as Y,Vs as Z,Tp as _,Lc as a,to as a0,om as a1,Da as a2,bp as a3,yc as a4,um as a5,u1 as a6,Tw as a7,i1 as a8,_i as a9,Dw as aA,h1 as aB,s1 as aC,Hu as aD,Dg as aE,zc as aa,Vc as ab,$i as ac,Qa as ad,Ga as ae,Dp as af,Lu as ag,Mw as ah,Lg as ai,_a as aj,o1 as ak,Pw as al,d1 as am,Aw as an,Og as ao,vp as ap,Uc as aq,B1 as ar,Hc as as,Mt as at,zw as au,Lw as av,Ow as aw,Fw as ax,ce as ay,zu as az,Ar as b,Uw as c,Hg as d,Hs as e,le as f,Wg as g,E as h,Hw as i,r as j,p1 as k,ps as l,fs as m,To as n,f1 as o,ji as p,Gg as q,y as r,Vw as s,Fu as t,rm as u,Ww as v,D1 as w,Yx as x,jp as y,Dx as z};
