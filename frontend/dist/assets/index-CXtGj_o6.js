const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DigitalTwin3D-qhLOaoTD.js","assets/assetLoader-hglOoLBf.js","assets/ModelShowcase-C0WY0ykn.js","assets/InventoryView-6osJqefv.js","assets/FleetChartsPanel-BCZbRlL0.js","assets/MonitoringAuditView-CCXZmqIX.js","assets/RemoteRecordingPlayerModal-C4MT_FTk.js","assets/SettingsView-3NIDYEbY.js","assets/NetworkOverviewView-CwferYDs.js"])))=>i.map(i=>d[i]);
var Lx=Object.defineProperty;var Ox=(e,o,i)=>o in e?Lx(e,o,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[o]=i;var Eh=(e,o,i)=>Ox(e,typeof o!="symbol"?o+"":o,i);(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))l(u);new MutationObserver(u=>{for(const p of u)if(p.type==="childList")for(const m of p.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&l(m)}).observe(document,{childList:!0,subtree:!0});function i(u){const p={};return u.integrity&&(p.integrity=u.integrity),u.referrerPolicy&&(p.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?p.credentials="include":u.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function l(u){if(u.ep)return;u.ep=!0;const p=i(u);fetch(u.href,p)}})();function Fx(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var fu={exports:{}},xa={},hu={exports:{}},Je={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ch;function Dx(){if(Ch)return Je;Ch=1;var e=Symbol.for("react.element"),o=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),p=Symbol.for("react.provider"),m=Symbol.for("react.context"),v=Symbol.for("react.forward_ref"),S=Symbol.for("react.suspense"),G=Symbol.for("react.memo"),P=Symbol.for("react.lazy"),L=Symbol.iterator;function J(g){return g===null||typeof g!="object"?null:(g=L&&g[L]||g["@@iterator"],typeof g=="function"?g:null)}var me={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},X=Object.assign,Z={};function M(g,H,ue){this.props=g,this.context=H,this.refs=Z,this.updater=ue||me}M.prototype.isReactComponent={},M.prototype.setState=function(g,H){if(typeof g!="object"&&typeof g!="function"&&g!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,g,H,"setState")},M.prototype.forceUpdate=function(g){this.updater.enqueueForceUpdate(this,g,"forceUpdate")};function K(){}K.prototype=M.prototype;function k(g,H,ue){this.props=g,this.context=H,this.refs=Z,this.updater=ue||me}var $=k.prototype=new K;$.constructor=k,X($,M.prototype),$.isPureReactComponent=!0;var q=Array.isArray,V=Object.prototype.hasOwnProperty,ge={current:null},te={key:!0,ref:!0,__self:!0,__source:!0};function ye(g,H,ue){var pe,je={},Pe=null,le=null;if(H!=null)for(pe in H.ref!==void 0&&(le=H.ref),H.key!==void 0&&(Pe=""+H.key),H)V.call(H,pe)&&!te.hasOwnProperty(pe)&&(je[pe]=H[pe]);var xe=arguments.length-2;if(xe===1)je.children=ue;else if(1<xe){for(var He=Array(xe),Fe=0;Fe<xe;Fe++)He[Fe]=arguments[Fe+2];je.children=He}if(g&&g.defaultProps)for(pe in xe=g.defaultProps,xe)je[pe]===void 0&&(je[pe]=xe[pe]);return{$$typeof:e,type:g,key:Pe,ref:le,props:je,_owner:ge.current}}function A(g,H){return{$$typeof:e,type:g.type,key:H,ref:g.ref,props:g.props,_owner:g._owner}}function We(g){return typeof g=="object"&&g!==null&&g.$$typeof===e}function ve(g){var H={"=":"=0",":":"=2"};return"$"+g.replace(/[=:]/g,function(ue){return H[ue]})}var Le=/\/+/g;function ae(g,H){return typeof g=="object"&&g!==null&&g.key!=null?ve(""+g.key):H.toString(36)}function Oe(g,H,ue,pe,je){var Pe=typeof g;(Pe==="undefined"||Pe==="boolean")&&(g=null);var le=!1;if(g===null)le=!0;else switch(Pe){case"string":case"number":le=!0;break;case"object":switch(g.$$typeof){case e:case o:le=!0}}if(le)return le=g,je=je(le),g=pe===""?"."+ae(le,0):pe,q(je)?(ue="",g!=null&&(ue=g.replace(Le,"$&/")+"/"),Oe(je,H,ue,"",function(Fe){return Fe})):je!=null&&(We(je)&&(je=A(je,ue+(!je.key||le&&le.key===je.key?"":(""+je.key).replace(Le,"$&/")+"/")+g)),H.push(je)),1;if(le=0,pe=pe===""?".":pe+":",q(g))for(var xe=0;xe<g.length;xe++){Pe=g[xe];var He=pe+ae(Pe,xe);le+=Oe(Pe,H,ue,He,je)}else if(He=J(g),typeof He=="function")for(g=He.call(g),xe=0;!(Pe=g.next()).done;)Pe=Pe.value,He=pe+ae(Pe,xe++),le+=Oe(Pe,H,ue,He,je);else if(Pe==="object")throw H=String(g),Error("Objects are not valid as a React child (found: "+(H==="[object Object]"?"object with keys {"+Object.keys(g).join(", ")+"}":H)+"). If you meant to render a collection of children, use an array instead.");return le}function it(g,H,ue){if(g==null)return g;var pe=[],je=0;return Oe(g,pe,"","",function(Pe){return H.call(ue,Pe,je++)}),pe}function F(g){if(g._status===-1){var H=g._result;H=H(),H.then(function(ue){(g._status===0||g._status===-1)&&(g._status=1,g._result=ue)},function(ue){(g._status===0||g._status===-1)&&(g._status=2,g._result=ue)}),g._status===-1&&(g._status=0,g._result=H)}if(g._status===1)return g._result.default;throw g._result}var Te={current:null},T={transition:null},W={ReactCurrentDispatcher:Te,ReactCurrentBatchConfig:T,ReactCurrentOwner:ge};function I(){throw Error("act(...) is not supported in production builds of React.")}return Je.Children={map:it,forEach:function(g,H,ue){it(g,function(){H.apply(this,arguments)},ue)},count:function(g){var H=0;return it(g,function(){H++}),H},toArray:function(g){return it(g,function(H){return H})||[]},only:function(g){if(!We(g))throw Error("React.Children.only expected to receive a single React element child.");return g}},Je.Component=M,Je.Fragment=i,Je.Profiler=u,Je.PureComponent=k,Je.StrictMode=l,Je.Suspense=S,Je.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=W,Je.act=I,Je.cloneElement=function(g,H,ue){if(g==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+g+".");var pe=X({},g.props),je=g.key,Pe=g.ref,le=g._owner;if(H!=null){if(H.ref!==void 0&&(Pe=H.ref,le=ge.current),H.key!==void 0&&(je=""+H.key),g.type&&g.type.defaultProps)var xe=g.type.defaultProps;for(He in H)V.call(H,He)&&!te.hasOwnProperty(He)&&(pe[He]=H[He]===void 0&&xe!==void 0?xe[He]:H[He])}var He=arguments.length-2;if(He===1)pe.children=ue;else if(1<He){xe=Array(He);for(var Fe=0;Fe<He;Fe++)xe[Fe]=arguments[Fe+2];pe.children=xe}return{$$typeof:e,type:g.type,key:je,ref:Pe,props:pe,_owner:le}},Je.createContext=function(g){return g={$$typeof:m,_currentValue:g,_currentValue2:g,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},g.Provider={$$typeof:p,_context:g},g.Consumer=g},Je.createElement=ye,Je.createFactory=function(g){var H=ye.bind(null,g);return H.type=g,H},Je.createRef=function(){return{current:null}},Je.forwardRef=function(g){return{$$typeof:v,render:g}},Je.isValidElement=We,Je.lazy=function(g){return{$$typeof:P,_payload:{_status:-1,_result:g},_init:F}},Je.memo=function(g,H){return{$$typeof:G,type:g,compare:H===void 0?null:H}},Je.startTransition=function(g){var H=T.transition;T.transition={};try{g()}finally{T.transition=H}},Je.unstable_act=I,Je.useCallback=function(g,H){return Te.current.useCallback(g,H)},Je.useContext=function(g){return Te.current.useContext(g)},Je.useDebugValue=function(){},Je.useDeferredValue=function(g){return Te.current.useDeferredValue(g)},Je.useEffect=function(g,H){return Te.current.useEffect(g,H)},Je.useId=function(){return Te.current.useId()},Je.useImperativeHandle=function(g,H,ue){return Te.current.useImperativeHandle(g,H,ue)},Je.useInsertionEffect=function(g,H){return Te.current.useInsertionEffect(g,H)},Je.useLayoutEffect=function(g,H){return Te.current.useLayoutEffect(g,H)},Je.useMemo=function(g,H){return Te.current.useMemo(g,H)},Je.useReducer=function(g,H,ue){return Te.current.useReducer(g,H,ue)},Je.useRef=function(g){return Te.current.useRef(g)},Je.useState=function(g){return Te.current.useState(g)},Je.useSyncExternalStore=function(g,H,ue){return Te.current.useSyncExternalStore(g,H,ue)},Je.useTransition=function(){return Te.current.useTransition()},Je.version="18.3.1",Je}var $h;function hp(){return $h||($h=1,hu.exports=Dx()),hu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ih;function Bx(){if(Ih)return xa;Ih=1;var e=hp(),o=Symbol.for("react.element"),i=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,u=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,p={key:!0,ref:!0,__self:!0,__source:!0};function m(v,S,G){var P,L={},J=null,me=null;G!==void 0&&(J=""+G),S.key!==void 0&&(J=""+S.key),S.ref!==void 0&&(me=S.ref);for(P in S)l.call(S,P)&&!p.hasOwnProperty(P)&&(L[P]=S[P]);if(v&&v.defaultProps)for(P in S=v.defaultProps,S)L[P]===void 0&&(L[P]=S[P]);return{$$typeof:o,type:v,key:J,ref:me,props:L,_owner:u.current}}return xa.Fragment=i,xa.jsx=m,xa.jsxs=m,xa}var Rh;function Hx(){return Rh||(Rh=1,fu.exports=Bx()),fu.exports}var r=Hx(),y=hp();const Xt=Fx(y);var Yl={},mu={exports:{}},Fn={},gu={exports:{}},xu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ah;function Ux(){return Ah||(Ah=1,(function(e){function o(T,W){var I=T.length;T.push(W);e:for(;0<I;){var g=I-1>>>1,H=T[g];if(0<u(H,W))T[g]=W,T[I]=H,I=g;else break e}}function i(T){return T.length===0?null:T[0]}function l(T){if(T.length===0)return null;var W=T[0],I=T.pop();if(I!==W){T[0]=I;e:for(var g=0,H=T.length,ue=H>>>1;g<ue;){var pe=2*(g+1)-1,je=T[pe],Pe=pe+1,le=T[Pe];if(0>u(je,I))Pe<H&&0>u(le,je)?(T[g]=le,T[Pe]=I,g=Pe):(T[g]=je,T[pe]=I,g=pe);else if(Pe<H&&0>u(le,I))T[g]=le,T[Pe]=I,g=Pe;else break e}}return W}function u(T,W){var I=T.sortIndex-W.sortIndex;return I!==0?I:T.id-W.id}if(typeof performance=="object"&&typeof performance.now=="function"){var p=performance;e.unstable_now=function(){return p.now()}}else{var m=Date,v=m.now();e.unstable_now=function(){return m.now()-v}}var S=[],G=[],P=1,L=null,J=3,me=!1,X=!1,Z=!1,M=typeof setTimeout=="function"?setTimeout:null,K=typeof clearTimeout=="function"?clearTimeout:null,k=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function $(T){for(var W=i(G);W!==null;){if(W.callback===null)l(G);else if(W.startTime<=T)l(G),W.sortIndex=W.expirationTime,o(S,W);else break;W=i(G)}}function q(T){if(Z=!1,$(T),!X)if(i(S)!==null)X=!0,F(V);else{var W=i(G);W!==null&&Te(q,W.startTime-T)}}function V(T,W){X=!1,Z&&(Z=!1,K(ye),ye=-1),me=!0;var I=J;try{for($(W),L=i(S);L!==null&&(!(L.expirationTime>W)||T&&!ve());){var g=L.callback;if(typeof g=="function"){L.callback=null,J=L.priorityLevel;var H=g(L.expirationTime<=W);W=e.unstable_now(),typeof H=="function"?L.callback=H:L===i(S)&&l(S),$(W)}else l(S);L=i(S)}if(L!==null)var ue=!0;else{var pe=i(G);pe!==null&&Te(q,pe.startTime-W),ue=!1}return ue}finally{L=null,J=I,me=!1}}var ge=!1,te=null,ye=-1,A=5,We=-1;function ve(){return!(e.unstable_now()-We<A)}function Le(){if(te!==null){var T=e.unstable_now();We=T;var W=!0;try{W=te(!0,T)}finally{W?ae():(ge=!1,te=null)}}else ge=!1}var ae;if(typeof k=="function")ae=function(){k(Le)};else if(typeof MessageChannel<"u"){var Oe=new MessageChannel,it=Oe.port2;Oe.port1.onmessage=Le,ae=function(){it.postMessage(null)}}else ae=function(){M(Le,0)};function F(T){te=T,ge||(ge=!0,ae())}function Te(T,W){ye=M(function(){T(e.unstable_now())},W)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(T){T.callback=null},e.unstable_continueExecution=function(){X||me||(X=!0,F(V))},e.unstable_forceFrameRate=function(T){0>T||125<T?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):A=0<T?Math.floor(1e3/T):5},e.unstable_getCurrentPriorityLevel=function(){return J},e.unstable_getFirstCallbackNode=function(){return i(S)},e.unstable_next=function(T){switch(J){case 1:case 2:case 3:var W=3;break;default:W=J}var I=J;J=W;try{return T()}finally{J=I}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(T,W){switch(T){case 1:case 2:case 3:case 4:case 5:break;default:T=3}var I=J;J=T;try{return W()}finally{J=I}},e.unstable_scheduleCallback=function(T,W,I){var g=e.unstable_now();switch(typeof I=="object"&&I!==null?(I=I.delay,I=typeof I=="number"&&0<I?g+I:g):I=g,T){case 1:var H=-1;break;case 2:H=250;break;case 5:H=1073741823;break;case 4:H=1e4;break;default:H=5e3}return H=I+H,T={id:P++,callback:W,priorityLevel:T,startTime:I,expirationTime:H,sortIndex:-1},I>g?(T.sortIndex=I,o(G,T),i(S)===null&&T===i(G)&&(Z?(K(ye),ye=-1):Z=!0,Te(q,I-g))):(T.sortIndex=H,o(S,T),X||me||(X=!0,F(V))),T},e.unstable_shouldYield=ve,e.unstable_wrapCallback=function(T){var W=J;return function(){var I=J;J=W;try{return T.apply(this,arguments)}finally{J=I}}}})(xu)),xu}var Th;function Wx(){return Th||(Th=1,gu.exports=Ux()),gu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ph;function Vx(){if(Ph)return Fn;Ph=1;var e=hp(),o=Wx();function i(t){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+t,s=1;s<arguments.length;s++)n+="&args[]="+encodeURIComponent(arguments[s]);return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var l=new Set,u={};function p(t,n){m(t,n),m(t+"Capture",n)}function m(t,n){for(u[t]=n,t=0;t<n.length;t++)l.add(n[t])}var v=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),S=Object.prototype.hasOwnProperty,G=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,P={},L={};function J(t){return S.call(L,t)?!0:S.call(P,t)?!1:G.test(t)?L[t]=!0:(P[t]=!0,!1)}function me(t,n,s,a){if(s!==null&&s.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return a?!1:s!==null?!s.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function X(t,n,s,a){if(n===null||typeof n>"u"||me(t,n,s,a))return!0;if(a)return!1;if(s!==null)switch(s.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function Z(t,n,s,a,c,d,f){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=a,this.attributeNamespace=c,this.mustUseProperty=s,this.propertyName=t,this.type=n,this.sanitizeURL=d,this.removeEmptyString=f}var M={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){M[t]=new Z(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var n=t[0];M[n]=new Z(n,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){M[t]=new Z(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){M[t]=new Z(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){M[t]=new Z(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){M[t]=new Z(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){M[t]=new Z(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){M[t]=new Z(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){M[t]=new Z(t,5,!1,t.toLowerCase(),null,!1,!1)});var K=/[\-:]([a-z])/g;function k(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var n=t.replace(K,k);M[n]=new Z(n,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var n=t.replace(K,k);M[n]=new Z(n,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var n=t.replace(K,k);M[n]=new Z(n,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){M[t]=new Z(t,1,!1,t.toLowerCase(),null,!1,!1)}),M.xlinkHref=new Z("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){M[t]=new Z(t,1,!1,t.toLowerCase(),null,!0,!0)});function $(t,n,s,a){var c=M.hasOwnProperty(n)?M[n]:null;(c!==null?c.type!==0:a||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(X(n,s,c,a)&&(s=null),a||c===null?J(n)&&(s===null?t.removeAttribute(n):t.setAttribute(n,""+s)):c.mustUseProperty?t[c.propertyName]=s===null?c.type===3?!1:"":s:(n=c.attributeName,a=c.attributeNamespace,s===null?t.removeAttribute(n):(c=c.type,s=c===3||c===4&&s===!0?"":""+s,a?t.setAttributeNS(a,n,s):t.setAttribute(n,s))))}var q=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,V=Symbol.for("react.element"),ge=Symbol.for("react.portal"),te=Symbol.for("react.fragment"),ye=Symbol.for("react.strict_mode"),A=Symbol.for("react.profiler"),We=Symbol.for("react.provider"),ve=Symbol.for("react.context"),Le=Symbol.for("react.forward_ref"),ae=Symbol.for("react.suspense"),Oe=Symbol.for("react.suspense_list"),it=Symbol.for("react.memo"),F=Symbol.for("react.lazy"),Te=Symbol.for("react.offscreen"),T=Symbol.iterator;function W(t){return t===null||typeof t!="object"?null:(t=T&&t[T]||t["@@iterator"],typeof t=="function"?t:null)}var I=Object.assign,g;function H(t){if(g===void 0)try{throw Error()}catch(s){var n=s.stack.trim().match(/\n( *(at )?)/);g=n&&n[1]||""}return`
`+g+t}var ue=!1;function pe(t,n){if(!t||ue)return"";ue=!0;var s=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(O){var a=O}Reflect.construct(t,[],n)}else{try{n.call()}catch(O){a=O}t.call(n.prototype)}else{try{throw Error()}catch(O){a=O}t()}}catch(O){if(O&&a&&typeof O.stack=="string"){for(var c=O.stack.split(`
`),d=a.stack.split(`
`),f=c.length-1,b=d.length-1;1<=f&&0<=b&&c[f]!==d[b];)b--;for(;1<=f&&0<=b;f--,b--)if(c[f]!==d[b]){if(f!==1||b!==1)do if(f--,b--,0>b||c[f]!==d[b]){var j=`
`+c[f].replace(" at new "," at ");return t.displayName&&j.includes("<anonymous>")&&(j=j.replace("<anonymous>",t.displayName)),j}while(1<=f&&0<=b);break}}}finally{ue=!1,Error.prepareStackTrace=s}return(t=t?t.displayName||t.name:"")?H(t):""}function je(t){switch(t.tag){case 5:return H(t.type);case 16:return H("Lazy");case 13:return H("Suspense");case 19:return H("SuspenseList");case 0:case 2:case 15:return t=pe(t.type,!1),t;case 11:return t=pe(t.type.render,!1),t;case 1:return t=pe(t.type,!0),t;default:return""}}function Pe(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case te:return"Fragment";case ge:return"Portal";case A:return"Profiler";case ye:return"StrictMode";case ae:return"Suspense";case Oe:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case ve:return(t.displayName||"Context")+".Consumer";case We:return(t._context.displayName||"Context")+".Provider";case Le:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case it:return n=t.displayName||null,n!==null?n:Pe(t.type)||"Memo";case F:n=t._payload,t=t._init;try{return Pe(t(n))}catch{}}return null}function le(t){var n=t.type;switch(t.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=n.render,t=t.displayName||t.name||"",n.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Pe(n);case 8:return n===ye?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function xe(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function He(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Fe(t){var n=He(t)?"checked":"value",s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n),a=""+t[n];if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var c=s.get,d=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(f){a=""+f,d.call(this,f)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(f){a=""+f},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Rt(t){t._valueTracker||(t._valueTracker=Fe(t))}function pt(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var s=n.getValue(),a="";return t&&(a=He(t)?t.checked?"true":"false":t.value),t=a,t!==s?(n.setValue(t),!0):!1}function Dt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Ke(t,n){var s=n.checked;return I({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:s??t._wrapperState.initialChecked})}function Ge(t,n){var s=n.defaultValue==null?"":n.defaultValue,a=n.checked!=null?n.checked:n.defaultChecked;s=xe(n.value!=null?n.value:s),t._wrapperState={initialChecked:a,initialValue:s,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function Xe(t,n){n=n.checked,n!=null&&$(t,"checked",n,!1)}function Ue(t,n){Xe(t,n);var s=xe(n.value),a=n.type;if(s!=null)a==="number"?(s===0&&t.value===""||t.value!=s)&&(t.value=""+s):t.value!==""+s&&(t.value=""+s);else if(a==="submit"||a==="reset"){t.removeAttribute("value");return}n.hasOwnProperty("value")?U(t,n.type,s):n.hasOwnProperty("defaultValue")&&U(t,n.type,xe(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(t.defaultChecked=!!n.defaultChecked)}function Vt(t,n,s){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var a=n.type;if(!(a!=="submit"&&a!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+t._wrapperState.initialValue,s||n===t.value||(t.value=n),t.defaultValue=n}s=t.name,s!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,s!==""&&(t.name=s)}function U(t,n,s){(n!=="number"||Dt(t.ownerDocument)!==t)&&(s==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+s&&(t.defaultValue=""+s))}var De=Array.isArray;function Ye(t,n,s,a){if(t=t.options,n){n={};for(var c=0;c<s.length;c++)n["$"+s[c]]=!0;for(s=0;s<t.length;s++)c=n.hasOwnProperty("$"+t[s].value),t[s].selected!==c&&(t[s].selected=c),c&&a&&(t[s].defaultSelected=!0)}else{for(s=""+xe(s),n=null,c=0;c<t.length;c++){if(t[c].value===s){t[c].selected=!0,a&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function _t(t,n){if(n.dangerouslySetInnerHTML!=null)throw Error(i(91));return I({},n,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Ze(t,n){var s=n.value;if(s==null){if(s=n.children,n=n.defaultValue,s!=null){if(n!=null)throw Error(i(92));if(De(s)){if(1<s.length)throw Error(i(93));s=s[0]}n=s}n==null&&(n=""),s=n}t._wrapperState={initialValue:xe(s)}}function on(t,n){var s=xe(n.value),a=xe(n.defaultValue);s!=null&&(s=""+s,s!==t.value&&(t.value=s),n.defaultValue==null&&t.defaultValue!==s&&(t.defaultValue=s)),a!=null&&(t.defaultValue=""+a)}function rt(t){var n=t.textContent;n===t._wrapperState.initialValue&&n!==""&&n!==null&&(t.value=n)}function At(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function jt(t,n){return t==null||t==="http://www.w3.org/1999/xhtml"?At(n):t==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Rn,sn=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,s,a,c){MSApp.execUnsafeLocalFunction(function(){return t(n,s,a,c)})}:t})(function(t,n){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=n;else{for(Rn=Rn||document.createElement("div"),Rn.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=Rn.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;n.firstChild;)t.appendChild(n.firstChild)}});function Lt(t,n){if(n){var s=t.firstChild;if(s&&s===t.lastChild&&s.nodeType===3){s.nodeValue=n;return}}t.textContent=n}var Ot={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Xn=["Webkit","ms","Moz","O"];Object.keys(Ot).forEach(function(t){Xn.forEach(function(n){n=n+t.charAt(0).toUpperCase()+t.substring(1),Ot[n]=Ot[t]})});function Bn(t,n,s){return n==null||typeof n=="boolean"||n===""?"":s||typeof n!="number"||n===0||Ot.hasOwnProperty(t)&&Ot[t]?(""+n).trim():n+"px"}function hn(t,n){t=t.style;for(var s in n)if(n.hasOwnProperty(s)){var a=s.indexOf("--")===0,c=Bn(s,n[s],a);s==="float"&&(s="cssFloat"),a?t.setProperty(s,c):t[s]=c}}var Tt=I({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Hn(t,n){if(n){if(Tt[t]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(i(137,t));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(i(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(i(61))}if(n.style!=null&&typeof n.style!="object")throw Error(i(62))}}function mr(t,n){if(t.indexOf("-")===-1)return typeof n.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ar=null;function et(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Y=null,Ve=null,mt=null;function Ws(t){if(t=na(t)){if(typeof Y!="function")throw Error(i(280));var n=t.stateNode;n&&(n=dl(n),Y(t.stateNode,t.type,n))}}function Tr(t){Ve?mt?mt.push(t):mt=[t]:Ve=t}function to(){if(Ve){var t=Ve,n=mt;if(mt=Ve=null,Ws(t),n)for(t=0;t<n.length;t++)Ws(n[t])}}function gr(t,n){return t(n)}function no(){}var Pr=!1;function xr(t,n,s){if(Pr)return t(n,s);Pr=!0;try{return gr(t,n,s)}finally{Pr=!1,(Ve!==null||mt!==null)&&(no(),to())}}function Mr(t,n){var s=t.stateNode;if(s===null)return null;var a=dl(s);if(a===null)return null;s=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break e;default:t=!1}if(t)return null;if(s&&typeof s!="function")throw Error(i(231,n,typeof s));return s}var ro=!1;if(v)try{var an={};Object.defineProperty(an,"passive",{get:function(){ro=!0}}),window.addEventListener("test",an,an),window.removeEventListener("test",an,an)}catch{ro=!1}function bt(t,n,s,a,c,d,f,b,j){var O=Array.prototype.slice.call(arguments,3);try{n.apply(s,O)}catch(oe){this.onError(oe)}}var Bt=!1,oo=null,zr=!1,Lr=null,wn={onError:function(t){Bt=!0,oo=t}};function yr(t,n,s,a,c,d,f,b,j){Bt=!1,oo=null,bt.apply(wn,arguments)}function us(t,n,s,a,c,d,f,b,j){if(yr.apply(this,arguments),Bt){if(Bt){var O=oo;Bt=!1,oo=null}else throw Error(i(198));zr||(zr=!0,Lr=O)}}function dt(t){var n=t,s=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(s=n.return),t=n.return;while(t)}return n.tag===3?s:null}function so(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function Q(t){if(dt(t)!==t)throw Error(i(188))}function ps(t){var n=t.alternate;if(!n){if(n=dt(t),n===null)throw Error(i(188));return n!==t?null:t}for(var s=t,a=n;;){var c=s.return;if(c===null)break;var d=c.alternate;if(d===null){if(a=c.return,a!==null){s=a;continue}break}if(c.child===d.child){for(d=c.child;d;){if(d===s)return Q(c),t;if(d===a)return Q(c),n;d=d.sibling}throw Error(i(188))}if(s.return!==a.return)s=c,a=d;else{for(var f=!1,b=c.child;b;){if(b===s){f=!0,s=c,a=d;break}if(b===a){f=!0,a=c,s=d;break}b=b.sibling}if(!f){for(b=d.child;b;){if(b===s){f=!0,s=d,a=c;break}if(b===a){f=!0,a=d,s=c;break}b=b.sibling}if(!f)throw Error(i(189))}}if(s.alternate!==a)throw Error(i(190))}if(s.tag!==3)throw Error(i(188));return s.stateNode.current===s?t:n}function Jn(t){return t=ps(t),t!==null?Vs(t):null}function Vs(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var n=Vs(t);if(n!==null)return n;t=t.sibling}return null}var Un=o.unstable_scheduleCallback,ln=o.unstable_cancelCallback,Or=o.unstable_shouldYield,io=o.unstable_requestPaint,ut=o.unstable_now,cn=o.unstable_getCurrentPriorityLevel,ft=o.unstable_ImmediatePriority,ao=o.unstable_UserBlockingPriority,Wn=o.unstable_NormalPriority,Fr=o.unstable_LowPriority,lo=o.unstable_IdlePriority,br=null,dn=null;function Zn(t){if(dn&&typeof dn.onCommitFiberRoot=="function")try{dn.onCommitFiberRoot(br,t,void 0,(t.current.flags&128)===128)}catch{}}var mn=Math.clz32?Math.clz32:Co,er=Math.log,Eo=Math.LN2;function Co(t){return t>>>=0,t===0?32:31-(er(t)/Eo|0)|0}var gn=64,co=4194304;function An(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function tr(t,n){var s=t.pendingLanes;if(s===0)return 0;var a=0,c=t.suspendedLanes,d=t.pingedLanes,f=s&268435455;if(f!==0){var b=f&~c;b!==0?a=An(b):(d&=f,d!==0&&(a=An(d)))}else f=s&~c,f!==0?a=An(f):d!==0&&(a=An(d));if(a===0)return 0;if(n!==0&&n!==a&&(n&c)===0&&(c=a&-a,d=n&-n,c>=d||c===16&&(d&4194240)!==0))return n;if((a&4)!==0&&(a|=s&16),n=t.entangledLanes,n!==0)for(t=t.entanglements,n&=a;0<n;)s=31-mn(n),c=1<<s,a|=t[s],n&=~c;return a}function $o(t,n){switch(t){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function nr(t,n){for(var s=t.suspendedLanes,a=t.pingedLanes,c=t.expirationTimes,d=t.pendingLanes;0<d;){var f=31-mn(d),b=1<<f,j=c[f];j===-1?((b&s)===0||(b&a)!==0)&&(c[f]=$o(b,n)):j<=n&&(t.expiredLanes|=b),d&=~b}}function fs(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Io(){var t=gn;return gn<<=1,(gn&4194240)===0&&(gn=64),t}function hs(t){for(var n=[],s=0;31>s;s++)n.push(t);return n}function Vn(t,n,s){t.pendingLanes|=n,n!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,n=31-mn(n),t[n]=s}function Gs(t,n){var s=t.pendingLanes&~n;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=n,t.mutableReadLanes&=n,t.entangledLanes&=n,n=t.entanglements;var a=t.eventTimes;for(t=t.expirationTimes;0<s;){var c=31-mn(s),d=1<<c;n[c]=0,a[c]=-1,t[c]=-1,s&=~d}}function Jt(t,n){var s=t.entangledLanes|=n;for(t=t.entanglements;s;){var a=31-mn(s),c=1<<a;c&n|t[a]&n&&(t[a]|=n),s&=~c}}var tt=0;function rr(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var Dr,Ro,vr,Gn,ms,uo=!1,Sn=[],Tn=null,jn=null,Nn=null,w=new Map,B=new Map,ee=[],Re="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function ne(t,n){switch(t){case"focusin":case"focusout":Tn=null;break;case"dragenter":case"dragleave":jn=null;break;case"mouseover":case"mouseout":Nn=null;break;case"pointerover":case"pointerout":w.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":B.delete(n.pointerId)}}function $e(t,n,s,a,c,d){return t===null||t.nativeEvent!==d?(t={blockedOn:n,domEventName:s,eventSystemFlags:a,nativeEvent:d,targetContainers:[c]},n!==null&&(n=na(n),n!==null&&Ro(n)),t):(t.eventSystemFlags|=a,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function he(t,n,s,a,c){switch(n){case"focusin":return Tn=$e(Tn,t,n,s,a,c),!0;case"dragenter":return jn=$e(jn,t,n,s,a,c),!0;case"mouseover":return Nn=$e(Nn,t,n,s,a,c),!0;case"pointerover":var d=c.pointerId;return w.set(d,$e(w.get(d)||null,t,n,s,a,c)),!0;case"gotpointercapture":return d=c.pointerId,B.set(d,$e(B.get(d)||null,t,n,s,a,c)),!0}return!1}function qe(t){var n=Ns(t.target);if(n!==null){var s=dt(n);if(s!==null){if(n=s.tag,n===13){if(n=so(s),n!==null){t.blockedOn=n,ms(t.priority,function(){vr(s)});return}}else if(n===3&&s.stateNode.current.memoizedState.isDehydrated){t.blockedOn=s.tag===3?s.stateNode.containerInfo:null;return}}}t.blockedOn=null}function gt(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var s=at(t.domEventName,t.eventSystemFlags,n[0],t.nativeEvent);if(s===null){s=t.nativeEvent;var a=new s.constructor(s.type,s);Ar=a,s.target.dispatchEvent(a),Ar=null}else return n=na(s),n!==null&&Ro(n),t.blockedOn=s,!1;n.shift()}return!0}function Ne(t,n,s){gt(t)&&s.delete(n)}function Pt(){uo=!1,Tn!==null&&gt(Tn)&&(Tn=null),jn!==null&&gt(jn)&&(jn=null),Nn!==null&&gt(Nn)&&(Nn=null),w.forEach(Ne),B.forEach(Ne)}function Nt(t,n){t.blockedOn===n&&(t.blockedOn=null,uo||(uo=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Pt)))}function xt(t){function n(c){return Nt(c,t)}if(0<Sn.length){Nt(Sn[0],t);for(var s=1;s<Sn.length;s++){var a=Sn[s];a.blockedOn===t&&(a.blockedOn=null)}}for(Tn!==null&&Nt(Tn,t),jn!==null&&Nt(jn,t),Nn!==null&&Nt(Nn,t),w.forEach(n),B.forEach(n),s=0;s<ee.length;s++)a=ee[s],a.blockedOn===t&&(a.blockedOn=null);for(;0<ee.length&&(s=ee[0],s.blockedOn===null);)qe(s),s.blockedOn===null&&ee.shift()}var Gt=q.ReactCurrentBatchConfig,qn=!0;function gs(t,n,s,a){var c=tt,d=Gt.transition;Gt.transition=null;try{tt=1,Ao(t,n,s,a)}finally{tt=c,Gt.transition=d}}function kn(t,n,s,a){var c=tt,d=Gt.transition;Gt.transition=null;try{tt=4,Ao(t,n,s,a)}finally{tt=c,Gt.transition=d}}function Ao(t,n,s,a){if(qn){var c=at(t,n,s,a);if(c===null)rd(t,n,a,qt,s),ne(t,a);else if(he(c,t,n,s,a))a.stopPropagation();else if(ne(t,a),n&4&&-1<Re.indexOf(t)){for(;c!==null;){var d=na(c);if(d!==null&&Dr(d),d=at(t,n,s,a),d===null&&rd(t,n,a,qt,s),d===c)break;c=d}c!==null&&a.stopPropagation()}else rd(t,n,a,null,s)}}var qt=null;function at(t,n,s,a){if(qt=null,t=et(a),t=Ns(t),t!==null)if(n=dt(t),n===null)t=null;else if(s=n.tag,s===13){if(t=so(n),t!==null)return t;t=null}else if(s===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null);return qt=t,null}function ht(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(cn()){case ft:return 1;case ao:return 4;case Wn:case Fr:return 16;case lo:return 536870912;default:return 16}default:return 16}}var un=null,Br=null,Hr=null;function Ur(){if(Hr)return Hr;var t,n=Br,s=n.length,a,c="value"in un?un.value:un.textContent,d=c.length;for(t=0;t<s&&n[t]===c[t];t++);var f=s-t;for(a=1;a<=f&&n[s-a]===c[d-a];a++);return Hr=c.slice(t,1<a?1-a:void 0)}function lt(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function To(){return!0}function Va(){return!1}function _n(t){function n(s,a,c,d,f){this._reactName=s,this._targetInst=c,this.type=a,this.nativeEvent=d,this.target=f,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(s=t[b],this[b]=s?s(d):d[b]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?To:Va,this.isPropagationStopped=Va,this}return I(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var s=this.nativeEvent;s&&(s.preventDefault?s.preventDefault():typeof s.returnValue!="unknown"&&(s.returnValue=!1),this.isDefaultPrevented=To)},stopPropagation:function(){var s=this.nativeEvent;s&&(s.stopPropagation?s.stopPropagation():typeof s.cancelBubble!="unknown"&&(s.cancelBubble=!0),this.isPropagationStopped=To)},persist:function(){},isPersistent:To}),n}var Po={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Mi=_n(Po),xs=I({},Po,{view:0,detail:0}),Bc=_n(xs),zi,Li,Mo,ys=I({},xs,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ks,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Mo&&(Mo&&t.type==="mousemove"?(zi=t.screenX-Mo.screenX,Li=t.screenY-Mo.screenY):Li=zi=0,Mo=t),zi)},movementY:function(t){return"movementY"in t?t.movementY:Li}}),wr=_n(ys),zo=I({},ys,{dataTransfer:0}),Oi=_n(zo),Ga=I({},xs,{relatedTarget:0}),Fi=_n(Ga),Hc=I({},Po,{animationName:0,elapsedTime:0,pseudoElement:0}),Uc=_n(Hc),Wc=I({},Po,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),qs=_n(Wc),bs=I({},Po,{data:0}),Lo=_n(bs),vs={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Vc={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},or={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function qa(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=or[t])?!!n[t]:!1}function Ks(){return qa}var Gc=I({},xs,{key:function(t){if(t.key){var n=vs[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=lt(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Vc[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ks,charCode:function(t){return t.type==="keypress"?lt(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?lt(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),qc=_n(Gc),Ka=I({},ys,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Di=_n(Ka),Ya=I({},xs,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ks}),Kc=_n(Ya),Qa=I({},Po,{propertyName:0,elapsedTime:0,pseudoElement:0}),Yc=_n(Qa),Qc=I({},ys,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Xc=_n(Qc),Jc=[9,13,27,32],Ys=v&&"CompositionEvent"in window,Oo=null;v&&"documentMode"in document&&(Oo=document.documentMode);var Xa=v&&"TextEvent"in window&&!Oo,Bi=v&&(!Ys||Oo&&8<Oo&&11>=Oo),Hi=" ",Ui=!1;function Wi(t,n){switch(t){case"keyup":return Jc.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Vi(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var po=!1;function Ja(t,n){switch(t){case"compositionend":return Vi(n);case"keypress":return n.which!==32?null:(Ui=!0,Hi);case"textInput":return t=n.data,t===Hi&&Ui?null:t;default:return null}}function Za(t,n){if(po)return t==="compositionend"||!Ys&&Wi(t,n)?(t=Ur(),Hr=Br=un=null,po=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Bi&&n.locale!=="ko"?null:n.data;default:return null}}var el={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Gi(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!el[t.type]:n==="textarea"}function qi(t,n,s,a){Tr(a),n=al(n,"onChange"),0<n.length&&(s=new Mi("onChange","change",null,s,a),t.push({event:s,listeners:n}))}var Fo=null,Do=null;function tl(t){Hp(t,0)}function ws(t){var n=ti(t);if(pt(n))return t}function nl(t,n){if(t==="change")return n}var Ki=!1;if(v){var Qs;if(v){var Xs="oninput"in document;if(!Xs){var Yi=document.createElement("div");Yi.setAttribute("oninput","return;"),Xs=typeof Yi.oninput=="function"}Qs=Xs}else Qs=!1;Ki=Qs&&(!document.documentMode||9<document.documentMode)}function Qi(){Fo&&(Fo.detachEvent("onpropertychange",Xi),Do=Fo=null)}function Xi(t){if(t.propertyName==="value"&&ws(Do)){var n=[];qi(n,Do,t,et(t)),xr(tl,n)}}function rl(t,n,s){t==="focusin"?(Qi(),Fo=n,Do=s,Fo.attachEvent("onpropertychange",Xi)):t==="focusout"&&Qi()}function h(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ws(Do)}function E(t,n){if(t==="click")return ws(n)}function x(t,n){if(t==="input"||t==="change")return ws(n)}function _(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var D=typeof Object.is=="function"?Object.is:_;function be(t,n){if(D(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var s=Object.keys(t),a=Object.keys(n);if(s.length!==a.length)return!1;for(a=0;a<s.length;a++){var c=s[a];if(!S.call(n,c)||!D(t[c],n[c]))return!1}return!0}function we(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Zt(t,n){var s=we(t);t=0;for(var a;s;){if(s.nodeType===3){if(a=t+s.textContent.length,t<=n&&a>=n)return{node:s,offset:n-t};t=a}e:{for(;s;){if(s.nextSibling){s=s.nextSibling;break e}s=s.parentNode}s=void 0}s=we(s)}}function Et(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Et(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Mt(){for(var t=window,n=Dt();n instanceof t.HTMLIFrameElement;){try{var s=typeof n.contentWindow.location.href=="string"}catch{s=!1}if(s)t=n.contentWindow;else break;n=Dt(t.document)}return n}function Wr(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}function Bo(t){var n=Mt(),s=t.focusedElem,a=t.selectionRange;if(n!==s&&s&&s.ownerDocument&&Et(s.ownerDocument.documentElement,s)){if(a!==null&&Wr(s)){if(n=a.start,t=a.end,t===void 0&&(t=n),"selectionStart"in s)s.selectionStart=n,s.selectionEnd=Math.min(t,s.value.length);else if(t=(n=s.ownerDocument||document)&&n.defaultView||window,t.getSelection){t=t.getSelection();var c=s.textContent.length,d=Math.min(a.start,c);a=a.end===void 0?d:Math.min(a.end,c),!t.extend&&d>a&&(c=a,a=d,d=c),c=Zt(s,d);var f=Zt(s,a);c&&f&&(t.rangeCount!==1||t.anchorNode!==c.node||t.anchorOffset!==c.offset||t.focusNode!==f.node||t.focusOffset!==f.offset)&&(n=n.createRange(),n.setStart(c.node,c.offset),t.removeAllRanges(),d>a?(t.addRange(n),t.extend(f.node,f.offset)):(n.setEnd(f.node,f.offset),t.addRange(n)))}}for(n=[],t=s;t=t.parentNode;)t.nodeType===1&&n.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<n.length;s++)t=n[s],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Ss=v&&"documentMode"in document&&11>=document.documentMode,Ho=null,Vr=null,Gr=null,js=!1;function Tp(t,n,s){var a=s.window===s?s.document:s.nodeType===9?s:s.ownerDocument;js||Ho==null||Ho!==Dt(a)||(a=Ho,"selectionStart"in a&&Wr(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Gr&&be(Gr,a)||(Gr=a,a=al(Vr,"onSelect"),0<a.length&&(n=new Mi("onSelect","select",null,n,s),t.push({event:n,listeners:a}),n.target=Ho)))}function ol(t,n){var s={};return s[t.toLowerCase()]=n.toLowerCase(),s["Webkit"+t]="webkit"+n,s["Moz"+t]="moz"+n,s}var Js={animationend:ol("Animation","AnimationEnd"),animationiteration:ol("Animation","AnimationIteration"),animationstart:ol("Animation","AnimationStart"),transitionend:ol("Transition","TransitionEnd")},Zc={},Pp={};v&&(Pp=document.createElement("div").style,"AnimationEvent"in window||(delete Js.animationend.animation,delete Js.animationiteration.animation,delete Js.animationstart.animation),"TransitionEvent"in window||delete Js.transitionend.transition);function sl(t){if(Zc[t])return Zc[t];if(!Js[t])return t;var n=Js[t],s;for(s in n)if(n.hasOwnProperty(s)&&s in Pp)return Zc[t]=n[s];return t}var Mp=sl("animationend"),zp=sl("animationiteration"),Lp=sl("animationstart"),Op=sl("transitionend"),Fp=new Map,Dp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Uo(t,n){Fp.set(t,n),p(n,[t])}for(var ed=0;ed<Dp.length;ed++){var td=Dp[ed],Gg=td.toLowerCase(),qg=td[0].toUpperCase()+td.slice(1);Uo(Gg,"on"+qg)}Uo(Mp,"onAnimationEnd"),Uo(zp,"onAnimationIteration"),Uo(Lp,"onAnimationStart"),Uo("dblclick","onDoubleClick"),Uo("focusin","onFocus"),Uo("focusout","onBlur"),Uo(Op,"onTransitionEnd"),m("onMouseEnter",["mouseout","mouseover"]),m("onMouseLeave",["mouseout","mouseover"]),m("onPointerEnter",["pointerout","pointerover"]),m("onPointerLeave",["pointerout","pointerover"]),p("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),p("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),p("onBeforeInput",["compositionend","keypress","textInput","paste"]),p("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ji="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Kg=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ji));function Bp(t,n,s){var a=t.type||"unknown-event";t.currentTarget=s,us(a,n,void 0,t),t.currentTarget=null}function Hp(t,n){n=(n&4)!==0;for(var s=0;s<t.length;s++){var a=t[s],c=a.event;a=a.listeners;e:{var d=void 0;if(n)for(var f=a.length-1;0<=f;f--){var b=a[f],j=b.instance,O=b.currentTarget;if(b=b.listener,j!==d&&c.isPropagationStopped())break e;Bp(c,b,O),d=j}else for(f=0;f<a.length;f++){if(b=a[f],j=b.instance,O=b.currentTarget,b=b.listener,j!==d&&c.isPropagationStopped())break e;Bp(c,b,O),d=j}}}if(zr)throw t=Lr,zr=!1,Lr=null,t}function vt(t,n){var s=n[cd];s===void 0&&(s=n[cd]=new Set);var a=t+"__bubble";s.has(a)||(Up(n,t,2,!1),s.add(a))}function nd(t,n,s){var a=0;n&&(a|=4),Up(s,t,a,n)}var il="_reactListening"+Math.random().toString(36).slice(2);function Zi(t){if(!t[il]){t[il]=!0,l.forEach(function(s){s!=="selectionchange"&&(Kg.has(s)||nd(s,!1,t),nd(s,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[il]||(n[il]=!0,nd("selectionchange",!1,n))}}function Up(t,n,s,a){switch(ht(n)){case 1:var c=gs;break;case 4:c=kn;break;default:c=Ao}s=c.bind(null,n,s,t),c=void 0,!ro||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),a?c!==void 0?t.addEventListener(n,s,{capture:!0,passive:c}):t.addEventListener(n,s,!0):c!==void 0?t.addEventListener(n,s,{passive:c}):t.addEventListener(n,s,!1)}function rd(t,n,s,a,c){var d=a;if((n&1)===0&&(n&2)===0&&a!==null)e:for(;;){if(a===null)return;var f=a.tag;if(f===3||f===4){var b=a.stateNode.containerInfo;if(b===c||b.nodeType===8&&b.parentNode===c)break;if(f===4)for(f=a.return;f!==null;){var j=f.tag;if((j===3||j===4)&&(j=f.stateNode.containerInfo,j===c||j.nodeType===8&&j.parentNode===c))return;f=f.return}for(;b!==null;){if(f=Ns(b),f===null)return;if(j=f.tag,j===5||j===6){a=d=f;continue e}b=b.parentNode}}a=a.return}xr(function(){var O=d,oe=et(s),se=[];e:{var re=Fp.get(t);if(re!==void 0){var Se=Mi,_e=t;switch(t){case"keypress":if(lt(s)===0)break e;case"keydown":case"keyup":Se=qc;break;case"focusin":_e="focus",Se=Fi;break;case"focusout":_e="blur",Se=Fi;break;case"beforeblur":case"afterblur":Se=Fi;break;case"click":if(s.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Se=wr;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Se=Oi;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Se=Kc;break;case Mp:case zp:case Lp:Se=Uc;break;case Op:Se=Yc;break;case"scroll":Se=Bc;break;case"wheel":Se=Xc;break;case"copy":case"cut":case"paste":Se=qs;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Se=Di}var Ee=(n&4)!==0,Ft=!Ee&&t==="scroll",R=Ee?re!==null?re+"Capture":null:re;Ee=[];for(var C=O,z;C!==null;){z=C;var fe=z.stateNode;if(z.tag===5&&fe!==null&&(z=fe,R!==null&&(fe=Mr(C,R),fe!=null&&Ee.push(ea(C,fe,z)))),Ft)break;C=C.return}0<Ee.length&&(re=new Se(re,_e,null,s,oe),se.push({event:re,listeners:Ee}))}}if((n&7)===0){e:{if(re=t==="mouseover"||t==="pointerover",Se=t==="mouseout"||t==="pointerout",re&&s!==Ar&&(_e=s.relatedTarget||s.fromElement)&&(Ns(_e)||_e[fo]))break e;if((Se||re)&&(re=oe.window===oe?oe:(re=oe.ownerDocument)?re.defaultView||re.parentWindow:window,Se?(_e=s.relatedTarget||s.toElement,Se=O,_e=_e?Ns(_e):null,_e!==null&&(Ft=dt(_e),_e!==Ft||_e.tag!==5&&_e.tag!==6)&&(_e=null)):(Se=null,_e=O),Se!==_e)){if(Ee=wr,fe="onMouseLeave",R="onMouseEnter",C="mouse",(t==="pointerout"||t==="pointerover")&&(Ee=Di,fe="onPointerLeave",R="onPointerEnter",C="pointer"),Ft=Se==null?re:ti(Se),z=_e==null?re:ti(_e),re=new Ee(fe,C+"leave",Se,s,oe),re.target=Ft,re.relatedTarget=z,fe=null,Ns(oe)===O&&(Ee=new Ee(R,C+"enter",_e,s,oe),Ee.target=z,Ee.relatedTarget=Ft,fe=Ee),Ft=fe,Se&&_e)t:{for(Ee=Se,R=_e,C=0,z=Ee;z;z=Zs(z))C++;for(z=0,fe=R;fe;fe=Zs(fe))z++;for(;0<C-z;)Ee=Zs(Ee),C--;for(;0<z-C;)R=Zs(R),z--;for(;C--;){if(Ee===R||R!==null&&Ee===R.alternate)break t;Ee=Zs(Ee),R=Zs(R)}Ee=null}else Ee=null;Se!==null&&Wp(se,re,Se,Ee,!1),_e!==null&&Ft!==null&&Wp(se,Ft,_e,Ee,!0)}}e:{if(re=O?ti(O):window,Se=re.nodeName&&re.nodeName.toLowerCase(),Se==="select"||Se==="input"&&re.type==="file")var Ie=nl;else if(Gi(re))if(Ki)Ie=x;else{Ie=h;var Me=rl}else(Se=re.nodeName)&&Se.toLowerCase()==="input"&&(re.type==="checkbox"||re.type==="radio")&&(Ie=E);if(Ie&&(Ie=Ie(t,O))){qi(se,Ie,s,oe);break e}Me&&Me(t,re,O),t==="focusout"&&(Me=re._wrapperState)&&Me.controlled&&re.type==="number"&&U(re,"number",re.value)}switch(Me=O?ti(O):window,t){case"focusin":(Gi(Me)||Me.contentEditable==="true")&&(Ho=Me,Vr=O,Gr=null);break;case"focusout":Gr=Vr=Ho=null;break;case"mousedown":js=!0;break;case"contextmenu":case"mouseup":case"dragend":js=!1,Tp(se,s,oe);break;case"selectionchange":if(Ss)break;case"keydown":case"keyup":Tp(se,s,oe)}var ze;if(Ys)e:{switch(t){case"compositionstart":var Be="onCompositionStart";break e;case"compositionend":Be="onCompositionEnd";break e;case"compositionupdate":Be="onCompositionUpdate";break e}Be=void 0}else po?Wi(t,s)&&(Be="onCompositionEnd"):t==="keydown"&&s.keyCode===229&&(Be="onCompositionStart");Be&&(Bi&&s.locale!=="ko"&&(po||Be!=="onCompositionStart"?Be==="onCompositionEnd"&&po&&(ze=Ur()):(un=oe,Br="value"in un?un.value:un.textContent,po=!0)),Me=al(O,Be),0<Me.length&&(Be=new Lo(Be,t,null,s,oe),se.push({event:Be,listeners:Me}),ze?Be.data=ze:(ze=Vi(s),ze!==null&&(Be.data=ze)))),(ze=Xa?Ja(t,s):Za(t,s))&&(O=al(O,"onBeforeInput"),0<O.length&&(oe=new Lo("onBeforeInput","beforeinput",null,s,oe),se.push({event:oe,listeners:O}),oe.data=ze))}Hp(se,n)})}function ea(t,n,s){return{instance:t,listener:n,currentTarget:s}}function al(t,n){for(var s=n+"Capture",a=[];t!==null;){var c=t,d=c.stateNode;c.tag===5&&d!==null&&(c=d,d=Mr(t,s),d!=null&&a.unshift(ea(t,d,c)),d=Mr(t,n),d!=null&&a.push(ea(t,d,c))),t=t.return}return a}function Zs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Wp(t,n,s,a,c){for(var d=n._reactName,f=[];s!==null&&s!==a;){var b=s,j=b.alternate,O=b.stateNode;if(j!==null&&j===a)break;b.tag===5&&O!==null&&(b=O,c?(j=Mr(s,d),j!=null&&f.unshift(ea(s,j,b))):c||(j=Mr(s,d),j!=null&&f.push(ea(s,j,b)))),s=s.return}f.length!==0&&t.push({event:n,listeners:f})}var Yg=/\r\n?/g,Qg=/\u0000|\uFFFD/g;function Vp(t){return(typeof t=="string"?t:""+t).replace(Yg,`
`).replace(Qg,"")}function ll(t,n,s){if(n=Vp(n),Vp(t)!==n&&s)throw Error(i(425))}function cl(){}var od=null,sd=null;function id(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var ad=typeof setTimeout=="function"?setTimeout:void 0,Xg=typeof clearTimeout=="function"?clearTimeout:void 0,Gp=typeof Promise=="function"?Promise:void 0,Jg=typeof queueMicrotask=="function"?queueMicrotask:typeof Gp<"u"?function(t){return Gp.resolve(null).then(t).catch(Zg)}:ad;function Zg(t){setTimeout(function(){throw t})}function ld(t,n){var s=n,a=0;do{var c=s.nextSibling;if(t.removeChild(s),c&&c.nodeType===8)if(s=c.data,s==="/$"){if(a===0){t.removeChild(c),xt(n);return}a--}else s!=="$"&&s!=="$?"&&s!=="$!"||a++;s=c}while(s);xt(n)}function Wo(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return t}function qp(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var s=t.data;if(s==="$"||s==="$!"||s==="$?"){if(n===0)return t;n--}else s==="/$"&&n++}t=t.previousSibling}return null}var ei=Math.random().toString(36).slice(2),qr="__reactFiber$"+ei,ta="__reactProps$"+ei,fo="__reactContainer$"+ei,cd="__reactEvents$"+ei,ex="__reactListeners$"+ei,tx="__reactHandles$"+ei;function Ns(t){var n=t[qr];if(n)return n;for(var s=t.parentNode;s;){if(n=s[fo]||s[qr]){if(s=n.alternate,n.child!==null||s!==null&&s.child!==null)for(t=qp(t);t!==null;){if(s=t[qr])return s;t=qp(t)}return n}t=s,s=t.parentNode}return null}function na(t){return t=t[qr]||t[fo],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ti(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(i(33))}function dl(t){return t[ta]||null}var dd=[],ni=-1;function Vo(t){return{current:t}}function wt(t){0>ni||(t.current=dd[ni],dd[ni]=null,ni--)}function yt(t,n){ni++,dd[ni]=t.current,t.current=n}var Go={},xn=Vo(Go),Pn=Vo(!1),ks=Go;function ri(t,n){var s=t.type.contextTypes;if(!s)return Go;var a=t.stateNode;if(a&&a.__reactInternalMemoizedUnmaskedChildContext===n)return a.__reactInternalMemoizedMaskedChildContext;var c={},d;for(d in s)c[d]=n[d];return a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=n,t.__reactInternalMemoizedMaskedChildContext=c),c}function Mn(t){return t=t.childContextTypes,t!=null}function ul(){wt(Pn),wt(xn)}function Kp(t,n,s){if(xn.current!==Go)throw Error(i(168));yt(xn,n),yt(Pn,s)}function Yp(t,n,s){var a=t.stateNode;if(n=n.childContextTypes,typeof a.getChildContext!="function")return s;a=a.getChildContext();for(var c in a)if(!(c in n))throw Error(i(108,le(t)||"Unknown",c));return I({},s,a)}function pl(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Go,ks=xn.current,yt(xn,t),yt(Pn,Pn.current),!0}function Qp(t,n,s){var a=t.stateNode;if(!a)throw Error(i(169));s?(t=Yp(t,n,ks),a.__reactInternalMemoizedMergedChildContext=t,wt(Pn),wt(xn),yt(xn,t)):wt(Pn),yt(Pn,s)}var ho=null,fl=!1,ud=!1;function Xp(t){ho===null?ho=[t]:ho.push(t)}function nx(t){fl=!0,Xp(t)}function qo(){if(!ud&&ho!==null){ud=!0;var t=0,n=tt;try{var s=ho;for(tt=1;t<s.length;t++){var a=s[t];do a=a(!0);while(a!==null)}ho=null,fl=!1}catch(c){throw ho!==null&&(ho=ho.slice(t+1)),Un(ft,qo),c}finally{tt=n,ud=!1}}return null}var oi=[],si=0,hl=null,ml=0,sr=[],ir=0,_s=null,mo=1,go="";function Es(t,n){oi[si++]=ml,oi[si++]=hl,hl=t,ml=n}function Jp(t,n,s){sr[ir++]=mo,sr[ir++]=go,sr[ir++]=_s,_s=t;var a=mo;t=go;var c=32-mn(a)-1;a&=~(1<<c),s+=1;var d=32-mn(n)+c;if(30<d){var f=c-c%5;d=(a&(1<<f)-1).toString(32),a>>=f,c-=f,mo=1<<32-mn(n)+c|s<<c|a,go=d+t}else mo=1<<d|s<<c|a,go=t}function pd(t){t.return!==null&&(Es(t,1),Jp(t,1,0))}function fd(t){for(;t===hl;)hl=oi[--si],oi[si]=null,ml=oi[--si],oi[si]=null;for(;t===_s;)_s=sr[--ir],sr[ir]=null,go=sr[--ir],sr[ir]=null,mo=sr[--ir],sr[ir]=null}var Kn=null,Yn=null,kt=!1,Sr=null;function Zp(t,n){var s=dr(5,null,null,0);s.elementType="DELETED",s.stateNode=n,s.return=t,n=t.deletions,n===null?(t.deletions=[s],t.flags|=16):n.push(s)}function ef(t,n){switch(t.tag){case 5:var s=t.type;return n=n.nodeType!==1||s.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(t.stateNode=n,Kn=t,Yn=Wo(n.firstChild),!0):!1;case 6:return n=t.pendingProps===""||n.nodeType!==3?null:n,n!==null?(t.stateNode=n,Kn=t,Yn=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(s=_s!==null?{id:mo,overflow:go}:null,t.memoizedState={dehydrated:n,treeContext:s,retryLane:1073741824},s=dr(18,null,null,0),s.stateNode=n,s.return=t,t.child=s,Kn=t,Yn=null,!0):!1;default:return!1}}function hd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function md(t){if(kt){var n=Yn;if(n){var s=n;if(!ef(t,n)){if(hd(t))throw Error(i(418));n=Wo(s.nextSibling);var a=Kn;n&&ef(t,n)?Zp(a,s):(t.flags=t.flags&-4097|2,kt=!1,Kn=t)}}else{if(hd(t))throw Error(i(418));t.flags=t.flags&-4097|2,kt=!1,Kn=t}}}function tf(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Kn=t}function gl(t){if(t!==Kn)return!1;if(!kt)return tf(t),kt=!0,!1;var n;if((n=t.tag!==3)&&!(n=t.tag!==5)&&(n=t.type,n=n!=="head"&&n!=="body"&&!id(t.type,t.memoizedProps)),n&&(n=Yn)){if(hd(t))throw nf(),Error(i(418));for(;n;)Zp(t,n),n=Wo(n.nextSibling)}if(tf(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(i(317));e:{for(t=t.nextSibling,n=0;t;){if(t.nodeType===8){var s=t.data;if(s==="/$"){if(n===0){Yn=Wo(t.nextSibling);break e}n--}else s!=="$"&&s!=="$!"&&s!=="$?"||n++}t=t.nextSibling}Yn=null}}else Yn=Kn?Wo(t.stateNode.nextSibling):null;return!0}function nf(){for(var t=Yn;t;)t=Wo(t.nextSibling)}function ii(){Yn=Kn=null,kt=!1}function gd(t){Sr===null?Sr=[t]:Sr.push(t)}var rx=q.ReactCurrentBatchConfig;function ra(t,n,s){if(t=s.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(s._owner){if(s=s._owner,s){if(s.tag!==1)throw Error(i(309));var a=s.stateNode}if(!a)throw Error(i(147,t));var c=a,d=""+t;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===d?n.ref:(n=function(f){var b=c.refs;f===null?delete b[d]:b[d]=f},n._stringRef=d,n)}if(typeof t!="string")throw Error(i(284));if(!s._owner)throw Error(i(290,t))}return t}function xl(t,n){throw t=Object.prototype.toString.call(n),Error(i(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t))}function rf(t){var n=t._init;return n(t._payload)}function of(t){function n(R,C){if(t){var z=R.deletions;z===null?(R.deletions=[C],R.flags|=16):z.push(C)}}function s(R,C){if(!t)return null;for(;C!==null;)n(R,C),C=C.sibling;return null}function a(R,C){for(R=new Map;C!==null;)C.key!==null?R.set(C.key,C):R.set(C.index,C),C=C.sibling;return R}function c(R,C){return R=ts(R,C),R.index=0,R.sibling=null,R}function d(R,C,z){return R.index=z,t?(z=R.alternate,z!==null?(z=z.index,z<C?(R.flags|=2,C):z):(R.flags|=2,C)):(R.flags|=1048576,C)}function f(R){return t&&R.alternate===null&&(R.flags|=2),R}function b(R,C,z,fe){return C===null||C.tag!==6?(C=au(z,R.mode,fe),C.return=R,C):(C=c(C,z),C.return=R,C)}function j(R,C,z,fe){var Ie=z.type;return Ie===te?oe(R,C,z.props.children,fe,z.key):C!==null&&(C.elementType===Ie||typeof Ie=="object"&&Ie!==null&&Ie.$$typeof===F&&rf(Ie)===C.type)?(fe=c(C,z.props),fe.ref=ra(R,C,z),fe.return=R,fe):(fe=Bl(z.type,z.key,z.props,null,R.mode,fe),fe.ref=ra(R,C,z),fe.return=R,fe)}function O(R,C,z,fe){return C===null||C.tag!==4||C.stateNode.containerInfo!==z.containerInfo||C.stateNode.implementation!==z.implementation?(C=lu(z,R.mode,fe),C.return=R,C):(C=c(C,z.children||[]),C.return=R,C)}function oe(R,C,z,fe,Ie){return C===null||C.tag!==7?(C=Ms(z,R.mode,fe,Ie),C.return=R,C):(C=c(C,z),C.return=R,C)}function se(R,C,z){if(typeof C=="string"&&C!==""||typeof C=="number")return C=au(""+C,R.mode,z),C.return=R,C;if(typeof C=="object"&&C!==null){switch(C.$$typeof){case V:return z=Bl(C.type,C.key,C.props,null,R.mode,z),z.ref=ra(R,null,C),z.return=R,z;case ge:return C=lu(C,R.mode,z),C.return=R,C;case F:var fe=C._init;return se(R,fe(C._payload),z)}if(De(C)||W(C))return C=Ms(C,R.mode,z,null),C.return=R,C;xl(R,C)}return null}function re(R,C,z,fe){var Ie=C!==null?C.key:null;if(typeof z=="string"&&z!==""||typeof z=="number")return Ie!==null?null:b(R,C,""+z,fe);if(typeof z=="object"&&z!==null){switch(z.$$typeof){case V:return z.key===Ie?j(R,C,z,fe):null;case ge:return z.key===Ie?O(R,C,z,fe):null;case F:return Ie=z._init,re(R,C,Ie(z._payload),fe)}if(De(z)||W(z))return Ie!==null?null:oe(R,C,z,fe,null);xl(R,z)}return null}function Se(R,C,z,fe,Ie){if(typeof fe=="string"&&fe!==""||typeof fe=="number")return R=R.get(z)||null,b(C,R,""+fe,Ie);if(typeof fe=="object"&&fe!==null){switch(fe.$$typeof){case V:return R=R.get(fe.key===null?z:fe.key)||null,j(C,R,fe,Ie);case ge:return R=R.get(fe.key===null?z:fe.key)||null,O(C,R,fe,Ie);case F:var Me=fe._init;return Se(R,C,z,Me(fe._payload),Ie)}if(De(fe)||W(fe))return R=R.get(z)||null,oe(C,R,fe,Ie,null);xl(C,fe)}return null}function _e(R,C,z,fe){for(var Ie=null,Me=null,ze=C,Be=C=0,nn=null;ze!==null&&Be<z.length;Be++){ze.index>Be?(nn=ze,ze=null):nn=ze.sibling;var st=re(R,ze,z[Be],fe);if(st===null){ze===null&&(ze=nn);break}t&&ze&&st.alternate===null&&n(R,ze),C=d(st,C,Be),Me===null?Ie=st:Me.sibling=st,Me=st,ze=nn}if(Be===z.length)return s(R,ze),kt&&Es(R,Be),Ie;if(ze===null){for(;Be<z.length;Be++)ze=se(R,z[Be],fe),ze!==null&&(C=d(ze,C,Be),Me===null?Ie=ze:Me.sibling=ze,Me=ze);return kt&&Es(R,Be),Ie}for(ze=a(R,ze);Be<z.length;Be++)nn=Se(ze,R,Be,z[Be],fe),nn!==null&&(t&&nn.alternate!==null&&ze.delete(nn.key===null?Be:nn.key),C=d(nn,C,Be),Me===null?Ie=nn:Me.sibling=nn,Me=nn);return t&&ze.forEach(function(ns){return n(R,ns)}),kt&&Es(R,Be),Ie}function Ee(R,C,z,fe){var Ie=W(z);if(typeof Ie!="function")throw Error(i(150));if(z=Ie.call(z),z==null)throw Error(i(151));for(var Me=Ie=null,ze=C,Be=C=0,nn=null,st=z.next();ze!==null&&!st.done;Be++,st=z.next()){ze.index>Be?(nn=ze,ze=null):nn=ze.sibling;var ns=re(R,ze,st.value,fe);if(ns===null){ze===null&&(ze=nn);break}t&&ze&&ns.alternate===null&&n(R,ze),C=d(ns,C,Be),Me===null?Ie=ns:Me.sibling=ns,Me=ns,ze=nn}if(st.done)return s(R,ze),kt&&Es(R,Be),Ie;if(ze===null){for(;!st.done;Be++,st=z.next())st=se(R,st.value,fe),st!==null&&(C=d(st,C,Be),Me===null?Ie=st:Me.sibling=st,Me=st);return kt&&Es(R,Be),Ie}for(ze=a(R,ze);!st.done;Be++,st=z.next())st=Se(ze,R,Be,st.value,fe),st!==null&&(t&&st.alternate!==null&&ze.delete(st.key===null?Be:st.key),C=d(st,C,Be),Me===null?Ie=st:Me.sibling=st,Me=st);return t&&ze.forEach(function(zx){return n(R,zx)}),kt&&Es(R,Be),Ie}function Ft(R,C,z,fe){if(typeof z=="object"&&z!==null&&z.type===te&&z.key===null&&(z=z.props.children),typeof z=="object"&&z!==null){switch(z.$$typeof){case V:e:{for(var Ie=z.key,Me=C;Me!==null;){if(Me.key===Ie){if(Ie=z.type,Ie===te){if(Me.tag===7){s(R,Me.sibling),C=c(Me,z.props.children),C.return=R,R=C;break e}}else if(Me.elementType===Ie||typeof Ie=="object"&&Ie!==null&&Ie.$$typeof===F&&rf(Ie)===Me.type){s(R,Me.sibling),C=c(Me,z.props),C.ref=ra(R,Me,z),C.return=R,R=C;break e}s(R,Me);break}else n(R,Me);Me=Me.sibling}z.type===te?(C=Ms(z.props.children,R.mode,fe,z.key),C.return=R,R=C):(fe=Bl(z.type,z.key,z.props,null,R.mode,fe),fe.ref=ra(R,C,z),fe.return=R,R=fe)}return f(R);case ge:e:{for(Me=z.key;C!==null;){if(C.key===Me)if(C.tag===4&&C.stateNode.containerInfo===z.containerInfo&&C.stateNode.implementation===z.implementation){s(R,C.sibling),C=c(C,z.children||[]),C.return=R,R=C;break e}else{s(R,C);break}else n(R,C);C=C.sibling}C=lu(z,R.mode,fe),C.return=R,R=C}return f(R);case F:return Me=z._init,Ft(R,C,Me(z._payload),fe)}if(De(z))return _e(R,C,z,fe);if(W(z))return Ee(R,C,z,fe);xl(R,z)}return typeof z=="string"&&z!==""||typeof z=="number"?(z=""+z,C!==null&&C.tag===6?(s(R,C.sibling),C=c(C,z),C.return=R,R=C):(s(R,C),C=au(z,R.mode,fe),C.return=R,R=C),f(R)):s(R,C)}return Ft}var ai=of(!0),sf=of(!1),yl=Vo(null),bl=null,li=null,xd=null;function yd(){xd=li=bl=null}function bd(t){var n=yl.current;wt(yl),t._currentValue=n}function vd(t,n,s){for(;t!==null;){var a=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),t===s)break;t=t.return}}function ci(t,n){bl=t,xd=li=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&n)!==0&&(zn=!0),t.firstContext=null)}function ar(t){var n=t._currentValue;if(xd!==t)if(t={context:t,memoizedValue:n,next:null},li===null){if(bl===null)throw Error(i(308));li=t,bl.dependencies={lanes:0,firstContext:t}}else li=li.next=t;return n}var Cs=null;function wd(t){Cs===null?Cs=[t]:Cs.push(t)}function af(t,n,s,a){var c=n.interleaved;return c===null?(s.next=s,wd(n)):(s.next=c.next,c.next=s),n.interleaved=s,xo(t,a)}function xo(t,n){t.lanes|=n;var s=t.alternate;for(s!==null&&(s.lanes|=n),s=t,t=t.return;t!==null;)t.childLanes|=n,s=t.alternate,s!==null&&(s.childLanes|=n),s=t,t=t.return;return s.tag===3?s.stateNode:null}var Ko=!1;function Sd(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function lf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function yo(t,n){return{eventTime:t,lane:n,tag:0,payload:null,callback:null,next:null}}function Yo(t,n,s){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(ot&2)!==0){var c=a.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),a.pending=n,xo(t,s)}return c=a.interleaved,c===null?(n.next=n,wd(a)):(n.next=c.next,c.next=n),a.interleaved=n,xo(t,s)}function vl(t,n,s){if(n=n.updateQueue,n!==null&&(n=n.shared,(s&4194240)!==0)){var a=n.lanes;a&=t.pendingLanes,s|=a,n.lanes=s,Jt(t,s)}}function cf(t,n){var s=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,s===a)){var c=null,d=null;if(s=s.firstBaseUpdate,s!==null){do{var f={eventTime:s.eventTime,lane:s.lane,tag:s.tag,payload:s.payload,callback:s.callback,next:null};d===null?c=d=f:d=d.next=f,s=s.next}while(s!==null);d===null?c=d=n:d=d.next=n}else c=d=n;s={baseState:a.baseState,firstBaseUpdate:c,lastBaseUpdate:d,shared:a.shared,effects:a.effects},t.updateQueue=s;return}t=s.lastBaseUpdate,t===null?s.firstBaseUpdate=n:t.next=n,s.lastBaseUpdate=n}function wl(t,n,s,a){var c=t.updateQueue;Ko=!1;var d=c.firstBaseUpdate,f=c.lastBaseUpdate,b=c.shared.pending;if(b!==null){c.shared.pending=null;var j=b,O=j.next;j.next=null,f===null?d=O:f.next=O,f=j;var oe=t.alternate;oe!==null&&(oe=oe.updateQueue,b=oe.lastBaseUpdate,b!==f&&(b===null?oe.firstBaseUpdate=O:b.next=O,oe.lastBaseUpdate=j))}if(d!==null){var se=c.baseState;f=0,oe=O=j=null,b=d;do{var re=b.lane,Se=b.eventTime;if((a&re)===re){oe!==null&&(oe=oe.next={eventTime:Se,lane:0,tag:b.tag,payload:b.payload,callback:b.callback,next:null});e:{var _e=t,Ee=b;switch(re=n,Se=s,Ee.tag){case 1:if(_e=Ee.payload,typeof _e=="function"){se=_e.call(Se,se,re);break e}se=_e;break e;case 3:_e.flags=_e.flags&-65537|128;case 0:if(_e=Ee.payload,re=typeof _e=="function"?_e.call(Se,se,re):_e,re==null)break e;se=I({},se,re);break e;case 2:Ko=!0}}b.callback!==null&&b.lane!==0&&(t.flags|=64,re=c.effects,re===null?c.effects=[b]:re.push(b))}else Se={eventTime:Se,lane:re,tag:b.tag,payload:b.payload,callback:b.callback,next:null},oe===null?(O=oe=Se,j=se):oe=oe.next=Se,f|=re;if(b=b.next,b===null){if(b=c.shared.pending,b===null)break;re=b,b=re.next,re.next=null,c.lastBaseUpdate=re,c.shared.pending=null}}while(!0);if(oe===null&&(j=se),c.baseState=j,c.firstBaseUpdate=O,c.lastBaseUpdate=oe,n=c.shared.interleaved,n!==null){c=n;do f|=c.lane,c=c.next;while(c!==n)}else d===null&&(c.shared.lanes=0);Rs|=f,t.lanes=f,t.memoizedState=se}}function df(t,n,s){if(t=n.effects,n.effects=null,t!==null)for(n=0;n<t.length;n++){var a=t[n],c=a.callback;if(c!==null){if(a.callback=null,a=s,typeof c!="function")throw Error(i(191,c));c.call(a)}}}var oa={},Kr=Vo(oa),sa=Vo(oa),ia=Vo(oa);function $s(t){if(t===oa)throw Error(i(174));return t}function jd(t,n){switch(yt(ia,n),yt(sa,t),yt(Kr,oa),t=n.nodeType,t){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:jt(null,"");break;default:t=t===8?n.parentNode:n,n=t.namespaceURI||null,t=t.tagName,n=jt(n,t)}wt(Kr),yt(Kr,n)}function di(){wt(Kr),wt(sa),wt(ia)}function uf(t){$s(ia.current);var n=$s(Kr.current),s=jt(n,t.type);n!==s&&(yt(sa,t),yt(Kr,s))}function Nd(t){sa.current===t&&(wt(Kr),wt(sa))}var Ct=Vo(0);function Sl(t){for(var n=t;n!==null;){if(n.tag===13){var s=n.memoizedState;if(s!==null&&(s=s.dehydrated,s===null||s.data==="$?"||s.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var kd=[];function _d(){for(var t=0;t<kd.length;t++)kd[t]._workInProgressVersionPrimary=null;kd.length=0}var jl=q.ReactCurrentDispatcher,Ed=q.ReactCurrentBatchConfig,Is=0,$t=null,Kt=null,en=null,Nl=!1,aa=!1,la=0,ox=0;function yn(){throw Error(i(321))}function Cd(t,n){if(n===null)return!1;for(var s=0;s<n.length&&s<t.length;s++)if(!D(t[s],n[s]))return!1;return!0}function $d(t,n,s,a,c,d){if(Is=d,$t=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,jl.current=t===null||t.memoizedState===null?lx:cx,t=s(a,c),aa){d=0;do{if(aa=!1,la=0,25<=d)throw Error(i(301));d+=1,en=Kt=null,n.updateQueue=null,jl.current=dx,t=s(a,c)}while(aa)}if(jl.current=El,n=Kt!==null&&Kt.next!==null,Is=0,en=Kt=$t=null,Nl=!1,n)throw Error(i(300));return t}function Id(){var t=la!==0;return la=0,t}function Yr(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return en===null?$t.memoizedState=en=t:en=en.next=t,en}function lr(){if(Kt===null){var t=$t.alternate;t=t!==null?t.memoizedState:null}else t=Kt.next;var n=en===null?$t.memoizedState:en.next;if(n!==null)en=n,Kt=t;else{if(t===null)throw Error(i(310));Kt=t,t={memoizedState:Kt.memoizedState,baseState:Kt.baseState,baseQueue:Kt.baseQueue,queue:Kt.queue,next:null},en===null?$t.memoizedState=en=t:en=en.next=t}return en}function ca(t,n){return typeof n=="function"?n(t):n}function Rd(t){var n=lr(),s=n.queue;if(s===null)throw Error(i(311));s.lastRenderedReducer=t;var a=Kt,c=a.baseQueue,d=s.pending;if(d!==null){if(c!==null){var f=c.next;c.next=d.next,d.next=f}a.baseQueue=c=d,s.pending=null}if(c!==null){d=c.next,a=a.baseState;var b=f=null,j=null,O=d;do{var oe=O.lane;if((Is&oe)===oe)j!==null&&(j=j.next={lane:0,action:O.action,hasEagerState:O.hasEagerState,eagerState:O.eagerState,next:null}),a=O.hasEagerState?O.eagerState:t(a,O.action);else{var se={lane:oe,action:O.action,hasEagerState:O.hasEagerState,eagerState:O.eagerState,next:null};j===null?(b=j=se,f=a):j=j.next=se,$t.lanes|=oe,Rs|=oe}O=O.next}while(O!==null&&O!==d);j===null?f=a:j.next=b,D(a,n.memoizedState)||(zn=!0),n.memoizedState=a,n.baseState=f,n.baseQueue=j,s.lastRenderedState=a}if(t=s.interleaved,t!==null){c=t;do d=c.lane,$t.lanes|=d,Rs|=d,c=c.next;while(c!==t)}else c===null&&(s.lanes=0);return[n.memoizedState,s.dispatch]}function Ad(t){var n=lr(),s=n.queue;if(s===null)throw Error(i(311));s.lastRenderedReducer=t;var a=s.dispatch,c=s.pending,d=n.memoizedState;if(c!==null){s.pending=null;var f=c=c.next;do d=t(d,f.action),f=f.next;while(f!==c);D(d,n.memoizedState)||(zn=!0),n.memoizedState=d,n.baseQueue===null&&(n.baseState=d),s.lastRenderedState=d}return[d,a]}function pf(){}function ff(t,n){var s=$t,a=lr(),c=n(),d=!D(a.memoizedState,c);if(d&&(a.memoizedState=c,zn=!0),a=a.queue,Td(gf.bind(null,s,a,t),[t]),a.getSnapshot!==n||d||en!==null&&en.memoizedState.tag&1){if(s.flags|=2048,da(9,mf.bind(null,s,a,c,n),void 0,null),tn===null)throw Error(i(349));(Is&30)!==0||hf(s,n,c)}return c}function hf(t,n,s){t.flags|=16384,t={getSnapshot:n,value:s},n=$t.updateQueue,n===null?(n={lastEffect:null,stores:null},$t.updateQueue=n,n.stores=[t]):(s=n.stores,s===null?n.stores=[t]:s.push(t))}function mf(t,n,s,a){n.value=s,n.getSnapshot=a,xf(n)&&yf(t)}function gf(t,n,s){return s(function(){xf(n)&&yf(t)})}function xf(t){var n=t.getSnapshot;t=t.value;try{var s=n();return!D(t,s)}catch{return!0}}function yf(t){var n=xo(t,1);n!==null&&_r(n,t,1,-1)}function bf(t){var n=Yr();return typeof t=="function"&&(t=t()),n.memoizedState=n.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:t},n.queue=t,t=t.dispatch=ax.bind(null,$t,t),[n.memoizedState,t]}function da(t,n,s,a){return t={tag:t,create:n,destroy:s,deps:a,next:null},n=$t.updateQueue,n===null?(n={lastEffect:null,stores:null},$t.updateQueue=n,n.lastEffect=t.next=t):(s=n.lastEffect,s===null?n.lastEffect=t.next=t:(a=s.next,s.next=t,t.next=a,n.lastEffect=t)),t}function vf(){return lr().memoizedState}function kl(t,n,s,a){var c=Yr();$t.flags|=t,c.memoizedState=da(1|n,s,void 0,a===void 0?null:a)}function _l(t,n,s,a){var c=lr();a=a===void 0?null:a;var d=void 0;if(Kt!==null){var f=Kt.memoizedState;if(d=f.destroy,a!==null&&Cd(a,f.deps)){c.memoizedState=da(n,s,d,a);return}}$t.flags|=t,c.memoizedState=da(1|n,s,d,a)}function wf(t,n){return kl(8390656,8,t,n)}function Td(t,n){return _l(2048,8,t,n)}function Sf(t,n){return _l(4,2,t,n)}function jf(t,n){return _l(4,4,t,n)}function Nf(t,n){if(typeof n=="function")return t=t(),n(t),function(){n(null)};if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function kf(t,n,s){return s=s!=null?s.concat([t]):null,_l(4,4,Nf.bind(null,n,t),s)}function Pd(){}function _f(t,n){var s=lr();n=n===void 0?null:n;var a=s.memoizedState;return a!==null&&n!==null&&Cd(n,a[1])?a[0]:(s.memoizedState=[t,n],t)}function Ef(t,n){var s=lr();n=n===void 0?null:n;var a=s.memoizedState;return a!==null&&n!==null&&Cd(n,a[1])?a[0]:(t=t(),s.memoizedState=[t,n],t)}function Cf(t,n,s){return(Is&21)===0?(t.baseState&&(t.baseState=!1,zn=!0),t.memoizedState=s):(D(s,n)||(s=Io(),$t.lanes|=s,Rs|=s,t.baseState=!0),n)}function sx(t,n){var s=tt;tt=s!==0&&4>s?s:4,t(!0);var a=Ed.transition;Ed.transition={};try{t(!1),n()}finally{tt=s,Ed.transition=a}}function $f(){return lr().memoizedState}function ix(t,n,s){var a=Zo(t);if(s={lane:a,action:s,hasEagerState:!1,eagerState:null,next:null},If(t))Rf(n,s);else if(s=af(t,n,s,a),s!==null){var c=Cn();_r(s,t,a,c),Af(s,n,a)}}function ax(t,n,s){var a=Zo(t),c={lane:a,action:s,hasEagerState:!1,eagerState:null,next:null};if(If(t))Rf(n,c);else{var d=t.alternate;if(t.lanes===0&&(d===null||d.lanes===0)&&(d=n.lastRenderedReducer,d!==null))try{var f=n.lastRenderedState,b=d(f,s);if(c.hasEagerState=!0,c.eagerState=b,D(b,f)){var j=n.interleaved;j===null?(c.next=c,wd(n)):(c.next=j.next,j.next=c),n.interleaved=c;return}}catch{}finally{}s=af(t,n,c,a),s!==null&&(c=Cn(),_r(s,t,a,c),Af(s,n,a))}}function If(t){var n=t.alternate;return t===$t||n!==null&&n===$t}function Rf(t,n){aa=Nl=!0;var s=t.pending;s===null?n.next=n:(n.next=s.next,s.next=n),t.pending=n}function Af(t,n,s){if((s&4194240)!==0){var a=n.lanes;a&=t.pendingLanes,s|=a,n.lanes=s,Jt(t,s)}}var El={readContext:ar,useCallback:yn,useContext:yn,useEffect:yn,useImperativeHandle:yn,useInsertionEffect:yn,useLayoutEffect:yn,useMemo:yn,useReducer:yn,useRef:yn,useState:yn,useDebugValue:yn,useDeferredValue:yn,useTransition:yn,useMutableSource:yn,useSyncExternalStore:yn,useId:yn,unstable_isNewReconciler:!1},lx={readContext:ar,useCallback:function(t,n){return Yr().memoizedState=[t,n===void 0?null:n],t},useContext:ar,useEffect:wf,useImperativeHandle:function(t,n,s){return s=s!=null?s.concat([t]):null,kl(4194308,4,Nf.bind(null,n,t),s)},useLayoutEffect:function(t,n){return kl(4194308,4,t,n)},useInsertionEffect:function(t,n){return kl(4,2,t,n)},useMemo:function(t,n){var s=Yr();return n=n===void 0?null:n,t=t(),s.memoizedState=[t,n],t},useReducer:function(t,n,s){var a=Yr();return n=s!==void 0?s(n):n,a.memoizedState=a.baseState=n,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},a.queue=t,t=t.dispatch=ix.bind(null,$t,t),[a.memoizedState,t]},useRef:function(t){var n=Yr();return t={current:t},n.memoizedState=t},useState:bf,useDebugValue:Pd,useDeferredValue:function(t){return Yr().memoizedState=t},useTransition:function(){var t=bf(!1),n=t[0];return t=sx.bind(null,t[1]),Yr().memoizedState=t,[n,t]},useMutableSource:function(){},useSyncExternalStore:function(t,n,s){var a=$t,c=Yr();if(kt){if(s===void 0)throw Error(i(407));s=s()}else{if(s=n(),tn===null)throw Error(i(349));(Is&30)!==0||hf(a,n,s)}c.memoizedState=s;var d={value:s,getSnapshot:n};return c.queue=d,wf(gf.bind(null,a,d,t),[t]),a.flags|=2048,da(9,mf.bind(null,a,d,s,n),void 0,null),s},useId:function(){var t=Yr(),n=tn.identifierPrefix;if(kt){var s=go,a=mo;s=(a&~(1<<32-mn(a)-1)).toString(32)+s,n=":"+n+"R"+s,s=la++,0<s&&(n+="H"+s.toString(32)),n+=":"}else s=ox++,n=":"+n+"r"+s.toString(32)+":";return t.memoizedState=n},unstable_isNewReconciler:!1},cx={readContext:ar,useCallback:_f,useContext:ar,useEffect:Td,useImperativeHandle:kf,useInsertionEffect:Sf,useLayoutEffect:jf,useMemo:Ef,useReducer:Rd,useRef:vf,useState:function(){return Rd(ca)},useDebugValue:Pd,useDeferredValue:function(t){var n=lr();return Cf(n,Kt.memoizedState,t)},useTransition:function(){var t=Rd(ca)[0],n=lr().memoizedState;return[t,n]},useMutableSource:pf,useSyncExternalStore:ff,useId:$f,unstable_isNewReconciler:!1},dx={readContext:ar,useCallback:_f,useContext:ar,useEffect:Td,useImperativeHandle:kf,useInsertionEffect:Sf,useLayoutEffect:jf,useMemo:Ef,useReducer:Ad,useRef:vf,useState:function(){return Ad(ca)},useDebugValue:Pd,useDeferredValue:function(t){var n=lr();return Kt===null?n.memoizedState=t:Cf(n,Kt.memoizedState,t)},useTransition:function(){var t=Ad(ca)[0],n=lr().memoizedState;return[t,n]},useMutableSource:pf,useSyncExternalStore:ff,useId:$f,unstable_isNewReconciler:!1};function jr(t,n){if(t&&t.defaultProps){n=I({},n),t=t.defaultProps;for(var s in t)n[s]===void 0&&(n[s]=t[s]);return n}return n}function Md(t,n,s,a){n=t.memoizedState,s=s(a,n),s=s==null?n:I({},n,s),t.memoizedState=s,t.lanes===0&&(t.updateQueue.baseState=s)}var Cl={isMounted:function(t){return(t=t._reactInternals)?dt(t)===t:!1},enqueueSetState:function(t,n,s){t=t._reactInternals;var a=Cn(),c=Zo(t),d=yo(a,c);d.payload=n,s!=null&&(d.callback=s),n=Yo(t,d,c),n!==null&&(_r(n,t,c,a),vl(n,t,c))},enqueueReplaceState:function(t,n,s){t=t._reactInternals;var a=Cn(),c=Zo(t),d=yo(a,c);d.tag=1,d.payload=n,s!=null&&(d.callback=s),n=Yo(t,d,c),n!==null&&(_r(n,t,c,a),vl(n,t,c))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var s=Cn(),a=Zo(t),c=yo(s,a);c.tag=2,n!=null&&(c.callback=n),n=Yo(t,c,a),n!==null&&(_r(n,t,a,s),vl(n,t,a))}};function Tf(t,n,s,a,c,d,f){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,d,f):n.prototype&&n.prototype.isPureReactComponent?!be(s,a)||!be(c,d):!0}function Pf(t,n,s){var a=!1,c=Go,d=n.contextType;return typeof d=="object"&&d!==null?d=ar(d):(c=Mn(n)?ks:xn.current,a=n.contextTypes,d=(a=a!=null)?ri(t,c):Go),n=new n(s,d),t.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Cl,t.stateNode=n,n._reactInternals=t,a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=c,t.__reactInternalMemoizedMaskedChildContext=d),n}function Mf(t,n,s,a){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(s,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(s,a),n.state!==t&&Cl.enqueueReplaceState(n,n.state,null)}function zd(t,n,s,a){var c=t.stateNode;c.props=s,c.state=t.memoizedState,c.refs={},Sd(t);var d=n.contextType;typeof d=="object"&&d!==null?c.context=ar(d):(d=Mn(n)?ks:xn.current,c.context=ri(t,d)),c.state=t.memoizedState,d=n.getDerivedStateFromProps,typeof d=="function"&&(Md(t,n,d,s),c.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(n=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),n!==c.state&&Cl.enqueueReplaceState(c,c.state,null),wl(t,s,c,a),c.state=t.memoizedState),typeof c.componentDidMount=="function"&&(t.flags|=4194308)}function ui(t,n){try{var s="",a=n;do s+=je(a),a=a.return;while(a);var c=s}catch(d){c=`
Error generating stack: `+d.message+`
`+d.stack}return{value:t,source:n,stack:c,digest:null}}function Ld(t,n,s){return{value:t,source:null,stack:s??null,digest:n??null}}function Od(t,n){try{console.error(n.value)}catch(s){setTimeout(function(){throw s})}}var ux=typeof WeakMap=="function"?WeakMap:Map;function zf(t,n,s){s=yo(-1,s),s.tag=3,s.payload={element:null};var a=n.value;return s.callback=function(){Ml||(Ml=!0,Zd=a),Od(t,n)},s}function Lf(t,n,s){s=yo(-1,s),s.tag=3;var a=t.type.getDerivedStateFromError;if(typeof a=="function"){var c=n.value;s.payload=function(){return a(c)},s.callback=function(){Od(t,n)}}var d=t.stateNode;return d!==null&&typeof d.componentDidCatch=="function"&&(s.callback=function(){Od(t,n),typeof a!="function"&&(Xo===null?Xo=new Set([this]):Xo.add(this));var f=n.stack;this.componentDidCatch(n.value,{componentStack:f!==null?f:""})}),s}function Of(t,n,s){var a=t.pingCache;if(a===null){a=t.pingCache=new ux;var c=new Set;a.set(n,c)}else c=a.get(n),c===void 0&&(c=new Set,a.set(n,c));c.has(s)||(c.add(s),t=kx.bind(null,t,n,s),n.then(t,t))}function Ff(t){do{var n;if((n=t.tag===13)&&(n=t.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return t;t=t.return}while(t!==null);return null}function Df(t,n,s,a,c){return(t.mode&1)===0?(t===n?t.flags|=65536:(t.flags|=128,s.flags|=131072,s.flags&=-52805,s.tag===1&&(s.alternate===null?s.tag=17:(n=yo(-1,1),n.tag=2,Yo(s,n,1))),s.lanes|=1),t):(t.flags|=65536,t.lanes=c,t)}var px=q.ReactCurrentOwner,zn=!1;function En(t,n,s,a){n.child=t===null?sf(n,null,s,a):ai(n,t.child,s,a)}function Bf(t,n,s,a,c){s=s.render;var d=n.ref;return ci(n,c),a=$d(t,n,s,a,d,c),s=Id(),t!==null&&!zn?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,bo(t,n,c)):(kt&&s&&pd(n),n.flags|=1,En(t,n,a,c),n.child)}function Hf(t,n,s,a,c){if(t===null){var d=s.type;return typeof d=="function"&&!iu(d)&&d.defaultProps===void 0&&s.compare===null&&s.defaultProps===void 0?(n.tag=15,n.type=d,Uf(t,n,d,a,c)):(t=Bl(s.type,null,a,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(d=t.child,(t.lanes&c)===0){var f=d.memoizedProps;if(s=s.compare,s=s!==null?s:be,s(f,a)&&t.ref===n.ref)return bo(t,n,c)}return n.flags|=1,t=ts(d,a),t.ref=n.ref,t.return=n,n.child=t}function Uf(t,n,s,a,c){if(t!==null){var d=t.memoizedProps;if(be(d,a)&&t.ref===n.ref)if(zn=!1,n.pendingProps=a=d,(t.lanes&c)!==0)(t.flags&131072)!==0&&(zn=!0);else return n.lanes=t.lanes,bo(t,n,c)}return Fd(t,n,s,a,c)}function Wf(t,n,s){var a=n.pendingProps,c=a.children,d=t!==null?t.memoizedState:null;if(a.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},yt(fi,Qn),Qn|=s;else{if((s&1073741824)===0)return t=d!==null?d.baseLanes|s:s,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:t,cachePool:null,transitions:null},n.updateQueue=null,yt(fi,Qn),Qn|=t,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},a=d!==null?d.baseLanes:s,yt(fi,Qn),Qn|=a}else d!==null?(a=d.baseLanes|s,n.memoizedState=null):a=s,yt(fi,Qn),Qn|=a;return En(t,n,c,s),n.child}function Vf(t,n){var s=n.ref;(t===null&&s!==null||t!==null&&t.ref!==s)&&(n.flags|=512,n.flags|=2097152)}function Fd(t,n,s,a,c){var d=Mn(s)?ks:xn.current;return d=ri(n,d),ci(n,c),s=$d(t,n,s,a,d,c),a=Id(),t!==null&&!zn?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,bo(t,n,c)):(kt&&a&&pd(n),n.flags|=1,En(t,n,s,c),n.child)}function Gf(t,n,s,a,c){if(Mn(s)){var d=!0;pl(n)}else d=!1;if(ci(n,c),n.stateNode===null)Il(t,n),Pf(n,s,a),zd(n,s,a,c),a=!0;else if(t===null){var f=n.stateNode,b=n.memoizedProps;f.props=b;var j=f.context,O=s.contextType;typeof O=="object"&&O!==null?O=ar(O):(O=Mn(s)?ks:xn.current,O=ri(n,O));var oe=s.getDerivedStateFromProps,se=typeof oe=="function"||typeof f.getSnapshotBeforeUpdate=="function";se||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b!==a||j!==O)&&Mf(n,f,a,O),Ko=!1;var re=n.memoizedState;f.state=re,wl(n,a,f,c),j=n.memoizedState,b!==a||re!==j||Pn.current||Ko?(typeof oe=="function"&&(Md(n,s,oe,a),j=n.memoizedState),(b=Ko||Tf(n,s,b,a,re,j,O))?(se||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=j),f.props=a,f.state=j,f.context=O,a=b):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{f=n.stateNode,lf(t,n),b=n.memoizedProps,O=n.type===n.elementType?b:jr(n.type,b),f.props=O,se=n.pendingProps,re=f.context,j=s.contextType,typeof j=="object"&&j!==null?j=ar(j):(j=Mn(s)?ks:xn.current,j=ri(n,j));var Se=s.getDerivedStateFromProps;(oe=typeof Se=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b!==se||re!==j)&&Mf(n,f,a,j),Ko=!1,re=n.memoizedState,f.state=re,wl(n,a,f,c);var _e=n.memoizedState;b!==se||re!==_e||Pn.current||Ko?(typeof Se=="function"&&(Md(n,s,Se,a),_e=n.memoizedState),(O=Ko||Tf(n,s,O,a,re,_e,j)||!1)?(oe||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(a,_e,j),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(a,_e,j)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||b===t.memoizedProps&&re===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||b===t.memoizedProps&&re===t.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=_e),f.props=a,f.state=_e,f.context=j,a=O):(typeof f.componentDidUpdate!="function"||b===t.memoizedProps&&re===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||b===t.memoizedProps&&re===t.memoizedState||(n.flags|=1024),a=!1)}return Dd(t,n,s,a,d,c)}function Dd(t,n,s,a,c,d){Vf(t,n);var f=(n.flags&128)!==0;if(!a&&!f)return c&&Qp(n,s,!1),bo(t,n,d);a=n.stateNode,px.current=n;var b=f&&typeof s.getDerivedStateFromError!="function"?null:a.render();return n.flags|=1,t!==null&&f?(n.child=ai(n,t.child,null,d),n.child=ai(n,null,b,d)):En(t,n,b,d),n.memoizedState=a.state,c&&Qp(n,s,!0),n.child}function qf(t){var n=t.stateNode;n.pendingContext?Kp(t,n.pendingContext,n.pendingContext!==n.context):n.context&&Kp(t,n.context,!1),jd(t,n.containerInfo)}function Kf(t,n,s,a,c){return ii(),gd(c),n.flags|=256,En(t,n,s,a),n.child}var Bd={dehydrated:null,treeContext:null,retryLane:0};function Hd(t){return{baseLanes:t,cachePool:null,transitions:null}}function Yf(t,n,s){var a=n.pendingProps,c=Ct.current,d=!1,f=(n.flags&128)!==0,b;if((b=f)||(b=t!==null&&t.memoizedState===null?!1:(c&2)!==0),b?(d=!0,n.flags&=-129):(t===null||t.memoizedState!==null)&&(c|=1),yt(Ct,c&1),t===null)return md(n),t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((n.mode&1)===0?n.lanes=1:t.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(f=a.children,t=a.fallback,d?(a=n.mode,d=n.child,f={mode:"hidden",children:f},(a&1)===0&&d!==null?(d.childLanes=0,d.pendingProps=f):d=Hl(f,a,0,null),t=Ms(t,a,s,null),d.return=n,t.return=n,d.sibling=t,n.child=d,n.child.memoizedState=Hd(s),n.memoizedState=Bd,t):Ud(n,f));if(c=t.memoizedState,c!==null&&(b=c.dehydrated,b!==null))return fx(t,n,f,a,b,c,s);if(d){d=a.fallback,f=n.mode,c=t.child,b=c.sibling;var j={mode:"hidden",children:a.children};return(f&1)===0&&n.child!==c?(a=n.child,a.childLanes=0,a.pendingProps=j,n.deletions=null):(a=ts(c,j),a.subtreeFlags=c.subtreeFlags&14680064),b!==null?d=ts(b,d):(d=Ms(d,f,s,null),d.flags|=2),d.return=n,a.return=n,a.sibling=d,n.child=a,a=d,d=n.child,f=t.child.memoizedState,f=f===null?Hd(s):{baseLanes:f.baseLanes|s,cachePool:null,transitions:f.transitions},d.memoizedState=f,d.childLanes=t.childLanes&~s,n.memoizedState=Bd,a}return d=t.child,t=d.sibling,a=ts(d,{mode:"visible",children:a.children}),(n.mode&1)===0&&(a.lanes=s),a.return=n,a.sibling=null,t!==null&&(s=n.deletions,s===null?(n.deletions=[t],n.flags|=16):s.push(t)),n.child=a,n.memoizedState=null,a}function Ud(t,n){return n=Hl({mode:"visible",children:n},t.mode,0,null),n.return=t,t.child=n}function $l(t,n,s,a){return a!==null&&gd(a),ai(n,t.child,null,s),t=Ud(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function fx(t,n,s,a,c,d,f){if(s)return n.flags&256?(n.flags&=-257,a=Ld(Error(i(422))),$l(t,n,f,a)):n.memoizedState!==null?(n.child=t.child,n.flags|=128,null):(d=a.fallback,c=n.mode,a=Hl({mode:"visible",children:a.children},c,0,null),d=Ms(d,c,f,null),d.flags|=2,a.return=n,d.return=n,a.sibling=d,n.child=a,(n.mode&1)!==0&&ai(n,t.child,null,f),n.child.memoizedState=Hd(f),n.memoizedState=Bd,d);if((n.mode&1)===0)return $l(t,n,f,null);if(c.data==="$!"){if(a=c.nextSibling&&c.nextSibling.dataset,a)var b=a.dgst;return a=b,d=Error(i(419)),a=Ld(d,a,void 0),$l(t,n,f,a)}if(b=(f&t.childLanes)!==0,zn||b){if(a=tn,a!==null){switch(f&-f){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(a.suspendedLanes|f))!==0?0:c,c!==0&&c!==d.retryLane&&(d.retryLane=c,xo(t,c),_r(a,t,c,-1))}return su(),a=Ld(Error(i(421))),$l(t,n,f,a)}return c.data==="$?"?(n.flags|=128,n.child=t.child,n=_x.bind(null,t),c._reactRetry=n,null):(t=d.treeContext,Yn=Wo(c.nextSibling),Kn=n,kt=!0,Sr=null,t!==null&&(sr[ir++]=mo,sr[ir++]=go,sr[ir++]=_s,mo=t.id,go=t.overflow,_s=n),n=Ud(n,a.children),n.flags|=4096,n)}function Qf(t,n,s){t.lanes|=n;var a=t.alternate;a!==null&&(a.lanes|=n),vd(t.return,n,s)}function Wd(t,n,s,a,c){var d=t.memoizedState;d===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:s,tailMode:c}:(d.isBackwards=n,d.rendering=null,d.renderingStartTime=0,d.last=a,d.tail=s,d.tailMode=c)}function Xf(t,n,s){var a=n.pendingProps,c=a.revealOrder,d=a.tail;if(En(t,n,a.children,s),a=Ct.current,(a&2)!==0)a=a&1|2,n.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Qf(t,s,n);else if(t.tag===19)Qf(t,s,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}a&=1}if(yt(Ct,a),(n.mode&1)===0)n.memoizedState=null;else switch(c){case"forwards":for(s=n.child,c=null;s!==null;)t=s.alternate,t!==null&&Sl(t)===null&&(c=s),s=s.sibling;s=c,s===null?(c=n.child,n.child=null):(c=s.sibling,s.sibling=null),Wd(n,!1,c,s,d);break;case"backwards":for(s=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&Sl(t)===null){n.child=c;break}t=c.sibling,c.sibling=s,s=c,c=t}Wd(n,!0,s,null,d);break;case"together":Wd(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Il(t,n){(n.mode&1)===0&&t!==null&&(t.alternate=null,n.alternate=null,n.flags|=2)}function bo(t,n,s){if(t!==null&&(n.dependencies=t.dependencies),Rs|=n.lanes,(s&n.childLanes)===0)return null;if(t!==null&&n.child!==t.child)throw Error(i(153));if(n.child!==null){for(t=n.child,s=ts(t,t.pendingProps),n.child=s,s.return=n;t.sibling!==null;)t=t.sibling,s=s.sibling=ts(t,t.pendingProps),s.return=n;s.sibling=null}return n.child}function hx(t,n,s){switch(n.tag){case 3:qf(n),ii();break;case 5:uf(n);break;case 1:Mn(n.type)&&pl(n);break;case 4:jd(n,n.stateNode.containerInfo);break;case 10:var a=n.type._context,c=n.memoizedProps.value;yt(yl,a._currentValue),a._currentValue=c;break;case 13:if(a=n.memoizedState,a!==null)return a.dehydrated!==null?(yt(Ct,Ct.current&1),n.flags|=128,null):(s&n.child.childLanes)!==0?Yf(t,n,s):(yt(Ct,Ct.current&1),t=bo(t,n,s),t!==null?t.sibling:null);yt(Ct,Ct.current&1);break;case 19:if(a=(s&n.childLanes)!==0,(t.flags&128)!==0){if(a)return Xf(t,n,s);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),yt(Ct,Ct.current),a)break;return null;case 22:case 23:return n.lanes=0,Wf(t,n,s)}return bo(t,n,s)}var Jf,Vd,Zf,eh;Jf=function(t,n){for(var s=n.child;s!==null;){if(s.tag===5||s.tag===6)t.appendChild(s.stateNode);else if(s.tag!==4&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===n)break;for(;s.sibling===null;){if(s.return===null||s.return===n)return;s=s.return}s.sibling.return=s.return,s=s.sibling}},Vd=function(){},Zf=function(t,n,s,a){var c=t.memoizedProps;if(c!==a){t=n.stateNode,$s(Kr.current);var d=null;switch(s){case"input":c=Ke(t,c),a=Ke(t,a),d=[];break;case"select":c=I({},c,{value:void 0}),a=I({},a,{value:void 0}),d=[];break;case"textarea":c=_t(t,c),a=_t(t,a),d=[];break;default:typeof c.onClick!="function"&&typeof a.onClick=="function"&&(t.onclick=cl)}Hn(s,a);var f;s=null;for(O in c)if(!a.hasOwnProperty(O)&&c.hasOwnProperty(O)&&c[O]!=null)if(O==="style"){var b=c[O];for(f in b)b.hasOwnProperty(f)&&(s||(s={}),s[f]="")}else O!=="dangerouslySetInnerHTML"&&O!=="children"&&O!=="suppressContentEditableWarning"&&O!=="suppressHydrationWarning"&&O!=="autoFocus"&&(u.hasOwnProperty(O)?d||(d=[]):(d=d||[]).push(O,null));for(O in a){var j=a[O];if(b=c!=null?c[O]:void 0,a.hasOwnProperty(O)&&j!==b&&(j!=null||b!=null))if(O==="style")if(b){for(f in b)!b.hasOwnProperty(f)||j&&j.hasOwnProperty(f)||(s||(s={}),s[f]="");for(f in j)j.hasOwnProperty(f)&&b[f]!==j[f]&&(s||(s={}),s[f]=j[f])}else s||(d||(d=[]),d.push(O,s)),s=j;else O==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,b=b?b.__html:void 0,j!=null&&b!==j&&(d=d||[]).push(O,j)):O==="children"?typeof j!="string"&&typeof j!="number"||(d=d||[]).push(O,""+j):O!=="suppressContentEditableWarning"&&O!=="suppressHydrationWarning"&&(u.hasOwnProperty(O)?(j!=null&&O==="onScroll"&&vt("scroll",t),d||b===j||(d=[])):(d=d||[]).push(O,j))}s&&(d=d||[]).push("style",s);var O=d;(n.updateQueue=O)&&(n.flags|=4)}},eh=function(t,n,s,a){s!==a&&(n.flags|=4)};function ua(t,n){if(!kt)switch(t.tailMode){case"hidden":n=t.tail;for(var s=null;n!==null;)n.alternate!==null&&(s=n),n=n.sibling;s===null?t.tail=null:s.sibling=null;break;case"collapsed":s=t.tail;for(var a=null;s!==null;)s.alternate!==null&&(a=s),s=s.sibling;a===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null}}function bn(t){var n=t.alternate!==null&&t.alternate.child===t.child,s=0,a=0;if(n)for(var c=t.child;c!==null;)s|=c.lanes|c.childLanes,a|=c.subtreeFlags&14680064,a|=c.flags&14680064,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)s|=c.lanes|c.childLanes,a|=c.subtreeFlags,a|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=a,t.childLanes=s,n}function mx(t,n,s){var a=n.pendingProps;switch(fd(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return bn(n),null;case 1:return Mn(n.type)&&ul(),bn(n),null;case 3:return a=n.stateNode,di(),wt(Pn),wt(xn),_d(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(gl(n)?n.flags|=4:t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Sr!==null&&(nu(Sr),Sr=null))),Vd(t,n),bn(n),null;case 5:Nd(n);var c=$s(ia.current);if(s=n.type,t!==null&&n.stateNode!=null)Zf(t,n,s,a,c),t.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!a){if(n.stateNode===null)throw Error(i(166));return bn(n),null}if(t=$s(Kr.current),gl(n)){a=n.stateNode,s=n.type;var d=n.memoizedProps;switch(a[qr]=n,a[ta]=d,t=(n.mode&1)!==0,s){case"dialog":vt("cancel",a),vt("close",a);break;case"iframe":case"object":case"embed":vt("load",a);break;case"video":case"audio":for(c=0;c<Ji.length;c++)vt(Ji[c],a);break;case"source":vt("error",a);break;case"img":case"image":case"link":vt("error",a),vt("load",a);break;case"details":vt("toggle",a);break;case"input":Ge(a,d),vt("invalid",a);break;case"select":a._wrapperState={wasMultiple:!!d.multiple},vt("invalid",a);break;case"textarea":Ze(a,d),vt("invalid",a)}Hn(s,d),c=null;for(var f in d)if(d.hasOwnProperty(f)){var b=d[f];f==="children"?typeof b=="string"?a.textContent!==b&&(d.suppressHydrationWarning!==!0&&ll(a.textContent,b,t),c=["children",b]):typeof b=="number"&&a.textContent!==""+b&&(d.suppressHydrationWarning!==!0&&ll(a.textContent,b,t),c=["children",""+b]):u.hasOwnProperty(f)&&b!=null&&f==="onScroll"&&vt("scroll",a)}switch(s){case"input":Rt(a),Vt(a,d,!0);break;case"textarea":Rt(a),rt(a);break;case"select":case"option":break;default:typeof d.onClick=="function"&&(a.onclick=cl)}a=c,n.updateQueue=a,a!==null&&(n.flags|=4)}else{f=c.nodeType===9?c:c.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=At(s)),t==="http://www.w3.org/1999/xhtml"?s==="script"?(t=f.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof a.is=="string"?t=f.createElement(s,{is:a.is}):(t=f.createElement(s),s==="select"&&(f=t,a.multiple?f.multiple=!0:a.size&&(f.size=a.size))):t=f.createElementNS(t,s),t[qr]=n,t[ta]=a,Jf(t,n,!1,!1),n.stateNode=t;e:{switch(f=mr(s,a),s){case"dialog":vt("cancel",t),vt("close",t),c=a;break;case"iframe":case"object":case"embed":vt("load",t),c=a;break;case"video":case"audio":for(c=0;c<Ji.length;c++)vt(Ji[c],t);c=a;break;case"source":vt("error",t),c=a;break;case"img":case"image":case"link":vt("error",t),vt("load",t),c=a;break;case"details":vt("toggle",t),c=a;break;case"input":Ge(t,a),c=Ke(t,a),vt("invalid",t);break;case"option":c=a;break;case"select":t._wrapperState={wasMultiple:!!a.multiple},c=I({},a,{value:void 0}),vt("invalid",t);break;case"textarea":Ze(t,a),c=_t(t,a),vt("invalid",t);break;default:c=a}Hn(s,c),b=c;for(d in b)if(b.hasOwnProperty(d)){var j=b[d];d==="style"?hn(t,j):d==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,j!=null&&sn(t,j)):d==="children"?typeof j=="string"?(s!=="textarea"||j!=="")&&Lt(t,j):typeof j=="number"&&Lt(t,""+j):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(u.hasOwnProperty(d)?j!=null&&d==="onScroll"&&vt("scroll",t):j!=null&&$(t,d,j,f))}switch(s){case"input":Rt(t),Vt(t,a,!1);break;case"textarea":Rt(t),rt(t);break;case"option":a.value!=null&&t.setAttribute("value",""+xe(a.value));break;case"select":t.multiple=!!a.multiple,d=a.value,d!=null?Ye(t,!!a.multiple,d,!1):a.defaultValue!=null&&Ye(t,!!a.multiple,a.defaultValue,!0);break;default:typeof c.onClick=="function"&&(t.onclick=cl)}switch(s){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}}a&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return bn(n),null;case 6:if(t&&n.stateNode!=null)eh(t,n,t.memoizedProps,a);else{if(typeof a!="string"&&n.stateNode===null)throw Error(i(166));if(s=$s(ia.current),$s(Kr.current),gl(n)){if(a=n.stateNode,s=n.memoizedProps,a[qr]=n,(d=a.nodeValue!==s)&&(t=Kn,t!==null))switch(t.tag){case 3:ll(a.nodeValue,s,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&ll(a.nodeValue,s,(t.mode&1)!==0)}d&&(n.flags|=4)}else a=(s.nodeType===9?s:s.ownerDocument).createTextNode(a),a[qr]=n,n.stateNode=a}return bn(n),null;case 13:if(wt(Ct),a=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(kt&&Yn!==null&&(n.mode&1)!==0&&(n.flags&128)===0)nf(),ii(),n.flags|=98560,d=!1;else if(d=gl(n),a!==null&&a.dehydrated!==null){if(t===null){if(!d)throw Error(i(318));if(d=n.memoizedState,d=d!==null?d.dehydrated:null,!d)throw Error(i(317));d[qr]=n}else ii(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;bn(n),d=!1}else Sr!==null&&(nu(Sr),Sr=null),d=!0;if(!d)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=s,n):(a=a!==null,a!==(t!==null&&t.memoizedState!==null)&&a&&(n.child.flags|=8192,(n.mode&1)!==0&&(t===null||(Ct.current&1)!==0?Yt===0&&(Yt=3):su())),n.updateQueue!==null&&(n.flags|=4),bn(n),null);case 4:return di(),Vd(t,n),t===null&&Zi(n.stateNode.containerInfo),bn(n),null;case 10:return bd(n.type._context),bn(n),null;case 17:return Mn(n.type)&&ul(),bn(n),null;case 19:if(wt(Ct),d=n.memoizedState,d===null)return bn(n),null;if(a=(n.flags&128)!==0,f=d.rendering,f===null)if(a)ua(d,!1);else{if(Yt!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=Sl(t),f!==null){for(n.flags|=128,ua(d,!1),a=f.updateQueue,a!==null&&(n.updateQueue=a,n.flags|=4),n.subtreeFlags=0,a=s,s=n.child;s!==null;)d=s,t=a,d.flags&=14680066,f=d.alternate,f===null?(d.childLanes=0,d.lanes=t,d.child=null,d.subtreeFlags=0,d.memoizedProps=null,d.memoizedState=null,d.updateQueue=null,d.dependencies=null,d.stateNode=null):(d.childLanes=f.childLanes,d.lanes=f.lanes,d.child=f.child,d.subtreeFlags=0,d.deletions=null,d.memoizedProps=f.memoizedProps,d.memoizedState=f.memoizedState,d.updateQueue=f.updateQueue,d.type=f.type,t=f.dependencies,d.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),s=s.sibling;return yt(Ct,Ct.current&1|2),n.child}t=t.sibling}d.tail!==null&&ut()>hi&&(n.flags|=128,a=!0,ua(d,!1),n.lanes=4194304)}else{if(!a)if(t=Sl(f),t!==null){if(n.flags|=128,a=!0,s=t.updateQueue,s!==null&&(n.updateQueue=s,n.flags|=4),ua(d,!0),d.tail===null&&d.tailMode==="hidden"&&!f.alternate&&!kt)return bn(n),null}else 2*ut()-d.renderingStartTime>hi&&s!==1073741824&&(n.flags|=128,a=!0,ua(d,!1),n.lanes=4194304);d.isBackwards?(f.sibling=n.child,n.child=f):(s=d.last,s!==null?s.sibling=f:n.child=f,d.last=f)}return d.tail!==null?(n=d.tail,d.rendering=n,d.tail=n.sibling,d.renderingStartTime=ut(),n.sibling=null,s=Ct.current,yt(Ct,a?s&1|2:s&1),n):(bn(n),null);case 22:case 23:return ou(),a=n.memoizedState!==null,t!==null&&t.memoizedState!==null!==a&&(n.flags|=8192),a&&(n.mode&1)!==0?(Qn&1073741824)!==0&&(bn(n),n.subtreeFlags&6&&(n.flags|=8192)):bn(n),null;case 24:return null;case 25:return null}throw Error(i(156,n.tag))}function gx(t,n){switch(fd(n),n.tag){case 1:return Mn(n.type)&&ul(),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return di(),wt(Pn),wt(xn),_d(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 5:return Nd(n),null;case 13:if(wt(Ct),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(i(340));ii()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return wt(Ct),null;case 4:return di(),null;case 10:return bd(n.type._context),null;case 22:case 23:return ou(),null;case 24:return null;default:return null}}var Rl=!1,vn=!1,xx=typeof WeakSet=="function"?WeakSet:Set,ke=null;function pi(t,n){var s=t.ref;if(s!==null)if(typeof s=="function")try{s(null)}catch(a){zt(t,n,a)}else s.current=null}function Gd(t,n,s){try{s()}catch(a){zt(t,n,a)}}var th=!1;function yx(t,n){if(od=qn,t=Mt(),Wr(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else e:{s=(s=t.ownerDocument)&&s.defaultView||window;var a=s.getSelection&&s.getSelection();if(a&&a.rangeCount!==0){s=a.anchorNode;var c=a.anchorOffset,d=a.focusNode;a=a.focusOffset;try{s.nodeType,d.nodeType}catch{s=null;break e}var f=0,b=-1,j=-1,O=0,oe=0,se=t,re=null;t:for(;;){for(var Se;se!==s||c!==0&&se.nodeType!==3||(b=f+c),se!==d||a!==0&&se.nodeType!==3||(j=f+a),se.nodeType===3&&(f+=se.nodeValue.length),(Se=se.firstChild)!==null;)re=se,se=Se;for(;;){if(se===t)break t;if(re===s&&++O===c&&(b=f),re===d&&++oe===a&&(j=f),(Se=se.nextSibling)!==null)break;se=re,re=se.parentNode}se=Se}s=b===-1||j===-1?null:{start:b,end:j}}else s=null}s=s||{start:0,end:0}}else s=null;for(sd={focusedElem:t,selectionRange:s},qn=!1,ke=n;ke!==null;)if(n=ke,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,ke=t;else for(;ke!==null;){n=ke;try{var _e=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(_e!==null){var Ee=_e.memoizedProps,Ft=_e.memoizedState,R=n.stateNode,C=R.getSnapshotBeforeUpdate(n.elementType===n.type?Ee:jr(n.type,Ee),Ft);R.__reactInternalSnapshotBeforeUpdate=C}break;case 3:var z=n.stateNode.containerInfo;z.nodeType===1?z.textContent="":z.nodeType===9&&z.documentElement&&z.removeChild(z.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(i(163))}}catch(fe){zt(n,n.return,fe)}if(t=n.sibling,t!==null){t.return=n.return,ke=t;break}ke=n.return}return _e=th,th=!1,_e}function pa(t,n,s){var a=n.updateQueue;if(a=a!==null?a.lastEffect:null,a!==null){var c=a=a.next;do{if((c.tag&t)===t){var d=c.destroy;c.destroy=void 0,d!==void 0&&Gd(n,s,d)}c=c.next}while(c!==a)}}function Al(t,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var s=n=n.next;do{if((s.tag&t)===t){var a=s.create;s.destroy=a()}s=s.next}while(s!==n)}}function qd(t){var n=t.ref;if(n!==null){var s=t.stateNode;switch(t.tag){case 5:t=s;break;default:t=s}typeof n=="function"?n(t):n.current=t}}function nh(t){var n=t.alternate;n!==null&&(t.alternate=null,nh(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&(delete n[qr],delete n[ta],delete n[cd],delete n[ex],delete n[tx])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function rh(t){return t.tag===5||t.tag===3||t.tag===4}function oh(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||rh(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Kd(t,n,s){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?s.nodeType===8?s.parentNode.insertBefore(t,n):s.insertBefore(t,n):(s.nodeType===8?(n=s.parentNode,n.insertBefore(t,s)):(n=s,n.appendChild(t)),s=s._reactRootContainer,s!=null||n.onclick!==null||(n.onclick=cl));else if(a!==4&&(t=t.child,t!==null))for(Kd(t,n,s),t=t.sibling;t!==null;)Kd(t,n,s),t=t.sibling}function Yd(t,n,s){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?s.insertBefore(t,n):s.appendChild(t);else if(a!==4&&(t=t.child,t!==null))for(Yd(t,n,s),t=t.sibling;t!==null;)Yd(t,n,s),t=t.sibling}var pn=null,Nr=!1;function Qo(t,n,s){for(s=s.child;s!==null;)sh(t,n,s),s=s.sibling}function sh(t,n,s){if(dn&&typeof dn.onCommitFiberUnmount=="function")try{dn.onCommitFiberUnmount(br,s)}catch{}switch(s.tag){case 5:vn||pi(s,n);case 6:var a=pn,c=Nr;pn=null,Qo(t,n,s),pn=a,Nr=c,pn!==null&&(Nr?(t=pn,s=s.stateNode,t.nodeType===8?t.parentNode.removeChild(s):t.removeChild(s)):pn.removeChild(s.stateNode));break;case 18:pn!==null&&(Nr?(t=pn,s=s.stateNode,t.nodeType===8?ld(t.parentNode,s):t.nodeType===1&&ld(t,s),xt(t)):ld(pn,s.stateNode));break;case 4:a=pn,c=Nr,pn=s.stateNode.containerInfo,Nr=!0,Qo(t,n,s),pn=a,Nr=c;break;case 0:case 11:case 14:case 15:if(!vn&&(a=s.updateQueue,a!==null&&(a=a.lastEffect,a!==null))){c=a=a.next;do{var d=c,f=d.destroy;d=d.tag,f!==void 0&&((d&2)!==0||(d&4)!==0)&&Gd(s,n,f),c=c.next}while(c!==a)}Qo(t,n,s);break;case 1:if(!vn&&(pi(s,n),a=s.stateNode,typeof a.componentWillUnmount=="function"))try{a.props=s.memoizedProps,a.state=s.memoizedState,a.componentWillUnmount()}catch(b){zt(s,n,b)}Qo(t,n,s);break;case 21:Qo(t,n,s);break;case 22:s.mode&1?(vn=(a=vn)||s.memoizedState!==null,Qo(t,n,s),vn=a):Qo(t,n,s);break;default:Qo(t,n,s)}}function ih(t){var n=t.updateQueue;if(n!==null){t.updateQueue=null;var s=t.stateNode;s===null&&(s=t.stateNode=new xx),n.forEach(function(a){var c=Ex.bind(null,t,a);s.has(a)||(s.add(a),a.then(c,c))})}}function kr(t,n){var s=n.deletions;if(s!==null)for(var a=0;a<s.length;a++){var c=s[a];try{var d=t,f=n,b=f;e:for(;b!==null;){switch(b.tag){case 5:pn=b.stateNode,Nr=!1;break e;case 3:pn=b.stateNode.containerInfo,Nr=!0;break e;case 4:pn=b.stateNode.containerInfo,Nr=!0;break e}b=b.return}if(pn===null)throw Error(i(160));sh(d,f,c),pn=null,Nr=!1;var j=c.alternate;j!==null&&(j.return=null),c.return=null}catch(O){zt(c,n,O)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)ah(n,t),n=n.sibling}function ah(t,n){var s=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(kr(n,t),Qr(t),a&4){try{pa(3,t,t.return),Al(3,t)}catch(Ee){zt(t,t.return,Ee)}try{pa(5,t,t.return)}catch(Ee){zt(t,t.return,Ee)}}break;case 1:kr(n,t),Qr(t),a&512&&s!==null&&pi(s,s.return);break;case 5:if(kr(n,t),Qr(t),a&512&&s!==null&&pi(s,s.return),t.flags&32){var c=t.stateNode;try{Lt(c,"")}catch(Ee){zt(t,t.return,Ee)}}if(a&4&&(c=t.stateNode,c!=null)){var d=t.memoizedProps,f=s!==null?s.memoizedProps:d,b=t.type,j=t.updateQueue;if(t.updateQueue=null,j!==null)try{b==="input"&&d.type==="radio"&&d.name!=null&&Xe(c,d),mr(b,f);var O=mr(b,d);for(f=0;f<j.length;f+=2){var oe=j[f],se=j[f+1];oe==="style"?hn(c,se):oe==="dangerouslySetInnerHTML"?sn(c,se):oe==="children"?Lt(c,se):$(c,oe,se,O)}switch(b){case"input":Ue(c,d);break;case"textarea":on(c,d);break;case"select":var re=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!d.multiple;var Se=d.value;Se!=null?Ye(c,!!d.multiple,Se,!1):re!==!!d.multiple&&(d.defaultValue!=null?Ye(c,!!d.multiple,d.defaultValue,!0):Ye(c,!!d.multiple,d.multiple?[]:"",!1))}c[ta]=d}catch(Ee){zt(t,t.return,Ee)}}break;case 6:if(kr(n,t),Qr(t),a&4){if(t.stateNode===null)throw Error(i(162));c=t.stateNode,d=t.memoizedProps;try{c.nodeValue=d}catch(Ee){zt(t,t.return,Ee)}}break;case 3:if(kr(n,t),Qr(t),a&4&&s!==null&&s.memoizedState.isDehydrated)try{xt(n.containerInfo)}catch(Ee){zt(t,t.return,Ee)}break;case 4:kr(n,t),Qr(t);break;case 13:kr(n,t),Qr(t),c=t.child,c.flags&8192&&(d=c.memoizedState!==null,c.stateNode.isHidden=d,!d||c.alternate!==null&&c.alternate.memoizedState!==null||(Jd=ut())),a&4&&ih(t);break;case 22:if(oe=s!==null&&s.memoizedState!==null,t.mode&1?(vn=(O=vn)||oe,kr(n,t),vn=O):kr(n,t),Qr(t),a&8192){if(O=t.memoizedState!==null,(t.stateNode.isHidden=O)&&!oe&&(t.mode&1)!==0)for(ke=t,oe=t.child;oe!==null;){for(se=ke=oe;ke!==null;){switch(re=ke,Se=re.child,re.tag){case 0:case 11:case 14:case 15:pa(4,re,re.return);break;case 1:pi(re,re.return);var _e=re.stateNode;if(typeof _e.componentWillUnmount=="function"){a=re,s=re.return;try{n=a,_e.props=n.memoizedProps,_e.state=n.memoizedState,_e.componentWillUnmount()}catch(Ee){zt(a,s,Ee)}}break;case 5:pi(re,re.return);break;case 22:if(re.memoizedState!==null){dh(se);continue}}Se!==null?(Se.return=re,ke=Se):dh(se)}oe=oe.sibling}e:for(oe=null,se=t;;){if(se.tag===5){if(oe===null){oe=se;try{c=se.stateNode,O?(d=c.style,typeof d.setProperty=="function"?d.setProperty("display","none","important"):d.display="none"):(b=se.stateNode,j=se.memoizedProps.style,f=j!=null&&j.hasOwnProperty("display")?j.display:null,b.style.display=Bn("display",f))}catch(Ee){zt(t,t.return,Ee)}}}else if(se.tag===6){if(oe===null)try{se.stateNode.nodeValue=O?"":se.memoizedProps}catch(Ee){zt(t,t.return,Ee)}}else if((se.tag!==22&&se.tag!==23||se.memoizedState===null||se===t)&&se.child!==null){se.child.return=se,se=se.child;continue}if(se===t)break e;for(;se.sibling===null;){if(se.return===null||se.return===t)break e;oe===se&&(oe=null),se=se.return}oe===se&&(oe=null),se.sibling.return=se.return,se=se.sibling}}break;case 19:kr(n,t),Qr(t),a&4&&ih(t);break;case 21:break;default:kr(n,t),Qr(t)}}function Qr(t){var n=t.flags;if(n&2){try{e:{for(var s=t.return;s!==null;){if(rh(s)){var a=s;break e}s=s.return}throw Error(i(160))}switch(a.tag){case 5:var c=a.stateNode;a.flags&32&&(Lt(c,""),a.flags&=-33);var d=oh(t);Yd(t,d,c);break;case 3:case 4:var f=a.stateNode.containerInfo,b=oh(t);Kd(t,b,f);break;default:throw Error(i(161))}}catch(j){zt(t,t.return,j)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function bx(t,n,s){ke=t,lh(t)}function lh(t,n,s){for(var a=(t.mode&1)!==0;ke!==null;){var c=ke,d=c.child;if(c.tag===22&&a){var f=c.memoizedState!==null||Rl;if(!f){var b=c.alternate,j=b!==null&&b.memoizedState!==null||vn;b=Rl;var O=vn;if(Rl=f,(vn=j)&&!O)for(ke=c;ke!==null;)f=ke,j=f.child,f.tag===22&&f.memoizedState!==null?uh(c):j!==null?(j.return=f,ke=j):uh(c);for(;d!==null;)ke=d,lh(d),d=d.sibling;ke=c,Rl=b,vn=O}ch(t)}else(c.subtreeFlags&8772)!==0&&d!==null?(d.return=c,ke=d):ch(t)}}function ch(t){for(;ke!==null;){var n=ke;if((n.flags&8772)!==0){var s=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:vn||Al(5,n);break;case 1:var a=n.stateNode;if(n.flags&4&&!vn)if(s===null)a.componentDidMount();else{var c=n.elementType===n.type?s.memoizedProps:jr(n.type,s.memoizedProps);a.componentDidUpdate(c,s.memoizedState,a.__reactInternalSnapshotBeforeUpdate)}var d=n.updateQueue;d!==null&&df(n,d,a);break;case 3:var f=n.updateQueue;if(f!==null){if(s=null,n.child!==null)switch(n.child.tag){case 5:s=n.child.stateNode;break;case 1:s=n.child.stateNode}df(n,f,s)}break;case 5:var b=n.stateNode;if(s===null&&n.flags&4){s=b;var j=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":j.autoFocus&&s.focus();break;case"img":j.src&&(s.src=j.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var O=n.alternate;if(O!==null){var oe=O.memoizedState;if(oe!==null){var se=oe.dehydrated;se!==null&&xt(se)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(i(163))}vn||n.flags&512&&qd(n)}catch(re){zt(n,n.return,re)}}if(n===t){ke=null;break}if(s=n.sibling,s!==null){s.return=n.return,ke=s;break}ke=n.return}}function dh(t){for(;ke!==null;){var n=ke;if(n===t){ke=null;break}var s=n.sibling;if(s!==null){s.return=n.return,ke=s;break}ke=n.return}}function uh(t){for(;ke!==null;){var n=ke;try{switch(n.tag){case 0:case 11:case 15:var s=n.return;try{Al(4,n)}catch(j){zt(n,s,j)}break;case 1:var a=n.stateNode;if(typeof a.componentDidMount=="function"){var c=n.return;try{a.componentDidMount()}catch(j){zt(n,c,j)}}var d=n.return;try{qd(n)}catch(j){zt(n,d,j)}break;case 5:var f=n.return;try{qd(n)}catch(j){zt(n,f,j)}}}catch(j){zt(n,n.return,j)}if(n===t){ke=null;break}var b=n.sibling;if(b!==null){b.return=n.return,ke=b;break}ke=n.return}}var vx=Math.ceil,Tl=q.ReactCurrentDispatcher,Qd=q.ReactCurrentOwner,cr=q.ReactCurrentBatchConfig,ot=0,tn=null,Ht=null,fn=0,Qn=0,fi=Vo(0),Yt=0,fa=null,Rs=0,Pl=0,Xd=0,ha=null,Ln=null,Jd=0,hi=1/0,vo=null,Ml=!1,Zd=null,Xo=null,zl=!1,Jo=null,Ll=0,ma=0,eu=null,Ol=-1,Fl=0;function Cn(){return(ot&6)!==0?ut():Ol!==-1?Ol:Ol=ut()}function Zo(t){return(t.mode&1)===0?1:(ot&2)!==0&&fn!==0?fn&-fn:rx.transition!==null?(Fl===0&&(Fl=Io()),Fl):(t=tt,t!==0||(t=window.event,t=t===void 0?16:ht(t.type)),t)}function _r(t,n,s,a){if(50<ma)throw ma=0,eu=null,Error(i(185));Vn(t,s,a),((ot&2)===0||t!==tn)&&(t===tn&&((ot&2)===0&&(Pl|=s),Yt===4&&es(t,fn)),On(t,a),s===1&&ot===0&&(n.mode&1)===0&&(hi=ut()+500,fl&&qo()))}function On(t,n){var s=t.callbackNode;nr(t,n);var a=tr(t,t===tn?fn:0);if(a===0)s!==null&&ln(s),t.callbackNode=null,t.callbackPriority=0;else if(n=a&-a,t.callbackPriority!==n){if(s!=null&&ln(s),n===1)t.tag===0?nx(fh.bind(null,t)):Xp(fh.bind(null,t)),Jg(function(){(ot&6)===0&&qo()}),s=null;else{switch(rr(a)){case 1:s=ft;break;case 4:s=ao;break;case 16:s=Wn;break;case 536870912:s=lo;break;default:s=Wn}s=wh(s,ph.bind(null,t))}t.callbackPriority=n,t.callbackNode=s}}function ph(t,n){if(Ol=-1,Fl=0,(ot&6)!==0)throw Error(i(327));var s=t.callbackNode;if(mi()&&t.callbackNode!==s)return null;var a=tr(t,t===tn?fn:0);if(a===0)return null;if((a&30)!==0||(a&t.expiredLanes)!==0||n)n=Dl(t,a);else{n=a;var c=ot;ot|=2;var d=mh();(tn!==t||fn!==n)&&(vo=null,hi=ut()+500,Ts(t,n));do try{jx();break}catch(b){hh(t,b)}while(!0);yd(),Tl.current=d,ot=c,Ht!==null?n=0:(tn=null,fn=0,n=Yt)}if(n!==0){if(n===2&&(c=fs(t),c!==0&&(a=c,n=tu(t,c))),n===1)throw s=fa,Ts(t,0),es(t,a),On(t,ut()),s;if(n===6)es(t,a);else{if(c=t.current.alternate,(a&30)===0&&!wx(c)&&(n=Dl(t,a),n===2&&(d=fs(t),d!==0&&(a=d,n=tu(t,d))),n===1))throw s=fa,Ts(t,0),es(t,a),On(t,ut()),s;switch(t.finishedWork=c,t.finishedLanes=a,n){case 0:case 1:throw Error(i(345));case 2:Ps(t,Ln,vo);break;case 3:if(es(t,a),(a&130023424)===a&&(n=Jd+500-ut(),10<n)){if(tr(t,0)!==0)break;if(c=t.suspendedLanes,(c&a)!==a){Cn(),t.pingedLanes|=t.suspendedLanes&c;break}t.timeoutHandle=ad(Ps.bind(null,t,Ln,vo),n);break}Ps(t,Ln,vo);break;case 4:if(es(t,a),(a&4194240)===a)break;for(n=t.eventTimes,c=-1;0<a;){var f=31-mn(a);d=1<<f,f=n[f],f>c&&(c=f),a&=~d}if(a=c,a=ut()-a,a=(120>a?120:480>a?480:1080>a?1080:1920>a?1920:3e3>a?3e3:4320>a?4320:1960*vx(a/1960))-a,10<a){t.timeoutHandle=ad(Ps.bind(null,t,Ln,vo),a);break}Ps(t,Ln,vo);break;case 5:Ps(t,Ln,vo);break;default:throw Error(i(329))}}}return On(t,ut()),t.callbackNode===s?ph.bind(null,t):null}function tu(t,n){var s=ha;return t.current.memoizedState.isDehydrated&&(Ts(t,n).flags|=256),t=Dl(t,n),t!==2&&(n=Ln,Ln=s,n!==null&&nu(n)),t}function nu(t){Ln===null?Ln=t:Ln.push.apply(Ln,t)}function wx(t){for(var n=t;;){if(n.flags&16384){var s=n.updateQueue;if(s!==null&&(s=s.stores,s!==null))for(var a=0;a<s.length;a++){var c=s[a],d=c.getSnapshot;c=c.value;try{if(!D(d(),c))return!1}catch{return!1}}}if(s=n.child,n.subtreeFlags&16384&&s!==null)s.return=n,n=s;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function es(t,n){for(n&=~Xd,n&=~Pl,t.suspendedLanes|=n,t.pingedLanes&=~n,t=t.expirationTimes;0<n;){var s=31-mn(n),a=1<<s;t[s]=-1,n&=~a}}function fh(t){if((ot&6)!==0)throw Error(i(327));mi();var n=tr(t,0);if((n&1)===0)return On(t,ut()),null;var s=Dl(t,n);if(t.tag!==0&&s===2){var a=fs(t);a!==0&&(n=a,s=tu(t,a))}if(s===1)throw s=fa,Ts(t,0),es(t,n),On(t,ut()),s;if(s===6)throw Error(i(345));return t.finishedWork=t.current.alternate,t.finishedLanes=n,Ps(t,Ln,vo),On(t,ut()),null}function ru(t,n){var s=ot;ot|=1;try{return t(n)}finally{ot=s,ot===0&&(hi=ut()+500,fl&&qo())}}function As(t){Jo!==null&&Jo.tag===0&&(ot&6)===0&&mi();var n=ot;ot|=1;var s=cr.transition,a=tt;try{if(cr.transition=null,tt=1,t)return t()}finally{tt=a,cr.transition=s,ot=n,(ot&6)===0&&qo()}}function ou(){Qn=fi.current,wt(fi)}function Ts(t,n){t.finishedWork=null,t.finishedLanes=0;var s=t.timeoutHandle;if(s!==-1&&(t.timeoutHandle=-1,Xg(s)),Ht!==null)for(s=Ht.return;s!==null;){var a=s;switch(fd(a),a.tag){case 1:a=a.type.childContextTypes,a!=null&&ul();break;case 3:di(),wt(Pn),wt(xn),_d();break;case 5:Nd(a);break;case 4:di();break;case 13:wt(Ct);break;case 19:wt(Ct);break;case 10:bd(a.type._context);break;case 22:case 23:ou()}s=s.return}if(tn=t,Ht=t=ts(t.current,null),fn=Qn=n,Yt=0,fa=null,Xd=Pl=Rs=0,Ln=ha=null,Cs!==null){for(n=0;n<Cs.length;n++)if(s=Cs[n],a=s.interleaved,a!==null){s.interleaved=null;var c=a.next,d=s.pending;if(d!==null){var f=d.next;d.next=c,a.next=f}s.pending=a}Cs=null}return t}function hh(t,n){do{var s=Ht;try{if(yd(),jl.current=El,Nl){for(var a=$t.memoizedState;a!==null;){var c=a.queue;c!==null&&(c.pending=null),a=a.next}Nl=!1}if(Is=0,en=Kt=$t=null,aa=!1,la=0,Qd.current=null,s===null||s.return===null){Yt=1,fa=n,Ht=null;break}e:{var d=t,f=s.return,b=s,j=n;if(n=fn,b.flags|=32768,j!==null&&typeof j=="object"&&typeof j.then=="function"){var O=j,oe=b,se=oe.tag;if((oe.mode&1)===0&&(se===0||se===11||se===15)){var re=oe.alternate;re?(oe.updateQueue=re.updateQueue,oe.memoizedState=re.memoizedState,oe.lanes=re.lanes):(oe.updateQueue=null,oe.memoizedState=null)}var Se=Ff(f);if(Se!==null){Se.flags&=-257,Df(Se,f,b,d,n),Se.mode&1&&Of(d,O,n),n=Se,j=O;var _e=n.updateQueue;if(_e===null){var Ee=new Set;Ee.add(j),n.updateQueue=Ee}else _e.add(j);break e}else{if((n&1)===0){Of(d,O,n),su();break e}j=Error(i(426))}}else if(kt&&b.mode&1){var Ft=Ff(f);if(Ft!==null){(Ft.flags&65536)===0&&(Ft.flags|=256),Df(Ft,f,b,d,n),gd(ui(j,b));break e}}d=j=ui(j,b),Yt!==4&&(Yt=2),ha===null?ha=[d]:ha.push(d),d=f;do{switch(d.tag){case 3:d.flags|=65536,n&=-n,d.lanes|=n;var R=zf(d,j,n);cf(d,R);break e;case 1:b=j;var C=d.type,z=d.stateNode;if((d.flags&128)===0&&(typeof C.getDerivedStateFromError=="function"||z!==null&&typeof z.componentDidCatch=="function"&&(Xo===null||!Xo.has(z)))){d.flags|=65536,n&=-n,d.lanes|=n;var fe=Lf(d,b,n);cf(d,fe);break e}}d=d.return}while(d!==null)}xh(s)}catch(Ie){n=Ie,Ht===s&&s!==null&&(Ht=s=s.return);continue}break}while(!0)}function mh(){var t=Tl.current;return Tl.current=El,t===null?El:t}function su(){(Yt===0||Yt===3||Yt===2)&&(Yt=4),tn===null||(Rs&268435455)===0&&(Pl&268435455)===0||es(tn,fn)}function Dl(t,n){var s=ot;ot|=2;var a=mh();(tn!==t||fn!==n)&&(vo=null,Ts(t,n));do try{Sx();break}catch(c){hh(t,c)}while(!0);if(yd(),ot=s,Tl.current=a,Ht!==null)throw Error(i(261));return tn=null,fn=0,Yt}function Sx(){for(;Ht!==null;)gh(Ht)}function jx(){for(;Ht!==null&&!Or();)gh(Ht)}function gh(t){var n=vh(t.alternate,t,Qn);t.memoizedProps=t.pendingProps,n===null?xh(t):Ht=n,Qd.current=null}function xh(t){var n=t;do{var s=n.alternate;if(t=n.return,(n.flags&32768)===0){if(s=mx(s,n,Qn),s!==null){Ht=s;return}}else{if(s=gx(s,n),s!==null){s.flags&=32767,Ht=s;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Yt=6,Ht=null;return}}if(n=n.sibling,n!==null){Ht=n;return}Ht=n=t}while(n!==null);Yt===0&&(Yt=5)}function Ps(t,n,s){var a=tt,c=cr.transition;try{cr.transition=null,tt=1,Nx(t,n,s,a)}finally{cr.transition=c,tt=a}return null}function Nx(t,n,s,a){do mi();while(Jo!==null);if((ot&6)!==0)throw Error(i(327));s=t.finishedWork;var c=t.finishedLanes;if(s===null)return null;if(t.finishedWork=null,t.finishedLanes=0,s===t.current)throw Error(i(177));t.callbackNode=null,t.callbackPriority=0;var d=s.lanes|s.childLanes;if(Gs(t,d),t===tn&&(Ht=tn=null,fn=0),(s.subtreeFlags&2064)===0&&(s.flags&2064)===0||zl||(zl=!0,wh(Wn,function(){return mi(),null})),d=(s.flags&15990)!==0,(s.subtreeFlags&15990)!==0||d){d=cr.transition,cr.transition=null;var f=tt;tt=1;var b=ot;ot|=4,Qd.current=null,yx(t,s),ah(s,t),Bo(sd),qn=!!od,sd=od=null,t.current=s,bx(s),io(),ot=b,tt=f,cr.transition=d}else t.current=s;if(zl&&(zl=!1,Jo=t,Ll=c),d=t.pendingLanes,d===0&&(Xo=null),Zn(s.stateNode),On(t,ut()),n!==null)for(a=t.onRecoverableError,s=0;s<n.length;s++)c=n[s],a(c.value,{componentStack:c.stack,digest:c.digest});if(Ml)throw Ml=!1,t=Zd,Zd=null,t;return(Ll&1)!==0&&t.tag!==0&&mi(),d=t.pendingLanes,(d&1)!==0?t===eu?ma++:(ma=0,eu=t):ma=0,qo(),null}function mi(){if(Jo!==null){var t=rr(Ll),n=cr.transition,s=tt;try{if(cr.transition=null,tt=16>t?16:t,Jo===null)var a=!1;else{if(t=Jo,Jo=null,Ll=0,(ot&6)!==0)throw Error(i(331));var c=ot;for(ot|=4,ke=t.current;ke!==null;){var d=ke,f=d.child;if((ke.flags&16)!==0){var b=d.deletions;if(b!==null){for(var j=0;j<b.length;j++){var O=b[j];for(ke=O;ke!==null;){var oe=ke;switch(oe.tag){case 0:case 11:case 15:pa(8,oe,d)}var se=oe.child;if(se!==null)se.return=oe,ke=se;else for(;ke!==null;){oe=ke;var re=oe.sibling,Se=oe.return;if(nh(oe),oe===O){ke=null;break}if(re!==null){re.return=Se,ke=re;break}ke=Se}}}var _e=d.alternate;if(_e!==null){var Ee=_e.child;if(Ee!==null){_e.child=null;do{var Ft=Ee.sibling;Ee.sibling=null,Ee=Ft}while(Ee!==null)}}ke=d}}if((d.subtreeFlags&2064)!==0&&f!==null)f.return=d,ke=f;else e:for(;ke!==null;){if(d=ke,(d.flags&2048)!==0)switch(d.tag){case 0:case 11:case 15:pa(9,d,d.return)}var R=d.sibling;if(R!==null){R.return=d.return,ke=R;break e}ke=d.return}}var C=t.current;for(ke=C;ke!==null;){f=ke;var z=f.child;if((f.subtreeFlags&2064)!==0&&z!==null)z.return=f,ke=z;else e:for(f=C;ke!==null;){if(b=ke,(b.flags&2048)!==0)try{switch(b.tag){case 0:case 11:case 15:Al(9,b)}}catch(Ie){zt(b,b.return,Ie)}if(b===f){ke=null;break e}var fe=b.sibling;if(fe!==null){fe.return=b.return,ke=fe;break e}ke=b.return}}if(ot=c,qo(),dn&&typeof dn.onPostCommitFiberRoot=="function")try{dn.onPostCommitFiberRoot(br,t)}catch{}a=!0}return a}finally{tt=s,cr.transition=n}}return!1}function yh(t,n,s){n=ui(s,n),n=zf(t,n,1),t=Yo(t,n,1),n=Cn(),t!==null&&(Vn(t,1,n),On(t,n))}function zt(t,n,s){if(t.tag===3)yh(t,t,s);else for(;n!==null;){if(n.tag===3){yh(n,t,s);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Xo===null||!Xo.has(a))){t=ui(s,t),t=Lf(n,t,1),n=Yo(n,t,1),t=Cn(),n!==null&&(Vn(n,1,t),On(n,t));break}}n=n.return}}function kx(t,n,s){var a=t.pingCache;a!==null&&a.delete(n),n=Cn(),t.pingedLanes|=t.suspendedLanes&s,tn===t&&(fn&s)===s&&(Yt===4||Yt===3&&(fn&130023424)===fn&&500>ut()-Jd?Ts(t,0):Xd|=s),On(t,n)}function bh(t,n){n===0&&((t.mode&1)===0?n=1:(n=co,co<<=1,(co&130023424)===0&&(co=4194304)));var s=Cn();t=xo(t,n),t!==null&&(Vn(t,n,s),On(t,s))}function _x(t){var n=t.memoizedState,s=0;n!==null&&(s=n.retryLane),bh(t,s)}function Ex(t,n){var s=0;switch(t.tag){case 13:var a=t.stateNode,c=t.memoizedState;c!==null&&(s=c.retryLane);break;case 19:a=t.stateNode;break;default:throw Error(i(314))}a!==null&&a.delete(n),bh(t,s)}var vh;vh=function(t,n,s){if(t!==null)if(t.memoizedProps!==n.pendingProps||Pn.current)zn=!0;else{if((t.lanes&s)===0&&(n.flags&128)===0)return zn=!1,hx(t,n,s);zn=(t.flags&131072)!==0}else zn=!1,kt&&(n.flags&1048576)!==0&&Jp(n,ml,n.index);switch(n.lanes=0,n.tag){case 2:var a=n.type;Il(t,n),t=n.pendingProps;var c=ri(n,xn.current);ci(n,s),c=$d(null,n,a,t,c,s);var d=Id();return n.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,Mn(a)?(d=!0,pl(n)):d=!1,n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,Sd(n),c.updater=Cl,n.stateNode=c,c._reactInternals=n,zd(n,a,t,s),n=Dd(null,n,a,!0,d,s)):(n.tag=0,kt&&d&&pd(n),En(null,n,c,s),n=n.child),n;case 16:a=n.elementType;e:{switch(Il(t,n),t=n.pendingProps,c=a._init,a=c(a._payload),n.type=a,c=n.tag=$x(a),t=jr(a,t),c){case 0:n=Fd(null,n,a,t,s);break e;case 1:n=Gf(null,n,a,t,s);break e;case 11:n=Bf(null,n,a,t,s);break e;case 14:n=Hf(null,n,a,jr(a.type,t),s);break e}throw Error(i(306,a,""))}return n;case 0:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:jr(a,c),Fd(t,n,a,c,s);case 1:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:jr(a,c),Gf(t,n,a,c,s);case 3:e:{if(qf(n),t===null)throw Error(i(387));a=n.pendingProps,d=n.memoizedState,c=d.element,lf(t,n),wl(n,a,null,s);var f=n.memoizedState;if(a=f.element,d.isDehydrated)if(d={element:a,isDehydrated:!1,cache:f.cache,pendingSuspenseBoundaries:f.pendingSuspenseBoundaries,transitions:f.transitions},n.updateQueue.baseState=d,n.memoizedState=d,n.flags&256){c=ui(Error(i(423)),n),n=Kf(t,n,a,s,c);break e}else if(a!==c){c=ui(Error(i(424)),n),n=Kf(t,n,a,s,c);break e}else for(Yn=Wo(n.stateNode.containerInfo.firstChild),Kn=n,kt=!0,Sr=null,s=sf(n,null,a,s),n.child=s;s;)s.flags=s.flags&-3|4096,s=s.sibling;else{if(ii(),a===c){n=bo(t,n,s);break e}En(t,n,a,s)}n=n.child}return n;case 5:return uf(n),t===null&&md(n),a=n.type,c=n.pendingProps,d=t!==null?t.memoizedProps:null,f=c.children,id(a,c)?f=null:d!==null&&id(a,d)&&(n.flags|=32),Vf(t,n),En(t,n,f,s),n.child;case 6:return t===null&&md(n),null;case 13:return Yf(t,n,s);case 4:return jd(n,n.stateNode.containerInfo),a=n.pendingProps,t===null?n.child=ai(n,null,a,s):En(t,n,a,s),n.child;case 11:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:jr(a,c),Bf(t,n,a,c,s);case 7:return En(t,n,n.pendingProps,s),n.child;case 8:return En(t,n,n.pendingProps.children,s),n.child;case 12:return En(t,n,n.pendingProps.children,s),n.child;case 10:e:{if(a=n.type._context,c=n.pendingProps,d=n.memoizedProps,f=c.value,yt(yl,a._currentValue),a._currentValue=f,d!==null)if(D(d.value,f)){if(d.children===c.children&&!Pn.current){n=bo(t,n,s);break e}}else for(d=n.child,d!==null&&(d.return=n);d!==null;){var b=d.dependencies;if(b!==null){f=d.child;for(var j=b.firstContext;j!==null;){if(j.context===a){if(d.tag===1){j=yo(-1,s&-s),j.tag=2;var O=d.updateQueue;if(O!==null){O=O.shared;var oe=O.pending;oe===null?j.next=j:(j.next=oe.next,oe.next=j),O.pending=j}}d.lanes|=s,j=d.alternate,j!==null&&(j.lanes|=s),vd(d.return,s,n),b.lanes|=s;break}j=j.next}}else if(d.tag===10)f=d.type===n.type?null:d.child;else if(d.tag===18){if(f=d.return,f===null)throw Error(i(341));f.lanes|=s,b=f.alternate,b!==null&&(b.lanes|=s),vd(f,s,n),f=d.sibling}else f=d.child;if(f!==null)f.return=d;else for(f=d;f!==null;){if(f===n){f=null;break}if(d=f.sibling,d!==null){d.return=f.return,f=d;break}f=f.return}d=f}En(t,n,c.children,s),n=n.child}return n;case 9:return c=n.type,a=n.pendingProps.children,ci(n,s),c=ar(c),a=a(c),n.flags|=1,En(t,n,a,s),n.child;case 14:return a=n.type,c=jr(a,n.pendingProps),c=jr(a.type,c),Hf(t,n,a,c,s);case 15:return Uf(t,n,n.type,n.pendingProps,s);case 17:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:jr(a,c),Il(t,n),n.tag=1,Mn(a)?(t=!0,pl(n)):t=!1,ci(n,s),Pf(n,a,c),zd(n,a,c,s),Dd(null,n,a,!0,t,s);case 19:return Xf(t,n,s);case 22:return Wf(t,n,s)}throw Error(i(156,n.tag))};function wh(t,n){return Un(t,n)}function Cx(t,n,s,a){this.tag=t,this.key=s,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function dr(t,n,s,a){return new Cx(t,n,s,a)}function iu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function $x(t){if(typeof t=="function")return iu(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Le)return 11;if(t===it)return 14}return 2}function ts(t,n){var s=t.alternate;return s===null?(s=dr(t.tag,n,t.key,t.mode),s.elementType=t.elementType,s.type=t.type,s.stateNode=t.stateNode,s.alternate=t,t.alternate=s):(s.pendingProps=n,s.type=t.type,s.flags=0,s.subtreeFlags=0,s.deletions=null),s.flags=t.flags&14680064,s.childLanes=t.childLanes,s.lanes=t.lanes,s.child=t.child,s.memoizedProps=t.memoizedProps,s.memoizedState=t.memoizedState,s.updateQueue=t.updateQueue,n=t.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},s.sibling=t.sibling,s.index=t.index,s.ref=t.ref,s}function Bl(t,n,s,a,c,d){var f=2;if(a=t,typeof t=="function")iu(t)&&(f=1);else if(typeof t=="string")f=5;else e:switch(t){case te:return Ms(s.children,c,d,n);case ye:f=8,c|=8;break;case A:return t=dr(12,s,n,c|2),t.elementType=A,t.lanes=d,t;case ae:return t=dr(13,s,n,c),t.elementType=ae,t.lanes=d,t;case Oe:return t=dr(19,s,n,c),t.elementType=Oe,t.lanes=d,t;case Te:return Hl(s,c,d,n);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case We:f=10;break e;case ve:f=9;break e;case Le:f=11;break e;case it:f=14;break e;case F:f=16,a=null;break e}throw Error(i(130,t==null?t:typeof t,""))}return n=dr(f,s,n,c),n.elementType=t,n.type=a,n.lanes=d,n}function Ms(t,n,s,a){return t=dr(7,t,a,n),t.lanes=s,t}function Hl(t,n,s,a){return t=dr(22,t,a,n),t.elementType=Te,t.lanes=s,t.stateNode={isHidden:!1},t}function au(t,n,s){return t=dr(6,t,null,n),t.lanes=s,t}function lu(t,n,s){return n=dr(4,t.children!==null?t.children:[],t.key,n),n.lanes=s,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}function Ix(t,n,s,a,c){this.tag=n,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=hs(0),this.expirationTimes=hs(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=hs(0),this.identifierPrefix=a,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function cu(t,n,s,a,c,d,f,b,j){return t=new Ix(t,n,s,b,j),n===1?(n=1,d===!0&&(n|=8)):n=0,d=dr(3,null,null,n),t.current=d,d.stateNode=t,d.memoizedState={element:a,isDehydrated:s,cache:null,transitions:null,pendingSuspenseBoundaries:null},Sd(d),t}function Rx(t,n,s){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ge,key:a==null?null:""+a,children:t,containerInfo:n,implementation:s}}function Sh(t){if(!t)return Go;t=t._reactInternals;e:{if(dt(t)!==t||t.tag!==1)throw Error(i(170));var n=t;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(Mn(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(i(171))}if(t.tag===1){var s=t.type;if(Mn(s))return Yp(t,s,n)}return n}function jh(t,n,s,a,c,d,f,b,j){return t=cu(s,a,!0,t,c,d,f,b,j),t.context=Sh(null),s=t.current,a=Cn(),c=Zo(s),d=yo(a,c),d.callback=n??null,Yo(s,d,c),t.current.lanes=c,Vn(t,c,a),On(t,a),t}function Ul(t,n,s,a){var c=n.current,d=Cn(),f=Zo(c);return s=Sh(s),n.context===null?n.context=s:n.pendingContext=s,n=yo(d,f),n.payload={element:t},a=a===void 0?null:a,a!==null&&(n.callback=a),t=Yo(c,n,f),t!==null&&(_r(t,c,f,d),vl(t,c,f)),f}function Wl(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Nh(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var s=t.retryLane;t.retryLane=s!==0&&s<n?s:n}}function du(t,n){Nh(t,n),(t=t.alternate)&&Nh(t,n)}function Ax(){return null}var kh=typeof reportError=="function"?reportError:function(t){console.error(t)};function uu(t){this._internalRoot=t}Vl.prototype.render=uu.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(i(409));Ul(t,n,null,null)},Vl.prototype.unmount=uu.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;As(function(){Ul(null,t,null,null)}),n[fo]=null}};function Vl(t){this._internalRoot=t}Vl.prototype.unstable_scheduleHydration=function(t){if(t){var n=Gn();t={blockedOn:null,target:t,priority:n};for(var s=0;s<ee.length&&n!==0&&n<ee[s].priority;s++);ee.splice(s,0,t),s===0&&qe(t)}};function pu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Gl(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function _h(){}function Tx(t,n,s,a,c){if(c){if(typeof a=="function"){var d=a;a=function(){var O=Wl(f);d.call(O)}}var f=jh(n,a,t,0,null,!1,!1,"",_h);return t._reactRootContainer=f,t[fo]=f.current,Zi(t.nodeType===8?t.parentNode:t),As(),f}for(;c=t.lastChild;)t.removeChild(c);if(typeof a=="function"){var b=a;a=function(){var O=Wl(j);b.call(O)}}var j=cu(t,0,!1,null,null,!1,!1,"",_h);return t._reactRootContainer=j,t[fo]=j.current,Zi(t.nodeType===8?t.parentNode:t),As(function(){Ul(n,j,s,a)}),j}function ql(t,n,s,a,c){var d=s._reactRootContainer;if(d){var f=d;if(typeof c=="function"){var b=c;c=function(){var j=Wl(f);b.call(j)}}Ul(n,f,t,c)}else f=Tx(s,n,t,c,a);return Wl(f)}Dr=function(t){switch(t.tag){case 3:var n=t.stateNode;if(n.current.memoizedState.isDehydrated){var s=An(n.pendingLanes);s!==0&&(Jt(n,s|1),On(n,ut()),(ot&6)===0&&(hi=ut()+500,qo()))}break;case 13:As(function(){var a=xo(t,1);if(a!==null){var c=Cn();_r(a,t,1,c)}}),du(t,1)}},Ro=function(t){if(t.tag===13){var n=xo(t,134217728);if(n!==null){var s=Cn();_r(n,t,134217728,s)}du(t,134217728)}},vr=function(t){if(t.tag===13){var n=Zo(t),s=xo(t,n);if(s!==null){var a=Cn();_r(s,t,n,a)}du(t,n)}},Gn=function(){return tt},ms=function(t,n){var s=tt;try{return tt=t,n()}finally{tt=s}},Y=function(t,n,s){switch(n){case"input":if(Ue(t,s),n=s.name,s.type==="radio"&&n!=null){for(s=t;s.parentNode;)s=s.parentNode;for(s=s.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<s.length;n++){var a=s[n];if(a!==t&&a.form===t.form){var c=dl(a);if(!c)throw Error(i(90));pt(a),Ue(a,c)}}}break;case"textarea":on(t,s);break;case"select":n=s.value,n!=null&&Ye(t,!!s.multiple,n,!1)}},gr=ru,no=As;var Px={usingClientEntryPoint:!1,Events:[na,ti,dl,Tr,to,ru]},ga={findFiberByHostInstance:Ns,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Mx={bundleType:ga.bundleType,version:ga.version,rendererPackageName:ga.rendererPackageName,rendererConfig:ga.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:q.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Jn(t),t===null?null:t.stateNode},findFiberByHostInstance:ga.findFiberByHostInstance||Ax,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Kl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Kl.isDisabled&&Kl.supportsFiber)try{br=Kl.inject(Mx),dn=Kl}catch{}}return Fn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Px,Fn.createPortal=function(t,n){var s=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!pu(n))throw Error(i(200));return Rx(t,n,null,s)},Fn.createRoot=function(t,n){if(!pu(t))throw Error(i(299));var s=!1,a="",c=kh;return n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(c=n.onRecoverableError)),n=cu(t,1,!1,null,null,s,!1,a,c),t[fo]=n.current,Zi(t.nodeType===8?t.parentNode:t),new uu(n)},Fn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(i(188)):(t=Object.keys(t).join(","),Error(i(268,t)));return t=Jn(n),t=t===null?null:t.stateNode,t},Fn.flushSync=function(t){return As(t)},Fn.hydrate=function(t,n,s){if(!Gl(n))throw Error(i(200));return ql(null,t,n,!0,s)},Fn.hydrateRoot=function(t,n,s){if(!pu(t))throw Error(i(405));var a=s!=null&&s.hydratedSources||null,c=!1,d="",f=kh;if(s!=null&&(s.unstable_strictMode===!0&&(c=!0),s.identifierPrefix!==void 0&&(d=s.identifierPrefix),s.onRecoverableError!==void 0&&(f=s.onRecoverableError)),n=jh(n,null,t,1,s??null,c,!1,d,f),t[fo]=n.current,Zi(t),a)for(t=0;t<a.length;t++)s=a[t],c=s._getVersion,c=c(s._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[s,c]:n.mutableSourceEagerHydrationData.push(s,c);return new Vl(n)},Fn.render=function(t,n,s){if(!Gl(n))throw Error(i(200));return ql(null,t,n,!1,s)},Fn.unmountComponentAtNode=function(t){if(!Gl(t))throw Error(i(40));return t._reactRootContainer?(As(function(){ql(null,null,t,!1,function(){t._reactRootContainer=null,t[fo]=null})}),!0):!1},Fn.unstable_batchedUpdates=ru,Fn.unstable_renderSubtreeIntoContainer=function(t,n,s,a){if(!Gl(s))throw Error(i(200));if(t==null||t._reactInternals===void 0)throw Error(i(38));return ql(t,n,s,!1,a)},Fn.version="18.3.1-next-f1338f8080-20240426",Fn}var Mh;function Gx(){if(Mh)return mu.exports;Mh=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(o){console.error(o)}}return e(),mu.exports=Vx(),mu.exports}var zh;function qx(){if(zh)return Yl;zh=1;var e=Gx();return Yl.createRoot=e.createRoot,Yl.hydrateRoot=e.hydrateRoot,Yl}var Kx=qx();const Yx="modulepreload",Qx=function(e){return"/"+e},Lh={},cs=function(o,i,l){let u=Promise.resolve();if(i&&i.length>0){let m=function(G){return Promise.all(G.map(P=>Promise.resolve(P).then(L=>({status:"fulfilled",value:L}),L=>({status:"rejected",reason:L}))))};document.getElementsByTagName("link");const v=document.querySelector("meta[property=csp-nonce]"),S=(v==null?void 0:v.nonce)||(v==null?void 0:v.getAttribute("nonce"));u=m(i.map(G=>{if(G=Qx(G),G in Lh)return;Lh[G]=!0;const P=G.endsWith(".css"),L=P?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${G}"]${L}`))return;const J=document.createElement("link");if(J.rel=P?"stylesheet":Yx,P||(J.as="script"),J.crossOrigin="",J.href=G,S&&J.setAttribute("nonce",S),document.head.appendChild(J),P)return new Promise((me,X)=>{J.addEventListener("load",me),J.addEventListener("error",()=>X(new Error(`Unable to preload CSS for ${G}`)))})}))}function p(m){const v=new Event("vite:preloadError",{cancelable:!0});if(v.payload=m,window.dispatchEvent(v),!v.defaultPrevented)throw m}return u.then(m=>{for(const v of m||[])v.status==="rejected"&&p(v.reason);return o().catch(p)})};var St="-ms-",La="-moz-",ct="-webkit-",Km="comm",Pc="rule",mp="decl",Xx="@import",Jx="@namespace",Ym="@keyframes",Zx="@layer",Qm=Math.abs,gp=String.fromCharCode,Qu=Object.assign;function e0(e,o){return Qt(e,0)^45?(((o<<2^Qt(e,0))<<2^Qt(e,1))<<2^Qt(e,2))<<2^Qt(e,3):0}function Xm(e){return e.trim()}function No(e,o){return(e=o.exec(e))?e[0]:e}function Qe(e,o,i){return e.replace(o,i)}function dc(e,o,i){return e.indexOf(o,i)}function Qt(e,o){return e.charCodeAt(o)|0}function Hs(e,o,i){return e.slice(o,i)}function Er(e){return e.length}function Jm(e){return e.length}function Ia(e,o){return o.push(e),e}function t0(e,o){return e.map(o).join("")}function Oh(e,o){return e.filter(function(i){return!No(i,o)})}var Mc=1,$i=1,Zm=0,hr=0,Ut=0,Ai="";function zc(e,o,i,l,u,p,m,v){return{value:e,root:o,parent:i,type:l,props:u,children:p,line:Mc,column:$i,length:m,return:"",siblings:v}}function os(e,o){return Qu(zc("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},o)}function gi(e){for(;e.root;)e=os(e.root,{children:[e]});Ia(e,e.siblings)}function n0(){return Ut}function r0(){return Ut=hr>0?Qt(Ai,--hr):0,$i--,Ut===10&&($i=1,Mc--),Ut}function Rr(){return Ut=hr<Zm?Qt(Ai,hr++):0,$i++,Ut===10&&($i=1,Mc++),Ut}function ss(){return Qt(Ai,hr)}function uc(){return hr}function Lc(e,o){return Hs(Ai,e,o)}function Ba(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function o0(e){return Mc=$i=1,Zm=Er(Ai=e),hr=0,[]}function s0(e){return Ai="",e}function yu(e){return Xm(Lc(hr-1,Xu(e===91?e+2:e===40?e+1:e)))}function i0(e){for(;(Ut=ss())&&Ut<33;)Rr();return Ba(e)>2||Ba(Ut)>3?"":" "}function a0(e,o){for(;--o&&Rr()&&!(Ut<48||Ut>102||Ut>57&&Ut<65||Ut>70&&Ut<97););return Lc(e,uc()+(o<6&&ss()==32&&Rr()==32))}function Xu(e){for(;Rr();)switch(Ut){case e:return hr;case 34:case 39:e!==34&&e!==39&&Xu(Ut);break;case 40:e===41&&Xu(e);break;case 92:Rr();break}return hr}function l0(e,o){for(;Rr()&&e+Ut!==57;)if(e+Ut===84&&ss()===47)break;return"/*"+Lc(o,hr-1)+"*"+gp(e===47?e:Rr())}function c0(e){for(;!Ba(ss());)Rr();return Lc(e,hr)}function d0(e){return s0(pc("",null,null,null,[""],e=o0(e),0,[0],e))}function pc(e,o,i,l,u,p,m,v,S){for(var G=0,P=0,L=m,J=0,me=0,X=0,Z=1,M=1,K=1,k=0,$="",q=u,V=p,ge=l,te=$;M;)switch(X=k,k=Rr()){case 40:if(X!=108&&Qt(te,L-1)==58){dc(te+=Qe(yu(k),"&","&\f"),"&\f",Qm(G?v[G-1]:0))!=-1&&(K=-1);break}case 34:case 39:case 91:te+=yu(k);break;case 9:case 10:case 13:case 32:te+=i0(X);break;case 92:te+=a0(uc()-1,7);continue;case 47:switch(ss()){case 42:case 47:Ia(u0(l0(Rr(),uc()),o,i,S),S),(Ba(X||1)==5||Ba(ss()||1)==5)&&Er(te)&&Hs(te,-1,void 0)!==" "&&(te+=" ");break;default:te+="/"}break;case 123*Z:v[G++]=Er(te)*K;case 125*Z:case 59:case 0:switch(k){case 0:case 125:M=0;case 59+P:K==-1&&(te=Qe(te,/\f/g,"")),me>0&&(Er(te)-L||Z===0&&X===47)&&Ia(me>32?Dh(te+";",l,i,L-1,S):Dh(Qe(te," ","")+";",l,i,L-2,S),S);break;case 59:te+=";";default:if(Ia(ge=Fh(te,o,i,G,P,u,v,$,q=[],V=[],L,p),p),k===123)if(P===0)pc(te,o,ge,ge,q,p,L,v,V);else{switch(J){case 99:if(Qt(te,3)===110)break;case 108:if(Qt(te,2)===97)break;default:P=0;case 100:case 109:case 115:}P?pc(e,ge,ge,l&&Ia(Fh(e,ge,ge,0,0,u,v,$,u,q=[],L,V),V),u,V,L,v,l?q:V):pc(te,ge,ge,ge,[""],V,0,v,V)}}G=P=me=0,Z=K=1,$=te="",L=m;break;case 58:L=1+Er(te),me=X;default:if(Z<1){if(k==123)--Z;else if(k==125&&Z++==0&&r0()==125)continue}switch(te+=gp(k),k*Z){case 38:K=P>0?1:(te+="\f",-1);break;case 44:v[G++]=(Er(te)-1)*K,K=1;break;case 64:ss()===45&&(te+=yu(Rr())),J=ss(),P=L=Er($=te+=c0(uc())),k++;break;case 45:X===45&&Er(te)==2&&(Z=0)}}return p}function Fh(e,o,i,l,u,p,m,v,S,G,P,L){for(var J=u-1,me=u===0?p:[""],X=Jm(me),Z=0,M=0,K=0;Z<l;++Z)for(var k=0,$=Hs(e,J+1,J=Qm(M=m[Z])),q=e;k<X;++k)(q=Xm(M>0?me[k]+" "+$:Qe($,/&\f/g,me[k])))&&(S[K++]=q);return zc(e,o,i,u===0?Pc:v,S,G,P,L)}function u0(e,o,i,l){return zc(e,o,i,Km,gp(n0()),Hs(e,2,-2),0,l)}function Dh(e,o,i,l,u){return zc(e,o,i,mp,Hs(e,0,l),Hs(e,l+1,-1),l,u)}function eg(e,o,i){switch(e0(e,o)){case 5103:return ct+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return ct+e+e;case 4855:return ct+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return La+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return ct+e+La+e+St+e+e;case 5936:switch(Qt(e,o+11)){case 114:return ct+e+St+Qe(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return ct+e+St+Qe(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return ct+e+St+Qe(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return ct+e+St+e+e;case 6165:return ct+e+St+"flex-"+e+e;case 5187:return ct+e+Qe(e,/(\w+).+(:[^]+)/,ct+"box-$1$2"+St+"flex-$1$2")+e;case 5443:return ct+e+St+"flex-item-"+Qe(e,/flex-|-self/g,"")+(No(e,/flex-|baseline/)?"":St+"grid-row-"+Qe(e,/flex-|-self/g,""))+e;case 4675:return ct+e+St+"flex-line-pack"+Qe(e,/align-content|flex-|-self/g,"")+e;case 5548:return ct+e+St+Qe(e,"shrink","negative")+e;case 5292:return ct+e+St+Qe(e,"basis","preferred-size")+e;case 6060:return ct+"box-"+Qe(e,"-grow","")+ct+e+St+Qe(e,"grow","positive")+e;case 4554:return ct+Qe(e,/([^-])(transform)/g,"$1"+ct+"$2")+e;case 6187:return Qe(Qe(Qe(e,/(zoom-|grab)/,ct+"$1"),/(image-set)/,ct+"$1"),e,"")+e;case 5495:case 3959:return Qe(e,/(image-set\([^]*)/,ct+"$1$`$1");case 4968:return Qe(Qe(e,/(.+:)(flex-)?(.*)/,ct+"box-pack:$3"+St+"flex-pack:$3"),/space-between/,"justify")+ct+e+e;case 4200:if(!No(e,/flex-|baseline/))return St+"grid-column-align"+Hs(e,o)+e;break;case 2592:case 3360:return St+Qe(e,"template-","")+e;case 4384:case 3616:return i&&i.some(function(l,u){return o=u,No(l.props,/grid-\w+-end/)})?~dc(e+(i=i[o].value),"span",0)?e:St+Qe(e,"-start","")+e+St+"grid-row-span:"+(~dc(i,"span",0)?No(i,/\d+/):+No(i,/\d+/)-+No(e,/\d+/))+";":St+Qe(e,"-start","")+e;case 4896:case 4128:return i&&i.some(function(l){return No(l.props,/grid-\w+-start/)})?e:St+Qe(Qe(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return Qe(e,/(.+)-inline(.+)/,ct+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Er(e)-1-o>6)switch(Qt(e,o+1)){case 109:if(Qt(e,o+4)!==45)break;case 102:return Qe(e,/(.+:)(.+)-([^]+)/,"$1"+ct+"$2-$3$1"+La+(Qt(e,o+3)==108?"$3":"$2-$3"))+e;case 115:return~dc(e,"stretch",0)?eg(Qe(e,"stretch","fill-available"),o,i)+e:e}break;case 5152:case 5920:return Qe(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(l,u,p,m,v,S,G){return St+u+":"+p+G+(m?St+u+"-span:"+(v?S:+S-+p)+G:"")+e});case 4949:if(Qt(e,o+6)===121)return Qe(e,":",":"+ct)+e;break;case 6444:switch(Qt(e,Qt(e,14)===45?18:11)){case 120:return Qe(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+ct+(Qt(e,14)===45?"inline-":"")+"box$3$1"+ct+"$2$3$1"+St+"$2box$3")+e;case 100:return Qe(e,":",":"+St)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Qe(e,"scroll-","scroll-snap-")+e}return e}function kc(e,o){for(var i="",l=0;l<e.length;l++)i+=o(e[l],l,e,o)||"";return i}function p0(e,o,i,l){switch(e.type){case Zx:if(e.children.length)break;case Xx:case Jx:case mp:return e.return=e.return||e.value;case Km:return"";case Ym:return e.return=e.value+"{"+kc(e.children,l)+"}";case Pc:if(!Er(e.value=e.props.join(",")))return""}return Er(i=kc(e.children,l))?e.return=e.value+"{"+i+"}":""}function f0(e){var o=Jm(e);return function(i,l,u,p){for(var m="",v=0;v<o;v++)m+=e[v](i,l,u,p)||"";return m}}function h0(e){return function(o){o.root||(o=o.return)&&e(o)}}function m0(e,o,i,l){if(e.length>-1&&!e.return)switch(e.type){case mp:e.return=eg(e.value,e.length,i);return;case Ym:return kc([os(e,{value:Qe(e.value,"@","@"+ct)})],l);case Pc:if(e.length)return t0(i=e.props,function(u){switch(No(u,l=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":gi(os(e,{props:[Qe(u,/:(read-\w+)/,":"+La+"$1")]})),gi(os(e,{props:[u]})),Qu(e,{props:Oh(i,l)});break;case"::placeholder":gi(os(e,{props:[Qe(u,/:(plac\w+)/,":"+ct+"input-$1")]})),gi(os(e,{props:[Qe(u,/:(plac\w+)/,":"+La+"$1")]})),gi(os(e,{props:[Qe(u,/:(plac\w+)/,St+"input-$1")]})),gi(os(e,{props:[u]})),Qu(e,{props:Oh(i,l)});break}return""})}}var ki={};function _o(e,...o){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${o.length>0?` Args: ${o.join(", ")}`:""}`)}var bu,vu;const Ii=typeof process<"u"&&ki!==void 0&&(ki.REACT_APP_SC_ATTR||ki.SC_ATTR)||"data-styled",tg="active",ng="data-styled-version",Oc="6.6.0",xp=`/*!sc*/
`,Oa=typeof window<"u"&&typeof document<"u";if(!Xt.createContext)throw _o(19);function Bh(e){if(typeof process<"u"&&ki!==void 0){const o=ki[e];if(o!==void 0&&o!=="")return o!=="false"}}const g0=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(vu=(bu=Bh("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&bu!==void 0?bu:Bh("SC_DISABLE_SPEEDY"))!==null&&vu!==void 0?vu:typeof process<"u"&&ki!==void 0&&!1),rg="sc-keyframes-",x0={};let fc=new Map,_c=new Map,hc=1;const Ra=e=>{if(fc.has(e))return fc.get(e);for(;_c.has(hc);)hc++;const o=hc++;return fc.set(e,o),_c.set(o,e),o},y0=e=>_c.get(e),b0=(e,o)=>{hc=o+1,fc.set(e,o),_c.set(o,e)},yp=Object.freeze([]),Ri=Object.freeze({});function og(e,o,i=Ri){return e.theme!==i.theme&&e.theme||o||i.theme}const v0=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,w0=/(^-|-$)/g;function sg(e){return e.replace(v0,"-").replace(w0,"")}const S0=/(a)(d)/gi,Hh=e=>String.fromCharCode(e+(e>25?39:97));function bp(e){let o,i="";for(o=Math.abs(e);o>52;o=o/52|0)i=Hh(o%52)+i;return(Hh(o%52)+i).replace(S0,"$1-$2")}const Ju=5381,Ds=(e,o)=>{let i=o.length;for(;i;)e=33*e^o.charCodeAt(--i);return e},ig=e=>Ds(Ju,e);function vp(e){return bp(ig(e)>>>0)}function j0(e){return e.displayName||e.name||"Component"}function Zu(e){return typeof e=="string"&&!0}function N0(e){return Zu(e)?`styled.${e}`:`Styled(${j0(e)})`}const ag=Symbol.for("react.memo"),k0=Symbol.for("react.forward_ref"),_0={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},E0={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},lg={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},C0={[k0]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[ag]:lg};function Uh(e){return("type"in(o=e)&&o.type.$$typeof)===ag?lg:"$$typeof"in e?C0[e.$$typeof]:_0;var o}const $0=Object.defineProperty,I0=Object.getOwnPropertyNames,R0=Object.getOwnPropertySymbols,A0=Object.getOwnPropertyDescriptor,T0=Object.getPrototypeOf,P0=Object.prototype;function cg(e,o,i){if(typeof o!="string"){const l=T0(o);l&&l!==P0&&cg(e,l,i);const u=I0(o).concat(R0(o)),p=Uh(e),m=Uh(o);for(let v=0;v<u.length;++v){const S=u[v];if(!(S in E0||i&&i[S]||m&&S in m||p&&S in p)){const G=A0(o,S);try{$0(e,S,G)}catch{}}}}return e}function Ti(e){return typeof e=="function"}const M0=Symbol.for("react.forward_ref");function wp(e){return e!=null&&(typeof e=="object"||typeof e=="function")&&e.$$typeof===M0&&"styledComponentId"in e}function Aa(e,o){return e&&o?e+" "+o:e||o||""}function Ec(e,o){return e.join("")}function Ha(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function ep(e,o,i=!1){if(!i&&!Ha(e)&&!Array.isArray(e))return o;if(Array.isArray(o))for(let l=0;l<o.length;l++)e[l]=ep(e[l],o[l]);else if(Ha(o))for(const l in o)e[l]=ep(e[l],o[l]);return e}function Sp(e,o){Object.defineProperty(e,"toString",{value:o})}const z0=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let o=this._cIndex;if(e>this._cGroup)for(let i=this._cGroup;i<e;i++)o+=this.groupSizes[i];else for(let i=this._cGroup-1;i>=e;i--)o-=this.groupSizes[i];return this._cGroup=e,this._cIndex=o,o}insertRules(e,o){if(e>=this.groupSizes.length){const u=this.groupSizes,p=u.length;let m=p;for(;e>=m;)if(m<<=1,m<0)throw _o(16,`${e}`);this.groupSizes=new Uint32Array(m),this.groupSizes.set(u),this.length=m;for(let v=p;v<m;v++)this.groupSizes[v]=0}let i=this.indexOfGroup(e+1),l=0;for(let u=0,p=o.length;u<p;u++)this.tag.insertRule(i,o[u])&&(this.groupSizes[e]++,i++,l++);l>0&&this._cGroup>e&&(this._cIndex+=l)}clearGroup(e){if(e<this.length){const o=this.groupSizes[e],i=this.indexOfGroup(e),l=i+o;this.groupSizes[e]=0;for(let u=i;u<l;u++)this.tag.deleteRule(i);o>0&&this._cGroup>e&&(this._cIndex-=o)}}getGroup(e){let o="";if(e>=this.length||this.groupSizes[e]===0)return o;const i=this.groupSizes[e],l=this.indexOfGroup(e),u=l+i;for(let p=l;p<u;p++)o+=this.tag.getRule(p)+xp;return o}},L0=`style[${Ii}][${ng}="${Oc}"]`,O0=new RegExp(`^${Ii}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),Wh=e=>typeof ShadowRoot<"u"&&e instanceof ShadowRoot||"host"in e&&e.nodeType===11,tp=e=>{if(!e)return document;if(Wh(e))return e;if("getRootNode"in e){const o=e.getRootNode();if(Wh(o))return o}return document},F0=(e,o,i)=>{const l=i.split(",");let u;for(let p=0,m=l.length;p<m;p++)(u=l[p])&&e.registerName(o,u)},D0=(e,o)=>{var i;const l=((i=o.textContent)!==null&&i!==void 0?i:"").split(xp),u=[];for(let p=0,m=l.length;p<m;p++){const v=l[p].trim();if(!v)continue;const S=v.match(O0);if(S){const G=0|parseInt(S[1],10),P=S[2];G!==0&&(b0(P,G),F0(e,P,S[3]),e.getTag().insertRules(G,u)),u.length=0}else u.push(v)}},wu=e=>{const i=tp(e.options.target).querySelectorAll(L0);for(let l=0,u=i.length;l<u;l++){const p=i[l];p&&p.getAttribute(Ii)!==tg&&(D0(e,p),p.parentNode&&p.parentNode.removeChild(p))}};let ya=!1;function B0(){if(ya!==!1)return ya;if(typeof document<"u"){const e=document.head.querySelector('meta[property="csp-nonce"]');if(e)return ya=e.nonce||e.getAttribute("content")||void 0;const o=document.head.querySelector('meta[name="sc-nonce"]');if(o)return ya=o.getAttribute("content")||void 0}return ya=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const dg=(e,o)=>{if(typeof document>"u")throw _o(20);const i=document.head,l=e||i,u=document.createElement("style"),p=(S=>{const G=Array.from(S.querySelectorAll(`style[${Ii}]`));return G[G.length-1]})(l),m=p!==void 0?p.nextSibling:null;u.setAttribute(Ii,tg),u.setAttribute(ng,Oc);const v=o||B0();return v&&u.setAttribute("nonce",v),l.insertBefore(u,m),u},H0=class{constructor(e,o){this.element=dg(e,o),this.element.appendChild(document.createTextNode("")),this.sheet=(i=>{var l;if(i.sheet)return i.sheet;const u=(l=i.getRootNode().styleSheets)!==null&&l!==void 0?l:document.styleSheets;for(let p=0,m=u.length;p<m;p++){const v=u[p];if(v.ownerNode===i)return v}throw _o(17)})(this.element),this.length=0}insertRule(e,o){try{return this.sheet.insertRule(o,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){const o=this.sheet.cssRules[e];return o&&o.cssText?o.cssText:""}},U0=class{constructor(e,o){this.element=dg(e,o),this.nodes=this.element.childNodes,this.length=0}insertRule(e,o){if(e<=this.length&&e>=0){const i=document.createTextNode(o);return this.element.insertBefore(i,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:""}};let Vh=Oa;const W0={isServer:!Oa,useCSSOMInjection:!g0};class Wa{static registerId(o){return Ra(o)}constructor(o=Ri,i={},l){this.options=Object.assign(Object.assign({},W0),o),this.gs=i,this.keyframeIds=new Set,this.names=new Map(l),this.server=!!o.isServer,!this.server&&Oa&&Vh&&(Vh=!1,wu(this)),Sp(this,()=>(u=>{const p=u.getTag(),{length:m}=p;let v="";for(let S=0;S<m;S++){const G=y0(S);if(G===void 0)continue;const P=u.names.get(G);if(P===void 0||!P.size)continue;const L=p.getGroup(S);if(L.length===0)continue;const J=Ii+".g"+S+'[id="'+G+'"]';let me="";for(const X of P)X.length>0&&(me+=X+",");v+=L+J+'{content:"'+me+'"}'+xp}return v})(this))}rehydrate(){!this.server&&Oa&&wu(this)}reconstructWithOptions(o,i=!0){const l=new Wa(Object.assign(Object.assign({},this.options),o),this.gs,i&&this.names||void 0);return l.keyframeIds=new Set(this.keyframeIds),!this.server&&Oa&&o.target!==this.options.target&&tp(this.options.target)!==tp(o.target)&&wu(l),l}allocateGSInstance(o){return this.gs[o]=(this.gs[o]||0)+1}getTag(){return this.tag||(this.tag=(o=(({useCSSOMInjection:i,target:l,nonce:u})=>i?new H0(l,u):new U0(l,u))(this.options),new z0(o)));var o}hasNameForId(o,i){var l,u;return(u=(l=this.names.get(o))===null||l===void 0?void 0:l.has(i))!==null&&u!==void 0&&u}registerName(o,i){Ra(o),o.startsWith(rg)&&this.keyframeIds.add(o);const l=this.names.get(o);l?l.add(i):this.names.set(o,new Set([i]))}insertRules(o,i,l){this.registerName(o,i),this.getTag().insertRules(Ra(o),l)}clearNames(o){this.names.has(o)&&this.names.get(o).clear()}clearRules(o){this.getTag().clearGroup(Ra(o)),this.clearNames(o)}clearTag(){this.tag=void 0}}const ug=new WeakSet,V0={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function G0(e,o){return o==null||typeof o=="boolean"||o===""?"":typeof o!="number"||o===0||e in V0||e.startsWith("--")?String(o).trim():o+"px"}const Fs=47;function Gh(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let o="";for(let i=0;i<e.length;i++){const l=e.charCodeAt(i);o+=l>=65&&l<=90?"-"+String.fromCharCode(l+32):e[i]}return o.startsWith("ms-")?"-"+o:o}const pg=Symbol.for("sc-keyframes");function q0(e){return typeof e=="object"&&e!==null&&pg in e}function fg(e){return Ti(e)&&!(e.prototype&&e.prototype.isReactComponent)}const hg=e=>e==null||e===!1||e==="",K0=Symbol.for("react.client.reference");function qh(e){return e.$$typeof===K0}function mg(e,o){for(const i in e){const l=e[i];e.hasOwnProperty(i)&&!hg(l)&&(Array.isArray(l)&&ug.has(l)||Ti(l)?o.push(Gh(i)+":",l,";"):Ha(l)?(o.push(i+" {"),mg(l,o),o.push("}")):o.push(Gh(i)+": "+G0(i,l)+";"))}}function is(e,o,i,l,u=[]){if(hg(e))return u;const p=typeof e;if(p==="string")return u.push(e),u;if(p==="function"){if(qh(e))return u;if(fg(e)&&o){const m=e(o);return is(m,o,i,l,u)}return u.push(e),u}if(Array.isArray(e)){for(let m=0;m<e.length;m++)is(e[m],o,i,l,u);return u}return wp(e)?(u.push(`.${e.styledComponentId}`),u):q0(e)?(i?(e.inject(i,l),u.push(e.getName(l))):u.push(e),u):qh(e)?u:Ha(e)?e.toString!==Object.prototype.toString?(u.push(e.toString()),u):(mg(e,u),u):(u.push(e.toString()),u)}const Y0=ig(Oc);class Q0{constructor(o,i,l){this.rules=o,this.componentId=i,this.baseHash=Ds(Y0,i),this.baseStyle=l,Wa.registerId(i)}generateAndInjectStyles(o,i,l){let u=this.baseStyle?this.baseStyle.generateAndInjectStyles(o,i,l):"";{let p="";for(let m=0;m<this.rules.length;m++){const v=this.rules[m];if(typeof v=="string")p+=v;else if(v)if(fg(v)){const S=v(o);typeof S=="string"?p+=S:S!=null&&S!==!1&&(p+=Ec(is(S,o,i,l)))}else p+=Ec(is(v,o,i,l))}if(p){this.dynamicNameCache||(this.dynamicNameCache=new Map);const m=l.hash?l.hash+p:p;let v=this.dynamicNameCache.get(m);if(!v){if(v=bp(Ds(Ds(this.baseHash,l.hash),p)>>>0),this.dynamicNameCache.size>=200){const S=this.dynamicNameCache.keys().next().value;S!==void 0&&this.dynamicNameCache.delete(S)}this.dynamicNameCache.set(m,v)}if(!i.hasNameForId(this.componentId,v)){const S=l(p,"."+v,void 0,this.componentId);i.insertRules(this.componentId,v,S)}u=Aa(u,v)}}return u}}const X0=/&/g;function gg(e,o){let i=0;for(;--o>=0&&e.charCodeAt(o)===92;)i++;return!(1&~i)}function Su(e){const o=e.length;let i="",l=0,u=0,p=0,m=!1,v=!1;for(let S=0;S<o;S++){const G=e.charCodeAt(S);if(p!==0||m||G!==Fs||e.charCodeAt(S+1)!==42)if(m)G===42&&e.charCodeAt(S+1)===Fs&&(m=!1,S++);else if(G!==34&&G!==39||gg(e,S)){if(p===0)if(G===123)u++;else if(G===125){if(u--,u<0){v=!0;let P=S+1;for(;P<o;){const L=e.charCodeAt(P);if(L===59||L===10)break;P++}P<o&&e.charCodeAt(P)===59&&P++,u=0,S=P-1,l=P;continue}u===0&&(i+=e.substring(l,S+1),l=S+1)}else G===59&&u===0&&(i+=e.substring(l,S+1),l=S+1)}else p===0?p=G:p===G&&(p=0);else m=!0,S++}return v||u!==0||p!==0?(l<o&&u===0&&p===0&&(i+=e.substring(l)),i):e}function xg(e,o){const i=o+" ",l=","+i;for(let u=0;u<e.length;u++){const p=e[u];if(p.type==="rule"){p.value=(i+p.value).replaceAll(",",l);const m=p.props,v=[];for(let S=0;S<m.length;S++)v[S]=i+m[S];p.props=v}Array.isArray(p.children)&&p.type!=="@keyframes"&&xg(p.children,o)}return e}function J0({options:e=Ri,plugins:o=yp}=Ri){let i,l,u;const p=(J,me,X)=>X.startsWith(l)&&X.endsWith(l)&&X.replaceAll(l,"").length>0?`.${i}`:J,m=o.slice();m.push(J=>{J.type===Pc&&J.value.includes("&")&&(u||(u=new RegExp(`\\${l}\\b`,"g")),J.props[0]=J.props[0].replace(X0,l).replace(u,p))}),e.prefix&&m.push(m0),m.push(p0);let v=[];const S=f0(m.concat(h0(J=>v.push(J)))),G=(J,me="",X="",Z="&")=>{i=Z,l=me,u=void 0;const M=(function(k){const $=k.indexOf("//")!==-1,q=k.indexOf("}")!==-1;if(!$&&!q)return k;if(!$)return Su(k);const V=k.length;let ge="",te=0,ye=0,A=0,We=0,ve=0,Le=!1;for(;ye<V;){const ae=k.charCodeAt(ye);if(ae!==34&&ae!==39||gg(k,ye))if(A===0)if(ae===Fs&&ye+1<V&&k.charCodeAt(ye+1)===42){for(ye+=2;ye+1<V&&(k.charCodeAt(ye)!==42||k.charCodeAt(ye+1)!==Fs);)ye++;ye+=2}else if(ae!==40)if(ae!==41)if(We>0)ye++;else if(ae===42&&ye+1<V&&k.charCodeAt(ye+1)===Fs)ge+=k.substring(te,ye),ye+=2,te=ye,Le=!0;else if(ae===Fs&&ye+1<V&&k.charCodeAt(ye+1)===Fs){for(ge+=k.substring(te,ye);ye<V&&k.charCodeAt(ye)!==10;)ye++;te=ye,Le=!0}else ae===123?ve++:ae===125&&ve--,ye++;else We>0&&We--,ye++;else We++,ye++;else ye++;else A===0?A=ae:A===ae&&(A=0),ye++}return Le?(te<V&&(ge+=k.substring(te)),ve===0?ge:Su(ge)):ve===0?k:Su(k)})(J);let K=d0(X||me?X+" "+me+" { "+M+" }":M);return e.namespace&&(K=xg(K,e.namespace)),v=[],kc(K,S),v},P=e;let L=Ju;for(let J=0;J<o.length;J++)o[J].name||_o(15),L=Ds(L,o[J].name);return P!=null&&P.namespace&&(L=Ds(L,P.namespace)),P!=null&&P.prefix&&(L=Ds(L,"p")),G.hash=L!==Ju?L.toString():"",G}const Z0=new Wa,np=J0(),yg=Xt.createContext({shouldForwardProp:void 0,styleSheet:Z0,stylis:np,stylisPlugins:void 0});yg.Consumer;function bg(){return Xt.useContext(yg)}const Ua=Xt.createContext(void 0);Ua.Consumer;function mc(e){const o=Xt.useContext(Ua),i=Xt.useMemo(()=>(function(l,u){if(!l)throw _o(14);if(Ti(l))return l(u);if(Array.isArray(l)||typeof l!="object")throw _o(8);return u?Object.assign(Object.assign({},u),l):l})(e.theme,o),[e.theme,o]);return e.children?Xt.createElement(Ua.Provider,{value:i},e.children):null}const ju={};function ey(e,o){const i=typeof e!="string"?"sc":sg(e);ju[i]=(ju[i]||0)+1;const l=i+"-"+vp(Oc+i+ju[i]);return o?o+"-"+l:l}function ty(e,o,i){const l=wp(e),u=e,p=!Zu(e),{attrs:m=yp,componentId:v=ey(o.displayName,o.parentComponentId),displayName:S=N0(e)}=o,G=o.displayName&&o.componentId?sg(o.displayName)+"-"+o.componentId:o.componentId||v,P=l&&u.attrs?u.attrs.concat(m).filter(Boolean):m;let{shouldForwardProp:L}=o;if(l&&u.shouldForwardProp){const Z=u.shouldForwardProp;if(o.shouldForwardProp){const M=o.shouldForwardProp;L=(K,k)=>Z(K,k)&&M(K,k)}else L=Z}const J=new Q0(i,G,l?u.componentStyle:void 0);function me(Z,M){return(function(K,k,$){const{attrs:q,componentStyle:V,defaultProps:ge,foldedComponentIds:te,styledComponentId:ye,target:A}=K,We=Xt.useContext(Ua),ve=bg(),Le=K.shouldForwardProp||ve.shouldForwardProp,ae=og(k,We,ge)||Ri,[Oe,it]=(function(g,H,ue){const pe=Object.assign(Object.assign({},H),{className:void 0,theme:ue});let je=null;const Pe=g.length>1;for(let le=0;le<g.length;le++){const xe=g[le],He=Ti(xe)?xe(Pe?Object.assign({},pe):pe):xe;for(const Fe in He)Fe==="className"?pe.className=Aa(pe.className,He[Fe]):Fe==="style"?pe.style=Object.assign(Object.assign({},pe.style),He[Fe]):He[Fe]===void 0?Fe in pe&&(pe[Fe]!==void 0&&(je||(je=[])).push(Fe),pe[Fe]=void 0):pe[Fe]=He[Fe]}return"className"in H&&typeof H.className=="string"&&(pe.className=Aa(pe.className,H.className)),[pe,je]})(q,k,ae),F=V.generateAndInjectStyles(Oe,ve.styleSheet,ve.stylis),Te=Oe.as||A,T=Zu(Te),W=(function(g,H,ue,pe,je,Pe){const le={};for(const xe in g)xe[0]==="$"||xe==="as"||xe==="theme"&&g.theme===ue||(xe==="forwardedAs"?g.forwardedAs!==void 0&&(le.as=g.forwardedAs):g[xe]===void 0?xe==="className"||je||Pe!==null&&Pe.indexOf(xe)!==-1||pe&&!pe(xe,H)||(le[xe]=void 0):pe&&!pe(xe,H)||(le[xe]=g[xe]));return le})(Oe,Te,ae,Le,T,it);let I=Aa(te,ye);return F&&(I+=" "+F),Oe.className&&(I+=" "+Oe.className),W[T&&Te.includes("-")?"class":"className"]=I,$&&(W.ref=$),y.createElement(Te,W)})(X,Z,M)}me.displayName=S;let X=Xt.forwardRef(me);return X.attrs=P,X.componentStyle=J,X.displayName=S,X.shouldForwardProp=L,X.foldedComponentIds=l?Aa(u.foldedComponentIds,u.styledComponentId):"",X.styledComponentId=G,X.target=l?u.target:e,Object.defineProperty(X,"defaultProps",{get(){return this._foldedDefaultProps},set(Z){this._foldedDefaultProps=l?(function(M,...K){for(const k of K)ep(M,k,!0);return M})({},u.defaultProps,Z):Z}}),Sp(X,()=>`.${X.styledComponentId}`),p&&cg(X,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),X}var ny=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function Kh(e,o){const i=[e[0]];for(let l=0,u=o.length;l<u;l+=1)i.push(o[l],e[l+1]);return i}const Yh=e=>(ug.add(e),e);function jp(e,...o){if(Ti(e)||Ha(e))return Yh(is(Kh(yp,[e,...o])));const i=e;return o.length===0&&i.length===1&&typeof i[0]=="string"?is(i):Yh(is(Kh(i,o)))}function rp(e,o,i=Ri){if(!o)throw _o(1,o);const l=(u,...p)=>e(o,i,jp(u,...p));return l.attrs=u=>rp(e,o,Object.assign(Object.assign({},i),{attrs:Array.prototype.concat(i.attrs,u).filter(Boolean)})),l.withConfig=u=>rp(e,o,Object.assign(Object.assign({},i),u)),l}const vg=e=>rp(ty,e),N=vg;ny.forEach(e=>{N[e]=vg(e)});class ry{constructor(o,i){this.instanceRules=new Map,this.rules=o,this.componentId=i,this.isStatic=(function(l){for(let u=0;u<l.length;u+=1){const p=l[u];if(Ti(p)&&!wp(p))return!1}return!0})(o),Wa.registerId(this.componentId)}removeStyles(o,i){this.instanceRules.delete(o),this.rebuildGroup(i)}renderStyles(o,i,l,u){const p=this.componentId;if(this.isStatic){if(l.hasNameForId(p,p+o))this.instanceRules.has(o)||this.computeRules(o,i,l,u);else{const v=this.computeRules(o,i,l,u);l.insertRules(p,v.name,v.rules)}return}const m=this.instanceRules.get(o);if(this.computeRules(o,i,l,u),!l.server&&m){const v=m.rules,S=this.instanceRules.get(o).rules;if(v.length===S.length){let G=!0;for(let P=0;P<v.length;P++)if(v[P]!==S[P]){G=!1;break}if(G)return}}this.rebuildGroup(l)}computeRules(o,i,l,u){const p=Ec(is(this.rules,i,l,u)),m={name:this.componentId+o,rules:u(p,"")};return this.instanceRules.set(o,m),m}rebuildGroup(o){const i=this.componentId;o.clearRules(i);for(const l of this.instanceRules.values())o.insertRules(i,l.name,l.rules)}}function oy(e,...o){const i=jp(e,...o),l=`sc-global-${vp(JSON.stringify(i))}`,u=new ry(i,l),p=v=>{const S=bg(),G=Xt.useContext(Ua);let P;{const L=Xt.useRef(null);L.current===null&&(L.current=S.styleSheet.allocateGSInstance(l)),P=L.current}S.styleSheet.server&&m(P,v,S.styleSheet,G,S.stylis);{const L=u.isStatic?[P,S.styleSheet,u]:[P,v,S.styleSheet,G,S.stylis,u],J=Xt.useRef(u);Xt.useLayoutEffect(()=>{S.styleSheet.server||(J.current!==u&&(S.styleSheet.clearRules(l),J.current=u),m(P,v,S.styleSheet,G,S.stylis))},L),Xt.useLayoutEffect(()=>()=>{S.styleSheet.server||u.removeStyles(P,S.styleSheet)},[P,S.styleSheet,u])}return S.styleSheet.server&&u.instanceRules.delete(P),null};function m(v,S,G,P,L){if(u.isStatic)u.renderStyles(v,x0,G,L);else{const J=Object.assign(Object.assign({},S),{theme:og(S,P,p.defaultProps)});u.renderStyles(v,J,G,L)}}return Xt.memo(p)}var wg;class sy{constructor(o,i){this[wg]=!0,this.inject=(l,u=np)=>{const p=this.getName(u);if(!l.hasNameForId(this.id,p)){const m=u(this.rules,p,"@keyframes");l.insertRules(this.id,p,m)}},this.name=o,this.id=rg+o,this.rules=i,Ra(this.id),Sp(this,()=>{throw _o(12,String(this.name))})}getName(o=np){return o.hash?this.name+bp(+o.hash>>>0):this.name}}function Us(e,...o){const i=Ec(jp(e,...o)),l=vp(i);return new sy(l,i)}wg=pg;const de={colors:{bgCanvas:"#F4F5F2",bgSurface:"#FFFFFF",bgSurfaceSubtle:"#F6F7F4",bgSurfaceHover:"#EEF1EC",bgElevated:"#FFFFFF",bgGlassHeavy:"rgba(255, 255, 255, 0.96)",borderSubtle:"rgba(30, 36, 32, 0.09)",borderStrong:"rgba(30, 36, 32, 0.18)",textPrimary:"#1E2420",textSecondary:"#5B655F",textMuted:"#7B857F",brandPrimary:"#2D6A4F",brandPrimaryHover:"#23533D",brandPrimaryLight:"#52796B",brandPrimarySubtle:"rgba(45, 106, 79, 0.09)",accentMuted:"#3E5C52",status:{NORMAL:"#2D6A4F",WARNING:"#B45309",CRITICAL:"#C81E1E",OFFLINE:"#64748B"},statusBg:{NORMAL:"rgba(45, 106, 79, 0.10)",WARNING:"rgba(180, 83, 9, 0.10)",CRITICAL:"rgba(200, 30, 30, 0.09)",OFFLINE:"rgba(100, 116, 139, 0.11)"}},radius:{sm:"6px",md:"10px",lg:"12px",pill:"999px"},motion:{ease:"cubic-bezier(0.2, 0.8, 0.2, 1)",fast:"150ms",press:"90ms",panel:"200ms"},shadows:{sm:"0 1px 2px rgba(30, 36, 32, 0.04)",md:"0 6px 20px rgba(30, 36, 32, 0.07)",lg:"0 18px 44px rgba(30, 36, 32, 0.12)"},fonts:{sans:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",display:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",mono:"'JetBrains Mono', 'Consolas', monospace"}},iy={LOW:"Baixo",MEDIUM:"Médio",HIGH:"Alto"};function Np(e,o="2.3.0"){if(!e||typeof e!="string")return!1;const i=p=>{const m=String(p).match(/(\d+)\.(\d+)(?:\.(\d+))?/);return m?[Number(m[1]),Number(m[2]),Number(m[3]||0)]:null},l=i(e),u=i(o);if(!l||!u)return!1;for(let p=0;p<3;p+=1){if(l[p]<u[p])return!0;if(l[p]>u[p])return!1}return!1}const ay=/Ã[\u0080-\u00BF]|Â[\u0080-\u00BF]/;function ce(e){if(!e||typeof e!="string")return e||"";if(!ay.test(e))return e;try{const o=new Uint8Array(e.length);for(let l=0;l<e.length;l++){const u=e.charCodeAt(l);if(u>255)return e;o[l]=u&255}const i=new TextDecoder("utf-8",{fatal:!1}).decode(o);if(!i.includes("�"))return i}catch{}return e.replace(/Ã“/g,"Ó").replace(/Ã§/g,"ç").replace(/Ã£/g,"ã").replace(/Ã¡/g,"á").replace(/Ã©/g,"é").replace(/Ã­/g,"í").replace(/Ã³/g,"ó").replace(/Ãº/g,"ú").replace(/Ã¢/g,"â").replace(/Ãª/g,"ê").replace(/Ã´/g,"ô").replace(/Ã‡/g,"Ç").replace(/Ãƒ/g,"Ã")}const Qh="pulso_rmm_chunk_reload_at",ly=15e3;function op(e){if(!e)return!1;const o=String((e==null?void 0:e.message)||e||"");return String((e==null?void 0:e.name)||"")==="ChunkLoadError"||/Failed to fetch dynamically imported module/i.test(o)||/Importing a module script failed/i.test(o)||/error loading dynamically imported module/i.test(o)||/Loading chunk [\w-]+ failed/i.test(o)||/Unable to preload CSS/i.test(o)}function kp(){if(typeof window>"u")return!1;try{const e=Date.now(),o=Number(window.sessionStorage.getItem(Qh)||0);return o>0&&e-o<ly?!1:(window.sessionStorage.setItem(Qh,String(e)),window.location.reload(),!0)}catch{return!1}}function ds(e){return y.lazy(()=>e().catch(o=>{if(op(o)&&kp())return new Promise(()=>{});throw o}))}function cy(){typeof window>"u"||window.addEventListener("vite:preloadError",e=>{var o;(o=e==null?void 0:e.preventDefault)==null||o.call(e),kp()})}const gc=oy`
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
`,eo=Object.create(null);eo.open="0";eo.close="1";eo.ping="2";eo.pong="3";eo.message="4";eo.upgrade="5";eo.noop="6";const xc=Object.create(null);Object.keys(eo).forEach(e=>{xc[eo[e]]=e});const sp={type:"error",data:"parser error"},Sg=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",jg=typeof ArrayBuffer=="function",Ng=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e&&e.buffer instanceof ArrayBuffer,_p=({type:e,data:o},i,l)=>Sg&&o instanceof Blob?i?l(o):Xh(o,l):jg&&(o instanceof ArrayBuffer||Ng(o))?i?l(o):Xh(new Blob([o]),l):l(eo[e]+(o||"")),Xh=(e,o)=>{const i=new FileReader;return i.onload=function(){const l=i.result.split(",")[1];o("b"+(l||""))},i.readAsDataURL(e)};function Jh(e){return e instanceof Uint8Array?e:e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}let Nu;function dy(e,o){if(Sg&&e.data instanceof Blob)return e.data.arrayBuffer().then(Jh).then(o);if(jg&&(e.data instanceof ArrayBuffer||Ng(e.data)))return o(Jh(e.data));_p(e,!1,i=>{Nu||(Nu=new TextEncoder),o(Nu.encode(i))})}const Zh="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Ta=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let e=0;e<Zh.length;e++)Ta[Zh.charCodeAt(e)]=e;const uy=e=>{let o=e.length*.75,i=e.length,l,u=0,p,m,v,S;e[e.length-1]==="="&&(o--,e[e.length-2]==="="&&o--);const G=new ArrayBuffer(o),P=new Uint8Array(G);for(l=0;l<i;l+=4)p=Ta[e.charCodeAt(l)],m=Ta[e.charCodeAt(l+1)],v=Ta[e.charCodeAt(l+2)],S=Ta[e.charCodeAt(l+3)],P[u++]=p<<2|m>>4,P[u++]=(m&15)<<4|v>>2,P[u++]=(v&3)<<6|S&63;return G},py=typeof ArrayBuffer=="function",Ep=(e,o)=>{if(typeof e!="string")return{type:"message",data:kg(e,o)};const i=e.charAt(0);return i==="b"?{type:"message",data:fy(e.substring(1),o)}:xc[i]?e.length>1?{type:xc[i],data:e.substring(1)}:{type:xc[i]}:sp},fy=(e,o)=>{if(py){const i=uy(e);return kg(i,o)}else return{base64:!0,data:e}},kg=(e,o)=>{switch(o){case"blob":return e instanceof Blob?e:new Blob([e]);case"arraybuffer":default:return e instanceof ArrayBuffer?e:e.buffer}},_g="",hy=(e,o)=>{const i=e.length,l=new Array(i);let u=0;e.forEach((p,m)=>{_p(p,!1,v=>{l[m]=v,++u===i&&o(l.join(_g))})})},my=(e,o)=>{const i=e.split(_g),l=[];for(let u=0;u<i.length;u++){const p=Ep(i[u],o);if(l.push(p),p.type==="error")break}return l};function gy(){return new TransformStream({transform(e,o){dy(e,i=>{const l=i.length;let u;if(l<126)u=new Uint8Array(1),new DataView(u.buffer).setUint8(0,l);else if(l<65536){u=new Uint8Array(3);const p=new DataView(u.buffer);p.setUint8(0,126),p.setUint16(1,l)}else{u=new Uint8Array(9);const p=new DataView(u.buffer);p.setUint8(0,127),p.setBigUint64(1,BigInt(l))}e.data&&typeof e.data!="string"&&(u[0]|=128),o.enqueue(u),o.enqueue(i)})}})}let ku;function Ql(e){return e.reduce((o,i)=>o+i.length,0)}function Xl(e,o){if(e[0].length===o)return e.shift();const i=new Uint8Array(o);let l=0;for(let u=0;u<o;u++)i[u]=e[0][l++],l===e[0].length&&(e.shift(),l=0);return e.length&&l<e[0].length&&(e[0]=e[0].slice(l)),i}function xy(e,o){ku||(ku=new TextDecoder);const i=[];let l=0,u=-1,p=!1;return new TransformStream({transform(m,v){for(i.push(m);;){if(l===0){if(Ql(i)<1)break;const S=Xl(i,1);p=(S[0]&128)===128,u=S[0]&127,u<126?l=3:u===126?l=1:l=2}else if(l===1){if(Ql(i)<2)break;const S=Xl(i,2);u=new DataView(S.buffer,S.byteOffset,S.length).getUint16(0),l=3}else if(l===2){if(Ql(i)<8)break;const S=Xl(i,8),G=new DataView(S.buffer,S.byteOffset,S.length),P=G.getUint32(0);if(P>Math.pow(2,21)-1){v.enqueue(sp);break}u=P*Math.pow(2,32)+G.getUint32(4),l=3}else{if(Ql(i)<u)break;const S=Xl(i,u);v.enqueue(Ep(p?S:ku.decode(S),o)),l=0}if(u===0||u>e){v.enqueue(sp);break}}}})}const Eg=4;function Wt(e){if(e)return yy(e)}function yy(e){for(var o in Wt.prototype)e[o]=Wt.prototype[o];return e}Wt.prototype.on=Wt.prototype.addEventListener=function(e,o){return this._callbacks=this._callbacks||{},(this._callbacks["$"+e]=this._callbacks["$"+e]||[]).push(o),this};Wt.prototype.once=function(e,o){function i(){this.off(e,i),o.apply(this,arguments)}return i.fn=o,this.on(e,i),this};Wt.prototype.off=Wt.prototype.removeListener=Wt.prototype.removeAllListeners=Wt.prototype.removeEventListener=function(e,o){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var i=this._callbacks["$"+e];if(!i)return this;if(arguments.length==1)return delete this._callbacks["$"+e],this;for(var l,u=0;u<i.length;u++)if(l=i[u],l===o||l.fn===o){i.splice(u,1);break}return i.length===0&&delete this._callbacks["$"+e],this};Wt.prototype.emit=function(e){this._callbacks=this._callbacks||{};for(var o=new Array(arguments.length-1),i=this._callbacks["$"+e],l=1;l<arguments.length;l++)o[l-1]=arguments[l];if(i){i=i.slice(0);for(var l=0,u=i.length;l<u;++l)i[l].apply(this,o)}return this};Wt.prototype.emitReserved=Wt.prototype.emit;Wt.prototype.listeners=function(e){return this._callbacks=this._callbacks||{},this._callbacks["$"+e]||[]};Wt.prototype.hasListeners=function(e){return!!this.listeners(e).length};const Fc=typeof Promise=="function"&&typeof Promise.resolve=="function"?o=>Promise.resolve().then(o):(o,i)=>i(o,0),fr=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),by="arraybuffer";function Cg(e,...o){return o.reduce((i,l)=>(e.hasOwnProperty(l)&&(i[l]=e[l]),i),{})}const vy=fr.setTimeout,wy=fr.clearTimeout;function Dc(e,o){o.useNativeTimers?(e.setTimeoutFn=vy.bind(fr),e.clearTimeoutFn=wy.bind(fr)):(e.setTimeoutFn=fr.setTimeout.bind(fr),e.clearTimeoutFn=fr.clearTimeout.bind(fr))}const Sy=1.33;function jy(e){return typeof e=="string"?Ny(e):Math.ceil((e.byteLength||e.size)*Sy)}function Ny(e){let o=0,i=0;for(let l=0,u=e.length;l<u;l++)o=e.charCodeAt(l),o<128?i+=1:o<2048?i+=2:o<55296||o>=57344?i+=3:(l++,i+=4);return i}function $g(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function ky(e){let o="";for(let i in e)e.hasOwnProperty(i)&&(o.length&&(o+="&"),o+=encodeURIComponent(i)+"="+encodeURIComponent(e[i]));return o}function _y(e){let o={},i=e.split("&");for(let l=0,u=i.length;l<u;l++){let p=i[l].split("=");o[decodeURIComponent(p[0])]=decodeURIComponent(p[1])}return o}class Ey extends Error{constructor(o,i,l){super(o),this.description=i,this.context=l,this.type="TransportError"}}class Cp extends Wt{constructor(o){super(),this.writable=!1,Dc(this,o),this.opts=o,this.query=o.query,this.socket=o.socket,this.supportsBinary=!o.forceBase64}onError(o,i,l){return super.emitReserved("error",new Ey(o,i,l)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(o){this.readyState==="open"&&this.write(o)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(o){const i=Ep(o,this.socket.binaryType);this.onPacket(i)}onPacket(o){super.emitReserved("packet",o)}onClose(o){this.readyState="closed",super.emitReserved("close",o)}pause(o){}createUri(o,i={}){return o+"://"+this._hostname()+this._port()+this.opts.path+this._query(i)}_hostname(){const o=this.opts.hostname;return o.indexOf(":")===-1?o:"["+o+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(o){const i=ky(o);return i.length?"?"+i:""}}class Cy extends Cp{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(o){this.readyState="pausing";const i=()=>{this.readyState="paused",o()};if(this._polling||!this.writable){let l=0;this._polling&&(l++,this.once("pollComplete",function(){--l||i()})),this.writable||(l++,this.once("drain",function(){--l||i()}))}else i()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(o){const i=l=>{if(this.readyState==="opening"&&l.type==="open"&&this.onOpen(),l.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(l)};my(o,this.socket.binaryType).forEach(i),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const o=()=>{this.write([{type:"close"}])};this.readyState==="open"?o():this.once("open",o)}write(o){this.writable=!1,hy(o,i=>{this.doWrite(i,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const o=this.opts.secure?"https":"http",i=this.query||{};return this.opts.timestampRequests!==!1&&(i[this.opts.timestampParam]=$g()),!this.supportsBinary&&!i.sid&&(i.b64=1),this.createUri(o,i)}}let Ig=!1;try{Ig=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const $y=Ig;function Iy(){}class Ry extends Cy{constructor(o){if(super(o),typeof location<"u"){const i=location.protocol==="https:";let l=location.port;l||(l=i?"443":"80"),this.xd=typeof location<"u"&&o.hostname!==location.hostname||l!==o.port}}doWrite(o,i){const l=this.request({method:"POST",data:o});l.on("success",i),l.on("error",(u,p)=>{this.onError("xhr post error",u,p)})}doPoll(){const o=this.request();o.on("data",this.onData.bind(this)),o.on("error",(i,l)=>{this.onError("xhr poll error",i,l)}),this.pollXhr=o}}class Jr extends Wt{constructor(o,i,l){super(),this.createRequest=o,Dc(this,l),this._opts=l,this._method=l.method||"GET",this._uri=i,this._data=l.data!==void 0?l.data:null,this._create()}_create(){var o;const i=Cg(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");i.xdomain=!!this._opts.xd;const l=this._xhr=this.createRequest(i);try{l.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){l.setDisableHeaderCheck&&l.setDisableHeaderCheck(!0);for(let u in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(u)&&l.setRequestHeader(u,this._opts.extraHeaders[u])}}catch{}if(this._method==="POST")try{l.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{l.setRequestHeader("Accept","*/*")}catch{}(o=this._opts.cookieJar)===null||o===void 0||o.addCookies(l),"withCredentials"in l&&(l.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(l.timeout=this._opts.requestTimeout),l.onreadystatechange=()=>{var u;l.readyState===3&&((u=this._opts.cookieJar)===null||u===void 0||u.parseCookies(l.getResponseHeader("set-cookie"))),l.readyState===4&&(l.status===200||l.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof l.status=="number"?l.status:0)},0))},l.send(this._data)}catch(u){this.setTimeoutFn(()=>{this._onError(u)},0);return}typeof document<"u"&&(this._index=Jr.requestsCount++,Jr.requests[this._index]=this)}_onError(o){this.emitReserved("error",o,this._xhr),this._cleanup(!0)}_cleanup(o){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=Iy,o)try{this._xhr.abort()}catch{}typeof document<"u"&&delete Jr.requests[this._index],this._xhr=null}}_onLoad(){const o=this._xhr.responseText;o!==null&&(this.emitReserved("data",o),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}Jr.requestsCount=0;Jr.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",em);else if(typeof addEventListener=="function"){const e="onpagehide"in fr?"pagehide":"unload";addEventListener(e,em,!1)}}function em(){for(let e in Jr.requests)Jr.requests.hasOwnProperty(e)&&Jr.requests[e].abort()}const Ay=(function(){const e=Rg({xdomain:!1});return e&&e.responseType!==null})();class Ty extends Ry{constructor(o){super(o);const i=o&&o.forceBase64;this.supportsBinary=Ay&&!i}request(o={}){return Object.assign(o,{xd:this.xd},this.opts),new Jr(Rg,this.uri(),o)}}function Rg(e){const o=e.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!o||$y))return new XMLHttpRequest}catch{}if(!o)try{return new fr[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const Ag=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class Py extends Cp{get name(){return"websocket"}doOpen(){const o=this.uri(),i=this.opts.protocols,l=Ag?{}:Cg(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(l.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(o,i,l)}catch(u){return this.emitReserved("error",u)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=o=>this.onClose({description:"websocket connection closed",context:o}),this.ws.onmessage=o=>this.onData(o.data),this.ws.onerror=o=>this.onError("websocket error",o)}write(o){this.writable=!1;for(let i=0;i<o.length;i++){const l=o[i],u=i===o.length-1;_p(l,this.supportsBinary,p=>{try{this.doWrite(l,p)}catch{}u&&Fc(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const o=this.opts.secure?"wss":"ws",i=this.query||{};return this.opts.timestampRequests&&(i[this.opts.timestampParam]=$g()),this.supportsBinary||(i.b64=1),this.createUri(o,i)}}const _u=fr.WebSocket||fr.MozWebSocket;class My extends Py{createSocket(o,i,l){return Ag?new _u(o,i,l):i?new _u(o,i):new _u(o)}doWrite(o,i){this.ws.send(i)}}class zy extends Cp{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(o){return this.emitReserved("error",o)}this._transport.closed.then(()=>{this.onClose()}).catch(o=>{this.onError("webtransport error",o)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(o=>{const i=xy(Number.MAX_SAFE_INTEGER,this.socket.binaryType),l=o.readable.pipeThrough(i).getReader(),u=gy();u.readable.pipeTo(o.writable),this._writer=u.writable.getWriter();const p=()=>{l.read().then(({done:v,value:S})=>{v||(this.onPacket(S),p())}).catch(v=>{})};p();const m={type:"open"};this.query.sid&&(m.data=`{"sid":"${this.query.sid}"}`),this._writer.write(m).then(()=>this.onOpen())})})}write(o){this.writable=!1;for(let i=0;i<o.length;i++){const l=o[i],u=i===o.length-1;this._writer.write(l).then(()=>{u&&Fc(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var o;(o=this._transport)===null||o===void 0||o.close()}}const Ly={websocket:My,webtransport:zy,polling:Ty},Oy=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,Fy=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function ip(e){if(e.length>8e3)throw"URI too long";const o=e,i=e.indexOf("["),l=e.indexOf("]");i!=-1&&l!=-1&&(e=e.substring(0,i)+e.substring(i,l).replace(/:/g,";")+e.substring(l,e.length));let u=Oy.exec(e||""),p={},m=14;for(;m--;)p[Fy[m]]=u[m]||"";return i!=-1&&l!=-1&&(p.source=o,p.host=p.host.substring(1,p.host.length-1).replace(/;/g,":"),p.authority=p.authority.replace("[","").replace("]","").replace(/;/g,":"),p.ipv6uri=!0),p.pathNames=Dy(p,p.path),p.queryKey=By(p,p.query),p}function Dy(e,o){const i=/\/{2,9}/g,l=o.replace(i,"/").split("/");return(o.slice(0,1)=="/"||o.length===0)&&l.splice(0,1),o.slice(-1)=="/"&&l.splice(l.length-1,1),l}function By(e,o){const i={};return o.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(l,u,p){u&&(i[u]=p)}),i}const ap=typeof addEventListener=="function"&&typeof removeEventListener=="function",yc=[];ap&&addEventListener("offline",()=>{yc.forEach(e=>e())},!1);let Tg=class Si extends Wt{constructor(o,i={}){var l,u;if(super(),this.binaryType=by,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,o&&typeof o=="object"&&(i=o,o=null),o){const p=ip(o);i.hostname=p.host,i.secure=p.protocol==="https"||p.protocol==="wss",i.port=p.port,p.query&&(i.query=p.query)}else i.host&&(i.hostname=ip(i.host).host);if(Dc(this,i),this.secure=i.secure!=null?i.secure:typeof location<"u"&&location.protocol==="https:",i.hostname&&!i.port&&(i.port=this.secure?"443":"80"),this.hostname=i.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=i.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),i.transportImplementations&&i.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");i.transportImplementations||!((l=i.transports)===null||l===void 0)&&l.length&&typeof i.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((u=i.transportImplementations)!==null&&u!==void 0?u:i.transports).forEach(p=>{const m=p.prototype.name;this.transports.push(m),this._transportsByName[m]=p})):(this.transports=i.transports?[...i.transports]:["polling","websocket","webtransport"],this._transportsByName=Ly),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},i),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=_y(this.opts.query)),ap&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},yc.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(o){const i=Object.assign({},this.opts.query);i.EIO=Eg,i.transport=o,this.id&&(i.sid=this.id);const l=Object.assign({},this.opts,{query:i,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[o]);return new this._transportsByName[o](l)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const o=this.opts.rememberUpgrade&&Si.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const i=this.createTransport(o);i.open(),this.setTransport(i)}setTransport(o){this.transport&&this.transport.removeAllListeners(),this.transport=o,o.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",i=>this._onClose("transport close",i))}_probe(o){let i=this.createTransport(o),l=!1;Si.priorWebsocketSuccess=!1;const u=()=>{l||(i.send([{type:"ping",data:"probe"}]),i.once("packet",L=>{if(!l)if(L.type==="pong"&&L.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",i),!i)return;Si.priorWebsocketSuccess=i.name==="websocket",this.transport.pause(()=>{l||this.readyState!=="closed"&&(P(),this.setTransport(i),i.send([{type:"upgrade"}]),this.emitReserved("upgrade",i),i=null,this.upgrading=!1,this.flush())})}else{const J=new Error("probe error");J.transport=i.name,this.emitReserved("upgradeError",J)}}))};function p(){l||(l=!0,P(),i.close(),i=null)}const m=L=>{const J=new Error("probe error: "+L);J.transport=i.name,p(),this.emitReserved("upgradeError",J)};function v(){m("transport closed")}function S(){m("socket closed")}function G(L){i&&L.name!==i.name&&p()}const P=()=>{i.removeListener("open",u),i.removeListener("error",m),i.removeListener("close",v),this.off("close",S),this.off("upgrading",G)};i.once("open",u),i.once("error",m),i.once("close",v),this.once("close",S),this.once("upgrading",G),this._upgrades.indexOf("webtransport")!==-1&&o!=="webtransport"?this.setTimeoutFn(()=>{l||i.open()},200):i.open()}onOpen(){if(this.readyState="open",Si.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let o=0;o<this._upgrades.length;o++)this._probe(this._upgrades[o])}_onPacket(o){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",o),this.emitReserved("heartbeat"),o.type){case"open":this.onHandshake(JSON.parse(o.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const i=new Error("server error");i.code=o.data,this._onError(i);break;case"message":this.emitReserved("data",o.data),this.emitReserved("message",o.data);break}}onHandshake(o){this.emitReserved("handshake",o),this.id=o.sid,this.transport.query.sid=o.sid,this._upgrades=this._filterUpgrades(o.upgrades),this._pingInterval=o.pingInterval,this._pingTimeout=o.pingTimeout,this._maxPayload=o.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const o=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+o,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},o),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const o=this._getWritablePackets();this.transport.send(o),this._prevBufferLen=o.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let i=1;for(let l=0;l<this.writeBuffer.length;l++){const u=this.writeBuffer[l].data;if(u&&(i+=jy(u)),l>0&&i>this._maxPayload)return this.writeBuffer.slice(0,l);i+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const o=Date.now()>this._pingTimeoutTime;return o&&(this._pingTimeoutTime=0,Fc(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),o}write(o,i,l){return this._sendPacket("message",o,i,l),this}send(o,i,l){return this._sendPacket("message",o,i,l),this}_sendPacket(o,i,l,u){if(typeof i=="function"&&(u=i,i=void 0),typeof l=="function"&&(u=l,l=null),this.readyState==="closing"||this.readyState==="closed")return;l=l||{},l.compress=l.compress!==!1;const p={type:o,data:i,options:l};this.emitReserved("packetCreate",p),this.writeBuffer.push(p),u&&this.once("flush",u),this.flush()}close(){const o=()=>{this._onClose("forced close"),this.transport.close()},i=()=>{this.off("upgrade",i),this.off("upgradeError",i),o()},l=()=>{this.once("upgrade",i),this.once("upgradeError",i)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?l():o()}):this.upgrading?l():o()),this}_onError(o){if(Si.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",o),this._onClose("transport error",o)}_onClose(o,i){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),ap&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const l=yc.indexOf(this._offlineEventListener);l!==-1&&yc.splice(l,1)}this.readyState="closed",this.id=null,this.emitReserved("close",o,i),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(o){const i=[];for(let l=0;l<o.length;l++)~this.transports.indexOf(o[l])&&i.push(o[l]);return i}};Tg.protocol=Eg;function Hy(e,o="",i){let l=e;i=i||typeof location<"u"&&location,e==null&&(e=i.protocol+"//"+i.host),typeof e=="string"&&(e.charAt(0)==="/"&&(e.charAt(1)==="/"?e=i.protocol+e:e=i.host+e),/^(https?|wss?):\/\//.test(e)||(typeof i<"u"?e=i.protocol+"//"+e:e="https://"+e),l=ip(e)),l.port||(/^(http|ws)$/.test(l.protocol)?l.port="80":/^(http|ws)s$/.test(l.protocol)&&(l.port="443")),l.path=l.path||"/";const p=l.host.indexOf(":")!==-1?"["+l.host+"]":l.host;return l.id=l.protocol+"://"+p+":"+l.port+o,l.href=l.protocol+"://"+p+(i&&i.port===l.port?"":":"+l.port),l}const Uy=typeof ArrayBuffer=="function",Wy=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e.buffer instanceof ArrayBuffer,Pg=Object.prototype.toString,Vy=typeof Blob=="function"||typeof Blob<"u"&&Pg.call(Blob)==="[object BlobConstructor]",Gy=typeof File=="function"||typeof File<"u"&&Pg.call(File)==="[object FileConstructor]";function $p(e){return Uy&&(e instanceof ArrayBuffer||Wy(e))||Vy&&e instanceof Blob||Gy&&e instanceof File}function bc(e,o){if(!e||typeof e!="object")return!1;if(Array.isArray(e)){for(let i=0,l=e.length;i<l;i++)if(bc(e[i]))return!0;return!1}if($p(e))return!0;if(e.toJSON&&typeof e.toJSON=="function"&&arguments.length===1)return bc(e.toJSON(),!0);for(const i in e)if(Object.prototype.hasOwnProperty.call(e,i)&&bc(e[i]))return!0;return!1}function qy(e){const o=[],i=e.data,l=e;return l.data=vc(i,o),l.attachments=o.length,{packet:l,buffers:o}}function vc(e,o,i){if(!e)return e;if($p(e)){const l={_placeholder:!0,num:o.length};return o.push(e),l}else if(Array.isArray(e)){const l=new Array(e.length);for(let u=0;u<e.length;u++)l[u]=vc(e[u],o);return l}else if(typeof e=="object"&&!(e instanceof Date)){if(e.toJSON&&typeof e.toJSON=="function"&&!i)return vc(e.toJSON(),o,!0);const l={};for(const u in e)Object.prototype.hasOwnProperty.call(e,u)&&(l[u]=vc(e[u],o));return l}return e}function Ky(e,o){return e.data=lp(e.data,o),delete e.attachments,e}function lp(e,o){if(!e)return e;if(e&&e._placeholder===!0){if(typeof e.num=="number"&&e.num>=0&&e.num<o.length)return o[e.num];throw new Error("illegal attachments")}else if(Array.isArray(e))for(let i=0;i<e.length;i++)e[i]=lp(e[i],o);else if(typeof e=="object")for(const i in e)Object.prototype.hasOwnProperty.call(e,i)&&(e[i]=lp(e[i],o));return e}const Yy=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var nt;(function(e){e[e.CONNECT=0]="CONNECT",e[e.DISCONNECT=1]="DISCONNECT",e[e.EVENT=2]="EVENT",e[e.ACK=3]="ACK",e[e.CONNECT_ERROR=4]="CONNECT_ERROR",e[e.BINARY_EVENT=5]="BINARY_EVENT",e[e.BINARY_ACK=6]="BINARY_ACK"})(nt||(nt={}));class Qy{constructor(o){this.replacer=o}encode(o){return(o.type===nt.EVENT||o.type===nt.ACK)&&bc(o)?this.encodeAsBinary({type:o.type===nt.EVENT?nt.BINARY_EVENT:nt.BINARY_ACK,nsp:o.nsp,data:o.data,id:o.id}):[this.encodeAsString(o)]}encodeAsString(o){let i=""+o.type;return(o.type===nt.BINARY_EVENT||o.type===nt.BINARY_ACK)&&(i+=o.attachments+"-"),o.nsp&&o.nsp!=="/"&&(i+=o.nsp+","),o.id!=null&&(i+=o.id),o.data!=null&&(i+=JSON.stringify(o.data,this.replacer)),i}encodeAsBinary(o){const i=qy(o),l=this.encodeAsString(i.packet),u=i.buffers;return u.unshift(l),u}}class Ip extends Wt{constructor(o){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof o=="function"?{reviver:o}:o)}add(o){let i;if(typeof o=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");i=this.decodeString(o);const l=i.type===nt.BINARY_EVENT;l||i.type===nt.BINARY_ACK?(i.type=l?nt.EVENT:nt.ACK,this.reconstructor=new Xy(i)):super.emitReserved("decoded",i)}else if($p(o)||o.base64)if(this.reconstructor)i=this.reconstructor.takeBinaryData(o),i&&(this.reconstructor=null,super.emitReserved("decoded",i));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+o)}decodeString(o){let i=0;const l={type:Number(o.charAt(0))};if(nt[l.type]===void 0)throw new Error("unknown packet type "+l.type);if(l.type===nt.BINARY_EVENT||l.type===nt.BINARY_ACK){const p=i+1;for(;o.charAt(++i)!=="-"&&i!=o.length;);const m=o.substring(p,i);if(m!=Number(m)||o.charAt(i)!=="-")throw new Error("Illegal attachments");const v=Number(m);if(!Jy(v)||v<1)throw new Error("Illegal attachments");if(v>this.opts.maxAttachments)throw new Error("too many attachments");l.attachments=v}if(o.charAt(i+1)==="/"){const p=i+1;for(;++i&&!(o.charAt(i)===","||i===o.length););l.nsp=o.substring(p,i)}else l.nsp="/";const u=o.charAt(i+1);if(u!==""&&Number(u)==u){const p=i+1;for(;++i;){const m=o.charAt(i);if(m==null||Number(m)!=m){--i;break}if(i===o.length)break}l.id=Number(o.substring(p,i+1))}if(o.charAt(++i)){const p=this.tryParse(o.substr(i));if(Ip.isPayloadValid(l.type,p))l.data=p;else throw new Error("invalid payload")}return l}tryParse(o){try{return JSON.parse(o,this.opts.reviver)}catch{return!1}}static isPayloadValid(o,i){switch(o){case nt.CONNECT:return tm(i);case nt.DISCONNECT:return i===void 0;case nt.CONNECT_ERROR:return typeof i=="string"||tm(i);case nt.EVENT:case nt.BINARY_EVENT:return Array.isArray(i)&&(typeof i[0]=="number"||typeof i[0]=="string"&&Yy.indexOf(i[0])===-1);case nt.ACK:case nt.BINARY_ACK:return Array.isArray(i)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class Xy{constructor(o){this.packet=o,this.buffers=[],this.reconPack=o}takeBinaryData(o){if(this.buffers.push(o),this.buffers.length===this.reconPack.attachments){const i=Ky(this.reconPack,this.buffers);return this.finishedReconstruction(),i}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const Jy=Number.isInteger||function(e){return typeof e=="number"&&isFinite(e)&&Math.floor(e)===e};function tm(e){return Object.prototype.toString.call(e)==="[object Object]"}const Zy=Object.freeze(Object.defineProperty({__proto__:null,Decoder:Ip,Encoder:Qy,get PacketType(){return nt}},Symbol.toStringTag,{value:"Module"}));function Cr(e,o,i){return e.on(o,i),function(){e.off(o,i)}}const e1=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class Mg extends Wt{constructor(o,i,l){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=o,this.nsp=i,l&&l.auth&&(this.auth=l.auth),this._opts=Object.assign({},l),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const o=this.io;this.subs=[Cr(o,"open",this.onopen.bind(this)),Cr(o,"packet",this.onpacket.bind(this)),Cr(o,"error",this.onerror.bind(this)),Cr(o,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...o){return o.unshift("message"),this.emit.apply(this,o),this}emit(o,...i){var l,u,p;if(e1.hasOwnProperty(o))throw new Error('"'+o.toString()+'" is a reserved event name');if(i.unshift(o),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(i),this;const m={type:nt.EVENT,data:i};if(m.options={},m.options.compress=this.flags.compress!==!1,typeof i[i.length-1]=="function"){const P=this.ids++,L=i.pop();this._registerAckCallback(P,L),m.id=P}const v=(u=(l=this.io.engine)===null||l===void 0?void 0:l.transport)===null||u===void 0?void 0:u.writable,S=this.connected&&!(!((p=this.io.engine)===null||p===void 0)&&p._hasPingExpired());return this.flags.volatile&&!v||(S?(this.notifyOutgoingListeners(m),this.packet(m)):this.sendBuffer.push(m)),this.flags={},this}_registerAckCallback(o,i){var l;const u=(l=this.flags.timeout)!==null&&l!==void 0?l:this._opts.ackTimeout;if(u===void 0){this.acks[o]=i;return}const p=this.io.setTimeoutFn(()=>{delete this.acks[o];for(let v=0;v<this.sendBuffer.length;v++)this.sendBuffer[v].id===o&&this.sendBuffer.splice(v,1);i.call(this,new Error("operation has timed out"))},u),m=(...v)=>{this.io.clearTimeoutFn(p),i.apply(this,v)};m.withError=!0,this.acks[o]=m}emitWithAck(o,...i){return new Promise((l,u)=>{const p=(m,v)=>m?u(m):l(v);p.withError=!0,i.push(p),this.emit(o,...i)})}_addToQueue(o){let i;typeof o[o.length-1]=="function"&&(i=o.pop());const l={id:this._queueSeq++,tryCount:0,pending:!1,args:o,flags:Object.assign({fromQueue:!0},this.flags)};o.push((u,...p)=>(this._queue[0],u!==null?l.tryCount>this._opts.retries&&(this._queue.shift(),i&&i(u)):(this._queue.shift(),i&&i(null,...p)),l.pending=!1,this._drainQueue())),this._queue.push(l),this._drainQueue()}_drainQueue(o=!1){if(!this.connected||this._queue.length===0)return;const i=this._queue[0];i.pending&&!o||(i.pending=!0,i.tryCount++,this.flags=i.flags,this.emit.apply(this,i.args))}packet(o){o.nsp=this.nsp,this.io._packet(o)}onopen(){typeof this.auth=="function"?this.auth(o=>{this._sendConnectPacket(o)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(o){this.packet({type:nt.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},o):o})}onerror(o){this.connected||this.emitReserved("connect_error",o)}onclose(o,i){this.connected=!1,delete this.id,this.emitReserved("disconnect",o,i),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(o=>{if(!this.sendBuffer.some(l=>String(l.id)===o)){const l=this.acks[o];delete this.acks[o],l.withError&&l.call(this,new Error("socket has been disconnected"))}})}onpacket(o){if(o.nsp===this.nsp)switch(o.type){case nt.CONNECT:o.data&&o.data.sid?this.onconnect(o.data.sid,o.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case nt.EVENT:case nt.BINARY_EVENT:this.onevent(o);break;case nt.ACK:case nt.BINARY_ACK:this.onack(o);break;case nt.DISCONNECT:this.ondisconnect();break;case nt.CONNECT_ERROR:this.destroy();const l=new Error(o.data.message);l.data=o.data.data,this.emitReserved("connect_error",l);break}}onevent(o){const i=o.data||[];o.id!=null&&i.push(this.ack(o.id)),this.connected?this.emitEvent(i):this.receiveBuffer.push(Object.freeze(i))}emitEvent(o){if(this._anyListeners&&this._anyListeners.length){const i=this._anyListeners.slice();for(const l of i)l.apply(this,o)}super.emit.apply(this,o),this._pid&&o.length&&typeof o[o.length-1]=="string"&&(this._lastOffset=o[o.length-1])}ack(o){const i=this;let l=!1;return function(...u){l||(l=!0,i.packet({type:nt.ACK,id:o,data:u}))}}onack(o){const i=this.acks[o.id];typeof i=="function"&&(delete this.acks[o.id],i.withError&&o.data.unshift(null),i.apply(this,o.data))}onconnect(o,i){this.id=o,this.recovered=i&&this._pid===i,this._pid=i,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(o=>this.emitEvent(o)),this.receiveBuffer=[],this.sendBuffer.forEach(o=>{this.notifyOutgoingListeners(o),this.packet(o)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(o=>o()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:nt.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(o){return this.flags.compress=o,this}get volatile(){return this.flags.volatile=!0,this}timeout(o){return this.flags.timeout=o,this}onAny(o){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(o),this}prependAny(o){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(o),this}offAny(o){if(!this._anyListeners)return this;if(o){const i=this._anyListeners;for(let l=0;l<i.length;l++)if(o===i[l])return i.splice(l,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(o){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(o),this}prependAnyOutgoing(o){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(o),this}offAnyOutgoing(o){if(!this._anyOutgoingListeners)return this;if(o){const i=this._anyOutgoingListeners;for(let l=0;l<i.length;l++)if(o===i[l])return i.splice(l,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(o){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const i=this._anyOutgoingListeners.slice();for(const l of i)l.apply(this,o.data)}}}function Pi(e){e=e||{},this.ms=e.min||100,this.max=e.max||1e4,this.factor=e.factor||2,this.jitter=e.jitter>0&&e.jitter<=1?e.jitter:0,this.attempts=0}Pi.prototype.duration=function(){var e=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var o=Math.random(),i=Math.floor(o*this.jitter*e);e=(Math.floor(o*10)&1)==0?e-i:e+i}return Math.min(e,this.max)|0};Pi.prototype.reset=function(){this.attempts=0};Pi.prototype.setMin=function(e){this.ms=e};Pi.prototype.setMax=function(e){this.max=e};Pi.prototype.setJitter=function(e){this.jitter=e};class cp extends Wt{constructor(o,i){var l;super(),this.nsps={},this.subs=[],o&&typeof o=="object"&&(i=o,o=void 0),i=i||{},i.path=i.path||"/socket.io",this.opts=i,Dc(this,i),this.reconnection(i.reconnection!==!1),this.reconnectionAttempts(i.reconnectionAttempts||1/0),this.reconnectionDelay(i.reconnectionDelay||1e3),this.reconnectionDelayMax(i.reconnectionDelayMax||5e3),this.randomizationFactor((l=i.randomizationFactor)!==null&&l!==void 0?l:.5),this.backoff=new Pi({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(i.timeout==null?2e4:i.timeout),this._readyState="closed",this.uri=o;const u=i.parser||Zy;this.encoder=new u.Encoder,this.decoder=new u.Decoder,this._autoConnect=i.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(o){return arguments.length?(this._reconnection=!!o,o||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(o){return o===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=o,this)}reconnectionDelay(o){var i;return o===void 0?this._reconnectionDelay:(this._reconnectionDelay=o,(i=this.backoff)===null||i===void 0||i.setMin(o),this)}randomizationFactor(o){var i;return o===void 0?this._randomizationFactor:(this._randomizationFactor=o,(i=this.backoff)===null||i===void 0||i.setJitter(o),this)}reconnectionDelayMax(o){var i;return o===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=o,(i=this.backoff)===null||i===void 0||i.setMax(o),this)}timeout(o){return arguments.length?(this._timeout=o,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(o){if(~this._readyState.indexOf("open"))return this;this.engine=new Tg(this.uri,this.opts);const i=this.engine,l=this;this._readyState="opening",this.skipReconnect=!1;const u=Cr(i,"open",function(){l.onopen(),o&&o()}),p=v=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",v),o?o(v):this.maybeReconnectOnOpen()},m=Cr(i,"error",p);if(this._timeout!==!1){const v=this._timeout,S=this.setTimeoutFn(()=>{u(),p(new Error("timeout")),i.close()},v);this.opts.autoUnref&&S.unref(),this.subs.push(()=>{this.clearTimeoutFn(S)})}return this.subs.push(u),this.subs.push(m),this}connect(o){return this.open(o)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const o=this.engine;this.subs.push(Cr(o,"ping",this.onping.bind(this)),Cr(o,"data",this.ondata.bind(this)),Cr(o,"error",this.onerror.bind(this)),Cr(o,"close",this.onclose.bind(this)),Cr(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(o){try{this.decoder.add(o)}catch(i){this.onclose("parse error",i)}}ondecoded(o){Fc(()=>{this.emitReserved("packet",o)},this.setTimeoutFn)}onerror(o){this.emitReserved("error",o)}socket(o,i){let l=this.nsps[o];return l?this._autoConnect&&!l.active&&l.connect():(l=new Mg(this,o,i),this.nsps[o]=l),l}_destroy(o){const i=Object.keys(this.nsps);for(const l of i)if(this.nsps[l].active)return;this._close()}_packet(o){const i=this.encoder.encode(o);for(let l=0;l<i.length;l++)this.engine.write(i[l],o.options)}cleanup(){this.subs.forEach(o=>o()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(o,i){var l;this.cleanup(),(l=this.engine)===null||l===void 0||l.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",o,i),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const o=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const i=this.backoff.duration();this._reconnecting=!0;const l=this.setTimeoutFn(()=>{o.skipReconnect||(this.emitReserved("reconnect_attempt",o.backoff.attempts),!o.skipReconnect&&o.open(u=>{u?(o._reconnecting=!1,o.reconnect(),this.emitReserved("reconnect_error",u)):o.onreconnect()}))},i);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}}onreconnect(){const o=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",o)}}const ba={};function wc(e,o){typeof e=="object"&&(o=e,e=void 0),o=o||{};const i=Hy(e,o.path||"/socket.io"),l=i.source,u=i.id,p=i.path,m=ba[u]&&p in ba[u].nsps,v=o.forceNew||o["force new connection"]||o.multiplex===!1||m;let S;return v?S=new cp(l,o):(ba[u]||(ba[u]=new cp(l,o)),S=ba[u]),i.query&&!o.query&&(o.query=i.queryKey),S.socket(i.path,o)}Object.assign(wc,{Manager:cp,Socket:Mg,io:wc,connect:wc});const Ls="";async function ie(e,{method:o="GET",token:i,body:l,headers:u={}}={}){const p=await fetch(`${Ls}${e}`,{method:o,cache:"no-store",headers:{"Content-Type":"application/json",...i?{Authorization:`Bearer ${i}`}:{},...u},body:l?JSON.stringify(l):void 0}),m=await p.json().catch(()=>({}));if(!p.ok){const v=new Error(m.error||`Falha na requisição (${p.status})`);throw v.status=p.status,v}return m}const Ce={login(e,o){return ie("/api/auth/login",{method:"POST",body:{email:e,password:o}})},getMe(e){return ie("/api/auth/me",{token:e})},logout(e){return e?ie("/api/auth/logout",{method:"POST",token:e}).catch(()=>{}):Promise.resolve()},changePassword(e,{currentPassword:o,newPassword:i}){return ie("/api/auth/change-password",{method:"POST",token:e,body:{current_password:o,new_password:i}})},getUsers(e){return ie("/api/users",{token:e})},createUser(e,{name:o,email:i,password:l,role:u}){return ie("/api/users",{method:"POST",token:e,body:{name:o,email:i,password:l,role:u}})},updateUser(e,o,i){return ie(`/api/users/${o}`,{method:"PUT",token:e,body:i})},deleteUser(e,o){return ie(`/api/users/${o}`,{method:"DELETE",token:e})},getAuditLogs(e,{category:o="ALL",q:i="",machineId:l=null,userId:u=null,actorEmail:p="",dateFrom:m="",dateTo:v="",limit:S=100,offset:G=0}={}){const P=new URLSearchParams;o&&o!=="ALL"&&P.set("category",String(o)),i&&String(i).trim()&&P.set("q",String(i).trim()),l&&P.set("machine_id",String(l)),u&&P.set("user_id",String(u)),p&&String(p).trim()&&P.set("actor_email",String(p).trim()),m&&String(m).trim()&&P.set("date_from",String(m).trim()),v&&String(v).trim()&&P.set("date_to",String(v).trim()),S&&P.set("limit",String(S)),G>0&&P.set("offset",String(G));const L=P.toString();return ie(`/api/audit-logs${L?`?${L}`:""}`,{token:e})},getAuditActors(e){return ie("/api/audit-logs/actors",{token:e})},verifyAuditChain(e){return ie("/api/audit-logs/verify-chain",{method:"POST",token:e})},async exportAuditLogsCsv(e,{category:o="ALL",q:i="",machineId:l=null,userId:u=null,actorEmail:p="",dateFrom:m="",dateTo:v=""}={}){const S=new URLSearchParams;o&&o!=="ALL"&&S.set("category",String(o)),i&&String(i).trim()&&S.set("q",String(i).trim()),l&&S.set("machine_id",String(l)),u&&S.set("user_id",String(u)),p&&String(p).trim()&&S.set("actor_email",String(p).trim()),m&&String(m).trim()&&S.set("date_from",String(m).trim()),v&&String(v).trim()&&S.set("date_to",String(v).trim());const G=S.toString(),P=await fetch(`${Ls}/api/audit-logs/export${G?`?${G}`:""}`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!P.ok){const M=await P.json().catch(()=>({})),K=new Error(M.error||`Falha ao exportar trilha (${P.status})`);throw K.status=P.status,K}const L=await P.blob(),J=P.headers.get("Content-Disposition")||"",me=/filename="?([^"]+)"?/i.exec(J),X=me?me[1]:`pulso-rmm-auditoria-forense-${new Date().toISOString().slice(0,10)}.csv`,Z=P.headers.get("X-Export-SHA256")||"";return{blob:L,filename:X,sha256:Z}},auditReportPrint(e,o){return ie("/api/audit-logs/audit-report-print",{method:"POST",token:e,body:o})},getInventoryChanges(e,{machineId:o,category:i,limit:l=200}={}){const u=new URLSearchParams;o&&u.set("machine_id",o),i&&i!=="ALL"&&u.set("category",i),l&&u.set("limit",l);const p=u.toString();return ie(`/api/inventory/changes${p?`?${p}`:""}`,{token:e})},getMachineSoftware(e,o){return ie(`/api/machines/${o}/software`,{token:e})},getFleetSoftware(e,{unitId:o=null,sectorId:i=null,scope:l=null,q:u=""}={}){const p=new URLSearchParams;o&&o!=="ALL"&&p.set("unit_id",String(o)),i&&i!=="ALL"&&p.set("sector_id",String(i)),l&&l!=="ALL"&&p.set("scope",String(l)),u&&String(u).trim()&&p.set("q",String(u).trim());const m=p.toString();return ie(`/api/inventory/software${m?`?${m}`:""}`,{token:e})},async downloadAgentInstaller(e){const o=await fetch(`${Ls}/api/agent/download`,{method:"GET",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!o.ok){const p=await o.json().catch(()=>({})),m=new Error(p.error||`Falha ao baixar instalador (${o.status})`);throw m.status=o.status,m}const i=await o.blob(),l=window.URL.createObjectURL(i),u=document.createElement("a");u.href=l,u.download="IpojucaRMM-Setup.exe",document.body.appendChild(u),u.click(),u.remove(),setTimeout(()=>window.URL.revokeObjectURL(l),4e3)},revokeMachine(e,o,i=!0,l=""){return ie(`/api/machines/${o}/revoke`,{method:"POST",token:e,body:{revoked:i,reason:l}})},getUnits(e){return ie("/api/units",{token:e})},createUnit(e,o){return ie("/api/units",{method:"POST",token:e,body:o})},updateUnit(e,o,i){return ie(`/api/units/${o}`,{method:"PUT",token:e,body:i})},applyCorporateTemplate(e,o){return ie(`/api/units/${o}/apply-corporate-template`,{method:"POST",token:e})},reorganizeUnitLayout(e,o,{floorLevel:i=null}={}){return ie(`/api/units/${o}/reorganize-layout`,{method:"POST",token:e,body:i?{floor_level:Number(i)}:{}})},deleteUnit(e,o,i={}){const l=new URLSearchParams;i.target_unit_id&&l.set("target_unit_id",i.target_unit_id),i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const u=l.toString();return ie(`/api/units/${o}${u?`?${u}`:""}`,{method:"DELETE",token:e,body:i})},createSector(e,o,i){return ie(`/api/units/${o}/sectors`,{method:"POST",token:e,body:i})},updateSector(e,o,i){return ie(`/api/sectors/${o}`,{method:"PUT",token:e,body:i})},deleteSector(e,o,i={}){const l=new URLSearchParams;i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const u=l.toString();return ie(`/api/sectors/${o}${u?`?${u}`:""}`,{method:"DELETE",token:e,body:i})},getMachines(e,{unitId:o,status:i}={}){const l=new URLSearchParams;o&&l.set("unit_id",o),i&&l.set("status",i);const u=l.toString();return ie(`/api/machines${u?`?${u}`:""}`,{token:e})},getMachineDiagnostics(e,o){return ie(`/api/machines/${o}/diagnostics`,{token:e})},refreshMachineTelemetryNow(e,o){return ie(`/api/machines/${o}/refresh-telemetry`,{method:"POST",token:e})},deleteMachine(e,o,{permanent:i=!1}={}){return ie(`/api/machines/${o}${i?"?permanent=true":""}`,{method:"DELETE",token:e})},getAgentVersionInfo(){return ie("/api/agent/version")},updateMachineAgent(e,o){return ie(`/api/machines/${o}/update-agent`,{method:"POST",token:e})},updateAllAgents(e){return ie("/api/agent/update-all",{method:"POST",token:e})},getMessagesInbox(e,{filter:o,unitId:i,neighborhood:l,q:u,sort:p,limit:m}={}){const v=new URLSearchParams;o&&o!=="ALL"&&v.set("filter",o),i&&v.set("unit_id",String(i)),l&&v.set("neighborhood",l),u&&v.set("q",u),p&&v.set("sort",p),m&&v.set("limit",String(m));const S=v.toString();return ie(`/api/messages/inbox${S?`?${S}`:""}`,{token:e})},getMachineMessages(e,o){return ie(`/api/machines/${o}/messages`,{token:e})},sendMachineMessage(e,o,i){return ie(`/api/machines/${o}/messages`,{method:"POST",token:e,body:{message:i}})},ackMachineMessages(e,o){return ie(`/api/machines/${o}/messages/ack`,{method:"POST",token:e})},updateMachineLocation(e,o,{unitId:i,sectorId:l}){return ie(`/api/machines/${o}/location`,{method:"POST",token:e,body:{unit_id:i,sector_id:l}})},getTaskCatalog(e){return ie("/api/catalog/tasks",{token:e})},getApprovedPrinters(e,o,i){const l=new URLSearchParams;o&&l.set("unit_id",o),i&&l.set("machine_id",i);const u=l.toString()?`?${l.toString()}`:"";return ie(`/api/printers${u}`,{token:e})},dispatchAuthorizedTask(e,{machineId:o,taskCode:i,parameters:l,reason:u}){return ie("/api/command",{method:"POST",token:e,body:{machine_id:o,task_code:i,parameters:l,reason:u}})},getAlerts(e){return ie("/api/alerts",{token:e})},getPolicyCatalog(e){return ie("/api/policies/catalog",{token:e})},createPolicyCategory(e,o){return ie("/api/policies/categories",{method:"POST",token:e,body:o})},updatePolicyCategory(e,o,i){return ie(`/api/policies/categories/${encodeURIComponent(o)}`,{method:"PUT",token:e,body:i})},resetPolicyCategory(e,o){return ie(`/api/policies/categories/${encodeURIComponent(o)}/reset`,{method:"POST",token:e})},deletePolicyCategory(e,o){return ie(`/api/policies/categories/${encodeURIComponent(o)}`,{method:"DELETE",token:e})},getPolicies(e){return ie("/api/policies",{token:e})},createPolicy(e,o){return ie("/api/policies",{method:"POST",token:e,body:o})},updatePolicy(e,o,i){return ie(`/api/policies/${o}`,{method:"PUT",token:e,body:i})},deletePolicy(e,o){return ie(`/api/policies/${o}`,{method:"DELETE",token:e})},getMachineEffectivePolicy(e,o){return ie(`/api/machines/${o}/effective-policy`,{token:e})},getRemoteConfig(e){return ie("/api/remote/config",{token:e})},updateRemoteConfig(e,o){return ie("/api/remote/config",{method:"PUT",token:e,body:o})},async downloadTechnicianSetupScript(e){const o=await fetch(`${Ls}/api/remote/technician-setup-script`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!o.ok){const m=await o.json().catch(()=>({})),v=new Error(m.error||`Falha ao baixar script (${o.status})`);throw v.status=o.status,v}const i=await o.text(),l=new Blob([i],{type:"text/plain;charset=utf-8"}),u=window.URL.createObjectURL(l),p=document.createElement("a");return p.href=u,p.download="pulso-remote-setup.cmd",document.body.appendChild(p),p.click(),p.remove(),window.URL.revokeObjectURL(u),{filename:"pulso-remote-setup.cmd",size:i.length}},getRemoteSessions(e,{machineId:o,limit:i=40}={}){const l=new URLSearchParams;o&&l.set("machine_id",String(o)),i&&l.set("limit",String(i));const u=l.toString();return ie(`/api/remote/sessions${u?`?${u}`:""}`,{token:e})},getMachineRemoteStatus(e,o){return ie(`/api/machines/${o}/remote-status`,{token:e})},startRemoteSession(e,o,{reason:i=""}={}){return ie(`/api/machines/${o}/remote-sessions`,{method:"POST",token:e,body:{reason:i}})},endRemoteSession(e,o){return ie(`/api/remote/sessions/${encodeURIComponent(o)}/end`,{method:"POST",token:e})},getRemoteRecordingStorage(e){return ie("/api/remote/recordings/storage",{token:e})},recompressRemoteRecordings(e,{limit:o=10}={}){return ie("/api/remote/recordings/recompress",{method:"POST",token:e,body:{limit:o}})},getRemoteSessionRecording(e,o){return ie(`/api/remote/sessions/${encodeURIComponent(o)}/recording`,{token:e})},async fetchRemoteRecordingFrameBlob(e,o,i){const l=await fetch(`${Ls}/api/remote/sessions/${encodeURIComponent(o)}/recording/frames/${Number(i)}`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!l.ok){const u=await l.json().catch(()=>({})),p=new Error(u.error||`Falha ao carregar quadro #${i} (${l.status})`);throw p.status=l.status,p}return l.blob()},async fetchRemoteRecordingVideoBlob(e,o){const i=await fetch(`${Ls}/api/remote/sessions/${encodeURIComponent(o)}/recording/video`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!i.ok){const l=await i.json().catch(()=>({})),u=new Error(l.error||`Falha ao carregar vídeo MP4 (${i.status})`);throw u.status=i.status,u}return i.blob()},verifyRemoteSessionRecording(e,o){return ie(`/api/remote/sessions/${encodeURIComponent(o)}/recording/verify`,{method:"POST",token:e})},auditRemoteRecordingExport(e,o,i="webm"){return ie(`/api/remote/sessions/${encodeURIComponent(o)}/recording/audit-export`,{method:"POST",token:e,body:{format:i}})},getNetworkDevices(e,{unitId:o,type:i,status:l,search:u}={}){const p=new URLSearchParams;o&&p.set("unitId",String(o)),i&&i!=="ALL"&&p.set("type",i),l&&l!=="ALL"&&p.set("status",l),u&&p.set("search",u);const m=p.toString()?`?${p.toString()}`:"";return ie(`/api/network/devices${m}`,{token:e})},getNetworkDeviceDetail(e,o,i=30){const l=i?`?days=${encodeURIComponent(String(i))}`:"";return ie(`/api/network/devices/${o}${l}`,{token:e})},getNetworkDevicePrintAudit(e,o,i=30){return ie(`/api/network/devices/${o}/print-audit?days=${encodeURIComponent(String(i))}`,{token:e})},dismissPrintQueueEntry(e,o){return ie(`/api/network/print-queue/${encodeURIComponent(String(o))}`,{method:"DELETE",token:e})},createNetworkDevice(e,o){return ie("/api/network/devices",{method:"POST",token:e,body:o})},updateNetworkDevice(e,o,i){return ie(`/api/network/devices/${o}`,{method:"PATCH",token:e,body:i})},deleteNetworkDevice(e,o){return ie(`/api/network/devices/${o}`,{method:"DELETE",token:e})},probeNetworkDeviceNow(e,o){return ie(`/api/network/devices/${o}/probe-now`,{method:"POST",token:e})},getUnitProbeSettings(e,o){return ie(`/api/network/units/${o}/probe`,{token:e})},updateUnitProbeSettings(e,o,i){return ie(`/api/network/units/${o}/probe`,{method:"PUT",token:e,body:i})},getDiscoveredNetworkDevices(e,o){return ie(`/api/network/units/${o}/discovered`,{token:e})},triggerUnitNetworkDiscovery(e,o,i={}){return ie(`/api/network/units/${o}/discover`,{method:"POST",token:e,body:i})},getNetworkAlerts(e,{unitId:o,deviceId:i,status:l,limit:u}={}){const p=new URLSearchParams;o&&p.set("unitId",String(o)),i&&p.set("deviceId",String(i)),l&&p.set("status",l),u&&p.set("limit",String(u));const m=p.toString()?`?${p.toString()}`:"";return ie(`/api/network/alerts${m}`,{token:e})},acknowledgeNetworkAlert(e,o){return ie(`/api/network/alerts/${o}/ack`,{method:"POST",token:e})},getHealthThresholds(e){return ie("/api/settings/health-thresholds",{token:e})},updateHealthThresholds(e,o){return ie("/api/settings/health-thresholds",{method:"PUT",token:e,body:o})},getEnergyOverview(e,{days:o=30,unitId:i=null,assetScope:l="ALL"}={}){const u=new URLSearchParams;return u.set("days",String(o)),i&&i!=="ALL"&&u.set("unit_id",String(i)),l&&u.set("asset_scope",String(l)),ie(`/api/energy/overview?${u.toString()}`,{token:e})},getMachineEnergyDetail(e,o,i=30){return ie(`/api/energy/machines/${o}?days=${Number(i)||30}`,{token:e})},getEnergySettings(e){return ie("/api/energy/settings",{token:e})},updateEnergySettings(e,o){return ie("/api/energy/settings",{method:"PUT",token:e,body:o})},updateUnitEnergySettings(e,o,i){return ie(`/api/energy/units/${o}/settings`,{method:"PUT",token:e,body:i})},updateMachineEnergyCalibration(e,o,i){return ie(`/api/energy/machines/${o}/calibration`,{method:"PUT",token:e,body:i})},updateMachineChassisType(e,o,i){return ie(`/api/machines/${o}/chassis`,{method:"PUT",token:e,body:{chassis_type:i}})},updateNetworkDeviceEnergyCalibration(e,o,i){return ie(`/api/energy/network-devices/${o}/calibration`,{method:"PUT",token:e,body:i})},getExecutiveReport(e,{preset:o="30D",startDate:i=null,endDate:l=null,unitId:u=null,neighborhood:p=null}={}){const m=new URLSearchParams;return o&&m.set("preset",o),i&&m.set("start_date",i),l&&m.set("end_date",l),u&&u!=="ALL"&&m.set("unit_id",String(u)),p&&p!=="ALL"&&m.set("neighborhood",String(p)),ie(`/api/reports/executive?${m.toString()}`,{token:e})},async downloadExecutiveReportXlsx(e,{preset:o="30D",startDate:i=null,endDate:l=null,unitId:u=null,neighborhood:p=null,sections:m=["SLA","ENERGY","PRINTING","INVENTORY"]}={}){const v=new URLSearchParams;o&&v.set("preset",o),i&&v.set("start_date",i),l&&v.set("end_date",l),u&&u!=="ALL"&&v.set("unit_id",String(u)),p&&p!=="ALL"&&v.set("neighborhood",String(p)),Array.isArray(m)&&m.length>0&&v.set("sections",m.join(","));const S=await fetch(`${Ls}/api/reports/executive/xlsx?${v.toString()}`,{method:"GET",headers:{Authorization:`Bearer ${e}`}});if(!S.ok){let me=`Falha ao gerar planilha Excel (${S.status})`;try{const X=await S.json();X!=null&&X.error&&(me=X.error)}catch{}throw new Error(me)}const G=await S.blob(),P=S.headers.get("Content-Disposition")||"",L=/filename="?([^"]+)"?/i.exec(P),J=L?L[1]:`pulso-rmm-relatorio-executivo-${new Date().toISOString().slice(0,10)}.xlsx`;return{blob:G,filename:J}},auditExecutiveReportExport(e,o){return ie("/api/reports/executive/audit-export",{method:"POST",token:e,body:o})},getPowerSchedules(e){return ie("/api/power/schedules",{token:e})},createPowerShutdownSchedule(e,o){return ie("/api/power/schedules",{method:"POST",token:e,body:o})},updatePowerShutdownSchedule(e,o,i){return ie(`/api/power/schedules/${o}`,{method:"PUT",token:e,body:i})},deletePowerShutdownSchedule(e,o){return ie(`/api/power/schedules/${o}`,{method:"DELETE",token:e})},bulkShutdownPower(e,o){return ie("/api/power/bulk-shutdown",{method:"POST",token:e,body:o})},wakeMachine(e,o){return ie(`/api/machines/${o}/wake`,{method:"POST",token:e})},simulateAgentHeartbeat({agentUuid:e,agentToken:o,inventory:i,metrics:l}){return ie("/api/heartbeat",{method:"POST",headers:{"X-Agent-Uuid":e,"X-Agent-Token":o},body:{agent_version:"1.0.0",inventory:i,metrics:l}})}};function t1(e,o={}){const l=wc("/dashboard",{auth:{token:e},reconnection:!0});return o.onMachineUpdated&&l.on("machine:updated",o.onMachineUpdated),o.onMachineDeleted&&l.on("machine:deleted",o.onMachineDeleted),o.onAlertTriggered&&l.on("alert:triggered",o.onAlertTriggered),o.onTaskUpdated&&l.on("task:updated",o.onTaskUpdated),o.onAgentMessage&&l.on("agent:message",o.onAgentMessage),o.onAgentMessagesAck&&l.on("agent:messages_ack",o.onAgentMessagesAck),o.onAgentMessagesDelivered&&l.on("agent:messages_delivered",o.onAgentMessagesDelivered),o.onUnitsUpdated&&l.on("units:updated",o.onUnitsUpdated),o.onAuditCreated&&l.on("audit:created",o.onAuditCreated),o.onPoliciesUpdated&&l.on("policies:updated",o.onPoliciesUpdated),o.onPolicyMachineSynced&&l.on("policy:machine_synced",o.onPolicyMachineSynced),o.onRemoteConfigUpdated&&l.on("remote:config_updated",o.onRemoteConfigUpdated),o.onRemoteSessionUpdated&&l.on("remote:session_updated",o.onRemoteSessionUpdated),o.onRemoteMachineUpdated&&l.on("remote:machine_updated",o.onRemoteMachineUpdated),o.onNetworkDeviceUpdated&&l.on("network:device_updated",o.onNetworkDeviceUpdated),o.onNetworkDiscoveryCompleted&&l.on("network:discovery_completed",o.onNetworkDiscoveryCompleted),o.onNetworkAlert&&l.on("network:alert",o.onNetworkAlert),o.onNetworkProbeUpdated&&l.on("network:probe_updated",o.onNetworkProbeUpdated),o.onNetworkPrintUpdated&&l.on("network:print_updated",o.onNetworkPrintUpdated),o.onEnergyUpdated&&l.on("energy:updated",o.onEnergyUpdated),o.onPowerSchedulesUpdated&&l.on("power:schedules_updated",o.onPowerSchedulesUpdated),o.onMachineSoftwareUpdated&&l.on("machine:software_updated",o.onMachineSoftwareUpdated),o.onHealthThresholdsUpdated&&l.on("settings:health_thresholds_updated",o.onHealthThresholdsUpdated),o.onHardwareChanged&&l.on("inventory:hardware_changed",o.onHardwareChanged),o.onConnect&&l.on("connect",o.onConnect),o.onDisconnect&&l.on("disconnect",o.onDisconnect),l}function Ae({size:e=15,strokeWidth:o=1.65,children:i,...l}){return r.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:o,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...l,children:i})}function Cc({size:e=24}){return r.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[r.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"6",fill:"#2D6A4F"}),r.jsx("path",{d:"M7.5 12.25H10.2L11.55 8.5L13.35 15.5L14.7 12.25H16.75",stroke:"#FFFFFF",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]})}function Eu(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M12 5v14M5 12h14"})})}function Sc(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 20h9"}),r.jsx("path",{d:"M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"})]})}function _i(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M3 6h18"}),r.jsx("path",{d:"M8 6V4h8v2"}),r.jsx("path",{d:"M19 6l-1 14H6L5 6"}),r.jsx("path",{d:"M10 11v6M14 11v6"})]})}function $r(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})}function Pa(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M6 9l6 6 6-6"})})}function $c(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M15 18l-6-6 6-6"})})}function dp(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M9 18l6-6-6-6"})})}function nm(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),r.jsx("path",{d:"M3 3v5h5"})]})}function rm(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 3v12"}),r.jsx("path",{d:"M7 10l5 5 5-5"}),r.jsx("path",{d:"M5 20h14"})]})}function up(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 16V7"}),r.jsx("path",{d:"M8.5 10.5L12 7l3.5 3.5"}),r.jsx("path",{d:"M20 16.5A4.5 4.5 0 0 0 17.5 8h-1.26A6.5 6.5 0 1 0 4 14.5"})]})}function om(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),r.jsx("path",{d:"M16 17l5-5-5-5"}),r.jsx("path",{d:"M21 12H9"})]})}function Fa(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"11",cy:"11",r:"7"}),r.jsx("path",{d:"M20 20l-3.5-3.5"})]})}function n1(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"7"}),r.jsx("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3"})]})}function Zr(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M6 9V3h12v6"}),r.jsx("path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}),r.jsx("rect",{x:"6",y:"14",width:"12",height:"7",rx:"1"})]})}function Ic(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M21 12a9 9 0 0 0-15.5-6.3L3 8"}),r.jsx("path",{d:"M3 3v5h5"}),r.jsx("path",{d:"M3 12a9 9 0 0 0 15.5 6.3L21 16"}),r.jsx("path",{d:"M21 21v-5h-5"})]})}function Ei(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M3 12h4l2.5-7 5 14 2.5-7h4"})})}function r1(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M4 17l6-6-6-6"}),r.jsx("path",{d:"M12 19h8"})]})}function o1(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M22 2L11 13"}),r.jsx("path",{d:"M22 2l-7 20-4-9-9-4 20-7z"})]})}function as(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"}),r.jsx("path",{d:"M12 9v4M12 17h.01"})]})}function s1(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 3l9 4.5-9 4.5-9-4.5L12 3z"}),r.jsx("path",{d:"M3 12l9 4.5 9-4.5"}),r.jsx("path",{d:"M3 16.5L12 21l9-4.5"})]})}function i1(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"}),r.jsx("circle",{cx:"7",cy:"7",r:"1.2",fill:"currentColor",stroke:"none"})]})}function a1(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M9 4v16"})]})}function zg(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),r.jsx("circle",{cx:"12",cy:"12",r:"3"})]})}function Lg(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94"}),r.jsx("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"}),r.jsx("path",{d:"M14.12 14.12a3 3 0 1 1-4.24-4.24"}),r.jsx("path",{d:"M2 2l20 20"})]})}function Rc(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),r.jsx("path",{d:"M9 12l2 2 4-4"})]})}function Da(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),r.jsx("path",{d:"M8 21h8M12 17v4"})]})}function ji(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2"}),r.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function pr(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M20 6L9 17l-5-5"})})}function Ac(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),r.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}function Os(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})})}function ko(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 2v10"}),r.jsx("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"})]})}function Rp(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M22 12H2"}),r.jsx("path",{d:"M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}),r.jsx("circle",{cx:"6",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"}),r.jsx("circle",{cx:"10",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"})]})}function Og(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M5 12.55a11 11 0 0 1 14.08 0"}),r.jsx("path",{d:"M8.53 16.11a6 6 0 0 1 6.95 0"}),r.jsx("circle",{cx:"12",cy:"19.5",r:"0.9",fill:"currentColor",stroke:"none"})]})}function l1(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),r.jsx("rect",{x:"9.5",y:"9.5",width:"5",height:"5",rx:"0.5"}),r.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})}function Fg(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"}),r.jsx("path",{d:"M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"})]})}function ls(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M12 7v5l3 2"})]})}function Cu(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z"}),r.jsx("path",{d:"M9 4v14M15 6v14"})]})}function $u(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"5",y:"4",width:"14",height:"17",rx:"2"}),r.jsx("path",{d:"M9 4V2.8A1 1 0 0 1 10 2h4a1 1 0 0 1 1 1V4"}),r.jsx("path",{d:"M9 10h6M9 14h6M9 18h4"})]})}function sm(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),r.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]})}function Iu(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"3"}),r.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"})]})}function Iw(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"9",cy:"7",r:"4"}),r.jsx("path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}),r.jsx("path",{d:"M16 3.13a4 4 0 0 1 0 7.75"})]})}function c1(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),r.jsx("path",{d:"M21 2l-9.6 9.6"}),r.jsx("path",{d:"M15.5 7.5l3 3L22 7l-3-3"})]})}function d1(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M5.6 5.6l12.8 12.8"})]})}function Rw(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"1.5"}),r.jsx("path",{d:"M9 21v-4h6v4"}),r.jsx("path",{d:"M8 7h1.5M14.5 7H16M8 11h1.5M14.5 11H16"})]})}function u1(e){return r.jsxs(Ae,{...e,children:[r.jsx("polygon",{points:"7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"}),r.jsx("path",{d:"M12 8v4M12 16h.01"})]})}function im(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})}function p1(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M8.5 12.5l2.3 2.3 4.7-5.1"})]})}function va(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"2.5",y:"4.5",width:"19",height:"13",rx:"2"}),r.jsx("path",{d:"M8 20.5h8M12 17.5v3"})]})}function Aw(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"6.5",y:"5",width:"3.5",height:"14",rx:"1"}),r.jsx("rect",{x:"14",y:"5",width:"3.5",height:"14",rx:"1"})]})}function Tw(e){return r.jsx(Ae,{...e,children:r.jsx("polygon",{points:"7 5 19 12 7 19 7 5"})})}function Pw(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"4"}),r.jsx("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"})]})}function Mw(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})}function Ru(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M13 4h4a2 2 0 0 1 2 2v14"}),r.jsx("path",{d:"M2 20h20"}),r.jsx("path",{d:"M13 20V4.5a1 1 0 0 0-1.26-.97L5.74 5.1A1 1 0 0 0 5 6.07V20"}),r.jsx("circle",{cx:"10.2",cy:"12",r:"0.8",fill:"currentColor",stroke:"none"})]})}function f1(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M18 6L7 17l-5-5"}),r.jsx("path",{d:"M22 10l-7.5 7.5L13 16"})]})}function zw(e){return r.jsxs(Ae,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07"}),r.jsx("path",{d:"M19.07 4.93a10 10 0 0 1 0 14.14"})]})}function Lw(e){return r.jsxs(Ae,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M22 9l-6 6M16 9l6 6"})]})}function Ow(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M15 4v16"})]})}function am(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M4 7h16M4 12h16M4 17h16"})})}function lm(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M21.21 15.89A10 10 0 1 1 8 2.83"}),r.jsx("path",{d:"M22 12A10 10 0 0 0 12 2v10z"})]})}const h1=Us`
  0% { stroke-dashoffset: 36; }
  100% { stroke-dashoffset: 0; }
`,m1=N.div`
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
`,g1=N.section`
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
`,x1=N.header`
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
`,y1=N.div`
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
`,b1=N.div`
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
`,v1=N.div`
  display: grid;
  grid-template-columns: 164px 1fr 196px;
  align-items: center;
  gap: 0;

  @media (max-width: 1120px) {
    grid-template-columns: 146px 1fr 172px;
  }
`,w1=N.div`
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
`,S1=N.svg`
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
    animation: ${h1} 3.2s linear infinite;
  }
`,j1=N.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Au=N.div`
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
`,N1=N.div`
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
`,k1=N.main`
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
`,_1=N.header`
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
`,E1=N.div`
  width: 100%;
  max-width: 380px;
  margin: auto;
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  gap: 22px;
`,C1=N.div`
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
`,$1=N.form`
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
`,I1=N.button`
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
`,R1=N.div`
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
`;const A1=N.footer`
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
`;function T1({onAuthenticated:e,sessionNotice:o=""}){const[i,l]=y.useState(""),[u,p]=y.useState(""),[m,v]=y.useState(!1),[S,G]=y.useState(!1),[P,L]=y.useState(""),[J,me]=y.useState("checking"),X=!1;y.useEffect(()=>{let K=!0;const k=new AbortController;return fetch("/api/health",{signal:k.signal}).then($=>$.ok?$.json():Promise.reject(new Error("HTTP"))).then($=>{K&&me(($==null?void 0:$.status)==="ok"?"ok":"down")}).catch(()=>{K&&me("down")}),()=>{K=!1,k.abort()}},[]);async function Z(K){K.preventDefault(),L("");const k=i.trim();if(!k||!u){L("Informe seu e-mail e senha para continuar.");return}G(!0);try{await e(k,u)}catch($){L(($==null?void 0:$.message)||"Não foi possível autenticar. Verifique e-mail e senha.")}finally{G(!1)}}const M=J==="ok"?{color:"#2D6A4F",label:"Serviço Pulso RMM operacional"}:J==="down"?{color:"#C81E1E",label:"Servidor de API indisponível no momento"}:{color:"#7B857F",label:"Verificando disponibilidade da API..."};return r.jsxs(m1,{children:[r.jsxs(g1,{"aria-label":"Visão geral do Pulso RMM",children:[r.jsxs(x1,{children:[r.jsxs("div",{className:"brand-left",children:[r.jsx(Cc,{size:28}),r.jsx("span",{className:"brand-name",children:"Pulso RMM"})]}),r.jsx("span",{className:"brand-org",children:"Monitoramento & Gestão de Estações"})]}),r.jsxs(y1,{children:[r.jsxs("h1",{children:["Monitoramento de estações em tempo real."," ",r.jsx("span",{className:"muted",children:"Inventário, telemetria e suporte remoto."})]}),r.jsxs(b1,{role:"img","aria-label":"Esquema da arquitetura de telemetria entre a central Pulso RMM e estações monitoradas",children:[r.jsxs("div",{className:"topo-head",children:[r.jsx("span",{children:"Arquitetura de comunicação autenticada"}),r.jsx("span",{className:"topo-proto",children:"HMAC-SHA256 · OTA"})]}),r.jsxs(v1,{children:[r.jsxs(w1,{children:[r.jsx("span",{className:"hub-icon",children:r.jsx(Rc,{size:17})}),r.jsx("div",{className:"hub-title",children:"Central TI"}),r.jsx("div",{className:"hub-sub",children:"API · Socket.io"})]}),r.jsxs(S1,{viewBox:"0 0 180 156",preserveAspectRatio:"none","aria-hidden":"true",children:[r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"base-line",d:"M 0 78 L 180 78"}),r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 130, 180 130"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 L 180 78",style:{animationDelay:"0.9s"}}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 130, 180 130",style:{animationDelay:"1.8s"}})]}),r.jsxs(j1,{children:[r.jsxs(Au,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(Da,{size:14})}),r.jsx("span",{children:"Recepção"})]}),r.jsx("span",{className:"ep-tag",children:"REC"})]}),r.jsxs(Au,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(Da,{size:14})}),r.jsx("span",{children:"Consultórios"})]}),r.jsx("span",{className:"ep-tag",children:"CONS"})]}),r.jsxs(Au,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(Da,{size:14})}),r.jsx("span",{children:"Farmácia"})]}),r.jsx("span",{className:"ep-tag",children:"FARM"})]})]})]})]})]}),r.jsxs(N1,{children:[r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Telemetria contínua"}),r.jsx("span",{className:"p-desc",children:"Agente Windows nativo em segundo plano sem interromper o atendimento."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Manutenção homologada"}),r.jsx("span",{className:"p-desc",children:"Catálogo de tarefas assinadas por estação e atualizações SHA-256."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Auditoria e LGPD"}),r.jsx("span",{className:"p-desc",children:"Controle por perfil técnico com registro completo das operações."})]})]})]}),r.jsxs(k1,{"aria-label":"Autenticação do painel Pulso RMM",children:[r.jsxs(_1,{children:[r.jsx(Cc,{size:28}),r.jsxs("div",{children:[r.jsx("div",{className:"m-title",children:"Pulso RMM"}),r.jsx("div",{className:"m-sub",children:"Monitoramento & Gestão de Estações"})]})]}),r.jsxs(E1,{children:[r.jsxs(C1,{children:[r.jsx("h2",{children:"Entrar no painel"}),r.jsx("p",{children:"Use sua conta autorizada pela equipe de TI."})]}),(P||o)&&r.jsxs(R1,{role:"alert",children:[r.jsx("span",{className:"err-icon",children:r.jsx(as,{size:16})}),r.jsx("span",{children:P||o})]}),r.jsxs($1,{onSubmit:Z,noValidate:!0,children:[r.jsxs(cm,{children:[r.jsx("label",{htmlFor:"rmm-login-email",children:"E-mail"}),r.jsx("div",{className:"input-box",children:r.jsx("input",{id:"rmm-login-email",type:"email",autoComplete:"username",placeholder:"nome@dominio.com",value:i,onChange:K=>l(K.target.value),disabled:S,required:!0})})]}),r.jsxs(cm,{$hasToggle:!0,children:[r.jsx("label",{htmlFor:"rmm-login-password",children:"Senha"}),r.jsxs("div",{className:"input-box",children:[r.jsx("input",{id:"rmm-login-password",type:m?"text":"password",autoComplete:"current-password",placeholder:"Digite sua senha",value:u,onChange:K=>p(K.target.value),disabled:S,required:!0}),r.jsx("button",{type:"button",className:"pw-toggle",onClick:()=>v(K=>!K),"aria-label":m?"Ocultar senha":"Exibir senha","aria-pressed":m,disabled:S,children:m?r.jsx(Lg,{size:17}):r.jsx(zg,{size:17})})]})]}),r.jsx(I1,{type:"submit",disabled:S,children:S?"Validando credenciais...":"Entrar no painel"})]}),X]}),r.jsxs(A1,{children:[r.jsxs("div",{className:"health-row",children:[r.jsx("span",{className:"health-dot",style:{background:M.color}}),r.jsx("span",{children:M.label})]}),r.jsx("p",{className:"audit-line",children:"Sessões, comandos remotos e alterações de infraestrutura são registrados em trilha de auditoria conforme a LGPD."})]})]})]})}const dm=86400,P1=180,M1=[{id:"ALL",label:"Todos"},{id:"ONLINE",label:"Online"},{id:"WARNING",label:"Atenção"},{id:"CRITICAL",label:"Crítico"},{id:"OFFLINE",label:"Offline"},{id:"OFFLINE_24H",label:"Offline >24h"},{id:"IDLE",label:"Ociosos"},{id:"MESSAGES",label:"Mensagens"}],It={NORMAL:{key:"NORMAL",accent:"#2D6A4F",beacon:"#2D6A4F",text:"#1B4332",bg:"rgba(255, 255, 255, 0.88)",pillBg:"rgba(45, 106, 79, 0.10)",border:"rgba(30, 36, 32, 0.13)",emissive:1.35},WARNING:{key:"WARNING",accent:"#B45309",beacon:"#D97706",text:"#92400E",bg:"rgba(255, 252, 245, 0.96)",pillBg:"rgba(180, 83, 9, 0.11)",border:"rgba(180, 83, 9, 0.36)",emissive:1.85},CRITICAL:{key:"CRITICAL",accent:"#C81E1E",beacon:"#DC2626",text:"#991B1B",bg:"rgba(255, 250, 250, 0.97)",pillBg:"rgba(200, 30, 30, 0.11)",border:"rgba(200, 30, 30, 0.42)",emissive:2.3},OFFLINE:{key:"OFFLINE",accent:"#64748B",beacon:"#475569",text:"#475569",bg:"rgba(248, 250, 252, 0.91)",pillBg:"rgba(100, 116, 139, 0.11)",border:"rgba(100, 116, 139, 0.28)",emissive:0},OFFLINE_24H:{key:"OFFLINE_24H",accent:"#C2410C",beacon:"#EA580C",text:"#9A3412",bg:"rgba(255, 248, 241, 0.97)",pillBg:"rgba(234, 88, 12, 0.13)",border:"rgba(234, 88, 12, 0.48)",emissive:0}},Fw="#2563EB",Ma="#0F766E",Dw="#475569",Dg={DESKTOP:"Desktop",LAPTOP:"Notebook",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",SERVER:"Servidor",UNKNOWN:"Desktop"},z1=[{value:"DESKTOP",label:"Desktop"},{value:"LAPTOP",label:"Notebook"},{value:"MINI_PC",label:"Mini PC"},{value:"ALL_IN_ONE",label:"All-in-One"},{value:"SERVER",label:"Servidor"}];function jc(e={}){const o=String((e==null?void 0:e.inferred_chassis)||(e==null?void 0:e.chassis_type)||"").trim().toUpperCase().replace(/[\s-]+/g,"_");if(o&&o!=="UNKNOWN"&&Dg[o])return o;if(Number(e==null?void 0:e.battery_present)===1||(e==null?void 0:e.battery_present)===!0)return"LAPTOP";const i=`${(e==null?void 0:e.manufacturer)||""} ${(e==null?void 0:e.model)||""} ${(e==null?void 0:e.cpu_model)||""}`.toLowerCase();return/\b(poweredge|proliant|thinksystem|primergy|server|xeon)\b/.test(i)?"SERVER":/\b(all[- ]?in[- ]?one|aio|optiplex\s*\d{3,4}\s*aio|proone|thinkcentre\s*neo\s*\d+a)\b/.test(i)?"ALL_IN_ONE":/\b(micro|tiny|mini\b|mff|dm\b|nuc|elitedesk\s*\d+\s*mini|prodesk\s*\d+\s*mini|optiplex\s*\d+\s*micro|thinkcentre\s*m\d+q)\b/.test(i)?"MINI_PC":/\b(latitude|thinkpad|ideapad|inspiron\s*1[34567]|vostro\s*3[45]|probook|elitebook|pavilion\s*1|book|notebook|laptop|vivobook|zenbook|aspire\s*[357]|galaxy\s*book)\b/.test(i)||/\bi[3579]-\d{4,5}[upy]\b|\bryzen\s*[3579]\s*\d{4}[uh]\b/i.test(String((e==null?void 0:e.cpu_model)||""))?"LAPTOP":"DESKTOP"}function um(e){const o=typeof e=="string"?String(e).trim().toUpperCase().replace(/[\s-]+/g,"_"):jc(e);return Dg[o]||"Desktop"}const L1=[2,4,6,8,12,16,20,24,32,40,48,64,96,128,256];function O1(e={}){const o=Number((e==null?void 0:e.ram_total_mb)||0),i=o>0?o/1024:Number((e==null?void 0:e.ram_total_gb)||0);if(!Number.isFinite(i)||i<=0)return 0;for(const l of L1)if(i<=l+.25)return l;return Math.ceil(i/2)*2}function Tu(e){const o=Math.max(0,Math.floor(Number(e||0)));if(o<60)return"<1M";const i=Math.floor(o/60);if(i<60)return`${i}M`;const l=Math.floor(i/60);return l<48?`${l}H`:`${Math.floor(l/24)}D`}function Bw(e,o=14){const i=String(e||"ESTAÇÃO").trim();if(i.length<=o)return i;const l=i.match(/([-_]?\d{1,3})$/);if(l&&l[1].length<=4){const u=l[1],p=Math.max(5,o-u.length-1);return`${i.slice(0,p)}…${u}`}return`${i.slice(0,o-1)}…`}function Bg(e,o=Date.now()){const i=["NORMAL","WARNING","CRITICAL","OFFLINE"].includes(e==null?void 0:e.health_status)?e.health_status:"NORMAL",l=i==="OFFLINE",u=e!=null&&e.last_seen_at?Date.parse(e.last_seen_at):NaN,p=Number.isFinite(u),m=l&&p?Math.max(0,Math.floor((o-u)/1e3)):null,v=!!(l&&p&&m>=dm),S=Np(e==null?void 0:e.agent_version,"2.3.0"),G=e==null?void 0:e.idle_seconds,P=!l&&!S&&G!==null&&G!==void 0&&Number.isFinite(Number(G)),L=P?Math.max(0,Math.floor(Number(G))):null,J=!!(P&&L>=P1),me=!!(P&&L>=dm),X=Math.max(0,Math.floor(Number((e==null?void 0:e.pending_messages_count)||0))),Z=v?"OFFLINE_24H":i,M=It[Z]||It.NORMAL;let K="ONLINE",k="ONLINE";if(i==="CRITICAL")K="CRÍTICO",k="CRÍTICO";else if(i==="WARNING")K="ATENÇÃO",k="ATENÇÃO";else if(l)if(p){const q=Tu(m);K=`OFFLINE · ${q}`,k=v?`OFF · ${q}`:`OFFLINE · ${q}`}else K="OFFLINE",k="OFFLINE";else J&&(K="ONLINE · OCIOSO",k="OCIOSO");let $=15;return i==="CRITICAL"?$=90:v?$=72:i==="WARNING"?$=58:l?$=34:J&&($=24),X>0&&($+=50+Math.min(20,X*4)),{rawHealth:i,visualKey:Z,visual:M,isOnline:!l,isOffline:l,isOffline24h:v,hasValidLastSeen:p,offlineSeconds:m,offlineDurationShort:l&&p?Tu(m):null,hasReliableIdle:P,idleSeconds:L,idleDurationShort:P&&L>=60?Tu(L):null,isOnlineIdle:J,isIdle24h:me,pendingMessages:X,statusLabel:K,compactStatusLabel:k,priority:$}}function F1(e,o="ALL",i=Date.now()){if(!o||o==="ALL")return!0;const l=Bg(e,i);switch(o){case"ONLINE":return l.isOnline;case"WARNING":return l.rawHealth==="WARNING";case"CRITICAL":return l.rawHealth==="CRITICAL";case"OFFLINE":return l.isOffline;case"OFFLINE_24H":return l.isOffline24h;case"IDLE":return l.isOnlineIdle;case"MESSAGES":return l.pendingMessages>0;default:return!0}}function D1(e=[],o=Date.now()){const i={total:0,online:0,normal:0,warning:0,critical:0,offline:0,offline24h:0,idle:0,supportsIdleCount:0,withMessages:0,totalPendingMessages:0};for(const l of e){const u=Bg(l,o);i.total+=1,u.isOnline&&(i.online+=1),u.rawHealth==="NORMAL"?i.normal+=1:u.rawHealth==="WARNING"?i.warning+=1:u.rawHealth==="CRITICAL"?i.critical+=1:u.rawHealth==="OFFLINE"&&(i.offline+=1),u.isOffline24h&&(i.offline24h+=1),u.hasReliableIdle&&(i.supportsIdleCount+=1),u.isOnlineIdle&&(i.idle+=1),u.pendingMessages>0&&(i.withMessages+=1,i.totalPendingMessages+=u.pendingMessages)}return i}function B1(e,o){return ce(String(e??"")).localeCompare(ce(String(o??"")),"pt-BR",{sensitivity:"base",numeric:!0})}function Tc(e,o=i=>i){return Array.isArray(e)?[...e].sort((i,l)=>B1(o(i),o(l))):[]}const pm=[{id:"DIAG",label:"Diagnóstico"},{id:"MAINT",label:"Manutenção"},{id:"SYSTEM",label:"Sistema e periféricos"}],H1={SYNC_TELEMETRY_NOW:{group:"DIAG",label:"Coletar telemetria",subtitle:"Atualiza CPU, RAM, disco e temperatura",Icon:Ei},COLLECT_NETWORK_DIAG:{group:"DIAG",label:"Diagnóstico de rede",subtitle:"IPv4, gateway, DNS e latência local",Icon:Og},CHECK_DISK_HEALTH:{group:"DIAG",label:"Saúde do disco",subtitle:"Integridade física SMART e volume C:",Icon:Rp},LIST_TOP_PROCESSES:{group:"DIAG",label:"Top processos",subtitle:"Processos com maior uso de CPU e RAM",Icon:l1},RESTART_SPOOLER:{group:"MAINT",label:"Reiniciar spooler",subtitle:"Destrava o serviço e a fila de impressão",Icon:Zr},CLEAR_PRINT_QUEUE:{group:"MAINT",label:"Limpar fila de impressão",subtitle:"Cancela trabalhos travados sem reiniciar o Spooler",Icon:Zr},CLEAR_TEMP_CACHE:{group:"MAINT",label:"Limpar temporários",subtitle:"Remove cache obsoleto sem tocar arquivos",Icon:Fg},FLUSH_DNS_WINSOCK:{group:"MAINT",label:"Limpar cache DNS",subtitle:"Renova a tabela de resolução de nomes",Icon:Ic},UPDATE_AGENT:{group:"SYSTEM",label:"Atualizar agente (OTA)",subtitle:"Baixa, valida SHA-256 e atualiza em silêncio",Icon:up},INSTALL_APPROVED_PRINTER:{group:"SYSTEM",label:"Instalar impressora",subtitle:"Mapeia impressora de rede homologada",Icon:Zr},REBOOT_WORKSTATION:{group:"SYSTEM",label:"Reiniciar estação",subtitle:"Aviso de 30s na tela antes de reiniciar",Icon:ko},SHUTDOWN_WORKSTATION:{group:"SYSTEM",label:"Desligar estação",subtitle:"Aviso na tela antes de desligar (Admin N2)",Icon:ko}};function wa(e){const o=H1[e==null?void 0:e.code];return o||{group:(e==null?void 0:e.riskLevel)==="HIGH"?"SYSTEM":"MAINT",label:ce((e==null?void 0:e.title)||(e==null?void 0:e.code)||"Tarefa remota"),subtitle:ce((e==null?void 0:e.description)||"Comando remoto homologado"),Icon:r1}}const U1=Us`
  from { opacity: 0; }
  to { opacity: 1; }
`,W1=Us`
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,Ap=Us`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.82); }
`,V1={NORMAL:"Online",WARNING:"Atenção",CRITICAL:"Crítico",OFFLINE:"Offline"};function fm(e){const o=String(e||"2.3.0").trim(),i=o.match(/(\d+\.\d+(?:\.\d+)?)/);return i?`v${i[1]}`:`v${o}`}function Jl(e,o=80,i=92){return e>=i?de.colors.status.CRITICAL:e>=o?de.colors.status.WARNING:de.colors.textPrimary}function Zl(e,o=80,i=92,l=de.colors.brandPrimary){return e>=i?de.colors.status.CRITICAL:e>=o?de.colors.status.WARNING:l}const hm=N.aside`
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
`,G1=N.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`,q1=N.div`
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
`,K1=N.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
`,wo=N.button`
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
`,Y1=N.select`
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
`,Q1=N.div`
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
`,X1=N.div`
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
`,J1=N.div`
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
`,Pu=N.button`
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
`,Z1=N.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`,eb=N.div`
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
`,ec=N.button`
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
`,tb=N.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 10px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Mu=N.footer`
  flex-shrink: 0;
  padding: 8px 16px 10px;
  border-top: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurface};
`,nb=N.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding-bottom: 9px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
`,tc=N.div`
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
`,rb=N.div`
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
`,Xr=N.div`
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
`,zu=N.button`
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
`,sb=N.div`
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
`,ib=N.button`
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
`,ab=N.div`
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
`,lb=N.div`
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
`,cb=N.div`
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
`,db=N.div`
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
`,ub=N.div`
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
`,jm=N.button`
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
`,pb=N.section`
  display: flex;
  flex-direction: column;
  gap: 3px;
`,fb=N.div`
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
`,hb=N.div`
  display: flex;
  flex-direction: column;
`,mb=N.button`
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
      animation: ${Ap} 1.1s ease-in-out infinite;
    }
  }

  .act-chev {
    color: ${({theme:e})=>e.colors.textMuted};
    display: inline-flex;
    transition: transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1), color 150ms ease;
  }
`,gb=N.div`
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
    animation: ${({$pulsing:e})=>e?Ap:"none"} 1.2s ease-in-out infinite;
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
`,xb=N.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 180px;
`,Sa=N.div`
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
`,yb=N.div`
  display: flex;
  flex-direction: column;
  align-items: ${({$fromTi:e})=>e?"flex-end":"flex-start"};
`,bb=N.div`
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
`,vb=N.form`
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
`,ja=N.div`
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
  animation: ${U1} 160ms ease-out;
`,Na=N.div`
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
  animation: ${W1} 190ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ka=N.div`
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
`,_a=N.div`
  width: 36px;
  height: 36px;
  border-radius: 9px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${({$tone:e,theme:o})=>e==="danger"?"rgba(200, 30, 30, 0.09)":e==="warning"?"rgba(180, 83, 9, 0.1)":o.colors.brandPrimarySubtle};
  color: ${({$tone:e,theme:o})=>e==="danger"?o.colors.status.CRITICAL:e==="warning"?o.colors.status.WARNING:o.colors.brandPrimary};
`,wb=N.ol`
  list-style: none;
  margin: 0;
  padding: 9px 12px;
  border-radius: 9px;
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
`,Lu=N.li`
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
    animation: ${({$state:e})=>e==="active"?Ap:"none"} 1.25s ease-in-out infinite;
  }

  .st-lbl {
    font-size: 0.72rem;
    font-weight: ${({$state:e})=>e==="pending"?500:600};
    color: ${({$state:e,theme:o})=>e==="error"?o.colors.status.CRITICAL:e==="pending"?o.colors.textMuted:o.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,Ou=N.div`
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
`,Sb=N.dl`
  margin: 0;
  padding: 4px 14px;
  border-radius: 9px;
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  max-height: 260px;
  overflow-y: auto;
`,jb=N.div`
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
`,Nb=N.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  max-height: 260px;
  overflow-y: auto;
`,kb=N.label`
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
`,rs=N.div`
  padding: 10px 12px;
  border-radius: 0 8px 8px 0;
  border-left: 3px solid
    ${({$tone:e,theme:o})=>e==="danger"?o.colors.status.CRITICAL:e==="ok"||e==="brand"?o.colors.brandPrimary:o.colors.status.WARNING};
  background: ${({$tone:e})=>e==="danger"?"rgba(200, 30, 30, 0.06)":e==="ok"||e==="brand"?"rgba(45, 106, 79, 0.08)":"rgba(180, 83, 9, 0.07)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":e==="ok"||e==="brand"?"#166534":"#92400E"};
  font-size: 0.79rem;
  line-height: 1.48;
`,xi=N.div`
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
`,$n=N.button`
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
`;function Ea(e,o=!0){const i=Math.max(0,Math.floor(Number(e||0)));if(i<60)return`${i}s`;const l=Math.floor(i/60),u=i%60;if(l<60)return o&&u>0?`${l}m ${u}s`:`${l} min`;const p=Math.floor(l/60),m=l%60;if(p<24)return m>0?`${p}h ${m}m`:`${p}h`;const v=Math.floor(p/24),S=p%24;return S>0?`${v}d ${S}h`:`${v} dia(s)`}function _b(e){const o=ce(e||"").trim();if(!o)return{structured:!1,items:[],message:""};const i=o.split("|").map(p=>p.trim()).filter(Boolean),l=[];let u=i.length>=2;for(const p of i){const m=p.indexOf(":");m>0&&m<36&&m<p.length-1?l.push({label:p.slice(0,m).trim(),value:p.slice(m+1).trim()}):u=!1}return u&&l.length>=2?{structured:!0,items:l,message:o}:{structured:!1,items:[],message:o}}function km(e){return e==="FAILED"?{label:"Falha",tone:"danger",color:de.colors.status.CRITICAL,bg:de.colors.statusBg.CRITICAL,lead:"A tarefa retornou erro durante a execução"}:e==="EXPIRED"?{label:"Expirado",tone:"danger",color:de.colors.status.CRITICAL,bg:de.colors.statusBg.CRITICAL,lead:"Tempo limite atingido sem resposta do agente"}:e==="RUNNING"?{label:"Executando",tone:"brand",color:de.colors.brandPrimary,bg:"rgba(45, 106, 79, 0.1)",lead:"Enviando ordem assinada ao agente Windows"}:e==="DISPATCHED"||e==="PENDING"?{label:"Na fila do agente",tone:"warning",color:de.colors.status.WARNING,bg:de.colors.statusBg.WARNING,lead:"Aguardando retorno real do equipamento"}:{label:"Concluído",tone:"ok",color:de.colors.status.NORMAL,bg:de.colors.statusBg.NORMAL,lead:"Execução concluída com sucesso"}}function Eb({telemetryHistory:e=[]}){const o=Array.isArray(e)&&e.length>=2,{cpuPath:i,cpuAreaPath:l,ramPath:u,lastCpuPt:p}=y.useMemo(()=>{if(!o)return{cpuPath:"",cpuAreaPath:"",ramPath:"",lastCpuPt:null};const m=e.slice(0,14).reverse(),v=400,S=36,G=(v-6)/Math.max(1,m.length-1),P=M=>m.map((K,k)=>{const $=Math.min(100,Math.max(0,Number(K[M]||0)));return{x:Number((k*G+2).toFixed(1)),y:Number((S-$/100*(S-8)-4).toFixed(1))}}),L=P("cpu_usage_pct"),J=P("ram_usage_pct"),me=M=>M.map((K,k)=>`${k===0?"M":"L"}${K.x},${K.y}`).join(" "),X=me(L),Z=`${X} L${L[L.length-1].x},${S} L${L[0].x},${S} Z`;return{cpuPath:X,cpuAreaPath:Z,ramPath:me(J),lastCpuPt:L[L.length-1]}},[o,e]);return r.jsxs(rb,{children:[r.jsxs("div",{className:"spark-head",children:[r.jsxs("span",{children:["Histórico de uso (",e.length,")"]}),r.jsxs("div",{className:"spark-legend",children:[r.jsxs("span",{children:[r.jsx("i",{style:{background:de.colors.brandPrimary}})," CPU"]}),r.jsxs("span",{children:[r.jsx("i",{style:{background:de.colors.status.OFFLINE}})," RAM"]})]})]}),o?r.jsxs("svg",{width:"100%",height:"36",viewBox:"0 0 400 36",preserveAspectRatio:"xMidYMid meet",children:[r.jsx("defs",{children:r.jsxs("linearGradient",{id:"pulsoCpuGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[r.jsx("stop",{offset:"0%",stopColor:"#2D6A4F",stopOpacity:"0.2"}),r.jsx("stop",{offset:"100%",stopColor:"#2D6A4F",stopOpacity:"0.01"})]})}),r.jsx("line",{x1:"0",y1:"12",x2:"400",y2:"12",stroke:"rgba(30,36,32,0.06)"}),r.jsx("line",{x1:"0",y1:"24",x2:"400",y2:"24",stroke:"rgba(30,36,32,0.06)"}),r.jsx("path",{d:l,fill:"url(#pulsoCpuGrad)"}),r.jsx("path",{d:u,fill:"none",stroke:"#64748B",strokeWidth:"1.4",strokeDasharray:"3 2"}),r.jsx("path",{d:i,fill:"none",stroke:"#2D6A4F",strokeWidth:"1.9"}),p&&r.jsx("circle",{cx:p.x,cy:p.y,r:"3",fill:"#2D6A4F"})]}):r.jsx("span",{className:"spark-empty",children:"Aguardando ao menos 2 leituras reais para traçar a série temporal."})]})}const Cb=["Suporte ao usuário","Configuração de impressora","Verificação de rede / internet","Manutenção preventiva"];function _m(e){if(!e||e.require_session_reason===void 0||e.require_session_reason===null)return!0;const o=e.require_session_reason;if(typeof o=="boolean")return o;if(typeof o=="string"){const i=o.trim().toLowerCase();return i==="true"||Number(i)===1}return!!Number(o)}function nc(e){const o=String(e||"").replace(/\s+/g,"");return o?/^\d{9}$/.test(o)?`${o.slice(0,3)} ${o.slice(3,6)} ${o.slice(6)}`:o:"—"}function $b({token:e=null,diagnostics:o,units:i=[],chatMessages:l=[],taskCatalog:u=[],currentUser:p,requestedTab:m=null,policySyncNonce:v=0,remoteSyncNonce:S=0,energySyncNonce:G=0,softwareSyncNonce:P=0,healthThresholds:L=null,onManageMachinePolicies:J=null,onOpenRemoteSettings:me=null,onOpenMachineAudit:X=null,onDispatchTask:Z,onLoadPrinters:M,onRefreshTelemetryNow:K,onUpdateMachineAgent:k,onSendMessage:$,onAckMessages:q=null,onUpdateLocation:V,onDeleteMachine:ge,onFocusCamera:te,onClose:ye=null}){var Jt,tt,rr,Dr,Ro,vr,Gn,ms,uo,Sn,Tn,jn,Nn;const[A,We]=y.useState(null),[ve,Le]=y.useState(null),[ae,Oe]=y.useState(null),[it,F]=y.useState(""),[Te,T]=y.useState(null),[W,I]=y.useState(!1),[g,H]=y.useState({idle:"",active:""}),[ue,pe]=y.useState(!1),[je,Pe]=y.useState(!1),[le,xe]=y.useState({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),[He,Fe]=y.useState(!1),[Rt,pt]=y.useState(""),[Dt,Ke]=y.useState(!1),[Ge,Xe]=y.useState(null),[Ue,Vt]=y.useState(null),[U,De]=y.useState(null),[Ye,_t]=y.useState("ALL"),[Ze,on]=y.useState(!1),[rt,At]=y.useState("DIAG"),[jt,Rn]=y.useState({loading:!1,items:[],updatedAt:null,loadedMachineId:null,error:""}),[sn,Lt]=y.useState(""),[Ot,Xn]=y.useState("ALL"),[Bn,hn]=y.useState(!1),[Tt,Hn]=y.useState(null),[mr,Ar]=y.useState(Date.now()),[et,Y]=y.useState(null),[Ve,mt]=y.useState({open:!1,task:null,reason:"",delaySeconds:60,hostVerify:"",error:""}),[Ws,Tr]=y.useState({busy:!1,okText:"",errText:""}),[to,gr]=y.useState(!1),no=y.useRef(null),Pr=y.useRef(null),xr=y.useRef(null),Mr=y.useRef(0),ro=y.useRef(0);function an(){ro.current=Mr.current,Vt(null)}y.useEffect(()=>{const w=setInterval(()=>Ar(Date.now()),1e3);return()=>clearInterval(w)},[]);const bt=((Jt=o==null?void 0:o.machine)==null?void 0:Jt.id)||null;y.useEffect(()=>{Tr({busy:!1,okText:"",errText:""})},[bt]),y.useEffect(()=>{if(!e||!bt){Le(null);return}let w=!1;return Ce.getMachineEffectivePolicy(e,bt).then(B=>{w||Le(B||null)}).catch(()=>{w||Le(null)}),()=>{w=!0}},[e,bt,v]),y.useEffect(()=>{if(!e||!bt){T(null),I(!1);return}let w=!1;return Ce.getMachineEnergyDetail(e,bt,30).then(B=>{var ee,Re;w||(T(B||null),H({idle:((ee=B==null?void 0:B.calibration)==null?void 0:ee.custom_idle_watts)!=null?String(B.calibration.custom_idle_watts):"",active:((Re=B==null?void 0:B.calibration)==null?void 0:Re.custom_active_watts)!=null?String(B.calibration.custom_active_watts):""}))}).catch(()=>{w||T(null)}),()=>{w=!0}},[e,bt,G]),y.useEffect(()=>{if(!e||!bt){Oe(null),F("");return}let w=!1;return F(""),Ce.getMachineRemoteStatus(e,bt).then(B=>{w||(Oe(B||null),F(""),B&&!B.active_session&&xe(ee=>ee.open&&ee.step==="ACTIVE"&&!ee.busy?(Xe({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),{open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}):ee))}).catch(B=>{w||(Oe(null),F((B==null?void 0:B.message)||"Não foi possível consultar o status do acesso remoto."))}),()=>{w=!0}},[e,bt,S]),y.useEffect(()=>{xe({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1})},[bt]),y.useEffect(()=>{if(le.open&&le.step==="CONFIRM"){const w=setTimeout(()=>{var B;try{(B=Pr.current)==null||B.focus()}catch{}},40);return()=>clearTimeout(w)}},[le.open,le.step]);async function Bt(){if(!(!e||!bt))try{const w=await Ce.getMachineRemoteStatus(e,bt);Oe(w||null),F("")}catch(w){F((w==null?void 0:w.message)||"Não foi possível consultar o status do acesso remoto.")}}async function oo(w){var Re,ne,$e;if(w&&w.preventDefault&&w.preventDefault(),!e||!bt)return;const B=_m(ae),ee=le.reason.trim();if(B&&ee.length<5){xe(he=>({...he,error:"Informe o motivo ou número do chamado (mínimo 5 caracteres) para iniciar o acesso remoto — ou selecione um atalho rápido abaixo."}));try{(Re=Pr.current)==null||Re.focus()}catch{}return}xe(he=>({...he,busy:!0,error:""}));try{const he=await Ce.startRemoteSession(e,bt,{reason:ee});if(xe(qe=>({...qe,open:!0,step:"ACTIVE",busy:!1,error:"",session:he.session||null,connection:he.connection||null,showPassword:!1,copiedPass:!1})),Bt(),(ne=he==null?void 0:he.connection)!=null&&ne.launch_uri&&typeof window<"u"&&!(($e=window.navigator)!=null&&$e.webdriver))try{const qe=document.createElement("iframe");qe.style.display="none",qe.src=he.connection.launch_uri,document.body.appendChild(qe),setTimeout(()=>{try{qe.remove()}catch{}},2500)}catch{}}catch(he){xe(qe=>({...qe,busy:!1,error:he.message}))}}async function zr(w){if(!(!e||!w)){xe(B=>({...B,ending:!0,error:""}));try{await Ce.endRemoteSession(e,w),Oe(B=>B&&{...B,active_session:null}),xe({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),Xe({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),Bt()}catch(B){xe(ee=>({...ee,ending:!1,error:B.message}))}}}y.useEffect(()=>()=>{xr.current&&clearTimeout(xr.current)},[]);const Lr=!!(Ue||et!=null&&et.open||Ve.open||to||le.open);y.useEffect(()=>{if(!Lr)return;function w(B){B.key==="Escape"&&(Ue?an():le.open?xe(ee=>({...ee,open:!1})):et!=null&&et.open?Y(null):Ve.open?mt({open:!1,task:null}):to&&gr(!1))}return window.addEventListener("keydown",w),()=>window.removeEventListener("keydown",w)},[Lr,Ue,et==null?void 0:et.open,Ve.open,to]),y.useEffect(()=>{rt==="CHAT"&&no.current&&(no.current.scrollTop=no.current.scrollHeight)},[l.length,rt]);const wn=((tt=o==null?void 0:o.machine)==null?void 0:tt.id)||null,yr=Math.max(0,Number(((rr=o==null?void 0:o.machine)==null?void 0:rr.pending_messages_count)||0)),us=y.useRef("");y.useEffect(()=>{hn(!1),De(null),Lt(""),Xn("ALL"),us.current=""},[wn]),y.useEffect(()=>{if(!e||!wn||Ze||rt!=="SOFTWARE")return;let w=!1;return Rn(B=>({...B,loading:B.loadedMachineId!==wn||B.items.length===0,error:""})),Ce.getMachineSoftware(e,wn).then(B=>{w||Rn({loading:!1,items:Array.isArray(B==null?void 0:B.items)?B.items:[],updatedAt:(B==null?void 0:B.software_updated_at)||null,loadedMachineId:wn,error:""})}).catch(B=>{w||Rn(ee=>({...ee,loading:!1,loadedMachineId:wn,error:(B==null?void 0:B.message)||"Não foi possível carregar os programas instalados."}))}),()=>{w=!0}},[e,wn,rt,Ze,P,(Dr=o==null?void 0:o.machine)==null?void 0:Dr.software_count,(Ro=o==null?void 0:o.machine)==null?void 0:Ro.software_updated_at]),y.useEffect(()=>{if(rt!=="CHAT"||Ze||!wn||yr<=0||!q||(p==null?void 0:p.role)==="VIEWER"||(p==null?void 0:p.role)==="DEMO")return;const w=`${wn}:${yr}:${l.length}`;us.current!==w&&(us.current=w,q(wn))},[rt,Ze,wn,yr,l.length,q,p==null?void 0:p.role]),y.useEffect(()=>{m!=null&&m.tab&&["DIAG","SOFTWARE","ACTIONS","CHAT"].includes(m.tab)&&(At(m.tab),on(!1))},[m==null?void 0:m.nonce,m==null?void 0:m.tab]);const dt=((vr=o==null?void 0:o.tasks)==null?void 0:vr[0])||null;y.useEffect(()=>{if(!(!dt||!Ue)&&(Ue.taskId===dt.task_id||Ue.taskCode===dt.task_code&&Ue.status==="RUNNING")&&dt.output_summary){const w={...Ue,taskId:dt.task_id,status:dt.status||"COMPLETED",summary:ce(dt.output_summary),timestamp:new Date(dt.completed_at||dt.issued_at||Date.now()).toLocaleTimeString("pt-BR")};Vt(w),De(w),Xe({type:"ok",text:`${Ue.title}: ${ce(dt.output_summary)}`})}},[dt==null?void 0:dt.task_id,dt==null?void 0:dt.status,dt==null?void 0:dt.output_summary]);function so(w,B){var Re;const ee=String(B||"").trim();ee&&((Re=navigator==null?void 0:navigator.clipboard)!=null&&Re.writeText&&navigator.clipboard.writeText(ee).catch(()=>{}),Hn(w),xr.current&&clearTimeout(xr.current),xr.current=setTimeout(()=>Hn(null),1800))}const Q=(o==null?void 0:o.machine)||null;if(!Q)return r.jsx(hm,{$collapsed:Ze,"aria-label":"Painel de diagnóstico da estação",children:r.jsxs(mm,{style:{borderBottom:"none"},children:[r.jsx(gm,{children:"Aguardando agentes"}),r.jsx(ym,{children:"Nenhuma estação selecionada"}),r.jsx(bm,{children:r.jsx("span",{className:"loc-text",style:{whiteSpace:"normal"},children:"Clique em um equipamento na maquete ou instale o Agente Windows para iniciar o monitoramento."})})]})});const{tasks:ps=[],telemetry:Jn=[],telemetryHistory:Vs=[]}=o,Un=Jn.length>0?Jn:Vs,ln=Un[0]||null,Or=Number(Q.cpu_usage_pct)>0?Number(Q.cpu_usage_pct):Number((ln==null?void 0:ln.cpu_usage_pct)||0),io=Number(Q.ram_usage_pct)>0?Number(Q.ram_usage_pct):Number((ln==null?void 0:ln.ram_usage_pct)||0),ut=Number(Q.disk_usage_pct)>0?Number(Q.disk_usage_pct):Number((ln==null?void 0:ln.disk_usage_pct)||0),cn=Number(Q.temperature_c)>0?Number(Q.temperature_c):Number((ln==null?void 0:ln.temperature_c)||0),ft=de.colors.status[Q.health_status]||de.colors.status.NORMAL,ao=de.colors.statusBg[Q.health_status]||"rgba(30, 36, 32, 0.06)",Wn=Math.max(0,Number(Q.idle_seconds||0)),Fr=Q.health_status==="OFFLINE",lo=Q.last_seen_at?Math.max(0,Math.floor((mr-new Date(Q.last_seen_at).getTime())/1e3)):0,br=Q.last_seen_at?Math.max(0,Math.floor((mr-new Date(Q.last_seen_at).getTime())/1e3)):0,dn=!Fr&&Wn>0?Wn+Math.min(br,3):Wn,Zn=Np(Q.agent_version,"2.3.0"),mn=Ea(Q.uptime_seconds||0,!1),er=Fr?lo>=86400?{badge:"Inativo >24h",alertIcon:!0,color:de.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Desligado há ${Ea(lo)}`}:{badge:"Offline",alertIcon:!1,color:de.colors.status.OFFLINE,bg:de.colors.bgSurfaceSubtle,headline:`Desligado há ${Ea(lo)}`}:dn>=86400?{badge:"Inativo >24h",alertIcon:!0,color:de.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Sem interação há ${Ea(dn)}`}:Zn?{badge:fm(Q.agent_version||"2.2.0"),alertIcon:!1,color:de.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.07)",headline:"Agente desatualizado · atualização recomendada"}:dn<180?{badge:`Ligado ${mn}`,alertIcon:!1,color:de.colors.status.NORMAL,bg:de.colors.bgSurfaceSubtle,headline:"Em uso ativo agora"}:{badge:`Ligado ${mn}`,alertIcon:!1,color:de.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.06)",headline:`Ocioso há ${Ea(dn)}`};async function Eo(){Fe(!0),Xe(null);try{const w=await K(Q.id);Xe({type:"ok",text:w.message||"Telemetria atualizada em tempo real."})}catch(w){Xe({type:"err",text:`Falha na coleta: ${w.message}`})}finally{Fe(!1)}}async function Co(w){if(w.preventDefault(),!(!Rt.trim()||!$)){Ke(!0);try{await $(Q.id,Rt.trim()),Xe({type:"ok",text:`Mensagem enviada para ${Q.hostname}.`}),pt("")}catch(B){Xe({type:"err",text:`Falha ao enviar mensagem: ${B.message}`})}finally{Ke(!1)}}}async function gn(w){const B=w.target.value;if(!B||!V)return;const[ee,Re]=B.split(":").map(Number);if(!(!ee||!Re))try{await V(Q.id,{unitId:ee,sectorId:Re}),hn(!1),Xe({type:"ok",text:"Localização da estação atualizada."})}catch(ne){Xe({type:"err",text:`Erro ao mover estação: ${ne.message}`})}}async function co(w){if(w.code==="INSTALL_APPROVED_PRINTER"){tr(w);return}if(w.code==="WAKE_ON_LAN"){await fs();return}if(w.code==="REBOOT_WORKSTATION"||w.code==="SHUTDOWN_WORKSTATION"){mt({open:!0,task:w,reason:"",delaySeconds:w.code==="SHUTDOWN_WORKSTATION"?60:30,hostVerify:"",error:""});return}await An(w)}async function An(w,B={}){var qe,gt;const Re=wa(w).label||ce(w.title),ne=++Mr.current,$e=Ne=>{De(Ne),ro.current!==ne&&Vt(Ne)};We(w.code),Xe({type:"busy",text:`Executando "${Re}" em ${Q.hostname}...`});const he={taskId:null,taskCode:w.code,title:Re,status:"RUNNING",summary:`Enviando "${Re}" para o Agente Windows (${Q.ip_address})...`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:w,paramsRef:B};Vt(he),De(he);try{if(w.code==="SYNC_TELEMETRY_NOW"&&K){const xt=await K(Q.id),Gt=`Estação: ${Q.hostname} | IPv4: ${Q.ip_address} | CPU: ${Or.toFixed(1)}% | RAM: ${io.toFixed(1)}% | Disco: ${ut.toFixed(1)}% | Temperatura: ${cn>0?`${cn.toFixed(1)}°C`:"N/D"}`;Xe({type:"ok",text:xt.message||Gt}),$e({taskId:`sync_${Date.now().toString().slice(-5)}`,taskCode:w.code,title:Re,status:"COMPLETED",summary:Gt,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:w,paramsRef:B});return}if(w.code==="UPDATE_AGENT"&&k){const Gt=(await k(Q.id)).message||"Atualização OTA silenciosa despachada para o computador.";Xe({type:"ok",text:`${Re}: ${Gt}`}),$e({taskId:`ota_${Date.now().toString().slice(-5)}`,taskCode:w.code,title:Re,status:"COMPLETED",summary:Gt,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:w,paramsRef:B});return}const Ne=await Z({machineId:Q.id,taskCode:w.code,parameters:B}),Pt=((qe=Ne==null?void 0:Ne.task)==null?void 0:qe.status)||"DISPATCHED",Nt=Pt==="DISPATCHED"||Pt==="PENDING";Xe({type:Nt?"busy":Pt==="FAILED"?"err":"ok",text:Nt?`Ordem enfileirada para ${Q.hostname} (aguardando execução real do agente).`:`Retorno de ${Q.hostname}: ${ce(((gt=Ne==null?void 0:Ne.task)==null?void 0:gt.output_summary)||Pt)}`}),Ne!=null&&Ne.task&&$e({taskId:Ne.task.task_id,taskCode:Ne.task.task_code,title:Re,status:Pt,summary:ce(Ne.task.output_summary)||"Ordem autenticada na fila do Agente Windows. O retorno real aparecerá automaticamente assim que a estação concluir a tarefa (TTL 120s).",timestamp:new Date(Ne.task.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:w,paramsRef:B})}catch(Ne){Xe({type:"err",text:`Falha: ${Ne.message}`}),$e({taskId:null,taskCode:w.code,title:Re,status:"FAILED",summary:`Erro ao despachar comando: ${Ne.message}`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:w,paramsRef:B})}finally{We(null)}}async function tr(w){Y({open:!0,task:w,loading:!0,printers:[],selectedId:null,error:null});try{const B=M?await M(Q.unit_id,Q.id):[];Y(ee=>{var Re;return ee&&{...ee,loading:!1,printers:B,selectedId:((Re=B[0])==null?void 0:Re.id)??null,error:B.length?null:"Nenhuma impressora encontrada na rede desta estação. Verifique se o agente já enviou um heartbeat com a descoberta."}})}catch(B){const ee=String((B==null?void 0:B.message)||""),Re=/Rota n[ãa]o encontrada|404/i.test(ee);Y(ne=>ne&&{...ne,loading:!1,error:Re?"Servidor desatualizado: a rota /api/printers não existe no backend em execução.":`Falha ao carregar impressoras: ${ee}`})}}async function $o(){if(!et)return;const w=et.printers.find(ee=>ee.id===et.selectedId);if(!w)return;const B=et.task;Y(null),await An(B,{printer_ip:w.ip_address,printer_name:w.name})}async function nr(){const w=Ve.task;if(!w)return;const B=w.code==="SHUTDOWN_WORKSTATION",ee=String(Ve.reason||"").trim(),Re=jc(Q)==="SERVER";if(B&&ee.length<3){mt($e=>({...$e,error:"Informe o motivo do desligamento (mínimo 3 caracteres) para auditoria."}));return}if(B&&Re&&String(Ve.hostVerify||"").trim().toUpperCase()!==String(Q.hostname||"").trim().toUpperCase()){mt($e=>({...$e,error:`Esta estação é um Servidor. Digite "${Q.hostname}" para confirmar.`}));return}const ne=B?{delay_seconds:Number(Ve.delaySeconds||60),reason:ee}:{};mt({open:!1,task:null,reason:"",delaySeconds:60,hostVerify:"",error:""}),await An(w,ne)}async function fs(){if(!(!e||!(Q!=null&&Q.id)||Ws.busy)){Tr({busy:!0,okText:"",errText:""});try{const w=await Ce.wakeMachine(e,Q.id);Tr({busy:!1,okText:`Magic Packet enviado via ${w.probe_hostname} para ${w.target_mac}.`,errText:""}),Xe({type:"ok",text:`Sinal Wake-on-LAN enviado por ${w.probe_hostname} para ${Q.hostname} (${w.target_mac}).`})}catch(w){Tr({busy:!1,okText:"",errText:w.message||"Falha ao enviar sinal Wake-on-LAN."})}}}const Io=(p==null?void 0:p.role)==="VIEWER"||(p==null?void 0:p.role)==="DEMO",hs=(p==null?void 0:p.role)==="DEMO",Vn=i.length>0&&!!V&&!Io,Gs=!!X&&(p==null?void 0:p.role)==="ADMIN_N2";return r.jsxs(r.Fragment,{children:[r.jsxs(hm,{$collapsed:Ze,"aria-label":"Painel inspetor do computador",children:[r.jsxs(mm,{children:[r.jsxs(G1,{children:[r.jsxs(q1,{children:[r.jsxs(gm,{children:["#",Q.id," · ",fm(Q.agent_version)]}),r.jsxs(xm,{$color:ft,$bgColor:ao,children:[r.jsx("span",{className:"dot"}),V1[Q.health_status]||Q.health_status]})]}),r.jsxs(K1,{children:[r.jsx(wo,{type:"button",onClick:te,title:"Focar câmera nesta estação","aria-label":"Focar câmera nesta estação",children:r.jsx(n1,{size:15})}),r.jsx(wo,{type:"button","data-desktop-only-tool":"true",onClick:()=>on(w=>!w),title:Ze?"Expandir painel":"Recolher painel","aria-label":Ze?"Expandir painel":"Recolher painel",children:Ze?r.jsx($c,{size:15}):r.jsx(dp,{size:15})}),ge&&!Io&&r.jsx(wo,{type:"button",$danger:!0,onClick:()=>gr(!0),title:"Remover equipamento do painel","aria-label":"Remover equipamento do painel",children:r.jsx(_i,{size:15})}),ye&&r.jsx(wo,{type:"button","data-drawer-close":"true",onClick:ye,title:"Fechar painel inspetor","aria-label":"Fechar painel inspetor",children:r.jsx($r,{size:16})})]})]}),r.jsxs("div",{children:[r.jsx(ym,{children:ce(Q.hostname)}),r.jsxs(bm,{children:[r.jsxs("span",{className:"loc-text",title:`${ce(Q.unit_name)} · ${ce(Q.sector_name)}`,children:[ce(Q.unit_name)," · ",ce(Q.sector_name)]}),!Ze&&(Vn||Gs)&&r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5,flexShrink:0},children:[Vn&&r.jsxs(vm,{type:"button",$open:Bn,onClick:()=>hn(w=>!w),"aria-expanded":Bn,title:"Mover estação para outra unidade ou setor",children:[r.jsx(Ac,{size:11}),r.jsx("span",{children:Bn?"Fechar":"Mover"})]}),Gs&&r.jsxs(vm,{type:"button","data-drawer-open-audit":"true",onClick:()=>X(Q),title:"Abrir trilha de auditoria filtrada nesta estação",children:[r.jsx(Rc,{size:11}),r.jsx("span",{children:"Auditoria"})]})]})]})]}),Bn&&Vn&&!Ze&&r.jsx(Y1,{"aria-label":"Selecionar nova unidade e setor da estação",value:`${Q.unit_id}:${Q.sector_id}`,onChange:gn,children:Tc(i,w=>w.name).map(w=>Tc(w.sectors||[],B=>B.name).map(B=>r.jsxs("option",{value:`${w.id}:${B.id}`,children:[ce(w.name)," — ",ce(B.name)]},`${w.id}:${B.id}`)))}),r.jsxs(Q1,{$bg:er.bg,$color:er.color,children:[r.jsxs("span",{className:"act-left",children:[r.jsx("span",{className:"act-dot"}),r.jsx("span",{className:"act-headline",children:er.headline})]}),r.jsxs("span",{className:"act-right",children:[er.alertIcon&&r.jsx(as,{size:12}),r.jsx("span",{children:er.badge})]})]})]}),!Ze&&r.jsxs(X1,{role:"tablist","aria-label":"Abas do inspetor de estação",children:[r.jsx(ec,{type:"button",role:"tab","aria-selected":rt==="DIAG",$active:rt==="DIAG",onClick:()=>At("DIAG"),children:r.jsx("span",{children:"Visão geral"})}),r.jsxs(ec,{type:"button",role:"tab","data-drawer-software-tab":"true","aria-selected":rt==="SOFTWARE",$active:rt==="SOFTWARE",onClick:()=>At("SOFTWARE"),children:[r.jsx("span",{children:"Programas"}),(()=>{const w=jt.loadedMachineId===Q.id?jt.items.length:Number(Q.software_count||0);return w>0?r.jsx("span",{className:"tab-count","data-drawer-software-badge":"true",children:w}):null})()]}),r.jsxs(ec,{type:"button",role:"tab","aria-selected":rt==="ACTIONS",$active:rt==="ACTIONS",onClick:()=>At("ACTIONS"),children:[r.jsx("span",{children:"Ações"}),r.jsx("span",{className:"tab-count",children:u.length})]}),$&&r.jsxs(ec,{type:"button",role:"tab","aria-selected":rt==="CHAT",$active:rt==="CHAT",$highlight:yr>0,"data-drawer-chat-tab":"true",onClick:()=>At("CHAT"),children:[r.jsx("span",{children:"Chat"}),yr>0&&r.jsx("span",{className:"tab-count","data-drawer-chat-badge":"true",children:yr})]})]}),r.jsxs(tb,{ref:rt==="CHAT"?no:null,children:[(Ze||rt==="DIAG")&&r.jsxs(r.Fragment,{children:[r.jsx(nb,{children:(()=>{const w=(L==null?void 0:L.cpu_warning_pct)??80,B=(L==null?void 0:L.cpu_critical_pct)??95,ee=(L==null?void 0:L.ram_warning_pct)??85,Re=(L==null?void 0:L.ram_critical_pct)??95,ne=(L==null?void 0:L.disk_warning_pct)??85,$e=(L==null?void 0:L.disk_critical_pct)??95,he=(L==null?void 0:L.temp_warning_c)??75,qe=(L==null?void 0:L.temp_critical_c)??85;return r.jsxs(r.Fragment,{children:[r.jsxs(tc,{$tone:Jl(Or,w,B),children:[r.jsx("span",{className:"m-lbl",children:"CPU"}),r.jsxs("span",{className:"m-val",children:[Or.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,Or)}%`,background:Zl(Or,w,B)}})})]}),r.jsxs(tc,{$tone:Jl(io,ee,Re),children:[r.jsx("span",{className:"m-lbl",children:"RAM"}),r.jsxs("span",{className:"m-val",children:[io.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,io)}%`,background:Zl(io,ee,Re,de.colors.brandPrimaryLight)}})})]}),r.jsxs(tc,{$tone:Jl(ut,ne,$e),children:[r.jsx("span",{className:"m-lbl",children:"Disco"}),r.jsxs("span",{className:"m-val",children:[ut.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,ut)}%`,background:Zl(ut,ne,$e,de.colors.status.OFFLINE)}})})]}),r.jsxs(tc,{$tone:cn>0?Jl(cn,he,qe):de.colors.textMuted,children:[r.jsx("span",{className:"m-lbl",children:"Temp."}),r.jsx("span",{className:"m-val",children:cn>0?`${cn.toFixed(0)}°C`:"N/D"}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${cn>0?Math.min(100,cn/95*100):0}%`,background:Zl(cn,he,qe,de.colors.brandPrimaryLight)}})})]})]})})()}),Fr&&r.jsxs(sb,{children:[r.jsx("strong",{children:"Equipamento desconectado."})," Último contato em"," ",Q.last_seen_at?new Date(Q.last_seen_at).toLocaleString("pt-BR"):"horário anterior","."]}),!Ze&&r.jsxs(r.Fragment,{children:[r.jsx(Eb,{telemetryHistory:Un}),r.jsxs(ob,{children:[r.jsxs(Xr,{children:[r.jsx("dt",{children:"Endereço IP"}),r.jsx("dd",{className:"mono",children:r.jsxs(zu,{type:"button",$copied:Tt==="ip",onClick:()=>so("ip",Q.ip_address),title:"Copiar endereço IPv4",children:[r.jsx("span",{children:Q.ip_address||"0.0.0.0"}),r.jsx("span",{className:"copy-ico",children:Tt==="ip"?r.jsx(pr,{size:13}):r.jsx(ji,{size:12})})]})})]}),r.jsxs(Xr,{children:[r.jsx("dt",{children:"Endereço MAC"}),r.jsx("dd",{className:"mono",children:Q.mac_address?r.jsxs(zu,{type:"button",$copied:Tt==="mac",onClick:()=>so("mac",Q.mac_address),title:"Copiar endereço MAC",children:[r.jsx("span",{children:Q.mac_address}),r.jsx("span",{className:"copy-ico",children:Tt==="mac"?r.jsx(pr,{size:13}):r.jsx(ji,{size:12})})]}):r.jsx("span",{style:{color:de.colors.textMuted},children:"Não informado"})})]}),r.jsxs(Xr,{children:[r.jsx("dt",{children:"Usuário logado"}),r.jsx("dd",{"data-drawer-logged-user":"true",children:Q.health_status==="OFFLINE"?r.jsx("span",{style:{color:de.colors.textMuted},children:"Offline"}):Q.logged_user?r.jsxs("span",{children:[r.jsx("strong",{className:"mono",children:Q.logged_user}),Q.logged_user_display&&Q.logged_user_display.toLowerCase()!==String(Q.logged_user).toLowerCase()&&r.jsxs("span",{style:{color:de.colors.textSecondary,fontWeight:400},children:[" ","· ",ce(Q.logged_user_display)]})]}):r.jsx("span",{style:{color:de.colors.textMuted},children:"Nenhum usuário ativo"})})]}),r.jsxs(Xr,{children:[r.jsx("dt",{children:"Spooler de impressão"}),r.jsxs("dd",{style:{color:Q.spooler_running?de.colors.status.NORMAL:de.colors.status.CRITICAL},children:[r.jsx(Zr,{size:13}),r.jsx("span",{children:Q.spooler_running?"Ativo":"Parado"})]})]}),r.jsxs(Xr,{children:[r.jsx("dt",{children:"Equipamento"}),r.jsxs("dd",{children:[ce(Q.manufacturer||"N/D")," ",ce(Q.model||"")]})]}),r.jsxs(Xr,{children:[r.jsx("dt",{children:"Serial"}),r.jsx("dd",{className:"mono",children:Q.serial_number?r.jsxs(zu,{type:"button",$copied:Tt==="serial",onClick:()=>so("serial",Q.serial_number),title:`Copiar serial (confiança ${Q.identity_confidence||"LOW"})`,children:[r.jsx("span",{children:Q.serial_number}),r.jsx("span",{style:{color:de.colors.textMuted,fontSize:"0.68rem"},children:Q.identity_confidence||"LOW"}),r.jsx("span",{className:"copy-ico",children:Tt==="serial"?r.jsx(pr,{size:13}):r.jsx(ji,{size:12})})]}):r.jsx("span",{style:{color:de.colors.textMuted},children:"Não informado"})})]}),r.jsxs(Xr,{children:[r.jsx("dt",{children:"Tipo"}),r.jsx("dd",{children:(p==null?void 0:p.role)==="ADMIN_N2"?r.jsx("select",{"data-drawer-chassis-select":"true",disabled:je,value:jc(Q),onChange:async w=>{const B=w.target.value;if(!(!e||!bt)){Pe(!0);try{await Ce.updateMachineChassisType(e,bt,B),Xe({type:"ok",text:`Tipo atualizado para ${um(B)} (mapa 3D e energia sincronizados).`})}catch(ee){Xe({type:"err",text:ee.message})}finally{Pe(!1)}}},style:{height:26,padding:"0 8px",borderRadius:5,border:`1px solid ${de.colors.borderStrong}`,background:de.colors.bgSurface,color:de.colors.textPrimary,fontSize:"0.75rem",fontWeight:600,cursor:"pointer"},children:z1.map(w=>r.jsx("option",{value:w.value,children:w.label},w.value))}):r.jsx("span",{children:um(Q)})})]}),r.jsxs(Xr,{children:[r.jsx("dt",{children:"Processador"}),r.jsx("dd",{children:ce(Q.cpu_model||Q.processor||"Não informado")})]}),r.jsxs(Xr,{children:[r.jsx("dt",{children:"Memória e disco"}),r.jsxs("dd",{className:"mono",children:[O1(Q)||8," GB ·"," ",Q.disk_total_gb||0," GB ",Q.disk_type||"N/D"]})]}),r.jsxs(Xr,{children:[r.jsx("dt",{children:"Sistema"}),r.jsx("dd",{children:ce(Q.os_version||"Windows")})]})]}),Te&&(()=>{var qe,gt,Ne,Pt;const w=Te.live_estimate||{},B=Te.installed_projection||{},ee=Te.period_summary||{},Re=Te.hardware_profile||{},ne=(p==null?void 0:p.role)==="ADMIN_N2",$e=Re.power_plan==="HIGH_PERFORMANCE"?"Alto Desempenho":Re.power_plan==="POWER_SAVER"?"Economia":Re.power_plan==="BALANCED"?"Equilibrado":"Padrão";async function he(Nt=!1){if(!(!e||!bt)){pe(!0);try{const xt=await Ce.updateMachineEnergyCalibration(e,bt,Nt?{custom_idle_watts:null,custom_active_watts:null}:{custom_idle_watts:g.idle!==""?Number(g.idle):null,custom_active_watts:g.active!==""?Number(g.active):null});xt!=null&&xt.detail&&T(xt.detail),I(!1),Xe({type:"ok",text:Nt?"Calibração manual removida — cálculo automático por hardware restaurado.":"Potência (W) calibrada com sucesso para esta estação."})}catch(xt){Xe({type:"err",text:xt.message})}finally{pe(!1)}}}return r.jsxs(wm,{"data-machine-energy-card":"true",style:{marginTop:10},children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[r.jsx(ko,{size:13}),r.jsx("span",{children:"Consumo de energia"})]}),r.jsx("span",{className:"ps-pill",style:{background:w.total_watts>0?"rgba(45,106,79,0.12)":"rgba(100,116,139,0.12)",color:w.total_watts>0?"#166534":"#475569",fontFamily:"monospace"},children:w.total_watts>0?`${Math.round(w.total_watts)} W agora`:"0 W (offline)"})]}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, minmax(0, 1fr))",gap:6},children:[r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Real (30d)"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem"},children:["R$ ",Number(ee.cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(ee.kwh||0).toFixed(2).replace(".",",")," kWh"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Projeção/mês"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:"#166534"},children:["R$ ",Number(B.cost_per_month_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:["R$ ",Number(B.cost_per_day_brl||0).toFixed(2).replace(".",","),"/dia"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Fora exped."}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:ee.after_hours_cost_brl>0?"#B45309":"#334155"},children:["R$ ",Number(ee.after_hours_cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(ee.after_hours_hours||0).toFixed(1).replace(".",","),"h"]})]})]}),r.jsxs("div",{className:"ps-counts",children:["CPU ",Math.round(((qe=w.breakdown)==null?void 0:qe.cpu_watts)||0),"W · Plataforma"," ",Math.round((((gt=w.breakdown)==null?void 0:gt.platform_watts)||0)+(((Ne=w.breakdown)==null?void 0:Ne.psu_loss_watts)||0)),"W · Monitor"," ",Math.round(((Pt=w.breakdown)==null?void 0:Pt.monitors_watts)||0),"W · Plano: ",r.jsx("strong",{children:$e})]}),Array.isArray(w.warnings)&&w.warnings.length>0&&r.jsx("div",{className:"ps-event",children:w.warnings[0]}),W&&ne?r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6,background:"#fff",padding:8,borderRadius:6,border:"1px solid rgba(30,36,32,0.1)"},children:[r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6},children:[r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Ocioso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 45",value:g.idle,onChange:Nt=>H(xt=>({...xt,idle:Nt.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]}),r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Em uso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 85",value:g.active,onChange:Nt=>H(xt=>({...xt,active:Nt.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]})]}),r.jsxs("div",{style:{display:"flex",gap:6,justifyContent:"flex-end"},children:[r.jsx("button",{type:"button",className:"ps-link",disabled:ue,onClick:()=>he(!0),children:"Restaurar auto"}),r.jsx("button",{type:"button",className:"ps-link",disabled:ue,onClick:()=>I(!1),children:"Cancelar"}),r.jsx("button",{type:"button",className:"ps-link",disabled:ue,style:{background:"#2D6A4F",color:"#fff",borderColor:"#2D6A4F"},onClick:()=>he(!1),children:ue?"Salvando...":"Salvar"})]})]}):r.jsxs("div",{className:"ps-foot",children:[r.jsxs("span",{children:[Te.city_name||"Ipojuca - PE"," · R$ ",Number(Te.effective_tariff_brl||1.125).toFixed(3).replace(".",","),"/kWh"]}),ne&&r.jsx("button",{type:"button",className:"ps-link",onClick:()=>I(!0),children:"Calibrar (W)"})]})]})})()]})]}),!Ze&&rt==="ACTIONS"&&(()=>{var Gt,qn,gs,kn,Ao,qt;const w=u.filter(at=>at.code!=="WAKE_ON_LAN"),B=pm.map(at=>({...at,items:w.filter(ht=>wa(ht).group===at.id)})).filter(at=>at.items.length>0&&(Ye==="ALL"||Ye===at.id)),ee=((Gt=ve==null?void 0:ve.sync)==null?void 0:Gt.status)||"NONE",Re=ee==="APPLIED"?{label:"Aplicado",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:ee==="PENDING"?{label:"Aguardando agente",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:ee==="ERROR"?{label:"Erro ao aplicar",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:{label:"Sem bloqueios",bg:"rgba(107,114,128,0.12)",color:"#4B5563"},ne=((qn=ve==null?void 0:ve.blocked_domains)==null?void 0:qn.length)||0,$e=((gs=ve==null?void 0:ve.blocked_apps)==null?void 0:gs.length)||0,he=((kn=ve==null?void 0:ve.allowed_domains)==null?void 0:kn.length)||0,qe=(p==null?void 0:p.role)==="ADMIN_N2"&&!!J,gt=(p==null?void 0:p.role)==="ADMIN_N2"||(p==null?void 0:p.role)==="TECH_N1",Ne=(ae==null?void 0:ae.active_session)||null,Pt=!!(ae!=null&&ae.can_connect),Nt=!!(ae!=null&&ae.config_enabled),xt=Ne?{label:"Sessão ativa",bg:"rgba(37,99,235,0.12)",color:"#1D4ED8"}:Nt?ae!=null&&ae.last_error?{label:"Atenção",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:Pt?{label:"Pronto · 1 clique",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:{label:"Configurando",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:{label:"Desativado",bg:"rgba(107,114,128,0.12)",color:"#4B5563"};return r.jsxs(r.Fragment,{children:[!ae&&it&&r.jsxs(Sm,{$active:!1,"data-machine-remote-card":"error",children:[r.jsxs("div",{className:"ra-top",children:[r.jsxs("span",{className:"ra-title",children:[r.jsx(va,{size:13}),r.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),r.jsx("span",{className:"ra-pill",style:{background:"rgba(200,30,30,0.12)",color:"#B91C1C"},children:"Indisponível"})]}),r.jsx("div",{className:"ra-error",children:it}),r.jsx("div",{className:"ra-actions",children:r.jsx("button",{type:"button",className:"ra-sec-btn",onClick:()=>Bt(),children:"Tentar novamente"})})]}),ae&&r.jsxs(Sm,{$active:!!Ne,"data-machine-remote-card":"true",children:[r.jsxs("div",{className:"ra-top",children:[r.jsxs("span",{className:"ra-title",children:[r.jsx(va,{size:13}),r.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),r.jsx("span",{className:"ra-pill","data-machine-remote-state":Ne?"ACTIVE":Nt?Pt?"READY":ae.last_error?"ERROR":"PENDING":"DISABLED",style:{background:xt.bg,color:xt.color},children:xt.label})]}),r.jsx("div",{className:"ra-meta",children:Pt?r.jsxs(r.Fragment,{children:[r.jsxs("span",{children:["ID:"," ",r.jsx("span",{className:"ra-id",children:nc(ae.rustdesk_id)}),ae.rustdesk_version?` · v${ae.rustdesk_version}`:""]}),r.jsx("span",{children:"Cofre AES-256-GCM"})]}):Nt?r.jsx("span",{children:"Aguardando agente v2.9.0+ concluir provisionamento desassistido na estação."}):r.jsx("span",{children:"Servidor RustDesk Self-Hosted ainda não está ativado nas Configurações."})}),ae.last_error&&r.jsx("div",{className:"ra-error",children:ce(ae.last_error)}),Ne&&r.jsxs("div",{style:{fontSize:"0.7rem",color:"#1D4ED8",fontWeight:600},children:["Em suporte por"," ",r.jsx("strong",{children:ce(Ne.user_name||"TI")}),Ne.reason?` · ${ce(Ne.reason)}`:""]}),r.jsx("div",{className:"ra-actions",children:gt?r.jsxs(r.Fragment,{children:[Pt?r.jsxs("button",{type:"button",className:"ra-connect-btn","data-drawer-remote-connect":"true",onClick:()=>xe({open:!0,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),children:[r.jsx(va,{size:13}),r.jsx("span",{children:"Acesso Remoto"})]}):me&&r.jsx("button",{type:"button",className:"ps-link",style:{border:"1px solid rgba(30,36,32,0.14)",background:"#fff",color:de.colors.brandPrimary,borderRadius:6,padding:"4px 9px",fontSize:"0.7rem",fontWeight:700,cursor:"pointer"},onClick:()=>me(),children:"Configurar Acesso Remoto"}),Ne&&r.jsxs("button",{type:"button",className:"ra-end-btn","data-drawer-remote-end":"true",disabled:le.ending,onClick:()=>zr(Ne.session_uuid),children:[r.jsx(ko,{size:12}),r.jsx("span",{children:le.ending?"Encerrando...":"Encerrar sessão"})]})]}):r.jsx("span",{style:{fontSize:"0.69rem",color:de.colors.textMuted},children:"Somente Suporte N1 / Admin N2 pode iniciar sessões remotas."})})]}),ve&&r.jsxs(wm,{"data-machine-policy-card":"true",children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[ne+$e>0?r.jsx(d1,{size:13}):r.jsx(Rc,{size:13}),r.jsx("span",{children:"Bloqueios nesta estação"})]}),r.jsx("span",{className:"ps-pill","data-machine-policy-sync":ee,style:{background:Re.bg,color:Re.color},children:Re.label})]}),r.jsx("div",{className:"ps-counts",children:ne+$e>0?r.jsxs(r.Fragment,{children:[r.jsx("strong",{children:ne})," ",ne===1?"site bloqueado":"sites bloqueados"," ·"," ",r.jsx("strong",{children:$e})," ",$e===1?"programa bloqueado":"programas bloqueados",he>0?` · ${he} exceção(ões)`:""]}):"Nenhuma restrição ativa para esta estação."}),ee==="ERROR"&&((Ao=ve.sync)==null?void 0:Ao.last_error)&&r.jsx("div",{className:"ps-error",children:ce(ve.sync.last_error)}),((qt=ve.sync)==null?void 0:qt.last_blocked_event)&&r.jsxs("div",{className:"ps-event",children:["Último bloqueio: ",ce(ve.sync.last_blocked_event)]}),r.jsxs("div",{className:"ps-foot",children:[r.jsx("span",{children:(ve.matched_policies||[]).length>0?`Regras: ${ve.matched_policies.map(at=>ce(at.name)).slice(0,2).join(", ")}${ve.matched_policies.length>2?"…":""}`:"Herança: Global → Unidade → Setor → Estação"}),qe&&r.jsx("button",{type:"button",className:"ps-link","data-drawer-manage-policies":"true",onClick:()=>J(Q),children:"Gerenciar bloqueios"})]})]}),r.jsxs(db,{children:[r.jsx("span",{children:"Catálogo homologado"}),r.jsx("span",{className:"lead-meta",children:"HMAC-SHA256"})]}),r.jsxs(ub,{role:"group","aria-label":"Filtrar ações por categoria",children:[r.jsxs(jm,{type:"button",$active:Ye==="ALL",onClick:()=>_t("ALL"),children:["Todas (",w.length,")"]}),pm.map(at=>r.jsx(jm,{type:"button",$active:Ye===at.id,onClick:()=>_t(at.id),children:at.id==="SYSTEM"?"Sistema":at.label},at.id))]}),B.map(at=>r.jsxs(pb,{children:[r.jsxs(fb,{children:[r.jsx("span",{children:at.label}),r.jsx("span",{className:"grp-count",children:at.items.length})]}),r.jsx(hb,{children:at.items.map(ht=>{const un=ht.permittedForCurrentUser,Br=A===ht.code,Hr=wa(ht),Ur=Hr.Icon,lt=ht.riskLevel==="MEDIUM"||ht.riskLevel==="HIGH";return r.jsxs(mb,{type:"button",$risk:ht.riskLevel,disabled:!un||Br,onClick:()=>co(ht),title:ce(ht.description),children:[r.jsx("span",{className:"act-ico",children:r.jsx(Ur,{size:15})}),r.jsxs("span",{className:"act-copy",children:[r.jsx("span",{className:"act-title",children:Hr.label}),r.jsx("span",{className:"act-sub",children:Hr.subtitle})]}),r.jsx("span",{className:"act-trail",children:un?Br?r.jsxs("span",{className:"act-busy",children:[r.jsx("i",{}),"Enviando"]}):r.jsxs(r.Fragment,{children:[lt&&r.jsx("span",{className:"act-risk-pill",children:iy[ht.riskLevel]||ht.riskLevel}),r.jsx("span",{className:"act-chev",children:r.jsx(dp,{size:14})})]}):r.jsx("span",{className:"act-locked",children:"Restrito"})})]},ht.code)})})]},at.id))]})})(),!Ze&&rt==="CHAT"&&$&&r.jsx(xb,{children:l.length===0?r.jsxs(Sa,{children:[r.jsx("strong",{children:"Nenhuma mensagem nesta estação"}),"Envie uma mensagem abaixo para abrir o chat diretamente na tela do usuário logado."]}):l.slice(-40).map(w=>{const B=w.direction==="SERVER_TO_CLIENT",ee=w.created_at?new Date(w.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"";return r.jsx(yb,{$fromTi:B,children:r.jsxs(bb,{$fromTi:B,children:[r.jsxs("div",{className:"cb-head",children:[r.jsx("span",{className:"cb-sender",children:ce(w.sender)}),ee&&r.jsx("span",{className:"cb-time",children:ee})]}),r.jsx("div",{children:ce(w.message)}),B&&r.jsx("div",{style:{marginTop:4,display:"inline-flex",alignItems:"center",gap:4,fontSize:"0.64rem",opacity:.82},children:Number(w.delivered_to_agent)?r.jsxs(r.Fragment,{children:[r.jsx(f1,{size:11}),r.jsx("span",{children:"Entregue no PC"})]}):r.jsxs(r.Fragment,{children:[r.jsx(ls,{size:10}),r.jsx("span",{children:"Na fila do agente"})]})})]})},w.id)})}),!Ze&&rt==="SOFTWARE"&&(()=>{const w=jt.loadedMachineId===Q.id?jt.items:[],B=w.filter(he=>he.install_scope!=="USER").length,ee=w.filter(he=>he.install_scope==="USER").length,Re=sn.trim().toLowerCase(),ne=w.filter(he=>Ot==="MACHINE"&&he.install_scope==="USER"||Ot==="USER"&&he.install_scope!=="USER"?!1:Re?`${he.software_name||""} ${he.publisher||""} ${he.version||""}`.toLowerCase().includes(Re):!0).slice().sort((he,qe)=>ce(he.software_name||"").localeCompare(ce(qe.software_name||""),"pt-BR",{numeric:!0,sensitivity:"base"})),$e=(()=>{const he=jt.updatedAt||Q.software_updated_at;if(!he)return null;const qe=new Date(he);return Number.isNaN(qe.getTime())?null:qe.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})})();return r.jsxs("div",{"data-drawer-software-panel":"true",children:[r.jsxs(J1,{children:[r.jsxs("div",{className:"sw-search",children:[r.jsx(Fa,{size:13}),r.jsx("input",{type:"text","data-drawer-software-search":"true","aria-label":"Filtrar programas instalados na estação",placeholder:"Buscar programa, fabricante ou versão...",value:sn,onChange:he=>Lt(he.target.value)}),sn&&r.jsx("button",{type:"button",className:"sw-clear","aria-label":"Limpar busca de programas",onClick:()=>Lt(""),children:r.jsx($r,{size:12})})]}),r.jsxs("div",{className:"sw-chips-row",children:[r.jsxs("div",{className:"sw-chips",children:[r.jsxs(Pu,{type:"button","data-software-scope":"ALL",$active:Ot==="ALL",onClick:()=>Xn("ALL"),children:["Todos (",w.length,")"]}),r.jsxs(Pu,{type:"button","data-software-scope":"MACHINE",$active:Ot==="MACHINE",onClick:()=>Xn("MACHINE"),children:["Sistema (",B,")"]}),r.jsxs(Pu,{type:"button","data-software-scope":"USER",$active:Ot==="USER",onClick:()=>Xn("USER"),children:["Usuário (",ee,")"]})]}),$e&&r.jsx("span",{className:"sw-meta",children:$e})]})]}),jt.loading?r.jsx(Sa,{children:"Carregando lista de programas instalados..."}):jt.error?r.jsx(Sa,{children:jt.error}):w.length===0?r.jsx(Sa,{children:r.jsx("div",{children:"Esta estação ainda não enviou a lista de softwares instalados (ou está aguardando a atualização automática para o agente v2.15.0)."})}):ne.length===0?r.jsx(Sa,{children:"Nenhum programa encontrado para o filtro informado."}):r.jsx(Z1,{children:ne.map((he,qe)=>{const gt=Number(he.size_kb)>0?`${(Number(he.size_kb)/1024).toFixed(Number(he.size_kb)>=10240?0:1)} MB`:null,Ne=he.install_date&&/^\d{4}-\d{2}-\d{2}$/.test(he.install_date)?`${he.install_date.slice(8,10)}/${he.install_date.slice(5,7)}/${he.install_date.slice(0,4)}`:he.install_date||null,Pt=he.install_scope==="USER";return r.jsxs(eb,{"data-drawer-software-item":"true",children:[r.jsxs("div",{className:"sw-top",children:[r.jsx("span",{className:"sw-name",children:ce(he.software_name)}),he.version&&r.jsxs("span",{className:"sw-ver",title:`Versão ${he.version}`,children:["v",ce(he.version)]})]}),r.jsxs("div",{className:"sw-sub",children:[r.jsx("span",{className:"sw-pub",title:ce(he.publisher||""),children:ce(he.publisher||"Fabricante não informado")}),r.jsxs("span",{className:"sw-tags",children:[gt&&r.jsx("span",{children:gt}),Ne&&r.jsx("span",{children:Ne}),r.jsx("span",{className:`sw-scope-pill ${Pt?"user":"machine"}`,children:Pt?"Usuário":"Sistema"})]})]})]},he.id||`${he.software_name}-${he.version}-${qe}`)})})]})})()]}),!Ze&&(rt==="DIAG"||rt==="SOFTWARE")&&!hs&&!!K&&r.jsx(Mu,{children:r.jsxs(ib,{type:"button",onClick:Eo,disabled:He,children:[r.jsx(Ic,{size:14}),r.jsx("span",{children:He?"Sincronizando com o agente...":rt==="SOFTWARE"?"Sincronizar lista de programas":"Atualizar telemetria agora"})]})}),!Ze&&rt==="ACTIONS"&&(()=>{const w=ps[0]||null,B=U||(w?{taskId:w.task_id,taskCode:w.task_code,title:wa({code:w.task_code,title:w.task_code}).label,status:w.status||"COMPLETED",summary:ce(w.output_summary||"Execução registrada no histórico."),timestamp:new Date(w.completed_at||w.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),taskRef:u.find(ne=>ne.code===w.task_code)||null}:null),ee=B?km(B.status):null,Re=B&&(B.status==="RUNNING"||B.status==="DISPATCHED"||B.status==="PENDING");return r.jsx(Mu,{children:r.jsxs(gb,{$tone:ee?ee.color:de.colors.textMuted,$pulsing:!!Re,children:[r.jsxs("div",{className:"le-left",children:[r.jsx("span",{className:"le-dot"}),r.jsxs("div",{className:"le-text",children:[r.jsx("span",{className:"le-title",children:B?`Última ação: ${B.title}`:"Pronto para executar ações"}),r.jsx("span",{className:"le-meta",children:B?`${ee.label} · ${B.timestamp}`:"Clique em uma ação acima para enviar ao agente"})]})]}),B&&r.jsx("button",{type:"button",className:"le-btn",onClick:()=>Vt(B),children:"Ver retorno"})]})})})(),!Ze&&rt==="CHAT"&&$&&r.jsx(Mu,{children:Io?r.jsx("div",{style:{fontSize:"0.74rem",color:de.colors.textSecondary},children:"Modo somente leitura: apenas Suporte N1 ou Admin N2 pode enviar mensagens."}):r.jsxs(vb,{onSubmit:Co,children:[r.jsx("input",{type:"text","aria-label":"Mensagem para o operador do computador",placeholder:"Escrever mensagem para a estação...",value:Rt,onChange:w=>pt(w.target.value)}),r.jsxs("button",{type:"submit",disabled:Dt||!Rt.trim(),children:[r.jsx(o1,{size:13}),r.jsx("span",{children:"Enviar"})]})]})})]}),(et==null?void 0:et.open)&&r.jsx(ja,{onClick:()=>Y(null),children:r.jsxs(Na,{onClick:w=>w.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Instalar impressora homologada",children:[r.jsxs(ka,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(_a,{$tone:"brand",children:r.jsx(Zr,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Instalar impressora homologada"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:ce(Q.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:Q.ip_address})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(wo,{type:"button",onClick:()=>Y(null),"aria-label":"Fechar",children:r.jsx($r,{size:15})})})]}),et.loading&&r.jsxs(Nm,{$tone:"warning",children:[r.jsx("span",{className:"on-ico",children:r.jsx(ls,{size:15})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:"Buscando impressoras na sub-rede"}),r.jsx("span",{className:"on-msg",children:"Consultando o catálogo homologado e a descoberta de rede da estação..."})]})]}),et.error&&r.jsx(rs,{$tone:"danger",children:et.error}),!et.loading&&et.printers.length>0&&r.jsx(Nb,{children:et.printers.map(w=>{const B=w.id===et.selectedId;return r.jsxs(kb,{$selected:B,$source:w.source,children:[r.jsx("input",{type:"radio",name:"approved_printer",checked:B,onChange:()=>Y(ee=>ee&&{...ee,selectedId:w.id})}),r.jsxs("span",{className:"pr-left",children:[r.jsx("span",{className:"pr-ico",children:r.jsx(Zr,{size:15})}),r.jsxs("span",{className:"pr-info",children:[r.jsxs("span",{className:"pr-name",children:[r.jsx("span",{children:w.name}),r.jsx("span",{className:"pr-tag",children:w.source==="NETWORK"?"Rede":w.source==="INSTALLED"?"Instalada":"Homologada"})]}),r.jsxs("span",{className:"pr-ip",children:[w.ip_address,w.model?` · ${w.model}`:""]})]})]}),r.jsx("span",{className:"pr-check",children:B&&r.jsx(pr,{size:11,strokeWidth:2.4})})]},w.id)})}),r.jsxs(xi,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:de.colors.textMuted},children:"Risco Alto · Admin N2"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx($n,{type:"button",onClick:()=>Y(null),children:"Cancelar"}),r.jsx($n,{type:"button",$variant:"primary",disabled:!et.selectedId,onClick:$o,children:"Instalar impressora"})]})]})]})}),Ve.open&&(()=>{var ne;const w=((ne=Ve.task)==null?void 0:ne.code)==="SHUTDOWN_WORKSTATION",B=jc(Q)==="SERVER",ee=Q.health_status!=="OFFLINE"&&!!Q.logged_user&&Number(Q.idle_seconds??999)<180,Re=()=>mt({open:!1,task:null,reason:"",delaySeconds:60,hostVerify:"",error:""});return r.jsx(ja,{onClick:Re,children:r.jsxs(Na,{onClick:$e=>$e.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":w?"Confirmar desligamento da estação":"Confirmar reinicialização da estação","data-power-confirm-modal":"true",children:[r.jsxs(ka,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(_a,{$tone:"danger",children:r.jsx(ko,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:w?"Desligar estação de trabalho":"Reiniciar estação de trabalho"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Ação de alto impacto · Admin N2"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Auditada"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(wo,{type:"button",onClick:Re,"aria-label":"Fechar",children:r.jsx($r,{size:15})})})]}),r.jsxs(Ou,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:ce(Q.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:Q.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Aviso na tela"}),r.jsx("span",{className:"ts-v",children:w?`${Ve.delaySeconds} segundos`:"30 segundos"})]})]}),ee&&r.jsxs(rs,{$tone:"warning","data-power-active-user-alert":"true",children:[r.jsx("strong",{children:"Atenção — estação em uso agora:"})," o usuário"," ",r.jsx("span",{className:"mono",children:Q.logged_user})," está trabalhando neste momento. Salve qualquer atendimento antes de continuar."]}),B&&w&&r.jsxs(rs,{$tone:"warning",style:{borderColor:"#C81E1E",color:"#991B1B",background:"rgba(200,30,30,0.08)"},children:[r.jsx("strong",{children:"Proteção de Servidor ativa:"})," esta máquina está classificada como"," ",r.jsx("strong",{children:"Servidor"}),". Confirme digitando o hostname abaixo antes de desligar."]}),w?r.jsxs("div",{style:{display:"grid",gap:10},children:[r.jsxs("label",{style:{display:"grid",gap:4,fontSize:"0.75rem",fontWeight:600,color:de.colors.textSecondary},children:["Contagem regressiva na tela do Windows",r.jsxs("select",{"data-power-delay-select":"true",value:Ve.delaySeconds,onChange:$e=>mt(he=>({...he,delaySeconds:Number($e.target.value),error:""})),style:{height:34,padding:"0 10px",borderRadius:6,border:`1px solid ${de.colors.borderStrong}`,fontSize:"0.8rem"},children:[r.jsx("option",{value:30,children:"30 segundos"}),r.jsx("option",{value:60,children:"60 segundos (recomendado)"}),r.jsx("option",{value:120,children:"120 segundos (2 minutos)"})]})]}),r.jsxs("label",{style:{display:"grid",gap:4,fontSize:"0.75rem",fontWeight:600,color:de.colors.textSecondary},children:["Motivo do desligamento (obrigatório para auditoria)",r.jsx("input",{type:"text","data-power-reason-input":"true",placeholder:"Ex.: Manutenção preventiva, fim do expediente...",value:Ve.reason,onChange:$e=>mt(he=>({...he,reason:$e.target.value,error:""})),style:{height:34,padding:"0 10px",borderRadius:6,border:`1px solid ${de.colors.borderStrong}`,fontSize:"0.8rem"}})]}),B&&r.jsxs("label",{style:{display:"grid",gap:4,fontSize:"0.75rem",fontWeight:600,color:"#991B1B"},children:['Confirme digitando "',Q.hostname,'"',r.jsx("input",{type:"text","data-power-server-confirm":"true",placeholder:Q.hostname,value:Ve.hostVerify,onChange:$e=>mt(he=>({...he,hostVerify:$e.target.value,error:""})),style:{height:34,padding:"0 10px",borderRadius:6,border:"1px solid rgba(200,30,30,0.45)",fontSize:"0.8rem"}})]}),Ve.error&&r.jsx("div",{style:{fontSize:"0.75rem",fontWeight:600,color:"#C81E1E"},children:Ve.error})]}):r.jsx(rs,{$tone:"warning",children:"O Windows exibirá um aviso de 30 segundos para que o operador salve os documentos abertos antes da reinicialização. A ordem será registrada na auditoria."}),r.jsxs(xi,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:de.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx($n,{type:"button",onClick:Re,children:"Cancelar"}),r.jsxs($n,{type:"button",$variant:"danger","data-power-confirm-btn":"true",onClick:nr,children:[r.jsx(ko,{size:13}),r.jsx("span",{children:w?"Confirmar desligamento":"Confirmar reinício"})]})]})]})]})})})(),Ue&&(()=>{const B=wa({code:Ue.taskCode,title:Ue.title}).Icon,ee=km(Ue.status),Re=_b(Ue.summary),ne=Ue.status==="RUNNING"||Ue.status==="DISPATCHED"||Ue.status==="PENDING",$e=Ue.status==="FAILED"||Ue.status==="EXPIRED",he=$e?"error":ne?"active":"done",qe=$e?"error":ne?"pending":"done";return r.jsx(ja,{onClick:an,children:r.jsxs(Na,{onClick:gt=>gt.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":`Execução da ação ${Ue.title}`,children:[r.jsxs(ka,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(_a,{$tone:ee.tone==="danger"?"danger":ee.tone==="warning"?"warning":"brand",children:r.jsx(B,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:Ue.title}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:ce(Q.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:Q.ip_address}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:Ue.timestamp})]})]})]}),r.jsxs("div",{className:"mh-right",children:[r.jsxs(xm,{$color:ee.color,$bgColor:ee.bg,children:[r.jsx("span",{className:"dot"}),ee.label]}),r.jsx(wo,{type:"button",onClick:an,"aria-label":"Fechar",children:r.jsx($r,{size:15})})]})]}),r.jsxs(wb,{"aria-label":"Etapas da execução remota",children:[r.jsxs(Lu,{$state:"done",children:[r.jsx("span",{className:"st-mark",children:r.jsx(pr,{size:10,strokeWidth:2.5})}),r.jsx("span",{className:"st-lbl",children:"Assinada (HMAC)"})]}),r.jsxs(Lu,{$state:he,children:[r.jsx("span",{className:"st-mark",children:he==="done"?r.jsx(pr,{size:10,strokeWidth:2.5}):he==="error"?"!":"2"}),r.jsx("span",{className:"st-lbl",children:he==="active"?"Na fila do agente":"Enviada ao agente"})]}),r.jsxs(Lu,{$state:qe,children:[r.jsx("span",{className:"st-mark",children:qe==="done"?r.jsx(pr,{size:10,strokeWidth:2.5}):qe==="error"?"!":"3"}),r.jsx("span",{className:"st-lbl",children:qe==="error"?"Falha / TTL":"Retorno recebido"})]})]}),Re.structured?r.jsx(Sb,{children:Re.items.map((gt,Ne)=>r.jsxs(jb,{children:[r.jsx("dt",{children:gt.label}),r.jsx("dd",{children:gt.value})]},Ne))}):r.jsxs(Nm,{$tone:ee.tone==="danger"?"danger":ee.tone==="warning"?"warning":"brand",children:[r.jsx("span",{className:"on-ico",children:$e?r.jsx(as,{size:16}):ne?r.jsx(ls,{size:16}):r.jsx(pr,{size:16})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:ee.lead}),r.jsx("span",{className:"on-msg",children:Re.message})]})]}),r.jsxs(xi,{children:[r.jsx("div",{className:"mf-left",children:r.jsxs($n,{type:"button",$variant:"ghost",$copied:Tt==="report",onClick:()=>so("report",Re.message),title:"Copiar saída completa da tarefa",children:[Tt==="report"?r.jsx(pr,{size:13}):r.jsx(ji,{size:13}),r.jsx("span",{children:Tt==="report"?"Copiado":"Copiar resultado"})]})}),r.jsxs("div",{className:"mf-right",children:[Ue.taskRef&&!ne&&r.jsxs($n,{type:"button",onClick:()=>An(Ue.taskRef,Ue.paramsRef||{}),children:[r.jsx(Ic,{size:13}),r.jsx("span",{children:"Executar novamente"})]}),r.jsx($n,{type:"button",$variant:"primary",onClick:an,children:"Fechar"})]})]})]})})})(),to&&r.jsx(ja,{onClick:()=>gr(!1),children:r.jsxs(Na,{onClick:w=>w.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar remoção de equipamento",children:[r.jsxs(ka,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(_a,{$tone:"warning",children:r.jsx(_i,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Remover estação do painel"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Remoção reversível"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Movida para Inventário → Revogados"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(wo,{type:"button",onClick:()=>gr(!1),"aria-label":"Fechar",children:r.jsx($r,{size:15})})})]}),r.jsxs(Ou,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:ce(Q.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:Q.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Setor"}),r.jsx("span",{className:"ts-v",children:ce(Q.sector_name||"N/D")})]})]}),r.jsxs(rs,{$tone:"warning",children:["Esta estação sairá do Mapa 3D e do Painel Rede, mas permanecerá salva em"," ",r.jsx("strong",{children:"Inventário → Computadores → Revogados"}),". Um Admin N2 poderá reativá-la a qualquer momento ou excluí-la definitivamente."]}),r.jsxs(xi,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:de.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx($n,{type:"button",onClick:()=>gr(!1),children:"Cancelar"}),r.jsx($n,{type:"button",$variant:"danger","data-drawer-confirm-remove":"true",onClick:async()=>{gr(!1),ge&&await ge(Q.id)},children:"Mover para Revogados"})]})]})]})}),le.open&&r.jsx(ja,{onClick:()=>!le.busy&&!le.ending&&xe(w=>({...w,open:!1})),children:r.jsxs(Na,{onClick:w=>w.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Acesso remoto desassistido","data-remote-session-modal":"true",children:[r.jsxs(ka,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(_a,{$tone:"brand",children:r.jsx(va,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:le.step==="ACTIVE"?"Sessão remota iniciada (Auditada)":"Iniciar acesso remoto (1 clique)"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:ce(Q.hostname)}),r.jsx("span",{children:"·"}),r.jsxs("span",{className:"m-mono",children:["ID ",nc(((Gn=le.connection)==null?void 0:Gn.rustdesk_id)||(ae==null?void 0:ae.rustdesk_id))]})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(wo,{type:"button",onClick:()=>xe(w=>({...w,open:!1})),"aria-label":"Fechar",children:r.jsx($r,{size:15})})})]}),le.error&&r.jsx(rs,{$tone:"danger",children:le.error}),le.step==="CONFIRM"?(()=>{const w=_m(ae),B=le.reason.trim().length,ee=Math.max(0,5-B),Re=!w||B>=5,ne=!!(le.error&&w&&B<5);return r.jsxs("form",{noValidate:!0,onSubmit:oo,style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsxs(Ou,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:ce(Q.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"RustDesk ID"}),r.jsx("span",{className:"ts-v",children:nc(ae==null?void 0:ae.rustdesk_id)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Servidor"}),r.jsx("span",{className:"ts-v",children:(ae==null?void 0:ae.server_host)||"Self-Hosted"})]})]}),r.jsxs(ab,{$ok:Re,$invalid:ne,children:[r.jsxs("div",{className:"rf-head",children:[r.jsx("label",{htmlFor:"remote-session-reason",children:w?"Motivo ou nº do chamado * (obrigatório)":"Motivo ou nº do chamado (opcional — registrado na auditoria)"}),w&&r.jsx("span",{className:"rf-status","data-remote-reason-status":"true",children:Re?"✓ Pronto para conectar":`Faltam ${ee} caractere${ee===1?"":"s"}`})]}),r.jsx("input",{ref:Pr,id:"remote-session-reason",type:"text",maxLength:255,"aria-required":w,"aria-invalid":ne,placeholder:"Ex.: Chamado #4412 — Configuração de impressora na recepção",value:le.reason,onChange:$e=>xe(he=>({...he,reason:$e.target.value,error:""}))}),r.jsxs("div",{className:"rf-chips",role:"group","aria-label":"Atalhos rápidos de motivo",children:[r.jsx("span",{className:"rf-chips-label",children:"Atalhos:"}),Cb.map($e=>r.jsx("button",{type:"button",className:"rf-chip","data-remote-reason-chip":$e,"data-active":le.reason.trim()===$e?"true":"false",onClick:()=>{var he;xe(qe=>({...qe,reason:$e,error:""}));try{(he=Pr.current)==null||he.focus()}catch{}},children:$e},$e))]})]}),r.jsx(rs,{$tone:"brand",children:"Conexão direta sem pedir código ao usuário. Por transparência LGPD, um aviso discreto será exibido na bandeja da estação informando o suporte da TI."}),r.jsxs(xi,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:de.colors.textMuted},children:"Cofre AES-256-GCM · Rotação automática pós-sessão"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx($n,{type:"button",disabled:le.busy,onClick:()=>xe($e=>({...$e,open:!1})),children:"Cancelar"}),r.jsx($n,{type:"submit",$variant:"primary",disabled:le.busy,"data-remote-confirm-connect":"true",children:le.busy?"Abrindo sessão...":"Conectar agora"})]})]})]})})():r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsx(rs,{$tone:"ok",children:"Sessão auditada registrada e aviso LGPD enviado à estação. Clique abaixo para abrir o RustDesk diretamente (ou copie a senha individual se abrir manualmente)."}),r.jsxs(cb,{children:[r.jsxs("a",{className:"ra-launch-primary",href:((ms=le.connection)==null?void 0:ms.launch_uri)||"#","data-remote-launch-uri":((uo=le.connection)==null?void 0:uo.launch_uri)||"",children:[r.jsx(va,{size:14}),r.jsx("span",{children:"Abrir 1 clique (pulso-remote://)"})]}),r.jsx("a",{className:"ra-launch-secondary",href:((Sn=le.connection)==null?void 0:Sn.fallback_uri)||"#",children:r.jsx("span",{children:"Abrir rustdesk://"})})]}),r.jsxs(lb,{children:[r.jsxs("div",{className:"rc-row",children:[r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"ID da estação"}),r.jsx("div",{className:"rc-v",children:nc((Tn=le.connection)==null?void 0:Tn.rustdesk_id)})]}),r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"Servidor institucional"}),r.jsx("div",{className:"rc-v",children:((jn=le.connection)==null?void 0:jn.server_host)||"—"})]})]}),r.jsxs("div",{className:"rc-row",style:{paddingTop:8,borderTop:"1px solid rgba(30,36,32,0.08)"},children:[r.jsxs("div",{children:[r.jsxs("div",{className:"rc-k",children:[r.jsx(c1,{size:11,style:{verticalAlign:"-1px",marginRight:4}}),"Senha individual da estação (uso único — rotaciona ao encerrar)"]}),r.jsx("div",{className:"rc-v","data-remote-session-password":"true",children:le.showPassword?((Nn=le.connection)==null?void 0:Nn.session_password)||"—":"••••••••••••••••••••"})]}),r.jsxs("div",{className:"rc-btns",children:[r.jsxs($n,{type:"button",onClick:()=>xe(w=>({...w,showPassword:!w.showPassword})),children:[le.showPassword?r.jsx(Lg,{size:13}):r.jsx(zg,{size:13}),r.jsx("span",{children:le.showPassword?"Ocultar":"Mostrar"})]}),r.jsxs($n,{type:"button",$copied:le.copiedPass,onClick:()=>{var w,B;(w=le.connection)!=null&&w.session_password&&((B=navigator.clipboard)==null||B.writeText(le.connection.session_password).catch(()=>{}),xe(ee=>({...ee,copiedPass:!0})),setTimeout(()=>xe(ee=>({...ee,copiedPass:!1})),1800))},children:[le.copiedPass?r.jsx(pr,{size:13}):r.jsx(ji,{size:13}),r.jsx("span",{children:le.copiedPass?"Copiada":"Copiar senha"})]})]})]})]}),r.jsxs(xi,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:de.colors.textMuted},children:"Encerre ao finalizar para rotacionar a senha."})}),r.jsxs("div",{className:"mf-right",children:[r.jsx($n,{type:"button",disabled:le.ending,onClick:()=>xe(w=>({...w,open:!1})),children:"Manter aberta"}),r.jsxs($n,{type:"button",$variant:"danger",disabled:le.ending,"data-remote-end-session":"true",onClick:()=>{var w;return zr((w=le.session)==null?void 0:w.session_uuid)},children:[r.jsx(ko,{size:13}),r.jsx("span",{children:le.ending?"Encerrando...":"Encerrar e rotacionar"})]})]})]})]})]})})]})}const Em={PRINTER:{label:"Impressora",short:"Impressora",color:"#2D6A4F"},SWITCH:{label:"Switch",short:"Switch",color:"#1D4ED8"},ROUTER:{label:"Roteador",short:"Roteador",color:"#0F766E"},ACCESS_POINT:{label:"Access Point",short:"Wi-Fi AP",color:"#6D28D9"},UPS:{label:"Nobreak (UPS)",short:"Nobreak",color:"#B45309"},OTHER:{label:"Ativo de Rede",short:"Outro",color:"#475569"}},Cm={ONLINE:{label:"Online",bg:"rgba(31, 122, 84, 0.12)",fg:"#166534",dot:"#1F7A54"},WARNING:{label:"Atenção",bg:"rgba(217, 119, 6, 0.14)",fg:"#92400E",dot:"#D97706"},CRITICAL:{label:"Crítico",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},OFFLINE:{label:"Offline",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},UNKNOWN:{label:"Aguardando",bg:"rgba(100, 116, 139, 0.12)",fg:"#475569",dot:"#64748B"}},$m={black:"#1F2937",cyan:"#0284C7",magenta:"#BE185D",yellow:"#CA8A04",drum:"#64748B"};function Ib(e,o=15){switch(e){case"PRINTER":return r.jsx(Zr,{size:o});case"SWITCH":return r.jsx(Rp,{size:o});case"ROUTER":case"ACCESS_POINT":return r.jsx(Og,{size:o});case"UPS":return r.jsx(ko,{size:o});default:return r.jsx(Ei,{size:o})}}function Rb(e){if(e==null||Number.isNaN(Number(e)))return"—";const o=Math.max(0,Math.floor(Number(e))),i=Math.floor(o/86400),l=Math.floor(o%86400/3600),u=Math.floor(o%3600/60);return i>0?`${i}d ${l}h`:l>0?`${l}h ${u}m`:`${u}m`}const Ab=N.div`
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
`,Pb=N.div`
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
`,Mb=N.button`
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
`,zb=N.div`
  flex: 1;
  overflow-y: auto;
  padding: 16px 20px 26px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Im=N.span`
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
`,Lb=N.button`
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
`,So=N.section`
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
`,Rm=N.div`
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
`,Dn=N.button`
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
`,rc=N.div`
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
`,Am=N.div`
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
`,Wb=Us`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,Vb=Us`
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
`,Xb=N.table`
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
`,Jb=N.div`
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
`,Zb=N.div`
  position: fixed;
  inset: 0;
  z-index: 120;
  background: rgba(16, 22, 19, 0.42);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`,ev=N.div`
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
`;function tv({token:e,deviceId:o,currentUser:i,syncNonce:l=0,onClose:u,onEditDevice:p,onDeletedDevice:m,onUpdatedDevice:v,onOpenUnitInMap:S,onOpenProbeMachine:G}){var pt,Dt,Ke,Ge,Xe,Ue,Vt;const[P,L]=y.useState(null),[J,me]=y.useState(30),[X,Z]=y.useState(!1),[M,K]=y.useState(!0),[k,$]=y.useState(!1),[q,V]=y.useState(!1),[ge,te]=y.useState(null),[ye,A]=y.useState(null),We=y.useRef(J);We.current=J;const ve=y.useRef(0),Le=(i==null?void 0:i.role)==="TECH_N1"||(i==null?void 0:i.role)==="ADMIN_N2",ae=(i==null?void 0:i.role)==="ADMIN_N2",Oe=y.useCallback(async()=>{if(!(!e||!o))try{const U=await Ce.getNetworkDeviceDetail(e,o,We.current);L(U)}catch(U){te({tone:"danger",text:U.message||"Falha ao carregar ativo de rede."})}finally{K(!1)}},[e,o]);y.useEffect(()=>{K(!0),Z(!1),te(null),Oe()},[Oe,l]);const it=y.useCallback(async U=>{if(!e||!o||U===J)return;me(U),Z(!0);const De=++ve.current;try{const Ye=await Ce.getNetworkDevicePrintAudit(e,o,U);if(ve.current!==De)return;Ye!=null&&Ye.print_audit&&L(_t=>_t&&{..._t,print_audit:Ye.print_audit})}catch(Ye){ve.current===De&&te({tone:"danger",text:Ye.message||"Falha ao atualizar período de impressões."})}finally{ve.current===De&&Z(!1)}},[e,o,J]);if(!o)return null;const F=(P==null?void 0:P.device)||null,Te=(P==null?void 0:P.snapshots)||[],T=(P==null?void 0:P.alerts)||[],W=(P==null?void 0:P.unit_probe)||null,I=(P==null?void 0:P.print_audit)||null,g=(F==null?void 0:F.metrics)||{},H=Em[F==null?void 0:F.device_type]||Em.OTHER,ue=F!=null&&F.maintenance_mode?{label:"Em manutenção",bg:"rgba(100, 116, 139, 0.14)",fg:"#334155",dot:"#64748B"}:Cm[F==null?void 0:F.health_status]||Cm.UNKNOWN,pe=()=>{var De;const U=(F==null?void 0:F.ip_address)||(F==null?void 0:F.hostname);U&&((De=navigator.clipboard)==null||De.writeText(U).catch(()=>{}),V(!0),setTimeout(()=>V(!1),1800))},je=async()=>{var U;if(!(!F||k)){$(!0),te(null);try{const De=await Ce.probeNetworkDeviceNow(e,F.id);te({tone:"ok",text:`Sondagem imediata enviada para a sonda ${((U=De.probe_machine)==null?void 0:U.hostname)||"da unidade"}. Os dados atualizam em alguns segundos.`})}catch(De){te({tone:"danger",text:De.message})}finally{$(!1)}}},Pe=async()=>{if(!(!F||k)){$(!0),te(null);try{const U=!F.maintenance_mode,De=await Ce.updateNetworkDevice(e,F.id,{maintenance_mode:U});te({tone:"ok",text:U?"Modo manutenção ativado — alertas deste ativo foram silenciados.":"Modo manutenção desativado — monitoramento normal retomado."}),v==null||v(De.device),await Oe()}catch(U){te({tone:"danger",text:U.message})}finally{$(!1)}}},le=async U=>{try{await Ce.acknowledgeNetworkAlert(e,U),await Oe()}catch(De){te({tone:"danger",text:De.message})}},xe=async U=>{if(!(!Le||k||!(U!=null&&U.machine_id))){$(!0),te(null);try{await Ce.dispatchAuthorizedTask(e,{machineId:U.machine_id,taskCode:"CLEAR_PRINT_QUEUE",parameters:{job_id:Number(U.spooler_job_id||0),printer_name:U.printer_name||(F==null?void 0:F.name)||""},reason:`Limpar fila da impressora sem reiniciar Spooler (${(F==null?void 0:F.name)||(F==null?void 0:F.ip_address)})`}),U.id&&await Ce.dismissPrintQueueEntry(e,U.id).catch(()=>{}),A(null),await Oe(),te({tone:"ok",text:`Limpeza da fila enviada para ${U.machine_hostname||"a estação"} sem reiniciar o serviço Spooler.`})}catch(De){te({tone:"danger",text:De.message||"Falha ao limpar fila de impressão."})}finally{$(!1)}}},He=async U=>{if(!(!Le||k||!(U!=null&&U.id))){$(!0),te(null);try{await Ce.dismissPrintQueueEntry(e,U.id),(ye==null?void 0:ye.id)===U.id&&A(null),await Oe(),te({tone:"ok",text:"Erro de fila de impressão removido do painel."})}catch(De){te({tone:"danger",text:De.message||"Falha ao excluir erro da fila."})}finally{$(!1)}}},Fe=async()=>{if(!(!F||!ae||k)&&window.confirm(`Remover "${F.name}" (${F.ip_address||F.hostname||"sem IP"}) do monitoramento?`)){$(!0);try{await Ce.deleteNetworkDevice(e,F.id),m==null||m(F.id),u==null||u()}catch(U){te({tone:"danger",text:U.message}),$(!1)}}},Rt=Math.max(20,...Te.map(U=>U.latency_ms!==null&&U.latency_ms!==void 0?Number(U.latency_ms):0));return r.jsxs(Ab,{onClick:u,"data-network-drawer":"true",children:[r.jsxs(Tb,{onClick:U=>U.stopPropagation(),children:[r.jsxs(Pb,{children:[r.jsxs("div",{className:"title-wrap",children:[r.jsxs("span",{className:"eyebrow",children:[Ib(F==null?void 0:F.device_type,13),H.label,F!=null&&F.unit_name?` · ${F.unit_name}`:""]}),r.jsx("h2",{children:(F==null?void 0:F.name)||(M?"Carregando ativo...":"Ativo de Rede")}),F&&r.jsxs("div",{className:"sub-meta",children:[r.jsxs(Im,{$bg:ue.bg,$fg:ue.fg,$dot:ue.dot,children:[r.jsx("span",{className:"dot"}),ue.label]}),r.jsxs(Lb,{type:"button",onClick:pe,title:F.ip_address?"Copiar endereço IP":"Copiar hostname",children:[F.ip_address||F.hostname||"Aguardando DHCP",q?r.jsx(pr,{size:12}):r.jsx(ji,{size:12})]}),F.hostname&&F.ip_address&&r.jsx("span",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:F.hostname}),F.sector_name&&r.jsx("span",{children:F.sector_name})]})]}),r.jsx(Mb,{type:"button",onClick:u,"aria-label":"Fechar painel do ativo",children:r.jsx($r,{size:16})})]}),r.jsxs(zb,{children:[M&&!F&&r.jsx(rc,{$tone:"ok",children:"Carregando telemetria do ativo de rede..."}),ge&&r.jsx(rc,{$tone:ge.tone,children:ge.text}),F&&r.jsxs(r.Fragment,{children:[F.status_reason&&F.health_status!=="ONLINE"&&r.jsxs(rc,{$tone:F.health_status==="OFFLINE"||F.health_status==="CRITICAL"?"danger":"warn",children:[r.jsx("strong",{children:"Diagnóstico:"})," ",F.status_reason]}),r.jsxs(Ob,{children:[r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Latência"}),r.jsx("span",{className:"val",children:F.latency_ms!==null&&F.latency_ms!==void 0?`${F.latency_ms} ms`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Perda"}),r.jsx("span",{className:"val",children:F.packet_loss_pct!==null&&F.packet_loss_pct!==void 0?`${F.packet_loss_pct}%`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Uptime"}),r.jsx("span",{className:"val",children:Rb(F.uptime_seconds)})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"SNMP"}),r.jsx("span",{className:"val",children:g.snmp_ok?"Ativo":g.ipp_ok?"IPP":"ICMP/TCP"})]})]}),r.jsxs(So,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Rc,{size:14})," Ações operacionais"]}),(W==null?void 0:W.elected_machine)&&r.jsxs("span",{className:"sec-sub",children:["Sonda: ",r.jsx("strong",{children:W.elected_machine.hostname}),W.failover_active?" (failover)":""]})]}),r.jsxs(Hb,{children:[Le&&r.jsxs(Dn,{type:"button",$variant:"primary",onClick:je,disabled:k,children:[r.jsx(Ic,{size:14})," Testar agora"]}),(W==null?void 0:W.elected_machine)&&G&&r.jsxs(Dn,{type:"button",onClick:()=>G(W.elected_machine.id),title:"Abrir estação sonda da mesma LAN (para acessar a interface web via RustDesk)",children:[r.jsx(Da,{size:14}),W.elected_machine.rustdesk_ready?"Acessar via Sonda (RustDesk)":"Abrir PC Sonda"]}),F.management_url&&r.jsx(Dn,{type:"button",onClick:()=>window.open(F.management_url,"_blank","noopener,noreferrer"),children:"Abrir interface web"}),F.sector_id&&S&&r.jsxs(Dn,{type:"button",onClick:()=>{S(F.unit_id,F.id),u==null||u()},children:[r.jsx(Ac,{size:14})," Ver no Mapa 3D"]}),Le&&r.jsx(Dn,{type:"button",onClick:Pe,disabled:k,children:F.maintenance_mode?"Sair de manutenção":"Modo manutenção"}),Le&&p&&r.jsxs(Dn,{type:"button",onClick:()=>p(F),children:[r.jsx(Sc,{size:14})," Editar"]}),ae&&r.jsxs(Dn,{type:"button",$variant:"danger",onClick:Fe,disabled:k,children:[r.jsx(_i,{size:14})," Excluir"]})]})]}),F.device_type==="PRINTER"&&r.jsxs(r.Fragment,{children:[r.jsxs(So,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Zr,{size:14})," Tinta / Toner & Status de Hardware"]}),r.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[g.printer_status&&r.jsx("span",{style:{fontSize:"0.66rem",fontWeight:700,padding:"2px 7px",borderRadius:999,background:"rgba(31,122,84,0.1)",color:"#166534"},children:g.printer_status}),g.page_count!==null&&g.page_count!==void 0&&r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:Number(g.page_count).toLocaleString("pt-BR")})," págs totais"]})]})]}),Array.isArray(g.printer_errors)&&g.printer_errors.length>0&&r.jsxs(rc,{$tone:"danger",children:[r.jsx(as,{size:13,style:{verticalAlign:"middle",marginRight:5}}),r.jsx("strong",{children:"Erros detectados:"})," ",g.printer_errors.join(" · ")]}),Array.isArray(g.toners)&&g.toners.length>0?g.toners.map((U,De)=>{const Ye=U.level_pct,_t=Ye!==null&&Ye<=Number(F.toner_crit_pct??5),Ze=Ye!==null&&!_t&&Ye<=Number(F.toner_warn_pct??15),on=U.color&&U.color.startsWith("#")?U.color:$m[U.color]||$m.black;return r.jsxs(Rm,{$color:on,$warn:Ze,$crit:_t,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:U.name}),r.jsx("span",{className:"t-pct",children:Ye!==null?`${Ye}%`:U.supply_status||"OK"})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${Ye!==null?Ye:100}%`}})})]},`${U.name}-${De}`)}):r.jsx("span",{className:"sec-sub",children:g.snmp_ok||g.ipp_ok?"A impressora respondeu ao protocolo, mas este modelo não expôs os níveis de tinta/toner via SNMP nem IPP.":'Para ler nível de tinta/toner automaticamente, mantenha IPP (porta 631) ou SNMP v2c (community "public") ativos na interface web da impressora.'})]}),r.jsxs(So,{"data-printer-queue":"true",children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(ls,{size:14})," Fila de impressão ao vivo"]}),r.jsxs("span",{className:"sec-sub",children:[((pt=I==null?void 0:I.live_queue)==null?void 0:pt.length)||0," na fila das estações",(I==null?void 0:I.ipp_queued_count)!==null&&(I==null?void 0:I.ipp_queued_count)!==void 0?` · ${I.ipp_queued_count} na impressora (IPP)`:""]})]}),I!=null&&I.live_queue&&I.live_queue.length>0?I.live_queue.map(U=>r.jsxs(Jb,{$err:!!U.is_error,children:[r.jsxs("div",{className:"q-main",children:[r.jsxs("span",{className:"q-title",children:[U.user_name," · ",U.machine_hostname]}),r.jsxs("span",{className:"q-sub",children:[U.job_status,U.pages_total>0?` · ${U.pages_printed}/${U.pages_total} pág(s)`:""]})]}),Le&&r.jsxs("div",{className:"q-actions",children:[U.machine_id&&r.jsx(Dn,{type:"button","data-queue-open-modal":"true",style:{height:26,padding:"0 8px",fontSize:"0.7rem"},disabled:k,onClick:()=>A(U),title:"Abrir opções para limpar a fila sem reiniciar o Spooler",children:"Limpar fila"}),U.id&&r.jsx(Dn,{type:"button",$variant:"danger","data-queue-dismiss-btn":"true",style:{height:26,width:26,padding:0},disabled:k,onClick:()=>He(U),title:"Excluir este erro da fila no painel","aria-label":"Excluir erro da fila no painel",children:r.jsx(_i,{size:12})})]})]},`${U.machine_id}-${U.spooler_job_id}-${U.id}`)):r.jsx("span",{className:"sec-sub",children:"Nenhum trabalho pendente na fila de impressão no momento."})]}),r.jsxs(So,{"data-printer-audit":"true","aria-busy":X,children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Ei,{size:14})," Impressões auditadas (por quem)"]}),r.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[X&&r.jsxs(qb,{role:"status","aria-live":"polite",children:[r.jsx("span",{className:"ring","aria-hidden":"true"}),"Atualizando…"]}),r.jsx(Yb,{children:[{d:1,label:"Hoje"},{d:7,label:"7d"},{d:30,label:"30d"}].map(U=>r.jsx("button",{type:"button",disabled:X,className:J===U.d?"active":"",onClick:()=>it(U.d),children:U.label},U.d))})]})]}),X&&r.jsx(Gb,{"aria-hidden":"true"}),r.jsxs(Kb,{$loading:X,children:[r.jsxs(Qb,{children:[r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Págs hoje"}),r.jsx("span",{className:"mk-val",children:((Dt=I==null?void 0:I.totals)==null?void 0:Dt.pages_today)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsxs("span",{className:"mk-lbl",children:["Audit. (",J,"d)"]}),r.jsx("span",{className:"mk-val",children:((Ke=I==null?void 0:I.totals)==null?void 0:Ke.pages_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsxs("span",{className:"mk-lbl",children:["Real SNMP (",J,"d)"]}),r.jsx("span",{className:"mk-val",style:{color:"#2D6A4F"},children:((Ge=I==null?void 0:I.totals)==null?void 0:Ge.snmp_pages_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Trabalhos"}),r.jsx("span",{className:"mk-val",children:((Xe=I==null?void 0:I.totals)==null?void 0:Xe.jobs_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Erros"}),r.jsx("span",{className:"mk-val",style:{color:(((Ue=I==null?void 0:I.totals)==null?void 0:Ue.errors_period)||0)>0?"#C81E1E":void 0},children:((Vt=I==null?void 0:I.totals)==null?void 0:Vt.errors_period)??0})]})]}),I!=null&&I.by_user&&I.by_user.length>0?r.jsxs(r.Fragment,{children:[r.jsxs(Xb,{children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{children:"Usuário"}),r.jsx("th",{children:"Estação"}),r.jsx("th",{style:{textAlign:"right"},children:"Trabs."}),r.jsx("th",{style:{textAlign:"right"},children:"Págs."})]})}),r.jsx("tbody",{children:I.by_user.slice(0,8).map(U=>r.jsxs("tr",{children:[r.jsx("td",{style:{fontWeight:600},children:U.user_name}),r.jsx("td",{style:{color:"#64748B",fontSize:"0.69rem"},children:(U.machines||[]).join(", ")||"—"}),r.jsx("td",{className:"num",children:U.jobs_count}),r.jsx("td",{className:"num",children:U.pages_total})]},U.user_name))})]}),I.recent_jobs&&I.recent_jobs.length>0&&r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4,marginTop:4},children:[r.jsx("span",{className:"sec-sub",style:{fontWeight:700},children:"Últimas impressões"}),I.recent_jobs.slice(0,6).map(U=>r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"0.71rem",padding:"4px 0",borderBottom:"1px solid rgba(148,163,184,0.16)"},children:[r.jsxs("span",{children:[r.jsx("strong",{children:U.user_name})," · ",U.machine_hostname]}),r.jsxs("span",{style:{fontFamily:"monospace",color:U.status==="ERROR"?"#C81E1E":"#334155"},children:[U.status==="ERROR"?"Erro":`${U.pages} pág`," ·"," ",new Date(U.printed_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})]})]},U.id))]})]}):r.jsx("span",{className:"sec-sub",children:"Nenhuma impressão auditada neste período ainda. Assim que as estações com PulsoRMMService v2.20.0+ imprimirem nesta impressora, a contagem por usuário aparecerá aqui automaticamente (LGPD: títulos de documentos não são coletados)."})]})]})]}),(F.device_type==="SWITCH"||F.device_type==="ROUTER"||F.device_type==="ACCESS_POINT")&&r.jsxs(So,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Rp,{size:14})," Interfaces & Portas"]}),g.ports_total?r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:g.ports_up??0})," / ",g.ports_total," UP"]}):null]}),Array.isArray(g.ports)&&g.ports.length>0?r.jsx(Fb,{children:g.ports.map(U=>r.jsxs(Db,{$up:U.status==="UP",title:`${U.name} — ${U.status}${U.speed_mbps?` (${U.speed_mbps} Mbps)`:""}`,children:[r.jsxs("div",{className:"p-top",children:[r.jsxs("span",{children:["#",U.index]}),r.jsx("span",{className:"p-dot"})]}),r.jsx("span",{className:"p-name",children:U.name}),r.jsx("span",{className:"p-spd",children:U.status==="UP"?U.speed_mbps>=1e3?`${(U.speed_mbps/1e3).toFixed(0)} Gbps`:U.speed_mbps?`${U.speed_mbps} Mbps`:"UP":"DOWN"})]},`${U.index}-${U.name}`))}):r.jsx("span",{className:"sec-sub",children:g.snmp_ok?"Sem tabela IF-MIB retornada.":"Habilite SNMP v2c no equipamento para visualizar o mapa de portas UP/DOWN."})]}),F.device_type==="UPS"&&r.jsxs(So,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(ko,{size:14})," Energia & Bateria (UPS-MIB)"]}),r.jsxs(Im,{$bg:g.on_battery?"rgba(200,30,30,0.12)":"rgba(31,122,84,0.12)",$fg:g.on_battery?"#991B1B":"#166534",$dot:g.on_battery?"#C81E1E":"#1F7A54",children:[r.jsx("span",{className:"dot"}),g.on_battery?"Em bateria":"Rede elétrica"]})]}),r.jsxs(Rm,{$color:g.battery_pct!==null&&g.battery_pct<=25?"#C81E1E":"#1F7A54",$crit:g.battery_pct!==null&&g.battery_pct<=25,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:"Carga da bateria"}),r.jsx("span",{className:"t-pct",children:g.battery_pct!==null&&g.battery_pct!==void 0?`${g.battery_pct}%`:"—"})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${g.battery_pct??0}%`}})})]}),r.jsxs(Am,{children:[r.jsx("span",{className:"k",children:"Tensão entrada"}),r.jsx("span",{className:"v mono",children:g.input_voltage!==null&&g.input_voltage!==void 0?`${g.input_voltage} V`:"—"}),r.jsx("span",{className:"k",children:"Carga saída"}),r.jsx("span",{className:"v mono",children:g.output_load_pct!==null&&g.output_load_pct!==void 0?`${g.output_load_pct}%`:"—"})]})]}),Te.length>0&&r.jsxs(So,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(ls,{size:14})," Últimas ",Te.length," sondagens"]}),r.jsx("span",{className:"sec-sub",children:"Disponibilidade e latência"})]}),r.jsx(Bb,{children:Te.map((U,De)=>{const Ye=U.health_status==="OFFLINE"||U.health_status==="CRITICAL",_t=U.health_status==="WARNING",Ze=Ye?100:Math.max(18,Math.min(100,Math.round((U.latency_ms||3)/Rt*100))),on=Ye?"#C81E1E":_t?"#D97706":"#1F7A54";return r.jsx("div",{className:"bar",style:{height:`${Ze}%`,background:on},title:`${U.health_status} · ${U.latency_ms!==null?`${U.latency_ms}ms`:"sem resposta"}`},U.id||De)})})]}),T.length>0&&r.jsxs(So,{children:[r.jsx("div",{className:"sec-head",children:r.jsxs("span",{className:"sec-title",children:[r.jsx(as,{size:14})," Histórico de alertas (",T.length,")"]})}),T.slice(0,6).map(U=>r.jsxs(Ub,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"a-msg",children:U.message}),r.jsxs("div",{className:"a-meta",children:[U.status," · ",U.alert_type,U.acknowledged_by?` · Reconhecido por ${U.acknowledged_by}`:""]})]}),U.status==="OPEN"&&Le&&r.jsxs(Dn,{type:"button",onClick:()=>le(U.id),children:[r.jsx(p1,{size:13})," Reconhecer"]})]},U.id))]}),r.jsxs(So,{children:[r.jsx("div",{className:"sec-head",children:r.jsx("span",{className:"sec-title",children:"Identidade e configuração"})}),r.jsxs(Am,{children:[r.jsx("span",{className:"k",children:"Fabricante"}),r.jsx("span",{className:"v",children:F.vendor||"—"}),r.jsx("span",{className:"k",children:"Modelo"}),r.jsx("span",{className:"v",children:F.model||"—"}),r.jsx("span",{className:"k",children:"Hostname (DHCP)"}),r.jsx("span",{className:"v mono",children:F.hostname||F.sys_name||"—"}),r.jsx("span",{className:"k",children:"MAC Address"}),r.jsx("span",{className:"v mono",children:F.mac_address||"—"}),r.jsx("span",{className:"k",children:"Rastreio DHCP"}),r.jsx("span",{className:"v",children:F.hostname&&F.mac_address?"Automático (Hostname/DNS + MAC)":F.hostname?"Automático (Hostname/DNS)":F.mac_address?"Automático (MAC Address)":"IP fixo (MAC será capturado na 1ª sonda)"}),r.jsx("span",{className:"k",children:"Portas abertas"}),r.jsx("span",{className:"v mono",children:Array.isArray(g.open_ports)&&g.open_ports.length>0?g.open_ports.join(", "):"—"}),r.jsx("span",{className:"k",children:"sysDescr"}),r.jsx("span",{className:"v",children:F.sys_descr||"—"}),r.jsx("span",{className:"k",children:"Intervalo"}),r.jsxs("span",{className:"v mono",children:[F.poll_interval_sec,"s"]}),r.jsx("span",{className:"k",children:"Última sonda"}),r.jsx("span",{className:"v",children:F.last_checked_at?`${new Date(F.last_checked_at).toLocaleString("pt-BR")} (${F.last_probe_hostname||"sonda"})`:"Aguardando 1ª leitura"})]})]})]})]})]}),ye&&r.jsx(Zb,{onClick:()=>!k&&A(null),children:r.jsxs(ev,{role:"dialog","aria-modal":"true","aria-label":"Gerenciar erro na fila de impressão",onClick:U=>U.stopPropagation(),children:[r.jsxs("div",{className:"qm-head",children:[r.jsxs("div",{children:[r.jsx("h3",{children:"Gerenciar fila de impressão"}),r.jsx("p",{className:"qm-sub",children:ye.printer_name||(F==null?void 0:F.name)||"Impressora"})]}),r.jsx(Dn,{type:"button",style:{height:28,width:28,padding:0},disabled:k,onClick:()=>A(null),"aria-label":"Fechar modal",title:"Fechar",children:r.jsx($r,{size:14})})]}),r.jsxs("div",{className:"qm-info",children:[r.jsx("span",{className:"k",children:"Estação"}),r.jsx("span",{className:"v",children:ye.machine_hostname||"—"}),r.jsx("span",{className:"k",children:"Usuário"}),r.jsx("span",{className:"v",children:ye.user_name||"—"}),r.jsx("span",{className:"k",children:"Status"}),r.jsx("span",{className:"v",children:ye.job_status||"—"}),r.jsx("span",{className:"k",children:"Páginas"}),r.jsx("span",{className:"v",children:ye.pages_total>0?`${ye.pages_printed||0}/${ye.pages_total}`:"—"})]}),r.jsxs("p",{className:"qm-note",children:["A limpeza cancela o trabalho na fila do Windows ",r.jsx("strong",{children:"sem reiniciar o serviço Spooler"}),". Se o erro já foi resolvido localmente ou o computador está offline, você pode apenas excluir o alerta da fila no painel."]}),r.jsxs("div",{className:"qm-actions",children:[ye.machine_id&&r.jsxs(Dn,{type:"button",$variant:"primary","data-queue-clear-no-restart":"true",disabled:k,onClick:()=>xe(ye),children:[r.jsx(Zr,{size:13}),r.jsx("span",{children:k?"Enviando...":"Limpar fila (sem reiniciar Spooler)"})]}),ye.id&&r.jsxs(Dn,{type:"button",$variant:"danger","data-queue-modal-dismiss":"true",disabled:k,onClick:()=>He(ye),children:[r.jsx(_i,{size:13}),r.jsx("span",{children:"Excluir erro do painel"})]})]}),r.jsx("div",{className:"qm-foot",children:r.jsx(Dn,{type:"button",disabled:k,onClick:()=>A(null),children:"Fechar"})})]})})]})}const Ni="__NO_NEIGHBORHOOD__",nv=["Ipojuca Centro","Nossa Senhora do Ó","Porto de Galinhas","Camela","Serrambi","Maracaípe","Rurópolis","Muro Alto","Cupe","Engenho Maranhão","Suape"],Tm={USF:"USF",POLICLINICA:"Policlínica",CAPS:"CAPS",UPA:"UPA",HOSPITAL:"Hospital",CEO:"CEO",SEDE:"Sede"};function Bs(e){return ce(String((e==null?void 0:e.neighborhood)||"").trim())}function Ci(e){return Bs(e)||Ni}function oc(e){return e===Ni?"Sem bairro":e}function Pm(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}const rv=Us`
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,ov=N.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  flex: 1 1 160px;

  @media (max-width: 767px) {
    flex: 1 1 110px;
  }
`,sv=N.button`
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
    background: ${({$dotColor:e})=>e||It.CRITICAL.accent};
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
`,iv=N.div`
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
`,Mm=N.button`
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
`,av=N.div`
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
`,lv=N.div`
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
`,cv=N.button`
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
`,dv=N.div`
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
    background: ${It.CRITICAL.accent};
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
`,uv=N.div`
  max-height: min(360px, 52vh);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
`,pv=N.div`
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
`,fv=N.button`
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
    color: ${It.CRITICAL.text};
  }

  .u-stat-off24 {
    color: ${It.OFFLINE_24H.text};
  }

  .u-stat-msg {
    color: ${Ma};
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
`,hv=N.div`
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
`,mv=N.div`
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
`;function gv({units:e=[],selectedUnitId:o=null,neighborhoodFilter:i="ALL",onNeighborhoodFilterChange:l,onSelectUnit:u}){var it,F,Te;const[p,m]=y.useState(!1),[v,S]=y.useState(""),[G,P]=y.useState(0),L=y.useRef(null),J=y.useRef(null),me=y.useMemo(()=>e.find(T=>Number(T.id)===Number(o))||e[0]||null,[e,o]),X=y.useMemo(()=>{var W,I;const T=new Map;for(const g of e){const H=Ci(g),ue=T.get(H)||{key:H,label:oc(H),count:0,criticalCount:0,totalMachines:0};ue.count+=1,ue.criticalCount+=Number(((W=g.summary)==null?void 0:W.CRITICAL)||0),ue.totalMachines+=Number(((I=g.summary)==null?void 0:I.total)||0),T.set(H,ue)}return[...T.values()].sort((g,H)=>g.key===Ni?1:H.key===Ni?-1:g.label.localeCompare(H.label,"pt-BR"))},[e]),Z=y.useMemo(()=>i==="ALL"?"ALL":X.some(T=>T.key===i)?i:"ALL",[i,X]),M=y.useMemo(()=>Z==="ALL"?e:e.filter(T=>Ci(T)===Z),[e,Z]),K=y.useMemo(()=>{const T=Pm(v.trim());return T?M.filter(W=>Pm(`${ce(W.name)} ${W.code||""} ${Bs(W)} ${Tm[W.unit_type]||W.unit_type||""}`).includes(T)):M},[M,v]),k=y.useMemo(()=>{if(!(Z==="ALL"&&!v.trim()&&X.length>1))return[{key:"FLAT",label:null,items:K}];const W=new Map;for(const I of K){const g=Ci(I);W.has(g)||W.set(g,{key:g,label:oc(g),items:[]}),W.get(g).items.push(I)}return[...W.values()].sort((I,g)=>I.key===Ni?1:g.key===Ni?-1:I.label.localeCompare(g.label,"pt-BR"))},[K,Z,v,X.length]),$=y.useMemo(()=>k.flatMap(T=>T.items),[k]);y.useEffect(()=>{if(!p)return;const T=W=>{L.current&&!L.current.contains(W.target)&&m(!1)};return document.addEventListener("mousedown",T),()=>document.removeEventListener("mousedown",T)},[p]),y.useEffect(()=>{const T=W=>{var I,g;if((W.ctrlKey||W.metaKey)&&W.key.toLowerCase()==="k"){const H=String(((I=document.activeElement)==null?void 0:I.tagName)||"").toLowerCase();if(!!((g=document.activeElement)!=null&&g.closest('[role="dialog"]'))&&(H==="input"||H==="textarea"||H==="select"))return;W.preventDefault(),m(pe=>!pe)}else W.key==="Escape"&&p&&m(!1)};return window.addEventListener("keydown",T),()=>window.removeEventListener("keydown",T)},[p]),y.useEffect(()=>{if(p){const T=$.findIndex(W=>Number(W.id)===Number(o));P(T>=0?T:0),setTimeout(()=>{var W;return(W=J.current)==null?void 0:W.focus()},20)}else S("")},[p]),y.useEffect(()=>{P(0)},[Z,v]);const q=T=>{T&&(u&&u(T.id),m(!1))},V=T=>{if(M.length<=1)return;const W=M.findIndex(g=>Number(g.id)===Number(o)),I=W<0?0:(W+T+M.length)%M.length;u&&u(M[I].id)},ge=T=>{if(T.key==="ArrowDown")T.preventDefault(),$.length>0&&P(W=>(W+1)%$.length);else if(T.key==="ArrowUp")T.preventDefault(),$.length>0&&P(W=>(W-1+$.length)%$.length);else if(T.key==="Enter"){T.preventDefault();const W=$[G];W&&q(W)}else T.key==="Escape"&&(T.preventDefault(),m(!1))},te=Z!=="ALL"?oc(Z):Bs(me)||"Todas",ye=ce((me==null?void 0:me.name)||"Selecionar unidade"),A=Number(((it=me==null?void 0:me.summary)==null?void 0:it.total)||0),We=Number(((F=me==null?void 0:me.summary)==null?void 0:F.CRITICAL)||0)>0,ve=Number(((Te=me==null?void 0:me.summary)==null?void 0:Te.OFFLINE_24H)||0)>0,Le=We?It.CRITICAL.accent:ve?It.OFFLINE_24H.accent:null,ae=M.findIndex(T=>Number(T.id)===Number(o)),Oe=Z==="ALL"?"todas as unidades":`bairro ${oc(Z)}`;return r.jsxs(ov,{ref:L,"data-unit-picker":"root",children:[r.jsxs(sv,{type:"button","data-unit-picker":"trigger",$open:p,$hasFilter:Z!=="ALL",$dotColor:Le,"aria-haspopup":"listbox","aria-expanded":p,title:`Unidade ativa: ${ye} · ${te} (${A} estações) — Clique ou pressione Ctrl+K para filtrar por bairro`,onClick:()=>m(T=>!T),children:[r.jsxs("span",{className:"p-bairro",children:[r.jsx(Ac,{size:12}),r.jsx("span",{children:te})]}),r.jsx("span",{className:"p-sep","aria-hidden":"true"}),r.jsx("span",{className:"p-unit",children:ye}),r.jsx("span",{className:"p-cnt",children:A}),Le&&r.jsx("span",{className:"p-alert-dot","aria-hidden":"true"}),r.jsx("span",{className:"p-chev","aria-hidden":"true",children:r.jsx(Pa,{size:13})})]}),M.length>1&&r.jsxs(iv,{"aria-label":"Alternar rapidamente entre unidades",children:[r.jsx(Mm,{type:"button","data-unit-picker":"prev",onClick:()=>V(-1),title:`Unidade anterior em ${Oe} (${ae>=0?`${ae+1}/${M.length}`:M.length})`,"aria-label":`Unidade anterior em ${Oe}`,children:r.jsx($c,{size:13})}),r.jsx(Mm,{type:"button","data-unit-picker":"next",onClick:()=>V(1),title:`Próxima unidade em ${Oe} (${ae>=0?`${ae+1}/${M.length}`:M.length})`,"aria-label":`Próxima unidade em ${Oe}`,children:r.jsx(dp,{size:13})})]}),p&&r.jsxs(av,{role:"dialog","aria-label":"Selecionar unidade de saúde por bairro","data-unit-picker":"popover",children:[r.jsxs(lv,{children:[r.jsx("span",{className:"s-ico","aria-hidden":"true",children:r.jsx(Fa,{size:14})}),r.jsx("input",{ref:J,type:"text","data-unit-picker":"search",placeholder:"Buscar unidade, sigla ou bairro...","aria-label":"Buscar unidade, sigla ou bairro",value:v,onChange:T=>S(T.target.value),onKeyDown:ge}),v&&r.jsx(cv,{type:"button",onClick:()=>S(""),title:"Limpar busca","aria-label":"Limpar busca",children:r.jsx($r,{size:13})})]}),r.jsxs(dv,{role:"tablist","aria-label":"Filtrar unidades por bairro",children:[r.jsxs(zm,{type:"button",role:"tab","aria-selected":Z==="ALL","data-neighborhood-chip":"ALL",$active:Z==="ALL",onClick:()=>l&&l("ALL"),children:[r.jsx("span",{children:"Todos"}),r.jsx("span",{className:"n-cnt",children:e.length})]}),X.map(T=>{const W=Z===T.key;return r.jsxs(zm,{type:"button",role:"tab","aria-selected":W,"data-neighborhood-chip":T.key,$active:W,onClick:()=>l&&l(W?"ALL":T.key),title:`${T.label}: ${T.count} ${T.count===1?"unidade":"unidades"} (${T.totalMachines} PCs)`,children:[T.criticalCount>0&&r.jsx("span",{className:"n-dot","aria-hidden":"true"}),r.jsx("span",{children:T.label}),r.jsx("span",{className:"n-cnt",children:T.count})]},T.key)})]}),r.jsx(uv,{role:"listbox","aria-label":"Lista de unidades de saúde",children:$.length===0?r.jsxs(hv,{children:[r.jsx("span",{children:"Nenhuma unidade encontrada para esse filtro."}),r.jsx("button",{type:"button",onClick:()=>{S(""),l&&l("ALL")},children:"Mostrar todas as unidades"})]}):k.map(T=>r.jsxs(Xt.Fragment,{children:[T.label&&r.jsxs(pv,{children:[r.jsxs("span",{className:"g-left",children:[r.jsx(Ac,{size:11}),r.jsx("span",{children:T.label})]}),r.jsxs("span",{className:"g-cnt",children:[T.items.length," ",T.items.length===1?"unidade":"unidades"]})]}),T.items.map(W=>{var Fe,Rt,pt,Dt;const I=$.findIndex(Ke=>Number(Ke.id)===Number(W.id)),g=Number(W.id)===Number(o),H=I===G,ue=ce(W.name),pe=Bs(W),je=Tm[W.unit_type]||W.unit_type||"USF",Pe=Number(((Fe=W.summary)==null?void 0:Fe.total)||0),le=Number(((Rt=W.summary)==null?void 0:Rt.CRITICAL)||0),xe=Number(((pt=W.summary)==null?void 0:pt.OFFLINE_24H)||0),He=Number(((Dt=W.summary)==null?void 0:Dt.pending_messages)||0);return r.jsxs(fv,{type:"button",role:"option","aria-selected":g,"data-unit-option":W.id,$selected:g,$highlighted:H,onMouseEnter:()=>P(I),onClick:()=>q(W),children:[r.jsxs("div",{className:"u-main",children:[r.jsx("div",{className:"u-title",children:r.jsx("span",{className:"u-name-txt",children:ue})}),r.jsxs("div",{className:"u-sub",children:[r.jsx("span",{children:je}),W.code&&r.jsxs("span",{children:["· ",W.code]}),!T.label&&pe&&r.jsxs("span",{children:["· ",pe]})]})]}),r.jsxs("div",{className:"u-right",children:[le>0&&r.jsxs("span",{className:"u-stat u-stat-crit",title:`${le} em estado crítico`,children:["● ",le]}),xe>0&&r.jsxs("span",{className:"u-stat u-stat-off24",title:`${xe} offline há mais de 24h`,children:[r.jsx(ls,{size:10}),xe]}),He>0&&r.jsxs("span",{className:"u-stat u-stat-msg",title:`${He} mensagem(ns) pendente(s)`,children:[r.jsx(Os,{size:10}),He]}),r.jsxs("span",{className:"u-pcs",children:[Pe," ",Pe===1?"PC":"PCs"]}),r.jsx("span",{className:"u-check","aria-hidden":"true",children:g&&r.jsx(pr,{size:13,strokeWidth:2.4})})]})]},W.id)})]},T.key))}),r.jsxs(mv,{children:[r.jsxs("span",{children:[$.length," de ",e.length," ",e.length===1?"unidade":"unidades"," · ",X.length," ",X.length===1?"bairro":"bairros"]}),r.jsx("span",{children:"↑↓ navegar · Enter abrir · Esc"})]})]})]})}const xv=[{value:"USF",label:"USF — Unidade de Saúde da Família"},{value:"POLICLINICA",label:"Policlínica Municipal"},{value:"CAPS",label:"CAPS — Centro de Atenção Psicossocial"},{value:"UPA",label:"UPA — Unidade de Pronto Atendimento"},{value:"HOSPITAL",label:"Hospital Municipal"},{value:"CEO",label:"CEO — Centro de Especialidades"},{value:"SEDE",label:"Sede Administrativa / Central TI"}],Fu=[{value:"LOBBY",group:"CORP",label:"Recepção Empresarial",desc:"Balcão corporativo, sofá lounge e TV"},{value:"OPEN",group:"CORP",label:"Escritório Corporativo",desc:"Ilhas de trabalho, vidro e multifuncional"},{value:"EXEC",group:"CORP",label:"Gabinete / Diretoria",desc:"Mesa executiva em L, lounge e credenza"},{value:"MEET",group:"CORP",label:"Sala de Reuniões",desc:'Mesa de conferência, TV 75" e café'},{value:"TI",group:"CORP",label:"Sala Técnica / TI",desc:"Rack de servidores 42U e piso técnico"},{value:"REC",group:"CLINIC",label:"Recepção Clínica",desc:"Balcão em L, longarina e triagem"},{value:"CONS",group:"CLINIC",label:"Consultório",desc:"Maca clínica, pia e biombo"},{value:"FARM",group:"CLINIC",label:"Farmácia / Vacina",desc:"Estantes médicas e câmara fria"},{value:"ADM",group:"CLINIC",label:"Admin / Enfermagem",desc:"Coordenação e apoio assistencial"}],yv=[{value:1,label:"1º Andar (Térreo)"},{value:2,label:"2º Andar"},{value:3,label:"3º Andar"}];function Lm(e,o="SETOR"){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9\s-]/g," ").trim().replace(/\s+/g,"-").replace(/-+/g,"-").slice(0,16)||o}function Om(e,o=""){const i=String((e==null?void 0:e.room_theme)||"").trim().toUpperCase();if(["REC","CONS","FARM","ADM","TI","LOBBY","OPEN","EXEC","MEET"].includes(i))return i;const l=`${(e==null?void 0:e.code)||""} ${(e==null?void 0:e.name)||""}`.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();return l.includes("GABINET")||l.includes("DIRET")||l.includes("SECRET")?"EXEC":l.includes("REUNI")||l.includes("CONFER")||l.includes("AUDIT")?"MEET":l.includes("LOBBY")||l.includes("HALL")||l.includes("PROTOCOL")?"LOBBY":l.includes("TI")||l.includes("CPD")||(e==null?void 0:e.id)===8?"TI":String(o||"").toUpperCase()==="SEDE"?"OPEN":l.includes("REC")||l.includes("ACOLH")||(e==null?void 0:e.id)===1?"REC":l.includes("CONS")||l.includes("MED")||l.includes("PSI")||(e==null?void 0:e.id)===2?"CONS":l.includes("FAR")||l.includes("VAC")||l.includes("LAB")||(e==null?void 0:e.id)===3?"FARM":"ADM"}const bv=N.div`
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(36, 41, 37, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
`,vv=N.div`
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
`,wv=N.div`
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
`,Sv=N.button`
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
`,Fm=N.div`
  display: flex;
  gap: 6px;
  padding: 10px 20px 0;
  background: #f8faf8;
  border-bottom: 1px solid #e4e8e3;
  flex-wrap: wrap;
`,yi=N.button`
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
`,jv=N.form`
  padding: 16px 20px 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 13px;
`,bi=N.div`
  display: grid;
  grid-template-columns: ${({$cols:e})=>e||"1fr"};
  gap: 10px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`,In=N.div`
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
`,Nv=N.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;

  @media (max-width: 540px) {
    grid-template-columns: repeat(2, 1fr);
  }
`,kv=N.button`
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
`,Du=N.label`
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
`,_v=N.div`
  border: 1px solid #e4e8e3;
  border-radius: 7px;
  padding: 10px 12px;
  background: #f8faf8;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Ev=N.button`
  align-self: flex-start;
  background: none;
  border: none;
  padding: 0;
  color: #52796b;
  font-size: 0.7rem;
  font-weight: 700;
  cursor: pointer;
  text-decoration: underline;
`,Ca=N.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:e})=>e==="danger"?"rgba(220, 38, 38, 0.08)":"rgba(217, 119, 6, 0.1)"};
  border: 1px solid
    ${({$tone:e})=>e==="danger"?"rgba(220, 38, 38, 0.35)":"rgba(217, 119, 6, 0.35)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":"#92400E"};
`,Cv=N.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 6px;
  border-top: 1px solid #e4e8e3;
`,Dm=N.button`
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
`;function $v({isOpen:e,initialMode:o="CREATE_UNIT",units:i=[],activeUnit:l=null,targetSector:u=null,machines:p=[],onClose:m,onCreateUnit:v,onUpdateUnit:S,onDeleteUnit:G,onCreateSector:P,onUpdateSector:L,onDeleteSector:J,onApplyCorporateTemplate:me=null,onReorganizeUnitLayout:X=null,defaultFloorLevel:Z=1}){var et;const[M,K]=y.useState(o),[k,$]=y.useState(!1),[q,V]=y.useState(""),[ge,te]=y.useState(""),[ye,A]=y.useState(""),[We,ve]=y.useState(!1),[Le,ae]=y.useState("USF"),[Oe,it]=y.useState(""),[F,Te]=y.useState(""),[T,W]=y.useState(!0),[I,g]=y.useState(""),H=y.useMemo(()=>{const Y=new Set(nv);for(const Ve of i){const mt=Bs(Ve);mt&&Y.add(mt)}return[...Y].sort((Ve,mt)=>Ve.localeCompare(mt,"pt-BR"))},[i]),[ue,pe]=y.useState(""),[je,Pe]=y.useState(""),[le,xe]=y.useState(!1),[He,Fe]=y.useState("CONS"),[Rt,pt]=y.useState(1),[Dt,Ke]=y.useState(!0),[Ge,Xe]=y.useState(!0),[Ue,Vt]=y.useState(!1),[U,De]=y.useState(""),[Ye,_t]=y.useState(""),[Ze,on]=y.useState("9"),[rt,At]=y.useState("5"),[jt,Rn]=y.useState(""),sn=y.useMemo(()=>Tc(i.filter(Y=>Number(Y.id)!==Number(l==null?void 0:l.id)),Y=>Y.name),[i,l]),Lt=y.useMemo(()=>Tc(((l==null?void 0:l.sectors)||[]).filter(Y=>Number(Y.id)!==Number(u==null?void 0:u.id)),Y=>Y.name),[l,u]),Ot=y.useMemo(()=>u?p.filter(Y=>Number(Y.sector_id)===Number(u.id)).length:0,[p,u]),Xn=Number(((et=l==null?void 0:l.summary)==null?void 0:et.total)??p.length??0),Bn=l==null?void 0:l.id,hn=u==null?void 0:u.id;if(y.useEffect(()=>{var Y,Ve;e&&(K(o),V(""),$(!1),o==="CREATE_UNIT"?(te(""),A(""),ve(!1),ae("USF"),it(""),Te(""),W(!0)):o==="EDIT_UNIT"&&l?(te(ce(l.name||"")),A(l.code||""),ve(!0),ae(l.unit_type||"USF"),it(Bs(l)),Te(ce(l.address||""))):o==="DELETE_UNIT"?g((Y=sn[0])!=null&&Y.id?String(sn[0].id):""):o==="CREATE_SECTOR"?(pe(""),Pe(""),xe(!1),Fe((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),pt(Math.max(1,Number(Z||1))),Ke(!0),Xe(!0),Vt(!1),De(""),_t(""),on((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),At((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):o==="EDIT_SECTOR"&&u?(pe(ce(u.name||"")),Pe(u.code||""),xe(!0),Fe(Om(u,l==null?void 0:l.unit_type)),pt(Math.max(1,Number(u.floor_level||1))),Ke(!1),Vt(!1),De(String(u.bounds_x??0)),_t(String(u.bounds_z??0)),on(String(u.width_3d??9)),At(String(u.depth_3d??5))):o==="DELETE_SECTOR"&&Rn((Ve=Lt[0])!=null&&Ve.id?String(Lt[0].id):""))},[e,o,Bn,hn]),!e)return null;const Tt=Y=>{var Ve,mt;V(""),K(Y),Y==="CREATE_UNIT"?(te(""),A(""),ve(!1),ae("USF"),it(""),Te(""),W(!0)):Y==="EDIT_UNIT"&&l?(te(ce(l.name||"")),A(l.code||""),ve(!0),ae(l.unit_type||"USF"),it(Bs(l)),Te(ce(l.address||""))):Y==="DELETE_UNIT"?g((Ve=sn[0])!=null&&Ve.id?String(sn[0].id):""):Y==="CREATE_SECTOR"?(pe(""),Pe(""),xe(!1),Fe((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),pt(Math.max(1,Number(Z||1))),Ke(!0),Xe(!0),Vt(!1),De(""),_t(""),on((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),At((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):Y==="EDIT_SECTOR"&&u?(pe(ce(u.name||"")),Pe(u.code||""),xe(!0),Fe(Om(u,l==null?void 0:l.unit_type)),pt(Math.max(1,Number(u.floor_level||1))),Ke(!1),Vt(!1),De(String(u.bounds_x??0)),_t(String(u.bounds_z??0)),on(String(u.width_3d??9)),At(String(u.depth_3d??5))):Y==="DELETE_SECTOR"&&Rn((mt=Lt[0])!=null&&mt.id?String(Lt[0].id):"")},Hn=async Y=>{Y.preventDefault(),V(""),$(!0);try{M==="CREATE_UNIT"?await v({name:ge,code:ye,unit_type:Le,neighborhood:Oe,address:F,create_default_sectors:T,corporate_template:Le==="SEDE"?T:!1}):M==="EDIT_UNIT"&&l?await S(l.id,{name:ge,code:ye,unit_type:Le,neighborhood:Oe,address:F}):M==="DELETE_UNIT"&&l?await G(l.id,{target_unit_id:I?Number(I):void 0}):M==="CREATE_SECTOR"&&l?await P(l.id,{name:ue,code:je,room_theme:He,floor_level:Number(Rt||1),auto_size:Ge,...Ge?{}:{width_3d:Number(Ze||9),depth_3d:Number(rt||5)},...Dt?{}:{bounds_x:U===""?void 0:Number(U),bounds_z:Ye===""?void 0:Number(Ye)}}):M==="EDIT_SECTOR"&&u?await L(u.id,{name:ue,code:je,room_theme:He,floor_level:Number(Rt||1),width_3d:Number(Ze||9),depth_3d:Number(rt||5),bounds_x:U===""?void 0:Number(U),bounds_z:Ye===""?void 0:Number(Ye)}):M==="DELETE_SECTOR"&&u&&await J(u.id,{target_sector_id:jt?Number(jt):void 0}),m()}catch(Ve){V((Ve==null?void 0:Ve.message)||"Não foi possível concluir a operação.")}finally{$(!1)}},mr=M==="EDIT_SECTOR"||M==="DELETE_SECTOR",Ar={CREATE_UNIT:"Cadastrar Nova Unidade de Saúde",EDIT_UNIT:`Editar Unidade — ${ce((l==null?void 0:l.name)||"")}`,DELETE_UNIT:`Excluir Unidade — ${ce((l==null?void 0:l.name)||"")}`,CREATE_SECTOR:`Novo Setor em ${ce((l==null?void 0:l.name)||"Unidade")}`,EDIT_SECTOR:`Editar Setor — ${ce((u==null?void 0:u.name)||"")}`,DELETE_SECTOR:`Excluir Setor — ${ce((u==null?void 0:u.name)||"")}`}[M];return r.jsx(bv,{onClick:()=>!k&&m(),children:r.jsxs(vv,{onClick:Y=>Y.stopPropagation(),role:"dialog","aria-modal":"true",children:[r.jsxs(wv,{children:[r.jsxs("div",{children:[r.jsxs("div",{className:"m-kicker",children:["ESTRUTURA DA REDE // ",l?ce(l.code):"RMM"]}),r.jsx("div",{className:"m-title",children:Ar})]}),r.jsx(Sv,{type:"button",onClick:()=>!k&&m(),title:"Fechar",children:"✕"})]}),mr?r.jsxs(Fm,{children:[r.jsx(yi,{type:"button",$active:M==="EDIT_SECTOR",onClick:()=>Tt("EDIT_SECTOR"),children:"Editar Setor"}),r.jsx(yi,{type:"button",$danger:!0,$active:M==="DELETE_SECTOR",onClick:()=>Tt("DELETE_SECTOR"),children:"Excluir Setor"})]}):r.jsxs(Fm,{children:[r.jsx(yi,{type:"button",$active:M==="CREATE_UNIT",onClick:()=>Tt("CREATE_UNIT"),children:"+ Nova Unidade"}),l&&r.jsxs(r.Fragment,{children:[r.jsx(yi,{type:"button",$active:M==="CREATE_SECTOR",onClick:()=>Tt("CREATE_SECTOR"),children:"+ Novo Setor"}),r.jsx(yi,{type:"button",$active:M==="EDIT_UNIT",onClick:()=>Tt("EDIT_UNIT"),children:"Editar Unidade"}),r.jsx(yi,{type:"button",$danger:!0,$active:M==="DELETE_UNIT",onClick:()=>Tt("DELETE_UNIT"),children:"Excluir Unidade"})]})]}),r.jsxs(jv,{onSubmit:Hn,children:[q&&r.jsx(Ca,{$tone:"danger",children:q}),(M==="CREATE_UNIT"||M==="EDIT_UNIT")&&r.jsxs(r.Fragment,{children:[r.jsxs(bi,{$cols:"2fr 1fr",children:[r.jsxs(In,{children:[r.jsx("label",{children:"Nome da Unidade de Saúde *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: USF Camela / UPA Ipojuca",value:ge,onChange:Y=>{const Ve=Y.target.value;te(Ve),!We&&M==="CREATE_UNIT"&&A(Lm(Ve,"UNI"))}})]}),r.jsxs(In,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única"})]}),r.jsx("input",{type:"text",placeholder:"Ex: USF-CAM",value:ye,onChange:Y=>{ve(!0),A(Y.target.value.toUpperCase())}})]})]}),r.jsxs(bi,{$cols:"1fr 1fr",children:[r.jsxs(In,{children:[r.jsx("label",{children:"Tipo de Estabelecimento"}),r.jsx("select",{value:Le,onChange:Y=>ae(Y.target.value),children:xv.map(Y=>r.jsx("option",{value:Y.value,children:Y.label},Y.value))})]}),r.jsxs(In,{children:[r.jsxs("label",{children:["Bairro / Distrito",r.jsx("span",{className:"hint",children:"Filtro da navbar"})]}),r.jsx("input",{type:"text",list:"rmm-ipojuca-neighborhoods",placeholder:"Ex: Camela, Nossa Senhora do Ó...",value:Oe,onChange:Y=>it(Y.target.value)}),r.jsx("datalist",{id:"rmm-ipojuca-neighborhoods",children:H.map(Y=>r.jsx("option",{value:Y},Y))})]})]}),r.jsxs(In,{children:[r.jsx("label",{children:"Endereço / Referência"}),r.jsx("input",{type:"text",placeholder:"Ex: Av. Principal, próximo à praça central",value:F,onChange:Y=>Te(Y.target.value)})]}),M==="CREATE_UNIT"&&r.jsxs(Du,{children:[r.jsx("input",{type:"checkbox",checked:T,onChange:Y=>W(Y.target.checked)}),r.jsx("span",{children:Le==="SEDE"?"Gerar planta empresarial pronta (2 andares · 8 salas corporativas: Recepção, Regulação, Vigilância, TI, Gabinete, Reuniões, Financeiro e RH)":"Criar planta inicial com 4 setores padrão (Recepção, Consultório, Farmácia e Adm)"})]}),M==="EDIT_UNIT"&&l&&me&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(45, 106, 79, 0.25)",background:"rgba(45, 106, 79, 0.05)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Edifício Empresarial (2 andares):"})," configura esta unidade como"," ",r.jsx("code",{children:"SEDE"})," e adiciona salas corporativas no 1º e 2º andar preservando setores que já possuem PCs."]}),r.jsx("button",{type:"button",disabled:k,onClick:async()=>{$(!0),V("");try{await me(l.id),m()}catch(Y){V((Y==null?void 0:Y.message)||"Falha ao aplicar planta empresarial.")}finally{$(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #2D6A4F",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Aplicar planta 2 andares"})]}),M==="EDIT_UNIT"&&l&&(l.sectors||[]).length>=2&&X&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(51, 65, 85, 0.22)",background:"rgba(51, 65, 85, 0.04)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Balancear corredores da planta:"})," redistribui automaticamente as"," ",(l.sectors||[]).length," salas em corredores simétricos (com galeria de ligação em 1ª Pessoa), preservando todos os computadores e nomes."]}),r.jsx("button",{type:"button",disabled:k,"data-modal-reorganize":"true",onClick:async()=>{$(!0),V("");try{await X(l.id),m()}catch(Y){V((Y==null?void 0:Y.message)||"Falha ao reorganizar corredores da planta.")}finally{$(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #334155",background:"#FFFFFF",color:"#242925",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Reorganizar corredores"})]})]}),M==="DELETE_UNIT"&&l&&r.jsxs(r.Fragment,{children:[sn.length===0?r.jsxs(Ca,{$tone:"danger",children:["Esta é a única unidade ativa no painel. Crie outra unidade antes de excluir"," ",r.jsx("strong",{children:ce(l.name)}),"."]}):r.jsxs(Ca,{$tone:"warning",children:["A unidade ",r.jsx("strong",{children:ce(l.name)})," possui"," ",r.jsxs("strong",{children:[(l.sectors||[]).length," setor(es)"]})," e"," ",r.jsxs("strong",{children:[Xn," computador(es)"]})," vinculados. Esta ação remove permanentemente a unidade e todos os seus setores."]}),sn.length>0&&Xn>0&&r.jsxs(In,{children:[r.jsx("label",{children:"Realocar computadores existentes para qual unidade?"}),r.jsx("select",{value:I,onChange:Y=>g(Y.target.value),required:!0,children:sn.map(Y=>r.jsxs("option",{value:Y.id,children:["[",Y.code,"] ",ce(Y.name)]},Y.id))})]})]}),(M==="CREATE_SECTOR"||M==="EDIT_SECTOR")&&r.jsxs(r.Fragment,{children:[r.jsxs(bi,{$cols:"2fr 1fr",children:[r.jsxs(In,{children:[r.jsx("label",{children:"Nome do Setor *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: Sala de Vacina, Consultório 02, CPD",value:ue,onChange:Y=>{const Ve=Y.target.value;pe(Ve),!le&&M==="CREATE_SECTOR"&&Pe(Lm(Ve,"SETOR"))}})]}),r.jsxs(In,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única na unidade"})]}),r.jsx("input",{type:"text",placeholder:"Ex: VAC-01",value:je,onChange:Y=>{xe(!0),Pe(Y.target.value.toUpperCase())}})]})]}),r.jsx(bi,{$cols:"1fr",children:r.jsxs(In,{children:[r.jsxs("label",{children:["Pavimento (Andar)",r.jsx("span",{className:"hint",children:"Permite prédios empresariais de 2+ andares"})]}),r.jsx("select",{value:Rt,onChange:Y=>pt(Number(Y.target.value)),children:yv.map(Y=>r.jsx("option",{value:Y.value,children:Y.label},Y.value))})]})}),r.jsxs(In,{children:[r.jsxs("label",{children:["Estilo do Ambiente & Mobiliário 3D",r.jsx("span",{className:"hint",children:"Salas empresariais ou clínicas"})]}),r.jsx(Nv,{children:((l==null?void 0:l.unit_type)==="SEDE"?Fu:[...Fu.filter(Y=>Y.group==="CLINIC"),...Fu.filter(Y=>Y.group==="CORP")]).map(Y=>r.jsxs(kv,{type:"button",$selected:He===Y.value,onClick:()=>Fe(Y.value),children:[r.jsx("div",{className:"t-code",children:Y.value}),r.jsx("div",{className:"t-name",children:Y.label}),r.jsx("div",{className:"t-desc",children:Y.desc})]},Y.value))})]}),r.jsx(Ev,{type:"button",onClick:()=>Vt(Y=>!Y),children:Ue?"▾ Ocultar layout e medidas 3D":"▸ Layout e medidas 3D (Avançado)"}),Ue&&r.jsxs(_v,{children:[M==="CREATE_SECTOR"&&r.jsxs(Du,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:Dt,onChange:Y=>Ke(Y.target.checked)}),r.jsx("span",{children:"Posicionar automaticamente no próximo espaço livre da planta (sem colisão)"})]}),M==="CREATE_SECTOR"&&r.jsxs(Du,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:Ge,onChange:Y=>Xe(Y.target.checked)}),r.jsx("span",{children:"Tamanho automático — a sala assume a medida predominante da unidade e encaixa na malha existente"})]}),r.jsxs(bi,{$cols:"repeat(2, 1fr)",children:[r.jsxs(In,{children:[r.jsx("label",{children:"Largura da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"4",max:"24",value:Ze,disabled:M==="CREATE_SECTOR"&&Ge,onChange:Y=>on(Y.target.value)})]}),r.jsxs(In,{children:[r.jsx("label",{children:"Profundidade da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"3.5",max:"16",value:rt,disabled:M==="CREATE_SECTOR"&&Ge,onChange:Y=>At(Y.target.value)})]})]}),(!Dt||M==="EDIT_SECTOR")&&r.jsxs(bi,{$cols:"repeat(2, 1fr)",children:[r.jsxs(In,{children:[r.jsx("label",{children:"Posição X Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:U,placeholder:"-4.5, 4.5, 13.5...",onChange:Y=>De(Y.target.value)})]}),r.jsxs(In,{children:[r.jsx("label",{children:"Posição Z Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:Ye,placeholder:"-3.5 (Norte) ou 3.5 (Sul)",onChange:Y=>_t(Y.target.value)})]})]})]})]}),M==="DELETE_SECTOR"&&u&&r.jsxs(r.Fragment,{children:[Lt.length===0&&Ot>0?r.jsxs(Ca,{$tone:"danger",children:["O setor ",r.jsx("strong",{children:ce(u.name)})," é o único setor desta unidade e contém ",r.jsxs("strong",{children:[Ot," computador(es)"]}),". Crie outro setor antes de excluí-lo para permitir a transferência."]}):r.jsxs(Ca,{$tone:"warning",children:["Confirma a exclusão do setor"," ",r.jsx("strong",{children:ce(u.name)})," (",u.code,") da unidade ",r.jsx("strong",{children:ce((l==null?void 0:l.name)||"")}),"?",Ot>0?` Os ${Ot} computador(es) alocados serão transferidos para o setor selecionado abaixo.`:" Este setor não possui computadores alocados."]}),Lt.length>0&&Ot>0&&r.jsxs(In,{children:[r.jsx("label",{children:"Transferir computadores deste setor para:"}),r.jsx("select",{value:jt,onChange:Y=>Rn(Y.target.value),required:!0,children:Lt.map(Y=>r.jsxs("option",{value:Y.id,children:["[",Y.code,"] ",ce(Y.name)]},Y.id))})]})]}),r.jsxs(Cv,{children:[r.jsx(Dm,{type:"button",onClick:()=>!k&&m(),disabled:k,children:"Cancelar"}),r.jsx(Dm,{type:"submit",$variant:M==="DELETE_UNIT"||M==="DELETE_SECTOR"?"danger":"primary",disabled:k||M==="DELETE_UNIT"&&sn.length===0||M==="DELETE_SECTOR"&&Lt.length===0&&Ot>0,children:k?"Processando...":M==="CREATE_UNIT"?"Criar Unidade":M==="EDIT_UNIT"?"Salvar Unidade":M==="DELETE_UNIT"?"Confirmar Exclusão da Unidade":M==="CREATE_SECTOR"?"Criar Setor 3D":M==="EDIT_SECTOR"?"Salvar Setor":"Confirmar Exclusão do Setor"})]})]})]})})}const sc=.38,Bm=.35,Hg=1.24,Iv=.18,Rv=3.25;function Ir(e){const o=Math.round(Number((e==null?void 0:e.floor_level)||1));return!Number.isFinite(o)||o<1?1:Math.min(5,o)}function Ug(e=1){return(Math.max(1,Math.round(Number(e||1))||1)-1)*Rv}function vi(e=[]){const o=new Set;for(const i of e)o.add(Ir(i));return o.size===0?[1]:Array.from(o).sort((i,l)=>i-l)}function Wg(e){const o=Number(e.bounds_x||0),i=Number(e.bounds_z||0),l=Number(e.width_3d||9),u=Number(e.depth_3d||5),p=l/2,m=u/2,v=Ir(e);return{id:Number(e.id),name:e.name||e.code||`Setor ${e.id}`,roomTheme:String(e.room_theme||"").trim().toUpperCase(),floorLevel:v,floorY:Ug(v),bx:o,bz:i,w:l,d:u,hw:p,hd:m,x0:o-p,x1:o+p,z0:i-m,z1:i+m}}function za(e,o,i,l){return Math.min(o,l)-Math.max(e,i)}function Bu(e,o,i=[]){const l=i.map(([m,v])=>[Math.max(e,m),Math.min(o,v)]).filter(([m,v])=>v-m>.04).sort((m,v)=>m[0]-v[0]),u=[];let p=e;for(const[m,v]of l)m-p>.04&&u.push([p,m]),p=Math.max(p,v);return o-p>.04&&u.push([p,o]),u}function Vg(e=[],o=1){var K;if(!e.length)return{boxes:[],neighborsBySector:new Map,horizontalBands:[],transversalBands:[],corridorBands:[],doors:[],doorBySector:new Map,hasLayoutWarning:!1,layoutWarningReason:""};const i=e.map(Wg),l=((K=i[0])==null?void 0:K.floorLevel)||Number(o||1),u=new Map;for(const k of i){let $=!1,q=!1,V=!1,ge=!1;for(const te of i)te.id!==k.id&&(za(k.x0,k.x1,te.x0,te.x1)>Bm&&(Math.abs(te.z1-k.z0)<sc&&($=!0),Math.abs(te.z0-k.z1)<sc&&(q=!0)),za(k.z0,k.z1,te.z0,te.z1)>Bm&&(Math.abs(te.x1-k.x0)<sc&&(V=!0),Math.abs(te.x0-k.x1)<sc&&(ge=!0)));u.set(k.id,{north:$,south:q,west:V,east:ge})}const p=[...i].sort((k,$)=>k.bz-$.bz||k.bx-$.bx),m=[];for(const k of p){let $=m.find(q=>Math.abs(q.bz-k.bz)<.45);$||($={bz:k.bz,z0:k.z0,z1:k.z1,x0:k.x0,x1:k.x1,boxes:[]},m.push($)),$.boxes.push(k),$.z0=Math.min($.z0,k.z0),$.z1=Math.max($.z1,k.z1),$.x0=Math.min($.x0,k.x0),$.x1=Math.max($.x1,k.x1)}m.sort((k,$)=>k.z0-$.z0);const v=i.reduce((k,$)=>Math.min(k,$.x0),1/0),S=[];for(let k=0;k<m.length-1;k+=1){const $=m[k],q=m[k+1],V=q.z0-$.z1;V>=.8&&S.push({kind:"horizontal",x0:Math.min($.x0,q.x0),x1:Math.max($.x1,q.x1),z0:$.z1,z1:q.z0,width:V,isOpenNorthEdge:!1,isOpenSouthEdge:!1})}const G=S.length>0?Math.min(2.8,Math.max(1.8,S[0].width)):i.some(k=>k.w>=10)?2.2:2;if(m.length>=2)for(let k=0;k<m.length;k+=1){const $=m[k];if(S.some(te=>Math.abs($.z0-te.z1)<.55||Math.abs($.z1-te.z0)<.55))continue;const V=k>0&&Math.abs($.z0-m[k-1].z1)<.55,ge=k<m.length-1&&Math.abs(m[k+1].z0-$.z1)<.55;V&&!ge?S.push({kind:"horizontal",x0:Math.min(v,$.x0),x1:$.x1,z0:$.z1,z1:$.z1+G,width:G,isOpenNorthEdge:!1,isOpenSouthEdge:!0}):ge&&!V&&S.push({kind:"horizontal",x0:Math.min(v,$.x0),x1:$.x1,z0:$.z0-G,z1:$.z0,width:G,isOpenNorthEdge:!0,isOpenSouthEdge:!1})}S.sort((k,$)=>k.z0-$.z0),S.forEach((k,$)=>{k.index=$,S.length===1?k.label=l>1?`Corredor ${l}º Andar`:"Corredor Central":k.label=l>1?`Corredor ${$+1} (${l}º Andar)`:`Corredor ${$+1}`});const P=i.some(k=>{const $=u.get(k.id);return($==null?void 0:$.north)&&($==null?void 0:$.south)}),L=[];if(S.length>=2||S.length>=1&&P){const k=Math.min(2.5,Math.max(2,G));for(const V of S)V.x0=Math.min(V.x0,v);let $=Math.min(...S.map(V=>V.z0)),q=Math.max(...S.map(V=>V.z1));if(P)for(const V of i){const ge=u.get(V.id);ge!=null&&ge.north&&(ge!=null&&ge.south)&&($=Math.min($,V.z0),q=Math.max(q,V.z1))}L.push({kind:"transversal",index:0,label:l>1?`Galeria de Circulação (${l}º Andar)`:"Galeria de Circulação",x0:v-k,x1:v,z0:$,z1:q,width:k})}const J=[...S,...L],me=[],X=new Map;for(const k of i){const $=u.get(k.id)||{north:!1,south:!1,west:!1};let q=null;for(const V of S)if(!(za(k.x0,k.x1,V.x0,V.x1)<.5)){if(!$.south){const ge=Math.abs(k.z1-V.z0);ge<.6&&(!q||ge<q.distance)&&(q={distance:ge,side:"north",wallSide:"south",x:(k.x0+k.x1)/2,z:k.z1,corridorIndex:V.index})}if(!$.north){const ge=Math.abs(k.z0-V.z1);ge<.6&&(!q||ge<q.distance)&&(q={distance:ge,side:"south",wallSide:"north",x:(k.x0+k.x1)/2,z:k.z0,corridorIndex:V.index})}}if(!q&&!$.west&&L.length>0){const V=L[0];Math.abs(k.x0-V.x1)<.6&&za(k.z0,k.z1,V.z0,V.z1)>Hg&&(q={distance:Math.abs(k.x0-V.x1),side:"east",wallSide:"west",x:k.x0,z:(k.z0+k.z1)/2,corridorIndex:-1})}if(q){const V={id:k.id,x:q.x,z:q.z,side:q.side,wallSide:q.wallSide,corridorIndex:q.corridorIndex};me.push(V),X.set(k.id,V)}}let Z=!1,M="";if(P)Z=!0,M="Há salas empilhadas sem corredor entre elas neste pavimento.";else if(i.length>=2&&me.length<i.length)Z=!0,M="Algumas salas estão sem acesso direto a um corredor.";else if(i.length>=4)for(const k of S){const $=me.filter(V=>V.corridorIndex===k.index&&V.wallSide==="south").length,q=me.filter(V=>V.corridorIndex===k.index&&V.wallSide==="north").length;if(Math.abs($-q)>=2){Z=!0,M="Os lados do corredor estão desbalanceados neste pavimento.";break}}return{boxes:i,neighborsBySector:u,horizontalBands:S,transversalBands:L,corridorBands:J,doors:me,doorBySector:X,hasLayoutWarning:Z,layoutWarningReason:M}}function Hw(e=[],o=null,i=null,l=1){const u=Math.max(1,Math.round(Number(l||1))||1),p=e.filter(A=>Ir(A)===u),m=p.length>0?p:e,v=Ug(u),S=Vg(m,u),{boxes:G,horizontalBands:P,transversalBands:L,corridorBands:J,doors:me,doorBySector:X}=S,Z=[],M=new Map,K=Iv/2,k=Hg/2,$=(A,We,ve,Le)=>{We-A>.04&&Le-ve>.04&&Z.push({minX:A,maxX:We,minZ:ve,maxZ:Le})};for(const A of G){const We=X.get(A.id)||null,ve=(We==null?void 0:We.wallSide)||null,Le=ve==="south",ae=ve==="north",Oe=ve==="west";if(ae){const I=We.x;$(A.x0,I-k,A.z0-K,A.z0+K),$(I+k,A.x1,A.z0-K,A.z0+K)}else $(A.x0,A.x1,A.z0-K,A.z0+K);if(Le){const I=We.x;$(A.x0,I-k,A.z1-K,A.z1+K),$(I+k,A.x1,A.z1-K,A.z1+K)}else $(A.x0,A.x1,A.z1-K,A.z1+K);if(Oe){const I=We.z;$(A.x0-K,A.x0+K,A.z0,I-k),$(A.x0-K,A.x0+K,I+k,A.z1)}else $(A.x0-K,A.x0+K,A.z0,A.z1);$(A.x1-K,A.x1+K,A.z0,A.z1);const it=A.roomTheme==="MEET";let F=A.bx,Te=A.bz,T=A.bx,W=A.bz;Oe?(F=A.x0+Math.min(1.02,A.w*.2),Te=A.bz,T=A.bx+A.w*.25,W=A.bz):ae?(F=We?We.x:A.bx,Te=A.z0+Math.min(1.02,A.d*.22),T=it?A.bx:F,W=A.bz+A.d*.28):(F=We?We.x:A.bx,Te=A.z1-Math.min(1.02,A.d*.22),T=it?A.bx:F,W=A.bz-A.d*.28),M.set(A.id,{sectorId:A.id,name:A.name,floorLevel:A.floorLevel,floorY:A.floorY,doorWallSide:ve,entry:[F,A.floorY+1.62,Te],lookAt:[T,A.floorY+1.32,W],box:A})}const q=L[0]||null;for(const A of P){!!q&&Math.abs(A.x0-q.x1)<.45&&za(A.z0,A.z1,q.z0,q.z1)>.6||$(A.x0-K,A.x0+K,A.z0,A.z1),$(A.x1-K,A.x1+K,A.z0,A.z1);const ve=G.filter(ae=>Math.abs(ae.z1-A.z0)<.45).map(ae=>[ae.x0,ae.x1]);for(const[ae,Oe]of Bu(A.x0,A.x1,ve))$(ae,Oe,A.z0-K,A.z0+K);const Le=G.filter(ae=>Math.abs(ae.z0-A.z1)<.45).map(ae=>[ae.x0,ae.x1]);for(const[ae,Oe]of Bu(A.x0,A.x1,Le))$(ae,Oe,A.z1-K,A.z1+K)}for(const A of L){$(A.x0-K,A.x0+K,A.z0,A.z1),$(A.x0,A.x1,A.z0-K,A.z0+K),$(A.x0,A.x1,A.z1-K,A.z1+K);const We=[...P.filter(ve=>Math.abs(ve.x0-A.x1)<.45).map(ve=>[ve.z0,ve.z1]),...G.filter(ve=>Math.abs(ve.x0-A.x1)<.45).map(ve=>[ve.z0,ve.z1])];for(const[ve,Le]of Bu(A.z0,A.z1,We))$(A.x1-K,A.x1+K,ve,Le)}let V=1/0,ge=-1/0,te=1/0,ye=-1/0;for(const A of G)V=Math.min(V,A.x0),ge=Math.max(ge,A.x1),te=Math.min(te,A.z0),ye=Math.max(ye,A.z1);for(const A of J)V=Math.min(V,A.x0),ge=Math.max(ge,A.x1),te=Math.min(te,A.z0),ye=Math.max(ye,A.z1);return Number.isFinite(V)||(V=-9,ge=9,te=-6,ye=6),{floorLevel:u,baseY:v,topology:S,horizontalBands:P,transversalBands:L,corridorBands:J,doors:me,wallColliders:Z,roomEntries:M,roomBoxes:G,walkBounds:{minX:V+.32,maxX:ge-.32,minZ:te+.32,maxZ:ye-.32}}}function Uw(e,o,i=[],l=[],u=null){const p=u!=null?i.filter(m=>Ir(m)===Number(u)):i;for(const m of p){const v=Wg(m);if(e>=v.x0&&e<=v.x1&&o>=v.z0&&o<=v.z1)return{type:"SECTOR",sectorId:v.id,name:v.name,floorLevel:v.floorLevel}}for(const m of l)if(e>=m.x0&&e<=m.x1&&o>=m.z0&&o<=m.z1)return{type:"CORRIDOR",sectorId:null,name:m.label||(u&&Number(u)>1?`Corredor ${u}º Andar`:"Corredor Central"),floorLevel:Number(u||1)};return{type:"EXTERIOR",sectorId:null,name:"Área Externa",floorLevel:Number(u||1)}}const Av=ds(()=>cs(()=>import("./DigitalTwin3D-qhLOaoTD.js"),__vite__mapDeps([0,1])).then(e=>({default:e.DigitalTwin3D}))),Tv=ds(()=>cs(()=>import("./ModelShowcase-C0WY0ykn.js"),__vite__mapDeps([2,1]))),Pv=ds(()=>cs(()=>import("./InventoryView-6osJqefv.js"),__vite__mapDeps([3,4])).then(e=>({default:e.InventoryView}))),Mv=ds(()=>cs(()=>import("./MonitoringAuditView-CCXZmqIX.js"),__vite__mapDeps([5,6])).then(e=>({default:e.MonitoringAuditView}))),zv=ds(()=>cs(()=>import("./SettingsView-3NIDYEbY.js"),__vite__mapDeps([7,6])).then(e=>({default:e.SettingsView}))),Lv=ds(()=>cs(()=>import("./NetworkOverviewView-CwferYDs.js"),__vite__mapDeps([8,4])).then(e=>({default:e.NetworkOverviewView}))),Ov=ds(()=>cs(()=>import("./AnalyticsDashboardView-BFkVlTJs.js"),[]).then(e=>({default:e.AnalyticsDashboardView}))),Fv=ds(()=>cs(()=>import("./MessagesInboxView-BMrSwMiu.js"),[])),Hu={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão",DEMO:"Teste (Demo)"};function Nc(e){return String(e||"Operador").replace(/\s*\((Admin\s*N2|Suporte\s*N1|Tech\s*N1|Gest[aã]o|Viewer|Teste|Demo)\)\s*$/i,"").trim()}function Hm(e){const o=Nc(e).split(/\s+/).filter(Boolean);return o.length===0?"TI":o.length===1?o[0].slice(0,2).toUpperCase():`${o[0][0]}${o[o.length-1][0]}`.toUpperCase()}const Dv=N.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 10;
  display: flex;
  flex-direction: column;
`,Bv=N.header`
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
`,Hv=N.nav`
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
`,zs=N.button`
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
`,Uv=N.main`
  pointer-events: auto;
  flex: 1;
  min-height: 0;
  overflow-y: ${({$lockScroll:e})=>e?"hidden":"auto"};
  overflow-x: hidden;
  background: ${({theme:e})=>e.colors.bgCanvas};

  @media (max-width: 767px) {
    padding-bottom: calc(58px + env(safe-area-inset-bottom, 0px));
  }
`,Wv=N.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,Um=N.div`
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
`,ic=N.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({$color:e})=>e||"#2D6A4F"};
  display: inline-block;
  flex-shrink: 0;
`,Vv=N.nav`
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
`;const Gv=N.div`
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
`;const Uu=N.button`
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
`,qv=N.div`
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
`,Kv=N.button`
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
`,Yv=N.div`
  position: fixed;
  inset: 0;
  z-index: 80;
  background: rgba(15, 23, 42, 0.36);
  backdrop-filter: blur(2px);
  display: flex;
  justify-content: flex-end;
  pointer-events: auto;
`,Qv=N.aside`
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
`,ur=N.button`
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
`,Xv=N.nav`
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
`,$a=N.button`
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
`,jo=N.span`
  width: 1px;
  height: 20px;
  background: ${({theme:e})=>e.colors.borderSubtle};
  display: inline-block;
  flex-shrink: 0;

  @media (max-width: 1023px) {
    display: none;
  }
`,Jv=N.div`
  position: relative;
  display: inline-flex;
  align-items: center;
`,Zv=N.button`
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
`,ew=N.div`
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
`,ac=N.button`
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
`,tw=N.button`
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
`,nw=N.div`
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
`,rw=N.div`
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
`,ow=N.button`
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
`,sw=N.div`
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
`,iw=N.div`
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
`,aw=N.div`
  display: none;

  @media (max-width: 1023px) {
    display: block;
    position: fixed;
    inset: 52px 0 0 0;
    z-index: 53;
    background: rgba(15, 23, 42, 0.28);
    pointer-events: auto;
  }
`,lw=N.button`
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
`,cw=N.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  pointer-events: none;
  flex-shrink: 0;
`,dw=N.div`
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
`,uw=N.button`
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
`,pw=N.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px solid rgba(30, 36, 32, 0.07);
`,Wu=N.button`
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
`,Wm=N.div`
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
`,rn=N.button`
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
`,fw=N.div`
  flex: 1;
  min-height: 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  pointer-events: none;
  overflow: hidden;
`,hw=N.button`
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
`,mw=N.aside`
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
`,Vu=N.section`
  padding: 14px 16px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};

  &:last-child {
    border-bottom: none;
  }
`,Gu=N.div`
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
`,gw=N.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
`,lc=N.div`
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
`,qu=N.button`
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
`,cc=N.button`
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
`,xw=N.div`
  display: flex;
  flex-direction: column;
`,yw=N.div`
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
`,bw=N.button`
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
`,Vm=N.p`
  font-size: 0.76rem;
  color: ${({theme:e})=>e.colors.textSecondary};
  line-height: 1.45;
`,vw=N.div`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;
`,ww=N.button`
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
`,Sw=N.footer`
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
`,jw=N.div`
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
`,Nw=N.button`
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
`;const pp=N.div`
  position: fixed;
  inset: 0;
  background: ${({theme:e})=>e.colors.bgCanvas};
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,kw=N.aside`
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
`,Gm=86400;function Ku(e,o){if(!e)return{isInactive24h:!1,mode:null,seconds:0};const i=e.health_status==="OFFLINE",l=e.last_seen_at?Math.max(0,Math.floor((o-new Date(e.last_seen_at).getTime())/1e3)):0,u=Math.max(0,Math.floor(Number(e.idle_seconds||0)));return i&&l>=Gm?{isInactive24h:!0,mode:"OFFLINE",seconds:l}:!i&&u>=Gm?{isInactive24h:!0,mode:"IDLE",seconds:u}:{isInactive24h:!1,mode:null,seconds:i?l:u}}function wi(e){const o=Math.max(0,Math.floor(Number(e||0)));if(o<60)return`${o}s`;const i=Math.floor(o/60);if(i<60)return`${i}m`;const l=Math.floor(i/60);return l<24?`${l}h ${i%60}m`:`${Math.floor(l/24)}d ${l%24}h`}const fp="rmm.authToken";function qm(){try{return window.sessionStorage.getItem(fp)||null}catch{return null}}function Yu(e){try{e?window.sessionStorage.setItem(fp,e):window.sessionStorage.removeItem(fp)}catch{}}function _w(){const e=y.useMemo(()=>{const o=new URLSearchParams(window.location.search);return o.get("showcase")!=="1"?null:{angle:o.get("angle")||"iso"}},[]);return e?r.jsxs(mc,{theme:de,children:[r.jsx(gc,{}),r.jsx(y.Suspense,{fallback:r.jsx(pp,{children:"Carregando cena de homologação 3D..."}),children:r.jsx(Tv,{angle:e.angle})})]}):r.jsx(Ew,{})}function Ew(){var Ys,Oo,Xa,Bi,Hi,Ui,Wi,Vi,po,Ja,Za,el,Gi,qi,Fo,Do,tl,ws,nl,Ki,Qs,Xs,Yi,Qi,Xi,rl;const[e,o]=y.useState({token:null,user:null,checking:!0}),[i,l]=y.useState(""),[u,p]=y.useState(!1),[m,v]=y.useState(!1),[S,G]=y.useState(""),[P,L]=y.useState(0),J=y.useRef(null),me=y.useRef(null),[X,Z]=y.useState([]),[M,K]=y.useState(1),[k,$]=y.useState([]),[q,V]=y.useState("MAP"),[ge,te]=y.useState(null),[ye,A]=y.useState(null),[We,ve]=y.useState(null),[Le,ae]=y.useState(null),[Oe,it]=y.useState(null),[F,Te]=y.useState(null),[T,W]=y.useState(null),[I,g]=y.useState(null),[H,ue]=y.useState(null),[pe,je]=y.useState(null),[Pe,le]=y.useState([]),[xe,He]=y.useState([]),[Fe,Rt]=y.useState([]),[pt,Dt]=y.useState(!1),[Ke,Ge]=y.useState("ISO"),[Xe,Ue]=y.useState("ALL"),[Vt,U]=y.useState(0),De=y.useRef(Ke);De.current=Ke;const[Ye,_t]=y.useState(()=>{var h;try{const E=window.localStorage.getItem("rmm.twinQuality");if(E==="FAST"||E==="BALANCED"||E==="HIGH")return E;const x=Number(((h=window.navigator)==null?void 0:h.hardwareConcurrency)||8);return x<=2?"FAST":x<=4?"BALANCED":"HIGH"}catch{return"BALANCED"}}),[Ze,on]=y.useState(()=>{try{return window.localStorage.getItem("pulso_rmm_map_label_mode")==="HOST"?"HOST":"USER"}catch{return"USER"}}),rt=y.useCallback(h=>{const E=h==="HOST"?"HOST":"USER";on(E);try{window.localStorage.setItem("pulso_rmm_map_label_mode",E)}catch{}},[]),[At,jt]=y.useState("ALL"),[Rn,sn]=y.useState(null),[Lt,Ot]=y.useState(0),[Xn,Bn]=y.useState(0),[hn,Tt]=y.useState([]),[Hn,mr]=y.useState([]),[Ar,et]=y.useState(0),[Y,Ve]=y.useState(0),[mt,Ws]=y.useState(0),[Tr,to]=y.useState(0),[gr,no]=y.useState(0),[Pr,xr]=y.useState(null),[Mr,ro]=y.useState(null),[an,bt]=y.useState(null),[Bt,oo]=y.useState({latestId:0,ids:[]}),[zr,Lr]=y.useState(null),[wn,yr]=y.useState("TARIFF"),[us,dt]=y.useState({}),[so,Q]=y.useState(null),[ps,Jn]=y.useState(null),[Vs,Un]=y.useState(null),[ln,Or]=y.useState(null),[io,ut]=y.useState(null),[cn,ft]=y.useState(!1),[ao,Wn]=y.useState(()=>{try{return window.innerWidth>1023}catch{return!0}}),[Fr,lo]=y.useState(()=>{try{const h=window.localStorage.getItem("rmm.topControlsCollapsed");return h==="0"||h==="1"?h==="1":window.innerWidth<=767}catch{return!1}}),[br,dn]=y.useState(""),[Zn,mn]=y.useState(()=>{try{const h=window.localStorage.getItem("rmm.dockCollapsed");return h==="0"||h==="1"?h==="1":window.innerWidth<=1023||window.innerHeight<=640}catch{return!1}}),[er,Eo]=y.useState(()=>{try{const h=window.localStorage.getItem("rmm.leftRailCollapsed");return h==="0"||h==="1"?h==="1":window.innerWidth<=1366}catch{return!1}}),Co=y.useRef(M),gn=y.useRef(I),co=y.useRef(null),An=y.useRef(((Ys=e.user)==null?void 0:Ys.role)||null);y.useEffect(()=>{var h;An.current=((h=e.user)==null?void 0:h.role)||null},[(Oo=e.user)==null?void 0:Oo.role]),y.useEffect(()=>{Co.current=M},[M]),y.useEffect(()=>{gn.current=I},[I]),y.useEffect(()=>{var h;co.current=(h=pe==null?void 0:pe.machine)!=null&&h.id?Number(pe.machine.id):null},[(Xa=pe==null?void 0:pe.machine)==null?void 0:Xa.id]);const[tr,$o]=y.useState(()=>{try{return window.localStorage.getItem("rmm.neighborhoodFilter")||"ALL"}catch{return"ALL"}});y.useEffect(()=>{try{window.localStorage.setItem("rmm.neighborhoodFilter",tr||"ALL")}catch{}},[tr]),y.useEffect(()=>{try{window.localStorage.setItem("rmm.dockCollapsed",Zn?"1":"0")}catch{}},[Zn]),y.useEffect(()=>{try{window.localStorage.setItem("rmm.topControlsCollapsed",Fr?"1":"0")}catch{}},[Fr]),y.useEffect(()=>{try{window.localStorage.setItem("rmm.leftRailCollapsed",er?"1":"0")}catch{}},[er]);const[nr,fs]=y.useState(Date.now()),[Io,hs]=y.useState(()=>Date.now()),[Vn,Gs]=y.useState({furniture:!0,labels:!0}),[Jt,tt]=y.useState({isOpen:!1,mode:"CREATE_UNIT",targetSector:null}),rr=y.useCallback((h="")=>{const E=qm();E&&Ce.logout(E),Yu(null),o({token:null,user:null,checking:!1}),Dt(!1),Z([]),$([]),V("MAP"),je(null),le([]),Rt([]),l(h)},[]),Dr=y.useCallback(async()=>{if(e.token)try{await Ce.downloadAgentInstaller(e.token)}catch(h){(h==null?void 0:h.status)===401&&rr("Sua sessão expirou. Faça login novamente.")}},[e.token,rr]),Ro=y.useCallback(async(h,E)=>{const x=await Ce.login(h,E);return Yu(x.token),l(""),o({token:x.token,user:x.user,checking:!1}),x},[]);y.useEffect(()=>{const h=qm();if(!h){o({token:null,user:null,checking:!1});return}Ce.getMe(h).then(E=>{o({token:h,user:E.user,checking:!1})}).catch(()=>{Yu(null),o({token:null,user:null,checking:!1})})},[]);const vr=((Bi=e.user)==null?void 0:Bi.role)==="ADMIN_N2"||((Hi=e.user)==null?void 0:Hi.role)==="TECH_N1",Gn=(h,E=null)=>{tt({isOpen:!0,mode:h,targetSector:E})},ms=()=>{tt(h=>({...h,isOpen:!1}))};y.useEffect(()=>{const h=setInterval(()=>fs(Date.now()),1e3),E=setInterval(()=>hs(Date.now()),3e4);return()=>{clearInterval(h),clearInterval(E)}},[]);const uo=h=>{Gs(E=>({...E,[h]:!E[h]}))},Sn=y.useRef(null),Tn=y.useRef(0),jn=y.useRef(0),Nn=y.useCallback(h=>{h&&(Sn.current&&clearTimeout(Sn.current),Sn.current=setTimeout(()=>{Sn.current=null,Ce.getUnits(h).then(E=>Z(E.units||[])).catch(()=>{})},2500))},[]),w=y.useCallback(async(h,E,x,{forceHeavy:_=!1}={})=>{try{const D=_||Date.now()-jn.current>=6e4,[be,we,Zt,Et,Mt,Wr,Bo,Ss]=await Promise.all([Ce.getUnits(h),Ce.getMachines(h),D?Ce.getTaskCatalog(h):Promise.resolve(null),Ce.getAlerts(h),Ce.getNetworkDevices(h).catch(()=>({devices:[],open_alerts:[]})),D?Ce.getEnergyOverview(h,{days:30}).catch(()=>null):Promise.resolve(null),D?Ce.getHealthThresholds(h).catch(()=>null):Promise.resolve(null),An.current==="ADMIN_N2"?Ce.getInventoryChanges(h,{category:"HARDWARE",limit:200}).catch(()=>null):Promise.resolve(null)]);D&&(jn.current=Date.now());const Ho=we.machines||[];if(Z(be.units||[]),$(Ho),Zt!=null&&Zt.tasks&&He(Zt.tasks),Rt(Et.alerts||[]),Tt(Mt.devices||[]),mr(Mt.open_alerts||[]),Ss){const Vr=(Ss.changes||[]).map(js=>Number(js.id||0)).filter(js=>js>0),Gr=Math.max(Number(Ss.latest_hardware_change_id||0),Vr.length>0?Math.max(...Vr):0);oo({latestId:Gr,ids:Vr})}if(Bo!=null&&Bo.thresholds&&Lr(Bo.thresholds),Wr!=null&&Wr.by_unit){const Vr={};for(const Gr of Wr.by_unit)Vr[Number(Gr.unit_id)]=Gr;dt(Vr)}}catch(D){if((D==null?void 0:D.status)===401){rr("Sua sessão expirou. Faça login novamente.");return}throw D}},[rr]);y.useEffect(()=>{e.token&&Ce.getAgentVersionInfo().then(h=>te(h)).catch(()=>{})},[e.token]),y.useEffect(()=>{if(!e.token)return;const h=e.token,E=t1(h,{onConnect:()=>Dt(!0),onDisconnect:()=>Dt(!1),onMachineUpdated:x=>{const _=Number(Co.current),D=Number(x.unit_id),be=_>0&&D===_;$(we=>we.some(Et=>Et.id===x.id)?we.map(Et=>Et.id===x.id?x:Et):[...we,x]),Number(x.is_revoked)===1&&Number(gn.current)===Number(x.id)&&(g(null),Wn(!1)),je(we=>!we||!we.machine?we:we.machine.id===x.id?!be||Number(x.is_revoked)===1?null:{...we,machine:x}:we),Nn(h)},onMachineDeleted:({id:x})=>{$(_=>_.filter(D=>D.id!==Number(x))),je(_=>{var D;return((D=_==null?void 0:_.machine)==null?void 0:D.id)===Number(x)?null:_}),Nn(h)},onMachineSoftwareUpdated:x=>{if(to(_=>_+1),x!=null&&x.machine_id){const _=Number(x.machine_id);$(D=>D.map(be=>Number(be.id)===_?{...be,software_count:typeof x.software_count=="number"?x.software_count:be.software_count,software_updated_at:x.software_updated_at||be.software_updated_at}:be)),je(D=>D!=null&&D.machine&&Number(D.machine.id)===_?{...D,machine:{...D.machine,software_count:typeof x.software_count=="number"?x.software_count:D.machine.software_count,software_updated_at:x.software_updated_at||D.machine.software_updated_at}}:D)}},onAlertTriggered:x=>{Rt(_=>[x,..._.filter(D=>D.id!==x.id).slice(0,99)])},onTaskUpdated:x=>{x&&W({event:x,nonce:Date.now()});const _=gn.current;x&&x.machine_id&&je(D=>{var Et;if(!D||Number((Et=D.machine)==null?void 0:Et.id)!==Number(x.machine_id))return D;const be=D.tasks||[],Zt=be.some(Mt=>Mt.task_id===x.task_id)?be.map(Mt=>Mt.task_id===x.task_id?x:Mt):[x,...be];return{...D,tasks:Zt}}),x!=null&&x.machine_id&&Number(x.machine_id)===Number(_)&&Ce.getMachineDiagnostics(h,x.machine_id).then(D=>{Number(gn.current)===Number(x.machine_id)&&je(D)}).catch(()=>{})},onAgentMessage:x=>{if(!x||!x.machine_id)return;const _=Number(x.machine_id);ae({event:x,nonce:Date.now()}),$(be=>be.map(we=>Number(we.id)!==_?we:x.direction==="CLIENT_TO_SERVER"?{...we,pending_messages_count:Math.max(0,Number(we.pending_messages_count||0))+1,last_client_message_at:x.created_at||new Date().toISOString(),last_client_message_id:x.id||we.last_client_message_id||null}:x.direction==="SERVER_TO_CLIENT"?{...we,pending_messages_count:0}:we)),je(be=>!(be!=null&&be.machine)||Number(be.machine.id)!==_?be:x.direction==="CLIENT_TO_SERVER"?{...be,machine:{...be.machine,pending_messages_count:Math.max(0,Number(be.machine.pending_messages_count||0))+1,last_client_message_at:x.created_at||new Date().toISOString(),last_client_message_id:x.id||be.machine.last_client_message_id||null}}:x.direction==="SERVER_TO_CLIENT"?{...be,machine:{...be.machine,pending_messages_count:0}}:be),Ce.getUnits(h).then(be=>Z(be.units||[])).catch(()=>{});const D=Number(gn.current||co.current||0);!D||_!==D||le(be=>x.id!==void 0&&be.some(we=>we.id===x.id)?be:[...be,x])},onAgentMessagesAck:x=>{if(!x||!x.machine_id)return;const _=Number(x.machine_id);it({event:x,nonce:Date.now()}),$(D=>D.map(be=>Number(be.id)===_?{...be,pending_messages_count:0}:be)),je(D=>D!=null&&D.machine&&Number(D.machine.id)===_?{...D,machine:{...D.machine,pending_messages_count:0}}:D),Ce.getUnits(h).then(D=>Z(D.units||[])).catch(()=>{})},onAgentMessagesDelivered:x=>{if(!x||!x.machine_id)return;const _=Number(x.machine_id);if(Te({event:x,nonce:Date.now()}),Number(gn.current)===_&&Array.isArray(x.message_ids)){const D=new Set(x.message_ids.map(be=>Number(be)));le(be=>be.map(we=>D.has(Number(we.id))?{...we,delivered_to_agent:1}:we))}},onUnitsUpdated:x=>{Array.isArray(x==null?void 0:x.units)&&Z(x.units)},onAuditCreated:x=>{x&&x.id&&A(x)},onPoliciesUpdated:()=>{Ot(x=>x+1)},onPolicyMachineSynced:()=>{Ot(x=>x+1)},onRemoteConfigUpdated:()=>{Bn(x=>x+1)},onRemoteSessionUpdated:()=>{Bn(x=>x+1)},onRemoteMachineUpdated:()=>{Bn(x=>x+1)},onNetworkDeviceUpdated:x=>{if(et(_=>_+1),(x==null?void 0:x.action)==="deleted"&&x.device_id){Tt(_=>_.filter(D=>Number(D.id)!==Number(x.device_id)));return}x!=null&&x.device&&Tt(_=>_.some(be=>Number(be.id)===Number(x.device.id))?_.map(be=>Number(be.id)===Number(x.device.id)?x.device:be):[x.device,..._])},onNetworkDiscoveryCompleted:x=>{Q({...x,nonce:Date.now()})},onNetworkAlert:x=>{et(_=>_+1),x!=null&&x.alert&&mr(_=>{const D=Number(x.alert.id);return x.action==="resolved"?_.filter(we=>Number(we.id)!==D):_.some(we=>Number(we.id)===D)?_.map(we=>Number(we.id)===D?x.alert:we):[x.alert,..._]})},onNetworkProbeUpdated:()=>{et(x=>x+1)},onNetworkPrintUpdated:()=>{et(x=>x+1)},onEnergyUpdated:()=>{Ve(x=>x+1),Ce.getEnergyOverview(h,{days:30}).then(x=>{if(x!=null&&x.by_unit){const _={};for(const D of x.by_unit)_[Number(D.unit_id)]=D;dt(_)}}).catch(()=>{})},onPowerSchedulesUpdated:()=>{Ws(x=>x+1)},onHealthThresholdsUpdated:x=>{x&&Lr(x),Ce.getUnits(h).then(_=>Z(_.units||[])).catch(()=>{}),Ce.getMachines(h).then(_=>$(_.machines||[])).catch(()=>{})},onHardwareChanged:x=>{no(D=>D+1);const _=Array.isArray(x==null?void 0:x.changes)?x.changes.map(D=>Number(D.id||0)).filter(D=>D>0):[];_.length>0&&oo(D=>{const be=Array.from(new Set([..._,...D.ids||[]])).slice(0,200);return{latestId:Math.max(Number(D.latestId||0),..._),ids:be}}),An.current==="ADMIN_N2"&&x&&bt(x)}});return()=>{Sn.current&&(clearTimeout(Sn.current),Sn.current=null),E.close()}},[e.token,Nn]),y.useEffect(()=>{if(!e.token)return;jn.current=0,w(e.token,Co.current,gn.current,{forceHeavy:!0}).catch(()=>{});const h=setInterval(()=>{typeof document<"u"&&document.hidden||w(e.token,Co.current,gn.current).catch(()=>{})},3e4);return()=>clearInterval(h)},[e.token,w]),y.useEffect(()=>{X.length>0&&!X.some(h=>h.id===Number(M))&&(K(X[0].id),ue(null),g(null),je(null))},[X,M]);const B=y.useMemo(()=>k.filter(h=>!Number(h.is_revoked)),[k]),ee=y.useMemo(()=>B.filter(h=>Number(h.unit_id)===Number(M)),[B,M]),Re=y.useMemo(()=>hn.filter(h=>Number(h.unit_id)===Number(M)),[hn,M]),ne=X.find(h=>h.id===Number(M))||X[0],$e=y.useMemo(()=>vi((ne==null?void 0:ne.sectors)||[]),[ne==null?void 0:ne.sectors]),he=$e.length>1,qe=y.useRef(ne);qe.current=ne,y.useEffect(()=>{Ue($e.length>1?"ALL":$e[0]||1)},[ne==null?void 0:ne.id,$e.length]);const gt=y.useCallback(h=>{var _;if(!(h!=null&&h.sector_id))return;const E=((_=qe.current)==null?void 0:_.sectors)||[];if(vi(E).length<=1)return;const x=E.find(D=>Number(D.id)===Number(h.sector_id));x&&Ue(Ir(x))},[]),Ne=ee.find(h=>h.id===Number(I))||ee[0]||null,Pt=y.useMemo(()=>((ne==null?void 0:ne.sectors)||[]).find(h=>h.id===Number(H))||null,[ne,H]);y.useEffect(()=>{const h=Ne!=null&&Ne.id?Number(Ne.id):null;if(!e.token||!h){je(null),le([]);return}je(x=>x!=null&&x.machine&&Number(x.machine.id)===h?x:(le([]),{machine:Ne,telemetry:[],alerts:[],tasks:[]}));const E=++Tn.current;Promise.all([Ce.getMachineDiagnostics(e.token,h),Ce.getMachineMessages(e.token,h).catch(()=>({messages:[]}))]).then(([x,_])=>{Tn.current===E&&(je(x),le(_.messages||[]))}).catch(()=>{})},[e.token,Ne==null?void 0:Ne.id]);const Nt=(Ui=e.user)!=null&&Ui.id?`rmm.seenAlertKeys.${e.user.id}`:"rmm.seenAlertKeys.anon",[xt,Gt]=y.useState([]);y.useEffect(()=>{try{const h=window.localStorage.getItem(Nt),E=h?JSON.parse(h):[];Gt(Array.isArray(E)?E:[])}catch{Gt([])}},[Nt]);const qn=y.useMemo(()=>{const h=[];for(const E of Fe)E.status!=="RESOLVED"&&h.push(`alert:${E.id||E.incident_key}`);for(const E of Hn)E.status!=="RESOLVED"&&h.push(`net:${E.id}`);for(const E of k){const x=Ku(E,nr);if(!x.isInactive24h)continue;Fe.some(D=>Number(D.machine_id)===Number(E.id)&&D.metric_name==="INACTIVITY_24H"&&D.status!=="RESOLVED")||h.push(`inact:${E.id}:${x.mode||"IDLE"}`)}return h},[Fe,Hn,k,nr]),gs=y.useMemo(()=>new Set(xt),[xt]),kn=y.useMemo(()=>qn.filter(h=>!gs.has(h)).length,[qn,gs]),Ao=y.useCallback(()=>{qn.length!==0&&Gt(h=>{const E=new Set(h);let x=!1;for(const D of qn)E.has(D)||(E.add(D),x=!0);if(!x)return h;const _=Array.from(E).slice(-400);try{window.localStorage.setItem(Nt,JSON.stringify(_))}catch{}return _})},[qn,Nt]),qt=y.useMemo(()=>k.reduce((h,E)=>h+Math.max(0,Number(E.pending_messages_count||0)),0),[k]),at=(Wi=e.user)!=null&&Wi.id?`rmm.seenHwChangeId.${e.user.id}`:"rmm.seenHwChangeId.anon",[ht,un]=y.useState(null);y.useEffect(()=>{try{const h=window.localStorage.getItem(at);if(h===null)un(null);else{const E=Number(h);un(Number.isFinite(E)&&E>=0?E:0)}}catch{un(0)}},[at]),y.useEffect(()=>{var E;if(ht!==null||!Bt||Bt.latestId===void 0||((E=e.user)==null?void 0:E.role)!=="ADMIN_N2")return;const h=Number(Bt.latestId||0);if(!(h===0&&(Bt.ids||[]).length===0)){un(h);try{window.localStorage.setItem(at,String(h))}catch{}}},[ht,Bt,at,(Vi=e.user)==null?void 0:Vi.role]);const Br=y.useMemo(()=>{var E;if(((E=e.user)==null?void 0:E.role)!=="ADMIN_N2"||ht===null)return 0;const h=Bt.ids||[];return h.length===0?Number(Bt.latestId||0)>ht?1:0:h.filter(x=>Number(x)>Number(ht)).length},[(po=e.user)==null?void 0:po.role,ht,Bt]),Hr=y.useCallback((h=0)=>{var x;if(((x=e.user)==null?void 0:x.role)!=="ADMIN_N2")return;const E=Math.max(Number(ht||0),Number(h||0),Number(Bt.latestId||0));if(!(ht!==null&&E<=ht)){un(E);try{window.localStorage.setItem(at,String(E))}catch{}}},[(Ja=e.user)==null?void 0:Ja.role,ht,Bt.latestId,at]);y.useEffect(()=>{document.title=qt>0?`(${qt}) Pulso RMM — Prefeitura do Ipojuca`:"Pulso RMM — Prefeitura do Ipojuca"},[qt]);const Ur=Io,lt=y.useMemo(()=>D1(ee,Ur),[ee,Ur]),To=y.useMemo(()=>{let h=ee;if(At!=="ALL"&&(h=h.filter(x=>F1(x,At,Ur))),!br.trim())return h;const E=br.toLowerCase();return h.filter(x=>String(x.hostname||"").toLowerCase().includes(E)||String(x.logged_user||"").toLowerCase().includes(E)||ce(String(x.logged_user_display||"")).toLowerCase().includes(E)||String(x.ip_address||"").toLowerCase().includes(E)||String(x.sector_name||"").toLowerCase().includes(E))},[ee,At,Ur,br]),Va=X.reduce((h,E)=>{var x,_,D,be,we;return{total:h.total+(((x=E.summary)==null?void 0:x.total)||0),NORMAL:h.NORMAL+(((_=E.summary)==null?void 0:_.NORMAL)||0),WARNING:h.WARNING+(((D=E.summary)==null?void 0:D.WARNING)||0),CRITICAL:h.CRITICAL+(((be=E.summary)==null?void 0:be.CRITICAL)||0),OFFLINE:h.OFFLINE+(((we=E.summary)==null?void 0:we.OFFLINE)||0)}},{total:0,NORMAL:0,WARNING:0,CRITICAL:0,OFFLINE:0});async function _n(h){const E=await Ce.dispatchAuthorizedTask(e.token,h);return await w(e.token,M,h.machineId),E}async function Po(h,E){return(await Ce.getApprovedPrinters(e.token,h,E)).printers||[]}async function Mi(h){const E=await Ce.refreshMachineTelemetryNow(e.token,h);return await w(e.token,M,h),E}async function xs(h){const E=await Ce.updateMachineAgent(e.token,h);return await w(e.token,M,h),E}async function Bc(){const h=await Ce.updateAllAgents(e.token);return await w(e.token,M,I),h}async function zi(h,E){const x=await Ce.sendMachineMessage(e.token,h,E);return await w(e.token,M,h),x}const Li=y.useCallback(async h=>{var x,_;if(!e.token||!h||((x=e.user)==null?void 0:x.role)!=="TECH_N1"&&((_=e.user)==null?void 0:_.role)!=="ADMIN_N2")return;const E=Number(h);$(D=>D.map(be=>Number(be.id)===E?{...be,pending_messages_count:0}:be)),je(D=>D!=null&&D.machine&&Number(D.machine.id)===E?{...D,machine:{...D.machine,pending_messages_count:0}}:D);try{await Ce.ackMachineMessages(e.token,E),Ce.getUnits(e.token).then(D=>Z(D.units||[])).catch(()=>{})}catch{}},[e.token,(Za=e.user)==null?void 0:Za.role]);async function Mo(h,{unitId:E,sectorId:x}){const _=await Ce.updateMachineLocation(e.token,h,{unitId:E,sectorId:x}),D=q==="MAP"?Number(E):M;return q==="MAP"&&K(Number(E)),await w(e.token,D,h),_}async function ys(h,E){const x=await Ce.revokeMachine(e.token,h,E,E?"Revogado pelo painel Pulso RMM":"Reativado pelo painel Pulso RMM");return await w(e.token,M,I),x}const wr=y.useCallback(()=>{Wn(!0);try{window.innerWidth<=1366&&Eo(!0)}catch{}},[]);y.useEffect(()=>{if(!cn)return;const h=E=>{E.key==="Escape"&&ft(!1)};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[cn]);function zo(h){if(!h)return;const E=X.find(x=>Number(x.id)===Number(h.unit_id));if(h.unit_id&&K(Number(h.unit_id)),E&&vi(E.sectors||[]).length>1){const x=(E.sectors||[]).find(_=>Number(_.id)===Number(h.sector_id));x&&setTimeout(()=>Ue(Ir(x)),0)}g(Number(h.id)),ue(null),Ge("FOCUS"),V("MAP"),wr()}function Oi(h){h&&(K(Number(h.id)),$o(Ci(h)),g(null),ue(null),jt("ALL"),je(null),Ge("ISO"),V("MAP"))}function Ga({unit:h,unitId:E,status:x="ALL",tab:_="EQUIPMENT",ram:D="ALL",diskType:be="ALL",os:we="ALL",chassis:Zt="ALL",search:Et=""}={}){const Mt=h!=null&&h.id?String(h.id):E?String(E):"ALL";ro({unitId:Mt,status:x||"ALL",tab:_||"EQUIPMENT",ram:D||"ALL",diskType:be||"ALL",os:we||"ALL",chassis:Zt||"ALL",search:Et||"",nonce:Date.now()}),V("INVENTORY")}function Fi(h,E){!h||!E||(K(Number(h.id)),$o(Ci(h)),g(Number(E.id)),ve({machineId:Number(E.id),nonce:Date.now()}),V("MESSAGES"))}const Hc=y.useCallback(h=>{h&&(g(h.id),gt(h),wr(),De.current!=="FIRST_PERSON"&&(ue(null),Ge("FOCUS")))},[gt,wr]),Uc=y.useCallback(h=>{h&&(g(h.id),gt(h),wr(),De.current!=="FIRST_PERSON"&&(ue(null),Ge("FOCUS")),sn({tab:"CHAT",nonce:Date.now()}))},[gt,wr]),Wc=y.useCallback(h=>{var E;h&&(vi(((E=qe.current)==null?void 0:E.sectors)||[]).length>1&&Ue(Ir(h)),ue(Number(h.id)),Ge("SECTOR"))},[]),qs=y.useCallback(h=>{var E;h!=null&&h.id&&(ue(Number(h.id)),vi(((E=qe.current)==null?void 0:E.sectors)||[]).length>1&&Ue(Ir(h))),U(x=>x+1),Ge("FIRST_PERSON")},[]),bs=y.useCallback(()=>{ue(null),Ge("ISO")},[]),Lo=q==="MAP"&&!!Ne&&ao,vs=y.useCallback(()=>{Wn(!1),g(null),De.current!=="FIRST_PERSON"&&(ue(null),Ge("ISO"))},[]),Vc=y.useCallback(()=>{De.current!=="FREE"&&De.current!=="FIRST_PERSON"&&Ge("FREE")},[]);y.useEffect(()=>{const h=E=>{var x;if((E.ctrlKey||E.metaKey)&&E.key.toLowerCase()==="k"){if(!e.token)return;E.preventDefault(),p(!1),v(_=>!_);return}if(E.key==="Escape"){if(m)E.preventDefault(),v(!1);else if(u)p(!1);else if(Lo&&De.current!=="FIRST_PERSON"&&!(Jt!=null&&Jt.isOpen)){const _=(((x=document.activeElement)==null?void 0:x.tagName)||"").toUpperCase();_!=="INPUT"&&_!=="TEXTAREA"&&_!=="SELECT"&&(E.preventDefault(),vs())}}};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[e.token,m,u,Lo,Jt==null?void 0:Jt.isOpen,vs]),y.useEffect(()=>{if(!m)return;L(0);const h=requestAnimationFrame(()=>{var E;return(E=me.current)==null?void 0:E.focus()});return()=>cancelAnimationFrame(h)},[m]),y.useEffect(()=>{if(!u)return;const h=E=>{J.current&&!J.current.contains(E.target)&&p(!1)};return document.addEventListener("mousedown",h),()=>document.removeEventListener("mousedown",h)},[u]);const or=y.useMemo(()=>{if(!m)return[];const h=S.trim().toLowerCase(),E=(k||[]).filter(_=>!Number(_.is_revoked)).filter(_=>h?[_.hostname,_.logged_user,_.logged_user_display,_.ip_address,_.mac_address,_.serial_number,_.unit_name,_.sector_name].map(D=>ce(String(D||"")).toLowerCase()).join(" ").includes(h):!0).slice(0,8).map(_=>({kind:"MACHINE",key:`m-${_.id}`,title:_.hostname,subtitle:[_.logged_user?_.logged_user:null,ce(_.unit_name||""),ce(_.sector_name||"")].filter(Boolean).join(" · "),right:_.ip_address||"—",dot:_.health_status==="CRITICAL"?"#C81E1E":_.health_status==="WARNING"?"#B45309":_.health_status==="OFFLINE"?"#94A3B8":"#2D6A4F",machine:_})),x=(hn||[]).filter(_=>h?[_.name,_.ip_address,_.hostname,_.model,_.vendor,_.unit_name].map(D=>ce(String(D||"")).toLowerCase()).join(" ").includes(h):!1).slice(0,4).map(_=>({kind:"NETDEV",key:`n-${_.id}`,title:_.name,subtitle:[_.device_type==="PRINTER"?"Impressora":"Ativo de Rede",ce(_.unit_name||"")].filter(Boolean).join(" · "),right:_.ip_address||_.hostname||"—",dot:_.health_status==="OFFLINE"?"#C81E1E":_.health_status==="WARNING"?"#B45309":"#2D6A4F",device:_}));return[...E,...x].slice(0,12)},[m,S,k,hn]);function qa(h){if(h){if(v(!1),G(""),h.kind==="MACHINE"&&h.machine)zo(h.machine);else if(h.kind==="NETDEV"&&h.device){const E=X.find(x=>Number(x.id)===Number(h.device.unit_id));E&&Oi(E),Jn(h.device.id)}}}y.useEffect(()=>{if(q!=="MAP"||Ke!=="FIRST_PERSON")return;const h=E=>{var _;if(E.key!=="Escape")return;const x=(((_=document.activeElement)==null?void 0:_.tagName)||"").toUpperCase();x==="INPUT"||x==="TEXTAREA"||x==="SELECT"||Jt.open||m||(E.preventDefault(),bs())};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[q,Ke,Jt.open,m,bs]);async function Ks(h,{permanent:E=!1}={}){await Ce.deleteMachine(e.token,h,{permanent:E});const x=Number(gn.current)===Number(h);x&&(g(null),Wn(!1),je(null)),await w(e.token,M,x?null:I)}async function Gc(h){var _;const E=await Ce.createUnit(e.token,h);Array.isArray(E.units)&&Z(E.units);const x=((_=E.unit)==null?void 0:_.id)||M;if(E.unit&&tr!=="ALL"){const D=Ci(E.unit);D!==tr&&$o(D)}return K(x),g(null),ue(null),je(null),Ge("ISO"),await w(e.token,x,null),E}async function qc(h,E){const x=await Ce.updateUnit(e.token,h,E);return Array.isArray(x.units)&&Z(x.units),await w(e.token,M,I),x}const[Ka,Di]=y.useState(!1),Ya=y.useMemo(()=>{const h=(ne==null?void 0:ne.sectors)||[];if(h.length<2)return{hasWarning:!1,reason:""};const E=vi(h);for(const x of E){const _=h.filter(be=>Ir(be)===x),D=Vg(_,x);if(D.hasLayoutWarning)return{hasWarning:!0,reason:D.layoutWarningReason||"Planta com salas empilhadas ou desbalanceadas."}}return{hasWarning:!1,reason:""}},[ne]);async function Kc(h){const E=await Ce.applyCorporateTemplate(e.token,h);return Array.isArray(E.units)&&Z(E.units),Ue("ALL"),ue(null),Ge("ISO"),await w(e.token,Number(h),null),E}async function Qa(h,E=null){Di(!0);try{const x=await Ce.reorganizeUnitLayout(e.token,h,{floorLevel:E});return Array.isArray(x.units)&&Z(x.units),ue(null),Ke==="FIRST_PERSON"&&Ge("ISO"),await w(e.token,Number(h),I),x}finally{Di(!1)}}async function Yc(h,E){var be;const x=await Ce.deleteUnit(e.token,h,E),_=Array.isArray(x.units)?x.units:[];Z(_);const D=x.target_unit_id||((be=_[0])==null?void 0:be.id)||1;return K(D),g(null),ue(null),je(null),Ge("ISO"),await w(e.token,D,null),x}async function Qc(h,E){var _;const x=await Ce.createSector(e.token,h,E);return Array.isArray(x.units)&&Z(x.units),(_=x.sector)!=null&&_.id&&(ue(x.sector.id),Ge("SECTOR")),await w(e.token,M,I),x}async function Xc(h,E){const x=await Ce.updateSector(e.token,h,E);return Array.isArray(x.units)&&Z(x.units),await w(e.token,M,I),x}async function Jc(h,E){const x=await Ce.deleteSector(e.token,h,E);return Array.isArray(x.units)&&Z(x.units),Number(H)===Number(h)&&(ue(null),Ge("ISO")),await w(e.token,M,I),x}return e.checking?r.jsxs(mc,{theme:de,children:[r.jsx(gc,{}),r.jsx(pp,{children:"Validando sessão Pulso RMM..."})]}):!e.token||!e.user?r.jsxs(mc,{theme:de,children:[r.jsx(gc,{}),r.jsx(T1,{onAuthenticated:Ro,sessionNotice:i})]}):r.jsxs(mc,{theme:de,children:[r.jsx(gc,{}),q==="MAP"&&r.jsx(y.Suspense,{fallback:r.jsx(pp,{children:"Carregando Gêmeo Digital 3D..."}),children:r.jsx(Av,{activeUnit:ne,machines:ee,networkDevices:Re,selectedMachine:Ne,selectedNetworkDeviceId:ps,selectedSector:Pt,activeFloor:Xe,activeFilter:At,nowTimestamp:Ur,cameraMode:Ke,fpEntryNonce:Vt,qualityMode:Ye,labelMode:Ze,sceneLayers:Vn,onUserOrbit:Vc,onSelectMachine:Hc,onSelectNetworkDevice:h=>Jn((h==null?void 0:h.id)||null),onOpenMachineChat:Uc,onSelectSector:Wc,onEnterSector:qs,onExitToOverview:bs})}),r.jsxs(Dv,{children:[r.jsxs(Bv,{children:[r.jsxs(Um,{children:[r.jsx(Cc,{size:26}),r.jsxs("div",{className:"brand-copy","data-compact-map":q==="MAP"?"true":"false",children:[r.jsxs("span",{className:"brand-title-row",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx(ic,{className:"brand-dot-inline",$color:pt?de.colors.status.NORMAL:de.colors.status.WARNING,title:pt?"Conexão em tempo real ativa (WebSocket)":"Reconectando ao servidor em tempo real...","aria-label":pt?"Tempo real ativo":"Reconectando"})]}),r.jsxs("span",{className:"brand-status",title:pt?"Eventos e telemetria sendo atualizados ao vivo":"Tentando restabelecer conexão ao vivo",children:[r.jsx(ic,{$color:pt?de.colors.status.NORMAL:de.colors.status.WARNING}),r.jsx("span",{children:pt?"Tempo real ativo":"Reconectando"})]})]})]}),r.jsx(jo,{"aria-hidden":"true"}),r.jsxs(Hv,{"aria-label":"Módulos do Pulso RMM",children:[r.jsxs(zs,{type:"button",$active:q==="NETWORK","aria-current":q==="NETWORK"?"page":void 0,onClick:()=>V("NETWORK"),children:[r.jsx(Ei,{size:13}),r.jsx("span",{children:"Rede"})]}),r.jsxs(zs,{type:"button",$active:q==="ANALYTICS","aria-current":q==="ANALYTICS"?"page":void 0,onClick:()=>V("ANALYTICS"),"data-testid":"nav-analytics-tab",children:[r.jsx(lm,{size:13}),r.jsx("span",{children:"Gráficos"})]}),r.jsxs(zs,{type:"button",$active:q==="MAP","aria-current":q==="MAP"?"page":void 0,onClick:()=>V("MAP"),children:[r.jsx(Cu,{size:13}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(zs,{type:"button",$active:q==="MESSAGES","aria-current":q==="MESSAGES"?"page":void 0,onClick:()=>V("MESSAGES"),"data-testid":"nav-messages-tab",children:[r.jsx(Os,{size:13}),r.jsx("span",{children:"Mensagens"}),qt>0&&r.jsx("span",{className:"m-badge msg","data-testid":"nav-messages-badge",children:qt})]}),r.jsxs(zs,{type:"button",$active:q==="INVENTORY","aria-current":q==="INVENTORY"?"page":void 0,onClick:()=>V("INVENTORY"),children:[r.jsx($u,{size:13}),r.jsx("span",{children:"Inventário"}),((el=e.user)==null?void 0:el.role)==="ADMIN_N2"&&Br>0&&r.jsx("span",{className:"m-badge","data-testid":"nav-inventory-badge",children:Br})]}),r.jsxs(zs,{type:"button",$active:q==="MONITORING","aria-current":q==="MONITORING"?"page":void 0,onClick:()=>V("MONITORING"),"data-testid":"nav-monitoring-tab",children:[r.jsx(sm,{size:13}),r.jsx("span",{children:"Monitoramento"}),kn>0&&r.jsx("span",{className:"m-badge","data-testid":"nav-monitoring-badge",children:kn})]}),r.jsxs(zs,{type:"button",$active:q==="SETTINGS","aria-current":q==="SETTINGS"?"page":void 0,onClick:()=>V("SETTINGS"),children:[r.jsx(Iu,{size:13}),r.jsx("span",{children:"Configurações"})]})]}),q==="MAP"?r.jsxs(r.Fragment,{children:[r.jsx(jo,{"aria-hidden":"true"}),r.jsxs(Vv,{"aria-label":"Unidades de Saúde",children:[r.jsx(gv,{units:X,selectedUnitId:M,neighborhoodFilter:tr,onNeighborhoodFilterChange:$o,onSelectUnit:h=>{K(h),g(null),ue(null),jt("ALL"),je(null),Ge("ISO")}}),vr&&r.jsxs(Gv,{children:[r.jsx(Uu,{type:"button",$accent:!0,$iconOnly:!0,onClick:()=>Gn("CREATE_UNIT"),title:"Cadastrar nova Unidade de Saúde","aria-label":"Cadastrar nova Unidade de Saúde",children:r.jsx(Eu,{size:14})}),ne&&r.jsx(Uu,{type:"button",$iconOnly:!0,onClick:()=>Gn("EDIT_UNIT"),title:"Editar ou excluir unidade selecionada","aria-label":"Editar unidade selecionada",children:r.jsx(Sc,{size:14})})]})]})]}):r.jsx("div",{style:{flex:1}}),r.jsxs(qv,{children:[r.jsxs(tw,{type:"button","data-global-search-trigger":"true",onClick:()=>{p(!1),v(!0)},title:"Buscar estação, usuário, IP, MAC ou impressora (Ctrl+K)","aria-label":"Buscar equipamento (Ctrl+K)",children:[r.jsx(Fa,{size:13}),r.jsx("span",{className:"hide-compact",children:"Buscar..."}),r.jsx("kbd",{children:"Ctrl K"})]}),r.jsx(jo,{"aria-hidden":"true"}),r.jsxs(Jv,{ref:J,children:[r.jsxs(Zv,{type:"button",$open:u,"aria-haspopup":"menu","aria-expanded":u,"data-user-menu-trigger":"true",title:`${e.user.name} (${e.user.email})`,onClick:()=>p(h=>!h),children:[r.jsx("span",{className:"u-avatar",children:Hm(e.user.name)}),r.jsxs("div",{className:"u-meta",children:[r.jsx("span",{className:"u-name",children:Nc(e.user.name)}),r.jsx("span",{className:"u-role",children:Hu[e.user.role]||e.user.role})]}),r.jsx("span",{className:"u-caret",children:r.jsx(Pa,{size:13})})]}),u&&r.jsxs(ew,{role:"menu","aria-label":"Menu da conta",children:[r.jsxs("div",{className:"ud-head",children:[r.jsx("span",{className:"ud-name",children:Nc(e.user.name)}),r.jsx("span",{className:"ud-email",children:e.user.email}),r.jsx("span",{className:"ud-role",children:Hu[e.user.role]||e.user.role})]}),r.jsxs(ac,{type:"button",role:"menuitem",onClick:()=>{p(!1),Un("ACCOUNT"),V("SETTINGS")},children:[r.jsx(Iu,{size:14}),r.jsx("span",{children:"Minha conta e senha"})]}),((Gi=e.user)==null?void 0:Gi.role)!=="DEMO"&&r.jsxs(ac,{type:"button",role:"menuitem",onClick:()=>{p(!1),Dr()},children:[r.jsx(rm,{size:14}),r.jsx("span",{children:"Baixar instalador (.exe)"})]}),((qi=e.user)==null?void 0:qi.role)==="ADMIN_N2"&&r.jsxs(ac,{type:"button",role:"menuitem",onClick:()=>{p(!1),Un("AGENTS"),V("SETTINGS")},children:[r.jsx(up,{size:14}),r.jsx("span",{children:"Atualizar agentes (OTA)"})]}),r.jsx("div",{className:"ud-sep"}),r.jsxs(ac,{type:"button",role:"menuitem",$danger:!0,onClick:()=>{p(!1),rr("")},children:[r.jsx(om,{size:14}),r.jsx("span",{children:"Sair da conta"})]})]})]})]}),r.jsxs(Kv,{type:"button","data-mobile-menu-btn":"true",$dotColor:kn>0?"#C81E1E":"#0F766E",onClick:()=>ft(!0),"aria-label":"Abrir menu de navegação","aria-expanded":cn,children:[r.jsx(am,{size:19}),(kn>0||qt>0)&&r.jsx("span",{className:"menu-dot","aria-hidden":"true"})]})]}),q==="MAP"?r.jsxs(sw,{children:[r.jsxs(iw,{children:[r.jsx(cw,{children:Lo?r.jsxs(Wm,{"data-map-focus-bar":"true",style:{maxWidth:"100%"},children:[r.jsxs(rn,{type:"button",$active:!0,"data-map-focus-exit":"true",onClick:vs,title:"Sair do modo foco e voltar à visão geral da unidade (Esc)",children:[r.jsx($c,{size:14}),r.jsx("span",{children:"Voltar à visão geral"})]}),r.jsx(jo,{"aria-hidden":"true"}),r.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:7,padding:"0 8px",fontSize:"0.76rem",minWidth:0},children:[r.jsx(ic,{$color:de.colors.status[Ne.health_status]||de.colors.status.NORMAL}),r.jsx("span",{style:{fontFamily:de.fonts.mono,fontWeight:700,color:de.colors.textPrimary,whiteSpace:"nowrap"},children:ce(Ne.hostname)}),Ne.logged_user&&Ne.health_status!=="OFFLINE"&&r.jsxs("span",{style:{color:de.colors.brandPrimary,fontWeight:600,whiteSpace:"nowrap"},children:["· ",Ne.logged_user]}),r.jsxs("span",{style:{color:de.colors.textSecondary,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:280},children:[ce(Ne.sector_name||Ne.sector_code||"Sem setor"),ne!=null&&ne.name?` · ${ce(ne.name)}`:""]})]}),r.jsx(jo,{"aria-hidden":"true"}),r.jsx(rn,{type:"button",$active:Ke==="FOCUS",onClick:()=>Ge("FOCUS"),title:"Centralizar câmera no computador selecionado",children:"Foco"}),r.jsxs(rn,{type:"button",$active:Ke==="FIRST_PERSON","data-toolbar-action":"toggle-fp",onClick:()=>{if(Ke==="FIRST_PERSON")bs();else{const h=((ne==null?void 0:ne.sectors)||[]).find(E=>Number(E.id)===Number(Ne==null?void 0:Ne.sector_id))||Pt||((ne==null?void 0:ne.sectors)||[])[0]||null;qs(h)}},title:Ke==="FIRST_PERSON"?"Sair da 1ª pessoa e voltar à visão geral (Esc)":"Entrar na sala desta estação em 1ª pessoa",children:[r.jsx(Ru,{size:13}),r.jsx("span",{children:"1ª Pessoa"})]})]}):r.jsxs(r.Fragment,{children:[r.jsx(Wm,{children:Fr?r.jsxs(r.Fragment,{children:[r.jsx("span",{style:{fontFamily:de.fonts.mono,fontSize:"0.72rem",fontWeight:600,color:de.colors.textSecondary,padding:"0 8px"},children:`3D · ${Ke}`}),r.jsxs(rn,{type:"button",onClick:()=>lo(!1),title:"Expandir controles de visualização","aria-expanded":"false",children:[r.jsx(Pa,{size:14}),r.jsx("span",{children:"Visualização"})]})]}):r.jsxs(r.Fragment,{children:[r.jsx(rn,{type:"button",$active:Ke==="ISO",onClick:()=>{ue(null),Ge("ISO")},title:"Visão geral isométrica da unidade",children:"Geral"}),r.jsx(rn,{type:"button",$active:Ke==="TOP",onClick:()=>Ge("TOP"),title:"Vista superior em planta baixa",children:"Planta"}),r.jsxs(rn,{type:"button",$active:Ke==="FIRST_PERSON","data-toolbar-action":"toggle-fp",onClick:()=>{if(Ke==="FIRST_PERSON")bs();else{const h=Pt||((ne==null?void 0:ne.sectors)||[]).find(E=>Number(E.id)===Number(Ne==null?void 0:Ne.sector_id))||((ne==null?void 0:ne.sectors)||[])[0]||null;qs(h)}},title:Ke==="FIRST_PERSON"?"Sair da 1ª pessoa e voltar à visão geral (Esc)":"Entrar na sala selecionada e navegar em 1ª pessoa",children:[r.jsx(Ru,{size:13}),r.jsx("span",{children:Ke==="FIRST_PERSON"?"1ª Pessoa":"Entrar"})]}),r.jsx(rn,{type:"button",$active:Ke==="FOCUS",onClick:()=>Ge("FOCUS"),title:"Aproximar no computador selecionado",children:"Foco"}),r.jsx(rn,{type:"button",$active:Ke==="ORBIT",onClick:()=>Ge(h=>h==="ORBIT"?"ISO":"ORBIT"),title:"Giro orbital suave ao redor da unidade",children:"360°"}),he&&r.jsxs(r.Fragment,{children:[r.jsx(jo,{"aria-hidden":"true"}),r.jsxs(rn,{type:"button","data-floor-btn":"ALL",$active:Xe==="ALL",onClick:()=>{Ue("ALL"),ue(null),(Ke==="FIRST_PERSON"||Ke==="SECTOR")&&Ge("ISO")},title:"Exibir prédio completo com todos os pavimentos",children:["Prédio (",$e.length,")"]}),$e.map(h=>r.jsxs(rn,{type:"button","data-floor-btn":String(h),$active:Number(Xe)===h,onClick:()=>{Ue(h),ue(null),(Ke==="FIRST_PERSON"||Ke==="SECTOR")&&Ge("ISO")},title:`Exibir ${h}º andar em corte aberto`,children:[h,"º Andar"]},`fl-btn-${h}`))]}),r.jsx(jo,{"aria-hidden":"true"}),r.jsxs(rn,{type:"button",$active:Vn.furniture,onClick:()=>uo("furniture"),title:"Alternar mobiliário 3D",children:[r.jsx(s1,{size:13}),r.jsx("span",{children:"Mobiliário"})]}),r.jsxs(rn,{type:"button",$active:Vn.labels,onClick:()=>uo("labels"),title:"Alternar rótulos das estações",children:[r.jsx(i1,{size:13}),r.jsx("span",{children:"Rótulos"})]}),r.jsx(rn,{type:"button","data-map-label-mode":"HOST",$active:Ze==="HOST",onClick:()=>rt("HOST"),title:"Exibir hostname nas etiquetas 3D (ex.: DESKTOP-LMJ6I0N)",children:r.jsx("span",{children:"PC"})}),r.jsx(rn,{type:"button","data-map-label-mode":"USER",$active:Ze==="USER",onClick:()=>rt("USER"),title:"Exibir login do usuário conectado nas etiquetas 3D (ex.: vitor.franca)",children:r.jsx("span",{children:"Usuário"})}),r.jsxs(rn,{type:"button","data-quality-toggle":"true",$active:Ye==="HIGH",onClick:()=>{_t(h=>{const E=h==="HIGH"?"BALANCED":h==="BALANCED"?"FAST":"HIGH";try{window.localStorage.setItem("rmm.twinQuality",E)}catch{}return E})},title:"Alternar perfil gráfico: Realista (sombras 2K assadas) → Equilibrado (1K) → Fluido (máximo FPS para GPUs integradas)",children:[r.jsx(Fg,{size:13}),r.jsx("span",{children:Ye==="HIGH"?"Realista":Ye==="BALANCED"?"Equilibrado":"Fluido"})]}),((Fo=e.user)==null?void 0:Fo.role)==="ADMIN_N2"&&ne&&Ya.hasWarning&&r.jsxs(r.Fragment,{children:[r.jsx(jo,{"aria-hidden":"true"}),r.jsxs(rn,{type:"button","data-reorganize-layout":"true",disabled:Ka,onClick:()=>Qa(ne.id),title:`${Ya.reason} Clique para balancear corredores sem perder nenhum computador.`,style:{color:"#B45309",background:"rgba(180, 83, 9, 0.10)"},children:[r.jsx(as,{size:13}),r.jsx("span",{children:Ka?"Organizando...":"Organizar corredores"})]})]}),r.jsx(jo,{"aria-hidden":"true"}),r.jsx(rn,{type:"button",onClick:()=>lo(!0),title:"Recolher barra de visualização","aria-label":"Recolher barra de visualização","aria-expanded":"true",children:r.jsx(Pa,{size:14,style:{transform:"rotate(180deg)"}})})]})}),(!Fr||At!=="ALL")&&r.jsxs(dw,{role:"toolbar","aria-label":"Filtros operacionais do mapa",children:[M1.filter(h=>h.id!=="IDLE"||lt.supportsIdleCount>0||lt.idle>0).map(h=>{const E={ALL:lt.total,ONLINE:lt.online,WARNING:lt.warning,CRITICAL:lt.critical,OFFLINE:lt.offline,OFFLINE_24H:lt.offline24h,IDLE:lt.idle,MESSAGES:lt.withMessages},x={ALL:{dot:de.colors.textSecondary,tone:de.colors.textPrimary,bg:"rgba(30, 36, 32, 0.08)"},ONLINE:{dot:It.NORMAL.accent,tone:It.NORMAL.text,bg:It.NORMAL.pillBg},WARNING:{dot:It.WARNING.accent,tone:It.WARNING.text,bg:It.WARNING.pillBg},CRITICAL:{dot:It.CRITICAL.accent,tone:It.CRITICAL.text,bg:It.CRITICAL.pillBg},OFFLINE:{dot:It.OFFLINE.accent,tone:It.OFFLINE.text,bg:It.OFFLINE.pillBg},OFFLINE_24H:{dot:It.OFFLINE_24H.accent,tone:It.OFFLINE_24H.text,bg:It.OFFLINE_24H.pillBg},IDLE:{dot:"#475569",tone:"#334155",bg:"rgba(71, 85, 105, 0.12)"},MESSAGES:{dot:Ma,tone:Ma,bg:"rgba(15, 118, 110, 0.12)"}},_=x[h.id]||x.ALL,D=E[h.id]??0,be=At===h.id;return r.jsxs(uw,{type:"button","data-map-filter":h.id,$active:be,$zero:D===0&&h.id!=="ALL",$dot:_.dot,$tone:_.tone,$activeBg:_.bg,"aria-pressed":be,onClick:()=>jt(we=>we===h.id&&h.id!=="ALL"?"ALL":h.id),children:[h.id==="MESSAGES"?r.jsx(Os,{size:11}):h.id==="OFFLINE_24H"?r.jsx(ls,{size:11}):h.id==="IDLE"?r.jsx(im,{size:11}):h.id==="CRITICAL"?r.jsx(u1,{size:11}):r.jsx("span",{className:"f-dot"}),r.jsx("span",{children:h.label}),r.jsx("span",{className:"f-cnt",children:D})]},h.id)}),At!=="ALL"&&r.jsxs(qu,{type:"button",onClick:()=>jt("ALL"),title:"Limpar filtro e voltar à visão geral",children:[r.jsx(nm,{size:11}),r.jsx("span",{children:"Limpar"})]})]})]})}),r.jsxs(fw,{children:[!Lo&&(()=>{const E=[...ee.map(_=>({machine:_,info:Ku(_,nr)})).filter(({info:_})=>_.isInactive24h).filter(({machine:_})=>!Fe.some(D=>Number(D.machine_id)===Number(_.id)&&D.metric_name==="INACTIVITY_24H"&&D.status!=="RESOLVED")).map(({machine:_,info:D})=>({id:`live-inact-${_.id}`,machine_id:_.id,hostname:_.hostname,unit_name:_.unit_name||(ne==null?void 0:ne.name)||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"Inativo >24h",message:D.mode==="OFFLINE"?`Sem comunicação há ${wi(D.seconds)} (>24h).`:`Ligado sem interação há ${wi(D.seconds)} (>24h).`})),...Fe],x=E.filter(_=>_.status!=="RESOLVED").length;return er?r.jsxs(hw,{type:"button",onClick:()=>Eo(!1),title:"Expandir painel lateral de rede, setores e alertas","aria-expanded":"false",children:[r.jsx(a1,{size:15}),r.jsx("span",{children:"Painel"}),x>0&&r.jsx("span",{className:"alert-pill",children:x})]}):r.jsxs(mw,{"data-twin-chrome":"left-rail","aria-label":"Resumo da rede, setores e alertas",children:[r.jsxs(Vu,{children:[r.jsxs(Gu,{children:[r.jsx("span",{className:"sec-title",children:"Resumo da unidade"}),r.jsxs("div",{className:"sec-actions",children:[r.jsxs("span",{className:"sec-meta",title:`Total global: ${Va.total} PCs`,children:[lt.total," PCs"]}),r.jsx(cc,{type:"button",onClick:()=>Eo(!0),title:"Recolher painel lateral","aria-label":"Recolher painel lateral",children:r.jsx($c,{size:14})})]})]}),r.jsxs(gw,{children:[r.jsxs(lc,{$color:de.colors.status.NORMAL,children:[r.jsx("span",{className:"num",children:lt.online}),r.jsx("span",{className:"lbl",children:"Online"})]}),r.jsxs(lc,{$color:de.colors.status.WARNING,children:[r.jsx("span",{className:"num",children:lt.warning}),r.jsx("span",{className:"lbl",children:"Atenção"})]}),r.jsxs(lc,{$color:de.colors.status.CRITICAL,children:[r.jsx("span",{className:"num",children:lt.critical}),r.jsx("span",{className:"lbl",children:"Crítico"})]}),r.jsxs(lc,{$color:de.colors.status.OFFLINE,children:[r.jsx("span",{className:"num",children:lt.offline}),r.jsx("span",{className:"lbl",children:"Offline"})]})]}),(lt.offline24h>0||lt.totalPendingMessages>0||lt.idle>0)&&r.jsxs(pw,{children:[lt.offline24h>0&&r.jsxs(Wu,{type:"button",$color:"#9A3412",$bg:"#FFF7ED",$border:"rgba(234, 88, 12, 0.42)",onClick:()=>jt(_=>_==="OFFLINE_24H"?"ALL":"OFFLINE_24H"),title:"Filtrar máquinas offline há mais de 24 horas",children:[r.jsx(ls,{size:11}),r.jsxs("span",{children:["Offline >24h: ",r.jsx("strong",{children:lt.offline24h})]})]}),lt.totalPendingMessages>0&&r.jsxs(Wu,{type:"button",$color:Ma,$bg:"#F0FDFA",$border:"rgba(15, 118, 110, 0.38)",onClick:()=>jt(_=>_==="MESSAGES"?"ALL":"MESSAGES"),title:"Filtrar máquinas com mensagens pendentes de usuários",children:[r.jsx(Os,{size:11}),r.jsxs("span",{children:["Mensagens: ",r.jsx("strong",{children:lt.totalPendingMessages})]})]}),lt.idle>0&&r.jsxs(Wu,{type:"button",$color:"#475569",$bg:"#F8FAFC",$border:"rgba(100, 116, 139, 0.32)",onClick:()=>jt(_=>_==="IDLE"?"ALL":"IDLE"),title:"Filtrar máquinas online e ociosas",children:[r.jsx(im,{size:11}),r.jsxs("span",{children:["Ociosos: ",r.jsx("strong",{children:lt.idle})]})]})]})]}),r.jsxs(Vu,{children:[r.jsxs(Gu,{children:[r.jsxs("span",{className:"sec-title",children:["Setores",r.jsxs("span",{className:"sec-meta",children:["(",((ne==null?void 0:ne.sectors)||[]).length,")"]})]}),r.jsxs("div",{className:"sec-actions",children:[H&&r.jsxs(qu,{type:"button",onClick:()=>{ue(null),Ge("ISO")},title:"Voltar para a visão geral da maquete",children:[r.jsx(nm,{size:12}),r.jsx("span",{children:"Geral"})]}),vr&&ne&&r.jsxs(qu,{type:"button",onClick:()=>Gn("CREATE_SECTOR"),title:"Criar novo setor nesta unidade",children:[r.jsx(Eu,{size:12}),r.jsx("span",{children:"Setor"})]})]})]}),((ne==null?void 0:ne.sectors)||[]).length===0?r.jsxs(Vm,{children:["Nenhum setor cadastrado."," ",vr&&'Use "+ Setor" para adicionar uma sala.']}):r.jsx(xw,{children:(he?$e:[null]).map(_=>{const be=[..._===null?(ne==null?void 0:ne.sectors)||[]:((ne==null?void 0:ne.sectors)||[]).filter(we=>Ir(we)===_)].sort((we,Zt)=>ce(we.name||"").localeCompare(ce(Zt.name||""),"pt-BR",{numeric:!0,sensitivity:"base"}));return r.jsxs(Xt.Fragment,{children:[_!==null&&r.jsxs("button",{type:"button",onClick:()=>{Ue(_),ue(null),Ge("ISO")},style:{border:"none",background:Number(Xe)===_?"rgba(45, 106, 79, 0.08)":"transparent",color:Number(Xe)===_?de.colors.brandPrimary:de.colors.textMuted,fontSize:"0.67rem",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em",padding:"4px 6px",marginTop:_>1?6:0,borderRadius:5,display:"flex",justifyContent:"space-between",width:"100%",cursor:"pointer"},children:[r.jsx("span",{children:_===1?"1º Andar (Térreo)":`${_}º Andar`}),r.jsxs("span",{children:[be.length," salas"]})]}),be.map(we=>{const Zt=ee.filter(Mt=>Number(Mt.sector_id)===Number(we.id)),Et=H===we.id;return r.jsxs(yw,{$selected:Et,onClick:()=>{Et?(ue(null),Ge("ISO")):(he&&Ue(Ir(we)),ue(we.id),Ge("SECTOR"))},title:`Filtrar e aproximar no setor ${ce(we.name)}`,children:[r.jsxs("div",{className:"s-info",children:[r.jsx("div",{className:"s-name",children:ce(we.name)}),r.jsx("div",{className:"s-code",children:we.code})]}),r.jsxs("div",{className:"s-right",children:[r.jsx("span",{className:"s-count",children:Zt.length}),r.jsxs("div",{className:"s-controls",children:[r.jsx(cc,{type:"button",title:`Entrar em ${ce(we.name)} (1ª pessoa)`,"aria-label":`Entrar em ${ce(we.name)} em primeira pessoa`,onClick:Mt=>{Mt.stopPropagation(),qs(we)},children:r.jsx(Ru,{size:13})}),vr&&r.jsxs(r.Fragment,{children:[r.jsx(cc,{type:"button",title:`Editar setor ${ce(we.name)}`,"aria-label":`Editar setor ${ce(we.name)}`,onClick:Mt=>{Mt.stopPropagation(),Gn("EDIT_SECTOR",we)},children:r.jsx(Sc,{size:13})}),r.jsx(cc,{type:"button",$danger:!0,title:`Excluir setor ${ce(we.name)}`,"aria-label":`Excluir setor ${ce(we.name)}`,onClick:Mt=>{Mt.stopPropagation(),Gn("DELETE_SECTOR",we)},children:r.jsx(_i,{size:13})})]})]})]})]},we.id)})]},`rail-fl-${_??"all"}`)})})]}),r.jsxs(Vu,{children:[r.jsxs(Gu,{children:[r.jsx("span",{className:"sec-title",children:"Alertas recentes"}),r.jsxs("span",{className:"sec-meta",children:[x," ",x===1?"ativo":"ativos"]})]}),E.length===0?r.jsx(Vm,{children:"Nenhum alerta crítico ou de inatividade (>24h) no momento."}):E.slice(0,5).map(_=>r.jsxs(bw,{type:"button",$severity:_.severity,$clickable:!!_.machine_id,onClick:()=>{_.machine_id&&(g(Number(_.machine_id)),Ge("FOCUS"),wr())},title:_.machine_id?"Clique para focar esta estação":void 0,children:[r.jsxs("div",{className:"a-top",children:[r.jsx("span",{children:ce(_.hostname||`PC #${_.machine_id}`)}),r.jsx("span",{className:"a-tag",children:_.metric_name==="INACTIVITY_24H"&&_.status!=="RESOLVED"?"Inativo >24h":_.status||_.severity})]}),r.jsx("div",{className:"a-msg",children:ce(_.message)}),r.jsxs("div",{className:"a-meta",children:[ce(_.unit_name||""),_.external_ticket_id?` · #${_.external_ticket_id}`:""]})]},_.id||_.incident_key))]})]})})(),!ao&&(pe==null?void 0:pe.machine)&&r.jsxs(lw,{type:"button","data-drawer-reopen":"true",onClick:()=>wr(),title:`Abrir inspetor de ${ce(pe.machine.hostname)}`,children:[r.jsx(Da,{size:14}),r.jsx("span",{children:ce(pe.machine.hostname)})]})]}),!Lo&&r.jsxs(vw,{children:[r.jsxs(ww,{type:"button",$collapsed:Zn,onClick:()=>mn(h=>!h),"aria-expanded":!Zn,"aria-controls":"rmm-bottom-dock","aria-label":Zn?"Expandir lista de computadores":"Recolher lista de computadores",children:[r.jsx("span",{className:"arrow","aria-hidden":"true",children:r.jsx(Pa,{size:13})}),r.jsx("span",{children:Zn?`${ee.length} ${ee.length===1?"estação":"estações"} na unidade`:"Ocultar estações"})]}),r.jsxs(Sw,{id:"rmm-bottom-dock",$collapsed:Zn,"aria-hidden":Zn,children:[r.jsxs(jw,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"dock-title",children:ce((ne==null?void 0:ne.name)||"Unidade")}),r.jsxs("div",{className:"dock-sub",children:[To.length," de ",ee.length," estações"]})]}),r.jsxs("div",{className:"search-wrap",children:[r.jsx("span",{className:"search-icon",children:r.jsx(Fa,{size:13})}),r.jsx("input",{className:"dock-search",type:"text","aria-label":"Filtrar estações por hostname, usuário, IP ou setor",placeholder:"Filtrar hostname, usuário, IP...",value:br,onChange:h=>dn(h.target.value)})]})]}),To.length===0&&r.jsxs("div",{style:{fontSize:"0.78rem",color:de.colors.textSecondary,display:"flex",alignItems:"center",gap:"12px"},children:[r.jsx("span",{children:"Nenhuma estação encontrada nesta unidade."}),((Do=e.user)==null?void 0:Do.role)!=="DEMO"&&r.jsx("button",{type:"button",onClick:Dr,style:{background:"transparent",border:"none",padding:0,cursor:"pointer",color:de.colors.brandPrimary,textDecoration:"underline",fontWeight:600,fontSize:"inherit"},children:"Baixar Agente (.exe)"})]}),To.map(h=>{const E=de.colors.status[h.health_status]||de.colors.status.NORMAL,x=(Ne==null?void 0:Ne.id)===h.id,_=Math.min(100,Math.max(0,Number(h.cpu_usage_pct||0))),D=Math.min(100,Math.max(0,Number(h.ram_usage_pct||0))),be=Math.min(100,Math.max(0,Number(h.disk_usage_pct||0))),we=Math.max(0,Math.floor(Number(h.idle_seconds||0))),Zt=Np(h.agent_version,"2.3.0"),Et=Ku(h,nr),Mt=h.last_seen_at?Math.max(0,Math.floor((nr-new Date(h.last_seen_at).getTime())/1e3)):0,Wr=Et.isInactive24h?`Inativo >24h (${wi(Et.seconds)})`:h.health_status==="OFFLINE"?`Desligado há ${wi(Mt)}`:Zt?`Ativo (${h.agent_version||"2.2.0"})`:we<180?`Em uso (${wi(we)})`:`Ocioso há ${wi(we)}`,Bo=Et.isInactive24h?de.colors.status.CRITICAL:h.health_status==="OFFLINE"?de.colors.status.OFFLINE:we<180?de.colors.status.NORMAL:de.colors.status.WARNING,Ss=h.health_status==="NORMAL"?"Online":h.health_status==="WARNING"?"Atenção":h.health_status==="CRITICAL"?"Crítico":"Offline";return r.jsxs(Nw,{type:"button",$selected:x,$inact:Et.isInactive24h,$prnOk:!!h.spooler_running,onClick:()=>{g(h.id),gt(h),Ge("FOCUS"),wr()},children:[r.jsxs("div",{className:"n-top",children:[r.jsxs("span",{className:"n-sector",children:[r.jsx(ic,{$color:E}),h.sector_code]}),r.jsx("span",{children:Ss})]}),r.jsxs("div",{className:"n-host",title:h.logged_user&&h.health_status!=="OFFLINE"?`${h.hostname} · ${h.logged_user}`:h.hostname,children:[r.jsx("span",{children:Ze==="USER"&&h.health_status!=="OFFLINE"&&h.logged_user?h.logged_user:h.hostname}),r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[Number(h.pending_messages_count||0)>0&&r.jsxs("span",{title:`${h.pending_messages_count} mensagem(ns) pendente(s)`,style:{display:"inline-flex",alignItems:"center",gap:2,padding:"0 5px",borderRadius:999,background:"#F0FDFA",border:"1px solid rgba(15, 118, 110, 0.4)",color:Ma,fontSize:"0.64rem",fontWeight:700},children:[r.jsx(Os,{size:10}),h.pending_messages_count]}),r.jsx("span",{className:"n-prn",title:h.spooler_running?"Spooler de impressão ativo":"Spooler de impressão parado",children:r.jsx(Zr,{size:13})})]})]}),r.jsxs("div",{className:"n-metrics",children:["CPU ",_.toFixed(0),"% · RAM ",D.toFixed(0),"% · ",h.ip_address]}),r.jsxs("div",{className:"n-activity",style:{color:Bo},children:[Et.isInactive24h&&r.jsx(as,{size:12}),r.jsx("span",{children:Wr})]}),r.jsxs("div",{className:"n-bars",children:[r.jsx("div",{className:"bar-track",title:`CPU: ${_.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${_}%`,background:de.colors.status.NORMAL}})}),r.jsx("div",{className:"bar-track",title:`RAM: ${D.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${D}%`,background:de.colors.brandPrimaryLight}})}),r.jsx("div",{className:"bar-track",title:`Disco: ${be.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${be}%`,background:de.colors.status.OFFLINE}})})]})]},h.id)})]})]})]}),(!er||ao&&pe)&&r.jsx(aw,{onClick:()=>{Eo(!0),vs()},"aria-hidden":"true"}),ao&&pe&&r.jsx($b,{token:e.token,diagnostics:pe,units:X,chatMessages:Pe,taskCatalog:xe,currentUser:e.user||{name:"Operador",role:"VIEWER"},requestedTab:Rn,policySyncNonce:Lt,remoteSyncNonce:Xn,energySyncNonce:Y,softwareSyncNonce:Tr,healthThresholds:zr,onManageMachinePolicies:h=>{Un("POLICIES"),Or(h||null),V("SETTINGS")},onOpenRemoteSettings:()=>{Un("REMOTE"),V("SETTINGS")},onOpenMachineAudit:((tl=e.user)==null?void 0:tl.role)==="ADMIN_N2"?h=>{h!=null&&h.id&&(ut({machineId:Number(h.id),hostname:h.hostname||"",ipAddress:h.ip_address||"",unitName:h.unit_name||"",sectorName:h.sector_name||"",nonce:Date.now()}),V("MONITORING"))}:null,onDispatchTask:_n,onLoadPrinters:Po,onRefreshTelemetryNow:((ws=e.user)==null?void 0:ws.role)==="DEMO"?null:Mi,onUpdateMachineAgent:xs,onSendMessage:zi,onAckMessages:Li,onUpdateLocation:Mo,onDeleteMachine:Ks,onFocusCamera:()=>Ge("FOCUS"),onClose:vs})]}):r.jsx(Uv,{$lockScroll:q==="MESSAGES",children:r.jsxs(y.Suspense,{fallback:r.jsx(Wv,{children:"Carregando módulo..."}),children:[q==="NETWORK"&&r.jsx(Lv,{units:X,allMachines:B,networkDevices:hn,energyByUnit:us,nowTimestamp:nr,socketConnected:pt,onOpenUnitInMap:Oi,onOpenInventoryWithFilter:Ga,onOpenMachineChatInMap:Fi,onRefreshFleet:()=>w(e.token,M,I)}),q==="ANALYTICS"&&r.jsx(Ov,{token:e.token,units:X,allMachines:B,networkDevices:hn,alerts:Fe,networkAlerts:Hn,nowTimestamp:nr,socketConnected:pt,onOpenInventoryWithFilter:Ga,onOpenMachineInMap:zo,onOpenMonitoring:()=>V("MONITORING"),onRefreshFleet:()=>w(e.token,M,I)}),q==="MESSAGES"&&r.jsx(Fv,{token:e.token,currentUser:e.user,units:X,allMachines:k,alerts:Fe,nowTimestamp:nr,targetMachineRequest:We,latestMessageEvent:Le,latestAckEvent:Oe,latestDeliveredEvent:F,latestTaskEvent:T,onOpenMachineInMap:zo,onRefreshUnits:()=>Ce.getUnits(e.token).then(h=>Z(h.units||[])).catch(()=>{})}),q==="INVENTORY"&&r.jsx(Pv,{token:e.token,units:X,allMachines:k,networkDevices:hn,networkSyncNonce:Ar,softwareSyncNonce:Tr,hardwareSyncNonce:gr,initialTab:Pr,onConsumeInitialTab:()=>xr(null),filterRequest:Mr,onConsumeFilterRequest:()=>ro(null),unseenHardwareCount:((nl=e.user)==null?void 0:nl.role)==="ADMIN_N2"?Br:0,onMarkHardwareChangesSeen:Hr,latestDiscoveryEvent:so,currentUser:e.user,latestAgentVersion:(ge==null?void 0:ge.latest_version)||"2.18.0-native-exe",onOpenMachineInMap:zo,onOpenUnitInMap:(h,E)=>{const x=X.find(_=>Number(_.id)===Number(h));x&&Oi(x),E&&Jn(E)},onUpdateLocation:Mo,onRevokeMachine:ys,onDeleteMachine:Ks,onRefreshFleet:()=>w(e.token,M,I)}),q==="MONITORING"&&r.jsx(Mv,{token:e.token,units:X,allMachines:k,alerts:Fe,networkAlerts:Hn,currentUser:e.user,latestAuditEvent:ye,auditTargetRequest:io,onConsumeAuditTarget:()=>ut(null),energySyncNonce:Y,unseenAlertsCount:kn,onMarkAlertsSeen:Ao,onOpenMachineInMap:zo,onOpenEnergySettings:()=>{yr("TARIFF"),Un("ENERGY"),V("SETTINGS")},onOpenPowerSchedules:()=>{yr("SHUTDOWN"),Un("ENERGY"),V("SETTINGS")},onRefreshFleet:()=>w(e.token,M,I)}),q==="SETTINGS"&&r.jsx(zv,{token:e.token,currentUser:e.user,units:X,allMachines:k,agentInfo:ge,onDownloadAgent:((Ki=e.user)==null?void 0:Ki.role)==="DEMO"?null:Dr,onUpdateAllAgents:((Qs=e.user)==null?void 0:Qs.role)==="ADMIN_N2"?Bc:null,onRevokeMachine:ys,initialSection:Vs,energyInitialSubTab:wn,policySyncNonce:Lt,remoteSyncNonce:Xn,powerSyncNonce:mt,policyTargetMachine:ln,onClearPolicyTarget:()=>Or(null),healthThresholds:zr,onHealthThresholdsUpdated:h=>{h&&Lr(h),w(e.token,M,I)}})]})}),r.jsxs(Xv,{"aria-label":"Navegação rápida móvel","data-mobile-bottom-nav":"true",children:[r.jsxs($a,{type:"button",$active:q==="NETWORK",onClick:()=>{ft(!1),V("NETWORK")},children:[r.jsx(Ei,{size:18}),r.jsx("span",{children:"Rede"})]}),r.jsxs($a,{type:"button",$active:q==="MAP",onClick:()=>{ft(!1),V("MAP")},children:[r.jsx(Cu,{size:18}),r.jsx("span",{children:"Mapa"})]}),r.jsxs($a,{type:"button",$active:q==="MESSAGES",$badgeTone:"msg",onClick:()=>{ft(!1),V("MESSAGES")},children:[r.jsx(Os,{size:18}),r.jsx("span",{children:"Mensagens"}),qt>0&&r.jsx("span",{className:"b-badge",children:qt>99?"99+":qt})]}),r.jsxs($a,{type:"button",$active:q==="INVENTORY",onClick:()=>{ft(!1),V("INVENTORY")},children:[r.jsx($u,{size:18}),r.jsx("span",{children:"Inventário"})]}),r.jsxs($a,{type:"button",$active:q==="ANALYTICS"||q==="MONITORING"||q==="SETTINGS"||cn,onClick:()=>ft(h=>!h),children:[r.jsx(am,{size:18}),r.jsx("span",{children:"Mais"}),kn>0&&r.jsx("span",{className:"b-badge",children:kn>99?"99+":kn})]})]}),cn&&r.jsx(Yv,{"data-mobile-nav-backdrop":"true",onClick:()=>ft(!1),children:r.jsxs(Qv,{role:"dialog","aria-modal":"true","aria-label":"Menu de navegação Pulso RMM","data-mobile-nav-sheet":"true",onClick:h=>h.stopPropagation(),children:[r.jsxs("div",{className:"m-sheet-head",children:[r.jsxs(Um,{children:[r.jsx(Cc,{size:24}),r.jsxs("div",{className:"brand-copy",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx("span",{style:{fontSize:"0.7rem",color:de.colors.textSecondary},children:pt?"Tempo real ativo":"Reconectando"})]})]}),r.jsx(Uu,{type:"button",$iconOnly:!0,onClick:()=>ft(!1),"aria-label":"Fechar menu",style:{width:38,height:38},children:r.jsx($r,{size:18})})]}),r.jsxs("div",{className:"m-user-card",children:[r.jsx("span",{className:"m-avatar",children:Hm(e.user.name)}),r.jsxs("div",{className:"m-user-meta",children:[r.jsx("span",{className:"m-user-name",children:Nc(e.user.name)}),r.jsxs("span",{className:"m-user-role",children:[Hu[e.user.role]||e.user.role," · ",e.user.email]})]})]}),r.jsxs("div",{className:"m-nav-list",children:[r.jsx("span",{className:"m-nav-section-label",children:"Módulos"}),r.jsx(ur,{type:"button",$active:q==="NETWORK",onClick:()=>{V("NETWORK"),ft(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Ei,{size:17}),r.jsx("span",{children:"Rede (NOC)"})]})}),r.jsx(ur,{type:"button",$active:q==="ANALYTICS",onClick:()=>{V("ANALYTICS"),ft(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(lm,{size:17}),r.jsx("span",{children:"Gráficos"})]})}),r.jsx(ur,{type:"button",$active:q==="MAP",onClick:()=>{V("MAP"),ft(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Cu,{size:17}),r.jsx("span",{children:"Mapa 3D"})]})}),r.jsxs(ur,{type:"button",$active:q==="MESSAGES",onClick:()=>{V("MESSAGES"),ft(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(Os,{size:17}),r.jsx("span",{children:"Mensagens"})]}),qt>0&&r.jsx("span",{className:"item-badge msg",children:qt})]}),r.jsx(ur,{type:"button",$active:q==="INVENTORY",onClick:()=>{V("INVENTORY"),ft(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx($u,{size:17}),r.jsx("span",{children:"Inventário"})]})}),r.jsxs(ur,{type:"button",$active:q==="MONITORING",onClick:()=>{V("MONITORING"),ft(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(sm,{size:17}),r.jsx("span",{children:"Monitoramento"})]}),kn>0&&r.jsx("span",{className:"item-badge",children:kn})]}),r.jsx(ur,{type:"button",$active:q==="SETTINGS",onClick:()=>{V("SETTINGS"),ft(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Iu,{size:17}),r.jsx("span",{children:"Configurações"})]})}),vr&&q==="MAP"&&r.jsxs(r.Fragment,{children:[r.jsx("span",{className:"m-nav-section-label",children:"Unidade atual"}),r.jsx(ur,{type:"button",onClick:()=>{ft(!1),Gn("CREATE_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Eu,{size:17}),r.jsx("span",{children:"Nova unidade de saúde"})]})}),ne&&r.jsx(ur,{type:"button",onClick:()=>{ft(!1),Gn("EDIT_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Sc,{size:17}),r.jsx("span",{children:"Editar unidade selecionada"})]})})]})]}),r.jsxs("div",{className:"m-sheet-footer",children:[((Xs=e.user)==null?void 0:Xs.role)!=="DEMO"&&r.jsx(ur,{type:"button",onClick:()=>{ft(!1),Dr()},children:r.jsxs("span",{className:"item-left",children:[r.jsx(rm,{size:17}),r.jsx("span",{children:"Baixar Agente (.exe)"})]})}),((Yi=e.user)==null?void 0:Yi.role)==="ADMIN_N2"&&r.jsx(ur,{type:"button",onClick:()=>{ft(!1),Un("AGENTS"),V("SETTINGS")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(up,{size:17}),r.jsx("span",{children:"Atualizar agentes (OTA)"})]})}),r.jsx(ur,{type:"button",$danger:!0,onClick:()=>{ft(!1),rr("")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(om,{size:17}),r.jsx("span",{children:"Encerrar sessão"})]})})]})]})})]}),r.jsx($v,{isOpen:Jt.isOpen,initialMode:Jt.mode,units:X,activeUnit:ne,targetSector:Jt.targetSector,machines:ee,onClose:ms,onCreateUnit:Gc,onUpdateUnit:qc,onDeleteUnit:Yc,onCreateSector:Qc,onUpdateSector:Xc,onDeleteSector:Jc,onApplyCorporateTemplate:((Qi=e.user)==null?void 0:Qi.role)==="ADMIN_N2"?Kc:null,onReorganizeUnitLayout:((Xi=e.user)==null?void 0:Xi.role)==="ADMIN_N2"?Qa:null,defaultFloorLevel:Xe!=="ALL"?Number(Xe):1}),ps&&q==="MAP"&&r.jsx(tv,{token:e.token,deviceId:ps,currentUser:e.user,syncNonce:Ar,onClose:()=>Jn(null),onDeletedDevice:()=>{Jn(null),w(e.token,M,I)},onUpdatedDevice:()=>w(e.token,M,I),onOpenProbeMachine:h=>{Jn(null);const E=k.find(x=>Number(x.id)===Number(h));E&&zo(E)}}),m&&r.jsx(nw,{onClick:()=>v(!1),children:r.jsxs(rw,{onClick:h=>h.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Busca rápida global","data-global-search-modal":"true",children:[r.jsxs("div",{className:"qs-input-row",children:[r.jsx(Fa,{size:16}),r.jsx("input",{ref:me,type:"text",placeholder:"Buscar estação por hostname, usuário, IP, MAC, serial ou impressora...",value:S,onChange:h=>{G(h.target.value),L(0)},onKeyDown:h=>{h.key==="ArrowDown"?(h.preventDefault(),L(E=>or.length===0?0:(E+1)%or.length)):h.key==="ArrowUp"?(h.preventDefault(),L(E=>or.length===0?0:(E-1+or.length)%or.length)):h.key==="Enter"&&or[P]&&(h.preventDefault(),qa(or[P]))}}),r.jsx("kbd",{children:"ESC"})]}),r.jsx("div",{className:"qs-list",children:or.length===0?r.jsxs("div",{className:"qs-empty",children:["Nenhuma estação ou ativo de rede encontrado para “",S,"”."]}):or.map((h,E)=>r.jsxs(ow,{type:"button",$dot:h.dot,$active:E===P,onMouseEnter:()=>L(E),onClick:()=>qa(h),children:[r.jsxs("span",{className:"qr-left",children:[r.jsx("span",{className:"qr-dot"}),r.jsxs("span",{className:"qr-copy",children:[r.jsx("span",{className:"qr-title",children:h.title}),r.jsx("span",{className:"qr-sub",children:h.subtitle||"Sem unidade vinculada"})]})]}),r.jsx("span",{className:"qr-right",children:h.right})]},h.key))}),r.jsxs("div",{className:"qs-foot",children:[r.jsx("span",{children:"↑↓ navegar · Enter abrir no Mapa 3D"}),r.jsxs("span",{children:[or.length," resultado(s)"]})]})]})}),((rl=e.user)==null?void 0:rl.role)==="ADMIN_N2"&&an&&r.jsxs(kw,{role:"status","aria-live":"polite",$downgrade:!!an.has_downgrade,children:[r.jsxs("div",{className:"toast-head",children:[r.jsxs("span",{className:"toast-badge",children:[r.jsx(as,{size:13}),an.has_downgrade?"REDUÇÃO / REMOÇÃO DE HARDWARE":"ALTERAÇÃO DE HARDWARE"]}),r.jsx("span",{className:"toast-host",children:an.hostname||`PC #${an.machine_id||""}`})]}),r.jsx("div",{className:"toast-msg",children:an.summary||"Alteração física de hardware detectada pela telemetria."}),r.jsxs("div",{className:"toast-actions",children:[r.jsx("button",{type:"button",className:"toast-btn",onClick:()=>bt(null),children:"Fechar"}),r.jsx("button",{type:"button",className:"toast-btn primary",onClick:()=>{xr("CHANGES"),V("INVENTORY"),bt(null)},children:"Ver alterações"})]})]})]})}class Cw extends Xt.Component{constructor(i){super(i);Eh(this,"handleReload",()=>{window.location.reload()});this.state={hasError:!1,isChunkError:!1,errorMessage:""}}static getDerivedStateFromError(i){return{hasError:!0,isChunkError:op(i),errorMessage:String((i==null?void 0:i.message)||i||"")}}componentDidCatch(i){op(i)&&kp()}render(){if(!this.state.hasError)return this.props.children;const{isChunkError:i,errorMessage:l}=this.state;return r.jsx("div",{style:{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#F6F7F5",padding:"24px",fontFamily:"'IBM Plex Sans', system-ui, -apple-system, sans-serif",color:"#1E2420"},children:r.jsxs("div",{style:{width:"100%",maxWidth:"460px",background:"#FFFFFF",border:"1px solid rgba(30, 36, 32, 0.12)",borderRadius:"14px",padding:"28px",boxShadow:"0 12px 32px rgba(17, 24, 20, 0.08)"},children:[r.jsx("div",{style:{display:"inline-flex",alignItems:"center",gap:"8px",padding:"4px 10px",borderRadius:"999px",background:"rgba(45, 106, 79, 0.1)",color:"#2D6A4F",fontSize:"0.75rem",fontWeight:600,marginBottom:"14px"},children:"Pulso RMM · Atualização do Painel"}),r.jsx("h1",{style:{margin:"0 0 10px",fontSize:"1.2rem",fontWeight:700,color:"#1E2420"},children:i?"Nova versão do painel disponível":"Não foi possível renderizar esta tela"}),r.jsx("p",{style:{margin:"0 0 18px",fontSize:"0.9rem",lineHeight:1.55,color:"#526056"},children:i?"O servidor recebeu uma atualização enquanto esta aba estava aberta. Recarregue o painel para baixar os arquivos mais recentes.":"Ocorreu uma falha inesperada ao carregar este módulo. Clique abaixo para recarregar o painel com segurança."}),!i&&l&&r.jsx("div",{style:{marginBottom:"18px",padding:"10px 12px",borderRadius:"8px",background:"#F6F7F5",border:"1px solid rgba(30, 36, 32, 0.09)",fontFamily:"'IBM Plex Mono', monospace",fontSize:"0.76rem",color:"#526056",wordBreak:"break-word"},children:l}),r.jsx("button",{type:"button",onClick:this.handleReload,style:{width:"100%",padding:"11px 16px",border:"none",borderRadius:"8px",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.9rem",fontWeight:600,cursor:"pointer"},children:"Recarregar painel"})]})})}}cy();Kx.createRoot(document.getElementById("root")).render(r.jsx(Xt.StrictMode,{children:r.jsx(Cw,{children:r.jsx(_w,{})})}));export{O1 as $,Ce as A,Tc as B,Fa as C,Hg as D,Em as E,Rv as F,Ic as G,Og as H,im as I,Iu as J,Eu as K,Cm as L,Ma as M,Ib as N,Ac as O,tv as P,$r as Q,Xt as R,Fw as S,pr as T,Us as U,Ci as V,Iv as W,Ni as X,B1 as Y,Bs as Z,Np as _,jc as a,Zr as a0,rm as a1,Pa as a2,dp as a3,oc as a4,um as a5,d1 as a6,Rw as a7,s1 as a8,ji as a9,Ow as aA,f1 as aB,o1 as aC,Tu as aD,Fg as aE,Sc as aa,Rc as ab,_i as ac,Ei as ad,Da as ae,Rp as af,$u as ag,Tw as ah,zg as ai,va as aj,r1 as ak,Aw as al,c1 as am,Iw as an,Lg as ao,up as ap,$c as aq,D1 as ar,Cc as as,It as at,Pw as au,Mw as av,zw as aw,Lw as ax,de as ay,Cu as az,Ir as b,Bw as c,Bg as d,Os as e,ce as f,Ug as g,N as h,Dw as i,r as j,u1 as k,as as l,ls as m,ko as n,p1 as o,vi as p,Vg as q,y as r,Uw as s,Ru as t,nm as u,Hw as v,F1 as w,Kx as x,hp as y,Fx as z};
