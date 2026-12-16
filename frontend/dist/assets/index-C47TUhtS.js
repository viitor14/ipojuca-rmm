const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DigitalTwin3D-Cduuachk.js","assets/assetLoader-C9x-LtJH.js","assets/ModelShowcase-BLZCwxTy.js","assets/MonitoringAuditView-BRRAE17n.js","assets/RemoteRecordingPlayerModal-zl3BG-8w.js","assets/SettingsView-BClaUp8N.js"])))=>i.map(i=>d[i]);
var Tx=Object.defineProperty;var Px=(e,o,i)=>o in e?Tx(e,o,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[o]=i;var mh=(e,o,i)=>Px(e,typeof o!="symbol"?o+"":o,i);(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))l(d);new MutationObserver(d=>{for(const p of d)if(p.type==="childList")for(const m of p.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&l(m)}).observe(document,{childList:!0,subtree:!0});function i(d){const p={};return d.integrity&&(p.integrity=d.integrity),d.referrerPolicy&&(p.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?p.credentials="include":d.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function l(d){if(d.ep)return;d.ep=!0;const p=i(d);fetch(d.href,p)}})();function Mx(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Ku={exports:{}},Qi={},Yu={exports:{}},qe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gh;function zx(){if(gh)return qe;gh=1;var e=Symbol.for("react.element"),o=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),p=Symbol.for("react.provider"),m=Symbol.for("react.context"),g=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),H=Symbol.for("react.memo"),C=Symbol.for("react.lazy"),A=Symbol.iterator;function O(S){return S===null||typeof S!="object"?null:(S=A&&S[A]||S["@@iterator"],typeof S=="function"?S:null)}var J={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},oe=Object.assign,se={};function W(S,B,Ne){this.props=S,this.context=B,this.refs=se,this.updater=Ne||J}W.prototype.isReactComponent={},W.prototype.setState=function(S,B){if(typeof S!="object"&&typeof S!="function"&&S!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,S,B,"setState")},W.prototype.forceUpdate=function(S){this.updater.enqueueForceUpdate(this,S,"forceUpdate")};function q(){}q.prototype=W.prototype;function E(S,B,Ne){this.props=S,this.context=B,this.refs=se,this.updater=Ne||J}var I=E.prototype=new q;I.constructor=E,oe(I,W.prototype),I.isPureReactComponent=!0;var pe=Array.isArray,Q=Object.prototype.hasOwnProperty,he={current:null},ie={key:!0,ref:!0,__self:!0,__source:!0};function Se(S,B,Ne){var me,Me={},xe=null,K=null;if(B!=null)for(me in B.ref!==void 0&&(K=B.ref),B.key!==void 0&&(xe=""+B.key),B)Q.call(B,me)&&!ie.hasOwnProperty(me)&&(Me[me]=B[me]);var ce=arguments.length-2;if(ce===1)Me.children=Ne;else if(1<ce){for(var Pe=Array(ce),F=0;F<ce;F++)Pe[F]=arguments[F+2];Me.children=Pe}if(S&&S.defaultProps)for(me in ce=S.defaultProps,ce)Me[me]===void 0&&(Me[me]=ce[me]);return{$$typeof:e,type:S,key:xe,ref:K,props:Me,_owner:he.current}}function b(S,B){return{$$typeof:e,type:S.type,key:B,ref:S.ref,props:S.props,_owner:S._owner}}function Be(S){return typeof S=="object"&&S!==null&&S.$$typeof===e}function ge(S){var B={"=":"=0",":":"=2"};return"$"+S.replace(/[=:]/g,function(Ne){return B[Ne]})}var je=/\/+/g;function D(S,B){return typeof S=="object"&&S!==null&&S.key!=null?ge(""+S.key):B.toString(36)}function ae(S,B,Ne,me,Me){var xe=typeof S;(xe==="undefined"||xe==="boolean")&&(S=null);var K=!1;if(S===null)K=!0;else switch(xe){case"string":case"number":K=!0;break;case"object":switch(S.$$typeof){case e:case o:K=!0}}if(K)return K=S,Me=Me(K),S=me===""?"."+D(K,0):me,pe(Me)?(Ne="",S!=null&&(Ne=S.replace(je,"$&/")+"/"),ae(Me,B,Ne,"",function(F){return F})):Me!=null&&(Be(Me)&&(Me=b(Me,Ne+(!Me.key||K&&K.key===Me.key?"":(""+Me.key).replace(je,"$&/")+"/")+S)),B.push(Me)),1;if(K=0,me=me===""?".":me+":",pe(S))for(var ce=0;ce<S.length;ce++){xe=S[ce];var Pe=me+D(xe,ce);K+=ae(xe,B,Ne,Pe,Me)}else if(Pe=O(S),typeof Pe=="function")for(S=Pe.call(S),ce=0;!(xe=S.next()).done;)xe=xe.value,Pe=me+D(xe,ce++),K+=ae(xe,B,Ne,Pe,Me);else if(xe==="object")throw B=String(S),Error("Objects are not valid as a React child (found: "+(B==="[object Object]"?"object with keys {"+Object.keys(S).join(", ")+"}":B)+"). If you meant to render a collection of children, use an array instead.");return K}function ze(S,B,Ne){if(S==null)return S;var me=[],Me=0;return ae(S,me,"","",function(xe){return B.call(Ne,xe,Me++)}),me}function Re(S){if(S._status===-1){var B=S._result;B=B(),B.then(function(Ne){(S._status===0||S._status===-1)&&(S._status=1,S._result=Ne)},function(Ne){(S._status===0||S._status===-1)&&(S._status=2,S._result=Ne)}),S._status===-1&&(S._status=0,S._result=B)}if(S._status===1)return S._result.default;throw S._result}var be={current:null},T={transition:null},V={ReactCurrentDispatcher:be,ReactCurrentBatchConfig:T,ReactCurrentOwner:he};function X(){throw Error("act(...) is not supported in production builds of React.")}return qe.Children={map:ze,forEach:function(S,B,Ne){ze(S,function(){B.apply(this,arguments)},Ne)},count:function(S){var B=0;return ze(S,function(){B++}),B},toArray:function(S){return ze(S,function(B){return B})||[]},only:function(S){if(!Be(S))throw Error("React.Children.only expected to receive a single React element child.");return S}},qe.Component=W,qe.Fragment=i,qe.Profiler=d,qe.PureComponent=E,qe.StrictMode=l,qe.Suspense=x,qe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=V,qe.act=X,qe.cloneElement=function(S,B,Ne){if(S==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+S+".");var me=oe({},S.props),Me=S.key,xe=S.ref,K=S._owner;if(B!=null){if(B.ref!==void 0&&(xe=B.ref,K=he.current),B.key!==void 0&&(Me=""+B.key),S.type&&S.type.defaultProps)var ce=S.type.defaultProps;for(Pe in B)Q.call(B,Pe)&&!ie.hasOwnProperty(Pe)&&(me[Pe]=B[Pe]===void 0&&ce!==void 0?ce[Pe]:B[Pe])}var Pe=arguments.length-2;if(Pe===1)me.children=Ne;else if(1<Pe){ce=Array(Pe);for(var F=0;F<Pe;F++)ce[F]=arguments[F+2];me.children=ce}return{$$typeof:e,type:S.type,key:Me,ref:xe,props:me,_owner:K}},qe.createContext=function(S){return S={$$typeof:m,_currentValue:S,_currentValue2:S,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},S.Provider={$$typeof:p,_context:S},S.Consumer=S},qe.createElement=Se,qe.createFactory=function(S){var B=Se.bind(null,S);return B.type=S,B},qe.createRef=function(){return{current:null}},qe.forwardRef=function(S){return{$$typeof:g,render:S}},qe.isValidElement=Be,qe.lazy=function(S){return{$$typeof:C,_payload:{_status:-1,_result:S},_init:Re}},qe.memo=function(S,B){return{$$typeof:H,type:S,compare:B===void 0?null:B}},qe.startTransition=function(S){var B=T.transition;T.transition={};try{S()}finally{T.transition=B}},qe.unstable_act=X,qe.useCallback=function(S,B){return be.current.useCallback(S,B)},qe.useContext=function(S){return be.current.useContext(S)},qe.useDebugValue=function(){},qe.useDeferredValue=function(S){return be.current.useDeferredValue(S)},qe.useEffect=function(S,B){return be.current.useEffect(S,B)},qe.useId=function(){return be.current.useId()},qe.useImperativeHandle=function(S,B,Ne){return be.current.useImperativeHandle(S,B,Ne)},qe.useInsertionEffect=function(S,B){return be.current.useInsertionEffect(S,B)},qe.useLayoutEffect=function(S,B){return be.current.useLayoutEffect(S,B)},qe.useMemo=function(S,B){return be.current.useMemo(S,B)},qe.useReducer=function(S,B,Ne){return be.current.useReducer(S,B,Ne)},qe.useRef=function(S){return be.current.useRef(S)},qe.useState=function(S){return be.current.useState(S)},qe.useSyncExternalStore=function(S,B,Ne){return be.current.useSyncExternalStore(S,B,Ne)},qe.useTransition=function(){return be.current.useTransition()},qe.version="18.3.1",qe}var xh;function qd(){return xh||(xh=1,Yu.exports=zx()),Yu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yh;function Lx(){if(yh)return Qi;yh=1;var e=qd(),o=Symbol.for("react.element"),i=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,d=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,p={key:!0,ref:!0,__self:!0,__source:!0};function m(g,x,H){var C,A={},O=null,J=null;H!==void 0&&(O=""+H),x.key!==void 0&&(O=""+x.key),x.ref!==void 0&&(J=x.ref);for(C in x)l.call(x,C)&&!p.hasOwnProperty(C)&&(A[C]=x[C]);if(g&&g.defaultProps)for(C in x=g.defaultProps,x)A[C]===void 0&&(A[C]=x[C]);return{$$typeof:o,type:g,key:O,ref:J,props:A,_owner:d.current}}return Qi.Fragment=i,Qi.jsx=m,Qi.jsxs=m,Qi}var bh;function Ox(){return bh||(bh=1,Ku.exports=Lx()),Ku.exports}var r=Ox(),w=qd();const Qt=Mx(w);var Ml={},Qu={exports:{}},Mn={},Xu={exports:{}},Ju={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vh;function Fx(){return vh||(vh=1,(function(e){function o(T,V){var X=T.length;T.push(V);e:for(;0<X;){var S=X-1>>>1,B=T[S];if(0<d(B,V))T[S]=V,T[X]=B,X=S;else break e}}function i(T){return T.length===0?null:T[0]}function l(T){if(T.length===0)return null;var V=T[0],X=T.pop();if(X!==V){T[0]=X;e:for(var S=0,B=T.length,Ne=B>>>1;S<Ne;){var me=2*(S+1)-1,Me=T[me],xe=me+1,K=T[xe];if(0>d(Me,X))xe<B&&0>d(K,Me)?(T[S]=K,T[xe]=X,S=xe):(T[S]=Me,T[me]=X,S=me);else if(xe<B&&0>d(K,X))T[S]=K,T[xe]=X,S=xe;else break e}}return V}function d(T,V){var X=T.sortIndex-V.sortIndex;return X!==0?X:T.id-V.id}if(typeof performance=="object"&&typeof performance.now=="function"){var p=performance;e.unstable_now=function(){return p.now()}}else{var m=Date,g=m.now();e.unstable_now=function(){return m.now()-g}}var x=[],H=[],C=1,A=null,O=3,J=!1,oe=!1,se=!1,W=typeof setTimeout=="function"?setTimeout:null,q=typeof clearTimeout=="function"?clearTimeout:null,E=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function I(T){for(var V=i(H);V!==null;){if(V.callback===null)l(H);else if(V.startTime<=T)l(H),V.sortIndex=V.expirationTime,o(x,V);else break;V=i(H)}}function pe(T){if(se=!1,I(T),!oe)if(i(x)!==null)oe=!0,Re(Q);else{var V=i(H);V!==null&&be(pe,V.startTime-T)}}function Q(T,V){oe=!1,se&&(se=!1,q(Se),Se=-1),J=!0;var X=O;try{for(I(V),A=i(x);A!==null&&(!(A.expirationTime>V)||T&&!ge());){var S=A.callback;if(typeof S=="function"){A.callback=null,O=A.priorityLevel;var B=S(A.expirationTime<=V);V=e.unstable_now(),typeof B=="function"?A.callback=B:A===i(x)&&l(x),I(V)}else l(x);A=i(x)}if(A!==null)var Ne=!0;else{var me=i(H);me!==null&&be(pe,me.startTime-V),Ne=!1}return Ne}finally{A=null,O=X,J=!1}}var he=!1,ie=null,Se=-1,b=5,Be=-1;function ge(){return!(e.unstable_now()-Be<b)}function je(){if(ie!==null){var T=e.unstable_now();Be=T;var V=!0;try{V=ie(!0,T)}finally{V?D():(he=!1,ie=null)}}else he=!1}var D;if(typeof E=="function")D=function(){E(je)};else if(typeof MessageChannel<"u"){var ae=new MessageChannel,ze=ae.port2;ae.port1.onmessage=je,D=function(){ze.postMessage(null)}}else D=function(){W(je,0)};function Re(T){ie=T,he||(he=!0,D())}function be(T,V){Se=W(function(){T(e.unstable_now())},V)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(T){T.callback=null},e.unstable_continueExecution=function(){oe||J||(oe=!0,Re(Q))},e.unstable_forceFrameRate=function(T){0>T||125<T?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<T?Math.floor(1e3/T):5},e.unstable_getCurrentPriorityLevel=function(){return O},e.unstable_getFirstCallbackNode=function(){return i(x)},e.unstable_next=function(T){switch(O){case 1:case 2:case 3:var V=3;break;default:V=O}var X=O;O=V;try{return T()}finally{O=X}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(T,V){switch(T){case 1:case 2:case 3:case 4:case 5:break;default:T=3}var X=O;O=T;try{return V()}finally{O=X}},e.unstable_scheduleCallback=function(T,V,X){var S=e.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?S+X:S):X=S,T){case 1:var B=-1;break;case 2:B=250;break;case 5:B=1073741823;break;case 4:B=1e4;break;default:B=5e3}return B=X+B,T={id:C++,callback:V,priorityLevel:T,startTime:X,expirationTime:B,sortIndex:-1},X>S?(T.sortIndex=X,o(H,T),i(x)===null&&T===i(H)&&(se?(q(Se),Se=-1):se=!0,be(pe,X-S))):(T.sortIndex=B,o(x,T),oe||J||(oe=!0,Re(Q))),T},e.unstable_shouldYield=ge,e.unstable_wrapCallback=function(T){var V=O;return function(){var X=O;O=V;try{return T.apply(this,arguments)}finally{O=X}}}})(Ju)),Ju}var wh;function Dx(){return wh||(wh=1,Xu.exports=Fx()),Xu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Sh;function Bx(){if(Sh)return Mn;Sh=1;var e=qd(),o=Dx();function i(t){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+t,s=1;s<arguments.length;s++)n+="&args[]="+encodeURIComponent(arguments[s]);return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var l=new Set,d={};function p(t,n){m(t,n),m(t+"Capture",n)}function m(t,n){for(d[t]=n,t=0;t<n.length;t++)l.add(n[t])}var g=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),x=Object.prototype.hasOwnProperty,H=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,C={},A={};function O(t){return x.call(A,t)?!0:x.call(C,t)?!1:H.test(t)?A[t]=!0:(C[t]=!0,!1)}function J(t,n,s,a){if(s!==null&&s.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return a?!1:s!==null?!s.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function oe(t,n,s,a){if(n===null||typeof n>"u"||J(t,n,s,a))return!0;if(a)return!1;if(s!==null)switch(s.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function se(t,n,s,a,c,u,f){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=a,this.attributeNamespace=c,this.mustUseProperty=s,this.propertyName=t,this.type=n,this.sanitizeURL=u,this.removeEmptyString=f}var W={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){W[t]=new se(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var n=t[0];W[n]=new se(n,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){W[t]=new se(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){W[t]=new se(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){W[t]=new se(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){W[t]=new se(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){W[t]=new se(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){W[t]=new se(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){W[t]=new se(t,5,!1,t.toLowerCase(),null,!1,!1)});var q=/[\-:]([a-z])/g;function E(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var n=t.replace(q,E);W[n]=new se(n,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var n=t.replace(q,E);W[n]=new se(n,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var n=t.replace(q,E);W[n]=new se(n,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){W[t]=new se(t,1,!1,t.toLowerCase(),null,!1,!1)}),W.xlinkHref=new se("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){W[t]=new se(t,1,!1,t.toLowerCase(),null,!0,!0)});function I(t,n,s,a){var c=W.hasOwnProperty(n)?W[n]:null;(c!==null?c.type!==0:a||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(oe(n,s,c,a)&&(s=null),a||c===null?O(n)&&(s===null?t.removeAttribute(n):t.setAttribute(n,""+s)):c.mustUseProperty?t[c.propertyName]=s===null?c.type===3?!1:"":s:(n=c.attributeName,a=c.attributeNamespace,s===null?t.removeAttribute(n):(c=c.type,s=c===3||c===4&&s===!0?"":""+s,a?t.setAttributeNS(a,n,s):t.setAttribute(n,s))))}var pe=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Q=Symbol.for("react.element"),he=Symbol.for("react.portal"),ie=Symbol.for("react.fragment"),Se=Symbol.for("react.strict_mode"),b=Symbol.for("react.profiler"),Be=Symbol.for("react.provider"),ge=Symbol.for("react.context"),je=Symbol.for("react.forward_ref"),D=Symbol.for("react.suspense"),ae=Symbol.for("react.suspense_list"),ze=Symbol.for("react.memo"),Re=Symbol.for("react.lazy"),be=Symbol.for("react.offscreen"),T=Symbol.iterator;function V(t){return t===null||typeof t!="object"?null:(t=T&&t[T]||t["@@iterator"],typeof t=="function"?t:null)}var X=Object.assign,S;function B(t){if(S===void 0)try{throw Error()}catch(s){var n=s.stack.trim().match(/\n( *(at )?)/);S=n&&n[1]||""}return`
`+S+t}var Ne=!1;function me(t,n){if(!t||Ne)return"";Ne=!0;var s=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(L){var a=L}Reflect.construct(t,[],n)}else{try{n.call()}catch(L){a=L}t.call(n.prototype)}else{try{throw Error()}catch(L){a=L}t()}}catch(L){if(L&&a&&typeof L.stack=="string"){for(var c=L.stack.split(`
`),u=a.stack.split(`
`),f=c.length-1,v=u.length-1;1<=f&&0<=v&&c[f]!==u[v];)v--;for(;1<=f&&0<=v;f--,v--)if(c[f]!==u[v]){if(f!==1||v!==1)do if(f--,v--,0>v||c[f]!==u[v]){var N=`
`+c[f].replace(" at new "," at ");return t.displayName&&N.includes("<anonymous>")&&(N=N.replace("<anonymous>",t.displayName)),N}while(1<=f&&0<=v);break}}}finally{Ne=!1,Error.prepareStackTrace=s}return(t=t?t.displayName||t.name:"")?B(t):""}function Me(t){switch(t.tag){case 5:return B(t.type);case 16:return B("Lazy");case 13:return B("Suspense");case 19:return B("SuspenseList");case 0:case 2:case 15:return t=me(t.type,!1),t;case 11:return t=me(t.type.render,!1),t;case 1:return t=me(t.type,!0),t;default:return""}}function xe(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ie:return"Fragment";case he:return"Portal";case b:return"Profiler";case Se:return"StrictMode";case D:return"Suspense";case ae:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case ge:return(t.displayName||"Context")+".Consumer";case Be:return(t._context.displayName||"Context")+".Provider";case je:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ze:return n=t.displayName||null,n!==null?n:xe(t.type)||"Memo";case Re:n=t._payload,t=t._init;try{return xe(t(n))}catch{}}return null}function K(t){var n=t.type;switch(t.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=n.render,t=t.displayName||t.name||"",n.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return xe(n);case 8:return n===Se?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function ce(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Pe(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function F(t){var n=Pe(t)?"checked":"value",s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n),a=""+t[n];if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var c=s.get,u=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(f){a=""+f,u.call(this,f)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(f){a=""+f},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Ye(t){t._valueTracker||(t._valueTracker=F(t))}function Ze(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var s=n.getValue(),a="";return t&&(a=Pe(t)?t.checked?"true":"false":t.value),t=a,t!==s?(n.setValue(t),!0):!1}function vt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Tt(t,n){var s=n.checked;return X({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:s??t._wrapperState.initialChecked})}function Xt(t,n){var s=n.defaultValue==null?"":n.defaultValue,a=n.checked!=null?n.checked:n.defaultChecked;s=ce(n.value!=null?n.value:s),t._wrapperState={initialChecked:a,initialValue:s,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function ut(t,n){n=n.checked,n!=null&&I(t,"checked",n,!1)}function Qe(t,n){ut(t,n);var s=ce(n.value),a=n.type;if(s!=null)a==="number"?(s===0&&t.value===""||t.value!=s)&&(t.value=""+s):t.value!==""+s&&(t.value=""+s);else if(a==="submit"||a==="reset"){t.removeAttribute("value");return}n.hasOwnProperty("value")?Ut(t,n.type,s):n.hasOwnProperty("defaultValue")&&Ut(t,n.type,ce(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(t.defaultChecked=!!n.defaultChecked)}function Ct(t,n,s){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var a=n.type;if(!(a!=="submit"&&a!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+t._wrapperState.initialValue,s||n===t.value||(t.value=n),t.defaultValue=n}s=t.name,s!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,s!==""&&(t.name=s)}function Ut(t,n,s){(n!=="number"||vt(t.ownerDocument)!==t)&&(s==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+s&&(t.defaultValue=""+s))}var Jt=Array.isArray;function Wt(t,n,s,a){if(t=t.options,n){n={};for(var c=0;c<s.length;c++)n["$"+s[c]]=!0;for(s=0;s<t.length;s++)c=n.hasOwnProperty("$"+t[s].value),t[s].selected!==c&&(t[s].selected=c),c&&a&&(t[s].defaultSelected=!0)}else{for(s=""+ce(s),n=null,c=0;c<t.length;c++){if(t[c].value===s){t[c].selected=!0,a&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function bn(t,n){if(n.dangerouslySetInnerHTML!=null)throw Error(i(91));return X({},n,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function at(t,n){var s=n.value;if(s==null){if(s=n.children,n=n.defaultValue,s!=null){if(n!=null)throw Error(i(92));if(Jt(s)){if(1<s.length)throw Error(i(93));s=s[0]}n=s}n==null&&(n=""),s=n}t._wrapperState={initialValue:ce(s)}}function _n(t,n){var s=ce(n.value),a=ce(n.defaultValue);s!=null&&(s=""+s,s!==t.value&&(t.value=s),n.defaultValue==null&&t.defaultValue!==s&&(t.defaultValue=s)),a!=null&&(t.defaultValue=""+a)}function Xe(t){var n=t.textContent;n===t._wrapperState.initialValue&&n!==""&&n!==null&&(t.value=n)}function Vt(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Pt(t,n){return t==null||t==="http://www.w3.org/1999/xhtml"?Vt(n):t==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var cn,Zt=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,s,a,c){MSApp.execUnsafeLocalFunction(function(){return t(n,s,a,c)})}:t})(function(t,n){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=n;else{for(cn=cn||document.createElement("div"),cn.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=cn.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;n.firstChild;)t.appendChild(n.firstChild)}});function Rt(t,n){if(n){var s=t.firstChild;if(s&&s===t.lastChild&&s.nodeType===3){s.nodeValue=n;return}}t.textContent=n}var wt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Wn=["Webkit","ms","Moz","O"];Object.keys(wt).forEach(function(t){Wn.forEach(function(n){n=n+t.charAt(0).toUpperCase()+t.substring(1),wt[n]=wt[t]})});function lr(t,n,s){return n==null||typeof n=="boolean"||n===""?"":s||typeof n!="number"||n===0||wt.hasOwnProperty(t)&&wt[t]?(""+n).trim():n+"px"}function Ar(t,n){t=t.style;for(var s in n)if(n.hasOwnProperty(s)){var a=s.indexOf("--")===0,c=lr(s,n[s],a);s==="float"&&(s="cssFloat"),a?t.setProperty(s,c):t[s]=c}}var Mt=X({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function cr(t,n){if(n){if(Mt[t]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(i(137,t));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(i(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(i(61))}if(n.style!=null&&typeof n.style!="object")throw Error(i(62))}}function Tr(t,n){if(t.indexOf("-")===-1)return typeof n.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Qr=null;function et(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Y=null,Ue=null,ot=null;function So(t){if(t=Mi(t)){if(typeof Y!="function")throw Error(i(280));var n=t.stateNode;n&&(n=Qa(n),Y(t.stateNode,t.type,n))}}function en(t){Ue?ot?ot.push(t):ot=[t]:Ue=t}function Pr(){if(Ue){var t=Ue,n=ot;if(ot=Ue=null,So(t),n)for(t=0;t<n.length;t++)So(n[t])}}function Vn(t,n){return t(n)}function ur(){}var Mr=!1;function dr(t,n,s){if(Mr)return t(n,s);Mr=!0;try{return Vn(t,n,s)}finally{Mr=!1,(Ue!==null||ot!==null)&&(ur(),Pr())}}function zr(t,n){var s=t.stateNode;if(s===null)return null;var a=Qa(s);if(a===null)return null;s=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break e;default:t=!1}if(t)return null;if(s&&typeof s!="function")throw Error(i(231,n,typeof s));return s}var Xr=!1;if(g)try{var Gn={};Object.defineProperty(Gn,"passive",{get:function(){Xr=!0}}),window.addEventListener("test",Gn,Gn),window.removeEventListener("test",Gn,Gn)}catch{Xr=!1}function St(t,n,s,a,c,u,f,v,N){var L=Array.prototype.slice.call(arguments,3);try{n.apply(s,L)}catch(ee){this.onError(ee)}}var zn=!1,qn=null,Jr=!1,pr=null,vn={onError:function(t){zn=!0,qn=t}};function fr(t,n,s,a,c,u,f,v,N){zn=!1,qn=null,St.apply(vn,arguments)}function ts(t,n,s,a,c,u,f,v,N){if(fr.apply(this,arguments),zn){if(zn){var L=qn;zn=!1,qn=null}else throw Error(i(198));Jr||(Jr=!0,pr=L)}}function lt(t){var n=t,s=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(s=n.return),t=n.return;while(t)}return n.tag===3?s:null}function Ln(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function U(t){if(lt(t)!==t)throw Error(i(188))}function ns(t){var n=t.alternate;if(!n){if(n=lt(t),n===null)throw Error(i(188));return n!==t?null:t}for(var s=t,a=n;;){var c=s.return;if(c===null)break;var u=c.alternate;if(u===null){if(a=c.return,a!==null){s=a;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===s)return U(c),t;if(u===a)return U(c),n;u=u.sibling}throw Error(i(188))}if(s.return!==a.return)s=c,a=u;else{for(var f=!1,v=c.child;v;){if(v===s){f=!0,s=c,a=u;break}if(v===a){f=!0,a=c,s=u;break}v=v.sibling}if(!f){for(v=u.child;v;){if(v===s){f=!0,s=u,a=c;break}if(v===a){f=!0,a=u,s=c;break}v=v.sibling}if(!f)throw Error(i(189))}}if(s.alternate!==a)throw Error(i(190))}if(s.tag!==3)throw Error(i(188));return s.stateNode.current===s?t:n}function hr(t){return t=ns(t),t!==null?Zr(t):null}function Zr(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var n=Zr(t);if(n!==null)return n;t=t.sibling}return null}var jo=o.unstable_scheduleCallback,zt=o.unstable_cancelCallback,eo=o.unstable_shouldYield,un=o.unstable_requestPaint,dt=o.unstable_now,dn=o.unstable_getCurrentPriorityLevel,Lr=o.unstable_ImmediatePriority,to=o.unstable_UserBlockingPriority,tn=o.unstable_NormalPriority,No=o.unstable_LowPriority,Or=o.unstable_IdlePriority,Kn=null,Lt=null;function mr(t){if(Lt&&typeof Lt.onCommitFiberRoot=="function")try{Lt.onCommitFiberRoot(Kn,t,void 0,(t.current.flags&128)===128)}catch{}}var pn=Math.clz32?Math.clz32:rs,no=Math.log,wi=Math.LN2;function rs(t){return t>>>=0,t===0?32:31-(no(t)/wi|0)|0}var ko=64,Yn=4194304;function On(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Fn(t,n){var s=t.pendingLanes;if(s===0)return 0;var a=0,c=t.suspendedLanes,u=t.pingedLanes,f=s&268435455;if(f!==0){var v=f&~c;v!==0?a=On(v):(u&=f,u!==0&&(a=On(u)))}else f=s&~c,f!==0?a=On(f):u!==0&&(a=On(u));if(a===0)return 0;if(n!==0&&n!==a&&(n&c)===0&&(c=a&-a,u=n&-n,c>=u||c===16&&(u&4194240)!==0))return n;if((a&4)!==0&&(a|=s&16),n=t.entangledLanes,n!==0)for(t=t.entanglements,n&=a;0<n;)s=31-pn(n),c=1<<s,a|=t[s],n&=~c;return a}function _o(t,n){switch(t){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Si(t,n){for(var s=t.suspendedLanes,a=t.pingedLanes,c=t.expirationTimes,u=t.pendingLanes;0<u;){var f=31-pn(u),v=1<<f,N=c[f];N===-1?((v&s)===0||(v&a)!==0)&&(c[f]=_o(v,n)):N<=n&&(t.expiredLanes|=v),u&=~v}}function gr(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function En(){var t=ko;return ko<<=1,(ko&4194240)===0&&(ko=64),t}function Eo(t){for(var n=[],s=0;31>s;s++)n.push(t);return n}function xr(t,n,s){t.pendingLanes|=n,n!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,n=31-pn(n),t[n]=s}function Qn(t,n){var s=t.pendingLanes&~n;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=n,t.mutableReadLanes&=n,t.entangledLanes&=n,n=t.entanglements;var a=t.eventTimes;for(t=t.expirationTimes;0<s;){var c=31-pn(s),u=1<<c;n[c]=0,a[c]=-1,t[c]=-1,s&=~u}}function ro(t,n){var s=t.entangledLanes|=n;for(t=t.entanglements;s;){var a=31-pn(s),c=1<<a;c&n|t[a]&n&&(t[a]|=n),s&=~c}}var Ke=0;function oo(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var st,Fr,Gt,os,Te,Cn=!1,yr=[],fn=null,j=null,z=null,re=new Map,ke=new Map,De=[],Le="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function ue(t,n){switch(t){case"focusin":case"focusout":fn=null;break;case"dragenter":case"dragleave":j=null;break;case"mouseover":case"mouseout":z=null;break;case"pointerover":case"pointerout":re.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ke.delete(n.pointerId)}}function We(t,n,s,a,c,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:s,eventSystemFlags:a,nativeEvent:u,targetContainers:[c]},n!==null&&(n=Mi(n),n!==null&&Fr(n)),t):(t.eventSystemFlags|=a,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function ft(t,n,s,a,c){switch(n){case"focusin":return fn=We(fn,t,n,s,a,c),!0;case"dragenter":return j=We(j,t,n,s,a,c),!0;case"mouseover":return z=We(z,t,n,s,a,c),!0;case"pointerover":var u=c.pointerId;return re.set(u,We(re.get(u)||null,t,n,s,a,c)),!0;case"gotpointercapture":return u=c.pointerId,ke.set(u,We(ke.get(u)||null,t,n,s,a,c)),!0}return!1}function Ve(t){var n=ps(t.target);if(n!==null){var s=lt(n);if(s!==null){if(n=s.tag,n===13){if(n=Ln(s),n!==null){t.blockedOn=n,Te(t.priority,function(){Gt(s)});return}}else if(n===3&&s.stateNode.current.memoizedState.isDehydrated){t.blockedOn=s.tag===3?s.stateNode.containerInfo:null;return}}}t.blockedOn=null}function tt(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var s=$o(t.domEventName,t.eventSystemFlags,n[0],t.nativeEvent);if(s===null){s=t.nativeEvent;var a=new s.constructor(s.type,s);Qr=a,s.target.dispatchEvent(a),Qr=null}else return n=Mi(s),n!==null&&Fr(n),t.blockedOn=s,!1;n.shift()}return!0}function jt(t,n,s){tt(t)&&s.delete(n)}function ct(){Cn=!1,fn!==null&&tt(fn)&&(fn=null),j!==null&&tt(j)&&(j=null),z!==null&&tt(z)&&(z=null),re.forEach(jt),ke.forEach(jt)}function Ot(t,n){t.blockedOn===n&&(t.blockedOn=null,Cn||(Cn=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,ct)))}function Xn(t){function n(c){return Ot(c,t)}if(0<yr.length){Ot(yr[0],t);for(var s=1;s<yr.length;s++){var a=yr[s];a.blockedOn===t&&(a.blockedOn=null)}}for(fn!==null&&Ot(fn,t),j!==null&&Ot(j,t),z!==null&&Ot(z,t),re.forEach(n),ke.forEach(n),s=0;s<De.length;s++)a=De[s],a.blockedOn===t&&(a.blockedOn=null);for(;0<De.length&&(s=De[0],s.blockedOn===null);)Ve(s),s.blockedOn===null&&De.shift()}var br=pe.ReactCurrentBatchConfig,Dn=!0;function pt(t,n,s,a){var c=Ke,u=br.transition;br.transition=null;try{Ke=1,ht(t,n,s,a)}finally{Ke=c,br.transition=u}}function Co(t,n,s,a){var c=Ke,u=br.transition;br.transition=null;try{Ke=4,ht(t,n,s,a)}finally{Ke=c,br.transition=u}}function ht(t,n,s,a){if(Dn){var c=$o(t,n,s,a);if(c===null)Oc(t,n,a,Ft,s),ue(t,a);else if(ft(c,t,n,s,a))a.stopPropagation();else if(ue(t,a),n&4&&-1<Le.indexOf(t)){for(;c!==null;){var u=Mi(c);if(u!==null&&st(u),u=$o(t,n,s,a),u===null&&Oc(t,n,a,Ft,s),u===c)break;c=u}c!==null&&a.stopPropagation()}else Oc(t,n,a,null,s)}}var Ft=null;function $o(t,n,s,a){if(Ft=null,t=et(a),t=ps(t),t!==null)if(n=lt(t),n===null)t=null;else if(s=n.tag,s===13){if(t=Ln(n),t!==null)return t;t=null}else if(s===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null);return Ft=t,null}function ss(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(dn()){case Lr:return 1;case to:return 4;case tn:case No:return 16;case Or:return 536870912;default:return 16}default:return 16}}var $n=null,is=null,Ro=null;function ka(){if(Ro)return Ro;var t,n=is,s=n.length,a,c="value"in $n?$n.value:$n.textContent,u=c.length;for(t=0;t<s&&n[t]===c[t];t++);var f=s-t;for(a=1;a<=f&&n[s-a]===c[u-a];a++);return Ro=c.slice(t,1<a?1-a:void 0)}function as(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function ls(){return!0}function vr(){return!1}function nn(t){function n(s,a,c,u,f){this._reactName=s,this._targetInst=c,this.type=a,this.nativeEvent=u,this.target=f,this.currentTarget=null;for(var v in t)t.hasOwnProperty(v)&&(s=t[v],this[v]=s?s(u):u[v]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?ls:vr,this.isPropagationStopped=vr,this}return X(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var s=this.nativeEvent;s&&(s.preventDefault?s.preventDefault():typeof s.returnValue!="unknown"&&(s.returnValue=!1),this.isDefaultPrevented=ls)},stopPropagation:function(){var s=this.nativeEvent;s&&(s.stopPropagation?s.stopPropagation():typeof s.cancelBubble!="unknown"&&(s.cancelBubble=!0),this.isPropagationStopped=ls)},persist:function(){},isPersistent:ls}),n}var so={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ji=nn(so),cs=X({},so,{view:0,detail:0}),jc=nn(cs),Ni,us,Dr,Ts=X({},cs,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ms,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Dr&&(Dr&&t.type==="mousemove"?(Ni=t.screenX-Dr.screenX,us=t.screenY-Dr.screenY):us=Ni=0,Dr=t),Ni)},movementY:function(t){return"movementY"in t?t.movementY:us}}),ki=nn(Ts),Nc=X({},Ts,{dataTransfer:0}),kc=nn(Nc),_a=X({},cs,{relatedTarget:0}),Ps=nn(_a),Ea=X({},so,{animationName:0,elapsedTime:0,pseudoElement:0}),_c=nn(Ea),Ca=X({},so,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Ec=nn(Ca),Cc=X({},so,{data:0}),$a=nn(Cc),$c={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ra={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ia={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Aa(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Ia[t])?!!n[t]:!1}function Ms(){return Aa}var Ta=X({},cs,{key:function(t){if(t.key){var n=$c[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=as(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Ra[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ms,charCode:function(t){return t.type==="keypress"?as(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?as(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Pa=nn(Ta),Ma=X({},Ts,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),_i=nn(Ma),za=X({},cs,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ms}),La=nn(za),Oa=X({},so,{propertyName:0,elapsedTime:0,pseudoElement:0}),Fa=nn(Oa),Da=X({},Ts,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Ba=nn(Da),Ha=[9,13,27,32],zs=g&&"CompositionEvent"in window,Io=null;g&&"documentMode"in document&&(Io=document.documentMode);var Ua=g&&"TextEvent"in window&&!Io,Ei=g&&(!zs||Io&&8<Io&&11>=Io),Ci=" ",h=!1;function $(t,n){switch(t){case"keyup":return Ha.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function y(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var M=!1;function G(t,n){switch(t){case"compositionend":return y(n);case"keypress":return n.which!==32?null:(h=!0,Ci);case"textInput":return t=n.data,t===Ci&&h?null:t;default:return null}}function ye(t,n){if(M)return t==="compositionend"||!zs&&$(t,n)?(t=ka(),Ro=is=$n=null,M=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Ei&&n.locale!=="ko"?null:n.data;default:return null}}var we={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function hn(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!we[t.type]:n==="textarea"}function It(t,n,s,a){en(a),n=qa(n,"onChange"),0<n.length&&(s=new ji("onChange","change",null,s,a),t.push({event:s,listeners:n}))}var Nt=null,Jn=null;function Ao(t){Rp(t,0)}function Br(t){var n=Bs(t);if(Ze(n))return t}function Rc(t,n){if(t==="change")return n}var io=!1;if(g){var To;if(g){var ds="oninput"in document;if(!ds){var hp=document.createElement("div");hp.setAttribute("oninput","return;"),ds=typeof hp.oninput=="function"}To=ds}else To=!1;io=To&&(!document.documentMode||9<document.documentMode)}function mp(){Nt&&(Nt.detachEvent("onpropertychange",gp),Jn=Nt=null)}function gp(t){if(t.propertyName==="value"&&Br(Jn)){var n=[];It(n,Jn,t,et(t)),dr(Ao,n)}}function Mg(t,n,s){t==="focusin"?(mp(),Nt=n,Jn=s,Nt.attachEvent("onpropertychange",gp)):t==="focusout"&&mp()}function zg(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Br(Jn)}function Lg(t,n){if(t==="click")return Br(n)}function Og(t,n){if(t==="input"||t==="change")return Br(n)}function Fg(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var wr=typeof Object.is=="function"?Object.is:Fg;function $i(t,n){if(wr(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var s=Object.keys(t),a=Object.keys(n);if(s.length!==a.length)return!1;for(a=0;a<s.length;a++){var c=s[a];if(!x.call(n,c)||!wr(t[c],n[c]))return!1}return!0}function xp(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function yp(t,n){var s=xp(t);t=0;for(var a;s;){if(s.nodeType===3){if(a=t+s.textContent.length,t<=n&&a>=n)return{node:s,offset:n-t};t=a}e:{for(;s;){if(s.nextSibling){s=s.nextSibling;break e}s=s.parentNode}s=void 0}s=xp(s)}}function bp(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?bp(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function vp(){for(var t=window,n=vt();n instanceof t.HTMLIFrameElement;){try{var s=typeof n.contentWindow.location.href=="string"}catch{s=!1}if(s)t=n.contentWindow;else break;n=vt(t.document)}return n}function Ic(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}function Dg(t){var n=vp(),s=t.focusedElem,a=t.selectionRange;if(n!==s&&s&&s.ownerDocument&&bp(s.ownerDocument.documentElement,s)){if(a!==null&&Ic(s)){if(n=a.start,t=a.end,t===void 0&&(t=n),"selectionStart"in s)s.selectionStart=n,s.selectionEnd=Math.min(t,s.value.length);else if(t=(n=s.ownerDocument||document)&&n.defaultView||window,t.getSelection){t=t.getSelection();var c=s.textContent.length,u=Math.min(a.start,c);a=a.end===void 0?u:Math.min(a.end,c),!t.extend&&u>a&&(c=a,a=u,u=c),c=yp(s,u);var f=yp(s,a);c&&f&&(t.rangeCount!==1||t.anchorNode!==c.node||t.anchorOffset!==c.offset||t.focusNode!==f.node||t.focusOffset!==f.offset)&&(n=n.createRange(),n.setStart(c.node,c.offset),t.removeAllRanges(),u>a?(t.addRange(n),t.extend(f.node,f.offset)):(n.setEnd(f.node,f.offset),t.addRange(n)))}}for(n=[],t=s;t=t.parentNode;)t.nodeType===1&&n.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<n.length;s++)t=n[s],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Bg=g&&"documentMode"in document&&11>=document.documentMode,Ls=null,Ac=null,Ri=null,Tc=!1;function wp(t,n,s){var a=s.window===s?s.document:s.nodeType===9?s:s.ownerDocument;Tc||Ls==null||Ls!==vt(a)||(a=Ls,"selectionStart"in a&&Ic(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Ri&&$i(Ri,a)||(Ri=a,a=qa(Ac,"onSelect"),0<a.length&&(n=new ji("onSelect","select",null,n,s),t.push({event:n,listeners:a}),n.target=Ls)))}function Wa(t,n){var s={};return s[t.toLowerCase()]=n.toLowerCase(),s["Webkit"+t]="webkit"+n,s["Moz"+t]="moz"+n,s}var Os={animationend:Wa("Animation","AnimationEnd"),animationiteration:Wa("Animation","AnimationIteration"),animationstart:Wa("Animation","AnimationStart"),transitionend:Wa("Transition","TransitionEnd")},Pc={},Sp={};g&&(Sp=document.createElement("div").style,"AnimationEvent"in window||(delete Os.animationend.animation,delete Os.animationiteration.animation,delete Os.animationstart.animation),"TransitionEvent"in window||delete Os.transitionend.transition);function Va(t){if(Pc[t])return Pc[t];if(!Os[t])return t;var n=Os[t],s;for(s in n)if(n.hasOwnProperty(s)&&s in Sp)return Pc[t]=n[s];return t}var jp=Va("animationend"),Np=Va("animationiteration"),kp=Va("animationstart"),_p=Va("transitionend"),Ep=new Map,Cp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Po(t,n){Ep.set(t,n),p(n,[t])}for(var Mc=0;Mc<Cp.length;Mc++){var zc=Cp[Mc],Hg=zc.toLowerCase(),Ug=zc[0].toUpperCase()+zc.slice(1);Po(Hg,"on"+Ug)}Po(jp,"onAnimationEnd"),Po(Np,"onAnimationIteration"),Po(kp,"onAnimationStart"),Po("dblclick","onDoubleClick"),Po("focusin","onFocus"),Po("focusout","onBlur"),Po(_p,"onTransitionEnd"),m("onMouseEnter",["mouseout","mouseover"]),m("onMouseLeave",["mouseout","mouseover"]),m("onPointerEnter",["pointerout","pointerover"]),m("onPointerLeave",["pointerout","pointerover"]),p("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),p("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),p("onBeforeInput",["compositionend","keypress","textInput","paste"]),p("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ii="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Wg=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ii));function $p(t,n,s){var a=t.type||"unknown-event";t.currentTarget=s,ts(a,n,void 0,t),t.currentTarget=null}function Rp(t,n){n=(n&4)!==0;for(var s=0;s<t.length;s++){var a=t[s],c=a.event;a=a.listeners;e:{var u=void 0;if(n)for(var f=a.length-1;0<=f;f--){var v=a[f],N=v.instance,L=v.currentTarget;if(v=v.listener,N!==u&&c.isPropagationStopped())break e;$p(c,v,L),u=N}else for(f=0;f<a.length;f++){if(v=a[f],N=v.instance,L=v.currentTarget,v=v.listener,N!==u&&c.isPropagationStopped())break e;$p(c,v,L),u=N}}}if(Jr)throw t=pr,Jr=!1,pr=null,t}function gt(t,n){var s=n[Wc];s===void 0&&(s=n[Wc]=new Set);var a=t+"__bubble";s.has(a)||(Ip(n,t,2,!1),s.add(a))}function Lc(t,n,s){var a=0;n&&(a|=4),Ip(s,t,a,n)}var Ga="_reactListening"+Math.random().toString(36).slice(2);function Ai(t){if(!t[Ga]){t[Ga]=!0,l.forEach(function(s){s!=="selectionchange"&&(Wg.has(s)||Lc(s,!1,t),Lc(s,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Ga]||(n[Ga]=!0,Lc("selectionchange",!1,n))}}function Ip(t,n,s,a){switch(ss(n)){case 1:var c=pt;break;case 4:c=Co;break;default:c=ht}s=c.bind(null,n,s,t),c=void 0,!Xr||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),a?c!==void 0?t.addEventListener(n,s,{capture:!0,passive:c}):t.addEventListener(n,s,!0):c!==void 0?t.addEventListener(n,s,{passive:c}):t.addEventListener(n,s,!1)}function Oc(t,n,s,a,c){var u=a;if((n&1)===0&&(n&2)===0&&a!==null)e:for(;;){if(a===null)return;var f=a.tag;if(f===3||f===4){var v=a.stateNode.containerInfo;if(v===c||v.nodeType===8&&v.parentNode===c)break;if(f===4)for(f=a.return;f!==null;){var N=f.tag;if((N===3||N===4)&&(N=f.stateNode.containerInfo,N===c||N.nodeType===8&&N.parentNode===c))return;f=f.return}for(;v!==null;){if(f=ps(v),f===null)return;if(N=f.tag,N===5||N===6){a=u=f;continue e}v=v.parentNode}}a=a.return}dr(function(){var L=u,ee=et(s),te=[];e:{var Z=Ep.get(t);if(Z!==void 0){var ve=ji,Ee=t;switch(t){case"keypress":if(as(s)===0)break e;case"keydown":case"keyup":ve=Pa;break;case"focusin":Ee="focus",ve=Ps;break;case"focusout":Ee="blur",ve=Ps;break;case"beforeblur":case"afterblur":ve=Ps;break;case"click":if(s.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ve=ki;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ve=kc;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ve=La;break;case jp:case Np:case kp:ve=_c;break;case _p:ve=Fa;break;case"scroll":ve=jc;break;case"wheel":ve=Ba;break;case"copy":case"cut":case"paste":ve=Ec;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ve=_i}var Ce=(n&4)!==0,At=!Ce&&t==="scroll",R=Ce?Z!==null?Z+"Capture":null:Z;Ce=[];for(var _=L,P;_!==null;){P=_;var le=P.stateNode;if(P.tag===5&&le!==null&&(P=le,R!==null&&(le=zr(_,R),le!=null&&Ce.push(Ti(_,le,P)))),At)break;_=_.return}0<Ce.length&&(Z=new ve(Z,Ee,null,s,ee),te.push({event:Z,listeners:Ce}))}}if((n&7)===0){e:{if(Z=t==="mouseover"||t==="pointerover",ve=t==="mouseout"||t==="pointerout",Z&&s!==Qr&&(Ee=s.relatedTarget||s.fromElement)&&(ps(Ee)||Ee[ao]))break e;if((ve||Z)&&(Z=ee.window===ee?ee:(Z=ee.ownerDocument)?Z.defaultView||Z.parentWindow:window,ve?(Ee=s.relatedTarget||s.toElement,ve=L,Ee=Ee?ps(Ee):null,Ee!==null&&(At=lt(Ee),Ee!==At||Ee.tag!==5&&Ee.tag!==6)&&(Ee=null)):(ve=null,Ee=L),ve!==Ee)){if(Ce=ki,le="onMouseLeave",R="onMouseEnter",_="mouse",(t==="pointerout"||t==="pointerover")&&(Ce=_i,le="onPointerLeave",R="onPointerEnter",_="pointer"),At=ve==null?Z:Bs(ve),P=Ee==null?Z:Bs(Ee),Z=new Ce(le,_+"leave",ve,s,ee),Z.target=At,Z.relatedTarget=P,le=null,ps(ee)===L&&(Ce=new Ce(R,_+"enter",Ee,s,ee),Ce.target=P,Ce.relatedTarget=At,le=Ce),At=le,ve&&Ee)t:{for(Ce=ve,R=Ee,_=0,P=Ce;P;P=Fs(P))_++;for(P=0,le=R;le;le=Fs(le))P++;for(;0<_-P;)Ce=Fs(Ce),_--;for(;0<P-_;)R=Fs(R),P--;for(;_--;){if(Ce===R||R!==null&&Ce===R.alternate)break t;Ce=Fs(Ce),R=Fs(R)}Ce=null}else Ce=null;ve!==null&&Ap(te,Z,ve,Ce,!1),Ee!==null&&At!==null&&Ap(te,At,Ee,Ce,!0)}}e:{if(Z=L?Bs(L):window,ve=Z.nodeName&&Z.nodeName.toLowerCase(),ve==="select"||ve==="input"&&Z.type==="file")var $e=Rc;else if(hn(Z))if(io)$e=Og;else{$e=zg;var Oe=Mg}else(ve=Z.nodeName)&&ve.toLowerCase()==="input"&&(Z.type==="checkbox"||Z.type==="radio")&&($e=Lg);if($e&&($e=$e(t,L))){It(te,$e,s,ee);break e}Oe&&Oe(t,Z,L),t==="focusout"&&(Oe=Z._wrapperState)&&Oe.controlled&&Z.type==="number"&&Ut(Z,"number",Z.value)}switch(Oe=L?Bs(L):window,t){case"focusin":(hn(Oe)||Oe.contentEditable==="true")&&(Ls=Oe,Ac=L,Ri=null);break;case"focusout":Ri=Ac=Ls=null;break;case"mousedown":Tc=!0;break;case"contextmenu":case"mouseup":case"dragend":Tc=!1,wp(te,s,ee);break;case"selectionchange":if(Bg)break;case"keydown":case"keyup":wp(te,s,ee)}var Fe;if(zs)e:{switch(t){case"compositionstart":var He="onCompositionStart";break e;case"compositionend":He="onCompositionEnd";break e;case"compositionupdate":He="onCompositionUpdate";break e}He=void 0}else M?$(t,s)&&(He="onCompositionEnd"):t==="keydown"&&s.keyCode===229&&(He="onCompositionStart");He&&(Ei&&s.locale!=="ko"&&(M||He!=="onCompositionStart"?He==="onCompositionEnd"&&M&&(Fe=ka()):($n=ee,is="value"in $n?$n.value:$n.textContent,M=!0)),Oe=qa(L,He),0<Oe.length&&(He=new $a(He,t,null,s,ee),te.push({event:He,listeners:Oe}),Fe?He.data=Fe:(Fe=y(s),Fe!==null&&(He.data=Fe)))),(Fe=Ua?G(t,s):ye(t,s))&&(L=qa(L,"onBeforeInput"),0<L.length&&(ee=new $a("onBeforeInput","beforeinput",null,s,ee),te.push({event:ee,listeners:L}),ee.data=Fe))}Rp(te,n)})}function Ti(t,n,s){return{instance:t,listener:n,currentTarget:s}}function qa(t,n){for(var s=n+"Capture",a=[];t!==null;){var c=t,u=c.stateNode;c.tag===5&&u!==null&&(c=u,u=zr(t,s),u!=null&&a.unshift(Ti(t,u,c)),u=zr(t,n),u!=null&&a.push(Ti(t,u,c))),t=t.return}return a}function Fs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Ap(t,n,s,a,c){for(var u=n._reactName,f=[];s!==null&&s!==a;){var v=s,N=v.alternate,L=v.stateNode;if(N!==null&&N===a)break;v.tag===5&&L!==null&&(v=L,c?(N=zr(s,u),N!=null&&f.unshift(Ti(s,N,v))):c||(N=zr(s,u),N!=null&&f.push(Ti(s,N,v)))),s=s.return}f.length!==0&&t.push({event:n,listeners:f})}var Vg=/\r\n?/g,Gg=/\u0000|\uFFFD/g;function Tp(t){return(typeof t=="string"?t:""+t).replace(Vg,`
`).replace(Gg,"")}function Ka(t,n,s){if(n=Tp(n),Tp(t)!==n&&s)throw Error(i(425))}function Ya(){}var Fc=null,Dc=null;function Bc(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Hc=typeof setTimeout=="function"?setTimeout:void 0,qg=typeof clearTimeout=="function"?clearTimeout:void 0,Pp=typeof Promise=="function"?Promise:void 0,Kg=typeof queueMicrotask=="function"?queueMicrotask:typeof Pp<"u"?function(t){return Pp.resolve(null).then(t).catch(Yg)}:Hc;function Yg(t){setTimeout(function(){throw t})}function Uc(t,n){var s=n,a=0;do{var c=s.nextSibling;if(t.removeChild(s),c&&c.nodeType===8)if(s=c.data,s==="/$"){if(a===0){t.removeChild(c),Xn(n);return}a--}else s!=="$"&&s!=="$?"&&s!=="$!"||a++;s=c}while(s);Xn(n)}function Mo(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return t}function Mp(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var s=t.data;if(s==="$"||s==="$!"||s==="$?"){if(n===0)return t;n--}else s==="/$"&&n++}t=t.previousSibling}return null}var Ds=Math.random().toString(36).slice(2),Hr="__reactFiber$"+Ds,Pi="__reactProps$"+Ds,ao="__reactContainer$"+Ds,Wc="__reactEvents$"+Ds,Qg="__reactListeners$"+Ds,Xg="__reactHandles$"+Ds;function ps(t){var n=t[Hr];if(n)return n;for(var s=t.parentNode;s;){if(n=s[ao]||s[Hr]){if(s=n.alternate,n.child!==null||s!==null&&s.child!==null)for(t=Mp(t);t!==null;){if(s=t[Hr])return s;t=Mp(t)}return n}t=s,s=t.parentNode}return null}function Mi(t){return t=t[Hr]||t[ao],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Bs(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(i(33))}function Qa(t){return t[Pi]||null}var Vc=[],Hs=-1;function zo(t){return{current:t}}function xt(t){0>Hs||(t.current=Vc[Hs],Vc[Hs]=null,Hs--)}function mt(t,n){Hs++,Vc[Hs]=t.current,t.current=n}var Lo={},mn=zo(Lo),Rn=zo(!1),fs=Lo;function Us(t,n){var s=t.type.contextTypes;if(!s)return Lo;var a=t.stateNode;if(a&&a.__reactInternalMemoizedUnmaskedChildContext===n)return a.__reactInternalMemoizedMaskedChildContext;var c={},u;for(u in s)c[u]=n[u];return a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=n,t.__reactInternalMemoizedMaskedChildContext=c),c}function In(t){return t=t.childContextTypes,t!=null}function Xa(){xt(Rn),xt(mn)}function zp(t,n,s){if(mn.current!==Lo)throw Error(i(168));mt(mn,n),mt(Rn,s)}function Lp(t,n,s){var a=t.stateNode;if(n=n.childContextTypes,typeof a.getChildContext!="function")return s;a=a.getChildContext();for(var c in a)if(!(c in n))throw Error(i(108,K(t)||"Unknown",c));return X({},s,a)}function Ja(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Lo,fs=mn.current,mt(mn,t),mt(Rn,Rn.current),!0}function Op(t,n,s){var a=t.stateNode;if(!a)throw Error(i(169));s?(t=Lp(t,n,fs),a.__reactInternalMemoizedMergedChildContext=t,xt(Rn),xt(mn),mt(mn,t)):xt(Rn),mt(Rn,s)}var lo=null,Za=!1,Gc=!1;function Fp(t){lo===null?lo=[t]:lo.push(t)}function Jg(t){Za=!0,Fp(t)}function Oo(){if(!Gc&&lo!==null){Gc=!0;var t=0,n=Ke;try{var s=lo;for(Ke=1;t<s.length;t++){var a=s[t];do a=a(!0);while(a!==null)}lo=null,Za=!1}catch(c){throw lo!==null&&(lo=lo.slice(t+1)),jo(Lr,Oo),c}finally{Ke=n,Gc=!1}}return null}var Ws=[],Vs=0,el=null,tl=0,Zn=[],er=0,hs=null,co=1,uo="";function ms(t,n){Ws[Vs++]=tl,Ws[Vs++]=el,el=t,tl=n}function Dp(t,n,s){Zn[er++]=co,Zn[er++]=uo,Zn[er++]=hs,hs=t;var a=co;t=uo;var c=32-pn(a)-1;a&=~(1<<c),s+=1;var u=32-pn(n)+c;if(30<u){var f=c-c%5;u=(a&(1<<f)-1).toString(32),a>>=f,c-=f,co=1<<32-pn(n)+c|s<<c|a,uo=u+t}else co=1<<u|s<<c|a,uo=t}function qc(t){t.return!==null&&(ms(t,1),Dp(t,1,0))}function Kc(t){for(;t===el;)el=Ws[--Vs],Ws[Vs]=null,tl=Ws[--Vs],Ws[Vs]=null;for(;t===hs;)hs=Zn[--er],Zn[er]=null,uo=Zn[--er],Zn[er]=null,co=Zn[--er],Zn[er]=null}var Bn=null,Hn=null,bt=!1,Sr=null;function Bp(t,n){var s=or(5,null,null,0);s.elementType="DELETED",s.stateNode=n,s.return=t,n=t.deletions,n===null?(t.deletions=[s],t.flags|=16):n.push(s)}function Hp(t,n){switch(t.tag){case 5:var s=t.type;return n=n.nodeType!==1||s.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(t.stateNode=n,Bn=t,Hn=Mo(n.firstChild),!0):!1;case 6:return n=t.pendingProps===""||n.nodeType!==3?null:n,n!==null?(t.stateNode=n,Bn=t,Hn=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(s=hs!==null?{id:co,overflow:uo}:null,t.memoizedState={dehydrated:n,treeContext:s,retryLane:1073741824},s=or(18,null,null,0),s.stateNode=n,s.return=t,t.child=s,Bn=t,Hn=null,!0):!1;default:return!1}}function Yc(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Qc(t){if(bt){var n=Hn;if(n){var s=n;if(!Hp(t,n)){if(Yc(t))throw Error(i(418));n=Mo(s.nextSibling);var a=Bn;n&&Hp(t,n)?Bp(a,s):(t.flags=t.flags&-4097|2,bt=!1,Bn=t)}}else{if(Yc(t))throw Error(i(418));t.flags=t.flags&-4097|2,bt=!1,Bn=t}}}function Up(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Bn=t}function nl(t){if(t!==Bn)return!1;if(!bt)return Up(t),bt=!0,!1;var n;if((n=t.tag!==3)&&!(n=t.tag!==5)&&(n=t.type,n=n!=="head"&&n!=="body"&&!Bc(t.type,t.memoizedProps)),n&&(n=Hn)){if(Yc(t))throw Wp(),Error(i(418));for(;n;)Bp(t,n),n=Mo(n.nextSibling)}if(Up(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(i(317));e:{for(t=t.nextSibling,n=0;t;){if(t.nodeType===8){var s=t.data;if(s==="/$"){if(n===0){Hn=Mo(t.nextSibling);break e}n--}else s!=="$"&&s!=="$!"&&s!=="$?"||n++}t=t.nextSibling}Hn=null}}else Hn=Bn?Mo(t.stateNode.nextSibling):null;return!0}function Wp(){for(var t=Hn;t;)t=Mo(t.nextSibling)}function Gs(){Hn=Bn=null,bt=!1}function Xc(t){Sr===null?Sr=[t]:Sr.push(t)}var Zg=pe.ReactCurrentBatchConfig;function zi(t,n,s){if(t=s.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(s._owner){if(s=s._owner,s){if(s.tag!==1)throw Error(i(309));var a=s.stateNode}if(!a)throw Error(i(147,t));var c=a,u=""+t;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===u?n.ref:(n=function(f){var v=c.refs;f===null?delete v[u]:v[u]=f},n._stringRef=u,n)}if(typeof t!="string")throw Error(i(284));if(!s._owner)throw Error(i(290,t))}return t}function rl(t,n){throw t=Object.prototype.toString.call(n),Error(i(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t))}function Vp(t){var n=t._init;return n(t._payload)}function Gp(t){function n(R,_){if(t){var P=R.deletions;P===null?(R.deletions=[_],R.flags|=16):P.push(_)}}function s(R,_){if(!t)return null;for(;_!==null;)n(R,_),_=_.sibling;return null}function a(R,_){for(R=new Map;_!==null;)_.key!==null?R.set(_.key,_):R.set(_.index,_),_=_.sibling;return R}function c(R,_){return R=Go(R,_),R.index=0,R.sibling=null,R}function u(R,_,P){return R.index=P,t?(P=R.alternate,P!==null?(P=P.index,P<_?(R.flags|=2,_):P):(R.flags|=2,_)):(R.flags|=1048576,_)}function f(R){return t&&R.alternate===null&&(R.flags|=2),R}function v(R,_,P,le){return _===null||_.tag!==6?(_=Hu(P,R.mode,le),_.return=R,_):(_=c(_,P),_.return=R,_)}function N(R,_,P,le){var $e=P.type;return $e===ie?ee(R,_,P.props.children,le,P.key):_!==null&&(_.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===Re&&Vp($e)===_.type)?(le=c(_,P.props),le.ref=zi(R,_,P),le.return=R,le):(le=El(P.type,P.key,P.props,null,R.mode,le),le.ref=zi(R,_,P),le.return=R,le)}function L(R,_,P,le){return _===null||_.tag!==4||_.stateNode.containerInfo!==P.containerInfo||_.stateNode.implementation!==P.implementation?(_=Uu(P,R.mode,le),_.return=R,_):(_=c(_,P.children||[]),_.return=R,_)}function ee(R,_,P,le,$e){return _===null||_.tag!==7?(_=js(P,R.mode,le,$e),_.return=R,_):(_=c(_,P),_.return=R,_)}function te(R,_,P){if(typeof _=="string"&&_!==""||typeof _=="number")return _=Hu(""+_,R.mode,P),_.return=R,_;if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Q:return P=El(_.type,_.key,_.props,null,R.mode,P),P.ref=zi(R,null,_),P.return=R,P;case he:return _=Uu(_,R.mode,P),_.return=R,_;case Re:var le=_._init;return te(R,le(_._payload),P)}if(Jt(_)||V(_))return _=js(_,R.mode,P,null),_.return=R,_;rl(R,_)}return null}function Z(R,_,P,le){var $e=_!==null?_.key:null;if(typeof P=="string"&&P!==""||typeof P=="number")return $e!==null?null:v(R,_,""+P,le);if(typeof P=="object"&&P!==null){switch(P.$$typeof){case Q:return P.key===$e?N(R,_,P,le):null;case he:return P.key===$e?L(R,_,P,le):null;case Re:return $e=P._init,Z(R,_,$e(P._payload),le)}if(Jt(P)||V(P))return $e!==null?null:ee(R,_,P,le,null);rl(R,P)}return null}function ve(R,_,P,le,$e){if(typeof le=="string"&&le!==""||typeof le=="number")return R=R.get(P)||null,v(_,R,""+le,$e);if(typeof le=="object"&&le!==null){switch(le.$$typeof){case Q:return R=R.get(le.key===null?P:le.key)||null,N(_,R,le,$e);case he:return R=R.get(le.key===null?P:le.key)||null,L(_,R,le,$e);case Re:var Oe=le._init;return ve(R,_,P,Oe(le._payload),$e)}if(Jt(le)||V(le))return R=R.get(P)||null,ee(_,R,le,$e,null);rl(_,le)}return null}function Ee(R,_,P,le){for(var $e=null,Oe=null,Fe=_,He=_=0,sn=null;Fe!==null&&He<P.length;He++){Fe.index>He?(sn=Fe,Fe=null):sn=Fe.sibling;var rt=Z(R,Fe,P[He],le);if(rt===null){Fe===null&&(Fe=sn);break}t&&Fe&&rt.alternate===null&&n(R,Fe),_=u(rt,_,He),Oe===null?$e=rt:Oe.sibling=rt,Oe=rt,Fe=sn}if(He===P.length)return s(R,Fe),bt&&ms(R,He),$e;if(Fe===null){for(;He<P.length;He++)Fe=te(R,P[He],le),Fe!==null&&(_=u(Fe,_,He),Oe===null?$e=Fe:Oe.sibling=Fe,Oe=Fe);return bt&&ms(R,He),$e}for(Fe=a(R,Fe);He<P.length;He++)sn=ve(Fe,R,He,P[He],le),sn!==null&&(t&&sn.alternate!==null&&Fe.delete(sn.key===null?He:sn.key),_=u(sn,_,He),Oe===null?$e=sn:Oe.sibling=sn,Oe=sn);return t&&Fe.forEach(function(qo){return n(R,qo)}),bt&&ms(R,He),$e}function Ce(R,_,P,le){var $e=V(P);if(typeof $e!="function")throw Error(i(150));if(P=$e.call(P),P==null)throw Error(i(151));for(var Oe=$e=null,Fe=_,He=_=0,sn=null,rt=P.next();Fe!==null&&!rt.done;He++,rt=P.next()){Fe.index>He?(sn=Fe,Fe=null):sn=Fe.sibling;var qo=Z(R,Fe,rt.value,le);if(qo===null){Fe===null&&(Fe=sn);break}t&&Fe&&qo.alternate===null&&n(R,Fe),_=u(qo,_,He),Oe===null?$e=qo:Oe.sibling=qo,Oe=qo,Fe=sn}if(rt.done)return s(R,Fe),bt&&ms(R,He),$e;if(Fe===null){for(;!rt.done;He++,rt=P.next())rt=te(R,rt.value,le),rt!==null&&(_=u(rt,_,He),Oe===null?$e=rt:Oe.sibling=rt,Oe=rt);return bt&&ms(R,He),$e}for(Fe=a(R,Fe);!rt.done;He++,rt=P.next())rt=ve(Fe,R,He,rt.value,le),rt!==null&&(t&&rt.alternate!==null&&Fe.delete(rt.key===null?He:rt.key),_=u(rt,_,He),Oe===null?$e=rt:Oe.sibling=rt,Oe=rt);return t&&Fe.forEach(function(Ax){return n(R,Ax)}),bt&&ms(R,He),$e}function At(R,_,P,le){if(typeof P=="object"&&P!==null&&P.type===ie&&P.key===null&&(P=P.props.children),typeof P=="object"&&P!==null){switch(P.$$typeof){case Q:e:{for(var $e=P.key,Oe=_;Oe!==null;){if(Oe.key===$e){if($e=P.type,$e===ie){if(Oe.tag===7){s(R,Oe.sibling),_=c(Oe,P.props.children),_.return=R,R=_;break e}}else if(Oe.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===Re&&Vp($e)===Oe.type){s(R,Oe.sibling),_=c(Oe,P.props),_.ref=zi(R,Oe,P),_.return=R,R=_;break e}s(R,Oe);break}else n(R,Oe);Oe=Oe.sibling}P.type===ie?(_=js(P.props.children,R.mode,le,P.key),_.return=R,R=_):(le=El(P.type,P.key,P.props,null,R.mode,le),le.ref=zi(R,_,P),le.return=R,R=le)}return f(R);case he:e:{for(Oe=P.key;_!==null;){if(_.key===Oe)if(_.tag===4&&_.stateNode.containerInfo===P.containerInfo&&_.stateNode.implementation===P.implementation){s(R,_.sibling),_=c(_,P.children||[]),_.return=R,R=_;break e}else{s(R,_);break}else n(R,_);_=_.sibling}_=Uu(P,R.mode,le),_.return=R,R=_}return f(R);case Re:return Oe=P._init,At(R,_,Oe(P._payload),le)}if(Jt(P))return Ee(R,_,P,le);if(V(P))return Ce(R,_,P,le);rl(R,P)}return typeof P=="string"&&P!==""||typeof P=="number"?(P=""+P,_!==null&&_.tag===6?(s(R,_.sibling),_=c(_,P),_.return=R,R=_):(s(R,_),_=Hu(P,R.mode,le),_.return=R,R=_),f(R)):s(R,_)}return At}var qs=Gp(!0),qp=Gp(!1),ol=zo(null),sl=null,Ks=null,Jc=null;function Zc(){Jc=Ks=sl=null}function eu(t){var n=ol.current;xt(ol),t._currentValue=n}function tu(t,n,s){for(;t!==null;){var a=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),t===s)break;t=t.return}}function Ys(t,n){sl=t,Jc=Ks=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&n)!==0&&(An=!0),t.firstContext=null)}function tr(t){var n=t._currentValue;if(Jc!==t)if(t={context:t,memoizedValue:n,next:null},Ks===null){if(sl===null)throw Error(i(308));Ks=t,sl.dependencies={lanes:0,firstContext:t}}else Ks=Ks.next=t;return n}var gs=null;function nu(t){gs===null?gs=[t]:gs.push(t)}function Kp(t,n,s,a){var c=n.interleaved;return c===null?(s.next=s,nu(n)):(s.next=c.next,c.next=s),n.interleaved=s,po(t,a)}function po(t,n){t.lanes|=n;var s=t.alternate;for(s!==null&&(s.lanes|=n),s=t,t=t.return;t!==null;)t.childLanes|=n,s=t.alternate,s!==null&&(s.childLanes|=n),s=t,t=t.return;return s.tag===3?s.stateNode:null}var Fo=!1;function ru(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Yp(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function fo(t,n){return{eventTime:t,lane:n,tag:0,payload:null,callback:null,next:null}}function Do(t,n,s){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(nt&2)!==0){var c=a.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),a.pending=n,po(t,s)}return c=a.interleaved,c===null?(n.next=n,nu(a)):(n.next=c.next,c.next=n),a.interleaved=n,po(t,s)}function il(t,n,s){if(n=n.updateQueue,n!==null&&(n=n.shared,(s&4194240)!==0)){var a=n.lanes;a&=t.pendingLanes,s|=a,n.lanes=s,ro(t,s)}}function Qp(t,n){var s=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,s===a)){var c=null,u=null;if(s=s.firstBaseUpdate,s!==null){do{var f={eventTime:s.eventTime,lane:s.lane,tag:s.tag,payload:s.payload,callback:s.callback,next:null};u===null?c=u=f:u=u.next=f,s=s.next}while(s!==null);u===null?c=u=n:u=u.next=n}else c=u=n;s={baseState:a.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:a.shared,effects:a.effects},t.updateQueue=s;return}t=s.lastBaseUpdate,t===null?s.firstBaseUpdate=n:t.next=n,s.lastBaseUpdate=n}function al(t,n,s,a){var c=t.updateQueue;Fo=!1;var u=c.firstBaseUpdate,f=c.lastBaseUpdate,v=c.shared.pending;if(v!==null){c.shared.pending=null;var N=v,L=N.next;N.next=null,f===null?u=L:f.next=L,f=N;var ee=t.alternate;ee!==null&&(ee=ee.updateQueue,v=ee.lastBaseUpdate,v!==f&&(v===null?ee.firstBaseUpdate=L:v.next=L,ee.lastBaseUpdate=N))}if(u!==null){var te=c.baseState;f=0,ee=L=N=null,v=u;do{var Z=v.lane,ve=v.eventTime;if((a&Z)===Z){ee!==null&&(ee=ee.next={eventTime:ve,lane:0,tag:v.tag,payload:v.payload,callback:v.callback,next:null});e:{var Ee=t,Ce=v;switch(Z=n,ve=s,Ce.tag){case 1:if(Ee=Ce.payload,typeof Ee=="function"){te=Ee.call(ve,te,Z);break e}te=Ee;break e;case 3:Ee.flags=Ee.flags&-65537|128;case 0:if(Ee=Ce.payload,Z=typeof Ee=="function"?Ee.call(ve,te,Z):Ee,Z==null)break e;te=X({},te,Z);break e;case 2:Fo=!0}}v.callback!==null&&v.lane!==0&&(t.flags|=64,Z=c.effects,Z===null?c.effects=[v]:Z.push(v))}else ve={eventTime:ve,lane:Z,tag:v.tag,payload:v.payload,callback:v.callback,next:null},ee===null?(L=ee=ve,N=te):ee=ee.next=ve,f|=Z;if(v=v.next,v===null){if(v=c.shared.pending,v===null)break;Z=v,v=Z.next,Z.next=null,c.lastBaseUpdate=Z,c.shared.pending=null}}while(!0);if(ee===null&&(N=te),c.baseState=N,c.firstBaseUpdate=L,c.lastBaseUpdate=ee,n=c.shared.interleaved,n!==null){c=n;do f|=c.lane,c=c.next;while(c!==n)}else u===null&&(c.shared.lanes=0);bs|=f,t.lanes=f,t.memoizedState=te}}function Xp(t,n,s){if(t=n.effects,n.effects=null,t!==null)for(n=0;n<t.length;n++){var a=t[n],c=a.callback;if(c!==null){if(a.callback=null,a=s,typeof c!="function")throw Error(i(191,c));c.call(a)}}}var Li={},Ur=zo(Li),Oi=zo(Li),Fi=zo(Li);function xs(t){if(t===Li)throw Error(i(174));return t}function ou(t,n){switch(mt(Fi,n),mt(Oi,t),mt(Ur,Li),t=n.nodeType,t){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:Pt(null,"");break;default:t=t===8?n.parentNode:n,n=t.namespaceURI||null,t=t.tagName,n=Pt(n,t)}xt(Ur),mt(Ur,n)}function Qs(){xt(Ur),xt(Oi),xt(Fi)}function Jp(t){xs(Fi.current);var n=xs(Ur.current),s=Pt(n,t.type);n!==s&&(mt(Oi,t),mt(Ur,s))}function su(t){Oi.current===t&&(xt(Ur),xt(Oi))}var kt=zo(0);function ll(t){for(var n=t;n!==null;){if(n.tag===13){var s=n.memoizedState;if(s!==null&&(s=s.dehydrated,s===null||s.data==="$?"||s.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var iu=[];function au(){for(var t=0;t<iu.length;t++)iu[t]._workInProgressVersionPrimary=null;iu.length=0}var cl=pe.ReactCurrentDispatcher,lu=pe.ReactCurrentBatchConfig,ys=0,_t=null,qt=null,rn=null,ul=!1,Di=!1,Bi=0,ex=0;function gn(){throw Error(i(321))}function cu(t,n){if(n===null)return!1;for(var s=0;s<n.length&&s<t.length;s++)if(!wr(t[s],n[s]))return!1;return!0}function uu(t,n,s,a,c,u){if(ys=u,_t=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,cl.current=t===null||t.memoizedState===null?ox:sx,t=s(a,c),Di){u=0;do{if(Di=!1,Bi=0,25<=u)throw Error(i(301));u+=1,rn=qt=null,n.updateQueue=null,cl.current=ix,t=s(a,c)}while(Di)}if(cl.current=fl,n=qt!==null&&qt.next!==null,ys=0,rn=qt=_t=null,ul=!1,n)throw Error(i(300));return t}function du(){var t=Bi!==0;return Bi=0,t}function Wr(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return rn===null?_t.memoizedState=rn=t:rn=rn.next=t,rn}function nr(){if(qt===null){var t=_t.alternate;t=t!==null?t.memoizedState:null}else t=qt.next;var n=rn===null?_t.memoizedState:rn.next;if(n!==null)rn=n,qt=t;else{if(t===null)throw Error(i(310));qt=t,t={memoizedState:qt.memoizedState,baseState:qt.baseState,baseQueue:qt.baseQueue,queue:qt.queue,next:null},rn===null?_t.memoizedState=rn=t:rn=rn.next=t}return rn}function Hi(t,n){return typeof n=="function"?n(t):n}function pu(t){var n=nr(),s=n.queue;if(s===null)throw Error(i(311));s.lastRenderedReducer=t;var a=qt,c=a.baseQueue,u=s.pending;if(u!==null){if(c!==null){var f=c.next;c.next=u.next,u.next=f}a.baseQueue=c=u,s.pending=null}if(c!==null){u=c.next,a=a.baseState;var v=f=null,N=null,L=u;do{var ee=L.lane;if((ys&ee)===ee)N!==null&&(N=N.next={lane:0,action:L.action,hasEagerState:L.hasEagerState,eagerState:L.eagerState,next:null}),a=L.hasEagerState?L.eagerState:t(a,L.action);else{var te={lane:ee,action:L.action,hasEagerState:L.hasEagerState,eagerState:L.eagerState,next:null};N===null?(v=N=te,f=a):N=N.next=te,_t.lanes|=ee,bs|=ee}L=L.next}while(L!==null&&L!==u);N===null?f=a:N.next=v,wr(a,n.memoizedState)||(An=!0),n.memoizedState=a,n.baseState=f,n.baseQueue=N,s.lastRenderedState=a}if(t=s.interleaved,t!==null){c=t;do u=c.lane,_t.lanes|=u,bs|=u,c=c.next;while(c!==t)}else c===null&&(s.lanes=0);return[n.memoizedState,s.dispatch]}function fu(t){var n=nr(),s=n.queue;if(s===null)throw Error(i(311));s.lastRenderedReducer=t;var a=s.dispatch,c=s.pending,u=n.memoizedState;if(c!==null){s.pending=null;var f=c=c.next;do u=t(u,f.action),f=f.next;while(f!==c);wr(u,n.memoizedState)||(An=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),s.lastRenderedState=u}return[u,a]}function Zp(){}function ef(t,n){var s=_t,a=nr(),c=n(),u=!wr(a.memoizedState,c);if(u&&(a.memoizedState=c,An=!0),a=a.queue,hu(rf.bind(null,s,a,t),[t]),a.getSnapshot!==n||u||rn!==null&&rn.memoizedState.tag&1){if(s.flags|=2048,Ui(9,nf.bind(null,s,a,c,n),void 0,null),on===null)throw Error(i(349));(ys&30)!==0||tf(s,n,c)}return c}function tf(t,n,s){t.flags|=16384,t={getSnapshot:n,value:s},n=_t.updateQueue,n===null?(n={lastEffect:null,stores:null},_t.updateQueue=n,n.stores=[t]):(s=n.stores,s===null?n.stores=[t]:s.push(t))}function nf(t,n,s,a){n.value=s,n.getSnapshot=a,of(n)&&sf(t)}function rf(t,n,s){return s(function(){of(n)&&sf(t)})}function of(t){var n=t.getSnapshot;t=t.value;try{var s=n();return!wr(t,s)}catch{return!0}}function sf(t){var n=po(t,1);n!==null&&_r(n,t,1,-1)}function af(t){var n=Wr();return typeof t=="function"&&(t=t()),n.memoizedState=n.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Hi,lastRenderedState:t},n.queue=t,t=t.dispatch=rx.bind(null,_t,t),[n.memoizedState,t]}function Ui(t,n,s,a){return t={tag:t,create:n,destroy:s,deps:a,next:null},n=_t.updateQueue,n===null?(n={lastEffect:null,stores:null},_t.updateQueue=n,n.lastEffect=t.next=t):(s=n.lastEffect,s===null?n.lastEffect=t.next=t:(a=s.next,s.next=t,t.next=a,n.lastEffect=t)),t}function lf(){return nr().memoizedState}function dl(t,n,s,a){var c=Wr();_t.flags|=t,c.memoizedState=Ui(1|n,s,void 0,a===void 0?null:a)}function pl(t,n,s,a){var c=nr();a=a===void 0?null:a;var u=void 0;if(qt!==null){var f=qt.memoizedState;if(u=f.destroy,a!==null&&cu(a,f.deps)){c.memoizedState=Ui(n,s,u,a);return}}_t.flags|=t,c.memoizedState=Ui(1|n,s,u,a)}function cf(t,n){return dl(8390656,8,t,n)}function hu(t,n){return pl(2048,8,t,n)}function uf(t,n){return pl(4,2,t,n)}function df(t,n){return pl(4,4,t,n)}function pf(t,n){if(typeof n=="function")return t=t(),n(t),function(){n(null)};if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function ff(t,n,s){return s=s!=null?s.concat([t]):null,pl(4,4,pf.bind(null,n,t),s)}function mu(){}function hf(t,n){var s=nr();n=n===void 0?null:n;var a=s.memoizedState;return a!==null&&n!==null&&cu(n,a[1])?a[0]:(s.memoizedState=[t,n],t)}function mf(t,n){var s=nr();n=n===void 0?null:n;var a=s.memoizedState;return a!==null&&n!==null&&cu(n,a[1])?a[0]:(t=t(),s.memoizedState=[t,n],t)}function gf(t,n,s){return(ys&21)===0?(t.baseState&&(t.baseState=!1,An=!0),t.memoizedState=s):(wr(s,n)||(s=En(),_t.lanes|=s,bs|=s,t.baseState=!0),n)}function tx(t,n){var s=Ke;Ke=s!==0&&4>s?s:4,t(!0);var a=lu.transition;lu.transition={};try{t(!1),n()}finally{Ke=s,lu.transition=a}}function xf(){return nr().memoizedState}function nx(t,n,s){var a=Wo(t);if(s={lane:a,action:s,hasEagerState:!1,eagerState:null,next:null},yf(t))bf(n,s);else if(s=Kp(t,n,s,a),s!==null){var c=Sn();_r(s,t,a,c),vf(s,n,a)}}function rx(t,n,s){var a=Wo(t),c={lane:a,action:s,hasEagerState:!1,eagerState:null,next:null};if(yf(t))bf(n,c);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var f=n.lastRenderedState,v=u(f,s);if(c.hasEagerState=!0,c.eagerState=v,wr(v,f)){var N=n.interleaved;N===null?(c.next=c,nu(n)):(c.next=N.next,N.next=c),n.interleaved=c;return}}catch{}finally{}s=Kp(t,n,c,a),s!==null&&(c=Sn(),_r(s,t,a,c),vf(s,n,a))}}function yf(t){var n=t.alternate;return t===_t||n!==null&&n===_t}function bf(t,n){Di=ul=!0;var s=t.pending;s===null?n.next=n:(n.next=s.next,s.next=n),t.pending=n}function vf(t,n,s){if((s&4194240)!==0){var a=n.lanes;a&=t.pendingLanes,s|=a,n.lanes=s,ro(t,s)}}var fl={readContext:tr,useCallback:gn,useContext:gn,useEffect:gn,useImperativeHandle:gn,useInsertionEffect:gn,useLayoutEffect:gn,useMemo:gn,useReducer:gn,useRef:gn,useState:gn,useDebugValue:gn,useDeferredValue:gn,useTransition:gn,useMutableSource:gn,useSyncExternalStore:gn,useId:gn,unstable_isNewReconciler:!1},ox={readContext:tr,useCallback:function(t,n){return Wr().memoizedState=[t,n===void 0?null:n],t},useContext:tr,useEffect:cf,useImperativeHandle:function(t,n,s){return s=s!=null?s.concat([t]):null,dl(4194308,4,pf.bind(null,n,t),s)},useLayoutEffect:function(t,n){return dl(4194308,4,t,n)},useInsertionEffect:function(t,n){return dl(4,2,t,n)},useMemo:function(t,n){var s=Wr();return n=n===void 0?null:n,t=t(),s.memoizedState=[t,n],t},useReducer:function(t,n,s){var a=Wr();return n=s!==void 0?s(n):n,a.memoizedState=a.baseState=n,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},a.queue=t,t=t.dispatch=nx.bind(null,_t,t),[a.memoizedState,t]},useRef:function(t){var n=Wr();return t={current:t},n.memoizedState=t},useState:af,useDebugValue:mu,useDeferredValue:function(t){return Wr().memoizedState=t},useTransition:function(){var t=af(!1),n=t[0];return t=tx.bind(null,t[1]),Wr().memoizedState=t,[n,t]},useMutableSource:function(){},useSyncExternalStore:function(t,n,s){var a=_t,c=Wr();if(bt){if(s===void 0)throw Error(i(407));s=s()}else{if(s=n(),on===null)throw Error(i(349));(ys&30)!==0||tf(a,n,s)}c.memoizedState=s;var u={value:s,getSnapshot:n};return c.queue=u,cf(rf.bind(null,a,u,t),[t]),a.flags|=2048,Ui(9,nf.bind(null,a,u,s,n),void 0,null),s},useId:function(){var t=Wr(),n=on.identifierPrefix;if(bt){var s=uo,a=co;s=(a&~(1<<32-pn(a)-1)).toString(32)+s,n=":"+n+"R"+s,s=Bi++,0<s&&(n+="H"+s.toString(32)),n+=":"}else s=ex++,n=":"+n+"r"+s.toString(32)+":";return t.memoizedState=n},unstable_isNewReconciler:!1},sx={readContext:tr,useCallback:hf,useContext:tr,useEffect:hu,useImperativeHandle:ff,useInsertionEffect:uf,useLayoutEffect:df,useMemo:mf,useReducer:pu,useRef:lf,useState:function(){return pu(Hi)},useDebugValue:mu,useDeferredValue:function(t){var n=nr();return gf(n,qt.memoizedState,t)},useTransition:function(){var t=pu(Hi)[0],n=nr().memoizedState;return[t,n]},useMutableSource:Zp,useSyncExternalStore:ef,useId:xf,unstable_isNewReconciler:!1},ix={readContext:tr,useCallback:hf,useContext:tr,useEffect:hu,useImperativeHandle:ff,useInsertionEffect:uf,useLayoutEffect:df,useMemo:mf,useReducer:fu,useRef:lf,useState:function(){return fu(Hi)},useDebugValue:mu,useDeferredValue:function(t){var n=nr();return qt===null?n.memoizedState=t:gf(n,qt.memoizedState,t)},useTransition:function(){var t=fu(Hi)[0],n=nr().memoizedState;return[t,n]},useMutableSource:Zp,useSyncExternalStore:ef,useId:xf,unstable_isNewReconciler:!1};function jr(t,n){if(t&&t.defaultProps){n=X({},n),t=t.defaultProps;for(var s in t)n[s]===void 0&&(n[s]=t[s]);return n}return n}function gu(t,n,s,a){n=t.memoizedState,s=s(a,n),s=s==null?n:X({},n,s),t.memoizedState=s,t.lanes===0&&(t.updateQueue.baseState=s)}var hl={isMounted:function(t){return(t=t._reactInternals)?lt(t)===t:!1},enqueueSetState:function(t,n,s){t=t._reactInternals;var a=Sn(),c=Wo(t),u=fo(a,c);u.payload=n,s!=null&&(u.callback=s),n=Do(t,u,c),n!==null&&(_r(n,t,c,a),il(n,t,c))},enqueueReplaceState:function(t,n,s){t=t._reactInternals;var a=Sn(),c=Wo(t),u=fo(a,c);u.tag=1,u.payload=n,s!=null&&(u.callback=s),n=Do(t,u,c),n!==null&&(_r(n,t,c,a),il(n,t,c))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var s=Sn(),a=Wo(t),c=fo(s,a);c.tag=2,n!=null&&(c.callback=n),n=Do(t,c,a),n!==null&&(_r(n,t,a,s),il(n,t,a))}};function wf(t,n,s,a,c,u,f){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,u,f):n.prototype&&n.prototype.isPureReactComponent?!$i(s,a)||!$i(c,u):!0}function Sf(t,n,s){var a=!1,c=Lo,u=n.contextType;return typeof u=="object"&&u!==null?u=tr(u):(c=In(n)?fs:mn.current,a=n.contextTypes,u=(a=a!=null)?Us(t,c):Lo),n=new n(s,u),t.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=hl,t.stateNode=n,n._reactInternals=t,a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=c,t.__reactInternalMemoizedMaskedChildContext=u),n}function jf(t,n,s,a){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(s,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(s,a),n.state!==t&&hl.enqueueReplaceState(n,n.state,null)}function xu(t,n,s,a){var c=t.stateNode;c.props=s,c.state=t.memoizedState,c.refs={},ru(t);var u=n.contextType;typeof u=="object"&&u!==null?c.context=tr(u):(u=In(n)?fs:mn.current,c.context=Us(t,u)),c.state=t.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(gu(t,n,u,s),c.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(n=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),n!==c.state&&hl.enqueueReplaceState(c,c.state,null),al(t,s,c,a),c.state=t.memoizedState),typeof c.componentDidMount=="function"&&(t.flags|=4194308)}function Xs(t,n){try{var s="",a=n;do s+=Me(a),a=a.return;while(a);var c=s}catch(u){c=`
Error generating stack: `+u.message+`
`+u.stack}return{value:t,source:n,stack:c,digest:null}}function yu(t,n,s){return{value:t,source:null,stack:s??null,digest:n??null}}function bu(t,n){try{console.error(n.value)}catch(s){setTimeout(function(){throw s})}}var ax=typeof WeakMap=="function"?WeakMap:Map;function Nf(t,n,s){s=fo(-1,s),s.tag=3,s.payload={element:null};var a=n.value;return s.callback=function(){wl||(wl=!0,Pu=a),bu(t,n)},s}function kf(t,n,s){s=fo(-1,s),s.tag=3;var a=t.type.getDerivedStateFromError;if(typeof a=="function"){var c=n.value;s.payload=function(){return a(c)},s.callback=function(){bu(t,n)}}var u=t.stateNode;return u!==null&&typeof u.componentDidCatch=="function"&&(s.callback=function(){bu(t,n),typeof a!="function"&&(Ho===null?Ho=new Set([this]):Ho.add(this));var f=n.stack;this.componentDidCatch(n.value,{componentStack:f!==null?f:""})}),s}function _f(t,n,s){var a=t.pingCache;if(a===null){a=t.pingCache=new ax;var c=new Set;a.set(n,c)}else c=a.get(n),c===void 0&&(c=new Set,a.set(n,c));c.has(s)||(c.add(s),t=wx.bind(null,t,n,s),n.then(t,t))}function Ef(t){do{var n;if((n=t.tag===13)&&(n=t.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return t;t=t.return}while(t!==null);return null}function Cf(t,n,s,a,c){return(t.mode&1)===0?(t===n?t.flags|=65536:(t.flags|=128,s.flags|=131072,s.flags&=-52805,s.tag===1&&(s.alternate===null?s.tag=17:(n=fo(-1,1),n.tag=2,Do(s,n,1))),s.lanes|=1),t):(t.flags|=65536,t.lanes=c,t)}var lx=pe.ReactCurrentOwner,An=!1;function wn(t,n,s,a){n.child=t===null?qp(n,null,s,a):qs(n,t.child,s,a)}function $f(t,n,s,a,c){s=s.render;var u=n.ref;return Ys(n,c),a=uu(t,n,s,a,u,c),s=du(),t!==null&&!An?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,ho(t,n,c)):(bt&&s&&qc(n),n.flags|=1,wn(t,n,a,c),n.child)}function Rf(t,n,s,a,c){if(t===null){var u=s.type;return typeof u=="function"&&!Bu(u)&&u.defaultProps===void 0&&s.compare===null&&s.defaultProps===void 0?(n.tag=15,n.type=u,If(t,n,u,a,c)):(t=El(s.type,null,a,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,(t.lanes&c)===0){var f=u.memoizedProps;if(s=s.compare,s=s!==null?s:$i,s(f,a)&&t.ref===n.ref)return ho(t,n,c)}return n.flags|=1,t=Go(u,a),t.ref=n.ref,t.return=n,n.child=t}function If(t,n,s,a,c){if(t!==null){var u=t.memoizedProps;if($i(u,a)&&t.ref===n.ref)if(An=!1,n.pendingProps=a=u,(t.lanes&c)!==0)(t.flags&131072)!==0&&(An=!0);else return n.lanes=t.lanes,ho(t,n,c)}return vu(t,n,s,a,c)}function Af(t,n,s){var a=n.pendingProps,c=a.children,u=t!==null?t.memoizedState:null;if(a.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},mt(Zs,Un),Un|=s;else{if((s&1073741824)===0)return t=u!==null?u.baseLanes|s:s,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:t,cachePool:null,transitions:null},n.updateQueue=null,mt(Zs,Un),Un|=t,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},a=u!==null?u.baseLanes:s,mt(Zs,Un),Un|=a}else u!==null?(a=u.baseLanes|s,n.memoizedState=null):a=s,mt(Zs,Un),Un|=a;return wn(t,n,c,s),n.child}function Tf(t,n){var s=n.ref;(t===null&&s!==null||t!==null&&t.ref!==s)&&(n.flags|=512,n.flags|=2097152)}function vu(t,n,s,a,c){var u=In(s)?fs:mn.current;return u=Us(n,u),Ys(n,c),s=uu(t,n,s,a,u,c),a=du(),t!==null&&!An?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,ho(t,n,c)):(bt&&a&&qc(n),n.flags|=1,wn(t,n,s,c),n.child)}function Pf(t,n,s,a,c){if(In(s)){var u=!0;Ja(n)}else u=!1;if(Ys(n,c),n.stateNode===null)gl(t,n),Sf(n,s,a),xu(n,s,a,c),a=!0;else if(t===null){var f=n.stateNode,v=n.memoizedProps;f.props=v;var N=f.context,L=s.contextType;typeof L=="object"&&L!==null?L=tr(L):(L=In(s)?fs:mn.current,L=Us(n,L));var ee=s.getDerivedStateFromProps,te=typeof ee=="function"||typeof f.getSnapshotBeforeUpdate=="function";te||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(v!==a||N!==L)&&jf(n,f,a,L),Fo=!1;var Z=n.memoizedState;f.state=Z,al(n,a,f,c),N=n.memoizedState,v!==a||Z!==N||Rn.current||Fo?(typeof ee=="function"&&(gu(n,s,ee,a),N=n.memoizedState),(v=Fo||wf(n,s,v,a,Z,N,L))?(te||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=N),f.props=a,f.state=N,f.context=L,a=v):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{f=n.stateNode,Yp(t,n),v=n.memoizedProps,L=n.type===n.elementType?v:jr(n.type,v),f.props=L,te=n.pendingProps,Z=f.context,N=s.contextType,typeof N=="object"&&N!==null?N=tr(N):(N=In(s)?fs:mn.current,N=Us(n,N));var ve=s.getDerivedStateFromProps;(ee=typeof ve=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(v!==te||Z!==N)&&jf(n,f,a,N),Fo=!1,Z=n.memoizedState,f.state=Z,al(n,a,f,c);var Ee=n.memoizedState;v!==te||Z!==Ee||Rn.current||Fo?(typeof ve=="function"&&(gu(n,s,ve,a),Ee=n.memoizedState),(L=Fo||wf(n,s,L,a,Z,Ee,N)||!1)?(ee||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(a,Ee,N),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(a,Ee,N)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||v===t.memoizedProps&&Z===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&Z===t.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=Ee),f.props=a,f.state=Ee,f.context=N,a=L):(typeof f.componentDidUpdate!="function"||v===t.memoizedProps&&Z===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&Z===t.memoizedState||(n.flags|=1024),a=!1)}return wu(t,n,s,a,u,c)}function wu(t,n,s,a,c,u){Tf(t,n);var f=(n.flags&128)!==0;if(!a&&!f)return c&&Op(n,s,!1),ho(t,n,u);a=n.stateNode,lx.current=n;var v=f&&typeof s.getDerivedStateFromError!="function"?null:a.render();return n.flags|=1,t!==null&&f?(n.child=qs(n,t.child,null,u),n.child=qs(n,null,v,u)):wn(t,n,v,u),n.memoizedState=a.state,c&&Op(n,s,!0),n.child}function Mf(t){var n=t.stateNode;n.pendingContext?zp(t,n.pendingContext,n.pendingContext!==n.context):n.context&&zp(t,n.context,!1),ou(t,n.containerInfo)}function zf(t,n,s,a,c){return Gs(),Xc(c),n.flags|=256,wn(t,n,s,a),n.child}var Su={dehydrated:null,treeContext:null,retryLane:0};function ju(t){return{baseLanes:t,cachePool:null,transitions:null}}function Lf(t,n,s){var a=n.pendingProps,c=kt.current,u=!1,f=(n.flags&128)!==0,v;if((v=f)||(v=t!==null&&t.memoizedState===null?!1:(c&2)!==0),v?(u=!0,n.flags&=-129):(t===null||t.memoizedState!==null)&&(c|=1),mt(kt,c&1),t===null)return Qc(n),t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((n.mode&1)===0?n.lanes=1:t.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(f=a.children,t=a.fallback,u?(a=n.mode,u=n.child,f={mode:"hidden",children:f},(a&1)===0&&u!==null?(u.childLanes=0,u.pendingProps=f):u=Cl(f,a,0,null),t=js(t,a,s,null),u.return=n,t.return=n,u.sibling=t,n.child=u,n.child.memoizedState=ju(s),n.memoizedState=Su,t):Nu(n,f));if(c=t.memoizedState,c!==null&&(v=c.dehydrated,v!==null))return cx(t,n,f,a,v,c,s);if(u){u=a.fallback,f=n.mode,c=t.child,v=c.sibling;var N={mode:"hidden",children:a.children};return(f&1)===0&&n.child!==c?(a=n.child,a.childLanes=0,a.pendingProps=N,n.deletions=null):(a=Go(c,N),a.subtreeFlags=c.subtreeFlags&14680064),v!==null?u=Go(v,u):(u=js(u,f,s,null),u.flags|=2),u.return=n,a.return=n,a.sibling=u,n.child=a,a=u,u=n.child,f=t.child.memoizedState,f=f===null?ju(s):{baseLanes:f.baseLanes|s,cachePool:null,transitions:f.transitions},u.memoizedState=f,u.childLanes=t.childLanes&~s,n.memoizedState=Su,a}return u=t.child,t=u.sibling,a=Go(u,{mode:"visible",children:a.children}),(n.mode&1)===0&&(a.lanes=s),a.return=n,a.sibling=null,t!==null&&(s=n.deletions,s===null?(n.deletions=[t],n.flags|=16):s.push(t)),n.child=a,n.memoizedState=null,a}function Nu(t,n){return n=Cl({mode:"visible",children:n},t.mode,0,null),n.return=t,t.child=n}function ml(t,n,s,a){return a!==null&&Xc(a),qs(n,t.child,null,s),t=Nu(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function cx(t,n,s,a,c,u,f){if(s)return n.flags&256?(n.flags&=-257,a=yu(Error(i(422))),ml(t,n,f,a)):n.memoizedState!==null?(n.child=t.child,n.flags|=128,null):(u=a.fallback,c=n.mode,a=Cl({mode:"visible",children:a.children},c,0,null),u=js(u,c,f,null),u.flags|=2,a.return=n,u.return=n,a.sibling=u,n.child=a,(n.mode&1)!==0&&qs(n,t.child,null,f),n.child.memoizedState=ju(f),n.memoizedState=Su,u);if((n.mode&1)===0)return ml(t,n,f,null);if(c.data==="$!"){if(a=c.nextSibling&&c.nextSibling.dataset,a)var v=a.dgst;return a=v,u=Error(i(419)),a=yu(u,a,void 0),ml(t,n,f,a)}if(v=(f&t.childLanes)!==0,An||v){if(a=on,a!==null){switch(f&-f){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(a.suspendedLanes|f))!==0?0:c,c!==0&&c!==u.retryLane&&(u.retryLane=c,po(t,c),_r(a,t,c,-1))}return Du(),a=yu(Error(i(421))),ml(t,n,f,a)}return c.data==="$?"?(n.flags|=128,n.child=t.child,n=Sx.bind(null,t),c._reactRetry=n,null):(t=u.treeContext,Hn=Mo(c.nextSibling),Bn=n,bt=!0,Sr=null,t!==null&&(Zn[er++]=co,Zn[er++]=uo,Zn[er++]=hs,co=t.id,uo=t.overflow,hs=n),n=Nu(n,a.children),n.flags|=4096,n)}function Of(t,n,s){t.lanes|=n;var a=t.alternate;a!==null&&(a.lanes|=n),tu(t.return,n,s)}function ku(t,n,s,a,c){var u=t.memoizedState;u===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:s,tailMode:c}:(u.isBackwards=n,u.rendering=null,u.renderingStartTime=0,u.last=a,u.tail=s,u.tailMode=c)}function Ff(t,n,s){var a=n.pendingProps,c=a.revealOrder,u=a.tail;if(wn(t,n,a.children,s),a=kt.current,(a&2)!==0)a=a&1|2,n.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Of(t,s,n);else if(t.tag===19)Of(t,s,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}a&=1}if(mt(kt,a),(n.mode&1)===0)n.memoizedState=null;else switch(c){case"forwards":for(s=n.child,c=null;s!==null;)t=s.alternate,t!==null&&ll(t)===null&&(c=s),s=s.sibling;s=c,s===null?(c=n.child,n.child=null):(c=s.sibling,s.sibling=null),ku(n,!1,c,s,u);break;case"backwards":for(s=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&ll(t)===null){n.child=c;break}t=c.sibling,c.sibling=s,s=c,c=t}ku(n,!0,s,null,u);break;case"together":ku(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function gl(t,n){(n.mode&1)===0&&t!==null&&(t.alternate=null,n.alternate=null,n.flags|=2)}function ho(t,n,s){if(t!==null&&(n.dependencies=t.dependencies),bs|=n.lanes,(s&n.childLanes)===0)return null;if(t!==null&&n.child!==t.child)throw Error(i(153));if(n.child!==null){for(t=n.child,s=Go(t,t.pendingProps),n.child=s,s.return=n;t.sibling!==null;)t=t.sibling,s=s.sibling=Go(t,t.pendingProps),s.return=n;s.sibling=null}return n.child}function ux(t,n,s){switch(n.tag){case 3:Mf(n),Gs();break;case 5:Jp(n);break;case 1:In(n.type)&&Ja(n);break;case 4:ou(n,n.stateNode.containerInfo);break;case 10:var a=n.type._context,c=n.memoizedProps.value;mt(ol,a._currentValue),a._currentValue=c;break;case 13:if(a=n.memoizedState,a!==null)return a.dehydrated!==null?(mt(kt,kt.current&1),n.flags|=128,null):(s&n.child.childLanes)!==0?Lf(t,n,s):(mt(kt,kt.current&1),t=ho(t,n,s),t!==null?t.sibling:null);mt(kt,kt.current&1);break;case 19:if(a=(s&n.childLanes)!==0,(t.flags&128)!==0){if(a)return Ff(t,n,s);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),mt(kt,kt.current),a)break;return null;case 22:case 23:return n.lanes=0,Af(t,n,s)}return ho(t,n,s)}var Df,_u,Bf,Hf;Df=function(t,n){for(var s=n.child;s!==null;){if(s.tag===5||s.tag===6)t.appendChild(s.stateNode);else if(s.tag!==4&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===n)break;for(;s.sibling===null;){if(s.return===null||s.return===n)return;s=s.return}s.sibling.return=s.return,s=s.sibling}},_u=function(){},Bf=function(t,n,s,a){var c=t.memoizedProps;if(c!==a){t=n.stateNode,xs(Ur.current);var u=null;switch(s){case"input":c=Tt(t,c),a=Tt(t,a),u=[];break;case"select":c=X({},c,{value:void 0}),a=X({},a,{value:void 0}),u=[];break;case"textarea":c=bn(t,c),a=bn(t,a),u=[];break;default:typeof c.onClick!="function"&&typeof a.onClick=="function"&&(t.onclick=Ya)}cr(s,a);var f;s=null;for(L in c)if(!a.hasOwnProperty(L)&&c.hasOwnProperty(L)&&c[L]!=null)if(L==="style"){var v=c[L];for(f in v)v.hasOwnProperty(f)&&(s||(s={}),s[f]="")}else L!=="dangerouslySetInnerHTML"&&L!=="children"&&L!=="suppressContentEditableWarning"&&L!=="suppressHydrationWarning"&&L!=="autoFocus"&&(d.hasOwnProperty(L)?u||(u=[]):(u=u||[]).push(L,null));for(L in a){var N=a[L];if(v=c!=null?c[L]:void 0,a.hasOwnProperty(L)&&N!==v&&(N!=null||v!=null))if(L==="style")if(v){for(f in v)!v.hasOwnProperty(f)||N&&N.hasOwnProperty(f)||(s||(s={}),s[f]="");for(f in N)N.hasOwnProperty(f)&&v[f]!==N[f]&&(s||(s={}),s[f]=N[f])}else s||(u||(u=[]),u.push(L,s)),s=N;else L==="dangerouslySetInnerHTML"?(N=N?N.__html:void 0,v=v?v.__html:void 0,N!=null&&v!==N&&(u=u||[]).push(L,N)):L==="children"?typeof N!="string"&&typeof N!="number"||(u=u||[]).push(L,""+N):L!=="suppressContentEditableWarning"&&L!=="suppressHydrationWarning"&&(d.hasOwnProperty(L)?(N!=null&&L==="onScroll"&&gt("scroll",t),u||v===N||(u=[])):(u=u||[]).push(L,N))}s&&(u=u||[]).push("style",s);var L=u;(n.updateQueue=L)&&(n.flags|=4)}},Hf=function(t,n,s,a){s!==a&&(n.flags|=4)};function Wi(t,n){if(!bt)switch(t.tailMode){case"hidden":n=t.tail;for(var s=null;n!==null;)n.alternate!==null&&(s=n),n=n.sibling;s===null?t.tail=null:s.sibling=null;break;case"collapsed":s=t.tail;for(var a=null;s!==null;)s.alternate!==null&&(a=s),s=s.sibling;a===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null}}function xn(t){var n=t.alternate!==null&&t.alternate.child===t.child,s=0,a=0;if(n)for(var c=t.child;c!==null;)s|=c.lanes|c.childLanes,a|=c.subtreeFlags&14680064,a|=c.flags&14680064,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)s|=c.lanes|c.childLanes,a|=c.subtreeFlags,a|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=a,t.childLanes=s,n}function dx(t,n,s){var a=n.pendingProps;switch(Kc(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return xn(n),null;case 1:return In(n.type)&&Xa(),xn(n),null;case 3:return a=n.stateNode,Qs(),xt(Rn),xt(mn),au(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(nl(n)?n.flags|=4:t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Sr!==null&&(Lu(Sr),Sr=null))),_u(t,n),xn(n),null;case 5:su(n);var c=xs(Fi.current);if(s=n.type,t!==null&&n.stateNode!=null)Bf(t,n,s,a,c),t.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!a){if(n.stateNode===null)throw Error(i(166));return xn(n),null}if(t=xs(Ur.current),nl(n)){a=n.stateNode,s=n.type;var u=n.memoizedProps;switch(a[Hr]=n,a[Pi]=u,t=(n.mode&1)!==0,s){case"dialog":gt("cancel",a),gt("close",a);break;case"iframe":case"object":case"embed":gt("load",a);break;case"video":case"audio":for(c=0;c<Ii.length;c++)gt(Ii[c],a);break;case"source":gt("error",a);break;case"img":case"image":case"link":gt("error",a),gt("load",a);break;case"details":gt("toggle",a);break;case"input":Xt(a,u),gt("invalid",a);break;case"select":a._wrapperState={wasMultiple:!!u.multiple},gt("invalid",a);break;case"textarea":at(a,u),gt("invalid",a)}cr(s,u),c=null;for(var f in u)if(u.hasOwnProperty(f)){var v=u[f];f==="children"?typeof v=="string"?a.textContent!==v&&(u.suppressHydrationWarning!==!0&&Ka(a.textContent,v,t),c=["children",v]):typeof v=="number"&&a.textContent!==""+v&&(u.suppressHydrationWarning!==!0&&Ka(a.textContent,v,t),c=["children",""+v]):d.hasOwnProperty(f)&&v!=null&&f==="onScroll"&&gt("scroll",a)}switch(s){case"input":Ye(a),Ct(a,u,!0);break;case"textarea":Ye(a),Xe(a);break;case"select":case"option":break;default:typeof u.onClick=="function"&&(a.onclick=Ya)}a=c,n.updateQueue=a,a!==null&&(n.flags|=4)}else{f=c.nodeType===9?c:c.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Vt(s)),t==="http://www.w3.org/1999/xhtml"?s==="script"?(t=f.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof a.is=="string"?t=f.createElement(s,{is:a.is}):(t=f.createElement(s),s==="select"&&(f=t,a.multiple?f.multiple=!0:a.size&&(f.size=a.size))):t=f.createElementNS(t,s),t[Hr]=n,t[Pi]=a,Df(t,n,!1,!1),n.stateNode=t;e:{switch(f=Tr(s,a),s){case"dialog":gt("cancel",t),gt("close",t),c=a;break;case"iframe":case"object":case"embed":gt("load",t),c=a;break;case"video":case"audio":for(c=0;c<Ii.length;c++)gt(Ii[c],t);c=a;break;case"source":gt("error",t),c=a;break;case"img":case"image":case"link":gt("error",t),gt("load",t),c=a;break;case"details":gt("toggle",t),c=a;break;case"input":Xt(t,a),c=Tt(t,a),gt("invalid",t);break;case"option":c=a;break;case"select":t._wrapperState={wasMultiple:!!a.multiple},c=X({},a,{value:void 0}),gt("invalid",t);break;case"textarea":at(t,a),c=bn(t,a),gt("invalid",t);break;default:c=a}cr(s,c),v=c;for(u in v)if(v.hasOwnProperty(u)){var N=v[u];u==="style"?Ar(t,N):u==="dangerouslySetInnerHTML"?(N=N?N.__html:void 0,N!=null&&Zt(t,N)):u==="children"?typeof N=="string"?(s!=="textarea"||N!=="")&&Rt(t,N):typeof N=="number"&&Rt(t,""+N):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(d.hasOwnProperty(u)?N!=null&&u==="onScroll"&&gt("scroll",t):N!=null&&I(t,u,N,f))}switch(s){case"input":Ye(t),Ct(t,a,!1);break;case"textarea":Ye(t),Xe(t);break;case"option":a.value!=null&&t.setAttribute("value",""+ce(a.value));break;case"select":t.multiple=!!a.multiple,u=a.value,u!=null?Wt(t,!!a.multiple,u,!1):a.defaultValue!=null&&Wt(t,!!a.multiple,a.defaultValue,!0);break;default:typeof c.onClick=="function"&&(t.onclick=Ya)}switch(s){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}}a&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return xn(n),null;case 6:if(t&&n.stateNode!=null)Hf(t,n,t.memoizedProps,a);else{if(typeof a!="string"&&n.stateNode===null)throw Error(i(166));if(s=xs(Fi.current),xs(Ur.current),nl(n)){if(a=n.stateNode,s=n.memoizedProps,a[Hr]=n,(u=a.nodeValue!==s)&&(t=Bn,t!==null))switch(t.tag){case 3:Ka(a.nodeValue,s,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Ka(a.nodeValue,s,(t.mode&1)!==0)}u&&(n.flags|=4)}else a=(s.nodeType===9?s:s.ownerDocument).createTextNode(a),a[Hr]=n,n.stateNode=a}return xn(n),null;case 13:if(xt(kt),a=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(bt&&Hn!==null&&(n.mode&1)!==0&&(n.flags&128)===0)Wp(),Gs(),n.flags|=98560,u=!1;else if(u=nl(n),a!==null&&a.dehydrated!==null){if(t===null){if(!u)throw Error(i(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(i(317));u[Hr]=n}else Gs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;xn(n),u=!1}else Sr!==null&&(Lu(Sr),Sr=null),u=!0;if(!u)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=s,n):(a=a!==null,a!==(t!==null&&t.memoizedState!==null)&&a&&(n.child.flags|=8192,(n.mode&1)!==0&&(t===null||(kt.current&1)!==0?Kt===0&&(Kt=3):Du())),n.updateQueue!==null&&(n.flags|=4),xn(n),null);case 4:return Qs(),_u(t,n),t===null&&Ai(n.stateNode.containerInfo),xn(n),null;case 10:return eu(n.type._context),xn(n),null;case 17:return In(n.type)&&Xa(),xn(n),null;case 19:if(xt(kt),u=n.memoizedState,u===null)return xn(n),null;if(a=(n.flags&128)!==0,f=u.rendering,f===null)if(a)Wi(u,!1);else{if(Kt!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=ll(t),f!==null){for(n.flags|=128,Wi(u,!1),a=f.updateQueue,a!==null&&(n.updateQueue=a,n.flags|=4),n.subtreeFlags=0,a=s,s=n.child;s!==null;)u=s,t=a,u.flags&=14680066,f=u.alternate,f===null?(u.childLanes=0,u.lanes=t,u.child=null,u.subtreeFlags=0,u.memoizedProps=null,u.memoizedState=null,u.updateQueue=null,u.dependencies=null,u.stateNode=null):(u.childLanes=f.childLanes,u.lanes=f.lanes,u.child=f.child,u.subtreeFlags=0,u.deletions=null,u.memoizedProps=f.memoizedProps,u.memoizedState=f.memoizedState,u.updateQueue=f.updateQueue,u.type=f.type,t=f.dependencies,u.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),s=s.sibling;return mt(kt,kt.current&1|2),n.child}t=t.sibling}u.tail!==null&&dt()>ei&&(n.flags|=128,a=!0,Wi(u,!1),n.lanes=4194304)}else{if(!a)if(t=ll(f),t!==null){if(n.flags|=128,a=!0,s=t.updateQueue,s!==null&&(n.updateQueue=s,n.flags|=4),Wi(u,!0),u.tail===null&&u.tailMode==="hidden"&&!f.alternate&&!bt)return xn(n),null}else 2*dt()-u.renderingStartTime>ei&&s!==1073741824&&(n.flags|=128,a=!0,Wi(u,!1),n.lanes=4194304);u.isBackwards?(f.sibling=n.child,n.child=f):(s=u.last,s!==null?s.sibling=f:n.child=f,u.last=f)}return u.tail!==null?(n=u.tail,u.rendering=n,u.tail=n.sibling,u.renderingStartTime=dt(),n.sibling=null,s=kt.current,mt(kt,a?s&1|2:s&1),n):(xn(n),null);case 22:case 23:return Fu(),a=n.memoizedState!==null,t!==null&&t.memoizedState!==null!==a&&(n.flags|=8192),a&&(n.mode&1)!==0?(Un&1073741824)!==0&&(xn(n),n.subtreeFlags&6&&(n.flags|=8192)):xn(n),null;case 24:return null;case 25:return null}throw Error(i(156,n.tag))}function px(t,n){switch(Kc(n),n.tag){case 1:return In(n.type)&&Xa(),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Qs(),xt(Rn),xt(mn),au(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 5:return su(n),null;case 13:if(xt(kt),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(i(340));Gs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return xt(kt),null;case 4:return Qs(),null;case 10:return eu(n.type._context),null;case 22:case 23:return Fu(),null;case 24:return null;default:return null}}var xl=!1,yn=!1,fx=typeof WeakSet=="function"?WeakSet:Set,_e=null;function Js(t,n){var s=t.ref;if(s!==null)if(typeof s=="function")try{s(null)}catch(a){$t(t,n,a)}else s.current=null}function Eu(t,n,s){try{s()}catch(a){$t(t,n,a)}}var Uf=!1;function hx(t,n){if(Fc=Dn,t=vp(),Ic(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else e:{s=(s=t.ownerDocument)&&s.defaultView||window;var a=s.getSelection&&s.getSelection();if(a&&a.rangeCount!==0){s=a.anchorNode;var c=a.anchorOffset,u=a.focusNode;a=a.focusOffset;try{s.nodeType,u.nodeType}catch{s=null;break e}var f=0,v=-1,N=-1,L=0,ee=0,te=t,Z=null;t:for(;;){for(var ve;te!==s||c!==0&&te.nodeType!==3||(v=f+c),te!==u||a!==0&&te.nodeType!==3||(N=f+a),te.nodeType===3&&(f+=te.nodeValue.length),(ve=te.firstChild)!==null;)Z=te,te=ve;for(;;){if(te===t)break t;if(Z===s&&++L===c&&(v=f),Z===u&&++ee===a&&(N=f),(ve=te.nextSibling)!==null)break;te=Z,Z=te.parentNode}te=ve}s=v===-1||N===-1?null:{start:v,end:N}}else s=null}s=s||{start:0,end:0}}else s=null;for(Dc={focusedElem:t,selectionRange:s},Dn=!1,_e=n;_e!==null;)if(n=_e,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,_e=t;else for(;_e!==null;){n=_e;try{var Ee=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(Ee!==null){var Ce=Ee.memoizedProps,At=Ee.memoizedState,R=n.stateNode,_=R.getSnapshotBeforeUpdate(n.elementType===n.type?Ce:jr(n.type,Ce),At);R.__reactInternalSnapshotBeforeUpdate=_}break;case 3:var P=n.stateNode.containerInfo;P.nodeType===1?P.textContent="":P.nodeType===9&&P.documentElement&&P.removeChild(P.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(i(163))}}catch(le){$t(n,n.return,le)}if(t=n.sibling,t!==null){t.return=n.return,_e=t;break}_e=n.return}return Ee=Uf,Uf=!1,Ee}function Vi(t,n,s){var a=n.updateQueue;if(a=a!==null?a.lastEffect:null,a!==null){var c=a=a.next;do{if((c.tag&t)===t){var u=c.destroy;c.destroy=void 0,u!==void 0&&Eu(n,s,u)}c=c.next}while(c!==a)}}function yl(t,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var s=n=n.next;do{if((s.tag&t)===t){var a=s.create;s.destroy=a()}s=s.next}while(s!==n)}}function Cu(t){var n=t.ref;if(n!==null){var s=t.stateNode;switch(t.tag){case 5:t=s;break;default:t=s}typeof n=="function"?n(t):n.current=t}}function Wf(t){var n=t.alternate;n!==null&&(t.alternate=null,Wf(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&(delete n[Hr],delete n[Pi],delete n[Wc],delete n[Qg],delete n[Xg])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Vf(t){return t.tag===5||t.tag===3||t.tag===4}function Gf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Vf(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function $u(t,n,s){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?s.nodeType===8?s.parentNode.insertBefore(t,n):s.insertBefore(t,n):(s.nodeType===8?(n=s.parentNode,n.insertBefore(t,s)):(n=s,n.appendChild(t)),s=s._reactRootContainer,s!=null||n.onclick!==null||(n.onclick=Ya));else if(a!==4&&(t=t.child,t!==null))for($u(t,n,s),t=t.sibling;t!==null;)$u(t,n,s),t=t.sibling}function Ru(t,n,s){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?s.insertBefore(t,n):s.appendChild(t);else if(a!==4&&(t=t.child,t!==null))for(Ru(t,n,s),t=t.sibling;t!==null;)Ru(t,n,s),t=t.sibling}var an=null,Nr=!1;function Bo(t,n,s){for(s=s.child;s!==null;)qf(t,n,s),s=s.sibling}function qf(t,n,s){if(Lt&&typeof Lt.onCommitFiberUnmount=="function")try{Lt.onCommitFiberUnmount(Kn,s)}catch{}switch(s.tag){case 5:yn||Js(s,n);case 6:var a=an,c=Nr;an=null,Bo(t,n,s),an=a,Nr=c,an!==null&&(Nr?(t=an,s=s.stateNode,t.nodeType===8?t.parentNode.removeChild(s):t.removeChild(s)):an.removeChild(s.stateNode));break;case 18:an!==null&&(Nr?(t=an,s=s.stateNode,t.nodeType===8?Uc(t.parentNode,s):t.nodeType===1&&Uc(t,s),Xn(t)):Uc(an,s.stateNode));break;case 4:a=an,c=Nr,an=s.stateNode.containerInfo,Nr=!0,Bo(t,n,s),an=a,Nr=c;break;case 0:case 11:case 14:case 15:if(!yn&&(a=s.updateQueue,a!==null&&(a=a.lastEffect,a!==null))){c=a=a.next;do{var u=c,f=u.destroy;u=u.tag,f!==void 0&&((u&2)!==0||(u&4)!==0)&&Eu(s,n,f),c=c.next}while(c!==a)}Bo(t,n,s);break;case 1:if(!yn&&(Js(s,n),a=s.stateNode,typeof a.componentWillUnmount=="function"))try{a.props=s.memoizedProps,a.state=s.memoizedState,a.componentWillUnmount()}catch(v){$t(s,n,v)}Bo(t,n,s);break;case 21:Bo(t,n,s);break;case 22:s.mode&1?(yn=(a=yn)||s.memoizedState!==null,Bo(t,n,s),yn=a):Bo(t,n,s);break;default:Bo(t,n,s)}}function Kf(t){var n=t.updateQueue;if(n!==null){t.updateQueue=null;var s=t.stateNode;s===null&&(s=t.stateNode=new fx),n.forEach(function(a){var c=jx.bind(null,t,a);s.has(a)||(s.add(a),a.then(c,c))})}}function kr(t,n){var s=n.deletions;if(s!==null)for(var a=0;a<s.length;a++){var c=s[a];try{var u=t,f=n,v=f;e:for(;v!==null;){switch(v.tag){case 5:an=v.stateNode,Nr=!1;break e;case 3:an=v.stateNode.containerInfo,Nr=!0;break e;case 4:an=v.stateNode.containerInfo,Nr=!0;break e}v=v.return}if(an===null)throw Error(i(160));qf(u,f,c),an=null,Nr=!1;var N=c.alternate;N!==null&&(N.return=null),c.return=null}catch(L){$t(c,n,L)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Yf(n,t),n=n.sibling}function Yf(t,n){var s=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(kr(n,t),Vr(t),a&4){try{Vi(3,t,t.return),yl(3,t)}catch(Ce){$t(t,t.return,Ce)}try{Vi(5,t,t.return)}catch(Ce){$t(t,t.return,Ce)}}break;case 1:kr(n,t),Vr(t),a&512&&s!==null&&Js(s,s.return);break;case 5:if(kr(n,t),Vr(t),a&512&&s!==null&&Js(s,s.return),t.flags&32){var c=t.stateNode;try{Rt(c,"")}catch(Ce){$t(t,t.return,Ce)}}if(a&4&&(c=t.stateNode,c!=null)){var u=t.memoizedProps,f=s!==null?s.memoizedProps:u,v=t.type,N=t.updateQueue;if(t.updateQueue=null,N!==null)try{v==="input"&&u.type==="radio"&&u.name!=null&&ut(c,u),Tr(v,f);var L=Tr(v,u);for(f=0;f<N.length;f+=2){var ee=N[f],te=N[f+1];ee==="style"?Ar(c,te):ee==="dangerouslySetInnerHTML"?Zt(c,te):ee==="children"?Rt(c,te):I(c,ee,te,L)}switch(v){case"input":Qe(c,u);break;case"textarea":_n(c,u);break;case"select":var Z=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!u.multiple;var ve=u.value;ve!=null?Wt(c,!!u.multiple,ve,!1):Z!==!!u.multiple&&(u.defaultValue!=null?Wt(c,!!u.multiple,u.defaultValue,!0):Wt(c,!!u.multiple,u.multiple?[]:"",!1))}c[Pi]=u}catch(Ce){$t(t,t.return,Ce)}}break;case 6:if(kr(n,t),Vr(t),a&4){if(t.stateNode===null)throw Error(i(162));c=t.stateNode,u=t.memoizedProps;try{c.nodeValue=u}catch(Ce){$t(t,t.return,Ce)}}break;case 3:if(kr(n,t),Vr(t),a&4&&s!==null&&s.memoizedState.isDehydrated)try{Xn(n.containerInfo)}catch(Ce){$t(t,t.return,Ce)}break;case 4:kr(n,t),Vr(t);break;case 13:kr(n,t),Vr(t),c=t.child,c.flags&8192&&(u=c.memoizedState!==null,c.stateNode.isHidden=u,!u||c.alternate!==null&&c.alternate.memoizedState!==null||(Tu=dt())),a&4&&Kf(t);break;case 22:if(ee=s!==null&&s.memoizedState!==null,t.mode&1?(yn=(L=yn)||ee,kr(n,t),yn=L):kr(n,t),Vr(t),a&8192){if(L=t.memoizedState!==null,(t.stateNode.isHidden=L)&&!ee&&(t.mode&1)!==0)for(_e=t,ee=t.child;ee!==null;){for(te=_e=ee;_e!==null;){switch(Z=_e,ve=Z.child,Z.tag){case 0:case 11:case 14:case 15:Vi(4,Z,Z.return);break;case 1:Js(Z,Z.return);var Ee=Z.stateNode;if(typeof Ee.componentWillUnmount=="function"){a=Z,s=Z.return;try{n=a,Ee.props=n.memoizedProps,Ee.state=n.memoizedState,Ee.componentWillUnmount()}catch(Ce){$t(a,s,Ce)}}break;case 5:Js(Z,Z.return);break;case 22:if(Z.memoizedState!==null){Jf(te);continue}}ve!==null?(ve.return=Z,_e=ve):Jf(te)}ee=ee.sibling}e:for(ee=null,te=t;;){if(te.tag===5){if(ee===null){ee=te;try{c=te.stateNode,L?(u=c.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none"):(v=te.stateNode,N=te.memoizedProps.style,f=N!=null&&N.hasOwnProperty("display")?N.display:null,v.style.display=lr("display",f))}catch(Ce){$t(t,t.return,Ce)}}}else if(te.tag===6){if(ee===null)try{te.stateNode.nodeValue=L?"":te.memoizedProps}catch(Ce){$t(t,t.return,Ce)}}else if((te.tag!==22&&te.tag!==23||te.memoizedState===null||te===t)&&te.child!==null){te.child.return=te,te=te.child;continue}if(te===t)break e;for(;te.sibling===null;){if(te.return===null||te.return===t)break e;ee===te&&(ee=null),te=te.return}ee===te&&(ee=null),te.sibling.return=te.return,te=te.sibling}}break;case 19:kr(n,t),Vr(t),a&4&&Kf(t);break;case 21:break;default:kr(n,t),Vr(t)}}function Vr(t){var n=t.flags;if(n&2){try{e:{for(var s=t.return;s!==null;){if(Vf(s)){var a=s;break e}s=s.return}throw Error(i(160))}switch(a.tag){case 5:var c=a.stateNode;a.flags&32&&(Rt(c,""),a.flags&=-33);var u=Gf(t);Ru(t,u,c);break;case 3:case 4:var f=a.stateNode.containerInfo,v=Gf(t);$u(t,v,f);break;default:throw Error(i(161))}}catch(N){$t(t,t.return,N)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function mx(t,n,s){_e=t,Qf(t)}function Qf(t,n,s){for(var a=(t.mode&1)!==0;_e!==null;){var c=_e,u=c.child;if(c.tag===22&&a){var f=c.memoizedState!==null||xl;if(!f){var v=c.alternate,N=v!==null&&v.memoizedState!==null||yn;v=xl;var L=yn;if(xl=f,(yn=N)&&!L)for(_e=c;_e!==null;)f=_e,N=f.child,f.tag===22&&f.memoizedState!==null?Zf(c):N!==null?(N.return=f,_e=N):Zf(c);for(;u!==null;)_e=u,Qf(u),u=u.sibling;_e=c,xl=v,yn=L}Xf(t)}else(c.subtreeFlags&8772)!==0&&u!==null?(u.return=c,_e=u):Xf(t)}}function Xf(t){for(;_e!==null;){var n=_e;if((n.flags&8772)!==0){var s=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:yn||yl(5,n);break;case 1:var a=n.stateNode;if(n.flags&4&&!yn)if(s===null)a.componentDidMount();else{var c=n.elementType===n.type?s.memoizedProps:jr(n.type,s.memoizedProps);a.componentDidUpdate(c,s.memoizedState,a.__reactInternalSnapshotBeforeUpdate)}var u=n.updateQueue;u!==null&&Xp(n,u,a);break;case 3:var f=n.updateQueue;if(f!==null){if(s=null,n.child!==null)switch(n.child.tag){case 5:s=n.child.stateNode;break;case 1:s=n.child.stateNode}Xp(n,f,s)}break;case 5:var v=n.stateNode;if(s===null&&n.flags&4){s=v;var N=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":N.autoFocus&&s.focus();break;case"img":N.src&&(s.src=N.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var L=n.alternate;if(L!==null){var ee=L.memoizedState;if(ee!==null){var te=ee.dehydrated;te!==null&&Xn(te)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(i(163))}yn||n.flags&512&&Cu(n)}catch(Z){$t(n,n.return,Z)}}if(n===t){_e=null;break}if(s=n.sibling,s!==null){s.return=n.return,_e=s;break}_e=n.return}}function Jf(t){for(;_e!==null;){var n=_e;if(n===t){_e=null;break}var s=n.sibling;if(s!==null){s.return=n.return,_e=s;break}_e=n.return}}function Zf(t){for(;_e!==null;){var n=_e;try{switch(n.tag){case 0:case 11:case 15:var s=n.return;try{yl(4,n)}catch(N){$t(n,s,N)}break;case 1:var a=n.stateNode;if(typeof a.componentDidMount=="function"){var c=n.return;try{a.componentDidMount()}catch(N){$t(n,c,N)}}var u=n.return;try{Cu(n)}catch(N){$t(n,u,N)}break;case 5:var f=n.return;try{Cu(n)}catch(N){$t(n,f,N)}}}catch(N){$t(n,n.return,N)}if(n===t){_e=null;break}var v=n.sibling;if(v!==null){v.return=n.return,_e=v;break}_e=n.return}}var gx=Math.ceil,bl=pe.ReactCurrentDispatcher,Iu=pe.ReactCurrentOwner,rr=pe.ReactCurrentBatchConfig,nt=0,on=null,Dt=null,ln=0,Un=0,Zs=zo(0),Kt=0,Gi=null,bs=0,vl=0,Au=0,qi=null,Tn=null,Tu=0,ei=1/0,mo=null,wl=!1,Pu=null,Ho=null,Sl=!1,Uo=null,jl=0,Ki=0,Mu=null,Nl=-1,kl=0;function Sn(){return(nt&6)!==0?dt():Nl!==-1?Nl:Nl=dt()}function Wo(t){return(t.mode&1)===0?1:(nt&2)!==0&&ln!==0?ln&-ln:Zg.transition!==null?(kl===0&&(kl=En()),kl):(t=Ke,t!==0||(t=window.event,t=t===void 0?16:ss(t.type)),t)}function _r(t,n,s,a){if(50<Ki)throw Ki=0,Mu=null,Error(i(185));xr(t,s,a),((nt&2)===0||t!==on)&&(t===on&&((nt&2)===0&&(vl|=s),Kt===4&&Vo(t,ln)),Pn(t,a),s===1&&nt===0&&(n.mode&1)===0&&(ei=dt()+500,Za&&Oo()))}function Pn(t,n){var s=t.callbackNode;Si(t,n);var a=Fn(t,t===on?ln:0);if(a===0)s!==null&&zt(s),t.callbackNode=null,t.callbackPriority=0;else if(n=a&-a,t.callbackPriority!==n){if(s!=null&&zt(s),n===1)t.tag===0?Jg(th.bind(null,t)):Fp(th.bind(null,t)),Kg(function(){(nt&6)===0&&Oo()}),s=null;else{switch(oo(a)){case 1:s=Lr;break;case 4:s=to;break;case 16:s=tn;break;case 536870912:s=Or;break;default:s=tn}s=ch(s,eh.bind(null,t))}t.callbackPriority=n,t.callbackNode=s}}function eh(t,n){if(Nl=-1,kl=0,(nt&6)!==0)throw Error(i(327));var s=t.callbackNode;if(ti()&&t.callbackNode!==s)return null;var a=Fn(t,t===on?ln:0);if(a===0)return null;if((a&30)!==0||(a&t.expiredLanes)!==0||n)n=_l(t,a);else{n=a;var c=nt;nt|=2;var u=rh();(on!==t||ln!==n)&&(mo=null,ei=dt()+500,ws(t,n));do try{bx();break}catch(v){nh(t,v)}while(!0);Zc(),bl.current=u,nt=c,Dt!==null?n=0:(on=null,ln=0,n=Kt)}if(n!==0){if(n===2&&(c=gr(t),c!==0&&(a=c,n=zu(t,c))),n===1)throw s=Gi,ws(t,0),Vo(t,a),Pn(t,dt()),s;if(n===6)Vo(t,a);else{if(c=t.current.alternate,(a&30)===0&&!xx(c)&&(n=_l(t,a),n===2&&(u=gr(t),u!==0&&(a=u,n=zu(t,u))),n===1))throw s=Gi,ws(t,0),Vo(t,a),Pn(t,dt()),s;switch(t.finishedWork=c,t.finishedLanes=a,n){case 0:case 1:throw Error(i(345));case 2:Ss(t,Tn,mo);break;case 3:if(Vo(t,a),(a&130023424)===a&&(n=Tu+500-dt(),10<n)){if(Fn(t,0)!==0)break;if(c=t.suspendedLanes,(c&a)!==a){Sn(),t.pingedLanes|=t.suspendedLanes&c;break}t.timeoutHandle=Hc(Ss.bind(null,t,Tn,mo),n);break}Ss(t,Tn,mo);break;case 4:if(Vo(t,a),(a&4194240)===a)break;for(n=t.eventTimes,c=-1;0<a;){var f=31-pn(a);u=1<<f,f=n[f],f>c&&(c=f),a&=~u}if(a=c,a=dt()-a,a=(120>a?120:480>a?480:1080>a?1080:1920>a?1920:3e3>a?3e3:4320>a?4320:1960*gx(a/1960))-a,10<a){t.timeoutHandle=Hc(Ss.bind(null,t,Tn,mo),a);break}Ss(t,Tn,mo);break;case 5:Ss(t,Tn,mo);break;default:throw Error(i(329))}}}return Pn(t,dt()),t.callbackNode===s?eh.bind(null,t):null}function zu(t,n){var s=qi;return t.current.memoizedState.isDehydrated&&(ws(t,n).flags|=256),t=_l(t,n),t!==2&&(n=Tn,Tn=s,n!==null&&Lu(n)),t}function Lu(t){Tn===null?Tn=t:Tn.push.apply(Tn,t)}function xx(t){for(var n=t;;){if(n.flags&16384){var s=n.updateQueue;if(s!==null&&(s=s.stores,s!==null))for(var a=0;a<s.length;a++){var c=s[a],u=c.getSnapshot;c=c.value;try{if(!wr(u(),c))return!1}catch{return!1}}}if(s=n.child,n.subtreeFlags&16384&&s!==null)s.return=n,n=s;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Vo(t,n){for(n&=~Au,n&=~vl,t.suspendedLanes|=n,t.pingedLanes&=~n,t=t.expirationTimes;0<n;){var s=31-pn(n),a=1<<s;t[s]=-1,n&=~a}}function th(t){if((nt&6)!==0)throw Error(i(327));ti();var n=Fn(t,0);if((n&1)===0)return Pn(t,dt()),null;var s=_l(t,n);if(t.tag!==0&&s===2){var a=gr(t);a!==0&&(n=a,s=zu(t,a))}if(s===1)throw s=Gi,ws(t,0),Vo(t,n),Pn(t,dt()),s;if(s===6)throw Error(i(345));return t.finishedWork=t.current.alternate,t.finishedLanes=n,Ss(t,Tn,mo),Pn(t,dt()),null}function Ou(t,n){var s=nt;nt|=1;try{return t(n)}finally{nt=s,nt===0&&(ei=dt()+500,Za&&Oo())}}function vs(t){Uo!==null&&Uo.tag===0&&(nt&6)===0&&ti();var n=nt;nt|=1;var s=rr.transition,a=Ke;try{if(rr.transition=null,Ke=1,t)return t()}finally{Ke=a,rr.transition=s,nt=n,(nt&6)===0&&Oo()}}function Fu(){Un=Zs.current,xt(Zs)}function ws(t,n){t.finishedWork=null,t.finishedLanes=0;var s=t.timeoutHandle;if(s!==-1&&(t.timeoutHandle=-1,qg(s)),Dt!==null)for(s=Dt.return;s!==null;){var a=s;switch(Kc(a),a.tag){case 1:a=a.type.childContextTypes,a!=null&&Xa();break;case 3:Qs(),xt(Rn),xt(mn),au();break;case 5:su(a);break;case 4:Qs();break;case 13:xt(kt);break;case 19:xt(kt);break;case 10:eu(a.type._context);break;case 22:case 23:Fu()}s=s.return}if(on=t,Dt=t=Go(t.current,null),ln=Un=n,Kt=0,Gi=null,Au=vl=bs=0,Tn=qi=null,gs!==null){for(n=0;n<gs.length;n++)if(s=gs[n],a=s.interleaved,a!==null){s.interleaved=null;var c=a.next,u=s.pending;if(u!==null){var f=u.next;u.next=c,a.next=f}s.pending=a}gs=null}return t}function nh(t,n){do{var s=Dt;try{if(Zc(),cl.current=fl,ul){for(var a=_t.memoizedState;a!==null;){var c=a.queue;c!==null&&(c.pending=null),a=a.next}ul=!1}if(ys=0,rn=qt=_t=null,Di=!1,Bi=0,Iu.current=null,s===null||s.return===null){Kt=1,Gi=n,Dt=null;break}e:{var u=t,f=s.return,v=s,N=n;if(n=ln,v.flags|=32768,N!==null&&typeof N=="object"&&typeof N.then=="function"){var L=N,ee=v,te=ee.tag;if((ee.mode&1)===0&&(te===0||te===11||te===15)){var Z=ee.alternate;Z?(ee.updateQueue=Z.updateQueue,ee.memoizedState=Z.memoizedState,ee.lanes=Z.lanes):(ee.updateQueue=null,ee.memoizedState=null)}var ve=Ef(f);if(ve!==null){ve.flags&=-257,Cf(ve,f,v,u,n),ve.mode&1&&_f(u,L,n),n=ve,N=L;var Ee=n.updateQueue;if(Ee===null){var Ce=new Set;Ce.add(N),n.updateQueue=Ce}else Ee.add(N);break e}else{if((n&1)===0){_f(u,L,n),Du();break e}N=Error(i(426))}}else if(bt&&v.mode&1){var At=Ef(f);if(At!==null){(At.flags&65536)===0&&(At.flags|=256),Cf(At,f,v,u,n),Xc(Xs(N,v));break e}}u=N=Xs(N,v),Kt!==4&&(Kt=2),qi===null?qi=[u]:qi.push(u),u=f;do{switch(u.tag){case 3:u.flags|=65536,n&=-n,u.lanes|=n;var R=Nf(u,N,n);Qp(u,R);break e;case 1:v=N;var _=u.type,P=u.stateNode;if((u.flags&128)===0&&(typeof _.getDerivedStateFromError=="function"||P!==null&&typeof P.componentDidCatch=="function"&&(Ho===null||!Ho.has(P)))){u.flags|=65536,n&=-n,u.lanes|=n;var le=kf(u,v,n);Qp(u,le);break e}}u=u.return}while(u!==null)}sh(s)}catch($e){n=$e,Dt===s&&s!==null&&(Dt=s=s.return);continue}break}while(!0)}function rh(){var t=bl.current;return bl.current=fl,t===null?fl:t}function Du(){(Kt===0||Kt===3||Kt===2)&&(Kt=4),on===null||(bs&268435455)===0&&(vl&268435455)===0||Vo(on,ln)}function _l(t,n){var s=nt;nt|=2;var a=rh();(on!==t||ln!==n)&&(mo=null,ws(t,n));do try{yx();break}catch(c){nh(t,c)}while(!0);if(Zc(),nt=s,bl.current=a,Dt!==null)throw Error(i(261));return on=null,ln=0,Kt}function yx(){for(;Dt!==null;)oh(Dt)}function bx(){for(;Dt!==null&&!eo();)oh(Dt)}function oh(t){var n=lh(t.alternate,t,Un);t.memoizedProps=t.pendingProps,n===null?sh(t):Dt=n,Iu.current=null}function sh(t){var n=t;do{var s=n.alternate;if(t=n.return,(n.flags&32768)===0){if(s=dx(s,n,Un),s!==null){Dt=s;return}}else{if(s=px(s,n),s!==null){s.flags&=32767,Dt=s;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Kt=6,Dt=null;return}}if(n=n.sibling,n!==null){Dt=n;return}Dt=n=t}while(n!==null);Kt===0&&(Kt=5)}function Ss(t,n,s){var a=Ke,c=rr.transition;try{rr.transition=null,Ke=1,vx(t,n,s,a)}finally{rr.transition=c,Ke=a}return null}function vx(t,n,s,a){do ti();while(Uo!==null);if((nt&6)!==0)throw Error(i(327));s=t.finishedWork;var c=t.finishedLanes;if(s===null)return null;if(t.finishedWork=null,t.finishedLanes=0,s===t.current)throw Error(i(177));t.callbackNode=null,t.callbackPriority=0;var u=s.lanes|s.childLanes;if(Qn(t,u),t===on&&(Dt=on=null,ln=0),(s.subtreeFlags&2064)===0&&(s.flags&2064)===0||Sl||(Sl=!0,ch(tn,function(){return ti(),null})),u=(s.flags&15990)!==0,(s.subtreeFlags&15990)!==0||u){u=rr.transition,rr.transition=null;var f=Ke;Ke=1;var v=nt;nt|=4,Iu.current=null,hx(t,s),Yf(s,t),Dg(Dc),Dn=!!Fc,Dc=Fc=null,t.current=s,mx(s),un(),nt=v,Ke=f,rr.transition=u}else t.current=s;if(Sl&&(Sl=!1,Uo=t,jl=c),u=t.pendingLanes,u===0&&(Ho=null),mr(s.stateNode),Pn(t,dt()),n!==null)for(a=t.onRecoverableError,s=0;s<n.length;s++)c=n[s],a(c.value,{componentStack:c.stack,digest:c.digest});if(wl)throw wl=!1,t=Pu,Pu=null,t;return(jl&1)!==0&&t.tag!==0&&ti(),u=t.pendingLanes,(u&1)!==0?t===Mu?Ki++:(Ki=0,Mu=t):Ki=0,Oo(),null}function ti(){if(Uo!==null){var t=oo(jl),n=rr.transition,s=Ke;try{if(rr.transition=null,Ke=16>t?16:t,Uo===null)var a=!1;else{if(t=Uo,Uo=null,jl=0,(nt&6)!==0)throw Error(i(331));var c=nt;for(nt|=4,_e=t.current;_e!==null;){var u=_e,f=u.child;if((_e.flags&16)!==0){var v=u.deletions;if(v!==null){for(var N=0;N<v.length;N++){var L=v[N];for(_e=L;_e!==null;){var ee=_e;switch(ee.tag){case 0:case 11:case 15:Vi(8,ee,u)}var te=ee.child;if(te!==null)te.return=ee,_e=te;else for(;_e!==null;){ee=_e;var Z=ee.sibling,ve=ee.return;if(Wf(ee),ee===L){_e=null;break}if(Z!==null){Z.return=ve,_e=Z;break}_e=ve}}}var Ee=u.alternate;if(Ee!==null){var Ce=Ee.child;if(Ce!==null){Ee.child=null;do{var At=Ce.sibling;Ce.sibling=null,Ce=At}while(Ce!==null)}}_e=u}}if((u.subtreeFlags&2064)!==0&&f!==null)f.return=u,_e=f;else e:for(;_e!==null;){if(u=_e,(u.flags&2048)!==0)switch(u.tag){case 0:case 11:case 15:Vi(9,u,u.return)}var R=u.sibling;if(R!==null){R.return=u.return,_e=R;break e}_e=u.return}}var _=t.current;for(_e=_;_e!==null;){f=_e;var P=f.child;if((f.subtreeFlags&2064)!==0&&P!==null)P.return=f,_e=P;else e:for(f=_;_e!==null;){if(v=_e,(v.flags&2048)!==0)try{switch(v.tag){case 0:case 11:case 15:yl(9,v)}}catch($e){$t(v,v.return,$e)}if(v===f){_e=null;break e}var le=v.sibling;if(le!==null){le.return=v.return,_e=le;break e}_e=v.return}}if(nt=c,Oo(),Lt&&typeof Lt.onPostCommitFiberRoot=="function")try{Lt.onPostCommitFiberRoot(Kn,t)}catch{}a=!0}return a}finally{Ke=s,rr.transition=n}}return!1}function ih(t,n,s){n=Xs(s,n),n=Nf(t,n,1),t=Do(t,n,1),n=Sn(),t!==null&&(xr(t,1,n),Pn(t,n))}function $t(t,n,s){if(t.tag===3)ih(t,t,s);else for(;n!==null;){if(n.tag===3){ih(n,t,s);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Ho===null||!Ho.has(a))){t=Xs(s,t),t=kf(n,t,1),n=Do(n,t,1),t=Sn(),n!==null&&(xr(n,1,t),Pn(n,t));break}}n=n.return}}function wx(t,n,s){var a=t.pingCache;a!==null&&a.delete(n),n=Sn(),t.pingedLanes|=t.suspendedLanes&s,on===t&&(ln&s)===s&&(Kt===4||Kt===3&&(ln&130023424)===ln&&500>dt()-Tu?ws(t,0):Au|=s),Pn(t,n)}function ah(t,n){n===0&&((t.mode&1)===0?n=1:(n=Yn,Yn<<=1,(Yn&130023424)===0&&(Yn=4194304)));var s=Sn();t=po(t,n),t!==null&&(xr(t,n,s),Pn(t,s))}function Sx(t){var n=t.memoizedState,s=0;n!==null&&(s=n.retryLane),ah(t,s)}function jx(t,n){var s=0;switch(t.tag){case 13:var a=t.stateNode,c=t.memoizedState;c!==null&&(s=c.retryLane);break;case 19:a=t.stateNode;break;default:throw Error(i(314))}a!==null&&a.delete(n),ah(t,s)}var lh;lh=function(t,n,s){if(t!==null)if(t.memoizedProps!==n.pendingProps||Rn.current)An=!0;else{if((t.lanes&s)===0&&(n.flags&128)===0)return An=!1,ux(t,n,s);An=(t.flags&131072)!==0}else An=!1,bt&&(n.flags&1048576)!==0&&Dp(n,tl,n.index);switch(n.lanes=0,n.tag){case 2:var a=n.type;gl(t,n),t=n.pendingProps;var c=Us(n,mn.current);Ys(n,s),c=uu(null,n,a,t,c,s);var u=du();return n.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,In(a)?(u=!0,Ja(n)):u=!1,n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,ru(n),c.updater=hl,n.stateNode=c,c._reactInternals=n,xu(n,a,t,s),n=wu(null,n,a,!0,u,s)):(n.tag=0,bt&&u&&qc(n),wn(null,n,c,s),n=n.child),n;case 16:a=n.elementType;e:{switch(gl(t,n),t=n.pendingProps,c=a._init,a=c(a._payload),n.type=a,c=n.tag=kx(a),t=jr(a,t),c){case 0:n=vu(null,n,a,t,s);break e;case 1:n=Pf(null,n,a,t,s);break e;case 11:n=$f(null,n,a,t,s);break e;case 14:n=Rf(null,n,a,jr(a.type,t),s);break e}throw Error(i(306,a,""))}return n;case 0:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:jr(a,c),vu(t,n,a,c,s);case 1:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:jr(a,c),Pf(t,n,a,c,s);case 3:e:{if(Mf(n),t===null)throw Error(i(387));a=n.pendingProps,u=n.memoizedState,c=u.element,Yp(t,n),al(n,a,null,s);var f=n.memoizedState;if(a=f.element,u.isDehydrated)if(u={element:a,isDehydrated:!1,cache:f.cache,pendingSuspenseBoundaries:f.pendingSuspenseBoundaries,transitions:f.transitions},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){c=Xs(Error(i(423)),n),n=zf(t,n,a,s,c);break e}else if(a!==c){c=Xs(Error(i(424)),n),n=zf(t,n,a,s,c);break e}else for(Hn=Mo(n.stateNode.containerInfo.firstChild),Bn=n,bt=!0,Sr=null,s=qp(n,null,a,s),n.child=s;s;)s.flags=s.flags&-3|4096,s=s.sibling;else{if(Gs(),a===c){n=ho(t,n,s);break e}wn(t,n,a,s)}n=n.child}return n;case 5:return Jp(n),t===null&&Qc(n),a=n.type,c=n.pendingProps,u=t!==null?t.memoizedProps:null,f=c.children,Bc(a,c)?f=null:u!==null&&Bc(a,u)&&(n.flags|=32),Tf(t,n),wn(t,n,f,s),n.child;case 6:return t===null&&Qc(n),null;case 13:return Lf(t,n,s);case 4:return ou(n,n.stateNode.containerInfo),a=n.pendingProps,t===null?n.child=qs(n,null,a,s):wn(t,n,a,s),n.child;case 11:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:jr(a,c),$f(t,n,a,c,s);case 7:return wn(t,n,n.pendingProps,s),n.child;case 8:return wn(t,n,n.pendingProps.children,s),n.child;case 12:return wn(t,n,n.pendingProps.children,s),n.child;case 10:e:{if(a=n.type._context,c=n.pendingProps,u=n.memoizedProps,f=c.value,mt(ol,a._currentValue),a._currentValue=f,u!==null)if(wr(u.value,f)){if(u.children===c.children&&!Rn.current){n=ho(t,n,s);break e}}else for(u=n.child,u!==null&&(u.return=n);u!==null;){var v=u.dependencies;if(v!==null){f=u.child;for(var N=v.firstContext;N!==null;){if(N.context===a){if(u.tag===1){N=fo(-1,s&-s),N.tag=2;var L=u.updateQueue;if(L!==null){L=L.shared;var ee=L.pending;ee===null?N.next=N:(N.next=ee.next,ee.next=N),L.pending=N}}u.lanes|=s,N=u.alternate,N!==null&&(N.lanes|=s),tu(u.return,s,n),v.lanes|=s;break}N=N.next}}else if(u.tag===10)f=u.type===n.type?null:u.child;else if(u.tag===18){if(f=u.return,f===null)throw Error(i(341));f.lanes|=s,v=f.alternate,v!==null&&(v.lanes|=s),tu(f,s,n),f=u.sibling}else f=u.child;if(f!==null)f.return=u;else for(f=u;f!==null;){if(f===n){f=null;break}if(u=f.sibling,u!==null){u.return=f.return,f=u;break}f=f.return}u=f}wn(t,n,c.children,s),n=n.child}return n;case 9:return c=n.type,a=n.pendingProps.children,Ys(n,s),c=tr(c),a=a(c),n.flags|=1,wn(t,n,a,s),n.child;case 14:return a=n.type,c=jr(a,n.pendingProps),c=jr(a.type,c),Rf(t,n,a,c,s);case 15:return If(t,n,n.type,n.pendingProps,s);case 17:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:jr(a,c),gl(t,n),n.tag=1,In(a)?(t=!0,Ja(n)):t=!1,Ys(n,s),Sf(n,a,c),xu(n,a,c,s),wu(null,n,a,!0,t,s);case 19:return Ff(t,n,s);case 22:return Af(t,n,s)}throw Error(i(156,n.tag))};function ch(t,n){return jo(t,n)}function Nx(t,n,s,a){this.tag=t,this.key=s,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function or(t,n,s,a){return new Nx(t,n,s,a)}function Bu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function kx(t){if(typeof t=="function")return Bu(t)?1:0;if(t!=null){if(t=t.$$typeof,t===je)return 11;if(t===ze)return 14}return 2}function Go(t,n){var s=t.alternate;return s===null?(s=or(t.tag,n,t.key,t.mode),s.elementType=t.elementType,s.type=t.type,s.stateNode=t.stateNode,s.alternate=t,t.alternate=s):(s.pendingProps=n,s.type=t.type,s.flags=0,s.subtreeFlags=0,s.deletions=null),s.flags=t.flags&14680064,s.childLanes=t.childLanes,s.lanes=t.lanes,s.child=t.child,s.memoizedProps=t.memoizedProps,s.memoizedState=t.memoizedState,s.updateQueue=t.updateQueue,n=t.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},s.sibling=t.sibling,s.index=t.index,s.ref=t.ref,s}function El(t,n,s,a,c,u){var f=2;if(a=t,typeof t=="function")Bu(t)&&(f=1);else if(typeof t=="string")f=5;else e:switch(t){case ie:return js(s.children,c,u,n);case Se:f=8,c|=8;break;case b:return t=or(12,s,n,c|2),t.elementType=b,t.lanes=u,t;case D:return t=or(13,s,n,c),t.elementType=D,t.lanes=u,t;case ae:return t=or(19,s,n,c),t.elementType=ae,t.lanes=u,t;case be:return Cl(s,c,u,n);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Be:f=10;break e;case ge:f=9;break e;case je:f=11;break e;case ze:f=14;break e;case Re:f=16,a=null;break e}throw Error(i(130,t==null?t:typeof t,""))}return n=or(f,s,n,c),n.elementType=t,n.type=a,n.lanes=u,n}function js(t,n,s,a){return t=or(7,t,a,n),t.lanes=s,t}function Cl(t,n,s,a){return t=or(22,t,a,n),t.elementType=be,t.lanes=s,t.stateNode={isHidden:!1},t}function Hu(t,n,s){return t=or(6,t,null,n),t.lanes=s,t}function Uu(t,n,s){return n=or(4,t.children!==null?t.children:[],t.key,n),n.lanes=s,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}function _x(t,n,s,a,c){this.tag=n,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Eo(0),this.expirationTimes=Eo(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Eo(0),this.identifierPrefix=a,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function Wu(t,n,s,a,c,u,f,v,N){return t=new _x(t,n,s,v,N),n===1?(n=1,u===!0&&(n|=8)):n=0,u=or(3,null,null,n),t.current=u,u.stateNode=t,u.memoizedState={element:a,isDehydrated:s,cache:null,transitions:null,pendingSuspenseBoundaries:null},ru(u),t}function Ex(t,n,s){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:he,key:a==null?null:""+a,children:t,containerInfo:n,implementation:s}}function uh(t){if(!t)return Lo;t=t._reactInternals;e:{if(lt(t)!==t||t.tag!==1)throw Error(i(170));var n=t;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(In(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(i(171))}if(t.tag===1){var s=t.type;if(In(s))return Lp(t,s,n)}return n}function dh(t,n,s,a,c,u,f,v,N){return t=Wu(s,a,!0,t,c,u,f,v,N),t.context=uh(null),s=t.current,a=Sn(),c=Wo(s),u=fo(a,c),u.callback=n??null,Do(s,u,c),t.current.lanes=c,xr(t,c,a),Pn(t,a),t}function $l(t,n,s,a){var c=n.current,u=Sn(),f=Wo(c);return s=uh(s),n.context===null?n.context=s:n.pendingContext=s,n=fo(u,f),n.payload={element:t},a=a===void 0?null:a,a!==null&&(n.callback=a),t=Do(c,n,f),t!==null&&(_r(t,c,f,u),il(t,c,f)),f}function Rl(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function ph(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var s=t.retryLane;t.retryLane=s!==0&&s<n?s:n}}function Vu(t,n){ph(t,n),(t=t.alternate)&&ph(t,n)}function Cx(){return null}var fh=typeof reportError=="function"?reportError:function(t){console.error(t)};function Gu(t){this._internalRoot=t}Il.prototype.render=Gu.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(i(409));$l(t,n,null,null)},Il.prototype.unmount=Gu.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;vs(function(){$l(null,t,null,null)}),n[ao]=null}};function Il(t){this._internalRoot=t}Il.prototype.unstable_scheduleHydration=function(t){if(t){var n=os();t={blockedOn:null,target:t,priority:n};for(var s=0;s<De.length&&n!==0&&n<De[s].priority;s++);De.splice(s,0,t),s===0&&Ve(t)}};function qu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Al(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function hh(){}function $x(t,n,s,a,c){if(c){if(typeof a=="function"){var u=a;a=function(){var L=Rl(f);u.call(L)}}var f=dh(n,a,t,0,null,!1,!1,"",hh);return t._reactRootContainer=f,t[ao]=f.current,Ai(t.nodeType===8?t.parentNode:t),vs(),f}for(;c=t.lastChild;)t.removeChild(c);if(typeof a=="function"){var v=a;a=function(){var L=Rl(N);v.call(L)}}var N=Wu(t,0,!1,null,null,!1,!1,"",hh);return t._reactRootContainer=N,t[ao]=N.current,Ai(t.nodeType===8?t.parentNode:t),vs(function(){$l(n,N,s,a)}),N}function Tl(t,n,s,a,c){var u=s._reactRootContainer;if(u){var f=u;if(typeof c=="function"){var v=c;c=function(){var N=Rl(f);v.call(N)}}$l(n,f,t,c)}else f=$x(s,n,t,c,a);return Rl(f)}st=function(t){switch(t.tag){case 3:var n=t.stateNode;if(n.current.memoizedState.isDehydrated){var s=On(n.pendingLanes);s!==0&&(ro(n,s|1),Pn(n,dt()),(nt&6)===0&&(ei=dt()+500,Oo()))}break;case 13:vs(function(){var a=po(t,1);if(a!==null){var c=Sn();_r(a,t,1,c)}}),Vu(t,1)}},Fr=function(t){if(t.tag===13){var n=po(t,134217728);if(n!==null){var s=Sn();_r(n,t,134217728,s)}Vu(t,134217728)}},Gt=function(t){if(t.tag===13){var n=Wo(t),s=po(t,n);if(s!==null){var a=Sn();_r(s,t,n,a)}Vu(t,n)}},os=function(){return Ke},Te=function(t,n){var s=Ke;try{return Ke=t,n()}finally{Ke=s}},Y=function(t,n,s){switch(n){case"input":if(Qe(t,s),n=s.name,s.type==="radio"&&n!=null){for(s=t;s.parentNode;)s=s.parentNode;for(s=s.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<s.length;n++){var a=s[n];if(a!==t&&a.form===t.form){var c=Qa(a);if(!c)throw Error(i(90));Ze(a),Qe(a,c)}}}break;case"textarea":_n(t,s);break;case"select":n=s.value,n!=null&&Wt(t,!!s.multiple,n,!1)}},Vn=Ou,ur=vs;var Rx={usingClientEntryPoint:!1,Events:[Mi,Bs,Qa,en,Pr,Ou]},Yi={findFiberByHostInstance:ps,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Ix={bundleType:Yi.bundleType,version:Yi.version,rendererPackageName:Yi.rendererPackageName,rendererConfig:Yi.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:pe.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=hr(t),t===null?null:t.stateNode},findFiberByHostInstance:Yi.findFiberByHostInstance||Cx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Pl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Pl.isDisabled&&Pl.supportsFiber)try{Kn=Pl.inject(Ix),Lt=Pl}catch{}}return Mn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Rx,Mn.createPortal=function(t,n){var s=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!qu(n))throw Error(i(200));return Ex(t,n,null,s)},Mn.createRoot=function(t,n){if(!qu(t))throw Error(i(299));var s=!1,a="",c=fh;return n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(c=n.onRecoverableError)),n=Wu(t,1,!1,null,null,s,!1,a,c),t[ao]=n.current,Ai(t.nodeType===8?t.parentNode:t),new Gu(n)},Mn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(i(188)):(t=Object.keys(t).join(","),Error(i(268,t)));return t=hr(n),t=t===null?null:t.stateNode,t},Mn.flushSync=function(t){return vs(t)},Mn.hydrate=function(t,n,s){if(!Al(n))throw Error(i(200));return Tl(null,t,n,!0,s)},Mn.hydrateRoot=function(t,n,s){if(!qu(t))throw Error(i(405));var a=s!=null&&s.hydratedSources||null,c=!1,u="",f=fh;if(s!=null&&(s.unstable_strictMode===!0&&(c=!0),s.identifierPrefix!==void 0&&(u=s.identifierPrefix),s.onRecoverableError!==void 0&&(f=s.onRecoverableError)),n=dh(n,null,t,1,s??null,c,!1,u,f),t[ao]=n.current,Ai(t),a)for(t=0;t<a.length;t++)s=a[t],c=s._getVersion,c=c(s._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[s,c]:n.mutableSourceEagerHydrationData.push(s,c);return new Il(n)},Mn.render=function(t,n,s){if(!Al(n))throw Error(i(200));return Tl(null,t,n,!1,s)},Mn.unmountComponentAtNode=function(t){if(!Al(t))throw Error(i(40));return t._reactRootContainer?(vs(function(){Tl(null,null,t,!1,function(){t._reactRootContainer=null,t[ao]=null})}),!0):!1},Mn.unstable_batchedUpdates=Ou,Mn.unstable_renderSubtreeIntoContainer=function(t,n,s,a){if(!Al(s))throw Error(i(200));if(t==null||t._reactInternals===void 0)throw Error(i(38));return Tl(t,n,s,!1,a)},Mn.version="18.3.1-next-f1338f8080-20240426",Mn}var jh;function Hx(){if(jh)return Qu.exports;jh=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(o){console.error(o)}}return e(),Qu.exports=Bx(),Qu.exports}var Nh;function Ux(){if(Nh)return Ml;Nh=1;var e=Hx();return Ml.createRoot=e.createRoot,Ml.hydrateRoot=e.hydrateRoot,Ml}var Wx=Ux();const Vx="modulepreload",Gx=function(e){return"/"+e},kh={},Is=function(o,i,l){let d=Promise.resolve();if(i&&i.length>0){let m=function(H){return Promise.all(H.map(C=>Promise.resolve(C).then(A=>({status:"fulfilled",value:A}),A=>({status:"rejected",reason:A}))))};document.getElementsByTagName("link");const g=document.querySelector("meta[property=csp-nonce]"),x=(g==null?void 0:g.nonce)||(g==null?void 0:g.getAttribute("nonce"));d=m(i.map(H=>{if(H=Gx(H),H in kh)return;kh[H]=!0;const C=H.endsWith(".css"),A=C?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${H}"]${A}`))return;const O=document.createElement("link");if(O.rel=C?"stylesheet":Vx,C||(O.as="script"),O.crossOrigin="",O.href=H,x&&O.setAttribute("nonce",x),document.head.appendChild(O),C)return new Promise((J,oe)=>{O.addEventListener("load",J),O.addEventListener("error",()=>oe(new Error(`Unable to preload CSS for ${H}`)))})}))}function p(m){const g=new Event("vite:preloadError",{cancelable:!0});if(g.payload=m,window.dispatchEvent(g),!g.defaultPrevented)throw m}return d.then(m=>{for(const g of m||[])g.status==="rejected"&&p(g.reason);return o().catch(p)})};var yt="-ms-",xa="-moz-",it="-webkit-",Lm="comm",gc="rule",Kd="decl",qx="@import",Kx="@namespace",Om="@keyframes",Yx="@layer",Fm=Math.abs,Yd=String.fromCharCode,Cd=Object.assign;function Qx(e,o){return Yt(e,0)^45?(((o<<2^Yt(e,0))<<2^Yt(e,1))<<2^Yt(e,2))<<2^Yt(e,3):0}function Dm(e){return e.trim()}function bo(e,o){return(e=o.exec(e))?e[0]:e}function Ge(e,o,i){return e.replace(o,i)}function ql(e,o,i){return e.indexOf(o,i)}function Yt(e,o){return e.charCodeAt(o)|0}function Rs(e,o,i){return e.slice(o,i)}function Cr(e){return e.length}function Bm(e){return e.length}function da(e,o){return o.push(e),e}function Xx(e,o){return e.map(o).join("")}function _h(e,o){return e.filter(function(i){return!bo(i,o)})}var xc=1,mi=1,Hm=0,ar=0,Bt=0,yi="";function yc(e,o,i,l,d,p,m,g){return{value:e,root:o,parent:i,type:l,props:d,children:p,line:xc,column:mi,length:m,return:"",siblings:g}}function Yo(e,o){return Cd(yc("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},o)}function ni(e){for(;e.root;)e=Yo(e.root,{children:[e]});da(e,e.siblings)}function Jx(){return Bt}function Zx(){return Bt=ar>0?Yt(yi,--ar):0,mi--,Bt===10&&(mi=1,xc--),Bt}function Ir(){return Bt=ar<Hm?Yt(yi,ar++):0,mi++,Bt===10&&(mi=1,xc++),Bt}function Qo(){return Yt(yi,ar)}function Kl(){return ar}function bc(e,o){return Rs(yi,e,o)}function va(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function e0(e){return xc=mi=1,Hm=Cr(yi=e),ar=0,[]}function t0(e){return yi="",e}function Zu(e){return Dm(bc(ar-1,$d(e===91?e+2:e===40?e+1:e)))}function n0(e){for(;(Bt=Qo())&&Bt<33;)Ir();return va(e)>2||va(Bt)>3?"":" "}function r0(e,o){for(;--o&&Ir()&&!(Bt<48||Bt>102||Bt>57&&Bt<65||Bt>70&&Bt<97););return bc(e,Kl()+(o<6&&Qo()==32&&Ir()==32))}function $d(e){for(;Ir();)switch(Bt){case e:return ar;case 34:case 39:e!==34&&e!==39&&$d(Bt);break;case 40:e===41&&$d(e);break;case 92:Ir();break}return ar}function o0(e,o){for(;Ir()&&e+Bt!==57;)if(e+Bt===84&&Qo()===47)break;return"/*"+bc(o,ar-1)+"*"+Yd(e===47?e:Ir())}function s0(e){for(;!va(Qo());)Ir();return bc(e,ar)}function i0(e){return t0(Yl("",null,null,null,[""],e=e0(e),0,[0],e))}function Yl(e,o,i,l,d,p,m,g,x){for(var H=0,C=0,A=m,O=0,J=0,oe=0,se=1,W=1,q=1,E=0,I="",pe=d,Q=p,he=l,ie=I;W;)switch(oe=E,E=Ir()){case 40:if(oe!=108&&Yt(ie,A-1)==58){ql(ie+=Ge(Zu(E),"&","&\f"),"&\f",Fm(H?g[H-1]:0))!=-1&&(q=-1);break}case 34:case 39:case 91:ie+=Zu(E);break;case 9:case 10:case 13:case 32:ie+=n0(oe);break;case 92:ie+=r0(Kl()-1,7);continue;case 47:switch(Qo()){case 42:case 47:da(a0(o0(Ir(),Kl()),o,i,x),x),(va(oe||1)==5||va(Qo()||1)==5)&&Cr(ie)&&Rs(ie,-1,void 0)!==" "&&(ie+=" ");break;default:ie+="/"}break;case 123*se:g[H++]=Cr(ie)*q;case 125*se:case 59:case 0:switch(E){case 0:case 125:W=0;case 59+C:q==-1&&(ie=Ge(ie,/\f/g,"")),J>0&&(Cr(ie)-A||se===0&&oe===47)&&da(J>32?Ch(ie+";",l,i,A-1,x):Ch(Ge(ie," ","")+";",l,i,A-2,x),x);break;case 59:ie+=";";default:if(da(he=Eh(ie,o,i,H,C,d,g,I,pe=[],Q=[],A,p),p),E===123)if(C===0)Yl(ie,o,he,he,pe,p,A,g,Q);else{switch(O){case 99:if(Yt(ie,3)===110)break;case 108:if(Yt(ie,2)===97)break;default:C=0;case 100:case 109:case 115:}C?Yl(e,he,he,l&&da(Eh(e,he,he,0,0,d,g,I,d,pe=[],A,Q),Q),d,Q,A,g,l?pe:Q):Yl(ie,he,he,he,[""],Q,0,g,Q)}}H=C=J=0,se=q=1,I=ie="",A=m;break;case 58:A=1+Cr(ie),J=oe;default:if(se<1){if(E==123)--se;else if(E==125&&se++==0&&Zx()==125)continue}switch(ie+=Yd(E),E*se){case 38:q=C>0?1:(ie+="\f",-1);break;case 44:g[H++]=(Cr(ie)-1)*q,q=1;break;case 64:Qo()===45&&(ie+=Zu(Ir())),O=Qo(),C=A=Cr(I=ie+=s0(Kl())),E++;break;case 45:oe===45&&Cr(ie)==2&&(se=0)}}return p}function Eh(e,o,i,l,d,p,m,g,x,H,C,A){for(var O=d-1,J=d===0?p:[""],oe=Bm(J),se=0,W=0,q=0;se<l;++se)for(var E=0,I=Rs(e,O+1,O=Fm(W=m[se])),pe=e;E<oe;++E)(pe=Dm(W>0?J[E]+" "+I:Ge(I,/&\f/g,J[E])))&&(x[q++]=pe);return yc(e,o,i,d===0?gc:g,x,H,C,A)}function a0(e,o,i,l){return yc(e,o,i,Lm,Yd(Jx()),Rs(e,2,-2),0,l)}function Ch(e,o,i,l,d){return yc(e,o,i,Kd,Rs(e,0,l),Rs(e,l+1,-1),l,d)}function Um(e,o,i){switch(Qx(e,o)){case 5103:return it+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return it+e+e;case 4855:return it+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return xa+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return it+e+xa+e+yt+e+e;case 5936:switch(Yt(e,o+11)){case 114:return it+e+yt+Ge(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return it+e+yt+Ge(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return it+e+yt+Ge(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return it+e+yt+e+e;case 6165:return it+e+yt+"flex-"+e+e;case 5187:return it+e+Ge(e,/(\w+).+(:[^]+)/,it+"box-$1$2"+yt+"flex-$1$2")+e;case 5443:return it+e+yt+"flex-item-"+Ge(e,/flex-|-self/g,"")+(bo(e,/flex-|baseline/)?"":yt+"grid-row-"+Ge(e,/flex-|-self/g,""))+e;case 4675:return it+e+yt+"flex-line-pack"+Ge(e,/align-content|flex-|-self/g,"")+e;case 5548:return it+e+yt+Ge(e,"shrink","negative")+e;case 5292:return it+e+yt+Ge(e,"basis","preferred-size")+e;case 6060:return it+"box-"+Ge(e,"-grow","")+it+e+yt+Ge(e,"grow","positive")+e;case 4554:return it+Ge(e,/([^-])(transform)/g,"$1"+it+"$2")+e;case 6187:return Ge(Ge(Ge(e,/(zoom-|grab)/,it+"$1"),/(image-set)/,it+"$1"),e,"")+e;case 5495:case 3959:return Ge(e,/(image-set\([^]*)/,it+"$1$`$1");case 4968:return Ge(Ge(e,/(.+:)(flex-)?(.*)/,it+"box-pack:$3"+yt+"flex-pack:$3"),/space-between/,"justify")+it+e+e;case 4200:if(!bo(e,/flex-|baseline/))return yt+"grid-column-align"+Rs(e,o)+e;break;case 2592:case 3360:return yt+Ge(e,"template-","")+e;case 4384:case 3616:return i&&i.some(function(l,d){return o=d,bo(l.props,/grid-\w+-end/)})?~ql(e+(i=i[o].value),"span",0)?e:yt+Ge(e,"-start","")+e+yt+"grid-row-span:"+(~ql(i,"span",0)?bo(i,/\d+/):+bo(i,/\d+/)-+bo(e,/\d+/))+";":yt+Ge(e,"-start","")+e;case 4896:case 4128:return i&&i.some(function(l){return bo(l.props,/grid-\w+-start/)})?e:yt+Ge(Ge(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return Ge(e,/(.+)-inline(.+)/,it+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Cr(e)-1-o>6)switch(Yt(e,o+1)){case 109:if(Yt(e,o+4)!==45)break;case 102:return Ge(e,/(.+:)(.+)-([^]+)/,"$1"+it+"$2-$3$1"+xa+(Yt(e,o+3)==108?"$3":"$2-$3"))+e;case 115:return~ql(e,"stretch",0)?Um(Ge(e,"stretch","fill-available"),o,i)+e:e}break;case 5152:case 5920:return Ge(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(l,d,p,m,g,x,H){return yt+d+":"+p+H+(m?yt+d+"-span:"+(g?x:+x-+p)+H:"")+e});case 4949:if(Yt(e,o+6)===121)return Ge(e,":",":"+it)+e;break;case 6444:switch(Yt(e,Yt(e,14)===45?18:11)){case 120:return Ge(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+it+(Yt(e,14)===45?"inline-":"")+"box$3$1"+it+"$2$3$1"+yt+"$2box$3")+e;case 100:return Ge(e,":",":"+yt)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Ge(e,"scroll-","scroll-snap-")+e}return e}function lc(e,o){for(var i="",l=0;l<e.length;l++)i+=o(e[l],l,e,o)||"";return i}function l0(e,o,i,l){switch(e.type){case Yx:if(e.children.length)break;case qx:case Kx:case Kd:return e.return=e.return||e.value;case Lm:return"";case Om:return e.return=e.value+"{"+lc(e.children,l)+"}";case gc:if(!Cr(e.value=e.props.join(",")))return""}return Cr(i=lc(e.children,l))?e.return=e.value+"{"+i+"}":""}function c0(e){var o=Bm(e);return function(i,l,d,p){for(var m="",g=0;g<o;g++)m+=e[g](i,l,d,p)||"";return m}}function u0(e){return function(o){o.root||(o=o.return)&&e(o)}}function d0(e,o,i,l){if(e.length>-1&&!e.return)switch(e.type){case Kd:e.return=Um(e.value,e.length,i);return;case Om:return lc([Yo(e,{value:Ge(e.value,"@","@"+it)})],l);case gc:if(e.length)return Xx(i=e.props,function(d){switch(bo(d,l=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":ni(Yo(e,{props:[Ge(d,/:(read-\w+)/,":"+xa+"$1")]})),ni(Yo(e,{props:[d]})),Cd(e,{props:_h(i,l)});break;case"::placeholder":ni(Yo(e,{props:[Ge(d,/:(plac\w+)/,":"+it+"input-$1")]})),ni(Yo(e,{props:[Ge(d,/:(plac\w+)/,":"+xa+"$1")]})),ni(Yo(e,{props:[Ge(d,/:(plac\w+)/,yt+"input-$1")]})),ni(Yo(e,{props:[d]})),Cd(e,{props:_h(i,l)});break}return""})}}var pi={};function wo(e,...o){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${o.length>0?` Args: ${o.join(", ")}`:""}`)}var ed,td;const gi=typeof process<"u"&&pi!==void 0&&(pi.REACT_APP_SC_ATTR||pi.SC_ATTR)||"data-styled",Wm="active",Vm="data-styled-version",vc="6.6.0",Qd=`/*!sc*/
`,ya=typeof window<"u"&&typeof document<"u";if(!Qt.createContext)throw wo(19);function $h(e){if(typeof process<"u"&&pi!==void 0){const o=pi[e];if(o!==void 0&&o!=="")return o!=="false"}}const p0=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(td=(ed=$h("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&ed!==void 0?ed:$h("SC_DISABLE_SPEEDY"))!==null&&td!==void 0?td:typeof process<"u"&&pi!==void 0&&!1),Gm="sc-keyframes-",f0={};let Ql=new Map,cc=new Map,Xl=1;const pa=e=>{if(Ql.has(e))return Ql.get(e);for(;cc.has(Xl);)Xl++;const o=Xl++;return Ql.set(e,o),cc.set(o,e),o},h0=e=>cc.get(e),m0=(e,o)=>{Xl=o+1,Ql.set(e,o),cc.set(o,e)},Xd=Object.freeze([]),xi=Object.freeze({});function qm(e,o,i=xi){return e.theme!==i.theme&&e.theme||o||i.theme}const g0=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,x0=/(^-|-$)/g;function Km(e){return e.replace(g0,"-").replace(x0,"")}const y0=/(a)(d)/gi,Rh=e=>String.fromCharCode(e+(e>25?39:97));function Jd(e){let o,i="";for(o=Math.abs(e);o>52;o=o/52|0)i=Rh(o%52)+i;return(Rh(o%52)+i).replace(y0,"$1-$2")}const Rd=5381,Cs=(e,o)=>{let i=o.length;for(;i;)e=33*e^o.charCodeAt(--i);return e},Ym=e=>Cs(Rd,e);function Zd(e){return Jd(Ym(e)>>>0)}function b0(e){return e.displayName||e.name||"Component"}function Id(e){return typeof e=="string"&&!0}function v0(e){return Id(e)?`styled.${e}`:`Styled(${b0(e)})`}const Qm=Symbol.for("react.memo"),w0=Symbol.for("react.forward_ref"),S0={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},j0={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},Xm={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},N0={[w0]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[Qm]:Xm};function Ih(e){return("type"in(o=e)&&o.type.$$typeof)===Qm?Xm:"$$typeof"in e?N0[e.$$typeof]:S0;var o}const k0=Object.defineProperty,_0=Object.getOwnPropertyNames,E0=Object.getOwnPropertySymbols,C0=Object.getOwnPropertyDescriptor,$0=Object.getPrototypeOf,R0=Object.prototype;function Jm(e,o,i){if(typeof o!="string"){const l=$0(o);l&&l!==R0&&Jm(e,l,i);const d=_0(o).concat(E0(o)),p=Ih(e),m=Ih(o);for(let g=0;g<d.length;++g){const x=d[g];if(!(x in j0||i&&i[x]||m&&x in m||p&&x in p)){const H=C0(o,x);try{k0(e,x,H)}catch{}}}}return e}function bi(e){return typeof e=="function"}const I0=Symbol.for("react.forward_ref");function ep(e){return e!=null&&(typeof e=="object"||typeof e=="function")&&e.$$typeof===I0&&"styledComponentId"in e}function fa(e,o){return e&&o?e+" "+o:e||o||""}function uc(e,o){return e.join("")}function wa(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function Ad(e,o,i=!1){if(!i&&!wa(e)&&!Array.isArray(e))return o;if(Array.isArray(o))for(let l=0;l<o.length;l++)e[l]=Ad(e[l],o[l]);else if(wa(o))for(const l in o)e[l]=Ad(e[l],o[l]);return e}function tp(e,o){Object.defineProperty(e,"toString",{value:o})}const A0=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let o=this._cIndex;if(e>this._cGroup)for(let i=this._cGroup;i<e;i++)o+=this.groupSizes[i];else for(let i=this._cGroup-1;i>=e;i--)o-=this.groupSizes[i];return this._cGroup=e,this._cIndex=o,o}insertRules(e,o){if(e>=this.groupSizes.length){const d=this.groupSizes,p=d.length;let m=p;for(;e>=m;)if(m<<=1,m<0)throw wo(16,`${e}`);this.groupSizes=new Uint32Array(m),this.groupSizes.set(d),this.length=m;for(let g=p;g<m;g++)this.groupSizes[g]=0}let i=this.indexOfGroup(e+1),l=0;for(let d=0,p=o.length;d<p;d++)this.tag.insertRule(i,o[d])&&(this.groupSizes[e]++,i++,l++);l>0&&this._cGroup>e&&(this._cIndex+=l)}clearGroup(e){if(e<this.length){const o=this.groupSizes[e],i=this.indexOfGroup(e),l=i+o;this.groupSizes[e]=0;for(let d=i;d<l;d++)this.tag.deleteRule(i);o>0&&this._cGroup>e&&(this._cIndex-=o)}}getGroup(e){let o="";if(e>=this.length||this.groupSizes[e]===0)return o;const i=this.groupSizes[e],l=this.indexOfGroup(e),d=l+i;for(let p=l;p<d;p++)o+=this.tag.getRule(p)+Qd;return o}},T0=`style[${gi}][${Vm}="${vc}"]`,P0=new RegExp(`^${gi}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),Ah=e=>typeof ShadowRoot<"u"&&e instanceof ShadowRoot||"host"in e&&e.nodeType===11,Td=e=>{if(!e)return document;if(Ah(e))return e;if("getRootNode"in e){const o=e.getRootNode();if(Ah(o))return o}return document},M0=(e,o,i)=>{const l=i.split(",");let d;for(let p=0,m=l.length;p<m;p++)(d=l[p])&&e.registerName(o,d)},z0=(e,o)=>{var i;const l=((i=o.textContent)!==null&&i!==void 0?i:"").split(Qd),d=[];for(let p=0,m=l.length;p<m;p++){const g=l[p].trim();if(!g)continue;const x=g.match(P0);if(x){const H=0|parseInt(x[1],10),C=x[2];H!==0&&(m0(C,H),M0(e,C,x[3]),e.getTag().insertRules(H,d)),d.length=0}else d.push(g)}},nd=e=>{const i=Td(e.options.target).querySelectorAll(T0);for(let l=0,d=i.length;l<d;l++){const p=i[l];p&&p.getAttribute(gi)!==Wm&&(z0(e,p),p.parentNode&&p.parentNode.removeChild(p))}};let Xi=!1;function L0(){if(Xi!==!1)return Xi;if(typeof document<"u"){const e=document.head.querySelector('meta[property="csp-nonce"]');if(e)return Xi=e.nonce||e.getAttribute("content")||void 0;const o=document.head.querySelector('meta[name="sc-nonce"]');if(o)return Xi=o.getAttribute("content")||void 0}return Xi=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const Zm=(e,o)=>{if(typeof document>"u")throw wo(20);const i=document.head,l=e||i,d=document.createElement("style"),p=(x=>{const H=Array.from(x.querySelectorAll(`style[${gi}]`));return H[H.length-1]})(l),m=p!==void 0?p.nextSibling:null;d.setAttribute(gi,Wm),d.setAttribute(Vm,vc);const g=o||L0();return g&&d.setAttribute("nonce",g),l.insertBefore(d,m),d},O0=class{constructor(e,o){this.element=Zm(e,o),this.element.appendChild(document.createTextNode("")),this.sheet=(i=>{var l;if(i.sheet)return i.sheet;const d=(l=i.getRootNode().styleSheets)!==null&&l!==void 0?l:document.styleSheets;for(let p=0,m=d.length;p<m;p++){const g=d[p];if(g.ownerNode===i)return g}throw wo(17)})(this.element),this.length=0}insertRule(e,o){try{return this.sheet.insertRule(o,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){const o=this.sheet.cssRules[e];return o&&o.cssText?o.cssText:""}},F0=class{constructor(e,o){this.element=Zm(e,o),this.nodes=this.element.childNodes,this.length=0}insertRule(e,o){if(e<=this.length&&e>=0){const i=document.createTextNode(o);return this.element.insertBefore(i,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:""}};let Th=ya;const D0={isServer:!ya,useCSSOMInjection:!p0};class ja{static registerId(o){return pa(o)}constructor(o=xi,i={},l){this.options=Object.assign(Object.assign({},D0),o),this.gs=i,this.keyframeIds=new Set,this.names=new Map(l),this.server=!!o.isServer,!this.server&&ya&&Th&&(Th=!1,nd(this)),tp(this,()=>(d=>{const p=d.getTag(),{length:m}=p;let g="";for(let x=0;x<m;x++){const H=h0(x);if(H===void 0)continue;const C=d.names.get(H);if(C===void 0||!C.size)continue;const A=p.getGroup(x);if(A.length===0)continue;const O=gi+".g"+x+'[id="'+H+'"]';let J="";for(const oe of C)oe.length>0&&(J+=oe+",");g+=A+O+'{content:"'+J+'"}'+Qd}return g})(this))}rehydrate(){!this.server&&ya&&nd(this)}reconstructWithOptions(o,i=!0){const l=new ja(Object.assign(Object.assign({},this.options),o),this.gs,i&&this.names||void 0);return l.keyframeIds=new Set(this.keyframeIds),!this.server&&ya&&o.target!==this.options.target&&Td(this.options.target)!==Td(o.target)&&nd(l),l}allocateGSInstance(o){return this.gs[o]=(this.gs[o]||0)+1}getTag(){return this.tag||(this.tag=(o=(({useCSSOMInjection:i,target:l,nonce:d})=>i?new O0(l,d):new F0(l,d))(this.options),new A0(o)));var o}hasNameForId(o,i){var l,d;return(d=(l=this.names.get(o))===null||l===void 0?void 0:l.has(i))!==null&&d!==void 0&&d}registerName(o,i){pa(o),o.startsWith(Gm)&&this.keyframeIds.add(o);const l=this.names.get(o);l?l.add(i):this.names.set(o,new Set([i]))}insertRules(o,i,l){this.registerName(o,i),this.getTag().insertRules(pa(o),l)}clearNames(o){this.names.has(o)&&this.names.get(o).clear()}clearRules(o){this.getTag().clearGroup(pa(o)),this.clearNames(o)}clearTag(){this.tag=void 0}}const eg=new WeakSet,B0={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function H0(e,o){return o==null||typeof o=="boolean"||o===""?"":typeof o!="number"||o===0||e in B0||e.startsWith("--")?String(o).trim():o+"px"}const Es=47;function Ph(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let o="";for(let i=0;i<e.length;i++){const l=e.charCodeAt(i);o+=l>=65&&l<=90?"-"+String.fromCharCode(l+32):e[i]}return o.startsWith("ms-")?"-"+o:o}const tg=Symbol.for("sc-keyframes");function U0(e){return typeof e=="object"&&e!==null&&tg in e}function ng(e){return bi(e)&&!(e.prototype&&e.prototype.isReactComponent)}const rg=e=>e==null||e===!1||e==="",W0=Symbol.for("react.client.reference");function Mh(e){return e.$$typeof===W0}function og(e,o){for(const i in e){const l=e[i];e.hasOwnProperty(i)&&!rg(l)&&(Array.isArray(l)&&eg.has(l)||bi(l)?o.push(Ph(i)+":",l,";"):wa(l)?(o.push(i+" {"),og(l,o),o.push("}")):o.push(Ph(i)+": "+H0(i,l)+";"))}}function Xo(e,o,i,l,d=[]){if(rg(e))return d;const p=typeof e;if(p==="string")return d.push(e),d;if(p==="function"){if(Mh(e))return d;if(ng(e)&&o){const m=e(o);return Xo(m,o,i,l,d)}return d.push(e),d}if(Array.isArray(e)){for(let m=0;m<e.length;m++)Xo(e[m],o,i,l,d);return d}return ep(e)?(d.push(`.${e.styledComponentId}`),d):U0(e)?(i?(e.inject(i,l),d.push(e.getName(l))):d.push(e),d):Mh(e)?d:wa(e)?e.toString!==Object.prototype.toString?(d.push(e.toString()),d):(og(e,d),d):(d.push(e.toString()),d)}const V0=Ym(vc);class G0{constructor(o,i,l){this.rules=o,this.componentId=i,this.baseHash=Cs(V0,i),this.baseStyle=l,ja.registerId(i)}generateAndInjectStyles(o,i,l){let d=this.baseStyle?this.baseStyle.generateAndInjectStyles(o,i,l):"";{let p="";for(let m=0;m<this.rules.length;m++){const g=this.rules[m];if(typeof g=="string")p+=g;else if(g)if(ng(g)){const x=g(o);typeof x=="string"?p+=x:x!=null&&x!==!1&&(p+=uc(Xo(x,o,i,l)))}else p+=uc(Xo(g,o,i,l))}if(p){this.dynamicNameCache||(this.dynamicNameCache=new Map);const m=l.hash?l.hash+p:p;let g=this.dynamicNameCache.get(m);if(!g){if(g=Jd(Cs(Cs(this.baseHash,l.hash),p)>>>0),this.dynamicNameCache.size>=200){const x=this.dynamicNameCache.keys().next().value;x!==void 0&&this.dynamicNameCache.delete(x)}this.dynamicNameCache.set(m,g)}if(!i.hasNameForId(this.componentId,g)){const x=l(p,"."+g,void 0,this.componentId);i.insertRules(this.componentId,g,x)}d=fa(d,g)}}return d}}const q0=/&/g;function sg(e,o){let i=0;for(;--o>=0&&e.charCodeAt(o)===92;)i++;return!(1&~i)}function rd(e){const o=e.length;let i="",l=0,d=0,p=0,m=!1,g=!1;for(let x=0;x<o;x++){const H=e.charCodeAt(x);if(p!==0||m||H!==Es||e.charCodeAt(x+1)!==42)if(m)H===42&&e.charCodeAt(x+1)===Es&&(m=!1,x++);else if(H!==34&&H!==39||sg(e,x)){if(p===0)if(H===123)d++;else if(H===125){if(d--,d<0){g=!0;let C=x+1;for(;C<o;){const A=e.charCodeAt(C);if(A===59||A===10)break;C++}C<o&&e.charCodeAt(C)===59&&C++,d=0,x=C-1,l=C;continue}d===0&&(i+=e.substring(l,x+1),l=x+1)}else H===59&&d===0&&(i+=e.substring(l,x+1),l=x+1)}else p===0?p=H:p===H&&(p=0);else m=!0,x++}return g||d!==0||p!==0?(l<o&&d===0&&p===0&&(i+=e.substring(l)),i):e}function ig(e,o){const i=o+" ",l=","+i;for(let d=0;d<e.length;d++){const p=e[d];if(p.type==="rule"){p.value=(i+p.value).replaceAll(",",l);const m=p.props,g=[];for(let x=0;x<m.length;x++)g[x]=i+m[x];p.props=g}Array.isArray(p.children)&&p.type!=="@keyframes"&&ig(p.children,o)}return e}function K0({options:e=xi,plugins:o=Xd}=xi){let i,l,d;const p=(O,J,oe)=>oe.startsWith(l)&&oe.endsWith(l)&&oe.replaceAll(l,"").length>0?`.${i}`:O,m=o.slice();m.push(O=>{O.type===gc&&O.value.includes("&")&&(d||(d=new RegExp(`\\${l}\\b`,"g")),O.props[0]=O.props[0].replace(q0,l).replace(d,p))}),e.prefix&&m.push(d0),m.push(l0);let g=[];const x=c0(m.concat(u0(O=>g.push(O)))),H=(O,J="",oe="",se="&")=>{i=se,l=J,d=void 0;const W=(function(E){const I=E.indexOf("//")!==-1,pe=E.indexOf("}")!==-1;if(!I&&!pe)return E;if(!I)return rd(E);const Q=E.length;let he="",ie=0,Se=0,b=0,Be=0,ge=0,je=!1;for(;Se<Q;){const D=E.charCodeAt(Se);if(D!==34&&D!==39||sg(E,Se))if(b===0)if(D===Es&&Se+1<Q&&E.charCodeAt(Se+1)===42){for(Se+=2;Se+1<Q&&(E.charCodeAt(Se)!==42||E.charCodeAt(Se+1)!==Es);)Se++;Se+=2}else if(D!==40)if(D!==41)if(Be>0)Se++;else if(D===42&&Se+1<Q&&E.charCodeAt(Se+1)===Es)he+=E.substring(ie,Se),Se+=2,ie=Se,je=!0;else if(D===Es&&Se+1<Q&&E.charCodeAt(Se+1)===Es){for(he+=E.substring(ie,Se);Se<Q&&E.charCodeAt(Se)!==10;)Se++;ie=Se,je=!0}else D===123?ge++:D===125&&ge--,Se++;else Be>0&&Be--,Se++;else Be++,Se++;else Se++;else b===0?b=D:b===D&&(b=0),Se++}return je?(ie<Q&&(he+=E.substring(ie)),ge===0?he:rd(he)):ge===0?E:rd(E)})(O);let q=i0(oe||J?oe+" "+J+" { "+W+" }":W);return e.namespace&&(q=ig(q,e.namespace)),g=[],lc(q,x),g},C=e;let A=Rd;for(let O=0;O<o.length;O++)o[O].name||wo(15),A=Cs(A,o[O].name);return C!=null&&C.namespace&&(A=Cs(A,C.namespace)),C!=null&&C.prefix&&(A=Cs(A,"p")),H.hash=A!==Rd?A.toString():"",H}const Y0=new ja,Pd=K0(),ag=Qt.createContext({shouldForwardProp:void 0,styleSheet:Y0,stylis:Pd,stylisPlugins:void 0});ag.Consumer;function lg(){return Qt.useContext(ag)}const Sa=Qt.createContext(void 0);Sa.Consumer;function Jl(e){const o=Qt.useContext(Sa),i=Qt.useMemo(()=>(function(l,d){if(!l)throw wo(14);if(bi(l))return l(d);if(Array.isArray(l)||typeof l!="object")throw wo(8);return d?Object.assign(Object.assign({},d),l):l})(e.theme,o),[e.theme,o]);return e.children?Qt.createElement(Sa.Provider,{value:i},e.children):null}const od={};function Q0(e,o){const i=typeof e!="string"?"sc":Km(e);od[i]=(od[i]||0)+1;const l=i+"-"+Zd(vc+i+od[i]);return o?o+"-"+l:l}function X0(e,o,i){const l=ep(e),d=e,p=!Id(e),{attrs:m=Xd,componentId:g=Q0(o.displayName,o.parentComponentId),displayName:x=v0(e)}=o,H=o.displayName&&o.componentId?Km(o.displayName)+"-"+o.componentId:o.componentId||g,C=l&&d.attrs?d.attrs.concat(m).filter(Boolean):m;let{shouldForwardProp:A}=o;if(l&&d.shouldForwardProp){const se=d.shouldForwardProp;if(o.shouldForwardProp){const W=o.shouldForwardProp;A=(q,E)=>se(q,E)&&W(q,E)}else A=se}const O=new G0(i,H,l?d.componentStyle:void 0);function J(se,W){return(function(q,E,I){const{attrs:pe,componentStyle:Q,defaultProps:he,foldedComponentIds:ie,styledComponentId:Se,target:b}=q,Be=Qt.useContext(Sa),ge=lg(),je=q.shouldForwardProp||ge.shouldForwardProp,D=qm(E,Be,he)||xi,[ae,ze]=(function(S,B,Ne){const me=Object.assign(Object.assign({},B),{className:void 0,theme:Ne});let Me=null;const xe=S.length>1;for(let K=0;K<S.length;K++){const ce=S[K],Pe=bi(ce)?ce(xe?Object.assign({},me):me):ce;for(const F in Pe)F==="className"?me.className=fa(me.className,Pe[F]):F==="style"?me.style=Object.assign(Object.assign({},me.style),Pe[F]):Pe[F]===void 0?F in me&&(me[F]!==void 0&&(Me||(Me=[])).push(F),me[F]=void 0):me[F]=Pe[F]}return"className"in B&&typeof B.className=="string"&&(me.className=fa(me.className,B.className)),[me,Me]})(pe,E,D),Re=Q.generateAndInjectStyles(ae,ge.styleSheet,ge.stylis),be=ae.as||b,T=Id(be),V=(function(S,B,Ne,me,Me,xe){const K={};for(const ce in S)ce[0]==="$"||ce==="as"||ce==="theme"&&S.theme===Ne||(ce==="forwardedAs"?S.forwardedAs!==void 0&&(K.as=S.forwardedAs):S[ce]===void 0?ce==="className"||Me||xe!==null&&xe.indexOf(ce)!==-1||me&&!me(ce,B)||(K[ce]=void 0):me&&!me(ce,B)||(K[ce]=S[ce]));return K})(ae,be,D,je,T,ze);let X=fa(ie,Se);return Re&&(X+=" "+Re),ae.className&&(X+=" "+ae.className),V[T&&be.includes("-")?"class":"className"]=X,I&&(V.ref=I),w.createElement(be,V)})(oe,se,W)}J.displayName=x;let oe=Qt.forwardRef(J);return oe.attrs=C,oe.componentStyle=O,oe.displayName=x,oe.shouldForwardProp=A,oe.foldedComponentIds=l?fa(d.foldedComponentIds,d.styledComponentId):"",oe.styledComponentId=H,oe.target=l?d.target:e,Object.defineProperty(oe,"defaultProps",{get(){return this._foldedDefaultProps},set(se){this._foldedDefaultProps=l?(function(W,...q){for(const E of q)Ad(W,E,!0);return W})({},d.defaultProps,se):se}}),tp(oe,()=>`.${oe.styledComponentId}`),p&&Jm(oe,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),oe}var J0=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function zh(e,o){const i=[e[0]];for(let l=0,d=o.length;l<d;l+=1)i.push(o[l],e[l+1]);return i}const Lh=e=>(eg.add(e),e);function np(e,...o){if(bi(e)||wa(e))return Lh(Xo(zh(Xd,[e,...o])));const i=e;return o.length===0&&i.length===1&&typeof i[0]=="string"?Xo(i):Lh(Xo(zh(i,o)))}function Md(e,o,i=xi){if(!o)throw wo(1,o);const l=(d,...p)=>e(o,i,np(d,...p));return l.attrs=d=>Md(e,o,Object.assign(Object.assign({},i),{attrs:Array.prototype.concat(i.attrs,d).filter(Boolean)})),l.withConfig=d=>Md(e,o,Object.assign(Object.assign({},i),d)),l}const cg=e=>Md(X0,e),k=cg;J0.forEach(e=>{k[e]=cg(e)});class Z0{constructor(o,i){this.instanceRules=new Map,this.rules=o,this.componentId=i,this.isStatic=(function(l){for(let d=0;d<l.length;d+=1){const p=l[d];if(bi(p)&&!ep(p))return!1}return!0})(o),ja.registerId(this.componentId)}removeStyles(o,i){this.instanceRules.delete(o),this.rebuildGroup(i)}renderStyles(o,i,l,d){const p=this.componentId;if(this.isStatic){if(l.hasNameForId(p,p+o))this.instanceRules.has(o)||this.computeRules(o,i,l,d);else{const g=this.computeRules(o,i,l,d);l.insertRules(p,g.name,g.rules)}return}const m=this.instanceRules.get(o);if(this.computeRules(o,i,l,d),!l.server&&m){const g=m.rules,x=this.instanceRules.get(o).rules;if(g.length===x.length){let H=!0;for(let C=0;C<g.length;C++)if(g[C]!==x[C]){H=!1;break}if(H)return}}this.rebuildGroup(l)}computeRules(o,i,l,d){const p=uc(Xo(this.rules,i,l,d)),m={name:this.componentId+o,rules:d(p,"")};return this.instanceRules.set(o,m),m}rebuildGroup(o){const i=this.componentId;o.clearRules(i);for(const l of this.instanceRules.values())o.insertRules(i,l.name,l.rules)}}function ey(e,...o){const i=np(e,...o),l=`sc-global-${Zd(JSON.stringify(i))}`,d=new Z0(i,l),p=g=>{const x=lg(),H=Qt.useContext(Sa);let C;{const A=Qt.useRef(null);A.current===null&&(A.current=x.styleSheet.allocateGSInstance(l)),C=A.current}x.styleSheet.server&&m(C,g,x.styleSheet,H,x.stylis);{const A=d.isStatic?[C,x.styleSheet,d]:[C,g,x.styleSheet,H,x.stylis,d],O=Qt.useRef(d);Qt.useLayoutEffect(()=>{x.styleSheet.server||(O.current!==d&&(x.styleSheet.clearRules(l),O.current=d),m(C,g,x.styleSheet,H,x.stylis))},A),Qt.useLayoutEffect(()=>()=>{x.styleSheet.server||d.removeStyles(C,x.styleSheet)},[C,x.styleSheet,d])}return x.styleSheet.server&&d.instanceRules.delete(C),null};function m(g,x,H,C,A){if(d.isStatic)d.renderStyles(g,f0,H,A);else{const O=Object.assign(Object.assign({},x),{theme:qm(x,C,p.defaultProps)});d.renderStyles(g,O,H,A)}}return Qt.memo(p)}var ug;class ty{constructor(o,i){this[ug]=!0,this.inject=(l,d=Pd)=>{const p=this.getName(d);if(!l.hasNameForId(this.id,p)){const m=d(this.rules,p,"@keyframes");l.insertRules(this.id,p,m)}},this.name=o,this.id=Gm+o,this.rules=i,pa(this.id),tp(this,()=>{throw wo(12,String(this.name))})}getName(o=Pd){return o.hash?this.name+Jd(+o.hash>>>0):this.name}}function Na(e,...o){const i=uc(np(e,...o)),l=Zd(i);return new ty(l,i)}ug=tg;const de={colors:{bgCanvas:"#F4F5F2",bgSurface:"#FFFFFF",bgSurfaceSubtle:"#F6F7F4",bgSurfaceHover:"#EEF1EC",bgElevated:"#FFFFFF",bgGlassHeavy:"rgba(255, 255, 255, 0.96)",borderSubtle:"rgba(30, 36, 32, 0.09)",borderStrong:"rgba(30, 36, 32, 0.18)",textPrimary:"#1E2420",textSecondary:"#5B655F",textMuted:"#7B857F",brandPrimary:"#2D6A4F",brandPrimaryHover:"#23533D",brandPrimaryLight:"#52796B",brandPrimarySubtle:"rgba(45, 106, 79, 0.09)",accentMuted:"#3E5C52",status:{NORMAL:"#2D6A4F",WARNING:"#B45309",CRITICAL:"#C81E1E",OFFLINE:"#64748B"},statusBg:{NORMAL:"rgba(45, 106, 79, 0.10)",WARNING:"rgba(180, 83, 9, 0.10)",CRITICAL:"rgba(200, 30, 30, 0.09)",OFFLINE:"rgba(100, 116, 139, 0.11)"}},radius:{sm:"6px",md:"10px",lg:"12px",pill:"999px"},motion:{ease:"cubic-bezier(0.2, 0.8, 0.2, 1)",fast:"150ms",press:"90ms",panel:"200ms"},shadows:{sm:"0 1px 2px rgba(30, 36, 32, 0.04)",md:"0 6px 20px rgba(30, 36, 32, 0.07)",lg:"0 18px 44px rgba(30, 36, 32, 0.12)"},fonts:{sans:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",display:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",mono:"'JetBrains Mono', 'Consolas', monospace"}},ny={LOW:"Baixo",MEDIUM:"Médio",HIGH:"Alto"};function rp(e,o="2.3.0"){if(!e||typeof e!="string")return!1;const i=p=>{const m=String(p).match(/(\d+)\.(\d+)(?:\.(\d+))?/);return m?[Number(m[1]),Number(m[2]),Number(m[3]||0)]:null},l=i(e),d=i(o);if(!l||!d)return!1;for(let p=0;p<3;p+=1){if(l[p]<d[p])return!0;if(l[p]>d[p])return!1}return!1}const ry=/Ã[\u0080-\u00BF]|Â[\u0080-\u00BF]/;function fe(e){if(!e||typeof e!="string")return e||"";if(!ry.test(e))return e;try{const o=new Uint8Array(e.length);for(let l=0;l<e.length;l++){const d=e.charCodeAt(l);if(d>255)return e;o[l]=d&255}const i=new TextDecoder("utf-8",{fatal:!1}).decode(o);if(!i.includes("�"))return i}catch{}return e.replace(/Ã“/g,"Ó").replace(/Ã§/g,"ç").replace(/Ã£/g,"ã").replace(/Ã¡/g,"á").replace(/Ã©/g,"é").replace(/Ã­/g,"í").replace(/Ã³/g,"ó").replace(/Ãº/g,"ú").replace(/Ã¢/g,"â").replace(/Ãª/g,"ê").replace(/Ã´/g,"ô").replace(/Ã‡/g,"Ç").replace(/Ãƒ/g,"Ã")}const Oh="pulso_rmm_chunk_reload_at",oy=15e3;function zd(e){if(!e)return!1;const o=String((e==null?void 0:e.message)||e||"");return String((e==null?void 0:e.name)||"")==="ChunkLoadError"||/Failed to fetch dynamically imported module/i.test(o)||/Importing a module script failed/i.test(o)||/error loading dynamically imported module/i.test(o)||/Loading chunk [\w-]+ failed/i.test(o)||/Unable to preload CSS/i.test(o)}function op(){if(typeof window>"u")return!1;try{const e=Date.now(),o=Number(window.sessionStorage.getItem(Oh)||0);return o>0&&e-o<oy?!1:(window.sessionStorage.setItem(Oh,String(e)),window.location.reload(),!0)}catch{return!1}}function As(e){return w.lazy(()=>e().catch(o=>{if(zd(o)&&op())return new Promise(()=>{});throw o}))}function sy(){typeof window>"u"||window.addEventListener("vite:preloadError",e=>{var o;(o=e==null?void 0:e.preventDefault)==null||o.call(e),op()})}const Zl=ey`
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
`,Yr=Object.create(null);Yr.open="0";Yr.close="1";Yr.ping="2";Yr.pong="3";Yr.message="4";Yr.upgrade="5";Yr.noop="6";const ec=Object.create(null);Object.keys(Yr).forEach(e=>{ec[Yr[e]]=e});const Ld={type:"error",data:"parser error"},dg=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",pg=typeof ArrayBuffer=="function",fg=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e&&e.buffer instanceof ArrayBuffer,sp=({type:e,data:o},i,l)=>dg&&o instanceof Blob?i?l(o):Fh(o,l):pg&&(o instanceof ArrayBuffer||fg(o))?i?l(o):Fh(new Blob([o]),l):l(Yr[e]+(o||"")),Fh=(e,o)=>{const i=new FileReader;return i.onload=function(){const l=i.result.split(",")[1];o("b"+(l||""))},i.readAsDataURL(e)};function Dh(e){return e instanceof Uint8Array?e:e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}let sd;function iy(e,o){if(dg&&e.data instanceof Blob)return e.data.arrayBuffer().then(Dh).then(o);if(pg&&(e.data instanceof ArrayBuffer||fg(e.data)))return o(Dh(e.data));sp(e,!1,i=>{sd||(sd=new TextEncoder),o(sd.encode(i))})}const Bh="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",ha=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let e=0;e<Bh.length;e++)ha[Bh.charCodeAt(e)]=e;const ay=e=>{let o=e.length*.75,i=e.length,l,d=0,p,m,g,x;e[e.length-1]==="="&&(o--,e[e.length-2]==="="&&o--);const H=new ArrayBuffer(o),C=new Uint8Array(H);for(l=0;l<i;l+=4)p=ha[e.charCodeAt(l)],m=ha[e.charCodeAt(l+1)],g=ha[e.charCodeAt(l+2)],x=ha[e.charCodeAt(l+3)],C[d++]=p<<2|m>>4,C[d++]=(m&15)<<4|g>>2,C[d++]=(g&3)<<6|x&63;return H},ly=typeof ArrayBuffer=="function",ip=(e,o)=>{if(typeof e!="string")return{type:"message",data:hg(e,o)};const i=e.charAt(0);return i==="b"?{type:"message",data:cy(e.substring(1),o)}:ec[i]?e.length>1?{type:ec[i],data:e.substring(1)}:{type:ec[i]}:Ld},cy=(e,o)=>{if(ly){const i=ay(e);return hg(i,o)}else return{base64:!0,data:e}},hg=(e,o)=>{switch(o){case"blob":return e instanceof Blob?e:new Blob([e]);case"arraybuffer":default:return e instanceof ArrayBuffer?e:e.buffer}},mg="",uy=(e,o)=>{const i=e.length,l=new Array(i);let d=0;e.forEach((p,m)=>{sp(p,!1,g=>{l[m]=g,++d===i&&o(l.join(mg))})})},dy=(e,o)=>{const i=e.split(mg),l=[];for(let d=0;d<i.length;d++){const p=ip(i[d],o);if(l.push(p),p.type==="error")break}return l};function py(){return new TransformStream({transform(e,o){iy(e,i=>{const l=i.length;let d;if(l<126)d=new Uint8Array(1),new DataView(d.buffer).setUint8(0,l);else if(l<65536){d=new Uint8Array(3);const p=new DataView(d.buffer);p.setUint8(0,126),p.setUint16(1,l)}else{d=new Uint8Array(9);const p=new DataView(d.buffer);p.setUint8(0,127),p.setBigUint64(1,BigInt(l))}e.data&&typeof e.data!="string"&&(d[0]|=128),o.enqueue(d),o.enqueue(i)})}})}let id;function zl(e){return e.reduce((o,i)=>o+i.length,0)}function Ll(e,o){if(e[0].length===o)return e.shift();const i=new Uint8Array(o);let l=0;for(let d=0;d<o;d++)i[d]=e[0][l++],l===e[0].length&&(e.shift(),l=0);return e.length&&l<e[0].length&&(e[0]=e[0].slice(l)),i}function fy(e,o){id||(id=new TextDecoder);const i=[];let l=0,d=-1,p=!1;return new TransformStream({transform(m,g){for(i.push(m);;){if(l===0){if(zl(i)<1)break;const x=Ll(i,1);p=(x[0]&128)===128,d=x[0]&127,d<126?l=3:d===126?l=1:l=2}else if(l===1){if(zl(i)<2)break;const x=Ll(i,2);d=new DataView(x.buffer,x.byteOffset,x.length).getUint16(0),l=3}else if(l===2){if(zl(i)<8)break;const x=Ll(i,8),H=new DataView(x.buffer,x.byteOffset,x.length),C=H.getUint32(0);if(C>Math.pow(2,21)-1){g.enqueue(Ld);break}d=C*Math.pow(2,32)+H.getUint32(4),l=3}else{if(zl(i)<d)break;const x=Ll(i,d);g.enqueue(ip(p?x:id.decode(x),o)),l=0}if(d===0||d>e){g.enqueue(Ld);break}}}})}const gg=4;function Ht(e){if(e)return hy(e)}function hy(e){for(var o in Ht.prototype)e[o]=Ht.prototype[o];return e}Ht.prototype.on=Ht.prototype.addEventListener=function(e,o){return this._callbacks=this._callbacks||{},(this._callbacks["$"+e]=this._callbacks["$"+e]||[]).push(o),this};Ht.prototype.once=function(e,o){function i(){this.off(e,i),o.apply(this,arguments)}return i.fn=o,this.on(e,i),this};Ht.prototype.off=Ht.prototype.removeListener=Ht.prototype.removeAllListeners=Ht.prototype.removeEventListener=function(e,o){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var i=this._callbacks["$"+e];if(!i)return this;if(arguments.length==1)return delete this._callbacks["$"+e],this;for(var l,d=0;d<i.length;d++)if(l=i[d],l===o||l.fn===o){i.splice(d,1);break}return i.length===0&&delete this._callbacks["$"+e],this};Ht.prototype.emit=function(e){this._callbacks=this._callbacks||{};for(var o=new Array(arguments.length-1),i=this._callbacks["$"+e],l=1;l<arguments.length;l++)o[l-1]=arguments[l];if(i){i=i.slice(0);for(var l=0,d=i.length;l<d;++l)i[l].apply(this,o)}return this};Ht.prototype.emitReserved=Ht.prototype.emit;Ht.prototype.listeners=function(e){return this._callbacks=this._callbacks||{},this._callbacks["$"+e]||[]};Ht.prototype.hasListeners=function(e){return!!this.listeners(e).length};const wc=typeof Promise=="function"&&typeof Promise.resolve=="function"?o=>Promise.resolve().then(o):(o,i)=>i(o,0),ir=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),my="arraybuffer";function xg(e,...o){return o.reduce((i,l)=>(e.hasOwnProperty(l)&&(i[l]=e[l]),i),{})}const gy=ir.setTimeout,xy=ir.clearTimeout;function Sc(e,o){o.useNativeTimers?(e.setTimeoutFn=gy.bind(ir),e.clearTimeoutFn=xy.bind(ir)):(e.setTimeoutFn=ir.setTimeout.bind(ir),e.clearTimeoutFn=ir.clearTimeout.bind(ir))}const yy=1.33;function by(e){return typeof e=="string"?vy(e):Math.ceil((e.byteLength||e.size)*yy)}function vy(e){let o=0,i=0;for(let l=0,d=e.length;l<d;l++)o=e.charCodeAt(l),o<128?i+=1:o<2048?i+=2:o<55296||o>=57344?i+=3:(l++,i+=4);return i}function yg(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function wy(e){let o="";for(let i in e)e.hasOwnProperty(i)&&(o.length&&(o+="&"),o+=encodeURIComponent(i)+"="+encodeURIComponent(e[i]));return o}function Sy(e){let o={},i=e.split("&");for(let l=0,d=i.length;l<d;l++){let p=i[l].split("=");o[decodeURIComponent(p[0])]=decodeURIComponent(p[1])}return o}class jy extends Error{constructor(o,i,l){super(o),this.description=i,this.context=l,this.type="TransportError"}}class ap extends Ht{constructor(o){super(),this.writable=!1,Sc(this,o),this.opts=o,this.query=o.query,this.socket=o.socket,this.supportsBinary=!o.forceBase64}onError(o,i,l){return super.emitReserved("error",new jy(o,i,l)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(o){this.readyState==="open"&&this.write(o)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(o){const i=ip(o,this.socket.binaryType);this.onPacket(i)}onPacket(o){super.emitReserved("packet",o)}onClose(o){this.readyState="closed",super.emitReserved("close",o)}pause(o){}createUri(o,i={}){return o+"://"+this._hostname()+this._port()+this.opts.path+this._query(i)}_hostname(){const o=this.opts.hostname;return o.indexOf(":")===-1?o:"["+o+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(o){const i=wy(o);return i.length?"?"+i:""}}class Ny extends ap{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(o){this.readyState="pausing";const i=()=>{this.readyState="paused",o()};if(this._polling||!this.writable){let l=0;this._polling&&(l++,this.once("pollComplete",function(){--l||i()})),this.writable||(l++,this.once("drain",function(){--l||i()}))}else i()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(o){const i=l=>{if(this.readyState==="opening"&&l.type==="open"&&this.onOpen(),l.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(l)};dy(o,this.socket.binaryType).forEach(i),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const o=()=>{this.write([{type:"close"}])};this.readyState==="open"?o():this.once("open",o)}write(o){this.writable=!1,uy(o,i=>{this.doWrite(i,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const o=this.opts.secure?"https":"http",i=this.query||{};return this.opts.timestampRequests!==!1&&(i[this.opts.timestampParam]=yg()),!this.supportsBinary&&!i.sid&&(i.b64=1),this.createUri(o,i)}}let bg=!1;try{bg=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const ky=bg;function _y(){}class Ey extends Ny{constructor(o){if(super(o),typeof location<"u"){const i=location.protocol==="https:";let l=location.port;l||(l=i?"443":"80"),this.xd=typeof location<"u"&&o.hostname!==location.hostname||l!==o.port}}doWrite(o,i){const l=this.request({method:"POST",data:o});l.on("success",i),l.on("error",(d,p)=>{this.onError("xhr post error",d,p)})}doPoll(){const o=this.request();o.on("data",this.onData.bind(this)),o.on("error",(i,l)=>{this.onError("xhr poll error",i,l)}),this.pollXhr=o}}class Kr extends Ht{constructor(o,i,l){super(),this.createRequest=o,Sc(this,l),this._opts=l,this._method=l.method||"GET",this._uri=i,this._data=l.data!==void 0?l.data:null,this._create()}_create(){var o;const i=xg(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");i.xdomain=!!this._opts.xd;const l=this._xhr=this.createRequest(i);try{l.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){l.setDisableHeaderCheck&&l.setDisableHeaderCheck(!0);for(let d in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(d)&&l.setRequestHeader(d,this._opts.extraHeaders[d])}}catch{}if(this._method==="POST")try{l.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{l.setRequestHeader("Accept","*/*")}catch{}(o=this._opts.cookieJar)===null||o===void 0||o.addCookies(l),"withCredentials"in l&&(l.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(l.timeout=this._opts.requestTimeout),l.onreadystatechange=()=>{var d;l.readyState===3&&((d=this._opts.cookieJar)===null||d===void 0||d.parseCookies(l.getResponseHeader("set-cookie"))),l.readyState===4&&(l.status===200||l.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof l.status=="number"?l.status:0)},0))},l.send(this._data)}catch(d){this.setTimeoutFn(()=>{this._onError(d)},0);return}typeof document<"u"&&(this._index=Kr.requestsCount++,Kr.requests[this._index]=this)}_onError(o){this.emitReserved("error",o,this._xhr),this._cleanup(!0)}_cleanup(o){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=_y,o)try{this._xhr.abort()}catch{}typeof document<"u"&&delete Kr.requests[this._index],this._xhr=null}}_onLoad(){const o=this._xhr.responseText;o!==null&&(this.emitReserved("data",o),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}Kr.requestsCount=0;Kr.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",Hh);else if(typeof addEventListener=="function"){const e="onpagehide"in ir?"pagehide":"unload";addEventListener(e,Hh,!1)}}function Hh(){for(let e in Kr.requests)Kr.requests.hasOwnProperty(e)&&Kr.requests[e].abort()}const Cy=(function(){const e=vg({xdomain:!1});return e&&e.responseType!==null})();class $y extends Ey{constructor(o){super(o);const i=o&&o.forceBase64;this.supportsBinary=Cy&&!i}request(o={}){return Object.assign(o,{xd:this.xd},this.opts),new Kr(vg,this.uri(),o)}}function vg(e){const o=e.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!o||ky))return new XMLHttpRequest}catch{}if(!o)try{return new ir[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const wg=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class Ry extends ap{get name(){return"websocket"}doOpen(){const o=this.uri(),i=this.opts.protocols,l=wg?{}:xg(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(l.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(o,i,l)}catch(d){return this.emitReserved("error",d)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=o=>this.onClose({description:"websocket connection closed",context:o}),this.ws.onmessage=o=>this.onData(o.data),this.ws.onerror=o=>this.onError("websocket error",o)}write(o){this.writable=!1;for(let i=0;i<o.length;i++){const l=o[i],d=i===o.length-1;sp(l,this.supportsBinary,p=>{try{this.doWrite(l,p)}catch{}d&&wc(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const o=this.opts.secure?"wss":"ws",i=this.query||{};return this.opts.timestampRequests&&(i[this.opts.timestampParam]=yg()),this.supportsBinary||(i.b64=1),this.createUri(o,i)}}const ad=ir.WebSocket||ir.MozWebSocket;class Iy extends Ry{createSocket(o,i,l){return wg?new ad(o,i,l):i?new ad(o,i):new ad(o)}doWrite(o,i){this.ws.send(i)}}class Ay extends ap{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(o){return this.emitReserved("error",o)}this._transport.closed.then(()=>{this.onClose()}).catch(o=>{this.onError("webtransport error",o)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(o=>{const i=fy(Number.MAX_SAFE_INTEGER,this.socket.binaryType),l=o.readable.pipeThrough(i).getReader(),d=py();d.readable.pipeTo(o.writable),this._writer=d.writable.getWriter();const p=()=>{l.read().then(({done:g,value:x})=>{g||(this.onPacket(x),p())}).catch(g=>{})};p();const m={type:"open"};this.query.sid&&(m.data=`{"sid":"${this.query.sid}"}`),this._writer.write(m).then(()=>this.onOpen())})})}write(o){this.writable=!1;for(let i=0;i<o.length;i++){const l=o[i],d=i===o.length-1;this._writer.write(l).then(()=>{d&&wc(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var o;(o=this._transport)===null||o===void 0||o.close()}}const Ty={websocket:Iy,webtransport:Ay,polling:$y},Py=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,My=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function Od(e){if(e.length>8e3)throw"URI too long";const o=e,i=e.indexOf("["),l=e.indexOf("]");i!=-1&&l!=-1&&(e=e.substring(0,i)+e.substring(i,l).replace(/:/g,";")+e.substring(l,e.length));let d=Py.exec(e||""),p={},m=14;for(;m--;)p[My[m]]=d[m]||"";return i!=-1&&l!=-1&&(p.source=o,p.host=p.host.substring(1,p.host.length-1).replace(/;/g,":"),p.authority=p.authority.replace("[","").replace("]","").replace(/;/g,":"),p.ipv6uri=!0),p.pathNames=zy(p,p.path),p.queryKey=Ly(p,p.query),p}function zy(e,o){const i=/\/{2,9}/g,l=o.replace(i,"/").split("/");return(o.slice(0,1)=="/"||o.length===0)&&l.splice(0,1),o.slice(-1)=="/"&&l.splice(l.length-1,1),l}function Ly(e,o){const i={};return o.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(l,d,p){d&&(i[d]=p)}),i}const Fd=typeof addEventListener=="function"&&typeof removeEventListener=="function",tc=[];Fd&&addEventListener("offline",()=>{tc.forEach(e=>e())},!1);let Sg=class ci extends Ht{constructor(o,i={}){var l,d;if(super(),this.binaryType=my,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,o&&typeof o=="object"&&(i=o,o=null),o){const p=Od(o);i.hostname=p.host,i.secure=p.protocol==="https"||p.protocol==="wss",i.port=p.port,p.query&&(i.query=p.query)}else i.host&&(i.hostname=Od(i.host).host);if(Sc(this,i),this.secure=i.secure!=null?i.secure:typeof location<"u"&&location.protocol==="https:",i.hostname&&!i.port&&(i.port=this.secure?"443":"80"),this.hostname=i.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=i.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),i.transportImplementations&&i.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");i.transportImplementations||!((l=i.transports)===null||l===void 0)&&l.length&&typeof i.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((d=i.transportImplementations)!==null&&d!==void 0?d:i.transports).forEach(p=>{const m=p.prototype.name;this.transports.push(m),this._transportsByName[m]=p})):(this.transports=i.transports?[...i.transports]:["polling","websocket","webtransport"],this._transportsByName=Ty),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},i),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=Sy(this.opts.query)),Fd&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},tc.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(o){const i=Object.assign({},this.opts.query);i.EIO=gg,i.transport=o,this.id&&(i.sid=this.id);const l=Object.assign({},this.opts,{query:i,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[o]);return new this._transportsByName[o](l)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const o=this.opts.rememberUpgrade&&ci.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const i=this.createTransport(o);i.open(),this.setTransport(i)}setTransport(o){this.transport&&this.transport.removeAllListeners(),this.transport=o,o.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",i=>this._onClose("transport close",i))}_probe(o){let i=this.createTransport(o),l=!1;ci.priorWebsocketSuccess=!1;const d=()=>{l||(i.send([{type:"ping",data:"probe"}]),i.once("packet",A=>{if(!l)if(A.type==="pong"&&A.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",i),!i)return;ci.priorWebsocketSuccess=i.name==="websocket",this.transport.pause(()=>{l||this.readyState!=="closed"&&(C(),this.setTransport(i),i.send([{type:"upgrade"}]),this.emitReserved("upgrade",i),i=null,this.upgrading=!1,this.flush())})}else{const O=new Error("probe error");O.transport=i.name,this.emitReserved("upgradeError",O)}}))};function p(){l||(l=!0,C(),i.close(),i=null)}const m=A=>{const O=new Error("probe error: "+A);O.transport=i.name,p(),this.emitReserved("upgradeError",O)};function g(){m("transport closed")}function x(){m("socket closed")}function H(A){i&&A.name!==i.name&&p()}const C=()=>{i.removeListener("open",d),i.removeListener("error",m),i.removeListener("close",g),this.off("close",x),this.off("upgrading",H)};i.once("open",d),i.once("error",m),i.once("close",g),this.once("close",x),this.once("upgrading",H),this._upgrades.indexOf("webtransport")!==-1&&o!=="webtransport"?this.setTimeoutFn(()=>{l||i.open()},200):i.open()}onOpen(){if(this.readyState="open",ci.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let o=0;o<this._upgrades.length;o++)this._probe(this._upgrades[o])}_onPacket(o){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",o),this.emitReserved("heartbeat"),o.type){case"open":this.onHandshake(JSON.parse(o.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const i=new Error("server error");i.code=o.data,this._onError(i);break;case"message":this.emitReserved("data",o.data),this.emitReserved("message",o.data);break}}onHandshake(o){this.emitReserved("handshake",o),this.id=o.sid,this.transport.query.sid=o.sid,this._upgrades=this._filterUpgrades(o.upgrades),this._pingInterval=o.pingInterval,this._pingTimeout=o.pingTimeout,this._maxPayload=o.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const o=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+o,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},o),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const o=this._getWritablePackets();this.transport.send(o),this._prevBufferLen=o.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let i=1;for(let l=0;l<this.writeBuffer.length;l++){const d=this.writeBuffer[l].data;if(d&&(i+=by(d)),l>0&&i>this._maxPayload)return this.writeBuffer.slice(0,l);i+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const o=Date.now()>this._pingTimeoutTime;return o&&(this._pingTimeoutTime=0,wc(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),o}write(o,i,l){return this._sendPacket("message",o,i,l),this}send(o,i,l){return this._sendPacket("message",o,i,l),this}_sendPacket(o,i,l,d){if(typeof i=="function"&&(d=i,i=void 0),typeof l=="function"&&(d=l,l=null),this.readyState==="closing"||this.readyState==="closed")return;l=l||{},l.compress=l.compress!==!1;const p={type:o,data:i,options:l};this.emitReserved("packetCreate",p),this.writeBuffer.push(p),d&&this.once("flush",d),this.flush()}close(){const o=()=>{this._onClose("forced close"),this.transport.close()},i=()=>{this.off("upgrade",i),this.off("upgradeError",i),o()},l=()=>{this.once("upgrade",i),this.once("upgradeError",i)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?l():o()}):this.upgrading?l():o()),this}_onError(o){if(ci.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",o),this._onClose("transport error",o)}_onClose(o,i){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),Fd&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const l=tc.indexOf(this._offlineEventListener);l!==-1&&tc.splice(l,1)}this.readyState="closed",this.id=null,this.emitReserved("close",o,i),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(o){const i=[];for(let l=0;l<o.length;l++)~this.transports.indexOf(o[l])&&i.push(o[l]);return i}};Sg.protocol=gg;function Oy(e,o="",i){let l=e;i=i||typeof location<"u"&&location,e==null&&(e=i.protocol+"//"+i.host),typeof e=="string"&&(e.charAt(0)==="/"&&(e.charAt(1)==="/"?e=i.protocol+e:e=i.host+e),/^(https?|wss?):\/\//.test(e)||(typeof i<"u"?e=i.protocol+"//"+e:e="https://"+e),l=Od(e)),l.port||(/^(http|ws)$/.test(l.protocol)?l.port="80":/^(http|ws)s$/.test(l.protocol)&&(l.port="443")),l.path=l.path||"/";const p=l.host.indexOf(":")!==-1?"["+l.host+"]":l.host;return l.id=l.protocol+"://"+p+":"+l.port+o,l.href=l.protocol+"://"+p+(i&&i.port===l.port?"":":"+l.port),l}const Fy=typeof ArrayBuffer=="function",Dy=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e.buffer instanceof ArrayBuffer,jg=Object.prototype.toString,By=typeof Blob=="function"||typeof Blob<"u"&&jg.call(Blob)==="[object BlobConstructor]",Hy=typeof File=="function"||typeof File<"u"&&jg.call(File)==="[object FileConstructor]";function lp(e){return Fy&&(e instanceof ArrayBuffer||Dy(e))||By&&e instanceof Blob||Hy&&e instanceof File}function nc(e,o){if(!e||typeof e!="object")return!1;if(Array.isArray(e)){for(let i=0,l=e.length;i<l;i++)if(nc(e[i]))return!0;return!1}if(lp(e))return!0;if(e.toJSON&&typeof e.toJSON=="function"&&arguments.length===1)return nc(e.toJSON(),!0);for(const i in e)if(Object.prototype.hasOwnProperty.call(e,i)&&nc(e[i]))return!0;return!1}function Uy(e){const o=[],i=e.data,l=e;return l.data=rc(i,o),l.attachments=o.length,{packet:l,buffers:o}}function rc(e,o,i){if(!e)return e;if(lp(e)){const l={_placeholder:!0,num:o.length};return o.push(e),l}else if(Array.isArray(e)){const l=new Array(e.length);for(let d=0;d<e.length;d++)l[d]=rc(e[d],o);return l}else if(typeof e=="object"&&!(e instanceof Date)){if(e.toJSON&&typeof e.toJSON=="function"&&!i)return rc(e.toJSON(),o,!0);const l={};for(const d in e)Object.prototype.hasOwnProperty.call(e,d)&&(l[d]=rc(e[d],o));return l}return e}function Wy(e,o){return e.data=Dd(e.data,o),delete e.attachments,e}function Dd(e,o){if(!e)return e;if(e&&e._placeholder===!0){if(typeof e.num=="number"&&e.num>=0&&e.num<o.length)return o[e.num];throw new Error("illegal attachments")}else if(Array.isArray(e))for(let i=0;i<e.length;i++)e[i]=Dd(e[i],o);else if(typeof e=="object")for(const i in e)Object.prototype.hasOwnProperty.call(e,i)&&(e[i]=Dd(e[i],o));return e}const Vy=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var Je;(function(e){e[e.CONNECT=0]="CONNECT",e[e.DISCONNECT=1]="DISCONNECT",e[e.EVENT=2]="EVENT",e[e.ACK=3]="ACK",e[e.CONNECT_ERROR=4]="CONNECT_ERROR",e[e.BINARY_EVENT=5]="BINARY_EVENT",e[e.BINARY_ACK=6]="BINARY_ACK"})(Je||(Je={}));class Gy{constructor(o){this.replacer=o}encode(o){return(o.type===Je.EVENT||o.type===Je.ACK)&&nc(o)?this.encodeAsBinary({type:o.type===Je.EVENT?Je.BINARY_EVENT:Je.BINARY_ACK,nsp:o.nsp,data:o.data,id:o.id}):[this.encodeAsString(o)]}encodeAsString(o){let i=""+o.type;return(o.type===Je.BINARY_EVENT||o.type===Je.BINARY_ACK)&&(i+=o.attachments+"-"),o.nsp&&o.nsp!=="/"&&(i+=o.nsp+","),o.id!=null&&(i+=o.id),o.data!=null&&(i+=JSON.stringify(o.data,this.replacer)),i}encodeAsBinary(o){const i=Uy(o),l=this.encodeAsString(i.packet),d=i.buffers;return d.unshift(l),d}}class cp extends Ht{constructor(o){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof o=="function"?{reviver:o}:o)}add(o){let i;if(typeof o=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");i=this.decodeString(o);const l=i.type===Je.BINARY_EVENT;l||i.type===Je.BINARY_ACK?(i.type=l?Je.EVENT:Je.ACK,this.reconstructor=new qy(i)):super.emitReserved("decoded",i)}else if(lp(o)||o.base64)if(this.reconstructor)i=this.reconstructor.takeBinaryData(o),i&&(this.reconstructor=null,super.emitReserved("decoded",i));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+o)}decodeString(o){let i=0;const l={type:Number(o.charAt(0))};if(Je[l.type]===void 0)throw new Error("unknown packet type "+l.type);if(l.type===Je.BINARY_EVENT||l.type===Je.BINARY_ACK){const p=i+1;for(;o.charAt(++i)!=="-"&&i!=o.length;);const m=o.substring(p,i);if(m!=Number(m)||o.charAt(i)!=="-")throw new Error("Illegal attachments");const g=Number(m);if(!Ky(g)||g<1)throw new Error("Illegal attachments");if(g>this.opts.maxAttachments)throw new Error("too many attachments");l.attachments=g}if(o.charAt(i+1)==="/"){const p=i+1;for(;++i&&!(o.charAt(i)===","||i===o.length););l.nsp=o.substring(p,i)}else l.nsp="/";const d=o.charAt(i+1);if(d!==""&&Number(d)==d){const p=i+1;for(;++i;){const m=o.charAt(i);if(m==null||Number(m)!=m){--i;break}if(i===o.length)break}l.id=Number(o.substring(p,i+1))}if(o.charAt(++i)){const p=this.tryParse(o.substr(i));if(cp.isPayloadValid(l.type,p))l.data=p;else throw new Error("invalid payload")}return l}tryParse(o){try{return JSON.parse(o,this.opts.reviver)}catch{return!1}}static isPayloadValid(o,i){switch(o){case Je.CONNECT:return Uh(i);case Je.DISCONNECT:return i===void 0;case Je.CONNECT_ERROR:return typeof i=="string"||Uh(i);case Je.EVENT:case Je.BINARY_EVENT:return Array.isArray(i)&&(typeof i[0]=="number"||typeof i[0]=="string"&&Vy.indexOf(i[0])===-1);case Je.ACK:case Je.BINARY_ACK:return Array.isArray(i)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class qy{constructor(o){this.packet=o,this.buffers=[],this.reconPack=o}takeBinaryData(o){if(this.buffers.push(o),this.buffers.length===this.reconPack.attachments){const i=Wy(this.reconPack,this.buffers);return this.finishedReconstruction(),i}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const Ky=Number.isInteger||function(e){return typeof e=="number"&&isFinite(e)&&Math.floor(e)===e};function Uh(e){return Object.prototype.toString.call(e)==="[object Object]"}const Yy=Object.freeze(Object.defineProperty({__proto__:null,Decoder:cp,Encoder:Gy,get PacketType(){return Je}},Symbol.toStringTag,{value:"Module"}));function $r(e,o,i){return e.on(o,i),function(){e.off(o,i)}}const Qy=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class Ng extends Ht{constructor(o,i,l){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=o,this.nsp=i,l&&l.auth&&(this.auth=l.auth),this._opts=Object.assign({},l),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const o=this.io;this.subs=[$r(o,"open",this.onopen.bind(this)),$r(o,"packet",this.onpacket.bind(this)),$r(o,"error",this.onerror.bind(this)),$r(o,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...o){return o.unshift("message"),this.emit.apply(this,o),this}emit(o,...i){var l,d,p;if(Qy.hasOwnProperty(o))throw new Error('"'+o.toString()+'" is a reserved event name');if(i.unshift(o),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(i),this;const m={type:Je.EVENT,data:i};if(m.options={},m.options.compress=this.flags.compress!==!1,typeof i[i.length-1]=="function"){const C=this.ids++,A=i.pop();this._registerAckCallback(C,A),m.id=C}const g=(d=(l=this.io.engine)===null||l===void 0?void 0:l.transport)===null||d===void 0?void 0:d.writable,x=this.connected&&!(!((p=this.io.engine)===null||p===void 0)&&p._hasPingExpired());return this.flags.volatile&&!g||(x?(this.notifyOutgoingListeners(m),this.packet(m)):this.sendBuffer.push(m)),this.flags={},this}_registerAckCallback(o,i){var l;const d=(l=this.flags.timeout)!==null&&l!==void 0?l:this._opts.ackTimeout;if(d===void 0){this.acks[o]=i;return}const p=this.io.setTimeoutFn(()=>{delete this.acks[o];for(let g=0;g<this.sendBuffer.length;g++)this.sendBuffer[g].id===o&&this.sendBuffer.splice(g,1);i.call(this,new Error("operation has timed out"))},d),m=(...g)=>{this.io.clearTimeoutFn(p),i.apply(this,g)};m.withError=!0,this.acks[o]=m}emitWithAck(o,...i){return new Promise((l,d)=>{const p=(m,g)=>m?d(m):l(g);p.withError=!0,i.push(p),this.emit(o,...i)})}_addToQueue(o){let i;typeof o[o.length-1]=="function"&&(i=o.pop());const l={id:this._queueSeq++,tryCount:0,pending:!1,args:o,flags:Object.assign({fromQueue:!0},this.flags)};o.push((d,...p)=>(this._queue[0],d!==null?l.tryCount>this._opts.retries&&(this._queue.shift(),i&&i(d)):(this._queue.shift(),i&&i(null,...p)),l.pending=!1,this._drainQueue())),this._queue.push(l),this._drainQueue()}_drainQueue(o=!1){if(!this.connected||this._queue.length===0)return;const i=this._queue[0];i.pending&&!o||(i.pending=!0,i.tryCount++,this.flags=i.flags,this.emit.apply(this,i.args))}packet(o){o.nsp=this.nsp,this.io._packet(o)}onopen(){typeof this.auth=="function"?this.auth(o=>{this._sendConnectPacket(o)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(o){this.packet({type:Je.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},o):o})}onerror(o){this.connected||this.emitReserved("connect_error",o)}onclose(o,i){this.connected=!1,delete this.id,this.emitReserved("disconnect",o,i),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(o=>{if(!this.sendBuffer.some(l=>String(l.id)===o)){const l=this.acks[o];delete this.acks[o],l.withError&&l.call(this,new Error("socket has been disconnected"))}})}onpacket(o){if(o.nsp===this.nsp)switch(o.type){case Je.CONNECT:o.data&&o.data.sid?this.onconnect(o.data.sid,o.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case Je.EVENT:case Je.BINARY_EVENT:this.onevent(o);break;case Je.ACK:case Je.BINARY_ACK:this.onack(o);break;case Je.DISCONNECT:this.ondisconnect();break;case Je.CONNECT_ERROR:this.destroy();const l=new Error(o.data.message);l.data=o.data.data,this.emitReserved("connect_error",l);break}}onevent(o){const i=o.data||[];o.id!=null&&i.push(this.ack(o.id)),this.connected?this.emitEvent(i):this.receiveBuffer.push(Object.freeze(i))}emitEvent(o){if(this._anyListeners&&this._anyListeners.length){const i=this._anyListeners.slice();for(const l of i)l.apply(this,o)}super.emit.apply(this,o),this._pid&&o.length&&typeof o[o.length-1]=="string"&&(this._lastOffset=o[o.length-1])}ack(o){const i=this;let l=!1;return function(...d){l||(l=!0,i.packet({type:Je.ACK,id:o,data:d}))}}onack(o){const i=this.acks[o.id];typeof i=="function"&&(delete this.acks[o.id],i.withError&&o.data.unshift(null),i.apply(this,o.data))}onconnect(o,i){this.id=o,this.recovered=i&&this._pid===i,this._pid=i,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(o=>this.emitEvent(o)),this.receiveBuffer=[],this.sendBuffer.forEach(o=>{this.notifyOutgoingListeners(o),this.packet(o)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(o=>o()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:Je.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(o){return this.flags.compress=o,this}get volatile(){return this.flags.volatile=!0,this}timeout(o){return this.flags.timeout=o,this}onAny(o){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(o),this}prependAny(o){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(o),this}offAny(o){if(!this._anyListeners)return this;if(o){const i=this._anyListeners;for(let l=0;l<i.length;l++)if(o===i[l])return i.splice(l,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(o){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(o),this}prependAnyOutgoing(o){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(o),this}offAnyOutgoing(o){if(!this._anyOutgoingListeners)return this;if(o){const i=this._anyOutgoingListeners;for(let l=0;l<i.length;l++)if(o===i[l])return i.splice(l,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(o){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const i=this._anyOutgoingListeners.slice();for(const l of i)l.apply(this,o.data)}}}function vi(e){e=e||{},this.ms=e.min||100,this.max=e.max||1e4,this.factor=e.factor||2,this.jitter=e.jitter>0&&e.jitter<=1?e.jitter:0,this.attempts=0}vi.prototype.duration=function(){var e=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var o=Math.random(),i=Math.floor(o*this.jitter*e);e=(Math.floor(o*10)&1)==0?e-i:e+i}return Math.min(e,this.max)|0};vi.prototype.reset=function(){this.attempts=0};vi.prototype.setMin=function(e){this.ms=e};vi.prototype.setMax=function(e){this.max=e};vi.prototype.setJitter=function(e){this.jitter=e};class Bd extends Ht{constructor(o,i){var l;super(),this.nsps={},this.subs=[],o&&typeof o=="object"&&(i=o,o=void 0),i=i||{},i.path=i.path||"/socket.io",this.opts=i,Sc(this,i),this.reconnection(i.reconnection!==!1),this.reconnectionAttempts(i.reconnectionAttempts||1/0),this.reconnectionDelay(i.reconnectionDelay||1e3),this.reconnectionDelayMax(i.reconnectionDelayMax||5e3),this.randomizationFactor((l=i.randomizationFactor)!==null&&l!==void 0?l:.5),this.backoff=new vi({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(i.timeout==null?2e4:i.timeout),this._readyState="closed",this.uri=o;const d=i.parser||Yy;this.encoder=new d.Encoder,this.decoder=new d.Decoder,this._autoConnect=i.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(o){return arguments.length?(this._reconnection=!!o,o||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(o){return o===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=o,this)}reconnectionDelay(o){var i;return o===void 0?this._reconnectionDelay:(this._reconnectionDelay=o,(i=this.backoff)===null||i===void 0||i.setMin(o),this)}randomizationFactor(o){var i;return o===void 0?this._randomizationFactor:(this._randomizationFactor=o,(i=this.backoff)===null||i===void 0||i.setJitter(o),this)}reconnectionDelayMax(o){var i;return o===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=o,(i=this.backoff)===null||i===void 0||i.setMax(o),this)}timeout(o){return arguments.length?(this._timeout=o,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(o){if(~this._readyState.indexOf("open"))return this;this.engine=new Sg(this.uri,this.opts);const i=this.engine,l=this;this._readyState="opening",this.skipReconnect=!1;const d=$r(i,"open",function(){l.onopen(),o&&o()}),p=g=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",g),o?o(g):this.maybeReconnectOnOpen()},m=$r(i,"error",p);if(this._timeout!==!1){const g=this._timeout,x=this.setTimeoutFn(()=>{d(),p(new Error("timeout")),i.close()},g);this.opts.autoUnref&&x.unref(),this.subs.push(()=>{this.clearTimeoutFn(x)})}return this.subs.push(d),this.subs.push(m),this}connect(o){return this.open(o)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const o=this.engine;this.subs.push($r(o,"ping",this.onping.bind(this)),$r(o,"data",this.ondata.bind(this)),$r(o,"error",this.onerror.bind(this)),$r(o,"close",this.onclose.bind(this)),$r(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(o){try{this.decoder.add(o)}catch(i){this.onclose("parse error",i)}}ondecoded(o){wc(()=>{this.emitReserved("packet",o)},this.setTimeoutFn)}onerror(o){this.emitReserved("error",o)}socket(o,i){let l=this.nsps[o];return l?this._autoConnect&&!l.active&&l.connect():(l=new Ng(this,o,i),this.nsps[o]=l),l}_destroy(o){const i=Object.keys(this.nsps);for(const l of i)if(this.nsps[l].active)return;this._close()}_packet(o){const i=this.encoder.encode(o);for(let l=0;l<i.length;l++)this.engine.write(i[l],o.options)}cleanup(){this.subs.forEach(o=>o()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(o,i){var l;this.cleanup(),(l=this.engine)===null||l===void 0||l.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",o,i),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const o=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const i=this.backoff.duration();this._reconnecting=!0;const l=this.setTimeoutFn(()=>{o.skipReconnect||(this.emitReserved("reconnect_attempt",o.backoff.attempts),!o.skipReconnect&&o.open(d=>{d?(o._reconnecting=!1,o.reconnect(),this.emitReserved("reconnect_error",d)):o.onreconnect()}))},i);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}}onreconnect(){const o=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",o)}}const Ji={};function oc(e,o){typeof e=="object"&&(o=e,e=void 0),o=o||{};const i=Oy(e,o.path||"/socket.io"),l=i.source,d=i.id,p=i.path,m=Ji[d]&&p in Ji[d].nsps,g=o.forceNew||o["force new connection"]||o.multiplex===!1||m;let x;return g?x=new Bd(l,o):(Ji[d]||(Ji[d]=new Bd(l,o)),x=Ji[d]),i.query&&!o.query&&(o.query=i.queryKey),x.socket(i.path,o)}Object.assign(oc,{Manager:Bd,Socket:Ng,io:oc,connect:oc});const ks="";async function ne(e,{method:o="GET",token:i,body:l,headers:d={}}={}){const p=await fetch(`${ks}${e}`,{method:o,cache:"no-store",headers:{"Content-Type":"application/json",...i?{Authorization:`Bearer ${i}`}:{},...d},body:l?JSON.stringify(l):void 0}),m=await p.json().catch(()=>({}));if(!p.ok){const g=new Error(m.error||`Falha na requisição (${p.status})`);throw g.status=p.status,g}return m}const Ie={login(e,o){return ne("/api/auth/login",{method:"POST",body:{email:e,password:o}})},getMe(e){return ne("/api/auth/me",{token:e})},logout(e){return e?ne("/api/auth/logout",{method:"POST",token:e}).catch(()=>{}):Promise.resolve()},changePassword(e,{currentPassword:o,newPassword:i}){return ne("/api/auth/change-password",{method:"POST",token:e,body:{current_password:o,new_password:i}})},getUsers(e){return ne("/api/users",{token:e})},createUser(e,{name:o,email:i,password:l,role:d}){return ne("/api/users",{method:"POST",token:e,body:{name:o,email:i,password:l,role:d}})},updateUser(e,o,i){return ne(`/api/users/${o}`,{method:"PUT",token:e,body:i})},deleteUser(e,o){return ne(`/api/users/${o}`,{method:"DELETE",token:e})},getAuditLogs(e,{category:o="ALL",q:i="",machineId:l=null,userId:d=null,actorEmail:p="",dateFrom:m="",dateTo:g="",limit:x=100,offset:H=0}={}){const C=new URLSearchParams;o&&o!=="ALL"&&C.set("category",String(o)),i&&String(i).trim()&&C.set("q",String(i).trim()),l&&C.set("machine_id",String(l)),d&&C.set("user_id",String(d)),p&&String(p).trim()&&C.set("actor_email",String(p).trim()),m&&String(m).trim()&&C.set("date_from",String(m).trim()),g&&String(g).trim()&&C.set("date_to",String(g).trim()),x&&C.set("limit",String(x)),H>0&&C.set("offset",String(H));const A=C.toString();return ne(`/api/audit-logs${A?`?${A}`:""}`,{token:e})},getAuditActors(e){return ne("/api/audit-logs/actors",{token:e})},verifyAuditChain(e){return ne("/api/audit-logs/verify-chain",{method:"POST",token:e})},async exportAuditLogsCsv(e,{category:o="ALL",q:i="",machineId:l=null,userId:d=null,actorEmail:p="",dateFrom:m="",dateTo:g=""}={}){const x=new URLSearchParams;o&&o!=="ALL"&&x.set("category",String(o)),i&&String(i).trim()&&x.set("q",String(i).trim()),l&&x.set("machine_id",String(l)),d&&x.set("user_id",String(d)),p&&String(p).trim()&&x.set("actor_email",String(p).trim()),m&&String(m).trim()&&x.set("date_from",String(m).trim()),g&&String(g).trim()&&x.set("date_to",String(g).trim());const H=x.toString(),C=await fetch(`${ks}/api/audit-logs/export${H?`?${H}`:""}`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!C.ok){const W=await C.json().catch(()=>({})),q=new Error(W.error||`Falha ao exportar trilha (${C.status})`);throw q.status=C.status,q}const A=await C.blob(),O=C.headers.get("Content-Disposition")||"",J=/filename="?([^"]+)"?/i.exec(O),oe=J?J[1]:`pulso-rmm-auditoria-forense-${new Date().toISOString().slice(0,10)}.csv`,se=C.headers.get("X-Export-SHA256")||"";return{blob:A,filename:oe,sha256:se}},auditReportPrint(e,o){return ne("/api/audit-logs/audit-report-print",{method:"POST",token:e,body:o})},getInventoryChanges(e,{machineId:o,category:i,limit:l=200}={}){const d=new URLSearchParams;o&&d.set("machine_id",o),i&&i!=="ALL"&&d.set("category",i),l&&d.set("limit",l);const p=d.toString();return ne(`/api/inventory/changes${p?`?${p}`:""}`,{token:e})},getMachineSoftware(e,o){return ne(`/api/machines/${o}/software`,{token:e})},getFleetSoftware(e,{unitId:o=null,sectorId:i=null,scope:l=null,q:d=""}={}){const p=new URLSearchParams;o&&o!=="ALL"&&p.set("unit_id",String(o)),i&&i!=="ALL"&&p.set("sector_id",String(i)),l&&l!=="ALL"&&p.set("scope",String(l)),d&&String(d).trim()&&p.set("q",String(d).trim());const m=p.toString();return ne(`/api/inventory/software${m?`?${m}`:""}`,{token:e})},async downloadAgentInstaller(e){const o=await fetch(`${ks}/api/agent/download`,{method:"GET",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!o.ok){const p=await o.json().catch(()=>({})),m=new Error(p.error||`Falha ao baixar instalador (${o.status})`);throw m.status=o.status,m}const i=await o.blob(),l=window.URL.createObjectURL(i),d=document.createElement("a");d.href=l,d.download="IpojucaRMM-Setup.exe",document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>window.URL.revokeObjectURL(l),4e3)},revokeMachine(e,o,i=!0,l=""){return ne(`/api/machines/${o}/revoke`,{method:"POST",token:e,body:{revoked:i,reason:l}})},getUnits(e){return ne("/api/units",{token:e})},createUnit(e,o){return ne("/api/units",{method:"POST",token:e,body:o})},updateUnit(e,o,i){return ne(`/api/units/${o}`,{method:"PUT",token:e,body:i})},applyCorporateTemplate(e,o){return ne(`/api/units/${o}/apply-corporate-template`,{method:"POST",token:e})},reorganizeUnitLayout(e,o,{floorLevel:i=null}={}){return ne(`/api/units/${o}/reorganize-layout`,{method:"POST",token:e,body:i?{floor_level:Number(i)}:{}})},deleteUnit(e,o,i={}){const l=new URLSearchParams;i.target_unit_id&&l.set("target_unit_id",i.target_unit_id),i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const d=l.toString();return ne(`/api/units/${o}${d?`?${d}`:""}`,{method:"DELETE",token:e,body:i})},createSector(e,o,i){return ne(`/api/units/${o}/sectors`,{method:"POST",token:e,body:i})},updateSector(e,o,i){return ne(`/api/sectors/${o}`,{method:"PUT",token:e,body:i})},deleteSector(e,o,i={}){const l=new URLSearchParams;i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const d=l.toString();return ne(`/api/sectors/${o}${d?`?${d}`:""}`,{method:"DELETE",token:e,body:i})},getMachines(e,{unitId:o,status:i}={}){const l=new URLSearchParams;o&&l.set("unit_id",o),i&&l.set("status",i);const d=l.toString();return ne(`/api/machines${d?`?${d}`:""}`,{token:e})},getMachineDiagnostics(e,o){return ne(`/api/machines/${o}/diagnostics`,{token:e})},refreshMachineTelemetryNow(e,o){return ne(`/api/machines/${o}/refresh-telemetry`,{method:"POST",token:e})},deleteMachine(e,o,{permanent:i=!1}={}){return ne(`/api/machines/${o}${i?"?permanent=true":""}`,{method:"DELETE",token:e})},getAgentVersionInfo(){return ne("/api/agent/version")},updateMachineAgent(e,o){return ne(`/api/machines/${o}/update-agent`,{method:"POST",token:e})},updateAllAgents(e){return ne("/api/agent/update-all",{method:"POST",token:e})},getMessagesInbox(e,{filter:o,unitId:i,neighborhood:l,q:d,sort:p,limit:m}={}){const g=new URLSearchParams;o&&o!=="ALL"&&g.set("filter",o),i&&g.set("unit_id",String(i)),l&&g.set("neighborhood",l),d&&g.set("q",d),p&&g.set("sort",p),m&&g.set("limit",String(m));const x=g.toString();return ne(`/api/messages/inbox${x?`?${x}`:""}`,{token:e})},getMachineMessages(e,o){return ne(`/api/machines/${o}/messages`,{token:e})},sendMachineMessage(e,o,i){return ne(`/api/machines/${o}/messages`,{method:"POST",token:e,body:{message:i}})},ackMachineMessages(e,o){return ne(`/api/machines/${o}/messages/ack`,{method:"POST",token:e})},updateMachineLocation(e,o,{unitId:i,sectorId:l}){return ne(`/api/machines/${o}/location`,{method:"POST",token:e,body:{unit_id:i,sector_id:l}})},getTaskCatalog(e){return ne("/api/catalog/tasks",{token:e})},getApprovedPrinters(e,o,i){const l=new URLSearchParams;o&&l.set("unit_id",o),i&&l.set("machine_id",i);const d=l.toString()?`?${l.toString()}`:"";return ne(`/api/printers${d}`,{token:e})},dispatchAuthorizedTask(e,{machineId:o,taskCode:i,parameters:l,reason:d}){return ne("/api/command",{method:"POST",token:e,body:{machine_id:o,task_code:i,parameters:l,reason:d}})},getAlerts(e){return ne("/api/alerts",{token:e})},getPolicyCatalog(e){return ne("/api/policies/catalog",{token:e})},createPolicyCategory(e,o){return ne("/api/policies/categories",{method:"POST",token:e,body:o})},updatePolicyCategory(e,o,i){return ne(`/api/policies/categories/${encodeURIComponent(o)}`,{method:"PUT",token:e,body:i})},resetPolicyCategory(e,o){return ne(`/api/policies/categories/${encodeURIComponent(o)}/reset`,{method:"POST",token:e})},deletePolicyCategory(e,o){return ne(`/api/policies/categories/${encodeURIComponent(o)}`,{method:"DELETE",token:e})},getPolicies(e){return ne("/api/policies",{token:e})},createPolicy(e,o){return ne("/api/policies",{method:"POST",token:e,body:o})},updatePolicy(e,o,i){return ne(`/api/policies/${o}`,{method:"PUT",token:e,body:i})},deletePolicy(e,o){return ne(`/api/policies/${o}`,{method:"DELETE",token:e})},getMachineEffectivePolicy(e,o){return ne(`/api/machines/${o}/effective-policy`,{token:e})},getRemoteConfig(e){return ne("/api/remote/config",{token:e})},updateRemoteConfig(e,o){return ne("/api/remote/config",{method:"PUT",token:e,body:o})},async downloadTechnicianSetupScript(e){const o=await fetch(`${ks}/api/remote/technician-setup-script`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!o.ok){const m=await o.json().catch(()=>({})),g=new Error(m.error||`Falha ao baixar script (${o.status})`);throw g.status=o.status,g}const i=await o.text(),l=new Blob([i],{type:"text/plain;charset=utf-8"}),d=window.URL.createObjectURL(l),p=document.createElement("a");return p.href=d,p.download="pulso-remote-setup.cmd",document.body.appendChild(p),p.click(),p.remove(),window.URL.revokeObjectURL(d),{filename:"pulso-remote-setup.cmd",size:i.length}},getRemoteSessions(e,{machineId:o,limit:i=40}={}){const l=new URLSearchParams;o&&l.set("machine_id",String(o)),i&&l.set("limit",String(i));const d=l.toString();return ne(`/api/remote/sessions${d?`?${d}`:""}`,{token:e})},getMachineRemoteStatus(e,o){return ne(`/api/machines/${o}/remote-status`,{token:e})},startRemoteSession(e,o,{reason:i=""}={}){return ne(`/api/machines/${o}/remote-sessions`,{method:"POST",token:e,body:{reason:i}})},endRemoteSession(e,o){return ne(`/api/remote/sessions/${encodeURIComponent(o)}/end`,{method:"POST",token:e})},getRemoteRecordingStorage(e){return ne("/api/remote/recordings/storage",{token:e})},recompressRemoteRecordings(e,{limit:o=10}={}){return ne("/api/remote/recordings/recompress",{method:"POST",token:e,body:{limit:o}})},getRemoteSessionRecording(e,o){return ne(`/api/remote/sessions/${encodeURIComponent(o)}/recording`,{token:e})},async fetchRemoteRecordingFrameBlob(e,o,i){const l=await fetch(`${ks}/api/remote/sessions/${encodeURIComponent(o)}/recording/frames/${Number(i)}`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!l.ok){const d=await l.json().catch(()=>({})),p=new Error(d.error||`Falha ao carregar quadro #${i} (${l.status})`);throw p.status=l.status,p}return l.blob()},async fetchRemoteRecordingVideoBlob(e,o){const i=await fetch(`${ks}/api/remote/sessions/${encodeURIComponent(o)}/recording/video`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!i.ok){const l=await i.json().catch(()=>({})),d=new Error(l.error||`Falha ao carregar vídeo MP4 (${i.status})`);throw d.status=i.status,d}return i.blob()},verifyRemoteSessionRecording(e,o){return ne(`/api/remote/sessions/${encodeURIComponent(o)}/recording/verify`,{method:"POST",token:e})},auditRemoteRecordingExport(e,o,i="webm"){return ne(`/api/remote/sessions/${encodeURIComponent(o)}/recording/audit-export`,{method:"POST",token:e,body:{format:i}})},getNetworkDevices(e,{unitId:o,type:i,status:l,search:d}={}){const p=new URLSearchParams;o&&p.set("unitId",String(o)),i&&i!=="ALL"&&p.set("type",i),l&&l!=="ALL"&&p.set("status",l),d&&p.set("search",d);const m=p.toString()?`?${p.toString()}`:"";return ne(`/api/network/devices${m}`,{token:e})},getNetworkDeviceDetail(e,o,i=30){const l=i?`?days=${encodeURIComponent(String(i))}`:"";return ne(`/api/network/devices/${o}${l}`,{token:e})},getNetworkDevicePrintAudit(e,o,i=30){return ne(`/api/network/devices/${o}/print-audit?days=${encodeURIComponent(String(i))}`,{token:e})},createNetworkDevice(e,o){return ne("/api/network/devices",{method:"POST",token:e,body:o})},updateNetworkDevice(e,o,i){return ne(`/api/network/devices/${o}`,{method:"PATCH",token:e,body:i})},deleteNetworkDevice(e,o){return ne(`/api/network/devices/${o}`,{method:"DELETE",token:e})},probeNetworkDeviceNow(e,o){return ne(`/api/network/devices/${o}/probe-now`,{method:"POST",token:e})},getUnitProbeSettings(e,o){return ne(`/api/network/units/${o}/probe`,{token:e})},updateUnitProbeSettings(e,o,i){return ne(`/api/network/units/${o}/probe`,{method:"PUT",token:e,body:i})},getDiscoveredNetworkDevices(e,o){return ne(`/api/network/units/${o}/discovered`,{token:e})},triggerUnitNetworkDiscovery(e,o,i={}){return ne(`/api/network/units/${o}/discover`,{method:"POST",token:e,body:i})},getNetworkAlerts(e,{unitId:o,deviceId:i,status:l,limit:d}={}){const p=new URLSearchParams;o&&p.set("unitId",String(o)),i&&p.set("deviceId",String(i)),l&&p.set("status",l),d&&p.set("limit",String(d));const m=p.toString()?`?${p.toString()}`:"";return ne(`/api/network/alerts${m}`,{token:e})},acknowledgeNetworkAlert(e,o){return ne(`/api/network/alerts/${o}/ack`,{method:"POST",token:e})},getHealthThresholds(e){return ne("/api/settings/health-thresholds",{token:e})},updateHealthThresholds(e,o){return ne("/api/settings/health-thresholds",{method:"PUT",token:e,body:o})},getEnergyOverview(e,{days:o=30,unitId:i=null,assetScope:l="ALL"}={}){const d=new URLSearchParams;return d.set("days",String(o)),i&&i!=="ALL"&&d.set("unit_id",String(i)),l&&d.set("asset_scope",String(l)),ne(`/api/energy/overview?${d.toString()}`,{token:e})},getMachineEnergyDetail(e,o,i=30){return ne(`/api/energy/machines/${o}?days=${Number(i)||30}`,{token:e})},getEnergySettings(e){return ne("/api/energy/settings",{token:e})},updateEnergySettings(e,o){return ne("/api/energy/settings",{method:"PUT",token:e,body:o})},updateUnitEnergySettings(e,o,i){return ne(`/api/energy/units/${o}/settings`,{method:"PUT",token:e,body:i})},updateMachineEnergyCalibration(e,o,i){return ne(`/api/energy/machines/${o}/calibration`,{method:"PUT",token:e,body:i})},updateMachineChassisType(e,o,i){return ne(`/api/machines/${o}/chassis`,{method:"PUT",token:e,body:{chassis_type:i}})},updateNetworkDeviceEnergyCalibration(e,o,i){return ne(`/api/energy/network-devices/${o}/calibration`,{method:"PUT",token:e,body:i})},getExecutiveReport(e,{preset:o="30D",startDate:i=null,endDate:l=null,unitId:d=null,neighborhood:p=null}={}){const m=new URLSearchParams;return o&&m.set("preset",o),i&&m.set("start_date",i),l&&m.set("end_date",l),d&&d!=="ALL"&&m.set("unit_id",String(d)),p&&p!=="ALL"&&m.set("neighborhood",String(p)),ne(`/api/reports/executive?${m.toString()}`,{token:e})},async downloadExecutiveReportXlsx(e,{preset:o="30D",startDate:i=null,endDate:l=null,unitId:d=null,neighborhood:p=null,sections:m=["SLA","ENERGY","PRINTING","INVENTORY"]}={}){const g=new URLSearchParams;o&&g.set("preset",o),i&&g.set("start_date",i),l&&g.set("end_date",l),d&&d!=="ALL"&&g.set("unit_id",String(d)),p&&p!=="ALL"&&g.set("neighborhood",String(p)),Array.isArray(m)&&m.length>0&&g.set("sections",m.join(","));const x=await fetch(`${ks}/api/reports/executive/xlsx?${g.toString()}`,{method:"GET",headers:{Authorization:`Bearer ${e}`}});if(!x.ok){let J=`Falha ao gerar planilha Excel (${x.status})`;try{const oe=await x.json();oe!=null&&oe.error&&(J=oe.error)}catch{}throw new Error(J)}const H=await x.blob(),C=x.headers.get("Content-Disposition")||"",A=/filename="?([^"]+)"?/i.exec(C),O=A?A[1]:`pulso-rmm-relatorio-executivo-${new Date().toISOString().slice(0,10)}.xlsx`;return{blob:H,filename:O}},auditExecutiveReportExport(e,o){return ne("/api/reports/executive/audit-export",{method:"POST",token:e,body:o})},getPowerSchedules(e){return ne("/api/power/schedules",{token:e})},createPowerShutdownSchedule(e,o){return ne("/api/power/schedules",{method:"POST",token:e,body:o})},updatePowerShutdownSchedule(e,o,i){return ne(`/api/power/schedules/${o}`,{method:"PUT",token:e,body:i})},deletePowerShutdownSchedule(e,o){return ne(`/api/power/schedules/${o}`,{method:"DELETE",token:e})},bulkShutdownPower(e,o){return ne("/api/power/bulk-shutdown",{method:"POST",token:e,body:o})},wakeMachine(e,o){return ne(`/api/machines/${o}/wake`,{method:"POST",token:e})},simulateAgentHeartbeat({agentUuid:e,agentToken:o,inventory:i,metrics:l}){return ne("/api/heartbeat",{method:"POST",headers:{"X-Agent-Uuid":e,"X-Agent-Token":o},body:{agent_version:"1.0.0",inventory:i,metrics:l}})}};function Xy(e,o={}){const l=oc("/dashboard",{auth:{token:e},reconnection:!0});return o.onMachineUpdated&&l.on("machine:updated",o.onMachineUpdated),o.onMachineDeleted&&l.on("machine:deleted",o.onMachineDeleted),o.onAlertTriggered&&l.on("alert:triggered",o.onAlertTriggered),o.onTaskUpdated&&l.on("task:updated",o.onTaskUpdated),o.onAgentMessage&&l.on("agent:message",o.onAgentMessage),o.onAgentMessagesAck&&l.on("agent:messages_ack",o.onAgentMessagesAck),o.onAgentMessagesDelivered&&l.on("agent:messages_delivered",o.onAgentMessagesDelivered),o.onUnitsUpdated&&l.on("units:updated",o.onUnitsUpdated),o.onAuditCreated&&l.on("audit:created",o.onAuditCreated),o.onPoliciesUpdated&&l.on("policies:updated",o.onPoliciesUpdated),o.onPolicyMachineSynced&&l.on("policy:machine_synced",o.onPolicyMachineSynced),o.onRemoteConfigUpdated&&l.on("remote:config_updated",o.onRemoteConfigUpdated),o.onRemoteSessionUpdated&&l.on("remote:session_updated",o.onRemoteSessionUpdated),o.onRemoteMachineUpdated&&l.on("remote:machine_updated",o.onRemoteMachineUpdated),o.onNetworkDeviceUpdated&&l.on("network:device_updated",o.onNetworkDeviceUpdated),o.onNetworkDiscoveryCompleted&&l.on("network:discovery_completed",o.onNetworkDiscoveryCompleted),o.onNetworkAlert&&l.on("network:alert",o.onNetworkAlert),o.onNetworkProbeUpdated&&l.on("network:probe_updated",o.onNetworkProbeUpdated),o.onNetworkPrintUpdated&&l.on("network:print_updated",o.onNetworkPrintUpdated),o.onEnergyUpdated&&l.on("energy:updated",o.onEnergyUpdated),o.onPowerSchedulesUpdated&&l.on("power:schedules_updated",o.onPowerSchedulesUpdated),o.onMachineSoftwareUpdated&&l.on("machine:software_updated",o.onMachineSoftwareUpdated),o.onHealthThresholdsUpdated&&l.on("settings:health_thresholds_updated",o.onHealthThresholdsUpdated),o.onHardwareChanged&&l.on("inventory:hardware_changed",o.onHardwareChanged),o.onConnect&&l.on("connect",o.onConnect),o.onDisconnect&&l.on("disconnect",o.onDisconnect),l}function Ae({size:e=15,strokeWidth:o=1.65,children:i,...l}){return r.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:o,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...l,children:i})}function dc({size:e=24}){return r.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[r.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"6",fill:"#2D6A4F"}),r.jsx("path",{d:"M7.5 12.25H10.2L11.55 8.5L13.35 15.5L14.7 12.25H16.75",stroke:"#FFFFFF",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]})}function ld(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M12 5v14M5 12h14"})})}function sc(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 20h9"}),r.jsx("path",{d:"M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"})]})}function pc(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M3 6h18"}),r.jsx("path",{d:"M8 6V4h8v2"}),r.jsx("path",{d:"M19 6l-1 14H6L5 6"}),r.jsx("path",{d:"M10 11v6M14 11v6"})]})}function qr(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})}function ic(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M6 9l6 6 6-6"})})}function up(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M15 18l-6-6 6-6"})})}function Hd(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M9 18l6-6-6-6"})})}function Wh(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),r.jsx("path",{d:"M3 3v5h5"})]})}function Vh(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 3v12"}),r.jsx("path",{d:"M7 10l5 5 5-5"}),r.jsx("path",{d:"M5 20h14"})]})}function Ud(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 16V7"}),r.jsx("path",{d:"M8.5 10.5L12 7l3.5 3.5"}),r.jsx("path",{d:"M20 16.5A4.5 4.5 0 0 0 17.5 8h-1.26A6.5 6.5 0 1 0 4 14.5"})]})}function Gh(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),r.jsx("path",{d:"M16 17l5-5-5-5"}),r.jsx("path",{d:"M21 12H9"})]})}function dp(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"11",cy:"11",r:"7"}),r.jsx("path",{d:"M20 20l-3.5-3.5"})]})}function Jy(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"7"}),r.jsx("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3"})]})}function Jo(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M6 9V3h12v6"}),r.jsx("path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}),r.jsx("rect",{x:"6",y:"14",width:"12",height:"7",rx:"1"})]})}function fc(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M21 12a9 9 0 0 0-15.5-6.3L3 8"}),r.jsx("path",{d:"M3 3v5h5"}),r.jsx("path",{d:"M3 12a9 9 0 0 0 15.5 6.3L21 16"}),r.jsx("path",{d:"M21 21v-5h-5"})]})}function fi(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M3 12h4l2.5-7 5 14 2.5-7h4"})})}function Zy(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M4 17l6-6-6-6"}),r.jsx("path",{d:"M12 19h8"})]})}function e1(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M22 2L11 13"}),r.jsx("path",{d:"M22 2l-7 20-4-9-9-4 20-7z"})]})}function Zo(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"}),r.jsx("path",{d:"M12 9v4M12 17h.01"})]})}function t1(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 3l9 4.5-9 4.5-9-4.5L12 3z"}),r.jsx("path",{d:"M3 12l9 4.5 9-4.5"}),r.jsx("path",{d:"M3 16.5L12 21l9-4.5"})]})}function n1(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"}),r.jsx("circle",{cx:"7",cy:"7",r:"1.2",fill:"currentColor",stroke:"none"})]})}function r1(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M9 4v16"})]})}function kg(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),r.jsx("circle",{cx:"12",cy:"12",r:"3"})]})}function _g(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94"}),r.jsx("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"}),r.jsx("path",{d:"M14.12 14.12a3 3 0 1 1-4.24-4.24"}),r.jsx("path",{d:"M2 2l20 20"})]})}function hc(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),r.jsx("path",{d:"M9 12l2 2 4-4"})]})}function ba(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),r.jsx("path",{d:"M8 21h8M12 17v4"})]})}function ui(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2"}),r.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function sr(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M20 6L9 17l-5-5"})})}function mc(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),r.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}function _s(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})})}function vo(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 2v10"}),r.jsx("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"})]})}function pp(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M22 12H2"}),r.jsx("path",{d:"M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}),r.jsx("circle",{cx:"6",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"}),r.jsx("circle",{cx:"10",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"})]})}function Eg(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M5 12.55a11 11 0 0 1 14.08 0"}),r.jsx("path",{d:"M8.53 16.11a6 6 0 0 1 6.95 0"}),r.jsx("circle",{cx:"12",cy:"19.5",r:"0.9",fill:"currentColor",stroke:"none"})]})}function o1(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),r.jsx("rect",{x:"9.5",y:"9.5",width:"5",height:"5",rx:"0.5"}),r.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})}function Cg(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"}),r.jsx("path",{d:"M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"})]})}function es(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M12 7v5l3 2"})]})}function cd(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z"}),r.jsx("path",{d:"M9 4v14M15 6v14"})]})}function ud(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"5",y:"4",width:"14",height:"17",rx:"2"}),r.jsx("path",{d:"M9 4V2.8A1 1 0 0 1 10 2h4a1 1 0 0 1 1 1V4"}),r.jsx("path",{d:"M9 10h6M9 14h6M9 18h4"})]})}function qh(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),r.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]})}function Kh(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"3"}),r.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"})]})}function gw(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"9",cy:"7",r:"4"}),r.jsx("path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}),r.jsx("path",{d:"M16 3.13a4 4 0 0 1 0 7.75"})]})}function s1(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),r.jsx("path",{d:"M21 2l-9.6 9.6"}),r.jsx("path",{d:"M15.5 7.5l3 3L22 7l-3-3"})]})}function i1(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M5.6 5.6l12.8 12.8"})]})}function xw(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"1.5"}),r.jsx("path",{d:"M9 21v-4h6v4"}),r.jsx("path",{d:"M8 7h1.5M14.5 7H16M8 11h1.5M14.5 11H16"})]})}function a1(e){return r.jsxs(Ae,{...e,children:[r.jsx("polygon",{points:"7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"}),r.jsx("path",{d:"M12 8v4M12 16h.01"})]})}function Yh(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})}function l1(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M8.5 12.5l2.3 2.3 4.7-5.1"})]})}function Zi(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"2.5",y:"4.5",width:"19",height:"13",rx:"2"}),r.jsx("path",{d:"M8 20.5h8M12 17.5v3"})]})}function yw(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"6.5",y:"5",width:"3.5",height:"14",rx:"1"}),r.jsx("rect",{x:"14",y:"5",width:"3.5",height:"14",rx:"1"})]})}function bw(e){return r.jsx(Ae,{...e,children:r.jsx("polygon",{points:"7 5 19 12 7 19 7 5"})})}function vw(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"4"}),r.jsx("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"})]})}function ww(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})}function Qh(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M13 4h4a2 2 0 0 1 2 2v14"}),r.jsx("path",{d:"M2 20h20"}),r.jsx("path",{d:"M13 20V4.5a1 1 0 0 0-1.26-.97L5.74 5.1A1 1 0 0 0 5 6.07V20"}),r.jsx("circle",{cx:"10.2",cy:"12",r:"0.8",fill:"currentColor",stroke:"none"})]})}function c1(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M18 6L7 17l-5-5"}),r.jsx("path",{d:"M22 10l-7.5 7.5L13 16"})]})}function Sw(e){return r.jsxs(Ae,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07"}),r.jsx("path",{d:"M19.07 4.93a10 10 0 0 1 0 14.14"})]})}function jw(e){return r.jsxs(Ae,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M22 9l-6 6M16 9l6 6"})]})}function Nw(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M15 4v16"})]})}function Xh(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M4 7h16M4 12h16M4 17h16"})})}const u1=Na`
  0% { stroke-dashoffset: 36; }
  100% { stroke-dashoffset: 0; }
`,d1=k.div`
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
`,p1=k.section`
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
`,f1=k.header`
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
`,h1=k.div`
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
`,m1=k.div`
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
`,g1=k.div`
  display: grid;
  grid-template-columns: 164px 1fr 196px;
  align-items: center;
  gap: 0;

  @media (max-width: 1120px) {
    grid-template-columns: 146px 1fr 172px;
  }
`,x1=k.div`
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
`,y1=k.svg`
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
    animation: ${u1} 3.2s linear infinite;
  }
`,b1=k.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,dd=k.div`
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
`,v1=k.div`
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
`,w1=k.main`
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
`,S1=k.header`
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
`,j1=k.div`
  width: 100%;
  max-width: 380px;
  margin: auto;
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  gap: 22px;
`,N1=k.div`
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
`,k1=k.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Jh=k.div`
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
`,_1=k.button`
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
`,E1=k.div`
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
`;const C1=k.footer`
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
`;function $1({onAuthenticated:e,sessionNotice:o=""}){const[i,l]=w.useState(""),[d,p]=w.useState(""),[m,g]=w.useState(!1),[x,H]=w.useState(!1),[C,A]=w.useState(""),[O,J]=w.useState("checking"),oe=!1;w.useEffect(()=>{let q=!0;const E=new AbortController;return fetch("/api/health",{signal:E.signal}).then(I=>I.ok?I.json():Promise.reject(new Error("HTTP"))).then(I=>{q&&J((I==null?void 0:I.status)==="ok"?"ok":"down")}).catch(()=>{q&&J("down")}),()=>{q=!1,E.abort()}},[]);async function se(q){q.preventDefault(),A("");const E=i.trim();if(!E||!d){A("Informe seu e-mail e senha para continuar.");return}H(!0);try{await e(E,d)}catch(I){A((I==null?void 0:I.message)||"Não foi possível autenticar. Verifique e-mail e senha.")}finally{H(!1)}}const W=O==="ok"?{color:"#2D6A4F",label:"Serviço Pulso RMM operacional"}:O==="down"?{color:"#C81E1E",label:"Servidor de API indisponível no momento"}:{color:"#7B857F",label:"Verificando disponibilidade da API..."};return r.jsxs(d1,{children:[r.jsxs(p1,{"aria-label":"Visão geral do Pulso RMM",children:[r.jsxs(f1,{children:[r.jsxs("div",{className:"brand-left",children:[r.jsx(dc,{size:28}),r.jsx("span",{className:"brand-name",children:"Pulso RMM"})]}),r.jsx("span",{className:"brand-org",children:"Monitoramento & Gestão de Estações"})]}),r.jsxs(h1,{children:[r.jsxs("h1",{children:["Monitoramento de estações em tempo real."," ",r.jsx("span",{className:"muted",children:"Inventário, telemetria e suporte remoto."})]}),r.jsxs(m1,{role:"img","aria-label":"Esquema da arquitetura de telemetria entre a central Pulso RMM e estações monitoradas",children:[r.jsxs("div",{className:"topo-head",children:[r.jsx("span",{children:"Arquitetura de comunicação autenticada"}),r.jsx("span",{className:"topo-proto",children:"HMAC-SHA256 · OTA"})]}),r.jsxs(g1,{children:[r.jsxs(x1,{children:[r.jsx("span",{className:"hub-icon",children:r.jsx(hc,{size:17})}),r.jsx("div",{className:"hub-title",children:"Central TI"}),r.jsx("div",{className:"hub-sub",children:"API · Socket.io"})]}),r.jsxs(y1,{viewBox:"0 0 180 156",preserveAspectRatio:"none","aria-hidden":"true",children:[r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"base-line",d:"M 0 78 L 180 78"}),r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 130, 180 130"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 L 180 78",style:{animationDelay:"0.9s"}}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 130, 180 130",style:{animationDelay:"1.8s"}})]}),r.jsxs(b1,{children:[r.jsxs(dd,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(ba,{size:14})}),r.jsx("span",{children:"Recepção"})]}),r.jsx("span",{className:"ep-tag",children:"REC"})]}),r.jsxs(dd,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(ba,{size:14})}),r.jsx("span",{children:"Consultórios"})]}),r.jsx("span",{className:"ep-tag",children:"CONS"})]}),r.jsxs(dd,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(ba,{size:14})}),r.jsx("span",{children:"Farmácia"})]}),r.jsx("span",{className:"ep-tag",children:"FARM"})]})]})]})]})]}),r.jsxs(v1,{children:[r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Telemetria contínua"}),r.jsx("span",{className:"p-desc",children:"Agente Windows nativo em segundo plano sem interromper o atendimento."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Manutenção homologada"}),r.jsx("span",{className:"p-desc",children:"Catálogo de tarefas assinadas por estação e atualizações SHA-256."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Auditoria e LGPD"}),r.jsx("span",{className:"p-desc",children:"Controle por perfil técnico com registro completo das operações."})]})]})]}),r.jsxs(w1,{"aria-label":"Autenticação do painel Pulso RMM",children:[r.jsxs(S1,{children:[r.jsx(dc,{size:28}),r.jsxs("div",{children:[r.jsx("div",{className:"m-title",children:"Pulso RMM"}),r.jsx("div",{className:"m-sub",children:"Monitoramento & Gestão de Estações"})]})]}),r.jsxs(j1,{children:[r.jsxs(N1,{children:[r.jsx("h2",{children:"Entrar no painel"}),r.jsx("p",{children:"Use sua conta autorizada pela equipe de TI."})]}),(C||o)&&r.jsxs(E1,{role:"alert",children:[r.jsx("span",{className:"err-icon",children:r.jsx(Zo,{size:16})}),r.jsx("span",{children:C||o})]}),r.jsxs(k1,{onSubmit:se,noValidate:!0,children:[r.jsxs(Jh,{children:[r.jsx("label",{htmlFor:"rmm-login-email",children:"E-mail"}),r.jsx("div",{className:"input-box",children:r.jsx("input",{id:"rmm-login-email",type:"email",autoComplete:"username",placeholder:"nome@dominio.com",value:i,onChange:q=>l(q.target.value),disabled:x,required:!0})})]}),r.jsxs(Jh,{$hasToggle:!0,children:[r.jsx("label",{htmlFor:"rmm-login-password",children:"Senha"}),r.jsxs("div",{className:"input-box",children:[r.jsx("input",{id:"rmm-login-password",type:m?"text":"password",autoComplete:"current-password",placeholder:"Digite sua senha",value:d,onChange:q=>p(q.target.value),disabled:x,required:!0}),r.jsx("button",{type:"button",className:"pw-toggle",onClick:()=>g(q=>!q),"aria-label":m?"Ocultar senha":"Exibir senha","aria-pressed":m,disabled:x,children:m?r.jsx(_g,{size:17}):r.jsx(kg,{size:17})})]})]}),r.jsx(_1,{type:"submit",disabled:x,children:x?"Validando credenciais...":"Entrar no painel"})]}),oe]}),r.jsxs(C1,{children:[r.jsxs("div",{className:"health-row",children:[r.jsx("span",{className:"health-dot",style:{background:W.color}}),r.jsx("span",{children:W.label})]}),r.jsx("p",{className:"audit-line",children:"Sessões, comandos remotos e alterações de infraestrutura são registrados em trilha de auditoria conforme a LGPD."})]})]})]})}const Zh=86400,R1=180,I1=[{id:"ALL",label:"Todos"},{id:"ONLINE",label:"Online"},{id:"WARNING",label:"Atenção"},{id:"CRITICAL",label:"Crítico"},{id:"OFFLINE",label:"Offline"},{id:"OFFLINE_24H",label:"Offline >24h"},{id:"IDLE",label:"Ociosos"},{id:"MESSAGES",label:"Mensagens"}],Et={NORMAL:{key:"NORMAL",accent:"#2D6A4F",beacon:"#2D6A4F",text:"#1B4332",bg:"rgba(255, 255, 255, 0.88)",pillBg:"rgba(45, 106, 79, 0.10)",border:"rgba(30, 36, 32, 0.13)",emissive:1.35},WARNING:{key:"WARNING",accent:"#B45309",beacon:"#D97706",text:"#92400E",bg:"rgba(255, 252, 245, 0.96)",pillBg:"rgba(180, 83, 9, 0.11)",border:"rgba(180, 83, 9, 0.36)",emissive:1.85},CRITICAL:{key:"CRITICAL",accent:"#C81E1E",beacon:"#DC2626",text:"#991B1B",bg:"rgba(255, 250, 250, 0.97)",pillBg:"rgba(200, 30, 30, 0.11)",border:"rgba(200, 30, 30, 0.42)",emissive:2.3},OFFLINE:{key:"OFFLINE",accent:"#64748B",beacon:"#475569",text:"#475569",bg:"rgba(248, 250, 252, 0.91)",pillBg:"rgba(100, 116, 139, 0.11)",border:"rgba(100, 116, 139, 0.28)",emissive:0},OFFLINE_24H:{key:"OFFLINE_24H",accent:"#C2410C",beacon:"#EA580C",text:"#9A3412",bg:"rgba(255, 248, 241, 0.97)",pillBg:"rgba(234, 88, 12, 0.13)",border:"rgba(234, 88, 12, 0.48)",emissive:0}},kw="#2563EB",ma="#0F766E",_w="#475569",$g={DESKTOP:"Desktop",LAPTOP:"Notebook",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",SERVER:"Servidor",UNKNOWN:"Desktop"},A1=[{value:"DESKTOP",label:"Desktop"},{value:"LAPTOP",label:"Notebook"},{value:"MINI_PC",label:"Mini PC"},{value:"ALL_IN_ONE",label:"All-in-One"},{value:"SERVER",label:"Servidor"}];function ac(e={}){const o=String((e==null?void 0:e.inferred_chassis)||(e==null?void 0:e.chassis_type)||"").trim().toUpperCase().replace(/[\s-]+/g,"_");if(o&&o!=="UNKNOWN"&&$g[o])return o;if(Number(e==null?void 0:e.battery_present)===1||(e==null?void 0:e.battery_present)===!0)return"LAPTOP";const i=`${(e==null?void 0:e.manufacturer)||""} ${(e==null?void 0:e.model)||""} ${(e==null?void 0:e.cpu_model)||""}`.toLowerCase();return/\b(poweredge|proliant|thinksystem|primergy|server|xeon)\b/.test(i)?"SERVER":/\b(all[- ]?in[- ]?one|aio|optiplex\s*\d{3,4}\s*aio|proone|thinkcentre\s*neo\s*\d+a)\b/.test(i)?"ALL_IN_ONE":/\b(micro|tiny|mini\b|mff|dm\b|nuc|elitedesk\s*\d+\s*mini|prodesk\s*\d+\s*mini|optiplex\s*\d+\s*micro|thinkcentre\s*m\d+q)\b/.test(i)?"MINI_PC":/\b(latitude|thinkpad|ideapad|inspiron\s*1[34567]|vostro\s*3[45]|probook|elitebook|pavilion\s*1|book|notebook|laptop|vivobook|zenbook|aspire\s*[357]|galaxy\s*book)\b/.test(i)||/\bi[3579]-\d{4,5}[upy]\b|\bryzen\s*[3579]\s*\d{4}[uh]\b/i.test(String((e==null?void 0:e.cpu_model)||""))?"LAPTOP":"DESKTOP"}function em(e){const o=typeof e=="string"?String(e).trim().toUpperCase().replace(/[\s-]+/g,"_"):ac(e);return $g[o]||"Desktop"}const T1=[2,4,6,8,12,16,20,24,32,40,48,64,96,128,256];function P1(e={}){const o=Number((e==null?void 0:e.ram_total_mb)||0),i=o>0?o/1024:Number((e==null?void 0:e.ram_total_gb)||0);if(!Number.isFinite(i)||i<=0)return 0;for(const l of T1)if(i<=l+.25)return l;return Math.ceil(i/2)*2}function pd(e){const o=Math.max(0,Math.floor(Number(e||0)));if(o<60)return"<1M";const i=Math.floor(o/60);if(i<60)return`${i}M`;const l=Math.floor(i/60);return l<48?`${l}H`:`${Math.floor(l/24)}D`}function Ew(e,o=14){const i=String(e||"ESTAÇÃO").trim();if(i.length<=o)return i;const l=i.match(/([-_]?\d{1,3})$/);if(l&&l[1].length<=4){const d=l[1],p=Math.max(5,o-d.length-1);return`${i.slice(0,p)}…${d}`}return`${i.slice(0,o-1)}…`}function Rg(e,o=Date.now()){const i=["NORMAL","WARNING","CRITICAL","OFFLINE"].includes(e==null?void 0:e.health_status)?e.health_status:"NORMAL",l=i==="OFFLINE",d=e!=null&&e.last_seen_at?Date.parse(e.last_seen_at):NaN,p=Number.isFinite(d),m=l&&p?Math.max(0,Math.floor((o-d)/1e3)):null,g=!!(l&&p&&m>=Zh),x=rp(e==null?void 0:e.agent_version,"2.3.0"),H=e==null?void 0:e.idle_seconds,C=!l&&!x&&H!==null&&H!==void 0&&Number.isFinite(Number(H)),A=C?Math.max(0,Math.floor(Number(H))):null,O=!!(C&&A>=R1),J=!!(C&&A>=Zh),oe=Math.max(0,Math.floor(Number((e==null?void 0:e.pending_messages_count)||0))),se=g?"OFFLINE_24H":i,W=Et[se]||Et.NORMAL;let q="ONLINE",E="ONLINE";if(i==="CRITICAL")q="CRÍTICO",E="CRÍTICO";else if(i==="WARNING")q="ATENÇÃO",E="ATENÇÃO";else if(l)if(p){const pe=pd(m);q=`OFFLINE · ${pe}`,E=g?`OFF · ${pe}`:`OFFLINE · ${pe}`}else q="OFFLINE",E="OFFLINE";else O&&(q="ONLINE · OCIOSO",E="OCIOSO");let I=15;return i==="CRITICAL"?I=90:g?I=72:i==="WARNING"?I=58:l?I=34:O&&(I=24),oe>0&&(I+=50+Math.min(20,oe*4)),{rawHealth:i,visualKey:se,visual:W,isOnline:!l,isOffline:l,isOffline24h:g,hasValidLastSeen:p,offlineSeconds:m,offlineDurationShort:l&&p?pd(m):null,hasReliableIdle:C,idleSeconds:A,idleDurationShort:C&&A>=60?pd(A):null,isOnlineIdle:O,isIdle24h:J,pendingMessages:oe,statusLabel:q,compactStatusLabel:E,priority:I}}function M1(e,o="ALL",i=Date.now()){if(!o||o==="ALL")return!0;const l=Rg(e,i);switch(o){case"ONLINE":return l.isOnline;case"WARNING":return l.rawHealth==="WARNING";case"CRITICAL":return l.rawHealth==="CRITICAL";case"OFFLINE":return l.isOffline;case"OFFLINE_24H":return l.isOffline24h;case"IDLE":return l.isOnlineIdle;case"MESSAGES":return l.pendingMessages>0;default:return!0}}function z1(e=[],o=Date.now()){const i={total:0,online:0,normal:0,warning:0,critical:0,offline:0,offline24h:0,idle:0,supportsIdleCount:0,withMessages:0,totalPendingMessages:0};for(const l of e){const d=Rg(l,o);i.total+=1,d.isOnline&&(i.online+=1),d.rawHealth==="NORMAL"?i.normal+=1:d.rawHealth==="WARNING"?i.warning+=1:d.rawHealth==="CRITICAL"?i.critical+=1:d.rawHealth==="OFFLINE"&&(i.offline+=1),d.isOffline24h&&(i.offline24h+=1),d.hasReliableIdle&&(i.supportsIdleCount+=1),d.isOnlineIdle&&(i.idle+=1),d.pendingMessages>0&&(i.withMessages+=1,i.totalPendingMessages+=d.pendingMessages)}return i}const tm=[{id:"DIAG",label:"Diagnóstico"},{id:"MAINT",label:"Manutenção"},{id:"SYSTEM",label:"Sistema e periféricos"}],L1={SYNC_TELEMETRY_NOW:{group:"DIAG",label:"Coletar telemetria",subtitle:"Atualiza CPU, RAM, disco e temperatura",Icon:fi},COLLECT_NETWORK_DIAG:{group:"DIAG",label:"Diagnóstico de rede",subtitle:"IPv4, gateway, DNS e latência local",Icon:Eg},CHECK_DISK_HEALTH:{group:"DIAG",label:"Saúde do disco",subtitle:"Integridade física SMART e volume C:",Icon:pp},LIST_TOP_PROCESSES:{group:"DIAG",label:"Top processos",subtitle:"Processos com maior uso de CPU e RAM",Icon:o1},RESTART_SPOOLER:{group:"MAINT",label:"Reiniciar spooler",subtitle:"Destrava o serviço e a fila de impressão",Icon:Jo},CLEAR_TEMP_CACHE:{group:"MAINT",label:"Limpar temporários",subtitle:"Remove cache obsoleto sem tocar arquivos",Icon:Cg},FLUSH_DNS_WINSOCK:{group:"MAINT",label:"Limpar cache DNS",subtitle:"Renova a tabela de resolução de nomes",Icon:fc},UPDATE_AGENT:{group:"SYSTEM",label:"Atualizar agente (OTA)",subtitle:"Baixa, valida SHA-256 e atualiza em silêncio",Icon:Ud},INSTALL_APPROVED_PRINTER:{group:"SYSTEM",label:"Instalar impressora",subtitle:"Mapeia impressora de rede homologada",Icon:Jo},REBOOT_WORKSTATION:{group:"SYSTEM",label:"Reiniciar estação",subtitle:"Aviso de 30s na tela antes de reiniciar",Icon:vo},SHUTDOWN_WORKSTATION:{group:"SYSTEM",label:"Desligar estação",subtitle:"Aviso na tela antes de desligar (Admin N2)",Icon:vo}};function ea(e){const o=L1[e==null?void 0:e.code];return o||{group:(e==null?void 0:e.riskLevel)==="HIGH"?"SYSTEM":"MAINT",label:fe((e==null?void 0:e.title)||(e==null?void 0:e.code)||"Tarefa remota"),subtitle:fe((e==null?void 0:e.description)||"Comando remoto homologado"),Icon:Zy}}const O1=Na`
  from { opacity: 0; }
  to { opacity: 1; }
`,F1=Na`
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,fp=Na`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.82); }
`,D1={NORMAL:"Online",WARNING:"Atenção",CRITICAL:"Crítico",OFFLINE:"Offline"};function nm(e){const o=String(e||"2.3.0").trim(),i=o.match(/(\d+\.\d+(?:\.\d+)?)/);return i?`v${i[1]}`:`v${o}`}function Ol(e,o=80,i=92){return e>=i?de.colors.status.CRITICAL:e>=o?de.colors.status.WARNING:de.colors.textPrimary}function Fl(e,o=80,i=92,l=de.colors.brandPrimary){return e>=i?de.colors.status.CRITICAL:e>=o?de.colors.status.WARNING:l}const rm=k.aside`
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
`,om=k.header`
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
`,B1=k.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`,H1=k.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
`,sm=k.span`
  font-family: ${({theme:e})=>e.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.72rem;
  font-weight: 600;
  color: ${({theme:e})=>e.colors.textSecondary};
  white-space: nowrap;
`,im=k.span`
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
`,U1=k.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
`,go=k.button`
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
`,am=k.h2`
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: ${({theme:e})=>e.colors.textPrimary};
  line-height: 1.18;
  word-break: break-word;

  @media (max-height: 700px) {
    font-size: 1.06rem;
  }
`,lm=k.div`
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
`,cm=k.button`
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
`,W1=k.select`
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
`,V1=k.div`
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
`,G1=k.div`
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
`,q1=k.div`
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
`,fd=k.button`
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
`,K1=k.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`,Y1=k.div`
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
`,Dl=k.button`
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
`,Q1=k.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 10px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,hd=k.footer`
  flex-shrink: 0;
  padding: 8px 16px 10px;
  border-top: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurface};
`,X1=k.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding-bottom: 9px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
`,Bl=k.div`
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
`,J1=k.div`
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
`,Z1=k.dl`
  display: flex;
  flex-direction: column;
  margin: 0;
`,Gr=k.div`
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
`,md=k.button`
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
`,eb=k.div`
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
`,tb=k.button`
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
`,um=k.div`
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
`,dm=k.div`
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
`,nb=k.div`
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
`,rb=k.div`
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
`,ob=k.div`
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
`,sb=k.div`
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
`,ib=k.div`
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
`,pm=k.button`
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
`,ab=k.section`
  display: flex;
  flex-direction: column;
  gap: 3px;
`,lb=k.div`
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
`,cb=k.div`
  display: flex;
  flex-direction: column;
`,ub=k.button`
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
      animation: ${fp} 1.1s ease-in-out infinite;
    }
  }

  .act-chev {
    color: ${({theme:e})=>e.colors.textMuted};
    display: inline-flex;
    transition: transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1), color 150ms ease;
  }
`,db=k.div`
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
    animation: ${({$pulsing:e})=>e?fp:"none"} 1.2s ease-in-out infinite;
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
`,pb=k.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 180px;
`,ta=k.div`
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
`,fb=k.div`
  display: flex;
  flex-direction: column;
  align-items: ${({$fromTi:e})=>e?"flex-end":"flex-start"};
`,hb=k.div`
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
`,mb=k.form`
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
`,na=k.div`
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
  animation: ${O1} 160ms ease-out;
`,ra=k.div`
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
  animation: ${F1} 190ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,oa=k.div`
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
`,sa=k.div`
  width: 36px;
  height: 36px;
  border-radius: 9px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${({$tone:e,theme:o})=>e==="danger"?"rgba(200, 30, 30, 0.09)":e==="warning"?"rgba(180, 83, 9, 0.1)":o.colors.brandPrimarySubtle};
  color: ${({$tone:e,theme:o})=>e==="danger"?o.colors.status.CRITICAL:e==="warning"?o.colors.status.WARNING:o.colors.brandPrimary};
`,gb=k.ol`
  list-style: none;
  margin: 0;
  padding: 9px 12px;
  border-radius: 9px;
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
`,gd=k.li`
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
    animation: ${({$state:e})=>e==="active"?fp:"none"} 1.25s ease-in-out infinite;
  }

  .st-lbl {
    font-size: 0.72rem;
    font-weight: ${({$state:e})=>e==="pending"?500:600};
    color: ${({$state:e,theme:o})=>e==="error"?o.colors.status.CRITICAL:e==="pending"?o.colors.textMuted:o.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,xd=k.div`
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
`,fm=k.div`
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
`,xb=k.dl`
  margin: 0;
  padding: 4px 14px;
  border-radius: 9px;
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  max-height: 260px;
  overflow-y: auto;
`,yb=k.div`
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
`,bb=k.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  max-height: 260px;
  overflow-y: auto;
`,vb=k.label`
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
`,Ko=k.div`
  padding: 10px 12px;
  border-radius: 0 8px 8px 0;
  border-left: 3px solid
    ${({$tone:e,theme:o})=>e==="danger"?o.colors.status.CRITICAL:e==="ok"||e==="brand"?o.colors.brandPrimary:o.colors.status.WARNING};
  background: ${({$tone:e})=>e==="danger"?"rgba(200, 30, 30, 0.06)":e==="ok"||e==="brand"?"rgba(45, 106, 79, 0.08)":"rgba(180, 83, 9, 0.07)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":e==="ok"||e==="brand"?"#166534":"#92400E"};
  font-size: 0.79rem;
  line-height: 1.48;
`,ri=k.div`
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
`,jn=k.button`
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
`;function ia(e,o=!0){const i=Math.max(0,Math.floor(Number(e||0)));if(i<60)return`${i}s`;const l=Math.floor(i/60),d=i%60;if(l<60)return o&&d>0?`${l}m ${d}s`:`${l} min`;const p=Math.floor(l/60),m=l%60;if(p<24)return m>0?`${p}h ${m}m`:`${p}h`;const g=Math.floor(p/24),x=p%24;return x>0?`${g}d ${x}h`:`${g} dia(s)`}function wb(e){const o=fe(e||"").trim();if(!o)return{structured:!1,items:[],message:""};const i=o.split("|").map(p=>p.trim()).filter(Boolean),l=[];let d=i.length>=2;for(const p of i){const m=p.indexOf(":");m>0&&m<36&&m<p.length-1?l.push({label:p.slice(0,m).trim(),value:p.slice(m+1).trim()}):d=!1}return d&&l.length>=2?{structured:!0,items:l,message:o}:{structured:!1,items:[],message:o}}function hm(e){return e==="FAILED"?{label:"Falha",tone:"danger",color:de.colors.status.CRITICAL,bg:de.colors.statusBg.CRITICAL,lead:"A tarefa retornou erro durante a execução"}:e==="EXPIRED"?{label:"Expirado",tone:"danger",color:de.colors.status.CRITICAL,bg:de.colors.statusBg.CRITICAL,lead:"Tempo limite atingido sem resposta do agente"}:e==="RUNNING"?{label:"Executando",tone:"brand",color:de.colors.brandPrimary,bg:"rgba(45, 106, 79, 0.1)",lead:"Enviando ordem assinada ao agente Windows"}:e==="DISPATCHED"||e==="PENDING"?{label:"Na fila do agente",tone:"warning",color:de.colors.status.WARNING,bg:de.colors.statusBg.WARNING,lead:"Aguardando retorno real do equipamento"}:{label:"Concluído",tone:"ok",color:de.colors.status.NORMAL,bg:de.colors.statusBg.NORMAL,lead:"Execução concluída com sucesso"}}function Sb({telemetryHistory:e=[]}){const o=Array.isArray(e)&&e.length>=2,{cpuPath:i,cpuAreaPath:l,ramPath:d,lastCpuPt:p}=w.useMemo(()=>{if(!o)return{cpuPath:"",cpuAreaPath:"",ramPath:"",lastCpuPt:null};const m=e.slice(0,14).reverse(),g=400,x=36,H=(g-6)/Math.max(1,m.length-1),C=W=>m.map((q,E)=>{const I=Math.min(100,Math.max(0,Number(q[W]||0)));return{x:Number((E*H+2).toFixed(1)),y:Number((x-I/100*(x-8)-4).toFixed(1))}}),A=C("cpu_usage_pct"),O=C("ram_usage_pct"),J=W=>W.map((q,E)=>`${E===0?"M":"L"}${q.x},${q.y}`).join(" "),oe=J(A),se=`${oe} L${A[A.length-1].x},${x} L${A[0].x},${x} Z`;return{cpuPath:oe,cpuAreaPath:se,ramPath:J(O),lastCpuPt:A[A.length-1]}},[o,e]);return r.jsxs(J1,{children:[r.jsxs("div",{className:"spark-head",children:[r.jsxs("span",{children:["Histórico de uso (",e.length,")"]}),r.jsxs("div",{className:"spark-legend",children:[r.jsxs("span",{children:[r.jsx("i",{style:{background:de.colors.brandPrimary}})," CPU"]}),r.jsxs("span",{children:[r.jsx("i",{style:{background:de.colors.status.OFFLINE}})," RAM"]})]})]}),o?r.jsxs("svg",{width:"100%",height:"36",viewBox:"0 0 400 36",preserveAspectRatio:"xMidYMid meet",children:[r.jsx("defs",{children:r.jsxs("linearGradient",{id:"pulsoCpuGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[r.jsx("stop",{offset:"0%",stopColor:"#2D6A4F",stopOpacity:"0.2"}),r.jsx("stop",{offset:"100%",stopColor:"#2D6A4F",stopOpacity:"0.01"})]})}),r.jsx("line",{x1:"0",y1:"12",x2:"400",y2:"12",stroke:"rgba(30,36,32,0.06)"}),r.jsx("line",{x1:"0",y1:"24",x2:"400",y2:"24",stroke:"rgba(30,36,32,0.06)"}),r.jsx("path",{d:l,fill:"url(#pulsoCpuGrad)"}),r.jsx("path",{d,fill:"none",stroke:"#64748B",strokeWidth:"1.4",strokeDasharray:"3 2"}),r.jsx("path",{d:i,fill:"none",stroke:"#2D6A4F",strokeWidth:"1.9"}),p&&r.jsx("circle",{cx:p.x,cy:p.y,r:"3",fill:"#2D6A4F"})]}):r.jsx("span",{className:"spark-empty",children:"Aguardando ao menos 2 leituras reais para traçar a série temporal."})]})}const jb=["Suporte ao usuário","Configuração de impressora","Verificação de rede / internet","Manutenção preventiva"];function mm(e){if(!e||e.require_session_reason===void 0||e.require_session_reason===null)return!0;const o=e.require_session_reason;if(typeof o=="boolean")return o;if(typeof o=="string"){const i=o.trim().toLowerCase();return i==="true"||Number(i)===1}return!!Number(o)}function Hl(e){const o=String(e||"").replace(/\s+/g,"");return o?/^\d{9}$/.test(o)?`${o.slice(0,3)} ${o.slice(3,6)} ${o.slice(6)}`:o:"—"}function Nb({token:e=null,diagnostics:o,units:i=[],chatMessages:l=[],taskCatalog:d=[],currentUser:p,requestedTab:m=null,policySyncNonce:g=0,remoteSyncNonce:x=0,energySyncNonce:H=0,softwareSyncNonce:C=0,healthThresholds:A=null,onManageMachinePolicies:O=null,onOpenRemoteSettings:J=null,onOpenMachineAudit:oe=null,onDispatchTask:se,onLoadPrinters:W,onRefreshTelemetryNow:q,onUpdateMachineAgent:E,onSendMessage:I,onAckMessages:pe=null,onUpdateLocation:Q,onDeleteMachine:he,onFocusCamera:ie,onClose:Se=null}){var xr,Qn,ro,Ke,oo,st,Fr,Gt,os,Te,Cn,yr,fn;const[b,Be]=w.useState(null),[ge,je]=w.useState(null),[D,ae]=w.useState(null),[ze,Re]=w.useState(""),[be,T]=w.useState(null),[V,X]=w.useState(!1),[S,B]=w.useState({idle:"",active:""}),[Ne,me]=w.useState(!1),[Me,xe]=w.useState(!1),[K,ce]=w.useState({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),[Pe,F]=w.useState(!1),[Ye,Ze]=w.useState(""),[vt,Tt]=w.useState(!1),[Xt,ut]=w.useState(null),[Qe,Ct]=w.useState(null),[Ut,Jt]=w.useState(null),[Wt,bn]=w.useState("ALL"),[at,_n]=w.useState(!1),[Xe,Vt]=w.useState("DIAG"),[Pt,cn]=w.useState({loading:!1,items:[],updatedAt:null,loadedMachineId:null,error:""}),[Zt,Rt]=w.useState(""),[wt,Wn]=w.useState("ALL"),[lr,Ar]=w.useState(!1),[Mt,cr]=w.useState(null),[Tr,Qr]=w.useState(Date.now()),[et,Y]=w.useState(null),[Ue,ot]=w.useState({open:!1,task:null,reason:"",delaySeconds:60,hostVerify:"",error:""}),[So,en]=w.useState({busy:!1,okText:"",errText:""}),[Pr,Vn]=w.useState(!1),ur=w.useRef(null),Mr=w.useRef(null),dr=w.useRef(null),zr=w.useRef(0),Xr=w.useRef(0);function Gn(){Xr.current=zr.current,Ct(null)}w.useEffect(()=>{const j=setInterval(()=>Qr(Date.now()),1e3);return()=>clearInterval(j)},[]);const St=((xr=o==null?void 0:o.machine)==null?void 0:xr.id)||null;w.useEffect(()=>{en({busy:!1,okText:"",errText:""})},[St]),w.useEffect(()=>{if(!e||!St){je(null);return}let j=!1;return Ie.getMachineEffectivePolicy(e,St).then(z=>{j||je(z||null)}).catch(()=>{j||je(null)}),()=>{j=!0}},[e,St,g]),w.useEffect(()=>{if(!e||!St){T(null),X(!1);return}let j=!1;return Ie.getMachineEnergyDetail(e,St,30).then(z=>{var re,ke;j||(T(z||null),B({idle:((re=z==null?void 0:z.calibration)==null?void 0:re.custom_idle_watts)!=null?String(z.calibration.custom_idle_watts):"",active:((ke=z==null?void 0:z.calibration)==null?void 0:ke.custom_active_watts)!=null?String(z.calibration.custom_active_watts):""}))}).catch(()=>{j||T(null)}),()=>{j=!0}},[e,St,H]),w.useEffect(()=>{if(!e||!St){ae(null),Re("");return}let j=!1;return Re(""),Ie.getMachineRemoteStatus(e,St).then(z=>{j||(ae(z||null),Re(""),z&&!z.active_session&&ce(re=>re.open&&re.step==="ACTIVE"&&!re.busy?(ut({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),{open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}):re))}).catch(z=>{j||(ae(null),Re((z==null?void 0:z.message)||"Não foi possível consultar o status do acesso remoto."))}),()=>{j=!0}},[e,St,x]),w.useEffect(()=>{ce({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1})},[St]),w.useEffect(()=>{if(K.open&&K.step==="CONFIRM"){const j=setTimeout(()=>{var z;try{(z=Mr.current)==null||z.focus()}catch{}},40);return()=>clearTimeout(j)}},[K.open,K.step]);async function zn(){if(!(!e||!St))try{const j=await Ie.getMachineRemoteStatus(e,St);ae(j||null),Re("")}catch(j){Re((j==null?void 0:j.message)||"Não foi possível consultar o status do acesso remoto.")}}async function qn(j){var ke,De,Le;if(j&&j.preventDefault&&j.preventDefault(),!e||!St)return;const z=mm(D),re=K.reason.trim();if(z&&re.length<5){ce(ue=>({...ue,error:"Informe o motivo ou número do chamado (mínimo 5 caracteres) para iniciar o acesso remoto — ou selecione um atalho rápido abaixo."}));try{(ke=Mr.current)==null||ke.focus()}catch{}return}ce(ue=>({...ue,busy:!0,error:""}));try{const ue=await Ie.startRemoteSession(e,St,{reason:re});if(ce(We=>({...We,open:!0,step:"ACTIVE",busy:!1,error:"",session:ue.session||null,connection:ue.connection||null,showPassword:!1,copiedPass:!1})),zn(),(De=ue==null?void 0:ue.connection)!=null&&De.launch_uri&&typeof window<"u"&&!((Le=window.navigator)!=null&&Le.webdriver))try{const We=document.createElement("iframe");We.style.display="none",We.src=ue.connection.launch_uri,document.body.appendChild(We),setTimeout(()=>{try{We.remove()}catch{}},2500)}catch{}}catch(ue){ce(We=>({...We,busy:!1,error:ue.message}))}}async function Jr(j){if(!(!e||!j)){ce(z=>({...z,ending:!0,error:""}));try{await Ie.endRemoteSession(e,j),ae(z=>z&&{...z,active_session:null}),ce({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),ut({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),zn()}catch(z){ce(re=>({...re,ending:!1,error:z.message}))}}}w.useEffect(()=>()=>{dr.current&&clearTimeout(dr.current)},[]);const pr=!!(Qe||et!=null&&et.open||Ue.open||Pr||K.open);w.useEffect(()=>{if(!pr)return;function j(z){z.key==="Escape"&&(Qe?Gn():K.open?ce(re=>({...re,open:!1})):et!=null&&et.open?Y(null):Ue.open?ot({open:!1,task:null}):Pr&&Vn(!1))}return window.addEventListener("keydown",j),()=>window.removeEventListener("keydown",j)},[pr,Qe,et==null?void 0:et.open,Ue.open,Pr]),w.useEffect(()=>{Xe==="CHAT"&&ur.current&&(ur.current.scrollTop=ur.current.scrollHeight)},[l.length,Xe]);const vn=((Qn=o==null?void 0:o.machine)==null?void 0:Qn.id)||null,fr=Math.max(0,Number(((ro=o==null?void 0:o.machine)==null?void 0:ro.pending_messages_count)||0)),ts=w.useRef("");w.useEffect(()=>{Ar(!1),Jt(null),Rt(""),Wn("ALL"),ts.current=""},[vn]),w.useEffect(()=>{if(!e||!vn||at||Xe!=="SOFTWARE")return;let j=!1;return cn(z=>({...z,loading:z.loadedMachineId!==vn||z.items.length===0,error:""})),Ie.getMachineSoftware(e,vn).then(z=>{j||cn({loading:!1,items:Array.isArray(z==null?void 0:z.items)?z.items:[],updatedAt:(z==null?void 0:z.software_updated_at)||null,loadedMachineId:vn,error:""})}).catch(z=>{j||cn(re=>({...re,loading:!1,loadedMachineId:vn,error:(z==null?void 0:z.message)||"Não foi possível carregar os programas instalados."}))}),()=>{j=!0}},[e,vn,Xe,at,C,(Ke=o==null?void 0:o.machine)==null?void 0:Ke.software_count,(oo=o==null?void 0:o.machine)==null?void 0:oo.software_updated_at]),w.useEffect(()=>{if(Xe!=="CHAT"||at||!vn||fr<=0||!pe||(p==null?void 0:p.role)==="VIEWER")return;const j=`${vn}:${fr}:${l.length}`;ts.current!==j&&(ts.current=j,pe(vn))},[Xe,at,vn,fr,l.length,pe,p==null?void 0:p.role]),w.useEffect(()=>{m!=null&&m.tab&&["DIAG","SOFTWARE","ACTIONS","CHAT"].includes(m.tab)&&(Vt(m.tab),_n(!1))},[m==null?void 0:m.nonce,m==null?void 0:m.tab]);const lt=((st=o==null?void 0:o.tasks)==null?void 0:st[0])||null;w.useEffect(()=>{if(!(!lt||!Qe)&&(Qe.taskId===lt.task_id||Qe.taskCode===lt.task_code&&Qe.status==="RUNNING")&&lt.output_summary){const j={...Qe,taskId:lt.task_id,status:lt.status||"COMPLETED",summary:fe(lt.output_summary),timestamp:new Date(lt.completed_at||lt.issued_at||Date.now()).toLocaleTimeString("pt-BR")};Ct(j),Jt(j),ut({type:"ok",text:`${Qe.title}: ${fe(lt.output_summary)}`})}},[lt==null?void 0:lt.task_id,lt==null?void 0:lt.status,lt==null?void 0:lt.output_summary]);function Ln(j,z){var ke;const re=String(z||"").trim();re&&((ke=navigator==null?void 0:navigator.clipboard)!=null&&ke.writeText&&navigator.clipboard.writeText(re).catch(()=>{}),cr(j),dr.current&&clearTimeout(dr.current),dr.current=setTimeout(()=>cr(null),1800))}const U=(o==null?void 0:o.machine)||null;if(!U)return r.jsx(rm,{$collapsed:at,"aria-label":"Painel de diagnóstico da estação",children:r.jsxs(om,{style:{borderBottom:"none"},children:[r.jsx(sm,{children:"Aguardando agentes"}),r.jsx(am,{children:"Nenhuma estação selecionada"}),r.jsx(lm,{children:r.jsx("span",{className:"loc-text",style:{whiteSpace:"normal"},children:"Clique em um equipamento na maquete ou instale o Agente Windows para iniciar o monitoramento."})})]})});const{tasks:ns=[],telemetry:hr=[],telemetryHistory:Zr=[]}=o,jo=hr.length>0?hr:Zr,zt=jo[0]||null,eo=Number(U.cpu_usage_pct)>0?Number(U.cpu_usage_pct):Number((zt==null?void 0:zt.cpu_usage_pct)||0),un=Number(U.ram_usage_pct)>0?Number(U.ram_usage_pct):Number((zt==null?void 0:zt.ram_usage_pct)||0),dt=Number(U.disk_usage_pct)>0?Number(U.disk_usage_pct):Number((zt==null?void 0:zt.disk_usage_pct)||0),dn=Number(U.temperature_c)>0?Number(U.temperature_c):Number((zt==null?void 0:zt.temperature_c)||0),Lr=de.colors.status[U.health_status]||de.colors.status.NORMAL,to=de.colors.statusBg[U.health_status]||"rgba(30, 36, 32, 0.06)",tn=Math.max(0,Number(U.idle_seconds||0)),No=U.health_status==="OFFLINE",Or=U.last_seen_at?Math.max(0,Math.floor((Tr-new Date(U.last_seen_at).getTime())/1e3)):0,Kn=U.last_seen_at?Math.max(0,Math.floor((Tr-new Date(U.last_seen_at).getTime())/1e3)):0,Lt=!No&&tn>0?tn+Math.min(Kn,3):tn,mr=rp(U.agent_version,"2.3.0"),pn=ia(U.uptime_seconds||0,!1),no=No?Or>=86400?{badge:"Inativo >24h",alertIcon:!0,color:de.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Desligado há ${ia(Or)}`}:{badge:"Offline",alertIcon:!1,color:de.colors.status.OFFLINE,bg:de.colors.bgSurfaceSubtle,headline:`Desligado há ${ia(Or)}`}:Lt>=86400?{badge:"Inativo >24h",alertIcon:!0,color:de.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Sem interação há ${ia(Lt)}`}:mr?{badge:nm(U.agent_version||"2.2.0"),alertIcon:!1,color:de.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.07)",headline:"Agente desatualizado · atualização recomendada"}:Lt<180?{badge:`Ligado ${pn}`,alertIcon:!1,color:de.colors.status.NORMAL,bg:de.colors.bgSurfaceSubtle,headline:"Em uso ativo agora"}:{badge:`Ligado ${pn}`,alertIcon:!1,color:de.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.06)",headline:`Ocioso há ${ia(Lt)}`};async function wi(){F(!0),ut(null);try{const j=await q(U.id);ut({type:"ok",text:j.message||"Telemetria atualizada em tempo real."})}catch(j){ut({type:"err",text:`Falha na coleta: ${j.message}`})}finally{F(!1)}}async function rs(j){if(j.preventDefault(),!(!Ye.trim()||!I)){Tt(!0);try{await I(U.id,Ye.trim()),ut({type:"ok",text:`Mensagem enviada para ${U.hostname}.`}),Ze("")}catch(z){ut({type:"err",text:`Falha ao enviar mensagem: ${z.message}`})}finally{Tt(!1)}}}async function ko(j){const z=j.target.value;if(!z||!Q)return;const[re,ke]=z.split(":").map(Number);if(!(!re||!ke))try{await Q(U.id,{unitId:re,sectorId:ke}),Ar(!1),ut({type:"ok",text:"Localização da estação atualizada."})}catch(De){ut({type:"err",text:`Erro ao mover estação: ${De.message}`})}}async function Yn(j){if(j.code==="INSTALL_APPROVED_PRINTER"){Fn(j);return}if(j.code==="WAKE_ON_LAN"){await gr();return}if(j.code==="REBOOT_WORKSTATION"||j.code==="SHUTDOWN_WORKSTATION"){ot({open:!0,task:j,reason:"",delaySeconds:j.code==="SHUTDOWN_WORKSTATION"?60:30,hostVerify:"",error:""});return}await On(j)}async function On(j,z={}){var We,ft;const ke=ea(j).label||fe(j.title),De=++zr.current,Le=Ve=>{Jt(Ve),Xr.current!==De&&Ct(Ve)};Be(j.code),ut({type:"busy",text:`Executando "${ke}" em ${U.hostname}...`});const ue={taskId:null,taskCode:j.code,title:ke,status:"RUNNING",summary:`Enviando "${ke}" para o Agente Windows (${U.ip_address})...`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:j,paramsRef:z};Ct(ue),Jt(ue);try{if(j.code==="SYNC_TELEMETRY_NOW"&&q){const ct=await q(U.id),Ot=`Estação: ${U.hostname} | IPv4: ${U.ip_address} | CPU: ${eo.toFixed(1)}% | RAM: ${un.toFixed(1)}% | Disco: ${dt.toFixed(1)}% | Temperatura: ${dn>0?`${dn.toFixed(1)}°C`:"N/D"}`;ut({type:"ok",text:ct.message||Ot}),Le({taskId:`sync_${Date.now().toString().slice(-5)}`,taskCode:j.code,title:ke,status:"COMPLETED",summary:Ot,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:j,paramsRef:z});return}if(j.code==="UPDATE_AGENT"&&E){const Ot=(await E(U.id)).message||"Atualização OTA silenciosa despachada para o computador.";ut({type:"ok",text:`${ke}: ${Ot}`}),Le({taskId:`ota_${Date.now().toString().slice(-5)}`,taskCode:j.code,title:ke,status:"COMPLETED",summary:Ot,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:j,paramsRef:z});return}const Ve=await se({machineId:U.id,taskCode:j.code,parameters:z}),tt=((We=Ve==null?void 0:Ve.task)==null?void 0:We.status)||"DISPATCHED",jt=tt==="DISPATCHED"||tt==="PENDING";ut({type:jt?"busy":tt==="FAILED"?"err":"ok",text:jt?`Ordem enfileirada para ${U.hostname} (aguardando execução real do agente).`:`Retorno de ${U.hostname}: ${fe(((ft=Ve==null?void 0:Ve.task)==null?void 0:ft.output_summary)||tt)}`}),Ve!=null&&Ve.task&&Le({taskId:Ve.task.task_id,taskCode:Ve.task.task_code,title:ke,status:tt,summary:fe(Ve.task.output_summary)||"Ordem autenticada na fila do Agente Windows. O retorno real aparecerá automaticamente assim que a estação concluir a tarefa (TTL 120s).",timestamp:new Date(Ve.task.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:j,paramsRef:z})}catch(Ve){ut({type:"err",text:`Falha: ${Ve.message}`}),Le({taskId:null,taskCode:j.code,title:ke,status:"FAILED",summary:`Erro ao despachar comando: ${Ve.message}`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:j,paramsRef:z})}finally{Be(null)}}async function Fn(j){Y({open:!0,task:j,loading:!0,printers:[],selectedId:null,error:null});try{const z=W?await W(U.unit_id,U.id):[];Y(re=>{var ke;return re&&{...re,loading:!1,printers:z,selectedId:((ke=z[0])==null?void 0:ke.id)??null,error:z.length?null:"Nenhuma impressora encontrada na rede desta estação. Verifique se o agente já enviou um heartbeat com a descoberta."}})}catch(z){const re=String((z==null?void 0:z.message)||""),ke=/Rota n[ãa]o encontrada|404/i.test(re);Y(De=>De&&{...De,loading:!1,error:ke?"Servidor desatualizado: a rota /api/printers não existe no backend em execução.":`Falha ao carregar impressoras: ${re}`})}}async function _o(){if(!et)return;const j=et.printers.find(re=>re.id===et.selectedId);if(!j)return;const z=et.task;Y(null),await On(z,{printer_ip:j.ip_address,printer_name:j.name})}async function Si(){const j=Ue.task;if(!j)return;const z=j.code==="SHUTDOWN_WORKSTATION",re=String(Ue.reason||"").trim(),ke=ac(U)==="SERVER";if(z&&re.length<3){ot(Le=>({...Le,error:"Informe o motivo do desligamento (mínimo 3 caracteres) para auditoria."}));return}if(z&&ke&&String(Ue.hostVerify||"").trim().toUpperCase()!==String(U.hostname||"").trim().toUpperCase()){ot(Le=>({...Le,error:`Esta estação é um Servidor. Digite "${U.hostname}" para confirmar.`}));return}const De=z?{delay_seconds:Number(Ue.delaySeconds||60),reason:re}:{};ot({open:!1,task:null,reason:"",delaySeconds:60,hostVerify:"",error:""}),await On(j,De)}async function gr(){if(!(!e||!(U!=null&&U.id)||So.busy)){en({busy:!0,okText:"",errText:""});try{const j=await Ie.wakeMachine(e,U.id);en({busy:!1,okText:`Magic Packet enviado via ${j.probe_hostname} para ${j.target_mac}.`,errText:""}),ut({type:"ok",text:`Sinal Wake-on-LAN enviado por ${j.probe_hostname} para ${U.hostname} (${j.target_mac}).`})}catch(j){en({busy:!1,okText:"",errText:j.message||"Falha ao enviar sinal Wake-on-LAN."})}}}const En=i.length>0&&!!Q&&(p==null?void 0:p.role)!=="VIEWER",Eo=!!oe&&(p==null?void 0:p.role)==="ADMIN_N2";return r.jsxs(r.Fragment,{children:[r.jsxs(rm,{$collapsed:at,"aria-label":"Painel inspetor do computador",children:[r.jsxs(om,{children:[r.jsxs(B1,{children:[r.jsxs(H1,{children:[r.jsxs(sm,{children:["#",U.id," · ",nm(U.agent_version)]}),r.jsxs(im,{$color:Lr,$bgColor:to,children:[r.jsx("span",{className:"dot"}),D1[U.health_status]||U.health_status]})]}),r.jsxs(U1,{children:[r.jsx(go,{type:"button",onClick:ie,title:"Focar câmera nesta estação","aria-label":"Focar câmera nesta estação",children:r.jsx(Jy,{size:15})}),r.jsx(go,{type:"button","data-desktop-only-tool":"true",onClick:()=>_n(j=>!j),title:at?"Expandir painel":"Recolher painel","aria-label":at?"Expandir painel":"Recolher painel",children:at?r.jsx(up,{size:15}):r.jsx(Hd,{size:15})}),he&&(p==null?void 0:p.role)!=="VIEWER"&&r.jsx(go,{type:"button",$danger:!0,onClick:()=>Vn(!0),title:"Remover equipamento do painel","aria-label":"Remover equipamento do painel",children:r.jsx(pc,{size:15})}),Se&&r.jsx(go,{type:"button","data-drawer-close":"true",onClick:Se,title:"Fechar painel inspetor","aria-label":"Fechar painel inspetor",children:r.jsx(qr,{size:16})})]})]}),r.jsxs("div",{children:[r.jsx(am,{children:fe(U.hostname)}),r.jsxs(lm,{children:[r.jsxs("span",{className:"loc-text",title:`${fe(U.unit_name)} · ${fe(U.sector_name)}`,children:[fe(U.unit_name)," · ",fe(U.sector_name)]}),!at&&(En||Eo)&&r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5,flexShrink:0},children:[En&&r.jsxs(cm,{type:"button",$open:lr,onClick:()=>Ar(j=>!j),"aria-expanded":lr,title:"Mover estação para outra unidade ou setor",children:[r.jsx(mc,{size:11}),r.jsx("span",{children:lr?"Fechar":"Mover"})]}),Eo&&r.jsxs(cm,{type:"button","data-drawer-open-audit":"true",onClick:()=>oe(U),title:"Abrir trilha de auditoria filtrada nesta estação",children:[r.jsx(hc,{size:11}),r.jsx("span",{children:"Auditoria"})]})]})]})]}),lr&&En&&!at&&r.jsx(W1,{"aria-label":"Selecionar nova unidade e setor da estação",value:`${U.unit_id}:${U.sector_id}`,onChange:ko,children:i.map(j=>(j.sectors||[]).map(z=>r.jsxs("option",{value:`${j.id}:${z.id}`,children:[fe(j.name)," — ",fe(z.name)]},`${j.id}:${z.id}`)))}),r.jsxs(V1,{$bg:no.bg,$color:no.color,children:[r.jsxs("span",{className:"act-left",children:[r.jsx("span",{className:"act-dot"}),r.jsx("span",{className:"act-headline",children:no.headline})]}),r.jsxs("span",{className:"act-right",children:[no.alertIcon&&r.jsx(Zo,{size:12}),r.jsx("span",{children:no.badge})]})]})]}),!at&&r.jsxs(G1,{role:"tablist","aria-label":"Abas do inspetor de estação",children:[r.jsx(Dl,{type:"button",role:"tab","aria-selected":Xe==="DIAG",$active:Xe==="DIAG",onClick:()=>Vt("DIAG"),children:r.jsx("span",{children:"Visão geral"})}),r.jsxs(Dl,{type:"button",role:"tab","data-drawer-software-tab":"true","aria-selected":Xe==="SOFTWARE",$active:Xe==="SOFTWARE",onClick:()=>Vt("SOFTWARE"),children:[r.jsx("span",{children:"Programas"}),(()=>{const j=Pt.loadedMachineId===U.id?Pt.items.length:Number(U.software_count||0);return j>0?r.jsx("span",{className:"tab-count","data-drawer-software-badge":"true",children:j}):null})()]}),r.jsxs(Dl,{type:"button",role:"tab","aria-selected":Xe==="ACTIONS",$active:Xe==="ACTIONS",onClick:()=>Vt("ACTIONS"),children:[r.jsx("span",{children:"Ações"}),r.jsx("span",{className:"tab-count",children:d.length})]}),I&&r.jsxs(Dl,{type:"button",role:"tab","aria-selected":Xe==="CHAT",$active:Xe==="CHAT",$highlight:fr>0,"data-drawer-chat-tab":"true",onClick:()=>Vt("CHAT"),children:[r.jsx("span",{children:"Chat"}),fr>0&&r.jsx("span",{className:"tab-count","data-drawer-chat-badge":"true",children:fr})]})]}),r.jsxs(Q1,{ref:Xe==="CHAT"?ur:null,children:[(at||Xe==="DIAG")&&r.jsxs(r.Fragment,{children:[r.jsx(X1,{children:(()=>{const j=(A==null?void 0:A.cpu_warning_pct)??80,z=(A==null?void 0:A.cpu_critical_pct)??95,re=(A==null?void 0:A.ram_warning_pct)??85,ke=(A==null?void 0:A.ram_critical_pct)??95,De=(A==null?void 0:A.disk_warning_pct)??85,Le=(A==null?void 0:A.disk_critical_pct)??95,ue=(A==null?void 0:A.temp_warning_c)??75,We=(A==null?void 0:A.temp_critical_c)??85;return r.jsxs(r.Fragment,{children:[r.jsxs(Bl,{$tone:Ol(eo,j,z),children:[r.jsx("span",{className:"m-lbl",children:"CPU"}),r.jsxs("span",{className:"m-val",children:[eo.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,eo)}%`,background:Fl(eo,j,z)}})})]}),r.jsxs(Bl,{$tone:Ol(un,re,ke),children:[r.jsx("span",{className:"m-lbl",children:"RAM"}),r.jsxs("span",{className:"m-val",children:[un.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,un)}%`,background:Fl(un,re,ke,de.colors.brandPrimaryLight)}})})]}),r.jsxs(Bl,{$tone:Ol(dt,De,Le),children:[r.jsx("span",{className:"m-lbl",children:"Disco"}),r.jsxs("span",{className:"m-val",children:[dt.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,dt)}%`,background:Fl(dt,De,Le,de.colors.status.OFFLINE)}})})]}),r.jsxs(Bl,{$tone:dn>0?Ol(dn,ue,We):de.colors.textMuted,children:[r.jsx("span",{className:"m-lbl",children:"Temp."}),r.jsx("span",{className:"m-val",children:dn>0?`${dn.toFixed(0)}°C`:"N/D"}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${dn>0?Math.min(100,dn/95*100):0}%`,background:Fl(dn,ue,We,de.colors.brandPrimaryLight)}})})]})]})})()}),No&&r.jsxs(eb,{children:[r.jsx("strong",{children:"Equipamento desconectado."})," Último contato em"," ",U.last_seen_at?new Date(U.last_seen_at).toLocaleString("pt-BR"):"horário anterior","."]}),!at&&r.jsxs(r.Fragment,{children:[r.jsx(Sb,{telemetryHistory:jo}),r.jsxs(Z1,{children:[r.jsxs(Gr,{children:[r.jsx("dt",{children:"Endereço IP"}),r.jsx("dd",{className:"mono",children:r.jsxs(md,{type:"button",$copied:Mt==="ip",onClick:()=>Ln("ip",U.ip_address),title:"Copiar endereço IPv4",children:[r.jsx("span",{children:U.ip_address||"0.0.0.0"}),r.jsx("span",{className:"copy-ico",children:Mt==="ip"?r.jsx(sr,{size:13}):r.jsx(ui,{size:12})})]})})]}),r.jsxs(Gr,{children:[r.jsx("dt",{children:"Endereço MAC"}),r.jsx("dd",{className:"mono",children:U.mac_address?r.jsxs(md,{type:"button",$copied:Mt==="mac",onClick:()=>Ln("mac",U.mac_address),title:"Copiar endereço MAC",children:[r.jsx("span",{children:U.mac_address}),r.jsx("span",{className:"copy-ico",children:Mt==="mac"?r.jsx(sr,{size:13}):r.jsx(ui,{size:12})})]}):r.jsx("span",{style:{color:de.colors.textMuted},children:"Não informado"})})]}),r.jsxs(Gr,{children:[r.jsx("dt",{children:"Usuário logado"}),r.jsx("dd",{"data-drawer-logged-user":"true",children:U.health_status==="OFFLINE"?r.jsx("span",{style:{color:de.colors.textMuted},children:"Offline"}):U.logged_user?r.jsxs("span",{children:[r.jsx("strong",{className:"mono",children:U.logged_user}),U.logged_user_display&&U.logged_user_display.toLowerCase()!==String(U.logged_user).toLowerCase()&&r.jsxs("span",{style:{color:de.colors.textSecondary,fontWeight:400},children:[" ","· ",fe(U.logged_user_display)]})]}):r.jsx("span",{style:{color:de.colors.textMuted},children:"Nenhum usuário ativo"})})]}),r.jsxs(Gr,{children:[r.jsx("dt",{children:"Spooler de impressão"}),r.jsxs("dd",{style:{color:U.spooler_running?de.colors.status.NORMAL:de.colors.status.CRITICAL},children:[r.jsx(Jo,{size:13}),r.jsx("span",{children:U.spooler_running?"Ativo":"Parado"})]})]}),r.jsxs(Gr,{children:[r.jsx("dt",{children:"Equipamento"}),r.jsxs("dd",{children:[fe(U.manufacturer||"N/D")," ",fe(U.model||"")]})]}),r.jsxs(Gr,{children:[r.jsx("dt",{children:"Serial"}),r.jsx("dd",{className:"mono",children:U.serial_number?r.jsxs(md,{type:"button",$copied:Mt==="serial",onClick:()=>Ln("serial",U.serial_number),title:`Copiar serial (confiança ${U.identity_confidence||"LOW"})`,children:[r.jsx("span",{children:U.serial_number}),r.jsx("span",{style:{color:de.colors.textMuted,fontSize:"0.68rem"},children:U.identity_confidence||"LOW"}),r.jsx("span",{className:"copy-ico",children:Mt==="serial"?r.jsx(sr,{size:13}):r.jsx(ui,{size:12})})]}):r.jsx("span",{style:{color:de.colors.textMuted},children:"Não informado"})})]}),r.jsxs(Gr,{children:[r.jsx("dt",{children:"Tipo"}),r.jsx("dd",{children:(p==null?void 0:p.role)==="ADMIN_N2"?r.jsx("select",{"data-drawer-chassis-select":"true",disabled:Me,value:ac(U),onChange:async j=>{const z=j.target.value;if(!(!e||!St)){xe(!0);try{await Ie.updateMachineChassisType(e,St,z),ut({type:"ok",text:`Tipo atualizado para ${em(z)} (mapa 3D e energia sincronizados).`})}catch(re){ut({type:"err",text:re.message})}finally{xe(!1)}}},style:{height:26,padding:"0 8px",borderRadius:5,border:`1px solid ${de.colors.borderStrong}`,background:de.colors.bgSurface,color:de.colors.textPrimary,fontSize:"0.75rem",fontWeight:600,cursor:"pointer"},children:A1.map(j=>r.jsx("option",{value:j.value,children:j.label},j.value))}):r.jsx("span",{children:em(U)})})]}),r.jsxs(Gr,{children:[r.jsx("dt",{children:"Processador"}),r.jsx("dd",{children:fe(U.cpu_model||U.processor||"Não informado")})]}),r.jsxs(Gr,{children:[r.jsx("dt",{children:"Memória e disco"}),r.jsxs("dd",{className:"mono",children:[P1(U)||8," GB ·"," ",U.disk_total_gb||0," GB ",U.disk_type||"N/D"]})]}),r.jsxs(Gr,{children:[r.jsx("dt",{children:"Sistema"}),r.jsx("dd",{children:fe(U.os_version||"Windows")})]})]}),be&&(()=>{var We,ft,Ve,tt;const j=be.live_estimate||{},z=be.installed_projection||{},re=be.period_summary||{},ke=be.hardware_profile||{},De=(p==null?void 0:p.role)==="ADMIN_N2",Le=ke.power_plan==="HIGH_PERFORMANCE"?"Alto Desempenho":ke.power_plan==="POWER_SAVER"?"Economia":ke.power_plan==="BALANCED"?"Equilibrado":"Padrão";async function ue(jt=!1){if(!(!e||!St)){me(!0);try{const ct=await Ie.updateMachineEnergyCalibration(e,St,jt?{custom_idle_watts:null,custom_active_watts:null}:{custom_idle_watts:S.idle!==""?Number(S.idle):null,custom_active_watts:S.active!==""?Number(S.active):null});ct!=null&&ct.detail&&T(ct.detail),X(!1),ut({type:"ok",text:jt?"Calibração manual removida — cálculo automático por hardware restaurado.":"Potência (W) calibrada com sucesso para esta estação."})}catch(ct){ut({type:"err",text:ct.message})}finally{me(!1)}}}return r.jsxs(um,{"data-machine-energy-card":"true",style:{marginTop:10},children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[r.jsx(vo,{size:13}),r.jsx("span",{children:"Consumo de energia"})]}),r.jsx("span",{className:"ps-pill",style:{background:j.total_watts>0?"rgba(45,106,79,0.12)":"rgba(100,116,139,0.12)",color:j.total_watts>0?"#166534":"#475569",fontFamily:"monospace"},children:j.total_watts>0?`${Math.round(j.total_watts)} W agora`:"0 W (offline)"})]}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, minmax(0, 1fr))",gap:6},children:[r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Real (30d)"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem"},children:["R$ ",Number(re.cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(re.kwh||0).toFixed(2).replace(".",",")," kWh"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Projeção/mês"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:"#166534"},children:["R$ ",Number(z.cost_per_month_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:["R$ ",Number(z.cost_per_day_brl||0).toFixed(2).replace(".",","),"/dia"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Fora exped."}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:re.after_hours_cost_brl>0?"#B45309":"#334155"},children:["R$ ",Number(re.after_hours_cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(re.after_hours_hours||0).toFixed(1).replace(".",","),"h"]})]})]}),r.jsxs("div",{className:"ps-counts",children:["CPU ",Math.round(((We=j.breakdown)==null?void 0:We.cpu_watts)||0),"W · Plataforma"," ",Math.round((((ft=j.breakdown)==null?void 0:ft.platform_watts)||0)+(((Ve=j.breakdown)==null?void 0:Ve.psu_loss_watts)||0)),"W · Monitor"," ",Math.round(((tt=j.breakdown)==null?void 0:tt.monitors_watts)||0),"W · Plano: ",r.jsx("strong",{children:Le})]}),Array.isArray(j.warnings)&&j.warnings.length>0&&r.jsx("div",{className:"ps-event",children:j.warnings[0]}),V&&De?r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6,background:"#fff",padding:8,borderRadius:6,border:"1px solid rgba(30,36,32,0.1)"},children:[r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6},children:[r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Ocioso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 45",value:S.idle,onChange:jt=>B(ct=>({...ct,idle:jt.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]}),r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Em uso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 85",value:S.active,onChange:jt=>B(ct=>({...ct,active:jt.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]})]}),r.jsxs("div",{style:{display:"flex",gap:6,justifyContent:"flex-end"},children:[r.jsx("button",{type:"button",className:"ps-link",disabled:Ne,onClick:()=>ue(!0),children:"Restaurar auto"}),r.jsx("button",{type:"button",className:"ps-link",disabled:Ne,onClick:()=>X(!1),children:"Cancelar"}),r.jsx("button",{type:"button",className:"ps-link",disabled:Ne,style:{background:"#2D6A4F",color:"#fff",borderColor:"#2D6A4F"},onClick:()=>ue(!1),children:Ne?"Salvando...":"Salvar"})]})]}):r.jsxs("div",{className:"ps-foot",children:[r.jsxs("span",{children:[be.city_name||"Ipojuca - PE"," · R$ ",Number(be.effective_tariff_brl||1.125).toFixed(3).replace(".",","),"/kWh"]}),De&&r.jsx("button",{type:"button",className:"ps-link",onClick:()=>X(!0),children:"Calibrar (W)"})]})]})})()]})]}),!at&&Xe==="ACTIONS"&&(()=>{var Ot,Xn,br,Dn,pt,Co;const j=d.filter(ht=>ht.code!=="WAKE_ON_LAN"),z=tm.map(ht=>({...ht,items:j.filter(Ft=>ea(Ft).group===ht.id)})).filter(ht=>ht.items.length>0&&(Wt==="ALL"||Wt===ht.id)),re=((Ot=ge==null?void 0:ge.sync)==null?void 0:Ot.status)||"NONE",ke=re==="APPLIED"?{label:"Aplicado",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:re==="PENDING"?{label:"Aguardando agente",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:re==="ERROR"?{label:"Erro ao aplicar",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:{label:"Sem bloqueios",bg:"rgba(107,114,128,0.12)",color:"#4B5563"},De=((Xn=ge==null?void 0:ge.blocked_domains)==null?void 0:Xn.length)||0,Le=((br=ge==null?void 0:ge.blocked_apps)==null?void 0:br.length)||0,ue=((Dn=ge==null?void 0:ge.allowed_domains)==null?void 0:Dn.length)||0,We=(p==null?void 0:p.role)==="ADMIN_N2"&&!!O,ft=(p==null?void 0:p.role)==="ADMIN_N2"||(p==null?void 0:p.role)==="TECH_N1",Ve=(D==null?void 0:D.active_session)||null,tt=!!(D!=null&&D.can_connect),jt=!!(D!=null&&D.config_enabled),ct=Ve?{label:"Sessão ativa",bg:"rgba(37,99,235,0.12)",color:"#1D4ED8"}:jt?D!=null&&D.last_error?{label:"Atenção",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:tt?{label:"Pronto · 1 clique",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:{label:"Configurando",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:{label:"Desativado",bg:"rgba(107,114,128,0.12)",color:"#4B5563"};return r.jsxs(r.Fragment,{children:[!D&&ze&&r.jsxs(dm,{$active:!1,"data-machine-remote-card":"error",children:[r.jsxs("div",{className:"ra-top",children:[r.jsxs("span",{className:"ra-title",children:[r.jsx(Zi,{size:13}),r.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),r.jsx("span",{className:"ra-pill",style:{background:"rgba(200,30,30,0.12)",color:"#B91C1C"},children:"Indisponível"})]}),r.jsx("div",{className:"ra-error",children:ze}),r.jsx("div",{className:"ra-actions",children:r.jsx("button",{type:"button",className:"ra-sec-btn",onClick:()=>zn(),children:"Tentar novamente"})})]}),D&&r.jsxs(dm,{$active:!!Ve,"data-machine-remote-card":"true",children:[r.jsxs("div",{className:"ra-top",children:[r.jsxs("span",{className:"ra-title",children:[r.jsx(Zi,{size:13}),r.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),r.jsx("span",{className:"ra-pill","data-machine-remote-state":Ve?"ACTIVE":jt?tt?"READY":D.last_error?"ERROR":"PENDING":"DISABLED",style:{background:ct.bg,color:ct.color},children:ct.label})]}),r.jsx("div",{className:"ra-meta",children:tt?r.jsxs(r.Fragment,{children:[r.jsxs("span",{children:["ID:"," ",r.jsx("span",{className:"ra-id",children:Hl(D.rustdesk_id)}),D.rustdesk_version?` · v${D.rustdesk_version}`:""]}),r.jsx("span",{children:"Cofre AES-256-GCM"})]}):jt?r.jsx("span",{children:"Aguardando agente v2.9.0+ concluir provisionamento desassistido na estação."}):r.jsx("span",{children:"Servidor RustDesk Self-Hosted ainda não está ativado nas Configurações."})}),D.last_error&&r.jsx("div",{className:"ra-error",children:fe(D.last_error)}),Ve&&r.jsxs("div",{style:{fontSize:"0.7rem",color:"#1D4ED8",fontWeight:600},children:["Em suporte por"," ",r.jsx("strong",{children:fe(Ve.user_name||"TI")}),Ve.reason?` · ${fe(Ve.reason)}`:""]}),r.jsx("div",{className:"ra-actions",children:ft?r.jsxs(r.Fragment,{children:[tt?r.jsxs("button",{type:"button",className:"ra-connect-btn","data-drawer-remote-connect":"true",onClick:()=>ce({open:!0,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),children:[r.jsx(Zi,{size:13}),r.jsx("span",{children:"Acesso Remoto"})]}):J&&r.jsx("button",{type:"button",className:"ps-link",style:{border:"1px solid rgba(30,36,32,0.14)",background:"#fff",color:de.colors.brandPrimary,borderRadius:6,padding:"4px 9px",fontSize:"0.7rem",fontWeight:700,cursor:"pointer"},onClick:()=>J(),children:"Configurar Acesso Remoto"}),Ve&&r.jsxs("button",{type:"button",className:"ra-end-btn","data-drawer-remote-end":"true",disabled:K.ending,onClick:()=>Jr(Ve.session_uuid),children:[r.jsx(vo,{size:12}),r.jsx("span",{children:K.ending?"Encerrando...":"Encerrar sessão"})]})]}):r.jsx("span",{style:{fontSize:"0.69rem",color:de.colors.textMuted},children:"Somente Suporte N1 / Admin N2 pode iniciar sessões remotas."})})]}),ge&&r.jsxs(um,{"data-machine-policy-card":"true",children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[De+Le>0?r.jsx(i1,{size:13}):r.jsx(hc,{size:13}),r.jsx("span",{children:"Bloqueios nesta estação"})]}),r.jsx("span",{className:"ps-pill","data-machine-policy-sync":re,style:{background:ke.bg,color:ke.color},children:ke.label})]}),r.jsx("div",{className:"ps-counts",children:De+Le>0?r.jsxs(r.Fragment,{children:[r.jsx("strong",{children:De})," ",De===1?"site bloqueado":"sites bloqueados"," ·"," ",r.jsx("strong",{children:Le})," ",Le===1?"programa bloqueado":"programas bloqueados",ue>0?` · ${ue} exceção(ões)`:""]}):"Nenhuma restrição ativa para esta estação."}),re==="ERROR"&&((pt=ge.sync)==null?void 0:pt.last_error)&&r.jsx("div",{className:"ps-error",children:fe(ge.sync.last_error)}),((Co=ge.sync)==null?void 0:Co.last_blocked_event)&&r.jsxs("div",{className:"ps-event",children:["Último bloqueio: ",fe(ge.sync.last_blocked_event)]}),r.jsxs("div",{className:"ps-foot",children:[r.jsx("span",{children:(ge.matched_policies||[]).length>0?`Regras: ${ge.matched_policies.map(ht=>fe(ht.name)).slice(0,2).join(", ")}${ge.matched_policies.length>2?"…":""}`:"Herança: Global → Unidade → Setor → Estação"}),We&&r.jsx("button",{type:"button",className:"ps-link","data-drawer-manage-policies":"true",onClick:()=>O(U),children:"Gerenciar bloqueios"})]})]}),r.jsxs(sb,{children:[r.jsx("span",{children:"Catálogo homologado"}),r.jsx("span",{className:"lead-meta",children:"HMAC-SHA256"})]}),r.jsxs(ib,{role:"group","aria-label":"Filtrar ações por categoria",children:[r.jsxs(pm,{type:"button",$active:Wt==="ALL",onClick:()=>bn("ALL"),children:["Todas (",j.length,")"]}),tm.map(ht=>r.jsx(pm,{type:"button",$active:Wt===ht.id,onClick:()=>bn(ht.id),children:ht.id==="SYSTEM"?"Sistema":ht.label},ht.id))]}),z.map(ht=>r.jsxs(ab,{children:[r.jsxs(lb,{children:[r.jsx("span",{children:ht.label}),r.jsx("span",{className:"grp-count",children:ht.items.length})]}),r.jsx(cb,{children:ht.items.map(Ft=>{const $o=Ft.permittedForCurrentUser,ss=b===Ft.code,$n=ea(Ft),is=$n.Icon,Ro=Ft.riskLevel==="MEDIUM"||Ft.riskLevel==="HIGH";return r.jsxs(ub,{type:"button",$risk:Ft.riskLevel,disabled:!$o||ss,onClick:()=>Yn(Ft),title:fe(Ft.description),children:[r.jsx("span",{className:"act-ico",children:r.jsx(is,{size:15})}),r.jsxs("span",{className:"act-copy",children:[r.jsx("span",{className:"act-title",children:$n.label}),r.jsx("span",{className:"act-sub",children:$n.subtitle})]}),r.jsx("span",{className:"act-trail",children:$o?ss?r.jsxs("span",{className:"act-busy",children:[r.jsx("i",{}),"Enviando"]}):r.jsxs(r.Fragment,{children:[Ro&&r.jsx("span",{className:"act-risk-pill",children:ny[Ft.riskLevel]||Ft.riskLevel}),r.jsx("span",{className:"act-chev",children:r.jsx(Hd,{size:14})})]}):r.jsx("span",{className:"act-locked",children:"Restrito"})})]},Ft.code)})})]},ht.id))]})})(),!at&&Xe==="CHAT"&&I&&r.jsx(pb,{children:l.length===0?r.jsxs(ta,{children:[r.jsx("strong",{children:"Nenhuma mensagem nesta estação"}),"Envie uma mensagem abaixo para abrir o chat diretamente na tela do usuário logado."]}):l.slice(-40).map(j=>{const z=j.direction==="SERVER_TO_CLIENT",re=j.created_at?new Date(j.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"";return r.jsx(fb,{$fromTi:z,children:r.jsxs(hb,{$fromTi:z,children:[r.jsxs("div",{className:"cb-head",children:[r.jsx("span",{className:"cb-sender",children:fe(j.sender)}),re&&r.jsx("span",{className:"cb-time",children:re})]}),r.jsx("div",{children:fe(j.message)}),z&&r.jsx("div",{style:{marginTop:4,display:"inline-flex",alignItems:"center",gap:4,fontSize:"0.64rem",opacity:.82},children:Number(j.delivered_to_agent)?r.jsxs(r.Fragment,{children:[r.jsx(c1,{size:11}),r.jsx("span",{children:"Entregue no PC"})]}):r.jsxs(r.Fragment,{children:[r.jsx(es,{size:10}),r.jsx("span",{children:"Na fila do agente"})]})})]})},j.id)})}),!at&&Xe==="SOFTWARE"&&(()=>{const j=Pt.loadedMachineId===U.id?Pt.items:[],z=j.filter(ue=>ue.install_scope!=="USER").length,re=j.filter(ue=>ue.install_scope==="USER").length,ke=Zt.trim().toLowerCase(),De=j.filter(ue=>wt==="MACHINE"&&ue.install_scope==="USER"||wt==="USER"&&ue.install_scope!=="USER"?!1:ke?`${ue.software_name||""} ${ue.publisher||""} ${ue.version||""}`.toLowerCase().includes(ke):!0).slice().sort((ue,We)=>fe(ue.software_name||"").localeCompare(fe(We.software_name||""),"pt-BR",{numeric:!0,sensitivity:"base"})),Le=(()=>{const ue=Pt.updatedAt||U.software_updated_at;if(!ue)return null;const We=new Date(ue);return Number.isNaN(We.getTime())?null:We.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})})();return r.jsxs("div",{"data-drawer-software-panel":"true",children:[r.jsxs(q1,{children:[r.jsxs("div",{className:"sw-search",children:[r.jsx(dp,{size:13}),r.jsx("input",{type:"text","data-drawer-software-search":"true","aria-label":"Filtrar programas instalados na estação",placeholder:"Buscar programa, fabricante ou versão...",value:Zt,onChange:ue=>Rt(ue.target.value)}),Zt&&r.jsx("button",{type:"button",className:"sw-clear","aria-label":"Limpar busca de programas",onClick:()=>Rt(""),children:r.jsx(qr,{size:12})})]}),r.jsxs("div",{className:"sw-chips-row",children:[r.jsxs("div",{className:"sw-chips",children:[r.jsxs(fd,{type:"button","data-software-scope":"ALL",$active:wt==="ALL",onClick:()=>Wn("ALL"),children:["Todos (",j.length,")"]}),r.jsxs(fd,{type:"button","data-software-scope":"MACHINE",$active:wt==="MACHINE",onClick:()=>Wn("MACHINE"),children:["Sistema (",z,")"]}),r.jsxs(fd,{type:"button","data-software-scope":"USER",$active:wt==="USER",onClick:()=>Wn("USER"),children:["Usuário (",re,")"]})]}),Le&&r.jsx("span",{className:"sw-meta",children:Le})]})]}),Pt.loading?r.jsx(ta,{children:"Carregando lista de programas instalados..."}):Pt.error?r.jsx(ta,{children:Pt.error}):j.length===0?r.jsx(ta,{children:r.jsx("div",{children:"Esta estação ainda não enviou a lista de softwares instalados (ou está aguardando a atualização automática para o agente v2.15.0)."})}):De.length===0?r.jsx(ta,{children:"Nenhum programa encontrado para o filtro informado."}):r.jsx(K1,{children:De.map((ue,We)=>{const ft=Number(ue.size_kb)>0?`${(Number(ue.size_kb)/1024).toFixed(Number(ue.size_kb)>=10240?0:1)} MB`:null,Ve=ue.install_date&&/^\d{4}-\d{2}-\d{2}$/.test(ue.install_date)?`${ue.install_date.slice(8,10)}/${ue.install_date.slice(5,7)}/${ue.install_date.slice(0,4)}`:ue.install_date||null,tt=ue.install_scope==="USER";return r.jsxs(Y1,{"data-drawer-software-item":"true",children:[r.jsxs("div",{className:"sw-top",children:[r.jsx("span",{className:"sw-name",children:fe(ue.software_name)}),ue.version&&r.jsxs("span",{className:"sw-ver",title:`Versão ${ue.version}`,children:["v",fe(ue.version)]})]}),r.jsxs("div",{className:"sw-sub",children:[r.jsx("span",{className:"sw-pub",title:fe(ue.publisher||""),children:fe(ue.publisher||"Fabricante não informado")}),r.jsxs("span",{className:"sw-tags",children:[ft&&r.jsx("span",{children:ft}),Ve&&r.jsx("span",{children:Ve}),r.jsx("span",{className:`sw-scope-pill ${tt?"user":"machine"}`,children:tt?"Usuário":"Sistema"})]})]})]},ue.id||`${ue.software_name}-${ue.version}-${We}`)})})]})})()]}),!at&&(Xe==="DIAG"||Xe==="SOFTWARE")&&r.jsx(hd,{children:r.jsxs(tb,{type:"button",onClick:wi,disabled:Pe,children:[r.jsx(fc,{size:14}),r.jsx("span",{children:Pe?"Sincronizando com o agente...":Xe==="SOFTWARE"?"Sincronizar lista de programas":"Atualizar telemetria agora"})]})}),!at&&Xe==="ACTIONS"&&(()=>{const j=ns[0]||null,z=Ut||(j?{taskId:j.task_id,taskCode:j.task_code,title:ea({code:j.task_code,title:j.task_code}).label,status:j.status||"COMPLETED",summary:fe(j.output_summary||"Execução registrada no histórico."),timestamp:new Date(j.completed_at||j.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),taskRef:d.find(De=>De.code===j.task_code)||null}:null),re=z?hm(z.status):null,ke=z&&(z.status==="RUNNING"||z.status==="DISPATCHED"||z.status==="PENDING");return r.jsx(hd,{children:r.jsxs(db,{$tone:re?re.color:de.colors.textMuted,$pulsing:!!ke,children:[r.jsxs("div",{className:"le-left",children:[r.jsx("span",{className:"le-dot"}),r.jsxs("div",{className:"le-text",children:[r.jsx("span",{className:"le-title",children:z?`Última ação: ${z.title}`:"Pronto para executar ações"}),r.jsx("span",{className:"le-meta",children:z?`${re.label} · ${z.timestamp}`:"Clique em uma ação acima para enviar ao agente"})]})]}),z&&r.jsx("button",{type:"button",className:"le-btn",onClick:()=>Ct(z),children:"Ver retorno"})]})})})(),!at&&Xe==="CHAT"&&I&&r.jsx(hd,{children:(p==null?void 0:p.role)!=="VIEWER"?r.jsxs(mb,{onSubmit:rs,children:[r.jsx("input",{type:"text","aria-label":"Mensagem para o operador do computador",placeholder:"Escrever mensagem para a estação...",value:Ye,onChange:j=>Ze(j.target.value)}),r.jsxs("button",{type:"submit",disabled:vt||!Ye.trim(),children:[r.jsx(e1,{size:13}),r.jsx("span",{children:"Enviar"})]})]}):r.jsx("div",{style:{fontSize:"0.74rem",color:de.colors.textSecondary},children:"Modo somente leitura: apenas Suporte N1 ou Admin N2 pode enviar mensagens."})})]}),(et==null?void 0:et.open)&&r.jsx(na,{onClick:()=>Y(null),children:r.jsxs(ra,{onClick:j=>j.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Instalar impressora homologada",children:[r.jsxs(oa,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(sa,{$tone:"brand",children:r.jsx(Jo,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Instalar impressora homologada"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:fe(U.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:U.ip_address})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(go,{type:"button",onClick:()=>Y(null),"aria-label":"Fechar",children:r.jsx(qr,{size:15})})})]}),et.loading&&r.jsxs(fm,{$tone:"warning",children:[r.jsx("span",{className:"on-ico",children:r.jsx(es,{size:15})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:"Buscando impressoras na sub-rede"}),r.jsx("span",{className:"on-msg",children:"Consultando o catálogo homologado e a descoberta de rede da estação..."})]})]}),et.error&&r.jsx(Ko,{$tone:"danger",children:et.error}),!et.loading&&et.printers.length>0&&r.jsx(bb,{children:et.printers.map(j=>{const z=j.id===et.selectedId;return r.jsxs(vb,{$selected:z,$source:j.source,children:[r.jsx("input",{type:"radio",name:"approved_printer",checked:z,onChange:()=>Y(re=>re&&{...re,selectedId:j.id})}),r.jsxs("span",{className:"pr-left",children:[r.jsx("span",{className:"pr-ico",children:r.jsx(Jo,{size:15})}),r.jsxs("span",{className:"pr-info",children:[r.jsxs("span",{className:"pr-name",children:[r.jsx("span",{children:j.name}),r.jsx("span",{className:"pr-tag",children:j.source==="NETWORK"?"Rede":j.source==="INSTALLED"?"Instalada":"Homologada"})]}),r.jsxs("span",{className:"pr-ip",children:[j.ip_address,j.model?` · ${j.model}`:""]})]})]}),r.jsx("span",{className:"pr-check",children:z&&r.jsx(sr,{size:11,strokeWidth:2.4})})]},j.id)})}),r.jsxs(ri,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:de.colors.textMuted},children:"Risco Alto · Admin N2"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(jn,{type:"button",onClick:()=>Y(null),children:"Cancelar"}),r.jsx(jn,{type:"button",$variant:"primary",disabled:!et.selectedId,onClick:_o,children:"Instalar impressora"})]})]})]})}),Ue.open&&(()=>{var De;const j=((De=Ue.task)==null?void 0:De.code)==="SHUTDOWN_WORKSTATION",z=ac(U)==="SERVER",re=U.health_status!=="OFFLINE"&&!!U.logged_user&&Number(U.idle_seconds??999)<180,ke=()=>ot({open:!1,task:null,reason:"",delaySeconds:60,hostVerify:"",error:""});return r.jsx(na,{onClick:ke,children:r.jsxs(ra,{onClick:Le=>Le.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":j?"Confirmar desligamento da estação":"Confirmar reinicialização da estação","data-power-confirm-modal":"true",children:[r.jsxs(oa,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(sa,{$tone:"danger",children:r.jsx(vo,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:j?"Desligar estação de trabalho":"Reiniciar estação de trabalho"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Ação de alto impacto · Admin N2"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Auditada"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(go,{type:"button",onClick:ke,"aria-label":"Fechar",children:r.jsx(qr,{size:15})})})]}),r.jsxs(xd,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:fe(U.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:U.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Aviso na tela"}),r.jsx("span",{className:"ts-v",children:j?`${Ue.delaySeconds} segundos`:"30 segundos"})]})]}),re&&r.jsxs(Ko,{$tone:"warning","data-power-active-user-alert":"true",children:[r.jsx("strong",{children:"Atenção — estação em uso agora:"})," o usuário"," ",r.jsx("span",{className:"mono",children:U.logged_user})," está trabalhando neste momento. Salve qualquer atendimento antes de continuar."]}),z&&j&&r.jsxs(Ko,{$tone:"warning",style:{borderColor:"#C81E1E",color:"#991B1B",background:"rgba(200,30,30,0.08)"},children:[r.jsx("strong",{children:"Proteção de Servidor ativa:"})," esta máquina está classificada como"," ",r.jsx("strong",{children:"Servidor"}),". Confirme digitando o hostname abaixo antes de desligar."]}),j?r.jsxs("div",{style:{display:"grid",gap:10},children:[r.jsxs("label",{style:{display:"grid",gap:4,fontSize:"0.75rem",fontWeight:600,color:de.colors.textSecondary},children:["Contagem regressiva na tela do Windows",r.jsxs("select",{"data-power-delay-select":"true",value:Ue.delaySeconds,onChange:Le=>ot(ue=>({...ue,delaySeconds:Number(Le.target.value),error:""})),style:{height:34,padding:"0 10px",borderRadius:6,border:`1px solid ${de.colors.borderStrong}`,fontSize:"0.8rem"},children:[r.jsx("option",{value:30,children:"30 segundos"}),r.jsx("option",{value:60,children:"60 segundos (recomendado)"}),r.jsx("option",{value:120,children:"120 segundos (2 minutos)"})]})]}),r.jsxs("label",{style:{display:"grid",gap:4,fontSize:"0.75rem",fontWeight:600,color:de.colors.textSecondary},children:["Motivo do desligamento (obrigatório para auditoria)",r.jsx("input",{type:"text","data-power-reason-input":"true",placeholder:"Ex.: Manutenção preventiva, fim do expediente...",value:Ue.reason,onChange:Le=>ot(ue=>({...ue,reason:Le.target.value,error:""})),style:{height:34,padding:"0 10px",borderRadius:6,border:`1px solid ${de.colors.borderStrong}`,fontSize:"0.8rem"}})]}),z&&r.jsxs("label",{style:{display:"grid",gap:4,fontSize:"0.75rem",fontWeight:600,color:"#991B1B"},children:['Confirme digitando "',U.hostname,'"',r.jsx("input",{type:"text","data-power-server-confirm":"true",placeholder:U.hostname,value:Ue.hostVerify,onChange:Le=>ot(ue=>({...ue,hostVerify:Le.target.value,error:""})),style:{height:34,padding:"0 10px",borderRadius:6,border:"1px solid rgba(200,30,30,0.45)",fontSize:"0.8rem"}})]}),Ue.error&&r.jsx("div",{style:{fontSize:"0.75rem",fontWeight:600,color:"#C81E1E"},children:Ue.error})]}):r.jsx(Ko,{$tone:"warning",children:"O Windows exibirá um aviso de 30 segundos para que o operador salve os documentos abertos antes da reinicialização. A ordem será registrada na auditoria."}),r.jsxs(ri,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:de.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(jn,{type:"button",onClick:ke,children:"Cancelar"}),r.jsxs(jn,{type:"button",$variant:"danger","data-power-confirm-btn":"true",onClick:Si,children:[r.jsx(vo,{size:13}),r.jsx("span",{children:j?"Confirmar desligamento":"Confirmar reinício"})]})]})]})]})})})(),Qe&&(()=>{const z=ea({code:Qe.taskCode,title:Qe.title}).Icon,re=hm(Qe.status),ke=wb(Qe.summary),De=Qe.status==="RUNNING"||Qe.status==="DISPATCHED"||Qe.status==="PENDING",Le=Qe.status==="FAILED"||Qe.status==="EXPIRED",ue=Le?"error":De?"active":"done",We=Le?"error":De?"pending":"done";return r.jsx(na,{onClick:Gn,children:r.jsxs(ra,{onClick:ft=>ft.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":`Execução da ação ${Qe.title}`,children:[r.jsxs(oa,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(sa,{$tone:re.tone==="danger"?"danger":re.tone==="warning"?"warning":"brand",children:r.jsx(z,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:Qe.title}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:fe(U.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:U.ip_address}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:Qe.timestamp})]})]})]}),r.jsxs("div",{className:"mh-right",children:[r.jsxs(im,{$color:re.color,$bgColor:re.bg,children:[r.jsx("span",{className:"dot"}),re.label]}),r.jsx(go,{type:"button",onClick:Gn,"aria-label":"Fechar",children:r.jsx(qr,{size:15})})]})]}),r.jsxs(gb,{"aria-label":"Etapas da execução remota",children:[r.jsxs(gd,{$state:"done",children:[r.jsx("span",{className:"st-mark",children:r.jsx(sr,{size:10,strokeWidth:2.5})}),r.jsx("span",{className:"st-lbl",children:"Assinada (HMAC)"})]}),r.jsxs(gd,{$state:ue,children:[r.jsx("span",{className:"st-mark",children:ue==="done"?r.jsx(sr,{size:10,strokeWidth:2.5}):ue==="error"?"!":"2"}),r.jsx("span",{className:"st-lbl",children:ue==="active"?"Na fila do agente":"Enviada ao agente"})]}),r.jsxs(gd,{$state:We,children:[r.jsx("span",{className:"st-mark",children:We==="done"?r.jsx(sr,{size:10,strokeWidth:2.5}):We==="error"?"!":"3"}),r.jsx("span",{className:"st-lbl",children:We==="error"?"Falha / TTL":"Retorno recebido"})]})]}),ke.structured?r.jsx(xb,{children:ke.items.map((ft,Ve)=>r.jsxs(yb,{children:[r.jsx("dt",{children:ft.label}),r.jsx("dd",{children:ft.value})]},Ve))}):r.jsxs(fm,{$tone:re.tone==="danger"?"danger":re.tone==="warning"?"warning":"brand",children:[r.jsx("span",{className:"on-ico",children:Le?r.jsx(Zo,{size:16}):De?r.jsx(es,{size:16}):r.jsx(sr,{size:16})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:re.lead}),r.jsx("span",{className:"on-msg",children:ke.message})]})]}),r.jsxs(ri,{children:[r.jsx("div",{className:"mf-left",children:r.jsxs(jn,{type:"button",$variant:"ghost",$copied:Mt==="report",onClick:()=>Ln("report",ke.message),title:"Copiar saída completa da tarefa",children:[Mt==="report"?r.jsx(sr,{size:13}):r.jsx(ui,{size:13}),r.jsx("span",{children:Mt==="report"?"Copiado":"Copiar resultado"})]})}),r.jsxs("div",{className:"mf-right",children:[Qe.taskRef&&!De&&r.jsxs(jn,{type:"button",onClick:()=>On(Qe.taskRef,Qe.paramsRef||{}),children:[r.jsx(fc,{size:13}),r.jsx("span",{children:"Executar novamente"})]}),r.jsx(jn,{type:"button",$variant:"primary",onClick:Gn,children:"Fechar"})]})]})]})})})(),Pr&&r.jsx(na,{onClick:()=>Vn(!1),children:r.jsxs(ra,{onClick:j=>j.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar remoção de equipamento",children:[r.jsxs(oa,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(sa,{$tone:"warning",children:r.jsx(pc,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Remover estação do painel"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Remoção reversível"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Movida para Inventário → Revogados"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(go,{type:"button",onClick:()=>Vn(!1),"aria-label":"Fechar",children:r.jsx(qr,{size:15})})})]}),r.jsxs(xd,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:fe(U.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:U.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Setor"}),r.jsx("span",{className:"ts-v",children:fe(U.sector_name||"N/D")})]})]}),r.jsxs(Ko,{$tone:"warning",children:["Esta estação sairá do Mapa 3D e do Painel Rede, mas permanecerá salva em"," ",r.jsx("strong",{children:"Inventário → Computadores → Revogados"}),". Um Admin N2 poderá reativá-la a qualquer momento ou excluí-la definitivamente."]}),r.jsxs(ri,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:de.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(jn,{type:"button",onClick:()=>Vn(!1),children:"Cancelar"}),r.jsx(jn,{type:"button",$variant:"danger","data-drawer-confirm-remove":"true",onClick:async()=>{Vn(!1),he&&await he(U.id)},children:"Mover para Revogados"})]})]})]})}),K.open&&r.jsx(na,{onClick:()=>!K.busy&&!K.ending&&ce(j=>({...j,open:!1})),children:r.jsxs(ra,{onClick:j=>j.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Acesso remoto desassistido","data-remote-session-modal":"true",children:[r.jsxs(oa,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(sa,{$tone:"brand",children:r.jsx(Zi,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:K.step==="ACTIVE"?"Sessão remota iniciada (Auditada)":"Iniciar acesso remoto (1 clique)"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:fe(U.hostname)}),r.jsx("span",{children:"·"}),r.jsxs("span",{className:"m-mono",children:["ID ",Hl(((Fr=K.connection)==null?void 0:Fr.rustdesk_id)||(D==null?void 0:D.rustdesk_id))]})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(go,{type:"button",onClick:()=>ce(j=>({...j,open:!1})),"aria-label":"Fechar",children:r.jsx(qr,{size:15})})})]}),K.error&&r.jsx(Ko,{$tone:"danger",children:K.error}),K.step==="CONFIRM"?(()=>{const j=mm(D),z=K.reason.trim().length,re=Math.max(0,5-z),ke=!j||z>=5,De=!!(K.error&&j&&z<5);return r.jsxs("form",{noValidate:!0,onSubmit:qn,style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsxs(xd,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:fe(U.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"RustDesk ID"}),r.jsx("span",{className:"ts-v",children:Hl(D==null?void 0:D.rustdesk_id)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Servidor"}),r.jsx("span",{className:"ts-v",children:(D==null?void 0:D.server_host)||"Self-Hosted"})]})]}),r.jsxs(nb,{$ok:ke,$invalid:De,children:[r.jsxs("div",{className:"rf-head",children:[r.jsx("label",{htmlFor:"remote-session-reason",children:j?"Motivo ou nº do chamado * (obrigatório)":"Motivo ou nº do chamado (opcional — registrado na auditoria)"}),j&&r.jsx("span",{className:"rf-status","data-remote-reason-status":"true",children:ke?"✓ Pronto para conectar":`Faltam ${re} caractere${re===1?"":"s"}`})]}),r.jsx("input",{ref:Mr,id:"remote-session-reason",type:"text",maxLength:255,"aria-required":j,"aria-invalid":De,placeholder:"Ex.: Chamado #4412 — Configuração de impressora na recepção",value:K.reason,onChange:Le=>ce(ue=>({...ue,reason:Le.target.value,error:""}))}),r.jsxs("div",{className:"rf-chips",role:"group","aria-label":"Atalhos rápidos de motivo",children:[r.jsx("span",{className:"rf-chips-label",children:"Atalhos:"}),jb.map(Le=>r.jsx("button",{type:"button",className:"rf-chip","data-remote-reason-chip":Le,"data-active":K.reason.trim()===Le?"true":"false",onClick:()=>{var ue;ce(We=>({...We,reason:Le,error:""}));try{(ue=Mr.current)==null||ue.focus()}catch{}},children:Le},Le))]})]}),r.jsx(Ko,{$tone:"brand",children:"Conexão direta sem pedir código ao usuário. Por transparência LGPD, um aviso discreto será exibido na bandeja da estação informando o suporte da TI."}),r.jsxs(ri,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:de.colors.textMuted},children:"Cofre AES-256-GCM · Rotação automática pós-sessão"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(jn,{type:"button",disabled:K.busy,onClick:()=>ce(Le=>({...Le,open:!1})),children:"Cancelar"}),r.jsx(jn,{type:"submit",$variant:"primary",disabled:K.busy,"data-remote-confirm-connect":"true",children:K.busy?"Abrindo sessão...":"Conectar agora"})]})]})]})})():r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsx(Ko,{$tone:"ok",children:"Sessão auditada registrada e aviso LGPD enviado à estação. Clique abaixo para abrir o RustDesk diretamente (ou copie a senha individual se abrir manualmente)."}),r.jsxs(ob,{children:[r.jsxs("a",{className:"ra-launch-primary",href:((Gt=K.connection)==null?void 0:Gt.launch_uri)||"#","data-remote-launch-uri":((os=K.connection)==null?void 0:os.launch_uri)||"",children:[r.jsx(Zi,{size:14}),r.jsx("span",{children:"Abrir 1 clique (pulso-remote://)"})]}),r.jsx("a",{className:"ra-launch-secondary",href:((Te=K.connection)==null?void 0:Te.fallback_uri)||"#",children:r.jsx("span",{children:"Abrir rustdesk://"})})]}),r.jsxs(rb,{children:[r.jsxs("div",{className:"rc-row",children:[r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"ID da estação"}),r.jsx("div",{className:"rc-v",children:Hl((Cn=K.connection)==null?void 0:Cn.rustdesk_id)})]}),r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"Servidor institucional"}),r.jsx("div",{className:"rc-v",children:((yr=K.connection)==null?void 0:yr.server_host)||"—"})]})]}),r.jsxs("div",{className:"rc-row",style:{paddingTop:8,borderTop:"1px solid rgba(30,36,32,0.08)"},children:[r.jsxs("div",{children:[r.jsxs("div",{className:"rc-k",children:[r.jsx(s1,{size:11,style:{verticalAlign:"-1px",marginRight:4}}),"Senha individual da estação (uso único — rotaciona ao encerrar)"]}),r.jsx("div",{className:"rc-v","data-remote-session-password":"true",children:K.showPassword?((fn=K.connection)==null?void 0:fn.session_password)||"—":"••••••••••••••••••••"})]}),r.jsxs("div",{className:"rc-btns",children:[r.jsxs(jn,{type:"button",onClick:()=>ce(j=>({...j,showPassword:!j.showPassword})),children:[K.showPassword?r.jsx(_g,{size:13}):r.jsx(kg,{size:13}),r.jsx("span",{children:K.showPassword?"Ocultar":"Mostrar"})]}),r.jsxs(jn,{type:"button",$copied:K.copiedPass,onClick:()=>{var j,z;(j=K.connection)!=null&&j.session_password&&((z=navigator.clipboard)==null||z.writeText(K.connection.session_password).catch(()=>{}),ce(re=>({...re,copiedPass:!0})),setTimeout(()=>ce(re=>({...re,copiedPass:!1})),1800))},children:[K.copiedPass?r.jsx(sr,{size:13}):r.jsx(ui,{size:13}),r.jsx("span",{children:K.copiedPass?"Copiada":"Copiar senha"})]})]})]})]}),r.jsxs(ri,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:de.colors.textMuted},children:"Encerre ao finalizar para rotacionar a senha."})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(jn,{type:"button",disabled:K.ending,onClick:()=>ce(j=>({...j,open:!1})),children:"Manter aberta"}),r.jsxs(jn,{type:"button",$variant:"danger",disabled:K.ending,"data-remote-end-session":"true",onClick:()=>{var j;return Jr((j=K.session)==null?void 0:j.session_uuid)},children:[r.jsx(vo,{size:13}),r.jsx("span",{children:K.ending?"Encerrando...":"Encerrar e rotacionar"})]})]})]})]})]})})]})}const gm={PRINTER:{label:"Impressora",short:"Impressora",color:"#2D6A4F"},SWITCH:{label:"Switch",short:"Switch",color:"#1D4ED8"},ROUTER:{label:"Roteador",short:"Roteador",color:"#0F766E"},ACCESS_POINT:{label:"Access Point",short:"Wi-Fi AP",color:"#6D28D9"},UPS:{label:"Nobreak (UPS)",short:"Nobreak",color:"#B45309"},OTHER:{label:"Ativo de Rede",short:"Outro",color:"#475569"}},xm={ONLINE:{label:"Online",bg:"rgba(31, 122, 84, 0.12)",fg:"#166534",dot:"#1F7A54"},WARNING:{label:"Atenção",bg:"rgba(217, 119, 6, 0.14)",fg:"#92400E",dot:"#D97706"},CRITICAL:{label:"Crítico",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},OFFLINE:{label:"Offline",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},UNKNOWN:{label:"Aguardando",bg:"rgba(100, 116, 139, 0.12)",fg:"#475569",dot:"#64748B"}},ym={black:"#1F2937",cyan:"#0284C7",magenta:"#BE185D",yellow:"#CA8A04",drum:"#64748B"};function kb(e,o=15){switch(e){case"PRINTER":return r.jsx(Jo,{size:o});case"SWITCH":return r.jsx(pp,{size:o});case"ROUTER":case"ACCESS_POINT":return r.jsx(Eg,{size:o});case"UPS":return r.jsx(vo,{size:o});default:return r.jsx(fi,{size:o})}}function _b(e){if(e==null||Number.isNaN(Number(e)))return"—";const o=Math.max(0,Math.floor(Number(e))),i=Math.floor(o/86400),l=Math.floor(o%86400/3600),d=Math.floor(o%3600/60);return i>0?`${i}d ${l}h`:l>0?`${l}h ${d}m`:`${d}m`}const Eb=k.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(15, 23, 42, 0.28);
  display: flex;
  justify-content: flex-end;
  pointer-events: auto;
`,Cb=k.aside`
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
`,$b=k.div`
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
`,Rb=k.button`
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
`,Ib=k.div`
  flex: 1;
  overflow-y: auto;
  padding: 16px 20px 26px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,bm=k.span`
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
`,Ab=k.button`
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
`,Tb=k.div`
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
`,xo=k.section`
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
`,vm=k.div`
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
`,Pb=k.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(76px, 1fr));
  gap: 6px;
`,Mb=k.div`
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
`,zb=k.div`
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
`,Lb=k.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,yo=k.button`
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
`,Ul=k.div`
  flex-shrink: 0;
  padding: 9px 11px;
  border-radius: 6px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:e})=>e==="ok"?"rgba(31, 122, 84, 0.1)":e==="danger"?"rgba(200, 30, 30, 0.09)":"rgba(217, 119, 6, 0.11)"};
  color: ${({$tone:e})=>e==="ok"?"#166534":e==="danger"?"#991B1B":"#92400E"};
  border: 1px solid
    ${({$tone:e})=>e==="ok"?"rgba(31, 122, 84, 0.25)":e==="danger"?"rgba(200, 30, 30, 0.25)":"rgba(217, 119, 6, 0.28)"};
`,Ob=k.div`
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
`,wm=k.div`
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
`,Fb=k.div`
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

    &.active {
      background: ${({theme:e})=>e.colors.bgSurface};
      color: ${({theme:e})=>e.colors.brandPrimary};
      box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08);
    }
  }
`,Db=k.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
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
`,Bb=k.table`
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
`,Hb=k.div`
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
`;function Ub({token:e,deviceId:o,currentUser:i,syncNonce:l=0,onClose:d,onEditDevice:p,onDeletedDevice:m,onUpdatedDevice:g,onOpenUnitInMap:x,onOpenProbeMachine:H}){var me,Me,xe,K,ce,Pe;const[C,A]=w.useState(null),[O,J]=w.useState(30),[oe,se]=w.useState(!0),[W,q]=w.useState(!1),[E,I]=w.useState(!1),[pe,Q]=w.useState(null),he=(i==null?void 0:i.role)==="TECH_N1"||(i==null?void 0:i.role)==="ADMIN_N2",ie=(i==null?void 0:i.role)==="ADMIN_N2",Se=w.useCallback(async()=>{if(!(!e||!o))try{const F=await Ie.getNetworkDeviceDetail(e,o,O);A(F)}catch(F){Q({tone:"danger",text:F.message||"Falha ao carregar ativo de rede."})}finally{se(!1)}},[e,o,O]);if(w.useEffect(()=>{se(!0),Q(null),Se()},[Se,l]),!o)return null;const b=(C==null?void 0:C.device)||null,Be=(C==null?void 0:C.snapshots)||[],ge=(C==null?void 0:C.alerts)||[],je=(C==null?void 0:C.unit_probe)||null,D=(C==null?void 0:C.print_audit)||null,ae=(b==null?void 0:b.metrics)||{},ze=gm[b==null?void 0:b.device_type]||gm.OTHER,Re=b!=null&&b.maintenance_mode?{label:"Em manutenção",bg:"rgba(100, 116, 139, 0.14)",fg:"#334155",dot:"#64748B"}:xm[b==null?void 0:b.health_status]||xm.UNKNOWN,be=()=>{var Ye;const F=(b==null?void 0:b.ip_address)||(b==null?void 0:b.hostname);F&&((Ye=navigator.clipboard)==null||Ye.writeText(F).catch(()=>{}),I(!0),setTimeout(()=>I(!1),1800))},T=async()=>{var F;if(!(!b||W)){q(!0),Q(null);try{const Ye=await Ie.probeNetworkDeviceNow(e,b.id);Q({tone:"ok",text:`Sondagem imediata enviada para a sonda ${((F=Ye.probe_machine)==null?void 0:F.hostname)||"da unidade"}. Os dados atualizam em alguns segundos.`})}catch(Ye){Q({tone:"danger",text:Ye.message})}finally{q(!1)}}},V=async()=>{if(!(!b||W)){q(!0),Q(null);try{const F=!b.maintenance_mode,Ye=await Ie.updateNetworkDevice(e,b.id,{maintenance_mode:F});Q({tone:"ok",text:F?"Modo manutenção ativado — alertas deste ativo foram silenciados.":"Modo manutenção desativado — monitoramento normal retomado."}),g==null||g(Ye.device),await Se()}catch(F){Q({tone:"danger",text:F.message})}finally{q(!1)}}},X=async F=>{try{await Ie.acknowledgeNetworkAlert(e,F),await Se()}catch(Ye){Q({tone:"danger",text:Ye.message})}},S=async(F,Ye)=>{if(!(!he||W||!F)){q(!0),Q(null);try{await Ie.dispatchAuthorizedTask(e,{machineId:F,taskCode:"RESTART_SPOOLER",parameters:{},reason:`Limpar fila de impressão travada (${(b==null?void 0:b.name)||(b==null?void 0:b.ip_address)})`}),Q({tone:"ok",text:`Reinício do Spooler enviado para ${Ye||"a estação"}. A fila deve normalizar em instantes.`})}catch(Ze){Q({tone:"danger",text:Ze.message||"Falha ao reiniciar spooler."})}finally{q(!1)}}},B=async()=>{if(!(!b||!ie||W)&&window.confirm(`Remover "${b.name}" (${b.ip_address||b.hostname||"sem IP"}) do monitoramento?`)){q(!0);try{await Ie.deleteNetworkDevice(e,b.id),m==null||m(b.id),d==null||d()}catch(F){Q({tone:"danger",text:F.message}),q(!1)}}},Ne=Math.max(20,...Be.map(F=>F.latency_ms!==null&&F.latency_ms!==void 0?Number(F.latency_ms):0));return r.jsx(Eb,{onClick:d,"data-network-drawer":"true",children:r.jsxs(Cb,{onClick:F=>F.stopPropagation(),children:[r.jsxs($b,{children:[r.jsxs("div",{className:"title-wrap",children:[r.jsxs("span",{className:"eyebrow",children:[kb(b==null?void 0:b.device_type,13),ze.label,b!=null&&b.unit_name?` · ${b.unit_name}`:""]}),r.jsx("h2",{children:(b==null?void 0:b.name)||(oe?"Carregando ativo...":"Ativo de Rede")}),b&&r.jsxs("div",{className:"sub-meta",children:[r.jsxs(bm,{$bg:Re.bg,$fg:Re.fg,$dot:Re.dot,children:[r.jsx("span",{className:"dot"}),Re.label]}),r.jsxs(Ab,{type:"button",onClick:be,title:b.ip_address?"Copiar endereço IP":"Copiar hostname",children:[b.ip_address||b.hostname||"Aguardando DHCP",E?r.jsx(sr,{size:12}):r.jsx(ui,{size:12})]}),b.hostname&&b.ip_address&&r.jsx("span",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:b.hostname}),b.sector_name&&r.jsx("span",{children:b.sector_name})]})]}),r.jsx(Rb,{type:"button",onClick:d,"aria-label":"Fechar painel do ativo",children:r.jsx(qr,{size:16})})]}),r.jsxs(Ib,{children:[oe&&!b&&r.jsx(Ul,{$tone:"ok",children:"Carregando telemetria do ativo de rede..."}),pe&&r.jsx(Ul,{$tone:pe.tone,children:pe.text}),b&&r.jsxs(r.Fragment,{children:[b.status_reason&&b.health_status!=="ONLINE"&&r.jsxs(Ul,{$tone:b.health_status==="OFFLINE"||b.health_status==="CRITICAL"?"danger":"warn",children:[r.jsx("strong",{children:"Diagnóstico:"})," ",b.status_reason]}),r.jsxs(Tb,{children:[r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Latência"}),r.jsx("span",{className:"val",children:b.latency_ms!==null&&b.latency_ms!==void 0?`${b.latency_ms} ms`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Perda"}),r.jsx("span",{className:"val",children:b.packet_loss_pct!==null&&b.packet_loss_pct!==void 0?`${b.packet_loss_pct}%`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Uptime"}),r.jsx("span",{className:"val",children:_b(b.uptime_seconds)})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"SNMP"}),r.jsx("span",{className:"val",children:ae.snmp_ok?"Ativo":ae.ipp_ok?"IPP":"ICMP/TCP"})]})]}),r.jsxs(xo,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(hc,{size:14})," Ações operacionais"]}),(je==null?void 0:je.elected_machine)&&r.jsxs("span",{className:"sec-sub",children:["Sonda: ",r.jsx("strong",{children:je.elected_machine.hostname}),je.failover_active?" (failover)":""]})]}),r.jsxs(Lb,{children:[he&&r.jsxs(yo,{type:"button",$variant:"primary",onClick:T,disabled:W,children:[r.jsx(fc,{size:14})," Testar agora"]}),(je==null?void 0:je.elected_machine)&&H&&r.jsxs(yo,{type:"button",onClick:()=>H(je.elected_machine.id),title:"Abrir estação sonda da mesma LAN (para acessar a interface web via RustDesk)",children:[r.jsx(ba,{size:14}),je.elected_machine.rustdesk_ready?"Acessar via Sonda (RustDesk)":"Abrir PC Sonda"]}),b.management_url&&r.jsx(yo,{type:"button",onClick:()=>window.open(b.management_url,"_blank","noopener,noreferrer"),children:"Abrir interface web"}),b.sector_id&&x&&r.jsxs(yo,{type:"button",onClick:()=>{x(b.unit_id,b.id),d==null||d()},children:[r.jsx(mc,{size:14})," Ver no Mapa 3D"]}),he&&r.jsx(yo,{type:"button",onClick:V,disabled:W,children:b.maintenance_mode?"Sair de manutenção":"Modo manutenção"}),he&&p&&r.jsxs(yo,{type:"button",onClick:()=>p(b),children:[r.jsx(sc,{size:14})," Editar"]}),ie&&r.jsxs(yo,{type:"button",$variant:"danger",onClick:B,disabled:W,children:[r.jsx(pc,{size:14})," Excluir"]})]})]}),b.device_type==="PRINTER"&&r.jsxs(r.Fragment,{children:[r.jsxs(xo,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Jo,{size:14})," Tinta / Toner & Status de Hardware"]}),r.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[ae.printer_status&&r.jsx("span",{style:{fontSize:"0.66rem",fontWeight:700,padding:"2px 7px",borderRadius:999,background:"rgba(31,122,84,0.1)",color:"#166534"},children:ae.printer_status}),ae.page_count!==null&&ae.page_count!==void 0&&r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:Number(ae.page_count).toLocaleString("pt-BR")})," págs totais"]})]})]}),Array.isArray(ae.printer_errors)&&ae.printer_errors.length>0&&r.jsxs(Ul,{$tone:"danger",children:[r.jsx(Zo,{size:13,style:{verticalAlign:"middle",marginRight:5}}),r.jsx("strong",{children:"Erros detectados:"})," ",ae.printer_errors.join(" · ")]}),Array.isArray(ae.toners)&&ae.toners.length>0?ae.toners.map((F,Ye)=>{const Ze=F.level_pct,vt=Ze!==null&&Ze<=Number(b.toner_crit_pct??5),Tt=Ze!==null&&!vt&&Ze<=Number(b.toner_warn_pct??15),Xt=F.color&&F.color.startsWith("#")?F.color:ym[F.color]||ym.black;return r.jsxs(vm,{$color:Xt,$warn:Tt,$crit:vt,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:F.name}),r.jsx("span",{className:"t-pct",children:Ze!==null?`${Ze}%`:F.supply_status||"OK"})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${Ze!==null?Ze:100}%`}})})]},`${F.name}-${Ye}`)}):r.jsx("span",{className:"sec-sub",children:ae.snmp_ok||ae.ipp_ok?"A impressora respondeu ao protocolo, mas este modelo não expôs os níveis de tinta/toner via SNMP nem IPP.":'Para ler nível de tinta/toner automaticamente, mantenha IPP (porta 631) ou SNMP v2c (community "public") ativos na interface web da impressora.'})]}),r.jsxs(xo,{"data-printer-queue":"true",children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(es,{size:14})," Fila de impressão ao vivo"]}),r.jsxs("span",{className:"sec-sub",children:[((me=D==null?void 0:D.live_queue)==null?void 0:me.length)||0," na fila das estações",(D==null?void 0:D.ipp_queued_count)!==null&&(D==null?void 0:D.ipp_queued_count)!==void 0?` · ${D.ipp_queued_count} na impressora (IPP)`:""]})]}),D!=null&&D.live_queue&&D.live_queue.length>0?D.live_queue.map(F=>r.jsxs(Hb,{$err:!!F.is_error,children:[r.jsxs("div",{className:"q-main",children:[r.jsxs("span",{className:"q-title",children:[F.user_name," · ",F.machine_hostname]}),r.jsxs("span",{className:"q-sub",children:[F.job_status,F.pages_total>0?` · ${F.pages_printed}/${F.pages_total} pág(s)`:""]})]}),he&&F.machine_id&&r.jsx(yo,{type:"button",style:{height:26,padding:"0 8px",fontSize:"0.7rem"},disabled:W,onClick:()=>S(F.machine_id,F.machine_hostname),title:"Reiniciar serviço Spooler na estação para destravar a fila",children:"Limpar fila"})]},`${F.machine_id}-${F.spooler_job_id}-${F.id}`)):r.jsx("span",{className:"sec-sub",children:"Nenhum trabalho pendente na fila de impressão no momento."})]}),r.jsxs(xo,{"data-printer-audit":"true",children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(fi,{size:14})," Impressões auditadas (por quem)"]}),r.jsx(Fb,{children:[{d:1,label:"Hoje"},{d:7,label:"7d"},{d:30,label:"30d"}].map(F=>r.jsx("button",{type:"button",className:O===F.d?"active":"",onClick:()=>J(F.d),children:F.label},F.d))})]}),r.jsxs(Db,{children:[r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Págs hoje"}),r.jsx("span",{className:"mk-val",children:((Me=D==null?void 0:D.totals)==null?void 0:Me.pages_today)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsxs("span",{className:"mk-lbl",children:["Págs (",O,"d)"]}),r.jsx("span",{className:"mk-val",children:((xe=D==null?void 0:D.totals)==null?void 0:xe.pages_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Trabalhos"}),r.jsx("span",{className:"mk-val",children:((K=D==null?void 0:D.totals)==null?void 0:K.jobs_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Erros"}),r.jsx("span",{className:"mk-val",style:{color:(((ce=D==null?void 0:D.totals)==null?void 0:ce.errors_period)||0)>0?"#C81E1E":void 0},children:((Pe=D==null?void 0:D.totals)==null?void 0:Pe.errors_period)??0})]})]}),D!=null&&D.by_user&&D.by_user.length>0?r.jsxs(r.Fragment,{children:[r.jsxs(Bb,{children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{children:"Usuário"}),r.jsx("th",{children:"Estação"}),r.jsx("th",{style:{textAlign:"right"},children:"Trabs."}),r.jsx("th",{style:{textAlign:"right"},children:"Págs."})]})}),r.jsx("tbody",{children:D.by_user.slice(0,8).map(F=>r.jsxs("tr",{children:[r.jsx("td",{style:{fontWeight:600},children:F.user_name}),r.jsx("td",{style:{color:"#64748B",fontSize:"0.69rem"},children:(F.machines||[]).join(", ")||"—"}),r.jsx("td",{className:"num",children:F.jobs_count}),r.jsx("td",{className:"num",children:F.pages_total})]},F.user_name))})]}),D.recent_jobs&&D.recent_jobs.length>0&&r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4,marginTop:4},children:[r.jsx("span",{className:"sec-sub",style:{fontWeight:700},children:"Últimas impressões"}),D.recent_jobs.slice(0,6).map(F=>r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"0.71rem",padding:"4px 0",borderBottom:"1px solid rgba(148,163,184,0.16)"},children:[r.jsxs("span",{children:[r.jsx("strong",{children:F.user_name})," · ",F.machine_hostname]}),r.jsxs("span",{style:{fontFamily:"monospace",color:F.status==="ERROR"?"#C81E1E":"#334155"},children:[F.status==="ERROR"?"Erro":`${F.pages} pág`," ·"," ",new Date(F.printed_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})]})]},F.id))]})]}):r.jsx("span",{className:"sec-sub",children:"Nenhuma impressão auditada neste período ainda. Assim que as estações com PulsoRMMService v2.10.1+ imprimirem nesta impressora, a contagem por usuário aparecerá aqui automaticamente (LGPD: títulos de documentos não são coletados)."})]})]}),(b.device_type==="SWITCH"||b.device_type==="ROUTER"||b.device_type==="ACCESS_POINT")&&r.jsxs(xo,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(pp,{size:14})," Interfaces & Portas"]}),ae.ports_total?r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:ae.ports_up??0})," / ",ae.ports_total," UP"]}):null]}),Array.isArray(ae.ports)&&ae.ports.length>0?r.jsx(Pb,{children:ae.ports.map(F=>r.jsxs(Mb,{$up:F.status==="UP",title:`${F.name} — ${F.status}${F.speed_mbps?` (${F.speed_mbps} Mbps)`:""}`,children:[r.jsxs("div",{className:"p-top",children:[r.jsxs("span",{children:["#",F.index]}),r.jsx("span",{className:"p-dot"})]}),r.jsx("span",{className:"p-name",children:F.name}),r.jsx("span",{className:"p-spd",children:F.status==="UP"?F.speed_mbps>=1e3?`${(F.speed_mbps/1e3).toFixed(0)} Gbps`:F.speed_mbps?`${F.speed_mbps} Mbps`:"UP":"DOWN"})]},`${F.index}-${F.name}`))}):r.jsx("span",{className:"sec-sub",children:ae.snmp_ok?"Sem tabela IF-MIB retornada.":"Habilite SNMP v2c no equipamento para visualizar o mapa de portas UP/DOWN."})]}),b.device_type==="UPS"&&r.jsxs(xo,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(vo,{size:14})," Energia & Bateria (UPS-MIB)"]}),r.jsxs(bm,{$bg:ae.on_battery?"rgba(200,30,30,0.12)":"rgba(31,122,84,0.12)",$fg:ae.on_battery?"#991B1B":"#166534",$dot:ae.on_battery?"#C81E1E":"#1F7A54",children:[r.jsx("span",{className:"dot"}),ae.on_battery?"Em bateria":"Rede elétrica"]})]}),r.jsxs(vm,{$color:ae.battery_pct!==null&&ae.battery_pct<=25?"#C81E1E":"#1F7A54",$crit:ae.battery_pct!==null&&ae.battery_pct<=25,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:"Carga da bateria"}),r.jsx("span",{className:"t-pct",children:ae.battery_pct!==null&&ae.battery_pct!==void 0?`${ae.battery_pct}%`:"—"})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${ae.battery_pct??0}%`}})})]}),r.jsxs(wm,{children:[r.jsx("span",{className:"k",children:"Tensão entrada"}),r.jsx("span",{className:"v mono",children:ae.input_voltage!==null&&ae.input_voltage!==void 0?`${ae.input_voltage} V`:"—"}),r.jsx("span",{className:"k",children:"Carga saída"}),r.jsx("span",{className:"v mono",children:ae.output_load_pct!==null&&ae.output_load_pct!==void 0?`${ae.output_load_pct}%`:"—"})]})]}),Be.length>0&&r.jsxs(xo,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(es,{size:14})," Últimas ",Be.length," sondagens"]}),r.jsx("span",{className:"sec-sub",children:"Disponibilidade e latência"})]}),r.jsx(zb,{children:Be.map((F,Ye)=>{const Ze=F.health_status==="OFFLINE"||F.health_status==="CRITICAL",vt=F.health_status==="WARNING",Tt=Ze?100:Math.max(18,Math.min(100,Math.round((F.latency_ms||3)/Ne*100))),Xt=Ze?"#C81E1E":vt?"#D97706":"#1F7A54";return r.jsx("div",{className:"bar",style:{height:`${Tt}%`,background:Xt},title:`${F.health_status} · ${F.latency_ms!==null?`${F.latency_ms}ms`:"sem resposta"}`},F.id||Ye)})})]}),ge.length>0&&r.jsxs(xo,{children:[r.jsx("div",{className:"sec-head",children:r.jsxs("span",{className:"sec-title",children:[r.jsx(Zo,{size:14})," Histórico de alertas (",ge.length,")"]})}),ge.slice(0,6).map(F=>r.jsxs(Ob,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"a-msg",children:F.message}),r.jsxs("div",{className:"a-meta",children:[F.status," · ",F.alert_type,F.acknowledged_by?` · Reconhecido por ${F.acknowledged_by}`:""]})]}),F.status==="OPEN"&&he&&r.jsxs(yo,{type:"button",onClick:()=>X(F.id),children:[r.jsx(l1,{size:13})," Reconhecer"]})]},F.id))]}),r.jsxs(xo,{children:[r.jsx("div",{className:"sec-head",children:r.jsx("span",{className:"sec-title",children:"Identidade e configuração"})}),r.jsxs(wm,{children:[r.jsx("span",{className:"k",children:"Fabricante"}),r.jsx("span",{className:"v",children:b.vendor||"—"}),r.jsx("span",{className:"k",children:"Modelo"}),r.jsx("span",{className:"v",children:b.model||"—"}),r.jsx("span",{className:"k",children:"Hostname (DHCP)"}),r.jsx("span",{className:"v mono",children:b.hostname||b.sys_name||"—"}),r.jsx("span",{className:"k",children:"MAC Address"}),r.jsx("span",{className:"v mono",children:b.mac_address||"—"}),r.jsx("span",{className:"k",children:"Rastreio DHCP"}),r.jsx("span",{className:"v",children:b.hostname&&b.mac_address?"Automático (Hostname/DNS + MAC)":b.hostname?"Automático (Hostname/DNS)":b.mac_address?"Automático (MAC Address)":"IP fixo (MAC será capturado na 1ª sonda)"}),r.jsx("span",{className:"k",children:"Portas abertas"}),r.jsx("span",{className:"v mono",children:Array.isArray(ae.open_ports)&&ae.open_ports.length>0?ae.open_ports.join(", "):"—"}),r.jsx("span",{className:"k",children:"sysDescr"}),r.jsx("span",{className:"v",children:b.sys_descr||"—"}),r.jsx("span",{className:"k",children:"Intervalo"}),r.jsxs("span",{className:"v mono",children:[b.poll_interval_sec,"s"]}),r.jsx("span",{className:"k",children:"Última sonda"}),r.jsx("span",{className:"v",children:b.last_checked_at?`${new Date(b.last_checked_at).toLocaleString("pt-BR")} (${b.last_probe_hostname||"sonda"})`:"Aguardando 1ª leitura"})]})]})]})]})]})})}const di="__NO_NEIGHBORHOOD__",Wb=["Ipojuca Centro","Nossa Senhora do Ó","Porto de Galinhas","Camela","Serrambi","Maracaípe","Rurópolis","Muro Alto","Cupe","Engenho Maranhão","Suape"],Sm={USF:"USF",POLICLINICA:"Policlínica",CAPS:"CAPS",UPA:"UPA",HOSPITAL:"Hospital",CEO:"CEO",SEDE:"Sede"};function $s(e){return fe(String((e==null?void 0:e.neighborhood)||"").trim())}function hi(e){return $s(e)||di}function Wl(e){return e===di?"Sem bairro":e}function jm(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}const Vb=Na`
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Gb=k.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  flex: 1 1 160px;

  @media (max-width: 767px) {
    flex: 1 1 110px;
  }
`,qb=k.button`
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
    background: ${({$dotColor:e})=>e||Et.CRITICAL.accent};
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
`,Kb=k.div`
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
`,Nm=k.button`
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
`,Yb=k.div`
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
  animation: ${Vb} 200ms cubic-bezier(0.2, 0.8, 0.2, 1);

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
`,Qb=k.div`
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
`,Xb=k.button`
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
`,Jb=k.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  max-height: 92px;
  overflow-y: auto;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
`,km=k.button`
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
    background: ${Et.CRITICAL.accent};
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
`,Zb=k.div`
  max-height: min(360px, 52vh);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
`,ev=k.div`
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
`,tv=k.button`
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
    color: ${Et.CRITICAL.text};
  }

  .u-stat-off24 {
    color: ${Et.OFFLINE_24H.text};
  }

  .u-stat-msg {
    color: ${ma};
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
`,nv=k.div`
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
`,rv=k.div`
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
`;function ov({units:e=[],selectedUnitId:o=null,neighborhoodFilter:i="ALL",onNeighborhoodFilterChange:l,onSelectUnit:d}){var ze,Re,be;const[p,m]=w.useState(!1),[g,x]=w.useState(""),[H,C]=w.useState(0),A=w.useRef(null),O=w.useRef(null),J=w.useMemo(()=>e.find(T=>Number(T.id)===Number(o))||e[0]||null,[e,o]),oe=w.useMemo(()=>{var V,X;const T=new Map;for(const S of e){const B=hi(S),Ne=T.get(B)||{key:B,label:Wl(B),count:0,criticalCount:0,totalMachines:0};Ne.count+=1,Ne.criticalCount+=Number(((V=S.summary)==null?void 0:V.CRITICAL)||0),Ne.totalMachines+=Number(((X=S.summary)==null?void 0:X.total)||0),T.set(B,Ne)}return[...T.values()].sort((S,B)=>S.key===di?1:B.key===di?-1:S.label.localeCompare(B.label,"pt-BR"))},[e]),se=w.useMemo(()=>i==="ALL"?"ALL":oe.some(T=>T.key===i)?i:"ALL",[i,oe]),W=w.useMemo(()=>se==="ALL"?e:e.filter(T=>hi(T)===se),[e,se]),q=w.useMemo(()=>{const T=jm(g.trim());return T?W.filter(V=>jm(`${fe(V.name)} ${V.code||""} ${$s(V)} ${Sm[V.unit_type]||V.unit_type||""}`).includes(T)):W},[W,g]),E=w.useMemo(()=>{if(!(se==="ALL"&&!g.trim()&&oe.length>1))return[{key:"FLAT",label:null,items:q}];const V=new Map;for(const X of q){const S=hi(X);V.has(S)||V.set(S,{key:S,label:Wl(S),items:[]}),V.get(S).items.push(X)}return[...V.values()].sort((X,S)=>X.key===di?1:S.key===di?-1:X.label.localeCompare(S.label,"pt-BR"))},[q,se,g,oe.length]),I=w.useMemo(()=>E.flatMap(T=>T.items),[E]);w.useEffect(()=>{if(!p)return;const T=V=>{A.current&&!A.current.contains(V.target)&&m(!1)};return document.addEventListener("mousedown",T),()=>document.removeEventListener("mousedown",T)},[p]),w.useEffect(()=>{const T=V=>{var X,S;if((V.ctrlKey||V.metaKey)&&V.key.toLowerCase()==="k"){const B=String(((X=document.activeElement)==null?void 0:X.tagName)||"").toLowerCase();if(!!((S=document.activeElement)!=null&&S.closest('[role="dialog"]'))&&(B==="input"||B==="textarea"||B==="select"))return;V.preventDefault(),m(me=>!me)}else V.key==="Escape"&&p&&m(!1)};return window.addEventListener("keydown",T),()=>window.removeEventListener("keydown",T)},[p]),w.useEffect(()=>{if(p){const T=I.findIndex(V=>Number(V.id)===Number(o));C(T>=0?T:0),setTimeout(()=>{var V;return(V=O.current)==null?void 0:V.focus()},20)}else x("")},[p]),w.useEffect(()=>{C(0)},[se,g]);const pe=T=>{T&&(d&&d(T.id),m(!1))},Q=T=>{if(W.length<=1)return;const V=W.findIndex(S=>Number(S.id)===Number(o)),X=V<0?0:(V+T+W.length)%W.length;d&&d(W[X].id)},he=T=>{if(T.key==="ArrowDown")T.preventDefault(),I.length>0&&C(V=>(V+1)%I.length);else if(T.key==="ArrowUp")T.preventDefault(),I.length>0&&C(V=>(V-1+I.length)%I.length);else if(T.key==="Enter"){T.preventDefault();const V=I[H];V&&pe(V)}else T.key==="Escape"&&(T.preventDefault(),m(!1))},ie=se!=="ALL"?Wl(se):$s(J)||"Todas",Se=fe((J==null?void 0:J.name)||"Selecionar unidade"),b=Number(((ze=J==null?void 0:J.summary)==null?void 0:ze.total)||0),Be=Number(((Re=J==null?void 0:J.summary)==null?void 0:Re.CRITICAL)||0)>0,ge=Number(((be=J==null?void 0:J.summary)==null?void 0:be.OFFLINE_24H)||0)>0,je=Be?Et.CRITICAL.accent:ge?Et.OFFLINE_24H.accent:null,D=W.findIndex(T=>Number(T.id)===Number(o)),ae=se==="ALL"?"todas as unidades":`bairro ${Wl(se)}`;return r.jsxs(Gb,{ref:A,"data-unit-picker":"root",children:[r.jsxs(qb,{type:"button","data-unit-picker":"trigger",$open:p,$hasFilter:se!=="ALL",$dotColor:je,"aria-haspopup":"listbox","aria-expanded":p,title:`Unidade ativa: ${Se} · ${ie} (${b} estações) — Clique ou pressione Ctrl+K para filtrar por bairro`,onClick:()=>m(T=>!T),children:[r.jsxs("span",{className:"p-bairro",children:[r.jsx(mc,{size:12}),r.jsx("span",{children:ie})]}),r.jsx("span",{className:"p-sep","aria-hidden":"true"}),r.jsx("span",{className:"p-unit",children:Se}),r.jsx("span",{className:"p-cnt",children:b}),je&&r.jsx("span",{className:"p-alert-dot","aria-hidden":"true"}),r.jsx("span",{className:"p-chev","aria-hidden":"true",children:r.jsx(ic,{size:13})})]}),W.length>1&&r.jsxs(Kb,{"aria-label":"Alternar rapidamente entre unidades",children:[r.jsx(Nm,{type:"button","data-unit-picker":"prev",onClick:()=>Q(-1),title:`Unidade anterior em ${ae} (${D>=0?`${D+1}/${W.length}`:W.length})`,"aria-label":`Unidade anterior em ${ae}`,children:r.jsx(up,{size:13})}),r.jsx(Nm,{type:"button","data-unit-picker":"next",onClick:()=>Q(1),title:`Próxima unidade em ${ae} (${D>=0?`${D+1}/${W.length}`:W.length})`,"aria-label":`Próxima unidade em ${ae}`,children:r.jsx(Hd,{size:13})})]}),p&&r.jsxs(Yb,{role:"dialog","aria-label":"Selecionar unidade de saúde por bairro","data-unit-picker":"popover",children:[r.jsxs(Qb,{children:[r.jsx("span",{className:"s-ico","aria-hidden":"true",children:r.jsx(dp,{size:14})}),r.jsx("input",{ref:O,type:"text","data-unit-picker":"search",placeholder:"Buscar unidade, sigla ou bairro...","aria-label":"Buscar unidade, sigla ou bairro",value:g,onChange:T=>x(T.target.value),onKeyDown:he}),g&&r.jsx(Xb,{type:"button",onClick:()=>x(""),title:"Limpar busca","aria-label":"Limpar busca",children:r.jsx(qr,{size:13})})]}),r.jsxs(Jb,{role:"tablist","aria-label":"Filtrar unidades por bairro",children:[r.jsxs(km,{type:"button",role:"tab","aria-selected":se==="ALL","data-neighborhood-chip":"ALL",$active:se==="ALL",onClick:()=>l&&l("ALL"),children:[r.jsx("span",{children:"Todos"}),r.jsx("span",{className:"n-cnt",children:e.length})]}),oe.map(T=>{const V=se===T.key;return r.jsxs(km,{type:"button",role:"tab","aria-selected":V,"data-neighborhood-chip":T.key,$active:V,onClick:()=>l&&l(V?"ALL":T.key),title:`${T.label}: ${T.count} ${T.count===1?"unidade":"unidades"} (${T.totalMachines} PCs)`,children:[T.criticalCount>0&&r.jsx("span",{className:"n-dot","aria-hidden":"true"}),r.jsx("span",{children:T.label}),r.jsx("span",{className:"n-cnt",children:T.count})]},T.key)})]}),r.jsx(Zb,{role:"listbox","aria-label":"Lista de unidades de saúde",children:I.length===0?r.jsxs(nv,{children:[r.jsx("span",{children:"Nenhuma unidade encontrada para esse filtro."}),r.jsx("button",{type:"button",onClick:()=>{x(""),l&&l("ALL")},children:"Mostrar todas as unidades"})]}):E.map(T=>r.jsxs(Qt.Fragment,{children:[T.label&&r.jsxs(ev,{children:[r.jsxs("span",{className:"g-left",children:[r.jsx(mc,{size:11}),r.jsx("span",{children:T.label})]}),r.jsxs("span",{className:"g-cnt",children:[T.items.length," ",T.items.length===1?"unidade":"unidades"]})]}),T.items.map(V=>{var F,Ye,Ze,vt;const X=I.findIndex(Tt=>Number(Tt.id)===Number(V.id)),S=Number(V.id)===Number(o),B=X===H,Ne=fe(V.name),me=$s(V),Me=Sm[V.unit_type]||V.unit_type||"USF",xe=Number(((F=V.summary)==null?void 0:F.total)||0),K=Number(((Ye=V.summary)==null?void 0:Ye.CRITICAL)||0),ce=Number(((Ze=V.summary)==null?void 0:Ze.OFFLINE_24H)||0),Pe=Number(((vt=V.summary)==null?void 0:vt.pending_messages)||0);return r.jsxs(tv,{type:"button",role:"option","aria-selected":S,"data-unit-option":V.id,$selected:S,$highlighted:B,onMouseEnter:()=>C(X),onClick:()=>pe(V),children:[r.jsxs("div",{className:"u-main",children:[r.jsx("div",{className:"u-title",children:r.jsx("span",{className:"u-name-txt",children:Ne})}),r.jsxs("div",{className:"u-sub",children:[r.jsx("span",{children:Me}),V.code&&r.jsxs("span",{children:["· ",V.code]}),!T.label&&me&&r.jsxs("span",{children:["· ",me]})]})]}),r.jsxs("div",{className:"u-right",children:[K>0&&r.jsxs("span",{className:"u-stat u-stat-crit",title:`${K} em estado crítico`,children:["● ",K]}),ce>0&&r.jsxs("span",{className:"u-stat u-stat-off24",title:`${ce} offline há mais de 24h`,children:[r.jsx(es,{size:10}),ce]}),Pe>0&&r.jsxs("span",{className:"u-stat u-stat-msg",title:`${Pe} mensagem(ns) pendente(s)`,children:[r.jsx(_s,{size:10}),Pe]}),r.jsxs("span",{className:"u-pcs",children:[xe," ",xe===1?"PC":"PCs"]}),r.jsx("span",{className:"u-check","aria-hidden":"true",children:S&&r.jsx(sr,{size:13,strokeWidth:2.4})})]})]},V.id)})]},T.key))}),r.jsxs(rv,{children:[r.jsxs("span",{children:[I.length," de ",e.length," ",e.length===1?"unidade":"unidades"," · ",oe.length," ",oe.length===1?"bairro":"bairros"]}),r.jsx("span",{children:"↑↓ navegar · Enter abrir · Esc"})]})]})]})}const sv=[{value:"USF",label:"USF — Unidade de Saúde da Família"},{value:"POLICLINICA",label:"Policlínica Municipal"},{value:"CAPS",label:"CAPS — Centro de Atenção Psicossocial"},{value:"UPA",label:"UPA — Unidade de Pronto Atendimento"},{value:"HOSPITAL",label:"Hospital Municipal"},{value:"CEO",label:"CEO — Centro de Especialidades"},{value:"SEDE",label:"Sede Administrativa / Central TI"}],yd=[{value:"LOBBY",group:"CORP",label:"Recepção Empresarial",desc:"Balcão corporativo, sofá lounge e TV"},{value:"OPEN",group:"CORP",label:"Escritório Corporativo",desc:"Ilhas de trabalho, vidro e multifuncional"},{value:"EXEC",group:"CORP",label:"Gabinete / Diretoria",desc:"Mesa executiva em L, lounge e credenza"},{value:"MEET",group:"CORP",label:"Sala de Reuniões",desc:'Mesa de conferência, TV 75" e café'},{value:"TI",group:"CORP",label:"Sala Técnica / TI",desc:"Rack de servidores 42U e piso técnico"},{value:"REC",group:"CLINIC",label:"Recepção Clínica",desc:"Balcão em L, longarina e triagem"},{value:"CONS",group:"CLINIC",label:"Consultório",desc:"Maca clínica, pia e biombo"},{value:"FARM",group:"CLINIC",label:"Farmácia / Vacina",desc:"Estantes médicas e câmara fria"},{value:"ADM",group:"CLINIC",label:"Admin / Enfermagem",desc:"Coordenação e apoio assistencial"}],iv=[{value:1,label:"1º Andar (Térreo)"},{value:2,label:"2º Andar"},{value:3,label:"3º Andar"}];function _m(e,o="SETOR"){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9\s-]/g," ").trim().replace(/\s+/g,"-").replace(/-+/g,"-").slice(0,16)||o}function Em(e,o=""){const i=String((e==null?void 0:e.room_theme)||"").trim().toUpperCase();if(["REC","CONS","FARM","ADM","TI","LOBBY","OPEN","EXEC","MEET"].includes(i))return i;const l=`${(e==null?void 0:e.code)||""} ${(e==null?void 0:e.name)||""}`.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();return l.includes("GABINET")||l.includes("DIRET")||l.includes("SECRET")?"EXEC":l.includes("REUNI")||l.includes("CONFER")||l.includes("AUDIT")?"MEET":l.includes("LOBBY")||l.includes("HALL")||l.includes("PROTOCOL")?"LOBBY":l.includes("TI")||l.includes("CPD")||(e==null?void 0:e.id)===8?"TI":String(o||"").toUpperCase()==="SEDE"?"OPEN":l.includes("REC")||l.includes("ACOLH")||(e==null?void 0:e.id)===1?"REC":l.includes("CONS")||l.includes("MED")||l.includes("PSI")||(e==null?void 0:e.id)===2?"CONS":l.includes("FAR")||l.includes("VAC")||l.includes("LAB")||(e==null?void 0:e.id)===3?"FARM":"ADM"}const av=k.div`
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(36, 41, 37, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
`,lv=k.div`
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
`,cv=k.div`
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
`,uv=k.button`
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
`,Cm=k.div`
  display: flex;
  gap: 6px;
  padding: 10px 20px 0;
  background: #f8faf8;
  border-bottom: 1px solid #e4e8e3;
  flex-wrap: wrap;
`,oi=k.button`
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
`,dv=k.form`
  padding: 16px 20px 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 13px;
`,si=k.div`
  display: grid;
  grid-template-columns: ${({$cols:e})=>e||"1fr"};
  gap: 10px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`,Nn=k.div`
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
`,pv=k.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;

  @media (max-width: 540px) {
    grid-template-columns: repeat(2, 1fr);
  }
`,fv=k.button`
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
`,bd=k.label`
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
`,hv=k.div`
  border: 1px solid #e4e8e3;
  border-radius: 7px;
  padding: 10px 12px;
  background: #f8faf8;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,mv=k.button`
  align-self: flex-start;
  background: none;
  border: none;
  padding: 0;
  color: #52796b;
  font-size: 0.7rem;
  font-weight: 700;
  cursor: pointer;
  text-decoration: underline;
`,aa=k.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:e})=>e==="danger"?"rgba(220, 38, 38, 0.08)":"rgba(217, 119, 6, 0.1)"};
  border: 1px solid
    ${({$tone:e})=>e==="danger"?"rgba(220, 38, 38, 0.35)":"rgba(217, 119, 6, 0.35)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":"#92400E"};
`,gv=k.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 6px;
  border-top: 1px solid #e4e8e3;
`,$m=k.button`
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
`;function xv({isOpen:e,initialMode:o="CREATE_UNIT",units:i=[],activeUnit:l=null,targetSector:d=null,machines:p=[],onClose:m,onCreateUnit:g,onUpdateUnit:x,onDeleteUnit:H,onCreateSector:C,onUpdateSector:A,onDeleteSector:O,onApplyCorporateTemplate:J=null,onReorganizeUnitLayout:oe=null,defaultFloorLevel:se=1}){var et;const[W,q]=w.useState(o),[E,I]=w.useState(!1),[pe,Q]=w.useState(""),[he,ie]=w.useState(""),[Se,b]=w.useState(""),[Be,ge]=w.useState(!1),[je,D]=w.useState("USF"),[ae,ze]=w.useState(""),[Re,be]=w.useState(""),[T,V]=w.useState(!0),[X,S]=w.useState(""),B=w.useMemo(()=>{const Y=new Set(Wb);for(const Ue of i){const ot=$s(Ue);ot&&Y.add(ot)}return[...Y].sort((Ue,ot)=>Ue.localeCompare(ot,"pt-BR"))},[i]),[Ne,me]=w.useState(""),[Me,xe]=w.useState(""),[K,ce]=w.useState(!1),[Pe,F]=w.useState("CONS"),[Ye,Ze]=w.useState(1),[vt,Tt]=w.useState(!0),[Xt,ut]=w.useState(!0),[Qe,Ct]=w.useState(!1),[Ut,Jt]=w.useState(""),[Wt,bn]=w.useState(""),[at,_n]=w.useState("9"),[Xe,Vt]=w.useState("5"),[Pt,cn]=w.useState(""),Zt=w.useMemo(()=>i.filter(Y=>Number(Y.id)!==Number(l==null?void 0:l.id)),[i,l]),Rt=w.useMemo(()=>((l==null?void 0:l.sectors)||[]).filter(Y=>Number(Y.id)!==Number(d==null?void 0:d.id)),[l,d]),wt=w.useMemo(()=>d?p.filter(Y=>Number(Y.sector_id)===Number(d.id)).length:0,[p,d]),Wn=Number(((et=l==null?void 0:l.summary)==null?void 0:et.total)??p.length??0),lr=l==null?void 0:l.id,Ar=d==null?void 0:d.id;if(w.useEffect(()=>{var Y,Ue;e&&(q(o),Q(""),I(!1),o==="CREATE_UNIT"?(ie(""),b(""),ge(!1),D("USF"),ze(""),be(""),V(!0)):o==="EDIT_UNIT"&&l?(ie(fe(l.name||"")),b(l.code||""),ge(!0),D(l.unit_type||"USF"),ze($s(l)),be(fe(l.address||""))):o==="DELETE_UNIT"?S((Y=Zt[0])!=null&&Y.id?String(Zt[0].id):""):o==="CREATE_SECTOR"?(me(""),xe(""),ce(!1),F((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),Ze(Math.max(1,Number(se||1))),Tt(!0),ut(!0),Ct(!1),Jt(""),bn(""),_n((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),Vt((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):o==="EDIT_SECTOR"&&d?(me(fe(d.name||"")),xe(d.code||""),ce(!0),F(Em(d,l==null?void 0:l.unit_type)),Ze(Math.max(1,Number(d.floor_level||1))),Tt(!1),Ct(!1),Jt(String(d.bounds_x??0)),bn(String(d.bounds_z??0)),_n(String(d.width_3d??9)),Vt(String(d.depth_3d??5))):o==="DELETE_SECTOR"&&cn((Ue=Rt[0])!=null&&Ue.id?String(Rt[0].id):""))},[e,o,lr,Ar]),!e)return null;const Mt=Y=>{var Ue,ot;Q(""),q(Y),Y==="CREATE_UNIT"?(ie(""),b(""),ge(!1),D("USF"),ze(""),be(""),V(!0)):Y==="EDIT_UNIT"&&l?(ie(fe(l.name||"")),b(l.code||""),ge(!0),D(l.unit_type||"USF"),ze($s(l)),be(fe(l.address||""))):Y==="DELETE_UNIT"?S((Ue=Zt[0])!=null&&Ue.id?String(Zt[0].id):""):Y==="CREATE_SECTOR"?(me(""),xe(""),ce(!1),F((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),Ze(Math.max(1,Number(se||1))),Tt(!0),ut(!0),Ct(!1),Jt(""),bn(""),_n((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),Vt((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):Y==="EDIT_SECTOR"&&d?(me(fe(d.name||"")),xe(d.code||""),ce(!0),F(Em(d,l==null?void 0:l.unit_type)),Ze(Math.max(1,Number(d.floor_level||1))),Tt(!1),Ct(!1),Jt(String(d.bounds_x??0)),bn(String(d.bounds_z??0)),_n(String(d.width_3d??9)),Vt(String(d.depth_3d??5))):Y==="DELETE_SECTOR"&&cn((ot=Rt[0])!=null&&ot.id?String(Rt[0].id):"")},cr=async Y=>{Y.preventDefault(),Q(""),I(!0);try{W==="CREATE_UNIT"?await g({name:he,code:Se,unit_type:je,neighborhood:ae,address:Re,create_default_sectors:T,corporate_template:je==="SEDE"?T:!1}):W==="EDIT_UNIT"&&l?await x(l.id,{name:he,code:Se,unit_type:je,neighborhood:ae,address:Re}):W==="DELETE_UNIT"&&l?await H(l.id,{target_unit_id:X?Number(X):void 0}):W==="CREATE_SECTOR"&&l?await C(l.id,{name:Ne,code:Me,room_theme:Pe,floor_level:Number(Ye||1),auto_size:Xt,...Xt?{}:{width_3d:Number(at||9),depth_3d:Number(Xe||5)},...vt?{}:{bounds_x:Ut===""?void 0:Number(Ut),bounds_z:Wt===""?void 0:Number(Wt)}}):W==="EDIT_SECTOR"&&d?await A(d.id,{name:Ne,code:Me,room_theme:Pe,floor_level:Number(Ye||1),width_3d:Number(at||9),depth_3d:Number(Xe||5),bounds_x:Ut===""?void 0:Number(Ut),bounds_z:Wt===""?void 0:Number(Wt)}):W==="DELETE_SECTOR"&&d&&await O(d.id,{target_sector_id:Pt?Number(Pt):void 0}),m()}catch(Ue){Q((Ue==null?void 0:Ue.message)||"Não foi possível concluir a operação.")}finally{I(!1)}},Tr=W==="EDIT_SECTOR"||W==="DELETE_SECTOR",Qr={CREATE_UNIT:"Cadastrar Nova Unidade de Saúde",EDIT_UNIT:`Editar Unidade — ${fe((l==null?void 0:l.name)||"")}`,DELETE_UNIT:`Excluir Unidade — ${fe((l==null?void 0:l.name)||"")}`,CREATE_SECTOR:`Novo Setor em ${fe((l==null?void 0:l.name)||"Unidade")}`,EDIT_SECTOR:`Editar Setor — ${fe((d==null?void 0:d.name)||"")}`,DELETE_SECTOR:`Excluir Setor — ${fe((d==null?void 0:d.name)||"")}`}[W];return r.jsx(av,{onClick:()=>!E&&m(),children:r.jsxs(lv,{onClick:Y=>Y.stopPropagation(),role:"dialog","aria-modal":"true",children:[r.jsxs(cv,{children:[r.jsxs("div",{children:[r.jsxs("div",{className:"m-kicker",children:["ESTRUTURA DA REDE // ",l?fe(l.code):"RMM"]}),r.jsx("div",{className:"m-title",children:Qr})]}),r.jsx(uv,{type:"button",onClick:()=>!E&&m(),title:"Fechar",children:"✕"})]}),Tr?r.jsxs(Cm,{children:[r.jsx(oi,{type:"button",$active:W==="EDIT_SECTOR",onClick:()=>Mt("EDIT_SECTOR"),children:"Editar Setor"}),r.jsx(oi,{type:"button",$danger:!0,$active:W==="DELETE_SECTOR",onClick:()=>Mt("DELETE_SECTOR"),children:"Excluir Setor"})]}):r.jsxs(Cm,{children:[r.jsx(oi,{type:"button",$active:W==="CREATE_UNIT",onClick:()=>Mt("CREATE_UNIT"),children:"+ Nova Unidade"}),l&&r.jsxs(r.Fragment,{children:[r.jsx(oi,{type:"button",$active:W==="CREATE_SECTOR",onClick:()=>Mt("CREATE_SECTOR"),children:"+ Novo Setor"}),r.jsx(oi,{type:"button",$active:W==="EDIT_UNIT",onClick:()=>Mt("EDIT_UNIT"),children:"Editar Unidade"}),r.jsx(oi,{type:"button",$danger:!0,$active:W==="DELETE_UNIT",onClick:()=>Mt("DELETE_UNIT"),children:"Excluir Unidade"})]})]}),r.jsxs(dv,{onSubmit:cr,children:[pe&&r.jsx(aa,{$tone:"danger",children:pe}),(W==="CREATE_UNIT"||W==="EDIT_UNIT")&&r.jsxs(r.Fragment,{children:[r.jsxs(si,{$cols:"2fr 1fr",children:[r.jsxs(Nn,{children:[r.jsx("label",{children:"Nome da Unidade de Saúde *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: USF Camela / UPA Ipojuca",value:he,onChange:Y=>{const Ue=Y.target.value;ie(Ue),!Be&&W==="CREATE_UNIT"&&b(_m(Ue,"UNI"))}})]}),r.jsxs(Nn,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única"})]}),r.jsx("input",{type:"text",placeholder:"Ex: USF-CAM",value:Se,onChange:Y=>{ge(!0),b(Y.target.value.toUpperCase())}})]})]}),r.jsxs(si,{$cols:"1fr 1fr",children:[r.jsxs(Nn,{children:[r.jsx("label",{children:"Tipo de Estabelecimento"}),r.jsx("select",{value:je,onChange:Y=>D(Y.target.value),children:sv.map(Y=>r.jsx("option",{value:Y.value,children:Y.label},Y.value))})]}),r.jsxs(Nn,{children:[r.jsxs("label",{children:["Bairro / Distrito",r.jsx("span",{className:"hint",children:"Filtro da navbar"})]}),r.jsx("input",{type:"text",list:"rmm-ipojuca-neighborhoods",placeholder:"Ex: Camela, Nossa Senhora do Ó...",value:ae,onChange:Y=>ze(Y.target.value)}),r.jsx("datalist",{id:"rmm-ipojuca-neighborhoods",children:B.map(Y=>r.jsx("option",{value:Y},Y))})]})]}),r.jsxs(Nn,{children:[r.jsx("label",{children:"Endereço / Referência"}),r.jsx("input",{type:"text",placeholder:"Ex: Av. Principal, próximo à praça central",value:Re,onChange:Y=>be(Y.target.value)})]}),W==="CREATE_UNIT"&&r.jsxs(bd,{children:[r.jsx("input",{type:"checkbox",checked:T,onChange:Y=>V(Y.target.checked)}),r.jsx("span",{children:je==="SEDE"?"Gerar planta empresarial pronta (2 andares · 8 salas corporativas: Recepção, Regulação, Vigilância, TI, Gabinete, Reuniões, Financeiro e RH)":"Criar planta inicial com 4 setores padrão (Recepção, Consultório, Farmácia e Adm)"})]}),W==="EDIT_UNIT"&&l&&J&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(45, 106, 79, 0.25)",background:"rgba(45, 106, 79, 0.05)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Edifício Empresarial (2 andares):"})," configura esta unidade como"," ",r.jsx("code",{children:"SEDE"})," e adiciona salas corporativas no 1º e 2º andar preservando setores que já possuem PCs."]}),r.jsx("button",{type:"button",disabled:E,onClick:async()=>{I(!0),Q("");try{await J(l.id),m()}catch(Y){Q((Y==null?void 0:Y.message)||"Falha ao aplicar planta empresarial.")}finally{I(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #2D6A4F",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Aplicar planta 2 andares"})]}),W==="EDIT_UNIT"&&l&&(l.sectors||[]).length>=2&&oe&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(51, 65, 85, 0.22)",background:"rgba(51, 65, 85, 0.04)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Balancear corredores da planta:"})," redistribui automaticamente as"," ",(l.sectors||[]).length," salas em corredores simétricos (com galeria de ligação em 1ª Pessoa), preservando todos os computadores e nomes."]}),r.jsx("button",{type:"button",disabled:E,"data-modal-reorganize":"true",onClick:async()=>{I(!0),Q("");try{await oe(l.id),m()}catch(Y){Q((Y==null?void 0:Y.message)||"Falha ao reorganizar corredores da planta.")}finally{I(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #334155",background:"#FFFFFF",color:"#242925",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Reorganizar corredores"})]})]}),W==="DELETE_UNIT"&&l&&r.jsxs(r.Fragment,{children:[Zt.length===0?r.jsxs(aa,{$tone:"danger",children:["Esta é a única unidade ativa no painel. Crie outra unidade antes de excluir"," ",r.jsx("strong",{children:fe(l.name)}),"."]}):r.jsxs(aa,{$tone:"warning",children:["A unidade ",r.jsx("strong",{children:fe(l.name)})," possui"," ",r.jsxs("strong",{children:[(l.sectors||[]).length," setor(es)"]})," e"," ",r.jsxs("strong",{children:[Wn," computador(es)"]})," vinculados. Esta ação remove permanentemente a unidade e todos os seus setores."]}),Zt.length>0&&Wn>0&&r.jsxs(Nn,{children:[r.jsx("label",{children:"Realocar computadores existentes para qual unidade?"}),r.jsx("select",{value:X,onChange:Y=>S(Y.target.value),required:!0,children:Zt.map(Y=>r.jsxs("option",{value:Y.id,children:["[",Y.code,"] ",fe(Y.name)]},Y.id))})]})]}),(W==="CREATE_SECTOR"||W==="EDIT_SECTOR")&&r.jsxs(r.Fragment,{children:[r.jsxs(si,{$cols:"2fr 1fr",children:[r.jsxs(Nn,{children:[r.jsx("label",{children:"Nome do Setor *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: Sala de Vacina, Consultório 02, CPD",value:Ne,onChange:Y=>{const Ue=Y.target.value;me(Ue),!K&&W==="CREATE_SECTOR"&&xe(_m(Ue,"SETOR"))}})]}),r.jsxs(Nn,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única na unidade"})]}),r.jsx("input",{type:"text",placeholder:"Ex: VAC-01",value:Me,onChange:Y=>{ce(!0),xe(Y.target.value.toUpperCase())}})]})]}),r.jsx(si,{$cols:"1fr",children:r.jsxs(Nn,{children:[r.jsxs("label",{children:["Pavimento (Andar)",r.jsx("span",{className:"hint",children:"Permite prédios empresariais de 2+ andares"})]}),r.jsx("select",{value:Ye,onChange:Y=>Ze(Number(Y.target.value)),children:iv.map(Y=>r.jsx("option",{value:Y.value,children:Y.label},Y.value))})]})}),r.jsxs(Nn,{children:[r.jsxs("label",{children:["Estilo do Ambiente & Mobiliário 3D",r.jsx("span",{className:"hint",children:"Salas empresariais ou clínicas"})]}),r.jsx(pv,{children:((l==null?void 0:l.unit_type)==="SEDE"?yd:[...yd.filter(Y=>Y.group==="CLINIC"),...yd.filter(Y=>Y.group==="CORP")]).map(Y=>r.jsxs(fv,{type:"button",$selected:Pe===Y.value,onClick:()=>F(Y.value),children:[r.jsx("div",{className:"t-code",children:Y.value}),r.jsx("div",{className:"t-name",children:Y.label}),r.jsx("div",{className:"t-desc",children:Y.desc})]},Y.value))})]}),r.jsx(mv,{type:"button",onClick:()=>Ct(Y=>!Y),children:Qe?"▾ Ocultar layout e medidas 3D":"▸ Layout e medidas 3D (Avançado)"}),Qe&&r.jsxs(hv,{children:[W==="CREATE_SECTOR"&&r.jsxs(bd,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:vt,onChange:Y=>Tt(Y.target.checked)}),r.jsx("span",{children:"Posicionar automaticamente no próximo espaço livre da planta (sem colisão)"})]}),W==="CREATE_SECTOR"&&r.jsxs(bd,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:Xt,onChange:Y=>ut(Y.target.checked)}),r.jsx("span",{children:"Tamanho automático — a sala assume a medida predominante da unidade e encaixa na malha existente"})]}),r.jsxs(si,{$cols:"repeat(2, 1fr)",children:[r.jsxs(Nn,{children:[r.jsx("label",{children:"Largura da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"4",max:"24",value:at,disabled:W==="CREATE_SECTOR"&&Xt,onChange:Y=>_n(Y.target.value)})]}),r.jsxs(Nn,{children:[r.jsx("label",{children:"Profundidade da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"3.5",max:"16",value:Xe,disabled:W==="CREATE_SECTOR"&&Xt,onChange:Y=>Vt(Y.target.value)})]})]}),(!vt||W==="EDIT_SECTOR")&&r.jsxs(si,{$cols:"repeat(2, 1fr)",children:[r.jsxs(Nn,{children:[r.jsx("label",{children:"Posição X Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:Ut,placeholder:"-4.5, 4.5, 13.5...",onChange:Y=>Jt(Y.target.value)})]}),r.jsxs(Nn,{children:[r.jsx("label",{children:"Posição Z Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:Wt,placeholder:"-3.5 (Norte) ou 3.5 (Sul)",onChange:Y=>bn(Y.target.value)})]})]})]})]}),W==="DELETE_SECTOR"&&d&&r.jsxs(r.Fragment,{children:[Rt.length===0&&wt>0?r.jsxs(aa,{$tone:"danger",children:["O setor ",r.jsx("strong",{children:fe(d.name)})," é o único setor desta unidade e contém ",r.jsxs("strong",{children:[wt," computador(es)"]}),". Crie outro setor antes de excluí-lo para permitir a transferência."]}):r.jsxs(aa,{$tone:"warning",children:["Confirma a exclusão do setor"," ",r.jsx("strong",{children:fe(d.name)})," (",d.code,") da unidade ",r.jsx("strong",{children:fe((l==null?void 0:l.name)||"")}),"?",wt>0?` Os ${wt} computador(es) alocados serão transferidos para o setor selecionado abaixo.`:" Este setor não possui computadores alocados."]}),Rt.length>0&&wt>0&&r.jsxs(Nn,{children:[r.jsx("label",{children:"Transferir computadores deste setor para:"}),r.jsx("select",{value:Pt,onChange:Y=>cn(Y.target.value),required:!0,children:Rt.map(Y=>r.jsxs("option",{value:Y.id,children:["[",Y.code,"] ",fe(Y.name)]},Y.id))})]})]}),r.jsxs(gv,{children:[r.jsx($m,{type:"button",onClick:()=>!E&&m(),disabled:E,children:"Cancelar"}),r.jsx($m,{type:"submit",$variant:W==="DELETE_UNIT"||W==="DELETE_SECTOR"?"danger":"primary",disabled:E||W==="DELETE_UNIT"&&Zt.length===0||W==="DELETE_SECTOR"&&Rt.length===0&&wt>0,children:E?"Processando...":W==="CREATE_UNIT"?"Criar Unidade":W==="EDIT_UNIT"?"Salvar Unidade":W==="DELETE_UNIT"?"Confirmar Exclusão da Unidade":W==="CREATE_SECTOR"?"Criar Setor 3D":W==="EDIT_SECTOR"?"Salvar Setor":"Confirmar Exclusão do Setor"})]})]})]})})}const Vl=.38,Rm=.35,Ig=1.24,yv=.18,bv=3.25;function Rr(e){const o=Math.round(Number((e==null?void 0:e.floor_level)||1));return!Number.isFinite(o)||o<1?1:Math.min(5,o)}function Ag(e=1){return(Math.max(1,Math.round(Number(e||1))||1)-1)*bv}function ii(e=[]){const o=new Set;for(const i of e)o.add(Rr(i));return o.size===0?[1]:Array.from(o).sort((i,l)=>i-l)}function Tg(e){const o=Number(e.bounds_x||0),i=Number(e.bounds_z||0),l=Number(e.width_3d||9),d=Number(e.depth_3d||5),p=l/2,m=d/2,g=Rr(e);return{id:Number(e.id),name:e.name||e.code||`Setor ${e.id}`,roomTheme:String(e.room_theme||"").trim().toUpperCase(),floorLevel:g,floorY:Ag(g),bx:o,bz:i,w:l,d,hw:p,hd:m,x0:o-p,x1:o+p,z0:i-m,z1:i+m}}function ga(e,o,i,l){return Math.min(o,l)-Math.max(e,i)}function vd(e,o,i=[]){const l=i.map(([m,g])=>[Math.max(e,m),Math.min(o,g)]).filter(([m,g])=>g-m>.04).sort((m,g)=>m[0]-g[0]),d=[];let p=e;for(const[m,g]of l)m-p>.04&&d.push([p,m]),p=Math.max(p,g);return o-p>.04&&d.push([p,o]),d}function Pg(e=[],o=1){var q;if(!e.length)return{boxes:[],neighborsBySector:new Map,horizontalBands:[],transversalBands:[],corridorBands:[],doors:[],doorBySector:new Map,hasLayoutWarning:!1,layoutWarningReason:""};const i=e.map(Tg),l=((q=i[0])==null?void 0:q.floorLevel)||Number(o||1),d=new Map;for(const E of i){let I=!1,pe=!1,Q=!1,he=!1;for(const ie of i)ie.id!==E.id&&(ga(E.x0,E.x1,ie.x0,ie.x1)>Rm&&(Math.abs(ie.z1-E.z0)<Vl&&(I=!0),Math.abs(ie.z0-E.z1)<Vl&&(pe=!0)),ga(E.z0,E.z1,ie.z0,ie.z1)>Rm&&(Math.abs(ie.x1-E.x0)<Vl&&(Q=!0),Math.abs(ie.x0-E.x1)<Vl&&(he=!0)));d.set(E.id,{north:I,south:pe,west:Q,east:he})}const p=[...i].sort((E,I)=>E.bz-I.bz||E.bx-I.bx),m=[];for(const E of p){let I=m.find(pe=>Math.abs(pe.bz-E.bz)<.45);I||(I={bz:E.bz,z0:E.z0,z1:E.z1,x0:E.x0,x1:E.x1,boxes:[]},m.push(I)),I.boxes.push(E),I.z0=Math.min(I.z0,E.z0),I.z1=Math.max(I.z1,E.z1),I.x0=Math.min(I.x0,E.x0),I.x1=Math.max(I.x1,E.x1)}m.sort((E,I)=>E.z0-I.z0);const g=i.reduce((E,I)=>Math.min(E,I.x0),1/0),x=[];for(let E=0;E<m.length-1;E+=1){const I=m[E],pe=m[E+1],Q=pe.z0-I.z1;Q>=.8&&x.push({kind:"horizontal",x0:Math.min(I.x0,pe.x0),x1:Math.max(I.x1,pe.x1),z0:I.z1,z1:pe.z0,width:Q,isOpenNorthEdge:!1,isOpenSouthEdge:!1})}const H=x.length>0?Math.min(2.8,Math.max(1.8,x[0].width)):i.some(E=>E.w>=10)?2.2:2;if(m.length>=2)for(let E=0;E<m.length;E+=1){const I=m[E];if(x.some(ie=>Math.abs(I.z0-ie.z1)<.55||Math.abs(I.z1-ie.z0)<.55))continue;const Q=E>0&&Math.abs(I.z0-m[E-1].z1)<.55,he=E<m.length-1&&Math.abs(m[E+1].z0-I.z1)<.55;Q&&!he?x.push({kind:"horizontal",x0:Math.min(g,I.x0),x1:I.x1,z0:I.z1,z1:I.z1+H,width:H,isOpenNorthEdge:!1,isOpenSouthEdge:!0}):he&&!Q&&x.push({kind:"horizontal",x0:Math.min(g,I.x0),x1:I.x1,z0:I.z0-H,z1:I.z0,width:H,isOpenNorthEdge:!0,isOpenSouthEdge:!1})}x.sort((E,I)=>E.z0-I.z0),x.forEach((E,I)=>{E.index=I,x.length===1?E.label=l>1?`Corredor ${l}º Andar`:"Corredor Central":E.label=l>1?`Corredor ${I+1} (${l}º Andar)`:`Corredor ${I+1}`});const C=i.some(E=>{const I=d.get(E.id);return(I==null?void 0:I.north)&&(I==null?void 0:I.south)}),A=[];if(x.length>=2||x.length>=1&&C){const E=Math.min(2.5,Math.max(2,H));for(const Q of x)Q.x0=Math.min(Q.x0,g);let I=Math.min(...x.map(Q=>Q.z0)),pe=Math.max(...x.map(Q=>Q.z1));if(C)for(const Q of i){const he=d.get(Q.id);he!=null&&he.north&&(he!=null&&he.south)&&(I=Math.min(I,Q.z0),pe=Math.max(pe,Q.z1))}A.push({kind:"transversal",index:0,label:l>1?`Galeria de Circulação (${l}º Andar)`:"Galeria de Circulação",x0:g-E,x1:g,z0:I,z1:pe,width:E})}const O=[...x,...A],J=[],oe=new Map;for(const E of i){const I=d.get(E.id)||{north:!1,south:!1,west:!1};let pe=null;for(const Q of x)if(!(ga(E.x0,E.x1,Q.x0,Q.x1)<.5)){if(!I.south){const he=Math.abs(E.z1-Q.z0);he<.6&&(!pe||he<pe.distance)&&(pe={distance:he,side:"north",wallSide:"south",x:(E.x0+E.x1)/2,z:E.z1,corridorIndex:Q.index})}if(!I.north){const he=Math.abs(E.z0-Q.z1);he<.6&&(!pe||he<pe.distance)&&(pe={distance:he,side:"south",wallSide:"north",x:(E.x0+E.x1)/2,z:E.z0,corridorIndex:Q.index})}}if(!pe&&!I.west&&A.length>0){const Q=A[0];Math.abs(E.x0-Q.x1)<.6&&ga(E.z0,E.z1,Q.z0,Q.z1)>Ig&&(pe={distance:Math.abs(E.x0-Q.x1),side:"east",wallSide:"west",x:E.x0,z:(E.z0+E.z1)/2,corridorIndex:-1})}if(pe){const Q={id:E.id,x:pe.x,z:pe.z,side:pe.side,wallSide:pe.wallSide,corridorIndex:pe.corridorIndex};J.push(Q),oe.set(E.id,Q)}}let se=!1,W="";if(C)se=!0,W="Há salas empilhadas sem corredor entre elas neste pavimento.";else if(i.length>=2&&J.length<i.length)se=!0,W="Algumas salas estão sem acesso direto a um corredor.";else if(i.length>=4)for(const E of x){const I=J.filter(Q=>Q.corridorIndex===E.index&&Q.wallSide==="south").length,pe=J.filter(Q=>Q.corridorIndex===E.index&&Q.wallSide==="north").length;if(Math.abs(I-pe)>=2){se=!0,W="Os lados do corredor estão desbalanceados neste pavimento.";break}}return{boxes:i,neighborsBySector:d,horizontalBands:x,transversalBands:A,corridorBands:O,doors:J,doorBySector:oe,hasLayoutWarning:se,layoutWarningReason:W}}function Cw(e=[],o=null,i=null,l=1){const d=Math.max(1,Math.round(Number(l||1))||1),p=e.filter(b=>Rr(b)===d),m=p.length>0?p:e,g=Ag(d),x=Pg(m,d),{boxes:H,horizontalBands:C,transversalBands:A,corridorBands:O,doors:J,doorBySector:oe}=x,se=[],W=new Map,q=yv/2,E=Ig/2,I=(b,Be,ge,je)=>{Be-b>.04&&je-ge>.04&&se.push({minX:b,maxX:Be,minZ:ge,maxZ:je})};for(const b of H){const Be=oe.get(b.id)||null,ge=(Be==null?void 0:Be.wallSide)||null,je=ge==="south",D=ge==="north",ae=ge==="west";if(D){const X=Be.x;I(b.x0,X-E,b.z0-q,b.z0+q),I(X+E,b.x1,b.z0-q,b.z0+q)}else I(b.x0,b.x1,b.z0-q,b.z0+q);if(je){const X=Be.x;I(b.x0,X-E,b.z1-q,b.z1+q),I(X+E,b.x1,b.z1-q,b.z1+q)}else I(b.x0,b.x1,b.z1-q,b.z1+q);if(ae){const X=Be.z;I(b.x0-q,b.x0+q,b.z0,X-E),I(b.x0-q,b.x0+q,X+E,b.z1)}else I(b.x0-q,b.x0+q,b.z0,b.z1);I(b.x1-q,b.x1+q,b.z0,b.z1);const ze=b.roomTheme==="MEET";let Re=b.bx,be=b.bz,T=b.bx,V=b.bz;ae?(Re=b.x0+Math.min(1.02,b.w*.2),be=b.bz,T=b.bx+b.w*.25,V=b.bz):D?(Re=Be?Be.x:b.bx,be=b.z0+Math.min(1.02,b.d*.22),T=ze?b.bx:Re,V=b.bz+b.d*.28):(Re=Be?Be.x:b.bx,be=b.z1-Math.min(1.02,b.d*.22),T=ze?b.bx:Re,V=b.bz-b.d*.28),W.set(b.id,{sectorId:b.id,name:b.name,floorLevel:b.floorLevel,floorY:b.floorY,doorWallSide:ge,entry:[Re,b.floorY+1.62,be],lookAt:[T,b.floorY+1.32,V],box:b})}const pe=A[0]||null;for(const b of C){!!pe&&Math.abs(b.x0-pe.x1)<.45&&ga(b.z0,b.z1,pe.z0,pe.z1)>.6||I(b.x0-q,b.x0+q,b.z0,b.z1),I(b.x1-q,b.x1+q,b.z0,b.z1);const ge=H.filter(D=>Math.abs(D.z1-b.z0)<.45).map(D=>[D.x0,D.x1]);for(const[D,ae]of vd(b.x0,b.x1,ge))I(D,ae,b.z0-q,b.z0+q);const je=H.filter(D=>Math.abs(D.z0-b.z1)<.45).map(D=>[D.x0,D.x1]);for(const[D,ae]of vd(b.x0,b.x1,je))I(D,ae,b.z1-q,b.z1+q)}for(const b of A){I(b.x0-q,b.x0+q,b.z0,b.z1),I(b.x0,b.x1,b.z0-q,b.z0+q),I(b.x0,b.x1,b.z1-q,b.z1+q);const Be=[...C.filter(ge=>Math.abs(ge.x0-b.x1)<.45).map(ge=>[ge.z0,ge.z1]),...H.filter(ge=>Math.abs(ge.x0-b.x1)<.45).map(ge=>[ge.z0,ge.z1])];for(const[ge,je]of vd(b.z0,b.z1,Be))I(b.x1-q,b.x1+q,ge,je)}let Q=1/0,he=-1/0,ie=1/0,Se=-1/0;for(const b of H)Q=Math.min(Q,b.x0),he=Math.max(he,b.x1),ie=Math.min(ie,b.z0),Se=Math.max(Se,b.z1);for(const b of O)Q=Math.min(Q,b.x0),he=Math.max(he,b.x1),ie=Math.min(ie,b.z0),Se=Math.max(Se,b.z1);return Number.isFinite(Q)||(Q=-9,he=9,ie=-6,Se=6),{floorLevel:d,baseY:g,topology:x,horizontalBands:C,transversalBands:A,corridorBands:O,doors:J,wallColliders:se,roomEntries:W,roomBoxes:H,walkBounds:{minX:Q+.32,maxX:he-.32,minZ:ie+.32,maxZ:Se-.32}}}function $w(e,o,i=[],l=[],d=null){const p=d!=null?i.filter(m=>Rr(m)===Number(d)):i;for(const m of p){const g=Tg(m);if(e>=g.x0&&e<=g.x1&&o>=g.z0&&o<=g.z1)return{type:"SECTOR",sectorId:g.id,name:g.name,floorLevel:g.floorLevel}}for(const m of l)if(e>=m.x0&&e<=m.x1&&o>=m.z0&&o<=m.z1)return{type:"CORRIDOR",sectorId:null,name:m.label||(d&&Number(d)>1?`Corredor ${d}º Andar`:"Corredor Central"),floorLevel:Number(d||1)};return{type:"EXTERIOR",sectorId:null,name:"Área Externa",floorLevel:Number(d||1)}}const vv=As(()=>Is(()=>import("./DigitalTwin3D-Cduuachk.js"),__vite__mapDeps([0,1])).then(e=>({default:e.DigitalTwin3D}))),wv=As(()=>Is(()=>import("./ModelShowcase-BLZCwxTy.js"),__vite__mapDeps([2,1]))),Sv=As(()=>Is(()=>import("./InventoryView-BnM2WcBr.js"),[]).then(e=>({default:e.InventoryView}))),jv=As(()=>Is(()=>import("./MonitoringAuditView-BRRAE17n.js"),__vite__mapDeps([3,4])).then(e=>({default:e.MonitoringAuditView}))),Nv=As(()=>Is(()=>import("./SettingsView-BClaUp8N.js"),__vite__mapDeps([5,4])).then(e=>({default:e.SettingsView}))),kv=As(()=>Is(()=>import("./NetworkOverviewView-BKVH_P0s.js"),[]).then(e=>({default:e.NetworkOverviewView}))),_v=As(()=>Is(()=>import("./MessagesInboxView-om1kGfdJ.js"),[])),Im={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão"};function Wd(e){return String(e||"Operador").replace(/\s*\((Admin\s*N2|Suporte\s*N1|Tech\s*N1|Gest[aã]o|Viewer)\)\s*$/i,"").trim()}function Am(e){const o=Wd(e).split(/\s+/).filter(Boolean);return o.length===0?"TI":o.length===1?o[0].slice(0,2).toUpperCase():`${o[0][0]}${o[o.length-1][0]}`.toUpperCase()}const Ev=k.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 10;
  display: flex;
  flex-direction: column;
`,Cv=k.header`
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
`,$v=k.nav`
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
`,ai=k.button`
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
`,Rv=k.main`
  pointer-events: auto;
  flex: 1;
  min-height: 0;
  overflow-y: ${({$lockScroll:e})=>e?"hidden":"auto"};
  overflow-x: hidden;
  background: ${({theme:e})=>e.colors.bgCanvas};

  @media (max-width: 767px) {
    padding-bottom: calc(58px + env(safe-area-inset-bottom, 0px));
  }
`,Iv=k.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,Tm=k.div`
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
`,wd=k.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({$color:e})=>e||"#2D6A4F"};
  display: inline-block;
  flex-shrink: 0;
`,Av=k.nav`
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
`;const Tv=k.div`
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
`;const la=k.button`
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
`,Pv=k.div`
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
`,Mv=k.button`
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
`,zv=k.div`
  position: fixed;
  inset: 0;
  z-index: 80;
  background: rgba(15, 23, 42, 0.36);
  backdrop-filter: blur(2px);
  display: flex;
  justify-content: flex-end;
  pointer-events: auto;
`,Lv=k.aside`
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
`,Er=k.button`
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
`,Ov=k.nav`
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
`,ca=k.button`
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
`,Ns=k.span`
  width: 1px;
  height: 20px;
  background: ${({theme:e})=>e.colors.borderSubtle};
  display: inline-block;
  flex-shrink: 0;

  @media (max-width: 1023px) {
    display: none;
  }
`,Fv=k.div`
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
`,Dv=k.div`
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
`,Bv=k.div`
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
`,Hv=k.div`
  display: none;

  @media (max-width: 1023px) {
    display: block;
    position: fixed;
    inset: 52px 0 0 0;
    z-index: 53;
    background: rgba(15, 23, 42, 0.28);
    pointer-events: auto;
  }
`,Uv=k.button`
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
`,Wv=k.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  pointer-events: none;
  flex-shrink: 0;
`,Vv=k.div`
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
`,Gv=k.button`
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
`,qv=k.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px solid rgba(30, 36, 32, 0.07);
`,Sd=k.button`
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
`,Kv=k.div`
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
`,kn=k.button`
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
`,Yv=k.div`
  flex: 1;
  min-height: 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  pointer-events: none;
  overflow: hidden;
`,Qv=k.button`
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
`,Xv=k.aside`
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
`,jd=k.section`
  padding: 14px 16px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};

  &:last-child {
    border-bottom: none;
  }
`,Nd=k.div`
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
`,Jv=k.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
`,Gl=k.div`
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
`,kd=k.button`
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
`,ua=k.button`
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
`,Zv=k.div`
  display: flex;
  flex-direction: column;
`,ew=k.div`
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
`,tw=k.button`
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
`,Pm=k.p`
  font-size: 0.76rem;
  color: ${({theme:e})=>e.colors.textSecondary};
  line-height: 1.45;
`,nw=k.div`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;
`,rw=k.button`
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
`,ow=k.footer`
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
`,sw=k.div`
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
`,iw=k.button`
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
`,aw=k.div`
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,lw=k.div`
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
`,cw=k.button`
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
`,uw=k.button`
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
`,Vd=k.div`
  position: fixed;
  inset: 0;
  background: ${({theme:e})=>e.colors.bgCanvas};
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,dw=k.aside`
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
`,Mm=86400;function _d(e,o){if(!e)return{isInactive24h:!1,mode:null,seconds:0};const i=e.health_status==="OFFLINE",l=e.last_seen_at?Math.max(0,Math.floor((o-new Date(e.last_seen_at).getTime())/1e3)):0,d=Math.max(0,Math.floor(Number(e.idle_seconds||0)));return i&&l>=Mm?{isInactive24h:!0,mode:"OFFLINE",seconds:l}:!i&&d>=Mm?{isInactive24h:!0,mode:"IDLE",seconds:d}:{isInactive24h:!1,mode:null,seconds:i?l:d}}function li(e){const o=Math.max(0,Math.floor(Number(e||0)));if(o<60)return`${o}s`;const i=Math.floor(o/60);if(i<60)return`${i}m`;const l=Math.floor(i/60);return l<24?`${l}h ${i%60}m`:`${Math.floor(l/24)}d ${l%24}h`}const Gd="rmm.authToken";function zm(){try{return window.sessionStorage.getItem(Gd)||null}catch{return null}}function Ed(e){try{e?window.sessionStorage.setItem(Gd,e):window.sessionStorage.removeItem(Gd)}catch{}}function pw(){const e=w.useMemo(()=>{const o=new URLSearchParams(window.location.search);return o.get("showcase")!=="1"?null:{angle:o.get("angle")||"iso"}},[]);return e?r.jsxs(Jl,{theme:de,children:[r.jsx(Zl,{}),r.jsx(w.Suspense,{fallback:r.jsx(Vd,{children:"Carregando cena de homologação 3D..."}),children:r.jsx(wv,{angle:e.angle})})]}):r.jsx(fw,{})}function fw(){var Ra,Ia,Aa,Ms,Ta,Pa,Ma,_i,za,La,Oa,Fa,Da,Ba,Ha,zs,Io,Ua,Ei,Ci;const[e,o]=w.useState({token:null,user:null,checking:!0}),[i,l]=w.useState(""),[d,p]=w.useState({open:!1,busy:!1,resultMsg:""}),[m,g]=w.useState([]),[x,H]=w.useState(1),[C,A]=w.useState([]),[O,J]=w.useState("MAP"),[oe,se]=w.useState(null),[W,q]=w.useState(null),[E,I]=w.useState(null),[pe,Q]=w.useState(null),[he,ie]=w.useState(null),[Se,b]=w.useState(null),[Be,ge]=w.useState(null),[je,D]=w.useState(null),[ae,ze]=w.useState(null),[Re,be]=w.useState(null),[T,V]=w.useState([]),[X,S]=w.useState([]),[B,Ne]=w.useState([]),[me,Me]=w.useState(!1),[xe,K]=w.useState("ISO"),[ce,Pe]=w.useState("ALL"),[F,Ye]=w.useState(0),Ze=w.useRef(xe);Ze.current=xe;const[vt,Tt]=w.useState(()=>{var h;try{const $=window.localStorage.getItem("rmm.twinQuality");if($==="FAST"||$==="BALANCED"||$==="HIGH")return $;const y=Number(((h=window.navigator)==null?void 0:h.hardwareConcurrency)||8);return y<=2?"FAST":y<=4?"BALANCED":"HIGH"}catch{return"BALANCED"}}),[Xt,ut]=w.useState(()=>{try{return window.localStorage.getItem("pulso_rmm_map_label_mode")==="HOST"?"HOST":"USER"}catch{return"USER"}}),Qe=w.useCallback(h=>{const $=h==="HOST"?"HOST":"USER";ut($);try{window.localStorage.setItem("pulso_rmm_map_label_mode",$)}catch{}},[]),[Ct,Ut]=w.useState("ALL"),[Jt,Wt]=w.useState(null),[bn,at]=w.useState(0),[_n,Xe]=w.useState(0),[Vt,Pt]=w.useState([]),[cn,Zt]=w.useState([]),[Rt,wt]=w.useState(0),[Wn,lr]=w.useState(0),[Ar,Mt]=w.useState(0),[cr,Tr]=w.useState(0),[Qr,et]=w.useState(0),[Y,Ue]=w.useState(null),[ot,So]=w.useState(null),[en,Pr]=w.useState({latestId:0,ids:[]}),[Vn,ur]=w.useState(null),[Mr,dr]=w.useState("TARIFF"),[zr,Xr]=w.useState({}),[Gn,St]=w.useState(null),[zn,qn]=w.useState(null),[Jr,pr]=w.useState(null),[vn,fr]=w.useState(null),[ts,lt]=w.useState(null),[Ln,U]=w.useState(!1),[ns,hr]=w.useState(()=>{try{return window.innerWidth>1023}catch{return!0}}),[Zr,jo]=w.useState(()=>{try{const h=window.localStorage.getItem("rmm.topControlsCollapsed");return h==="0"||h==="1"?h==="1":window.innerWidth<=767}catch{return!1}}),[zt,eo]=w.useState(""),[un,dt]=w.useState(()=>{try{const h=window.localStorage.getItem("rmm.dockCollapsed");return h==="0"||h==="1"?h==="1":window.innerWidth<=1023||window.innerHeight<=640}catch{return!1}}),[dn,Lr]=w.useState(()=>{try{const h=window.localStorage.getItem("rmm.leftRailCollapsed");return h==="0"||h==="1"?h==="1":window.innerWidth<=1366}catch{return!1}}),to=w.useRef(x),tn=w.useRef(je),No=w.useRef(null),Or=w.useRef(((Ra=e.user)==null?void 0:Ra.role)||null);w.useEffect(()=>{var h;Or.current=((h=e.user)==null?void 0:h.role)||null},[(Ia=e.user)==null?void 0:Ia.role]),w.useEffect(()=>{to.current=x},[x]),w.useEffect(()=>{tn.current=je},[je]),w.useEffect(()=>{var h;No.current=(h=Re==null?void 0:Re.machine)!=null&&h.id?Number(Re.machine.id):null},[(Aa=Re==null?void 0:Re.machine)==null?void 0:Aa.id]);const[Kn,Lt]=w.useState(()=>{try{return window.localStorage.getItem("rmm.neighborhoodFilter")||"ALL"}catch{return"ALL"}});w.useEffect(()=>{try{window.localStorage.setItem("rmm.neighborhoodFilter",Kn||"ALL")}catch{}},[Kn]),w.useEffect(()=>{try{window.localStorage.setItem("rmm.dockCollapsed",un?"1":"0")}catch{}},[un]),w.useEffect(()=>{try{window.localStorage.setItem("rmm.topControlsCollapsed",Zr?"1":"0")}catch{}},[Zr]),w.useEffect(()=>{try{window.localStorage.setItem("rmm.leftRailCollapsed",dn?"1":"0")}catch{}},[dn]);const[mr,pn]=w.useState(Date.now()),[no,wi]=w.useState(()=>Date.now()),[rs,ko]=w.useState({furniture:!0,labels:!0}),[Yn,On]=w.useState({isOpen:!1,mode:"CREATE_UNIT",targetSector:null}),Fn=w.useCallback((h="")=>{const $=zm();$&&Ie.logout($),Ed(null),o({token:null,user:null,checking:!1}),Me(!1),g([]),A([]),J("MAP"),be(null),V([]),Ne([]),l(h)},[]),_o=w.useCallback(async()=>{if(e.token)try{await Ie.downloadAgentInstaller(e.token)}catch(h){(h==null?void 0:h.status)===401&&Fn("Sua sessão expirou. Faça login novamente.")}},[e.token,Fn]),Si=w.useCallback(async(h,$)=>{const y=await Ie.login(h,$);return Ed(y.token),l(""),o({token:y.token,user:y.user,checking:!1}),y},[]);w.useEffect(()=>{const h=zm();if(!h){o({token:null,user:null,checking:!1});return}Ie.getMe(h).then($=>{o({token:h,user:$.user,checking:!1})}).catch(()=>{Ed(null),o({token:null,user:null,checking:!1})})},[]);const gr=((Ms=e.user)==null?void 0:Ms.role)==="ADMIN_N2"||((Ta=e.user)==null?void 0:Ta.role)==="TECH_N1",En=(h,$=null)=>{On({isOpen:!0,mode:h,targetSector:$})},Eo=()=>{On(h=>({...h,isOpen:!1}))};w.useEffect(()=>{const h=setInterval(()=>pn(Date.now()),1e3),$=setInterval(()=>wi(Date.now()),3e4);return()=>{clearInterval(h),clearInterval($)}},[]);const xr=h=>{ko($=>({...$,[h]:!$[h]}))},Qn=w.useRef(null),ro=w.useRef(0),Ke=w.useRef(0),oo=w.useCallback(h=>{h&&(Qn.current&&clearTimeout(Qn.current),Qn.current=setTimeout(()=>{Qn.current=null,Ie.getUnits(h).then($=>g($.units||[])).catch(()=>{})},2500))},[]),st=w.useCallback(async(h,$,y,{forceHeavy:M=!1}={})=>{try{const G=M||Date.now()-Ke.current>=6e4,[ye,we,hn,It,Nt,Jn,Ao,Br]=await Promise.all([Ie.getUnits(h),Ie.getMachines(h),G?Ie.getTaskCatalog(h):Promise.resolve(null),Ie.getAlerts(h),Ie.getNetworkDevices(h).catch(()=>({devices:[],open_alerts:[]})),G?Ie.getEnergyOverview(h,{days:30}).catch(()=>null):Promise.resolve(null),G?Ie.getHealthThresholds(h).catch(()=>null):Promise.resolve(null),Or.current==="ADMIN_N2"?Ie.getInventoryChanges(h,{category:"HARDWARE",limit:200}).catch(()=>null):Promise.resolve(null)]);G&&(Ke.current=Date.now());const Rc=we.machines||[];if(g(ye.units||[]),A(Rc),hn!=null&&hn.tasks&&S(hn.tasks),Ne(It.alerts||[]),Pt(Nt.devices||[]),Zt(Nt.open_alerts||[]),Br){const io=(Br.changes||[]).map(ds=>Number(ds.id||0)).filter(ds=>ds>0),To=Math.max(Number(Br.latest_hardware_change_id||0),io.length>0?Math.max(...io):0);Pr({latestId:To,ids:io})}if(Ao!=null&&Ao.thresholds&&ur(Ao.thresholds),Jn!=null&&Jn.by_unit){const io={};for(const To of Jn.by_unit)io[Number(To.unit_id)]=To;Xr(io)}}catch(G){if((G==null?void 0:G.status)===401){Fn("Sua sessão expirou. Faça login novamente.");return}throw G}},[Fn]);w.useEffect(()=>{e.token&&Ie.getAgentVersionInfo().then(h=>se(h)).catch(()=>{})},[e.token]),w.useEffect(()=>{if(!e.token)return;const h=e.token,$=Xy(h,{onConnect:()=>Me(!0),onDisconnect:()=>Me(!1),onMachineUpdated:y=>{const M=Number(to.current),G=Number(y.unit_id),ye=M>0&&G===M;A(we=>we.some(It=>It.id===y.id)?we.map(It=>It.id===y.id?y:It):[...we,y]),Number(y.is_revoked)===1&&Number(tn.current)===Number(y.id)&&(D(null),hr(!1)),be(we=>!we||!we.machine?we:we.machine.id===y.id?!ye||Number(y.is_revoked)===1?null:{...we,machine:y}:we),oo(h)},onMachineDeleted:({id:y})=>{A(M=>M.filter(G=>G.id!==Number(y))),be(M=>{var G;return((G=M==null?void 0:M.machine)==null?void 0:G.id)===Number(y)?null:M}),oo(h)},onMachineSoftwareUpdated:y=>{if(Tr(M=>M+1),y!=null&&y.machine_id){const M=Number(y.machine_id);A(G=>G.map(ye=>Number(ye.id)===M?{...ye,software_count:typeof y.software_count=="number"?y.software_count:ye.software_count,software_updated_at:y.software_updated_at||ye.software_updated_at}:ye)),be(G=>G!=null&&G.machine&&Number(G.machine.id)===M?{...G,machine:{...G.machine,software_count:typeof y.software_count=="number"?y.software_count:G.machine.software_count,software_updated_at:y.software_updated_at||G.machine.software_updated_at}}:G)}},onAlertTriggered:y=>{Ne(M=>[y,...M.filter(G=>G.id!==y.id).slice(0,99)])},onTaskUpdated:y=>{y&&ge({event:y,nonce:Date.now()});const M=tn.current;y&&y.machine_id&&be(G=>{var It;if(!G||Number((It=G.machine)==null?void 0:It.id)!==Number(y.machine_id))return G;const ye=G.tasks||[],hn=ye.some(Nt=>Nt.task_id===y.task_id)?ye.map(Nt=>Nt.task_id===y.task_id?y:Nt):[y,...ye];return{...G,tasks:hn}}),y!=null&&y.machine_id&&Number(y.machine_id)===Number(M)&&Ie.getMachineDiagnostics(h,y.machine_id).then(G=>{Number(tn.current)===Number(y.machine_id)&&be(G)}).catch(()=>{})},onAgentMessage:y=>{if(!y||!y.machine_id)return;const M=Number(y.machine_id);Q({event:y,nonce:Date.now()}),A(ye=>ye.map(we=>Number(we.id)!==M?we:y.direction==="CLIENT_TO_SERVER"?{...we,pending_messages_count:Math.max(0,Number(we.pending_messages_count||0))+1,last_client_message_at:y.created_at||new Date().toISOString(),last_client_message_id:y.id||we.last_client_message_id||null}:y.direction==="SERVER_TO_CLIENT"?{...we,pending_messages_count:0}:we)),be(ye=>!(ye!=null&&ye.machine)||Number(ye.machine.id)!==M?ye:y.direction==="CLIENT_TO_SERVER"?{...ye,machine:{...ye.machine,pending_messages_count:Math.max(0,Number(ye.machine.pending_messages_count||0))+1,last_client_message_at:y.created_at||new Date().toISOString(),last_client_message_id:y.id||ye.machine.last_client_message_id||null}}:y.direction==="SERVER_TO_CLIENT"?{...ye,machine:{...ye.machine,pending_messages_count:0}}:ye),Ie.getUnits(h).then(ye=>g(ye.units||[])).catch(()=>{});const G=Number(tn.current||No.current||0);!G||M!==G||V(ye=>y.id!==void 0&&ye.some(we=>we.id===y.id)?ye:[...ye,y])},onAgentMessagesAck:y=>{if(!y||!y.machine_id)return;const M=Number(y.machine_id);ie({event:y,nonce:Date.now()}),A(G=>G.map(ye=>Number(ye.id)===M?{...ye,pending_messages_count:0}:ye)),be(G=>G!=null&&G.machine&&Number(G.machine.id)===M?{...G,machine:{...G.machine,pending_messages_count:0}}:G),Ie.getUnits(h).then(G=>g(G.units||[])).catch(()=>{})},onAgentMessagesDelivered:y=>{if(!y||!y.machine_id)return;const M=Number(y.machine_id);if(b({event:y,nonce:Date.now()}),Number(tn.current)===M&&Array.isArray(y.message_ids)){const G=new Set(y.message_ids.map(ye=>Number(ye)));V(ye=>ye.map(we=>G.has(Number(we.id))?{...we,delivered_to_agent:1}:we))}},onUnitsUpdated:y=>{Array.isArray(y==null?void 0:y.units)&&g(y.units)},onAuditCreated:y=>{y&&y.id&&q(y)},onPoliciesUpdated:()=>{at(y=>y+1)},onPolicyMachineSynced:()=>{at(y=>y+1)},onRemoteConfigUpdated:()=>{Xe(y=>y+1)},onRemoteSessionUpdated:()=>{Xe(y=>y+1)},onRemoteMachineUpdated:()=>{Xe(y=>y+1)},onNetworkDeviceUpdated:y=>{if(wt(M=>M+1),(y==null?void 0:y.action)==="deleted"&&y.device_id){Pt(M=>M.filter(G=>Number(G.id)!==Number(y.device_id)));return}y!=null&&y.device&&Pt(M=>M.some(ye=>Number(ye.id)===Number(y.device.id))?M.map(ye=>Number(ye.id)===Number(y.device.id)?y.device:ye):[y.device,...M])},onNetworkDiscoveryCompleted:y=>{St({...y,nonce:Date.now()})},onNetworkAlert:y=>{wt(M=>M+1),y!=null&&y.alert&&Zt(M=>{const G=Number(y.alert.id);return y.action==="resolved"?M.filter(we=>Number(we.id)!==G):M.some(we=>Number(we.id)===G)?M.map(we=>Number(we.id)===G?y.alert:we):[y.alert,...M]})},onNetworkProbeUpdated:()=>{wt(y=>y+1)},onNetworkPrintUpdated:()=>{wt(y=>y+1)},onEnergyUpdated:()=>{lr(y=>y+1),Ie.getEnergyOverview(h,{days:30}).then(y=>{if(y!=null&&y.by_unit){const M={};for(const G of y.by_unit)M[Number(G.unit_id)]=G;Xr(M)}}).catch(()=>{})},onPowerSchedulesUpdated:()=>{Mt(y=>y+1)},onHealthThresholdsUpdated:y=>{y&&ur(y),Ie.getUnits(h).then(M=>g(M.units||[])).catch(()=>{}),Ie.getMachines(h).then(M=>A(M.machines||[])).catch(()=>{})},onHardwareChanged:y=>{et(G=>G+1);const M=Array.isArray(y==null?void 0:y.changes)?y.changes.map(G=>Number(G.id||0)).filter(G=>G>0):[];M.length>0&&Pr(G=>{const ye=Array.from(new Set([...M,...G.ids||[]])).slice(0,200);return{latestId:Math.max(Number(G.latestId||0),...M),ids:ye}}),Or.current==="ADMIN_N2"&&y&&So(y)}});return()=>{Qn.current&&(clearTimeout(Qn.current),Qn.current=null),$.close()}},[e.token,oo]),w.useEffect(()=>{if(!e.token)return;Ke.current=0,st(e.token,to.current,tn.current,{forceHeavy:!0}).catch(()=>{});const h=setInterval(()=>{typeof document<"u"&&document.hidden||st(e.token,to.current,tn.current).catch(()=>{})},3e4);return()=>clearInterval(h)},[e.token,st]),w.useEffect(()=>{m.length>0&&!m.some(h=>h.id===Number(x))&&(H(m[0].id),ze(null),D(null),be(null))},[m,x]);const Fr=w.useMemo(()=>C.filter(h=>!Number(h.is_revoked)),[C]),Gt=w.useMemo(()=>Fr.filter(h=>Number(h.unit_id)===Number(x)),[Fr,x]),os=w.useMemo(()=>Vt.filter(h=>Number(h.unit_id)===Number(x)),[Vt,x]),Te=m.find(h=>h.id===Number(x))||m[0],Cn=w.useMemo(()=>ii((Te==null?void 0:Te.sectors)||[]),[Te==null?void 0:Te.sectors]),yr=Cn.length>1,fn=w.useRef(Te);fn.current=Te,w.useEffect(()=>{Pe(Cn.length>1?"ALL":Cn[0]||1)},[Te==null?void 0:Te.id,Cn.length]);const j=w.useCallback(h=>{var M;if(!(h!=null&&h.sector_id))return;const $=((M=fn.current)==null?void 0:M.sectors)||[];if(ii($).length<=1)return;const y=$.find(G=>Number(G.id)===Number(h.sector_id));y&&Pe(Rr(y))},[]),z=Gt.find(h=>h.id===Number(je))||Gt[0]||null,re=w.useMemo(()=>((Te==null?void 0:Te.sectors)||[]).find(h=>h.id===Number(ae))||null,[Te,ae]);w.useEffect(()=>{const h=z!=null&&z.id?Number(z.id):null;if(!e.token||!h){be(null),V([]);return}be(y=>y!=null&&y.machine&&Number(y.machine.id)===h?y:(V([]),{machine:z,telemetry:[],alerts:[],tasks:[]}));const $=++ro.current;Promise.all([Ie.getMachineDiagnostics(e.token,h),Ie.getMachineMessages(e.token,h).catch(()=>({messages:[]}))]).then(([y,M])=>{ro.current===$&&(be(y),V(M.messages||[]))}).catch(()=>{})},[e.token,z==null?void 0:z.id]);const ke=(Pa=e.user)!=null&&Pa.id?`rmm.seenAlertKeys.${e.user.id}`:"rmm.seenAlertKeys.anon",[De,Le]=w.useState([]);w.useEffect(()=>{try{const h=window.localStorage.getItem(ke),$=h?JSON.parse(h):[];Le(Array.isArray($)?$:[])}catch{Le([])}},[ke]);const ue=w.useMemo(()=>{const h=[];for(const $ of B)$.status!=="RESOLVED"&&h.push(`alert:${$.id||$.incident_key}`);for(const $ of cn)$.status!=="RESOLVED"&&h.push(`net:${$.id}`);for(const $ of C){const y=_d($,mr);if(!y.isInactive24h)continue;B.some(G=>Number(G.machine_id)===Number($.id)&&G.metric_name==="INACTIVITY_24H"&&G.status!=="RESOLVED")||h.push(`inact:${$.id}:${y.mode||"IDLE"}`)}return h},[B,cn,C,mr]),We=w.useMemo(()=>new Set(De),[De]),ft=w.useMemo(()=>ue.filter(h=>!We.has(h)).length,[ue,We]),Ve=w.useCallback(()=>{ue.length!==0&&Le(h=>{const $=new Set(h);let y=!1;for(const G of ue)$.has(G)||($.add(G),y=!0);if(!y)return h;const M=Array.from($).slice(-400);try{window.localStorage.setItem(ke,JSON.stringify(M))}catch{}return M})},[ue,ke]),tt=w.useMemo(()=>C.reduce((h,$)=>h+Math.max(0,Number($.pending_messages_count||0)),0),[C]),jt=(Ma=e.user)!=null&&Ma.id?`rmm.seenHwChangeId.${e.user.id}`:"rmm.seenHwChangeId.anon",[ct,Ot]=w.useState(null);w.useEffect(()=>{try{const h=window.localStorage.getItem(jt);if(h===null)Ot(null);else{const $=Number(h);Ot(Number.isFinite($)&&$>=0?$:0)}}catch{Ot(0)}},[jt]),w.useEffect(()=>{var $;if(ct!==null||!en||en.latestId===void 0||(($=e.user)==null?void 0:$.role)!=="ADMIN_N2")return;const h=Number(en.latestId||0);if(!(h===0&&(en.ids||[]).length===0)){Ot(h);try{window.localStorage.setItem(jt,String(h))}catch{}}},[ct,en,jt,(_i=e.user)==null?void 0:_i.role]);const Xn=w.useMemo(()=>{var $;if((($=e.user)==null?void 0:$.role)!=="ADMIN_N2"||ct===null)return 0;const h=en.ids||[];return h.length===0?Number(en.latestId||0)>ct?1:0:h.filter(y=>Number(y)>Number(ct)).length},[(za=e.user)==null?void 0:za.role,ct,en]),br=w.useCallback((h=0)=>{var y;if(((y=e.user)==null?void 0:y.role)!=="ADMIN_N2")return;const $=Math.max(Number(ct||0),Number(h||0),Number(en.latestId||0));if(!(ct!==null&&$<=ct)){Ot($);try{window.localStorage.setItem(jt,String($))}catch{}}},[(La=e.user)==null?void 0:La.role,ct,en.latestId,jt]);w.useEffect(()=>{document.title=tt>0?`(${tt}) Pulso RMM — Prefeitura do Ipojuca`:"Pulso RMM — Prefeitura do Ipojuca"},[tt]);const Dn=no,pt=w.useMemo(()=>z1(Gt,Dn),[Gt,Dn]),Co=w.useMemo(()=>{let h=Gt;if(Ct!=="ALL"&&(h=h.filter(y=>M1(y,Ct,Dn))),!zt.trim())return h;const $=zt.toLowerCase();return h.filter(y=>String(y.hostname||"").toLowerCase().includes($)||String(y.logged_user||"").toLowerCase().includes($)||fe(String(y.logged_user_display||"")).toLowerCase().includes($)||String(y.ip_address||"").toLowerCase().includes($)||String(y.sector_name||"").toLowerCase().includes($))},[Gt,Ct,Dn,zt]),ht=m.reduce((h,$)=>{var y,M,G,ye,we;return{total:h.total+(((y=$.summary)==null?void 0:y.total)||0),NORMAL:h.NORMAL+(((M=$.summary)==null?void 0:M.NORMAL)||0),WARNING:h.WARNING+(((G=$.summary)==null?void 0:G.WARNING)||0),CRITICAL:h.CRITICAL+(((ye=$.summary)==null?void 0:ye.CRITICAL)||0),OFFLINE:h.OFFLINE+(((we=$.summary)==null?void 0:we.OFFLINE)||0)}},{total:0,NORMAL:0,WARNING:0,CRITICAL:0,OFFLINE:0});async function Ft(h){const $=await Ie.dispatchAuthorizedTask(e.token,h);return await st(e.token,x,h.machineId),$}async function $o(h,$){return(await Ie.getApprovedPrinters(e.token,h,$)).printers||[]}async function ss(h){const $=await Ie.refreshMachineTelemetryNow(e.token,h);return await st(e.token,x,h),$}async function $n(h){const $=await Ie.updateMachineAgent(e.token,h);return await st(e.token,x,h),$}async function is(){p(h=>({...h,busy:!0,resultMsg:""}));try{const h=await Ie.updateAllAgents(e.token);await st(e.token,x,je),p({open:!0,busy:!1,resultMsg:h.message||"Ordem de atualização enviada para todas as máquinas."})}catch(h){p({open:!0,busy:!1,resultMsg:`Falha ao enviar atualização: ${h.message}`})}}async function Ro(h,$){const y=await Ie.sendMachineMessage(e.token,h,$);return await st(e.token,x,h),y}const ka=w.useCallback(async h=>{var y,M;if(!e.token||!h||((y=e.user)==null?void 0:y.role)!=="TECH_N1"&&((M=e.user)==null?void 0:M.role)!=="ADMIN_N2")return;const $=Number(h);A(G=>G.map(ye=>Number(ye.id)===$?{...ye,pending_messages_count:0}:ye)),be(G=>G!=null&&G.machine&&Number(G.machine.id)===$?{...G,machine:{...G.machine,pending_messages_count:0}}:G);try{await Ie.ackMachineMessages(e.token,$),Ie.getUnits(e.token).then(G=>g(G.units||[])).catch(()=>{})}catch{}},[e.token,(Oa=e.user)==null?void 0:Oa.role]);async function as(h,{unitId:$,sectorId:y}){const M=await Ie.updateMachineLocation(e.token,h,{unitId:$,sectorId:y}),G=O==="MAP"?Number($):x;return O==="MAP"&&H(Number($)),await st(e.token,G,h),M}async function ls(h,$){const y=await Ie.revokeMachine(e.token,h,$,$?"Revogado pelo painel Pulso RMM":"Reativado pelo painel Pulso RMM");return await st(e.token,x,je),y}const vr=w.useCallback(()=>{hr(!0);try{window.innerWidth<=1366&&Lr(!0)}catch{}},[]);w.useEffect(()=>{if(!Ln)return;const h=$=>{$.key==="Escape"&&U(!1)};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[Ln]);function nn(h){if(!h)return;const $=m.find(y=>Number(y.id)===Number(h.unit_id));if(h.unit_id&&H(Number(h.unit_id)),$&&ii($.sectors||[]).length>1){const y=($.sectors||[]).find(M=>Number(M.id)===Number(h.sector_id));y&&setTimeout(()=>Pe(Rr(y)),0)}D(Number(h.id)),ze(null),K("FOCUS"),J("MAP"),vr()}function so(h){h&&(H(Number(h.id)),Lt(hi(h)),D(null),ze(null),Ut("ALL"),be(null),K("ISO"),J("MAP"))}function ji(h,$){!h||!$||(H(Number(h.id)),Lt(hi(h)),D(Number($.id)),I({machineId:Number($.id),nonce:Date.now()}),J("MESSAGES"))}const cs=w.useCallback(h=>{h&&(D(h.id),j(h),vr(),Ze.current!=="FIRST_PERSON"&&(ze(null),K("FOCUS")))},[j,vr]),jc=w.useCallback(h=>{h&&(D(h.id),j(h),vr(),Ze.current!=="FIRST_PERSON"&&(ze(null),K("FOCUS")),Wt({tab:"CHAT",nonce:Date.now()}))},[j,vr]),Ni=w.useCallback(h=>{var $;h&&(ii((($=fn.current)==null?void 0:$.sectors)||[]).length>1&&Pe(Rr(h)),ze(Number(h.id)),K("SECTOR"))},[]),us=w.useCallback(h=>{var $;h!=null&&h.id&&(ze(Number(h.id)),ii((($=fn.current)==null?void 0:$.sectors)||[]).length>1&&Pe(Rr(h))),Ye(y=>y+1),K("FIRST_PERSON")},[]),Dr=w.useCallback(()=>{ze(null),K("ISO")},[]),Ts=w.useCallback(()=>{Ze.current!=="FREE"&&Ze.current!=="FIRST_PERSON"&&K("FREE")},[]);w.useEffect(()=>{if(O!=="MAP"||xe!=="FIRST_PERSON")return;const h=$=>{var M;if($.key!=="Escape")return;const y=(((M=document.activeElement)==null?void 0:M.tagName)||"").toUpperCase();y==="INPUT"||y==="TEXTAREA"||y==="SELECT"||Yn.open||d.open||($.preventDefault(),Dr())};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[O,xe,Yn.open,d.open,Dr]);async function ki(h,{permanent:$=!1}={}){await Ie.deleteMachine(e.token,h,{permanent:$});const y=Number(tn.current)===Number(h);y&&(D(null),hr(!1),be(null)),await st(e.token,x,y?null:je)}async function Nc(h){var M;const $=await Ie.createUnit(e.token,h);Array.isArray($.units)&&g($.units);const y=((M=$.unit)==null?void 0:M.id)||x;if($.unit&&Kn!=="ALL"){const G=hi($.unit);G!==Kn&&Lt(G)}return H(y),D(null),ze(null),be(null),K("ISO"),await st(e.token,y,null),$}async function kc(h,$){const y=await Ie.updateUnit(e.token,h,$);return Array.isArray(y.units)&&g(y.units),await st(e.token,x,je),y}const[_a,Ps]=w.useState(!1),Ea=w.useMemo(()=>{const h=(Te==null?void 0:Te.sectors)||[];if(h.length<2)return{hasWarning:!1,reason:""};const $=ii(h);for(const y of $){const M=h.filter(ye=>Rr(ye)===y),G=Pg(M,y);if(G.hasLayoutWarning)return{hasWarning:!0,reason:G.layoutWarningReason||"Planta com salas empilhadas ou desbalanceadas."}}return{hasWarning:!1,reason:""}},[Te]);async function _c(h){const $=await Ie.applyCorporateTemplate(e.token,h);return Array.isArray($.units)&&g($.units),Pe("ALL"),ze(null),K("ISO"),await st(e.token,Number(h),null),$}async function Ca(h,$=null){Ps(!0);try{const y=await Ie.reorganizeUnitLayout(e.token,h,{floorLevel:$});return Array.isArray(y.units)&&g(y.units),ze(null),xe==="FIRST_PERSON"&&K("ISO"),await st(e.token,Number(h),je),y}finally{Ps(!1)}}async function Ec(h,$){var ye;const y=await Ie.deleteUnit(e.token,h,$),M=Array.isArray(y.units)?y.units:[];g(M);const G=y.target_unit_id||((ye=M[0])==null?void 0:ye.id)||1;return H(G),D(null),ze(null),be(null),K("ISO"),await st(e.token,G,null),y}async function Cc(h,$){var M;const y=await Ie.createSector(e.token,h,$);return Array.isArray(y.units)&&g(y.units),(M=y.sector)!=null&&M.id&&(ze(y.sector.id),K("SECTOR")),await st(e.token,x,je),y}async function $a(h,$){const y=await Ie.updateSector(e.token,h,$);return Array.isArray(y.units)&&g(y.units),await st(e.token,x,je),y}async function $c(h,$){const y=await Ie.deleteSector(e.token,h,$);return Array.isArray(y.units)&&g(y.units),Number(ae)===Number(h)&&(ze(null),K("ISO")),await st(e.token,x,je),y}return e.checking?r.jsxs(Jl,{theme:de,children:[r.jsx(Zl,{}),r.jsx(Vd,{children:"Validando sessão Pulso RMM..."})]}):!e.token||!e.user?r.jsxs(Jl,{theme:de,children:[r.jsx(Zl,{}),r.jsx($1,{onAuthenticated:Si,sessionNotice:i})]}):r.jsxs(Jl,{theme:de,children:[r.jsx(Zl,{}),O==="MAP"&&r.jsx(w.Suspense,{fallback:r.jsx(Vd,{children:"Carregando Gêmeo Digital 3D..."}),children:r.jsx(vv,{activeUnit:Te,machines:Gt,networkDevices:os,selectedMachine:z,selectedNetworkDeviceId:zn,selectedSector:re,activeFloor:ce,activeFilter:Ct,nowTimestamp:Dn,cameraMode:xe,fpEntryNonce:F,qualityMode:vt,labelMode:Xt,sceneLayers:rs,onUserOrbit:Ts,onSelectMachine:cs,onSelectNetworkDevice:h=>qn((h==null?void 0:h.id)||null),onOpenMachineChat:jc,onSelectSector:Ni,onEnterSector:us,onExitToOverview:Dr})}),r.jsxs(Ev,{children:[r.jsxs(Cv,{children:[r.jsxs(Tm,{children:[r.jsx(dc,{size:26}),r.jsxs("div",{className:"brand-copy","data-compact-map":O==="MAP"?"true":"false",children:[r.jsxs("span",{className:"brand-title-row",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx(wd,{className:"brand-dot-inline",$color:me?de.colors.status.NORMAL:de.colors.status.WARNING,title:me?"Tempo real ativo":"Reconectando"})]}),r.jsxs("span",{className:"brand-status",children:[r.jsx(wd,{$color:me?de.colors.status.NORMAL:de.colors.status.WARNING}),r.jsx("span",{children:me?"Tempo real ativo":"Reconectando"})]})]})]}),r.jsx(Ns,{"aria-hidden":"true"}),r.jsxs($v,{"aria-label":"Módulos do Pulso RMM",children:[r.jsxs(ai,{type:"button",$active:O==="NETWORK","aria-current":O==="NETWORK"?"page":void 0,onClick:()=>J("NETWORK"),children:[r.jsx(fi,{size:13}),r.jsx("span",{children:"Rede"})]}),r.jsxs(ai,{type:"button",$active:O==="MAP","aria-current":O==="MAP"?"page":void 0,onClick:()=>J("MAP"),children:[r.jsx(cd,{size:13}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(ai,{type:"button",$active:O==="MESSAGES","aria-current":O==="MESSAGES"?"page":void 0,onClick:()=>J("MESSAGES"),"data-testid":"nav-messages-tab",children:[r.jsx(_s,{size:13}),r.jsx("span",{children:"Mensagens"}),tt>0&&r.jsx("span",{className:"m-badge msg","data-testid":"nav-messages-badge",children:tt})]}),r.jsxs(ai,{type:"button",$active:O==="INVENTORY","aria-current":O==="INVENTORY"?"page":void 0,onClick:()=>J("INVENTORY"),children:[r.jsx(ud,{size:13}),r.jsx("span",{children:"Inventário"}),((Fa=e.user)==null?void 0:Fa.role)==="ADMIN_N2"&&Xn>0&&r.jsx("span",{className:"m-badge","data-testid":"nav-inventory-badge",children:Xn})]}),r.jsxs(ai,{type:"button",$active:O==="MONITORING","aria-current":O==="MONITORING"?"page":void 0,onClick:()=>J("MONITORING"),"data-testid":"nav-monitoring-tab",children:[r.jsx(qh,{size:13}),r.jsx("span",{children:"Monitoramento"}),ft>0&&r.jsx("span",{className:"m-badge","data-testid":"nav-monitoring-badge",children:ft})]}),r.jsxs(ai,{type:"button",$active:O==="SETTINGS","aria-current":O==="SETTINGS"?"page":void 0,onClick:()=>J("SETTINGS"),children:[r.jsx(Kh,{size:13}),r.jsx("span",{children:"Configurações"})]})]}),O==="MAP"?r.jsxs(r.Fragment,{children:[r.jsx(Ns,{"aria-hidden":"true"}),r.jsxs(Av,{"aria-label":"Unidades de Saúde",children:[r.jsx(ov,{units:m,selectedUnitId:x,neighborhoodFilter:Kn,onNeighborhoodFilterChange:Lt,onSelectUnit:h=>{H(h),D(null),ze(null),Ut("ALL"),be(null),K("ISO")}}),gr&&r.jsxs(Tv,{children:[r.jsx(la,{type:"button",$accent:!0,$iconOnly:!0,onClick:()=>En("CREATE_UNIT"),title:"Cadastrar nova Unidade de Saúde","aria-label":"Cadastrar nova Unidade de Saúde",children:r.jsx(ld,{size:14})}),Te&&r.jsx(la,{type:"button",$iconOnly:!0,onClick:()=>En("EDIT_UNIT"),title:"Editar ou excluir unidade selecionada","aria-label":"Editar unidade selecionada",children:r.jsx(sc,{size:14})})]})]})]}):r.jsx("div",{style:{flex:1}}),r.jsxs(Pv,{children:[r.jsxs(la,{type:"button",onClick:_o,title:"Baixar instalador autenticado do Agente Windows (.exe)",children:[r.jsx(Vh,{size:14}),r.jsx("span",{className:"hide-compact",children:"Agente"})]}),((Da=e.user)==null?void 0:Da.role)==="ADMIN_N2"&&r.jsxs(la,{type:"button",$accent:!0,onClick:()=>p({open:!0,busy:!1,resultMsg:""}),title:"Enviar atualização silenciosa (OTA) para todas as máquinas",children:[r.jsx(Ud,{size:14}),r.jsx("span",{className:"hide-compact",children:"Atualizar todos"})]}),r.jsx(Ns,{"aria-hidden":"true"}),r.jsxs(Fv,{title:e.user.email,children:[r.jsx("span",{className:"u-avatar",children:Am(e.user.name)}),r.jsxs("div",{className:"u-meta",children:[r.jsx("span",{className:"u-name",children:Wd(e.user.name)}),r.jsx("span",{className:"u-role",children:Im[e.user.role]||e.user.role})]}),r.jsx(ua,{type:"button",$danger:!0,onClick:()=>Fn(""),title:"Encerrar sessão","aria-label":"Encerrar sessão",children:r.jsx(Gh,{size:14})})]})]}),r.jsxs(Mv,{type:"button","data-mobile-menu-btn":"true",$dotColor:ft>0?"#C81E1E":"#0F766E",onClick:()=>U(!0),"aria-label":"Abrir menu de navegação","aria-expanded":Ln,children:[r.jsx(Xh,{size:19}),(ft>0||tt>0)&&r.jsx("span",{className:"menu-dot","aria-hidden":"true"})]})]}),O==="MAP"?r.jsxs(Dv,{children:[r.jsxs(Bv,{children:[r.jsxs(Wv,{children:[r.jsx(Kv,{children:Zr?r.jsxs(r.Fragment,{children:[r.jsx("span",{style:{fontFamily:de.fonts.mono,fontSize:"0.72rem",fontWeight:600,color:de.colors.textSecondary,padding:"0 8px"},children:`3D · ${xe}`}),r.jsxs(kn,{type:"button",onClick:()=>jo(!1),title:"Expandir controles de visualização","aria-expanded":"false",children:[r.jsx(ic,{size:14}),r.jsx("span",{children:"Visualização"})]})]}):r.jsxs(r.Fragment,{children:[r.jsx(kn,{type:"button",$active:xe==="ISO",onClick:()=>{ze(null),K("ISO")},title:"Visão geral isométrica da unidade",children:"Geral"}),r.jsx(kn,{type:"button",$active:xe==="TOP",onClick:()=>K("TOP"),title:"Vista superior em planta baixa",children:"Planta"}),r.jsxs(kn,{type:"button",$active:xe==="FIRST_PERSON","data-toolbar-action":"toggle-fp",onClick:()=>{if(xe==="FIRST_PERSON")Dr();else{const h=re||((Te==null?void 0:Te.sectors)||[]).find($=>Number($.id)===Number(z==null?void 0:z.sector_id))||((Te==null?void 0:Te.sectors)||[])[0]||null;us(h)}},title:xe==="FIRST_PERSON"?"Sair da 1ª pessoa e voltar à visão geral (Esc)":"Entrar na sala selecionada e navegar em 1ª pessoa",children:[r.jsx(Qh,{size:13}),r.jsx("span",{children:xe==="FIRST_PERSON"?"1ª Pessoa":"Entrar"})]}),r.jsx(kn,{type:"button",$active:xe==="FOCUS",onClick:()=>K("FOCUS"),title:"Aproximar no computador selecionado",children:"Foco"}),r.jsx(kn,{type:"button",$active:xe==="ORBIT",onClick:()=>K(h=>h==="ORBIT"?"ISO":"ORBIT"),title:"Giro orbital suave ao redor da unidade",children:"360°"}),yr&&r.jsxs(r.Fragment,{children:[r.jsx(Ns,{"aria-hidden":"true"}),r.jsxs(kn,{type:"button","data-floor-btn":"ALL",$active:ce==="ALL",onClick:()=>{Pe("ALL"),ze(null),(xe==="FIRST_PERSON"||xe==="SECTOR")&&K("ISO")},title:"Exibir prédio completo com todos os pavimentos",children:["Prédio (",Cn.length,")"]}),Cn.map(h=>r.jsxs(kn,{type:"button","data-floor-btn":String(h),$active:Number(ce)===h,onClick:()=>{Pe(h),ze(null),(xe==="FIRST_PERSON"||xe==="SECTOR")&&K("ISO")},title:`Exibir ${h}º andar em corte aberto`,children:[h,"º Andar"]},`fl-btn-${h}`))]}),r.jsx(Ns,{"aria-hidden":"true"}),r.jsxs(kn,{type:"button",$active:rs.furniture,onClick:()=>xr("furniture"),title:"Alternar mobiliário 3D",children:[r.jsx(t1,{size:13}),r.jsx("span",{children:"Mobiliário"})]}),r.jsxs(kn,{type:"button",$active:rs.labels,onClick:()=>xr("labels"),title:"Alternar rótulos das estações",children:[r.jsx(n1,{size:13}),r.jsx("span",{children:"Rótulos"})]}),r.jsx(kn,{type:"button","data-map-label-mode":"HOST",$active:Xt==="HOST",onClick:()=>Qe("HOST"),title:"Exibir hostname nas etiquetas 3D (ex.: DESKTOP-LMJ6I0N)",children:r.jsx("span",{children:"PC"})}),r.jsx(kn,{type:"button","data-map-label-mode":"USER",$active:Xt==="USER",onClick:()=>Qe("USER"),title:"Exibir login do usuário conectado nas etiquetas 3D (ex.: vitor.franca)",children:r.jsx("span",{children:"Usuário"})}),r.jsxs(kn,{type:"button","data-quality-toggle":"true",$active:vt==="HIGH",onClick:()=>{Tt(h=>{const $=h==="HIGH"?"BALANCED":h==="BALANCED"?"FAST":"HIGH";try{window.localStorage.setItem("rmm.twinQuality",$)}catch{}return $})},title:"Alternar perfil gráfico: Realista (sombras 2K assadas) → Equilibrado (1K) → Fluido (máximo FPS para GPUs integradas)",children:[r.jsx(Cg,{size:13}),r.jsx("span",{children:vt==="HIGH"?"Realista":vt==="BALANCED"?"Equilibrado":"Fluido"})]}),((Ba=e.user)==null?void 0:Ba.role)==="ADMIN_N2"&&Te&&Ea.hasWarning&&r.jsxs(r.Fragment,{children:[r.jsx(Ns,{"aria-hidden":"true"}),r.jsxs(kn,{type:"button","data-reorganize-layout":"true",disabled:_a,onClick:()=>Ca(Te.id),title:`${Ea.reason} Clique para balancear corredores sem perder nenhum computador.`,style:{color:"#B45309",background:"rgba(180, 83, 9, 0.10)"},children:[r.jsx(Zo,{size:13}),r.jsx("span",{children:_a?"Organizando...":"Organizar corredores"})]})]}),r.jsx(Ns,{"aria-hidden":"true"}),r.jsx(kn,{type:"button",onClick:()=>jo(!0),title:"Recolher barra de visualização","aria-label":"Recolher barra de visualização","aria-expanded":"true",children:r.jsx(ic,{size:14,style:{transform:"rotate(180deg)"}})})]})}),(!Zr||Ct!=="ALL")&&r.jsxs(Vv,{role:"toolbar","aria-label":"Filtros operacionais do mapa",children:[I1.filter(h=>h.id!=="IDLE"||pt.supportsIdleCount>0||pt.idle>0).map(h=>{const $={ALL:pt.total,ONLINE:pt.online,WARNING:pt.warning,CRITICAL:pt.critical,OFFLINE:pt.offline,OFFLINE_24H:pt.offline24h,IDLE:pt.idle,MESSAGES:pt.withMessages},y={ALL:{dot:de.colors.textSecondary,tone:de.colors.textPrimary,bg:"rgba(30, 36, 32, 0.08)"},ONLINE:{dot:Et.NORMAL.accent,tone:Et.NORMAL.text,bg:Et.NORMAL.pillBg},WARNING:{dot:Et.WARNING.accent,tone:Et.WARNING.text,bg:Et.WARNING.pillBg},CRITICAL:{dot:Et.CRITICAL.accent,tone:Et.CRITICAL.text,bg:Et.CRITICAL.pillBg},OFFLINE:{dot:Et.OFFLINE.accent,tone:Et.OFFLINE.text,bg:Et.OFFLINE.pillBg},OFFLINE_24H:{dot:Et.OFFLINE_24H.accent,tone:Et.OFFLINE_24H.text,bg:Et.OFFLINE_24H.pillBg},IDLE:{dot:"#475569",tone:"#334155",bg:"rgba(71, 85, 105, 0.12)"},MESSAGES:{dot:ma,tone:ma,bg:"rgba(15, 118, 110, 0.12)"}},M=y[h.id]||y.ALL,G=$[h.id]??0,ye=Ct===h.id;return r.jsxs(Gv,{type:"button","data-map-filter":h.id,$active:ye,$zero:G===0&&h.id!=="ALL",$dot:M.dot,$tone:M.tone,$activeBg:M.bg,"aria-pressed":ye,onClick:()=>Ut(we=>we===h.id&&h.id!=="ALL"?"ALL":h.id),children:[h.id==="MESSAGES"?r.jsx(_s,{size:11}):h.id==="OFFLINE_24H"?r.jsx(es,{size:11}):h.id==="IDLE"?r.jsx(Yh,{size:11}):h.id==="CRITICAL"?r.jsx(a1,{size:11}):r.jsx("span",{className:"f-dot"}),r.jsx("span",{children:h.label}),r.jsx("span",{className:"f-cnt",children:G})]},h.id)}),Ct!=="ALL"&&r.jsxs(kd,{type:"button",onClick:()=>Ut("ALL"),title:"Limpar filtro e voltar à visão geral",children:[r.jsx(Wh,{size:11}),r.jsx("span",{children:"Limpar"})]})]})]}),r.jsxs(Yv,{children:[(()=>{const $=[...Gt.map(M=>({machine:M,info:_d(M,mr)})).filter(({info:M})=>M.isInactive24h).filter(({machine:M})=>!B.some(G=>Number(G.machine_id)===Number(M.id)&&G.metric_name==="INACTIVITY_24H"&&G.status!=="RESOLVED")).map(({machine:M,info:G})=>({id:`live-inact-${M.id}`,machine_id:M.id,hostname:M.hostname,unit_name:M.unit_name||(Te==null?void 0:Te.name)||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"Inativo >24h",message:G.mode==="OFFLINE"?`Sem comunicação há ${li(G.seconds)} (>24h).`:`Ligado sem interação há ${li(G.seconds)} (>24h).`})),...B],y=$.filter(M=>M.status!=="RESOLVED").length;return dn?r.jsxs(Qv,{type:"button",onClick:()=>Lr(!1),title:"Expandir painel lateral de rede, setores e alertas","aria-expanded":"false",children:[r.jsx(r1,{size:15}),r.jsx("span",{children:"Painel"}),y>0&&r.jsx("span",{className:"alert-pill",children:y})]}):r.jsxs(Xv,{"data-twin-chrome":"left-rail","aria-label":"Resumo da rede, setores e alertas",children:[r.jsxs(jd,{children:[r.jsxs(Nd,{children:[r.jsx("span",{className:"sec-title",children:"Resumo da unidade"}),r.jsxs("div",{className:"sec-actions",children:[r.jsxs("span",{className:"sec-meta",title:`Total global: ${ht.total} PCs`,children:[pt.total," PCs"]}),r.jsx(ua,{type:"button",onClick:()=>Lr(!0),title:"Recolher painel lateral","aria-label":"Recolher painel lateral",children:r.jsx(up,{size:14})})]})]}),r.jsxs(Jv,{children:[r.jsxs(Gl,{$color:de.colors.status.NORMAL,children:[r.jsx("span",{className:"num",children:pt.online}),r.jsx("span",{className:"lbl",children:"Online"})]}),r.jsxs(Gl,{$color:de.colors.status.WARNING,children:[r.jsx("span",{className:"num",children:pt.warning}),r.jsx("span",{className:"lbl",children:"Atenção"})]}),r.jsxs(Gl,{$color:de.colors.status.CRITICAL,children:[r.jsx("span",{className:"num",children:pt.critical}),r.jsx("span",{className:"lbl",children:"Crítico"})]}),r.jsxs(Gl,{$color:de.colors.status.OFFLINE,children:[r.jsx("span",{className:"num",children:pt.offline}),r.jsx("span",{className:"lbl",children:"Offline"})]})]}),(pt.offline24h>0||pt.totalPendingMessages>0||pt.idle>0)&&r.jsxs(qv,{children:[pt.offline24h>0&&r.jsxs(Sd,{type:"button",$color:"#9A3412",$bg:"#FFF7ED",$border:"rgba(234, 88, 12, 0.42)",onClick:()=>Ut(M=>M==="OFFLINE_24H"?"ALL":"OFFLINE_24H"),title:"Filtrar máquinas offline há mais de 24 horas",children:[r.jsx(es,{size:11}),r.jsxs("span",{children:["Offline >24h: ",r.jsx("strong",{children:pt.offline24h})]})]}),pt.totalPendingMessages>0&&r.jsxs(Sd,{type:"button",$color:ma,$bg:"#F0FDFA",$border:"rgba(15, 118, 110, 0.38)",onClick:()=>Ut(M=>M==="MESSAGES"?"ALL":"MESSAGES"),title:"Filtrar máquinas com mensagens pendentes de usuários",children:[r.jsx(_s,{size:11}),r.jsxs("span",{children:["Mensagens: ",r.jsx("strong",{children:pt.totalPendingMessages})]})]}),pt.idle>0&&r.jsxs(Sd,{type:"button",$color:"#475569",$bg:"#F8FAFC",$border:"rgba(100, 116, 139, 0.32)",onClick:()=>Ut(M=>M==="IDLE"?"ALL":"IDLE"),title:"Filtrar máquinas online e ociosas",children:[r.jsx(Yh,{size:11}),r.jsxs("span",{children:["Ociosos: ",r.jsx("strong",{children:pt.idle})]})]})]})]}),r.jsxs(jd,{children:[r.jsxs(Nd,{children:[r.jsxs("span",{className:"sec-title",children:["Setores",r.jsxs("span",{className:"sec-meta",children:["(",((Te==null?void 0:Te.sectors)||[]).length,")"]})]}),r.jsxs("div",{className:"sec-actions",children:[ae&&r.jsxs(kd,{type:"button",onClick:()=>{ze(null),K("ISO")},title:"Voltar para a visão geral da maquete",children:[r.jsx(Wh,{size:12}),r.jsx("span",{children:"Geral"})]}),gr&&Te&&r.jsxs(kd,{type:"button",onClick:()=>En("CREATE_SECTOR"),title:"Criar novo setor nesta unidade",children:[r.jsx(ld,{size:12}),r.jsx("span",{children:"Setor"})]})]})]}),((Te==null?void 0:Te.sectors)||[]).length===0?r.jsxs(Pm,{children:["Nenhum setor cadastrado."," ",gr&&'Use "+ Setor" para adicionar uma sala.']}):r.jsx(Zv,{children:(yr?Cn:[null]).map(M=>{const ye=[...M===null?(Te==null?void 0:Te.sectors)||[]:((Te==null?void 0:Te.sectors)||[]).filter(we=>Rr(we)===M)].sort((we,hn)=>fe(we.name||"").localeCompare(fe(hn.name||""),"pt-BR",{numeric:!0,sensitivity:"base"}));return r.jsxs(Qt.Fragment,{children:[M!==null&&r.jsxs("button",{type:"button",onClick:()=>{Pe(M),ze(null),K("ISO")},style:{border:"none",background:Number(ce)===M?"rgba(45, 106, 79, 0.08)":"transparent",color:Number(ce)===M?de.colors.brandPrimary:de.colors.textMuted,fontSize:"0.67rem",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em",padding:"4px 6px",marginTop:M>1?6:0,borderRadius:5,display:"flex",justifyContent:"space-between",width:"100%",cursor:"pointer"},children:[r.jsx("span",{children:M===1?"1º Andar (Térreo)":`${M}º Andar`}),r.jsxs("span",{children:[ye.length," salas"]})]}),ye.map(we=>{const hn=Gt.filter(Nt=>Number(Nt.sector_id)===Number(we.id)),It=ae===we.id;return r.jsxs(ew,{$selected:It,onClick:()=>{It?(ze(null),K("ISO")):(yr&&Pe(Rr(we)),ze(we.id),K("SECTOR"))},title:`Filtrar e aproximar no setor ${fe(we.name)}`,children:[r.jsxs("div",{className:"s-info",children:[r.jsx("div",{className:"s-name",children:fe(we.name)}),r.jsx("div",{className:"s-code",children:we.code})]}),r.jsxs("div",{className:"s-right",children:[r.jsx("span",{className:"s-count",children:hn.length}),r.jsxs("div",{className:"s-controls",children:[r.jsx(ua,{type:"button",title:`Entrar em ${fe(we.name)} (1ª pessoa)`,"aria-label":`Entrar em ${fe(we.name)} em primeira pessoa`,onClick:Nt=>{Nt.stopPropagation(),us(we)},children:r.jsx(Qh,{size:13})}),gr&&r.jsxs(r.Fragment,{children:[r.jsx(ua,{type:"button",title:`Editar setor ${fe(we.name)}`,"aria-label":`Editar setor ${fe(we.name)}`,onClick:Nt=>{Nt.stopPropagation(),En("EDIT_SECTOR",we)},children:r.jsx(sc,{size:13})}),r.jsx(ua,{type:"button",$danger:!0,title:`Excluir setor ${fe(we.name)}`,"aria-label":`Excluir setor ${fe(we.name)}`,onClick:Nt=>{Nt.stopPropagation(),En("DELETE_SECTOR",we)},children:r.jsx(pc,{size:13})})]})]})]})]},we.id)})]},`rail-fl-${M??"all"}`)})})]}),r.jsxs(jd,{children:[r.jsxs(Nd,{children:[r.jsx("span",{className:"sec-title",children:"Alertas recentes"}),r.jsxs("span",{className:"sec-meta",children:[y," ",y===1?"ativo":"ativos"]})]}),$.length===0?r.jsx(Pm,{children:"Nenhum alerta crítico ou de inatividade (>24h) no momento."}):$.slice(0,5).map(M=>r.jsxs(tw,{type:"button",$severity:M.severity,$clickable:!!M.machine_id,onClick:()=>{M.machine_id&&(D(Number(M.machine_id)),K("FOCUS"),vr())},title:M.machine_id?"Clique para focar esta estação":void 0,children:[r.jsxs("div",{className:"a-top",children:[r.jsx("span",{children:fe(M.hostname||`PC #${M.machine_id}`)}),r.jsx("span",{className:"a-tag",children:M.metric_name==="INACTIVITY_24H"&&M.status!=="RESOLVED"?"Inativo >24h":M.status||M.severity})]}),r.jsx("div",{className:"a-msg",children:fe(M.message)}),r.jsxs("div",{className:"a-meta",children:[fe(M.unit_name||""),M.external_ticket_id?` · #${M.external_ticket_id}`:""]})]},M.id||M.incident_key))]})]})})(),!ns&&(Re==null?void 0:Re.machine)&&r.jsxs(Uv,{type:"button","data-drawer-reopen":"true",onClick:()=>vr(),title:`Abrir inspetor de ${fe(Re.machine.hostname)}`,children:[r.jsx(ba,{size:14}),r.jsx("span",{children:fe(Re.machine.hostname)})]})]}),r.jsxs(nw,{children:[r.jsxs(rw,{type:"button",$collapsed:un,onClick:()=>dt(h=>!h),"aria-expanded":!un,"aria-controls":"rmm-bottom-dock","aria-label":un?"Expandir lista de computadores":"Recolher lista de computadores",children:[r.jsx("span",{className:"arrow","aria-hidden":"true",children:r.jsx(ic,{size:13})}),r.jsx("span",{children:un?`${Gt.length} ${Gt.length===1?"estação":"estações"} na unidade`:"Ocultar estações"})]}),r.jsxs(ow,{id:"rmm-bottom-dock",$collapsed:un,"aria-hidden":un,children:[r.jsxs(sw,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"dock-title",children:fe((Te==null?void 0:Te.name)||"Unidade")}),r.jsxs("div",{className:"dock-sub",children:[Co.length," de ",Gt.length," estações"]})]}),r.jsxs("div",{className:"search-wrap",children:[r.jsx("span",{className:"search-icon",children:r.jsx(dp,{size:13})}),r.jsx("input",{className:"dock-search",type:"text","aria-label":"Filtrar estações por hostname, usuário, IP ou setor",placeholder:"Filtrar hostname, usuário, IP...",value:zt,onChange:h=>eo(h.target.value)})]})]}),Co.length===0&&r.jsxs("div",{style:{fontSize:"0.78rem",color:de.colors.textSecondary,display:"flex",alignItems:"center",gap:"12px"},children:[r.jsx("span",{children:"Nenhuma estação encontrada nesta unidade."}),r.jsx("button",{type:"button",onClick:_o,style:{background:"transparent",border:"none",padding:0,cursor:"pointer",color:de.colors.brandPrimary,textDecoration:"underline",fontWeight:600,fontSize:"inherit"},children:"Baixar Agente (.exe)"})]}),Co.map(h=>{const $=de.colors.status[h.health_status]||de.colors.status.NORMAL,y=(z==null?void 0:z.id)===h.id,M=Math.min(100,Math.max(0,Number(h.cpu_usage_pct||0))),G=Math.min(100,Math.max(0,Number(h.ram_usage_pct||0))),ye=Math.min(100,Math.max(0,Number(h.disk_usage_pct||0))),we=Math.max(0,Math.floor(Number(h.idle_seconds||0))),hn=rp(h.agent_version,"2.3.0"),It=_d(h,mr),Nt=h.last_seen_at?Math.max(0,Math.floor((mr-new Date(h.last_seen_at).getTime())/1e3)):0,Jn=It.isInactive24h?`Inativo >24h (${li(It.seconds)})`:h.health_status==="OFFLINE"?`Desligado há ${li(Nt)}`:hn?`Ativo (${h.agent_version||"2.2.0"})`:we<180?`Em uso (${li(we)})`:`Ocioso há ${li(we)}`,Ao=It.isInactive24h?de.colors.status.CRITICAL:h.health_status==="OFFLINE"?de.colors.status.OFFLINE:we<180?de.colors.status.NORMAL:de.colors.status.WARNING,Br=h.health_status==="NORMAL"?"Online":h.health_status==="WARNING"?"Atenção":h.health_status==="CRITICAL"?"Crítico":"Offline";return r.jsxs(iw,{type:"button",$selected:y,$inact:It.isInactive24h,$prnOk:!!h.spooler_running,onClick:()=>{D(h.id),j(h),K("FOCUS"),vr()},children:[r.jsxs("div",{className:"n-top",children:[r.jsxs("span",{className:"n-sector",children:[r.jsx(wd,{$color:$}),h.sector_code]}),r.jsx("span",{children:Br})]}),r.jsxs("div",{className:"n-host",title:h.logged_user&&h.health_status!=="OFFLINE"?`${h.hostname} · ${h.logged_user}`:h.hostname,children:[r.jsx("span",{children:Xt==="USER"&&h.health_status!=="OFFLINE"&&h.logged_user?h.logged_user:h.hostname}),r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[Number(h.pending_messages_count||0)>0&&r.jsxs("span",{title:`${h.pending_messages_count} mensagem(ns) pendente(s)`,style:{display:"inline-flex",alignItems:"center",gap:2,padding:"0 5px",borderRadius:999,background:"#F0FDFA",border:"1px solid rgba(15, 118, 110, 0.4)",color:ma,fontSize:"0.64rem",fontWeight:700},children:[r.jsx(_s,{size:10}),h.pending_messages_count]}),r.jsx("span",{className:"n-prn",title:h.spooler_running?"Spooler de impressão ativo":"Spooler de impressão parado",children:r.jsx(Jo,{size:13})})]})]}),r.jsxs("div",{className:"n-metrics",children:["CPU ",M.toFixed(0),"% · RAM ",G.toFixed(0),"% · ",h.ip_address]}),r.jsxs("div",{className:"n-activity",style:{color:Ao},children:[It.isInactive24h&&r.jsx(Zo,{size:12}),r.jsx("span",{children:Jn})]}),r.jsxs("div",{className:"n-bars",children:[r.jsx("div",{className:"bar-track",title:`CPU: ${M.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${M}%`,background:de.colors.status.NORMAL}})}),r.jsx("div",{className:"bar-track",title:`RAM: ${G.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${G}%`,background:de.colors.brandPrimaryLight}})}),r.jsx("div",{className:"bar-track",title:`Disco: ${ye.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${ye}%`,background:de.colors.status.OFFLINE}})})]})]},h.id)})]})]})]}),(!dn||ns&&Re)&&r.jsx(Hv,{onClick:()=>{Lr(!0),hr(!1)},"aria-hidden":"true"}),ns&&Re&&r.jsx(Nb,{token:e.token,diagnostics:Re,units:m,chatMessages:T,taskCatalog:X,currentUser:e.user||{name:"Operador",role:"VIEWER"},requestedTab:Jt,policySyncNonce:bn,remoteSyncNonce:_n,energySyncNonce:Wn,softwareSyncNonce:cr,healthThresholds:Vn,onManageMachinePolicies:h=>{pr("POLICIES"),fr(h||null),J("SETTINGS")},onOpenRemoteSettings:()=>{pr("REMOTE"),J("SETTINGS")},onOpenMachineAudit:((Ha=e.user)==null?void 0:Ha.role)==="ADMIN_N2"?h=>{h!=null&&h.id&&(lt({machineId:Number(h.id),hostname:h.hostname||"",ipAddress:h.ip_address||"",unitName:h.unit_name||"",sectorName:h.sector_name||"",nonce:Date.now()}),J("MONITORING"))}:null,onDispatchTask:Ft,onLoadPrinters:$o,onRefreshTelemetryNow:ss,onUpdateMachineAgent:$n,onSendMessage:Ro,onAckMessages:ka,onUpdateLocation:as,onDeleteMachine:ki,onFocusCamera:()=>K("FOCUS"),onClose:()=>hr(!1)})]}):r.jsx(Rv,{$lockScroll:O==="MESSAGES",children:r.jsxs(w.Suspense,{fallback:r.jsx(Iv,{children:"Carregando módulo..."}),children:[O==="NETWORK"&&r.jsx(kv,{units:m,allMachines:Fr,networkDevices:Vt,energyByUnit:zr,nowTimestamp:mr,socketConnected:me,onOpenUnitInMap:so,onOpenMachineChatInMap:ji,onRefreshFleet:()=>st(e.token,x,je)}),O==="MESSAGES"&&r.jsx(_v,{token:e.token,currentUser:e.user,units:m,allMachines:C,alerts:B,nowTimestamp:mr,targetMachineRequest:E,latestMessageEvent:pe,latestAckEvent:he,latestDeliveredEvent:Se,latestTaskEvent:Be,onOpenMachineInMap:nn,onRefreshUnits:()=>Ie.getUnits(e.token).then(h=>g(h.units||[])).catch(()=>{})}),O==="INVENTORY"&&r.jsx(Sv,{token:e.token,units:m,allMachines:C,networkDevices:Vt,networkSyncNonce:Rt,softwareSyncNonce:cr,hardwareSyncNonce:Qr,initialTab:Y,onConsumeInitialTab:()=>Ue(null),unseenHardwareCount:((zs=e.user)==null?void 0:zs.role)==="ADMIN_N2"?Xn:0,onMarkHardwareChangesSeen:br,latestDiscoveryEvent:Gn,currentUser:e.user,latestAgentVersion:(oe==null?void 0:oe.latest_version)||"2.18.0-native-exe",onOpenMachineInMap:nn,onOpenUnitInMap:(h,$)=>{const y=m.find(M=>Number(M.id)===Number(h));y&&so(y),$&&qn($)},onUpdateLocation:as,onRevokeMachine:ls,onDeleteMachine:ki,onRefreshFleet:()=>st(e.token,x,je)}),O==="MONITORING"&&r.jsx(jv,{token:e.token,units:m,allMachines:C,alerts:B,networkAlerts:cn,currentUser:e.user,latestAuditEvent:W,auditTargetRequest:ts,onConsumeAuditTarget:()=>lt(null),energySyncNonce:Wn,unseenAlertsCount:ft,onMarkAlertsSeen:Ve,onOpenMachineInMap:nn,onOpenEnergySettings:()=>{dr("TARIFF"),pr("ENERGY"),J("SETTINGS")},onOpenPowerSchedules:()=>{dr("SHUTDOWN"),pr("ENERGY"),J("SETTINGS")},onRefreshFleet:()=>st(e.token,x,je)}),O==="SETTINGS"&&r.jsx(Nv,{token:e.token,currentUser:e.user,units:m,allMachines:C,agentInfo:oe,onDownloadAgent:_o,onRevokeMachine:ls,initialSection:Jr,energyInitialSubTab:Mr,policySyncNonce:bn,remoteSyncNonce:_n,powerSyncNonce:Ar,policyTargetMachine:vn,onClearPolicyTarget:()=>fr(null),healthThresholds:Vn,onHealthThresholdsUpdated:h=>{h&&ur(h),st(e.token,x,je)}})]})}),r.jsxs(Ov,{"aria-label":"Navegação rápida móvel","data-mobile-bottom-nav":"true",children:[r.jsxs(ca,{type:"button",$active:O==="NETWORK",onClick:()=>{U(!1),J("NETWORK")},children:[r.jsx(fi,{size:18}),r.jsx("span",{children:"Rede"})]}),r.jsxs(ca,{type:"button",$active:O==="MAP",onClick:()=>{U(!1),J("MAP")},children:[r.jsx(cd,{size:18}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(ca,{type:"button",$active:O==="MESSAGES",$badgeTone:"msg",onClick:()=>{U(!1),J("MESSAGES")},children:[r.jsx(_s,{size:18}),r.jsx("span",{children:"Mensagens"}),tt>0&&r.jsx("span",{className:"b-badge",children:tt>99?"99+":tt})]}),r.jsxs(ca,{type:"button",$active:O==="INVENTORY",onClick:()=>{U(!1),J("INVENTORY")},children:[r.jsx(ud,{size:18}),r.jsx("span",{children:"Inventário"})]}),r.jsxs(ca,{type:"button",$active:O==="MONITORING"||O==="SETTINGS"||Ln,onClick:()=>U(h=>!h),children:[r.jsx(Xh,{size:18}),r.jsx("span",{children:"Mais"}),ft>0&&r.jsx("span",{className:"b-badge",children:ft>99?"99+":ft})]})]}),Ln&&r.jsx(zv,{"data-mobile-nav-backdrop":"true",onClick:()=>U(!1),children:r.jsxs(Lv,{role:"dialog","aria-modal":"true","aria-label":"Menu de navegação Pulso RMM","data-mobile-nav-sheet":"true",onClick:h=>h.stopPropagation(),children:[r.jsxs("div",{className:"m-sheet-head",children:[r.jsxs(Tm,{children:[r.jsx(dc,{size:24}),r.jsxs("div",{className:"brand-copy",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx("span",{style:{fontSize:"0.7rem",color:de.colors.textSecondary},children:me?"Tempo real ativo":"Reconectando"})]})]}),r.jsx(la,{type:"button",$iconOnly:!0,onClick:()=>U(!1),"aria-label":"Fechar menu",style:{width:38,height:38},children:r.jsx(qr,{size:18})})]}),r.jsxs("div",{className:"m-user-card",children:[r.jsx("span",{className:"m-avatar",children:Am(e.user.name)}),r.jsxs("div",{className:"m-user-meta",children:[r.jsx("span",{className:"m-user-name",children:Wd(e.user.name)}),r.jsxs("span",{className:"m-user-role",children:[Im[e.user.role]||e.user.role," · ",e.user.email]})]})]}),r.jsxs("div",{className:"m-nav-list",children:[r.jsx("span",{className:"m-nav-section-label",children:"Módulos"}),r.jsx(Er,{type:"button",$active:O==="NETWORK",onClick:()=>{J("NETWORK"),U(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(fi,{size:17}),r.jsx("span",{children:"Rede (NOC)"})]})}),r.jsx(Er,{type:"button",$active:O==="MAP",onClick:()=>{J("MAP"),U(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(cd,{size:17}),r.jsx("span",{children:"Mapa 3D"})]})}),r.jsxs(Er,{type:"button",$active:O==="MESSAGES",onClick:()=>{J("MESSAGES"),U(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(_s,{size:17}),r.jsx("span",{children:"Mensagens"})]}),tt>0&&r.jsx("span",{className:"item-badge msg",children:tt})]}),r.jsx(Er,{type:"button",$active:O==="INVENTORY",onClick:()=>{J("INVENTORY"),U(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(ud,{size:17}),r.jsx("span",{children:"Inventário"})]})}),r.jsxs(Er,{type:"button",$active:O==="MONITORING",onClick:()=>{J("MONITORING"),U(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(qh,{size:17}),r.jsx("span",{children:"Monitoramento"})]}),ft>0&&r.jsx("span",{className:"item-badge",children:ft})]}),r.jsx(Er,{type:"button",$active:O==="SETTINGS",onClick:()=>{J("SETTINGS"),U(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Kh,{size:17}),r.jsx("span",{children:"Configurações"})]})}),gr&&O==="MAP"&&r.jsxs(r.Fragment,{children:[r.jsx("span",{className:"m-nav-section-label",children:"Unidade atual"}),r.jsx(Er,{type:"button",onClick:()=>{U(!1),En("CREATE_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(ld,{size:17}),r.jsx("span",{children:"Nova unidade de saúde"})]})}),Te&&r.jsx(Er,{type:"button",onClick:()=>{U(!1),En("EDIT_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(sc,{size:17}),r.jsx("span",{children:"Editar unidade selecionada"})]})})]})]}),r.jsxs("div",{className:"m-sheet-footer",children:[r.jsx(Er,{type:"button",onClick:()=>{U(!1),_o()},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Vh,{size:17}),r.jsx("span",{children:"Baixar Agente (.exe)"})]})}),((Io=e.user)==null?void 0:Io.role)==="ADMIN_N2"&&r.jsx(Er,{type:"button",onClick:()=>{U(!1),p({open:!0,busy:!1,resultMsg:""})},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Ud,{size:17}),r.jsx("span",{children:"Atualizar agentes (OTA)"})]})}),r.jsx(Er,{type:"button",$danger:!0,onClick:()=>{U(!1),Fn("")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Gh,{size:17}),r.jsx("span",{children:"Encerrar sessão"})]})})]})]})})]}),r.jsx(xv,{isOpen:Yn.isOpen,initialMode:Yn.mode,units:m,activeUnit:Te,targetSector:Yn.targetSector,machines:Gt,onClose:Eo,onCreateUnit:Nc,onUpdateUnit:kc,onDeleteUnit:Ec,onCreateSector:Cc,onUpdateSector:$a,onDeleteSector:$c,onApplyCorporateTemplate:((Ua=e.user)==null?void 0:Ua.role)==="ADMIN_N2"?_c:null,onReorganizeUnitLayout:((Ei=e.user)==null?void 0:Ei.role)==="ADMIN_N2"?Ca:null,defaultFloorLevel:ce!=="ALL"?Number(ce):1}),zn&&O==="MAP"&&r.jsx(Ub,{token:e.token,deviceId:zn,currentUser:e.user,syncNonce:Rt,onClose:()=>qn(null),onDeletedDevice:()=>{qn(null),st(e.token,x,je)},onUpdatedDevice:()=>st(e.token,x,je),onOpenProbeMachine:h=>{qn(null);const $=C.find(y=>Number(y.id)===Number(h));$&&nn($)}}),d.open&&r.jsx(aw,{onClick:()=>!d.busy&&p({open:!1,busy:!1,resultMsg:""}),children:r.jsxs(lw,{onClick:h=>h.stopPropagation(),role:"dialog","aria-modal":"true",children:[r.jsx("h3",{children:"Confirmar atualização global de agentes"}),r.jsxs("p",{children:["Esta operação enviará ordem de atualização silenciosa (com verificação obrigatória SHA-256) para todas as ",r.jsxs("strong",{children:[ht.total," estação(ões)"]})," cadastradas no painel."]}),d.resultMsg&&r.jsx("div",{className:"modal-result",children:d.resultMsg}),r.jsxs("div",{className:"modal-actions",children:[r.jsx(uw,{type:"button",disabled:d.busy,onClick:()=>p({open:!1,busy:!1,resultMsg:""}),children:d.resultMsg?"Fechar":"Cancelar"}),!d.resultMsg&&r.jsx(cw,{type:"button",disabled:d.busy,onClick:is,children:d.busy?"Enviando...":"Confirmar atualização"})]})]})}),((Ci=e.user)==null?void 0:Ci.role)==="ADMIN_N2"&&ot&&r.jsxs(dw,{role:"status","aria-live":"polite",$downgrade:!!ot.has_downgrade,children:[r.jsxs("div",{className:"toast-head",children:[r.jsxs("span",{className:"toast-badge",children:[r.jsx(Zo,{size:13}),ot.has_downgrade?"REDUÇÃO / REMOÇÃO DE HARDWARE":"ALTERAÇÃO DE HARDWARE"]}),r.jsx("span",{className:"toast-host",children:ot.hostname||`PC #${ot.machine_id||""}`})]}),r.jsx("div",{className:"toast-msg",children:ot.summary||"Alteração física de hardware detectada pela telemetria."}),r.jsxs("div",{className:"toast-actions",children:[r.jsx("button",{type:"button",className:"toast-btn",onClick:()=>So(null),children:"Fechar"}),r.jsx("button",{type:"button",className:"toast-btn primary",onClick:()=>{Ue("CHANGES"),J("INVENTORY"),So(null)},children:"Ver alterações"})]})]})]})}class hw extends Qt.Component{constructor(i){super(i);mh(this,"handleReload",()=>{window.location.reload()});this.state={hasError:!1,isChunkError:!1,errorMessage:""}}static getDerivedStateFromError(i){return{hasError:!0,isChunkError:zd(i),errorMessage:String((i==null?void 0:i.message)||i||"")}}componentDidCatch(i){zd(i)&&op()}render(){if(!this.state.hasError)return this.props.children;const{isChunkError:i,errorMessage:l}=this.state;return r.jsx("div",{style:{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#F6F7F5",padding:"24px",fontFamily:"'IBM Plex Sans', system-ui, -apple-system, sans-serif",color:"#1E2420"},children:r.jsxs("div",{style:{width:"100%",maxWidth:"460px",background:"#FFFFFF",border:"1px solid rgba(30, 36, 32, 0.12)",borderRadius:"14px",padding:"28px",boxShadow:"0 12px 32px rgba(17, 24, 20, 0.08)"},children:[r.jsx("div",{style:{display:"inline-flex",alignItems:"center",gap:"8px",padding:"4px 10px",borderRadius:"999px",background:"rgba(45, 106, 79, 0.1)",color:"#2D6A4F",fontSize:"0.75rem",fontWeight:600,marginBottom:"14px"},children:"Pulso RMM · Atualização do Painel"}),r.jsx("h1",{style:{margin:"0 0 10px",fontSize:"1.2rem",fontWeight:700,color:"#1E2420"},children:i?"Nova versão do painel disponível":"Não foi possível renderizar esta tela"}),r.jsx("p",{style:{margin:"0 0 18px",fontSize:"0.9rem",lineHeight:1.55,color:"#526056"},children:i?"O servidor recebeu uma atualização enquanto esta aba estava aberta. Recarregue o painel para baixar os arquivos mais recentes.":"Ocorreu uma falha inesperada ao carregar este módulo. Clique abaixo para recarregar o painel com segurança."}),!i&&l&&r.jsx("div",{style:{marginBottom:"18px",padding:"10px 12px",borderRadius:"8px",background:"#F6F7F5",border:"1px solid rgba(30, 36, 32, 0.09)",fontFamily:"'IBM Plex Mono', monospace",fontSize:"0.76rem",color:"#526056",wordBreak:"break-word"},children:l}),r.jsx("button",{type:"button",onClick:this.handleReload,style:{width:"100%",padding:"11px 16px",border:"none",borderRadius:"8px",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.9rem",fontWeight:600,cursor:"pointer"},children:"Recarregar painel"})]})})}}sy();Wx.createRoot(document.getElementById("root")).render(r.jsx(Qt.StrictMode,{children:r.jsx(hw,{children:r.jsx(pw,{})})}));export{Vh as $,Ie as A,dp as B,gm as C,Ig as D,fc as E,bv as F,Eg as G,Kh as H,Yh as I,ld as J,xm as K,kb as L,ma as M,mc as N,Ub as O,qr as P,sr as Q,Qt as R,kw as S,hi as T,di as U,$s as V,yv as W,rp as X,P1 as Y,em as Z,Jo as _,ac as a,xw as a0,t1 as a1,ic as a2,Hd as a3,i1 as a4,ui as a5,sc as a6,hc as a7,pc as a8,Wl as a9,Cg as aA,fi as aa,ba as ab,pp as ac,ud as ad,bw as ae,kg as af,Zi as ag,Zy as ah,yw as ai,s1 as aj,gw as ak,_g as al,up as am,z1 as an,dc as ao,Et as ap,vw as aq,ww as ar,Sw as as,jw as at,de as au,cd as av,Nw as aw,c1 as ax,e1 as ay,pd as az,Rr as b,Ew as c,Rg as d,_s as e,fe as f,Ag as g,k as h,_w as i,r as j,a1 as k,Zo as l,es as m,vo as n,l1 as o,ii as p,Pg as q,w as r,$w as s,Qh as t,Wh as u,Cw as v,M1 as w,Wx as x,qd as y,Mx as z};
