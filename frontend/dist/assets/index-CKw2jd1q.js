const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DigitalTwin3D-QQZFY6pr.js","assets/assetLoader-D73lgN6Q.js","assets/ModelShowcase-CUQk0DzI.js","assets/MonitoringAuditView-Cz9-9CGX.js","assets/RemoteRecordingPlayerModal-Dbskau1i.js","assets/SettingsView-EG5zWuNM.js"])))=>i.map(i=>d[i]);
var Px=Object.defineProperty;var Mx=(e,o,i)=>o in e?Px(e,o,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[o]=i;var yh=(e,o,i)=>Mx(e,typeof o!="symbol"?o+"":o,i);(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))l(d);new MutationObserver(d=>{for(const p of d)if(p.type==="childList")for(const m of p.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&l(m)}).observe(document,{childList:!0,subtree:!0});function i(d){const p={};return d.integrity&&(p.integrity=d.integrity),d.referrerPolicy&&(p.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?p.credentials="include":d.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function l(d){if(d.ep)return;d.ep=!0;const p=i(d);fetch(d.href,p)}})();function zx(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var ed={exports:{}},na={},td={exports:{}},Qe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bh;function Lx(){if(bh)return Qe;bh=1;var e=Symbol.for("react.element"),o=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),p=Symbol.for("react.provider"),m=Symbol.for("react.context"),g=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),H=Symbol.for("react.memo"),$=Symbol.for("react.lazy"),T=Symbol.iterator;function O(w){return w===null||typeof w!="object"?null:(w=T&&w[T]||w["@@iterator"],typeof w=="function"?w:null)}var X={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},se=Object.assign,ae={};function G(w,B,je){this.props=w,this.context=B,this.refs=ae,this.updater=je||X}G.prototype.isReactComponent={},G.prototype.setState=function(w,B){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,B,"setState")},G.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function K(){}K.prototype=G.prototype;function E(w,B,je){this.props=w,this.context=B,this.refs=ae,this.updater=je||X}var R=E.prototype=new K;R.constructor=E,se(R,G.prototype),R.isPureReactComponent=!0;var fe=Array.isArray,ne=Object.prototype.hasOwnProperty,ge={current:null},ee={key:!0,ref:!0,__self:!0,__source:!0};function Se(w,B,je){var he,Oe={},be=null,Y=null;if(B!=null)for(he in B.ref!==void 0&&(Y=B.ref),B.key!==void 0&&(be=""+B.key),B)ne.call(B,he)&&!ee.hasOwnProperty(he)&&(Oe[he]=B[he]);var ue=arguments.length-2;if(ue===1)Oe.children=je;else if(1<ue){for(var ze=Array(ue),qe=0;qe<ue;qe++)ze[qe]=arguments[qe+2];Oe.children=ze}if(w&&w.defaultProps)for(he in ue=w.defaultProps,ue)Oe[he]===void 0&&(Oe[he]=ue[he]);return{$$typeof:e,type:w,key:be,ref:Y,props:Oe,_owner:ge.current}}function P(w,B){return{$$typeof:e,type:w.type,key:B,ref:w.ref,props:w.props,_owner:w._owner}}function Be(w){return typeof w=="object"&&w!==null&&w.$$typeof===e}function ye(w){var B={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(je){return B[je]})}var _e=/\/+/g;function J(w,B){return typeof w=="object"&&w!==null&&w.key!=null?ye(""+w.key):B.toString(36)}function F(w,B,je,he,Oe){var be=typeof w;(be==="undefined"||be==="boolean")&&(w=null);var Y=!1;if(w===null)Y=!0;else switch(be){case"string":case"number":Y=!0;break;case"object":switch(w.$$typeof){case e:case o:Y=!0}}if(Y)return Y=w,Oe=Oe(Y),w=he===""?"."+J(Y,0):he,fe(Oe)?(je="",w!=null&&(je=w.replace(_e,"$&/")+"/"),F(Oe,B,je,"",function(qe){return qe})):Oe!=null&&(Be(Oe)&&(Oe=P(Oe,je+(!Oe.key||Y&&Y.key===Oe.key?"":(""+Oe.key).replace(_e,"$&/")+"/")+w)),B.push(Oe)),1;if(Y=0,he=he===""?".":he+":",fe(w))for(var ue=0;ue<w.length;ue++){be=w[ue];var ze=he+J(be,ue);Y+=F(be,B,je,ze,Oe)}else if(ze=O(w),typeof ze=="function")for(w=ze.call(w),ue=0;!(be=w.next()).done;)be=be.value,ze=he+J(be,ue++),Y+=F(be,B,je,ze,Oe);else if(be==="object")throw B=String(w),Error("Objects are not valid as a React child (found: "+(B==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":B)+"). If you meant to render a collection of children, use an array instead.");return Y}function Me(w,B,je){if(w==null)return w;var he=[],Oe=0;return F(w,he,"","",function(be){return B.call(je,be,Oe++)}),he}function Ie(w){if(w._status===-1){var B=w._result;B=B(),B.then(function(je){(w._status===0||w._status===-1)&&(w._status=1,w._result=je)},function(je){(w._status===0||w._status===-1)&&(w._status=2,w._result=je)}),w._status===-1&&(w._status=0,w._result=B)}if(w._status===1)return w._result.default;throw w._result}var me={current:null},N={transition:null},C={ReactCurrentDispatcher:me,ReactCurrentBatchConfig:N,ReactCurrentOwner:ge};function Q(){throw Error("act(...) is not supported in production builds of React.")}return Qe.Children={map:Me,forEach:function(w,B,je){Me(w,function(){B.apply(this,arguments)},je)},count:function(w){var B=0;return Me(w,function(){B++}),B},toArray:function(w){return Me(w,function(B){return B})||[]},only:function(w){if(!Be(w))throw Error("React.Children.only expected to receive a single React element child.");return w}},Qe.Component=G,Qe.Fragment=i,Qe.Profiler=d,Qe.PureComponent=E,Qe.StrictMode=l,Qe.Suspense=x,Qe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=C,Qe.act=Q,Qe.cloneElement=function(w,B,je){if(w==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+w+".");var he=se({},w.props),Oe=w.key,be=w.ref,Y=w._owner;if(B!=null){if(B.ref!==void 0&&(be=B.ref,Y=ge.current),B.key!==void 0&&(Oe=""+B.key),w.type&&w.type.defaultProps)var ue=w.type.defaultProps;for(ze in B)ne.call(B,ze)&&!ee.hasOwnProperty(ze)&&(he[ze]=B[ze]===void 0&&ue!==void 0?ue[ze]:B[ze])}var ze=arguments.length-2;if(ze===1)he.children=je;else if(1<ze){ue=Array(ze);for(var qe=0;qe<ze;qe++)ue[qe]=arguments[qe+2];he.children=ue}return{$$typeof:e,type:w.type,key:Oe,ref:be,props:he,_owner:Y}},Qe.createContext=function(w){return w={$$typeof:m,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},w.Provider={$$typeof:p,_context:w},w.Consumer=w},Qe.createElement=Se,Qe.createFactory=function(w){var B=Se.bind(null,w);return B.type=w,B},Qe.createRef=function(){return{current:null}},Qe.forwardRef=function(w){return{$$typeof:g,render:w}},Qe.isValidElement=Be,Qe.lazy=function(w){return{$$typeof:$,_payload:{_status:-1,_result:w},_init:Ie}},Qe.memo=function(w,B){return{$$typeof:H,type:w,compare:B===void 0?null:B}},Qe.startTransition=function(w){var B=N.transition;N.transition={};try{w()}finally{N.transition=B}},Qe.unstable_act=Q,Qe.useCallback=function(w,B){return me.current.useCallback(w,B)},Qe.useContext=function(w){return me.current.useContext(w)},Qe.useDebugValue=function(){},Qe.useDeferredValue=function(w){return me.current.useDeferredValue(w)},Qe.useEffect=function(w,B){return me.current.useEffect(w,B)},Qe.useId=function(){return me.current.useId()},Qe.useImperativeHandle=function(w,B,je){return me.current.useImperativeHandle(w,B,je)},Qe.useInsertionEffect=function(w,B){return me.current.useInsertionEffect(w,B)},Qe.useLayoutEffect=function(w,B){return me.current.useLayoutEffect(w,B)},Qe.useMemo=function(w,B){return me.current.useMemo(w,B)},Qe.useReducer=function(w,B,je){return me.current.useReducer(w,B,je)},Qe.useRef=function(w){return me.current.useRef(w)},Qe.useState=function(w){return me.current.useState(w)},Qe.useSyncExternalStore=function(w,B,je){return me.current.useSyncExternalStore(w,B,je)},Qe.useTransition=function(){return me.current.useTransition()},Qe.version="18.3.1",Qe}var vh;function Zd(){return vh||(vh=1,td.exports=Lx()),td.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wh;function Ox(){if(wh)return na;wh=1;var e=Zd(),o=Symbol.for("react.element"),i=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,d=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,p={key:!0,ref:!0,__self:!0,__source:!0};function m(g,x,H){var $,T={},O=null,X=null;H!==void 0&&(O=""+H),x.key!==void 0&&(O=""+x.key),x.ref!==void 0&&(X=x.ref);for($ in x)l.call(x,$)&&!p.hasOwnProperty($)&&(T[$]=x[$]);if(g&&g.defaultProps)for($ in x=g.defaultProps,x)T[$]===void 0&&(T[$]=x[$]);return{$$typeof:o,type:g,key:O,ref:X,props:T,_owner:d.current}}return na.Fragment=i,na.jsx=m,na.jsxs=m,na}var Sh;function Fx(){return Sh||(Sh=1,ed.exports=Ox()),ed.exports}var r=Fx(),v=Zd();const Qt=zx(v);var Bl={},nd={exports:{}},zn={},rd={exports:{}},od={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jh;function Dx(){return jh||(jh=1,(function(e){function o(N,C){var Q=N.length;N.push(C);e:for(;0<Q;){var w=Q-1>>>1,B=N[w];if(0<d(B,C))N[w]=C,N[Q]=B,Q=w;else break e}}function i(N){return N.length===0?null:N[0]}function l(N){if(N.length===0)return null;var C=N[0],Q=N.pop();if(Q!==C){N[0]=Q;e:for(var w=0,B=N.length,je=B>>>1;w<je;){var he=2*(w+1)-1,Oe=N[he],be=he+1,Y=N[be];if(0>d(Oe,Q))be<B&&0>d(Y,Oe)?(N[w]=Y,N[be]=Q,w=be):(N[w]=Oe,N[he]=Q,w=he);else if(be<B&&0>d(Y,Q))N[w]=Y,N[be]=Q,w=be;else break e}}return C}function d(N,C){var Q=N.sortIndex-C.sortIndex;return Q!==0?Q:N.id-C.id}if(typeof performance=="object"&&typeof performance.now=="function"){var p=performance;e.unstable_now=function(){return p.now()}}else{var m=Date,g=m.now();e.unstable_now=function(){return m.now()-g}}var x=[],H=[],$=1,T=null,O=3,X=!1,se=!1,ae=!1,G=typeof setTimeout=="function"?setTimeout:null,K=typeof clearTimeout=="function"?clearTimeout:null,E=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function R(N){for(var C=i(H);C!==null;){if(C.callback===null)l(H);else if(C.startTime<=N)l(H),C.sortIndex=C.expirationTime,o(x,C);else break;C=i(H)}}function fe(N){if(ae=!1,R(N),!se)if(i(x)!==null)se=!0,Ie(ne);else{var C=i(H);C!==null&&me(fe,C.startTime-N)}}function ne(N,C){se=!1,ae&&(ae=!1,K(Se),Se=-1),X=!0;var Q=O;try{for(R(C),T=i(x);T!==null&&(!(T.expirationTime>C)||N&&!ye());){var w=T.callback;if(typeof w=="function"){T.callback=null,O=T.priorityLevel;var B=w(T.expirationTime<=C);C=e.unstable_now(),typeof B=="function"?T.callback=B:T===i(x)&&l(x),R(C)}else l(x);T=i(x)}if(T!==null)var je=!0;else{var he=i(H);he!==null&&me(fe,he.startTime-C),je=!1}return je}finally{T=null,O=Q,X=!1}}var ge=!1,ee=null,Se=-1,P=5,Be=-1;function ye(){return!(e.unstable_now()-Be<P)}function _e(){if(ee!==null){var N=e.unstable_now();Be=N;var C=!0;try{C=ee(!0,N)}finally{C?J():(ge=!1,ee=null)}}else ge=!1}var J;if(typeof E=="function")J=function(){E(_e)};else if(typeof MessageChannel<"u"){var F=new MessageChannel,Me=F.port2;F.port1.onmessage=_e,J=function(){Me.postMessage(null)}}else J=function(){G(_e,0)};function Ie(N){ee=N,ge||(ge=!0,J())}function me(N,C){Se=G(function(){N(e.unstable_now())},C)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(N){N.callback=null},e.unstable_continueExecution=function(){se||X||(se=!0,Ie(ne))},e.unstable_forceFrameRate=function(N){0>N||125<N?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<N?Math.floor(1e3/N):5},e.unstable_getCurrentPriorityLevel=function(){return O},e.unstable_getFirstCallbackNode=function(){return i(x)},e.unstable_next=function(N){switch(O){case 1:case 2:case 3:var C=3;break;default:C=O}var Q=O;O=C;try{return N()}finally{O=Q}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(N,C){switch(N){case 1:case 2:case 3:case 4:case 5:break;default:N=3}var Q=O;O=N;try{return C()}finally{O=Q}},e.unstable_scheduleCallback=function(N,C,Q){var w=e.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?w+Q:w):Q=w,N){case 1:var B=-1;break;case 2:B=250;break;case 5:B=1073741823;break;case 4:B=1e4;break;default:B=5e3}return B=Q+B,N={id:$++,callback:C,priorityLevel:N,startTime:Q,expirationTime:B,sortIndex:-1},Q>w?(N.sortIndex=Q,o(H,N),i(x)===null&&N===i(H)&&(ae?(K(Se),Se=-1):ae=!0,me(fe,Q-w))):(N.sortIndex=B,o(x,N),se||X||(se=!0,Ie(ne))),N},e.unstable_shouldYield=ye,e.unstable_wrapCallback=function(N){var C=O;return function(){var Q=O;O=C;try{return N.apply(this,arguments)}finally{O=Q}}}})(od)),od}var Nh;function Bx(){return Nh||(Nh=1,rd.exports=Dx()),rd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kh;function Hx(){if(kh)return zn;kh=1;var e=Zd(),o=Bx();function i(t){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+t,s=1;s<arguments.length;s++)n+="&args[]="+encodeURIComponent(arguments[s]);return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var l=new Set,d={};function p(t,n){m(t,n),m(t+"Capture",n)}function m(t,n){for(d[t]=n,t=0;t<n.length;t++)l.add(n[t])}var g=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),x=Object.prototype.hasOwnProperty,H=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,$={},T={};function O(t){return x.call(T,t)?!0:x.call($,t)?!1:H.test(t)?T[t]=!0:($[t]=!0,!1)}function X(t,n,s,a){if(s!==null&&s.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return a?!1:s!==null?!s.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function se(t,n,s,a){if(n===null||typeof n>"u"||X(t,n,s,a))return!0;if(a)return!1;if(s!==null)switch(s.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function ae(t,n,s,a,c,u,f){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=a,this.attributeNamespace=c,this.mustUseProperty=s,this.propertyName=t,this.type=n,this.sanitizeURL=u,this.removeEmptyString=f}var G={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){G[t]=new ae(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var n=t[0];G[n]=new ae(n,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){G[t]=new ae(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){G[t]=new ae(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){G[t]=new ae(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){G[t]=new ae(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){G[t]=new ae(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){G[t]=new ae(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){G[t]=new ae(t,5,!1,t.toLowerCase(),null,!1,!1)});var K=/[\-:]([a-z])/g;function E(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var n=t.replace(K,E);G[n]=new ae(n,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var n=t.replace(K,E);G[n]=new ae(n,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var n=t.replace(K,E);G[n]=new ae(n,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){G[t]=new ae(t,1,!1,t.toLowerCase(),null,!1,!1)}),G.xlinkHref=new ae("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){G[t]=new ae(t,1,!1,t.toLowerCase(),null,!0,!0)});function R(t,n,s,a){var c=G.hasOwnProperty(n)?G[n]:null;(c!==null?c.type!==0:a||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(se(n,s,c,a)&&(s=null),a||c===null?O(n)&&(s===null?t.removeAttribute(n):t.setAttribute(n,""+s)):c.mustUseProperty?t[c.propertyName]=s===null?c.type===3?!1:"":s:(n=c.attributeName,a=c.attributeNamespace,s===null?t.removeAttribute(n):(c=c.type,s=c===3||c===4&&s===!0?"":""+s,a?t.setAttributeNS(a,n,s):t.setAttribute(n,s))))}var fe=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ne=Symbol.for("react.element"),ge=Symbol.for("react.portal"),ee=Symbol.for("react.fragment"),Se=Symbol.for("react.strict_mode"),P=Symbol.for("react.profiler"),Be=Symbol.for("react.provider"),ye=Symbol.for("react.context"),_e=Symbol.for("react.forward_ref"),J=Symbol.for("react.suspense"),F=Symbol.for("react.suspense_list"),Me=Symbol.for("react.memo"),Ie=Symbol.for("react.lazy"),me=Symbol.for("react.offscreen"),N=Symbol.iterator;function C(t){return t===null||typeof t!="object"?null:(t=N&&t[N]||t["@@iterator"],typeof t=="function"?t:null)}var Q=Object.assign,w;function B(t){if(w===void 0)try{throw Error()}catch(s){var n=s.stack.trim().match(/\n( *(at )?)/);w=n&&n[1]||""}return`
`+w+t}var je=!1;function he(t,n){if(!t||je)return"";je=!0;var s=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(L){var a=L}Reflect.construct(t,[],n)}else{try{n.call()}catch(L){a=L}t.call(n.prototype)}else{try{throw Error()}catch(L){a=L}t()}}catch(L){if(L&&a&&typeof L.stack=="string"){for(var c=L.stack.split(`
`),u=a.stack.split(`
`),f=c.length-1,b=u.length-1;1<=f&&0<=b&&c[f]!==u[b];)b--;for(;1<=f&&0<=b;f--,b--)if(c[f]!==u[b]){if(f!==1||b!==1)do if(f--,b--,0>b||c[f]!==u[b]){var j=`
`+c[f].replace(" at new "," at ");return t.displayName&&j.includes("<anonymous>")&&(j=j.replace("<anonymous>",t.displayName)),j}while(1<=f&&0<=b);break}}}finally{je=!1,Error.prepareStackTrace=s}return(t=t?t.displayName||t.name:"")?B(t):""}function Oe(t){switch(t.tag){case 5:return B(t.type);case 16:return B("Lazy");case 13:return B("Suspense");case 19:return B("SuspenseList");case 0:case 2:case 15:return t=he(t.type,!1),t;case 11:return t=he(t.type.render,!1),t;case 1:return t=he(t.type,!0),t;default:return""}}function be(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ee:return"Fragment";case ge:return"Portal";case P:return"Profiler";case Se:return"StrictMode";case J:return"Suspense";case F:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case ye:return(t.displayName||"Context")+".Consumer";case Be:return(t._context.displayName||"Context")+".Provider";case _e:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Me:return n=t.displayName||null,n!==null?n:be(t.type)||"Memo";case Ie:n=t._payload,t=t._init;try{return be(t(n))}catch{}}return null}function Y(t){var n=t.type;switch(t.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=n.render,t=t.displayName||t.name||"",n.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return be(n);case 8:return n===Se?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function ue(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function ze(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function qe(t){var n=ze(t)?"checked":"value",s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n),a=""+t[n];if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var c=s.get,u=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(f){a=""+f,u.call(this,f)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(f){a=""+f},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function It(t){t._valueTracker||(t._valueTracker=qe(t))}function St(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var s=n.getValue(),a="";return t&&(a=ze(t)?t.checked?"true":"false":t.value),t=a,t!==s?(n.setValue(t),!0):!1}function At(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Wt(t,n){var s=n.checked;return Q({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:s??t._wrapperState.initialChecked})}function an(t,n){var s=n.defaultValue==null?"":n.defaultValue,a=n.checked!=null?n.checked:n.defaultChecked;s=ue(n.value!=null?n.value:s),t._wrapperState={initialChecked:a,initialValue:s,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function U(t,n){n=n.checked,n!=null&&R(t,"checked",n,!1)}function Te(t,n){U(t,n);var s=ue(n.value),a=n.type;if(s!=null)a==="number"?(s===0&&t.value===""||t.value!=s)&&(t.value=""+s):t.value!==""+s&&(t.value=""+s);else if(a==="submit"||a==="reset"){t.removeAttribute("value");return}n.hasOwnProperty("value")?pt(t,n.type,s):n.hasOwnProperty("defaultValue")&&pt(t,n.type,ue(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(t.defaultChecked=!!n.defaultChecked)}function Ge(t,n,s){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var a=n.type;if(!(a!=="submit"&&a!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+t._wrapperState.initialValue,s||n===t.value||(t.value=n),t.defaultValue=n}s=t.name,s!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,s!==""&&(t.name=s)}function pt(t,n,s){(n!=="number"||At(t.ownerDocument)!==t)&&(s==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+s&&(t.defaultValue=""+s))}var $t=Array.isArray;function jt(t,n,s,a){if(t=t.options,n){n={};for(var c=0;c<s.length;c++)n["$"+s[c]]=!0;for(s=0;s<t.length;s++)c=n.hasOwnProperty("$"+t[s].value),t[s].selected!==c&&(t[s].selected=c),c&&a&&(t[s].defaultSelected=!0)}else{for(s=""+ue(s),n=null,c=0;c<t.length;c++){if(t[c].value===s){t[c].selected=!0,a&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function wn(t,n){if(n.dangerouslySetInnerHTML!=null)throw Error(i(91));return Q({},n,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function at(t,n){var s=n.value;if(s==null){if(s=n.children,n=n.defaultValue,s!=null){if(n!=null)throw Error(i(92));if($t(s)){if(1<s.length)throw Error(i(93));s=s[0]}n=s}n==null&&(n=""),s=n}t._wrapperState={initialValue:ue(s)}}function Cn(t,n){var s=ue(n.value),a=ue(n.defaultValue);s!=null&&(s=""+s,s!==t.value&&(t.value=s),n.defaultValue==null&&t.defaultValue!==s&&(t.defaultValue=s)),a!=null&&(t.defaultValue=""+a)}function Je(t){var n=t.textContent;n===t._wrapperState.initialValue&&n!==""&&n!==null&&(t.value=n)}function Vt(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Mt(t,n){return t==null||t==="http://www.w3.org/1999/xhtml"?Vt(n):t==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var pn,Xt=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,s,a,c){MSApp.execUnsafeLocalFunction(function(){return t(n,s,a,c)})}:t})(function(t,n){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=n;else{for(pn=pn||document.createElement("div"),pn.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=pn.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;n.firstChild;)t.appendChild(n.firstChild)}});function Tt(t,n){if(n){var s=t.firstChild;if(s&&s===t.lastChild&&s.nodeType===3){s.nodeValue=n;return}}t.textContent=n}var Nt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Gn=["Webkit","ms","Moz","O"];Object.keys(Nt).forEach(function(t){Gn.forEach(function(n){n=n+t.charAt(0).toUpperCase()+t.substring(1),Nt[n]=Nt[t]})});function cr(t,n,s){return n==null||typeof n=="boolean"||n===""?"":s||typeof n!="number"||n===0||Nt.hasOwnProperty(t)&&Nt[t]?(""+n).trim():n+"px"}function Ir(t,n){t=t.style;for(var s in n)if(n.hasOwnProperty(s)){var a=s.indexOf("--")===0,c=cr(s,n[s],a);s==="float"&&(s="cssFloat"),a?t.setProperty(s,c):t[s]=c}}var zt=Q({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ur(t,n){if(n){if(zt[t]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(i(137,t));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(i(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(i(61))}if(n.style!=null&&typeof n.style!="object")throw Error(i(62))}}function Ar(t,n){if(t.indexOf("-")===-1)return typeof n.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Xr=null;function et(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var q=null,Ve=null,ot=null;function Eo(t){if(t=Bi(t)){if(typeof q!="function")throw Error(i(280));var n=t.stateNode;n&&(n=nl(n),q(t.stateNode,t.type,n))}}function Jt(t){Ve?ot?ot.push(t):ot=[t]:Ve=t}function Tr(){if(Ve){var t=Ve,n=ot;if(ot=Ve=null,Eo(t),n)for(t=0;t<n.length;t++)Eo(n[t])}}function qn(t,n){return t(n)}function dr(){}var Pr=!1;function pr(t,n,s){if(Pr)return t(n,s);Pr=!0;try{return qn(t,n,s)}finally{Pr=!1,(Ve!==null||ot!==null)&&(dr(),Tr())}}function Mr(t,n){var s=t.stateNode;if(s===null)return null;var a=nl(s);if(a===null)return null;s=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break e;default:t=!1}if(t)return null;if(s&&typeof s!="function")throw Error(i(231,n,typeof s));return s}var Jr=!1;if(g)try{var Kn={};Object.defineProperty(Kn,"passive",{get:function(){Jr=!0}}),window.addEventListener("test",Kn,Kn),window.removeEventListener("test",Kn,Kn)}catch{Jr=!1}function kt(t,n,s,a,c,u,f,b,j){var L=Array.prototype.slice.call(arguments,3);try{n.apply(s,L)}catch(te){this.onError(te)}}var Ln=!1,Yn=null,Zr=!1,fr=null,Sn={onError:function(t){Ln=!0,Yn=t}};function hr(t,n,s,a,c,u,f,b,j){Ln=!1,Yn=null,kt.apply(Sn,arguments)}function rs(t,n,s,a,c,u,f,b,j){if(hr.apply(this,arguments),Ln){if(Ln){var L=Yn;Ln=!1,Yn=null}else throw Error(i(198));Zr||(Zr=!0,fr=L)}}function lt(t){var n=t,s=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(s=n.return),t=n.return;while(t)}return n.tag===3?s:null}function On(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function W(t){if(lt(t)!==t)throw Error(i(188))}function os(t){var n=t.alternate;if(!n){if(n=lt(t),n===null)throw Error(i(188));return n!==t?null:t}for(var s=t,a=n;;){var c=s.return;if(c===null)break;var u=c.alternate;if(u===null){if(a=c.return,a!==null){s=a;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===s)return W(c),t;if(u===a)return W(c),n;u=u.sibling}throw Error(i(188))}if(s.return!==a.return)s=c,a=u;else{for(var f=!1,b=c.child;b;){if(b===s){f=!0,s=c,a=u;break}if(b===a){f=!0,a=c,s=u;break}b=b.sibling}if(!f){for(b=u.child;b;){if(b===s){f=!0,s=u,a=c;break}if(b===a){f=!0,a=u,s=c;break}b=b.sibling}if(!f)throw Error(i(189))}}if(s.alternate!==a)throw Error(i(190))}if(s.tag!==3)throw Error(i(188));return s.stateNode.current===s?t:n}function mr(t){return t=os(t),t!==null?eo(t):null}function eo(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var n=eo(t);if(n!==null)return n;t=t.sibling}return null}var Co=o.unstable_scheduleCallback,Lt=o.unstable_cancelCallback,to=o.unstable_shouldYield,fn=o.unstable_requestPaint,ct=o.unstable_now,hn=o.unstable_getCurrentPriorityLevel,zr=o.unstable_ImmediatePriority,no=o.unstable_UserBlockingPriority,Zt=o.unstable_NormalPriority,$o=o.unstable_LowPriority,Lr=o.unstable_IdlePriority,Qn=null,Ot=null;function gr(t){if(Ot&&typeof Ot.onCommitFiberRoot=="function")try{Ot.onCommitFiberRoot(Qn,t,void 0,(t.current.flags&128)===128)}catch{}}var mn=Math.clz32?Math.clz32:ss,ro=Math.log,ji=Math.LN2;function ss(t){return t>>>=0,t===0?32:31-(ro(t)/ji|0)|0}var Ro=64,Xn=4194304;function Fn(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Dn(t,n){var s=t.pendingLanes;if(s===0)return 0;var a=0,c=t.suspendedLanes,u=t.pingedLanes,f=s&268435455;if(f!==0){var b=f&~c;b!==0?a=Fn(b):(u&=f,u!==0&&(a=Fn(u)))}else f=s&~c,f!==0?a=Fn(f):u!==0&&(a=Fn(u));if(a===0)return 0;if(n!==0&&n!==a&&(n&c)===0&&(c=a&-a,u=n&-n,c>=u||c===16&&(u&4194240)!==0))return n;if((a&4)!==0&&(a|=s&16),n=t.entangledLanes,n!==0)for(t=t.entanglements,n&=a;0<n;)s=31-mn(n),c=1<<s,a|=t[s],n&=~c;return a}function Io(t,n){switch(t){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ni(t,n){for(var s=t.suspendedLanes,a=t.pingedLanes,c=t.expirationTimes,u=t.pendingLanes;0<u;){var f=31-mn(u),b=1<<f,j=c[f];j===-1?((b&s)===0||(b&a)!==0)&&(c[f]=Io(b,n)):j<=n&&(t.expiredLanes|=b),u&=~b}}function xr(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function $n(){var t=Ro;return Ro<<=1,(Ro&4194240)===0&&(Ro=64),t}function is(t){for(var n=[],s=0;31>s;s++)n.push(t);return n}function Jn(t,n,s){t.pendingLanes|=n,n!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,n=31-mn(n),t[n]=s}function Zn(t,n){var s=t.pendingLanes&~n;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=n,t.mutableReadLanes&=n,t.entangledLanes&=n,n=t.entanglements;var a=t.eventTimes;for(t=t.expirationTimes;0<s;){var c=31-mn(s),u=1<<c;n[c]=0,a[c]=-1,t[c]=-1,s&=~u}}function oo(t,n){var s=t.entangledLanes|=n;for(t=t.entanglements;s;){var a=31-mn(s),c=1<<a;c&n|t[a]&n&&(t[a]|=n),s&=~c}}var Xe=0;function so(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var st,Or,Gt,as,Pe,Rn=!1,yr=[],gn=null,ln=null,ft=null,S=new Map,D=new Map,oe=[],Ce="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function He(t,n){switch(t){case"focusin":case"focusout":gn=null;break;case"dragenter":case"dragleave":ln=null;break;case"mouseover":case"mouseout":ft=null;break;case"pointerover":case"pointerout":S.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":D.delete(n.pointerId)}}function Le(t,n,s,a,c,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:s,eventSystemFlags:a,nativeEvent:u,targetContainers:[c]},n!==null&&(n=Bi(n),n!==null&&Or(n)),t):(t.eventSystemFlags|=a,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function le(t,n,s,a,c){switch(n){case"focusin":return gn=Le(gn,t,n,s,a,c),!0;case"dragenter":return ln=Le(ln,t,n,s,a,c),!0;case"mouseover":return ft=Le(ft,t,n,s,a,c),!0;case"pointerover":var u=c.pointerId;return S.set(u,Le(S.get(u)||null,t,n,s,a,c)),!0;case"gotpointercapture":return u=c.pointerId,D.set(u,Le(D.get(u)||null,t,n,s,a,c)),!0}return!1}function Ye(t){var n=ds(t.target);if(n!==null){var s=lt(n);if(s!==null){if(n=s.tag,n===13){if(n=On(s),n!==null){t.blockedOn=n,Pe(t.priority,function(){Gt(s)});return}}else if(n===3&&s.stateNode.current.memoizedState.isDehydrated){t.blockedOn=s.tag===3?s.stateNode.containerInfo:null;return}}}t.blockedOn=null}function nt(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var s=mt(t.domEventName,t.eventSystemFlags,n[0],t.nativeEvent);if(s===null){s=t.nativeEvent;var a=new s.constructor(s.type,s);Xr=a,s.target.dispatchEvent(a),Xr=null}else return n=Bi(s),n!==null&&Or(n),t.blockedOn=s,!1;n.shift()}return!0}function Ue(t,n,s){nt(t)&&s.delete(n)}function ut(){Rn=!1,gn!==null&&nt(gn)&&(gn=null),ln!==null&&nt(ln)&&(ln=null),ft!==null&&nt(ft)&&(ft=null),S.forEach(Ue),D.forEach(Ue)}function xt(t,n){t.blockedOn===n&&(t.blockedOn=null,Rn||(Rn=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,ut)))}function ht(t){function n(c){return xt(c,t)}if(0<yr.length){xt(yr[0],t);for(var s=1;s<yr.length;s++){var a=yr[s];a.blockedOn===t&&(a.blockedOn=null)}}for(gn!==null&&xt(gn,t),ln!==null&&xt(ln,t),ft!==null&&xt(ft,t),S.forEach(n),D.forEach(n),s=0;s<oe.length;s++)a=oe[s],a.blockedOn===t&&(a.blockedOn=null);for(;0<oe.length&&(s=oe[0],s.blockedOn===null);)Ye(s),s.blockedOn===null&&oe.shift()}var cn=fe.ReactCurrentBatchConfig,Bn=!0;function dt(t,n,s,a){var c=Xe,u=cn.transition;cn.transition=null;try{Xe=1,io(t,n,s,a)}finally{Xe=c,cn.transition=u}}function Ao(t,n,s,a){var c=Xe,u=cn.transition;cn.transition=null;try{Xe=4,io(t,n,s,a)}finally{Xe=c,cn.transition=u}}function io(t,n,s,a){if(Bn){var c=mt(t,n,s,a);if(c===null)Wc(t,n,a,ao,s),He(t,a);else if(le(c,t,n,s,a))a.stopPropagation();else if(He(t,a),n&4&&-1<Ce.indexOf(t)){for(;c!==null;){var u=Bi(c);if(u!==null&&st(u),u=mt(t,n,s,a),u===null&&Wc(t,n,a,ao,s),u===c)break;c=u}c!==null&&a.stopPropagation()}else Wc(t,n,a,null,s)}}var ao=null;function mt(t,n,s,a){if(ao=null,t=et(a),t=ds(t),t!==null)if(n=lt(t),n===null)t=null;else if(s=n.tag,s===13){if(t=On(n),t!==null)return t;t=null}else if(s===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null);return ao=t,null}function en(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(hn()){case zr:return 1;case no:return 4;case Zt:case $o:return 16;case Lr:return 536870912;default:return 16}default:return 16}}var Hn=null,To=null,Fr=null;function Ts(){if(Fr)return Fr;var t,n=To,s=n.length,a,c="value"in Hn?Hn.value:Hn.textContent,u=c.length;for(t=0;t<s&&n[t]===c[t];t++);var f=s-t;for(a=1;a<=f&&n[s-a]===c[u-a];a++);return Fr=c.slice(t,1<a?1-a:void 0)}function lo(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function ls(){return!0}function br(){return!1}function tn(t){function n(s,a,c,u,f){this._reactName=s,this._targetInst=c,this.type=a,this.nativeEvent=u,this.target=f,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(s=t[b],this[b]=s?s(u):u[b]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?ls:br,this.isPropagationStopped=br,this}return Q(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var s=this.nativeEvent;s&&(s.preventDefault?s.preventDefault():typeof s.returnValue!="unknown"&&(s.returnValue=!1),this.isDefaultPrevented=ls)},stopPropagation:function(){var s=this.nativeEvent;s&&(s.stopPropagation?s.stopPropagation():typeof s.cancelBubble!="unknown"&&(s.cancelBubble=!0),this.isPropagationStopped=ls)},persist:function(){},isPersistent:ls}),n}var co={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ki=tn(co),cs=Q({},co,{view:0,detail:0}),Rc=tn(cs),_i,us,Dr,Ps=Q({},cs,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:zs,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Dr&&(Dr&&t.type==="mousemove"?(_i=t.screenX-Dr.screenX,us=t.screenY-Dr.screenY):us=_i=0,Dr=t),_i)},movementY:function(t){return"movementY"in t?t.movementY:us}}),Ei=tn(Ps),Ic=Q({},Ps,{dataTransfer:0}),Ac=tn(Ic),Ra=Q({},cs,{relatedTarget:0}),Ms=tn(Ra),Ia=Q({},co,{animationName:0,elapsedTime:0,pseudoElement:0}),Tc=tn(Ia),Aa=Q({},co,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Pc=tn(Aa),Mc=Q({},co,{data:0}),Ta=tn(Mc),zc={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Pa={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ma={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function za(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Ma[t])?!!n[t]:!1}function zs(){return za}var La=Q({},cs,{key:function(t){if(t.key){var n=zc[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=lo(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Pa[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:zs,charCode:function(t){return t.type==="keypress"?lo(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?lo(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Oa=tn(La),Fa=Q({},Ps,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ci=tn(Fa),Da=Q({},cs,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:zs}),Ba=tn(Da),Ha=Q({},co,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ua=tn(Ha),Wa=Q({},Ps,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Va=tn(Wa),Ga=[9,13,27,32],Ls=g&&"CompositionEvent"in window,Po=null;g&&"documentMode"in document&&(Po=document.documentMode);var qa=g&&"TextEvent"in window&&!Po,$i=g&&(!Ls||Po&&8<Po&&11>=Po),Ri=" ",Ii=!1;function Ai(t,n){switch(t){case"keyup":return Ga.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ti(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var uo=!1;function Ka(t,n){switch(t){case"compositionend":return Ti(n);case"keypress":return n.which!==32?null:(Ii=!0,Ri);case"textInput":return t=n.data,t===Ri&&Ii?null:t;default:return null}}function h(t,n){if(uo)return t==="compositionend"||!Ls&&Ai(t,n)?(t=Ts(),Fr=To=Hn=null,uo=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return $i&&n.locale!=="ko"?null:n.data;default:return null}}var I={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function y(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!I[t.type]:n==="textarea"}function z(t,n,s,a){Jt(a),n=Za(n,"onChange"),0<n.length&&(s=new ki("onChange","change",null,s,a),t.push({event:s,listeners:n}))}var V=null,xe=null;function we(t){Tp(t,0)}function nn(t){var n=Us(t);if(St(n))return t}function Ft(t,n){if(t==="change")return n}var Dt=!1;if(g){var Br;if(g){var Hr="oninput"in document;if(!Hr){var Mo=document.createElement("div");Mo.setAttribute("oninput","return;"),Hr=typeof Mo.oninput=="function"}Br=Hr}else Br=!1;Dt=Br&&(!document.documentMode||9<document.documentMode)}function Ya(){V&&(V.detachEvent("onpropertychange",po),xe=V=null)}function po(t){if(t.propertyName==="value"&&nn(xe)){var n=[];z(n,xe,t,et(t)),pr(we,n)}}function Os(t,n,s){t==="focusin"?(Ya(),V=n,xe=s,V.attachEvent("onpropertychange",po)):t==="focusout"&&Ya()}function Pi(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return nn(xe)}function Og(t,n){if(t==="click")return nn(n)}function Fg(t,n){if(t==="input"||t==="change")return nn(n)}function Dg(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var vr=typeof Object.is=="function"?Object.is:Dg;function Mi(t,n){if(vr(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var s=Object.keys(t),a=Object.keys(n);if(s.length!==a.length)return!1;for(a=0;a<s.length;a++){var c=s[a];if(!x.call(n,c)||!vr(t[c],n[c]))return!1}return!0}function vp(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function wp(t,n){var s=vp(t);t=0;for(var a;s;){if(s.nodeType===3){if(a=t+s.textContent.length,t<=n&&a>=n)return{node:s,offset:n-t};t=a}e:{for(;s;){if(s.nextSibling){s=s.nextSibling;break e}s=s.parentNode}s=void 0}s=vp(s)}}function Sp(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Sp(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function jp(){for(var t=window,n=At();n instanceof t.HTMLIFrameElement;){try{var s=typeof n.contentWindow.location.href=="string"}catch{s=!1}if(s)t=n.contentWindow;else break;n=At(t.document)}return n}function Lc(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}function Bg(t){var n=jp(),s=t.focusedElem,a=t.selectionRange;if(n!==s&&s&&s.ownerDocument&&Sp(s.ownerDocument.documentElement,s)){if(a!==null&&Lc(s)){if(n=a.start,t=a.end,t===void 0&&(t=n),"selectionStart"in s)s.selectionStart=n,s.selectionEnd=Math.min(t,s.value.length);else if(t=(n=s.ownerDocument||document)&&n.defaultView||window,t.getSelection){t=t.getSelection();var c=s.textContent.length,u=Math.min(a.start,c);a=a.end===void 0?u:Math.min(a.end,c),!t.extend&&u>a&&(c=a,a=u,u=c),c=wp(s,u);var f=wp(s,a);c&&f&&(t.rangeCount!==1||t.anchorNode!==c.node||t.anchorOffset!==c.offset||t.focusNode!==f.node||t.focusOffset!==f.offset)&&(n=n.createRange(),n.setStart(c.node,c.offset),t.removeAllRanges(),u>a?(t.addRange(n),t.extend(f.node,f.offset)):(n.setEnd(f.node,f.offset),t.addRange(n)))}}for(n=[],t=s;t=t.parentNode;)t.nodeType===1&&n.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<n.length;s++)t=n[s],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Hg=g&&"documentMode"in document&&11>=document.documentMode,Fs=null,Oc=null,zi=null,Fc=!1;function Np(t,n,s){var a=s.window===s?s.document:s.nodeType===9?s:s.ownerDocument;Fc||Fs==null||Fs!==At(a)||(a=Fs,"selectionStart"in a&&Lc(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),zi&&Mi(zi,a)||(zi=a,a=Za(Oc,"onSelect"),0<a.length&&(n=new ki("onSelect","select",null,n,s),t.push({event:n,listeners:a}),n.target=Fs)))}function Qa(t,n){var s={};return s[t.toLowerCase()]=n.toLowerCase(),s["Webkit"+t]="webkit"+n,s["Moz"+t]="moz"+n,s}var Ds={animationend:Qa("Animation","AnimationEnd"),animationiteration:Qa("Animation","AnimationIteration"),animationstart:Qa("Animation","AnimationStart"),transitionend:Qa("Transition","TransitionEnd")},Dc={},kp={};g&&(kp=document.createElement("div").style,"AnimationEvent"in window||(delete Ds.animationend.animation,delete Ds.animationiteration.animation,delete Ds.animationstart.animation),"TransitionEvent"in window||delete Ds.transitionend.transition);function Xa(t){if(Dc[t])return Dc[t];if(!Ds[t])return t;var n=Ds[t],s;for(s in n)if(n.hasOwnProperty(s)&&s in kp)return Dc[t]=n[s];return t}var _p=Xa("animationend"),Ep=Xa("animationiteration"),Cp=Xa("animationstart"),$p=Xa("transitionend"),Rp=new Map,Ip="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function zo(t,n){Rp.set(t,n),p(n,[t])}for(var Bc=0;Bc<Ip.length;Bc++){var Hc=Ip[Bc],Ug=Hc.toLowerCase(),Wg=Hc[0].toUpperCase()+Hc.slice(1);zo(Ug,"on"+Wg)}zo(_p,"onAnimationEnd"),zo(Ep,"onAnimationIteration"),zo(Cp,"onAnimationStart"),zo("dblclick","onDoubleClick"),zo("focusin","onFocus"),zo("focusout","onBlur"),zo($p,"onTransitionEnd"),m("onMouseEnter",["mouseout","mouseover"]),m("onMouseLeave",["mouseout","mouseover"]),m("onPointerEnter",["pointerout","pointerover"]),m("onPointerLeave",["pointerout","pointerover"]),p("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),p("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),p("onBeforeInput",["compositionend","keypress","textInput","paste"]),p("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Li="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Vg=new Set("cancel close invalid load scroll toggle".split(" ").concat(Li));function Ap(t,n,s){var a=t.type||"unknown-event";t.currentTarget=s,rs(a,n,void 0,t),t.currentTarget=null}function Tp(t,n){n=(n&4)!==0;for(var s=0;s<t.length;s++){var a=t[s],c=a.event;a=a.listeners;e:{var u=void 0;if(n)for(var f=a.length-1;0<=f;f--){var b=a[f],j=b.instance,L=b.currentTarget;if(b=b.listener,j!==u&&c.isPropagationStopped())break e;Ap(c,b,L),u=j}else for(f=0;f<a.length;f++){if(b=a[f],j=b.instance,L=b.currentTarget,b=b.listener,j!==u&&c.isPropagationStopped())break e;Ap(c,b,L),u=j}}}if(Zr)throw t=fr,Zr=!1,fr=null,t}function yt(t,n){var s=n[Qc];s===void 0&&(s=n[Qc]=new Set);var a=t+"__bubble";s.has(a)||(Pp(n,t,2,!1),s.add(a))}function Uc(t,n,s){var a=0;n&&(a|=4),Pp(s,t,a,n)}var Ja="_reactListening"+Math.random().toString(36).slice(2);function Oi(t){if(!t[Ja]){t[Ja]=!0,l.forEach(function(s){s!=="selectionchange"&&(Vg.has(s)||Uc(s,!1,t),Uc(s,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Ja]||(n[Ja]=!0,Uc("selectionchange",!1,n))}}function Pp(t,n,s,a){switch(en(n)){case 1:var c=dt;break;case 4:c=Ao;break;default:c=io}s=c.bind(null,n,s,t),c=void 0,!Jr||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),a?c!==void 0?t.addEventListener(n,s,{capture:!0,passive:c}):t.addEventListener(n,s,!0):c!==void 0?t.addEventListener(n,s,{passive:c}):t.addEventListener(n,s,!1)}function Wc(t,n,s,a,c){var u=a;if((n&1)===0&&(n&2)===0&&a!==null)e:for(;;){if(a===null)return;var f=a.tag;if(f===3||f===4){var b=a.stateNode.containerInfo;if(b===c||b.nodeType===8&&b.parentNode===c)break;if(f===4)for(f=a.return;f!==null;){var j=f.tag;if((j===3||j===4)&&(j=f.stateNode.containerInfo,j===c||j.nodeType===8&&j.parentNode===c))return;f=f.return}for(;b!==null;){if(f=ds(b),f===null)return;if(j=f.tag,j===5||j===6){a=u=f;continue e}b=b.parentNode}}a=a.return}pr(function(){var L=u,te=et(s),re=[];e:{var Z=Rp.get(t);if(Z!==void 0){var ve=ki,ke=t;switch(t){case"keypress":if(lo(s)===0)break e;case"keydown":case"keyup":ve=Oa;break;case"focusin":ke="focus",ve=Ms;break;case"focusout":ke="blur",ve=Ms;break;case"beforeblur":case"afterblur":ve=Ms;break;case"click":if(s.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ve=Ei;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ve=Ac;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ve=Ba;break;case _p:case Ep:case Cp:ve=Tc;break;case $p:ve=Ua;break;case"scroll":ve=Rc;break;case"wheel":ve=Va;break;case"copy":case"cut":case"paste":ve=Pc;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ve=Ci}var Ee=(n&4)!==0,Pt=!Ee&&t==="scroll",A=Ee?Z!==null?Z+"Capture":null:Z;Ee=[];for(var _=L,M;_!==null;){M=_;var ce=M.stateNode;if(M.tag===5&&ce!==null&&(M=ce,A!==null&&(ce=Mr(_,A),ce!=null&&Ee.push(Fi(_,ce,M)))),Pt)break;_=_.return}0<Ee.length&&(Z=new ve(Z,ke,null,s,te),re.push({event:Z,listeners:Ee}))}}if((n&7)===0){e:{if(Z=t==="mouseover"||t==="pointerover",ve=t==="mouseout"||t==="pointerout",Z&&s!==Xr&&(ke=s.relatedTarget||s.fromElement)&&(ds(ke)||ke[fo]))break e;if((ve||Z)&&(Z=te.window===te?te:(Z=te.ownerDocument)?Z.defaultView||Z.parentWindow:window,ve?(ke=s.relatedTarget||s.toElement,ve=L,ke=ke?ds(ke):null,ke!==null&&(Pt=lt(ke),ke!==Pt||ke.tag!==5&&ke.tag!==6)&&(ke=null)):(ve=null,ke=L),ve!==ke)){if(Ee=Ei,ce="onMouseLeave",A="onMouseEnter",_="mouse",(t==="pointerout"||t==="pointerover")&&(Ee=Ci,ce="onPointerLeave",A="onPointerEnter",_="pointer"),Pt=ve==null?Z:Us(ve),M=ke==null?Z:Us(ke),Z=new Ee(ce,_+"leave",ve,s,te),Z.target=Pt,Z.relatedTarget=M,ce=null,ds(te)===L&&(Ee=new Ee(A,_+"enter",ke,s,te),Ee.target=M,Ee.relatedTarget=Pt,ce=Ee),Pt=ce,ve&&ke)t:{for(Ee=ve,A=ke,_=0,M=Ee;M;M=Bs(M))_++;for(M=0,ce=A;ce;ce=Bs(ce))M++;for(;0<_-M;)Ee=Bs(Ee),_--;for(;0<M-_;)A=Bs(A),M--;for(;_--;){if(Ee===A||A!==null&&Ee===A.alternate)break t;Ee=Bs(Ee),A=Bs(A)}Ee=null}else Ee=null;ve!==null&&Mp(re,Z,ve,Ee,!1),ke!==null&&Pt!==null&&Mp(re,Pt,ke,Ee,!0)}}e:{if(Z=L?Us(L):window,ve=Z.nodeName&&Z.nodeName.toLowerCase(),ve==="select"||ve==="input"&&Z.type==="file")var $e=Ft;else if(y(Z))if(Dt)$e=Fg;else{$e=Pi;var Fe=Os}else(ve=Z.nodeName)&&ve.toLowerCase()==="input"&&(Z.type==="checkbox"||Z.type==="radio")&&($e=Og);if($e&&($e=$e(t,L))){z(re,$e,s,te);break e}Fe&&Fe(t,Z,L),t==="focusout"&&(Fe=Z._wrapperState)&&Fe.controlled&&Z.type==="number"&&pt(Z,"number",Z.value)}switch(Fe=L?Us(L):window,t){case"focusin":(y(Fe)||Fe.contentEditable==="true")&&(Fs=Fe,Oc=L,zi=null);break;case"focusout":zi=Oc=Fs=null;break;case"mousedown":Fc=!0;break;case"contextmenu":case"mouseup":case"dragend":Fc=!1,Np(re,s,te);break;case"selectionchange":if(Hg)break;case"keydown":case"keyup":Np(re,s,te)}var De;if(Ls)e:{switch(t){case"compositionstart":var We="onCompositionStart";break e;case"compositionend":We="onCompositionEnd";break e;case"compositionupdate":We="onCompositionUpdate";break e}We=void 0}else uo?Ai(t,s)&&(We="onCompositionEnd"):t==="keydown"&&s.keyCode===229&&(We="onCompositionStart");We&&($i&&s.locale!=="ko"&&(uo||We!=="onCompositionStart"?We==="onCompositionEnd"&&uo&&(De=Ts()):(Hn=te,To="value"in Hn?Hn.value:Hn.textContent,uo=!0)),Fe=Za(L,We),0<Fe.length&&(We=new Ta(We,t,null,s,te),re.push({event:We,listeners:Fe}),De?We.data=De:(De=Ti(s),De!==null&&(We.data=De)))),(De=qa?Ka(t,s):h(t,s))&&(L=Za(L,"onBeforeInput"),0<L.length&&(te=new Ta("onBeforeInput","beforeinput",null,s,te),re.push({event:te,listeners:L}),te.data=De))}Tp(re,n)})}function Fi(t,n,s){return{instance:t,listener:n,currentTarget:s}}function Za(t,n){for(var s=n+"Capture",a=[];t!==null;){var c=t,u=c.stateNode;c.tag===5&&u!==null&&(c=u,u=Mr(t,s),u!=null&&a.unshift(Fi(t,u,c)),u=Mr(t,n),u!=null&&a.push(Fi(t,u,c))),t=t.return}return a}function Bs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Mp(t,n,s,a,c){for(var u=n._reactName,f=[];s!==null&&s!==a;){var b=s,j=b.alternate,L=b.stateNode;if(j!==null&&j===a)break;b.tag===5&&L!==null&&(b=L,c?(j=Mr(s,u),j!=null&&f.unshift(Fi(s,j,b))):c||(j=Mr(s,u),j!=null&&f.push(Fi(s,j,b)))),s=s.return}f.length!==0&&t.push({event:n,listeners:f})}var Gg=/\r\n?/g,qg=/\u0000|\uFFFD/g;function zp(t){return(typeof t=="string"?t:""+t).replace(Gg,`
`).replace(qg,"")}function el(t,n,s){if(n=zp(n),zp(t)!==n&&s)throw Error(i(425))}function tl(){}var Vc=null,Gc=null;function qc(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Kc=typeof setTimeout=="function"?setTimeout:void 0,Kg=typeof clearTimeout=="function"?clearTimeout:void 0,Lp=typeof Promise=="function"?Promise:void 0,Yg=typeof queueMicrotask=="function"?queueMicrotask:typeof Lp<"u"?function(t){return Lp.resolve(null).then(t).catch(Qg)}:Kc;function Qg(t){setTimeout(function(){throw t})}function Yc(t,n){var s=n,a=0;do{var c=s.nextSibling;if(t.removeChild(s),c&&c.nodeType===8)if(s=c.data,s==="/$"){if(a===0){t.removeChild(c),ht(n);return}a--}else s!=="$"&&s!=="$?"&&s!=="$!"||a++;s=c}while(s);ht(n)}function Lo(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return t}function Op(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var s=t.data;if(s==="$"||s==="$!"||s==="$?"){if(n===0)return t;n--}else s==="/$"&&n++}t=t.previousSibling}return null}var Hs=Math.random().toString(36).slice(2),Ur="__reactFiber$"+Hs,Di="__reactProps$"+Hs,fo="__reactContainer$"+Hs,Qc="__reactEvents$"+Hs,Xg="__reactListeners$"+Hs,Jg="__reactHandles$"+Hs;function ds(t){var n=t[Ur];if(n)return n;for(var s=t.parentNode;s;){if(n=s[fo]||s[Ur]){if(s=n.alternate,n.child!==null||s!==null&&s.child!==null)for(t=Op(t);t!==null;){if(s=t[Ur])return s;t=Op(t)}return n}t=s,s=t.parentNode}return null}function Bi(t){return t=t[Ur]||t[fo],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Us(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(i(33))}function nl(t){return t[Di]||null}var Xc=[],Ws=-1;function Oo(t){return{current:t}}function bt(t){0>Ws||(t.current=Xc[Ws],Xc[Ws]=null,Ws--)}function gt(t,n){Ws++,Xc[Ws]=t.current,t.current=n}var Fo={},xn=Oo(Fo),In=Oo(!1),ps=Fo;function Vs(t,n){var s=t.type.contextTypes;if(!s)return Fo;var a=t.stateNode;if(a&&a.__reactInternalMemoizedUnmaskedChildContext===n)return a.__reactInternalMemoizedMaskedChildContext;var c={},u;for(u in s)c[u]=n[u];return a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=n,t.__reactInternalMemoizedMaskedChildContext=c),c}function An(t){return t=t.childContextTypes,t!=null}function rl(){bt(In),bt(xn)}function Fp(t,n,s){if(xn.current!==Fo)throw Error(i(168));gt(xn,n),gt(In,s)}function Dp(t,n,s){var a=t.stateNode;if(n=n.childContextTypes,typeof a.getChildContext!="function")return s;a=a.getChildContext();for(var c in a)if(!(c in n))throw Error(i(108,Y(t)||"Unknown",c));return Q({},s,a)}function ol(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Fo,ps=xn.current,gt(xn,t),gt(In,In.current),!0}function Bp(t,n,s){var a=t.stateNode;if(!a)throw Error(i(169));s?(t=Dp(t,n,ps),a.__reactInternalMemoizedMergedChildContext=t,bt(In),bt(xn),gt(xn,t)):bt(In),gt(In,s)}var ho=null,sl=!1,Jc=!1;function Hp(t){ho===null?ho=[t]:ho.push(t)}function Zg(t){sl=!0,Hp(t)}function Do(){if(!Jc&&ho!==null){Jc=!0;var t=0,n=Xe;try{var s=ho;for(Xe=1;t<s.length;t++){var a=s[t];do a=a(!0);while(a!==null)}ho=null,sl=!1}catch(c){throw ho!==null&&(ho=ho.slice(t+1)),Co(zr,Do),c}finally{Xe=n,Jc=!1}}return null}var Gs=[],qs=0,il=null,al=0,er=[],tr=0,fs=null,mo=1,go="";function hs(t,n){Gs[qs++]=al,Gs[qs++]=il,il=t,al=n}function Up(t,n,s){er[tr++]=mo,er[tr++]=go,er[tr++]=fs,fs=t;var a=mo;t=go;var c=32-mn(a)-1;a&=~(1<<c),s+=1;var u=32-mn(n)+c;if(30<u){var f=c-c%5;u=(a&(1<<f)-1).toString(32),a>>=f,c-=f,mo=1<<32-mn(n)+c|s<<c|a,go=u+t}else mo=1<<u|s<<c|a,go=t}function Zc(t){t.return!==null&&(hs(t,1),Up(t,1,0))}function eu(t){for(;t===il;)il=Gs[--qs],Gs[qs]=null,al=Gs[--qs],Gs[qs]=null;for(;t===fs;)fs=er[--tr],er[tr]=null,go=er[--tr],er[tr]=null,mo=er[--tr],er[tr]=null}var Un=null,Wn=null,wt=!1,wr=null;function Wp(t,n){var s=sr(5,null,null,0);s.elementType="DELETED",s.stateNode=n,s.return=t,n=t.deletions,n===null?(t.deletions=[s],t.flags|=16):n.push(s)}function Vp(t,n){switch(t.tag){case 5:var s=t.type;return n=n.nodeType!==1||s.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(t.stateNode=n,Un=t,Wn=Lo(n.firstChild),!0):!1;case 6:return n=t.pendingProps===""||n.nodeType!==3?null:n,n!==null?(t.stateNode=n,Un=t,Wn=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(s=fs!==null?{id:mo,overflow:go}:null,t.memoizedState={dehydrated:n,treeContext:s,retryLane:1073741824},s=sr(18,null,null,0),s.stateNode=n,s.return=t,t.child=s,Un=t,Wn=null,!0):!1;default:return!1}}function tu(t){return(t.mode&1)!==0&&(t.flags&128)===0}function nu(t){if(wt){var n=Wn;if(n){var s=n;if(!Vp(t,n)){if(tu(t))throw Error(i(418));n=Lo(s.nextSibling);var a=Un;n&&Vp(t,n)?Wp(a,s):(t.flags=t.flags&-4097|2,wt=!1,Un=t)}}else{if(tu(t))throw Error(i(418));t.flags=t.flags&-4097|2,wt=!1,Un=t}}}function Gp(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Un=t}function ll(t){if(t!==Un)return!1;if(!wt)return Gp(t),wt=!0,!1;var n;if((n=t.tag!==3)&&!(n=t.tag!==5)&&(n=t.type,n=n!=="head"&&n!=="body"&&!qc(t.type,t.memoizedProps)),n&&(n=Wn)){if(tu(t))throw qp(),Error(i(418));for(;n;)Wp(t,n),n=Lo(n.nextSibling)}if(Gp(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(i(317));e:{for(t=t.nextSibling,n=0;t;){if(t.nodeType===8){var s=t.data;if(s==="/$"){if(n===0){Wn=Lo(t.nextSibling);break e}n--}else s!=="$"&&s!=="$!"&&s!=="$?"||n++}t=t.nextSibling}Wn=null}}else Wn=Un?Lo(t.stateNode.nextSibling):null;return!0}function qp(){for(var t=Wn;t;)t=Lo(t.nextSibling)}function Ks(){Wn=Un=null,wt=!1}function ru(t){wr===null?wr=[t]:wr.push(t)}var ex=fe.ReactCurrentBatchConfig;function Hi(t,n,s){if(t=s.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(s._owner){if(s=s._owner,s){if(s.tag!==1)throw Error(i(309));var a=s.stateNode}if(!a)throw Error(i(147,t));var c=a,u=""+t;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===u?n.ref:(n=function(f){var b=c.refs;f===null?delete b[u]:b[u]=f},n._stringRef=u,n)}if(typeof t!="string")throw Error(i(284));if(!s._owner)throw Error(i(290,t))}return t}function cl(t,n){throw t=Object.prototype.toString.call(n),Error(i(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t))}function Kp(t){var n=t._init;return n(t._payload)}function Yp(t){function n(A,_){if(t){var M=A.deletions;M===null?(A.deletions=[_],A.flags|=16):M.push(_)}}function s(A,_){if(!t)return null;for(;_!==null;)n(A,_),_=_.sibling;return null}function a(A,_){for(A=new Map;_!==null;)_.key!==null?A.set(_.key,_):A.set(_.index,_),_=_.sibling;return A}function c(A,_){return A=Ko(A,_),A.index=0,A.sibling=null,A}function u(A,_,M){return A.index=M,t?(M=A.alternate,M!==null?(M=M.index,M<_?(A.flags|=2,_):M):(A.flags|=2,_)):(A.flags|=1048576,_)}function f(A){return t&&A.alternate===null&&(A.flags|=2),A}function b(A,_,M,ce){return _===null||_.tag!==6?(_=Ku(M,A.mode,ce),_.return=A,_):(_=c(_,M),_.return=A,_)}function j(A,_,M,ce){var $e=M.type;return $e===ee?te(A,_,M.props.children,ce,M.key):_!==null&&(_.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===Ie&&Kp($e)===_.type)?(ce=c(_,M.props),ce.ref=Hi(A,_,M),ce.return=A,ce):(ce=Tl(M.type,M.key,M.props,null,A.mode,ce),ce.ref=Hi(A,_,M),ce.return=A,ce)}function L(A,_,M,ce){return _===null||_.tag!==4||_.stateNode.containerInfo!==M.containerInfo||_.stateNode.implementation!==M.implementation?(_=Yu(M,A.mode,ce),_.return=A,_):(_=c(_,M.children||[]),_.return=A,_)}function te(A,_,M,ce,$e){return _===null||_.tag!==7?(_=Ss(M,A.mode,ce,$e),_.return=A,_):(_=c(_,M),_.return=A,_)}function re(A,_,M){if(typeof _=="string"&&_!==""||typeof _=="number")return _=Ku(""+_,A.mode,M),_.return=A,_;if(typeof _=="object"&&_!==null){switch(_.$$typeof){case ne:return M=Tl(_.type,_.key,_.props,null,A.mode,M),M.ref=Hi(A,null,_),M.return=A,M;case ge:return _=Yu(_,A.mode,M),_.return=A,_;case Ie:var ce=_._init;return re(A,ce(_._payload),M)}if($t(_)||C(_))return _=Ss(_,A.mode,M,null),_.return=A,_;cl(A,_)}return null}function Z(A,_,M,ce){var $e=_!==null?_.key:null;if(typeof M=="string"&&M!==""||typeof M=="number")return $e!==null?null:b(A,_,""+M,ce);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case ne:return M.key===$e?j(A,_,M,ce):null;case ge:return M.key===$e?L(A,_,M,ce):null;case Ie:return $e=M._init,Z(A,_,$e(M._payload),ce)}if($t(M)||C(M))return $e!==null?null:te(A,_,M,ce,null);cl(A,M)}return null}function ve(A,_,M,ce,$e){if(typeof ce=="string"&&ce!==""||typeof ce=="number")return A=A.get(M)||null,b(_,A,""+ce,$e);if(typeof ce=="object"&&ce!==null){switch(ce.$$typeof){case ne:return A=A.get(ce.key===null?M:ce.key)||null,j(_,A,ce,$e);case ge:return A=A.get(ce.key===null?M:ce.key)||null,L(_,A,ce,$e);case Ie:var Fe=ce._init;return ve(A,_,M,Fe(ce._payload),$e)}if($t(ce)||C(ce))return A=A.get(M)||null,te(_,A,ce,$e,null);cl(_,ce)}return null}function ke(A,_,M,ce){for(var $e=null,Fe=null,De=_,We=_=0,sn=null;De!==null&&We<M.length;We++){De.index>We?(sn=De,De=null):sn=De.sibling;var rt=Z(A,De,M[We],ce);if(rt===null){De===null&&(De=sn);break}t&&De&&rt.alternate===null&&n(A,De),_=u(rt,_,We),Fe===null?$e=rt:Fe.sibling=rt,Fe=rt,De=sn}if(We===M.length)return s(A,De),wt&&hs(A,We),$e;if(De===null){for(;We<M.length;We++)De=re(A,M[We],ce),De!==null&&(_=u(De,_,We),Fe===null?$e=De:Fe.sibling=De,Fe=De);return wt&&hs(A,We),$e}for(De=a(A,De);We<M.length;We++)sn=ve(De,A,We,M[We],ce),sn!==null&&(t&&sn.alternate!==null&&De.delete(sn.key===null?We:sn.key),_=u(sn,_,We),Fe===null?$e=sn:Fe.sibling=sn,Fe=sn);return t&&De.forEach(function(Yo){return n(A,Yo)}),wt&&hs(A,We),$e}function Ee(A,_,M,ce){var $e=C(M);if(typeof $e!="function")throw Error(i(150));if(M=$e.call(M),M==null)throw Error(i(151));for(var Fe=$e=null,De=_,We=_=0,sn=null,rt=M.next();De!==null&&!rt.done;We++,rt=M.next()){De.index>We?(sn=De,De=null):sn=De.sibling;var Yo=Z(A,De,rt.value,ce);if(Yo===null){De===null&&(De=sn);break}t&&De&&Yo.alternate===null&&n(A,De),_=u(Yo,_,We),Fe===null?$e=Yo:Fe.sibling=Yo,Fe=Yo,De=sn}if(rt.done)return s(A,De),wt&&hs(A,We),$e;if(De===null){for(;!rt.done;We++,rt=M.next())rt=re(A,rt.value,ce),rt!==null&&(_=u(rt,_,We),Fe===null?$e=rt:Fe.sibling=rt,Fe=rt);return wt&&hs(A,We),$e}for(De=a(A,De);!rt.done;We++,rt=M.next())rt=ve(De,A,We,rt.value,ce),rt!==null&&(t&&rt.alternate!==null&&De.delete(rt.key===null?We:rt.key),_=u(rt,_,We),Fe===null?$e=rt:Fe.sibling=rt,Fe=rt);return t&&De.forEach(function(Tx){return n(A,Tx)}),wt&&hs(A,We),$e}function Pt(A,_,M,ce){if(typeof M=="object"&&M!==null&&M.type===ee&&M.key===null&&(M=M.props.children),typeof M=="object"&&M!==null){switch(M.$$typeof){case ne:e:{for(var $e=M.key,Fe=_;Fe!==null;){if(Fe.key===$e){if($e=M.type,$e===ee){if(Fe.tag===7){s(A,Fe.sibling),_=c(Fe,M.props.children),_.return=A,A=_;break e}}else if(Fe.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===Ie&&Kp($e)===Fe.type){s(A,Fe.sibling),_=c(Fe,M.props),_.ref=Hi(A,Fe,M),_.return=A,A=_;break e}s(A,Fe);break}else n(A,Fe);Fe=Fe.sibling}M.type===ee?(_=Ss(M.props.children,A.mode,ce,M.key),_.return=A,A=_):(ce=Tl(M.type,M.key,M.props,null,A.mode,ce),ce.ref=Hi(A,_,M),ce.return=A,A=ce)}return f(A);case ge:e:{for(Fe=M.key;_!==null;){if(_.key===Fe)if(_.tag===4&&_.stateNode.containerInfo===M.containerInfo&&_.stateNode.implementation===M.implementation){s(A,_.sibling),_=c(_,M.children||[]),_.return=A,A=_;break e}else{s(A,_);break}else n(A,_);_=_.sibling}_=Yu(M,A.mode,ce),_.return=A,A=_}return f(A);case Ie:return Fe=M._init,Pt(A,_,Fe(M._payload),ce)}if($t(M))return ke(A,_,M,ce);if(C(M))return Ee(A,_,M,ce);cl(A,M)}return typeof M=="string"&&M!==""||typeof M=="number"?(M=""+M,_!==null&&_.tag===6?(s(A,_.sibling),_=c(_,M),_.return=A,A=_):(s(A,_),_=Ku(M,A.mode,ce),_.return=A,A=_),f(A)):s(A,_)}return Pt}var Ys=Yp(!0),Qp=Yp(!1),ul=Oo(null),dl=null,Qs=null,ou=null;function su(){ou=Qs=dl=null}function iu(t){var n=ul.current;bt(ul),t._currentValue=n}function au(t,n,s){for(;t!==null;){var a=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),t===s)break;t=t.return}}function Xs(t,n){dl=t,ou=Qs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&n)!==0&&(Tn=!0),t.firstContext=null)}function nr(t){var n=t._currentValue;if(ou!==t)if(t={context:t,memoizedValue:n,next:null},Qs===null){if(dl===null)throw Error(i(308));Qs=t,dl.dependencies={lanes:0,firstContext:t}}else Qs=Qs.next=t;return n}var ms=null;function lu(t){ms===null?ms=[t]:ms.push(t)}function Xp(t,n,s,a){var c=n.interleaved;return c===null?(s.next=s,lu(n)):(s.next=c.next,c.next=s),n.interleaved=s,xo(t,a)}function xo(t,n){t.lanes|=n;var s=t.alternate;for(s!==null&&(s.lanes|=n),s=t,t=t.return;t!==null;)t.childLanes|=n,s=t.alternate,s!==null&&(s.childLanes|=n),s=t,t=t.return;return s.tag===3?s.stateNode:null}var Bo=!1;function cu(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Jp(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function yo(t,n){return{eventTime:t,lane:n,tag:0,payload:null,callback:null,next:null}}function Ho(t,n,s){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(tt&2)!==0){var c=a.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),a.pending=n,xo(t,s)}return c=a.interleaved,c===null?(n.next=n,lu(a)):(n.next=c.next,c.next=n),a.interleaved=n,xo(t,s)}function pl(t,n,s){if(n=n.updateQueue,n!==null&&(n=n.shared,(s&4194240)!==0)){var a=n.lanes;a&=t.pendingLanes,s|=a,n.lanes=s,oo(t,s)}}function Zp(t,n){var s=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,s===a)){var c=null,u=null;if(s=s.firstBaseUpdate,s!==null){do{var f={eventTime:s.eventTime,lane:s.lane,tag:s.tag,payload:s.payload,callback:s.callback,next:null};u===null?c=u=f:u=u.next=f,s=s.next}while(s!==null);u===null?c=u=n:u=u.next=n}else c=u=n;s={baseState:a.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:a.shared,effects:a.effects},t.updateQueue=s;return}t=s.lastBaseUpdate,t===null?s.firstBaseUpdate=n:t.next=n,s.lastBaseUpdate=n}function fl(t,n,s,a){var c=t.updateQueue;Bo=!1;var u=c.firstBaseUpdate,f=c.lastBaseUpdate,b=c.shared.pending;if(b!==null){c.shared.pending=null;var j=b,L=j.next;j.next=null,f===null?u=L:f.next=L,f=j;var te=t.alternate;te!==null&&(te=te.updateQueue,b=te.lastBaseUpdate,b!==f&&(b===null?te.firstBaseUpdate=L:b.next=L,te.lastBaseUpdate=j))}if(u!==null){var re=c.baseState;f=0,te=L=j=null,b=u;do{var Z=b.lane,ve=b.eventTime;if((a&Z)===Z){te!==null&&(te=te.next={eventTime:ve,lane:0,tag:b.tag,payload:b.payload,callback:b.callback,next:null});e:{var ke=t,Ee=b;switch(Z=n,ve=s,Ee.tag){case 1:if(ke=Ee.payload,typeof ke=="function"){re=ke.call(ve,re,Z);break e}re=ke;break e;case 3:ke.flags=ke.flags&-65537|128;case 0:if(ke=Ee.payload,Z=typeof ke=="function"?ke.call(ve,re,Z):ke,Z==null)break e;re=Q({},re,Z);break e;case 2:Bo=!0}}b.callback!==null&&b.lane!==0&&(t.flags|=64,Z=c.effects,Z===null?c.effects=[b]:Z.push(b))}else ve={eventTime:ve,lane:Z,tag:b.tag,payload:b.payload,callback:b.callback,next:null},te===null?(L=te=ve,j=re):te=te.next=ve,f|=Z;if(b=b.next,b===null){if(b=c.shared.pending,b===null)break;Z=b,b=Z.next,Z.next=null,c.lastBaseUpdate=Z,c.shared.pending=null}}while(!0);if(te===null&&(j=re),c.baseState=j,c.firstBaseUpdate=L,c.lastBaseUpdate=te,n=c.shared.interleaved,n!==null){c=n;do f|=c.lane,c=c.next;while(c!==n)}else u===null&&(c.shared.lanes=0);ys|=f,t.lanes=f,t.memoizedState=re}}function ef(t,n,s){if(t=n.effects,n.effects=null,t!==null)for(n=0;n<t.length;n++){var a=t[n],c=a.callback;if(c!==null){if(a.callback=null,a=s,typeof c!="function")throw Error(i(191,c));c.call(a)}}}var Ui={},Wr=Oo(Ui),Wi=Oo(Ui),Vi=Oo(Ui);function gs(t){if(t===Ui)throw Error(i(174));return t}function uu(t,n){switch(gt(Vi,n),gt(Wi,t),gt(Wr,Ui),t=n.nodeType,t){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:Mt(null,"");break;default:t=t===8?n.parentNode:n,n=t.namespaceURI||null,t=t.tagName,n=Mt(n,t)}bt(Wr),gt(Wr,n)}function Js(){bt(Wr),bt(Wi),bt(Vi)}function tf(t){gs(Vi.current);var n=gs(Wr.current),s=Mt(n,t.type);n!==s&&(gt(Wi,t),gt(Wr,s))}function du(t){Wi.current===t&&(bt(Wr),bt(Wi))}var _t=Oo(0);function hl(t){for(var n=t;n!==null;){if(n.tag===13){var s=n.memoizedState;if(s!==null&&(s=s.dehydrated,s===null||s.data==="$?"||s.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var pu=[];function fu(){for(var t=0;t<pu.length;t++)pu[t]._workInProgressVersionPrimary=null;pu.length=0}var ml=fe.ReactCurrentDispatcher,hu=fe.ReactCurrentBatchConfig,xs=0,Et=null,qt=null,rn=null,gl=!1,Gi=!1,qi=0,tx=0;function yn(){throw Error(i(321))}function mu(t,n){if(n===null)return!1;for(var s=0;s<n.length&&s<t.length;s++)if(!vr(t[s],n[s]))return!1;return!0}function gu(t,n,s,a,c,u){if(xs=u,Et=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,ml.current=t===null||t.memoizedState===null?sx:ix,t=s(a,c),Gi){u=0;do{if(Gi=!1,qi=0,25<=u)throw Error(i(301));u+=1,rn=qt=null,n.updateQueue=null,ml.current=ax,t=s(a,c)}while(Gi)}if(ml.current=bl,n=qt!==null&&qt.next!==null,xs=0,rn=qt=Et=null,gl=!1,n)throw Error(i(300));return t}function xu(){var t=qi!==0;return qi=0,t}function Vr(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return rn===null?Et.memoizedState=rn=t:rn=rn.next=t,rn}function rr(){if(qt===null){var t=Et.alternate;t=t!==null?t.memoizedState:null}else t=qt.next;var n=rn===null?Et.memoizedState:rn.next;if(n!==null)rn=n,qt=t;else{if(t===null)throw Error(i(310));qt=t,t={memoizedState:qt.memoizedState,baseState:qt.baseState,baseQueue:qt.baseQueue,queue:qt.queue,next:null},rn===null?Et.memoizedState=rn=t:rn=rn.next=t}return rn}function Ki(t,n){return typeof n=="function"?n(t):n}function yu(t){var n=rr(),s=n.queue;if(s===null)throw Error(i(311));s.lastRenderedReducer=t;var a=qt,c=a.baseQueue,u=s.pending;if(u!==null){if(c!==null){var f=c.next;c.next=u.next,u.next=f}a.baseQueue=c=u,s.pending=null}if(c!==null){u=c.next,a=a.baseState;var b=f=null,j=null,L=u;do{var te=L.lane;if((xs&te)===te)j!==null&&(j=j.next={lane:0,action:L.action,hasEagerState:L.hasEagerState,eagerState:L.eagerState,next:null}),a=L.hasEagerState?L.eagerState:t(a,L.action);else{var re={lane:te,action:L.action,hasEagerState:L.hasEagerState,eagerState:L.eagerState,next:null};j===null?(b=j=re,f=a):j=j.next=re,Et.lanes|=te,ys|=te}L=L.next}while(L!==null&&L!==u);j===null?f=a:j.next=b,vr(a,n.memoizedState)||(Tn=!0),n.memoizedState=a,n.baseState=f,n.baseQueue=j,s.lastRenderedState=a}if(t=s.interleaved,t!==null){c=t;do u=c.lane,Et.lanes|=u,ys|=u,c=c.next;while(c!==t)}else c===null&&(s.lanes=0);return[n.memoizedState,s.dispatch]}function bu(t){var n=rr(),s=n.queue;if(s===null)throw Error(i(311));s.lastRenderedReducer=t;var a=s.dispatch,c=s.pending,u=n.memoizedState;if(c!==null){s.pending=null;var f=c=c.next;do u=t(u,f.action),f=f.next;while(f!==c);vr(u,n.memoizedState)||(Tn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),s.lastRenderedState=u}return[u,a]}function nf(){}function rf(t,n){var s=Et,a=rr(),c=n(),u=!vr(a.memoizedState,c);if(u&&(a.memoizedState=c,Tn=!0),a=a.queue,vu(af.bind(null,s,a,t),[t]),a.getSnapshot!==n||u||rn!==null&&rn.memoizedState.tag&1){if(s.flags|=2048,Yi(9,sf.bind(null,s,a,c,n),void 0,null),on===null)throw Error(i(349));(xs&30)!==0||of(s,n,c)}return c}function of(t,n,s){t.flags|=16384,t={getSnapshot:n,value:s},n=Et.updateQueue,n===null?(n={lastEffect:null,stores:null},Et.updateQueue=n,n.stores=[t]):(s=n.stores,s===null?n.stores=[t]:s.push(t))}function sf(t,n,s,a){n.value=s,n.getSnapshot=a,lf(n)&&cf(t)}function af(t,n,s){return s(function(){lf(n)&&cf(t)})}function lf(t){var n=t.getSnapshot;t=t.value;try{var s=n();return!vr(t,s)}catch{return!0}}function cf(t){var n=xo(t,1);n!==null&&kr(n,t,1,-1)}function uf(t){var n=Vr();return typeof t=="function"&&(t=t()),n.memoizedState=n.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ki,lastRenderedState:t},n.queue=t,t=t.dispatch=ox.bind(null,Et,t),[n.memoizedState,t]}function Yi(t,n,s,a){return t={tag:t,create:n,destroy:s,deps:a,next:null},n=Et.updateQueue,n===null?(n={lastEffect:null,stores:null},Et.updateQueue=n,n.lastEffect=t.next=t):(s=n.lastEffect,s===null?n.lastEffect=t.next=t:(a=s.next,s.next=t,t.next=a,n.lastEffect=t)),t}function df(){return rr().memoizedState}function xl(t,n,s,a){var c=Vr();Et.flags|=t,c.memoizedState=Yi(1|n,s,void 0,a===void 0?null:a)}function yl(t,n,s,a){var c=rr();a=a===void 0?null:a;var u=void 0;if(qt!==null){var f=qt.memoizedState;if(u=f.destroy,a!==null&&mu(a,f.deps)){c.memoizedState=Yi(n,s,u,a);return}}Et.flags|=t,c.memoizedState=Yi(1|n,s,u,a)}function pf(t,n){return xl(8390656,8,t,n)}function vu(t,n){return yl(2048,8,t,n)}function ff(t,n){return yl(4,2,t,n)}function hf(t,n){return yl(4,4,t,n)}function mf(t,n){if(typeof n=="function")return t=t(),n(t),function(){n(null)};if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function gf(t,n,s){return s=s!=null?s.concat([t]):null,yl(4,4,mf.bind(null,n,t),s)}function wu(){}function xf(t,n){var s=rr();n=n===void 0?null:n;var a=s.memoizedState;return a!==null&&n!==null&&mu(n,a[1])?a[0]:(s.memoizedState=[t,n],t)}function yf(t,n){var s=rr();n=n===void 0?null:n;var a=s.memoizedState;return a!==null&&n!==null&&mu(n,a[1])?a[0]:(t=t(),s.memoizedState=[t,n],t)}function bf(t,n,s){return(xs&21)===0?(t.baseState&&(t.baseState=!1,Tn=!0),t.memoizedState=s):(vr(s,n)||(s=$n(),Et.lanes|=s,ys|=s,t.baseState=!0),n)}function nx(t,n){var s=Xe;Xe=s!==0&&4>s?s:4,t(!0);var a=hu.transition;hu.transition={};try{t(!1),n()}finally{Xe=s,hu.transition=a}}function vf(){return rr().memoizedState}function rx(t,n,s){var a=Go(t);if(s={lane:a,action:s,hasEagerState:!1,eagerState:null,next:null},wf(t))Sf(n,s);else if(s=Xp(t,n,s,a),s!==null){var c=Nn();kr(s,t,a,c),jf(s,n,a)}}function ox(t,n,s){var a=Go(t),c={lane:a,action:s,hasEagerState:!1,eagerState:null,next:null};if(wf(t))Sf(n,c);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var f=n.lastRenderedState,b=u(f,s);if(c.hasEagerState=!0,c.eagerState=b,vr(b,f)){var j=n.interleaved;j===null?(c.next=c,lu(n)):(c.next=j.next,j.next=c),n.interleaved=c;return}}catch{}finally{}s=Xp(t,n,c,a),s!==null&&(c=Nn(),kr(s,t,a,c),jf(s,n,a))}}function wf(t){var n=t.alternate;return t===Et||n!==null&&n===Et}function Sf(t,n){Gi=gl=!0;var s=t.pending;s===null?n.next=n:(n.next=s.next,s.next=n),t.pending=n}function jf(t,n,s){if((s&4194240)!==0){var a=n.lanes;a&=t.pendingLanes,s|=a,n.lanes=s,oo(t,s)}}var bl={readContext:nr,useCallback:yn,useContext:yn,useEffect:yn,useImperativeHandle:yn,useInsertionEffect:yn,useLayoutEffect:yn,useMemo:yn,useReducer:yn,useRef:yn,useState:yn,useDebugValue:yn,useDeferredValue:yn,useTransition:yn,useMutableSource:yn,useSyncExternalStore:yn,useId:yn,unstable_isNewReconciler:!1},sx={readContext:nr,useCallback:function(t,n){return Vr().memoizedState=[t,n===void 0?null:n],t},useContext:nr,useEffect:pf,useImperativeHandle:function(t,n,s){return s=s!=null?s.concat([t]):null,xl(4194308,4,mf.bind(null,n,t),s)},useLayoutEffect:function(t,n){return xl(4194308,4,t,n)},useInsertionEffect:function(t,n){return xl(4,2,t,n)},useMemo:function(t,n){var s=Vr();return n=n===void 0?null:n,t=t(),s.memoizedState=[t,n],t},useReducer:function(t,n,s){var a=Vr();return n=s!==void 0?s(n):n,a.memoizedState=a.baseState=n,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},a.queue=t,t=t.dispatch=rx.bind(null,Et,t),[a.memoizedState,t]},useRef:function(t){var n=Vr();return t={current:t},n.memoizedState=t},useState:uf,useDebugValue:wu,useDeferredValue:function(t){return Vr().memoizedState=t},useTransition:function(){var t=uf(!1),n=t[0];return t=nx.bind(null,t[1]),Vr().memoizedState=t,[n,t]},useMutableSource:function(){},useSyncExternalStore:function(t,n,s){var a=Et,c=Vr();if(wt){if(s===void 0)throw Error(i(407));s=s()}else{if(s=n(),on===null)throw Error(i(349));(xs&30)!==0||of(a,n,s)}c.memoizedState=s;var u={value:s,getSnapshot:n};return c.queue=u,pf(af.bind(null,a,u,t),[t]),a.flags|=2048,Yi(9,sf.bind(null,a,u,s,n),void 0,null),s},useId:function(){var t=Vr(),n=on.identifierPrefix;if(wt){var s=go,a=mo;s=(a&~(1<<32-mn(a)-1)).toString(32)+s,n=":"+n+"R"+s,s=qi++,0<s&&(n+="H"+s.toString(32)),n+=":"}else s=tx++,n=":"+n+"r"+s.toString(32)+":";return t.memoizedState=n},unstable_isNewReconciler:!1},ix={readContext:nr,useCallback:xf,useContext:nr,useEffect:vu,useImperativeHandle:gf,useInsertionEffect:ff,useLayoutEffect:hf,useMemo:yf,useReducer:yu,useRef:df,useState:function(){return yu(Ki)},useDebugValue:wu,useDeferredValue:function(t){var n=rr();return bf(n,qt.memoizedState,t)},useTransition:function(){var t=yu(Ki)[0],n=rr().memoizedState;return[t,n]},useMutableSource:nf,useSyncExternalStore:rf,useId:vf,unstable_isNewReconciler:!1},ax={readContext:nr,useCallback:xf,useContext:nr,useEffect:vu,useImperativeHandle:gf,useInsertionEffect:ff,useLayoutEffect:hf,useMemo:yf,useReducer:bu,useRef:df,useState:function(){return bu(Ki)},useDebugValue:wu,useDeferredValue:function(t){var n=rr();return qt===null?n.memoizedState=t:bf(n,qt.memoizedState,t)},useTransition:function(){var t=bu(Ki)[0],n=rr().memoizedState;return[t,n]},useMutableSource:nf,useSyncExternalStore:rf,useId:vf,unstable_isNewReconciler:!1};function Sr(t,n){if(t&&t.defaultProps){n=Q({},n),t=t.defaultProps;for(var s in t)n[s]===void 0&&(n[s]=t[s]);return n}return n}function Su(t,n,s,a){n=t.memoizedState,s=s(a,n),s=s==null?n:Q({},n,s),t.memoizedState=s,t.lanes===0&&(t.updateQueue.baseState=s)}var vl={isMounted:function(t){return(t=t._reactInternals)?lt(t)===t:!1},enqueueSetState:function(t,n,s){t=t._reactInternals;var a=Nn(),c=Go(t),u=yo(a,c);u.payload=n,s!=null&&(u.callback=s),n=Ho(t,u,c),n!==null&&(kr(n,t,c,a),pl(n,t,c))},enqueueReplaceState:function(t,n,s){t=t._reactInternals;var a=Nn(),c=Go(t),u=yo(a,c);u.tag=1,u.payload=n,s!=null&&(u.callback=s),n=Ho(t,u,c),n!==null&&(kr(n,t,c,a),pl(n,t,c))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var s=Nn(),a=Go(t),c=yo(s,a);c.tag=2,n!=null&&(c.callback=n),n=Ho(t,c,a),n!==null&&(kr(n,t,a,s),pl(n,t,a))}};function Nf(t,n,s,a,c,u,f){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,u,f):n.prototype&&n.prototype.isPureReactComponent?!Mi(s,a)||!Mi(c,u):!0}function kf(t,n,s){var a=!1,c=Fo,u=n.contextType;return typeof u=="object"&&u!==null?u=nr(u):(c=An(n)?ps:xn.current,a=n.contextTypes,u=(a=a!=null)?Vs(t,c):Fo),n=new n(s,u),t.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=vl,t.stateNode=n,n._reactInternals=t,a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=c,t.__reactInternalMemoizedMaskedChildContext=u),n}function _f(t,n,s,a){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(s,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(s,a),n.state!==t&&vl.enqueueReplaceState(n,n.state,null)}function ju(t,n,s,a){var c=t.stateNode;c.props=s,c.state=t.memoizedState,c.refs={},cu(t);var u=n.contextType;typeof u=="object"&&u!==null?c.context=nr(u):(u=An(n)?ps:xn.current,c.context=Vs(t,u)),c.state=t.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(Su(t,n,u,s),c.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(n=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),n!==c.state&&vl.enqueueReplaceState(c,c.state,null),fl(t,s,c,a),c.state=t.memoizedState),typeof c.componentDidMount=="function"&&(t.flags|=4194308)}function Zs(t,n){try{var s="",a=n;do s+=Oe(a),a=a.return;while(a);var c=s}catch(u){c=`
Error generating stack: `+u.message+`
`+u.stack}return{value:t,source:n,stack:c,digest:null}}function Nu(t,n,s){return{value:t,source:null,stack:s??null,digest:n??null}}function ku(t,n){try{console.error(n.value)}catch(s){setTimeout(function(){throw s})}}var lx=typeof WeakMap=="function"?WeakMap:Map;function Ef(t,n,s){s=yo(-1,s),s.tag=3,s.payload={element:null};var a=n.value;return s.callback=function(){El||(El=!0,Du=a),ku(t,n)},s}function Cf(t,n,s){s=yo(-1,s),s.tag=3;var a=t.type.getDerivedStateFromError;if(typeof a=="function"){var c=n.value;s.payload=function(){return a(c)},s.callback=function(){ku(t,n)}}var u=t.stateNode;return u!==null&&typeof u.componentDidCatch=="function"&&(s.callback=function(){ku(t,n),typeof a!="function"&&(Wo===null?Wo=new Set([this]):Wo.add(this));var f=n.stack;this.componentDidCatch(n.value,{componentStack:f!==null?f:""})}),s}function $f(t,n,s){var a=t.pingCache;if(a===null){a=t.pingCache=new lx;var c=new Set;a.set(n,c)}else c=a.get(n),c===void 0&&(c=new Set,a.set(n,c));c.has(s)||(c.add(s),t=Sx.bind(null,t,n,s),n.then(t,t))}function Rf(t){do{var n;if((n=t.tag===13)&&(n=t.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return t;t=t.return}while(t!==null);return null}function If(t,n,s,a,c){return(t.mode&1)===0?(t===n?t.flags|=65536:(t.flags|=128,s.flags|=131072,s.flags&=-52805,s.tag===1&&(s.alternate===null?s.tag=17:(n=yo(-1,1),n.tag=2,Ho(s,n,1))),s.lanes|=1),t):(t.flags|=65536,t.lanes=c,t)}var cx=fe.ReactCurrentOwner,Tn=!1;function jn(t,n,s,a){n.child=t===null?Qp(n,null,s,a):Ys(n,t.child,s,a)}function Af(t,n,s,a,c){s=s.render;var u=n.ref;return Xs(n,c),a=gu(t,n,s,a,u,c),s=xu(),t!==null&&!Tn?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,bo(t,n,c)):(wt&&s&&Zc(n),n.flags|=1,jn(t,n,a,c),n.child)}function Tf(t,n,s,a,c){if(t===null){var u=s.type;return typeof u=="function"&&!qu(u)&&u.defaultProps===void 0&&s.compare===null&&s.defaultProps===void 0?(n.tag=15,n.type=u,Pf(t,n,u,a,c)):(t=Tl(s.type,null,a,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,(t.lanes&c)===0){var f=u.memoizedProps;if(s=s.compare,s=s!==null?s:Mi,s(f,a)&&t.ref===n.ref)return bo(t,n,c)}return n.flags|=1,t=Ko(u,a),t.ref=n.ref,t.return=n,n.child=t}function Pf(t,n,s,a,c){if(t!==null){var u=t.memoizedProps;if(Mi(u,a)&&t.ref===n.ref)if(Tn=!1,n.pendingProps=a=u,(t.lanes&c)!==0)(t.flags&131072)!==0&&(Tn=!0);else return n.lanes=t.lanes,bo(t,n,c)}return _u(t,n,s,a,c)}function Mf(t,n,s){var a=n.pendingProps,c=a.children,u=t!==null?t.memoizedState:null;if(a.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},gt(ti,Vn),Vn|=s;else{if((s&1073741824)===0)return t=u!==null?u.baseLanes|s:s,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:t,cachePool:null,transitions:null},n.updateQueue=null,gt(ti,Vn),Vn|=t,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},a=u!==null?u.baseLanes:s,gt(ti,Vn),Vn|=a}else u!==null?(a=u.baseLanes|s,n.memoizedState=null):a=s,gt(ti,Vn),Vn|=a;return jn(t,n,c,s),n.child}function zf(t,n){var s=n.ref;(t===null&&s!==null||t!==null&&t.ref!==s)&&(n.flags|=512,n.flags|=2097152)}function _u(t,n,s,a,c){var u=An(s)?ps:xn.current;return u=Vs(n,u),Xs(n,c),s=gu(t,n,s,a,u,c),a=xu(),t!==null&&!Tn?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,bo(t,n,c)):(wt&&a&&Zc(n),n.flags|=1,jn(t,n,s,c),n.child)}function Lf(t,n,s,a,c){if(An(s)){var u=!0;ol(n)}else u=!1;if(Xs(n,c),n.stateNode===null)Sl(t,n),kf(n,s,a),ju(n,s,a,c),a=!0;else if(t===null){var f=n.stateNode,b=n.memoizedProps;f.props=b;var j=f.context,L=s.contextType;typeof L=="object"&&L!==null?L=nr(L):(L=An(s)?ps:xn.current,L=Vs(n,L));var te=s.getDerivedStateFromProps,re=typeof te=="function"||typeof f.getSnapshotBeforeUpdate=="function";re||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b!==a||j!==L)&&_f(n,f,a,L),Bo=!1;var Z=n.memoizedState;f.state=Z,fl(n,a,f,c),j=n.memoizedState,b!==a||Z!==j||In.current||Bo?(typeof te=="function"&&(Su(n,s,te,a),j=n.memoizedState),(b=Bo||Nf(n,s,b,a,Z,j,L))?(re||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=j),f.props=a,f.state=j,f.context=L,a=b):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{f=n.stateNode,Jp(t,n),b=n.memoizedProps,L=n.type===n.elementType?b:Sr(n.type,b),f.props=L,re=n.pendingProps,Z=f.context,j=s.contextType,typeof j=="object"&&j!==null?j=nr(j):(j=An(s)?ps:xn.current,j=Vs(n,j));var ve=s.getDerivedStateFromProps;(te=typeof ve=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b!==re||Z!==j)&&_f(n,f,a,j),Bo=!1,Z=n.memoizedState,f.state=Z,fl(n,a,f,c);var ke=n.memoizedState;b!==re||Z!==ke||In.current||Bo?(typeof ve=="function"&&(Su(n,s,ve,a),ke=n.memoizedState),(L=Bo||Nf(n,s,L,a,Z,ke,j)||!1)?(te||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(a,ke,j),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(a,ke,j)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||b===t.memoizedProps&&Z===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||b===t.memoizedProps&&Z===t.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=ke),f.props=a,f.state=ke,f.context=j,a=L):(typeof f.componentDidUpdate!="function"||b===t.memoizedProps&&Z===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||b===t.memoizedProps&&Z===t.memoizedState||(n.flags|=1024),a=!1)}return Eu(t,n,s,a,u,c)}function Eu(t,n,s,a,c,u){zf(t,n);var f=(n.flags&128)!==0;if(!a&&!f)return c&&Bp(n,s,!1),bo(t,n,u);a=n.stateNode,cx.current=n;var b=f&&typeof s.getDerivedStateFromError!="function"?null:a.render();return n.flags|=1,t!==null&&f?(n.child=Ys(n,t.child,null,u),n.child=Ys(n,null,b,u)):jn(t,n,b,u),n.memoizedState=a.state,c&&Bp(n,s,!0),n.child}function Of(t){var n=t.stateNode;n.pendingContext?Fp(t,n.pendingContext,n.pendingContext!==n.context):n.context&&Fp(t,n.context,!1),uu(t,n.containerInfo)}function Ff(t,n,s,a,c){return Ks(),ru(c),n.flags|=256,jn(t,n,s,a),n.child}var Cu={dehydrated:null,treeContext:null,retryLane:0};function $u(t){return{baseLanes:t,cachePool:null,transitions:null}}function Df(t,n,s){var a=n.pendingProps,c=_t.current,u=!1,f=(n.flags&128)!==0,b;if((b=f)||(b=t!==null&&t.memoizedState===null?!1:(c&2)!==0),b?(u=!0,n.flags&=-129):(t===null||t.memoizedState!==null)&&(c|=1),gt(_t,c&1),t===null)return nu(n),t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((n.mode&1)===0?n.lanes=1:t.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(f=a.children,t=a.fallback,u?(a=n.mode,u=n.child,f={mode:"hidden",children:f},(a&1)===0&&u!==null?(u.childLanes=0,u.pendingProps=f):u=Pl(f,a,0,null),t=Ss(t,a,s,null),u.return=n,t.return=n,u.sibling=t,n.child=u,n.child.memoizedState=$u(s),n.memoizedState=Cu,t):Ru(n,f));if(c=t.memoizedState,c!==null&&(b=c.dehydrated,b!==null))return ux(t,n,f,a,b,c,s);if(u){u=a.fallback,f=n.mode,c=t.child,b=c.sibling;var j={mode:"hidden",children:a.children};return(f&1)===0&&n.child!==c?(a=n.child,a.childLanes=0,a.pendingProps=j,n.deletions=null):(a=Ko(c,j),a.subtreeFlags=c.subtreeFlags&14680064),b!==null?u=Ko(b,u):(u=Ss(u,f,s,null),u.flags|=2),u.return=n,a.return=n,a.sibling=u,n.child=a,a=u,u=n.child,f=t.child.memoizedState,f=f===null?$u(s):{baseLanes:f.baseLanes|s,cachePool:null,transitions:f.transitions},u.memoizedState=f,u.childLanes=t.childLanes&~s,n.memoizedState=Cu,a}return u=t.child,t=u.sibling,a=Ko(u,{mode:"visible",children:a.children}),(n.mode&1)===0&&(a.lanes=s),a.return=n,a.sibling=null,t!==null&&(s=n.deletions,s===null?(n.deletions=[t],n.flags|=16):s.push(t)),n.child=a,n.memoizedState=null,a}function Ru(t,n){return n=Pl({mode:"visible",children:n},t.mode,0,null),n.return=t,t.child=n}function wl(t,n,s,a){return a!==null&&ru(a),Ys(n,t.child,null,s),t=Ru(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function ux(t,n,s,a,c,u,f){if(s)return n.flags&256?(n.flags&=-257,a=Nu(Error(i(422))),wl(t,n,f,a)):n.memoizedState!==null?(n.child=t.child,n.flags|=128,null):(u=a.fallback,c=n.mode,a=Pl({mode:"visible",children:a.children},c,0,null),u=Ss(u,c,f,null),u.flags|=2,a.return=n,u.return=n,a.sibling=u,n.child=a,(n.mode&1)!==0&&Ys(n,t.child,null,f),n.child.memoizedState=$u(f),n.memoizedState=Cu,u);if((n.mode&1)===0)return wl(t,n,f,null);if(c.data==="$!"){if(a=c.nextSibling&&c.nextSibling.dataset,a)var b=a.dgst;return a=b,u=Error(i(419)),a=Nu(u,a,void 0),wl(t,n,f,a)}if(b=(f&t.childLanes)!==0,Tn||b){if(a=on,a!==null){switch(f&-f){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(a.suspendedLanes|f))!==0?0:c,c!==0&&c!==u.retryLane&&(u.retryLane=c,xo(t,c),kr(a,t,c,-1))}return Gu(),a=Nu(Error(i(421))),wl(t,n,f,a)}return c.data==="$?"?(n.flags|=128,n.child=t.child,n=jx.bind(null,t),c._reactRetry=n,null):(t=u.treeContext,Wn=Lo(c.nextSibling),Un=n,wt=!0,wr=null,t!==null&&(er[tr++]=mo,er[tr++]=go,er[tr++]=fs,mo=t.id,go=t.overflow,fs=n),n=Ru(n,a.children),n.flags|=4096,n)}function Bf(t,n,s){t.lanes|=n;var a=t.alternate;a!==null&&(a.lanes|=n),au(t.return,n,s)}function Iu(t,n,s,a,c){var u=t.memoizedState;u===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:s,tailMode:c}:(u.isBackwards=n,u.rendering=null,u.renderingStartTime=0,u.last=a,u.tail=s,u.tailMode=c)}function Hf(t,n,s){var a=n.pendingProps,c=a.revealOrder,u=a.tail;if(jn(t,n,a.children,s),a=_t.current,(a&2)!==0)a=a&1|2,n.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Bf(t,s,n);else if(t.tag===19)Bf(t,s,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}a&=1}if(gt(_t,a),(n.mode&1)===0)n.memoizedState=null;else switch(c){case"forwards":for(s=n.child,c=null;s!==null;)t=s.alternate,t!==null&&hl(t)===null&&(c=s),s=s.sibling;s=c,s===null?(c=n.child,n.child=null):(c=s.sibling,s.sibling=null),Iu(n,!1,c,s,u);break;case"backwards":for(s=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&hl(t)===null){n.child=c;break}t=c.sibling,c.sibling=s,s=c,c=t}Iu(n,!0,s,null,u);break;case"together":Iu(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Sl(t,n){(n.mode&1)===0&&t!==null&&(t.alternate=null,n.alternate=null,n.flags|=2)}function bo(t,n,s){if(t!==null&&(n.dependencies=t.dependencies),ys|=n.lanes,(s&n.childLanes)===0)return null;if(t!==null&&n.child!==t.child)throw Error(i(153));if(n.child!==null){for(t=n.child,s=Ko(t,t.pendingProps),n.child=s,s.return=n;t.sibling!==null;)t=t.sibling,s=s.sibling=Ko(t,t.pendingProps),s.return=n;s.sibling=null}return n.child}function dx(t,n,s){switch(n.tag){case 3:Of(n),Ks();break;case 5:tf(n);break;case 1:An(n.type)&&ol(n);break;case 4:uu(n,n.stateNode.containerInfo);break;case 10:var a=n.type._context,c=n.memoizedProps.value;gt(ul,a._currentValue),a._currentValue=c;break;case 13:if(a=n.memoizedState,a!==null)return a.dehydrated!==null?(gt(_t,_t.current&1),n.flags|=128,null):(s&n.child.childLanes)!==0?Df(t,n,s):(gt(_t,_t.current&1),t=bo(t,n,s),t!==null?t.sibling:null);gt(_t,_t.current&1);break;case 19:if(a=(s&n.childLanes)!==0,(t.flags&128)!==0){if(a)return Hf(t,n,s);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),gt(_t,_t.current),a)break;return null;case 22:case 23:return n.lanes=0,Mf(t,n,s)}return bo(t,n,s)}var Uf,Au,Wf,Vf;Uf=function(t,n){for(var s=n.child;s!==null;){if(s.tag===5||s.tag===6)t.appendChild(s.stateNode);else if(s.tag!==4&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===n)break;for(;s.sibling===null;){if(s.return===null||s.return===n)return;s=s.return}s.sibling.return=s.return,s=s.sibling}},Au=function(){},Wf=function(t,n,s,a){var c=t.memoizedProps;if(c!==a){t=n.stateNode,gs(Wr.current);var u=null;switch(s){case"input":c=Wt(t,c),a=Wt(t,a),u=[];break;case"select":c=Q({},c,{value:void 0}),a=Q({},a,{value:void 0}),u=[];break;case"textarea":c=wn(t,c),a=wn(t,a),u=[];break;default:typeof c.onClick!="function"&&typeof a.onClick=="function"&&(t.onclick=tl)}ur(s,a);var f;s=null;for(L in c)if(!a.hasOwnProperty(L)&&c.hasOwnProperty(L)&&c[L]!=null)if(L==="style"){var b=c[L];for(f in b)b.hasOwnProperty(f)&&(s||(s={}),s[f]="")}else L!=="dangerouslySetInnerHTML"&&L!=="children"&&L!=="suppressContentEditableWarning"&&L!=="suppressHydrationWarning"&&L!=="autoFocus"&&(d.hasOwnProperty(L)?u||(u=[]):(u=u||[]).push(L,null));for(L in a){var j=a[L];if(b=c!=null?c[L]:void 0,a.hasOwnProperty(L)&&j!==b&&(j!=null||b!=null))if(L==="style")if(b){for(f in b)!b.hasOwnProperty(f)||j&&j.hasOwnProperty(f)||(s||(s={}),s[f]="");for(f in j)j.hasOwnProperty(f)&&b[f]!==j[f]&&(s||(s={}),s[f]=j[f])}else s||(u||(u=[]),u.push(L,s)),s=j;else L==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,b=b?b.__html:void 0,j!=null&&b!==j&&(u=u||[]).push(L,j)):L==="children"?typeof j!="string"&&typeof j!="number"||(u=u||[]).push(L,""+j):L!=="suppressContentEditableWarning"&&L!=="suppressHydrationWarning"&&(d.hasOwnProperty(L)?(j!=null&&L==="onScroll"&&yt("scroll",t),u||b===j||(u=[])):(u=u||[]).push(L,j))}s&&(u=u||[]).push("style",s);var L=u;(n.updateQueue=L)&&(n.flags|=4)}},Vf=function(t,n,s,a){s!==a&&(n.flags|=4)};function Qi(t,n){if(!wt)switch(t.tailMode){case"hidden":n=t.tail;for(var s=null;n!==null;)n.alternate!==null&&(s=n),n=n.sibling;s===null?t.tail=null:s.sibling=null;break;case"collapsed":s=t.tail;for(var a=null;s!==null;)s.alternate!==null&&(a=s),s=s.sibling;a===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null}}function bn(t){var n=t.alternate!==null&&t.alternate.child===t.child,s=0,a=0;if(n)for(var c=t.child;c!==null;)s|=c.lanes|c.childLanes,a|=c.subtreeFlags&14680064,a|=c.flags&14680064,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)s|=c.lanes|c.childLanes,a|=c.subtreeFlags,a|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=a,t.childLanes=s,n}function px(t,n,s){var a=n.pendingProps;switch(eu(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return bn(n),null;case 1:return An(n.type)&&rl(),bn(n),null;case 3:return a=n.stateNode,Js(),bt(In),bt(xn),fu(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(ll(n)?n.flags|=4:t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,wr!==null&&(Uu(wr),wr=null))),Au(t,n),bn(n),null;case 5:du(n);var c=gs(Vi.current);if(s=n.type,t!==null&&n.stateNode!=null)Wf(t,n,s,a,c),t.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!a){if(n.stateNode===null)throw Error(i(166));return bn(n),null}if(t=gs(Wr.current),ll(n)){a=n.stateNode,s=n.type;var u=n.memoizedProps;switch(a[Ur]=n,a[Di]=u,t=(n.mode&1)!==0,s){case"dialog":yt("cancel",a),yt("close",a);break;case"iframe":case"object":case"embed":yt("load",a);break;case"video":case"audio":for(c=0;c<Li.length;c++)yt(Li[c],a);break;case"source":yt("error",a);break;case"img":case"image":case"link":yt("error",a),yt("load",a);break;case"details":yt("toggle",a);break;case"input":an(a,u),yt("invalid",a);break;case"select":a._wrapperState={wasMultiple:!!u.multiple},yt("invalid",a);break;case"textarea":at(a,u),yt("invalid",a)}ur(s,u),c=null;for(var f in u)if(u.hasOwnProperty(f)){var b=u[f];f==="children"?typeof b=="string"?a.textContent!==b&&(u.suppressHydrationWarning!==!0&&el(a.textContent,b,t),c=["children",b]):typeof b=="number"&&a.textContent!==""+b&&(u.suppressHydrationWarning!==!0&&el(a.textContent,b,t),c=["children",""+b]):d.hasOwnProperty(f)&&b!=null&&f==="onScroll"&&yt("scroll",a)}switch(s){case"input":It(a),Ge(a,u,!0);break;case"textarea":It(a),Je(a);break;case"select":case"option":break;default:typeof u.onClick=="function"&&(a.onclick=tl)}a=c,n.updateQueue=a,a!==null&&(n.flags|=4)}else{f=c.nodeType===9?c:c.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Vt(s)),t==="http://www.w3.org/1999/xhtml"?s==="script"?(t=f.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof a.is=="string"?t=f.createElement(s,{is:a.is}):(t=f.createElement(s),s==="select"&&(f=t,a.multiple?f.multiple=!0:a.size&&(f.size=a.size))):t=f.createElementNS(t,s),t[Ur]=n,t[Di]=a,Uf(t,n,!1,!1),n.stateNode=t;e:{switch(f=Ar(s,a),s){case"dialog":yt("cancel",t),yt("close",t),c=a;break;case"iframe":case"object":case"embed":yt("load",t),c=a;break;case"video":case"audio":for(c=0;c<Li.length;c++)yt(Li[c],t);c=a;break;case"source":yt("error",t),c=a;break;case"img":case"image":case"link":yt("error",t),yt("load",t),c=a;break;case"details":yt("toggle",t),c=a;break;case"input":an(t,a),c=Wt(t,a),yt("invalid",t);break;case"option":c=a;break;case"select":t._wrapperState={wasMultiple:!!a.multiple},c=Q({},a,{value:void 0}),yt("invalid",t);break;case"textarea":at(t,a),c=wn(t,a),yt("invalid",t);break;default:c=a}ur(s,c),b=c;for(u in b)if(b.hasOwnProperty(u)){var j=b[u];u==="style"?Ir(t,j):u==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,j!=null&&Xt(t,j)):u==="children"?typeof j=="string"?(s!=="textarea"||j!=="")&&Tt(t,j):typeof j=="number"&&Tt(t,""+j):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(d.hasOwnProperty(u)?j!=null&&u==="onScroll"&&yt("scroll",t):j!=null&&R(t,u,j,f))}switch(s){case"input":It(t),Ge(t,a,!1);break;case"textarea":It(t),Je(t);break;case"option":a.value!=null&&t.setAttribute("value",""+ue(a.value));break;case"select":t.multiple=!!a.multiple,u=a.value,u!=null?jt(t,!!a.multiple,u,!1):a.defaultValue!=null&&jt(t,!!a.multiple,a.defaultValue,!0);break;default:typeof c.onClick=="function"&&(t.onclick=tl)}switch(s){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}}a&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return bn(n),null;case 6:if(t&&n.stateNode!=null)Vf(t,n,t.memoizedProps,a);else{if(typeof a!="string"&&n.stateNode===null)throw Error(i(166));if(s=gs(Vi.current),gs(Wr.current),ll(n)){if(a=n.stateNode,s=n.memoizedProps,a[Ur]=n,(u=a.nodeValue!==s)&&(t=Un,t!==null))switch(t.tag){case 3:el(a.nodeValue,s,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&el(a.nodeValue,s,(t.mode&1)!==0)}u&&(n.flags|=4)}else a=(s.nodeType===9?s:s.ownerDocument).createTextNode(a),a[Ur]=n,n.stateNode=a}return bn(n),null;case 13:if(bt(_t),a=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(wt&&Wn!==null&&(n.mode&1)!==0&&(n.flags&128)===0)qp(),Ks(),n.flags|=98560,u=!1;else if(u=ll(n),a!==null&&a.dehydrated!==null){if(t===null){if(!u)throw Error(i(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(i(317));u[Ur]=n}else Ks(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;bn(n),u=!1}else wr!==null&&(Uu(wr),wr=null),u=!0;if(!u)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=s,n):(a=a!==null,a!==(t!==null&&t.memoizedState!==null)&&a&&(n.child.flags|=8192,(n.mode&1)!==0&&(t===null||(_t.current&1)!==0?Kt===0&&(Kt=3):Gu())),n.updateQueue!==null&&(n.flags|=4),bn(n),null);case 4:return Js(),Au(t,n),t===null&&Oi(n.stateNode.containerInfo),bn(n),null;case 10:return iu(n.type._context),bn(n),null;case 17:return An(n.type)&&rl(),bn(n),null;case 19:if(bt(_t),u=n.memoizedState,u===null)return bn(n),null;if(a=(n.flags&128)!==0,f=u.rendering,f===null)if(a)Qi(u,!1);else{if(Kt!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=hl(t),f!==null){for(n.flags|=128,Qi(u,!1),a=f.updateQueue,a!==null&&(n.updateQueue=a,n.flags|=4),n.subtreeFlags=0,a=s,s=n.child;s!==null;)u=s,t=a,u.flags&=14680066,f=u.alternate,f===null?(u.childLanes=0,u.lanes=t,u.child=null,u.subtreeFlags=0,u.memoizedProps=null,u.memoizedState=null,u.updateQueue=null,u.dependencies=null,u.stateNode=null):(u.childLanes=f.childLanes,u.lanes=f.lanes,u.child=f.child,u.subtreeFlags=0,u.deletions=null,u.memoizedProps=f.memoizedProps,u.memoizedState=f.memoizedState,u.updateQueue=f.updateQueue,u.type=f.type,t=f.dependencies,u.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),s=s.sibling;return gt(_t,_t.current&1|2),n.child}t=t.sibling}u.tail!==null&&ct()>ni&&(n.flags|=128,a=!0,Qi(u,!1),n.lanes=4194304)}else{if(!a)if(t=hl(f),t!==null){if(n.flags|=128,a=!0,s=t.updateQueue,s!==null&&(n.updateQueue=s,n.flags|=4),Qi(u,!0),u.tail===null&&u.tailMode==="hidden"&&!f.alternate&&!wt)return bn(n),null}else 2*ct()-u.renderingStartTime>ni&&s!==1073741824&&(n.flags|=128,a=!0,Qi(u,!1),n.lanes=4194304);u.isBackwards?(f.sibling=n.child,n.child=f):(s=u.last,s!==null?s.sibling=f:n.child=f,u.last=f)}return u.tail!==null?(n=u.tail,u.rendering=n,u.tail=n.sibling,u.renderingStartTime=ct(),n.sibling=null,s=_t.current,gt(_t,a?s&1|2:s&1),n):(bn(n),null);case 22:case 23:return Vu(),a=n.memoizedState!==null,t!==null&&t.memoizedState!==null!==a&&(n.flags|=8192),a&&(n.mode&1)!==0?(Vn&1073741824)!==0&&(bn(n),n.subtreeFlags&6&&(n.flags|=8192)):bn(n),null;case 24:return null;case 25:return null}throw Error(i(156,n.tag))}function fx(t,n){switch(eu(n),n.tag){case 1:return An(n.type)&&rl(),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Js(),bt(In),bt(xn),fu(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 5:return du(n),null;case 13:if(bt(_t),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(i(340));Ks()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return bt(_t),null;case 4:return Js(),null;case 10:return iu(n.type._context),null;case 22:case 23:return Vu(),null;case 24:return null;default:return null}}var jl=!1,vn=!1,hx=typeof WeakSet=="function"?WeakSet:Set,Ne=null;function ei(t,n){var s=t.ref;if(s!==null)if(typeof s=="function")try{s(null)}catch(a){Rt(t,n,a)}else s.current=null}function Tu(t,n,s){try{s()}catch(a){Rt(t,n,a)}}var Gf=!1;function mx(t,n){if(Vc=Bn,t=jp(),Lc(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else e:{s=(s=t.ownerDocument)&&s.defaultView||window;var a=s.getSelection&&s.getSelection();if(a&&a.rangeCount!==0){s=a.anchorNode;var c=a.anchorOffset,u=a.focusNode;a=a.focusOffset;try{s.nodeType,u.nodeType}catch{s=null;break e}var f=0,b=-1,j=-1,L=0,te=0,re=t,Z=null;t:for(;;){for(var ve;re!==s||c!==0&&re.nodeType!==3||(b=f+c),re!==u||a!==0&&re.nodeType!==3||(j=f+a),re.nodeType===3&&(f+=re.nodeValue.length),(ve=re.firstChild)!==null;)Z=re,re=ve;for(;;){if(re===t)break t;if(Z===s&&++L===c&&(b=f),Z===u&&++te===a&&(j=f),(ve=re.nextSibling)!==null)break;re=Z,Z=re.parentNode}re=ve}s=b===-1||j===-1?null:{start:b,end:j}}else s=null}s=s||{start:0,end:0}}else s=null;for(Gc={focusedElem:t,selectionRange:s},Bn=!1,Ne=n;Ne!==null;)if(n=Ne,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,Ne=t;else for(;Ne!==null;){n=Ne;try{var ke=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(ke!==null){var Ee=ke.memoizedProps,Pt=ke.memoizedState,A=n.stateNode,_=A.getSnapshotBeforeUpdate(n.elementType===n.type?Ee:Sr(n.type,Ee),Pt);A.__reactInternalSnapshotBeforeUpdate=_}break;case 3:var M=n.stateNode.containerInfo;M.nodeType===1?M.textContent="":M.nodeType===9&&M.documentElement&&M.removeChild(M.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(i(163))}}catch(ce){Rt(n,n.return,ce)}if(t=n.sibling,t!==null){t.return=n.return,Ne=t;break}Ne=n.return}return ke=Gf,Gf=!1,ke}function Xi(t,n,s){var a=n.updateQueue;if(a=a!==null?a.lastEffect:null,a!==null){var c=a=a.next;do{if((c.tag&t)===t){var u=c.destroy;c.destroy=void 0,u!==void 0&&Tu(n,s,u)}c=c.next}while(c!==a)}}function Nl(t,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var s=n=n.next;do{if((s.tag&t)===t){var a=s.create;s.destroy=a()}s=s.next}while(s!==n)}}function Pu(t){var n=t.ref;if(n!==null){var s=t.stateNode;switch(t.tag){case 5:t=s;break;default:t=s}typeof n=="function"?n(t):n.current=t}}function qf(t){var n=t.alternate;n!==null&&(t.alternate=null,qf(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&(delete n[Ur],delete n[Di],delete n[Qc],delete n[Xg],delete n[Jg])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Kf(t){return t.tag===5||t.tag===3||t.tag===4}function Yf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Kf(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Mu(t,n,s){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?s.nodeType===8?s.parentNode.insertBefore(t,n):s.insertBefore(t,n):(s.nodeType===8?(n=s.parentNode,n.insertBefore(t,s)):(n=s,n.appendChild(t)),s=s._reactRootContainer,s!=null||n.onclick!==null||(n.onclick=tl));else if(a!==4&&(t=t.child,t!==null))for(Mu(t,n,s),t=t.sibling;t!==null;)Mu(t,n,s),t=t.sibling}function zu(t,n,s){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?s.insertBefore(t,n):s.appendChild(t);else if(a!==4&&(t=t.child,t!==null))for(zu(t,n,s),t=t.sibling;t!==null;)zu(t,n,s),t=t.sibling}var un=null,jr=!1;function Uo(t,n,s){for(s=s.child;s!==null;)Qf(t,n,s),s=s.sibling}function Qf(t,n,s){if(Ot&&typeof Ot.onCommitFiberUnmount=="function")try{Ot.onCommitFiberUnmount(Qn,s)}catch{}switch(s.tag){case 5:vn||ei(s,n);case 6:var a=un,c=jr;un=null,Uo(t,n,s),un=a,jr=c,un!==null&&(jr?(t=un,s=s.stateNode,t.nodeType===8?t.parentNode.removeChild(s):t.removeChild(s)):un.removeChild(s.stateNode));break;case 18:un!==null&&(jr?(t=un,s=s.stateNode,t.nodeType===8?Yc(t.parentNode,s):t.nodeType===1&&Yc(t,s),ht(t)):Yc(un,s.stateNode));break;case 4:a=un,c=jr,un=s.stateNode.containerInfo,jr=!0,Uo(t,n,s),un=a,jr=c;break;case 0:case 11:case 14:case 15:if(!vn&&(a=s.updateQueue,a!==null&&(a=a.lastEffect,a!==null))){c=a=a.next;do{var u=c,f=u.destroy;u=u.tag,f!==void 0&&((u&2)!==0||(u&4)!==0)&&Tu(s,n,f),c=c.next}while(c!==a)}Uo(t,n,s);break;case 1:if(!vn&&(ei(s,n),a=s.stateNode,typeof a.componentWillUnmount=="function"))try{a.props=s.memoizedProps,a.state=s.memoizedState,a.componentWillUnmount()}catch(b){Rt(s,n,b)}Uo(t,n,s);break;case 21:Uo(t,n,s);break;case 22:s.mode&1?(vn=(a=vn)||s.memoizedState!==null,Uo(t,n,s),vn=a):Uo(t,n,s);break;default:Uo(t,n,s)}}function Xf(t){var n=t.updateQueue;if(n!==null){t.updateQueue=null;var s=t.stateNode;s===null&&(s=t.stateNode=new hx),n.forEach(function(a){var c=Nx.bind(null,t,a);s.has(a)||(s.add(a),a.then(c,c))})}}function Nr(t,n){var s=n.deletions;if(s!==null)for(var a=0;a<s.length;a++){var c=s[a];try{var u=t,f=n,b=f;e:for(;b!==null;){switch(b.tag){case 5:un=b.stateNode,jr=!1;break e;case 3:un=b.stateNode.containerInfo,jr=!0;break e;case 4:un=b.stateNode.containerInfo,jr=!0;break e}b=b.return}if(un===null)throw Error(i(160));Qf(u,f,c),un=null,jr=!1;var j=c.alternate;j!==null&&(j.return=null),c.return=null}catch(L){Rt(c,n,L)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Jf(n,t),n=n.sibling}function Jf(t,n){var s=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Nr(n,t),Gr(t),a&4){try{Xi(3,t,t.return),Nl(3,t)}catch(Ee){Rt(t,t.return,Ee)}try{Xi(5,t,t.return)}catch(Ee){Rt(t,t.return,Ee)}}break;case 1:Nr(n,t),Gr(t),a&512&&s!==null&&ei(s,s.return);break;case 5:if(Nr(n,t),Gr(t),a&512&&s!==null&&ei(s,s.return),t.flags&32){var c=t.stateNode;try{Tt(c,"")}catch(Ee){Rt(t,t.return,Ee)}}if(a&4&&(c=t.stateNode,c!=null)){var u=t.memoizedProps,f=s!==null?s.memoizedProps:u,b=t.type,j=t.updateQueue;if(t.updateQueue=null,j!==null)try{b==="input"&&u.type==="radio"&&u.name!=null&&U(c,u),Ar(b,f);var L=Ar(b,u);for(f=0;f<j.length;f+=2){var te=j[f],re=j[f+1];te==="style"?Ir(c,re):te==="dangerouslySetInnerHTML"?Xt(c,re):te==="children"?Tt(c,re):R(c,te,re,L)}switch(b){case"input":Te(c,u);break;case"textarea":Cn(c,u);break;case"select":var Z=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!u.multiple;var ve=u.value;ve!=null?jt(c,!!u.multiple,ve,!1):Z!==!!u.multiple&&(u.defaultValue!=null?jt(c,!!u.multiple,u.defaultValue,!0):jt(c,!!u.multiple,u.multiple?[]:"",!1))}c[Di]=u}catch(Ee){Rt(t,t.return,Ee)}}break;case 6:if(Nr(n,t),Gr(t),a&4){if(t.stateNode===null)throw Error(i(162));c=t.stateNode,u=t.memoizedProps;try{c.nodeValue=u}catch(Ee){Rt(t,t.return,Ee)}}break;case 3:if(Nr(n,t),Gr(t),a&4&&s!==null&&s.memoizedState.isDehydrated)try{ht(n.containerInfo)}catch(Ee){Rt(t,t.return,Ee)}break;case 4:Nr(n,t),Gr(t);break;case 13:Nr(n,t),Gr(t),c=t.child,c.flags&8192&&(u=c.memoizedState!==null,c.stateNode.isHidden=u,!u||c.alternate!==null&&c.alternate.memoizedState!==null||(Fu=ct())),a&4&&Xf(t);break;case 22:if(te=s!==null&&s.memoizedState!==null,t.mode&1?(vn=(L=vn)||te,Nr(n,t),vn=L):Nr(n,t),Gr(t),a&8192){if(L=t.memoizedState!==null,(t.stateNode.isHidden=L)&&!te&&(t.mode&1)!==0)for(Ne=t,te=t.child;te!==null;){for(re=Ne=te;Ne!==null;){switch(Z=Ne,ve=Z.child,Z.tag){case 0:case 11:case 14:case 15:Xi(4,Z,Z.return);break;case 1:ei(Z,Z.return);var ke=Z.stateNode;if(typeof ke.componentWillUnmount=="function"){a=Z,s=Z.return;try{n=a,ke.props=n.memoizedProps,ke.state=n.memoizedState,ke.componentWillUnmount()}catch(Ee){Rt(a,s,Ee)}}break;case 5:ei(Z,Z.return);break;case 22:if(Z.memoizedState!==null){th(re);continue}}ve!==null?(ve.return=Z,Ne=ve):th(re)}te=te.sibling}e:for(te=null,re=t;;){if(re.tag===5){if(te===null){te=re;try{c=re.stateNode,L?(u=c.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none"):(b=re.stateNode,j=re.memoizedProps.style,f=j!=null&&j.hasOwnProperty("display")?j.display:null,b.style.display=cr("display",f))}catch(Ee){Rt(t,t.return,Ee)}}}else if(re.tag===6){if(te===null)try{re.stateNode.nodeValue=L?"":re.memoizedProps}catch(Ee){Rt(t,t.return,Ee)}}else if((re.tag!==22&&re.tag!==23||re.memoizedState===null||re===t)&&re.child!==null){re.child.return=re,re=re.child;continue}if(re===t)break e;for(;re.sibling===null;){if(re.return===null||re.return===t)break e;te===re&&(te=null),re=re.return}te===re&&(te=null),re.sibling.return=re.return,re=re.sibling}}break;case 19:Nr(n,t),Gr(t),a&4&&Xf(t);break;case 21:break;default:Nr(n,t),Gr(t)}}function Gr(t){var n=t.flags;if(n&2){try{e:{for(var s=t.return;s!==null;){if(Kf(s)){var a=s;break e}s=s.return}throw Error(i(160))}switch(a.tag){case 5:var c=a.stateNode;a.flags&32&&(Tt(c,""),a.flags&=-33);var u=Yf(t);zu(t,u,c);break;case 3:case 4:var f=a.stateNode.containerInfo,b=Yf(t);Mu(t,b,f);break;default:throw Error(i(161))}}catch(j){Rt(t,t.return,j)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function gx(t,n,s){Ne=t,Zf(t)}function Zf(t,n,s){for(var a=(t.mode&1)!==0;Ne!==null;){var c=Ne,u=c.child;if(c.tag===22&&a){var f=c.memoizedState!==null||jl;if(!f){var b=c.alternate,j=b!==null&&b.memoizedState!==null||vn;b=jl;var L=vn;if(jl=f,(vn=j)&&!L)for(Ne=c;Ne!==null;)f=Ne,j=f.child,f.tag===22&&f.memoizedState!==null?nh(c):j!==null?(j.return=f,Ne=j):nh(c);for(;u!==null;)Ne=u,Zf(u),u=u.sibling;Ne=c,jl=b,vn=L}eh(t)}else(c.subtreeFlags&8772)!==0&&u!==null?(u.return=c,Ne=u):eh(t)}}function eh(t){for(;Ne!==null;){var n=Ne;if((n.flags&8772)!==0){var s=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:vn||Nl(5,n);break;case 1:var a=n.stateNode;if(n.flags&4&&!vn)if(s===null)a.componentDidMount();else{var c=n.elementType===n.type?s.memoizedProps:Sr(n.type,s.memoizedProps);a.componentDidUpdate(c,s.memoizedState,a.__reactInternalSnapshotBeforeUpdate)}var u=n.updateQueue;u!==null&&ef(n,u,a);break;case 3:var f=n.updateQueue;if(f!==null){if(s=null,n.child!==null)switch(n.child.tag){case 5:s=n.child.stateNode;break;case 1:s=n.child.stateNode}ef(n,f,s)}break;case 5:var b=n.stateNode;if(s===null&&n.flags&4){s=b;var j=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":j.autoFocus&&s.focus();break;case"img":j.src&&(s.src=j.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var L=n.alternate;if(L!==null){var te=L.memoizedState;if(te!==null){var re=te.dehydrated;re!==null&&ht(re)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(i(163))}vn||n.flags&512&&Pu(n)}catch(Z){Rt(n,n.return,Z)}}if(n===t){Ne=null;break}if(s=n.sibling,s!==null){s.return=n.return,Ne=s;break}Ne=n.return}}function th(t){for(;Ne!==null;){var n=Ne;if(n===t){Ne=null;break}var s=n.sibling;if(s!==null){s.return=n.return,Ne=s;break}Ne=n.return}}function nh(t){for(;Ne!==null;){var n=Ne;try{switch(n.tag){case 0:case 11:case 15:var s=n.return;try{Nl(4,n)}catch(j){Rt(n,s,j)}break;case 1:var a=n.stateNode;if(typeof a.componentDidMount=="function"){var c=n.return;try{a.componentDidMount()}catch(j){Rt(n,c,j)}}var u=n.return;try{Pu(n)}catch(j){Rt(n,u,j)}break;case 5:var f=n.return;try{Pu(n)}catch(j){Rt(n,f,j)}}}catch(j){Rt(n,n.return,j)}if(n===t){Ne=null;break}var b=n.sibling;if(b!==null){b.return=n.return,Ne=b;break}Ne=n.return}}var xx=Math.ceil,kl=fe.ReactCurrentDispatcher,Lu=fe.ReactCurrentOwner,or=fe.ReactCurrentBatchConfig,tt=0,on=null,Bt=null,dn=0,Vn=0,ti=Oo(0),Kt=0,Ji=null,ys=0,_l=0,Ou=0,Zi=null,Pn=null,Fu=0,ni=1/0,vo=null,El=!1,Du=null,Wo=null,Cl=!1,Vo=null,$l=0,ea=0,Bu=null,Rl=-1,Il=0;function Nn(){return(tt&6)!==0?ct():Rl!==-1?Rl:Rl=ct()}function Go(t){return(t.mode&1)===0?1:(tt&2)!==0&&dn!==0?dn&-dn:ex.transition!==null?(Il===0&&(Il=$n()),Il):(t=Xe,t!==0||(t=window.event,t=t===void 0?16:en(t.type)),t)}function kr(t,n,s,a){if(50<ea)throw ea=0,Bu=null,Error(i(185));Jn(t,s,a),((tt&2)===0||t!==on)&&(t===on&&((tt&2)===0&&(_l|=s),Kt===4&&qo(t,dn)),Mn(t,a),s===1&&tt===0&&(n.mode&1)===0&&(ni=ct()+500,sl&&Do()))}function Mn(t,n){var s=t.callbackNode;Ni(t,n);var a=Dn(t,t===on?dn:0);if(a===0)s!==null&&Lt(s),t.callbackNode=null,t.callbackPriority=0;else if(n=a&-a,t.callbackPriority!==n){if(s!=null&&Lt(s),n===1)t.tag===0?Zg(oh.bind(null,t)):Hp(oh.bind(null,t)),Yg(function(){(tt&6)===0&&Do()}),s=null;else{switch(so(a)){case 1:s=zr;break;case 4:s=no;break;case 16:s=Zt;break;case 536870912:s=Lr;break;default:s=Zt}s=ph(s,rh.bind(null,t))}t.callbackPriority=n,t.callbackNode=s}}function rh(t,n){if(Rl=-1,Il=0,(tt&6)!==0)throw Error(i(327));var s=t.callbackNode;if(ri()&&t.callbackNode!==s)return null;var a=Dn(t,t===on?dn:0);if(a===0)return null;if((a&30)!==0||(a&t.expiredLanes)!==0||n)n=Al(t,a);else{n=a;var c=tt;tt|=2;var u=ih();(on!==t||dn!==n)&&(vo=null,ni=ct()+500,vs(t,n));do try{vx();break}catch(b){sh(t,b)}while(!0);su(),kl.current=u,tt=c,Bt!==null?n=0:(on=null,dn=0,n=Kt)}if(n!==0){if(n===2&&(c=xr(t),c!==0&&(a=c,n=Hu(t,c))),n===1)throw s=Ji,vs(t,0),qo(t,a),Mn(t,ct()),s;if(n===6)qo(t,a);else{if(c=t.current.alternate,(a&30)===0&&!yx(c)&&(n=Al(t,a),n===2&&(u=xr(t),u!==0&&(a=u,n=Hu(t,u))),n===1))throw s=Ji,vs(t,0),qo(t,a),Mn(t,ct()),s;switch(t.finishedWork=c,t.finishedLanes=a,n){case 0:case 1:throw Error(i(345));case 2:ws(t,Pn,vo);break;case 3:if(qo(t,a),(a&130023424)===a&&(n=Fu+500-ct(),10<n)){if(Dn(t,0)!==0)break;if(c=t.suspendedLanes,(c&a)!==a){Nn(),t.pingedLanes|=t.suspendedLanes&c;break}t.timeoutHandle=Kc(ws.bind(null,t,Pn,vo),n);break}ws(t,Pn,vo);break;case 4:if(qo(t,a),(a&4194240)===a)break;for(n=t.eventTimes,c=-1;0<a;){var f=31-mn(a);u=1<<f,f=n[f],f>c&&(c=f),a&=~u}if(a=c,a=ct()-a,a=(120>a?120:480>a?480:1080>a?1080:1920>a?1920:3e3>a?3e3:4320>a?4320:1960*xx(a/1960))-a,10<a){t.timeoutHandle=Kc(ws.bind(null,t,Pn,vo),a);break}ws(t,Pn,vo);break;case 5:ws(t,Pn,vo);break;default:throw Error(i(329))}}}return Mn(t,ct()),t.callbackNode===s?rh.bind(null,t):null}function Hu(t,n){var s=Zi;return t.current.memoizedState.isDehydrated&&(vs(t,n).flags|=256),t=Al(t,n),t!==2&&(n=Pn,Pn=s,n!==null&&Uu(n)),t}function Uu(t){Pn===null?Pn=t:Pn.push.apply(Pn,t)}function yx(t){for(var n=t;;){if(n.flags&16384){var s=n.updateQueue;if(s!==null&&(s=s.stores,s!==null))for(var a=0;a<s.length;a++){var c=s[a],u=c.getSnapshot;c=c.value;try{if(!vr(u(),c))return!1}catch{return!1}}}if(s=n.child,n.subtreeFlags&16384&&s!==null)s.return=n,n=s;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function qo(t,n){for(n&=~Ou,n&=~_l,t.suspendedLanes|=n,t.pingedLanes&=~n,t=t.expirationTimes;0<n;){var s=31-mn(n),a=1<<s;t[s]=-1,n&=~a}}function oh(t){if((tt&6)!==0)throw Error(i(327));ri();var n=Dn(t,0);if((n&1)===0)return Mn(t,ct()),null;var s=Al(t,n);if(t.tag!==0&&s===2){var a=xr(t);a!==0&&(n=a,s=Hu(t,a))}if(s===1)throw s=Ji,vs(t,0),qo(t,n),Mn(t,ct()),s;if(s===6)throw Error(i(345));return t.finishedWork=t.current.alternate,t.finishedLanes=n,ws(t,Pn,vo),Mn(t,ct()),null}function Wu(t,n){var s=tt;tt|=1;try{return t(n)}finally{tt=s,tt===0&&(ni=ct()+500,sl&&Do())}}function bs(t){Vo!==null&&Vo.tag===0&&(tt&6)===0&&ri();var n=tt;tt|=1;var s=or.transition,a=Xe;try{if(or.transition=null,Xe=1,t)return t()}finally{Xe=a,or.transition=s,tt=n,(tt&6)===0&&Do()}}function Vu(){Vn=ti.current,bt(ti)}function vs(t,n){t.finishedWork=null,t.finishedLanes=0;var s=t.timeoutHandle;if(s!==-1&&(t.timeoutHandle=-1,Kg(s)),Bt!==null)for(s=Bt.return;s!==null;){var a=s;switch(eu(a),a.tag){case 1:a=a.type.childContextTypes,a!=null&&rl();break;case 3:Js(),bt(In),bt(xn),fu();break;case 5:du(a);break;case 4:Js();break;case 13:bt(_t);break;case 19:bt(_t);break;case 10:iu(a.type._context);break;case 22:case 23:Vu()}s=s.return}if(on=t,Bt=t=Ko(t.current,null),dn=Vn=n,Kt=0,Ji=null,Ou=_l=ys=0,Pn=Zi=null,ms!==null){for(n=0;n<ms.length;n++)if(s=ms[n],a=s.interleaved,a!==null){s.interleaved=null;var c=a.next,u=s.pending;if(u!==null){var f=u.next;u.next=c,a.next=f}s.pending=a}ms=null}return t}function sh(t,n){do{var s=Bt;try{if(su(),ml.current=bl,gl){for(var a=Et.memoizedState;a!==null;){var c=a.queue;c!==null&&(c.pending=null),a=a.next}gl=!1}if(xs=0,rn=qt=Et=null,Gi=!1,qi=0,Lu.current=null,s===null||s.return===null){Kt=1,Ji=n,Bt=null;break}e:{var u=t,f=s.return,b=s,j=n;if(n=dn,b.flags|=32768,j!==null&&typeof j=="object"&&typeof j.then=="function"){var L=j,te=b,re=te.tag;if((te.mode&1)===0&&(re===0||re===11||re===15)){var Z=te.alternate;Z?(te.updateQueue=Z.updateQueue,te.memoizedState=Z.memoizedState,te.lanes=Z.lanes):(te.updateQueue=null,te.memoizedState=null)}var ve=Rf(f);if(ve!==null){ve.flags&=-257,If(ve,f,b,u,n),ve.mode&1&&$f(u,L,n),n=ve,j=L;var ke=n.updateQueue;if(ke===null){var Ee=new Set;Ee.add(j),n.updateQueue=Ee}else ke.add(j);break e}else{if((n&1)===0){$f(u,L,n),Gu();break e}j=Error(i(426))}}else if(wt&&b.mode&1){var Pt=Rf(f);if(Pt!==null){(Pt.flags&65536)===0&&(Pt.flags|=256),If(Pt,f,b,u,n),ru(Zs(j,b));break e}}u=j=Zs(j,b),Kt!==4&&(Kt=2),Zi===null?Zi=[u]:Zi.push(u),u=f;do{switch(u.tag){case 3:u.flags|=65536,n&=-n,u.lanes|=n;var A=Ef(u,j,n);Zp(u,A);break e;case 1:b=j;var _=u.type,M=u.stateNode;if((u.flags&128)===0&&(typeof _.getDerivedStateFromError=="function"||M!==null&&typeof M.componentDidCatch=="function"&&(Wo===null||!Wo.has(M)))){u.flags|=65536,n&=-n,u.lanes|=n;var ce=Cf(u,b,n);Zp(u,ce);break e}}u=u.return}while(u!==null)}lh(s)}catch($e){n=$e,Bt===s&&s!==null&&(Bt=s=s.return);continue}break}while(!0)}function ih(){var t=kl.current;return kl.current=bl,t===null?bl:t}function Gu(){(Kt===0||Kt===3||Kt===2)&&(Kt=4),on===null||(ys&268435455)===0&&(_l&268435455)===0||qo(on,dn)}function Al(t,n){var s=tt;tt|=2;var a=ih();(on!==t||dn!==n)&&(vo=null,vs(t,n));do try{bx();break}catch(c){sh(t,c)}while(!0);if(su(),tt=s,kl.current=a,Bt!==null)throw Error(i(261));return on=null,dn=0,Kt}function bx(){for(;Bt!==null;)ah(Bt)}function vx(){for(;Bt!==null&&!to();)ah(Bt)}function ah(t){var n=dh(t.alternate,t,Vn);t.memoizedProps=t.pendingProps,n===null?lh(t):Bt=n,Lu.current=null}function lh(t){var n=t;do{var s=n.alternate;if(t=n.return,(n.flags&32768)===0){if(s=px(s,n,Vn),s!==null){Bt=s;return}}else{if(s=fx(s,n),s!==null){s.flags&=32767,Bt=s;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Kt=6,Bt=null;return}}if(n=n.sibling,n!==null){Bt=n;return}Bt=n=t}while(n!==null);Kt===0&&(Kt=5)}function ws(t,n,s){var a=Xe,c=or.transition;try{or.transition=null,Xe=1,wx(t,n,s,a)}finally{or.transition=c,Xe=a}return null}function wx(t,n,s,a){do ri();while(Vo!==null);if((tt&6)!==0)throw Error(i(327));s=t.finishedWork;var c=t.finishedLanes;if(s===null)return null;if(t.finishedWork=null,t.finishedLanes=0,s===t.current)throw Error(i(177));t.callbackNode=null,t.callbackPriority=0;var u=s.lanes|s.childLanes;if(Zn(t,u),t===on&&(Bt=on=null,dn=0),(s.subtreeFlags&2064)===0&&(s.flags&2064)===0||Cl||(Cl=!0,ph(Zt,function(){return ri(),null})),u=(s.flags&15990)!==0,(s.subtreeFlags&15990)!==0||u){u=or.transition,or.transition=null;var f=Xe;Xe=1;var b=tt;tt|=4,Lu.current=null,mx(t,s),Jf(s,t),Bg(Gc),Bn=!!Vc,Gc=Vc=null,t.current=s,gx(s),fn(),tt=b,Xe=f,or.transition=u}else t.current=s;if(Cl&&(Cl=!1,Vo=t,$l=c),u=t.pendingLanes,u===0&&(Wo=null),gr(s.stateNode),Mn(t,ct()),n!==null)for(a=t.onRecoverableError,s=0;s<n.length;s++)c=n[s],a(c.value,{componentStack:c.stack,digest:c.digest});if(El)throw El=!1,t=Du,Du=null,t;return($l&1)!==0&&t.tag!==0&&ri(),u=t.pendingLanes,(u&1)!==0?t===Bu?ea++:(ea=0,Bu=t):ea=0,Do(),null}function ri(){if(Vo!==null){var t=so($l),n=or.transition,s=Xe;try{if(or.transition=null,Xe=16>t?16:t,Vo===null)var a=!1;else{if(t=Vo,Vo=null,$l=0,(tt&6)!==0)throw Error(i(331));var c=tt;for(tt|=4,Ne=t.current;Ne!==null;){var u=Ne,f=u.child;if((Ne.flags&16)!==0){var b=u.deletions;if(b!==null){for(var j=0;j<b.length;j++){var L=b[j];for(Ne=L;Ne!==null;){var te=Ne;switch(te.tag){case 0:case 11:case 15:Xi(8,te,u)}var re=te.child;if(re!==null)re.return=te,Ne=re;else for(;Ne!==null;){te=Ne;var Z=te.sibling,ve=te.return;if(qf(te),te===L){Ne=null;break}if(Z!==null){Z.return=ve,Ne=Z;break}Ne=ve}}}var ke=u.alternate;if(ke!==null){var Ee=ke.child;if(Ee!==null){ke.child=null;do{var Pt=Ee.sibling;Ee.sibling=null,Ee=Pt}while(Ee!==null)}}Ne=u}}if((u.subtreeFlags&2064)!==0&&f!==null)f.return=u,Ne=f;else e:for(;Ne!==null;){if(u=Ne,(u.flags&2048)!==0)switch(u.tag){case 0:case 11:case 15:Xi(9,u,u.return)}var A=u.sibling;if(A!==null){A.return=u.return,Ne=A;break e}Ne=u.return}}var _=t.current;for(Ne=_;Ne!==null;){f=Ne;var M=f.child;if((f.subtreeFlags&2064)!==0&&M!==null)M.return=f,Ne=M;else e:for(f=_;Ne!==null;){if(b=Ne,(b.flags&2048)!==0)try{switch(b.tag){case 0:case 11:case 15:Nl(9,b)}}catch($e){Rt(b,b.return,$e)}if(b===f){Ne=null;break e}var ce=b.sibling;if(ce!==null){ce.return=b.return,Ne=ce;break e}Ne=b.return}}if(tt=c,Do(),Ot&&typeof Ot.onPostCommitFiberRoot=="function")try{Ot.onPostCommitFiberRoot(Qn,t)}catch{}a=!0}return a}finally{Xe=s,or.transition=n}}return!1}function ch(t,n,s){n=Zs(s,n),n=Ef(t,n,1),t=Ho(t,n,1),n=Nn(),t!==null&&(Jn(t,1,n),Mn(t,n))}function Rt(t,n,s){if(t.tag===3)ch(t,t,s);else for(;n!==null;){if(n.tag===3){ch(n,t,s);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Wo===null||!Wo.has(a))){t=Zs(s,t),t=Cf(n,t,1),n=Ho(n,t,1),t=Nn(),n!==null&&(Jn(n,1,t),Mn(n,t));break}}n=n.return}}function Sx(t,n,s){var a=t.pingCache;a!==null&&a.delete(n),n=Nn(),t.pingedLanes|=t.suspendedLanes&s,on===t&&(dn&s)===s&&(Kt===4||Kt===3&&(dn&130023424)===dn&&500>ct()-Fu?vs(t,0):Ou|=s),Mn(t,n)}function uh(t,n){n===0&&((t.mode&1)===0?n=1:(n=Xn,Xn<<=1,(Xn&130023424)===0&&(Xn=4194304)));var s=Nn();t=xo(t,n),t!==null&&(Jn(t,n,s),Mn(t,s))}function jx(t){var n=t.memoizedState,s=0;n!==null&&(s=n.retryLane),uh(t,s)}function Nx(t,n){var s=0;switch(t.tag){case 13:var a=t.stateNode,c=t.memoizedState;c!==null&&(s=c.retryLane);break;case 19:a=t.stateNode;break;default:throw Error(i(314))}a!==null&&a.delete(n),uh(t,s)}var dh;dh=function(t,n,s){if(t!==null)if(t.memoizedProps!==n.pendingProps||In.current)Tn=!0;else{if((t.lanes&s)===0&&(n.flags&128)===0)return Tn=!1,dx(t,n,s);Tn=(t.flags&131072)!==0}else Tn=!1,wt&&(n.flags&1048576)!==0&&Up(n,al,n.index);switch(n.lanes=0,n.tag){case 2:var a=n.type;Sl(t,n),t=n.pendingProps;var c=Vs(n,xn.current);Xs(n,s),c=gu(null,n,a,t,c,s);var u=xu();return n.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,An(a)?(u=!0,ol(n)):u=!1,n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,cu(n),c.updater=vl,n.stateNode=c,c._reactInternals=n,ju(n,a,t,s),n=Eu(null,n,a,!0,u,s)):(n.tag=0,wt&&u&&Zc(n),jn(null,n,c,s),n=n.child),n;case 16:a=n.elementType;e:{switch(Sl(t,n),t=n.pendingProps,c=a._init,a=c(a._payload),n.type=a,c=n.tag=_x(a),t=Sr(a,t),c){case 0:n=_u(null,n,a,t,s);break e;case 1:n=Lf(null,n,a,t,s);break e;case 11:n=Af(null,n,a,t,s);break e;case 14:n=Tf(null,n,a,Sr(a.type,t),s);break e}throw Error(i(306,a,""))}return n;case 0:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:Sr(a,c),_u(t,n,a,c,s);case 1:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:Sr(a,c),Lf(t,n,a,c,s);case 3:e:{if(Of(n),t===null)throw Error(i(387));a=n.pendingProps,u=n.memoizedState,c=u.element,Jp(t,n),fl(n,a,null,s);var f=n.memoizedState;if(a=f.element,u.isDehydrated)if(u={element:a,isDehydrated:!1,cache:f.cache,pendingSuspenseBoundaries:f.pendingSuspenseBoundaries,transitions:f.transitions},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){c=Zs(Error(i(423)),n),n=Ff(t,n,a,s,c);break e}else if(a!==c){c=Zs(Error(i(424)),n),n=Ff(t,n,a,s,c);break e}else for(Wn=Lo(n.stateNode.containerInfo.firstChild),Un=n,wt=!0,wr=null,s=Qp(n,null,a,s),n.child=s;s;)s.flags=s.flags&-3|4096,s=s.sibling;else{if(Ks(),a===c){n=bo(t,n,s);break e}jn(t,n,a,s)}n=n.child}return n;case 5:return tf(n),t===null&&nu(n),a=n.type,c=n.pendingProps,u=t!==null?t.memoizedProps:null,f=c.children,qc(a,c)?f=null:u!==null&&qc(a,u)&&(n.flags|=32),zf(t,n),jn(t,n,f,s),n.child;case 6:return t===null&&nu(n),null;case 13:return Df(t,n,s);case 4:return uu(n,n.stateNode.containerInfo),a=n.pendingProps,t===null?n.child=Ys(n,null,a,s):jn(t,n,a,s),n.child;case 11:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:Sr(a,c),Af(t,n,a,c,s);case 7:return jn(t,n,n.pendingProps,s),n.child;case 8:return jn(t,n,n.pendingProps.children,s),n.child;case 12:return jn(t,n,n.pendingProps.children,s),n.child;case 10:e:{if(a=n.type._context,c=n.pendingProps,u=n.memoizedProps,f=c.value,gt(ul,a._currentValue),a._currentValue=f,u!==null)if(vr(u.value,f)){if(u.children===c.children&&!In.current){n=bo(t,n,s);break e}}else for(u=n.child,u!==null&&(u.return=n);u!==null;){var b=u.dependencies;if(b!==null){f=u.child;for(var j=b.firstContext;j!==null;){if(j.context===a){if(u.tag===1){j=yo(-1,s&-s),j.tag=2;var L=u.updateQueue;if(L!==null){L=L.shared;var te=L.pending;te===null?j.next=j:(j.next=te.next,te.next=j),L.pending=j}}u.lanes|=s,j=u.alternate,j!==null&&(j.lanes|=s),au(u.return,s,n),b.lanes|=s;break}j=j.next}}else if(u.tag===10)f=u.type===n.type?null:u.child;else if(u.tag===18){if(f=u.return,f===null)throw Error(i(341));f.lanes|=s,b=f.alternate,b!==null&&(b.lanes|=s),au(f,s,n),f=u.sibling}else f=u.child;if(f!==null)f.return=u;else for(f=u;f!==null;){if(f===n){f=null;break}if(u=f.sibling,u!==null){u.return=f.return,f=u;break}f=f.return}u=f}jn(t,n,c.children,s),n=n.child}return n;case 9:return c=n.type,a=n.pendingProps.children,Xs(n,s),c=nr(c),a=a(c),n.flags|=1,jn(t,n,a,s),n.child;case 14:return a=n.type,c=Sr(a,n.pendingProps),c=Sr(a.type,c),Tf(t,n,a,c,s);case 15:return Pf(t,n,n.type,n.pendingProps,s);case 17:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:Sr(a,c),Sl(t,n),n.tag=1,An(a)?(t=!0,ol(n)):t=!1,Xs(n,s),kf(n,a,c),ju(n,a,c,s),Eu(null,n,a,!0,t,s);case 19:return Hf(t,n,s);case 22:return Mf(t,n,s)}throw Error(i(156,n.tag))};function ph(t,n){return Co(t,n)}function kx(t,n,s,a){this.tag=t,this.key=s,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function sr(t,n,s,a){return new kx(t,n,s,a)}function qu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function _x(t){if(typeof t=="function")return qu(t)?1:0;if(t!=null){if(t=t.$$typeof,t===_e)return 11;if(t===Me)return 14}return 2}function Ko(t,n){var s=t.alternate;return s===null?(s=sr(t.tag,n,t.key,t.mode),s.elementType=t.elementType,s.type=t.type,s.stateNode=t.stateNode,s.alternate=t,t.alternate=s):(s.pendingProps=n,s.type=t.type,s.flags=0,s.subtreeFlags=0,s.deletions=null),s.flags=t.flags&14680064,s.childLanes=t.childLanes,s.lanes=t.lanes,s.child=t.child,s.memoizedProps=t.memoizedProps,s.memoizedState=t.memoizedState,s.updateQueue=t.updateQueue,n=t.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},s.sibling=t.sibling,s.index=t.index,s.ref=t.ref,s}function Tl(t,n,s,a,c,u){var f=2;if(a=t,typeof t=="function")qu(t)&&(f=1);else if(typeof t=="string")f=5;else e:switch(t){case ee:return Ss(s.children,c,u,n);case Se:f=8,c|=8;break;case P:return t=sr(12,s,n,c|2),t.elementType=P,t.lanes=u,t;case J:return t=sr(13,s,n,c),t.elementType=J,t.lanes=u,t;case F:return t=sr(19,s,n,c),t.elementType=F,t.lanes=u,t;case me:return Pl(s,c,u,n);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Be:f=10;break e;case ye:f=9;break e;case _e:f=11;break e;case Me:f=14;break e;case Ie:f=16,a=null;break e}throw Error(i(130,t==null?t:typeof t,""))}return n=sr(f,s,n,c),n.elementType=t,n.type=a,n.lanes=u,n}function Ss(t,n,s,a){return t=sr(7,t,a,n),t.lanes=s,t}function Pl(t,n,s,a){return t=sr(22,t,a,n),t.elementType=me,t.lanes=s,t.stateNode={isHidden:!1},t}function Ku(t,n,s){return t=sr(6,t,null,n),t.lanes=s,t}function Yu(t,n,s){return n=sr(4,t.children!==null?t.children:[],t.key,n),n.lanes=s,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}function Ex(t,n,s,a,c){this.tag=n,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=is(0),this.expirationTimes=is(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=is(0),this.identifierPrefix=a,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function Qu(t,n,s,a,c,u,f,b,j){return t=new Ex(t,n,s,b,j),n===1?(n=1,u===!0&&(n|=8)):n=0,u=sr(3,null,null,n),t.current=u,u.stateNode=t,u.memoizedState={element:a,isDehydrated:s,cache:null,transitions:null,pendingSuspenseBoundaries:null},cu(u),t}function Cx(t,n,s){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ge,key:a==null?null:""+a,children:t,containerInfo:n,implementation:s}}function fh(t){if(!t)return Fo;t=t._reactInternals;e:{if(lt(t)!==t||t.tag!==1)throw Error(i(170));var n=t;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(An(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(i(171))}if(t.tag===1){var s=t.type;if(An(s))return Dp(t,s,n)}return n}function hh(t,n,s,a,c,u,f,b,j){return t=Qu(s,a,!0,t,c,u,f,b,j),t.context=fh(null),s=t.current,a=Nn(),c=Go(s),u=yo(a,c),u.callback=n??null,Ho(s,u,c),t.current.lanes=c,Jn(t,c,a),Mn(t,a),t}function Ml(t,n,s,a){var c=n.current,u=Nn(),f=Go(c);return s=fh(s),n.context===null?n.context=s:n.pendingContext=s,n=yo(u,f),n.payload={element:t},a=a===void 0?null:a,a!==null&&(n.callback=a),t=Ho(c,n,f),t!==null&&(kr(t,c,f,u),pl(t,c,f)),f}function zl(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function mh(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var s=t.retryLane;t.retryLane=s!==0&&s<n?s:n}}function Xu(t,n){mh(t,n),(t=t.alternate)&&mh(t,n)}function $x(){return null}var gh=typeof reportError=="function"?reportError:function(t){console.error(t)};function Ju(t){this._internalRoot=t}Ll.prototype.render=Ju.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(i(409));Ml(t,n,null,null)},Ll.prototype.unmount=Ju.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;bs(function(){Ml(null,t,null,null)}),n[fo]=null}};function Ll(t){this._internalRoot=t}Ll.prototype.unstable_scheduleHydration=function(t){if(t){var n=as();t={blockedOn:null,target:t,priority:n};for(var s=0;s<oe.length&&n!==0&&n<oe[s].priority;s++);oe.splice(s,0,t),s===0&&Ye(t)}};function Zu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Ol(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function xh(){}function Rx(t,n,s,a,c){if(c){if(typeof a=="function"){var u=a;a=function(){var L=zl(f);u.call(L)}}var f=hh(n,a,t,0,null,!1,!1,"",xh);return t._reactRootContainer=f,t[fo]=f.current,Oi(t.nodeType===8?t.parentNode:t),bs(),f}for(;c=t.lastChild;)t.removeChild(c);if(typeof a=="function"){var b=a;a=function(){var L=zl(j);b.call(L)}}var j=Qu(t,0,!1,null,null,!1,!1,"",xh);return t._reactRootContainer=j,t[fo]=j.current,Oi(t.nodeType===8?t.parentNode:t),bs(function(){Ml(n,j,s,a)}),j}function Fl(t,n,s,a,c){var u=s._reactRootContainer;if(u){var f=u;if(typeof c=="function"){var b=c;c=function(){var j=zl(f);b.call(j)}}Ml(n,f,t,c)}else f=Rx(s,n,t,c,a);return zl(f)}st=function(t){switch(t.tag){case 3:var n=t.stateNode;if(n.current.memoizedState.isDehydrated){var s=Fn(n.pendingLanes);s!==0&&(oo(n,s|1),Mn(n,ct()),(tt&6)===0&&(ni=ct()+500,Do()))}break;case 13:bs(function(){var a=xo(t,1);if(a!==null){var c=Nn();kr(a,t,1,c)}}),Xu(t,1)}},Or=function(t){if(t.tag===13){var n=xo(t,134217728);if(n!==null){var s=Nn();kr(n,t,134217728,s)}Xu(t,134217728)}},Gt=function(t){if(t.tag===13){var n=Go(t),s=xo(t,n);if(s!==null){var a=Nn();kr(s,t,n,a)}Xu(t,n)}},as=function(){return Xe},Pe=function(t,n){var s=Xe;try{return Xe=t,n()}finally{Xe=s}},q=function(t,n,s){switch(n){case"input":if(Te(t,s),n=s.name,s.type==="radio"&&n!=null){for(s=t;s.parentNode;)s=s.parentNode;for(s=s.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<s.length;n++){var a=s[n];if(a!==t&&a.form===t.form){var c=nl(a);if(!c)throw Error(i(90));St(a),Te(a,c)}}}break;case"textarea":Cn(t,s);break;case"select":n=s.value,n!=null&&jt(t,!!s.multiple,n,!1)}},qn=Wu,dr=bs;var Ix={usingClientEntryPoint:!1,Events:[Bi,Us,nl,Jt,Tr,Wu]},ta={findFiberByHostInstance:ds,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Ax={bundleType:ta.bundleType,version:ta.version,rendererPackageName:ta.rendererPackageName,rendererConfig:ta.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:fe.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=mr(t),t===null?null:t.stateNode},findFiberByHostInstance:ta.findFiberByHostInstance||$x,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Dl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Dl.isDisabled&&Dl.supportsFiber)try{Qn=Dl.inject(Ax),Ot=Dl}catch{}}return zn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Ix,zn.createPortal=function(t,n){var s=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Zu(n))throw Error(i(200));return Cx(t,n,null,s)},zn.createRoot=function(t,n){if(!Zu(t))throw Error(i(299));var s=!1,a="",c=gh;return n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(c=n.onRecoverableError)),n=Qu(t,1,!1,null,null,s,!1,a,c),t[fo]=n.current,Oi(t.nodeType===8?t.parentNode:t),new Ju(n)},zn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(i(188)):(t=Object.keys(t).join(","),Error(i(268,t)));return t=mr(n),t=t===null?null:t.stateNode,t},zn.flushSync=function(t){return bs(t)},zn.hydrate=function(t,n,s){if(!Ol(n))throw Error(i(200));return Fl(null,t,n,!0,s)},zn.hydrateRoot=function(t,n,s){if(!Zu(t))throw Error(i(405));var a=s!=null&&s.hydratedSources||null,c=!1,u="",f=gh;if(s!=null&&(s.unstable_strictMode===!0&&(c=!0),s.identifierPrefix!==void 0&&(u=s.identifierPrefix),s.onRecoverableError!==void 0&&(f=s.onRecoverableError)),n=hh(n,null,t,1,s??null,c,!1,u,f),t[fo]=n.current,Oi(t),a)for(t=0;t<a.length;t++)s=a[t],c=s._getVersion,c=c(s._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[s,c]:n.mutableSourceEagerHydrationData.push(s,c);return new Ll(n)},zn.render=function(t,n,s){if(!Ol(n))throw Error(i(200));return Fl(null,t,n,!1,s)},zn.unmountComponentAtNode=function(t){if(!Ol(t))throw Error(i(40));return t._reactRootContainer?(bs(function(){Fl(null,null,t,!1,function(){t._reactRootContainer=null,t[fo]=null})}),!0):!1},zn.unstable_batchedUpdates=Wu,zn.unstable_renderSubtreeIntoContainer=function(t,n,s,a){if(!Ol(s))throw Error(i(200));if(t==null||t._reactInternals===void 0)throw Error(i(38));return Fl(t,n,s,!1,a)},zn.version="18.3.1-next-f1338f8080-20240426",zn}var _h;function Ux(){if(_h)return nd.exports;_h=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(o){console.error(o)}}return e(),nd.exports=Hx(),nd.exports}var Eh;function Wx(){if(Eh)return Bl;Eh=1;var e=Ux();return Bl.createRoot=e.createRoot,Bl.hydrateRoot=e.hydrateRoot,Bl}var Vx=Wx();const Gx="modulepreload",qx=function(e){return"/"+e},Ch={},Rs=function(o,i,l){let d=Promise.resolve();if(i&&i.length>0){let m=function(H){return Promise.all(H.map($=>Promise.resolve($).then(T=>({status:"fulfilled",value:T}),T=>({status:"rejected",reason:T}))))};document.getElementsByTagName("link");const g=document.querySelector("meta[property=csp-nonce]"),x=(g==null?void 0:g.nonce)||(g==null?void 0:g.getAttribute("nonce"));d=m(i.map(H=>{if(H=qx(H),H in Ch)return;Ch[H]=!0;const $=H.endsWith(".css"),T=$?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${H}"]${T}`))return;const O=document.createElement("link");if(O.rel=$?"stylesheet":Gx,$||(O.as="script"),O.crossOrigin="",O.href=H,x&&O.setAttribute("nonce",x),document.head.appendChild(O),$)return new Promise((X,se)=>{O.addEventListener("load",X),O.addEventListener("error",()=>se(new Error(`Unable to preload CSS for ${H}`)))})}))}function p(m){const g=new Event("vite:preloadError",{cancelable:!0});if(g.payload=m,window.dispatchEvent(g),!g.defaultPrevented)throw m}return d.then(m=>{for(const g of m||[])g.status==="rejected"&&p(g.reason);return o().catch(p)})};var vt="-ms-",ja="-moz-",it="-webkit-",Dm="comm",jc="rule",ep="decl",Kx="@import",Yx="@namespace",Bm="@keyframes",Qx="@layer",Hm=Math.abs,tp=String.fromCharCode,Pd=Object.assign;function Xx(e,o){return Yt(e,0)^45?(((o<<2^Yt(e,0))<<2^Yt(e,1))<<2^Yt(e,2))<<2^Yt(e,3):0}function Um(e){return e.trim()}function No(e,o){return(e=o.exec(e))?e[0]:e}function Ke(e,o,i){return e.replace(o,i)}function Zl(e,o,i){return e.indexOf(o,i)}function Yt(e,o){return e.charCodeAt(o)|0}function $s(e,o,i){return e.slice(o,i)}function Er(e){return e.length}function Wm(e){return e.length}function xa(e,o){return o.push(e),e}function Jx(e,o){return e.map(o).join("")}function $h(e,o){return e.filter(function(i){return!No(i,o)})}var Nc=1,xi=1,Vm=0,lr=0,Ht=0,vi="";function kc(e,o,i,l,d,p,m,g){return{value:e,root:o,parent:i,type:l,props:d,children:p,line:Nc,column:xi,length:m,return:"",siblings:g}}function Xo(e,o){return Pd(kc("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},o)}function oi(e){for(;e.root;)e=Xo(e.root,{children:[e]});xa(e,e.siblings)}function Zx(){return Ht}function e0(){return Ht=lr>0?Yt(vi,--lr):0,xi--,Ht===10&&(xi=1,Nc--),Ht}function Rr(){return Ht=lr<Vm?Yt(vi,lr++):0,xi++,Ht===10&&(xi=1,Nc++),Ht}function Jo(){return Yt(vi,lr)}function ec(){return lr}function _c(e,o){return $s(vi,e,o)}function _a(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function t0(e){return Nc=xi=1,Vm=Er(vi=e),lr=0,[]}function n0(e){return vi="",e}function sd(e){return Um(_c(lr-1,Md(e===91?e+2:e===40?e+1:e)))}function r0(e){for(;(Ht=Jo())&&Ht<33;)Rr();return _a(e)>2||_a(Ht)>3?"":" "}function o0(e,o){for(;--o&&Rr()&&!(Ht<48||Ht>102||Ht>57&&Ht<65||Ht>70&&Ht<97););return _c(e,ec()+(o<6&&Jo()==32&&Rr()==32))}function Md(e){for(;Rr();)switch(Ht){case e:return lr;case 34:case 39:e!==34&&e!==39&&Md(Ht);break;case 40:e===41&&Md(e);break;case 92:Rr();break}return lr}function s0(e,o){for(;Rr()&&e+Ht!==57;)if(e+Ht===84&&Jo()===47)break;return"/*"+_c(o,lr-1)+"*"+tp(e===47?e:Rr())}function i0(e){for(;!_a(Jo());)Rr();return _c(e,lr)}function a0(e){return n0(tc("",null,null,null,[""],e=t0(e),0,[0],e))}function tc(e,o,i,l,d,p,m,g,x){for(var H=0,$=0,T=m,O=0,X=0,se=0,ae=1,G=1,K=1,E=0,R="",fe=d,ne=p,ge=l,ee=R;G;)switch(se=E,E=Rr()){case 40:if(se!=108&&Yt(ee,T-1)==58){Zl(ee+=Ke(sd(E),"&","&\f"),"&\f",Hm(H?g[H-1]:0))!=-1&&(K=-1);break}case 34:case 39:case 91:ee+=sd(E);break;case 9:case 10:case 13:case 32:ee+=r0(se);break;case 92:ee+=o0(ec()-1,7);continue;case 47:switch(Jo()){case 42:case 47:xa(l0(s0(Rr(),ec()),o,i,x),x),(_a(se||1)==5||_a(Jo()||1)==5)&&Er(ee)&&$s(ee,-1,void 0)!==" "&&(ee+=" ");break;default:ee+="/"}break;case 123*ae:g[H++]=Er(ee)*K;case 125*ae:case 59:case 0:switch(E){case 0:case 125:G=0;case 59+$:K==-1&&(ee=Ke(ee,/\f/g,"")),X>0&&(Er(ee)-T||ae===0&&se===47)&&xa(X>32?Ih(ee+";",l,i,T-1,x):Ih(Ke(ee," ","")+";",l,i,T-2,x),x);break;case 59:ee+=";";default:if(xa(ge=Rh(ee,o,i,H,$,d,g,R,fe=[],ne=[],T,p),p),E===123)if($===0)tc(ee,o,ge,ge,fe,p,T,g,ne);else{switch(O){case 99:if(Yt(ee,3)===110)break;case 108:if(Yt(ee,2)===97)break;default:$=0;case 100:case 109:case 115:}$?tc(e,ge,ge,l&&xa(Rh(e,ge,ge,0,0,d,g,R,d,fe=[],T,ne),ne),d,ne,T,g,l?fe:ne):tc(ee,ge,ge,ge,[""],ne,0,g,ne)}}H=$=X=0,ae=K=1,R=ee="",T=m;break;case 58:T=1+Er(ee),X=se;default:if(ae<1){if(E==123)--ae;else if(E==125&&ae++==0&&e0()==125)continue}switch(ee+=tp(E),E*ae){case 38:K=$>0?1:(ee+="\f",-1);break;case 44:g[H++]=(Er(ee)-1)*K,K=1;break;case 64:Jo()===45&&(ee+=sd(Rr())),O=Jo(),$=T=Er(R=ee+=i0(ec())),E++;break;case 45:se===45&&Er(ee)==2&&(ae=0)}}return p}function Rh(e,o,i,l,d,p,m,g,x,H,$,T){for(var O=d-1,X=d===0?p:[""],se=Wm(X),ae=0,G=0,K=0;ae<l;++ae)for(var E=0,R=$s(e,O+1,O=Hm(G=m[ae])),fe=e;E<se;++E)(fe=Um(G>0?X[E]+" "+R:Ke(R,/&\f/g,X[E])))&&(x[K++]=fe);return kc(e,o,i,d===0?jc:g,x,H,$,T)}function l0(e,o,i,l){return kc(e,o,i,Dm,tp(Zx()),$s(e,2,-2),0,l)}function Ih(e,o,i,l,d){return kc(e,o,i,ep,$s(e,0,l),$s(e,l+1,-1),l,d)}function Gm(e,o,i){switch(Xx(e,o)){case 5103:return it+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return it+e+e;case 4855:return it+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return ja+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return it+e+ja+e+vt+e+e;case 5936:switch(Yt(e,o+11)){case 114:return it+e+vt+Ke(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return it+e+vt+Ke(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return it+e+vt+Ke(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return it+e+vt+e+e;case 6165:return it+e+vt+"flex-"+e+e;case 5187:return it+e+Ke(e,/(\w+).+(:[^]+)/,it+"box-$1$2"+vt+"flex-$1$2")+e;case 5443:return it+e+vt+"flex-item-"+Ke(e,/flex-|-self/g,"")+(No(e,/flex-|baseline/)?"":vt+"grid-row-"+Ke(e,/flex-|-self/g,""))+e;case 4675:return it+e+vt+"flex-line-pack"+Ke(e,/align-content|flex-|-self/g,"")+e;case 5548:return it+e+vt+Ke(e,"shrink","negative")+e;case 5292:return it+e+vt+Ke(e,"basis","preferred-size")+e;case 6060:return it+"box-"+Ke(e,"-grow","")+it+e+vt+Ke(e,"grow","positive")+e;case 4554:return it+Ke(e,/([^-])(transform)/g,"$1"+it+"$2")+e;case 6187:return Ke(Ke(Ke(e,/(zoom-|grab)/,it+"$1"),/(image-set)/,it+"$1"),e,"")+e;case 5495:case 3959:return Ke(e,/(image-set\([^]*)/,it+"$1$`$1");case 4968:return Ke(Ke(e,/(.+:)(flex-)?(.*)/,it+"box-pack:$3"+vt+"flex-pack:$3"),/space-between/,"justify")+it+e+e;case 4200:if(!No(e,/flex-|baseline/))return vt+"grid-column-align"+$s(e,o)+e;break;case 2592:case 3360:return vt+Ke(e,"template-","")+e;case 4384:case 3616:return i&&i.some(function(l,d){return o=d,No(l.props,/grid-\w+-end/)})?~Zl(e+(i=i[o].value),"span",0)?e:vt+Ke(e,"-start","")+e+vt+"grid-row-span:"+(~Zl(i,"span",0)?No(i,/\d+/):+No(i,/\d+/)-+No(e,/\d+/))+";":vt+Ke(e,"-start","")+e;case 4896:case 4128:return i&&i.some(function(l){return No(l.props,/grid-\w+-start/)})?e:vt+Ke(Ke(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return Ke(e,/(.+)-inline(.+)/,it+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Er(e)-1-o>6)switch(Yt(e,o+1)){case 109:if(Yt(e,o+4)!==45)break;case 102:return Ke(e,/(.+:)(.+)-([^]+)/,"$1"+it+"$2-$3$1"+ja+(Yt(e,o+3)==108?"$3":"$2-$3"))+e;case 115:return~Zl(e,"stretch",0)?Gm(Ke(e,"stretch","fill-available"),o,i)+e:e}break;case 5152:case 5920:return Ke(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(l,d,p,m,g,x,H){return vt+d+":"+p+H+(m?vt+d+"-span:"+(g?x:+x-+p)+H:"")+e});case 4949:if(Yt(e,o+6)===121)return Ke(e,":",":"+it)+e;break;case 6444:switch(Yt(e,Yt(e,14)===45?18:11)){case 120:return Ke(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+it+(Yt(e,14)===45?"inline-":"")+"box$3$1"+it+"$2$3$1"+vt+"$2box$3")+e;case 100:return Ke(e,":",":"+vt)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Ke(e,"scroll-","scroll-snap-")+e}return e}function hc(e,o){for(var i="",l=0;l<e.length;l++)i+=o(e[l],l,e,o)||"";return i}function c0(e,o,i,l){switch(e.type){case Qx:if(e.children.length)break;case Kx:case Yx:case ep:return e.return=e.return||e.value;case Dm:return"";case Bm:return e.return=e.value+"{"+hc(e.children,l)+"}";case jc:if(!Er(e.value=e.props.join(",")))return""}return Er(i=hc(e.children,l))?e.return=e.value+"{"+i+"}":""}function u0(e){var o=Wm(e);return function(i,l,d,p){for(var m="",g=0;g<o;g++)m+=e[g](i,l,d,p)||"";return m}}function d0(e){return function(o){o.root||(o=o.return)&&e(o)}}function p0(e,o,i,l){if(e.length>-1&&!e.return)switch(e.type){case ep:e.return=Gm(e.value,e.length,i);return;case Bm:return hc([Xo(e,{value:Ke(e.value,"@","@"+it)})],l);case jc:if(e.length)return Jx(i=e.props,function(d){switch(No(d,l=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":oi(Xo(e,{props:[Ke(d,/:(read-\w+)/,":"+ja+"$1")]})),oi(Xo(e,{props:[d]})),Pd(e,{props:$h(i,l)});break;case"::placeholder":oi(Xo(e,{props:[Ke(d,/:(plac\w+)/,":"+it+"input-$1")]})),oi(Xo(e,{props:[Ke(d,/:(plac\w+)/,":"+ja+"$1")]})),oi(Xo(e,{props:[Ke(d,/:(plac\w+)/,vt+"input-$1")]})),oi(Xo(e,{props:[d]})),Pd(e,{props:$h(i,l)});break}return""})}}var hi={};function _o(e,...o){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${o.length>0?` Args: ${o.join(", ")}`:""}`)}var id,ad;const yi=typeof process<"u"&&hi!==void 0&&(hi.REACT_APP_SC_ATTR||hi.SC_ATTR)||"data-styled",qm="active",Km="data-styled-version",Ec="6.6.0",np=`/*!sc*/
`,Na=typeof window<"u"&&typeof document<"u";if(!Qt.createContext)throw _o(19);function Ah(e){if(typeof process<"u"&&hi!==void 0){const o=hi[e];if(o!==void 0&&o!=="")return o!=="false"}}const f0=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(ad=(id=Ah("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&id!==void 0?id:Ah("SC_DISABLE_SPEEDY"))!==null&&ad!==void 0?ad:typeof process<"u"&&hi!==void 0&&!1),Ym="sc-keyframes-",h0={};let nc=new Map,mc=new Map,rc=1;const ya=e=>{if(nc.has(e))return nc.get(e);for(;mc.has(rc);)rc++;const o=rc++;return nc.set(e,o),mc.set(o,e),o},m0=e=>mc.get(e),g0=(e,o)=>{rc=o+1,nc.set(e,o),mc.set(o,e)},rp=Object.freeze([]),bi=Object.freeze({});function Qm(e,o,i=bi){return e.theme!==i.theme&&e.theme||o||i.theme}const x0=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,y0=/(^-|-$)/g;function Xm(e){return e.replace(x0,"-").replace(y0,"")}const b0=/(a)(d)/gi,Th=e=>String.fromCharCode(e+(e>25?39:97));function op(e){let o,i="";for(o=Math.abs(e);o>52;o=o/52|0)i=Th(o%52)+i;return(Th(o%52)+i).replace(b0,"$1-$2")}const zd=5381,Es=(e,o)=>{let i=o.length;for(;i;)e=33*e^o.charCodeAt(--i);return e},Jm=e=>Es(zd,e);function sp(e){return op(Jm(e)>>>0)}function v0(e){return e.displayName||e.name||"Component"}function Ld(e){return typeof e=="string"&&!0}function w0(e){return Ld(e)?`styled.${e}`:`Styled(${v0(e)})`}const Zm=Symbol.for("react.memo"),S0=Symbol.for("react.forward_ref"),j0={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},N0={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},eg={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},k0={[S0]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[Zm]:eg};function Ph(e){return("type"in(o=e)&&o.type.$$typeof)===Zm?eg:"$$typeof"in e?k0[e.$$typeof]:j0;var o}const _0=Object.defineProperty,E0=Object.getOwnPropertyNames,C0=Object.getOwnPropertySymbols,$0=Object.getOwnPropertyDescriptor,R0=Object.getPrototypeOf,I0=Object.prototype;function tg(e,o,i){if(typeof o!="string"){const l=R0(o);l&&l!==I0&&tg(e,l,i);const d=E0(o).concat(C0(o)),p=Ph(e),m=Ph(o);for(let g=0;g<d.length;++g){const x=d[g];if(!(x in N0||i&&i[x]||m&&x in m||p&&x in p)){const H=$0(o,x);try{_0(e,x,H)}catch{}}}}return e}function wi(e){return typeof e=="function"}const A0=Symbol.for("react.forward_ref");function ip(e){return e!=null&&(typeof e=="object"||typeof e=="function")&&e.$$typeof===A0&&"styledComponentId"in e}function ba(e,o){return e&&o?e+" "+o:e||o||""}function gc(e,o){return e.join("")}function Ea(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function Od(e,o,i=!1){if(!i&&!Ea(e)&&!Array.isArray(e))return o;if(Array.isArray(o))for(let l=0;l<o.length;l++)e[l]=Od(e[l],o[l]);else if(Ea(o))for(const l in o)e[l]=Od(e[l],o[l]);return e}function ap(e,o){Object.defineProperty(e,"toString",{value:o})}const T0=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let o=this._cIndex;if(e>this._cGroup)for(let i=this._cGroup;i<e;i++)o+=this.groupSizes[i];else for(let i=this._cGroup-1;i>=e;i--)o-=this.groupSizes[i];return this._cGroup=e,this._cIndex=o,o}insertRules(e,o){if(e>=this.groupSizes.length){const d=this.groupSizes,p=d.length;let m=p;for(;e>=m;)if(m<<=1,m<0)throw _o(16,`${e}`);this.groupSizes=new Uint32Array(m),this.groupSizes.set(d),this.length=m;for(let g=p;g<m;g++)this.groupSizes[g]=0}let i=this.indexOfGroup(e+1),l=0;for(let d=0,p=o.length;d<p;d++)this.tag.insertRule(i,o[d])&&(this.groupSizes[e]++,i++,l++);l>0&&this._cGroup>e&&(this._cIndex+=l)}clearGroup(e){if(e<this.length){const o=this.groupSizes[e],i=this.indexOfGroup(e),l=i+o;this.groupSizes[e]=0;for(let d=i;d<l;d++)this.tag.deleteRule(i);o>0&&this._cGroup>e&&(this._cIndex-=o)}}getGroup(e){let o="";if(e>=this.length||this.groupSizes[e]===0)return o;const i=this.groupSizes[e],l=this.indexOfGroup(e),d=l+i;for(let p=l;p<d;p++)o+=this.tag.getRule(p)+np;return o}},P0=`style[${yi}][${Km}="${Ec}"]`,M0=new RegExp(`^${yi}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),Mh=e=>typeof ShadowRoot<"u"&&e instanceof ShadowRoot||"host"in e&&e.nodeType===11,Fd=e=>{if(!e)return document;if(Mh(e))return e;if("getRootNode"in e){const o=e.getRootNode();if(Mh(o))return o}return document},z0=(e,o,i)=>{const l=i.split(",");let d;for(let p=0,m=l.length;p<m;p++)(d=l[p])&&e.registerName(o,d)},L0=(e,o)=>{var i;const l=((i=o.textContent)!==null&&i!==void 0?i:"").split(np),d=[];for(let p=0,m=l.length;p<m;p++){const g=l[p].trim();if(!g)continue;const x=g.match(M0);if(x){const H=0|parseInt(x[1],10),$=x[2];H!==0&&(g0($,H),z0(e,$,x[3]),e.getTag().insertRules(H,d)),d.length=0}else d.push(g)}},ld=e=>{const i=Fd(e.options.target).querySelectorAll(P0);for(let l=0,d=i.length;l<d;l++){const p=i[l];p&&p.getAttribute(yi)!==qm&&(L0(e,p),p.parentNode&&p.parentNode.removeChild(p))}};let ra=!1;function O0(){if(ra!==!1)return ra;if(typeof document<"u"){const e=document.head.querySelector('meta[property="csp-nonce"]');if(e)return ra=e.nonce||e.getAttribute("content")||void 0;const o=document.head.querySelector('meta[name="sc-nonce"]');if(o)return ra=o.getAttribute("content")||void 0}return ra=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const ng=(e,o)=>{if(typeof document>"u")throw _o(20);const i=document.head,l=e||i,d=document.createElement("style"),p=(x=>{const H=Array.from(x.querySelectorAll(`style[${yi}]`));return H[H.length-1]})(l),m=p!==void 0?p.nextSibling:null;d.setAttribute(yi,qm),d.setAttribute(Km,Ec);const g=o||O0();return g&&d.setAttribute("nonce",g),l.insertBefore(d,m),d},F0=class{constructor(e,o){this.element=ng(e,o),this.element.appendChild(document.createTextNode("")),this.sheet=(i=>{var l;if(i.sheet)return i.sheet;const d=(l=i.getRootNode().styleSheets)!==null&&l!==void 0?l:document.styleSheets;for(let p=0,m=d.length;p<m;p++){const g=d[p];if(g.ownerNode===i)return g}throw _o(17)})(this.element),this.length=0}insertRule(e,o){try{return this.sheet.insertRule(o,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){const o=this.sheet.cssRules[e];return o&&o.cssText?o.cssText:""}},D0=class{constructor(e,o){this.element=ng(e,o),this.nodes=this.element.childNodes,this.length=0}insertRule(e,o){if(e<=this.length&&e>=0){const i=document.createTextNode(o);return this.element.insertBefore(i,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:""}};let zh=Na;const B0={isServer:!Na,useCSSOMInjection:!f0};class $a{static registerId(o){return ya(o)}constructor(o=bi,i={},l){this.options=Object.assign(Object.assign({},B0),o),this.gs=i,this.keyframeIds=new Set,this.names=new Map(l),this.server=!!o.isServer,!this.server&&Na&&zh&&(zh=!1,ld(this)),ap(this,()=>(d=>{const p=d.getTag(),{length:m}=p;let g="";for(let x=0;x<m;x++){const H=m0(x);if(H===void 0)continue;const $=d.names.get(H);if($===void 0||!$.size)continue;const T=p.getGroup(x);if(T.length===0)continue;const O=yi+".g"+x+'[id="'+H+'"]';let X="";for(const se of $)se.length>0&&(X+=se+",");g+=T+O+'{content:"'+X+'"}'+np}return g})(this))}rehydrate(){!this.server&&Na&&ld(this)}reconstructWithOptions(o,i=!0){const l=new $a(Object.assign(Object.assign({},this.options),o),this.gs,i&&this.names||void 0);return l.keyframeIds=new Set(this.keyframeIds),!this.server&&Na&&o.target!==this.options.target&&Fd(this.options.target)!==Fd(o.target)&&ld(l),l}allocateGSInstance(o){return this.gs[o]=(this.gs[o]||0)+1}getTag(){return this.tag||(this.tag=(o=(({useCSSOMInjection:i,target:l,nonce:d})=>i?new F0(l,d):new D0(l,d))(this.options),new T0(o)));var o}hasNameForId(o,i){var l,d;return(d=(l=this.names.get(o))===null||l===void 0?void 0:l.has(i))!==null&&d!==void 0&&d}registerName(o,i){ya(o),o.startsWith(Ym)&&this.keyframeIds.add(o);const l=this.names.get(o);l?l.add(i):this.names.set(o,new Set([i]))}insertRules(o,i,l){this.registerName(o,i),this.getTag().insertRules(ya(o),l)}clearNames(o){this.names.has(o)&&this.names.get(o).clear()}clearRules(o){this.getTag().clearGroup(ya(o)),this.clearNames(o)}clearTag(){this.tag=void 0}}const rg=new WeakSet,H0={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function U0(e,o){return o==null||typeof o=="boolean"||o===""?"":typeof o!="number"||o===0||e in H0||e.startsWith("--")?String(o).trim():o+"px"}const _s=47;function Lh(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let o="";for(let i=0;i<e.length;i++){const l=e.charCodeAt(i);o+=l>=65&&l<=90?"-"+String.fromCharCode(l+32):e[i]}return o.startsWith("ms-")?"-"+o:o}const og=Symbol.for("sc-keyframes");function W0(e){return typeof e=="object"&&e!==null&&og in e}function sg(e){return wi(e)&&!(e.prototype&&e.prototype.isReactComponent)}const ig=e=>e==null||e===!1||e==="",V0=Symbol.for("react.client.reference");function Oh(e){return e.$$typeof===V0}function ag(e,o){for(const i in e){const l=e[i];e.hasOwnProperty(i)&&!ig(l)&&(Array.isArray(l)&&rg.has(l)||wi(l)?o.push(Lh(i)+":",l,";"):Ea(l)?(o.push(i+" {"),ag(l,o),o.push("}")):o.push(Lh(i)+": "+U0(i,l)+";"))}}function Zo(e,o,i,l,d=[]){if(ig(e))return d;const p=typeof e;if(p==="string")return d.push(e),d;if(p==="function"){if(Oh(e))return d;if(sg(e)&&o){const m=e(o);return Zo(m,o,i,l,d)}return d.push(e),d}if(Array.isArray(e)){for(let m=0;m<e.length;m++)Zo(e[m],o,i,l,d);return d}return ip(e)?(d.push(`.${e.styledComponentId}`),d):W0(e)?(i?(e.inject(i,l),d.push(e.getName(l))):d.push(e),d):Oh(e)?d:Ea(e)?e.toString!==Object.prototype.toString?(d.push(e.toString()),d):(ag(e,d),d):(d.push(e.toString()),d)}const G0=Jm(Ec);class q0{constructor(o,i,l){this.rules=o,this.componentId=i,this.baseHash=Es(G0,i),this.baseStyle=l,$a.registerId(i)}generateAndInjectStyles(o,i,l){let d=this.baseStyle?this.baseStyle.generateAndInjectStyles(o,i,l):"";{let p="";for(let m=0;m<this.rules.length;m++){const g=this.rules[m];if(typeof g=="string")p+=g;else if(g)if(sg(g)){const x=g(o);typeof x=="string"?p+=x:x!=null&&x!==!1&&(p+=gc(Zo(x,o,i,l)))}else p+=gc(Zo(g,o,i,l))}if(p){this.dynamicNameCache||(this.dynamicNameCache=new Map);const m=l.hash?l.hash+p:p;let g=this.dynamicNameCache.get(m);if(!g){if(g=op(Es(Es(this.baseHash,l.hash),p)>>>0),this.dynamicNameCache.size>=200){const x=this.dynamicNameCache.keys().next().value;x!==void 0&&this.dynamicNameCache.delete(x)}this.dynamicNameCache.set(m,g)}if(!i.hasNameForId(this.componentId,g)){const x=l(p,"."+g,void 0,this.componentId);i.insertRules(this.componentId,g,x)}d=ba(d,g)}}return d}}const K0=/&/g;function lg(e,o){let i=0;for(;--o>=0&&e.charCodeAt(o)===92;)i++;return!(1&~i)}function cd(e){const o=e.length;let i="",l=0,d=0,p=0,m=!1,g=!1;for(let x=0;x<o;x++){const H=e.charCodeAt(x);if(p!==0||m||H!==_s||e.charCodeAt(x+1)!==42)if(m)H===42&&e.charCodeAt(x+1)===_s&&(m=!1,x++);else if(H!==34&&H!==39||lg(e,x)){if(p===0)if(H===123)d++;else if(H===125){if(d--,d<0){g=!0;let $=x+1;for(;$<o;){const T=e.charCodeAt($);if(T===59||T===10)break;$++}$<o&&e.charCodeAt($)===59&&$++,d=0,x=$-1,l=$;continue}d===0&&(i+=e.substring(l,x+1),l=x+1)}else H===59&&d===0&&(i+=e.substring(l,x+1),l=x+1)}else p===0?p=H:p===H&&(p=0);else m=!0,x++}return g||d!==0||p!==0?(l<o&&d===0&&p===0&&(i+=e.substring(l)),i):e}function cg(e,o){const i=o+" ",l=","+i;for(let d=0;d<e.length;d++){const p=e[d];if(p.type==="rule"){p.value=(i+p.value).replaceAll(",",l);const m=p.props,g=[];for(let x=0;x<m.length;x++)g[x]=i+m[x];p.props=g}Array.isArray(p.children)&&p.type!=="@keyframes"&&cg(p.children,o)}return e}function Y0({options:e=bi,plugins:o=rp}=bi){let i,l,d;const p=(O,X,se)=>se.startsWith(l)&&se.endsWith(l)&&se.replaceAll(l,"").length>0?`.${i}`:O,m=o.slice();m.push(O=>{O.type===jc&&O.value.includes("&")&&(d||(d=new RegExp(`\\${l}\\b`,"g")),O.props[0]=O.props[0].replace(K0,l).replace(d,p))}),e.prefix&&m.push(p0),m.push(c0);let g=[];const x=u0(m.concat(d0(O=>g.push(O)))),H=(O,X="",se="",ae="&")=>{i=ae,l=X,d=void 0;const G=(function(E){const R=E.indexOf("//")!==-1,fe=E.indexOf("}")!==-1;if(!R&&!fe)return E;if(!R)return cd(E);const ne=E.length;let ge="",ee=0,Se=0,P=0,Be=0,ye=0,_e=!1;for(;Se<ne;){const J=E.charCodeAt(Se);if(J!==34&&J!==39||lg(E,Se))if(P===0)if(J===_s&&Se+1<ne&&E.charCodeAt(Se+1)===42){for(Se+=2;Se+1<ne&&(E.charCodeAt(Se)!==42||E.charCodeAt(Se+1)!==_s);)Se++;Se+=2}else if(J!==40)if(J!==41)if(Be>0)Se++;else if(J===42&&Se+1<ne&&E.charCodeAt(Se+1)===_s)ge+=E.substring(ee,Se),Se+=2,ee=Se,_e=!0;else if(J===_s&&Se+1<ne&&E.charCodeAt(Se+1)===_s){for(ge+=E.substring(ee,Se);Se<ne&&E.charCodeAt(Se)!==10;)Se++;ee=Se,_e=!0}else J===123?ye++:J===125&&ye--,Se++;else Be>0&&Be--,Se++;else Be++,Se++;else Se++;else P===0?P=J:P===J&&(P=0),Se++}return _e?(ee<ne&&(ge+=E.substring(ee)),ye===0?ge:cd(ge)):ye===0?E:cd(E)})(O);let K=a0(se||X?se+" "+X+" { "+G+" }":G);return e.namespace&&(K=cg(K,e.namespace)),g=[],hc(K,x),g},$=e;let T=zd;for(let O=0;O<o.length;O++)o[O].name||_o(15),T=Es(T,o[O].name);return $!=null&&$.namespace&&(T=Es(T,$.namespace)),$!=null&&$.prefix&&(T=Es(T,"p")),H.hash=T!==zd?T.toString():"",H}const Q0=new $a,Dd=Y0(),ug=Qt.createContext({shouldForwardProp:void 0,styleSheet:Q0,stylis:Dd,stylisPlugins:void 0});ug.Consumer;function dg(){return Qt.useContext(ug)}const Ca=Qt.createContext(void 0);Ca.Consumer;function oc(e){const o=Qt.useContext(Ca),i=Qt.useMemo(()=>(function(l,d){if(!l)throw _o(14);if(wi(l))return l(d);if(Array.isArray(l)||typeof l!="object")throw _o(8);return d?Object.assign(Object.assign({},d),l):l})(e.theme,o),[e.theme,o]);return e.children?Qt.createElement(Ca.Provider,{value:i},e.children):null}const ud={};function X0(e,o){const i=typeof e!="string"?"sc":Xm(e);ud[i]=(ud[i]||0)+1;const l=i+"-"+sp(Ec+i+ud[i]);return o?o+"-"+l:l}function J0(e,o,i){const l=ip(e),d=e,p=!Ld(e),{attrs:m=rp,componentId:g=X0(o.displayName,o.parentComponentId),displayName:x=w0(e)}=o,H=o.displayName&&o.componentId?Xm(o.displayName)+"-"+o.componentId:o.componentId||g,$=l&&d.attrs?d.attrs.concat(m).filter(Boolean):m;let{shouldForwardProp:T}=o;if(l&&d.shouldForwardProp){const ae=d.shouldForwardProp;if(o.shouldForwardProp){const G=o.shouldForwardProp;T=(K,E)=>ae(K,E)&&G(K,E)}else T=ae}const O=new q0(i,H,l?d.componentStyle:void 0);function X(ae,G){return(function(K,E,R){const{attrs:fe,componentStyle:ne,defaultProps:ge,foldedComponentIds:ee,styledComponentId:Se,target:P}=K,Be=Qt.useContext(Ca),ye=dg(),_e=K.shouldForwardProp||ye.shouldForwardProp,J=Qm(E,Be,ge)||bi,[F,Me]=(function(w,B,je){const he=Object.assign(Object.assign({},B),{className:void 0,theme:je});let Oe=null;const be=w.length>1;for(let Y=0;Y<w.length;Y++){const ue=w[Y],ze=wi(ue)?ue(be?Object.assign({},he):he):ue;for(const qe in ze)qe==="className"?he.className=ba(he.className,ze[qe]):qe==="style"?he.style=Object.assign(Object.assign({},he.style),ze[qe]):ze[qe]===void 0?qe in he&&(he[qe]!==void 0&&(Oe||(Oe=[])).push(qe),he[qe]=void 0):he[qe]=ze[qe]}return"className"in B&&typeof B.className=="string"&&(he.className=ba(he.className,B.className)),[he,Oe]})(fe,E,J),Ie=ne.generateAndInjectStyles(F,ye.styleSheet,ye.stylis),me=F.as||P,N=Ld(me),C=(function(w,B,je,he,Oe,be){const Y={};for(const ue in w)ue[0]==="$"||ue==="as"||ue==="theme"&&w.theme===je||(ue==="forwardedAs"?w.forwardedAs!==void 0&&(Y.as=w.forwardedAs):w[ue]===void 0?ue==="className"||Oe||be!==null&&be.indexOf(ue)!==-1||he&&!he(ue,B)||(Y[ue]=void 0):he&&!he(ue,B)||(Y[ue]=w[ue]));return Y})(F,me,J,_e,N,Me);let Q=ba(ee,Se);return Ie&&(Q+=" "+Ie),F.className&&(Q+=" "+F.className),C[N&&me.includes("-")?"class":"className"]=Q,R&&(C.ref=R),v.createElement(me,C)})(se,ae,G)}X.displayName=x;let se=Qt.forwardRef(X);return se.attrs=$,se.componentStyle=O,se.displayName=x,se.shouldForwardProp=T,se.foldedComponentIds=l?ba(d.foldedComponentIds,d.styledComponentId):"",se.styledComponentId=H,se.target=l?d.target:e,Object.defineProperty(se,"defaultProps",{get(){return this._foldedDefaultProps},set(ae){this._foldedDefaultProps=l?(function(G,...K){for(const E of K)Od(G,E,!0);return G})({},d.defaultProps,ae):ae}}),ap(se,()=>`.${se.styledComponentId}`),p&&tg(se,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),se}var Z0=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function Fh(e,o){const i=[e[0]];for(let l=0,d=o.length;l<d;l+=1)i.push(o[l],e[l+1]);return i}const Dh=e=>(rg.add(e),e);function lp(e,...o){if(wi(e)||Ea(e))return Dh(Zo(Fh(rp,[e,...o])));const i=e;return o.length===0&&i.length===1&&typeof i[0]=="string"?Zo(i):Dh(Zo(Fh(i,o)))}function Bd(e,o,i=bi){if(!o)throw _o(1,o);const l=(d,...p)=>e(o,i,lp(d,...p));return l.attrs=d=>Bd(e,o,Object.assign(Object.assign({},i),{attrs:Array.prototype.concat(i.attrs,d).filter(Boolean)})),l.withConfig=d=>Bd(e,o,Object.assign(Object.assign({},i),d)),l}const pg=e=>Bd(J0,e),k=pg;Z0.forEach(e=>{k[e]=pg(e)});class ey{constructor(o,i){this.instanceRules=new Map,this.rules=o,this.componentId=i,this.isStatic=(function(l){for(let d=0;d<l.length;d+=1){const p=l[d];if(wi(p)&&!ip(p))return!1}return!0})(o),$a.registerId(this.componentId)}removeStyles(o,i){this.instanceRules.delete(o),this.rebuildGroup(i)}renderStyles(o,i,l,d){const p=this.componentId;if(this.isStatic){if(l.hasNameForId(p,p+o))this.instanceRules.has(o)||this.computeRules(o,i,l,d);else{const g=this.computeRules(o,i,l,d);l.insertRules(p,g.name,g.rules)}return}const m=this.instanceRules.get(o);if(this.computeRules(o,i,l,d),!l.server&&m){const g=m.rules,x=this.instanceRules.get(o).rules;if(g.length===x.length){let H=!0;for(let $=0;$<g.length;$++)if(g[$]!==x[$]){H=!1;break}if(H)return}}this.rebuildGroup(l)}computeRules(o,i,l,d){const p=gc(Zo(this.rules,i,l,d)),m={name:this.componentId+o,rules:d(p,"")};return this.instanceRules.set(o,m),m}rebuildGroup(o){const i=this.componentId;o.clearRules(i);for(const l of this.instanceRules.values())o.insertRules(i,l.name,l.rules)}}function ty(e,...o){const i=lp(e,...o),l=`sc-global-${sp(JSON.stringify(i))}`,d=new ey(i,l),p=g=>{const x=dg(),H=Qt.useContext(Ca);let $;{const T=Qt.useRef(null);T.current===null&&(T.current=x.styleSheet.allocateGSInstance(l)),$=T.current}x.styleSheet.server&&m($,g,x.styleSheet,H,x.stylis);{const T=d.isStatic?[$,x.styleSheet,d]:[$,g,x.styleSheet,H,x.stylis,d],O=Qt.useRef(d);Qt.useLayoutEffect(()=>{x.styleSheet.server||(O.current!==d&&(x.styleSheet.clearRules(l),O.current=d),m($,g,x.styleSheet,H,x.stylis))},T),Qt.useLayoutEffect(()=>()=>{x.styleSheet.server||d.removeStyles($,x.styleSheet)},[$,x.styleSheet,d])}return x.styleSheet.server&&d.instanceRules.delete($),null};function m(g,x,H,$,T){if(d.isStatic)d.renderStyles(g,h0,H,T);else{const O=Object.assign(Object.assign({},x),{theme:Qm(x,$,p.defaultProps)});d.renderStyles(g,O,H,T)}}return Qt.memo(p)}var fg;class ny{constructor(o,i){this[fg]=!0,this.inject=(l,d=Dd)=>{const p=this.getName(d);if(!l.hasNameForId(this.id,p)){const m=d(this.rules,p,"@keyframes");l.insertRules(this.id,p,m)}},this.name=o,this.id=Ym+o,this.rules=i,ya(this.id),ap(this,()=>{throw _o(12,String(this.name))})}getName(o=Dd){return o.hash?this.name+op(+o.hash>>>0):this.name}}function Is(e,...o){const i=gc(lp(e,...o)),l=sp(i);return new ny(l,i)}fg=og;const de={colors:{bgCanvas:"#F4F5F2",bgSurface:"#FFFFFF",bgSurfaceSubtle:"#F6F7F4",bgSurfaceHover:"#EEF1EC",bgElevated:"#FFFFFF",bgGlassHeavy:"rgba(255, 255, 255, 0.96)",borderSubtle:"rgba(30, 36, 32, 0.09)",borderStrong:"rgba(30, 36, 32, 0.18)",textPrimary:"#1E2420",textSecondary:"#5B655F",textMuted:"#7B857F",brandPrimary:"#2D6A4F",brandPrimaryHover:"#23533D",brandPrimaryLight:"#52796B",brandPrimarySubtle:"rgba(45, 106, 79, 0.09)",accentMuted:"#3E5C52",status:{NORMAL:"#2D6A4F",WARNING:"#B45309",CRITICAL:"#C81E1E",OFFLINE:"#64748B"},statusBg:{NORMAL:"rgba(45, 106, 79, 0.10)",WARNING:"rgba(180, 83, 9, 0.10)",CRITICAL:"rgba(200, 30, 30, 0.09)",OFFLINE:"rgba(100, 116, 139, 0.11)"}},radius:{sm:"6px",md:"10px",lg:"12px",pill:"999px"},motion:{ease:"cubic-bezier(0.2, 0.8, 0.2, 1)",fast:"150ms",press:"90ms",panel:"200ms"},shadows:{sm:"0 1px 2px rgba(30, 36, 32, 0.04)",md:"0 6px 20px rgba(30, 36, 32, 0.07)",lg:"0 18px 44px rgba(30, 36, 32, 0.12)"},fonts:{sans:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",display:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",mono:"'JetBrains Mono', 'Consolas', monospace"}},ry={LOW:"Baixo",MEDIUM:"Médio",HIGH:"Alto"};function cp(e,o="2.3.0"){if(!e||typeof e!="string")return!1;const i=p=>{const m=String(p).match(/(\d+)\.(\d+)(?:\.(\d+))?/);return m?[Number(m[1]),Number(m[2]),Number(m[3]||0)]:null},l=i(e),d=i(o);if(!l||!d)return!1;for(let p=0;p<3;p+=1){if(l[p]<d[p])return!0;if(l[p]>d[p])return!1}return!1}const oy=/Ã[\u0080-\u00BF]|Â[\u0080-\u00BF]/;function pe(e){if(!e||typeof e!="string")return e||"";if(!oy.test(e))return e;try{const o=new Uint8Array(e.length);for(let l=0;l<e.length;l++){const d=e.charCodeAt(l);if(d>255)return e;o[l]=d&255}const i=new TextDecoder("utf-8",{fatal:!1}).decode(o);if(!i.includes("�"))return i}catch{}return e.replace(/Ã“/g,"Ó").replace(/Ã§/g,"ç").replace(/Ã£/g,"ã").replace(/Ã¡/g,"á").replace(/Ã©/g,"é").replace(/Ã­/g,"í").replace(/Ã³/g,"ó").replace(/Ãº/g,"ú").replace(/Ã¢/g,"â").replace(/Ãª/g,"ê").replace(/Ã´/g,"ô").replace(/Ã‡/g,"Ç").replace(/Ãƒ/g,"Ã")}const Bh="pulso_rmm_chunk_reload_at",sy=15e3;function Hd(e){if(!e)return!1;const o=String((e==null?void 0:e.message)||e||"");return String((e==null?void 0:e.name)||"")==="ChunkLoadError"||/Failed to fetch dynamically imported module/i.test(o)||/Importing a module script failed/i.test(o)||/error loading dynamically imported module/i.test(o)||/Loading chunk [\w-]+ failed/i.test(o)||/Unable to preload CSS/i.test(o)}function up(){if(typeof window>"u")return!1;try{const e=Date.now(),o=Number(window.sessionStorage.getItem(Bh)||0);return o>0&&e-o<sy?!1:(window.sessionStorage.setItem(Bh,String(e)),window.location.reload(),!0)}catch{return!1}}function As(e){return v.lazy(()=>e().catch(o=>{if(Hd(o)&&up())return new Promise(()=>{});throw o}))}function iy(){typeof window>"u"||window.addEventListener("vite:preloadError",e=>{var o;(o=e==null?void 0:e.preventDefault)==null||o.call(e),up()})}const sc=ty`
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
`,Qr=Object.create(null);Qr.open="0";Qr.close="1";Qr.ping="2";Qr.pong="3";Qr.message="4";Qr.upgrade="5";Qr.noop="6";const ic=Object.create(null);Object.keys(Qr).forEach(e=>{ic[Qr[e]]=e});const Ud={type:"error",data:"parser error"},hg=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",mg=typeof ArrayBuffer=="function",gg=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e&&e.buffer instanceof ArrayBuffer,dp=({type:e,data:o},i,l)=>hg&&o instanceof Blob?i?l(o):Hh(o,l):mg&&(o instanceof ArrayBuffer||gg(o))?i?l(o):Hh(new Blob([o]),l):l(Qr[e]+(o||"")),Hh=(e,o)=>{const i=new FileReader;return i.onload=function(){const l=i.result.split(",")[1];o("b"+(l||""))},i.readAsDataURL(e)};function Uh(e){return e instanceof Uint8Array?e:e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}let dd;function ay(e,o){if(hg&&e.data instanceof Blob)return e.data.arrayBuffer().then(Uh).then(o);if(mg&&(e.data instanceof ArrayBuffer||gg(e.data)))return o(Uh(e.data));dp(e,!1,i=>{dd||(dd=new TextEncoder),o(dd.encode(i))})}const Wh="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",va=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let e=0;e<Wh.length;e++)va[Wh.charCodeAt(e)]=e;const ly=e=>{let o=e.length*.75,i=e.length,l,d=0,p,m,g,x;e[e.length-1]==="="&&(o--,e[e.length-2]==="="&&o--);const H=new ArrayBuffer(o),$=new Uint8Array(H);for(l=0;l<i;l+=4)p=va[e.charCodeAt(l)],m=va[e.charCodeAt(l+1)],g=va[e.charCodeAt(l+2)],x=va[e.charCodeAt(l+3)],$[d++]=p<<2|m>>4,$[d++]=(m&15)<<4|g>>2,$[d++]=(g&3)<<6|x&63;return H},cy=typeof ArrayBuffer=="function",pp=(e,o)=>{if(typeof e!="string")return{type:"message",data:xg(e,o)};const i=e.charAt(0);return i==="b"?{type:"message",data:uy(e.substring(1),o)}:ic[i]?e.length>1?{type:ic[i],data:e.substring(1)}:{type:ic[i]}:Ud},uy=(e,o)=>{if(cy){const i=ly(e);return xg(i,o)}else return{base64:!0,data:e}},xg=(e,o)=>{switch(o){case"blob":return e instanceof Blob?e:new Blob([e]);case"arraybuffer":default:return e instanceof ArrayBuffer?e:e.buffer}},yg="",dy=(e,o)=>{const i=e.length,l=new Array(i);let d=0;e.forEach((p,m)=>{dp(p,!1,g=>{l[m]=g,++d===i&&o(l.join(yg))})})},py=(e,o)=>{const i=e.split(yg),l=[];for(let d=0;d<i.length;d++){const p=pp(i[d],o);if(l.push(p),p.type==="error")break}return l};function fy(){return new TransformStream({transform(e,o){ay(e,i=>{const l=i.length;let d;if(l<126)d=new Uint8Array(1),new DataView(d.buffer).setUint8(0,l);else if(l<65536){d=new Uint8Array(3);const p=new DataView(d.buffer);p.setUint8(0,126),p.setUint16(1,l)}else{d=new Uint8Array(9);const p=new DataView(d.buffer);p.setUint8(0,127),p.setBigUint64(1,BigInt(l))}e.data&&typeof e.data!="string"&&(d[0]|=128),o.enqueue(d),o.enqueue(i)})}})}let pd;function Hl(e){return e.reduce((o,i)=>o+i.length,0)}function Ul(e,o){if(e[0].length===o)return e.shift();const i=new Uint8Array(o);let l=0;for(let d=0;d<o;d++)i[d]=e[0][l++],l===e[0].length&&(e.shift(),l=0);return e.length&&l<e[0].length&&(e[0]=e[0].slice(l)),i}function hy(e,o){pd||(pd=new TextDecoder);const i=[];let l=0,d=-1,p=!1;return new TransformStream({transform(m,g){for(i.push(m);;){if(l===0){if(Hl(i)<1)break;const x=Ul(i,1);p=(x[0]&128)===128,d=x[0]&127,d<126?l=3:d===126?l=1:l=2}else if(l===1){if(Hl(i)<2)break;const x=Ul(i,2);d=new DataView(x.buffer,x.byteOffset,x.length).getUint16(0),l=3}else if(l===2){if(Hl(i)<8)break;const x=Ul(i,8),H=new DataView(x.buffer,x.byteOffset,x.length),$=H.getUint32(0);if($>Math.pow(2,21)-1){g.enqueue(Ud);break}d=$*Math.pow(2,32)+H.getUint32(4),l=3}else{if(Hl(i)<d)break;const x=Ul(i,d);g.enqueue(pp(p?x:pd.decode(x),o)),l=0}if(d===0||d>e){g.enqueue(Ud);break}}}})}const bg=4;function Ut(e){if(e)return my(e)}function my(e){for(var o in Ut.prototype)e[o]=Ut.prototype[o];return e}Ut.prototype.on=Ut.prototype.addEventListener=function(e,o){return this._callbacks=this._callbacks||{},(this._callbacks["$"+e]=this._callbacks["$"+e]||[]).push(o),this};Ut.prototype.once=function(e,o){function i(){this.off(e,i),o.apply(this,arguments)}return i.fn=o,this.on(e,i),this};Ut.prototype.off=Ut.prototype.removeListener=Ut.prototype.removeAllListeners=Ut.prototype.removeEventListener=function(e,o){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var i=this._callbacks["$"+e];if(!i)return this;if(arguments.length==1)return delete this._callbacks["$"+e],this;for(var l,d=0;d<i.length;d++)if(l=i[d],l===o||l.fn===o){i.splice(d,1);break}return i.length===0&&delete this._callbacks["$"+e],this};Ut.prototype.emit=function(e){this._callbacks=this._callbacks||{};for(var o=new Array(arguments.length-1),i=this._callbacks["$"+e],l=1;l<arguments.length;l++)o[l-1]=arguments[l];if(i){i=i.slice(0);for(var l=0,d=i.length;l<d;++l)i[l].apply(this,o)}return this};Ut.prototype.emitReserved=Ut.prototype.emit;Ut.prototype.listeners=function(e){return this._callbacks=this._callbacks||{},this._callbacks["$"+e]||[]};Ut.prototype.hasListeners=function(e){return!!this.listeners(e).length};const Cc=typeof Promise=="function"&&typeof Promise.resolve=="function"?o=>Promise.resolve().then(o):(o,i)=>i(o,0),ar=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),gy="arraybuffer";function vg(e,...o){return o.reduce((i,l)=>(e.hasOwnProperty(l)&&(i[l]=e[l]),i),{})}const xy=ar.setTimeout,yy=ar.clearTimeout;function $c(e,o){o.useNativeTimers?(e.setTimeoutFn=xy.bind(ar),e.clearTimeoutFn=yy.bind(ar)):(e.setTimeoutFn=ar.setTimeout.bind(ar),e.clearTimeoutFn=ar.clearTimeout.bind(ar))}const by=1.33;function vy(e){return typeof e=="string"?wy(e):Math.ceil((e.byteLength||e.size)*by)}function wy(e){let o=0,i=0;for(let l=0,d=e.length;l<d;l++)o=e.charCodeAt(l),o<128?i+=1:o<2048?i+=2:o<55296||o>=57344?i+=3:(l++,i+=4);return i}function wg(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function Sy(e){let o="";for(let i in e)e.hasOwnProperty(i)&&(o.length&&(o+="&"),o+=encodeURIComponent(i)+"="+encodeURIComponent(e[i]));return o}function jy(e){let o={},i=e.split("&");for(let l=0,d=i.length;l<d;l++){let p=i[l].split("=");o[decodeURIComponent(p[0])]=decodeURIComponent(p[1])}return o}class Ny extends Error{constructor(o,i,l){super(o),this.description=i,this.context=l,this.type="TransportError"}}class fp extends Ut{constructor(o){super(),this.writable=!1,$c(this,o),this.opts=o,this.query=o.query,this.socket=o.socket,this.supportsBinary=!o.forceBase64}onError(o,i,l){return super.emitReserved("error",new Ny(o,i,l)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(o){this.readyState==="open"&&this.write(o)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(o){const i=pp(o,this.socket.binaryType);this.onPacket(i)}onPacket(o){super.emitReserved("packet",o)}onClose(o){this.readyState="closed",super.emitReserved("close",o)}pause(o){}createUri(o,i={}){return o+"://"+this._hostname()+this._port()+this.opts.path+this._query(i)}_hostname(){const o=this.opts.hostname;return o.indexOf(":")===-1?o:"["+o+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(o){const i=Sy(o);return i.length?"?"+i:""}}class ky extends fp{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(o){this.readyState="pausing";const i=()=>{this.readyState="paused",o()};if(this._polling||!this.writable){let l=0;this._polling&&(l++,this.once("pollComplete",function(){--l||i()})),this.writable||(l++,this.once("drain",function(){--l||i()}))}else i()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(o){const i=l=>{if(this.readyState==="opening"&&l.type==="open"&&this.onOpen(),l.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(l)};py(o,this.socket.binaryType).forEach(i),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const o=()=>{this.write([{type:"close"}])};this.readyState==="open"?o():this.once("open",o)}write(o){this.writable=!1,dy(o,i=>{this.doWrite(i,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const o=this.opts.secure?"https":"http",i=this.query||{};return this.opts.timestampRequests!==!1&&(i[this.opts.timestampParam]=wg()),!this.supportsBinary&&!i.sid&&(i.b64=1),this.createUri(o,i)}}let Sg=!1;try{Sg=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const _y=Sg;function Ey(){}class Cy extends ky{constructor(o){if(super(o),typeof location<"u"){const i=location.protocol==="https:";let l=location.port;l||(l=i?"443":"80"),this.xd=typeof location<"u"&&o.hostname!==location.hostname||l!==o.port}}doWrite(o,i){const l=this.request({method:"POST",data:o});l.on("success",i),l.on("error",(d,p)=>{this.onError("xhr post error",d,p)})}doPoll(){const o=this.request();o.on("data",this.onData.bind(this)),o.on("error",(i,l)=>{this.onError("xhr poll error",i,l)}),this.pollXhr=o}}class Yr extends Ut{constructor(o,i,l){super(),this.createRequest=o,$c(this,l),this._opts=l,this._method=l.method||"GET",this._uri=i,this._data=l.data!==void 0?l.data:null,this._create()}_create(){var o;const i=vg(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");i.xdomain=!!this._opts.xd;const l=this._xhr=this.createRequest(i);try{l.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){l.setDisableHeaderCheck&&l.setDisableHeaderCheck(!0);for(let d in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(d)&&l.setRequestHeader(d,this._opts.extraHeaders[d])}}catch{}if(this._method==="POST")try{l.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{l.setRequestHeader("Accept","*/*")}catch{}(o=this._opts.cookieJar)===null||o===void 0||o.addCookies(l),"withCredentials"in l&&(l.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(l.timeout=this._opts.requestTimeout),l.onreadystatechange=()=>{var d;l.readyState===3&&((d=this._opts.cookieJar)===null||d===void 0||d.parseCookies(l.getResponseHeader("set-cookie"))),l.readyState===4&&(l.status===200||l.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof l.status=="number"?l.status:0)},0))},l.send(this._data)}catch(d){this.setTimeoutFn(()=>{this._onError(d)},0);return}typeof document<"u"&&(this._index=Yr.requestsCount++,Yr.requests[this._index]=this)}_onError(o){this.emitReserved("error",o,this._xhr),this._cleanup(!0)}_cleanup(o){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=Ey,o)try{this._xhr.abort()}catch{}typeof document<"u"&&delete Yr.requests[this._index],this._xhr=null}}_onLoad(){const o=this._xhr.responseText;o!==null&&(this.emitReserved("data",o),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}Yr.requestsCount=0;Yr.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",Vh);else if(typeof addEventListener=="function"){const e="onpagehide"in ar?"pagehide":"unload";addEventListener(e,Vh,!1)}}function Vh(){for(let e in Yr.requests)Yr.requests.hasOwnProperty(e)&&Yr.requests[e].abort()}const $y=(function(){const e=jg({xdomain:!1});return e&&e.responseType!==null})();class Ry extends Cy{constructor(o){super(o);const i=o&&o.forceBase64;this.supportsBinary=$y&&!i}request(o={}){return Object.assign(o,{xd:this.xd},this.opts),new Yr(jg,this.uri(),o)}}function jg(e){const o=e.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!o||_y))return new XMLHttpRequest}catch{}if(!o)try{return new ar[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const Ng=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class Iy extends fp{get name(){return"websocket"}doOpen(){const o=this.uri(),i=this.opts.protocols,l=Ng?{}:vg(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(l.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(o,i,l)}catch(d){return this.emitReserved("error",d)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=o=>this.onClose({description:"websocket connection closed",context:o}),this.ws.onmessage=o=>this.onData(o.data),this.ws.onerror=o=>this.onError("websocket error",o)}write(o){this.writable=!1;for(let i=0;i<o.length;i++){const l=o[i],d=i===o.length-1;dp(l,this.supportsBinary,p=>{try{this.doWrite(l,p)}catch{}d&&Cc(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const o=this.opts.secure?"wss":"ws",i=this.query||{};return this.opts.timestampRequests&&(i[this.opts.timestampParam]=wg()),this.supportsBinary||(i.b64=1),this.createUri(o,i)}}const fd=ar.WebSocket||ar.MozWebSocket;class Ay extends Iy{createSocket(o,i,l){return Ng?new fd(o,i,l):i?new fd(o,i):new fd(o)}doWrite(o,i){this.ws.send(i)}}class Ty extends fp{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(o){return this.emitReserved("error",o)}this._transport.closed.then(()=>{this.onClose()}).catch(o=>{this.onError("webtransport error",o)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(o=>{const i=hy(Number.MAX_SAFE_INTEGER,this.socket.binaryType),l=o.readable.pipeThrough(i).getReader(),d=fy();d.readable.pipeTo(o.writable),this._writer=d.writable.getWriter();const p=()=>{l.read().then(({done:g,value:x})=>{g||(this.onPacket(x),p())}).catch(g=>{})};p();const m={type:"open"};this.query.sid&&(m.data=`{"sid":"${this.query.sid}"}`),this._writer.write(m).then(()=>this.onOpen())})})}write(o){this.writable=!1;for(let i=0;i<o.length;i++){const l=o[i],d=i===o.length-1;this._writer.write(l).then(()=>{d&&Cc(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var o;(o=this._transport)===null||o===void 0||o.close()}}const Py={websocket:Ay,webtransport:Ty,polling:Ry},My=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,zy=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function Wd(e){if(e.length>8e3)throw"URI too long";const o=e,i=e.indexOf("["),l=e.indexOf("]");i!=-1&&l!=-1&&(e=e.substring(0,i)+e.substring(i,l).replace(/:/g,";")+e.substring(l,e.length));let d=My.exec(e||""),p={},m=14;for(;m--;)p[zy[m]]=d[m]||"";return i!=-1&&l!=-1&&(p.source=o,p.host=p.host.substring(1,p.host.length-1).replace(/;/g,":"),p.authority=p.authority.replace("[","").replace("]","").replace(/;/g,":"),p.ipv6uri=!0),p.pathNames=Ly(p,p.path),p.queryKey=Oy(p,p.query),p}function Ly(e,o){const i=/\/{2,9}/g,l=o.replace(i,"/").split("/");return(o.slice(0,1)=="/"||o.length===0)&&l.splice(0,1),o.slice(-1)=="/"&&l.splice(l.length-1,1),l}function Oy(e,o){const i={};return o.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(l,d,p){d&&(i[d]=p)}),i}const Vd=typeof addEventListener=="function"&&typeof removeEventListener=="function",ac=[];Vd&&addEventListener("offline",()=>{ac.forEach(e=>e())},!1);let kg=class di extends Ut{constructor(o,i={}){var l,d;if(super(),this.binaryType=gy,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,o&&typeof o=="object"&&(i=o,o=null),o){const p=Wd(o);i.hostname=p.host,i.secure=p.protocol==="https"||p.protocol==="wss",i.port=p.port,p.query&&(i.query=p.query)}else i.host&&(i.hostname=Wd(i.host).host);if($c(this,i),this.secure=i.secure!=null?i.secure:typeof location<"u"&&location.protocol==="https:",i.hostname&&!i.port&&(i.port=this.secure?"443":"80"),this.hostname=i.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=i.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),i.transportImplementations&&i.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");i.transportImplementations||!((l=i.transports)===null||l===void 0)&&l.length&&typeof i.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((d=i.transportImplementations)!==null&&d!==void 0?d:i.transports).forEach(p=>{const m=p.prototype.name;this.transports.push(m),this._transportsByName[m]=p})):(this.transports=i.transports?[...i.transports]:["polling","websocket","webtransport"],this._transportsByName=Py),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},i),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=jy(this.opts.query)),Vd&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},ac.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(o){const i=Object.assign({},this.opts.query);i.EIO=bg,i.transport=o,this.id&&(i.sid=this.id);const l=Object.assign({},this.opts,{query:i,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[o]);return new this._transportsByName[o](l)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const o=this.opts.rememberUpgrade&&di.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const i=this.createTransport(o);i.open(),this.setTransport(i)}setTransport(o){this.transport&&this.transport.removeAllListeners(),this.transport=o,o.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",i=>this._onClose("transport close",i))}_probe(o){let i=this.createTransport(o),l=!1;di.priorWebsocketSuccess=!1;const d=()=>{l||(i.send([{type:"ping",data:"probe"}]),i.once("packet",T=>{if(!l)if(T.type==="pong"&&T.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",i),!i)return;di.priorWebsocketSuccess=i.name==="websocket",this.transport.pause(()=>{l||this.readyState!=="closed"&&($(),this.setTransport(i),i.send([{type:"upgrade"}]),this.emitReserved("upgrade",i),i=null,this.upgrading=!1,this.flush())})}else{const O=new Error("probe error");O.transport=i.name,this.emitReserved("upgradeError",O)}}))};function p(){l||(l=!0,$(),i.close(),i=null)}const m=T=>{const O=new Error("probe error: "+T);O.transport=i.name,p(),this.emitReserved("upgradeError",O)};function g(){m("transport closed")}function x(){m("socket closed")}function H(T){i&&T.name!==i.name&&p()}const $=()=>{i.removeListener("open",d),i.removeListener("error",m),i.removeListener("close",g),this.off("close",x),this.off("upgrading",H)};i.once("open",d),i.once("error",m),i.once("close",g),this.once("close",x),this.once("upgrading",H),this._upgrades.indexOf("webtransport")!==-1&&o!=="webtransport"?this.setTimeoutFn(()=>{l||i.open()},200):i.open()}onOpen(){if(this.readyState="open",di.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let o=0;o<this._upgrades.length;o++)this._probe(this._upgrades[o])}_onPacket(o){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",o),this.emitReserved("heartbeat"),o.type){case"open":this.onHandshake(JSON.parse(o.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const i=new Error("server error");i.code=o.data,this._onError(i);break;case"message":this.emitReserved("data",o.data),this.emitReserved("message",o.data);break}}onHandshake(o){this.emitReserved("handshake",o),this.id=o.sid,this.transport.query.sid=o.sid,this._upgrades=this._filterUpgrades(o.upgrades),this._pingInterval=o.pingInterval,this._pingTimeout=o.pingTimeout,this._maxPayload=o.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const o=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+o,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},o),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const o=this._getWritablePackets();this.transport.send(o),this._prevBufferLen=o.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let i=1;for(let l=0;l<this.writeBuffer.length;l++){const d=this.writeBuffer[l].data;if(d&&(i+=vy(d)),l>0&&i>this._maxPayload)return this.writeBuffer.slice(0,l);i+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const o=Date.now()>this._pingTimeoutTime;return o&&(this._pingTimeoutTime=0,Cc(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),o}write(o,i,l){return this._sendPacket("message",o,i,l),this}send(o,i,l){return this._sendPacket("message",o,i,l),this}_sendPacket(o,i,l,d){if(typeof i=="function"&&(d=i,i=void 0),typeof l=="function"&&(d=l,l=null),this.readyState==="closing"||this.readyState==="closed")return;l=l||{},l.compress=l.compress!==!1;const p={type:o,data:i,options:l};this.emitReserved("packetCreate",p),this.writeBuffer.push(p),d&&this.once("flush",d),this.flush()}close(){const o=()=>{this._onClose("forced close"),this.transport.close()},i=()=>{this.off("upgrade",i),this.off("upgradeError",i),o()},l=()=>{this.once("upgrade",i),this.once("upgradeError",i)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?l():o()}):this.upgrading?l():o()),this}_onError(o){if(di.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",o),this._onClose("transport error",o)}_onClose(o,i){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),Vd&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const l=ac.indexOf(this._offlineEventListener);l!==-1&&ac.splice(l,1)}this.readyState="closed",this.id=null,this.emitReserved("close",o,i),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(o){const i=[];for(let l=0;l<o.length;l++)~this.transports.indexOf(o[l])&&i.push(o[l]);return i}};kg.protocol=bg;function Fy(e,o="",i){let l=e;i=i||typeof location<"u"&&location,e==null&&(e=i.protocol+"//"+i.host),typeof e=="string"&&(e.charAt(0)==="/"&&(e.charAt(1)==="/"?e=i.protocol+e:e=i.host+e),/^(https?|wss?):\/\//.test(e)||(typeof i<"u"?e=i.protocol+"//"+e:e="https://"+e),l=Wd(e)),l.port||(/^(http|ws)$/.test(l.protocol)?l.port="80":/^(http|ws)s$/.test(l.protocol)&&(l.port="443")),l.path=l.path||"/";const p=l.host.indexOf(":")!==-1?"["+l.host+"]":l.host;return l.id=l.protocol+"://"+p+":"+l.port+o,l.href=l.protocol+"://"+p+(i&&i.port===l.port?"":":"+l.port),l}const Dy=typeof ArrayBuffer=="function",By=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e.buffer instanceof ArrayBuffer,_g=Object.prototype.toString,Hy=typeof Blob=="function"||typeof Blob<"u"&&_g.call(Blob)==="[object BlobConstructor]",Uy=typeof File=="function"||typeof File<"u"&&_g.call(File)==="[object FileConstructor]";function hp(e){return Dy&&(e instanceof ArrayBuffer||By(e))||Hy&&e instanceof Blob||Uy&&e instanceof File}function lc(e,o){if(!e||typeof e!="object")return!1;if(Array.isArray(e)){for(let i=0,l=e.length;i<l;i++)if(lc(e[i]))return!0;return!1}if(hp(e))return!0;if(e.toJSON&&typeof e.toJSON=="function"&&arguments.length===1)return lc(e.toJSON(),!0);for(const i in e)if(Object.prototype.hasOwnProperty.call(e,i)&&lc(e[i]))return!0;return!1}function Wy(e){const o=[],i=e.data,l=e;return l.data=cc(i,o),l.attachments=o.length,{packet:l,buffers:o}}function cc(e,o,i){if(!e)return e;if(hp(e)){const l={_placeholder:!0,num:o.length};return o.push(e),l}else if(Array.isArray(e)){const l=new Array(e.length);for(let d=0;d<e.length;d++)l[d]=cc(e[d],o);return l}else if(typeof e=="object"&&!(e instanceof Date)){if(e.toJSON&&typeof e.toJSON=="function"&&!i)return cc(e.toJSON(),o,!0);const l={};for(const d in e)Object.prototype.hasOwnProperty.call(e,d)&&(l[d]=cc(e[d],o));return l}return e}function Vy(e,o){return e.data=Gd(e.data,o),delete e.attachments,e}function Gd(e,o){if(!e)return e;if(e&&e._placeholder===!0){if(typeof e.num=="number"&&e.num>=0&&e.num<o.length)return o[e.num];throw new Error("illegal attachments")}else if(Array.isArray(e))for(let i=0;i<e.length;i++)e[i]=Gd(e[i],o);else if(typeof e=="object")for(const i in e)Object.prototype.hasOwnProperty.call(e,i)&&(e[i]=Gd(e[i],o));return e}const Gy=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var Ze;(function(e){e[e.CONNECT=0]="CONNECT",e[e.DISCONNECT=1]="DISCONNECT",e[e.EVENT=2]="EVENT",e[e.ACK=3]="ACK",e[e.CONNECT_ERROR=4]="CONNECT_ERROR",e[e.BINARY_EVENT=5]="BINARY_EVENT",e[e.BINARY_ACK=6]="BINARY_ACK"})(Ze||(Ze={}));class qy{constructor(o){this.replacer=o}encode(o){return(o.type===Ze.EVENT||o.type===Ze.ACK)&&lc(o)?this.encodeAsBinary({type:o.type===Ze.EVENT?Ze.BINARY_EVENT:Ze.BINARY_ACK,nsp:o.nsp,data:o.data,id:o.id}):[this.encodeAsString(o)]}encodeAsString(o){let i=""+o.type;return(o.type===Ze.BINARY_EVENT||o.type===Ze.BINARY_ACK)&&(i+=o.attachments+"-"),o.nsp&&o.nsp!=="/"&&(i+=o.nsp+","),o.id!=null&&(i+=o.id),o.data!=null&&(i+=JSON.stringify(o.data,this.replacer)),i}encodeAsBinary(o){const i=Wy(o),l=this.encodeAsString(i.packet),d=i.buffers;return d.unshift(l),d}}class mp extends Ut{constructor(o){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof o=="function"?{reviver:o}:o)}add(o){let i;if(typeof o=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");i=this.decodeString(o);const l=i.type===Ze.BINARY_EVENT;l||i.type===Ze.BINARY_ACK?(i.type=l?Ze.EVENT:Ze.ACK,this.reconstructor=new Ky(i)):super.emitReserved("decoded",i)}else if(hp(o)||o.base64)if(this.reconstructor)i=this.reconstructor.takeBinaryData(o),i&&(this.reconstructor=null,super.emitReserved("decoded",i));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+o)}decodeString(o){let i=0;const l={type:Number(o.charAt(0))};if(Ze[l.type]===void 0)throw new Error("unknown packet type "+l.type);if(l.type===Ze.BINARY_EVENT||l.type===Ze.BINARY_ACK){const p=i+1;for(;o.charAt(++i)!=="-"&&i!=o.length;);const m=o.substring(p,i);if(m!=Number(m)||o.charAt(i)!=="-")throw new Error("Illegal attachments");const g=Number(m);if(!Yy(g)||g<1)throw new Error("Illegal attachments");if(g>this.opts.maxAttachments)throw new Error("too many attachments");l.attachments=g}if(o.charAt(i+1)==="/"){const p=i+1;for(;++i&&!(o.charAt(i)===","||i===o.length););l.nsp=o.substring(p,i)}else l.nsp="/";const d=o.charAt(i+1);if(d!==""&&Number(d)==d){const p=i+1;for(;++i;){const m=o.charAt(i);if(m==null||Number(m)!=m){--i;break}if(i===o.length)break}l.id=Number(o.substring(p,i+1))}if(o.charAt(++i)){const p=this.tryParse(o.substr(i));if(mp.isPayloadValid(l.type,p))l.data=p;else throw new Error("invalid payload")}return l}tryParse(o){try{return JSON.parse(o,this.opts.reviver)}catch{return!1}}static isPayloadValid(o,i){switch(o){case Ze.CONNECT:return Gh(i);case Ze.DISCONNECT:return i===void 0;case Ze.CONNECT_ERROR:return typeof i=="string"||Gh(i);case Ze.EVENT:case Ze.BINARY_EVENT:return Array.isArray(i)&&(typeof i[0]=="number"||typeof i[0]=="string"&&Gy.indexOf(i[0])===-1);case Ze.ACK:case Ze.BINARY_ACK:return Array.isArray(i)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class Ky{constructor(o){this.packet=o,this.buffers=[],this.reconPack=o}takeBinaryData(o){if(this.buffers.push(o),this.buffers.length===this.reconPack.attachments){const i=Vy(this.reconPack,this.buffers);return this.finishedReconstruction(),i}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const Yy=Number.isInteger||function(e){return typeof e=="number"&&isFinite(e)&&Math.floor(e)===e};function Gh(e){return Object.prototype.toString.call(e)==="[object Object]"}const Qy=Object.freeze(Object.defineProperty({__proto__:null,Decoder:mp,Encoder:qy,get PacketType(){return Ze}},Symbol.toStringTag,{value:"Module"}));function Cr(e,o,i){return e.on(o,i),function(){e.off(o,i)}}const Xy=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class Eg extends Ut{constructor(o,i,l){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=o,this.nsp=i,l&&l.auth&&(this.auth=l.auth),this._opts=Object.assign({},l),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const o=this.io;this.subs=[Cr(o,"open",this.onopen.bind(this)),Cr(o,"packet",this.onpacket.bind(this)),Cr(o,"error",this.onerror.bind(this)),Cr(o,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...o){return o.unshift("message"),this.emit.apply(this,o),this}emit(o,...i){var l,d,p;if(Xy.hasOwnProperty(o))throw new Error('"'+o.toString()+'" is a reserved event name');if(i.unshift(o),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(i),this;const m={type:Ze.EVENT,data:i};if(m.options={},m.options.compress=this.flags.compress!==!1,typeof i[i.length-1]=="function"){const $=this.ids++,T=i.pop();this._registerAckCallback($,T),m.id=$}const g=(d=(l=this.io.engine)===null||l===void 0?void 0:l.transport)===null||d===void 0?void 0:d.writable,x=this.connected&&!(!((p=this.io.engine)===null||p===void 0)&&p._hasPingExpired());return this.flags.volatile&&!g||(x?(this.notifyOutgoingListeners(m),this.packet(m)):this.sendBuffer.push(m)),this.flags={},this}_registerAckCallback(o,i){var l;const d=(l=this.flags.timeout)!==null&&l!==void 0?l:this._opts.ackTimeout;if(d===void 0){this.acks[o]=i;return}const p=this.io.setTimeoutFn(()=>{delete this.acks[o];for(let g=0;g<this.sendBuffer.length;g++)this.sendBuffer[g].id===o&&this.sendBuffer.splice(g,1);i.call(this,new Error("operation has timed out"))},d),m=(...g)=>{this.io.clearTimeoutFn(p),i.apply(this,g)};m.withError=!0,this.acks[o]=m}emitWithAck(o,...i){return new Promise((l,d)=>{const p=(m,g)=>m?d(m):l(g);p.withError=!0,i.push(p),this.emit(o,...i)})}_addToQueue(o){let i;typeof o[o.length-1]=="function"&&(i=o.pop());const l={id:this._queueSeq++,tryCount:0,pending:!1,args:o,flags:Object.assign({fromQueue:!0},this.flags)};o.push((d,...p)=>(this._queue[0],d!==null?l.tryCount>this._opts.retries&&(this._queue.shift(),i&&i(d)):(this._queue.shift(),i&&i(null,...p)),l.pending=!1,this._drainQueue())),this._queue.push(l),this._drainQueue()}_drainQueue(o=!1){if(!this.connected||this._queue.length===0)return;const i=this._queue[0];i.pending&&!o||(i.pending=!0,i.tryCount++,this.flags=i.flags,this.emit.apply(this,i.args))}packet(o){o.nsp=this.nsp,this.io._packet(o)}onopen(){typeof this.auth=="function"?this.auth(o=>{this._sendConnectPacket(o)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(o){this.packet({type:Ze.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},o):o})}onerror(o){this.connected||this.emitReserved("connect_error",o)}onclose(o,i){this.connected=!1,delete this.id,this.emitReserved("disconnect",o,i),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(o=>{if(!this.sendBuffer.some(l=>String(l.id)===o)){const l=this.acks[o];delete this.acks[o],l.withError&&l.call(this,new Error("socket has been disconnected"))}})}onpacket(o){if(o.nsp===this.nsp)switch(o.type){case Ze.CONNECT:o.data&&o.data.sid?this.onconnect(o.data.sid,o.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case Ze.EVENT:case Ze.BINARY_EVENT:this.onevent(o);break;case Ze.ACK:case Ze.BINARY_ACK:this.onack(o);break;case Ze.DISCONNECT:this.ondisconnect();break;case Ze.CONNECT_ERROR:this.destroy();const l=new Error(o.data.message);l.data=o.data.data,this.emitReserved("connect_error",l);break}}onevent(o){const i=o.data||[];o.id!=null&&i.push(this.ack(o.id)),this.connected?this.emitEvent(i):this.receiveBuffer.push(Object.freeze(i))}emitEvent(o){if(this._anyListeners&&this._anyListeners.length){const i=this._anyListeners.slice();for(const l of i)l.apply(this,o)}super.emit.apply(this,o),this._pid&&o.length&&typeof o[o.length-1]=="string"&&(this._lastOffset=o[o.length-1])}ack(o){const i=this;let l=!1;return function(...d){l||(l=!0,i.packet({type:Ze.ACK,id:o,data:d}))}}onack(o){const i=this.acks[o.id];typeof i=="function"&&(delete this.acks[o.id],i.withError&&o.data.unshift(null),i.apply(this,o.data))}onconnect(o,i){this.id=o,this.recovered=i&&this._pid===i,this._pid=i,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(o=>this.emitEvent(o)),this.receiveBuffer=[],this.sendBuffer.forEach(o=>{this.notifyOutgoingListeners(o),this.packet(o)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(o=>o()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:Ze.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(o){return this.flags.compress=o,this}get volatile(){return this.flags.volatile=!0,this}timeout(o){return this.flags.timeout=o,this}onAny(o){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(o),this}prependAny(o){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(o),this}offAny(o){if(!this._anyListeners)return this;if(o){const i=this._anyListeners;for(let l=0;l<i.length;l++)if(o===i[l])return i.splice(l,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(o){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(o),this}prependAnyOutgoing(o){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(o),this}offAnyOutgoing(o){if(!this._anyOutgoingListeners)return this;if(o){const i=this._anyOutgoingListeners;for(let l=0;l<i.length;l++)if(o===i[l])return i.splice(l,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(o){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const i=this._anyOutgoingListeners.slice();for(const l of i)l.apply(this,o.data)}}}function Si(e){e=e||{},this.ms=e.min||100,this.max=e.max||1e4,this.factor=e.factor||2,this.jitter=e.jitter>0&&e.jitter<=1?e.jitter:0,this.attempts=0}Si.prototype.duration=function(){var e=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var o=Math.random(),i=Math.floor(o*this.jitter*e);e=(Math.floor(o*10)&1)==0?e-i:e+i}return Math.min(e,this.max)|0};Si.prototype.reset=function(){this.attempts=0};Si.prototype.setMin=function(e){this.ms=e};Si.prototype.setMax=function(e){this.max=e};Si.prototype.setJitter=function(e){this.jitter=e};class qd extends Ut{constructor(o,i){var l;super(),this.nsps={},this.subs=[],o&&typeof o=="object"&&(i=o,o=void 0),i=i||{},i.path=i.path||"/socket.io",this.opts=i,$c(this,i),this.reconnection(i.reconnection!==!1),this.reconnectionAttempts(i.reconnectionAttempts||1/0),this.reconnectionDelay(i.reconnectionDelay||1e3),this.reconnectionDelayMax(i.reconnectionDelayMax||5e3),this.randomizationFactor((l=i.randomizationFactor)!==null&&l!==void 0?l:.5),this.backoff=new Si({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(i.timeout==null?2e4:i.timeout),this._readyState="closed",this.uri=o;const d=i.parser||Qy;this.encoder=new d.Encoder,this.decoder=new d.Decoder,this._autoConnect=i.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(o){return arguments.length?(this._reconnection=!!o,o||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(o){return o===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=o,this)}reconnectionDelay(o){var i;return o===void 0?this._reconnectionDelay:(this._reconnectionDelay=o,(i=this.backoff)===null||i===void 0||i.setMin(o),this)}randomizationFactor(o){var i;return o===void 0?this._randomizationFactor:(this._randomizationFactor=o,(i=this.backoff)===null||i===void 0||i.setJitter(o),this)}reconnectionDelayMax(o){var i;return o===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=o,(i=this.backoff)===null||i===void 0||i.setMax(o),this)}timeout(o){return arguments.length?(this._timeout=o,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(o){if(~this._readyState.indexOf("open"))return this;this.engine=new kg(this.uri,this.opts);const i=this.engine,l=this;this._readyState="opening",this.skipReconnect=!1;const d=Cr(i,"open",function(){l.onopen(),o&&o()}),p=g=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",g),o?o(g):this.maybeReconnectOnOpen()},m=Cr(i,"error",p);if(this._timeout!==!1){const g=this._timeout,x=this.setTimeoutFn(()=>{d(),p(new Error("timeout")),i.close()},g);this.opts.autoUnref&&x.unref(),this.subs.push(()=>{this.clearTimeoutFn(x)})}return this.subs.push(d),this.subs.push(m),this}connect(o){return this.open(o)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const o=this.engine;this.subs.push(Cr(o,"ping",this.onping.bind(this)),Cr(o,"data",this.ondata.bind(this)),Cr(o,"error",this.onerror.bind(this)),Cr(o,"close",this.onclose.bind(this)),Cr(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(o){try{this.decoder.add(o)}catch(i){this.onclose("parse error",i)}}ondecoded(o){Cc(()=>{this.emitReserved("packet",o)},this.setTimeoutFn)}onerror(o){this.emitReserved("error",o)}socket(o,i){let l=this.nsps[o];return l?this._autoConnect&&!l.active&&l.connect():(l=new Eg(this,o,i),this.nsps[o]=l),l}_destroy(o){const i=Object.keys(this.nsps);for(const l of i)if(this.nsps[l].active)return;this._close()}_packet(o){const i=this.encoder.encode(o);for(let l=0;l<i.length;l++)this.engine.write(i[l],o.options)}cleanup(){this.subs.forEach(o=>o()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(o,i){var l;this.cleanup(),(l=this.engine)===null||l===void 0||l.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",o,i),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const o=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const i=this.backoff.duration();this._reconnecting=!0;const l=this.setTimeoutFn(()=>{o.skipReconnect||(this.emitReserved("reconnect_attempt",o.backoff.attempts),!o.skipReconnect&&o.open(d=>{d?(o._reconnecting=!1,o.reconnect(),this.emitReserved("reconnect_error",d)):o.onreconnect()}))},i);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}}onreconnect(){const o=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",o)}}const oa={};function uc(e,o){typeof e=="object"&&(o=e,e=void 0),o=o||{};const i=Fy(e,o.path||"/socket.io"),l=i.source,d=i.id,p=i.path,m=oa[d]&&p in oa[d].nsps,g=o.forceNew||o["force new connection"]||o.multiplex===!1||m;let x;return g?x=new qd(l,o):(oa[d]||(oa[d]=new qd(l,o)),x=oa[d]),i.query&&!o.query&&(o.query=i.queryKey),x.socket(i.path,o)}Object.assign(uc,{Manager:qd,Socket:Eg,io:uc,connect:uc});const Ns="";async function ie(e,{method:o="GET",token:i,body:l,headers:d={}}={}){const p=await fetch(`${Ns}${e}`,{method:o,cache:"no-store",headers:{"Content-Type":"application/json",...i?{Authorization:`Bearer ${i}`}:{},...d},body:l?JSON.stringify(l):void 0}),m=await p.json().catch(()=>({}));if(!p.ok){const g=new Error(m.error||`Falha na requisição (${p.status})`);throw g.status=p.status,g}return m}const Re={login(e,o){return ie("/api/auth/login",{method:"POST",body:{email:e,password:o}})},getMe(e){return ie("/api/auth/me",{token:e})},logout(e){return e?ie("/api/auth/logout",{method:"POST",token:e}).catch(()=>{}):Promise.resolve()},changePassword(e,{currentPassword:o,newPassword:i}){return ie("/api/auth/change-password",{method:"POST",token:e,body:{current_password:o,new_password:i}})},getUsers(e){return ie("/api/users",{token:e})},createUser(e,{name:o,email:i,password:l,role:d}){return ie("/api/users",{method:"POST",token:e,body:{name:o,email:i,password:l,role:d}})},updateUser(e,o,i){return ie(`/api/users/${o}`,{method:"PUT",token:e,body:i})},deleteUser(e,o){return ie(`/api/users/${o}`,{method:"DELETE",token:e})},getAuditLogs(e,{category:o="ALL",q:i="",machineId:l=null,userId:d=null,actorEmail:p="",dateFrom:m="",dateTo:g="",limit:x=100,offset:H=0}={}){const $=new URLSearchParams;o&&o!=="ALL"&&$.set("category",String(o)),i&&String(i).trim()&&$.set("q",String(i).trim()),l&&$.set("machine_id",String(l)),d&&$.set("user_id",String(d)),p&&String(p).trim()&&$.set("actor_email",String(p).trim()),m&&String(m).trim()&&$.set("date_from",String(m).trim()),g&&String(g).trim()&&$.set("date_to",String(g).trim()),x&&$.set("limit",String(x)),H>0&&$.set("offset",String(H));const T=$.toString();return ie(`/api/audit-logs${T?`?${T}`:""}`,{token:e})},getAuditActors(e){return ie("/api/audit-logs/actors",{token:e})},verifyAuditChain(e){return ie("/api/audit-logs/verify-chain",{method:"POST",token:e})},async exportAuditLogsCsv(e,{category:o="ALL",q:i="",machineId:l=null,userId:d=null,actorEmail:p="",dateFrom:m="",dateTo:g=""}={}){const x=new URLSearchParams;o&&o!=="ALL"&&x.set("category",String(o)),i&&String(i).trim()&&x.set("q",String(i).trim()),l&&x.set("machine_id",String(l)),d&&x.set("user_id",String(d)),p&&String(p).trim()&&x.set("actor_email",String(p).trim()),m&&String(m).trim()&&x.set("date_from",String(m).trim()),g&&String(g).trim()&&x.set("date_to",String(g).trim());const H=x.toString(),$=await fetch(`${Ns}/api/audit-logs/export${H?`?${H}`:""}`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!$.ok){const G=await $.json().catch(()=>({})),K=new Error(G.error||`Falha ao exportar trilha (${$.status})`);throw K.status=$.status,K}const T=await $.blob(),O=$.headers.get("Content-Disposition")||"",X=/filename="?([^"]+)"?/i.exec(O),se=X?X[1]:`pulso-rmm-auditoria-forense-${new Date().toISOString().slice(0,10)}.csv`,ae=$.headers.get("X-Export-SHA256")||"";return{blob:T,filename:se,sha256:ae}},auditReportPrint(e,o){return ie("/api/audit-logs/audit-report-print",{method:"POST",token:e,body:o})},getInventoryChanges(e,{machineId:o,category:i,limit:l=200}={}){const d=new URLSearchParams;o&&d.set("machine_id",o),i&&i!=="ALL"&&d.set("category",i),l&&d.set("limit",l);const p=d.toString();return ie(`/api/inventory/changes${p?`?${p}`:""}`,{token:e})},getMachineSoftware(e,o){return ie(`/api/machines/${o}/software`,{token:e})},getFleetSoftware(e,{unitId:o=null,sectorId:i=null,scope:l=null,q:d=""}={}){const p=new URLSearchParams;o&&o!=="ALL"&&p.set("unit_id",String(o)),i&&i!=="ALL"&&p.set("sector_id",String(i)),l&&l!=="ALL"&&p.set("scope",String(l)),d&&String(d).trim()&&p.set("q",String(d).trim());const m=p.toString();return ie(`/api/inventory/software${m?`?${m}`:""}`,{token:e})},async downloadAgentInstaller(e){const o=await fetch(`${Ns}/api/agent/download`,{method:"GET",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!o.ok){const p=await o.json().catch(()=>({})),m=new Error(p.error||`Falha ao baixar instalador (${o.status})`);throw m.status=o.status,m}const i=await o.blob(),l=window.URL.createObjectURL(i),d=document.createElement("a");d.href=l,d.download="IpojucaRMM-Setup.exe",document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>window.URL.revokeObjectURL(l),4e3)},revokeMachine(e,o,i=!0,l=""){return ie(`/api/machines/${o}/revoke`,{method:"POST",token:e,body:{revoked:i,reason:l}})},getUnits(e){return ie("/api/units",{token:e})},createUnit(e,o){return ie("/api/units",{method:"POST",token:e,body:o})},updateUnit(e,o,i){return ie(`/api/units/${o}`,{method:"PUT",token:e,body:i})},applyCorporateTemplate(e,o){return ie(`/api/units/${o}/apply-corporate-template`,{method:"POST",token:e})},reorganizeUnitLayout(e,o,{floorLevel:i=null}={}){return ie(`/api/units/${o}/reorganize-layout`,{method:"POST",token:e,body:i?{floor_level:Number(i)}:{}})},deleteUnit(e,o,i={}){const l=new URLSearchParams;i.target_unit_id&&l.set("target_unit_id",i.target_unit_id),i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const d=l.toString();return ie(`/api/units/${o}${d?`?${d}`:""}`,{method:"DELETE",token:e,body:i})},createSector(e,o,i){return ie(`/api/units/${o}/sectors`,{method:"POST",token:e,body:i})},updateSector(e,o,i){return ie(`/api/sectors/${o}`,{method:"PUT",token:e,body:i})},deleteSector(e,o,i={}){const l=new URLSearchParams;i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const d=l.toString();return ie(`/api/sectors/${o}${d?`?${d}`:""}`,{method:"DELETE",token:e,body:i})},getMachines(e,{unitId:o,status:i}={}){const l=new URLSearchParams;o&&l.set("unit_id",o),i&&l.set("status",i);const d=l.toString();return ie(`/api/machines${d?`?${d}`:""}`,{token:e})},getMachineDiagnostics(e,o){return ie(`/api/machines/${o}/diagnostics`,{token:e})},refreshMachineTelemetryNow(e,o){return ie(`/api/machines/${o}/refresh-telemetry`,{method:"POST",token:e})},deleteMachine(e,o,{permanent:i=!1}={}){return ie(`/api/machines/${o}${i?"?permanent=true":""}`,{method:"DELETE",token:e})},getAgentVersionInfo(){return ie("/api/agent/version")},updateMachineAgent(e,o){return ie(`/api/machines/${o}/update-agent`,{method:"POST",token:e})},updateAllAgents(e){return ie("/api/agent/update-all",{method:"POST",token:e})},getMessagesInbox(e,{filter:o,unitId:i,neighborhood:l,q:d,sort:p,limit:m}={}){const g=new URLSearchParams;o&&o!=="ALL"&&g.set("filter",o),i&&g.set("unit_id",String(i)),l&&g.set("neighborhood",l),d&&g.set("q",d),p&&g.set("sort",p),m&&g.set("limit",String(m));const x=g.toString();return ie(`/api/messages/inbox${x?`?${x}`:""}`,{token:e})},getMachineMessages(e,o){return ie(`/api/machines/${o}/messages`,{token:e})},sendMachineMessage(e,o,i){return ie(`/api/machines/${o}/messages`,{method:"POST",token:e,body:{message:i}})},ackMachineMessages(e,o){return ie(`/api/machines/${o}/messages/ack`,{method:"POST",token:e})},updateMachineLocation(e,o,{unitId:i,sectorId:l}){return ie(`/api/machines/${o}/location`,{method:"POST",token:e,body:{unit_id:i,sector_id:l}})},getTaskCatalog(e){return ie("/api/catalog/tasks",{token:e})},getApprovedPrinters(e,o,i){const l=new URLSearchParams;o&&l.set("unit_id",o),i&&l.set("machine_id",i);const d=l.toString()?`?${l.toString()}`:"";return ie(`/api/printers${d}`,{token:e})},dispatchAuthorizedTask(e,{machineId:o,taskCode:i,parameters:l,reason:d}){return ie("/api/command",{method:"POST",token:e,body:{machine_id:o,task_code:i,parameters:l,reason:d}})},getAlerts(e){return ie("/api/alerts",{token:e})},getPolicyCatalog(e){return ie("/api/policies/catalog",{token:e})},createPolicyCategory(e,o){return ie("/api/policies/categories",{method:"POST",token:e,body:o})},updatePolicyCategory(e,o,i){return ie(`/api/policies/categories/${encodeURIComponent(o)}`,{method:"PUT",token:e,body:i})},resetPolicyCategory(e,o){return ie(`/api/policies/categories/${encodeURIComponent(o)}/reset`,{method:"POST",token:e})},deletePolicyCategory(e,o){return ie(`/api/policies/categories/${encodeURIComponent(o)}`,{method:"DELETE",token:e})},getPolicies(e){return ie("/api/policies",{token:e})},createPolicy(e,o){return ie("/api/policies",{method:"POST",token:e,body:o})},updatePolicy(e,o,i){return ie(`/api/policies/${o}`,{method:"PUT",token:e,body:i})},deletePolicy(e,o){return ie(`/api/policies/${o}`,{method:"DELETE",token:e})},getMachineEffectivePolicy(e,o){return ie(`/api/machines/${o}/effective-policy`,{token:e})},getRemoteConfig(e){return ie("/api/remote/config",{token:e})},updateRemoteConfig(e,o){return ie("/api/remote/config",{method:"PUT",token:e,body:o})},async downloadTechnicianSetupScript(e){const o=await fetch(`${Ns}/api/remote/technician-setup-script`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!o.ok){const m=await o.json().catch(()=>({})),g=new Error(m.error||`Falha ao baixar script (${o.status})`);throw g.status=o.status,g}const i=await o.text(),l=new Blob([i],{type:"text/plain;charset=utf-8"}),d=window.URL.createObjectURL(l),p=document.createElement("a");return p.href=d,p.download="pulso-remote-setup.cmd",document.body.appendChild(p),p.click(),p.remove(),window.URL.revokeObjectURL(d),{filename:"pulso-remote-setup.cmd",size:i.length}},getRemoteSessions(e,{machineId:o,limit:i=40}={}){const l=new URLSearchParams;o&&l.set("machine_id",String(o)),i&&l.set("limit",String(i));const d=l.toString();return ie(`/api/remote/sessions${d?`?${d}`:""}`,{token:e})},getMachineRemoteStatus(e,o){return ie(`/api/machines/${o}/remote-status`,{token:e})},startRemoteSession(e,o,{reason:i=""}={}){return ie(`/api/machines/${o}/remote-sessions`,{method:"POST",token:e,body:{reason:i}})},endRemoteSession(e,o){return ie(`/api/remote/sessions/${encodeURIComponent(o)}/end`,{method:"POST",token:e})},getRemoteRecordingStorage(e){return ie("/api/remote/recordings/storage",{token:e})},recompressRemoteRecordings(e,{limit:o=10}={}){return ie("/api/remote/recordings/recompress",{method:"POST",token:e,body:{limit:o}})},getRemoteSessionRecording(e,o){return ie(`/api/remote/sessions/${encodeURIComponent(o)}/recording`,{token:e})},async fetchRemoteRecordingFrameBlob(e,o,i){const l=await fetch(`${Ns}/api/remote/sessions/${encodeURIComponent(o)}/recording/frames/${Number(i)}`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!l.ok){const d=await l.json().catch(()=>({})),p=new Error(d.error||`Falha ao carregar quadro #${i} (${l.status})`);throw p.status=l.status,p}return l.blob()},async fetchRemoteRecordingVideoBlob(e,o){const i=await fetch(`${Ns}/api/remote/sessions/${encodeURIComponent(o)}/recording/video`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!i.ok){const l=await i.json().catch(()=>({})),d=new Error(l.error||`Falha ao carregar vídeo MP4 (${i.status})`);throw d.status=i.status,d}return i.blob()},verifyRemoteSessionRecording(e,o){return ie(`/api/remote/sessions/${encodeURIComponent(o)}/recording/verify`,{method:"POST",token:e})},auditRemoteRecordingExport(e,o,i="webm"){return ie(`/api/remote/sessions/${encodeURIComponent(o)}/recording/audit-export`,{method:"POST",token:e,body:{format:i}})},getNetworkDevices(e,{unitId:o,type:i,status:l,search:d}={}){const p=new URLSearchParams;o&&p.set("unitId",String(o)),i&&i!=="ALL"&&p.set("type",i),l&&l!=="ALL"&&p.set("status",l),d&&p.set("search",d);const m=p.toString()?`?${p.toString()}`:"";return ie(`/api/network/devices${m}`,{token:e})},getNetworkDeviceDetail(e,o,i=30){const l=i?`?days=${encodeURIComponent(String(i))}`:"";return ie(`/api/network/devices/${o}${l}`,{token:e})},getNetworkDevicePrintAudit(e,o,i=30){return ie(`/api/network/devices/${o}/print-audit?days=${encodeURIComponent(String(i))}`,{token:e})},createNetworkDevice(e,o){return ie("/api/network/devices",{method:"POST",token:e,body:o})},updateNetworkDevice(e,o,i){return ie(`/api/network/devices/${o}`,{method:"PATCH",token:e,body:i})},deleteNetworkDevice(e,o){return ie(`/api/network/devices/${o}`,{method:"DELETE",token:e})},probeNetworkDeviceNow(e,o){return ie(`/api/network/devices/${o}/probe-now`,{method:"POST",token:e})},getUnitProbeSettings(e,o){return ie(`/api/network/units/${o}/probe`,{token:e})},updateUnitProbeSettings(e,o,i){return ie(`/api/network/units/${o}/probe`,{method:"PUT",token:e,body:i})},getDiscoveredNetworkDevices(e,o){return ie(`/api/network/units/${o}/discovered`,{token:e})},triggerUnitNetworkDiscovery(e,o,i={}){return ie(`/api/network/units/${o}/discover`,{method:"POST",token:e,body:i})},getNetworkAlerts(e,{unitId:o,deviceId:i,status:l,limit:d}={}){const p=new URLSearchParams;o&&p.set("unitId",String(o)),i&&p.set("deviceId",String(i)),l&&p.set("status",l),d&&p.set("limit",String(d));const m=p.toString()?`?${p.toString()}`:"";return ie(`/api/network/alerts${m}`,{token:e})},acknowledgeNetworkAlert(e,o){return ie(`/api/network/alerts/${o}/ack`,{method:"POST",token:e})},getHealthThresholds(e){return ie("/api/settings/health-thresholds",{token:e})},updateHealthThresholds(e,o){return ie("/api/settings/health-thresholds",{method:"PUT",token:e,body:o})},getEnergyOverview(e,{days:o=30,unitId:i=null,assetScope:l="ALL"}={}){const d=new URLSearchParams;return d.set("days",String(o)),i&&i!=="ALL"&&d.set("unit_id",String(i)),l&&d.set("asset_scope",String(l)),ie(`/api/energy/overview?${d.toString()}`,{token:e})},getMachineEnergyDetail(e,o,i=30){return ie(`/api/energy/machines/${o}?days=${Number(i)||30}`,{token:e})},getEnergySettings(e){return ie("/api/energy/settings",{token:e})},updateEnergySettings(e,o){return ie("/api/energy/settings",{method:"PUT",token:e,body:o})},updateUnitEnergySettings(e,o,i){return ie(`/api/energy/units/${o}/settings`,{method:"PUT",token:e,body:i})},updateMachineEnergyCalibration(e,o,i){return ie(`/api/energy/machines/${o}/calibration`,{method:"PUT",token:e,body:i})},updateMachineChassisType(e,o,i){return ie(`/api/machines/${o}/chassis`,{method:"PUT",token:e,body:{chassis_type:i}})},updateNetworkDeviceEnergyCalibration(e,o,i){return ie(`/api/energy/network-devices/${o}/calibration`,{method:"PUT",token:e,body:i})},getExecutiveReport(e,{preset:o="30D",startDate:i=null,endDate:l=null,unitId:d=null,neighborhood:p=null}={}){const m=new URLSearchParams;return o&&m.set("preset",o),i&&m.set("start_date",i),l&&m.set("end_date",l),d&&d!=="ALL"&&m.set("unit_id",String(d)),p&&p!=="ALL"&&m.set("neighborhood",String(p)),ie(`/api/reports/executive?${m.toString()}`,{token:e})},async downloadExecutiveReportXlsx(e,{preset:o="30D",startDate:i=null,endDate:l=null,unitId:d=null,neighborhood:p=null,sections:m=["SLA","ENERGY","PRINTING","INVENTORY"]}={}){const g=new URLSearchParams;o&&g.set("preset",o),i&&g.set("start_date",i),l&&g.set("end_date",l),d&&d!=="ALL"&&g.set("unit_id",String(d)),p&&p!=="ALL"&&g.set("neighborhood",String(p)),Array.isArray(m)&&m.length>0&&g.set("sections",m.join(","));const x=await fetch(`${Ns}/api/reports/executive/xlsx?${g.toString()}`,{method:"GET",headers:{Authorization:`Bearer ${e}`}});if(!x.ok){let X=`Falha ao gerar planilha Excel (${x.status})`;try{const se=await x.json();se!=null&&se.error&&(X=se.error)}catch{}throw new Error(X)}const H=await x.blob(),$=x.headers.get("Content-Disposition")||"",T=/filename="?([^"]+)"?/i.exec($),O=T?T[1]:`pulso-rmm-relatorio-executivo-${new Date().toISOString().slice(0,10)}.xlsx`;return{blob:H,filename:O}},auditExecutiveReportExport(e,o){return ie("/api/reports/executive/audit-export",{method:"POST",token:e,body:o})},getPowerSchedules(e){return ie("/api/power/schedules",{token:e})},createPowerShutdownSchedule(e,o){return ie("/api/power/schedules",{method:"POST",token:e,body:o})},updatePowerShutdownSchedule(e,o,i){return ie(`/api/power/schedules/${o}`,{method:"PUT",token:e,body:i})},deletePowerShutdownSchedule(e,o){return ie(`/api/power/schedules/${o}`,{method:"DELETE",token:e})},bulkShutdownPower(e,o){return ie("/api/power/bulk-shutdown",{method:"POST",token:e,body:o})},wakeMachine(e,o){return ie(`/api/machines/${o}/wake`,{method:"POST",token:e})},simulateAgentHeartbeat({agentUuid:e,agentToken:o,inventory:i,metrics:l}){return ie("/api/heartbeat",{method:"POST",headers:{"X-Agent-Uuid":e,"X-Agent-Token":o},body:{agent_version:"1.0.0",inventory:i,metrics:l}})}};function Jy(e,o={}){const l=uc("/dashboard",{auth:{token:e},reconnection:!0});return o.onMachineUpdated&&l.on("machine:updated",o.onMachineUpdated),o.onMachineDeleted&&l.on("machine:deleted",o.onMachineDeleted),o.onAlertTriggered&&l.on("alert:triggered",o.onAlertTriggered),o.onTaskUpdated&&l.on("task:updated",o.onTaskUpdated),o.onAgentMessage&&l.on("agent:message",o.onAgentMessage),o.onAgentMessagesAck&&l.on("agent:messages_ack",o.onAgentMessagesAck),o.onAgentMessagesDelivered&&l.on("agent:messages_delivered",o.onAgentMessagesDelivered),o.onUnitsUpdated&&l.on("units:updated",o.onUnitsUpdated),o.onAuditCreated&&l.on("audit:created",o.onAuditCreated),o.onPoliciesUpdated&&l.on("policies:updated",o.onPoliciesUpdated),o.onPolicyMachineSynced&&l.on("policy:machine_synced",o.onPolicyMachineSynced),o.onRemoteConfigUpdated&&l.on("remote:config_updated",o.onRemoteConfigUpdated),o.onRemoteSessionUpdated&&l.on("remote:session_updated",o.onRemoteSessionUpdated),o.onRemoteMachineUpdated&&l.on("remote:machine_updated",o.onRemoteMachineUpdated),o.onNetworkDeviceUpdated&&l.on("network:device_updated",o.onNetworkDeviceUpdated),o.onNetworkDiscoveryCompleted&&l.on("network:discovery_completed",o.onNetworkDiscoveryCompleted),o.onNetworkAlert&&l.on("network:alert",o.onNetworkAlert),o.onNetworkProbeUpdated&&l.on("network:probe_updated",o.onNetworkProbeUpdated),o.onNetworkPrintUpdated&&l.on("network:print_updated",o.onNetworkPrintUpdated),o.onEnergyUpdated&&l.on("energy:updated",o.onEnergyUpdated),o.onPowerSchedulesUpdated&&l.on("power:schedules_updated",o.onPowerSchedulesUpdated),o.onMachineSoftwareUpdated&&l.on("machine:software_updated",o.onMachineSoftwareUpdated),o.onHealthThresholdsUpdated&&l.on("settings:health_thresholds_updated",o.onHealthThresholdsUpdated),o.onHardwareChanged&&l.on("inventory:hardware_changed",o.onHardwareChanged),o.onConnect&&l.on("connect",o.onConnect),o.onDisconnect&&l.on("disconnect",o.onDisconnect),l}function Ae({size:e=15,strokeWidth:o=1.65,children:i,...l}){return r.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:o,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...l,children:i})}function xc({size:e=24}){return r.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[r.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"6",fill:"#2D6A4F"}),r.jsx("path",{d:"M7.5 12.25H10.2L11.55 8.5L13.35 15.5L14.7 12.25H16.75",stroke:"#FFFFFF",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]})}function hd(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M12 5v14M5 12h14"})})}function dc(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 20h9"}),r.jsx("path",{d:"M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"})]})}function yc(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M3 6h18"}),r.jsx("path",{d:"M8 6V4h8v2"}),r.jsx("path",{d:"M19 6l-1 14H6L5 6"}),r.jsx("path",{d:"M10 11v6M14 11v6"})]})}function Kr(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})}function pc(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M6 9l6 6 6-6"})})}function gp(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M15 18l-6-6 6-6"})})}function Kd(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M9 18l6-6-6-6"})})}function qh(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),r.jsx("path",{d:"M3 3v5h5"})]})}function Kh(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 3v12"}),r.jsx("path",{d:"M7 10l5 5 5-5"}),r.jsx("path",{d:"M5 20h14"})]})}function Yd(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 16V7"}),r.jsx("path",{d:"M8.5 10.5L12 7l3.5 3.5"}),r.jsx("path",{d:"M20 16.5A4.5 4.5 0 0 0 17.5 8h-1.26A6.5 6.5 0 1 0 4 14.5"})]})}function Yh(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),r.jsx("path",{d:"M16 17l5-5-5-5"}),r.jsx("path",{d:"M21 12H9"})]})}function xp(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"11",cy:"11",r:"7"}),r.jsx("path",{d:"M20 20l-3.5-3.5"})]})}function Zy(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"7"}),r.jsx("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3"})]})}function es(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M6 9V3h12v6"}),r.jsx("path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}),r.jsx("rect",{x:"6",y:"14",width:"12",height:"7",rx:"1"})]})}function bc(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M21 12a9 9 0 0 0-15.5-6.3L3 8"}),r.jsx("path",{d:"M3 3v5h5"}),r.jsx("path",{d:"M3 12a9 9 0 0 0 15.5 6.3L21 16"}),r.jsx("path",{d:"M21 21v-5h-5"})]})}function mi(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M3 12h4l2.5-7 5 14 2.5-7h4"})})}function e1(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M4 17l6-6-6-6"}),r.jsx("path",{d:"M12 19h8"})]})}function t1(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M22 2L11 13"}),r.jsx("path",{d:"M22 2l-7 20-4-9-9-4 20-7z"})]})}function ts(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"}),r.jsx("path",{d:"M12 9v4M12 17h.01"})]})}function n1(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 3l9 4.5-9 4.5-9-4.5L12 3z"}),r.jsx("path",{d:"M3 12l9 4.5 9-4.5"}),r.jsx("path",{d:"M3 16.5L12 21l9-4.5"})]})}function r1(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"}),r.jsx("circle",{cx:"7",cy:"7",r:"1.2",fill:"currentColor",stroke:"none"})]})}function o1(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M9 4v16"})]})}function Cg(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),r.jsx("circle",{cx:"12",cy:"12",r:"3"})]})}function $g(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94"}),r.jsx("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"}),r.jsx("path",{d:"M14.12 14.12a3 3 0 1 1-4.24-4.24"}),r.jsx("path",{d:"M2 2l20 20"})]})}function vc(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),r.jsx("path",{d:"M9 12l2 2 4-4"})]})}function ka(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),r.jsx("path",{d:"M8 21h8M12 17v4"})]})}function pi(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2"}),r.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function ir(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M20 6L9 17l-5-5"})})}function wc(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),r.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}function ks(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})})}function ko(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 2v10"}),r.jsx("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"})]})}function yp(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M22 12H2"}),r.jsx("path",{d:"M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}),r.jsx("circle",{cx:"6",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"}),r.jsx("circle",{cx:"10",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"})]})}function Rg(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M5 12.55a11 11 0 0 1 14.08 0"}),r.jsx("path",{d:"M8.53 16.11a6 6 0 0 1 6.95 0"}),r.jsx("circle",{cx:"12",cy:"19.5",r:"0.9",fill:"currentColor",stroke:"none"})]})}function s1(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),r.jsx("rect",{x:"9.5",y:"9.5",width:"5",height:"5",rx:"0.5"}),r.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})}function Ig(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"}),r.jsx("path",{d:"M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"})]})}function ns(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M12 7v5l3 2"})]})}function md(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z"}),r.jsx("path",{d:"M9 4v14M15 6v14"})]})}function gd(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"5",y:"4",width:"14",height:"17",rx:"2"}),r.jsx("path",{d:"M9 4V2.8A1 1 0 0 1 10 2h4a1 1 0 0 1 1 1V4"}),r.jsx("path",{d:"M9 10h6M9 14h6M9 18h4"})]})}function Qh(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),r.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]})}function Xh(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"3"}),r.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"})]})}function jw(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"9",cy:"7",r:"4"}),r.jsx("path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}),r.jsx("path",{d:"M16 3.13a4 4 0 0 1 0 7.75"})]})}function i1(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),r.jsx("path",{d:"M21 2l-9.6 9.6"}),r.jsx("path",{d:"M15.5 7.5l3 3L22 7l-3-3"})]})}function a1(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M5.6 5.6l12.8 12.8"})]})}function Nw(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"1.5"}),r.jsx("path",{d:"M9 21v-4h6v4"}),r.jsx("path",{d:"M8 7h1.5M14.5 7H16M8 11h1.5M14.5 11H16"})]})}function l1(e){return r.jsxs(Ae,{...e,children:[r.jsx("polygon",{points:"7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"}),r.jsx("path",{d:"M12 8v4M12 16h.01"})]})}function Jh(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})}function c1(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M8.5 12.5l2.3 2.3 4.7-5.1"})]})}function sa(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"2.5",y:"4.5",width:"19",height:"13",rx:"2"}),r.jsx("path",{d:"M8 20.5h8M12 17.5v3"})]})}function kw(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"6.5",y:"5",width:"3.5",height:"14",rx:"1"}),r.jsx("rect",{x:"14",y:"5",width:"3.5",height:"14",rx:"1"})]})}function _w(e){return r.jsx(Ae,{...e,children:r.jsx("polygon",{points:"7 5 19 12 7 19 7 5"})})}function Ew(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"4"}),r.jsx("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"})]})}function Cw(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})}function Zh(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M13 4h4a2 2 0 0 1 2 2v14"}),r.jsx("path",{d:"M2 20h20"}),r.jsx("path",{d:"M13 20V4.5a1 1 0 0 0-1.26-.97L5.74 5.1A1 1 0 0 0 5 6.07V20"}),r.jsx("circle",{cx:"10.2",cy:"12",r:"0.8",fill:"currentColor",stroke:"none"})]})}function u1(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M18 6L7 17l-5-5"}),r.jsx("path",{d:"M22 10l-7.5 7.5L13 16"})]})}function $w(e){return r.jsxs(Ae,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07"}),r.jsx("path",{d:"M19.07 4.93a10 10 0 0 1 0 14.14"})]})}function Rw(e){return r.jsxs(Ae,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M22 9l-6 6M16 9l6 6"})]})}function Iw(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M15 4v16"})]})}function em(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M4 7h16M4 12h16M4 17h16"})})}const d1=Is`
  0% { stroke-dashoffset: 36; }
  100% { stroke-dashoffset: 0; }
`,p1=k.div`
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
`,f1=k.section`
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
`,h1=k.header`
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
`,m1=k.div`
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
`,g1=k.div`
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
`,x1=k.div`
  display: grid;
  grid-template-columns: 164px 1fr 196px;
  align-items: center;
  gap: 0;

  @media (max-width: 1120px) {
    grid-template-columns: 146px 1fr 172px;
  }
`,y1=k.div`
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
`,b1=k.svg`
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
    animation: ${d1} 3.2s linear infinite;
  }
`,v1=k.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,xd=k.div`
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
`,w1=k.div`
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
`,S1=k.main`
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
`,j1=k.header`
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
`,N1=k.div`
  width: 100%;
  max-width: 380px;
  margin: auto;
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  gap: 22px;
`,k1=k.div`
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
`,_1=k.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,tm=k.div`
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
`,E1=k.button`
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
`,C1=k.div`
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
`;k.div`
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
`;const $1=k.footer`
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
`;function R1({onAuthenticated:e,sessionNotice:o=""}){const[i,l]=v.useState(""),[d,p]=v.useState(""),[m,g]=v.useState(!1),[x,H]=v.useState(!1),[$,T]=v.useState(""),[O,X]=v.useState("checking"),se=!1;v.useEffect(()=>{let K=!0;const E=new AbortController;return fetch("/api/health",{signal:E.signal}).then(R=>R.ok?R.json():Promise.reject(new Error("HTTP"))).then(R=>{K&&X((R==null?void 0:R.status)==="ok"?"ok":"down")}).catch(()=>{K&&X("down")}),()=>{K=!1,E.abort()}},[]);async function ae(K){K.preventDefault(),T("");const E=i.trim();if(!E||!d){T("Informe seu e-mail e senha para continuar.");return}H(!0);try{await e(E,d)}catch(R){T((R==null?void 0:R.message)||"Não foi possível autenticar. Verifique e-mail e senha.")}finally{H(!1)}}const G=O==="ok"?{color:"#2D6A4F",label:"Serviço Pulso RMM operacional"}:O==="down"?{color:"#C81E1E",label:"Servidor de API indisponível no momento"}:{color:"#7B857F",label:"Verificando disponibilidade da API..."};return r.jsxs(p1,{children:[r.jsxs(f1,{"aria-label":"Visão geral do Pulso RMM",children:[r.jsxs(h1,{children:[r.jsxs("div",{className:"brand-left",children:[r.jsx(xc,{size:28}),r.jsx("span",{className:"brand-name",children:"Pulso RMM"})]}),r.jsx("span",{className:"brand-org",children:"Monitoramento & Gestão de Estações"})]}),r.jsxs(m1,{children:[r.jsxs("h1",{children:["Monitoramento de estações em tempo real."," ",r.jsx("span",{className:"muted",children:"Inventário, telemetria e suporte remoto."})]}),r.jsxs(g1,{role:"img","aria-label":"Esquema da arquitetura de telemetria entre a central Pulso RMM e estações monitoradas",children:[r.jsxs("div",{className:"topo-head",children:[r.jsx("span",{children:"Arquitetura de comunicação autenticada"}),r.jsx("span",{className:"topo-proto",children:"HMAC-SHA256 · OTA"})]}),r.jsxs(x1,{children:[r.jsxs(y1,{children:[r.jsx("span",{className:"hub-icon",children:r.jsx(vc,{size:17})}),r.jsx("div",{className:"hub-title",children:"Central TI"}),r.jsx("div",{className:"hub-sub",children:"API · Socket.io"})]}),r.jsxs(b1,{viewBox:"0 0 180 156",preserveAspectRatio:"none","aria-hidden":"true",children:[r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"base-line",d:"M 0 78 L 180 78"}),r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 130, 180 130"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 L 180 78",style:{animationDelay:"0.9s"}}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 130, 180 130",style:{animationDelay:"1.8s"}})]}),r.jsxs(v1,{children:[r.jsxs(xd,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(ka,{size:14})}),r.jsx("span",{children:"Recepção"})]}),r.jsx("span",{className:"ep-tag",children:"REC"})]}),r.jsxs(xd,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(ka,{size:14})}),r.jsx("span",{children:"Consultórios"})]}),r.jsx("span",{className:"ep-tag",children:"CONS"})]}),r.jsxs(xd,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(ka,{size:14})}),r.jsx("span",{children:"Farmácia"})]}),r.jsx("span",{className:"ep-tag",children:"FARM"})]})]})]})]})]}),r.jsxs(w1,{children:[r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Telemetria contínua"}),r.jsx("span",{className:"p-desc",children:"Agente Windows nativo em segundo plano sem interromper o atendimento."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Manutenção homologada"}),r.jsx("span",{className:"p-desc",children:"Catálogo de tarefas assinadas por estação e atualizações SHA-256."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Auditoria e LGPD"}),r.jsx("span",{className:"p-desc",children:"Controle por perfil técnico com registro completo das operações."})]})]})]}),r.jsxs(S1,{"aria-label":"Autenticação do painel Pulso RMM",children:[r.jsxs(j1,{children:[r.jsx(xc,{size:28}),r.jsxs("div",{children:[r.jsx("div",{className:"m-title",children:"Pulso RMM"}),r.jsx("div",{className:"m-sub",children:"Monitoramento & Gestão de Estações"})]})]}),r.jsxs(N1,{children:[r.jsxs(k1,{children:[r.jsx("h2",{children:"Entrar no painel"}),r.jsx("p",{children:"Use sua conta autorizada pela equipe de TI."})]}),($||o)&&r.jsxs(C1,{role:"alert",children:[r.jsx("span",{className:"err-icon",children:r.jsx(ts,{size:16})}),r.jsx("span",{children:$||o})]}),r.jsxs(_1,{onSubmit:ae,noValidate:!0,children:[r.jsxs(tm,{children:[r.jsx("label",{htmlFor:"rmm-login-email",children:"E-mail"}),r.jsx("div",{className:"input-box",children:r.jsx("input",{id:"rmm-login-email",type:"email",autoComplete:"username",placeholder:"nome@dominio.com",value:i,onChange:K=>l(K.target.value),disabled:x,required:!0})})]}),r.jsxs(tm,{$hasToggle:!0,children:[r.jsx("label",{htmlFor:"rmm-login-password",children:"Senha"}),r.jsxs("div",{className:"input-box",children:[r.jsx("input",{id:"rmm-login-password",type:m?"text":"password",autoComplete:"current-password",placeholder:"Digite sua senha",value:d,onChange:K=>p(K.target.value),disabled:x,required:!0}),r.jsx("button",{type:"button",className:"pw-toggle",onClick:()=>g(K=>!K),"aria-label":m?"Ocultar senha":"Exibir senha","aria-pressed":m,disabled:x,children:m?r.jsx($g,{size:17}):r.jsx(Cg,{size:17})})]})]}),r.jsx(E1,{type:"submit",disabled:x,children:x?"Validando credenciais...":"Entrar no painel"})]}),se]}),r.jsxs($1,{children:[r.jsxs("div",{className:"health-row",children:[r.jsx("span",{className:"health-dot",style:{background:G.color}}),r.jsx("span",{children:G.label})]}),r.jsx("p",{className:"audit-line",children:"Sessões, comandos remotos e alterações de infraestrutura são registrados em trilha de auditoria conforme a LGPD."})]})]})]})}const nm=86400,I1=180,A1=[{id:"ALL",label:"Todos"},{id:"ONLINE",label:"Online"},{id:"WARNING",label:"Atenção"},{id:"CRITICAL",label:"Crítico"},{id:"OFFLINE",label:"Offline"},{id:"OFFLINE_24H",label:"Offline >24h"},{id:"IDLE",label:"Ociosos"},{id:"MESSAGES",label:"Mensagens"}],Ct={NORMAL:{key:"NORMAL",accent:"#2D6A4F",beacon:"#2D6A4F",text:"#1B4332",bg:"rgba(255, 255, 255, 0.88)",pillBg:"rgba(45, 106, 79, 0.10)",border:"rgba(30, 36, 32, 0.13)",emissive:1.35},WARNING:{key:"WARNING",accent:"#B45309",beacon:"#D97706",text:"#92400E",bg:"rgba(255, 252, 245, 0.96)",pillBg:"rgba(180, 83, 9, 0.11)",border:"rgba(180, 83, 9, 0.36)",emissive:1.85},CRITICAL:{key:"CRITICAL",accent:"#C81E1E",beacon:"#DC2626",text:"#991B1B",bg:"rgba(255, 250, 250, 0.97)",pillBg:"rgba(200, 30, 30, 0.11)",border:"rgba(200, 30, 30, 0.42)",emissive:2.3},OFFLINE:{key:"OFFLINE",accent:"#64748B",beacon:"#475569",text:"#475569",bg:"rgba(248, 250, 252, 0.91)",pillBg:"rgba(100, 116, 139, 0.11)",border:"rgba(100, 116, 139, 0.28)",emissive:0},OFFLINE_24H:{key:"OFFLINE_24H",accent:"#C2410C",beacon:"#EA580C",text:"#9A3412",bg:"rgba(255, 248, 241, 0.97)",pillBg:"rgba(234, 88, 12, 0.13)",border:"rgba(234, 88, 12, 0.48)",emissive:0}},Aw="#2563EB",wa="#0F766E",Tw="#475569",Ag={DESKTOP:"Desktop",LAPTOP:"Notebook",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",SERVER:"Servidor",UNKNOWN:"Desktop"},T1=[{value:"DESKTOP",label:"Desktop"},{value:"LAPTOP",label:"Notebook"},{value:"MINI_PC",label:"Mini PC"},{value:"ALL_IN_ONE",label:"All-in-One"},{value:"SERVER",label:"Servidor"}];function fc(e={}){const o=String((e==null?void 0:e.inferred_chassis)||(e==null?void 0:e.chassis_type)||"").trim().toUpperCase().replace(/[\s-]+/g,"_");if(o&&o!=="UNKNOWN"&&Ag[o])return o;if(Number(e==null?void 0:e.battery_present)===1||(e==null?void 0:e.battery_present)===!0)return"LAPTOP";const i=`${(e==null?void 0:e.manufacturer)||""} ${(e==null?void 0:e.model)||""} ${(e==null?void 0:e.cpu_model)||""}`.toLowerCase();return/\b(poweredge|proliant|thinksystem|primergy|server|xeon)\b/.test(i)?"SERVER":/\b(all[- ]?in[- ]?one|aio|optiplex\s*\d{3,4}\s*aio|proone|thinkcentre\s*neo\s*\d+a)\b/.test(i)?"ALL_IN_ONE":/\b(micro|tiny|mini\b|mff|dm\b|nuc|elitedesk\s*\d+\s*mini|prodesk\s*\d+\s*mini|optiplex\s*\d+\s*micro|thinkcentre\s*m\d+q)\b/.test(i)?"MINI_PC":/\b(latitude|thinkpad|ideapad|inspiron\s*1[34567]|vostro\s*3[45]|probook|elitebook|pavilion\s*1|book|notebook|laptop|vivobook|zenbook|aspire\s*[357]|galaxy\s*book)\b/.test(i)||/\bi[3579]-\d{4,5}[upy]\b|\bryzen\s*[3579]\s*\d{4}[uh]\b/i.test(String((e==null?void 0:e.cpu_model)||""))?"LAPTOP":"DESKTOP"}function rm(e){const o=typeof e=="string"?String(e).trim().toUpperCase().replace(/[\s-]+/g,"_"):fc(e);return Ag[o]||"Desktop"}const P1=[2,4,6,8,12,16,20,24,32,40,48,64,96,128,256];function M1(e={}){const o=Number((e==null?void 0:e.ram_total_mb)||0),i=o>0?o/1024:Number((e==null?void 0:e.ram_total_gb)||0);if(!Number.isFinite(i)||i<=0)return 0;for(const l of P1)if(i<=l+.25)return l;return Math.ceil(i/2)*2}function yd(e){const o=Math.max(0,Math.floor(Number(e||0)));if(o<60)return"<1M";const i=Math.floor(o/60);if(i<60)return`${i}M`;const l=Math.floor(i/60);return l<48?`${l}H`:`${Math.floor(l/24)}D`}function Pw(e,o=14){const i=String(e||"ESTAÇÃO").trim();if(i.length<=o)return i;const l=i.match(/([-_]?\d{1,3})$/);if(l&&l[1].length<=4){const d=l[1],p=Math.max(5,o-d.length-1);return`${i.slice(0,p)}…${d}`}return`${i.slice(0,o-1)}…`}function Tg(e,o=Date.now()){const i=["NORMAL","WARNING","CRITICAL","OFFLINE"].includes(e==null?void 0:e.health_status)?e.health_status:"NORMAL",l=i==="OFFLINE",d=e!=null&&e.last_seen_at?Date.parse(e.last_seen_at):NaN,p=Number.isFinite(d),m=l&&p?Math.max(0,Math.floor((o-d)/1e3)):null,g=!!(l&&p&&m>=nm),x=cp(e==null?void 0:e.agent_version,"2.3.0"),H=e==null?void 0:e.idle_seconds,$=!l&&!x&&H!==null&&H!==void 0&&Number.isFinite(Number(H)),T=$?Math.max(0,Math.floor(Number(H))):null,O=!!($&&T>=I1),X=!!($&&T>=nm),se=Math.max(0,Math.floor(Number((e==null?void 0:e.pending_messages_count)||0))),ae=g?"OFFLINE_24H":i,G=Ct[ae]||Ct.NORMAL;let K="ONLINE",E="ONLINE";if(i==="CRITICAL")K="CRÍTICO",E="CRÍTICO";else if(i==="WARNING")K="ATENÇÃO",E="ATENÇÃO";else if(l)if(p){const fe=yd(m);K=`OFFLINE · ${fe}`,E=g?`OFF · ${fe}`:`OFFLINE · ${fe}`}else K="OFFLINE",E="OFFLINE";else O&&(K="ONLINE · OCIOSO",E="OCIOSO");let R=15;return i==="CRITICAL"?R=90:g?R=72:i==="WARNING"?R=58:l?R=34:O&&(R=24),se>0&&(R+=50+Math.min(20,se*4)),{rawHealth:i,visualKey:ae,visual:G,isOnline:!l,isOffline:l,isOffline24h:g,hasValidLastSeen:p,offlineSeconds:m,offlineDurationShort:l&&p?yd(m):null,hasReliableIdle:$,idleSeconds:T,idleDurationShort:$&&T>=60?yd(T):null,isOnlineIdle:O,isIdle24h:X,pendingMessages:se,statusLabel:K,compactStatusLabel:E,priority:R}}function z1(e,o="ALL",i=Date.now()){if(!o||o==="ALL")return!0;const l=Tg(e,i);switch(o){case"ONLINE":return l.isOnline;case"WARNING":return l.rawHealth==="WARNING";case"CRITICAL":return l.rawHealth==="CRITICAL";case"OFFLINE":return l.isOffline;case"OFFLINE_24H":return l.isOffline24h;case"IDLE":return l.isOnlineIdle;case"MESSAGES":return l.pendingMessages>0;default:return!0}}function L1(e=[],o=Date.now()){const i={total:0,online:0,normal:0,warning:0,critical:0,offline:0,offline24h:0,idle:0,supportsIdleCount:0,withMessages:0,totalPendingMessages:0};for(const l of e){const d=Tg(l,o);i.total+=1,d.isOnline&&(i.online+=1),d.rawHealth==="NORMAL"?i.normal+=1:d.rawHealth==="WARNING"?i.warning+=1:d.rawHealth==="CRITICAL"?i.critical+=1:d.rawHealth==="OFFLINE"&&(i.offline+=1),d.isOffline24h&&(i.offline24h+=1),d.hasReliableIdle&&(i.supportsIdleCount+=1),d.isOnlineIdle&&(i.idle+=1),d.pendingMessages>0&&(i.withMessages+=1,i.totalPendingMessages+=d.pendingMessages)}return i}function O1(e,o){return pe(String(e??"")).localeCompare(pe(String(o??"")),"pt-BR",{sensitivity:"base",numeric:!0})}function Sc(e,o=i=>i){return Array.isArray(e)?[...e].sort((i,l)=>O1(o(i),o(l))):[]}const om=[{id:"DIAG",label:"Diagnóstico"},{id:"MAINT",label:"Manutenção"},{id:"SYSTEM",label:"Sistema e periféricos"}],F1={SYNC_TELEMETRY_NOW:{group:"DIAG",label:"Coletar telemetria",subtitle:"Atualiza CPU, RAM, disco e temperatura",Icon:mi},COLLECT_NETWORK_DIAG:{group:"DIAG",label:"Diagnóstico de rede",subtitle:"IPv4, gateway, DNS e latência local",Icon:Rg},CHECK_DISK_HEALTH:{group:"DIAG",label:"Saúde do disco",subtitle:"Integridade física SMART e volume C:",Icon:yp},LIST_TOP_PROCESSES:{group:"DIAG",label:"Top processos",subtitle:"Processos com maior uso de CPU e RAM",Icon:s1},RESTART_SPOOLER:{group:"MAINT",label:"Reiniciar spooler",subtitle:"Destrava o serviço e a fila de impressão",Icon:es},CLEAR_TEMP_CACHE:{group:"MAINT",label:"Limpar temporários",subtitle:"Remove cache obsoleto sem tocar arquivos",Icon:Ig},FLUSH_DNS_WINSOCK:{group:"MAINT",label:"Limpar cache DNS",subtitle:"Renova a tabela de resolução de nomes",Icon:bc},UPDATE_AGENT:{group:"SYSTEM",label:"Atualizar agente (OTA)",subtitle:"Baixa, valida SHA-256 e atualiza em silêncio",Icon:Yd},INSTALL_APPROVED_PRINTER:{group:"SYSTEM",label:"Instalar impressora",subtitle:"Mapeia impressora de rede homologada",Icon:es},REBOOT_WORKSTATION:{group:"SYSTEM",label:"Reiniciar estação",subtitle:"Aviso de 30s na tela antes de reiniciar",Icon:ko},SHUTDOWN_WORKSTATION:{group:"SYSTEM",label:"Desligar estação",subtitle:"Aviso na tela antes de desligar (Admin N2)",Icon:ko}};function ia(e){const o=F1[e==null?void 0:e.code];return o||{group:(e==null?void 0:e.riskLevel)==="HIGH"?"SYSTEM":"MAINT",label:pe((e==null?void 0:e.title)||(e==null?void 0:e.code)||"Tarefa remota"),subtitle:pe((e==null?void 0:e.description)||"Comando remoto homologado"),Icon:e1}}const D1=Is`
  from { opacity: 0; }
  to { opacity: 1; }
`,B1=Is`
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,bp=Is`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.82); }
`,H1={NORMAL:"Online",WARNING:"Atenção",CRITICAL:"Crítico",OFFLINE:"Offline"};function sm(e){const o=String(e||"2.3.0").trim(),i=o.match(/(\d+\.\d+(?:\.\d+)?)/);return i?`v${i[1]}`:`v${o}`}function Wl(e,o=80,i=92){return e>=i?de.colors.status.CRITICAL:e>=o?de.colors.status.WARNING:de.colors.textPrimary}function Vl(e,o=80,i=92,l=de.colors.brandPrimary){return e>=i?de.colors.status.CRITICAL:e>=o?de.colors.status.WARNING:l}const im=k.aside`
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
`,am=k.header`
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
`,U1=k.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`,W1=k.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
`,lm=k.span`
  font-family: ${({theme:e})=>e.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.72rem;
  font-weight: 600;
  color: ${({theme:e})=>e.colors.textSecondary};
  white-space: nowrap;
`,cm=k.span`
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
`,V1=k.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
`,wo=k.button`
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
`,um=k.h2`
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: ${({theme:e})=>e.colors.textPrimary};
  line-height: 1.18;
  word-break: break-word;

  @media (max-height: 700px) {
    font-size: 1.06rem;
  }
`,dm=k.div`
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
`,pm=k.button`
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
`,G1=k.select`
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
`,q1=k.div`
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
`,K1=k.div`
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
`,Y1=k.div`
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
`,bd=k.button`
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
`,Q1=k.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`,X1=k.div`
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
`,Gl=k.button`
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
`,J1=k.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 10px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,vd=k.footer`
  flex-shrink: 0;
  padding: 8px 16px 10px;
  border-top: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurface};
`,Z1=k.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding-bottom: 9px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
`,ql=k.div`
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
`,eb=k.div`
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
`,tb=k.dl`
  display: flex;
  flex-direction: column;
  margin: 0;
`,qr=k.div`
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
`,wd=k.button`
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
`,nb=k.div`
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
`,rb=k.button`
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
`,fm=k.div`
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
`,hm=k.div`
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
`,ob=k.div`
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
`,sb=k.div`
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
`,ib=k.div`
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
`,ab=k.div`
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
`,lb=k.div`
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
`,mm=k.button`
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
`,cb=k.section`
  display: flex;
  flex-direction: column;
  gap: 3px;
`,ub=k.div`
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
`,db=k.div`
  display: flex;
  flex-direction: column;
`,pb=k.button`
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
      animation: ${bp} 1.1s ease-in-out infinite;
    }
  }

  .act-chev {
    color: ${({theme:e})=>e.colors.textMuted};
    display: inline-flex;
    transition: transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1), color 150ms ease;
  }
`,fb=k.div`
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
    animation: ${({$pulsing:e})=>e?bp:"none"} 1.2s ease-in-out infinite;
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
`,hb=k.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 180px;
`,aa=k.div`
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
`,mb=k.div`
  display: flex;
  flex-direction: column;
  align-items: ${({$fromTi:e})=>e?"flex-end":"flex-start"};
`,gb=k.div`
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
`,xb=k.form`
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
`,la=k.div`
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
  animation: ${D1} 160ms ease-out;
`,ca=k.div`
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
  animation: ${B1} 190ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ua=k.div`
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
`,da=k.div`
  width: 36px;
  height: 36px;
  border-radius: 9px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${({$tone:e,theme:o})=>e==="danger"?"rgba(200, 30, 30, 0.09)":e==="warning"?"rgba(180, 83, 9, 0.1)":o.colors.brandPrimarySubtle};
  color: ${({$tone:e,theme:o})=>e==="danger"?o.colors.status.CRITICAL:e==="warning"?o.colors.status.WARNING:o.colors.brandPrimary};
`,yb=k.ol`
  list-style: none;
  margin: 0;
  padding: 9px 12px;
  border-radius: 9px;
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
`,Sd=k.li`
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
    animation: ${({$state:e})=>e==="active"?bp:"none"} 1.25s ease-in-out infinite;
  }

  .st-lbl {
    font-size: 0.72rem;
    font-weight: ${({$state:e})=>e==="pending"?500:600};
    color: ${({$state:e,theme:o})=>e==="error"?o.colors.status.CRITICAL:e==="pending"?o.colors.textMuted:o.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,jd=k.div`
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
`,gm=k.div`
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
`,bb=k.dl`
  margin: 0;
  padding: 4px 14px;
  border-radius: 9px;
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  max-height: 260px;
  overflow-y: auto;
`,vb=k.div`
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
`,wb=k.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  max-height: 260px;
  overflow-y: auto;
`,Sb=k.label`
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
`,Qo=k.div`
  padding: 10px 12px;
  border-radius: 0 8px 8px 0;
  border-left: 3px solid
    ${({$tone:e,theme:o})=>e==="danger"?o.colors.status.CRITICAL:e==="ok"||e==="brand"?o.colors.brandPrimary:o.colors.status.WARNING};
  background: ${({$tone:e})=>e==="danger"?"rgba(200, 30, 30, 0.06)":e==="ok"||e==="brand"?"rgba(45, 106, 79, 0.08)":"rgba(180, 83, 9, 0.07)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":e==="ok"||e==="brand"?"#166534":"#92400E"};
  font-size: 0.79rem;
  line-height: 1.48;
`,si=k.div`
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
`,kn=k.button`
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
`;function pa(e,o=!0){const i=Math.max(0,Math.floor(Number(e||0)));if(i<60)return`${i}s`;const l=Math.floor(i/60),d=i%60;if(l<60)return o&&d>0?`${l}m ${d}s`:`${l} min`;const p=Math.floor(l/60),m=l%60;if(p<24)return m>0?`${p}h ${m}m`:`${p}h`;const g=Math.floor(p/24),x=p%24;return x>0?`${g}d ${x}h`:`${g} dia(s)`}function jb(e){const o=pe(e||"").trim();if(!o)return{structured:!1,items:[],message:""};const i=o.split("|").map(p=>p.trim()).filter(Boolean),l=[];let d=i.length>=2;for(const p of i){const m=p.indexOf(":");m>0&&m<36&&m<p.length-1?l.push({label:p.slice(0,m).trim(),value:p.slice(m+1).trim()}):d=!1}return d&&l.length>=2?{structured:!0,items:l,message:o}:{structured:!1,items:[],message:o}}function xm(e){return e==="FAILED"?{label:"Falha",tone:"danger",color:de.colors.status.CRITICAL,bg:de.colors.statusBg.CRITICAL,lead:"A tarefa retornou erro durante a execução"}:e==="EXPIRED"?{label:"Expirado",tone:"danger",color:de.colors.status.CRITICAL,bg:de.colors.statusBg.CRITICAL,lead:"Tempo limite atingido sem resposta do agente"}:e==="RUNNING"?{label:"Executando",tone:"brand",color:de.colors.brandPrimary,bg:"rgba(45, 106, 79, 0.1)",lead:"Enviando ordem assinada ao agente Windows"}:e==="DISPATCHED"||e==="PENDING"?{label:"Na fila do agente",tone:"warning",color:de.colors.status.WARNING,bg:de.colors.statusBg.WARNING,lead:"Aguardando retorno real do equipamento"}:{label:"Concluído",tone:"ok",color:de.colors.status.NORMAL,bg:de.colors.statusBg.NORMAL,lead:"Execução concluída com sucesso"}}function Nb({telemetryHistory:e=[]}){const o=Array.isArray(e)&&e.length>=2,{cpuPath:i,cpuAreaPath:l,ramPath:d,lastCpuPt:p}=v.useMemo(()=>{if(!o)return{cpuPath:"",cpuAreaPath:"",ramPath:"",lastCpuPt:null};const m=e.slice(0,14).reverse(),g=400,x=36,H=(g-6)/Math.max(1,m.length-1),$=G=>m.map((K,E)=>{const R=Math.min(100,Math.max(0,Number(K[G]||0)));return{x:Number((E*H+2).toFixed(1)),y:Number((x-R/100*(x-8)-4).toFixed(1))}}),T=$("cpu_usage_pct"),O=$("ram_usage_pct"),X=G=>G.map((K,E)=>`${E===0?"M":"L"}${K.x},${K.y}`).join(" "),se=X(T),ae=`${se} L${T[T.length-1].x},${x} L${T[0].x},${x} Z`;return{cpuPath:se,cpuAreaPath:ae,ramPath:X(O),lastCpuPt:T[T.length-1]}},[o,e]);return r.jsxs(eb,{children:[r.jsxs("div",{className:"spark-head",children:[r.jsxs("span",{children:["Histórico de uso (",e.length,")"]}),r.jsxs("div",{className:"spark-legend",children:[r.jsxs("span",{children:[r.jsx("i",{style:{background:de.colors.brandPrimary}})," CPU"]}),r.jsxs("span",{children:[r.jsx("i",{style:{background:de.colors.status.OFFLINE}})," RAM"]})]})]}),o?r.jsxs("svg",{width:"100%",height:"36",viewBox:"0 0 400 36",preserveAspectRatio:"xMidYMid meet",children:[r.jsx("defs",{children:r.jsxs("linearGradient",{id:"pulsoCpuGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[r.jsx("stop",{offset:"0%",stopColor:"#2D6A4F",stopOpacity:"0.2"}),r.jsx("stop",{offset:"100%",stopColor:"#2D6A4F",stopOpacity:"0.01"})]})}),r.jsx("line",{x1:"0",y1:"12",x2:"400",y2:"12",stroke:"rgba(30,36,32,0.06)"}),r.jsx("line",{x1:"0",y1:"24",x2:"400",y2:"24",stroke:"rgba(30,36,32,0.06)"}),r.jsx("path",{d:l,fill:"url(#pulsoCpuGrad)"}),r.jsx("path",{d,fill:"none",stroke:"#64748B",strokeWidth:"1.4",strokeDasharray:"3 2"}),r.jsx("path",{d:i,fill:"none",stroke:"#2D6A4F",strokeWidth:"1.9"}),p&&r.jsx("circle",{cx:p.x,cy:p.y,r:"3",fill:"#2D6A4F"})]}):r.jsx("span",{className:"spark-empty",children:"Aguardando ao menos 2 leituras reais para traçar a série temporal."})]})}const kb=["Suporte ao usuário","Configuração de impressora","Verificação de rede / internet","Manutenção preventiva"];function ym(e){if(!e||e.require_session_reason===void 0||e.require_session_reason===null)return!0;const o=e.require_session_reason;if(typeof o=="boolean")return o;if(typeof o=="string"){const i=o.trim().toLowerCase();return i==="true"||Number(i)===1}return!!Number(o)}function Kl(e){const o=String(e||"").replace(/\s+/g,"");return o?/^\d{9}$/.test(o)?`${o.slice(0,3)} ${o.slice(3,6)} ${o.slice(6)}`:o:"—"}function _b({token:e=null,diagnostics:o,units:i=[],chatMessages:l=[],taskCatalog:d=[],currentUser:p,requestedTab:m=null,policySyncNonce:g=0,remoteSyncNonce:x=0,energySyncNonce:H=0,softwareSyncNonce:$=0,healthThresholds:T=null,onManageMachinePolicies:O=null,onOpenRemoteSettings:X=null,onOpenMachineAudit:se=null,onDispatchTask:ae,onLoadPrinters:G,onRefreshTelemetryNow:K,onUpdateMachineAgent:E,onSendMessage:R,onAckMessages:fe=null,onUpdateLocation:ne,onDeleteMachine:ge,onFocusCamera:ee,onClose:Se=null}){var oo,Xe,so,st,Or,Gt,as,Pe,Rn,yr,gn,ln,ft;const[P,Be]=v.useState(null),[ye,_e]=v.useState(null),[J,F]=v.useState(null),[Me,Ie]=v.useState(""),[me,N]=v.useState(null),[C,Q]=v.useState(!1),[w,B]=v.useState({idle:"",active:""}),[je,he]=v.useState(!1),[Oe,be]=v.useState(!1),[Y,ue]=v.useState({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),[ze,qe]=v.useState(!1),[It,St]=v.useState(""),[At,Wt]=v.useState(!1),[an,U]=v.useState(null),[Te,Ge]=v.useState(null),[pt,$t]=v.useState(null),[jt,wn]=v.useState("ALL"),[at,Cn]=v.useState(!1),[Je,Vt]=v.useState("DIAG"),[Mt,pn]=v.useState({loading:!1,items:[],updatedAt:null,loadedMachineId:null,error:""}),[Xt,Tt]=v.useState(""),[Nt,Gn]=v.useState("ALL"),[cr,Ir]=v.useState(!1),[zt,ur]=v.useState(null),[Ar,Xr]=v.useState(Date.now()),[et,q]=v.useState(null),[Ve,ot]=v.useState({open:!1,task:null,reason:"",delaySeconds:60,hostVerify:"",error:""}),[Eo,Jt]=v.useState({busy:!1,okText:"",errText:""}),[Tr,qn]=v.useState(!1),dr=v.useRef(null),Pr=v.useRef(null),pr=v.useRef(null),Mr=v.useRef(0),Jr=v.useRef(0);function Kn(){Jr.current=Mr.current,Ge(null)}v.useEffect(()=>{const S=setInterval(()=>Xr(Date.now()),1e3);return()=>clearInterval(S)},[]);const kt=((oo=o==null?void 0:o.machine)==null?void 0:oo.id)||null;v.useEffect(()=>{Jt({busy:!1,okText:"",errText:""})},[kt]),v.useEffect(()=>{if(!e||!kt){_e(null);return}let S=!1;return Re.getMachineEffectivePolicy(e,kt).then(D=>{S||_e(D||null)}).catch(()=>{S||_e(null)}),()=>{S=!0}},[e,kt,g]),v.useEffect(()=>{if(!e||!kt){N(null),Q(!1);return}let S=!1;return Re.getMachineEnergyDetail(e,kt,30).then(D=>{var oe,Ce;S||(N(D||null),B({idle:((oe=D==null?void 0:D.calibration)==null?void 0:oe.custom_idle_watts)!=null?String(D.calibration.custom_idle_watts):"",active:((Ce=D==null?void 0:D.calibration)==null?void 0:Ce.custom_active_watts)!=null?String(D.calibration.custom_active_watts):""}))}).catch(()=>{S||N(null)}),()=>{S=!0}},[e,kt,H]),v.useEffect(()=>{if(!e||!kt){F(null),Ie("");return}let S=!1;return Ie(""),Re.getMachineRemoteStatus(e,kt).then(D=>{S||(F(D||null),Ie(""),D&&!D.active_session&&ue(oe=>oe.open&&oe.step==="ACTIVE"&&!oe.busy?(U({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),{open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}):oe))}).catch(D=>{S||(F(null),Ie((D==null?void 0:D.message)||"Não foi possível consultar o status do acesso remoto."))}),()=>{S=!0}},[e,kt,x]),v.useEffect(()=>{ue({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1})},[kt]),v.useEffect(()=>{if(Y.open&&Y.step==="CONFIRM"){const S=setTimeout(()=>{var D;try{(D=Pr.current)==null||D.focus()}catch{}},40);return()=>clearTimeout(S)}},[Y.open,Y.step]);async function Ln(){if(!(!e||!kt))try{const S=await Re.getMachineRemoteStatus(e,kt);F(S||null),Ie("")}catch(S){Ie((S==null?void 0:S.message)||"Não foi possível consultar o status do acesso remoto.")}}async function Yn(S){var Ce,He,Le;if(S&&S.preventDefault&&S.preventDefault(),!e||!kt)return;const D=ym(J),oe=Y.reason.trim();if(D&&oe.length<5){ue(le=>({...le,error:"Informe o motivo ou número do chamado (mínimo 5 caracteres) para iniciar o acesso remoto — ou selecione um atalho rápido abaixo."}));try{(Ce=Pr.current)==null||Ce.focus()}catch{}return}ue(le=>({...le,busy:!0,error:""}));try{const le=await Re.startRemoteSession(e,kt,{reason:oe});if(ue(Ye=>({...Ye,open:!0,step:"ACTIVE",busy:!1,error:"",session:le.session||null,connection:le.connection||null,showPassword:!1,copiedPass:!1})),Ln(),(He=le==null?void 0:le.connection)!=null&&He.launch_uri&&typeof window<"u"&&!((Le=window.navigator)!=null&&Le.webdriver))try{const Ye=document.createElement("iframe");Ye.style.display="none",Ye.src=le.connection.launch_uri,document.body.appendChild(Ye),setTimeout(()=>{try{Ye.remove()}catch{}},2500)}catch{}}catch(le){ue(Ye=>({...Ye,busy:!1,error:le.message}))}}async function Zr(S){if(!(!e||!S)){ue(D=>({...D,ending:!0,error:""}));try{await Re.endRemoteSession(e,S),F(D=>D&&{...D,active_session:null}),ue({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),U({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),Ln()}catch(D){ue(oe=>({...oe,ending:!1,error:D.message}))}}}v.useEffect(()=>()=>{pr.current&&clearTimeout(pr.current)},[]);const fr=!!(Te||et!=null&&et.open||Ve.open||Tr||Y.open);v.useEffect(()=>{if(!fr)return;function S(D){D.key==="Escape"&&(Te?Kn():Y.open?ue(oe=>({...oe,open:!1})):et!=null&&et.open?q(null):Ve.open?ot({open:!1,task:null}):Tr&&qn(!1))}return window.addEventListener("keydown",S),()=>window.removeEventListener("keydown",S)},[fr,Te,et==null?void 0:et.open,Ve.open,Tr]),v.useEffect(()=>{Je==="CHAT"&&dr.current&&(dr.current.scrollTop=dr.current.scrollHeight)},[l.length,Je]);const Sn=((Xe=o==null?void 0:o.machine)==null?void 0:Xe.id)||null,hr=Math.max(0,Number(((so=o==null?void 0:o.machine)==null?void 0:so.pending_messages_count)||0)),rs=v.useRef("");v.useEffect(()=>{Ir(!1),$t(null),Tt(""),Gn("ALL"),rs.current=""},[Sn]),v.useEffect(()=>{if(!e||!Sn||at||Je!=="SOFTWARE")return;let S=!1;return pn(D=>({...D,loading:D.loadedMachineId!==Sn||D.items.length===0,error:""})),Re.getMachineSoftware(e,Sn).then(D=>{S||pn({loading:!1,items:Array.isArray(D==null?void 0:D.items)?D.items:[],updatedAt:(D==null?void 0:D.software_updated_at)||null,loadedMachineId:Sn,error:""})}).catch(D=>{S||pn(oe=>({...oe,loading:!1,loadedMachineId:Sn,error:(D==null?void 0:D.message)||"Não foi possível carregar os programas instalados."}))}),()=>{S=!0}},[e,Sn,Je,at,$,(st=o==null?void 0:o.machine)==null?void 0:st.software_count,(Or=o==null?void 0:o.machine)==null?void 0:Or.software_updated_at]),v.useEffect(()=>{if(Je!=="CHAT"||at||!Sn||hr<=0||!fe||(p==null?void 0:p.role)==="VIEWER"||(p==null?void 0:p.role)==="DEMO")return;const S=`${Sn}:${hr}:${l.length}`;rs.current!==S&&(rs.current=S,fe(Sn))},[Je,at,Sn,hr,l.length,fe,p==null?void 0:p.role]),v.useEffect(()=>{m!=null&&m.tab&&["DIAG","SOFTWARE","ACTIONS","CHAT"].includes(m.tab)&&(Vt(m.tab),Cn(!1))},[m==null?void 0:m.nonce,m==null?void 0:m.tab]);const lt=((Gt=o==null?void 0:o.tasks)==null?void 0:Gt[0])||null;v.useEffect(()=>{if(!(!lt||!Te)&&(Te.taskId===lt.task_id||Te.taskCode===lt.task_code&&Te.status==="RUNNING")&&lt.output_summary){const S={...Te,taskId:lt.task_id,status:lt.status||"COMPLETED",summary:pe(lt.output_summary),timestamp:new Date(lt.completed_at||lt.issued_at||Date.now()).toLocaleTimeString("pt-BR")};Ge(S),$t(S),U({type:"ok",text:`${Te.title}: ${pe(lt.output_summary)}`})}},[lt==null?void 0:lt.task_id,lt==null?void 0:lt.status,lt==null?void 0:lt.output_summary]);function On(S,D){var Ce;const oe=String(D||"").trim();oe&&((Ce=navigator==null?void 0:navigator.clipboard)!=null&&Ce.writeText&&navigator.clipboard.writeText(oe).catch(()=>{}),ur(S),pr.current&&clearTimeout(pr.current),pr.current=setTimeout(()=>ur(null),1800))}const W=(o==null?void 0:o.machine)||null;if(!W)return r.jsx(im,{$collapsed:at,"aria-label":"Painel de diagnóstico da estação",children:r.jsxs(am,{style:{borderBottom:"none"},children:[r.jsx(lm,{children:"Aguardando agentes"}),r.jsx(um,{children:"Nenhuma estação selecionada"}),r.jsx(dm,{children:r.jsx("span",{className:"loc-text",style:{whiteSpace:"normal"},children:"Clique em um equipamento na maquete ou instale o Agente Windows para iniciar o monitoramento."})})]})});const{tasks:os=[],telemetry:mr=[],telemetryHistory:eo=[]}=o,Co=mr.length>0?mr:eo,Lt=Co[0]||null,to=Number(W.cpu_usage_pct)>0?Number(W.cpu_usage_pct):Number((Lt==null?void 0:Lt.cpu_usage_pct)||0),fn=Number(W.ram_usage_pct)>0?Number(W.ram_usage_pct):Number((Lt==null?void 0:Lt.ram_usage_pct)||0),ct=Number(W.disk_usage_pct)>0?Number(W.disk_usage_pct):Number((Lt==null?void 0:Lt.disk_usage_pct)||0),hn=Number(W.temperature_c)>0?Number(W.temperature_c):Number((Lt==null?void 0:Lt.temperature_c)||0),zr=de.colors.status[W.health_status]||de.colors.status.NORMAL,no=de.colors.statusBg[W.health_status]||"rgba(30, 36, 32, 0.06)",Zt=Math.max(0,Number(W.idle_seconds||0)),$o=W.health_status==="OFFLINE",Lr=W.last_seen_at?Math.max(0,Math.floor((Ar-new Date(W.last_seen_at).getTime())/1e3)):0,Qn=W.last_seen_at?Math.max(0,Math.floor((Ar-new Date(W.last_seen_at).getTime())/1e3)):0,Ot=!$o&&Zt>0?Zt+Math.min(Qn,3):Zt,gr=cp(W.agent_version,"2.3.0"),mn=pa(W.uptime_seconds||0,!1),ro=$o?Lr>=86400?{badge:"Inativo >24h",alertIcon:!0,color:de.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Desligado há ${pa(Lr)}`}:{badge:"Offline",alertIcon:!1,color:de.colors.status.OFFLINE,bg:de.colors.bgSurfaceSubtle,headline:`Desligado há ${pa(Lr)}`}:Ot>=86400?{badge:"Inativo >24h",alertIcon:!0,color:de.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Sem interação há ${pa(Ot)}`}:gr?{badge:sm(W.agent_version||"2.2.0"),alertIcon:!1,color:de.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.07)",headline:"Agente desatualizado · atualização recomendada"}:Ot<180?{badge:`Ligado ${mn}`,alertIcon:!1,color:de.colors.status.NORMAL,bg:de.colors.bgSurfaceSubtle,headline:"Em uso ativo agora"}:{badge:`Ligado ${mn}`,alertIcon:!1,color:de.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.06)",headline:`Ocioso há ${pa(Ot)}`};async function ji(){qe(!0),U(null);try{const S=await K(W.id);U({type:"ok",text:S.message||"Telemetria atualizada em tempo real."})}catch(S){U({type:"err",text:`Falha na coleta: ${S.message}`})}finally{qe(!1)}}async function ss(S){if(S.preventDefault(),!(!It.trim()||!R)){Wt(!0);try{await R(W.id,It.trim()),U({type:"ok",text:`Mensagem enviada para ${W.hostname}.`}),St("")}catch(D){U({type:"err",text:`Falha ao enviar mensagem: ${D.message}`})}finally{Wt(!1)}}}async function Ro(S){const D=S.target.value;if(!D||!ne)return;const[oe,Ce]=D.split(":").map(Number);if(!(!oe||!Ce))try{await ne(W.id,{unitId:oe,sectorId:Ce}),Ir(!1),U({type:"ok",text:"Localização da estação atualizada."})}catch(He){U({type:"err",text:`Erro ao mover estação: ${He.message}`})}}async function Xn(S){if(S.code==="INSTALL_APPROVED_PRINTER"){Dn(S);return}if(S.code==="WAKE_ON_LAN"){await xr();return}if(S.code==="REBOOT_WORKSTATION"||S.code==="SHUTDOWN_WORKSTATION"){ot({open:!0,task:S,reason:"",delaySeconds:S.code==="SHUTDOWN_WORKSTATION"?60:30,hostVerify:"",error:""});return}await Fn(S)}async function Fn(S,D={}){var Ye,nt;const Ce=ia(S).label||pe(S.title),He=++Mr.current,Le=Ue=>{$t(Ue),Jr.current!==He&&Ge(Ue)};Be(S.code),U({type:"busy",text:`Executando "${Ce}" em ${W.hostname}...`});const le={taskId:null,taskCode:S.code,title:Ce,status:"RUNNING",summary:`Enviando "${Ce}" para o Agente Windows (${W.ip_address})...`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:S,paramsRef:D};Ge(le),$t(le);try{if(S.code==="SYNC_TELEMETRY_NOW"&&K){const ht=await K(W.id),cn=`Estação: ${W.hostname} | IPv4: ${W.ip_address} | CPU: ${to.toFixed(1)}% | RAM: ${fn.toFixed(1)}% | Disco: ${ct.toFixed(1)}% | Temperatura: ${hn>0?`${hn.toFixed(1)}°C`:"N/D"}`;U({type:"ok",text:ht.message||cn}),Le({taskId:`sync_${Date.now().toString().slice(-5)}`,taskCode:S.code,title:Ce,status:"COMPLETED",summary:cn,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:S,paramsRef:D});return}if(S.code==="UPDATE_AGENT"&&E){const cn=(await E(W.id)).message||"Atualização OTA silenciosa despachada para o computador.";U({type:"ok",text:`${Ce}: ${cn}`}),Le({taskId:`ota_${Date.now().toString().slice(-5)}`,taskCode:S.code,title:Ce,status:"COMPLETED",summary:cn,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:S,paramsRef:D});return}const Ue=await ae({machineId:W.id,taskCode:S.code,parameters:D}),ut=((Ye=Ue==null?void 0:Ue.task)==null?void 0:Ye.status)||"DISPATCHED",xt=ut==="DISPATCHED"||ut==="PENDING";U({type:xt?"busy":ut==="FAILED"?"err":"ok",text:xt?`Ordem enfileirada para ${W.hostname} (aguardando execução real do agente).`:`Retorno de ${W.hostname}: ${pe(((nt=Ue==null?void 0:Ue.task)==null?void 0:nt.output_summary)||ut)}`}),Ue!=null&&Ue.task&&Le({taskId:Ue.task.task_id,taskCode:Ue.task.task_code,title:Ce,status:ut,summary:pe(Ue.task.output_summary)||"Ordem autenticada na fila do Agente Windows. O retorno real aparecerá automaticamente assim que a estação concluir a tarefa (TTL 120s).",timestamp:new Date(Ue.task.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:S,paramsRef:D})}catch(Ue){U({type:"err",text:`Falha: ${Ue.message}`}),Le({taskId:null,taskCode:S.code,title:Ce,status:"FAILED",summary:`Erro ao despachar comando: ${Ue.message}`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:S,paramsRef:D})}finally{Be(null)}}async function Dn(S){q({open:!0,task:S,loading:!0,printers:[],selectedId:null,error:null});try{const D=G?await G(W.unit_id,W.id):[];q(oe=>{var Ce;return oe&&{...oe,loading:!1,printers:D,selectedId:((Ce=D[0])==null?void 0:Ce.id)??null,error:D.length?null:"Nenhuma impressora encontrada na rede desta estação. Verifique se o agente já enviou um heartbeat com a descoberta."}})}catch(D){const oe=String((D==null?void 0:D.message)||""),Ce=/Rota n[ãa]o encontrada|404/i.test(oe);q(He=>He&&{...He,loading:!1,error:Ce?"Servidor desatualizado: a rota /api/printers não existe no backend em execução.":`Falha ao carregar impressoras: ${oe}`})}}async function Io(){if(!et)return;const S=et.printers.find(oe=>oe.id===et.selectedId);if(!S)return;const D=et.task;q(null),await Fn(D,{printer_ip:S.ip_address,printer_name:S.name})}async function Ni(){const S=Ve.task;if(!S)return;const D=S.code==="SHUTDOWN_WORKSTATION",oe=String(Ve.reason||"").trim(),Ce=fc(W)==="SERVER";if(D&&oe.length<3){ot(Le=>({...Le,error:"Informe o motivo do desligamento (mínimo 3 caracteres) para auditoria."}));return}if(D&&Ce&&String(Ve.hostVerify||"").trim().toUpperCase()!==String(W.hostname||"").trim().toUpperCase()){ot(Le=>({...Le,error:`Esta estação é um Servidor. Digite "${W.hostname}" para confirmar.`}));return}const He=D?{delay_seconds:Number(Ve.delaySeconds||60),reason:oe}:{};ot({open:!1,task:null,reason:"",delaySeconds:60,hostVerify:"",error:""}),await Fn(S,He)}async function xr(){if(!(!e||!(W!=null&&W.id)||Eo.busy)){Jt({busy:!0,okText:"",errText:""});try{const S=await Re.wakeMachine(e,W.id);Jt({busy:!1,okText:`Magic Packet enviado via ${S.probe_hostname} para ${S.target_mac}.`,errText:""}),U({type:"ok",text:`Sinal Wake-on-LAN enviado por ${S.probe_hostname} para ${W.hostname} (${S.target_mac}).`})}catch(S){Jt({busy:!1,okText:"",errText:S.message||"Falha ao enviar sinal Wake-on-LAN."})}}}const $n=(p==null?void 0:p.role)==="VIEWER"||(p==null?void 0:p.role)==="DEMO",is=(p==null?void 0:p.role)==="DEMO",Jn=i.length>0&&!!ne&&!$n,Zn=!!se&&(p==null?void 0:p.role)==="ADMIN_N2";return r.jsxs(r.Fragment,{children:[r.jsxs(im,{$collapsed:at,"aria-label":"Painel inspetor do computador",children:[r.jsxs(am,{children:[r.jsxs(U1,{children:[r.jsxs(W1,{children:[r.jsxs(lm,{children:["#",W.id," · ",sm(W.agent_version)]}),r.jsxs(cm,{$color:zr,$bgColor:no,children:[r.jsx("span",{className:"dot"}),H1[W.health_status]||W.health_status]})]}),r.jsxs(V1,{children:[r.jsx(wo,{type:"button",onClick:ee,title:"Focar câmera nesta estação","aria-label":"Focar câmera nesta estação",children:r.jsx(Zy,{size:15})}),r.jsx(wo,{type:"button","data-desktop-only-tool":"true",onClick:()=>Cn(S=>!S),title:at?"Expandir painel":"Recolher painel","aria-label":at?"Expandir painel":"Recolher painel",children:at?r.jsx(gp,{size:15}):r.jsx(Kd,{size:15})}),ge&&!$n&&r.jsx(wo,{type:"button",$danger:!0,onClick:()=>qn(!0),title:"Remover equipamento do painel","aria-label":"Remover equipamento do painel",children:r.jsx(yc,{size:15})}),Se&&r.jsx(wo,{type:"button","data-drawer-close":"true",onClick:Se,title:"Fechar painel inspetor","aria-label":"Fechar painel inspetor",children:r.jsx(Kr,{size:16})})]})]}),r.jsxs("div",{children:[r.jsx(um,{children:pe(W.hostname)}),r.jsxs(dm,{children:[r.jsxs("span",{className:"loc-text",title:`${pe(W.unit_name)} · ${pe(W.sector_name)}`,children:[pe(W.unit_name)," · ",pe(W.sector_name)]}),!at&&(Jn||Zn)&&r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5,flexShrink:0},children:[Jn&&r.jsxs(pm,{type:"button",$open:cr,onClick:()=>Ir(S=>!S),"aria-expanded":cr,title:"Mover estação para outra unidade ou setor",children:[r.jsx(wc,{size:11}),r.jsx("span",{children:cr?"Fechar":"Mover"})]}),Zn&&r.jsxs(pm,{type:"button","data-drawer-open-audit":"true",onClick:()=>se(W),title:"Abrir trilha de auditoria filtrada nesta estação",children:[r.jsx(vc,{size:11}),r.jsx("span",{children:"Auditoria"})]})]})]})]}),cr&&Jn&&!at&&r.jsx(G1,{"aria-label":"Selecionar nova unidade e setor da estação",value:`${W.unit_id}:${W.sector_id}`,onChange:Ro,children:Sc(i,S=>S.name).map(S=>Sc(S.sectors||[],D=>D.name).map(D=>r.jsxs("option",{value:`${S.id}:${D.id}`,children:[pe(S.name)," — ",pe(D.name)]},`${S.id}:${D.id}`)))}),r.jsxs(q1,{$bg:ro.bg,$color:ro.color,children:[r.jsxs("span",{className:"act-left",children:[r.jsx("span",{className:"act-dot"}),r.jsx("span",{className:"act-headline",children:ro.headline})]}),r.jsxs("span",{className:"act-right",children:[ro.alertIcon&&r.jsx(ts,{size:12}),r.jsx("span",{children:ro.badge})]})]})]}),!at&&r.jsxs(K1,{role:"tablist","aria-label":"Abas do inspetor de estação",children:[r.jsx(Gl,{type:"button",role:"tab","aria-selected":Je==="DIAG",$active:Je==="DIAG",onClick:()=>Vt("DIAG"),children:r.jsx("span",{children:"Visão geral"})}),r.jsxs(Gl,{type:"button",role:"tab","data-drawer-software-tab":"true","aria-selected":Je==="SOFTWARE",$active:Je==="SOFTWARE",onClick:()=>Vt("SOFTWARE"),children:[r.jsx("span",{children:"Programas"}),(()=>{const S=Mt.loadedMachineId===W.id?Mt.items.length:Number(W.software_count||0);return S>0?r.jsx("span",{className:"tab-count","data-drawer-software-badge":"true",children:S}):null})()]}),r.jsxs(Gl,{type:"button",role:"tab","aria-selected":Je==="ACTIONS",$active:Je==="ACTIONS",onClick:()=>Vt("ACTIONS"),children:[r.jsx("span",{children:"Ações"}),r.jsx("span",{className:"tab-count",children:d.length})]}),R&&r.jsxs(Gl,{type:"button",role:"tab","aria-selected":Je==="CHAT",$active:Je==="CHAT",$highlight:hr>0,"data-drawer-chat-tab":"true",onClick:()=>Vt("CHAT"),children:[r.jsx("span",{children:"Chat"}),hr>0&&r.jsx("span",{className:"tab-count","data-drawer-chat-badge":"true",children:hr})]})]}),r.jsxs(J1,{ref:Je==="CHAT"?dr:null,children:[(at||Je==="DIAG")&&r.jsxs(r.Fragment,{children:[r.jsx(Z1,{children:(()=>{const S=(T==null?void 0:T.cpu_warning_pct)??80,D=(T==null?void 0:T.cpu_critical_pct)??95,oe=(T==null?void 0:T.ram_warning_pct)??85,Ce=(T==null?void 0:T.ram_critical_pct)??95,He=(T==null?void 0:T.disk_warning_pct)??85,Le=(T==null?void 0:T.disk_critical_pct)??95,le=(T==null?void 0:T.temp_warning_c)??75,Ye=(T==null?void 0:T.temp_critical_c)??85;return r.jsxs(r.Fragment,{children:[r.jsxs(ql,{$tone:Wl(to,S,D),children:[r.jsx("span",{className:"m-lbl",children:"CPU"}),r.jsxs("span",{className:"m-val",children:[to.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,to)}%`,background:Vl(to,S,D)}})})]}),r.jsxs(ql,{$tone:Wl(fn,oe,Ce),children:[r.jsx("span",{className:"m-lbl",children:"RAM"}),r.jsxs("span",{className:"m-val",children:[fn.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,fn)}%`,background:Vl(fn,oe,Ce,de.colors.brandPrimaryLight)}})})]}),r.jsxs(ql,{$tone:Wl(ct,He,Le),children:[r.jsx("span",{className:"m-lbl",children:"Disco"}),r.jsxs("span",{className:"m-val",children:[ct.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,ct)}%`,background:Vl(ct,He,Le,de.colors.status.OFFLINE)}})})]}),r.jsxs(ql,{$tone:hn>0?Wl(hn,le,Ye):de.colors.textMuted,children:[r.jsx("span",{className:"m-lbl",children:"Temp."}),r.jsx("span",{className:"m-val",children:hn>0?`${hn.toFixed(0)}°C`:"N/D"}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${hn>0?Math.min(100,hn/95*100):0}%`,background:Vl(hn,le,Ye,de.colors.brandPrimaryLight)}})})]})]})})()}),$o&&r.jsxs(nb,{children:[r.jsx("strong",{children:"Equipamento desconectado."})," Último contato em"," ",W.last_seen_at?new Date(W.last_seen_at).toLocaleString("pt-BR"):"horário anterior","."]}),!at&&r.jsxs(r.Fragment,{children:[r.jsx(Nb,{telemetryHistory:Co}),r.jsxs(tb,{children:[r.jsxs(qr,{children:[r.jsx("dt",{children:"Endereço IP"}),r.jsx("dd",{className:"mono",children:r.jsxs(wd,{type:"button",$copied:zt==="ip",onClick:()=>On("ip",W.ip_address),title:"Copiar endereço IPv4",children:[r.jsx("span",{children:W.ip_address||"0.0.0.0"}),r.jsx("span",{className:"copy-ico",children:zt==="ip"?r.jsx(ir,{size:13}):r.jsx(pi,{size:12})})]})})]}),r.jsxs(qr,{children:[r.jsx("dt",{children:"Endereço MAC"}),r.jsx("dd",{className:"mono",children:W.mac_address?r.jsxs(wd,{type:"button",$copied:zt==="mac",onClick:()=>On("mac",W.mac_address),title:"Copiar endereço MAC",children:[r.jsx("span",{children:W.mac_address}),r.jsx("span",{className:"copy-ico",children:zt==="mac"?r.jsx(ir,{size:13}):r.jsx(pi,{size:12})})]}):r.jsx("span",{style:{color:de.colors.textMuted},children:"Não informado"})})]}),r.jsxs(qr,{children:[r.jsx("dt",{children:"Usuário logado"}),r.jsx("dd",{"data-drawer-logged-user":"true",children:W.health_status==="OFFLINE"?r.jsx("span",{style:{color:de.colors.textMuted},children:"Offline"}):W.logged_user?r.jsxs("span",{children:[r.jsx("strong",{className:"mono",children:W.logged_user}),W.logged_user_display&&W.logged_user_display.toLowerCase()!==String(W.logged_user).toLowerCase()&&r.jsxs("span",{style:{color:de.colors.textSecondary,fontWeight:400},children:[" ","· ",pe(W.logged_user_display)]})]}):r.jsx("span",{style:{color:de.colors.textMuted},children:"Nenhum usuário ativo"})})]}),r.jsxs(qr,{children:[r.jsx("dt",{children:"Spooler de impressão"}),r.jsxs("dd",{style:{color:W.spooler_running?de.colors.status.NORMAL:de.colors.status.CRITICAL},children:[r.jsx(es,{size:13}),r.jsx("span",{children:W.spooler_running?"Ativo":"Parado"})]})]}),r.jsxs(qr,{children:[r.jsx("dt",{children:"Equipamento"}),r.jsxs("dd",{children:[pe(W.manufacturer||"N/D")," ",pe(W.model||"")]})]}),r.jsxs(qr,{children:[r.jsx("dt",{children:"Serial"}),r.jsx("dd",{className:"mono",children:W.serial_number?r.jsxs(wd,{type:"button",$copied:zt==="serial",onClick:()=>On("serial",W.serial_number),title:`Copiar serial (confiança ${W.identity_confidence||"LOW"})`,children:[r.jsx("span",{children:W.serial_number}),r.jsx("span",{style:{color:de.colors.textMuted,fontSize:"0.68rem"},children:W.identity_confidence||"LOW"}),r.jsx("span",{className:"copy-ico",children:zt==="serial"?r.jsx(ir,{size:13}):r.jsx(pi,{size:12})})]}):r.jsx("span",{style:{color:de.colors.textMuted},children:"Não informado"})})]}),r.jsxs(qr,{children:[r.jsx("dt",{children:"Tipo"}),r.jsx("dd",{children:(p==null?void 0:p.role)==="ADMIN_N2"?r.jsx("select",{"data-drawer-chassis-select":"true",disabled:Oe,value:fc(W),onChange:async S=>{const D=S.target.value;if(!(!e||!kt)){be(!0);try{await Re.updateMachineChassisType(e,kt,D),U({type:"ok",text:`Tipo atualizado para ${rm(D)} (mapa 3D e energia sincronizados).`})}catch(oe){U({type:"err",text:oe.message})}finally{be(!1)}}},style:{height:26,padding:"0 8px",borderRadius:5,border:`1px solid ${de.colors.borderStrong}`,background:de.colors.bgSurface,color:de.colors.textPrimary,fontSize:"0.75rem",fontWeight:600,cursor:"pointer"},children:T1.map(S=>r.jsx("option",{value:S.value,children:S.label},S.value))}):r.jsx("span",{children:rm(W)})})]}),r.jsxs(qr,{children:[r.jsx("dt",{children:"Processador"}),r.jsx("dd",{children:pe(W.cpu_model||W.processor||"Não informado")})]}),r.jsxs(qr,{children:[r.jsx("dt",{children:"Memória e disco"}),r.jsxs("dd",{className:"mono",children:[M1(W)||8," GB ·"," ",W.disk_total_gb||0," GB ",W.disk_type||"N/D"]})]}),r.jsxs(qr,{children:[r.jsx("dt",{children:"Sistema"}),r.jsx("dd",{children:pe(W.os_version||"Windows")})]})]}),me&&(()=>{var Ye,nt,Ue,ut;const S=me.live_estimate||{},D=me.installed_projection||{},oe=me.period_summary||{},Ce=me.hardware_profile||{},He=(p==null?void 0:p.role)==="ADMIN_N2",Le=Ce.power_plan==="HIGH_PERFORMANCE"?"Alto Desempenho":Ce.power_plan==="POWER_SAVER"?"Economia":Ce.power_plan==="BALANCED"?"Equilibrado":"Padrão";async function le(xt=!1){if(!(!e||!kt)){he(!0);try{const ht=await Re.updateMachineEnergyCalibration(e,kt,xt?{custom_idle_watts:null,custom_active_watts:null}:{custom_idle_watts:w.idle!==""?Number(w.idle):null,custom_active_watts:w.active!==""?Number(w.active):null});ht!=null&&ht.detail&&N(ht.detail),Q(!1),U({type:"ok",text:xt?"Calibração manual removida — cálculo automático por hardware restaurado.":"Potência (W) calibrada com sucesso para esta estação."})}catch(ht){U({type:"err",text:ht.message})}finally{he(!1)}}}return r.jsxs(fm,{"data-machine-energy-card":"true",style:{marginTop:10},children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[r.jsx(ko,{size:13}),r.jsx("span",{children:"Consumo de energia"})]}),r.jsx("span",{className:"ps-pill",style:{background:S.total_watts>0?"rgba(45,106,79,0.12)":"rgba(100,116,139,0.12)",color:S.total_watts>0?"#166534":"#475569",fontFamily:"monospace"},children:S.total_watts>0?`${Math.round(S.total_watts)} W agora`:"0 W (offline)"})]}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, minmax(0, 1fr))",gap:6},children:[r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Real (30d)"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem"},children:["R$ ",Number(oe.cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(oe.kwh||0).toFixed(2).replace(".",",")," kWh"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Projeção/mês"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:"#166534"},children:["R$ ",Number(D.cost_per_month_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:["R$ ",Number(D.cost_per_day_brl||0).toFixed(2).replace(".",","),"/dia"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Fora exped."}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:oe.after_hours_cost_brl>0?"#B45309":"#334155"},children:["R$ ",Number(oe.after_hours_cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(oe.after_hours_hours||0).toFixed(1).replace(".",","),"h"]})]})]}),r.jsxs("div",{className:"ps-counts",children:["CPU ",Math.round(((Ye=S.breakdown)==null?void 0:Ye.cpu_watts)||0),"W · Plataforma"," ",Math.round((((nt=S.breakdown)==null?void 0:nt.platform_watts)||0)+(((Ue=S.breakdown)==null?void 0:Ue.psu_loss_watts)||0)),"W · Monitor"," ",Math.round(((ut=S.breakdown)==null?void 0:ut.monitors_watts)||0),"W · Plano: ",r.jsx("strong",{children:Le})]}),Array.isArray(S.warnings)&&S.warnings.length>0&&r.jsx("div",{className:"ps-event",children:S.warnings[0]}),C&&He?r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6,background:"#fff",padding:8,borderRadius:6,border:"1px solid rgba(30,36,32,0.1)"},children:[r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6},children:[r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Ocioso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 45",value:w.idle,onChange:xt=>B(ht=>({...ht,idle:xt.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]}),r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Em uso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 85",value:w.active,onChange:xt=>B(ht=>({...ht,active:xt.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]})]}),r.jsxs("div",{style:{display:"flex",gap:6,justifyContent:"flex-end"},children:[r.jsx("button",{type:"button",className:"ps-link",disabled:je,onClick:()=>le(!0),children:"Restaurar auto"}),r.jsx("button",{type:"button",className:"ps-link",disabled:je,onClick:()=>Q(!1),children:"Cancelar"}),r.jsx("button",{type:"button",className:"ps-link",disabled:je,style:{background:"#2D6A4F",color:"#fff",borderColor:"#2D6A4F"},onClick:()=>le(!1),children:je?"Salvando...":"Salvar"})]})]}):r.jsxs("div",{className:"ps-foot",children:[r.jsxs("span",{children:[me.city_name||"Ipojuca - PE"," · R$ ",Number(me.effective_tariff_brl||1.125).toFixed(3).replace(".",","),"/kWh"]}),He&&r.jsx("button",{type:"button",className:"ps-link",onClick:()=>Q(!0),children:"Calibrar (W)"})]})]})})()]})]}),!at&&Je==="ACTIONS"&&(()=>{var cn,Bn,dt,Ao,io,ao;const S=d.filter(mt=>mt.code!=="WAKE_ON_LAN"),D=om.map(mt=>({...mt,items:S.filter(en=>ia(en).group===mt.id)})).filter(mt=>mt.items.length>0&&(jt==="ALL"||jt===mt.id)),oe=((cn=ye==null?void 0:ye.sync)==null?void 0:cn.status)||"NONE",Ce=oe==="APPLIED"?{label:"Aplicado",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:oe==="PENDING"?{label:"Aguardando agente",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:oe==="ERROR"?{label:"Erro ao aplicar",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:{label:"Sem bloqueios",bg:"rgba(107,114,128,0.12)",color:"#4B5563"},He=((Bn=ye==null?void 0:ye.blocked_domains)==null?void 0:Bn.length)||0,Le=((dt=ye==null?void 0:ye.blocked_apps)==null?void 0:dt.length)||0,le=((Ao=ye==null?void 0:ye.allowed_domains)==null?void 0:Ao.length)||0,Ye=(p==null?void 0:p.role)==="ADMIN_N2"&&!!O,nt=(p==null?void 0:p.role)==="ADMIN_N2"||(p==null?void 0:p.role)==="TECH_N1",Ue=(J==null?void 0:J.active_session)||null,ut=!!(J!=null&&J.can_connect),xt=!!(J!=null&&J.config_enabled),ht=Ue?{label:"Sessão ativa",bg:"rgba(37,99,235,0.12)",color:"#1D4ED8"}:xt?J!=null&&J.last_error?{label:"Atenção",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:ut?{label:"Pronto · 1 clique",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:{label:"Configurando",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:{label:"Desativado",bg:"rgba(107,114,128,0.12)",color:"#4B5563"};return r.jsxs(r.Fragment,{children:[!J&&Me&&r.jsxs(hm,{$active:!1,"data-machine-remote-card":"error",children:[r.jsxs("div",{className:"ra-top",children:[r.jsxs("span",{className:"ra-title",children:[r.jsx(sa,{size:13}),r.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),r.jsx("span",{className:"ra-pill",style:{background:"rgba(200,30,30,0.12)",color:"#B91C1C"},children:"Indisponível"})]}),r.jsx("div",{className:"ra-error",children:Me}),r.jsx("div",{className:"ra-actions",children:r.jsx("button",{type:"button",className:"ra-sec-btn",onClick:()=>Ln(),children:"Tentar novamente"})})]}),J&&r.jsxs(hm,{$active:!!Ue,"data-machine-remote-card":"true",children:[r.jsxs("div",{className:"ra-top",children:[r.jsxs("span",{className:"ra-title",children:[r.jsx(sa,{size:13}),r.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),r.jsx("span",{className:"ra-pill","data-machine-remote-state":Ue?"ACTIVE":xt?ut?"READY":J.last_error?"ERROR":"PENDING":"DISABLED",style:{background:ht.bg,color:ht.color},children:ht.label})]}),r.jsx("div",{className:"ra-meta",children:ut?r.jsxs(r.Fragment,{children:[r.jsxs("span",{children:["ID:"," ",r.jsx("span",{className:"ra-id",children:Kl(J.rustdesk_id)}),J.rustdesk_version?` · v${J.rustdesk_version}`:""]}),r.jsx("span",{children:"Cofre AES-256-GCM"})]}):xt?r.jsx("span",{children:"Aguardando agente v2.9.0+ concluir provisionamento desassistido na estação."}):r.jsx("span",{children:"Servidor RustDesk Self-Hosted ainda não está ativado nas Configurações."})}),J.last_error&&r.jsx("div",{className:"ra-error",children:pe(J.last_error)}),Ue&&r.jsxs("div",{style:{fontSize:"0.7rem",color:"#1D4ED8",fontWeight:600},children:["Em suporte por"," ",r.jsx("strong",{children:pe(Ue.user_name||"TI")}),Ue.reason?` · ${pe(Ue.reason)}`:""]}),r.jsx("div",{className:"ra-actions",children:nt?r.jsxs(r.Fragment,{children:[ut?r.jsxs("button",{type:"button",className:"ra-connect-btn","data-drawer-remote-connect":"true",onClick:()=>ue({open:!0,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),children:[r.jsx(sa,{size:13}),r.jsx("span",{children:"Acesso Remoto"})]}):X&&r.jsx("button",{type:"button",className:"ps-link",style:{border:"1px solid rgba(30,36,32,0.14)",background:"#fff",color:de.colors.brandPrimary,borderRadius:6,padding:"4px 9px",fontSize:"0.7rem",fontWeight:700,cursor:"pointer"},onClick:()=>X(),children:"Configurar Acesso Remoto"}),Ue&&r.jsxs("button",{type:"button",className:"ra-end-btn","data-drawer-remote-end":"true",disabled:Y.ending,onClick:()=>Zr(Ue.session_uuid),children:[r.jsx(ko,{size:12}),r.jsx("span",{children:Y.ending?"Encerrando...":"Encerrar sessão"})]})]}):r.jsx("span",{style:{fontSize:"0.69rem",color:de.colors.textMuted},children:"Somente Suporte N1 / Admin N2 pode iniciar sessões remotas."})})]}),ye&&r.jsxs(fm,{"data-machine-policy-card":"true",children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[He+Le>0?r.jsx(a1,{size:13}):r.jsx(vc,{size:13}),r.jsx("span",{children:"Bloqueios nesta estação"})]}),r.jsx("span",{className:"ps-pill","data-machine-policy-sync":oe,style:{background:Ce.bg,color:Ce.color},children:Ce.label})]}),r.jsx("div",{className:"ps-counts",children:He+Le>0?r.jsxs(r.Fragment,{children:[r.jsx("strong",{children:He})," ",He===1?"site bloqueado":"sites bloqueados"," ·"," ",r.jsx("strong",{children:Le})," ",Le===1?"programa bloqueado":"programas bloqueados",le>0?` · ${le} exceção(ões)`:""]}):"Nenhuma restrição ativa para esta estação."}),oe==="ERROR"&&((io=ye.sync)==null?void 0:io.last_error)&&r.jsx("div",{className:"ps-error",children:pe(ye.sync.last_error)}),((ao=ye.sync)==null?void 0:ao.last_blocked_event)&&r.jsxs("div",{className:"ps-event",children:["Último bloqueio: ",pe(ye.sync.last_blocked_event)]}),r.jsxs("div",{className:"ps-foot",children:[r.jsx("span",{children:(ye.matched_policies||[]).length>0?`Regras: ${ye.matched_policies.map(mt=>pe(mt.name)).slice(0,2).join(", ")}${ye.matched_policies.length>2?"…":""}`:"Herança: Global → Unidade → Setor → Estação"}),Ye&&r.jsx("button",{type:"button",className:"ps-link","data-drawer-manage-policies":"true",onClick:()=>O(W),children:"Gerenciar bloqueios"})]})]}),r.jsxs(ab,{children:[r.jsx("span",{children:"Catálogo homologado"}),r.jsx("span",{className:"lead-meta",children:"HMAC-SHA256"})]}),r.jsxs(lb,{role:"group","aria-label":"Filtrar ações por categoria",children:[r.jsxs(mm,{type:"button",$active:jt==="ALL",onClick:()=>wn("ALL"),children:["Todas (",S.length,")"]}),om.map(mt=>r.jsx(mm,{type:"button",$active:jt===mt.id,onClick:()=>wn(mt.id),children:mt.id==="SYSTEM"?"Sistema":mt.label},mt.id))]}),D.map(mt=>r.jsxs(cb,{children:[r.jsxs(ub,{children:[r.jsx("span",{children:mt.label}),r.jsx("span",{className:"grp-count",children:mt.items.length})]}),r.jsx(db,{children:mt.items.map(en=>{const Hn=en.permittedForCurrentUser,To=P===en.code,Fr=ia(en),Ts=Fr.Icon,lo=en.riskLevel==="MEDIUM"||en.riskLevel==="HIGH";return r.jsxs(pb,{type:"button",$risk:en.riskLevel,disabled:!Hn||To,onClick:()=>Xn(en),title:pe(en.description),children:[r.jsx("span",{className:"act-ico",children:r.jsx(Ts,{size:15})}),r.jsxs("span",{className:"act-copy",children:[r.jsx("span",{className:"act-title",children:Fr.label}),r.jsx("span",{className:"act-sub",children:Fr.subtitle})]}),r.jsx("span",{className:"act-trail",children:Hn?To?r.jsxs("span",{className:"act-busy",children:[r.jsx("i",{}),"Enviando"]}):r.jsxs(r.Fragment,{children:[lo&&r.jsx("span",{className:"act-risk-pill",children:ry[en.riskLevel]||en.riskLevel}),r.jsx("span",{className:"act-chev",children:r.jsx(Kd,{size:14})})]}):r.jsx("span",{className:"act-locked",children:"Restrito"})})]},en.code)})})]},mt.id))]})})(),!at&&Je==="CHAT"&&R&&r.jsx(hb,{children:l.length===0?r.jsxs(aa,{children:[r.jsx("strong",{children:"Nenhuma mensagem nesta estação"}),"Envie uma mensagem abaixo para abrir o chat diretamente na tela do usuário logado."]}):l.slice(-40).map(S=>{const D=S.direction==="SERVER_TO_CLIENT",oe=S.created_at?new Date(S.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"";return r.jsx(mb,{$fromTi:D,children:r.jsxs(gb,{$fromTi:D,children:[r.jsxs("div",{className:"cb-head",children:[r.jsx("span",{className:"cb-sender",children:pe(S.sender)}),oe&&r.jsx("span",{className:"cb-time",children:oe})]}),r.jsx("div",{children:pe(S.message)}),D&&r.jsx("div",{style:{marginTop:4,display:"inline-flex",alignItems:"center",gap:4,fontSize:"0.64rem",opacity:.82},children:Number(S.delivered_to_agent)?r.jsxs(r.Fragment,{children:[r.jsx(u1,{size:11}),r.jsx("span",{children:"Entregue no PC"})]}):r.jsxs(r.Fragment,{children:[r.jsx(ns,{size:10}),r.jsx("span",{children:"Na fila do agente"})]})})]})},S.id)})}),!at&&Je==="SOFTWARE"&&(()=>{const S=Mt.loadedMachineId===W.id?Mt.items:[],D=S.filter(le=>le.install_scope!=="USER").length,oe=S.filter(le=>le.install_scope==="USER").length,Ce=Xt.trim().toLowerCase(),He=S.filter(le=>Nt==="MACHINE"&&le.install_scope==="USER"||Nt==="USER"&&le.install_scope!=="USER"?!1:Ce?`${le.software_name||""} ${le.publisher||""} ${le.version||""}`.toLowerCase().includes(Ce):!0).slice().sort((le,Ye)=>pe(le.software_name||"").localeCompare(pe(Ye.software_name||""),"pt-BR",{numeric:!0,sensitivity:"base"})),Le=(()=>{const le=Mt.updatedAt||W.software_updated_at;if(!le)return null;const Ye=new Date(le);return Number.isNaN(Ye.getTime())?null:Ye.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})})();return r.jsxs("div",{"data-drawer-software-panel":"true",children:[r.jsxs(Y1,{children:[r.jsxs("div",{className:"sw-search",children:[r.jsx(xp,{size:13}),r.jsx("input",{type:"text","data-drawer-software-search":"true","aria-label":"Filtrar programas instalados na estação",placeholder:"Buscar programa, fabricante ou versão...",value:Xt,onChange:le=>Tt(le.target.value)}),Xt&&r.jsx("button",{type:"button",className:"sw-clear","aria-label":"Limpar busca de programas",onClick:()=>Tt(""),children:r.jsx(Kr,{size:12})})]}),r.jsxs("div",{className:"sw-chips-row",children:[r.jsxs("div",{className:"sw-chips",children:[r.jsxs(bd,{type:"button","data-software-scope":"ALL",$active:Nt==="ALL",onClick:()=>Gn("ALL"),children:["Todos (",S.length,")"]}),r.jsxs(bd,{type:"button","data-software-scope":"MACHINE",$active:Nt==="MACHINE",onClick:()=>Gn("MACHINE"),children:["Sistema (",D,")"]}),r.jsxs(bd,{type:"button","data-software-scope":"USER",$active:Nt==="USER",onClick:()=>Gn("USER"),children:["Usuário (",oe,")"]})]}),Le&&r.jsx("span",{className:"sw-meta",children:Le})]})]}),Mt.loading?r.jsx(aa,{children:"Carregando lista de programas instalados..."}):Mt.error?r.jsx(aa,{children:Mt.error}):S.length===0?r.jsx(aa,{children:r.jsx("div",{children:"Esta estação ainda não enviou a lista de softwares instalados (ou está aguardando a atualização automática para o agente v2.15.0)."})}):He.length===0?r.jsx(aa,{children:"Nenhum programa encontrado para o filtro informado."}):r.jsx(Q1,{children:He.map((le,Ye)=>{const nt=Number(le.size_kb)>0?`${(Number(le.size_kb)/1024).toFixed(Number(le.size_kb)>=10240?0:1)} MB`:null,Ue=le.install_date&&/^\d{4}-\d{2}-\d{2}$/.test(le.install_date)?`${le.install_date.slice(8,10)}/${le.install_date.slice(5,7)}/${le.install_date.slice(0,4)}`:le.install_date||null,ut=le.install_scope==="USER";return r.jsxs(X1,{"data-drawer-software-item":"true",children:[r.jsxs("div",{className:"sw-top",children:[r.jsx("span",{className:"sw-name",children:pe(le.software_name)}),le.version&&r.jsxs("span",{className:"sw-ver",title:`Versão ${le.version}`,children:["v",pe(le.version)]})]}),r.jsxs("div",{className:"sw-sub",children:[r.jsx("span",{className:"sw-pub",title:pe(le.publisher||""),children:pe(le.publisher||"Fabricante não informado")}),r.jsxs("span",{className:"sw-tags",children:[nt&&r.jsx("span",{children:nt}),Ue&&r.jsx("span",{children:Ue}),r.jsx("span",{className:`sw-scope-pill ${ut?"user":"machine"}`,children:ut?"Usuário":"Sistema"})]})]})]},le.id||`${le.software_name}-${le.version}-${Ye}`)})})]})})()]}),!at&&(Je==="DIAG"||Je==="SOFTWARE")&&!is&&!!K&&r.jsx(vd,{children:r.jsxs(rb,{type:"button",onClick:ji,disabled:ze,children:[r.jsx(bc,{size:14}),r.jsx("span",{children:ze?"Sincronizando com o agente...":Je==="SOFTWARE"?"Sincronizar lista de programas":"Atualizar telemetria agora"})]})}),!at&&Je==="ACTIONS"&&(()=>{const S=os[0]||null,D=pt||(S?{taskId:S.task_id,taskCode:S.task_code,title:ia({code:S.task_code,title:S.task_code}).label,status:S.status||"COMPLETED",summary:pe(S.output_summary||"Execução registrada no histórico."),timestamp:new Date(S.completed_at||S.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),taskRef:d.find(He=>He.code===S.task_code)||null}:null),oe=D?xm(D.status):null,Ce=D&&(D.status==="RUNNING"||D.status==="DISPATCHED"||D.status==="PENDING");return r.jsx(vd,{children:r.jsxs(fb,{$tone:oe?oe.color:de.colors.textMuted,$pulsing:!!Ce,children:[r.jsxs("div",{className:"le-left",children:[r.jsx("span",{className:"le-dot"}),r.jsxs("div",{className:"le-text",children:[r.jsx("span",{className:"le-title",children:D?`Última ação: ${D.title}`:"Pronto para executar ações"}),r.jsx("span",{className:"le-meta",children:D?`${oe.label} · ${D.timestamp}`:"Clique em uma ação acima para enviar ao agente"})]})]}),D&&r.jsx("button",{type:"button",className:"le-btn",onClick:()=>Ge(D),children:"Ver retorno"})]})})})(),!at&&Je==="CHAT"&&R&&r.jsx(vd,{children:$n?r.jsx("div",{style:{fontSize:"0.74rem",color:de.colors.textSecondary},children:"Modo somente leitura: apenas Suporte N1 ou Admin N2 pode enviar mensagens."}):r.jsxs(xb,{onSubmit:ss,children:[r.jsx("input",{type:"text","aria-label":"Mensagem para o operador do computador",placeholder:"Escrever mensagem para a estação...",value:It,onChange:S=>St(S.target.value)}),r.jsxs("button",{type:"submit",disabled:At||!It.trim(),children:[r.jsx(t1,{size:13}),r.jsx("span",{children:"Enviar"})]})]})})]}),(et==null?void 0:et.open)&&r.jsx(la,{onClick:()=>q(null),children:r.jsxs(ca,{onClick:S=>S.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Instalar impressora homologada",children:[r.jsxs(ua,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(da,{$tone:"brand",children:r.jsx(es,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Instalar impressora homologada"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:pe(W.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:W.ip_address})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(wo,{type:"button",onClick:()=>q(null),"aria-label":"Fechar",children:r.jsx(Kr,{size:15})})})]}),et.loading&&r.jsxs(gm,{$tone:"warning",children:[r.jsx("span",{className:"on-ico",children:r.jsx(ns,{size:15})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:"Buscando impressoras na sub-rede"}),r.jsx("span",{className:"on-msg",children:"Consultando o catálogo homologado e a descoberta de rede da estação..."})]})]}),et.error&&r.jsx(Qo,{$tone:"danger",children:et.error}),!et.loading&&et.printers.length>0&&r.jsx(wb,{children:et.printers.map(S=>{const D=S.id===et.selectedId;return r.jsxs(Sb,{$selected:D,$source:S.source,children:[r.jsx("input",{type:"radio",name:"approved_printer",checked:D,onChange:()=>q(oe=>oe&&{...oe,selectedId:S.id})}),r.jsxs("span",{className:"pr-left",children:[r.jsx("span",{className:"pr-ico",children:r.jsx(es,{size:15})}),r.jsxs("span",{className:"pr-info",children:[r.jsxs("span",{className:"pr-name",children:[r.jsx("span",{children:S.name}),r.jsx("span",{className:"pr-tag",children:S.source==="NETWORK"?"Rede":S.source==="INSTALLED"?"Instalada":"Homologada"})]}),r.jsxs("span",{className:"pr-ip",children:[S.ip_address,S.model?` · ${S.model}`:""]})]})]}),r.jsx("span",{className:"pr-check",children:D&&r.jsx(ir,{size:11,strokeWidth:2.4})})]},S.id)})}),r.jsxs(si,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:de.colors.textMuted},children:"Risco Alto · Admin N2"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(kn,{type:"button",onClick:()=>q(null),children:"Cancelar"}),r.jsx(kn,{type:"button",$variant:"primary",disabled:!et.selectedId,onClick:Io,children:"Instalar impressora"})]})]})]})}),Ve.open&&(()=>{var He;const S=((He=Ve.task)==null?void 0:He.code)==="SHUTDOWN_WORKSTATION",D=fc(W)==="SERVER",oe=W.health_status!=="OFFLINE"&&!!W.logged_user&&Number(W.idle_seconds??999)<180,Ce=()=>ot({open:!1,task:null,reason:"",delaySeconds:60,hostVerify:"",error:""});return r.jsx(la,{onClick:Ce,children:r.jsxs(ca,{onClick:Le=>Le.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":S?"Confirmar desligamento da estação":"Confirmar reinicialização da estação","data-power-confirm-modal":"true",children:[r.jsxs(ua,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(da,{$tone:"danger",children:r.jsx(ko,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:S?"Desligar estação de trabalho":"Reiniciar estação de trabalho"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Ação de alto impacto · Admin N2"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Auditada"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(wo,{type:"button",onClick:Ce,"aria-label":"Fechar",children:r.jsx(Kr,{size:15})})})]}),r.jsxs(jd,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:pe(W.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:W.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Aviso na tela"}),r.jsx("span",{className:"ts-v",children:S?`${Ve.delaySeconds} segundos`:"30 segundos"})]})]}),oe&&r.jsxs(Qo,{$tone:"warning","data-power-active-user-alert":"true",children:[r.jsx("strong",{children:"Atenção — estação em uso agora:"})," o usuário"," ",r.jsx("span",{className:"mono",children:W.logged_user})," está trabalhando neste momento. Salve qualquer atendimento antes de continuar."]}),D&&S&&r.jsxs(Qo,{$tone:"warning",style:{borderColor:"#C81E1E",color:"#991B1B",background:"rgba(200,30,30,0.08)"},children:[r.jsx("strong",{children:"Proteção de Servidor ativa:"})," esta máquina está classificada como"," ",r.jsx("strong",{children:"Servidor"}),". Confirme digitando o hostname abaixo antes de desligar."]}),S?r.jsxs("div",{style:{display:"grid",gap:10},children:[r.jsxs("label",{style:{display:"grid",gap:4,fontSize:"0.75rem",fontWeight:600,color:de.colors.textSecondary},children:["Contagem regressiva na tela do Windows",r.jsxs("select",{"data-power-delay-select":"true",value:Ve.delaySeconds,onChange:Le=>ot(le=>({...le,delaySeconds:Number(Le.target.value),error:""})),style:{height:34,padding:"0 10px",borderRadius:6,border:`1px solid ${de.colors.borderStrong}`,fontSize:"0.8rem"},children:[r.jsx("option",{value:30,children:"30 segundos"}),r.jsx("option",{value:60,children:"60 segundos (recomendado)"}),r.jsx("option",{value:120,children:"120 segundos (2 minutos)"})]})]}),r.jsxs("label",{style:{display:"grid",gap:4,fontSize:"0.75rem",fontWeight:600,color:de.colors.textSecondary},children:["Motivo do desligamento (obrigatório para auditoria)",r.jsx("input",{type:"text","data-power-reason-input":"true",placeholder:"Ex.: Manutenção preventiva, fim do expediente...",value:Ve.reason,onChange:Le=>ot(le=>({...le,reason:Le.target.value,error:""})),style:{height:34,padding:"0 10px",borderRadius:6,border:`1px solid ${de.colors.borderStrong}`,fontSize:"0.8rem"}})]}),D&&r.jsxs("label",{style:{display:"grid",gap:4,fontSize:"0.75rem",fontWeight:600,color:"#991B1B"},children:['Confirme digitando "',W.hostname,'"',r.jsx("input",{type:"text","data-power-server-confirm":"true",placeholder:W.hostname,value:Ve.hostVerify,onChange:Le=>ot(le=>({...le,hostVerify:Le.target.value,error:""})),style:{height:34,padding:"0 10px",borderRadius:6,border:"1px solid rgba(200,30,30,0.45)",fontSize:"0.8rem"}})]}),Ve.error&&r.jsx("div",{style:{fontSize:"0.75rem",fontWeight:600,color:"#C81E1E"},children:Ve.error})]}):r.jsx(Qo,{$tone:"warning",children:"O Windows exibirá um aviso de 30 segundos para que o operador salve os documentos abertos antes da reinicialização. A ordem será registrada na auditoria."}),r.jsxs(si,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:de.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(kn,{type:"button",onClick:Ce,children:"Cancelar"}),r.jsxs(kn,{type:"button",$variant:"danger","data-power-confirm-btn":"true",onClick:Ni,children:[r.jsx(ko,{size:13}),r.jsx("span",{children:S?"Confirmar desligamento":"Confirmar reinício"})]})]})]})]})})})(),Te&&(()=>{const D=ia({code:Te.taskCode,title:Te.title}).Icon,oe=xm(Te.status),Ce=jb(Te.summary),He=Te.status==="RUNNING"||Te.status==="DISPATCHED"||Te.status==="PENDING",Le=Te.status==="FAILED"||Te.status==="EXPIRED",le=Le?"error":He?"active":"done",Ye=Le?"error":He?"pending":"done";return r.jsx(la,{onClick:Kn,children:r.jsxs(ca,{onClick:nt=>nt.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":`Execução da ação ${Te.title}`,children:[r.jsxs(ua,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(da,{$tone:oe.tone==="danger"?"danger":oe.tone==="warning"?"warning":"brand",children:r.jsx(D,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:Te.title}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:pe(W.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:W.ip_address}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:Te.timestamp})]})]})]}),r.jsxs("div",{className:"mh-right",children:[r.jsxs(cm,{$color:oe.color,$bgColor:oe.bg,children:[r.jsx("span",{className:"dot"}),oe.label]}),r.jsx(wo,{type:"button",onClick:Kn,"aria-label":"Fechar",children:r.jsx(Kr,{size:15})})]})]}),r.jsxs(yb,{"aria-label":"Etapas da execução remota",children:[r.jsxs(Sd,{$state:"done",children:[r.jsx("span",{className:"st-mark",children:r.jsx(ir,{size:10,strokeWidth:2.5})}),r.jsx("span",{className:"st-lbl",children:"Assinada (HMAC)"})]}),r.jsxs(Sd,{$state:le,children:[r.jsx("span",{className:"st-mark",children:le==="done"?r.jsx(ir,{size:10,strokeWidth:2.5}):le==="error"?"!":"2"}),r.jsx("span",{className:"st-lbl",children:le==="active"?"Na fila do agente":"Enviada ao agente"})]}),r.jsxs(Sd,{$state:Ye,children:[r.jsx("span",{className:"st-mark",children:Ye==="done"?r.jsx(ir,{size:10,strokeWidth:2.5}):Ye==="error"?"!":"3"}),r.jsx("span",{className:"st-lbl",children:Ye==="error"?"Falha / TTL":"Retorno recebido"})]})]}),Ce.structured?r.jsx(bb,{children:Ce.items.map((nt,Ue)=>r.jsxs(vb,{children:[r.jsx("dt",{children:nt.label}),r.jsx("dd",{children:nt.value})]},Ue))}):r.jsxs(gm,{$tone:oe.tone==="danger"?"danger":oe.tone==="warning"?"warning":"brand",children:[r.jsx("span",{className:"on-ico",children:Le?r.jsx(ts,{size:16}):He?r.jsx(ns,{size:16}):r.jsx(ir,{size:16})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:oe.lead}),r.jsx("span",{className:"on-msg",children:Ce.message})]})]}),r.jsxs(si,{children:[r.jsx("div",{className:"mf-left",children:r.jsxs(kn,{type:"button",$variant:"ghost",$copied:zt==="report",onClick:()=>On("report",Ce.message),title:"Copiar saída completa da tarefa",children:[zt==="report"?r.jsx(ir,{size:13}):r.jsx(pi,{size:13}),r.jsx("span",{children:zt==="report"?"Copiado":"Copiar resultado"})]})}),r.jsxs("div",{className:"mf-right",children:[Te.taskRef&&!He&&r.jsxs(kn,{type:"button",onClick:()=>Fn(Te.taskRef,Te.paramsRef||{}),children:[r.jsx(bc,{size:13}),r.jsx("span",{children:"Executar novamente"})]}),r.jsx(kn,{type:"button",$variant:"primary",onClick:Kn,children:"Fechar"})]})]})]})})})(),Tr&&r.jsx(la,{onClick:()=>qn(!1),children:r.jsxs(ca,{onClick:S=>S.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar remoção de equipamento",children:[r.jsxs(ua,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(da,{$tone:"warning",children:r.jsx(yc,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Remover estação do painel"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Remoção reversível"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Movida para Inventário → Revogados"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(wo,{type:"button",onClick:()=>qn(!1),"aria-label":"Fechar",children:r.jsx(Kr,{size:15})})})]}),r.jsxs(jd,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:pe(W.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:W.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Setor"}),r.jsx("span",{className:"ts-v",children:pe(W.sector_name||"N/D")})]})]}),r.jsxs(Qo,{$tone:"warning",children:["Esta estação sairá do Mapa 3D e do Painel Rede, mas permanecerá salva em"," ",r.jsx("strong",{children:"Inventário → Computadores → Revogados"}),". Um Admin N2 poderá reativá-la a qualquer momento ou excluí-la definitivamente."]}),r.jsxs(si,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:de.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(kn,{type:"button",onClick:()=>qn(!1),children:"Cancelar"}),r.jsx(kn,{type:"button",$variant:"danger","data-drawer-confirm-remove":"true",onClick:async()=>{qn(!1),ge&&await ge(W.id)},children:"Mover para Revogados"})]})]})]})}),Y.open&&r.jsx(la,{onClick:()=>!Y.busy&&!Y.ending&&ue(S=>({...S,open:!1})),children:r.jsxs(ca,{onClick:S=>S.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Acesso remoto desassistido","data-remote-session-modal":"true",children:[r.jsxs(ua,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(da,{$tone:"brand",children:r.jsx(sa,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:Y.step==="ACTIVE"?"Sessão remota iniciada (Auditada)":"Iniciar acesso remoto (1 clique)"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:pe(W.hostname)}),r.jsx("span",{children:"·"}),r.jsxs("span",{className:"m-mono",children:["ID ",Kl(((as=Y.connection)==null?void 0:as.rustdesk_id)||(J==null?void 0:J.rustdesk_id))]})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(wo,{type:"button",onClick:()=>ue(S=>({...S,open:!1})),"aria-label":"Fechar",children:r.jsx(Kr,{size:15})})})]}),Y.error&&r.jsx(Qo,{$tone:"danger",children:Y.error}),Y.step==="CONFIRM"?(()=>{const S=ym(J),D=Y.reason.trim().length,oe=Math.max(0,5-D),Ce=!S||D>=5,He=!!(Y.error&&S&&D<5);return r.jsxs("form",{noValidate:!0,onSubmit:Yn,style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsxs(jd,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:pe(W.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"RustDesk ID"}),r.jsx("span",{className:"ts-v",children:Kl(J==null?void 0:J.rustdesk_id)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Servidor"}),r.jsx("span",{className:"ts-v",children:(J==null?void 0:J.server_host)||"Self-Hosted"})]})]}),r.jsxs(ob,{$ok:Ce,$invalid:He,children:[r.jsxs("div",{className:"rf-head",children:[r.jsx("label",{htmlFor:"remote-session-reason",children:S?"Motivo ou nº do chamado * (obrigatório)":"Motivo ou nº do chamado (opcional — registrado na auditoria)"}),S&&r.jsx("span",{className:"rf-status","data-remote-reason-status":"true",children:Ce?"✓ Pronto para conectar":`Faltam ${oe} caractere${oe===1?"":"s"}`})]}),r.jsx("input",{ref:Pr,id:"remote-session-reason",type:"text",maxLength:255,"aria-required":S,"aria-invalid":He,placeholder:"Ex.: Chamado #4412 — Configuração de impressora na recepção",value:Y.reason,onChange:Le=>ue(le=>({...le,reason:Le.target.value,error:""}))}),r.jsxs("div",{className:"rf-chips",role:"group","aria-label":"Atalhos rápidos de motivo",children:[r.jsx("span",{className:"rf-chips-label",children:"Atalhos:"}),kb.map(Le=>r.jsx("button",{type:"button",className:"rf-chip","data-remote-reason-chip":Le,"data-active":Y.reason.trim()===Le?"true":"false",onClick:()=>{var le;ue(Ye=>({...Ye,reason:Le,error:""}));try{(le=Pr.current)==null||le.focus()}catch{}},children:Le},Le))]})]}),r.jsx(Qo,{$tone:"brand",children:"Conexão direta sem pedir código ao usuário. Por transparência LGPD, um aviso discreto será exibido na bandeja da estação informando o suporte da TI."}),r.jsxs(si,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:de.colors.textMuted},children:"Cofre AES-256-GCM · Rotação automática pós-sessão"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(kn,{type:"button",disabled:Y.busy,onClick:()=>ue(Le=>({...Le,open:!1})),children:"Cancelar"}),r.jsx(kn,{type:"submit",$variant:"primary",disabled:Y.busy,"data-remote-confirm-connect":"true",children:Y.busy?"Abrindo sessão...":"Conectar agora"})]})]})]})})():r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsx(Qo,{$tone:"ok",children:"Sessão auditada registrada e aviso LGPD enviado à estação. Clique abaixo para abrir o RustDesk diretamente (ou copie a senha individual se abrir manualmente)."}),r.jsxs(ib,{children:[r.jsxs("a",{className:"ra-launch-primary",href:((Pe=Y.connection)==null?void 0:Pe.launch_uri)||"#","data-remote-launch-uri":((Rn=Y.connection)==null?void 0:Rn.launch_uri)||"",children:[r.jsx(sa,{size:14}),r.jsx("span",{children:"Abrir 1 clique (pulso-remote://)"})]}),r.jsx("a",{className:"ra-launch-secondary",href:((yr=Y.connection)==null?void 0:yr.fallback_uri)||"#",children:r.jsx("span",{children:"Abrir rustdesk://"})})]}),r.jsxs(sb,{children:[r.jsxs("div",{className:"rc-row",children:[r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"ID da estação"}),r.jsx("div",{className:"rc-v",children:Kl((gn=Y.connection)==null?void 0:gn.rustdesk_id)})]}),r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"Servidor institucional"}),r.jsx("div",{className:"rc-v",children:((ln=Y.connection)==null?void 0:ln.server_host)||"—"})]})]}),r.jsxs("div",{className:"rc-row",style:{paddingTop:8,borderTop:"1px solid rgba(30,36,32,0.08)"},children:[r.jsxs("div",{children:[r.jsxs("div",{className:"rc-k",children:[r.jsx(i1,{size:11,style:{verticalAlign:"-1px",marginRight:4}}),"Senha individual da estação (uso único — rotaciona ao encerrar)"]}),r.jsx("div",{className:"rc-v","data-remote-session-password":"true",children:Y.showPassword?((ft=Y.connection)==null?void 0:ft.session_password)||"—":"••••••••••••••••••••"})]}),r.jsxs("div",{className:"rc-btns",children:[r.jsxs(kn,{type:"button",onClick:()=>ue(S=>({...S,showPassword:!S.showPassword})),children:[Y.showPassword?r.jsx($g,{size:13}):r.jsx(Cg,{size:13}),r.jsx("span",{children:Y.showPassword?"Ocultar":"Mostrar"})]}),r.jsxs(kn,{type:"button",$copied:Y.copiedPass,onClick:()=>{var S,D;(S=Y.connection)!=null&&S.session_password&&((D=navigator.clipboard)==null||D.writeText(Y.connection.session_password).catch(()=>{}),ue(oe=>({...oe,copiedPass:!0})),setTimeout(()=>ue(oe=>({...oe,copiedPass:!1})),1800))},children:[Y.copiedPass?r.jsx(ir,{size:13}):r.jsx(pi,{size:13}),r.jsx("span",{children:Y.copiedPass?"Copiada":"Copiar senha"})]})]})]})]}),r.jsxs(si,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:de.colors.textMuted},children:"Encerre ao finalizar para rotacionar a senha."})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(kn,{type:"button",disabled:Y.ending,onClick:()=>ue(S=>({...S,open:!1})),children:"Manter aberta"}),r.jsxs(kn,{type:"button",$variant:"danger",disabled:Y.ending,"data-remote-end-session":"true",onClick:()=>{var S;return Zr((S=Y.session)==null?void 0:S.session_uuid)},children:[r.jsx(ko,{size:13}),r.jsx("span",{children:Y.ending?"Encerrando...":"Encerrar e rotacionar"})]})]})]})]})]})})]})}const bm={PRINTER:{label:"Impressora",short:"Impressora",color:"#2D6A4F"},SWITCH:{label:"Switch",short:"Switch",color:"#1D4ED8"},ROUTER:{label:"Roteador",short:"Roteador",color:"#0F766E"},ACCESS_POINT:{label:"Access Point",short:"Wi-Fi AP",color:"#6D28D9"},UPS:{label:"Nobreak (UPS)",short:"Nobreak",color:"#B45309"},OTHER:{label:"Ativo de Rede",short:"Outro",color:"#475569"}},vm={ONLINE:{label:"Online",bg:"rgba(31, 122, 84, 0.12)",fg:"#166534",dot:"#1F7A54"},WARNING:{label:"Atenção",bg:"rgba(217, 119, 6, 0.14)",fg:"#92400E",dot:"#D97706"},CRITICAL:{label:"Crítico",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},OFFLINE:{label:"Offline",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},UNKNOWN:{label:"Aguardando",bg:"rgba(100, 116, 139, 0.12)",fg:"#475569",dot:"#64748B"}},wm={black:"#1F2937",cyan:"#0284C7",magenta:"#BE185D",yellow:"#CA8A04",drum:"#64748B"};function Eb(e,o=15){switch(e){case"PRINTER":return r.jsx(es,{size:o});case"SWITCH":return r.jsx(yp,{size:o});case"ROUTER":case"ACCESS_POINT":return r.jsx(Rg,{size:o});case"UPS":return r.jsx(ko,{size:o});default:return r.jsx(mi,{size:o})}}function Cb(e){if(e==null||Number.isNaN(Number(e)))return"—";const o=Math.max(0,Math.floor(Number(e))),i=Math.floor(o/86400),l=Math.floor(o%86400/3600),d=Math.floor(o%3600/60);return i>0?`${i}d ${l}h`:l>0?`${l}h ${d}m`:`${d}m`}const $b=k.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(15, 23, 42, 0.28);
  display: flex;
  justify-content: flex-end;
  pointer-events: auto;
`,Rb=k.aside`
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
`,Ib=k.div`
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
`,Ab=k.button`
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
`,Tb=k.div`
  flex: 1;
  overflow-y: auto;
  padding: 16px 20px 26px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Sm=k.span`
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
`,Pb=k.button`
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
`,Mb=k.div`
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
`,So=k.section`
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
`,jm=k.div`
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
`,zb=k.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(76px, 1fr));
  gap: 6px;
`,Lb=k.div`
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
`,Ob=k.div`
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
`,Fb=k.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,jo=k.button`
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
`,Yl=k.div`
  flex-shrink: 0;
  padding: 9px 11px;
  border-radius: 6px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:e})=>e==="ok"?"rgba(31, 122, 84, 0.1)":e==="danger"?"rgba(200, 30, 30, 0.09)":"rgba(217, 119, 6, 0.11)"};
  color: ${({$tone:e})=>e==="ok"?"#166534":e==="danger"?"#991B1B":"#92400E"};
  border: 1px solid
    ${({$tone:e})=>e==="ok"?"rgba(31, 122, 84, 0.25)":e==="danger"?"rgba(200, 30, 30, 0.25)":"rgba(217, 119, 6, 0.28)"};
`,Db=k.div`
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
`,Nm=k.div`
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
`,Bb=Is`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,Hb=Is`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(260%); }
`,Ub=k.div`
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
    animation: ${Hb} 1.05s cubic-bezier(0.4, 0, 0.2, 1) infinite;
  }
`,Wb=k.span`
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
    animation: ${Bb} 0.72s linear infinite;
    flex-shrink: 0;
  }
`,Vb=k.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: opacity 180ms ease;
  opacity: ${({$loading:e})=>e?.56:1};
  pointer-events: ${({$loading:e})=>e?"none":"auto"};
`,Gb=k.div`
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
`,qb=k.div`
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
`,Kb=k.table`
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
`,Yb=k.div`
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
`;function Qb({token:e,deviceId:o,currentUser:i,syncNonce:l=0,onClose:d,onEditDevice:p,onDeletedDevice:m,onUpdatedDevice:g,onOpenUnitInMap:x,onOpenProbeMachine:H}){var ze,qe,It,St,At,Wt,an;const[$,T]=v.useState(null),[O,X]=v.useState(30),[se,ae]=v.useState(!1),[G,K]=v.useState(!0),[E,R]=v.useState(!1),[fe,ne]=v.useState(!1),[ge,ee]=v.useState(null),Se=v.useRef(O);Se.current=O;const P=v.useRef(0),Be=(i==null?void 0:i.role)==="TECH_N1"||(i==null?void 0:i.role)==="ADMIN_N2",ye=(i==null?void 0:i.role)==="ADMIN_N2",_e=v.useCallback(async()=>{if(!(!e||!o))try{const U=await Re.getNetworkDeviceDetail(e,o,Se.current);T(U)}catch(U){ee({tone:"danger",text:U.message||"Falha ao carregar ativo de rede."})}finally{K(!1)}},[e,o]);v.useEffect(()=>{K(!0),ae(!1),ee(null),_e()},[_e,l]);const J=v.useCallback(async U=>{if(!e||!o||U===O)return;X(U),ae(!0);const Te=++P.current;try{const Ge=await Re.getNetworkDevicePrintAudit(e,o,U);if(P.current!==Te)return;Ge!=null&&Ge.print_audit&&T(pt=>pt&&{...pt,print_audit:Ge.print_audit})}catch(Ge){P.current===Te&&ee({tone:"danger",text:Ge.message||"Falha ao atualizar período de impressões."})}finally{P.current===Te&&ae(!1)}},[e,o,O]);if(!o)return null;const F=($==null?void 0:$.device)||null,Me=($==null?void 0:$.snapshots)||[],Ie=($==null?void 0:$.alerts)||[],me=($==null?void 0:$.unit_probe)||null,N=($==null?void 0:$.print_audit)||null,C=(F==null?void 0:F.metrics)||{},Q=bm[F==null?void 0:F.device_type]||bm.OTHER,w=F!=null&&F.maintenance_mode?{label:"Em manutenção",bg:"rgba(100, 116, 139, 0.14)",fg:"#334155",dot:"#64748B"}:vm[F==null?void 0:F.health_status]||vm.UNKNOWN,B=()=>{var Te;const U=(F==null?void 0:F.ip_address)||(F==null?void 0:F.hostname);U&&((Te=navigator.clipboard)==null||Te.writeText(U).catch(()=>{}),ne(!0),setTimeout(()=>ne(!1),1800))},je=async()=>{var U;if(!(!F||E)){R(!0),ee(null);try{const Te=await Re.probeNetworkDeviceNow(e,F.id);ee({tone:"ok",text:`Sondagem imediata enviada para a sonda ${((U=Te.probe_machine)==null?void 0:U.hostname)||"da unidade"}. Os dados atualizam em alguns segundos.`})}catch(Te){ee({tone:"danger",text:Te.message})}finally{R(!1)}}},he=async()=>{if(!(!F||E)){R(!0),ee(null);try{const U=!F.maintenance_mode,Te=await Re.updateNetworkDevice(e,F.id,{maintenance_mode:U});ee({tone:"ok",text:U?"Modo manutenção ativado — alertas deste ativo foram silenciados.":"Modo manutenção desativado — monitoramento normal retomado."}),g==null||g(Te.device),await _e()}catch(U){ee({tone:"danger",text:U.message})}finally{R(!1)}}},Oe=async U=>{try{await Re.acknowledgeNetworkAlert(e,U),await _e()}catch(Te){ee({tone:"danger",text:Te.message})}},be=async(U,Te)=>{if(!(!Be||E||!U)){R(!0),ee(null);try{await Re.dispatchAuthorizedTask(e,{machineId:U,taskCode:"RESTART_SPOOLER",parameters:{},reason:`Limpar fila de impressão travada (${(F==null?void 0:F.name)||(F==null?void 0:F.ip_address)})`}),ee({tone:"ok",text:`Reinício do Spooler enviado para ${Te||"a estação"}. A fila deve normalizar em instantes.`})}catch(Ge){ee({tone:"danger",text:Ge.message||"Falha ao reiniciar spooler."})}finally{R(!1)}}},Y=async()=>{if(!(!F||!ye||E)&&window.confirm(`Remover "${F.name}" (${F.ip_address||F.hostname||"sem IP"}) do monitoramento?`)){R(!0);try{await Re.deleteNetworkDevice(e,F.id),m==null||m(F.id),d==null||d()}catch(U){ee({tone:"danger",text:U.message}),R(!1)}}},ue=Math.max(20,...Me.map(U=>U.latency_ms!==null&&U.latency_ms!==void 0?Number(U.latency_ms):0));return r.jsx($b,{onClick:d,"data-network-drawer":"true",children:r.jsxs(Rb,{onClick:U=>U.stopPropagation(),children:[r.jsxs(Ib,{children:[r.jsxs("div",{className:"title-wrap",children:[r.jsxs("span",{className:"eyebrow",children:[Eb(F==null?void 0:F.device_type,13),Q.label,F!=null&&F.unit_name?` · ${F.unit_name}`:""]}),r.jsx("h2",{children:(F==null?void 0:F.name)||(G?"Carregando ativo...":"Ativo de Rede")}),F&&r.jsxs("div",{className:"sub-meta",children:[r.jsxs(Sm,{$bg:w.bg,$fg:w.fg,$dot:w.dot,children:[r.jsx("span",{className:"dot"}),w.label]}),r.jsxs(Pb,{type:"button",onClick:B,title:F.ip_address?"Copiar endereço IP":"Copiar hostname",children:[F.ip_address||F.hostname||"Aguardando DHCP",fe?r.jsx(ir,{size:12}):r.jsx(pi,{size:12})]}),F.hostname&&F.ip_address&&r.jsx("span",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:F.hostname}),F.sector_name&&r.jsx("span",{children:F.sector_name})]})]}),r.jsx(Ab,{type:"button",onClick:d,"aria-label":"Fechar painel do ativo",children:r.jsx(Kr,{size:16})})]}),r.jsxs(Tb,{children:[G&&!F&&r.jsx(Yl,{$tone:"ok",children:"Carregando telemetria do ativo de rede..."}),ge&&r.jsx(Yl,{$tone:ge.tone,children:ge.text}),F&&r.jsxs(r.Fragment,{children:[F.status_reason&&F.health_status!=="ONLINE"&&r.jsxs(Yl,{$tone:F.health_status==="OFFLINE"||F.health_status==="CRITICAL"?"danger":"warn",children:[r.jsx("strong",{children:"Diagnóstico:"})," ",F.status_reason]}),r.jsxs(Mb,{children:[r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Latência"}),r.jsx("span",{className:"val",children:F.latency_ms!==null&&F.latency_ms!==void 0?`${F.latency_ms} ms`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Perda"}),r.jsx("span",{className:"val",children:F.packet_loss_pct!==null&&F.packet_loss_pct!==void 0?`${F.packet_loss_pct}%`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Uptime"}),r.jsx("span",{className:"val",children:Cb(F.uptime_seconds)})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"SNMP"}),r.jsx("span",{className:"val",children:C.snmp_ok?"Ativo":C.ipp_ok?"IPP":"ICMP/TCP"})]})]}),r.jsxs(So,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(vc,{size:14})," Ações operacionais"]}),(me==null?void 0:me.elected_machine)&&r.jsxs("span",{className:"sec-sub",children:["Sonda: ",r.jsx("strong",{children:me.elected_machine.hostname}),me.failover_active?" (failover)":""]})]}),r.jsxs(Fb,{children:[Be&&r.jsxs(jo,{type:"button",$variant:"primary",onClick:je,disabled:E,children:[r.jsx(bc,{size:14})," Testar agora"]}),(me==null?void 0:me.elected_machine)&&H&&r.jsxs(jo,{type:"button",onClick:()=>H(me.elected_machine.id),title:"Abrir estação sonda da mesma LAN (para acessar a interface web via RustDesk)",children:[r.jsx(ka,{size:14}),me.elected_machine.rustdesk_ready?"Acessar via Sonda (RustDesk)":"Abrir PC Sonda"]}),F.management_url&&r.jsx(jo,{type:"button",onClick:()=>window.open(F.management_url,"_blank","noopener,noreferrer"),children:"Abrir interface web"}),F.sector_id&&x&&r.jsxs(jo,{type:"button",onClick:()=>{x(F.unit_id,F.id),d==null||d()},children:[r.jsx(wc,{size:14})," Ver no Mapa 3D"]}),Be&&r.jsx(jo,{type:"button",onClick:he,disabled:E,children:F.maintenance_mode?"Sair de manutenção":"Modo manutenção"}),Be&&p&&r.jsxs(jo,{type:"button",onClick:()=>p(F),children:[r.jsx(dc,{size:14})," Editar"]}),ye&&r.jsxs(jo,{type:"button",$variant:"danger",onClick:Y,disabled:E,children:[r.jsx(yc,{size:14})," Excluir"]})]})]}),F.device_type==="PRINTER"&&r.jsxs(r.Fragment,{children:[r.jsxs(So,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(es,{size:14})," Tinta / Toner & Status de Hardware"]}),r.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[C.printer_status&&r.jsx("span",{style:{fontSize:"0.66rem",fontWeight:700,padding:"2px 7px",borderRadius:999,background:"rgba(31,122,84,0.1)",color:"#166534"},children:C.printer_status}),C.page_count!==null&&C.page_count!==void 0&&r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:Number(C.page_count).toLocaleString("pt-BR")})," págs totais"]})]})]}),Array.isArray(C.printer_errors)&&C.printer_errors.length>0&&r.jsxs(Yl,{$tone:"danger",children:[r.jsx(ts,{size:13,style:{verticalAlign:"middle",marginRight:5}}),r.jsx("strong",{children:"Erros detectados:"})," ",C.printer_errors.join(" · ")]}),Array.isArray(C.toners)&&C.toners.length>0?C.toners.map((U,Te)=>{const Ge=U.level_pct,pt=Ge!==null&&Ge<=Number(F.toner_crit_pct??5),$t=Ge!==null&&!pt&&Ge<=Number(F.toner_warn_pct??15),jt=U.color&&U.color.startsWith("#")?U.color:wm[U.color]||wm.black;return r.jsxs(jm,{$color:jt,$warn:$t,$crit:pt,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:U.name}),r.jsx("span",{className:"t-pct",children:Ge!==null?`${Ge}%`:U.supply_status||"OK"})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${Ge!==null?Ge:100}%`}})})]},`${U.name}-${Te}`)}):r.jsx("span",{className:"sec-sub",children:C.snmp_ok||C.ipp_ok?"A impressora respondeu ao protocolo, mas este modelo não expôs os níveis de tinta/toner via SNMP nem IPP.":'Para ler nível de tinta/toner automaticamente, mantenha IPP (porta 631) ou SNMP v2c (community "public") ativos na interface web da impressora.'})]}),r.jsxs(So,{"data-printer-queue":"true",children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(ns,{size:14})," Fila de impressão ao vivo"]}),r.jsxs("span",{className:"sec-sub",children:[((ze=N==null?void 0:N.live_queue)==null?void 0:ze.length)||0," na fila das estações",(N==null?void 0:N.ipp_queued_count)!==null&&(N==null?void 0:N.ipp_queued_count)!==void 0?` · ${N.ipp_queued_count} na impressora (IPP)`:""]})]}),N!=null&&N.live_queue&&N.live_queue.length>0?N.live_queue.map(U=>r.jsxs(Yb,{$err:!!U.is_error,children:[r.jsxs("div",{className:"q-main",children:[r.jsxs("span",{className:"q-title",children:[U.user_name," · ",U.machine_hostname]}),r.jsxs("span",{className:"q-sub",children:[U.job_status,U.pages_total>0?` · ${U.pages_printed}/${U.pages_total} pág(s)`:""]})]}),Be&&U.machine_id&&r.jsx(jo,{type:"button",style:{height:26,padding:"0 8px",fontSize:"0.7rem"},disabled:E,onClick:()=>be(U.machine_id,U.machine_hostname),title:"Reiniciar serviço Spooler na estação para destravar a fila",children:"Limpar fila"})]},`${U.machine_id}-${U.spooler_job_id}-${U.id}`)):r.jsx("span",{className:"sec-sub",children:"Nenhum trabalho pendente na fila de impressão no momento."})]}),r.jsxs(So,{"data-printer-audit":"true","aria-busy":se,children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(mi,{size:14})," Impressões auditadas (por quem)"]}),r.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[se&&r.jsxs(Wb,{role:"status","aria-live":"polite",children:[r.jsx("span",{className:"ring","aria-hidden":"true"}),"Atualizando…"]}),r.jsx(Gb,{children:[{d:1,label:"Hoje"},{d:7,label:"7d"},{d:30,label:"30d"}].map(U=>r.jsx("button",{type:"button",disabled:se,className:O===U.d?"active":"",onClick:()=>J(U.d),children:U.label},U.d))})]})]}),se&&r.jsx(Ub,{"aria-hidden":"true"}),r.jsxs(Vb,{$loading:se,children:[r.jsxs(qb,{children:[r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Págs hoje"}),r.jsx("span",{className:"mk-val",children:((qe=N==null?void 0:N.totals)==null?void 0:qe.pages_today)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsxs("span",{className:"mk-lbl",children:["Audit. (",O,"d)"]}),r.jsx("span",{className:"mk-val",children:((It=N==null?void 0:N.totals)==null?void 0:It.pages_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsxs("span",{className:"mk-lbl",children:["Real SNMP (",O,"d)"]}),r.jsx("span",{className:"mk-val",style:{color:"#2D6A4F"},children:((St=N==null?void 0:N.totals)==null?void 0:St.snmp_pages_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Trabalhos"}),r.jsx("span",{className:"mk-val",children:((At=N==null?void 0:N.totals)==null?void 0:At.jobs_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Erros"}),r.jsx("span",{className:"mk-val",style:{color:(((Wt=N==null?void 0:N.totals)==null?void 0:Wt.errors_period)||0)>0?"#C81E1E":void 0},children:((an=N==null?void 0:N.totals)==null?void 0:an.errors_period)??0})]})]}),N!=null&&N.by_user&&N.by_user.length>0?r.jsxs(r.Fragment,{children:[r.jsxs(Kb,{children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{children:"Usuário"}),r.jsx("th",{children:"Estação"}),r.jsx("th",{style:{textAlign:"right"},children:"Trabs."}),r.jsx("th",{style:{textAlign:"right"},children:"Págs."})]})}),r.jsx("tbody",{children:N.by_user.slice(0,8).map(U=>r.jsxs("tr",{children:[r.jsx("td",{style:{fontWeight:600},children:U.user_name}),r.jsx("td",{style:{color:"#64748B",fontSize:"0.69rem"},children:(U.machines||[]).join(", ")||"—"}),r.jsx("td",{className:"num",children:U.jobs_count}),r.jsx("td",{className:"num",children:U.pages_total})]},U.user_name))})]}),N.recent_jobs&&N.recent_jobs.length>0&&r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4,marginTop:4},children:[r.jsx("span",{className:"sec-sub",style:{fontWeight:700},children:"Últimas impressões"}),N.recent_jobs.slice(0,6).map(U=>r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"0.71rem",padding:"4px 0",borderBottom:"1px solid rgba(148,163,184,0.16)"},children:[r.jsxs("span",{children:[r.jsx("strong",{children:U.user_name})," · ",U.machine_hostname]}),r.jsxs("span",{style:{fontFamily:"monospace",color:U.status==="ERROR"?"#C81E1E":"#334155"},children:[U.status==="ERROR"?"Erro":`${U.pages} pág`," ·"," ",new Date(U.printed_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})]})]},U.id))]})]}):r.jsx("span",{className:"sec-sub",children:"Nenhuma impressão auditada neste período ainda. Assim que as estações com PulsoRMMService v2.20.0+ imprimirem nesta impressora, a contagem por usuário aparecerá aqui automaticamente (LGPD: títulos de documentos não são coletados)."})]})]})]}),(F.device_type==="SWITCH"||F.device_type==="ROUTER"||F.device_type==="ACCESS_POINT")&&r.jsxs(So,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(yp,{size:14})," Interfaces & Portas"]}),C.ports_total?r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:C.ports_up??0})," / ",C.ports_total," UP"]}):null]}),Array.isArray(C.ports)&&C.ports.length>0?r.jsx(zb,{children:C.ports.map(U=>r.jsxs(Lb,{$up:U.status==="UP",title:`${U.name} — ${U.status}${U.speed_mbps?` (${U.speed_mbps} Mbps)`:""}`,children:[r.jsxs("div",{className:"p-top",children:[r.jsxs("span",{children:["#",U.index]}),r.jsx("span",{className:"p-dot"})]}),r.jsx("span",{className:"p-name",children:U.name}),r.jsx("span",{className:"p-spd",children:U.status==="UP"?U.speed_mbps>=1e3?`${(U.speed_mbps/1e3).toFixed(0)} Gbps`:U.speed_mbps?`${U.speed_mbps} Mbps`:"UP":"DOWN"})]},`${U.index}-${U.name}`))}):r.jsx("span",{className:"sec-sub",children:C.snmp_ok?"Sem tabela IF-MIB retornada.":"Habilite SNMP v2c no equipamento para visualizar o mapa de portas UP/DOWN."})]}),F.device_type==="UPS"&&r.jsxs(So,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(ko,{size:14})," Energia & Bateria (UPS-MIB)"]}),r.jsxs(Sm,{$bg:C.on_battery?"rgba(200,30,30,0.12)":"rgba(31,122,84,0.12)",$fg:C.on_battery?"#991B1B":"#166534",$dot:C.on_battery?"#C81E1E":"#1F7A54",children:[r.jsx("span",{className:"dot"}),C.on_battery?"Em bateria":"Rede elétrica"]})]}),r.jsxs(jm,{$color:C.battery_pct!==null&&C.battery_pct<=25?"#C81E1E":"#1F7A54",$crit:C.battery_pct!==null&&C.battery_pct<=25,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:"Carga da bateria"}),r.jsx("span",{className:"t-pct",children:C.battery_pct!==null&&C.battery_pct!==void 0?`${C.battery_pct}%`:"—"})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${C.battery_pct??0}%`}})})]}),r.jsxs(Nm,{children:[r.jsx("span",{className:"k",children:"Tensão entrada"}),r.jsx("span",{className:"v mono",children:C.input_voltage!==null&&C.input_voltage!==void 0?`${C.input_voltage} V`:"—"}),r.jsx("span",{className:"k",children:"Carga saída"}),r.jsx("span",{className:"v mono",children:C.output_load_pct!==null&&C.output_load_pct!==void 0?`${C.output_load_pct}%`:"—"})]})]}),Me.length>0&&r.jsxs(So,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(ns,{size:14})," Últimas ",Me.length," sondagens"]}),r.jsx("span",{className:"sec-sub",children:"Disponibilidade e latência"})]}),r.jsx(Ob,{children:Me.map((U,Te)=>{const Ge=U.health_status==="OFFLINE"||U.health_status==="CRITICAL",pt=U.health_status==="WARNING",$t=Ge?100:Math.max(18,Math.min(100,Math.round((U.latency_ms||3)/ue*100))),jt=Ge?"#C81E1E":pt?"#D97706":"#1F7A54";return r.jsx("div",{className:"bar",style:{height:`${$t}%`,background:jt},title:`${U.health_status} · ${U.latency_ms!==null?`${U.latency_ms}ms`:"sem resposta"}`},U.id||Te)})})]}),Ie.length>0&&r.jsxs(So,{children:[r.jsx("div",{className:"sec-head",children:r.jsxs("span",{className:"sec-title",children:[r.jsx(ts,{size:14})," Histórico de alertas (",Ie.length,")"]})}),Ie.slice(0,6).map(U=>r.jsxs(Db,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"a-msg",children:U.message}),r.jsxs("div",{className:"a-meta",children:[U.status," · ",U.alert_type,U.acknowledged_by?` · Reconhecido por ${U.acknowledged_by}`:""]})]}),U.status==="OPEN"&&Be&&r.jsxs(jo,{type:"button",onClick:()=>Oe(U.id),children:[r.jsx(c1,{size:13})," Reconhecer"]})]},U.id))]}),r.jsxs(So,{children:[r.jsx("div",{className:"sec-head",children:r.jsx("span",{className:"sec-title",children:"Identidade e configuração"})}),r.jsxs(Nm,{children:[r.jsx("span",{className:"k",children:"Fabricante"}),r.jsx("span",{className:"v",children:F.vendor||"—"}),r.jsx("span",{className:"k",children:"Modelo"}),r.jsx("span",{className:"v",children:F.model||"—"}),r.jsx("span",{className:"k",children:"Hostname (DHCP)"}),r.jsx("span",{className:"v mono",children:F.hostname||F.sys_name||"—"}),r.jsx("span",{className:"k",children:"MAC Address"}),r.jsx("span",{className:"v mono",children:F.mac_address||"—"}),r.jsx("span",{className:"k",children:"Rastreio DHCP"}),r.jsx("span",{className:"v",children:F.hostname&&F.mac_address?"Automático (Hostname/DNS + MAC)":F.hostname?"Automático (Hostname/DNS)":F.mac_address?"Automático (MAC Address)":"IP fixo (MAC será capturado na 1ª sonda)"}),r.jsx("span",{className:"k",children:"Portas abertas"}),r.jsx("span",{className:"v mono",children:Array.isArray(C.open_ports)&&C.open_ports.length>0?C.open_ports.join(", "):"—"}),r.jsx("span",{className:"k",children:"sysDescr"}),r.jsx("span",{className:"v",children:F.sys_descr||"—"}),r.jsx("span",{className:"k",children:"Intervalo"}),r.jsxs("span",{className:"v mono",children:[F.poll_interval_sec,"s"]}),r.jsx("span",{className:"k",children:"Última sonda"}),r.jsx("span",{className:"v",children:F.last_checked_at?`${new Date(F.last_checked_at).toLocaleString("pt-BR")} (${F.last_probe_hostname||"sonda"})`:"Aguardando 1ª leitura"})]})]})]})]})]})})}const fi="__NO_NEIGHBORHOOD__",Xb=["Ipojuca Centro","Nossa Senhora do Ó","Porto de Galinhas","Camela","Serrambi","Maracaípe","Rurópolis","Muro Alto","Cupe","Engenho Maranhão","Suape"],km={USF:"USF",POLICLINICA:"Policlínica",CAPS:"CAPS",UPA:"UPA",HOSPITAL:"Hospital",CEO:"CEO",SEDE:"Sede"};function Cs(e){return pe(String((e==null?void 0:e.neighborhood)||"").trim())}function gi(e){return Cs(e)||fi}function Ql(e){return e===fi?"Sem bairro":e}function _m(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}const Jb=Is`
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Zb=k.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  flex: 1 1 160px;

  @media (max-width: 767px) {
    flex: 1 1 110px;
  }
`,ev=k.button`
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
    background: ${({$dotColor:e})=>e||Ct.CRITICAL.accent};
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
`,tv=k.div`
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
`,Em=k.button`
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
`,nv=k.div`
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
  animation: ${Jb} 200ms cubic-bezier(0.2, 0.8, 0.2, 1);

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
`,rv=k.div`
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
`,ov=k.button`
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
`,sv=k.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  max-height: 92px;
  overflow-y: auto;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
`,Cm=k.button`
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
    background: ${Ct.CRITICAL.accent};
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
`,iv=k.div`
  max-height: min(360px, 52vh);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
`,av=k.div`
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
`,lv=k.button`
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
    color: ${Ct.CRITICAL.text};
  }

  .u-stat-off24 {
    color: ${Ct.OFFLINE_24H.text};
  }

  .u-stat-msg {
    color: ${wa};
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
`,cv=k.div`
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
`,uv=k.div`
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
`;function dv({units:e=[],selectedUnitId:o=null,neighborhoodFilter:i="ALL",onNeighborhoodFilterChange:l,onSelectUnit:d}){var Me,Ie,me;const[p,m]=v.useState(!1),[g,x]=v.useState(""),[H,$]=v.useState(0),T=v.useRef(null),O=v.useRef(null),X=v.useMemo(()=>e.find(N=>Number(N.id)===Number(o))||e[0]||null,[e,o]),se=v.useMemo(()=>{var C,Q;const N=new Map;for(const w of e){const B=gi(w),je=N.get(B)||{key:B,label:Ql(B),count:0,criticalCount:0,totalMachines:0};je.count+=1,je.criticalCount+=Number(((C=w.summary)==null?void 0:C.CRITICAL)||0),je.totalMachines+=Number(((Q=w.summary)==null?void 0:Q.total)||0),N.set(B,je)}return[...N.values()].sort((w,B)=>w.key===fi?1:B.key===fi?-1:w.label.localeCompare(B.label,"pt-BR"))},[e]),ae=v.useMemo(()=>i==="ALL"?"ALL":se.some(N=>N.key===i)?i:"ALL",[i,se]),G=v.useMemo(()=>ae==="ALL"?e:e.filter(N=>gi(N)===ae),[e,ae]),K=v.useMemo(()=>{const N=_m(g.trim());return N?G.filter(C=>_m(`${pe(C.name)} ${C.code||""} ${Cs(C)} ${km[C.unit_type]||C.unit_type||""}`).includes(N)):G},[G,g]),E=v.useMemo(()=>{if(!(ae==="ALL"&&!g.trim()&&se.length>1))return[{key:"FLAT",label:null,items:K}];const C=new Map;for(const Q of K){const w=gi(Q);C.has(w)||C.set(w,{key:w,label:Ql(w),items:[]}),C.get(w).items.push(Q)}return[...C.values()].sort((Q,w)=>Q.key===fi?1:w.key===fi?-1:Q.label.localeCompare(w.label,"pt-BR"))},[K,ae,g,se.length]),R=v.useMemo(()=>E.flatMap(N=>N.items),[E]);v.useEffect(()=>{if(!p)return;const N=C=>{T.current&&!T.current.contains(C.target)&&m(!1)};return document.addEventListener("mousedown",N),()=>document.removeEventListener("mousedown",N)},[p]),v.useEffect(()=>{const N=C=>{var Q,w;if((C.ctrlKey||C.metaKey)&&C.key.toLowerCase()==="k"){const B=String(((Q=document.activeElement)==null?void 0:Q.tagName)||"").toLowerCase();if(!!((w=document.activeElement)!=null&&w.closest('[role="dialog"]'))&&(B==="input"||B==="textarea"||B==="select"))return;C.preventDefault(),m(he=>!he)}else C.key==="Escape"&&p&&m(!1)};return window.addEventListener("keydown",N),()=>window.removeEventListener("keydown",N)},[p]),v.useEffect(()=>{if(p){const N=R.findIndex(C=>Number(C.id)===Number(o));$(N>=0?N:0),setTimeout(()=>{var C;return(C=O.current)==null?void 0:C.focus()},20)}else x("")},[p]),v.useEffect(()=>{$(0)},[ae,g]);const fe=N=>{N&&(d&&d(N.id),m(!1))},ne=N=>{if(G.length<=1)return;const C=G.findIndex(w=>Number(w.id)===Number(o)),Q=C<0?0:(C+N+G.length)%G.length;d&&d(G[Q].id)},ge=N=>{if(N.key==="ArrowDown")N.preventDefault(),R.length>0&&$(C=>(C+1)%R.length);else if(N.key==="ArrowUp")N.preventDefault(),R.length>0&&$(C=>(C-1+R.length)%R.length);else if(N.key==="Enter"){N.preventDefault();const C=R[H];C&&fe(C)}else N.key==="Escape"&&(N.preventDefault(),m(!1))},ee=ae!=="ALL"?Ql(ae):Cs(X)||"Todas",Se=pe((X==null?void 0:X.name)||"Selecionar unidade"),P=Number(((Me=X==null?void 0:X.summary)==null?void 0:Me.total)||0),Be=Number(((Ie=X==null?void 0:X.summary)==null?void 0:Ie.CRITICAL)||0)>0,ye=Number(((me=X==null?void 0:X.summary)==null?void 0:me.OFFLINE_24H)||0)>0,_e=Be?Ct.CRITICAL.accent:ye?Ct.OFFLINE_24H.accent:null,J=G.findIndex(N=>Number(N.id)===Number(o)),F=ae==="ALL"?"todas as unidades":`bairro ${Ql(ae)}`;return r.jsxs(Zb,{ref:T,"data-unit-picker":"root",children:[r.jsxs(ev,{type:"button","data-unit-picker":"trigger",$open:p,$hasFilter:ae!=="ALL",$dotColor:_e,"aria-haspopup":"listbox","aria-expanded":p,title:`Unidade ativa: ${Se} · ${ee} (${P} estações) — Clique ou pressione Ctrl+K para filtrar por bairro`,onClick:()=>m(N=>!N),children:[r.jsxs("span",{className:"p-bairro",children:[r.jsx(wc,{size:12}),r.jsx("span",{children:ee})]}),r.jsx("span",{className:"p-sep","aria-hidden":"true"}),r.jsx("span",{className:"p-unit",children:Se}),r.jsx("span",{className:"p-cnt",children:P}),_e&&r.jsx("span",{className:"p-alert-dot","aria-hidden":"true"}),r.jsx("span",{className:"p-chev","aria-hidden":"true",children:r.jsx(pc,{size:13})})]}),G.length>1&&r.jsxs(tv,{"aria-label":"Alternar rapidamente entre unidades",children:[r.jsx(Em,{type:"button","data-unit-picker":"prev",onClick:()=>ne(-1),title:`Unidade anterior em ${F} (${J>=0?`${J+1}/${G.length}`:G.length})`,"aria-label":`Unidade anterior em ${F}`,children:r.jsx(gp,{size:13})}),r.jsx(Em,{type:"button","data-unit-picker":"next",onClick:()=>ne(1),title:`Próxima unidade em ${F} (${J>=0?`${J+1}/${G.length}`:G.length})`,"aria-label":`Próxima unidade em ${F}`,children:r.jsx(Kd,{size:13})})]}),p&&r.jsxs(nv,{role:"dialog","aria-label":"Selecionar unidade de saúde por bairro","data-unit-picker":"popover",children:[r.jsxs(rv,{children:[r.jsx("span",{className:"s-ico","aria-hidden":"true",children:r.jsx(xp,{size:14})}),r.jsx("input",{ref:O,type:"text","data-unit-picker":"search",placeholder:"Buscar unidade, sigla ou bairro...","aria-label":"Buscar unidade, sigla ou bairro",value:g,onChange:N=>x(N.target.value),onKeyDown:ge}),g&&r.jsx(ov,{type:"button",onClick:()=>x(""),title:"Limpar busca","aria-label":"Limpar busca",children:r.jsx(Kr,{size:13})})]}),r.jsxs(sv,{role:"tablist","aria-label":"Filtrar unidades por bairro",children:[r.jsxs(Cm,{type:"button",role:"tab","aria-selected":ae==="ALL","data-neighborhood-chip":"ALL",$active:ae==="ALL",onClick:()=>l&&l("ALL"),children:[r.jsx("span",{children:"Todos"}),r.jsx("span",{className:"n-cnt",children:e.length})]}),se.map(N=>{const C=ae===N.key;return r.jsxs(Cm,{type:"button",role:"tab","aria-selected":C,"data-neighborhood-chip":N.key,$active:C,onClick:()=>l&&l(C?"ALL":N.key),title:`${N.label}: ${N.count} ${N.count===1?"unidade":"unidades"} (${N.totalMachines} PCs)`,children:[N.criticalCount>0&&r.jsx("span",{className:"n-dot","aria-hidden":"true"}),r.jsx("span",{children:N.label}),r.jsx("span",{className:"n-cnt",children:N.count})]},N.key)})]}),r.jsx(iv,{role:"listbox","aria-label":"Lista de unidades de saúde",children:R.length===0?r.jsxs(cv,{children:[r.jsx("span",{children:"Nenhuma unidade encontrada para esse filtro."}),r.jsx("button",{type:"button",onClick:()=>{x(""),l&&l("ALL")},children:"Mostrar todas as unidades"})]}):E.map(N=>r.jsxs(Qt.Fragment,{children:[N.label&&r.jsxs(av,{children:[r.jsxs("span",{className:"g-left",children:[r.jsx(wc,{size:11}),r.jsx("span",{children:N.label})]}),r.jsxs("span",{className:"g-cnt",children:[N.items.length," ",N.items.length===1?"unidade":"unidades"]})]}),N.items.map(C=>{var qe,It,St,At;const Q=R.findIndex(Wt=>Number(Wt.id)===Number(C.id)),w=Number(C.id)===Number(o),B=Q===H,je=pe(C.name),he=Cs(C),Oe=km[C.unit_type]||C.unit_type||"USF",be=Number(((qe=C.summary)==null?void 0:qe.total)||0),Y=Number(((It=C.summary)==null?void 0:It.CRITICAL)||0),ue=Number(((St=C.summary)==null?void 0:St.OFFLINE_24H)||0),ze=Number(((At=C.summary)==null?void 0:At.pending_messages)||0);return r.jsxs(lv,{type:"button",role:"option","aria-selected":w,"data-unit-option":C.id,$selected:w,$highlighted:B,onMouseEnter:()=>$(Q),onClick:()=>fe(C),children:[r.jsxs("div",{className:"u-main",children:[r.jsx("div",{className:"u-title",children:r.jsx("span",{className:"u-name-txt",children:je})}),r.jsxs("div",{className:"u-sub",children:[r.jsx("span",{children:Oe}),C.code&&r.jsxs("span",{children:["· ",C.code]}),!N.label&&he&&r.jsxs("span",{children:["· ",he]})]})]}),r.jsxs("div",{className:"u-right",children:[Y>0&&r.jsxs("span",{className:"u-stat u-stat-crit",title:`${Y} em estado crítico`,children:["● ",Y]}),ue>0&&r.jsxs("span",{className:"u-stat u-stat-off24",title:`${ue} offline há mais de 24h`,children:[r.jsx(ns,{size:10}),ue]}),ze>0&&r.jsxs("span",{className:"u-stat u-stat-msg",title:`${ze} mensagem(ns) pendente(s)`,children:[r.jsx(ks,{size:10}),ze]}),r.jsxs("span",{className:"u-pcs",children:[be," ",be===1?"PC":"PCs"]}),r.jsx("span",{className:"u-check","aria-hidden":"true",children:w&&r.jsx(ir,{size:13,strokeWidth:2.4})})]})]},C.id)})]},N.key))}),r.jsxs(uv,{children:[r.jsxs("span",{children:[R.length," de ",e.length," ",e.length===1?"unidade":"unidades"," · ",se.length," ",se.length===1?"bairro":"bairros"]}),r.jsx("span",{children:"↑↓ navegar · Enter abrir · Esc"})]})]})]})}const pv=[{value:"USF",label:"USF — Unidade de Saúde da Família"},{value:"POLICLINICA",label:"Policlínica Municipal"},{value:"CAPS",label:"CAPS — Centro de Atenção Psicossocial"},{value:"UPA",label:"UPA — Unidade de Pronto Atendimento"},{value:"HOSPITAL",label:"Hospital Municipal"},{value:"CEO",label:"CEO — Centro de Especialidades"},{value:"SEDE",label:"Sede Administrativa / Central TI"}],Nd=[{value:"LOBBY",group:"CORP",label:"Recepção Empresarial",desc:"Balcão corporativo, sofá lounge e TV"},{value:"OPEN",group:"CORP",label:"Escritório Corporativo",desc:"Ilhas de trabalho, vidro e multifuncional"},{value:"EXEC",group:"CORP",label:"Gabinete / Diretoria",desc:"Mesa executiva em L, lounge e credenza"},{value:"MEET",group:"CORP",label:"Sala de Reuniões",desc:'Mesa de conferência, TV 75" e café'},{value:"TI",group:"CORP",label:"Sala Técnica / TI",desc:"Rack de servidores 42U e piso técnico"},{value:"REC",group:"CLINIC",label:"Recepção Clínica",desc:"Balcão em L, longarina e triagem"},{value:"CONS",group:"CLINIC",label:"Consultório",desc:"Maca clínica, pia e biombo"},{value:"FARM",group:"CLINIC",label:"Farmácia / Vacina",desc:"Estantes médicas e câmara fria"},{value:"ADM",group:"CLINIC",label:"Admin / Enfermagem",desc:"Coordenação e apoio assistencial"}],fv=[{value:1,label:"1º Andar (Térreo)"},{value:2,label:"2º Andar"},{value:3,label:"3º Andar"}];function $m(e,o="SETOR"){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9\s-]/g," ").trim().replace(/\s+/g,"-").replace(/-+/g,"-").slice(0,16)||o}function Rm(e,o=""){const i=String((e==null?void 0:e.room_theme)||"").trim().toUpperCase();if(["REC","CONS","FARM","ADM","TI","LOBBY","OPEN","EXEC","MEET"].includes(i))return i;const l=`${(e==null?void 0:e.code)||""} ${(e==null?void 0:e.name)||""}`.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();return l.includes("GABINET")||l.includes("DIRET")||l.includes("SECRET")?"EXEC":l.includes("REUNI")||l.includes("CONFER")||l.includes("AUDIT")?"MEET":l.includes("LOBBY")||l.includes("HALL")||l.includes("PROTOCOL")?"LOBBY":l.includes("TI")||l.includes("CPD")||(e==null?void 0:e.id)===8?"TI":String(o||"").toUpperCase()==="SEDE"?"OPEN":l.includes("REC")||l.includes("ACOLH")||(e==null?void 0:e.id)===1?"REC":l.includes("CONS")||l.includes("MED")||l.includes("PSI")||(e==null?void 0:e.id)===2?"CONS":l.includes("FAR")||l.includes("VAC")||l.includes("LAB")||(e==null?void 0:e.id)===3?"FARM":"ADM"}const hv=k.div`
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(36, 41, 37, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
`,mv=k.div`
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
`,gv=k.div`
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
`,xv=k.button`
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
`,Im=k.div`
  display: flex;
  gap: 6px;
  padding: 10px 20px 0;
  background: #f8faf8;
  border-bottom: 1px solid #e4e8e3;
  flex-wrap: wrap;
`,ii=k.button`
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
`,yv=k.form`
  padding: 16px 20px 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 13px;
`,ai=k.div`
  display: grid;
  grid-template-columns: ${({$cols:e})=>e||"1fr"};
  gap: 10px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`,_n=k.div`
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
`,bv=k.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;

  @media (max-width: 540px) {
    grid-template-columns: repeat(2, 1fr);
  }
`,vv=k.button`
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
`,kd=k.label`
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
`,wv=k.div`
  border: 1px solid #e4e8e3;
  border-radius: 7px;
  padding: 10px 12px;
  background: #f8faf8;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Sv=k.button`
  align-self: flex-start;
  background: none;
  border: none;
  padding: 0;
  color: #52796b;
  font-size: 0.7rem;
  font-weight: 700;
  cursor: pointer;
  text-decoration: underline;
`,fa=k.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:e})=>e==="danger"?"rgba(220, 38, 38, 0.08)":"rgba(217, 119, 6, 0.1)"};
  border: 1px solid
    ${({$tone:e})=>e==="danger"?"rgba(220, 38, 38, 0.35)":"rgba(217, 119, 6, 0.35)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":"#92400E"};
`,jv=k.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 6px;
  border-top: 1px solid #e4e8e3;
`,Am=k.button`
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
`;function Nv({isOpen:e,initialMode:o="CREATE_UNIT",units:i=[],activeUnit:l=null,targetSector:d=null,machines:p=[],onClose:m,onCreateUnit:g,onUpdateUnit:x,onDeleteUnit:H,onCreateSector:$,onUpdateSector:T,onDeleteSector:O,onApplyCorporateTemplate:X=null,onReorganizeUnitLayout:se=null,defaultFloorLevel:ae=1}){var et;const[G,K]=v.useState(o),[E,R]=v.useState(!1),[fe,ne]=v.useState(""),[ge,ee]=v.useState(""),[Se,P]=v.useState(""),[Be,ye]=v.useState(!1),[_e,J]=v.useState("USF"),[F,Me]=v.useState(""),[Ie,me]=v.useState(""),[N,C]=v.useState(!0),[Q,w]=v.useState(""),B=v.useMemo(()=>{const q=new Set(Xb);for(const Ve of i){const ot=Cs(Ve);ot&&q.add(ot)}return[...q].sort((Ve,ot)=>Ve.localeCompare(ot,"pt-BR"))},[i]),[je,he]=v.useState(""),[Oe,be]=v.useState(""),[Y,ue]=v.useState(!1),[ze,qe]=v.useState("CONS"),[It,St]=v.useState(1),[At,Wt]=v.useState(!0),[an,U]=v.useState(!0),[Te,Ge]=v.useState(!1),[pt,$t]=v.useState(""),[jt,wn]=v.useState(""),[at,Cn]=v.useState("9"),[Je,Vt]=v.useState("5"),[Mt,pn]=v.useState(""),Xt=v.useMemo(()=>Sc(i.filter(q=>Number(q.id)!==Number(l==null?void 0:l.id)),q=>q.name),[i,l]),Tt=v.useMemo(()=>Sc(((l==null?void 0:l.sectors)||[]).filter(q=>Number(q.id)!==Number(d==null?void 0:d.id)),q=>q.name),[l,d]),Nt=v.useMemo(()=>d?p.filter(q=>Number(q.sector_id)===Number(d.id)).length:0,[p,d]),Gn=Number(((et=l==null?void 0:l.summary)==null?void 0:et.total)??p.length??0),cr=l==null?void 0:l.id,Ir=d==null?void 0:d.id;if(v.useEffect(()=>{var q,Ve;e&&(K(o),ne(""),R(!1),o==="CREATE_UNIT"?(ee(""),P(""),ye(!1),J("USF"),Me(""),me(""),C(!0)):o==="EDIT_UNIT"&&l?(ee(pe(l.name||"")),P(l.code||""),ye(!0),J(l.unit_type||"USF"),Me(Cs(l)),me(pe(l.address||""))):o==="DELETE_UNIT"?w((q=Xt[0])!=null&&q.id?String(Xt[0].id):""):o==="CREATE_SECTOR"?(he(""),be(""),ue(!1),qe((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),St(Math.max(1,Number(ae||1))),Wt(!0),U(!0),Ge(!1),$t(""),wn(""),Cn((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),Vt((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):o==="EDIT_SECTOR"&&d?(he(pe(d.name||"")),be(d.code||""),ue(!0),qe(Rm(d,l==null?void 0:l.unit_type)),St(Math.max(1,Number(d.floor_level||1))),Wt(!1),Ge(!1),$t(String(d.bounds_x??0)),wn(String(d.bounds_z??0)),Cn(String(d.width_3d??9)),Vt(String(d.depth_3d??5))):o==="DELETE_SECTOR"&&pn((Ve=Tt[0])!=null&&Ve.id?String(Tt[0].id):""))},[e,o,cr,Ir]),!e)return null;const zt=q=>{var Ve,ot;ne(""),K(q),q==="CREATE_UNIT"?(ee(""),P(""),ye(!1),J("USF"),Me(""),me(""),C(!0)):q==="EDIT_UNIT"&&l?(ee(pe(l.name||"")),P(l.code||""),ye(!0),J(l.unit_type||"USF"),Me(Cs(l)),me(pe(l.address||""))):q==="DELETE_UNIT"?w((Ve=Xt[0])!=null&&Ve.id?String(Xt[0].id):""):q==="CREATE_SECTOR"?(he(""),be(""),ue(!1),qe((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),St(Math.max(1,Number(ae||1))),Wt(!0),U(!0),Ge(!1),$t(""),wn(""),Cn((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),Vt((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):q==="EDIT_SECTOR"&&d?(he(pe(d.name||"")),be(d.code||""),ue(!0),qe(Rm(d,l==null?void 0:l.unit_type)),St(Math.max(1,Number(d.floor_level||1))),Wt(!1),Ge(!1),$t(String(d.bounds_x??0)),wn(String(d.bounds_z??0)),Cn(String(d.width_3d??9)),Vt(String(d.depth_3d??5))):q==="DELETE_SECTOR"&&pn((ot=Tt[0])!=null&&ot.id?String(Tt[0].id):"")},ur=async q=>{q.preventDefault(),ne(""),R(!0);try{G==="CREATE_UNIT"?await g({name:ge,code:Se,unit_type:_e,neighborhood:F,address:Ie,create_default_sectors:N,corporate_template:_e==="SEDE"?N:!1}):G==="EDIT_UNIT"&&l?await x(l.id,{name:ge,code:Se,unit_type:_e,neighborhood:F,address:Ie}):G==="DELETE_UNIT"&&l?await H(l.id,{target_unit_id:Q?Number(Q):void 0}):G==="CREATE_SECTOR"&&l?await $(l.id,{name:je,code:Oe,room_theme:ze,floor_level:Number(It||1),auto_size:an,...an?{}:{width_3d:Number(at||9),depth_3d:Number(Je||5)},...At?{}:{bounds_x:pt===""?void 0:Number(pt),bounds_z:jt===""?void 0:Number(jt)}}):G==="EDIT_SECTOR"&&d?await T(d.id,{name:je,code:Oe,room_theme:ze,floor_level:Number(It||1),width_3d:Number(at||9),depth_3d:Number(Je||5),bounds_x:pt===""?void 0:Number(pt),bounds_z:jt===""?void 0:Number(jt)}):G==="DELETE_SECTOR"&&d&&await O(d.id,{target_sector_id:Mt?Number(Mt):void 0}),m()}catch(Ve){ne((Ve==null?void 0:Ve.message)||"Não foi possível concluir a operação.")}finally{R(!1)}},Ar=G==="EDIT_SECTOR"||G==="DELETE_SECTOR",Xr={CREATE_UNIT:"Cadastrar Nova Unidade de Saúde",EDIT_UNIT:`Editar Unidade — ${pe((l==null?void 0:l.name)||"")}`,DELETE_UNIT:`Excluir Unidade — ${pe((l==null?void 0:l.name)||"")}`,CREATE_SECTOR:`Novo Setor em ${pe((l==null?void 0:l.name)||"Unidade")}`,EDIT_SECTOR:`Editar Setor — ${pe((d==null?void 0:d.name)||"")}`,DELETE_SECTOR:`Excluir Setor — ${pe((d==null?void 0:d.name)||"")}`}[G];return r.jsx(hv,{onClick:()=>!E&&m(),children:r.jsxs(mv,{onClick:q=>q.stopPropagation(),role:"dialog","aria-modal":"true",children:[r.jsxs(gv,{children:[r.jsxs("div",{children:[r.jsxs("div",{className:"m-kicker",children:["ESTRUTURA DA REDE // ",l?pe(l.code):"RMM"]}),r.jsx("div",{className:"m-title",children:Xr})]}),r.jsx(xv,{type:"button",onClick:()=>!E&&m(),title:"Fechar",children:"✕"})]}),Ar?r.jsxs(Im,{children:[r.jsx(ii,{type:"button",$active:G==="EDIT_SECTOR",onClick:()=>zt("EDIT_SECTOR"),children:"Editar Setor"}),r.jsx(ii,{type:"button",$danger:!0,$active:G==="DELETE_SECTOR",onClick:()=>zt("DELETE_SECTOR"),children:"Excluir Setor"})]}):r.jsxs(Im,{children:[r.jsx(ii,{type:"button",$active:G==="CREATE_UNIT",onClick:()=>zt("CREATE_UNIT"),children:"+ Nova Unidade"}),l&&r.jsxs(r.Fragment,{children:[r.jsx(ii,{type:"button",$active:G==="CREATE_SECTOR",onClick:()=>zt("CREATE_SECTOR"),children:"+ Novo Setor"}),r.jsx(ii,{type:"button",$active:G==="EDIT_UNIT",onClick:()=>zt("EDIT_UNIT"),children:"Editar Unidade"}),r.jsx(ii,{type:"button",$danger:!0,$active:G==="DELETE_UNIT",onClick:()=>zt("DELETE_UNIT"),children:"Excluir Unidade"})]})]}),r.jsxs(yv,{onSubmit:ur,children:[fe&&r.jsx(fa,{$tone:"danger",children:fe}),(G==="CREATE_UNIT"||G==="EDIT_UNIT")&&r.jsxs(r.Fragment,{children:[r.jsxs(ai,{$cols:"2fr 1fr",children:[r.jsxs(_n,{children:[r.jsx("label",{children:"Nome da Unidade de Saúde *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: USF Camela / UPA Ipojuca",value:ge,onChange:q=>{const Ve=q.target.value;ee(Ve),!Be&&G==="CREATE_UNIT"&&P($m(Ve,"UNI"))}})]}),r.jsxs(_n,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única"})]}),r.jsx("input",{type:"text",placeholder:"Ex: USF-CAM",value:Se,onChange:q=>{ye(!0),P(q.target.value.toUpperCase())}})]})]}),r.jsxs(ai,{$cols:"1fr 1fr",children:[r.jsxs(_n,{children:[r.jsx("label",{children:"Tipo de Estabelecimento"}),r.jsx("select",{value:_e,onChange:q=>J(q.target.value),children:pv.map(q=>r.jsx("option",{value:q.value,children:q.label},q.value))})]}),r.jsxs(_n,{children:[r.jsxs("label",{children:["Bairro / Distrito",r.jsx("span",{className:"hint",children:"Filtro da navbar"})]}),r.jsx("input",{type:"text",list:"rmm-ipojuca-neighborhoods",placeholder:"Ex: Camela, Nossa Senhora do Ó...",value:F,onChange:q=>Me(q.target.value)}),r.jsx("datalist",{id:"rmm-ipojuca-neighborhoods",children:B.map(q=>r.jsx("option",{value:q},q))})]})]}),r.jsxs(_n,{children:[r.jsx("label",{children:"Endereço / Referência"}),r.jsx("input",{type:"text",placeholder:"Ex: Av. Principal, próximo à praça central",value:Ie,onChange:q=>me(q.target.value)})]}),G==="CREATE_UNIT"&&r.jsxs(kd,{children:[r.jsx("input",{type:"checkbox",checked:N,onChange:q=>C(q.target.checked)}),r.jsx("span",{children:_e==="SEDE"?"Gerar planta empresarial pronta (2 andares · 8 salas corporativas: Recepção, Regulação, Vigilância, TI, Gabinete, Reuniões, Financeiro e RH)":"Criar planta inicial com 4 setores padrão (Recepção, Consultório, Farmácia e Adm)"})]}),G==="EDIT_UNIT"&&l&&X&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(45, 106, 79, 0.25)",background:"rgba(45, 106, 79, 0.05)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Edifício Empresarial (2 andares):"})," configura esta unidade como"," ",r.jsx("code",{children:"SEDE"})," e adiciona salas corporativas no 1º e 2º andar preservando setores que já possuem PCs."]}),r.jsx("button",{type:"button",disabled:E,onClick:async()=>{R(!0),ne("");try{await X(l.id),m()}catch(q){ne((q==null?void 0:q.message)||"Falha ao aplicar planta empresarial.")}finally{R(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #2D6A4F",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Aplicar planta 2 andares"})]}),G==="EDIT_UNIT"&&l&&(l.sectors||[]).length>=2&&se&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(51, 65, 85, 0.22)",background:"rgba(51, 65, 85, 0.04)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Balancear corredores da planta:"})," redistribui automaticamente as"," ",(l.sectors||[]).length," salas em corredores simétricos (com galeria de ligação em 1ª Pessoa), preservando todos os computadores e nomes."]}),r.jsx("button",{type:"button",disabled:E,"data-modal-reorganize":"true",onClick:async()=>{R(!0),ne("");try{await se(l.id),m()}catch(q){ne((q==null?void 0:q.message)||"Falha ao reorganizar corredores da planta.")}finally{R(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #334155",background:"#FFFFFF",color:"#242925",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Reorganizar corredores"})]})]}),G==="DELETE_UNIT"&&l&&r.jsxs(r.Fragment,{children:[Xt.length===0?r.jsxs(fa,{$tone:"danger",children:["Esta é a única unidade ativa no painel. Crie outra unidade antes de excluir"," ",r.jsx("strong",{children:pe(l.name)}),"."]}):r.jsxs(fa,{$tone:"warning",children:["A unidade ",r.jsx("strong",{children:pe(l.name)})," possui"," ",r.jsxs("strong",{children:[(l.sectors||[]).length," setor(es)"]})," e"," ",r.jsxs("strong",{children:[Gn," computador(es)"]})," vinculados. Esta ação remove permanentemente a unidade e todos os seus setores."]}),Xt.length>0&&Gn>0&&r.jsxs(_n,{children:[r.jsx("label",{children:"Realocar computadores existentes para qual unidade?"}),r.jsx("select",{value:Q,onChange:q=>w(q.target.value),required:!0,children:Xt.map(q=>r.jsxs("option",{value:q.id,children:["[",q.code,"] ",pe(q.name)]},q.id))})]})]}),(G==="CREATE_SECTOR"||G==="EDIT_SECTOR")&&r.jsxs(r.Fragment,{children:[r.jsxs(ai,{$cols:"2fr 1fr",children:[r.jsxs(_n,{children:[r.jsx("label",{children:"Nome do Setor *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: Sala de Vacina, Consultório 02, CPD",value:je,onChange:q=>{const Ve=q.target.value;he(Ve),!Y&&G==="CREATE_SECTOR"&&be($m(Ve,"SETOR"))}})]}),r.jsxs(_n,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única na unidade"})]}),r.jsx("input",{type:"text",placeholder:"Ex: VAC-01",value:Oe,onChange:q=>{ue(!0),be(q.target.value.toUpperCase())}})]})]}),r.jsx(ai,{$cols:"1fr",children:r.jsxs(_n,{children:[r.jsxs("label",{children:["Pavimento (Andar)",r.jsx("span",{className:"hint",children:"Permite prédios empresariais de 2+ andares"})]}),r.jsx("select",{value:It,onChange:q=>St(Number(q.target.value)),children:fv.map(q=>r.jsx("option",{value:q.value,children:q.label},q.value))})]})}),r.jsxs(_n,{children:[r.jsxs("label",{children:["Estilo do Ambiente & Mobiliário 3D",r.jsx("span",{className:"hint",children:"Salas empresariais ou clínicas"})]}),r.jsx(bv,{children:((l==null?void 0:l.unit_type)==="SEDE"?Nd:[...Nd.filter(q=>q.group==="CLINIC"),...Nd.filter(q=>q.group==="CORP")]).map(q=>r.jsxs(vv,{type:"button",$selected:ze===q.value,onClick:()=>qe(q.value),children:[r.jsx("div",{className:"t-code",children:q.value}),r.jsx("div",{className:"t-name",children:q.label}),r.jsx("div",{className:"t-desc",children:q.desc})]},q.value))})]}),r.jsx(Sv,{type:"button",onClick:()=>Ge(q=>!q),children:Te?"▾ Ocultar layout e medidas 3D":"▸ Layout e medidas 3D (Avançado)"}),Te&&r.jsxs(wv,{children:[G==="CREATE_SECTOR"&&r.jsxs(kd,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:At,onChange:q=>Wt(q.target.checked)}),r.jsx("span",{children:"Posicionar automaticamente no próximo espaço livre da planta (sem colisão)"})]}),G==="CREATE_SECTOR"&&r.jsxs(kd,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:an,onChange:q=>U(q.target.checked)}),r.jsx("span",{children:"Tamanho automático — a sala assume a medida predominante da unidade e encaixa na malha existente"})]}),r.jsxs(ai,{$cols:"repeat(2, 1fr)",children:[r.jsxs(_n,{children:[r.jsx("label",{children:"Largura da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"4",max:"24",value:at,disabled:G==="CREATE_SECTOR"&&an,onChange:q=>Cn(q.target.value)})]}),r.jsxs(_n,{children:[r.jsx("label",{children:"Profundidade da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"3.5",max:"16",value:Je,disabled:G==="CREATE_SECTOR"&&an,onChange:q=>Vt(q.target.value)})]})]}),(!At||G==="EDIT_SECTOR")&&r.jsxs(ai,{$cols:"repeat(2, 1fr)",children:[r.jsxs(_n,{children:[r.jsx("label",{children:"Posição X Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:pt,placeholder:"-4.5, 4.5, 13.5...",onChange:q=>$t(q.target.value)})]}),r.jsxs(_n,{children:[r.jsx("label",{children:"Posição Z Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:jt,placeholder:"-3.5 (Norte) ou 3.5 (Sul)",onChange:q=>wn(q.target.value)})]})]})]})]}),G==="DELETE_SECTOR"&&d&&r.jsxs(r.Fragment,{children:[Tt.length===0&&Nt>0?r.jsxs(fa,{$tone:"danger",children:["O setor ",r.jsx("strong",{children:pe(d.name)})," é o único setor desta unidade e contém ",r.jsxs("strong",{children:[Nt," computador(es)"]}),". Crie outro setor antes de excluí-lo para permitir a transferência."]}):r.jsxs(fa,{$tone:"warning",children:["Confirma a exclusão do setor"," ",r.jsx("strong",{children:pe(d.name)})," (",d.code,") da unidade ",r.jsx("strong",{children:pe((l==null?void 0:l.name)||"")}),"?",Nt>0?` Os ${Nt} computador(es) alocados serão transferidos para o setor selecionado abaixo.`:" Este setor não possui computadores alocados."]}),Tt.length>0&&Nt>0&&r.jsxs(_n,{children:[r.jsx("label",{children:"Transferir computadores deste setor para:"}),r.jsx("select",{value:Mt,onChange:q=>pn(q.target.value),required:!0,children:Tt.map(q=>r.jsxs("option",{value:q.id,children:["[",q.code,"] ",pe(q.name)]},q.id))})]})]}),r.jsxs(jv,{children:[r.jsx(Am,{type:"button",onClick:()=>!E&&m(),disabled:E,children:"Cancelar"}),r.jsx(Am,{type:"submit",$variant:G==="DELETE_UNIT"||G==="DELETE_SECTOR"?"danger":"primary",disabled:E||G==="DELETE_UNIT"&&Xt.length===0||G==="DELETE_SECTOR"&&Tt.length===0&&Nt>0,children:E?"Processando...":G==="CREATE_UNIT"?"Criar Unidade":G==="EDIT_UNIT"?"Salvar Unidade":G==="DELETE_UNIT"?"Confirmar Exclusão da Unidade":G==="CREATE_SECTOR"?"Criar Setor 3D":G==="EDIT_SECTOR"?"Salvar Setor":"Confirmar Exclusão do Setor"})]})]})]})})}const Xl=.38,Tm=.35,Pg=1.24,kv=.18,_v=3.25;function $r(e){const o=Math.round(Number((e==null?void 0:e.floor_level)||1));return!Number.isFinite(o)||o<1?1:Math.min(5,o)}function Mg(e=1){return(Math.max(1,Math.round(Number(e||1))||1)-1)*_v}function li(e=[]){const o=new Set;for(const i of e)o.add($r(i));return o.size===0?[1]:Array.from(o).sort((i,l)=>i-l)}function zg(e){const o=Number(e.bounds_x||0),i=Number(e.bounds_z||0),l=Number(e.width_3d||9),d=Number(e.depth_3d||5),p=l/2,m=d/2,g=$r(e);return{id:Number(e.id),name:e.name||e.code||`Setor ${e.id}`,roomTheme:String(e.room_theme||"").trim().toUpperCase(),floorLevel:g,floorY:Mg(g),bx:o,bz:i,w:l,d,hw:p,hd:m,x0:o-p,x1:o+p,z0:i-m,z1:i+m}}function Sa(e,o,i,l){return Math.min(o,l)-Math.max(e,i)}function _d(e,o,i=[]){const l=i.map(([m,g])=>[Math.max(e,m),Math.min(o,g)]).filter(([m,g])=>g-m>.04).sort((m,g)=>m[0]-g[0]),d=[];let p=e;for(const[m,g]of l)m-p>.04&&d.push([p,m]),p=Math.max(p,g);return o-p>.04&&d.push([p,o]),d}function Lg(e=[],o=1){var K;if(!e.length)return{boxes:[],neighborsBySector:new Map,horizontalBands:[],transversalBands:[],corridorBands:[],doors:[],doorBySector:new Map,hasLayoutWarning:!1,layoutWarningReason:""};const i=e.map(zg),l=((K=i[0])==null?void 0:K.floorLevel)||Number(o||1),d=new Map;for(const E of i){let R=!1,fe=!1,ne=!1,ge=!1;for(const ee of i)ee.id!==E.id&&(Sa(E.x0,E.x1,ee.x0,ee.x1)>Tm&&(Math.abs(ee.z1-E.z0)<Xl&&(R=!0),Math.abs(ee.z0-E.z1)<Xl&&(fe=!0)),Sa(E.z0,E.z1,ee.z0,ee.z1)>Tm&&(Math.abs(ee.x1-E.x0)<Xl&&(ne=!0),Math.abs(ee.x0-E.x1)<Xl&&(ge=!0)));d.set(E.id,{north:R,south:fe,west:ne,east:ge})}const p=[...i].sort((E,R)=>E.bz-R.bz||E.bx-R.bx),m=[];for(const E of p){let R=m.find(fe=>Math.abs(fe.bz-E.bz)<.45);R||(R={bz:E.bz,z0:E.z0,z1:E.z1,x0:E.x0,x1:E.x1,boxes:[]},m.push(R)),R.boxes.push(E),R.z0=Math.min(R.z0,E.z0),R.z1=Math.max(R.z1,E.z1),R.x0=Math.min(R.x0,E.x0),R.x1=Math.max(R.x1,E.x1)}m.sort((E,R)=>E.z0-R.z0);const g=i.reduce((E,R)=>Math.min(E,R.x0),1/0),x=[];for(let E=0;E<m.length-1;E+=1){const R=m[E],fe=m[E+1],ne=fe.z0-R.z1;ne>=.8&&x.push({kind:"horizontal",x0:Math.min(R.x0,fe.x0),x1:Math.max(R.x1,fe.x1),z0:R.z1,z1:fe.z0,width:ne,isOpenNorthEdge:!1,isOpenSouthEdge:!1})}const H=x.length>0?Math.min(2.8,Math.max(1.8,x[0].width)):i.some(E=>E.w>=10)?2.2:2;if(m.length>=2)for(let E=0;E<m.length;E+=1){const R=m[E];if(x.some(ee=>Math.abs(R.z0-ee.z1)<.55||Math.abs(R.z1-ee.z0)<.55))continue;const ne=E>0&&Math.abs(R.z0-m[E-1].z1)<.55,ge=E<m.length-1&&Math.abs(m[E+1].z0-R.z1)<.55;ne&&!ge?x.push({kind:"horizontal",x0:Math.min(g,R.x0),x1:R.x1,z0:R.z1,z1:R.z1+H,width:H,isOpenNorthEdge:!1,isOpenSouthEdge:!0}):ge&&!ne&&x.push({kind:"horizontal",x0:Math.min(g,R.x0),x1:R.x1,z0:R.z0-H,z1:R.z0,width:H,isOpenNorthEdge:!0,isOpenSouthEdge:!1})}x.sort((E,R)=>E.z0-R.z0),x.forEach((E,R)=>{E.index=R,x.length===1?E.label=l>1?`Corredor ${l}º Andar`:"Corredor Central":E.label=l>1?`Corredor ${R+1} (${l}º Andar)`:`Corredor ${R+1}`});const $=i.some(E=>{const R=d.get(E.id);return(R==null?void 0:R.north)&&(R==null?void 0:R.south)}),T=[];if(x.length>=2||x.length>=1&&$){const E=Math.min(2.5,Math.max(2,H));for(const ne of x)ne.x0=Math.min(ne.x0,g);let R=Math.min(...x.map(ne=>ne.z0)),fe=Math.max(...x.map(ne=>ne.z1));if($)for(const ne of i){const ge=d.get(ne.id);ge!=null&&ge.north&&(ge!=null&&ge.south)&&(R=Math.min(R,ne.z0),fe=Math.max(fe,ne.z1))}T.push({kind:"transversal",index:0,label:l>1?`Galeria de Circulação (${l}º Andar)`:"Galeria de Circulação",x0:g-E,x1:g,z0:R,z1:fe,width:E})}const O=[...x,...T],X=[],se=new Map;for(const E of i){const R=d.get(E.id)||{north:!1,south:!1,west:!1};let fe=null;for(const ne of x)if(!(Sa(E.x0,E.x1,ne.x0,ne.x1)<.5)){if(!R.south){const ge=Math.abs(E.z1-ne.z0);ge<.6&&(!fe||ge<fe.distance)&&(fe={distance:ge,side:"north",wallSide:"south",x:(E.x0+E.x1)/2,z:E.z1,corridorIndex:ne.index})}if(!R.north){const ge=Math.abs(E.z0-ne.z1);ge<.6&&(!fe||ge<fe.distance)&&(fe={distance:ge,side:"south",wallSide:"north",x:(E.x0+E.x1)/2,z:E.z0,corridorIndex:ne.index})}}if(!fe&&!R.west&&T.length>0){const ne=T[0];Math.abs(E.x0-ne.x1)<.6&&Sa(E.z0,E.z1,ne.z0,ne.z1)>Pg&&(fe={distance:Math.abs(E.x0-ne.x1),side:"east",wallSide:"west",x:E.x0,z:(E.z0+E.z1)/2,corridorIndex:-1})}if(fe){const ne={id:E.id,x:fe.x,z:fe.z,side:fe.side,wallSide:fe.wallSide,corridorIndex:fe.corridorIndex};X.push(ne),se.set(E.id,ne)}}let ae=!1,G="";if($)ae=!0,G="Há salas empilhadas sem corredor entre elas neste pavimento.";else if(i.length>=2&&X.length<i.length)ae=!0,G="Algumas salas estão sem acesso direto a um corredor.";else if(i.length>=4)for(const E of x){const R=X.filter(ne=>ne.corridorIndex===E.index&&ne.wallSide==="south").length,fe=X.filter(ne=>ne.corridorIndex===E.index&&ne.wallSide==="north").length;if(Math.abs(R-fe)>=2){ae=!0,G="Os lados do corredor estão desbalanceados neste pavimento.";break}}return{boxes:i,neighborsBySector:d,horizontalBands:x,transversalBands:T,corridorBands:O,doors:X,doorBySector:se,hasLayoutWarning:ae,layoutWarningReason:G}}function Mw(e=[],o=null,i=null,l=1){const d=Math.max(1,Math.round(Number(l||1))||1),p=e.filter(P=>$r(P)===d),m=p.length>0?p:e,g=Mg(d),x=Lg(m,d),{boxes:H,horizontalBands:$,transversalBands:T,corridorBands:O,doors:X,doorBySector:se}=x,ae=[],G=new Map,K=kv/2,E=Pg/2,R=(P,Be,ye,_e)=>{Be-P>.04&&_e-ye>.04&&ae.push({minX:P,maxX:Be,minZ:ye,maxZ:_e})};for(const P of H){const Be=se.get(P.id)||null,ye=(Be==null?void 0:Be.wallSide)||null,_e=ye==="south",J=ye==="north",F=ye==="west";if(J){const Q=Be.x;R(P.x0,Q-E,P.z0-K,P.z0+K),R(Q+E,P.x1,P.z0-K,P.z0+K)}else R(P.x0,P.x1,P.z0-K,P.z0+K);if(_e){const Q=Be.x;R(P.x0,Q-E,P.z1-K,P.z1+K),R(Q+E,P.x1,P.z1-K,P.z1+K)}else R(P.x0,P.x1,P.z1-K,P.z1+K);if(F){const Q=Be.z;R(P.x0-K,P.x0+K,P.z0,Q-E),R(P.x0-K,P.x0+K,Q+E,P.z1)}else R(P.x0-K,P.x0+K,P.z0,P.z1);R(P.x1-K,P.x1+K,P.z0,P.z1);const Me=P.roomTheme==="MEET";let Ie=P.bx,me=P.bz,N=P.bx,C=P.bz;F?(Ie=P.x0+Math.min(1.02,P.w*.2),me=P.bz,N=P.bx+P.w*.25,C=P.bz):J?(Ie=Be?Be.x:P.bx,me=P.z0+Math.min(1.02,P.d*.22),N=Me?P.bx:Ie,C=P.bz+P.d*.28):(Ie=Be?Be.x:P.bx,me=P.z1-Math.min(1.02,P.d*.22),N=Me?P.bx:Ie,C=P.bz-P.d*.28),G.set(P.id,{sectorId:P.id,name:P.name,floorLevel:P.floorLevel,floorY:P.floorY,doorWallSide:ye,entry:[Ie,P.floorY+1.62,me],lookAt:[N,P.floorY+1.32,C],box:P})}const fe=T[0]||null;for(const P of $){!!fe&&Math.abs(P.x0-fe.x1)<.45&&Sa(P.z0,P.z1,fe.z0,fe.z1)>.6||R(P.x0-K,P.x0+K,P.z0,P.z1),R(P.x1-K,P.x1+K,P.z0,P.z1);const ye=H.filter(J=>Math.abs(J.z1-P.z0)<.45).map(J=>[J.x0,J.x1]);for(const[J,F]of _d(P.x0,P.x1,ye))R(J,F,P.z0-K,P.z0+K);const _e=H.filter(J=>Math.abs(J.z0-P.z1)<.45).map(J=>[J.x0,J.x1]);for(const[J,F]of _d(P.x0,P.x1,_e))R(J,F,P.z1-K,P.z1+K)}for(const P of T){R(P.x0-K,P.x0+K,P.z0,P.z1),R(P.x0,P.x1,P.z0-K,P.z0+K),R(P.x0,P.x1,P.z1-K,P.z1+K);const Be=[...$.filter(ye=>Math.abs(ye.x0-P.x1)<.45).map(ye=>[ye.z0,ye.z1]),...H.filter(ye=>Math.abs(ye.x0-P.x1)<.45).map(ye=>[ye.z0,ye.z1])];for(const[ye,_e]of _d(P.z0,P.z1,Be))R(P.x1-K,P.x1+K,ye,_e)}let ne=1/0,ge=-1/0,ee=1/0,Se=-1/0;for(const P of H)ne=Math.min(ne,P.x0),ge=Math.max(ge,P.x1),ee=Math.min(ee,P.z0),Se=Math.max(Se,P.z1);for(const P of O)ne=Math.min(ne,P.x0),ge=Math.max(ge,P.x1),ee=Math.min(ee,P.z0),Se=Math.max(Se,P.z1);return Number.isFinite(ne)||(ne=-9,ge=9,ee=-6,Se=6),{floorLevel:d,baseY:g,topology:x,horizontalBands:$,transversalBands:T,corridorBands:O,doors:X,wallColliders:ae,roomEntries:G,roomBoxes:H,walkBounds:{minX:ne+.32,maxX:ge-.32,minZ:ee+.32,maxZ:Se-.32}}}function zw(e,o,i=[],l=[],d=null){const p=d!=null?i.filter(m=>$r(m)===Number(d)):i;for(const m of p){const g=zg(m);if(e>=g.x0&&e<=g.x1&&o>=g.z0&&o<=g.z1)return{type:"SECTOR",sectorId:g.id,name:g.name,floorLevel:g.floorLevel}}for(const m of l)if(e>=m.x0&&e<=m.x1&&o>=m.z0&&o<=m.z1)return{type:"CORRIDOR",sectorId:null,name:m.label||(d&&Number(d)>1?`Corredor ${d}º Andar`:"Corredor Central"),floorLevel:Number(d||1)};return{type:"EXTERIOR",sectorId:null,name:"Área Externa",floorLevel:Number(d||1)}}const Ev=As(()=>Rs(()=>import("./DigitalTwin3D-QQZFY6pr.js"),__vite__mapDeps([0,1])).then(e=>({default:e.DigitalTwin3D}))),Cv=As(()=>Rs(()=>import("./ModelShowcase-CUQk0DzI.js"),__vite__mapDeps([2,1]))),$v=As(()=>Rs(()=>import("./InventoryView-B6EG6Onv.js"),[]).then(e=>({default:e.InventoryView}))),Rv=As(()=>Rs(()=>import("./MonitoringAuditView-Cz9-9CGX.js"),__vite__mapDeps([3,4])).then(e=>({default:e.MonitoringAuditView}))),Iv=As(()=>Rs(()=>import("./SettingsView-EG5zWuNM.js"),__vite__mapDeps([5,4])).then(e=>({default:e.SettingsView}))),Av=As(()=>Rs(()=>import("./NetworkOverviewView-zNiVR_qM.js"),[]).then(e=>({default:e.NetworkOverviewView}))),Tv=As(()=>Rs(()=>import("./MessagesInboxView-FqxySPHk.js"),[])),Pm={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão",DEMO:"Teste (Demo)"};function Qd(e){return String(e||"Operador").replace(/\s*\((Admin\s*N2|Suporte\s*N1|Tech\s*N1|Gest[aã]o|Viewer|Teste|Demo)\)\s*$/i,"").trim()}function Mm(e){const o=Qd(e).split(/\s+/).filter(Boolean);return o.length===0?"TI":o.length===1?o[0].slice(0,2).toUpperCase():`${o[0][0]}${o[o.length-1][0]}`.toUpperCase()}const Pv=k.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 10;
  display: flex;
  flex-direction: column;
`,Mv=k.header`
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
`,zv=k.nav`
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
`,ci=k.button`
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
`,Lv=k.main`
  pointer-events: auto;
  flex: 1;
  min-height: 0;
  overflow-y: ${({$lockScroll:e})=>e?"hidden":"auto"};
  overflow-x: hidden;
  background: ${({theme:e})=>e.colors.bgCanvas};

  @media (max-width: 767px) {
    padding-bottom: calc(58px + env(safe-area-inset-bottom, 0px));
  }
`,Ov=k.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,zm=k.div`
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
`,Ed=k.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({$color:e})=>e||"#2D6A4F"};
  display: inline-block;
  flex-shrink: 0;
`,Fv=k.nav`
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 6px;
`;k.div`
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
`;const Dv=k.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;

  @media (max-width: 560px) {
    display: none;
  }
`;k.button`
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
`;const ha=k.button`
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
`,Bv=k.div`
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
`,Hv=k.button`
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
`,Uv=k.div`
  position: fixed;
  inset: 0;
  z-index: 80;
  background: rgba(15, 23, 42, 0.36);
  backdrop-filter: blur(2px);
  display: flex;
  justify-content: flex-end;
  pointer-events: auto;
`,Wv=k.aside`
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
`,_r=k.button`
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
`,Vv=k.nav`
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
`,ma=k.button`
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
`,js=k.span`
  width: 1px;
  height: 20px;
  background: ${({theme:e})=>e.colors.borderSubtle};
  display: inline-block;
  flex-shrink: 0;

  @media (max-width: 1023px) {
    display: none;
  }
`,Gv=k.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 3px 4px 3px 5px;
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};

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
  }

  .u-meta {
    display: flex;
    flex-direction: column;
    line-height: 1.15;
    padding-right: 4px;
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

  @media (max-width: 1260px) {
    gap: 4px;
    padding: 3px;

    .u-meta {
      display: none;
    }
  }
`,qv=k.div`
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
`,Kv=k.div`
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
`,Yv=k.div`
  display: none;

  @media (max-width: 1023px) {
    display: block;
    position: fixed;
    inset: 52px 0 0 0;
    z-index: 53;
    background: rgba(15, 23, 42, 0.28);
    pointer-events: auto;
  }
`,Qv=k.button`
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
`,Xv=k.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  pointer-events: none;
  flex-shrink: 0;
`,Jv=k.div`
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
`,Zv=k.button`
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
`,ew=k.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px solid rgba(30, 36, 32, 0.07);
`,Cd=k.button`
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
`,tw=k.div`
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
`,En=k.button`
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
`,nw=k.div`
  flex: 1;
  min-height: 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  pointer-events: none;
  overflow: hidden;
`,rw=k.button`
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
`,ow=k.aside`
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
`,$d=k.section`
  padding: 14px 16px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};

  &:last-child {
    border-bottom: none;
  }
`,Rd=k.div`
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
`,sw=k.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
`,Jl=k.div`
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
`,Id=k.button`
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
`,ga=k.button`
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
`,iw=k.div`
  display: flex;
  flex-direction: column;
`,aw=k.div`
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
`,lw=k.button`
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
`,Lm=k.p`
  font-size: 0.76rem;
  color: ${({theme:e})=>e.colors.textSecondary};
  line-height: 1.45;
`,cw=k.div`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;
`,uw=k.button`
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
`,dw=k.footer`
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
`,pw=k.div`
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
`,fw=k.button`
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
`,hw=k.div`
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,mw=k.div`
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
`,gw=k.button`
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
`,xw=k.button`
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
`,Xd=k.div`
  position: fixed;
  inset: 0;
  background: ${({theme:e})=>e.colors.bgCanvas};
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,yw=k.aside`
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
`,Om=86400;function Ad(e,o){if(!e)return{isInactive24h:!1,mode:null,seconds:0};const i=e.health_status==="OFFLINE",l=e.last_seen_at?Math.max(0,Math.floor((o-new Date(e.last_seen_at).getTime())/1e3)):0,d=Math.max(0,Math.floor(Number(e.idle_seconds||0)));return i&&l>=Om?{isInactive24h:!0,mode:"OFFLINE",seconds:l}:!i&&d>=Om?{isInactive24h:!0,mode:"IDLE",seconds:d}:{isInactive24h:!1,mode:null,seconds:i?l:d}}function ui(e){const o=Math.max(0,Math.floor(Number(e||0)));if(o<60)return`${o}s`;const i=Math.floor(o/60);if(i<60)return`${i}m`;const l=Math.floor(i/60);return l<24?`${l}h ${i%60}m`:`${Math.floor(l/24)}d ${l%24}h`}const Jd="rmm.authToken";function Fm(){try{return window.sessionStorage.getItem(Jd)||null}catch{return null}}function Td(e){try{e?window.sessionStorage.setItem(Jd,e):window.sessionStorage.removeItem(Jd)}catch{}}function bw(){const e=v.useMemo(()=>{const o=new URLSearchParams(window.location.search);return o.get("showcase")!=="1"?null:{angle:o.get("angle")||"iso"}},[]);return e?r.jsxs(oc,{theme:de,children:[r.jsx(sc,{}),r.jsx(v.Suspense,{fallback:r.jsx(Xd,{children:"Carregando cena de homologação 3D..."}),children:r.jsx(Cv,{angle:e.angle})})]}):r.jsx(vw,{})}function vw(){var Pa,Ma,za,zs,La,Oa,Fa,Ci,Da,Ba,Ha,Ua,Wa,Va,Ga,Ls,Po,qa,$i,Ri,Ii,Ai,Ti,uo,Ka;const[e,o]=v.useState({token:null,user:null,checking:!0}),[i,l]=v.useState(""),[d,p]=v.useState({open:!1,busy:!1,resultMsg:""}),[m,g]=v.useState([]),[x,H]=v.useState(1),[$,T]=v.useState([]),[O,X]=v.useState("MAP"),[se,ae]=v.useState(null),[G,K]=v.useState(null),[E,R]=v.useState(null),[fe,ne]=v.useState(null),[ge,ee]=v.useState(null),[Se,P]=v.useState(null),[Be,ye]=v.useState(null),[_e,J]=v.useState(null),[F,Me]=v.useState(null),[Ie,me]=v.useState(null),[N,C]=v.useState([]),[Q,w]=v.useState([]),[B,je]=v.useState([]),[he,Oe]=v.useState(!1),[be,Y]=v.useState("ISO"),[ue,ze]=v.useState("ALL"),[qe,It]=v.useState(0),St=v.useRef(be);St.current=be;const[At,Wt]=v.useState(()=>{var h;try{const I=window.localStorage.getItem("rmm.twinQuality");if(I==="FAST"||I==="BALANCED"||I==="HIGH")return I;const y=Number(((h=window.navigator)==null?void 0:h.hardwareConcurrency)||8);return y<=2?"FAST":y<=4?"BALANCED":"HIGH"}catch{return"BALANCED"}}),[an,U]=v.useState(()=>{try{return window.localStorage.getItem("pulso_rmm_map_label_mode")==="HOST"?"HOST":"USER"}catch{return"USER"}}),Te=v.useCallback(h=>{const I=h==="HOST"?"HOST":"USER";U(I);try{window.localStorage.setItem("pulso_rmm_map_label_mode",I)}catch{}},[]),[Ge,pt]=v.useState("ALL"),[$t,jt]=v.useState(null),[wn,at]=v.useState(0),[Cn,Je]=v.useState(0),[Vt,Mt]=v.useState([]),[pn,Xt]=v.useState([]),[Tt,Nt]=v.useState(0),[Gn,cr]=v.useState(0),[Ir,zt]=v.useState(0),[ur,Ar]=v.useState(0),[Xr,et]=v.useState(0),[q,Ve]=v.useState(null),[ot,Eo]=v.useState(null),[Jt,Tr]=v.useState({latestId:0,ids:[]}),[qn,dr]=v.useState(null),[Pr,pr]=v.useState("TARIFF"),[Mr,Jr]=v.useState({}),[Kn,kt]=v.useState(null),[Ln,Yn]=v.useState(null),[Zr,fr]=v.useState(null),[Sn,hr]=v.useState(null),[rs,lt]=v.useState(null),[On,W]=v.useState(!1),[os,mr]=v.useState(()=>{try{return window.innerWidth>1023}catch{return!0}}),[eo,Co]=v.useState(()=>{try{const h=window.localStorage.getItem("rmm.topControlsCollapsed");return h==="0"||h==="1"?h==="1":window.innerWidth<=767}catch{return!1}}),[Lt,to]=v.useState(""),[fn,ct]=v.useState(()=>{try{const h=window.localStorage.getItem("rmm.dockCollapsed");return h==="0"||h==="1"?h==="1":window.innerWidth<=1023||window.innerHeight<=640}catch{return!1}}),[hn,zr]=v.useState(()=>{try{const h=window.localStorage.getItem("rmm.leftRailCollapsed");return h==="0"||h==="1"?h==="1":window.innerWidth<=1366}catch{return!1}}),no=v.useRef(x),Zt=v.useRef(_e),$o=v.useRef(null),Lr=v.useRef(((Pa=e.user)==null?void 0:Pa.role)||null);v.useEffect(()=>{var h;Lr.current=((h=e.user)==null?void 0:h.role)||null},[(Ma=e.user)==null?void 0:Ma.role]),v.useEffect(()=>{no.current=x},[x]),v.useEffect(()=>{Zt.current=_e},[_e]),v.useEffect(()=>{var h;$o.current=(h=Ie==null?void 0:Ie.machine)!=null&&h.id?Number(Ie.machine.id):null},[(za=Ie==null?void 0:Ie.machine)==null?void 0:za.id]);const[Qn,Ot]=v.useState(()=>{try{return window.localStorage.getItem("rmm.neighborhoodFilter")||"ALL"}catch{return"ALL"}});v.useEffect(()=>{try{window.localStorage.setItem("rmm.neighborhoodFilter",Qn||"ALL")}catch{}},[Qn]),v.useEffect(()=>{try{window.localStorage.setItem("rmm.dockCollapsed",fn?"1":"0")}catch{}},[fn]),v.useEffect(()=>{try{window.localStorage.setItem("rmm.topControlsCollapsed",eo?"1":"0")}catch{}},[eo]),v.useEffect(()=>{try{window.localStorage.setItem("rmm.leftRailCollapsed",hn?"1":"0")}catch{}},[hn]);const[gr,mn]=v.useState(Date.now()),[ro,ji]=v.useState(()=>Date.now()),[ss,Ro]=v.useState({furniture:!0,labels:!0}),[Xn,Fn]=v.useState({isOpen:!1,mode:"CREATE_UNIT",targetSector:null}),Dn=v.useCallback((h="")=>{const I=Fm();I&&Re.logout(I),Td(null),o({token:null,user:null,checking:!1}),Oe(!1),g([]),T([]),X("MAP"),me(null),C([]),je([]),l(h)},[]),Io=v.useCallback(async()=>{if(e.token)try{await Re.downloadAgentInstaller(e.token)}catch(h){(h==null?void 0:h.status)===401&&Dn("Sua sessão expirou. Faça login novamente.")}},[e.token,Dn]),Ni=v.useCallback(async(h,I)=>{const y=await Re.login(h,I);return Td(y.token),l(""),o({token:y.token,user:y.user,checking:!1}),y},[]);v.useEffect(()=>{const h=Fm();if(!h){o({token:null,user:null,checking:!1});return}Re.getMe(h).then(I=>{o({token:h,user:I.user,checking:!1})}).catch(()=>{Td(null),o({token:null,user:null,checking:!1})})},[]);const xr=((zs=e.user)==null?void 0:zs.role)==="ADMIN_N2"||((La=e.user)==null?void 0:La.role)==="TECH_N1",$n=(h,I=null)=>{Fn({isOpen:!0,mode:h,targetSector:I})},is=()=>{Fn(h=>({...h,isOpen:!1}))};v.useEffect(()=>{const h=setInterval(()=>mn(Date.now()),1e3),I=setInterval(()=>ji(Date.now()),3e4);return()=>{clearInterval(h),clearInterval(I)}},[]);const Jn=h=>{Ro(I=>({...I,[h]:!I[h]}))},Zn=v.useRef(null),oo=v.useRef(0),Xe=v.useRef(0),so=v.useCallback(h=>{h&&(Zn.current&&clearTimeout(Zn.current),Zn.current=setTimeout(()=>{Zn.current=null,Re.getUnits(h).then(I=>g(I.units||[])).catch(()=>{})},2500))},[]),st=v.useCallback(async(h,I,y,{forceHeavy:z=!1}={})=>{try{const V=z||Date.now()-Xe.current>=6e4,[xe,we,nn,Ft,Dt,Br,Hr,Mo]=await Promise.all([Re.getUnits(h),Re.getMachines(h),V?Re.getTaskCatalog(h):Promise.resolve(null),Re.getAlerts(h),Re.getNetworkDevices(h).catch(()=>({devices:[],open_alerts:[]})),V?Re.getEnergyOverview(h,{days:30}).catch(()=>null):Promise.resolve(null),V?Re.getHealthThresholds(h).catch(()=>null):Promise.resolve(null),Lr.current==="ADMIN_N2"?Re.getInventoryChanges(h,{category:"HARDWARE",limit:200}).catch(()=>null):Promise.resolve(null)]);V&&(Xe.current=Date.now());const Ya=we.machines||[];if(g(xe.units||[]),T(Ya),nn!=null&&nn.tasks&&w(nn.tasks),je(Ft.alerts||[]),Mt(Dt.devices||[]),Xt(Dt.open_alerts||[]),Mo){const po=(Mo.changes||[]).map(Pi=>Number(Pi.id||0)).filter(Pi=>Pi>0),Os=Math.max(Number(Mo.latest_hardware_change_id||0),po.length>0?Math.max(...po):0);Tr({latestId:Os,ids:po})}if(Hr!=null&&Hr.thresholds&&dr(Hr.thresholds),Br!=null&&Br.by_unit){const po={};for(const Os of Br.by_unit)po[Number(Os.unit_id)]=Os;Jr(po)}}catch(V){if((V==null?void 0:V.status)===401){Dn("Sua sessão expirou. Faça login novamente.");return}throw V}},[Dn]);v.useEffect(()=>{e.token&&Re.getAgentVersionInfo().then(h=>ae(h)).catch(()=>{})},[e.token]),v.useEffect(()=>{if(!e.token)return;const h=e.token,I=Jy(h,{onConnect:()=>Oe(!0),onDisconnect:()=>Oe(!1),onMachineUpdated:y=>{const z=Number(no.current),V=Number(y.unit_id),xe=z>0&&V===z;T(we=>we.some(Ft=>Ft.id===y.id)?we.map(Ft=>Ft.id===y.id?y:Ft):[...we,y]),Number(y.is_revoked)===1&&Number(Zt.current)===Number(y.id)&&(J(null),mr(!1)),me(we=>!we||!we.machine?we:we.machine.id===y.id?!xe||Number(y.is_revoked)===1?null:{...we,machine:y}:we),so(h)},onMachineDeleted:({id:y})=>{T(z=>z.filter(V=>V.id!==Number(y))),me(z=>{var V;return((V=z==null?void 0:z.machine)==null?void 0:V.id)===Number(y)?null:z}),so(h)},onMachineSoftwareUpdated:y=>{if(Ar(z=>z+1),y!=null&&y.machine_id){const z=Number(y.machine_id);T(V=>V.map(xe=>Number(xe.id)===z?{...xe,software_count:typeof y.software_count=="number"?y.software_count:xe.software_count,software_updated_at:y.software_updated_at||xe.software_updated_at}:xe)),me(V=>V!=null&&V.machine&&Number(V.machine.id)===z?{...V,machine:{...V.machine,software_count:typeof y.software_count=="number"?y.software_count:V.machine.software_count,software_updated_at:y.software_updated_at||V.machine.software_updated_at}}:V)}},onAlertTriggered:y=>{je(z=>[y,...z.filter(V=>V.id!==y.id).slice(0,99)])},onTaskUpdated:y=>{y&&ye({event:y,nonce:Date.now()});const z=Zt.current;y&&y.machine_id&&me(V=>{var Ft;if(!V||Number((Ft=V.machine)==null?void 0:Ft.id)!==Number(y.machine_id))return V;const xe=V.tasks||[],nn=xe.some(Dt=>Dt.task_id===y.task_id)?xe.map(Dt=>Dt.task_id===y.task_id?y:Dt):[y,...xe];return{...V,tasks:nn}}),y!=null&&y.machine_id&&Number(y.machine_id)===Number(z)&&Re.getMachineDiagnostics(h,y.machine_id).then(V=>{Number(Zt.current)===Number(y.machine_id)&&me(V)}).catch(()=>{})},onAgentMessage:y=>{if(!y||!y.machine_id)return;const z=Number(y.machine_id);ne({event:y,nonce:Date.now()}),T(xe=>xe.map(we=>Number(we.id)!==z?we:y.direction==="CLIENT_TO_SERVER"?{...we,pending_messages_count:Math.max(0,Number(we.pending_messages_count||0))+1,last_client_message_at:y.created_at||new Date().toISOString(),last_client_message_id:y.id||we.last_client_message_id||null}:y.direction==="SERVER_TO_CLIENT"?{...we,pending_messages_count:0}:we)),me(xe=>!(xe!=null&&xe.machine)||Number(xe.machine.id)!==z?xe:y.direction==="CLIENT_TO_SERVER"?{...xe,machine:{...xe.machine,pending_messages_count:Math.max(0,Number(xe.machine.pending_messages_count||0))+1,last_client_message_at:y.created_at||new Date().toISOString(),last_client_message_id:y.id||xe.machine.last_client_message_id||null}}:y.direction==="SERVER_TO_CLIENT"?{...xe,machine:{...xe.machine,pending_messages_count:0}}:xe),Re.getUnits(h).then(xe=>g(xe.units||[])).catch(()=>{});const V=Number(Zt.current||$o.current||0);!V||z!==V||C(xe=>y.id!==void 0&&xe.some(we=>we.id===y.id)?xe:[...xe,y])},onAgentMessagesAck:y=>{if(!y||!y.machine_id)return;const z=Number(y.machine_id);ee({event:y,nonce:Date.now()}),T(V=>V.map(xe=>Number(xe.id)===z?{...xe,pending_messages_count:0}:xe)),me(V=>V!=null&&V.machine&&Number(V.machine.id)===z?{...V,machine:{...V.machine,pending_messages_count:0}}:V),Re.getUnits(h).then(V=>g(V.units||[])).catch(()=>{})},onAgentMessagesDelivered:y=>{if(!y||!y.machine_id)return;const z=Number(y.machine_id);if(P({event:y,nonce:Date.now()}),Number(Zt.current)===z&&Array.isArray(y.message_ids)){const V=new Set(y.message_ids.map(xe=>Number(xe)));C(xe=>xe.map(we=>V.has(Number(we.id))?{...we,delivered_to_agent:1}:we))}},onUnitsUpdated:y=>{Array.isArray(y==null?void 0:y.units)&&g(y.units)},onAuditCreated:y=>{y&&y.id&&K(y)},onPoliciesUpdated:()=>{at(y=>y+1)},onPolicyMachineSynced:()=>{at(y=>y+1)},onRemoteConfigUpdated:()=>{Je(y=>y+1)},onRemoteSessionUpdated:()=>{Je(y=>y+1)},onRemoteMachineUpdated:()=>{Je(y=>y+1)},onNetworkDeviceUpdated:y=>{if(Nt(z=>z+1),(y==null?void 0:y.action)==="deleted"&&y.device_id){Mt(z=>z.filter(V=>Number(V.id)!==Number(y.device_id)));return}y!=null&&y.device&&Mt(z=>z.some(xe=>Number(xe.id)===Number(y.device.id))?z.map(xe=>Number(xe.id)===Number(y.device.id)?y.device:xe):[y.device,...z])},onNetworkDiscoveryCompleted:y=>{kt({...y,nonce:Date.now()})},onNetworkAlert:y=>{Nt(z=>z+1),y!=null&&y.alert&&Xt(z=>{const V=Number(y.alert.id);return y.action==="resolved"?z.filter(we=>Number(we.id)!==V):z.some(we=>Number(we.id)===V)?z.map(we=>Number(we.id)===V?y.alert:we):[y.alert,...z]})},onNetworkProbeUpdated:()=>{Nt(y=>y+1)},onNetworkPrintUpdated:()=>{Nt(y=>y+1)},onEnergyUpdated:()=>{cr(y=>y+1),Re.getEnergyOverview(h,{days:30}).then(y=>{if(y!=null&&y.by_unit){const z={};for(const V of y.by_unit)z[Number(V.unit_id)]=V;Jr(z)}}).catch(()=>{})},onPowerSchedulesUpdated:()=>{zt(y=>y+1)},onHealthThresholdsUpdated:y=>{y&&dr(y),Re.getUnits(h).then(z=>g(z.units||[])).catch(()=>{}),Re.getMachines(h).then(z=>T(z.machines||[])).catch(()=>{})},onHardwareChanged:y=>{et(V=>V+1);const z=Array.isArray(y==null?void 0:y.changes)?y.changes.map(V=>Number(V.id||0)).filter(V=>V>0):[];z.length>0&&Tr(V=>{const xe=Array.from(new Set([...z,...V.ids||[]])).slice(0,200);return{latestId:Math.max(Number(V.latestId||0),...z),ids:xe}}),Lr.current==="ADMIN_N2"&&y&&Eo(y)}});return()=>{Zn.current&&(clearTimeout(Zn.current),Zn.current=null),I.close()}},[e.token,so]),v.useEffect(()=>{if(!e.token)return;Xe.current=0,st(e.token,no.current,Zt.current,{forceHeavy:!0}).catch(()=>{});const h=setInterval(()=>{typeof document<"u"&&document.hidden||st(e.token,no.current,Zt.current).catch(()=>{})},3e4);return()=>clearInterval(h)},[e.token,st]),v.useEffect(()=>{m.length>0&&!m.some(h=>h.id===Number(x))&&(H(m[0].id),Me(null),J(null),me(null))},[m,x]);const Or=v.useMemo(()=>$.filter(h=>!Number(h.is_revoked)),[$]),Gt=v.useMemo(()=>Or.filter(h=>Number(h.unit_id)===Number(x)),[Or,x]),as=v.useMemo(()=>Vt.filter(h=>Number(h.unit_id)===Number(x)),[Vt,x]),Pe=m.find(h=>h.id===Number(x))||m[0],Rn=v.useMemo(()=>li((Pe==null?void 0:Pe.sectors)||[]),[Pe==null?void 0:Pe.sectors]),yr=Rn.length>1,gn=v.useRef(Pe);gn.current=Pe,v.useEffect(()=>{ze(Rn.length>1?"ALL":Rn[0]||1)},[Pe==null?void 0:Pe.id,Rn.length]);const ln=v.useCallback(h=>{var z;if(!(h!=null&&h.sector_id))return;const I=((z=gn.current)==null?void 0:z.sectors)||[];if(li(I).length<=1)return;const y=I.find(V=>Number(V.id)===Number(h.sector_id));y&&ze($r(y))},[]),ft=Gt.find(h=>h.id===Number(_e))||Gt[0]||null,S=v.useMemo(()=>((Pe==null?void 0:Pe.sectors)||[]).find(h=>h.id===Number(F))||null,[Pe,F]);v.useEffect(()=>{const h=ft!=null&&ft.id?Number(ft.id):null;if(!e.token||!h){me(null),C([]);return}me(y=>y!=null&&y.machine&&Number(y.machine.id)===h?y:(C([]),{machine:ft,telemetry:[],alerts:[],tasks:[]}));const I=++oo.current;Promise.all([Re.getMachineDiagnostics(e.token,h),Re.getMachineMessages(e.token,h).catch(()=>({messages:[]}))]).then(([y,z])=>{oo.current===I&&(me(y),C(z.messages||[]))}).catch(()=>{})},[e.token,ft==null?void 0:ft.id]);const D=(Oa=e.user)!=null&&Oa.id?`rmm.seenAlertKeys.${e.user.id}`:"rmm.seenAlertKeys.anon",[oe,Ce]=v.useState([]);v.useEffect(()=>{try{const h=window.localStorage.getItem(D),I=h?JSON.parse(h):[];Ce(Array.isArray(I)?I:[])}catch{Ce([])}},[D]);const He=v.useMemo(()=>{const h=[];for(const I of B)I.status!=="RESOLVED"&&h.push(`alert:${I.id||I.incident_key}`);for(const I of pn)I.status!=="RESOLVED"&&h.push(`net:${I.id}`);for(const I of $){const y=Ad(I,gr);if(!y.isInactive24h)continue;B.some(V=>Number(V.machine_id)===Number(I.id)&&V.metric_name==="INACTIVITY_24H"&&V.status!=="RESOLVED")||h.push(`inact:${I.id}:${y.mode||"IDLE"}`)}return h},[B,pn,$,gr]),Le=v.useMemo(()=>new Set(oe),[oe]),le=v.useMemo(()=>He.filter(h=>!Le.has(h)).length,[He,Le]),Ye=v.useCallback(()=>{He.length!==0&&Ce(h=>{const I=new Set(h);let y=!1;for(const V of He)I.has(V)||(I.add(V),y=!0);if(!y)return h;const z=Array.from(I).slice(-400);try{window.localStorage.setItem(D,JSON.stringify(z))}catch{}return z})},[He,D]),nt=v.useMemo(()=>$.reduce((h,I)=>h+Math.max(0,Number(I.pending_messages_count||0)),0),[$]),Ue=(Fa=e.user)!=null&&Fa.id?`rmm.seenHwChangeId.${e.user.id}`:"rmm.seenHwChangeId.anon",[ut,xt]=v.useState(null);v.useEffect(()=>{try{const h=window.localStorage.getItem(Ue);if(h===null)xt(null);else{const I=Number(h);xt(Number.isFinite(I)&&I>=0?I:0)}}catch{xt(0)}},[Ue]),v.useEffect(()=>{var I;if(ut!==null||!Jt||Jt.latestId===void 0||((I=e.user)==null?void 0:I.role)!=="ADMIN_N2")return;const h=Number(Jt.latestId||0);if(!(h===0&&(Jt.ids||[]).length===0)){xt(h);try{window.localStorage.setItem(Ue,String(h))}catch{}}},[ut,Jt,Ue,(Ci=e.user)==null?void 0:Ci.role]);const ht=v.useMemo(()=>{var I;if(((I=e.user)==null?void 0:I.role)!=="ADMIN_N2"||ut===null)return 0;const h=Jt.ids||[];return h.length===0?Number(Jt.latestId||0)>ut?1:0:h.filter(y=>Number(y)>Number(ut)).length},[(Da=e.user)==null?void 0:Da.role,ut,Jt]),cn=v.useCallback((h=0)=>{var y;if(((y=e.user)==null?void 0:y.role)!=="ADMIN_N2")return;const I=Math.max(Number(ut||0),Number(h||0),Number(Jt.latestId||0));if(!(ut!==null&&I<=ut)){xt(I);try{window.localStorage.setItem(Ue,String(I))}catch{}}},[(Ba=e.user)==null?void 0:Ba.role,ut,Jt.latestId,Ue]);v.useEffect(()=>{document.title=nt>0?`(${nt}) Pulso RMM — Prefeitura do Ipojuca`:"Pulso RMM — Prefeitura do Ipojuca"},[nt]);const Bn=ro,dt=v.useMemo(()=>L1(Gt,Bn),[Gt,Bn]),Ao=v.useMemo(()=>{let h=Gt;if(Ge!=="ALL"&&(h=h.filter(y=>z1(y,Ge,Bn))),!Lt.trim())return h;const I=Lt.toLowerCase();return h.filter(y=>String(y.hostname||"").toLowerCase().includes(I)||String(y.logged_user||"").toLowerCase().includes(I)||pe(String(y.logged_user_display||"")).toLowerCase().includes(I)||String(y.ip_address||"").toLowerCase().includes(I)||String(y.sector_name||"").toLowerCase().includes(I))},[Gt,Ge,Bn,Lt]),io=m.reduce((h,I)=>{var y,z,V,xe,we;return{total:h.total+(((y=I.summary)==null?void 0:y.total)||0),NORMAL:h.NORMAL+(((z=I.summary)==null?void 0:z.NORMAL)||0),WARNING:h.WARNING+(((V=I.summary)==null?void 0:V.WARNING)||0),CRITICAL:h.CRITICAL+(((xe=I.summary)==null?void 0:xe.CRITICAL)||0),OFFLINE:h.OFFLINE+(((we=I.summary)==null?void 0:we.OFFLINE)||0)}},{total:0,NORMAL:0,WARNING:0,CRITICAL:0,OFFLINE:0});async function ao(h){const I=await Re.dispatchAuthorizedTask(e.token,h);return await st(e.token,x,h.machineId),I}async function mt(h,I){return(await Re.getApprovedPrinters(e.token,h,I)).printers||[]}async function en(h){const I=await Re.refreshMachineTelemetryNow(e.token,h);return await st(e.token,x,h),I}async function Hn(h){const I=await Re.updateMachineAgent(e.token,h);return await st(e.token,x,h),I}async function To(){p(h=>({...h,busy:!0,resultMsg:""}));try{const h=await Re.updateAllAgents(e.token);await st(e.token,x,_e),p({open:!0,busy:!1,resultMsg:h.message||"Ordem de atualização enviada para todas as máquinas."})}catch(h){p({open:!0,busy:!1,resultMsg:`Falha ao enviar atualização: ${h.message}`})}}async function Fr(h,I){const y=await Re.sendMachineMessage(e.token,h,I);return await st(e.token,x,h),y}const Ts=v.useCallback(async h=>{var y,z;if(!e.token||!h||((y=e.user)==null?void 0:y.role)!=="TECH_N1"&&((z=e.user)==null?void 0:z.role)!=="ADMIN_N2")return;const I=Number(h);T(V=>V.map(xe=>Number(xe.id)===I?{...xe,pending_messages_count:0}:xe)),me(V=>V!=null&&V.machine&&Number(V.machine.id)===I?{...V,machine:{...V.machine,pending_messages_count:0}}:V);try{await Re.ackMachineMessages(e.token,I),Re.getUnits(e.token).then(V=>g(V.units||[])).catch(()=>{})}catch{}},[e.token,(Ha=e.user)==null?void 0:Ha.role]);async function lo(h,{unitId:I,sectorId:y}){const z=await Re.updateMachineLocation(e.token,h,{unitId:I,sectorId:y}),V=O==="MAP"?Number(I):x;return O==="MAP"&&H(Number(I)),await st(e.token,V,h),z}async function ls(h,I){const y=await Re.revokeMachine(e.token,h,I,I?"Revogado pelo painel Pulso RMM":"Reativado pelo painel Pulso RMM");return await st(e.token,x,_e),y}const br=v.useCallback(()=>{mr(!0);try{window.innerWidth<=1366&&zr(!0)}catch{}},[]);v.useEffect(()=>{if(!On)return;const h=I=>{I.key==="Escape"&&W(!1)};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[On]);function tn(h){if(!h)return;const I=m.find(y=>Number(y.id)===Number(h.unit_id));if(h.unit_id&&H(Number(h.unit_id)),I&&li(I.sectors||[]).length>1){const y=(I.sectors||[]).find(z=>Number(z.id)===Number(h.sector_id));y&&setTimeout(()=>ze($r(y)),0)}J(Number(h.id)),Me(null),Y("FOCUS"),X("MAP"),br()}function co(h){h&&(H(Number(h.id)),Ot(gi(h)),J(null),Me(null),pt("ALL"),me(null),Y("ISO"),X("MAP"))}function ki(h,I){!h||!I||(H(Number(h.id)),Ot(gi(h)),J(Number(I.id)),R({machineId:Number(I.id),nonce:Date.now()}),X("MESSAGES"))}const cs=v.useCallback(h=>{h&&(J(h.id),ln(h),br(),St.current!=="FIRST_PERSON"&&(Me(null),Y("FOCUS")))},[ln,br]),Rc=v.useCallback(h=>{h&&(J(h.id),ln(h),br(),St.current!=="FIRST_PERSON"&&(Me(null),Y("FOCUS")),jt({tab:"CHAT",nonce:Date.now()}))},[ln,br]),_i=v.useCallback(h=>{var I;h&&(li(((I=gn.current)==null?void 0:I.sectors)||[]).length>1&&ze($r(h)),Me(Number(h.id)),Y("SECTOR"))},[]),us=v.useCallback(h=>{var I;h!=null&&h.id&&(Me(Number(h.id)),li(((I=gn.current)==null?void 0:I.sectors)||[]).length>1&&ze($r(h))),It(y=>y+1),Y("FIRST_PERSON")},[]),Dr=v.useCallback(()=>{Me(null),Y("ISO")},[]),Ps=v.useCallback(()=>{St.current!=="FREE"&&St.current!=="FIRST_PERSON"&&Y("FREE")},[]);v.useEffect(()=>{if(O!=="MAP"||be!=="FIRST_PERSON")return;const h=I=>{var z;if(I.key!=="Escape")return;const y=(((z=document.activeElement)==null?void 0:z.tagName)||"").toUpperCase();y==="INPUT"||y==="TEXTAREA"||y==="SELECT"||Xn.open||d.open||(I.preventDefault(),Dr())};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[O,be,Xn.open,d.open,Dr]);async function Ei(h,{permanent:I=!1}={}){await Re.deleteMachine(e.token,h,{permanent:I});const y=Number(Zt.current)===Number(h);y&&(J(null),mr(!1),me(null)),await st(e.token,x,y?null:_e)}async function Ic(h){var z;const I=await Re.createUnit(e.token,h);Array.isArray(I.units)&&g(I.units);const y=((z=I.unit)==null?void 0:z.id)||x;if(I.unit&&Qn!=="ALL"){const V=gi(I.unit);V!==Qn&&Ot(V)}return H(y),J(null),Me(null),me(null),Y("ISO"),await st(e.token,y,null),I}async function Ac(h,I){const y=await Re.updateUnit(e.token,h,I);return Array.isArray(y.units)&&g(y.units),await st(e.token,x,_e),y}const[Ra,Ms]=v.useState(!1),Ia=v.useMemo(()=>{const h=(Pe==null?void 0:Pe.sectors)||[];if(h.length<2)return{hasWarning:!1,reason:""};const I=li(h);for(const y of I){const z=h.filter(xe=>$r(xe)===y),V=Lg(z,y);if(V.hasLayoutWarning)return{hasWarning:!0,reason:V.layoutWarningReason||"Planta com salas empilhadas ou desbalanceadas."}}return{hasWarning:!1,reason:""}},[Pe]);async function Tc(h){const I=await Re.applyCorporateTemplate(e.token,h);return Array.isArray(I.units)&&g(I.units),ze("ALL"),Me(null),Y("ISO"),await st(e.token,Number(h),null),I}async function Aa(h,I=null){Ms(!0);try{const y=await Re.reorganizeUnitLayout(e.token,h,{floorLevel:I});return Array.isArray(y.units)&&g(y.units),Me(null),be==="FIRST_PERSON"&&Y("ISO"),await st(e.token,Number(h),_e),y}finally{Ms(!1)}}async function Pc(h,I){var xe;const y=await Re.deleteUnit(e.token,h,I),z=Array.isArray(y.units)?y.units:[];g(z);const V=y.target_unit_id||((xe=z[0])==null?void 0:xe.id)||1;return H(V),J(null),Me(null),me(null),Y("ISO"),await st(e.token,V,null),y}async function Mc(h,I){var z;const y=await Re.createSector(e.token,h,I);return Array.isArray(y.units)&&g(y.units),(z=y.sector)!=null&&z.id&&(Me(y.sector.id),Y("SECTOR")),await st(e.token,x,_e),y}async function Ta(h,I){const y=await Re.updateSector(e.token,h,I);return Array.isArray(y.units)&&g(y.units),await st(e.token,x,_e),y}async function zc(h,I){const y=await Re.deleteSector(e.token,h,I);return Array.isArray(y.units)&&g(y.units),Number(F)===Number(h)&&(Me(null),Y("ISO")),await st(e.token,x,_e),y}return e.checking?r.jsxs(oc,{theme:de,children:[r.jsx(sc,{}),r.jsx(Xd,{children:"Validando sessão Pulso RMM..."})]}):!e.token||!e.user?r.jsxs(oc,{theme:de,children:[r.jsx(sc,{}),r.jsx(R1,{onAuthenticated:Ni,sessionNotice:i})]}):r.jsxs(oc,{theme:de,children:[r.jsx(sc,{}),O==="MAP"&&r.jsx(v.Suspense,{fallback:r.jsx(Xd,{children:"Carregando Gêmeo Digital 3D..."}),children:r.jsx(Ev,{activeUnit:Pe,machines:Gt,networkDevices:as,selectedMachine:ft,selectedNetworkDeviceId:Ln,selectedSector:S,activeFloor:ue,activeFilter:Ge,nowTimestamp:Bn,cameraMode:be,fpEntryNonce:qe,qualityMode:At,labelMode:an,sceneLayers:ss,onUserOrbit:Ps,onSelectMachine:cs,onSelectNetworkDevice:h=>Yn((h==null?void 0:h.id)||null),onOpenMachineChat:Rc,onSelectSector:_i,onEnterSector:us,onExitToOverview:Dr})}),r.jsxs(Pv,{children:[r.jsxs(Mv,{children:[r.jsxs(zm,{children:[r.jsx(xc,{size:26}),r.jsxs("div",{className:"brand-copy","data-compact-map":O==="MAP"?"true":"false",children:[r.jsxs("span",{className:"brand-title-row",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx(Ed,{className:"brand-dot-inline",$color:he?de.colors.status.NORMAL:de.colors.status.WARNING,title:he?"Tempo real ativo":"Reconectando"})]}),r.jsxs("span",{className:"brand-status",children:[r.jsx(Ed,{$color:he?de.colors.status.NORMAL:de.colors.status.WARNING}),r.jsx("span",{children:he?"Tempo real ativo":"Reconectando"})]})]})]}),r.jsx(js,{"aria-hidden":"true"}),r.jsxs(zv,{"aria-label":"Módulos do Pulso RMM",children:[r.jsxs(ci,{type:"button",$active:O==="NETWORK","aria-current":O==="NETWORK"?"page":void 0,onClick:()=>X("NETWORK"),children:[r.jsx(mi,{size:13}),r.jsx("span",{children:"Rede"})]}),r.jsxs(ci,{type:"button",$active:O==="MAP","aria-current":O==="MAP"?"page":void 0,onClick:()=>X("MAP"),children:[r.jsx(md,{size:13}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(ci,{type:"button",$active:O==="MESSAGES","aria-current":O==="MESSAGES"?"page":void 0,onClick:()=>X("MESSAGES"),"data-testid":"nav-messages-tab",children:[r.jsx(ks,{size:13}),r.jsx("span",{children:"Mensagens"}),nt>0&&r.jsx("span",{className:"m-badge msg","data-testid":"nav-messages-badge",children:nt})]}),r.jsxs(ci,{type:"button",$active:O==="INVENTORY","aria-current":O==="INVENTORY"?"page":void 0,onClick:()=>X("INVENTORY"),children:[r.jsx(gd,{size:13}),r.jsx("span",{children:"Inventário"}),((Ua=e.user)==null?void 0:Ua.role)==="ADMIN_N2"&&ht>0&&r.jsx("span",{className:"m-badge","data-testid":"nav-inventory-badge",children:ht})]}),r.jsxs(ci,{type:"button",$active:O==="MONITORING","aria-current":O==="MONITORING"?"page":void 0,onClick:()=>X("MONITORING"),"data-testid":"nav-monitoring-tab",children:[r.jsx(Qh,{size:13}),r.jsx("span",{children:"Monitoramento"}),le>0&&r.jsx("span",{className:"m-badge","data-testid":"nav-monitoring-badge",children:le})]}),r.jsxs(ci,{type:"button",$active:O==="SETTINGS","aria-current":O==="SETTINGS"?"page":void 0,onClick:()=>X("SETTINGS"),children:[r.jsx(Xh,{size:13}),r.jsx("span",{children:"Configurações"})]})]}),O==="MAP"?r.jsxs(r.Fragment,{children:[r.jsx(js,{"aria-hidden":"true"}),r.jsxs(Fv,{"aria-label":"Unidades de Saúde",children:[r.jsx(dv,{units:m,selectedUnitId:x,neighborhoodFilter:Qn,onNeighborhoodFilterChange:Ot,onSelectUnit:h=>{H(h),J(null),Me(null),pt("ALL"),me(null),Y("ISO")}}),xr&&r.jsxs(Dv,{children:[r.jsx(ha,{type:"button",$accent:!0,$iconOnly:!0,onClick:()=>$n("CREATE_UNIT"),title:"Cadastrar nova Unidade de Saúde","aria-label":"Cadastrar nova Unidade de Saúde",children:r.jsx(hd,{size:14})}),Pe&&r.jsx(ha,{type:"button",$iconOnly:!0,onClick:()=>$n("EDIT_UNIT"),title:"Editar ou excluir unidade selecionada","aria-label":"Editar unidade selecionada",children:r.jsx(dc,{size:14})})]})]})]}):r.jsx("div",{style:{flex:1}}),r.jsxs(Bv,{children:[((Wa=e.user)==null?void 0:Wa.role)!=="DEMO"&&r.jsxs(ha,{type:"button",onClick:Io,title:"Baixar instalador autenticado do Agente Windows (.exe)",children:[r.jsx(Kh,{size:14}),r.jsx("span",{className:"hide-compact",children:"Agente"})]}),((Va=e.user)==null?void 0:Va.role)==="ADMIN_N2"&&r.jsxs(ha,{type:"button",$accent:!0,onClick:()=>p({open:!0,busy:!1,resultMsg:""}),title:"Enviar atualização silenciosa (OTA) para todas as máquinas",children:[r.jsx(Yd,{size:14}),r.jsx("span",{className:"hide-compact",children:"Atualizar todos"})]}),r.jsx(js,{"aria-hidden":"true"}),r.jsxs(Gv,{title:e.user.email,children:[r.jsx("span",{className:"u-avatar",children:Mm(e.user.name)}),r.jsxs("div",{className:"u-meta",children:[r.jsx("span",{className:"u-name",children:Qd(e.user.name)}),r.jsx("span",{className:"u-role",children:Pm[e.user.role]||e.user.role})]}),r.jsx(ga,{type:"button",$danger:!0,onClick:()=>Dn(""),title:"Encerrar sessão","aria-label":"Encerrar sessão",children:r.jsx(Yh,{size:14})})]})]}),r.jsxs(Hv,{type:"button","data-mobile-menu-btn":"true",$dotColor:le>0?"#C81E1E":"#0F766E",onClick:()=>W(!0),"aria-label":"Abrir menu de navegação","aria-expanded":On,children:[r.jsx(em,{size:19}),(le>0||nt>0)&&r.jsx("span",{className:"menu-dot","aria-hidden":"true"})]})]}),O==="MAP"?r.jsxs(qv,{children:[r.jsxs(Kv,{children:[r.jsxs(Xv,{children:[r.jsx(tw,{children:eo?r.jsxs(r.Fragment,{children:[r.jsx("span",{style:{fontFamily:de.fonts.mono,fontSize:"0.72rem",fontWeight:600,color:de.colors.textSecondary,padding:"0 8px"},children:`3D · ${be}`}),r.jsxs(En,{type:"button",onClick:()=>Co(!1),title:"Expandir controles de visualização","aria-expanded":"false",children:[r.jsx(pc,{size:14}),r.jsx("span",{children:"Visualização"})]})]}):r.jsxs(r.Fragment,{children:[r.jsx(En,{type:"button",$active:be==="ISO",onClick:()=>{Me(null),Y("ISO")},title:"Visão geral isométrica da unidade",children:"Geral"}),r.jsx(En,{type:"button",$active:be==="TOP",onClick:()=>Y("TOP"),title:"Vista superior em planta baixa",children:"Planta"}),r.jsxs(En,{type:"button",$active:be==="FIRST_PERSON","data-toolbar-action":"toggle-fp",onClick:()=>{if(be==="FIRST_PERSON")Dr();else{const h=S||((Pe==null?void 0:Pe.sectors)||[]).find(I=>Number(I.id)===Number(ft==null?void 0:ft.sector_id))||((Pe==null?void 0:Pe.sectors)||[])[0]||null;us(h)}},title:be==="FIRST_PERSON"?"Sair da 1ª pessoa e voltar à visão geral (Esc)":"Entrar na sala selecionada e navegar em 1ª pessoa",children:[r.jsx(Zh,{size:13}),r.jsx("span",{children:be==="FIRST_PERSON"?"1ª Pessoa":"Entrar"})]}),r.jsx(En,{type:"button",$active:be==="FOCUS",onClick:()=>Y("FOCUS"),title:"Aproximar no computador selecionado",children:"Foco"}),r.jsx(En,{type:"button",$active:be==="ORBIT",onClick:()=>Y(h=>h==="ORBIT"?"ISO":"ORBIT"),title:"Giro orbital suave ao redor da unidade",children:"360°"}),yr&&r.jsxs(r.Fragment,{children:[r.jsx(js,{"aria-hidden":"true"}),r.jsxs(En,{type:"button","data-floor-btn":"ALL",$active:ue==="ALL",onClick:()=>{ze("ALL"),Me(null),(be==="FIRST_PERSON"||be==="SECTOR")&&Y("ISO")},title:"Exibir prédio completo com todos os pavimentos",children:["Prédio (",Rn.length,")"]}),Rn.map(h=>r.jsxs(En,{type:"button","data-floor-btn":String(h),$active:Number(ue)===h,onClick:()=>{ze(h),Me(null),(be==="FIRST_PERSON"||be==="SECTOR")&&Y("ISO")},title:`Exibir ${h}º andar em corte aberto`,children:[h,"º Andar"]},`fl-btn-${h}`))]}),r.jsx(js,{"aria-hidden":"true"}),r.jsxs(En,{type:"button",$active:ss.furniture,onClick:()=>Jn("furniture"),title:"Alternar mobiliário 3D",children:[r.jsx(n1,{size:13}),r.jsx("span",{children:"Mobiliário"})]}),r.jsxs(En,{type:"button",$active:ss.labels,onClick:()=>Jn("labels"),title:"Alternar rótulos das estações",children:[r.jsx(r1,{size:13}),r.jsx("span",{children:"Rótulos"})]}),r.jsx(En,{type:"button","data-map-label-mode":"HOST",$active:an==="HOST",onClick:()=>Te("HOST"),title:"Exibir hostname nas etiquetas 3D (ex.: DESKTOP-LMJ6I0N)",children:r.jsx("span",{children:"PC"})}),r.jsx(En,{type:"button","data-map-label-mode":"USER",$active:an==="USER",onClick:()=>Te("USER"),title:"Exibir login do usuário conectado nas etiquetas 3D (ex.: vitor.franca)",children:r.jsx("span",{children:"Usuário"})}),r.jsxs(En,{type:"button","data-quality-toggle":"true",$active:At==="HIGH",onClick:()=>{Wt(h=>{const I=h==="HIGH"?"BALANCED":h==="BALANCED"?"FAST":"HIGH";try{window.localStorage.setItem("rmm.twinQuality",I)}catch{}return I})},title:"Alternar perfil gráfico: Realista (sombras 2K assadas) → Equilibrado (1K) → Fluido (máximo FPS para GPUs integradas)",children:[r.jsx(Ig,{size:13}),r.jsx("span",{children:At==="HIGH"?"Realista":At==="BALANCED"?"Equilibrado":"Fluido"})]}),((Ga=e.user)==null?void 0:Ga.role)==="ADMIN_N2"&&Pe&&Ia.hasWarning&&r.jsxs(r.Fragment,{children:[r.jsx(js,{"aria-hidden":"true"}),r.jsxs(En,{type:"button","data-reorganize-layout":"true",disabled:Ra,onClick:()=>Aa(Pe.id),title:`${Ia.reason} Clique para balancear corredores sem perder nenhum computador.`,style:{color:"#B45309",background:"rgba(180, 83, 9, 0.10)"},children:[r.jsx(ts,{size:13}),r.jsx("span",{children:Ra?"Organizando...":"Organizar corredores"})]})]}),r.jsx(js,{"aria-hidden":"true"}),r.jsx(En,{type:"button",onClick:()=>Co(!0),title:"Recolher barra de visualização","aria-label":"Recolher barra de visualização","aria-expanded":"true",children:r.jsx(pc,{size:14,style:{transform:"rotate(180deg)"}})})]})}),(!eo||Ge!=="ALL")&&r.jsxs(Jv,{role:"toolbar","aria-label":"Filtros operacionais do mapa",children:[A1.filter(h=>h.id!=="IDLE"||dt.supportsIdleCount>0||dt.idle>0).map(h=>{const I={ALL:dt.total,ONLINE:dt.online,WARNING:dt.warning,CRITICAL:dt.critical,OFFLINE:dt.offline,OFFLINE_24H:dt.offline24h,IDLE:dt.idle,MESSAGES:dt.withMessages},y={ALL:{dot:de.colors.textSecondary,tone:de.colors.textPrimary,bg:"rgba(30, 36, 32, 0.08)"},ONLINE:{dot:Ct.NORMAL.accent,tone:Ct.NORMAL.text,bg:Ct.NORMAL.pillBg},WARNING:{dot:Ct.WARNING.accent,tone:Ct.WARNING.text,bg:Ct.WARNING.pillBg},CRITICAL:{dot:Ct.CRITICAL.accent,tone:Ct.CRITICAL.text,bg:Ct.CRITICAL.pillBg},OFFLINE:{dot:Ct.OFFLINE.accent,tone:Ct.OFFLINE.text,bg:Ct.OFFLINE.pillBg},OFFLINE_24H:{dot:Ct.OFFLINE_24H.accent,tone:Ct.OFFLINE_24H.text,bg:Ct.OFFLINE_24H.pillBg},IDLE:{dot:"#475569",tone:"#334155",bg:"rgba(71, 85, 105, 0.12)"},MESSAGES:{dot:wa,tone:wa,bg:"rgba(15, 118, 110, 0.12)"}},z=y[h.id]||y.ALL,V=I[h.id]??0,xe=Ge===h.id;return r.jsxs(Zv,{type:"button","data-map-filter":h.id,$active:xe,$zero:V===0&&h.id!=="ALL",$dot:z.dot,$tone:z.tone,$activeBg:z.bg,"aria-pressed":xe,onClick:()=>pt(we=>we===h.id&&h.id!=="ALL"?"ALL":h.id),children:[h.id==="MESSAGES"?r.jsx(ks,{size:11}):h.id==="OFFLINE_24H"?r.jsx(ns,{size:11}):h.id==="IDLE"?r.jsx(Jh,{size:11}):h.id==="CRITICAL"?r.jsx(l1,{size:11}):r.jsx("span",{className:"f-dot"}),r.jsx("span",{children:h.label}),r.jsx("span",{className:"f-cnt",children:V})]},h.id)}),Ge!=="ALL"&&r.jsxs(Id,{type:"button",onClick:()=>pt("ALL"),title:"Limpar filtro e voltar à visão geral",children:[r.jsx(qh,{size:11}),r.jsx("span",{children:"Limpar"})]})]})]}),r.jsxs(nw,{children:[(()=>{const I=[...Gt.map(z=>({machine:z,info:Ad(z,gr)})).filter(({info:z})=>z.isInactive24h).filter(({machine:z})=>!B.some(V=>Number(V.machine_id)===Number(z.id)&&V.metric_name==="INACTIVITY_24H"&&V.status!=="RESOLVED")).map(({machine:z,info:V})=>({id:`live-inact-${z.id}`,machine_id:z.id,hostname:z.hostname,unit_name:z.unit_name||(Pe==null?void 0:Pe.name)||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"Inativo >24h",message:V.mode==="OFFLINE"?`Sem comunicação há ${ui(V.seconds)} (>24h).`:`Ligado sem interação há ${ui(V.seconds)} (>24h).`})),...B],y=I.filter(z=>z.status!=="RESOLVED").length;return hn?r.jsxs(rw,{type:"button",onClick:()=>zr(!1),title:"Expandir painel lateral de rede, setores e alertas","aria-expanded":"false",children:[r.jsx(o1,{size:15}),r.jsx("span",{children:"Painel"}),y>0&&r.jsx("span",{className:"alert-pill",children:y})]}):r.jsxs(ow,{"data-twin-chrome":"left-rail","aria-label":"Resumo da rede, setores e alertas",children:[r.jsxs($d,{children:[r.jsxs(Rd,{children:[r.jsx("span",{className:"sec-title",children:"Resumo da unidade"}),r.jsxs("div",{className:"sec-actions",children:[r.jsxs("span",{className:"sec-meta",title:`Total global: ${io.total} PCs`,children:[dt.total," PCs"]}),r.jsx(ga,{type:"button",onClick:()=>zr(!0),title:"Recolher painel lateral","aria-label":"Recolher painel lateral",children:r.jsx(gp,{size:14})})]})]}),r.jsxs(sw,{children:[r.jsxs(Jl,{$color:de.colors.status.NORMAL,children:[r.jsx("span",{className:"num",children:dt.online}),r.jsx("span",{className:"lbl",children:"Online"})]}),r.jsxs(Jl,{$color:de.colors.status.WARNING,children:[r.jsx("span",{className:"num",children:dt.warning}),r.jsx("span",{className:"lbl",children:"Atenção"})]}),r.jsxs(Jl,{$color:de.colors.status.CRITICAL,children:[r.jsx("span",{className:"num",children:dt.critical}),r.jsx("span",{className:"lbl",children:"Crítico"})]}),r.jsxs(Jl,{$color:de.colors.status.OFFLINE,children:[r.jsx("span",{className:"num",children:dt.offline}),r.jsx("span",{className:"lbl",children:"Offline"})]})]}),(dt.offline24h>0||dt.totalPendingMessages>0||dt.idle>0)&&r.jsxs(ew,{children:[dt.offline24h>0&&r.jsxs(Cd,{type:"button",$color:"#9A3412",$bg:"#FFF7ED",$border:"rgba(234, 88, 12, 0.42)",onClick:()=>pt(z=>z==="OFFLINE_24H"?"ALL":"OFFLINE_24H"),title:"Filtrar máquinas offline há mais de 24 horas",children:[r.jsx(ns,{size:11}),r.jsxs("span",{children:["Offline >24h: ",r.jsx("strong",{children:dt.offline24h})]})]}),dt.totalPendingMessages>0&&r.jsxs(Cd,{type:"button",$color:wa,$bg:"#F0FDFA",$border:"rgba(15, 118, 110, 0.38)",onClick:()=>pt(z=>z==="MESSAGES"?"ALL":"MESSAGES"),title:"Filtrar máquinas com mensagens pendentes de usuários",children:[r.jsx(ks,{size:11}),r.jsxs("span",{children:["Mensagens: ",r.jsx("strong",{children:dt.totalPendingMessages})]})]}),dt.idle>0&&r.jsxs(Cd,{type:"button",$color:"#475569",$bg:"#F8FAFC",$border:"rgba(100, 116, 139, 0.32)",onClick:()=>pt(z=>z==="IDLE"?"ALL":"IDLE"),title:"Filtrar máquinas online e ociosas",children:[r.jsx(Jh,{size:11}),r.jsxs("span",{children:["Ociosos: ",r.jsx("strong",{children:dt.idle})]})]})]})]}),r.jsxs($d,{children:[r.jsxs(Rd,{children:[r.jsxs("span",{className:"sec-title",children:["Setores",r.jsxs("span",{className:"sec-meta",children:["(",((Pe==null?void 0:Pe.sectors)||[]).length,")"]})]}),r.jsxs("div",{className:"sec-actions",children:[F&&r.jsxs(Id,{type:"button",onClick:()=>{Me(null),Y("ISO")},title:"Voltar para a visão geral da maquete",children:[r.jsx(qh,{size:12}),r.jsx("span",{children:"Geral"})]}),xr&&Pe&&r.jsxs(Id,{type:"button",onClick:()=>$n("CREATE_SECTOR"),title:"Criar novo setor nesta unidade",children:[r.jsx(hd,{size:12}),r.jsx("span",{children:"Setor"})]})]})]}),((Pe==null?void 0:Pe.sectors)||[]).length===0?r.jsxs(Lm,{children:["Nenhum setor cadastrado."," ",xr&&'Use "+ Setor" para adicionar uma sala.']}):r.jsx(iw,{children:(yr?Rn:[null]).map(z=>{const xe=[...z===null?(Pe==null?void 0:Pe.sectors)||[]:((Pe==null?void 0:Pe.sectors)||[]).filter(we=>$r(we)===z)].sort((we,nn)=>pe(we.name||"").localeCompare(pe(nn.name||""),"pt-BR",{numeric:!0,sensitivity:"base"}));return r.jsxs(Qt.Fragment,{children:[z!==null&&r.jsxs("button",{type:"button",onClick:()=>{ze(z),Me(null),Y("ISO")},style:{border:"none",background:Number(ue)===z?"rgba(45, 106, 79, 0.08)":"transparent",color:Number(ue)===z?de.colors.brandPrimary:de.colors.textMuted,fontSize:"0.67rem",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em",padding:"4px 6px",marginTop:z>1?6:0,borderRadius:5,display:"flex",justifyContent:"space-between",width:"100%",cursor:"pointer"},children:[r.jsx("span",{children:z===1?"1º Andar (Térreo)":`${z}º Andar`}),r.jsxs("span",{children:[xe.length," salas"]})]}),xe.map(we=>{const nn=Gt.filter(Dt=>Number(Dt.sector_id)===Number(we.id)),Ft=F===we.id;return r.jsxs(aw,{$selected:Ft,onClick:()=>{Ft?(Me(null),Y("ISO")):(yr&&ze($r(we)),Me(we.id),Y("SECTOR"))},title:`Filtrar e aproximar no setor ${pe(we.name)}`,children:[r.jsxs("div",{className:"s-info",children:[r.jsx("div",{className:"s-name",children:pe(we.name)}),r.jsx("div",{className:"s-code",children:we.code})]}),r.jsxs("div",{className:"s-right",children:[r.jsx("span",{className:"s-count",children:nn.length}),r.jsxs("div",{className:"s-controls",children:[r.jsx(ga,{type:"button",title:`Entrar em ${pe(we.name)} (1ª pessoa)`,"aria-label":`Entrar em ${pe(we.name)} em primeira pessoa`,onClick:Dt=>{Dt.stopPropagation(),us(we)},children:r.jsx(Zh,{size:13})}),xr&&r.jsxs(r.Fragment,{children:[r.jsx(ga,{type:"button",title:`Editar setor ${pe(we.name)}`,"aria-label":`Editar setor ${pe(we.name)}`,onClick:Dt=>{Dt.stopPropagation(),$n("EDIT_SECTOR",we)},children:r.jsx(dc,{size:13})}),r.jsx(ga,{type:"button",$danger:!0,title:`Excluir setor ${pe(we.name)}`,"aria-label":`Excluir setor ${pe(we.name)}`,onClick:Dt=>{Dt.stopPropagation(),$n("DELETE_SECTOR",we)},children:r.jsx(yc,{size:13})})]})]})]})]},we.id)})]},`rail-fl-${z??"all"}`)})})]}),r.jsxs($d,{children:[r.jsxs(Rd,{children:[r.jsx("span",{className:"sec-title",children:"Alertas recentes"}),r.jsxs("span",{className:"sec-meta",children:[y," ",y===1?"ativo":"ativos"]})]}),I.length===0?r.jsx(Lm,{children:"Nenhum alerta crítico ou de inatividade (>24h) no momento."}):I.slice(0,5).map(z=>r.jsxs(lw,{type:"button",$severity:z.severity,$clickable:!!z.machine_id,onClick:()=>{z.machine_id&&(J(Number(z.machine_id)),Y("FOCUS"),br())},title:z.machine_id?"Clique para focar esta estação":void 0,children:[r.jsxs("div",{className:"a-top",children:[r.jsx("span",{children:pe(z.hostname||`PC #${z.machine_id}`)}),r.jsx("span",{className:"a-tag",children:z.metric_name==="INACTIVITY_24H"&&z.status!=="RESOLVED"?"Inativo >24h":z.status||z.severity})]}),r.jsx("div",{className:"a-msg",children:pe(z.message)}),r.jsxs("div",{className:"a-meta",children:[pe(z.unit_name||""),z.external_ticket_id?` · #${z.external_ticket_id}`:""]})]},z.id||z.incident_key))]})]})})(),!os&&(Ie==null?void 0:Ie.machine)&&r.jsxs(Qv,{type:"button","data-drawer-reopen":"true",onClick:()=>br(),title:`Abrir inspetor de ${pe(Ie.machine.hostname)}`,children:[r.jsx(ka,{size:14}),r.jsx("span",{children:pe(Ie.machine.hostname)})]})]}),r.jsxs(cw,{children:[r.jsxs(uw,{type:"button",$collapsed:fn,onClick:()=>ct(h=>!h),"aria-expanded":!fn,"aria-controls":"rmm-bottom-dock","aria-label":fn?"Expandir lista de computadores":"Recolher lista de computadores",children:[r.jsx("span",{className:"arrow","aria-hidden":"true",children:r.jsx(pc,{size:13})}),r.jsx("span",{children:fn?`${Gt.length} ${Gt.length===1?"estação":"estações"} na unidade`:"Ocultar estações"})]}),r.jsxs(dw,{id:"rmm-bottom-dock",$collapsed:fn,"aria-hidden":fn,children:[r.jsxs(pw,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"dock-title",children:pe((Pe==null?void 0:Pe.name)||"Unidade")}),r.jsxs("div",{className:"dock-sub",children:[Ao.length," de ",Gt.length," estações"]})]}),r.jsxs("div",{className:"search-wrap",children:[r.jsx("span",{className:"search-icon",children:r.jsx(xp,{size:13})}),r.jsx("input",{className:"dock-search",type:"text","aria-label":"Filtrar estações por hostname, usuário, IP ou setor",placeholder:"Filtrar hostname, usuário, IP...",value:Lt,onChange:h=>to(h.target.value)})]})]}),Ao.length===0&&r.jsxs("div",{style:{fontSize:"0.78rem",color:de.colors.textSecondary,display:"flex",alignItems:"center",gap:"12px"},children:[r.jsx("span",{children:"Nenhuma estação encontrada nesta unidade."}),((Ls=e.user)==null?void 0:Ls.role)!=="DEMO"&&r.jsx("button",{type:"button",onClick:Io,style:{background:"transparent",border:"none",padding:0,cursor:"pointer",color:de.colors.brandPrimary,textDecoration:"underline",fontWeight:600,fontSize:"inherit"},children:"Baixar Agente (.exe)"})]}),Ao.map(h=>{const I=de.colors.status[h.health_status]||de.colors.status.NORMAL,y=(ft==null?void 0:ft.id)===h.id,z=Math.min(100,Math.max(0,Number(h.cpu_usage_pct||0))),V=Math.min(100,Math.max(0,Number(h.ram_usage_pct||0))),xe=Math.min(100,Math.max(0,Number(h.disk_usage_pct||0))),we=Math.max(0,Math.floor(Number(h.idle_seconds||0))),nn=cp(h.agent_version,"2.3.0"),Ft=Ad(h,gr),Dt=h.last_seen_at?Math.max(0,Math.floor((gr-new Date(h.last_seen_at).getTime())/1e3)):0,Br=Ft.isInactive24h?`Inativo >24h (${ui(Ft.seconds)})`:h.health_status==="OFFLINE"?`Desligado há ${ui(Dt)}`:nn?`Ativo (${h.agent_version||"2.2.0"})`:we<180?`Em uso (${ui(we)})`:`Ocioso há ${ui(we)}`,Hr=Ft.isInactive24h?de.colors.status.CRITICAL:h.health_status==="OFFLINE"?de.colors.status.OFFLINE:we<180?de.colors.status.NORMAL:de.colors.status.WARNING,Mo=h.health_status==="NORMAL"?"Online":h.health_status==="WARNING"?"Atenção":h.health_status==="CRITICAL"?"Crítico":"Offline";return r.jsxs(fw,{type:"button",$selected:y,$inact:Ft.isInactive24h,$prnOk:!!h.spooler_running,onClick:()=>{J(h.id),ln(h),Y("FOCUS"),br()},children:[r.jsxs("div",{className:"n-top",children:[r.jsxs("span",{className:"n-sector",children:[r.jsx(Ed,{$color:I}),h.sector_code]}),r.jsx("span",{children:Mo})]}),r.jsxs("div",{className:"n-host",title:h.logged_user&&h.health_status!=="OFFLINE"?`${h.hostname} · ${h.logged_user}`:h.hostname,children:[r.jsx("span",{children:an==="USER"&&h.health_status!=="OFFLINE"&&h.logged_user?h.logged_user:h.hostname}),r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[Number(h.pending_messages_count||0)>0&&r.jsxs("span",{title:`${h.pending_messages_count} mensagem(ns) pendente(s)`,style:{display:"inline-flex",alignItems:"center",gap:2,padding:"0 5px",borderRadius:999,background:"#F0FDFA",border:"1px solid rgba(15, 118, 110, 0.4)",color:wa,fontSize:"0.64rem",fontWeight:700},children:[r.jsx(ks,{size:10}),h.pending_messages_count]}),r.jsx("span",{className:"n-prn",title:h.spooler_running?"Spooler de impressão ativo":"Spooler de impressão parado",children:r.jsx(es,{size:13})})]})]}),r.jsxs("div",{className:"n-metrics",children:["CPU ",z.toFixed(0),"% · RAM ",V.toFixed(0),"% · ",h.ip_address]}),r.jsxs("div",{className:"n-activity",style:{color:Hr},children:[Ft.isInactive24h&&r.jsx(ts,{size:12}),r.jsx("span",{children:Br})]}),r.jsxs("div",{className:"n-bars",children:[r.jsx("div",{className:"bar-track",title:`CPU: ${z.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${z}%`,background:de.colors.status.NORMAL}})}),r.jsx("div",{className:"bar-track",title:`RAM: ${V.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${V}%`,background:de.colors.brandPrimaryLight}})}),r.jsx("div",{className:"bar-track",title:`Disco: ${xe.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${xe}%`,background:de.colors.status.OFFLINE}})})]})]},h.id)})]})]})]}),(!hn||os&&Ie)&&r.jsx(Yv,{onClick:()=>{zr(!0),mr(!1)},"aria-hidden":"true"}),os&&Ie&&r.jsx(_b,{token:e.token,diagnostics:Ie,units:m,chatMessages:N,taskCatalog:Q,currentUser:e.user||{name:"Operador",role:"VIEWER"},requestedTab:$t,policySyncNonce:wn,remoteSyncNonce:Cn,energySyncNonce:Gn,softwareSyncNonce:ur,healthThresholds:qn,onManageMachinePolicies:h=>{fr("POLICIES"),hr(h||null),X("SETTINGS")},onOpenRemoteSettings:()=>{fr("REMOTE"),X("SETTINGS")},onOpenMachineAudit:((Po=e.user)==null?void 0:Po.role)==="ADMIN_N2"?h=>{h!=null&&h.id&&(lt({machineId:Number(h.id),hostname:h.hostname||"",ipAddress:h.ip_address||"",unitName:h.unit_name||"",sectorName:h.sector_name||"",nonce:Date.now()}),X("MONITORING"))}:null,onDispatchTask:ao,onLoadPrinters:mt,onRefreshTelemetryNow:((qa=e.user)==null?void 0:qa.role)==="DEMO"?null:en,onUpdateMachineAgent:Hn,onSendMessage:Fr,onAckMessages:Ts,onUpdateLocation:lo,onDeleteMachine:Ei,onFocusCamera:()=>Y("FOCUS"),onClose:()=>mr(!1)})]}):r.jsx(Lv,{$lockScroll:O==="MESSAGES",children:r.jsxs(v.Suspense,{fallback:r.jsx(Ov,{children:"Carregando módulo..."}),children:[O==="NETWORK"&&r.jsx(Av,{units:m,allMachines:Or,networkDevices:Vt,energyByUnit:Mr,nowTimestamp:gr,socketConnected:he,onOpenUnitInMap:co,onOpenMachineChatInMap:ki,onRefreshFleet:()=>st(e.token,x,_e)}),O==="MESSAGES"&&r.jsx(Tv,{token:e.token,currentUser:e.user,units:m,allMachines:$,alerts:B,nowTimestamp:gr,targetMachineRequest:E,latestMessageEvent:fe,latestAckEvent:ge,latestDeliveredEvent:Se,latestTaskEvent:Be,onOpenMachineInMap:tn,onRefreshUnits:()=>Re.getUnits(e.token).then(h=>g(h.units||[])).catch(()=>{})}),O==="INVENTORY"&&r.jsx($v,{token:e.token,units:m,allMachines:$,networkDevices:Vt,networkSyncNonce:Tt,softwareSyncNonce:ur,hardwareSyncNonce:Xr,initialTab:q,onConsumeInitialTab:()=>Ve(null),unseenHardwareCount:(($i=e.user)==null?void 0:$i.role)==="ADMIN_N2"?ht:0,onMarkHardwareChangesSeen:cn,latestDiscoveryEvent:Kn,currentUser:e.user,latestAgentVersion:(se==null?void 0:se.latest_version)||"2.18.0-native-exe",onOpenMachineInMap:tn,onOpenUnitInMap:(h,I)=>{const y=m.find(z=>Number(z.id)===Number(h));y&&co(y),I&&Yn(I)},onUpdateLocation:lo,onRevokeMachine:ls,onDeleteMachine:Ei,onRefreshFleet:()=>st(e.token,x,_e)}),O==="MONITORING"&&r.jsx(Rv,{token:e.token,units:m,allMachines:$,alerts:B,networkAlerts:pn,currentUser:e.user,latestAuditEvent:G,auditTargetRequest:rs,onConsumeAuditTarget:()=>lt(null),energySyncNonce:Gn,unseenAlertsCount:le,onMarkAlertsSeen:Ye,onOpenMachineInMap:tn,onOpenEnergySettings:()=>{pr("TARIFF"),fr("ENERGY"),X("SETTINGS")},onOpenPowerSchedules:()=>{pr("SHUTDOWN"),fr("ENERGY"),X("SETTINGS")},onRefreshFleet:()=>st(e.token,x,_e)}),O==="SETTINGS"&&r.jsx(Iv,{token:e.token,currentUser:e.user,units:m,allMachines:$,agentInfo:se,onDownloadAgent:((Ri=e.user)==null?void 0:Ri.role)==="DEMO"?null:Io,onRevokeMachine:ls,initialSection:Zr,energyInitialSubTab:Pr,policySyncNonce:wn,remoteSyncNonce:Cn,powerSyncNonce:Ir,policyTargetMachine:Sn,onClearPolicyTarget:()=>hr(null),healthThresholds:qn,onHealthThresholdsUpdated:h=>{h&&dr(h),st(e.token,x,_e)}})]})}),r.jsxs(Vv,{"aria-label":"Navegação rápida móvel","data-mobile-bottom-nav":"true",children:[r.jsxs(ma,{type:"button",$active:O==="NETWORK",onClick:()=>{W(!1),X("NETWORK")},children:[r.jsx(mi,{size:18}),r.jsx("span",{children:"Rede"})]}),r.jsxs(ma,{type:"button",$active:O==="MAP",onClick:()=>{W(!1),X("MAP")},children:[r.jsx(md,{size:18}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(ma,{type:"button",$active:O==="MESSAGES",$badgeTone:"msg",onClick:()=>{W(!1),X("MESSAGES")},children:[r.jsx(ks,{size:18}),r.jsx("span",{children:"Mensagens"}),nt>0&&r.jsx("span",{className:"b-badge",children:nt>99?"99+":nt})]}),r.jsxs(ma,{type:"button",$active:O==="INVENTORY",onClick:()=>{W(!1),X("INVENTORY")},children:[r.jsx(gd,{size:18}),r.jsx("span",{children:"Inventário"})]}),r.jsxs(ma,{type:"button",$active:O==="MONITORING"||O==="SETTINGS"||On,onClick:()=>W(h=>!h),children:[r.jsx(em,{size:18}),r.jsx("span",{children:"Mais"}),le>0&&r.jsx("span",{className:"b-badge",children:le>99?"99+":le})]})]}),On&&r.jsx(Uv,{"data-mobile-nav-backdrop":"true",onClick:()=>W(!1),children:r.jsxs(Wv,{role:"dialog","aria-modal":"true","aria-label":"Menu de navegação Pulso RMM","data-mobile-nav-sheet":"true",onClick:h=>h.stopPropagation(),children:[r.jsxs("div",{className:"m-sheet-head",children:[r.jsxs(zm,{children:[r.jsx(xc,{size:24}),r.jsxs("div",{className:"brand-copy",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx("span",{style:{fontSize:"0.7rem",color:de.colors.textSecondary},children:he?"Tempo real ativo":"Reconectando"})]})]}),r.jsx(ha,{type:"button",$iconOnly:!0,onClick:()=>W(!1),"aria-label":"Fechar menu",style:{width:38,height:38},children:r.jsx(Kr,{size:18})})]}),r.jsxs("div",{className:"m-user-card",children:[r.jsx("span",{className:"m-avatar",children:Mm(e.user.name)}),r.jsxs("div",{className:"m-user-meta",children:[r.jsx("span",{className:"m-user-name",children:Qd(e.user.name)}),r.jsxs("span",{className:"m-user-role",children:[Pm[e.user.role]||e.user.role," · ",e.user.email]})]})]}),r.jsxs("div",{className:"m-nav-list",children:[r.jsx("span",{className:"m-nav-section-label",children:"Módulos"}),r.jsx(_r,{type:"button",$active:O==="NETWORK",onClick:()=>{X("NETWORK"),W(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(mi,{size:17}),r.jsx("span",{children:"Rede (NOC)"})]})}),r.jsx(_r,{type:"button",$active:O==="MAP",onClick:()=>{X("MAP"),W(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(md,{size:17}),r.jsx("span",{children:"Mapa 3D"})]})}),r.jsxs(_r,{type:"button",$active:O==="MESSAGES",onClick:()=>{X("MESSAGES"),W(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(ks,{size:17}),r.jsx("span",{children:"Mensagens"})]}),nt>0&&r.jsx("span",{className:"item-badge msg",children:nt})]}),r.jsx(_r,{type:"button",$active:O==="INVENTORY",onClick:()=>{X("INVENTORY"),W(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(gd,{size:17}),r.jsx("span",{children:"Inventário"})]})}),r.jsxs(_r,{type:"button",$active:O==="MONITORING",onClick:()=>{X("MONITORING"),W(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(Qh,{size:17}),r.jsx("span",{children:"Monitoramento"})]}),le>0&&r.jsx("span",{className:"item-badge",children:le})]}),r.jsx(_r,{type:"button",$active:O==="SETTINGS",onClick:()=>{X("SETTINGS"),W(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Xh,{size:17}),r.jsx("span",{children:"Configurações"})]})}),xr&&O==="MAP"&&r.jsxs(r.Fragment,{children:[r.jsx("span",{className:"m-nav-section-label",children:"Unidade atual"}),r.jsx(_r,{type:"button",onClick:()=>{W(!1),$n("CREATE_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(hd,{size:17}),r.jsx("span",{children:"Nova unidade de saúde"})]})}),Pe&&r.jsx(_r,{type:"button",onClick:()=>{W(!1),$n("EDIT_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(dc,{size:17}),r.jsx("span",{children:"Editar unidade selecionada"})]})})]})]}),r.jsxs("div",{className:"m-sheet-footer",children:[((Ii=e.user)==null?void 0:Ii.role)!=="DEMO"&&r.jsx(_r,{type:"button",onClick:()=>{W(!1),Io()},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Kh,{size:17}),r.jsx("span",{children:"Baixar Agente (.exe)"})]})}),((Ai=e.user)==null?void 0:Ai.role)==="ADMIN_N2"&&r.jsx(_r,{type:"button",onClick:()=>{W(!1),p({open:!0,busy:!1,resultMsg:""})},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Yd,{size:17}),r.jsx("span",{children:"Atualizar agentes (OTA)"})]})}),r.jsx(_r,{type:"button",$danger:!0,onClick:()=>{W(!1),Dn("")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Yh,{size:17}),r.jsx("span",{children:"Encerrar sessão"})]})})]})]})})]}),r.jsx(Nv,{isOpen:Xn.isOpen,initialMode:Xn.mode,units:m,activeUnit:Pe,targetSector:Xn.targetSector,machines:Gt,onClose:is,onCreateUnit:Ic,onUpdateUnit:Ac,onDeleteUnit:Pc,onCreateSector:Mc,onUpdateSector:Ta,onDeleteSector:zc,onApplyCorporateTemplate:((Ti=e.user)==null?void 0:Ti.role)==="ADMIN_N2"?Tc:null,onReorganizeUnitLayout:((uo=e.user)==null?void 0:uo.role)==="ADMIN_N2"?Aa:null,defaultFloorLevel:ue!=="ALL"?Number(ue):1}),Ln&&O==="MAP"&&r.jsx(Qb,{token:e.token,deviceId:Ln,currentUser:e.user,syncNonce:Tt,onClose:()=>Yn(null),onDeletedDevice:()=>{Yn(null),st(e.token,x,_e)},onUpdatedDevice:()=>st(e.token,x,_e),onOpenProbeMachine:h=>{Yn(null);const I=$.find(y=>Number(y.id)===Number(h));I&&tn(I)}}),d.open&&r.jsx(hw,{onClick:()=>!d.busy&&p({open:!1,busy:!1,resultMsg:""}),children:r.jsxs(mw,{onClick:h=>h.stopPropagation(),role:"dialog","aria-modal":"true",children:[r.jsx("h3",{children:"Confirmar atualização global de agentes"}),r.jsxs("p",{children:["Esta operação enviará ordem de atualização silenciosa (com verificação obrigatória SHA-256) para todas as ",r.jsxs("strong",{children:[io.total," estação(ões)"]})," cadastradas no painel."]}),d.resultMsg&&r.jsx("div",{className:"modal-result",children:d.resultMsg}),r.jsxs("div",{className:"modal-actions",children:[r.jsx(xw,{type:"button",disabled:d.busy,onClick:()=>p({open:!1,busy:!1,resultMsg:""}),children:d.resultMsg?"Fechar":"Cancelar"}),!d.resultMsg&&r.jsx(gw,{type:"button",disabled:d.busy,onClick:To,children:d.busy?"Enviando...":"Confirmar atualização"})]})]})}),((Ka=e.user)==null?void 0:Ka.role)==="ADMIN_N2"&&ot&&r.jsxs(yw,{role:"status","aria-live":"polite",$downgrade:!!ot.has_downgrade,children:[r.jsxs("div",{className:"toast-head",children:[r.jsxs("span",{className:"toast-badge",children:[r.jsx(ts,{size:13}),ot.has_downgrade?"REDUÇÃO / REMOÇÃO DE HARDWARE":"ALTERAÇÃO DE HARDWARE"]}),r.jsx("span",{className:"toast-host",children:ot.hostname||`PC #${ot.machine_id||""}`})]}),r.jsx("div",{className:"toast-msg",children:ot.summary||"Alteração física de hardware detectada pela telemetria."}),r.jsxs("div",{className:"toast-actions",children:[r.jsx("button",{type:"button",className:"toast-btn",onClick:()=>Eo(null),children:"Fechar"}),r.jsx("button",{type:"button",className:"toast-btn primary",onClick:()=>{Ve("CHANGES"),X("INVENTORY"),Eo(null)},children:"Ver alterações"})]})]})]})}class ww extends Qt.Component{constructor(i){super(i);yh(this,"handleReload",()=>{window.location.reload()});this.state={hasError:!1,isChunkError:!1,errorMessage:""}}static getDerivedStateFromError(i){return{hasError:!0,isChunkError:Hd(i),errorMessage:String((i==null?void 0:i.message)||i||"")}}componentDidCatch(i){Hd(i)&&up()}render(){if(!this.state.hasError)return this.props.children;const{isChunkError:i,errorMessage:l}=this.state;return r.jsx("div",{style:{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#F6F7F5",padding:"24px",fontFamily:"'IBM Plex Sans', system-ui, -apple-system, sans-serif",color:"#1E2420"},children:r.jsxs("div",{style:{width:"100%",maxWidth:"460px",background:"#FFFFFF",border:"1px solid rgba(30, 36, 32, 0.12)",borderRadius:"14px",padding:"28px",boxShadow:"0 12px 32px rgba(17, 24, 20, 0.08)"},children:[r.jsx("div",{style:{display:"inline-flex",alignItems:"center",gap:"8px",padding:"4px 10px",borderRadius:"999px",background:"rgba(45, 106, 79, 0.1)",color:"#2D6A4F",fontSize:"0.75rem",fontWeight:600,marginBottom:"14px"},children:"Pulso RMM · Atualização do Painel"}),r.jsx("h1",{style:{margin:"0 0 10px",fontSize:"1.2rem",fontWeight:700,color:"#1E2420"},children:i?"Nova versão do painel disponível":"Não foi possível renderizar esta tela"}),r.jsx("p",{style:{margin:"0 0 18px",fontSize:"0.9rem",lineHeight:1.55,color:"#526056"},children:i?"O servidor recebeu uma atualização enquanto esta aba estava aberta. Recarregue o painel para baixar os arquivos mais recentes.":"Ocorreu uma falha inesperada ao carregar este módulo. Clique abaixo para recarregar o painel com segurança."}),!i&&l&&r.jsx("div",{style:{marginBottom:"18px",padding:"10px 12px",borderRadius:"8px",background:"#F6F7F5",border:"1px solid rgba(30, 36, 32, 0.09)",fontFamily:"'IBM Plex Mono', monospace",fontSize:"0.76rem",color:"#526056",wordBreak:"break-word"},children:l}),r.jsx("button",{type:"button",onClick:this.handleReload,style:{width:"100%",padding:"11px 16px",border:"none",borderRadius:"8px",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.9rem",fontWeight:600,cursor:"pointer"},children:"Recarregar painel"})]})})}}iy();Vx.createRoot(document.getElementById("root")).render(r.jsx(Qt.StrictMode,{children:r.jsx(ww,{children:r.jsx(bw,{})})}));export{rm as $,Re as A,Sc as B,xp as C,Pg as D,bm as E,_v as F,bc as G,Rg as H,Jh as I,Xh as J,hd as K,vm as L,wa as M,Eb as N,wc as O,Qb as P,Kr as Q,Qt as R,Aw as S,ir as T,gi as U,fi as V,kv as W,O1 as X,Cs as Y,cp as Z,M1 as _,fc as a,es as a0,Kh as a1,Nw as a2,n1 as a3,pc as a4,Kd as a5,a1 as a6,pi as a7,dc as a8,vc as a9,t1 as aA,yd as aB,Ig as aC,yc as aa,Ql as ab,mi as ac,ka as ad,yp as ae,gd as af,_w as ag,Cg as ah,sa as ai,e1 as aj,kw as ak,i1 as al,jw as am,$g as an,gp as ao,L1 as ap,xc as aq,Ct as ar,Ew as as,Cw as at,$w as au,Rw as av,de as aw,md as ax,Iw as ay,u1 as az,$r as b,Pw as c,Tg as d,ks as e,pe as f,Mg as g,k as h,Tw as i,r as j,l1 as k,ts as l,ns as m,ko as n,c1 as o,li as p,Lg as q,v as r,zw as s,Zh as t,qh as u,Mw as v,z1 as w,Vx as x,Zd as y,zx as z};
