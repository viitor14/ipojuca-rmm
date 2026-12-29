const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DigitalTwin3D-BQ9dqP75.js","assets/assetLoader-DKRc1Oar.js","assets/ModelShowcase-BobyKZ42.js","assets/InventoryView-eFojnDav.js","assets/FleetChartsPanel-CNPRcdcn.js","assets/MonitoringAuditView-DkRQ4JSI.js","assets/energyInsights-DGmNrk_r.js","assets/RemoteRecordingPlayerModal-Y2GHikum.js","assets/SettingsView-DYPp7IpY.js","assets/NetworkOverviewView-DgNOWO0e.js","assets/AnalyticsDashboardView-kd4uj9S2.js"])))=>i.map(i=>d[i]);
var Dx=Object.defineProperty;var Bx=(e,o,i)=>o in e?Dx(e,o,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[o]=i;var Ih=(e,o,i)=>Bx(e,typeof o!="symbol"?o+"":o,i);(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))l(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const m of f.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&l(m)}).observe(document,{childList:!0,subtree:!0});function i(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function l(u){if(u.ep)return;u.ep=!0;const f=i(u);fetch(u.href,f)}})();function Hx(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var wu={exports:{}},ja={},Su={exports:{}},tt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ah;function Ux(){if(Ah)return tt;Ah=1;var e=Symbol.for("react.element"),o=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.provider"),m=Symbol.for("react.context"),v=Symbol.for("react.forward_ref"),w=Symbol.for("react.suspense"),G=Symbol.for("react.memo"),L=Symbol.for("react.lazy"),D=Symbol.iterator;function X(x){return x===null||typeof x!="object"?null:(x=D&&x[D]||x["@@iterator"],typeof x=="function"?x:null)}var ye={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ee=Object.assign,J={};function z(x,V,de){this.props=x,this.context=V,this.refs=J,this.updater=de||ye}z.prototype.isReactComponent={},z.prototype.setState=function(x,V){if(typeof x!="object"&&typeof x!="function"&&x!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,x,V,"setState")},z.prototype.forceUpdate=function(x){this.updater.enqueueForceUpdate(this,x,"forceUpdate")};function Q(){}Q.prototype=z.prototype;function _(x,V,de){this.props=x,this.context=V,this.refs=J,this.updater=de||ye}var R=_.prototype=new Q;R.constructor=_,ee(R,z.prototype),R.isPureReactComponent=!0;var U=Array.isArray,W=Object.prototype.hasOwnProperty,fe={current:null},Z={key:!0,ref:!0,__self:!0,__source:!0};function be(x,V,de){var ue,je={},Me=null,ae=null;if(V!=null)for(ue in V.ref!==void 0&&(ae=V.ref),V.key!==void 0&&(Me=""+V.key),V)W.call(V,ue)&&!Z.hasOwnProperty(ue)&&(je[ue]=V[ue]);var he=arguments.length-2;if(he===1)je.children=de;else if(1<he){for(var We=Array(he),Be=0;Be<he;Be++)We[Be]=arguments[Be+2];je.children=We}if(x&&x.defaultProps)for(ue in he=x.defaultProps,he)je[ue]===void 0&&(je[ue]=he[ue]);return{$$typeof:e,type:x,key:Me,ref:ae,props:je,_owner:fe.current}}function P(x,V){return{$$typeof:e,type:x.type,key:V,ref:x.ref,props:x.props,_owner:x._owner}}function qe(x){return typeof x=="object"&&x!==null&&x.$$typeof===e}function we(x){var V={"=":"=0",":":"=2"};return"$"+x.replace(/[=:]/g,function(de){return V[de]})}var Oe=/\/+/g;function ie(x,V){return typeof x=="object"&&x!==null&&x.key!=null?we(""+x.key):V.toString(36)}function Fe(x,V,de,ue,je){var Me=typeof x;(Me==="undefined"||Me==="boolean")&&(x=null);var ae=!1;if(x===null)ae=!0;else switch(Me){case"string":case"number":ae=!0;break;case"object":switch(x.$$typeof){case e:case o:ae=!0}}if(ae)return ae=x,je=je(ae),x=ue===""?"."+ie(ae,0):ue,U(je)?(de="",x!=null&&(de=x.replace(Oe,"$&/")+"/"),Fe(je,V,de,"",function(Be){return Be})):je!=null&&(qe(je)&&(je=P(je,de+(!je.key||ae&&ae.key===je.key?"":(""+je.key).replace(Oe,"$&/")+"/")+x)),V.push(je)),1;if(ae=0,ue=ue===""?".":ue+":",U(x))for(var he=0;he<x.length;he++){Me=x[he];var We=ue+ie(Me,he);ae+=Fe(Me,V,de,We,je)}else if(We=X(x),typeof We=="function")for(x=We.call(x),he=0;!(Me=x.next()).done;)Me=Me.value,We=ue+ie(Me,he++),ae+=Fe(Me,V,de,We,je);else if(Me==="object")throw V=String(x),Error("Objects are not valid as a React child (found: "+(V==="[object Object]"?"object with keys {"+Object.keys(x).join(", ")+"}":V)+"). If you meant to render a collection of children, use an array instead.");return ae}function ut(x,V,de){if(x==null)return x;var ue=[],je=0;return Fe(x,ue,"","",function(Me){return V.call(de,Me,je++)}),ue}function F(x){if(x._status===-1){var V=x._result;V=V(),V.then(function(de){(x._status===0||x._status===-1)&&(x._status=1,x._result=de)},function(de){(x._status===0||x._status===-1)&&(x._status=2,x._result=de)}),x._status===-1&&(x._status=0,x._result=V)}if(x._status===1)return x._result.default;throw x._result}var Te={current:null},M={transition:null},q={ReactCurrentDispatcher:Te,ReactCurrentBatchConfig:M,ReactCurrentOwner:fe};function N(){throw Error("act(...) is not supported in production builds of React.")}return tt.Children={map:ut,forEach:function(x,V,de){ut(x,function(){V.apply(this,arguments)},de)},count:function(x){var V=0;return ut(x,function(){V++}),V},toArray:function(x){return ut(x,function(V){return V})||[]},only:function(x){if(!qe(x))throw Error("React.Children.only expected to receive a single React element child.");return x}},tt.Component=z,tt.Fragment=i,tt.Profiler=u,tt.PureComponent=_,tt.StrictMode=l,tt.Suspense=w,tt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=q,tt.act=N,tt.cloneElement=function(x,V,de){if(x==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+x+".");var ue=ee({},x.props),je=x.key,Me=x.ref,ae=x._owner;if(V!=null){if(V.ref!==void 0&&(Me=V.ref,ae=fe.current),V.key!==void 0&&(je=""+V.key),x.type&&x.type.defaultProps)var he=x.type.defaultProps;for(We in V)W.call(V,We)&&!Z.hasOwnProperty(We)&&(ue[We]=V[We]===void 0&&he!==void 0?he[We]:V[We])}var We=arguments.length-2;if(We===1)ue.children=de;else if(1<We){he=Array(We);for(var Be=0;Be<We;Be++)he[Be]=arguments[Be+2];ue.children=he}return{$$typeof:e,type:x.type,key:je,ref:Me,props:ue,_owner:ae}},tt.createContext=function(x){return x={$$typeof:m,_currentValue:x,_currentValue2:x,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},x.Provider={$$typeof:f,_context:x},x.Consumer=x},tt.createElement=be,tt.createFactory=function(x){var V=be.bind(null,x);return V.type=x,V},tt.createRef=function(){return{current:null}},tt.forwardRef=function(x){return{$$typeof:v,render:x}},tt.isValidElement=qe,tt.lazy=function(x){return{$$typeof:L,_payload:{_status:-1,_result:x},_init:F}},tt.memo=function(x,V){return{$$typeof:G,type:x,compare:V===void 0?null:V}},tt.startTransition=function(x){var V=M.transition;M.transition={};try{x()}finally{M.transition=V}},tt.unstable_act=N,tt.useCallback=function(x,V){return Te.current.useCallback(x,V)},tt.useContext=function(x){return Te.current.useContext(x)},tt.useDebugValue=function(){},tt.useDeferredValue=function(x){return Te.current.useDeferredValue(x)},tt.useEffect=function(x,V){return Te.current.useEffect(x,V)},tt.useId=function(){return Te.current.useId()},tt.useImperativeHandle=function(x,V,de){return Te.current.useImperativeHandle(x,V,de)},tt.useInsertionEffect=function(x,V){return Te.current.useInsertionEffect(x,V)},tt.useLayoutEffect=function(x,V){return Te.current.useLayoutEffect(x,V)},tt.useMemo=function(x,V){return Te.current.useMemo(x,V)},tt.useReducer=function(x,V,de){return Te.current.useReducer(x,V,de)},tt.useRef=function(x){return Te.current.useRef(x)},tt.useState=function(x){return Te.current.useState(x)},tt.useSyncExternalStore=function(x,V,de){return Te.current.useSyncExternalStore(x,V,de)},tt.useTransition=function(){return Te.current.useTransition()},tt.version="18.3.1",tt}var Th;function _p(){return Th||(Th=1,Su.exports=Ux()),Su.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ph;function Wx(){if(Ph)return ja;Ph=1;var e=_p(),o=Symbol.for("react.element"),i=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,u=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,f={key:!0,ref:!0,__self:!0,__source:!0};function m(v,w,G){var L,D={},X=null,ye=null;G!==void 0&&(X=""+G),w.key!==void 0&&(X=""+w.key),w.ref!==void 0&&(ye=w.ref);for(L in w)l.call(w,L)&&!f.hasOwnProperty(L)&&(D[L]=w[L]);if(v&&v.defaultProps)for(L in w=v.defaultProps,w)D[L]===void 0&&(D[L]=w[L]);return{$$typeof:o,type:v,key:X,ref:ye,props:D,_owner:u.current}}return ja.Fragment=i,ja.jsx=m,ja.jsxs=m,ja}var Mh;function Vx(){return Mh||(Mh=1,wu.exports=Wx()),wu.exports}var r=Vx(),y=_p();const ln=Hx(y);var cc={},ju={exports:{}},Yn={},Nu={exports:{}},ku={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lh;function Gx(){return Lh||(Lh=1,(function(e){function o(M,q){var N=M.length;M.push(q);e:for(;0<N;){var x=N-1>>>1,V=M[x];if(0<u(V,q))M[x]=q,M[N]=V,N=x;else break e}}function i(M){return M.length===0?null:M[0]}function l(M){if(M.length===0)return null;var q=M[0],N=M.pop();if(N!==q){M[0]=N;e:for(var x=0,V=M.length,de=V>>>1;x<de;){var ue=2*(x+1)-1,je=M[ue],Me=ue+1,ae=M[Me];if(0>u(je,N))Me<V&&0>u(ae,je)?(M[x]=ae,M[Me]=N,x=Me):(M[x]=je,M[ue]=N,x=ue);else if(Me<V&&0>u(ae,N))M[x]=ae,M[Me]=N,x=Me;else break e}}return q}function u(M,q){var N=M.sortIndex-q.sortIndex;return N!==0?N:M.id-q.id}if(typeof performance=="object"&&typeof performance.now=="function"){var f=performance;e.unstable_now=function(){return f.now()}}else{var m=Date,v=m.now();e.unstable_now=function(){return m.now()-v}}var w=[],G=[],L=1,D=null,X=3,ye=!1,ee=!1,J=!1,z=typeof setTimeout=="function"?setTimeout:null,Q=typeof clearTimeout=="function"?clearTimeout:null,_=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function R(M){for(var q=i(G);q!==null;){if(q.callback===null)l(G);else if(q.startTime<=M)l(G),q.sortIndex=q.expirationTime,o(w,q);else break;q=i(G)}}function U(M){if(J=!1,R(M),!ee)if(i(w)!==null)ee=!0,F(W);else{var q=i(G);q!==null&&Te(U,q.startTime-M)}}function W(M,q){ee=!1,J&&(J=!1,Q(be),be=-1),ye=!0;var N=X;try{for(R(q),D=i(w);D!==null&&(!(D.expirationTime>q)||M&&!we());){var x=D.callback;if(typeof x=="function"){D.callback=null,X=D.priorityLevel;var V=x(D.expirationTime<=q);q=e.unstable_now(),typeof V=="function"?D.callback=V:D===i(w)&&l(w),R(q)}else l(w);D=i(w)}if(D!==null)var de=!0;else{var ue=i(G);ue!==null&&Te(U,ue.startTime-q),de=!1}return de}finally{D=null,X=N,ye=!1}}var fe=!1,Z=null,be=-1,P=5,qe=-1;function we(){return!(e.unstable_now()-qe<P)}function Oe(){if(Z!==null){var M=e.unstable_now();qe=M;var q=!0;try{q=Z(!0,M)}finally{q?ie():(fe=!1,Z=null)}}else fe=!1}var ie;if(typeof _=="function")ie=function(){_(Oe)};else if(typeof MessageChannel<"u"){var Fe=new MessageChannel,ut=Fe.port2;Fe.port1.onmessage=Oe,ie=function(){ut.postMessage(null)}}else ie=function(){z(Oe,0)};function F(M){Z=M,fe||(fe=!0,ie())}function Te(M,q){be=z(function(){M(e.unstable_now())},q)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(M){M.callback=null},e.unstable_continueExecution=function(){ee||ye||(ee=!0,F(W))},e.unstable_forceFrameRate=function(M){0>M||125<M?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<M?Math.floor(1e3/M):5},e.unstable_getCurrentPriorityLevel=function(){return X},e.unstable_getFirstCallbackNode=function(){return i(w)},e.unstable_next=function(M){switch(X){case 1:case 2:case 3:var q=3;break;default:q=X}var N=X;X=q;try{return M()}finally{X=N}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(M,q){switch(M){case 1:case 2:case 3:case 4:case 5:break;default:M=3}var N=X;X=M;try{return q()}finally{X=N}},e.unstable_scheduleCallback=function(M,q,N){var x=e.unstable_now();switch(typeof N=="object"&&N!==null?(N=N.delay,N=typeof N=="number"&&0<N?x+N:x):N=x,M){case 1:var V=-1;break;case 2:V=250;break;case 5:V=1073741823;break;case 4:V=1e4;break;default:V=5e3}return V=N+V,M={id:L++,callback:q,priorityLevel:M,startTime:N,expirationTime:V,sortIndex:-1},N>x?(M.sortIndex=N,o(G,M),i(w)===null&&M===i(G)&&(J?(Q(be),be=-1):J=!0,Te(U,N-x))):(M.sortIndex=V,o(w,M),ee||ye||(ee=!0,F(W))),M},e.unstable_shouldYield=we,e.unstable_wrapCallback=function(M){var q=X;return function(){var N=X;X=q;try{return M.apply(this,arguments)}finally{X=N}}}})(ku)),ku}var zh;function qx(){return zh||(zh=1,Nu.exports=Gx()),Nu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Oh;function Kx(){if(Oh)return Yn;Oh=1;var e=_p(),o=qx();function i(t){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+t,s=1;s<arguments.length;s++)n+="&args[]="+encodeURIComponent(arguments[s]);return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var l=new Set,u={};function f(t,n){m(t,n),m(t+"Capture",n)}function m(t,n){for(u[t]=n,t=0;t<n.length;t++)l.add(n[t])}var v=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),w=Object.prototype.hasOwnProperty,G=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,L={},D={};function X(t){return w.call(D,t)?!0:w.call(L,t)?!1:G.test(t)?D[t]=!0:(L[t]=!0,!1)}function ye(t,n,s,a){if(s!==null&&s.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return a?!1:s!==null?!s.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function ee(t,n,s,a){if(n===null||typeof n>"u"||ye(t,n,s,a))return!0;if(a)return!1;if(s!==null)switch(s.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function J(t,n,s,a,c,d,h){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=a,this.attributeNamespace=c,this.mustUseProperty=s,this.propertyName=t,this.type=n,this.sanitizeURL=d,this.removeEmptyString=h}var z={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){z[t]=new J(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var n=t[0];z[n]=new J(n,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){z[t]=new J(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){z[t]=new J(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){z[t]=new J(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){z[t]=new J(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){z[t]=new J(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){z[t]=new J(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){z[t]=new J(t,5,!1,t.toLowerCase(),null,!1,!1)});var Q=/[\-:]([a-z])/g;function _(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var n=t.replace(Q,_);z[n]=new J(n,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var n=t.replace(Q,_);z[n]=new J(n,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var n=t.replace(Q,_);z[n]=new J(n,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){z[t]=new J(t,1,!1,t.toLowerCase(),null,!1,!1)}),z.xlinkHref=new J("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){z[t]=new J(t,1,!1,t.toLowerCase(),null,!0,!0)});function R(t,n,s,a){var c=z.hasOwnProperty(n)?z[n]:null;(c!==null?c.type!==0:a||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(ee(n,s,c,a)&&(s=null),a||c===null?X(n)&&(s===null?t.removeAttribute(n):t.setAttribute(n,""+s)):c.mustUseProperty?t[c.propertyName]=s===null?c.type===3?!1:"":s:(n=c.attributeName,a=c.attributeNamespace,s===null?t.removeAttribute(n):(c=c.type,s=c===3||c===4&&s===!0?"":""+s,a?t.setAttributeNS(a,n,s):t.setAttribute(n,s))))}var U=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,W=Symbol.for("react.element"),fe=Symbol.for("react.portal"),Z=Symbol.for("react.fragment"),be=Symbol.for("react.strict_mode"),P=Symbol.for("react.profiler"),qe=Symbol.for("react.provider"),we=Symbol.for("react.context"),Oe=Symbol.for("react.forward_ref"),ie=Symbol.for("react.suspense"),Fe=Symbol.for("react.suspense_list"),ut=Symbol.for("react.memo"),F=Symbol.for("react.lazy"),Te=Symbol.for("react.offscreen"),M=Symbol.iterator;function q(t){return t===null||typeof t!="object"?null:(t=M&&t[M]||t["@@iterator"],typeof t=="function"?t:null)}var N=Object.assign,x;function V(t){if(x===void 0)try{throw Error()}catch(s){var n=s.stack.trim().match(/\n( *(at )?)/);x=n&&n[1]||""}return`
`+x+t}var de=!1;function ue(t,n){if(!t||de)return"";de=!0;var s=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(B){var a=B}Reflect.construct(t,[],n)}else{try{n.call()}catch(B){a=B}t.call(n.prototype)}else{try{throw Error()}catch(B){a=B}t()}}catch(B){if(B&&a&&typeof B.stack=="string"){for(var c=B.stack.split(`
`),d=a.stack.split(`
`),h=c.length-1,b=d.length-1;1<=h&&0<=b&&c[h]!==d[b];)b--;for(;1<=h&&0<=b;h--,b--)if(c[h]!==d[b]){if(h!==1||b!==1)do if(h--,b--,0>b||c[h]!==d[b]){var C=`
`+c[h].replace(" at new "," at ");return t.displayName&&C.includes("<anonymous>")&&(C=C.replace("<anonymous>",t.displayName)),C}while(1<=h&&0<=b);break}}}finally{de=!1,Error.prepareStackTrace=s}return(t=t?t.displayName||t.name:"")?V(t):""}function je(t){switch(t.tag){case 5:return V(t.type);case 16:return V("Lazy");case 13:return V("Suspense");case 19:return V("SuspenseList");case 0:case 2:case 15:return t=ue(t.type,!1),t;case 11:return t=ue(t.type.render,!1),t;case 1:return t=ue(t.type,!0),t;default:return""}}function Me(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Z:return"Fragment";case fe:return"Portal";case P:return"Profiler";case be:return"StrictMode";case ie:return"Suspense";case Fe:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case we:return(t.displayName||"Context")+".Consumer";case qe:return(t._context.displayName||"Context")+".Provider";case Oe:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ut:return n=t.displayName||null,n!==null?n:Me(t.type)||"Memo";case F:n=t._payload,t=t._init;try{return Me(t(n))}catch{}}return null}function ae(t){var n=t.type;switch(t.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=n.render,t=t.displayName||t.name||"",n.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Me(n);case 8:return n===be?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function he(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function We(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Be(t){var n=We(t)?"checked":"value",s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n),a=""+t[n];if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var c=s.get,d=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(h){a=""+h,d.call(this,h)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(h){a=""+h},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Rt(t){t._valueTracker||(t._valueTracker=Be(t))}function vt(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var s=n.getValue(),a="";return t&&(a=We(t)?t.checked?"true":"false":t.value),t=a,t!==s?(n.setValue(t),!0):!1}function Jt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Qe(t,n){var s=n.checked;return N({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:s??t._wrapperState.initialChecked})}function Ye(t,n){var s=n.defaultValue==null?"":n.defaultValue,a=n.checked!=null?n.checked:n.defaultChecked;s=he(n.value!=null?n.value:s),t._wrapperState={initialChecked:a,initialValue:s,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function Ze(t,n){n=n.checked,n!=null&&R(t,"checked",n,!1)}function Ve(t,n){Ze(t,n);var s=he(n.value),a=n.type;if(s!=null)a==="number"?(s===0&&t.value===""||t.value!=s)&&(t.value=""+s):t.value!==""+s&&(t.value=""+s);else if(a==="submit"||a==="reset"){t.removeAttribute("value");return}n.hasOwnProperty("value")?Sn(t,n.type,s):n.hasOwnProperty("defaultValue")&&Sn(t,n.type,he(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(t.defaultChecked=!!n.defaultChecked)}function Zt(t,n,s){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var a=n.type;if(!(a!=="submit"&&a!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+t._wrapperState.initialValue,s||n===t.value||(t.value=n),t.defaultValue=n}s=t.name,s!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,s!==""&&(t.name=s)}function Sn(t,n,s){(n!=="number"||Jt(t.ownerDocument)!==t)&&(s==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+s&&(t.defaultValue=""+s))}var yt=Array.isArray;function jt(t,n,s,a){if(t=t.options,n){n={};for(var c=0;c<s.length;c++)n["$"+s[c]]=!0;for(s=0;s<t.length;s++)c=n.hasOwnProperty("$"+t[s].value),t[s].selected!==c&&(t[s].selected=c),c&&a&&(t[s].defaultSelected=!0)}else{for(s=""+he(s),n=null,c=0;c<t.length;c++){if(t[c].value===s){t[c].selected=!0,a&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function gn(t,n){if(n.dangerouslySetInnerHTML!=null)throw Error(i(91));return N({},n,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function rt(t,n){var s=n.value;if(s==null){if(s=n.children,n=n.defaultValue,s!=null){if(n!=null)throw Error(i(92));if(yt(s)){if(1<s.length)throw Error(i(93));s=s[0]}n=s}n==null&&(n=""),s=n}t._wrapperState={initialValue:he(s)}}function jn(t,n){var s=he(n.value),a=he(n.defaultValue);s!=null&&(s=""+s,s!==t.value&&(t.value=s),n.defaultValue==null&&t.defaultValue!==s&&(t.defaultValue=s)),a!=null&&(t.defaultValue=""+a)}function nt(t){var n=t.textContent;n===t._wrapperState.initialValue&&n!==""&&n!==null&&(t.value=n)}function Nt(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function bt(t,n){return t==null||t==="http://www.w3.org/1999/xhtml"?Nt(n):t==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var I,Pe=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,s,a,c){MSApp.execUnsafeLocalFunction(function(){return t(n,s,a,c)})}:t})(function(t,n){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=n;else{for(I=I||document.createElement("div"),I.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=I.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;n.firstChild;)t.appendChild(n.firstChild)}});function De(t,n){if(n){var s=t.firstChild;if(s&&s===t.lastChild&&s.nodeType===3){s.nodeValue=n;return}}t.textContent=n}var at={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Wt=["Webkit","ms","Moz","O"];Object.keys(at).forEach(function(t){Wt.forEach(function(n){n=n+t.charAt(0).toUpperCase()+t.substring(1),at[n]=at[t]})});function It(t,n,s){return n==null||typeof n=="boolean"||n===""?"":s||typeof n!="number"||n===0||at.hasOwnProperty(t)&&at[t]?(""+n).trim():n+"px"}function At(t,n){t=t.style;for(var s in n)if(n.hasOwnProperty(s)){var a=s.indexOf("--")===0,c=It(s,n[s],a);s==="float"&&(s="cssFloat"),a?t.setProperty(s,c):t[s]=c}}var mt=N({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function kt(t,n){if(n){if(mt[t]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(i(137,t));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(i(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(i(61))}if(n.style!=null&&typeof n.style!="object")throw Error(i(62))}}function cn(t,n){if(t.indexOf("-")===-1)return typeof n.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var en=null;function He(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var K=null,Ge=null,wt=null;function Ys(t){if(t=la(t)){if(typeof K!="function")throw Error(i(280));var n=t.stateNode;n&&(n=Nl(n),K(t.stateNode,t.type,n))}}function rr(t){Ge?wt?wt.push(t):wt=[t]:Ge=t}function oo(){if(Ge){var t=Ge,n=wt;if(wt=Ge=null,Ys(t),n)for(t=0;t<n.length;t++)Ys(n[t])}}function br(t,n){return t(n)}function so(){}var Lr=!1;function vr(t,n,s){if(Lr)return t(n,s);Lr=!0;try{return br(t,n,s)}finally{Lr=!1,(Ge!==null||wt!==null)&&(so(),oo())}}function zr(t,n){var s=t.stateNode;if(s===null)return null;var a=Nl(s);if(a===null)return null;s=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break e;default:t=!1}if(t)return null;if(s&&typeof s!="function")throw Error(i(231,n,typeof s));return s}var io=!1;if(v)try{var or={};Object.defineProperty(or,"passive",{get:function(){io=!0}}),window.addEventListener("test",or,or),window.removeEventListener("test",or,or)}catch{io=!1}function Tt(t,n,s,a,c,d,h,b,C){var B=Array.prototype.slice.call(arguments,3);try{n.apply(s,B)}catch(ne){this.onError(ne)}}var Pt=!1,Qn=null,Or=!1,Xn=null,Rn={onError:function(t){Pt=!0,Qn=t}};function Jn(t,n,s,a,c,d,h,b,C){Pt=!1,Qn=null,Tt.apply(Rn,arguments)}function Fr(t,n,s,a,c,d,h,b,C){if(Jn.apply(this,arguments),Pt){if(Pt){var B=Qn;Pt=!1,Qn=null}else throw Error(i(198));Or||(Or=!0,Xn=B)}}function st(t){var n=t,s=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(s=n.return),t=n.return;while(t)}return n.tag===3?s:null}function wr(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function Y(t){if(st(t)!==t)throw Error(i(188))}function Qs(t){var n=t.alternate;if(!n){if(n=st(t),n===null)throw Error(i(188));return n!==t?null:t}for(var s=t,a=n;;){var c=s.return;if(c===null)break;var d=c.alternate;if(d===null){if(a=c.return,a!==null){s=a;continue}break}if(c.child===d.child){for(d=c.child;d;){if(d===s)return Y(c),t;if(d===a)return Y(c),n;d=d.sibling}throw Error(i(188))}if(s.return!==a.return)s=c,a=d;else{for(var h=!1,b=c.child;b;){if(b===s){h=!0,s=c,a=d;break}if(b===a){h=!0,a=c,s=d;break}b=b.sibling}if(!h){for(b=d.child;b;){if(b===s){h=!0,s=d,a=c;break}if(b===a){h=!0,a=d,s=c;break}b=b.sibling}if(!h)throw Error(i(189))}}if(s.alternate!==a)throw Error(i(190))}if(s.tag!==3)throw Error(i(188));return s.stateNode.current===s?t:n}function ao(t){return t=Qs(t),t!==null?Mo(t):null}function Mo(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var n=Mo(t);if(n!==null)return n;t=t.sibling}return null}var xs=o.unstable_scheduleCallback,dn=o.unstable_cancelCallback,lo=o.unstable_shouldYield,Dr=o.unstable_requestPaint,ft=o.unstable_now,Zn=o.unstable_getCurrentPriorityLevel,co=o.unstable_ImmediatePriority,Sr=o.unstable_UserBlockingPriority,Br=o.unstable_NormalPriority,In=o.unstable_LowPriority,Lo=o.unstable_IdlePriority,Hr=null,xn=null;function ys(t){if(xn&&typeof xn.onCommitFiberRoot=="function")try{xn.onCommitFiberRoot(Hr,t,void 0,(t.current.flags&128)===128)}catch{}}var qt=Math.clz32?Math.clz32:Oo,ht=Math.log,zo=Math.LN2;function Oo(t){return t>>>=0,t===0?32:31-(ht(t)/zo|0)|0}var jr=64,uo=4194304;function An(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Fo(t,n){var s=t.pendingLanes;if(s===0)return 0;var a=0,c=t.suspendedLanes,d=t.pingedLanes,h=s&268435455;if(h!==0){var b=h&~c;b!==0?a=An(b):(d&=h,d!==0&&(a=An(d)))}else h=s&~c,h!==0?a=An(h):d!==0&&(a=An(d));if(a===0)return 0;if(n!==0&&n!==a&&(n&c)===0&&(c=a&-a,d=n&-n,c>=d||c===16&&(d&4194240)!==0))return n;if((a&4)!==0&&(a|=s&16),n=t.entangledLanes,n!==0)for(t=t.entanglements,n&=a;0<n;)s=31-qt(n),c=1<<s,a|=t[s],n&=~c;return a}function sr(t,n){switch(t){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function zi(t,n){for(var s=t.suspendedLanes,a=t.pingedLanes,c=t.expirationTimes,d=t.pendingLanes;0<d;){var h=31-qt(d),b=1<<h,C=c[h];C===-1?((b&s)===0||(b&a)!==0)&&(c[h]=sr(b,n)):C<=n&&(t.expiredLanes|=b),d&=~b}}function Ur(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Nr(){var t=jr;return jr<<=1,(jr&4194240)===0&&(jr=64),t}function Wr(t){for(var n=[],s=0;31>s;s++)n.push(t);return n}function tn(t,n,s){t.pendingLanes|=n,n!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,n=31-qt(n),t[n]=s}function bs(t,n){var s=t.pendingLanes&~n;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=n,t.mutableReadLanes&=n,t.entangledLanes&=n,n=t.entanglements;var a=t.eventTimes;for(t=t.expirationTimes;0<s;){var c=31-qt(s),d=1<<c;n[c]=0,a[c]=-1,t[c]=-1,s&=~d}}function Vr(t,n){var s=t.entangledLanes|=n;for(t=t.entanglements;s;){var a=31-qt(s),c=1<<a;c&n|t[a]&n&&(t[a]|=n),s&=~c}}var et=0;function Gr(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var On,Do,vs,ws,po,Bo=!1,nn=[],Fn=null,un=null,Nn=null,k=new Map,H=new Map,re=[],Ae="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ke(t,n){switch(t){case"focusin":case"focusout":Fn=null;break;case"dragenter":case"dragleave":un=null;break;case"mouseover":case"mouseout":Nn=null;break;case"pointerover":case"pointerout":k.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":H.delete(n.pointerId)}}function $e(t,n,s,a,c,d){return t===null||t.nativeEvent!==d?(t={blockedOn:n,domEventName:s,eventSystemFlags:a,nativeEvent:d,targetContainers:[c]},n!==null&&(n=la(n),n!==null&&Do(n)),t):(t.eventSystemFlags|=a,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function me(t,n,s,a,c){switch(n){case"focusin":return Fn=$e(Fn,t,n,s,a,c),!0;case"dragenter":return un=$e(un,t,n,s,a,c),!0;case"mouseover":return Nn=$e(Nn,t,n,s,a,c),!0;case"pointerover":var d=c.pointerId;return k.set(d,$e(k.get(d)||null,t,n,s,a,c)),!0;case"gotpointercapture":return d=c.pointerId,H.set(d,$e(H.get(d)||null,t,n,s,a,c)),!0}return!1}function Xe(t){var n=$s(t.target);if(n!==null){var s=st(n);if(s!==null){if(n=s.tag,n===13){if(n=wr(s),n!==null){t.blockedOn=n,po(t.priority,function(){vs(s)});return}}else if(n===3&&s.stateNode.current.memoizedState.isDehydrated){t.blockedOn=s.tag===3?s.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Mt(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var s=gt(t.domEventName,t.eventSystemFlags,n[0],t.nativeEvent);if(s===null){s=t.nativeEvent;var a=new s.constructor(s.type,s);en=a,s.target.dispatchEvent(a),en=null}else return n=la(s),n!==null&&Do(n),t.blockedOn=s,!1;n.shift()}return!0}function Ne(t,n,s){Mt(t)&&s.delete(n)}function Ot(){Bo=!1,Fn!==null&&Mt(Fn)&&(Fn=null),un!==null&&Mt(un)&&(un=null),Nn!==null&&Mt(Nn)&&(Nn=null),k.forEach(Ne),H.forEach(Ne)}function lt(t,n){t.blockedOn===n&&(t.blockedOn=null,Bo||(Bo=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Ot)))}function _t(t){function n(c){return lt(c,t)}if(0<nn.length){lt(nn[0],t);for(var s=1;s<nn.length;s++){var a=nn[s];a.blockedOn===t&&(a.blockedOn=null)}}for(Fn!==null&&lt(Fn,t),un!==null&&lt(un,t),Nn!==null&&lt(Nn,t),k.forEach(n),H.forEach(n),s=0;s<re.length;s++)a=re[s],a.blockedOn===t&&(a.blockedOn=null);for(;0<re.length&&(s=re[0],s.blockedOn===null);)Xe(s),s.blockedOn===null&&re.shift()}var ve=U.ReactCurrentBatchConfig,Tn=!0;function Ho(t,n,s,a){var c=et,d=ve.transition;ve.transition=null;try{et=1,ir(t,n,s,a)}finally{et=c,ve.transition=d}}function fo(t,n,s,a){var c=et,d=ve.transition;ve.transition=null;try{et=4,ir(t,n,s,a)}finally{et=c,ve.transition=d}}function ir(t,n,s,a){if(Tn){var c=gt(t,n,s,a);if(c===null)ud(t,n,a,it,s),Ke(t,a);else if(me(c,t,n,s,a))a.stopPropagation();else if(Ke(t,a),n&4&&-1<Ae.indexOf(t)){for(;c!==null;){var d=la(c);if(d!==null&&On(d),d=gt(t,n,s,a),d===null&&ud(t,n,a,it,s),d===c)break;c=d}c!==null&&a.stopPropagation()}else ud(t,n,a,null,s)}}var it=null;function gt(t,n,s,a){if(it=null,t=He(a),t=$s(t),t!==null)if(n=st(t),n===null)t=null;else if(s=n.tag,s===13){if(t=wr(n),t!==null)return t;t=null}else if(s===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null);return it=t,null}function Vt(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Zn()){case co:return 1;case Sr:return 4;case Br:case In:return 16;case Lo:return 536870912;default:return 16}default:return 16}}var Dn=null,qr=null,Bn=null;function Ss(){if(Bn)return Bn;var t,n=qr,s=n.length,a,c="value"in Dn?Dn.value:Dn.textContent,d=c.length;for(t=0;t<s&&n[t]===c[t];t++);var h=s-t;for(a=1;a<=h&&n[s-a]===c[d-a];a++);return Bn=c.slice(t,1<a?1-a:void 0)}function yn(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Xs(){return!0}function Hn(){return!1}function Kt(t){function n(s,a,c,d,h){this._reactName=s,this._targetInst=c,this.type=a,this.nativeEvent=d,this.target=h,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(s=t[b],this[b]=s?s(d):d[b]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?Xs:Hn,this.isPropagationStopped=Hn,this}return N(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var s=this.nativeEvent;s&&(s.preventDefault?s.preventDefault():typeof s.returnValue!="unknown"&&(s.returnValue=!1),this.isDefaultPrevented=Xs)},stopPropagation:function(){var s=this.nativeEvent;s&&(s.stopPropagation?s.stopPropagation():typeof s.cancelBubble!="unknown"&&(s.cancelBubble=!0),this.isPropagationStopped=Xs)},persist:function(){},isPersistent:Xs}),n}var bn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ho=Kt(bn),mo=N({},bn,{view:0,detail:0}),td=Kt(mo),go,xt,xo,Js=N({},mo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Hi,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==xo&&(xo&&t.type==="mousemove"?(go=t.screenX-xo.screenX,xt=t.screenY-xo.screenY):xt=go=0,xo=t),go)},movementY:function(t){return"movementY"in t?t.movementY:xt}}),Oi=Kt(Js),Ja=N({},Js,{dataTransfer:0}),Za=Kt(Ja),el=N({},mo,{relatedTarget:0}),Fi=Kt(el),tl=N({},bn,{animationName:0,elapsedTime:0,pseudoElement:0}),nl=Kt(tl),Di=N({},bn,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),rl=Kt(Di),Kr=N({},bn,{data:0}),Yr=Kt(Kr),Bi={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ol={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},nd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function rd(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=nd[t])?!!n[t]:!1}function Hi(){return rd}var od=N({},mo,{key:function(t){if(t.key){var n=Bi[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=yn(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?ol[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Hi,charCode:function(t){return t.type==="keypress"?yn(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?yn(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Zs=Kt(od),js=N({},Js,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),yo=Kt(js),Uo=N({},mo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Hi}),Ns=Kt(Uo),ks=N({},bn,{propertyName:0,elapsedTime:0,pseudoElement:0}),sd=Kt(ks),ar=N({},Js,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),sl=Kt(ar),Ui=[9,13,27,32],Wi=v&&"CompositionEvent"in window,_s=null;v&&"documentMode"in document&&(_s=document.documentMode);var il=v&&"TextEvent"in window&&!_s,Vi=v&&(!Wi||_s&&8<_s&&11>=_s),Gi=" ",al=!1;function qi(t,n){switch(t){case"keyup":return Ui.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ll(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Wo=!1;function id(t,n){switch(t){case"compositionend":return ll(n);case"keypress":return n.which!==32?null:(al=!0,Gi);case"textInput":return t=n.data,t===Gi&&al?null:t;default:return null}}function ad(t,n){if(Wo)return t==="compositionend"||!Wi&&qi(t,n)?(t=Ss(),Bn=qr=Dn=null,Wo=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Vi&&n.locale!=="ko"?null:n.data;default:return null}}var cl={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ki(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!cl[t.type]:n==="textarea"}function Yi(t,n,s,a){rr(a),n=wl(n,"onChange"),0<n.length&&(s=new ho("onChange","change",null,s,a),t.push({event:s,listeners:n}))}var Vo=null,Go=null;function dl(t){Gp(t,0)}function Es(t){var n=si(t);if(vt(n))return t}function ul(t,n){if(t==="change")return n}var Qi=!1;if(v){var ei;if(v){var ti="oninput"in document;if(!ti){var Xi=document.createElement("div");Xi.setAttribute("oninput","return;"),ti=typeof Xi.oninput=="function"}ei=ti}else ei=!1;Qi=ei&&(!document.documentMode||9<document.documentMode)}function Ji(){Vo&&(Vo.detachEvent("onpropertychange",Zi),Go=Vo=null)}function Zi(t){if(t.propertyName==="value"&&Es(Go)){var n=[];Yi(n,Go,t,He(t)),vr(dl,n)}}function pl(t,n,s){t==="focusin"?(Ji(),Vo=n,Go=s,Vo.attachEvent("onpropertychange",Zi)):t==="focusout"&&Ji()}function fl(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Es(Go)}function hl(t,n){if(t==="click")return Es(n)}function ml(t,n){if(t==="input"||t==="change")return Es(n)}function gl(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Un=typeof Object.is=="function"?Object.is:gl;function qo(t,n){if(Un(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var s=Object.keys(t),a=Object.keys(n);if(s.length!==a.length)return!1;for(a=0;a<s.length;a++){var c=s[a];if(!w.call(n,c)||!Un(t[c],n[c]))return!1}return!0}function ea(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function ta(t,n){var s=ea(t);t=0;for(var a;s;){if(s.nodeType===3){if(a=t+s.textContent.length,t<=n&&a>=n)return{node:s,offset:n-t};t=a}e:{for(;s;){if(s.nextSibling){s=s.nextSibling;break e}s=s.parentNode}s=void 0}s=ea(s)}}function na(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?na(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function ra(){for(var t=window,n=Jt();n instanceof t.HTMLIFrameElement;){try{var s=typeof n.contentWindow.location.href=="string"}catch{s=!1}if(s)t=n.contentWindow;else break;n=Jt(t.document)}return n}function ni(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}function xl(t){var n=ra(),s=t.focusedElem,a=t.selectionRange;if(n!==s&&s&&s.ownerDocument&&na(s.ownerDocument.documentElement,s)){if(a!==null&&ni(s)){if(n=a.start,t=a.end,t===void 0&&(t=n),"selectionStart"in s)s.selectionStart=n,s.selectionEnd=Math.min(t,s.value.length);else if(t=(n=s.ownerDocument||document)&&n.defaultView||window,t.getSelection){t=t.getSelection();var c=s.textContent.length,d=Math.min(a.start,c);a=a.end===void 0?d:Math.min(a.end,c),!t.extend&&d>a&&(c=a,a=d,d=c),c=ta(s,d);var h=ta(s,a);c&&h&&(t.rangeCount!==1||t.anchorNode!==c.node||t.anchorOffset!==c.offset||t.focusNode!==h.node||t.focusOffset!==h.offset)&&(n=n.createRange(),n.setStart(c.node,c.offset),t.removeAllRanges(),d>a?(t.addRange(n),t.extend(h.node,h.offset)):(n.setEnd(h.node,h.offset),t.addRange(n)))}}for(n=[],t=s;t=t.parentNode;)t.nodeType===1&&n.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<n.length;s++)t=n[s],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var yl=v&&"documentMode"in document&&11>=document.documentMode,p=null,S=null,g=null,j=!1;function A(t,n,s){var a=s.window===s?s.document:s.nodeType===9?s:s.ownerDocument;j||p==null||p!==Jt(a)||(a=p,"selectionStart"in a&&ni(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),g&&qo(g,a)||(g=a,a=wl(S,"onSelect"),0<a.length&&(n=new ho("onSelect","select",null,n,s),t.push({event:n,listeners:a}),n.target=p)))}function ge(t,n){var s={};return s[t.toLowerCase()]=n.toLowerCase(),s["Webkit"+t]="webkit"+n,s["Moz"+t]="moz"+n,s}var xe={animationend:ge("Animation","AnimationEnd"),animationiteration:ge("Animation","AnimationIteration"),animationstart:ge("Animation","AnimationStart"),transitionend:ge("Transition","TransitionEnd")},rn={},Ft={};v&&(Ft=document.createElement("div").style,"AnimationEvent"in window||(delete xe.animationend.animation,delete xe.animationiteration.animation,delete xe.animationstart.animation),"TransitionEvent"in window||delete xe.transitionend.transition);function Lt(t){if(rn[t])return rn[t];if(!xe[t])return t;var n=xe[t],s;for(s in n)if(n.hasOwnProperty(s)&&s in Ft)return rn[t]=n[s];return t}var kr=Lt("animationend"),bo=Lt("animationiteration"),Ko=Lt("animationstart"),bl=Lt("transitionend"),vo=new Map,Cs="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function lr(t,n){vo.set(t,n),f(n,[t])}for(var ld=0;ld<Cs.length;ld++){var cd=Cs[ld],Yg=cd.toLowerCase(),Qg=cd[0].toUpperCase()+cd.slice(1);lr(Yg,"on"+Qg)}lr(kr,"onAnimationEnd"),lr(bo,"onAnimationIteration"),lr(Ko,"onAnimationStart"),lr("dblclick","onDoubleClick"),lr("focusin","onFocus"),lr("focusout","onBlur"),lr(bl,"onTransitionEnd"),m("onMouseEnter",["mouseout","mouseover"]),m("onMouseLeave",["mouseout","mouseover"]),m("onPointerEnter",["pointerout","pointerover"]),m("onPointerLeave",["pointerout","pointerover"]),f("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),f("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),f("onBeforeInput",["compositionend","keypress","textInput","paste"]),f("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var oa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Xg=new Set("cancel close invalid load scroll toggle".split(" ").concat(oa));function Vp(t,n,s){var a=t.type||"unknown-event";t.currentTarget=s,Fr(a,n,void 0,t),t.currentTarget=null}function Gp(t,n){n=(n&4)!==0;for(var s=0;s<t.length;s++){var a=t[s],c=a.event;a=a.listeners;e:{var d=void 0;if(n)for(var h=a.length-1;0<=h;h--){var b=a[h],C=b.instance,B=b.currentTarget;if(b=b.listener,C!==d&&c.isPropagationStopped())break e;Vp(c,b,B),d=C}else for(h=0;h<a.length;h++){if(b=a[h],C=b.instance,B=b.currentTarget,b=b.listener,C!==d&&c.isPropagationStopped())break e;Vp(c,b,B),d=C}}}if(Or)throw t=Xn,Or=!1,Xn=null,t}function Et(t,n){var s=n[xd];s===void 0&&(s=n[xd]=new Set);var a=t+"__bubble";s.has(a)||(qp(n,t,2,!1),s.add(a))}function dd(t,n,s){var a=0;n&&(a|=4),qp(s,t,a,n)}var vl="_reactListening"+Math.random().toString(36).slice(2);function sa(t){if(!t[vl]){t[vl]=!0,l.forEach(function(s){s!=="selectionchange"&&(Xg.has(s)||dd(s,!1,t),dd(s,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[vl]||(n[vl]=!0,dd("selectionchange",!1,n))}}function qp(t,n,s,a){switch(Vt(n)){case 1:var c=Ho;break;case 4:c=fo;break;default:c=ir}s=c.bind(null,n,s,t),c=void 0,!io||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),a?c!==void 0?t.addEventListener(n,s,{capture:!0,passive:c}):t.addEventListener(n,s,!0):c!==void 0?t.addEventListener(n,s,{passive:c}):t.addEventListener(n,s,!1)}function ud(t,n,s,a,c){var d=a;if((n&1)===0&&(n&2)===0&&a!==null)e:for(;;){if(a===null)return;var h=a.tag;if(h===3||h===4){var b=a.stateNode.containerInfo;if(b===c||b.nodeType===8&&b.parentNode===c)break;if(h===4)for(h=a.return;h!==null;){var C=h.tag;if((C===3||C===4)&&(C=h.stateNode.containerInfo,C===c||C.nodeType===8&&C.parentNode===c))return;h=h.return}for(;b!==null;){if(h=$s(b),h===null)return;if(C=h.tag,C===5||C===6){a=d=h;continue e}b=b.parentNode}}a=a.return}vr(function(){var B=d,ne=He(s),se=[];e:{var te=vo.get(t);if(te!==void 0){var Se=ho,Ee=t;switch(t){case"keypress":if(yn(s)===0)break e;case"keydown":case"keyup":Se=Zs;break;case"focusin":Ee="focus",Se=Fi;break;case"focusout":Ee="blur",Se=Fi;break;case"beforeblur":case"afterblur":Se=Fi;break;case"click":if(s.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Se=Oi;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Se=Za;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Se=Ns;break;case kr:case bo:case Ko:Se=nl;break;case bl:Se=sd;break;case"scroll":Se=td;break;case"wheel":Se=sl;break;case"copy":case"cut":case"paste":Se=rl;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Se=yo}var Ce=(n&4)!==0,Gt=!Ce&&t==="scroll",T=Ce?te!==null?te+"Capture":null:te;Ce=[];for(var $=B,O;$!==null;){O=$;var pe=O.stateNode;if(O.tag===5&&pe!==null&&(O=pe,T!==null&&(pe=zr($,T),pe!=null&&Ce.push(ia($,pe,O)))),Gt)break;$=$.return}0<Ce.length&&(te=new Se(te,Ee,null,s,ne),se.push({event:te,listeners:Ce}))}}if((n&7)===0){e:{if(te=t==="mouseover"||t==="pointerover",Se=t==="mouseout"||t==="pointerout",te&&s!==en&&(Ee=s.relatedTarget||s.fromElement)&&($s(Ee)||Ee[wo]))break e;if((Se||te)&&(te=ne.window===ne?ne:(te=ne.ownerDocument)?te.defaultView||te.parentWindow:window,Se?(Ee=s.relatedTarget||s.toElement,Se=B,Ee=Ee?$s(Ee):null,Ee!==null&&(Gt=st(Ee),Ee!==Gt||Ee.tag!==5&&Ee.tag!==6)&&(Ee=null)):(Se=null,Ee=B),Se!==Ee)){if(Ce=Oi,pe="onMouseLeave",T="onMouseEnter",$="mouse",(t==="pointerout"||t==="pointerover")&&(Ce=yo,pe="onPointerLeave",T="onPointerEnter",$="pointer"),Gt=Se==null?te:si(Se),O=Ee==null?te:si(Ee),te=new Ce(pe,$+"leave",Se,s,ne),te.target=Gt,te.relatedTarget=O,pe=null,$s(ne)===B&&(Ce=new Ce(T,$+"enter",Ee,s,ne),Ce.target=O,Ce.relatedTarget=Gt,pe=Ce),Gt=pe,Se&&Ee)t:{for(Ce=Se,T=Ee,$=0,O=Ce;O;O=ri(O))$++;for(O=0,pe=T;pe;pe=ri(pe))O++;for(;0<$-O;)Ce=ri(Ce),$--;for(;0<O-$;)T=ri(T),O--;for(;$--;){if(Ce===T||T!==null&&Ce===T.alternate)break t;Ce=ri(Ce),T=ri(T)}Ce=null}else Ce=null;Se!==null&&Kp(se,te,Se,Ce,!1),Ee!==null&&Gt!==null&&Kp(se,Gt,Ee,Ce,!0)}}e:{if(te=B?si(B):window,Se=te.nodeName&&te.nodeName.toLowerCase(),Se==="select"||Se==="input"&&te.type==="file")var Re=ul;else if(Ki(te))if(Qi)Re=ml;else{Re=fl;var Le=pl}else(Se=te.nodeName)&&Se.toLowerCase()==="input"&&(te.type==="checkbox"||te.type==="radio")&&(Re=hl);if(Re&&(Re=Re(t,B))){Yi(se,Re,s,ne);break e}Le&&Le(t,te,B),t==="focusout"&&(Le=te._wrapperState)&&Le.controlled&&te.type==="number"&&Sn(te,"number",te.value)}switch(Le=B?si(B):window,t){case"focusin":(Ki(Le)||Le.contentEditable==="true")&&(p=Le,S=B,g=null);break;case"focusout":g=S=p=null;break;case"mousedown":j=!0;break;case"contextmenu":case"mouseup":case"dragend":j=!1,A(se,s,ne);break;case"selectionchange":if(yl)break;case"keydown":case"keyup":A(se,s,ne)}var ze;if(Wi)e:{switch(t){case"compositionstart":var Ue="onCompositionStart";break e;case"compositionend":Ue="onCompositionEnd";break e;case"compositionupdate":Ue="onCompositionUpdate";break e}Ue=void 0}else Wo?qi(t,s)&&(Ue="onCompositionEnd"):t==="keydown"&&s.keyCode===229&&(Ue="onCompositionStart");Ue&&(Vi&&s.locale!=="ko"&&(Wo||Ue!=="onCompositionStart"?Ue==="onCompositionEnd"&&Wo&&(ze=Ss()):(Dn=ne,qr="value"in Dn?Dn.value:Dn.textContent,Wo=!0)),Le=wl(B,Ue),0<Le.length&&(Ue=new Yr(Ue,t,null,s,ne),se.push({event:Ue,listeners:Le}),ze?Ue.data=ze:(ze=ll(s),ze!==null&&(Ue.data=ze)))),(ze=il?id(t,s):ad(t,s))&&(B=wl(B,"onBeforeInput"),0<B.length&&(ne=new Yr("onBeforeInput","beforeinput",null,s,ne),se.push({event:ne,listeners:B}),ne.data=ze))}Gp(se,n)})}function ia(t,n,s){return{instance:t,listener:n,currentTarget:s}}function wl(t,n){for(var s=n+"Capture",a=[];t!==null;){var c=t,d=c.stateNode;c.tag===5&&d!==null&&(c=d,d=zr(t,s),d!=null&&a.unshift(ia(t,d,c)),d=zr(t,n),d!=null&&a.push(ia(t,d,c))),t=t.return}return a}function ri(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Kp(t,n,s,a,c){for(var d=n._reactName,h=[];s!==null&&s!==a;){var b=s,C=b.alternate,B=b.stateNode;if(C!==null&&C===a)break;b.tag===5&&B!==null&&(b=B,c?(C=zr(s,d),C!=null&&h.unshift(ia(s,C,b))):c||(C=zr(s,d),C!=null&&h.push(ia(s,C,b)))),s=s.return}h.length!==0&&t.push({event:n,listeners:h})}var Jg=/\r\n?/g,Zg=/\u0000|\uFFFD/g;function Yp(t){return(typeof t=="string"?t:""+t).replace(Jg,`
`).replace(Zg,"")}function Sl(t,n,s){if(n=Yp(n),Yp(t)!==n&&s)throw Error(i(425))}function jl(){}var pd=null,fd=null;function hd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var md=typeof setTimeout=="function"?setTimeout:void 0,ex=typeof clearTimeout=="function"?clearTimeout:void 0,Qp=typeof Promise=="function"?Promise:void 0,tx=typeof queueMicrotask=="function"?queueMicrotask:typeof Qp<"u"?function(t){return Qp.resolve(null).then(t).catch(nx)}:md;function nx(t){setTimeout(function(){throw t})}function gd(t,n){var s=n,a=0;do{var c=s.nextSibling;if(t.removeChild(s),c&&c.nodeType===8)if(s=c.data,s==="/$"){if(a===0){t.removeChild(c),_t(n);return}a--}else s!=="$"&&s!=="$?"&&s!=="$!"||a++;s=c}while(s);_t(n)}function Yo(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return t}function Xp(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var s=t.data;if(s==="$"||s==="$!"||s==="$?"){if(n===0)return t;n--}else s==="/$"&&n++}t=t.previousSibling}return null}var oi=Math.random().toString(36).slice(2),Qr="__reactFiber$"+oi,aa="__reactProps$"+oi,wo="__reactContainer$"+oi,xd="__reactEvents$"+oi,rx="__reactListeners$"+oi,ox="__reactHandles$"+oi;function $s(t){var n=t[Qr];if(n)return n;for(var s=t.parentNode;s;){if(n=s[wo]||s[Qr]){if(s=n.alternate,n.child!==null||s!==null&&s.child!==null)for(t=Xp(t);t!==null;){if(s=t[Qr])return s;t=Xp(t)}return n}t=s,s=t.parentNode}return null}function la(t){return t=t[Qr]||t[wo],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function si(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(i(33))}function Nl(t){return t[aa]||null}var yd=[],ii=-1;function Qo(t){return{current:t}}function Ct(t){0>ii||(t.current=yd[ii],yd[ii]=null,ii--)}function St(t,n){ii++,yd[ii]=t.current,t.current=n}var Xo={},kn=Qo(Xo),Wn=Qo(!1),Rs=Xo;function ai(t,n){var s=t.type.contextTypes;if(!s)return Xo;var a=t.stateNode;if(a&&a.__reactInternalMemoizedUnmaskedChildContext===n)return a.__reactInternalMemoizedMaskedChildContext;var c={},d;for(d in s)c[d]=n[d];return a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=n,t.__reactInternalMemoizedMaskedChildContext=c),c}function Vn(t){return t=t.childContextTypes,t!=null}function kl(){Ct(Wn),Ct(kn)}function Jp(t,n,s){if(kn.current!==Xo)throw Error(i(168));St(kn,n),St(Wn,s)}function Zp(t,n,s){var a=t.stateNode;if(n=n.childContextTypes,typeof a.getChildContext!="function")return s;a=a.getChildContext();for(var c in a)if(!(c in n))throw Error(i(108,ae(t)||"Unknown",c));return N({},s,a)}function _l(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Xo,Rs=kn.current,St(kn,t),St(Wn,Wn.current),!0}function ef(t,n,s){var a=t.stateNode;if(!a)throw Error(i(169));s?(t=Zp(t,n,Rs),a.__reactInternalMemoizedMergedChildContext=t,Ct(Wn),Ct(kn),St(kn,t)):Ct(Wn),St(Wn,s)}var So=null,El=!1,bd=!1;function tf(t){So===null?So=[t]:So.push(t)}function sx(t){El=!0,tf(t)}function Jo(){if(!bd&&So!==null){bd=!0;var t=0,n=et;try{var s=So;for(et=1;t<s.length;t++){var a=s[t];do a=a(!0);while(a!==null)}So=null,El=!1}catch(c){throw So!==null&&(So=So.slice(t+1)),xs(co,Jo),c}finally{et=n,bd=!1}}return null}var li=[],ci=0,Cl=null,$l=0,cr=[],dr=0,Is=null,jo=1,No="";function As(t,n){li[ci++]=$l,li[ci++]=Cl,Cl=t,$l=n}function nf(t,n,s){cr[dr++]=jo,cr[dr++]=No,cr[dr++]=Is,Is=t;var a=jo;t=No;var c=32-qt(a)-1;a&=~(1<<c),s+=1;var d=32-qt(n)+c;if(30<d){var h=c-c%5;d=(a&(1<<h)-1).toString(32),a>>=h,c-=h,jo=1<<32-qt(n)+c|s<<c|a,No=d+t}else jo=1<<d|s<<c|a,No=t}function vd(t){t.return!==null&&(As(t,1),nf(t,1,0))}function wd(t){for(;t===Cl;)Cl=li[--ci],li[ci]=null,$l=li[--ci],li[ci]=null;for(;t===Is;)Is=cr[--dr],cr[dr]=null,No=cr[--dr],cr[dr]=null,jo=cr[--dr],cr[dr]=null}var er=null,tr=null,zt=!1,_r=null;function rf(t,n){var s=hr(5,null,null,0);s.elementType="DELETED",s.stateNode=n,s.return=t,n=t.deletions,n===null?(t.deletions=[s],t.flags|=16):n.push(s)}function of(t,n){switch(t.tag){case 5:var s=t.type;return n=n.nodeType!==1||s.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(t.stateNode=n,er=t,tr=Yo(n.firstChild),!0):!1;case 6:return n=t.pendingProps===""||n.nodeType!==3?null:n,n!==null?(t.stateNode=n,er=t,tr=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(s=Is!==null?{id:jo,overflow:No}:null,t.memoizedState={dehydrated:n,treeContext:s,retryLane:1073741824},s=hr(18,null,null,0),s.stateNode=n,s.return=t,t.child=s,er=t,tr=null,!0):!1;default:return!1}}function Sd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function jd(t){if(zt){var n=tr;if(n){var s=n;if(!of(t,n)){if(Sd(t))throw Error(i(418));n=Yo(s.nextSibling);var a=er;n&&of(t,n)?rf(a,s):(t.flags=t.flags&-4097|2,zt=!1,er=t)}}else{if(Sd(t))throw Error(i(418));t.flags=t.flags&-4097|2,zt=!1,er=t}}}function sf(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;er=t}function Rl(t){if(t!==er)return!1;if(!zt)return sf(t),zt=!0,!1;var n;if((n=t.tag!==3)&&!(n=t.tag!==5)&&(n=t.type,n=n!=="head"&&n!=="body"&&!hd(t.type,t.memoizedProps)),n&&(n=tr)){if(Sd(t))throw af(),Error(i(418));for(;n;)rf(t,n),n=Yo(n.nextSibling)}if(sf(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(i(317));e:{for(t=t.nextSibling,n=0;t;){if(t.nodeType===8){var s=t.data;if(s==="/$"){if(n===0){tr=Yo(t.nextSibling);break e}n--}else s!=="$"&&s!=="$!"&&s!=="$?"||n++}t=t.nextSibling}tr=null}}else tr=er?Yo(t.stateNode.nextSibling):null;return!0}function af(){for(var t=tr;t;)t=Yo(t.nextSibling)}function di(){tr=er=null,zt=!1}function Nd(t){_r===null?_r=[t]:_r.push(t)}var ix=U.ReactCurrentBatchConfig;function ca(t,n,s){if(t=s.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(s._owner){if(s=s._owner,s){if(s.tag!==1)throw Error(i(309));var a=s.stateNode}if(!a)throw Error(i(147,t));var c=a,d=""+t;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===d?n.ref:(n=function(h){var b=c.refs;h===null?delete b[d]:b[d]=h},n._stringRef=d,n)}if(typeof t!="string")throw Error(i(284));if(!s._owner)throw Error(i(290,t))}return t}function Il(t,n){throw t=Object.prototype.toString.call(n),Error(i(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t))}function lf(t){var n=t._init;return n(t._payload)}function cf(t){function n(T,$){if(t){var O=T.deletions;O===null?(T.deletions=[$],T.flags|=16):O.push($)}}function s(T,$){if(!t)return null;for(;$!==null;)n(T,$),$=$.sibling;return null}function a(T,$){for(T=new Map;$!==null;)$.key!==null?T.set($.key,$):T.set($.index,$),$=$.sibling;return T}function c(T,$){return T=is(T,$),T.index=0,T.sibling=null,T}function d(T,$,O){return T.index=O,t?(O=T.alternate,O!==null?(O=O.index,O<$?(T.flags|=2,$):O):(T.flags|=2,$)):(T.flags|=1048576,$)}function h(T){return t&&T.alternate===null&&(T.flags|=2),T}function b(T,$,O,pe){return $===null||$.tag!==6?($=mu(O,T.mode,pe),$.return=T,$):($=c($,O),$.return=T,$)}function C(T,$,O,pe){var Re=O.type;return Re===Z?ne(T,$,O.props.children,pe,O.key):$!==null&&($.elementType===Re||typeof Re=="object"&&Re!==null&&Re.$$typeof===F&&lf(Re)===$.type)?(pe=c($,O.props),pe.ref=ca(T,$,O),pe.return=T,pe):(pe=tc(O.type,O.key,O.props,null,T.mode,pe),pe.ref=ca(T,$,O),pe.return=T,pe)}function B(T,$,O,pe){return $===null||$.tag!==4||$.stateNode.containerInfo!==O.containerInfo||$.stateNode.implementation!==O.implementation?($=gu(O,T.mode,pe),$.return=T,$):($=c($,O.children||[]),$.return=T,$)}function ne(T,$,O,pe,Re){return $===null||$.tag!==7?($=Ds(O,T.mode,pe,Re),$.return=T,$):($=c($,O),$.return=T,$)}function se(T,$,O){if(typeof $=="string"&&$!==""||typeof $=="number")return $=mu(""+$,T.mode,O),$.return=T,$;if(typeof $=="object"&&$!==null){switch($.$$typeof){case W:return O=tc($.type,$.key,$.props,null,T.mode,O),O.ref=ca(T,null,$),O.return=T,O;case fe:return $=gu($,T.mode,O),$.return=T,$;case F:var pe=$._init;return se(T,pe($._payload),O)}if(yt($)||q($))return $=Ds($,T.mode,O,null),$.return=T,$;Il(T,$)}return null}function te(T,$,O,pe){var Re=$!==null?$.key:null;if(typeof O=="string"&&O!==""||typeof O=="number")return Re!==null?null:b(T,$,""+O,pe);if(typeof O=="object"&&O!==null){switch(O.$$typeof){case W:return O.key===Re?C(T,$,O,pe):null;case fe:return O.key===Re?B(T,$,O,pe):null;case F:return Re=O._init,te(T,$,Re(O._payload),pe)}if(yt(O)||q(O))return Re!==null?null:ne(T,$,O,pe,null);Il(T,O)}return null}function Se(T,$,O,pe,Re){if(typeof pe=="string"&&pe!==""||typeof pe=="number")return T=T.get(O)||null,b($,T,""+pe,Re);if(typeof pe=="object"&&pe!==null){switch(pe.$$typeof){case W:return T=T.get(pe.key===null?O:pe.key)||null,C($,T,pe,Re);case fe:return T=T.get(pe.key===null?O:pe.key)||null,B($,T,pe,Re);case F:var Le=pe._init;return Se(T,$,O,Le(pe._payload),Re)}if(yt(pe)||q(pe))return T=T.get(O)||null,ne($,T,pe,Re,null);Il($,pe)}return null}function Ee(T,$,O,pe){for(var Re=null,Le=null,ze=$,Ue=$=0,hn=null;ze!==null&&Ue<O.length;Ue++){ze.index>Ue?(hn=ze,ze=null):hn=ze.sibling;var dt=te(T,ze,O[Ue],pe);if(dt===null){ze===null&&(ze=hn);break}t&&ze&&dt.alternate===null&&n(T,ze),$=d(dt,$,Ue),Le===null?Re=dt:Le.sibling=dt,Le=dt,ze=hn}if(Ue===O.length)return s(T,ze),zt&&As(T,Ue),Re;if(ze===null){for(;Ue<O.length;Ue++)ze=se(T,O[Ue],pe),ze!==null&&($=d(ze,$,Ue),Le===null?Re=ze:Le.sibling=ze,Le=ze);return zt&&As(T,Ue),Re}for(ze=a(T,ze);Ue<O.length;Ue++)hn=Se(ze,T,Ue,O[Ue],pe),hn!==null&&(t&&hn.alternate!==null&&ze.delete(hn.key===null?Ue:hn.key),$=d(hn,$,Ue),Le===null?Re=hn:Le.sibling=hn,Le=hn);return t&&ze.forEach(function(as){return n(T,as)}),zt&&As(T,Ue),Re}function Ce(T,$,O,pe){var Re=q(O);if(typeof Re!="function")throw Error(i(150));if(O=Re.call(O),O==null)throw Error(i(151));for(var Le=Re=null,ze=$,Ue=$=0,hn=null,dt=O.next();ze!==null&&!dt.done;Ue++,dt=O.next()){ze.index>Ue?(hn=ze,ze=null):hn=ze.sibling;var as=te(T,ze,dt.value,pe);if(as===null){ze===null&&(ze=hn);break}t&&ze&&as.alternate===null&&n(T,ze),$=d(as,$,Ue),Le===null?Re=as:Le.sibling=as,Le=as,ze=hn}if(dt.done)return s(T,ze),zt&&As(T,Ue),Re;if(ze===null){for(;!dt.done;Ue++,dt=O.next())dt=se(T,dt.value,pe),dt!==null&&($=d(dt,$,Ue),Le===null?Re=dt:Le.sibling=dt,Le=dt);return zt&&As(T,Ue),Re}for(ze=a(T,ze);!dt.done;Ue++,dt=O.next())dt=Se(ze,T,Ue,dt.value,pe),dt!==null&&(t&&dt.alternate!==null&&ze.delete(dt.key===null?Ue:dt.key),$=d(dt,$,Ue),Le===null?Re=dt:Le.sibling=dt,Le=dt);return t&&ze.forEach(function(Fx){return n(T,Fx)}),zt&&As(T,Ue),Re}function Gt(T,$,O,pe){if(typeof O=="object"&&O!==null&&O.type===Z&&O.key===null&&(O=O.props.children),typeof O=="object"&&O!==null){switch(O.$$typeof){case W:e:{for(var Re=O.key,Le=$;Le!==null;){if(Le.key===Re){if(Re=O.type,Re===Z){if(Le.tag===7){s(T,Le.sibling),$=c(Le,O.props.children),$.return=T,T=$;break e}}else if(Le.elementType===Re||typeof Re=="object"&&Re!==null&&Re.$$typeof===F&&lf(Re)===Le.type){s(T,Le.sibling),$=c(Le,O.props),$.ref=ca(T,Le,O),$.return=T,T=$;break e}s(T,Le);break}else n(T,Le);Le=Le.sibling}O.type===Z?($=Ds(O.props.children,T.mode,pe,O.key),$.return=T,T=$):(pe=tc(O.type,O.key,O.props,null,T.mode,pe),pe.ref=ca(T,$,O),pe.return=T,T=pe)}return h(T);case fe:e:{for(Le=O.key;$!==null;){if($.key===Le)if($.tag===4&&$.stateNode.containerInfo===O.containerInfo&&$.stateNode.implementation===O.implementation){s(T,$.sibling),$=c($,O.children||[]),$.return=T,T=$;break e}else{s(T,$);break}else n(T,$);$=$.sibling}$=gu(O,T.mode,pe),$.return=T,T=$}return h(T);case F:return Le=O._init,Gt(T,$,Le(O._payload),pe)}if(yt(O))return Ee(T,$,O,pe);if(q(O))return Ce(T,$,O,pe);Il(T,O)}return typeof O=="string"&&O!==""||typeof O=="number"?(O=""+O,$!==null&&$.tag===6?(s(T,$.sibling),$=c($,O),$.return=T,T=$):(s(T,$),$=mu(O,T.mode,pe),$.return=T,T=$),h(T)):s(T,$)}return Gt}var ui=cf(!0),df=cf(!1),Al=Qo(null),Tl=null,pi=null,kd=null;function _d(){kd=pi=Tl=null}function Ed(t){var n=Al.current;Ct(Al),t._currentValue=n}function Cd(t,n,s){for(;t!==null;){var a=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),t===s)break;t=t.return}}function fi(t,n){Tl=t,kd=pi=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&n)!==0&&(Gn=!0),t.firstContext=null)}function ur(t){var n=t._currentValue;if(kd!==t)if(t={context:t,memoizedValue:n,next:null},pi===null){if(Tl===null)throw Error(i(308));pi=t,Tl.dependencies={lanes:0,firstContext:t}}else pi=pi.next=t;return n}var Ts=null;function $d(t){Ts===null?Ts=[t]:Ts.push(t)}function uf(t,n,s,a){var c=n.interleaved;return c===null?(s.next=s,$d(n)):(s.next=c.next,c.next=s),n.interleaved=s,ko(t,a)}function ko(t,n){t.lanes|=n;var s=t.alternate;for(s!==null&&(s.lanes|=n),s=t,t=t.return;t!==null;)t.childLanes|=n,s=t.alternate,s!==null&&(s.childLanes|=n),s=t,t=t.return;return s.tag===3?s.stateNode:null}var Zo=!1;function Rd(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function pf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function _o(t,n){return{eventTime:t,lane:n,tag:0,payload:null,callback:null,next:null}}function es(t,n,s){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(ct&2)!==0){var c=a.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),a.pending=n,ko(t,s)}return c=a.interleaved,c===null?(n.next=n,$d(a)):(n.next=c.next,c.next=n),a.interleaved=n,ko(t,s)}function Pl(t,n,s){if(n=n.updateQueue,n!==null&&(n=n.shared,(s&4194240)!==0)){var a=n.lanes;a&=t.pendingLanes,s|=a,n.lanes=s,Vr(t,s)}}function ff(t,n){var s=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,s===a)){var c=null,d=null;if(s=s.firstBaseUpdate,s!==null){do{var h={eventTime:s.eventTime,lane:s.lane,tag:s.tag,payload:s.payload,callback:s.callback,next:null};d===null?c=d=h:d=d.next=h,s=s.next}while(s!==null);d===null?c=d=n:d=d.next=n}else c=d=n;s={baseState:a.baseState,firstBaseUpdate:c,lastBaseUpdate:d,shared:a.shared,effects:a.effects},t.updateQueue=s;return}t=s.lastBaseUpdate,t===null?s.firstBaseUpdate=n:t.next=n,s.lastBaseUpdate=n}function Ml(t,n,s,a){var c=t.updateQueue;Zo=!1;var d=c.firstBaseUpdate,h=c.lastBaseUpdate,b=c.shared.pending;if(b!==null){c.shared.pending=null;var C=b,B=C.next;C.next=null,h===null?d=B:h.next=B,h=C;var ne=t.alternate;ne!==null&&(ne=ne.updateQueue,b=ne.lastBaseUpdate,b!==h&&(b===null?ne.firstBaseUpdate=B:b.next=B,ne.lastBaseUpdate=C))}if(d!==null){var se=c.baseState;h=0,ne=B=C=null,b=d;do{var te=b.lane,Se=b.eventTime;if((a&te)===te){ne!==null&&(ne=ne.next={eventTime:Se,lane:0,tag:b.tag,payload:b.payload,callback:b.callback,next:null});e:{var Ee=t,Ce=b;switch(te=n,Se=s,Ce.tag){case 1:if(Ee=Ce.payload,typeof Ee=="function"){se=Ee.call(Se,se,te);break e}se=Ee;break e;case 3:Ee.flags=Ee.flags&-65537|128;case 0:if(Ee=Ce.payload,te=typeof Ee=="function"?Ee.call(Se,se,te):Ee,te==null)break e;se=N({},se,te);break e;case 2:Zo=!0}}b.callback!==null&&b.lane!==0&&(t.flags|=64,te=c.effects,te===null?c.effects=[b]:te.push(b))}else Se={eventTime:Se,lane:te,tag:b.tag,payload:b.payload,callback:b.callback,next:null},ne===null?(B=ne=Se,C=se):ne=ne.next=Se,h|=te;if(b=b.next,b===null){if(b=c.shared.pending,b===null)break;te=b,b=te.next,te.next=null,c.lastBaseUpdate=te,c.shared.pending=null}}while(!0);if(ne===null&&(C=se),c.baseState=C,c.firstBaseUpdate=B,c.lastBaseUpdate=ne,n=c.shared.interleaved,n!==null){c=n;do h|=c.lane,c=c.next;while(c!==n)}else d===null&&(c.shared.lanes=0);Ls|=h,t.lanes=h,t.memoizedState=se}}function hf(t,n,s){if(t=n.effects,n.effects=null,t!==null)for(n=0;n<t.length;n++){var a=t[n],c=a.callback;if(c!==null){if(a.callback=null,a=s,typeof c!="function")throw Error(i(191,c));c.call(a)}}}var da={},Xr=Qo(da),ua=Qo(da),pa=Qo(da);function Ps(t){if(t===da)throw Error(i(174));return t}function Id(t,n){switch(St(pa,n),St(ua,t),St(Xr,da),t=n.nodeType,t){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:bt(null,"");break;default:t=t===8?n.parentNode:n,n=t.namespaceURI||null,t=t.tagName,n=bt(n,t)}Ct(Xr),St(Xr,n)}function hi(){Ct(Xr),Ct(ua),Ct(pa)}function mf(t){Ps(pa.current);var n=Ps(Xr.current),s=bt(n,t.type);n!==s&&(St(ua,t),St(Xr,s))}function Ad(t){ua.current===t&&(Ct(Xr),Ct(ua))}var Dt=Qo(0);function Ll(t){for(var n=t;n!==null;){if(n.tag===13){var s=n.memoizedState;if(s!==null&&(s=s.dehydrated,s===null||s.data==="$?"||s.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Td=[];function Pd(){for(var t=0;t<Td.length;t++)Td[t]._workInProgressVersionPrimary=null;Td.length=0}var zl=U.ReactCurrentDispatcher,Md=U.ReactCurrentBatchConfig,Ms=0,Bt=null,on=null,pn=null,Ol=!1,fa=!1,ha=0,ax=0;function _n(){throw Error(i(321))}function Ld(t,n){if(n===null)return!1;for(var s=0;s<n.length&&s<t.length;s++)if(!Un(t[s],n[s]))return!1;return!0}function zd(t,n,s,a,c,d){if(Ms=d,Bt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,zl.current=t===null||t.memoizedState===null?ux:px,t=s(a,c),fa){d=0;do{if(fa=!1,ha=0,25<=d)throw Error(i(301));d+=1,pn=on=null,n.updateQueue=null,zl.current=fx,t=s(a,c)}while(fa)}if(zl.current=Bl,n=on!==null&&on.next!==null,Ms=0,pn=on=Bt=null,Ol=!1,n)throw Error(i(300));return t}function Od(){var t=ha!==0;return ha=0,t}function Jr(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return pn===null?Bt.memoizedState=pn=t:pn=pn.next=t,pn}function pr(){if(on===null){var t=Bt.alternate;t=t!==null?t.memoizedState:null}else t=on.next;var n=pn===null?Bt.memoizedState:pn.next;if(n!==null)pn=n,on=t;else{if(t===null)throw Error(i(310));on=t,t={memoizedState:on.memoizedState,baseState:on.baseState,baseQueue:on.baseQueue,queue:on.queue,next:null},pn===null?Bt.memoizedState=pn=t:pn=pn.next=t}return pn}function ma(t,n){return typeof n=="function"?n(t):n}function Fd(t){var n=pr(),s=n.queue;if(s===null)throw Error(i(311));s.lastRenderedReducer=t;var a=on,c=a.baseQueue,d=s.pending;if(d!==null){if(c!==null){var h=c.next;c.next=d.next,d.next=h}a.baseQueue=c=d,s.pending=null}if(c!==null){d=c.next,a=a.baseState;var b=h=null,C=null,B=d;do{var ne=B.lane;if((Ms&ne)===ne)C!==null&&(C=C.next={lane:0,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null}),a=B.hasEagerState?B.eagerState:t(a,B.action);else{var se={lane:ne,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null};C===null?(b=C=se,h=a):C=C.next=se,Bt.lanes|=ne,Ls|=ne}B=B.next}while(B!==null&&B!==d);C===null?h=a:C.next=b,Un(a,n.memoizedState)||(Gn=!0),n.memoizedState=a,n.baseState=h,n.baseQueue=C,s.lastRenderedState=a}if(t=s.interleaved,t!==null){c=t;do d=c.lane,Bt.lanes|=d,Ls|=d,c=c.next;while(c!==t)}else c===null&&(s.lanes=0);return[n.memoizedState,s.dispatch]}function Dd(t){var n=pr(),s=n.queue;if(s===null)throw Error(i(311));s.lastRenderedReducer=t;var a=s.dispatch,c=s.pending,d=n.memoizedState;if(c!==null){s.pending=null;var h=c=c.next;do d=t(d,h.action),h=h.next;while(h!==c);Un(d,n.memoizedState)||(Gn=!0),n.memoizedState=d,n.baseQueue===null&&(n.baseState=d),s.lastRenderedState=d}return[d,a]}function gf(){}function xf(t,n){var s=Bt,a=pr(),c=n(),d=!Un(a.memoizedState,c);if(d&&(a.memoizedState=c,Gn=!0),a=a.queue,Bd(vf.bind(null,s,a,t),[t]),a.getSnapshot!==n||d||pn!==null&&pn.memoizedState.tag&1){if(s.flags|=2048,ga(9,bf.bind(null,s,a,c,n),void 0,null),fn===null)throw Error(i(349));(Ms&30)!==0||yf(s,n,c)}return c}function yf(t,n,s){t.flags|=16384,t={getSnapshot:n,value:s},n=Bt.updateQueue,n===null?(n={lastEffect:null,stores:null},Bt.updateQueue=n,n.stores=[t]):(s=n.stores,s===null?n.stores=[t]:s.push(t))}function bf(t,n,s,a){n.value=s,n.getSnapshot=a,wf(n)&&Sf(t)}function vf(t,n,s){return s(function(){wf(n)&&Sf(t)})}function wf(t){var n=t.getSnapshot;t=t.value;try{var s=n();return!Un(t,s)}catch{return!0}}function Sf(t){var n=ko(t,1);n!==null&&Rr(n,t,1,-1)}function jf(t){var n=Jr();return typeof t=="function"&&(t=t()),n.memoizedState=n.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ma,lastRenderedState:t},n.queue=t,t=t.dispatch=dx.bind(null,Bt,t),[n.memoizedState,t]}function ga(t,n,s,a){return t={tag:t,create:n,destroy:s,deps:a,next:null},n=Bt.updateQueue,n===null?(n={lastEffect:null,stores:null},Bt.updateQueue=n,n.lastEffect=t.next=t):(s=n.lastEffect,s===null?n.lastEffect=t.next=t:(a=s.next,s.next=t,t.next=a,n.lastEffect=t)),t}function Nf(){return pr().memoizedState}function Fl(t,n,s,a){var c=Jr();Bt.flags|=t,c.memoizedState=ga(1|n,s,void 0,a===void 0?null:a)}function Dl(t,n,s,a){var c=pr();a=a===void 0?null:a;var d=void 0;if(on!==null){var h=on.memoizedState;if(d=h.destroy,a!==null&&Ld(a,h.deps)){c.memoizedState=ga(n,s,d,a);return}}Bt.flags|=t,c.memoizedState=ga(1|n,s,d,a)}function kf(t,n){return Fl(8390656,8,t,n)}function Bd(t,n){return Dl(2048,8,t,n)}function _f(t,n){return Dl(4,2,t,n)}function Ef(t,n){return Dl(4,4,t,n)}function Cf(t,n){if(typeof n=="function")return t=t(),n(t),function(){n(null)};if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function $f(t,n,s){return s=s!=null?s.concat([t]):null,Dl(4,4,Cf.bind(null,n,t),s)}function Hd(){}function Rf(t,n){var s=pr();n=n===void 0?null:n;var a=s.memoizedState;return a!==null&&n!==null&&Ld(n,a[1])?a[0]:(s.memoizedState=[t,n],t)}function If(t,n){var s=pr();n=n===void 0?null:n;var a=s.memoizedState;return a!==null&&n!==null&&Ld(n,a[1])?a[0]:(t=t(),s.memoizedState=[t,n],t)}function Af(t,n,s){return(Ms&21)===0?(t.baseState&&(t.baseState=!1,Gn=!0),t.memoizedState=s):(Un(s,n)||(s=Nr(),Bt.lanes|=s,Ls|=s,t.baseState=!0),n)}function lx(t,n){var s=et;et=s!==0&&4>s?s:4,t(!0);var a=Md.transition;Md.transition={};try{t(!1),n()}finally{et=s,Md.transition=a}}function Tf(){return pr().memoizedState}function cx(t,n,s){var a=os(t);if(s={lane:a,action:s,hasEagerState:!1,eagerState:null,next:null},Pf(t))Mf(n,s);else if(s=uf(t,n,s,a),s!==null){var c=Mn();Rr(s,t,a,c),Lf(s,n,a)}}function dx(t,n,s){var a=os(t),c={lane:a,action:s,hasEagerState:!1,eagerState:null,next:null};if(Pf(t))Mf(n,c);else{var d=t.alternate;if(t.lanes===0&&(d===null||d.lanes===0)&&(d=n.lastRenderedReducer,d!==null))try{var h=n.lastRenderedState,b=d(h,s);if(c.hasEagerState=!0,c.eagerState=b,Un(b,h)){var C=n.interleaved;C===null?(c.next=c,$d(n)):(c.next=C.next,C.next=c),n.interleaved=c;return}}catch{}finally{}s=uf(t,n,c,a),s!==null&&(c=Mn(),Rr(s,t,a,c),Lf(s,n,a))}}function Pf(t){var n=t.alternate;return t===Bt||n!==null&&n===Bt}function Mf(t,n){fa=Ol=!0;var s=t.pending;s===null?n.next=n:(n.next=s.next,s.next=n),t.pending=n}function Lf(t,n,s){if((s&4194240)!==0){var a=n.lanes;a&=t.pendingLanes,s|=a,n.lanes=s,Vr(t,s)}}var Bl={readContext:ur,useCallback:_n,useContext:_n,useEffect:_n,useImperativeHandle:_n,useInsertionEffect:_n,useLayoutEffect:_n,useMemo:_n,useReducer:_n,useRef:_n,useState:_n,useDebugValue:_n,useDeferredValue:_n,useTransition:_n,useMutableSource:_n,useSyncExternalStore:_n,useId:_n,unstable_isNewReconciler:!1},ux={readContext:ur,useCallback:function(t,n){return Jr().memoizedState=[t,n===void 0?null:n],t},useContext:ur,useEffect:kf,useImperativeHandle:function(t,n,s){return s=s!=null?s.concat([t]):null,Fl(4194308,4,Cf.bind(null,n,t),s)},useLayoutEffect:function(t,n){return Fl(4194308,4,t,n)},useInsertionEffect:function(t,n){return Fl(4,2,t,n)},useMemo:function(t,n){var s=Jr();return n=n===void 0?null:n,t=t(),s.memoizedState=[t,n],t},useReducer:function(t,n,s){var a=Jr();return n=s!==void 0?s(n):n,a.memoizedState=a.baseState=n,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},a.queue=t,t=t.dispatch=cx.bind(null,Bt,t),[a.memoizedState,t]},useRef:function(t){var n=Jr();return t={current:t},n.memoizedState=t},useState:jf,useDebugValue:Hd,useDeferredValue:function(t){return Jr().memoizedState=t},useTransition:function(){var t=jf(!1),n=t[0];return t=lx.bind(null,t[1]),Jr().memoizedState=t,[n,t]},useMutableSource:function(){},useSyncExternalStore:function(t,n,s){var a=Bt,c=Jr();if(zt){if(s===void 0)throw Error(i(407));s=s()}else{if(s=n(),fn===null)throw Error(i(349));(Ms&30)!==0||yf(a,n,s)}c.memoizedState=s;var d={value:s,getSnapshot:n};return c.queue=d,kf(vf.bind(null,a,d,t),[t]),a.flags|=2048,ga(9,bf.bind(null,a,d,s,n),void 0,null),s},useId:function(){var t=Jr(),n=fn.identifierPrefix;if(zt){var s=No,a=jo;s=(a&~(1<<32-qt(a)-1)).toString(32)+s,n=":"+n+"R"+s,s=ha++,0<s&&(n+="H"+s.toString(32)),n+=":"}else s=ax++,n=":"+n+"r"+s.toString(32)+":";return t.memoizedState=n},unstable_isNewReconciler:!1},px={readContext:ur,useCallback:Rf,useContext:ur,useEffect:Bd,useImperativeHandle:$f,useInsertionEffect:_f,useLayoutEffect:Ef,useMemo:If,useReducer:Fd,useRef:Nf,useState:function(){return Fd(ma)},useDebugValue:Hd,useDeferredValue:function(t){var n=pr();return Af(n,on.memoizedState,t)},useTransition:function(){var t=Fd(ma)[0],n=pr().memoizedState;return[t,n]},useMutableSource:gf,useSyncExternalStore:xf,useId:Tf,unstable_isNewReconciler:!1},fx={readContext:ur,useCallback:Rf,useContext:ur,useEffect:Bd,useImperativeHandle:$f,useInsertionEffect:_f,useLayoutEffect:Ef,useMemo:If,useReducer:Dd,useRef:Nf,useState:function(){return Dd(ma)},useDebugValue:Hd,useDeferredValue:function(t){var n=pr();return on===null?n.memoizedState=t:Af(n,on.memoizedState,t)},useTransition:function(){var t=Dd(ma)[0],n=pr().memoizedState;return[t,n]},useMutableSource:gf,useSyncExternalStore:xf,useId:Tf,unstable_isNewReconciler:!1};function Er(t,n){if(t&&t.defaultProps){n=N({},n),t=t.defaultProps;for(var s in t)n[s]===void 0&&(n[s]=t[s]);return n}return n}function Ud(t,n,s,a){n=t.memoizedState,s=s(a,n),s=s==null?n:N({},n,s),t.memoizedState=s,t.lanes===0&&(t.updateQueue.baseState=s)}var Hl={isMounted:function(t){return(t=t._reactInternals)?st(t)===t:!1},enqueueSetState:function(t,n,s){t=t._reactInternals;var a=Mn(),c=os(t),d=_o(a,c);d.payload=n,s!=null&&(d.callback=s),n=es(t,d,c),n!==null&&(Rr(n,t,c,a),Pl(n,t,c))},enqueueReplaceState:function(t,n,s){t=t._reactInternals;var a=Mn(),c=os(t),d=_o(a,c);d.tag=1,d.payload=n,s!=null&&(d.callback=s),n=es(t,d,c),n!==null&&(Rr(n,t,c,a),Pl(n,t,c))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var s=Mn(),a=os(t),c=_o(s,a);c.tag=2,n!=null&&(c.callback=n),n=es(t,c,a),n!==null&&(Rr(n,t,a,s),Pl(n,t,a))}};function zf(t,n,s,a,c,d,h){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,d,h):n.prototype&&n.prototype.isPureReactComponent?!qo(s,a)||!qo(c,d):!0}function Of(t,n,s){var a=!1,c=Xo,d=n.contextType;return typeof d=="object"&&d!==null?d=ur(d):(c=Vn(n)?Rs:kn.current,a=n.contextTypes,d=(a=a!=null)?ai(t,c):Xo),n=new n(s,d),t.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Hl,t.stateNode=n,n._reactInternals=t,a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=c,t.__reactInternalMemoizedMaskedChildContext=d),n}function Ff(t,n,s,a){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(s,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(s,a),n.state!==t&&Hl.enqueueReplaceState(n,n.state,null)}function Wd(t,n,s,a){var c=t.stateNode;c.props=s,c.state=t.memoizedState,c.refs={},Rd(t);var d=n.contextType;typeof d=="object"&&d!==null?c.context=ur(d):(d=Vn(n)?Rs:kn.current,c.context=ai(t,d)),c.state=t.memoizedState,d=n.getDerivedStateFromProps,typeof d=="function"&&(Ud(t,n,d,s),c.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(n=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),n!==c.state&&Hl.enqueueReplaceState(c,c.state,null),Ml(t,s,c,a),c.state=t.memoizedState),typeof c.componentDidMount=="function"&&(t.flags|=4194308)}function mi(t,n){try{var s="",a=n;do s+=je(a),a=a.return;while(a);var c=s}catch(d){c=`
Error generating stack: `+d.message+`
`+d.stack}return{value:t,source:n,stack:c,digest:null}}function Vd(t,n,s){return{value:t,source:null,stack:s??null,digest:n??null}}function Gd(t,n){try{console.error(n.value)}catch(s){setTimeout(function(){throw s})}}var hx=typeof WeakMap=="function"?WeakMap:Map;function Df(t,n,s){s=_o(-1,s),s.tag=3,s.payload={element:null};var a=n.value;return s.callback=function(){Yl||(Yl=!0,au=a),Gd(t,n)},s}function Bf(t,n,s){s=_o(-1,s),s.tag=3;var a=t.type.getDerivedStateFromError;if(typeof a=="function"){var c=n.value;s.payload=function(){return a(c)},s.callback=function(){Gd(t,n)}}var d=t.stateNode;return d!==null&&typeof d.componentDidCatch=="function"&&(s.callback=function(){Gd(t,n),typeof a!="function"&&(ns===null?ns=new Set([this]):ns.add(this));var h=n.stack;this.componentDidCatch(n.value,{componentStack:h!==null?h:""})}),s}function Hf(t,n,s){var a=t.pingCache;if(a===null){a=t.pingCache=new hx;var c=new Set;a.set(n,c)}else c=a.get(n),c===void 0&&(c=new Set,a.set(n,c));c.has(s)||(c.add(s),t=Cx.bind(null,t,n,s),n.then(t,t))}function Uf(t){do{var n;if((n=t.tag===13)&&(n=t.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return t;t=t.return}while(t!==null);return null}function Wf(t,n,s,a,c){return(t.mode&1)===0?(t===n?t.flags|=65536:(t.flags|=128,s.flags|=131072,s.flags&=-52805,s.tag===1&&(s.alternate===null?s.tag=17:(n=_o(-1,1),n.tag=2,es(s,n,1))),s.lanes|=1),t):(t.flags|=65536,t.lanes=c,t)}var mx=U.ReactCurrentOwner,Gn=!1;function Pn(t,n,s,a){n.child=t===null?df(n,null,s,a):ui(n,t.child,s,a)}function Vf(t,n,s,a,c){s=s.render;var d=n.ref;return fi(n,c),a=zd(t,n,s,a,d,c),s=Od(),t!==null&&!Gn?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,Eo(t,n,c)):(zt&&s&&vd(n),n.flags|=1,Pn(t,n,a,c),n.child)}function Gf(t,n,s,a,c){if(t===null){var d=s.type;return typeof d=="function"&&!hu(d)&&d.defaultProps===void 0&&s.compare===null&&s.defaultProps===void 0?(n.tag=15,n.type=d,qf(t,n,d,a,c)):(t=tc(s.type,null,a,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(d=t.child,(t.lanes&c)===0){var h=d.memoizedProps;if(s=s.compare,s=s!==null?s:qo,s(h,a)&&t.ref===n.ref)return Eo(t,n,c)}return n.flags|=1,t=is(d,a),t.ref=n.ref,t.return=n,n.child=t}function qf(t,n,s,a,c){if(t!==null){var d=t.memoizedProps;if(qo(d,a)&&t.ref===n.ref)if(Gn=!1,n.pendingProps=a=d,(t.lanes&c)!==0)(t.flags&131072)!==0&&(Gn=!0);else return n.lanes=t.lanes,Eo(t,n,c)}return qd(t,n,s,a,c)}function Kf(t,n,s){var a=n.pendingProps,c=a.children,d=t!==null?t.memoizedState:null;if(a.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},St(xi,nr),nr|=s;else{if((s&1073741824)===0)return t=d!==null?d.baseLanes|s:s,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:t,cachePool:null,transitions:null},n.updateQueue=null,St(xi,nr),nr|=t,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},a=d!==null?d.baseLanes:s,St(xi,nr),nr|=a}else d!==null?(a=d.baseLanes|s,n.memoizedState=null):a=s,St(xi,nr),nr|=a;return Pn(t,n,c,s),n.child}function Yf(t,n){var s=n.ref;(t===null&&s!==null||t!==null&&t.ref!==s)&&(n.flags|=512,n.flags|=2097152)}function qd(t,n,s,a,c){var d=Vn(s)?Rs:kn.current;return d=ai(n,d),fi(n,c),s=zd(t,n,s,a,d,c),a=Od(),t!==null&&!Gn?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,Eo(t,n,c)):(zt&&a&&vd(n),n.flags|=1,Pn(t,n,s,c),n.child)}function Qf(t,n,s,a,c){if(Vn(s)){var d=!0;_l(n)}else d=!1;if(fi(n,c),n.stateNode===null)Wl(t,n),Of(n,s,a),Wd(n,s,a,c),a=!0;else if(t===null){var h=n.stateNode,b=n.memoizedProps;h.props=b;var C=h.context,B=s.contextType;typeof B=="object"&&B!==null?B=ur(B):(B=Vn(s)?Rs:kn.current,B=ai(n,B));var ne=s.getDerivedStateFromProps,se=typeof ne=="function"||typeof h.getSnapshotBeforeUpdate=="function";se||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(b!==a||C!==B)&&Ff(n,h,a,B),Zo=!1;var te=n.memoizedState;h.state=te,Ml(n,a,h,c),C=n.memoizedState,b!==a||te!==C||Wn.current||Zo?(typeof ne=="function"&&(Ud(n,s,ne,a),C=n.memoizedState),(b=Zo||zf(n,s,b,a,te,C,B))?(se||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount()),typeof h.componentDidMount=="function"&&(n.flags|=4194308)):(typeof h.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=C),h.props=a,h.state=C,h.context=B,a=b):(typeof h.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{h=n.stateNode,pf(t,n),b=n.memoizedProps,B=n.type===n.elementType?b:Er(n.type,b),h.props=B,se=n.pendingProps,te=h.context,C=s.contextType,typeof C=="object"&&C!==null?C=ur(C):(C=Vn(s)?Rs:kn.current,C=ai(n,C));var Se=s.getDerivedStateFromProps;(ne=typeof Se=="function"||typeof h.getSnapshotBeforeUpdate=="function")||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(b!==se||te!==C)&&Ff(n,h,a,C),Zo=!1,te=n.memoizedState,h.state=te,Ml(n,a,h,c);var Ee=n.memoizedState;b!==se||te!==Ee||Wn.current||Zo?(typeof Se=="function"&&(Ud(n,s,Se,a),Ee=n.memoizedState),(B=Zo||zf(n,s,B,a,te,Ee,C)||!1)?(ne||typeof h.UNSAFE_componentWillUpdate!="function"&&typeof h.componentWillUpdate!="function"||(typeof h.componentWillUpdate=="function"&&h.componentWillUpdate(a,Ee,C),typeof h.UNSAFE_componentWillUpdate=="function"&&h.UNSAFE_componentWillUpdate(a,Ee,C)),typeof h.componentDidUpdate=="function"&&(n.flags|=4),typeof h.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof h.componentDidUpdate!="function"||b===t.memoizedProps&&te===t.memoizedState||(n.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||b===t.memoizedProps&&te===t.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=Ee),h.props=a,h.state=Ee,h.context=C,a=B):(typeof h.componentDidUpdate!="function"||b===t.memoizedProps&&te===t.memoizedState||(n.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||b===t.memoizedProps&&te===t.memoizedState||(n.flags|=1024),a=!1)}return Kd(t,n,s,a,d,c)}function Kd(t,n,s,a,c,d){Yf(t,n);var h=(n.flags&128)!==0;if(!a&&!h)return c&&ef(n,s,!1),Eo(t,n,d);a=n.stateNode,mx.current=n;var b=h&&typeof s.getDerivedStateFromError!="function"?null:a.render();return n.flags|=1,t!==null&&h?(n.child=ui(n,t.child,null,d),n.child=ui(n,null,b,d)):Pn(t,n,b,d),n.memoizedState=a.state,c&&ef(n,s,!0),n.child}function Xf(t){var n=t.stateNode;n.pendingContext?Jp(t,n.pendingContext,n.pendingContext!==n.context):n.context&&Jp(t,n.context,!1),Id(t,n.containerInfo)}function Jf(t,n,s,a,c){return di(),Nd(c),n.flags|=256,Pn(t,n,s,a),n.child}var Yd={dehydrated:null,treeContext:null,retryLane:0};function Qd(t){return{baseLanes:t,cachePool:null,transitions:null}}function Zf(t,n,s){var a=n.pendingProps,c=Dt.current,d=!1,h=(n.flags&128)!==0,b;if((b=h)||(b=t!==null&&t.memoizedState===null?!1:(c&2)!==0),b?(d=!0,n.flags&=-129):(t===null||t.memoizedState!==null)&&(c|=1),St(Dt,c&1),t===null)return jd(n),t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((n.mode&1)===0?n.lanes=1:t.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(h=a.children,t=a.fallback,d?(a=n.mode,d=n.child,h={mode:"hidden",children:h},(a&1)===0&&d!==null?(d.childLanes=0,d.pendingProps=h):d=nc(h,a,0,null),t=Ds(t,a,s,null),d.return=n,t.return=n,d.sibling=t,n.child=d,n.child.memoizedState=Qd(s),n.memoizedState=Yd,t):Xd(n,h));if(c=t.memoizedState,c!==null&&(b=c.dehydrated,b!==null))return gx(t,n,h,a,b,c,s);if(d){d=a.fallback,h=n.mode,c=t.child,b=c.sibling;var C={mode:"hidden",children:a.children};return(h&1)===0&&n.child!==c?(a=n.child,a.childLanes=0,a.pendingProps=C,n.deletions=null):(a=is(c,C),a.subtreeFlags=c.subtreeFlags&14680064),b!==null?d=is(b,d):(d=Ds(d,h,s,null),d.flags|=2),d.return=n,a.return=n,a.sibling=d,n.child=a,a=d,d=n.child,h=t.child.memoizedState,h=h===null?Qd(s):{baseLanes:h.baseLanes|s,cachePool:null,transitions:h.transitions},d.memoizedState=h,d.childLanes=t.childLanes&~s,n.memoizedState=Yd,a}return d=t.child,t=d.sibling,a=is(d,{mode:"visible",children:a.children}),(n.mode&1)===0&&(a.lanes=s),a.return=n,a.sibling=null,t!==null&&(s=n.deletions,s===null?(n.deletions=[t],n.flags|=16):s.push(t)),n.child=a,n.memoizedState=null,a}function Xd(t,n){return n=nc({mode:"visible",children:n},t.mode,0,null),n.return=t,t.child=n}function Ul(t,n,s,a){return a!==null&&Nd(a),ui(n,t.child,null,s),t=Xd(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function gx(t,n,s,a,c,d,h){if(s)return n.flags&256?(n.flags&=-257,a=Vd(Error(i(422))),Ul(t,n,h,a)):n.memoizedState!==null?(n.child=t.child,n.flags|=128,null):(d=a.fallback,c=n.mode,a=nc({mode:"visible",children:a.children},c,0,null),d=Ds(d,c,h,null),d.flags|=2,a.return=n,d.return=n,a.sibling=d,n.child=a,(n.mode&1)!==0&&ui(n,t.child,null,h),n.child.memoizedState=Qd(h),n.memoizedState=Yd,d);if((n.mode&1)===0)return Ul(t,n,h,null);if(c.data==="$!"){if(a=c.nextSibling&&c.nextSibling.dataset,a)var b=a.dgst;return a=b,d=Error(i(419)),a=Vd(d,a,void 0),Ul(t,n,h,a)}if(b=(h&t.childLanes)!==0,Gn||b){if(a=fn,a!==null){switch(h&-h){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(a.suspendedLanes|h))!==0?0:c,c!==0&&c!==d.retryLane&&(d.retryLane=c,ko(t,c),Rr(a,t,c,-1))}return fu(),a=Vd(Error(i(421))),Ul(t,n,h,a)}return c.data==="$?"?(n.flags|=128,n.child=t.child,n=$x.bind(null,t),c._reactRetry=n,null):(t=d.treeContext,tr=Yo(c.nextSibling),er=n,zt=!0,_r=null,t!==null&&(cr[dr++]=jo,cr[dr++]=No,cr[dr++]=Is,jo=t.id,No=t.overflow,Is=n),n=Xd(n,a.children),n.flags|=4096,n)}function eh(t,n,s){t.lanes|=n;var a=t.alternate;a!==null&&(a.lanes|=n),Cd(t.return,n,s)}function Jd(t,n,s,a,c){var d=t.memoizedState;d===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:s,tailMode:c}:(d.isBackwards=n,d.rendering=null,d.renderingStartTime=0,d.last=a,d.tail=s,d.tailMode=c)}function th(t,n,s){var a=n.pendingProps,c=a.revealOrder,d=a.tail;if(Pn(t,n,a.children,s),a=Dt.current,(a&2)!==0)a=a&1|2,n.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&eh(t,s,n);else if(t.tag===19)eh(t,s,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}a&=1}if(St(Dt,a),(n.mode&1)===0)n.memoizedState=null;else switch(c){case"forwards":for(s=n.child,c=null;s!==null;)t=s.alternate,t!==null&&Ll(t)===null&&(c=s),s=s.sibling;s=c,s===null?(c=n.child,n.child=null):(c=s.sibling,s.sibling=null),Jd(n,!1,c,s,d);break;case"backwards":for(s=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&Ll(t)===null){n.child=c;break}t=c.sibling,c.sibling=s,s=c,c=t}Jd(n,!0,s,null,d);break;case"together":Jd(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Wl(t,n){(n.mode&1)===0&&t!==null&&(t.alternate=null,n.alternate=null,n.flags|=2)}function Eo(t,n,s){if(t!==null&&(n.dependencies=t.dependencies),Ls|=n.lanes,(s&n.childLanes)===0)return null;if(t!==null&&n.child!==t.child)throw Error(i(153));if(n.child!==null){for(t=n.child,s=is(t,t.pendingProps),n.child=s,s.return=n;t.sibling!==null;)t=t.sibling,s=s.sibling=is(t,t.pendingProps),s.return=n;s.sibling=null}return n.child}function xx(t,n,s){switch(n.tag){case 3:Xf(n),di();break;case 5:mf(n);break;case 1:Vn(n.type)&&_l(n);break;case 4:Id(n,n.stateNode.containerInfo);break;case 10:var a=n.type._context,c=n.memoizedProps.value;St(Al,a._currentValue),a._currentValue=c;break;case 13:if(a=n.memoizedState,a!==null)return a.dehydrated!==null?(St(Dt,Dt.current&1),n.flags|=128,null):(s&n.child.childLanes)!==0?Zf(t,n,s):(St(Dt,Dt.current&1),t=Eo(t,n,s),t!==null?t.sibling:null);St(Dt,Dt.current&1);break;case 19:if(a=(s&n.childLanes)!==0,(t.flags&128)!==0){if(a)return th(t,n,s);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),St(Dt,Dt.current),a)break;return null;case 22:case 23:return n.lanes=0,Kf(t,n,s)}return Eo(t,n,s)}var nh,Zd,rh,oh;nh=function(t,n){for(var s=n.child;s!==null;){if(s.tag===5||s.tag===6)t.appendChild(s.stateNode);else if(s.tag!==4&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===n)break;for(;s.sibling===null;){if(s.return===null||s.return===n)return;s=s.return}s.sibling.return=s.return,s=s.sibling}},Zd=function(){},rh=function(t,n,s,a){var c=t.memoizedProps;if(c!==a){t=n.stateNode,Ps(Xr.current);var d=null;switch(s){case"input":c=Qe(t,c),a=Qe(t,a),d=[];break;case"select":c=N({},c,{value:void 0}),a=N({},a,{value:void 0}),d=[];break;case"textarea":c=gn(t,c),a=gn(t,a),d=[];break;default:typeof c.onClick!="function"&&typeof a.onClick=="function"&&(t.onclick=jl)}kt(s,a);var h;s=null;for(B in c)if(!a.hasOwnProperty(B)&&c.hasOwnProperty(B)&&c[B]!=null)if(B==="style"){var b=c[B];for(h in b)b.hasOwnProperty(h)&&(s||(s={}),s[h]="")}else B!=="dangerouslySetInnerHTML"&&B!=="children"&&B!=="suppressContentEditableWarning"&&B!=="suppressHydrationWarning"&&B!=="autoFocus"&&(u.hasOwnProperty(B)?d||(d=[]):(d=d||[]).push(B,null));for(B in a){var C=a[B];if(b=c!=null?c[B]:void 0,a.hasOwnProperty(B)&&C!==b&&(C!=null||b!=null))if(B==="style")if(b){for(h in b)!b.hasOwnProperty(h)||C&&C.hasOwnProperty(h)||(s||(s={}),s[h]="");for(h in C)C.hasOwnProperty(h)&&b[h]!==C[h]&&(s||(s={}),s[h]=C[h])}else s||(d||(d=[]),d.push(B,s)),s=C;else B==="dangerouslySetInnerHTML"?(C=C?C.__html:void 0,b=b?b.__html:void 0,C!=null&&b!==C&&(d=d||[]).push(B,C)):B==="children"?typeof C!="string"&&typeof C!="number"||(d=d||[]).push(B,""+C):B!=="suppressContentEditableWarning"&&B!=="suppressHydrationWarning"&&(u.hasOwnProperty(B)?(C!=null&&B==="onScroll"&&Et("scroll",t),d||b===C||(d=[])):(d=d||[]).push(B,C))}s&&(d=d||[]).push("style",s);var B=d;(n.updateQueue=B)&&(n.flags|=4)}},oh=function(t,n,s,a){s!==a&&(n.flags|=4)};function xa(t,n){if(!zt)switch(t.tailMode){case"hidden":n=t.tail;for(var s=null;n!==null;)n.alternate!==null&&(s=n),n=n.sibling;s===null?t.tail=null:s.sibling=null;break;case"collapsed":s=t.tail;for(var a=null;s!==null;)s.alternate!==null&&(a=s),s=s.sibling;a===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null}}function En(t){var n=t.alternate!==null&&t.alternate.child===t.child,s=0,a=0;if(n)for(var c=t.child;c!==null;)s|=c.lanes|c.childLanes,a|=c.subtreeFlags&14680064,a|=c.flags&14680064,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)s|=c.lanes|c.childLanes,a|=c.subtreeFlags,a|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=a,t.childLanes=s,n}function yx(t,n,s){var a=n.pendingProps;switch(wd(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return En(n),null;case 1:return Vn(n.type)&&kl(),En(n),null;case 3:return a=n.stateNode,hi(),Ct(Wn),Ct(kn),Pd(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Rl(n)?n.flags|=4:t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,_r!==null&&(du(_r),_r=null))),Zd(t,n),En(n),null;case 5:Ad(n);var c=Ps(pa.current);if(s=n.type,t!==null&&n.stateNode!=null)rh(t,n,s,a,c),t.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!a){if(n.stateNode===null)throw Error(i(166));return En(n),null}if(t=Ps(Xr.current),Rl(n)){a=n.stateNode,s=n.type;var d=n.memoizedProps;switch(a[Qr]=n,a[aa]=d,t=(n.mode&1)!==0,s){case"dialog":Et("cancel",a),Et("close",a);break;case"iframe":case"object":case"embed":Et("load",a);break;case"video":case"audio":for(c=0;c<oa.length;c++)Et(oa[c],a);break;case"source":Et("error",a);break;case"img":case"image":case"link":Et("error",a),Et("load",a);break;case"details":Et("toggle",a);break;case"input":Ye(a,d),Et("invalid",a);break;case"select":a._wrapperState={wasMultiple:!!d.multiple},Et("invalid",a);break;case"textarea":rt(a,d),Et("invalid",a)}kt(s,d),c=null;for(var h in d)if(d.hasOwnProperty(h)){var b=d[h];h==="children"?typeof b=="string"?a.textContent!==b&&(d.suppressHydrationWarning!==!0&&Sl(a.textContent,b,t),c=["children",b]):typeof b=="number"&&a.textContent!==""+b&&(d.suppressHydrationWarning!==!0&&Sl(a.textContent,b,t),c=["children",""+b]):u.hasOwnProperty(h)&&b!=null&&h==="onScroll"&&Et("scroll",a)}switch(s){case"input":Rt(a),Zt(a,d,!0);break;case"textarea":Rt(a),nt(a);break;case"select":case"option":break;default:typeof d.onClick=="function"&&(a.onclick=jl)}a=c,n.updateQueue=a,a!==null&&(n.flags|=4)}else{h=c.nodeType===9?c:c.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Nt(s)),t==="http://www.w3.org/1999/xhtml"?s==="script"?(t=h.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof a.is=="string"?t=h.createElement(s,{is:a.is}):(t=h.createElement(s),s==="select"&&(h=t,a.multiple?h.multiple=!0:a.size&&(h.size=a.size))):t=h.createElementNS(t,s),t[Qr]=n,t[aa]=a,nh(t,n,!1,!1),n.stateNode=t;e:{switch(h=cn(s,a),s){case"dialog":Et("cancel",t),Et("close",t),c=a;break;case"iframe":case"object":case"embed":Et("load",t),c=a;break;case"video":case"audio":for(c=0;c<oa.length;c++)Et(oa[c],t);c=a;break;case"source":Et("error",t),c=a;break;case"img":case"image":case"link":Et("error",t),Et("load",t),c=a;break;case"details":Et("toggle",t),c=a;break;case"input":Ye(t,a),c=Qe(t,a),Et("invalid",t);break;case"option":c=a;break;case"select":t._wrapperState={wasMultiple:!!a.multiple},c=N({},a,{value:void 0}),Et("invalid",t);break;case"textarea":rt(t,a),c=gn(t,a),Et("invalid",t);break;default:c=a}kt(s,c),b=c;for(d in b)if(b.hasOwnProperty(d)){var C=b[d];d==="style"?At(t,C):d==="dangerouslySetInnerHTML"?(C=C?C.__html:void 0,C!=null&&Pe(t,C)):d==="children"?typeof C=="string"?(s!=="textarea"||C!=="")&&De(t,C):typeof C=="number"&&De(t,""+C):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(u.hasOwnProperty(d)?C!=null&&d==="onScroll"&&Et("scroll",t):C!=null&&R(t,d,C,h))}switch(s){case"input":Rt(t),Zt(t,a,!1);break;case"textarea":Rt(t),nt(t);break;case"option":a.value!=null&&t.setAttribute("value",""+he(a.value));break;case"select":t.multiple=!!a.multiple,d=a.value,d!=null?jt(t,!!a.multiple,d,!1):a.defaultValue!=null&&jt(t,!!a.multiple,a.defaultValue,!0);break;default:typeof c.onClick=="function"&&(t.onclick=jl)}switch(s){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}}a&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return En(n),null;case 6:if(t&&n.stateNode!=null)oh(t,n,t.memoizedProps,a);else{if(typeof a!="string"&&n.stateNode===null)throw Error(i(166));if(s=Ps(pa.current),Ps(Xr.current),Rl(n)){if(a=n.stateNode,s=n.memoizedProps,a[Qr]=n,(d=a.nodeValue!==s)&&(t=er,t!==null))switch(t.tag){case 3:Sl(a.nodeValue,s,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Sl(a.nodeValue,s,(t.mode&1)!==0)}d&&(n.flags|=4)}else a=(s.nodeType===9?s:s.ownerDocument).createTextNode(a),a[Qr]=n,n.stateNode=a}return En(n),null;case 13:if(Ct(Dt),a=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(zt&&tr!==null&&(n.mode&1)!==0&&(n.flags&128)===0)af(),di(),n.flags|=98560,d=!1;else if(d=Rl(n),a!==null&&a.dehydrated!==null){if(t===null){if(!d)throw Error(i(318));if(d=n.memoizedState,d=d!==null?d.dehydrated:null,!d)throw Error(i(317));d[Qr]=n}else di(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;En(n),d=!1}else _r!==null&&(du(_r),_r=null),d=!0;if(!d)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=s,n):(a=a!==null,a!==(t!==null&&t.memoizedState!==null)&&a&&(n.child.flags|=8192,(n.mode&1)!==0&&(t===null||(Dt.current&1)!==0?sn===0&&(sn=3):fu())),n.updateQueue!==null&&(n.flags|=4),En(n),null);case 4:return hi(),Zd(t,n),t===null&&sa(n.stateNode.containerInfo),En(n),null;case 10:return Ed(n.type._context),En(n),null;case 17:return Vn(n.type)&&kl(),En(n),null;case 19:if(Ct(Dt),d=n.memoizedState,d===null)return En(n),null;if(a=(n.flags&128)!==0,h=d.rendering,h===null)if(a)xa(d,!1);else{if(sn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(h=Ll(t),h!==null){for(n.flags|=128,xa(d,!1),a=h.updateQueue,a!==null&&(n.updateQueue=a,n.flags|=4),n.subtreeFlags=0,a=s,s=n.child;s!==null;)d=s,t=a,d.flags&=14680066,h=d.alternate,h===null?(d.childLanes=0,d.lanes=t,d.child=null,d.subtreeFlags=0,d.memoizedProps=null,d.memoizedState=null,d.updateQueue=null,d.dependencies=null,d.stateNode=null):(d.childLanes=h.childLanes,d.lanes=h.lanes,d.child=h.child,d.subtreeFlags=0,d.deletions=null,d.memoizedProps=h.memoizedProps,d.memoizedState=h.memoizedState,d.updateQueue=h.updateQueue,d.type=h.type,t=h.dependencies,d.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),s=s.sibling;return St(Dt,Dt.current&1|2),n.child}t=t.sibling}d.tail!==null&&ft()>yi&&(n.flags|=128,a=!0,xa(d,!1),n.lanes=4194304)}else{if(!a)if(t=Ll(h),t!==null){if(n.flags|=128,a=!0,s=t.updateQueue,s!==null&&(n.updateQueue=s,n.flags|=4),xa(d,!0),d.tail===null&&d.tailMode==="hidden"&&!h.alternate&&!zt)return En(n),null}else 2*ft()-d.renderingStartTime>yi&&s!==1073741824&&(n.flags|=128,a=!0,xa(d,!1),n.lanes=4194304);d.isBackwards?(h.sibling=n.child,n.child=h):(s=d.last,s!==null?s.sibling=h:n.child=h,d.last=h)}return d.tail!==null?(n=d.tail,d.rendering=n,d.tail=n.sibling,d.renderingStartTime=ft(),n.sibling=null,s=Dt.current,St(Dt,a?s&1|2:s&1),n):(En(n),null);case 22:case 23:return pu(),a=n.memoizedState!==null,t!==null&&t.memoizedState!==null!==a&&(n.flags|=8192),a&&(n.mode&1)!==0?(nr&1073741824)!==0&&(En(n),n.subtreeFlags&6&&(n.flags|=8192)):En(n),null;case 24:return null;case 25:return null}throw Error(i(156,n.tag))}function bx(t,n){switch(wd(n),n.tag){case 1:return Vn(n.type)&&kl(),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return hi(),Ct(Wn),Ct(kn),Pd(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 5:return Ad(n),null;case 13:if(Ct(Dt),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(i(340));di()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Ct(Dt),null;case 4:return hi(),null;case 10:return Ed(n.type._context),null;case 22:case 23:return pu(),null;case 24:return null;default:return null}}var Vl=!1,Cn=!1,vx=typeof WeakSet=="function"?WeakSet:Set,_e=null;function gi(t,n){var s=t.ref;if(s!==null)if(typeof s=="function")try{s(null)}catch(a){Ut(t,n,a)}else s.current=null}function eu(t,n,s){try{s()}catch(a){Ut(t,n,a)}}var sh=!1;function wx(t,n){if(pd=Tn,t=ra(),ni(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else e:{s=(s=t.ownerDocument)&&s.defaultView||window;var a=s.getSelection&&s.getSelection();if(a&&a.rangeCount!==0){s=a.anchorNode;var c=a.anchorOffset,d=a.focusNode;a=a.focusOffset;try{s.nodeType,d.nodeType}catch{s=null;break e}var h=0,b=-1,C=-1,B=0,ne=0,se=t,te=null;t:for(;;){for(var Se;se!==s||c!==0&&se.nodeType!==3||(b=h+c),se!==d||a!==0&&se.nodeType!==3||(C=h+a),se.nodeType===3&&(h+=se.nodeValue.length),(Se=se.firstChild)!==null;)te=se,se=Se;for(;;){if(se===t)break t;if(te===s&&++B===c&&(b=h),te===d&&++ne===a&&(C=h),(Se=se.nextSibling)!==null)break;se=te,te=se.parentNode}se=Se}s=b===-1||C===-1?null:{start:b,end:C}}else s=null}s=s||{start:0,end:0}}else s=null;for(fd={focusedElem:t,selectionRange:s},Tn=!1,_e=n;_e!==null;)if(n=_e,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,_e=t;else for(;_e!==null;){n=_e;try{var Ee=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(Ee!==null){var Ce=Ee.memoizedProps,Gt=Ee.memoizedState,T=n.stateNode,$=T.getSnapshotBeforeUpdate(n.elementType===n.type?Ce:Er(n.type,Ce),Gt);T.__reactInternalSnapshotBeforeUpdate=$}break;case 3:var O=n.stateNode.containerInfo;O.nodeType===1?O.textContent="":O.nodeType===9&&O.documentElement&&O.removeChild(O.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(i(163))}}catch(pe){Ut(n,n.return,pe)}if(t=n.sibling,t!==null){t.return=n.return,_e=t;break}_e=n.return}return Ee=sh,sh=!1,Ee}function ya(t,n,s){var a=n.updateQueue;if(a=a!==null?a.lastEffect:null,a!==null){var c=a=a.next;do{if((c.tag&t)===t){var d=c.destroy;c.destroy=void 0,d!==void 0&&eu(n,s,d)}c=c.next}while(c!==a)}}function Gl(t,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var s=n=n.next;do{if((s.tag&t)===t){var a=s.create;s.destroy=a()}s=s.next}while(s!==n)}}function tu(t){var n=t.ref;if(n!==null){var s=t.stateNode;switch(t.tag){case 5:t=s;break;default:t=s}typeof n=="function"?n(t):n.current=t}}function ih(t){var n=t.alternate;n!==null&&(t.alternate=null,ih(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&(delete n[Qr],delete n[aa],delete n[xd],delete n[rx],delete n[ox])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function ah(t){return t.tag===5||t.tag===3||t.tag===4}function lh(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||ah(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function nu(t,n,s){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?s.nodeType===8?s.parentNode.insertBefore(t,n):s.insertBefore(t,n):(s.nodeType===8?(n=s.parentNode,n.insertBefore(t,s)):(n=s,n.appendChild(t)),s=s._reactRootContainer,s!=null||n.onclick!==null||(n.onclick=jl));else if(a!==4&&(t=t.child,t!==null))for(nu(t,n,s),t=t.sibling;t!==null;)nu(t,n,s),t=t.sibling}function ru(t,n,s){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?s.insertBefore(t,n):s.appendChild(t);else if(a!==4&&(t=t.child,t!==null))for(ru(t,n,s),t=t.sibling;t!==null;)ru(t,n,s),t=t.sibling}var vn=null,Cr=!1;function ts(t,n,s){for(s=s.child;s!==null;)ch(t,n,s),s=s.sibling}function ch(t,n,s){if(xn&&typeof xn.onCommitFiberUnmount=="function")try{xn.onCommitFiberUnmount(Hr,s)}catch{}switch(s.tag){case 5:Cn||gi(s,n);case 6:var a=vn,c=Cr;vn=null,ts(t,n,s),vn=a,Cr=c,vn!==null&&(Cr?(t=vn,s=s.stateNode,t.nodeType===8?t.parentNode.removeChild(s):t.removeChild(s)):vn.removeChild(s.stateNode));break;case 18:vn!==null&&(Cr?(t=vn,s=s.stateNode,t.nodeType===8?gd(t.parentNode,s):t.nodeType===1&&gd(t,s),_t(t)):gd(vn,s.stateNode));break;case 4:a=vn,c=Cr,vn=s.stateNode.containerInfo,Cr=!0,ts(t,n,s),vn=a,Cr=c;break;case 0:case 11:case 14:case 15:if(!Cn&&(a=s.updateQueue,a!==null&&(a=a.lastEffect,a!==null))){c=a=a.next;do{var d=c,h=d.destroy;d=d.tag,h!==void 0&&((d&2)!==0||(d&4)!==0)&&eu(s,n,h),c=c.next}while(c!==a)}ts(t,n,s);break;case 1:if(!Cn&&(gi(s,n),a=s.stateNode,typeof a.componentWillUnmount=="function"))try{a.props=s.memoizedProps,a.state=s.memoizedState,a.componentWillUnmount()}catch(b){Ut(s,n,b)}ts(t,n,s);break;case 21:ts(t,n,s);break;case 22:s.mode&1?(Cn=(a=Cn)||s.memoizedState!==null,ts(t,n,s),Cn=a):ts(t,n,s);break;default:ts(t,n,s)}}function dh(t){var n=t.updateQueue;if(n!==null){t.updateQueue=null;var s=t.stateNode;s===null&&(s=t.stateNode=new vx),n.forEach(function(a){var c=Rx.bind(null,t,a);s.has(a)||(s.add(a),a.then(c,c))})}}function $r(t,n){var s=n.deletions;if(s!==null)for(var a=0;a<s.length;a++){var c=s[a];try{var d=t,h=n,b=h;e:for(;b!==null;){switch(b.tag){case 5:vn=b.stateNode,Cr=!1;break e;case 3:vn=b.stateNode.containerInfo,Cr=!0;break e;case 4:vn=b.stateNode.containerInfo,Cr=!0;break e}b=b.return}if(vn===null)throw Error(i(160));ch(d,h,c),vn=null,Cr=!1;var C=c.alternate;C!==null&&(C.return=null),c.return=null}catch(B){Ut(c,n,B)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)uh(n,t),n=n.sibling}function uh(t,n){var s=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if($r(n,t),Zr(t),a&4){try{ya(3,t,t.return),Gl(3,t)}catch(Ce){Ut(t,t.return,Ce)}try{ya(5,t,t.return)}catch(Ce){Ut(t,t.return,Ce)}}break;case 1:$r(n,t),Zr(t),a&512&&s!==null&&gi(s,s.return);break;case 5:if($r(n,t),Zr(t),a&512&&s!==null&&gi(s,s.return),t.flags&32){var c=t.stateNode;try{De(c,"")}catch(Ce){Ut(t,t.return,Ce)}}if(a&4&&(c=t.stateNode,c!=null)){var d=t.memoizedProps,h=s!==null?s.memoizedProps:d,b=t.type,C=t.updateQueue;if(t.updateQueue=null,C!==null)try{b==="input"&&d.type==="radio"&&d.name!=null&&Ze(c,d),cn(b,h);var B=cn(b,d);for(h=0;h<C.length;h+=2){var ne=C[h],se=C[h+1];ne==="style"?At(c,se):ne==="dangerouslySetInnerHTML"?Pe(c,se):ne==="children"?De(c,se):R(c,ne,se,B)}switch(b){case"input":Ve(c,d);break;case"textarea":jn(c,d);break;case"select":var te=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!d.multiple;var Se=d.value;Se!=null?jt(c,!!d.multiple,Se,!1):te!==!!d.multiple&&(d.defaultValue!=null?jt(c,!!d.multiple,d.defaultValue,!0):jt(c,!!d.multiple,d.multiple?[]:"",!1))}c[aa]=d}catch(Ce){Ut(t,t.return,Ce)}}break;case 6:if($r(n,t),Zr(t),a&4){if(t.stateNode===null)throw Error(i(162));c=t.stateNode,d=t.memoizedProps;try{c.nodeValue=d}catch(Ce){Ut(t,t.return,Ce)}}break;case 3:if($r(n,t),Zr(t),a&4&&s!==null&&s.memoizedState.isDehydrated)try{_t(n.containerInfo)}catch(Ce){Ut(t,t.return,Ce)}break;case 4:$r(n,t),Zr(t);break;case 13:$r(n,t),Zr(t),c=t.child,c.flags&8192&&(d=c.memoizedState!==null,c.stateNode.isHidden=d,!d||c.alternate!==null&&c.alternate.memoizedState!==null||(iu=ft())),a&4&&dh(t);break;case 22:if(ne=s!==null&&s.memoizedState!==null,t.mode&1?(Cn=(B=Cn)||ne,$r(n,t),Cn=B):$r(n,t),Zr(t),a&8192){if(B=t.memoizedState!==null,(t.stateNode.isHidden=B)&&!ne&&(t.mode&1)!==0)for(_e=t,ne=t.child;ne!==null;){for(se=_e=ne;_e!==null;){switch(te=_e,Se=te.child,te.tag){case 0:case 11:case 14:case 15:ya(4,te,te.return);break;case 1:gi(te,te.return);var Ee=te.stateNode;if(typeof Ee.componentWillUnmount=="function"){a=te,s=te.return;try{n=a,Ee.props=n.memoizedProps,Ee.state=n.memoizedState,Ee.componentWillUnmount()}catch(Ce){Ut(a,s,Ce)}}break;case 5:gi(te,te.return);break;case 22:if(te.memoizedState!==null){hh(se);continue}}Se!==null?(Se.return=te,_e=Se):hh(se)}ne=ne.sibling}e:for(ne=null,se=t;;){if(se.tag===5){if(ne===null){ne=se;try{c=se.stateNode,B?(d=c.style,typeof d.setProperty=="function"?d.setProperty("display","none","important"):d.display="none"):(b=se.stateNode,C=se.memoizedProps.style,h=C!=null&&C.hasOwnProperty("display")?C.display:null,b.style.display=It("display",h))}catch(Ce){Ut(t,t.return,Ce)}}}else if(se.tag===6){if(ne===null)try{se.stateNode.nodeValue=B?"":se.memoizedProps}catch(Ce){Ut(t,t.return,Ce)}}else if((se.tag!==22&&se.tag!==23||se.memoizedState===null||se===t)&&se.child!==null){se.child.return=se,se=se.child;continue}if(se===t)break e;for(;se.sibling===null;){if(se.return===null||se.return===t)break e;ne===se&&(ne=null),se=se.return}ne===se&&(ne=null),se.sibling.return=se.return,se=se.sibling}}break;case 19:$r(n,t),Zr(t),a&4&&dh(t);break;case 21:break;default:$r(n,t),Zr(t)}}function Zr(t){var n=t.flags;if(n&2){try{e:{for(var s=t.return;s!==null;){if(ah(s)){var a=s;break e}s=s.return}throw Error(i(160))}switch(a.tag){case 5:var c=a.stateNode;a.flags&32&&(De(c,""),a.flags&=-33);var d=lh(t);ru(t,d,c);break;case 3:case 4:var h=a.stateNode.containerInfo,b=lh(t);nu(t,b,h);break;default:throw Error(i(161))}}catch(C){Ut(t,t.return,C)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Sx(t,n,s){_e=t,ph(t)}function ph(t,n,s){for(var a=(t.mode&1)!==0;_e!==null;){var c=_e,d=c.child;if(c.tag===22&&a){var h=c.memoizedState!==null||Vl;if(!h){var b=c.alternate,C=b!==null&&b.memoizedState!==null||Cn;b=Vl;var B=Cn;if(Vl=h,(Cn=C)&&!B)for(_e=c;_e!==null;)h=_e,C=h.child,h.tag===22&&h.memoizedState!==null?mh(c):C!==null?(C.return=h,_e=C):mh(c);for(;d!==null;)_e=d,ph(d),d=d.sibling;_e=c,Vl=b,Cn=B}fh(t)}else(c.subtreeFlags&8772)!==0&&d!==null?(d.return=c,_e=d):fh(t)}}function fh(t){for(;_e!==null;){var n=_e;if((n.flags&8772)!==0){var s=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:Cn||Gl(5,n);break;case 1:var a=n.stateNode;if(n.flags&4&&!Cn)if(s===null)a.componentDidMount();else{var c=n.elementType===n.type?s.memoizedProps:Er(n.type,s.memoizedProps);a.componentDidUpdate(c,s.memoizedState,a.__reactInternalSnapshotBeforeUpdate)}var d=n.updateQueue;d!==null&&hf(n,d,a);break;case 3:var h=n.updateQueue;if(h!==null){if(s=null,n.child!==null)switch(n.child.tag){case 5:s=n.child.stateNode;break;case 1:s=n.child.stateNode}hf(n,h,s)}break;case 5:var b=n.stateNode;if(s===null&&n.flags&4){s=b;var C=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":C.autoFocus&&s.focus();break;case"img":C.src&&(s.src=C.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var B=n.alternate;if(B!==null){var ne=B.memoizedState;if(ne!==null){var se=ne.dehydrated;se!==null&&_t(se)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(i(163))}Cn||n.flags&512&&tu(n)}catch(te){Ut(n,n.return,te)}}if(n===t){_e=null;break}if(s=n.sibling,s!==null){s.return=n.return,_e=s;break}_e=n.return}}function hh(t){for(;_e!==null;){var n=_e;if(n===t){_e=null;break}var s=n.sibling;if(s!==null){s.return=n.return,_e=s;break}_e=n.return}}function mh(t){for(;_e!==null;){var n=_e;try{switch(n.tag){case 0:case 11:case 15:var s=n.return;try{Gl(4,n)}catch(C){Ut(n,s,C)}break;case 1:var a=n.stateNode;if(typeof a.componentDidMount=="function"){var c=n.return;try{a.componentDidMount()}catch(C){Ut(n,c,C)}}var d=n.return;try{tu(n)}catch(C){Ut(n,d,C)}break;case 5:var h=n.return;try{tu(n)}catch(C){Ut(n,h,C)}}}catch(C){Ut(n,n.return,C)}if(n===t){_e=null;break}var b=n.sibling;if(b!==null){b.return=n.return,_e=b;break}_e=n.return}}var jx=Math.ceil,ql=U.ReactCurrentDispatcher,ou=U.ReactCurrentOwner,fr=U.ReactCurrentBatchConfig,ct=0,fn=null,Yt=null,wn=0,nr=0,xi=Qo(0),sn=0,ba=null,Ls=0,Kl=0,su=0,va=null,qn=null,iu=0,yi=1/0,Co=null,Yl=!1,au=null,ns=null,Ql=!1,rs=null,Xl=0,wa=0,lu=null,Jl=-1,Zl=0;function Mn(){return(ct&6)!==0?ft():Jl!==-1?Jl:Jl=ft()}function os(t){return(t.mode&1)===0?1:(ct&2)!==0&&wn!==0?wn&-wn:ix.transition!==null?(Zl===0&&(Zl=Nr()),Zl):(t=et,t!==0||(t=window.event,t=t===void 0?16:Vt(t.type)),t)}function Rr(t,n,s,a){if(50<wa)throw wa=0,lu=null,Error(i(185));tn(t,s,a),((ct&2)===0||t!==fn)&&(t===fn&&((ct&2)===0&&(Kl|=s),sn===4&&ss(t,wn)),Kn(t,a),s===1&&ct===0&&(n.mode&1)===0&&(yi=ft()+500,El&&Jo()))}function Kn(t,n){var s=t.callbackNode;zi(t,n);var a=Fo(t,t===fn?wn:0);if(a===0)s!==null&&dn(s),t.callbackNode=null,t.callbackPriority=0;else if(n=a&-a,t.callbackPriority!==n){if(s!=null&&dn(s),n===1)t.tag===0?sx(xh.bind(null,t)):tf(xh.bind(null,t)),tx(function(){(ct&6)===0&&Jo()}),s=null;else{switch(Gr(a)){case 1:s=co;break;case 4:s=Sr;break;case 16:s=Br;break;case 536870912:s=Lo;break;default:s=Br}s=kh(s,gh.bind(null,t))}t.callbackPriority=n,t.callbackNode=s}}function gh(t,n){if(Jl=-1,Zl=0,(ct&6)!==0)throw Error(i(327));var s=t.callbackNode;if(bi()&&t.callbackNode!==s)return null;var a=Fo(t,t===fn?wn:0);if(a===0)return null;if((a&30)!==0||(a&t.expiredLanes)!==0||n)n=ec(t,a);else{n=a;var c=ct;ct|=2;var d=bh();(fn!==t||wn!==n)&&(Co=null,yi=ft()+500,Os(t,n));do try{_x();break}catch(b){yh(t,b)}while(!0);_d(),ql.current=d,ct=c,Yt!==null?n=0:(fn=null,wn=0,n=sn)}if(n!==0){if(n===2&&(c=Ur(t),c!==0&&(a=c,n=cu(t,c))),n===1)throw s=ba,Os(t,0),ss(t,a),Kn(t,ft()),s;if(n===6)ss(t,a);else{if(c=t.current.alternate,(a&30)===0&&!Nx(c)&&(n=ec(t,a),n===2&&(d=Ur(t),d!==0&&(a=d,n=cu(t,d))),n===1))throw s=ba,Os(t,0),ss(t,a),Kn(t,ft()),s;switch(t.finishedWork=c,t.finishedLanes=a,n){case 0:case 1:throw Error(i(345));case 2:Fs(t,qn,Co);break;case 3:if(ss(t,a),(a&130023424)===a&&(n=iu+500-ft(),10<n)){if(Fo(t,0)!==0)break;if(c=t.suspendedLanes,(c&a)!==a){Mn(),t.pingedLanes|=t.suspendedLanes&c;break}t.timeoutHandle=md(Fs.bind(null,t,qn,Co),n);break}Fs(t,qn,Co);break;case 4:if(ss(t,a),(a&4194240)===a)break;for(n=t.eventTimes,c=-1;0<a;){var h=31-qt(a);d=1<<h,h=n[h],h>c&&(c=h),a&=~d}if(a=c,a=ft()-a,a=(120>a?120:480>a?480:1080>a?1080:1920>a?1920:3e3>a?3e3:4320>a?4320:1960*jx(a/1960))-a,10<a){t.timeoutHandle=md(Fs.bind(null,t,qn,Co),a);break}Fs(t,qn,Co);break;case 5:Fs(t,qn,Co);break;default:throw Error(i(329))}}}return Kn(t,ft()),t.callbackNode===s?gh.bind(null,t):null}function cu(t,n){var s=va;return t.current.memoizedState.isDehydrated&&(Os(t,n).flags|=256),t=ec(t,n),t!==2&&(n=qn,qn=s,n!==null&&du(n)),t}function du(t){qn===null?qn=t:qn.push.apply(qn,t)}function Nx(t){for(var n=t;;){if(n.flags&16384){var s=n.updateQueue;if(s!==null&&(s=s.stores,s!==null))for(var a=0;a<s.length;a++){var c=s[a],d=c.getSnapshot;c=c.value;try{if(!Un(d(),c))return!1}catch{return!1}}}if(s=n.child,n.subtreeFlags&16384&&s!==null)s.return=n,n=s;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ss(t,n){for(n&=~su,n&=~Kl,t.suspendedLanes|=n,t.pingedLanes&=~n,t=t.expirationTimes;0<n;){var s=31-qt(n),a=1<<s;t[s]=-1,n&=~a}}function xh(t){if((ct&6)!==0)throw Error(i(327));bi();var n=Fo(t,0);if((n&1)===0)return Kn(t,ft()),null;var s=ec(t,n);if(t.tag!==0&&s===2){var a=Ur(t);a!==0&&(n=a,s=cu(t,a))}if(s===1)throw s=ba,Os(t,0),ss(t,n),Kn(t,ft()),s;if(s===6)throw Error(i(345));return t.finishedWork=t.current.alternate,t.finishedLanes=n,Fs(t,qn,Co),Kn(t,ft()),null}function uu(t,n){var s=ct;ct|=1;try{return t(n)}finally{ct=s,ct===0&&(yi=ft()+500,El&&Jo())}}function zs(t){rs!==null&&rs.tag===0&&(ct&6)===0&&bi();var n=ct;ct|=1;var s=fr.transition,a=et;try{if(fr.transition=null,et=1,t)return t()}finally{et=a,fr.transition=s,ct=n,(ct&6)===0&&Jo()}}function pu(){nr=xi.current,Ct(xi)}function Os(t,n){t.finishedWork=null,t.finishedLanes=0;var s=t.timeoutHandle;if(s!==-1&&(t.timeoutHandle=-1,ex(s)),Yt!==null)for(s=Yt.return;s!==null;){var a=s;switch(wd(a),a.tag){case 1:a=a.type.childContextTypes,a!=null&&kl();break;case 3:hi(),Ct(Wn),Ct(kn),Pd();break;case 5:Ad(a);break;case 4:hi();break;case 13:Ct(Dt);break;case 19:Ct(Dt);break;case 10:Ed(a.type._context);break;case 22:case 23:pu()}s=s.return}if(fn=t,Yt=t=is(t.current,null),wn=nr=n,sn=0,ba=null,su=Kl=Ls=0,qn=va=null,Ts!==null){for(n=0;n<Ts.length;n++)if(s=Ts[n],a=s.interleaved,a!==null){s.interleaved=null;var c=a.next,d=s.pending;if(d!==null){var h=d.next;d.next=c,a.next=h}s.pending=a}Ts=null}return t}function yh(t,n){do{var s=Yt;try{if(_d(),zl.current=Bl,Ol){for(var a=Bt.memoizedState;a!==null;){var c=a.queue;c!==null&&(c.pending=null),a=a.next}Ol=!1}if(Ms=0,pn=on=Bt=null,fa=!1,ha=0,ou.current=null,s===null||s.return===null){sn=1,ba=n,Yt=null;break}e:{var d=t,h=s.return,b=s,C=n;if(n=wn,b.flags|=32768,C!==null&&typeof C=="object"&&typeof C.then=="function"){var B=C,ne=b,se=ne.tag;if((ne.mode&1)===0&&(se===0||se===11||se===15)){var te=ne.alternate;te?(ne.updateQueue=te.updateQueue,ne.memoizedState=te.memoizedState,ne.lanes=te.lanes):(ne.updateQueue=null,ne.memoizedState=null)}var Se=Uf(h);if(Se!==null){Se.flags&=-257,Wf(Se,h,b,d,n),Se.mode&1&&Hf(d,B,n),n=Se,C=B;var Ee=n.updateQueue;if(Ee===null){var Ce=new Set;Ce.add(C),n.updateQueue=Ce}else Ee.add(C);break e}else{if((n&1)===0){Hf(d,B,n),fu();break e}C=Error(i(426))}}else if(zt&&b.mode&1){var Gt=Uf(h);if(Gt!==null){(Gt.flags&65536)===0&&(Gt.flags|=256),Wf(Gt,h,b,d,n),Nd(mi(C,b));break e}}d=C=mi(C,b),sn!==4&&(sn=2),va===null?va=[d]:va.push(d),d=h;do{switch(d.tag){case 3:d.flags|=65536,n&=-n,d.lanes|=n;var T=Df(d,C,n);ff(d,T);break e;case 1:b=C;var $=d.type,O=d.stateNode;if((d.flags&128)===0&&(typeof $.getDerivedStateFromError=="function"||O!==null&&typeof O.componentDidCatch=="function"&&(ns===null||!ns.has(O)))){d.flags|=65536,n&=-n,d.lanes|=n;var pe=Bf(d,b,n);ff(d,pe);break e}}d=d.return}while(d!==null)}wh(s)}catch(Re){n=Re,Yt===s&&s!==null&&(Yt=s=s.return);continue}break}while(!0)}function bh(){var t=ql.current;return ql.current=Bl,t===null?Bl:t}function fu(){(sn===0||sn===3||sn===2)&&(sn=4),fn===null||(Ls&268435455)===0&&(Kl&268435455)===0||ss(fn,wn)}function ec(t,n){var s=ct;ct|=2;var a=bh();(fn!==t||wn!==n)&&(Co=null,Os(t,n));do try{kx();break}catch(c){yh(t,c)}while(!0);if(_d(),ct=s,ql.current=a,Yt!==null)throw Error(i(261));return fn=null,wn=0,sn}function kx(){for(;Yt!==null;)vh(Yt)}function _x(){for(;Yt!==null&&!lo();)vh(Yt)}function vh(t){var n=Nh(t.alternate,t,nr);t.memoizedProps=t.pendingProps,n===null?wh(t):Yt=n,ou.current=null}function wh(t){var n=t;do{var s=n.alternate;if(t=n.return,(n.flags&32768)===0){if(s=yx(s,n,nr),s!==null){Yt=s;return}}else{if(s=bx(s,n),s!==null){s.flags&=32767,Yt=s;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{sn=6,Yt=null;return}}if(n=n.sibling,n!==null){Yt=n;return}Yt=n=t}while(n!==null);sn===0&&(sn=5)}function Fs(t,n,s){var a=et,c=fr.transition;try{fr.transition=null,et=1,Ex(t,n,s,a)}finally{fr.transition=c,et=a}return null}function Ex(t,n,s,a){do bi();while(rs!==null);if((ct&6)!==0)throw Error(i(327));s=t.finishedWork;var c=t.finishedLanes;if(s===null)return null;if(t.finishedWork=null,t.finishedLanes=0,s===t.current)throw Error(i(177));t.callbackNode=null,t.callbackPriority=0;var d=s.lanes|s.childLanes;if(bs(t,d),t===fn&&(Yt=fn=null,wn=0),(s.subtreeFlags&2064)===0&&(s.flags&2064)===0||Ql||(Ql=!0,kh(Br,function(){return bi(),null})),d=(s.flags&15990)!==0,(s.subtreeFlags&15990)!==0||d){d=fr.transition,fr.transition=null;var h=et;et=1;var b=ct;ct|=4,ou.current=null,wx(t,s),uh(s,t),xl(fd),Tn=!!pd,fd=pd=null,t.current=s,Sx(s),Dr(),ct=b,et=h,fr.transition=d}else t.current=s;if(Ql&&(Ql=!1,rs=t,Xl=c),d=t.pendingLanes,d===0&&(ns=null),ys(s.stateNode),Kn(t,ft()),n!==null)for(a=t.onRecoverableError,s=0;s<n.length;s++)c=n[s],a(c.value,{componentStack:c.stack,digest:c.digest});if(Yl)throw Yl=!1,t=au,au=null,t;return(Xl&1)!==0&&t.tag!==0&&bi(),d=t.pendingLanes,(d&1)!==0?t===lu?wa++:(wa=0,lu=t):wa=0,Jo(),null}function bi(){if(rs!==null){var t=Gr(Xl),n=fr.transition,s=et;try{if(fr.transition=null,et=16>t?16:t,rs===null)var a=!1;else{if(t=rs,rs=null,Xl=0,(ct&6)!==0)throw Error(i(331));var c=ct;for(ct|=4,_e=t.current;_e!==null;){var d=_e,h=d.child;if((_e.flags&16)!==0){var b=d.deletions;if(b!==null){for(var C=0;C<b.length;C++){var B=b[C];for(_e=B;_e!==null;){var ne=_e;switch(ne.tag){case 0:case 11:case 15:ya(8,ne,d)}var se=ne.child;if(se!==null)se.return=ne,_e=se;else for(;_e!==null;){ne=_e;var te=ne.sibling,Se=ne.return;if(ih(ne),ne===B){_e=null;break}if(te!==null){te.return=Se,_e=te;break}_e=Se}}}var Ee=d.alternate;if(Ee!==null){var Ce=Ee.child;if(Ce!==null){Ee.child=null;do{var Gt=Ce.sibling;Ce.sibling=null,Ce=Gt}while(Ce!==null)}}_e=d}}if((d.subtreeFlags&2064)!==0&&h!==null)h.return=d,_e=h;else e:for(;_e!==null;){if(d=_e,(d.flags&2048)!==0)switch(d.tag){case 0:case 11:case 15:ya(9,d,d.return)}var T=d.sibling;if(T!==null){T.return=d.return,_e=T;break e}_e=d.return}}var $=t.current;for(_e=$;_e!==null;){h=_e;var O=h.child;if((h.subtreeFlags&2064)!==0&&O!==null)O.return=h,_e=O;else e:for(h=$;_e!==null;){if(b=_e,(b.flags&2048)!==0)try{switch(b.tag){case 0:case 11:case 15:Gl(9,b)}}catch(Re){Ut(b,b.return,Re)}if(b===h){_e=null;break e}var pe=b.sibling;if(pe!==null){pe.return=b.return,_e=pe;break e}_e=b.return}}if(ct=c,Jo(),xn&&typeof xn.onPostCommitFiberRoot=="function")try{xn.onPostCommitFiberRoot(Hr,t)}catch{}a=!0}return a}finally{et=s,fr.transition=n}}return!1}function Sh(t,n,s){n=mi(s,n),n=Df(t,n,1),t=es(t,n,1),n=Mn(),t!==null&&(tn(t,1,n),Kn(t,n))}function Ut(t,n,s){if(t.tag===3)Sh(t,t,s);else for(;n!==null;){if(n.tag===3){Sh(n,t,s);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(ns===null||!ns.has(a))){t=mi(s,t),t=Bf(n,t,1),n=es(n,t,1),t=Mn(),n!==null&&(tn(n,1,t),Kn(n,t));break}}n=n.return}}function Cx(t,n,s){var a=t.pingCache;a!==null&&a.delete(n),n=Mn(),t.pingedLanes|=t.suspendedLanes&s,fn===t&&(wn&s)===s&&(sn===4||sn===3&&(wn&130023424)===wn&&500>ft()-iu?Os(t,0):su|=s),Kn(t,n)}function jh(t,n){n===0&&((t.mode&1)===0?n=1:(n=uo,uo<<=1,(uo&130023424)===0&&(uo=4194304)));var s=Mn();t=ko(t,n),t!==null&&(tn(t,n,s),Kn(t,s))}function $x(t){var n=t.memoizedState,s=0;n!==null&&(s=n.retryLane),jh(t,s)}function Rx(t,n){var s=0;switch(t.tag){case 13:var a=t.stateNode,c=t.memoizedState;c!==null&&(s=c.retryLane);break;case 19:a=t.stateNode;break;default:throw Error(i(314))}a!==null&&a.delete(n),jh(t,s)}var Nh;Nh=function(t,n,s){if(t!==null)if(t.memoizedProps!==n.pendingProps||Wn.current)Gn=!0;else{if((t.lanes&s)===0&&(n.flags&128)===0)return Gn=!1,xx(t,n,s);Gn=(t.flags&131072)!==0}else Gn=!1,zt&&(n.flags&1048576)!==0&&nf(n,$l,n.index);switch(n.lanes=0,n.tag){case 2:var a=n.type;Wl(t,n),t=n.pendingProps;var c=ai(n,kn.current);fi(n,s),c=zd(null,n,a,t,c,s);var d=Od();return n.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,Vn(a)?(d=!0,_l(n)):d=!1,n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,Rd(n),c.updater=Hl,n.stateNode=c,c._reactInternals=n,Wd(n,a,t,s),n=Kd(null,n,a,!0,d,s)):(n.tag=0,zt&&d&&vd(n),Pn(null,n,c,s),n=n.child),n;case 16:a=n.elementType;e:{switch(Wl(t,n),t=n.pendingProps,c=a._init,a=c(a._payload),n.type=a,c=n.tag=Ax(a),t=Er(a,t),c){case 0:n=qd(null,n,a,t,s);break e;case 1:n=Qf(null,n,a,t,s);break e;case 11:n=Vf(null,n,a,t,s);break e;case 14:n=Gf(null,n,a,Er(a.type,t),s);break e}throw Error(i(306,a,""))}return n;case 0:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:Er(a,c),qd(t,n,a,c,s);case 1:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:Er(a,c),Qf(t,n,a,c,s);case 3:e:{if(Xf(n),t===null)throw Error(i(387));a=n.pendingProps,d=n.memoizedState,c=d.element,pf(t,n),Ml(n,a,null,s);var h=n.memoizedState;if(a=h.element,d.isDehydrated)if(d={element:a,isDehydrated:!1,cache:h.cache,pendingSuspenseBoundaries:h.pendingSuspenseBoundaries,transitions:h.transitions},n.updateQueue.baseState=d,n.memoizedState=d,n.flags&256){c=mi(Error(i(423)),n),n=Jf(t,n,a,s,c);break e}else if(a!==c){c=mi(Error(i(424)),n),n=Jf(t,n,a,s,c);break e}else for(tr=Yo(n.stateNode.containerInfo.firstChild),er=n,zt=!0,_r=null,s=df(n,null,a,s),n.child=s;s;)s.flags=s.flags&-3|4096,s=s.sibling;else{if(di(),a===c){n=Eo(t,n,s);break e}Pn(t,n,a,s)}n=n.child}return n;case 5:return mf(n),t===null&&jd(n),a=n.type,c=n.pendingProps,d=t!==null?t.memoizedProps:null,h=c.children,hd(a,c)?h=null:d!==null&&hd(a,d)&&(n.flags|=32),Yf(t,n),Pn(t,n,h,s),n.child;case 6:return t===null&&jd(n),null;case 13:return Zf(t,n,s);case 4:return Id(n,n.stateNode.containerInfo),a=n.pendingProps,t===null?n.child=ui(n,null,a,s):Pn(t,n,a,s),n.child;case 11:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:Er(a,c),Vf(t,n,a,c,s);case 7:return Pn(t,n,n.pendingProps,s),n.child;case 8:return Pn(t,n,n.pendingProps.children,s),n.child;case 12:return Pn(t,n,n.pendingProps.children,s),n.child;case 10:e:{if(a=n.type._context,c=n.pendingProps,d=n.memoizedProps,h=c.value,St(Al,a._currentValue),a._currentValue=h,d!==null)if(Un(d.value,h)){if(d.children===c.children&&!Wn.current){n=Eo(t,n,s);break e}}else for(d=n.child,d!==null&&(d.return=n);d!==null;){var b=d.dependencies;if(b!==null){h=d.child;for(var C=b.firstContext;C!==null;){if(C.context===a){if(d.tag===1){C=_o(-1,s&-s),C.tag=2;var B=d.updateQueue;if(B!==null){B=B.shared;var ne=B.pending;ne===null?C.next=C:(C.next=ne.next,ne.next=C),B.pending=C}}d.lanes|=s,C=d.alternate,C!==null&&(C.lanes|=s),Cd(d.return,s,n),b.lanes|=s;break}C=C.next}}else if(d.tag===10)h=d.type===n.type?null:d.child;else if(d.tag===18){if(h=d.return,h===null)throw Error(i(341));h.lanes|=s,b=h.alternate,b!==null&&(b.lanes|=s),Cd(h,s,n),h=d.sibling}else h=d.child;if(h!==null)h.return=d;else for(h=d;h!==null;){if(h===n){h=null;break}if(d=h.sibling,d!==null){d.return=h.return,h=d;break}h=h.return}d=h}Pn(t,n,c.children,s),n=n.child}return n;case 9:return c=n.type,a=n.pendingProps.children,fi(n,s),c=ur(c),a=a(c),n.flags|=1,Pn(t,n,a,s),n.child;case 14:return a=n.type,c=Er(a,n.pendingProps),c=Er(a.type,c),Gf(t,n,a,c,s);case 15:return qf(t,n,n.type,n.pendingProps,s);case 17:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:Er(a,c),Wl(t,n),n.tag=1,Vn(a)?(t=!0,_l(n)):t=!1,fi(n,s),Of(n,a,c),Wd(n,a,c,s),Kd(null,n,a,!0,t,s);case 19:return th(t,n,s);case 22:return Kf(t,n,s)}throw Error(i(156,n.tag))};function kh(t,n){return xs(t,n)}function Ix(t,n,s,a){this.tag=t,this.key=s,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function hr(t,n,s,a){return new Ix(t,n,s,a)}function hu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ax(t){if(typeof t=="function")return hu(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Oe)return 11;if(t===ut)return 14}return 2}function is(t,n){var s=t.alternate;return s===null?(s=hr(t.tag,n,t.key,t.mode),s.elementType=t.elementType,s.type=t.type,s.stateNode=t.stateNode,s.alternate=t,t.alternate=s):(s.pendingProps=n,s.type=t.type,s.flags=0,s.subtreeFlags=0,s.deletions=null),s.flags=t.flags&14680064,s.childLanes=t.childLanes,s.lanes=t.lanes,s.child=t.child,s.memoizedProps=t.memoizedProps,s.memoizedState=t.memoizedState,s.updateQueue=t.updateQueue,n=t.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},s.sibling=t.sibling,s.index=t.index,s.ref=t.ref,s}function tc(t,n,s,a,c,d){var h=2;if(a=t,typeof t=="function")hu(t)&&(h=1);else if(typeof t=="string")h=5;else e:switch(t){case Z:return Ds(s.children,c,d,n);case be:h=8,c|=8;break;case P:return t=hr(12,s,n,c|2),t.elementType=P,t.lanes=d,t;case ie:return t=hr(13,s,n,c),t.elementType=ie,t.lanes=d,t;case Fe:return t=hr(19,s,n,c),t.elementType=Fe,t.lanes=d,t;case Te:return nc(s,c,d,n);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case qe:h=10;break e;case we:h=9;break e;case Oe:h=11;break e;case ut:h=14;break e;case F:h=16,a=null;break e}throw Error(i(130,t==null?t:typeof t,""))}return n=hr(h,s,n,c),n.elementType=t,n.type=a,n.lanes=d,n}function Ds(t,n,s,a){return t=hr(7,t,a,n),t.lanes=s,t}function nc(t,n,s,a){return t=hr(22,t,a,n),t.elementType=Te,t.lanes=s,t.stateNode={isHidden:!1},t}function mu(t,n,s){return t=hr(6,t,null,n),t.lanes=s,t}function gu(t,n,s){return n=hr(4,t.children!==null?t.children:[],t.key,n),n.lanes=s,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}function Tx(t,n,s,a,c){this.tag=n,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Wr(0),this.expirationTimes=Wr(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Wr(0),this.identifierPrefix=a,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function xu(t,n,s,a,c,d,h,b,C){return t=new Tx(t,n,s,b,C),n===1?(n=1,d===!0&&(n|=8)):n=0,d=hr(3,null,null,n),t.current=d,d.stateNode=t,d.memoizedState={element:a,isDehydrated:s,cache:null,transitions:null,pendingSuspenseBoundaries:null},Rd(d),t}function Px(t,n,s){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:fe,key:a==null?null:""+a,children:t,containerInfo:n,implementation:s}}function _h(t){if(!t)return Xo;t=t._reactInternals;e:{if(st(t)!==t||t.tag!==1)throw Error(i(170));var n=t;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(Vn(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(i(171))}if(t.tag===1){var s=t.type;if(Vn(s))return Zp(t,s,n)}return n}function Eh(t,n,s,a,c,d,h,b,C){return t=xu(s,a,!0,t,c,d,h,b,C),t.context=_h(null),s=t.current,a=Mn(),c=os(s),d=_o(a,c),d.callback=n??null,es(s,d,c),t.current.lanes=c,tn(t,c,a),Kn(t,a),t}function rc(t,n,s,a){var c=n.current,d=Mn(),h=os(c);return s=_h(s),n.context===null?n.context=s:n.pendingContext=s,n=_o(d,h),n.payload={element:t},a=a===void 0?null:a,a!==null&&(n.callback=a),t=es(c,n,h),t!==null&&(Rr(t,c,h,d),Pl(t,c,h)),h}function oc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Ch(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var s=t.retryLane;t.retryLane=s!==0&&s<n?s:n}}function yu(t,n){Ch(t,n),(t=t.alternate)&&Ch(t,n)}function Mx(){return null}var $h=typeof reportError=="function"?reportError:function(t){console.error(t)};function bu(t){this._internalRoot=t}sc.prototype.render=bu.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(i(409));rc(t,n,null,null)},sc.prototype.unmount=bu.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;zs(function(){rc(null,t,null,null)}),n[wo]=null}};function sc(t){this._internalRoot=t}sc.prototype.unstable_scheduleHydration=function(t){if(t){var n=ws();t={blockedOn:null,target:t,priority:n};for(var s=0;s<re.length&&n!==0&&n<re[s].priority;s++);re.splice(s,0,t),s===0&&Xe(t)}};function vu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function ic(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Rh(){}function Lx(t,n,s,a,c){if(c){if(typeof a=="function"){var d=a;a=function(){var B=oc(h);d.call(B)}}var h=Eh(n,a,t,0,null,!1,!1,"",Rh);return t._reactRootContainer=h,t[wo]=h.current,sa(t.nodeType===8?t.parentNode:t),zs(),h}for(;c=t.lastChild;)t.removeChild(c);if(typeof a=="function"){var b=a;a=function(){var B=oc(C);b.call(B)}}var C=xu(t,0,!1,null,null,!1,!1,"",Rh);return t._reactRootContainer=C,t[wo]=C.current,sa(t.nodeType===8?t.parentNode:t),zs(function(){rc(n,C,s,a)}),C}function ac(t,n,s,a,c){var d=s._reactRootContainer;if(d){var h=d;if(typeof c=="function"){var b=c;c=function(){var C=oc(h);b.call(C)}}rc(n,h,t,c)}else h=Lx(s,n,t,c,a);return oc(h)}On=function(t){switch(t.tag){case 3:var n=t.stateNode;if(n.current.memoizedState.isDehydrated){var s=An(n.pendingLanes);s!==0&&(Vr(n,s|1),Kn(n,ft()),(ct&6)===0&&(yi=ft()+500,Jo()))}break;case 13:zs(function(){var a=ko(t,1);if(a!==null){var c=Mn();Rr(a,t,1,c)}}),yu(t,1)}},Do=function(t){if(t.tag===13){var n=ko(t,134217728);if(n!==null){var s=Mn();Rr(n,t,134217728,s)}yu(t,134217728)}},vs=function(t){if(t.tag===13){var n=os(t),s=ko(t,n);if(s!==null){var a=Mn();Rr(s,t,n,a)}yu(t,n)}},ws=function(){return et},po=function(t,n){var s=et;try{return et=t,n()}finally{et=s}},K=function(t,n,s){switch(n){case"input":if(Ve(t,s),n=s.name,s.type==="radio"&&n!=null){for(s=t;s.parentNode;)s=s.parentNode;for(s=s.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<s.length;n++){var a=s[n];if(a!==t&&a.form===t.form){var c=Nl(a);if(!c)throw Error(i(90));vt(a),Ve(a,c)}}}break;case"textarea":jn(t,s);break;case"select":n=s.value,n!=null&&jt(t,!!s.multiple,n,!1)}},br=uu,so=zs;var zx={usingClientEntryPoint:!1,Events:[la,si,Nl,rr,oo,uu]},Sa={findFiberByHostInstance:$s,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Ox={bundleType:Sa.bundleType,version:Sa.version,rendererPackageName:Sa.rendererPackageName,rendererConfig:Sa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:U.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=ao(t),t===null?null:t.stateNode},findFiberByHostInstance:Sa.findFiberByHostInstance||Mx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var lc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!lc.isDisabled&&lc.supportsFiber)try{Hr=lc.inject(Ox),xn=lc}catch{}}return Yn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=zx,Yn.createPortal=function(t,n){var s=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!vu(n))throw Error(i(200));return Px(t,n,null,s)},Yn.createRoot=function(t,n){if(!vu(t))throw Error(i(299));var s=!1,a="",c=$h;return n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(c=n.onRecoverableError)),n=xu(t,1,!1,null,null,s,!1,a,c),t[wo]=n.current,sa(t.nodeType===8?t.parentNode:t),new bu(n)},Yn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(i(188)):(t=Object.keys(t).join(","),Error(i(268,t)));return t=ao(n),t=t===null?null:t.stateNode,t},Yn.flushSync=function(t){return zs(t)},Yn.hydrate=function(t,n,s){if(!ic(n))throw Error(i(200));return ac(null,t,n,!0,s)},Yn.hydrateRoot=function(t,n,s){if(!vu(t))throw Error(i(405));var a=s!=null&&s.hydratedSources||null,c=!1,d="",h=$h;if(s!=null&&(s.unstable_strictMode===!0&&(c=!0),s.identifierPrefix!==void 0&&(d=s.identifierPrefix),s.onRecoverableError!==void 0&&(h=s.onRecoverableError)),n=Eh(n,null,t,1,s??null,c,!1,d,h),t[wo]=n.current,sa(t),a)for(t=0;t<a.length;t++)s=a[t],c=s._getVersion,c=c(s._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[s,c]:n.mutableSourceEagerHydrationData.push(s,c);return new sc(n)},Yn.render=function(t,n,s){if(!ic(n))throw Error(i(200));return ac(null,t,n,!1,s)},Yn.unmountComponentAtNode=function(t){if(!ic(t))throw Error(i(40));return t._reactRootContainer?(zs(function(){ac(null,null,t,!1,function(){t._reactRootContainer=null,t[wo]=null})}),!0):!1},Yn.unstable_batchedUpdates=uu,Yn.unstable_renderSubtreeIntoContainer=function(t,n,s,a){if(!ic(s))throw Error(i(200));if(t==null||t._reactInternals===void 0)throw Error(i(38));return ac(t,n,s,!1,a)},Yn.version="18.3.1-next-f1338f8080-20240426",Yn}var Fh;function Yx(){if(Fh)return ju.exports;Fh=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(o){console.error(o)}}return e(),ju.exports=Kx(),ju.exports}var Dh;function Qx(){if(Dh)return cc;Dh=1;var e=Yx();return cc.createRoot=e.createRoot,cc.hydrateRoot=e.hydrateRoot,cc}var Xx=Qx();const Jx="modulepreload",Zx=function(e){return"/"+e},Bh={},ms=function(o,i,l){let u=Promise.resolve();if(i&&i.length>0){let m=function(G){return Promise.all(G.map(L=>Promise.resolve(L).then(D=>({status:"fulfilled",value:D}),D=>({status:"rejected",reason:D}))))};document.getElementsByTagName("link");const v=document.querySelector("meta[property=csp-nonce]"),w=(v==null?void 0:v.nonce)||(v==null?void 0:v.getAttribute("nonce"));u=m(i.map(G=>{if(G=Zx(G),G in Bh)return;Bh[G]=!0;const L=G.endsWith(".css"),D=L?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${G}"]${D}`))return;const X=document.createElement("link");if(X.rel=L?"stylesheet":Jx,L||(X.as="script"),X.crossOrigin="",X.href=G,w&&X.setAttribute("nonce",w),document.head.appendChild(X),L)return new Promise((ye,ee)=>{X.addEventListener("load",ye),X.addEventListener("error",()=>ee(new Error(`Unable to preload CSS for ${G}`)))})}))}function f(m){const v=new Event("vite:preloadError",{cancelable:!0});if(v.payload=m,window.dispatchEvent(v),!v.defaultPrevented)throw m}return u.then(m=>{for(const v of m||[])v.status==="rejected"&&f(v.reason);return o().catch(f)})};var $t="-ms-",Ua="-moz-",pt="-webkit-",Xm="comm",Kc="rule",Ep="decl",e0="@import",t0="@namespace",Jm="@keyframes",n0="@layer",Zm=Math.abs,Cp=String.fromCharCode,ip=Object.assign;function r0(e,o){return an(e,0)^45?(((o<<2^an(e,0))<<2^an(e,1))<<2^an(e,2))<<2^an(e,3):0}function eg(e){return e.trim()}function Ao(e,o){return(e=o.exec(e))?e[0]:e}function Je(e,o,i){return e.replace(o,i)}function Nc(e,o,i){return e.indexOf(o,i)}function an(e,o){return e.charCodeAt(o)|0}function qs(e,o,i){return e.slice(o,i)}function Ir(e){return e.length}function tg(e){return e.length}function La(e,o){return o.push(e),e}function o0(e,o){return e.map(o).join("")}function Hh(e,o){return e.filter(function(i){return!Ao(i,o)})}var Yc=1,Ii=1,ng=0,yr=0,Qt=0,Pi="";function Qc(e,o,i,l,u,f,m,v){return{value:e,root:o,parent:i,type:l,props:u,children:f,line:Yc,column:Ii,length:m,return:"",siblings:v}}function cs(e,o){return ip(Qc("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},o)}function vi(e){for(;e.root;)e=cs(e.root,{children:[e]});La(e,e.siblings)}function s0(){return Qt}function i0(){return Qt=yr>0?an(Pi,--yr):0,Ii--,Qt===10&&(Ii=1,Yc--),Qt}function Mr(){return Qt=yr<ng?an(Pi,yr++):0,Ii++,Qt===10&&(Ii=1,Yc++),Qt}function us(){return an(Pi,yr)}function kc(){return yr}function Xc(e,o){return qs(Pi,e,o)}function qa(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function a0(e){return Yc=Ii=1,ng=Ir(Pi=e),yr=0,[]}function l0(e){return Pi="",e}function _u(e){return eg(Xc(yr-1,ap(e===91?e+2:e===40?e+1:e)))}function c0(e){for(;(Qt=us())&&Qt<33;)Mr();return qa(e)>2||qa(Qt)>3?"":" "}function d0(e,o){for(;--o&&Mr()&&!(Qt<48||Qt>102||Qt>57&&Qt<65||Qt>70&&Qt<97););return Xc(e,kc()+(o<6&&us()==32&&Mr()==32))}function ap(e){for(;Mr();)switch(Qt){case e:return yr;case 34:case 39:e!==34&&e!==39&&ap(Qt);break;case 40:e===41&&ap(e);break;case 92:Mr();break}return yr}function u0(e,o){for(;Mr()&&e+Qt!==57;)if(e+Qt===84&&us()===47)break;return"/*"+Xc(o,yr-1)+"*"+Cp(e===47?e:Mr())}function p0(e){for(;!qa(us());)Mr();return Xc(e,yr)}function f0(e){return l0(_c("",null,null,null,[""],e=a0(e),0,[0],e))}function _c(e,o,i,l,u,f,m,v,w){for(var G=0,L=0,D=m,X=0,ye=0,ee=0,J=1,z=1,Q=1,_=0,R="",U=u,W=f,fe=l,Z=R;z;)switch(ee=_,_=Mr()){case 40:if(ee!=108&&an(Z,D-1)==58){Nc(Z+=Je(_u(_),"&","&\f"),"&\f",Zm(G?v[G-1]:0))!=-1&&(Q=-1);break}case 34:case 39:case 91:Z+=_u(_);break;case 9:case 10:case 13:case 32:Z+=c0(ee);break;case 92:Z+=d0(kc()-1,7);continue;case 47:switch(us()){case 42:case 47:La(h0(u0(Mr(),kc()),o,i,w),w),(qa(ee||1)==5||qa(us()||1)==5)&&Ir(Z)&&qs(Z,-1,void 0)!==" "&&(Z+=" ");break;default:Z+="/"}break;case 123*J:v[G++]=Ir(Z)*Q;case 125*J:case 59:case 0:switch(_){case 0:case 125:z=0;case 59+L:Q==-1&&(Z=Je(Z,/\f/g,"")),ye>0&&(Ir(Z)-D||J===0&&ee===47)&&La(ye>32?Wh(Z+";",l,i,D-1,w):Wh(Je(Z," ","")+";",l,i,D-2,w),w);break;case 59:Z+=";";default:if(La(fe=Uh(Z,o,i,G,L,u,v,R,U=[],W=[],D,f),f),_===123)if(L===0)_c(Z,o,fe,fe,U,f,D,v,W);else{switch(X){case 99:if(an(Z,3)===110)break;case 108:if(an(Z,2)===97)break;default:L=0;case 100:case 109:case 115:}L?_c(e,fe,fe,l&&La(Uh(e,fe,fe,0,0,u,v,R,u,U=[],D,W),W),u,W,D,v,l?U:W):_c(Z,fe,fe,fe,[""],W,0,v,W)}}G=L=ye=0,J=Q=1,R=Z="",D=m;break;case 58:D=1+Ir(Z),ye=ee;default:if(J<1){if(_==123)--J;else if(_==125&&J++==0&&i0()==125)continue}switch(Z+=Cp(_),_*J){case 38:Q=L>0?1:(Z+="\f",-1);break;case 44:v[G++]=(Ir(Z)-1)*Q,Q=1;break;case 64:us()===45&&(Z+=_u(Mr())),X=us(),L=D=Ir(R=Z+=p0(kc())),_++;break;case 45:ee===45&&Ir(Z)==2&&(J=0)}}return f}function Uh(e,o,i,l,u,f,m,v,w,G,L,D){for(var X=u-1,ye=u===0?f:[""],ee=tg(ye),J=0,z=0,Q=0;J<l;++J)for(var _=0,R=qs(e,X+1,X=Zm(z=m[J])),U=e;_<ee;++_)(U=eg(z>0?ye[_]+" "+R:Je(R,/&\f/g,ye[_])))&&(w[Q++]=U);return Qc(e,o,i,u===0?Kc:v,w,G,L,D)}function h0(e,o,i,l){return Qc(e,o,i,Xm,Cp(s0()),qs(e,2,-2),0,l)}function Wh(e,o,i,l,u){return Qc(e,o,i,Ep,qs(e,0,l),qs(e,l+1,-1),l,u)}function rg(e,o,i){switch(r0(e,o)){case 5103:return pt+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return pt+e+e;case 4855:return pt+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return Ua+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return pt+e+Ua+e+$t+e+e;case 5936:switch(an(e,o+11)){case 114:return pt+e+$t+Je(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return pt+e+$t+Je(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return pt+e+$t+Je(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return pt+e+$t+e+e;case 6165:return pt+e+$t+"flex-"+e+e;case 5187:return pt+e+Je(e,/(\w+).+(:[^]+)/,pt+"box-$1$2"+$t+"flex-$1$2")+e;case 5443:return pt+e+$t+"flex-item-"+Je(e,/flex-|-self/g,"")+(Ao(e,/flex-|baseline/)?"":$t+"grid-row-"+Je(e,/flex-|-self/g,""))+e;case 4675:return pt+e+$t+"flex-line-pack"+Je(e,/align-content|flex-|-self/g,"")+e;case 5548:return pt+e+$t+Je(e,"shrink","negative")+e;case 5292:return pt+e+$t+Je(e,"basis","preferred-size")+e;case 6060:return pt+"box-"+Je(e,"-grow","")+pt+e+$t+Je(e,"grow","positive")+e;case 4554:return pt+Je(e,/([^-])(transform)/g,"$1"+pt+"$2")+e;case 6187:return Je(Je(Je(e,/(zoom-|grab)/,pt+"$1"),/(image-set)/,pt+"$1"),e,"")+e;case 5495:case 3959:return Je(e,/(image-set\([^]*)/,pt+"$1$`$1");case 4968:return Je(Je(e,/(.+:)(flex-)?(.*)/,pt+"box-pack:$3"+$t+"flex-pack:$3"),/space-between/,"justify")+pt+e+e;case 4200:if(!Ao(e,/flex-|baseline/))return $t+"grid-column-align"+qs(e,o)+e;break;case 2592:case 3360:return $t+Je(e,"template-","")+e;case 4384:case 3616:return i&&i.some(function(l,u){return o=u,Ao(l.props,/grid-\w+-end/)})?~Nc(e+(i=i[o].value),"span",0)?e:$t+Je(e,"-start","")+e+$t+"grid-row-span:"+(~Nc(i,"span",0)?Ao(i,/\d+/):+Ao(i,/\d+/)-+Ao(e,/\d+/))+";":$t+Je(e,"-start","")+e;case 4896:case 4128:return i&&i.some(function(l){return Ao(l.props,/grid-\w+-start/)})?e:$t+Je(Je(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return Je(e,/(.+)-inline(.+)/,pt+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Ir(e)-1-o>6)switch(an(e,o+1)){case 109:if(an(e,o+4)!==45)break;case 102:return Je(e,/(.+:)(.+)-([^]+)/,"$1"+pt+"$2-$3$1"+Ua+(an(e,o+3)==108?"$3":"$2-$3"))+e;case 115:return~Nc(e,"stretch",0)?rg(Je(e,"stretch","fill-available"),o,i)+e:e}break;case 5152:case 5920:return Je(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(l,u,f,m,v,w,G){return $t+u+":"+f+G+(m?$t+u+"-span:"+(v?w:+w-+f)+G:"")+e});case 4949:if(an(e,o+6)===121)return Je(e,":",":"+pt)+e;break;case 6444:switch(an(e,an(e,14)===45?18:11)){case 120:return Je(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+pt+(an(e,14)===45?"inline-":"")+"box$3$1"+pt+"$2$3$1"+$t+"$2box$3")+e;case 100:return Je(e,":",":"+$t)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Je(e,"scroll-","scroll-snap-")+e}return e}function Fc(e,o){for(var i="",l=0;l<e.length;l++)i+=o(e[l],l,e,o)||"";return i}function m0(e,o,i,l){switch(e.type){case n0:if(e.children.length)break;case e0:case t0:case Ep:return e.return=e.return||e.value;case Xm:return"";case Jm:return e.return=e.value+"{"+Fc(e.children,l)+"}";case Kc:if(!Ir(e.value=e.props.join(",")))return""}return Ir(i=Fc(e.children,l))?e.return=e.value+"{"+i+"}":""}function g0(e){var o=tg(e);return function(i,l,u,f){for(var m="",v=0;v<o;v++)m+=e[v](i,l,u,f)||"";return m}}function x0(e){return function(o){o.root||(o=o.return)&&e(o)}}function y0(e,o,i,l){if(e.length>-1&&!e.return)switch(e.type){case Ep:e.return=rg(e.value,e.length,i);return;case Jm:return Fc([cs(e,{value:Je(e.value,"@","@"+pt)})],l);case Kc:if(e.length)return o0(i=e.props,function(u){switch(Ao(u,l=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":vi(cs(e,{props:[Je(u,/:(read-\w+)/,":"+Ua+"$1")]})),vi(cs(e,{props:[u]})),ip(e,{props:Hh(i,l)});break;case"::placeholder":vi(cs(e,{props:[Je(u,/:(plac\w+)/,":"+pt+"input-$1")]})),vi(cs(e,{props:[Je(u,/:(plac\w+)/,":"+Ua+"$1")]})),vi(cs(e,{props:[Je(u,/:(plac\w+)/,$t+"input-$1")]})),vi(cs(e,{props:[u]})),ip(e,{props:Hh(i,l)});break}return""})}}var $i={};function Po(e,...o){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${o.length>0?` Args: ${o.join(", ")}`:""}`)}var Eu,Cu;const Ai=typeof process<"u"&&$i!==void 0&&($i.REACT_APP_SC_ATTR||$i.SC_ATTR)||"data-styled",og="active",sg="data-styled-version",Jc="6.6.0",$p=`/*!sc*/
`,Wa=typeof window<"u"&&typeof document<"u";if(!ln.createContext)throw Po(19);function Vh(e){if(typeof process<"u"&&$i!==void 0){const o=$i[e];if(o!==void 0&&o!=="")return o!=="false"}}const b0=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(Cu=(Eu=Vh("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&Eu!==void 0?Eu:Vh("SC_DISABLE_SPEEDY"))!==null&&Cu!==void 0?Cu:typeof process<"u"&&$i!==void 0&&!1),ig="sc-keyframes-",v0={};let Ec=new Map,Dc=new Map,Cc=1;const za=e=>{if(Ec.has(e))return Ec.get(e);for(;Dc.has(Cc);)Cc++;const o=Cc++;return Ec.set(e,o),Dc.set(o,e),o},w0=e=>Dc.get(e),S0=(e,o)=>{Cc=o+1,Ec.set(e,o),Dc.set(o,e)},Rp=Object.freeze([]),Ti=Object.freeze({});function ag(e,o,i=Ti){return e.theme!==i.theme&&e.theme||o||i.theme}const j0=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,N0=/(^-|-$)/g;function lg(e){return e.replace(j0,"-").replace(N0,"")}const k0=/(a)(d)/gi,Gh=e=>String.fromCharCode(e+(e>25?39:97));function Ip(e){let o,i="";for(o=Math.abs(e);o>52;o=o/52|0)i=Gh(o%52)+i;return(Gh(o%52)+i).replace(k0,"$1-$2")}const lp=5381,Vs=(e,o)=>{let i=o.length;for(;i;)e=33*e^o.charCodeAt(--i);return e},cg=e=>Vs(lp,e);function Ap(e){return Ip(cg(e)>>>0)}function _0(e){return e.displayName||e.name||"Component"}function cp(e){return typeof e=="string"&&!0}function E0(e){return cp(e)?`styled.${e}`:`Styled(${_0(e)})`}const dg=Symbol.for("react.memo"),C0=Symbol.for("react.forward_ref"),$0={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},R0={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},ug={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},I0={[C0]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[dg]:ug};function qh(e){return("type"in(o=e)&&o.type.$$typeof)===dg?ug:"$$typeof"in e?I0[e.$$typeof]:$0;var o}const A0=Object.defineProperty,T0=Object.getOwnPropertyNames,P0=Object.getOwnPropertySymbols,M0=Object.getOwnPropertyDescriptor,L0=Object.getPrototypeOf,z0=Object.prototype;function pg(e,o,i){if(typeof o!="string"){const l=L0(o);l&&l!==z0&&pg(e,l,i);const u=T0(o).concat(P0(o)),f=qh(e),m=qh(o);for(let v=0;v<u.length;++v){const w=u[v];if(!(w in R0||i&&i[w]||m&&w in m||f&&w in f)){const G=M0(o,w);try{A0(e,w,G)}catch{}}}}return e}function Mi(e){return typeof e=="function"}const O0=Symbol.for("react.forward_ref");function Tp(e){return e!=null&&(typeof e=="object"||typeof e=="function")&&e.$$typeof===O0&&"styledComponentId"in e}function Oa(e,o){return e&&o?e+" "+o:e||o||""}function Bc(e,o){return e.join("")}function Ka(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function dp(e,o,i=!1){if(!i&&!Ka(e)&&!Array.isArray(e))return o;if(Array.isArray(o))for(let l=0;l<o.length;l++)e[l]=dp(e[l],o[l]);else if(Ka(o))for(const l in o)e[l]=dp(e[l],o[l]);return e}function Pp(e,o){Object.defineProperty(e,"toString",{value:o})}const F0=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let o=this._cIndex;if(e>this._cGroup)for(let i=this._cGroup;i<e;i++)o+=this.groupSizes[i];else for(let i=this._cGroup-1;i>=e;i--)o-=this.groupSizes[i];return this._cGroup=e,this._cIndex=o,o}insertRules(e,o){if(e>=this.groupSizes.length){const u=this.groupSizes,f=u.length;let m=f;for(;e>=m;)if(m<<=1,m<0)throw Po(16,`${e}`);this.groupSizes=new Uint32Array(m),this.groupSizes.set(u),this.length=m;for(let v=f;v<m;v++)this.groupSizes[v]=0}let i=this.indexOfGroup(e+1),l=0;for(let u=0,f=o.length;u<f;u++)this.tag.insertRule(i,o[u])&&(this.groupSizes[e]++,i++,l++);l>0&&this._cGroup>e&&(this._cIndex+=l)}clearGroup(e){if(e<this.length){const o=this.groupSizes[e],i=this.indexOfGroup(e),l=i+o;this.groupSizes[e]=0;for(let u=i;u<l;u++)this.tag.deleteRule(i);o>0&&this._cGroup>e&&(this._cIndex-=o)}}getGroup(e){let o="";if(e>=this.length||this.groupSizes[e]===0)return o;const i=this.groupSizes[e],l=this.indexOfGroup(e),u=l+i;for(let f=l;f<u;f++)o+=this.tag.getRule(f)+$p;return o}},D0=`style[${Ai}][${sg}="${Jc}"]`,B0=new RegExp(`^${Ai}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),Kh=e=>typeof ShadowRoot<"u"&&e instanceof ShadowRoot||"host"in e&&e.nodeType===11,up=e=>{if(!e)return document;if(Kh(e))return e;if("getRootNode"in e){const o=e.getRootNode();if(Kh(o))return o}return document},H0=(e,o,i)=>{const l=i.split(",");let u;for(let f=0,m=l.length;f<m;f++)(u=l[f])&&e.registerName(o,u)},U0=(e,o)=>{var i;const l=((i=o.textContent)!==null&&i!==void 0?i:"").split($p),u=[];for(let f=0,m=l.length;f<m;f++){const v=l[f].trim();if(!v)continue;const w=v.match(B0);if(w){const G=0|parseInt(w[1],10),L=w[2];G!==0&&(S0(L,G),H0(e,L,w[3]),e.getTag().insertRules(G,u)),u.length=0}else u.push(v)}},$u=e=>{const i=up(e.options.target).querySelectorAll(D0);for(let l=0,u=i.length;l<u;l++){const f=i[l];f&&f.getAttribute(Ai)!==og&&(U0(e,f),f.parentNode&&f.parentNode.removeChild(f))}};let Na=!1;function W0(){if(Na!==!1)return Na;if(typeof document<"u"){const e=document.head.querySelector('meta[property="csp-nonce"]');if(e)return Na=e.nonce||e.getAttribute("content")||void 0;const o=document.head.querySelector('meta[name="sc-nonce"]');if(o)return Na=o.getAttribute("content")||void 0}return Na=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const fg=(e,o)=>{if(typeof document>"u")throw Po(20);const i=document.head,l=e||i,u=document.createElement("style"),f=(w=>{const G=Array.from(w.querySelectorAll(`style[${Ai}]`));return G[G.length-1]})(l),m=f!==void 0?f.nextSibling:null;u.setAttribute(Ai,og),u.setAttribute(sg,Jc);const v=o||W0();return v&&u.setAttribute("nonce",v),l.insertBefore(u,m),u},V0=class{constructor(e,o){this.element=fg(e,o),this.element.appendChild(document.createTextNode("")),this.sheet=(i=>{var l;if(i.sheet)return i.sheet;const u=(l=i.getRootNode().styleSheets)!==null&&l!==void 0?l:document.styleSheets;for(let f=0,m=u.length;f<m;f++){const v=u[f];if(v.ownerNode===i)return v}throw Po(17)})(this.element),this.length=0}insertRule(e,o){try{return this.sheet.insertRule(o,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){const o=this.sheet.cssRules[e];return o&&o.cssText?o.cssText:""}},G0=class{constructor(e,o){this.element=fg(e,o),this.nodes=this.element.childNodes,this.length=0}insertRule(e,o){if(e<=this.length&&e>=0){const i=document.createTextNode(o);return this.element.insertBefore(i,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:""}};let Yh=Wa;const q0={isServer:!Wa,useCSSOMInjection:!b0};class Xa{static registerId(o){return za(o)}constructor(o=Ti,i={},l){this.options=Object.assign(Object.assign({},q0),o),this.gs=i,this.keyframeIds=new Set,this.names=new Map(l),this.server=!!o.isServer,!this.server&&Wa&&Yh&&(Yh=!1,$u(this)),Pp(this,()=>(u=>{const f=u.getTag(),{length:m}=f;let v="";for(let w=0;w<m;w++){const G=w0(w);if(G===void 0)continue;const L=u.names.get(G);if(L===void 0||!L.size)continue;const D=f.getGroup(w);if(D.length===0)continue;const X=Ai+".g"+w+'[id="'+G+'"]';let ye="";for(const ee of L)ee.length>0&&(ye+=ee+",");v+=D+X+'{content:"'+ye+'"}'+$p}return v})(this))}rehydrate(){!this.server&&Wa&&$u(this)}reconstructWithOptions(o,i=!0){const l=new Xa(Object.assign(Object.assign({},this.options),o),this.gs,i&&this.names||void 0);return l.keyframeIds=new Set(this.keyframeIds),!this.server&&Wa&&o.target!==this.options.target&&up(this.options.target)!==up(o.target)&&$u(l),l}allocateGSInstance(o){return this.gs[o]=(this.gs[o]||0)+1}getTag(){return this.tag||(this.tag=(o=(({useCSSOMInjection:i,target:l,nonce:u})=>i?new V0(l,u):new G0(l,u))(this.options),new F0(o)));var o}hasNameForId(o,i){var l,u;return(u=(l=this.names.get(o))===null||l===void 0?void 0:l.has(i))!==null&&u!==void 0&&u}registerName(o,i){za(o),o.startsWith(ig)&&this.keyframeIds.add(o);const l=this.names.get(o);l?l.add(i):this.names.set(o,new Set([i]))}insertRules(o,i,l){this.registerName(o,i),this.getTag().insertRules(za(o),l)}clearNames(o){this.names.has(o)&&this.names.get(o).clear()}clearRules(o){this.getTag().clearGroup(za(o)),this.clearNames(o)}clearTag(){this.tag=void 0}}const hg=new WeakSet,K0={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function Y0(e,o){return o==null||typeof o=="boolean"||o===""?"":typeof o!="number"||o===0||e in K0||e.startsWith("--")?String(o).trim():o+"px"}const Ws=47;function Qh(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let o="";for(let i=0;i<e.length;i++){const l=e.charCodeAt(i);o+=l>=65&&l<=90?"-"+String.fromCharCode(l+32):e[i]}return o.startsWith("ms-")?"-"+o:o}const mg=Symbol.for("sc-keyframes");function Q0(e){return typeof e=="object"&&e!==null&&mg in e}function gg(e){return Mi(e)&&!(e.prototype&&e.prototype.isReactComponent)}const xg=e=>e==null||e===!1||e==="",X0=Symbol.for("react.client.reference");function Xh(e){return e.$$typeof===X0}function yg(e,o){for(const i in e){const l=e[i];e.hasOwnProperty(i)&&!xg(l)&&(Array.isArray(l)&&hg.has(l)||Mi(l)?o.push(Qh(i)+":",l,";"):Ka(l)?(o.push(i+" {"),yg(l,o),o.push("}")):o.push(Qh(i)+": "+Y0(i,l)+";"))}}function ps(e,o,i,l,u=[]){if(xg(e))return u;const f=typeof e;if(f==="string")return u.push(e),u;if(f==="function"){if(Xh(e))return u;if(gg(e)&&o){const m=e(o);return ps(m,o,i,l,u)}return u.push(e),u}if(Array.isArray(e)){for(let m=0;m<e.length;m++)ps(e[m],o,i,l,u);return u}return Tp(e)?(u.push(`.${e.styledComponentId}`),u):Q0(e)?(i?(e.inject(i,l),u.push(e.getName(l))):u.push(e),u):Xh(e)?u:Ka(e)?e.toString!==Object.prototype.toString?(u.push(e.toString()),u):(yg(e,u),u):(u.push(e.toString()),u)}const J0=cg(Jc);class Z0{constructor(o,i,l){this.rules=o,this.componentId=i,this.baseHash=Vs(J0,i),this.baseStyle=l,Xa.registerId(i)}generateAndInjectStyles(o,i,l){let u=this.baseStyle?this.baseStyle.generateAndInjectStyles(o,i,l):"";{let f="";for(let m=0;m<this.rules.length;m++){const v=this.rules[m];if(typeof v=="string")f+=v;else if(v)if(gg(v)){const w=v(o);typeof w=="string"?f+=w:w!=null&&w!==!1&&(f+=Bc(ps(w,o,i,l)))}else f+=Bc(ps(v,o,i,l))}if(f){this.dynamicNameCache||(this.dynamicNameCache=new Map);const m=l.hash?l.hash+f:f;let v=this.dynamicNameCache.get(m);if(!v){if(v=Ip(Vs(Vs(this.baseHash,l.hash),f)>>>0),this.dynamicNameCache.size>=200){const w=this.dynamicNameCache.keys().next().value;w!==void 0&&this.dynamicNameCache.delete(w)}this.dynamicNameCache.set(m,v)}if(!i.hasNameForId(this.componentId,v)){const w=l(f,"."+v,void 0,this.componentId);i.insertRules(this.componentId,v,w)}u=Oa(u,v)}}return u}}const ey=/&/g;function bg(e,o){let i=0;for(;--o>=0&&e.charCodeAt(o)===92;)i++;return!(1&~i)}function Ru(e){const o=e.length;let i="",l=0,u=0,f=0,m=!1,v=!1;for(let w=0;w<o;w++){const G=e.charCodeAt(w);if(f!==0||m||G!==Ws||e.charCodeAt(w+1)!==42)if(m)G===42&&e.charCodeAt(w+1)===Ws&&(m=!1,w++);else if(G!==34&&G!==39||bg(e,w)){if(f===0)if(G===123)u++;else if(G===125){if(u--,u<0){v=!0;let L=w+1;for(;L<o;){const D=e.charCodeAt(L);if(D===59||D===10)break;L++}L<o&&e.charCodeAt(L)===59&&L++,u=0,w=L-1,l=L;continue}u===0&&(i+=e.substring(l,w+1),l=w+1)}else G===59&&u===0&&(i+=e.substring(l,w+1),l=w+1)}else f===0?f=G:f===G&&(f=0);else m=!0,w++}return v||u!==0||f!==0?(l<o&&u===0&&f===0&&(i+=e.substring(l)),i):e}function vg(e,o){const i=o+" ",l=","+i;for(let u=0;u<e.length;u++){const f=e[u];if(f.type==="rule"){f.value=(i+f.value).replaceAll(",",l);const m=f.props,v=[];for(let w=0;w<m.length;w++)v[w]=i+m[w];f.props=v}Array.isArray(f.children)&&f.type!=="@keyframes"&&vg(f.children,o)}return e}function ty({options:e=Ti,plugins:o=Rp}=Ti){let i,l,u;const f=(X,ye,ee)=>ee.startsWith(l)&&ee.endsWith(l)&&ee.replaceAll(l,"").length>0?`.${i}`:X,m=o.slice();m.push(X=>{X.type===Kc&&X.value.includes("&")&&(u||(u=new RegExp(`\\${l}\\b`,"g")),X.props[0]=X.props[0].replace(ey,l).replace(u,f))}),e.prefix&&m.push(y0),m.push(m0);let v=[];const w=g0(m.concat(x0(X=>v.push(X)))),G=(X,ye="",ee="",J="&")=>{i=J,l=ye,u=void 0;const z=(function(_){const R=_.indexOf("//")!==-1,U=_.indexOf("}")!==-1;if(!R&&!U)return _;if(!R)return Ru(_);const W=_.length;let fe="",Z=0,be=0,P=0,qe=0,we=0,Oe=!1;for(;be<W;){const ie=_.charCodeAt(be);if(ie!==34&&ie!==39||bg(_,be))if(P===0)if(ie===Ws&&be+1<W&&_.charCodeAt(be+1)===42){for(be+=2;be+1<W&&(_.charCodeAt(be)!==42||_.charCodeAt(be+1)!==Ws);)be++;be+=2}else if(ie!==40)if(ie!==41)if(qe>0)be++;else if(ie===42&&be+1<W&&_.charCodeAt(be+1)===Ws)fe+=_.substring(Z,be),be+=2,Z=be,Oe=!0;else if(ie===Ws&&be+1<W&&_.charCodeAt(be+1)===Ws){for(fe+=_.substring(Z,be);be<W&&_.charCodeAt(be)!==10;)be++;Z=be,Oe=!0}else ie===123?we++:ie===125&&we--,be++;else qe>0&&qe--,be++;else qe++,be++;else be++;else P===0?P=ie:P===ie&&(P=0),be++}return Oe?(Z<W&&(fe+=_.substring(Z)),we===0?fe:Ru(fe)):we===0?_:Ru(_)})(X);let Q=f0(ee||ye?ee+" "+ye+" { "+z+" }":z);return e.namespace&&(Q=vg(Q,e.namespace)),v=[],Fc(Q,w),v},L=e;let D=lp;for(let X=0;X<o.length;X++)o[X].name||Po(15),D=Vs(D,o[X].name);return L!=null&&L.namespace&&(D=Vs(D,L.namespace)),L!=null&&L.prefix&&(D=Vs(D,"p")),G.hash=D!==lp?D.toString():"",G}const ny=new Xa,pp=ty(),wg=ln.createContext({shouldForwardProp:void 0,styleSheet:ny,stylis:pp,stylisPlugins:void 0});wg.Consumer;function Sg(){return ln.useContext(wg)}const Ya=ln.createContext(void 0);Ya.Consumer;function $c(e){const o=ln.useContext(Ya),i=ln.useMemo(()=>(function(l,u){if(!l)throw Po(14);if(Mi(l))return l(u);if(Array.isArray(l)||typeof l!="object")throw Po(8);return u?Object.assign(Object.assign({},u),l):l})(e.theme,o),[e.theme,o]);return e.children?ln.createElement(Ya.Provider,{value:i},e.children):null}const Iu={};function ry(e,o){const i=typeof e!="string"?"sc":lg(e);Iu[i]=(Iu[i]||0)+1;const l=i+"-"+Ap(Jc+i+Iu[i]);return o?o+"-"+l:l}function oy(e,o,i){const l=Tp(e),u=e,f=!cp(e),{attrs:m=Rp,componentId:v=ry(o.displayName,o.parentComponentId),displayName:w=E0(e)}=o,G=o.displayName&&o.componentId?lg(o.displayName)+"-"+o.componentId:o.componentId||v,L=l&&u.attrs?u.attrs.concat(m).filter(Boolean):m;let{shouldForwardProp:D}=o;if(l&&u.shouldForwardProp){const J=u.shouldForwardProp;if(o.shouldForwardProp){const z=o.shouldForwardProp;D=(Q,_)=>J(Q,_)&&z(Q,_)}else D=J}const X=new Z0(i,G,l?u.componentStyle:void 0);function ye(J,z){return(function(Q,_,R){const{attrs:U,componentStyle:W,defaultProps:fe,foldedComponentIds:Z,styledComponentId:be,target:P}=Q,qe=ln.useContext(Ya),we=Sg(),Oe=Q.shouldForwardProp||we.shouldForwardProp,ie=ag(_,qe,fe)||Ti,[Fe,ut]=(function(x,V,de){const ue=Object.assign(Object.assign({},V),{className:void 0,theme:de});let je=null;const Me=x.length>1;for(let ae=0;ae<x.length;ae++){const he=x[ae],We=Mi(he)?he(Me?Object.assign({},ue):ue):he;for(const Be in We)Be==="className"?ue.className=Oa(ue.className,We[Be]):Be==="style"?ue.style=Object.assign(Object.assign({},ue.style),We[Be]):We[Be]===void 0?Be in ue&&(ue[Be]!==void 0&&(je||(je=[])).push(Be),ue[Be]=void 0):ue[Be]=We[Be]}return"className"in V&&typeof V.className=="string"&&(ue.className=Oa(ue.className,V.className)),[ue,je]})(U,_,ie),F=W.generateAndInjectStyles(Fe,we.styleSheet,we.stylis),Te=Fe.as||P,M=cp(Te),q=(function(x,V,de,ue,je,Me){const ae={};for(const he in x)he[0]==="$"||he==="as"||he==="theme"&&x.theme===de||(he==="forwardedAs"?x.forwardedAs!==void 0&&(ae.as=x.forwardedAs):x[he]===void 0?he==="className"||je||Me!==null&&Me.indexOf(he)!==-1||ue&&!ue(he,V)||(ae[he]=void 0):ue&&!ue(he,V)||(ae[he]=x[he]));return ae})(Fe,Te,ie,Oe,M,ut);let N=Oa(Z,be);return F&&(N+=" "+F),Fe.className&&(N+=" "+Fe.className),q[M&&Te.includes("-")?"class":"className"]=N,R&&(q.ref=R),y.createElement(Te,q)})(ee,J,z)}ye.displayName=w;let ee=ln.forwardRef(ye);return ee.attrs=L,ee.componentStyle=X,ee.displayName=w,ee.shouldForwardProp=D,ee.foldedComponentIds=l?Oa(u.foldedComponentIds,u.styledComponentId):"",ee.styledComponentId=G,ee.target=l?u.target:e,Object.defineProperty(ee,"defaultProps",{get(){return this._foldedDefaultProps},set(J){this._foldedDefaultProps=l?(function(z,...Q){for(const _ of Q)dp(z,_,!0);return z})({},u.defaultProps,J):J}}),Pp(ee,()=>`.${ee.styledComponentId}`),f&&pg(ee,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),ee}var sy=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function Jh(e,o){const i=[e[0]];for(let l=0,u=o.length;l<u;l+=1)i.push(o[l],e[l+1]);return i}const Zh=e=>(hg.add(e),e);function Mp(e,...o){if(Mi(e)||Ka(e))return Zh(ps(Jh(Rp,[e,...o])));const i=e;return o.length===0&&i.length===1&&typeof i[0]=="string"?ps(i):Zh(ps(Jh(i,o)))}function fp(e,o,i=Ti){if(!o)throw Po(1,o);const l=(u,...f)=>e(o,i,Mp(u,...f));return l.attrs=u=>fp(e,o,Object.assign(Object.assign({},i),{attrs:Array.prototype.concat(i.attrs,u).filter(Boolean)})),l.withConfig=u=>fp(e,o,Object.assign(Object.assign({},i),u)),l}const jg=e=>fp(oy,e),E=jg;sy.forEach(e=>{E[e]=jg(e)});class iy{constructor(o,i){this.instanceRules=new Map,this.rules=o,this.componentId=i,this.isStatic=(function(l){for(let u=0;u<l.length;u+=1){const f=l[u];if(Mi(f)&&!Tp(f))return!1}return!0})(o),Xa.registerId(this.componentId)}removeStyles(o,i){this.instanceRules.delete(o),this.rebuildGroup(i)}renderStyles(o,i,l,u){const f=this.componentId;if(this.isStatic){if(l.hasNameForId(f,f+o))this.instanceRules.has(o)||this.computeRules(o,i,l,u);else{const v=this.computeRules(o,i,l,u);l.insertRules(f,v.name,v.rules)}return}const m=this.instanceRules.get(o);if(this.computeRules(o,i,l,u),!l.server&&m){const v=m.rules,w=this.instanceRules.get(o).rules;if(v.length===w.length){let G=!0;for(let L=0;L<v.length;L++)if(v[L]!==w[L]){G=!1;break}if(G)return}}this.rebuildGroup(l)}computeRules(o,i,l,u){const f=Bc(ps(this.rules,i,l,u)),m={name:this.componentId+o,rules:u(f,"")};return this.instanceRules.set(o,m),m}rebuildGroup(o){const i=this.componentId;o.clearRules(i);for(const l of this.instanceRules.values())o.insertRules(i,l.name,l.rules)}}function ay(e,...o){const i=Mp(e,...o),l=`sc-global-${Ap(JSON.stringify(i))}`,u=new iy(i,l),f=v=>{const w=Sg(),G=ln.useContext(Ya);let L;{const D=ln.useRef(null);D.current===null&&(D.current=w.styleSheet.allocateGSInstance(l)),L=D.current}w.styleSheet.server&&m(L,v,w.styleSheet,G,w.stylis);{const D=u.isStatic?[L,w.styleSheet,u]:[L,v,w.styleSheet,G,w.stylis,u],X=ln.useRef(u);ln.useLayoutEffect(()=>{w.styleSheet.server||(X.current!==u&&(w.styleSheet.clearRules(l),X.current=u),m(L,v,w.styleSheet,G,w.stylis))},D),ln.useLayoutEffect(()=>()=>{w.styleSheet.server||u.removeStyles(L,w.styleSheet)},[L,w.styleSheet,u])}return w.styleSheet.server&&u.instanceRules.delete(L),null};function m(v,w,G,L,D){if(u.isStatic)u.renderStyles(v,v0,G,D);else{const X=Object.assign(Object.assign({},w),{theme:ag(w,L,f.defaultProps)});u.renderStyles(v,X,G,D)}}return ln.memo(f)}var Ng;class ly{constructor(o,i){this[Ng]=!0,this.inject=(l,u=pp)=>{const f=this.getName(u);if(!l.hasNameForId(this.id,f)){const m=u(this.rules,f,"@keyframes");l.insertRules(this.id,f,m)}},this.name=o,this.id=ig+o,this.rules=i,za(this.id),Pp(this,()=>{throw Po(12,String(this.name))})}getName(o=pp){return o.hash?this.name+Ip(+o.hash>>>0):this.name}}function Ks(e,...o){const i=Bc(Mp(e,...o)),l=Ap(i);return new ly(l,i)}Ng=mg;const ce={colors:{bgCanvas:"#F4F5F2",bgSurface:"#FFFFFF",bgSurfaceSubtle:"#F6F7F4",bgSurfaceHover:"#EEF1EC",bgElevated:"#FFFFFF",bgGlassHeavy:"rgba(255, 255, 255, 0.96)",borderSubtle:"rgba(30, 36, 32, 0.09)",borderStrong:"rgba(30, 36, 32, 0.18)",textPrimary:"#1E2420",textSecondary:"#5B655F",textMuted:"#7B857F",brandPrimary:"#2D6A4F",brandPrimaryHover:"#23533D",brandPrimaryLight:"#52796B",brandPrimarySubtle:"rgba(45, 106, 79, 0.09)",accentMuted:"#3E5C52",status:{NORMAL:"#2D6A4F",WARNING:"#B45309",CRITICAL:"#C81E1E",OFFLINE:"#64748B"},statusBg:{NORMAL:"rgba(45, 106, 79, 0.10)",WARNING:"rgba(180, 83, 9, 0.10)",CRITICAL:"rgba(200, 30, 30, 0.09)",OFFLINE:"rgba(100, 116, 139, 0.11)"}},radius:{sm:"6px",md:"10px",lg:"12px",pill:"999px"},motion:{ease:"cubic-bezier(0.2, 0.8, 0.2, 1)",fast:"150ms",press:"90ms",panel:"200ms"},shadows:{sm:"0 1px 2px rgba(30, 36, 32, 0.04)",md:"0 6px 20px rgba(30, 36, 32, 0.07)",lg:"0 18px 44px rgba(30, 36, 32, 0.12)"},fonts:{sans:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",display:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",mono:"'JetBrains Mono', 'Consolas', monospace"}},cy={LOW:"Baixo",MEDIUM:"Médio",HIGH:"Alto"};function Lp(e,o="2.3.0"){if(!e||typeof e!="string")return!1;const i=f=>{const m=String(f).match(/(\d+)\.(\d+)(?:\.(\d+))?/);return m?[Number(m[1]),Number(m[2]),Number(m[3]||0)]:null},l=i(e),u=i(o);if(!l||!u)return!1;for(let f=0;f<3;f+=1){if(l[f]<u[f])return!0;if(l[f]>u[f])return!1}return!1}const dy=/Ã[\u0080-\u00BF]|Â[\u0080-\u00BF]/;function le(e){if(!e||typeof e!="string")return e||"";if(!dy.test(e))return e;try{const o=new Uint8Array(e.length);for(let l=0;l<e.length;l++){const u=e.charCodeAt(l);if(u>255)return e;o[l]=u&255}const i=new TextDecoder("utf-8",{fatal:!1}).decode(o);if(!i.includes("�"))return i}catch{}return e.replace(/Ã“/g,"Ó").replace(/Ã§/g,"ç").replace(/Ã£/g,"ã").replace(/Ã¡/g,"á").replace(/Ã©/g,"é").replace(/Ã­/g,"í").replace(/Ã³/g,"ó").replace(/Ãº/g,"ú").replace(/Ã¢/g,"â").replace(/Ãª/g,"ê").replace(/Ã´/g,"ô").replace(/Ã‡/g,"Ç").replace(/Ãƒ/g,"Ã")}const em="pulso_rmm_chunk_reload_at",uy=15e3;function hp(e){if(!e)return!1;const o=String((e==null?void 0:e.message)||e||"");return String((e==null?void 0:e.name)||"")==="ChunkLoadError"||/Failed to fetch dynamically imported module/i.test(o)||/Importing a module script failed/i.test(o)||/error loading dynamically imported module/i.test(o)||/Loading chunk [\w-]+ failed/i.test(o)||/Unable to preload CSS/i.test(o)}function zp(){if(typeof window>"u")return!1;try{const e=Date.now(),o=Number(window.sessionStorage.getItem(em)||0);return o>0&&e-o<uy?!1:(window.sessionStorage.setItem(em,String(e)),window.location.reload(),!0)}catch{return!1}}function gs(e){return y.lazy(()=>e().catch(o=>{if(hp(o)&&zp())return new Promise(()=>{});throw o}))}function py(){typeof window>"u"||window.addEventListener("vite:preloadError",e=>{var o;(o=e==null?void 0:e.preventDefault)==null||o.call(e),zp()})}const Rc=ay`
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
`,ro=Object.create(null);ro.open="0";ro.close="1";ro.ping="2";ro.pong="3";ro.message="4";ro.upgrade="5";ro.noop="6";const Ic=Object.create(null);Object.keys(ro).forEach(e=>{Ic[ro[e]]=e});const mp={type:"error",data:"parser error"},kg=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",_g=typeof ArrayBuffer=="function",Eg=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e&&e.buffer instanceof ArrayBuffer,Op=({type:e,data:o},i,l)=>kg&&o instanceof Blob?i?l(o):tm(o,l):_g&&(o instanceof ArrayBuffer||Eg(o))?i?l(o):tm(new Blob([o]),l):l(ro[e]+(o||"")),tm=(e,o)=>{const i=new FileReader;return i.onload=function(){const l=i.result.split(",")[1];o("b"+(l||""))},i.readAsDataURL(e)};function nm(e){return e instanceof Uint8Array?e:e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}let Au;function fy(e,o){if(kg&&e.data instanceof Blob)return e.data.arrayBuffer().then(nm).then(o);if(_g&&(e.data instanceof ArrayBuffer||Eg(e.data)))return o(nm(e.data));Op(e,!1,i=>{Au||(Au=new TextEncoder),o(Au.encode(i))})}const rm="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Fa=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let e=0;e<rm.length;e++)Fa[rm.charCodeAt(e)]=e;const hy=e=>{let o=e.length*.75,i=e.length,l,u=0,f,m,v,w;e[e.length-1]==="="&&(o--,e[e.length-2]==="="&&o--);const G=new ArrayBuffer(o),L=new Uint8Array(G);for(l=0;l<i;l+=4)f=Fa[e.charCodeAt(l)],m=Fa[e.charCodeAt(l+1)],v=Fa[e.charCodeAt(l+2)],w=Fa[e.charCodeAt(l+3)],L[u++]=f<<2|m>>4,L[u++]=(m&15)<<4|v>>2,L[u++]=(v&3)<<6|w&63;return G},my=typeof ArrayBuffer=="function",Fp=(e,o)=>{if(typeof e!="string")return{type:"message",data:Cg(e,o)};const i=e.charAt(0);return i==="b"?{type:"message",data:gy(e.substring(1),o)}:Ic[i]?e.length>1?{type:Ic[i],data:e.substring(1)}:{type:Ic[i]}:mp},gy=(e,o)=>{if(my){const i=hy(e);return Cg(i,o)}else return{base64:!0,data:e}},Cg=(e,o)=>{switch(o){case"blob":return e instanceof Blob?e:new Blob([e]);case"arraybuffer":default:return e instanceof ArrayBuffer?e:e.buffer}},$g="",xy=(e,o)=>{const i=e.length,l=new Array(i);let u=0;e.forEach((f,m)=>{Op(f,!1,v=>{l[m]=v,++u===i&&o(l.join($g))})})},yy=(e,o)=>{const i=e.split($g),l=[];for(let u=0;u<i.length;u++){const f=Fp(i[u],o);if(l.push(f),f.type==="error")break}return l};function by(){return new TransformStream({transform(e,o){fy(e,i=>{const l=i.length;let u;if(l<126)u=new Uint8Array(1),new DataView(u.buffer).setUint8(0,l);else if(l<65536){u=new Uint8Array(3);const f=new DataView(u.buffer);f.setUint8(0,126),f.setUint16(1,l)}else{u=new Uint8Array(9);const f=new DataView(u.buffer);f.setUint8(0,127),f.setBigUint64(1,BigInt(l))}e.data&&typeof e.data!="string"&&(u[0]|=128),o.enqueue(u),o.enqueue(i)})}})}let Tu;function dc(e){return e.reduce((o,i)=>o+i.length,0)}function uc(e,o){if(e[0].length===o)return e.shift();const i=new Uint8Array(o);let l=0;for(let u=0;u<o;u++)i[u]=e[0][l++],l===e[0].length&&(e.shift(),l=0);return e.length&&l<e[0].length&&(e[0]=e[0].slice(l)),i}function vy(e,o){Tu||(Tu=new TextDecoder);const i=[];let l=0,u=-1,f=!1;return new TransformStream({transform(m,v){for(i.push(m);;){if(l===0){if(dc(i)<1)break;const w=uc(i,1);f=(w[0]&128)===128,u=w[0]&127,u<126?l=3:u===126?l=1:l=2}else if(l===1){if(dc(i)<2)break;const w=uc(i,2);u=new DataView(w.buffer,w.byteOffset,w.length).getUint16(0),l=3}else if(l===2){if(dc(i)<8)break;const w=uc(i,8),G=new DataView(w.buffer,w.byteOffset,w.length),L=G.getUint32(0);if(L>Math.pow(2,21)-1){v.enqueue(mp);break}u=L*Math.pow(2,32)+G.getUint32(4),l=3}else{if(dc(i)<u)break;const w=uc(i,u);v.enqueue(Fp(f?w:Tu.decode(w),o)),l=0}if(u===0||u>e){v.enqueue(mp);break}}}})}const Rg=4;function Xt(e){if(e)return wy(e)}function wy(e){for(var o in Xt.prototype)e[o]=Xt.prototype[o];return e}Xt.prototype.on=Xt.prototype.addEventListener=function(e,o){return this._callbacks=this._callbacks||{},(this._callbacks["$"+e]=this._callbacks["$"+e]||[]).push(o),this};Xt.prototype.once=function(e,o){function i(){this.off(e,i),o.apply(this,arguments)}return i.fn=o,this.on(e,i),this};Xt.prototype.off=Xt.prototype.removeListener=Xt.prototype.removeAllListeners=Xt.prototype.removeEventListener=function(e,o){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var i=this._callbacks["$"+e];if(!i)return this;if(arguments.length==1)return delete this._callbacks["$"+e],this;for(var l,u=0;u<i.length;u++)if(l=i[u],l===o||l.fn===o){i.splice(u,1);break}return i.length===0&&delete this._callbacks["$"+e],this};Xt.prototype.emit=function(e){this._callbacks=this._callbacks||{};for(var o=new Array(arguments.length-1),i=this._callbacks["$"+e],l=1;l<arguments.length;l++)o[l-1]=arguments[l];if(i){i=i.slice(0);for(var l=0,u=i.length;l<u;++l)i[l].apply(this,o)}return this};Xt.prototype.emitReserved=Xt.prototype.emit;Xt.prototype.listeners=function(e){return this._callbacks=this._callbacks||{},this._callbacks["$"+e]||[]};Xt.prototype.hasListeners=function(e){return!!this.listeners(e).length};const Zc=typeof Promise=="function"&&typeof Promise.resolve=="function"?o=>Promise.resolve().then(o):(o,i)=>i(o,0),xr=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),Sy="arraybuffer";function Ig(e,...o){return o.reduce((i,l)=>(e.hasOwnProperty(l)&&(i[l]=e[l]),i),{})}const jy=xr.setTimeout,Ny=xr.clearTimeout;function ed(e,o){o.useNativeTimers?(e.setTimeoutFn=jy.bind(xr),e.clearTimeoutFn=Ny.bind(xr)):(e.setTimeoutFn=xr.setTimeout.bind(xr),e.clearTimeoutFn=xr.clearTimeout.bind(xr))}const ky=1.33;function _y(e){return typeof e=="string"?Ey(e):Math.ceil((e.byteLength||e.size)*ky)}function Ey(e){let o=0,i=0;for(let l=0,u=e.length;l<u;l++)o=e.charCodeAt(l),o<128?i+=1:o<2048?i+=2:o<55296||o>=57344?i+=3:(l++,i+=4);return i}function Ag(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function Cy(e){let o="";for(let i in e)e.hasOwnProperty(i)&&(o.length&&(o+="&"),o+=encodeURIComponent(i)+"="+encodeURIComponent(e[i]));return o}function $y(e){let o={},i=e.split("&");for(let l=0,u=i.length;l<u;l++){let f=i[l].split("=");o[decodeURIComponent(f[0])]=decodeURIComponent(f[1])}return o}class Ry extends Error{constructor(o,i,l){super(o),this.description=i,this.context=l,this.type="TransportError"}}class Dp extends Xt{constructor(o){super(),this.writable=!1,ed(this,o),this.opts=o,this.query=o.query,this.socket=o.socket,this.supportsBinary=!o.forceBase64}onError(o,i,l){return super.emitReserved("error",new Ry(o,i,l)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(o){this.readyState==="open"&&this.write(o)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(o){const i=Fp(o,this.socket.binaryType);this.onPacket(i)}onPacket(o){super.emitReserved("packet",o)}onClose(o){this.readyState="closed",super.emitReserved("close",o)}pause(o){}createUri(o,i={}){return o+"://"+this._hostname()+this._port()+this.opts.path+this._query(i)}_hostname(){const o=this.opts.hostname;return o.indexOf(":")===-1?o:"["+o+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(o){const i=Cy(o);return i.length?"?"+i:""}}class Iy extends Dp{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(o){this.readyState="pausing";const i=()=>{this.readyState="paused",o()};if(this._polling||!this.writable){let l=0;this._polling&&(l++,this.once("pollComplete",function(){--l||i()})),this.writable||(l++,this.once("drain",function(){--l||i()}))}else i()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(o){const i=l=>{if(this.readyState==="opening"&&l.type==="open"&&this.onOpen(),l.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(l)};yy(o,this.socket.binaryType).forEach(i),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const o=()=>{this.write([{type:"close"}])};this.readyState==="open"?o():this.once("open",o)}write(o){this.writable=!1,xy(o,i=>{this.doWrite(i,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const o=this.opts.secure?"https":"http",i=this.query||{};return this.opts.timestampRequests!==!1&&(i[this.opts.timestampParam]=Ag()),!this.supportsBinary&&!i.sid&&(i.b64=1),this.createUri(o,i)}}let Tg=!1;try{Tg=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const Ay=Tg;function Ty(){}class Py extends Iy{constructor(o){if(super(o),typeof location<"u"){const i=location.protocol==="https:";let l=location.port;l||(l=i?"443":"80"),this.xd=typeof location<"u"&&o.hostname!==location.hostname||l!==o.port}}doWrite(o,i){const l=this.request({method:"POST",data:o});l.on("success",i),l.on("error",(u,f)=>{this.onError("xhr post error",u,f)})}doPoll(){const o=this.request();o.on("data",this.onData.bind(this)),o.on("error",(i,l)=>{this.onError("xhr poll error",i,l)}),this.pollXhr=o}}class to extends Xt{constructor(o,i,l){super(),this.createRequest=o,ed(this,l),this._opts=l,this._method=l.method||"GET",this._uri=i,this._data=l.data!==void 0?l.data:null,this._create()}_create(){var o;const i=Ig(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");i.xdomain=!!this._opts.xd;const l=this._xhr=this.createRequest(i);try{l.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){l.setDisableHeaderCheck&&l.setDisableHeaderCheck(!0);for(let u in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(u)&&l.setRequestHeader(u,this._opts.extraHeaders[u])}}catch{}if(this._method==="POST")try{l.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{l.setRequestHeader("Accept","*/*")}catch{}(o=this._opts.cookieJar)===null||o===void 0||o.addCookies(l),"withCredentials"in l&&(l.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(l.timeout=this._opts.requestTimeout),l.onreadystatechange=()=>{var u;l.readyState===3&&((u=this._opts.cookieJar)===null||u===void 0||u.parseCookies(l.getResponseHeader("set-cookie"))),l.readyState===4&&(l.status===200||l.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof l.status=="number"?l.status:0)},0))},l.send(this._data)}catch(u){this.setTimeoutFn(()=>{this._onError(u)},0);return}typeof document<"u"&&(this._index=to.requestsCount++,to.requests[this._index]=this)}_onError(o){this.emitReserved("error",o,this._xhr),this._cleanup(!0)}_cleanup(o){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=Ty,o)try{this._xhr.abort()}catch{}typeof document<"u"&&delete to.requests[this._index],this._xhr=null}}_onLoad(){const o=this._xhr.responseText;o!==null&&(this.emitReserved("data",o),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}to.requestsCount=0;to.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",om);else if(typeof addEventListener=="function"){const e="onpagehide"in xr?"pagehide":"unload";addEventListener(e,om,!1)}}function om(){for(let e in to.requests)to.requests.hasOwnProperty(e)&&to.requests[e].abort()}const My=(function(){const e=Pg({xdomain:!1});return e&&e.responseType!==null})();class Ly extends Py{constructor(o){super(o);const i=o&&o.forceBase64;this.supportsBinary=My&&!i}request(o={}){return Object.assign(o,{xd:this.xd},this.opts),new to(Pg,this.uri(),o)}}function Pg(e){const o=e.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!o||Ay))return new XMLHttpRequest}catch{}if(!o)try{return new xr[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const Mg=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class zy extends Dp{get name(){return"websocket"}doOpen(){const o=this.uri(),i=this.opts.protocols,l=Mg?{}:Ig(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(l.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(o,i,l)}catch(u){return this.emitReserved("error",u)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=o=>this.onClose({description:"websocket connection closed",context:o}),this.ws.onmessage=o=>this.onData(o.data),this.ws.onerror=o=>this.onError("websocket error",o)}write(o){this.writable=!1;for(let i=0;i<o.length;i++){const l=o[i],u=i===o.length-1;Op(l,this.supportsBinary,f=>{try{this.doWrite(l,f)}catch{}u&&Zc(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const o=this.opts.secure?"wss":"ws",i=this.query||{};return this.opts.timestampRequests&&(i[this.opts.timestampParam]=Ag()),this.supportsBinary||(i.b64=1),this.createUri(o,i)}}const Pu=xr.WebSocket||xr.MozWebSocket;class Oy extends zy{createSocket(o,i,l){return Mg?new Pu(o,i,l):i?new Pu(o,i):new Pu(o)}doWrite(o,i){this.ws.send(i)}}class Fy extends Dp{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(o){return this.emitReserved("error",o)}this._transport.closed.then(()=>{this.onClose()}).catch(o=>{this.onError("webtransport error",o)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(o=>{const i=vy(Number.MAX_SAFE_INTEGER,this.socket.binaryType),l=o.readable.pipeThrough(i).getReader(),u=by();u.readable.pipeTo(o.writable),this._writer=u.writable.getWriter();const f=()=>{l.read().then(({done:v,value:w})=>{v||(this.onPacket(w),f())}).catch(v=>{})};f();const m={type:"open"};this.query.sid&&(m.data=`{"sid":"${this.query.sid}"}`),this._writer.write(m).then(()=>this.onOpen())})})}write(o){this.writable=!1;for(let i=0;i<o.length;i++){const l=o[i],u=i===o.length-1;this._writer.write(l).then(()=>{u&&Zc(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var o;(o=this._transport)===null||o===void 0||o.close()}}const Dy={websocket:Oy,webtransport:Fy,polling:Ly},By=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,Hy=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function gp(e){if(e.length>8e3)throw"URI too long";const o=e,i=e.indexOf("["),l=e.indexOf("]");i!=-1&&l!=-1&&(e=e.substring(0,i)+e.substring(i,l).replace(/:/g,";")+e.substring(l,e.length));let u=By.exec(e||""),f={},m=14;for(;m--;)f[Hy[m]]=u[m]||"";return i!=-1&&l!=-1&&(f.source=o,f.host=f.host.substring(1,f.host.length-1).replace(/;/g,":"),f.authority=f.authority.replace("[","").replace("]","").replace(/;/g,":"),f.ipv6uri=!0),f.pathNames=Uy(f,f.path),f.queryKey=Wy(f,f.query),f}function Uy(e,o){const i=/\/{2,9}/g,l=o.replace(i,"/").split("/");return(o.slice(0,1)=="/"||o.length===0)&&l.splice(0,1),o.slice(-1)=="/"&&l.splice(l.length-1,1),l}function Wy(e,o){const i={};return o.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(l,u,f){u&&(i[u]=f)}),i}const xp=typeof addEventListener=="function"&&typeof removeEventListener=="function",Ac=[];xp&&addEventListener("offline",()=>{Ac.forEach(e=>e())},!1);let Lg=class _i extends Xt{constructor(o,i={}){var l,u;if(super(),this.binaryType=Sy,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,o&&typeof o=="object"&&(i=o,o=null),o){const f=gp(o);i.hostname=f.host,i.secure=f.protocol==="https"||f.protocol==="wss",i.port=f.port,f.query&&(i.query=f.query)}else i.host&&(i.hostname=gp(i.host).host);if(ed(this,i),this.secure=i.secure!=null?i.secure:typeof location<"u"&&location.protocol==="https:",i.hostname&&!i.port&&(i.port=this.secure?"443":"80"),this.hostname=i.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=i.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),i.transportImplementations&&i.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");i.transportImplementations||!((l=i.transports)===null||l===void 0)&&l.length&&typeof i.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((u=i.transportImplementations)!==null&&u!==void 0?u:i.transports).forEach(f=>{const m=f.prototype.name;this.transports.push(m),this._transportsByName[m]=f})):(this.transports=i.transports?[...i.transports]:["polling","websocket","webtransport"],this._transportsByName=Dy),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},i),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=$y(this.opts.query)),xp&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},Ac.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(o){const i=Object.assign({},this.opts.query);i.EIO=Rg,i.transport=o,this.id&&(i.sid=this.id);const l=Object.assign({},this.opts,{query:i,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[o]);return new this._transportsByName[o](l)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const o=this.opts.rememberUpgrade&&_i.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const i=this.createTransport(o);i.open(),this.setTransport(i)}setTransport(o){this.transport&&this.transport.removeAllListeners(),this.transport=o,o.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",i=>this._onClose("transport close",i))}_probe(o){let i=this.createTransport(o),l=!1;_i.priorWebsocketSuccess=!1;const u=()=>{l||(i.send([{type:"ping",data:"probe"}]),i.once("packet",D=>{if(!l)if(D.type==="pong"&&D.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",i),!i)return;_i.priorWebsocketSuccess=i.name==="websocket",this.transport.pause(()=>{l||this.readyState!=="closed"&&(L(),this.setTransport(i),i.send([{type:"upgrade"}]),this.emitReserved("upgrade",i),i=null,this.upgrading=!1,this.flush())})}else{const X=new Error("probe error");X.transport=i.name,this.emitReserved("upgradeError",X)}}))};function f(){l||(l=!0,L(),i.close(),i=null)}const m=D=>{const X=new Error("probe error: "+D);X.transport=i.name,f(),this.emitReserved("upgradeError",X)};function v(){m("transport closed")}function w(){m("socket closed")}function G(D){i&&D.name!==i.name&&f()}const L=()=>{i.removeListener("open",u),i.removeListener("error",m),i.removeListener("close",v),this.off("close",w),this.off("upgrading",G)};i.once("open",u),i.once("error",m),i.once("close",v),this.once("close",w),this.once("upgrading",G),this._upgrades.indexOf("webtransport")!==-1&&o!=="webtransport"?this.setTimeoutFn(()=>{l||i.open()},200):i.open()}onOpen(){if(this.readyState="open",_i.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let o=0;o<this._upgrades.length;o++)this._probe(this._upgrades[o])}_onPacket(o){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",o),this.emitReserved("heartbeat"),o.type){case"open":this.onHandshake(JSON.parse(o.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const i=new Error("server error");i.code=o.data,this._onError(i);break;case"message":this.emitReserved("data",o.data),this.emitReserved("message",o.data);break}}onHandshake(o){this.emitReserved("handshake",o),this.id=o.sid,this.transport.query.sid=o.sid,this._upgrades=this._filterUpgrades(o.upgrades),this._pingInterval=o.pingInterval,this._pingTimeout=o.pingTimeout,this._maxPayload=o.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const o=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+o,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},o),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const o=this._getWritablePackets();this.transport.send(o),this._prevBufferLen=o.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let i=1;for(let l=0;l<this.writeBuffer.length;l++){const u=this.writeBuffer[l].data;if(u&&(i+=_y(u)),l>0&&i>this._maxPayload)return this.writeBuffer.slice(0,l);i+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const o=Date.now()>this._pingTimeoutTime;return o&&(this._pingTimeoutTime=0,Zc(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),o}write(o,i,l){return this._sendPacket("message",o,i,l),this}send(o,i,l){return this._sendPacket("message",o,i,l),this}_sendPacket(o,i,l,u){if(typeof i=="function"&&(u=i,i=void 0),typeof l=="function"&&(u=l,l=null),this.readyState==="closing"||this.readyState==="closed")return;l=l||{},l.compress=l.compress!==!1;const f={type:o,data:i,options:l};this.emitReserved("packetCreate",f),this.writeBuffer.push(f),u&&this.once("flush",u),this.flush()}close(){const o=()=>{this._onClose("forced close"),this.transport.close()},i=()=>{this.off("upgrade",i),this.off("upgradeError",i),o()},l=()=>{this.once("upgrade",i),this.once("upgradeError",i)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?l():o()}):this.upgrading?l():o()),this}_onError(o){if(_i.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",o),this._onClose("transport error",o)}_onClose(o,i){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),xp&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const l=Ac.indexOf(this._offlineEventListener);l!==-1&&Ac.splice(l,1)}this.readyState="closed",this.id=null,this.emitReserved("close",o,i),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(o){const i=[];for(let l=0;l<o.length;l++)~this.transports.indexOf(o[l])&&i.push(o[l]);return i}};Lg.protocol=Rg;function Vy(e,o="",i){let l=e;i=i||typeof location<"u"&&location,e==null&&(e=i.protocol+"//"+i.host),typeof e=="string"&&(e.charAt(0)==="/"&&(e.charAt(1)==="/"?e=i.protocol+e:e=i.host+e),/^(https?|wss?):\/\//.test(e)||(typeof i<"u"?e=i.protocol+"//"+e:e="https://"+e),l=gp(e)),l.port||(/^(http|ws)$/.test(l.protocol)?l.port="80":/^(http|ws)s$/.test(l.protocol)&&(l.port="443")),l.path=l.path||"/";const f=l.host.indexOf(":")!==-1?"["+l.host+"]":l.host;return l.id=l.protocol+"://"+f+":"+l.port+o,l.href=l.protocol+"://"+f+(i&&i.port===l.port?"":":"+l.port),l}const Gy=typeof ArrayBuffer=="function",qy=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e.buffer instanceof ArrayBuffer,zg=Object.prototype.toString,Ky=typeof Blob=="function"||typeof Blob<"u"&&zg.call(Blob)==="[object BlobConstructor]",Yy=typeof File=="function"||typeof File<"u"&&zg.call(File)==="[object FileConstructor]";function Bp(e){return Gy&&(e instanceof ArrayBuffer||qy(e))||Ky&&e instanceof Blob||Yy&&e instanceof File}function Tc(e,o){if(!e||typeof e!="object")return!1;if(Array.isArray(e)){for(let i=0,l=e.length;i<l;i++)if(Tc(e[i]))return!0;return!1}if(Bp(e))return!0;if(e.toJSON&&typeof e.toJSON=="function"&&arguments.length===1)return Tc(e.toJSON(),!0);for(const i in e)if(Object.prototype.hasOwnProperty.call(e,i)&&Tc(e[i]))return!0;return!1}function Qy(e){const o=[],i=e.data,l=e;return l.data=Pc(i,o),l.attachments=o.length,{packet:l,buffers:o}}function Pc(e,o,i){if(!e)return e;if(Bp(e)){const l={_placeholder:!0,num:o.length};return o.push(e),l}else if(Array.isArray(e)){const l=new Array(e.length);for(let u=0;u<e.length;u++)l[u]=Pc(e[u],o);return l}else if(typeof e=="object"&&!(e instanceof Date)){if(e.toJSON&&typeof e.toJSON=="function"&&!i)return Pc(e.toJSON(),o,!0);const l={};for(const u in e)Object.prototype.hasOwnProperty.call(e,u)&&(l[u]=Pc(e[u],o));return l}return e}function Xy(e,o){return e.data=yp(e.data,o),delete e.attachments,e}function yp(e,o){if(!e)return e;if(e&&e._placeholder===!0){if(typeof e.num=="number"&&e.num>=0&&e.num<o.length)return o[e.num];throw new Error("illegal attachments")}else if(Array.isArray(e))for(let i=0;i<e.length;i++)e[i]=yp(e[i],o);else if(typeof e=="object")for(const i in e)Object.prototype.hasOwnProperty.call(e,i)&&(e[i]=yp(e[i],o));return e}const Jy=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var ot;(function(e){e[e.CONNECT=0]="CONNECT",e[e.DISCONNECT=1]="DISCONNECT",e[e.EVENT=2]="EVENT",e[e.ACK=3]="ACK",e[e.CONNECT_ERROR=4]="CONNECT_ERROR",e[e.BINARY_EVENT=5]="BINARY_EVENT",e[e.BINARY_ACK=6]="BINARY_ACK"})(ot||(ot={}));class Zy{constructor(o){this.replacer=o}encode(o){return(o.type===ot.EVENT||o.type===ot.ACK)&&Tc(o)?this.encodeAsBinary({type:o.type===ot.EVENT?ot.BINARY_EVENT:ot.BINARY_ACK,nsp:o.nsp,data:o.data,id:o.id}):[this.encodeAsString(o)]}encodeAsString(o){let i=""+o.type;return(o.type===ot.BINARY_EVENT||o.type===ot.BINARY_ACK)&&(i+=o.attachments+"-"),o.nsp&&o.nsp!=="/"&&(i+=o.nsp+","),o.id!=null&&(i+=o.id),o.data!=null&&(i+=JSON.stringify(o.data,this.replacer)),i}encodeAsBinary(o){const i=Qy(o),l=this.encodeAsString(i.packet),u=i.buffers;return u.unshift(l),u}}class Hp extends Xt{constructor(o){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof o=="function"?{reviver:o}:o)}add(o){let i;if(typeof o=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");i=this.decodeString(o);const l=i.type===ot.BINARY_EVENT;l||i.type===ot.BINARY_ACK?(i.type=l?ot.EVENT:ot.ACK,this.reconstructor=new eb(i)):super.emitReserved("decoded",i)}else if(Bp(o)||o.base64)if(this.reconstructor)i=this.reconstructor.takeBinaryData(o),i&&(this.reconstructor=null,super.emitReserved("decoded",i));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+o)}decodeString(o){let i=0;const l={type:Number(o.charAt(0))};if(ot[l.type]===void 0)throw new Error("unknown packet type "+l.type);if(l.type===ot.BINARY_EVENT||l.type===ot.BINARY_ACK){const f=i+1;for(;o.charAt(++i)!=="-"&&i!=o.length;);const m=o.substring(f,i);if(m!=Number(m)||o.charAt(i)!=="-")throw new Error("Illegal attachments");const v=Number(m);if(!tb(v)||v<1)throw new Error("Illegal attachments");if(v>this.opts.maxAttachments)throw new Error("too many attachments");l.attachments=v}if(o.charAt(i+1)==="/"){const f=i+1;for(;++i&&!(o.charAt(i)===","||i===o.length););l.nsp=o.substring(f,i)}else l.nsp="/";const u=o.charAt(i+1);if(u!==""&&Number(u)==u){const f=i+1;for(;++i;){const m=o.charAt(i);if(m==null||Number(m)!=m){--i;break}if(i===o.length)break}l.id=Number(o.substring(f,i+1))}if(o.charAt(++i)){const f=this.tryParse(o.substr(i));if(Hp.isPayloadValid(l.type,f))l.data=f;else throw new Error("invalid payload")}return l}tryParse(o){try{return JSON.parse(o,this.opts.reviver)}catch{return!1}}static isPayloadValid(o,i){switch(o){case ot.CONNECT:return sm(i);case ot.DISCONNECT:return i===void 0;case ot.CONNECT_ERROR:return typeof i=="string"||sm(i);case ot.EVENT:case ot.BINARY_EVENT:return Array.isArray(i)&&(typeof i[0]=="number"||typeof i[0]=="string"&&Jy.indexOf(i[0])===-1);case ot.ACK:case ot.BINARY_ACK:return Array.isArray(i)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class eb{constructor(o){this.packet=o,this.buffers=[],this.reconPack=o}takeBinaryData(o){if(this.buffers.push(o),this.buffers.length===this.reconPack.attachments){const i=Xy(this.reconPack,this.buffers);return this.finishedReconstruction(),i}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const tb=Number.isInteger||function(e){return typeof e=="number"&&isFinite(e)&&Math.floor(e)===e};function sm(e){return Object.prototype.toString.call(e)==="[object Object]"}const nb=Object.freeze(Object.defineProperty({__proto__:null,Decoder:Hp,Encoder:Zy,get PacketType(){return ot}},Symbol.toStringTag,{value:"Module"}));function Ar(e,o,i){return e.on(o,i),function(){e.off(o,i)}}const rb=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class Og extends Xt{constructor(o,i,l){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=o,this.nsp=i,l&&l.auth&&(this.auth=l.auth),this._opts=Object.assign({},l),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const o=this.io;this.subs=[Ar(o,"open",this.onopen.bind(this)),Ar(o,"packet",this.onpacket.bind(this)),Ar(o,"error",this.onerror.bind(this)),Ar(o,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...o){return o.unshift("message"),this.emit.apply(this,o),this}emit(o,...i){var l,u,f;if(rb.hasOwnProperty(o))throw new Error('"'+o.toString()+'" is a reserved event name');if(i.unshift(o),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(i),this;const m={type:ot.EVENT,data:i};if(m.options={},m.options.compress=this.flags.compress!==!1,typeof i[i.length-1]=="function"){const L=this.ids++,D=i.pop();this._registerAckCallback(L,D),m.id=L}const v=(u=(l=this.io.engine)===null||l===void 0?void 0:l.transport)===null||u===void 0?void 0:u.writable,w=this.connected&&!(!((f=this.io.engine)===null||f===void 0)&&f._hasPingExpired());return this.flags.volatile&&!v||(w?(this.notifyOutgoingListeners(m),this.packet(m)):this.sendBuffer.push(m)),this.flags={},this}_registerAckCallback(o,i){var l;const u=(l=this.flags.timeout)!==null&&l!==void 0?l:this._opts.ackTimeout;if(u===void 0){this.acks[o]=i;return}const f=this.io.setTimeoutFn(()=>{delete this.acks[o];for(let v=0;v<this.sendBuffer.length;v++)this.sendBuffer[v].id===o&&this.sendBuffer.splice(v,1);i.call(this,new Error("operation has timed out"))},u),m=(...v)=>{this.io.clearTimeoutFn(f),i.apply(this,v)};m.withError=!0,this.acks[o]=m}emitWithAck(o,...i){return new Promise((l,u)=>{const f=(m,v)=>m?u(m):l(v);f.withError=!0,i.push(f),this.emit(o,...i)})}_addToQueue(o){let i;typeof o[o.length-1]=="function"&&(i=o.pop());const l={id:this._queueSeq++,tryCount:0,pending:!1,args:o,flags:Object.assign({fromQueue:!0},this.flags)};o.push((u,...f)=>(this._queue[0],u!==null?l.tryCount>this._opts.retries&&(this._queue.shift(),i&&i(u)):(this._queue.shift(),i&&i(null,...f)),l.pending=!1,this._drainQueue())),this._queue.push(l),this._drainQueue()}_drainQueue(o=!1){if(!this.connected||this._queue.length===0)return;const i=this._queue[0];i.pending&&!o||(i.pending=!0,i.tryCount++,this.flags=i.flags,this.emit.apply(this,i.args))}packet(o){o.nsp=this.nsp,this.io._packet(o)}onopen(){typeof this.auth=="function"?this.auth(o=>{this._sendConnectPacket(o)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(o){this.packet({type:ot.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},o):o})}onerror(o){this.connected||this.emitReserved("connect_error",o)}onclose(o,i){this.connected=!1,delete this.id,this.emitReserved("disconnect",o,i),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(o=>{if(!this.sendBuffer.some(l=>String(l.id)===o)){const l=this.acks[o];delete this.acks[o],l.withError&&l.call(this,new Error("socket has been disconnected"))}})}onpacket(o){if(o.nsp===this.nsp)switch(o.type){case ot.CONNECT:o.data&&o.data.sid?this.onconnect(o.data.sid,o.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case ot.EVENT:case ot.BINARY_EVENT:this.onevent(o);break;case ot.ACK:case ot.BINARY_ACK:this.onack(o);break;case ot.DISCONNECT:this.ondisconnect();break;case ot.CONNECT_ERROR:this.destroy();const l=new Error(o.data.message);l.data=o.data.data,this.emitReserved("connect_error",l);break}}onevent(o){const i=o.data||[];o.id!=null&&i.push(this.ack(o.id)),this.connected?this.emitEvent(i):this.receiveBuffer.push(Object.freeze(i))}emitEvent(o){if(this._anyListeners&&this._anyListeners.length){const i=this._anyListeners.slice();for(const l of i)l.apply(this,o)}super.emit.apply(this,o),this._pid&&o.length&&typeof o[o.length-1]=="string"&&(this._lastOffset=o[o.length-1])}ack(o){const i=this;let l=!1;return function(...u){l||(l=!0,i.packet({type:ot.ACK,id:o,data:u}))}}onack(o){const i=this.acks[o.id];typeof i=="function"&&(delete this.acks[o.id],i.withError&&o.data.unshift(null),i.apply(this,o.data))}onconnect(o,i){this.id=o,this.recovered=i&&this._pid===i,this._pid=i,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(o=>this.emitEvent(o)),this.receiveBuffer=[],this.sendBuffer.forEach(o=>{this.notifyOutgoingListeners(o),this.packet(o)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(o=>o()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:ot.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(o){return this.flags.compress=o,this}get volatile(){return this.flags.volatile=!0,this}timeout(o){return this.flags.timeout=o,this}onAny(o){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(o),this}prependAny(o){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(o),this}offAny(o){if(!this._anyListeners)return this;if(o){const i=this._anyListeners;for(let l=0;l<i.length;l++)if(o===i[l])return i.splice(l,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(o){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(o),this}prependAnyOutgoing(o){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(o),this}offAnyOutgoing(o){if(!this._anyOutgoingListeners)return this;if(o){const i=this._anyOutgoingListeners;for(let l=0;l<i.length;l++)if(o===i[l])return i.splice(l,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(o){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const i=this._anyOutgoingListeners.slice();for(const l of i)l.apply(this,o.data)}}}function Li(e){e=e||{},this.ms=e.min||100,this.max=e.max||1e4,this.factor=e.factor||2,this.jitter=e.jitter>0&&e.jitter<=1?e.jitter:0,this.attempts=0}Li.prototype.duration=function(){var e=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var o=Math.random(),i=Math.floor(o*this.jitter*e);e=(Math.floor(o*10)&1)==0?e-i:e+i}return Math.min(e,this.max)|0};Li.prototype.reset=function(){this.attempts=0};Li.prototype.setMin=function(e){this.ms=e};Li.prototype.setMax=function(e){this.max=e};Li.prototype.setJitter=function(e){this.jitter=e};class bp extends Xt{constructor(o,i){var l;super(),this.nsps={},this.subs=[],o&&typeof o=="object"&&(i=o,o=void 0),i=i||{},i.path=i.path||"/socket.io",this.opts=i,ed(this,i),this.reconnection(i.reconnection!==!1),this.reconnectionAttempts(i.reconnectionAttempts||1/0),this.reconnectionDelay(i.reconnectionDelay||1e3),this.reconnectionDelayMax(i.reconnectionDelayMax||5e3),this.randomizationFactor((l=i.randomizationFactor)!==null&&l!==void 0?l:.5),this.backoff=new Li({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(i.timeout==null?2e4:i.timeout),this._readyState="closed",this.uri=o;const u=i.parser||nb;this.encoder=new u.Encoder,this.decoder=new u.Decoder,this._autoConnect=i.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(o){return arguments.length?(this._reconnection=!!o,o||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(o){return o===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=o,this)}reconnectionDelay(o){var i;return o===void 0?this._reconnectionDelay:(this._reconnectionDelay=o,(i=this.backoff)===null||i===void 0||i.setMin(o),this)}randomizationFactor(o){var i;return o===void 0?this._randomizationFactor:(this._randomizationFactor=o,(i=this.backoff)===null||i===void 0||i.setJitter(o),this)}reconnectionDelayMax(o){var i;return o===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=o,(i=this.backoff)===null||i===void 0||i.setMax(o),this)}timeout(o){return arguments.length?(this._timeout=o,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(o){if(~this._readyState.indexOf("open"))return this;this.engine=new Lg(this.uri,this.opts);const i=this.engine,l=this;this._readyState="opening",this.skipReconnect=!1;const u=Ar(i,"open",function(){l.onopen(),o&&o()}),f=v=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",v),o?o(v):this.maybeReconnectOnOpen()},m=Ar(i,"error",f);if(this._timeout!==!1){const v=this._timeout,w=this.setTimeoutFn(()=>{u(),f(new Error("timeout")),i.close()},v);this.opts.autoUnref&&w.unref(),this.subs.push(()=>{this.clearTimeoutFn(w)})}return this.subs.push(u),this.subs.push(m),this}connect(o){return this.open(o)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const o=this.engine;this.subs.push(Ar(o,"ping",this.onping.bind(this)),Ar(o,"data",this.ondata.bind(this)),Ar(o,"error",this.onerror.bind(this)),Ar(o,"close",this.onclose.bind(this)),Ar(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(o){try{this.decoder.add(o)}catch(i){this.onclose("parse error",i)}}ondecoded(o){Zc(()=>{this.emitReserved("packet",o)},this.setTimeoutFn)}onerror(o){this.emitReserved("error",o)}socket(o,i){let l=this.nsps[o];return l?this._autoConnect&&!l.active&&l.connect():(l=new Og(this,o,i),this.nsps[o]=l),l}_destroy(o){const i=Object.keys(this.nsps);for(const l of i)if(this.nsps[l].active)return;this._close()}_packet(o){const i=this.encoder.encode(o);for(let l=0;l<i.length;l++)this.engine.write(i[l],o.options)}cleanup(){this.subs.forEach(o=>o()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(o,i){var l;this.cleanup(),(l=this.engine)===null||l===void 0||l.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",o,i),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const o=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const i=this.backoff.duration();this._reconnecting=!0;const l=this.setTimeoutFn(()=>{o.skipReconnect||(this.emitReserved("reconnect_attempt",o.backoff.attempts),!o.skipReconnect&&o.open(u=>{u?(o._reconnecting=!1,o.reconnect(),this.emitReserved("reconnect_error",u)):o.onreconnect()}))},i);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}}onreconnect(){const o=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",o)}}const ka={};function Mc(e,o){typeof e=="object"&&(o=e,e=void 0),o=o||{};const i=Vy(e,o.path||"/socket.io"),l=i.source,u=i.id,f=i.path,m=ka[u]&&f in ka[u].nsps,v=o.forceNew||o["force new connection"]||o.multiplex===!1||m;let w;return v?w=new bp(l,o):(ka[u]||(ka[u]=new bp(l,o)),w=ka[u]),i.query&&!o.query&&(o.query=i.queryKey),w.socket(i.path,o)}Object.assign(Mc,{Manager:bp,Socket:Og,io:Mc,connect:Mc});const Hs="";async function oe(e,{method:o="GET",token:i,body:l,headers:u={}}={}){const f=await fetch(`${Hs}${e}`,{method:o,cache:"no-store",headers:{"Content-Type":"application/json",...i?{Authorization:`Bearer ${i}`}:{},...u},body:l?JSON.stringify(l):void 0}),m=await f.json().catch(()=>({}));if(!f.ok){const v=new Error(m.error||`Falha na requisição (${f.status})`);throw v.status=f.status,v}return m}const ke={login(e,o){return oe("/api/auth/login",{method:"POST",body:{email:e,password:o}})},getMe(e){return oe("/api/auth/me",{token:e})},logout(e){return e?oe("/api/auth/logout",{method:"POST",token:e}).catch(()=>{}):Promise.resolve()},changePassword(e,{currentPassword:o,newPassword:i}){return oe("/api/auth/change-password",{method:"POST",token:e,body:{current_password:o,new_password:i}})},getUsers(e){return oe("/api/users",{token:e})},createUser(e,{name:o,email:i,password:l,role:u}){return oe("/api/users",{method:"POST",token:e,body:{name:o,email:i,password:l,role:u}})},updateUser(e,o,i){return oe(`/api/users/${o}`,{method:"PUT",token:e,body:i})},deleteUser(e,o){return oe(`/api/users/${o}`,{method:"DELETE",token:e})},getAuditLogs(e,{category:o="ALL",q:i="",machineId:l=null,userId:u=null,actorEmail:f="",dateFrom:m="",dateTo:v="",limit:w=100,offset:G=0}={}){const L=new URLSearchParams;o&&o!=="ALL"&&L.set("category",String(o)),i&&String(i).trim()&&L.set("q",String(i).trim()),l&&L.set("machine_id",String(l)),u&&L.set("user_id",String(u)),f&&String(f).trim()&&L.set("actor_email",String(f).trim()),m&&String(m).trim()&&L.set("date_from",String(m).trim()),v&&String(v).trim()&&L.set("date_to",String(v).trim()),w&&L.set("limit",String(w)),G>0&&L.set("offset",String(G));const D=L.toString();return oe(`/api/audit-logs${D?`?${D}`:""}`,{token:e})},getAuditActors(e){return oe("/api/audit-logs/actors",{token:e})},verifyAuditChain(e){return oe("/api/audit-logs/verify-chain",{method:"POST",token:e})},async exportAuditLogsCsv(e,{category:o="ALL",q:i="",machineId:l=null,userId:u=null,actorEmail:f="",dateFrom:m="",dateTo:v=""}={}){const w=new URLSearchParams;o&&o!=="ALL"&&w.set("category",String(o)),i&&String(i).trim()&&w.set("q",String(i).trim()),l&&w.set("machine_id",String(l)),u&&w.set("user_id",String(u)),f&&String(f).trim()&&w.set("actor_email",String(f).trim()),m&&String(m).trim()&&w.set("date_from",String(m).trim()),v&&String(v).trim()&&w.set("date_to",String(v).trim());const G=w.toString(),L=await fetch(`${Hs}/api/audit-logs/export${G?`?${G}`:""}`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!L.ok){const z=await L.json().catch(()=>({})),Q=new Error(z.error||`Falha ao exportar trilha (${L.status})`);throw Q.status=L.status,Q}const D=await L.blob(),X=L.headers.get("Content-Disposition")||"",ye=/filename="?([^"]+)"?/i.exec(X),ee=ye?ye[1]:`pulso-rmm-auditoria-forense-${new Date().toISOString().slice(0,10)}.csv`,J=L.headers.get("X-Export-SHA256")||"";return{blob:D,filename:ee,sha256:J}},auditReportPrint(e,o){return oe("/api/audit-logs/audit-report-print",{method:"POST",token:e,body:o})},getInventoryChanges(e,{machineId:o,category:i,limit:l=200}={}){const u=new URLSearchParams;o&&u.set("machine_id",o),i&&i!=="ALL"&&u.set("category",i),l&&u.set("limit",l);const f=u.toString();return oe(`/api/inventory/changes${f?`?${f}`:""}`,{token:e})},getMachineSoftware(e,o){return oe(`/api/machines/${o}/software`,{token:e})},getFleetSoftware(e,{unitId:o=null,sectorId:i=null,scope:l=null,q:u=""}={}){const f=new URLSearchParams;o&&o!=="ALL"&&f.set("unit_id",String(o)),i&&i!=="ALL"&&f.set("sector_id",String(i)),l&&l!=="ALL"&&f.set("scope",String(l)),u&&String(u).trim()&&f.set("q",String(u).trim());const m=f.toString();return oe(`/api/inventory/software${m?`?${m}`:""}`,{token:e})},async downloadAgentInstaller(e){const o=await fetch(`${Hs}/api/agent/download`,{method:"GET",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!o.ok){const f=await o.json().catch(()=>({})),m=new Error(f.error||`Falha ao baixar instalador (${o.status})`);throw m.status=o.status,m}const i=await o.blob(),l=window.URL.createObjectURL(i),u=document.createElement("a");u.href=l,u.download="IpojucaRMM-Setup.exe",document.body.appendChild(u),u.click(),u.remove(),setTimeout(()=>window.URL.revokeObjectURL(l),4e3)},revokeMachine(e,o,i=!0,l=""){return oe(`/api/machines/${o}/revoke`,{method:"POST",token:e,body:{revoked:i,reason:l}})},getUnits(e){return oe("/api/units",{token:e})},createUnit(e,o){return oe("/api/units",{method:"POST",token:e,body:o})},updateUnit(e,o,i){return oe(`/api/units/${o}`,{method:"PUT",token:e,body:i})},applyCorporateTemplate(e,o){return oe(`/api/units/${o}/apply-corporate-template`,{method:"POST",token:e})},reorganizeUnitLayout(e,o,{floorLevel:i=null}={}){return oe(`/api/units/${o}/reorganize-layout`,{method:"POST",token:e,body:i?{floor_level:Number(i)}:{}})},deleteUnit(e,o,i={}){const l=new URLSearchParams;i.target_unit_id&&l.set("target_unit_id",i.target_unit_id),i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const u=l.toString();return oe(`/api/units/${o}${u?`?${u}`:""}`,{method:"DELETE",token:e,body:i})},createSector(e,o,i){return oe(`/api/units/${o}/sectors`,{method:"POST",token:e,body:i})},updateSector(e,o,i){return oe(`/api/sectors/${o}`,{method:"PUT",token:e,body:i})},deleteSector(e,o,i={}){const l=new URLSearchParams;i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const u=l.toString();return oe(`/api/sectors/${o}${u?`?${u}`:""}`,{method:"DELETE",token:e,body:i})},getMachines(e,{unitId:o,status:i}={}){const l=new URLSearchParams;o&&l.set("unit_id",o),i&&l.set("status",i);const u=l.toString();return oe(`/api/machines${u?`?${u}`:""}`,{token:e})},getMachineDiagnostics(e,o){return oe(`/api/machines/${o}/diagnostics`,{token:e})},refreshMachineTelemetryNow(e,o){return oe(`/api/machines/${o}/refresh-telemetry`,{method:"POST",token:e})},deleteMachine(e,o,{permanent:i=!1}={}){return oe(`/api/machines/${o}${i?"?permanent=true":""}`,{method:"DELETE",token:e})},getAgentVersionInfo(){return oe("/api/agent/version")},updateMachineAgent(e,o){return oe(`/api/machines/${o}/update-agent`,{method:"POST",token:e})},updateAllAgents(e){return oe("/api/agent/update-all",{method:"POST",token:e})},getMessagesInbox(e,{filter:o,unitId:i,neighborhood:l,q:u,sort:f,limit:m}={}){const v=new URLSearchParams;o&&o!=="ALL"&&v.set("filter",o),i&&v.set("unit_id",String(i)),l&&v.set("neighborhood",l),u&&v.set("q",u),f&&v.set("sort",f),m&&v.set("limit",String(m));const w=v.toString();return oe(`/api/messages/inbox${w?`?${w}`:""}`,{token:e})},getMachineMessages(e,o){return oe(`/api/machines/${o}/messages`,{token:e})},sendMachineMessage(e,o,i){return oe(`/api/machines/${o}/messages`,{method:"POST",token:e,body:{message:i}})},ackMachineMessages(e,o){return oe(`/api/machines/${o}/messages/ack`,{method:"POST",token:e})},updateMachineLocation(e,o,{unitId:i,sectorId:l}){return oe(`/api/machines/${o}/location`,{method:"POST",token:e,body:{unit_id:i,sector_id:l}})},getTaskCatalog(e){return oe("/api/catalog/tasks",{token:e})},getApprovedPrinters(e,o,i){const l=new URLSearchParams;o&&l.set("unit_id",o),i&&l.set("machine_id",i);const u=l.toString()?`?${l.toString()}`:"";return oe(`/api/printers${u}`,{token:e})},dispatchAuthorizedTask(e,{machineId:o,taskCode:i,parameters:l,reason:u}){return oe("/api/command",{method:"POST",token:e,body:{machine_id:o,task_code:i,parameters:l,reason:u}})},getAlerts(e){return oe("/api/alerts",{token:e})},resolveAlert(e,o){return oe(`/api/alerts/${encodeURIComponent(o)}/resolve`,{method:"POST",token:e})},resolveAlertGroup(e,o){return oe("/api/alerts/resolve-group",{method:"POST",token:e,body:o})},getPolicyCatalog(e){return oe("/api/policies/catalog",{token:e})},createPolicyCategory(e,o){return oe("/api/policies/categories",{method:"POST",token:e,body:o})},updatePolicyCategory(e,o,i){return oe(`/api/policies/categories/${encodeURIComponent(o)}`,{method:"PUT",token:e,body:i})},resetPolicyCategory(e,o){return oe(`/api/policies/categories/${encodeURIComponent(o)}/reset`,{method:"POST",token:e})},deletePolicyCategory(e,o){return oe(`/api/policies/categories/${encodeURIComponent(o)}`,{method:"DELETE",token:e})},getPolicies(e){return oe("/api/policies",{token:e})},createPolicy(e,o){return oe("/api/policies",{method:"POST",token:e,body:o})},updatePolicy(e,o,i){return oe(`/api/policies/${o}`,{method:"PUT",token:e,body:i})},deletePolicy(e,o){return oe(`/api/policies/${o}`,{method:"DELETE",token:e})},getMachineEffectivePolicy(e,o){return oe(`/api/machines/${o}/effective-policy`,{token:e})},getRemoteConfig(e){return oe("/api/remote/config",{token:e})},updateRemoteConfig(e,o){return oe("/api/remote/config",{method:"PUT",token:e,body:o})},async downloadTechnicianSetupScript(e){const o=await fetch(`${Hs}/api/remote/technician-setup-script`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!o.ok){const m=await o.json().catch(()=>({})),v=new Error(m.error||`Falha ao baixar script (${o.status})`);throw v.status=o.status,v}const i=await o.text(),l=new Blob([i],{type:"text/plain;charset=utf-8"}),u=window.URL.createObjectURL(l),f=document.createElement("a");return f.href=u,f.download="pulso-remote-setup.cmd",document.body.appendChild(f),f.click(),f.remove(),window.URL.revokeObjectURL(u),{filename:"pulso-remote-setup.cmd",size:i.length}},getRemoteSessions(e,{machineId:o,limit:i=40}={}){const l=new URLSearchParams;o&&l.set("machine_id",String(o)),i&&l.set("limit",String(i));const u=l.toString();return oe(`/api/remote/sessions${u?`?${u}`:""}`,{token:e})},getMachineRemoteStatus(e,o){return oe(`/api/machines/${o}/remote-status`,{token:e})},startRemoteSession(e,o,{reason:i=""}={}){return oe(`/api/machines/${o}/remote-sessions`,{method:"POST",token:e,body:{reason:i}})},endRemoteSession(e,o){return oe(`/api/remote/sessions/${encodeURIComponent(o)}/end`,{method:"POST",token:e})},getRemoteRecordingStorage(e){return oe("/api/remote/recordings/storage",{token:e})},recompressRemoteRecordings(e,{limit:o=10}={}){return oe("/api/remote/recordings/recompress",{method:"POST",token:e,body:{limit:o}})},getRemoteSessionRecording(e,o){return oe(`/api/remote/sessions/${encodeURIComponent(o)}/recording`,{token:e})},async fetchRemoteRecordingFrameBlob(e,o,i){const l=await fetch(`${Hs}/api/remote/sessions/${encodeURIComponent(o)}/recording/frames/${Number(i)}`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!l.ok){const u=await l.json().catch(()=>({})),f=new Error(u.error||`Falha ao carregar quadro #${i} (${l.status})`);throw f.status=l.status,f}return l.blob()},async fetchRemoteRecordingVideoBlob(e,o){const i=await fetch(`${Hs}/api/remote/sessions/${encodeURIComponent(o)}/recording/video`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!i.ok){const l=await i.json().catch(()=>({})),u=new Error(l.error||`Falha ao carregar vídeo MP4 (${i.status})`);throw u.status=i.status,u}return i.blob()},verifyRemoteSessionRecording(e,o){return oe(`/api/remote/sessions/${encodeURIComponent(o)}/recording/verify`,{method:"POST",token:e})},auditRemoteRecordingExport(e,o,i="webm"){return oe(`/api/remote/sessions/${encodeURIComponent(o)}/recording/audit-export`,{method:"POST",token:e,body:{format:i}})},getNetworkDevices(e,{unitId:o,type:i,status:l,search:u}={}){const f=new URLSearchParams;o&&f.set("unitId",String(o)),i&&i!=="ALL"&&f.set("type",i),l&&l!=="ALL"&&f.set("status",l),u&&f.set("search",u);const m=f.toString()?`?${f.toString()}`:"";return oe(`/api/network/devices${m}`,{token:e})},getNetworkDeviceDetail(e,o,i=30){const l=i?`?days=${encodeURIComponent(String(i))}`:"";return oe(`/api/network/devices/${o}${l}`,{token:e})},getNetworkDevicePrintAudit(e,o,i=30){return oe(`/api/network/devices/${o}/print-audit?days=${encodeURIComponent(String(i))}`,{token:e})},dismissPrintQueueEntry(e,o){return oe(`/api/network/print-queue/${encodeURIComponent(String(o))}`,{method:"DELETE",token:e})},dismissAllPrintQueueForDevice(e,o){return oe(`/api/network/devices/${encodeURIComponent(String(o))}/print-queue`,{method:"DELETE",token:e})},clearPrintJobsForDevice(e,o){return oe(`/api/network/devices/${encodeURIComponent(String(o))}/print-jobs`,{method:"DELETE",token:e})},createNetworkDevice(e,o){return oe("/api/network/devices",{method:"POST",token:e,body:o})},updateNetworkDevice(e,o,i){return oe(`/api/network/devices/${o}`,{method:"PATCH",token:e,body:i})},deleteNetworkDevice(e,o){return oe(`/api/network/devices/${o}`,{method:"DELETE",token:e})},probeNetworkDeviceNow(e,o){return oe(`/api/network/devices/${o}/probe-now`,{method:"POST",token:e})},getUnitProbeSettings(e,o){return oe(`/api/network/units/${o}/probe`,{token:e})},updateUnitProbeSettings(e,o,i){return oe(`/api/network/units/${o}/probe`,{method:"PUT",token:e,body:i})},getDiscoveredNetworkDevices(e,o){return oe(`/api/network/units/${o}/discovered`,{token:e})},triggerUnitNetworkDiscovery(e,o,i={}){return oe(`/api/network/units/${o}/discover`,{method:"POST",token:e,body:i})},getNetworkAlerts(e,{unitId:o,deviceId:i,status:l,limit:u}={}){const f=new URLSearchParams;o&&f.set("unitId",String(o)),i&&f.set("deviceId",String(i)),l&&f.set("status",l),u&&f.set("limit",String(u));const m=f.toString()?`?${f.toString()}`:"";return oe(`/api/network/alerts${m}`,{token:e})},acknowledgeNetworkAlert(e,o){return oe(`/api/network/alerts/${o}/ack`,{method:"POST",token:e})},resolveNetworkAlert(e,o){return oe(`/api/network/alerts/${encodeURIComponent(o)}/resolve`,{method:"POST",token:e})},getHealthThresholds(e){return oe("/api/settings/health-thresholds",{token:e})},updateHealthThresholds(e,o){return oe("/api/settings/health-thresholds",{method:"PUT",token:e,body:o})},getEnergyOverview(e,{days:o=30,unitId:i=null,assetScope:l="ALL"}={}){const u=new URLSearchParams;return u.set("days",String(o)),i&&i!=="ALL"&&u.set("unit_id",String(i)),l&&u.set("asset_scope",String(l)),oe(`/api/energy/overview?${u.toString()}`,{token:e})},getMachineEnergyDetail(e,o,i=30){return oe(`/api/energy/machines/${o}?days=${Number(i)||30}`,{token:e})},getEnergySettings(e){return oe("/api/energy/settings",{token:e})},updateEnergySettings(e,o){return oe("/api/energy/settings",{method:"PUT",token:e,body:o})},updateUnitEnergySettings(e,o,i){return oe(`/api/energy/units/${o}/settings`,{method:"PUT",token:e,body:i})},updateMachineEnergyCalibration(e,o,i){return oe(`/api/energy/machines/${o}/calibration`,{method:"PUT",token:e,body:i})},updateMachineChassisType(e,o,i){return oe(`/api/machines/${o}/chassis`,{method:"PUT",token:e,body:{chassis_type:i}})},updateNetworkDeviceEnergyCalibration(e,o,i){return oe(`/api/energy/network-devices/${o}/calibration`,{method:"PUT",token:e,body:i})},getExecutiveReport(e,{preset:o="30D",startDate:i=null,endDate:l=null,unitId:u=null,sectorId:f=null,neighborhood:m=null}={}){const v=new URLSearchParams;return o&&v.set("preset",o),i&&v.set("start_date",i),l&&v.set("end_date",l),u&&u!=="ALL"&&v.set("unit_id",String(u)),f&&f!=="ALL"&&v.set("sector_id",String(f)),m&&m!=="ALL"&&v.set("neighborhood",String(m)),oe(`/api/reports/executive?${v.toString()}`,{token:e})},async downloadExecutiveReportXlsx(e,{preset:o="30D",startDate:i=null,endDate:l=null,unitId:u=null,sectorId:f=null,neighborhood:m=null,sections:v=["SLA","ENERGY","PRINTING","INVENTORY"]}={}){const w=new URLSearchParams;o&&w.set("preset",o),i&&w.set("start_date",i),l&&w.set("end_date",l),u&&u!=="ALL"&&w.set("unit_id",String(u)),f&&f!=="ALL"&&w.set("sector_id",String(f)),m&&m!=="ALL"&&w.set("neighborhood",String(m)),Array.isArray(v)&&v.length>0&&w.set("sections",v.join(","));const G=await fetch(`${Hs}/api/reports/executive/xlsx?${w.toString()}`,{method:"GET",headers:{Authorization:`Bearer ${e}`}});if(!G.ok){let ee=`Falha ao gerar planilha Excel (${G.status})`;try{const J=await G.json();J!=null&&J.error&&(ee=J.error)}catch{}throw new Error(ee)}const L=await G.blob(),D=G.headers.get("Content-Disposition")||"",X=/filename="?([^"]+)"?/i.exec(D),ye=X?X[1]:`pulso-rmm-relatorio-executivo-${new Date().toISOString().slice(0,10)}.xlsx`;return{blob:L,filename:ye}},auditExecutiveReportExport(e,o){return oe("/api/reports/executive/audit-export",{method:"POST",token:e,body:o})},getPowerSchedules(e){return oe("/api/power/schedules",{token:e})},createPowerShutdownSchedule(e,o){return oe("/api/power/schedules",{method:"POST",token:e,body:o})},updatePowerShutdownSchedule(e,o,i){return oe(`/api/power/schedules/${o}`,{method:"PUT",token:e,body:i})},deletePowerShutdownSchedule(e,o){return oe(`/api/power/schedules/${o}`,{method:"DELETE",token:e})},bulkShutdownPower(e,o){return oe("/api/power/bulk-shutdown",{method:"POST",token:e,body:o})},wakeMachine(e,o){return oe(`/api/machines/${o}/wake`,{method:"POST",token:e})},simulateAgentHeartbeat({agentUuid:e,agentToken:o,inventory:i,metrics:l}){return oe("/api/heartbeat",{method:"POST",headers:{"X-Agent-Uuid":e,"X-Agent-Token":o},body:{agent_version:"1.0.0",inventory:i,metrics:l}})}};function ob(e,o={}){const l=Mc("/dashboard",{auth:{token:e},reconnection:!0});return o.onMachineUpdated&&l.on("machine:updated",o.onMachineUpdated),o.onMachineDeleted&&l.on("machine:deleted",o.onMachineDeleted),o.onAlertTriggered&&l.on("alert:triggered",o.onAlertTriggered),o.onAlertResolved&&l.on("alert:resolved",o.onAlertResolved),o.onTaskUpdated&&l.on("task:updated",o.onTaskUpdated),o.onAgentMessage&&l.on("agent:message",o.onAgentMessage),o.onAgentMessagesAck&&l.on("agent:messages_ack",o.onAgentMessagesAck),o.onAgentMessagesDelivered&&l.on("agent:messages_delivered",o.onAgentMessagesDelivered),o.onUnitsUpdated&&l.on("units:updated",o.onUnitsUpdated),o.onAuditCreated&&l.on("audit:created",o.onAuditCreated),o.onPoliciesUpdated&&l.on("policies:updated",o.onPoliciesUpdated),o.onPolicyMachineSynced&&l.on("policy:machine_synced",o.onPolicyMachineSynced),o.onRemoteConfigUpdated&&l.on("remote:config_updated",o.onRemoteConfigUpdated),o.onRemoteSessionUpdated&&l.on("remote:session_updated",o.onRemoteSessionUpdated),o.onRemoteMachineUpdated&&l.on("remote:machine_updated",o.onRemoteMachineUpdated),o.onNetworkDeviceUpdated&&l.on("network:device_updated",o.onNetworkDeviceUpdated),o.onNetworkDiscoveryCompleted&&l.on("network:discovery_completed",o.onNetworkDiscoveryCompleted),o.onNetworkAlert&&l.on("network:alert",o.onNetworkAlert),o.onNetworkProbeUpdated&&l.on("network:probe_updated",o.onNetworkProbeUpdated),o.onNetworkPrintUpdated&&l.on("network:print_updated",o.onNetworkPrintUpdated),o.onEnergyUpdated&&l.on("energy:updated",o.onEnergyUpdated),o.onPowerSchedulesUpdated&&l.on("power:schedules_updated",o.onPowerSchedulesUpdated),o.onMachineSoftwareUpdated&&l.on("machine:software_updated",o.onMachineSoftwareUpdated),o.onHealthThresholdsUpdated&&l.on("settings:health_thresholds_updated",o.onHealthThresholdsUpdated),o.onHardwareChanged&&l.on("inventory:hardware_changed",o.onHardwareChanged),o.onConnect&&l.on("connect",o.onConnect),o.onDisconnect&&l.on("disconnect",o.onDisconnect),l}function Ie({size:e=15,strokeWidth:o=1.65,children:i,...l}){return r.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:o,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...l,children:i})}function Hc({size:e=24}){return r.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[r.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"6",fill:"#2D6A4F"}),r.jsx("path",{d:"M7.5 12.25H10.2L11.55 8.5L13.35 15.5L14.7 12.25H16.75",stroke:"#FFFFFF",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]})}function Mu(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M12 5v14M5 12h14"})})}function Lc(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 20h9"}),r.jsx("path",{d:"M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"})]})}function ds(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M3 6h18"}),r.jsx("path",{d:"M8 6V4h8v2"}),r.jsx("path",{d:"M19 6l-1 14H6L5 6"}),r.jsx("path",{d:"M10 11v6M14 11v6"})]})}function Tr(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})}function Da(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M6 9l6 6 6-6"})})}function Uc(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M15 18l-6-6 6-6"})})}function vp(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M9 18l6-6-6-6"})})}function im(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),r.jsx("path",{d:"M3 3v5h5"})]})}function am(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 3v12"}),r.jsx("path",{d:"M7 10l5 5 5-5"}),r.jsx("path",{d:"M5 20h14"})]})}function wp(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 16V7"}),r.jsx("path",{d:"M8.5 10.5L12 7l3.5 3.5"}),r.jsx("path",{d:"M20 16.5A4.5 4.5 0 0 0 17.5 8h-1.26A6.5 6.5 0 1 0 4 14.5"})]})}function lm(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),r.jsx("path",{d:"M16 17l5-5-5-5"}),r.jsx("path",{d:"M21 12H9"})]})}function Va(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"11",cy:"11",r:"7"}),r.jsx("path",{d:"M20 20l-3.5-3.5"})]})}function sb(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"7"}),r.jsx("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3"})]})}function no(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M6 9V3h12v6"}),r.jsx("path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}),r.jsx("rect",{x:"6",y:"14",width:"12",height:"7",rx:"1"})]})}function Wc(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M21 12a9 9 0 0 0-15.5-6.3L3 8"}),r.jsx("path",{d:"M3 3v5h5"}),r.jsx("path",{d:"M3 12a9 9 0 0 0 15.5 6.3L21 16"}),r.jsx("path",{d:"M21 21v-5h-5"})]})}function Qa(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M3 12h4l2.5-7 5 14 2.5-7h4"})})}function ib(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M4 17l6-6-6-6"}),r.jsx("path",{d:"M12 19h8"})]})}function ab(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M22 2L11 13"}),r.jsx("path",{d:"M22 2l-7 20-4-9-9-4 20-7z"})]})}function fs(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"}),r.jsx("path",{d:"M12 9v4M12 17h.01"})]})}function lb(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 3l9 4.5-9 4.5-9-4.5L12 3z"}),r.jsx("path",{d:"M3 12l9 4.5 9-4.5"}),r.jsx("path",{d:"M3 16.5L12 21l9-4.5"})]})}function cb(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"}),r.jsx("circle",{cx:"7",cy:"7",r:"1.2",fill:"currentColor",stroke:"none"})]})}function db(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M9 4v16"})]})}function Fg(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),r.jsx("circle",{cx:"12",cy:"12",r:"3"})]})}function Dg(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94"}),r.jsx("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"}),r.jsx("path",{d:"M14.12 14.12a3 3 0 1 1-4.24-4.24"}),r.jsx("path",{d:"M2 2l20 20"})]})}function Vc(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),r.jsx("path",{d:"M9 12l2 2 4-4"})]})}function Ga(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),r.jsx("path",{d:"M8 21h8M12 17v4"})]})}function Ei(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2"}),r.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function gr(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M20 6L9 17l-5-5"})})}function Gc(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),r.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}function Us(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})})}function To(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 2v10"}),r.jsx("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"})]})}function Up(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M22 12H2"}),r.jsx("path",{d:"M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}),r.jsx("circle",{cx:"6",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"}),r.jsx("circle",{cx:"10",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"})]})}function Bg(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M5 12.55a11 11 0 0 1 14.08 0"}),r.jsx("path",{d:"M8.53 16.11a6 6 0 0 1 6.95 0"}),r.jsx("circle",{cx:"12",cy:"19.5",r:"0.9",fill:"currentColor",stroke:"none"})]})}function ub(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),r.jsx("rect",{x:"9.5",y:"9.5",width:"5",height:"5",rx:"0.5"}),r.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})}function Hg(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"}),r.jsx("path",{d:"M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"})]})}function hs(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M12 7v5l3 2"})]})}function Lu(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z"}),r.jsx("path",{d:"M9 4v14M15 6v14"})]})}function zu(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"5",y:"4",width:"14",height:"17",rx:"2"}),r.jsx("path",{d:"M9 4V2.8A1 1 0 0 1 10 2h4a1 1 0 0 1 1 1V4"}),r.jsx("path",{d:"M9 10h6M9 14h6M9 18h4"})]})}function cm(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),r.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]})}function Ou(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"3"}),r.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"})]})}function Dw(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"9",cy:"7",r:"4"}),r.jsx("path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}),r.jsx("path",{d:"M16 3.13a4 4 0 0 1 0 7.75"})]})}function pb(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),r.jsx("path",{d:"M21 2l-9.6 9.6"}),r.jsx("path",{d:"M15.5 7.5l3 3L22 7l-3-3"})]})}function fb(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M5.6 5.6l12.8 12.8"})]})}function Bw(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"1.5"}),r.jsx("path",{d:"M9 21v-4h6v4"}),r.jsx("path",{d:"M8 7h1.5M14.5 7H16M8 11h1.5M14.5 11H16"})]})}function hb(e){return r.jsxs(Ie,{...e,children:[r.jsx("polygon",{points:"7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"}),r.jsx("path",{d:"M12 8v4M12 16h.01"})]})}function dm(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})}function mb(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M8.5 12.5l2.3 2.3 4.7-5.1"})]})}function _a(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"2.5",y:"4.5",width:"19",height:"13",rx:"2"}),r.jsx("path",{d:"M8 20.5h8M12 17.5v3"})]})}function Hw(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"6.5",y:"5",width:"3.5",height:"14",rx:"1"}),r.jsx("rect",{x:"14",y:"5",width:"3.5",height:"14",rx:"1"})]})}function Uw(e){return r.jsx(Ie,{...e,children:r.jsx("polygon",{points:"7 5 19 12 7 19 7 5"})})}function Ww(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"4"}),r.jsx("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"})]})}function Vw(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})}function Fu(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M13 4h4a2 2 0 0 1 2 2v14"}),r.jsx("path",{d:"M2 20h20"}),r.jsx("path",{d:"M13 20V4.5a1 1 0 0 0-1.26-.97L5.74 5.1A1 1 0 0 0 5 6.07V20"}),r.jsx("circle",{cx:"10.2",cy:"12",r:"0.8",fill:"currentColor",stroke:"none"})]})}function gb(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M18 6L7 17l-5-5"}),r.jsx("path",{d:"M22 10l-7.5 7.5L13 16"})]})}function Gw(e){return r.jsxs(Ie,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07"}),r.jsx("path",{d:"M19.07 4.93a10 10 0 0 1 0 14.14"})]})}function qw(e){return r.jsxs(Ie,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M22 9l-6 6M16 9l6 6"})]})}function Kw(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M15 4v16"})]})}function um(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M4 7h16M4 12h16M4 17h16"})})}function Du(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M21.21 15.89A10 10 0 1 1 8 2.83"}),r.jsx("path",{d:"M22 12A10 10 0 0 0 12 2v10z"})]})}const xb=Ks`
  0% { stroke-dashoffset: 36; }
  100% { stroke-dashoffset: 0; }
`,yb=E.div`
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
`,bb=E.section`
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
`,vb=E.header`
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
`,wb=E.div`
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
`,Sb=E.div`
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
`,jb=E.div`
  display: grid;
  grid-template-columns: 164px 1fr 196px;
  align-items: center;
  gap: 0;

  @media (max-width: 1120px) {
    grid-template-columns: 146px 1fr 172px;
  }
`,Nb=E.div`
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
`,kb=E.svg`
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
    animation: ${xb} 3.2s linear infinite;
  }
`,_b=E.div`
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
`,Eb=E.div`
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
`,Cb=E.main`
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
`,$b=E.header`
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
`,Rb=E.div`
  width: 100%;
  max-width: 380px;
  margin: auto;
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  gap: 22px;
`,Ib=E.div`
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
`,Ab=E.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,pm=E.div`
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
`,Tb=E.button`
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
`,Pb=E.div`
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
`;const Mb=E.footer`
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
`;function Lb({onAuthenticated:e,sessionNotice:o=""}){const[i,l]=y.useState(""),[u,f]=y.useState(""),[m,v]=y.useState(!1),[w,G]=y.useState(!1),[L,D]=y.useState(""),[X,ye]=y.useState("checking"),ee=!1;y.useEffect(()=>{let Q=!0;const _=new AbortController;return fetch("/api/health",{signal:_.signal}).then(R=>R.ok?R.json():Promise.reject(new Error("HTTP"))).then(R=>{Q&&ye((R==null?void 0:R.status)==="ok"?"ok":"down")}).catch(()=>{Q&&ye("down")}),()=>{Q=!1,_.abort()}},[]);async function J(Q){Q.preventDefault(),D("");const _=i.trim();if(!_||!u){D("Informe seu e-mail e senha para continuar.");return}G(!0);try{await e(_,u)}catch(R){D((R==null?void 0:R.message)||"Não foi possível autenticar. Verifique e-mail e senha.")}finally{G(!1)}}const z=X==="ok"?{color:"#2D6A4F",label:"Serviço Pulso RMM operacional"}:X==="down"?{color:"#C81E1E",label:"Servidor de API indisponível no momento"}:{color:"#7B857F",label:"Verificando disponibilidade da API..."};return r.jsxs(yb,{children:[r.jsxs(bb,{"aria-label":"Visão geral do Pulso RMM",children:[r.jsxs(vb,{children:[r.jsxs("div",{className:"brand-left",children:[r.jsx(Hc,{size:28}),r.jsx("span",{className:"brand-name",children:"Pulso RMM"})]}),r.jsx("span",{className:"brand-org",children:"Monitoramento & Gestão de Estações"})]}),r.jsxs(wb,{children:[r.jsxs("h1",{children:["Monitoramento de estações em tempo real."," ",r.jsx("span",{className:"muted",children:"Inventário, telemetria e suporte remoto."})]}),r.jsxs(Sb,{role:"img","aria-label":"Esquema da arquitetura de telemetria entre a central Pulso RMM e estações monitoradas",children:[r.jsxs("div",{className:"topo-head",children:[r.jsx("span",{children:"Arquitetura de comunicação autenticada"}),r.jsx("span",{className:"topo-proto",children:"HMAC-SHA256 · OTA"})]}),r.jsxs(jb,{children:[r.jsxs(Nb,{children:[r.jsx("span",{className:"hub-icon",children:r.jsx(Vc,{size:17})}),r.jsx("div",{className:"hub-title",children:"Central TI"}),r.jsx("div",{className:"hub-sub",children:"API · Socket.io"})]}),r.jsxs(kb,{viewBox:"0 0 180 156",preserveAspectRatio:"none","aria-hidden":"true",children:[r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"base-line",d:"M 0 78 L 180 78"}),r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 130, 180 130"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 L 180 78",style:{animationDelay:"0.9s"}}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 130, 180 130",style:{animationDelay:"1.8s"}})]}),r.jsxs(_b,{children:[r.jsxs(Bu,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(Ga,{size:14})}),r.jsx("span",{children:"Recepção"})]}),r.jsx("span",{className:"ep-tag",children:"REC"})]}),r.jsxs(Bu,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(Ga,{size:14})}),r.jsx("span",{children:"Consultórios"})]}),r.jsx("span",{className:"ep-tag",children:"CONS"})]}),r.jsxs(Bu,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(Ga,{size:14})}),r.jsx("span",{children:"Farmácia"})]}),r.jsx("span",{className:"ep-tag",children:"FARM"})]})]})]})]})]}),r.jsxs(Eb,{children:[r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Telemetria contínua"}),r.jsx("span",{className:"p-desc",children:"Agente Windows nativo em segundo plano sem interromper o atendimento."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Manutenção homologada"}),r.jsx("span",{className:"p-desc",children:"Catálogo de tarefas assinadas por estação e atualizações SHA-256."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Auditoria e LGPD"}),r.jsx("span",{className:"p-desc",children:"Controle por perfil técnico com registro completo das operações."})]})]})]}),r.jsxs(Cb,{"aria-label":"Autenticação do painel Pulso RMM",children:[r.jsxs($b,{children:[r.jsx(Hc,{size:28}),r.jsxs("div",{children:[r.jsx("div",{className:"m-title",children:"Pulso RMM"}),r.jsx("div",{className:"m-sub",children:"Monitoramento & Gestão de Estações"})]})]}),r.jsxs(Rb,{children:[r.jsxs(Ib,{children:[r.jsx("h2",{children:"Entrar no painel"}),r.jsx("p",{children:"Use sua conta autorizada pela equipe de TI."})]}),(L||o)&&r.jsxs(Pb,{role:"alert",children:[r.jsx("span",{className:"err-icon",children:r.jsx(fs,{size:16})}),r.jsx("span",{children:L||o})]}),r.jsxs(Ab,{onSubmit:J,noValidate:!0,children:[r.jsxs(pm,{children:[r.jsx("label",{htmlFor:"rmm-login-email",children:"E-mail"}),r.jsx("div",{className:"input-box",children:r.jsx("input",{id:"rmm-login-email",type:"email",autoComplete:"username",placeholder:"nome@dominio.com",value:i,onChange:Q=>l(Q.target.value),disabled:w,required:!0})})]}),r.jsxs(pm,{$hasToggle:!0,children:[r.jsx("label",{htmlFor:"rmm-login-password",children:"Senha"}),r.jsxs("div",{className:"input-box",children:[r.jsx("input",{id:"rmm-login-password",type:m?"text":"password",autoComplete:"current-password",placeholder:"Digite sua senha",value:u,onChange:Q=>f(Q.target.value),disabled:w,required:!0}),r.jsx("button",{type:"button",className:"pw-toggle",onClick:()=>v(Q=>!Q),"aria-label":m?"Ocultar senha":"Exibir senha","aria-pressed":m,disabled:w,children:m?r.jsx(Dg,{size:17}):r.jsx(Fg,{size:17})})]})]}),r.jsx(Tb,{type:"submit",disabled:w,children:w?"Validando credenciais...":"Entrar no painel"})]}),ee]}),r.jsxs(Mb,{children:[r.jsxs("div",{className:"health-row",children:[r.jsx("span",{className:"health-dot",style:{background:z.color}}),r.jsx("span",{children:z.label})]}),r.jsx("p",{className:"audit-line",children:"Sessões, comandos remotos e alterações de infraestrutura são registrados em trilha de auditoria conforme a LGPD."})]})]})]})}const fm=86400,zb=180,Ob=[{id:"ALL",label:"Todos"},{id:"ONLINE",label:"Online"},{id:"WARNING",label:"Atenção"},{id:"CRITICAL",label:"Crítico"},{id:"OFFLINE",label:"Offline"},{id:"OFFLINE_24H",label:"Offline >24h"},{id:"IDLE",label:"Ociosos"},{id:"MESSAGES",label:"Mensagens"}],Ht={NORMAL:{key:"NORMAL",accent:"#2D6A4F",beacon:"#2D6A4F",text:"#1B4332",bg:"rgba(255, 255, 255, 0.88)",pillBg:"rgba(45, 106, 79, 0.10)",border:"rgba(30, 36, 32, 0.13)",emissive:1.35},WARNING:{key:"WARNING",accent:"#B45309",beacon:"#D97706",text:"#92400E",bg:"rgba(255, 252, 245, 0.96)",pillBg:"rgba(180, 83, 9, 0.11)",border:"rgba(180, 83, 9, 0.36)",emissive:1.85},CRITICAL:{key:"CRITICAL",accent:"#C81E1E",beacon:"#DC2626",text:"#991B1B",bg:"rgba(255, 250, 250, 0.97)",pillBg:"rgba(200, 30, 30, 0.11)",border:"rgba(200, 30, 30, 0.42)",emissive:2.3},OFFLINE:{key:"OFFLINE",accent:"#64748B",beacon:"#475569",text:"#475569",bg:"rgba(248, 250, 252, 0.91)",pillBg:"rgba(100, 116, 139, 0.11)",border:"rgba(100, 116, 139, 0.28)",emissive:0},OFFLINE_24H:{key:"OFFLINE_24H",accent:"#C2410C",beacon:"#EA580C",text:"#9A3412",bg:"rgba(255, 248, 241, 0.97)",pillBg:"rgba(234, 88, 12, 0.13)",border:"rgba(234, 88, 12, 0.48)",emissive:0}},Yw="#2563EB",Ba="#0F766E",Qw="#475569",Ug={DESKTOP:"Desktop",LAPTOP:"Notebook",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",SERVER:"Servidor",UNKNOWN:"Desktop"},Fb=[{value:"DESKTOP",label:"Desktop"},{value:"LAPTOP",label:"Notebook"},{value:"MINI_PC",label:"Mini PC"},{value:"ALL_IN_ONE",label:"All-in-One"},{value:"SERVER",label:"Servidor"}];function zc(e={}){const o=String((e==null?void 0:e.inferred_chassis)||(e==null?void 0:e.chassis_type)||"").trim().toUpperCase().replace(/[\s-]+/g,"_");if(o&&o!=="UNKNOWN"&&Ug[o])return o;if(Number(e==null?void 0:e.battery_present)===1||(e==null?void 0:e.battery_present)===!0)return"LAPTOP";const i=`${(e==null?void 0:e.manufacturer)||""} ${(e==null?void 0:e.model)||""} ${(e==null?void 0:e.cpu_model)||""}`.toLowerCase();return/\b(poweredge|proliant|thinksystem|primergy|server|xeon)\b/.test(i)?"SERVER":/\b(all[- ]?in[- ]?one|aio|optiplex\s*\d{3,4}\s*aio|proone|thinkcentre\s*neo\s*\d+a)\b/.test(i)?"ALL_IN_ONE":/\b(micro|tiny|mini\b|mff|dm\b|nuc|elitedesk\s*\d+\s*mini|prodesk\s*\d+\s*mini|optiplex\s*\d+\s*micro|thinkcentre\s*m\d+q)\b/.test(i)?"MINI_PC":/\b(latitude|thinkpad|ideapad|inspiron\s*1[34567]|vostro\s*3[45]|probook|elitebook|pavilion\s*1|book|notebook|laptop|vivobook|zenbook|aspire\s*[357]|galaxy\s*book)\b/.test(i)||/\bi[3579]-\d{4,5}[upy]\b|\bryzen\s*[3579]\s*\d{4}[uh]\b/i.test(String((e==null?void 0:e.cpu_model)||""))?"LAPTOP":"DESKTOP"}function hm(e){const o=typeof e=="string"?String(e).trim().toUpperCase().replace(/[\s-]+/g,"_"):zc(e);return Ug[o]||"Desktop"}const Db=[2,4,6,8,12,16,20,24,32,40,48,64,96,128,256];function Bb(e={}){const o=Number((e==null?void 0:e.ram_total_mb)||0),i=o>0?o/1024:Number((e==null?void 0:e.ram_total_gb)||0);if(!Number.isFinite(i)||i<=0)return 0;for(const l of Db)if(i<=l+.25)return l;return Math.ceil(i/2)*2}function Hu(e){const o=Math.max(0,Math.floor(Number(e||0)));if(o<60)return"<1M";const i=Math.floor(o/60);if(i<60)return`${i}M`;const l=Math.floor(i/60);return l<48?`${l}H`:`${Math.floor(l/24)}D`}function Xw(e,o=14){const i=String(e||"ESTAÇÃO").trim();if(i.length<=o)return i;const l=i.match(/([-_]?\d{1,3})$/);if(l&&l[1].length<=4){const u=l[1],f=Math.max(5,o-u.length-1);return`${i.slice(0,f)}…${u}`}return`${i.slice(0,o-1)}…`}function Wg(e,o=Date.now()){const i=["NORMAL","WARNING","CRITICAL","OFFLINE"].includes(e==null?void 0:e.health_status)?e.health_status:"NORMAL",l=i==="OFFLINE",u=e!=null&&e.last_seen_at?Date.parse(e.last_seen_at):NaN,f=Number.isFinite(u),m=l&&f?Math.max(0,Math.floor((o-u)/1e3)):null,v=!!(l&&f&&m>=fm),w=Lp(e==null?void 0:e.agent_version,"2.3.0"),G=e==null?void 0:e.idle_seconds,L=!l&&!w&&G!==null&&G!==void 0&&Number.isFinite(Number(G)),D=L?Math.max(0,Math.floor(Number(G))):null,X=!!(L&&D>=zb),ye=!!(L&&D>=fm),ee=Math.max(0,Math.floor(Number((e==null?void 0:e.pending_messages_count)||0))),J=v?"OFFLINE_24H":i,z=Ht[J]||Ht.NORMAL;let Q="ONLINE",_="ONLINE";if(i==="CRITICAL")Q="CRÍTICO",_="CRÍTICO";else if(i==="WARNING")Q="ATENÇÃO",_="ATENÇÃO";else if(l)if(f){const U=Hu(m);Q=`OFFLINE · ${U}`,_=v?`OFF · ${U}`:`OFFLINE · ${U}`}else Q="OFFLINE",_="OFFLINE";else X&&(Q="ONLINE · OCIOSO",_="OCIOSO");let R=15;return i==="CRITICAL"?R=90:v?R=72:i==="WARNING"?R=58:l?R=34:X&&(R=24),ee>0&&(R+=50+Math.min(20,ee*4)),{rawHealth:i,visualKey:J,visual:z,isOnline:!l,isOffline:l,isOffline24h:v,hasValidLastSeen:f,offlineSeconds:m,offlineDurationShort:l&&f?Hu(m):null,hasReliableIdle:L,idleSeconds:D,idleDurationShort:L&&D>=60?Hu(D):null,isOnlineIdle:X,isIdle24h:ye,pendingMessages:ee,statusLabel:Q,compactStatusLabel:_,priority:R}}function Hb(e,o="ALL",i=Date.now()){if(!o||o==="ALL")return!0;const l=Wg(e,i);switch(o){case"ONLINE":return l.isOnline;case"WARNING":return l.rawHealth==="WARNING";case"CRITICAL":return l.rawHealth==="CRITICAL";case"OFFLINE":return l.isOffline;case"OFFLINE_24H":return l.isOffline24h;case"IDLE":return l.isOnlineIdle;case"MESSAGES":return l.pendingMessages>0;default:return!0}}function Ub(e=[],o=Date.now()){const i={total:0,online:0,normal:0,warning:0,critical:0,offline:0,offline24h:0,idle:0,supportsIdleCount:0,withMessages:0,totalPendingMessages:0};for(const l of e){const u=Wg(l,o);i.total+=1,u.isOnline&&(i.online+=1),u.rawHealth==="NORMAL"?i.normal+=1:u.rawHealth==="WARNING"?i.warning+=1:u.rawHealth==="CRITICAL"?i.critical+=1:u.rawHealth==="OFFLINE"&&(i.offline+=1),u.isOffline24h&&(i.offline24h+=1),u.hasReliableIdle&&(i.supportsIdleCount+=1),u.isOnlineIdle&&(i.idle+=1),u.pendingMessages>0&&(i.withMessages+=1,i.totalPendingMessages+=u.pendingMessages)}return i}function Wb(e,o){return le(String(e??"")).localeCompare(le(String(o??"")),"pt-BR",{sensitivity:"base",numeric:!0})}function qc(e,o=i=>i){return Array.isArray(e)?[...e].sort((i,l)=>Wb(o(i),o(l))):[]}async function Sp(e){var u;const o=String(e??"");if(!o)return!1;if(typeof navigator<"u"&&((u=navigator.clipboard)!=null&&u.writeText)&&typeof window<"u"&&window.isSecureContext)try{return await navigator.clipboard.writeText(o),!0}catch{}if(typeof document>"u")return!1;const i=document.createElement("textarea");i.value=o,i.setAttribute("readonly",""),i.style.position="fixed",i.style.top="-9999px",i.style.left="-9999px",i.style.width="1px",i.style.height="1px",i.style.opacity="0",i.style.pointerEvents="none";const l=document.activeElement;try{return document.body.appendChild(i),i.focus({preventScroll:!0}),i.select(),i.setSelectionRange(0,o.length),!!document.execCommand("copy")}catch{return!1}finally{if(i.parentNode&&i.parentNode.removeChild(i),l&&typeof l.focus=="function")try{l.focus({preventScroll:!0})}catch{}}}const mm=[{id:"DIAG",label:"Diagnóstico"},{id:"MAINT",label:"Manutenção"},{id:"SYSTEM",label:"Sistema e periféricos"}],Vb={SYNC_TELEMETRY_NOW:{group:"DIAG",label:"Coletar telemetria",subtitle:"Atualiza CPU, RAM, disco e temperatura",Icon:Qa},COLLECT_NETWORK_DIAG:{group:"DIAG",label:"Diagnóstico de rede",subtitle:"IPv4, gateway, DNS e latência local",Icon:Bg},CHECK_DISK_HEALTH:{group:"DIAG",label:"Saúde do disco",subtitle:"Integridade física SMART e volume C:",Icon:Up},LIST_TOP_PROCESSES:{group:"DIAG",label:"Top processos",subtitle:"Processos com maior uso de CPU e RAM",Icon:ub},RESTART_SPOOLER:{group:"MAINT",label:"Reiniciar spooler",subtitle:"Destrava o serviço e a fila de impressão",Icon:no},CLEAR_PRINT_QUEUE:{group:"MAINT",label:"Limpar fila de impressão",subtitle:"Cancela trabalhos travados sem reiniciar o Spooler",Icon:no},CLEAR_TEMP_CACHE:{group:"MAINT",label:"Limpar temporários",subtitle:"Remove cache obsoleto sem tocar arquivos",Icon:Hg},FLUSH_DNS_WINSOCK:{group:"MAINT",label:"Limpar cache DNS",subtitle:"Renova a tabela de resolução de nomes",Icon:Wc},UPDATE_AGENT:{group:"SYSTEM",label:"Atualizar agente (OTA)",subtitle:"Baixa, valida SHA-256 e atualiza em silêncio",Icon:wp},INSTALL_APPROVED_PRINTER:{group:"SYSTEM",label:"Instalar impressora",subtitle:"Mapeia impressora de rede homologada",Icon:no},REBOOT_WORKSTATION:{group:"SYSTEM",label:"Reiniciar estação",subtitle:"Aviso de 30s na tela antes de reiniciar",Icon:To},SHUTDOWN_WORKSTATION:{group:"SYSTEM",label:"Desligar estação",subtitle:"Aviso na tela antes de desligar (Admin N2)",Icon:To}};function Ea(e){const o=Vb[e==null?void 0:e.code];return o||{group:(e==null?void 0:e.riskLevel)==="HIGH"?"SYSTEM":"MAINT",label:le((e==null?void 0:e.title)||(e==null?void 0:e.code)||"Tarefa remota"),subtitle:le((e==null?void 0:e.description)||"Comando remoto homologado"),Icon:ib}}const Gb=Ks`
  from { opacity: 0; }
  to { opacity: 1; }
`,qb=Ks`
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,Wp=Ks`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.82); }
`,Kb={NORMAL:"Online",WARNING:"Atenção",CRITICAL:"Crítico",OFFLINE:"Offline"};function gm(e){const o=String(e||"2.3.0").trim(),i=o.match(/(\d+\.\d+(?:\.\d+)?)/);return i?`v${i[1]}`:`v${o}`}function pc(e,o=80,i=92){return e>=i?ce.colors.status.CRITICAL:e>=o?ce.colors.status.WARNING:ce.colors.textPrimary}function fc(e,o=80,i=92,l=ce.colors.brandPrimary){return e>=i?ce.colors.status.CRITICAL:e>=o?ce.colors.status.WARNING:l}const xm=E.aside`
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
`,ym=E.header`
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
`,Yb=E.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`,Qb=E.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
`,bm=E.span`
  font-family: ${({theme:e})=>e.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.72rem;
  font-weight: 600;
  color: ${({theme:e})=>e.colors.textSecondary};
  white-space: nowrap;
`,vm=E.span`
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
`,Xb=E.div`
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
`,wm=E.h2`
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: ${({theme:e})=>e.colors.textPrimary};
  line-height: 1.18;
  word-break: break-word;

  @media (max-height: 700px) {
    font-size: 1.06rem;
  }
`,Sm=E.div`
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
`,jm=E.button`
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
`,Jb=E.select`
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
`,Zb=E.div`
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
`,e1=E.div`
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
`,t1=E.div`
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
`,n1=E.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`,r1=E.div`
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
`,o1=E.div`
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
`,s1=E.div`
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
`,i1=E.div`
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
`,a1=E.dl`
  display: flex;
  flex-direction: column;
  margin: 0;
`,eo=E.div`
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
`,l1=E.div`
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
`,c1=E.button`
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
`,Nm=E.div`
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
`,km=E.div`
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
`,d1=E.div`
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
`,u1=E.div`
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
`,p1=E.div`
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
`,f1=E.div`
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
`,h1=E.div`
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
`,_m=E.button`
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
`,m1=E.section`
  display: flex;
  flex-direction: column;
  gap: 3px;
`,g1=E.div`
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
`,x1=E.div`
  display: flex;
  flex-direction: column;
`,y1=E.button`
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
      animation: ${Wp} 1.1s ease-in-out infinite;
    }
  }

  .act-chev {
    color: ${({theme:e})=>e.colors.textMuted};
    display: inline-flex;
    transition: transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1), color 150ms ease;
  }
`,b1=E.div`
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
    animation: ${({$pulsing:e})=>e?Wp:"none"} 1.2s ease-in-out infinite;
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
`,v1=E.div`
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
`,w1=E.div`
  display: flex;
  flex-direction: column;
  align-items: ${({$fromTi:e})=>e?"flex-end":"flex-start"};
`,S1=E.div`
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
`,j1=E.form`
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
  animation: ${Gb} 160ms ease-out;
`,Ra=E.div`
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
  animation: ${qb} 190ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ia=E.div`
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
`,N1=E.ol`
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
    animation: ${({$state:e})=>e==="active"?Wp:"none"} 1.25s ease-in-out infinite;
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
`,Em=E.div`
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
`,k1=E.dl`
  margin: 0;
  padding: 4px 14px;
  border-radius: 9px;
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  max-height: 260px;
  overflow-y: auto;
`,_1=E.div`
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
`,E1=E.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  max-height: 260px;
  overflow-y: auto;
`,C1=E.label`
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
`,wi=E.div`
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
`,Ln=E.button`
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
`;function Ta(e,o=!0){const i=Math.max(0,Math.floor(Number(e||0)));if(i<60)return`${i}s`;const l=Math.floor(i/60),u=i%60;if(l<60)return o&&u>0?`${l}m ${u}s`:`${l} min`;const f=Math.floor(l/60),m=l%60;if(f<24)return m>0?`${f}h ${m}m`:`${f}h`;const v=Math.floor(f/24),w=f%24;return w>0?`${v}d ${w}h`:`${v} dia(s)`}function $1(e){const o=le(e||"").trim();if(!o)return{structured:!1,items:[],message:""};const i=o.split("|").map(f=>f.trim()).filter(Boolean),l=[];let u=i.length>=2;for(const f of i){const m=f.indexOf(":");m>0&&m<36&&m<f.length-1?l.push({label:f.slice(0,m).trim(),value:f.slice(m+1).trim()}):u=!1}return u&&l.length>=2?{structured:!0,items:l,message:o}:{structured:!1,items:[],message:o}}function Cm(e){return e==="FAILED"?{label:"Falha",tone:"danger",color:ce.colors.status.CRITICAL,bg:ce.colors.statusBg.CRITICAL,lead:"A tarefa retornou erro durante a execução"}:e==="EXPIRED"?{label:"Expirado",tone:"danger",color:ce.colors.status.CRITICAL,bg:ce.colors.statusBg.CRITICAL,lead:"Tempo limite atingido sem resposta do agente"}:e==="RUNNING"?{label:"Executando",tone:"brand",color:ce.colors.brandPrimary,bg:"rgba(45, 106, 79, 0.1)",lead:"Enviando ordem assinada ao agente Windows"}:e==="DISPATCHED"||e==="PENDING"?{label:"Na fila do agente",tone:"warning",color:ce.colors.status.WARNING,bg:ce.colors.statusBg.WARNING,lead:"Aguardando retorno real do equipamento"}:{label:"Concluído",tone:"ok",color:ce.colors.status.NORMAL,bg:ce.colors.statusBg.NORMAL,lead:"Execução concluída com sucesso"}}function R1({telemetryHistory:e=[]}){const o=Array.isArray(e)&&e.length>=2,{cpuPath:i,cpuAreaPath:l,ramPath:u,lastCpuPt:f}=y.useMemo(()=>{if(!o)return{cpuPath:"",cpuAreaPath:"",ramPath:"",lastCpuPt:null};const m=e.slice(0,14).reverse(),v=400,w=36,G=(v-6)/Math.max(1,m.length-1),L=z=>m.map((Q,_)=>{const R=Math.min(100,Math.max(0,Number(Q[z]||0)));return{x:Number((_*G+2).toFixed(1)),y:Number((w-R/100*(w-8)-4).toFixed(1))}}),D=L("cpu_usage_pct"),X=L("ram_usage_pct"),ye=z=>z.map((Q,_)=>`${_===0?"M":"L"}${Q.x},${Q.y}`).join(" "),ee=ye(D),J=`${ee} L${D[D.length-1].x},${w} L${D[0].x},${w} Z`;return{cpuPath:ee,cpuAreaPath:J,ramPath:ye(X),lastCpuPt:D[D.length-1]}},[o,e]);return r.jsxs(i1,{children:[r.jsxs("div",{className:"spark-head",children:[r.jsxs("span",{children:["Histórico de uso (",e.length,")"]}),r.jsxs("div",{className:"spark-legend",children:[r.jsxs("span",{children:[r.jsx("i",{style:{background:ce.colors.brandPrimary}})," CPU"]}),r.jsxs("span",{children:[r.jsx("i",{style:{background:ce.colors.status.OFFLINE}})," RAM"]})]})]}),o?r.jsxs("svg",{width:"100%",height:"36",viewBox:"0 0 400 36",preserveAspectRatio:"xMidYMid meet",children:[r.jsx("defs",{children:r.jsxs("linearGradient",{id:"pulsoCpuGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[r.jsx("stop",{offset:"0%",stopColor:"#2D6A4F",stopOpacity:"0.2"}),r.jsx("stop",{offset:"100%",stopColor:"#2D6A4F",stopOpacity:"0.01"})]})}),r.jsx("line",{x1:"0",y1:"12",x2:"400",y2:"12",stroke:"rgba(30,36,32,0.06)"}),r.jsx("line",{x1:"0",y1:"24",x2:"400",y2:"24",stroke:"rgba(30,36,32,0.06)"}),r.jsx("path",{d:l,fill:"url(#pulsoCpuGrad)"}),r.jsx("path",{d:u,fill:"none",stroke:"#64748B",strokeWidth:"1.4",strokeDasharray:"3 2"}),r.jsx("path",{d:i,fill:"none",stroke:"#2D6A4F",strokeWidth:"1.9"}),f&&r.jsx("circle",{cx:f.x,cy:f.y,r:"3",fill:"#2D6A4F"})]}):r.jsx("span",{className:"spark-empty",children:"Aguardando ao menos 2 leituras reais para traçar a série temporal."})]})}const I1=["Suporte ao usuário","Configuração de impressora","Verificação de rede / internet","Manutenção preventiva"];function $m(e){if(!e||e.require_session_reason===void 0||e.require_session_reason===null)return!0;const o=e.require_session_reason;if(typeof o=="boolean")return o;if(typeof o=="string"){const i=o.trim().toLowerCase();return i==="true"||Number(i)===1}return!!Number(o)}function gc(e){const o=String(e||"").replace(/\s+/g,"");return o?/^\d{9}$/.test(o)?`${o.slice(0,3)} ${o.slice(3,6)} ${o.slice(6)}`:o:"—"}function Rm({token:e=null,diagnostics:o,units:i=[],chatMessages:l=[],taskCatalog:u=[],currentUser:f,requestedTab:m=null,policySyncNonce:v=0,remoteSyncNonce:w=0,energySyncNonce:G=0,softwareSyncNonce:L=0,healthThresholds:D=null,onManageMachinePolicies:X=null,onOpenRemoteSettings:ye=null,onOpenMachineAudit:ee=null,onDispatchTask:J,onLoadPrinters:z,onRefreshTelemetryNow:Q,onUpdateMachineAgent:_,onSendMessage:R,onAckMessages:U=null,onUpdateLocation:W,onDeleteMachine:fe,onFocusCamera:Z,onClose:be=null}){var Vr,et,Gr,On,Do,vs,ws,po,Bo,nn,Fn,un,Nn;const[P,qe]=y.useState(null),[we,Oe]=y.useState(null),[ie,Fe]=y.useState(null),[ut,F]=y.useState(""),[Te,M]=y.useState(null),[q,N]=y.useState(!1),[x,V]=y.useState({idle:"",active:""}),[de,ue]=y.useState(!1),[je,Me]=y.useState(!1),[ae,he]=y.useState({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),[We,Be]=y.useState(!1),[Rt,vt]=y.useState(""),[Jt,Qe]=y.useState(!1),[Ye,Ze]=y.useState(null),[Ve,Zt]=y.useState(null),[Sn,yt]=y.useState(null),[jt,gn]=y.useState("ALL"),[rt,jn]=y.useState(!1),[nt,Nt]=y.useState("DIAG"),[bt,I]=y.useState({loading:!1,items:[],updatedAt:null,loadedMachineId:null,error:""}),[Pe,De]=y.useState(""),[at,Wt]=y.useState("ALL"),[It,At]=y.useState(!1),[mt,kt]=y.useState(null),[cn,en]=y.useState(Date.now()),[He,K]=y.useState(null),[Ge,wt]=y.useState({open:!1,task:null,reason:"",delaySeconds:60,hostVerify:"",error:""}),[Ys,rr]=y.useState({busy:!1,okText:"",errText:""}),[oo,br]=y.useState(!1),so=y.useRef(null),Lr=y.useRef(null),vr=y.useRef(null),zr=y.useRef(0),io=y.useRef(0);function or(){io.current=zr.current,Zt(null)}y.useEffect(()=>{const k=setInterval(()=>en(Date.now()),1e3);return()=>clearInterval(k)},[]);const Tt=((Vr=o==null?void 0:o.machine)==null?void 0:Vr.id)||null;y.useEffect(()=>{rr({busy:!1,okText:"",errText:""})},[Tt]),y.useEffect(()=>{if(!e||!Tt){Oe(null);return}let k=!1;return ke.getMachineEffectivePolicy(e,Tt).then(H=>{k||Oe(H||null)}).catch(()=>{k||Oe(null)}),()=>{k=!0}},[e,Tt,v]),y.useEffect(()=>{if(!e||!Tt){M(null),N(!1);return}let k=!1;return ke.getMachineEnergyDetail(e,Tt,30).then(H=>{var re,Ae;k||(M(H||null),V({idle:((re=H==null?void 0:H.calibration)==null?void 0:re.custom_idle_watts)!=null?String(H.calibration.custom_idle_watts):"",active:((Ae=H==null?void 0:H.calibration)==null?void 0:Ae.custom_active_watts)!=null?String(H.calibration.custom_active_watts):""}))}).catch(()=>{k||M(null)}),()=>{k=!0}},[e,Tt,G]),y.useEffect(()=>{if(!e||!Tt){Fe(null),F("");return}let k=!1;return F(""),ke.getMachineRemoteStatus(e,Tt).then(H=>{k||(Fe(H||null),F(""),H&&!H.active_session&&he(re=>re.open&&re.step==="ACTIVE"&&!re.busy?(Ze({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),{open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}):re))}).catch(H=>{k||(Fe(null),F((H==null?void 0:H.message)||"Não foi possível consultar o status do acesso remoto."))}),()=>{k=!0}},[e,Tt,w]),y.useEffect(()=>{he({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1})},[Tt]),y.useEffect(()=>{if(ae.open&&ae.step==="CONFIRM"){const k=setTimeout(()=>{var H;try{(H=Lr.current)==null||H.focus()}catch{}},40);return()=>clearTimeout(k)}},[ae.open,ae.step]);async function Pt(){if(!(!e||!Tt))try{const k=await ke.getMachineRemoteStatus(e,Tt);Fe(k||null),F("")}catch(k){F((k==null?void 0:k.message)||"Não foi possível consultar o status do acesso remoto.")}}async function Qn(k){var Ae,Ke,$e;if(k&&k.preventDefault&&k.preventDefault(),!e||!Tt)return;const H=$m(ie),re=ae.reason.trim();if(H&&re.length<5){he(me=>({...me,error:"Informe o motivo ou número do chamado (mínimo 5 caracteres) para iniciar o acesso remoto — ou selecione um atalho rápido abaixo."}));try{(Ae=Lr.current)==null||Ae.focus()}catch{}return}he(me=>({...me,busy:!0,error:""}));try{const me=await ke.startRemoteSession(e,Tt,{reason:re});if(he(Xe=>({...Xe,open:!0,step:"ACTIVE",busy:!1,error:"",session:me.session||null,connection:me.connection||null,showPassword:!1,copiedPass:!1})),Pt(),(Ke=me==null?void 0:me.connection)!=null&&Ke.launch_uri&&typeof window<"u"&&!(($e=window.navigator)!=null&&$e.webdriver))try{const Xe=document.createElement("iframe");Xe.style.display="none",Xe.src=me.connection.launch_uri,document.body.appendChild(Xe),setTimeout(()=>{try{Xe.remove()}catch{}},2500)}catch{}}catch(me){he(Xe=>({...Xe,busy:!1,error:me.message}))}}async function Or(k){if(!(!e||!k)){he(H=>({...H,ending:!0,error:""}));try{await ke.endRemoteSession(e,k),Fe(H=>H&&{...H,active_session:null}),he({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),Ze({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),Pt()}catch(H){he(re=>({...re,ending:!1,error:H.message}))}}}y.useEffect(()=>()=>{vr.current&&clearTimeout(vr.current)},[]);const Xn=!!(Ve||He!=null&&He.open||Ge.open||oo||ae.open);y.useEffect(()=>{if(!Xn)return;function k(H){H.key==="Escape"&&(Ve?or():ae.open?he(re=>({...re,open:!1})):He!=null&&He.open?K(null):Ge.open?wt({open:!1,task:null}):oo&&br(!1))}return window.addEventListener("keydown",k),()=>window.removeEventListener("keydown",k)},[Xn,Ve,He==null?void 0:He.open,Ge.open,oo]),y.useEffect(()=>{nt==="CHAT"&&so.current&&(so.current.scrollTop=so.current.scrollHeight)},[l.length,nt]);const Rn=((et=o==null?void 0:o.machine)==null?void 0:et.id)||null,Jn=Math.max(0,Number(((Gr=o==null?void 0:o.machine)==null?void 0:Gr.pending_messages_count)||0)),Fr=y.useRef("");y.useEffect(()=>{At(!1),yt(null),De(""),Wt("ALL"),Fr.current=""},[Rn]),y.useEffect(()=>{if(!e||!Rn||rt||nt!=="SOFTWARE")return;let k=!1;return I(H=>({...H,loading:H.loadedMachineId!==Rn||H.items.length===0,error:""})),ke.getMachineSoftware(e,Rn).then(H=>{k||I({loading:!1,items:Array.isArray(H==null?void 0:H.items)?H.items:[],updatedAt:(H==null?void 0:H.software_updated_at)||null,loadedMachineId:Rn,error:""})}).catch(H=>{k||I(re=>({...re,loading:!1,loadedMachineId:Rn,error:(H==null?void 0:H.message)||"Não foi possível carregar os programas instalados."}))}),()=>{k=!0}},[e,Rn,nt,rt,L,(On=o==null?void 0:o.machine)==null?void 0:On.software_count,(Do=o==null?void 0:o.machine)==null?void 0:Do.software_updated_at]),y.useEffect(()=>{if(nt!=="CHAT"||rt||!Rn||Jn<=0||!U||(f==null?void 0:f.role)==="VIEWER"||(f==null?void 0:f.role)==="DEMO")return;const k=`${Rn}:${Jn}:${l.length}`;Fr.current!==k&&(Fr.current=k,U(Rn))},[nt,rt,Rn,Jn,l.length,U,f==null?void 0:f.role]),y.useEffect(()=>{m!=null&&m.tab&&["DIAG","SOFTWARE","ACTIONS","CHAT"].includes(m.tab)&&(Nt(m.tab),jn(!1))},[m==null?void 0:m.nonce,m==null?void 0:m.tab]);const st=((vs=o==null?void 0:o.tasks)==null?void 0:vs[0])||null;y.useEffect(()=>{if(!(!st||!Ve)&&(Ve.taskId===st.task_id||Ve.taskCode===st.task_code&&Ve.status==="RUNNING")&&st.output_summary){const k={...Ve,taskId:st.task_id,status:st.status||"COMPLETED",summary:le(st.output_summary),timestamp:new Date(st.completed_at||st.issued_at||Date.now()).toLocaleTimeString("pt-BR")};Zt(k),yt(k),Ze({type:"ok",text:`${Ve.title}: ${le(st.output_summary)}`})}},[st==null?void 0:st.task_id,st==null?void 0:st.status,st==null?void 0:st.output_summary]);async function wr(k,H){const re=String(H||"").trim();!re||!await Sp(re)||(kt(k),vr.current&&clearTimeout(vr.current),vr.current=setTimeout(()=>kt(null),1800))}const Y=(o==null?void 0:o.machine)||null;if(!Y)return r.jsx(xm,{$collapsed:rt,"aria-label":"Painel de diagnóstico da estação",children:r.jsxs(ym,{style:{borderBottom:"none"},children:[r.jsx(bm,{children:"Aguardando agentes"}),r.jsx(wm,{children:"Nenhuma estação selecionada"}),r.jsx(Sm,{children:r.jsx("span",{className:"loc-text",style:{whiteSpace:"normal"},children:"Clique em um equipamento na maquete ou instale o Agente Windows para iniciar o monitoramento."})})]})});const{tasks:Qs=[],telemetry:ao=[],telemetryHistory:Mo=[]}=o,xs=ao.length>0?ao:Mo,dn=xs[0]||null,lo=Number(Y.cpu_usage_pct)>0?Number(Y.cpu_usage_pct):Number((dn==null?void 0:dn.cpu_usage_pct)||0),Dr=Number(Y.ram_usage_pct)>0?Number(Y.ram_usage_pct):Number((dn==null?void 0:dn.ram_usage_pct)||0),ft=Number(Y.disk_usage_pct)>0?Number(Y.disk_usage_pct):Number((dn==null?void 0:dn.disk_usage_pct)||0),Zn=Number(Y.temperature_c)>0?Number(Y.temperature_c):Number((dn==null?void 0:dn.temperature_c)||0),co=ce.colors.status[Y.health_status]||ce.colors.status.NORMAL,Sr=ce.colors.statusBg[Y.health_status]||"rgba(30, 36, 32, 0.06)",Br=Math.max(0,Number(Y.idle_seconds||0)),In=Y.health_status==="OFFLINE",Lo=Y.last_seen_at?Math.max(0,Math.floor((cn-new Date(Y.last_seen_at).getTime())/1e3)):0,Hr=Y.last_seen_at?Math.max(0,Math.floor((cn-new Date(Y.last_seen_at).getTime())/1e3)):0,xn=!In&&Br>0?Br+Math.min(Hr,3):Br,ys=Lp(Y.agent_version,"2.3.0"),qt=Ta(Y.uptime_seconds||0,!1),ht=In?Lo>=86400?{badge:"Inativo >24h",alertIcon:!0,color:ce.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Desligado há ${Ta(Lo)}`}:{badge:"Offline",alertIcon:!1,color:ce.colors.status.OFFLINE,bg:ce.colors.bgSurfaceSubtle,headline:`Desligado há ${Ta(Lo)}`}:xn>=86400?{badge:"Inativo >24h",alertIcon:!0,color:ce.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Sem interação há ${Ta(xn)}`}:ys?{badge:gm(Y.agent_version||"2.2.0"),alertIcon:!1,color:ce.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.07)",headline:"Agente desatualizado · atualização recomendada"}:xn<180?{badge:`Ligado ${qt}`,alertIcon:!1,color:ce.colors.status.NORMAL,bg:ce.colors.bgSurfaceSubtle,headline:"Em uso ativo agora"}:{badge:`Ligado ${qt}`,alertIcon:!1,color:ce.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.06)",headline:`Ocioso há ${Ta(xn)}`};async function zo(){Be(!0),Ze(null);try{const k=await Q(Y.id);Ze({type:"ok",text:k.message||"Telemetria atualizada em tempo real."})}catch(k){Ze({type:"err",text:`Falha na coleta: ${k.message}`})}finally{Be(!1)}}async function Oo(k){if(k.preventDefault(),!(!Rt.trim()||!R)){Qe(!0);try{await R(Y.id,Rt.trim()),Ze({type:"ok",text:`Mensagem enviada para ${Y.hostname}.`}),vt("")}catch(H){Ze({type:"err",text:`Falha ao enviar mensagem: ${H.message}`})}finally{Qe(!1)}}}async function jr(k){const H=k.target.value;if(!H||!W)return;const[re,Ae]=H.split(":").map(Number);if(!(!re||!Ae))try{await W(Y.id,{unitId:re,sectorId:Ae}),At(!1),Ze({type:"ok",text:"Localização da estação atualizada."})}catch(Ke){Ze({type:"err",text:`Erro ao mover estação: ${Ke.message}`})}}async function uo(k){if(k.code==="INSTALL_APPROVED_PRINTER"){Fo(k);return}if(k.code==="WAKE_ON_LAN"){await Ur();return}if(k.code==="REBOOT_WORKSTATION"||k.code==="SHUTDOWN_WORKSTATION"){wt({open:!0,task:k,reason:"",delaySeconds:k.code==="SHUTDOWN_WORKSTATION"?60:30,hostVerify:"",error:""});return}await An(k)}async function An(k,H={}){var Xe,Mt;const Ae=Ea(k).label||le(k.title),Ke=++zr.current,$e=Ne=>{yt(Ne),io.current!==Ke&&Zt(Ne)};qe(k.code),Ze({type:"busy",text:`Executando "${Ae}" em ${Y.hostname}...`});const me={taskId:null,taskCode:k.code,title:Ae,status:"RUNNING",summary:`Enviando "${Ae}" para o Agente Windows (${Y.ip_address})...`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:k,paramsRef:H};Zt(me),yt(me);try{if(k.code==="SYNC_TELEMETRY_NOW"&&Q){const _t=await Q(Y.id),ve=`Estação: ${Y.hostname} | IPv4: ${Y.ip_address} | CPU: ${lo.toFixed(1)}% | RAM: ${Dr.toFixed(1)}% | Disco: ${ft.toFixed(1)}% | Temperatura: ${Zn>0?`${Zn.toFixed(1)}°C`:"N/D"}`;Ze({type:"ok",text:_t.message||ve}),$e({taskId:`sync_${Date.now().toString().slice(-5)}`,taskCode:k.code,title:Ae,status:"COMPLETED",summary:ve,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:k,paramsRef:H});return}if(k.code==="UPDATE_AGENT"&&_){const ve=(await _(Y.id)).message||"Atualização OTA silenciosa despachada para o computador.";Ze({type:"ok",text:`${Ae}: ${ve}`}),$e({taskId:`ota_${Date.now().toString().slice(-5)}`,taskCode:k.code,title:Ae,status:"COMPLETED",summary:ve,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:k,paramsRef:H});return}const Ne=await J({machineId:Y.id,taskCode:k.code,parameters:H}),Ot=((Xe=Ne==null?void 0:Ne.task)==null?void 0:Xe.status)||"DISPATCHED",lt=Ot==="DISPATCHED"||Ot==="PENDING";Ze({type:lt?"busy":Ot==="FAILED"?"err":"ok",text:lt?`Ordem enfileirada para ${Y.hostname} (aguardando execução real do agente).`:`Retorno de ${Y.hostname}: ${le(((Mt=Ne==null?void 0:Ne.task)==null?void 0:Mt.output_summary)||Ot)}`}),Ne!=null&&Ne.task&&$e({taskId:Ne.task.task_id,taskCode:Ne.task.task_code,title:Ae,status:Ot,summary:le(Ne.task.output_summary)||"Ordem autenticada na fila do Agente Windows. O retorno real aparecerá automaticamente assim que a estação concluir a tarefa (TTL 120s).",timestamp:new Date(Ne.task.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:k,paramsRef:H})}catch(Ne){Ze({type:"err",text:`Falha: ${Ne.message}`}),$e({taskId:null,taskCode:k.code,title:Ae,status:"FAILED",summary:`Erro ao despachar comando: ${Ne.message}`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:k,paramsRef:H})}finally{qe(null)}}async function Fo(k){K({open:!0,task:k,loading:!0,printers:[],selectedId:null,error:null});try{const H=z?await z(Y.unit_id,Y.id):[];K(re=>{var Ae;return re&&{...re,loading:!1,printers:H,selectedId:((Ae=H[0])==null?void 0:Ae.id)??null,error:H.length?null:"Nenhuma impressora encontrada na rede desta estação. Verifique se o agente já enviou um heartbeat com a descoberta."}})}catch(H){const re=String((H==null?void 0:H.message)||""),Ae=/Rota n[ãa]o encontrada|404/i.test(re);K(Ke=>Ke&&{...Ke,loading:!1,error:Ae?"Servidor desatualizado: a rota /api/printers não existe no backend em execução.":`Falha ao carregar impressoras: ${re}`})}}async function sr(){if(!He)return;const k=He.printers.find(re=>re.id===He.selectedId);if(!k)return;const H=He.task;K(null),await An(H,{printer_ip:k.ip_address,printer_name:k.name})}async function zi(){const k=Ge.task;if(!k)return;const H=k.code==="SHUTDOWN_WORKSTATION",re=String(Ge.reason||"").trim(),Ae=zc(Y)==="SERVER";if(H&&re.length<3){wt($e=>({...$e,error:"Informe o motivo do desligamento (mínimo 3 caracteres) para auditoria."}));return}if(H&&Ae&&String(Ge.hostVerify||"").trim().toUpperCase()!==String(Y.hostname||"").trim().toUpperCase()){wt($e=>({...$e,error:`Esta estação é um Servidor. Digite "${Y.hostname}" para confirmar.`}));return}const Ke=H?{delay_seconds:Number(Ge.delaySeconds||60),reason:re}:{};wt({open:!1,task:null,reason:"",delaySeconds:60,hostVerify:"",error:""}),await An(k,Ke)}async function Ur(){if(!(!e||!(Y!=null&&Y.id)||Ys.busy)){rr({busy:!0,okText:"",errText:""});try{const k=await ke.wakeMachine(e,Y.id);rr({busy:!1,okText:`Magic Packet enviado via ${k.probe_hostname} para ${k.target_mac}.`,errText:""}),Ze({type:"ok",text:`Sinal Wake-on-LAN enviado por ${k.probe_hostname} para ${Y.hostname} (${k.target_mac}).`})}catch(k){rr({busy:!1,okText:"",errText:k.message||"Falha ao enviar sinal Wake-on-LAN."})}}}const Nr=(f==null?void 0:f.role)==="VIEWER"||(f==null?void 0:f.role)==="DEMO",Wr=(f==null?void 0:f.role)==="DEMO",tn=i.length>0&&!!W&&!Nr,bs=!!ee&&(f==null?void 0:f.role)==="ADMIN_N2";return r.jsxs(r.Fragment,{children:[r.jsxs(xm,{$collapsed:rt,"aria-label":"Painel inspetor do computador",children:[r.jsxs(ym,{children:[r.jsxs(Yb,{children:[r.jsxs(Qb,{children:[r.jsxs(bm,{children:["#",Y.id," · ",gm(Y.agent_version)]}),r.jsxs(vm,{$color:co,$bgColor:Sr,children:[r.jsx("span",{className:"dot"}),Kb[Y.health_status]||Y.health_status]})]}),r.jsxs(Xb,{children:[r.jsx($o,{type:"button",onClick:Z,title:"Focar câmera nesta estação","aria-label":"Focar câmera nesta estação",children:r.jsx(sb,{size:15})}),r.jsx($o,{type:"button","data-desktop-only-tool":"true",onClick:()=>jn(k=>!k),title:rt?"Expandir painel":"Recolher painel","aria-label":rt?"Expandir painel":"Recolher painel",children:rt?r.jsx(Uc,{size:15}):r.jsx(vp,{size:15})}),fe&&!Nr&&r.jsx($o,{type:"button",$danger:!0,onClick:()=>br(!0),title:"Remover equipamento do painel","aria-label":"Remover equipamento do painel",children:r.jsx(ds,{size:15})}),be&&r.jsx($o,{type:"button","data-drawer-close":"true",onClick:be,title:"Fechar painel inspetor","aria-label":"Fechar painel inspetor",children:r.jsx(Tr,{size:16})})]})]}),r.jsxs("div",{children:[r.jsx(wm,{children:le(Y.hostname)}),r.jsxs(Sm,{children:[r.jsxs("span",{className:"loc-text",title:`${le(Y.unit_name)} · ${le(Y.sector_name)}`,children:[le(Y.unit_name)," · ",le(Y.sector_name)]}),!rt&&(tn||bs)&&r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5,flexShrink:0},children:[tn&&r.jsxs(jm,{type:"button",$open:It,onClick:()=>At(k=>!k),"aria-expanded":It,title:"Mover estação para outra unidade ou setor",children:[r.jsx(Gc,{size:11}),r.jsx("span",{children:It?"Fechar":"Mover"})]}),bs&&r.jsxs(jm,{type:"button","data-drawer-open-audit":"true",onClick:()=>ee(Y),title:"Abrir trilha de auditoria filtrada nesta estação",children:[r.jsx(Vc,{size:11}),r.jsx("span",{children:"Auditoria"})]})]})]})]}),It&&tn&&!rt&&r.jsx(Jb,{"aria-label":"Selecionar nova unidade e setor da estação",value:`${Y.unit_id}:${Y.sector_id}`,onChange:jr,children:qc(i,k=>k.name).map(k=>qc(k.sectors||[],H=>H.name).map(H=>r.jsxs("option",{value:`${k.id}:${H.id}`,children:[le(k.name)," — ",le(H.name)]},`${k.id}:${H.id}`)))}),r.jsxs(Zb,{$bg:ht.bg,$color:ht.color,children:[r.jsxs("span",{className:"act-left",children:[r.jsx("span",{className:"act-dot"}),r.jsx("span",{className:"act-headline",children:ht.headline})]}),r.jsxs("span",{className:"act-right",children:[ht.alertIcon&&r.jsx(fs,{size:12}),r.jsx("span",{children:ht.badge})]})]})]}),!rt&&r.jsxs(e1,{role:"tablist","aria-label":"Abas do inspetor de estação",children:[r.jsx(hc,{type:"button",role:"tab","aria-selected":nt==="DIAG",$active:nt==="DIAG",onClick:()=>Nt("DIAG"),children:r.jsx("span",{children:"Visão geral"})}),r.jsxs(hc,{type:"button",role:"tab","data-drawer-software-tab":"true","aria-selected":nt==="SOFTWARE",$active:nt==="SOFTWARE",onClick:()=>Nt("SOFTWARE"),children:[r.jsx("span",{children:"Programas"}),(()=>{const k=bt.loadedMachineId===Y.id?bt.items.length:Number(Y.software_count||0);return k>0?r.jsx("span",{className:"tab-count","data-drawer-software-badge":"true",children:k}):null})()]}),r.jsxs(hc,{type:"button",role:"tab","aria-selected":nt==="ACTIONS",$active:nt==="ACTIONS",onClick:()=>Nt("ACTIONS"),children:[r.jsx("span",{children:"Ações"}),r.jsx("span",{className:"tab-count",children:u.length})]}),R&&r.jsxs(hc,{type:"button",role:"tab","aria-selected":nt==="CHAT",$active:nt==="CHAT",$highlight:Jn>0,"data-drawer-chat-tab":"true",onClick:()=>Nt("CHAT"),children:[r.jsx("span",{children:"Chat"}),Jn>0&&r.jsx("span",{className:"tab-count","data-drawer-chat-badge":"true",children:Jn})]})]}),r.jsxs(o1,{ref:nt==="CHAT"?so:null,children:[(rt||nt==="DIAG")&&r.jsxs(r.Fragment,{children:[r.jsx(s1,{children:(()=>{const k=(D==null?void 0:D.cpu_warning_pct)??80,H=(D==null?void 0:D.cpu_critical_pct)??95,re=(D==null?void 0:D.ram_warning_pct)??85,Ae=(D==null?void 0:D.ram_critical_pct)??95,Ke=(D==null?void 0:D.disk_warning_pct)??85,$e=(D==null?void 0:D.disk_critical_pct)??95,me=(D==null?void 0:D.temp_warning_c)??75,Xe=(D==null?void 0:D.temp_critical_c)??85;return r.jsxs(r.Fragment,{children:[r.jsxs(mc,{$tone:pc(lo,k,H),children:[r.jsx("span",{className:"m-lbl",children:"CPU"}),r.jsxs("span",{className:"m-val",children:[lo.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,lo)}%`,background:fc(lo,k,H)}})})]}),r.jsxs(mc,{$tone:pc(Dr,re,Ae),children:[r.jsx("span",{className:"m-lbl",children:"RAM"}),r.jsxs("span",{className:"m-val",children:[Dr.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,Dr)}%`,background:fc(Dr,re,Ae,ce.colors.brandPrimaryLight)}})})]}),r.jsxs(mc,{$tone:pc(ft,Ke,$e),children:[r.jsx("span",{className:"m-lbl",children:"Disco"}),r.jsxs("span",{className:"m-val",children:[ft.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,ft)}%`,background:fc(ft,Ke,$e,ce.colors.status.OFFLINE)}})})]}),r.jsxs(mc,{$tone:Zn>0?pc(Zn,me,Xe):ce.colors.textMuted,children:[r.jsx("span",{className:"m-lbl",children:"Temp."}),r.jsx("span",{className:"m-val",children:Zn>0?`${Zn.toFixed(0)}°C`:"N/D"}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Zn>0?Math.min(100,Zn/95*100):0}%`,background:fc(Zn,me,Xe,ce.colors.brandPrimaryLight)}})})]})]})})()}),In&&r.jsxs(l1,{children:[r.jsx("strong",{children:"Equipamento desconectado."})," Último contato em"," ",Y.last_seen_at?new Date(Y.last_seen_at).toLocaleString("pt-BR"):"horário anterior","."]}),!rt&&r.jsxs(r.Fragment,{children:[r.jsx(R1,{telemetryHistory:xs}),r.jsxs(a1,{children:[r.jsxs(eo,{children:[r.jsx("dt",{children:"Endereço IP"}),r.jsx("dd",{className:"mono",children:r.jsxs(Vu,{type:"button",$copied:mt==="ip",onClick:()=>wr("ip",Y.ip_address),title:"Copiar endereço IPv4",children:[r.jsx("span",{children:Y.ip_address||"0.0.0.0"}),r.jsx("span",{className:"copy-ico",children:mt==="ip"?r.jsx(gr,{size:13}):r.jsx(Ei,{size:12})})]})})]}),r.jsxs(eo,{children:[r.jsx("dt",{children:"Endereço MAC"}),r.jsx("dd",{className:"mono",children:Y.mac_address?r.jsxs(Vu,{type:"button",$copied:mt==="mac",onClick:()=>wr("mac",Y.mac_address),title:"Copiar endereço MAC",children:[r.jsx("span",{children:Y.mac_address}),r.jsx("span",{className:"copy-ico",children:mt==="mac"?r.jsx(gr,{size:13}):r.jsx(Ei,{size:12})})]}):r.jsx("span",{style:{color:ce.colors.textMuted},children:"Não informado"})})]}),r.jsxs(eo,{children:[r.jsx("dt",{children:"Usuário logado"}),r.jsx("dd",{"data-drawer-logged-user":"true",children:Y.health_status==="OFFLINE"?r.jsx("span",{style:{color:ce.colors.textMuted},children:"Offline"}):Y.logged_user?r.jsxs("span",{children:[r.jsx("strong",{className:"mono",children:Y.logged_user}),Y.logged_user_display&&Y.logged_user_display.toLowerCase()!==String(Y.logged_user).toLowerCase()&&r.jsxs("span",{style:{color:ce.colors.textSecondary,fontWeight:400},children:[" ","· ",le(Y.logged_user_display)]})]}):r.jsx("span",{style:{color:ce.colors.textMuted},children:"Nenhum usuário ativo"})})]}),r.jsxs(eo,{children:[r.jsx("dt",{children:"Spooler de impressão"}),r.jsxs("dd",{style:{color:Y.spooler_running?ce.colors.status.NORMAL:ce.colors.status.CRITICAL},children:[r.jsx(no,{size:13}),r.jsx("span",{children:Y.spooler_running?"Ativo":"Parado"})]})]}),r.jsxs(eo,{children:[r.jsx("dt",{children:"Equipamento"}),r.jsxs("dd",{children:[le(Y.manufacturer||"N/D")," ",le(Y.model||"")]})]}),r.jsxs(eo,{children:[r.jsx("dt",{children:"Serial"}),r.jsx("dd",{className:"mono",children:Y.serial_number?r.jsxs(Vu,{type:"button",$copied:mt==="serial",onClick:()=>wr("serial",Y.serial_number),title:`Copiar serial (confiança ${Y.identity_confidence||"LOW"})`,children:[r.jsx("span",{children:Y.serial_number}),r.jsx("span",{style:{color:ce.colors.textMuted,fontSize:"0.68rem"},children:Y.identity_confidence||"LOW"}),r.jsx("span",{className:"copy-ico",children:mt==="serial"?r.jsx(gr,{size:13}):r.jsx(Ei,{size:12})})]}):r.jsx("span",{style:{color:ce.colors.textMuted},children:"Não informado"})})]}),r.jsxs(eo,{children:[r.jsx("dt",{children:"Tipo"}),r.jsx("dd",{children:(f==null?void 0:f.role)==="ADMIN_N2"?r.jsx("select",{"data-drawer-chassis-select":"true",disabled:je,value:zc(Y),onChange:async k=>{const H=k.target.value;if(!(!e||!Tt)){Me(!0);try{await ke.updateMachineChassisType(e,Tt,H),Ze({type:"ok",text:`Tipo atualizado para ${hm(H)} (mapa 3D e energia sincronizados).`})}catch(re){Ze({type:"err",text:re.message})}finally{Me(!1)}}},style:{height:26,padding:"0 8px",borderRadius:5,border:`1px solid ${ce.colors.borderStrong}`,background:ce.colors.bgSurface,color:ce.colors.textPrimary,fontSize:"0.75rem",fontWeight:600,cursor:"pointer"},children:Fb.map(k=>r.jsx("option",{value:k.value,children:k.label},k.value))}):r.jsx("span",{children:hm(Y)})})]}),r.jsxs(eo,{children:[r.jsx("dt",{children:"Processador"}),r.jsx("dd",{children:le(Y.cpu_model||Y.processor||"Não informado")})]}),r.jsxs(eo,{children:[r.jsx("dt",{children:"Memória e disco"}),r.jsxs("dd",{className:"mono",children:[Bb(Y)||8," GB ·"," ",Y.disk_total_gb||0," GB ",Y.disk_type||"N/D"]})]}),r.jsxs(eo,{children:[r.jsx("dt",{children:"Sistema"}),r.jsx("dd",{children:le(Y.os_version||"Windows")})]})]}),Te&&(()=>{var Xe,Mt,Ne,Ot;const k=Te.live_estimate||{},H=Te.installed_projection||{},re=Te.period_summary||{},Ae=Te.hardware_profile||{},Ke=(f==null?void 0:f.role)==="ADMIN_N2",$e=Ae.power_plan==="HIGH_PERFORMANCE"?"Alto Desempenho":Ae.power_plan==="POWER_SAVER"?"Economia":Ae.power_plan==="BALANCED"?"Equilibrado":"Padrão";async function me(lt=!1){if(!(!e||!Tt)){ue(!0);try{const _t=await ke.updateMachineEnergyCalibration(e,Tt,lt?{custom_idle_watts:null,custom_active_watts:null}:{custom_idle_watts:x.idle!==""?Number(x.idle):null,custom_active_watts:x.active!==""?Number(x.active):null});_t!=null&&_t.detail&&M(_t.detail),N(!1),Ze({type:"ok",text:lt?"Calibração manual removida — cálculo automático por hardware restaurado.":"Potência (W) calibrada com sucesso para esta estação."})}catch(_t){Ze({type:"err",text:_t.message})}finally{ue(!1)}}}return r.jsxs(Nm,{"data-machine-energy-card":"true",style:{marginTop:10},children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[r.jsx(To,{size:13}),r.jsx("span",{children:"Consumo de energia"})]}),r.jsx("span",{className:"ps-pill",style:{background:k.total_watts>0?"rgba(45,106,79,0.12)":"rgba(100,116,139,0.12)",color:k.total_watts>0?"#166534":"#475569",fontFamily:"monospace"},children:k.total_watts>0?`${Math.round(k.total_watts)} W agora`:"0 W (offline)"})]}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, minmax(0, 1fr))",gap:6},children:[r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Real (30d)"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem"},children:["R$ ",Number(re.cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(re.kwh||0).toFixed(2).replace(".",",")," kWh"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Projeção/mês"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:"#166534"},children:["R$ ",Number(H.cost_per_month_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:["R$ ",Number(H.cost_per_day_brl||0).toFixed(2).replace(".",","),"/dia"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Fora exped."}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:re.after_hours_cost_brl>0?"#B45309":"#334155"},children:["R$ ",Number(re.after_hours_cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(re.after_hours_hours||0).toFixed(1).replace(".",","),"h"]})]})]}),r.jsxs("div",{className:"ps-counts",children:["CPU ",Math.round(((Xe=k.breakdown)==null?void 0:Xe.cpu_watts)||0),"W · Plataforma"," ",Math.round((((Mt=k.breakdown)==null?void 0:Mt.platform_watts)||0)+(((Ne=k.breakdown)==null?void 0:Ne.psu_loss_watts)||0)),"W · Monitor"," ",Math.round(((Ot=k.breakdown)==null?void 0:Ot.monitors_watts)||0),"W · Plano: ",r.jsx("strong",{children:$e})]}),Array.isArray(k.warnings)&&k.warnings.length>0&&r.jsx("div",{className:"ps-event",children:k.warnings[0]}),q&&Ke?r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6,background:"#fff",padding:8,borderRadius:6,border:"1px solid rgba(30,36,32,0.1)"},children:[r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6},children:[r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Ocioso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 45",value:x.idle,onChange:lt=>V(_t=>({..._t,idle:lt.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]}),r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Em uso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 85",value:x.active,onChange:lt=>V(_t=>({..._t,active:lt.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]})]}),r.jsxs("div",{style:{display:"flex",gap:6,justifyContent:"flex-end"},children:[r.jsx("button",{type:"button",className:"ps-link",disabled:de,onClick:()=>me(!0),children:"Restaurar auto"}),r.jsx("button",{type:"button",className:"ps-link",disabled:de,onClick:()=>N(!1),children:"Cancelar"}),r.jsx("button",{type:"button",className:"ps-link",disabled:de,style:{background:"#2D6A4F",color:"#fff",borderColor:"#2D6A4F"},onClick:()=>me(!1),children:de?"Salvando...":"Salvar"})]})]}):r.jsxs("div",{className:"ps-foot",children:[r.jsxs("span",{children:[Te.city_name||"Ipojuca - PE"," · R$ ",Number(Te.effective_tariff_brl||1.125).toFixed(3).replace(".",","),"/kWh"]}),Ke&&r.jsx("button",{type:"button",className:"ps-link",onClick:()=>N(!0),children:"Calibrar (W)"})]})]})})()]})]}),!rt&&nt==="ACTIONS"&&(()=>{var ve,Tn,Ho,fo,ir,it;const k=u.filter(gt=>gt.code!=="WAKE_ON_LAN"),H=mm.map(gt=>({...gt,items:k.filter(Vt=>Ea(Vt).group===gt.id)})).filter(gt=>gt.items.length>0&&(jt==="ALL"||jt===gt.id)),re=((ve=we==null?void 0:we.sync)==null?void 0:ve.status)||"NONE",Ae=re==="APPLIED"?{label:"Aplicado",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:re==="PENDING"?{label:"Aguardando agente",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:re==="ERROR"?{label:"Erro ao aplicar",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:{label:"Sem bloqueios",bg:"rgba(107,114,128,0.12)",color:"#4B5563"},Ke=((Tn=we==null?void 0:we.blocked_domains)==null?void 0:Tn.length)||0,$e=((Ho=we==null?void 0:we.blocked_apps)==null?void 0:Ho.length)||0,me=((fo=we==null?void 0:we.allowed_domains)==null?void 0:fo.length)||0,Xe=(f==null?void 0:f.role)==="ADMIN_N2"&&!!X,Mt=(f==null?void 0:f.role)==="ADMIN_N2"||(f==null?void 0:f.role)==="TECH_N1",Ne=(ie==null?void 0:ie.active_session)||null,Ot=!!(ie!=null&&ie.can_connect),lt=!!(ie!=null&&ie.config_enabled),_t=Ne?{label:"Sessão ativa",bg:"rgba(37,99,235,0.12)",color:"#1D4ED8"}:lt?ie!=null&&ie.last_error?{label:"Atenção",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:Ot?{label:"Pronto · 1 clique",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:{label:"Configurando",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:{label:"Desativado",bg:"rgba(107,114,128,0.12)",color:"#4B5563"};return r.jsxs(r.Fragment,{children:[!ie&&ut&&r.jsxs(km,{$active:!1,"data-machine-remote-card":"error",children:[r.jsxs("div",{className:"ra-top",children:[r.jsxs("span",{className:"ra-title",children:[r.jsx(_a,{size:13}),r.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),r.jsx("span",{className:"ra-pill",style:{background:"rgba(200,30,30,0.12)",color:"#B91C1C"},children:"Indisponível"})]}),r.jsx("div",{className:"ra-error",children:ut}),r.jsx("div",{className:"ra-actions",children:r.jsx("button",{type:"button",className:"ra-sec-btn",onClick:()=>Pt(),children:"Tentar novamente"})})]}),ie&&r.jsxs(km,{$active:!!Ne,"data-machine-remote-card":"true",children:[r.jsxs("div",{className:"ra-top",children:[r.jsxs("span",{className:"ra-title",children:[r.jsx(_a,{size:13}),r.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),r.jsx("span",{className:"ra-pill","data-machine-remote-state":Ne?"ACTIVE":lt?Ot?"READY":ie.last_error?"ERROR":"PENDING":"DISABLED",style:{background:_t.bg,color:_t.color},children:_t.label})]}),r.jsx("div",{className:"ra-meta",children:Ot?r.jsxs(r.Fragment,{children:[r.jsxs("span",{children:["ID:"," ",r.jsx("span",{className:"ra-id",children:gc(ie.rustdesk_id)}),ie.rustdesk_version?` · v${ie.rustdesk_version}`:""]}),r.jsx("span",{children:"Cofre AES-256-GCM"})]}):lt?r.jsx("span",{children:"Aguardando agente v2.9.0+ concluir provisionamento desassistido na estação."}):r.jsx("span",{children:"Servidor RustDesk Self-Hosted ainda não está ativado nas Configurações."})}),ie.last_error&&r.jsx("div",{className:"ra-error",children:le(ie.last_error)}),Ne&&r.jsxs("div",{style:{fontSize:"0.7rem",color:"#1D4ED8",fontWeight:600},children:["Em suporte por"," ",r.jsx("strong",{children:le(Ne.user_name||"TI")}),Ne.reason?` · ${le(Ne.reason)}`:""]}),r.jsx("div",{className:"ra-actions",children:Mt?r.jsxs(r.Fragment,{children:[Ot?r.jsxs("button",{type:"button",className:"ra-connect-btn","data-drawer-remote-connect":"true",onClick:()=>he({open:!0,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),children:[r.jsx(_a,{size:13}),r.jsx("span",{children:"Acesso Remoto"})]}):ye&&r.jsx("button",{type:"button",className:"ps-link",style:{border:"1px solid rgba(30,36,32,0.14)",background:"#fff",color:ce.colors.brandPrimary,borderRadius:6,padding:"4px 9px",fontSize:"0.7rem",fontWeight:700,cursor:"pointer"},onClick:()=>ye(),children:"Configurar Acesso Remoto"}),Ne&&r.jsxs("button",{type:"button",className:"ra-end-btn","data-drawer-remote-end":"true",disabled:ae.ending,onClick:()=>Or(Ne.session_uuid),children:[r.jsx(To,{size:12}),r.jsx("span",{children:ae.ending?"Encerrando...":"Encerrar sessão"})]})]}):r.jsx("span",{style:{fontSize:"0.69rem",color:ce.colors.textMuted},children:"Somente Suporte N1 / Admin N2 pode iniciar sessões remotas."})})]}),we&&r.jsxs(Nm,{"data-machine-policy-card":"true",children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[Ke+$e>0?r.jsx(fb,{size:13}):r.jsx(Vc,{size:13}),r.jsx("span",{children:"Bloqueios nesta estação"})]}),r.jsx("span",{className:"ps-pill","data-machine-policy-sync":re,style:{background:Ae.bg,color:Ae.color},children:Ae.label})]}),r.jsx("div",{className:"ps-counts",children:Ke+$e>0?r.jsxs(r.Fragment,{children:[r.jsx("strong",{children:Ke})," ",Ke===1?"site bloqueado":"sites bloqueados"," ·"," ",r.jsx("strong",{children:$e})," ",$e===1?"programa bloqueado":"programas bloqueados",me>0?` · ${me} exceção(ões)`:""]}):"Nenhuma restrição ativa para esta estação."}),re==="ERROR"&&((ir=we.sync)==null?void 0:ir.last_error)&&r.jsx("div",{className:"ps-error",children:le(we.sync.last_error)}),((it=we.sync)==null?void 0:it.last_blocked_event)&&r.jsxs("div",{className:"ps-event",children:["Último bloqueio: ",le(we.sync.last_blocked_event)]}),r.jsxs("div",{className:"ps-foot",children:[r.jsx("span",{children:(we.matched_policies||[]).length>0?`Regras: ${we.matched_policies.map(gt=>le(gt.name)).slice(0,2).join(", ")}${we.matched_policies.length>2?"…":""}`:"Herança: Global → Unidade → Setor → Estação"}),Xe&&r.jsx("button",{type:"button",className:"ps-link","data-drawer-manage-policies":"true",onClick:()=>X(Y),children:"Gerenciar bloqueios"})]})]}),r.jsxs(f1,{children:[r.jsx("span",{children:"Catálogo homologado"}),r.jsx("span",{className:"lead-meta",children:"HMAC-SHA256"})]}),r.jsxs(h1,{role:"group","aria-label":"Filtrar ações por categoria",children:[r.jsxs(_m,{type:"button",$active:jt==="ALL",onClick:()=>gn("ALL"),children:["Todas (",k.length,")"]}),mm.map(gt=>r.jsx(_m,{type:"button",$active:jt===gt.id,onClick:()=>gn(gt.id),children:gt.id==="SYSTEM"?"Sistema":gt.label},gt.id))]}),H.map(gt=>r.jsxs(m1,{children:[r.jsxs(g1,{children:[r.jsx("span",{children:gt.label}),r.jsx("span",{className:"grp-count",children:gt.items.length})]}),r.jsx(x1,{children:gt.items.map(Vt=>{const Dn=Vt.permittedForCurrentUser,qr=P===Vt.code,Bn=Ea(Vt),Ss=Bn.Icon,yn=Vt.riskLevel==="MEDIUM"||Vt.riskLevel==="HIGH";return r.jsxs(y1,{type:"button",$risk:Vt.riskLevel,disabled:!Dn||qr,onClick:()=>uo(Vt),title:le(Vt.description),children:[r.jsx("span",{className:"act-ico",children:r.jsx(Ss,{size:15})}),r.jsxs("span",{className:"act-copy",children:[r.jsx("span",{className:"act-title",children:Bn.label}),r.jsx("span",{className:"act-sub",children:Bn.subtitle})]}),r.jsx("span",{className:"act-trail",children:Dn?qr?r.jsxs("span",{className:"act-busy",children:[r.jsx("i",{}),"Enviando"]}):r.jsxs(r.Fragment,{children:[yn&&r.jsx("span",{className:"act-risk-pill",children:cy[Vt.riskLevel]||Vt.riskLevel}),r.jsx("span",{className:"act-chev",children:r.jsx(vp,{size:14})})]}):r.jsx("span",{className:"act-locked",children:"Restrito"})})]},Vt.code)})})]},gt.id))]})})(),!rt&&nt==="CHAT"&&R&&r.jsx(v1,{children:l.length===0?r.jsxs(Ca,{children:[r.jsx("strong",{children:"Nenhuma mensagem nesta estação"}),"Envie uma mensagem abaixo para abrir o chat diretamente na tela do usuário logado."]}):l.slice(-40).map(k=>{const H=k.direction==="SERVER_TO_CLIENT",re=k.created_at?new Date(k.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"";return r.jsx(w1,{$fromTi:H,children:r.jsxs(S1,{$fromTi:H,children:[r.jsxs("div",{className:"cb-head",children:[r.jsx("span",{className:"cb-sender",children:le(k.sender)}),re&&r.jsx("span",{className:"cb-time",children:re})]}),r.jsx("div",{children:le(k.message)}),H&&r.jsx("div",{style:{marginTop:4,display:"inline-flex",alignItems:"center",gap:4,fontSize:"0.64rem",opacity:.82},children:Number(k.delivered_to_agent)?r.jsxs(r.Fragment,{children:[r.jsx(gb,{size:11}),r.jsx("span",{children:"Entregue no PC"})]}):r.jsxs(r.Fragment,{children:[r.jsx(hs,{size:10}),r.jsx("span",{children:"Na fila do agente"})]})})]})},k.id)})}),!rt&&nt==="SOFTWARE"&&(()=>{const k=bt.loadedMachineId===Y.id?bt.items:[],H=k.filter(me=>me.install_scope!=="USER").length,re=k.filter(me=>me.install_scope==="USER").length,Ae=Pe.trim().toLowerCase(),Ke=k.filter(me=>at==="MACHINE"&&me.install_scope==="USER"||at==="USER"&&me.install_scope!=="USER"?!1:Ae?`${me.software_name||""} ${me.publisher||""} ${me.version||""}`.toLowerCase().includes(Ae):!0).slice().sort((me,Xe)=>le(me.software_name||"").localeCompare(le(Xe.software_name||""),"pt-BR",{numeric:!0,sensitivity:"base"})),$e=(()=>{const me=bt.updatedAt||Y.software_updated_at;if(!me)return null;const Xe=new Date(me);return Number.isNaN(Xe.getTime())?null:Xe.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})})();return r.jsxs("div",{"data-drawer-software-panel":"true",children:[r.jsxs(t1,{children:[r.jsxs("div",{className:"sw-search",children:[r.jsx(Va,{size:13}),r.jsx("input",{type:"text","data-drawer-software-search":"true","aria-label":"Filtrar programas instalados na estação",placeholder:"Buscar programa, fabricante ou versão...",value:Pe,onChange:me=>De(me.target.value)}),Pe&&r.jsx("button",{type:"button",className:"sw-clear","aria-label":"Limpar busca de programas",onClick:()=>De(""),children:r.jsx(Tr,{size:12})})]}),r.jsxs("div",{className:"sw-chips-row",children:[r.jsxs("div",{className:"sw-chips",children:[r.jsxs(Uu,{type:"button","data-software-scope":"ALL",$active:at==="ALL",onClick:()=>Wt("ALL"),children:["Todos (",k.length,")"]}),r.jsxs(Uu,{type:"button","data-software-scope":"MACHINE",$active:at==="MACHINE",onClick:()=>Wt("MACHINE"),children:["Sistema (",H,")"]}),r.jsxs(Uu,{type:"button","data-software-scope":"USER",$active:at==="USER",onClick:()=>Wt("USER"),children:["Usuário (",re,")"]})]}),$e&&r.jsx("span",{className:"sw-meta",children:$e})]})]}),bt.loading?r.jsx(Ca,{children:"Carregando lista de programas instalados..."}):bt.error?r.jsx(Ca,{children:bt.error}):k.length===0?r.jsx(Ca,{children:r.jsx("div",{children:"Esta estação ainda não enviou a lista de softwares instalados (ou está aguardando a atualização automática para o agente v2.15.0)."})}):Ke.length===0?r.jsx(Ca,{children:"Nenhum programa encontrado para o filtro informado."}):r.jsx(n1,{children:Ke.map((me,Xe)=>{const Mt=Number(me.size_kb)>0?`${(Number(me.size_kb)/1024).toFixed(Number(me.size_kb)>=10240?0:1)} MB`:null,Ne=me.install_date&&/^\d{4}-\d{2}-\d{2}$/.test(me.install_date)?`${me.install_date.slice(8,10)}/${me.install_date.slice(5,7)}/${me.install_date.slice(0,4)}`:me.install_date||null,Ot=me.install_scope==="USER";return r.jsxs(r1,{"data-drawer-software-item":"true",children:[r.jsxs("div",{className:"sw-top",children:[r.jsx("span",{className:"sw-name",children:le(me.software_name)}),me.version&&r.jsxs("span",{className:"sw-ver",title:`Versão ${me.version}`,children:["v",le(me.version)]})]}),r.jsxs("div",{className:"sw-sub",children:[r.jsx("span",{className:"sw-pub",title:le(me.publisher||""),children:le(me.publisher||"Fabricante não informado")}),r.jsxs("span",{className:"sw-tags",children:[Mt&&r.jsx("span",{children:Mt}),Ne&&r.jsx("span",{children:Ne}),r.jsx("span",{className:`sw-scope-pill ${Ot?"user":"machine"}`,children:Ot?"Usuário":"Sistema"})]})]})]},me.id||`${me.software_name}-${me.version}-${Xe}`)})})]})})()]}),!rt&&(nt==="DIAG"||nt==="SOFTWARE")&&!Wr&&!!Q&&r.jsx(Wu,{children:r.jsxs(c1,{type:"button",onClick:zo,disabled:We,children:[r.jsx(Wc,{size:14}),r.jsx("span",{children:We?"Sincronizando com o agente...":nt==="SOFTWARE"?"Sincronizar lista de programas":"Atualizar telemetria agora"})]})}),!rt&&nt==="ACTIONS"&&(()=>{const k=Qs[0]||null,H=Sn||(k?{taskId:k.task_id,taskCode:k.task_code,title:Ea({code:k.task_code,title:k.task_code}).label,status:k.status||"COMPLETED",summary:le(k.output_summary||"Execução registrada no histórico."),timestamp:new Date(k.completed_at||k.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),taskRef:u.find(Ke=>Ke.code===k.task_code)||null}:null),re=H?Cm(H.status):null,Ae=H&&(H.status==="RUNNING"||H.status==="DISPATCHED"||H.status==="PENDING");return r.jsx(Wu,{children:r.jsxs(b1,{$tone:re?re.color:ce.colors.textMuted,$pulsing:!!Ae,children:[r.jsxs("div",{className:"le-left",children:[r.jsx("span",{className:"le-dot"}),r.jsxs("div",{className:"le-text",children:[r.jsx("span",{className:"le-title",children:H?`Última ação: ${H.title}`:"Pronto para executar ações"}),r.jsx("span",{className:"le-meta",children:H?`${re.label} · ${H.timestamp}`:"Clique em uma ação acima para enviar ao agente"})]})]}),H&&r.jsx("button",{type:"button",className:"le-btn",onClick:()=>Zt(H),children:"Ver retorno"})]})})})(),!rt&&nt==="CHAT"&&R&&r.jsx(Wu,{children:Nr?r.jsx("div",{style:{fontSize:"0.74rem",color:ce.colors.textSecondary},children:"Modo somente leitura: apenas Suporte N1 ou Admin N2 pode enviar mensagens."}):r.jsxs(j1,{onSubmit:Oo,children:[r.jsx("input",{type:"text","aria-label":"Mensagem para o operador do computador",placeholder:"Escrever mensagem para a estação...",value:Rt,onChange:k=>vt(k.target.value)}),r.jsxs("button",{type:"submit",disabled:Jt||!Rt.trim(),children:[r.jsx(ab,{size:13}),r.jsx("span",{children:"Enviar"})]})]})})]}),(He==null?void 0:He.open)&&r.jsx($a,{onClick:()=>K(null),children:r.jsxs(Ra,{onClick:k=>k.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Instalar impressora homologada",children:[r.jsxs(Ia,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Aa,{$tone:"brand",children:r.jsx(no,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Instalar impressora homologada"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:le(Y.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:Y.ip_address})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx($o,{type:"button",onClick:()=>K(null),"aria-label":"Fechar",children:r.jsx(Tr,{size:15})})})]}),He.loading&&r.jsxs(Em,{$tone:"warning",children:[r.jsx("span",{className:"on-ico",children:r.jsx(hs,{size:15})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:"Buscando impressoras na sub-rede"}),r.jsx("span",{className:"on-msg",children:"Consultando o catálogo homologado e a descoberta de rede da estação..."})]})]}),He.error&&r.jsx(ls,{$tone:"danger",children:He.error}),!He.loading&&He.printers.length>0&&r.jsx(E1,{children:He.printers.map(k=>{const H=k.id===He.selectedId;return r.jsxs(C1,{$selected:H,$source:k.source,children:[r.jsx("input",{type:"radio",name:"approved_printer",checked:H,onChange:()=>K(re=>re&&{...re,selectedId:k.id})}),r.jsxs("span",{className:"pr-left",children:[r.jsx("span",{className:"pr-ico",children:r.jsx(no,{size:15})}),r.jsxs("span",{className:"pr-info",children:[r.jsxs("span",{className:"pr-name",children:[r.jsx("span",{children:k.name}),r.jsx("span",{className:"pr-tag",children:k.source==="NETWORK"?"Rede":k.source==="INSTALLED"?"Instalada":"Homologada"})]}),r.jsxs("span",{className:"pr-ip",children:[k.ip_address,k.model?` · ${k.model}`:""]})]})]}),r.jsx("span",{className:"pr-check",children:H&&r.jsx(gr,{size:11,strokeWidth:2.4})})]},k.id)})}),r.jsxs(wi,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:ce.colors.textMuted},children:"Risco Alto · Admin N2"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(Ln,{type:"button",onClick:()=>K(null),children:"Cancelar"}),r.jsx(Ln,{type:"button",$variant:"primary",disabled:!He.selectedId,onClick:sr,children:"Instalar impressora"})]})]})]})}),Ge.open&&(()=>{var Ke;const k=((Ke=Ge.task)==null?void 0:Ke.code)==="SHUTDOWN_WORKSTATION",H=zc(Y)==="SERVER",re=Y.health_status!=="OFFLINE"&&!!Y.logged_user&&Number(Y.idle_seconds??999)<180,Ae=()=>wt({open:!1,task:null,reason:"",delaySeconds:60,hostVerify:"",error:""});return r.jsx($a,{onClick:Ae,children:r.jsxs(Ra,{onClick:$e=>$e.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":k?"Confirmar desligamento da estação":"Confirmar reinicialização da estação","data-power-confirm-modal":"true",children:[r.jsxs(Ia,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Aa,{$tone:"danger",children:r.jsx(To,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:k?"Desligar estação de trabalho":"Reiniciar estação de trabalho"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Ação de alto impacto · Admin N2"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Auditada"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx($o,{type:"button",onClick:Ae,"aria-label":"Fechar",children:r.jsx(Tr,{size:15})})})]}),r.jsxs(qu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:le(Y.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:Y.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Aviso na tela"}),r.jsx("span",{className:"ts-v",children:k?`${Ge.delaySeconds} segundos`:"30 segundos"})]})]}),re&&r.jsxs(ls,{$tone:"warning","data-power-active-user-alert":"true",children:[r.jsx("strong",{children:"Atenção — estação em uso agora:"})," o usuário"," ",r.jsx("span",{className:"mono",children:Y.logged_user})," está trabalhando neste momento. Salve qualquer atendimento antes de continuar."]}),H&&k&&r.jsxs(ls,{$tone:"warning",style:{borderColor:"#C81E1E",color:"#991B1B",background:"rgba(200,30,30,0.08)"},children:[r.jsx("strong",{children:"Proteção de Servidor ativa:"})," esta máquina está classificada como"," ",r.jsx("strong",{children:"Servidor"}),". Confirme digitando o hostname abaixo antes de desligar."]}),k?r.jsxs("div",{style:{display:"grid",gap:10},children:[r.jsxs("label",{style:{display:"grid",gap:4,fontSize:"0.75rem",fontWeight:600,color:ce.colors.textSecondary},children:["Contagem regressiva na tela do Windows",r.jsxs("select",{"data-power-delay-select":"true",value:Ge.delaySeconds,onChange:$e=>wt(me=>({...me,delaySeconds:Number($e.target.value),error:""})),style:{height:34,padding:"0 10px",borderRadius:6,border:`1px solid ${ce.colors.borderStrong}`,fontSize:"0.8rem"},children:[r.jsx("option",{value:30,children:"30 segundos"}),r.jsx("option",{value:60,children:"60 segundos (recomendado)"}),r.jsx("option",{value:120,children:"120 segundos (2 minutos)"})]})]}),r.jsxs("label",{style:{display:"grid",gap:4,fontSize:"0.75rem",fontWeight:600,color:ce.colors.textSecondary},children:["Motivo do desligamento (obrigatório para auditoria)",r.jsx("input",{type:"text","data-power-reason-input":"true",placeholder:"Ex.: Manutenção preventiva, fim do expediente...",value:Ge.reason,onChange:$e=>wt(me=>({...me,reason:$e.target.value,error:""})),style:{height:34,padding:"0 10px",borderRadius:6,border:`1px solid ${ce.colors.borderStrong}`,fontSize:"0.8rem"}})]}),H&&r.jsxs("label",{style:{display:"grid",gap:4,fontSize:"0.75rem",fontWeight:600,color:"#991B1B"},children:['Confirme digitando "',Y.hostname,'"',r.jsx("input",{type:"text","data-power-server-confirm":"true",placeholder:Y.hostname,value:Ge.hostVerify,onChange:$e=>wt(me=>({...me,hostVerify:$e.target.value,error:""})),style:{height:34,padding:"0 10px",borderRadius:6,border:"1px solid rgba(200,30,30,0.45)",fontSize:"0.8rem"}})]}),Ge.error&&r.jsx("div",{style:{fontSize:"0.75rem",fontWeight:600,color:"#C81E1E"},children:Ge.error})]}):r.jsx(ls,{$tone:"warning",children:"O Windows exibirá um aviso de 30 segundos para que o operador salve os documentos abertos antes da reinicialização. A ordem será registrada na auditoria."}),r.jsxs(wi,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:ce.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(Ln,{type:"button",onClick:Ae,children:"Cancelar"}),r.jsxs(Ln,{type:"button",$variant:"danger","data-power-confirm-btn":"true",onClick:zi,children:[r.jsx(To,{size:13}),r.jsx("span",{children:k?"Confirmar desligamento":"Confirmar reinício"})]})]})]})]})})})(),Ve&&(()=>{const H=Ea({code:Ve.taskCode,title:Ve.title}).Icon,re=Cm(Ve.status),Ae=$1(Ve.summary),Ke=Ve.status==="RUNNING"||Ve.status==="DISPATCHED"||Ve.status==="PENDING",$e=Ve.status==="FAILED"||Ve.status==="EXPIRED",me=$e?"error":Ke?"active":"done",Xe=$e?"error":Ke?"pending":"done";return r.jsx($a,{onClick:or,children:r.jsxs(Ra,{onClick:Mt=>Mt.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":`Execução da ação ${Ve.title}`,children:[r.jsxs(Ia,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Aa,{$tone:re.tone==="danger"?"danger":re.tone==="warning"?"warning":"brand",children:r.jsx(H,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:Ve.title}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:le(Y.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:Y.ip_address}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:Ve.timestamp})]})]})]}),r.jsxs("div",{className:"mh-right",children:[r.jsxs(vm,{$color:re.color,$bgColor:re.bg,children:[r.jsx("span",{className:"dot"}),re.label]}),r.jsx($o,{type:"button",onClick:or,"aria-label":"Fechar",children:r.jsx(Tr,{size:15})})]})]}),r.jsxs(N1,{"aria-label":"Etapas da execução remota",children:[r.jsxs(Gu,{$state:"done",children:[r.jsx("span",{className:"st-mark",children:r.jsx(gr,{size:10,strokeWidth:2.5})}),r.jsx("span",{className:"st-lbl",children:"Assinada (HMAC)"})]}),r.jsxs(Gu,{$state:me,children:[r.jsx("span",{className:"st-mark",children:me==="done"?r.jsx(gr,{size:10,strokeWidth:2.5}):me==="error"?"!":"2"}),r.jsx("span",{className:"st-lbl",children:me==="active"?"Na fila do agente":"Enviada ao agente"})]}),r.jsxs(Gu,{$state:Xe,children:[r.jsx("span",{className:"st-mark",children:Xe==="done"?r.jsx(gr,{size:10,strokeWidth:2.5}):Xe==="error"?"!":"3"}),r.jsx("span",{className:"st-lbl",children:Xe==="error"?"Falha / TTL":"Retorno recebido"})]})]}),Ae.structured?r.jsx(k1,{children:Ae.items.map((Mt,Ne)=>r.jsxs(_1,{children:[r.jsx("dt",{children:Mt.label}),r.jsx("dd",{children:Mt.value})]},Ne))}):r.jsxs(Em,{$tone:re.tone==="danger"?"danger":re.tone==="warning"?"warning":"brand",children:[r.jsx("span",{className:"on-ico",children:$e?r.jsx(fs,{size:16}):Ke?r.jsx(hs,{size:16}):r.jsx(gr,{size:16})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:re.lead}),r.jsx("span",{className:"on-msg",children:Ae.message})]})]}),r.jsxs(wi,{children:[r.jsx("div",{className:"mf-left",children:r.jsxs(Ln,{type:"button",$variant:"ghost",$copied:mt==="report",onClick:()=>wr("report",Ae.message),title:"Copiar saída completa da tarefa",children:[mt==="report"?r.jsx(gr,{size:13}):r.jsx(Ei,{size:13}),r.jsx("span",{children:mt==="report"?"Copiado":"Copiar resultado"})]})}),r.jsxs("div",{className:"mf-right",children:[Ve.taskRef&&!Ke&&r.jsxs(Ln,{type:"button",onClick:()=>An(Ve.taskRef,Ve.paramsRef||{}),children:[r.jsx(Wc,{size:13}),r.jsx("span",{children:"Executar novamente"})]}),r.jsx(Ln,{type:"button",$variant:"primary",onClick:or,children:"Fechar"})]})]})]})})})(),oo&&r.jsx($a,{onClick:()=>br(!1),children:r.jsxs(Ra,{onClick:k=>k.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar remoção de equipamento",children:[r.jsxs(Ia,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Aa,{$tone:"warning",children:r.jsx(ds,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Remover estação do painel"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Remoção reversível"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Movida para Inventário → Revogados"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx($o,{type:"button",onClick:()=>br(!1),"aria-label":"Fechar",children:r.jsx(Tr,{size:15})})})]}),r.jsxs(qu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:le(Y.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:Y.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Setor"}),r.jsx("span",{className:"ts-v",children:le(Y.sector_name||"N/D")})]})]}),r.jsxs(ls,{$tone:"warning",children:["Esta estação sairá do Mapa 3D e do Painel Rede, mas permanecerá salva em"," ",r.jsx("strong",{children:"Inventário → Computadores → Revogados"}),". Um Admin N2 poderá reativá-la a qualquer momento ou excluí-la definitivamente."]}),r.jsxs(wi,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:ce.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(Ln,{type:"button",onClick:()=>br(!1),children:"Cancelar"}),r.jsx(Ln,{type:"button",$variant:"danger","data-drawer-confirm-remove":"true",onClick:async()=>{br(!1),fe&&await fe(Y.id)},children:"Mover para Revogados"})]})]})]})}),ae.open&&r.jsx($a,{onClick:()=>!ae.busy&&!ae.ending&&he(k=>({...k,open:!1})),children:r.jsxs(Ra,{onClick:k=>k.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Acesso remoto desassistido","data-remote-session-modal":"true",children:[r.jsxs(Ia,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Aa,{$tone:"brand",children:r.jsx(_a,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:ae.step==="ACTIVE"?"Sessão remota iniciada (Auditada)":"Iniciar acesso remoto (1 clique)"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:le(Y.hostname)}),r.jsx("span",{children:"·"}),r.jsxs("span",{className:"m-mono",children:["ID ",gc(((ws=ae.connection)==null?void 0:ws.rustdesk_id)||(ie==null?void 0:ie.rustdesk_id))]})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx($o,{type:"button",onClick:()=>he(k=>({...k,open:!1})),"aria-label":"Fechar",children:r.jsx(Tr,{size:15})})})]}),ae.error&&r.jsx(ls,{$tone:"danger",children:ae.error}),ae.step==="CONFIRM"?(()=>{const k=$m(ie),H=ae.reason.trim().length,re=Math.max(0,5-H),Ae=!k||H>=5,Ke=!!(ae.error&&k&&H<5);return r.jsxs("form",{noValidate:!0,onSubmit:Qn,style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsxs(qu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:le(Y.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"RustDesk ID"}),r.jsx("span",{className:"ts-v",children:gc(ie==null?void 0:ie.rustdesk_id)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Servidor"}),r.jsx("span",{className:"ts-v",children:(ie==null?void 0:ie.server_host)||"Self-Hosted"})]})]}),r.jsxs(d1,{$ok:Ae,$invalid:Ke,children:[r.jsxs("div",{className:"rf-head",children:[r.jsx("label",{htmlFor:"remote-session-reason",children:k?"Motivo ou nº do chamado * (obrigatório)":"Motivo ou nº do chamado (opcional — registrado na auditoria)"}),k&&r.jsx("span",{className:"rf-status","data-remote-reason-status":"true",children:Ae?"✓ Pronto para conectar":`Faltam ${re} caractere${re===1?"":"s"}`})]}),r.jsx("input",{ref:Lr,id:"remote-session-reason",type:"text",maxLength:255,"aria-required":k,"aria-invalid":Ke,placeholder:"Ex.: Chamado #4412 — Configuração de impressora na recepção",value:ae.reason,onChange:$e=>he(me=>({...me,reason:$e.target.value,error:""}))}),r.jsxs("div",{className:"rf-chips",role:"group","aria-label":"Atalhos rápidos de motivo",children:[r.jsx("span",{className:"rf-chips-label",children:"Atalhos:"}),I1.map($e=>r.jsx("button",{type:"button",className:"rf-chip","data-remote-reason-chip":$e,"data-active":ae.reason.trim()===$e?"true":"false",onClick:()=>{var me;he(Xe=>({...Xe,reason:$e,error:""}));try{(me=Lr.current)==null||me.focus()}catch{}},children:$e},$e))]})]}),r.jsx(ls,{$tone:"brand",children:"Conexão direta sem pedir código ao usuário. Por transparência LGPD, um aviso discreto será exibido na bandeja da estação informando o suporte da TI."}),r.jsxs(wi,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:ce.colors.textMuted},children:"Cofre AES-256-GCM · Rotação automática pós-sessão"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(Ln,{type:"button",disabled:ae.busy,onClick:()=>he($e=>({...$e,open:!1})),children:"Cancelar"}),r.jsx(Ln,{type:"submit",$variant:"primary",disabled:ae.busy,"data-remote-confirm-connect":"true",children:ae.busy?"Abrindo sessão...":"Conectar agora"})]})]})]})})():r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsx(ls,{$tone:"ok",children:"Sessão auditada registrada e aviso LGPD enviado à estação. Clique abaixo para abrir o RustDesk diretamente (ou copie a senha individual se abrir manualmente)."}),r.jsxs(p1,{children:[r.jsxs("a",{className:"ra-launch-primary",href:((po=ae.connection)==null?void 0:po.launch_uri)||"#","data-remote-launch-uri":((Bo=ae.connection)==null?void 0:Bo.launch_uri)||"",children:[r.jsx(_a,{size:14}),r.jsx("span",{children:"Abrir 1 clique (pulso-remote://)"})]}),r.jsx("a",{className:"ra-launch-secondary",href:((nn=ae.connection)==null?void 0:nn.fallback_uri)||"#",children:r.jsx("span",{children:"Abrir rustdesk://"})})]}),r.jsxs(u1,{children:[r.jsxs("div",{className:"rc-row",children:[r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"ID da estação"}),r.jsx("div",{className:"rc-v",children:gc((Fn=ae.connection)==null?void 0:Fn.rustdesk_id)})]}),r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"Servidor institucional"}),r.jsx("div",{className:"rc-v",children:((un=ae.connection)==null?void 0:un.server_host)||"—"})]})]}),r.jsxs("div",{className:"rc-row",style:{paddingTop:8,borderTop:"1px solid rgba(30,36,32,0.08)"},children:[r.jsxs("div",{children:[r.jsxs("div",{className:"rc-k",children:[r.jsx(pb,{size:11,style:{verticalAlign:"-1px",marginRight:4}}),"Senha individual da estação (uso único — rotaciona ao encerrar)"]}),r.jsx("div",{className:"rc-v","data-remote-session-password":"true",children:ae.showPassword?((Nn=ae.connection)==null?void 0:Nn.session_password)||"—":"••••••••••••••••••••"})]}),r.jsxs("div",{className:"rc-btns",children:[r.jsxs(Ln,{type:"button",onClick:()=>he(k=>({...k,showPassword:!k.showPassword})),children:[ae.showPassword?r.jsx(Dg,{size:13}):r.jsx(Fg,{size:13}),r.jsx("span",{children:ae.showPassword?"Ocultar":"Mostrar"})]}),r.jsxs(Ln,{type:"button",$copied:ae.copiedPass,onClick:async()=>{var k;if((k=ae.connection)!=null&&k.session_password){if(!await Sp(ae.connection.session_password))return;he(re=>({...re,copiedPass:!0})),setTimeout(()=>he(re=>({...re,copiedPass:!1})),1800)}},children:[ae.copiedPass?r.jsx(gr,{size:13}):r.jsx(Ei,{size:13}),r.jsx("span",{children:ae.copiedPass?"Copiada":"Copiar senha"})]})]})]})]}),r.jsxs(wi,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:ce.colors.textMuted},children:"Encerre ao finalizar para rotacionar a senha."})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(Ln,{type:"button",disabled:ae.ending,onClick:()=>he(k=>({...k,open:!1})),children:"Manter aberta"}),r.jsxs(Ln,{type:"button",$variant:"danger",disabled:ae.ending,"data-remote-end-session":"true",onClick:()=>{var k;return Or((k=ae.session)==null?void 0:k.session_uuid)},children:[r.jsx(To,{size:13}),r.jsx("span",{children:ae.ending?"Encerrando...":"Encerrar e rotacionar"})]})]})]})]})]})})]})}function A1(e){const o=String(e||"").toLowerCase();return/cyan|ciano|\b(toner|tinta|ink|cartridge|cartucho)\s+c\b|\bclt[-\s]?c\d|\d{2,}c\b/.test(o)?"cyan":/magenta|\b(toner|tinta|ink|cartridge|cartucho)\s+m\b|\bcmy\b|tri[-\s]?col|\bclt[-\s]?m\d|\d{2,}m\b/.test(o)?"magenta":/yellow|amarel|\b(toner|tinta|ink|cartridge|cartucho)\s+y\b|\bclt[-\s]?y\d|\d{2,}y\b/.test(o)?"yellow":/drum|cilindro|imagem|imaging|fuser|fusor|waste|residuo|maintenance|manuten[cç]|collector|absorber|transfer|belt/.test(o)?"drum":"black"}function jp(e,o){const i=String(e||"").trim().toLowerCase(),l=A1(o);return i==="#00ffff"||i==="cyan"||i==="ciano"||i==="c"?"cyan":i==="#ff00ff"||i==="magenta"||i==="m"||i==="cmy"||i==="tri-color"||i==="tricolor"||i==="color"?"magenta":i==="#ffff00"||i==="yellow"||i==="amarelo"||i==="y"?"yellow":i==="#000000"||i==="black"||i==="preto"||i==="k"?l!=="black"?l:"black":i==="drum"?"drum":/^#[0-9a-f]{6}$/i.test(i)?i:l}function T1(e){var i;return!e||e.is_color_printer_mode==="MONO"?!1:e.is_color_printer?!0:(Array.isArray((i=e.metrics)==null?void 0:i.toners)?e.metrics.toners:[]).some(l=>["cyan","magenta","yellow"].includes(jp(l==null?void 0:l.color,l==null?void 0:l.name)))}const Im={PRINTER:{label:"Impressora",short:"Impressora",color:"#2D6A4F"},SWITCH:{label:"Switch",short:"Switch",color:"#1D4ED8"},ROUTER:{label:"Roteador",short:"Roteador",color:"#0F766E"},ACCESS_POINT:{label:"Access Point",short:"Wi-Fi AP",color:"#6D28D9"},UPS:{label:"Nobreak (UPS)",short:"Nobreak",color:"#B45309"},OTHER:{label:"Ativo de Rede",short:"Outro",color:"#475569"}},Ku={ONLINE:{label:"Online",bg:"rgba(31, 122, 84, 0.12)",fg:"#166534",dot:"#1F7A54"},WARNING:{label:"Atenção",bg:"rgba(217, 119, 6, 0.14)",fg:"#92400E",dot:"#D97706"},CRITICAL:{label:"Crítico",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},OFFLINE:{label:"Offline",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},UNKNOWN:{label:"Aguardando",bg:"rgba(100, 116, 139, 0.12)",fg:"#475569",dot:"#64748B"}},Am={black:"#1F2937",cyan:"#0284C7",magenta:"#BE185D",yellow:"#CA8A04",drum:"#64748B"};function P1(e,o=15){switch(e){case"PRINTER":return r.jsx(no,{size:o});case"SWITCH":return r.jsx(Up,{size:o});case"ROUTER":case"ACCESS_POINT":return r.jsx(Bg,{size:o});case"UPS":return r.jsx(To,{size:o});default:return r.jsx(Qa,{size:o})}}function M1(e){if(e==null||Number.isNaN(Number(e)))return"—";const o=Math.max(0,Math.floor(Number(e))),i=Math.floor(o/86400),l=Math.floor(o%86400/3600),u=Math.floor(o%3600/60);return i>0?`${i}d ${l}h`:l>0?`${l}h ${u}m`:`${u}m`}const L1=E.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(15, 23, 42, 0.28);
  display: flex;
  justify-content: flex-end;
  pointer-events: auto;
`,z1=E.aside`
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
`,O1=E.div`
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
`,F1=E.button`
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
`,D1=E.div`
  flex: 1;
  overflow-y: auto;
  padding: 16px 20px 26px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Tm=E.span`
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
`,B1=E.button`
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
`,H1=E.div`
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
`,Ro=E.section`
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
`,Pm=E.div`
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
`,U1=E.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(76px, 1fr));
  gap: 6px;
`,W1=E.div`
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
`,V1=E.div`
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
`,G1=E.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,$n=E.button`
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
`,q1=E.div`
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
`,Mm=E.div`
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
`,K1=Ks`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,Y1=Ks`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(260%); }
`,Q1=E.div`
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
    animation: ${Y1} 1.05s cubic-bezier(0.4, 0, 0.2, 1) infinite;
  }
`,X1=E.span`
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
    animation: ${K1} 0.72s linear infinite;
    flex-shrink: 0;
  }
`,J1=E.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: opacity 180ms ease;
  opacity: ${({$loading:e})=>e?.56:1};
  pointer-events: ${({$loading:e})=>e?"none":"auto"};
`,Z1=E.div`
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
`,ev=E.div`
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
`,tv=E.span`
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
`,nv=E.div`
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
`,rv=E.div`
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
`,ov=E.div`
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
`,sv=E.table`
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
`,iv=E.div`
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
`,av=E.div`
  position: fixed;
  inset: 0;
  z-index: 120;
  background: rgba(16, 22, 19, 0.42);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`,lv=E.div`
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
`;function cv({token:e,deviceId:o,currentUser:i,syncNonce:l=0,onClose:u,onEditDevice:f,onDeletedDevice:m,onUpdatedDevice:v,onOpenUnitInMap:w,onOpenProbeMachine:G}){var Qe,Ye,Ze,Ve,Zt,Sn,yt,jt,gn,rt,jn,nt,Nt,bt;const[L,D]=y.useState(null),[X,ye]=y.useState(30),[ee,J]=y.useState(!1),[z,Q]=y.useState(!0),[_,R]=y.useState(!1),[U,W]=y.useState(!1),[fe,Z]=y.useState(null),[be,P]=y.useState(null),qe=y.useRef(X);qe.current=X;const we=y.useRef(0),Oe=(i==null?void 0:i.role)==="TECH_N1"||(i==null?void 0:i.role)==="ADMIN_N2",ie=(i==null?void 0:i.role)==="ADMIN_N2",Fe=y.useCallback(async()=>{if(!(!e||!o))try{const I=await ke.getNetworkDeviceDetail(e,o,qe.current);D(I)}catch(I){Z({tone:"danger",text:I.message||"Falha ao carregar ativo de rede."})}finally{Q(!1)}},[e,o]);y.useEffect(()=>{Q(!0),J(!1),Z(null),Fe()},[Fe,l]);const ut=y.useCallback(async I=>{if(!e||!o||I===X)return;ye(I),J(!0);const Pe=++we.current;try{const De=await ke.getNetworkDevicePrintAudit(e,o,I);if(we.current!==Pe)return;De!=null&&De.print_audit&&D(at=>at&&{...at,print_audit:De.print_audit})}catch(De){we.current===Pe&&Z({tone:"danger",text:De.message||"Falha ao atualizar período de impressões."})}finally{we.current===Pe&&J(!1)}},[e,o,X]);if(!o)return null;const F=(L==null?void 0:L.device)||null,Te=(L==null?void 0:L.snapshots)||[],M=(L==null?void 0:L.alerts)||[],q=(L==null?void 0:L.unit_probe)||null,N=(L==null?void 0:L.print_audit)||null,x=(F==null?void 0:F.metrics)||{},V=Im[F==null?void 0:F.device_type]||Im.OTHER,de=F!=null&&F.maintenance_mode?{label:"Em manutenção",bg:"rgba(100, 116, 139, 0.14)",fg:"#334155",dot:"#64748B"}:Ku[F==null?void 0:F.health_status]||Ku.UNKNOWN,ue=async()=>{const I=(F==null?void 0:F.ip_address)||(F==null?void 0:F.hostname);!I||!await Sp(I)||(W(!0),setTimeout(()=>W(!1),1800))},je=async()=>{var I;if(!(!F||_)){R(!0),Z(null);try{const Pe=await ke.probeNetworkDeviceNow(e,F.id);Z({tone:"ok",text:`Sondagem imediata enviada para a sonda ${((I=Pe.probe_machine)==null?void 0:I.hostname)||"da unidade"}. Os dados atualizam em alguns segundos.`})}catch(Pe){Z({tone:"danger",text:Pe.message})}finally{R(!1)}}},Me=async()=>{if(!(!F||_)){R(!0),Z(null);try{const I=!F.maintenance_mode,Pe=await ke.updateNetworkDevice(e,F.id,{maintenance_mode:I});Z({tone:"ok",text:I?"Modo manutenção ativado — alertas deste ativo foram silenciados.":"Modo manutenção desativado — monitoramento normal retomado."}),v==null||v(Pe.device),await Fe()}catch(I){Z({tone:"danger",text:I.message})}finally{R(!1)}}},ae=async I=>{try{await ke.acknowledgeNetworkAlert(e,I),await Fe()}catch(Pe){Z({tone:"danger",text:Pe.message})}},he=async I=>{if(!(!Oe||_||!(I!=null&&I.machine_id))){R(!0),Z(null);try{await ke.dispatchAuthorizedTask(e,{machineId:I.machine_id,taskCode:"CLEAR_PRINT_QUEUE",parameters:{job_id:Number(I.spooler_job_id||0),printer_name:I.printer_name||(F==null?void 0:F.name)||""},reason:`Limpar fila da impressora sem reiniciar Spooler (${(F==null?void 0:F.name)||(F==null?void 0:F.ip_address)})`}),I.id&&await ke.dismissPrintQueueEntry(e,I.id).catch(()=>{}),P(null),await Fe(),Z({tone:"ok",text:`Limpeza da fila enviada para ${I.machine_hostname||"a estação"} sem reiniciar o serviço Spooler.`})}catch(Pe){Z({tone:"danger",text:Pe.message||"Falha ao limpar fila de impressão."})}finally{R(!1)}}},We=async I=>{if(!(!Oe||_||!(I!=null&&I.id))){R(!0),Z(null);try{await ke.dismissPrintQueueEntry(e,I.id),(be==null?void 0:be.id)===I.id&&P(null),await Fe(),Z({tone:"ok",text:"Erro de fila de impressão removido do painel."})}catch(Pe){Z({tone:"danger",text:Pe.message||"Falha ao excluir erro da fila."})}finally{R(!1)}}},Be=async()=>{if(!(!Oe||_||!(F!=null&&F.id))){R(!0),Z(null);try{const I=await ke.dismissAllPrintQueueForDevice(e,F.id);P(null),await Fe();const Pe=Number((I==null?void 0:I.removed_count)||0);Z({tone:"ok",text:Pe===1?"1 erro de fila removido do painel.":`${Pe} erros de fila removidos do painel.`})}catch(I){Z({tone:"danger",text:I.message||"Falha ao remover erros da fila."})}finally{R(!1)}}},Rt=async()=>{if(!(!ie||_||!(F!=null&&F.id)||!window.confirm(`Limpar o histórico auditado de usuários de "${F.name}"?

Isso remove apenas os registros antigos reportados pelas estações (network_print_jobs). Os contadores reais SNMP da impressora serão preservados.`))){R(!0),Z(null);try{const Pe=await ke.clearPrintJobsForDevice(e,F.id);await Fe();const De=Number((Pe==null?void 0:Pe.removed_count)||0);Z({tone:"ok",text:`Histórico auditado limpo (${De} registro${De===1?"":"s"} removido${De===1?"":"s"}). Contadores reais SNMP preservados.`})}catch(Pe){Z({tone:"danger",text:Pe.message||"Falha ao limpar histórico auditado."})}finally{R(!1)}}},vt=async()=>{if(!(!F||!ie||_)&&window.confirm(`Remover "${F.name}" (${F.ip_address||F.hostname||"sem IP"}) do monitoramento?`)){R(!0);try{await ke.deleteNetworkDevice(e,F.id),m==null||m(F.id),u==null||u()}catch(I){Z({tone:"danger",text:I.message}),R(!1)}}},Jt=Math.max(20,...Te.map(I=>I.latency_ms!==null&&I.latency_ms!==void 0?Number(I.latency_ms):0));return r.jsxs(L1,{onClick:u,"data-network-drawer":"true",children:[r.jsxs(z1,{onClick:I=>I.stopPropagation(),children:[r.jsxs(O1,{children:[r.jsxs("div",{className:"title-wrap",children:[r.jsxs("span",{className:"eyebrow",children:[P1(F==null?void 0:F.device_type,13),V.label,F!=null&&F.unit_name?` · ${F.unit_name}`:""]}),r.jsx("h2",{children:(F==null?void 0:F.name)||(z?"Carregando ativo...":"Ativo de Rede")}),F&&r.jsxs("div",{className:"sub-meta",children:[r.jsxs(Tm,{$bg:de.bg,$fg:de.fg,$dot:de.dot,children:[r.jsx("span",{className:"dot"}),de.label]}),r.jsxs(B1,{type:"button",onClick:ue,title:F.ip_address?"Copiar endereço IP":"Copiar hostname",children:[F.ip_address||F.hostname||"Aguardando DHCP",U?r.jsx(gr,{size:12}):r.jsx(Ei,{size:12})]}),F.hostname&&F.ip_address&&r.jsx("span",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:F.hostname}),F.sector_name&&r.jsx("span",{children:F.sector_name})]})]}),r.jsx(F1,{type:"button",onClick:u,"aria-label":"Fechar painel do ativo",children:r.jsx(Tr,{size:16})})]}),r.jsxs(D1,{children:[z&&!F&&r.jsx(xc,{$tone:"ok",children:"Carregando telemetria do ativo de rede..."}),fe&&r.jsx(xc,{$tone:fe.tone,children:fe.text}),F&&r.jsxs(r.Fragment,{children:[F.status_reason&&F.health_status!=="ONLINE"&&r.jsxs(xc,{$tone:F.health_status==="OFFLINE"||F.health_status==="CRITICAL"?"danger":"warn",children:[r.jsx("strong",{children:"Diagnóstico:"})," ",F.status_reason]}),r.jsxs(H1,{children:[r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Latência"}),r.jsx("span",{className:"val",children:F.latency_ms!==null&&F.latency_ms!==void 0?`${F.latency_ms} ms`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Perda"}),r.jsx("span",{className:"val",children:F.packet_loss_pct!==null&&F.packet_loss_pct!==void 0?`${F.packet_loss_pct}%`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Uptime"}),r.jsx("span",{className:"val",children:M1(F.uptime_seconds)})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"SNMP"}),r.jsx("span",{className:"val",children:x.snmp_ok?"Ativo":x.ipp_ok?"IPP":"ICMP/TCP"})]})]}),r.jsxs(Ro,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Vc,{size:14})," Ações operacionais"]}),(q==null?void 0:q.elected_machine)&&r.jsxs("span",{className:"sec-sub",children:["Sonda: ",r.jsx("strong",{children:q.elected_machine.hostname}),q.failover_active?" (failover)":""]})]}),r.jsxs(G1,{children:[Oe&&r.jsxs($n,{type:"button",$variant:"primary",onClick:je,disabled:_,children:[r.jsx(Wc,{size:14})," Testar agora"]}),F.device_type!=="PRINTER"&&(q==null?void 0:q.elected_machine)&&G&&r.jsxs($n,{type:"button",onClick:()=>G(q.elected_machine.id),title:"Abrir estação sonda da mesma LAN (para acessar a interface web via RustDesk)",children:[r.jsx(Ga,{size:14}),q.elected_machine.rustdesk_ready?"Acessar via Sonda (RustDesk)":"Abrir PC Sonda"]}),F.management_url&&r.jsx($n,{type:"button",onClick:()=>window.open(F.management_url,"_blank","noopener,noreferrer"),children:"Abrir interface web"}),F.sector_id&&w&&r.jsxs($n,{type:"button",onClick:()=>{w(F.unit_id,F.id),u==null||u()},children:[r.jsx(Gc,{size:14})," Ver no Mapa 3D"]}),Oe&&F.maintenance_mode&&r.jsx($n,{type:"button",onClick:Me,disabled:_,children:"Sair de manutenção"}),Oe&&f&&r.jsxs($n,{type:"button",onClick:()=>f(F),children:[r.jsx(Lc,{size:14})," Editar"]}),ie&&r.jsxs($n,{type:"button",$variant:"danger",onClick:vt,disabled:_,children:[r.jsx(ds,{size:14})," Excluir"]})]})]}),F.device_type==="PRINTER"&&r.jsxs(r.Fragment,{children:[r.jsxs(Ro,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(no,{size:14})," Tinta / Toner & Status de Hardware"]}),r.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[T1(F)?r.jsx("span",{title:"Impressora colorida (CMYK)",style:{fontSize:"0.62rem",fontWeight:700,padding:"2px 6px",borderRadius:999,background:"rgba(37, 99, 235, 0.1)",color:"#1D4ED8"},children:"Colorida"}):r.jsx("span",{title:"Impressora monocromática (P&B)",style:{fontSize:"0.62rem",fontWeight:700,padding:"2px 6px",borderRadius:999,background:"rgba(100, 116, 139, 0.1)",color:"#475569"},children:"Monocromática"}),x.printer_status&&r.jsx("span",{style:{fontSize:"0.66rem",fontWeight:700,padding:"2px 7px",borderRadius:999,background:"rgba(31,122,84,0.1)",color:"#166534"},children:x.printer_status}),x.page_count!==null&&x.page_count!==void 0&&r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:Number(x.page_count).toLocaleString("pt-BR")})," págs totais"]})]})]}),Array.isArray(x.printer_errors)&&x.printer_errors.length>0&&r.jsxs(xc,{$tone:"danger",children:[r.jsx(fs,{size:13,style:{verticalAlign:"middle",marginRight:5}}),r.jsx("strong",{children:"Erros detectados:"})," ",x.printer_errors.join(" · ")]}),Array.isArray(x.toners)&&x.toners.length>0&&x.toners_stale&&r.jsx("span",{className:"sec-sub",style:{fontSize:"0.69rem",color:"#64748B",fontStyle:"italic"},children:"Exibindo última leitura de tinta válida (impressora em repouso/offline na última sondagem)"}),Array.isArray(x.toners)&&x.toners.length>0?x.toners.map((I,Pe)=>{var cn;const De=I.level_pct,at=De!==null&&De<=Number(F.toner_crit_pct??5),Wt=De!==null&&!at&&De<=Number(F.toner_warn_pct??15),It=jp(I.color,I.name),At=It&&It.startsWith("#")?It:Am[It]||Am.black,mt=Array.isArray((cn=N==null?void 0:N.toner_forecast)==null?void 0:cn.by_toner)?N.toner_forecast.by_toner:[],kt=mt.find(en=>String(en.name||"").toLowerCase()===String(I.name||"").toLowerCase())||mt.find(en=>en.color&&jp(en.color,en.name)===It);return r.jsxs(Pm,{$color:At,$warn:Wt,$crit:at,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:I.name}),r.jsxs("span",{className:"t-pct",style:{fontVariantNumeric:"tabular-nums"},children:[De!==null?`${De}%`:I.supply_status||"OK",kt!=null&&kt.days_remaining?r.jsxs("span",{title:`Autonomia estimada (${kt.daily_drop_pct}%/dia em ${kt.sample_days}d)`,style:{marginLeft:6,fontSize:"0.66rem",fontWeight:700,color:kt.days_remaining<=3?"#C81E1E":kt.days_remaining<=7?"#B45309":"#64748B"},children:["· ~",kt.days_remaining," dias"]}):null]})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${De!==null?De:100}%`}})})]},`${I.name}-${Pe}`)}):r.jsx("span",{className:"sec-sub",children:x.snmp_ok||x.ipp_ok?"A impressora respondeu ao protocolo, mas este modelo não expôs os níveis de tinta/toner via SNMP nem IPP.":'Para ler nível de tinta/toner automaticamente, mantenha IPP (porta 631) ou SNMP v2c (community "public") ativos na interface web da impressora.'})]}),r.jsxs(Ro,{"data-printer-queue":"true",children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(hs,{size:14})," Fila de impressão ao vivo"]}),r.jsxs("span",{className:"sec-sub",children:[((Qe=N==null?void 0:N.live_queue)==null?void 0:Qe.length)||0," na fila das estações",(N==null?void 0:N.ipp_queued_count)!==null&&(N==null?void 0:N.ipp_queued_count)!==void 0?` · ${N.ipp_queued_count} na impressora (IPP)`:""]})]}),Oe&&((Ye=N==null?void 0:N.live_queue)==null?void 0:Ye.length)>1&&r.jsx("div",{style:{display:"flex",justifyContent:"flex-end"},children:r.jsxs($n,{type:"button",$variant:"danger","data-queue-dismiss-all-btn":"true",style:{height:24,padding:"0 9px",fontSize:"0.68rem"},disabled:_,onClick:Be,title:"Remover todos os erros desta fila do painel (não voltam no próximo envio)",children:[r.jsx(ds,{size:11})," Remover todos (",N.live_queue.length,")"]})}),N!=null&&N.live_queue&&N.live_queue.length>0?N.live_queue.map(I=>r.jsxs(iv,{$err:!!I.is_error,children:[r.jsxs("div",{className:"q-main",children:[r.jsxs("span",{className:"q-title",children:[I.user_name," · ",I.machine_hostname]}),r.jsxs("span",{className:"q-sub",children:[I.job_status,I.pages_total>0?` · ${I.pages_printed}/${I.pages_total} pág(s)`:""]})]}),Oe&&r.jsxs("div",{className:"q-actions",children:[I.machine_id&&r.jsx($n,{type:"button","data-queue-open-modal":"true",style:{height:26,padding:"0 8px",fontSize:"0.7rem"},disabled:_,onClick:()=>P(I),title:"Abrir opções para limpar a fila sem reiniciar o Spooler",children:"Limpar fila"}),I.id&&r.jsx($n,{type:"button",$variant:"danger","data-queue-dismiss-btn":"true",style:{height:26,width:26,padding:0},disabled:_,onClick:()=>We(I),title:"Excluir este erro da fila no painel","aria-label":"Excluir erro da fila no painel",children:r.jsx(ds,{size:12})})]})]},`${I.machine_id}-${I.spooler_job_id}-${I.id}`)):r.jsx("span",{className:"sec-sub",children:"Nenhum trabalho pendente na fila de impressão no momento."})]}),r.jsxs(Ro,{"data-printer-audit":"true","aria-busy":ee,children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Qa,{size:14})," Impressões & Registro SNMP"]}),r.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[ee&&r.jsxs(X1,{role:"status","aria-live":"polite",children:[r.jsx("span",{className:"ring","aria-hidden":"true"}),"Atualizando…"]}),r.jsx(Z1,{children:[{d:1,label:"Hoje"},{d:7,label:"7d"},{d:30,label:"30d"}].map(I=>r.jsx("button",{type:"button",disabled:ee,className:X===I.d?"active":"",onClick:()=>ut(I.d),children:I.label},I.d))})]})]}),ee&&r.jsx(Q1,{"aria-hidden":"true"}),ie&&Number(((Ze=N==null?void 0:N.totals)==null?void 0:Ze.jobs_period)||0)>0&&r.jsx("div",{style:{display:"flex",justifyContent:"flex-end"},children:r.jsxs($n,{type:"button",$variant:"danger","data-printer-clear-history-btn":"true",style:{height:24,padding:"0 9px",fontSize:"0.68rem"},disabled:_||ee,onClick:Rt,title:"Remove apenas registros auditados antigos (preserva contadores reais SNMP)",children:[r.jsx(ds,{size:11})," Limpar histórico auditado"]})}),r.jsxs(J1,{$loading:ee,children:[r.jsxs(ev,{children:[r.jsxs("div",{className:"mk",children:[r.jsxs("span",{className:"mk-lbl",children:["Págs hoje",Number(((Ve=N==null?void 0:N.totals)==null?void 0:Ve.audited_pages_today)||0)===0&&Number(((Zt=N==null?void 0:N.totals)==null?void 0:Zt.snmp_pages_today)||0)>0&&r.jsx(tv,{title:"Contado automaticamente pela sonda SNMP",children:"SNMP"})]}),r.jsx("span",{className:"mk-val",children:((Sn=N==null?void 0:N.totals)==null?void 0:Sn.pages_today)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsxs("span",{className:"mk-lbl",children:["Audit. (",X,"d)"]}),r.jsx("span",{className:"mk-val",children:((yt=N==null?void 0:N.totals)==null?void 0:yt.pages_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsxs("span",{className:"mk-lbl",children:["Real SNMP (",X,"d)"]}),r.jsx("span",{className:"mk-val",style:{color:"#2D6A4F"},children:((jt=N==null?void 0:N.totals)==null?void 0:jt.snmp_pages_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Trabalhos"}),r.jsx("span",{className:"mk-val",children:((gn=N==null?void 0:N.totals)==null?void 0:gn.jobs_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Erros"}),r.jsx("span",{className:"mk-val",style:{color:(((rt=N==null?void 0:N.totals)==null?void 0:rt.errors_period)||0)>0?"#C81E1E":void 0},children:((jn=N==null?void 0:N.totals)==null?void 0:jn.errors_period)??0})]})]}),((nt=N==null?void 0:N.cost_estimate)==null?void 0:nt.configured)&&(()=>{const I=N.cost_estimate,Pe=De=>Number(De||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});return r.jsxs(ov,{children:[r.jsxs("div",{className:"ce-head",children:[r.jsxs("span",{className:"ce-title",children:["Custo Estimado & Franquia (",X===1?"1d":`${X}d`,")"]}),r.jsx("span",{className:"ce-total",children:Pe(I.total_cost_brl)})]}),r.jsxs("div",{className:"ce-meta",children:[I.fixed_cost_brl>0&&r.jsxs("span",{children:["Fixo: ",r.jsx("strong",{children:Pe(I.fixed_cost_brl)})]}),r.jsxs("span",{children:["Variável: ",r.jsx("strong",{children:Pe(I.variable_cost_brl)})]}),I.period_franchise_pages>0&&r.jsxs("span",{children:["Franquia: ",r.jsxs("strong",{children:[Number(I.total_pages||0).toLocaleString("pt-BR"),"/",Number(I.period_franchise_pages).toLocaleString("pt-BR")," págs"]}),I.excess_pages>0&&r.jsxs("span",{className:"warn",children:[" ","(",Number(I.excess_pages).toLocaleString("pt-BR")," exced.)"]})]}),I.color_pages>0&&r.jsxs("span",{children:["P&B: ",r.jsx("strong",{children:Number(I.mono_pages||0).toLocaleString("pt-BR")})," · Cor:"," ",r.jsx("strong",{children:Number(I.color_pages||0).toLocaleString("pt-BR")})]})]})]})})(),(()=>{var at,Wt,It,At,mt,kt,cn,en;const I=Array.isArray(N==null?void 0:N.snmp_series)?N.snmp_series:[],Pe=Array.isArray(N==null?void 0:N.snmp_bursts)?N.snmp_bursts:[],De=Math.max(1,...I.map(He=>Number(He.pages||0)));return I.length===0&&Pe.length===0?null:r.jsxs(nv,{children:[r.jsxs("div",{className:"chart-head",children:[r.jsx("span",{children:"Atividade via Sonda (SNMP)"}),r.jsxs("span",{className:"meta",children:[Number(((at=N==null?void 0:N.totals)==null?void 0:at.snmp_pages_period)||0).toLocaleString("pt-BR")," págs (",X===1?"hoje":`${X}d`,")",(Number(((Wt=N==null?void 0:N.totals)==null?void 0:Wt.snmp_pages_color_period)||0)>0||F.is_color_printer&&Number(((It=N==null?void 0:N.totals)==null?void 0:It.snmp_pages_mono_period)||0)>0)&&r.jsxs(r.Fragment,{children:[" · ","P&B ",Number(((At=N==null?void 0:N.totals)==null?void 0:At.snmp_pages_mono_period)||0).toLocaleString("pt-BR")," · ","Cor ",Number(((mt=N==null?void 0:N.totals)==null?void 0:mt.snmp_pages_color_period)||0).toLocaleString("pt-BR")]})]})]}),I.length>0&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"bars",children:I.map(He=>{const K=Number(He.pages||0),Ge=K>0?Math.max(10,Math.round(K/De*100)):0;return r.jsx("div",{className:"bar-col",title:`${He.label}: ${K} página${K===1?"":"s"}`,children:r.jsx("div",{className:K>0?"bar-fill":"bar-fill zero",style:{height:K>0?`${Ge}%`:"2px"}})},He.key)})}),r.jsxs("div",{className:"axis",children:[r.jsx("span",{children:(kt=I[0])==null?void 0:kt.label}),I.length>2&&r.jsx("span",{children:(cn=I[Math.floor(I.length/2)])==null?void 0:cn.label}),r.jsx("span",{children:(en=I[I.length-1])==null?void 0:en.label})]})]}),Pe.length>0&&r.jsxs(rv,{style:{marginTop:4},children:[r.jsx("span",{className:"burst-title",children:"Últimos registros do contador"}),Pe.slice(0,10).map((He,K)=>r.jsxs("div",{className:"burst-row",children:[r.jsxs("span",{className:"burst-left",children:[r.jsx("span",{children:new Date(He.at).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}),r.jsxs("span",{className:"burst-delta",children:["+",He.delta_pages," pág"]})]}),r.jsxs("span",{className:"burst-range",children:[Number(He.from_count||0).toLocaleString("pt-BR")," →"," ",Number(He.to_count||0).toLocaleString("pt-BR")]})]},`${He.at}-${K}`))]})]})})(),N!=null&&N.by_user&&N.by_user.length>0?r.jsxs(r.Fragment,{children:[r.jsxs(sv,{children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{children:"Usuário"}),r.jsx("th",{children:"Estação"}),r.jsx("th",{style:{textAlign:"right"},children:"Trabs."}),r.jsx("th",{style:{textAlign:"right"},children:"Págs."})]})}),r.jsx("tbody",{children:N.by_user.slice(0,8).map(I=>r.jsxs("tr",{children:[r.jsx("td",{style:{fontWeight:600},children:I.user_name}),r.jsx("td",{style:{color:"#64748B",fontSize:"0.69rem"},children:(I.machines||[]).join(", ")||"—"}),r.jsx("td",{className:"num",children:I.jobs_count}),r.jsx("td",{className:"num",children:I.pages_total})]},I.user_name))})]}),Number(((Nt=N==null?void 0:N.totals)==null?void 0:Nt.unattributed_pages_period)||0)>0&&r.jsxs("span",{className:"sec-sub",style:{color:"#2D6A4F",fontWeight:600},children:["+",Number(N.totals.unattributed_pages_period).toLocaleString("pt-BR")," página(s) sem agente/cópias (SNMP)"]}),N.recent_jobs&&N.recent_jobs.length>0&&r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4,marginTop:4},children:[r.jsx("span",{className:"sec-sub",style:{fontWeight:700},children:"Últimas impressões"}),N.recent_jobs.slice(0,6).map(I=>r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"0.71rem",padding:"4px 0",borderBottom:"1px solid rgba(148,163,184,0.16)"},children:[r.jsxs("span",{children:[r.jsx("strong",{children:I.user_name})," · ",I.machine_hostname]}),r.jsxs("span",{style:{fontFamily:"monospace",color:I.status==="ERROR"?"#C81E1E":"#334155"},children:[I.status==="ERROR"?"Erro":`${I.pages} pág`," ·"," ",new Date(I.printed_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})]})]},I.id))]})]}):Number(((bt=N==null?void 0:N.totals)==null?void 0:bt.snmp_pages_period)||0)>0?r.jsx("span",{className:"sec-sub",children:"Monitoramento autônomo ativo via sonda SNMP (volume, horários e histórico diário sem precisar de agente nas estações do setor). O protocolo SNMP não informa o nome do usuário por LGPD; para identificar quem imprimiu, instale o PulsoRMMService v2.20.0+ nas estações."}):r.jsx("span",{className:"sec-sub",children:"Nenhuma impressão auditada neste período ainda. Assim que as estações com PulsoRMMService v2.20.0+ imprimirem nesta impressora, a contagem por usuário aparecerá aqui automaticamente (LGPD: títulos de documentos não são coletados)."})]})]})]}),(F.device_type==="SWITCH"||F.device_type==="ROUTER"||F.device_type==="ACCESS_POINT")&&r.jsxs(Ro,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Up,{size:14})," Interfaces & Portas"]}),x.ports_total?r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:x.ports_up??0})," / ",x.ports_total," UP"]}):null]}),Array.isArray(x.ports)&&x.ports.length>0?r.jsx(U1,{children:x.ports.map(I=>r.jsxs(W1,{$up:I.status==="UP",title:`${I.name} — ${I.status}${I.speed_mbps?` (${I.speed_mbps} Mbps)`:""}`,children:[r.jsxs("div",{className:"p-top",children:[r.jsxs("span",{children:["#",I.index]}),r.jsx("span",{className:"p-dot"})]}),r.jsx("span",{className:"p-name",children:I.name}),r.jsx("span",{className:"p-spd",children:I.status==="UP"?I.speed_mbps>=1e3?`${(I.speed_mbps/1e3).toFixed(0)} Gbps`:I.speed_mbps?`${I.speed_mbps} Mbps`:"UP":"DOWN"})]},`${I.index}-${I.name}`))}):r.jsx("span",{className:"sec-sub",children:x.snmp_ok?"Sem tabela IF-MIB retornada.":"Habilite SNMP v2c no equipamento para visualizar o mapa de portas UP/DOWN."})]}),F.device_type==="UPS"&&r.jsxs(Ro,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(To,{size:14})," Energia & Bateria (UPS-MIB)"]}),r.jsxs(Tm,{$bg:x.on_battery?"rgba(200,30,30,0.12)":"rgba(31,122,84,0.12)",$fg:x.on_battery?"#991B1B":"#166534",$dot:x.on_battery?"#C81E1E":"#1F7A54",children:[r.jsx("span",{className:"dot"}),x.on_battery?"Em bateria":"Rede elétrica"]})]}),r.jsxs(Pm,{$color:x.battery_pct!==null&&x.battery_pct<=25?"#C81E1E":"#1F7A54",$crit:x.battery_pct!==null&&x.battery_pct<=25,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:"Carga da bateria"}),r.jsx("span",{className:"t-pct",children:x.battery_pct!==null&&x.battery_pct!==void 0?`${x.battery_pct}%`:"—"})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${x.battery_pct??0}%`}})})]}),r.jsxs(Mm,{children:[r.jsx("span",{className:"k",children:"Tensão entrada"}),r.jsx("span",{className:"v mono",children:x.input_voltage!==null&&x.input_voltage!==void 0?`${x.input_voltage} V`:"—"}),r.jsx("span",{className:"k",children:"Carga saída"}),r.jsx("span",{className:"v mono",children:x.output_load_pct!==null&&x.output_load_pct!==void 0?`${x.output_load_pct}%`:"—"})]})]}),Te.length>0&&r.jsxs(Ro,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(hs,{size:14})," Últimas ",Te.length," sondagens"]}),r.jsx("span",{className:"sec-sub",children:"Disponibilidade e latência"})]}),r.jsx(V1,{children:Te.map((I,Pe)=>{var At;const De=I.health_status==="OFFLINE"||I.health_status==="CRITICAL",at=I.health_status==="WARNING",Wt=De?100:Math.max(18,Math.min(100,Math.round((I.latency_ms||3)/Jt*100))),It=De?"#C81E1E":at?"#D97706":"#1F7A54";return r.jsx("div",{className:"bar",style:{height:`${Wt}%`,background:It},title:`${((At=Ku[I.health_status])==null?void 0:At.label)||"Desconhecido"} · ${I.latency_ms!==null?`${I.latency_ms}ms`:"sem resposta"}`},I.id||Pe)})})]}),M.length>0&&r.jsxs(Ro,{children:[r.jsx("div",{className:"sec-head",children:r.jsxs("span",{className:"sec-title",children:[r.jsx(fs,{size:14})," Histórico de alertas (",M.length,")"]})}),M.slice(0,6).map(I=>r.jsxs(q1,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"a-msg",children:I.message}),r.jsxs("div",{className:"a-meta",children:[{OPEN:"Aberto",RESOLVED:"Resolvido",ACKNOWLEDGED:"Reconhecido"}[I.status]||I.status," ","·"," ",{OFFLINE:"Equipamento offline",PRINTER_ERROR:"Erro físico na impressora",TONER_LOW:"Toner baixo",TONER_CRITICAL:"Toner crítico",TONER_PREMATURE_SWAP:"Troca prematura de toner",UPS_ON_BATTERY:"Nobreak em bateria",UPS_BATTERY_LOW:"Bateria baixa no nobreak",PORTS_DOWN:"Portas desconectadas",HIGH_LATENCY:"Latência elevada",PACKET_LOSS:"Perda de pacotes"}[I.alert_type]||String(I.alert_type||"Alerta").replace(/_/g," ").toLowerCase(),I.acknowledged_by?` · Reconhecido por ${I.acknowledged_by}`:""]})]}),I.status==="OPEN"&&Oe&&r.jsxs($n,{type:"button",onClick:()=>ae(I.id),children:[r.jsx(mb,{size:13})," Reconhecer"]})]},I.id))]}),r.jsxs(Ro,{children:[r.jsx("div",{className:"sec-head",children:r.jsx("span",{className:"sec-title",children:"Identidade e configuração"})}),r.jsxs(Mm,{children:[r.jsx("span",{className:"k",children:"Fabricante"}),r.jsx("span",{className:"v",children:F.vendor||"—"}),r.jsx("span",{className:"k",children:"Modelo"}),r.jsx("span",{className:"v",children:F.model||"—"}),r.jsx("span",{className:"k",children:"Hostname (DHCP)"}),r.jsx("span",{className:"v mono",children:F.hostname||F.sys_name||"—"}),r.jsx("span",{className:"k",children:"MAC Address"}),r.jsx("span",{className:"v mono",children:F.mac_address||"—"}),r.jsx("span",{className:"k",children:"Rastreio DHCP"}),r.jsx("span",{className:"v",children:F.hostname&&F.mac_address?"Automático (Hostname/DNS + MAC)":F.hostname?"Automático (Hostname/DNS)":F.mac_address?"Automático (MAC Address)":"IP fixo (MAC será capturado na 1ª sonda)"}),r.jsx("span",{className:"k",children:"Portas abertas"}),r.jsx("span",{className:"v mono",children:Array.isArray(x.open_ports)&&x.open_ports.length>0?x.open_ports.join(", "):"—"}),r.jsx("span",{className:"k",children:"sysDescr"}),r.jsx("span",{className:"v",children:F.sys_descr||"—"}),r.jsx("span",{className:"k",children:"Intervalo"}),r.jsxs("span",{className:"v mono",children:[F.poll_interval_sec,"s"]}),r.jsx("span",{className:"k",children:"Última sonda"}),r.jsx("span",{className:"v",children:F.last_checked_at?`${new Date(F.last_checked_at).toLocaleString("pt-BR")} (${F.last_probe_hostname||"sonda"})`:"Aguardando 1ª leitura"})]})]})]})]})]}),be&&r.jsx(av,{onClick:()=>!_&&P(null),children:r.jsxs(lv,{role:"dialog","aria-modal":"true","aria-label":"Gerenciar erro na fila de impressão",onClick:I=>I.stopPropagation(),children:[r.jsxs("div",{className:"qm-head",children:[r.jsxs("div",{children:[r.jsx("h3",{children:"Gerenciar fila de impressão"}),r.jsx("p",{className:"qm-sub",children:be.printer_name||(F==null?void 0:F.name)||"Impressora"})]}),r.jsx($n,{type:"button",style:{height:28,width:28,padding:0},disabled:_,onClick:()=>P(null),"aria-label":"Fechar modal",title:"Fechar",children:r.jsx(Tr,{size:14})})]}),r.jsxs("div",{className:"qm-info",children:[r.jsx("span",{className:"k",children:"Estação"}),r.jsx("span",{className:"v",children:be.machine_hostname||"—"}),r.jsx("span",{className:"k",children:"Usuário"}),r.jsx("span",{className:"v",children:be.user_name||"—"}),r.jsx("span",{className:"k",children:"Status"}),r.jsx("span",{className:"v",children:be.job_status||"—"}),r.jsx("span",{className:"k",children:"Páginas"}),r.jsx("span",{className:"v",children:be.pages_total>0?`${be.pages_printed||0}/${be.pages_total}`:"—"})]}),r.jsxs("p",{className:"qm-note",children:["A limpeza cancela o trabalho na fila do Windows ",r.jsx("strong",{children:"sem reiniciar o serviço Spooler"}),". Se o erro já foi resolvido localmente ou o computador está offline, você pode apenas excluir o alerta da fila no painel."]}),r.jsxs("div",{className:"qm-actions",children:[be.machine_id&&r.jsxs($n,{type:"button",$variant:"primary","data-queue-clear-no-restart":"true",disabled:_,onClick:()=>he(be),children:[r.jsx(no,{size:13}),r.jsx("span",{children:_?"Enviando...":"Limpar fila (sem reiniciar Spooler)"})]}),be.id&&r.jsxs($n,{type:"button",$variant:"danger","data-queue-modal-dismiss":"true",disabled:_,onClick:()=>We(be),children:[r.jsx(ds,{size:13}),r.jsx("span",{children:"Excluir erro do painel"})]})]}),r.jsx("div",{className:"qm-foot",children:r.jsx($n,{type:"button",disabled:_,onClick:()=>P(null),children:"Fechar"})})]})})]})}const Ci="__NO_NEIGHBORHOOD__",dv=["Ipojuca Centro","Nossa Senhora do Ó","Porto de Galinhas","Camela","Serrambi","Maracaípe","Rurópolis","Muro Alto","Cupe","Engenho Maranhão","Suape"],Lm={USF:"USF",POLICLINICA:"Policlínica",CAPS:"CAPS",UPA:"UPA",HOSPITAL:"Hospital",CEO:"CEO",SEDE:"Sede"};function Gs(e){return le(String((e==null?void 0:e.neighborhood)||"").trim())}function Ri(e){return Gs(e)||Ci}function yc(e){return e===Ci?"Sem bairro":e}function zm(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}const uv=Ks`
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,pv=E.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  flex: 1 1 160px;

  @media (max-width: 767px) {
    flex: 1 1 110px;
  }
`,fv=E.button`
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
    background: ${({$dotColor:e})=>e||Ht.CRITICAL.accent};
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
`,hv=E.div`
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
`,Om=E.button`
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
`,mv=E.div`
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
  animation: ${uv} 200ms cubic-bezier(0.2, 0.8, 0.2, 1);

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
`,gv=E.div`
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
`,xv=E.button`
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
`,yv=E.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  max-height: 92px;
  overflow-y: auto;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
`,Fm=E.button`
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
    background: ${Ht.CRITICAL.accent};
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
`,bv=E.div`
  max-height: min(360px, 52vh);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
`,vv=E.div`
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
`,wv=E.button`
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
    color: ${Ht.CRITICAL.text};
  }

  .u-stat-off24 {
    color: ${Ht.OFFLINE_24H.text};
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
`,Sv=E.div`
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
`,jv=E.div`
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
`;function Nv({units:e=[],selectedUnitId:o=null,neighborhoodFilter:i="ALL",onNeighborhoodFilterChange:l,onSelectUnit:u}){var ut,F,Te;const[f,m]=y.useState(!1),[v,w]=y.useState(""),[G,L]=y.useState(0),D=y.useRef(null),X=y.useRef(null),ye=y.useMemo(()=>e.find(M=>Number(M.id)===Number(o))||e[0]||null,[e,o]),ee=y.useMemo(()=>{var q,N;const M=new Map;for(const x of e){const V=Ri(x),de=M.get(V)||{key:V,label:yc(V),count:0,criticalCount:0,totalMachines:0};de.count+=1,de.criticalCount+=Number(((q=x.summary)==null?void 0:q.CRITICAL)||0),de.totalMachines+=Number(((N=x.summary)==null?void 0:N.total)||0),M.set(V,de)}return[...M.values()].sort((x,V)=>x.key===Ci?1:V.key===Ci?-1:x.label.localeCompare(V.label,"pt-BR"))},[e]),J=y.useMemo(()=>i==="ALL"?"ALL":ee.some(M=>M.key===i)?i:"ALL",[i,ee]),z=y.useMemo(()=>J==="ALL"?e:e.filter(M=>Ri(M)===J),[e,J]),Q=y.useMemo(()=>{const M=zm(v.trim());return M?z.filter(q=>zm(`${le(q.name)} ${q.code||""} ${Gs(q)} ${Lm[q.unit_type]||q.unit_type||""}`).includes(M)):z},[z,v]),_=y.useMemo(()=>{if(!(J==="ALL"&&!v.trim()&&ee.length>1))return[{key:"FLAT",label:null,items:Q}];const q=new Map;for(const N of Q){const x=Ri(N);q.has(x)||q.set(x,{key:x,label:yc(x),items:[]}),q.get(x).items.push(N)}return[...q.values()].sort((N,x)=>N.key===Ci?1:x.key===Ci?-1:N.label.localeCompare(x.label,"pt-BR"))},[Q,J,v,ee.length]),R=y.useMemo(()=>_.flatMap(M=>M.items),[_]);y.useEffect(()=>{if(!f)return;const M=q=>{D.current&&!D.current.contains(q.target)&&m(!1)};return document.addEventListener("mousedown",M),()=>document.removeEventListener("mousedown",M)},[f]),y.useEffect(()=>{const M=q=>{var N,x;if((q.ctrlKey||q.metaKey)&&q.key.toLowerCase()==="k"){const V=String(((N=document.activeElement)==null?void 0:N.tagName)||"").toLowerCase();if(!!((x=document.activeElement)!=null&&x.closest('[role="dialog"]'))&&(V==="input"||V==="textarea"||V==="select"))return;q.preventDefault(),m(ue=>!ue)}else q.key==="Escape"&&f&&m(!1)};return window.addEventListener("keydown",M),()=>window.removeEventListener("keydown",M)},[f]),y.useEffect(()=>{if(f){const M=R.findIndex(q=>Number(q.id)===Number(o));L(M>=0?M:0),setTimeout(()=>{var q;return(q=X.current)==null?void 0:q.focus()},20)}else w("")},[f]),y.useEffect(()=>{L(0)},[J,v]);const U=M=>{M&&(u&&u(M.id),m(!1))},W=M=>{if(z.length<=1)return;const q=z.findIndex(x=>Number(x.id)===Number(o)),N=q<0?0:(q+M+z.length)%z.length;u&&u(z[N].id)},fe=M=>{if(M.key==="ArrowDown")M.preventDefault(),R.length>0&&L(q=>(q+1)%R.length);else if(M.key==="ArrowUp")M.preventDefault(),R.length>0&&L(q=>(q-1+R.length)%R.length);else if(M.key==="Enter"){M.preventDefault();const q=R[G];q&&U(q)}else M.key==="Escape"&&(M.preventDefault(),m(!1))},Z=J!=="ALL"?yc(J):Gs(ye)||"Todas",be=le((ye==null?void 0:ye.name)||"Selecionar unidade"),P=Number(((ut=ye==null?void 0:ye.summary)==null?void 0:ut.total)||0),qe=Number(((F=ye==null?void 0:ye.summary)==null?void 0:F.CRITICAL)||0)>0,we=Number(((Te=ye==null?void 0:ye.summary)==null?void 0:Te.OFFLINE_24H)||0)>0,Oe=qe?Ht.CRITICAL.accent:we?Ht.OFFLINE_24H.accent:null,ie=z.findIndex(M=>Number(M.id)===Number(o)),Fe=J==="ALL"?"todas as unidades":`bairro ${yc(J)}`;return r.jsxs(pv,{ref:D,"data-unit-picker":"root",children:[r.jsxs(fv,{type:"button","data-unit-picker":"trigger",$open:f,$hasFilter:J!=="ALL",$dotColor:Oe,"aria-haspopup":"listbox","aria-expanded":f,title:`Unidade ativa: ${be} · ${Z} (${P} estações) — Clique ou pressione Ctrl+K para filtrar por bairro`,onClick:()=>m(M=>!M),children:[r.jsxs("span",{className:"p-bairro",children:[r.jsx(Gc,{size:12}),r.jsx("span",{children:Z})]}),r.jsx("span",{className:"p-sep","aria-hidden":"true"}),r.jsx("span",{className:"p-unit",children:be}),r.jsx("span",{className:"p-cnt",children:P}),Oe&&r.jsx("span",{className:"p-alert-dot","aria-hidden":"true"}),r.jsx("span",{className:"p-chev","aria-hidden":"true",children:r.jsx(Da,{size:13})})]}),z.length>1&&r.jsxs(hv,{"aria-label":"Alternar rapidamente entre unidades",children:[r.jsx(Om,{type:"button","data-unit-picker":"prev",onClick:()=>W(-1),title:`Unidade anterior em ${Fe} (${ie>=0?`${ie+1}/${z.length}`:z.length})`,"aria-label":`Unidade anterior em ${Fe}`,children:r.jsx(Uc,{size:13})}),r.jsx(Om,{type:"button","data-unit-picker":"next",onClick:()=>W(1),title:`Próxima unidade em ${Fe} (${ie>=0?`${ie+1}/${z.length}`:z.length})`,"aria-label":`Próxima unidade em ${Fe}`,children:r.jsx(vp,{size:13})})]}),f&&r.jsxs(mv,{role:"dialog","aria-label":"Selecionar unidade de saúde por bairro","data-unit-picker":"popover",children:[r.jsxs(gv,{children:[r.jsx("span",{className:"s-ico","aria-hidden":"true",children:r.jsx(Va,{size:14})}),r.jsx("input",{ref:X,type:"text","data-unit-picker":"search",placeholder:"Buscar unidade, sigla ou bairro...","aria-label":"Buscar unidade, sigla ou bairro",value:v,onChange:M=>w(M.target.value),onKeyDown:fe}),v&&r.jsx(xv,{type:"button",onClick:()=>w(""),title:"Limpar busca","aria-label":"Limpar busca",children:r.jsx(Tr,{size:13})})]}),r.jsxs(yv,{role:"tablist","aria-label":"Filtrar unidades por bairro",children:[r.jsxs(Fm,{type:"button",role:"tab","aria-selected":J==="ALL","data-neighborhood-chip":"ALL",$active:J==="ALL",onClick:()=>l&&l("ALL"),children:[r.jsx("span",{children:"Todos"}),r.jsx("span",{className:"n-cnt",children:e.length})]}),ee.map(M=>{const q=J===M.key;return r.jsxs(Fm,{type:"button",role:"tab","aria-selected":q,"data-neighborhood-chip":M.key,$active:q,onClick:()=>l&&l(q?"ALL":M.key),title:`${M.label}: ${M.count} ${M.count===1?"unidade":"unidades"} (${M.totalMachines} PCs)`,children:[M.criticalCount>0&&r.jsx("span",{className:"n-dot","aria-hidden":"true"}),r.jsx("span",{children:M.label}),r.jsx("span",{className:"n-cnt",children:M.count})]},M.key)})]}),r.jsx(bv,{role:"listbox","aria-label":"Lista de unidades de saúde",children:R.length===0?r.jsxs(Sv,{children:[r.jsx("span",{children:"Nenhuma unidade encontrada para esse filtro."}),r.jsx("button",{type:"button",onClick:()=>{w(""),l&&l("ALL")},children:"Mostrar todas as unidades"})]}):_.map(M=>r.jsxs(ln.Fragment,{children:[M.label&&r.jsxs(vv,{children:[r.jsxs("span",{className:"g-left",children:[r.jsx(Gc,{size:11}),r.jsx("span",{children:M.label})]}),r.jsxs("span",{className:"g-cnt",children:[M.items.length," ",M.items.length===1?"unidade":"unidades"]})]}),M.items.map(q=>{var Be,Rt,vt,Jt;const N=R.findIndex(Qe=>Number(Qe.id)===Number(q.id)),x=Number(q.id)===Number(o),V=N===G,de=le(q.name),ue=Gs(q),je=Lm[q.unit_type]||q.unit_type||"USF",Me=Number(((Be=q.summary)==null?void 0:Be.total)||0),ae=Number(((Rt=q.summary)==null?void 0:Rt.CRITICAL)||0),he=Number(((vt=q.summary)==null?void 0:vt.OFFLINE_24H)||0),We=Number(((Jt=q.summary)==null?void 0:Jt.pending_messages)||0);return r.jsxs(wv,{type:"button",role:"option","aria-selected":x,"data-unit-option":q.id,$selected:x,$highlighted:V,onMouseEnter:()=>L(N),onClick:()=>U(q),children:[r.jsxs("div",{className:"u-main",children:[r.jsx("div",{className:"u-title",children:r.jsx("span",{className:"u-name-txt",children:de})}),r.jsxs("div",{className:"u-sub",children:[r.jsx("span",{children:je}),q.code&&r.jsxs("span",{children:["· ",q.code]}),!M.label&&ue&&r.jsxs("span",{children:["· ",ue]})]})]}),r.jsxs("div",{className:"u-right",children:[ae>0&&r.jsxs("span",{className:"u-stat u-stat-crit",title:`${ae} em estado crítico`,children:["● ",ae]}),he>0&&r.jsxs("span",{className:"u-stat u-stat-off24",title:`${he} offline há mais de 24h`,children:[r.jsx(hs,{size:10}),he]}),We>0&&r.jsxs("span",{className:"u-stat u-stat-msg",title:`${We} mensagem(ns) pendente(s)`,children:[r.jsx(Us,{size:10}),We]}),r.jsxs("span",{className:"u-pcs",children:[Me," ",Me===1?"PC":"PCs"]}),r.jsx("span",{className:"u-check","aria-hidden":"true",children:x&&r.jsx(gr,{size:13,strokeWidth:2.4})})]})]},q.id)})]},M.key))}),r.jsxs(jv,{children:[r.jsxs("span",{children:[R.length," de ",e.length," ",e.length===1?"unidade":"unidades"," · ",ee.length," ",ee.length===1?"bairro":"bairros"]}),r.jsx("span",{children:"↑↓ navegar · Enter abrir · Esc"})]})]})]})}const kv=[{value:"USF",label:"USF — Unidade de Saúde da Família"},{value:"POLICLINICA",label:"Policlínica Municipal"},{value:"CAPS",label:"CAPS — Centro de Atenção Psicossocial"},{value:"UPA",label:"UPA — Unidade de Pronto Atendimento"},{value:"HOSPITAL",label:"Hospital Municipal"},{value:"CEO",label:"CEO — Centro de Especialidades"},{value:"SEDE",label:"Sede Administrativa / Central TI"}],Yu=[{value:"LOBBY",group:"CORP",label:"Recepção Empresarial",desc:"Balcão corporativo, sofá lounge e TV"},{value:"OPEN",group:"CORP",label:"Escritório Corporativo",desc:"Ilhas de trabalho, vidro e multifuncional"},{value:"EXEC",group:"CORP",label:"Gabinete / Diretoria",desc:"Mesa executiva em L, lounge e credenza"},{value:"MEET",group:"CORP",label:"Sala de Reuniões",desc:'Mesa de conferência, TV 75" e café'},{value:"TI",group:"CORP",label:"Sala Técnica / TI",desc:"Rack de servidores 42U e piso técnico"},{value:"REC",group:"CLINIC",label:"Recepção Clínica",desc:"Balcão em L, longarina e triagem"},{value:"CONS",group:"CLINIC",label:"Consultório",desc:"Maca clínica, pia e biombo"},{value:"FARM",group:"CLINIC",label:"Farmácia / Vacina",desc:"Estantes médicas e câmara fria"},{value:"ADM",group:"CLINIC",label:"Admin / Enfermagem",desc:"Coordenação e apoio assistencial"}],_v=[{value:1,label:"1º Andar (Térreo)"},{value:2,label:"2º Andar"},{value:3,label:"3º Andar"}];function Dm(e,o="SETOR"){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9\s-]/g," ").trim().replace(/\s+/g,"-").replace(/-+/g,"-").slice(0,16)||o}function Bm(e,o=""){const i=String((e==null?void 0:e.room_theme)||"").trim().toUpperCase();if(["REC","CONS","FARM","ADM","TI","LOBBY","OPEN","EXEC","MEET"].includes(i))return i;const l=`${(e==null?void 0:e.code)||""} ${(e==null?void 0:e.name)||""}`.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();return l.includes("GABINET")||l.includes("DIRET")||l.includes("SECRET")?"EXEC":l.includes("REUNI")||l.includes("CONFER")||l.includes("AUDIT")?"MEET":l.includes("LOBBY")||l.includes("HALL")||l.includes("PROTOCOL")?"LOBBY":l.includes("TI")||l.includes("CPD")||(e==null?void 0:e.id)===8?"TI":String(o||"").toUpperCase()==="SEDE"?"OPEN":l.includes("REC")||l.includes("ACOLH")||(e==null?void 0:e.id)===1?"REC":l.includes("CONS")||l.includes("MED")||l.includes("PSI")||(e==null?void 0:e.id)===2?"CONS":l.includes("FAR")||l.includes("VAC")||l.includes("LAB")||(e==null?void 0:e.id)===3?"FARM":"ADM"}const Ev=E.div`
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(36, 41, 37, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
`,Cv=E.div`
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
`,$v=E.div`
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
`,Rv=E.button`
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
`,Hm=E.div`
  display: flex;
  gap: 6px;
  padding: 10px 20px 0;
  background: #f8faf8;
  border-bottom: 1px solid #e4e8e3;
  flex-wrap: wrap;
`,Si=E.button`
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
`,Iv=E.form`
  padding: 16px 20px 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 13px;
`,ji=E.div`
  display: grid;
  grid-template-columns: ${({$cols:e})=>e||"1fr"};
  gap: 10px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`,zn=E.div`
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
`,Av=E.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;

  @media (max-width: 540px) {
    grid-template-columns: repeat(2, 1fr);
  }
`,Tv=E.button`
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
`,Qu=E.label`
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
`,Pv=E.div`
  border: 1px solid #e4e8e3;
  border-radius: 7px;
  padding: 10px 12px;
  background: #f8faf8;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Mv=E.button`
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
`,Lv=E.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 6px;
  border-top: 1px solid #e4e8e3;
`,Um=E.button`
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
`;function zv({isOpen:e,initialMode:o="CREATE_UNIT",units:i=[],activeUnit:l=null,targetSector:u=null,machines:f=[],onClose:m,onCreateUnit:v,onUpdateUnit:w,onDeleteUnit:G,onCreateSector:L,onUpdateSector:D,onDeleteSector:X,onApplyCorporateTemplate:ye=null,onReorganizeUnitLayout:ee=null,defaultFloorLevel:J=1}){var He;const[z,Q]=y.useState(o),[_,R]=y.useState(!1),[U,W]=y.useState(""),[fe,Z]=y.useState(""),[be,P]=y.useState(""),[qe,we]=y.useState(!1),[Oe,ie]=y.useState("USF"),[Fe,ut]=y.useState(""),[F,Te]=y.useState(""),[M,q]=y.useState(!0),[N,x]=y.useState(""),V=y.useMemo(()=>{const K=new Set(dv);for(const Ge of i){const wt=Gs(Ge);wt&&K.add(wt)}return[...K].sort((Ge,wt)=>Ge.localeCompare(wt,"pt-BR"))},[i]),[de,ue]=y.useState(""),[je,Me]=y.useState(""),[ae,he]=y.useState(!1),[We,Be]=y.useState("CONS"),[Rt,vt]=y.useState(1),[Jt,Qe]=y.useState(!0),[Ye,Ze]=y.useState(!0),[Ve,Zt]=y.useState(!1),[Sn,yt]=y.useState(""),[jt,gn]=y.useState(""),[rt,jn]=y.useState("9"),[nt,Nt]=y.useState("5"),[bt,I]=y.useState(""),Pe=y.useMemo(()=>qc(i.filter(K=>Number(K.id)!==Number(l==null?void 0:l.id)),K=>K.name),[i,l]),De=y.useMemo(()=>qc(((l==null?void 0:l.sectors)||[]).filter(K=>Number(K.id)!==Number(u==null?void 0:u.id)),K=>K.name),[l,u]),at=y.useMemo(()=>u?f.filter(K=>Number(K.sector_id)===Number(u.id)).length:0,[f,u]),Wt=Number(((He=l==null?void 0:l.summary)==null?void 0:He.total)??f.length??0),It=l==null?void 0:l.id,At=u==null?void 0:u.id;if(y.useEffect(()=>{var K,Ge;e&&(Q(o),W(""),R(!1),o==="CREATE_UNIT"?(Z(""),P(""),we(!1),ie("USF"),ut(""),Te(""),q(!0)):o==="EDIT_UNIT"&&l?(Z(le(l.name||"")),P(l.code||""),we(!0),ie(l.unit_type||"USF"),ut(Gs(l)),Te(le(l.address||""))):o==="DELETE_UNIT"?x((K=Pe[0])!=null&&K.id?String(Pe[0].id):""):o==="CREATE_SECTOR"?(ue(""),Me(""),he(!1),Be((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),vt(Math.max(1,Number(J||1))),Qe(!0),Ze(!0),Zt(!1),yt(""),gn(""),jn((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),Nt((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):o==="EDIT_SECTOR"&&u?(ue(le(u.name||"")),Me(u.code||""),he(!0),Be(Bm(u,l==null?void 0:l.unit_type)),vt(Math.max(1,Number(u.floor_level||1))),Qe(!1),Zt(!1),yt(String(u.bounds_x??0)),gn(String(u.bounds_z??0)),jn(String(u.width_3d??9)),Nt(String(u.depth_3d??5))):o==="DELETE_SECTOR"&&I((Ge=De[0])!=null&&Ge.id?String(De[0].id):""))},[e,o,It,At]),!e)return null;const mt=K=>{var Ge,wt;W(""),Q(K),K==="CREATE_UNIT"?(Z(""),P(""),we(!1),ie("USF"),ut(""),Te(""),q(!0)):K==="EDIT_UNIT"&&l?(Z(le(l.name||"")),P(l.code||""),we(!0),ie(l.unit_type||"USF"),ut(Gs(l)),Te(le(l.address||""))):K==="DELETE_UNIT"?x((Ge=Pe[0])!=null&&Ge.id?String(Pe[0].id):""):K==="CREATE_SECTOR"?(ue(""),Me(""),he(!1),Be((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),vt(Math.max(1,Number(J||1))),Qe(!0),Ze(!0),Zt(!1),yt(""),gn(""),jn((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),Nt((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):K==="EDIT_SECTOR"&&u?(ue(le(u.name||"")),Me(u.code||""),he(!0),Be(Bm(u,l==null?void 0:l.unit_type)),vt(Math.max(1,Number(u.floor_level||1))),Qe(!1),Zt(!1),yt(String(u.bounds_x??0)),gn(String(u.bounds_z??0)),jn(String(u.width_3d??9)),Nt(String(u.depth_3d??5))):K==="DELETE_SECTOR"&&I((wt=De[0])!=null&&wt.id?String(De[0].id):"")},kt=async K=>{K.preventDefault(),W(""),R(!0);try{z==="CREATE_UNIT"?await v({name:fe,code:be,unit_type:Oe,neighborhood:Fe,address:F,create_default_sectors:M,corporate_template:Oe==="SEDE"?M:!1}):z==="EDIT_UNIT"&&l?await w(l.id,{name:fe,code:be,unit_type:Oe,neighborhood:Fe,address:F}):z==="DELETE_UNIT"&&l?await G(l.id,{target_unit_id:N?Number(N):void 0}):z==="CREATE_SECTOR"&&l?await L(l.id,{name:de,code:je,room_theme:We,floor_level:Number(Rt||1),auto_size:Ye,...Ye?{}:{width_3d:Number(rt||9),depth_3d:Number(nt||5)},...Jt?{}:{bounds_x:Sn===""?void 0:Number(Sn),bounds_z:jt===""?void 0:Number(jt)}}):z==="EDIT_SECTOR"&&u?await D(u.id,{name:de,code:je,room_theme:We,floor_level:Number(Rt||1),width_3d:Number(rt||9),depth_3d:Number(nt||5),bounds_x:Sn===""?void 0:Number(Sn),bounds_z:jt===""?void 0:Number(jt)}):z==="DELETE_SECTOR"&&u&&await X(u.id,{target_sector_id:bt?Number(bt):void 0}),m()}catch(Ge){W((Ge==null?void 0:Ge.message)||"Não foi possível concluir a operação.")}finally{R(!1)}},cn=z==="EDIT_SECTOR"||z==="DELETE_SECTOR",en={CREATE_UNIT:"Cadastrar Nova Unidade de Saúde",EDIT_UNIT:`Editar Unidade — ${le((l==null?void 0:l.name)||"")}`,DELETE_UNIT:`Excluir Unidade — ${le((l==null?void 0:l.name)||"")}`,CREATE_SECTOR:`Novo Setor em ${le((l==null?void 0:l.name)||"Unidade")}`,EDIT_SECTOR:`Editar Setor — ${le((u==null?void 0:u.name)||"")}`,DELETE_SECTOR:`Excluir Setor — ${le((u==null?void 0:u.name)||"")}`}[z];return r.jsx(Ev,{onClick:()=>!_&&m(),children:r.jsxs(Cv,{onClick:K=>K.stopPropagation(),role:"dialog","aria-modal":"true",children:[r.jsxs($v,{children:[r.jsxs("div",{children:[r.jsxs("div",{className:"m-kicker",children:["ESTRUTURA DA REDE // ",l?le(l.code):"RMM"]}),r.jsx("div",{className:"m-title",children:en})]}),r.jsx(Rv,{type:"button",onClick:()=>!_&&m(),title:"Fechar",children:"✕"})]}),cn?r.jsxs(Hm,{children:[r.jsx(Si,{type:"button",$active:z==="EDIT_SECTOR",onClick:()=>mt("EDIT_SECTOR"),children:"Editar Setor"}),r.jsx(Si,{type:"button",$danger:!0,$active:z==="DELETE_SECTOR",onClick:()=>mt("DELETE_SECTOR"),children:"Excluir Setor"})]}):r.jsxs(Hm,{children:[r.jsx(Si,{type:"button",$active:z==="CREATE_UNIT",onClick:()=>mt("CREATE_UNIT"),children:"+ Nova Unidade"}),l&&r.jsxs(r.Fragment,{children:[r.jsx(Si,{type:"button",$active:z==="CREATE_SECTOR",onClick:()=>mt("CREATE_SECTOR"),children:"+ Novo Setor"}),r.jsx(Si,{type:"button",$active:z==="EDIT_UNIT",onClick:()=>mt("EDIT_UNIT"),children:"Editar Unidade"}),r.jsx(Si,{type:"button",$danger:!0,$active:z==="DELETE_UNIT",onClick:()=>mt("DELETE_UNIT"),children:"Excluir Unidade"})]})]}),r.jsxs(Iv,{onSubmit:kt,children:[U&&r.jsx(Pa,{$tone:"danger",children:U}),(z==="CREATE_UNIT"||z==="EDIT_UNIT")&&r.jsxs(r.Fragment,{children:[r.jsxs(ji,{$cols:"2fr 1fr",children:[r.jsxs(zn,{children:[r.jsx("label",{children:"Nome da Unidade de Saúde *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: USF Camela / UPA Ipojuca",value:fe,onChange:K=>{const Ge=K.target.value;Z(Ge),!qe&&z==="CREATE_UNIT"&&P(Dm(Ge,"UNI"))}})]}),r.jsxs(zn,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única"})]}),r.jsx("input",{type:"text",placeholder:"Ex: USF-CAM",value:be,onChange:K=>{we(!0),P(K.target.value.toUpperCase())}})]})]}),r.jsxs(ji,{$cols:"1fr 1fr",children:[r.jsxs(zn,{children:[r.jsx("label",{children:"Tipo de Estabelecimento"}),r.jsx("select",{value:Oe,onChange:K=>ie(K.target.value),children:kv.map(K=>r.jsx("option",{value:K.value,children:K.label},K.value))})]}),r.jsxs(zn,{children:[r.jsxs("label",{children:["Bairro / Distrito",r.jsx("span",{className:"hint",children:"Filtro da navbar"})]}),r.jsx("input",{type:"text",list:"rmm-ipojuca-neighborhoods",placeholder:"Ex: Camela, Nossa Senhora do Ó...",value:Fe,onChange:K=>ut(K.target.value)}),r.jsx("datalist",{id:"rmm-ipojuca-neighborhoods",children:V.map(K=>r.jsx("option",{value:K},K))})]})]}),r.jsxs(zn,{children:[r.jsx("label",{children:"Endereço / Referência"}),r.jsx("input",{type:"text",placeholder:"Ex: Av. Principal, próximo à praça central",value:F,onChange:K=>Te(K.target.value)})]}),z==="CREATE_UNIT"&&r.jsxs(Qu,{children:[r.jsx("input",{type:"checkbox",checked:M,onChange:K=>q(K.target.checked)}),r.jsx("span",{children:Oe==="SEDE"?"Gerar planta empresarial pronta (2 andares · 8 salas corporativas: Recepção, Regulação, Vigilância, TI, Gabinete, Reuniões, Financeiro e RH)":"Criar planta inicial com 4 setores padrão (Recepção, Consultório, Farmácia e Adm)"})]}),z==="EDIT_UNIT"&&l&&ye&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(45, 106, 79, 0.25)",background:"rgba(45, 106, 79, 0.05)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Edifício Empresarial (2 andares):"})," configura esta unidade como"," ",r.jsx("code",{children:"SEDE"})," e adiciona salas corporativas no 1º e 2º andar preservando setores que já possuem PCs."]}),r.jsx("button",{type:"button",disabled:_,onClick:async()=>{R(!0),W("");try{await ye(l.id),m()}catch(K){W((K==null?void 0:K.message)||"Falha ao aplicar planta empresarial.")}finally{R(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #2D6A4F",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Aplicar planta 2 andares"})]}),z==="EDIT_UNIT"&&l&&(l.sectors||[]).length>=2&&ee&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(51, 65, 85, 0.22)",background:"rgba(51, 65, 85, 0.04)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Balancear corredores da planta:"})," redistribui automaticamente as"," ",(l.sectors||[]).length," salas em corredores simétricos (com galeria de ligação em 1ª Pessoa), preservando todos os computadores e nomes."]}),r.jsx("button",{type:"button",disabled:_,"data-modal-reorganize":"true",onClick:async()=>{R(!0),W("");try{await ee(l.id),m()}catch(K){W((K==null?void 0:K.message)||"Falha ao reorganizar corredores da planta.")}finally{R(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #334155",background:"#FFFFFF",color:"#242925",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Reorganizar corredores"})]})]}),z==="DELETE_UNIT"&&l&&r.jsxs(r.Fragment,{children:[Pe.length===0?r.jsxs(Pa,{$tone:"danger",children:["Esta é a única unidade ativa no painel. Crie outra unidade antes de excluir"," ",r.jsx("strong",{children:le(l.name)}),"."]}):r.jsxs(Pa,{$tone:"warning",children:["A unidade ",r.jsx("strong",{children:le(l.name)})," possui"," ",r.jsxs("strong",{children:[(l.sectors||[]).length," setor(es)"]})," e"," ",r.jsxs("strong",{children:[Wt," computador(es)"]})," vinculados. Esta ação remove permanentemente a unidade e todos os seus setores."]}),Pe.length>0&&Wt>0&&r.jsxs(zn,{children:[r.jsx("label",{children:"Realocar computadores existentes para qual unidade?"}),r.jsx("select",{value:N,onChange:K=>x(K.target.value),required:!0,children:Pe.map(K=>r.jsxs("option",{value:K.id,children:["[",K.code,"] ",le(K.name)]},K.id))})]})]}),(z==="CREATE_SECTOR"||z==="EDIT_SECTOR")&&r.jsxs(r.Fragment,{children:[r.jsxs(ji,{$cols:"2fr 1fr",children:[r.jsxs(zn,{children:[r.jsx("label",{children:"Nome do Setor *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: Sala de Vacina, Consultório 02, CPD",value:de,onChange:K=>{const Ge=K.target.value;ue(Ge),!ae&&z==="CREATE_SECTOR"&&Me(Dm(Ge,"SETOR"))}})]}),r.jsxs(zn,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única na unidade"})]}),r.jsx("input",{type:"text",placeholder:"Ex: VAC-01",value:je,onChange:K=>{he(!0),Me(K.target.value.toUpperCase())}})]})]}),r.jsx(ji,{$cols:"1fr",children:r.jsxs(zn,{children:[r.jsxs("label",{children:["Pavimento (Andar)",r.jsx("span",{className:"hint",children:"Permite prédios empresariais de 2+ andares"})]}),r.jsx("select",{value:Rt,onChange:K=>vt(Number(K.target.value)),children:_v.map(K=>r.jsx("option",{value:K.value,children:K.label},K.value))})]})}),r.jsxs(zn,{children:[r.jsxs("label",{children:["Estilo do Ambiente & Mobiliário 3D",r.jsx("span",{className:"hint",children:"Salas empresariais ou clínicas"})]}),r.jsx(Av,{children:((l==null?void 0:l.unit_type)==="SEDE"?Yu:[...Yu.filter(K=>K.group==="CLINIC"),...Yu.filter(K=>K.group==="CORP")]).map(K=>r.jsxs(Tv,{type:"button",$selected:We===K.value,onClick:()=>Be(K.value),children:[r.jsx("div",{className:"t-code",children:K.value}),r.jsx("div",{className:"t-name",children:K.label}),r.jsx("div",{className:"t-desc",children:K.desc})]},K.value))})]}),r.jsx(Mv,{type:"button",onClick:()=>Zt(K=>!K),children:Ve?"▾ Ocultar layout e medidas 3D":"▸ Layout e medidas 3D (Avançado)"}),Ve&&r.jsxs(Pv,{children:[z==="CREATE_SECTOR"&&r.jsxs(Qu,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:Jt,onChange:K=>Qe(K.target.checked)}),r.jsx("span",{children:"Posicionar automaticamente no próximo espaço livre da planta (sem colisão)"})]}),z==="CREATE_SECTOR"&&r.jsxs(Qu,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:Ye,onChange:K=>Ze(K.target.checked)}),r.jsx("span",{children:"Tamanho automático — a sala assume a medida predominante da unidade e encaixa na malha existente"})]}),r.jsxs(ji,{$cols:"repeat(2, 1fr)",children:[r.jsxs(zn,{children:[r.jsx("label",{children:"Largura da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"4",max:"24",value:rt,disabled:z==="CREATE_SECTOR"&&Ye,onChange:K=>jn(K.target.value)})]}),r.jsxs(zn,{children:[r.jsx("label",{children:"Profundidade da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"3.5",max:"16",value:nt,disabled:z==="CREATE_SECTOR"&&Ye,onChange:K=>Nt(K.target.value)})]})]}),(!Jt||z==="EDIT_SECTOR")&&r.jsxs(ji,{$cols:"repeat(2, 1fr)",children:[r.jsxs(zn,{children:[r.jsx("label",{children:"Posição X Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:Sn,placeholder:"-4.5, 4.5, 13.5...",onChange:K=>yt(K.target.value)})]}),r.jsxs(zn,{children:[r.jsx("label",{children:"Posição Z Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:jt,placeholder:"-3.5 (Norte) ou 3.5 (Sul)",onChange:K=>gn(K.target.value)})]})]})]})]}),z==="DELETE_SECTOR"&&u&&r.jsxs(r.Fragment,{children:[De.length===0&&at>0?r.jsxs(Pa,{$tone:"danger",children:["O setor ",r.jsx("strong",{children:le(u.name)})," é o único setor desta unidade e contém ",r.jsxs("strong",{children:[at," computador(es)"]}),". Crie outro setor antes de excluí-lo para permitir a transferência."]}):r.jsxs(Pa,{$tone:"warning",children:["Confirma a exclusão do setor"," ",r.jsx("strong",{children:le(u.name)})," (",u.code,") da unidade ",r.jsx("strong",{children:le((l==null?void 0:l.name)||"")}),"?",at>0?` Os ${at} computador(es) alocados serão transferidos para o setor selecionado abaixo.`:" Este setor não possui computadores alocados."]}),De.length>0&&at>0&&r.jsxs(zn,{children:[r.jsx("label",{children:"Transferir computadores deste setor para:"}),r.jsx("select",{value:bt,onChange:K=>I(K.target.value),required:!0,children:De.map(K=>r.jsxs("option",{value:K.id,children:["[",K.code,"] ",le(K.name)]},K.id))})]})]}),r.jsxs(Lv,{children:[r.jsx(Um,{type:"button",onClick:()=>!_&&m(),disabled:_,children:"Cancelar"}),r.jsx(Um,{type:"submit",$variant:z==="DELETE_UNIT"||z==="DELETE_SECTOR"?"danger":"primary",disabled:_||z==="DELETE_UNIT"&&Pe.length===0||z==="DELETE_SECTOR"&&De.length===0&&at>0,children:_?"Processando...":z==="CREATE_UNIT"?"Criar Unidade":z==="EDIT_UNIT"?"Salvar Unidade":z==="DELETE_UNIT"?"Confirmar Exclusão da Unidade":z==="CREATE_SECTOR"?"Criar Setor 3D":z==="EDIT_SECTOR"?"Salvar Setor":"Confirmar Exclusão do Setor"})]})]})]})})}const bc=.38,Wm=.35,Vg=1.24,Ov=.18,Fv=3.25;function Pr(e){const o=Math.round(Number((e==null?void 0:e.floor_level)||1));return!Number.isFinite(o)||o<1?1:Math.min(5,o)}function Gg(e=1){return(Math.max(1,Math.round(Number(e||1))||1)-1)*Fv}function Ni(e=[]){const o=new Set;for(const i of e)o.add(Pr(i));return o.size===0?[1]:Array.from(o).sort((i,l)=>i-l)}function qg(e){const o=Number(e.bounds_x||0),i=Number(e.bounds_z||0),l=Number(e.width_3d||9),u=Number(e.depth_3d||5),f=l/2,m=u/2,v=Pr(e);return{id:Number(e.id),name:e.name||e.code||`Setor ${e.id}`,roomTheme:String(e.room_theme||"").trim().toUpperCase(),floorLevel:v,floorY:Gg(v),bx:o,bz:i,w:l,d:u,hw:f,hd:m,x0:o-f,x1:o+f,z0:i-m,z1:i+m}}function Ha(e,o,i,l){return Math.min(o,l)-Math.max(e,i)}function Xu(e,o,i=[]){const l=i.map(([m,v])=>[Math.max(e,m),Math.min(o,v)]).filter(([m,v])=>v-m>.04).sort((m,v)=>m[0]-v[0]),u=[];let f=e;for(const[m,v]of l)m-f>.04&&u.push([f,m]),f=Math.max(f,v);return o-f>.04&&u.push([f,o]),u}function Kg(e=[],o=1){var Q;if(!e.length)return{boxes:[],neighborsBySector:new Map,horizontalBands:[],transversalBands:[],corridorBands:[],doors:[],doorBySector:new Map,hasLayoutWarning:!1,layoutWarningReason:""};const i=e.map(qg),l=((Q=i[0])==null?void 0:Q.floorLevel)||Number(o||1),u=new Map;for(const _ of i){let R=!1,U=!1,W=!1,fe=!1;for(const Z of i)Z.id!==_.id&&(Ha(_.x0,_.x1,Z.x0,Z.x1)>Wm&&(Math.abs(Z.z1-_.z0)<bc&&(R=!0),Math.abs(Z.z0-_.z1)<bc&&(U=!0)),Ha(_.z0,_.z1,Z.z0,Z.z1)>Wm&&(Math.abs(Z.x1-_.x0)<bc&&(W=!0),Math.abs(Z.x0-_.x1)<bc&&(fe=!0)));u.set(_.id,{north:R,south:U,west:W,east:fe})}const f=[...i].sort((_,R)=>_.bz-R.bz||_.bx-R.bx),m=[];for(const _ of f){let R=m.find(U=>Math.abs(U.bz-_.bz)<.45);R||(R={bz:_.bz,z0:_.z0,z1:_.z1,x0:_.x0,x1:_.x1,boxes:[]},m.push(R)),R.boxes.push(_),R.z0=Math.min(R.z0,_.z0),R.z1=Math.max(R.z1,_.z1),R.x0=Math.min(R.x0,_.x0),R.x1=Math.max(R.x1,_.x1)}m.sort((_,R)=>_.z0-R.z0);const v=i.reduce((_,R)=>Math.min(_,R.x0),1/0),w=[];for(let _=0;_<m.length-1;_+=1){const R=m[_],U=m[_+1],W=U.z0-R.z1;W>=.8&&w.push({kind:"horizontal",x0:Math.min(R.x0,U.x0),x1:Math.max(R.x1,U.x1),z0:R.z1,z1:U.z0,width:W,isOpenNorthEdge:!1,isOpenSouthEdge:!1})}const G=w.length>0?Math.min(2.8,Math.max(1.8,w[0].width)):i.some(_=>_.w>=10)?2.2:2;if(m.length>=2)for(let _=0;_<m.length;_+=1){const R=m[_];if(w.some(Z=>Math.abs(R.z0-Z.z1)<.55||Math.abs(R.z1-Z.z0)<.55))continue;const W=_>0&&Math.abs(R.z0-m[_-1].z1)<.55,fe=_<m.length-1&&Math.abs(m[_+1].z0-R.z1)<.55;W&&!fe?w.push({kind:"horizontal",x0:Math.min(v,R.x0),x1:R.x1,z0:R.z1,z1:R.z1+G,width:G,isOpenNorthEdge:!1,isOpenSouthEdge:!0}):fe&&!W&&w.push({kind:"horizontal",x0:Math.min(v,R.x0),x1:R.x1,z0:R.z0-G,z1:R.z0,width:G,isOpenNorthEdge:!0,isOpenSouthEdge:!1})}w.sort((_,R)=>_.z0-R.z0),w.forEach((_,R)=>{_.index=R,w.length===1?_.label=l>1?`Corredor ${l}º Andar`:"Corredor Central":_.label=l>1?`Corredor ${R+1} (${l}º Andar)`:`Corredor ${R+1}`});const L=i.some(_=>{const R=u.get(_.id);return(R==null?void 0:R.north)&&(R==null?void 0:R.south)}),D=[];if(w.length>=2||w.length>=1&&L){const _=Math.min(2.5,Math.max(2,G));for(const W of w)W.x0=Math.min(W.x0,v);let R=Math.min(...w.map(W=>W.z0)),U=Math.max(...w.map(W=>W.z1));if(L)for(const W of i){const fe=u.get(W.id);fe!=null&&fe.north&&(fe!=null&&fe.south)&&(R=Math.min(R,W.z0),U=Math.max(U,W.z1))}D.push({kind:"transversal",index:0,label:l>1?`Galeria de Circulação (${l}º Andar)`:"Galeria de Circulação",x0:v-_,x1:v,z0:R,z1:U,width:_})}const X=[...w,...D],ye=[],ee=new Map;for(const _ of i){const R=u.get(_.id)||{north:!1,south:!1,west:!1};let U=null;for(const W of w)if(!(Ha(_.x0,_.x1,W.x0,W.x1)<.5)){if(!R.south){const fe=Math.abs(_.z1-W.z0);fe<.6&&(!U||fe<U.distance)&&(U={distance:fe,side:"north",wallSide:"south",x:(_.x0+_.x1)/2,z:_.z1,corridorIndex:W.index})}if(!R.north){const fe=Math.abs(_.z0-W.z1);fe<.6&&(!U||fe<U.distance)&&(U={distance:fe,side:"south",wallSide:"north",x:(_.x0+_.x1)/2,z:_.z0,corridorIndex:W.index})}}if(!U&&!R.west&&D.length>0){const W=D[0];Math.abs(_.x0-W.x1)<.6&&Ha(_.z0,_.z1,W.z0,W.z1)>Vg&&(U={distance:Math.abs(_.x0-W.x1),side:"east",wallSide:"west",x:_.x0,z:(_.z0+_.z1)/2,corridorIndex:-1})}if(U){const W={id:_.id,x:U.x,z:U.z,side:U.side,wallSide:U.wallSide,corridorIndex:U.corridorIndex};ye.push(W),ee.set(_.id,W)}}let J=!1,z="";if(L)J=!0,z="Há salas empilhadas sem corredor entre elas neste pavimento.";else if(i.length>=2&&ye.length<i.length)J=!0,z="Algumas salas estão sem acesso direto a um corredor.";else if(i.length>=4)for(const _ of w){const R=ye.filter(W=>W.corridorIndex===_.index&&W.wallSide==="south").length,U=ye.filter(W=>W.corridorIndex===_.index&&W.wallSide==="north").length;if(Math.abs(R-U)>=2){J=!0,z="Os lados do corredor estão desbalanceados neste pavimento.";break}}return{boxes:i,neighborsBySector:u,horizontalBands:w,transversalBands:D,corridorBands:X,doors:ye,doorBySector:ee,hasLayoutWarning:J,layoutWarningReason:z}}function Jw(e=[],o=null,i=null,l=1){const u=Math.max(1,Math.round(Number(l||1))||1),f=e.filter(P=>Pr(P)===u),m=f.length>0?f:e,v=Gg(u),w=Kg(m,u),{boxes:G,horizontalBands:L,transversalBands:D,corridorBands:X,doors:ye,doorBySector:ee}=w,J=[],z=new Map,Q=Ov/2,_=Vg/2,R=(P,qe,we,Oe)=>{qe-P>.04&&Oe-we>.04&&J.push({minX:P,maxX:qe,minZ:we,maxZ:Oe})};for(const P of G){const qe=ee.get(P.id)||null,we=(qe==null?void 0:qe.wallSide)||null,Oe=we==="south",ie=we==="north",Fe=we==="west";if(ie){const N=qe.x;R(P.x0,N-_,P.z0-Q,P.z0+Q),R(N+_,P.x1,P.z0-Q,P.z0+Q)}else R(P.x0,P.x1,P.z0-Q,P.z0+Q);if(Oe){const N=qe.x;R(P.x0,N-_,P.z1-Q,P.z1+Q),R(N+_,P.x1,P.z1-Q,P.z1+Q)}else R(P.x0,P.x1,P.z1-Q,P.z1+Q);if(Fe){const N=qe.z;R(P.x0-Q,P.x0+Q,P.z0,N-_),R(P.x0-Q,P.x0+Q,N+_,P.z1)}else R(P.x0-Q,P.x0+Q,P.z0,P.z1);R(P.x1-Q,P.x1+Q,P.z0,P.z1);const ut=P.roomTheme==="MEET";let F=P.bx,Te=P.bz,M=P.bx,q=P.bz;Fe?(F=P.x0+Math.min(1.02,P.w*.2),Te=P.bz,M=P.bx+P.w*.25,q=P.bz):ie?(F=qe?qe.x:P.bx,Te=P.z0+Math.min(1.02,P.d*.22),M=ut?P.bx:F,q=P.bz+P.d*.28):(F=qe?qe.x:P.bx,Te=P.z1-Math.min(1.02,P.d*.22),M=ut?P.bx:F,q=P.bz-P.d*.28),z.set(P.id,{sectorId:P.id,name:P.name,floorLevel:P.floorLevel,floorY:P.floorY,doorWallSide:we,entry:[F,P.floorY+1.62,Te],lookAt:[M,P.floorY+1.32,q],box:P})}const U=D[0]||null;for(const P of L){!!U&&Math.abs(P.x0-U.x1)<.45&&Ha(P.z0,P.z1,U.z0,U.z1)>.6||R(P.x0-Q,P.x0+Q,P.z0,P.z1),R(P.x1-Q,P.x1+Q,P.z0,P.z1);const we=G.filter(ie=>Math.abs(ie.z1-P.z0)<.45).map(ie=>[ie.x0,ie.x1]);for(const[ie,Fe]of Xu(P.x0,P.x1,we))R(ie,Fe,P.z0-Q,P.z0+Q);const Oe=G.filter(ie=>Math.abs(ie.z0-P.z1)<.45).map(ie=>[ie.x0,ie.x1]);for(const[ie,Fe]of Xu(P.x0,P.x1,Oe))R(ie,Fe,P.z1-Q,P.z1+Q)}for(const P of D){R(P.x0-Q,P.x0+Q,P.z0,P.z1),R(P.x0,P.x1,P.z0-Q,P.z0+Q),R(P.x0,P.x1,P.z1-Q,P.z1+Q);const qe=[...L.filter(we=>Math.abs(we.x0-P.x1)<.45).map(we=>[we.z0,we.z1]),...G.filter(we=>Math.abs(we.x0-P.x1)<.45).map(we=>[we.z0,we.z1])];for(const[we,Oe]of Xu(P.z0,P.z1,qe))R(P.x1-Q,P.x1+Q,we,Oe)}let W=1/0,fe=-1/0,Z=1/0,be=-1/0;for(const P of G)W=Math.min(W,P.x0),fe=Math.max(fe,P.x1),Z=Math.min(Z,P.z0),be=Math.max(be,P.z1);for(const P of X)W=Math.min(W,P.x0),fe=Math.max(fe,P.x1),Z=Math.min(Z,P.z0),be=Math.max(be,P.z1);return Number.isFinite(W)||(W=-9,fe=9,Z=-6,be=6),{floorLevel:u,baseY:v,topology:w,horizontalBands:L,transversalBands:D,corridorBands:X,doors:ye,wallColliders:J,roomEntries:z,roomBoxes:G,walkBounds:{minX:W+.32,maxX:fe-.32,minZ:Z+.32,maxZ:be-.32}}}function Zw(e,o,i=[],l=[],u=null){const f=u!=null?i.filter(m=>Pr(m)===Number(u)):i;for(const m of f){const v=qg(m);if(e>=v.x0&&e<=v.x1&&o>=v.z0&&o<=v.z1)return{type:"SECTOR",sectorId:v.id,name:v.name,floorLevel:v.floorLevel}}for(const m of l)if(e>=m.x0&&e<=m.x1&&o>=m.z0&&o<=m.z1)return{type:"CORRIDOR",sectorId:null,name:m.label||(u&&Number(u)>1?`Corredor ${u}º Andar`:"Corredor Central"),floorLevel:Number(u||1)};return{type:"EXTERIOR",sectorId:null,name:"Área Externa",floorLevel:Number(u||1)}}const Dv=gs(()=>ms(()=>import("./DigitalTwin3D-BQ9dqP75.js"),__vite__mapDeps([0,1])).then(e=>({default:e.DigitalTwin3D}))),Bv=gs(()=>ms(()=>import("./ModelShowcase-BobyKZ42.js"),__vite__mapDeps([2,1]))),Hv=gs(()=>ms(()=>import("./InventoryView-eFojnDav.js"),__vite__mapDeps([3,4])).then(e=>({default:e.InventoryView}))),Uv=gs(()=>ms(()=>import("./MonitoringAuditView-DkRQ4JSI.js"),__vite__mapDeps([5,6,7])).then(e=>({default:e.MonitoringAuditView}))),Wv=gs(()=>ms(()=>import("./SettingsView-DYPp7IpY.js"),__vite__mapDeps([8,7])).then(e=>({default:e.SettingsView}))),Vv=gs(()=>ms(()=>import("./NetworkOverviewView-DgNOWO0e.js"),__vite__mapDeps([9,4])).then(e=>({default:e.NetworkOverviewView}))),Gv=gs(()=>ms(()=>import("./AnalyticsDashboardView-kd4uj9S2.js"),__vite__mapDeps([10,6])).then(e=>({default:e.AnalyticsDashboardView}))),qv=gs(()=>ms(()=>import("./MessagesInboxView-BPVV2Nf6.js"),[])),Ju={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão",DEMO:"Teste (Demo)"};function Oc(e){return String(e||"Operador").replace(/\s*\((Admin\s*N2|Suporte\s*N1|Tech\s*N1|Gest[aã]o|Viewer|Teste|Demo)\)\s*$/i,"").trim()}function Vm(e){const o=Oc(e).split(/\s+/).filter(Boolean);return o.length===0?"TI":o.length===1?o[0].slice(0,2).toUpperCase():`${o[0][0]}${o[o.length-1][0]}`.toUpperCase()}const Kv=E.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 10;
  display: flex;
  flex-direction: column;
`,Yv=E.header`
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
`,Qv=E.nav`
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
`,Bs=E.button`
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
`,Xv=E.main`
  pointer-events: auto;
  flex: 1;
  min-height: 0;
  overflow-y: ${({$lockScroll:e})=>e?"hidden":"auto"};
  overflow-x: hidden;
  background: ${({theme:e})=>e.colors.bgCanvas};

  @media (max-width: 767px) {
    padding-bottom: calc(58px + env(safe-area-inset-bottom, 0px));
  }
`,Jv=E.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,Gm=E.div`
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
`,Zv=E.nav`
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
`;const ew=E.div`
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
`;const Zu=E.button`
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
`,tw=E.div`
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
`,nw=E.button`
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
`,rw=E.div`
  position: fixed;
  inset: 0;
  z-index: 80;
  background: rgba(15, 23, 42, 0.36);
  backdrop-filter: blur(2px);
  display: flex;
  justify-content: flex-end;
  pointer-events: auto;
`,ow=E.aside`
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
`,mr=E.button`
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
`,sw=E.nav`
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
`,Io=E.span`
  width: 1px;
  height: 20px;
  background: ${({theme:e})=>e.colors.borderSubtle};
  display: inline-block;
  flex-shrink: 0;

  @media (max-width: 1023px) {
    display: none;
  }
`,iw=E.div`
  position: relative;
  display: inline-flex;
  align-items: center;
`,aw=E.button`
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
`,lw=E.div`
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
`,cw=E.button`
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
`,dw=E.div`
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
`,uw=E.div`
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
`,pw=E.button`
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
`,fw=E.div`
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
`,hw=E.div`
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
`,mw=E.div`
  display: none;

  @media (max-width: 1023px) {
    display: block;
    position: fixed;
    inset: 52px 0 0 0;
    z-index: 53;
    background: rgba(15, 23, 42, 0.28);
    pointer-events: auto;
  }
`,gw=E.div`
  display: none;

  @media (max-width: 1023px) {
    display: block;
    position: fixed;
    inset: 52px 0 0 0;
    background: rgba(15, 23, 42, 0.24);
    z-index: 55;
  }
`,xw=E.div`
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
`,yw=E.button`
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
`,bw=E.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  pointer-events: none;
  flex-shrink: 0;
`,vw=E.div`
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
`,ww=E.button`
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
`,Sw=E.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px solid rgba(30, 36, 32, 0.07);
`,ep=E.button`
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
`,qm=E.div`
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
`,mn=E.button`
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
`,jw=E.div`
  flex: 1;
  min-height: 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  pointer-events: none;
  overflow: hidden;
`,Nw=E.button`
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
`,kw=E.aside`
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
`,tp=E.section`
  padding: 14px 16px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};

  &:last-child {
    border-bottom: none;
  }
`,np=E.div`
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
`,_w=E.div`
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
`,rp=E.button`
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
`,Ew=E.div`
  display: flex;
  flex-direction: column;
`,Cw=E.div`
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
`,$w=E.button`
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
`,Km=E.p`
  font-size: 0.76rem;
  color: ${({theme:e})=>e.colors.textSecondary};
  line-height: 1.45;
`,Rw=E.div`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;
`,Iw=E.button`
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
`,Aw=E.footer`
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
`,Tw=E.div`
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
`,Pw=E.button`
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
`;const Np=E.div`
  position: fixed;
  inset: 0;
  background: ${({theme:e})=>e.colors.bgCanvas};
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,Mw=E.aside`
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
`,Ym=86400;function op(e,o){if(!e)return{isInactive24h:!1,mode:null,seconds:0};const i=e.health_status==="OFFLINE",l=e.last_seen_at?Math.max(0,Math.floor((o-new Date(e.last_seen_at).getTime())/1e3)):0,u=Math.max(0,Math.floor(Number(e.idle_seconds||0)));return i&&l>=Ym?{isInactive24h:!0,mode:"OFFLINE",seconds:l}:!i&&u>=Ym?{isInactive24h:!0,mode:"IDLE",seconds:u}:{isInactive24h:!1,mode:null,seconds:i?l:u}}function ki(e){const o=Math.max(0,Math.floor(Number(e||0)));if(o<60)return`${o}s`;const i=Math.floor(o/60);if(i<60)return`${i}m`;const l=Math.floor(i/60);return l<24?`${l}h ${i%60}m`:`${Math.floor(l/24)}d ${l%24}h`}const kp="rmm.authToken";function Qm(){try{return window.sessionStorage.getItem(kp)||null}catch{return null}}function sp(e){try{e?window.sessionStorage.setItem(kp,e):window.sessionStorage.removeItem(kp)}catch{}}function Lw(){const e=y.useMemo(()=>{const o=new URLSearchParams(window.location.search);return o.get("showcase")!=="1"?null:{angle:o.get("angle")||"iso"}},[]);return e?r.jsxs($c,{theme:ce,children:[r.jsx(Rc,{}),r.jsx(y.Suspense,{fallback:r.jsx(Np,{children:"Carregando cena de homologação 3D..."}),children:r.jsx(Bv,{angle:e.angle})})]}):r.jsx(zw,{})}function zw(){var cl,Ki,Yi,Vo,Go,dl,Es,ul,Qi,ei,ti,Xi,Ji,Zi,pl,fl,hl,ml,gl,Un,qo,ea,ta,na,ra,ni,xl,yl;const[e,o]=y.useState({token:null,user:null,checking:!0}),[i,l]=y.useState(""),[u,f]=y.useState(!1),[m,v]=y.useState(!1),[w,G]=y.useState(""),[L,D]=y.useState(0),X=y.useRef(null),ye=y.useRef(null),[ee,J]=y.useState([]),[z,Q]=y.useState(1),[_,R]=y.useState([]),[U,W]=y.useState(()=>{try{const p=window.sessionStorage.getItem("pulso_active_module");return["ANALYTICS","NETWORK","MAP","MESSAGES","INVENTORY","MONITORING","SETTINGS"].includes(p)?p:"ANALYTICS"}catch{return"ANALYTICS"}});y.useEffect(()=>{try{window.sessionStorage.setItem("pulso_active_module",U)}catch{}},[U]);const[fe,Z]=y.useState(null),[be,P]=y.useState(null),[qe,we]=y.useState(null),[Oe,ie]=y.useState(null),[Fe,ut]=y.useState(null),[F,Te]=y.useState(null),[M,q]=y.useState(null),[N,x]=y.useState(null),[V,de]=y.useState(null),[ue,je]=y.useState(null),[Me,ae]=y.useState([]),[he,We]=y.useState([]),[Be,Rt]=y.useState([]),[vt,Jt]=y.useState(!1),[Qe,Ye]=y.useState("ISO"),[Ze,Ve]=y.useState("ALL"),[Zt,Sn]=y.useState(0),yt=y.useRef(Qe);yt.current=Qe;const[jt,gn]=y.useState(()=>{var p;try{const S=window.localStorage.getItem("rmm.twinQuality");if(S==="FAST"||S==="BALANCED"||S==="HIGH")return S;const g=Number(((p=window.navigator)==null?void 0:p.hardwareConcurrency)||8);return g<=2?"FAST":g<=4?"BALANCED":"HIGH"}catch{return"BALANCED"}}),[rt,jn]=y.useState(()=>{try{return window.localStorage.getItem("pulso_rmm_map_label_mode")==="HOST"?"HOST":"USER"}catch{return"USER"}}),nt=y.useCallback(p=>{const S=p==="HOST"?"HOST":"USER";jn(S);try{window.localStorage.setItem("pulso_rmm_map_label_mode",S)}catch{}},[]),[Nt,bt]=y.useState("ALL"),[I,Pe]=y.useState(null),[De,at]=y.useState(0),[Wt,It]=y.useState(0),[At,mt]=y.useState([]),[kt,cn]=y.useState([]),[en,He]=y.useState(0),[K,Ge]=y.useState(0),[wt,Ys]=y.useState(0),[rr,oo]=y.useState(0),[br,so]=y.useState(0),[Lr,vr]=y.useState(null),[zr,io]=y.useState(null),[or,Tt]=y.useState(null),[Pt,Qn]=y.useState(null),[Or,Xn]=y.useState(null),[Rn,Jn]=y.useState([]),Fr=y.useRef(0),[st,wr]=y.useState(null),[Y,Qs]=y.useState({latestId:0,ids:[]}),[ao,Mo]=y.useState(null),[xs,dn]=y.useState("TARIFF"),[lo,Dr]=y.useState({}),[ft,Zn]=y.useState(null),[co,Sr]=y.useState(null),[Br,In]=y.useState(null),[Lo,Hr]=y.useState(null),[xn,ys]=y.useState(null),[qt,ht]=y.useState(!1),[zo,Oo]=y.useState(()=>{try{return window.innerWidth>1023}catch{return!0}}),[jr,uo]=y.useState(()=>{try{const p=window.localStorage.getItem("rmm.topControlsCollapsed");return p==="0"||p==="1"?p==="1":window.innerWidth<=767}catch{return!1}}),[An,Fo]=y.useState(""),[sr,zi]=y.useState(()=>{try{const p=window.localStorage.getItem("rmm.dockCollapsed");return p==="0"||p==="1"?p==="1":window.innerWidth<=1023||window.innerHeight<=640}catch{return!1}}),[Ur,Nr]=y.useState(()=>{try{const p=window.localStorage.getItem("rmm.leftRailCollapsed");return p==="0"||p==="1"?p==="1":window.innerWidth<=1366}catch{return!1}}),Wr=y.useRef(z),tn=y.useRef(N),bs=y.useRef(null),Vr=y.useRef(((cl=e.user)==null?void 0:cl.role)||null);y.useEffect(()=>{var p;Vr.current=((p=e.user)==null?void 0:p.role)||null},[(Ki=e.user)==null?void 0:Ki.role]),y.useEffect(()=>{Wr.current=z},[z]),y.useEffect(()=>{tn.current=N},[N]),y.useEffect(()=>{var p;bs.current=(p=ue==null?void 0:ue.machine)!=null&&p.id?Number(ue.machine.id):null},[(Yi=ue==null?void 0:ue.machine)==null?void 0:Yi.id]);const[et,Gr]=y.useState(()=>{try{return window.localStorage.getItem("rmm.neighborhoodFilter")||"ALL"}catch{return"ALL"}});y.useEffect(()=>{try{window.localStorage.setItem("rmm.neighborhoodFilter",et||"ALL")}catch{}},[et]),y.useEffect(()=>{try{window.localStorage.setItem("rmm.dockCollapsed",sr?"1":"0")}catch{}},[sr]),y.useEffect(()=>{try{window.localStorage.setItem("rmm.topControlsCollapsed",jr?"1":"0")}catch{}},[jr]),y.useEffect(()=>{try{window.localStorage.setItem("rmm.leftRailCollapsed",Ur?"1":"0")}catch{}},[Ur]);const[On,Do]=y.useState(Date.now()),[vs,ws]=y.useState(()=>Date.now()),[po,Bo]=y.useState({furniture:!0,labels:!0}),[nn,Fn]=y.useState({isOpen:!1,mode:"CREATE_UNIT",targetSector:null}),un=y.useCallback((p="")=>{const S=Qm();S&&ke.logout(S),sp(null),o({token:null,user:null,checking:!1}),Jt(!1),J([]),R([]),W("ANALYTICS");try{window.sessionStorage.removeItem("pulso_active_module")}catch{}je(null),ae([]),Rt([]),l(p)},[]),Nn=y.useCallback(async()=>{if(e.token)try{await ke.downloadAgentInstaller(e.token)}catch(p){(p==null?void 0:p.status)===401&&un("Sua sessão expirou. Faça login novamente.")}},[e.token,un]),k=y.useCallback(async(p,S)=>{const g=await ke.login(p,S);sp(g.token),l(""),W("ANALYTICS");try{window.sessionStorage.setItem("pulso_active_module","ANALYTICS")}catch{}return o({token:g.token,user:g.user,checking:!1}),g},[]);y.useEffect(()=>{const p=Qm();if(!p){o({token:null,user:null,checking:!1});return}ke.getMe(p).then(S=>{o({token:p,user:S.user,checking:!1})}).catch(()=>{sp(null),o({token:null,user:null,checking:!1})})},[]);const H=((Vo=e.user)==null?void 0:Vo.role)==="ADMIN_N2"||((Go=e.user)==null?void 0:Go.role)==="TECH_N1",re=(p,S=null)=>{Fn({isOpen:!0,mode:p,targetSector:S})},Ae=()=>{Fn(p=>({...p,isOpen:!1}))};y.useEffect(()=>{const p=setInterval(()=>Do(Date.now()),1e3),S=setInterval(()=>ws(Date.now()),3e4);return()=>{clearInterval(p),clearInterval(S)}},[]);const Ke=p=>{Bo(S=>({...S,[p]:!S[p]}))},$e=y.useRef(null),me=y.useRef(0),Xe=y.useRef(0),Mt=y.useCallback(p=>{p&&($e.current&&clearTimeout($e.current),$e.current=setTimeout(()=>{$e.current=null,ke.getUnits(p).then(S=>J(S.units||[])).catch(()=>{})},2500))},[]),Ne=y.useCallback(async(p,S,g,{forceHeavy:j=!1}={})=>{try{const A=j||Date.now()-Xe.current>=6e4,[ge,xe,rn,Ft,Lt,kr,bo,Ko]=await Promise.all([ke.getUnits(p),ke.getMachines(p),A?ke.getTaskCatalog(p):Promise.resolve(null),ke.getAlerts(p),ke.getNetworkDevices(p).catch(()=>({devices:[],open_alerts:[]})),A?ke.getEnergyOverview(p,{days:30}).catch(()=>null):Promise.resolve(null),A?ke.getHealthThresholds(p).catch(()=>null):Promise.resolve(null),Vr.current==="ADMIN_N2"?ke.getInventoryChanges(p,{category:"HARDWARE",limit:200}).catch(()=>null):Promise.resolve(null)]);A&&(Xe.current=Date.now());const bl=xe.machines||[];if(J(ge.units||[]),R(bl),rn!=null&&rn.tasks&&We(rn.tasks),Rt(Ft.alerts||[]),mt(Lt.devices||[]),cn(Lt.open_alerts||[]),Ko){const vo=(Ko.changes||[]).map(lr=>Number(lr.id||0)).filter(lr=>lr>0),Cs=Math.max(Number(Ko.latest_hardware_change_id||0),vo.length>0?Math.max(...vo):0);Qs({latestId:Cs,ids:vo})}if(bo!=null&&bo.thresholds&&Mo(bo.thresholds),kr!=null&&kr.by_unit){const vo={};for(const Cs of kr.by_unit)vo[Number(Cs.unit_id)]=Cs;Dr(vo)}}catch(A){if((A==null?void 0:A.status)===401){un("Sua sessão expirou. Faça login novamente.");return}throw A}},[un]);y.useEffect(()=>{e.token&&ke.getAgentVersionInfo().then(p=>Z(p)).catch(()=>{})},[e.token]),y.useEffect(()=>{if(!e.token)return;const p=e.token,S=ob(p,{onConnect:()=>Jt(!0),onDisconnect:()=>Jt(!1),onMachineUpdated:g=>{const j=Number(Wr.current),A=Number(g.unit_id),ge=j>0&&A===j;R(xe=>xe.some(Ft=>Ft.id===g.id)?xe.map(Ft=>Ft.id===g.id?g:Ft):[...xe,g]),Number(g.is_revoked)===1&&Number(tn.current)===Number(g.id)&&(x(null),Oo(!1)),je(xe=>!xe||!xe.machine?xe:xe.machine.id===g.id?!ge||Number(g.is_revoked)===1?null:{...xe,machine:g}:xe),Mt(p)},onMachineDeleted:({id:g})=>{R(j=>j.filter(A=>A.id!==Number(g))),je(j=>{var A;return((A=j==null?void 0:j.machine)==null?void 0:A.id)===Number(g)?null:j}),Mt(p)},onMachineSoftwareUpdated:g=>{if(oo(j=>j+1),g!=null&&g.machine_id){const j=Number(g.machine_id);R(A=>A.map(ge=>Number(ge.id)===j?{...ge,software_count:typeof g.software_count=="number"?g.software_count:ge.software_count,software_updated_at:g.software_updated_at||ge.software_updated_at}:ge)),je(A=>A!=null&&A.machine&&Number(A.machine.id)===j?{...A,machine:{...A.machine,software_count:typeof g.software_count=="number"?g.software_count:A.machine.software_count,software_updated_at:g.software_updated_at||A.machine.software_updated_at}}:A)}},onAlertTriggered:g=>{Rt(j=>[g,...j.filter(A=>Number(A.id)!==Number(g.id)).slice(0,199)])},onAlertResolved:g=>{const j=g==null?void 0:g.alert;!j||!j.id||Rt(A=>A.some(xe=>Number(xe.id)===Number(j.id))?A.map(xe=>Number(xe.id)===Number(j.id)?{...xe,...j}:xe):[j,...A].slice(0,200))},onTaskUpdated:g=>{g&&q({event:g,nonce:Date.now()});const j=tn.current;g&&g.machine_id&&je(A=>{var Ft;if(!A||Number((Ft=A.machine)==null?void 0:Ft.id)!==Number(g.machine_id))return A;const ge=A.tasks||[],rn=ge.some(Lt=>Lt.task_id===g.task_id)?ge.map(Lt=>Lt.task_id===g.task_id?g:Lt):[g,...ge];return{...A,tasks:rn}}),g!=null&&g.machine_id&&Number(g.machine_id)===Number(j)&&ke.getMachineDiagnostics(p,g.machine_id).then(A=>{Number(tn.current)===Number(g.machine_id)&&je(A)}).catch(()=>{})},onAgentMessage:g=>{if(!g||!g.machine_id)return;const j=Number(g.machine_id);ie({event:g,nonce:Date.now()}),R(ge=>ge.map(xe=>Number(xe.id)!==j?xe:g.direction==="CLIENT_TO_SERVER"?{...xe,pending_messages_count:Math.max(0,Number(xe.pending_messages_count||0))+1,last_client_message_at:g.created_at||new Date().toISOString(),last_client_message_id:g.id||xe.last_client_message_id||null}:g.direction==="SERVER_TO_CLIENT"?{...xe,pending_messages_count:0}:xe)),je(ge=>!(ge!=null&&ge.machine)||Number(ge.machine.id)!==j?ge:g.direction==="CLIENT_TO_SERVER"?{...ge,machine:{...ge.machine,pending_messages_count:Math.max(0,Number(ge.machine.pending_messages_count||0))+1,last_client_message_at:g.created_at||new Date().toISOString(),last_client_message_id:g.id||ge.machine.last_client_message_id||null}}:g.direction==="SERVER_TO_CLIENT"?{...ge,machine:{...ge.machine,pending_messages_count:0}}:ge),ke.getUnits(p).then(ge=>J(ge.units||[])).catch(()=>{});const A=Number(tn.current||bs.current||0);!A||j!==A||ae(ge=>g.id!==void 0&&ge.some(xe=>xe.id===g.id)?ge:[...ge,g])},onAgentMessagesAck:g=>{if(!g||!g.machine_id)return;const j=Number(g.machine_id);ut({event:g,nonce:Date.now()}),R(A=>A.map(ge=>Number(ge.id)===j?{...ge,pending_messages_count:0}:ge)),je(A=>A!=null&&A.machine&&Number(A.machine.id)===j?{...A,machine:{...A.machine,pending_messages_count:0}}:A),ke.getUnits(p).then(A=>J(A.units||[])).catch(()=>{})},onAgentMessagesDelivered:g=>{if(!g||!g.machine_id)return;const j=Number(g.machine_id);if(Te({event:g,nonce:Date.now()}),Number(tn.current)===j&&Array.isArray(g.message_ids)){const A=new Set(g.message_ids.map(ge=>Number(ge)));ae(ge=>ge.map(xe=>A.has(Number(xe.id))?{...xe,delivered_to_agent:1}:xe))}},onUnitsUpdated:g=>{Array.isArray(g==null?void 0:g.units)&&J(g.units)},onAuditCreated:g=>{g&&g.id&&P(g)},onPoliciesUpdated:()=>{at(g=>g+1)},onPolicyMachineSynced:()=>{at(g=>g+1)},onRemoteConfigUpdated:()=>{It(g=>g+1)},onRemoteSessionUpdated:()=>{It(g=>g+1)},onRemoteMachineUpdated:()=>{It(g=>g+1)},onNetworkDeviceUpdated:g=>{if(He(j=>j+1),(g==null?void 0:g.action)==="deleted"&&g.device_id){mt(j=>j.filter(A=>Number(A.id)!==Number(g.device_id)));return}g!=null&&g.device&&mt(j=>j.some(ge=>Number(ge.id)===Number(g.device.id))?j.map(ge=>Number(ge.id)===Number(g.device.id)?g.device:ge):[g.device,...j])},onNetworkDiscoveryCompleted:g=>{Zn({...g,nonce:Date.now()})},onNetworkAlert:g=>{He(j=>j+1),g!=null&&g.alert&&cn(j=>{const A=Number(g.alert.id);return j.some(xe=>Number(xe.id)===A)?j.map(xe=>Number(xe.id)===A?{...xe,...g.alert,status:g.action==="resolved"?"RESOLVED":g.alert.status}:xe):[g.action==="resolved"?{...g.alert,status:"RESOLVED"}:g.alert,...j]})},onNetworkProbeUpdated:()=>{He(g=>g+1)},onNetworkPrintUpdated:()=>{He(g=>g+1)},onEnergyUpdated:()=>{Ge(g=>g+1),ke.getEnergyOverview(p,{days:30}).then(g=>{if(g!=null&&g.by_unit){const j={};for(const A of g.by_unit)j[Number(A.unit_id)]=A;Dr(j)}}).catch(()=>{})},onPowerSchedulesUpdated:()=>{Ys(g=>g+1)},onHealthThresholdsUpdated:g=>{g&&Mo(g),ke.getUnits(p).then(j=>J(j.units||[])).catch(()=>{}),ke.getMachines(p).then(j=>R(j.machines||[])).catch(()=>{})},onHardwareChanged:g=>{so(A=>A+1);const j=Array.isArray(g==null?void 0:g.changes)?g.changes.map(A=>Number(A.id||0)).filter(A=>A>0):[];j.length>0&&Qs(A=>{const ge=Array.from(new Set([...j,...A.ids||[]])).slice(0,200);return{latestId:Math.max(Number(A.latestId||0),...j),ids:ge}}),Vr.current==="ADMIN_N2"&&g&&wr(g)}});return()=>{$e.current&&(clearTimeout($e.current),$e.current=null),S.close()}},[e.token,Mt]),y.useEffect(()=>{if(!e.token)return;Xe.current=0,Ne(e.token,Wr.current,tn.current,{forceHeavy:!0}).catch(()=>{});const p=setInterval(()=>{typeof document<"u"&&document.hidden||Ne(e.token,Wr.current,tn.current).catch(()=>{})},3e4);return()=>clearInterval(p)},[e.token,Ne]),y.useEffect(()=>{ee.length>0&&!ee.some(p=>p.id===Number(z))&&(Q(ee[0].id),de(null),x(null),je(null))},[ee,z]);const Ot=y.useMemo(()=>_.filter(p=>!Number(p.is_revoked)),[_]),lt=y.useMemo(()=>Ot.filter(p=>Number(p.unit_id)===Number(z)),[Ot,z]),_t=y.useMemo(()=>At.filter(p=>Number(p.unit_id)===Number(z)),[At,z]),ve=ee.find(p=>p.id===Number(z))||ee[0],Tn=y.useMemo(()=>Ni((ve==null?void 0:ve.sectors)||[]),[ve==null?void 0:ve.sectors]),Ho=Tn.length>1,fo=y.useRef(ve);fo.current=ve,y.useEffect(()=>{Ve(Tn.length>1?"ALL":Tn[0]||1)},[ve==null?void 0:ve.id,Tn.length]);const ir=y.useCallback(p=>{var j;if(!(p!=null&&p.sector_id))return;const S=((j=fo.current)==null?void 0:j.sectors)||[];if(Ni(S).length<=1)return;const g=S.find(A=>Number(A.id)===Number(p.sector_id));g&&Ve(Pr(g))},[]),it=lt.find(p=>p.id===Number(N))||lt[0]||null,gt=y.useMemo(()=>((ve==null?void 0:ve.sectors)||[]).find(p=>p.id===Number(V))||null,[ve,V]);y.useEffect(()=>{const p=it!=null&&it.id?Number(it.id):null;if(!e.token||!p){je(null),ae([]);return}je(g=>g!=null&&g.machine&&Number(g.machine.id)===p?g:(ae([]),{machine:it,telemetry:[],alerts:[],tasks:[]}));const S=++me.current;Promise.all([ke.getMachineDiagnostics(e.token,p),ke.getMachineMessages(e.token,p).catch(()=>({messages:[]}))]).then(([g,j])=>{me.current===S&&(je(g),ae(j.messages||[]))}).catch(()=>{})},[e.token,it==null?void 0:it.id]);const Vt=(dl=e.user)!=null&&dl.id?`rmm.seenAlertKeys.${e.user.id}`:"rmm.seenAlertKeys.anon",[Dn,qr]=y.useState([]);y.useEffect(()=>{try{const p=window.localStorage.getItem(Vt),S=p?JSON.parse(p):[];qr(Array.isArray(S)?S:[])}catch{qr([])}},[Vt]);const Bn=y.useMemo(()=>{const p=[];for(const S of Be)S.status!=="RESOLVED"&&p.push(`alert:${S.id||S.incident_key}`);for(const S of kt)S.status!=="RESOLVED"&&p.push(`net:${S.id}`);for(const S of _){const g=op(S,On);if(!g.isInactive24h)continue;Be.some(A=>Number(A.machine_id)===Number(S.id)&&A.metric_name==="INACTIVITY_24H"&&A.status!=="RESOLVED")||p.push(`inact:${S.id}:${g.mode||"IDLE"}`)}return p},[Be,kt,_,On]),Ss=y.useMemo(()=>new Set(Dn),[Dn]),yn=y.useMemo(()=>Bn.filter(p=>!Ss.has(p)).length,[Bn,Ss]),Xs=y.useCallback(()=>{Bn.length!==0&&qr(p=>{const S=new Set(p);let g=!1;for(const A of Bn)S.has(A)||(S.add(A),g=!0);if(!g)return p;const j=Array.from(S).slice(-400);try{window.localStorage.setItem(Vt,JSON.stringify(j))}catch{}return j})},[Bn,Vt]),Hn=y.useMemo(()=>_.reduce((p,S)=>p+Math.max(0,Number(S.pending_messages_count||0)),0),[_]),Kt=(Es=e.user)!=null&&Es.id?`rmm.seenHwChangeId.${e.user.id}`:"rmm.seenHwChangeId.anon",[bn,ho]=y.useState(null);y.useEffect(()=>{try{const p=window.localStorage.getItem(Kt);if(p===null)ho(null);else{const S=Number(p);ho(Number.isFinite(S)&&S>=0?S:0)}}catch{ho(0)}},[Kt]),y.useEffect(()=>{var S;if(bn!==null||!Y||Y.latestId===void 0||((S=e.user)==null?void 0:S.role)!=="ADMIN_N2")return;const p=Number(Y.latestId||0);if(!(p===0&&(Y.ids||[]).length===0)){ho(p);try{window.localStorage.setItem(Kt,String(p))}catch{}}},[bn,Y,Kt,(ul=e.user)==null?void 0:ul.role]);const mo=y.useMemo(()=>{var S;if(((S=e.user)==null?void 0:S.role)!=="ADMIN_N2"||bn===null)return 0;const p=Y.ids||[];return p.length===0?Number(Y.latestId||0)>bn?1:0:p.filter(g=>Number(g)>Number(bn)).length},[(Qi=e.user)==null?void 0:Qi.role,bn,Y]),td=y.useCallback((p=0)=>{var g;if(((g=e.user)==null?void 0:g.role)!=="ADMIN_N2")return;const S=Math.max(Number(bn||0),Number(p||0),Number(Y.latestId||0));if(!(bn!==null&&S<=bn)){ho(S);try{window.localStorage.setItem(Kt,String(S))}catch{}}},[(ei=e.user)==null?void 0:ei.role,bn,Y.latestId,Kt]);y.useEffect(()=>{document.title=Hn>0?`(${Hn}) Pulso RMM — Prefeitura do Ipojuca`:"Pulso RMM — Prefeitura do Ipojuca"},[Hn]);const go=vs,xt=y.useMemo(()=>Ub(lt,go),[lt,go]),xo=y.useMemo(()=>{let p=lt;if(Nt!=="ALL"&&(p=p.filter(g=>Hb(g,Nt,go))),!An.trim())return p;const S=An.toLowerCase();return p.filter(g=>String(g.hostname||"").toLowerCase().includes(S)||String(g.logged_user||"").toLowerCase().includes(S)||le(String(g.logged_user_display||"")).toLowerCase().includes(S)||String(g.ip_address||"").toLowerCase().includes(S)||String(g.sector_name||"").toLowerCase().includes(S))},[lt,Nt,go,An]),Js=ee.reduce((p,S)=>{var g,j,A,ge,xe;return{total:p.total+(((g=S.summary)==null?void 0:g.total)||0),NORMAL:p.NORMAL+(((j=S.summary)==null?void 0:j.NORMAL)||0),WARNING:p.WARNING+(((A=S.summary)==null?void 0:A.WARNING)||0),CRITICAL:p.CRITICAL+(((ge=S.summary)==null?void 0:ge.CRITICAL)||0),OFFLINE:p.OFFLINE+(((xe=S.summary)==null?void 0:xe.OFFLINE)||0)}},{total:0,NORMAL:0,WARNING:0,CRITICAL:0,OFFLINE:0});async function Oi(p){const S=await ke.dispatchAuthorizedTask(e.token,p);return await Ne(e.token,z,p.machineId),S}async function Ja(p,S){return(await ke.getApprovedPrinters(e.token,p,S)).printers||[]}async function Za(p){const S=await ke.refreshMachineTelemetryNow(e.token,p);return await Ne(e.token,z,p),S}async function el(p){const S=await ke.updateMachineAgent(e.token,p);return await Ne(e.token,z,p),S}async function Fi(){const p=await ke.updateAllAgents(e.token);return await Ne(e.token,z,N),p}async function tl(p,S){const g=await ke.sendMachineMessage(e.token,p,S);return await Ne(e.token,z,p),g}const nl=y.useCallback(async p=>{var g,j;if(!e.token||!p||((g=e.user)==null?void 0:g.role)!=="TECH_N1"&&((j=e.user)==null?void 0:j.role)!=="ADMIN_N2")return;const S=Number(p);R(A=>A.map(ge=>Number(ge.id)===S?{...ge,pending_messages_count:0}:ge)),je(A=>A!=null&&A.machine&&Number(A.machine.id)===S?{...A,machine:{...A.machine,pending_messages_count:0}}:A);try{await ke.ackMachineMessages(e.token,S),ke.getUnits(e.token).then(A=>J(A.units||[])).catch(()=>{})}catch{}},[e.token,(ti=e.user)==null?void 0:ti.role]);async function Di(p,{unitId:S,sectorId:g}){const j=await ke.updateMachineLocation(e.token,p,{unitId:S,sectorId:g}),A=U==="MAP"?Number(S):z;return U==="MAP"&&Q(Number(S)),await Ne(e.token,A,p),j}async function rl(p,S){const g=await ke.revokeMachine(e.token,p,S,S?"Revogado pelo painel Pulso RMM":"Reativado pelo painel Pulso RMM");return await Ne(e.token,z,N),g}const Kr=y.useCallback(()=>{Oo(!0);try{window.innerWidth<=1366&&Nr(!0)}catch{}},[]);y.useEffect(()=>{if(!qt)return;const p=S=>{S.key==="Escape"&&ht(!1)};return window.addEventListener("keydown",p),()=>window.removeEventListener("keydown",p)},[qt]);function Yr(p){if(!p)return;const S=ee.find(g=>Number(g.id)===Number(p.unit_id));if(p.unit_id&&Q(Number(p.unit_id)),S&&Ni(S.sectors||[]).length>1){const g=(S.sectors||[]).find(j=>Number(j.id)===Number(p.sector_id));g&&setTimeout(()=>Ve(Pr(g)),0)}x(Number(p.id)),de(null),Ye("FOCUS"),W("MAP"),Kr()}function Bi(p){p&&(Q(Number(p.id)),Gr(Ri(p)),x(null),de(null),bt("ALL"),je(null),Ye("ISO"),W("MAP"))}function ol({unit:p,unitId:S,status:g="ALL",tab:j="EQUIPMENT",ram:A="ALL",diskType:ge="ALL",os:xe="ALL",chassis:rn="ALL",version:Ft="ALL",search:Lt=""}={}){const kr=p!=null&&p.id?String(p.id):S?String(S):"ALL";Tt({unitId:kr,status:g||"ALL",tab:j||"EQUIPMENT",ram:A||"ALL",diskType:ge||"ALL",os:xe||"ALL",chassis:rn||"ALL",version:Ft||"ALL",search:Lt||"",nonce:Date.now()}),W("INVENTORY")}function nd(p,S){!p||!S||(Q(Number(p.id)),Gr(Ri(p)),x(Number(S.id)),we({machineId:Number(S.id),nonce:Date.now()}),W("MESSAGES"))}const rd=y.useCallback(p=>{p&&(x(p.id),ir(p),Kr(),yt.current!=="FIRST_PERSON"&&(de(null),Ye("FOCUS")))},[ir,Kr]),Hi=y.useCallback(p=>{p&&(x(p.id),ir(p),Kr(),yt.current!=="FIRST_PERSON"&&(de(null),Ye("FOCUS")),Pe({tab:"CHAT",nonce:Date.now()}))},[ir,Kr]),od=y.useCallback(p=>{var S;p&&(Ni(((S=fo.current)==null?void 0:S.sectors)||[]).length>1&&Ve(Pr(p)),de(Number(p.id)),Ye("SECTOR"))},[]),Zs=y.useCallback(p=>{var S;p!=null&&p.id&&(de(Number(p.id)),Ni(((S=fo.current)==null?void 0:S.sectors)||[]).length>1&&Ve(Pr(p))),Sn(g=>g+1),Ye("FIRST_PERSON")},[]),js=y.useCallback(()=>{de(null),Ye("ISO")},[]),yo=y.useMemo(()=>Pt&&_.find(p=>Number(p.id)===Number(Pt))||null,[_,Pt]);y.useEffect(()=>{U!=="INVENTORY"&&(Qn(null),Xn(null),Jn([]))},[U]);const Uo=y.useCallback(async p=>{if(!e.token||!p||Number(p)!==Number(Pt))return;const S=++Fr.current;try{const[g,j]=await Promise.all([ke.getMachineDiagnostics(e.token,Number(p)),ke.getMachineMessages(e.token,Number(p)).catch(()=>({messages:[]}))]);if(Fr.current!==S)return;Xn(g),Jn(j.messages||[])}catch{}},[e.token,Pt]);y.useEffect(()=>{if(!e.token||!Pt||U!=="INVENTORY")return;const p=Number(Pt),S=_.find(j=>Number(j.id)===p)||null;if(!S)return;Xn(j=>j!=null&&j.machine&&Number(j.machine.id)===p?j:(Jn([]),{machine:S,telemetry:[],alerts:[],tasks:[]}));const g=++Fr.current;Promise.all([ke.getMachineDiagnostics(e.token,p),ke.getMachineMessages(e.token,p).catch(()=>({messages:[]}))]).then(([j,A])=>{Fr.current===g&&(Xn(j),Jn(A.messages||[]))}).catch(()=>{})},[e.token,Pt,U]),y.useEffect(()=>{yo&&Xn(p=>!(p!=null&&p.machine)||Number(p.machine.id)!==Number(yo.id)?p:{...p,machine:{...p.machine,...yo}})},[yo]),y.useEffect(()=>{U==="INVENTORY"&&Pt&&Uo(Pt)},[Wt,De,K,rr]);const Ns=U==="MAP"&&!!it&&zo,ks=y.useCallback(()=>{Oo(!1),x(null),yt.current!=="FIRST_PERSON"&&(de(null),Ye("ISO"))},[]),sd=y.useCallback(()=>{yt.current!=="FREE"&&yt.current!=="FIRST_PERSON"&&Ye("FREE")},[]);y.useEffect(()=>{const p=S=>{var g,j;if((S.ctrlKey||S.metaKey)&&S.key.toLowerCase()==="k"){if(!e.token)return;S.preventDefault(),f(!1),v(A=>!A);return}if(S.key==="Escape"){if(m)S.preventDefault(),v(!1);else if(u)f(!1);else if(U==="INVENTORY"&&Pt){const A=(((g=document.activeElement)==null?void 0:g.tagName)||"").toUpperCase();A!=="INPUT"&&A!=="TEXTAREA"&&A!=="SELECT"&&(S.preventDefault(),Qn(null))}else if(Ns&&yt.current!=="FIRST_PERSON"&&!(nn!=null&&nn.isOpen)){const A=(((j=document.activeElement)==null?void 0:j.tagName)||"").toUpperCase();A!=="INPUT"&&A!=="TEXTAREA"&&A!=="SELECT"&&(S.preventDefault(),ks())}}};return window.addEventListener("keydown",p),()=>window.removeEventListener("keydown",p)},[e.token,m,u,U,Pt,Ns,nn==null?void 0:nn.isOpen,ks]),y.useEffect(()=>{if(!m)return;D(0);const p=requestAnimationFrame(()=>{var S;return(S=ye.current)==null?void 0:S.focus()});return()=>cancelAnimationFrame(p)},[m]),y.useEffect(()=>{if(!u)return;const p=S=>{X.current&&!X.current.contains(S.target)&&f(!1)};return document.addEventListener("mousedown",p),()=>document.removeEventListener("mousedown",p)},[u]);const ar=y.useMemo(()=>{if(!m)return[];const p=w.trim().toLowerCase(),S=(_||[]).filter(j=>!Number(j.is_revoked)).filter(j=>p?[j.hostname,j.logged_user,j.logged_user_display,j.ip_address,j.mac_address,j.serial_number,j.unit_name,j.sector_name].map(A=>le(String(A||"")).toLowerCase()).join(" ").includes(p):!0).slice(0,8).map(j=>({kind:"MACHINE",key:`m-${j.id}`,title:j.hostname,subtitle:[j.logged_user?j.logged_user:null,le(j.unit_name||""),le(j.sector_name||"")].filter(Boolean).join(" · "),right:j.ip_address||"—",dot:j.health_status==="CRITICAL"?"#C81E1E":j.health_status==="WARNING"?"#B45309":j.health_status==="OFFLINE"?"#94A3B8":"#2D6A4F",machine:j})),g=(At||[]).filter(j=>p?[j.name,j.ip_address,j.hostname,j.model,j.vendor,j.unit_name].map(A=>le(String(A||"")).toLowerCase()).join(" ").includes(p):!1).slice(0,4).map(j=>({kind:"NETDEV",key:`n-${j.id}`,title:j.name,subtitle:[j.device_type==="PRINTER"?"Impressora":"Ativo de Rede",le(j.unit_name||"")].filter(Boolean).join(" · "),right:j.ip_address||j.hostname||"—",dot:j.health_status==="OFFLINE"?"#C81E1E":j.health_status==="WARNING"?"#B45309":"#2D6A4F",device:j}));return[...S,...g].slice(0,12)},[m,w,_,At]);function sl(p){if(p){if(v(!1),G(""),p.kind==="MACHINE"&&p.machine)Yr(p.machine);else if(p.kind==="NETDEV"&&p.device){const S=ee.find(g=>Number(g.id)===Number(p.device.unit_id));S&&Bi(S),Sr(p.device.id)}}}y.useEffect(()=>{if(U!=="MAP"||Qe!=="FIRST_PERSON")return;const p=S=>{var j;if(S.key!=="Escape")return;const g=(((j=document.activeElement)==null?void 0:j.tagName)||"").toUpperCase();g==="INPUT"||g==="TEXTAREA"||g==="SELECT"||nn.open||m||(S.preventDefault(),js())};return window.addEventListener("keydown",p),()=>window.removeEventListener("keydown",p)},[U,Qe,nn.open,m,js]);async function Ui(p,{permanent:S=!1}={}){await ke.deleteMachine(e.token,p,{permanent:S});const g=Number(tn.current)===Number(p);g&&(x(null),Oo(!1),je(null)),await Ne(e.token,z,g?null:N)}async function Wi(p){var j;const S=await ke.createUnit(e.token,p);Array.isArray(S.units)&&J(S.units);const g=((j=S.unit)==null?void 0:j.id)||z;if(S.unit&&et!=="ALL"){const A=Ri(S.unit);A!==et&&Gr(A)}return Q(g),x(null),de(null),je(null),Ye("ISO"),await Ne(e.token,g,null),S}async function _s(p,S){const g=await ke.updateUnit(e.token,p,S);return Array.isArray(g.units)&&J(g.units),await Ne(e.token,z,N),g}const[il,Vi]=y.useState(!1),Gi=y.useMemo(()=>{const p=(ve==null?void 0:ve.sectors)||[];if(p.length<2)return{hasWarning:!1,reason:""};const S=Ni(p);for(const g of S){const j=p.filter(ge=>Pr(ge)===g),A=Kg(j,g);if(A.hasLayoutWarning)return{hasWarning:!0,reason:A.layoutWarningReason||"Planta com salas empilhadas ou desbalanceadas."}}return{hasWarning:!1,reason:""}},[ve]);async function al(p){const S=await ke.applyCorporateTemplate(e.token,p);return Array.isArray(S.units)&&J(S.units),Ve("ALL"),de(null),Ye("ISO"),await Ne(e.token,Number(p),null),S}async function qi(p,S=null){Vi(!0);try{const g=await ke.reorganizeUnitLayout(e.token,p,{floorLevel:S});return Array.isArray(g.units)&&J(g.units),de(null),Qe==="FIRST_PERSON"&&Ye("ISO"),await Ne(e.token,Number(p),N),g}finally{Vi(!1)}}async function ll(p,S){var ge;const g=await ke.deleteUnit(e.token,p,S),j=Array.isArray(g.units)?g.units:[];J(j);const A=g.target_unit_id||((ge=j[0])==null?void 0:ge.id)||1;return Q(A),x(null),de(null),je(null),Ye("ISO"),await Ne(e.token,A,null),g}async function Wo(p,S){var j;const g=await ke.createSector(e.token,p,S);return Array.isArray(g.units)&&J(g.units),(j=g.sector)!=null&&j.id&&(de(g.sector.id),Ye("SECTOR")),await Ne(e.token,z,N),g}async function id(p,S){const g=await ke.updateSector(e.token,p,S);return Array.isArray(g.units)&&J(g.units),await Ne(e.token,z,N),g}async function ad(p,S){const g=await ke.deleteSector(e.token,p,S);return Array.isArray(g.units)&&J(g.units),Number(V)===Number(p)&&(de(null),Ye("ISO")),await Ne(e.token,z,N),g}return e.checking?r.jsxs($c,{theme:ce,children:[r.jsx(Rc,{}),r.jsx(Np,{children:"Validando sessão Pulso RMM..."})]}):!e.token||!e.user?r.jsxs($c,{theme:ce,children:[r.jsx(Rc,{}),r.jsx(Lb,{onAuthenticated:k,sessionNotice:i})]}):r.jsxs($c,{theme:ce,children:[r.jsx(Rc,{}),U==="MAP"&&r.jsx(y.Suspense,{fallback:r.jsx(Np,{children:"Carregando Gêmeo Digital 3D..."}),children:r.jsx(Dv,{activeUnit:ve,machines:lt,networkDevices:_t,selectedMachine:it,selectedNetworkDeviceId:co,selectedSector:gt,activeFloor:Ze,activeFilter:Nt,nowTimestamp:go,cameraMode:Qe,fpEntryNonce:Zt,qualityMode:jt,labelMode:rt,sceneLayers:po,onUserOrbit:sd,onSelectMachine:rd,onSelectNetworkDevice:p=>Sr((p==null?void 0:p.id)||null),onOpenMachineChat:Hi,onSelectSector:od,onEnterSector:Zs,onExitToOverview:js})}),r.jsxs(Kv,{children:[r.jsxs(Yv,{children:[r.jsxs(Gm,{children:[r.jsx(Hc,{size:26}),r.jsxs("div",{className:"brand-copy","data-compact-map":U==="MAP"?"true":"false",children:[r.jsxs("span",{className:"brand-title-row",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx(vc,{className:"brand-dot-inline",$color:vt?ce.colors.status.NORMAL:ce.colors.status.WARNING,title:vt?"Conexão em tempo real ativa (WebSocket)":"Reconectando ao servidor em tempo real...","aria-label":vt?"Tempo real ativo":"Reconectando"})]}),r.jsxs("span",{className:"brand-status",title:vt?"Eventos e telemetria sendo atualizados ao vivo":"Tentando restabelecer conexão ao vivo",children:[r.jsx(vc,{$color:vt?ce.colors.status.NORMAL:ce.colors.status.WARNING}),r.jsx("span",{children:vt?"Tempo real ativo":"Reconectando"})]})]})]}),r.jsx(Io,{"aria-hidden":"true"}),r.jsxs(Qv,{"aria-label":"Módulos do Pulso RMM",children:[r.jsxs(Bs,{type:"button",$active:U==="ANALYTICS","aria-current":U==="ANALYTICS"?"page":void 0,onClick:()=>W("ANALYTICS"),"data-testid":"nav-analytics-tab",children:[r.jsx(Du,{size:13}),r.jsx("span",{children:"Dashboard"})]}),r.jsxs(Bs,{type:"button",$active:U==="NETWORK","aria-current":U==="NETWORK"?"page":void 0,onClick:()=>W("NETWORK"),children:[r.jsx(Qa,{size:13}),r.jsx("span",{children:"Rede"})]}),r.jsxs(Bs,{type:"button",$active:U==="MAP","aria-current":U==="MAP"?"page":void 0,onClick:()=>W("MAP"),children:[r.jsx(Lu,{size:13}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(Bs,{type:"button",$active:U==="MESSAGES","aria-current":U==="MESSAGES"?"page":void 0,onClick:()=>W("MESSAGES"),"data-testid":"nav-messages-tab",children:[r.jsx(Us,{size:13}),r.jsx("span",{children:"Mensagens"}),Hn>0&&r.jsx("span",{className:"m-badge msg","data-testid":"nav-messages-badge",children:Hn})]}),r.jsxs(Bs,{type:"button",$active:U==="INVENTORY","aria-current":U==="INVENTORY"?"page":void 0,onClick:()=>W("INVENTORY"),children:[r.jsx(zu,{size:13}),r.jsx("span",{children:"Inventário"}),((Xi=e.user)==null?void 0:Xi.role)==="ADMIN_N2"&&mo>0&&r.jsx("span",{className:"m-badge","data-testid":"nav-inventory-badge",children:mo})]}),r.jsxs(Bs,{type:"button",$active:U==="MONITORING","aria-current":U==="MONITORING"?"page":void 0,onClick:()=>W("MONITORING"),"data-testid":"nav-monitoring-tab",children:[r.jsx(cm,{size:13}),r.jsx("span",{children:"Monitoramento"}),yn>0&&r.jsx("span",{className:"m-badge","data-testid":"nav-monitoring-badge",children:yn})]}),r.jsxs(Bs,{type:"button",$active:U==="SETTINGS","aria-current":U==="SETTINGS"?"page":void 0,onClick:()=>W("SETTINGS"),children:[r.jsx(Ou,{size:13}),r.jsx("span",{children:"Configurações"})]})]}),U==="MAP"?r.jsxs(r.Fragment,{children:[r.jsx(Io,{"aria-hidden":"true"}),r.jsxs(Zv,{"aria-label":"Unidades de Saúde",children:[r.jsx(Nv,{units:ee,selectedUnitId:z,neighborhoodFilter:et,onNeighborhoodFilterChange:Gr,onSelectUnit:p=>{Q(p),x(null),de(null),bt("ALL"),je(null),Ye("ISO")}}),H&&r.jsxs(ew,{children:[r.jsx(Zu,{type:"button",$accent:!0,$iconOnly:!0,onClick:()=>re("CREATE_UNIT"),title:"Cadastrar nova Unidade de Saúde","aria-label":"Cadastrar nova Unidade de Saúde",children:r.jsx(Mu,{size:14})}),ve&&r.jsx(Zu,{type:"button",$iconOnly:!0,onClick:()=>re("EDIT_UNIT"),title:"Editar ou excluir unidade selecionada","aria-label":"Editar unidade selecionada",children:r.jsx(Lc,{size:14})})]})]})]}):r.jsx("div",{style:{flex:1}}),r.jsxs(tw,{children:[r.jsxs(cw,{type:"button","data-global-search-trigger":"true",onClick:()=>{f(!1),v(!0)},title:"Buscar estação, usuário, IP, MAC ou impressora (Ctrl+K)","aria-label":"Buscar equipamento (Ctrl+K)",children:[r.jsx(Va,{size:13}),r.jsx("span",{className:"hide-compact",children:"Buscar..."}),r.jsx("kbd",{children:"Ctrl K"})]}),r.jsx(Io,{"aria-hidden":"true"}),r.jsxs(iw,{ref:X,children:[r.jsxs(aw,{type:"button",$open:u,"aria-haspopup":"menu","aria-expanded":u,"data-user-menu-trigger":"true",title:`${e.user.name} (${e.user.email})`,onClick:()=>f(p=>!p),children:[r.jsx("span",{className:"u-avatar",children:Vm(e.user.name)}),r.jsxs("div",{className:"u-meta",children:[r.jsx("span",{className:"u-name",children:Oc(e.user.name)}),r.jsx("span",{className:"u-role",children:Ju[e.user.role]||e.user.role})]}),r.jsx("span",{className:"u-caret",children:r.jsx(Da,{size:13})})]}),u&&r.jsxs(lw,{role:"menu","aria-label":"Menu da conta",children:[r.jsxs("div",{className:"ud-head",children:[r.jsx("span",{className:"ud-name",children:Oc(e.user.name)}),r.jsx("span",{className:"ud-email",children:e.user.email}),r.jsx("span",{className:"ud-role",children:Ju[e.user.role]||e.user.role})]}),r.jsxs(wc,{type:"button",role:"menuitem",onClick:()=>{f(!1),In("ACCOUNT"),W("SETTINGS")},children:[r.jsx(Ou,{size:14}),r.jsx("span",{children:"Minha conta e senha"})]}),((Ji=e.user)==null?void 0:Ji.role)!=="DEMO"&&r.jsxs(wc,{type:"button",role:"menuitem",onClick:()=>{f(!1),Nn()},children:[r.jsx(am,{size:14}),r.jsx("span",{children:"Baixar instalador (.exe)"})]}),((Zi=e.user)==null?void 0:Zi.role)==="ADMIN_N2"&&r.jsxs(wc,{type:"button",role:"menuitem",onClick:()=>{f(!1),In("AGENTS"),W("SETTINGS")},children:[r.jsx(wp,{size:14}),r.jsx("span",{children:"Atualizar agentes (OTA)"})]}),r.jsx("div",{className:"ud-sep"}),r.jsxs(wc,{type:"button",role:"menuitem",$danger:!0,onClick:()=>{f(!1),un("")},children:[r.jsx(lm,{size:14}),r.jsx("span",{children:"Sair da conta"})]})]})]})]}),r.jsxs(nw,{type:"button","data-mobile-menu-btn":"true",$dotColor:yn>0?"#C81E1E":"#0F766E",onClick:()=>ht(!0),"aria-label":"Abrir menu de navegação","aria-expanded":qt,children:[r.jsx(um,{size:19}),(yn>0||Hn>0)&&r.jsx("span",{className:"menu-dot","aria-hidden":"true"})]})]}),U==="MAP"?r.jsxs(fw,{children:[r.jsxs(hw,{children:[r.jsx(bw,{children:Ns?r.jsxs(qm,{"data-map-focus-bar":"true",style:{maxWidth:"100%"},children:[r.jsxs(mn,{type:"button",$active:!0,"data-map-focus-exit":"true",onClick:ks,title:"Sair do modo foco e voltar à visão geral da unidade (Esc)",children:[r.jsx(Uc,{size:14}),r.jsx("span",{children:"Voltar à visão geral"})]}),r.jsx(Io,{"aria-hidden":"true"}),r.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:7,padding:"0 8px",fontSize:"0.76rem",minWidth:0},children:[r.jsx(vc,{$color:ce.colors.status[it.health_status]||ce.colors.status.NORMAL}),r.jsx("span",{style:{fontFamily:ce.fonts.mono,fontWeight:700,color:ce.colors.textPrimary,whiteSpace:"nowrap"},children:le(it.hostname)}),it.logged_user&&it.health_status!=="OFFLINE"&&r.jsxs("span",{style:{color:ce.colors.brandPrimary,fontWeight:600,whiteSpace:"nowrap"},children:["· ",it.logged_user]}),r.jsxs("span",{style:{color:ce.colors.textSecondary,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:280},children:[le(it.sector_name||it.sector_code||"Sem setor"),ve!=null&&ve.name?` · ${le(ve.name)}`:""]})]}),r.jsx(Io,{"aria-hidden":"true"}),r.jsx(mn,{type:"button",$active:Qe==="FOCUS",onClick:()=>Ye("FOCUS"),title:"Centralizar câmera no computador selecionado",children:"Foco"}),r.jsxs(mn,{type:"button",$active:Qe==="FIRST_PERSON","data-toolbar-action":"toggle-fp",onClick:()=>{if(Qe==="FIRST_PERSON")js();else{const p=((ve==null?void 0:ve.sectors)||[]).find(S=>Number(S.id)===Number(it==null?void 0:it.sector_id))||gt||((ve==null?void 0:ve.sectors)||[])[0]||null;Zs(p)}},title:Qe==="FIRST_PERSON"?"Sair da 1ª pessoa e voltar à visão geral (Esc)":"Entrar na sala desta estação em 1ª pessoa",children:[r.jsx(Fu,{size:13}),r.jsx("span",{children:"1ª Pessoa"})]})]}):r.jsxs(r.Fragment,{children:[r.jsx(qm,{children:jr?r.jsxs(r.Fragment,{children:[r.jsx("span",{style:{fontFamily:ce.fonts.mono,fontSize:"0.72rem",fontWeight:600,color:ce.colors.textSecondary,padding:"0 8px"},children:`3D · ${Qe}`}),r.jsxs(mn,{type:"button",onClick:()=>uo(!1),title:"Expandir controles de visualização","aria-expanded":"false",children:[r.jsx(Da,{size:14}),r.jsx("span",{children:"Visualização"})]})]}):r.jsxs(r.Fragment,{children:[r.jsx(mn,{type:"button",$active:Qe==="ISO",onClick:()=>{de(null),Ye("ISO")},title:"Visão geral isométrica da unidade",children:"Geral"}),r.jsx(mn,{type:"button",$active:Qe==="TOP",onClick:()=>Ye("TOP"),title:"Vista superior em planta baixa",children:"Planta"}),r.jsxs(mn,{type:"button",$active:Qe==="FIRST_PERSON","data-toolbar-action":"toggle-fp",onClick:()=>{if(Qe==="FIRST_PERSON")js();else{const p=gt||((ve==null?void 0:ve.sectors)||[]).find(S=>Number(S.id)===Number(it==null?void 0:it.sector_id))||((ve==null?void 0:ve.sectors)||[])[0]||null;Zs(p)}},title:Qe==="FIRST_PERSON"?"Sair da 1ª pessoa e voltar à visão geral (Esc)":"Entrar na sala selecionada e navegar em 1ª pessoa",children:[r.jsx(Fu,{size:13}),r.jsx("span",{children:Qe==="FIRST_PERSON"?"1ª Pessoa":"Entrar"})]}),r.jsx(mn,{type:"button",$active:Qe==="FOCUS",onClick:()=>Ye("FOCUS"),title:"Aproximar no computador selecionado",children:"Foco"}),r.jsx(mn,{type:"button",$active:Qe==="ORBIT",onClick:()=>Ye(p=>p==="ORBIT"?"ISO":"ORBIT"),title:"Giro orbital suave ao redor da unidade",children:"360°"}),Ho&&r.jsxs(r.Fragment,{children:[r.jsx(Io,{"aria-hidden":"true"}),r.jsxs(mn,{type:"button","data-floor-btn":"ALL",$active:Ze==="ALL",onClick:()=>{Ve("ALL"),de(null),(Qe==="FIRST_PERSON"||Qe==="SECTOR")&&Ye("ISO")},title:"Exibir prédio completo com todos os pavimentos",children:["Prédio (",Tn.length,")"]}),Tn.map(p=>r.jsxs(mn,{type:"button","data-floor-btn":String(p),$active:Number(Ze)===p,onClick:()=>{Ve(p),de(null),(Qe==="FIRST_PERSON"||Qe==="SECTOR")&&Ye("ISO")},title:`Exibir ${p}º andar em corte aberto`,children:[p,"º Andar"]},`fl-btn-${p}`))]}),r.jsx(Io,{"aria-hidden":"true"}),r.jsxs(mn,{type:"button",$active:po.furniture,onClick:()=>Ke("furniture"),title:"Alternar mobiliário 3D",children:[r.jsx(lb,{size:13}),r.jsx("span",{children:"Mobiliário"})]}),r.jsxs(mn,{type:"button",$active:po.labels,onClick:()=>Ke("labels"),title:"Alternar rótulos das estações",children:[r.jsx(cb,{size:13}),r.jsx("span",{children:"Rótulos"})]}),r.jsx(mn,{type:"button","data-map-label-mode":"HOST",$active:rt==="HOST",onClick:()=>nt("HOST"),title:"Exibir hostname nas etiquetas 3D (ex.: DESKTOP-LMJ6I0N)",children:r.jsx("span",{children:"PC"})}),r.jsx(mn,{type:"button","data-map-label-mode":"USER",$active:rt==="USER",onClick:()=>nt("USER"),title:"Exibir login do usuário conectado nas etiquetas 3D (ex.: vitor.franca)",children:r.jsx("span",{children:"Usuário"})}),r.jsxs(mn,{type:"button","data-quality-toggle":"true",$active:jt==="HIGH",onClick:()=>{gn(p=>{const S=p==="HIGH"?"BALANCED":p==="BALANCED"?"FAST":"HIGH";try{window.localStorage.setItem("rmm.twinQuality",S)}catch{}return S})},title:"Alternar perfil gráfico: Realista (sombras 2K assadas) → Equilibrado (1K) → Fluido (máximo FPS para GPUs integradas)",children:[r.jsx(Hg,{size:13}),r.jsx("span",{children:jt==="HIGH"?"Realista":jt==="BALANCED"?"Equilibrado":"Fluido"})]}),((pl=e.user)==null?void 0:pl.role)==="ADMIN_N2"&&ve&&Gi.hasWarning&&r.jsxs(r.Fragment,{children:[r.jsx(Io,{"aria-hidden":"true"}),r.jsxs(mn,{type:"button","data-reorganize-layout":"true",disabled:il,onClick:()=>qi(ve.id),title:`${Gi.reason} Clique para balancear corredores sem perder nenhum computador.`,style:{color:"#B45309",background:"rgba(180, 83, 9, 0.10)"},children:[r.jsx(fs,{size:13}),r.jsx("span",{children:il?"Organizando...":"Organizar corredores"})]})]}),r.jsx(Io,{"aria-hidden":"true"}),r.jsx(mn,{type:"button",onClick:()=>uo(!0),title:"Recolher barra de visualização","aria-label":"Recolher barra de visualização","aria-expanded":"true",children:r.jsx(Da,{size:14,style:{transform:"rotate(180deg)"}})})]})}),(!jr||Nt!=="ALL")&&r.jsxs(vw,{role:"toolbar","aria-label":"Filtros operacionais do mapa",children:[Ob.filter(p=>p.id!=="IDLE"||xt.supportsIdleCount>0||xt.idle>0).map(p=>{const S={ALL:xt.total,ONLINE:xt.online,WARNING:xt.warning,CRITICAL:xt.critical,OFFLINE:xt.offline,OFFLINE_24H:xt.offline24h,IDLE:xt.idle,MESSAGES:xt.withMessages},g={ALL:{dot:ce.colors.textSecondary,tone:ce.colors.textPrimary,bg:"rgba(30, 36, 32, 0.08)"},ONLINE:{dot:Ht.NORMAL.accent,tone:Ht.NORMAL.text,bg:Ht.NORMAL.pillBg},WARNING:{dot:Ht.WARNING.accent,tone:Ht.WARNING.text,bg:Ht.WARNING.pillBg},CRITICAL:{dot:Ht.CRITICAL.accent,tone:Ht.CRITICAL.text,bg:Ht.CRITICAL.pillBg},OFFLINE:{dot:Ht.OFFLINE.accent,tone:Ht.OFFLINE.text,bg:Ht.OFFLINE.pillBg},OFFLINE_24H:{dot:Ht.OFFLINE_24H.accent,tone:Ht.OFFLINE_24H.text,bg:Ht.OFFLINE_24H.pillBg},IDLE:{dot:"#475569",tone:"#334155",bg:"rgba(71, 85, 105, 0.12)"},MESSAGES:{dot:Ba,tone:Ba,bg:"rgba(15, 118, 110, 0.12)"}},j=g[p.id]||g.ALL,A=S[p.id]??0,ge=Nt===p.id;return r.jsxs(ww,{type:"button","data-map-filter":p.id,$active:ge,$zero:A===0&&p.id!=="ALL",$dot:j.dot,$tone:j.tone,$activeBg:j.bg,"aria-pressed":ge,onClick:()=>bt(xe=>xe===p.id&&p.id!=="ALL"?"ALL":p.id),children:[p.id==="MESSAGES"?r.jsx(Us,{size:11}):p.id==="OFFLINE_24H"?r.jsx(hs,{size:11}):p.id==="IDLE"?r.jsx(dm,{size:11}):p.id==="CRITICAL"?r.jsx(hb,{size:11}):r.jsx("span",{className:"f-dot"}),r.jsx("span",{children:p.label}),r.jsx("span",{className:"f-cnt",children:A})]},p.id)}),Nt!=="ALL"&&r.jsxs(rp,{type:"button",onClick:()=>bt("ALL"),title:"Limpar filtro e voltar à visão geral",children:[r.jsx(im,{size:11}),r.jsx("span",{children:"Limpar"})]})]})]})}),r.jsxs(jw,{children:[!Ns&&(()=>{const S=[...lt.map(j=>({machine:j,info:op(j,On)})).filter(({info:j})=>j.isInactive24h).filter(({machine:j})=>!Be.some(A=>Number(A.machine_id)===Number(j.id)&&A.metric_name==="INACTIVITY_24H"&&A.status!=="RESOLVED")).map(({machine:j,info:A})=>({id:`live-inact-${j.id}`,machine_id:j.id,hostname:j.hostname,unit_name:j.unit_name||(ve==null?void 0:ve.name)||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"Inativo >24h",message:A.mode==="OFFLINE"?`Sem comunicação há ${ki(A.seconds)} (>24h).`:`Ligado sem interação há ${ki(A.seconds)} (>24h).`})),...Be],g=S.filter(j=>j.status!=="RESOLVED").length;return Ur?r.jsxs(Nw,{type:"button",onClick:()=>Nr(!1),title:"Expandir painel lateral de rede, setores e alertas","aria-expanded":"false",children:[r.jsx(db,{size:15}),r.jsx("span",{children:"Painel"}),g>0&&r.jsx("span",{className:"alert-pill",children:g})]}):r.jsxs(kw,{"data-twin-chrome":"left-rail","aria-label":"Resumo da rede, setores e alertas",children:[r.jsxs(tp,{children:[r.jsxs(np,{children:[r.jsx("span",{className:"sec-title",children:"Resumo da unidade"}),r.jsxs("div",{className:"sec-actions",children:[r.jsxs("span",{className:"sec-meta",title:`Total global: ${Js.total} PCs`,children:[xt.total," PCs"]}),r.jsx(jc,{type:"button",onClick:()=>Nr(!0),title:"Recolher painel lateral","aria-label":"Recolher painel lateral",children:r.jsx(Uc,{size:14})})]})]}),r.jsxs(_w,{children:[r.jsxs(Sc,{$color:ce.colors.status.NORMAL,children:[r.jsx("span",{className:"num",children:xt.online}),r.jsx("span",{className:"lbl",children:"Online"})]}),r.jsxs(Sc,{$color:ce.colors.status.WARNING,children:[r.jsx("span",{className:"num",children:xt.warning}),r.jsx("span",{className:"lbl",children:"Atenção"})]}),r.jsxs(Sc,{$color:ce.colors.status.CRITICAL,children:[r.jsx("span",{className:"num",children:xt.critical}),r.jsx("span",{className:"lbl",children:"Crítico"})]}),r.jsxs(Sc,{$color:ce.colors.status.OFFLINE,children:[r.jsx("span",{className:"num",children:xt.offline}),r.jsx("span",{className:"lbl",children:"Offline"})]})]}),(xt.offline24h>0||xt.totalPendingMessages>0||xt.idle>0)&&r.jsxs(Sw,{children:[xt.offline24h>0&&r.jsxs(ep,{type:"button",$color:"#9A3412",$bg:"#FFF7ED",$border:"rgba(234, 88, 12, 0.42)",onClick:()=>bt(j=>j==="OFFLINE_24H"?"ALL":"OFFLINE_24H"),title:"Filtrar máquinas offline há mais de 24 horas",children:[r.jsx(hs,{size:11}),r.jsxs("span",{children:["Offline >24h: ",r.jsx("strong",{children:xt.offline24h})]})]}),xt.totalPendingMessages>0&&r.jsxs(ep,{type:"button",$color:Ba,$bg:"#F0FDFA",$border:"rgba(15, 118, 110, 0.38)",onClick:()=>bt(j=>j==="MESSAGES"?"ALL":"MESSAGES"),title:"Filtrar máquinas com mensagens pendentes de usuários",children:[r.jsx(Us,{size:11}),r.jsxs("span",{children:["Mensagens: ",r.jsx("strong",{children:xt.totalPendingMessages})]})]}),xt.idle>0&&r.jsxs(ep,{type:"button",$color:"#475569",$bg:"#F8FAFC",$border:"rgba(100, 116, 139, 0.32)",onClick:()=>bt(j=>j==="IDLE"?"ALL":"IDLE"),title:"Filtrar máquinas online e ociosas",children:[r.jsx(dm,{size:11}),r.jsxs("span",{children:["Ociosos: ",r.jsx("strong",{children:xt.idle})]})]})]})]}),r.jsxs(tp,{children:[r.jsxs(np,{children:[r.jsxs("span",{className:"sec-title",children:["Setores",r.jsxs("span",{className:"sec-meta",children:["(",((ve==null?void 0:ve.sectors)||[]).length,")"]})]}),r.jsxs("div",{className:"sec-actions",children:[V&&r.jsxs(rp,{type:"button",onClick:()=>{de(null),Ye("ISO")},title:"Voltar para a visão geral da maquete",children:[r.jsx(im,{size:12}),r.jsx("span",{children:"Geral"})]}),H&&ve&&r.jsxs(rp,{type:"button",onClick:()=>re("CREATE_SECTOR"),title:"Criar novo setor nesta unidade",children:[r.jsx(Mu,{size:12}),r.jsx("span",{children:"Setor"})]})]})]}),((ve==null?void 0:ve.sectors)||[]).length===0?r.jsxs(Km,{children:["Nenhum setor cadastrado."," ",H&&'Use "+ Setor" para adicionar uma sala.']}):r.jsx(Ew,{children:(Ho?Tn:[null]).map(j=>{const ge=[...j===null?(ve==null?void 0:ve.sectors)||[]:((ve==null?void 0:ve.sectors)||[]).filter(xe=>Pr(xe)===j)].sort((xe,rn)=>le(xe.name||"").localeCompare(le(rn.name||""),"pt-BR",{numeric:!0,sensitivity:"base"}));return r.jsxs(ln.Fragment,{children:[j!==null&&r.jsxs("button",{type:"button",onClick:()=>{Ve(j),de(null),Ye("ISO")},style:{border:"none",background:Number(Ze)===j?"rgba(45, 106, 79, 0.08)":"transparent",color:Number(Ze)===j?ce.colors.brandPrimary:ce.colors.textMuted,fontSize:"0.67rem",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em",padding:"4px 6px",marginTop:j>1?6:0,borderRadius:5,display:"flex",justifyContent:"space-between",width:"100%",cursor:"pointer"},children:[r.jsx("span",{children:j===1?"1º Andar (Térreo)":`${j}º Andar`}),r.jsxs("span",{children:[ge.length," salas"]})]}),ge.map(xe=>{const rn=lt.filter(Lt=>Number(Lt.sector_id)===Number(xe.id)),Ft=V===xe.id;return r.jsxs(Cw,{$selected:Ft,onClick:()=>{Ft?(de(null),Ye("ISO")):(Ho&&Ve(Pr(xe)),de(xe.id),Ye("SECTOR"))},title:`Filtrar e aproximar no setor ${le(xe.name)}`,children:[r.jsxs("div",{className:"s-info",children:[r.jsx("div",{className:"s-name",children:le(xe.name)}),r.jsx("div",{className:"s-code",children:xe.code})]}),r.jsxs("div",{className:"s-right",children:[r.jsx("span",{className:"s-count",children:rn.length}),r.jsxs("div",{className:"s-controls",children:[r.jsx(jc,{type:"button",title:`Entrar em ${le(xe.name)} (1ª pessoa)`,"aria-label":`Entrar em ${le(xe.name)} em primeira pessoa`,onClick:Lt=>{Lt.stopPropagation(),Zs(xe)},children:r.jsx(Fu,{size:13})}),H&&r.jsxs(r.Fragment,{children:[r.jsx(jc,{type:"button",title:`Editar setor ${le(xe.name)}`,"aria-label":`Editar setor ${le(xe.name)}`,onClick:Lt=>{Lt.stopPropagation(),re("EDIT_SECTOR",xe)},children:r.jsx(Lc,{size:13})}),r.jsx(jc,{type:"button",$danger:!0,title:`Excluir setor ${le(xe.name)}`,"aria-label":`Excluir setor ${le(xe.name)}`,onClick:Lt=>{Lt.stopPropagation(),re("DELETE_SECTOR",xe)},children:r.jsx(ds,{size:13})})]})]})]})]},xe.id)})]},`rail-fl-${j??"all"}`)})})]}),r.jsxs(tp,{children:[r.jsxs(np,{children:[r.jsx("span",{className:"sec-title",children:"Alertas recentes"}),r.jsxs("span",{className:"sec-meta",children:[g," ",g===1?"ativo":"ativos"]})]}),S.length===0?r.jsx(Km,{children:"Nenhum alerta crítico ou de inatividade (>24h) no momento."}):S.slice(0,5).map(j=>r.jsxs($w,{type:"button",$severity:j.severity,$clickable:!!j.machine_id,onClick:()=>{j.machine_id&&(x(Number(j.machine_id)),Ye("FOCUS"),Kr())},title:j.machine_id?"Clique para focar esta estação":void 0,children:[r.jsxs("div",{className:"a-top",children:[r.jsx("span",{children:le(j.hostname||`PC #${j.machine_id}`)}),r.jsx("span",{className:"a-tag",children:j.metric_name==="INACTIVITY_24H"&&j.status!=="RESOLVED"?"Inativo >24h":j.status||j.severity})]}),r.jsx("div",{className:"a-msg",children:le(j.message)}),r.jsxs("div",{className:"a-meta",children:[le(j.unit_name||""),j.external_ticket_id?` · #${j.external_ticket_id}`:""]})]},j.id||j.incident_key))]})]})})(),!zo&&(ue==null?void 0:ue.machine)&&r.jsxs(yw,{type:"button","data-drawer-reopen":"true",onClick:()=>Kr(),title:`Abrir inspetor de ${le(ue.machine.hostname)}`,children:[r.jsx(Ga,{size:14}),r.jsx("span",{children:le(ue.machine.hostname)})]})]}),!Ns&&r.jsxs(Rw,{children:[r.jsxs(Iw,{type:"button",$collapsed:sr,onClick:()=>zi(p=>!p),"aria-expanded":!sr,"aria-controls":"rmm-bottom-dock","aria-label":sr?"Expandir lista de computadores":"Recolher lista de computadores",children:[r.jsx("span",{className:"arrow","aria-hidden":"true",children:r.jsx(Da,{size:13})}),r.jsx("span",{children:sr?`${lt.length} ${lt.length===1?"estação":"estações"} na unidade`:"Ocultar estações"})]}),r.jsxs(Aw,{id:"rmm-bottom-dock",$collapsed:sr,"aria-hidden":sr,children:[r.jsxs(Tw,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"dock-title",children:le((ve==null?void 0:ve.name)||"Unidade")}),r.jsxs("div",{className:"dock-sub",children:[xo.length," de ",lt.length," estações"]})]}),r.jsxs("div",{className:"search-wrap",children:[r.jsx("span",{className:"search-icon",children:r.jsx(Va,{size:13})}),r.jsx("input",{className:"dock-search",type:"text","aria-label":"Filtrar estações por hostname, usuário, IP ou setor",placeholder:"Filtrar hostname, usuário, IP...",value:An,onChange:p=>Fo(p.target.value)})]})]}),xo.length===0&&r.jsxs("div",{style:{fontSize:"0.78rem",color:ce.colors.textSecondary,display:"flex",alignItems:"center",gap:"12px"},children:[r.jsx("span",{children:"Nenhuma estação encontrada nesta unidade."}),((fl=e.user)==null?void 0:fl.role)!=="DEMO"&&r.jsx("button",{type:"button",onClick:Nn,style:{background:"transparent",border:"none",padding:0,cursor:"pointer",color:ce.colors.brandPrimary,textDecoration:"underline",fontWeight:600,fontSize:"inherit"},children:"Baixar Agente (.exe)"})]}),xo.map(p=>{const S=ce.colors.status[p.health_status]||ce.colors.status.NORMAL,g=(it==null?void 0:it.id)===p.id,j=Math.min(100,Math.max(0,Number(p.cpu_usage_pct||0))),A=Math.min(100,Math.max(0,Number(p.ram_usage_pct||0))),ge=Math.min(100,Math.max(0,Number(p.disk_usage_pct||0))),xe=Math.max(0,Math.floor(Number(p.idle_seconds||0))),rn=Lp(p.agent_version,"2.3.0"),Ft=op(p,On),Lt=p.last_seen_at?Math.max(0,Math.floor((On-new Date(p.last_seen_at).getTime())/1e3)):0,kr=Ft.isInactive24h?`Inativo >24h (${ki(Ft.seconds)})`:p.health_status==="OFFLINE"?`Desligado há ${ki(Lt)}`:rn?`Ativo (${p.agent_version||"2.2.0"})`:xe<180?`Em uso (${ki(xe)})`:`Ocioso há ${ki(xe)}`,bo=Ft.isInactive24h?ce.colors.status.CRITICAL:p.health_status==="OFFLINE"?ce.colors.status.OFFLINE:xe<180?ce.colors.status.NORMAL:ce.colors.status.WARNING,Ko=p.health_status==="NORMAL"?"Online":p.health_status==="WARNING"?"Atenção":p.health_status==="CRITICAL"?"Crítico":"Offline";return r.jsxs(Pw,{type:"button",$selected:g,$inact:Ft.isInactive24h,$prnOk:!!p.spooler_running,onClick:()=>{x(p.id),ir(p),Ye("FOCUS"),Kr()},children:[r.jsxs("div",{className:"n-top",children:[r.jsxs("span",{className:"n-sector",children:[r.jsx(vc,{$color:S}),p.sector_code]}),r.jsx("span",{children:Ko})]}),r.jsxs("div",{className:"n-host",title:p.logged_user&&p.health_status!=="OFFLINE"?`${p.hostname} · ${p.logged_user}`:p.hostname,children:[r.jsx("span",{children:rt==="USER"&&p.health_status!=="OFFLINE"&&p.logged_user?p.logged_user:p.hostname}),r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[Number(p.pending_messages_count||0)>0&&r.jsxs("span",{title:`${p.pending_messages_count} mensagem(ns) pendente(s)`,style:{display:"inline-flex",alignItems:"center",gap:2,padding:"0 5px",borderRadius:999,background:"#F0FDFA",border:"1px solid rgba(15, 118, 110, 0.4)",color:Ba,fontSize:"0.64rem",fontWeight:700},children:[r.jsx(Us,{size:10}),p.pending_messages_count]}),r.jsx("span",{className:"n-prn",title:p.spooler_running?"Spooler de impressão ativo":"Spooler de impressão parado",children:r.jsx(no,{size:13})})]})]}),r.jsxs("div",{className:"n-metrics",children:["CPU ",j.toFixed(0),"% · RAM ",A.toFixed(0),"% · ",p.ip_address]}),r.jsxs("div",{className:"n-activity",style:{color:bo},children:[Ft.isInactive24h&&r.jsx(fs,{size:12}),r.jsx("span",{children:kr})]}),r.jsxs("div",{className:"n-bars",children:[r.jsx("div",{className:"bar-track",title:`CPU: ${j.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${j}%`,background:ce.colors.status.NORMAL}})}),r.jsx("div",{className:"bar-track",title:`RAM: ${A.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${A}%`,background:ce.colors.brandPrimaryLight}})}),r.jsx("div",{className:"bar-track",title:`Disco: ${ge.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${ge}%`,background:ce.colors.status.OFFLINE}})})]})]},p.id)})]})]})]}),(!Ur||zo&&ue)&&r.jsx(mw,{onClick:()=>{Nr(!0),ks()},"aria-hidden":"true"}),zo&&ue&&r.jsx(Rm,{token:e.token,diagnostics:ue,units:ee,chatMessages:Me,taskCatalog:he,currentUser:e.user||{name:"Operador",role:"VIEWER"},requestedTab:I,policySyncNonce:De,remoteSyncNonce:Wt,energySyncNonce:K,softwareSyncNonce:rr,healthThresholds:ao,onManageMachinePolicies:p=>{In("POLICIES"),Hr(p||null),W("SETTINGS")},onOpenRemoteSettings:()=>{In("REMOTE"),W("SETTINGS")},onOpenMachineAudit:((hl=e.user)==null?void 0:hl.role)==="ADMIN_N2"?p=>{p!=null&&p.id&&(ys({machineId:Number(p.id),hostname:p.hostname||"",ipAddress:p.ip_address||"",unitName:p.unit_name||"",sectorName:p.sector_name||"",nonce:Date.now()}),W("MONITORING"))}:null,onDispatchTask:Oi,onLoadPrinters:Ja,onRefreshTelemetryNow:((ml=e.user)==null?void 0:ml.role)==="DEMO"?null:Za,onUpdateMachineAgent:el,onSendMessage:tl,onAckMessages:nl,onUpdateLocation:Di,onDeleteMachine:Ui,onFocusCamera:()=>Ye("FOCUS"),onClose:ks})]}):r.jsx(Xv,{$lockScroll:U==="MESSAGES",children:r.jsxs(y.Suspense,{fallback:r.jsx(Jv,{children:"Carregando módulo..."}),children:[U==="NETWORK"&&r.jsx(Vv,{units:ee,allMachines:Ot,networkDevices:At,energyByUnit:lo,nowTimestamp:On,socketConnected:vt,onOpenUnitInMap:Bi,onOpenInventoryWithFilter:ol,onOpenMachineChatInMap:nd,onRefreshFleet:()=>Ne(e.token,z,N)}),U==="ANALYTICS"&&r.jsx(Gv,{token:e.token,units:ee,allMachines:Ot,networkDevices:At,alerts:Be,networkAlerts:kt,nowTimestamp:On,socketConnected:vt,onOpenInventoryWithFilter:ol,onOpenMachineInMap:Yr,onOpenMonitoring:()=>W("MONITORING"),onOpenEnergy:()=>{io("ENERGY"),W("MONITORING")},latestAgentVersion:(fe==null?void 0:fe.latest_version)||"2.22.0-native-exe",onRefreshFleet:()=>Ne(e.token,z,N)}),U==="MESSAGES"&&r.jsx(qv,{token:e.token,currentUser:e.user,units:ee,allMachines:_,alerts:Be,nowTimestamp:On,targetMachineRequest:qe,latestMessageEvent:Oe,latestAckEvent:Fe,latestDeliveredEvent:F,latestTaskEvent:M,onOpenMachineInMap:Yr,onRefreshUnits:()=>ke.getUnits(e.token).then(p=>J(p.units||[])).catch(()=>{})}),U==="INVENTORY"&&r.jsx(Hv,{token:e.token,units:ee,allMachines:_,networkDevices:At,networkSyncNonce:en,softwareSyncNonce:rr,hardwareSyncNonce:br,initialTab:Lr,onConsumeInitialTab:()=>vr(null),filterRequest:or,onConsumeFilterRequest:()=>Tt(null),unseenHardwareCount:((gl=e.user)==null?void 0:gl.role)==="ADMIN_N2"?mo:0,onMarkHardwareChangesSeen:td,latestDiscoveryEvent:ft,currentUser:e.user,latestAgentVersion:(fe==null?void 0:fe.latest_version)||"2.18.0-native-exe",inspectedMachineId:Pt,onInspectMachine:p=>{p!=null&&p.id&&Qn(Number(p.id))},onOpenMachineInMap:Yr,onOpenUnitInMap:(p,S)=>{const g=ee.find(j=>Number(j.id)===Number(p));g&&Bi(g),S&&Sr(S)},onUpdateLocation:Di,onRevokeMachine:rl,onDeleteMachine:Ui,onRefreshFleet:()=>Ne(e.token,z,N)}),U==="INVENTORY"&&Pt&&Or&&r.jsxs(r.Fragment,{children:[r.jsx(gw,{onClick:()=>Qn(null),"aria-hidden":"true"}),r.jsx(xw,{"data-inventory-inspector-host":"true",children:r.jsx(Rm,{token:e.token,diagnostics:Or,units:ee,chatMessages:Rn,taskCatalog:he,currentUser:e.user||{name:"Operador",role:"VIEWER"},policySyncNonce:De,remoteSyncNonce:Wt,energySyncNonce:K,softwareSyncNonce:rr,healthThresholds:ao,onManageMachinePolicies:p=>{In("POLICIES"),Hr(p||null),W("SETTINGS")},onOpenRemoteSettings:()=>{In("REMOTE"),W("SETTINGS")},onOpenMachineAudit:((Un=e.user)==null?void 0:Un.role)==="ADMIN_N2"?p=>{p!=null&&p.id&&(ys({machineId:Number(p.id),hostname:p.hostname||"",ipAddress:p.ip_address||"",unitName:p.unit_name||"",sectorName:p.sector_name||"",nonce:Date.now()}),W("MONITORING"))}:null,onDispatchTask:async(p,S)=>{const g=await Oi(p);return Uo(p),g},onLoadPrinters:Ja,onRefreshTelemetryNow:((qo=e.user)==null?void 0:qo.role)==="DEMO"?null:async p=>{const S=await Za(p);return Uo(p),S},onUpdateMachineAgent:async p=>{const S=await el(p);return Uo(p),S},onSendMessage:async(p,S)=>{const g=await tl(p,S);return Uo(p),g},onAckMessages:async p=>{await nl(p),Xn(S=>S!=null&&S.machine&&Number(S.machine.id)===Number(p)?{...S,machine:{...S.machine,pending_messages_count:0}}:S)},onUpdateLocation:async(p,S)=>{const g=await Di(p,S);return Uo(p),g},onDeleteMachine:async p=>{const S=await Ui(p);return Qn(null),S},onFocusCamera:()=>{yo&&Yr(yo)},onClose:()=>Qn(null)})})]}),U==="MONITORING"&&r.jsx(Uv,{token:e.token,units:ee,allMachines:_,alerts:Be,networkAlerts:kt,currentUser:e.user,latestAuditEvent:be,auditTargetRequest:xn,onConsumeAuditTarget:()=>ys(null),initialTab:zr,onConsumeInitialTab:()=>io(null),energySyncNonce:K,unseenAlertsCount:yn,onMarkAlertsSeen:Xs,onOpenMachineInMap:Yr,onOpenEnergySettings:()=>{dn("TARIFF"),In("ENERGY"),W("SETTINGS")},onOpenPowerSchedules:()=>{dn("SHUTDOWN"),In("ENERGY"),W("SETTINGS")},onRefreshFleet:()=>Ne(e.token,z,N),onAlertResolvedLocally:({alerts:p,networkAlerts:S})=>{Array.isArray(p)&&p.length>0&&Rt(g=>{const j=new Map(g.map(A=>[Number(A.id),A]));for(const A of p)j.set(Number(A.id),{...j.get(Number(A.id))||{},...A});return[...j.values()].sort((A,ge)=>(Date.parse(ge.triggered_at||ge.created_at||"")||0)-(Date.parse(A.triggered_at||A.created_at||"")||0))}),Array.isArray(S)&&S.length>0&&cn(g=>{const j=new Map(g.map(A=>[Number(A.id),A]));for(const A of S)j.set(Number(A.id),{...j.get(Number(A.id))||{},...A,status:"RESOLVED"});return[...j.values()]})}}),U==="SETTINGS"&&r.jsx(Wv,{token:e.token,currentUser:e.user,units:ee,allMachines:_,agentInfo:fe,onDownloadAgent:((ea=e.user)==null?void 0:ea.role)==="DEMO"?null:Nn,onUpdateAllAgents:((ta=e.user)==null?void 0:ta.role)==="ADMIN_N2"?Fi:null,onRevokeMachine:rl,initialSection:Br,energyInitialSubTab:xs,policySyncNonce:De,remoteSyncNonce:Wt,powerSyncNonce:wt,policyTargetMachine:Lo,onClearPolicyTarget:()=>Hr(null),healthThresholds:ao,onHealthThresholdsUpdated:p=>{p&&Mo(p),Ne(e.token,z,N)}})]})}),r.jsxs(sw,{"aria-label":"Navegação rápida móvel","data-mobile-bottom-nav":"true",children:[r.jsxs(Ma,{type:"button",$active:U==="ANALYTICS",onClick:()=>{ht(!1),W("ANALYTICS")},children:[r.jsx(Du,{size:18}),r.jsx("span",{children:"Dashboard"})]}),r.jsxs(Ma,{type:"button",$active:U==="MAP",onClick:()=>{ht(!1),W("MAP")},children:[r.jsx(Lu,{size:18}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(Ma,{type:"button",$active:U==="MESSAGES",$badgeTone:"msg",onClick:()=>{ht(!1),W("MESSAGES")},children:[r.jsx(Us,{size:18}),r.jsx("span",{children:"Mensagens"}),Hn>0&&r.jsx("span",{className:"b-badge",children:Hn>99?"99+":Hn})]}),r.jsxs(Ma,{type:"button",$active:U==="INVENTORY",onClick:()=>{ht(!1),W("INVENTORY")},children:[r.jsx(zu,{size:18}),r.jsx("span",{children:"Inventário"})]}),r.jsxs(Ma,{type:"button",$active:U==="NETWORK"||U==="MONITORING"||U==="SETTINGS"||qt,onClick:()=>ht(p=>!p),children:[r.jsx(um,{size:18}),r.jsx("span",{children:"Mais"}),yn>0&&r.jsx("span",{className:"b-badge",children:yn>99?"99+":yn})]})]}),qt&&r.jsx(rw,{"data-mobile-nav-backdrop":"true",onClick:()=>ht(!1),children:r.jsxs(ow,{role:"dialog","aria-modal":"true","aria-label":"Menu de navegação Pulso RMM","data-mobile-nav-sheet":"true",onClick:p=>p.stopPropagation(),children:[r.jsxs("div",{className:"m-sheet-head",children:[r.jsxs(Gm,{children:[r.jsx(Hc,{size:24}),r.jsxs("div",{className:"brand-copy",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx("span",{style:{fontSize:"0.7rem",color:ce.colors.textSecondary},children:vt?"Tempo real ativo":"Reconectando"})]})]}),r.jsx(Zu,{type:"button",$iconOnly:!0,onClick:()=>ht(!1),"aria-label":"Fechar menu",style:{width:38,height:38},children:r.jsx(Tr,{size:18})})]}),r.jsxs("div",{className:"m-user-card",children:[r.jsx("span",{className:"m-avatar",children:Vm(e.user.name)}),r.jsxs("div",{className:"m-user-meta",children:[r.jsx("span",{className:"m-user-name",children:Oc(e.user.name)}),r.jsxs("span",{className:"m-user-role",children:[Ju[e.user.role]||e.user.role," · ",e.user.email]})]})]}),r.jsxs("div",{className:"m-nav-list",children:[r.jsx("span",{className:"m-nav-section-label",children:"Módulos"}),r.jsx(mr,{type:"button",$active:U==="ANALYTICS",onClick:()=>{W("ANALYTICS"),ht(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Du,{size:17}),r.jsx("span",{children:"Dashboard"})]})}),r.jsx(mr,{type:"button",$active:U==="NETWORK",onClick:()=>{W("NETWORK"),ht(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Qa,{size:17}),r.jsx("span",{children:"Rede (NOC)"})]})}),r.jsx(mr,{type:"button",$active:U==="MAP",onClick:()=>{W("MAP"),ht(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Lu,{size:17}),r.jsx("span",{children:"Mapa 3D"})]})}),r.jsxs(mr,{type:"button",$active:U==="MESSAGES",onClick:()=>{W("MESSAGES"),ht(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(Us,{size:17}),r.jsx("span",{children:"Mensagens"})]}),Hn>0&&r.jsx("span",{className:"item-badge msg",children:Hn})]}),r.jsx(mr,{type:"button",$active:U==="INVENTORY",onClick:()=>{W("INVENTORY"),ht(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(zu,{size:17}),r.jsx("span",{children:"Inventário"})]})}),r.jsxs(mr,{type:"button",$active:U==="MONITORING",onClick:()=>{W("MONITORING"),ht(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(cm,{size:17}),r.jsx("span",{children:"Monitoramento"})]}),yn>0&&r.jsx("span",{className:"item-badge",children:yn})]}),r.jsx(mr,{type:"button",$active:U==="SETTINGS",onClick:()=>{W("SETTINGS"),ht(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Ou,{size:17}),r.jsx("span",{children:"Configurações"})]})}),H&&U==="MAP"&&r.jsxs(r.Fragment,{children:[r.jsx("span",{className:"m-nav-section-label",children:"Unidade atual"}),r.jsx(mr,{type:"button",onClick:()=>{ht(!1),re("CREATE_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Mu,{size:17}),r.jsx("span",{children:"Nova unidade de saúde"})]})}),ve&&r.jsx(mr,{type:"button",onClick:()=>{ht(!1),re("EDIT_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Lc,{size:17}),r.jsx("span",{children:"Editar unidade selecionada"})]})})]})]}),r.jsxs("div",{className:"m-sheet-footer",children:[((na=e.user)==null?void 0:na.role)!=="DEMO"&&r.jsx(mr,{type:"button",onClick:()=>{ht(!1),Nn()},children:r.jsxs("span",{className:"item-left",children:[r.jsx(am,{size:17}),r.jsx("span",{children:"Baixar Agente (.exe)"})]})}),((ra=e.user)==null?void 0:ra.role)==="ADMIN_N2"&&r.jsx(mr,{type:"button",onClick:()=>{ht(!1),In("AGENTS"),W("SETTINGS")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(wp,{size:17}),r.jsx("span",{children:"Atualizar agentes (OTA)"})]})}),r.jsx(mr,{type:"button",$danger:!0,onClick:()=>{ht(!1),un("")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(lm,{size:17}),r.jsx("span",{children:"Encerrar sessão"})]})})]})]})})]}),r.jsx(zv,{isOpen:nn.isOpen,initialMode:nn.mode,units:ee,activeUnit:ve,targetSector:nn.targetSector,machines:lt,onClose:Ae,onCreateUnit:Wi,onUpdateUnit:_s,onDeleteUnit:ll,onCreateSector:Wo,onUpdateSector:id,onDeleteSector:ad,onApplyCorporateTemplate:((ni=e.user)==null?void 0:ni.role)==="ADMIN_N2"?al:null,onReorganizeUnitLayout:((xl=e.user)==null?void 0:xl.role)==="ADMIN_N2"?qi:null,defaultFloorLevel:Ze!=="ALL"?Number(Ze):1}),co&&U==="MAP"&&r.jsx(cv,{token:e.token,deviceId:co,currentUser:e.user,syncNonce:en,onClose:()=>Sr(null),onDeletedDevice:()=>{Sr(null),Ne(e.token,z,N)},onUpdatedDevice:()=>Ne(e.token,z,N),onOpenProbeMachine:p=>{Sr(null);const S=_.find(g=>Number(g.id)===Number(p));S&&Yr(S)}}),m&&r.jsx(dw,{onClick:()=>v(!1),children:r.jsxs(uw,{onClick:p=>p.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Busca rápida global","data-global-search-modal":"true",children:[r.jsxs("div",{className:"qs-input-row",children:[r.jsx(Va,{size:16}),r.jsx("input",{ref:ye,type:"text",placeholder:"Buscar estação por hostname, usuário, IP, MAC, serial ou impressora...",value:w,onChange:p=>{G(p.target.value),D(0)},onKeyDown:p=>{p.key==="ArrowDown"?(p.preventDefault(),D(S=>ar.length===0?0:(S+1)%ar.length)):p.key==="ArrowUp"?(p.preventDefault(),D(S=>ar.length===0?0:(S-1+ar.length)%ar.length)):p.key==="Enter"&&ar[L]&&(p.preventDefault(),sl(ar[L]))}}),r.jsx("kbd",{children:"ESC"})]}),r.jsx("div",{className:"qs-list",children:ar.length===0?r.jsxs("div",{className:"qs-empty",children:["Nenhuma estação ou ativo de rede encontrado para “",w,"”."]}):ar.map((p,S)=>r.jsxs(pw,{type:"button",$dot:p.dot,$active:S===L,onMouseEnter:()=>D(S),onClick:()=>sl(p),children:[r.jsxs("span",{className:"qr-left",children:[r.jsx("span",{className:"qr-dot"}),r.jsxs("span",{className:"qr-copy",children:[r.jsx("span",{className:"qr-title",children:p.title}),r.jsx("span",{className:"qr-sub",children:p.subtitle||"Sem unidade vinculada"})]})]}),r.jsx("span",{className:"qr-right",children:p.right})]},p.key))}),r.jsxs("div",{className:"qs-foot",children:[r.jsx("span",{children:"↑↓ navegar · Enter abrir no Mapa 3D"}),r.jsxs("span",{children:[ar.length," resultado(s)"]})]})]})}),((yl=e.user)==null?void 0:yl.role)==="ADMIN_N2"&&st&&r.jsxs(Mw,{role:"status","aria-live":"polite",$downgrade:!!st.has_downgrade,children:[r.jsxs("div",{className:"toast-head",children:[r.jsxs("span",{className:"toast-badge",children:[r.jsx(fs,{size:13}),st.has_downgrade?"REDUÇÃO / REMOÇÃO DE HARDWARE":"ALTERAÇÃO DE HARDWARE"]}),r.jsx("span",{className:"toast-host",children:st.hostname||`PC #${st.machine_id||""}`})]}),r.jsx("div",{className:"toast-msg",children:st.summary||"Alteração física de hardware detectada pela telemetria."}),r.jsxs("div",{className:"toast-actions",children:[r.jsx("button",{type:"button",className:"toast-btn",onClick:()=>wr(null),children:"Fechar"}),r.jsx("button",{type:"button",className:"toast-btn primary",onClick:()=>{vr("CHANGES"),W("INVENTORY"),wr(null)},children:"Ver alterações"})]})]})]})}class Ow extends ln.Component{constructor(i){super(i);Ih(this,"handleReload",()=>{window.location.reload()});this.state={hasError:!1,isChunkError:!1,errorMessage:""}}static getDerivedStateFromError(i){return{hasError:!0,isChunkError:hp(i),errorMessage:String((i==null?void 0:i.message)||i||"")}}componentDidCatch(i){hp(i)&&zp()}render(){if(!this.state.hasError)return this.props.children;const{isChunkError:i,errorMessage:l}=this.state;return r.jsx("div",{style:{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#F6F7F5",padding:"24px",fontFamily:"'IBM Plex Sans', system-ui, -apple-system, sans-serif",color:"#1E2420"},children:r.jsxs("div",{style:{width:"100%",maxWidth:"460px",background:"#FFFFFF",border:"1px solid rgba(30, 36, 32, 0.12)",borderRadius:"14px",padding:"28px",boxShadow:"0 12px 32px rgba(17, 24, 20, 0.08)"},children:[r.jsx("div",{style:{display:"inline-flex",alignItems:"center",gap:"8px",padding:"4px 10px",borderRadius:"999px",background:"rgba(45, 106, 79, 0.1)",color:"#2D6A4F",fontSize:"0.75rem",fontWeight:600,marginBottom:"14px"},children:"Pulso RMM · Atualização do Painel"}),r.jsx("h1",{style:{margin:"0 0 10px",fontSize:"1.2rem",fontWeight:700,color:"#1E2420"},children:i?"Nova versão do painel disponível":"Não foi possível renderizar esta tela"}),r.jsx("p",{style:{margin:"0 0 18px",fontSize:"0.9rem",lineHeight:1.55,color:"#526056"},children:i?"O servidor recebeu uma atualização enquanto esta aba estava aberta. Recarregue o painel para baixar os arquivos mais recentes.":"Ocorreu uma falha inesperada ao carregar este módulo. Clique abaixo para recarregar o painel com segurança."}),!i&&l&&r.jsx("div",{style:{marginBottom:"18px",padding:"10px 12px",borderRadius:"8px",background:"#F6F7F5",border:"1px solid rgba(30, 36, 32, 0.09)",fontFamily:"'IBM Plex Mono', monospace",fontSize:"0.76rem",color:"#526056",wordBreak:"break-word"},children:l}),r.jsx("button",{type:"button",onClick:this.handleReload,style:{width:"100%",padding:"11px 16px",border:"none",borderRadius:"8px",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.9rem",fontWeight:600,cursor:"pointer"},children:"Recarregar painel"})]})})}}py();Xx.createRoot(document.getElementById("root")).render(r.jsx(ln.StrictMode,{children:r.jsx(Ow,{children:r.jsx(Lw,{})})}));export{Gs as $,ke as A,qc as B,T1 as C,Vg as D,Wb as E,Fv as F,Im as G,Va as H,dm as I,Wc as J,Bg as K,Ou as L,Ba as M,Mu as N,Ku as O,P1 as P,Gc as Q,ln as R,Yw as S,cv as T,Tr as U,gr as V,Ov as W,jp as X,Ks as Y,Ri as Z,Ci as _,zc as a,Lp as a0,Bb as a1,no as a2,am as a3,Da as a4,vp as a5,yc as a6,hm as a7,fb as a8,Bw as a9,qw as aA,ce as aB,Lu as aC,Kw as aD,gb as aE,ab as aF,Hu as aG,Hg as aH,lb as aa,Ei as ab,Lc as ac,Vc as ad,ds as ae,Sp as af,Qa as ag,Ga as ah,Up as ai,zu as aj,Uw as ak,Fg as al,_a as am,ib as an,Hw as ao,pb as ap,Dw as aq,Dg as ar,wp as as,Uc as at,Ub as au,Hc as av,Ht as aw,Ww as ax,Vw as ay,Gw as az,Pr as b,Xw as c,Wg as d,Us as e,le as f,Gg as g,E as h,Qw as i,r as j,hb as k,fs as l,hs as m,To as n,mb as o,Ni as p,Kg as q,y as r,Zw as s,Fu as t,im as u,Jw as v,Hb as w,Xx as x,_p as y,Hx as z};
