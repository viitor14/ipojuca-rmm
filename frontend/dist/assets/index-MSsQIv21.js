const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DigitalTwin3D-CcYUWVII.js","assets/assetLoader-CTta8Tg5.js","assets/ModelShowcase-Qw1vnsM-.js","assets/InventoryView-DPXJt9ub.js","assets/FleetChartsPanel-B61uKvHO.js","assets/MonitoringAuditView-DghNC9Hg.js","assets/RemoteRecordingPlayerModal-D8F_rUEg.js","assets/SettingsView-DePLDLb0.js","assets/NetworkOverviewView-B6hmi9T8.js"])))=>i.map(i=>d[i]);
var zx=Object.defineProperty;var Lx=(e,o,i)=>o in e?zx(e,o,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[o]=i;var Eh=(e,o,i)=>Lx(e,typeof o!="symbol"?o+"":o,i);(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))l(u);new MutationObserver(u=>{for(const p of u)if(p.type==="childList")for(const m of p.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&l(m)}).observe(document,{childList:!0,subtree:!0});function i(u){const p={};return u.integrity&&(p.integrity=u.integrity),u.referrerPolicy&&(p.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?p.credentials="include":u.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function l(u){if(u.ep)return;u.ep=!0;const p=i(u);fetch(u.href,p)}})();function Ox(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var fu={exports:{}},xa={},hu={exports:{}},Je={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ch;function Fx(){if(Ch)return Je;Ch=1;var e=Symbol.for("react.element"),o=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),p=Symbol.for("react.provider"),m=Symbol.for("react.context"),v=Symbol.for("react.forward_ref"),S=Symbol.for("react.suspense"),V=Symbol.for("react.memo"),P=Symbol.for("react.lazy"),z=Symbol.iterator;function X(g){return g===null||typeof g!="object"?null:(g=z&&g[z]||g["@@iterator"],typeof g=="function"?g:null)}var me={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},J=Object.assign,Z={};function L(g,H,ue){this.props=g,this.context=H,this.refs=Z,this.updater=ue||me}L.prototype.isReactComponent={},L.prototype.setState=function(g,H){if(typeof g!="object"&&typeof g!="function"&&g!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,g,H,"setState")},L.prototype.forceUpdate=function(g){this.updater.enqueueForceUpdate(this,g,"forceUpdate")};function K(){}K.prototype=L.prototype;function k(g,H,ue){this.props=g,this.context=H,this.refs=Z,this.updater=ue||me}var $=k.prototype=new K;$.constructor=k,J($,L.prototype),$.isPureReactComponent=!0;var q=Array.isArray,G=Object.prototype.hasOwnProperty,ge={current:null},te={key:!0,ref:!0,__self:!0,__source:!0};function ye(g,H,ue){var pe,je={},Pe=null,le=null;if(H!=null)for(pe in H.ref!==void 0&&(le=H.ref),H.key!==void 0&&(Pe=""+H.key),H)G.call(H,pe)&&!te.hasOwnProperty(pe)&&(je[pe]=H[pe]);var xe=arguments.length-2;if(xe===1)je.children=ue;else if(1<xe){for(var He=Array(xe),Fe=0;Fe<xe;Fe++)He[Fe]=arguments[Fe+2];je.children=He}if(g&&g.defaultProps)for(pe in xe=g.defaultProps,xe)je[pe]===void 0&&(je[pe]=xe[pe]);return{$$typeof:e,type:g,key:Pe,ref:le,props:je,_owner:ge.current}}function A(g,H){return{$$typeof:e,type:g.type,key:H,ref:g.ref,props:g.props,_owner:g._owner}}function We(g){return typeof g=="object"&&g!==null&&g.$$typeof===e}function ve(g){var H={"=":"=0",":":"=2"};return"$"+g.replace(/[=:]/g,function(ue){return H[ue]})}var Le=/\/+/g;function ae(g,H){return typeof g=="object"&&g!==null&&g.key!=null?ve(""+g.key):H.toString(36)}function Oe(g,H,ue,pe,je){var Pe=typeof g;(Pe==="undefined"||Pe==="boolean")&&(g=null);var le=!1;if(g===null)le=!0;else switch(Pe){case"string":case"number":le=!0;break;case"object":switch(g.$$typeof){case e:case o:le=!0}}if(le)return le=g,je=je(le),g=pe===""?"."+ae(le,0):pe,q(je)?(ue="",g!=null&&(ue=g.replace(Le,"$&/")+"/"),Oe(je,H,ue,"",function(Fe){return Fe})):je!=null&&(We(je)&&(je=A(je,ue+(!je.key||le&&le.key===je.key?"":(""+je.key).replace(Le,"$&/")+"/")+g)),H.push(je)),1;if(le=0,pe=pe===""?".":pe+":",q(g))for(var xe=0;xe<g.length;xe++){Pe=g[xe];var He=pe+ae(Pe,xe);le+=Oe(Pe,H,ue,He,je)}else if(He=X(g),typeof He=="function")for(g=He.call(g),xe=0;!(Pe=g.next()).done;)Pe=Pe.value,He=pe+ae(Pe,xe++),le+=Oe(Pe,H,ue,He,je);else if(Pe==="object")throw H=String(g),Error("Objects are not valid as a React child (found: "+(H==="[object Object]"?"object with keys {"+Object.keys(g).join(", ")+"}":H)+"). If you meant to render a collection of children, use an array instead.");return le}function it(g,H,ue){if(g==null)return g;var pe=[],je=0;return Oe(g,pe,"","",function(Pe){return H.call(ue,Pe,je++)}),pe}function F(g){if(g._status===-1){var H=g._result;H=H(),H.then(function(ue){(g._status===0||g._status===-1)&&(g._status=1,g._result=ue)},function(ue){(g._status===0||g._status===-1)&&(g._status=2,g._result=ue)}),g._status===-1&&(g._status=0,g._result=H)}if(g._status===1)return g._result.default;throw g._result}var Te={current:null},T={transition:null},W={ReactCurrentDispatcher:Te,ReactCurrentBatchConfig:T,ReactCurrentOwner:ge};function R(){throw Error("act(...) is not supported in production builds of React.")}return Je.Children={map:it,forEach:function(g,H,ue){it(g,function(){H.apply(this,arguments)},ue)},count:function(g){var H=0;return it(g,function(){H++}),H},toArray:function(g){return it(g,function(H){return H})||[]},only:function(g){if(!We(g))throw Error("React.Children.only expected to receive a single React element child.");return g}},Je.Component=L,Je.Fragment=i,Je.Profiler=u,Je.PureComponent=k,Je.StrictMode=l,Je.Suspense=S,Je.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=W,Je.act=R,Je.cloneElement=function(g,H,ue){if(g==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+g+".");var pe=J({},g.props),je=g.key,Pe=g.ref,le=g._owner;if(H!=null){if(H.ref!==void 0&&(Pe=H.ref,le=ge.current),H.key!==void 0&&(je=""+H.key),g.type&&g.type.defaultProps)var xe=g.type.defaultProps;for(He in H)G.call(H,He)&&!te.hasOwnProperty(He)&&(pe[He]=H[He]===void 0&&xe!==void 0?xe[He]:H[He])}var He=arguments.length-2;if(He===1)pe.children=ue;else if(1<He){xe=Array(He);for(var Fe=0;Fe<He;Fe++)xe[Fe]=arguments[Fe+2];pe.children=xe}return{$$typeof:e,type:g.type,key:je,ref:Pe,props:pe,_owner:le}},Je.createContext=function(g){return g={$$typeof:m,_currentValue:g,_currentValue2:g,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},g.Provider={$$typeof:p,_context:g},g.Consumer=g},Je.createElement=ye,Je.createFactory=function(g){var H=ye.bind(null,g);return H.type=g,H},Je.createRef=function(){return{current:null}},Je.forwardRef=function(g){return{$$typeof:v,render:g}},Je.isValidElement=We,Je.lazy=function(g){return{$$typeof:P,_payload:{_status:-1,_result:g},_init:F}},Je.memo=function(g,H){return{$$typeof:V,type:g,compare:H===void 0?null:H}},Je.startTransition=function(g){var H=T.transition;T.transition={};try{g()}finally{T.transition=H}},Je.unstable_act=R,Je.useCallback=function(g,H){return Te.current.useCallback(g,H)},Je.useContext=function(g){return Te.current.useContext(g)},Je.useDebugValue=function(){},Je.useDeferredValue=function(g){return Te.current.useDeferredValue(g)},Je.useEffect=function(g,H){return Te.current.useEffect(g,H)},Je.useId=function(){return Te.current.useId()},Je.useImperativeHandle=function(g,H,ue){return Te.current.useImperativeHandle(g,H,ue)},Je.useInsertionEffect=function(g,H){return Te.current.useInsertionEffect(g,H)},Je.useLayoutEffect=function(g,H){return Te.current.useLayoutEffect(g,H)},Je.useMemo=function(g,H){return Te.current.useMemo(g,H)},Je.useReducer=function(g,H,ue){return Te.current.useReducer(g,H,ue)},Je.useRef=function(g){return Te.current.useRef(g)},Je.useState=function(g){return Te.current.useState(g)},Je.useSyncExternalStore=function(g,H,ue){return Te.current.useSyncExternalStore(g,H,ue)},Je.useTransition=function(){return Te.current.useTransition()},Je.version="18.3.1",Je}var $h;function hp(){return $h||($h=1,hu.exports=Fx()),hu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rh;function Dx(){if(Rh)return xa;Rh=1;var e=hp(),o=Symbol.for("react.element"),i=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,u=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,p={key:!0,ref:!0,__self:!0,__source:!0};function m(v,S,V){var P,z={},X=null,me=null;V!==void 0&&(X=""+V),S.key!==void 0&&(X=""+S.key),S.ref!==void 0&&(me=S.ref);for(P in S)l.call(S,P)&&!p.hasOwnProperty(P)&&(z[P]=S[P]);if(v&&v.defaultProps)for(P in S=v.defaultProps,S)z[P]===void 0&&(z[P]=S[P]);return{$$typeof:o,type:v,key:X,ref:me,props:z,_owner:u.current}}return xa.Fragment=i,xa.jsx=m,xa.jsxs=m,xa}var Ih;function Bx(){return Ih||(Ih=1,fu.exports=Dx()),fu.exports}var n=Bx(),y=hp();const Xt=Ox(y);var Kl={},mu={exports:{}},Or={},gu={exports:{}},xu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ah;function Hx(){return Ah||(Ah=1,(function(e){function o(T,W){var R=T.length;T.push(W);e:for(;0<R;){var g=R-1>>>1,H=T[g];if(0<u(H,W))T[g]=W,T[R]=H,R=g;else break e}}function i(T){return T.length===0?null:T[0]}function l(T){if(T.length===0)return null;var W=T[0],R=T.pop();if(R!==W){T[0]=R;e:for(var g=0,H=T.length,ue=H>>>1;g<ue;){var pe=2*(g+1)-1,je=T[pe],Pe=pe+1,le=T[Pe];if(0>u(je,R))Pe<H&&0>u(le,je)?(T[g]=le,T[Pe]=R,g=Pe):(T[g]=je,T[pe]=R,g=pe);else if(Pe<H&&0>u(le,R))T[g]=le,T[Pe]=R,g=Pe;else break e}}return W}function u(T,W){var R=T.sortIndex-W.sortIndex;return R!==0?R:T.id-W.id}if(typeof performance=="object"&&typeof performance.now=="function"){var p=performance;e.unstable_now=function(){return p.now()}}else{var m=Date,v=m.now();e.unstable_now=function(){return m.now()-v}}var S=[],V=[],P=1,z=null,X=3,me=!1,J=!1,Z=!1,L=typeof setTimeout=="function"?setTimeout:null,K=typeof clearTimeout=="function"?clearTimeout:null,k=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function $(T){for(var W=i(V);W!==null;){if(W.callback===null)l(V);else if(W.startTime<=T)l(V),W.sortIndex=W.expirationTime,o(S,W);else break;W=i(V)}}function q(T){if(Z=!1,$(T),!J)if(i(S)!==null)J=!0,F(G);else{var W=i(V);W!==null&&Te(q,W.startTime-T)}}function G(T,W){J=!1,Z&&(Z=!1,K(ye),ye=-1),me=!0;var R=X;try{for($(W),z=i(S);z!==null&&(!(z.expirationTime>W)||T&&!ve());){var g=z.callback;if(typeof g=="function"){z.callback=null,X=z.priorityLevel;var H=g(z.expirationTime<=W);W=e.unstable_now(),typeof H=="function"?z.callback=H:z===i(S)&&l(S),$(W)}else l(S);z=i(S)}if(z!==null)var ue=!0;else{var pe=i(V);pe!==null&&Te(q,pe.startTime-W),ue=!1}return ue}finally{z=null,X=R,me=!1}}var ge=!1,te=null,ye=-1,A=5,We=-1;function ve(){return!(e.unstable_now()-We<A)}function Le(){if(te!==null){var T=e.unstable_now();We=T;var W=!0;try{W=te(!0,T)}finally{W?ae():(ge=!1,te=null)}}else ge=!1}var ae;if(typeof k=="function")ae=function(){k(Le)};else if(typeof MessageChannel<"u"){var Oe=new MessageChannel,it=Oe.port2;Oe.port1.onmessage=Le,ae=function(){it.postMessage(null)}}else ae=function(){L(Le,0)};function F(T){te=T,ge||(ge=!0,ae())}function Te(T,W){ye=L(function(){T(e.unstable_now())},W)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(T){T.callback=null},e.unstable_continueExecution=function(){J||me||(J=!0,F(G))},e.unstable_forceFrameRate=function(T){0>T||125<T?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):A=0<T?Math.floor(1e3/T):5},e.unstable_getCurrentPriorityLevel=function(){return X},e.unstable_getFirstCallbackNode=function(){return i(S)},e.unstable_next=function(T){switch(X){case 1:case 2:case 3:var W=3;break;default:W=X}var R=X;X=W;try{return T()}finally{X=R}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(T,W){switch(T){case 1:case 2:case 3:case 4:case 5:break;default:T=3}var R=X;X=T;try{return W()}finally{X=R}},e.unstable_scheduleCallback=function(T,W,R){var g=e.unstable_now();switch(typeof R=="object"&&R!==null?(R=R.delay,R=typeof R=="number"&&0<R?g+R:g):R=g,T){case 1:var H=-1;break;case 2:H=250;break;case 5:H=1073741823;break;case 4:H=1e4;break;default:H=5e3}return H=R+H,T={id:P++,callback:W,priorityLevel:T,startTime:R,expirationTime:H,sortIndex:-1},R>g?(T.sortIndex=R,o(V,T),i(S)===null&&T===i(V)&&(Z?(K(ye),ye=-1):Z=!0,Te(q,R-g))):(T.sortIndex=H,o(S,T),J||me||(J=!0,F(G))),T},e.unstable_shouldYield=ve,e.unstable_wrapCallback=function(T){var W=X;return function(){var R=X;X=W;try{return T.apply(this,arguments)}finally{X=R}}}})(xu)),xu}var Th;function Ux(){return Th||(Th=1,gu.exports=Hx()),gu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ph;function Wx(){if(Ph)return Or;Ph=1;var e=hp(),o=Ux();function i(t){for(var r="https://reactjs.org/docs/error-decoder.html?invariant="+t,s=1;s<arguments.length;s++)r+="&args[]="+encodeURIComponent(arguments[s]);return"Minified React error #"+t+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var l=new Set,u={};function p(t,r){m(t,r),m(t+"Capture",r)}function m(t,r){for(u[t]=r,t=0;t<r.length;t++)l.add(r[t])}var v=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),S=Object.prototype.hasOwnProperty,V=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,P={},z={};function X(t){return S.call(z,t)?!0:S.call(P,t)?!1:V.test(t)?z[t]=!0:(P[t]=!0,!1)}function me(t,r,s,a){if(s!==null&&s.type===0)return!1;switch(typeof r){case"function":case"symbol":return!0;case"boolean":return a?!1:s!==null?!s.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function J(t,r,s,a){if(r===null||typeof r>"u"||me(t,r,s,a))return!0;if(a)return!1;if(s!==null)switch(s.type){case 3:return!r;case 4:return r===!1;case 5:return isNaN(r);case 6:return isNaN(r)||1>r}return!1}function Z(t,r,s,a,c,d,f){this.acceptsBooleans=r===2||r===3||r===4,this.attributeName=a,this.attributeNamespace=c,this.mustUseProperty=s,this.propertyName=t,this.type=r,this.sanitizeURL=d,this.removeEmptyString=f}var L={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){L[t]=new Z(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var r=t[0];L[r]=new Z(r,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){L[t]=new Z(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){L[t]=new Z(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){L[t]=new Z(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){L[t]=new Z(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){L[t]=new Z(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){L[t]=new Z(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){L[t]=new Z(t,5,!1,t.toLowerCase(),null,!1,!1)});var K=/[\-:]([a-z])/g;function k(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var r=t.replace(K,k);L[r]=new Z(r,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var r=t.replace(K,k);L[r]=new Z(r,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var r=t.replace(K,k);L[r]=new Z(r,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){L[t]=new Z(t,1,!1,t.toLowerCase(),null,!1,!1)}),L.xlinkHref=new Z("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){L[t]=new Z(t,1,!1,t.toLowerCase(),null,!0,!0)});function $(t,r,s,a){var c=L.hasOwnProperty(r)?L[r]:null;(c!==null?c.type!==0:a||!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(J(r,s,c,a)&&(s=null),a||c===null?X(r)&&(s===null?t.removeAttribute(r):t.setAttribute(r,""+s)):c.mustUseProperty?t[c.propertyName]=s===null?c.type===3?!1:"":s:(r=c.attributeName,a=c.attributeNamespace,s===null?t.removeAttribute(r):(c=c.type,s=c===3||c===4&&s===!0?"":""+s,a?t.setAttributeNS(a,r,s):t.setAttribute(r,s))))}var q=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,G=Symbol.for("react.element"),ge=Symbol.for("react.portal"),te=Symbol.for("react.fragment"),ye=Symbol.for("react.strict_mode"),A=Symbol.for("react.profiler"),We=Symbol.for("react.provider"),ve=Symbol.for("react.context"),Le=Symbol.for("react.forward_ref"),ae=Symbol.for("react.suspense"),Oe=Symbol.for("react.suspense_list"),it=Symbol.for("react.memo"),F=Symbol.for("react.lazy"),Te=Symbol.for("react.offscreen"),T=Symbol.iterator;function W(t){return t===null||typeof t!="object"?null:(t=T&&t[T]||t["@@iterator"],typeof t=="function"?t:null)}var R=Object.assign,g;function H(t){if(g===void 0)try{throw Error()}catch(s){var r=s.stack.trim().match(/\n( *(at )?)/);g=r&&r[1]||""}return`
`+g+t}var ue=!1;function pe(t,r){if(!t||ue)return"";ue=!0;var s=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(r)if(r=function(){throw Error()},Object.defineProperty(r.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(r,[])}catch(O){var a=O}Reflect.construct(t,[],r)}else{try{r.call()}catch(O){a=O}t.call(r.prototype)}else{try{throw Error()}catch(O){a=O}t()}}catch(O){if(O&&a&&typeof O.stack=="string"){for(var c=O.stack.split(`
`),d=a.stack.split(`
`),f=c.length-1,b=d.length-1;1<=f&&0<=b&&c[f]!==d[b];)b--;for(;1<=f&&0<=b;f--,b--)if(c[f]!==d[b]){if(f!==1||b!==1)do if(f--,b--,0>b||c[f]!==d[b]){var j=`
`+c[f].replace(" at new "," at ");return t.displayName&&j.includes("<anonymous>")&&(j=j.replace("<anonymous>",t.displayName)),j}while(1<=f&&0<=b);break}}}finally{ue=!1,Error.prepareStackTrace=s}return(t=t?t.displayName||t.name:"")?H(t):""}function je(t){switch(t.tag){case 5:return H(t.type);case 16:return H("Lazy");case 13:return H("Suspense");case 19:return H("SuspenseList");case 0:case 2:case 15:return t=pe(t.type,!1),t;case 11:return t=pe(t.type.render,!1),t;case 1:return t=pe(t.type,!0),t;default:return""}}function Pe(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case te:return"Fragment";case ge:return"Portal";case A:return"Profiler";case ye:return"StrictMode";case ae:return"Suspense";case Oe:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case ve:return(t.displayName||"Context")+".Consumer";case We:return(t._context.displayName||"Context")+".Provider";case Le:var r=t.render;return t=t.displayName,t||(t=r.displayName||r.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case it:return r=t.displayName||null,r!==null?r:Pe(t.type)||"Memo";case F:r=t._payload,t=t._init;try{return Pe(t(r))}catch{}}return null}function le(t){var r=t.type;switch(t.tag){case 24:return"Cache";case 9:return(r.displayName||"Context")+".Consumer";case 10:return(r._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=r.render,t=t.displayName||t.name||"",r.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return r;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Pe(r);case 8:return r===ye?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r}return null}function xe(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function He(t){var r=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(r==="checkbox"||r==="radio")}function Fe(t){var r=He(t)?"checked":"value",s=Object.getOwnPropertyDescriptor(t.constructor.prototype,r),a=""+t[r];if(!t.hasOwnProperty(r)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var c=s.get,d=s.set;return Object.defineProperty(t,r,{configurable:!0,get:function(){return c.call(this)},set:function(f){a=""+f,d.call(this,f)}}),Object.defineProperty(t,r,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(f){a=""+f},stopTracking:function(){t._valueTracker=null,delete t[r]}}}}function Rt(t){t._valueTracker||(t._valueTracker=Fe(t))}function ft(t){if(!t)return!1;var r=t._valueTracker;if(!r)return!0;var s=r.getValue(),a="";return t&&(a=He(t)?t.checked?"true":"false":t.value),t=a,t!==s?(r.setValue(t),!0):!1}function Ft(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Ke(t,r){var s=r.checked;return R({},r,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:s??t._wrapperState.initialChecked})}function Ge(t,r){var s=r.defaultValue==null?"":r.defaultValue,a=r.checked!=null?r.checked:r.defaultChecked;s=xe(r.value!=null?r.value:s),t._wrapperState={initialChecked:a,initialValue:s,controlled:r.type==="checkbox"||r.type==="radio"?r.checked!=null:r.value!=null}}function Xe(t,r){r=r.checked,r!=null&&$(t,"checked",r,!1)}function Ue(t,r){Xe(t,r);var s=xe(r.value),a=r.type;if(s!=null)a==="number"?(s===0&&t.value===""||t.value!=s)&&(t.value=""+s):t.value!==""+s&&(t.value=""+s);else if(a==="submit"||a==="reset"){t.removeAttribute("value");return}r.hasOwnProperty("value")?U(t,r.type,s):r.hasOwnProperty("defaultValue")&&U(t,r.type,xe(r.defaultValue)),r.checked==null&&r.defaultChecked!=null&&(t.defaultChecked=!!r.defaultChecked)}function Vt(t,r,s){if(r.hasOwnProperty("value")||r.hasOwnProperty("defaultValue")){var a=r.type;if(!(a!=="submit"&&a!=="reset"||r.value!==void 0&&r.value!==null))return;r=""+t._wrapperState.initialValue,s||r===t.value||(t.value=r),t.defaultValue=r}s=t.name,s!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,s!==""&&(t.name=s)}function U(t,r,s){(r!=="number"||Ft(t.ownerDocument)!==t)&&(s==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+s&&(t.defaultValue=""+s))}var De=Array.isArray;function Ye(t,r,s,a){if(t=t.options,r){r={};for(var c=0;c<s.length;c++)r["$"+s[c]]=!0;for(s=0;s<t.length;s++)c=r.hasOwnProperty("$"+t[s].value),t[s].selected!==c&&(t[s].selected=c),c&&a&&(t[s].defaultSelected=!0)}else{for(s=""+xe(s),r=null,c=0;c<t.length;c++){if(t[c].value===s){t[c].selected=!0,a&&(t[c].defaultSelected=!0);return}r!==null||t[c].disabled||(r=t[c])}r!==null&&(r.selected=!0)}}function _t(t,r){if(r.dangerouslySetInnerHTML!=null)throw Error(i(91));return R({},r,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Ze(t,r){var s=r.value;if(s==null){if(s=r.children,r=r.defaultValue,s!=null){if(r!=null)throw Error(i(92));if(De(s)){if(1<s.length)throw Error(i(93));s=s[0]}r=s}r==null&&(r=""),s=r}t._wrapperState={initialValue:xe(s)}}function nr(t,r){var s=xe(r.value),a=xe(r.defaultValue);s!=null&&(s=""+s,s!==t.value&&(t.value=s),r.defaultValue==null&&t.defaultValue!==s&&(t.defaultValue=s)),a!=null&&(t.defaultValue=""+a)}function nt(t){var r=t.textContent;r===t._wrapperState.initialValue&&r!==""&&r!==null&&(t.value=r)}function It(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function jt(t,r){return t==null||t==="http://www.w3.org/1999/xhtml"?It(r):t==="http://www.w3.org/2000/svg"&&r==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Rr,or=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(r,s,a,c){MSApp.execUnsafeLocalFunction(function(){return t(r,s,a,c)})}:t})(function(t,r){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=r;else{for(Rr=Rr||document.createElement("div"),Rr.innerHTML="<svg>"+r.valueOf().toString()+"</svg>",r=Rr.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;r.firstChild;)t.appendChild(r.firstChild)}});function Mt(t,r){if(r){var s=t.firstChild;if(s&&s===t.lastChild&&s.nodeType===3){s.nodeValue=r;return}}t.textContent=r}var zt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Yr=["Webkit","ms","Moz","O"];Object.keys(zt).forEach(function(t){Yr.forEach(function(r){r=r+t.charAt(0).toUpperCase()+t.substring(1),zt[r]=zt[t]})});function Dr(t,r,s){return r==null||typeof r=="boolean"||r===""?"":s||typeof r!="number"||r===0||zt.hasOwnProperty(t)&&zt[t]?(""+r).trim():r+"px"}function br(t,r){t=t.style;for(var s in r)if(r.hasOwnProperty(s)){var a=s.indexOf("--")===0,c=Dr(s,r[s],a);s==="float"&&(s="cssFloat"),a?t.setProperty(s,c):t[s]=c}}var At=R({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Qr(t,r){if(r){if(At[t]&&(r.children!=null||r.dangerouslySetInnerHTML!=null))throw Error(i(137,t));if(r.dangerouslySetInnerHTML!=null){if(r.children!=null)throw Error(i(60));if(typeof r.dangerouslySetInnerHTML!="object"||!("__html"in r.dangerouslySetInnerHTML))throw Error(i(61))}if(r.style!=null&&typeof r.style!="object")throw Error(i(62))}}function fn(t,r){if(t.indexOf("-")===-1)return typeof r.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var An=null;function et(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Y=null,Ve=null,ht=null;function Us(t){if(t=ra(t)){if(typeof Y!="function")throw Error(i(280));var r=t.stateNode;r&&(r=cl(r),Y(t.stateNode,t.type,r))}}function Tn(t){Ve?ht?ht.push(t):ht=[t]:Ve=t}function to(){if(Ve){var t=Ve,r=ht;if(ht=Ve=null,Us(t),r)for(t=0;t<r.length;t++)Us(r[t])}}function hn(t,r){return t(r)}function ro(){}var Pn=!1;function mn(t,r,s){if(Pn)return t(r,s);Pn=!0;try{return hn(t,r,s)}finally{Pn=!1,(Ve!==null||ht!==null)&&(ro(),to())}}function Mn(t,r){var s=t.stateNode;if(s===null)return null;var a=cl(s);if(a===null)return null;s=a[r];e:switch(r){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break e;default:t=!1}if(t)return null;if(s&&typeof s!="function")throw Error(i(231,r,typeof s));return s}var no=!1;if(v)try{var sr={};Object.defineProperty(sr,"passive",{get:function(){no=!0}}),window.addEventListener("test",sr,sr),window.removeEventListener("test",sr,sr)}catch{no=!1}function bt(t,r,s,a,c,d,f,b,j){var O=Array.prototype.slice.call(arguments,3);try{r.apply(s,O)}catch(oe){this.onError(oe)}}var Dt=!1,oo=null,zn=!1,Ln=null,vr={onError:function(t){Dt=!0,oo=t}};function gn(t,r,s,a,c,d,f,b,j){Dt=!1,oo=null,bt.apply(vr,arguments)}function ls(t,r,s,a,c,d,f,b,j){if(gn.apply(this,arguments),Dt){if(Dt){var O=oo;Dt=!1,oo=null}else throw Error(i(198));zn||(zn=!0,Ln=O)}}function dt(t){var r=t,s=t;if(t.alternate)for(;r.return;)r=r.return;else{t=r;do r=t,(r.flags&4098)!==0&&(s=r.return),t=r.return;while(t)}return r.tag===3?s:null}function so(t){if(t.tag===13){var r=t.memoizedState;if(r===null&&(t=t.alternate,t!==null&&(r=t.memoizedState)),r!==null)return r.dehydrated}return null}function Q(t){if(dt(t)!==t)throw Error(i(188))}function cs(t){var r=t.alternate;if(!r){if(r=dt(t),r===null)throw Error(i(188));return r!==t?null:t}for(var s=t,a=r;;){var c=s.return;if(c===null)break;var d=c.alternate;if(d===null){if(a=c.return,a!==null){s=a;continue}break}if(c.child===d.child){for(d=c.child;d;){if(d===s)return Q(c),t;if(d===a)return Q(c),r;d=d.sibling}throw Error(i(188))}if(s.return!==a.return)s=c,a=d;else{for(var f=!1,b=c.child;b;){if(b===s){f=!0,s=c,a=d;break}if(b===a){f=!0,a=c,s=d;break}b=b.sibling}if(!f){for(b=d.child;b;){if(b===s){f=!0,s=d,a=c;break}if(b===a){f=!0,a=d,s=c;break}b=b.sibling}if(!f)throw Error(i(189))}}if(s.alternate!==a)throw Error(i(190))}if(s.tag!==3)throw Error(i(188));return s.stateNode.current===s?t:r}function Xr(t){return t=cs(t),t!==null?Ws(t):null}function Ws(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var r=Ws(t);if(r!==null)return r;t=t.sibling}return null}var Br=o.unstable_scheduleCallback,ir=o.unstable_cancelCallback,On=o.unstable_shouldYield,io=o.unstable_requestPaint,ut=o.unstable_now,ar=o.unstable_getCurrentPriorityLevel,mt=o.unstable_ImmediatePriority,ao=o.unstable_UserBlockingPriority,Hr=o.unstable_NormalPriority,Fn=o.unstable_LowPriority,lo=o.unstable_IdlePriority,xn=null,lr=null;function Jr(t){if(lr&&typeof lr.onCommitFiberRoot=="function")try{lr.onCommitFiberRoot(xn,t,void 0,(t.current.flags&128)===128)}catch{}}var pr=Math.clz32?Math.clz32:Co,Zr=Math.log,Eo=Math.LN2;function Co(t){return t>>>=0,t===0?32:31-(Zr(t)/Eo|0)|0}var fr=64,co=4194304;function Ir(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function en(t,r){var s=t.pendingLanes;if(s===0)return 0;var a=0,c=t.suspendedLanes,d=t.pingedLanes,f=s&268435455;if(f!==0){var b=f&~c;b!==0?a=Ir(b):(d&=f,d!==0&&(a=Ir(d)))}else f=s&~c,f!==0?a=Ir(f):d!==0&&(a=Ir(d));if(a===0)return 0;if(r!==0&&r!==a&&(r&c)===0&&(c=a&-a,d=r&-r,c>=d||c===16&&(d&4194240)!==0))return r;if((a&4)!==0&&(a|=s&16),r=t.entangledLanes,r!==0)for(t=t.entanglements,r&=a;0<r;)s=31-pr(r),c=1<<s,a|=t[s],r&=~c;return a}function $o(t,r){switch(t){case 1:case 2:case 4:return r+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function yn(t,r){for(var s=t.suspendedLanes,a=t.pingedLanes,c=t.expirationTimes,d=t.pendingLanes;0<d;){var f=31-pr(d),b=1<<f,j=c[f];j===-1?((b&s)===0||(b&a)!==0)&&(c[f]=$o(b,r)):j<=r&&(t.expiredLanes|=b),d&=~b}}function ds(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Ro(){var t=fr;return fr<<=1,(fr&4194240)===0&&(fr=64),t}function us(t){for(var r=[],s=0;31>s;s++)r.push(t);return r}function Ur(t,r,s){t.pendingLanes|=r,r!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,r=31-pr(r),t[r]=s}function Vs(t,r){var s=t.pendingLanes&~r;t.pendingLanes=r,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=r,t.mutableReadLanes&=r,t.entangledLanes&=r,r=t.entanglements;var a=t.eventTimes;for(t=t.expirationTimes;0<s;){var c=31-pr(s),d=1<<c;r[c]=0,a[c]=-1,t[c]=-1,s&=~d}}function Jt(t,r){var s=t.entangledLanes|=r;for(t=t.entanglements;s;){var a=31-pr(s),c=1<<a;c&r|t[a]&r&&(t[a]|=r),s&=~c}}var tt=0;function tn(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var Dn,Io,bn,Wr,ps,uo=!1,wr=[],Ar=null,Sr=null,jr=null,w=new Map,B=new Map,ee=[],Ie="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function re(t,r){switch(t){case"focusin":case"focusout":Ar=null;break;case"dragenter":case"dragleave":Sr=null;break;case"mouseover":case"mouseout":jr=null;break;case"pointerover":case"pointerout":w.delete(r.pointerId);break;case"gotpointercapture":case"lostpointercapture":B.delete(r.pointerId)}}function $e(t,r,s,a,c,d){return t===null||t.nativeEvent!==d?(t={blockedOn:r,domEventName:s,eventSystemFlags:a,nativeEvent:d,targetContainers:[c]},r!==null&&(r=ra(r),r!==null&&Io(r)),t):(t.eventSystemFlags|=a,r=t.targetContainers,c!==null&&r.indexOf(c)===-1&&r.push(c),t)}function he(t,r,s,a,c){switch(r){case"focusin":return Ar=$e(Ar,t,r,s,a,c),!0;case"dragenter":return Sr=$e(Sr,t,r,s,a,c),!0;case"mouseover":return jr=$e(jr,t,r,s,a,c),!0;case"pointerover":var d=c.pointerId;return w.set(d,$e(w.get(d)||null,t,r,s,a,c)),!0;case"gotpointercapture":return d=c.pointerId,B.set(d,$e(B.get(d)||null,t,r,s,a,c)),!0}return!1}function qe(t){var r=Ss(t.target);if(r!==null){var s=dt(r);if(s!==null){if(r=s.tag,r===13){if(r=so(s),r!==null){t.blockedOn=r,ps(t.priority,function(){bn(s)});return}}else if(r===3&&s.stateNode.current.memoizedState.isDehydrated){t.blockedOn=s.tag===3?s.stateNode.containerInfo:null;return}}}t.blockedOn=null}function gt(t){if(t.blockedOn!==null)return!1;for(var r=t.targetContainers;0<r.length;){var s=at(t.domEventName,t.eventSystemFlags,r[0],t.nativeEvent);if(s===null){s=t.nativeEvent;var a=new s.constructor(s.type,s);An=a,s.target.dispatchEvent(a),An=null}else return r=ra(s),r!==null&&Io(r),t.blockedOn=s,!1;r.shift()}return!0}function Ne(t,r,s){gt(t)&&s.delete(r)}function Tt(){uo=!1,Ar!==null&&gt(Ar)&&(Ar=null),Sr!==null&&gt(Sr)&&(Sr=null),jr!==null&&gt(jr)&&(jr=null),w.forEach(Ne),B.forEach(Ne)}function Nt(t,r){t.blockedOn===r&&(t.blockedOn=null,uo||(uo=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Tt)))}function xt(t){function r(c){return Nt(c,t)}if(0<wr.length){Nt(wr[0],t);for(var s=1;s<wr.length;s++){var a=wr[s];a.blockedOn===t&&(a.blockedOn=null)}}for(Ar!==null&&Nt(Ar,t),Sr!==null&&Nt(Sr,t),jr!==null&&Nt(jr,t),w.forEach(r),B.forEach(r),s=0;s<ee.length;s++)a=ee[s],a.blockedOn===t&&(a.blockedOn=null);for(;0<ee.length&&(s=ee[0],s.blockedOn===null);)qe(s),s.blockedOn===null&&ee.shift()}var Gt=q.ReactCurrentBatchConfig,Vr=!0;function fs(t,r,s,a){var c=tt,d=Gt.transition;Gt.transition=null;try{tt=1,Ao(t,r,s,a)}finally{tt=c,Gt.transition=d}}function Nr(t,r,s,a){var c=tt,d=Gt.transition;Gt.transition=null;try{tt=4,Ao(t,r,s,a)}finally{tt=c,Gt.transition=d}}function Ao(t,r,s,a){if(Vr){var c=at(t,r,s,a);if(c===null)nd(t,r,a,qt,s),re(t,a);else if(he(c,t,r,s,a))a.stopPropagation();else if(re(t,a),r&4&&-1<Ie.indexOf(t)){for(;c!==null;){var d=ra(c);if(d!==null&&Dn(d),d=at(t,r,s,a),d===null&&nd(t,r,a,qt,s),d===c)break;c=d}c!==null&&a.stopPropagation()}else nd(t,r,a,null,s)}}var qt=null;function at(t,r,s,a){if(qt=null,t=et(a),t=Ss(t),t!==null)if(r=dt(t),r===null)t=null;else if(s=r.tag,s===13){if(t=so(r),t!==null)return t;t=null}else if(s===3){if(r.stateNode.current.memoizedState.isDehydrated)return r.tag===3?r.stateNode.containerInfo:null;t=null}else r!==t&&(t=null);return qt=t,null}function pt(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ar()){case mt:return 1;case ao:return 4;case Hr:case Fn:return 16;case lo:return 536870912;default:return 16}default:return 16}}var cr=null,Bn=null,Hn=null;function Un(){if(Hn)return Hn;var t,r=Bn,s=r.length,a,c="value"in cr?cr.value:cr.textContent,d=c.length;for(t=0;t<s&&r[t]===c[t];t++);var f=s-t;for(a=1;a<=f&&r[s-a]===c[d-a];a++);return Hn=c.slice(t,1<a?1-a:void 0)}function lt(t){var r=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&r===13&&(t=13)):t=r,t===10&&(t=13),32<=t||t===13?t:0}function To(){return!0}function Va(){return!1}function kr(t){function r(s,a,c,d,f){this._reactName=s,this._targetInst=c,this.type=a,this.nativeEvent=d,this.target=f,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(s=t[b],this[b]=s?s(d):d[b]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?To:Va,this.isPropagationStopped=Va,this}return R(r.prototype,{preventDefault:function(){this.defaultPrevented=!0;var s=this.nativeEvent;s&&(s.preventDefault?s.preventDefault():typeof s.returnValue!="unknown"&&(s.returnValue=!1),this.isDefaultPrevented=To)},stopPropagation:function(){var s=this.nativeEvent;s&&(s.stopPropagation?s.stopPropagation():typeof s.cancelBubble!="unknown"&&(s.cancelBubble=!0),this.isPropagationStopped=To)},persist:function(){},isPersistent:To}),r}var Po={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Mi=kr(Po),hs=R({},Po,{view:0,detail:0}),Dc=kr(hs),zi,Li,Mo,ms=R({},hs,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:qs,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Mo&&(Mo&&t.type==="mousemove"?(zi=t.screenX-Mo.screenX,Li=t.screenY-Mo.screenY):Li=zi=0,Mo=t),zi)},movementY:function(t){return"movementY"in t?t.movementY:Li}}),vn=kr(ms),gs=R({},ms,{dataTransfer:0}),Oi=kr(gs),Bc=R({},hs,{relatedTarget:0}),Fi=kr(Bc),Hc=R({},Po,{animationName:0,elapsedTime:0,pseudoElement:0}),Uc=kr(Hc),Wc=R({},Po,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Gs=kr(Wc),xs=R({},Po,{data:0}),zo=kr(xs),ys={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Vc={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},rn={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ga(t){var r=this.nativeEvent;return r.getModifierState?r.getModifierState(t):(t=rn[t])?!!r[t]:!1}function qs(){return Ga}var Gc=R({},hs,{key:function(t){if(t.key){var r=ys[t.key]||t.key;if(r!=="Unidentified")return r}return t.type==="keypress"?(t=lt(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Vc[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:qs,charCode:function(t){return t.type==="keypress"?lt(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?lt(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),qc=kr(Gc),qa=R({},ms,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Di=kr(qa),Ka=R({},hs,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:qs}),Kc=kr(Ka),Ya=R({},Po,{propertyName:0,elapsedTime:0,pseudoElement:0}),Yc=kr(Ya),Qc=R({},ms,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Xc=kr(Qc),Jc=[9,13,27,32],Ks=v&&"CompositionEvent"in window,Lo=null;v&&"documentMode"in document&&(Lo=document.documentMode);var Qa=v&&"TextEvent"in window&&!Lo,Bi=v&&(!Ks||Lo&&8<Lo&&11>=Lo),Hi=" ",Ui=!1;function Wi(t,r){switch(t){case"keyup":return Jc.indexOf(r.keyCode)!==-1;case"keydown":return r.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Vi(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var po=!1;function Xa(t,r){switch(t){case"compositionend":return Vi(r);case"keypress":return r.which!==32?null:(Ui=!0,Hi);case"textInput":return t=r.data,t===Hi&&Ui?null:t;default:return null}}function Ja(t,r){if(po)return t==="compositionend"||!Ks&&Wi(t,r)?(t=Un(),Hn=Bn=cr=null,po=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(r.ctrlKey||r.altKey||r.metaKey)||r.ctrlKey&&r.altKey){if(r.char&&1<r.char.length)return r.char;if(r.which)return String.fromCharCode(r.which)}return null;case"compositionend":return Bi&&r.locale!=="ko"?null:r.data;default:return null}}var Za={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Gi(t){var r=t&&t.nodeName&&t.nodeName.toLowerCase();return r==="input"?!!Za[t.type]:r==="textarea"}function qi(t,r,s,a){Tn(a),r=il(r,"onChange"),0<r.length&&(s=new Mi("onChange","change",null,s,a),t.push({event:s,listeners:r}))}var Oo=null,Fo=null;function el(t){Hp(t,0)}function bs(t){var r=ei(t);if(ft(r))return t}function tl(t,r){if(t==="change")return r}var Ki=!1;if(v){var Ys;if(v){var Qs="oninput"in document;if(!Qs){var Yi=document.createElement("div");Yi.setAttribute("oninput","return;"),Qs=typeof Yi.oninput=="function"}Ys=Qs}else Ys=!1;Ki=Ys&&(!document.documentMode||9<document.documentMode)}function Qi(){Oo&&(Oo.detachEvent("onpropertychange",Xi),Fo=Oo=null)}function Xi(t){if(t.propertyName==="value"&&bs(Fo)){var r=[];qi(r,Fo,t,et(t)),mn(el,r)}}function rl(t,r,s){t==="focusin"?(Qi(),Oo=r,Fo=s,Oo.attachEvent("onpropertychange",Xi)):t==="focusout"&&Qi()}function h(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return bs(Fo)}function E(t,r){if(t==="click")return bs(r)}function x(t,r){if(t==="input"||t==="change")return bs(r)}function _(t,r){return t===r&&(t!==0||1/t===1/r)||t!==t&&r!==r}var D=typeof Object.is=="function"?Object.is:_;function be(t,r){if(D(t,r))return!0;if(typeof t!="object"||t===null||typeof r!="object"||r===null)return!1;var s=Object.keys(t),a=Object.keys(r);if(s.length!==a.length)return!1;for(a=0;a<s.length;a++){var c=s[a];if(!S.call(r,c)||!D(t[c],r[c]))return!1}return!0}function we(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function hr(t,r){var s=we(t);t=0;for(var a;s;){if(s.nodeType===3){if(a=t+s.textContent.length,t<=r&&a>=r)return{node:s,offset:r-t};t=a}e:{for(;s;){if(s.nextSibling){s=s.nextSibling;break e}s=s.parentNode}s=void 0}s=we(s)}}function Lt(t,r){return t&&r?t===r?!0:t&&t.nodeType===3?!1:r&&r.nodeType===3?Lt(t,r.parentNode):"contains"in t?t.contains(r):t.compareDocumentPosition?!!(t.compareDocumentPosition(r)&16):!1:!1}function Bt(){for(var t=window,r=Ft();r instanceof t.HTMLIFrameElement;){try{var s=typeof r.contentWindow.location.href=="string"}catch{s=!1}if(s)t=r.contentWindow;else break;r=Ft(t.document)}return r}function Wn(t){var r=t&&t.nodeName&&t.nodeName.toLowerCase();return r&&(r==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||r==="textarea"||t.contentEditable==="true")}function Do(t){var r=Bt(),s=t.focusedElem,a=t.selectionRange;if(r!==s&&s&&s.ownerDocument&&Lt(s.ownerDocument.documentElement,s)){if(a!==null&&Wn(s)){if(r=a.start,t=a.end,t===void 0&&(t=r),"selectionStart"in s)s.selectionStart=r,s.selectionEnd=Math.min(t,s.value.length);else if(t=(r=s.ownerDocument||document)&&r.defaultView||window,t.getSelection){t=t.getSelection();var c=s.textContent.length,d=Math.min(a.start,c);a=a.end===void 0?d:Math.min(a.end,c),!t.extend&&d>a&&(c=a,a=d,d=c),c=hr(s,d);var f=hr(s,a);c&&f&&(t.rangeCount!==1||t.anchorNode!==c.node||t.anchorOffset!==c.offset||t.focusNode!==f.node||t.focusOffset!==f.offset)&&(r=r.createRange(),r.setStart(c.node,c.offset),t.removeAllRanges(),d>a?(t.addRange(r),t.extend(f.node,f.offset)):(r.setEnd(f.node,f.offset),t.addRange(r)))}}for(r=[],t=s;t=t.parentNode;)t.nodeType===1&&r.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<r.length;s++)t=r[s],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var vs=v&&"documentMode"in document&&11>=document.documentMode,Bo=null,Vn=null,Gn=null,ws=!1;function Tp(t,r,s){var a=s.window===s?s.document:s.nodeType===9?s:s.ownerDocument;ws||Bo==null||Bo!==Ft(a)||(a=Bo,"selectionStart"in a&&Wn(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Gn&&be(Gn,a)||(Gn=a,a=il(Vn,"onSelect"),0<a.length&&(r=new Mi("onSelect","select",null,r,s),t.push({event:r,listeners:a}),r.target=Bo)))}function nl(t,r){var s={};return s[t.toLowerCase()]=r.toLowerCase(),s["Webkit"+t]="webkit"+r,s["Moz"+t]="moz"+r,s}var Xs={animationend:nl("Animation","AnimationEnd"),animationiteration:nl("Animation","AnimationIteration"),animationstart:nl("Animation","AnimationStart"),transitionend:nl("Transition","TransitionEnd")},Zc={},Pp={};v&&(Pp=document.createElement("div").style,"AnimationEvent"in window||(delete Xs.animationend.animation,delete Xs.animationiteration.animation,delete Xs.animationstart.animation),"TransitionEvent"in window||delete Xs.transitionend.transition);function ol(t){if(Zc[t])return Zc[t];if(!Xs[t])return t;var r=Xs[t],s;for(s in r)if(r.hasOwnProperty(s)&&s in Pp)return Zc[t]=r[s];return t}var Mp=ol("animationend"),zp=ol("animationiteration"),Lp=ol("animationstart"),Op=ol("transitionend"),Fp=new Map,Dp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ho(t,r){Fp.set(t,r),p(r,[t])}for(var ed=0;ed<Dp.length;ed++){var td=Dp[ed],Vg=td.toLowerCase(),Gg=td[0].toUpperCase()+td.slice(1);Ho(Vg,"on"+Gg)}Ho(Mp,"onAnimationEnd"),Ho(zp,"onAnimationIteration"),Ho(Lp,"onAnimationStart"),Ho("dblclick","onDoubleClick"),Ho("focusin","onFocus"),Ho("focusout","onBlur"),Ho(Op,"onTransitionEnd"),m("onMouseEnter",["mouseout","mouseover"]),m("onMouseLeave",["mouseout","mouseover"]),m("onPointerEnter",["pointerout","pointerover"]),m("onPointerLeave",["pointerout","pointerover"]),p("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),p("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),p("onBeforeInput",["compositionend","keypress","textInput","paste"]),p("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ji="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),qg=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ji));function Bp(t,r,s){var a=t.type||"unknown-event";t.currentTarget=s,ls(a,r,void 0,t),t.currentTarget=null}function Hp(t,r){r=(r&4)!==0;for(var s=0;s<t.length;s++){var a=t[s],c=a.event;a=a.listeners;e:{var d=void 0;if(r)for(var f=a.length-1;0<=f;f--){var b=a[f],j=b.instance,O=b.currentTarget;if(b=b.listener,j!==d&&c.isPropagationStopped())break e;Bp(c,b,O),d=j}else for(f=0;f<a.length;f++){if(b=a[f],j=b.instance,O=b.currentTarget,b=b.listener,j!==d&&c.isPropagationStopped())break e;Bp(c,b,O),d=j}}}if(zn)throw t=Ln,zn=!1,Ln=null,t}function vt(t,r){var s=r[cd];s===void 0&&(s=r[cd]=new Set);var a=t+"__bubble";s.has(a)||(Up(r,t,2,!1),s.add(a))}function rd(t,r,s){var a=0;r&&(a|=4),Up(s,t,a,r)}var sl="_reactListening"+Math.random().toString(36).slice(2);function Zi(t){if(!t[sl]){t[sl]=!0,l.forEach(function(s){s!=="selectionchange"&&(qg.has(s)||rd(s,!1,t),rd(s,!0,t))});var r=t.nodeType===9?t:t.ownerDocument;r===null||r[sl]||(r[sl]=!0,rd("selectionchange",!1,r))}}function Up(t,r,s,a){switch(pt(r)){case 1:var c=fs;break;case 4:c=Nr;break;default:c=Ao}s=c.bind(null,r,s,t),c=void 0,!no||r!=="touchstart"&&r!=="touchmove"&&r!=="wheel"||(c=!0),a?c!==void 0?t.addEventListener(r,s,{capture:!0,passive:c}):t.addEventListener(r,s,!0):c!==void 0?t.addEventListener(r,s,{passive:c}):t.addEventListener(r,s,!1)}function nd(t,r,s,a,c){var d=a;if((r&1)===0&&(r&2)===0&&a!==null)e:for(;;){if(a===null)return;var f=a.tag;if(f===3||f===4){var b=a.stateNode.containerInfo;if(b===c||b.nodeType===8&&b.parentNode===c)break;if(f===4)for(f=a.return;f!==null;){var j=f.tag;if((j===3||j===4)&&(j=f.stateNode.containerInfo,j===c||j.nodeType===8&&j.parentNode===c))return;f=f.return}for(;b!==null;){if(f=Ss(b),f===null)return;if(j=f.tag,j===5||j===6){a=d=f;continue e}b=b.parentNode}}a=a.return}mn(function(){var O=d,oe=et(s),se=[];e:{var ne=Fp.get(t);if(ne!==void 0){var Se=Mi,_e=t;switch(t){case"keypress":if(lt(s)===0)break e;case"keydown":case"keyup":Se=qc;break;case"focusin":_e="focus",Se=Fi;break;case"focusout":_e="blur",Se=Fi;break;case"beforeblur":case"afterblur":Se=Fi;break;case"click":if(s.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Se=vn;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Se=Oi;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Se=Kc;break;case Mp:case zp:case Lp:Se=Uc;break;case Op:Se=Yc;break;case"scroll":Se=Dc;break;case"wheel":Se=Xc;break;case"copy":case"cut":case"paste":Se=Gs;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Se=Di}var Ee=(r&4)!==0,Ot=!Ee&&t==="scroll",I=Ee?ne!==null?ne+"Capture":null:ne;Ee=[];for(var C=O,M;C!==null;){M=C;var fe=M.stateNode;if(M.tag===5&&fe!==null&&(M=fe,I!==null&&(fe=Mn(C,I),fe!=null&&Ee.push(ea(C,fe,M)))),Ot)break;C=C.return}0<Ee.length&&(ne=new Se(ne,_e,null,s,oe),se.push({event:ne,listeners:Ee}))}}if((r&7)===0){e:{if(ne=t==="mouseover"||t==="pointerover",Se=t==="mouseout"||t==="pointerout",ne&&s!==An&&(_e=s.relatedTarget||s.fromElement)&&(Ss(_e)||_e[fo]))break e;if((Se||ne)&&(ne=oe.window===oe?oe:(ne=oe.ownerDocument)?ne.defaultView||ne.parentWindow:window,Se?(_e=s.relatedTarget||s.toElement,Se=O,_e=_e?Ss(_e):null,_e!==null&&(Ot=dt(_e),_e!==Ot||_e.tag!==5&&_e.tag!==6)&&(_e=null)):(Se=null,_e=O),Se!==_e)){if(Ee=vn,fe="onMouseLeave",I="onMouseEnter",C="mouse",(t==="pointerout"||t==="pointerover")&&(Ee=Di,fe="onPointerLeave",I="onPointerEnter",C="pointer"),Ot=Se==null?ne:ei(Se),M=_e==null?ne:ei(_e),ne=new Ee(fe,C+"leave",Se,s,oe),ne.target=Ot,ne.relatedTarget=M,fe=null,Ss(oe)===O&&(Ee=new Ee(I,C+"enter",_e,s,oe),Ee.target=M,Ee.relatedTarget=Ot,fe=Ee),Ot=fe,Se&&_e)t:{for(Ee=Se,I=_e,C=0,M=Ee;M;M=Js(M))C++;for(M=0,fe=I;fe;fe=Js(fe))M++;for(;0<C-M;)Ee=Js(Ee),C--;for(;0<M-C;)I=Js(I),M--;for(;C--;){if(Ee===I||I!==null&&Ee===I.alternate)break t;Ee=Js(Ee),I=Js(I)}Ee=null}else Ee=null;Se!==null&&Wp(se,ne,Se,Ee,!1),_e!==null&&Ot!==null&&Wp(se,Ot,_e,Ee,!0)}}e:{if(ne=O?ei(O):window,Se=ne.nodeName&&ne.nodeName.toLowerCase(),Se==="select"||Se==="input"&&ne.type==="file")var Re=tl;else if(Gi(ne))if(Ki)Re=x;else{Re=h;var Me=rl}else(Se=ne.nodeName)&&Se.toLowerCase()==="input"&&(ne.type==="checkbox"||ne.type==="radio")&&(Re=E);if(Re&&(Re=Re(t,O))){qi(se,Re,s,oe);break e}Me&&Me(t,ne,O),t==="focusout"&&(Me=ne._wrapperState)&&Me.controlled&&ne.type==="number"&&U(ne,"number",ne.value)}switch(Me=O?ei(O):window,t){case"focusin":(Gi(Me)||Me.contentEditable==="true")&&(Bo=Me,Vn=O,Gn=null);break;case"focusout":Gn=Vn=Bo=null;break;case"mousedown":ws=!0;break;case"contextmenu":case"mouseup":case"dragend":ws=!1,Tp(se,s,oe);break;case"selectionchange":if(vs)break;case"keydown":case"keyup":Tp(se,s,oe)}var ze;if(Ks)e:{switch(t){case"compositionstart":var Be="onCompositionStart";break e;case"compositionend":Be="onCompositionEnd";break e;case"compositionupdate":Be="onCompositionUpdate";break e}Be=void 0}else po?Wi(t,s)&&(Be="onCompositionEnd"):t==="keydown"&&s.keyCode===229&&(Be="onCompositionStart");Be&&(Bi&&s.locale!=="ko"&&(po||Be!=="onCompositionStart"?Be==="onCompositionEnd"&&po&&(ze=Un()):(cr=oe,Bn="value"in cr?cr.value:cr.textContent,po=!0)),Me=il(O,Be),0<Me.length&&(Be=new zo(Be,t,null,s,oe),se.push({event:Be,listeners:Me}),ze?Be.data=ze:(ze=Vi(s),ze!==null&&(Be.data=ze)))),(ze=Qa?Xa(t,s):Ja(t,s))&&(O=il(O,"onBeforeInput"),0<O.length&&(oe=new zo("onBeforeInput","beforeinput",null,s,oe),se.push({event:oe,listeners:O}),oe.data=ze))}Hp(se,r)})}function ea(t,r,s){return{instance:t,listener:r,currentTarget:s}}function il(t,r){for(var s=r+"Capture",a=[];t!==null;){var c=t,d=c.stateNode;c.tag===5&&d!==null&&(c=d,d=Mn(t,s),d!=null&&a.unshift(ea(t,d,c)),d=Mn(t,r),d!=null&&a.push(ea(t,d,c))),t=t.return}return a}function Js(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Wp(t,r,s,a,c){for(var d=r._reactName,f=[];s!==null&&s!==a;){var b=s,j=b.alternate,O=b.stateNode;if(j!==null&&j===a)break;b.tag===5&&O!==null&&(b=O,c?(j=Mn(s,d),j!=null&&f.unshift(ea(s,j,b))):c||(j=Mn(s,d),j!=null&&f.push(ea(s,j,b)))),s=s.return}f.length!==0&&t.push({event:r,listeners:f})}var Kg=/\r\n?/g,Yg=/\u0000|\uFFFD/g;function Vp(t){return(typeof t=="string"?t:""+t).replace(Kg,`
`).replace(Yg,"")}function al(t,r,s){if(r=Vp(r),Vp(t)!==r&&s)throw Error(i(425))}function ll(){}var od=null,sd=null;function id(t,r){return t==="textarea"||t==="noscript"||typeof r.children=="string"||typeof r.children=="number"||typeof r.dangerouslySetInnerHTML=="object"&&r.dangerouslySetInnerHTML!==null&&r.dangerouslySetInnerHTML.__html!=null}var ad=typeof setTimeout=="function"?setTimeout:void 0,Qg=typeof clearTimeout=="function"?clearTimeout:void 0,Gp=typeof Promise=="function"?Promise:void 0,Xg=typeof queueMicrotask=="function"?queueMicrotask:typeof Gp<"u"?function(t){return Gp.resolve(null).then(t).catch(Jg)}:ad;function Jg(t){setTimeout(function(){throw t})}function ld(t,r){var s=r,a=0;do{var c=s.nextSibling;if(t.removeChild(s),c&&c.nodeType===8)if(s=c.data,s==="/$"){if(a===0){t.removeChild(c),xt(r);return}a--}else s!=="$"&&s!=="$?"&&s!=="$!"||a++;s=c}while(s);xt(r)}function Uo(t){for(;t!=null;t=t.nextSibling){var r=t.nodeType;if(r===1||r===3)break;if(r===8){if(r=t.data,r==="$"||r==="$!"||r==="$?")break;if(r==="/$")return null}}return t}function qp(t){t=t.previousSibling;for(var r=0;t;){if(t.nodeType===8){var s=t.data;if(s==="$"||s==="$!"||s==="$?"){if(r===0)return t;r--}else s==="/$"&&r++}t=t.previousSibling}return null}var Zs=Math.random().toString(36).slice(2),qn="__reactFiber$"+Zs,ta="__reactProps$"+Zs,fo="__reactContainer$"+Zs,cd="__reactEvents$"+Zs,Zg="__reactListeners$"+Zs,ex="__reactHandles$"+Zs;function Ss(t){var r=t[qn];if(r)return r;for(var s=t.parentNode;s;){if(r=s[fo]||s[qn]){if(s=r.alternate,r.child!==null||s!==null&&s.child!==null)for(t=qp(t);t!==null;){if(s=t[qn])return s;t=qp(t)}return r}t=s,s=t.parentNode}return null}function ra(t){return t=t[qn]||t[fo],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ei(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(i(33))}function cl(t){return t[ta]||null}var dd=[],ti=-1;function Wo(t){return{current:t}}function wt(t){0>ti||(t.current=dd[ti],dd[ti]=null,ti--)}function yt(t,r){ti++,dd[ti]=t.current,t.current=r}var Vo={},mr=Wo(Vo),Tr=Wo(!1),js=Vo;function ri(t,r){var s=t.type.contextTypes;if(!s)return Vo;var a=t.stateNode;if(a&&a.__reactInternalMemoizedUnmaskedChildContext===r)return a.__reactInternalMemoizedMaskedChildContext;var c={},d;for(d in s)c[d]=r[d];return a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=c),c}function Pr(t){return t=t.childContextTypes,t!=null}function dl(){wt(Tr),wt(mr)}function Kp(t,r,s){if(mr.current!==Vo)throw Error(i(168));yt(mr,r),yt(Tr,s)}function Yp(t,r,s){var a=t.stateNode;if(r=r.childContextTypes,typeof a.getChildContext!="function")return s;a=a.getChildContext();for(var c in a)if(!(c in r))throw Error(i(108,le(t)||"Unknown",c));return R({},s,a)}function ul(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Vo,js=mr.current,yt(mr,t),yt(Tr,Tr.current),!0}function Qp(t,r,s){var a=t.stateNode;if(!a)throw Error(i(169));s?(t=Yp(t,r,js),a.__reactInternalMemoizedMergedChildContext=t,wt(Tr),wt(mr),yt(mr,t)):wt(Tr),yt(Tr,s)}var ho=null,pl=!1,ud=!1;function Xp(t){ho===null?ho=[t]:ho.push(t)}function tx(t){pl=!0,Xp(t)}function Go(){if(!ud&&ho!==null){ud=!0;var t=0,r=tt;try{var s=ho;for(tt=1;t<s.length;t++){var a=s[t];do a=a(!0);while(a!==null)}ho=null,pl=!1}catch(c){throw ho!==null&&(ho=ho.slice(t+1)),Br(mt,Go),c}finally{tt=r,ud=!1}}return null}var ni=[],oi=0,fl=null,hl=0,nn=[],on=0,Ns=null,mo=1,go="";function ks(t,r){ni[oi++]=hl,ni[oi++]=fl,fl=t,hl=r}function Jp(t,r,s){nn[on++]=mo,nn[on++]=go,nn[on++]=Ns,Ns=t;var a=mo;t=go;var c=32-pr(a)-1;a&=~(1<<c),s+=1;var d=32-pr(r)+c;if(30<d){var f=c-c%5;d=(a&(1<<f)-1).toString(32),a>>=f,c-=f,mo=1<<32-pr(r)+c|s<<c|a,go=d+t}else mo=1<<d|s<<c|a,go=t}function pd(t){t.return!==null&&(ks(t,1),Jp(t,1,0))}function fd(t){for(;t===fl;)fl=ni[--oi],ni[oi]=null,hl=ni[--oi],ni[oi]=null;for(;t===Ns;)Ns=nn[--on],nn[on]=null,go=nn[--on],nn[on]=null,mo=nn[--on],nn[on]=null}var Gr=null,qr=null,kt=!1,wn=null;function Zp(t,r){var s=cn(5,null,null,0);s.elementType="DELETED",s.stateNode=r,s.return=t,r=t.deletions,r===null?(t.deletions=[s],t.flags|=16):r.push(s)}function ef(t,r){switch(t.tag){case 5:var s=t.type;return r=r.nodeType!==1||s.toLowerCase()!==r.nodeName.toLowerCase()?null:r,r!==null?(t.stateNode=r,Gr=t,qr=Uo(r.firstChild),!0):!1;case 6:return r=t.pendingProps===""||r.nodeType!==3?null:r,r!==null?(t.stateNode=r,Gr=t,qr=null,!0):!1;case 13:return r=r.nodeType!==8?null:r,r!==null?(s=Ns!==null?{id:mo,overflow:go}:null,t.memoizedState={dehydrated:r,treeContext:s,retryLane:1073741824},s=cn(18,null,null,0),s.stateNode=r,s.return=t,t.child=s,Gr=t,qr=null,!0):!1;default:return!1}}function hd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function md(t){if(kt){var r=qr;if(r){var s=r;if(!ef(t,r)){if(hd(t))throw Error(i(418));r=Uo(s.nextSibling);var a=Gr;r&&ef(t,r)?Zp(a,s):(t.flags=t.flags&-4097|2,kt=!1,Gr=t)}}else{if(hd(t))throw Error(i(418));t.flags=t.flags&-4097|2,kt=!1,Gr=t}}}function tf(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Gr=t}function ml(t){if(t!==Gr)return!1;if(!kt)return tf(t),kt=!0,!1;var r;if((r=t.tag!==3)&&!(r=t.tag!==5)&&(r=t.type,r=r!=="head"&&r!=="body"&&!id(t.type,t.memoizedProps)),r&&(r=qr)){if(hd(t))throw rf(),Error(i(418));for(;r;)Zp(t,r),r=Uo(r.nextSibling)}if(tf(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(i(317));e:{for(t=t.nextSibling,r=0;t;){if(t.nodeType===8){var s=t.data;if(s==="/$"){if(r===0){qr=Uo(t.nextSibling);break e}r--}else s!=="$"&&s!=="$!"&&s!=="$?"||r++}t=t.nextSibling}qr=null}}else qr=Gr?Uo(t.stateNode.nextSibling):null;return!0}function rf(){for(var t=qr;t;)t=Uo(t.nextSibling)}function si(){qr=Gr=null,kt=!1}function gd(t){wn===null?wn=[t]:wn.push(t)}var rx=q.ReactCurrentBatchConfig;function na(t,r,s){if(t=s.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(s._owner){if(s=s._owner,s){if(s.tag!==1)throw Error(i(309));var a=s.stateNode}if(!a)throw Error(i(147,t));var c=a,d=""+t;return r!==null&&r.ref!==null&&typeof r.ref=="function"&&r.ref._stringRef===d?r.ref:(r=function(f){var b=c.refs;f===null?delete b[d]:b[d]=f},r._stringRef=d,r)}if(typeof t!="string")throw Error(i(284));if(!s._owner)throw Error(i(290,t))}return t}function gl(t,r){throw t=Object.prototype.toString.call(r),Error(i(31,t==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":t))}function nf(t){var r=t._init;return r(t._payload)}function of(t){function r(I,C){if(t){var M=I.deletions;M===null?(I.deletions=[C],I.flags|=16):M.push(C)}}function s(I,C){if(!t)return null;for(;C!==null;)r(I,C),C=C.sibling;return null}function a(I,C){for(I=new Map;C!==null;)C.key!==null?I.set(C.key,C):I.set(C.index,C),C=C.sibling;return I}function c(I,C){return I=es(I,C),I.index=0,I.sibling=null,I}function d(I,C,M){return I.index=M,t?(M=I.alternate,M!==null?(M=M.index,M<C?(I.flags|=2,C):M):(I.flags|=2,C)):(I.flags|=1048576,C)}function f(I){return t&&I.alternate===null&&(I.flags|=2),I}function b(I,C,M,fe){return C===null||C.tag!==6?(C=au(M,I.mode,fe),C.return=I,C):(C=c(C,M),C.return=I,C)}function j(I,C,M,fe){var Re=M.type;return Re===te?oe(I,C,M.props.children,fe,M.key):C!==null&&(C.elementType===Re||typeof Re=="object"&&Re!==null&&Re.$$typeof===F&&nf(Re)===C.type)?(fe=c(C,M.props),fe.ref=na(I,C,M),fe.return=I,fe):(fe=Dl(M.type,M.key,M.props,null,I.mode,fe),fe.ref=na(I,C,M),fe.return=I,fe)}function O(I,C,M,fe){return C===null||C.tag!==4||C.stateNode.containerInfo!==M.containerInfo||C.stateNode.implementation!==M.implementation?(C=lu(M,I.mode,fe),C.return=I,C):(C=c(C,M.children||[]),C.return=I,C)}function oe(I,C,M,fe,Re){return C===null||C.tag!==7?(C=Ts(M,I.mode,fe,Re),C.return=I,C):(C=c(C,M),C.return=I,C)}function se(I,C,M){if(typeof C=="string"&&C!==""||typeof C=="number")return C=au(""+C,I.mode,M),C.return=I,C;if(typeof C=="object"&&C!==null){switch(C.$$typeof){case G:return M=Dl(C.type,C.key,C.props,null,I.mode,M),M.ref=na(I,null,C),M.return=I,M;case ge:return C=lu(C,I.mode,M),C.return=I,C;case F:var fe=C._init;return se(I,fe(C._payload),M)}if(De(C)||W(C))return C=Ts(C,I.mode,M,null),C.return=I,C;gl(I,C)}return null}function ne(I,C,M,fe){var Re=C!==null?C.key:null;if(typeof M=="string"&&M!==""||typeof M=="number")return Re!==null?null:b(I,C,""+M,fe);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case G:return M.key===Re?j(I,C,M,fe):null;case ge:return M.key===Re?O(I,C,M,fe):null;case F:return Re=M._init,ne(I,C,Re(M._payload),fe)}if(De(M)||W(M))return Re!==null?null:oe(I,C,M,fe,null);gl(I,M)}return null}function Se(I,C,M,fe,Re){if(typeof fe=="string"&&fe!==""||typeof fe=="number")return I=I.get(M)||null,b(C,I,""+fe,Re);if(typeof fe=="object"&&fe!==null){switch(fe.$$typeof){case G:return I=I.get(fe.key===null?M:fe.key)||null,j(C,I,fe,Re);case ge:return I=I.get(fe.key===null?M:fe.key)||null,O(C,I,fe,Re);case F:var Me=fe._init;return Se(I,C,M,Me(fe._payload),Re)}if(De(fe)||W(fe))return I=I.get(M)||null,oe(C,I,fe,Re,null);gl(C,fe)}return null}function _e(I,C,M,fe){for(var Re=null,Me=null,ze=C,Be=C=0,tr=null;ze!==null&&Be<M.length;Be++){ze.index>Be?(tr=ze,ze=null):tr=ze.sibling;var st=ne(I,ze,M[Be],fe);if(st===null){ze===null&&(ze=tr);break}t&&ze&&st.alternate===null&&r(I,ze),C=d(st,C,Be),Me===null?Re=st:Me.sibling=st,Me=st,ze=tr}if(Be===M.length)return s(I,ze),kt&&ks(I,Be),Re;if(ze===null){for(;Be<M.length;Be++)ze=se(I,M[Be],fe),ze!==null&&(C=d(ze,C,Be),Me===null?Re=ze:Me.sibling=ze,Me=ze);return kt&&ks(I,Be),Re}for(ze=a(I,ze);Be<M.length;Be++)tr=Se(ze,I,Be,M[Be],fe),tr!==null&&(t&&tr.alternate!==null&&ze.delete(tr.key===null?Be:tr.key),C=d(tr,C,Be),Me===null?Re=tr:Me.sibling=tr,Me=tr);return t&&ze.forEach(function(ts){return r(I,ts)}),kt&&ks(I,Be),Re}function Ee(I,C,M,fe){var Re=W(M);if(typeof Re!="function")throw Error(i(150));if(M=Re.call(M),M==null)throw Error(i(151));for(var Me=Re=null,ze=C,Be=C=0,tr=null,st=M.next();ze!==null&&!st.done;Be++,st=M.next()){ze.index>Be?(tr=ze,ze=null):tr=ze.sibling;var ts=ne(I,ze,st.value,fe);if(ts===null){ze===null&&(ze=tr);break}t&&ze&&ts.alternate===null&&r(I,ze),C=d(ts,C,Be),Me===null?Re=ts:Me.sibling=ts,Me=ts,ze=tr}if(st.done)return s(I,ze),kt&&ks(I,Be),Re;if(ze===null){for(;!st.done;Be++,st=M.next())st=se(I,st.value,fe),st!==null&&(C=d(st,C,Be),Me===null?Re=st:Me.sibling=st,Me=st);return kt&&ks(I,Be),Re}for(ze=a(I,ze);!st.done;Be++,st=M.next())st=Se(ze,I,Be,st.value,fe),st!==null&&(t&&st.alternate!==null&&ze.delete(st.key===null?Be:st.key),C=d(st,C,Be),Me===null?Re=st:Me.sibling=st,Me=st);return t&&ze.forEach(function(Mx){return r(I,Mx)}),kt&&ks(I,Be),Re}function Ot(I,C,M,fe){if(typeof M=="object"&&M!==null&&M.type===te&&M.key===null&&(M=M.props.children),typeof M=="object"&&M!==null){switch(M.$$typeof){case G:e:{for(var Re=M.key,Me=C;Me!==null;){if(Me.key===Re){if(Re=M.type,Re===te){if(Me.tag===7){s(I,Me.sibling),C=c(Me,M.props.children),C.return=I,I=C;break e}}else if(Me.elementType===Re||typeof Re=="object"&&Re!==null&&Re.$$typeof===F&&nf(Re)===Me.type){s(I,Me.sibling),C=c(Me,M.props),C.ref=na(I,Me,M),C.return=I,I=C;break e}s(I,Me);break}else r(I,Me);Me=Me.sibling}M.type===te?(C=Ts(M.props.children,I.mode,fe,M.key),C.return=I,I=C):(fe=Dl(M.type,M.key,M.props,null,I.mode,fe),fe.ref=na(I,C,M),fe.return=I,I=fe)}return f(I);case ge:e:{for(Me=M.key;C!==null;){if(C.key===Me)if(C.tag===4&&C.stateNode.containerInfo===M.containerInfo&&C.stateNode.implementation===M.implementation){s(I,C.sibling),C=c(C,M.children||[]),C.return=I,I=C;break e}else{s(I,C);break}else r(I,C);C=C.sibling}C=lu(M,I.mode,fe),C.return=I,I=C}return f(I);case F:return Me=M._init,Ot(I,C,Me(M._payload),fe)}if(De(M))return _e(I,C,M,fe);if(W(M))return Ee(I,C,M,fe);gl(I,M)}return typeof M=="string"&&M!==""||typeof M=="number"?(M=""+M,C!==null&&C.tag===6?(s(I,C.sibling),C=c(C,M),C.return=I,I=C):(s(I,C),C=au(M,I.mode,fe),C.return=I,I=C),f(I)):s(I,C)}return Ot}var ii=of(!0),sf=of(!1),xl=Wo(null),yl=null,ai=null,xd=null;function yd(){xd=ai=yl=null}function bd(t){var r=xl.current;wt(xl),t._currentValue=r}function vd(t,r,s){for(;t!==null;){var a=t.alternate;if((t.childLanes&r)!==r?(t.childLanes|=r,a!==null&&(a.childLanes|=r)):a!==null&&(a.childLanes&r)!==r&&(a.childLanes|=r),t===s)break;t=t.return}}function li(t,r){yl=t,xd=ai=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&r)!==0&&(Mr=!0),t.firstContext=null)}function sn(t){var r=t._currentValue;if(xd!==t)if(t={context:t,memoizedValue:r,next:null},ai===null){if(yl===null)throw Error(i(308));ai=t,yl.dependencies={lanes:0,firstContext:t}}else ai=ai.next=t;return r}var _s=null;function wd(t){_s===null?_s=[t]:_s.push(t)}function af(t,r,s,a){var c=r.interleaved;return c===null?(s.next=s,wd(r)):(s.next=c.next,c.next=s),r.interleaved=s,xo(t,a)}function xo(t,r){t.lanes|=r;var s=t.alternate;for(s!==null&&(s.lanes|=r),s=t,t=t.return;t!==null;)t.childLanes|=r,s=t.alternate,s!==null&&(s.childLanes|=r),s=t,t=t.return;return s.tag===3?s.stateNode:null}var qo=!1;function Sd(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function lf(t,r){t=t.updateQueue,r.updateQueue===t&&(r.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function yo(t,r){return{eventTime:t,lane:r,tag:0,payload:null,callback:null,next:null}}function Ko(t,r,s){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(ot&2)!==0){var c=a.pending;return c===null?r.next=r:(r.next=c.next,c.next=r),a.pending=r,xo(t,s)}return c=a.interleaved,c===null?(r.next=r,wd(a)):(r.next=c.next,c.next=r),a.interleaved=r,xo(t,s)}function bl(t,r,s){if(r=r.updateQueue,r!==null&&(r=r.shared,(s&4194240)!==0)){var a=r.lanes;a&=t.pendingLanes,s|=a,r.lanes=s,Jt(t,s)}}function cf(t,r){var s=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,s===a)){var c=null,d=null;if(s=s.firstBaseUpdate,s!==null){do{var f={eventTime:s.eventTime,lane:s.lane,tag:s.tag,payload:s.payload,callback:s.callback,next:null};d===null?c=d=f:d=d.next=f,s=s.next}while(s!==null);d===null?c=d=r:d=d.next=r}else c=d=r;s={baseState:a.baseState,firstBaseUpdate:c,lastBaseUpdate:d,shared:a.shared,effects:a.effects},t.updateQueue=s;return}t=s.lastBaseUpdate,t===null?s.firstBaseUpdate=r:t.next=r,s.lastBaseUpdate=r}function vl(t,r,s,a){var c=t.updateQueue;qo=!1;var d=c.firstBaseUpdate,f=c.lastBaseUpdate,b=c.shared.pending;if(b!==null){c.shared.pending=null;var j=b,O=j.next;j.next=null,f===null?d=O:f.next=O,f=j;var oe=t.alternate;oe!==null&&(oe=oe.updateQueue,b=oe.lastBaseUpdate,b!==f&&(b===null?oe.firstBaseUpdate=O:b.next=O,oe.lastBaseUpdate=j))}if(d!==null){var se=c.baseState;f=0,oe=O=j=null,b=d;do{var ne=b.lane,Se=b.eventTime;if((a&ne)===ne){oe!==null&&(oe=oe.next={eventTime:Se,lane:0,tag:b.tag,payload:b.payload,callback:b.callback,next:null});e:{var _e=t,Ee=b;switch(ne=r,Se=s,Ee.tag){case 1:if(_e=Ee.payload,typeof _e=="function"){se=_e.call(Se,se,ne);break e}se=_e;break e;case 3:_e.flags=_e.flags&-65537|128;case 0:if(_e=Ee.payload,ne=typeof _e=="function"?_e.call(Se,se,ne):_e,ne==null)break e;se=R({},se,ne);break e;case 2:qo=!0}}b.callback!==null&&b.lane!==0&&(t.flags|=64,ne=c.effects,ne===null?c.effects=[b]:ne.push(b))}else Se={eventTime:Se,lane:ne,tag:b.tag,payload:b.payload,callback:b.callback,next:null},oe===null?(O=oe=Se,j=se):oe=oe.next=Se,f|=ne;if(b=b.next,b===null){if(b=c.shared.pending,b===null)break;ne=b,b=ne.next,ne.next=null,c.lastBaseUpdate=ne,c.shared.pending=null}}while(!0);if(oe===null&&(j=se),c.baseState=j,c.firstBaseUpdate=O,c.lastBaseUpdate=oe,r=c.shared.interleaved,r!==null){c=r;do f|=c.lane,c=c.next;while(c!==r)}else d===null&&(c.shared.lanes=0);$s|=f,t.lanes=f,t.memoizedState=se}}function df(t,r,s){if(t=r.effects,r.effects=null,t!==null)for(r=0;r<t.length;r++){var a=t[r],c=a.callback;if(c!==null){if(a.callback=null,a=s,typeof c!="function")throw Error(i(191,c));c.call(a)}}}var oa={},Kn=Wo(oa),sa=Wo(oa),ia=Wo(oa);function Es(t){if(t===oa)throw Error(i(174));return t}function jd(t,r){switch(yt(ia,r),yt(sa,t),yt(Kn,oa),t=r.nodeType,t){case 9:case 11:r=(r=r.documentElement)?r.namespaceURI:jt(null,"");break;default:t=t===8?r.parentNode:r,r=t.namespaceURI||null,t=t.tagName,r=jt(r,t)}wt(Kn),yt(Kn,r)}function ci(){wt(Kn),wt(sa),wt(ia)}function uf(t){Es(ia.current);var r=Es(Kn.current),s=jt(r,t.type);r!==s&&(yt(sa,t),yt(Kn,s))}function Nd(t){sa.current===t&&(wt(Kn),wt(sa))}var Et=Wo(0);function wl(t){for(var r=t;r!==null;){if(r.tag===13){var s=r.memoizedState;if(s!==null&&(s=s.dehydrated,s===null||s.data==="$?"||s.data==="$!"))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!==void 0){if((r.flags&128)!==0)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break;for(;r.sibling===null;){if(r.return===null||r.return===t)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}var kd=[];function _d(){for(var t=0;t<kd.length;t++)kd[t]._workInProgressVersionPrimary=null;kd.length=0}var Sl=q.ReactCurrentDispatcher,Ed=q.ReactCurrentBatchConfig,Cs=0,Ct=null,Kt=null,Zt=null,jl=!1,aa=!1,la=0,nx=0;function gr(){throw Error(i(321))}function Cd(t,r){if(r===null)return!1;for(var s=0;s<r.length&&s<t.length;s++)if(!D(t[s],r[s]))return!1;return!0}function $d(t,r,s,a,c,d){if(Cs=d,Ct=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,Sl.current=t===null||t.memoizedState===null?ax:lx,t=s(a,c),aa){d=0;do{if(aa=!1,la=0,25<=d)throw Error(i(301));d+=1,Zt=Kt=null,r.updateQueue=null,Sl.current=cx,t=s(a,c)}while(aa)}if(Sl.current=_l,r=Kt!==null&&Kt.next!==null,Cs=0,Zt=Kt=Ct=null,jl=!1,r)throw Error(i(300));return t}function Rd(){var t=la!==0;return la=0,t}function Yn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Zt===null?Ct.memoizedState=Zt=t:Zt=Zt.next=t,Zt}function an(){if(Kt===null){var t=Ct.alternate;t=t!==null?t.memoizedState:null}else t=Kt.next;var r=Zt===null?Ct.memoizedState:Zt.next;if(r!==null)Zt=r,Kt=t;else{if(t===null)throw Error(i(310));Kt=t,t={memoizedState:Kt.memoizedState,baseState:Kt.baseState,baseQueue:Kt.baseQueue,queue:Kt.queue,next:null},Zt===null?Ct.memoizedState=Zt=t:Zt=Zt.next=t}return Zt}function ca(t,r){return typeof r=="function"?r(t):r}function Id(t){var r=an(),s=r.queue;if(s===null)throw Error(i(311));s.lastRenderedReducer=t;var a=Kt,c=a.baseQueue,d=s.pending;if(d!==null){if(c!==null){var f=c.next;c.next=d.next,d.next=f}a.baseQueue=c=d,s.pending=null}if(c!==null){d=c.next,a=a.baseState;var b=f=null,j=null,O=d;do{var oe=O.lane;if((Cs&oe)===oe)j!==null&&(j=j.next={lane:0,action:O.action,hasEagerState:O.hasEagerState,eagerState:O.eagerState,next:null}),a=O.hasEagerState?O.eagerState:t(a,O.action);else{var se={lane:oe,action:O.action,hasEagerState:O.hasEagerState,eagerState:O.eagerState,next:null};j===null?(b=j=se,f=a):j=j.next=se,Ct.lanes|=oe,$s|=oe}O=O.next}while(O!==null&&O!==d);j===null?f=a:j.next=b,D(a,r.memoizedState)||(Mr=!0),r.memoizedState=a,r.baseState=f,r.baseQueue=j,s.lastRenderedState=a}if(t=s.interleaved,t!==null){c=t;do d=c.lane,Ct.lanes|=d,$s|=d,c=c.next;while(c!==t)}else c===null&&(s.lanes=0);return[r.memoizedState,s.dispatch]}function Ad(t){var r=an(),s=r.queue;if(s===null)throw Error(i(311));s.lastRenderedReducer=t;var a=s.dispatch,c=s.pending,d=r.memoizedState;if(c!==null){s.pending=null;var f=c=c.next;do d=t(d,f.action),f=f.next;while(f!==c);D(d,r.memoizedState)||(Mr=!0),r.memoizedState=d,r.baseQueue===null&&(r.baseState=d),s.lastRenderedState=d}return[d,a]}function pf(){}function ff(t,r){var s=Ct,a=an(),c=r(),d=!D(a.memoizedState,c);if(d&&(a.memoizedState=c,Mr=!0),a=a.queue,Td(gf.bind(null,s,a,t),[t]),a.getSnapshot!==r||d||Zt!==null&&Zt.memoizedState.tag&1){if(s.flags|=2048,da(9,mf.bind(null,s,a,c,r),void 0,null),er===null)throw Error(i(349));(Cs&30)!==0||hf(s,r,c)}return c}function hf(t,r,s){t.flags|=16384,t={getSnapshot:r,value:s},r=Ct.updateQueue,r===null?(r={lastEffect:null,stores:null},Ct.updateQueue=r,r.stores=[t]):(s=r.stores,s===null?r.stores=[t]:s.push(t))}function mf(t,r,s,a){r.value=s,r.getSnapshot=a,xf(r)&&yf(t)}function gf(t,r,s){return s(function(){xf(r)&&yf(t)})}function xf(t){var r=t.getSnapshot;t=t.value;try{var s=r();return!D(t,s)}catch{return!0}}function yf(t){var r=xo(t,1);r!==null&&kn(r,t,1,-1)}function bf(t){var r=Yn();return typeof t=="function"&&(t=t()),r.memoizedState=r.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:t},r.queue=t,t=t.dispatch=ix.bind(null,Ct,t),[r.memoizedState,t]}function da(t,r,s,a){return t={tag:t,create:r,destroy:s,deps:a,next:null},r=Ct.updateQueue,r===null?(r={lastEffect:null,stores:null},Ct.updateQueue=r,r.lastEffect=t.next=t):(s=r.lastEffect,s===null?r.lastEffect=t.next=t:(a=s.next,s.next=t,t.next=a,r.lastEffect=t)),t}function vf(){return an().memoizedState}function Nl(t,r,s,a){var c=Yn();Ct.flags|=t,c.memoizedState=da(1|r,s,void 0,a===void 0?null:a)}function kl(t,r,s,a){var c=an();a=a===void 0?null:a;var d=void 0;if(Kt!==null){var f=Kt.memoizedState;if(d=f.destroy,a!==null&&Cd(a,f.deps)){c.memoizedState=da(r,s,d,a);return}}Ct.flags|=t,c.memoizedState=da(1|r,s,d,a)}function wf(t,r){return Nl(8390656,8,t,r)}function Td(t,r){return kl(2048,8,t,r)}function Sf(t,r){return kl(4,2,t,r)}function jf(t,r){return kl(4,4,t,r)}function Nf(t,r){if(typeof r=="function")return t=t(),r(t),function(){r(null)};if(r!=null)return t=t(),r.current=t,function(){r.current=null}}function kf(t,r,s){return s=s!=null?s.concat([t]):null,kl(4,4,Nf.bind(null,r,t),s)}function Pd(){}function _f(t,r){var s=an();r=r===void 0?null:r;var a=s.memoizedState;return a!==null&&r!==null&&Cd(r,a[1])?a[0]:(s.memoizedState=[t,r],t)}function Ef(t,r){var s=an();r=r===void 0?null:r;var a=s.memoizedState;return a!==null&&r!==null&&Cd(r,a[1])?a[0]:(t=t(),s.memoizedState=[t,r],t)}function Cf(t,r,s){return(Cs&21)===0?(t.baseState&&(t.baseState=!1,Mr=!0),t.memoizedState=s):(D(s,r)||(s=Ro(),Ct.lanes|=s,$s|=s,t.baseState=!0),r)}function ox(t,r){var s=tt;tt=s!==0&&4>s?s:4,t(!0);var a=Ed.transition;Ed.transition={};try{t(!1),r()}finally{tt=s,Ed.transition=a}}function $f(){return an().memoizedState}function sx(t,r,s){var a=Jo(t);if(s={lane:a,action:s,hasEagerState:!1,eagerState:null,next:null},Rf(t))If(r,s);else if(s=af(t,r,s,a),s!==null){var c=Er();kn(s,t,a,c),Af(s,r,a)}}function ix(t,r,s){var a=Jo(t),c={lane:a,action:s,hasEagerState:!1,eagerState:null,next:null};if(Rf(t))If(r,c);else{var d=t.alternate;if(t.lanes===0&&(d===null||d.lanes===0)&&(d=r.lastRenderedReducer,d!==null))try{var f=r.lastRenderedState,b=d(f,s);if(c.hasEagerState=!0,c.eagerState=b,D(b,f)){var j=r.interleaved;j===null?(c.next=c,wd(r)):(c.next=j.next,j.next=c),r.interleaved=c;return}}catch{}finally{}s=af(t,r,c,a),s!==null&&(c=Er(),kn(s,t,a,c),Af(s,r,a))}}function Rf(t){var r=t.alternate;return t===Ct||r!==null&&r===Ct}function If(t,r){aa=jl=!0;var s=t.pending;s===null?r.next=r:(r.next=s.next,s.next=r),t.pending=r}function Af(t,r,s){if((s&4194240)!==0){var a=r.lanes;a&=t.pendingLanes,s|=a,r.lanes=s,Jt(t,s)}}var _l={readContext:sn,useCallback:gr,useContext:gr,useEffect:gr,useImperativeHandle:gr,useInsertionEffect:gr,useLayoutEffect:gr,useMemo:gr,useReducer:gr,useRef:gr,useState:gr,useDebugValue:gr,useDeferredValue:gr,useTransition:gr,useMutableSource:gr,useSyncExternalStore:gr,useId:gr,unstable_isNewReconciler:!1},ax={readContext:sn,useCallback:function(t,r){return Yn().memoizedState=[t,r===void 0?null:r],t},useContext:sn,useEffect:wf,useImperativeHandle:function(t,r,s){return s=s!=null?s.concat([t]):null,Nl(4194308,4,Nf.bind(null,r,t),s)},useLayoutEffect:function(t,r){return Nl(4194308,4,t,r)},useInsertionEffect:function(t,r){return Nl(4,2,t,r)},useMemo:function(t,r){var s=Yn();return r=r===void 0?null:r,t=t(),s.memoizedState=[t,r],t},useReducer:function(t,r,s){var a=Yn();return r=s!==void 0?s(r):r,a.memoizedState=a.baseState=r,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:r},a.queue=t,t=t.dispatch=sx.bind(null,Ct,t),[a.memoizedState,t]},useRef:function(t){var r=Yn();return t={current:t},r.memoizedState=t},useState:bf,useDebugValue:Pd,useDeferredValue:function(t){return Yn().memoizedState=t},useTransition:function(){var t=bf(!1),r=t[0];return t=ox.bind(null,t[1]),Yn().memoizedState=t,[r,t]},useMutableSource:function(){},useSyncExternalStore:function(t,r,s){var a=Ct,c=Yn();if(kt){if(s===void 0)throw Error(i(407));s=s()}else{if(s=r(),er===null)throw Error(i(349));(Cs&30)!==0||hf(a,r,s)}c.memoizedState=s;var d={value:s,getSnapshot:r};return c.queue=d,wf(gf.bind(null,a,d,t),[t]),a.flags|=2048,da(9,mf.bind(null,a,d,s,r),void 0,null),s},useId:function(){var t=Yn(),r=er.identifierPrefix;if(kt){var s=go,a=mo;s=(a&~(1<<32-pr(a)-1)).toString(32)+s,r=":"+r+"R"+s,s=la++,0<s&&(r+="H"+s.toString(32)),r+=":"}else s=nx++,r=":"+r+"r"+s.toString(32)+":";return t.memoizedState=r},unstable_isNewReconciler:!1},lx={readContext:sn,useCallback:_f,useContext:sn,useEffect:Td,useImperativeHandle:kf,useInsertionEffect:Sf,useLayoutEffect:jf,useMemo:Ef,useReducer:Id,useRef:vf,useState:function(){return Id(ca)},useDebugValue:Pd,useDeferredValue:function(t){var r=an();return Cf(r,Kt.memoizedState,t)},useTransition:function(){var t=Id(ca)[0],r=an().memoizedState;return[t,r]},useMutableSource:pf,useSyncExternalStore:ff,useId:$f,unstable_isNewReconciler:!1},cx={readContext:sn,useCallback:_f,useContext:sn,useEffect:Td,useImperativeHandle:kf,useInsertionEffect:Sf,useLayoutEffect:jf,useMemo:Ef,useReducer:Ad,useRef:vf,useState:function(){return Ad(ca)},useDebugValue:Pd,useDeferredValue:function(t){var r=an();return Kt===null?r.memoizedState=t:Cf(r,Kt.memoizedState,t)},useTransition:function(){var t=Ad(ca)[0],r=an().memoizedState;return[t,r]},useMutableSource:pf,useSyncExternalStore:ff,useId:$f,unstable_isNewReconciler:!1};function Sn(t,r){if(t&&t.defaultProps){r=R({},r),t=t.defaultProps;for(var s in t)r[s]===void 0&&(r[s]=t[s]);return r}return r}function Md(t,r,s,a){r=t.memoizedState,s=s(a,r),s=s==null?r:R({},r,s),t.memoizedState=s,t.lanes===0&&(t.updateQueue.baseState=s)}var El={isMounted:function(t){return(t=t._reactInternals)?dt(t)===t:!1},enqueueSetState:function(t,r,s){t=t._reactInternals;var a=Er(),c=Jo(t),d=yo(a,c);d.payload=r,s!=null&&(d.callback=s),r=Ko(t,d,c),r!==null&&(kn(r,t,c,a),bl(r,t,c))},enqueueReplaceState:function(t,r,s){t=t._reactInternals;var a=Er(),c=Jo(t),d=yo(a,c);d.tag=1,d.payload=r,s!=null&&(d.callback=s),r=Ko(t,d,c),r!==null&&(kn(r,t,c,a),bl(r,t,c))},enqueueForceUpdate:function(t,r){t=t._reactInternals;var s=Er(),a=Jo(t),c=yo(s,a);c.tag=2,r!=null&&(c.callback=r),r=Ko(t,c,a),r!==null&&(kn(r,t,a,s),bl(r,t,a))}};function Tf(t,r,s,a,c,d,f){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,d,f):r.prototype&&r.prototype.isPureReactComponent?!be(s,a)||!be(c,d):!0}function Pf(t,r,s){var a=!1,c=Vo,d=r.contextType;return typeof d=="object"&&d!==null?d=sn(d):(c=Pr(r)?js:mr.current,a=r.contextTypes,d=(a=a!=null)?ri(t,c):Vo),r=new r(s,d),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=El,t.stateNode=r,r._reactInternals=t,a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=c,t.__reactInternalMemoizedMaskedChildContext=d),r}function Mf(t,r,s,a){t=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(s,a),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(s,a),r.state!==t&&El.enqueueReplaceState(r,r.state,null)}function zd(t,r,s,a){var c=t.stateNode;c.props=s,c.state=t.memoizedState,c.refs={},Sd(t);var d=r.contextType;typeof d=="object"&&d!==null?c.context=sn(d):(d=Pr(r)?js:mr.current,c.context=ri(t,d)),c.state=t.memoizedState,d=r.getDerivedStateFromProps,typeof d=="function"&&(Md(t,r,d,s),c.state=t.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(r=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),r!==c.state&&El.enqueueReplaceState(c,c.state,null),vl(t,s,c,a),c.state=t.memoizedState),typeof c.componentDidMount=="function"&&(t.flags|=4194308)}function di(t,r){try{var s="",a=r;do s+=je(a),a=a.return;while(a);var c=s}catch(d){c=`
Error generating stack: `+d.message+`
`+d.stack}return{value:t,source:r,stack:c,digest:null}}function Ld(t,r,s){return{value:t,source:null,stack:s??null,digest:r??null}}function Od(t,r){try{console.error(r.value)}catch(s){setTimeout(function(){throw s})}}var dx=typeof WeakMap=="function"?WeakMap:Map;function zf(t,r,s){s=yo(-1,s),s.tag=3,s.payload={element:null};var a=r.value;return s.callback=function(){Pl||(Pl=!0,Zd=a),Od(t,r)},s}function Lf(t,r,s){s=yo(-1,s),s.tag=3;var a=t.type.getDerivedStateFromError;if(typeof a=="function"){var c=r.value;s.payload=function(){return a(c)},s.callback=function(){Od(t,r)}}var d=t.stateNode;return d!==null&&typeof d.componentDidCatch=="function"&&(s.callback=function(){Od(t,r),typeof a!="function"&&(Qo===null?Qo=new Set([this]):Qo.add(this));var f=r.stack;this.componentDidCatch(r.value,{componentStack:f!==null?f:""})}),s}function Of(t,r,s){var a=t.pingCache;if(a===null){a=t.pingCache=new dx;var c=new Set;a.set(r,c)}else c=a.get(r),c===void 0&&(c=new Set,a.set(r,c));c.has(s)||(c.add(s),t=Nx.bind(null,t,r,s),r.then(t,t))}function Ff(t){do{var r;if((r=t.tag===13)&&(r=t.memoizedState,r=r!==null?r.dehydrated!==null:!0),r)return t;t=t.return}while(t!==null);return null}function Df(t,r,s,a,c){return(t.mode&1)===0?(t===r?t.flags|=65536:(t.flags|=128,s.flags|=131072,s.flags&=-52805,s.tag===1&&(s.alternate===null?s.tag=17:(r=yo(-1,1),r.tag=2,Ko(s,r,1))),s.lanes|=1),t):(t.flags|=65536,t.lanes=c,t)}var ux=q.ReactCurrentOwner,Mr=!1;function _r(t,r,s,a){r.child=t===null?sf(r,null,s,a):ii(r,t.child,s,a)}function Bf(t,r,s,a,c){s=s.render;var d=r.ref;return li(r,c),a=$d(t,r,s,a,d,c),s=Rd(),t!==null&&!Mr?(r.updateQueue=t.updateQueue,r.flags&=-2053,t.lanes&=~c,bo(t,r,c)):(kt&&s&&pd(r),r.flags|=1,_r(t,r,a,c),r.child)}function Hf(t,r,s,a,c){if(t===null){var d=s.type;return typeof d=="function"&&!iu(d)&&d.defaultProps===void 0&&s.compare===null&&s.defaultProps===void 0?(r.tag=15,r.type=d,Uf(t,r,d,a,c)):(t=Dl(s.type,null,a,r,r.mode,c),t.ref=r.ref,t.return=r,r.child=t)}if(d=t.child,(t.lanes&c)===0){var f=d.memoizedProps;if(s=s.compare,s=s!==null?s:be,s(f,a)&&t.ref===r.ref)return bo(t,r,c)}return r.flags|=1,t=es(d,a),t.ref=r.ref,t.return=r,r.child=t}function Uf(t,r,s,a,c){if(t!==null){var d=t.memoizedProps;if(be(d,a)&&t.ref===r.ref)if(Mr=!1,r.pendingProps=a=d,(t.lanes&c)!==0)(t.flags&131072)!==0&&(Mr=!0);else return r.lanes=t.lanes,bo(t,r,c)}return Fd(t,r,s,a,c)}function Wf(t,r,s){var a=r.pendingProps,c=a.children,d=t!==null?t.memoizedState:null;if(a.mode==="hidden")if((r.mode&1)===0)r.memoizedState={baseLanes:0,cachePool:null,transitions:null},yt(pi,Kr),Kr|=s;else{if((s&1073741824)===0)return t=d!==null?d.baseLanes|s:s,r.lanes=r.childLanes=1073741824,r.memoizedState={baseLanes:t,cachePool:null,transitions:null},r.updateQueue=null,yt(pi,Kr),Kr|=t,null;r.memoizedState={baseLanes:0,cachePool:null,transitions:null},a=d!==null?d.baseLanes:s,yt(pi,Kr),Kr|=a}else d!==null?(a=d.baseLanes|s,r.memoizedState=null):a=s,yt(pi,Kr),Kr|=a;return _r(t,r,c,s),r.child}function Vf(t,r){var s=r.ref;(t===null&&s!==null||t!==null&&t.ref!==s)&&(r.flags|=512,r.flags|=2097152)}function Fd(t,r,s,a,c){var d=Pr(s)?js:mr.current;return d=ri(r,d),li(r,c),s=$d(t,r,s,a,d,c),a=Rd(),t!==null&&!Mr?(r.updateQueue=t.updateQueue,r.flags&=-2053,t.lanes&=~c,bo(t,r,c)):(kt&&a&&pd(r),r.flags|=1,_r(t,r,s,c),r.child)}function Gf(t,r,s,a,c){if(Pr(s)){var d=!0;ul(r)}else d=!1;if(li(r,c),r.stateNode===null)$l(t,r),Pf(r,s,a),zd(r,s,a,c),a=!0;else if(t===null){var f=r.stateNode,b=r.memoizedProps;f.props=b;var j=f.context,O=s.contextType;typeof O=="object"&&O!==null?O=sn(O):(O=Pr(s)?js:mr.current,O=ri(r,O));var oe=s.getDerivedStateFromProps,se=typeof oe=="function"||typeof f.getSnapshotBeforeUpdate=="function";se||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b!==a||j!==O)&&Mf(r,f,a,O),qo=!1;var ne=r.memoizedState;f.state=ne,vl(r,a,f,c),j=r.memoizedState,b!==a||ne!==j||Tr.current||qo?(typeof oe=="function"&&(Md(r,s,oe,a),j=r.memoizedState),(b=qo||Tf(r,s,b,a,ne,j,O))?(se||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(r.flags|=4194308)):(typeof f.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=a,r.memoizedState=j),f.props=a,f.state=j,f.context=O,a=b):(typeof f.componentDidMount=="function"&&(r.flags|=4194308),a=!1)}else{f=r.stateNode,lf(t,r),b=r.memoizedProps,O=r.type===r.elementType?b:Sn(r.type,b),f.props=O,se=r.pendingProps,ne=f.context,j=s.contextType,typeof j=="object"&&j!==null?j=sn(j):(j=Pr(s)?js:mr.current,j=ri(r,j));var Se=s.getDerivedStateFromProps;(oe=typeof Se=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b!==se||ne!==j)&&Mf(r,f,a,j),qo=!1,ne=r.memoizedState,f.state=ne,vl(r,a,f,c);var _e=r.memoizedState;b!==se||ne!==_e||Tr.current||qo?(typeof Se=="function"&&(Md(r,s,Se,a),_e=r.memoizedState),(O=qo||Tf(r,s,O,a,ne,_e,j)||!1)?(oe||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(a,_e,j),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(a,_e,j)),typeof f.componentDidUpdate=="function"&&(r.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof f.componentDidUpdate!="function"||b===t.memoizedProps&&ne===t.memoizedState||(r.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||b===t.memoizedProps&&ne===t.memoizedState||(r.flags|=1024),r.memoizedProps=a,r.memoizedState=_e),f.props=a,f.state=_e,f.context=j,a=O):(typeof f.componentDidUpdate!="function"||b===t.memoizedProps&&ne===t.memoizedState||(r.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||b===t.memoizedProps&&ne===t.memoizedState||(r.flags|=1024),a=!1)}return Dd(t,r,s,a,d,c)}function Dd(t,r,s,a,c,d){Vf(t,r);var f=(r.flags&128)!==0;if(!a&&!f)return c&&Qp(r,s,!1),bo(t,r,d);a=r.stateNode,ux.current=r;var b=f&&typeof s.getDerivedStateFromError!="function"?null:a.render();return r.flags|=1,t!==null&&f?(r.child=ii(r,t.child,null,d),r.child=ii(r,null,b,d)):_r(t,r,b,d),r.memoizedState=a.state,c&&Qp(r,s,!0),r.child}function qf(t){var r=t.stateNode;r.pendingContext?Kp(t,r.pendingContext,r.pendingContext!==r.context):r.context&&Kp(t,r.context,!1),jd(t,r.containerInfo)}function Kf(t,r,s,a,c){return si(),gd(c),r.flags|=256,_r(t,r,s,a),r.child}var Bd={dehydrated:null,treeContext:null,retryLane:0};function Hd(t){return{baseLanes:t,cachePool:null,transitions:null}}function Yf(t,r,s){var a=r.pendingProps,c=Et.current,d=!1,f=(r.flags&128)!==0,b;if((b=f)||(b=t!==null&&t.memoizedState===null?!1:(c&2)!==0),b?(d=!0,r.flags&=-129):(t===null||t.memoizedState!==null)&&(c|=1),yt(Et,c&1),t===null)return md(r),t=r.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((r.mode&1)===0?r.lanes=1:t.data==="$!"?r.lanes=8:r.lanes=1073741824,null):(f=a.children,t=a.fallback,d?(a=r.mode,d=r.child,f={mode:"hidden",children:f},(a&1)===0&&d!==null?(d.childLanes=0,d.pendingProps=f):d=Bl(f,a,0,null),t=Ts(t,a,s,null),d.return=r,t.return=r,d.sibling=t,r.child=d,r.child.memoizedState=Hd(s),r.memoizedState=Bd,t):Ud(r,f));if(c=t.memoizedState,c!==null&&(b=c.dehydrated,b!==null))return px(t,r,f,a,b,c,s);if(d){d=a.fallback,f=r.mode,c=t.child,b=c.sibling;var j={mode:"hidden",children:a.children};return(f&1)===0&&r.child!==c?(a=r.child,a.childLanes=0,a.pendingProps=j,r.deletions=null):(a=es(c,j),a.subtreeFlags=c.subtreeFlags&14680064),b!==null?d=es(b,d):(d=Ts(d,f,s,null),d.flags|=2),d.return=r,a.return=r,a.sibling=d,r.child=a,a=d,d=r.child,f=t.child.memoizedState,f=f===null?Hd(s):{baseLanes:f.baseLanes|s,cachePool:null,transitions:f.transitions},d.memoizedState=f,d.childLanes=t.childLanes&~s,r.memoizedState=Bd,a}return d=t.child,t=d.sibling,a=es(d,{mode:"visible",children:a.children}),(r.mode&1)===0&&(a.lanes=s),a.return=r,a.sibling=null,t!==null&&(s=r.deletions,s===null?(r.deletions=[t],r.flags|=16):s.push(t)),r.child=a,r.memoizedState=null,a}function Ud(t,r){return r=Bl({mode:"visible",children:r},t.mode,0,null),r.return=t,t.child=r}function Cl(t,r,s,a){return a!==null&&gd(a),ii(r,t.child,null,s),t=Ud(r,r.pendingProps.children),t.flags|=2,r.memoizedState=null,t}function px(t,r,s,a,c,d,f){if(s)return r.flags&256?(r.flags&=-257,a=Ld(Error(i(422))),Cl(t,r,f,a)):r.memoizedState!==null?(r.child=t.child,r.flags|=128,null):(d=a.fallback,c=r.mode,a=Bl({mode:"visible",children:a.children},c,0,null),d=Ts(d,c,f,null),d.flags|=2,a.return=r,d.return=r,a.sibling=d,r.child=a,(r.mode&1)!==0&&ii(r,t.child,null,f),r.child.memoizedState=Hd(f),r.memoizedState=Bd,d);if((r.mode&1)===0)return Cl(t,r,f,null);if(c.data==="$!"){if(a=c.nextSibling&&c.nextSibling.dataset,a)var b=a.dgst;return a=b,d=Error(i(419)),a=Ld(d,a,void 0),Cl(t,r,f,a)}if(b=(f&t.childLanes)!==0,Mr||b){if(a=er,a!==null){switch(f&-f){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(a.suspendedLanes|f))!==0?0:c,c!==0&&c!==d.retryLane&&(d.retryLane=c,xo(t,c),kn(a,t,c,-1))}return su(),a=Ld(Error(i(421))),Cl(t,r,f,a)}return c.data==="$?"?(r.flags|=128,r.child=t.child,r=kx.bind(null,t),c._reactRetry=r,null):(t=d.treeContext,qr=Uo(c.nextSibling),Gr=r,kt=!0,wn=null,t!==null&&(nn[on++]=mo,nn[on++]=go,nn[on++]=Ns,mo=t.id,go=t.overflow,Ns=r),r=Ud(r,a.children),r.flags|=4096,r)}function Qf(t,r,s){t.lanes|=r;var a=t.alternate;a!==null&&(a.lanes|=r),vd(t.return,r,s)}function Wd(t,r,s,a,c){var d=t.memoizedState;d===null?t.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:a,tail:s,tailMode:c}:(d.isBackwards=r,d.rendering=null,d.renderingStartTime=0,d.last=a,d.tail=s,d.tailMode=c)}function Xf(t,r,s){var a=r.pendingProps,c=a.revealOrder,d=a.tail;if(_r(t,r,a.children,s),a=Et.current,(a&2)!==0)a=a&1|2,r.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=r.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Qf(t,s,r);else if(t.tag===19)Qf(t,s,r);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===r)break e;for(;t.sibling===null;){if(t.return===null||t.return===r)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}a&=1}if(yt(Et,a),(r.mode&1)===0)r.memoizedState=null;else switch(c){case"forwards":for(s=r.child,c=null;s!==null;)t=s.alternate,t!==null&&wl(t)===null&&(c=s),s=s.sibling;s=c,s===null?(c=r.child,r.child=null):(c=s.sibling,s.sibling=null),Wd(r,!1,c,s,d);break;case"backwards":for(s=null,c=r.child,r.child=null;c!==null;){if(t=c.alternate,t!==null&&wl(t)===null){r.child=c;break}t=c.sibling,c.sibling=s,s=c,c=t}Wd(r,!0,s,null,d);break;case"together":Wd(r,!1,null,null,void 0);break;default:r.memoizedState=null}return r.child}function $l(t,r){(r.mode&1)===0&&t!==null&&(t.alternate=null,r.alternate=null,r.flags|=2)}function bo(t,r,s){if(t!==null&&(r.dependencies=t.dependencies),$s|=r.lanes,(s&r.childLanes)===0)return null;if(t!==null&&r.child!==t.child)throw Error(i(153));if(r.child!==null){for(t=r.child,s=es(t,t.pendingProps),r.child=s,s.return=r;t.sibling!==null;)t=t.sibling,s=s.sibling=es(t,t.pendingProps),s.return=r;s.sibling=null}return r.child}function fx(t,r,s){switch(r.tag){case 3:qf(r),si();break;case 5:uf(r);break;case 1:Pr(r.type)&&ul(r);break;case 4:jd(r,r.stateNode.containerInfo);break;case 10:var a=r.type._context,c=r.memoizedProps.value;yt(xl,a._currentValue),a._currentValue=c;break;case 13:if(a=r.memoizedState,a!==null)return a.dehydrated!==null?(yt(Et,Et.current&1),r.flags|=128,null):(s&r.child.childLanes)!==0?Yf(t,r,s):(yt(Et,Et.current&1),t=bo(t,r,s),t!==null?t.sibling:null);yt(Et,Et.current&1);break;case 19:if(a=(s&r.childLanes)!==0,(t.flags&128)!==0){if(a)return Xf(t,r,s);r.flags|=128}if(c=r.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),yt(Et,Et.current),a)break;return null;case 22:case 23:return r.lanes=0,Wf(t,r,s)}return bo(t,r,s)}var Jf,Vd,Zf,eh;Jf=function(t,r){for(var s=r.child;s!==null;){if(s.tag===5||s.tag===6)t.appendChild(s.stateNode);else if(s.tag!==4&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===r)break;for(;s.sibling===null;){if(s.return===null||s.return===r)return;s=s.return}s.sibling.return=s.return,s=s.sibling}},Vd=function(){},Zf=function(t,r,s,a){var c=t.memoizedProps;if(c!==a){t=r.stateNode,Es(Kn.current);var d=null;switch(s){case"input":c=Ke(t,c),a=Ke(t,a),d=[];break;case"select":c=R({},c,{value:void 0}),a=R({},a,{value:void 0}),d=[];break;case"textarea":c=_t(t,c),a=_t(t,a),d=[];break;default:typeof c.onClick!="function"&&typeof a.onClick=="function"&&(t.onclick=ll)}Qr(s,a);var f;s=null;for(O in c)if(!a.hasOwnProperty(O)&&c.hasOwnProperty(O)&&c[O]!=null)if(O==="style"){var b=c[O];for(f in b)b.hasOwnProperty(f)&&(s||(s={}),s[f]="")}else O!=="dangerouslySetInnerHTML"&&O!=="children"&&O!=="suppressContentEditableWarning"&&O!=="suppressHydrationWarning"&&O!=="autoFocus"&&(u.hasOwnProperty(O)?d||(d=[]):(d=d||[]).push(O,null));for(O in a){var j=a[O];if(b=c!=null?c[O]:void 0,a.hasOwnProperty(O)&&j!==b&&(j!=null||b!=null))if(O==="style")if(b){for(f in b)!b.hasOwnProperty(f)||j&&j.hasOwnProperty(f)||(s||(s={}),s[f]="");for(f in j)j.hasOwnProperty(f)&&b[f]!==j[f]&&(s||(s={}),s[f]=j[f])}else s||(d||(d=[]),d.push(O,s)),s=j;else O==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,b=b?b.__html:void 0,j!=null&&b!==j&&(d=d||[]).push(O,j)):O==="children"?typeof j!="string"&&typeof j!="number"||(d=d||[]).push(O,""+j):O!=="suppressContentEditableWarning"&&O!=="suppressHydrationWarning"&&(u.hasOwnProperty(O)?(j!=null&&O==="onScroll"&&vt("scroll",t),d||b===j||(d=[])):(d=d||[]).push(O,j))}s&&(d=d||[]).push("style",s);var O=d;(r.updateQueue=O)&&(r.flags|=4)}},eh=function(t,r,s,a){s!==a&&(r.flags|=4)};function ua(t,r){if(!kt)switch(t.tailMode){case"hidden":r=t.tail;for(var s=null;r!==null;)r.alternate!==null&&(s=r),r=r.sibling;s===null?t.tail=null:s.sibling=null;break;case"collapsed":s=t.tail;for(var a=null;s!==null;)s.alternate!==null&&(a=s),s=s.sibling;a===null?r||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null}}function xr(t){var r=t.alternate!==null&&t.alternate.child===t.child,s=0,a=0;if(r)for(var c=t.child;c!==null;)s|=c.lanes|c.childLanes,a|=c.subtreeFlags&14680064,a|=c.flags&14680064,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)s|=c.lanes|c.childLanes,a|=c.subtreeFlags,a|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=a,t.childLanes=s,r}function hx(t,r,s){var a=r.pendingProps;switch(fd(r),r.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return xr(r),null;case 1:return Pr(r.type)&&dl(),xr(r),null;case 3:return a=r.stateNode,ci(),wt(Tr),wt(mr),_d(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(ml(r)?r.flags|=4:t===null||t.memoizedState.isDehydrated&&(r.flags&256)===0||(r.flags|=1024,wn!==null&&(ru(wn),wn=null))),Vd(t,r),xr(r),null;case 5:Nd(r);var c=Es(ia.current);if(s=r.type,t!==null&&r.stateNode!=null)Zf(t,r,s,a,c),t.ref!==r.ref&&(r.flags|=512,r.flags|=2097152);else{if(!a){if(r.stateNode===null)throw Error(i(166));return xr(r),null}if(t=Es(Kn.current),ml(r)){a=r.stateNode,s=r.type;var d=r.memoizedProps;switch(a[qn]=r,a[ta]=d,t=(r.mode&1)!==0,s){case"dialog":vt("cancel",a),vt("close",a);break;case"iframe":case"object":case"embed":vt("load",a);break;case"video":case"audio":for(c=0;c<Ji.length;c++)vt(Ji[c],a);break;case"source":vt("error",a);break;case"img":case"image":case"link":vt("error",a),vt("load",a);break;case"details":vt("toggle",a);break;case"input":Ge(a,d),vt("invalid",a);break;case"select":a._wrapperState={wasMultiple:!!d.multiple},vt("invalid",a);break;case"textarea":Ze(a,d),vt("invalid",a)}Qr(s,d),c=null;for(var f in d)if(d.hasOwnProperty(f)){var b=d[f];f==="children"?typeof b=="string"?a.textContent!==b&&(d.suppressHydrationWarning!==!0&&al(a.textContent,b,t),c=["children",b]):typeof b=="number"&&a.textContent!==""+b&&(d.suppressHydrationWarning!==!0&&al(a.textContent,b,t),c=["children",""+b]):u.hasOwnProperty(f)&&b!=null&&f==="onScroll"&&vt("scroll",a)}switch(s){case"input":Rt(a),Vt(a,d,!0);break;case"textarea":Rt(a),nt(a);break;case"select":case"option":break;default:typeof d.onClick=="function"&&(a.onclick=ll)}a=c,r.updateQueue=a,a!==null&&(r.flags|=4)}else{f=c.nodeType===9?c:c.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=It(s)),t==="http://www.w3.org/1999/xhtml"?s==="script"?(t=f.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof a.is=="string"?t=f.createElement(s,{is:a.is}):(t=f.createElement(s),s==="select"&&(f=t,a.multiple?f.multiple=!0:a.size&&(f.size=a.size))):t=f.createElementNS(t,s),t[qn]=r,t[ta]=a,Jf(t,r,!1,!1),r.stateNode=t;e:{switch(f=fn(s,a),s){case"dialog":vt("cancel",t),vt("close",t),c=a;break;case"iframe":case"object":case"embed":vt("load",t),c=a;break;case"video":case"audio":for(c=0;c<Ji.length;c++)vt(Ji[c],t);c=a;break;case"source":vt("error",t),c=a;break;case"img":case"image":case"link":vt("error",t),vt("load",t),c=a;break;case"details":vt("toggle",t),c=a;break;case"input":Ge(t,a),c=Ke(t,a),vt("invalid",t);break;case"option":c=a;break;case"select":t._wrapperState={wasMultiple:!!a.multiple},c=R({},a,{value:void 0}),vt("invalid",t);break;case"textarea":Ze(t,a),c=_t(t,a),vt("invalid",t);break;default:c=a}Qr(s,c),b=c;for(d in b)if(b.hasOwnProperty(d)){var j=b[d];d==="style"?br(t,j):d==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,j!=null&&or(t,j)):d==="children"?typeof j=="string"?(s!=="textarea"||j!=="")&&Mt(t,j):typeof j=="number"&&Mt(t,""+j):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(u.hasOwnProperty(d)?j!=null&&d==="onScroll"&&vt("scroll",t):j!=null&&$(t,d,j,f))}switch(s){case"input":Rt(t),Vt(t,a,!1);break;case"textarea":Rt(t),nt(t);break;case"option":a.value!=null&&t.setAttribute("value",""+xe(a.value));break;case"select":t.multiple=!!a.multiple,d=a.value,d!=null?Ye(t,!!a.multiple,d,!1):a.defaultValue!=null&&Ye(t,!!a.multiple,a.defaultValue,!0);break;default:typeof c.onClick=="function"&&(t.onclick=ll)}switch(s){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}}a&&(r.flags|=4)}r.ref!==null&&(r.flags|=512,r.flags|=2097152)}return xr(r),null;case 6:if(t&&r.stateNode!=null)eh(t,r,t.memoizedProps,a);else{if(typeof a!="string"&&r.stateNode===null)throw Error(i(166));if(s=Es(ia.current),Es(Kn.current),ml(r)){if(a=r.stateNode,s=r.memoizedProps,a[qn]=r,(d=a.nodeValue!==s)&&(t=Gr,t!==null))switch(t.tag){case 3:al(a.nodeValue,s,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&al(a.nodeValue,s,(t.mode&1)!==0)}d&&(r.flags|=4)}else a=(s.nodeType===9?s:s.ownerDocument).createTextNode(a),a[qn]=r,r.stateNode=a}return xr(r),null;case 13:if(wt(Et),a=r.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(kt&&qr!==null&&(r.mode&1)!==0&&(r.flags&128)===0)rf(),si(),r.flags|=98560,d=!1;else if(d=ml(r),a!==null&&a.dehydrated!==null){if(t===null){if(!d)throw Error(i(318));if(d=r.memoizedState,d=d!==null?d.dehydrated:null,!d)throw Error(i(317));d[qn]=r}else si(),(r.flags&128)===0&&(r.memoizedState=null),r.flags|=4;xr(r),d=!1}else wn!==null&&(ru(wn),wn=null),d=!0;if(!d)return r.flags&65536?r:null}return(r.flags&128)!==0?(r.lanes=s,r):(a=a!==null,a!==(t!==null&&t.memoizedState!==null)&&a&&(r.child.flags|=8192,(r.mode&1)!==0&&(t===null||(Et.current&1)!==0?Yt===0&&(Yt=3):su())),r.updateQueue!==null&&(r.flags|=4),xr(r),null);case 4:return ci(),Vd(t,r),t===null&&Zi(r.stateNode.containerInfo),xr(r),null;case 10:return bd(r.type._context),xr(r),null;case 17:return Pr(r.type)&&dl(),xr(r),null;case 19:if(wt(Et),d=r.memoizedState,d===null)return xr(r),null;if(a=(r.flags&128)!==0,f=d.rendering,f===null)if(a)ua(d,!1);else{if(Yt!==0||t!==null&&(t.flags&128)!==0)for(t=r.child;t!==null;){if(f=wl(t),f!==null){for(r.flags|=128,ua(d,!1),a=f.updateQueue,a!==null&&(r.updateQueue=a,r.flags|=4),r.subtreeFlags=0,a=s,s=r.child;s!==null;)d=s,t=a,d.flags&=14680066,f=d.alternate,f===null?(d.childLanes=0,d.lanes=t,d.child=null,d.subtreeFlags=0,d.memoizedProps=null,d.memoizedState=null,d.updateQueue=null,d.dependencies=null,d.stateNode=null):(d.childLanes=f.childLanes,d.lanes=f.lanes,d.child=f.child,d.subtreeFlags=0,d.deletions=null,d.memoizedProps=f.memoizedProps,d.memoizedState=f.memoizedState,d.updateQueue=f.updateQueue,d.type=f.type,t=f.dependencies,d.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),s=s.sibling;return yt(Et,Et.current&1|2),r.child}t=t.sibling}d.tail!==null&&ut()>fi&&(r.flags|=128,a=!0,ua(d,!1),r.lanes=4194304)}else{if(!a)if(t=wl(f),t!==null){if(r.flags|=128,a=!0,s=t.updateQueue,s!==null&&(r.updateQueue=s,r.flags|=4),ua(d,!0),d.tail===null&&d.tailMode==="hidden"&&!f.alternate&&!kt)return xr(r),null}else 2*ut()-d.renderingStartTime>fi&&s!==1073741824&&(r.flags|=128,a=!0,ua(d,!1),r.lanes=4194304);d.isBackwards?(f.sibling=r.child,r.child=f):(s=d.last,s!==null?s.sibling=f:r.child=f,d.last=f)}return d.tail!==null?(r=d.tail,d.rendering=r,d.tail=r.sibling,d.renderingStartTime=ut(),r.sibling=null,s=Et.current,yt(Et,a?s&1|2:s&1),r):(xr(r),null);case 22:case 23:return ou(),a=r.memoizedState!==null,t!==null&&t.memoizedState!==null!==a&&(r.flags|=8192),a&&(r.mode&1)!==0?(Kr&1073741824)!==0&&(xr(r),r.subtreeFlags&6&&(r.flags|=8192)):xr(r),null;case 24:return null;case 25:return null}throw Error(i(156,r.tag))}function mx(t,r){switch(fd(r),r.tag){case 1:return Pr(r.type)&&dl(),t=r.flags,t&65536?(r.flags=t&-65537|128,r):null;case 3:return ci(),wt(Tr),wt(mr),_d(),t=r.flags,(t&65536)!==0&&(t&128)===0?(r.flags=t&-65537|128,r):null;case 5:return Nd(r),null;case 13:if(wt(Et),t=r.memoizedState,t!==null&&t.dehydrated!==null){if(r.alternate===null)throw Error(i(340));si()}return t=r.flags,t&65536?(r.flags=t&-65537|128,r):null;case 19:return wt(Et),null;case 4:return ci(),null;case 10:return bd(r.type._context),null;case 22:case 23:return ou(),null;case 24:return null;default:return null}}var Rl=!1,yr=!1,gx=typeof WeakSet=="function"?WeakSet:Set,ke=null;function ui(t,r){var s=t.ref;if(s!==null)if(typeof s=="function")try{s(null)}catch(a){Pt(t,r,a)}else s.current=null}function Gd(t,r,s){try{s()}catch(a){Pt(t,r,a)}}var th=!1;function xx(t,r){if(od=Vr,t=Bt(),Wn(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else e:{s=(s=t.ownerDocument)&&s.defaultView||window;var a=s.getSelection&&s.getSelection();if(a&&a.rangeCount!==0){s=a.anchorNode;var c=a.anchorOffset,d=a.focusNode;a=a.focusOffset;try{s.nodeType,d.nodeType}catch{s=null;break e}var f=0,b=-1,j=-1,O=0,oe=0,se=t,ne=null;t:for(;;){for(var Se;se!==s||c!==0&&se.nodeType!==3||(b=f+c),se!==d||a!==0&&se.nodeType!==3||(j=f+a),se.nodeType===3&&(f+=se.nodeValue.length),(Se=se.firstChild)!==null;)ne=se,se=Se;for(;;){if(se===t)break t;if(ne===s&&++O===c&&(b=f),ne===d&&++oe===a&&(j=f),(Se=se.nextSibling)!==null)break;se=ne,ne=se.parentNode}se=Se}s=b===-1||j===-1?null:{start:b,end:j}}else s=null}s=s||{start:0,end:0}}else s=null;for(sd={focusedElem:t,selectionRange:s},Vr=!1,ke=r;ke!==null;)if(r=ke,t=r.child,(r.subtreeFlags&1028)!==0&&t!==null)t.return=r,ke=t;else for(;ke!==null;){r=ke;try{var _e=r.alternate;if((r.flags&1024)!==0)switch(r.tag){case 0:case 11:case 15:break;case 1:if(_e!==null){var Ee=_e.memoizedProps,Ot=_e.memoizedState,I=r.stateNode,C=I.getSnapshotBeforeUpdate(r.elementType===r.type?Ee:Sn(r.type,Ee),Ot);I.__reactInternalSnapshotBeforeUpdate=C}break;case 3:var M=r.stateNode.containerInfo;M.nodeType===1?M.textContent="":M.nodeType===9&&M.documentElement&&M.removeChild(M.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(i(163))}}catch(fe){Pt(r,r.return,fe)}if(t=r.sibling,t!==null){t.return=r.return,ke=t;break}ke=r.return}return _e=th,th=!1,_e}function pa(t,r,s){var a=r.updateQueue;if(a=a!==null?a.lastEffect:null,a!==null){var c=a=a.next;do{if((c.tag&t)===t){var d=c.destroy;c.destroy=void 0,d!==void 0&&Gd(r,s,d)}c=c.next}while(c!==a)}}function Il(t,r){if(r=r.updateQueue,r=r!==null?r.lastEffect:null,r!==null){var s=r=r.next;do{if((s.tag&t)===t){var a=s.create;s.destroy=a()}s=s.next}while(s!==r)}}function qd(t){var r=t.ref;if(r!==null){var s=t.stateNode;switch(t.tag){case 5:t=s;break;default:t=s}typeof r=="function"?r(t):r.current=t}}function rh(t){var r=t.alternate;r!==null&&(t.alternate=null,rh(r)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(r=t.stateNode,r!==null&&(delete r[qn],delete r[ta],delete r[cd],delete r[Zg],delete r[ex])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function nh(t){return t.tag===5||t.tag===3||t.tag===4}function oh(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||nh(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Kd(t,r,s){var a=t.tag;if(a===5||a===6)t=t.stateNode,r?s.nodeType===8?s.parentNode.insertBefore(t,r):s.insertBefore(t,r):(s.nodeType===8?(r=s.parentNode,r.insertBefore(t,s)):(r=s,r.appendChild(t)),s=s._reactRootContainer,s!=null||r.onclick!==null||(r.onclick=ll));else if(a!==4&&(t=t.child,t!==null))for(Kd(t,r,s),t=t.sibling;t!==null;)Kd(t,r,s),t=t.sibling}function Yd(t,r,s){var a=t.tag;if(a===5||a===6)t=t.stateNode,r?s.insertBefore(t,r):s.appendChild(t);else if(a!==4&&(t=t.child,t!==null))for(Yd(t,r,s),t=t.sibling;t!==null;)Yd(t,r,s),t=t.sibling}var dr=null,jn=!1;function Yo(t,r,s){for(s=s.child;s!==null;)sh(t,r,s),s=s.sibling}function sh(t,r,s){if(lr&&typeof lr.onCommitFiberUnmount=="function")try{lr.onCommitFiberUnmount(xn,s)}catch{}switch(s.tag){case 5:yr||ui(s,r);case 6:var a=dr,c=jn;dr=null,Yo(t,r,s),dr=a,jn=c,dr!==null&&(jn?(t=dr,s=s.stateNode,t.nodeType===8?t.parentNode.removeChild(s):t.removeChild(s)):dr.removeChild(s.stateNode));break;case 18:dr!==null&&(jn?(t=dr,s=s.stateNode,t.nodeType===8?ld(t.parentNode,s):t.nodeType===1&&ld(t,s),xt(t)):ld(dr,s.stateNode));break;case 4:a=dr,c=jn,dr=s.stateNode.containerInfo,jn=!0,Yo(t,r,s),dr=a,jn=c;break;case 0:case 11:case 14:case 15:if(!yr&&(a=s.updateQueue,a!==null&&(a=a.lastEffect,a!==null))){c=a=a.next;do{var d=c,f=d.destroy;d=d.tag,f!==void 0&&((d&2)!==0||(d&4)!==0)&&Gd(s,r,f),c=c.next}while(c!==a)}Yo(t,r,s);break;case 1:if(!yr&&(ui(s,r),a=s.stateNode,typeof a.componentWillUnmount=="function"))try{a.props=s.memoizedProps,a.state=s.memoizedState,a.componentWillUnmount()}catch(b){Pt(s,r,b)}Yo(t,r,s);break;case 21:Yo(t,r,s);break;case 22:s.mode&1?(yr=(a=yr)||s.memoizedState!==null,Yo(t,r,s),yr=a):Yo(t,r,s);break;default:Yo(t,r,s)}}function ih(t){var r=t.updateQueue;if(r!==null){t.updateQueue=null;var s=t.stateNode;s===null&&(s=t.stateNode=new gx),r.forEach(function(a){var c=_x.bind(null,t,a);s.has(a)||(s.add(a),a.then(c,c))})}}function Nn(t,r){var s=r.deletions;if(s!==null)for(var a=0;a<s.length;a++){var c=s[a];try{var d=t,f=r,b=f;e:for(;b!==null;){switch(b.tag){case 5:dr=b.stateNode,jn=!1;break e;case 3:dr=b.stateNode.containerInfo,jn=!0;break e;case 4:dr=b.stateNode.containerInfo,jn=!0;break e}b=b.return}if(dr===null)throw Error(i(160));sh(d,f,c),dr=null,jn=!1;var j=c.alternate;j!==null&&(j.return=null),c.return=null}catch(O){Pt(c,r,O)}}if(r.subtreeFlags&12854)for(r=r.child;r!==null;)ah(r,t),r=r.sibling}function ah(t,r){var s=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Nn(r,t),Qn(t),a&4){try{pa(3,t,t.return),Il(3,t)}catch(Ee){Pt(t,t.return,Ee)}try{pa(5,t,t.return)}catch(Ee){Pt(t,t.return,Ee)}}break;case 1:Nn(r,t),Qn(t),a&512&&s!==null&&ui(s,s.return);break;case 5:if(Nn(r,t),Qn(t),a&512&&s!==null&&ui(s,s.return),t.flags&32){var c=t.stateNode;try{Mt(c,"")}catch(Ee){Pt(t,t.return,Ee)}}if(a&4&&(c=t.stateNode,c!=null)){var d=t.memoizedProps,f=s!==null?s.memoizedProps:d,b=t.type,j=t.updateQueue;if(t.updateQueue=null,j!==null)try{b==="input"&&d.type==="radio"&&d.name!=null&&Xe(c,d),fn(b,f);var O=fn(b,d);for(f=0;f<j.length;f+=2){var oe=j[f],se=j[f+1];oe==="style"?br(c,se):oe==="dangerouslySetInnerHTML"?or(c,se):oe==="children"?Mt(c,se):$(c,oe,se,O)}switch(b){case"input":Ue(c,d);break;case"textarea":nr(c,d);break;case"select":var ne=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!d.multiple;var Se=d.value;Se!=null?Ye(c,!!d.multiple,Se,!1):ne!==!!d.multiple&&(d.defaultValue!=null?Ye(c,!!d.multiple,d.defaultValue,!0):Ye(c,!!d.multiple,d.multiple?[]:"",!1))}c[ta]=d}catch(Ee){Pt(t,t.return,Ee)}}break;case 6:if(Nn(r,t),Qn(t),a&4){if(t.stateNode===null)throw Error(i(162));c=t.stateNode,d=t.memoizedProps;try{c.nodeValue=d}catch(Ee){Pt(t,t.return,Ee)}}break;case 3:if(Nn(r,t),Qn(t),a&4&&s!==null&&s.memoizedState.isDehydrated)try{xt(r.containerInfo)}catch(Ee){Pt(t,t.return,Ee)}break;case 4:Nn(r,t),Qn(t);break;case 13:Nn(r,t),Qn(t),c=t.child,c.flags&8192&&(d=c.memoizedState!==null,c.stateNode.isHidden=d,!d||c.alternate!==null&&c.alternate.memoizedState!==null||(Jd=ut())),a&4&&ih(t);break;case 22:if(oe=s!==null&&s.memoizedState!==null,t.mode&1?(yr=(O=yr)||oe,Nn(r,t),yr=O):Nn(r,t),Qn(t),a&8192){if(O=t.memoizedState!==null,(t.stateNode.isHidden=O)&&!oe&&(t.mode&1)!==0)for(ke=t,oe=t.child;oe!==null;){for(se=ke=oe;ke!==null;){switch(ne=ke,Se=ne.child,ne.tag){case 0:case 11:case 14:case 15:pa(4,ne,ne.return);break;case 1:ui(ne,ne.return);var _e=ne.stateNode;if(typeof _e.componentWillUnmount=="function"){a=ne,s=ne.return;try{r=a,_e.props=r.memoizedProps,_e.state=r.memoizedState,_e.componentWillUnmount()}catch(Ee){Pt(a,s,Ee)}}break;case 5:ui(ne,ne.return);break;case 22:if(ne.memoizedState!==null){dh(se);continue}}Se!==null?(Se.return=ne,ke=Se):dh(se)}oe=oe.sibling}e:for(oe=null,se=t;;){if(se.tag===5){if(oe===null){oe=se;try{c=se.stateNode,O?(d=c.style,typeof d.setProperty=="function"?d.setProperty("display","none","important"):d.display="none"):(b=se.stateNode,j=se.memoizedProps.style,f=j!=null&&j.hasOwnProperty("display")?j.display:null,b.style.display=Dr("display",f))}catch(Ee){Pt(t,t.return,Ee)}}}else if(se.tag===6){if(oe===null)try{se.stateNode.nodeValue=O?"":se.memoizedProps}catch(Ee){Pt(t,t.return,Ee)}}else if((se.tag!==22&&se.tag!==23||se.memoizedState===null||se===t)&&se.child!==null){se.child.return=se,se=se.child;continue}if(se===t)break e;for(;se.sibling===null;){if(se.return===null||se.return===t)break e;oe===se&&(oe=null),se=se.return}oe===se&&(oe=null),se.sibling.return=se.return,se=se.sibling}}break;case 19:Nn(r,t),Qn(t),a&4&&ih(t);break;case 21:break;default:Nn(r,t),Qn(t)}}function Qn(t){var r=t.flags;if(r&2){try{e:{for(var s=t.return;s!==null;){if(nh(s)){var a=s;break e}s=s.return}throw Error(i(160))}switch(a.tag){case 5:var c=a.stateNode;a.flags&32&&(Mt(c,""),a.flags&=-33);var d=oh(t);Yd(t,d,c);break;case 3:case 4:var f=a.stateNode.containerInfo,b=oh(t);Kd(t,b,f);break;default:throw Error(i(161))}}catch(j){Pt(t,t.return,j)}t.flags&=-3}r&4096&&(t.flags&=-4097)}function yx(t,r,s){ke=t,lh(t)}function lh(t,r,s){for(var a=(t.mode&1)!==0;ke!==null;){var c=ke,d=c.child;if(c.tag===22&&a){var f=c.memoizedState!==null||Rl;if(!f){var b=c.alternate,j=b!==null&&b.memoizedState!==null||yr;b=Rl;var O=yr;if(Rl=f,(yr=j)&&!O)for(ke=c;ke!==null;)f=ke,j=f.child,f.tag===22&&f.memoizedState!==null?uh(c):j!==null?(j.return=f,ke=j):uh(c);for(;d!==null;)ke=d,lh(d),d=d.sibling;ke=c,Rl=b,yr=O}ch(t)}else(c.subtreeFlags&8772)!==0&&d!==null?(d.return=c,ke=d):ch(t)}}function ch(t){for(;ke!==null;){var r=ke;if((r.flags&8772)!==0){var s=r.alternate;try{if((r.flags&8772)!==0)switch(r.tag){case 0:case 11:case 15:yr||Il(5,r);break;case 1:var a=r.stateNode;if(r.flags&4&&!yr)if(s===null)a.componentDidMount();else{var c=r.elementType===r.type?s.memoizedProps:Sn(r.type,s.memoizedProps);a.componentDidUpdate(c,s.memoizedState,a.__reactInternalSnapshotBeforeUpdate)}var d=r.updateQueue;d!==null&&df(r,d,a);break;case 3:var f=r.updateQueue;if(f!==null){if(s=null,r.child!==null)switch(r.child.tag){case 5:s=r.child.stateNode;break;case 1:s=r.child.stateNode}df(r,f,s)}break;case 5:var b=r.stateNode;if(s===null&&r.flags&4){s=b;var j=r.memoizedProps;switch(r.type){case"button":case"input":case"select":case"textarea":j.autoFocus&&s.focus();break;case"img":j.src&&(s.src=j.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(r.memoizedState===null){var O=r.alternate;if(O!==null){var oe=O.memoizedState;if(oe!==null){var se=oe.dehydrated;se!==null&&xt(se)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(i(163))}yr||r.flags&512&&qd(r)}catch(ne){Pt(r,r.return,ne)}}if(r===t){ke=null;break}if(s=r.sibling,s!==null){s.return=r.return,ke=s;break}ke=r.return}}function dh(t){for(;ke!==null;){var r=ke;if(r===t){ke=null;break}var s=r.sibling;if(s!==null){s.return=r.return,ke=s;break}ke=r.return}}function uh(t){for(;ke!==null;){var r=ke;try{switch(r.tag){case 0:case 11:case 15:var s=r.return;try{Il(4,r)}catch(j){Pt(r,s,j)}break;case 1:var a=r.stateNode;if(typeof a.componentDidMount=="function"){var c=r.return;try{a.componentDidMount()}catch(j){Pt(r,c,j)}}var d=r.return;try{qd(r)}catch(j){Pt(r,d,j)}break;case 5:var f=r.return;try{qd(r)}catch(j){Pt(r,f,j)}}}catch(j){Pt(r,r.return,j)}if(r===t){ke=null;break}var b=r.sibling;if(b!==null){b.return=r.return,ke=b;break}ke=r.return}}var bx=Math.ceil,Al=q.ReactCurrentDispatcher,Qd=q.ReactCurrentOwner,ln=q.ReactCurrentBatchConfig,ot=0,er=null,Ht=null,ur=0,Kr=0,pi=Wo(0),Yt=0,fa=null,$s=0,Tl=0,Xd=0,ha=null,zr=null,Jd=0,fi=1/0,vo=null,Pl=!1,Zd=null,Qo=null,Ml=!1,Xo=null,zl=0,ma=0,eu=null,Ll=-1,Ol=0;function Er(){return(ot&6)!==0?ut():Ll!==-1?Ll:Ll=ut()}function Jo(t){return(t.mode&1)===0?1:(ot&2)!==0&&ur!==0?ur&-ur:rx.transition!==null?(Ol===0&&(Ol=Ro()),Ol):(t=tt,t!==0||(t=window.event,t=t===void 0?16:pt(t.type)),t)}function kn(t,r,s,a){if(50<ma)throw ma=0,eu=null,Error(i(185));Ur(t,s,a),((ot&2)===0||t!==er)&&(t===er&&((ot&2)===0&&(Tl|=s),Yt===4&&Zo(t,ur)),Lr(t,a),s===1&&ot===0&&(r.mode&1)===0&&(fi=ut()+500,pl&&Go()))}function Lr(t,r){var s=t.callbackNode;yn(t,r);var a=en(t,t===er?ur:0);if(a===0)s!==null&&ir(s),t.callbackNode=null,t.callbackPriority=0;else if(r=a&-a,t.callbackPriority!==r){if(s!=null&&ir(s),r===1)t.tag===0?tx(fh.bind(null,t)):Xp(fh.bind(null,t)),Xg(function(){(ot&6)===0&&Go()}),s=null;else{switch(tn(a)){case 1:s=mt;break;case 4:s=ao;break;case 16:s=Hr;break;case 536870912:s=lo;break;default:s=Hr}s=wh(s,ph.bind(null,t))}t.callbackPriority=r,t.callbackNode=s}}function ph(t,r){if(Ll=-1,Ol=0,(ot&6)!==0)throw Error(i(327));var s=t.callbackNode;if(hi()&&t.callbackNode!==s)return null;var a=en(t,t===er?ur:0);if(a===0)return null;if((a&30)!==0||(a&t.expiredLanes)!==0||r)r=Fl(t,a);else{r=a;var c=ot;ot|=2;var d=mh();(er!==t||ur!==r)&&(vo=null,fi=ut()+500,Is(t,r));do try{Sx();break}catch(b){hh(t,b)}while(!0);yd(),Al.current=d,ot=c,Ht!==null?r=0:(er=null,ur=0,r=Yt)}if(r!==0){if(r===2&&(c=ds(t),c!==0&&(a=c,r=tu(t,c))),r===1)throw s=fa,Is(t,0),Zo(t,a),Lr(t,ut()),s;if(r===6)Zo(t,a);else{if(c=t.current.alternate,(a&30)===0&&!vx(c)&&(r=Fl(t,a),r===2&&(d=ds(t),d!==0&&(a=d,r=tu(t,d))),r===1))throw s=fa,Is(t,0),Zo(t,a),Lr(t,ut()),s;switch(t.finishedWork=c,t.finishedLanes=a,r){case 0:case 1:throw Error(i(345));case 2:As(t,zr,vo);break;case 3:if(Zo(t,a),(a&130023424)===a&&(r=Jd+500-ut(),10<r)){if(en(t,0)!==0)break;if(c=t.suspendedLanes,(c&a)!==a){Er(),t.pingedLanes|=t.suspendedLanes&c;break}t.timeoutHandle=ad(As.bind(null,t,zr,vo),r);break}As(t,zr,vo);break;case 4:if(Zo(t,a),(a&4194240)===a)break;for(r=t.eventTimes,c=-1;0<a;){var f=31-pr(a);d=1<<f,f=r[f],f>c&&(c=f),a&=~d}if(a=c,a=ut()-a,a=(120>a?120:480>a?480:1080>a?1080:1920>a?1920:3e3>a?3e3:4320>a?4320:1960*bx(a/1960))-a,10<a){t.timeoutHandle=ad(As.bind(null,t,zr,vo),a);break}As(t,zr,vo);break;case 5:As(t,zr,vo);break;default:throw Error(i(329))}}}return Lr(t,ut()),t.callbackNode===s?ph.bind(null,t):null}function tu(t,r){var s=ha;return t.current.memoizedState.isDehydrated&&(Is(t,r).flags|=256),t=Fl(t,r),t!==2&&(r=zr,zr=s,r!==null&&ru(r)),t}function ru(t){zr===null?zr=t:zr.push.apply(zr,t)}function vx(t){for(var r=t;;){if(r.flags&16384){var s=r.updateQueue;if(s!==null&&(s=s.stores,s!==null))for(var a=0;a<s.length;a++){var c=s[a],d=c.getSnapshot;c=c.value;try{if(!D(d(),c))return!1}catch{return!1}}}if(s=r.child,r.subtreeFlags&16384&&s!==null)s.return=r,r=s;else{if(r===t)break;for(;r.sibling===null;){if(r.return===null||r.return===t)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function Zo(t,r){for(r&=~Xd,r&=~Tl,t.suspendedLanes|=r,t.pingedLanes&=~r,t=t.expirationTimes;0<r;){var s=31-pr(r),a=1<<s;t[s]=-1,r&=~a}}function fh(t){if((ot&6)!==0)throw Error(i(327));hi();var r=en(t,0);if((r&1)===0)return Lr(t,ut()),null;var s=Fl(t,r);if(t.tag!==0&&s===2){var a=ds(t);a!==0&&(r=a,s=tu(t,a))}if(s===1)throw s=fa,Is(t,0),Zo(t,r),Lr(t,ut()),s;if(s===6)throw Error(i(345));return t.finishedWork=t.current.alternate,t.finishedLanes=r,As(t,zr,vo),Lr(t,ut()),null}function nu(t,r){var s=ot;ot|=1;try{return t(r)}finally{ot=s,ot===0&&(fi=ut()+500,pl&&Go())}}function Rs(t){Xo!==null&&Xo.tag===0&&(ot&6)===0&&hi();var r=ot;ot|=1;var s=ln.transition,a=tt;try{if(ln.transition=null,tt=1,t)return t()}finally{tt=a,ln.transition=s,ot=r,(ot&6)===0&&Go()}}function ou(){Kr=pi.current,wt(pi)}function Is(t,r){t.finishedWork=null,t.finishedLanes=0;var s=t.timeoutHandle;if(s!==-1&&(t.timeoutHandle=-1,Qg(s)),Ht!==null)for(s=Ht.return;s!==null;){var a=s;switch(fd(a),a.tag){case 1:a=a.type.childContextTypes,a!=null&&dl();break;case 3:ci(),wt(Tr),wt(mr),_d();break;case 5:Nd(a);break;case 4:ci();break;case 13:wt(Et);break;case 19:wt(Et);break;case 10:bd(a.type._context);break;case 22:case 23:ou()}s=s.return}if(er=t,Ht=t=es(t.current,null),ur=Kr=r,Yt=0,fa=null,Xd=Tl=$s=0,zr=ha=null,_s!==null){for(r=0;r<_s.length;r++)if(s=_s[r],a=s.interleaved,a!==null){s.interleaved=null;var c=a.next,d=s.pending;if(d!==null){var f=d.next;d.next=c,a.next=f}s.pending=a}_s=null}return t}function hh(t,r){do{var s=Ht;try{if(yd(),Sl.current=_l,jl){for(var a=Ct.memoizedState;a!==null;){var c=a.queue;c!==null&&(c.pending=null),a=a.next}jl=!1}if(Cs=0,Zt=Kt=Ct=null,aa=!1,la=0,Qd.current=null,s===null||s.return===null){Yt=1,fa=r,Ht=null;break}e:{var d=t,f=s.return,b=s,j=r;if(r=ur,b.flags|=32768,j!==null&&typeof j=="object"&&typeof j.then=="function"){var O=j,oe=b,se=oe.tag;if((oe.mode&1)===0&&(se===0||se===11||se===15)){var ne=oe.alternate;ne?(oe.updateQueue=ne.updateQueue,oe.memoizedState=ne.memoizedState,oe.lanes=ne.lanes):(oe.updateQueue=null,oe.memoizedState=null)}var Se=Ff(f);if(Se!==null){Se.flags&=-257,Df(Se,f,b,d,r),Se.mode&1&&Of(d,O,r),r=Se,j=O;var _e=r.updateQueue;if(_e===null){var Ee=new Set;Ee.add(j),r.updateQueue=Ee}else _e.add(j);break e}else{if((r&1)===0){Of(d,O,r),su();break e}j=Error(i(426))}}else if(kt&&b.mode&1){var Ot=Ff(f);if(Ot!==null){(Ot.flags&65536)===0&&(Ot.flags|=256),Df(Ot,f,b,d,r),gd(di(j,b));break e}}d=j=di(j,b),Yt!==4&&(Yt=2),ha===null?ha=[d]:ha.push(d),d=f;do{switch(d.tag){case 3:d.flags|=65536,r&=-r,d.lanes|=r;var I=zf(d,j,r);cf(d,I);break e;case 1:b=j;var C=d.type,M=d.stateNode;if((d.flags&128)===0&&(typeof C.getDerivedStateFromError=="function"||M!==null&&typeof M.componentDidCatch=="function"&&(Qo===null||!Qo.has(M)))){d.flags|=65536,r&=-r,d.lanes|=r;var fe=Lf(d,b,r);cf(d,fe);break e}}d=d.return}while(d!==null)}xh(s)}catch(Re){r=Re,Ht===s&&s!==null&&(Ht=s=s.return);continue}break}while(!0)}function mh(){var t=Al.current;return Al.current=_l,t===null?_l:t}function su(){(Yt===0||Yt===3||Yt===2)&&(Yt=4),er===null||($s&268435455)===0&&(Tl&268435455)===0||Zo(er,ur)}function Fl(t,r){var s=ot;ot|=2;var a=mh();(er!==t||ur!==r)&&(vo=null,Is(t,r));do try{wx();break}catch(c){hh(t,c)}while(!0);if(yd(),ot=s,Al.current=a,Ht!==null)throw Error(i(261));return er=null,ur=0,Yt}function wx(){for(;Ht!==null;)gh(Ht)}function Sx(){for(;Ht!==null&&!On();)gh(Ht)}function gh(t){var r=vh(t.alternate,t,Kr);t.memoizedProps=t.pendingProps,r===null?xh(t):Ht=r,Qd.current=null}function xh(t){var r=t;do{var s=r.alternate;if(t=r.return,(r.flags&32768)===0){if(s=hx(s,r,Kr),s!==null){Ht=s;return}}else{if(s=mx(s,r),s!==null){s.flags&=32767,Ht=s;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Yt=6,Ht=null;return}}if(r=r.sibling,r!==null){Ht=r;return}Ht=r=t}while(r!==null);Yt===0&&(Yt=5)}function As(t,r,s){var a=tt,c=ln.transition;try{ln.transition=null,tt=1,jx(t,r,s,a)}finally{ln.transition=c,tt=a}return null}function jx(t,r,s,a){do hi();while(Xo!==null);if((ot&6)!==0)throw Error(i(327));s=t.finishedWork;var c=t.finishedLanes;if(s===null)return null;if(t.finishedWork=null,t.finishedLanes=0,s===t.current)throw Error(i(177));t.callbackNode=null,t.callbackPriority=0;var d=s.lanes|s.childLanes;if(Vs(t,d),t===er&&(Ht=er=null,ur=0),(s.subtreeFlags&2064)===0&&(s.flags&2064)===0||Ml||(Ml=!0,wh(Hr,function(){return hi(),null})),d=(s.flags&15990)!==0,(s.subtreeFlags&15990)!==0||d){d=ln.transition,ln.transition=null;var f=tt;tt=1;var b=ot;ot|=4,Qd.current=null,xx(t,s),ah(s,t),Do(sd),Vr=!!od,sd=od=null,t.current=s,yx(s),io(),ot=b,tt=f,ln.transition=d}else t.current=s;if(Ml&&(Ml=!1,Xo=t,zl=c),d=t.pendingLanes,d===0&&(Qo=null),Jr(s.stateNode),Lr(t,ut()),r!==null)for(a=t.onRecoverableError,s=0;s<r.length;s++)c=r[s],a(c.value,{componentStack:c.stack,digest:c.digest});if(Pl)throw Pl=!1,t=Zd,Zd=null,t;return(zl&1)!==0&&t.tag!==0&&hi(),d=t.pendingLanes,(d&1)!==0?t===eu?ma++:(ma=0,eu=t):ma=0,Go(),null}function hi(){if(Xo!==null){var t=tn(zl),r=ln.transition,s=tt;try{if(ln.transition=null,tt=16>t?16:t,Xo===null)var a=!1;else{if(t=Xo,Xo=null,zl=0,(ot&6)!==0)throw Error(i(331));var c=ot;for(ot|=4,ke=t.current;ke!==null;){var d=ke,f=d.child;if((ke.flags&16)!==0){var b=d.deletions;if(b!==null){for(var j=0;j<b.length;j++){var O=b[j];for(ke=O;ke!==null;){var oe=ke;switch(oe.tag){case 0:case 11:case 15:pa(8,oe,d)}var se=oe.child;if(se!==null)se.return=oe,ke=se;else for(;ke!==null;){oe=ke;var ne=oe.sibling,Se=oe.return;if(rh(oe),oe===O){ke=null;break}if(ne!==null){ne.return=Se,ke=ne;break}ke=Se}}}var _e=d.alternate;if(_e!==null){var Ee=_e.child;if(Ee!==null){_e.child=null;do{var Ot=Ee.sibling;Ee.sibling=null,Ee=Ot}while(Ee!==null)}}ke=d}}if((d.subtreeFlags&2064)!==0&&f!==null)f.return=d,ke=f;else e:for(;ke!==null;){if(d=ke,(d.flags&2048)!==0)switch(d.tag){case 0:case 11:case 15:pa(9,d,d.return)}var I=d.sibling;if(I!==null){I.return=d.return,ke=I;break e}ke=d.return}}var C=t.current;for(ke=C;ke!==null;){f=ke;var M=f.child;if((f.subtreeFlags&2064)!==0&&M!==null)M.return=f,ke=M;else e:for(f=C;ke!==null;){if(b=ke,(b.flags&2048)!==0)try{switch(b.tag){case 0:case 11:case 15:Il(9,b)}}catch(Re){Pt(b,b.return,Re)}if(b===f){ke=null;break e}var fe=b.sibling;if(fe!==null){fe.return=b.return,ke=fe;break e}ke=b.return}}if(ot=c,Go(),lr&&typeof lr.onPostCommitFiberRoot=="function")try{lr.onPostCommitFiberRoot(xn,t)}catch{}a=!0}return a}finally{tt=s,ln.transition=r}}return!1}function yh(t,r,s){r=di(s,r),r=zf(t,r,1),t=Ko(t,r,1),r=Er(),t!==null&&(Ur(t,1,r),Lr(t,r))}function Pt(t,r,s){if(t.tag===3)yh(t,t,s);else for(;r!==null;){if(r.tag===3){yh(r,t,s);break}else if(r.tag===1){var a=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Qo===null||!Qo.has(a))){t=di(s,t),t=Lf(r,t,1),r=Ko(r,t,1),t=Er(),r!==null&&(Ur(r,1,t),Lr(r,t));break}}r=r.return}}function Nx(t,r,s){var a=t.pingCache;a!==null&&a.delete(r),r=Er(),t.pingedLanes|=t.suspendedLanes&s,er===t&&(ur&s)===s&&(Yt===4||Yt===3&&(ur&130023424)===ur&&500>ut()-Jd?Is(t,0):Xd|=s),Lr(t,r)}function bh(t,r){r===0&&((t.mode&1)===0?r=1:(r=co,co<<=1,(co&130023424)===0&&(co=4194304)));var s=Er();t=xo(t,r),t!==null&&(Ur(t,r,s),Lr(t,s))}function kx(t){var r=t.memoizedState,s=0;r!==null&&(s=r.retryLane),bh(t,s)}function _x(t,r){var s=0;switch(t.tag){case 13:var a=t.stateNode,c=t.memoizedState;c!==null&&(s=c.retryLane);break;case 19:a=t.stateNode;break;default:throw Error(i(314))}a!==null&&a.delete(r),bh(t,s)}var vh;vh=function(t,r,s){if(t!==null)if(t.memoizedProps!==r.pendingProps||Tr.current)Mr=!0;else{if((t.lanes&s)===0&&(r.flags&128)===0)return Mr=!1,fx(t,r,s);Mr=(t.flags&131072)!==0}else Mr=!1,kt&&(r.flags&1048576)!==0&&Jp(r,hl,r.index);switch(r.lanes=0,r.tag){case 2:var a=r.type;$l(t,r),t=r.pendingProps;var c=ri(r,mr.current);li(r,s),c=$d(null,r,a,t,c,s);var d=Rd();return r.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(r.tag=1,r.memoizedState=null,r.updateQueue=null,Pr(a)?(d=!0,ul(r)):d=!1,r.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,Sd(r),c.updater=El,r.stateNode=c,c._reactInternals=r,zd(r,a,t,s),r=Dd(null,r,a,!0,d,s)):(r.tag=0,kt&&d&&pd(r),_r(null,r,c,s),r=r.child),r;case 16:a=r.elementType;e:{switch($l(t,r),t=r.pendingProps,c=a._init,a=c(a._payload),r.type=a,c=r.tag=Cx(a),t=Sn(a,t),c){case 0:r=Fd(null,r,a,t,s);break e;case 1:r=Gf(null,r,a,t,s);break e;case 11:r=Bf(null,r,a,t,s);break e;case 14:r=Hf(null,r,a,Sn(a.type,t),s);break e}throw Error(i(306,a,""))}return r;case 0:return a=r.type,c=r.pendingProps,c=r.elementType===a?c:Sn(a,c),Fd(t,r,a,c,s);case 1:return a=r.type,c=r.pendingProps,c=r.elementType===a?c:Sn(a,c),Gf(t,r,a,c,s);case 3:e:{if(qf(r),t===null)throw Error(i(387));a=r.pendingProps,d=r.memoizedState,c=d.element,lf(t,r),vl(r,a,null,s);var f=r.memoizedState;if(a=f.element,d.isDehydrated)if(d={element:a,isDehydrated:!1,cache:f.cache,pendingSuspenseBoundaries:f.pendingSuspenseBoundaries,transitions:f.transitions},r.updateQueue.baseState=d,r.memoizedState=d,r.flags&256){c=di(Error(i(423)),r),r=Kf(t,r,a,s,c);break e}else if(a!==c){c=di(Error(i(424)),r),r=Kf(t,r,a,s,c);break e}else for(qr=Uo(r.stateNode.containerInfo.firstChild),Gr=r,kt=!0,wn=null,s=sf(r,null,a,s),r.child=s;s;)s.flags=s.flags&-3|4096,s=s.sibling;else{if(si(),a===c){r=bo(t,r,s);break e}_r(t,r,a,s)}r=r.child}return r;case 5:return uf(r),t===null&&md(r),a=r.type,c=r.pendingProps,d=t!==null?t.memoizedProps:null,f=c.children,id(a,c)?f=null:d!==null&&id(a,d)&&(r.flags|=32),Vf(t,r),_r(t,r,f,s),r.child;case 6:return t===null&&md(r),null;case 13:return Yf(t,r,s);case 4:return jd(r,r.stateNode.containerInfo),a=r.pendingProps,t===null?r.child=ii(r,null,a,s):_r(t,r,a,s),r.child;case 11:return a=r.type,c=r.pendingProps,c=r.elementType===a?c:Sn(a,c),Bf(t,r,a,c,s);case 7:return _r(t,r,r.pendingProps,s),r.child;case 8:return _r(t,r,r.pendingProps.children,s),r.child;case 12:return _r(t,r,r.pendingProps.children,s),r.child;case 10:e:{if(a=r.type._context,c=r.pendingProps,d=r.memoizedProps,f=c.value,yt(xl,a._currentValue),a._currentValue=f,d!==null)if(D(d.value,f)){if(d.children===c.children&&!Tr.current){r=bo(t,r,s);break e}}else for(d=r.child,d!==null&&(d.return=r);d!==null;){var b=d.dependencies;if(b!==null){f=d.child;for(var j=b.firstContext;j!==null;){if(j.context===a){if(d.tag===1){j=yo(-1,s&-s),j.tag=2;var O=d.updateQueue;if(O!==null){O=O.shared;var oe=O.pending;oe===null?j.next=j:(j.next=oe.next,oe.next=j),O.pending=j}}d.lanes|=s,j=d.alternate,j!==null&&(j.lanes|=s),vd(d.return,s,r),b.lanes|=s;break}j=j.next}}else if(d.tag===10)f=d.type===r.type?null:d.child;else if(d.tag===18){if(f=d.return,f===null)throw Error(i(341));f.lanes|=s,b=f.alternate,b!==null&&(b.lanes|=s),vd(f,s,r),f=d.sibling}else f=d.child;if(f!==null)f.return=d;else for(f=d;f!==null;){if(f===r){f=null;break}if(d=f.sibling,d!==null){d.return=f.return,f=d;break}f=f.return}d=f}_r(t,r,c.children,s),r=r.child}return r;case 9:return c=r.type,a=r.pendingProps.children,li(r,s),c=sn(c),a=a(c),r.flags|=1,_r(t,r,a,s),r.child;case 14:return a=r.type,c=Sn(a,r.pendingProps),c=Sn(a.type,c),Hf(t,r,a,c,s);case 15:return Uf(t,r,r.type,r.pendingProps,s);case 17:return a=r.type,c=r.pendingProps,c=r.elementType===a?c:Sn(a,c),$l(t,r),r.tag=1,Pr(a)?(t=!0,ul(r)):t=!1,li(r,s),Pf(r,a,c),zd(r,a,c,s),Dd(null,r,a,!0,t,s);case 19:return Xf(t,r,s);case 22:return Wf(t,r,s)}throw Error(i(156,r.tag))};function wh(t,r){return Br(t,r)}function Ex(t,r,s,a){this.tag=t,this.key=s,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function cn(t,r,s,a){return new Ex(t,r,s,a)}function iu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Cx(t){if(typeof t=="function")return iu(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Le)return 11;if(t===it)return 14}return 2}function es(t,r){var s=t.alternate;return s===null?(s=cn(t.tag,r,t.key,t.mode),s.elementType=t.elementType,s.type=t.type,s.stateNode=t.stateNode,s.alternate=t,t.alternate=s):(s.pendingProps=r,s.type=t.type,s.flags=0,s.subtreeFlags=0,s.deletions=null),s.flags=t.flags&14680064,s.childLanes=t.childLanes,s.lanes=t.lanes,s.child=t.child,s.memoizedProps=t.memoizedProps,s.memoizedState=t.memoizedState,s.updateQueue=t.updateQueue,r=t.dependencies,s.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},s.sibling=t.sibling,s.index=t.index,s.ref=t.ref,s}function Dl(t,r,s,a,c,d){var f=2;if(a=t,typeof t=="function")iu(t)&&(f=1);else if(typeof t=="string")f=5;else e:switch(t){case te:return Ts(s.children,c,d,r);case ye:f=8,c|=8;break;case A:return t=cn(12,s,r,c|2),t.elementType=A,t.lanes=d,t;case ae:return t=cn(13,s,r,c),t.elementType=ae,t.lanes=d,t;case Oe:return t=cn(19,s,r,c),t.elementType=Oe,t.lanes=d,t;case Te:return Bl(s,c,d,r);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case We:f=10;break e;case ve:f=9;break e;case Le:f=11;break e;case it:f=14;break e;case F:f=16,a=null;break e}throw Error(i(130,t==null?t:typeof t,""))}return r=cn(f,s,r,c),r.elementType=t,r.type=a,r.lanes=d,r}function Ts(t,r,s,a){return t=cn(7,t,a,r),t.lanes=s,t}function Bl(t,r,s,a){return t=cn(22,t,a,r),t.elementType=Te,t.lanes=s,t.stateNode={isHidden:!1},t}function au(t,r,s){return t=cn(6,t,null,r),t.lanes=s,t}function lu(t,r,s){return r=cn(4,t.children!==null?t.children:[],t.key,r),r.lanes=s,r.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},r}function $x(t,r,s,a,c){this.tag=r,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=us(0),this.expirationTimes=us(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=us(0),this.identifierPrefix=a,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function cu(t,r,s,a,c,d,f,b,j){return t=new $x(t,r,s,b,j),r===1?(r=1,d===!0&&(r|=8)):r=0,d=cn(3,null,null,r),t.current=d,d.stateNode=t,d.memoizedState={element:a,isDehydrated:s,cache:null,transitions:null,pendingSuspenseBoundaries:null},Sd(d),t}function Rx(t,r,s){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ge,key:a==null?null:""+a,children:t,containerInfo:r,implementation:s}}function Sh(t){if(!t)return Vo;t=t._reactInternals;e:{if(dt(t)!==t||t.tag!==1)throw Error(i(170));var r=t;do{switch(r.tag){case 3:r=r.stateNode.context;break e;case 1:if(Pr(r.type)){r=r.stateNode.__reactInternalMemoizedMergedChildContext;break e}}r=r.return}while(r!==null);throw Error(i(171))}if(t.tag===1){var s=t.type;if(Pr(s))return Yp(t,s,r)}return r}function jh(t,r,s,a,c,d,f,b,j){return t=cu(s,a,!0,t,c,d,f,b,j),t.context=Sh(null),s=t.current,a=Er(),c=Jo(s),d=yo(a,c),d.callback=r??null,Ko(s,d,c),t.current.lanes=c,Ur(t,c,a),Lr(t,a),t}function Hl(t,r,s,a){var c=r.current,d=Er(),f=Jo(c);return s=Sh(s),r.context===null?r.context=s:r.pendingContext=s,r=yo(d,f),r.payload={element:t},a=a===void 0?null:a,a!==null&&(r.callback=a),t=Ko(c,r,f),t!==null&&(kn(t,c,f,d),bl(t,c,f)),f}function Ul(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Nh(t,r){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var s=t.retryLane;t.retryLane=s!==0&&s<r?s:r}}function du(t,r){Nh(t,r),(t=t.alternate)&&Nh(t,r)}function Ix(){return null}var kh=typeof reportError=="function"?reportError:function(t){console.error(t)};function uu(t){this._internalRoot=t}Wl.prototype.render=uu.prototype.render=function(t){var r=this._internalRoot;if(r===null)throw Error(i(409));Hl(t,r,null,null)},Wl.prototype.unmount=uu.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var r=t.containerInfo;Rs(function(){Hl(null,t,null,null)}),r[fo]=null}};function Wl(t){this._internalRoot=t}Wl.prototype.unstable_scheduleHydration=function(t){if(t){var r=Wr();t={blockedOn:null,target:t,priority:r};for(var s=0;s<ee.length&&r!==0&&r<ee[s].priority;s++);ee.splice(s,0,t),s===0&&qe(t)}};function pu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Vl(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function _h(){}function Ax(t,r,s,a,c){if(c){if(typeof a=="function"){var d=a;a=function(){var O=Ul(f);d.call(O)}}var f=jh(r,a,t,0,null,!1,!1,"",_h);return t._reactRootContainer=f,t[fo]=f.current,Zi(t.nodeType===8?t.parentNode:t),Rs(),f}for(;c=t.lastChild;)t.removeChild(c);if(typeof a=="function"){var b=a;a=function(){var O=Ul(j);b.call(O)}}var j=cu(t,0,!1,null,null,!1,!1,"",_h);return t._reactRootContainer=j,t[fo]=j.current,Zi(t.nodeType===8?t.parentNode:t),Rs(function(){Hl(r,j,s,a)}),j}function Gl(t,r,s,a,c){var d=s._reactRootContainer;if(d){var f=d;if(typeof c=="function"){var b=c;c=function(){var j=Ul(f);b.call(j)}}Hl(r,f,t,c)}else f=Ax(s,r,t,c,a);return Ul(f)}Dn=function(t){switch(t.tag){case 3:var r=t.stateNode;if(r.current.memoizedState.isDehydrated){var s=Ir(r.pendingLanes);s!==0&&(Jt(r,s|1),Lr(r,ut()),(ot&6)===0&&(fi=ut()+500,Go()))}break;case 13:Rs(function(){var a=xo(t,1);if(a!==null){var c=Er();kn(a,t,1,c)}}),du(t,1)}},Io=function(t){if(t.tag===13){var r=xo(t,134217728);if(r!==null){var s=Er();kn(r,t,134217728,s)}du(t,134217728)}},bn=function(t){if(t.tag===13){var r=Jo(t),s=xo(t,r);if(s!==null){var a=Er();kn(s,t,r,a)}du(t,r)}},Wr=function(){return tt},ps=function(t,r){var s=tt;try{return tt=t,r()}finally{tt=s}},Y=function(t,r,s){switch(r){case"input":if(Ue(t,s),r=s.name,s.type==="radio"&&r!=null){for(s=t;s.parentNode;)s=s.parentNode;for(s=s.querySelectorAll("input[name="+JSON.stringify(""+r)+'][type="radio"]'),r=0;r<s.length;r++){var a=s[r];if(a!==t&&a.form===t.form){var c=cl(a);if(!c)throw Error(i(90));ft(a),Ue(a,c)}}}break;case"textarea":nr(t,s);break;case"select":r=s.value,r!=null&&Ye(t,!!s.multiple,r,!1)}},hn=nu,ro=Rs;var Tx={usingClientEntryPoint:!1,Events:[ra,ei,cl,Tn,to,nu]},ga={findFiberByHostInstance:Ss,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Px={bundleType:ga.bundleType,version:ga.version,rendererPackageName:ga.rendererPackageName,rendererConfig:ga.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:q.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Xr(t),t===null?null:t.stateNode},findFiberByHostInstance:ga.findFiberByHostInstance||Ix,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ql=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ql.isDisabled&&ql.supportsFiber)try{xn=ql.inject(Px),lr=ql}catch{}}return Or.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Tx,Or.createPortal=function(t,r){var s=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!pu(r))throw Error(i(200));return Rx(t,r,null,s)},Or.createRoot=function(t,r){if(!pu(t))throw Error(i(299));var s=!1,a="",c=kh;return r!=null&&(r.unstable_strictMode===!0&&(s=!0),r.identifierPrefix!==void 0&&(a=r.identifierPrefix),r.onRecoverableError!==void 0&&(c=r.onRecoverableError)),r=cu(t,1,!1,null,null,s,!1,a,c),t[fo]=r.current,Zi(t.nodeType===8?t.parentNode:t),new uu(r)},Or.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var r=t._reactInternals;if(r===void 0)throw typeof t.render=="function"?Error(i(188)):(t=Object.keys(t).join(","),Error(i(268,t)));return t=Xr(r),t=t===null?null:t.stateNode,t},Or.flushSync=function(t){return Rs(t)},Or.hydrate=function(t,r,s){if(!Vl(r))throw Error(i(200));return Gl(null,t,r,!0,s)},Or.hydrateRoot=function(t,r,s){if(!pu(t))throw Error(i(405));var a=s!=null&&s.hydratedSources||null,c=!1,d="",f=kh;if(s!=null&&(s.unstable_strictMode===!0&&(c=!0),s.identifierPrefix!==void 0&&(d=s.identifierPrefix),s.onRecoverableError!==void 0&&(f=s.onRecoverableError)),r=jh(r,null,t,1,s??null,c,!1,d,f),t[fo]=r.current,Zi(t),a)for(t=0;t<a.length;t++)s=a[t],c=s._getVersion,c=c(s._source),r.mutableSourceEagerHydrationData==null?r.mutableSourceEagerHydrationData=[s,c]:r.mutableSourceEagerHydrationData.push(s,c);return new Wl(r)},Or.render=function(t,r,s){if(!Vl(r))throw Error(i(200));return Gl(null,t,r,!1,s)},Or.unmountComponentAtNode=function(t){if(!Vl(t))throw Error(i(40));return t._reactRootContainer?(Rs(function(){Gl(null,null,t,!1,function(){t._reactRootContainer=null,t[fo]=null})}),!0):!1},Or.unstable_batchedUpdates=nu,Or.unstable_renderSubtreeIntoContainer=function(t,r,s,a){if(!Vl(s))throw Error(i(200));if(t==null||t._reactInternals===void 0)throw Error(i(38));return Gl(t,r,s,!1,a)},Or.version="18.3.1-next-f1338f8080-20240426",Or}var Mh;function Vx(){if(Mh)return mu.exports;Mh=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(o){console.error(o)}}return e(),mu.exports=Wx(),mu.exports}var zh;function Gx(){if(zh)return Kl;zh=1;var e=Vx();return Kl.createRoot=e.createRoot,Kl.hydrateRoot=e.hydrateRoot,Kl}var qx=Gx();const Kx="modulepreload",Yx=function(e){return"/"+e},Lh={},Ds=function(o,i,l){let u=Promise.resolve();if(i&&i.length>0){let m=function(V){return Promise.all(V.map(P=>Promise.resolve(P).then(z=>({status:"fulfilled",value:z}),z=>({status:"rejected",reason:z}))))};document.getElementsByTagName("link");const v=document.querySelector("meta[property=csp-nonce]"),S=(v==null?void 0:v.nonce)||(v==null?void 0:v.getAttribute("nonce"));u=m(i.map(V=>{if(V=Yx(V),V in Lh)return;Lh[V]=!0;const P=V.endsWith(".css"),z=P?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${V}"]${z}`))return;const X=document.createElement("link");if(X.rel=P?"stylesheet":Kx,P||(X.as="script"),X.crossOrigin="",X.href=V,S&&X.setAttribute("nonce",S),document.head.appendChild(X),P)return new Promise((me,J)=>{X.addEventListener("load",me),X.addEventListener("error",()=>J(new Error(`Unable to preload CSS for ${V}`)))})}))}function p(m){const v=new Event("vite:preloadError",{cancelable:!0});if(v.payload=m,window.dispatchEvent(v),!v.defaultPrevented)throw m}return u.then(m=>{for(const v of m||[])v.status==="rejected"&&p(v.reason);return o().catch(p)})};var St="-ms-",La="-moz-",ct="-webkit-",qm="comm",Tc="rule",mp="decl",Qx="@import",Xx="@namespace",Km="@keyframes",Jx="@layer",Ym=Math.abs,gp=String.fromCharCode,Qu=Object.assign;function Zx(e,o){return Qt(e,0)^45?(((o<<2^Qt(e,0))<<2^Qt(e,1))<<2^Qt(e,2))<<2^Qt(e,3):0}function Qm(e){return e.trim()}function No(e,o){return(e=o.exec(e))?e[0]:e}function Qe(e,o,i){return e.replace(o,i)}function cc(e,o,i){return e.indexOf(o,i)}function Qt(e,o){return e.charCodeAt(o)|0}function Fs(e,o,i){return e.slice(o,i)}function En(e){return e.length}function Xm(e){return e.length}function Ra(e,o){return o.push(e),e}function e0(e,o){return e.map(o).join("")}function Oh(e,o){return e.filter(function(i){return!No(i,o)})}var Pc=1,$i=1,Jm=0,pn=0,Ut=0,Ai="";function Mc(e,o,i,l,u,p,m,v){return{value:e,root:o,parent:i,type:l,props:u,children:p,line:Pc,column:$i,length:m,return:"",siblings:v}}function ns(e,o){return Qu(Mc("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},o)}function mi(e){for(;e.root;)e=ns(e.root,{children:[e]});Ra(e,e.siblings)}function t0(){return Ut}function r0(){return Ut=pn>0?Qt(Ai,--pn):0,$i--,Ut===10&&($i=1,Pc--),Ut}function In(){return Ut=pn<Jm?Qt(Ai,pn++):0,$i++,Ut===10&&($i=1,Pc++),Ut}function os(){return Qt(Ai,pn)}function dc(){return pn}function zc(e,o){return Fs(Ai,e,o)}function Ba(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function n0(e){return Pc=$i=1,Jm=En(Ai=e),pn=0,[]}function o0(e){return Ai="",e}function yu(e){return Qm(zc(pn-1,Xu(e===91?e+2:e===40?e+1:e)))}function s0(e){for(;(Ut=os())&&Ut<33;)In();return Ba(e)>2||Ba(Ut)>3?"":" "}function i0(e,o){for(;--o&&In()&&!(Ut<48||Ut>102||Ut>57&&Ut<65||Ut>70&&Ut<97););return zc(e,dc()+(o<6&&os()==32&&In()==32))}function Xu(e){for(;In();)switch(Ut){case e:return pn;case 34:case 39:e!==34&&e!==39&&Xu(Ut);break;case 40:e===41&&Xu(e);break;case 92:In();break}return pn}function a0(e,o){for(;In()&&e+Ut!==57;)if(e+Ut===84&&os()===47)break;return"/*"+zc(o,pn-1)+"*"+gp(e===47?e:In())}function l0(e){for(;!Ba(os());)In();return zc(e,pn)}function c0(e){return o0(uc("",null,null,null,[""],e=n0(e),0,[0],e))}function uc(e,o,i,l,u,p,m,v,S){for(var V=0,P=0,z=m,X=0,me=0,J=0,Z=1,L=1,K=1,k=0,$="",q=u,G=p,ge=l,te=$;L;)switch(J=k,k=In()){case 40:if(J!=108&&Qt(te,z-1)==58){cc(te+=Qe(yu(k),"&","&\f"),"&\f",Ym(V?v[V-1]:0))!=-1&&(K=-1);break}case 34:case 39:case 91:te+=yu(k);break;case 9:case 10:case 13:case 32:te+=s0(J);break;case 92:te+=i0(dc()-1,7);continue;case 47:switch(os()){case 42:case 47:Ra(d0(a0(In(),dc()),o,i,S),S),(Ba(J||1)==5||Ba(os()||1)==5)&&En(te)&&Fs(te,-1,void 0)!==" "&&(te+=" ");break;default:te+="/"}break;case 123*Z:v[V++]=En(te)*K;case 125*Z:case 59:case 0:switch(k){case 0:case 125:L=0;case 59+P:K==-1&&(te=Qe(te,/\f/g,"")),me>0&&(En(te)-z||Z===0&&J===47)&&Ra(me>32?Dh(te+";",l,i,z-1,S):Dh(Qe(te," ","")+";",l,i,z-2,S),S);break;case 59:te+=";";default:if(Ra(ge=Fh(te,o,i,V,P,u,v,$,q=[],G=[],z,p),p),k===123)if(P===0)uc(te,o,ge,ge,q,p,z,v,G);else{switch(X){case 99:if(Qt(te,3)===110)break;case 108:if(Qt(te,2)===97)break;default:P=0;case 100:case 109:case 115:}P?uc(e,ge,ge,l&&Ra(Fh(e,ge,ge,0,0,u,v,$,u,q=[],z,G),G),u,G,z,v,l?q:G):uc(te,ge,ge,ge,[""],G,0,v,G)}}V=P=me=0,Z=K=1,$=te="",z=m;break;case 58:z=1+En(te),me=J;default:if(Z<1){if(k==123)--Z;else if(k==125&&Z++==0&&r0()==125)continue}switch(te+=gp(k),k*Z){case 38:K=P>0?1:(te+="\f",-1);break;case 44:v[V++]=(En(te)-1)*K,K=1;break;case 64:os()===45&&(te+=yu(In())),X=os(),P=z=En($=te+=l0(dc())),k++;break;case 45:J===45&&En(te)==2&&(Z=0)}}return p}function Fh(e,o,i,l,u,p,m,v,S,V,P,z){for(var X=u-1,me=u===0?p:[""],J=Xm(me),Z=0,L=0,K=0;Z<l;++Z)for(var k=0,$=Fs(e,X+1,X=Ym(L=m[Z])),q=e;k<J;++k)(q=Qm(L>0?me[k]+" "+$:Qe($,/&\f/g,me[k])))&&(S[K++]=q);return Mc(e,o,i,u===0?Tc:v,S,V,P,z)}function d0(e,o,i,l){return Mc(e,o,i,qm,gp(t0()),Fs(e,2,-2),0,l)}function Dh(e,o,i,l,u){return Mc(e,o,i,mp,Fs(e,0,l),Fs(e,l+1,-1),l,u)}function Zm(e,o,i){switch(Zx(e,o)){case 5103:return ct+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return ct+e+e;case 4855:return ct+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return La+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return ct+e+La+e+St+e+e;case 5936:switch(Qt(e,o+11)){case 114:return ct+e+St+Qe(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return ct+e+St+Qe(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return ct+e+St+Qe(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return ct+e+St+e+e;case 6165:return ct+e+St+"flex-"+e+e;case 5187:return ct+e+Qe(e,/(\w+).+(:[^]+)/,ct+"box-$1$2"+St+"flex-$1$2")+e;case 5443:return ct+e+St+"flex-item-"+Qe(e,/flex-|-self/g,"")+(No(e,/flex-|baseline/)?"":St+"grid-row-"+Qe(e,/flex-|-self/g,""))+e;case 4675:return ct+e+St+"flex-line-pack"+Qe(e,/align-content|flex-|-self/g,"")+e;case 5548:return ct+e+St+Qe(e,"shrink","negative")+e;case 5292:return ct+e+St+Qe(e,"basis","preferred-size")+e;case 6060:return ct+"box-"+Qe(e,"-grow","")+ct+e+St+Qe(e,"grow","positive")+e;case 4554:return ct+Qe(e,/([^-])(transform)/g,"$1"+ct+"$2")+e;case 6187:return Qe(Qe(Qe(e,/(zoom-|grab)/,ct+"$1"),/(image-set)/,ct+"$1"),e,"")+e;case 5495:case 3959:return Qe(e,/(image-set\([^]*)/,ct+"$1$`$1");case 4968:return Qe(Qe(e,/(.+:)(flex-)?(.*)/,ct+"box-pack:$3"+St+"flex-pack:$3"),/space-between/,"justify")+ct+e+e;case 4200:if(!No(e,/flex-|baseline/))return St+"grid-column-align"+Fs(e,o)+e;break;case 2592:case 3360:return St+Qe(e,"template-","")+e;case 4384:case 3616:return i&&i.some(function(l,u){return o=u,No(l.props,/grid-\w+-end/)})?~cc(e+(i=i[o].value),"span",0)?e:St+Qe(e,"-start","")+e+St+"grid-row-span:"+(~cc(i,"span",0)?No(i,/\d+/):+No(i,/\d+/)-+No(e,/\d+/))+";":St+Qe(e,"-start","")+e;case 4896:case 4128:return i&&i.some(function(l){return No(l.props,/grid-\w+-start/)})?e:St+Qe(Qe(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return Qe(e,/(.+)-inline(.+)/,ct+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(En(e)-1-o>6)switch(Qt(e,o+1)){case 109:if(Qt(e,o+4)!==45)break;case 102:return Qe(e,/(.+:)(.+)-([^]+)/,"$1"+ct+"$2-$3$1"+La+(Qt(e,o+3)==108?"$3":"$2-$3"))+e;case 115:return~cc(e,"stretch",0)?Zm(Qe(e,"stretch","fill-available"),o,i)+e:e}break;case 5152:case 5920:return Qe(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(l,u,p,m,v,S,V){return St+u+":"+p+V+(m?St+u+"-span:"+(v?S:+S-+p)+V:"")+e});case 4949:if(Qt(e,o+6)===121)return Qe(e,":",":"+ct)+e;break;case 6444:switch(Qt(e,Qt(e,14)===45?18:11)){case 120:return Qe(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+ct+(Qt(e,14)===45?"inline-":"")+"box$3$1"+ct+"$2$3$1"+St+"$2box$3")+e;case 100:return Qe(e,":",":"+St)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Qe(e,"scroll-","scroll-snap-")+e}return e}function Nc(e,o){for(var i="",l=0;l<e.length;l++)i+=o(e[l],l,e,o)||"";return i}function u0(e,o,i,l){switch(e.type){case Jx:if(e.children.length)break;case Qx:case Xx:case mp:return e.return=e.return||e.value;case qm:return"";case Km:return e.return=e.value+"{"+Nc(e.children,l)+"}";case Tc:if(!En(e.value=e.props.join(",")))return""}return En(i=Nc(e.children,l))?e.return=e.value+"{"+i+"}":""}function p0(e){var o=Xm(e);return function(i,l,u,p){for(var m="",v=0;v<o;v++)m+=e[v](i,l,u,p)||"";return m}}function f0(e){return function(o){o.root||(o=o.return)&&e(o)}}function h0(e,o,i,l){if(e.length>-1&&!e.return)switch(e.type){case mp:e.return=Zm(e.value,e.length,i);return;case Km:return Nc([ns(e,{value:Qe(e.value,"@","@"+ct)})],l);case Tc:if(e.length)return e0(i=e.props,function(u){switch(No(u,l=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":mi(ns(e,{props:[Qe(u,/:(read-\w+)/,":"+La+"$1")]})),mi(ns(e,{props:[u]})),Qu(e,{props:Oh(i,l)});break;case"::placeholder":mi(ns(e,{props:[Qe(u,/:(plac\w+)/,":"+ct+"input-$1")]})),mi(ns(e,{props:[Qe(u,/:(plac\w+)/,":"+La+"$1")]})),mi(ns(e,{props:[Qe(u,/:(plac\w+)/,St+"input-$1")]})),mi(ns(e,{props:[u]})),Qu(e,{props:Oh(i,l)});break}return""})}}var ki={};function _o(e,...o){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${o.length>0?` Args: ${o.join(", ")}`:""}`)}var bu,vu;const Ri=typeof process<"u"&&ki!==void 0&&(ki.REACT_APP_SC_ATTR||ki.SC_ATTR)||"data-styled",eg="active",tg="data-styled-version",Lc="6.6.0",xp=`/*!sc*/
`,Oa=typeof window<"u"&&typeof document<"u";if(!Xt.createContext)throw _o(19);function Bh(e){if(typeof process<"u"&&ki!==void 0){const o=ki[e];if(o!==void 0&&o!=="")return o!=="false"}}const m0=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(vu=(bu=Bh("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&bu!==void 0?bu:Bh("SC_DISABLE_SPEEDY"))!==null&&vu!==void 0?vu:typeof process<"u"&&ki!==void 0&&!1),rg="sc-keyframes-",g0={};let pc=new Map,kc=new Map,fc=1;const Ia=e=>{if(pc.has(e))return pc.get(e);for(;kc.has(fc);)fc++;const o=fc++;return pc.set(e,o),kc.set(o,e),o},x0=e=>kc.get(e),y0=(e,o)=>{fc=o+1,pc.set(e,o),kc.set(o,e)},yp=Object.freeze([]),Ii=Object.freeze({});function ng(e,o,i=Ii){return e.theme!==i.theme&&e.theme||o||i.theme}const b0=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,v0=/(^-|-$)/g;function og(e){return e.replace(b0,"-").replace(v0,"")}const w0=/(a)(d)/gi,Hh=e=>String.fromCharCode(e+(e>25?39:97));function bp(e){let o,i="";for(o=Math.abs(e);o>52;o=o/52|0)i=Hh(o%52)+i;return(Hh(o%52)+i).replace(w0,"$1-$2")}const Ju=5381,Ls=(e,o)=>{let i=o.length;for(;i;)e=33*e^o.charCodeAt(--i);return e},sg=e=>Ls(Ju,e);function vp(e){return bp(sg(e)>>>0)}function S0(e){return e.displayName||e.name||"Component"}function Zu(e){return typeof e=="string"&&!0}function j0(e){return Zu(e)?`styled.${e}`:`Styled(${S0(e)})`}const ig=Symbol.for("react.memo"),N0=Symbol.for("react.forward_ref"),k0={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},_0={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},ag={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},E0={[N0]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[ig]:ag};function Uh(e){return("type"in(o=e)&&o.type.$$typeof)===ig?ag:"$$typeof"in e?E0[e.$$typeof]:k0;var o}const C0=Object.defineProperty,$0=Object.getOwnPropertyNames,R0=Object.getOwnPropertySymbols,I0=Object.getOwnPropertyDescriptor,A0=Object.getPrototypeOf,T0=Object.prototype;function lg(e,o,i){if(typeof o!="string"){const l=A0(o);l&&l!==T0&&lg(e,l,i);const u=$0(o).concat(R0(o)),p=Uh(e),m=Uh(o);for(let v=0;v<u.length;++v){const S=u[v];if(!(S in _0||i&&i[S]||m&&S in m||p&&S in p)){const V=I0(o,S);try{C0(e,S,V)}catch{}}}}return e}function Ti(e){return typeof e=="function"}const P0=Symbol.for("react.forward_ref");function wp(e){return e!=null&&(typeof e=="object"||typeof e=="function")&&e.$$typeof===P0&&"styledComponentId"in e}function Aa(e,o){return e&&o?e+" "+o:e||o||""}function _c(e,o){return e.join("")}function Ha(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function ep(e,o,i=!1){if(!i&&!Ha(e)&&!Array.isArray(e))return o;if(Array.isArray(o))for(let l=0;l<o.length;l++)e[l]=ep(e[l],o[l]);else if(Ha(o))for(const l in o)e[l]=ep(e[l],o[l]);return e}function Sp(e,o){Object.defineProperty(e,"toString",{value:o})}const M0=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let o=this._cIndex;if(e>this._cGroup)for(let i=this._cGroup;i<e;i++)o+=this.groupSizes[i];else for(let i=this._cGroup-1;i>=e;i--)o-=this.groupSizes[i];return this._cGroup=e,this._cIndex=o,o}insertRules(e,o){if(e>=this.groupSizes.length){const u=this.groupSizes,p=u.length;let m=p;for(;e>=m;)if(m<<=1,m<0)throw _o(16,`${e}`);this.groupSizes=new Uint32Array(m),this.groupSizes.set(u),this.length=m;for(let v=p;v<m;v++)this.groupSizes[v]=0}let i=this.indexOfGroup(e+1),l=0;for(let u=0,p=o.length;u<p;u++)this.tag.insertRule(i,o[u])&&(this.groupSizes[e]++,i++,l++);l>0&&this._cGroup>e&&(this._cIndex+=l)}clearGroup(e){if(e<this.length){const o=this.groupSizes[e],i=this.indexOfGroup(e),l=i+o;this.groupSizes[e]=0;for(let u=i;u<l;u++)this.tag.deleteRule(i);o>0&&this._cGroup>e&&(this._cIndex-=o)}}getGroup(e){let o="";if(e>=this.length||this.groupSizes[e]===0)return o;const i=this.groupSizes[e],l=this.indexOfGroup(e),u=l+i;for(let p=l;p<u;p++)o+=this.tag.getRule(p)+xp;return o}},z0=`style[${Ri}][${tg}="${Lc}"]`,L0=new RegExp(`^${Ri}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),Wh=e=>typeof ShadowRoot<"u"&&e instanceof ShadowRoot||"host"in e&&e.nodeType===11,tp=e=>{if(!e)return document;if(Wh(e))return e;if("getRootNode"in e){const o=e.getRootNode();if(Wh(o))return o}return document},O0=(e,o,i)=>{const l=i.split(",");let u;for(let p=0,m=l.length;p<m;p++)(u=l[p])&&e.registerName(o,u)},F0=(e,o)=>{var i;const l=((i=o.textContent)!==null&&i!==void 0?i:"").split(xp),u=[];for(let p=0,m=l.length;p<m;p++){const v=l[p].trim();if(!v)continue;const S=v.match(L0);if(S){const V=0|parseInt(S[1],10),P=S[2];V!==0&&(y0(P,V),O0(e,P,S[3]),e.getTag().insertRules(V,u)),u.length=0}else u.push(v)}},wu=e=>{const i=tp(e.options.target).querySelectorAll(z0);for(let l=0,u=i.length;l<u;l++){const p=i[l];p&&p.getAttribute(Ri)!==eg&&(F0(e,p),p.parentNode&&p.parentNode.removeChild(p))}};let ya=!1;function D0(){if(ya!==!1)return ya;if(typeof document<"u"){const e=document.head.querySelector('meta[property="csp-nonce"]');if(e)return ya=e.nonce||e.getAttribute("content")||void 0;const o=document.head.querySelector('meta[name="sc-nonce"]');if(o)return ya=o.getAttribute("content")||void 0}return ya=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const cg=(e,o)=>{if(typeof document>"u")throw _o(20);const i=document.head,l=e||i,u=document.createElement("style"),p=(S=>{const V=Array.from(S.querySelectorAll(`style[${Ri}]`));return V[V.length-1]})(l),m=p!==void 0?p.nextSibling:null;u.setAttribute(Ri,eg),u.setAttribute(tg,Lc);const v=o||D0();return v&&u.setAttribute("nonce",v),l.insertBefore(u,m),u},B0=class{constructor(e,o){this.element=cg(e,o),this.element.appendChild(document.createTextNode("")),this.sheet=(i=>{var l;if(i.sheet)return i.sheet;const u=(l=i.getRootNode().styleSheets)!==null&&l!==void 0?l:document.styleSheets;for(let p=0,m=u.length;p<m;p++){const v=u[p];if(v.ownerNode===i)return v}throw _o(17)})(this.element),this.length=0}insertRule(e,o){try{return this.sheet.insertRule(o,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){const o=this.sheet.cssRules[e];return o&&o.cssText?o.cssText:""}},H0=class{constructor(e,o){this.element=cg(e,o),this.nodes=this.element.childNodes,this.length=0}insertRule(e,o){if(e<=this.length&&e>=0){const i=document.createTextNode(o);return this.element.insertBefore(i,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:""}};let Vh=Oa;const U0={isServer:!Oa,useCSSOMInjection:!m0};class Wa{static registerId(o){return Ia(o)}constructor(o=Ii,i={},l){this.options=Object.assign(Object.assign({},U0),o),this.gs=i,this.keyframeIds=new Set,this.names=new Map(l),this.server=!!o.isServer,!this.server&&Oa&&Vh&&(Vh=!1,wu(this)),Sp(this,()=>(u=>{const p=u.getTag(),{length:m}=p;let v="";for(let S=0;S<m;S++){const V=x0(S);if(V===void 0)continue;const P=u.names.get(V);if(P===void 0||!P.size)continue;const z=p.getGroup(S);if(z.length===0)continue;const X=Ri+".g"+S+'[id="'+V+'"]';let me="";for(const J of P)J.length>0&&(me+=J+",");v+=z+X+'{content:"'+me+'"}'+xp}return v})(this))}rehydrate(){!this.server&&Oa&&wu(this)}reconstructWithOptions(o,i=!0){const l=new Wa(Object.assign(Object.assign({},this.options),o),this.gs,i&&this.names||void 0);return l.keyframeIds=new Set(this.keyframeIds),!this.server&&Oa&&o.target!==this.options.target&&tp(this.options.target)!==tp(o.target)&&wu(l),l}allocateGSInstance(o){return this.gs[o]=(this.gs[o]||0)+1}getTag(){return this.tag||(this.tag=(o=(({useCSSOMInjection:i,target:l,nonce:u})=>i?new B0(l,u):new H0(l,u))(this.options),new M0(o)));var o}hasNameForId(o,i){var l,u;return(u=(l=this.names.get(o))===null||l===void 0?void 0:l.has(i))!==null&&u!==void 0&&u}registerName(o,i){Ia(o),o.startsWith(rg)&&this.keyframeIds.add(o);const l=this.names.get(o);l?l.add(i):this.names.set(o,new Set([i]))}insertRules(o,i,l){this.registerName(o,i),this.getTag().insertRules(Ia(o),l)}clearNames(o){this.names.has(o)&&this.names.get(o).clear()}clearRules(o){this.getTag().clearGroup(Ia(o)),this.clearNames(o)}clearTag(){this.tag=void 0}}const dg=new WeakSet,W0={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function V0(e,o){return o==null||typeof o=="boolean"||o===""?"":typeof o!="number"||o===0||e in W0||e.startsWith("--")?String(o).trim():o+"px"}const zs=47;function Gh(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let o="";for(let i=0;i<e.length;i++){const l=e.charCodeAt(i);o+=l>=65&&l<=90?"-"+String.fromCharCode(l+32):e[i]}return o.startsWith("ms-")?"-"+o:o}const ug=Symbol.for("sc-keyframes");function G0(e){return typeof e=="object"&&e!==null&&ug in e}function pg(e){return Ti(e)&&!(e.prototype&&e.prototype.isReactComponent)}const fg=e=>e==null||e===!1||e==="",q0=Symbol.for("react.client.reference");function qh(e){return e.$$typeof===q0}function hg(e,o){for(const i in e){const l=e[i];e.hasOwnProperty(i)&&!fg(l)&&(Array.isArray(l)&&dg.has(l)||Ti(l)?o.push(Gh(i)+":",l,";"):Ha(l)?(o.push(i+" {"),hg(l,o),o.push("}")):o.push(Gh(i)+": "+V0(i,l)+";"))}}function ss(e,o,i,l,u=[]){if(fg(e))return u;const p=typeof e;if(p==="string")return u.push(e),u;if(p==="function"){if(qh(e))return u;if(pg(e)&&o){const m=e(o);return ss(m,o,i,l,u)}return u.push(e),u}if(Array.isArray(e)){for(let m=0;m<e.length;m++)ss(e[m],o,i,l,u);return u}return wp(e)?(u.push(`.${e.styledComponentId}`),u):G0(e)?(i?(e.inject(i,l),u.push(e.getName(l))):u.push(e),u):qh(e)?u:Ha(e)?e.toString!==Object.prototype.toString?(u.push(e.toString()),u):(hg(e,u),u):(u.push(e.toString()),u)}const K0=sg(Lc);class Y0{constructor(o,i,l){this.rules=o,this.componentId=i,this.baseHash=Ls(K0,i),this.baseStyle=l,Wa.registerId(i)}generateAndInjectStyles(o,i,l){let u=this.baseStyle?this.baseStyle.generateAndInjectStyles(o,i,l):"";{let p="";for(let m=0;m<this.rules.length;m++){const v=this.rules[m];if(typeof v=="string")p+=v;else if(v)if(pg(v)){const S=v(o);typeof S=="string"?p+=S:S!=null&&S!==!1&&(p+=_c(ss(S,o,i,l)))}else p+=_c(ss(v,o,i,l))}if(p){this.dynamicNameCache||(this.dynamicNameCache=new Map);const m=l.hash?l.hash+p:p;let v=this.dynamicNameCache.get(m);if(!v){if(v=bp(Ls(Ls(this.baseHash,l.hash),p)>>>0),this.dynamicNameCache.size>=200){const S=this.dynamicNameCache.keys().next().value;S!==void 0&&this.dynamicNameCache.delete(S)}this.dynamicNameCache.set(m,v)}if(!i.hasNameForId(this.componentId,v)){const S=l(p,"."+v,void 0,this.componentId);i.insertRules(this.componentId,v,S)}u=Aa(u,v)}}return u}}const Q0=/&/g;function mg(e,o){let i=0;for(;--o>=0&&e.charCodeAt(o)===92;)i++;return!(1&~i)}function Su(e){const o=e.length;let i="",l=0,u=0,p=0,m=!1,v=!1;for(let S=0;S<o;S++){const V=e.charCodeAt(S);if(p!==0||m||V!==zs||e.charCodeAt(S+1)!==42)if(m)V===42&&e.charCodeAt(S+1)===zs&&(m=!1,S++);else if(V!==34&&V!==39||mg(e,S)){if(p===0)if(V===123)u++;else if(V===125){if(u--,u<0){v=!0;let P=S+1;for(;P<o;){const z=e.charCodeAt(P);if(z===59||z===10)break;P++}P<o&&e.charCodeAt(P)===59&&P++,u=0,S=P-1,l=P;continue}u===0&&(i+=e.substring(l,S+1),l=S+1)}else V===59&&u===0&&(i+=e.substring(l,S+1),l=S+1)}else p===0?p=V:p===V&&(p=0);else m=!0,S++}return v||u!==0||p!==0?(l<o&&u===0&&p===0&&(i+=e.substring(l)),i):e}function gg(e,o){const i=o+" ",l=","+i;for(let u=0;u<e.length;u++){const p=e[u];if(p.type==="rule"){p.value=(i+p.value).replaceAll(",",l);const m=p.props,v=[];for(let S=0;S<m.length;S++)v[S]=i+m[S];p.props=v}Array.isArray(p.children)&&p.type!=="@keyframes"&&gg(p.children,o)}return e}function X0({options:e=Ii,plugins:o=yp}=Ii){let i,l,u;const p=(X,me,J)=>J.startsWith(l)&&J.endsWith(l)&&J.replaceAll(l,"").length>0?`.${i}`:X,m=o.slice();m.push(X=>{X.type===Tc&&X.value.includes("&")&&(u||(u=new RegExp(`\\${l}\\b`,"g")),X.props[0]=X.props[0].replace(Q0,l).replace(u,p))}),e.prefix&&m.push(h0),m.push(u0);let v=[];const S=p0(m.concat(f0(X=>v.push(X)))),V=(X,me="",J="",Z="&")=>{i=Z,l=me,u=void 0;const L=(function(k){const $=k.indexOf("//")!==-1,q=k.indexOf("}")!==-1;if(!$&&!q)return k;if(!$)return Su(k);const G=k.length;let ge="",te=0,ye=0,A=0,We=0,ve=0,Le=!1;for(;ye<G;){const ae=k.charCodeAt(ye);if(ae!==34&&ae!==39||mg(k,ye))if(A===0)if(ae===zs&&ye+1<G&&k.charCodeAt(ye+1)===42){for(ye+=2;ye+1<G&&(k.charCodeAt(ye)!==42||k.charCodeAt(ye+1)!==zs);)ye++;ye+=2}else if(ae!==40)if(ae!==41)if(We>0)ye++;else if(ae===42&&ye+1<G&&k.charCodeAt(ye+1)===zs)ge+=k.substring(te,ye),ye+=2,te=ye,Le=!0;else if(ae===zs&&ye+1<G&&k.charCodeAt(ye+1)===zs){for(ge+=k.substring(te,ye);ye<G&&k.charCodeAt(ye)!==10;)ye++;te=ye,Le=!0}else ae===123?ve++:ae===125&&ve--,ye++;else We>0&&We--,ye++;else We++,ye++;else ye++;else A===0?A=ae:A===ae&&(A=0),ye++}return Le?(te<G&&(ge+=k.substring(te)),ve===0?ge:Su(ge)):ve===0?k:Su(k)})(X);let K=c0(J||me?J+" "+me+" { "+L+" }":L);return e.namespace&&(K=gg(K,e.namespace)),v=[],Nc(K,S),v},P=e;let z=Ju;for(let X=0;X<o.length;X++)o[X].name||_o(15),z=Ls(z,o[X].name);return P!=null&&P.namespace&&(z=Ls(z,P.namespace)),P!=null&&P.prefix&&(z=Ls(z,"p")),V.hash=z!==Ju?z.toString():"",V}const J0=new Wa,rp=X0(),xg=Xt.createContext({shouldForwardProp:void 0,styleSheet:J0,stylis:rp,stylisPlugins:void 0});xg.Consumer;function yg(){return Xt.useContext(xg)}const Ua=Xt.createContext(void 0);Ua.Consumer;function hc(e){const o=Xt.useContext(Ua),i=Xt.useMemo(()=>(function(l,u){if(!l)throw _o(14);if(Ti(l))return l(u);if(Array.isArray(l)||typeof l!="object")throw _o(8);return u?Object.assign(Object.assign({},u),l):l})(e.theme,o),[e.theme,o]);return e.children?Xt.createElement(Ua.Provider,{value:i},e.children):null}const ju={};function Z0(e,o){const i=typeof e!="string"?"sc":og(e);ju[i]=(ju[i]||0)+1;const l=i+"-"+vp(Lc+i+ju[i]);return o?o+"-"+l:l}function ey(e,o,i){const l=wp(e),u=e,p=!Zu(e),{attrs:m=yp,componentId:v=Z0(o.displayName,o.parentComponentId),displayName:S=j0(e)}=o,V=o.displayName&&o.componentId?og(o.displayName)+"-"+o.componentId:o.componentId||v,P=l&&u.attrs?u.attrs.concat(m).filter(Boolean):m;let{shouldForwardProp:z}=o;if(l&&u.shouldForwardProp){const Z=u.shouldForwardProp;if(o.shouldForwardProp){const L=o.shouldForwardProp;z=(K,k)=>Z(K,k)&&L(K,k)}else z=Z}const X=new Y0(i,V,l?u.componentStyle:void 0);function me(Z,L){return(function(K,k,$){const{attrs:q,componentStyle:G,defaultProps:ge,foldedComponentIds:te,styledComponentId:ye,target:A}=K,We=Xt.useContext(Ua),ve=yg(),Le=K.shouldForwardProp||ve.shouldForwardProp,ae=ng(k,We,ge)||Ii,[Oe,it]=(function(g,H,ue){const pe=Object.assign(Object.assign({},H),{className:void 0,theme:ue});let je=null;const Pe=g.length>1;for(let le=0;le<g.length;le++){const xe=g[le],He=Ti(xe)?xe(Pe?Object.assign({},pe):pe):xe;for(const Fe in He)Fe==="className"?pe.className=Aa(pe.className,He[Fe]):Fe==="style"?pe.style=Object.assign(Object.assign({},pe.style),He[Fe]):He[Fe]===void 0?Fe in pe&&(pe[Fe]!==void 0&&(je||(je=[])).push(Fe),pe[Fe]=void 0):pe[Fe]=He[Fe]}return"className"in H&&typeof H.className=="string"&&(pe.className=Aa(pe.className,H.className)),[pe,je]})(q,k,ae),F=G.generateAndInjectStyles(Oe,ve.styleSheet,ve.stylis),Te=Oe.as||A,T=Zu(Te),W=(function(g,H,ue,pe,je,Pe){const le={};for(const xe in g)xe[0]==="$"||xe==="as"||xe==="theme"&&g.theme===ue||(xe==="forwardedAs"?g.forwardedAs!==void 0&&(le.as=g.forwardedAs):g[xe]===void 0?xe==="className"||je||Pe!==null&&Pe.indexOf(xe)!==-1||pe&&!pe(xe,H)||(le[xe]=void 0):pe&&!pe(xe,H)||(le[xe]=g[xe]));return le})(Oe,Te,ae,Le,T,it);let R=Aa(te,ye);return F&&(R+=" "+F),Oe.className&&(R+=" "+Oe.className),W[T&&Te.includes("-")?"class":"className"]=R,$&&(W.ref=$),y.createElement(Te,W)})(J,Z,L)}me.displayName=S;let J=Xt.forwardRef(me);return J.attrs=P,J.componentStyle=X,J.displayName=S,J.shouldForwardProp=z,J.foldedComponentIds=l?Aa(u.foldedComponentIds,u.styledComponentId):"",J.styledComponentId=V,J.target=l?u.target:e,Object.defineProperty(J,"defaultProps",{get(){return this._foldedDefaultProps},set(Z){this._foldedDefaultProps=l?(function(L,...K){for(const k of K)ep(L,k,!0);return L})({},u.defaultProps,Z):Z}}),Sp(J,()=>`.${J.styledComponentId}`),p&&lg(J,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),J}var ty=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function Kh(e,o){const i=[e[0]];for(let l=0,u=o.length;l<u;l+=1)i.push(o[l],e[l+1]);return i}const Yh=e=>(dg.add(e),e);function jp(e,...o){if(Ti(e)||Ha(e))return Yh(ss(Kh(yp,[e,...o])));const i=e;return o.length===0&&i.length===1&&typeof i[0]=="string"?ss(i):Yh(ss(Kh(i,o)))}function np(e,o,i=Ii){if(!o)throw _o(1,o);const l=(u,...p)=>e(o,i,jp(u,...p));return l.attrs=u=>np(e,o,Object.assign(Object.assign({},i),{attrs:Array.prototype.concat(i.attrs,u).filter(Boolean)})),l.withConfig=u=>np(e,o,Object.assign(Object.assign({},i),u)),l}const bg=e=>np(ey,e),N=bg;ty.forEach(e=>{N[e]=bg(e)});class ry{constructor(o,i){this.instanceRules=new Map,this.rules=o,this.componentId=i,this.isStatic=(function(l){for(let u=0;u<l.length;u+=1){const p=l[u];if(Ti(p)&&!wp(p))return!1}return!0})(o),Wa.registerId(this.componentId)}removeStyles(o,i){this.instanceRules.delete(o),this.rebuildGroup(i)}renderStyles(o,i,l,u){const p=this.componentId;if(this.isStatic){if(l.hasNameForId(p,p+o))this.instanceRules.has(o)||this.computeRules(o,i,l,u);else{const v=this.computeRules(o,i,l,u);l.insertRules(p,v.name,v.rules)}return}const m=this.instanceRules.get(o);if(this.computeRules(o,i,l,u),!l.server&&m){const v=m.rules,S=this.instanceRules.get(o).rules;if(v.length===S.length){let V=!0;for(let P=0;P<v.length;P++)if(v[P]!==S[P]){V=!1;break}if(V)return}}this.rebuildGroup(l)}computeRules(o,i,l,u){const p=_c(ss(this.rules,i,l,u)),m={name:this.componentId+o,rules:u(p,"")};return this.instanceRules.set(o,m),m}rebuildGroup(o){const i=this.componentId;o.clearRules(i);for(const l of this.instanceRules.values())o.insertRules(i,l.name,l.rules)}}function ny(e,...o){const i=jp(e,...o),l=`sc-global-${vp(JSON.stringify(i))}`,u=new ry(i,l),p=v=>{const S=yg(),V=Xt.useContext(Ua);let P;{const z=Xt.useRef(null);z.current===null&&(z.current=S.styleSheet.allocateGSInstance(l)),P=z.current}S.styleSheet.server&&m(P,v,S.styleSheet,V,S.stylis);{const z=u.isStatic?[P,S.styleSheet,u]:[P,v,S.styleSheet,V,S.stylis,u],X=Xt.useRef(u);Xt.useLayoutEffect(()=>{S.styleSheet.server||(X.current!==u&&(S.styleSheet.clearRules(l),X.current=u),m(P,v,S.styleSheet,V,S.stylis))},z),Xt.useLayoutEffect(()=>()=>{S.styleSheet.server||u.removeStyles(P,S.styleSheet)},[P,S.styleSheet,u])}return S.styleSheet.server&&u.instanceRules.delete(P),null};function m(v,S,V,P,z){if(u.isStatic)u.renderStyles(v,g0,V,z);else{const X=Object.assign(Object.assign({},S),{theme:ng(S,P,p.defaultProps)});u.renderStyles(v,X,V,z)}}return Xt.memo(p)}var vg;class oy{constructor(o,i){this[vg]=!0,this.inject=(l,u=rp)=>{const p=this.getName(u);if(!l.hasNameForId(this.id,p)){const m=u(this.rules,p,"@keyframes");l.insertRules(this.id,p,m)}},this.name=o,this.id=rg+o,this.rules=i,Ia(this.id),Sp(this,()=>{throw _o(12,String(this.name))})}getName(o=rp){return o.hash?this.name+bp(+o.hash>>>0):this.name}}function Bs(e,...o){const i=_c(jp(e,...o)),l=vp(i);return new oy(l,i)}vg=ug;const de={colors:{bgCanvas:"#F4F5F2",bgSurface:"#FFFFFF",bgSurfaceSubtle:"#F6F7F4",bgSurfaceHover:"#EEF1EC",bgElevated:"#FFFFFF",bgGlassHeavy:"rgba(255, 255, 255, 0.96)",borderSubtle:"rgba(30, 36, 32, 0.09)",borderStrong:"rgba(30, 36, 32, 0.18)",textPrimary:"#1E2420",textSecondary:"#5B655F",textMuted:"#7B857F",brandPrimary:"#2D6A4F",brandPrimaryHover:"#23533D",brandPrimaryLight:"#52796B",brandPrimarySubtle:"rgba(45, 106, 79, 0.09)",accentMuted:"#3E5C52",status:{NORMAL:"#2D6A4F",WARNING:"#B45309",CRITICAL:"#C81E1E",OFFLINE:"#64748B"},statusBg:{NORMAL:"rgba(45, 106, 79, 0.10)",WARNING:"rgba(180, 83, 9, 0.10)",CRITICAL:"rgba(200, 30, 30, 0.09)",OFFLINE:"rgba(100, 116, 139, 0.11)"}},radius:{sm:"6px",md:"10px",lg:"12px",pill:"999px"},motion:{ease:"cubic-bezier(0.2, 0.8, 0.2, 1)",fast:"150ms",press:"90ms",panel:"200ms"},shadows:{sm:"0 1px 2px rgba(30, 36, 32, 0.04)",md:"0 6px 20px rgba(30, 36, 32, 0.07)",lg:"0 18px 44px rgba(30, 36, 32, 0.12)"},fonts:{sans:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",display:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",mono:"'JetBrains Mono', 'Consolas', monospace"}},sy={LOW:"Baixo",MEDIUM:"Médio",HIGH:"Alto"};function Np(e,o="2.3.0"){if(!e||typeof e!="string")return!1;const i=p=>{const m=String(p).match(/(\d+)\.(\d+)(?:\.(\d+))?/);return m?[Number(m[1]),Number(m[2]),Number(m[3]||0)]:null},l=i(e),u=i(o);if(!l||!u)return!1;for(let p=0;p<3;p+=1){if(l[p]<u[p])return!0;if(l[p]>u[p])return!1}return!1}const iy=/Ã[\u0080-\u00BF]|Â[\u0080-\u00BF]/;function ce(e){if(!e||typeof e!="string")return e||"";if(!iy.test(e))return e;try{const o=new Uint8Array(e.length);for(let l=0;l<e.length;l++){const u=e.charCodeAt(l);if(u>255)return e;o[l]=u&255}const i=new TextDecoder("utf-8",{fatal:!1}).decode(o);if(!i.includes("�"))return i}catch{}return e.replace(/Ã“/g,"Ó").replace(/Ã§/g,"ç").replace(/Ã£/g,"ã").replace(/Ã¡/g,"á").replace(/Ã©/g,"é").replace(/Ã­/g,"í").replace(/Ã³/g,"ó").replace(/Ãº/g,"ú").replace(/Ã¢/g,"â").replace(/Ãª/g,"ê").replace(/Ã´/g,"ô").replace(/Ã‡/g,"Ç").replace(/Ãƒ/g,"Ã")}const Qh="pulso_rmm_chunk_reload_at",ay=15e3;function op(e){if(!e)return!1;const o=String((e==null?void 0:e.message)||e||"");return String((e==null?void 0:e.name)||"")==="ChunkLoadError"||/Failed to fetch dynamically imported module/i.test(o)||/Importing a module script failed/i.test(o)||/error loading dynamically imported module/i.test(o)||/Loading chunk [\w-]+ failed/i.test(o)||/Unable to preload CSS/i.test(o)}function kp(){if(typeof window>"u")return!1;try{const e=Date.now(),o=Number(window.sessionStorage.getItem(Qh)||0);return o>0&&e-o<ay?!1:(window.sessionStorage.setItem(Qh,String(e)),window.location.reload(),!0)}catch{return!1}}function Hs(e){return y.lazy(()=>e().catch(o=>{if(op(o)&&kp())return new Promise(()=>{});throw o}))}function ly(){typeof window>"u"||window.addEventListener("vite:preloadError",e=>{var o;(o=e==null?void 0:e.preventDefault)==null||o.call(e),kp()})}const mc=ny`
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
`,eo=Object.create(null);eo.open="0";eo.close="1";eo.ping="2";eo.pong="3";eo.message="4";eo.upgrade="5";eo.noop="6";const gc=Object.create(null);Object.keys(eo).forEach(e=>{gc[eo[e]]=e});const sp={type:"error",data:"parser error"},wg=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",Sg=typeof ArrayBuffer=="function",jg=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e&&e.buffer instanceof ArrayBuffer,_p=({type:e,data:o},i,l)=>wg&&o instanceof Blob?i?l(o):Xh(o,l):Sg&&(o instanceof ArrayBuffer||jg(o))?i?l(o):Xh(new Blob([o]),l):l(eo[e]+(o||"")),Xh=(e,o)=>{const i=new FileReader;return i.onload=function(){const l=i.result.split(",")[1];o("b"+(l||""))},i.readAsDataURL(e)};function Jh(e){return e instanceof Uint8Array?e:e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}let Nu;function cy(e,o){if(wg&&e.data instanceof Blob)return e.data.arrayBuffer().then(Jh).then(o);if(Sg&&(e.data instanceof ArrayBuffer||jg(e.data)))return o(Jh(e.data));_p(e,!1,i=>{Nu||(Nu=new TextEncoder),o(Nu.encode(i))})}const Zh="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Ta=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let e=0;e<Zh.length;e++)Ta[Zh.charCodeAt(e)]=e;const dy=e=>{let o=e.length*.75,i=e.length,l,u=0,p,m,v,S;e[e.length-1]==="="&&(o--,e[e.length-2]==="="&&o--);const V=new ArrayBuffer(o),P=new Uint8Array(V);for(l=0;l<i;l+=4)p=Ta[e.charCodeAt(l)],m=Ta[e.charCodeAt(l+1)],v=Ta[e.charCodeAt(l+2)],S=Ta[e.charCodeAt(l+3)],P[u++]=p<<2|m>>4,P[u++]=(m&15)<<4|v>>2,P[u++]=(v&3)<<6|S&63;return V},uy=typeof ArrayBuffer=="function",Ep=(e,o)=>{if(typeof e!="string")return{type:"message",data:Ng(e,o)};const i=e.charAt(0);return i==="b"?{type:"message",data:py(e.substring(1),o)}:gc[i]?e.length>1?{type:gc[i],data:e.substring(1)}:{type:gc[i]}:sp},py=(e,o)=>{if(uy){const i=dy(e);return Ng(i,o)}else return{base64:!0,data:e}},Ng=(e,o)=>{switch(o){case"blob":return e instanceof Blob?e:new Blob([e]);case"arraybuffer":default:return e instanceof ArrayBuffer?e:e.buffer}},kg="",fy=(e,o)=>{const i=e.length,l=new Array(i);let u=0;e.forEach((p,m)=>{_p(p,!1,v=>{l[m]=v,++u===i&&o(l.join(kg))})})},hy=(e,o)=>{const i=e.split(kg),l=[];for(let u=0;u<i.length;u++){const p=Ep(i[u],o);if(l.push(p),p.type==="error")break}return l};function my(){return new TransformStream({transform(e,o){cy(e,i=>{const l=i.length;let u;if(l<126)u=new Uint8Array(1),new DataView(u.buffer).setUint8(0,l);else if(l<65536){u=new Uint8Array(3);const p=new DataView(u.buffer);p.setUint8(0,126),p.setUint16(1,l)}else{u=new Uint8Array(9);const p=new DataView(u.buffer);p.setUint8(0,127),p.setBigUint64(1,BigInt(l))}e.data&&typeof e.data!="string"&&(u[0]|=128),o.enqueue(u),o.enqueue(i)})}})}let ku;function Yl(e){return e.reduce((o,i)=>o+i.length,0)}function Ql(e,o){if(e[0].length===o)return e.shift();const i=new Uint8Array(o);let l=0;for(let u=0;u<o;u++)i[u]=e[0][l++],l===e[0].length&&(e.shift(),l=0);return e.length&&l<e[0].length&&(e[0]=e[0].slice(l)),i}function gy(e,o){ku||(ku=new TextDecoder);const i=[];let l=0,u=-1,p=!1;return new TransformStream({transform(m,v){for(i.push(m);;){if(l===0){if(Yl(i)<1)break;const S=Ql(i,1);p=(S[0]&128)===128,u=S[0]&127,u<126?l=3:u===126?l=1:l=2}else if(l===1){if(Yl(i)<2)break;const S=Ql(i,2);u=new DataView(S.buffer,S.byteOffset,S.length).getUint16(0),l=3}else if(l===2){if(Yl(i)<8)break;const S=Ql(i,8),V=new DataView(S.buffer,S.byteOffset,S.length),P=V.getUint32(0);if(P>Math.pow(2,21)-1){v.enqueue(sp);break}u=P*Math.pow(2,32)+V.getUint32(4),l=3}else{if(Yl(i)<u)break;const S=Ql(i,u);v.enqueue(Ep(p?S:ku.decode(S),o)),l=0}if(u===0||u>e){v.enqueue(sp);break}}}})}const _g=4;function Wt(e){if(e)return xy(e)}function xy(e){for(var o in Wt.prototype)e[o]=Wt.prototype[o];return e}Wt.prototype.on=Wt.prototype.addEventListener=function(e,o){return this._callbacks=this._callbacks||{},(this._callbacks["$"+e]=this._callbacks["$"+e]||[]).push(o),this};Wt.prototype.once=function(e,o){function i(){this.off(e,i),o.apply(this,arguments)}return i.fn=o,this.on(e,i),this};Wt.prototype.off=Wt.prototype.removeListener=Wt.prototype.removeAllListeners=Wt.prototype.removeEventListener=function(e,o){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var i=this._callbacks["$"+e];if(!i)return this;if(arguments.length==1)return delete this._callbacks["$"+e],this;for(var l,u=0;u<i.length;u++)if(l=i[u],l===o||l.fn===o){i.splice(u,1);break}return i.length===0&&delete this._callbacks["$"+e],this};Wt.prototype.emit=function(e){this._callbacks=this._callbacks||{};for(var o=new Array(arguments.length-1),i=this._callbacks["$"+e],l=1;l<arguments.length;l++)o[l-1]=arguments[l];if(i){i=i.slice(0);for(var l=0,u=i.length;l<u;++l)i[l].apply(this,o)}return this};Wt.prototype.emitReserved=Wt.prototype.emit;Wt.prototype.listeners=function(e){return this._callbacks=this._callbacks||{},this._callbacks["$"+e]||[]};Wt.prototype.hasListeners=function(e){return!!this.listeners(e).length};const Oc=typeof Promise=="function"&&typeof Promise.resolve=="function"?o=>Promise.resolve().then(o):(o,i)=>i(o,0),un=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),yy="arraybuffer";function Eg(e,...o){return o.reduce((i,l)=>(e.hasOwnProperty(l)&&(i[l]=e[l]),i),{})}const by=un.setTimeout,vy=un.clearTimeout;function Fc(e,o){o.useNativeTimers?(e.setTimeoutFn=by.bind(un),e.clearTimeoutFn=vy.bind(un)):(e.setTimeoutFn=un.setTimeout.bind(un),e.clearTimeoutFn=un.clearTimeout.bind(un))}const wy=1.33;function Sy(e){return typeof e=="string"?jy(e):Math.ceil((e.byteLength||e.size)*wy)}function jy(e){let o=0,i=0;for(let l=0,u=e.length;l<u;l++)o=e.charCodeAt(l),o<128?i+=1:o<2048?i+=2:o<55296||o>=57344?i+=3:(l++,i+=4);return i}function Cg(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function Ny(e){let o="";for(let i in e)e.hasOwnProperty(i)&&(o.length&&(o+="&"),o+=encodeURIComponent(i)+"="+encodeURIComponent(e[i]));return o}function ky(e){let o={},i=e.split("&");for(let l=0,u=i.length;l<u;l++){let p=i[l].split("=");o[decodeURIComponent(p[0])]=decodeURIComponent(p[1])}return o}class _y extends Error{constructor(o,i,l){super(o),this.description=i,this.context=l,this.type="TransportError"}}class Cp extends Wt{constructor(o){super(),this.writable=!1,Fc(this,o),this.opts=o,this.query=o.query,this.socket=o.socket,this.supportsBinary=!o.forceBase64}onError(o,i,l){return super.emitReserved("error",new _y(o,i,l)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(o){this.readyState==="open"&&this.write(o)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(o){const i=Ep(o,this.socket.binaryType);this.onPacket(i)}onPacket(o){super.emitReserved("packet",o)}onClose(o){this.readyState="closed",super.emitReserved("close",o)}pause(o){}createUri(o,i={}){return o+"://"+this._hostname()+this._port()+this.opts.path+this._query(i)}_hostname(){const o=this.opts.hostname;return o.indexOf(":")===-1?o:"["+o+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(o){const i=Ny(o);return i.length?"?"+i:""}}class Ey extends Cp{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(o){this.readyState="pausing";const i=()=>{this.readyState="paused",o()};if(this._polling||!this.writable){let l=0;this._polling&&(l++,this.once("pollComplete",function(){--l||i()})),this.writable||(l++,this.once("drain",function(){--l||i()}))}else i()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(o){const i=l=>{if(this.readyState==="opening"&&l.type==="open"&&this.onOpen(),l.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(l)};hy(o,this.socket.binaryType).forEach(i),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const o=()=>{this.write([{type:"close"}])};this.readyState==="open"?o():this.once("open",o)}write(o){this.writable=!1,fy(o,i=>{this.doWrite(i,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const o=this.opts.secure?"https":"http",i=this.query||{};return this.opts.timestampRequests!==!1&&(i[this.opts.timestampParam]=Cg()),!this.supportsBinary&&!i.sid&&(i.b64=1),this.createUri(o,i)}}let $g=!1;try{$g=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const Cy=$g;function $y(){}class Ry extends Ey{constructor(o){if(super(o),typeof location<"u"){const i=location.protocol==="https:";let l=location.port;l||(l=i?"443":"80"),this.xd=typeof location<"u"&&o.hostname!==location.hostname||l!==o.port}}doWrite(o,i){const l=this.request({method:"POST",data:o});l.on("success",i),l.on("error",(u,p)=>{this.onError("xhr post error",u,p)})}doPoll(){const o=this.request();o.on("data",this.onData.bind(this)),o.on("error",(i,l)=>{this.onError("xhr poll error",i,l)}),this.pollXhr=o}}class Jn extends Wt{constructor(o,i,l){super(),this.createRequest=o,Fc(this,l),this._opts=l,this._method=l.method||"GET",this._uri=i,this._data=l.data!==void 0?l.data:null,this._create()}_create(){var o;const i=Eg(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");i.xdomain=!!this._opts.xd;const l=this._xhr=this.createRequest(i);try{l.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){l.setDisableHeaderCheck&&l.setDisableHeaderCheck(!0);for(let u in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(u)&&l.setRequestHeader(u,this._opts.extraHeaders[u])}}catch{}if(this._method==="POST")try{l.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{l.setRequestHeader("Accept","*/*")}catch{}(o=this._opts.cookieJar)===null||o===void 0||o.addCookies(l),"withCredentials"in l&&(l.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(l.timeout=this._opts.requestTimeout),l.onreadystatechange=()=>{var u;l.readyState===3&&((u=this._opts.cookieJar)===null||u===void 0||u.parseCookies(l.getResponseHeader("set-cookie"))),l.readyState===4&&(l.status===200||l.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof l.status=="number"?l.status:0)},0))},l.send(this._data)}catch(u){this.setTimeoutFn(()=>{this._onError(u)},0);return}typeof document<"u"&&(this._index=Jn.requestsCount++,Jn.requests[this._index]=this)}_onError(o){this.emitReserved("error",o,this._xhr),this._cleanup(!0)}_cleanup(o){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=$y,o)try{this._xhr.abort()}catch{}typeof document<"u"&&delete Jn.requests[this._index],this._xhr=null}}_onLoad(){const o=this._xhr.responseText;o!==null&&(this.emitReserved("data",o),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}Jn.requestsCount=0;Jn.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",em);else if(typeof addEventListener=="function"){const e="onpagehide"in un?"pagehide":"unload";addEventListener(e,em,!1)}}function em(){for(let e in Jn.requests)Jn.requests.hasOwnProperty(e)&&Jn.requests[e].abort()}const Iy=(function(){const e=Rg({xdomain:!1});return e&&e.responseType!==null})();class Ay extends Ry{constructor(o){super(o);const i=o&&o.forceBase64;this.supportsBinary=Iy&&!i}request(o={}){return Object.assign(o,{xd:this.xd},this.opts),new Jn(Rg,this.uri(),o)}}function Rg(e){const o=e.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!o||Cy))return new XMLHttpRequest}catch{}if(!o)try{return new un[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const Ig=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class Ty extends Cp{get name(){return"websocket"}doOpen(){const o=this.uri(),i=this.opts.protocols,l=Ig?{}:Eg(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(l.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(o,i,l)}catch(u){return this.emitReserved("error",u)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=o=>this.onClose({description:"websocket connection closed",context:o}),this.ws.onmessage=o=>this.onData(o.data),this.ws.onerror=o=>this.onError("websocket error",o)}write(o){this.writable=!1;for(let i=0;i<o.length;i++){const l=o[i],u=i===o.length-1;_p(l,this.supportsBinary,p=>{try{this.doWrite(l,p)}catch{}u&&Oc(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const o=this.opts.secure?"wss":"ws",i=this.query||{};return this.opts.timestampRequests&&(i[this.opts.timestampParam]=Cg()),this.supportsBinary||(i.b64=1),this.createUri(o,i)}}const _u=un.WebSocket||un.MozWebSocket;class Py extends Ty{createSocket(o,i,l){return Ig?new _u(o,i,l):i?new _u(o,i):new _u(o)}doWrite(o,i){this.ws.send(i)}}class My extends Cp{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(o){return this.emitReserved("error",o)}this._transport.closed.then(()=>{this.onClose()}).catch(o=>{this.onError("webtransport error",o)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(o=>{const i=gy(Number.MAX_SAFE_INTEGER,this.socket.binaryType),l=o.readable.pipeThrough(i).getReader(),u=my();u.readable.pipeTo(o.writable),this._writer=u.writable.getWriter();const p=()=>{l.read().then(({done:v,value:S})=>{v||(this.onPacket(S),p())}).catch(v=>{})};p();const m={type:"open"};this.query.sid&&(m.data=`{"sid":"${this.query.sid}"}`),this._writer.write(m).then(()=>this.onOpen())})})}write(o){this.writable=!1;for(let i=0;i<o.length;i++){const l=o[i],u=i===o.length-1;this._writer.write(l).then(()=>{u&&Oc(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var o;(o=this._transport)===null||o===void 0||o.close()}}const zy={websocket:Py,webtransport:My,polling:Ay},Ly=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,Oy=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function ip(e){if(e.length>8e3)throw"URI too long";const o=e,i=e.indexOf("["),l=e.indexOf("]");i!=-1&&l!=-1&&(e=e.substring(0,i)+e.substring(i,l).replace(/:/g,";")+e.substring(l,e.length));let u=Ly.exec(e||""),p={},m=14;for(;m--;)p[Oy[m]]=u[m]||"";return i!=-1&&l!=-1&&(p.source=o,p.host=p.host.substring(1,p.host.length-1).replace(/;/g,":"),p.authority=p.authority.replace("[","").replace("]","").replace(/;/g,":"),p.ipv6uri=!0),p.pathNames=Fy(p,p.path),p.queryKey=Dy(p,p.query),p}function Fy(e,o){const i=/\/{2,9}/g,l=o.replace(i,"/").split("/");return(o.slice(0,1)=="/"||o.length===0)&&l.splice(0,1),o.slice(-1)=="/"&&l.splice(l.length-1,1),l}function Dy(e,o){const i={};return o.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(l,u,p){u&&(i[u]=p)}),i}const ap=typeof addEventListener=="function"&&typeof removeEventListener=="function",xc=[];ap&&addEventListener("offline",()=>{xc.forEach(e=>e())},!1);let Ag=class Si extends Wt{constructor(o,i={}){var l,u;if(super(),this.binaryType=yy,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,o&&typeof o=="object"&&(i=o,o=null),o){const p=ip(o);i.hostname=p.host,i.secure=p.protocol==="https"||p.protocol==="wss",i.port=p.port,p.query&&(i.query=p.query)}else i.host&&(i.hostname=ip(i.host).host);if(Fc(this,i),this.secure=i.secure!=null?i.secure:typeof location<"u"&&location.protocol==="https:",i.hostname&&!i.port&&(i.port=this.secure?"443":"80"),this.hostname=i.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=i.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),i.transportImplementations&&i.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");i.transportImplementations||!((l=i.transports)===null||l===void 0)&&l.length&&typeof i.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((u=i.transportImplementations)!==null&&u!==void 0?u:i.transports).forEach(p=>{const m=p.prototype.name;this.transports.push(m),this._transportsByName[m]=p})):(this.transports=i.transports?[...i.transports]:["polling","websocket","webtransport"],this._transportsByName=zy),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},i),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=ky(this.opts.query)),ap&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},xc.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(o){const i=Object.assign({},this.opts.query);i.EIO=_g,i.transport=o,this.id&&(i.sid=this.id);const l=Object.assign({},this.opts,{query:i,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[o]);return new this._transportsByName[o](l)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const o=this.opts.rememberUpgrade&&Si.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const i=this.createTransport(o);i.open(),this.setTransport(i)}setTransport(o){this.transport&&this.transport.removeAllListeners(),this.transport=o,o.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",i=>this._onClose("transport close",i))}_probe(o){let i=this.createTransport(o),l=!1;Si.priorWebsocketSuccess=!1;const u=()=>{l||(i.send([{type:"ping",data:"probe"}]),i.once("packet",z=>{if(!l)if(z.type==="pong"&&z.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",i),!i)return;Si.priorWebsocketSuccess=i.name==="websocket",this.transport.pause(()=>{l||this.readyState!=="closed"&&(P(),this.setTransport(i),i.send([{type:"upgrade"}]),this.emitReserved("upgrade",i),i=null,this.upgrading=!1,this.flush())})}else{const X=new Error("probe error");X.transport=i.name,this.emitReserved("upgradeError",X)}}))};function p(){l||(l=!0,P(),i.close(),i=null)}const m=z=>{const X=new Error("probe error: "+z);X.transport=i.name,p(),this.emitReserved("upgradeError",X)};function v(){m("transport closed")}function S(){m("socket closed")}function V(z){i&&z.name!==i.name&&p()}const P=()=>{i.removeListener("open",u),i.removeListener("error",m),i.removeListener("close",v),this.off("close",S),this.off("upgrading",V)};i.once("open",u),i.once("error",m),i.once("close",v),this.once("close",S),this.once("upgrading",V),this._upgrades.indexOf("webtransport")!==-1&&o!=="webtransport"?this.setTimeoutFn(()=>{l||i.open()},200):i.open()}onOpen(){if(this.readyState="open",Si.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let o=0;o<this._upgrades.length;o++)this._probe(this._upgrades[o])}_onPacket(o){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",o),this.emitReserved("heartbeat"),o.type){case"open":this.onHandshake(JSON.parse(o.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const i=new Error("server error");i.code=o.data,this._onError(i);break;case"message":this.emitReserved("data",o.data),this.emitReserved("message",o.data);break}}onHandshake(o){this.emitReserved("handshake",o),this.id=o.sid,this.transport.query.sid=o.sid,this._upgrades=this._filterUpgrades(o.upgrades),this._pingInterval=o.pingInterval,this._pingTimeout=o.pingTimeout,this._maxPayload=o.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const o=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+o,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},o),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const o=this._getWritablePackets();this.transport.send(o),this._prevBufferLen=o.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let i=1;for(let l=0;l<this.writeBuffer.length;l++){const u=this.writeBuffer[l].data;if(u&&(i+=Sy(u)),l>0&&i>this._maxPayload)return this.writeBuffer.slice(0,l);i+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const o=Date.now()>this._pingTimeoutTime;return o&&(this._pingTimeoutTime=0,Oc(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),o}write(o,i,l){return this._sendPacket("message",o,i,l),this}send(o,i,l){return this._sendPacket("message",o,i,l),this}_sendPacket(o,i,l,u){if(typeof i=="function"&&(u=i,i=void 0),typeof l=="function"&&(u=l,l=null),this.readyState==="closing"||this.readyState==="closed")return;l=l||{},l.compress=l.compress!==!1;const p={type:o,data:i,options:l};this.emitReserved("packetCreate",p),this.writeBuffer.push(p),u&&this.once("flush",u),this.flush()}close(){const o=()=>{this._onClose("forced close"),this.transport.close()},i=()=>{this.off("upgrade",i),this.off("upgradeError",i),o()},l=()=>{this.once("upgrade",i),this.once("upgradeError",i)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?l():o()}):this.upgrading?l():o()),this}_onError(o){if(Si.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",o),this._onClose("transport error",o)}_onClose(o,i){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),ap&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const l=xc.indexOf(this._offlineEventListener);l!==-1&&xc.splice(l,1)}this.readyState="closed",this.id=null,this.emitReserved("close",o,i),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(o){const i=[];for(let l=0;l<o.length;l++)~this.transports.indexOf(o[l])&&i.push(o[l]);return i}};Ag.protocol=_g;function By(e,o="",i){let l=e;i=i||typeof location<"u"&&location,e==null&&(e=i.protocol+"//"+i.host),typeof e=="string"&&(e.charAt(0)==="/"&&(e.charAt(1)==="/"?e=i.protocol+e:e=i.host+e),/^(https?|wss?):\/\//.test(e)||(typeof i<"u"?e=i.protocol+"//"+e:e="https://"+e),l=ip(e)),l.port||(/^(http|ws)$/.test(l.protocol)?l.port="80":/^(http|ws)s$/.test(l.protocol)&&(l.port="443")),l.path=l.path||"/";const p=l.host.indexOf(":")!==-1?"["+l.host+"]":l.host;return l.id=l.protocol+"://"+p+":"+l.port+o,l.href=l.protocol+"://"+p+(i&&i.port===l.port?"":":"+l.port),l}const Hy=typeof ArrayBuffer=="function",Uy=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e.buffer instanceof ArrayBuffer,Tg=Object.prototype.toString,Wy=typeof Blob=="function"||typeof Blob<"u"&&Tg.call(Blob)==="[object BlobConstructor]",Vy=typeof File=="function"||typeof File<"u"&&Tg.call(File)==="[object FileConstructor]";function $p(e){return Hy&&(e instanceof ArrayBuffer||Uy(e))||Wy&&e instanceof Blob||Vy&&e instanceof File}function yc(e,o){if(!e||typeof e!="object")return!1;if(Array.isArray(e)){for(let i=0,l=e.length;i<l;i++)if(yc(e[i]))return!0;return!1}if($p(e))return!0;if(e.toJSON&&typeof e.toJSON=="function"&&arguments.length===1)return yc(e.toJSON(),!0);for(const i in e)if(Object.prototype.hasOwnProperty.call(e,i)&&yc(e[i]))return!0;return!1}function Gy(e){const o=[],i=e.data,l=e;return l.data=bc(i,o),l.attachments=o.length,{packet:l,buffers:o}}function bc(e,o,i){if(!e)return e;if($p(e)){const l={_placeholder:!0,num:o.length};return o.push(e),l}else if(Array.isArray(e)){const l=new Array(e.length);for(let u=0;u<e.length;u++)l[u]=bc(e[u],o);return l}else if(typeof e=="object"&&!(e instanceof Date)){if(e.toJSON&&typeof e.toJSON=="function"&&!i)return bc(e.toJSON(),o,!0);const l={};for(const u in e)Object.prototype.hasOwnProperty.call(e,u)&&(l[u]=bc(e[u],o));return l}return e}function qy(e,o){return e.data=lp(e.data,o),delete e.attachments,e}function lp(e,o){if(!e)return e;if(e&&e._placeholder===!0){if(typeof e.num=="number"&&e.num>=0&&e.num<o.length)return o[e.num];throw new Error("illegal attachments")}else if(Array.isArray(e))for(let i=0;i<e.length;i++)e[i]=lp(e[i],o);else if(typeof e=="object")for(const i in e)Object.prototype.hasOwnProperty.call(e,i)&&(e[i]=lp(e[i],o));return e}const Ky=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var rt;(function(e){e[e.CONNECT=0]="CONNECT",e[e.DISCONNECT=1]="DISCONNECT",e[e.EVENT=2]="EVENT",e[e.ACK=3]="ACK",e[e.CONNECT_ERROR=4]="CONNECT_ERROR",e[e.BINARY_EVENT=5]="BINARY_EVENT",e[e.BINARY_ACK=6]="BINARY_ACK"})(rt||(rt={}));class Yy{constructor(o){this.replacer=o}encode(o){return(o.type===rt.EVENT||o.type===rt.ACK)&&yc(o)?this.encodeAsBinary({type:o.type===rt.EVENT?rt.BINARY_EVENT:rt.BINARY_ACK,nsp:o.nsp,data:o.data,id:o.id}):[this.encodeAsString(o)]}encodeAsString(o){let i=""+o.type;return(o.type===rt.BINARY_EVENT||o.type===rt.BINARY_ACK)&&(i+=o.attachments+"-"),o.nsp&&o.nsp!=="/"&&(i+=o.nsp+","),o.id!=null&&(i+=o.id),o.data!=null&&(i+=JSON.stringify(o.data,this.replacer)),i}encodeAsBinary(o){const i=Gy(o),l=this.encodeAsString(i.packet),u=i.buffers;return u.unshift(l),u}}class Rp extends Wt{constructor(o){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof o=="function"?{reviver:o}:o)}add(o){let i;if(typeof o=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");i=this.decodeString(o);const l=i.type===rt.BINARY_EVENT;l||i.type===rt.BINARY_ACK?(i.type=l?rt.EVENT:rt.ACK,this.reconstructor=new Qy(i)):super.emitReserved("decoded",i)}else if($p(o)||o.base64)if(this.reconstructor)i=this.reconstructor.takeBinaryData(o),i&&(this.reconstructor=null,super.emitReserved("decoded",i));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+o)}decodeString(o){let i=0;const l={type:Number(o.charAt(0))};if(rt[l.type]===void 0)throw new Error("unknown packet type "+l.type);if(l.type===rt.BINARY_EVENT||l.type===rt.BINARY_ACK){const p=i+1;for(;o.charAt(++i)!=="-"&&i!=o.length;);const m=o.substring(p,i);if(m!=Number(m)||o.charAt(i)!=="-")throw new Error("Illegal attachments");const v=Number(m);if(!Xy(v)||v<1)throw new Error("Illegal attachments");if(v>this.opts.maxAttachments)throw new Error("too many attachments");l.attachments=v}if(o.charAt(i+1)==="/"){const p=i+1;for(;++i&&!(o.charAt(i)===","||i===o.length););l.nsp=o.substring(p,i)}else l.nsp="/";const u=o.charAt(i+1);if(u!==""&&Number(u)==u){const p=i+1;for(;++i;){const m=o.charAt(i);if(m==null||Number(m)!=m){--i;break}if(i===o.length)break}l.id=Number(o.substring(p,i+1))}if(o.charAt(++i)){const p=this.tryParse(o.substr(i));if(Rp.isPayloadValid(l.type,p))l.data=p;else throw new Error("invalid payload")}return l}tryParse(o){try{return JSON.parse(o,this.opts.reviver)}catch{return!1}}static isPayloadValid(o,i){switch(o){case rt.CONNECT:return tm(i);case rt.DISCONNECT:return i===void 0;case rt.CONNECT_ERROR:return typeof i=="string"||tm(i);case rt.EVENT:case rt.BINARY_EVENT:return Array.isArray(i)&&(typeof i[0]=="number"||typeof i[0]=="string"&&Ky.indexOf(i[0])===-1);case rt.ACK:case rt.BINARY_ACK:return Array.isArray(i)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class Qy{constructor(o){this.packet=o,this.buffers=[],this.reconPack=o}takeBinaryData(o){if(this.buffers.push(o),this.buffers.length===this.reconPack.attachments){const i=qy(this.reconPack,this.buffers);return this.finishedReconstruction(),i}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const Xy=Number.isInteger||function(e){return typeof e=="number"&&isFinite(e)&&Math.floor(e)===e};function tm(e){return Object.prototype.toString.call(e)==="[object Object]"}const Jy=Object.freeze(Object.defineProperty({__proto__:null,Decoder:Rp,Encoder:Yy,get PacketType(){return rt}},Symbol.toStringTag,{value:"Module"}));function Cn(e,o,i){return e.on(o,i),function(){e.off(o,i)}}const Zy=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class Pg extends Wt{constructor(o,i,l){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=o,this.nsp=i,l&&l.auth&&(this.auth=l.auth),this._opts=Object.assign({},l),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const o=this.io;this.subs=[Cn(o,"open",this.onopen.bind(this)),Cn(o,"packet",this.onpacket.bind(this)),Cn(o,"error",this.onerror.bind(this)),Cn(o,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...o){return o.unshift("message"),this.emit.apply(this,o),this}emit(o,...i){var l,u,p;if(Zy.hasOwnProperty(o))throw new Error('"'+o.toString()+'" is a reserved event name');if(i.unshift(o),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(i),this;const m={type:rt.EVENT,data:i};if(m.options={},m.options.compress=this.flags.compress!==!1,typeof i[i.length-1]=="function"){const P=this.ids++,z=i.pop();this._registerAckCallback(P,z),m.id=P}const v=(u=(l=this.io.engine)===null||l===void 0?void 0:l.transport)===null||u===void 0?void 0:u.writable,S=this.connected&&!(!((p=this.io.engine)===null||p===void 0)&&p._hasPingExpired());return this.flags.volatile&&!v||(S?(this.notifyOutgoingListeners(m),this.packet(m)):this.sendBuffer.push(m)),this.flags={},this}_registerAckCallback(o,i){var l;const u=(l=this.flags.timeout)!==null&&l!==void 0?l:this._opts.ackTimeout;if(u===void 0){this.acks[o]=i;return}const p=this.io.setTimeoutFn(()=>{delete this.acks[o];for(let v=0;v<this.sendBuffer.length;v++)this.sendBuffer[v].id===o&&this.sendBuffer.splice(v,1);i.call(this,new Error("operation has timed out"))},u),m=(...v)=>{this.io.clearTimeoutFn(p),i.apply(this,v)};m.withError=!0,this.acks[o]=m}emitWithAck(o,...i){return new Promise((l,u)=>{const p=(m,v)=>m?u(m):l(v);p.withError=!0,i.push(p),this.emit(o,...i)})}_addToQueue(o){let i;typeof o[o.length-1]=="function"&&(i=o.pop());const l={id:this._queueSeq++,tryCount:0,pending:!1,args:o,flags:Object.assign({fromQueue:!0},this.flags)};o.push((u,...p)=>(this._queue[0],u!==null?l.tryCount>this._opts.retries&&(this._queue.shift(),i&&i(u)):(this._queue.shift(),i&&i(null,...p)),l.pending=!1,this._drainQueue())),this._queue.push(l),this._drainQueue()}_drainQueue(o=!1){if(!this.connected||this._queue.length===0)return;const i=this._queue[0];i.pending&&!o||(i.pending=!0,i.tryCount++,this.flags=i.flags,this.emit.apply(this,i.args))}packet(o){o.nsp=this.nsp,this.io._packet(o)}onopen(){typeof this.auth=="function"?this.auth(o=>{this._sendConnectPacket(o)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(o){this.packet({type:rt.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},o):o})}onerror(o){this.connected||this.emitReserved("connect_error",o)}onclose(o,i){this.connected=!1,delete this.id,this.emitReserved("disconnect",o,i),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(o=>{if(!this.sendBuffer.some(l=>String(l.id)===o)){const l=this.acks[o];delete this.acks[o],l.withError&&l.call(this,new Error("socket has been disconnected"))}})}onpacket(o){if(o.nsp===this.nsp)switch(o.type){case rt.CONNECT:o.data&&o.data.sid?this.onconnect(o.data.sid,o.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case rt.EVENT:case rt.BINARY_EVENT:this.onevent(o);break;case rt.ACK:case rt.BINARY_ACK:this.onack(o);break;case rt.DISCONNECT:this.ondisconnect();break;case rt.CONNECT_ERROR:this.destroy();const l=new Error(o.data.message);l.data=o.data.data,this.emitReserved("connect_error",l);break}}onevent(o){const i=o.data||[];o.id!=null&&i.push(this.ack(o.id)),this.connected?this.emitEvent(i):this.receiveBuffer.push(Object.freeze(i))}emitEvent(o){if(this._anyListeners&&this._anyListeners.length){const i=this._anyListeners.slice();for(const l of i)l.apply(this,o)}super.emit.apply(this,o),this._pid&&o.length&&typeof o[o.length-1]=="string"&&(this._lastOffset=o[o.length-1])}ack(o){const i=this;let l=!1;return function(...u){l||(l=!0,i.packet({type:rt.ACK,id:o,data:u}))}}onack(o){const i=this.acks[o.id];typeof i=="function"&&(delete this.acks[o.id],i.withError&&o.data.unshift(null),i.apply(this,o.data))}onconnect(o,i){this.id=o,this.recovered=i&&this._pid===i,this._pid=i,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(o=>this.emitEvent(o)),this.receiveBuffer=[],this.sendBuffer.forEach(o=>{this.notifyOutgoingListeners(o),this.packet(o)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(o=>o()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:rt.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(o){return this.flags.compress=o,this}get volatile(){return this.flags.volatile=!0,this}timeout(o){return this.flags.timeout=o,this}onAny(o){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(o),this}prependAny(o){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(o),this}offAny(o){if(!this._anyListeners)return this;if(o){const i=this._anyListeners;for(let l=0;l<i.length;l++)if(o===i[l])return i.splice(l,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(o){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(o),this}prependAnyOutgoing(o){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(o),this}offAnyOutgoing(o){if(!this._anyOutgoingListeners)return this;if(o){const i=this._anyOutgoingListeners;for(let l=0;l<i.length;l++)if(o===i[l])return i.splice(l,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(o){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const i=this._anyOutgoingListeners.slice();for(const l of i)l.apply(this,o.data)}}}function Pi(e){e=e||{},this.ms=e.min||100,this.max=e.max||1e4,this.factor=e.factor||2,this.jitter=e.jitter>0&&e.jitter<=1?e.jitter:0,this.attempts=0}Pi.prototype.duration=function(){var e=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var o=Math.random(),i=Math.floor(o*this.jitter*e);e=(Math.floor(o*10)&1)==0?e-i:e+i}return Math.min(e,this.max)|0};Pi.prototype.reset=function(){this.attempts=0};Pi.prototype.setMin=function(e){this.ms=e};Pi.prototype.setMax=function(e){this.max=e};Pi.prototype.setJitter=function(e){this.jitter=e};class cp extends Wt{constructor(o,i){var l;super(),this.nsps={},this.subs=[],o&&typeof o=="object"&&(i=o,o=void 0),i=i||{},i.path=i.path||"/socket.io",this.opts=i,Fc(this,i),this.reconnection(i.reconnection!==!1),this.reconnectionAttempts(i.reconnectionAttempts||1/0),this.reconnectionDelay(i.reconnectionDelay||1e3),this.reconnectionDelayMax(i.reconnectionDelayMax||5e3),this.randomizationFactor((l=i.randomizationFactor)!==null&&l!==void 0?l:.5),this.backoff=new Pi({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(i.timeout==null?2e4:i.timeout),this._readyState="closed",this.uri=o;const u=i.parser||Jy;this.encoder=new u.Encoder,this.decoder=new u.Decoder,this._autoConnect=i.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(o){return arguments.length?(this._reconnection=!!o,o||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(o){return o===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=o,this)}reconnectionDelay(o){var i;return o===void 0?this._reconnectionDelay:(this._reconnectionDelay=o,(i=this.backoff)===null||i===void 0||i.setMin(o),this)}randomizationFactor(o){var i;return o===void 0?this._randomizationFactor:(this._randomizationFactor=o,(i=this.backoff)===null||i===void 0||i.setJitter(o),this)}reconnectionDelayMax(o){var i;return o===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=o,(i=this.backoff)===null||i===void 0||i.setMax(o),this)}timeout(o){return arguments.length?(this._timeout=o,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(o){if(~this._readyState.indexOf("open"))return this;this.engine=new Ag(this.uri,this.opts);const i=this.engine,l=this;this._readyState="opening",this.skipReconnect=!1;const u=Cn(i,"open",function(){l.onopen(),o&&o()}),p=v=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",v),o?o(v):this.maybeReconnectOnOpen()},m=Cn(i,"error",p);if(this._timeout!==!1){const v=this._timeout,S=this.setTimeoutFn(()=>{u(),p(new Error("timeout")),i.close()},v);this.opts.autoUnref&&S.unref(),this.subs.push(()=>{this.clearTimeoutFn(S)})}return this.subs.push(u),this.subs.push(m),this}connect(o){return this.open(o)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const o=this.engine;this.subs.push(Cn(o,"ping",this.onping.bind(this)),Cn(o,"data",this.ondata.bind(this)),Cn(o,"error",this.onerror.bind(this)),Cn(o,"close",this.onclose.bind(this)),Cn(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(o){try{this.decoder.add(o)}catch(i){this.onclose("parse error",i)}}ondecoded(o){Oc(()=>{this.emitReserved("packet",o)},this.setTimeoutFn)}onerror(o){this.emitReserved("error",o)}socket(o,i){let l=this.nsps[o];return l?this._autoConnect&&!l.active&&l.connect():(l=new Pg(this,o,i),this.nsps[o]=l),l}_destroy(o){const i=Object.keys(this.nsps);for(const l of i)if(this.nsps[l].active)return;this._close()}_packet(o){const i=this.encoder.encode(o);for(let l=0;l<i.length;l++)this.engine.write(i[l],o.options)}cleanup(){this.subs.forEach(o=>o()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(o,i){var l;this.cleanup(),(l=this.engine)===null||l===void 0||l.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",o,i),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const o=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const i=this.backoff.duration();this._reconnecting=!0;const l=this.setTimeoutFn(()=>{o.skipReconnect||(this.emitReserved("reconnect_attempt",o.backoff.attempts),!o.skipReconnect&&o.open(u=>{u?(o._reconnecting=!1,o.reconnect(),this.emitReserved("reconnect_error",u)):o.onreconnect()}))},i);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}}onreconnect(){const o=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",o)}}const ba={};function vc(e,o){typeof e=="object"&&(o=e,e=void 0),o=o||{};const i=By(e,o.path||"/socket.io"),l=i.source,u=i.id,p=i.path,m=ba[u]&&p in ba[u].nsps,v=o.forceNew||o["force new connection"]||o.multiplex===!1||m;let S;return v?S=new cp(l,o):(ba[u]||(ba[u]=new cp(l,o)),S=ba[u]),i.query&&!o.query&&(o.query=i.queryKey),S.socket(i.path,o)}Object.assign(vc,{Manager:cp,Socket:Pg,io:vc,connect:vc});const Ps="";async function ie(e,{method:o="GET",token:i,body:l,headers:u={}}={}){const p=await fetch(`${Ps}${e}`,{method:o,cache:"no-store",headers:{"Content-Type":"application/json",...i?{Authorization:`Bearer ${i}`}:{},...u},body:l?JSON.stringify(l):void 0}),m=await p.json().catch(()=>({}));if(!p.ok){const v=new Error(m.error||`Falha na requisição (${p.status})`);throw v.status=p.status,v}return m}const Ce={login(e,o){return ie("/api/auth/login",{method:"POST",body:{email:e,password:o}})},getMe(e){return ie("/api/auth/me",{token:e})},logout(e){return e?ie("/api/auth/logout",{method:"POST",token:e}).catch(()=>{}):Promise.resolve()},changePassword(e,{currentPassword:o,newPassword:i}){return ie("/api/auth/change-password",{method:"POST",token:e,body:{current_password:o,new_password:i}})},getUsers(e){return ie("/api/users",{token:e})},createUser(e,{name:o,email:i,password:l,role:u}){return ie("/api/users",{method:"POST",token:e,body:{name:o,email:i,password:l,role:u}})},updateUser(e,o,i){return ie(`/api/users/${o}`,{method:"PUT",token:e,body:i})},deleteUser(e,o){return ie(`/api/users/${o}`,{method:"DELETE",token:e})},getAuditLogs(e,{category:o="ALL",q:i="",machineId:l=null,userId:u=null,actorEmail:p="",dateFrom:m="",dateTo:v="",limit:S=100,offset:V=0}={}){const P=new URLSearchParams;o&&o!=="ALL"&&P.set("category",String(o)),i&&String(i).trim()&&P.set("q",String(i).trim()),l&&P.set("machine_id",String(l)),u&&P.set("user_id",String(u)),p&&String(p).trim()&&P.set("actor_email",String(p).trim()),m&&String(m).trim()&&P.set("date_from",String(m).trim()),v&&String(v).trim()&&P.set("date_to",String(v).trim()),S&&P.set("limit",String(S)),V>0&&P.set("offset",String(V));const z=P.toString();return ie(`/api/audit-logs${z?`?${z}`:""}`,{token:e})},getAuditActors(e){return ie("/api/audit-logs/actors",{token:e})},verifyAuditChain(e){return ie("/api/audit-logs/verify-chain",{method:"POST",token:e})},async exportAuditLogsCsv(e,{category:o="ALL",q:i="",machineId:l=null,userId:u=null,actorEmail:p="",dateFrom:m="",dateTo:v=""}={}){const S=new URLSearchParams;o&&o!=="ALL"&&S.set("category",String(o)),i&&String(i).trim()&&S.set("q",String(i).trim()),l&&S.set("machine_id",String(l)),u&&S.set("user_id",String(u)),p&&String(p).trim()&&S.set("actor_email",String(p).trim()),m&&String(m).trim()&&S.set("date_from",String(m).trim()),v&&String(v).trim()&&S.set("date_to",String(v).trim());const V=S.toString(),P=await fetch(`${Ps}/api/audit-logs/export${V?`?${V}`:""}`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!P.ok){const L=await P.json().catch(()=>({})),K=new Error(L.error||`Falha ao exportar trilha (${P.status})`);throw K.status=P.status,K}const z=await P.blob(),X=P.headers.get("Content-Disposition")||"",me=/filename="?([^"]+)"?/i.exec(X),J=me?me[1]:`pulso-rmm-auditoria-forense-${new Date().toISOString().slice(0,10)}.csv`,Z=P.headers.get("X-Export-SHA256")||"";return{blob:z,filename:J,sha256:Z}},auditReportPrint(e,o){return ie("/api/audit-logs/audit-report-print",{method:"POST",token:e,body:o})},getInventoryChanges(e,{machineId:o,category:i,limit:l=200}={}){const u=new URLSearchParams;o&&u.set("machine_id",o),i&&i!=="ALL"&&u.set("category",i),l&&u.set("limit",l);const p=u.toString();return ie(`/api/inventory/changes${p?`?${p}`:""}`,{token:e})},getMachineSoftware(e,o){return ie(`/api/machines/${o}/software`,{token:e})},getFleetSoftware(e,{unitId:o=null,sectorId:i=null,scope:l=null,q:u=""}={}){const p=new URLSearchParams;o&&o!=="ALL"&&p.set("unit_id",String(o)),i&&i!=="ALL"&&p.set("sector_id",String(i)),l&&l!=="ALL"&&p.set("scope",String(l)),u&&String(u).trim()&&p.set("q",String(u).trim());const m=p.toString();return ie(`/api/inventory/software${m?`?${m}`:""}`,{token:e})},async downloadAgentInstaller(e){const o=await fetch(`${Ps}/api/agent/download`,{method:"GET",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!o.ok){const p=await o.json().catch(()=>({})),m=new Error(p.error||`Falha ao baixar instalador (${o.status})`);throw m.status=o.status,m}const i=await o.blob(),l=window.URL.createObjectURL(i),u=document.createElement("a");u.href=l,u.download="IpojucaRMM-Setup.exe",document.body.appendChild(u),u.click(),u.remove(),setTimeout(()=>window.URL.revokeObjectURL(l),4e3)},revokeMachine(e,o,i=!0,l=""){return ie(`/api/machines/${o}/revoke`,{method:"POST",token:e,body:{revoked:i,reason:l}})},getUnits(e){return ie("/api/units",{token:e})},createUnit(e,o){return ie("/api/units",{method:"POST",token:e,body:o})},updateUnit(e,o,i){return ie(`/api/units/${o}`,{method:"PUT",token:e,body:i})},applyCorporateTemplate(e,o){return ie(`/api/units/${o}/apply-corporate-template`,{method:"POST",token:e})},reorganizeUnitLayout(e,o,{floorLevel:i=null}={}){return ie(`/api/units/${o}/reorganize-layout`,{method:"POST",token:e,body:i?{floor_level:Number(i)}:{}})},deleteUnit(e,o,i={}){const l=new URLSearchParams;i.target_unit_id&&l.set("target_unit_id",i.target_unit_id),i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const u=l.toString();return ie(`/api/units/${o}${u?`?${u}`:""}`,{method:"DELETE",token:e,body:i})},createSector(e,o,i){return ie(`/api/units/${o}/sectors`,{method:"POST",token:e,body:i})},updateSector(e,o,i){return ie(`/api/sectors/${o}`,{method:"PUT",token:e,body:i})},deleteSector(e,o,i={}){const l=new URLSearchParams;i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const u=l.toString();return ie(`/api/sectors/${o}${u?`?${u}`:""}`,{method:"DELETE",token:e,body:i})},getMachines(e,{unitId:o,status:i}={}){const l=new URLSearchParams;o&&l.set("unit_id",o),i&&l.set("status",i);const u=l.toString();return ie(`/api/machines${u?`?${u}`:""}`,{token:e})},getMachineDiagnostics(e,o){return ie(`/api/machines/${o}/diagnostics`,{token:e})},refreshMachineTelemetryNow(e,o){return ie(`/api/machines/${o}/refresh-telemetry`,{method:"POST",token:e})},deleteMachine(e,o,{permanent:i=!1}={}){return ie(`/api/machines/${o}${i?"?permanent=true":""}`,{method:"DELETE",token:e})},getAgentVersionInfo(){return ie("/api/agent/version")},updateMachineAgent(e,o){return ie(`/api/machines/${o}/update-agent`,{method:"POST",token:e})},updateAllAgents(e){return ie("/api/agent/update-all",{method:"POST",token:e})},getMessagesInbox(e,{filter:o,unitId:i,neighborhood:l,q:u,sort:p,limit:m}={}){const v=new URLSearchParams;o&&o!=="ALL"&&v.set("filter",o),i&&v.set("unit_id",String(i)),l&&v.set("neighborhood",l),u&&v.set("q",u),p&&v.set("sort",p),m&&v.set("limit",String(m));const S=v.toString();return ie(`/api/messages/inbox${S?`?${S}`:""}`,{token:e})},getMachineMessages(e,o){return ie(`/api/machines/${o}/messages`,{token:e})},sendMachineMessage(e,o,i){return ie(`/api/machines/${o}/messages`,{method:"POST",token:e,body:{message:i}})},ackMachineMessages(e,o){return ie(`/api/machines/${o}/messages/ack`,{method:"POST",token:e})},updateMachineLocation(e,o,{unitId:i,sectorId:l}){return ie(`/api/machines/${o}/location`,{method:"POST",token:e,body:{unit_id:i,sector_id:l}})},getTaskCatalog(e){return ie("/api/catalog/tasks",{token:e})},getApprovedPrinters(e,o,i){const l=new URLSearchParams;o&&l.set("unit_id",o),i&&l.set("machine_id",i);const u=l.toString()?`?${l.toString()}`:"";return ie(`/api/printers${u}`,{token:e})},dispatchAuthorizedTask(e,{machineId:o,taskCode:i,parameters:l,reason:u}){return ie("/api/command",{method:"POST",token:e,body:{machine_id:o,task_code:i,parameters:l,reason:u}})},getAlerts(e){return ie("/api/alerts",{token:e})},getPolicyCatalog(e){return ie("/api/policies/catalog",{token:e})},createPolicyCategory(e,o){return ie("/api/policies/categories",{method:"POST",token:e,body:o})},updatePolicyCategory(e,o,i){return ie(`/api/policies/categories/${encodeURIComponent(o)}`,{method:"PUT",token:e,body:i})},resetPolicyCategory(e,o){return ie(`/api/policies/categories/${encodeURIComponent(o)}/reset`,{method:"POST",token:e})},deletePolicyCategory(e,o){return ie(`/api/policies/categories/${encodeURIComponent(o)}`,{method:"DELETE",token:e})},getPolicies(e){return ie("/api/policies",{token:e})},createPolicy(e,o){return ie("/api/policies",{method:"POST",token:e,body:o})},updatePolicy(e,o,i){return ie(`/api/policies/${o}`,{method:"PUT",token:e,body:i})},deletePolicy(e,o){return ie(`/api/policies/${o}`,{method:"DELETE",token:e})},getMachineEffectivePolicy(e,o){return ie(`/api/machines/${o}/effective-policy`,{token:e})},getRemoteConfig(e){return ie("/api/remote/config",{token:e})},updateRemoteConfig(e,o){return ie("/api/remote/config",{method:"PUT",token:e,body:o})},async downloadTechnicianSetupScript(e){const o=await fetch(`${Ps}/api/remote/technician-setup-script`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!o.ok){const m=await o.json().catch(()=>({})),v=new Error(m.error||`Falha ao baixar script (${o.status})`);throw v.status=o.status,v}const i=await o.text(),l=new Blob([i],{type:"text/plain;charset=utf-8"}),u=window.URL.createObjectURL(l),p=document.createElement("a");return p.href=u,p.download="pulso-remote-setup.cmd",document.body.appendChild(p),p.click(),p.remove(),window.URL.revokeObjectURL(u),{filename:"pulso-remote-setup.cmd",size:i.length}},getRemoteSessions(e,{machineId:o,limit:i=40}={}){const l=new URLSearchParams;o&&l.set("machine_id",String(o)),i&&l.set("limit",String(i));const u=l.toString();return ie(`/api/remote/sessions${u?`?${u}`:""}`,{token:e})},getMachineRemoteStatus(e,o){return ie(`/api/machines/${o}/remote-status`,{token:e})},startRemoteSession(e,o,{reason:i=""}={}){return ie(`/api/machines/${o}/remote-sessions`,{method:"POST",token:e,body:{reason:i}})},endRemoteSession(e,o){return ie(`/api/remote/sessions/${encodeURIComponent(o)}/end`,{method:"POST",token:e})},getRemoteRecordingStorage(e){return ie("/api/remote/recordings/storage",{token:e})},recompressRemoteRecordings(e,{limit:o=10}={}){return ie("/api/remote/recordings/recompress",{method:"POST",token:e,body:{limit:o}})},getRemoteSessionRecording(e,o){return ie(`/api/remote/sessions/${encodeURIComponent(o)}/recording`,{token:e})},async fetchRemoteRecordingFrameBlob(e,o,i){const l=await fetch(`${Ps}/api/remote/sessions/${encodeURIComponent(o)}/recording/frames/${Number(i)}`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!l.ok){const u=await l.json().catch(()=>({})),p=new Error(u.error||`Falha ao carregar quadro #${i} (${l.status})`);throw p.status=l.status,p}return l.blob()},async fetchRemoteRecordingVideoBlob(e,o){const i=await fetch(`${Ps}/api/remote/sessions/${encodeURIComponent(o)}/recording/video`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!i.ok){const l=await i.json().catch(()=>({})),u=new Error(l.error||`Falha ao carregar vídeo MP4 (${i.status})`);throw u.status=i.status,u}return i.blob()},verifyRemoteSessionRecording(e,o){return ie(`/api/remote/sessions/${encodeURIComponent(o)}/recording/verify`,{method:"POST",token:e})},auditRemoteRecordingExport(e,o,i="webm"){return ie(`/api/remote/sessions/${encodeURIComponent(o)}/recording/audit-export`,{method:"POST",token:e,body:{format:i}})},getNetworkDevices(e,{unitId:o,type:i,status:l,search:u}={}){const p=new URLSearchParams;o&&p.set("unitId",String(o)),i&&i!=="ALL"&&p.set("type",i),l&&l!=="ALL"&&p.set("status",l),u&&p.set("search",u);const m=p.toString()?`?${p.toString()}`:"";return ie(`/api/network/devices${m}`,{token:e})},getNetworkDeviceDetail(e,o,i=30){const l=i?`?days=${encodeURIComponent(String(i))}`:"";return ie(`/api/network/devices/${o}${l}`,{token:e})},getNetworkDevicePrintAudit(e,o,i=30){return ie(`/api/network/devices/${o}/print-audit?days=${encodeURIComponent(String(i))}`,{token:e})},dismissPrintQueueEntry(e,o){return ie(`/api/network/print-queue/${encodeURIComponent(String(o))}`,{method:"DELETE",token:e})},createNetworkDevice(e,o){return ie("/api/network/devices",{method:"POST",token:e,body:o})},updateNetworkDevice(e,o,i){return ie(`/api/network/devices/${o}`,{method:"PATCH",token:e,body:i})},deleteNetworkDevice(e,o){return ie(`/api/network/devices/${o}`,{method:"DELETE",token:e})},probeNetworkDeviceNow(e,o){return ie(`/api/network/devices/${o}/probe-now`,{method:"POST",token:e})},getUnitProbeSettings(e,o){return ie(`/api/network/units/${o}/probe`,{token:e})},updateUnitProbeSettings(e,o,i){return ie(`/api/network/units/${o}/probe`,{method:"PUT",token:e,body:i})},getDiscoveredNetworkDevices(e,o){return ie(`/api/network/units/${o}/discovered`,{token:e})},triggerUnitNetworkDiscovery(e,o,i={}){return ie(`/api/network/units/${o}/discover`,{method:"POST",token:e,body:i})},getNetworkAlerts(e,{unitId:o,deviceId:i,status:l,limit:u}={}){const p=new URLSearchParams;o&&p.set("unitId",String(o)),i&&p.set("deviceId",String(i)),l&&p.set("status",l),u&&p.set("limit",String(u));const m=p.toString()?`?${p.toString()}`:"";return ie(`/api/network/alerts${m}`,{token:e})},acknowledgeNetworkAlert(e,o){return ie(`/api/network/alerts/${o}/ack`,{method:"POST",token:e})},getHealthThresholds(e){return ie("/api/settings/health-thresholds",{token:e})},updateHealthThresholds(e,o){return ie("/api/settings/health-thresholds",{method:"PUT",token:e,body:o})},getEnergyOverview(e,{days:o=30,unitId:i=null,assetScope:l="ALL"}={}){const u=new URLSearchParams;return u.set("days",String(o)),i&&i!=="ALL"&&u.set("unit_id",String(i)),l&&u.set("asset_scope",String(l)),ie(`/api/energy/overview?${u.toString()}`,{token:e})},getMachineEnergyDetail(e,o,i=30){return ie(`/api/energy/machines/${o}?days=${Number(i)||30}`,{token:e})},getEnergySettings(e){return ie("/api/energy/settings",{token:e})},updateEnergySettings(e,o){return ie("/api/energy/settings",{method:"PUT",token:e,body:o})},updateUnitEnergySettings(e,o,i){return ie(`/api/energy/units/${o}/settings`,{method:"PUT",token:e,body:i})},updateMachineEnergyCalibration(e,o,i){return ie(`/api/energy/machines/${o}/calibration`,{method:"PUT",token:e,body:i})},updateMachineChassisType(e,o,i){return ie(`/api/machines/${o}/chassis`,{method:"PUT",token:e,body:{chassis_type:i}})},updateNetworkDeviceEnergyCalibration(e,o,i){return ie(`/api/energy/network-devices/${o}/calibration`,{method:"PUT",token:e,body:i})},getExecutiveReport(e,{preset:o="30D",startDate:i=null,endDate:l=null,unitId:u=null,neighborhood:p=null}={}){const m=new URLSearchParams;return o&&m.set("preset",o),i&&m.set("start_date",i),l&&m.set("end_date",l),u&&u!=="ALL"&&m.set("unit_id",String(u)),p&&p!=="ALL"&&m.set("neighborhood",String(p)),ie(`/api/reports/executive?${m.toString()}`,{token:e})},async downloadExecutiveReportXlsx(e,{preset:o="30D",startDate:i=null,endDate:l=null,unitId:u=null,neighborhood:p=null,sections:m=["SLA","ENERGY","PRINTING","INVENTORY"]}={}){const v=new URLSearchParams;o&&v.set("preset",o),i&&v.set("start_date",i),l&&v.set("end_date",l),u&&u!=="ALL"&&v.set("unit_id",String(u)),p&&p!=="ALL"&&v.set("neighborhood",String(p)),Array.isArray(m)&&m.length>0&&v.set("sections",m.join(","));const S=await fetch(`${Ps}/api/reports/executive/xlsx?${v.toString()}`,{method:"GET",headers:{Authorization:`Bearer ${e}`}});if(!S.ok){let me=`Falha ao gerar planilha Excel (${S.status})`;try{const J=await S.json();J!=null&&J.error&&(me=J.error)}catch{}throw new Error(me)}const V=await S.blob(),P=S.headers.get("Content-Disposition")||"",z=/filename="?([^"]+)"?/i.exec(P),X=z?z[1]:`pulso-rmm-relatorio-executivo-${new Date().toISOString().slice(0,10)}.xlsx`;return{blob:V,filename:X}},auditExecutiveReportExport(e,o){return ie("/api/reports/executive/audit-export",{method:"POST",token:e,body:o})},getPowerSchedules(e){return ie("/api/power/schedules",{token:e})},createPowerShutdownSchedule(e,o){return ie("/api/power/schedules",{method:"POST",token:e,body:o})},updatePowerShutdownSchedule(e,o,i){return ie(`/api/power/schedules/${o}`,{method:"PUT",token:e,body:i})},deletePowerShutdownSchedule(e,o){return ie(`/api/power/schedules/${o}`,{method:"DELETE",token:e})},bulkShutdownPower(e,o){return ie("/api/power/bulk-shutdown",{method:"POST",token:e,body:o})},wakeMachine(e,o){return ie(`/api/machines/${o}/wake`,{method:"POST",token:e})},simulateAgentHeartbeat({agentUuid:e,agentToken:o,inventory:i,metrics:l}){return ie("/api/heartbeat",{method:"POST",headers:{"X-Agent-Uuid":e,"X-Agent-Token":o},body:{agent_version:"1.0.0",inventory:i,metrics:l}})}};function e1(e,o={}){const l=vc("/dashboard",{auth:{token:e},reconnection:!0});return o.onMachineUpdated&&l.on("machine:updated",o.onMachineUpdated),o.onMachineDeleted&&l.on("machine:deleted",o.onMachineDeleted),o.onAlertTriggered&&l.on("alert:triggered",o.onAlertTriggered),o.onTaskUpdated&&l.on("task:updated",o.onTaskUpdated),o.onAgentMessage&&l.on("agent:message",o.onAgentMessage),o.onAgentMessagesAck&&l.on("agent:messages_ack",o.onAgentMessagesAck),o.onAgentMessagesDelivered&&l.on("agent:messages_delivered",o.onAgentMessagesDelivered),o.onUnitsUpdated&&l.on("units:updated",o.onUnitsUpdated),o.onAuditCreated&&l.on("audit:created",o.onAuditCreated),o.onPoliciesUpdated&&l.on("policies:updated",o.onPoliciesUpdated),o.onPolicyMachineSynced&&l.on("policy:machine_synced",o.onPolicyMachineSynced),o.onRemoteConfigUpdated&&l.on("remote:config_updated",o.onRemoteConfigUpdated),o.onRemoteSessionUpdated&&l.on("remote:session_updated",o.onRemoteSessionUpdated),o.onRemoteMachineUpdated&&l.on("remote:machine_updated",o.onRemoteMachineUpdated),o.onNetworkDeviceUpdated&&l.on("network:device_updated",o.onNetworkDeviceUpdated),o.onNetworkDiscoveryCompleted&&l.on("network:discovery_completed",o.onNetworkDiscoveryCompleted),o.onNetworkAlert&&l.on("network:alert",o.onNetworkAlert),o.onNetworkProbeUpdated&&l.on("network:probe_updated",o.onNetworkProbeUpdated),o.onNetworkPrintUpdated&&l.on("network:print_updated",o.onNetworkPrintUpdated),o.onEnergyUpdated&&l.on("energy:updated",o.onEnergyUpdated),o.onPowerSchedulesUpdated&&l.on("power:schedules_updated",o.onPowerSchedulesUpdated),o.onMachineSoftwareUpdated&&l.on("machine:software_updated",o.onMachineSoftwareUpdated),o.onHealthThresholdsUpdated&&l.on("settings:health_thresholds_updated",o.onHealthThresholdsUpdated),o.onHardwareChanged&&l.on("inventory:hardware_changed",o.onHardwareChanged),o.onConnect&&l.on("connect",o.onConnect),o.onDisconnect&&l.on("disconnect",o.onDisconnect),l}function Ae({size:e=15,strokeWidth:o=1.65,children:i,...l}){return n.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:o,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...l,children:i})}function Ec({size:e=24}){return n.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[n.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"6",fill:"#2D6A4F"}),n.jsx("path",{d:"M7.5 12.25H10.2L11.55 8.5L13.35 15.5L14.7 12.25H16.75",stroke:"#FFFFFF",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]})}function Eu(e){return n.jsx(Ae,{...e,children:n.jsx("path",{d:"M12 5v14M5 12h14"})})}function wc(e){return n.jsxs(Ae,{...e,children:[n.jsx("path",{d:"M12 20h9"}),n.jsx("path",{d:"M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"})]})}function _i(e){return n.jsxs(Ae,{...e,children:[n.jsx("path",{d:"M3 6h18"}),n.jsx("path",{d:"M8 6V4h8v2"}),n.jsx("path",{d:"M19 6l-1 14H6L5 6"}),n.jsx("path",{d:"M10 11v6M14 11v6"})]})}function $n(e){return n.jsx(Ae,{...e,children:n.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})}function Pa(e){return n.jsx(Ae,{...e,children:n.jsx("path",{d:"M6 9l6 6 6-6"})})}function Cc(e){return n.jsx(Ae,{...e,children:n.jsx("path",{d:"M15 18l-6-6 6-6"})})}function dp(e){return n.jsx(Ae,{...e,children:n.jsx("path",{d:"M9 18l6-6-6-6"})})}function rm(e){return n.jsxs(Ae,{...e,children:[n.jsx("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),n.jsx("path",{d:"M3 3v5h5"})]})}function nm(e){return n.jsxs(Ae,{...e,children:[n.jsx("path",{d:"M12 3v12"}),n.jsx("path",{d:"M7 10l5 5 5-5"}),n.jsx("path",{d:"M5 20h14"})]})}function up(e){return n.jsxs(Ae,{...e,children:[n.jsx("path",{d:"M12 16V7"}),n.jsx("path",{d:"M8.5 10.5L12 7l3.5 3.5"}),n.jsx("path",{d:"M20 16.5A4.5 4.5 0 0 0 17.5 8h-1.26A6.5 6.5 0 1 0 4 14.5"})]})}function om(e){return n.jsxs(Ae,{...e,children:[n.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),n.jsx("path",{d:"M16 17l5-5-5-5"}),n.jsx("path",{d:"M21 12H9"})]})}function Fa(e){return n.jsxs(Ae,{...e,children:[n.jsx("circle",{cx:"11",cy:"11",r:"7"}),n.jsx("path",{d:"M20 20l-3.5-3.5"})]})}function t1(e){return n.jsxs(Ae,{...e,children:[n.jsx("circle",{cx:"12",cy:"12",r:"7"}),n.jsx("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3"})]})}function Zn(e){return n.jsxs(Ae,{...e,children:[n.jsx("path",{d:"M6 9V3h12v6"}),n.jsx("path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}),n.jsx("rect",{x:"6",y:"14",width:"12",height:"7",rx:"1"})]})}function $c(e){return n.jsxs(Ae,{...e,children:[n.jsx("path",{d:"M21 12a9 9 0 0 0-15.5-6.3L3 8"}),n.jsx("path",{d:"M3 3v5h5"}),n.jsx("path",{d:"M3 12a9 9 0 0 0 15.5 6.3L21 16"}),n.jsx("path",{d:"M21 21v-5h-5"})]})}function Ei(e){return n.jsx(Ae,{...e,children:n.jsx("path",{d:"M3 12h4l2.5-7 5 14 2.5-7h4"})})}function r1(e){return n.jsxs(Ae,{...e,children:[n.jsx("path",{d:"M4 17l6-6-6-6"}),n.jsx("path",{d:"M12 19h8"})]})}function n1(e){return n.jsxs(Ae,{...e,children:[n.jsx("path",{d:"M22 2L11 13"}),n.jsx("path",{d:"M22 2l-7 20-4-9-9-4 20-7z"})]})}function is(e){return n.jsxs(Ae,{...e,children:[n.jsx("path",{d:"M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"}),n.jsx("path",{d:"M12 9v4M12 17h.01"})]})}function o1(e){return n.jsxs(Ae,{...e,children:[n.jsx("path",{d:"M12 3l9 4.5-9 4.5-9-4.5L12 3z"}),n.jsx("path",{d:"M3 12l9 4.5 9-4.5"}),n.jsx("path",{d:"M3 16.5L12 21l9-4.5"})]})}function s1(e){return n.jsxs(Ae,{...e,children:[n.jsx("path",{d:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"}),n.jsx("circle",{cx:"7",cy:"7",r:"1.2",fill:"currentColor",stroke:"none"})]})}function i1(e){return n.jsxs(Ae,{...e,children:[n.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),n.jsx("path",{d:"M9 4v16"})]})}function Mg(e){return n.jsxs(Ae,{...e,children:[n.jsx("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),n.jsx("circle",{cx:"12",cy:"12",r:"3"})]})}function zg(e){return n.jsxs(Ae,{...e,children:[n.jsx("path",{d:"M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94"}),n.jsx("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"}),n.jsx("path",{d:"M14.12 14.12a3 3 0 1 1-4.24-4.24"}),n.jsx("path",{d:"M2 2l20 20"})]})}function Rc(e){return n.jsxs(Ae,{...e,children:[n.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),n.jsx("path",{d:"M9 12l2 2 4-4"})]})}function Da(e){return n.jsxs(Ae,{...e,children:[n.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),n.jsx("path",{d:"M8 21h8M12 17v4"})]})}function ji(e){return n.jsxs(Ae,{...e,children:[n.jsx("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2"}),n.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function dn(e){return n.jsx(Ae,{...e,children:n.jsx("path",{d:"M20 6L9 17l-5-5"})})}function Ic(e){return n.jsxs(Ae,{...e,children:[n.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),n.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}function Ms(e){return n.jsx(Ae,{...e,children:n.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})})}function ko(e){return n.jsxs(Ae,{...e,children:[n.jsx("path",{d:"M12 2v10"}),n.jsx("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"})]})}function Ip(e){return n.jsxs(Ae,{...e,children:[n.jsx("path",{d:"M22 12H2"}),n.jsx("path",{d:"M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}),n.jsx("circle",{cx:"6",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"}),n.jsx("circle",{cx:"10",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"})]})}function Lg(e){return n.jsxs(Ae,{...e,children:[n.jsx("path",{d:"M5 12.55a11 11 0 0 1 14.08 0"}),n.jsx("path",{d:"M8.53 16.11a6 6 0 0 1 6.95 0"}),n.jsx("circle",{cx:"12",cy:"19.5",r:"0.9",fill:"currentColor",stroke:"none"})]})}function a1(e){return n.jsxs(Ae,{...e,children:[n.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),n.jsx("rect",{x:"9.5",y:"9.5",width:"5",height:"5",rx:"0.5"}),n.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})}function Og(e){return n.jsxs(Ae,{...e,children:[n.jsx("path",{d:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"}),n.jsx("path",{d:"M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"})]})}function as(e){return n.jsxs(Ae,{...e,children:[n.jsx("circle",{cx:"12",cy:"12",r:"9"}),n.jsx("path",{d:"M12 7v5l3 2"})]})}function Cu(e){return n.jsxs(Ae,{...e,children:[n.jsx("path",{d:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z"}),n.jsx("path",{d:"M9 4v14M15 6v14"})]})}function $u(e){return n.jsxs(Ae,{...e,children:[n.jsx("rect",{x:"5",y:"4",width:"14",height:"17",rx:"2"}),n.jsx("path",{d:"M9 4V2.8A1 1 0 0 1 10 2h4a1 1 0 0 1 1 1V4"}),n.jsx("path",{d:"M9 10h6M9 14h6M9 18h4"})]})}function sm(e){return n.jsxs(Ae,{...e,children:[n.jsx("path",{d:"M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),n.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]})}function Ru(e){return n.jsxs(Ae,{...e,children:[n.jsx("circle",{cx:"12",cy:"12",r:"3"}),n.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"})]})}function Cw(e){return n.jsxs(Ae,{...e,children:[n.jsx("path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}),n.jsx("circle",{cx:"9",cy:"7",r:"4"}),n.jsx("path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}),n.jsx("path",{d:"M16 3.13a4 4 0 0 1 0 7.75"})]})}function l1(e){return n.jsxs(Ae,{...e,children:[n.jsx("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),n.jsx("path",{d:"M21 2l-9.6 9.6"}),n.jsx("path",{d:"M15.5 7.5l3 3L22 7l-3-3"})]})}function c1(e){return n.jsxs(Ae,{...e,children:[n.jsx("circle",{cx:"12",cy:"12",r:"9"}),n.jsx("path",{d:"M5.6 5.6l12.8 12.8"})]})}function $w(e){return n.jsxs(Ae,{...e,children:[n.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"1.5"}),n.jsx("path",{d:"M9 21v-4h6v4"}),n.jsx("path",{d:"M8 7h1.5M14.5 7H16M8 11h1.5M14.5 11H16"})]})}function d1(e){return n.jsxs(Ae,{...e,children:[n.jsx("polygon",{points:"7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"}),n.jsx("path",{d:"M12 8v4M12 16h.01"})]})}function im(e){return n.jsx(Ae,{...e,children:n.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})}function u1(e){return n.jsxs(Ae,{...e,children:[n.jsx("circle",{cx:"12",cy:"12",r:"9"}),n.jsx("path",{d:"M8.5 12.5l2.3 2.3 4.7-5.1"})]})}function va(e){return n.jsxs(Ae,{...e,children:[n.jsx("rect",{x:"2.5",y:"4.5",width:"19",height:"13",rx:"2"}),n.jsx("path",{d:"M8 20.5h8M12 17.5v3"})]})}function Rw(e){return n.jsxs(Ae,{...e,children:[n.jsx("rect",{x:"6.5",y:"5",width:"3.5",height:"14",rx:"1"}),n.jsx("rect",{x:"14",y:"5",width:"3.5",height:"14",rx:"1"})]})}function Iw(e){return n.jsx(Ae,{...e,children:n.jsx("polygon",{points:"7 5 19 12 7 19 7 5"})})}function Aw(e){return n.jsxs(Ae,{...e,children:[n.jsx("circle",{cx:"12",cy:"12",r:"4"}),n.jsx("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"})]})}function Tw(e){return n.jsx(Ae,{...e,children:n.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})}function Iu(e){return n.jsxs(Ae,{...e,children:[n.jsx("path",{d:"M13 4h4a2 2 0 0 1 2 2v14"}),n.jsx("path",{d:"M2 20h20"}),n.jsx("path",{d:"M13 20V4.5a1 1 0 0 0-1.26-.97L5.74 5.1A1 1 0 0 0 5 6.07V20"}),n.jsx("circle",{cx:"10.2",cy:"12",r:"0.8",fill:"currentColor",stroke:"none"})]})}function p1(e){return n.jsxs(Ae,{...e,children:[n.jsx("path",{d:"M18 6L7 17l-5-5"}),n.jsx("path",{d:"M22 10l-7.5 7.5L13 16"})]})}function Pw(e){return n.jsxs(Ae,{...e,children:[n.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),n.jsx("path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07"}),n.jsx("path",{d:"M19.07 4.93a10 10 0 0 1 0 14.14"})]})}function Mw(e){return n.jsxs(Ae,{...e,children:[n.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),n.jsx("path",{d:"M22 9l-6 6M16 9l6 6"})]})}function zw(e){return n.jsxs(Ae,{...e,children:[n.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),n.jsx("path",{d:"M15 4v16"})]})}function am(e){return n.jsx(Ae,{...e,children:n.jsx("path",{d:"M4 7h16M4 12h16M4 17h16"})})}const f1=Bs`
  0% { stroke-dashoffset: 36; }
  100% { stroke-dashoffset: 0; }
`,h1=N.div`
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
`,m1=N.section`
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
`,g1=N.header`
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
`,x1=N.div`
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
`,y1=N.div`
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
`,b1=N.div`
  display: grid;
  grid-template-columns: 164px 1fr 196px;
  align-items: center;
  gap: 0;

  @media (max-width: 1120px) {
    grid-template-columns: 146px 1fr 172px;
  }
`,v1=N.div`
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
`,w1=N.svg`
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
    animation: ${f1} 3.2s linear infinite;
  }
`,S1=N.div`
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
`,j1=N.div`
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
`,N1=N.main`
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
`,k1=N.header`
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
`,_1=N.div`
  width: 100%;
  max-width: 380px;
  margin: auto;
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  gap: 22px;
`,E1=N.div`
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
`,C1=N.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,lm=N.div`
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
`,$1=N.button`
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
`;const I1=N.footer`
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
`;function A1({onAuthenticated:e,sessionNotice:o=""}){const[i,l]=y.useState(""),[u,p]=y.useState(""),[m,v]=y.useState(!1),[S,V]=y.useState(!1),[P,z]=y.useState(""),[X,me]=y.useState("checking"),J=!1;y.useEffect(()=>{let K=!0;const k=new AbortController;return fetch("/api/health",{signal:k.signal}).then($=>$.ok?$.json():Promise.reject(new Error("HTTP"))).then($=>{K&&me(($==null?void 0:$.status)==="ok"?"ok":"down")}).catch(()=>{K&&me("down")}),()=>{K=!1,k.abort()}},[]);async function Z(K){K.preventDefault(),z("");const k=i.trim();if(!k||!u){z("Informe seu e-mail e senha para continuar.");return}V(!0);try{await e(k,u)}catch($){z(($==null?void 0:$.message)||"Não foi possível autenticar. Verifique e-mail e senha.")}finally{V(!1)}}const L=X==="ok"?{color:"#2D6A4F",label:"Serviço Pulso RMM operacional"}:X==="down"?{color:"#C81E1E",label:"Servidor de API indisponível no momento"}:{color:"#7B857F",label:"Verificando disponibilidade da API..."};return n.jsxs(h1,{children:[n.jsxs(m1,{"aria-label":"Visão geral do Pulso RMM",children:[n.jsxs(g1,{children:[n.jsxs("div",{className:"brand-left",children:[n.jsx(Ec,{size:28}),n.jsx("span",{className:"brand-name",children:"Pulso RMM"})]}),n.jsx("span",{className:"brand-org",children:"Monitoramento & Gestão de Estações"})]}),n.jsxs(x1,{children:[n.jsxs("h1",{children:["Monitoramento de estações em tempo real."," ",n.jsx("span",{className:"muted",children:"Inventário, telemetria e suporte remoto."})]}),n.jsxs(y1,{role:"img","aria-label":"Esquema da arquitetura de telemetria entre a central Pulso RMM e estações monitoradas",children:[n.jsxs("div",{className:"topo-head",children:[n.jsx("span",{children:"Arquitetura de comunicação autenticada"}),n.jsx("span",{className:"topo-proto",children:"HMAC-SHA256 · OTA"})]}),n.jsxs(b1,{children:[n.jsxs(v1,{children:[n.jsx("span",{className:"hub-icon",children:n.jsx(Rc,{size:17})}),n.jsx("div",{className:"hub-title",children:"Central TI"}),n.jsx("div",{className:"hub-sub",children:"API · Socket.io"})]}),n.jsxs(w1,{viewBox:"0 0 180 156",preserveAspectRatio:"none","aria-hidden":"true",children:[n.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),n.jsx("path",{className:"base-line",d:"M 0 78 L 180 78"}),n.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 130, 180 130"}),n.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),n.jsx("path",{className:"pulse-line",d:"M 0 78 L 180 78",style:{animationDelay:"0.9s"}}),n.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 130, 180 130",style:{animationDelay:"1.8s"}})]}),n.jsxs(S1,{children:[n.jsxs(Au,{children:[n.jsxs("span",{className:"ep-left",children:[n.jsx("span",{className:"ep-icon",children:n.jsx(Da,{size:14})}),n.jsx("span",{children:"Recepção"})]}),n.jsx("span",{className:"ep-tag",children:"REC"})]}),n.jsxs(Au,{children:[n.jsxs("span",{className:"ep-left",children:[n.jsx("span",{className:"ep-icon",children:n.jsx(Da,{size:14})}),n.jsx("span",{children:"Consultórios"})]}),n.jsx("span",{className:"ep-tag",children:"CONS"})]}),n.jsxs(Au,{children:[n.jsxs("span",{className:"ep-left",children:[n.jsx("span",{className:"ep-icon",children:n.jsx(Da,{size:14})}),n.jsx("span",{children:"Farmácia"})]}),n.jsx("span",{className:"ep-tag",children:"FARM"})]})]})]})]})]}),n.jsxs(j1,{children:[n.jsxs("div",{className:"pillar",children:[n.jsx("span",{className:"p-title",children:"Telemetria contínua"}),n.jsx("span",{className:"p-desc",children:"Agente Windows nativo em segundo plano sem interromper o atendimento."})]}),n.jsxs("div",{className:"pillar",children:[n.jsx("span",{className:"p-title",children:"Manutenção homologada"}),n.jsx("span",{className:"p-desc",children:"Catálogo de tarefas assinadas por estação e atualizações SHA-256."})]}),n.jsxs("div",{className:"pillar",children:[n.jsx("span",{className:"p-title",children:"Auditoria e LGPD"}),n.jsx("span",{className:"p-desc",children:"Controle por perfil técnico com registro completo das operações."})]})]})]}),n.jsxs(N1,{"aria-label":"Autenticação do painel Pulso RMM",children:[n.jsxs(k1,{children:[n.jsx(Ec,{size:28}),n.jsxs("div",{children:[n.jsx("div",{className:"m-title",children:"Pulso RMM"}),n.jsx("div",{className:"m-sub",children:"Monitoramento & Gestão de Estações"})]})]}),n.jsxs(_1,{children:[n.jsxs(E1,{children:[n.jsx("h2",{children:"Entrar no painel"}),n.jsx("p",{children:"Use sua conta autorizada pela equipe de TI."})]}),(P||o)&&n.jsxs(R1,{role:"alert",children:[n.jsx("span",{className:"err-icon",children:n.jsx(is,{size:16})}),n.jsx("span",{children:P||o})]}),n.jsxs(C1,{onSubmit:Z,noValidate:!0,children:[n.jsxs(lm,{children:[n.jsx("label",{htmlFor:"rmm-login-email",children:"E-mail"}),n.jsx("div",{className:"input-box",children:n.jsx("input",{id:"rmm-login-email",type:"email",autoComplete:"username",placeholder:"nome@dominio.com",value:i,onChange:K=>l(K.target.value),disabled:S,required:!0})})]}),n.jsxs(lm,{$hasToggle:!0,children:[n.jsx("label",{htmlFor:"rmm-login-password",children:"Senha"}),n.jsxs("div",{className:"input-box",children:[n.jsx("input",{id:"rmm-login-password",type:m?"text":"password",autoComplete:"current-password",placeholder:"Digite sua senha",value:u,onChange:K=>p(K.target.value),disabled:S,required:!0}),n.jsx("button",{type:"button",className:"pw-toggle",onClick:()=>v(K=>!K),"aria-label":m?"Ocultar senha":"Exibir senha","aria-pressed":m,disabled:S,children:m?n.jsx(zg,{size:17}):n.jsx(Mg,{size:17})})]})]}),n.jsx($1,{type:"submit",disabled:S,children:S?"Validando credenciais...":"Entrar no painel"})]}),J]}),n.jsxs(I1,{children:[n.jsxs("div",{className:"health-row",children:[n.jsx("span",{className:"health-dot",style:{background:L.color}}),n.jsx("span",{children:L.label})]}),n.jsx("p",{className:"audit-line",children:"Sessões, comandos remotos e alterações de infraestrutura são registrados em trilha de auditoria conforme a LGPD."})]})]})]})}const cm=86400,T1=180,P1=[{id:"ALL",label:"Todos"},{id:"ONLINE",label:"Online"},{id:"WARNING",label:"Atenção"},{id:"CRITICAL",label:"Crítico"},{id:"OFFLINE",label:"Offline"},{id:"OFFLINE_24H",label:"Offline >24h"},{id:"IDLE",label:"Ociosos"},{id:"MESSAGES",label:"Mensagens"}],$t={NORMAL:{key:"NORMAL",accent:"#2D6A4F",beacon:"#2D6A4F",text:"#1B4332",bg:"rgba(255, 255, 255, 0.88)",pillBg:"rgba(45, 106, 79, 0.10)",border:"rgba(30, 36, 32, 0.13)",emissive:1.35},WARNING:{key:"WARNING",accent:"#B45309",beacon:"#D97706",text:"#92400E",bg:"rgba(255, 252, 245, 0.96)",pillBg:"rgba(180, 83, 9, 0.11)",border:"rgba(180, 83, 9, 0.36)",emissive:1.85},CRITICAL:{key:"CRITICAL",accent:"#C81E1E",beacon:"#DC2626",text:"#991B1B",bg:"rgba(255, 250, 250, 0.97)",pillBg:"rgba(200, 30, 30, 0.11)",border:"rgba(200, 30, 30, 0.42)",emissive:2.3},OFFLINE:{key:"OFFLINE",accent:"#64748B",beacon:"#475569",text:"#475569",bg:"rgba(248, 250, 252, 0.91)",pillBg:"rgba(100, 116, 139, 0.11)",border:"rgba(100, 116, 139, 0.28)",emissive:0},OFFLINE_24H:{key:"OFFLINE_24H",accent:"#C2410C",beacon:"#EA580C",text:"#9A3412",bg:"rgba(255, 248, 241, 0.97)",pillBg:"rgba(234, 88, 12, 0.13)",border:"rgba(234, 88, 12, 0.48)",emissive:0}},Lw="#2563EB",Ma="#0F766E",Ow="#475569",Fg={DESKTOP:"Desktop",LAPTOP:"Notebook",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",SERVER:"Servidor",UNKNOWN:"Desktop"},M1=[{value:"DESKTOP",label:"Desktop"},{value:"LAPTOP",label:"Notebook"},{value:"MINI_PC",label:"Mini PC"},{value:"ALL_IN_ONE",label:"All-in-One"},{value:"SERVER",label:"Servidor"}];function Sc(e={}){const o=String((e==null?void 0:e.inferred_chassis)||(e==null?void 0:e.chassis_type)||"").trim().toUpperCase().replace(/[\s-]+/g,"_");if(o&&o!=="UNKNOWN"&&Fg[o])return o;if(Number(e==null?void 0:e.battery_present)===1||(e==null?void 0:e.battery_present)===!0)return"LAPTOP";const i=`${(e==null?void 0:e.manufacturer)||""} ${(e==null?void 0:e.model)||""} ${(e==null?void 0:e.cpu_model)||""}`.toLowerCase();return/\b(poweredge|proliant|thinksystem|primergy|server|xeon)\b/.test(i)?"SERVER":/\b(all[- ]?in[- ]?one|aio|optiplex\s*\d{3,4}\s*aio|proone|thinkcentre\s*neo\s*\d+a)\b/.test(i)?"ALL_IN_ONE":/\b(micro|tiny|mini\b|mff|dm\b|nuc|elitedesk\s*\d+\s*mini|prodesk\s*\d+\s*mini|optiplex\s*\d+\s*micro|thinkcentre\s*m\d+q)\b/.test(i)?"MINI_PC":/\b(latitude|thinkpad|ideapad|inspiron\s*1[34567]|vostro\s*3[45]|probook|elitebook|pavilion\s*1|book|notebook|laptop|vivobook|zenbook|aspire\s*[357]|galaxy\s*book)\b/.test(i)||/\bi[3579]-\d{4,5}[upy]\b|\bryzen\s*[3579]\s*\d{4}[uh]\b/i.test(String((e==null?void 0:e.cpu_model)||""))?"LAPTOP":"DESKTOP"}function dm(e){const o=typeof e=="string"?String(e).trim().toUpperCase().replace(/[\s-]+/g,"_"):Sc(e);return Fg[o]||"Desktop"}const z1=[2,4,6,8,12,16,20,24,32,40,48,64,96,128,256];function L1(e={}){const o=Number((e==null?void 0:e.ram_total_mb)||0),i=o>0?o/1024:Number((e==null?void 0:e.ram_total_gb)||0);if(!Number.isFinite(i)||i<=0)return 0;for(const l of z1)if(i<=l+.25)return l;return Math.ceil(i/2)*2}function Tu(e){const o=Math.max(0,Math.floor(Number(e||0)));if(o<60)return"<1M";const i=Math.floor(o/60);if(i<60)return`${i}M`;const l=Math.floor(i/60);return l<48?`${l}H`:`${Math.floor(l/24)}D`}function Fw(e,o=14){const i=String(e||"ESTAÇÃO").trim();if(i.length<=o)return i;const l=i.match(/([-_]?\d{1,3})$/);if(l&&l[1].length<=4){const u=l[1],p=Math.max(5,o-u.length-1);return`${i.slice(0,p)}…${u}`}return`${i.slice(0,o-1)}…`}function Dg(e,o=Date.now()){const i=["NORMAL","WARNING","CRITICAL","OFFLINE"].includes(e==null?void 0:e.health_status)?e.health_status:"NORMAL",l=i==="OFFLINE",u=e!=null&&e.last_seen_at?Date.parse(e.last_seen_at):NaN,p=Number.isFinite(u),m=l&&p?Math.max(0,Math.floor((o-u)/1e3)):null,v=!!(l&&p&&m>=cm),S=Np(e==null?void 0:e.agent_version,"2.3.0"),V=e==null?void 0:e.idle_seconds,P=!l&&!S&&V!==null&&V!==void 0&&Number.isFinite(Number(V)),z=P?Math.max(0,Math.floor(Number(V))):null,X=!!(P&&z>=T1),me=!!(P&&z>=cm),J=Math.max(0,Math.floor(Number((e==null?void 0:e.pending_messages_count)||0))),Z=v?"OFFLINE_24H":i,L=$t[Z]||$t.NORMAL;let K="ONLINE",k="ONLINE";if(i==="CRITICAL")K="CRÍTICO",k="CRÍTICO";else if(i==="WARNING")K="ATENÇÃO",k="ATENÇÃO";else if(l)if(p){const q=Tu(m);K=`OFFLINE · ${q}`,k=v?`OFF · ${q}`:`OFFLINE · ${q}`}else K="OFFLINE",k="OFFLINE";else X&&(K="ONLINE · OCIOSO",k="OCIOSO");let $=15;return i==="CRITICAL"?$=90:v?$=72:i==="WARNING"?$=58:l?$=34:X&&($=24),J>0&&($+=50+Math.min(20,J*4)),{rawHealth:i,visualKey:Z,visual:L,isOnline:!l,isOffline:l,isOffline24h:v,hasValidLastSeen:p,offlineSeconds:m,offlineDurationShort:l&&p?Tu(m):null,hasReliableIdle:P,idleSeconds:z,idleDurationShort:P&&z>=60?Tu(z):null,isOnlineIdle:X,isIdle24h:me,pendingMessages:J,statusLabel:K,compactStatusLabel:k,priority:$}}function O1(e,o="ALL",i=Date.now()){if(!o||o==="ALL")return!0;const l=Dg(e,i);switch(o){case"ONLINE":return l.isOnline;case"WARNING":return l.rawHealth==="WARNING";case"CRITICAL":return l.rawHealth==="CRITICAL";case"OFFLINE":return l.isOffline;case"OFFLINE_24H":return l.isOffline24h;case"IDLE":return l.isOnlineIdle;case"MESSAGES":return l.pendingMessages>0;default:return!0}}function F1(e=[],o=Date.now()){const i={total:0,online:0,normal:0,warning:0,critical:0,offline:0,offline24h:0,idle:0,supportsIdleCount:0,withMessages:0,totalPendingMessages:0};for(const l of e){const u=Dg(l,o);i.total+=1,u.isOnline&&(i.online+=1),u.rawHealth==="NORMAL"?i.normal+=1:u.rawHealth==="WARNING"?i.warning+=1:u.rawHealth==="CRITICAL"?i.critical+=1:u.rawHealth==="OFFLINE"&&(i.offline+=1),u.isOffline24h&&(i.offline24h+=1),u.hasReliableIdle&&(i.supportsIdleCount+=1),u.isOnlineIdle&&(i.idle+=1),u.pendingMessages>0&&(i.withMessages+=1,i.totalPendingMessages+=u.pendingMessages)}return i}function D1(e,o){return ce(String(e??"")).localeCompare(ce(String(o??"")),"pt-BR",{sensitivity:"base",numeric:!0})}function Ac(e,o=i=>i){return Array.isArray(e)?[...e].sort((i,l)=>D1(o(i),o(l))):[]}const um=[{id:"DIAG",label:"Diagnóstico"},{id:"MAINT",label:"Manutenção"},{id:"SYSTEM",label:"Sistema e periféricos"}],B1={SYNC_TELEMETRY_NOW:{group:"DIAG",label:"Coletar telemetria",subtitle:"Atualiza CPU, RAM, disco e temperatura",Icon:Ei},COLLECT_NETWORK_DIAG:{group:"DIAG",label:"Diagnóstico de rede",subtitle:"IPv4, gateway, DNS e latência local",Icon:Lg},CHECK_DISK_HEALTH:{group:"DIAG",label:"Saúde do disco",subtitle:"Integridade física SMART e volume C:",Icon:Ip},LIST_TOP_PROCESSES:{group:"DIAG",label:"Top processos",subtitle:"Processos com maior uso de CPU e RAM",Icon:a1},RESTART_SPOOLER:{group:"MAINT",label:"Reiniciar spooler",subtitle:"Destrava o serviço e a fila de impressão",Icon:Zn},CLEAR_PRINT_QUEUE:{group:"MAINT",label:"Limpar fila de impressão",subtitle:"Cancela trabalhos travados sem reiniciar o Spooler",Icon:Zn},CLEAR_TEMP_CACHE:{group:"MAINT",label:"Limpar temporários",subtitle:"Remove cache obsoleto sem tocar arquivos",Icon:Og},FLUSH_DNS_WINSOCK:{group:"MAINT",label:"Limpar cache DNS",subtitle:"Renova a tabela de resolução de nomes",Icon:$c},UPDATE_AGENT:{group:"SYSTEM",label:"Atualizar agente (OTA)",subtitle:"Baixa, valida SHA-256 e atualiza em silêncio",Icon:up},INSTALL_APPROVED_PRINTER:{group:"SYSTEM",label:"Instalar impressora",subtitle:"Mapeia impressora de rede homologada",Icon:Zn},REBOOT_WORKSTATION:{group:"SYSTEM",label:"Reiniciar estação",subtitle:"Aviso de 30s na tela antes de reiniciar",Icon:ko},SHUTDOWN_WORKSTATION:{group:"SYSTEM",label:"Desligar estação",subtitle:"Aviso na tela antes de desligar (Admin N2)",Icon:ko}};function wa(e){const o=B1[e==null?void 0:e.code];return o||{group:(e==null?void 0:e.riskLevel)==="HIGH"?"SYSTEM":"MAINT",label:ce((e==null?void 0:e.title)||(e==null?void 0:e.code)||"Tarefa remota"),subtitle:ce((e==null?void 0:e.description)||"Comando remoto homologado"),Icon:r1}}const H1=Bs`
  from { opacity: 0; }
  to { opacity: 1; }
`,U1=Bs`
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,Ap=Bs`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.82); }
`,W1={NORMAL:"Online",WARNING:"Atenção",CRITICAL:"Crítico",OFFLINE:"Offline"};function pm(e){const o=String(e||"2.3.0").trim(),i=o.match(/(\d+\.\d+(?:\.\d+)?)/);return i?`v${i[1]}`:`v${o}`}function Xl(e,o=80,i=92){return e>=i?de.colors.status.CRITICAL:e>=o?de.colors.status.WARNING:de.colors.textPrimary}function Jl(e,o=80,i=92,l=de.colors.brandPrimary){return e>=i?de.colors.status.CRITICAL:e>=o?de.colors.status.WARNING:l}const fm=N.aside`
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
`,hm=N.header`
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
`,V1=N.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`,G1=N.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
`,mm=N.span`
  font-family: ${({theme:e})=>e.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.72rem;
  font-weight: 600;
  color: ${({theme:e})=>e.colors.textSecondary};
  white-space: nowrap;
`,gm=N.span`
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
`,q1=N.div`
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
`,xm=N.h2`
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: ${({theme:e})=>e.colors.textPrimary};
  line-height: 1.18;
  word-break: break-word;

  @media (max-height: 700px) {
    font-size: 1.06rem;
  }
`,ym=N.div`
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
`,bm=N.button`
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
`,K1=N.select`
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
`,Y1=N.div`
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
`,Q1=N.div`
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
`,X1=N.div`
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
`,J1=N.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`,Z1=N.div`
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
`,Zl=N.button`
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
`,eb=N.div`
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
`,tb=N.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding-bottom: 9px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
`,ec=N.div`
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
`,nb=N.dl`
  display: flex;
  flex-direction: column;
  margin: 0;
`,Xn=N.div`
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
`,ob=N.div`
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
`,sb=N.button`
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
`,vm=N.div`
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
`,wm=N.div`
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
`,ib=N.div`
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
`,ab=N.div`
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
`,lb=N.div`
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
`,cb=N.div`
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
`,db=N.div`
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
`,Sm=N.button`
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
`,ub=N.section`
  display: flex;
  flex-direction: column;
  gap: 3px;
`,pb=N.div`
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
`,fb=N.div`
  display: flex;
  flex-direction: column;
`,hb=N.button`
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
`,mb=N.div`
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
`,gb=N.div`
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
`,xb=N.div`
  display: flex;
  flex-direction: column;
  align-items: ${({$fromTi:e})=>e?"flex-end":"flex-start"};
`,yb=N.div`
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
`,bb=N.form`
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
  animation: ${H1} 160ms ease-out;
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
  animation: ${U1} 190ms cubic-bezier(0.2, 0.8, 0.2, 1);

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
`,vb=N.ol`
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
`,jm=N.div`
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
`,wb=N.dl`
  margin: 0;
  padding: 4px 14px;
  border-radius: 9px;
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  max-height: 260px;
  overflow-y: auto;
`,Sb=N.div`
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
`,jb=N.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  max-height: 260px;
  overflow-y: auto;
`,Nb=N.label`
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
`,gi=N.div`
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
`,Cr=N.button`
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
`;function Ea(e,o=!0){const i=Math.max(0,Math.floor(Number(e||0)));if(i<60)return`${i}s`;const l=Math.floor(i/60),u=i%60;if(l<60)return o&&u>0?`${l}m ${u}s`:`${l} min`;const p=Math.floor(l/60),m=l%60;if(p<24)return m>0?`${p}h ${m}m`:`${p}h`;const v=Math.floor(p/24),S=p%24;return S>0?`${v}d ${S}h`:`${v} dia(s)`}function kb(e){const o=ce(e||"").trim();if(!o)return{structured:!1,items:[],message:""};const i=o.split("|").map(p=>p.trim()).filter(Boolean),l=[];let u=i.length>=2;for(const p of i){const m=p.indexOf(":");m>0&&m<36&&m<p.length-1?l.push({label:p.slice(0,m).trim(),value:p.slice(m+1).trim()}):u=!1}return u&&l.length>=2?{structured:!0,items:l,message:o}:{structured:!1,items:[],message:o}}function Nm(e){return e==="FAILED"?{label:"Falha",tone:"danger",color:de.colors.status.CRITICAL,bg:de.colors.statusBg.CRITICAL,lead:"A tarefa retornou erro durante a execução"}:e==="EXPIRED"?{label:"Expirado",tone:"danger",color:de.colors.status.CRITICAL,bg:de.colors.statusBg.CRITICAL,lead:"Tempo limite atingido sem resposta do agente"}:e==="RUNNING"?{label:"Executando",tone:"brand",color:de.colors.brandPrimary,bg:"rgba(45, 106, 79, 0.1)",lead:"Enviando ordem assinada ao agente Windows"}:e==="DISPATCHED"||e==="PENDING"?{label:"Na fila do agente",tone:"warning",color:de.colors.status.WARNING,bg:de.colors.statusBg.WARNING,lead:"Aguardando retorno real do equipamento"}:{label:"Concluído",tone:"ok",color:de.colors.status.NORMAL,bg:de.colors.statusBg.NORMAL,lead:"Execução concluída com sucesso"}}function _b({telemetryHistory:e=[]}){const o=Array.isArray(e)&&e.length>=2,{cpuPath:i,cpuAreaPath:l,ramPath:u,lastCpuPt:p}=y.useMemo(()=>{if(!o)return{cpuPath:"",cpuAreaPath:"",ramPath:"",lastCpuPt:null};const m=e.slice(0,14).reverse(),v=400,S=36,V=(v-6)/Math.max(1,m.length-1),P=L=>m.map((K,k)=>{const $=Math.min(100,Math.max(0,Number(K[L]||0)));return{x:Number((k*V+2).toFixed(1)),y:Number((S-$/100*(S-8)-4).toFixed(1))}}),z=P("cpu_usage_pct"),X=P("ram_usage_pct"),me=L=>L.map((K,k)=>`${k===0?"M":"L"}${K.x},${K.y}`).join(" "),J=me(z),Z=`${J} L${z[z.length-1].x},${S} L${z[0].x},${S} Z`;return{cpuPath:J,cpuAreaPath:Z,ramPath:me(X),lastCpuPt:z[z.length-1]}},[o,e]);return n.jsxs(rb,{children:[n.jsxs("div",{className:"spark-head",children:[n.jsxs("span",{children:["Histórico de uso (",e.length,")"]}),n.jsxs("div",{className:"spark-legend",children:[n.jsxs("span",{children:[n.jsx("i",{style:{background:de.colors.brandPrimary}})," CPU"]}),n.jsxs("span",{children:[n.jsx("i",{style:{background:de.colors.status.OFFLINE}})," RAM"]})]})]}),o?n.jsxs("svg",{width:"100%",height:"36",viewBox:"0 0 400 36",preserveAspectRatio:"xMidYMid meet",children:[n.jsx("defs",{children:n.jsxs("linearGradient",{id:"pulsoCpuGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[n.jsx("stop",{offset:"0%",stopColor:"#2D6A4F",stopOpacity:"0.2"}),n.jsx("stop",{offset:"100%",stopColor:"#2D6A4F",stopOpacity:"0.01"})]})}),n.jsx("line",{x1:"0",y1:"12",x2:"400",y2:"12",stroke:"rgba(30,36,32,0.06)"}),n.jsx("line",{x1:"0",y1:"24",x2:"400",y2:"24",stroke:"rgba(30,36,32,0.06)"}),n.jsx("path",{d:l,fill:"url(#pulsoCpuGrad)"}),n.jsx("path",{d:u,fill:"none",stroke:"#64748B",strokeWidth:"1.4",strokeDasharray:"3 2"}),n.jsx("path",{d:i,fill:"none",stroke:"#2D6A4F",strokeWidth:"1.9"}),p&&n.jsx("circle",{cx:p.x,cy:p.y,r:"3",fill:"#2D6A4F"})]}):n.jsx("span",{className:"spark-empty",children:"Aguardando ao menos 2 leituras reais para traçar a série temporal."})]})}const Eb=["Suporte ao usuário","Configuração de impressora","Verificação de rede / internet","Manutenção preventiva"];function km(e){if(!e||e.require_session_reason===void 0||e.require_session_reason===null)return!0;const o=e.require_session_reason;if(typeof o=="boolean")return o;if(typeof o=="string"){const i=o.trim().toLowerCase();return i==="true"||Number(i)===1}return!!Number(o)}function tc(e){const o=String(e||"").replace(/\s+/g,"");return o?/^\d{9}$/.test(o)?`${o.slice(0,3)} ${o.slice(3,6)} ${o.slice(6)}`:o:"—"}function Cb({token:e=null,diagnostics:o,units:i=[],chatMessages:l=[],taskCatalog:u=[],currentUser:p,requestedTab:m=null,policySyncNonce:v=0,remoteSyncNonce:S=0,energySyncNonce:V=0,softwareSyncNonce:P=0,healthThresholds:z=null,onManageMachinePolicies:X=null,onOpenRemoteSettings:me=null,onOpenMachineAudit:J=null,onDispatchTask:Z,onLoadPrinters:L,onRefreshTelemetryNow:K,onUpdateMachineAgent:k,onSendMessage:$,onAckMessages:q=null,onUpdateLocation:G,onDeleteMachine:ge,onFocusCamera:te,onClose:ye=null}){var Jt,tt,tn,Dn,Io,bn,Wr,ps,uo,wr,Ar,Sr,jr;const[A,We]=y.useState(null),[ve,Le]=y.useState(null),[ae,Oe]=y.useState(null),[it,F]=y.useState(""),[Te,T]=y.useState(null),[W,R]=y.useState(!1),[g,H]=y.useState({idle:"",active:""}),[ue,pe]=y.useState(!1),[je,Pe]=y.useState(!1),[le,xe]=y.useState({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),[He,Fe]=y.useState(!1),[Rt,ft]=y.useState(""),[Ft,Ke]=y.useState(!1),[Ge,Xe]=y.useState(null),[Ue,Vt]=y.useState(null),[U,De]=y.useState(null),[Ye,_t]=y.useState("ALL"),[Ze,nr]=y.useState(!1),[nt,It]=y.useState("DIAG"),[jt,Rr]=y.useState({loading:!1,items:[],updatedAt:null,loadedMachineId:null,error:""}),[or,Mt]=y.useState(""),[zt,Yr]=y.useState("ALL"),[Dr,br]=y.useState(!1),[At,Qr]=y.useState(null),[fn,An]=y.useState(Date.now()),[et,Y]=y.useState(null),[Ve,ht]=y.useState({open:!1,task:null,reason:"",delaySeconds:60,hostVerify:"",error:""}),[Us,Tn]=y.useState({busy:!1,okText:"",errText:""}),[to,hn]=y.useState(!1),ro=y.useRef(null),Pn=y.useRef(null),mn=y.useRef(null),Mn=y.useRef(0),no=y.useRef(0);function sr(){no.current=Mn.current,Vt(null)}y.useEffect(()=>{const w=setInterval(()=>An(Date.now()),1e3);return()=>clearInterval(w)},[]);const bt=((Jt=o==null?void 0:o.machine)==null?void 0:Jt.id)||null;y.useEffect(()=>{Tn({busy:!1,okText:"",errText:""})},[bt]),y.useEffect(()=>{if(!e||!bt){Le(null);return}let w=!1;return Ce.getMachineEffectivePolicy(e,bt).then(B=>{w||Le(B||null)}).catch(()=>{w||Le(null)}),()=>{w=!0}},[e,bt,v]),y.useEffect(()=>{if(!e||!bt){T(null),R(!1);return}let w=!1;return Ce.getMachineEnergyDetail(e,bt,30).then(B=>{var ee,Ie;w||(T(B||null),H({idle:((ee=B==null?void 0:B.calibration)==null?void 0:ee.custom_idle_watts)!=null?String(B.calibration.custom_idle_watts):"",active:((Ie=B==null?void 0:B.calibration)==null?void 0:Ie.custom_active_watts)!=null?String(B.calibration.custom_active_watts):""}))}).catch(()=>{w||T(null)}),()=>{w=!0}},[e,bt,V]),y.useEffect(()=>{if(!e||!bt){Oe(null),F("");return}let w=!1;return F(""),Ce.getMachineRemoteStatus(e,bt).then(B=>{w||(Oe(B||null),F(""),B&&!B.active_session&&xe(ee=>ee.open&&ee.step==="ACTIVE"&&!ee.busy?(Xe({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),{open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}):ee))}).catch(B=>{w||(Oe(null),F((B==null?void 0:B.message)||"Não foi possível consultar o status do acesso remoto."))}),()=>{w=!0}},[e,bt,S]),y.useEffect(()=>{xe({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1})},[bt]),y.useEffect(()=>{if(le.open&&le.step==="CONFIRM"){const w=setTimeout(()=>{var B;try{(B=Pn.current)==null||B.focus()}catch{}},40);return()=>clearTimeout(w)}},[le.open,le.step]);async function Dt(){if(!(!e||!bt))try{const w=await Ce.getMachineRemoteStatus(e,bt);Oe(w||null),F("")}catch(w){F((w==null?void 0:w.message)||"Não foi possível consultar o status do acesso remoto.")}}async function oo(w){var Ie,re,$e;if(w&&w.preventDefault&&w.preventDefault(),!e||!bt)return;const B=km(ae),ee=le.reason.trim();if(B&&ee.length<5){xe(he=>({...he,error:"Informe o motivo ou número do chamado (mínimo 5 caracteres) para iniciar o acesso remoto — ou selecione um atalho rápido abaixo."}));try{(Ie=Pn.current)==null||Ie.focus()}catch{}return}xe(he=>({...he,busy:!0,error:""}));try{const he=await Ce.startRemoteSession(e,bt,{reason:ee});if(xe(qe=>({...qe,open:!0,step:"ACTIVE",busy:!1,error:"",session:he.session||null,connection:he.connection||null,showPassword:!1,copiedPass:!1})),Dt(),(re=he==null?void 0:he.connection)!=null&&re.launch_uri&&typeof window<"u"&&!(($e=window.navigator)!=null&&$e.webdriver))try{const qe=document.createElement("iframe");qe.style.display="none",qe.src=he.connection.launch_uri,document.body.appendChild(qe),setTimeout(()=>{try{qe.remove()}catch{}},2500)}catch{}}catch(he){xe(qe=>({...qe,busy:!1,error:he.message}))}}async function zn(w){if(!(!e||!w)){xe(B=>({...B,ending:!0,error:""}));try{await Ce.endRemoteSession(e,w),Oe(B=>B&&{...B,active_session:null}),xe({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),Xe({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),Dt()}catch(B){xe(ee=>({...ee,ending:!1,error:B.message}))}}}y.useEffect(()=>()=>{mn.current&&clearTimeout(mn.current)},[]);const Ln=!!(Ue||et!=null&&et.open||Ve.open||to||le.open);y.useEffect(()=>{if(!Ln)return;function w(B){B.key==="Escape"&&(Ue?sr():le.open?xe(ee=>({...ee,open:!1})):et!=null&&et.open?Y(null):Ve.open?ht({open:!1,task:null}):to&&hn(!1))}return window.addEventListener("keydown",w),()=>window.removeEventListener("keydown",w)},[Ln,Ue,et==null?void 0:et.open,Ve.open,to]),y.useEffect(()=>{nt==="CHAT"&&ro.current&&(ro.current.scrollTop=ro.current.scrollHeight)},[l.length,nt]);const vr=((tt=o==null?void 0:o.machine)==null?void 0:tt.id)||null,gn=Math.max(0,Number(((tn=o==null?void 0:o.machine)==null?void 0:tn.pending_messages_count)||0)),ls=y.useRef("");y.useEffect(()=>{br(!1),De(null),Mt(""),Yr("ALL"),ls.current=""},[vr]),y.useEffect(()=>{if(!e||!vr||Ze||nt!=="SOFTWARE")return;let w=!1;return Rr(B=>({...B,loading:B.loadedMachineId!==vr||B.items.length===0,error:""})),Ce.getMachineSoftware(e,vr).then(B=>{w||Rr({loading:!1,items:Array.isArray(B==null?void 0:B.items)?B.items:[],updatedAt:(B==null?void 0:B.software_updated_at)||null,loadedMachineId:vr,error:""})}).catch(B=>{w||Rr(ee=>({...ee,loading:!1,loadedMachineId:vr,error:(B==null?void 0:B.message)||"Não foi possível carregar os programas instalados."}))}),()=>{w=!0}},[e,vr,nt,Ze,P,(Dn=o==null?void 0:o.machine)==null?void 0:Dn.software_count,(Io=o==null?void 0:o.machine)==null?void 0:Io.software_updated_at]),y.useEffect(()=>{if(nt!=="CHAT"||Ze||!vr||gn<=0||!q||(p==null?void 0:p.role)==="VIEWER"||(p==null?void 0:p.role)==="DEMO")return;const w=`${vr}:${gn}:${l.length}`;ls.current!==w&&(ls.current=w,q(vr))},[nt,Ze,vr,gn,l.length,q,p==null?void 0:p.role]),y.useEffect(()=>{m!=null&&m.tab&&["DIAG","SOFTWARE","ACTIONS","CHAT"].includes(m.tab)&&(It(m.tab),nr(!1))},[m==null?void 0:m.nonce,m==null?void 0:m.tab]);const dt=((bn=o==null?void 0:o.tasks)==null?void 0:bn[0])||null;y.useEffect(()=>{if(!(!dt||!Ue)&&(Ue.taskId===dt.task_id||Ue.taskCode===dt.task_code&&Ue.status==="RUNNING")&&dt.output_summary){const w={...Ue,taskId:dt.task_id,status:dt.status||"COMPLETED",summary:ce(dt.output_summary),timestamp:new Date(dt.completed_at||dt.issued_at||Date.now()).toLocaleTimeString("pt-BR")};Vt(w),De(w),Xe({type:"ok",text:`${Ue.title}: ${ce(dt.output_summary)}`})}},[dt==null?void 0:dt.task_id,dt==null?void 0:dt.status,dt==null?void 0:dt.output_summary]);function so(w,B){var Ie;const ee=String(B||"").trim();ee&&((Ie=navigator==null?void 0:navigator.clipboard)!=null&&Ie.writeText&&navigator.clipboard.writeText(ee).catch(()=>{}),Qr(w),mn.current&&clearTimeout(mn.current),mn.current=setTimeout(()=>Qr(null),1800))}const Q=(o==null?void 0:o.machine)||null;if(!Q)return n.jsx(fm,{$collapsed:Ze,"aria-label":"Painel de diagnóstico da estação",children:n.jsxs(hm,{style:{borderBottom:"none"},children:[n.jsx(mm,{children:"Aguardando agentes"}),n.jsx(xm,{children:"Nenhuma estação selecionada"}),n.jsx(ym,{children:n.jsx("span",{className:"loc-text",style:{whiteSpace:"normal"},children:"Clique em um equipamento na maquete ou instale o Agente Windows para iniciar o monitoramento."})})]})});const{tasks:cs=[],telemetry:Xr=[],telemetryHistory:Ws=[]}=o,Br=Xr.length>0?Xr:Ws,ir=Br[0]||null,On=Number(Q.cpu_usage_pct)>0?Number(Q.cpu_usage_pct):Number((ir==null?void 0:ir.cpu_usage_pct)||0),io=Number(Q.ram_usage_pct)>0?Number(Q.ram_usage_pct):Number((ir==null?void 0:ir.ram_usage_pct)||0),ut=Number(Q.disk_usage_pct)>0?Number(Q.disk_usage_pct):Number((ir==null?void 0:ir.disk_usage_pct)||0),ar=Number(Q.temperature_c)>0?Number(Q.temperature_c):Number((ir==null?void 0:ir.temperature_c)||0),mt=de.colors.status[Q.health_status]||de.colors.status.NORMAL,ao=de.colors.statusBg[Q.health_status]||"rgba(30, 36, 32, 0.06)",Hr=Math.max(0,Number(Q.idle_seconds||0)),Fn=Q.health_status==="OFFLINE",lo=Q.last_seen_at?Math.max(0,Math.floor((fn-new Date(Q.last_seen_at).getTime())/1e3)):0,xn=Q.last_seen_at?Math.max(0,Math.floor((fn-new Date(Q.last_seen_at).getTime())/1e3)):0,lr=!Fn&&Hr>0?Hr+Math.min(xn,3):Hr,Jr=Np(Q.agent_version,"2.3.0"),pr=Ea(Q.uptime_seconds||0,!1),Zr=Fn?lo>=86400?{badge:"Inativo >24h",alertIcon:!0,color:de.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Desligado há ${Ea(lo)}`}:{badge:"Offline",alertIcon:!1,color:de.colors.status.OFFLINE,bg:de.colors.bgSurfaceSubtle,headline:`Desligado há ${Ea(lo)}`}:lr>=86400?{badge:"Inativo >24h",alertIcon:!0,color:de.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Sem interação há ${Ea(lr)}`}:Jr?{badge:pm(Q.agent_version||"2.2.0"),alertIcon:!1,color:de.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.07)",headline:"Agente desatualizado · atualização recomendada"}:lr<180?{badge:`Ligado ${pr}`,alertIcon:!1,color:de.colors.status.NORMAL,bg:de.colors.bgSurfaceSubtle,headline:"Em uso ativo agora"}:{badge:`Ligado ${pr}`,alertIcon:!1,color:de.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.06)",headline:`Ocioso há ${Ea(lr)}`};async function Eo(){Fe(!0),Xe(null);try{const w=await K(Q.id);Xe({type:"ok",text:w.message||"Telemetria atualizada em tempo real."})}catch(w){Xe({type:"err",text:`Falha na coleta: ${w.message}`})}finally{Fe(!1)}}async function Co(w){if(w.preventDefault(),!(!Rt.trim()||!$)){Ke(!0);try{await $(Q.id,Rt.trim()),Xe({type:"ok",text:`Mensagem enviada para ${Q.hostname}.`}),ft("")}catch(B){Xe({type:"err",text:`Falha ao enviar mensagem: ${B.message}`})}finally{Ke(!1)}}}async function fr(w){const B=w.target.value;if(!B||!G)return;const[ee,Ie]=B.split(":").map(Number);if(!(!ee||!Ie))try{await G(Q.id,{unitId:ee,sectorId:Ie}),br(!1),Xe({type:"ok",text:"Localização da estação atualizada."})}catch(re){Xe({type:"err",text:`Erro ao mover estação: ${re.message}`})}}async function co(w){if(w.code==="INSTALL_APPROVED_PRINTER"){en(w);return}if(w.code==="WAKE_ON_LAN"){await ds();return}if(w.code==="REBOOT_WORKSTATION"||w.code==="SHUTDOWN_WORKSTATION"){ht({open:!0,task:w,reason:"",delaySeconds:w.code==="SHUTDOWN_WORKSTATION"?60:30,hostVerify:"",error:""});return}await Ir(w)}async function Ir(w,B={}){var qe,gt;const Ie=wa(w).label||ce(w.title),re=++Mn.current,$e=Ne=>{De(Ne),no.current!==re&&Vt(Ne)};We(w.code),Xe({type:"busy",text:`Executando "${Ie}" em ${Q.hostname}...`});const he={taskId:null,taskCode:w.code,title:Ie,status:"RUNNING",summary:`Enviando "${Ie}" para o Agente Windows (${Q.ip_address})...`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:w,paramsRef:B};Vt(he),De(he);try{if(w.code==="SYNC_TELEMETRY_NOW"&&K){const xt=await K(Q.id),Gt=`Estação: ${Q.hostname} | IPv4: ${Q.ip_address} | CPU: ${On.toFixed(1)}% | RAM: ${io.toFixed(1)}% | Disco: ${ut.toFixed(1)}% | Temperatura: ${ar>0?`${ar.toFixed(1)}°C`:"N/D"}`;Xe({type:"ok",text:xt.message||Gt}),$e({taskId:`sync_${Date.now().toString().slice(-5)}`,taskCode:w.code,title:Ie,status:"COMPLETED",summary:Gt,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:w,paramsRef:B});return}if(w.code==="UPDATE_AGENT"&&k){const Gt=(await k(Q.id)).message||"Atualização OTA silenciosa despachada para o computador.";Xe({type:"ok",text:`${Ie}: ${Gt}`}),$e({taskId:`ota_${Date.now().toString().slice(-5)}`,taskCode:w.code,title:Ie,status:"COMPLETED",summary:Gt,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:w,paramsRef:B});return}const Ne=await Z({machineId:Q.id,taskCode:w.code,parameters:B}),Tt=((qe=Ne==null?void 0:Ne.task)==null?void 0:qe.status)||"DISPATCHED",Nt=Tt==="DISPATCHED"||Tt==="PENDING";Xe({type:Nt?"busy":Tt==="FAILED"?"err":"ok",text:Nt?`Ordem enfileirada para ${Q.hostname} (aguardando execução real do agente).`:`Retorno de ${Q.hostname}: ${ce(((gt=Ne==null?void 0:Ne.task)==null?void 0:gt.output_summary)||Tt)}`}),Ne!=null&&Ne.task&&$e({taskId:Ne.task.task_id,taskCode:Ne.task.task_code,title:Ie,status:Tt,summary:ce(Ne.task.output_summary)||"Ordem autenticada na fila do Agente Windows. O retorno real aparecerá automaticamente assim que a estação concluir a tarefa (TTL 120s).",timestamp:new Date(Ne.task.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:w,paramsRef:B})}catch(Ne){Xe({type:"err",text:`Falha: ${Ne.message}`}),$e({taskId:null,taskCode:w.code,title:Ie,status:"FAILED",summary:`Erro ao despachar comando: ${Ne.message}`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:w,paramsRef:B})}finally{We(null)}}async function en(w){Y({open:!0,task:w,loading:!0,printers:[],selectedId:null,error:null});try{const B=L?await L(Q.unit_id,Q.id):[];Y(ee=>{var Ie;return ee&&{...ee,loading:!1,printers:B,selectedId:((Ie=B[0])==null?void 0:Ie.id)??null,error:B.length?null:"Nenhuma impressora encontrada na rede desta estação. Verifique se o agente já enviou um heartbeat com a descoberta."}})}catch(B){const ee=String((B==null?void 0:B.message)||""),Ie=/Rota n[ãa]o encontrada|404/i.test(ee);Y(re=>re&&{...re,loading:!1,error:Ie?"Servidor desatualizado: a rota /api/printers não existe no backend em execução.":`Falha ao carregar impressoras: ${ee}`})}}async function $o(){if(!et)return;const w=et.printers.find(ee=>ee.id===et.selectedId);if(!w)return;const B=et.task;Y(null),await Ir(B,{printer_ip:w.ip_address,printer_name:w.name})}async function yn(){const w=Ve.task;if(!w)return;const B=w.code==="SHUTDOWN_WORKSTATION",ee=String(Ve.reason||"").trim(),Ie=Sc(Q)==="SERVER";if(B&&ee.length<3){ht($e=>({...$e,error:"Informe o motivo do desligamento (mínimo 3 caracteres) para auditoria."}));return}if(B&&Ie&&String(Ve.hostVerify||"").trim().toUpperCase()!==String(Q.hostname||"").trim().toUpperCase()){ht($e=>({...$e,error:`Esta estação é um Servidor. Digite "${Q.hostname}" para confirmar.`}));return}const re=B?{delay_seconds:Number(Ve.delaySeconds||60),reason:ee}:{};ht({open:!1,task:null,reason:"",delaySeconds:60,hostVerify:"",error:""}),await Ir(w,re)}async function ds(){if(!(!e||!(Q!=null&&Q.id)||Us.busy)){Tn({busy:!0,okText:"",errText:""});try{const w=await Ce.wakeMachine(e,Q.id);Tn({busy:!1,okText:`Magic Packet enviado via ${w.probe_hostname} para ${w.target_mac}.`,errText:""}),Xe({type:"ok",text:`Sinal Wake-on-LAN enviado por ${w.probe_hostname} para ${Q.hostname} (${w.target_mac}).`})}catch(w){Tn({busy:!1,okText:"",errText:w.message||"Falha ao enviar sinal Wake-on-LAN."})}}}const Ro=(p==null?void 0:p.role)==="VIEWER"||(p==null?void 0:p.role)==="DEMO",us=(p==null?void 0:p.role)==="DEMO",Ur=i.length>0&&!!G&&!Ro,Vs=!!J&&(p==null?void 0:p.role)==="ADMIN_N2";return n.jsxs(n.Fragment,{children:[n.jsxs(fm,{$collapsed:Ze,"aria-label":"Painel inspetor do computador",children:[n.jsxs(hm,{children:[n.jsxs(V1,{children:[n.jsxs(G1,{children:[n.jsxs(mm,{children:["#",Q.id," · ",pm(Q.agent_version)]}),n.jsxs(gm,{$color:mt,$bgColor:ao,children:[n.jsx("span",{className:"dot"}),W1[Q.health_status]||Q.health_status]})]}),n.jsxs(q1,{children:[n.jsx(wo,{type:"button",onClick:te,title:"Focar câmera nesta estação","aria-label":"Focar câmera nesta estação",children:n.jsx(t1,{size:15})}),n.jsx(wo,{type:"button","data-desktop-only-tool":"true",onClick:()=>nr(w=>!w),title:Ze?"Expandir painel":"Recolher painel","aria-label":Ze?"Expandir painel":"Recolher painel",children:Ze?n.jsx(Cc,{size:15}):n.jsx(dp,{size:15})}),ge&&!Ro&&n.jsx(wo,{type:"button",$danger:!0,onClick:()=>hn(!0),title:"Remover equipamento do painel","aria-label":"Remover equipamento do painel",children:n.jsx(_i,{size:15})}),ye&&n.jsx(wo,{type:"button","data-drawer-close":"true",onClick:ye,title:"Fechar painel inspetor","aria-label":"Fechar painel inspetor",children:n.jsx($n,{size:16})})]})]}),n.jsxs("div",{children:[n.jsx(xm,{children:ce(Q.hostname)}),n.jsxs(ym,{children:[n.jsxs("span",{className:"loc-text",title:`${ce(Q.unit_name)} · ${ce(Q.sector_name)}`,children:[ce(Q.unit_name)," · ",ce(Q.sector_name)]}),!Ze&&(Ur||Vs)&&n.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5,flexShrink:0},children:[Ur&&n.jsxs(bm,{type:"button",$open:Dr,onClick:()=>br(w=>!w),"aria-expanded":Dr,title:"Mover estação para outra unidade ou setor",children:[n.jsx(Ic,{size:11}),n.jsx("span",{children:Dr?"Fechar":"Mover"})]}),Vs&&n.jsxs(bm,{type:"button","data-drawer-open-audit":"true",onClick:()=>J(Q),title:"Abrir trilha de auditoria filtrada nesta estação",children:[n.jsx(Rc,{size:11}),n.jsx("span",{children:"Auditoria"})]})]})]})]}),Dr&&Ur&&!Ze&&n.jsx(K1,{"aria-label":"Selecionar nova unidade e setor da estação",value:`${Q.unit_id}:${Q.sector_id}`,onChange:fr,children:Ac(i,w=>w.name).map(w=>Ac(w.sectors||[],B=>B.name).map(B=>n.jsxs("option",{value:`${w.id}:${B.id}`,children:[ce(w.name)," — ",ce(B.name)]},`${w.id}:${B.id}`)))}),n.jsxs(Y1,{$bg:Zr.bg,$color:Zr.color,children:[n.jsxs("span",{className:"act-left",children:[n.jsx("span",{className:"act-dot"}),n.jsx("span",{className:"act-headline",children:Zr.headline})]}),n.jsxs("span",{className:"act-right",children:[Zr.alertIcon&&n.jsx(is,{size:12}),n.jsx("span",{children:Zr.badge})]})]})]}),!Ze&&n.jsxs(Q1,{role:"tablist","aria-label":"Abas do inspetor de estação",children:[n.jsx(Zl,{type:"button",role:"tab","aria-selected":nt==="DIAG",$active:nt==="DIAG",onClick:()=>It("DIAG"),children:n.jsx("span",{children:"Visão geral"})}),n.jsxs(Zl,{type:"button",role:"tab","data-drawer-software-tab":"true","aria-selected":nt==="SOFTWARE",$active:nt==="SOFTWARE",onClick:()=>It("SOFTWARE"),children:[n.jsx("span",{children:"Programas"}),(()=>{const w=jt.loadedMachineId===Q.id?jt.items.length:Number(Q.software_count||0);return w>0?n.jsx("span",{className:"tab-count","data-drawer-software-badge":"true",children:w}):null})()]}),n.jsxs(Zl,{type:"button",role:"tab","aria-selected":nt==="ACTIONS",$active:nt==="ACTIONS",onClick:()=>It("ACTIONS"),children:[n.jsx("span",{children:"Ações"}),n.jsx("span",{className:"tab-count",children:u.length})]}),$&&n.jsxs(Zl,{type:"button",role:"tab","aria-selected":nt==="CHAT",$active:nt==="CHAT",$highlight:gn>0,"data-drawer-chat-tab":"true",onClick:()=>It("CHAT"),children:[n.jsx("span",{children:"Chat"}),gn>0&&n.jsx("span",{className:"tab-count","data-drawer-chat-badge":"true",children:gn})]})]}),n.jsxs(eb,{ref:nt==="CHAT"?ro:null,children:[(Ze||nt==="DIAG")&&n.jsxs(n.Fragment,{children:[n.jsx(tb,{children:(()=>{const w=(z==null?void 0:z.cpu_warning_pct)??80,B=(z==null?void 0:z.cpu_critical_pct)??95,ee=(z==null?void 0:z.ram_warning_pct)??85,Ie=(z==null?void 0:z.ram_critical_pct)??95,re=(z==null?void 0:z.disk_warning_pct)??85,$e=(z==null?void 0:z.disk_critical_pct)??95,he=(z==null?void 0:z.temp_warning_c)??75,qe=(z==null?void 0:z.temp_critical_c)??85;return n.jsxs(n.Fragment,{children:[n.jsxs(ec,{$tone:Xl(On,w,B),children:[n.jsx("span",{className:"m-lbl",children:"CPU"}),n.jsxs("span",{className:"m-val",children:[On.toFixed(0),"%"]}),n.jsx("div",{className:"m-track",children:n.jsx("i",{style:{width:`${Math.min(100,On)}%`,background:Jl(On,w,B)}})})]}),n.jsxs(ec,{$tone:Xl(io,ee,Ie),children:[n.jsx("span",{className:"m-lbl",children:"RAM"}),n.jsxs("span",{className:"m-val",children:[io.toFixed(0),"%"]}),n.jsx("div",{className:"m-track",children:n.jsx("i",{style:{width:`${Math.min(100,io)}%`,background:Jl(io,ee,Ie,de.colors.brandPrimaryLight)}})})]}),n.jsxs(ec,{$tone:Xl(ut,re,$e),children:[n.jsx("span",{className:"m-lbl",children:"Disco"}),n.jsxs("span",{className:"m-val",children:[ut.toFixed(0),"%"]}),n.jsx("div",{className:"m-track",children:n.jsx("i",{style:{width:`${Math.min(100,ut)}%`,background:Jl(ut,re,$e,de.colors.status.OFFLINE)}})})]}),n.jsxs(ec,{$tone:ar>0?Xl(ar,he,qe):de.colors.textMuted,children:[n.jsx("span",{className:"m-lbl",children:"Temp."}),n.jsx("span",{className:"m-val",children:ar>0?`${ar.toFixed(0)}°C`:"N/D"}),n.jsx("div",{className:"m-track",children:n.jsx("i",{style:{width:`${ar>0?Math.min(100,ar/95*100):0}%`,background:Jl(ar,he,qe,de.colors.brandPrimaryLight)}})})]})]})})()}),Fn&&n.jsxs(ob,{children:[n.jsx("strong",{children:"Equipamento desconectado."})," Último contato em"," ",Q.last_seen_at?new Date(Q.last_seen_at).toLocaleString("pt-BR"):"horário anterior","."]}),!Ze&&n.jsxs(n.Fragment,{children:[n.jsx(_b,{telemetryHistory:Br}),n.jsxs(nb,{children:[n.jsxs(Xn,{children:[n.jsx("dt",{children:"Endereço IP"}),n.jsx("dd",{className:"mono",children:n.jsxs(zu,{type:"button",$copied:At==="ip",onClick:()=>so("ip",Q.ip_address),title:"Copiar endereço IPv4",children:[n.jsx("span",{children:Q.ip_address||"0.0.0.0"}),n.jsx("span",{className:"copy-ico",children:At==="ip"?n.jsx(dn,{size:13}):n.jsx(ji,{size:12})})]})})]}),n.jsxs(Xn,{children:[n.jsx("dt",{children:"Endereço MAC"}),n.jsx("dd",{className:"mono",children:Q.mac_address?n.jsxs(zu,{type:"button",$copied:At==="mac",onClick:()=>so("mac",Q.mac_address),title:"Copiar endereço MAC",children:[n.jsx("span",{children:Q.mac_address}),n.jsx("span",{className:"copy-ico",children:At==="mac"?n.jsx(dn,{size:13}):n.jsx(ji,{size:12})})]}):n.jsx("span",{style:{color:de.colors.textMuted},children:"Não informado"})})]}),n.jsxs(Xn,{children:[n.jsx("dt",{children:"Usuário logado"}),n.jsx("dd",{"data-drawer-logged-user":"true",children:Q.health_status==="OFFLINE"?n.jsx("span",{style:{color:de.colors.textMuted},children:"Offline"}):Q.logged_user?n.jsxs("span",{children:[n.jsx("strong",{className:"mono",children:Q.logged_user}),Q.logged_user_display&&Q.logged_user_display.toLowerCase()!==String(Q.logged_user).toLowerCase()&&n.jsxs("span",{style:{color:de.colors.textSecondary,fontWeight:400},children:[" ","· ",ce(Q.logged_user_display)]})]}):n.jsx("span",{style:{color:de.colors.textMuted},children:"Nenhum usuário ativo"})})]}),n.jsxs(Xn,{children:[n.jsx("dt",{children:"Spooler de impressão"}),n.jsxs("dd",{style:{color:Q.spooler_running?de.colors.status.NORMAL:de.colors.status.CRITICAL},children:[n.jsx(Zn,{size:13}),n.jsx("span",{children:Q.spooler_running?"Ativo":"Parado"})]})]}),n.jsxs(Xn,{children:[n.jsx("dt",{children:"Equipamento"}),n.jsxs("dd",{children:[ce(Q.manufacturer||"N/D")," ",ce(Q.model||"")]})]}),n.jsxs(Xn,{children:[n.jsx("dt",{children:"Serial"}),n.jsx("dd",{className:"mono",children:Q.serial_number?n.jsxs(zu,{type:"button",$copied:At==="serial",onClick:()=>so("serial",Q.serial_number),title:`Copiar serial (confiança ${Q.identity_confidence||"LOW"})`,children:[n.jsx("span",{children:Q.serial_number}),n.jsx("span",{style:{color:de.colors.textMuted,fontSize:"0.68rem"},children:Q.identity_confidence||"LOW"}),n.jsx("span",{className:"copy-ico",children:At==="serial"?n.jsx(dn,{size:13}):n.jsx(ji,{size:12})})]}):n.jsx("span",{style:{color:de.colors.textMuted},children:"Não informado"})})]}),n.jsxs(Xn,{children:[n.jsx("dt",{children:"Tipo"}),n.jsx("dd",{children:(p==null?void 0:p.role)==="ADMIN_N2"?n.jsx("select",{"data-drawer-chassis-select":"true",disabled:je,value:Sc(Q),onChange:async w=>{const B=w.target.value;if(!(!e||!bt)){Pe(!0);try{await Ce.updateMachineChassisType(e,bt,B),Xe({type:"ok",text:`Tipo atualizado para ${dm(B)} (mapa 3D e energia sincronizados).`})}catch(ee){Xe({type:"err",text:ee.message})}finally{Pe(!1)}}},style:{height:26,padding:"0 8px",borderRadius:5,border:`1px solid ${de.colors.borderStrong}`,background:de.colors.bgSurface,color:de.colors.textPrimary,fontSize:"0.75rem",fontWeight:600,cursor:"pointer"},children:M1.map(w=>n.jsx("option",{value:w.value,children:w.label},w.value))}):n.jsx("span",{children:dm(Q)})})]}),n.jsxs(Xn,{children:[n.jsx("dt",{children:"Processador"}),n.jsx("dd",{children:ce(Q.cpu_model||Q.processor||"Não informado")})]}),n.jsxs(Xn,{children:[n.jsx("dt",{children:"Memória e disco"}),n.jsxs("dd",{className:"mono",children:[L1(Q)||8," GB ·"," ",Q.disk_total_gb||0," GB ",Q.disk_type||"N/D"]})]}),n.jsxs(Xn,{children:[n.jsx("dt",{children:"Sistema"}),n.jsx("dd",{children:ce(Q.os_version||"Windows")})]})]}),Te&&(()=>{var qe,gt,Ne,Tt;const w=Te.live_estimate||{},B=Te.installed_projection||{},ee=Te.period_summary||{},Ie=Te.hardware_profile||{},re=(p==null?void 0:p.role)==="ADMIN_N2",$e=Ie.power_plan==="HIGH_PERFORMANCE"?"Alto Desempenho":Ie.power_plan==="POWER_SAVER"?"Economia":Ie.power_plan==="BALANCED"?"Equilibrado":"Padrão";async function he(Nt=!1){if(!(!e||!bt)){pe(!0);try{const xt=await Ce.updateMachineEnergyCalibration(e,bt,Nt?{custom_idle_watts:null,custom_active_watts:null}:{custom_idle_watts:g.idle!==""?Number(g.idle):null,custom_active_watts:g.active!==""?Number(g.active):null});xt!=null&&xt.detail&&T(xt.detail),R(!1),Xe({type:"ok",text:Nt?"Calibração manual removida — cálculo automático por hardware restaurado.":"Potência (W) calibrada com sucesso para esta estação."})}catch(xt){Xe({type:"err",text:xt.message})}finally{pe(!1)}}}return n.jsxs(vm,{"data-machine-energy-card":"true",style:{marginTop:10},children:[n.jsxs("div",{className:"ps-top",children:[n.jsxs("span",{className:"ps-title",children:[n.jsx(ko,{size:13}),n.jsx("span",{children:"Consumo de energia"})]}),n.jsx("span",{className:"ps-pill",style:{background:w.total_watts>0?"rgba(45,106,79,0.12)":"rgba(100,116,139,0.12)",color:w.total_watts>0?"#166534":"#475569",fontFamily:"monospace"},children:w.total_watts>0?`${Math.round(w.total_watts)} W agora`:"0 W (offline)"})]}),n.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, minmax(0, 1fr))",gap:6},children:[n.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[n.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Real (30d)"}),n.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem"},children:["R$ ",Number(ee.cost_brl||0).toFixed(2).replace(".",",")]}),n.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(ee.kwh||0).toFixed(2).replace(".",",")," kWh"]})]}),n.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[n.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Projeção/mês"}),n.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:"#166534"},children:["R$ ",Number(B.cost_per_month_brl||0).toFixed(2).replace(".",",")]}),n.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:["R$ ",Number(B.cost_per_day_brl||0).toFixed(2).replace(".",","),"/dia"]})]}),n.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[n.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Fora exped."}),n.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:ee.after_hours_cost_brl>0?"#B45309":"#334155"},children:["R$ ",Number(ee.after_hours_cost_brl||0).toFixed(2).replace(".",",")]}),n.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(ee.after_hours_hours||0).toFixed(1).replace(".",","),"h"]})]})]}),n.jsxs("div",{className:"ps-counts",children:["CPU ",Math.round(((qe=w.breakdown)==null?void 0:qe.cpu_watts)||0),"W · Plataforma"," ",Math.round((((gt=w.breakdown)==null?void 0:gt.platform_watts)||0)+(((Ne=w.breakdown)==null?void 0:Ne.psu_loss_watts)||0)),"W · Monitor"," ",Math.round(((Tt=w.breakdown)==null?void 0:Tt.monitors_watts)||0),"W · Plano: ",n.jsx("strong",{children:$e})]}),Array.isArray(w.warnings)&&w.warnings.length>0&&n.jsx("div",{className:"ps-event",children:w.warnings[0]}),W&&re?n.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6,background:"#fff",padding:8,borderRadius:6,border:"1px solid rgba(30,36,32,0.1)"},children:[n.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6},children:[n.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Ocioso (W)",n.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 45",value:g.idle,onChange:Nt=>H(xt=>({...xt,idle:Nt.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]}),n.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Em uso (W)",n.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 85",value:g.active,onChange:Nt=>H(xt=>({...xt,active:Nt.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]})]}),n.jsxs("div",{style:{display:"flex",gap:6,justifyContent:"flex-end"},children:[n.jsx("button",{type:"button",className:"ps-link",disabled:ue,onClick:()=>he(!0),children:"Restaurar auto"}),n.jsx("button",{type:"button",className:"ps-link",disabled:ue,onClick:()=>R(!1),children:"Cancelar"}),n.jsx("button",{type:"button",className:"ps-link",disabled:ue,style:{background:"#2D6A4F",color:"#fff",borderColor:"#2D6A4F"},onClick:()=>he(!1),children:ue?"Salvando...":"Salvar"})]})]}):n.jsxs("div",{className:"ps-foot",children:[n.jsxs("span",{children:[Te.city_name||"Ipojuca - PE"," · R$ ",Number(Te.effective_tariff_brl||1.125).toFixed(3).replace(".",","),"/kWh"]}),re&&n.jsx("button",{type:"button",className:"ps-link",onClick:()=>R(!0),children:"Calibrar (W)"})]})]})})()]})]}),!Ze&&nt==="ACTIONS"&&(()=>{var Gt,Vr,fs,Nr,Ao,qt;const w=u.filter(at=>at.code!=="WAKE_ON_LAN"),B=um.map(at=>({...at,items:w.filter(pt=>wa(pt).group===at.id)})).filter(at=>at.items.length>0&&(Ye==="ALL"||Ye===at.id)),ee=((Gt=ve==null?void 0:ve.sync)==null?void 0:Gt.status)||"NONE",Ie=ee==="APPLIED"?{label:"Aplicado",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:ee==="PENDING"?{label:"Aguardando agente",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:ee==="ERROR"?{label:"Erro ao aplicar",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:{label:"Sem bloqueios",bg:"rgba(107,114,128,0.12)",color:"#4B5563"},re=((Vr=ve==null?void 0:ve.blocked_domains)==null?void 0:Vr.length)||0,$e=((fs=ve==null?void 0:ve.blocked_apps)==null?void 0:fs.length)||0,he=((Nr=ve==null?void 0:ve.allowed_domains)==null?void 0:Nr.length)||0,qe=(p==null?void 0:p.role)==="ADMIN_N2"&&!!X,gt=(p==null?void 0:p.role)==="ADMIN_N2"||(p==null?void 0:p.role)==="TECH_N1",Ne=(ae==null?void 0:ae.active_session)||null,Tt=!!(ae!=null&&ae.can_connect),Nt=!!(ae!=null&&ae.config_enabled),xt=Ne?{label:"Sessão ativa",bg:"rgba(37,99,235,0.12)",color:"#1D4ED8"}:Nt?ae!=null&&ae.last_error?{label:"Atenção",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:Tt?{label:"Pronto · 1 clique",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:{label:"Configurando",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:{label:"Desativado",bg:"rgba(107,114,128,0.12)",color:"#4B5563"};return n.jsxs(n.Fragment,{children:[!ae&&it&&n.jsxs(wm,{$active:!1,"data-machine-remote-card":"error",children:[n.jsxs("div",{className:"ra-top",children:[n.jsxs("span",{className:"ra-title",children:[n.jsx(va,{size:13}),n.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),n.jsx("span",{className:"ra-pill",style:{background:"rgba(200,30,30,0.12)",color:"#B91C1C"},children:"Indisponível"})]}),n.jsx("div",{className:"ra-error",children:it}),n.jsx("div",{className:"ra-actions",children:n.jsx("button",{type:"button",className:"ra-sec-btn",onClick:()=>Dt(),children:"Tentar novamente"})})]}),ae&&n.jsxs(wm,{$active:!!Ne,"data-machine-remote-card":"true",children:[n.jsxs("div",{className:"ra-top",children:[n.jsxs("span",{className:"ra-title",children:[n.jsx(va,{size:13}),n.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),n.jsx("span",{className:"ra-pill","data-machine-remote-state":Ne?"ACTIVE":Nt?Tt?"READY":ae.last_error?"ERROR":"PENDING":"DISABLED",style:{background:xt.bg,color:xt.color},children:xt.label})]}),n.jsx("div",{className:"ra-meta",children:Tt?n.jsxs(n.Fragment,{children:[n.jsxs("span",{children:["ID:"," ",n.jsx("span",{className:"ra-id",children:tc(ae.rustdesk_id)}),ae.rustdesk_version?` · v${ae.rustdesk_version}`:""]}),n.jsx("span",{children:"Cofre AES-256-GCM"})]}):Nt?n.jsx("span",{children:"Aguardando agente v2.9.0+ concluir provisionamento desassistido na estação."}):n.jsx("span",{children:"Servidor RustDesk Self-Hosted ainda não está ativado nas Configurações."})}),ae.last_error&&n.jsx("div",{className:"ra-error",children:ce(ae.last_error)}),Ne&&n.jsxs("div",{style:{fontSize:"0.7rem",color:"#1D4ED8",fontWeight:600},children:["Em suporte por"," ",n.jsx("strong",{children:ce(Ne.user_name||"TI")}),Ne.reason?` · ${ce(Ne.reason)}`:""]}),n.jsx("div",{className:"ra-actions",children:gt?n.jsxs(n.Fragment,{children:[Tt?n.jsxs("button",{type:"button",className:"ra-connect-btn","data-drawer-remote-connect":"true",onClick:()=>xe({open:!0,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),children:[n.jsx(va,{size:13}),n.jsx("span",{children:"Acesso Remoto"})]}):me&&n.jsx("button",{type:"button",className:"ps-link",style:{border:"1px solid rgba(30,36,32,0.14)",background:"#fff",color:de.colors.brandPrimary,borderRadius:6,padding:"4px 9px",fontSize:"0.7rem",fontWeight:700,cursor:"pointer"},onClick:()=>me(),children:"Configurar Acesso Remoto"}),Ne&&n.jsxs("button",{type:"button",className:"ra-end-btn","data-drawer-remote-end":"true",disabled:le.ending,onClick:()=>zn(Ne.session_uuid),children:[n.jsx(ko,{size:12}),n.jsx("span",{children:le.ending?"Encerrando...":"Encerrar sessão"})]})]}):n.jsx("span",{style:{fontSize:"0.69rem",color:de.colors.textMuted},children:"Somente Suporte N1 / Admin N2 pode iniciar sessões remotas."})})]}),ve&&n.jsxs(vm,{"data-machine-policy-card":"true",children:[n.jsxs("div",{className:"ps-top",children:[n.jsxs("span",{className:"ps-title",children:[re+$e>0?n.jsx(c1,{size:13}):n.jsx(Rc,{size:13}),n.jsx("span",{children:"Bloqueios nesta estação"})]}),n.jsx("span",{className:"ps-pill","data-machine-policy-sync":ee,style:{background:Ie.bg,color:Ie.color},children:Ie.label})]}),n.jsx("div",{className:"ps-counts",children:re+$e>0?n.jsxs(n.Fragment,{children:[n.jsx("strong",{children:re})," ",re===1?"site bloqueado":"sites bloqueados"," ·"," ",n.jsx("strong",{children:$e})," ",$e===1?"programa bloqueado":"programas bloqueados",he>0?` · ${he} exceção(ões)`:""]}):"Nenhuma restrição ativa para esta estação."}),ee==="ERROR"&&((Ao=ve.sync)==null?void 0:Ao.last_error)&&n.jsx("div",{className:"ps-error",children:ce(ve.sync.last_error)}),((qt=ve.sync)==null?void 0:qt.last_blocked_event)&&n.jsxs("div",{className:"ps-event",children:["Último bloqueio: ",ce(ve.sync.last_blocked_event)]}),n.jsxs("div",{className:"ps-foot",children:[n.jsx("span",{children:(ve.matched_policies||[]).length>0?`Regras: ${ve.matched_policies.map(at=>ce(at.name)).slice(0,2).join(", ")}${ve.matched_policies.length>2?"…":""}`:"Herança: Global → Unidade → Setor → Estação"}),qe&&n.jsx("button",{type:"button",className:"ps-link","data-drawer-manage-policies":"true",onClick:()=>X(Q),children:"Gerenciar bloqueios"})]})]}),n.jsxs(cb,{children:[n.jsx("span",{children:"Catálogo homologado"}),n.jsx("span",{className:"lead-meta",children:"HMAC-SHA256"})]}),n.jsxs(db,{role:"group","aria-label":"Filtrar ações por categoria",children:[n.jsxs(Sm,{type:"button",$active:Ye==="ALL",onClick:()=>_t("ALL"),children:["Todas (",w.length,")"]}),um.map(at=>n.jsx(Sm,{type:"button",$active:Ye===at.id,onClick:()=>_t(at.id),children:at.id==="SYSTEM"?"Sistema":at.label},at.id))]}),B.map(at=>n.jsxs(ub,{children:[n.jsxs(pb,{children:[n.jsx("span",{children:at.label}),n.jsx("span",{className:"grp-count",children:at.items.length})]}),n.jsx(fb,{children:at.items.map(pt=>{const cr=pt.permittedForCurrentUser,Bn=A===pt.code,Hn=wa(pt),Un=Hn.Icon,lt=pt.riskLevel==="MEDIUM"||pt.riskLevel==="HIGH";return n.jsxs(hb,{type:"button",$risk:pt.riskLevel,disabled:!cr||Bn,onClick:()=>co(pt),title:ce(pt.description),children:[n.jsx("span",{className:"act-ico",children:n.jsx(Un,{size:15})}),n.jsxs("span",{className:"act-copy",children:[n.jsx("span",{className:"act-title",children:Hn.label}),n.jsx("span",{className:"act-sub",children:Hn.subtitle})]}),n.jsx("span",{className:"act-trail",children:cr?Bn?n.jsxs("span",{className:"act-busy",children:[n.jsx("i",{}),"Enviando"]}):n.jsxs(n.Fragment,{children:[lt&&n.jsx("span",{className:"act-risk-pill",children:sy[pt.riskLevel]||pt.riskLevel}),n.jsx("span",{className:"act-chev",children:n.jsx(dp,{size:14})})]}):n.jsx("span",{className:"act-locked",children:"Restrito"})})]},pt.code)})})]},at.id))]})})(),!Ze&&nt==="CHAT"&&$&&n.jsx(gb,{children:l.length===0?n.jsxs(Sa,{children:[n.jsx("strong",{children:"Nenhuma mensagem nesta estação"}),"Envie uma mensagem abaixo para abrir o chat diretamente na tela do usuário logado."]}):l.slice(-40).map(w=>{const B=w.direction==="SERVER_TO_CLIENT",ee=w.created_at?new Date(w.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"";return n.jsx(xb,{$fromTi:B,children:n.jsxs(yb,{$fromTi:B,children:[n.jsxs("div",{className:"cb-head",children:[n.jsx("span",{className:"cb-sender",children:ce(w.sender)}),ee&&n.jsx("span",{className:"cb-time",children:ee})]}),n.jsx("div",{children:ce(w.message)}),B&&n.jsx("div",{style:{marginTop:4,display:"inline-flex",alignItems:"center",gap:4,fontSize:"0.64rem",opacity:.82},children:Number(w.delivered_to_agent)?n.jsxs(n.Fragment,{children:[n.jsx(p1,{size:11}),n.jsx("span",{children:"Entregue no PC"})]}):n.jsxs(n.Fragment,{children:[n.jsx(as,{size:10}),n.jsx("span",{children:"Na fila do agente"})]})})]})},w.id)})}),!Ze&&nt==="SOFTWARE"&&(()=>{const w=jt.loadedMachineId===Q.id?jt.items:[],B=w.filter(he=>he.install_scope!=="USER").length,ee=w.filter(he=>he.install_scope==="USER").length,Ie=or.trim().toLowerCase(),re=w.filter(he=>zt==="MACHINE"&&he.install_scope==="USER"||zt==="USER"&&he.install_scope!=="USER"?!1:Ie?`${he.software_name||""} ${he.publisher||""} ${he.version||""}`.toLowerCase().includes(Ie):!0).slice().sort((he,qe)=>ce(he.software_name||"").localeCompare(ce(qe.software_name||""),"pt-BR",{numeric:!0,sensitivity:"base"})),$e=(()=>{const he=jt.updatedAt||Q.software_updated_at;if(!he)return null;const qe=new Date(he);return Number.isNaN(qe.getTime())?null:qe.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})})();return n.jsxs("div",{"data-drawer-software-panel":"true",children:[n.jsxs(X1,{children:[n.jsxs("div",{className:"sw-search",children:[n.jsx(Fa,{size:13}),n.jsx("input",{type:"text","data-drawer-software-search":"true","aria-label":"Filtrar programas instalados na estação",placeholder:"Buscar programa, fabricante ou versão...",value:or,onChange:he=>Mt(he.target.value)}),or&&n.jsx("button",{type:"button",className:"sw-clear","aria-label":"Limpar busca de programas",onClick:()=>Mt(""),children:n.jsx($n,{size:12})})]}),n.jsxs("div",{className:"sw-chips-row",children:[n.jsxs("div",{className:"sw-chips",children:[n.jsxs(Pu,{type:"button","data-software-scope":"ALL",$active:zt==="ALL",onClick:()=>Yr("ALL"),children:["Todos (",w.length,")"]}),n.jsxs(Pu,{type:"button","data-software-scope":"MACHINE",$active:zt==="MACHINE",onClick:()=>Yr("MACHINE"),children:["Sistema (",B,")"]}),n.jsxs(Pu,{type:"button","data-software-scope":"USER",$active:zt==="USER",onClick:()=>Yr("USER"),children:["Usuário (",ee,")"]})]}),$e&&n.jsx("span",{className:"sw-meta",children:$e})]})]}),jt.loading?n.jsx(Sa,{children:"Carregando lista de programas instalados..."}):jt.error?n.jsx(Sa,{children:jt.error}):w.length===0?n.jsx(Sa,{children:n.jsx("div",{children:"Esta estação ainda não enviou a lista de softwares instalados (ou está aguardando a atualização automática para o agente v2.15.0)."})}):re.length===0?n.jsx(Sa,{children:"Nenhum programa encontrado para o filtro informado."}):n.jsx(J1,{children:re.map((he,qe)=>{const gt=Number(he.size_kb)>0?`${(Number(he.size_kb)/1024).toFixed(Number(he.size_kb)>=10240?0:1)} MB`:null,Ne=he.install_date&&/^\d{4}-\d{2}-\d{2}$/.test(he.install_date)?`${he.install_date.slice(8,10)}/${he.install_date.slice(5,7)}/${he.install_date.slice(0,4)}`:he.install_date||null,Tt=he.install_scope==="USER";return n.jsxs(Z1,{"data-drawer-software-item":"true",children:[n.jsxs("div",{className:"sw-top",children:[n.jsx("span",{className:"sw-name",children:ce(he.software_name)}),he.version&&n.jsxs("span",{className:"sw-ver",title:`Versão ${he.version}`,children:["v",ce(he.version)]})]}),n.jsxs("div",{className:"sw-sub",children:[n.jsx("span",{className:"sw-pub",title:ce(he.publisher||""),children:ce(he.publisher||"Fabricante não informado")}),n.jsxs("span",{className:"sw-tags",children:[gt&&n.jsx("span",{children:gt}),Ne&&n.jsx("span",{children:Ne}),n.jsx("span",{className:`sw-scope-pill ${Tt?"user":"machine"}`,children:Tt?"Usuário":"Sistema"})]})]})]},he.id||`${he.software_name}-${he.version}-${qe}`)})})]})})()]}),!Ze&&(nt==="DIAG"||nt==="SOFTWARE")&&!us&&!!K&&n.jsx(Mu,{children:n.jsxs(sb,{type:"button",onClick:Eo,disabled:He,children:[n.jsx($c,{size:14}),n.jsx("span",{children:He?"Sincronizando com o agente...":nt==="SOFTWARE"?"Sincronizar lista de programas":"Atualizar telemetria agora"})]})}),!Ze&&nt==="ACTIONS"&&(()=>{const w=cs[0]||null,B=U||(w?{taskId:w.task_id,taskCode:w.task_code,title:wa({code:w.task_code,title:w.task_code}).label,status:w.status||"COMPLETED",summary:ce(w.output_summary||"Execução registrada no histórico."),timestamp:new Date(w.completed_at||w.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),taskRef:u.find(re=>re.code===w.task_code)||null}:null),ee=B?Nm(B.status):null,Ie=B&&(B.status==="RUNNING"||B.status==="DISPATCHED"||B.status==="PENDING");return n.jsx(Mu,{children:n.jsxs(mb,{$tone:ee?ee.color:de.colors.textMuted,$pulsing:!!Ie,children:[n.jsxs("div",{className:"le-left",children:[n.jsx("span",{className:"le-dot"}),n.jsxs("div",{className:"le-text",children:[n.jsx("span",{className:"le-title",children:B?`Última ação: ${B.title}`:"Pronto para executar ações"}),n.jsx("span",{className:"le-meta",children:B?`${ee.label} · ${B.timestamp}`:"Clique em uma ação acima para enviar ao agente"})]})]}),B&&n.jsx("button",{type:"button",className:"le-btn",onClick:()=>Vt(B),children:"Ver retorno"})]})})})(),!Ze&&nt==="CHAT"&&$&&n.jsx(Mu,{children:Ro?n.jsx("div",{style:{fontSize:"0.74rem",color:de.colors.textSecondary},children:"Modo somente leitura: apenas Suporte N1 ou Admin N2 pode enviar mensagens."}):n.jsxs(bb,{onSubmit:Co,children:[n.jsx("input",{type:"text","aria-label":"Mensagem para o operador do computador",placeholder:"Escrever mensagem para a estação...",value:Rt,onChange:w=>ft(w.target.value)}),n.jsxs("button",{type:"submit",disabled:Ft||!Rt.trim(),children:[n.jsx(n1,{size:13}),n.jsx("span",{children:"Enviar"})]})]})})]}),(et==null?void 0:et.open)&&n.jsx(ja,{onClick:()=>Y(null),children:n.jsxs(Na,{onClick:w=>w.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Instalar impressora homologada",children:[n.jsxs(ka,{children:[n.jsxs("div",{className:"mh-left",children:[n.jsx(_a,{$tone:"brand",children:n.jsx(Zn,{size:18})}),n.jsxs("div",{className:"mh-copy",children:[n.jsx("h3",{children:"Instalar impressora homologada"}),n.jsxs("div",{className:"m-sub",children:[n.jsx("span",{children:ce(Q.hostname)}),n.jsx("span",{children:"·"}),n.jsx("span",{className:"m-mono",children:Q.ip_address})]})]})]}),n.jsx("div",{className:"mh-right",children:n.jsx(wo,{type:"button",onClick:()=>Y(null),"aria-label":"Fechar",children:n.jsx($n,{size:15})})})]}),et.loading&&n.jsxs(jm,{$tone:"warning",children:[n.jsx("span",{className:"on-ico",children:n.jsx(as,{size:15})}),n.jsxs("span",{className:"on-body",children:[n.jsx("span",{className:"on-lead",children:"Buscando impressoras na sub-rede"}),n.jsx("span",{className:"on-msg",children:"Consultando o catálogo homologado e a descoberta de rede da estação..."})]})]}),et.error&&n.jsx(rs,{$tone:"danger",children:et.error}),!et.loading&&et.printers.length>0&&n.jsx(jb,{children:et.printers.map(w=>{const B=w.id===et.selectedId;return n.jsxs(Nb,{$selected:B,$source:w.source,children:[n.jsx("input",{type:"radio",name:"approved_printer",checked:B,onChange:()=>Y(ee=>ee&&{...ee,selectedId:w.id})}),n.jsxs("span",{className:"pr-left",children:[n.jsx("span",{className:"pr-ico",children:n.jsx(Zn,{size:15})}),n.jsxs("span",{className:"pr-info",children:[n.jsxs("span",{className:"pr-name",children:[n.jsx("span",{children:w.name}),n.jsx("span",{className:"pr-tag",children:w.source==="NETWORK"?"Rede":w.source==="INSTALLED"?"Instalada":"Homologada"})]}),n.jsxs("span",{className:"pr-ip",children:[w.ip_address,w.model?` · ${w.model}`:""]})]})]}),n.jsx("span",{className:"pr-check",children:B&&n.jsx(dn,{size:11,strokeWidth:2.4})})]},w.id)})}),n.jsxs(gi,{children:[n.jsx("div",{className:"mf-left",children:n.jsx("span",{style:{fontSize:"0.71rem",color:de.colors.textMuted},children:"Risco Alto · Admin N2"})}),n.jsxs("div",{className:"mf-right",children:[n.jsx(Cr,{type:"button",onClick:()=>Y(null),children:"Cancelar"}),n.jsx(Cr,{type:"button",$variant:"primary",disabled:!et.selectedId,onClick:$o,children:"Instalar impressora"})]})]})]})}),Ve.open&&(()=>{var re;const w=((re=Ve.task)==null?void 0:re.code)==="SHUTDOWN_WORKSTATION",B=Sc(Q)==="SERVER",ee=Q.health_status!=="OFFLINE"&&!!Q.logged_user&&Number(Q.idle_seconds??999)<180,Ie=()=>ht({open:!1,task:null,reason:"",delaySeconds:60,hostVerify:"",error:""});return n.jsx(ja,{onClick:Ie,children:n.jsxs(Na,{onClick:$e=>$e.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":w?"Confirmar desligamento da estação":"Confirmar reinicialização da estação","data-power-confirm-modal":"true",children:[n.jsxs(ka,{children:[n.jsxs("div",{className:"mh-left",children:[n.jsx(_a,{$tone:"danger",children:n.jsx(ko,{size:18})}),n.jsxs("div",{className:"mh-copy",children:[n.jsx("h3",{children:w?"Desligar estação de trabalho":"Reiniciar estação de trabalho"}),n.jsxs("div",{className:"m-sub",children:[n.jsx("span",{children:"Ação de alto impacto · Admin N2"}),n.jsx("span",{children:"·"}),n.jsx("span",{children:"Auditada"})]})]})]}),n.jsx("div",{className:"mh-right",children:n.jsx(wo,{type:"button",onClick:Ie,"aria-label":"Fechar",children:n.jsx($n,{size:15})})})]}),n.jsxs(Ou,{children:[n.jsxs("div",{className:"ts-cell",children:[n.jsx("span",{className:"ts-k",children:"Estação"}),n.jsx("span",{className:"ts-v",children:ce(Q.hostname)})]}),n.jsxs("div",{className:"ts-cell",children:[n.jsx("span",{className:"ts-k",children:"Endereço IP"}),n.jsx("span",{className:"ts-v",children:Q.ip_address||"0.0.0.0"})]}),n.jsxs("div",{className:"ts-cell",children:[n.jsx("span",{className:"ts-k",children:"Aviso na tela"}),n.jsx("span",{className:"ts-v",children:w?`${Ve.delaySeconds} segundos`:"30 segundos"})]})]}),ee&&n.jsxs(rs,{$tone:"warning","data-power-active-user-alert":"true",children:[n.jsx("strong",{children:"Atenção — estação em uso agora:"})," o usuário"," ",n.jsx("span",{className:"mono",children:Q.logged_user})," está trabalhando neste momento. Salve qualquer atendimento antes de continuar."]}),B&&w&&n.jsxs(rs,{$tone:"warning",style:{borderColor:"#C81E1E",color:"#991B1B",background:"rgba(200,30,30,0.08)"},children:[n.jsx("strong",{children:"Proteção de Servidor ativa:"})," esta máquina está classificada como"," ",n.jsx("strong",{children:"Servidor"}),". Confirme digitando o hostname abaixo antes de desligar."]}),w?n.jsxs("div",{style:{display:"grid",gap:10},children:[n.jsxs("label",{style:{display:"grid",gap:4,fontSize:"0.75rem",fontWeight:600,color:de.colors.textSecondary},children:["Contagem regressiva na tela do Windows",n.jsxs("select",{"data-power-delay-select":"true",value:Ve.delaySeconds,onChange:$e=>ht(he=>({...he,delaySeconds:Number($e.target.value),error:""})),style:{height:34,padding:"0 10px",borderRadius:6,border:`1px solid ${de.colors.borderStrong}`,fontSize:"0.8rem"},children:[n.jsx("option",{value:30,children:"30 segundos"}),n.jsx("option",{value:60,children:"60 segundos (recomendado)"}),n.jsx("option",{value:120,children:"120 segundos (2 minutos)"})]})]}),n.jsxs("label",{style:{display:"grid",gap:4,fontSize:"0.75rem",fontWeight:600,color:de.colors.textSecondary},children:["Motivo do desligamento (obrigatório para auditoria)",n.jsx("input",{type:"text","data-power-reason-input":"true",placeholder:"Ex.: Manutenção preventiva, fim do expediente...",value:Ve.reason,onChange:$e=>ht(he=>({...he,reason:$e.target.value,error:""})),style:{height:34,padding:"0 10px",borderRadius:6,border:`1px solid ${de.colors.borderStrong}`,fontSize:"0.8rem"}})]}),B&&n.jsxs("label",{style:{display:"grid",gap:4,fontSize:"0.75rem",fontWeight:600,color:"#991B1B"},children:['Confirme digitando "',Q.hostname,'"',n.jsx("input",{type:"text","data-power-server-confirm":"true",placeholder:Q.hostname,value:Ve.hostVerify,onChange:$e=>ht(he=>({...he,hostVerify:$e.target.value,error:""})),style:{height:34,padding:"0 10px",borderRadius:6,border:"1px solid rgba(200,30,30,0.45)",fontSize:"0.8rem"}})]}),Ve.error&&n.jsx("div",{style:{fontSize:"0.75rem",fontWeight:600,color:"#C81E1E"},children:Ve.error})]}):n.jsx(rs,{$tone:"warning",children:"O Windows exibirá um aviso de 30 segundos para que o operador salve os documentos abertos antes da reinicialização. A ordem será registrada na auditoria."}),n.jsxs(gi,{children:[n.jsx("div",{className:"mf-left",children:n.jsx("span",{style:{fontSize:"0.71rem",color:de.colors.textMuted},children:"Esc para cancelar"})}),n.jsxs("div",{className:"mf-right",children:[n.jsx(Cr,{type:"button",onClick:Ie,children:"Cancelar"}),n.jsxs(Cr,{type:"button",$variant:"danger","data-power-confirm-btn":"true",onClick:yn,children:[n.jsx(ko,{size:13}),n.jsx("span",{children:w?"Confirmar desligamento":"Confirmar reinício"})]})]})]})]})})})(),Ue&&(()=>{const B=wa({code:Ue.taskCode,title:Ue.title}).Icon,ee=Nm(Ue.status),Ie=kb(Ue.summary),re=Ue.status==="RUNNING"||Ue.status==="DISPATCHED"||Ue.status==="PENDING",$e=Ue.status==="FAILED"||Ue.status==="EXPIRED",he=$e?"error":re?"active":"done",qe=$e?"error":re?"pending":"done";return n.jsx(ja,{onClick:sr,children:n.jsxs(Na,{onClick:gt=>gt.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":`Execução da ação ${Ue.title}`,children:[n.jsxs(ka,{children:[n.jsxs("div",{className:"mh-left",children:[n.jsx(_a,{$tone:ee.tone==="danger"?"danger":ee.tone==="warning"?"warning":"brand",children:n.jsx(B,{size:18})}),n.jsxs("div",{className:"mh-copy",children:[n.jsx("h3",{children:Ue.title}),n.jsxs("div",{className:"m-sub",children:[n.jsx("span",{children:ce(Q.hostname)}),n.jsx("span",{children:"·"}),n.jsx("span",{className:"m-mono",children:Q.ip_address}),n.jsx("span",{children:"·"}),n.jsx("span",{className:"m-mono",children:Ue.timestamp})]})]})]}),n.jsxs("div",{className:"mh-right",children:[n.jsxs(gm,{$color:ee.color,$bgColor:ee.bg,children:[n.jsx("span",{className:"dot"}),ee.label]}),n.jsx(wo,{type:"button",onClick:sr,"aria-label":"Fechar",children:n.jsx($n,{size:15})})]})]}),n.jsxs(vb,{"aria-label":"Etapas da execução remota",children:[n.jsxs(Lu,{$state:"done",children:[n.jsx("span",{className:"st-mark",children:n.jsx(dn,{size:10,strokeWidth:2.5})}),n.jsx("span",{className:"st-lbl",children:"Assinada (HMAC)"})]}),n.jsxs(Lu,{$state:he,children:[n.jsx("span",{className:"st-mark",children:he==="done"?n.jsx(dn,{size:10,strokeWidth:2.5}):he==="error"?"!":"2"}),n.jsx("span",{className:"st-lbl",children:he==="active"?"Na fila do agente":"Enviada ao agente"})]}),n.jsxs(Lu,{$state:qe,children:[n.jsx("span",{className:"st-mark",children:qe==="done"?n.jsx(dn,{size:10,strokeWidth:2.5}):qe==="error"?"!":"3"}),n.jsx("span",{className:"st-lbl",children:qe==="error"?"Falha / TTL":"Retorno recebido"})]})]}),Ie.structured?n.jsx(wb,{children:Ie.items.map((gt,Ne)=>n.jsxs(Sb,{children:[n.jsx("dt",{children:gt.label}),n.jsx("dd",{children:gt.value})]},Ne))}):n.jsxs(jm,{$tone:ee.tone==="danger"?"danger":ee.tone==="warning"?"warning":"brand",children:[n.jsx("span",{className:"on-ico",children:$e?n.jsx(is,{size:16}):re?n.jsx(as,{size:16}):n.jsx(dn,{size:16})}),n.jsxs("span",{className:"on-body",children:[n.jsx("span",{className:"on-lead",children:ee.lead}),n.jsx("span",{className:"on-msg",children:Ie.message})]})]}),n.jsxs(gi,{children:[n.jsx("div",{className:"mf-left",children:n.jsxs(Cr,{type:"button",$variant:"ghost",$copied:At==="report",onClick:()=>so("report",Ie.message),title:"Copiar saída completa da tarefa",children:[At==="report"?n.jsx(dn,{size:13}):n.jsx(ji,{size:13}),n.jsx("span",{children:At==="report"?"Copiado":"Copiar resultado"})]})}),n.jsxs("div",{className:"mf-right",children:[Ue.taskRef&&!re&&n.jsxs(Cr,{type:"button",onClick:()=>Ir(Ue.taskRef,Ue.paramsRef||{}),children:[n.jsx($c,{size:13}),n.jsx("span",{children:"Executar novamente"})]}),n.jsx(Cr,{type:"button",$variant:"primary",onClick:sr,children:"Fechar"})]})]})]})})})(),to&&n.jsx(ja,{onClick:()=>hn(!1),children:n.jsxs(Na,{onClick:w=>w.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar remoção de equipamento",children:[n.jsxs(ka,{children:[n.jsxs("div",{className:"mh-left",children:[n.jsx(_a,{$tone:"warning",children:n.jsx(_i,{size:18})}),n.jsxs("div",{className:"mh-copy",children:[n.jsx("h3",{children:"Remover estação do painel"}),n.jsxs("div",{className:"m-sub",children:[n.jsx("span",{children:"Remoção reversível"}),n.jsx("span",{children:"·"}),n.jsx("span",{children:"Movida para Inventário → Revogados"})]})]})]}),n.jsx("div",{className:"mh-right",children:n.jsx(wo,{type:"button",onClick:()=>hn(!1),"aria-label":"Fechar",children:n.jsx($n,{size:15})})})]}),n.jsxs(Ou,{children:[n.jsxs("div",{className:"ts-cell",children:[n.jsx("span",{className:"ts-k",children:"Estação"}),n.jsx("span",{className:"ts-v",children:ce(Q.hostname)})]}),n.jsxs("div",{className:"ts-cell",children:[n.jsx("span",{className:"ts-k",children:"Endereço IP"}),n.jsx("span",{className:"ts-v",children:Q.ip_address||"0.0.0.0"})]}),n.jsxs("div",{className:"ts-cell",children:[n.jsx("span",{className:"ts-k",children:"Setor"}),n.jsx("span",{className:"ts-v",children:ce(Q.sector_name||"N/D")})]})]}),n.jsxs(rs,{$tone:"warning",children:["Esta estação sairá do Mapa 3D e do Painel Rede, mas permanecerá salva em"," ",n.jsx("strong",{children:"Inventário → Computadores → Revogados"}),". Um Admin N2 poderá reativá-la a qualquer momento ou excluí-la definitivamente."]}),n.jsxs(gi,{children:[n.jsx("div",{className:"mf-left",children:n.jsx("span",{style:{fontSize:"0.71rem",color:de.colors.textMuted},children:"Esc para cancelar"})}),n.jsxs("div",{className:"mf-right",children:[n.jsx(Cr,{type:"button",onClick:()=>hn(!1),children:"Cancelar"}),n.jsx(Cr,{type:"button",$variant:"danger","data-drawer-confirm-remove":"true",onClick:async()=>{hn(!1),ge&&await ge(Q.id)},children:"Mover para Revogados"})]})]})]})}),le.open&&n.jsx(ja,{onClick:()=>!le.busy&&!le.ending&&xe(w=>({...w,open:!1})),children:n.jsxs(Na,{onClick:w=>w.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Acesso remoto desassistido","data-remote-session-modal":"true",children:[n.jsxs(ka,{children:[n.jsxs("div",{className:"mh-left",children:[n.jsx(_a,{$tone:"brand",children:n.jsx(va,{size:18})}),n.jsxs("div",{className:"mh-copy",children:[n.jsx("h3",{children:le.step==="ACTIVE"?"Sessão remota iniciada (Auditada)":"Iniciar acesso remoto (1 clique)"}),n.jsxs("div",{className:"m-sub",children:[n.jsx("span",{children:ce(Q.hostname)}),n.jsx("span",{children:"·"}),n.jsxs("span",{className:"m-mono",children:["ID ",tc(((Wr=le.connection)==null?void 0:Wr.rustdesk_id)||(ae==null?void 0:ae.rustdesk_id))]})]})]})]}),n.jsx("div",{className:"mh-right",children:n.jsx(wo,{type:"button",onClick:()=>xe(w=>({...w,open:!1})),"aria-label":"Fechar",children:n.jsx($n,{size:15})})})]}),le.error&&n.jsx(rs,{$tone:"danger",children:le.error}),le.step==="CONFIRM"?(()=>{const w=km(ae),B=le.reason.trim().length,ee=Math.max(0,5-B),Ie=!w||B>=5,re=!!(le.error&&w&&B<5);return n.jsxs("form",{noValidate:!0,onSubmit:oo,style:{display:"flex",flexDirection:"column",gap:12},children:[n.jsxs(Ou,{children:[n.jsxs("div",{className:"ts-cell",children:[n.jsx("span",{className:"ts-k",children:"Estação"}),n.jsx("span",{className:"ts-v",children:ce(Q.hostname)})]}),n.jsxs("div",{className:"ts-cell",children:[n.jsx("span",{className:"ts-k",children:"RustDesk ID"}),n.jsx("span",{className:"ts-v",children:tc(ae==null?void 0:ae.rustdesk_id)})]}),n.jsxs("div",{className:"ts-cell",children:[n.jsx("span",{className:"ts-k",children:"Servidor"}),n.jsx("span",{className:"ts-v",children:(ae==null?void 0:ae.server_host)||"Self-Hosted"})]})]}),n.jsxs(ib,{$ok:Ie,$invalid:re,children:[n.jsxs("div",{className:"rf-head",children:[n.jsx("label",{htmlFor:"remote-session-reason",children:w?"Motivo ou nº do chamado * (obrigatório)":"Motivo ou nº do chamado (opcional — registrado na auditoria)"}),w&&n.jsx("span",{className:"rf-status","data-remote-reason-status":"true",children:Ie?"✓ Pronto para conectar":`Faltam ${ee} caractere${ee===1?"":"s"}`})]}),n.jsx("input",{ref:Pn,id:"remote-session-reason",type:"text",maxLength:255,"aria-required":w,"aria-invalid":re,placeholder:"Ex.: Chamado #4412 — Configuração de impressora na recepção",value:le.reason,onChange:$e=>xe(he=>({...he,reason:$e.target.value,error:""}))}),n.jsxs("div",{className:"rf-chips",role:"group","aria-label":"Atalhos rápidos de motivo",children:[n.jsx("span",{className:"rf-chips-label",children:"Atalhos:"}),Eb.map($e=>n.jsx("button",{type:"button",className:"rf-chip","data-remote-reason-chip":$e,"data-active":le.reason.trim()===$e?"true":"false",onClick:()=>{var he;xe(qe=>({...qe,reason:$e,error:""}));try{(he=Pn.current)==null||he.focus()}catch{}},children:$e},$e))]})]}),n.jsx(rs,{$tone:"brand",children:"Conexão direta sem pedir código ao usuário. Por transparência LGPD, um aviso discreto será exibido na bandeja da estação informando o suporte da TI."}),n.jsxs(gi,{children:[n.jsx("div",{className:"mf-left",children:n.jsx("span",{style:{fontSize:"0.71rem",color:de.colors.textMuted},children:"Cofre AES-256-GCM · Rotação automática pós-sessão"})}),n.jsxs("div",{className:"mf-right",children:[n.jsx(Cr,{type:"button",disabled:le.busy,onClick:()=>xe($e=>({...$e,open:!1})),children:"Cancelar"}),n.jsx(Cr,{type:"submit",$variant:"primary",disabled:le.busy,"data-remote-confirm-connect":"true",children:le.busy?"Abrindo sessão...":"Conectar agora"})]})]})]})})():n.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[n.jsx(rs,{$tone:"ok",children:"Sessão auditada registrada e aviso LGPD enviado à estação. Clique abaixo para abrir o RustDesk diretamente (ou copie a senha individual se abrir manualmente)."}),n.jsxs(lb,{children:[n.jsxs("a",{className:"ra-launch-primary",href:((ps=le.connection)==null?void 0:ps.launch_uri)||"#","data-remote-launch-uri":((uo=le.connection)==null?void 0:uo.launch_uri)||"",children:[n.jsx(va,{size:14}),n.jsx("span",{children:"Abrir 1 clique (pulso-remote://)"})]}),n.jsx("a",{className:"ra-launch-secondary",href:((wr=le.connection)==null?void 0:wr.fallback_uri)||"#",children:n.jsx("span",{children:"Abrir rustdesk://"})})]}),n.jsxs(ab,{children:[n.jsxs("div",{className:"rc-row",children:[n.jsxs("div",{children:[n.jsx("div",{className:"rc-k",children:"ID da estação"}),n.jsx("div",{className:"rc-v",children:tc((Ar=le.connection)==null?void 0:Ar.rustdesk_id)})]}),n.jsxs("div",{children:[n.jsx("div",{className:"rc-k",children:"Servidor institucional"}),n.jsx("div",{className:"rc-v",children:((Sr=le.connection)==null?void 0:Sr.server_host)||"—"})]})]}),n.jsxs("div",{className:"rc-row",style:{paddingTop:8,borderTop:"1px solid rgba(30,36,32,0.08)"},children:[n.jsxs("div",{children:[n.jsxs("div",{className:"rc-k",children:[n.jsx(l1,{size:11,style:{verticalAlign:"-1px",marginRight:4}}),"Senha individual da estação (uso único — rotaciona ao encerrar)"]}),n.jsx("div",{className:"rc-v","data-remote-session-password":"true",children:le.showPassword?((jr=le.connection)==null?void 0:jr.session_password)||"—":"••••••••••••••••••••"})]}),n.jsxs("div",{className:"rc-btns",children:[n.jsxs(Cr,{type:"button",onClick:()=>xe(w=>({...w,showPassword:!w.showPassword})),children:[le.showPassword?n.jsx(zg,{size:13}):n.jsx(Mg,{size:13}),n.jsx("span",{children:le.showPassword?"Ocultar":"Mostrar"})]}),n.jsxs(Cr,{type:"button",$copied:le.copiedPass,onClick:()=>{var w,B;(w=le.connection)!=null&&w.session_password&&((B=navigator.clipboard)==null||B.writeText(le.connection.session_password).catch(()=>{}),xe(ee=>({...ee,copiedPass:!0})),setTimeout(()=>xe(ee=>({...ee,copiedPass:!1})),1800))},children:[le.copiedPass?n.jsx(dn,{size:13}):n.jsx(ji,{size:13}),n.jsx("span",{children:le.copiedPass?"Copiada":"Copiar senha"})]})]})]})]}),n.jsxs(gi,{children:[n.jsx("div",{className:"mf-left",children:n.jsx("span",{style:{fontSize:"0.71rem",color:de.colors.textMuted},children:"Encerre ao finalizar para rotacionar a senha."})}),n.jsxs("div",{className:"mf-right",children:[n.jsx(Cr,{type:"button",disabled:le.ending,onClick:()=>xe(w=>({...w,open:!1})),children:"Manter aberta"}),n.jsxs(Cr,{type:"button",$variant:"danger",disabled:le.ending,"data-remote-end-session":"true",onClick:()=>{var w;return zn((w=le.session)==null?void 0:w.session_uuid)},children:[n.jsx(ko,{size:13}),n.jsx("span",{children:le.ending?"Encerrando...":"Encerrar e rotacionar"})]})]})]})]})]})})]})}const _m={PRINTER:{label:"Impressora",short:"Impressora",color:"#2D6A4F"},SWITCH:{label:"Switch",short:"Switch",color:"#1D4ED8"},ROUTER:{label:"Roteador",short:"Roteador",color:"#0F766E"},ACCESS_POINT:{label:"Access Point",short:"Wi-Fi AP",color:"#6D28D9"},UPS:{label:"Nobreak (UPS)",short:"Nobreak",color:"#B45309"},OTHER:{label:"Ativo de Rede",short:"Outro",color:"#475569"}},Em={ONLINE:{label:"Online",bg:"rgba(31, 122, 84, 0.12)",fg:"#166534",dot:"#1F7A54"},WARNING:{label:"Atenção",bg:"rgba(217, 119, 6, 0.14)",fg:"#92400E",dot:"#D97706"},CRITICAL:{label:"Crítico",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},OFFLINE:{label:"Offline",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},UNKNOWN:{label:"Aguardando",bg:"rgba(100, 116, 139, 0.12)",fg:"#475569",dot:"#64748B"}},Cm={black:"#1F2937",cyan:"#0284C7",magenta:"#BE185D",yellow:"#CA8A04",drum:"#64748B"};function $b(e,o=15){switch(e){case"PRINTER":return n.jsx(Zn,{size:o});case"SWITCH":return n.jsx(Ip,{size:o});case"ROUTER":case"ACCESS_POINT":return n.jsx(Lg,{size:o});case"UPS":return n.jsx(ko,{size:o});default:return n.jsx(Ei,{size:o})}}function Rb(e){if(e==null||Number.isNaN(Number(e)))return"—";const o=Math.max(0,Math.floor(Number(e))),i=Math.floor(o/86400),l=Math.floor(o%86400/3600),u=Math.floor(o%3600/60);return i>0?`${i}d ${l}h`:l>0?`${l}h ${u}m`:`${u}m`}const Ib=N.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(15, 23, 42, 0.28);
  display: flex;
  justify-content: flex-end;
  pointer-events: auto;
`,Ab=N.aside`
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
`,Tb=N.div`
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
`,Mb=N.div`
  flex: 1;
  overflow-y: auto;
  padding: 16px 20px 26px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,$m=N.span`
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
`,Lb=N.div`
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
`,Ob=N.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(76px, 1fr));
  gap: 6px;
`,Fb=N.div`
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
`,Db=N.div`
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
`,Bb=N.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,Fr=N.button`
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
`,Hb=N.div`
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
`,Im=N.div`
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
`,Ub=Bs`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,Wb=Bs`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(260%); }
`,Vb=N.div`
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
    animation: ${Wb} 1.05s cubic-bezier(0.4, 0, 0.2, 1) infinite;
  }
`,Gb=N.span`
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
    animation: ${Ub} 0.72s linear infinite;
    flex-shrink: 0;
  }
`,qb=N.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: opacity 180ms ease;
  opacity: ${({$loading:e})=>e?.56:1};
  pointer-events: ${({$loading:e})=>e?"none":"auto"};
`,Kb=N.div`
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
`,Yb=N.div`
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
`,Qb=N.table`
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
`,Xb=N.div`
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
`,Jb=N.div`
  position: fixed;
  inset: 0;
  z-index: 120;
  background: rgba(16, 22, 19, 0.42);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`,Zb=N.div`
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
`;function ev({token:e,deviceId:o,currentUser:i,syncNonce:l=0,onClose:u,onEditDevice:p,onDeletedDevice:m,onUpdatedDevice:v,onOpenUnitInMap:S,onOpenProbeMachine:V}){var ft,Ft,Ke,Ge,Xe,Ue,Vt;const[P,z]=y.useState(null),[X,me]=y.useState(30),[J,Z]=y.useState(!1),[L,K]=y.useState(!0),[k,$]=y.useState(!1),[q,G]=y.useState(!1),[ge,te]=y.useState(null),[ye,A]=y.useState(null),We=y.useRef(X);We.current=X;const ve=y.useRef(0),Le=(i==null?void 0:i.role)==="TECH_N1"||(i==null?void 0:i.role)==="ADMIN_N2",ae=(i==null?void 0:i.role)==="ADMIN_N2",Oe=y.useCallback(async()=>{if(!(!e||!o))try{const U=await Ce.getNetworkDeviceDetail(e,o,We.current);z(U)}catch(U){te({tone:"danger",text:U.message||"Falha ao carregar ativo de rede."})}finally{K(!1)}},[e,o]);y.useEffect(()=>{K(!0),Z(!1),te(null),Oe()},[Oe,l]);const it=y.useCallback(async U=>{if(!e||!o||U===X)return;me(U),Z(!0);const De=++ve.current;try{const Ye=await Ce.getNetworkDevicePrintAudit(e,o,U);if(ve.current!==De)return;Ye!=null&&Ye.print_audit&&z(_t=>_t&&{..._t,print_audit:Ye.print_audit})}catch(Ye){ve.current===De&&te({tone:"danger",text:Ye.message||"Falha ao atualizar período de impressões."})}finally{ve.current===De&&Z(!1)}},[e,o,X]);if(!o)return null;const F=(P==null?void 0:P.device)||null,Te=(P==null?void 0:P.snapshots)||[],T=(P==null?void 0:P.alerts)||[],W=(P==null?void 0:P.unit_probe)||null,R=(P==null?void 0:P.print_audit)||null,g=(F==null?void 0:F.metrics)||{},H=_m[F==null?void 0:F.device_type]||_m.OTHER,ue=F!=null&&F.maintenance_mode?{label:"Em manutenção",bg:"rgba(100, 116, 139, 0.14)",fg:"#334155",dot:"#64748B"}:Em[F==null?void 0:F.health_status]||Em.UNKNOWN,pe=()=>{var De;const U=(F==null?void 0:F.ip_address)||(F==null?void 0:F.hostname);U&&((De=navigator.clipboard)==null||De.writeText(U).catch(()=>{}),G(!0),setTimeout(()=>G(!1),1800))},je=async()=>{var U;if(!(!F||k)){$(!0),te(null);try{const De=await Ce.probeNetworkDeviceNow(e,F.id);te({tone:"ok",text:`Sondagem imediata enviada para a sonda ${((U=De.probe_machine)==null?void 0:U.hostname)||"da unidade"}. Os dados atualizam em alguns segundos.`})}catch(De){te({tone:"danger",text:De.message})}finally{$(!1)}}},Pe=async()=>{if(!(!F||k)){$(!0),te(null);try{const U=!F.maintenance_mode,De=await Ce.updateNetworkDevice(e,F.id,{maintenance_mode:U});te({tone:"ok",text:U?"Modo manutenção ativado — alertas deste ativo foram silenciados.":"Modo manutenção desativado — monitoramento normal retomado."}),v==null||v(De.device),await Oe()}catch(U){te({tone:"danger",text:U.message})}finally{$(!1)}}},le=async U=>{try{await Ce.acknowledgeNetworkAlert(e,U),await Oe()}catch(De){te({tone:"danger",text:De.message})}},xe=async U=>{if(!(!Le||k||!(U!=null&&U.machine_id))){$(!0),te(null);try{await Ce.dispatchAuthorizedTask(e,{machineId:U.machine_id,taskCode:"CLEAR_PRINT_QUEUE",parameters:{job_id:Number(U.spooler_job_id||0),printer_name:U.printer_name||(F==null?void 0:F.name)||""},reason:`Limpar fila da impressora sem reiniciar Spooler (${(F==null?void 0:F.name)||(F==null?void 0:F.ip_address)})`}),U.id&&await Ce.dismissPrintQueueEntry(e,U.id).catch(()=>{}),A(null),await Oe(),te({tone:"ok",text:`Limpeza da fila enviada para ${U.machine_hostname||"a estação"} sem reiniciar o serviço Spooler.`})}catch(De){te({tone:"danger",text:De.message||"Falha ao limpar fila de impressão."})}finally{$(!1)}}},He=async U=>{if(!(!Le||k||!(U!=null&&U.id))){$(!0),te(null);try{await Ce.dismissPrintQueueEntry(e,U.id),(ye==null?void 0:ye.id)===U.id&&A(null),await Oe(),te({tone:"ok",text:"Erro de fila de impressão removido do painel."})}catch(De){te({tone:"danger",text:De.message||"Falha ao excluir erro da fila."})}finally{$(!1)}}},Fe=async()=>{if(!(!F||!ae||k)&&window.confirm(`Remover "${F.name}" (${F.ip_address||F.hostname||"sem IP"}) do monitoramento?`)){$(!0);try{await Ce.deleteNetworkDevice(e,F.id),m==null||m(F.id),u==null||u()}catch(U){te({tone:"danger",text:U.message}),$(!1)}}},Rt=Math.max(20,...Te.map(U=>U.latency_ms!==null&&U.latency_ms!==void 0?Number(U.latency_ms):0));return n.jsxs(Ib,{onClick:u,"data-network-drawer":"true",children:[n.jsxs(Ab,{onClick:U=>U.stopPropagation(),children:[n.jsxs(Tb,{children:[n.jsxs("div",{className:"title-wrap",children:[n.jsxs("span",{className:"eyebrow",children:[$b(F==null?void 0:F.device_type,13),H.label,F!=null&&F.unit_name?` · ${F.unit_name}`:""]}),n.jsx("h2",{children:(F==null?void 0:F.name)||(L?"Carregando ativo...":"Ativo de Rede")}),F&&n.jsxs("div",{className:"sub-meta",children:[n.jsxs($m,{$bg:ue.bg,$fg:ue.fg,$dot:ue.dot,children:[n.jsx("span",{className:"dot"}),ue.label]}),n.jsxs(zb,{type:"button",onClick:pe,title:F.ip_address?"Copiar endereço IP":"Copiar hostname",children:[F.ip_address||F.hostname||"Aguardando DHCP",q?n.jsx(dn,{size:12}):n.jsx(ji,{size:12})]}),F.hostname&&F.ip_address&&n.jsx("span",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:F.hostname}),F.sector_name&&n.jsx("span",{children:F.sector_name})]})]}),n.jsx(Pb,{type:"button",onClick:u,"aria-label":"Fechar painel do ativo",children:n.jsx($n,{size:16})})]}),n.jsxs(Mb,{children:[L&&!F&&n.jsx(rc,{$tone:"ok",children:"Carregando telemetria do ativo de rede..."}),ge&&n.jsx(rc,{$tone:ge.tone,children:ge.text}),F&&n.jsxs(n.Fragment,{children:[F.status_reason&&F.health_status!=="ONLINE"&&n.jsxs(rc,{$tone:F.health_status==="OFFLINE"||F.health_status==="CRITICAL"?"danger":"warn",children:[n.jsx("strong",{children:"Diagnóstico:"})," ",F.status_reason]}),n.jsxs(Lb,{children:[n.jsxs("div",{className:"cell",children:[n.jsx("span",{className:"lbl",children:"Latência"}),n.jsx("span",{className:"val",children:F.latency_ms!==null&&F.latency_ms!==void 0?`${F.latency_ms} ms`:"—"})]}),n.jsxs("div",{className:"cell",children:[n.jsx("span",{className:"lbl",children:"Perda"}),n.jsx("span",{className:"val",children:F.packet_loss_pct!==null&&F.packet_loss_pct!==void 0?`${F.packet_loss_pct}%`:"—"})]}),n.jsxs("div",{className:"cell",children:[n.jsx("span",{className:"lbl",children:"Uptime"}),n.jsx("span",{className:"val",children:Rb(F.uptime_seconds)})]}),n.jsxs("div",{className:"cell",children:[n.jsx("span",{className:"lbl",children:"SNMP"}),n.jsx("span",{className:"val",children:g.snmp_ok?"Ativo":g.ipp_ok?"IPP":"ICMP/TCP"})]})]}),n.jsxs(So,{children:[n.jsxs("div",{className:"sec-head",children:[n.jsxs("span",{className:"sec-title",children:[n.jsx(Rc,{size:14})," Ações operacionais"]}),(W==null?void 0:W.elected_machine)&&n.jsxs("span",{className:"sec-sub",children:["Sonda: ",n.jsx("strong",{children:W.elected_machine.hostname}),W.failover_active?" (failover)":""]})]}),n.jsxs(Bb,{children:[Le&&n.jsxs(Fr,{type:"button",$variant:"primary",onClick:je,disabled:k,children:[n.jsx($c,{size:14})," Testar agora"]}),(W==null?void 0:W.elected_machine)&&V&&n.jsxs(Fr,{type:"button",onClick:()=>V(W.elected_machine.id),title:"Abrir estação sonda da mesma LAN (para acessar a interface web via RustDesk)",children:[n.jsx(Da,{size:14}),W.elected_machine.rustdesk_ready?"Acessar via Sonda (RustDesk)":"Abrir PC Sonda"]}),F.management_url&&n.jsx(Fr,{type:"button",onClick:()=>window.open(F.management_url,"_blank","noopener,noreferrer"),children:"Abrir interface web"}),F.sector_id&&S&&n.jsxs(Fr,{type:"button",onClick:()=>{S(F.unit_id,F.id),u==null||u()},children:[n.jsx(Ic,{size:14})," Ver no Mapa 3D"]}),Le&&n.jsx(Fr,{type:"button",onClick:Pe,disabled:k,children:F.maintenance_mode?"Sair de manutenção":"Modo manutenção"}),Le&&p&&n.jsxs(Fr,{type:"button",onClick:()=>p(F),children:[n.jsx(wc,{size:14})," Editar"]}),ae&&n.jsxs(Fr,{type:"button",$variant:"danger",onClick:Fe,disabled:k,children:[n.jsx(_i,{size:14})," Excluir"]})]})]}),F.device_type==="PRINTER"&&n.jsxs(n.Fragment,{children:[n.jsxs(So,{children:[n.jsxs("div",{className:"sec-head",children:[n.jsxs("span",{className:"sec-title",children:[n.jsx(Zn,{size:14})," Tinta / Toner & Status de Hardware"]}),n.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[g.printer_status&&n.jsx("span",{style:{fontSize:"0.66rem",fontWeight:700,padding:"2px 7px",borderRadius:999,background:"rgba(31,122,84,0.1)",color:"#166534"},children:g.printer_status}),g.page_count!==null&&g.page_count!==void 0&&n.jsxs("span",{className:"sec-sub",children:[n.jsx("strong",{children:Number(g.page_count).toLocaleString("pt-BR")})," págs totais"]})]})]}),Array.isArray(g.printer_errors)&&g.printer_errors.length>0&&n.jsxs(rc,{$tone:"danger",children:[n.jsx(is,{size:13,style:{verticalAlign:"middle",marginRight:5}}),n.jsx("strong",{children:"Erros detectados:"})," ",g.printer_errors.join(" · ")]}),Array.isArray(g.toners)&&g.toners.length>0?g.toners.map((U,De)=>{const Ye=U.level_pct,_t=Ye!==null&&Ye<=Number(F.toner_crit_pct??5),Ze=Ye!==null&&!_t&&Ye<=Number(F.toner_warn_pct??15),nr=U.color&&U.color.startsWith("#")?U.color:Cm[U.color]||Cm.black;return n.jsxs(Rm,{$color:nr,$warn:Ze,$crit:_t,children:[n.jsxs("div",{className:"t-top",children:[n.jsx("span",{className:"t-name",children:U.name}),n.jsx("span",{className:"t-pct",children:Ye!==null?`${Ye}%`:U.supply_status||"OK"})]}),n.jsx("div",{className:"t-bar",children:n.jsx("div",{className:"t-fill",style:{width:`${Ye!==null?Ye:100}%`}})})]},`${U.name}-${De}`)}):n.jsx("span",{className:"sec-sub",children:g.snmp_ok||g.ipp_ok?"A impressora respondeu ao protocolo, mas este modelo não expôs os níveis de tinta/toner via SNMP nem IPP.":'Para ler nível de tinta/toner automaticamente, mantenha IPP (porta 631) ou SNMP v2c (community "public") ativos na interface web da impressora.'})]}),n.jsxs(So,{"data-printer-queue":"true",children:[n.jsxs("div",{className:"sec-head",children:[n.jsxs("span",{className:"sec-title",children:[n.jsx(as,{size:14})," Fila de impressão ao vivo"]}),n.jsxs("span",{className:"sec-sub",children:[((ft=R==null?void 0:R.live_queue)==null?void 0:ft.length)||0," na fila das estações",(R==null?void 0:R.ipp_queued_count)!==null&&(R==null?void 0:R.ipp_queued_count)!==void 0?` · ${R.ipp_queued_count} na impressora (IPP)`:""]})]}),R!=null&&R.live_queue&&R.live_queue.length>0?R.live_queue.map(U=>n.jsxs(Xb,{$err:!!U.is_error,children:[n.jsxs("div",{className:"q-main",children:[n.jsxs("span",{className:"q-title",children:[U.user_name," · ",U.machine_hostname]}),n.jsxs("span",{className:"q-sub",children:[U.job_status,U.pages_total>0?` · ${U.pages_printed}/${U.pages_total} pág(s)`:""]})]}),Le&&n.jsxs("div",{className:"q-actions",children:[U.machine_id&&n.jsx(Fr,{type:"button","data-queue-open-modal":"true",style:{height:26,padding:"0 8px",fontSize:"0.7rem"},disabled:k,onClick:()=>A(U),title:"Abrir opções para limpar a fila sem reiniciar o Spooler",children:"Limpar fila"}),U.id&&n.jsx(Fr,{type:"button",$variant:"danger","data-queue-dismiss-btn":"true",style:{height:26,width:26,padding:0},disabled:k,onClick:()=>He(U),title:"Excluir este erro da fila no painel","aria-label":"Excluir erro da fila no painel",children:n.jsx(_i,{size:12})})]})]},`${U.machine_id}-${U.spooler_job_id}-${U.id}`)):n.jsx("span",{className:"sec-sub",children:"Nenhum trabalho pendente na fila de impressão no momento."})]}),n.jsxs(So,{"data-printer-audit":"true","aria-busy":J,children:[n.jsxs("div",{className:"sec-head",children:[n.jsxs("span",{className:"sec-title",children:[n.jsx(Ei,{size:14})," Impressões auditadas (por quem)"]}),n.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[J&&n.jsxs(Gb,{role:"status","aria-live":"polite",children:[n.jsx("span",{className:"ring","aria-hidden":"true"}),"Atualizando…"]}),n.jsx(Kb,{children:[{d:1,label:"Hoje"},{d:7,label:"7d"},{d:30,label:"30d"}].map(U=>n.jsx("button",{type:"button",disabled:J,className:X===U.d?"active":"",onClick:()=>it(U.d),children:U.label},U.d))})]})]}),J&&n.jsx(Vb,{"aria-hidden":"true"}),n.jsxs(qb,{$loading:J,children:[n.jsxs(Yb,{children:[n.jsxs("div",{className:"mk",children:[n.jsx("span",{className:"mk-lbl",children:"Págs hoje"}),n.jsx("span",{className:"mk-val",children:((Ft=R==null?void 0:R.totals)==null?void 0:Ft.pages_today)??0})]}),n.jsxs("div",{className:"mk",children:[n.jsxs("span",{className:"mk-lbl",children:["Audit. (",X,"d)"]}),n.jsx("span",{className:"mk-val",children:((Ke=R==null?void 0:R.totals)==null?void 0:Ke.pages_period)??0})]}),n.jsxs("div",{className:"mk",children:[n.jsxs("span",{className:"mk-lbl",children:["Real SNMP (",X,"d)"]}),n.jsx("span",{className:"mk-val",style:{color:"#2D6A4F"},children:((Ge=R==null?void 0:R.totals)==null?void 0:Ge.snmp_pages_period)??0})]}),n.jsxs("div",{className:"mk",children:[n.jsx("span",{className:"mk-lbl",children:"Trabalhos"}),n.jsx("span",{className:"mk-val",children:((Xe=R==null?void 0:R.totals)==null?void 0:Xe.jobs_period)??0})]}),n.jsxs("div",{className:"mk",children:[n.jsx("span",{className:"mk-lbl",children:"Erros"}),n.jsx("span",{className:"mk-val",style:{color:(((Ue=R==null?void 0:R.totals)==null?void 0:Ue.errors_period)||0)>0?"#C81E1E":void 0},children:((Vt=R==null?void 0:R.totals)==null?void 0:Vt.errors_period)??0})]})]}),R!=null&&R.by_user&&R.by_user.length>0?n.jsxs(n.Fragment,{children:[n.jsxs(Qb,{children:[n.jsx("thead",{children:n.jsxs("tr",{children:[n.jsx("th",{children:"Usuário"}),n.jsx("th",{children:"Estação"}),n.jsx("th",{style:{textAlign:"right"},children:"Trabs."}),n.jsx("th",{style:{textAlign:"right"},children:"Págs."})]})}),n.jsx("tbody",{children:R.by_user.slice(0,8).map(U=>n.jsxs("tr",{children:[n.jsx("td",{style:{fontWeight:600},children:U.user_name}),n.jsx("td",{style:{color:"#64748B",fontSize:"0.69rem"},children:(U.machines||[]).join(", ")||"—"}),n.jsx("td",{className:"num",children:U.jobs_count}),n.jsx("td",{className:"num",children:U.pages_total})]},U.user_name))})]}),R.recent_jobs&&R.recent_jobs.length>0&&n.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4,marginTop:4},children:[n.jsx("span",{className:"sec-sub",style:{fontWeight:700},children:"Últimas impressões"}),R.recent_jobs.slice(0,6).map(U=>n.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"0.71rem",padding:"4px 0",borderBottom:"1px solid rgba(148,163,184,0.16)"},children:[n.jsxs("span",{children:[n.jsx("strong",{children:U.user_name})," · ",U.machine_hostname]}),n.jsxs("span",{style:{fontFamily:"monospace",color:U.status==="ERROR"?"#C81E1E":"#334155"},children:[U.status==="ERROR"?"Erro":`${U.pages} pág`," ·"," ",new Date(U.printed_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})]})]},U.id))]})]}):n.jsx("span",{className:"sec-sub",children:"Nenhuma impressão auditada neste período ainda. Assim que as estações com PulsoRMMService v2.20.0+ imprimirem nesta impressora, a contagem por usuário aparecerá aqui automaticamente (LGPD: títulos de documentos não são coletados)."})]})]})]}),(F.device_type==="SWITCH"||F.device_type==="ROUTER"||F.device_type==="ACCESS_POINT")&&n.jsxs(So,{children:[n.jsxs("div",{className:"sec-head",children:[n.jsxs("span",{className:"sec-title",children:[n.jsx(Ip,{size:14})," Interfaces & Portas"]}),g.ports_total?n.jsxs("span",{className:"sec-sub",children:[n.jsx("strong",{children:g.ports_up??0})," / ",g.ports_total," UP"]}):null]}),Array.isArray(g.ports)&&g.ports.length>0?n.jsx(Ob,{children:g.ports.map(U=>n.jsxs(Fb,{$up:U.status==="UP",title:`${U.name} — ${U.status}${U.speed_mbps?` (${U.speed_mbps} Mbps)`:""}`,children:[n.jsxs("div",{className:"p-top",children:[n.jsxs("span",{children:["#",U.index]}),n.jsx("span",{className:"p-dot"})]}),n.jsx("span",{className:"p-name",children:U.name}),n.jsx("span",{className:"p-spd",children:U.status==="UP"?U.speed_mbps>=1e3?`${(U.speed_mbps/1e3).toFixed(0)} Gbps`:U.speed_mbps?`${U.speed_mbps} Mbps`:"UP":"DOWN"})]},`${U.index}-${U.name}`))}):n.jsx("span",{className:"sec-sub",children:g.snmp_ok?"Sem tabela IF-MIB retornada.":"Habilite SNMP v2c no equipamento para visualizar o mapa de portas UP/DOWN."})]}),F.device_type==="UPS"&&n.jsxs(So,{children:[n.jsxs("div",{className:"sec-head",children:[n.jsxs("span",{className:"sec-title",children:[n.jsx(ko,{size:14})," Energia & Bateria (UPS-MIB)"]}),n.jsxs($m,{$bg:g.on_battery?"rgba(200,30,30,0.12)":"rgba(31,122,84,0.12)",$fg:g.on_battery?"#991B1B":"#166534",$dot:g.on_battery?"#C81E1E":"#1F7A54",children:[n.jsx("span",{className:"dot"}),g.on_battery?"Em bateria":"Rede elétrica"]})]}),n.jsxs(Rm,{$color:g.battery_pct!==null&&g.battery_pct<=25?"#C81E1E":"#1F7A54",$crit:g.battery_pct!==null&&g.battery_pct<=25,children:[n.jsxs("div",{className:"t-top",children:[n.jsx("span",{className:"t-name",children:"Carga da bateria"}),n.jsx("span",{className:"t-pct",children:g.battery_pct!==null&&g.battery_pct!==void 0?`${g.battery_pct}%`:"—"})]}),n.jsx("div",{className:"t-bar",children:n.jsx("div",{className:"t-fill",style:{width:`${g.battery_pct??0}%`}})})]}),n.jsxs(Im,{children:[n.jsx("span",{className:"k",children:"Tensão entrada"}),n.jsx("span",{className:"v mono",children:g.input_voltage!==null&&g.input_voltage!==void 0?`${g.input_voltage} V`:"—"}),n.jsx("span",{className:"k",children:"Carga saída"}),n.jsx("span",{className:"v mono",children:g.output_load_pct!==null&&g.output_load_pct!==void 0?`${g.output_load_pct}%`:"—"})]})]}),Te.length>0&&n.jsxs(So,{children:[n.jsxs("div",{className:"sec-head",children:[n.jsxs("span",{className:"sec-title",children:[n.jsx(as,{size:14})," Últimas ",Te.length," sondagens"]}),n.jsx("span",{className:"sec-sub",children:"Disponibilidade e latência"})]}),n.jsx(Db,{children:Te.map((U,De)=>{const Ye=U.health_status==="OFFLINE"||U.health_status==="CRITICAL",_t=U.health_status==="WARNING",Ze=Ye?100:Math.max(18,Math.min(100,Math.round((U.latency_ms||3)/Rt*100))),nr=Ye?"#C81E1E":_t?"#D97706":"#1F7A54";return n.jsx("div",{className:"bar",style:{height:`${Ze}%`,background:nr},title:`${U.health_status} · ${U.latency_ms!==null?`${U.latency_ms}ms`:"sem resposta"}`},U.id||De)})})]}),T.length>0&&n.jsxs(So,{children:[n.jsx("div",{className:"sec-head",children:n.jsxs("span",{className:"sec-title",children:[n.jsx(is,{size:14})," Histórico de alertas (",T.length,")"]})}),T.slice(0,6).map(U=>n.jsxs(Hb,{children:[n.jsxs("div",{children:[n.jsx("div",{className:"a-msg",children:U.message}),n.jsxs("div",{className:"a-meta",children:[U.status," · ",U.alert_type,U.acknowledged_by?` · Reconhecido por ${U.acknowledged_by}`:""]})]}),U.status==="OPEN"&&Le&&n.jsxs(Fr,{type:"button",onClick:()=>le(U.id),children:[n.jsx(u1,{size:13})," Reconhecer"]})]},U.id))]}),n.jsxs(So,{children:[n.jsx("div",{className:"sec-head",children:n.jsx("span",{className:"sec-title",children:"Identidade e configuração"})}),n.jsxs(Im,{children:[n.jsx("span",{className:"k",children:"Fabricante"}),n.jsx("span",{className:"v",children:F.vendor||"—"}),n.jsx("span",{className:"k",children:"Modelo"}),n.jsx("span",{className:"v",children:F.model||"—"}),n.jsx("span",{className:"k",children:"Hostname (DHCP)"}),n.jsx("span",{className:"v mono",children:F.hostname||F.sys_name||"—"}),n.jsx("span",{className:"k",children:"MAC Address"}),n.jsx("span",{className:"v mono",children:F.mac_address||"—"}),n.jsx("span",{className:"k",children:"Rastreio DHCP"}),n.jsx("span",{className:"v",children:F.hostname&&F.mac_address?"Automático (Hostname/DNS + MAC)":F.hostname?"Automático (Hostname/DNS)":F.mac_address?"Automático (MAC Address)":"IP fixo (MAC será capturado na 1ª sonda)"}),n.jsx("span",{className:"k",children:"Portas abertas"}),n.jsx("span",{className:"v mono",children:Array.isArray(g.open_ports)&&g.open_ports.length>0?g.open_ports.join(", "):"—"}),n.jsx("span",{className:"k",children:"sysDescr"}),n.jsx("span",{className:"v",children:F.sys_descr||"—"}),n.jsx("span",{className:"k",children:"Intervalo"}),n.jsxs("span",{className:"v mono",children:[F.poll_interval_sec,"s"]}),n.jsx("span",{className:"k",children:"Última sonda"}),n.jsx("span",{className:"v",children:F.last_checked_at?`${new Date(F.last_checked_at).toLocaleString("pt-BR")} (${F.last_probe_hostname||"sonda"})`:"Aguardando 1ª leitura"})]})]})]})]})]}),ye&&n.jsx(Jb,{onClick:()=>!k&&A(null),children:n.jsxs(Zb,{role:"dialog","aria-modal":"true","aria-label":"Gerenciar erro na fila de impressão",onClick:U=>U.stopPropagation(),children:[n.jsxs("div",{className:"qm-head",children:[n.jsxs("div",{children:[n.jsx("h3",{children:"Gerenciar fila de impressão"}),n.jsx("p",{className:"qm-sub",children:ye.printer_name||(F==null?void 0:F.name)||"Impressora"})]}),n.jsx(Fr,{type:"button",style:{height:28,width:28,padding:0},disabled:k,onClick:()=>A(null),"aria-label":"Fechar modal",title:"Fechar",children:n.jsx($n,{size:14})})]}),n.jsxs("div",{className:"qm-info",children:[n.jsx("span",{className:"k",children:"Estação"}),n.jsx("span",{className:"v",children:ye.machine_hostname||"—"}),n.jsx("span",{className:"k",children:"Usuário"}),n.jsx("span",{className:"v",children:ye.user_name||"—"}),n.jsx("span",{className:"k",children:"Status"}),n.jsx("span",{className:"v",children:ye.job_status||"—"}),n.jsx("span",{className:"k",children:"Páginas"}),n.jsx("span",{className:"v",children:ye.pages_total>0?`${ye.pages_printed||0}/${ye.pages_total}`:"—"})]}),n.jsxs("p",{className:"qm-note",children:["A limpeza cancela o trabalho na fila do Windows ",n.jsx("strong",{children:"sem reiniciar o serviço Spooler"}),". Se o erro já foi resolvido localmente ou o computador está offline, você pode apenas excluir o alerta da fila no painel."]}),n.jsxs("div",{className:"qm-actions",children:[ye.machine_id&&n.jsxs(Fr,{type:"button",$variant:"primary","data-queue-clear-no-restart":"true",disabled:k,onClick:()=>xe(ye),children:[n.jsx(Zn,{size:13}),n.jsx("span",{children:k?"Enviando...":"Limpar fila (sem reiniciar Spooler)"})]}),ye.id&&n.jsxs(Fr,{type:"button",$variant:"danger","data-queue-modal-dismiss":"true",disabled:k,onClick:()=>He(ye),children:[n.jsx(_i,{size:13}),n.jsx("span",{children:"Excluir erro do painel"})]})]}),n.jsx("div",{className:"qm-foot",children:n.jsx(Fr,{type:"button",disabled:k,onClick:()=>A(null),children:"Fechar"})})]})})]})}const Ni="__NO_NEIGHBORHOOD__",tv=["Ipojuca Centro","Nossa Senhora do Ó","Porto de Galinhas","Camela","Serrambi","Maracaípe","Rurópolis","Muro Alto","Cupe","Engenho Maranhão","Suape"],Am={USF:"USF",POLICLINICA:"Policlínica",CAPS:"CAPS",UPA:"UPA",HOSPITAL:"Hospital",CEO:"CEO",SEDE:"Sede"};function Os(e){return ce(String((e==null?void 0:e.neighborhood)||"").trim())}function Ci(e){return Os(e)||Ni}function nc(e){return e===Ni?"Sem bairro":e}function Tm(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}const rv=Bs`
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,nv=N.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  flex: 1 1 160px;

  @media (max-width: 767px) {
    flex: 1 1 110px;
  }
`,ov=N.button`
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
    background: ${({$dotColor:e})=>e||$t.CRITICAL.accent};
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
`,sv=N.div`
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
`,Pm=N.button`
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
`,iv=N.div`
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
`,av=N.div`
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
`,lv=N.button`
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
`,cv=N.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  max-height: 92px;
  overflow-y: auto;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
`,Mm=N.button`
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
    background: ${$t.CRITICAL.accent};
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
`,dv=N.div`
  max-height: min(360px, 52vh);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
`,uv=N.div`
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
`,pv=N.button`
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
    color: ${$t.CRITICAL.text};
  }

  .u-stat-off24 {
    color: ${$t.OFFLINE_24H.text};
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
`,fv=N.div`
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
`,hv=N.div`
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
`;function mv({units:e=[],selectedUnitId:o=null,neighborhoodFilter:i="ALL",onNeighborhoodFilterChange:l,onSelectUnit:u}){var it,F,Te;const[p,m]=y.useState(!1),[v,S]=y.useState(""),[V,P]=y.useState(0),z=y.useRef(null),X=y.useRef(null),me=y.useMemo(()=>e.find(T=>Number(T.id)===Number(o))||e[0]||null,[e,o]),J=y.useMemo(()=>{var W,R;const T=new Map;for(const g of e){const H=Ci(g),ue=T.get(H)||{key:H,label:nc(H),count:0,criticalCount:0,totalMachines:0};ue.count+=1,ue.criticalCount+=Number(((W=g.summary)==null?void 0:W.CRITICAL)||0),ue.totalMachines+=Number(((R=g.summary)==null?void 0:R.total)||0),T.set(H,ue)}return[...T.values()].sort((g,H)=>g.key===Ni?1:H.key===Ni?-1:g.label.localeCompare(H.label,"pt-BR"))},[e]),Z=y.useMemo(()=>i==="ALL"?"ALL":J.some(T=>T.key===i)?i:"ALL",[i,J]),L=y.useMemo(()=>Z==="ALL"?e:e.filter(T=>Ci(T)===Z),[e,Z]),K=y.useMemo(()=>{const T=Tm(v.trim());return T?L.filter(W=>Tm(`${ce(W.name)} ${W.code||""} ${Os(W)} ${Am[W.unit_type]||W.unit_type||""}`).includes(T)):L},[L,v]),k=y.useMemo(()=>{if(!(Z==="ALL"&&!v.trim()&&J.length>1))return[{key:"FLAT",label:null,items:K}];const W=new Map;for(const R of K){const g=Ci(R);W.has(g)||W.set(g,{key:g,label:nc(g),items:[]}),W.get(g).items.push(R)}return[...W.values()].sort((R,g)=>R.key===Ni?1:g.key===Ni?-1:R.label.localeCompare(g.label,"pt-BR"))},[K,Z,v,J.length]),$=y.useMemo(()=>k.flatMap(T=>T.items),[k]);y.useEffect(()=>{if(!p)return;const T=W=>{z.current&&!z.current.contains(W.target)&&m(!1)};return document.addEventListener("mousedown",T),()=>document.removeEventListener("mousedown",T)},[p]),y.useEffect(()=>{const T=W=>{var R,g;if((W.ctrlKey||W.metaKey)&&W.key.toLowerCase()==="k"){const H=String(((R=document.activeElement)==null?void 0:R.tagName)||"").toLowerCase();if(!!((g=document.activeElement)!=null&&g.closest('[role="dialog"]'))&&(H==="input"||H==="textarea"||H==="select"))return;W.preventDefault(),m(pe=>!pe)}else W.key==="Escape"&&p&&m(!1)};return window.addEventListener("keydown",T),()=>window.removeEventListener("keydown",T)},[p]),y.useEffect(()=>{if(p){const T=$.findIndex(W=>Number(W.id)===Number(o));P(T>=0?T:0),setTimeout(()=>{var W;return(W=X.current)==null?void 0:W.focus()},20)}else S("")},[p]),y.useEffect(()=>{P(0)},[Z,v]);const q=T=>{T&&(u&&u(T.id),m(!1))},G=T=>{if(L.length<=1)return;const W=L.findIndex(g=>Number(g.id)===Number(o)),R=W<0?0:(W+T+L.length)%L.length;u&&u(L[R].id)},ge=T=>{if(T.key==="ArrowDown")T.preventDefault(),$.length>0&&P(W=>(W+1)%$.length);else if(T.key==="ArrowUp")T.preventDefault(),$.length>0&&P(W=>(W-1+$.length)%$.length);else if(T.key==="Enter"){T.preventDefault();const W=$[V];W&&q(W)}else T.key==="Escape"&&(T.preventDefault(),m(!1))},te=Z!=="ALL"?nc(Z):Os(me)||"Todas",ye=ce((me==null?void 0:me.name)||"Selecionar unidade"),A=Number(((it=me==null?void 0:me.summary)==null?void 0:it.total)||0),We=Number(((F=me==null?void 0:me.summary)==null?void 0:F.CRITICAL)||0)>0,ve=Number(((Te=me==null?void 0:me.summary)==null?void 0:Te.OFFLINE_24H)||0)>0,Le=We?$t.CRITICAL.accent:ve?$t.OFFLINE_24H.accent:null,ae=L.findIndex(T=>Number(T.id)===Number(o)),Oe=Z==="ALL"?"todas as unidades":`bairro ${nc(Z)}`;return n.jsxs(nv,{ref:z,"data-unit-picker":"root",children:[n.jsxs(ov,{type:"button","data-unit-picker":"trigger",$open:p,$hasFilter:Z!=="ALL",$dotColor:Le,"aria-haspopup":"listbox","aria-expanded":p,title:`Unidade ativa: ${ye} · ${te} (${A} estações) — Clique ou pressione Ctrl+K para filtrar por bairro`,onClick:()=>m(T=>!T),children:[n.jsxs("span",{className:"p-bairro",children:[n.jsx(Ic,{size:12}),n.jsx("span",{children:te})]}),n.jsx("span",{className:"p-sep","aria-hidden":"true"}),n.jsx("span",{className:"p-unit",children:ye}),n.jsx("span",{className:"p-cnt",children:A}),Le&&n.jsx("span",{className:"p-alert-dot","aria-hidden":"true"}),n.jsx("span",{className:"p-chev","aria-hidden":"true",children:n.jsx(Pa,{size:13})})]}),L.length>1&&n.jsxs(sv,{"aria-label":"Alternar rapidamente entre unidades",children:[n.jsx(Pm,{type:"button","data-unit-picker":"prev",onClick:()=>G(-1),title:`Unidade anterior em ${Oe} (${ae>=0?`${ae+1}/${L.length}`:L.length})`,"aria-label":`Unidade anterior em ${Oe}`,children:n.jsx(Cc,{size:13})}),n.jsx(Pm,{type:"button","data-unit-picker":"next",onClick:()=>G(1),title:`Próxima unidade em ${Oe} (${ae>=0?`${ae+1}/${L.length}`:L.length})`,"aria-label":`Próxima unidade em ${Oe}`,children:n.jsx(dp,{size:13})})]}),p&&n.jsxs(iv,{role:"dialog","aria-label":"Selecionar unidade de saúde por bairro","data-unit-picker":"popover",children:[n.jsxs(av,{children:[n.jsx("span",{className:"s-ico","aria-hidden":"true",children:n.jsx(Fa,{size:14})}),n.jsx("input",{ref:X,type:"text","data-unit-picker":"search",placeholder:"Buscar unidade, sigla ou bairro...","aria-label":"Buscar unidade, sigla ou bairro",value:v,onChange:T=>S(T.target.value),onKeyDown:ge}),v&&n.jsx(lv,{type:"button",onClick:()=>S(""),title:"Limpar busca","aria-label":"Limpar busca",children:n.jsx($n,{size:13})})]}),n.jsxs(cv,{role:"tablist","aria-label":"Filtrar unidades por bairro",children:[n.jsxs(Mm,{type:"button",role:"tab","aria-selected":Z==="ALL","data-neighborhood-chip":"ALL",$active:Z==="ALL",onClick:()=>l&&l("ALL"),children:[n.jsx("span",{children:"Todos"}),n.jsx("span",{className:"n-cnt",children:e.length})]}),J.map(T=>{const W=Z===T.key;return n.jsxs(Mm,{type:"button",role:"tab","aria-selected":W,"data-neighborhood-chip":T.key,$active:W,onClick:()=>l&&l(W?"ALL":T.key),title:`${T.label}: ${T.count} ${T.count===1?"unidade":"unidades"} (${T.totalMachines} PCs)`,children:[T.criticalCount>0&&n.jsx("span",{className:"n-dot","aria-hidden":"true"}),n.jsx("span",{children:T.label}),n.jsx("span",{className:"n-cnt",children:T.count})]},T.key)})]}),n.jsx(dv,{role:"listbox","aria-label":"Lista de unidades de saúde",children:$.length===0?n.jsxs(fv,{children:[n.jsx("span",{children:"Nenhuma unidade encontrada para esse filtro."}),n.jsx("button",{type:"button",onClick:()=>{S(""),l&&l("ALL")},children:"Mostrar todas as unidades"})]}):k.map(T=>n.jsxs(Xt.Fragment,{children:[T.label&&n.jsxs(uv,{children:[n.jsxs("span",{className:"g-left",children:[n.jsx(Ic,{size:11}),n.jsx("span",{children:T.label})]}),n.jsxs("span",{className:"g-cnt",children:[T.items.length," ",T.items.length===1?"unidade":"unidades"]})]}),T.items.map(W=>{var Fe,Rt,ft,Ft;const R=$.findIndex(Ke=>Number(Ke.id)===Number(W.id)),g=Number(W.id)===Number(o),H=R===V,ue=ce(W.name),pe=Os(W),je=Am[W.unit_type]||W.unit_type||"USF",Pe=Number(((Fe=W.summary)==null?void 0:Fe.total)||0),le=Number(((Rt=W.summary)==null?void 0:Rt.CRITICAL)||0),xe=Number(((ft=W.summary)==null?void 0:ft.OFFLINE_24H)||0),He=Number(((Ft=W.summary)==null?void 0:Ft.pending_messages)||0);return n.jsxs(pv,{type:"button",role:"option","aria-selected":g,"data-unit-option":W.id,$selected:g,$highlighted:H,onMouseEnter:()=>P(R),onClick:()=>q(W),children:[n.jsxs("div",{className:"u-main",children:[n.jsx("div",{className:"u-title",children:n.jsx("span",{className:"u-name-txt",children:ue})}),n.jsxs("div",{className:"u-sub",children:[n.jsx("span",{children:je}),W.code&&n.jsxs("span",{children:["· ",W.code]}),!T.label&&pe&&n.jsxs("span",{children:["· ",pe]})]})]}),n.jsxs("div",{className:"u-right",children:[le>0&&n.jsxs("span",{className:"u-stat u-stat-crit",title:`${le} em estado crítico`,children:["● ",le]}),xe>0&&n.jsxs("span",{className:"u-stat u-stat-off24",title:`${xe} offline há mais de 24h`,children:[n.jsx(as,{size:10}),xe]}),He>0&&n.jsxs("span",{className:"u-stat u-stat-msg",title:`${He} mensagem(ns) pendente(s)`,children:[n.jsx(Ms,{size:10}),He]}),n.jsxs("span",{className:"u-pcs",children:[Pe," ",Pe===1?"PC":"PCs"]}),n.jsx("span",{className:"u-check","aria-hidden":"true",children:g&&n.jsx(dn,{size:13,strokeWidth:2.4})})]})]},W.id)})]},T.key))}),n.jsxs(hv,{children:[n.jsxs("span",{children:[$.length," de ",e.length," ",e.length===1?"unidade":"unidades"," · ",J.length," ",J.length===1?"bairro":"bairros"]}),n.jsx("span",{children:"↑↓ navegar · Enter abrir · Esc"})]})]})]})}const gv=[{value:"USF",label:"USF — Unidade de Saúde da Família"},{value:"POLICLINICA",label:"Policlínica Municipal"},{value:"CAPS",label:"CAPS — Centro de Atenção Psicossocial"},{value:"UPA",label:"UPA — Unidade de Pronto Atendimento"},{value:"HOSPITAL",label:"Hospital Municipal"},{value:"CEO",label:"CEO — Centro de Especialidades"},{value:"SEDE",label:"Sede Administrativa / Central TI"}],Fu=[{value:"LOBBY",group:"CORP",label:"Recepção Empresarial",desc:"Balcão corporativo, sofá lounge e TV"},{value:"OPEN",group:"CORP",label:"Escritório Corporativo",desc:"Ilhas de trabalho, vidro e multifuncional"},{value:"EXEC",group:"CORP",label:"Gabinete / Diretoria",desc:"Mesa executiva em L, lounge e credenza"},{value:"MEET",group:"CORP",label:"Sala de Reuniões",desc:'Mesa de conferência, TV 75" e café'},{value:"TI",group:"CORP",label:"Sala Técnica / TI",desc:"Rack de servidores 42U e piso técnico"},{value:"REC",group:"CLINIC",label:"Recepção Clínica",desc:"Balcão em L, longarina e triagem"},{value:"CONS",group:"CLINIC",label:"Consultório",desc:"Maca clínica, pia e biombo"},{value:"FARM",group:"CLINIC",label:"Farmácia / Vacina",desc:"Estantes médicas e câmara fria"},{value:"ADM",group:"CLINIC",label:"Admin / Enfermagem",desc:"Coordenação e apoio assistencial"}],xv=[{value:1,label:"1º Andar (Térreo)"},{value:2,label:"2º Andar"},{value:3,label:"3º Andar"}];function zm(e,o="SETOR"){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9\s-]/g," ").trim().replace(/\s+/g,"-").replace(/-+/g,"-").slice(0,16)||o}function Lm(e,o=""){const i=String((e==null?void 0:e.room_theme)||"").trim().toUpperCase();if(["REC","CONS","FARM","ADM","TI","LOBBY","OPEN","EXEC","MEET"].includes(i))return i;const l=`${(e==null?void 0:e.code)||""} ${(e==null?void 0:e.name)||""}`.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();return l.includes("GABINET")||l.includes("DIRET")||l.includes("SECRET")?"EXEC":l.includes("REUNI")||l.includes("CONFER")||l.includes("AUDIT")?"MEET":l.includes("LOBBY")||l.includes("HALL")||l.includes("PROTOCOL")?"LOBBY":l.includes("TI")||l.includes("CPD")||(e==null?void 0:e.id)===8?"TI":String(o||"").toUpperCase()==="SEDE"?"OPEN":l.includes("REC")||l.includes("ACOLH")||(e==null?void 0:e.id)===1?"REC":l.includes("CONS")||l.includes("MED")||l.includes("PSI")||(e==null?void 0:e.id)===2?"CONS":l.includes("FAR")||l.includes("VAC")||l.includes("LAB")||(e==null?void 0:e.id)===3?"FARM":"ADM"}const yv=N.div`
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(36, 41, 37, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
`,bv=N.div`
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
`,vv=N.div`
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
`,wv=N.button`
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
`,Om=N.div`
  display: flex;
  gap: 6px;
  padding: 10px 20px 0;
  background: #f8faf8;
  border-bottom: 1px solid #e4e8e3;
  flex-wrap: wrap;
`,xi=N.button`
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
`,Sv=N.form`
  padding: 16px 20px 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 13px;
`,yi=N.div`
  display: grid;
  grid-template-columns: ${({$cols:e})=>e||"1fr"};
  gap: 10px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`,$r=N.div`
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
`,jv=N.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;

  @media (max-width: 540px) {
    grid-template-columns: repeat(2, 1fr);
  }
`,Nv=N.button`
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
`,kv=N.div`
  border: 1px solid #e4e8e3;
  border-radius: 7px;
  padding: 10px 12px;
  background: #f8faf8;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,_v=N.button`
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
`,Ev=N.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 6px;
  border-top: 1px solid #e4e8e3;
`,Fm=N.button`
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
`;function Cv({isOpen:e,initialMode:o="CREATE_UNIT",units:i=[],activeUnit:l=null,targetSector:u=null,machines:p=[],onClose:m,onCreateUnit:v,onUpdateUnit:S,onDeleteUnit:V,onCreateSector:P,onUpdateSector:z,onDeleteSector:X,onApplyCorporateTemplate:me=null,onReorganizeUnitLayout:J=null,defaultFloorLevel:Z=1}){var et;const[L,K]=y.useState(o),[k,$]=y.useState(!1),[q,G]=y.useState(""),[ge,te]=y.useState(""),[ye,A]=y.useState(""),[We,ve]=y.useState(!1),[Le,ae]=y.useState("USF"),[Oe,it]=y.useState(""),[F,Te]=y.useState(""),[T,W]=y.useState(!0),[R,g]=y.useState(""),H=y.useMemo(()=>{const Y=new Set(tv);for(const Ve of i){const ht=Os(Ve);ht&&Y.add(ht)}return[...Y].sort((Ve,ht)=>Ve.localeCompare(ht,"pt-BR"))},[i]),[ue,pe]=y.useState(""),[je,Pe]=y.useState(""),[le,xe]=y.useState(!1),[He,Fe]=y.useState("CONS"),[Rt,ft]=y.useState(1),[Ft,Ke]=y.useState(!0),[Ge,Xe]=y.useState(!0),[Ue,Vt]=y.useState(!1),[U,De]=y.useState(""),[Ye,_t]=y.useState(""),[Ze,nr]=y.useState("9"),[nt,It]=y.useState("5"),[jt,Rr]=y.useState(""),or=y.useMemo(()=>Ac(i.filter(Y=>Number(Y.id)!==Number(l==null?void 0:l.id)),Y=>Y.name),[i,l]),Mt=y.useMemo(()=>Ac(((l==null?void 0:l.sectors)||[]).filter(Y=>Number(Y.id)!==Number(u==null?void 0:u.id)),Y=>Y.name),[l,u]),zt=y.useMemo(()=>u?p.filter(Y=>Number(Y.sector_id)===Number(u.id)).length:0,[p,u]),Yr=Number(((et=l==null?void 0:l.summary)==null?void 0:et.total)??p.length??0),Dr=l==null?void 0:l.id,br=u==null?void 0:u.id;if(y.useEffect(()=>{var Y,Ve;e&&(K(o),G(""),$(!1),o==="CREATE_UNIT"?(te(""),A(""),ve(!1),ae("USF"),it(""),Te(""),W(!0)):o==="EDIT_UNIT"&&l?(te(ce(l.name||"")),A(l.code||""),ve(!0),ae(l.unit_type||"USF"),it(Os(l)),Te(ce(l.address||""))):o==="DELETE_UNIT"?g((Y=or[0])!=null&&Y.id?String(or[0].id):""):o==="CREATE_SECTOR"?(pe(""),Pe(""),xe(!1),Fe((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),ft(Math.max(1,Number(Z||1))),Ke(!0),Xe(!0),Vt(!1),De(""),_t(""),nr((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),It((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):o==="EDIT_SECTOR"&&u?(pe(ce(u.name||"")),Pe(u.code||""),xe(!0),Fe(Lm(u,l==null?void 0:l.unit_type)),ft(Math.max(1,Number(u.floor_level||1))),Ke(!1),Vt(!1),De(String(u.bounds_x??0)),_t(String(u.bounds_z??0)),nr(String(u.width_3d??9)),It(String(u.depth_3d??5))):o==="DELETE_SECTOR"&&Rr((Ve=Mt[0])!=null&&Ve.id?String(Mt[0].id):""))},[e,o,Dr,br]),!e)return null;const At=Y=>{var Ve,ht;G(""),K(Y),Y==="CREATE_UNIT"?(te(""),A(""),ve(!1),ae("USF"),it(""),Te(""),W(!0)):Y==="EDIT_UNIT"&&l?(te(ce(l.name||"")),A(l.code||""),ve(!0),ae(l.unit_type||"USF"),it(Os(l)),Te(ce(l.address||""))):Y==="DELETE_UNIT"?g((Ve=or[0])!=null&&Ve.id?String(or[0].id):""):Y==="CREATE_SECTOR"?(pe(""),Pe(""),xe(!1),Fe((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),ft(Math.max(1,Number(Z||1))),Ke(!0),Xe(!0),Vt(!1),De(""),_t(""),nr((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),It((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):Y==="EDIT_SECTOR"&&u?(pe(ce(u.name||"")),Pe(u.code||""),xe(!0),Fe(Lm(u,l==null?void 0:l.unit_type)),ft(Math.max(1,Number(u.floor_level||1))),Ke(!1),Vt(!1),De(String(u.bounds_x??0)),_t(String(u.bounds_z??0)),nr(String(u.width_3d??9)),It(String(u.depth_3d??5))):Y==="DELETE_SECTOR"&&Rr((ht=Mt[0])!=null&&ht.id?String(Mt[0].id):"")},Qr=async Y=>{Y.preventDefault(),G(""),$(!0);try{L==="CREATE_UNIT"?await v({name:ge,code:ye,unit_type:Le,neighborhood:Oe,address:F,create_default_sectors:T,corporate_template:Le==="SEDE"?T:!1}):L==="EDIT_UNIT"&&l?await S(l.id,{name:ge,code:ye,unit_type:Le,neighborhood:Oe,address:F}):L==="DELETE_UNIT"&&l?await V(l.id,{target_unit_id:R?Number(R):void 0}):L==="CREATE_SECTOR"&&l?await P(l.id,{name:ue,code:je,room_theme:He,floor_level:Number(Rt||1),auto_size:Ge,...Ge?{}:{width_3d:Number(Ze||9),depth_3d:Number(nt||5)},...Ft?{}:{bounds_x:U===""?void 0:Number(U),bounds_z:Ye===""?void 0:Number(Ye)}}):L==="EDIT_SECTOR"&&u?await z(u.id,{name:ue,code:je,room_theme:He,floor_level:Number(Rt||1),width_3d:Number(Ze||9),depth_3d:Number(nt||5),bounds_x:U===""?void 0:Number(U),bounds_z:Ye===""?void 0:Number(Ye)}):L==="DELETE_SECTOR"&&u&&await X(u.id,{target_sector_id:jt?Number(jt):void 0}),m()}catch(Ve){G((Ve==null?void 0:Ve.message)||"Não foi possível concluir a operação.")}finally{$(!1)}},fn=L==="EDIT_SECTOR"||L==="DELETE_SECTOR",An={CREATE_UNIT:"Cadastrar Nova Unidade de Saúde",EDIT_UNIT:`Editar Unidade — ${ce((l==null?void 0:l.name)||"")}`,DELETE_UNIT:`Excluir Unidade — ${ce((l==null?void 0:l.name)||"")}`,CREATE_SECTOR:`Novo Setor em ${ce((l==null?void 0:l.name)||"Unidade")}`,EDIT_SECTOR:`Editar Setor — ${ce((u==null?void 0:u.name)||"")}`,DELETE_SECTOR:`Excluir Setor — ${ce((u==null?void 0:u.name)||"")}`}[L];return n.jsx(yv,{onClick:()=>!k&&m(),children:n.jsxs(bv,{onClick:Y=>Y.stopPropagation(),role:"dialog","aria-modal":"true",children:[n.jsxs(vv,{children:[n.jsxs("div",{children:[n.jsxs("div",{className:"m-kicker",children:["ESTRUTURA DA REDE // ",l?ce(l.code):"RMM"]}),n.jsx("div",{className:"m-title",children:An})]}),n.jsx(wv,{type:"button",onClick:()=>!k&&m(),title:"Fechar",children:"✕"})]}),fn?n.jsxs(Om,{children:[n.jsx(xi,{type:"button",$active:L==="EDIT_SECTOR",onClick:()=>At("EDIT_SECTOR"),children:"Editar Setor"}),n.jsx(xi,{type:"button",$danger:!0,$active:L==="DELETE_SECTOR",onClick:()=>At("DELETE_SECTOR"),children:"Excluir Setor"})]}):n.jsxs(Om,{children:[n.jsx(xi,{type:"button",$active:L==="CREATE_UNIT",onClick:()=>At("CREATE_UNIT"),children:"+ Nova Unidade"}),l&&n.jsxs(n.Fragment,{children:[n.jsx(xi,{type:"button",$active:L==="CREATE_SECTOR",onClick:()=>At("CREATE_SECTOR"),children:"+ Novo Setor"}),n.jsx(xi,{type:"button",$active:L==="EDIT_UNIT",onClick:()=>At("EDIT_UNIT"),children:"Editar Unidade"}),n.jsx(xi,{type:"button",$danger:!0,$active:L==="DELETE_UNIT",onClick:()=>At("DELETE_UNIT"),children:"Excluir Unidade"})]})]}),n.jsxs(Sv,{onSubmit:Qr,children:[q&&n.jsx(Ca,{$tone:"danger",children:q}),(L==="CREATE_UNIT"||L==="EDIT_UNIT")&&n.jsxs(n.Fragment,{children:[n.jsxs(yi,{$cols:"2fr 1fr",children:[n.jsxs($r,{children:[n.jsx("label",{children:"Nome da Unidade de Saúde *"}),n.jsx("input",{type:"text",required:!0,placeholder:"Ex: USF Camela / UPA Ipojuca",value:ge,onChange:Y=>{const Ve=Y.target.value;te(Ve),!We&&L==="CREATE_UNIT"&&A(zm(Ve,"UNI"))}})]}),n.jsxs($r,{children:[n.jsxs("label",{children:["Sigla / Código",n.jsx("span",{className:"hint",children:"Única"})]}),n.jsx("input",{type:"text",placeholder:"Ex: USF-CAM",value:ye,onChange:Y=>{ve(!0),A(Y.target.value.toUpperCase())}})]})]}),n.jsxs(yi,{$cols:"1fr 1fr",children:[n.jsxs($r,{children:[n.jsx("label",{children:"Tipo de Estabelecimento"}),n.jsx("select",{value:Le,onChange:Y=>ae(Y.target.value),children:gv.map(Y=>n.jsx("option",{value:Y.value,children:Y.label},Y.value))})]}),n.jsxs($r,{children:[n.jsxs("label",{children:["Bairro / Distrito",n.jsx("span",{className:"hint",children:"Filtro da navbar"})]}),n.jsx("input",{type:"text",list:"rmm-ipojuca-neighborhoods",placeholder:"Ex: Camela, Nossa Senhora do Ó...",value:Oe,onChange:Y=>it(Y.target.value)}),n.jsx("datalist",{id:"rmm-ipojuca-neighborhoods",children:H.map(Y=>n.jsx("option",{value:Y},Y))})]})]}),n.jsxs($r,{children:[n.jsx("label",{children:"Endereço / Referência"}),n.jsx("input",{type:"text",placeholder:"Ex: Av. Principal, próximo à praça central",value:F,onChange:Y=>Te(Y.target.value)})]}),L==="CREATE_UNIT"&&n.jsxs(Du,{children:[n.jsx("input",{type:"checkbox",checked:T,onChange:Y=>W(Y.target.checked)}),n.jsx("span",{children:Le==="SEDE"?"Gerar planta empresarial pronta (2 andares · 8 salas corporativas: Recepção, Regulação, Vigilância, TI, Gabinete, Reuniões, Financeiro e RH)":"Criar planta inicial com 4 setores padrão (Recepção, Consultório, Farmácia e Adm)"})]}),L==="EDIT_UNIT"&&l&&me&&n.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(45, 106, 79, 0.25)",background:"rgba(45, 106, 79, 0.05)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[n.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[n.jsx("strong",{children:"Edifício Empresarial (2 andares):"})," configura esta unidade como"," ",n.jsx("code",{children:"SEDE"})," e adiciona salas corporativas no 1º e 2º andar preservando setores que já possuem PCs."]}),n.jsx("button",{type:"button",disabled:k,onClick:async()=>{$(!0),G("");try{await me(l.id),m()}catch(Y){G((Y==null?void 0:Y.message)||"Falha ao aplicar planta empresarial.")}finally{$(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #2D6A4F",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Aplicar planta 2 andares"})]}),L==="EDIT_UNIT"&&l&&(l.sectors||[]).length>=2&&J&&n.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(51, 65, 85, 0.22)",background:"rgba(51, 65, 85, 0.04)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[n.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[n.jsx("strong",{children:"Balancear corredores da planta:"})," redistribui automaticamente as"," ",(l.sectors||[]).length," salas em corredores simétricos (com galeria de ligação em 1ª Pessoa), preservando todos os computadores e nomes."]}),n.jsx("button",{type:"button",disabled:k,"data-modal-reorganize":"true",onClick:async()=>{$(!0),G("");try{await J(l.id),m()}catch(Y){G((Y==null?void 0:Y.message)||"Falha ao reorganizar corredores da planta.")}finally{$(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #334155",background:"#FFFFFF",color:"#242925",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Reorganizar corredores"})]})]}),L==="DELETE_UNIT"&&l&&n.jsxs(n.Fragment,{children:[or.length===0?n.jsxs(Ca,{$tone:"danger",children:["Esta é a única unidade ativa no painel. Crie outra unidade antes de excluir"," ",n.jsx("strong",{children:ce(l.name)}),"."]}):n.jsxs(Ca,{$tone:"warning",children:["A unidade ",n.jsx("strong",{children:ce(l.name)})," possui"," ",n.jsxs("strong",{children:[(l.sectors||[]).length," setor(es)"]})," e"," ",n.jsxs("strong",{children:[Yr," computador(es)"]})," vinculados. Esta ação remove permanentemente a unidade e todos os seus setores."]}),or.length>0&&Yr>0&&n.jsxs($r,{children:[n.jsx("label",{children:"Realocar computadores existentes para qual unidade?"}),n.jsx("select",{value:R,onChange:Y=>g(Y.target.value),required:!0,children:or.map(Y=>n.jsxs("option",{value:Y.id,children:["[",Y.code,"] ",ce(Y.name)]},Y.id))})]})]}),(L==="CREATE_SECTOR"||L==="EDIT_SECTOR")&&n.jsxs(n.Fragment,{children:[n.jsxs(yi,{$cols:"2fr 1fr",children:[n.jsxs($r,{children:[n.jsx("label",{children:"Nome do Setor *"}),n.jsx("input",{type:"text",required:!0,placeholder:"Ex: Sala de Vacina, Consultório 02, CPD",value:ue,onChange:Y=>{const Ve=Y.target.value;pe(Ve),!le&&L==="CREATE_SECTOR"&&Pe(zm(Ve,"SETOR"))}})]}),n.jsxs($r,{children:[n.jsxs("label",{children:["Sigla / Código",n.jsx("span",{className:"hint",children:"Única na unidade"})]}),n.jsx("input",{type:"text",placeholder:"Ex: VAC-01",value:je,onChange:Y=>{xe(!0),Pe(Y.target.value.toUpperCase())}})]})]}),n.jsx(yi,{$cols:"1fr",children:n.jsxs($r,{children:[n.jsxs("label",{children:["Pavimento (Andar)",n.jsx("span",{className:"hint",children:"Permite prédios empresariais de 2+ andares"})]}),n.jsx("select",{value:Rt,onChange:Y=>ft(Number(Y.target.value)),children:xv.map(Y=>n.jsx("option",{value:Y.value,children:Y.label},Y.value))})]})}),n.jsxs($r,{children:[n.jsxs("label",{children:["Estilo do Ambiente & Mobiliário 3D",n.jsx("span",{className:"hint",children:"Salas empresariais ou clínicas"})]}),n.jsx(jv,{children:((l==null?void 0:l.unit_type)==="SEDE"?Fu:[...Fu.filter(Y=>Y.group==="CLINIC"),...Fu.filter(Y=>Y.group==="CORP")]).map(Y=>n.jsxs(Nv,{type:"button",$selected:He===Y.value,onClick:()=>Fe(Y.value),children:[n.jsx("div",{className:"t-code",children:Y.value}),n.jsx("div",{className:"t-name",children:Y.label}),n.jsx("div",{className:"t-desc",children:Y.desc})]},Y.value))})]}),n.jsx(_v,{type:"button",onClick:()=>Vt(Y=>!Y),children:Ue?"▾ Ocultar layout e medidas 3D":"▸ Layout e medidas 3D (Avançado)"}),Ue&&n.jsxs(kv,{children:[L==="CREATE_SECTOR"&&n.jsxs(Du,{style:{background:"#FFFFFF"},children:[n.jsx("input",{type:"checkbox",checked:Ft,onChange:Y=>Ke(Y.target.checked)}),n.jsx("span",{children:"Posicionar automaticamente no próximo espaço livre da planta (sem colisão)"})]}),L==="CREATE_SECTOR"&&n.jsxs(Du,{style:{background:"#FFFFFF"},children:[n.jsx("input",{type:"checkbox",checked:Ge,onChange:Y=>Xe(Y.target.checked)}),n.jsx("span",{children:"Tamanho automático — a sala assume a medida predominante da unidade e encaixa na malha existente"})]}),n.jsxs(yi,{$cols:"repeat(2, 1fr)",children:[n.jsxs($r,{children:[n.jsx("label",{children:"Largura da Sala (m)"}),n.jsx("input",{type:"number",step:"0.5",min:"4",max:"24",value:Ze,disabled:L==="CREATE_SECTOR"&&Ge,onChange:Y=>nr(Y.target.value)})]}),n.jsxs($r,{children:[n.jsx("label",{children:"Profundidade da Sala (m)"}),n.jsx("input",{type:"number",step:"0.5",min:"3.5",max:"16",value:nt,disabled:L==="CREATE_SECTOR"&&Ge,onChange:Y=>It(Y.target.value)})]})]}),(!Ft||L==="EDIT_SECTOR")&&n.jsxs(yi,{$cols:"repeat(2, 1fr)",children:[n.jsxs($r,{children:[n.jsx("label",{children:"Posição X Centro (m)"}),n.jsx("input",{type:"number",step:"0.5",value:U,placeholder:"-4.5, 4.5, 13.5...",onChange:Y=>De(Y.target.value)})]}),n.jsxs($r,{children:[n.jsx("label",{children:"Posição Z Centro (m)"}),n.jsx("input",{type:"number",step:"0.5",value:Ye,placeholder:"-3.5 (Norte) ou 3.5 (Sul)",onChange:Y=>_t(Y.target.value)})]})]})]})]}),L==="DELETE_SECTOR"&&u&&n.jsxs(n.Fragment,{children:[Mt.length===0&&zt>0?n.jsxs(Ca,{$tone:"danger",children:["O setor ",n.jsx("strong",{children:ce(u.name)})," é o único setor desta unidade e contém ",n.jsxs("strong",{children:[zt," computador(es)"]}),". Crie outro setor antes de excluí-lo para permitir a transferência."]}):n.jsxs(Ca,{$tone:"warning",children:["Confirma a exclusão do setor"," ",n.jsx("strong",{children:ce(u.name)})," (",u.code,") da unidade ",n.jsx("strong",{children:ce((l==null?void 0:l.name)||"")}),"?",zt>0?` Os ${zt} computador(es) alocados serão transferidos para o setor selecionado abaixo.`:" Este setor não possui computadores alocados."]}),Mt.length>0&&zt>0&&n.jsxs($r,{children:[n.jsx("label",{children:"Transferir computadores deste setor para:"}),n.jsx("select",{value:jt,onChange:Y=>Rr(Y.target.value),required:!0,children:Mt.map(Y=>n.jsxs("option",{value:Y.id,children:["[",Y.code,"] ",ce(Y.name)]},Y.id))})]})]}),n.jsxs(Ev,{children:[n.jsx(Fm,{type:"button",onClick:()=>!k&&m(),disabled:k,children:"Cancelar"}),n.jsx(Fm,{type:"submit",$variant:L==="DELETE_UNIT"||L==="DELETE_SECTOR"?"danger":"primary",disabled:k||L==="DELETE_UNIT"&&or.length===0||L==="DELETE_SECTOR"&&Mt.length===0&&zt>0,children:k?"Processando...":L==="CREATE_UNIT"?"Criar Unidade":L==="EDIT_UNIT"?"Salvar Unidade":L==="DELETE_UNIT"?"Confirmar Exclusão da Unidade":L==="CREATE_SECTOR"?"Criar Setor 3D":L==="EDIT_SECTOR"?"Salvar Setor":"Confirmar Exclusão do Setor"})]})]})]})})}const oc=.38,Dm=.35,Bg=1.24,$v=.18,Rv=3.25;function Rn(e){const o=Math.round(Number((e==null?void 0:e.floor_level)||1));return!Number.isFinite(o)||o<1?1:Math.min(5,o)}function Hg(e=1){return(Math.max(1,Math.round(Number(e||1))||1)-1)*Rv}function bi(e=[]){const o=new Set;for(const i of e)o.add(Rn(i));return o.size===0?[1]:Array.from(o).sort((i,l)=>i-l)}function Ug(e){const o=Number(e.bounds_x||0),i=Number(e.bounds_z||0),l=Number(e.width_3d||9),u=Number(e.depth_3d||5),p=l/2,m=u/2,v=Rn(e);return{id:Number(e.id),name:e.name||e.code||`Setor ${e.id}`,roomTheme:String(e.room_theme||"").trim().toUpperCase(),floorLevel:v,floorY:Hg(v),bx:o,bz:i,w:l,d:u,hw:p,hd:m,x0:o-p,x1:o+p,z0:i-m,z1:i+m}}function za(e,o,i,l){return Math.min(o,l)-Math.max(e,i)}function Bu(e,o,i=[]){const l=i.map(([m,v])=>[Math.max(e,m),Math.min(o,v)]).filter(([m,v])=>v-m>.04).sort((m,v)=>m[0]-v[0]),u=[];let p=e;for(const[m,v]of l)m-p>.04&&u.push([p,m]),p=Math.max(p,v);return o-p>.04&&u.push([p,o]),u}function Wg(e=[],o=1){var K;if(!e.length)return{boxes:[],neighborsBySector:new Map,horizontalBands:[],transversalBands:[],corridorBands:[],doors:[],doorBySector:new Map,hasLayoutWarning:!1,layoutWarningReason:""};const i=e.map(Ug),l=((K=i[0])==null?void 0:K.floorLevel)||Number(o||1),u=new Map;for(const k of i){let $=!1,q=!1,G=!1,ge=!1;for(const te of i)te.id!==k.id&&(za(k.x0,k.x1,te.x0,te.x1)>Dm&&(Math.abs(te.z1-k.z0)<oc&&($=!0),Math.abs(te.z0-k.z1)<oc&&(q=!0)),za(k.z0,k.z1,te.z0,te.z1)>Dm&&(Math.abs(te.x1-k.x0)<oc&&(G=!0),Math.abs(te.x0-k.x1)<oc&&(ge=!0)));u.set(k.id,{north:$,south:q,west:G,east:ge})}const p=[...i].sort((k,$)=>k.bz-$.bz||k.bx-$.bx),m=[];for(const k of p){let $=m.find(q=>Math.abs(q.bz-k.bz)<.45);$||($={bz:k.bz,z0:k.z0,z1:k.z1,x0:k.x0,x1:k.x1,boxes:[]},m.push($)),$.boxes.push(k),$.z0=Math.min($.z0,k.z0),$.z1=Math.max($.z1,k.z1),$.x0=Math.min($.x0,k.x0),$.x1=Math.max($.x1,k.x1)}m.sort((k,$)=>k.z0-$.z0);const v=i.reduce((k,$)=>Math.min(k,$.x0),1/0),S=[];for(let k=0;k<m.length-1;k+=1){const $=m[k],q=m[k+1],G=q.z0-$.z1;G>=.8&&S.push({kind:"horizontal",x0:Math.min($.x0,q.x0),x1:Math.max($.x1,q.x1),z0:$.z1,z1:q.z0,width:G,isOpenNorthEdge:!1,isOpenSouthEdge:!1})}const V=S.length>0?Math.min(2.8,Math.max(1.8,S[0].width)):i.some(k=>k.w>=10)?2.2:2;if(m.length>=2)for(let k=0;k<m.length;k+=1){const $=m[k];if(S.some(te=>Math.abs($.z0-te.z1)<.55||Math.abs($.z1-te.z0)<.55))continue;const G=k>0&&Math.abs($.z0-m[k-1].z1)<.55,ge=k<m.length-1&&Math.abs(m[k+1].z0-$.z1)<.55;G&&!ge?S.push({kind:"horizontal",x0:Math.min(v,$.x0),x1:$.x1,z0:$.z1,z1:$.z1+V,width:V,isOpenNorthEdge:!1,isOpenSouthEdge:!0}):ge&&!G&&S.push({kind:"horizontal",x0:Math.min(v,$.x0),x1:$.x1,z0:$.z0-V,z1:$.z0,width:V,isOpenNorthEdge:!0,isOpenSouthEdge:!1})}S.sort((k,$)=>k.z0-$.z0),S.forEach((k,$)=>{k.index=$,S.length===1?k.label=l>1?`Corredor ${l}º Andar`:"Corredor Central":k.label=l>1?`Corredor ${$+1} (${l}º Andar)`:`Corredor ${$+1}`});const P=i.some(k=>{const $=u.get(k.id);return($==null?void 0:$.north)&&($==null?void 0:$.south)}),z=[];if(S.length>=2||S.length>=1&&P){const k=Math.min(2.5,Math.max(2,V));for(const G of S)G.x0=Math.min(G.x0,v);let $=Math.min(...S.map(G=>G.z0)),q=Math.max(...S.map(G=>G.z1));if(P)for(const G of i){const ge=u.get(G.id);ge!=null&&ge.north&&(ge!=null&&ge.south)&&($=Math.min($,G.z0),q=Math.max(q,G.z1))}z.push({kind:"transversal",index:0,label:l>1?`Galeria de Circulação (${l}º Andar)`:"Galeria de Circulação",x0:v-k,x1:v,z0:$,z1:q,width:k})}const X=[...S,...z],me=[],J=new Map;for(const k of i){const $=u.get(k.id)||{north:!1,south:!1,west:!1};let q=null;for(const G of S)if(!(za(k.x0,k.x1,G.x0,G.x1)<.5)){if(!$.south){const ge=Math.abs(k.z1-G.z0);ge<.6&&(!q||ge<q.distance)&&(q={distance:ge,side:"north",wallSide:"south",x:(k.x0+k.x1)/2,z:k.z1,corridorIndex:G.index})}if(!$.north){const ge=Math.abs(k.z0-G.z1);ge<.6&&(!q||ge<q.distance)&&(q={distance:ge,side:"south",wallSide:"north",x:(k.x0+k.x1)/2,z:k.z0,corridorIndex:G.index})}}if(!q&&!$.west&&z.length>0){const G=z[0];Math.abs(k.x0-G.x1)<.6&&za(k.z0,k.z1,G.z0,G.z1)>Bg&&(q={distance:Math.abs(k.x0-G.x1),side:"east",wallSide:"west",x:k.x0,z:(k.z0+k.z1)/2,corridorIndex:-1})}if(q){const G={id:k.id,x:q.x,z:q.z,side:q.side,wallSide:q.wallSide,corridorIndex:q.corridorIndex};me.push(G),J.set(k.id,G)}}let Z=!1,L="";if(P)Z=!0,L="Há salas empilhadas sem corredor entre elas neste pavimento.";else if(i.length>=2&&me.length<i.length)Z=!0,L="Algumas salas estão sem acesso direto a um corredor.";else if(i.length>=4)for(const k of S){const $=me.filter(G=>G.corridorIndex===k.index&&G.wallSide==="south").length,q=me.filter(G=>G.corridorIndex===k.index&&G.wallSide==="north").length;if(Math.abs($-q)>=2){Z=!0,L="Os lados do corredor estão desbalanceados neste pavimento.";break}}return{boxes:i,neighborsBySector:u,horizontalBands:S,transversalBands:z,corridorBands:X,doors:me,doorBySector:J,hasLayoutWarning:Z,layoutWarningReason:L}}function Dw(e=[],o=null,i=null,l=1){const u=Math.max(1,Math.round(Number(l||1))||1),p=e.filter(A=>Rn(A)===u),m=p.length>0?p:e,v=Hg(u),S=Wg(m,u),{boxes:V,horizontalBands:P,transversalBands:z,corridorBands:X,doors:me,doorBySector:J}=S,Z=[],L=new Map,K=$v/2,k=Bg/2,$=(A,We,ve,Le)=>{We-A>.04&&Le-ve>.04&&Z.push({minX:A,maxX:We,minZ:ve,maxZ:Le})};for(const A of V){const We=J.get(A.id)||null,ve=(We==null?void 0:We.wallSide)||null,Le=ve==="south",ae=ve==="north",Oe=ve==="west";if(ae){const R=We.x;$(A.x0,R-k,A.z0-K,A.z0+K),$(R+k,A.x1,A.z0-K,A.z0+K)}else $(A.x0,A.x1,A.z0-K,A.z0+K);if(Le){const R=We.x;$(A.x0,R-k,A.z1-K,A.z1+K),$(R+k,A.x1,A.z1-K,A.z1+K)}else $(A.x0,A.x1,A.z1-K,A.z1+K);if(Oe){const R=We.z;$(A.x0-K,A.x0+K,A.z0,R-k),$(A.x0-K,A.x0+K,R+k,A.z1)}else $(A.x0-K,A.x0+K,A.z0,A.z1);$(A.x1-K,A.x1+K,A.z0,A.z1);const it=A.roomTheme==="MEET";let F=A.bx,Te=A.bz,T=A.bx,W=A.bz;Oe?(F=A.x0+Math.min(1.02,A.w*.2),Te=A.bz,T=A.bx+A.w*.25,W=A.bz):ae?(F=We?We.x:A.bx,Te=A.z0+Math.min(1.02,A.d*.22),T=it?A.bx:F,W=A.bz+A.d*.28):(F=We?We.x:A.bx,Te=A.z1-Math.min(1.02,A.d*.22),T=it?A.bx:F,W=A.bz-A.d*.28),L.set(A.id,{sectorId:A.id,name:A.name,floorLevel:A.floorLevel,floorY:A.floorY,doorWallSide:ve,entry:[F,A.floorY+1.62,Te],lookAt:[T,A.floorY+1.32,W],box:A})}const q=z[0]||null;for(const A of P){!!q&&Math.abs(A.x0-q.x1)<.45&&za(A.z0,A.z1,q.z0,q.z1)>.6||$(A.x0-K,A.x0+K,A.z0,A.z1),$(A.x1-K,A.x1+K,A.z0,A.z1);const ve=V.filter(ae=>Math.abs(ae.z1-A.z0)<.45).map(ae=>[ae.x0,ae.x1]);for(const[ae,Oe]of Bu(A.x0,A.x1,ve))$(ae,Oe,A.z0-K,A.z0+K);const Le=V.filter(ae=>Math.abs(ae.z0-A.z1)<.45).map(ae=>[ae.x0,ae.x1]);for(const[ae,Oe]of Bu(A.x0,A.x1,Le))$(ae,Oe,A.z1-K,A.z1+K)}for(const A of z){$(A.x0-K,A.x0+K,A.z0,A.z1),$(A.x0,A.x1,A.z0-K,A.z0+K),$(A.x0,A.x1,A.z1-K,A.z1+K);const We=[...P.filter(ve=>Math.abs(ve.x0-A.x1)<.45).map(ve=>[ve.z0,ve.z1]),...V.filter(ve=>Math.abs(ve.x0-A.x1)<.45).map(ve=>[ve.z0,ve.z1])];for(const[ve,Le]of Bu(A.z0,A.z1,We))$(A.x1-K,A.x1+K,ve,Le)}let G=1/0,ge=-1/0,te=1/0,ye=-1/0;for(const A of V)G=Math.min(G,A.x0),ge=Math.max(ge,A.x1),te=Math.min(te,A.z0),ye=Math.max(ye,A.z1);for(const A of X)G=Math.min(G,A.x0),ge=Math.max(ge,A.x1),te=Math.min(te,A.z0),ye=Math.max(ye,A.z1);return Number.isFinite(G)||(G=-9,ge=9,te=-6,ye=6),{floorLevel:u,baseY:v,topology:S,horizontalBands:P,transversalBands:z,corridorBands:X,doors:me,wallColliders:Z,roomEntries:L,roomBoxes:V,walkBounds:{minX:G+.32,maxX:ge-.32,minZ:te+.32,maxZ:ye-.32}}}function Bw(e,o,i=[],l=[],u=null){const p=u!=null?i.filter(m=>Rn(m)===Number(u)):i;for(const m of p){const v=Ug(m);if(e>=v.x0&&e<=v.x1&&o>=v.z0&&o<=v.z1)return{type:"SECTOR",sectorId:v.id,name:v.name,floorLevel:v.floorLevel}}for(const m of l)if(e>=m.x0&&e<=m.x1&&o>=m.z0&&o<=m.z1)return{type:"CORRIDOR",sectorId:null,name:m.label||(u&&Number(u)>1?`Corredor ${u}º Andar`:"Corredor Central"),floorLevel:Number(u||1)};return{type:"EXTERIOR",sectorId:null,name:"Área Externa",floorLevel:Number(u||1)}}const Iv=Hs(()=>Ds(()=>import("./DigitalTwin3D-CcYUWVII.js"),__vite__mapDeps([0,1])).then(e=>({default:e.DigitalTwin3D}))),Av=Hs(()=>Ds(()=>import("./ModelShowcase-Qw1vnsM-.js"),__vite__mapDeps([2,1]))),Tv=Hs(()=>Ds(()=>import("./InventoryView-DPXJt9ub.js"),__vite__mapDeps([3,4])).then(e=>({default:e.InventoryView}))),Pv=Hs(()=>Ds(()=>import("./MonitoringAuditView-DghNC9Hg.js"),__vite__mapDeps([5,6])).then(e=>({default:e.MonitoringAuditView}))),Mv=Hs(()=>Ds(()=>import("./SettingsView-DePLDLb0.js"),__vite__mapDeps([7,6])).then(e=>({default:e.SettingsView}))),zv=Hs(()=>Ds(()=>import("./NetworkOverviewView-B6hmi9T8.js"),__vite__mapDeps([8,4])).then(e=>({default:e.NetworkOverviewView}))),Lv=Hs(()=>Ds(()=>import("./MessagesInboxView-D0tPSSoe.js"),[])),Hu={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão",DEMO:"Teste (Demo)"};function jc(e){return String(e||"Operador").replace(/\s*\((Admin\s*N2|Suporte\s*N1|Tech\s*N1|Gest[aã]o|Viewer|Teste|Demo)\)\s*$/i,"").trim()}function Bm(e){const o=jc(e).split(/\s+/).filter(Boolean);return o.length===0?"TI":o.length===1?o[0].slice(0,2).toUpperCase():`${o[0][0]}${o[o.length-1][0]}`.toUpperCase()}const Ov=N.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 10;
  display: flex;
  flex-direction: column;
`,Fv=N.header`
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
`,Dv=N.nav`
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
`,vi=N.button`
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
`,Bv=N.main`
  pointer-events: auto;
  flex: 1;
  min-height: 0;
  overflow-y: ${({$lockScroll:e})=>e?"hidden":"auto"};
  overflow-x: hidden;
  background: ${({theme:e})=>e.colors.bgCanvas};

  @media (max-width: 767px) {
    padding-bottom: calc(58px + env(safe-area-inset-bottom, 0px));
  }
`,Hv=N.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,Hm=N.div`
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
`,sc=N.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({$color:e})=>e||"#2D6A4F"};
  display: inline-block;
  flex-shrink: 0;
`,Uv=N.nav`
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
`;const Wv=N.div`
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
`,Vv=N.div`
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
`,Gv=N.button`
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
`,qv=N.div`
  position: fixed;
  inset: 0;
  z-index: 80;
  background: rgba(15, 23, 42, 0.36);
  backdrop-filter: blur(2px);
  display: flex;
  justify-content: flex-end;
  pointer-events: auto;
`,Kv=N.aside`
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
`,_n=N.button`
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
`,Yv=N.nav`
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
`,Qv=N.div`
  position: relative;
  display: inline-flex;
  align-items: center;
`,Xv=N.button`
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
`,Jv=N.div`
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
`,ic=N.button`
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
`,Zv=N.button`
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
`,ew=N.div`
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
`,tw=N.div`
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
`,rw=N.button`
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
`,nw=N.div`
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
`,ow=N.div`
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
`,sw=N.div`
  display: none;

  @media (max-width: 1023px) {
    display: block;
    position: fixed;
    inset: 52px 0 0 0;
    z-index: 53;
    background: rgba(15, 23, 42, 0.28);
    pointer-events: auto;
  }
`,iw=N.button`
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
`,aw=N.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  pointer-events: none;
  flex-shrink: 0;
`,lw=N.div`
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
`,cw=N.button`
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
`,dw=N.div`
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
`,Um=N.div`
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
`,rr=N.button`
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
`,uw=N.div`
  flex: 1;
  min-height: 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  pointer-events: none;
  overflow: hidden;
`,pw=N.button`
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
`,fw=N.aside`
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
`,hw=N.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
`,ac=N.div`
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
`,lc=N.button`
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
`,mw=N.div`
  display: flex;
  flex-direction: column;
`,gw=N.div`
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
`,xw=N.button`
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
`,Wm=N.p`
  font-size: 0.76rem;
  color: ${({theme:e})=>e.colors.textSecondary};
  line-height: 1.45;
`,yw=N.div`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;
`,bw=N.button`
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
`,vw=N.footer`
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
`,ww=N.div`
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
`,Sw=N.button`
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
`,jw=N.aside`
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
`,Vm=86400;function Ku(e,o){if(!e)return{isInactive24h:!1,mode:null,seconds:0};const i=e.health_status==="OFFLINE",l=e.last_seen_at?Math.max(0,Math.floor((o-new Date(e.last_seen_at).getTime())/1e3)):0,u=Math.max(0,Math.floor(Number(e.idle_seconds||0)));return i&&l>=Vm?{isInactive24h:!0,mode:"OFFLINE",seconds:l}:!i&&u>=Vm?{isInactive24h:!0,mode:"IDLE",seconds:u}:{isInactive24h:!1,mode:null,seconds:i?l:u}}function wi(e){const o=Math.max(0,Math.floor(Number(e||0)));if(o<60)return`${o}s`;const i=Math.floor(o/60);if(i<60)return`${i}m`;const l=Math.floor(i/60);return l<24?`${l}h ${i%60}m`:`${Math.floor(l/24)}d ${l%24}h`}const fp="rmm.authToken";function Gm(){try{return window.sessionStorage.getItem(fp)||null}catch{return null}}function Yu(e){try{e?window.sessionStorage.setItem(fp,e):window.sessionStorage.removeItem(fp)}catch{}}function Nw(){const e=y.useMemo(()=>{const o=new URLSearchParams(window.location.search);return o.get("showcase")!=="1"?null:{angle:o.get("angle")||"iso"}},[]);return e?n.jsxs(hc,{theme:de,children:[n.jsx(mc,{}),n.jsx(y.Suspense,{fallback:n.jsx(pp,{children:"Carregando cena de homologação 3D..."}),children:n.jsx(Av,{angle:e.angle})})]}):n.jsx(kw,{})}function kw(){var Ks,Lo,Qa,Bi,Hi,Ui,Wi,Vi,po,Xa,Ja,Za,Gi,qi,Oo,Fo,el,bs,tl,Ki,Ys,Qs,Yi,Qi,Xi,rl;const[e,o]=y.useState({token:null,user:null,checking:!0}),[i,l]=y.useState(""),[u,p]=y.useState(!1),[m,v]=y.useState(!1),[S,V]=y.useState(""),[P,z]=y.useState(0),X=y.useRef(null),me=y.useRef(null),[J,Z]=y.useState([]),[L,K]=y.useState(1),[k,$]=y.useState([]),[q,G]=y.useState("MAP"),[ge,te]=y.useState(null),[ye,A]=y.useState(null),[We,ve]=y.useState(null),[Le,ae]=y.useState(null),[Oe,it]=y.useState(null),[F,Te]=y.useState(null),[T,W]=y.useState(null),[R,g]=y.useState(null),[H,ue]=y.useState(null),[pe,je]=y.useState(null),[Pe,le]=y.useState([]),[xe,He]=y.useState([]),[Fe,Rt]=y.useState([]),[ft,Ft]=y.useState(!1),[Ke,Ge]=y.useState("ISO"),[Xe,Ue]=y.useState("ALL"),[Vt,U]=y.useState(0),De=y.useRef(Ke);De.current=Ke;const[Ye,_t]=y.useState(()=>{var h;try{const E=window.localStorage.getItem("rmm.twinQuality");if(E==="FAST"||E==="BALANCED"||E==="HIGH")return E;const x=Number(((h=window.navigator)==null?void 0:h.hardwareConcurrency)||8);return x<=2?"FAST":x<=4?"BALANCED":"HIGH"}catch{return"BALANCED"}}),[Ze,nr]=y.useState(()=>{try{return window.localStorage.getItem("pulso_rmm_map_label_mode")==="HOST"?"HOST":"USER"}catch{return"USER"}}),nt=y.useCallback(h=>{const E=h==="HOST"?"HOST":"USER";nr(E);try{window.localStorage.setItem("pulso_rmm_map_label_mode",E)}catch{}},[]),[It,jt]=y.useState("ALL"),[Rr,or]=y.useState(null),[Mt,zt]=y.useState(0),[Yr,Dr]=y.useState(0),[br,At]=y.useState([]),[Qr,fn]=y.useState([]),[An,et]=y.useState(0),[Y,Ve]=y.useState(0),[ht,Us]=y.useState(0),[Tn,to]=y.useState(0),[hn,ro]=y.useState(0),[Pn,mn]=y.useState(null),[Mn,no]=y.useState(null),[sr,bt]=y.useState(null),[Dt,oo]=y.useState({latestId:0,ids:[]}),[zn,Ln]=y.useState(null),[vr,gn]=y.useState("TARIFF"),[ls,dt]=y.useState({}),[so,Q]=y.useState(null),[cs,Xr]=y.useState(null),[Ws,Br]=y.useState(null),[ir,On]=y.useState(null),[io,ut]=y.useState(null),[ar,mt]=y.useState(!1),[ao,Hr]=y.useState(()=>{try{return window.innerWidth>1023}catch{return!0}}),[Fn,lo]=y.useState(()=>{try{const h=window.localStorage.getItem("rmm.topControlsCollapsed");return h==="0"||h==="1"?h==="1":window.innerWidth<=767}catch{return!1}}),[xn,lr]=y.useState(""),[Jr,pr]=y.useState(()=>{try{const h=window.localStorage.getItem("rmm.dockCollapsed");return h==="0"||h==="1"?h==="1":window.innerWidth<=1023||window.innerHeight<=640}catch{return!1}}),[Zr,Eo]=y.useState(()=>{try{const h=window.localStorage.getItem("rmm.leftRailCollapsed");return h==="0"||h==="1"?h==="1":window.innerWidth<=1366}catch{return!1}}),Co=y.useRef(L),fr=y.useRef(R),co=y.useRef(null),Ir=y.useRef(((Ks=e.user)==null?void 0:Ks.role)||null);y.useEffect(()=>{var h;Ir.current=((h=e.user)==null?void 0:h.role)||null},[(Lo=e.user)==null?void 0:Lo.role]),y.useEffect(()=>{Co.current=L},[L]),y.useEffect(()=>{fr.current=R},[R]),y.useEffect(()=>{var h;co.current=(h=pe==null?void 0:pe.machine)!=null&&h.id?Number(pe.machine.id):null},[(Qa=pe==null?void 0:pe.machine)==null?void 0:Qa.id]);const[en,$o]=y.useState(()=>{try{return window.localStorage.getItem("rmm.neighborhoodFilter")||"ALL"}catch{return"ALL"}});y.useEffect(()=>{try{window.localStorage.setItem("rmm.neighborhoodFilter",en||"ALL")}catch{}},[en]),y.useEffect(()=>{try{window.localStorage.setItem("rmm.dockCollapsed",Jr?"1":"0")}catch{}},[Jr]),y.useEffect(()=>{try{window.localStorage.setItem("rmm.topControlsCollapsed",Fn?"1":"0")}catch{}},[Fn]),y.useEffect(()=>{try{window.localStorage.setItem("rmm.leftRailCollapsed",Zr?"1":"0")}catch{}},[Zr]);const[yn,ds]=y.useState(Date.now()),[Ro,us]=y.useState(()=>Date.now()),[Ur,Vs]=y.useState({furniture:!0,labels:!0}),[Jt,tt]=y.useState({isOpen:!1,mode:"CREATE_UNIT",targetSector:null}),tn=y.useCallback((h="")=>{const E=Gm();E&&Ce.logout(E),Yu(null),o({token:null,user:null,checking:!1}),Ft(!1),Z([]),$([]),G("MAP"),je(null),le([]),Rt([]),l(h)},[]),Dn=y.useCallback(async()=>{if(e.token)try{await Ce.downloadAgentInstaller(e.token)}catch(h){(h==null?void 0:h.status)===401&&tn("Sua sessão expirou. Faça login novamente.")}},[e.token,tn]),Io=y.useCallback(async(h,E)=>{const x=await Ce.login(h,E);return Yu(x.token),l(""),o({token:x.token,user:x.user,checking:!1}),x},[]);y.useEffect(()=>{const h=Gm();if(!h){o({token:null,user:null,checking:!1});return}Ce.getMe(h).then(E=>{o({token:h,user:E.user,checking:!1})}).catch(()=>{Yu(null),o({token:null,user:null,checking:!1})})},[]);const bn=((Bi=e.user)==null?void 0:Bi.role)==="ADMIN_N2"||((Hi=e.user)==null?void 0:Hi.role)==="TECH_N1",Wr=(h,E=null)=>{tt({isOpen:!0,mode:h,targetSector:E})},ps=()=>{tt(h=>({...h,isOpen:!1}))};y.useEffect(()=>{const h=setInterval(()=>ds(Date.now()),1e3),E=setInterval(()=>us(Date.now()),3e4);return()=>{clearInterval(h),clearInterval(E)}},[]);const uo=h=>{Vs(E=>({...E,[h]:!E[h]}))},wr=y.useRef(null),Ar=y.useRef(0),Sr=y.useRef(0),jr=y.useCallback(h=>{h&&(wr.current&&clearTimeout(wr.current),wr.current=setTimeout(()=>{wr.current=null,Ce.getUnits(h).then(E=>Z(E.units||[])).catch(()=>{})},2500))},[]),w=y.useCallback(async(h,E,x,{forceHeavy:_=!1}={})=>{try{const D=_||Date.now()-Sr.current>=6e4,[be,we,hr,Lt,Bt,Wn,Do,vs]=await Promise.all([Ce.getUnits(h),Ce.getMachines(h),D?Ce.getTaskCatalog(h):Promise.resolve(null),Ce.getAlerts(h),Ce.getNetworkDevices(h).catch(()=>({devices:[],open_alerts:[]})),D?Ce.getEnergyOverview(h,{days:30}).catch(()=>null):Promise.resolve(null),D?Ce.getHealthThresholds(h).catch(()=>null):Promise.resolve(null),Ir.current==="ADMIN_N2"?Ce.getInventoryChanges(h,{category:"HARDWARE",limit:200}).catch(()=>null):Promise.resolve(null)]);D&&(Sr.current=Date.now());const Bo=we.machines||[];if(Z(be.units||[]),$(Bo),hr!=null&&hr.tasks&&He(hr.tasks),Rt(Lt.alerts||[]),At(Bt.devices||[]),fn(Bt.open_alerts||[]),vs){const Vn=(vs.changes||[]).map(ws=>Number(ws.id||0)).filter(ws=>ws>0),Gn=Math.max(Number(vs.latest_hardware_change_id||0),Vn.length>0?Math.max(...Vn):0);oo({latestId:Gn,ids:Vn})}if(Do!=null&&Do.thresholds&&Ln(Do.thresholds),Wn!=null&&Wn.by_unit){const Vn={};for(const Gn of Wn.by_unit)Vn[Number(Gn.unit_id)]=Gn;dt(Vn)}}catch(D){if((D==null?void 0:D.status)===401){tn("Sua sessão expirou. Faça login novamente.");return}throw D}},[tn]);y.useEffect(()=>{e.token&&Ce.getAgentVersionInfo().then(h=>te(h)).catch(()=>{})},[e.token]),y.useEffect(()=>{if(!e.token)return;const h=e.token,E=e1(h,{onConnect:()=>Ft(!0),onDisconnect:()=>Ft(!1),onMachineUpdated:x=>{const _=Number(Co.current),D=Number(x.unit_id),be=_>0&&D===_;$(we=>we.some(Lt=>Lt.id===x.id)?we.map(Lt=>Lt.id===x.id?x:Lt):[...we,x]),Number(x.is_revoked)===1&&Number(fr.current)===Number(x.id)&&(g(null),Hr(!1)),je(we=>!we||!we.machine?we:we.machine.id===x.id?!be||Number(x.is_revoked)===1?null:{...we,machine:x}:we),jr(h)},onMachineDeleted:({id:x})=>{$(_=>_.filter(D=>D.id!==Number(x))),je(_=>{var D;return((D=_==null?void 0:_.machine)==null?void 0:D.id)===Number(x)?null:_}),jr(h)},onMachineSoftwareUpdated:x=>{if(to(_=>_+1),x!=null&&x.machine_id){const _=Number(x.machine_id);$(D=>D.map(be=>Number(be.id)===_?{...be,software_count:typeof x.software_count=="number"?x.software_count:be.software_count,software_updated_at:x.software_updated_at||be.software_updated_at}:be)),je(D=>D!=null&&D.machine&&Number(D.machine.id)===_?{...D,machine:{...D.machine,software_count:typeof x.software_count=="number"?x.software_count:D.machine.software_count,software_updated_at:x.software_updated_at||D.machine.software_updated_at}}:D)}},onAlertTriggered:x=>{Rt(_=>[x,..._.filter(D=>D.id!==x.id).slice(0,99)])},onTaskUpdated:x=>{x&&W({event:x,nonce:Date.now()});const _=fr.current;x&&x.machine_id&&je(D=>{var Lt;if(!D||Number((Lt=D.machine)==null?void 0:Lt.id)!==Number(x.machine_id))return D;const be=D.tasks||[],hr=be.some(Bt=>Bt.task_id===x.task_id)?be.map(Bt=>Bt.task_id===x.task_id?x:Bt):[x,...be];return{...D,tasks:hr}}),x!=null&&x.machine_id&&Number(x.machine_id)===Number(_)&&Ce.getMachineDiagnostics(h,x.machine_id).then(D=>{Number(fr.current)===Number(x.machine_id)&&je(D)}).catch(()=>{})},onAgentMessage:x=>{if(!x||!x.machine_id)return;const _=Number(x.machine_id);ae({event:x,nonce:Date.now()}),$(be=>be.map(we=>Number(we.id)!==_?we:x.direction==="CLIENT_TO_SERVER"?{...we,pending_messages_count:Math.max(0,Number(we.pending_messages_count||0))+1,last_client_message_at:x.created_at||new Date().toISOString(),last_client_message_id:x.id||we.last_client_message_id||null}:x.direction==="SERVER_TO_CLIENT"?{...we,pending_messages_count:0}:we)),je(be=>!(be!=null&&be.machine)||Number(be.machine.id)!==_?be:x.direction==="CLIENT_TO_SERVER"?{...be,machine:{...be.machine,pending_messages_count:Math.max(0,Number(be.machine.pending_messages_count||0))+1,last_client_message_at:x.created_at||new Date().toISOString(),last_client_message_id:x.id||be.machine.last_client_message_id||null}}:x.direction==="SERVER_TO_CLIENT"?{...be,machine:{...be.machine,pending_messages_count:0}}:be),Ce.getUnits(h).then(be=>Z(be.units||[])).catch(()=>{});const D=Number(fr.current||co.current||0);!D||_!==D||le(be=>x.id!==void 0&&be.some(we=>we.id===x.id)?be:[...be,x])},onAgentMessagesAck:x=>{if(!x||!x.machine_id)return;const _=Number(x.machine_id);it({event:x,nonce:Date.now()}),$(D=>D.map(be=>Number(be.id)===_?{...be,pending_messages_count:0}:be)),je(D=>D!=null&&D.machine&&Number(D.machine.id)===_?{...D,machine:{...D.machine,pending_messages_count:0}}:D),Ce.getUnits(h).then(D=>Z(D.units||[])).catch(()=>{})},onAgentMessagesDelivered:x=>{if(!x||!x.machine_id)return;const _=Number(x.machine_id);if(Te({event:x,nonce:Date.now()}),Number(fr.current)===_&&Array.isArray(x.message_ids)){const D=new Set(x.message_ids.map(be=>Number(be)));le(be=>be.map(we=>D.has(Number(we.id))?{...we,delivered_to_agent:1}:we))}},onUnitsUpdated:x=>{Array.isArray(x==null?void 0:x.units)&&Z(x.units)},onAuditCreated:x=>{x&&x.id&&A(x)},onPoliciesUpdated:()=>{zt(x=>x+1)},onPolicyMachineSynced:()=>{zt(x=>x+1)},onRemoteConfigUpdated:()=>{Dr(x=>x+1)},onRemoteSessionUpdated:()=>{Dr(x=>x+1)},onRemoteMachineUpdated:()=>{Dr(x=>x+1)},onNetworkDeviceUpdated:x=>{if(et(_=>_+1),(x==null?void 0:x.action)==="deleted"&&x.device_id){At(_=>_.filter(D=>Number(D.id)!==Number(x.device_id)));return}x!=null&&x.device&&At(_=>_.some(be=>Number(be.id)===Number(x.device.id))?_.map(be=>Number(be.id)===Number(x.device.id)?x.device:be):[x.device,..._])},onNetworkDiscoveryCompleted:x=>{Q({...x,nonce:Date.now()})},onNetworkAlert:x=>{et(_=>_+1),x!=null&&x.alert&&fn(_=>{const D=Number(x.alert.id);return x.action==="resolved"?_.filter(we=>Number(we.id)!==D):_.some(we=>Number(we.id)===D)?_.map(we=>Number(we.id)===D?x.alert:we):[x.alert,..._]})},onNetworkProbeUpdated:()=>{et(x=>x+1)},onNetworkPrintUpdated:()=>{et(x=>x+1)},onEnergyUpdated:()=>{Ve(x=>x+1),Ce.getEnergyOverview(h,{days:30}).then(x=>{if(x!=null&&x.by_unit){const _={};for(const D of x.by_unit)_[Number(D.unit_id)]=D;dt(_)}}).catch(()=>{})},onPowerSchedulesUpdated:()=>{Us(x=>x+1)},onHealthThresholdsUpdated:x=>{x&&Ln(x),Ce.getUnits(h).then(_=>Z(_.units||[])).catch(()=>{}),Ce.getMachines(h).then(_=>$(_.machines||[])).catch(()=>{})},onHardwareChanged:x=>{ro(D=>D+1);const _=Array.isArray(x==null?void 0:x.changes)?x.changes.map(D=>Number(D.id||0)).filter(D=>D>0):[];_.length>0&&oo(D=>{const be=Array.from(new Set([..._,...D.ids||[]])).slice(0,200);return{latestId:Math.max(Number(D.latestId||0),..._),ids:be}}),Ir.current==="ADMIN_N2"&&x&&bt(x)}});return()=>{wr.current&&(clearTimeout(wr.current),wr.current=null),E.close()}},[e.token,jr]),y.useEffect(()=>{if(!e.token)return;Sr.current=0,w(e.token,Co.current,fr.current,{forceHeavy:!0}).catch(()=>{});const h=setInterval(()=>{typeof document<"u"&&document.hidden||w(e.token,Co.current,fr.current).catch(()=>{})},3e4);return()=>clearInterval(h)},[e.token,w]),y.useEffect(()=>{J.length>0&&!J.some(h=>h.id===Number(L))&&(K(J[0].id),ue(null),g(null),je(null))},[J,L]);const B=y.useMemo(()=>k.filter(h=>!Number(h.is_revoked)),[k]),ee=y.useMemo(()=>B.filter(h=>Number(h.unit_id)===Number(L)),[B,L]),Ie=y.useMemo(()=>br.filter(h=>Number(h.unit_id)===Number(L)),[br,L]),re=J.find(h=>h.id===Number(L))||J[0],$e=y.useMemo(()=>bi((re==null?void 0:re.sectors)||[]),[re==null?void 0:re.sectors]),he=$e.length>1,qe=y.useRef(re);qe.current=re,y.useEffect(()=>{Ue($e.length>1?"ALL":$e[0]||1)},[re==null?void 0:re.id,$e.length]);const gt=y.useCallback(h=>{var _;if(!(h!=null&&h.sector_id))return;const E=((_=qe.current)==null?void 0:_.sectors)||[];if(bi(E).length<=1)return;const x=E.find(D=>Number(D.id)===Number(h.sector_id));x&&Ue(Rn(x))},[]),Ne=ee.find(h=>h.id===Number(R))||ee[0]||null,Tt=y.useMemo(()=>((re==null?void 0:re.sectors)||[]).find(h=>h.id===Number(H))||null,[re,H]);y.useEffect(()=>{const h=Ne!=null&&Ne.id?Number(Ne.id):null;if(!e.token||!h){je(null),le([]);return}je(x=>x!=null&&x.machine&&Number(x.machine.id)===h?x:(le([]),{machine:Ne,telemetry:[],alerts:[],tasks:[]}));const E=++Ar.current;Promise.all([Ce.getMachineDiagnostics(e.token,h),Ce.getMachineMessages(e.token,h).catch(()=>({messages:[]}))]).then(([x,_])=>{Ar.current===E&&(je(x),le(_.messages||[]))}).catch(()=>{})},[e.token,Ne==null?void 0:Ne.id]);const Nt=(Ui=e.user)!=null&&Ui.id?`rmm.seenAlertKeys.${e.user.id}`:"rmm.seenAlertKeys.anon",[xt,Gt]=y.useState([]);y.useEffect(()=>{try{const h=window.localStorage.getItem(Nt),E=h?JSON.parse(h):[];Gt(Array.isArray(E)?E:[])}catch{Gt([])}},[Nt]);const Vr=y.useMemo(()=>{const h=[];for(const E of Fe)E.status!=="RESOLVED"&&h.push(`alert:${E.id||E.incident_key}`);for(const E of Qr)E.status!=="RESOLVED"&&h.push(`net:${E.id}`);for(const E of k){const x=Ku(E,yn);if(!x.isInactive24h)continue;Fe.some(D=>Number(D.machine_id)===Number(E.id)&&D.metric_name==="INACTIVITY_24H"&&D.status!=="RESOLVED")||h.push(`inact:${E.id}:${x.mode||"IDLE"}`)}return h},[Fe,Qr,k,yn]),fs=y.useMemo(()=>new Set(xt),[xt]),Nr=y.useMemo(()=>Vr.filter(h=>!fs.has(h)).length,[Vr,fs]),Ao=y.useCallback(()=>{Vr.length!==0&&Gt(h=>{const E=new Set(h);let x=!1;for(const D of Vr)E.has(D)||(E.add(D),x=!0);if(!x)return h;const _=Array.from(E).slice(-400);try{window.localStorage.setItem(Nt,JSON.stringify(_))}catch{}return _})},[Vr,Nt]),qt=y.useMemo(()=>k.reduce((h,E)=>h+Math.max(0,Number(E.pending_messages_count||0)),0),[k]),at=(Wi=e.user)!=null&&Wi.id?`rmm.seenHwChangeId.${e.user.id}`:"rmm.seenHwChangeId.anon",[pt,cr]=y.useState(null);y.useEffect(()=>{try{const h=window.localStorage.getItem(at);if(h===null)cr(null);else{const E=Number(h);cr(Number.isFinite(E)&&E>=0?E:0)}}catch{cr(0)}},[at]),y.useEffect(()=>{var E;if(pt!==null||!Dt||Dt.latestId===void 0||((E=e.user)==null?void 0:E.role)!=="ADMIN_N2")return;const h=Number(Dt.latestId||0);if(!(h===0&&(Dt.ids||[]).length===0)){cr(h);try{window.localStorage.setItem(at,String(h))}catch{}}},[pt,Dt,at,(Vi=e.user)==null?void 0:Vi.role]);const Bn=y.useMemo(()=>{var E;if(((E=e.user)==null?void 0:E.role)!=="ADMIN_N2"||pt===null)return 0;const h=Dt.ids||[];return h.length===0?Number(Dt.latestId||0)>pt?1:0:h.filter(x=>Number(x)>Number(pt)).length},[(po=e.user)==null?void 0:po.role,pt,Dt]),Hn=y.useCallback((h=0)=>{var x;if(((x=e.user)==null?void 0:x.role)!=="ADMIN_N2")return;const E=Math.max(Number(pt||0),Number(h||0),Number(Dt.latestId||0));if(!(pt!==null&&E<=pt)){cr(E);try{window.localStorage.setItem(at,String(E))}catch{}}},[(Xa=e.user)==null?void 0:Xa.role,pt,Dt.latestId,at]);y.useEffect(()=>{document.title=qt>0?`(${qt}) Pulso RMM — Prefeitura do Ipojuca`:"Pulso RMM — Prefeitura do Ipojuca"},[qt]);const Un=Ro,lt=y.useMemo(()=>F1(ee,Un),[ee,Un]),To=y.useMemo(()=>{let h=ee;if(It!=="ALL"&&(h=h.filter(x=>O1(x,It,Un))),!xn.trim())return h;const E=xn.toLowerCase();return h.filter(x=>String(x.hostname||"").toLowerCase().includes(E)||String(x.logged_user||"").toLowerCase().includes(E)||ce(String(x.logged_user_display||"")).toLowerCase().includes(E)||String(x.ip_address||"").toLowerCase().includes(E)||String(x.sector_name||"").toLowerCase().includes(E))},[ee,It,Un,xn]),Va=J.reduce((h,E)=>{var x,_,D,be,we;return{total:h.total+(((x=E.summary)==null?void 0:x.total)||0),NORMAL:h.NORMAL+(((_=E.summary)==null?void 0:_.NORMAL)||0),WARNING:h.WARNING+(((D=E.summary)==null?void 0:D.WARNING)||0),CRITICAL:h.CRITICAL+(((be=E.summary)==null?void 0:be.CRITICAL)||0),OFFLINE:h.OFFLINE+(((we=E.summary)==null?void 0:we.OFFLINE)||0)}},{total:0,NORMAL:0,WARNING:0,CRITICAL:0,OFFLINE:0});async function kr(h){const E=await Ce.dispatchAuthorizedTask(e.token,h);return await w(e.token,L,h.machineId),E}async function Po(h,E){return(await Ce.getApprovedPrinters(e.token,h,E)).printers||[]}async function Mi(h){const E=await Ce.refreshMachineTelemetryNow(e.token,h);return await w(e.token,L,h),E}async function hs(h){const E=await Ce.updateMachineAgent(e.token,h);return await w(e.token,L,h),E}async function Dc(){const h=await Ce.updateAllAgents(e.token);return await w(e.token,L,R),h}async function zi(h,E){const x=await Ce.sendMachineMessage(e.token,h,E);return await w(e.token,L,h),x}const Li=y.useCallback(async h=>{var x,_;if(!e.token||!h||((x=e.user)==null?void 0:x.role)!=="TECH_N1"&&((_=e.user)==null?void 0:_.role)!=="ADMIN_N2")return;const E=Number(h);$(D=>D.map(be=>Number(be.id)===E?{...be,pending_messages_count:0}:be)),je(D=>D!=null&&D.machine&&Number(D.machine.id)===E?{...D,machine:{...D.machine,pending_messages_count:0}}:D);try{await Ce.ackMachineMessages(e.token,E),Ce.getUnits(e.token).then(D=>Z(D.units||[])).catch(()=>{})}catch{}},[e.token,(Ja=e.user)==null?void 0:Ja.role]);async function Mo(h,{unitId:E,sectorId:x}){const _=await Ce.updateMachineLocation(e.token,h,{unitId:E,sectorId:x}),D=q==="MAP"?Number(E):L;return q==="MAP"&&K(Number(E)),await w(e.token,D,h),_}async function ms(h,E){const x=await Ce.revokeMachine(e.token,h,E,E?"Revogado pelo painel Pulso RMM":"Reativado pelo painel Pulso RMM");return await w(e.token,L,R),x}const vn=y.useCallback(()=>{Hr(!0);try{window.innerWidth<=1366&&Eo(!0)}catch{}},[]);y.useEffect(()=>{if(!ar)return;const h=E=>{E.key==="Escape"&&mt(!1)};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[ar]);function gs(h){if(!h)return;const E=J.find(x=>Number(x.id)===Number(h.unit_id));if(h.unit_id&&K(Number(h.unit_id)),E&&bi(E.sectors||[]).length>1){const x=(E.sectors||[]).find(_=>Number(_.id)===Number(h.sector_id));x&&setTimeout(()=>Ue(Rn(x)),0)}g(Number(h.id)),ue(null),Ge("FOCUS"),G("MAP"),vn()}function Oi(h){h&&(K(Number(h.id)),$o(Ci(h)),g(null),ue(null),jt("ALL"),je(null),Ge("ISO"),G("MAP"))}function Bc({unit:h,status:E="ALL",tab:x="EQUIPMENT"}={}){no({unitId:h!=null&&h.id?String(h.id):"ALL",status:E||"ALL",tab:x||"EQUIPMENT",nonce:Date.now()}),G("INVENTORY")}function Fi(h,E){!h||!E||(K(Number(h.id)),$o(Ci(h)),g(Number(E.id)),ve({machineId:Number(E.id),nonce:Date.now()}),G("MESSAGES"))}const Hc=y.useCallback(h=>{h&&(g(h.id),gt(h),vn(),De.current!=="FIRST_PERSON"&&(ue(null),Ge("FOCUS")))},[gt,vn]),Uc=y.useCallback(h=>{h&&(g(h.id),gt(h),vn(),De.current!=="FIRST_PERSON"&&(ue(null),Ge("FOCUS")),or({tab:"CHAT",nonce:Date.now()}))},[gt,vn]),Wc=y.useCallback(h=>{var E;h&&(bi(((E=qe.current)==null?void 0:E.sectors)||[]).length>1&&Ue(Rn(h)),ue(Number(h.id)),Ge("SECTOR"))},[]),Gs=y.useCallback(h=>{var E;h!=null&&h.id&&(ue(Number(h.id)),bi(((E=qe.current)==null?void 0:E.sectors)||[]).length>1&&Ue(Rn(h))),U(x=>x+1),Ge("FIRST_PERSON")},[]),xs=y.useCallback(()=>{ue(null),Ge("ISO")},[]),zo=q==="MAP"&&!!Ne&&ao,ys=y.useCallback(()=>{Hr(!1),g(null),De.current!=="FIRST_PERSON"&&(ue(null),Ge("ISO"))},[]),Vc=y.useCallback(()=>{De.current!=="FREE"&&De.current!=="FIRST_PERSON"&&Ge("FREE")},[]);y.useEffect(()=>{const h=E=>{var x;if((E.ctrlKey||E.metaKey)&&E.key.toLowerCase()==="k"){if(!e.token)return;E.preventDefault(),p(!1),v(_=>!_);return}if(E.key==="Escape"){if(m)E.preventDefault(),v(!1);else if(u)p(!1);else if(zo&&De.current!=="FIRST_PERSON"&&!(Jt!=null&&Jt.isOpen)){const _=(((x=document.activeElement)==null?void 0:x.tagName)||"").toUpperCase();_!=="INPUT"&&_!=="TEXTAREA"&&_!=="SELECT"&&(E.preventDefault(),ys())}}};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[e.token,m,u,zo,Jt==null?void 0:Jt.isOpen,ys]),y.useEffect(()=>{if(!m)return;z(0);const h=requestAnimationFrame(()=>{var E;return(E=me.current)==null?void 0:E.focus()});return()=>cancelAnimationFrame(h)},[m]),y.useEffect(()=>{if(!u)return;const h=E=>{X.current&&!X.current.contains(E.target)&&p(!1)};return document.addEventListener("mousedown",h),()=>document.removeEventListener("mousedown",h)},[u]);const rn=y.useMemo(()=>{if(!m)return[];const h=S.trim().toLowerCase(),E=(k||[]).filter(_=>!Number(_.is_revoked)).filter(_=>h?[_.hostname,_.logged_user,_.logged_user_display,_.ip_address,_.mac_address,_.serial_number,_.unit_name,_.sector_name].map(D=>ce(String(D||"")).toLowerCase()).join(" ").includes(h):!0).slice(0,8).map(_=>({kind:"MACHINE",key:`m-${_.id}`,title:_.hostname,subtitle:[_.logged_user?_.logged_user:null,ce(_.unit_name||""),ce(_.sector_name||"")].filter(Boolean).join(" · "),right:_.ip_address||"—",dot:_.health_status==="CRITICAL"?"#C81E1E":_.health_status==="WARNING"?"#B45309":_.health_status==="OFFLINE"?"#94A3B8":"#2D6A4F",machine:_})),x=(br||[]).filter(_=>h?[_.name,_.ip_address,_.hostname,_.model,_.vendor,_.unit_name].map(D=>ce(String(D||"")).toLowerCase()).join(" ").includes(h):!1).slice(0,4).map(_=>({kind:"NETDEV",key:`n-${_.id}`,title:_.name,subtitle:[_.device_type==="PRINTER"?"Impressora":"Ativo de Rede",ce(_.unit_name||"")].filter(Boolean).join(" · "),right:_.ip_address||_.hostname||"—",dot:_.health_status==="OFFLINE"?"#C81E1E":_.health_status==="WARNING"?"#B45309":"#2D6A4F",device:_}));return[...E,...x].slice(0,12)},[m,S,k,br]);function Ga(h){if(h){if(v(!1),V(""),h.kind==="MACHINE"&&h.machine)gs(h.machine);else if(h.kind==="NETDEV"&&h.device){const E=J.find(x=>Number(x.id)===Number(h.device.unit_id));E&&Oi(E),Xr(h.device.id)}}}y.useEffect(()=>{if(q!=="MAP"||Ke!=="FIRST_PERSON")return;const h=E=>{var _;if(E.key!=="Escape")return;const x=(((_=document.activeElement)==null?void 0:_.tagName)||"").toUpperCase();x==="INPUT"||x==="TEXTAREA"||x==="SELECT"||Jt.open||m||(E.preventDefault(),xs())};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[q,Ke,Jt.open,m,xs]);async function qs(h,{permanent:E=!1}={}){await Ce.deleteMachine(e.token,h,{permanent:E});const x=Number(fr.current)===Number(h);x&&(g(null),Hr(!1),je(null)),await w(e.token,L,x?null:R)}async function Gc(h){var _;const E=await Ce.createUnit(e.token,h);Array.isArray(E.units)&&Z(E.units);const x=((_=E.unit)==null?void 0:_.id)||L;if(E.unit&&en!=="ALL"){const D=Ci(E.unit);D!==en&&$o(D)}return K(x),g(null),ue(null),je(null),Ge("ISO"),await w(e.token,x,null),E}async function qc(h,E){const x=await Ce.updateUnit(e.token,h,E);return Array.isArray(x.units)&&Z(x.units),await w(e.token,L,R),x}const[qa,Di]=y.useState(!1),Ka=y.useMemo(()=>{const h=(re==null?void 0:re.sectors)||[];if(h.length<2)return{hasWarning:!1,reason:""};const E=bi(h);for(const x of E){const _=h.filter(be=>Rn(be)===x),D=Wg(_,x);if(D.hasLayoutWarning)return{hasWarning:!0,reason:D.layoutWarningReason||"Planta com salas empilhadas ou desbalanceadas."}}return{hasWarning:!1,reason:""}},[re]);async function Kc(h){const E=await Ce.applyCorporateTemplate(e.token,h);return Array.isArray(E.units)&&Z(E.units),Ue("ALL"),ue(null),Ge("ISO"),await w(e.token,Number(h),null),E}async function Ya(h,E=null){Di(!0);try{const x=await Ce.reorganizeUnitLayout(e.token,h,{floorLevel:E});return Array.isArray(x.units)&&Z(x.units),ue(null),Ke==="FIRST_PERSON"&&Ge("ISO"),await w(e.token,Number(h),R),x}finally{Di(!1)}}async function Yc(h,E){var be;const x=await Ce.deleteUnit(e.token,h,E),_=Array.isArray(x.units)?x.units:[];Z(_);const D=x.target_unit_id||((be=_[0])==null?void 0:be.id)||1;return K(D),g(null),ue(null),je(null),Ge("ISO"),await w(e.token,D,null),x}async function Qc(h,E){var _;const x=await Ce.createSector(e.token,h,E);return Array.isArray(x.units)&&Z(x.units),(_=x.sector)!=null&&_.id&&(ue(x.sector.id),Ge("SECTOR")),await w(e.token,L,R),x}async function Xc(h,E){const x=await Ce.updateSector(e.token,h,E);return Array.isArray(x.units)&&Z(x.units),await w(e.token,L,R),x}async function Jc(h,E){const x=await Ce.deleteSector(e.token,h,E);return Array.isArray(x.units)&&Z(x.units),Number(H)===Number(h)&&(ue(null),Ge("ISO")),await w(e.token,L,R),x}return e.checking?n.jsxs(hc,{theme:de,children:[n.jsx(mc,{}),n.jsx(pp,{children:"Validando sessão Pulso RMM..."})]}):!e.token||!e.user?n.jsxs(hc,{theme:de,children:[n.jsx(mc,{}),n.jsx(A1,{onAuthenticated:Io,sessionNotice:i})]}):n.jsxs(hc,{theme:de,children:[n.jsx(mc,{}),q==="MAP"&&n.jsx(y.Suspense,{fallback:n.jsx(pp,{children:"Carregando Gêmeo Digital 3D..."}),children:n.jsx(Iv,{activeUnit:re,machines:ee,networkDevices:Ie,selectedMachine:Ne,selectedNetworkDeviceId:cs,selectedSector:Tt,activeFloor:Xe,activeFilter:It,nowTimestamp:Un,cameraMode:Ke,fpEntryNonce:Vt,qualityMode:Ye,labelMode:Ze,sceneLayers:Ur,onUserOrbit:Vc,onSelectMachine:Hc,onSelectNetworkDevice:h=>Xr((h==null?void 0:h.id)||null),onOpenMachineChat:Uc,onSelectSector:Wc,onEnterSector:Gs,onExitToOverview:xs})}),n.jsxs(Ov,{children:[n.jsxs(Fv,{children:[n.jsxs(Hm,{children:[n.jsx(Ec,{size:26}),n.jsxs("div",{className:"brand-copy","data-compact-map":q==="MAP"?"true":"false",children:[n.jsxs("span",{className:"brand-title-row",children:[n.jsx("span",{className:"brand-title",children:"Pulso RMM"}),n.jsx(sc,{className:"brand-dot-inline",$color:ft?de.colors.status.NORMAL:de.colors.status.WARNING,title:ft?"Conexão em tempo real ativa (WebSocket)":"Reconectando ao servidor em tempo real...","aria-label":ft?"Tempo real ativo":"Reconectando"})]}),n.jsxs("span",{className:"brand-status",title:ft?"Eventos e telemetria sendo atualizados ao vivo":"Tentando restabelecer conexão ao vivo",children:[n.jsx(sc,{$color:ft?de.colors.status.NORMAL:de.colors.status.WARNING}),n.jsx("span",{children:ft?"Tempo real ativo":"Reconectando"})]})]})]}),n.jsx(jo,{"aria-hidden":"true"}),n.jsxs(Dv,{"aria-label":"Módulos do Pulso RMM",children:[n.jsxs(vi,{type:"button",$active:q==="NETWORK","aria-current":q==="NETWORK"?"page":void 0,onClick:()=>G("NETWORK"),children:[n.jsx(Ei,{size:13}),n.jsx("span",{children:"Rede"})]}),n.jsxs(vi,{type:"button",$active:q==="MAP","aria-current":q==="MAP"?"page":void 0,onClick:()=>G("MAP"),children:[n.jsx(Cu,{size:13}),n.jsx("span",{children:"Mapa"})]}),n.jsxs(vi,{type:"button",$active:q==="MESSAGES","aria-current":q==="MESSAGES"?"page":void 0,onClick:()=>G("MESSAGES"),"data-testid":"nav-messages-tab",children:[n.jsx(Ms,{size:13}),n.jsx("span",{children:"Mensagens"}),qt>0&&n.jsx("span",{className:"m-badge msg","data-testid":"nav-messages-badge",children:qt})]}),n.jsxs(vi,{type:"button",$active:q==="INVENTORY","aria-current":q==="INVENTORY"?"page":void 0,onClick:()=>G("INVENTORY"),children:[n.jsx($u,{size:13}),n.jsx("span",{children:"Inventário"}),((Za=e.user)==null?void 0:Za.role)==="ADMIN_N2"&&Bn>0&&n.jsx("span",{className:"m-badge","data-testid":"nav-inventory-badge",children:Bn})]}),n.jsxs(vi,{type:"button",$active:q==="MONITORING","aria-current":q==="MONITORING"?"page":void 0,onClick:()=>G("MONITORING"),"data-testid":"nav-monitoring-tab",children:[n.jsx(sm,{size:13}),n.jsx("span",{children:"Monitoramento"}),Nr>0&&n.jsx("span",{className:"m-badge","data-testid":"nav-monitoring-badge",children:Nr})]}),n.jsxs(vi,{type:"button",$active:q==="SETTINGS","aria-current":q==="SETTINGS"?"page":void 0,onClick:()=>G("SETTINGS"),children:[n.jsx(Ru,{size:13}),n.jsx("span",{children:"Configurações"})]})]}),q==="MAP"?n.jsxs(n.Fragment,{children:[n.jsx(jo,{"aria-hidden":"true"}),n.jsxs(Uv,{"aria-label":"Unidades de Saúde",children:[n.jsx(mv,{units:J,selectedUnitId:L,neighborhoodFilter:en,onNeighborhoodFilterChange:$o,onSelectUnit:h=>{K(h),g(null),ue(null),jt("ALL"),je(null),Ge("ISO")}}),bn&&n.jsxs(Wv,{children:[n.jsx(Uu,{type:"button",$accent:!0,$iconOnly:!0,onClick:()=>Wr("CREATE_UNIT"),title:"Cadastrar nova Unidade de Saúde","aria-label":"Cadastrar nova Unidade de Saúde",children:n.jsx(Eu,{size:14})}),re&&n.jsx(Uu,{type:"button",$iconOnly:!0,onClick:()=>Wr("EDIT_UNIT"),title:"Editar ou excluir unidade selecionada","aria-label":"Editar unidade selecionada",children:n.jsx(wc,{size:14})})]})]})]}):n.jsx("div",{style:{flex:1}}),n.jsxs(Vv,{children:[n.jsxs(Zv,{type:"button","data-global-search-trigger":"true",onClick:()=>{p(!1),v(!0)},title:"Buscar estação, usuário, IP, MAC ou impressora (Ctrl+K)","aria-label":"Buscar equipamento (Ctrl+K)",children:[n.jsx(Fa,{size:13}),n.jsx("span",{className:"hide-compact",children:"Buscar..."}),n.jsx("kbd",{children:"Ctrl K"})]}),n.jsx(jo,{"aria-hidden":"true"}),n.jsxs(Qv,{ref:X,children:[n.jsxs(Xv,{type:"button",$open:u,"aria-haspopup":"menu","aria-expanded":u,"data-user-menu-trigger":"true",title:`${e.user.name} (${e.user.email})`,onClick:()=>p(h=>!h),children:[n.jsx("span",{className:"u-avatar",children:Bm(e.user.name)}),n.jsxs("div",{className:"u-meta",children:[n.jsx("span",{className:"u-name",children:jc(e.user.name)}),n.jsx("span",{className:"u-role",children:Hu[e.user.role]||e.user.role})]}),n.jsx("span",{className:"u-caret",children:n.jsx(Pa,{size:13})})]}),u&&n.jsxs(Jv,{role:"menu","aria-label":"Menu da conta",children:[n.jsxs("div",{className:"ud-head",children:[n.jsx("span",{className:"ud-name",children:jc(e.user.name)}),n.jsx("span",{className:"ud-email",children:e.user.email}),n.jsx("span",{className:"ud-role",children:Hu[e.user.role]||e.user.role})]}),n.jsxs(ic,{type:"button",role:"menuitem",onClick:()=>{p(!1),Br("ACCOUNT"),G("SETTINGS")},children:[n.jsx(Ru,{size:14}),n.jsx("span",{children:"Minha conta e senha"})]}),((Gi=e.user)==null?void 0:Gi.role)!=="DEMO"&&n.jsxs(ic,{type:"button",role:"menuitem",onClick:()=>{p(!1),Dn()},children:[n.jsx(nm,{size:14}),n.jsx("span",{children:"Baixar instalador (.exe)"})]}),((qi=e.user)==null?void 0:qi.role)==="ADMIN_N2"&&n.jsxs(ic,{type:"button",role:"menuitem",onClick:()=>{p(!1),Br("AGENTS"),G("SETTINGS")},children:[n.jsx(up,{size:14}),n.jsx("span",{children:"Atualizar agentes (OTA)"})]}),n.jsx("div",{className:"ud-sep"}),n.jsxs(ic,{type:"button",role:"menuitem",$danger:!0,onClick:()=>{p(!1),tn("")},children:[n.jsx(om,{size:14}),n.jsx("span",{children:"Sair da conta"})]})]})]})]}),n.jsxs(Gv,{type:"button","data-mobile-menu-btn":"true",$dotColor:Nr>0?"#C81E1E":"#0F766E",onClick:()=>mt(!0),"aria-label":"Abrir menu de navegação","aria-expanded":ar,children:[n.jsx(am,{size:19}),(Nr>0||qt>0)&&n.jsx("span",{className:"menu-dot","aria-hidden":"true"})]})]}),q==="MAP"?n.jsxs(nw,{children:[n.jsxs(ow,{children:[n.jsx(aw,{children:zo?n.jsxs(Um,{"data-map-focus-bar":"true",style:{maxWidth:"100%"},children:[n.jsxs(rr,{type:"button",$active:!0,"data-map-focus-exit":"true",onClick:ys,title:"Sair do modo foco e voltar à visão geral da unidade (Esc)",children:[n.jsx(Cc,{size:14}),n.jsx("span",{children:"Voltar à visão geral"})]}),n.jsx(jo,{"aria-hidden":"true"}),n.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:7,padding:"0 8px",fontSize:"0.76rem",minWidth:0},children:[n.jsx(sc,{$color:de.colors.status[Ne.health_status]||de.colors.status.NORMAL}),n.jsx("span",{style:{fontFamily:de.fonts.mono,fontWeight:700,color:de.colors.textPrimary,whiteSpace:"nowrap"},children:ce(Ne.hostname)}),Ne.logged_user&&Ne.health_status!=="OFFLINE"&&n.jsxs("span",{style:{color:de.colors.brandPrimary,fontWeight:600,whiteSpace:"nowrap"},children:["· ",Ne.logged_user]}),n.jsxs("span",{style:{color:de.colors.textSecondary,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:280},children:[ce(Ne.sector_name||Ne.sector_code||"Sem setor"),re!=null&&re.name?` · ${ce(re.name)}`:""]})]}),n.jsx(jo,{"aria-hidden":"true"}),n.jsx(rr,{type:"button",$active:Ke==="FOCUS",onClick:()=>Ge("FOCUS"),title:"Centralizar câmera no computador selecionado",children:"Foco"}),n.jsxs(rr,{type:"button",$active:Ke==="FIRST_PERSON","data-toolbar-action":"toggle-fp",onClick:()=>{if(Ke==="FIRST_PERSON")xs();else{const h=((re==null?void 0:re.sectors)||[]).find(E=>Number(E.id)===Number(Ne==null?void 0:Ne.sector_id))||Tt||((re==null?void 0:re.sectors)||[])[0]||null;Gs(h)}},title:Ke==="FIRST_PERSON"?"Sair da 1ª pessoa e voltar à visão geral (Esc)":"Entrar na sala desta estação em 1ª pessoa",children:[n.jsx(Iu,{size:13}),n.jsx("span",{children:"1ª Pessoa"})]})]}):n.jsxs(n.Fragment,{children:[n.jsx(Um,{children:Fn?n.jsxs(n.Fragment,{children:[n.jsx("span",{style:{fontFamily:de.fonts.mono,fontSize:"0.72rem",fontWeight:600,color:de.colors.textSecondary,padding:"0 8px"},children:`3D · ${Ke}`}),n.jsxs(rr,{type:"button",onClick:()=>lo(!1),title:"Expandir controles de visualização","aria-expanded":"false",children:[n.jsx(Pa,{size:14}),n.jsx("span",{children:"Visualização"})]})]}):n.jsxs(n.Fragment,{children:[n.jsx(rr,{type:"button",$active:Ke==="ISO",onClick:()=>{ue(null),Ge("ISO")},title:"Visão geral isométrica da unidade",children:"Geral"}),n.jsx(rr,{type:"button",$active:Ke==="TOP",onClick:()=>Ge("TOP"),title:"Vista superior em planta baixa",children:"Planta"}),n.jsxs(rr,{type:"button",$active:Ke==="FIRST_PERSON","data-toolbar-action":"toggle-fp",onClick:()=>{if(Ke==="FIRST_PERSON")xs();else{const h=Tt||((re==null?void 0:re.sectors)||[]).find(E=>Number(E.id)===Number(Ne==null?void 0:Ne.sector_id))||((re==null?void 0:re.sectors)||[])[0]||null;Gs(h)}},title:Ke==="FIRST_PERSON"?"Sair da 1ª pessoa e voltar à visão geral (Esc)":"Entrar na sala selecionada e navegar em 1ª pessoa",children:[n.jsx(Iu,{size:13}),n.jsx("span",{children:Ke==="FIRST_PERSON"?"1ª Pessoa":"Entrar"})]}),n.jsx(rr,{type:"button",$active:Ke==="FOCUS",onClick:()=>Ge("FOCUS"),title:"Aproximar no computador selecionado",children:"Foco"}),n.jsx(rr,{type:"button",$active:Ke==="ORBIT",onClick:()=>Ge(h=>h==="ORBIT"?"ISO":"ORBIT"),title:"Giro orbital suave ao redor da unidade",children:"360°"}),he&&n.jsxs(n.Fragment,{children:[n.jsx(jo,{"aria-hidden":"true"}),n.jsxs(rr,{type:"button","data-floor-btn":"ALL",$active:Xe==="ALL",onClick:()=>{Ue("ALL"),ue(null),(Ke==="FIRST_PERSON"||Ke==="SECTOR")&&Ge("ISO")},title:"Exibir prédio completo com todos os pavimentos",children:["Prédio (",$e.length,")"]}),$e.map(h=>n.jsxs(rr,{type:"button","data-floor-btn":String(h),$active:Number(Xe)===h,onClick:()=>{Ue(h),ue(null),(Ke==="FIRST_PERSON"||Ke==="SECTOR")&&Ge("ISO")},title:`Exibir ${h}º andar em corte aberto`,children:[h,"º Andar"]},`fl-btn-${h}`))]}),n.jsx(jo,{"aria-hidden":"true"}),n.jsxs(rr,{type:"button",$active:Ur.furniture,onClick:()=>uo("furniture"),title:"Alternar mobiliário 3D",children:[n.jsx(o1,{size:13}),n.jsx("span",{children:"Mobiliário"})]}),n.jsxs(rr,{type:"button",$active:Ur.labels,onClick:()=>uo("labels"),title:"Alternar rótulos das estações",children:[n.jsx(s1,{size:13}),n.jsx("span",{children:"Rótulos"})]}),n.jsx(rr,{type:"button","data-map-label-mode":"HOST",$active:Ze==="HOST",onClick:()=>nt("HOST"),title:"Exibir hostname nas etiquetas 3D (ex.: DESKTOP-LMJ6I0N)",children:n.jsx("span",{children:"PC"})}),n.jsx(rr,{type:"button","data-map-label-mode":"USER",$active:Ze==="USER",onClick:()=>nt("USER"),title:"Exibir login do usuário conectado nas etiquetas 3D (ex.: vitor.franca)",children:n.jsx("span",{children:"Usuário"})}),n.jsxs(rr,{type:"button","data-quality-toggle":"true",$active:Ye==="HIGH",onClick:()=>{_t(h=>{const E=h==="HIGH"?"BALANCED":h==="BALANCED"?"FAST":"HIGH";try{window.localStorage.setItem("rmm.twinQuality",E)}catch{}return E})},title:"Alternar perfil gráfico: Realista (sombras 2K assadas) → Equilibrado (1K) → Fluido (máximo FPS para GPUs integradas)",children:[n.jsx(Og,{size:13}),n.jsx("span",{children:Ye==="HIGH"?"Realista":Ye==="BALANCED"?"Equilibrado":"Fluido"})]}),((Oo=e.user)==null?void 0:Oo.role)==="ADMIN_N2"&&re&&Ka.hasWarning&&n.jsxs(n.Fragment,{children:[n.jsx(jo,{"aria-hidden":"true"}),n.jsxs(rr,{type:"button","data-reorganize-layout":"true",disabled:qa,onClick:()=>Ya(re.id),title:`${Ka.reason} Clique para balancear corredores sem perder nenhum computador.`,style:{color:"#B45309",background:"rgba(180, 83, 9, 0.10)"},children:[n.jsx(is,{size:13}),n.jsx("span",{children:qa?"Organizando...":"Organizar corredores"})]})]}),n.jsx(jo,{"aria-hidden":"true"}),n.jsx(rr,{type:"button",onClick:()=>lo(!0),title:"Recolher barra de visualização","aria-label":"Recolher barra de visualização","aria-expanded":"true",children:n.jsx(Pa,{size:14,style:{transform:"rotate(180deg)"}})})]})}),(!Fn||It!=="ALL")&&n.jsxs(lw,{role:"toolbar","aria-label":"Filtros operacionais do mapa",children:[P1.filter(h=>h.id!=="IDLE"||lt.supportsIdleCount>0||lt.idle>0).map(h=>{const E={ALL:lt.total,ONLINE:lt.online,WARNING:lt.warning,CRITICAL:lt.critical,OFFLINE:lt.offline,OFFLINE_24H:lt.offline24h,IDLE:lt.idle,MESSAGES:lt.withMessages},x={ALL:{dot:de.colors.textSecondary,tone:de.colors.textPrimary,bg:"rgba(30, 36, 32, 0.08)"},ONLINE:{dot:$t.NORMAL.accent,tone:$t.NORMAL.text,bg:$t.NORMAL.pillBg},WARNING:{dot:$t.WARNING.accent,tone:$t.WARNING.text,bg:$t.WARNING.pillBg},CRITICAL:{dot:$t.CRITICAL.accent,tone:$t.CRITICAL.text,bg:$t.CRITICAL.pillBg},OFFLINE:{dot:$t.OFFLINE.accent,tone:$t.OFFLINE.text,bg:$t.OFFLINE.pillBg},OFFLINE_24H:{dot:$t.OFFLINE_24H.accent,tone:$t.OFFLINE_24H.text,bg:$t.OFFLINE_24H.pillBg},IDLE:{dot:"#475569",tone:"#334155",bg:"rgba(71, 85, 105, 0.12)"},MESSAGES:{dot:Ma,tone:Ma,bg:"rgba(15, 118, 110, 0.12)"}},_=x[h.id]||x.ALL,D=E[h.id]??0,be=It===h.id;return n.jsxs(cw,{type:"button","data-map-filter":h.id,$active:be,$zero:D===0&&h.id!=="ALL",$dot:_.dot,$tone:_.tone,$activeBg:_.bg,"aria-pressed":be,onClick:()=>jt(we=>we===h.id&&h.id!=="ALL"?"ALL":h.id),children:[h.id==="MESSAGES"?n.jsx(Ms,{size:11}):h.id==="OFFLINE_24H"?n.jsx(as,{size:11}):h.id==="IDLE"?n.jsx(im,{size:11}):h.id==="CRITICAL"?n.jsx(d1,{size:11}):n.jsx("span",{className:"f-dot"}),n.jsx("span",{children:h.label}),n.jsx("span",{className:"f-cnt",children:D})]},h.id)}),It!=="ALL"&&n.jsxs(qu,{type:"button",onClick:()=>jt("ALL"),title:"Limpar filtro e voltar à visão geral",children:[n.jsx(rm,{size:11}),n.jsx("span",{children:"Limpar"})]})]})]})}),n.jsxs(uw,{children:[!zo&&(()=>{const E=[...ee.map(_=>({machine:_,info:Ku(_,yn)})).filter(({info:_})=>_.isInactive24h).filter(({machine:_})=>!Fe.some(D=>Number(D.machine_id)===Number(_.id)&&D.metric_name==="INACTIVITY_24H"&&D.status!=="RESOLVED")).map(({machine:_,info:D})=>({id:`live-inact-${_.id}`,machine_id:_.id,hostname:_.hostname,unit_name:_.unit_name||(re==null?void 0:re.name)||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"Inativo >24h",message:D.mode==="OFFLINE"?`Sem comunicação há ${wi(D.seconds)} (>24h).`:`Ligado sem interação há ${wi(D.seconds)} (>24h).`})),...Fe],x=E.filter(_=>_.status!=="RESOLVED").length;return Zr?n.jsxs(pw,{type:"button",onClick:()=>Eo(!1),title:"Expandir painel lateral de rede, setores e alertas","aria-expanded":"false",children:[n.jsx(i1,{size:15}),n.jsx("span",{children:"Painel"}),x>0&&n.jsx("span",{className:"alert-pill",children:x})]}):n.jsxs(fw,{"data-twin-chrome":"left-rail","aria-label":"Resumo da rede, setores e alertas",children:[n.jsxs(Vu,{children:[n.jsxs(Gu,{children:[n.jsx("span",{className:"sec-title",children:"Resumo da unidade"}),n.jsxs("div",{className:"sec-actions",children:[n.jsxs("span",{className:"sec-meta",title:`Total global: ${Va.total} PCs`,children:[lt.total," PCs"]}),n.jsx(lc,{type:"button",onClick:()=>Eo(!0),title:"Recolher painel lateral","aria-label":"Recolher painel lateral",children:n.jsx(Cc,{size:14})})]})]}),n.jsxs(hw,{children:[n.jsxs(ac,{$color:de.colors.status.NORMAL,children:[n.jsx("span",{className:"num",children:lt.online}),n.jsx("span",{className:"lbl",children:"Online"})]}),n.jsxs(ac,{$color:de.colors.status.WARNING,children:[n.jsx("span",{className:"num",children:lt.warning}),n.jsx("span",{className:"lbl",children:"Atenção"})]}),n.jsxs(ac,{$color:de.colors.status.CRITICAL,children:[n.jsx("span",{className:"num",children:lt.critical}),n.jsx("span",{className:"lbl",children:"Crítico"})]}),n.jsxs(ac,{$color:de.colors.status.OFFLINE,children:[n.jsx("span",{className:"num",children:lt.offline}),n.jsx("span",{className:"lbl",children:"Offline"})]})]}),(lt.offline24h>0||lt.totalPendingMessages>0||lt.idle>0)&&n.jsxs(dw,{children:[lt.offline24h>0&&n.jsxs(Wu,{type:"button",$color:"#9A3412",$bg:"#FFF7ED",$border:"rgba(234, 88, 12, 0.42)",onClick:()=>jt(_=>_==="OFFLINE_24H"?"ALL":"OFFLINE_24H"),title:"Filtrar máquinas offline há mais de 24 horas",children:[n.jsx(as,{size:11}),n.jsxs("span",{children:["Offline >24h: ",n.jsx("strong",{children:lt.offline24h})]})]}),lt.totalPendingMessages>0&&n.jsxs(Wu,{type:"button",$color:Ma,$bg:"#F0FDFA",$border:"rgba(15, 118, 110, 0.38)",onClick:()=>jt(_=>_==="MESSAGES"?"ALL":"MESSAGES"),title:"Filtrar máquinas com mensagens pendentes de usuários",children:[n.jsx(Ms,{size:11}),n.jsxs("span",{children:["Mensagens: ",n.jsx("strong",{children:lt.totalPendingMessages})]})]}),lt.idle>0&&n.jsxs(Wu,{type:"button",$color:"#475569",$bg:"#F8FAFC",$border:"rgba(100, 116, 139, 0.32)",onClick:()=>jt(_=>_==="IDLE"?"ALL":"IDLE"),title:"Filtrar máquinas online e ociosas",children:[n.jsx(im,{size:11}),n.jsxs("span",{children:["Ociosos: ",n.jsx("strong",{children:lt.idle})]})]})]})]}),n.jsxs(Vu,{children:[n.jsxs(Gu,{children:[n.jsxs("span",{className:"sec-title",children:["Setores",n.jsxs("span",{className:"sec-meta",children:["(",((re==null?void 0:re.sectors)||[]).length,")"]})]}),n.jsxs("div",{className:"sec-actions",children:[H&&n.jsxs(qu,{type:"button",onClick:()=>{ue(null),Ge("ISO")},title:"Voltar para a visão geral da maquete",children:[n.jsx(rm,{size:12}),n.jsx("span",{children:"Geral"})]}),bn&&re&&n.jsxs(qu,{type:"button",onClick:()=>Wr("CREATE_SECTOR"),title:"Criar novo setor nesta unidade",children:[n.jsx(Eu,{size:12}),n.jsx("span",{children:"Setor"})]})]})]}),((re==null?void 0:re.sectors)||[]).length===0?n.jsxs(Wm,{children:["Nenhum setor cadastrado."," ",bn&&'Use "+ Setor" para adicionar uma sala.']}):n.jsx(mw,{children:(he?$e:[null]).map(_=>{const be=[..._===null?(re==null?void 0:re.sectors)||[]:((re==null?void 0:re.sectors)||[]).filter(we=>Rn(we)===_)].sort((we,hr)=>ce(we.name||"").localeCompare(ce(hr.name||""),"pt-BR",{numeric:!0,sensitivity:"base"}));return n.jsxs(Xt.Fragment,{children:[_!==null&&n.jsxs("button",{type:"button",onClick:()=>{Ue(_),ue(null),Ge("ISO")},style:{border:"none",background:Number(Xe)===_?"rgba(45, 106, 79, 0.08)":"transparent",color:Number(Xe)===_?de.colors.brandPrimary:de.colors.textMuted,fontSize:"0.67rem",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em",padding:"4px 6px",marginTop:_>1?6:0,borderRadius:5,display:"flex",justifyContent:"space-between",width:"100%",cursor:"pointer"},children:[n.jsx("span",{children:_===1?"1º Andar (Térreo)":`${_}º Andar`}),n.jsxs("span",{children:[be.length," salas"]})]}),be.map(we=>{const hr=ee.filter(Bt=>Number(Bt.sector_id)===Number(we.id)),Lt=H===we.id;return n.jsxs(gw,{$selected:Lt,onClick:()=>{Lt?(ue(null),Ge("ISO")):(he&&Ue(Rn(we)),ue(we.id),Ge("SECTOR"))},title:`Filtrar e aproximar no setor ${ce(we.name)}`,children:[n.jsxs("div",{className:"s-info",children:[n.jsx("div",{className:"s-name",children:ce(we.name)}),n.jsx("div",{className:"s-code",children:we.code})]}),n.jsxs("div",{className:"s-right",children:[n.jsx("span",{className:"s-count",children:hr.length}),n.jsxs("div",{className:"s-controls",children:[n.jsx(lc,{type:"button",title:`Entrar em ${ce(we.name)} (1ª pessoa)`,"aria-label":`Entrar em ${ce(we.name)} em primeira pessoa`,onClick:Bt=>{Bt.stopPropagation(),Gs(we)},children:n.jsx(Iu,{size:13})}),bn&&n.jsxs(n.Fragment,{children:[n.jsx(lc,{type:"button",title:`Editar setor ${ce(we.name)}`,"aria-label":`Editar setor ${ce(we.name)}`,onClick:Bt=>{Bt.stopPropagation(),Wr("EDIT_SECTOR",we)},children:n.jsx(wc,{size:13})}),n.jsx(lc,{type:"button",$danger:!0,title:`Excluir setor ${ce(we.name)}`,"aria-label":`Excluir setor ${ce(we.name)}`,onClick:Bt=>{Bt.stopPropagation(),Wr("DELETE_SECTOR",we)},children:n.jsx(_i,{size:13})})]})]})]})]},we.id)})]},`rail-fl-${_??"all"}`)})})]}),n.jsxs(Vu,{children:[n.jsxs(Gu,{children:[n.jsx("span",{className:"sec-title",children:"Alertas recentes"}),n.jsxs("span",{className:"sec-meta",children:[x," ",x===1?"ativo":"ativos"]})]}),E.length===0?n.jsx(Wm,{children:"Nenhum alerta crítico ou de inatividade (>24h) no momento."}):E.slice(0,5).map(_=>n.jsxs(xw,{type:"button",$severity:_.severity,$clickable:!!_.machine_id,onClick:()=>{_.machine_id&&(g(Number(_.machine_id)),Ge("FOCUS"),vn())},title:_.machine_id?"Clique para focar esta estação":void 0,children:[n.jsxs("div",{className:"a-top",children:[n.jsx("span",{children:ce(_.hostname||`PC #${_.machine_id}`)}),n.jsx("span",{className:"a-tag",children:_.metric_name==="INACTIVITY_24H"&&_.status!=="RESOLVED"?"Inativo >24h":_.status||_.severity})]}),n.jsx("div",{className:"a-msg",children:ce(_.message)}),n.jsxs("div",{className:"a-meta",children:[ce(_.unit_name||""),_.external_ticket_id?` · #${_.external_ticket_id}`:""]})]},_.id||_.incident_key))]})]})})(),!ao&&(pe==null?void 0:pe.machine)&&n.jsxs(iw,{type:"button","data-drawer-reopen":"true",onClick:()=>vn(),title:`Abrir inspetor de ${ce(pe.machine.hostname)}`,children:[n.jsx(Da,{size:14}),n.jsx("span",{children:ce(pe.machine.hostname)})]})]}),!zo&&n.jsxs(yw,{children:[n.jsxs(bw,{type:"button",$collapsed:Jr,onClick:()=>pr(h=>!h),"aria-expanded":!Jr,"aria-controls":"rmm-bottom-dock","aria-label":Jr?"Expandir lista de computadores":"Recolher lista de computadores",children:[n.jsx("span",{className:"arrow","aria-hidden":"true",children:n.jsx(Pa,{size:13})}),n.jsx("span",{children:Jr?`${ee.length} ${ee.length===1?"estação":"estações"} na unidade`:"Ocultar estações"})]}),n.jsxs(vw,{id:"rmm-bottom-dock",$collapsed:Jr,"aria-hidden":Jr,children:[n.jsxs(ww,{children:[n.jsxs("div",{children:[n.jsx("div",{className:"dock-title",children:ce((re==null?void 0:re.name)||"Unidade")}),n.jsxs("div",{className:"dock-sub",children:[To.length," de ",ee.length," estações"]})]}),n.jsxs("div",{className:"search-wrap",children:[n.jsx("span",{className:"search-icon",children:n.jsx(Fa,{size:13})}),n.jsx("input",{className:"dock-search",type:"text","aria-label":"Filtrar estações por hostname, usuário, IP ou setor",placeholder:"Filtrar hostname, usuário, IP...",value:xn,onChange:h=>lr(h.target.value)})]})]}),To.length===0&&n.jsxs("div",{style:{fontSize:"0.78rem",color:de.colors.textSecondary,display:"flex",alignItems:"center",gap:"12px"},children:[n.jsx("span",{children:"Nenhuma estação encontrada nesta unidade."}),((Fo=e.user)==null?void 0:Fo.role)!=="DEMO"&&n.jsx("button",{type:"button",onClick:Dn,style:{background:"transparent",border:"none",padding:0,cursor:"pointer",color:de.colors.brandPrimary,textDecoration:"underline",fontWeight:600,fontSize:"inherit"},children:"Baixar Agente (.exe)"})]}),To.map(h=>{const E=de.colors.status[h.health_status]||de.colors.status.NORMAL,x=(Ne==null?void 0:Ne.id)===h.id,_=Math.min(100,Math.max(0,Number(h.cpu_usage_pct||0))),D=Math.min(100,Math.max(0,Number(h.ram_usage_pct||0))),be=Math.min(100,Math.max(0,Number(h.disk_usage_pct||0))),we=Math.max(0,Math.floor(Number(h.idle_seconds||0))),hr=Np(h.agent_version,"2.3.0"),Lt=Ku(h,yn),Bt=h.last_seen_at?Math.max(0,Math.floor((yn-new Date(h.last_seen_at).getTime())/1e3)):0,Wn=Lt.isInactive24h?`Inativo >24h (${wi(Lt.seconds)})`:h.health_status==="OFFLINE"?`Desligado há ${wi(Bt)}`:hr?`Ativo (${h.agent_version||"2.2.0"})`:we<180?`Em uso (${wi(we)})`:`Ocioso há ${wi(we)}`,Do=Lt.isInactive24h?de.colors.status.CRITICAL:h.health_status==="OFFLINE"?de.colors.status.OFFLINE:we<180?de.colors.status.NORMAL:de.colors.status.WARNING,vs=h.health_status==="NORMAL"?"Online":h.health_status==="WARNING"?"Atenção":h.health_status==="CRITICAL"?"Crítico":"Offline";return n.jsxs(Sw,{type:"button",$selected:x,$inact:Lt.isInactive24h,$prnOk:!!h.spooler_running,onClick:()=>{g(h.id),gt(h),Ge("FOCUS"),vn()},children:[n.jsxs("div",{className:"n-top",children:[n.jsxs("span",{className:"n-sector",children:[n.jsx(sc,{$color:E}),h.sector_code]}),n.jsx("span",{children:vs})]}),n.jsxs("div",{className:"n-host",title:h.logged_user&&h.health_status!=="OFFLINE"?`${h.hostname} · ${h.logged_user}`:h.hostname,children:[n.jsx("span",{children:Ze==="USER"&&h.health_status!=="OFFLINE"&&h.logged_user?h.logged_user:h.hostname}),n.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[Number(h.pending_messages_count||0)>0&&n.jsxs("span",{title:`${h.pending_messages_count} mensagem(ns) pendente(s)`,style:{display:"inline-flex",alignItems:"center",gap:2,padding:"0 5px",borderRadius:999,background:"#F0FDFA",border:"1px solid rgba(15, 118, 110, 0.4)",color:Ma,fontSize:"0.64rem",fontWeight:700},children:[n.jsx(Ms,{size:10}),h.pending_messages_count]}),n.jsx("span",{className:"n-prn",title:h.spooler_running?"Spooler de impressão ativo":"Spooler de impressão parado",children:n.jsx(Zn,{size:13})})]})]}),n.jsxs("div",{className:"n-metrics",children:["CPU ",_.toFixed(0),"% · RAM ",D.toFixed(0),"% · ",h.ip_address]}),n.jsxs("div",{className:"n-activity",style:{color:Do},children:[Lt.isInactive24h&&n.jsx(is,{size:12}),n.jsx("span",{children:Wn})]}),n.jsxs("div",{className:"n-bars",children:[n.jsx("div",{className:"bar-track",title:`CPU: ${_.toFixed(0)}%`,children:n.jsx("i",{style:{width:`${_}%`,background:de.colors.status.NORMAL}})}),n.jsx("div",{className:"bar-track",title:`RAM: ${D.toFixed(0)}%`,children:n.jsx("i",{style:{width:`${D}%`,background:de.colors.brandPrimaryLight}})}),n.jsx("div",{className:"bar-track",title:`Disco: ${be.toFixed(0)}%`,children:n.jsx("i",{style:{width:`${be}%`,background:de.colors.status.OFFLINE}})})]})]},h.id)})]})]})]}),(!Zr||ao&&pe)&&n.jsx(sw,{onClick:()=>{Eo(!0),ys()},"aria-hidden":"true"}),ao&&pe&&n.jsx(Cb,{token:e.token,diagnostics:pe,units:J,chatMessages:Pe,taskCatalog:xe,currentUser:e.user||{name:"Operador",role:"VIEWER"},requestedTab:Rr,policySyncNonce:Mt,remoteSyncNonce:Yr,energySyncNonce:Y,softwareSyncNonce:Tn,healthThresholds:zn,onManageMachinePolicies:h=>{Br("POLICIES"),On(h||null),G("SETTINGS")},onOpenRemoteSettings:()=>{Br("REMOTE"),G("SETTINGS")},onOpenMachineAudit:((el=e.user)==null?void 0:el.role)==="ADMIN_N2"?h=>{h!=null&&h.id&&(ut({machineId:Number(h.id),hostname:h.hostname||"",ipAddress:h.ip_address||"",unitName:h.unit_name||"",sectorName:h.sector_name||"",nonce:Date.now()}),G("MONITORING"))}:null,onDispatchTask:kr,onLoadPrinters:Po,onRefreshTelemetryNow:((bs=e.user)==null?void 0:bs.role)==="DEMO"?null:Mi,onUpdateMachineAgent:hs,onSendMessage:zi,onAckMessages:Li,onUpdateLocation:Mo,onDeleteMachine:qs,onFocusCamera:()=>Ge("FOCUS"),onClose:ys})]}):n.jsx(Bv,{$lockScroll:q==="MESSAGES",children:n.jsxs(y.Suspense,{fallback:n.jsx(Hv,{children:"Carregando módulo..."}),children:[q==="NETWORK"&&n.jsx(zv,{units:J,allMachines:B,networkDevices:br,energyByUnit:ls,nowTimestamp:yn,socketConnected:ft,onOpenUnitInMap:Oi,onOpenInventoryWithFilter:Bc,onOpenMachineChatInMap:Fi,onRefreshFleet:()=>w(e.token,L,R)}),q==="MESSAGES"&&n.jsx(Lv,{token:e.token,currentUser:e.user,units:J,allMachines:k,alerts:Fe,nowTimestamp:yn,targetMachineRequest:We,latestMessageEvent:Le,latestAckEvent:Oe,latestDeliveredEvent:F,latestTaskEvent:T,onOpenMachineInMap:gs,onRefreshUnits:()=>Ce.getUnits(e.token).then(h=>Z(h.units||[])).catch(()=>{})}),q==="INVENTORY"&&n.jsx(Tv,{token:e.token,units:J,allMachines:k,networkDevices:br,networkSyncNonce:An,softwareSyncNonce:Tn,hardwareSyncNonce:hn,initialTab:Pn,onConsumeInitialTab:()=>mn(null),filterRequest:Mn,onConsumeFilterRequest:()=>no(null),unseenHardwareCount:((tl=e.user)==null?void 0:tl.role)==="ADMIN_N2"?Bn:0,onMarkHardwareChangesSeen:Hn,latestDiscoveryEvent:so,currentUser:e.user,latestAgentVersion:(ge==null?void 0:ge.latest_version)||"2.18.0-native-exe",onOpenMachineInMap:gs,onOpenUnitInMap:(h,E)=>{const x=J.find(_=>Number(_.id)===Number(h));x&&Oi(x),E&&Xr(E)},onUpdateLocation:Mo,onRevokeMachine:ms,onDeleteMachine:qs,onRefreshFleet:()=>w(e.token,L,R)}),q==="MONITORING"&&n.jsx(Pv,{token:e.token,units:J,allMachines:k,alerts:Fe,networkAlerts:Qr,currentUser:e.user,latestAuditEvent:ye,auditTargetRequest:io,onConsumeAuditTarget:()=>ut(null),energySyncNonce:Y,unseenAlertsCount:Nr,onMarkAlertsSeen:Ao,onOpenMachineInMap:gs,onOpenEnergySettings:()=>{gn("TARIFF"),Br("ENERGY"),G("SETTINGS")},onOpenPowerSchedules:()=>{gn("SHUTDOWN"),Br("ENERGY"),G("SETTINGS")},onRefreshFleet:()=>w(e.token,L,R)}),q==="SETTINGS"&&n.jsx(Mv,{token:e.token,currentUser:e.user,units:J,allMachines:k,agentInfo:ge,onDownloadAgent:((Ki=e.user)==null?void 0:Ki.role)==="DEMO"?null:Dn,onUpdateAllAgents:((Ys=e.user)==null?void 0:Ys.role)==="ADMIN_N2"?Dc:null,onRevokeMachine:ms,initialSection:Ws,energyInitialSubTab:vr,policySyncNonce:Mt,remoteSyncNonce:Yr,powerSyncNonce:ht,policyTargetMachine:ir,onClearPolicyTarget:()=>On(null),healthThresholds:zn,onHealthThresholdsUpdated:h=>{h&&Ln(h),w(e.token,L,R)}})]})}),n.jsxs(Yv,{"aria-label":"Navegação rápida móvel","data-mobile-bottom-nav":"true",children:[n.jsxs($a,{type:"button",$active:q==="NETWORK",onClick:()=>{mt(!1),G("NETWORK")},children:[n.jsx(Ei,{size:18}),n.jsx("span",{children:"Rede"})]}),n.jsxs($a,{type:"button",$active:q==="MAP",onClick:()=>{mt(!1),G("MAP")},children:[n.jsx(Cu,{size:18}),n.jsx("span",{children:"Mapa"})]}),n.jsxs($a,{type:"button",$active:q==="MESSAGES",$badgeTone:"msg",onClick:()=>{mt(!1),G("MESSAGES")},children:[n.jsx(Ms,{size:18}),n.jsx("span",{children:"Mensagens"}),qt>0&&n.jsx("span",{className:"b-badge",children:qt>99?"99+":qt})]}),n.jsxs($a,{type:"button",$active:q==="INVENTORY",onClick:()=>{mt(!1),G("INVENTORY")},children:[n.jsx($u,{size:18}),n.jsx("span",{children:"Inventário"})]}),n.jsxs($a,{type:"button",$active:q==="MONITORING"||q==="SETTINGS"||ar,onClick:()=>mt(h=>!h),children:[n.jsx(am,{size:18}),n.jsx("span",{children:"Mais"}),Nr>0&&n.jsx("span",{className:"b-badge",children:Nr>99?"99+":Nr})]})]}),ar&&n.jsx(qv,{"data-mobile-nav-backdrop":"true",onClick:()=>mt(!1),children:n.jsxs(Kv,{role:"dialog","aria-modal":"true","aria-label":"Menu de navegação Pulso RMM","data-mobile-nav-sheet":"true",onClick:h=>h.stopPropagation(),children:[n.jsxs("div",{className:"m-sheet-head",children:[n.jsxs(Hm,{children:[n.jsx(Ec,{size:24}),n.jsxs("div",{className:"brand-copy",children:[n.jsx("span",{className:"brand-title",children:"Pulso RMM"}),n.jsx("span",{style:{fontSize:"0.7rem",color:de.colors.textSecondary},children:ft?"Tempo real ativo":"Reconectando"})]})]}),n.jsx(Uu,{type:"button",$iconOnly:!0,onClick:()=>mt(!1),"aria-label":"Fechar menu",style:{width:38,height:38},children:n.jsx($n,{size:18})})]}),n.jsxs("div",{className:"m-user-card",children:[n.jsx("span",{className:"m-avatar",children:Bm(e.user.name)}),n.jsxs("div",{className:"m-user-meta",children:[n.jsx("span",{className:"m-user-name",children:jc(e.user.name)}),n.jsxs("span",{className:"m-user-role",children:[Hu[e.user.role]||e.user.role," · ",e.user.email]})]})]}),n.jsxs("div",{className:"m-nav-list",children:[n.jsx("span",{className:"m-nav-section-label",children:"Módulos"}),n.jsx(_n,{type:"button",$active:q==="NETWORK",onClick:()=>{G("NETWORK"),mt(!1)},children:n.jsxs("span",{className:"item-left",children:[n.jsx(Ei,{size:17}),n.jsx("span",{children:"Rede (NOC)"})]})}),n.jsx(_n,{type:"button",$active:q==="MAP",onClick:()=>{G("MAP"),mt(!1)},children:n.jsxs("span",{className:"item-left",children:[n.jsx(Cu,{size:17}),n.jsx("span",{children:"Mapa 3D"})]})}),n.jsxs(_n,{type:"button",$active:q==="MESSAGES",onClick:()=>{G("MESSAGES"),mt(!1)},children:[n.jsxs("span",{className:"item-left",children:[n.jsx(Ms,{size:17}),n.jsx("span",{children:"Mensagens"})]}),qt>0&&n.jsx("span",{className:"item-badge msg",children:qt})]}),n.jsx(_n,{type:"button",$active:q==="INVENTORY",onClick:()=>{G("INVENTORY"),mt(!1)},children:n.jsxs("span",{className:"item-left",children:[n.jsx($u,{size:17}),n.jsx("span",{children:"Inventário"})]})}),n.jsxs(_n,{type:"button",$active:q==="MONITORING",onClick:()=>{G("MONITORING"),mt(!1)},children:[n.jsxs("span",{className:"item-left",children:[n.jsx(sm,{size:17}),n.jsx("span",{children:"Monitoramento"})]}),Nr>0&&n.jsx("span",{className:"item-badge",children:Nr})]}),n.jsx(_n,{type:"button",$active:q==="SETTINGS",onClick:()=>{G("SETTINGS"),mt(!1)},children:n.jsxs("span",{className:"item-left",children:[n.jsx(Ru,{size:17}),n.jsx("span",{children:"Configurações"})]})}),bn&&q==="MAP"&&n.jsxs(n.Fragment,{children:[n.jsx("span",{className:"m-nav-section-label",children:"Unidade atual"}),n.jsx(_n,{type:"button",onClick:()=>{mt(!1),Wr("CREATE_UNIT")},children:n.jsxs("span",{className:"item-left",children:[n.jsx(Eu,{size:17}),n.jsx("span",{children:"Nova unidade de saúde"})]})}),re&&n.jsx(_n,{type:"button",onClick:()=>{mt(!1),Wr("EDIT_UNIT")},children:n.jsxs("span",{className:"item-left",children:[n.jsx(wc,{size:17}),n.jsx("span",{children:"Editar unidade selecionada"})]})})]})]}),n.jsxs("div",{className:"m-sheet-footer",children:[((Qs=e.user)==null?void 0:Qs.role)!=="DEMO"&&n.jsx(_n,{type:"button",onClick:()=>{mt(!1),Dn()},children:n.jsxs("span",{className:"item-left",children:[n.jsx(nm,{size:17}),n.jsx("span",{children:"Baixar Agente (.exe)"})]})}),((Yi=e.user)==null?void 0:Yi.role)==="ADMIN_N2"&&n.jsx(_n,{type:"button",onClick:()=>{mt(!1),Br("AGENTS"),G("SETTINGS")},children:n.jsxs("span",{className:"item-left",children:[n.jsx(up,{size:17}),n.jsx("span",{children:"Atualizar agentes (OTA)"})]})}),n.jsx(_n,{type:"button",$danger:!0,onClick:()=>{mt(!1),tn("")},children:n.jsxs("span",{className:"item-left",children:[n.jsx(om,{size:17}),n.jsx("span",{children:"Encerrar sessão"})]})})]})]})})]}),n.jsx(Cv,{isOpen:Jt.isOpen,initialMode:Jt.mode,units:J,activeUnit:re,targetSector:Jt.targetSector,machines:ee,onClose:ps,onCreateUnit:Gc,onUpdateUnit:qc,onDeleteUnit:Yc,onCreateSector:Qc,onUpdateSector:Xc,onDeleteSector:Jc,onApplyCorporateTemplate:((Qi=e.user)==null?void 0:Qi.role)==="ADMIN_N2"?Kc:null,onReorganizeUnitLayout:((Xi=e.user)==null?void 0:Xi.role)==="ADMIN_N2"?Ya:null,defaultFloorLevel:Xe!=="ALL"?Number(Xe):1}),cs&&q==="MAP"&&n.jsx(ev,{token:e.token,deviceId:cs,currentUser:e.user,syncNonce:An,onClose:()=>Xr(null),onDeletedDevice:()=>{Xr(null),w(e.token,L,R)},onUpdatedDevice:()=>w(e.token,L,R),onOpenProbeMachine:h=>{Xr(null);const E=k.find(x=>Number(x.id)===Number(h));E&&gs(E)}}),m&&n.jsx(ew,{onClick:()=>v(!1),children:n.jsxs(tw,{onClick:h=>h.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Busca rápida global","data-global-search-modal":"true",children:[n.jsxs("div",{className:"qs-input-row",children:[n.jsx(Fa,{size:16}),n.jsx("input",{ref:me,type:"text",placeholder:"Buscar estação por hostname, usuário, IP, MAC, serial ou impressora...",value:S,onChange:h=>{V(h.target.value),z(0)},onKeyDown:h=>{h.key==="ArrowDown"?(h.preventDefault(),z(E=>rn.length===0?0:(E+1)%rn.length)):h.key==="ArrowUp"?(h.preventDefault(),z(E=>rn.length===0?0:(E-1+rn.length)%rn.length)):h.key==="Enter"&&rn[P]&&(h.preventDefault(),Ga(rn[P]))}}),n.jsx("kbd",{children:"ESC"})]}),n.jsx("div",{className:"qs-list",children:rn.length===0?n.jsxs("div",{className:"qs-empty",children:["Nenhuma estação ou ativo de rede encontrado para “",S,"”."]}):rn.map((h,E)=>n.jsxs(rw,{type:"button",$dot:h.dot,$active:E===P,onMouseEnter:()=>z(E),onClick:()=>Ga(h),children:[n.jsxs("span",{className:"qr-left",children:[n.jsx("span",{className:"qr-dot"}),n.jsxs("span",{className:"qr-copy",children:[n.jsx("span",{className:"qr-title",children:h.title}),n.jsx("span",{className:"qr-sub",children:h.subtitle||"Sem unidade vinculada"})]})]}),n.jsx("span",{className:"qr-right",children:h.right})]},h.key))}),n.jsxs("div",{className:"qs-foot",children:[n.jsx("span",{children:"↑↓ navegar · Enter abrir no Mapa 3D"}),n.jsxs("span",{children:[rn.length," resultado(s)"]})]})]})}),((rl=e.user)==null?void 0:rl.role)==="ADMIN_N2"&&sr&&n.jsxs(jw,{role:"status","aria-live":"polite",$downgrade:!!sr.has_downgrade,children:[n.jsxs("div",{className:"toast-head",children:[n.jsxs("span",{className:"toast-badge",children:[n.jsx(is,{size:13}),sr.has_downgrade?"REDUÇÃO / REMOÇÃO DE HARDWARE":"ALTERAÇÃO DE HARDWARE"]}),n.jsx("span",{className:"toast-host",children:sr.hostname||`PC #${sr.machine_id||""}`})]}),n.jsx("div",{className:"toast-msg",children:sr.summary||"Alteração física de hardware detectada pela telemetria."}),n.jsxs("div",{className:"toast-actions",children:[n.jsx("button",{type:"button",className:"toast-btn",onClick:()=>bt(null),children:"Fechar"}),n.jsx("button",{type:"button",className:"toast-btn primary",onClick:()=>{mn("CHANGES"),G("INVENTORY"),bt(null)},children:"Ver alterações"})]})]})]})}class _w extends Xt.Component{constructor(i){super(i);Eh(this,"handleReload",()=>{window.location.reload()});this.state={hasError:!1,isChunkError:!1,errorMessage:""}}static getDerivedStateFromError(i){return{hasError:!0,isChunkError:op(i),errorMessage:String((i==null?void 0:i.message)||i||"")}}componentDidCatch(i){op(i)&&kp()}render(){if(!this.state.hasError)return this.props.children;const{isChunkError:i,errorMessage:l}=this.state;return n.jsx("div",{style:{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#F6F7F5",padding:"24px",fontFamily:"'IBM Plex Sans', system-ui, -apple-system, sans-serif",color:"#1E2420"},children:n.jsxs("div",{style:{width:"100%",maxWidth:"460px",background:"#FFFFFF",border:"1px solid rgba(30, 36, 32, 0.12)",borderRadius:"14px",padding:"28px",boxShadow:"0 12px 32px rgba(17, 24, 20, 0.08)"},children:[n.jsx("div",{style:{display:"inline-flex",alignItems:"center",gap:"8px",padding:"4px 10px",borderRadius:"999px",background:"rgba(45, 106, 79, 0.1)",color:"#2D6A4F",fontSize:"0.75rem",fontWeight:600,marginBottom:"14px"},children:"Pulso RMM · Atualização do Painel"}),n.jsx("h1",{style:{margin:"0 0 10px",fontSize:"1.2rem",fontWeight:700,color:"#1E2420"},children:i?"Nova versão do painel disponível":"Não foi possível renderizar esta tela"}),n.jsx("p",{style:{margin:"0 0 18px",fontSize:"0.9rem",lineHeight:1.55,color:"#526056"},children:i?"O servidor recebeu uma atualização enquanto esta aba estava aberta. Recarregue o painel para baixar os arquivos mais recentes.":"Ocorreu uma falha inesperada ao carregar este módulo. Clique abaixo para recarregar o painel com segurança."}),!i&&l&&n.jsx("div",{style:{marginBottom:"18px",padding:"10px 12px",borderRadius:"8px",background:"#F6F7F5",border:"1px solid rgba(30, 36, 32, 0.09)",fontFamily:"'IBM Plex Mono', monospace",fontSize:"0.76rem",color:"#526056",wordBreak:"break-word"},children:l}),n.jsx("button",{type:"button",onClick:this.handleReload,style:{width:"100%",padding:"11px 16px",border:"none",borderRadius:"8px",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.9rem",fontWeight:600,cursor:"pointer"},children:"Recarregar painel"})]})})}}ly();qx.createRoot(document.getElementById("root")).render(n.jsx(Xt.StrictMode,{children:n.jsx(_w,{children:n.jsx(Nw,{})})}));export{L1 as $,Ce as A,Ac as B,Fa as C,Bg as D,_m as E,Rv as F,$c as G,Lg as H,im as I,Ru as J,Eu as K,Em as L,Ma as M,$b as N,Ic as O,ev as P,$n as Q,Xt as R,Lw as S,dn as T,Bs as U,Ci as V,$v as W,Ni as X,D1 as Y,Os as Z,Np as _,Sc as a,Zn as a0,nm as a1,Pa as a2,dp as a3,nc as a4,dm as a5,c1 as a6,$w as a7,o1 as a8,ji as a9,zw as aA,p1 as aB,n1 as aC,Tu as aD,Og as aE,wc as aa,Rc as ab,_i as ac,Ei as ad,Da as ae,Ip as af,$u as ag,Iw as ah,Mg as ai,va as aj,r1 as ak,Rw as al,l1 as am,Cw as an,zg as ao,up as ap,Cc as aq,F1 as ar,Ec as as,$t as at,Aw as au,Tw as av,Pw as aw,Mw as ax,de as ay,Cu as az,Rn as b,Fw as c,Dg as d,Ms as e,ce as f,Hg as g,N as h,Ow as i,n as j,d1 as k,is as l,as as m,ko as n,u1 as o,bi as p,Wg as q,y as r,Bw as s,Iu as t,rm as u,Dw as v,O1 as w,qx as x,hp as y,Ox as z};
