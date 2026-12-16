const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DigitalTwin3D-lwwPJU7b.js","assets/assetLoader-BxodKY_K.js","assets/ModelShowcase-Bx1Uy6DG.js","assets/MonitoringAuditView-BPb2eLkA.js","assets/RemoteRecordingPlayerModal-Bf3q3eut.js","assets/SettingsView-DB8kdheX.js"])))=>i.map(i=>d[i]);
var Tx=Object.defineProperty;var Px=(e,o,i)=>o in e?Tx(e,o,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[o]=i;var nh=(e,o,i)=>Px(e,typeof o!="symbol"?o+"":o,i);(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))l(d);new MutationObserver(d=>{for(const p of d)if(p.type==="childList")for(const m of p.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&l(m)}).observe(document,{childList:!0,subtree:!0});function i(d){const p={};return d.integrity&&(p.integrity=d.integrity),d.referrerPolicy&&(p.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?p.credentials="include":d.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function l(d){if(d.ep)return;d.ep=!0;const p=i(d);fetch(d.href,p)}})();function Mx(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Eu={exports:{}},qi={},Cu={exports:{}},Ve={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rh;function zx(){if(rh)return Ve;rh=1;var e=Symbol.for("react.element"),o=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),p=Symbol.for("react.provider"),m=Symbol.for("react.context"),g=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),B=Symbol.for("react.memo"),C=Symbol.for("react.lazy"),I=Symbol.iterator;function L(S){return S===null||typeof S!="object"?null:(S=I&&S[I]||S["@@iterator"],typeof S=="function"?S:null)}var Z={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},oe=Object.assign,se={};function U(S,D,ke){this.props=S,this.context=D,this.refs=se,this.updater=ke||Z}U.prototype.isReactComponent={},U.prototype.setState=function(S,D){if(typeof S!="object"&&typeof S!="function"&&S!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,S,D,"setState")},U.prototype.forceUpdate=function(S){this.updater.enqueueForceUpdate(this,S,"forceUpdate")};function V(){}V.prototype=U.prototype;function E(S,D,ke){this.props=S,this.context=D,this.refs=se,this.updater=ke||Z}var R=E.prototype=new V;R.constructor=E,oe(R,U.prototype),R.isPureReactComponent=!0;var ue=Array.isArray,Y=Object.prototype.hasOwnProperty,fe={current:null},ie={key:!0,ref:!0,__self:!0,__source:!0};function je(S,D,ke){var he,Me={},xe=null,G=null;if(D!=null)for(he in D.ref!==void 0&&(G=D.ref),D.key!==void 0&&(xe=""+D.key),D)Y.call(D,he)&&!ie.hasOwnProperty(he)&&(Me[he]=D[he]);var ce=arguments.length-2;if(ce===1)Me.children=ke;else if(1<ce){for(var Te=Array(ce),O=0;O<ce;O++)Te[O]=arguments[O+2];Me.children=Te}if(S&&S.defaultProps)for(he in ce=S.defaultProps,ce)Me[he]===void 0&&(Me[he]=ce[he]);return{$$typeof:e,type:S,key:xe,ref:G,props:Me,_owner:fe.current}}function y(S,D){return{$$typeof:e,type:S.type,key:D,ref:S.ref,props:S.props,_owner:S._owner}}function Fe(S){return typeof S=="object"&&S!==null&&S.$$typeof===e}function ge(S){var D={"=":"=0",":":"=2"};return"$"+S.replace(/[=:]/g,function(ke){return D[ke]})}var be=/\/+/g;function F(S,D){return typeof S=="object"&&S!==null&&S.key!=null?ge(""+S.key):D.toString(36)}function ae(S,D,ke,he,Me){var xe=typeof S;(xe==="undefined"||xe==="boolean")&&(S=null);var G=!1;if(S===null)G=!0;else switch(xe){case"string":case"number":G=!0;break;case"object":switch(S.$$typeof){case e:case o:G=!0}}if(G)return G=S,Me=Me(G),S=he===""?"."+F(G,0):he,ue(Me)?(ke="",S!=null&&(ke=S.replace(be,"$&/")+"/"),ae(Me,D,ke,"",function(O){return O})):Me!=null&&(Fe(Me)&&(Me=y(Me,ke+(!Me.key||G&&G.key===Me.key?"":(""+Me.key).replace(be,"$&/")+"/")+S)),D.push(Me)),1;if(G=0,he=he===""?".":he+":",ue(S))for(var ce=0;ce<S.length;ce++){xe=S[ce];var Te=he+F(xe,ce);G+=ae(xe,D,ke,Te,Me)}else if(Te=L(S),typeof Te=="function")for(S=Te.call(S),ce=0;!(xe=S.next()).done;)xe=xe.value,Te=he+F(xe,ce++),G+=ae(xe,D,ke,Te,Me);else if(xe==="object")throw D=String(S),Error("Objects are not valid as a React child (found: "+(D==="[object Object]"?"object with keys {"+Object.keys(S).join(", ")+"}":D)+"). If you meant to render a collection of children, use an array instead.");return G}function ze(S,D,ke){if(S==null)return S;var he=[],Me=0;return ae(S,he,"","",function(xe){return D.call(ke,xe,Me++)}),he}function Re(S){if(S._status===-1){var D=S._result;D=D(),D.then(function(ke){(S._status===0||S._status===-1)&&(S._status=1,S._result=ke)},function(ke){(S._status===0||S._status===-1)&&(S._status=2,S._result=ke)}),S._status===-1&&(S._status=0,S._result=D)}if(S._status===1)return S._result.default;throw S._result}var Se={current:null},A={transition:null},W={ReactCurrentDispatcher:Se,ReactCurrentBatchConfig:A,ReactCurrentOwner:fe};function X(){throw Error("act(...) is not supported in production builds of React.")}return Ve.Children={map:ze,forEach:function(S,D,ke){ze(S,function(){D.apply(this,arguments)},ke)},count:function(S){var D=0;return ze(S,function(){D++}),D},toArray:function(S){return ze(S,function(D){return D})||[]},only:function(S){if(!Fe(S))throw Error("React.Children.only expected to receive a single React element child.");return S}},Ve.Component=U,Ve.Fragment=i,Ve.Profiler=d,Ve.PureComponent=E,Ve.StrictMode=l,Ve.Suspense=x,Ve.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=W,Ve.act=X,Ve.cloneElement=function(S,D,ke){if(S==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+S+".");var he=oe({},S.props),Me=S.key,xe=S.ref,G=S._owner;if(D!=null){if(D.ref!==void 0&&(xe=D.ref,G=fe.current),D.key!==void 0&&(Me=""+D.key),S.type&&S.type.defaultProps)var ce=S.type.defaultProps;for(Te in D)Y.call(D,Te)&&!ie.hasOwnProperty(Te)&&(he[Te]=D[Te]===void 0&&ce!==void 0?ce[Te]:D[Te])}var Te=arguments.length-2;if(Te===1)he.children=ke;else if(1<Te){ce=Array(Te);for(var O=0;O<Te;O++)ce[O]=arguments[O+2];he.children=ce}return{$$typeof:e,type:S.type,key:Me,ref:xe,props:he,_owner:G}},Ve.createContext=function(S){return S={$$typeof:m,_currentValue:S,_currentValue2:S,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},S.Provider={$$typeof:p,_context:S},S.Consumer=S},Ve.createElement=je,Ve.createFactory=function(S){var D=je.bind(null,S);return D.type=S,D},Ve.createRef=function(){return{current:null}},Ve.forwardRef=function(S){return{$$typeof:g,render:S}},Ve.isValidElement=Fe,Ve.lazy=function(S){return{$$typeof:C,_payload:{_status:-1,_result:S},_init:Re}},Ve.memo=function(S,D){return{$$typeof:B,type:S,compare:D===void 0?null:D}},Ve.startTransition=function(S){var D=A.transition;A.transition={};try{S()}finally{A.transition=D}},Ve.unstable_act=X,Ve.useCallback=function(S,D){return Se.current.useCallback(S,D)},Ve.useContext=function(S){return Se.current.useContext(S)},Ve.useDebugValue=function(){},Ve.useDeferredValue=function(S){return Se.current.useDeferredValue(S)},Ve.useEffect=function(S,D){return Se.current.useEffect(S,D)},Ve.useId=function(){return Se.current.useId()},Ve.useImperativeHandle=function(S,D,ke){return Se.current.useImperativeHandle(S,D,ke)},Ve.useInsertionEffect=function(S,D){return Se.current.useInsertionEffect(S,D)},Ve.useLayoutEffect=function(S,D){return Se.current.useLayoutEffect(S,D)},Ve.useMemo=function(S,D){return Se.current.useMemo(S,D)},Ve.useReducer=function(S,D,ke){return Se.current.useReducer(S,D,ke)},Ve.useRef=function(S){return Se.current.useRef(S)},Ve.useState=function(S){return Se.current.useState(S)},Ve.useSyncExternalStore=function(S,D,ke){return Se.current.useSyncExternalStore(S,D,ke)},Ve.useTransition=function(){return Se.current.useTransition()},Ve.version="18.3.1",Ve}var oh;function _d(){return oh||(oh=1,Cu.exports=zx()),Cu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sh;function Lx(){if(sh)return qi;sh=1;var e=_d(),o=Symbol.for("react.element"),i=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,d=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,p={key:!0,ref:!0,__self:!0,__source:!0};function m(g,x,B){var C,I={},L=null,Z=null;B!==void 0&&(L=""+B),x.key!==void 0&&(L=""+x.key),x.ref!==void 0&&(Z=x.ref);for(C in x)l.call(x,C)&&!p.hasOwnProperty(C)&&(I[C]=x[C]);if(g&&g.defaultProps)for(C in x=g.defaultProps,x)I[C]===void 0&&(I[C]=x[C]);return{$$typeof:o,type:g,key:L,ref:Z,props:I,_owner:d.current}}return qi.Fragment=i,qi.jsx=m,qi.jsxs=m,qi}var ih;function Ox(){return ih||(ih=1,Eu.exports=Lx()),Eu.exports}var r=Ox(),w=_d();const Kt=Mx(w);var vl={},$u={exports:{}},Mn={},Ru={exports:{}},Iu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ah;function Fx(){return ah||(ah=1,(function(e){function o(A,W){var X=A.length;A.push(W);e:for(;0<X;){var S=X-1>>>1,D=A[S];if(0<d(D,W))A[S]=W,A[X]=D,X=S;else break e}}function i(A){return A.length===0?null:A[0]}function l(A){if(A.length===0)return null;var W=A[0],X=A.pop();if(X!==W){A[0]=X;e:for(var S=0,D=A.length,ke=D>>>1;S<ke;){var he=2*(S+1)-1,Me=A[he],xe=he+1,G=A[xe];if(0>d(Me,X))xe<D&&0>d(G,Me)?(A[S]=G,A[xe]=X,S=xe):(A[S]=Me,A[he]=X,S=he);else if(xe<D&&0>d(G,X))A[S]=G,A[xe]=X,S=xe;else break e}}return W}function d(A,W){var X=A.sortIndex-W.sortIndex;return X!==0?X:A.id-W.id}if(typeof performance=="object"&&typeof performance.now=="function"){var p=performance;e.unstable_now=function(){return p.now()}}else{var m=Date,g=m.now();e.unstable_now=function(){return m.now()-g}}var x=[],B=[],C=1,I=null,L=3,Z=!1,oe=!1,se=!1,U=typeof setTimeout=="function"?setTimeout:null,V=typeof clearTimeout=="function"?clearTimeout:null,E=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function R(A){for(var W=i(B);W!==null;){if(W.callback===null)l(B);else if(W.startTime<=A)l(B),W.sortIndex=W.expirationTime,o(x,W);else break;W=i(B)}}function ue(A){if(se=!1,R(A),!oe)if(i(x)!==null)oe=!0,Re(Y);else{var W=i(B);W!==null&&Se(ue,W.startTime-A)}}function Y(A,W){oe=!1,se&&(se=!1,V(je),je=-1),Z=!0;var X=L;try{for(R(W),I=i(x);I!==null&&(!(I.expirationTime>W)||A&&!ge());){var S=I.callback;if(typeof S=="function"){I.callback=null,L=I.priorityLevel;var D=S(I.expirationTime<=W);W=e.unstable_now(),typeof D=="function"?I.callback=D:I===i(x)&&l(x),R(W)}else l(x);I=i(x)}if(I!==null)var ke=!0;else{var he=i(B);he!==null&&Se(ue,he.startTime-W),ke=!1}return ke}finally{I=null,L=X,Z=!1}}var fe=!1,ie=null,je=-1,y=5,Fe=-1;function ge(){return!(e.unstable_now()-Fe<y)}function be(){if(ie!==null){var A=e.unstable_now();Fe=A;var W=!0;try{W=ie(!0,A)}finally{W?F():(fe=!1,ie=null)}}else fe=!1}var F;if(typeof E=="function")F=function(){E(be)};else if(typeof MessageChannel<"u"){var ae=new MessageChannel,ze=ae.port2;ae.port1.onmessage=be,F=function(){ze.postMessage(null)}}else F=function(){U(be,0)};function Re(A){ie=A,fe||(fe=!0,F())}function Se(A,W){je=U(function(){A(e.unstable_now())},W)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(A){A.callback=null},e.unstable_continueExecution=function(){oe||Z||(oe=!0,Re(Y))},e.unstable_forceFrameRate=function(A){0>A||125<A?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):y=0<A?Math.floor(1e3/A):5},e.unstable_getCurrentPriorityLevel=function(){return L},e.unstable_getFirstCallbackNode=function(){return i(x)},e.unstable_next=function(A){switch(L){case 1:case 2:case 3:var W=3;break;default:W=L}var X=L;L=W;try{return A()}finally{L=X}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(A,W){switch(A){case 1:case 2:case 3:case 4:case 5:break;default:A=3}var X=L;L=A;try{return W()}finally{L=X}},e.unstable_scheduleCallback=function(A,W,X){var S=e.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?S+X:S):X=S,A){case 1:var D=-1;break;case 2:D=250;break;case 5:D=1073741823;break;case 4:D=1e4;break;default:D=5e3}return D=X+D,A={id:C++,callback:W,priorityLevel:A,startTime:X,expirationTime:D,sortIndex:-1},X>S?(A.sortIndex=X,o(B,A),i(x)===null&&A===i(B)&&(se?(V(je),je=-1):se=!0,Se(ue,X-S))):(A.sortIndex=D,o(x,A),oe||Z||(oe=!0,Re(Y))),A},e.unstable_shouldYield=ge,e.unstable_wrapCallback=function(A){var W=L;return function(){var X=L;L=W;try{return A.apply(this,arguments)}finally{L=X}}}})(Iu)),Iu}var lh;function Dx(){return lh||(lh=1,Ru.exports=Fx()),Ru.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ch;function Bx(){if(ch)return Mn;ch=1;var e=_d(),o=Dx();function i(t){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+t,s=1;s<arguments.length;s++)n+="&args[]="+encodeURIComponent(arguments[s]);return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var l=new Set,d={};function p(t,n){m(t,n),m(t+"Capture",n)}function m(t,n){for(d[t]=n,t=0;t<n.length;t++)l.add(n[t])}var g=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),x=Object.prototype.hasOwnProperty,B=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,C={},I={};function L(t){return x.call(I,t)?!0:x.call(C,t)?!1:B.test(t)?I[t]=!0:(C[t]=!0,!1)}function Z(t,n,s,a){if(s!==null&&s.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return a?!1:s!==null?!s.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function oe(t,n,s,a){if(n===null||typeof n>"u"||Z(t,n,s,a))return!0;if(a)return!1;if(s!==null)switch(s.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function se(t,n,s,a,c,u,f){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=a,this.attributeNamespace=c,this.mustUseProperty=s,this.propertyName=t,this.type=n,this.sanitizeURL=u,this.removeEmptyString=f}var U={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){U[t]=new se(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var n=t[0];U[n]=new se(n,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){U[t]=new se(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){U[t]=new se(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){U[t]=new se(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){U[t]=new se(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){U[t]=new se(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){U[t]=new se(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){U[t]=new se(t,5,!1,t.toLowerCase(),null,!1,!1)});var V=/[\-:]([a-z])/g;function E(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var n=t.replace(V,E);U[n]=new se(n,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var n=t.replace(V,E);U[n]=new se(n,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var n=t.replace(V,E);U[n]=new se(n,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){U[t]=new se(t,1,!1,t.toLowerCase(),null,!1,!1)}),U.xlinkHref=new se("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){U[t]=new se(t,1,!1,t.toLowerCase(),null,!0,!0)});function R(t,n,s,a){var c=U.hasOwnProperty(n)?U[n]:null;(c!==null?c.type!==0:a||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(oe(n,s,c,a)&&(s=null),a||c===null?L(n)&&(s===null?t.removeAttribute(n):t.setAttribute(n,""+s)):c.mustUseProperty?t[c.propertyName]=s===null?c.type===3?!1:"":s:(n=c.attributeName,a=c.attributeNamespace,s===null?t.removeAttribute(n):(c=c.type,s=c===3||c===4&&s===!0?"":""+s,a?t.setAttributeNS(a,n,s):t.setAttribute(n,s))))}var ue=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Y=Symbol.for("react.element"),fe=Symbol.for("react.portal"),ie=Symbol.for("react.fragment"),je=Symbol.for("react.strict_mode"),y=Symbol.for("react.profiler"),Fe=Symbol.for("react.provider"),ge=Symbol.for("react.context"),be=Symbol.for("react.forward_ref"),F=Symbol.for("react.suspense"),ae=Symbol.for("react.suspense_list"),ze=Symbol.for("react.memo"),Re=Symbol.for("react.lazy"),Se=Symbol.for("react.offscreen"),A=Symbol.iterator;function W(t){return t===null||typeof t!="object"?null:(t=A&&t[A]||t["@@iterator"],typeof t=="function"?t:null)}var X=Object.assign,S;function D(t){if(S===void 0)try{throw Error()}catch(s){var n=s.stack.trim().match(/\n( *(at )?)/);S=n&&n[1]||""}return`
`+S+t}var ke=!1;function he(t,n){if(!t||ke)return"";ke=!0;var s=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(z){var a=z}Reflect.construct(t,[],n)}else{try{n.call()}catch(z){a=z}t.call(n.prototype)}else{try{throw Error()}catch(z){a=z}t()}}catch(z){if(z&&a&&typeof z.stack=="string"){for(var c=z.stack.split(`
`),u=a.stack.split(`
`),f=c.length-1,b=u.length-1;1<=f&&0<=b&&c[f]!==u[b];)b--;for(;1<=f&&0<=b;f--,b--)if(c[f]!==u[b]){if(f!==1||b!==1)do if(f--,b--,0>b||c[f]!==u[b]){var j=`
`+c[f].replace(" at new "," at ");return t.displayName&&j.includes("<anonymous>")&&(j=j.replace("<anonymous>",t.displayName)),j}while(1<=f&&0<=b);break}}}finally{ke=!1,Error.prepareStackTrace=s}return(t=t?t.displayName||t.name:"")?D(t):""}function Me(t){switch(t.tag){case 5:return D(t.type);case 16:return D("Lazy");case 13:return D("Suspense");case 19:return D("SuspenseList");case 0:case 2:case 15:return t=he(t.type,!1),t;case 11:return t=he(t.type.render,!1),t;case 1:return t=he(t.type,!0),t;default:return""}}function xe(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ie:return"Fragment";case fe:return"Portal";case y:return"Profiler";case je:return"StrictMode";case F:return"Suspense";case ae:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case ge:return(t.displayName||"Context")+".Consumer";case Fe:return(t._context.displayName||"Context")+".Provider";case be:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ze:return n=t.displayName||null,n!==null?n:xe(t.type)||"Memo";case Re:n=t._payload,t=t._init;try{return xe(t(n))}catch{}}return null}function G(t){var n=t.type;switch(t.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=n.render,t=t.displayName||t.name||"",n.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return xe(n);case 8:return n===je?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function ce(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Te(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function O(t){var n=Te(t)?"checked":"value",s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n),a=""+t[n];if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var c=s.get,u=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(f){a=""+f,u.call(this,f)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(f){a=""+f},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Ke(t){t._valueTracker||(t._valueTracker=O(t))}function et(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var s=n.getValue(),a="";return t&&(a=Te(t)?t.checked?"true":"false":t.value),t=a,t!==s?(n.setValue(t),!0):!1}function yt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function At(t,n){var s=n.checked;return X({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:s??t._wrapperState.initialChecked})}function Yt(t,n){var s=n.defaultValue==null?"":n.defaultValue,a=n.checked!=null?n.checked:n.defaultChecked;s=ce(n.value!=null?n.value:s),t._wrapperState={initialChecked:a,initialValue:s,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function at(t,n){n=n.checked,n!=null&&R(t,"checked",n,!1)}function Ye(t,n){at(t,n);var s=ce(n.value),a=n.type;if(s!=null)a==="number"?(s===0&&t.value===""||t.value!=s)&&(t.value=""+s):t.value!==""+s&&(t.value=""+s);else if(a==="submit"||a==="reset"){t.removeAttribute("value");return}n.hasOwnProperty("value")?Ht(t,n.type,s):n.hasOwnProperty("defaultValue")&&Ht(t,n.type,ce(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(t.defaultChecked=!!n.defaultChecked)}function Nt(t,n,s){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var a=n.type;if(!(a!=="submit"&&a!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+t._wrapperState.initialValue,s||n===t.value||(t.value=n),t.defaultValue=n}s=t.name,s!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,s!==""&&(t.name=s)}function Ht(t,n,s){(n!=="number"||yt(t.ownerDocument)!==t)&&(s==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+s&&(t.defaultValue=""+s))}var Qt=Array.isArray;function Ut(t,n,s,a){if(t=t.options,n){n={};for(var c=0;c<s.length;c++)n["$"+s[c]]=!0;for(s=0;s<t.length;s++)c=n.hasOwnProperty("$"+t[s].value),t[s].selected!==c&&(t[s].selected=c),c&&a&&(t[s].defaultSelected=!0)}else{for(s=""+ce(s),n=null,c=0;c<t.length;c++){if(t[c].value===s){t[c].selected=!0,a&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function gn(t,n){if(n.dangerouslySetInnerHTML!=null)throw Error(i(91));return X({},n,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function it(t,n){var s=n.value;if(s==null){if(s=n.children,n=n.defaultValue,s!=null){if(n!=null)throw Error(i(92));if(Qt(s)){if(1<s.length)throw Error(i(93));s=s[0]}n=s}n==null&&(n=""),s=n}t._wrapperState={initialValue:ce(s)}}function kn(t,n){var s=ce(n.value),a=ce(n.defaultValue);s!=null&&(s=""+s,s!==t.value&&(t.value=s),n.defaultValue==null&&t.defaultValue!==s&&(t.defaultValue=s)),a!=null&&(t.defaultValue=""+a)}function Qe(t){var n=t.textContent;n===t._wrapperState.initialValue&&n!==""&&n!==null&&(t.value=n)}function Wt(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Tt(t,n){return t==null||t==="http://www.w3.org/1999/xhtml"?Wt(n):t==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var sn,Xt=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,s,a,c){MSApp.execUnsafeLocalFunction(function(){return t(n,s,a,c)})}:t})(function(t,n){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=n;else{for(sn=sn||document.createElement("div"),sn.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=sn.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;n.firstChild;)t.appendChild(n.firstChild)}});function Ct(t,n){if(n){var s=t.firstChild;if(s&&s===t.lastChild&&s.nodeType===3){s.nodeValue=n;return}}t.textContent=n}var bt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Hn=["Webkit","ms","Moz","O"];Object.keys(bt).forEach(function(t){Hn.forEach(function(n){n=n+t.charAt(0).toUpperCase()+t.substring(1),bt[n]=bt[t]})});function ir(t,n,s){return n==null||typeof n=="boolean"||n===""?"":s||typeof n!="number"||n===0||bt.hasOwnProperty(t)&&bt[t]?(""+n).trim():n+"px"}function $r(t,n){t=t.style;for(var s in n)if(n.hasOwnProperty(s)){var a=s.indexOf("--")===0,c=ir(s,n[s],a);s==="float"&&(s="cssFloat"),a?t.setProperty(s,c):t[s]=c}}var Pt=X({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ar(t,n){if(n){if(Pt[t]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(i(137,t));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(i(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(i(61))}if(n.style!=null&&typeof n.style!="object")throw Error(i(62))}}function Rr(t,n){if(t.indexOf("-")===-1)return typeof n.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ir=null;function Xe(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var q=null,Je=null,vt=null;function Ar(t){if(t=Ai(t)){if(typeof q!="function")throw Error(i(280));var n=t.stateNode;n&&(n=Ma(n),q(t.stateNode,t.type,n))}}function lr(t){Je?vt?vt.push(t):vt=[t]:Je=t}function qr(){if(Je){var t=Je,n=vt;if(vt=Je=null,Ar(t),n)for(t=0;t<n.length;t++)Ar(n[t])}}function cr(t,n){return t(n)}function Nn(){}var mo=!1;function Tr(t,n,s){if(mo)return t(n,s);mo=!0;try{return cr(t,n,s)}finally{mo=!1,(Je!==null||vt!==null)&&(Nn(),qr())}}function Un(t,n){var s=t.stateNode;if(s===null)return null;var a=Ma(s);if(a===null)return null;s=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break e;default:t=!1}if(t)return null;if(s&&typeof s!="function")throw Error(i(231,n,typeof s));return s}var pt=!1;if(g)try{var ur={};Object.defineProperty(ur,"passive",{get:function(){pt=!0}}),window.addEventListener("test",ur,ur),window.removeEventListener("test",ur,ur)}catch{pt=!1}function vs(t,n,s,a,c,u,f,b,j){var z=Array.prototype.slice.call(arguments,3);try{n.apply(s,z)}catch(te){this.onError(te)}}var _n=!1,lt=null,Mt=!1,an=null,Pr={onError:function(t){_n=!0,lt=t}};function gt(t,n,s,a,c,u,f,b,j){_n=!1,lt=null,vs.apply(Pr,arguments)}function dr(t,n,s,a,c,u,f,b,j){if(gt.apply(this,arguments),_n){if(_n){var z=lt;_n=!1,lt=null}else throw Error(i(198));Mt||(Mt=!0,an=z)}}function J(t){var n=t,s=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(s=n.return),t=n.return;while(t)}return n.tag===3?s:null}function zn(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function Go(t){if(J(t)!==t)throw Error(i(188))}function go(t){var n=t.alternate;if(!n){if(n=J(t),n===null)throw Error(i(188));return n!==t?null:t}for(var s=t,a=n;;){var c=s.return;if(c===null)break;var u=c.alternate;if(u===null){if(a=c.return,a!==null){s=a;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===s)return Go(c),t;if(u===a)return Go(c),n;u=u.sibling}throw Error(i(188))}if(s.return!==a.return)s=c,a=u;else{for(var f=!1,b=c.child;b;){if(b===s){f=!0,s=c,a=u;break}if(b===a){f=!0,a=c,s=u;break}b=b.sibling}if(!f){for(b=u.child;b;){if(b===s){f=!0,s=u,a=c;break}if(b===a){f=!0,a=u,s=c;break}b=b.sibling}if(!f)throw Error(i(189))}}if(s.alternate!==a)throw Error(i(190))}if(s.tag!==3)throw Error(i(188));return s.stateNode.current===s?t:n}function Mr(t){return t=go(t),t!==null?Jt(t):null}function Jt(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var n=Jt(t);if(n!==null)return n;t=t.sibling}return null}var ln=o.unstable_scheduleCallback,pr=o.unstable_cancelCallback,Ln=o.unstable_shouldYield,cn=o.unstable_requestPaint,ot=o.unstable_now,gi=o.unstable_getCurrentPriorityLevel,Kr=o.unstable_ImmediatePriority,xo=o.unstable_UserBlockingPriority,Wn=o.unstable_NormalPriority,xi=o.unstable_LowPriority,On=o.unstable_IdlePriority,Yr=null,zt=null;function Vn(t){if(zt&&typeof zt.onCommitFiberRoot=="function")try{zt.onCommitFiberRoot(Yr,t,void 0,(t.current.flags&128)===128)}catch{}}var xn=Math.clz32?Math.clz32:yi,Qr=Math.log,fr=Math.LN2;function yi(t){return t>>>=0,t===0?32:31-(Qr(t)/fr|0)|0}var Gn=64,nt=4194304;function hr(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Lt(t,n){var s=t.pendingLanes;if(s===0)return 0;var a=0,c=t.suspendedLanes,u=t.pingedLanes,f=s&268435455;if(f!==0){var b=f&~c;b!==0?a=hr(b):(u&=f,u!==0&&(a=hr(u)))}else f=s&~c,f!==0?a=hr(f):u!==0&&(a=hr(u));if(a===0)return 0;if(n!==0&&n!==a&&(n&c)===0&&(c=a&-a,u=n&-n,c>=u||c===16&&(u&4194240)!==0))return n;if((a&4)!==0&&(a|=s&16),n=t.entangledLanes,n!==0)for(t=t.entanglements,n&=a;0<n;)s=31-xn(n),c=1<<s,a|=t[s],n&=~c;return a}function qo(t,n){switch(t){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Pe(t,n){for(var s=t.suspendedLanes,a=t.pingedLanes,c=t.expirationTimes,u=t.pendingLanes;0<u;){var f=31-xn(u),b=1<<f,j=c[f];j===-1?((b&s)===0||(b&a)!==0)&&(c[f]=qo(b,n)):j<=n&&(t.expiredLanes|=b),u&=~b}}function En(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Xr(){var t=Gn;return Gn<<=1,(Gn&4194240)===0&&(Gn=64),t}function mr(t){for(var n=[],s=0;31>s;s++)n.push(t);return n}function Cn(t,n,s){t.pendingLanes|=n,n!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,n=31-xn(n),t[n]=s}function qn(t,n){var s=t.pendingLanes&~n;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=n,t.mutableReadLanes&=n,t.entangledLanes&=n,n=t.entanglements;var a=t.eventTimes;for(t=t.expirationTimes;0<s;){var c=31-xn(s),u=1<<c;n[c]=0,a[c]=-1,t[c]=-1,s&=~u}}function Jr(t,n){var s=t.entangledLanes|=n;for(t=t.entanglements;s;){var a=31-xn(s),c=1<<a;c&n|t[a]&n&&(t[a]|=n),s&=~c}}var Ge=0;function yo(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var Zr,Kn,bo,un,Ko,k=!1,H=[],Q=null,Ee=null,Be=null,Ue=new Map,me=new Map,He=[],ct="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function qe(t,n){switch(t){case"focusin":case"focusout":Q=null;break;case"dragenter":case"dragleave":Ee=null;break;case"mouseover":case"mouseout":Be=null;break;case"pointerover":case"pointerout":Ue.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":me.delete(n.pointerId)}}function wt(t,n,s,a,c,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:s,eventSystemFlags:a,nativeEvent:u,targetContainers:[c]},n!==null&&(n=Ai(n),n!==null&&Kn(n)),t):(t.eventSystemFlags|=a,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function nn(t,n,s,a,c){switch(n){case"focusin":return Q=wt(Q,t,n,s,a,c),!0;case"dragenter":return Ee=wt(Ee,t,n,s,a,c),!0;case"mouseover":return Be=wt(Be,t,n,s,a,c),!0;case"pointerover":var u=c.pointerId;return Ue.set(u,wt(Ue.get(u)||null,t,n,s,a,c)),!0;case"gotpointercapture":return u=c.pointerId,me.set(u,wt(me.get(u)||null,t,n,s,a,c)),!0}return!1}function _t(t){var n=Jo(t.target);if(n!==null){var s=J(n);if(s!==null){if(n=s.tag,n===13){if(n=zn(s),n!==null){t.blockedOn=n,Ko(t.priority,function(){bo(s)});return}}else if(n===3&&s.stateNode.current.memoizedState.isDehydrated){t.blockedOn=s.tag===3?s.stateNode.containerInfo:null;return}}}t.blockedOn=null}function dn(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var s=So(t.domEventName,t.eventSystemFlags,n[0],t.nativeEvent);if(s===null){s=t.nativeEvent;var a=new s.constructor(s.type,s);Ir=a,s.target.dispatchEvent(a),Ir=null}else return n=Ai(s),n!==null&&Kn(n),t.blockedOn=s,!1;n.shift()}return!0}function $n(t,n,s){dn(t)&&s.delete(n)}function eo(){k=!1,Q!==null&&dn(Q)&&(Q=null),Ee!==null&&dn(Ee)&&(Ee=null),Be!==null&&dn(Be)&&(Be=null),Ue.forEach($n),me.forEach($n)}function gr(t,n){t.blockedOn===n&&(t.blockedOn=null,k||(k=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,eo)))}function zr(t){function n(c){return gr(c,t)}if(0<H.length){gr(H[0],t);for(var s=1;s<H.length;s++){var a=H[s];a.blockedOn===t&&(a.blockedOn=null)}}for(Q!==null&&gr(Q,t),Ee!==null&&gr(Ee,t),Be!==null&&gr(Be,t),Ue.forEach(n),me.forEach(n),s=0;s<He.length;s++)a=He[s],a.blockedOn===t&&(a.blockedOn=null);for(;0<He.length&&(s=He[0],s.blockedOn===null);)_t(s),s.blockedOn===null&&He.shift()}var ut=ue.ReactCurrentBatchConfig,Ot=!0;function ws(t,n,s,a){var c=Ge,u=ut.transition;ut.transition=null;try{Ge=1,Yn(t,n,s,a)}finally{Ge=c,ut.transition=u}}function vo(t,n,s,a){var c=Ge,u=ut.transition;ut.transition=null;try{Ge=4,Yn(t,n,s,a)}finally{Ge=c,ut.transition=u}}function Yn(t,n,s,a){if(Ot){var c=So(t,n,s,a);if(c===null)xc(t,n,a,wo,s),qe(t,a);else if(nn(c,t,n,s,a))a.stopPropagation();else if(qe(t,a),n&4&&-1<ct.indexOf(t)){for(;c!==null;){var u=Ai(c);if(u!==null&&Zr(u),u=So(t,n,s,a),u===null&&xc(t,n,a,wo,s),u===c)break;c=u}c!==null&&a.stopPropagation()}else xc(t,n,a,null,s)}}var wo=null;function So(t,n,s,a){if(wo=null,t=Xe(a),t=Jo(t),t!==null)if(n=J(t),n===null)t=null;else if(s=n.tag,s===13){if(t=zn(n),t!==null)return t;t=null}else if(s===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null);return wo=t,null}function Sa(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(gi()){case Kr:return 1;case xo:return 4;case Wn:case xi:return 16;case On:return 536870912;default:return 16}default:return 16}}var Lr=null,Ss=null,Yo=null;function bi(){if(Yo)return Yo;var t,n=Ss,s=n.length,a,c="value"in Lr?Lr.value:Lr.textContent,u=c.length;for(t=0;t<s&&n[t]===c[t];t++);var f=s-t;for(a=1;a<=f&&n[s-a]===c[u-a];a++);return Yo=c.slice(t,1<a?1-a:void 0)}function js(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Qo(){return!0}function ja(){return!1}function yn(t){function n(s,a,c,u,f){this._reactName=s,this._targetInst=c,this.type=a,this.nativeEvent=u,this.target=f,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(s=t[b],this[b]=s?s(u):u[b]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Qo:ja,this.isPropagationStopped=ja,this}return X(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var s=this.nativeEvent;s&&(s.preventDefault?s.preventDefault():typeof s.returnValue!="unknown"&&(s.returnValue=!1),this.isDefaultPrevented=Qo)},stopPropagation:function(){var s=this.nativeEvent;s&&(s.stopPropagation?s.stopPropagation():typeof s.cancelBubble!="unknown"&&(s.cancelBubble=!0),this.isPropagationStopped=Qo)},persist:function(){},isPersistent:Qo}),n}var jo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},vi=yn(jo),ko=X({},jo,{view:0,detail:0}),ka=yn(ko),ks,Ns,No,Xo=X({},ko,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Or,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==No&&(No&&t.type==="mousemove"?(ks=t.screenX-No.screenX,Ns=t.screenY-No.screenY):Ns=ks=0,No=t),ks)},movementY:function(t){return"movementY"in t?t.movementY:Ns}}),wi=yn(Xo),Na=X({},Xo,{dataTransfer:0}),_a=yn(Na),Ea=X({},ko,{relatedTarget:0}),_s=yn(Ea),h=X({},jo,{animationName:0,elapsedTime:0,pseudoElement:0}),P=yn(h),v=X({},jo,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),M=yn(v),K=X({},jo,{data:0}),ye=yn(K),ve={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Qn={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},$t={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Rt(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=$t[t])?!!n[t]:!1}function Or(){return Rt}var Es=X({},ko,{key:function(t){if(t.key){var n=ve[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=js(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Qn[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Or,charCode:function(t){return t.type==="keypress"?js(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?js(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Cs=yn(Es),Si=X({},Xo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),xr=yn(Si),$s=X({},ko,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Or}),jg=yn($s),kg=X({},jo,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ng=yn(kg),_g=X({},Xo,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Eg=yn(_g),Cg=[9,13,27,32],ac=g&&"CompositionEvent"in window,ji=null;g&&"documentMode"in document&&(ji=document.documentMode);var $g=g&&"TextEvent"in window&&!ji,qd=g&&(!ac||ji&&8<ji&&11>=ji),Kd=" ",Yd=!1;function Qd(t,n){switch(t){case"keyup":return Cg.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Xd(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Rs=!1;function Rg(t,n){switch(t){case"compositionend":return Xd(n);case"keypress":return n.which!==32?null:(Yd=!0,Kd);case"textInput":return t=n.data,t===Kd&&Yd?null:t;default:return null}}function Ig(t,n){if(Rs)return t==="compositionend"||!ac&&Qd(t,n)?(t=bi(),Yo=Ss=Lr=null,Rs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return qd&&n.locale!=="ko"?null:n.data;default:return null}}var Ag={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Jd(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Ag[t.type]:n==="textarea"}function Zd(t,n,s,a){lr(a),n=Aa(n,"onChange"),0<n.length&&(s=new vi("onChange","change",null,s,a),t.push({event:s,listeners:n}))}var ki=null,Ni=null;function Tg(t){xp(t,0)}function Ca(t){var n=Ms(t);if(et(n))return t}function Pg(t,n){if(t==="change")return n}var ep=!1;if(g){var lc;if(g){var cc="oninput"in document;if(!cc){var tp=document.createElement("div");tp.setAttribute("oninput","return;"),cc=typeof tp.oninput=="function"}lc=cc}else lc=!1;ep=lc&&(!document.documentMode||9<document.documentMode)}function np(){ki&&(ki.detachEvent("onpropertychange",rp),Ni=ki=null)}function rp(t){if(t.propertyName==="value"&&Ca(Ni)){var n=[];Zd(n,Ni,t,Xe(t)),Tr(Tg,n)}}function Mg(t,n,s){t==="focusin"?(np(),ki=n,Ni=s,ki.attachEvent("onpropertychange",rp)):t==="focusout"&&np()}function zg(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Ca(Ni)}function Lg(t,n){if(t==="click")return Ca(n)}function Og(t,n){if(t==="input"||t==="change")return Ca(n)}function Fg(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var yr=typeof Object.is=="function"?Object.is:Fg;function _i(t,n){if(yr(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var s=Object.keys(t),a=Object.keys(n);if(s.length!==a.length)return!1;for(a=0;a<s.length;a++){var c=s[a];if(!x.call(n,c)||!yr(t[c],n[c]))return!1}return!0}function op(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function sp(t,n){var s=op(t);t=0;for(var a;s;){if(s.nodeType===3){if(a=t+s.textContent.length,t<=n&&a>=n)return{node:s,offset:n-t};t=a}e:{for(;s;){if(s.nextSibling){s=s.nextSibling;break e}s=s.parentNode}s=void 0}s=op(s)}}function ip(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?ip(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function ap(){for(var t=window,n=yt();n instanceof t.HTMLIFrameElement;){try{var s=typeof n.contentWindow.location.href=="string"}catch{s=!1}if(s)t=n.contentWindow;else break;n=yt(t.document)}return n}function uc(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}function Dg(t){var n=ap(),s=t.focusedElem,a=t.selectionRange;if(n!==s&&s&&s.ownerDocument&&ip(s.ownerDocument.documentElement,s)){if(a!==null&&uc(s)){if(n=a.start,t=a.end,t===void 0&&(t=n),"selectionStart"in s)s.selectionStart=n,s.selectionEnd=Math.min(t,s.value.length);else if(t=(n=s.ownerDocument||document)&&n.defaultView||window,t.getSelection){t=t.getSelection();var c=s.textContent.length,u=Math.min(a.start,c);a=a.end===void 0?u:Math.min(a.end,c),!t.extend&&u>a&&(c=a,a=u,u=c),c=sp(s,u);var f=sp(s,a);c&&f&&(t.rangeCount!==1||t.anchorNode!==c.node||t.anchorOffset!==c.offset||t.focusNode!==f.node||t.focusOffset!==f.offset)&&(n=n.createRange(),n.setStart(c.node,c.offset),t.removeAllRanges(),u>a?(t.addRange(n),t.extend(f.node,f.offset)):(n.setEnd(f.node,f.offset),t.addRange(n)))}}for(n=[],t=s;t=t.parentNode;)t.nodeType===1&&n.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<n.length;s++)t=n[s],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Bg=g&&"documentMode"in document&&11>=document.documentMode,Is=null,dc=null,Ei=null,pc=!1;function lp(t,n,s){var a=s.window===s?s.document:s.nodeType===9?s:s.ownerDocument;pc||Is==null||Is!==yt(a)||(a=Is,"selectionStart"in a&&uc(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Ei&&_i(Ei,a)||(Ei=a,a=Aa(dc,"onSelect"),0<a.length&&(n=new vi("onSelect","select",null,n,s),t.push({event:n,listeners:a}),n.target=Is)))}function $a(t,n){var s={};return s[t.toLowerCase()]=n.toLowerCase(),s["Webkit"+t]="webkit"+n,s["Moz"+t]="moz"+n,s}var As={animationend:$a("Animation","AnimationEnd"),animationiteration:$a("Animation","AnimationIteration"),animationstart:$a("Animation","AnimationStart"),transitionend:$a("Transition","TransitionEnd")},fc={},cp={};g&&(cp=document.createElement("div").style,"AnimationEvent"in window||(delete As.animationend.animation,delete As.animationiteration.animation,delete As.animationstart.animation),"TransitionEvent"in window||delete As.transitionend.transition);function Ra(t){if(fc[t])return fc[t];if(!As[t])return t;var n=As[t],s;for(s in n)if(n.hasOwnProperty(s)&&s in cp)return fc[t]=n[s];return t}var up=Ra("animationend"),dp=Ra("animationiteration"),pp=Ra("animationstart"),fp=Ra("transitionend"),hp=new Map,mp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function _o(t,n){hp.set(t,n),p(n,[t])}for(var hc=0;hc<mp.length;hc++){var mc=mp[hc],Hg=mc.toLowerCase(),Ug=mc[0].toUpperCase()+mc.slice(1);_o(Hg,"on"+Ug)}_o(up,"onAnimationEnd"),_o(dp,"onAnimationIteration"),_o(pp,"onAnimationStart"),_o("dblclick","onDoubleClick"),_o("focusin","onFocus"),_o("focusout","onBlur"),_o(fp,"onTransitionEnd"),m("onMouseEnter",["mouseout","mouseover"]),m("onMouseLeave",["mouseout","mouseover"]),m("onPointerEnter",["pointerout","pointerover"]),m("onPointerLeave",["pointerout","pointerover"]),p("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),p("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),p("onBeforeInput",["compositionend","keypress","textInput","paste"]),p("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ci="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Wg=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ci));function gp(t,n,s){var a=t.type||"unknown-event";t.currentTarget=s,dr(a,n,void 0,t),t.currentTarget=null}function xp(t,n){n=(n&4)!==0;for(var s=0;s<t.length;s++){var a=t[s],c=a.event;a=a.listeners;e:{var u=void 0;if(n)for(var f=a.length-1;0<=f;f--){var b=a[f],j=b.instance,z=b.currentTarget;if(b=b.listener,j!==u&&c.isPropagationStopped())break e;gp(c,b,z),u=j}else for(f=0;f<a.length;f++){if(b=a[f],j=b.instance,z=b.currentTarget,b=b.listener,j!==u&&c.isPropagationStopped())break e;gp(c,b,z),u=j}}}if(Mt)throw t=an,Mt=!1,an=null,t}function ft(t,n){var s=n[jc];s===void 0&&(s=n[jc]=new Set);var a=t+"__bubble";s.has(a)||(yp(n,t,2,!1),s.add(a))}function gc(t,n,s){var a=0;n&&(a|=4),yp(s,t,a,n)}var Ia="_reactListening"+Math.random().toString(36).slice(2);function $i(t){if(!t[Ia]){t[Ia]=!0,l.forEach(function(s){s!=="selectionchange"&&(Wg.has(s)||gc(s,!1,t),gc(s,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Ia]||(n[Ia]=!0,gc("selectionchange",!1,n))}}function yp(t,n,s,a){switch(Sa(n)){case 1:var c=ws;break;case 4:c=vo;break;default:c=Yn}s=c.bind(null,n,s,t),c=void 0,!pt||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),a?c!==void 0?t.addEventListener(n,s,{capture:!0,passive:c}):t.addEventListener(n,s,!0):c!==void 0?t.addEventListener(n,s,{passive:c}):t.addEventListener(n,s,!1)}function xc(t,n,s,a,c){var u=a;if((n&1)===0&&(n&2)===0&&a!==null)e:for(;;){if(a===null)return;var f=a.tag;if(f===3||f===4){var b=a.stateNode.containerInfo;if(b===c||b.nodeType===8&&b.parentNode===c)break;if(f===4)for(f=a.return;f!==null;){var j=f.tag;if((j===3||j===4)&&(j=f.stateNode.containerInfo,j===c||j.nodeType===8&&j.parentNode===c))return;f=f.return}for(;b!==null;){if(f=Jo(b),f===null)return;if(j=f.tag,j===5||j===6){a=u=f;continue e}b=b.parentNode}}a=a.return}Tr(function(){var z=u,te=Xe(s),ne=[];e:{var ee=hp.get(t);if(ee!==void 0){var we=vi,_e=t;switch(t){case"keypress":if(js(s)===0)break e;case"keydown":case"keyup":we=Cs;break;case"focusin":_e="focus",we=_s;break;case"focusout":_e="blur",we=_s;break;case"beforeblur":case"afterblur":we=_s;break;case"click":if(s.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":we=wi;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":we=_a;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":we=jg;break;case up:case dp:case pp:we=P;break;case fp:we=Ng;break;case"scroll":we=ka;break;case"wheel":we=Eg;break;case"copy":case"cut":case"paste":we=M;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":we=xr}var Ce=(n&4)!==0,It=!Ce&&t==="scroll",$=Ce?ee!==null?ee+"Capture":null:ee;Ce=[];for(var N=z,T;N!==null;){T=N;var le=T.stateNode;if(T.tag===5&&le!==null&&(T=le,$!==null&&(le=Un(N,$),le!=null&&Ce.push(Ri(N,le,T)))),It)break;N=N.return}0<Ce.length&&(ee=new we(ee,_e,null,s,te),ne.push({event:ee,listeners:Ce}))}}if((n&7)===0){e:{if(ee=t==="mouseover"||t==="pointerover",we=t==="mouseout"||t==="pointerout",ee&&s!==Ir&&(_e=s.relatedTarget||s.fromElement)&&(Jo(_e)||_e[to]))break e;if((we||ee)&&(ee=te.window===te?te:(ee=te.ownerDocument)?ee.defaultView||ee.parentWindow:window,we?(_e=s.relatedTarget||s.toElement,we=z,_e=_e?Jo(_e):null,_e!==null&&(It=J(_e),_e!==It||_e.tag!==5&&_e.tag!==6)&&(_e=null)):(we=null,_e=z),we!==_e)){if(Ce=wi,le="onMouseLeave",$="onMouseEnter",N="mouse",(t==="pointerout"||t==="pointerover")&&(Ce=xr,le="onPointerLeave",$="onPointerEnter",N="pointer"),It=we==null?ee:Ms(we),T=_e==null?ee:Ms(_e),ee=new Ce(le,N+"leave",we,s,te),ee.target=It,ee.relatedTarget=T,le=null,Jo(te)===z&&(Ce=new Ce($,N+"enter",_e,s,te),Ce.target=T,Ce.relatedTarget=It,le=Ce),It=le,we&&_e)t:{for(Ce=we,$=_e,N=0,T=Ce;T;T=Ts(T))N++;for(T=0,le=$;le;le=Ts(le))T++;for(;0<N-T;)Ce=Ts(Ce),N--;for(;0<T-N;)$=Ts($),T--;for(;N--;){if(Ce===$||$!==null&&Ce===$.alternate)break t;Ce=Ts(Ce),$=Ts($)}Ce=null}else Ce=null;we!==null&&bp(ne,ee,we,Ce,!1),_e!==null&&It!==null&&bp(ne,It,_e,Ce,!0)}}e:{if(ee=z?Ms(z):window,we=ee.nodeName&&ee.nodeName.toLowerCase(),we==="select"||we==="input"&&ee.type==="file")var $e=Pg;else if(Jd(ee))if(ep)$e=Og;else{$e=zg;var Le=Mg}else(we=ee.nodeName)&&we.toLowerCase()==="input"&&(ee.type==="checkbox"||ee.type==="radio")&&($e=Lg);if($e&&($e=$e(t,z))){Zd(ne,$e,s,te);break e}Le&&Le(t,ee,z),t==="focusout"&&(Le=ee._wrapperState)&&Le.controlled&&ee.type==="number"&&Ht(ee,"number",ee.value)}switch(Le=z?Ms(z):window,t){case"focusin":(Jd(Le)||Le.contentEditable==="true")&&(Is=Le,dc=z,Ei=null);break;case"focusout":Ei=dc=Is=null;break;case"mousedown":pc=!0;break;case"contextmenu":case"mouseup":case"dragend":pc=!1,lp(ne,s,te);break;case"selectionchange":if(Bg)break;case"keydown":case"keyup":lp(ne,s,te)}var Oe;if(ac)e:{switch(t){case"compositionstart":var De="onCompositionStart";break e;case"compositionend":De="onCompositionEnd";break e;case"compositionupdate":De="onCompositionUpdate";break e}De=void 0}else Rs?Qd(t,s)&&(De="onCompositionEnd"):t==="keydown"&&s.keyCode===229&&(De="onCompositionStart");De&&(qd&&s.locale!=="ko"&&(Rs||De!=="onCompositionStart"?De==="onCompositionEnd"&&Rs&&(Oe=bi()):(Lr=te,Ss="value"in Lr?Lr.value:Lr.textContent,Rs=!0)),Le=Aa(z,De),0<Le.length&&(De=new ye(De,t,null,s,te),ne.push({event:De,listeners:Le}),Oe?De.data=Oe:(Oe=Xd(s),Oe!==null&&(De.data=Oe)))),(Oe=$g?Rg(t,s):Ig(t,s))&&(z=Aa(z,"onBeforeInput"),0<z.length&&(te=new ye("onBeforeInput","beforeinput",null,s,te),ne.push({event:te,listeners:z}),te.data=Oe))}xp(ne,n)})}function Ri(t,n,s){return{instance:t,listener:n,currentTarget:s}}function Aa(t,n){for(var s=n+"Capture",a=[];t!==null;){var c=t,u=c.stateNode;c.tag===5&&u!==null&&(c=u,u=Un(t,s),u!=null&&a.unshift(Ri(t,u,c)),u=Un(t,n),u!=null&&a.push(Ri(t,u,c))),t=t.return}return a}function Ts(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function bp(t,n,s,a,c){for(var u=n._reactName,f=[];s!==null&&s!==a;){var b=s,j=b.alternate,z=b.stateNode;if(j!==null&&j===a)break;b.tag===5&&z!==null&&(b=z,c?(j=Un(s,u),j!=null&&f.unshift(Ri(s,j,b))):c||(j=Un(s,u),j!=null&&f.push(Ri(s,j,b)))),s=s.return}f.length!==0&&t.push({event:n,listeners:f})}var Vg=/\r\n?/g,Gg=/\u0000|\uFFFD/g;function vp(t){return(typeof t=="string"?t:""+t).replace(Vg,`
`).replace(Gg,"")}function Ta(t,n,s){if(n=vp(n),vp(t)!==n&&s)throw Error(i(425))}function Pa(){}var yc=null,bc=null;function vc(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var wc=typeof setTimeout=="function"?setTimeout:void 0,qg=typeof clearTimeout=="function"?clearTimeout:void 0,wp=typeof Promise=="function"?Promise:void 0,Kg=typeof queueMicrotask=="function"?queueMicrotask:typeof wp<"u"?function(t){return wp.resolve(null).then(t).catch(Yg)}:wc;function Yg(t){setTimeout(function(){throw t})}function Sc(t,n){var s=n,a=0;do{var c=s.nextSibling;if(t.removeChild(s),c&&c.nodeType===8)if(s=c.data,s==="/$"){if(a===0){t.removeChild(c),zr(n);return}a--}else s!=="$"&&s!=="$?"&&s!=="$!"||a++;s=c}while(s);zr(n)}function Eo(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return t}function Sp(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var s=t.data;if(s==="$"||s==="$!"||s==="$?"){if(n===0)return t;n--}else s==="/$"&&n++}t=t.previousSibling}return null}var Ps=Math.random().toString(36).slice(2),Fr="__reactFiber$"+Ps,Ii="__reactProps$"+Ps,to="__reactContainer$"+Ps,jc="__reactEvents$"+Ps,Qg="__reactListeners$"+Ps,Xg="__reactHandles$"+Ps;function Jo(t){var n=t[Fr];if(n)return n;for(var s=t.parentNode;s;){if(n=s[to]||s[Fr]){if(s=n.alternate,n.child!==null||s!==null&&s.child!==null)for(t=Sp(t);t!==null;){if(s=t[Fr])return s;t=Sp(t)}return n}t=s,s=t.parentNode}return null}function Ai(t){return t=t[Fr]||t[to],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Ms(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(i(33))}function Ma(t){return t[Ii]||null}var kc=[],zs=-1;function Co(t){return{current:t}}function ht(t){0>zs||(t.current=kc[zs],kc[zs]=null,zs--)}function dt(t,n){zs++,kc[zs]=t.current,t.current=n}var $o={},pn=Co($o),Rn=Co(!1),Zo=$o;function Ls(t,n){var s=t.type.contextTypes;if(!s)return $o;var a=t.stateNode;if(a&&a.__reactInternalMemoizedUnmaskedChildContext===n)return a.__reactInternalMemoizedMaskedChildContext;var c={},u;for(u in s)c[u]=n[u];return a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=n,t.__reactInternalMemoizedMaskedChildContext=c),c}function In(t){return t=t.childContextTypes,t!=null}function za(){ht(Rn),ht(pn)}function jp(t,n,s){if(pn.current!==$o)throw Error(i(168));dt(pn,n),dt(Rn,s)}function kp(t,n,s){var a=t.stateNode;if(n=n.childContextTypes,typeof a.getChildContext!="function")return s;a=a.getChildContext();for(var c in a)if(!(c in n))throw Error(i(108,G(t)||"Unknown",c));return X({},s,a)}function La(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||$o,Zo=pn.current,dt(pn,t),dt(Rn,Rn.current),!0}function Np(t,n,s){var a=t.stateNode;if(!a)throw Error(i(169));s?(t=kp(t,n,Zo),a.__reactInternalMemoizedMergedChildContext=t,ht(Rn),ht(pn),dt(pn,t)):ht(Rn),dt(Rn,s)}var no=null,Oa=!1,Nc=!1;function _p(t){no===null?no=[t]:no.push(t)}function Jg(t){Oa=!0,_p(t)}function Ro(){if(!Nc&&no!==null){Nc=!0;var t=0,n=Ge;try{var s=no;for(Ge=1;t<s.length;t++){var a=s[t];do a=a(!0);while(a!==null)}no=null,Oa=!1}catch(c){throw no!==null&&(no=no.slice(t+1)),ln(Kr,Ro),c}finally{Ge=n,Nc=!1}}return null}var Os=[],Fs=0,Fa=null,Da=0,Xn=[],Jn=0,es=null,ro=1,oo="";function ts(t,n){Os[Fs++]=Da,Os[Fs++]=Fa,Fa=t,Da=n}function Ep(t,n,s){Xn[Jn++]=ro,Xn[Jn++]=oo,Xn[Jn++]=es,es=t;var a=ro;t=oo;var c=32-xn(a)-1;a&=~(1<<c),s+=1;var u=32-xn(n)+c;if(30<u){var f=c-c%5;u=(a&(1<<f)-1).toString(32),a>>=f,c-=f,ro=1<<32-xn(n)+c|s<<c|a,oo=u+t}else ro=1<<u|s<<c|a,oo=t}function _c(t){t.return!==null&&(ts(t,1),Ep(t,1,0))}function Ec(t){for(;t===Fa;)Fa=Os[--Fs],Os[Fs]=null,Da=Os[--Fs],Os[Fs]=null;for(;t===es;)es=Xn[--Jn],Xn[Jn]=null,oo=Xn[--Jn],Xn[Jn]=null,ro=Xn[--Jn],Xn[Jn]=null}var Fn=null,Dn=null,xt=!1,br=null;function Cp(t,n){var s=nr(5,null,null,0);s.elementType="DELETED",s.stateNode=n,s.return=t,n=t.deletions,n===null?(t.deletions=[s],t.flags|=16):n.push(s)}function $p(t,n){switch(t.tag){case 5:var s=t.type;return n=n.nodeType!==1||s.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(t.stateNode=n,Fn=t,Dn=Eo(n.firstChild),!0):!1;case 6:return n=t.pendingProps===""||n.nodeType!==3?null:n,n!==null?(t.stateNode=n,Fn=t,Dn=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(s=es!==null?{id:ro,overflow:oo}:null,t.memoizedState={dehydrated:n,treeContext:s,retryLane:1073741824},s=nr(18,null,null,0),s.stateNode=n,s.return=t,t.child=s,Fn=t,Dn=null,!0):!1;default:return!1}}function Cc(t){return(t.mode&1)!==0&&(t.flags&128)===0}function $c(t){if(xt){var n=Dn;if(n){var s=n;if(!$p(t,n)){if(Cc(t))throw Error(i(418));n=Eo(s.nextSibling);var a=Fn;n&&$p(t,n)?Cp(a,s):(t.flags=t.flags&-4097|2,xt=!1,Fn=t)}}else{if(Cc(t))throw Error(i(418));t.flags=t.flags&-4097|2,xt=!1,Fn=t}}}function Rp(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Fn=t}function Ba(t){if(t!==Fn)return!1;if(!xt)return Rp(t),xt=!0,!1;var n;if((n=t.tag!==3)&&!(n=t.tag!==5)&&(n=t.type,n=n!=="head"&&n!=="body"&&!vc(t.type,t.memoizedProps)),n&&(n=Dn)){if(Cc(t))throw Ip(),Error(i(418));for(;n;)Cp(t,n),n=Eo(n.nextSibling)}if(Rp(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(i(317));e:{for(t=t.nextSibling,n=0;t;){if(t.nodeType===8){var s=t.data;if(s==="/$"){if(n===0){Dn=Eo(t.nextSibling);break e}n--}else s!=="$"&&s!=="$!"&&s!=="$?"||n++}t=t.nextSibling}Dn=null}}else Dn=Fn?Eo(t.stateNode.nextSibling):null;return!0}function Ip(){for(var t=Dn;t;)t=Eo(t.nextSibling)}function Ds(){Dn=Fn=null,xt=!1}function Rc(t){br===null?br=[t]:br.push(t)}var Zg=ue.ReactCurrentBatchConfig;function Ti(t,n,s){if(t=s.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(s._owner){if(s=s._owner,s){if(s.tag!==1)throw Error(i(309));var a=s.stateNode}if(!a)throw Error(i(147,t));var c=a,u=""+t;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===u?n.ref:(n=function(f){var b=c.refs;f===null?delete b[u]:b[u]=f},n._stringRef=u,n)}if(typeof t!="string")throw Error(i(284));if(!s._owner)throw Error(i(290,t))}return t}function Ha(t,n){throw t=Object.prototype.toString.call(n),Error(i(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t))}function Ap(t){var n=t._init;return n(t._payload)}function Tp(t){function n($,N){if(t){var T=$.deletions;T===null?($.deletions=[N],$.flags|=16):T.push(N)}}function s($,N){if(!t)return null;for(;N!==null;)n($,N),N=N.sibling;return null}function a($,N){for($=new Map;N!==null;)N.key!==null?$.set(N.key,N):$.set(N.index,N),N=N.sibling;return $}function c($,N){return $=Oo($,N),$.index=0,$.sibling=null,$}function u($,N,T){return $.index=T,t?(T=$.alternate,T!==null?(T=T.index,T<N?($.flags|=2,N):T):($.flags|=2,N)):($.flags|=1048576,N)}function f($){return t&&$.alternate===null&&($.flags|=2),$}function b($,N,T,le){return N===null||N.tag!==6?(N=wu(T,$.mode,le),N.return=$,N):(N=c(N,T),N.return=$,N)}function j($,N,T,le){var $e=T.type;return $e===ie?te($,N,T.props.children,le,T.key):N!==null&&(N.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===Re&&Ap($e)===N.type)?(le=c(N,T.props),le.ref=Ti($,N,T),le.return=$,le):(le=pl(T.type,T.key,T.props,null,$.mode,le),le.ref=Ti($,N,T),le.return=$,le)}function z($,N,T,le){return N===null||N.tag!==4||N.stateNode.containerInfo!==T.containerInfo||N.stateNode.implementation!==T.implementation?(N=Su(T,$.mode,le),N.return=$,N):(N=c(N,T.children||[]),N.return=$,N)}function te($,N,T,le,$e){return N===null||N.tag!==7?(N=cs(T,$.mode,le,$e),N.return=$,N):(N=c(N,T),N.return=$,N)}function ne($,N,T){if(typeof N=="string"&&N!==""||typeof N=="number")return N=wu(""+N,$.mode,T),N.return=$,N;if(typeof N=="object"&&N!==null){switch(N.$$typeof){case Y:return T=pl(N.type,N.key,N.props,null,$.mode,T),T.ref=Ti($,null,N),T.return=$,T;case fe:return N=Su(N,$.mode,T),N.return=$,N;case Re:var le=N._init;return ne($,le(N._payload),T)}if(Qt(N)||W(N))return N=cs(N,$.mode,T,null),N.return=$,N;Ha($,N)}return null}function ee($,N,T,le){var $e=N!==null?N.key:null;if(typeof T=="string"&&T!==""||typeof T=="number")return $e!==null?null:b($,N,""+T,le);if(typeof T=="object"&&T!==null){switch(T.$$typeof){case Y:return T.key===$e?j($,N,T,le):null;case fe:return T.key===$e?z($,N,T,le):null;case Re:return $e=T._init,ee($,N,$e(T._payload),le)}if(Qt(T)||W(T))return $e!==null?null:te($,N,T,le,null);Ha($,T)}return null}function we($,N,T,le,$e){if(typeof le=="string"&&le!==""||typeof le=="number")return $=$.get(T)||null,b(N,$,""+le,$e);if(typeof le=="object"&&le!==null){switch(le.$$typeof){case Y:return $=$.get(le.key===null?T:le.key)||null,j(N,$,le,$e);case fe:return $=$.get(le.key===null?T:le.key)||null,z(N,$,le,$e);case Re:var Le=le._init;return we($,N,T,Le(le._payload),$e)}if(Qt(le)||W(le))return $=$.get(T)||null,te(N,$,le,$e,null);Ha(N,le)}return null}function _e($,N,T,le){for(var $e=null,Le=null,Oe=N,De=N=0,tn=null;Oe!==null&&De<T.length;De++){Oe.index>De?(tn=Oe,Oe=null):tn=Oe.sibling;var rt=ee($,Oe,T[De],le);if(rt===null){Oe===null&&(Oe=tn);break}t&&Oe&&rt.alternate===null&&n($,Oe),N=u(rt,N,De),Le===null?$e=rt:Le.sibling=rt,Le=rt,Oe=tn}if(De===T.length)return s($,Oe),xt&&ts($,De),$e;if(Oe===null){for(;De<T.length;De++)Oe=ne($,T[De],le),Oe!==null&&(N=u(Oe,N,De),Le===null?$e=Oe:Le.sibling=Oe,Le=Oe);return xt&&ts($,De),$e}for(Oe=a($,Oe);De<T.length;De++)tn=we(Oe,$,De,T[De],le),tn!==null&&(t&&tn.alternate!==null&&Oe.delete(tn.key===null?De:tn.key),N=u(tn,N,De),Le===null?$e=tn:Le.sibling=tn,Le=tn);return t&&Oe.forEach(function(Fo){return n($,Fo)}),xt&&ts($,De),$e}function Ce($,N,T,le){var $e=W(T);if(typeof $e!="function")throw Error(i(150));if(T=$e.call(T),T==null)throw Error(i(151));for(var Le=$e=null,Oe=N,De=N=0,tn=null,rt=T.next();Oe!==null&&!rt.done;De++,rt=T.next()){Oe.index>De?(tn=Oe,Oe=null):tn=Oe.sibling;var Fo=ee($,Oe,rt.value,le);if(Fo===null){Oe===null&&(Oe=tn);break}t&&Oe&&Fo.alternate===null&&n($,Oe),N=u(Fo,N,De),Le===null?$e=Fo:Le.sibling=Fo,Le=Fo,Oe=tn}if(rt.done)return s($,Oe),xt&&ts($,De),$e;if(Oe===null){for(;!rt.done;De++,rt=T.next())rt=ne($,rt.value,le),rt!==null&&(N=u(rt,N,De),Le===null?$e=rt:Le.sibling=rt,Le=rt);return xt&&ts($,De),$e}for(Oe=a($,Oe);!rt.done;De++,rt=T.next())rt=we(Oe,$,De,rt.value,le),rt!==null&&(t&&rt.alternate!==null&&Oe.delete(rt.key===null?De:rt.key),N=u(rt,N,De),Le===null?$e=rt:Le.sibling=rt,Le=rt);return t&&Oe.forEach(function(Ax){return n($,Ax)}),xt&&ts($,De),$e}function It($,N,T,le){if(typeof T=="object"&&T!==null&&T.type===ie&&T.key===null&&(T=T.props.children),typeof T=="object"&&T!==null){switch(T.$$typeof){case Y:e:{for(var $e=T.key,Le=N;Le!==null;){if(Le.key===$e){if($e=T.type,$e===ie){if(Le.tag===7){s($,Le.sibling),N=c(Le,T.props.children),N.return=$,$=N;break e}}else if(Le.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===Re&&Ap($e)===Le.type){s($,Le.sibling),N=c(Le,T.props),N.ref=Ti($,Le,T),N.return=$,$=N;break e}s($,Le);break}else n($,Le);Le=Le.sibling}T.type===ie?(N=cs(T.props.children,$.mode,le,T.key),N.return=$,$=N):(le=pl(T.type,T.key,T.props,null,$.mode,le),le.ref=Ti($,N,T),le.return=$,$=le)}return f($);case fe:e:{for(Le=T.key;N!==null;){if(N.key===Le)if(N.tag===4&&N.stateNode.containerInfo===T.containerInfo&&N.stateNode.implementation===T.implementation){s($,N.sibling),N=c(N,T.children||[]),N.return=$,$=N;break e}else{s($,N);break}else n($,N);N=N.sibling}N=Su(T,$.mode,le),N.return=$,$=N}return f($);case Re:return Le=T._init,It($,N,Le(T._payload),le)}if(Qt(T))return _e($,N,T,le);if(W(T))return Ce($,N,T,le);Ha($,T)}return typeof T=="string"&&T!==""||typeof T=="number"?(T=""+T,N!==null&&N.tag===6?(s($,N.sibling),N=c(N,T),N.return=$,$=N):(s($,N),N=wu(T,$.mode,le),N.return=$,$=N),f($)):s($,N)}return It}var Bs=Tp(!0),Pp=Tp(!1),Ua=Co(null),Wa=null,Hs=null,Ic=null;function Ac(){Ic=Hs=Wa=null}function Tc(t){var n=Ua.current;ht(Ua),t._currentValue=n}function Pc(t,n,s){for(;t!==null;){var a=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),t===s)break;t=t.return}}function Us(t,n){Wa=t,Ic=Hs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&n)!==0&&(An=!0),t.firstContext=null)}function Zn(t){var n=t._currentValue;if(Ic!==t)if(t={context:t,memoizedValue:n,next:null},Hs===null){if(Wa===null)throw Error(i(308));Hs=t,Wa.dependencies={lanes:0,firstContext:t}}else Hs=Hs.next=t;return n}var ns=null;function Mc(t){ns===null?ns=[t]:ns.push(t)}function Mp(t,n,s,a){var c=n.interleaved;return c===null?(s.next=s,Mc(n)):(s.next=c.next,c.next=s),n.interleaved=s,so(t,a)}function so(t,n){t.lanes|=n;var s=t.alternate;for(s!==null&&(s.lanes|=n),s=t,t=t.return;t!==null;)t.childLanes|=n,s=t.alternate,s!==null&&(s.childLanes|=n),s=t,t=t.return;return s.tag===3?s.stateNode:null}var Io=!1;function zc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function zp(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function io(t,n){return{eventTime:t,lane:n,tag:0,payload:null,callback:null,next:null}}function Ao(t,n,s){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(tt&2)!==0){var c=a.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),a.pending=n,so(t,s)}return c=a.interleaved,c===null?(n.next=n,Mc(a)):(n.next=c.next,c.next=n),a.interleaved=n,so(t,s)}function Va(t,n,s){if(n=n.updateQueue,n!==null&&(n=n.shared,(s&4194240)!==0)){var a=n.lanes;a&=t.pendingLanes,s|=a,n.lanes=s,Jr(t,s)}}function Lp(t,n){var s=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,s===a)){var c=null,u=null;if(s=s.firstBaseUpdate,s!==null){do{var f={eventTime:s.eventTime,lane:s.lane,tag:s.tag,payload:s.payload,callback:s.callback,next:null};u===null?c=u=f:u=u.next=f,s=s.next}while(s!==null);u===null?c=u=n:u=u.next=n}else c=u=n;s={baseState:a.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:a.shared,effects:a.effects},t.updateQueue=s;return}t=s.lastBaseUpdate,t===null?s.firstBaseUpdate=n:t.next=n,s.lastBaseUpdate=n}function Ga(t,n,s,a){var c=t.updateQueue;Io=!1;var u=c.firstBaseUpdate,f=c.lastBaseUpdate,b=c.shared.pending;if(b!==null){c.shared.pending=null;var j=b,z=j.next;j.next=null,f===null?u=z:f.next=z,f=j;var te=t.alternate;te!==null&&(te=te.updateQueue,b=te.lastBaseUpdate,b!==f&&(b===null?te.firstBaseUpdate=z:b.next=z,te.lastBaseUpdate=j))}if(u!==null){var ne=c.baseState;f=0,te=z=j=null,b=u;do{var ee=b.lane,we=b.eventTime;if((a&ee)===ee){te!==null&&(te=te.next={eventTime:we,lane:0,tag:b.tag,payload:b.payload,callback:b.callback,next:null});e:{var _e=t,Ce=b;switch(ee=n,we=s,Ce.tag){case 1:if(_e=Ce.payload,typeof _e=="function"){ne=_e.call(we,ne,ee);break e}ne=_e;break e;case 3:_e.flags=_e.flags&-65537|128;case 0:if(_e=Ce.payload,ee=typeof _e=="function"?_e.call(we,ne,ee):_e,ee==null)break e;ne=X({},ne,ee);break e;case 2:Io=!0}}b.callback!==null&&b.lane!==0&&(t.flags|=64,ee=c.effects,ee===null?c.effects=[b]:ee.push(b))}else we={eventTime:we,lane:ee,tag:b.tag,payload:b.payload,callback:b.callback,next:null},te===null?(z=te=we,j=ne):te=te.next=we,f|=ee;if(b=b.next,b===null){if(b=c.shared.pending,b===null)break;ee=b,b=ee.next,ee.next=null,c.lastBaseUpdate=ee,c.shared.pending=null}}while(!0);if(te===null&&(j=ne),c.baseState=j,c.firstBaseUpdate=z,c.lastBaseUpdate=te,n=c.shared.interleaved,n!==null){c=n;do f|=c.lane,c=c.next;while(c!==n)}else u===null&&(c.shared.lanes=0);ss|=f,t.lanes=f,t.memoizedState=ne}}function Op(t,n,s){if(t=n.effects,n.effects=null,t!==null)for(n=0;n<t.length;n++){var a=t[n],c=a.callback;if(c!==null){if(a.callback=null,a=s,typeof c!="function")throw Error(i(191,c));c.call(a)}}}var Pi={},Dr=Co(Pi),Mi=Co(Pi),zi=Co(Pi);function rs(t){if(t===Pi)throw Error(i(174));return t}function Lc(t,n){switch(dt(zi,n),dt(Mi,t),dt(Dr,Pi),t=n.nodeType,t){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:Tt(null,"");break;default:t=t===8?n.parentNode:n,n=t.namespaceURI||null,t=t.tagName,n=Tt(n,t)}ht(Dr),dt(Dr,n)}function Ws(){ht(Dr),ht(Mi),ht(zi)}function Fp(t){rs(zi.current);var n=rs(Dr.current),s=Tt(n,t.type);n!==s&&(dt(Mi,t),dt(Dr,s))}function Oc(t){Mi.current===t&&(ht(Dr),ht(Mi))}var St=Co(0);function qa(t){for(var n=t;n!==null;){if(n.tag===13){var s=n.memoizedState;if(s!==null&&(s=s.dehydrated,s===null||s.data==="$?"||s.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Fc=[];function Dc(){for(var t=0;t<Fc.length;t++)Fc[t]._workInProgressVersionPrimary=null;Fc.length=0}var Ka=ue.ReactCurrentDispatcher,Bc=ue.ReactCurrentBatchConfig,os=0,jt=null,Vt=null,Zt=null,Ya=!1,Li=!1,Oi=0,ex=0;function fn(){throw Error(i(321))}function Hc(t,n){if(n===null)return!1;for(var s=0;s<n.length&&s<t.length;s++)if(!yr(t[s],n[s]))return!1;return!0}function Uc(t,n,s,a,c,u){if(os=u,jt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Ka.current=t===null||t.memoizedState===null?ox:sx,t=s(a,c),Li){u=0;do{if(Li=!1,Oi=0,25<=u)throw Error(i(301));u+=1,Zt=Vt=null,n.updateQueue=null,Ka.current=ix,t=s(a,c)}while(Li)}if(Ka.current=Ja,n=Vt!==null&&Vt.next!==null,os=0,Zt=Vt=jt=null,Ya=!1,n)throw Error(i(300));return t}function Wc(){var t=Oi!==0;return Oi=0,t}function Br(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Zt===null?jt.memoizedState=Zt=t:Zt=Zt.next=t,Zt}function er(){if(Vt===null){var t=jt.alternate;t=t!==null?t.memoizedState:null}else t=Vt.next;var n=Zt===null?jt.memoizedState:Zt.next;if(n!==null)Zt=n,Vt=t;else{if(t===null)throw Error(i(310));Vt=t,t={memoizedState:Vt.memoizedState,baseState:Vt.baseState,baseQueue:Vt.baseQueue,queue:Vt.queue,next:null},Zt===null?jt.memoizedState=Zt=t:Zt=Zt.next=t}return Zt}function Fi(t,n){return typeof n=="function"?n(t):n}function Vc(t){var n=er(),s=n.queue;if(s===null)throw Error(i(311));s.lastRenderedReducer=t;var a=Vt,c=a.baseQueue,u=s.pending;if(u!==null){if(c!==null){var f=c.next;c.next=u.next,u.next=f}a.baseQueue=c=u,s.pending=null}if(c!==null){u=c.next,a=a.baseState;var b=f=null,j=null,z=u;do{var te=z.lane;if((os&te)===te)j!==null&&(j=j.next={lane:0,action:z.action,hasEagerState:z.hasEagerState,eagerState:z.eagerState,next:null}),a=z.hasEagerState?z.eagerState:t(a,z.action);else{var ne={lane:te,action:z.action,hasEagerState:z.hasEagerState,eagerState:z.eagerState,next:null};j===null?(b=j=ne,f=a):j=j.next=ne,jt.lanes|=te,ss|=te}z=z.next}while(z!==null&&z!==u);j===null?f=a:j.next=b,yr(a,n.memoizedState)||(An=!0),n.memoizedState=a,n.baseState=f,n.baseQueue=j,s.lastRenderedState=a}if(t=s.interleaved,t!==null){c=t;do u=c.lane,jt.lanes|=u,ss|=u,c=c.next;while(c!==t)}else c===null&&(s.lanes=0);return[n.memoizedState,s.dispatch]}function Gc(t){var n=er(),s=n.queue;if(s===null)throw Error(i(311));s.lastRenderedReducer=t;var a=s.dispatch,c=s.pending,u=n.memoizedState;if(c!==null){s.pending=null;var f=c=c.next;do u=t(u,f.action),f=f.next;while(f!==c);yr(u,n.memoizedState)||(An=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),s.lastRenderedState=u}return[u,a]}function Dp(){}function Bp(t,n){var s=jt,a=er(),c=n(),u=!yr(a.memoizedState,c);if(u&&(a.memoizedState=c,An=!0),a=a.queue,qc(Wp.bind(null,s,a,t),[t]),a.getSnapshot!==n||u||Zt!==null&&Zt.memoizedState.tag&1){if(s.flags|=2048,Di(9,Up.bind(null,s,a,c,n),void 0,null),en===null)throw Error(i(349));(os&30)!==0||Hp(s,n,c)}return c}function Hp(t,n,s){t.flags|=16384,t={getSnapshot:n,value:s},n=jt.updateQueue,n===null?(n={lastEffect:null,stores:null},jt.updateQueue=n,n.stores=[t]):(s=n.stores,s===null?n.stores=[t]:s.push(t))}function Up(t,n,s,a){n.value=s,n.getSnapshot=a,Vp(n)&&Gp(t)}function Wp(t,n,s){return s(function(){Vp(n)&&Gp(t)})}function Vp(t){var n=t.getSnapshot;t=t.value;try{var s=n();return!yr(t,s)}catch{return!0}}function Gp(t){var n=so(t,1);n!==null&&jr(n,t,1,-1)}function qp(t){var n=Br();return typeof t=="function"&&(t=t()),n.memoizedState=n.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Fi,lastRenderedState:t},n.queue=t,t=t.dispatch=rx.bind(null,jt,t),[n.memoizedState,t]}function Di(t,n,s,a){return t={tag:t,create:n,destroy:s,deps:a,next:null},n=jt.updateQueue,n===null?(n={lastEffect:null,stores:null},jt.updateQueue=n,n.lastEffect=t.next=t):(s=n.lastEffect,s===null?n.lastEffect=t.next=t:(a=s.next,s.next=t,t.next=a,n.lastEffect=t)),t}function Kp(){return er().memoizedState}function Qa(t,n,s,a){var c=Br();jt.flags|=t,c.memoizedState=Di(1|n,s,void 0,a===void 0?null:a)}function Xa(t,n,s,a){var c=er();a=a===void 0?null:a;var u=void 0;if(Vt!==null){var f=Vt.memoizedState;if(u=f.destroy,a!==null&&Hc(a,f.deps)){c.memoizedState=Di(n,s,u,a);return}}jt.flags|=t,c.memoizedState=Di(1|n,s,u,a)}function Yp(t,n){return Qa(8390656,8,t,n)}function qc(t,n){return Xa(2048,8,t,n)}function Qp(t,n){return Xa(4,2,t,n)}function Xp(t,n){return Xa(4,4,t,n)}function Jp(t,n){if(typeof n=="function")return t=t(),n(t),function(){n(null)};if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Zp(t,n,s){return s=s!=null?s.concat([t]):null,Xa(4,4,Jp.bind(null,n,t),s)}function Kc(){}function ef(t,n){var s=er();n=n===void 0?null:n;var a=s.memoizedState;return a!==null&&n!==null&&Hc(n,a[1])?a[0]:(s.memoizedState=[t,n],t)}function tf(t,n){var s=er();n=n===void 0?null:n;var a=s.memoizedState;return a!==null&&n!==null&&Hc(n,a[1])?a[0]:(t=t(),s.memoizedState=[t,n],t)}function nf(t,n,s){return(os&21)===0?(t.baseState&&(t.baseState=!1,An=!0),t.memoizedState=s):(yr(s,n)||(s=Xr(),jt.lanes|=s,ss|=s,t.baseState=!0),n)}function tx(t,n){var s=Ge;Ge=s!==0&&4>s?s:4,t(!0);var a=Bc.transition;Bc.transition={};try{t(!1),n()}finally{Ge=s,Bc.transition=a}}function rf(){return er().memoizedState}function nx(t,n,s){var a=zo(t);if(s={lane:a,action:s,hasEagerState:!1,eagerState:null,next:null},of(t))sf(n,s);else if(s=Mp(t,n,s,a),s!==null){var c=vn();jr(s,t,a,c),af(s,n,a)}}function rx(t,n,s){var a=zo(t),c={lane:a,action:s,hasEagerState:!1,eagerState:null,next:null};if(of(t))sf(n,c);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var f=n.lastRenderedState,b=u(f,s);if(c.hasEagerState=!0,c.eagerState=b,yr(b,f)){var j=n.interleaved;j===null?(c.next=c,Mc(n)):(c.next=j.next,j.next=c),n.interleaved=c;return}}catch{}finally{}s=Mp(t,n,c,a),s!==null&&(c=vn(),jr(s,t,a,c),af(s,n,a))}}function of(t){var n=t.alternate;return t===jt||n!==null&&n===jt}function sf(t,n){Li=Ya=!0;var s=t.pending;s===null?n.next=n:(n.next=s.next,s.next=n),t.pending=n}function af(t,n,s){if((s&4194240)!==0){var a=n.lanes;a&=t.pendingLanes,s|=a,n.lanes=s,Jr(t,s)}}var Ja={readContext:Zn,useCallback:fn,useContext:fn,useEffect:fn,useImperativeHandle:fn,useInsertionEffect:fn,useLayoutEffect:fn,useMemo:fn,useReducer:fn,useRef:fn,useState:fn,useDebugValue:fn,useDeferredValue:fn,useTransition:fn,useMutableSource:fn,useSyncExternalStore:fn,useId:fn,unstable_isNewReconciler:!1},ox={readContext:Zn,useCallback:function(t,n){return Br().memoizedState=[t,n===void 0?null:n],t},useContext:Zn,useEffect:Yp,useImperativeHandle:function(t,n,s){return s=s!=null?s.concat([t]):null,Qa(4194308,4,Jp.bind(null,n,t),s)},useLayoutEffect:function(t,n){return Qa(4194308,4,t,n)},useInsertionEffect:function(t,n){return Qa(4,2,t,n)},useMemo:function(t,n){var s=Br();return n=n===void 0?null:n,t=t(),s.memoizedState=[t,n],t},useReducer:function(t,n,s){var a=Br();return n=s!==void 0?s(n):n,a.memoizedState=a.baseState=n,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},a.queue=t,t=t.dispatch=nx.bind(null,jt,t),[a.memoizedState,t]},useRef:function(t){var n=Br();return t={current:t},n.memoizedState=t},useState:qp,useDebugValue:Kc,useDeferredValue:function(t){return Br().memoizedState=t},useTransition:function(){var t=qp(!1),n=t[0];return t=tx.bind(null,t[1]),Br().memoizedState=t,[n,t]},useMutableSource:function(){},useSyncExternalStore:function(t,n,s){var a=jt,c=Br();if(xt){if(s===void 0)throw Error(i(407));s=s()}else{if(s=n(),en===null)throw Error(i(349));(os&30)!==0||Hp(a,n,s)}c.memoizedState=s;var u={value:s,getSnapshot:n};return c.queue=u,Yp(Wp.bind(null,a,u,t),[t]),a.flags|=2048,Di(9,Up.bind(null,a,u,s,n),void 0,null),s},useId:function(){var t=Br(),n=en.identifierPrefix;if(xt){var s=oo,a=ro;s=(a&~(1<<32-xn(a)-1)).toString(32)+s,n=":"+n+"R"+s,s=Oi++,0<s&&(n+="H"+s.toString(32)),n+=":"}else s=ex++,n=":"+n+"r"+s.toString(32)+":";return t.memoizedState=n},unstable_isNewReconciler:!1},sx={readContext:Zn,useCallback:ef,useContext:Zn,useEffect:qc,useImperativeHandle:Zp,useInsertionEffect:Qp,useLayoutEffect:Xp,useMemo:tf,useReducer:Vc,useRef:Kp,useState:function(){return Vc(Fi)},useDebugValue:Kc,useDeferredValue:function(t){var n=er();return nf(n,Vt.memoizedState,t)},useTransition:function(){var t=Vc(Fi)[0],n=er().memoizedState;return[t,n]},useMutableSource:Dp,useSyncExternalStore:Bp,useId:rf,unstable_isNewReconciler:!1},ix={readContext:Zn,useCallback:ef,useContext:Zn,useEffect:qc,useImperativeHandle:Zp,useInsertionEffect:Qp,useLayoutEffect:Xp,useMemo:tf,useReducer:Gc,useRef:Kp,useState:function(){return Gc(Fi)},useDebugValue:Kc,useDeferredValue:function(t){var n=er();return Vt===null?n.memoizedState=t:nf(n,Vt.memoizedState,t)},useTransition:function(){var t=Gc(Fi)[0],n=er().memoizedState;return[t,n]},useMutableSource:Dp,useSyncExternalStore:Bp,useId:rf,unstable_isNewReconciler:!1};function vr(t,n){if(t&&t.defaultProps){n=X({},n),t=t.defaultProps;for(var s in t)n[s]===void 0&&(n[s]=t[s]);return n}return n}function Yc(t,n,s,a){n=t.memoizedState,s=s(a,n),s=s==null?n:X({},n,s),t.memoizedState=s,t.lanes===0&&(t.updateQueue.baseState=s)}var Za={isMounted:function(t){return(t=t._reactInternals)?J(t)===t:!1},enqueueSetState:function(t,n,s){t=t._reactInternals;var a=vn(),c=zo(t),u=io(a,c);u.payload=n,s!=null&&(u.callback=s),n=Ao(t,u,c),n!==null&&(jr(n,t,c,a),Va(n,t,c))},enqueueReplaceState:function(t,n,s){t=t._reactInternals;var a=vn(),c=zo(t),u=io(a,c);u.tag=1,u.payload=n,s!=null&&(u.callback=s),n=Ao(t,u,c),n!==null&&(jr(n,t,c,a),Va(n,t,c))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var s=vn(),a=zo(t),c=io(s,a);c.tag=2,n!=null&&(c.callback=n),n=Ao(t,c,a),n!==null&&(jr(n,t,a,s),Va(n,t,a))}};function lf(t,n,s,a,c,u,f){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,u,f):n.prototype&&n.prototype.isPureReactComponent?!_i(s,a)||!_i(c,u):!0}function cf(t,n,s){var a=!1,c=$o,u=n.contextType;return typeof u=="object"&&u!==null?u=Zn(u):(c=In(n)?Zo:pn.current,a=n.contextTypes,u=(a=a!=null)?Ls(t,c):$o),n=new n(s,u),t.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Za,t.stateNode=n,n._reactInternals=t,a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=c,t.__reactInternalMemoizedMaskedChildContext=u),n}function uf(t,n,s,a){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(s,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(s,a),n.state!==t&&Za.enqueueReplaceState(n,n.state,null)}function Qc(t,n,s,a){var c=t.stateNode;c.props=s,c.state=t.memoizedState,c.refs={},zc(t);var u=n.contextType;typeof u=="object"&&u!==null?c.context=Zn(u):(u=In(n)?Zo:pn.current,c.context=Ls(t,u)),c.state=t.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(Yc(t,n,u,s),c.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(n=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),n!==c.state&&Za.enqueueReplaceState(c,c.state,null),Ga(t,s,c,a),c.state=t.memoizedState),typeof c.componentDidMount=="function"&&(t.flags|=4194308)}function Vs(t,n){try{var s="",a=n;do s+=Me(a),a=a.return;while(a);var c=s}catch(u){c=`
Error generating stack: `+u.message+`
`+u.stack}return{value:t,source:n,stack:c,digest:null}}function Xc(t,n,s){return{value:t,source:null,stack:s??null,digest:n??null}}function Jc(t,n){try{console.error(n.value)}catch(s){setTimeout(function(){throw s})}}var ax=typeof WeakMap=="function"?WeakMap:Map;function df(t,n,s){s=io(-1,s),s.tag=3,s.payload={element:null};var a=n.value;return s.callback=function(){il||(il=!0,fu=a),Jc(t,n)},s}function pf(t,n,s){s=io(-1,s),s.tag=3;var a=t.type.getDerivedStateFromError;if(typeof a=="function"){var c=n.value;s.payload=function(){return a(c)},s.callback=function(){Jc(t,n)}}var u=t.stateNode;return u!==null&&typeof u.componentDidCatch=="function"&&(s.callback=function(){Jc(t,n),typeof a!="function"&&(Po===null?Po=new Set([this]):Po.add(this));var f=n.stack;this.componentDidCatch(n.value,{componentStack:f!==null?f:""})}),s}function ff(t,n,s){var a=t.pingCache;if(a===null){a=t.pingCache=new ax;var c=new Set;a.set(n,c)}else c=a.get(n),c===void 0&&(c=new Set,a.set(n,c));c.has(s)||(c.add(s),t=wx.bind(null,t,n,s),n.then(t,t))}function hf(t){do{var n;if((n=t.tag===13)&&(n=t.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return t;t=t.return}while(t!==null);return null}function mf(t,n,s,a,c){return(t.mode&1)===0?(t===n?t.flags|=65536:(t.flags|=128,s.flags|=131072,s.flags&=-52805,s.tag===1&&(s.alternate===null?s.tag=17:(n=io(-1,1),n.tag=2,Ao(s,n,1))),s.lanes|=1),t):(t.flags|=65536,t.lanes=c,t)}var lx=ue.ReactCurrentOwner,An=!1;function bn(t,n,s,a){n.child=t===null?Pp(n,null,s,a):Bs(n,t.child,s,a)}function gf(t,n,s,a,c){s=s.render;var u=n.ref;return Us(n,c),a=Uc(t,n,s,a,u,c),s=Wc(),t!==null&&!An?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,ao(t,n,c)):(xt&&s&&_c(n),n.flags|=1,bn(t,n,a,c),n.child)}function xf(t,n,s,a,c){if(t===null){var u=s.type;return typeof u=="function"&&!vu(u)&&u.defaultProps===void 0&&s.compare===null&&s.defaultProps===void 0?(n.tag=15,n.type=u,yf(t,n,u,a,c)):(t=pl(s.type,null,a,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,(t.lanes&c)===0){var f=u.memoizedProps;if(s=s.compare,s=s!==null?s:_i,s(f,a)&&t.ref===n.ref)return ao(t,n,c)}return n.flags|=1,t=Oo(u,a),t.ref=n.ref,t.return=n,n.child=t}function yf(t,n,s,a,c){if(t!==null){var u=t.memoizedProps;if(_i(u,a)&&t.ref===n.ref)if(An=!1,n.pendingProps=a=u,(t.lanes&c)!==0)(t.flags&131072)!==0&&(An=!0);else return n.lanes=t.lanes,ao(t,n,c)}return Zc(t,n,s,a,c)}function bf(t,n,s){var a=n.pendingProps,c=a.children,u=t!==null?t.memoizedState:null;if(a.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},dt(qs,Bn),Bn|=s;else{if((s&1073741824)===0)return t=u!==null?u.baseLanes|s:s,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:t,cachePool:null,transitions:null},n.updateQueue=null,dt(qs,Bn),Bn|=t,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},a=u!==null?u.baseLanes:s,dt(qs,Bn),Bn|=a}else u!==null?(a=u.baseLanes|s,n.memoizedState=null):a=s,dt(qs,Bn),Bn|=a;return bn(t,n,c,s),n.child}function vf(t,n){var s=n.ref;(t===null&&s!==null||t!==null&&t.ref!==s)&&(n.flags|=512,n.flags|=2097152)}function Zc(t,n,s,a,c){var u=In(s)?Zo:pn.current;return u=Ls(n,u),Us(n,c),s=Uc(t,n,s,a,u,c),a=Wc(),t!==null&&!An?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,ao(t,n,c)):(xt&&a&&_c(n),n.flags|=1,bn(t,n,s,c),n.child)}function wf(t,n,s,a,c){if(In(s)){var u=!0;La(n)}else u=!1;if(Us(n,c),n.stateNode===null)tl(t,n),cf(n,s,a),Qc(n,s,a,c),a=!0;else if(t===null){var f=n.stateNode,b=n.memoizedProps;f.props=b;var j=f.context,z=s.contextType;typeof z=="object"&&z!==null?z=Zn(z):(z=In(s)?Zo:pn.current,z=Ls(n,z));var te=s.getDerivedStateFromProps,ne=typeof te=="function"||typeof f.getSnapshotBeforeUpdate=="function";ne||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b!==a||j!==z)&&uf(n,f,a,z),Io=!1;var ee=n.memoizedState;f.state=ee,Ga(n,a,f,c),j=n.memoizedState,b!==a||ee!==j||Rn.current||Io?(typeof te=="function"&&(Yc(n,s,te,a),j=n.memoizedState),(b=Io||lf(n,s,b,a,ee,j,z))?(ne||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=j),f.props=a,f.state=j,f.context=z,a=b):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{f=n.stateNode,zp(t,n),b=n.memoizedProps,z=n.type===n.elementType?b:vr(n.type,b),f.props=z,ne=n.pendingProps,ee=f.context,j=s.contextType,typeof j=="object"&&j!==null?j=Zn(j):(j=In(s)?Zo:pn.current,j=Ls(n,j));var we=s.getDerivedStateFromProps;(te=typeof we=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b!==ne||ee!==j)&&uf(n,f,a,j),Io=!1,ee=n.memoizedState,f.state=ee,Ga(n,a,f,c);var _e=n.memoizedState;b!==ne||ee!==_e||Rn.current||Io?(typeof we=="function"&&(Yc(n,s,we,a),_e=n.memoizedState),(z=Io||lf(n,s,z,a,ee,_e,j)||!1)?(te||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(a,_e,j),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(a,_e,j)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||b===t.memoizedProps&&ee===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||b===t.memoizedProps&&ee===t.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=_e),f.props=a,f.state=_e,f.context=j,a=z):(typeof f.componentDidUpdate!="function"||b===t.memoizedProps&&ee===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||b===t.memoizedProps&&ee===t.memoizedState||(n.flags|=1024),a=!1)}return eu(t,n,s,a,u,c)}function eu(t,n,s,a,c,u){vf(t,n);var f=(n.flags&128)!==0;if(!a&&!f)return c&&Np(n,s,!1),ao(t,n,u);a=n.stateNode,lx.current=n;var b=f&&typeof s.getDerivedStateFromError!="function"?null:a.render();return n.flags|=1,t!==null&&f?(n.child=Bs(n,t.child,null,u),n.child=Bs(n,null,b,u)):bn(t,n,b,u),n.memoizedState=a.state,c&&Np(n,s,!0),n.child}function Sf(t){var n=t.stateNode;n.pendingContext?jp(t,n.pendingContext,n.pendingContext!==n.context):n.context&&jp(t,n.context,!1),Lc(t,n.containerInfo)}function jf(t,n,s,a,c){return Ds(),Rc(c),n.flags|=256,bn(t,n,s,a),n.child}var tu={dehydrated:null,treeContext:null,retryLane:0};function nu(t){return{baseLanes:t,cachePool:null,transitions:null}}function kf(t,n,s){var a=n.pendingProps,c=St.current,u=!1,f=(n.flags&128)!==0,b;if((b=f)||(b=t!==null&&t.memoizedState===null?!1:(c&2)!==0),b?(u=!0,n.flags&=-129):(t===null||t.memoizedState!==null)&&(c|=1),dt(St,c&1),t===null)return $c(n),t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((n.mode&1)===0?n.lanes=1:t.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(f=a.children,t=a.fallback,u?(a=n.mode,u=n.child,f={mode:"hidden",children:f},(a&1)===0&&u!==null?(u.childLanes=0,u.pendingProps=f):u=fl(f,a,0,null),t=cs(t,a,s,null),u.return=n,t.return=n,u.sibling=t,n.child=u,n.child.memoizedState=nu(s),n.memoizedState=tu,t):ru(n,f));if(c=t.memoizedState,c!==null&&(b=c.dehydrated,b!==null))return cx(t,n,f,a,b,c,s);if(u){u=a.fallback,f=n.mode,c=t.child,b=c.sibling;var j={mode:"hidden",children:a.children};return(f&1)===0&&n.child!==c?(a=n.child,a.childLanes=0,a.pendingProps=j,n.deletions=null):(a=Oo(c,j),a.subtreeFlags=c.subtreeFlags&14680064),b!==null?u=Oo(b,u):(u=cs(u,f,s,null),u.flags|=2),u.return=n,a.return=n,a.sibling=u,n.child=a,a=u,u=n.child,f=t.child.memoizedState,f=f===null?nu(s):{baseLanes:f.baseLanes|s,cachePool:null,transitions:f.transitions},u.memoizedState=f,u.childLanes=t.childLanes&~s,n.memoizedState=tu,a}return u=t.child,t=u.sibling,a=Oo(u,{mode:"visible",children:a.children}),(n.mode&1)===0&&(a.lanes=s),a.return=n,a.sibling=null,t!==null&&(s=n.deletions,s===null?(n.deletions=[t],n.flags|=16):s.push(t)),n.child=a,n.memoizedState=null,a}function ru(t,n){return n=fl({mode:"visible",children:n},t.mode,0,null),n.return=t,t.child=n}function el(t,n,s,a){return a!==null&&Rc(a),Bs(n,t.child,null,s),t=ru(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function cx(t,n,s,a,c,u,f){if(s)return n.flags&256?(n.flags&=-257,a=Xc(Error(i(422))),el(t,n,f,a)):n.memoizedState!==null?(n.child=t.child,n.flags|=128,null):(u=a.fallback,c=n.mode,a=fl({mode:"visible",children:a.children},c,0,null),u=cs(u,c,f,null),u.flags|=2,a.return=n,u.return=n,a.sibling=u,n.child=a,(n.mode&1)!==0&&Bs(n,t.child,null,f),n.child.memoizedState=nu(f),n.memoizedState=tu,u);if((n.mode&1)===0)return el(t,n,f,null);if(c.data==="$!"){if(a=c.nextSibling&&c.nextSibling.dataset,a)var b=a.dgst;return a=b,u=Error(i(419)),a=Xc(u,a,void 0),el(t,n,f,a)}if(b=(f&t.childLanes)!==0,An||b){if(a=en,a!==null){switch(f&-f){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(a.suspendedLanes|f))!==0?0:c,c!==0&&c!==u.retryLane&&(u.retryLane=c,so(t,c),jr(a,t,c,-1))}return bu(),a=Xc(Error(i(421))),el(t,n,f,a)}return c.data==="$?"?(n.flags|=128,n.child=t.child,n=Sx.bind(null,t),c._reactRetry=n,null):(t=u.treeContext,Dn=Eo(c.nextSibling),Fn=n,xt=!0,br=null,t!==null&&(Xn[Jn++]=ro,Xn[Jn++]=oo,Xn[Jn++]=es,ro=t.id,oo=t.overflow,es=n),n=ru(n,a.children),n.flags|=4096,n)}function Nf(t,n,s){t.lanes|=n;var a=t.alternate;a!==null&&(a.lanes|=n),Pc(t.return,n,s)}function ou(t,n,s,a,c){var u=t.memoizedState;u===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:s,tailMode:c}:(u.isBackwards=n,u.rendering=null,u.renderingStartTime=0,u.last=a,u.tail=s,u.tailMode=c)}function _f(t,n,s){var a=n.pendingProps,c=a.revealOrder,u=a.tail;if(bn(t,n,a.children,s),a=St.current,(a&2)!==0)a=a&1|2,n.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Nf(t,s,n);else if(t.tag===19)Nf(t,s,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}a&=1}if(dt(St,a),(n.mode&1)===0)n.memoizedState=null;else switch(c){case"forwards":for(s=n.child,c=null;s!==null;)t=s.alternate,t!==null&&qa(t)===null&&(c=s),s=s.sibling;s=c,s===null?(c=n.child,n.child=null):(c=s.sibling,s.sibling=null),ou(n,!1,c,s,u);break;case"backwards":for(s=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&qa(t)===null){n.child=c;break}t=c.sibling,c.sibling=s,s=c,c=t}ou(n,!0,s,null,u);break;case"together":ou(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function tl(t,n){(n.mode&1)===0&&t!==null&&(t.alternate=null,n.alternate=null,n.flags|=2)}function ao(t,n,s){if(t!==null&&(n.dependencies=t.dependencies),ss|=n.lanes,(s&n.childLanes)===0)return null;if(t!==null&&n.child!==t.child)throw Error(i(153));if(n.child!==null){for(t=n.child,s=Oo(t,t.pendingProps),n.child=s,s.return=n;t.sibling!==null;)t=t.sibling,s=s.sibling=Oo(t,t.pendingProps),s.return=n;s.sibling=null}return n.child}function ux(t,n,s){switch(n.tag){case 3:Sf(n),Ds();break;case 5:Fp(n);break;case 1:In(n.type)&&La(n);break;case 4:Lc(n,n.stateNode.containerInfo);break;case 10:var a=n.type._context,c=n.memoizedProps.value;dt(Ua,a._currentValue),a._currentValue=c;break;case 13:if(a=n.memoizedState,a!==null)return a.dehydrated!==null?(dt(St,St.current&1),n.flags|=128,null):(s&n.child.childLanes)!==0?kf(t,n,s):(dt(St,St.current&1),t=ao(t,n,s),t!==null?t.sibling:null);dt(St,St.current&1);break;case 19:if(a=(s&n.childLanes)!==0,(t.flags&128)!==0){if(a)return _f(t,n,s);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),dt(St,St.current),a)break;return null;case 22:case 23:return n.lanes=0,bf(t,n,s)}return ao(t,n,s)}var Ef,su,Cf,$f;Ef=function(t,n){for(var s=n.child;s!==null;){if(s.tag===5||s.tag===6)t.appendChild(s.stateNode);else if(s.tag!==4&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===n)break;for(;s.sibling===null;){if(s.return===null||s.return===n)return;s=s.return}s.sibling.return=s.return,s=s.sibling}},su=function(){},Cf=function(t,n,s,a){var c=t.memoizedProps;if(c!==a){t=n.stateNode,rs(Dr.current);var u=null;switch(s){case"input":c=At(t,c),a=At(t,a),u=[];break;case"select":c=X({},c,{value:void 0}),a=X({},a,{value:void 0}),u=[];break;case"textarea":c=gn(t,c),a=gn(t,a),u=[];break;default:typeof c.onClick!="function"&&typeof a.onClick=="function"&&(t.onclick=Pa)}ar(s,a);var f;s=null;for(z in c)if(!a.hasOwnProperty(z)&&c.hasOwnProperty(z)&&c[z]!=null)if(z==="style"){var b=c[z];for(f in b)b.hasOwnProperty(f)&&(s||(s={}),s[f]="")}else z!=="dangerouslySetInnerHTML"&&z!=="children"&&z!=="suppressContentEditableWarning"&&z!=="suppressHydrationWarning"&&z!=="autoFocus"&&(d.hasOwnProperty(z)?u||(u=[]):(u=u||[]).push(z,null));for(z in a){var j=a[z];if(b=c!=null?c[z]:void 0,a.hasOwnProperty(z)&&j!==b&&(j!=null||b!=null))if(z==="style")if(b){for(f in b)!b.hasOwnProperty(f)||j&&j.hasOwnProperty(f)||(s||(s={}),s[f]="");for(f in j)j.hasOwnProperty(f)&&b[f]!==j[f]&&(s||(s={}),s[f]=j[f])}else s||(u||(u=[]),u.push(z,s)),s=j;else z==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,b=b?b.__html:void 0,j!=null&&b!==j&&(u=u||[]).push(z,j)):z==="children"?typeof j!="string"&&typeof j!="number"||(u=u||[]).push(z,""+j):z!=="suppressContentEditableWarning"&&z!=="suppressHydrationWarning"&&(d.hasOwnProperty(z)?(j!=null&&z==="onScroll"&&ft("scroll",t),u||b===j||(u=[])):(u=u||[]).push(z,j))}s&&(u=u||[]).push("style",s);var z=u;(n.updateQueue=z)&&(n.flags|=4)}},$f=function(t,n,s,a){s!==a&&(n.flags|=4)};function Bi(t,n){if(!xt)switch(t.tailMode){case"hidden":n=t.tail;for(var s=null;n!==null;)n.alternate!==null&&(s=n),n=n.sibling;s===null?t.tail=null:s.sibling=null;break;case"collapsed":s=t.tail;for(var a=null;s!==null;)s.alternate!==null&&(a=s),s=s.sibling;a===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null}}function hn(t){var n=t.alternate!==null&&t.alternate.child===t.child,s=0,a=0;if(n)for(var c=t.child;c!==null;)s|=c.lanes|c.childLanes,a|=c.subtreeFlags&14680064,a|=c.flags&14680064,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)s|=c.lanes|c.childLanes,a|=c.subtreeFlags,a|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=a,t.childLanes=s,n}function dx(t,n,s){var a=n.pendingProps;switch(Ec(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return hn(n),null;case 1:return In(n.type)&&za(),hn(n),null;case 3:return a=n.stateNode,Ws(),ht(Rn),ht(pn),Dc(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Ba(n)?n.flags|=4:t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,br!==null&&(gu(br),br=null))),su(t,n),hn(n),null;case 5:Oc(n);var c=rs(zi.current);if(s=n.type,t!==null&&n.stateNode!=null)Cf(t,n,s,a,c),t.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!a){if(n.stateNode===null)throw Error(i(166));return hn(n),null}if(t=rs(Dr.current),Ba(n)){a=n.stateNode,s=n.type;var u=n.memoizedProps;switch(a[Fr]=n,a[Ii]=u,t=(n.mode&1)!==0,s){case"dialog":ft("cancel",a),ft("close",a);break;case"iframe":case"object":case"embed":ft("load",a);break;case"video":case"audio":for(c=0;c<Ci.length;c++)ft(Ci[c],a);break;case"source":ft("error",a);break;case"img":case"image":case"link":ft("error",a),ft("load",a);break;case"details":ft("toggle",a);break;case"input":Yt(a,u),ft("invalid",a);break;case"select":a._wrapperState={wasMultiple:!!u.multiple},ft("invalid",a);break;case"textarea":it(a,u),ft("invalid",a)}ar(s,u),c=null;for(var f in u)if(u.hasOwnProperty(f)){var b=u[f];f==="children"?typeof b=="string"?a.textContent!==b&&(u.suppressHydrationWarning!==!0&&Ta(a.textContent,b,t),c=["children",b]):typeof b=="number"&&a.textContent!==""+b&&(u.suppressHydrationWarning!==!0&&Ta(a.textContent,b,t),c=["children",""+b]):d.hasOwnProperty(f)&&b!=null&&f==="onScroll"&&ft("scroll",a)}switch(s){case"input":Ke(a),Nt(a,u,!0);break;case"textarea":Ke(a),Qe(a);break;case"select":case"option":break;default:typeof u.onClick=="function"&&(a.onclick=Pa)}a=c,n.updateQueue=a,a!==null&&(n.flags|=4)}else{f=c.nodeType===9?c:c.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Wt(s)),t==="http://www.w3.org/1999/xhtml"?s==="script"?(t=f.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof a.is=="string"?t=f.createElement(s,{is:a.is}):(t=f.createElement(s),s==="select"&&(f=t,a.multiple?f.multiple=!0:a.size&&(f.size=a.size))):t=f.createElementNS(t,s),t[Fr]=n,t[Ii]=a,Ef(t,n,!1,!1),n.stateNode=t;e:{switch(f=Rr(s,a),s){case"dialog":ft("cancel",t),ft("close",t),c=a;break;case"iframe":case"object":case"embed":ft("load",t),c=a;break;case"video":case"audio":for(c=0;c<Ci.length;c++)ft(Ci[c],t);c=a;break;case"source":ft("error",t),c=a;break;case"img":case"image":case"link":ft("error",t),ft("load",t),c=a;break;case"details":ft("toggle",t),c=a;break;case"input":Yt(t,a),c=At(t,a),ft("invalid",t);break;case"option":c=a;break;case"select":t._wrapperState={wasMultiple:!!a.multiple},c=X({},a,{value:void 0}),ft("invalid",t);break;case"textarea":it(t,a),c=gn(t,a),ft("invalid",t);break;default:c=a}ar(s,c),b=c;for(u in b)if(b.hasOwnProperty(u)){var j=b[u];u==="style"?$r(t,j):u==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,j!=null&&Xt(t,j)):u==="children"?typeof j=="string"?(s!=="textarea"||j!=="")&&Ct(t,j):typeof j=="number"&&Ct(t,""+j):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(d.hasOwnProperty(u)?j!=null&&u==="onScroll"&&ft("scroll",t):j!=null&&R(t,u,j,f))}switch(s){case"input":Ke(t),Nt(t,a,!1);break;case"textarea":Ke(t),Qe(t);break;case"option":a.value!=null&&t.setAttribute("value",""+ce(a.value));break;case"select":t.multiple=!!a.multiple,u=a.value,u!=null?Ut(t,!!a.multiple,u,!1):a.defaultValue!=null&&Ut(t,!!a.multiple,a.defaultValue,!0);break;default:typeof c.onClick=="function"&&(t.onclick=Pa)}switch(s){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}}a&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return hn(n),null;case 6:if(t&&n.stateNode!=null)$f(t,n,t.memoizedProps,a);else{if(typeof a!="string"&&n.stateNode===null)throw Error(i(166));if(s=rs(zi.current),rs(Dr.current),Ba(n)){if(a=n.stateNode,s=n.memoizedProps,a[Fr]=n,(u=a.nodeValue!==s)&&(t=Fn,t!==null))switch(t.tag){case 3:Ta(a.nodeValue,s,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Ta(a.nodeValue,s,(t.mode&1)!==0)}u&&(n.flags|=4)}else a=(s.nodeType===9?s:s.ownerDocument).createTextNode(a),a[Fr]=n,n.stateNode=a}return hn(n),null;case 13:if(ht(St),a=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(xt&&Dn!==null&&(n.mode&1)!==0&&(n.flags&128)===0)Ip(),Ds(),n.flags|=98560,u=!1;else if(u=Ba(n),a!==null&&a.dehydrated!==null){if(t===null){if(!u)throw Error(i(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(i(317));u[Fr]=n}else Ds(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;hn(n),u=!1}else br!==null&&(gu(br),br=null),u=!0;if(!u)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=s,n):(a=a!==null,a!==(t!==null&&t.memoizedState!==null)&&a&&(n.child.flags|=8192,(n.mode&1)!==0&&(t===null||(St.current&1)!==0?Gt===0&&(Gt=3):bu())),n.updateQueue!==null&&(n.flags|=4),hn(n),null);case 4:return Ws(),su(t,n),t===null&&$i(n.stateNode.containerInfo),hn(n),null;case 10:return Tc(n.type._context),hn(n),null;case 17:return In(n.type)&&za(),hn(n),null;case 19:if(ht(St),u=n.memoizedState,u===null)return hn(n),null;if(a=(n.flags&128)!==0,f=u.rendering,f===null)if(a)Bi(u,!1);else{if(Gt!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=qa(t),f!==null){for(n.flags|=128,Bi(u,!1),a=f.updateQueue,a!==null&&(n.updateQueue=a,n.flags|=4),n.subtreeFlags=0,a=s,s=n.child;s!==null;)u=s,t=a,u.flags&=14680066,f=u.alternate,f===null?(u.childLanes=0,u.lanes=t,u.child=null,u.subtreeFlags=0,u.memoizedProps=null,u.memoizedState=null,u.updateQueue=null,u.dependencies=null,u.stateNode=null):(u.childLanes=f.childLanes,u.lanes=f.lanes,u.child=f.child,u.subtreeFlags=0,u.deletions=null,u.memoizedProps=f.memoizedProps,u.memoizedState=f.memoizedState,u.updateQueue=f.updateQueue,u.type=f.type,t=f.dependencies,u.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),s=s.sibling;return dt(St,St.current&1|2),n.child}t=t.sibling}u.tail!==null&&ot()>Ks&&(n.flags|=128,a=!0,Bi(u,!1),n.lanes=4194304)}else{if(!a)if(t=qa(f),t!==null){if(n.flags|=128,a=!0,s=t.updateQueue,s!==null&&(n.updateQueue=s,n.flags|=4),Bi(u,!0),u.tail===null&&u.tailMode==="hidden"&&!f.alternate&&!xt)return hn(n),null}else 2*ot()-u.renderingStartTime>Ks&&s!==1073741824&&(n.flags|=128,a=!0,Bi(u,!1),n.lanes=4194304);u.isBackwards?(f.sibling=n.child,n.child=f):(s=u.last,s!==null?s.sibling=f:n.child=f,u.last=f)}return u.tail!==null?(n=u.tail,u.rendering=n,u.tail=n.sibling,u.renderingStartTime=ot(),n.sibling=null,s=St.current,dt(St,a?s&1|2:s&1),n):(hn(n),null);case 22:case 23:return yu(),a=n.memoizedState!==null,t!==null&&t.memoizedState!==null!==a&&(n.flags|=8192),a&&(n.mode&1)!==0?(Bn&1073741824)!==0&&(hn(n),n.subtreeFlags&6&&(n.flags|=8192)):hn(n),null;case 24:return null;case 25:return null}throw Error(i(156,n.tag))}function px(t,n){switch(Ec(n),n.tag){case 1:return In(n.type)&&za(),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Ws(),ht(Rn),ht(pn),Dc(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 5:return Oc(n),null;case 13:if(ht(St),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(i(340));Ds()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return ht(St),null;case 4:return Ws(),null;case 10:return Tc(n.type._context),null;case 22:case 23:return yu(),null;case 24:return null;default:return null}}var nl=!1,mn=!1,fx=typeof WeakSet=="function"?WeakSet:Set,Ne=null;function Gs(t,n){var s=t.ref;if(s!==null)if(typeof s=="function")try{s(null)}catch(a){Et(t,n,a)}else s.current=null}function iu(t,n,s){try{s()}catch(a){Et(t,n,a)}}var Rf=!1;function hx(t,n){if(yc=Ot,t=ap(),uc(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else e:{s=(s=t.ownerDocument)&&s.defaultView||window;var a=s.getSelection&&s.getSelection();if(a&&a.rangeCount!==0){s=a.anchorNode;var c=a.anchorOffset,u=a.focusNode;a=a.focusOffset;try{s.nodeType,u.nodeType}catch{s=null;break e}var f=0,b=-1,j=-1,z=0,te=0,ne=t,ee=null;t:for(;;){for(var we;ne!==s||c!==0&&ne.nodeType!==3||(b=f+c),ne!==u||a!==0&&ne.nodeType!==3||(j=f+a),ne.nodeType===3&&(f+=ne.nodeValue.length),(we=ne.firstChild)!==null;)ee=ne,ne=we;for(;;){if(ne===t)break t;if(ee===s&&++z===c&&(b=f),ee===u&&++te===a&&(j=f),(we=ne.nextSibling)!==null)break;ne=ee,ee=ne.parentNode}ne=we}s=b===-1||j===-1?null:{start:b,end:j}}else s=null}s=s||{start:0,end:0}}else s=null;for(bc={focusedElem:t,selectionRange:s},Ot=!1,Ne=n;Ne!==null;)if(n=Ne,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,Ne=t;else for(;Ne!==null;){n=Ne;try{var _e=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(_e!==null){var Ce=_e.memoizedProps,It=_e.memoizedState,$=n.stateNode,N=$.getSnapshotBeforeUpdate(n.elementType===n.type?Ce:vr(n.type,Ce),It);$.__reactInternalSnapshotBeforeUpdate=N}break;case 3:var T=n.stateNode.containerInfo;T.nodeType===1?T.textContent="":T.nodeType===9&&T.documentElement&&T.removeChild(T.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(i(163))}}catch(le){Et(n,n.return,le)}if(t=n.sibling,t!==null){t.return=n.return,Ne=t;break}Ne=n.return}return _e=Rf,Rf=!1,_e}function Hi(t,n,s){var a=n.updateQueue;if(a=a!==null?a.lastEffect:null,a!==null){var c=a=a.next;do{if((c.tag&t)===t){var u=c.destroy;c.destroy=void 0,u!==void 0&&iu(n,s,u)}c=c.next}while(c!==a)}}function rl(t,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var s=n=n.next;do{if((s.tag&t)===t){var a=s.create;s.destroy=a()}s=s.next}while(s!==n)}}function au(t){var n=t.ref;if(n!==null){var s=t.stateNode;switch(t.tag){case 5:t=s;break;default:t=s}typeof n=="function"?n(t):n.current=t}}function If(t){var n=t.alternate;n!==null&&(t.alternate=null,If(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&(delete n[Fr],delete n[Ii],delete n[jc],delete n[Qg],delete n[Xg])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Af(t){return t.tag===5||t.tag===3||t.tag===4}function Tf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Af(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function lu(t,n,s){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?s.nodeType===8?s.parentNode.insertBefore(t,n):s.insertBefore(t,n):(s.nodeType===8?(n=s.parentNode,n.insertBefore(t,s)):(n=s,n.appendChild(t)),s=s._reactRootContainer,s!=null||n.onclick!==null||(n.onclick=Pa));else if(a!==4&&(t=t.child,t!==null))for(lu(t,n,s),t=t.sibling;t!==null;)lu(t,n,s),t=t.sibling}function cu(t,n,s){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?s.insertBefore(t,n):s.appendChild(t);else if(a!==4&&(t=t.child,t!==null))for(cu(t,n,s),t=t.sibling;t!==null;)cu(t,n,s),t=t.sibling}var rn=null,wr=!1;function To(t,n,s){for(s=s.child;s!==null;)Pf(t,n,s),s=s.sibling}function Pf(t,n,s){if(zt&&typeof zt.onCommitFiberUnmount=="function")try{zt.onCommitFiberUnmount(Yr,s)}catch{}switch(s.tag){case 5:mn||Gs(s,n);case 6:var a=rn,c=wr;rn=null,To(t,n,s),rn=a,wr=c,rn!==null&&(wr?(t=rn,s=s.stateNode,t.nodeType===8?t.parentNode.removeChild(s):t.removeChild(s)):rn.removeChild(s.stateNode));break;case 18:rn!==null&&(wr?(t=rn,s=s.stateNode,t.nodeType===8?Sc(t.parentNode,s):t.nodeType===1&&Sc(t,s),zr(t)):Sc(rn,s.stateNode));break;case 4:a=rn,c=wr,rn=s.stateNode.containerInfo,wr=!0,To(t,n,s),rn=a,wr=c;break;case 0:case 11:case 14:case 15:if(!mn&&(a=s.updateQueue,a!==null&&(a=a.lastEffect,a!==null))){c=a=a.next;do{var u=c,f=u.destroy;u=u.tag,f!==void 0&&((u&2)!==0||(u&4)!==0)&&iu(s,n,f),c=c.next}while(c!==a)}To(t,n,s);break;case 1:if(!mn&&(Gs(s,n),a=s.stateNode,typeof a.componentWillUnmount=="function"))try{a.props=s.memoizedProps,a.state=s.memoizedState,a.componentWillUnmount()}catch(b){Et(s,n,b)}To(t,n,s);break;case 21:To(t,n,s);break;case 22:s.mode&1?(mn=(a=mn)||s.memoizedState!==null,To(t,n,s),mn=a):To(t,n,s);break;default:To(t,n,s)}}function Mf(t){var n=t.updateQueue;if(n!==null){t.updateQueue=null;var s=t.stateNode;s===null&&(s=t.stateNode=new fx),n.forEach(function(a){var c=jx.bind(null,t,a);s.has(a)||(s.add(a),a.then(c,c))})}}function Sr(t,n){var s=n.deletions;if(s!==null)for(var a=0;a<s.length;a++){var c=s[a];try{var u=t,f=n,b=f;e:for(;b!==null;){switch(b.tag){case 5:rn=b.stateNode,wr=!1;break e;case 3:rn=b.stateNode.containerInfo,wr=!0;break e;case 4:rn=b.stateNode.containerInfo,wr=!0;break e}b=b.return}if(rn===null)throw Error(i(160));Pf(u,f,c),rn=null,wr=!1;var j=c.alternate;j!==null&&(j.return=null),c.return=null}catch(z){Et(c,n,z)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)zf(n,t),n=n.sibling}function zf(t,n){var s=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Sr(n,t),Hr(t),a&4){try{Hi(3,t,t.return),rl(3,t)}catch(Ce){Et(t,t.return,Ce)}try{Hi(5,t,t.return)}catch(Ce){Et(t,t.return,Ce)}}break;case 1:Sr(n,t),Hr(t),a&512&&s!==null&&Gs(s,s.return);break;case 5:if(Sr(n,t),Hr(t),a&512&&s!==null&&Gs(s,s.return),t.flags&32){var c=t.stateNode;try{Ct(c,"")}catch(Ce){Et(t,t.return,Ce)}}if(a&4&&(c=t.stateNode,c!=null)){var u=t.memoizedProps,f=s!==null?s.memoizedProps:u,b=t.type,j=t.updateQueue;if(t.updateQueue=null,j!==null)try{b==="input"&&u.type==="radio"&&u.name!=null&&at(c,u),Rr(b,f);var z=Rr(b,u);for(f=0;f<j.length;f+=2){var te=j[f],ne=j[f+1];te==="style"?$r(c,ne):te==="dangerouslySetInnerHTML"?Xt(c,ne):te==="children"?Ct(c,ne):R(c,te,ne,z)}switch(b){case"input":Ye(c,u);break;case"textarea":kn(c,u);break;case"select":var ee=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!u.multiple;var we=u.value;we!=null?Ut(c,!!u.multiple,we,!1):ee!==!!u.multiple&&(u.defaultValue!=null?Ut(c,!!u.multiple,u.defaultValue,!0):Ut(c,!!u.multiple,u.multiple?[]:"",!1))}c[Ii]=u}catch(Ce){Et(t,t.return,Ce)}}break;case 6:if(Sr(n,t),Hr(t),a&4){if(t.stateNode===null)throw Error(i(162));c=t.stateNode,u=t.memoizedProps;try{c.nodeValue=u}catch(Ce){Et(t,t.return,Ce)}}break;case 3:if(Sr(n,t),Hr(t),a&4&&s!==null&&s.memoizedState.isDehydrated)try{zr(n.containerInfo)}catch(Ce){Et(t,t.return,Ce)}break;case 4:Sr(n,t),Hr(t);break;case 13:Sr(n,t),Hr(t),c=t.child,c.flags&8192&&(u=c.memoizedState!==null,c.stateNode.isHidden=u,!u||c.alternate!==null&&c.alternate.memoizedState!==null||(pu=ot())),a&4&&Mf(t);break;case 22:if(te=s!==null&&s.memoizedState!==null,t.mode&1?(mn=(z=mn)||te,Sr(n,t),mn=z):Sr(n,t),Hr(t),a&8192){if(z=t.memoizedState!==null,(t.stateNode.isHidden=z)&&!te&&(t.mode&1)!==0)for(Ne=t,te=t.child;te!==null;){for(ne=Ne=te;Ne!==null;){switch(ee=Ne,we=ee.child,ee.tag){case 0:case 11:case 14:case 15:Hi(4,ee,ee.return);break;case 1:Gs(ee,ee.return);var _e=ee.stateNode;if(typeof _e.componentWillUnmount=="function"){a=ee,s=ee.return;try{n=a,_e.props=n.memoizedProps,_e.state=n.memoizedState,_e.componentWillUnmount()}catch(Ce){Et(a,s,Ce)}}break;case 5:Gs(ee,ee.return);break;case 22:if(ee.memoizedState!==null){Ff(ne);continue}}we!==null?(we.return=ee,Ne=we):Ff(ne)}te=te.sibling}e:for(te=null,ne=t;;){if(ne.tag===5){if(te===null){te=ne;try{c=ne.stateNode,z?(u=c.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none"):(b=ne.stateNode,j=ne.memoizedProps.style,f=j!=null&&j.hasOwnProperty("display")?j.display:null,b.style.display=ir("display",f))}catch(Ce){Et(t,t.return,Ce)}}}else if(ne.tag===6){if(te===null)try{ne.stateNode.nodeValue=z?"":ne.memoizedProps}catch(Ce){Et(t,t.return,Ce)}}else if((ne.tag!==22&&ne.tag!==23||ne.memoizedState===null||ne===t)&&ne.child!==null){ne.child.return=ne,ne=ne.child;continue}if(ne===t)break e;for(;ne.sibling===null;){if(ne.return===null||ne.return===t)break e;te===ne&&(te=null),ne=ne.return}te===ne&&(te=null),ne.sibling.return=ne.return,ne=ne.sibling}}break;case 19:Sr(n,t),Hr(t),a&4&&Mf(t);break;case 21:break;default:Sr(n,t),Hr(t)}}function Hr(t){var n=t.flags;if(n&2){try{e:{for(var s=t.return;s!==null;){if(Af(s)){var a=s;break e}s=s.return}throw Error(i(160))}switch(a.tag){case 5:var c=a.stateNode;a.flags&32&&(Ct(c,""),a.flags&=-33);var u=Tf(t);cu(t,u,c);break;case 3:case 4:var f=a.stateNode.containerInfo,b=Tf(t);lu(t,b,f);break;default:throw Error(i(161))}}catch(j){Et(t,t.return,j)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function mx(t,n,s){Ne=t,Lf(t)}function Lf(t,n,s){for(var a=(t.mode&1)!==0;Ne!==null;){var c=Ne,u=c.child;if(c.tag===22&&a){var f=c.memoizedState!==null||nl;if(!f){var b=c.alternate,j=b!==null&&b.memoizedState!==null||mn;b=nl;var z=mn;if(nl=f,(mn=j)&&!z)for(Ne=c;Ne!==null;)f=Ne,j=f.child,f.tag===22&&f.memoizedState!==null?Df(c):j!==null?(j.return=f,Ne=j):Df(c);for(;u!==null;)Ne=u,Lf(u),u=u.sibling;Ne=c,nl=b,mn=z}Of(t)}else(c.subtreeFlags&8772)!==0&&u!==null?(u.return=c,Ne=u):Of(t)}}function Of(t){for(;Ne!==null;){var n=Ne;if((n.flags&8772)!==0){var s=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:mn||rl(5,n);break;case 1:var a=n.stateNode;if(n.flags&4&&!mn)if(s===null)a.componentDidMount();else{var c=n.elementType===n.type?s.memoizedProps:vr(n.type,s.memoizedProps);a.componentDidUpdate(c,s.memoizedState,a.__reactInternalSnapshotBeforeUpdate)}var u=n.updateQueue;u!==null&&Op(n,u,a);break;case 3:var f=n.updateQueue;if(f!==null){if(s=null,n.child!==null)switch(n.child.tag){case 5:s=n.child.stateNode;break;case 1:s=n.child.stateNode}Op(n,f,s)}break;case 5:var b=n.stateNode;if(s===null&&n.flags&4){s=b;var j=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":j.autoFocus&&s.focus();break;case"img":j.src&&(s.src=j.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var z=n.alternate;if(z!==null){var te=z.memoizedState;if(te!==null){var ne=te.dehydrated;ne!==null&&zr(ne)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(i(163))}mn||n.flags&512&&au(n)}catch(ee){Et(n,n.return,ee)}}if(n===t){Ne=null;break}if(s=n.sibling,s!==null){s.return=n.return,Ne=s;break}Ne=n.return}}function Ff(t){for(;Ne!==null;){var n=Ne;if(n===t){Ne=null;break}var s=n.sibling;if(s!==null){s.return=n.return,Ne=s;break}Ne=n.return}}function Df(t){for(;Ne!==null;){var n=Ne;try{switch(n.tag){case 0:case 11:case 15:var s=n.return;try{rl(4,n)}catch(j){Et(n,s,j)}break;case 1:var a=n.stateNode;if(typeof a.componentDidMount=="function"){var c=n.return;try{a.componentDidMount()}catch(j){Et(n,c,j)}}var u=n.return;try{au(n)}catch(j){Et(n,u,j)}break;case 5:var f=n.return;try{au(n)}catch(j){Et(n,f,j)}}}catch(j){Et(n,n.return,j)}if(n===t){Ne=null;break}var b=n.sibling;if(b!==null){b.return=n.return,Ne=b;break}Ne=n.return}}var gx=Math.ceil,ol=ue.ReactCurrentDispatcher,uu=ue.ReactCurrentOwner,tr=ue.ReactCurrentBatchConfig,tt=0,en=null,Ft=null,on=0,Bn=0,qs=Co(0),Gt=0,Ui=null,ss=0,sl=0,du=0,Wi=null,Tn=null,pu=0,Ks=1/0,lo=null,il=!1,fu=null,Po=null,al=!1,Mo=null,ll=0,Vi=0,hu=null,cl=-1,ul=0;function vn(){return(tt&6)!==0?ot():cl!==-1?cl:cl=ot()}function zo(t){return(t.mode&1)===0?1:(tt&2)!==0&&on!==0?on&-on:Zg.transition!==null?(ul===0&&(ul=Xr()),ul):(t=Ge,t!==0||(t=window.event,t=t===void 0?16:Sa(t.type)),t)}function jr(t,n,s,a){if(50<Vi)throw Vi=0,hu=null,Error(i(185));Cn(t,s,a),((tt&2)===0||t!==en)&&(t===en&&((tt&2)===0&&(sl|=s),Gt===4&&Lo(t,on)),Pn(t,a),s===1&&tt===0&&(n.mode&1)===0&&(Ks=ot()+500,Oa&&Ro()))}function Pn(t,n){var s=t.callbackNode;Pe(t,n);var a=Lt(t,t===en?on:0);if(a===0)s!==null&&pr(s),t.callbackNode=null,t.callbackPriority=0;else if(n=a&-a,t.callbackPriority!==n){if(s!=null&&pr(s),n===1)t.tag===0?Jg(Hf.bind(null,t)):_p(Hf.bind(null,t)),Kg(function(){(tt&6)===0&&Ro()}),s=null;else{switch(yo(a)){case 1:s=Kr;break;case 4:s=xo;break;case 16:s=Wn;break;case 536870912:s=On;break;default:s=Wn}s=Qf(s,Bf.bind(null,t))}t.callbackPriority=n,t.callbackNode=s}}function Bf(t,n){if(cl=-1,ul=0,(tt&6)!==0)throw Error(i(327));var s=t.callbackNode;if(Ys()&&t.callbackNode!==s)return null;var a=Lt(t,t===en?on:0);if(a===0)return null;if((a&30)!==0||(a&t.expiredLanes)!==0||n)n=dl(t,a);else{n=a;var c=tt;tt|=2;var u=Wf();(en!==t||on!==n)&&(lo=null,Ks=ot()+500,as(t,n));do try{bx();break}catch(b){Uf(t,b)}while(!0);Ac(),ol.current=u,tt=c,Ft!==null?n=0:(en=null,on=0,n=Gt)}if(n!==0){if(n===2&&(c=En(t),c!==0&&(a=c,n=mu(t,c))),n===1)throw s=Ui,as(t,0),Lo(t,a),Pn(t,ot()),s;if(n===6)Lo(t,a);else{if(c=t.current.alternate,(a&30)===0&&!xx(c)&&(n=dl(t,a),n===2&&(u=En(t),u!==0&&(a=u,n=mu(t,u))),n===1))throw s=Ui,as(t,0),Lo(t,a),Pn(t,ot()),s;switch(t.finishedWork=c,t.finishedLanes=a,n){case 0:case 1:throw Error(i(345));case 2:ls(t,Tn,lo);break;case 3:if(Lo(t,a),(a&130023424)===a&&(n=pu+500-ot(),10<n)){if(Lt(t,0)!==0)break;if(c=t.suspendedLanes,(c&a)!==a){vn(),t.pingedLanes|=t.suspendedLanes&c;break}t.timeoutHandle=wc(ls.bind(null,t,Tn,lo),n);break}ls(t,Tn,lo);break;case 4:if(Lo(t,a),(a&4194240)===a)break;for(n=t.eventTimes,c=-1;0<a;){var f=31-xn(a);u=1<<f,f=n[f],f>c&&(c=f),a&=~u}if(a=c,a=ot()-a,a=(120>a?120:480>a?480:1080>a?1080:1920>a?1920:3e3>a?3e3:4320>a?4320:1960*gx(a/1960))-a,10<a){t.timeoutHandle=wc(ls.bind(null,t,Tn,lo),a);break}ls(t,Tn,lo);break;case 5:ls(t,Tn,lo);break;default:throw Error(i(329))}}}return Pn(t,ot()),t.callbackNode===s?Bf.bind(null,t):null}function mu(t,n){var s=Wi;return t.current.memoizedState.isDehydrated&&(as(t,n).flags|=256),t=dl(t,n),t!==2&&(n=Tn,Tn=s,n!==null&&gu(n)),t}function gu(t){Tn===null?Tn=t:Tn.push.apply(Tn,t)}function xx(t){for(var n=t;;){if(n.flags&16384){var s=n.updateQueue;if(s!==null&&(s=s.stores,s!==null))for(var a=0;a<s.length;a++){var c=s[a],u=c.getSnapshot;c=c.value;try{if(!yr(u(),c))return!1}catch{return!1}}}if(s=n.child,n.subtreeFlags&16384&&s!==null)s.return=n,n=s;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Lo(t,n){for(n&=~du,n&=~sl,t.suspendedLanes|=n,t.pingedLanes&=~n,t=t.expirationTimes;0<n;){var s=31-xn(n),a=1<<s;t[s]=-1,n&=~a}}function Hf(t){if((tt&6)!==0)throw Error(i(327));Ys();var n=Lt(t,0);if((n&1)===0)return Pn(t,ot()),null;var s=dl(t,n);if(t.tag!==0&&s===2){var a=En(t);a!==0&&(n=a,s=mu(t,a))}if(s===1)throw s=Ui,as(t,0),Lo(t,n),Pn(t,ot()),s;if(s===6)throw Error(i(345));return t.finishedWork=t.current.alternate,t.finishedLanes=n,ls(t,Tn,lo),Pn(t,ot()),null}function xu(t,n){var s=tt;tt|=1;try{return t(n)}finally{tt=s,tt===0&&(Ks=ot()+500,Oa&&Ro())}}function is(t){Mo!==null&&Mo.tag===0&&(tt&6)===0&&Ys();var n=tt;tt|=1;var s=tr.transition,a=Ge;try{if(tr.transition=null,Ge=1,t)return t()}finally{Ge=a,tr.transition=s,tt=n,(tt&6)===0&&Ro()}}function yu(){Bn=qs.current,ht(qs)}function as(t,n){t.finishedWork=null,t.finishedLanes=0;var s=t.timeoutHandle;if(s!==-1&&(t.timeoutHandle=-1,qg(s)),Ft!==null)for(s=Ft.return;s!==null;){var a=s;switch(Ec(a),a.tag){case 1:a=a.type.childContextTypes,a!=null&&za();break;case 3:Ws(),ht(Rn),ht(pn),Dc();break;case 5:Oc(a);break;case 4:Ws();break;case 13:ht(St);break;case 19:ht(St);break;case 10:Tc(a.type._context);break;case 22:case 23:yu()}s=s.return}if(en=t,Ft=t=Oo(t.current,null),on=Bn=n,Gt=0,Ui=null,du=sl=ss=0,Tn=Wi=null,ns!==null){for(n=0;n<ns.length;n++)if(s=ns[n],a=s.interleaved,a!==null){s.interleaved=null;var c=a.next,u=s.pending;if(u!==null){var f=u.next;u.next=c,a.next=f}s.pending=a}ns=null}return t}function Uf(t,n){do{var s=Ft;try{if(Ac(),Ka.current=Ja,Ya){for(var a=jt.memoizedState;a!==null;){var c=a.queue;c!==null&&(c.pending=null),a=a.next}Ya=!1}if(os=0,Zt=Vt=jt=null,Li=!1,Oi=0,uu.current=null,s===null||s.return===null){Gt=1,Ui=n,Ft=null;break}e:{var u=t,f=s.return,b=s,j=n;if(n=on,b.flags|=32768,j!==null&&typeof j=="object"&&typeof j.then=="function"){var z=j,te=b,ne=te.tag;if((te.mode&1)===0&&(ne===0||ne===11||ne===15)){var ee=te.alternate;ee?(te.updateQueue=ee.updateQueue,te.memoizedState=ee.memoizedState,te.lanes=ee.lanes):(te.updateQueue=null,te.memoizedState=null)}var we=hf(f);if(we!==null){we.flags&=-257,mf(we,f,b,u,n),we.mode&1&&ff(u,z,n),n=we,j=z;var _e=n.updateQueue;if(_e===null){var Ce=new Set;Ce.add(j),n.updateQueue=Ce}else _e.add(j);break e}else{if((n&1)===0){ff(u,z,n),bu();break e}j=Error(i(426))}}else if(xt&&b.mode&1){var It=hf(f);if(It!==null){(It.flags&65536)===0&&(It.flags|=256),mf(It,f,b,u,n),Rc(Vs(j,b));break e}}u=j=Vs(j,b),Gt!==4&&(Gt=2),Wi===null?Wi=[u]:Wi.push(u),u=f;do{switch(u.tag){case 3:u.flags|=65536,n&=-n,u.lanes|=n;var $=df(u,j,n);Lp(u,$);break e;case 1:b=j;var N=u.type,T=u.stateNode;if((u.flags&128)===0&&(typeof N.getDerivedStateFromError=="function"||T!==null&&typeof T.componentDidCatch=="function"&&(Po===null||!Po.has(T)))){u.flags|=65536,n&=-n,u.lanes|=n;var le=pf(u,b,n);Lp(u,le);break e}}u=u.return}while(u!==null)}Gf(s)}catch($e){n=$e,Ft===s&&s!==null&&(Ft=s=s.return);continue}break}while(!0)}function Wf(){var t=ol.current;return ol.current=Ja,t===null?Ja:t}function bu(){(Gt===0||Gt===3||Gt===2)&&(Gt=4),en===null||(ss&268435455)===0&&(sl&268435455)===0||Lo(en,on)}function dl(t,n){var s=tt;tt|=2;var a=Wf();(en!==t||on!==n)&&(lo=null,as(t,n));do try{yx();break}catch(c){Uf(t,c)}while(!0);if(Ac(),tt=s,ol.current=a,Ft!==null)throw Error(i(261));return en=null,on=0,Gt}function yx(){for(;Ft!==null;)Vf(Ft)}function bx(){for(;Ft!==null&&!Ln();)Vf(Ft)}function Vf(t){var n=Yf(t.alternate,t,Bn);t.memoizedProps=t.pendingProps,n===null?Gf(t):Ft=n,uu.current=null}function Gf(t){var n=t;do{var s=n.alternate;if(t=n.return,(n.flags&32768)===0){if(s=dx(s,n,Bn),s!==null){Ft=s;return}}else{if(s=px(s,n),s!==null){s.flags&=32767,Ft=s;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Gt=6,Ft=null;return}}if(n=n.sibling,n!==null){Ft=n;return}Ft=n=t}while(n!==null);Gt===0&&(Gt=5)}function ls(t,n,s){var a=Ge,c=tr.transition;try{tr.transition=null,Ge=1,vx(t,n,s,a)}finally{tr.transition=c,Ge=a}return null}function vx(t,n,s,a){do Ys();while(Mo!==null);if((tt&6)!==0)throw Error(i(327));s=t.finishedWork;var c=t.finishedLanes;if(s===null)return null;if(t.finishedWork=null,t.finishedLanes=0,s===t.current)throw Error(i(177));t.callbackNode=null,t.callbackPriority=0;var u=s.lanes|s.childLanes;if(qn(t,u),t===en&&(Ft=en=null,on=0),(s.subtreeFlags&2064)===0&&(s.flags&2064)===0||al||(al=!0,Qf(Wn,function(){return Ys(),null})),u=(s.flags&15990)!==0,(s.subtreeFlags&15990)!==0||u){u=tr.transition,tr.transition=null;var f=Ge;Ge=1;var b=tt;tt|=4,uu.current=null,hx(t,s),zf(s,t),Dg(bc),Ot=!!yc,bc=yc=null,t.current=s,mx(s),cn(),tt=b,Ge=f,tr.transition=u}else t.current=s;if(al&&(al=!1,Mo=t,ll=c),u=t.pendingLanes,u===0&&(Po=null),Vn(s.stateNode),Pn(t,ot()),n!==null)for(a=t.onRecoverableError,s=0;s<n.length;s++)c=n[s],a(c.value,{componentStack:c.stack,digest:c.digest});if(il)throw il=!1,t=fu,fu=null,t;return(ll&1)!==0&&t.tag!==0&&Ys(),u=t.pendingLanes,(u&1)!==0?t===hu?Vi++:(Vi=0,hu=t):Vi=0,Ro(),null}function Ys(){if(Mo!==null){var t=yo(ll),n=tr.transition,s=Ge;try{if(tr.transition=null,Ge=16>t?16:t,Mo===null)var a=!1;else{if(t=Mo,Mo=null,ll=0,(tt&6)!==0)throw Error(i(331));var c=tt;for(tt|=4,Ne=t.current;Ne!==null;){var u=Ne,f=u.child;if((Ne.flags&16)!==0){var b=u.deletions;if(b!==null){for(var j=0;j<b.length;j++){var z=b[j];for(Ne=z;Ne!==null;){var te=Ne;switch(te.tag){case 0:case 11:case 15:Hi(8,te,u)}var ne=te.child;if(ne!==null)ne.return=te,Ne=ne;else for(;Ne!==null;){te=Ne;var ee=te.sibling,we=te.return;if(If(te),te===z){Ne=null;break}if(ee!==null){ee.return=we,Ne=ee;break}Ne=we}}}var _e=u.alternate;if(_e!==null){var Ce=_e.child;if(Ce!==null){_e.child=null;do{var It=Ce.sibling;Ce.sibling=null,Ce=It}while(Ce!==null)}}Ne=u}}if((u.subtreeFlags&2064)!==0&&f!==null)f.return=u,Ne=f;else e:for(;Ne!==null;){if(u=Ne,(u.flags&2048)!==0)switch(u.tag){case 0:case 11:case 15:Hi(9,u,u.return)}var $=u.sibling;if($!==null){$.return=u.return,Ne=$;break e}Ne=u.return}}var N=t.current;for(Ne=N;Ne!==null;){f=Ne;var T=f.child;if((f.subtreeFlags&2064)!==0&&T!==null)T.return=f,Ne=T;else e:for(f=N;Ne!==null;){if(b=Ne,(b.flags&2048)!==0)try{switch(b.tag){case 0:case 11:case 15:rl(9,b)}}catch($e){Et(b,b.return,$e)}if(b===f){Ne=null;break e}var le=b.sibling;if(le!==null){le.return=b.return,Ne=le;break e}Ne=b.return}}if(tt=c,Ro(),zt&&typeof zt.onPostCommitFiberRoot=="function")try{zt.onPostCommitFiberRoot(Yr,t)}catch{}a=!0}return a}finally{Ge=s,tr.transition=n}}return!1}function qf(t,n,s){n=Vs(s,n),n=df(t,n,1),t=Ao(t,n,1),n=vn(),t!==null&&(Cn(t,1,n),Pn(t,n))}function Et(t,n,s){if(t.tag===3)qf(t,t,s);else for(;n!==null;){if(n.tag===3){qf(n,t,s);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Po===null||!Po.has(a))){t=Vs(s,t),t=pf(n,t,1),n=Ao(n,t,1),t=vn(),n!==null&&(Cn(n,1,t),Pn(n,t));break}}n=n.return}}function wx(t,n,s){var a=t.pingCache;a!==null&&a.delete(n),n=vn(),t.pingedLanes|=t.suspendedLanes&s,en===t&&(on&s)===s&&(Gt===4||Gt===3&&(on&130023424)===on&&500>ot()-pu?as(t,0):du|=s),Pn(t,n)}function Kf(t,n){n===0&&((t.mode&1)===0?n=1:(n=nt,nt<<=1,(nt&130023424)===0&&(nt=4194304)));var s=vn();t=so(t,n),t!==null&&(Cn(t,n,s),Pn(t,s))}function Sx(t){var n=t.memoizedState,s=0;n!==null&&(s=n.retryLane),Kf(t,s)}function jx(t,n){var s=0;switch(t.tag){case 13:var a=t.stateNode,c=t.memoizedState;c!==null&&(s=c.retryLane);break;case 19:a=t.stateNode;break;default:throw Error(i(314))}a!==null&&a.delete(n),Kf(t,s)}var Yf;Yf=function(t,n,s){if(t!==null)if(t.memoizedProps!==n.pendingProps||Rn.current)An=!0;else{if((t.lanes&s)===0&&(n.flags&128)===0)return An=!1,ux(t,n,s);An=(t.flags&131072)!==0}else An=!1,xt&&(n.flags&1048576)!==0&&Ep(n,Da,n.index);switch(n.lanes=0,n.tag){case 2:var a=n.type;tl(t,n),t=n.pendingProps;var c=Ls(n,pn.current);Us(n,s),c=Uc(null,n,a,t,c,s);var u=Wc();return n.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,In(a)?(u=!0,La(n)):u=!1,n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,zc(n),c.updater=Za,n.stateNode=c,c._reactInternals=n,Qc(n,a,t,s),n=eu(null,n,a,!0,u,s)):(n.tag=0,xt&&u&&_c(n),bn(null,n,c,s),n=n.child),n;case 16:a=n.elementType;e:{switch(tl(t,n),t=n.pendingProps,c=a._init,a=c(a._payload),n.type=a,c=n.tag=Nx(a),t=vr(a,t),c){case 0:n=Zc(null,n,a,t,s);break e;case 1:n=wf(null,n,a,t,s);break e;case 11:n=gf(null,n,a,t,s);break e;case 14:n=xf(null,n,a,vr(a.type,t),s);break e}throw Error(i(306,a,""))}return n;case 0:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:vr(a,c),Zc(t,n,a,c,s);case 1:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:vr(a,c),wf(t,n,a,c,s);case 3:e:{if(Sf(n),t===null)throw Error(i(387));a=n.pendingProps,u=n.memoizedState,c=u.element,zp(t,n),Ga(n,a,null,s);var f=n.memoizedState;if(a=f.element,u.isDehydrated)if(u={element:a,isDehydrated:!1,cache:f.cache,pendingSuspenseBoundaries:f.pendingSuspenseBoundaries,transitions:f.transitions},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){c=Vs(Error(i(423)),n),n=jf(t,n,a,s,c);break e}else if(a!==c){c=Vs(Error(i(424)),n),n=jf(t,n,a,s,c);break e}else for(Dn=Eo(n.stateNode.containerInfo.firstChild),Fn=n,xt=!0,br=null,s=Pp(n,null,a,s),n.child=s;s;)s.flags=s.flags&-3|4096,s=s.sibling;else{if(Ds(),a===c){n=ao(t,n,s);break e}bn(t,n,a,s)}n=n.child}return n;case 5:return Fp(n),t===null&&$c(n),a=n.type,c=n.pendingProps,u=t!==null?t.memoizedProps:null,f=c.children,vc(a,c)?f=null:u!==null&&vc(a,u)&&(n.flags|=32),vf(t,n),bn(t,n,f,s),n.child;case 6:return t===null&&$c(n),null;case 13:return kf(t,n,s);case 4:return Lc(n,n.stateNode.containerInfo),a=n.pendingProps,t===null?n.child=Bs(n,null,a,s):bn(t,n,a,s),n.child;case 11:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:vr(a,c),gf(t,n,a,c,s);case 7:return bn(t,n,n.pendingProps,s),n.child;case 8:return bn(t,n,n.pendingProps.children,s),n.child;case 12:return bn(t,n,n.pendingProps.children,s),n.child;case 10:e:{if(a=n.type._context,c=n.pendingProps,u=n.memoizedProps,f=c.value,dt(Ua,a._currentValue),a._currentValue=f,u!==null)if(yr(u.value,f)){if(u.children===c.children&&!Rn.current){n=ao(t,n,s);break e}}else for(u=n.child,u!==null&&(u.return=n);u!==null;){var b=u.dependencies;if(b!==null){f=u.child;for(var j=b.firstContext;j!==null;){if(j.context===a){if(u.tag===1){j=io(-1,s&-s),j.tag=2;var z=u.updateQueue;if(z!==null){z=z.shared;var te=z.pending;te===null?j.next=j:(j.next=te.next,te.next=j),z.pending=j}}u.lanes|=s,j=u.alternate,j!==null&&(j.lanes|=s),Pc(u.return,s,n),b.lanes|=s;break}j=j.next}}else if(u.tag===10)f=u.type===n.type?null:u.child;else if(u.tag===18){if(f=u.return,f===null)throw Error(i(341));f.lanes|=s,b=f.alternate,b!==null&&(b.lanes|=s),Pc(f,s,n),f=u.sibling}else f=u.child;if(f!==null)f.return=u;else for(f=u;f!==null;){if(f===n){f=null;break}if(u=f.sibling,u!==null){u.return=f.return,f=u;break}f=f.return}u=f}bn(t,n,c.children,s),n=n.child}return n;case 9:return c=n.type,a=n.pendingProps.children,Us(n,s),c=Zn(c),a=a(c),n.flags|=1,bn(t,n,a,s),n.child;case 14:return a=n.type,c=vr(a,n.pendingProps),c=vr(a.type,c),xf(t,n,a,c,s);case 15:return yf(t,n,n.type,n.pendingProps,s);case 17:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:vr(a,c),tl(t,n),n.tag=1,In(a)?(t=!0,La(n)):t=!1,Us(n,s),cf(n,a,c),Qc(n,a,c,s),eu(null,n,a,!0,t,s);case 19:return _f(t,n,s);case 22:return bf(t,n,s)}throw Error(i(156,n.tag))};function Qf(t,n){return ln(t,n)}function kx(t,n,s,a){this.tag=t,this.key=s,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function nr(t,n,s,a){return new kx(t,n,s,a)}function vu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Nx(t){if(typeof t=="function")return vu(t)?1:0;if(t!=null){if(t=t.$$typeof,t===be)return 11;if(t===ze)return 14}return 2}function Oo(t,n){var s=t.alternate;return s===null?(s=nr(t.tag,n,t.key,t.mode),s.elementType=t.elementType,s.type=t.type,s.stateNode=t.stateNode,s.alternate=t,t.alternate=s):(s.pendingProps=n,s.type=t.type,s.flags=0,s.subtreeFlags=0,s.deletions=null),s.flags=t.flags&14680064,s.childLanes=t.childLanes,s.lanes=t.lanes,s.child=t.child,s.memoizedProps=t.memoizedProps,s.memoizedState=t.memoizedState,s.updateQueue=t.updateQueue,n=t.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},s.sibling=t.sibling,s.index=t.index,s.ref=t.ref,s}function pl(t,n,s,a,c,u){var f=2;if(a=t,typeof t=="function")vu(t)&&(f=1);else if(typeof t=="string")f=5;else e:switch(t){case ie:return cs(s.children,c,u,n);case je:f=8,c|=8;break;case y:return t=nr(12,s,n,c|2),t.elementType=y,t.lanes=u,t;case F:return t=nr(13,s,n,c),t.elementType=F,t.lanes=u,t;case ae:return t=nr(19,s,n,c),t.elementType=ae,t.lanes=u,t;case Se:return fl(s,c,u,n);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Fe:f=10;break e;case ge:f=9;break e;case be:f=11;break e;case ze:f=14;break e;case Re:f=16,a=null;break e}throw Error(i(130,t==null?t:typeof t,""))}return n=nr(f,s,n,c),n.elementType=t,n.type=a,n.lanes=u,n}function cs(t,n,s,a){return t=nr(7,t,a,n),t.lanes=s,t}function fl(t,n,s,a){return t=nr(22,t,a,n),t.elementType=Se,t.lanes=s,t.stateNode={isHidden:!1},t}function wu(t,n,s){return t=nr(6,t,null,n),t.lanes=s,t}function Su(t,n,s){return n=nr(4,t.children!==null?t.children:[],t.key,n),n.lanes=s,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}function _x(t,n,s,a,c){this.tag=n,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=mr(0),this.expirationTimes=mr(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=mr(0),this.identifierPrefix=a,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function ju(t,n,s,a,c,u,f,b,j){return t=new _x(t,n,s,b,j),n===1?(n=1,u===!0&&(n|=8)):n=0,u=nr(3,null,null,n),t.current=u,u.stateNode=t,u.memoizedState={element:a,isDehydrated:s,cache:null,transitions:null,pendingSuspenseBoundaries:null},zc(u),t}function Ex(t,n,s){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:fe,key:a==null?null:""+a,children:t,containerInfo:n,implementation:s}}function Xf(t){if(!t)return $o;t=t._reactInternals;e:{if(J(t)!==t||t.tag!==1)throw Error(i(170));var n=t;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(In(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(i(171))}if(t.tag===1){var s=t.type;if(In(s))return kp(t,s,n)}return n}function Jf(t,n,s,a,c,u,f,b,j){return t=ju(s,a,!0,t,c,u,f,b,j),t.context=Xf(null),s=t.current,a=vn(),c=zo(s),u=io(a,c),u.callback=n??null,Ao(s,u,c),t.current.lanes=c,Cn(t,c,a),Pn(t,a),t}function hl(t,n,s,a){var c=n.current,u=vn(),f=zo(c);return s=Xf(s),n.context===null?n.context=s:n.pendingContext=s,n=io(u,f),n.payload={element:t},a=a===void 0?null:a,a!==null&&(n.callback=a),t=Ao(c,n,f),t!==null&&(jr(t,c,f,u),Va(t,c,f)),f}function ml(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Zf(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var s=t.retryLane;t.retryLane=s!==0&&s<n?s:n}}function ku(t,n){Zf(t,n),(t=t.alternate)&&Zf(t,n)}function Cx(){return null}var eh=typeof reportError=="function"?reportError:function(t){console.error(t)};function Nu(t){this._internalRoot=t}gl.prototype.render=Nu.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(i(409));hl(t,n,null,null)},gl.prototype.unmount=Nu.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;is(function(){hl(null,t,null,null)}),n[to]=null}};function gl(t){this._internalRoot=t}gl.prototype.unstable_scheduleHydration=function(t){if(t){var n=un();t={blockedOn:null,target:t,priority:n};for(var s=0;s<He.length&&n!==0&&n<He[s].priority;s++);He.splice(s,0,t),s===0&&_t(t)}};function _u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function xl(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function th(){}function $x(t,n,s,a,c){if(c){if(typeof a=="function"){var u=a;a=function(){var z=ml(f);u.call(z)}}var f=Jf(n,a,t,0,null,!1,!1,"",th);return t._reactRootContainer=f,t[to]=f.current,$i(t.nodeType===8?t.parentNode:t),is(),f}for(;c=t.lastChild;)t.removeChild(c);if(typeof a=="function"){var b=a;a=function(){var z=ml(j);b.call(z)}}var j=ju(t,0,!1,null,null,!1,!1,"",th);return t._reactRootContainer=j,t[to]=j.current,$i(t.nodeType===8?t.parentNode:t),is(function(){hl(n,j,s,a)}),j}function yl(t,n,s,a,c){var u=s._reactRootContainer;if(u){var f=u;if(typeof c=="function"){var b=c;c=function(){var j=ml(f);b.call(j)}}hl(n,f,t,c)}else f=$x(s,n,t,c,a);return ml(f)}Zr=function(t){switch(t.tag){case 3:var n=t.stateNode;if(n.current.memoizedState.isDehydrated){var s=hr(n.pendingLanes);s!==0&&(Jr(n,s|1),Pn(n,ot()),(tt&6)===0&&(Ks=ot()+500,Ro()))}break;case 13:is(function(){var a=so(t,1);if(a!==null){var c=vn();jr(a,t,1,c)}}),ku(t,1)}},Kn=function(t){if(t.tag===13){var n=so(t,134217728);if(n!==null){var s=vn();jr(n,t,134217728,s)}ku(t,134217728)}},bo=function(t){if(t.tag===13){var n=zo(t),s=so(t,n);if(s!==null){var a=vn();jr(s,t,n,a)}ku(t,n)}},un=function(){return Ge},Ko=function(t,n){var s=Ge;try{return Ge=t,n()}finally{Ge=s}},q=function(t,n,s){switch(n){case"input":if(Ye(t,s),n=s.name,s.type==="radio"&&n!=null){for(s=t;s.parentNode;)s=s.parentNode;for(s=s.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<s.length;n++){var a=s[n];if(a!==t&&a.form===t.form){var c=Ma(a);if(!c)throw Error(i(90));et(a),Ye(a,c)}}}break;case"textarea":kn(t,s);break;case"select":n=s.value,n!=null&&Ut(t,!!s.multiple,n,!1)}},cr=xu,Nn=is;var Rx={usingClientEntryPoint:!1,Events:[Ai,Ms,Ma,lr,qr,xu]},Gi={findFiberByHostInstance:Jo,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Ix={bundleType:Gi.bundleType,version:Gi.version,rendererPackageName:Gi.rendererPackageName,rendererConfig:Gi.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ue.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Mr(t),t===null?null:t.stateNode},findFiberByHostInstance:Gi.findFiberByHostInstance||Cx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var bl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!bl.isDisabled&&bl.supportsFiber)try{Yr=bl.inject(Ix),zt=bl}catch{}}return Mn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Rx,Mn.createPortal=function(t,n){var s=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_u(n))throw Error(i(200));return Ex(t,n,null,s)},Mn.createRoot=function(t,n){if(!_u(t))throw Error(i(299));var s=!1,a="",c=eh;return n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(c=n.onRecoverableError)),n=ju(t,1,!1,null,null,s,!1,a,c),t[to]=n.current,$i(t.nodeType===8?t.parentNode:t),new Nu(n)},Mn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(i(188)):(t=Object.keys(t).join(","),Error(i(268,t)));return t=Mr(n),t=t===null?null:t.stateNode,t},Mn.flushSync=function(t){return is(t)},Mn.hydrate=function(t,n,s){if(!xl(n))throw Error(i(200));return yl(null,t,n,!0,s)},Mn.hydrateRoot=function(t,n,s){if(!_u(t))throw Error(i(405));var a=s!=null&&s.hydratedSources||null,c=!1,u="",f=eh;if(s!=null&&(s.unstable_strictMode===!0&&(c=!0),s.identifierPrefix!==void 0&&(u=s.identifierPrefix),s.onRecoverableError!==void 0&&(f=s.onRecoverableError)),n=Jf(n,null,t,1,s??null,c,!1,u,f),t[to]=n.current,$i(t),a)for(t=0;t<a.length;t++)s=a[t],c=s._getVersion,c=c(s._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[s,c]:n.mutableSourceEagerHydrationData.push(s,c);return new gl(n)},Mn.render=function(t,n,s){if(!xl(n))throw Error(i(200));return yl(null,t,n,!1,s)},Mn.unmountComponentAtNode=function(t){if(!xl(t))throw Error(i(40));return t._reactRootContainer?(is(function(){yl(null,null,t,!1,function(){t._reactRootContainer=null,t[to]=null})}),!0):!1},Mn.unstable_batchedUpdates=xu,Mn.unstable_renderSubtreeIntoContainer=function(t,n,s,a){if(!xl(s))throw Error(i(200));if(t==null||t._reactInternals===void 0)throw Error(i(38));return yl(t,n,s,!1,a)},Mn.version="18.3.1-next-f1338f8080-20240426",Mn}var uh;function Hx(){if(uh)return $u.exports;uh=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(o){console.error(o)}}return e(),$u.exports=Bx(),$u.exports}var dh;function Ux(){if(dh)return vl;dh=1;var e=Hx();return vl.createRoot=e.createRoot,vl.hydrateRoot=e.hydrateRoot,vl}var Wx=Ux();const Vx="modulepreload",Gx=function(e){return"/"+e},ph={},ys=function(o,i,l){let d=Promise.resolve();if(i&&i.length>0){let m=function(B){return Promise.all(B.map(C=>Promise.resolve(C).then(I=>({status:"fulfilled",value:I}),I=>({status:"rejected",reason:I}))))};document.getElementsByTagName("link");const g=document.querySelector("meta[property=csp-nonce]"),x=(g==null?void 0:g.nonce)||(g==null?void 0:g.getAttribute("nonce"));d=m(i.map(B=>{if(B=Gx(B),B in ph)return;ph[B]=!0;const C=B.endsWith(".css"),I=C?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${B}"]${I}`))return;const L=document.createElement("link");if(L.rel=C?"stylesheet":Vx,C||(L.as="script"),L.crossOrigin="",L.href=B,x&&L.setAttribute("nonce",x),document.head.appendChild(L),C)return new Promise((Z,oe)=>{L.addEventListener("load",Z),L.addEventListener("error",()=>oe(new Error(`Unable to preload CSS for ${B}`)))})}))}function p(m){const g=new Event("vite:preloadError",{cancelable:!0});if(g.payload=m,window.dispatchEvent(g),!g.defaultPrevented)throw m}return d.then(m=>{for(const g of m||[])g.status==="rejected"&&p(g.reason);return o().catch(p)})};var mt="-ms-",ha="-moz-",st="-webkit-",km="comm",ec="rule",Ed="decl",qx="@import",Kx="@namespace",Nm="@keyframes",Yx="@layer",_m=Math.abs,Cd=String.fromCharCode,ad=Object.assign;function Qx(e,o){return qt(e,0)^45?(((o<<2^qt(e,0))<<2^qt(e,1))<<2^qt(e,2))<<2^qt(e,3):0}function Em(e){return e.trim()}function fo(e,o){return(e=o.exec(e))?e[0]:e}function We(e,o,i){return e.replace(o,i)}function Al(e,o,i){return e.indexOf(o,i)}function qt(e,o){return e.charCodeAt(o)|0}function gs(e,o,i){return e.slice(o,i)}function Nr(e){return e.length}function Cm(e){return e.length}function la(e,o){return o.push(e),e}function Xx(e,o){return e.map(o).join("")}function fh(e,o){return e.filter(function(i){return!fo(i,o)})}var tc=1,ui=1,$m=0,sr=0,Dt=0,fi="";function nc(e,o,i,l,d,p,m,g){return{value:e,root:o,parent:i,type:l,props:d,children:p,line:tc,column:ui,length:m,return:"",siblings:g}}function Do(e,o){return ad(nc("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},o)}function Qs(e){for(;e.root;)e=Do(e.root,{children:[e]});la(e,e.siblings)}function Jx(){return Dt}function Zx(){return Dt=sr>0?qt(fi,--sr):0,ui--,Dt===10&&(ui=1,tc--),Dt}function Cr(){return Dt=sr<$m?qt(fi,sr++):0,ui++,Dt===10&&(ui=1,tc++),Dt}function Ho(){return qt(fi,sr)}function Tl(){return sr}function rc(e,o){return gs(fi,e,o)}function xa(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function e0(e){return tc=ui=1,$m=Nr(fi=e),sr=0,[]}function t0(e){return fi="",e}function Au(e){return Em(rc(sr-1,ld(e===91?e+2:e===40?e+1:e)))}function n0(e){for(;(Dt=Ho())&&Dt<33;)Cr();return xa(e)>2||xa(Dt)>3?"":" "}function r0(e,o){for(;--o&&Cr()&&!(Dt<48||Dt>102||Dt>57&&Dt<65||Dt>70&&Dt<97););return rc(e,Tl()+(o<6&&Ho()==32&&Cr()==32))}function ld(e){for(;Cr();)switch(Dt){case e:return sr;case 34:case 39:e!==34&&e!==39&&ld(Dt);break;case 40:e===41&&ld(e);break;case 92:Cr();break}return sr}function o0(e,o){for(;Cr()&&e+Dt!==57;)if(e+Dt===84&&Ho()===47)break;return"/*"+rc(o,sr-1)+"*"+Cd(e===47?e:Cr())}function s0(e){for(;!xa(Ho());)Cr();return rc(e,sr)}function i0(e){return t0(Pl("",null,null,null,[""],e=e0(e),0,[0],e))}function Pl(e,o,i,l,d,p,m,g,x){for(var B=0,C=0,I=m,L=0,Z=0,oe=0,se=1,U=1,V=1,E=0,R="",ue=d,Y=p,fe=l,ie=R;U;)switch(oe=E,E=Cr()){case 40:if(oe!=108&&qt(ie,I-1)==58){Al(ie+=We(Au(E),"&","&\f"),"&\f",_m(B?g[B-1]:0))!=-1&&(V=-1);break}case 34:case 39:case 91:ie+=Au(E);break;case 9:case 10:case 13:case 32:ie+=n0(oe);break;case 92:ie+=r0(Tl()-1,7);continue;case 47:switch(Ho()){case 42:case 47:la(a0(o0(Cr(),Tl()),o,i,x),x),(xa(oe||1)==5||xa(Ho()||1)==5)&&Nr(ie)&&gs(ie,-1,void 0)!==" "&&(ie+=" ");break;default:ie+="/"}break;case 123*se:g[B++]=Nr(ie)*V;case 125*se:case 59:case 0:switch(E){case 0:case 125:U=0;case 59+C:V==-1&&(ie=We(ie,/\f/g,"")),Z>0&&(Nr(ie)-I||se===0&&oe===47)&&la(Z>32?mh(ie+";",l,i,I-1,x):mh(We(ie," ","")+";",l,i,I-2,x),x);break;case 59:ie+=";";default:if(la(fe=hh(ie,o,i,B,C,d,g,R,ue=[],Y=[],I,p),p),E===123)if(C===0)Pl(ie,o,fe,fe,ue,p,I,g,Y);else{switch(L){case 99:if(qt(ie,3)===110)break;case 108:if(qt(ie,2)===97)break;default:C=0;case 100:case 109:case 115:}C?Pl(e,fe,fe,l&&la(hh(e,fe,fe,0,0,d,g,R,d,ue=[],I,Y),Y),d,Y,I,g,l?ue:Y):Pl(ie,fe,fe,fe,[""],Y,0,g,Y)}}B=C=Z=0,se=V=1,R=ie="",I=m;break;case 58:I=1+Nr(ie),Z=oe;default:if(se<1){if(E==123)--se;else if(E==125&&se++==0&&Zx()==125)continue}switch(ie+=Cd(E),E*se){case 38:V=C>0?1:(ie+="\f",-1);break;case 44:g[B++]=(Nr(ie)-1)*V,V=1;break;case 64:Ho()===45&&(ie+=Au(Cr())),L=Ho(),C=I=Nr(R=ie+=s0(Tl())),E++;break;case 45:oe===45&&Nr(ie)==2&&(se=0)}}return p}function hh(e,o,i,l,d,p,m,g,x,B,C,I){for(var L=d-1,Z=d===0?p:[""],oe=Cm(Z),se=0,U=0,V=0;se<l;++se)for(var E=0,R=gs(e,L+1,L=_m(U=m[se])),ue=e;E<oe;++E)(ue=Em(U>0?Z[E]+" "+R:We(R,/&\f/g,Z[E])))&&(x[V++]=ue);return nc(e,o,i,d===0?ec:g,x,B,C,I)}function a0(e,o,i,l){return nc(e,o,i,km,Cd(Jx()),gs(e,2,-2),0,l)}function mh(e,o,i,l,d){return nc(e,o,i,Ed,gs(e,0,l),gs(e,l+1,-1),l,d)}function Rm(e,o,i){switch(Qx(e,o)){case 5103:return st+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return st+e+e;case 4855:return st+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return ha+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return st+e+ha+e+mt+e+e;case 5936:switch(qt(e,o+11)){case 114:return st+e+mt+We(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return st+e+mt+We(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return st+e+mt+We(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return st+e+mt+e+e;case 6165:return st+e+mt+"flex-"+e+e;case 5187:return st+e+We(e,/(\w+).+(:[^]+)/,st+"box-$1$2"+mt+"flex-$1$2")+e;case 5443:return st+e+mt+"flex-item-"+We(e,/flex-|-self/g,"")+(fo(e,/flex-|baseline/)?"":mt+"grid-row-"+We(e,/flex-|-self/g,""))+e;case 4675:return st+e+mt+"flex-line-pack"+We(e,/align-content|flex-|-self/g,"")+e;case 5548:return st+e+mt+We(e,"shrink","negative")+e;case 5292:return st+e+mt+We(e,"basis","preferred-size")+e;case 6060:return st+"box-"+We(e,"-grow","")+st+e+mt+We(e,"grow","positive")+e;case 4554:return st+We(e,/([^-])(transform)/g,"$1"+st+"$2")+e;case 6187:return We(We(We(e,/(zoom-|grab)/,st+"$1"),/(image-set)/,st+"$1"),e,"")+e;case 5495:case 3959:return We(e,/(image-set\([^]*)/,st+"$1$`$1");case 4968:return We(We(e,/(.+:)(flex-)?(.*)/,st+"box-pack:$3"+mt+"flex-pack:$3"),/space-between/,"justify")+st+e+e;case 4200:if(!fo(e,/flex-|baseline/))return mt+"grid-column-align"+gs(e,o)+e;break;case 2592:case 3360:return mt+We(e,"template-","")+e;case 4384:case 3616:return i&&i.some(function(l,d){return o=d,fo(l.props,/grid-\w+-end/)})?~Al(e+(i=i[o].value),"span",0)?e:mt+We(e,"-start","")+e+mt+"grid-row-span:"+(~Al(i,"span",0)?fo(i,/\d+/):+fo(i,/\d+/)-+fo(e,/\d+/))+";":mt+We(e,"-start","")+e;case 4896:case 4128:return i&&i.some(function(l){return fo(l.props,/grid-\w+-start/)})?e:mt+We(We(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return We(e,/(.+)-inline(.+)/,st+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Nr(e)-1-o>6)switch(qt(e,o+1)){case 109:if(qt(e,o+4)!==45)break;case 102:return We(e,/(.+:)(.+)-([^]+)/,"$1"+st+"$2-$3$1"+ha+(qt(e,o+3)==108?"$3":"$2-$3"))+e;case 115:return~Al(e,"stretch",0)?Rm(We(e,"stretch","fill-available"),o,i)+e:e}break;case 5152:case 5920:return We(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(l,d,p,m,g,x,B){return mt+d+":"+p+B+(m?mt+d+"-span:"+(g?x:+x-+p)+B:"")+e});case 4949:if(qt(e,o+6)===121)return We(e,":",":"+st)+e;break;case 6444:switch(qt(e,qt(e,14)===45?18:11)){case 120:return We(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+st+(qt(e,14)===45?"inline-":"")+"box$3$1"+st+"$2$3$1"+mt+"$2box$3")+e;case 100:return We(e,":",":"+mt)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return We(e,"scroll-","scroll-snap-")+e}return e}function Gl(e,o){for(var i="",l=0;l<e.length;l++)i+=o(e[l],l,e,o)||"";return i}function l0(e,o,i,l){switch(e.type){case Yx:if(e.children.length)break;case qx:case Kx:case Ed:return e.return=e.return||e.value;case km:return"";case Nm:return e.return=e.value+"{"+Gl(e.children,l)+"}";case ec:if(!Nr(e.value=e.props.join(",")))return""}return Nr(i=Gl(e.children,l))?e.return=e.value+"{"+i+"}":""}function c0(e){var o=Cm(e);return function(i,l,d,p){for(var m="",g=0;g<o;g++)m+=e[g](i,l,d,p)||"";return m}}function u0(e){return function(o){o.root||(o=o.return)&&e(o)}}function d0(e,o,i,l){if(e.length>-1&&!e.return)switch(e.type){case Ed:e.return=Rm(e.value,e.length,i);return;case Nm:return Gl([Do(e,{value:We(e.value,"@","@"+st)})],l);case ec:if(e.length)return Xx(i=e.props,function(d){switch(fo(d,l=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":Qs(Do(e,{props:[We(d,/:(read-\w+)/,":"+ha+"$1")]})),Qs(Do(e,{props:[d]})),ad(e,{props:fh(i,l)});break;case"::placeholder":Qs(Do(e,{props:[We(d,/:(plac\w+)/,":"+st+"input-$1")]})),Qs(Do(e,{props:[We(d,/:(plac\w+)/,":"+ha+"$1")]})),Qs(Do(e,{props:[We(d,/:(plac\w+)/,mt+"input-$1")]})),Qs(Do(e,{props:[d]})),ad(e,{props:fh(i,l)});break}return""})}}var ai={};function ho(e,...o){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${o.length>0?` Args: ${o.join(", ")}`:""}`)}var Tu,Pu;const di=typeof process<"u"&&ai!==void 0&&(ai.REACT_APP_SC_ATTR||ai.SC_ATTR)||"data-styled",Im="active",Am="data-styled-version",oc="6.6.0",$d=`/*!sc*/
`,ma=typeof window<"u"&&typeof document<"u";if(!Kt.createContext)throw ho(19);function gh(e){if(typeof process<"u"&&ai!==void 0){const o=ai[e];if(o!==void 0&&o!=="")return o!=="false"}}const p0=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(Pu=(Tu=gh("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&Tu!==void 0?Tu:gh("SC_DISABLE_SPEEDY"))!==null&&Pu!==void 0?Pu:typeof process<"u"&&ai!==void 0&&!1),Tm="sc-keyframes-",f0={};let Ml=new Map,ql=new Map,zl=1;const ca=e=>{if(Ml.has(e))return Ml.get(e);for(;ql.has(zl);)zl++;const o=zl++;return Ml.set(e,o),ql.set(o,e),o},h0=e=>ql.get(e),m0=(e,o)=>{zl=o+1,Ml.set(e,o),ql.set(o,e)},Rd=Object.freeze([]),pi=Object.freeze({});function Pm(e,o,i=pi){return e.theme!==i.theme&&e.theme||o||i.theme}const g0=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,x0=/(^-|-$)/g;function Mm(e){return e.replace(g0,"-").replace(x0,"")}const y0=/(a)(d)/gi,xh=e=>String.fromCharCode(e+(e>25?39:97));function Id(e){let o,i="";for(o=Math.abs(e);o>52;o=o/52|0)i=xh(o%52)+i;return(xh(o%52)+i).replace(y0,"$1-$2")}const cd=5381,hs=(e,o)=>{let i=o.length;for(;i;)e=33*e^o.charCodeAt(--i);return e},zm=e=>hs(cd,e);function Ad(e){return Id(zm(e)>>>0)}function b0(e){return e.displayName||e.name||"Component"}function ud(e){return typeof e=="string"&&!0}function v0(e){return ud(e)?`styled.${e}`:`Styled(${b0(e)})`}const Lm=Symbol.for("react.memo"),w0=Symbol.for("react.forward_ref"),S0={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},j0={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},Om={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},k0={[w0]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[Lm]:Om};function yh(e){return("type"in(o=e)&&o.type.$$typeof)===Lm?Om:"$$typeof"in e?k0[e.$$typeof]:S0;var o}const N0=Object.defineProperty,_0=Object.getOwnPropertyNames,E0=Object.getOwnPropertySymbols,C0=Object.getOwnPropertyDescriptor,$0=Object.getPrototypeOf,R0=Object.prototype;function Fm(e,o,i){if(typeof o!="string"){const l=$0(o);l&&l!==R0&&Fm(e,l,i);const d=_0(o).concat(E0(o)),p=yh(e),m=yh(o);for(let g=0;g<d.length;++g){const x=d[g];if(!(x in j0||i&&i[x]||m&&x in m||p&&x in p)){const B=C0(o,x);try{N0(e,x,B)}catch{}}}}return e}function hi(e){return typeof e=="function"}const I0=Symbol.for("react.forward_ref");function Td(e){return e!=null&&(typeof e=="object"||typeof e=="function")&&e.$$typeof===I0&&"styledComponentId"in e}function ua(e,o){return e&&o?e+" "+o:e||o||""}function Kl(e,o){return e.join("")}function ya(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function dd(e,o,i=!1){if(!i&&!ya(e)&&!Array.isArray(e))return o;if(Array.isArray(o))for(let l=0;l<o.length;l++)e[l]=dd(e[l],o[l]);else if(ya(o))for(const l in o)e[l]=dd(e[l],o[l]);return e}function Pd(e,o){Object.defineProperty(e,"toString",{value:o})}const A0=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let o=this._cIndex;if(e>this._cGroup)for(let i=this._cGroup;i<e;i++)o+=this.groupSizes[i];else for(let i=this._cGroup-1;i>=e;i--)o-=this.groupSizes[i];return this._cGroup=e,this._cIndex=o,o}insertRules(e,o){if(e>=this.groupSizes.length){const d=this.groupSizes,p=d.length;let m=p;for(;e>=m;)if(m<<=1,m<0)throw ho(16,`${e}`);this.groupSizes=new Uint32Array(m),this.groupSizes.set(d),this.length=m;for(let g=p;g<m;g++)this.groupSizes[g]=0}let i=this.indexOfGroup(e+1),l=0;for(let d=0,p=o.length;d<p;d++)this.tag.insertRule(i,o[d])&&(this.groupSizes[e]++,i++,l++);l>0&&this._cGroup>e&&(this._cIndex+=l)}clearGroup(e){if(e<this.length){const o=this.groupSizes[e],i=this.indexOfGroup(e),l=i+o;this.groupSizes[e]=0;for(let d=i;d<l;d++)this.tag.deleteRule(i);o>0&&this._cGroup>e&&(this._cIndex-=o)}}getGroup(e){let o="";if(e>=this.length||this.groupSizes[e]===0)return o;const i=this.groupSizes[e],l=this.indexOfGroup(e),d=l+i;for(let p=l;p<d;p++)o+=this.tag.getRule(p)+$d;return o}},T0=`style[${di}][${Am}="${oc}"]`,P0=new RegExp(`^${di}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),bh=e=>typeof ShadowRoot<"u"&&e instanceof ShadowRoot||"host"in e&&e.nodeType===11,pd=e=>{if(!e)return document;if(bh(e))return e;if("getRootNode"in e){const o=e.getRootNode();if(bh(o))return o}return document},M0=(e,o,i)=>{const l=i.split(",");let d;for(let p=0,m=l.length;p<m;p++)(d=l[p])&&e.registerName(o,d)},z0=(e,o)=>{var i;const l=((i=o.textContent)!==null&&i!==void 0?i:"").split($d),d=[];for(let p=0,m=l.length;p<m;p++){const g=l[p].trim();if(!g)continue;const x=g.match(P0);if(x){const B=0|parseInt(x[1],10),C=x[2];B!==0&&(m0(C,B),M0(e,C,x[3]),e.getTag().insertRules(B,d)),d.length=0}else d.push(g)}},Mu=e=>{const i=pd(e.options.target).querySelectorAll(T0);for(let l=0,d=i.length;l<d;l++){const p=i[l];p&&p.getAttribute(di)!==Im&&(z0(e,p),p.parentNode&&p.parentNode.removeChild(p))}};let Ki=!1;function L0(){if(Ki!==!1)return Ki;if(typeof document<"u"){const e=document.head.querySelector('meta[property="csp-nonce"]');if(e)return Ki=e.nonce||e.getAttribute("content")||void 0;const o=document.head.querySelector('meta[name="sc-nonce"]');if(o)return Ki=o.getAttribute("content")||void 0}return Ki=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const Dm=(e,o)=>{if(typeof document>"u")throw ho(20);const i=document.head,l=e||i,d=document.createElement("style"),p=(x=>{const B=Array.from(x.querySelectorAll(`style[${di}]`));return B[B.length-1]})(l),m=p!==void 0?p.nextSibling:null;d.setAttribute(di,Im),d.setAttribute(Am,oc);const g=o||L0();return g&&d.setAttribute("nonce",g),l.insertBefore(d,m),d},O0=class{constructor(e,o){this.element=Dm(e,o),this.element.appendChild(document.createTextNode("")),this.sheet=(i=>{var l;if(i.sheet)return i.sheet;const d=(l=i.getRootNode().styleSheets)!==null&&l!==void 0?l:document.styleSheets;for(let p=0,m=d.length;p<m;p++){const g=d[p];if(g.ownerNode===i)return g}throw ho(17)})(this.element),this.length=0}insertRule(e,o){try{return this.sheet.insertRule(o,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){const o=this.sheet.cssRules[e];return o&&o.cssText?o.cssText:""}},F0=class{constructor(e,o){this.element=Dm(e,o),this.nodes=this.element.childNodes,this.length=0}insertRule(e,o){if(e<=this.length&&e>=0){const i=document.createTextNode(o);return this.element.insertBefore(i,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:""}};let vh=ma;const D0={isServer:!ma,useCSSOMInjection:!p0};class va{static registerId(o){return ca(o)}constructor(o=pi,i={},l){this.options=Object.assign(Object.assign({},D0),o),this.gs=i,this.keyframeIds=new Set,this.names=new Map(l),this.server=!!o.isServer,!this.server&&ma&&vh&&(vh=!1,Mu(this)),Pd(this,()=>(d=>{const p=d.getTag(),{length:m}=p;let g="";for(let x=0;x<m;x++){const B=h0(x);if(B===void 0)continue;const C=d.names.get(B);if(C===void 0||!C.size)continue;const I=p.getGroup(x);if(I.length===0)continue;const L=di+".g"+x+'[id="'+B+'"]';let Z="";for(const oe of C)oe.length>0&&(Z+=oe+",");g+=I+L+'{content:"'+Z+'"}'+$d}return g})(this))}rehydrate(){!this.server&&ma&&Mu(this)}reconstructWithOptions(o,i=!0){const l=new va(Object.assign(Object.assign({},this.options),o),this.gs,i&&this.names||void 0);return l.keyframeIds=new Set(this.keyframeIds),!this.server&&ma&&o.target!==this.options.target&&pd(this.options.target)!==pd(o.target)&&Mu(l),l}allocateGSInstance(o){return this.gs[o]=(this.gs[o]||0)+1}getTag(){return this.tag||(this.tag=(o=(({useCSSOMInjection:i,target:l,nonce:d})=>i?new O0(l,d):new F0(l,d))(this.options),new A0(o)));var o}hasNameForId(o,i){var l,d;return(d=(l=this.names.get(o))===null||l===void 0?void 0:l.has(i))!==null&&d!==void 0&&d}registerName(o,i){ca(o),o.startsWith(Tm)&&this.keyframeIds.add(o);const l=this.names.get(o);l?l.add(i):this.names.set(o,new Set([i]))}insertRules(o,i,l){this.registerName(o,i),this.getTag().insertRules(ca(o),l)}clearNames(o){this.names.has(o)&&this.names.get(o).clear()}clearRules(o){this.getTag().clearGroup(ca(o)),this.clearNames(o)}clearTag(){this.tag=void 0}}const Bm=new WeakSet,B0={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function H0(e,o){return o==null||typeof o=="boolean"||o===""?"":typeof o!="number"||o===0||e in B0||e.startsWith("--")?String(o).trim():o+"px"}const fs=47;function wh(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let o="";for(let i=0;i<e.length;i++){const l=e.charCodeAt(i);o+=l>=65&&l<=90?"-"+String.fromCharCode(l+32):e[i]}return o.startsWith("ms-")?"-"+o:o}const Hm=Symbol.for("sc-keyframes");function U0(e){return typeof e=="object"&&e!==null&&Hm in e}function Um(e){return hi(e)&&!(e.prototype&&e.prototype.isReactComponent)}const Wm=e=>e==null||e===!1||e==="",W0=Symbol.for("react.client.reference");function Sh(e){return e.$$typeof===W0}function Vm(e,o){for(const i in e){const l=e[i];e.hasOwnProperty(i)&&!Wm(l)&&(Array.isArray(l)&&Bm.has(l)||hi(l)?o.push(wh(i)+":",l,";"):ya(l)?(o.push(i+" {"),Vm(l,o),o.push("}")):o.push(wh(i)+": "+H0(i,l)+";"))}}function Uo(e,o,i,l,d=[]){if(Wm(e))return d;const p=typeof e;if(p==="string")return d.push(e),d;if(p==="function"){if(Sh(e))return d;if(Um(e)&&o){const m=e(o);return Uo(m,o,i,l,d)}return d.push(e),d}if(Array.isArray(e)){for(let m=0;m<e.length;m++)Uo(e[m],o,i,l,d);return d}return Td(e)?(d.push(`.${e.styledComponentId}`),d):U0(e)?(i?(e.inject(i,l),d.push(e.getName(l))):d.push(e),d):Sh(e)?d:ya(e)?e.toString!==Object.prototype.toString?(d.push(e.toString()),d):(Vm(e,d),d):(d.push(e.toString()),d)}const V0=zm(oc);class G0{constructor(o,i,l){this.rules=o,this.componentId=i,this.baseHash=hs(V0,i),this.baseStyle=l,va.registerId(i)}generateAndInjectStyles(o,i,l){let d=this.baseStyle?this.baseStyle.generateAndInjectStyles(o,i,l):"";{let p="";for(let m=0;m<this.rules.length;m++){const g=this.rules[m];if(typeof g=="string")p+=g;else if(g)if(Um(g)){const x=g(o);typeof x=="string"?p+=x:x!=null&&x!==!1&&(p+=Kl(Uo(x,o,i,l)))}else p+=Kl(Uo(g,o,i,l))}if(p){this.dynamicNameCache||(this.dynamicNameCache=new Map);const m=l.hash?l.hash+p:p;let g=this.dynamicNameCache.get(m);if(!g){if(g=Id(hs(hs(this.baseHash,l.hash),p)>>>0),this.dynamicNameCache.size>=200){const x=this.dynamicNameCache.keys().next().value;x!==void 0&&this.dynamicNameCache.delete(x)}this.dynamicNameCache.set(m,g)}if(!i.hasNameForId(this.componentId,g)){const x=l(p,"."+g,void 0,this.componentId);i.insertRules(this.componentId,g,x)}d=ua(d,g)}}return d}}const q0=/&/g;function Gm(e,o){let i=0;for(;--o>=0&&e.charCodeAt(o)===92;)i++;return!(1&~i)}function zu(e){const o=e.length;let i="",l=0,d=0,p=0,m=!1,g=!1;for(let x=0;x<o;x++){const B=e.charCodeAt(x);if(p!==0||m||B!==fs||e.charCodeAt(x+1)!==42)if(m)B===42&&e.charCodeAt(x+1)===fs&&(m=!1,x++);else if(B!==34&&B!==39||Gm(e,x)){if(p===0)if(B===123)d++;else if(B===125){if(d--,d<0){g=!0;let C=x+1;for(;C<o;){const I=e.charCodeAt(C);if(I===59||I===10)break;C++}C<o&&e.charCodeAt(C)===59&&C++,d=0,x=C-1,l=C;continue}d===0&&(i+=e.substring(l,x+1),l=x+1)}else B===59&&d===0&&(i+=e.substring(l,x+1),l=x+1)}else p===0?p=B:p===B&&(p=0);else m=!0,x++}return g||d!==0||p!==0?(l<o&&d===0&&p===0&&(i+=e.substring(l)),i):e}function qm(e,o){const i=o+" ",l=","+i;for(let d=0;d<e.length;d++){const p=e[d];if(p.type==="rule"){p.value=(i+p.value).replaceAll(",",l);const m=p.props,g=[];for(let x=0;x<m.length;x++)g[x]=i+m[x];p.props=g}Array.isArray(p.children)&&p.type!=="@keyframes"&&qm(p.children,o)}return e}function K0({options:e=pi,plugins:o=Rd}=pi){let i,l,d;const p=(L,Z,oe)=>oe.startsWith(l)&&oe.endsWith(l)&&oe.replaceAll(l,"").length>0?`.${i}`:L,m=o.slice();m.push(L=>{L.type===ec&&L.value.includes("&")&&(d||(d=new RegExp(`\\${l}\\b`,"g")),L.props[0]=L.props[0].replace(q0,l).replace(d,p))}),e.prefix&&m.push(d0),m.push(l0);let g=[];const x=c0(m.concat(u0(L=>g.push(L)))),B=(L,Z="",oe="",se="&")=>{i=se,l=Z,d=void 0;const U=(function(E){const R=E.indexOf("//")!==-1,ue=E.indexOf("}")!==-1;if(!R&&!ue)return E;if(!R)return zu(E);const Y=E.length;let fe="",ie=0,je=0,y=0,Fe=0,ge=0,be=!1;for(;je<Y;){const F=E.charCodeAt(je);if(F!==34&&F!==39||Gm(E,je))if(y===0)if(F===fs&&je+1<Y&&E.charCodeAt(je+1)===42){for(je+=2;je+1<Y&&(E.charCodeAt(je)!==42||E.charCodeAt(je+1)!==fs);)je++;je+=2}else if(F!==40)if(F!==41)if(Fe>0)je++;else if(F===42&&je+1<Y&&E.charCodeAt(je+1)===fs)fe+=E.substring(ie,je),je+=2,ie=je,be=!0;else if(F===fs&&je+1<Y&&E.charCodeAt(je+1)===fs){for(fe+=E.substring(ie,je);je<Y&&E.charCodeAt(je)!==10;)je++;ie=je,be=!0}else F===123?ge++:F===125&&ge--,je++;else Fe>0&&Fe--,je++;else Fe++,je++;else je++;else y===0?y=F:y===F&&(y=0),je++}return be?(ie<Y&&(fe+=E.substring(ie)),ge===0?fe:zu(fe)):ge===0?E:zu(E)})(L);let V=i0(oe||Z?oe+" "+Z+" { "+U+" }":U);return e.namespace&&(V=qm(V,e.namespace)),g=[],Gl(V,x),g},C=e;let I=cd;for(let L=0;L<o.length;L++)o[L].name||ho(15),I=hs(I,o[L].name);return C!=null&&C.namespace&&(I=hs(I,C.namespace)),C!=null&&C.prefix&&(I=hs(I,"p")),B.hash=I!==cd?I.toString():"",B}const Y0=new va,fd=K0(),Km=Kt.createContext({shouldForwardProp:void 0,styleSheet:Y0,stylis:fd,stylisPlugins:void 0});Km.Consumer;function Ym(){return Kt.useContext(Km)}const ba=Kt.createContext(void 0);ba.Consumer;function Ll(e){const o=Kt.useContext(ba),i=Kt.useMemo(()=>(function(l,d){if(!l)throw ho(14);if(hi(l))return l(d);if(Array.isArray(l)||typeof l!="object")throw ho(8);return d?Object.assign(Object.assign({},d),l):l})(e.theme,o),[e.theme,o]);return e.children?Kt.createElement(ba.Provider,{value:i},e.children):null}const Lu={};function Q0(e,o){const i=typeof e!="string"?"sc":Mm(e);Lu[i]=(Lu[i]||0)+1;const l=i+"-"+Ad(oc+i+Lu[i]);return o?o+"-"+l:l}function X0(e,o,i){const l=Td(e),d=e,p=!ud(e),{attrs:m=Rd,componentId:g=Q0(o.displayName,o.parentComponentId),displayName:x=v0(e)}=o,B=o.displayName&&o.componentId?Mm(o.displayName)+"-"+o.componentId:o.componentId||g,C=l&&d.attrs?d.attrs.concat(m).filter(Boolean):m;let{shouldForwardProp:I}=o;if(l&&d.shouldForwardProp){const se=d.shouldForwardProp;if(o.shouldForwardProp){const U=o.shouldForwardProp;I=(V,E)=>se(V,E)&&U(V,E)}else I=se}const L=new G0(i,B,l?d.componentStyle:void 0);function Z(se,U){return(function(V,E,R){const{attrs:ue,componentStyle:Y,defaultProps:fe,foldedComponentIds:ie,styledComponentId:je,target:y}=V,Fe=Kt.useContext(ba),ge=Ym(),be=V.shouldForwardProp||ge.shouldForwardProp,F=Pm(E,Fe,fe)||pi,[ae,ze]=(function(S,D,ke){const he=Object.assign(Object.assign({},D),{className:void 0,theme:ke});let Me=null;const xe=S.length>1;for(let G=0;G<S.length;G++){const ce=S[G],Te=hi(ce)?ce(xe?Object.assign({},he):he):ce;for(const O in Te)O==="className"?he.className=ua(he.className,Te[O]):O==="style"?he.style=Object.assign(Object.assign({},he.style),Te[O]):Te[O]===void 0?O in he&&(he[O]!==void 0&&(Me||(Me=[])).push(O),he[O]=void 0):he[O]=Te[O]}return"className"in D&&typeof D.className=="string"&&(he.className=ua(he.className,D.className)),[he,Me]})(ue,E,F),Re=Y.generateAndInjectStyles(ae,ge.styleSheet,ge.stylis),Se=ae.as||y,A=ud(Se),W=(function(S,D,ke,he,Me,xe){const G={};for(const ce in S)ce[0]==="$"||ce==="as"||ce==="theme"&&S.theme===ke||(ce==="forwardedAs"?S.forwardedAs!==void 0&&(G.as=S.forwardedAs):S[ce]===void 0?ce==="className"||Me||xe!==null&&xe.indexOf(ce)!==-1||he&&!he(ce,D)||(G[ce]=void 0):he&&!he(ce,D)||(G[ce]=S[ce]));return G})(ae,Se,F,be,A,ze);let X=ua(ie,je);return Re&&(X+=" "+Re),ae.className&&(X+=" "+ae.className),W[A&&Se.includes("-")?"class":"className"]=X,R&&(W.ref=R),w.createElement(Se,W)})(oe,se,U)}Z.displayName=x;let oe=Kt.forwardRef(Z);return oe.attrs=C,oe.componentStyle=L,oe.displayName=x,oe.shouldForwardProp=I,oe.foldedComponentIds=l?ua(d.foldedComponentIds,d.styledComponentId):"",oe.styledComponentId=B,oe.target=l?d.target:e,Object.defineProperty(oe,"defaultProps",{get(){return this._foldedDefaultProps},set(se){this._foldedDefaultProps=l?(function(U,...V){for(const E of V)dd(U,E,!0);return U})({},d.defaultProps,se):se}}),Pd(oe,()=>`.${oe.styledComponentId}`),p&&Fm(oe,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),oe}var J0=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function jh(e,o){const i=[e[0]];for(let l=0,d=o.length;l<d;l+=1)i.push(o[l],e[l+1]);return i}const kh=e=>(Bm.add(e),e);function Md(e,...o){if(hi(e)||ya(e))return kh(Uo(jh(Rd,[e,...o])));const i=e;return o.length===0&&i.length===1&&typeof i[0]=="string"?Uo(i):kh(Uo(jh(i,o)))}function hd(e,o,i=pi){if(!o)throw ho(1,o);const l=(d,...p)=>e(o,i,Md(d,...p));return l.attrs=d=>hd(e,o,Object.assign(Object.assign({},i),{attrs:Array.prototype.concat(i.attrs,d).filter(Boolean)})),l.withConfig=d=>hd(e,o,Object.assign(Object.assign({},i),d)),l}const Qm=e=>hd(X0,e),_=Qm;J0.forEach(e=>{_[e]=Qm(e)});class Z0{constructor(o,i){this.instanceRules=new Map,this.rules=o,this.componentId=i,this.isStatic=(function(l){for(let d=0;d<l.length;d+=1){const p=l[d];if(hi(p)&&!Td(p))return!1}return!0})(o),va.registerId(this.componentId)}removeStyles(o,i){this.instanceRules.delete(o),this.rebuildGroup(i)}renderStyles(o,i,l,d){const p=this.componentId;if(this.isStatic){if(l.hasNameForId(p,p+o))this.instanceRules.has(o)||this.computeRules(o,i,l,d);else{const g=this.computeRules(o,i,l,d);l.insertRules(p,g.name,g.rules)}return}const m=this.instanceRules.get(o);if(this.computeRules(o,i,l,d),!l.server&&m){const g=m.rules,x=this.instanceRules.get(o).rules;if(g.length===x.length){let B=!0;for(let C=0;C<g.length;C++)if(g[C]!==x[C]){B=!1;break}if(B)return}}this.rebuildGroup(l)}computeRules(o,i,l,d){const p=Kl(Uo(this.rules,i,l,d)),m={name:this.componentId+o,rules:d(p,"")};return this.instanceRules.set(o,m),m}rebuildGroup(o){const i=this.componentId;o.clearRules(i);for(const l of this.instanceRules.values())o.insertRules(i,l.name,l.rules)}}function ey(e,...o){const i=Md(e,...o),l=`sc-global-${Ad(JSON.stringify(i))}`,d=new Z0(i,l),p=g=>{const x=Ym(),B=Kt.useContext(ba);let C;{const I=Kt.useRef(null);I.current===null&&(I.current=x.styleSheet.allocateGSInstance(l)),C=I.current}x.styleSheet.server&&m(C,g,x.styleSheet,B,x.stylis);{const I=d.isStatic?[C,x.styleSheet,d]:[C,g,x.styleSheet,B,x.stylis,d],L=Kt.useRef(d);Kt.useLayoutEffect(()=>{x.styleSheet.server||(L.current!==d&&(x.styleSheet.clearRules(l),L.current=d),m(C,g,x.styleSheet,B,x.stylis))},I),Kt.useLayoutEffect(()=>()=>{x.styleSheet.server||d.removeStyles(C,x.styleSheet)},[C,x.styleSheet,d])}return x.styleSheet.server&&d.instanceRules.delete(C),null};function m(g,x,B,C,I){if(d.isStatic)d.renderStyles(g,f0,B,I);else{const L=Object.assign(Object.assign({},x),{theme:Pm(x,C,p.defaultProps)});d.renderStyles(g,L,B,I)}}return Kt.memo(p)}var Xm;class ty{constructor(o,i){this[Xm]=!0,this.inject=(l,d=fd)=>{const p=this.getName(d);if(!l.hasNameForId(this.id,p)){const m=d(this.rules,p,"@keyframes");l.insertRules(this.id,p,m)}},this.name=o,this.id=Tm+o,this.rules=i,ca(this.id),Pd(this,()=>{throw ho(12,String(this.name))})}getName(o=fd){return o.hash?this.name+Id(+o.hash>>>0):this.name}}function wa(e,...o){const i=Kl(Md(e,...o)),l=Ad(i);return new ty(l,i)}Xm=Hm;const pe={colors:{bgCanvas:"#F4F5F2",bgSurface:"#FFFFFF",bgSurfaceSubtle:"#F6F7F4",bgSurfaceHover:"#EEF1EC",bgElevated:"#FFFFFF",bgGlassHeavy:"rgba(255, 255, 255, 0.96)",borderSubtle:"rgba(30, 36, 32, 0.09)",borderStrong:"rgba(30, 36, 32, 0.18)",textPrimary:"#1E2420",textSecondary:"#5B655F",textMuted:"#7B857F",brandPrimary:"#2D6A4F",brandPrimaryHover:"#23533D",brandPrimaryLight:"#52796B",brandPrimarySubtle:"rgba(45, 106, 79, 0.09)",accentMuted:"#3E5C52",status:{NORMAL:"#2D6A4F",WARNING:"#B45309",CRITICAL:"#C81E1E",OFFLINE:"#64748B"},statusBg:{NORMAL:"rgba(45, 106, 79, 0.10)",WARNING:"rgba(180, 83, 9, 0.10)",CRITICAL:"rgba(200, 30, 30, 0.09)",OFFLINE:"rgba(100, 116, 139, 0.11)"}},radius:{sm:"6px",md:"10px",lg:"12px",pill:"999px"},motion:{ease:"cubic-bezier(0.2, 0.8, 0.2, 1)",fast:"150ms",press:"90ms",panel:"200ms"},shadows:{sm:"0 1px 2px rgba(30, 36, 32, 0.04)",md:"0 6px 20px rgba(30, 36, 32, 0.07)",lg:"0 18px 44px rgba(30, 36, 32, 0.12)"},fonts:{sans:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",display:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",mono:"'JetBrains Mono', 'Consolas', monospace"}},ny={LOW:"Baixo",MEDIUM:"Médio",HIGH:"Alto"};function zd(e,o="2.3.0"){if(!e||typeof e!="string")return!1;const i=p=>{const m=String(p).match(/(\d+)\.(\d+)(?:\.(\d+))?/);return m?[Number(m[1]),Number(m[2]),Number(m[3]||0)]:null},l=i(e),d=i(o);if(!l||!d)return!1;for(let p=0;p<3;p+=1){if(l[p]<d[p])return!0;if(l[p]>d[p])return!1}return!1}const ry=/Ã[\u0080-\u00BF]|Â[\u0080-\u00BF]/;function de(e){if(!e||typeof e!="string")return e||"";if(!ry.test(e))return e;try{const o=new Uint8Array(e.length);for(let l=0;l<e.length;l++){const d=e.charCodeAt(l);if(d>255)return e;o[l]=d&255}const i=new TextDecoder("utf-8",{fatal:!1}).decode(o);if(!i.includes("�"))return i}catch{}return e.replace(/Ã“/g,"Ó").replace(/Ã§/g,"ç").replace(/Ã£/g,"ã").replace(/Ã¡/g,"á").replace(/Ã©/g,"é").replace(/Ã­/g,"í").replace(/Ã³/g,"ó").replace(/Ãº/g,"ú").replace(/Ã¢/g,"â").replace(/Ãª/g,"ê").replace(/Ã´/g,"ô").replace(/Ã‡/g,"Ç").replace(/Ãƒ/g,"Ã")}const Nh="pulso_rmm_chunk_reload_at",oy=15e3;function md(e){if(!e)return!1;const o=String((e==null?void 0:e.message)||e||"");return String((e==null?void 0:e.name)||"")==="ChunkLoadError"||/Failed to fetch dynamically imported module/i.test(o)||/Importing a module script failed/i.test(o)||/error loading dynamically imported module/i.test(o)||/Loading chunk [\w-]+ failed/i.test(o)||/Unable to preload CSS/i.test(o)}function Ld(){if(typeof window>"u")return!1;try{const e=Date.now(),o=Number(window.sessionStorage.getItem(Nh)||0);return o>0&&e-o<oy?!1:(window.sessionStorage.setItem(Nh,String(e)),window.location.reload(),!0)}catch{return!1}}function bs(e){return w.lazy(()=>e().catch(o=>{if(md(o)&&Ld())return new Promise(()=>{});throw o}))}function sy(){typeof window>"u"||window.addEventListener("vite:preloadError",e=>{var o;(o=e==null?void 0:e.preventDefault)==null||o.call(e),Ld()})}const Ol=ey`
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
`,Gr=Object.create(null);Gr.open="0";Gr.close="1";Gr.ping="2";Gr.pong="3";Gr.message="4";Gr.upgrade="5";Gr.noop="6";const Fl=Object.create(null);Object.keys(Gr).forEach(e=>{Fl[Gr[e]]=e});const gd={type:"error",data:"parser error"},Jm=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",Zm=typeof ArrayBuffer=="function",eg=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e&&e.buffer instanceof ArrayBuffer,Od=({type:e,data:o},i,l)=>Jm&&o instanceof Blob?i?l(o):_h(o,l):Zm&&(o instanceof ArrayBuffer||eg(o))?i?l(o):_h(new Blob([o]),l):l(Gr[e]+(o||"")),_h=(e,o)=>{const i=new FileReader;return i.onload=function(){const l=i.result.split(",")[1];o("b"+(l||""))},i.readAsDataURL(e)};function Eh(e){return e instanceof Uint8Array?e:e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}let Ou;function iy(e,o){if(Jm&&e.data instanceof Blob)return e.data.arrayBuffer().then(Eh).then(o);if(Zm&&(e.data instanceof ArrayBuffer||eg(e.data)))return o(Eh(e.data));Od(e,!1,i=>{Ou||(Ou=new TextEncoder),o(Ou.encode(i))})}const Ch="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",da=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let e=0;e<Ch.length;e++)da[Ch.charCodeAt(e)]=e;const ay=e=>{let o=e.length*.75,i=e.length,l,d=0,p,m,g,x;e[e.length-1]==="="&&(o--,e[e.length-2]==="="&&o--);const B=new ArrayBuffer(o),C=new Uint8Array(B);for(l=0;l<i;l+=4)p=da[e.charCodeAt(l)],m=da[e.charCodeAt(l+1)],g=da[e.charCodeAt(l+2)],x=da[e.charCodeAt(l+3)],C[d++]=p<<2|m>>4,C[d++]=(m&15)<<4|g>>2,C[d++]=(g&3)<<6|x&63;return B},ly=typeof ArrayBuffer=="function",Fd=(e,o)=>{if(typeof e!="string")return{type:"message",data:tg(e,o)};const i=e.charAt(0);return i==="b"?{type:"message",data:cy(e.substring(1),o)}:Fl[i]?e.length>1?{type:Fl[i],data:e.substring(1)}:{type:Fl[i]}:gd},cy=(e,o)=>{if(ly){const i=ay(e);return tg(i,o)}else return{base64:!0,data:e}},tg=(e,o)=>{switch(o){case"blob":return e instanceof Blob?e:new Blob([e]);case"arraybuffer":default:return e instanceof ArrayBuffer?e:e.buffer}},ng="",uy=(e,o)=>{const i=e.length,l=new Array(i);let d=0;e.forEach((p,m)=>{Od(p,!1,g=>{l[m]=g,++d===i&&o(l.join(ng))})})},dy=(e,o)=>{const i=e.split(ng),l=[];for(let d=0;d<i.length;d++){const p=Fd(i[d],o);if(l.push(p),p.type==="error")break}return l};function py(){return new TransformStream({transform(e,o){iy(e,i=>{const l=i.length;let d;if(l<126)d=new Uint8Array(1),new DataView(d.buffer).setUint8(0,l);else if(l<65536){d=new Uint8Array(3);const p=new DataView(d.buffer);p.setUint8(0,126),p.setUint16(1,l)}else{d=new Uint8Array(9);const p=new DataView(d.buffer);p.setUint8(0,127),p.setBigUint64(1,BigInt(l))}e.data&&typeof e.data!="string"&&(d[0]|=128),o.enqueue(d),o.enqueue(i)})}})}let Fu;function wl(e){return e.reduce((o,i)=>o+i.length,0)}function Sl(e,o){if(e[0].length===o)return e.shift();const i=new Uint8Array(o);let l=0;for(let d=0;d<o;d++)i[d]=e[0][l++],l===e[0].length&&(e.shift(),l=0);return e.length&&l<e[0].length&&(e[0]=e[0].slice(l)),i}function fy(e,o){Fu||(Fu=new TextDecoder);const i=[];let l=0,d=-1,p=!1;return new TransformStream({transform(m,g){for(i.push(m);;){if(l===0){if(wl(i)<1)break;const x=Sl(i,1);p=(x[0]&128)===128,d=x[0]&127,d<126?l=3:d===126?l=1:l=2}else if(l===1){if(wl(i)<2)break;const x=Sl(i,2);d=new DataView(x.buffer,x.byteOffset,x.length).getUint16(0),l=3}else if(l===2){if(wl(i)<8)break;const x=Sl(i,8),B=new DataView(x.buffer,x.byteOffset,x.length),C=B.getUint32(0);if(C>Math.pow(2,21)-1){g.enqueue(gd);break}d=C*Math.pow(2,32)+B.getUint32(4),l=3}else{if(wl(i)<d)break;const x=Sl(i,d);g.enqueue(Fd(p?x:Fu.decode(x),o)),l=0}if(d===0||d>e){g.enqueue(gd);break}}}})}const rg=4;function Bt(e){if(e)return hy(e)}function hy(e){for(var o in Bt.prototype)e[o]=Bt.prototype[o];return e}Bt.prototype.on=Bt.prototype.addEventListener=function(e,o){return this._callbacks=this._callbacks||{},(this._callbacks["$"+e]=this._callbacks["$"+e]||[]).push(o),this};Bt.prototype.once=function(e,o){function i(){this.off(e,i),o.apply(this,arguments)}return i.fn=o,this.on(e,i),this};Bt.prototype.off=Bt.prototype.removeListener=Bt.prototype.removeAllListeners=Bt.prototype.removeEventListener=function(e,o){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var i=this._callbacks["$"+e];if(!i)return this;if(arguments.length==1)return delete this._callbacks["$"+e],this;for(var l,d=0;d<i.length;d++)if(l=i[d],l===o||l.fn===o){i.splice(d,1);break}return i.length===0&&delete this._callbacks["$"+e],this};Bt.prototype.emit=function(e){this._callbacks=this._callbacks||{};for(var o=new Array(arguments.length-1),i=this._callbacks["$"+e],l=1;l<arguments.length;l++)o[l-1]=arguments[l];if(i){i=i.slice(0);for(var l=0,d=i.length;l<d;++l)i[l].apply(this,o)}return this};Bt.prototype.emitReserved=Bt.prototype.emit;Bt.prototype.listeners=function(e){return this._callbacks=this._callbacks||{},this._callbacks["$"+e]||[]};Bt.prototype.hasListeners=function(e){return!!this.listeners(e).length};const sc=typeof Promise=="function"&&typeof Promise.resolve=="function"?o=>Promise.resolve().then(o):(o,i)=>i(o,0),or=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),my="arraybuffer";function og(e,...o){return o.reduce((i,l)=>(e.hasOwnProperty(l)&&(i[l]=e[l]),i),{})}const gy=or.setTimeout,xy=or.clearTimeout;function ic(e,o){o.useNativeTimers?(e.setTimeoutFn=gy.bind(or),e.clearTimeoutFn=xy.bind(or)):(e.setTimeoutFn=or.setTimeout.bind(or),e.clearTimeoutFn=or.clearTimeout.bind(or))}const yy=1.33;function by(e){return typeof e=="string"?vy(e):Math.ceil((e.byteLength||e.size)*yy)}function vy(e){let o=0,i=0;for(let l=0,d=e.length;l<d;l++)o=e.charCodeAt(l),o<128?i+=1:o<2048?i+=2:o<55296||o>=57344?i+=3:(l++,i+=4);return i}function sg(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function wy(e){let o="";for(let i in e)e.hasOwnProperty(i)&&(o.length&&(o+="&"),o+=encodeURIComponent(i)+"="+encodeURIComponent(e[i]));return o}function Sy(e){let o={},i=e.split("&");for(let l=0,d=i.length;l<d;l++){let p=i[l].split("=");o[decodeURIComponent(p[0])]=decodeURIComponent(p[1])}return o}class jy extends Error{constructor(o,i,l){super(o),this.description=i,this.context=l,this.type="TransportError"}}class Dd extends Bt{constructor(o){super(),this.writable=!1,ic(this,o),this.opts=o,this.query=o.query,this.socket=o.socket,this.supportsBinary=!o.forceBase64}onError(o,i,l){return super.emitReserved("error",new jy(o,i,l)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(o){this.readyState==="open"&&this.write(o)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(o){const i=Fd(o,this.socket.binaryType);this.onPacket(i)}onPacket(o){super.emitReserved("packet",o)}onClose(o){this.readyState="closed",super.emitReserved("close",o)}pause(o){}createUri(o,i={}){return o+"://"+this._hostname()+this._port()+this.opts.path+this._query(i)}_hostname(){const o=this.opts.hostname;return o.indexOf(":")===-1?o:"["+o+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(o){const i=wy(o);return i.length?"?"+i:""}}class ky extends Dd{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(o){this.readyState="pausing";const i=()=>{this.readyState="paused",o()};if(this._polling||!this.writable){let l=0;this._polling&&(l++,this.once("pollComplete",function(){--l||i()})),this.writable||(l++,this.once("drain",function(){--l||i()}))}else i()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(o){const i=l=>{if(this.readyState==="opening"&&l.type==="open"&&this.onOpen(),l.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(l)};dy(o,this.socket.binaryType).forEach(i),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const o=()=>{this.write([{type:"close"}])};this.readyState==="open"?o():this.once("open",o)}write(o){this.writable=!1,uy(o,i=>{this.doWrite(i,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const o=this.opts.secure?"https":"http",i=this.query||{};return this.opts.timestampRequests!==!1&&(i[this.opts.timestampParam]=sg()),!this.supportsBinary&&!i.sid&&(i.b64=1),this.createUri(o,i)}}let ig=!1;try{ig=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const Ny=ig;function _y(){}class Ey extends ky{constructor(o){if(super(o),typeof location<"u"){const i=location.protocol==="https:";let l=location.port;l||(l=i?"443":"80"),this.xd=typeof location<"u"&&o.hostname!==location.hostname||l!==o.port}}doWrite(o,i){const l=this.request({method:"POST",data:o});l.on("success",i),l.on("error",(d,p)=>{this.onError("xhr post error",d,p)})}doPoll(){const o=this.request();o.on("data",this.onData.bind(this)),o.on("error",(i,l)=>{this.onError("xhr poll error",i,l)}),this.pollXhr=o}}class Vr extends Bt{constructor(o,i,l){super(),this.createRequest=o,ic(this,l),this._opts=l,this._method=l.method||"GET",this._uri=i,this._data=l.data!==void 0?l.data:null,this._create()}_create(){var o;const i=og(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");i.xdomain=!!this._opts.xd;const l=this._xhr=this.createRequest(i);try{l.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){l.setDisableHeaderCheck&&l.setDisableHeaderCheck(!0);for(let d in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(d)&&l.setRequestHeader(d,this._opts.extraHeaders[d])}}catch{}if(this._method==="POST")try{l.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{l.setRequestHeader("Accept","*/*")}catch{}(o=this._opts.cookieJar)===null||o===void 0||o.addCookies(l),"withCredentials"in l&&(l.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(l.timeout=this._opts.requestTimeout),l.onreadystatechange=()=>{var d;l.readyState===3&&((d=this._opts.cookieJar)===null||d===void 0||d.parseCookies(l.getResponseHeader("set-cookie"))),l.readyState===4&&(l.status===200||l.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof l.status=="number"?l.status:0)},0))},l.send(this._data)}catch(d){this.setTimeoutFn(()=>{this._onError(d)},0);return}typeof document<"u"&&(this._index=Vr.requestsCount++,Vr.requests[this._index]=this)}_onError(o){this.emitReserved("error",o,this._xhr),this._cleanup(!0)}_cleanup(o){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=_y,o)try{this._xhr.abort()}catch{}typeof document<"u"&&delete Vr.requests[this._index],this._xhr=null}}_onLoad(){const o=this._xhr.responseText;o!==null&&(this.emitReserved("data",o),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}Vr.requestsCount=0;Vr.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",$h);else if(typeof addEventListener=="function"){const e="onpagehide"in or?"pagehide":"unload";addEventListener(e,$h,!1)}}function $h(){for(let e in Vr.requests)Vr.requests.hasOwnProperty(e)&&Vr.requests[e].abort()}const Cy=(function(){const e=ag({xdomain:!1});return e&&e.responseType!==null})();class $y extends Ey{constructor(o){super(o);const i=o&&o.forceBase64;this.supportsBinary=Cy&&!i}request(o={}){return Object.assign(o,{xd:this.xd},this.opts),new Vr(ag,this.uri(),o)}}function ag(e){const o=e.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!o||Ny))return new XMLHttpRequest}catch{}if(!o)try{return new or[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const lg=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class Ry extends Dd{get name(){return"websocket"}doOpen(){const o=this.uri(),i=this.opts.protocols,l=lg?{}:og(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(l.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(o,i,l)}catch(d){return this.emitReserved("error",d)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=o=>this.onClose({description:"websocket connection closed",context:o}),this.ws.onmessage=o=>this.onData(o.data),this.ws.onerror=o=>this.onError("websocket error",o)}write(o){this.writable=!1;for(let i=0;i<o.length;i++){const l=o[i],d=i===o.length-1;Od(l,this.supportsBinary,p=>{try{this.doWrite(l,p)}catch{}d&&sc(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const o=this.opts.secure?"wss":"ws",i=this.query||{};return this.opts.timestampRequests&&(i[this.opts.timestampParam]=sg()),this.supportsBinary||(i.b64=1),this.createUri(o,i)}}const Du=or.WebSocket||or.MozWebSocket;class Iy extends Ry{createSocket(o,i,l){return lg?new Du(o,i,l):i?new Du(o,i):new Du(o)}doWrite(o,i){this.ws.send(i)}}class Ay extends Dd{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(o){return this.emitReserved("error",o)}this._transport.closed.then(()=>{this.onClose()}).catch(o=>{this.onError("webtransport error",o)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(o=>{const i=fy(Number.MAX_SAFE_INTEGER,this.socket.binaryType),l=o.readable.pipeThrough(i).getReader(),d=py();d.readable.pipeTo(o.writable),this._writer=d.writable.getWriter();const p=()=>{l.read().then(({done:g,value:x})=>{g||(this.onPacket(x),p())}).catch(g=>{})};p();const m={type:"open"};this.query.sid&&(m.data=`{"sid":"${this.query.sid}"}`),this._writer.write(m).then(()=>this.onOpen())})})}write(o){this.writable=!1;for(let i=0;i<o.length;i++){const l=o[i],d=i===o.length-1;this._writer.write(l).then(()=>{d&&sc(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var o;(o=this._transport)===null||o===void 0||o.close()}}const Ty={websocket:Iy,webtransport:Ay,polling:$y},Py=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,My=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function xd(e){if(e.length>8e3)throw"URI too long";const o=e,i=e.indexOf("["),l=e.indexOf("]");i!=-1&&l!=-1&&(e=e.substring(0,i)+e.substring(i,l).replace(/:/g,";")+e.substring(l,e.length));let d=Py.exec(e||""),p={},m=14;for(;m--;)p[My[m]]=d[m]||"";return i!=-1&&l!=-1&&(p.source=o,p.host=p.host.substring(1,p.host.length-1).replace(/;/g,":"),p.authority=p.authority.replace("[","").replace("]","").replace(/;/g,":"),p.ipv6uri=!0),p.pathNames=zy(p,p.path),p.queryKey=Ly(p,p.query),p}function zy(e,o){const i=/\/{2,9}/g,l=o.replace(i,"/").split("/");return(o.slice(0,1)=="/"||o.length===0)&&l.splice(0,1),o.slice(-1)=="/"&&l.splice(l.length-1,1),l}function Ly(e,o){const i={};return o.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(l,d,p){d&&(i[d]=p)}),i}const yd=typeof addEventListener=="function"&&typeof removeEventListener=="function",Dl=[];yd&&addEventListener("offline",()=>{Dl.forEach(e=>e())},!1);let cg=class oi extends Bt{constructor(o,i={}){var l,d;if(super(),this.binaryType=my,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,o&&typeof o=="object"&&(i=o,o=null),o){const p=xd(o);i.hostname=p.host,i.secure=p.protocol==="https"||p.protocol==="wss",i.port=p.port,p.query&&(i.query=p.query)}else i.host&&(i.hostname=xd(i.host).host);if(ic(this,i),this.secure=i.secure!=null?i.secure:typeof location<"u"&&location.protocol==="https:",i.hostname&&!i.port&&(i.port=this.secure?"443":"80"),this.hostname=i.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=i.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),i.transportImplementations&&i.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");i.transportImplementations||!((l=i.transports)===null||l===void 0)&&l.length&&typeof i.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((d=i.transportImplementations)!==null&&d!==void 0?d:i.transports).forEach(p=>{const m=p.prototype.name;this.transports.push(m),this._transportsByName[m]=p})):(this.transports=i.transports?[...i.transports]:["polling","websocket","webtransport"],this._transportsByName=Ty),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},i),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=Sy(this.opts.query)),yd&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},Dl.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(o){const i=Object.assign({},this.opts.query);i.EIO=rg,i.transport=o,this.id&&(i.sid=this.id);const l=Object.assign({},this.opts,{query:i,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[o]);return new this._transportsByName[o](l)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const o=this.opts.rememberUpgrade&&oi.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const i=this.createTransport(o);i.open(),this.setTransport(i)}setTransport(o){this.transport&&this.transport.removeAllListeners(),this.transport=o,o.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",i=>this._onClose("transport close",i))}_probe(o){let i=this.createTransport(o),l=!1;oi.priorWebsocketSuccess=!1;const d=()=>{l||(i.send([{type:"ping",data:"probe"}]),i.once("packet",I=>{if(!l)if(I.type==="pong"&&I.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",i),!i)return;oi.priorWebsocketSuccess=i.name==="websocket",this.transport.pause(()=>{l||this.readyState!=="closed"&&(C(),this.setTransport(i),i.send([{type:"upgrade"}]),this.emitReserved("upgrade",i),i=null,this.upgrading=!1,this.flush())})}else{const L=new Error("probe error");L.transport=i.name,this.emitReserved("upgradeError",L)}}))};function p(){l||(l=!0,C(),i.close(),i=null)}const m=I=>{const L=new Error("probe error: "+I);L.transport=i.name,p(),this.emitReserved("upgradeError",L)};function g(){m("transport closed")}function x(){m("socket closed")}function B(I){i&&I.name!==i.name&&p()}const C=()=>{i.removeListener("open",d),i.removeListener("error",m),i.removeListener("close",g),this.off("close",x),this.off("upgrading",B)};i.once("open",d),i.once("error",m),i.once("close",g),this.once("close",x),this.once("upgrading",B),this._upgrades.indexOf("webtransport")!==-1&&o!=="webtransport"?this.setTimeoutFn(()=>{l||i.open()},200):i.open()}onOpen(){if(this.readyState="open",oi.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let o=0;o<this._upgrades.length;o++)this._probe(this._upgrades[o])}_onPacket(o){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",o),this.emitReserved("heartbeat"),o.type){case"open":this.onHandshake(JSON.parse(o.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const i=new Error("server error");i.code=o.data,this._onError(i);break;case"message":this.emitReserved("data",o.data),this.emitReserved("message",o.data);break}}onHandshake(o){this.emitReserved("handshake",o),this.id=o.sid,this.transport.query.sid=o.sid,this._upgrades=this._filterUpgrades(o.upgrades),this._pingInterval=o.pingInterval,this._pingTimeout=o.pingTimeout,this._maxPayload=o.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const o=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+o,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},o),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const o=this._getWritablePackets();this.transport.send(o),this._prevBufferLen=o.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let i=1;for(let l=0;l<this.writeBuffer.length;l++){const d=this.writeBuffer[l].data;if(d&&(i+=by(d)),l>0&&i>this._maxPayload)return this.writeBuffer.slice(0,l);i+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const o=Date.now()>this._pingTimeoutTime;return o&&(this._pingTimeoutTime=0,sc(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),o}write(o,i,l){return this._sendPacket("message",o,i,l),this}send(o,i,l){return this._sendPacket("message",o,i,l),this}_sendPacket(o,i,l,d){if(typeof i=="function"&&(d=i,i=void 0),typeof l=="function"&&(d=l,l=null),this.readyState==="closing"||this.readyState==="closed")return;l=l||{},l.compress=l.compress!==!1;const p={type:o,data:i,options:l};this.emitReserved("packetCreate",p),this.writeBuffer.push(p),d&&this.once("flush",d),this.flush()}close(){const o=()=>{this._onClose("forced close"),this.transport.close()},i=()=>{this.off("upgrade",i),this.off("upgradeError",i),o()},l=()=>{this.once("upgrade",i),this.once("upgradeError",i)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?l():o()}):this.upgrading?l():o()),this}_onError(o){if(oi.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",o),this._onClose("transport error",o)}_onClose(o,i){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),yd&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const l=Dl.indexOf(this._offlineEventListener);l!==-1&&Dl.splice(l,1)}this.readyState="closed",this.id=null,this.emitReserved("close",o,i),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(o){const i=[];for(let l=0;l<o.length;l++)~this.transports.indexOf(o[l])&&i.push(o[l]);return i}};cg.protocol=rg;function Oy(e,o="",i){let l=e;i=i||typeof location<"u"&&location,e==null&&(e=i.protocol+"//"+i.host),typeof e=="string"&&(e.charAt(0)==="/"&&(e.charAt(1)==="/"?e=i.protocol+e:e=i.host+e),/^(https?|wss?):\/\//.test(e)||(typeof i<"u"?e=i.protocol+"//"+e:e="https://"+e),l=xd(e)),l.port||(/^(http|ws)$/.test(l.protocol)?l.port="80":/^(http|ws)s$/.test(l.protocol)&&(l.port="443")),l.path=l.path||"/";const p=l.host.indexOf(":")!==-1?"["+l.host+"]":l.host;return l.id=l.protocol+"://"+p+":"+l.port+o,l.href=l.protocol+"://"+p+(i&&i.port===l.port?"":":"+l.port),l}const Fy=typeof ArrayBuffer=="function",Dy=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e.buffer instanceof ArrayBuffer,ug=Object.prototype.toString,By=typeof Blob=="function"||typeof Blob<"u"&&ug.call(Blob)==="[object BlobConstructor]",Hy=typeof File=="function"||typeof File<"u"&&ug.call(File)==="[object FileConstructor]";function Bd(e){return Fy&&(e instanceof ArrayBuffer||Dy(e))||By&&e instanceof Blob||Hy&&e instanceof File}function Bl(e,o){if(!e||typeof e!="object")return!1;if(Array.isArray(e)){for(let i=0,l=e.length;i<l;i++)if(Bl(e[i]))return!0;return!1}if(Bd(e))return!0;if(e.toJSON&&typeof e.toJSON=="function"&&arguments.length===1)return Bl(e.toJSON(),!0);for(const i in e)if(Object.prototype.hasOwnProperty.call(e,i)&&Bl(e[i]))return!0;return!1}function Uy(e){const o=[],i=e.data,l=e;return l.data=Hl(i,o),l.attachments=o.length,{packet:l,buffers:o}}function Hl(e,o,i){if(!e)return e;if(Bd(e)){const l={_placeholder:!0,num:o.length};return o.push(e),l}else if(Array.isArray(e)){const l=new Array(e.length);for(let d=0;d<e.length;d++)l[d]=Hl(e[d],o);return l}else if(typeof e=="object"&&!(e instanceof Date)){if(e.toJSON&&typeof e.toJSON=="function"&&!i)return Hl(e.toJSON(),o,!0);const l={};for(const d in e)Object.prototype.hasOwnProperty.call(e,d)&&(l[d]=Hl(e[d],o));return l}return e}function Wy(e,o){return e.data=bd(e.data,o),delete e.attachments,e}function bd(e,o){if(!e)return e;if(e&&e._placeholder===!0){if(typeof e.num=="number"&&e.num>=0&&e.num<o.length)return o[e.num];throw new Error("illegal attachments")}else if(Array.isArray(e))for(let i=0;i<e.length;i++)e[i]=bd(e[i],o);else if(typeof e=="object")for(const i in e)Object.prototype.hasOwnProperty.call(e,i)&&(e[i]=bd(e[i],o));return e}const Vy=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var Ze;(function(e){e[e.CONNECT=0]="CONNECT",e[e.DISCONNECT=1]="DISCONNECT",e[e.EVENT=2]="EVENT",e[e.ACK=3]="ACK",e[e.CONNECT_ERROR=4]="CONNECT_ERROR",e[e.BINARY_EVENT=5]="BINARY_EVENT",e[e.BINARY_ACK=6]="BINARY_ACK"})(Ze||(Ze={}));class Gy{constructor(o){this.replacer=o}encode(o){return(o.type===Ze.EVENT||o.type===Ze.ACK)&&Bl(o)?this.encodeAsBinary({type:o.type===Ze.EVENT?Ze.BINARY_EVENT:Ze.BINARY_ACK,nsp:o.nsp,data:o.data,id:o.id}):[this.encodeAsString(o)]}encodeAsString(o){let i=""+o.type;return(o.type===Ze.BINARY_EVENT||o.type===Ze.BINARY_ACK)&&(i+=o.attachments+"-"),o.nsp&&o.nsp!=="/"&&(i+=o.nsp+","),o.id!=null&&(i+=o.id),o.data!=null&&(i+=JSON.stringify(o.data,this.replacer)),i}encodeAsBinary(o){const i=Uy(o),l=this.encodeAsString(i.packet),d=i.buffers;return d.unshift(l),d}}class Hd extends Bt{constructor(o){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof o=="function"?{reviver:o}:o)}add(o){let i;if(typeof o=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");i=this.decodeString(o);const l=i.type===Ze.BINARY_EVENT;l||i.type===Ze.BINARY_ACK?(i.type=l?Ze.EVENT:Ze.ACK,this.reconstructor=new qy(i)):super.emitReserved("decoded",i)}else if(Bd(o)||o.base64)if(this.reconstructor)i=this.reconstructor.takeBinaryData(o),i&&(this.reconstructor=null,super.emitReserved("decoded",i));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+o)}decodeString(o){let i=0;const l={type:Number(o.charAt(0))};if(Ze[l.type]===void 0)throw new Error("unknown packet type "+l.type);if(l.type===Ze.BINARY_EVENT||l.type===Ze.BINARY_ACK){const p=i+1;for(;o.charAt(++i)!=="-"&&i!=o.length;);const m=o.substring(p,i);if(m!=Number(m)||o.charAt(i)!=="-")throw new Error("Illegal attachments");const g=Number(m);if(!Ky(g)||g<1)throw new Error("Illegal attachments");if(g>this.opts.maxAttachments)throw new Error("too many attachments");l.attachments=g}if(o.charAt(i+1)==="/"){const p=i+1;for(;++i&&!(o.charAt(i)===","||i===o.length););l.nsp=o.substring(p,i)}else l.nsp="/";const d=o.charAt(i+1);if(d!==""&&Number(d)==d){const p=i+1;for(;++i;){const m=o.charAt(i);if(m==null||Number(m)!=m){--i;break}if(i===o.length)break}l.id=Number(o.substring(p,i+1))}if(o.charAt(++i)){const p=this.tryParse(o.substr(i));if(Hd.isPayloadValid(l.type,p))l.data=p;else throw new Error("invalid payload")}return l}tryParse(o){try{return JSON.parse(o,this.opts.reviver)}catch{return!1}}static isPayloadValid(o,i){switch(o){case Ze.CONNECT:return Rh(i);case Ze.DISCONNECT:return i===void 0;case Ze.CONNECT_ERROR:return typeof i=="string"||Rh(i);case Ze.EVENT:case Ze.BINARY_EVENT:return Array.isArray(i)&&(typeof i[0]=="number"||typeof i[0]=="string"&&Vy.indexOf(i[0])===-1);case Ze.ACK:case Ze.BINARY_ACK:return Array.isArray(i)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class qy{constructor(o){this.packet=o,this.buffers=[],this.reconPack=o}takeBinaryData(o){if(this.buffers.push(o),this.buffers.length===this.reconPack.attachments){const i=Wy(this.reconPack,this.buffers);return this.finishedReconstruction(),i}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const Ky=Number.isInteger||function(e){return typeof e=="number"&&isFinite(e)&&Math.floor(e)===e};function Rh(e){return Object.prototype.toString.call(e)==="[object Object]"}const Yy=Object.freeze(Object.defineProperty({__proto__:null,Decoder:Hd,Encoder:Gy,get PacketType(){return Ze}},Symbol.toStringTag,{value:"Module"}));function _r(e,o,i){return e.on(o,i),function(){e.off(o,i)}}const Qy=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class dg extends Bt{constructor(o,i,l){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=o,this.nsp=i,l&&l.auth&&(this.auth=l.auth),this._opts=Object.assign({},l),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const o=this.io;this.subs=[_r(o,"open",this.onopen.bind(this)),_r(o,"packet",this.onpacket.bind(this)),_r(o,"error",this.onerror.bind(this)),_r(o,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...o){return o.unshift("message"),this.emit.apply(this,o),this}emit(o,...i){var l,d,p;if(Qy.hasOwnProperty(o))throw new Error('"'+o.toString()+'" is a reserved event name');if(i.unshift(o),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(i),this;const m={type:Ze.EVENT,data:i};if(m.options={},m.options.compress=this.flags.compress!==!1,typeof i[i.length-1]=="function"){const C=this.ids++,I=i.pop();this._registerAckCallback(C,I),m.id=C}const g=(d=(l=this.io.engine)===null||l===void 0?void 0:l.transport)===null||d===void 0?void 0:d.writable,x=this.connected&&!(!((p=this.io.engine)===null||p===void 0)&&p._hasPingExpired());return this.flags.volatile&&!g||(x?(this.notifyOutgoingListeners(m),this.packet(m)):this.sendBuffer.push(m)),this.flags={},this}_registerAckCallback(o,i){var l;const d=(l=this.flags.timeout)!==null&&l!==void 0?l:this._opts.ackTimeout;if(d===void 0){this.acks[o]=i;return}const p=this.io.setTimeoutFn(()=>{delete this.acks[o];for(let g=0;g<this.sendBuffer.length;g++)this.sendBuffer[g].id===o&&this.sendBuffer.splice(g,1);i.call(this,new Error("operation has timed out"))},d),m=(...g)=>{this.io.clearTimeoutFn(p),i.apply(this,g)};m.withError=!0,this.acks[o]=m}emitWithAck(o,...i){return new Promise((l,d)=>{const p=(m,g)=>m?d(m):l(g);p.withError=!0,i.push(p),this.emit(o,...i)})}_addToQueue(o){let i;typeof o[o.length-1]=="function"&&(i=o.pop());const l={id:this._queueSeq++,tryCount:0,pending:!1,args:o,flags:Object.assign({fromQueue:!0},this.flags)};o.push((d,...p)=>(this._queue[0],d!==null?l.tryCount>this._opts.retries&&(this._queue.shift(),i&&i(d)):(this._queue.shift(),i&&i(null,...p)),l.pending=!1,this._drainQueue())),this._queue.push(l),this._drainQueue()}_drainQueue(o=!1){if(!this.connected||this._queue.length===0)return;const i=this._queue[0];i.pending&&!o||(i.pending=!0,i.tryCount++,this.flags=i.flags,this.emit.apply(this,i.args))}packet(o){o.nsp=this.nsp,this.io._packet(o)}onopen(){typeof this.auth=="function"?this.auth(o=>{this._sendConnectPacket(o)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(o){this.packet({type:Ze.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},o):o})}onerror(o){this.connected||this.emitReserved("connect_error",o)}onclose(o,i){this.connected=!1,delete this.id,this.emitReserved("disconnect",o,i),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(o=>{if(!this.sendBuffer.some(l=>String(l.id)===o)){const l=this.acks[o];delete this.acks[o],l.withError&&l.call(this,new Error("socket has been disconnected"))}})}onpacket(o){if(o.nsp===this.nsp)switch(o.type){case Ze.CONNECT:o.data&&o.data.sid?this.onconnect(o.data.sid,o.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case Ze.EVENT:case Ze.BINARY_EVENT:this.onevent(o);break;case Ze.ACK:case Ze.BINARY_ACK:this.onack(o);break;case Ze.DISCONNECT:this.ondisconnect();break;case Ze.CONNECT_ERROR:this.destroy();const l=new Error(o.data.message);l.data=o.data.data,this.emitReserved("connect_error",l);break}}onevent(o){const i=o.data||[];o.id!=null&&i.push(this.ack(o.id)),this.connected?this.emitEvent(i):this.receiveBuffer.push(Object.freeze(i))}emitEvent(o){if(this._anyListeners&&this._anyListeners.length){const i=this._anyListeners.slice();for(const l of i)l.apply(this,o)}super.emit.apply(this,o),this._pid&&o.length&&typeof o[o.length-1]=="string"&&(this._lastOffset=o[o.length-1])}ack(o){const i=this;let l=!1;return function(...d){l||(l=!0,i.packet({type:Ze.ACK,id:o,data:d}))}}onack(o){const i=this.acks[o.id];typeof i=="function"&&(delete this.acks[o.id],i.withError&&o.data.unshift(null),i.apply(this,o.data))}onconnect(o,i){this.id=o,this.recovered=i&&this._pid===i,this._pid=i,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(o=>this.emitEvent(o)),this.receiveBuffer=[],this.sendBuffer.forEach(o=>{this.notifyOutgoingListeners(o),this.packet(o)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(o=>o()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:Ze.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(o){return this.flags.compress=o,this}get volatile(){return this.flags.volatile=!0,this}timeout(o){return this.flags.timeout=o,this}onAny(o){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(o),this}prependAny(o){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(o),this}offAny(o){if(!this._anyListeners)return this;if(o){const i=this._anyListeners;for(let l=0;l<i.length;l++)if(o===i[l])return i.splice(l,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(o){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(o),this}prependAnyOutgoing(o){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(o),this}offAnyOutgoing(o){if(!this._anyOutgoingListeners)return this;if(o){const i=this._anyOutgoingListeners;for(let l=0;l<i.length;l++)if(o===i[l])return i.splice(l,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(o){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const i=this._anyOutgoingListeners.slice();for(const l of i)l.apply(this,o.data)}}}function mi(e){e=e||{},this.ms=e.min||100,this.max=e.max||1e4,this.factor=e.factor||2,this.jitter=e.jitter>0&&e.jitter<=1?e.jitter:0,this.attempts=0}mi.prototype.duration=function(){var e=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var o=Math.random(),i=Math.floor(o*this.jitter*e);e=(Math.floor(o*10)&1)==0?e-i:e+i}return Math.min(e,this.max)|0};mi.prototype.reset=function(){this.attempts=0};mi.prototype.setMin=function(e){this.ms=e};mi.prototype.setMax=function(e){this.max=e};mi.prototype.setJitter=function(e){this.jitter=e};class vd extends Bt{constructor(o,i){var l;super(),this.nsps={},this.subs=[],o&&typeof o=="object"&&(i=o,o=void 0),i=i||{},i.path=i.path||"/socket.io",this.opts=i,ic(this,i),this.reconnection(i.reconnection!==!1),this.reconnectionAttempts(i.reconnectionAttempts||1/0),this.reconnectionDelay(i.reconnectionDelay||1e3),this.reconnectionDelayMax(i.reconnectionDelayMax||5e3),this.randomizationFactor((l=i.randomizationFactor)!==null&&l!==void 0?l:.5),this.backoff=new mi({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(i.timeout==null?2e4:i.timeout),this._readyState="closed",this.uri=o;const d=i.parser||Yy;this.encoder=new d.Encoder,this.decoder=new d.Decoder,this._autoConnect=i.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(o){return arguments.length?(this._reconnection=!!o,o||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(o){return o===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=o,this)}reconnectionDelay(o){var i;return o===void 0?this._reconnectionDelay:(this._reconnectionDelay=o,(i=this.backoff)===null||i===void 0||i.setMin(o),this)}randomizationFactor(o){var i;return o===void 0?this._randomizationFactor:(this._randomizationFactor=o,(i=this.backoff)===null||i===void 0||i.setJitter(o),this)}reconnectionDelayMax(o){var i;return o===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=o,(i=this.backoff)===null||i===void 0||i.setMax(o),this)}timeout(o){return arguments.length?(this._timeout=o,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(o){if(~this._readyState.indexOf("open"))return this;this.engine=new cg(this.uri,this.opts);const i=this.engine,l=this;this._readyState="opening",this.skipReconnect=!1;const d=_r(i,"open",function(){l.onopen(),o&&o()}),p=g=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",g),o?o(g):this.maybeReconnectOnOpen()},m=_r(i,"error",p);if(this._timeout!==!1){const g=this._timeout,x=this.setTimeoutFn(()=>{d(),p(new Error("timeout")),i.close()},g);this.opts.autoUnref&&x.unref(),this.subs.push(()=>{this.clearTimeoutFn(x)})}return this.subs.push(d),this.subs.push(m),this}connect(o){return this.open(o)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const o=this.engine;this.subs.push(_r(o,"ping",this.onping.bind(this)),_r(o,"data",this.ondata.bind(this)),_r(o,"error",this.onerror.bind(this)),_r(o,"close",this.onclose.bind(this)),_r(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(o){try{this.decoder.add(o)}catch(i){this.onclose("parse error",i)}}ondecoded(o){sc(()=>{this.emitReserved("packet",o)},this.setTimeoutFn)}onerror(o){this.emitReserved("error",o)}socket(o,i){let l=this.nsps[o];return l?this._autoConnect&&!l.active&&l.connect():(l=new dg(this,o,i),this.nsps[o]=l),l}_destroy(o){const i=Object.keys(this.nsps);for(const l of i)if(this.nsps[l].active)return;this._close()}_packet(o){const i=this.encoder.encode(o);for(let l=0;l<i.length;l++)this.engine.write(i[l],o.options)}cleanup(){this.subs.forEach(o=>o()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(o,i){var l;this.cleanup(),(l=this.engine)===null||l===void 0||l.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",o,i),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const o=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const i=this.backoff.duration();this._reconnecting=!0;const l=this.setTimeoutFn(()=>{o.skipReconnect||(this.emitReserved("reconnect_attempt",o.backoff.attempts),!o.skipReconnect&&o.open(d=>{d?(o._reconnecting=!1,o.reconnect(),this.emitReserved("reconnect_error",d)):o.onreconnect()}))},i);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}}onreconnect(){const o=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",o)}}const Yi={};function Ul(e,o){typeof e=="object"&&(o=e,e=void 0),o=o||{};const i=Oy(e,o.path||"/socket.io"),l=i.source,d=i.id,p=i.path,m=Yi[d]&&p in Yi[d].nsps,g=o.forceNew||o["force new connection"]||o.multiplex===!1||m;let x;return g?x=new vd(l,o):(Yi[d]||(Yi[d]=new vd(l,o)),x=Yi[d]),i.query&&!o.query&&(o.query=i.queryKey),x.socket(i.path,o)}Object.assign(Ul,{Manager:vd,Socket:dg,io:Ul,connect:Ul});const ds="";async function re(e,{method:o="GET",token:i,body:l,headers:d={}}={}){const p=await fetch(`${ds}${e}`,{method:o,cache:"no-store",headers:{"Content-Type":"application/json",...i?{Authorization:`Bearer ${i}`}:{},...d},body:l?JSON.stringify(l):void 0}),m=await p.json().catch(()=>({}));if(!p.ok){const g=new Error(m.error||`Falha na requisição (${p.status})`);throw g.status=p.status,g}return m}const Ae={login(e,o){return re("/api/auth/login",{method:"POST",body:{email:e,password:o}})},getMe(e){return re("/api/auth/me",{token:e})},logout(e){return e?re("/api/auth/logout",{method:"POST",token:e}).catch(()=>{}):Promise.resolve()},changePassword(e,{currentPassword:o,newPassword:i}){return re("/api/auth/change-password",{method:"POST",token:e,body:{current_password:o,new_password:i}})},getUsers(e){return re("/api/users",{token:e})},createUser(e,{name:o,email:i,password:l,role:d}){return re("/api/users",{method:"POST",token:e,body:{name:o,email:i,password:l,role:d}})},updateUser(e,o,i){return re(`/api/users/${o}`,{method:"PUT",token:e,body:i})},deleteUser(e,o){return re(`/api/users/${o}`,{method:"DELETE",token:e})},getAuditLogs(e,{category:o="ALL",q:i="",machineId:l=null,userId:d=null,actorEmail:p="",dateFrom:m="",dateTo:g="",limit:x=100,offset:B=0}={}){const C=new URLSearchParams;o&&o!=="ALL"&&C.set("category",String(o)),i&&String(i).trim()&&C.set("q",String(i).trim()),l&&C.set("machine_id",String(l)),d&&C.set("user_id",String(d)),p&&String(p).trim()&&C.set("actor_email",String(p).trim()),m&&String(m).trim()&&C.set("date_from",String(m).trim()),g&&String(g).trim()&&C.set("date_to",String(g).trim()),x&&C.set("limit",String(x)),B>0&&C.set("offset",String(B));const I=C.toString();return re(`/api/audit-logs${I?`?${I}`:""}`,{token:e})},getAuditActors(e){return re("/api/audit-logs/actors",{token:e})},verifyAuditChain(e){return re("/api/audit-logs/verify-chain",{method:"POST",token:e})},async exportAuditLogsCsv(e,{category:o="ALL",q:i="",machineId:l=null,userId:d=null,actorEmail:p="",dateFrom:m="",dateTo:g=""}={}){const x=new URLSearchParams;o&&o!=="ALL"&&x.set("category",String(o)),i&&String(i).trim()&&x.set("q",String(i).trim()),l&&x.set("machine_id",String(l)),d&&x.set("user_id",String(d)),p&&String(p).trim()&&x.set("actor_email",String(p).trim()),m&&String(m).trim()&&x.set("date_from",String(m).trim()),g&&String(g).trim()&&x.set("date_to",String(g).trim());const B=x.toString(),C=await fetch(`${ds}/api/audit-logs/export${B?`?${B}`:""}`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!C.ok){const U=await C.json().catch(()=>({})),V=new Error(U.error||`Falha ao exportar trilha (${C.status})`);throw V.status=C.status,V}const I=await C.blob(),L=C.headers.get("Content-Disposition")||"",Z=/filename="?([^"]+)"?/i.exec(L),oe=Z?Z[1]:`pulso-rmm-auditoria-forense-${new Date().toISOString().slice(0,10)}.csv`,se=C.headers.get("X-Export-SHA256")||"";return{blob:I,filename:oe,sha256:se}},auditReportPrint(e,o){return re("/api/audit-logs/audit-report-print",{method:"POST",token:e,body:o})},getInventoryChanges(e,{machineId:o,limit:i=120}={}){const l=new URLSearchParams;o&&l.set("machine_id",o),i&&l.set("limit",i);const d=l.toString();return re(`/api/inventory/changes${d?`?${d}`:""}`,{token:e})},getMachineSoftware(e,o){return re(`/api/machines/${o}/software`,{token:e})},getFleetSoftware(e,{unitId:o=null,sectorId:i=null,scope:l=null,q:d=""}={}){const p=new URLSearchParams;o&&o!=="ALL"&&p.set("unit_id",String(o)),i&&i!=="ALL"&&p.set("sector_id",String(i)),l&&l!=="ALL"&&p.set("scope",String(l)),d&&String(d).trim()&&p.set("q",String(d).trim());const m=p.toString();return re(`/api/inventory/software${m?`?${m}`:""}`,{token:e})},async downloadAgentInstaller(e){const o=await fetch(`${ds}/api/agent/download`,{method:"GET",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!o.ok){const p=await o.json().catch(()=>({})),m=new Error(p.error||`Falha ao baixar instalador (${o.status})`);throw m.status=o.status,m}const i=await o.blob(),l=window.URL.createObjectURL(i),d=document.createElement("a");d.href=l,d.download="IpojucaRMM-Setup.exe",document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>window.URL.revokeObjectURL(l),4e3)},revokeMachine(e,o,i=!0,l=""){return re(`/api/machines/${o}/revoke`,{method:"POST",token:e,body:{revoked:i,reason:l}})},getUnits(e){return re("/api/units",{token:e})},createUnit(e,o){return re("/api/units",{method:"POST",token:e,body:o})},updateUnit(e,o,i){return re(`/api/units/${o}`,{method:"PUT",token:e,body:i})},applyCorporateTemplate(e,o){return re(`/api/units/${o}/apply-corporate-template`,{method:"POST",token:e})},reorganizeUnitLayout(e,o,{floorLevel:i=null}={}){return re(`/api/units/${o}/reorganize-layout`,{method:"POST",token:e,body:i?{floor_level:Number(i)}:{}})},deleteUnit(e,o,i={}){const l=new URLSearchParams;i.target_unit_id&&l.set("target_unit_id",i.target_unit_id),i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const d=l.toString();return re(`/api/units/${o}${d?`?${d}`:""}`,{method:"DELETE",token:e,body:i})},createSector(e,o,i){return re(`/api/units/${o}/sectors`,{method:"POST",token:e,body:i})},updateSector(e,o,i){return re(`/api/sectors/${o}`,{method:"PUT",token:e,body:i})},deleteSector(e,o,i={}){const l=new URLSearchParams;i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const d=l.toString();return re(`/api/sectors/${o}${d?`?${d}`:""}`,{method:"DELETE",token:e,body:i})},getMachines(e,{unitId:o,status:i}={}){const l=new URLSearchParams;o&&l.set("unit_id",o),i&&l.set("status",i);const d=l.toString();return re(`/api/machines${d?`?${d}`:""}`,{token:e})},getMachineDiagnostics(e,o){return re(`/api/machines/${o}/diagnostics`,{token:e})},refreshMachineTelemetryNow(e,o){return re(`/api/machines/${o}/refresh-telemetry`,{method:"POST",token:e})},deleteMachine(e,o,{permanent:i=!1}={}){return re(`/api/machines/${o}${i?"?permanent=true":""}`,{method:"DELETE",token:e})},getAgentVersionInfo(){return re("/api/agent/version")},updateMachineAgent(e,o){return re(`/api/machines/${o}/update-agent`,{method:"POST",token:e})},updateAllAgents(e){return re("/api/agent/update-all",{method:"POST",token:e})},getMessagesInbox(e,{filter:o,unitId:i,neighborhood:l,q:d,sort:p,limit:m}={}){const g=new URLSearchParams;o&&o!=="ALL"&&g.set("filter",o),i&&g.set("unit_id",String(i)),l&&g.set("neighborhood",l),d&&g.set("q",d),p&&g.set("sort",p),m&&g.set("limit",String(m));const x=g.toString();return re(`/api/messages/inbox${x?`?${x}`:""}`,{token:e})},getMachineMessages(e,o){return re(`/api/machines/${o}/messages`,{token:e})},sendMachineMessage(e,o,i){return re(`/api/machines/${o}/messages`,{method:"POST",token:e,body:{message:i}})},ackMachineMessages(e,o){return re(`/api/machines/${o}/messages/ack`,{method:"POST",token:e})},updateMachineLocation(e,o,{unitId:i,sectorId:l}){return re(`/api/machines/${o}/location`,{method:"POST",token:e,body:{unit_id:i,sector_id:l}})},getTaskCatalog(e){return re("/api/catalog/tasks",{token:e})},getApprovedPrinters(e,o,i){const l=new URLSearchParams;o&&l.set("unit_id",o),i&&l.set("machine_id",i);const d=l.toString()?`?${l.toString()}`:"";return re(`/api/printers${d}`,{token:e})},dispatchAuthorizedTask(e,{machineId:o,taskCode:i,parameters:l,reason:d}){return re("/api/command",{method:"POST",token:e,body:{machine_id:o,task_code:i,parameters:l,reason:d}})},getAlerts(e){return re("/api/alerts",{token:e})},getPolicyCatalog(e){return re("/api/policies/catalog",{token:e})},createPolicyCategory(e,o){return re("/api/policies/categories",{method:"POST",token:e,body:o})},updatePolicyCategory(e,o,i){return re(`/api/policies/categories/${encodeURIComponent(o)}`,{method:"PUT",token:e,body:i})},resetPolicyCategory(e,o){return re(`/api/policies/categories/${encodeURIComponent(o)}/reset`,{method:"POST",token:e})},deletePolicyCategory(e,o){return re(`/api/policies/categories/${encodeURIComponent(o)}`,{method:"DELETE",token:e})},getPolicies(e){return re("/api/policies",{token:e})},createPolicy(e,o){return re("/api/policies",{method:"POST",token:e,body:o})},updatePolicy(e,o,i){return re(`/api/policies/${o}`,{method:"PUT",token:e,body:i})},deletePolicy(e,o){return re(`/api/policies/${o}`,{method:"DELETE",token:e})},getMachineEffectivePolicy(e,o){return re(`/api/machines/${o}/effective-policy`,{token:e})},getRemoteConfig(e){return re("/api/remote/config",{token:e})},updateRemoteConfig(e,o){return re("/api/remote/config",{method:"PUT",token:e,body:o})},async downloadTechnicianSetupScript(e){const o=await fetch(`${ds}/api/remote/technician-setup-script`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!o.ok){const m=await o.json().catch(()=>({})),g=new Error(m.error||`Falha ao baixar script (${o.status})`);throw g.status=o.status,g}const i=await o.text(),l=new Blob([i],{type:"text/plain;charset=utf-8"}),d=window.URL.createObjectURL(l),p=document.createElement("a");return p.href=d,p.download="pulso-remote-setup.cmd",document.body.appendChild(p),p.click(),p.remove(),window.URL.revokeObjectURL(d),{filename:"pulso-remote-setup.cmd",size:i.length}},getRemoteSessions(e,{machineId:o,limit:i=40}={}){const l=new URLSearchParams;o&&l.set("machine_id",String(o)),i&&l.set("limit",String(i));const d=l.toString();return re(`/api/remote/sessions${d?`?${d}`:""}`,{token:e})},getMachineRemoteStatus(e,o){return re(`/api/machines/${o}/remote-status`,{token:e})},startRemoteSession(e,o,{reason:i=""}={}){return re(`/api/machines/${o}/remote-sessions`,{method:"POST",token:e,body:{reason:i}})},endRemoteSession(e,o){return re(`/api/remote/sessions/${encodeURIComponent(o)}/end`,{method:"POST",token:e})},getRemoteRecordingStorage(e){return re("/api/remote/recordings/storage",{token:e})},recompressRemoteRecordings(e,{limit:o=10}={}){return re("/api/remote/recordings/recompress",{method:"POST",token:e,body:{limit:o}})},getRemoteSessionRecording(e,o){return re(`/api/remote/sessions/${encodeURIComponent(o)}/recording`,{token:e})},async fetchRemoteRecordingFrameBlob(e,o,i){const l=await fetch(`${ds}/api/remote/sessions/${encodeURIComponent(o)}/recording/frames/${Number(i)}`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!l.ok){const d=await l.json().catch(()=>({})),p=new Error(d.error||`Falha ao carregar quadro #${i} (${l.status})`);throw p.status=l.status,p}return l.blob()},async fetchRemoteRecordingVideoBlob(e,o){const i=await fetch(`${ds}/api/remote/sessions/${encodeURIComponent(o)}/recording/video`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!i.ok){const l=await i.json().catch(()=>({})),d=new Error(l.error||`Falha ao carregar vídeo MP4 (${i.status})`);throw d.status=i.status,d}return i.blob()},verifyRemoteSessionRecording(e,o){return re(`/api/remote/sessions/${encodeURIComponent(o)}/recording/verify`,{method:"POST",token:e})},auditRemoteRecordingExport(e,o,i="webm"){return re(`/api/remote/sessions/${encodeURIComponent(o)}/recording/audit-export`,{method:"POST",token:e,body:{format:i}})},getNetworkDevices(e,{unitId:o,type:i,status:l,search:d}={}){const p=new URLSearchParams;o&&p.set("unitId",String(o)),i&&i!=="ALL"&&p.set("type",i),l&&l!=="ALL"&&p.set("status",l),d&&p.set("search",d);const m=p.toString()?`?${p.toString()}`:"";return re(`/api/network/devices${m}`,{token:e})},getNetworkDeviceDetail(e,o,i=30){const l=i?`?days=${encodeURIComponent(String(i))}`:"";return re(`/api/network/devices/${o}${l}`,{token:e})},getNetworkDevicePrintAudit(e,o,i=30){return re(`/api/network/devices/${o}/print-audit?days=${encodeURIComponent(String(i))}`,{token:e})},createNetworkDevice(e,o){return re("/api/network/devices",{method:"POST",token:e,body:o})},updateNetworkDevice(e,o,i){return re(`/api/network/devices/${o}`,{method:"PATCH",token:e,body:i})},deleteNetworkDevice(e,o){return re(`/api/network/devices/${o}`,{method:"DELETE",token:e})},probeNetworkDeviceNow(e,o){return re(`/api/network/devices/${o}/probe-now`,{method:"POST",token:e})},getUnitProbeSettings(e,o){return re(`/api/network/units/${o}/probe`,{token:e})},updateUnitProbeSettings(e,o,i){return re(`/api/network/units/${o}/probe`,{method:"PUT",token:e,body:i})},getDiscoveredNetworkDevices(e,o){return re(`/api/network/units/${o}/discovered`,{token:e})},triggerUnitNetworkDiscovery(e,o,i={}){return re(`/api/network/units/${o}/discover`,{method:"POST",token:e,body:i})},getNetworkAlerts(e,{unitId:o,deviceId:i,status:l,limit:d}={}){const p=new URLSearchParams;o&&p.set("unitId",String(o)),i&&p.set("deviceId",String(i)),l&&p.set("status",l),d&&p.set("limit",String(d));const m=p.toString()?`?${p.toString()}`:"";return re(`/api/network/alerts${m}`,{token:e})},acknowledgeNetworkAlert(e,o){return re(`/api/network/alerts/${o}/ack`,{method:"POST",token:e})},getHealthThresholds(e){return re("/api/settings/health-thresholds",{token:e})},updateHealthThresholds(e,o){return re("/api/settings/health-thresholds",{method:"PUT",token:e,body:o})},getEnergyOverview(e,{days:o=30,unitId:i=null,assetScope:l="ALL"}={}){const d=new URLSearchParams;return d.set("days",String(o)),i&&i!=="ALL"&&d.set("unit_id",String(i)),l&&d.set("asset_scope",String(l)),re(`/api/energy/overview?${d.toString()}`,{token:e})},getMachineEnergyDetail(e,o,i=30){return re(`/api/energy/machines/${o}?days=${Number(i)||30}`,{token:e})},getEnergySettings(e){return re("/api/energy/settings",{token:e})},updateEnergySettings(e,o){return re("/api/energy/settings",{method:"PUT",token:e,body:o})},updateUnitEnergySettings(e,o,i){return re(`/api/energy/units/${o}/settings`,{method:"PUT",token:e,body:i})},updateMachineEnergyCalibration(e,o,i){return re(`/api/energy/machines/${o}/calibration`,{method:"PUT",token:e,body:i})},updateMachineChassisType(e,o,i){return re(`/api/machines/${o}/chassis`,{method:"PUT",token:e,body:{chassis_type:i}})},updateNetworkDeviceEnergyCalibration(e,o,i){return re(`/api/energy/network-devices/${o}/calibration`,{method:"PUT",token:e,body:i})},getExecutiveReport(e,{preset:o="30D",startDate:i=null,endDate:l=null,unitId:d=null,neighborhood:p=null}={}){const m=new URLSearchParams;return o&&m.set("preset",o),i&&m.set("start_date",i),l&&m.set("end_date",l),d&&d!=="ALL"&&m.set("unit_id",String(d)),p&&p!=="ALL"&&m.set("neighborhood",String(p)),re(`/api/reports/executive?${m.toString()}`,{token:e})},async downloadExecutiveReportXlsx(e,{preset:o="30D",startDate:i=null,endDate:l=null,unitId:d=null,neighborhood:p=null,sections:m=["SLA","ENERGY","PRINTING","INVENTORY"]}={}){const g=new URLSearchParams;o&&g.set("preset",o),i&&g.set("start_date",i),l&&g.set("end_date",l),d&&d!=="ALL"&&g.set("unit_id",String(d)),p&&p!=="ALL"&&g.set("neighborhood",String(p)),Array.isArray(m)&&m.length>0&&g.set("sections",m.join(","));const x=await fetch(`${ds}/api/reports/executive/xlsx?${g.toString()}`,{method:"GET",headers:{Authorization:`Bearer ${e}`}});if(!x.ok){let Z=`Falha ao gerar planilha Excel (${x.status})`;try{const oe=await x.json();oe!=null&&oe.error&&(Z=oe.error)}catch{}throw new Error(Z)}const B=await x.blob(),C=x.headers.get("Content-Disposition")||"",I=/filename="?([^"]+)"?/i.exec(C),L=I?I[1]:`pulso-rmm-relatorio-executivo-${new Date().toISOString().slice(0,10)}.xlsx`;return{blob:B,filename:L}},auditExecutiveReportExport(e,o){return re("/api/reports/executive/audit-export",{method:"POST",token:e,body:o})},getPowerSchedules(e){return re("/api/power/schedules",{token:e})},createPowerShutdownSchedule(e,o){return re("/api/power/schedules",{method:"POST",token:e,body:o})},updatePowerShutdownSchedule(e,o,i){return re(`/api/power/schedules/${o}`,{method:"PUT",token:e,body:i})},deletePowerShutdownSchedule(e,o){return re(`/api/power/schedules/${o}`,{method:"DELETE",token:e})},simulateAgentHeartbeat({agentUuid:e,agentToken:o,inventory:i,metrics:l}){return re("/api/heartbeat",{method:"POST",headers:{"X-Agent-Uuid":e,"X-Agent-Token":o},body:{agent_version:"1.0.0",inventory:i,metrics:l}})}};function Xy(e,o={}){const l=Ul("/dashboard",{auth:{token:e},reconnection:!0});return o.onMachineUpdated&&l.on("machine:updated",o.onMachineUpdated),o.onMachineDeleted&&l.on("machine:deleted",o.onMachineDeleted),o.onAlertTriggered&&l.on("alert:triggered",o.onAlertTriggered),o.onTaskUpdated&&l.on("task:updated",o.onTaskUpdated),o.onAgentMessage&&l.on("agent:message",o.onAgentMessage),o.onAgentMessagesAck&&l.on("agent:messages_ack",o.onAgentMessagesAck),o.onAgentMessagesDelivered&&l.on("agent:messages_delivered",o.onAgentMessagesDelivered),o.onUnitsUpdated&&l.on("units:updated",o.onUnitsUpdated),o.onAuditCreated&&l.on("audit:created",o.onAuditCreated),o.onPoliciesUpdated&&l.on("policies:updated",o.onPoliciesUpdated),o.onPolicyMachineSynced&&l.on("policy:machine_synced",o.onPolicyMachineSynced),o.onRemoteConfigUpdated&&l.on("remote:config_updated",o.onRemoteConfigUpdated),o.onRemoteSessionUpdated&&l.on("remote:session_updated",o.onRemoteSessionUpdated),o.onRemoteMachineUpdated&&l.on("remote:machine_updated",o.onRemoteMachineUpdated),o.onNetworkDeviceUpdated&&l.on("network:device_updated",o.onNetworkDeviceUpdated),o.onNetworkDiscoveryCompleted&&l.on("network:discovery_completed",o.onNetworkDiscoveryCompleted),o.onNetworkAlert&&l.on("network:alert",o.onNetworkAlert),o.onNetworkProbeUpdated&&l.on("network:probe_updated",o.onNetworkProbeUpdated),o.onNetworkPrintUpdated&&l.on("network:print_updated",o.onNetworkPrintUpdated),o.onEnergyUpdated&&l.on("energy:updated",o.onEnergyUpdated),o.onPowerSchedulesUpdated&&l.on("power:schedules_updated",o.onPowerSchedulesUpdated),o.onMachineSoftwareUpdated&&l.on("machine:software_updated",o.onMachineSoftwareUpdated),o.onHealthThresholdsUpdated&&l.on("settings:health_thresholds_updated",o.onHealthThresholdsUpdated),o.onConnect&&l.on("connect",o.onConnect),o.onDisconnect&&l.on("disconnect",o.onDisconnect),l}function Ie({size:e=15,strokeWidth:o=1.65,children:i,...l}){return r.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:o,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...l,children:i})}function Yl({size:e=24}){return r.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[r.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"6",fill:"#2D6A4F"}),r.jsx("path",{d:"M7.5 12.25H10.2L11.55 8.5L13.35 15.5L14.7 12.25H16.75",stroke:"#FFFFFF",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]})}function Bu(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M12 5v14M5 12h14"})})}function Wl(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 20h9"}),r.jsx("path",{d:"M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"})]})}function Ql(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M3 6h18"}),r.jsx("path",{d:"M8 6V4h8v2"}),r.jsx("path",{d:"M19 6l-1 14H6L5 6"}),r.jsx("path",{d:"M10 11v6M14 11v6"})]})}function Wr(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})}function Vl(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M6 9l6 6 6-6"})})}function Ud(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M15 18l-6-6 6-6"})})}function wd(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M9 18l6-6-6-6"})})}function Ih(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),r.jsx("path",{d:"M3 3v5h5"})]})}function Ah(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 3v12"}),r.jsx("path",{d:"M7 10l5 5 5-5"}),r.jsx("path",{d:"M5 20h14"})]})}function Sd(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 16V7"}),r.jsx("path",{d:"M8.5 10.5L12 7l3.5 3.5"}),r.jsx("path",{d:"M20 16.5A4.5 4.5 0 0 0 17.5 8h-1.26A6.5 6.5 0 1 0 4 14.5"})]})}function Th(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),r.jsx("path",{d:"M16 17l5-5-5-5"}),r.jsx("path",{d:"M21 12H9"})]})}function Wd(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"11",cy:"11",r:"7"}),r.jsx("path",{d:"M20 20l-3.5-3.5"})]})}function Jy(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"7"}),r.jsx("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3"})]})}function Wo(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M6 9V3h12v6"}),r.jsx("path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}),r.jsx("rect",{x:"6",y:"14",width:"12",height:"7",rx:"1"})]})}function Xl(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M21 12a9 9 0 0 0-15.5-6.3L3 8"}),r.jsx("path",{d:"M3 3v5h5"}),r.jsx("path",{d:"M3 12a9 9 0 0 0 15.5 6.3L21 16"}),r.jsx("path",{d:"M21 21v-5h-5"})]})}function li(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M3 12h4l2.5-7 5 14 2.5-7h4"})})}function Zy(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M4 17l6-6-6-6"}),r.jsx("path",{d:"M12 19h8"})]})}function e1(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M22 2L11 13"}),r.jsx("path",{d:"M22 2l-7 20-4-9-9-4 20-7z"})]})}function xs(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"}),r.jsx("path",{d:"M12 9v4M12 17h.01"})]})}function t1(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 3l9 4.5-9 4.5-9-4.5L12 3z"}),r.jsx("path",{d:"M3 12l9 4.5 9-4.5"}),r.jsx("path",{d:"M3 16.5L12 21l9-4.5"})]})}function n1(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"}),r.jsx("circle",{cx:"7",cy:"7",r:"1.2",fill:"currentColor",stroke:"none"})]})}function r1(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M9 4v16"})]})}function pg(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),r.jsx("circle",{cx:"12",cy:"12",r:"3"})]})}function fg(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94"}),r.jsx("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"}),r.jsx("path",{d:"M14.12 14.12a3 3 0 1 1-4.24-4.24"}),r.jsx("path",{d:"M2 2l20 20"})]})}function Jl(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),r.jsx("path",{d:"M9 12l2 2 4-4"})]})}function ga(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),r.jsx("path",{d:"M8 21h8M12 17v4"})]})}function si(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2"}),r.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function rr(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M20 6L9 17l-5-5"})})}function Zl(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),r.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}function ps(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})})}function Bo(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 2v10"}),r.jsx("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"})]})}function Vd(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M22 12H2"}),r.jsx("path",{d:"M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}),r.jsx("circle",{cx:"6",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"}),r.jsx("circle",{cx:"10",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"})]})}function hg(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M5 12.55a11 11 0 0 1 14.08 0"}),r.jsx("path",{d:"M8.53 16.11a6 6 0 0 1 6.95 0"}),r.jsx("circle",{cx:"12",cy:"19.5",r:"0.9",fill:"currentColor",stroke:"none"})]})}function o1(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),r.jsx("rect",{x:"9.5",y:"9.5",width:"5",height:"5",rx:"0.5"}),r.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})}function mg(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"}),r.jsx("path",{d:"M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"})]})}function Vo(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M12 7v5l3 2"})]})}function Hu(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z"}),r.jsx("path",{d:"M9 4v14M15 6v14"})]})}function Uu(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"5",y:"4",width:"14",height:"17",rx:"2"}),r.jsx("path",{d:"M9 4V2.8A1 1 0 0 1 10 2h4a1 1 0 0 1 1 1V4"}),r.jsx("path",{d:"M9 10h6M9 14h6M9 18h4"})]})}function Ph(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),r.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]})}function Mh(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"3"}),r.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"})]})}function mw(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"9",cy:"7",r:"4"}),r.jsx("path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}),r.jsx("path",{d:"M16 3.13a4 4 0 0 1 0 7.75"})]})}function s1(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),r.jsx("path",{d:"M21 2l-9.6 9.6"}),r.jsx("path",{d:"M15.5 7.5l3 3L22 7l-3-3"})]})}function i1(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M5.6 5.6l12.8 12.8"})]})}function gw(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"1.5"}),r.jsx("path",{d:"M9 21v-4h6v4"}),r.jsx("path",{d:"M8 7h1.5M14.5 7H16M8 11h1.5M14.5 11H16"})]})}function a1(e){return r.jsxs(Ie,{...e,children:[r.jsx("polygon",{points:"7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"}),r.jsx("path",{d:"M12 8v4M12 16h.01"})]})}function zh(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})}function l1(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M8.5 12.5l2.3 2.3 4.7-5.1"})]})}function Qi(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"2.5",y:"4.5",width:"19",height:"13",rx:"2"}),r.jsx("path",{d:"M8 20.5h8M12 17.5v3"})]})}function xw(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"6.5",y:"5",width:"3.5",height:"14",rx:"1"}),r.jsx("rect",{x:"14",y:"5",width:"3.5",height:"14",rx:"1"})]})}function yw(e){return r.jsx(Ie,{...e,children:r.jsx("polygon",{points:"7 5 19 12 7 19 7 5"})})}function bw(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"4"}),r.jsx("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"})]})}function vw(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})}function Lh(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M13 4h4a2 2 0 0 1 2 2v14"}),r.jsx("path",{d:"M2 20h20"}),r.jsx("path",{d:"M13 20V4.5a1 1 0 0 0-1.26-.97L5.74 5.1A1 1 0 0 0 5 6.07V20"}),r.jsx("circle",{cx:"10.2",cy:"12",r:"0.8",fill:"currentColor",stroke:"none"})]})}function c1(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M18 6L7 17l-5-5"}),r.jsx("path",{d:"M22 10l-7.5 7.5L13 16"})]})}function ww(e){return r.jsxs(Ie,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07"}),r.jsx("path",{d:"M19.07 4.93a10 10 0 0 1 0 14.14"})]})}function Sw(e){return r.jsxs(Ie,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M22 9l-6 6M16 9l6 6"})]})}function jw(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M15 4v16"})]})}function Oh(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M4 7h16M4 12h16M4 17h16"})})}const u1=wa`
  0% { stroke-dashoffset: 36; }
  100% { stroke-dashoffset: 0; }
`,d1=_.div`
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
`,p1=_.section`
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
`,f1=_.header`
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
`,h1=_.div`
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
`,m1=_.div`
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
`,g1=_.div`
  display: grid;
  grid-template-columns: 164px 1fr 196px;
  align-items: center;
  gap: 0;

  @media (max-width: 1120px) {
    grid-template-columns: 146px 1fr 172px;
  }
`,x1=_.div`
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
`,y1=_.svg`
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
`,b1=_.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Wu=_.div`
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
`,v1=_.div`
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
`,w1=_.main`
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
`,S1=_.header`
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
`,j1=_.div`
  width: 100%;
  max-width: 380px;
  margin: auto;
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  gap: 22px;
`,k1=_.div`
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
`,N1=_.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Fh=_.div`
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
`,_1=_.button`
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
`,E1=_.div`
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
`;_.div`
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
`;const C1=_.footer`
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
`;function $1({onAuthenticated:e,sessionNotice:o=""}){const[i,l]=w.useState(""),[d,p]=w.useState(""),[m,g]=w.useState(!1),[x,B]=w.useState(!1),[C,I]=w.useState(""),[L,Z]=w.useState("checking"),oe=!1;w.useEffect(()=>{let V=!0;const E=new AbortController;return fetch("/api/health",{signal:E.signal}).then(R=>R.ok?R.json():Promise.reject(new Error("HTTP"))).then(R=>{V&&Z((R==null?void 0:R.status)==="ok"?"ok":"down")}).catch(()=>{V&&Z("down")}),()=>{V=!1,E.abort()}},[]);async function se(V){V.preventDefault(),I("");const E=i.trim();if(!E||!d){I("Informe seu e-mail e senha para continuar.");return}B(!0);try{await e(E,d)}catch(R){I((R==null?void 0:R.message)||"Não foi possível autenticar. Verifique e-mail e senha.")}finally{B(!1)}}const U=L==="ok"?{color:"#2D6A4F",label:"Serviço Pulso RMM operacional"}:L==="down"?{color:"#C81E1E",label:"Servidor de API indisponível no momento"}:{color:"#7B857F",label:"Verificando disponibilidade da API..."};return r.jsxs(d1,{children:[r.jsxs(p1,{"aria-label":"Visão geral do Pulso RMM",children:[r.jsxs(f1,{children:[r.jsxs("div",{className:"brand-left",children:[r.jsx(Yl,{size:28}),r.jsx("span",{className:"brand-name",children:"Pulso RMM"})]}),r.jsx("span",{className:"brand-org",children:"Monitoramento & Gestão de Estações"})]}),r.jsxs(h1,{children:[r.jsxs("h1",{children:["Monitoramento de estações em tempo real."," ",r.jsx("span",{className:"muted",children:"Inventário, telemetria e suporte remoto."})]}),r.jsxs(m1,{role:"img","aria-label":"Esquema da arquitetura de telemetria entre a central Pulso RMM e estações monitoradas",children:[r.jsxs("div",{className:"topo-head",children:[r.jsx("span",{children:"Arquitetura de comunicação autenticada"}),r.jsx("span",{className:"topo-proto",children:"HMAC-SHA256 · OTA"})]}),r.jsxs(g1,{children:[r.jsxs(x1,{children:[r.jsx("span",{className:"hub-icon",children:r.jsx(Jl,{size:17})}),r.jsx("div",{className:"hub-title",children:"Central TI"}),r.jsx("div",{className:"hub-sub",children:"API · Socket.io"})]}),r.jsxs(y1,{viewBox:"0 0 180 156",preserveAspectRatio:"none","aria-hidden":"true",children:[r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"base-line",d:"M 0 78 L 180 78"}),r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 130, 180 130"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 L 180 78",style:{animationDelay:"0.9s"}}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 130, 180 130",style:{animationDelay:"1.8s"}})]}),r.jsxs(b1,{children:[r.jsxs(Wu,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(ga,{size:14})}),r.jsx("span",{children:"Recepção"})]}),r.jsx("span",{className:"ep-tag",children:"REC"})]}),r.jsxs(Wu,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(ga,{size:14})}),r.jsx("span",{children:"Consultórios"})]}),r.jsx("span",{className:"ep-tag",children:"CONS"})]}),r.jsxs(Wu,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(ga,{size:14})}),r.jsx("span",{children:"Farmácia"})]}),r.jsx("span",{className:"ep-tag",children:"FARM"})]})]})]})]})]}),r.jsxs(v1,{children:[r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Telemetria contínua"}),r.jsx("span",{className:"p-desc",children:"Agente Windows nativo em segundo plano sem interromper o atendimento."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Manutenção homologada"}),r.jsx("span",{className:"p-desc",children:"Catálogo de tarefas assinadas por estação e atualizações SHA-256."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Auditoria e LGPD"}),r.jsx("span",{className:"p-desc",children:"Controle por perfil técnico com registro completo das operações."})]})]})]}),r.jsxs(w1,{"aria-label":"Autenticação do painel Pulso RMM",children:[r.jsxs(S1,{children:[r.jsx(Yl,{size:28}),r.jsxs("div",{children:[r.jsx("div",{className:"m-title",children:"Pulso RMM"}),r.jsx("div",{className:"m-sub",children:"Monitoramento & Gestão de Estações"})]})]}),r.jsxs(j1,{children:[r.jsxs(k1,{children:[r.jsx("h2",{children:"Entrar no painel"}),r.jsx("p",{children:"Use sua conta autorizada pela equipe de TI."})]}),(C||o)&&r.jsxs(E1,{role:"alert",children:[r.jsx("span",{className:"err-icon",children:r.jsx(xs,{size:16})}),r.jsx("span",{children:C||o})]}),r.jsxs(N1,{onSubmit:se,noValidate:!0,children:[r.jsxs(Fh,{children:[r.jsx("label",{htmlFor:"rmm-login-email",children:"E-mail"}),r.jsx("div",{className:"input-box",children:r.jsx("input",{id:"rmm-login-email",type:"email",autoComplete:"username",placeholder:"nome@dominio.com",value:i,onChange:V=>l(V.target.value),disabled:x,required:!0})})]}),r.jsxs(Fh,{$hasToggle:!0,children:[r.jsx("label",{htmlFor:"rmm-login-password",children:"Senha"}),r.jsxs("div",{className:"input-box",children:[r.jsx("input",{id:"rmm-login-password",type:m?"text":"password",autoComplete:"current-password",placeholder:"Digite sua senha",value:d,onChange:V=>p(V.target.value),disabled:x,required:!0}),r.jsx("button",{type:"button",className:"pw-toggle",onClick:()=>g(V=>!V),"aria-label":m?"Ocultar senha":"Exibir senha","aria-pressed":m,disabled:x,children:m?r.jsx(fg,{size:17}):r.jsx(pg,{size:17})})]})]}),r.jsx(_1,{type:"submit",disabled:x,children:x?"Validando credenciais...":"Entrar no painel"})]}),oe]}),r.jsxs(C1,{children:[r.jsxs("div",{className:"health-row",children:[r.jsx("span",{className:"health-dot",style:{background:U.color}}),r.jsx("span",{children:U.label})]}),r.jsx("p",{className:"audit-line",children:"Sessões, comandos remotos e alterações de infraestrutura são registrados em trilha de auditoria conforme a LGPD."})]})]})]})}const Dh=86400,R1=180,I1=[{id:"ALL",label:"Todos"},{id:"ONLINE",label:"Online"},{id:"WARNING",label:"Atenção"},{id:"CRITICAL",label:"Crítico"},{id:"OFFLINE",label:"Offline"},{id:"OFFLINE_24H",label:"Offline >24h"},{id:"IDLE",label:"Ociosos"},{id:"MESSAGES",label:"Mensagens"}],kt={NORMAL:{key:"NORMAL",accent:"#2D6A4F",beacon:"#2D6A4F",text:"#1B4332",bg:"rgba(255, 255, 255, 0.88)",pillBg:"rgba(45, 106, 79, 0.10)",border:"rgba(30, 36, 32, 0.13)",emissive:1.35},WARNING:{key:"WARNING",accent:"#B45309",beacon:"#D97706",text:"#92400E",bg:"rgba(255, 252, 245, 0.96)",pillBg:"rgba(180, 83, 9, 0.11)",border:"rgba(180, 83, 9, 0.36)",emissive:1.85},CRITICAL:{key:"CRITICAL",accent:"#C81E1E",beacon:"#DC2626",text:"#991B1B",bg:"rgba(255, 250, 250, 0.97)",pillBg:"rgba(200, 30, 30, 0.11)",border:"rgba(200, 30, 30, 0.42)",emissive:2.3},OFFLINE:{key:"OFFLINE",accent:"#64748B",beacon:"#475569",text:"#475569",bg:"rgba(248, 250, 252, 0.91)",pillBg:"rgba(100, 116, 139, 0.11)",border:"rgba(100, 116, 139, 0.28)",emissive:0},OFFLINE_24H:{key:"OFFLINE_24H",accent:"#C2410C",beacon:"#EA580C",text:"#9A3412",bg:"rgba(255, 248, 241, 0.97)",pillBg:"rgba(234, 88, 12, 0.13)",border:"rgba(234, 88, 12, 0.48)",emissive:0}},kw="#2563EB",pa="#0F766E",Nw="#475569",gg={DESKTOP:"Desktop",LAPTOP:"Notebook",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",SERVER:"Servidor",UNKNOWN:"Desktop"},A1=[{value:"DESKTOP",label:"Desktop"},{value:"LAPTOP",label:"Notebook"},{value:"MINI_PC",label:"Mini PC"},{value:"ALL_IN_ONE",label:"All-in-One"},{value:"SERVER",label:"Servidor"}];function xg(e={}){const o=String((e==null?void 0:e.inferred_chassis)||(e==null?void 0:e.chassis_type)||"").trim().toUpperCase().replace(/[\s-]+/g,"_");if(o&&o!=="UNKNOWN"&&gg[o])return o;if(Number(e==null?void 0:e.battery_present)===1||(e==null?void 0:e.battery_present)===!0)return"LAPTOP";const i=`${(e==null?void 0:e.manufacturer)||""} ${(e==null?void 0:e.model)||""} ${(e==null?void 0:e.cpu_model)||""}`.toLowerCase();return/\b(poweredge|proliant|thinksystem|primergy|server|xeon)\b/.test(i)?"SERVER":/\b(all[- ]?in[- ]?one|aio|optiplex\s*\d{3,4}\s*aio|proone|thinkcentre\s*neo\s*\d+a)\b/.test(i)?"ALL_IN_ONE":/\b(micro|tiny|mini\b|mff|dm\b|nuc|elitedesk\s*\d+\s*mini|prodesk\s*\d+\s*mini|optiplex\s*\d+\s*micro|thinkcentre\s*m\d+q)\b/.test(i)?"MINI_PC":/\b(latitude|thinkpad|ideapad|inspiron\s*1[34567]|vostro\s*3[45]|probook|elitebook|pavilion\s*1|book|notebook|laptop|vivobook|zenbook|aspire\s*[357]|galaxy\s*book)\b/.test(i)||/\bi[3579]-\d{4,5}[upy]\b|\bryzen\s*[3579]\s*\d{4}[uh]\b/i.test(String((e==null?void 0:e.cpu_model)||""))?"LAPTOP":"DESKTOP"}function Bh(e){const o=typeof e=="string"?String(e).trim().toUpperCase().replace(/[\s-]+/g,"_"):xg(e);return gg[o]||"Desktop"}const T1=[2,4,6,8,12,16,20,24,32,40,48,64,96,128,256];function P1(e={}){const o=Number((e==null?void 0:e.ram_total_mb)||0),i=o>0?o/1024:Number((e==null?void 0:e.ram_total_gb)||0);if(!Number.isFinite(i)||i<=0)return 0;for(const l of T1)if(i<=l+.25)return l;return Math.ceil(i/2)*2}function Vu(e){const o=Math.max(0,Math.floor(Number(e||0)));if(o<60)return"<1M";const i=Math.floor(o/60);if(i<60)return`${i}M`;const l=Math.floor(i/60);return l<48?`${l}H`:`${Math.floor(l/24)}D`}function _w(e,o=14){const i=String(e||"ESTAÇÃO").trim();if(i.length<=o)return i;const l=i.match(/([-_]?\d{1,3})$/);if(l&&l[1].length<=4){const d=l[1],p=Math.max(5,o-d.length-1);return`${i.slice(0,p)}…${d}`}return`${i.slice(0,o-1)}…`}function yg(e,o=Date.now()){const i=["NORMAL","WARNING","CRITICAL","OFFLINE"].includes(e==null?void 0:e.health_status)?e.health_status:"NORMAL",l=i==="OFFLINE",d=e!=null&&e.last_seen_at?Date.parse(e.last_seen_at):NaN,p=Number.isFinite(d),m=l&&p?Math.max(0,Math.floor((o-d)/1e3)):null,g=!!(l&&p&&m>=Dh),x=zd(e==null?void 0:e.agent_version,"2.3.0"),B=e==null?void 0:e.idle_seconds,C=!l&&!x&&B!==null&&B!==void 0&&Number.isFinite(Number(B)),I=C?Math.max(0,Math.floor(Number(B))):null,L=!!(C&&I>=R1),Z=!!(C&&I>=Dh),oe=Math.max(0,Math.floor(Number((e==null?void 0:e.pending_messages_count)||0))),se=g?"OFFLINE_24H":i,U=kt[se]||kt.NORMAL;let V="ONLINE",E="ONLINE";if(i==="CRITICAL")V="CRÍTICO",E="CRÍTICO";else if(i==="WARNING")V="ATENÇÃO",E="ATENÇÃO";else if(l)if(p){const ue=Vu(m);V=`OFFLINE · ${ue}`,E=g?`OFF · ${ue}`:`OFFLINE · ${ue}`}else V="OFFLINE",E="OFFLINE";else L&&(V="ONLINE · OCIOSO",E="OCIOSO");let R=15;return i==="CRITICAL"?R=90:g?R=72:i==="WARNING"?R=58:l?R=34:L&&(R=24),oe>0&&(R+=50+Math.min(20,oe*4)),{rawHealth:i,visualKey:se,visual:U,isOnline:!l,isOffline:l,isOffline24h:g,hasValidLastSeen:p,offlineSeconds:m,offlineDurationShort:l&&p?Vu(m):null,hasReliableIdle:C,idleSeconds:I,idleDurationShort:C&&I>=60?Vu(I):null,isOnlineIdle:L,isIdle24h:Z,pendingMessages:oe,statusLabel:V,compactStatusLabel:E,priority:R}}function M1(e,o="ALL",i=Date.now()){if(!o||o==="ALL")return!0;const l=yg(e,i);switch(o){case"ONLINE":return l.isOnline;case"WARNING":return l.rawHealth==="WARNING";case"CRITICAL":return l.rawHealth==="CRITICAL";case"OFFLINE":return l.isOffline;case"OFFLINE_24H":return l.isOffline24h;case"IDLE":return l.isOnlineIdle;case"MESSAGES":return l.pendingMessages>0;default:return!0}}function z1(e=[],o=Date.now()){const i={total:0,online:0,normal:0,warning:0,critical:0,offline:0,offline24h:0,idle:0,supportsIdleCount:0,withMessages:0,totalPendingMessages:0};for(const l of e){const d=yg(l,o);i.total+=1,d.isOnline&&(i.online+=1),d.rawHealth==="NORMAL"?i.normal+=1:d.rawHealth==="WARNING"?i.warning+=1:d.rawHealth==="CRITICAL"?i.critical+=1:d.rawHealth==="OFFLINE"&&(i.offline+=1),d.isOffline24h&&(i.offline24h+=1),d.hasReliableIdle&&(i.supportsIdleCount+=1),d.isOnlineIdle&&(i.idle+=1),d.pendingMessages>0&&(i.withMessages+=1,i.totalPendingMessages+=d.pendingMessages)}return i}const Hh=[{id:"DIAG",label:"Diagnóstico"},{id:"MAINT",label:"Manutenção"},{id:"SYSTEM",label:"Sistema e periféricos"}],L1={SYNC_TELEMETRY_NOW:{group:"DIAG",label:"Coletar telemetria",subtitle:"Atualiza CPU, RAM, disco e temperatura",Icon:li},COLLECT_NETWORK_DIAG:{group:"DIAG",label:"Diagnóstico de rede",subtitle:"IPv4, gateway, DNS e latência local",Icon:hg},CHECK_DISK_HEALTH:{group:"DIAG",label:"Saúde do disco",subtitle:"Integridade física SMART e volume C:",Icon:Vd},LIST_TOP_PROCESSES:{group:"DIAG",label:"Top processos",subtitle:"Processos com maior uso de CPU e RAM",Icon:o1},RESTART_SPOOLER:{group:"MAINT",label:"Reiniciar spooler",subtitle:"Destrava o serviço e a fila de impressão",Icon:Wo},CLEAR_TEMP_CACHE:{group:"MAINT",label:"Limpar temporários",subtitle:"Remove cache obsoleto sem tocar arquivos",Icon:mg},FLUSH_DNS_WINSOCK:{group:"MAINT",label:"Limpar cache DNS",subtitle:"Renova a tabela de resolução de nomes",Icon:Xl},UPDATE_AGENT:{group:"SYSTEM",label:"Atualizar agente (OTA)",subtitle:"Baixa, valida SHA-256 e atualiza em silêncio",Icon:Sd},INSTALL_APPROVED_PRINTER:{group:"SYSTEM",label:"Instalar impressora",subtitle:"Mapeia impressora de rede homologada",Icon:Wo},REBOOT_WORKSTATION:{group:"SYSTEM",label:"Reiniciar estação",subtitle:"Aviso de 30s na tela antes de reiniciar",Icon:Bo}};function Xi(e){const o=L1[e==null?void 0:e.code];return o||{group:(e==null?void 0:e.riskLevel)==="HIGH"?"SYSTEM":"MAINT",label:de((e==null?void 0:e.title)||(e==null?void 0:e.code)||"Tarefa remota"),subtitle:de((e==null?void 0:e.description)||"Comando remoto homologado"),Icon:Zy}}const O1=wa`
  from { opacity: 0; }
  to { opacity: 1; }
`,F1=wa`
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,Gd=wa`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.82); }
`,D1={NORMAL:"Online",WARNING:"Atenção",CRITICAL:"Crítico",OFFLINE:"Offline"};function Uh(e){const o=String(e||"2.3.0").trim(),i=o.match(/(\d+\.\d+(?:\.\d+)?)/);return i?`v${i[1]}`:`v${o}`}function jl(e,o=80,i=92){return e>=i?pe.colors.status.CRITICAL:e>=o?pe.colors.status.WARNING:pe.colors.textPrimary}function kl(e,o=80,i=92,l=pe.colors.brandPrimary){return e>=i?pe.colors.status.CRITICAL:e>=o?pe.colors.status.WARNING:l}const Wh=_.aside`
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
`,Vh=_.header`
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
`,B1=_.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`,H1=_.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
`,Gh=_.span`
  font-family: ${({theme:e})=>e.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.72rem;
  font-weight: 600;
  color: ${({theme:e})=>e.colors.textSecondary};
  white-space: nowrap;
`,qh=_.span`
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
`,U1=_.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
`,co=_.button`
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
`,Kh=_.h2`
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: ${({theme:e})=>e.colors.textPrimary};
  line-height: 1.18;
  word-break: break-word;

  @media (max-height: 700px) {
    font-size: 1.06rem;
  }
`,Yh=_.div`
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
`,Qh=_.button`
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
`,W1=_.select`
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
`,V1=_.div`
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
`,G1=_.div`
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
`,q1=_.div`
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
`,Gu=_.button`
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
`,K1=_.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`,Y1=_.div`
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
`,Nl=_.button`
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
`,Q1=_.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 10px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,qu=_.footer`
  flex-shrink: 0;
  padding: 8px 16px 10px;
  border-top: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurface};
`,X1=_.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding-bottom: 9px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
`,_l=_.div`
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
`,J1=_.div`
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
`,Z1=_.dl`
  display: flex;
  flex-direction: column;
  margin: 0;
`,Ur=_.div`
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
`,Ku=_.button`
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
`,eb=_.div`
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
`,tb=_.button`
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
`,Xh=_.div`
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
`,Jh=_.div`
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
`,nb=_.div`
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
`,rb=_.div`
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
`,ob=_.div`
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
`,sb=_.div`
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
`,ib=_.div`
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
`,Zh=_.button`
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
`,ab=_.section`
  display: flex;
  flex-direction: column;
  gap: 3px;
`,lb=_.div`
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
`,cb=_.div`
  display: flex;
  flex-direction: column;
`,ub=_.button`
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
      animation: ${Gd} 1.1s ease-in-out infinite;
    }
  }

  .act-chev {
    color: ${({theme:e})=>e.colors.textMuted};
    display: inline-flex;
    transition: transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1), color 150ms ease;
  }
`,db=_.div`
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
    animation: ${({$pulsing:e})=>e?Gd:"none"} 1.2s ease-in-out infinite;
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
`,pb=_.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 180px;
`,Ji=_.div`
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
`,fb=_.div`
  display: flex;
  flex-direction: column;
  align-items: ${({$fromTi:e})=>e?"flex-end":"flex-start"};
`,hb=_.div`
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
`,mb=_.form`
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
`,Zi=_.div`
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
`,ea=_.div`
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
`,ta=_.div`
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
`,na=_.div`
  width: 36px;
  height: 36px;
  border-radius: 9px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${({$tone:e,theme:o})=>e==="danger"?"rgba(200, 30, 30, 0.09)":e==="warning"?"rgba(180, 83, 9, 0.1)":o.colors.brandPrimarySubtle};
  color: ${({$tone:e,theme:o})=>e==="danger"?o.colors.status.CRITICAL:e==="warning"?o.colors.status.WARNING:o.colors.brandPrimary};
`,gb=_.ol`
  list-style: none;
  margin: 0;
  padding: 9px 12px;
  border-radius: 9px;
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
`,Yu=_.li`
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
    animation: ${({$state:e})=>e==="active"?Gd:"none"} 1.25s ease-in-out infinite;
  }

  .st-lbl {
    font-size: 0.72rem;
    font-weight: ${({$state:e})=>e==="pending"?500:600};
    color: ${({$state:e,theme:o})=>e==="error"?o.colors.status.CRITICAL:e==="pending"?o.colors.textMuted:o.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,Qu=_.div`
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
`,em=_.div`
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
`,xb=_.dl`
  margin: 0;
  padding: 4px 14px;
  border-radius: 9px;
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  max-height: 260px;
  overflow-y: auto;
`,yb=_.div`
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
`,bb=_.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  max-height: 260px;
  overflow-y: auto;
`,vb=_.label`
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
`,Xs=_.div`
  padding: 10px 12px;
  border-radius: 0 8px 8px 0;
  border-left: 3px solid
    ${({$tone:e,theme:o})=>e==="danger"?o.colors.status.CRITICAL:e==="ok"||e==="brand"?o.colors.brandPrimary:o.colors.status.WARNING};
  background: ${({$tone:e})=>e==="danger"?"rgba(200, 30, 30, 0.06)":e==="ok"||e==="brand"?"rgba(45, 106, 79, 0.08)":"rgba(180, 83, 9, 0.07)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":e==="ok"||e==="brand"?"#166534":"#92400E"};
  font-size: 0.79rem;
  line-height: 1.48;
`,Js=_.div`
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
`,wn=_.button`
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
`;function ra(e,o=!0){const i=Math.max(0,Math.floor(Number(e||0)));if(i<60)return`${i}s`;const l=Math.floor(i/60),d=i%60;if(l<60)return o&&d>0?`${l}m ${d}s`:`${l} min`;const p=Math.floor(l/60),m=l%60;if(p<24)return m>0?`${p}h ${m}m`:`${p}h`;const g=Math.floor(p/24),x=p%24;return x>0?`${g}d ${x}h`:`${g} dia(s)`}function wb(e){const o=de(e||"").trim();if(!o)return{structured:!1,items:[],message:""};const i=o.split("|").map(p=>p.trim()).filter(Boolean),l=[];let d=i.length>=2;for(const p of i){const m=p.indexOf(":");m>0&&m<36&&m<p.length-1?l.push({label:p.slice(0,m).trim(),value:p.slice(m+1).trim()}):d=!1}return d&&l.length>=2?{structured:!0,items:l,message:o}:{structured:!1,items:[],message:o}}function tm(e){return e==="FAILED"?{label:"Falha",tone:"danger",color:pe.colors.status.CRITICAL,bg:pe.colors.statusBg.CRITICAL,lead:"A tarefa retornou erro durante a execução"}:e==="EXPIRED"?{label:"Expirado",tone:"danger",color:pe.colors.status.CRITICAL,bg:pe.colors.statusBg.CRITICAL,lead:"Tempo limite atingido sem resposta do agente"}:e==="RUNNING"?{label:"Executando",tone:"brand",color:pe.colors.brandPrimary,bg:"rgba(45, 106, 79, 0.1)",lead:"Enviando ordem assinada ao agente Windows"}:e==="DISPATCHED"||e==="PENDING"?{label:"Na fila do agente",tone:"warning",color:pe.colors.status.WARNING,bg:pe.colors.statusBg.WARNING,lead:"Aguardando retorno real do equipamento"}:{label:"Concluído",tone:"ok",color:pe.colors.status.NORMAL,bg:pe.colors.statusBg.NORMAL,lead:"Execução concluída com sucesso"}}function Sb({telemetryHistory:e=[]}){const o=Array.isArray(e)&&e.length>=2,{cpuPath:i,cpuAreaPath:l,ramPath:d,lastCpuPt:p}=w.useMemo(()=>{if(!o)return{cpuPath:"",cpuAreaPath:"",ramPath:"",lastCpuPt:null};const m=e.slice(0,14).reverse(),g=400,x=36,B=(g-6)/Math.max(1,m.length-1),C=U=>m.map((V,E)=>{const R=Math.min(100,Math.max(0,Number(V[U]||0)));return{x:Number((E*B+2).toFixed(1)),y:Number((x-R/100*(x-8)-4).toFixed(1))}}),I=C("cpu_usage_pct"),L=C("ram_usage_pct"),Z=U=>U.map((V,E)=>`${E===0?"M":"L"}${V.x},${V.y}`).join(" "),oe=Z(I),se=`${oe} L${I[I.length-1].x},${x} L${I[0].x},${x} Z`;return{cpuPath:oe,cpuAreaPath:se,ramPath:Z(L),lastCpuPt:I[I.length-1]}},[o,e]);return r.jsxs(J1,{children:[r.jsxs("div",{className:"spark-head",children:[r.jsxs("span",{children:["Histórico de uso (",e.length,")"]}),r.jsxs("div",{className:"spark-legend",children:[r.jsxs("span",{children:[r.jsx("i",{style:{background:pe.colors.brandPrimary}})," CPU"]}),r.jsxs("span",{children:[r.jsx("i",{style:{background:pe.colors.status.OFFLINE}})," RAM"]})]})]}),o?r.jsxs("svg",{width:"100%",height:"36",viewBox:"0 0 400 36",preserveAspectRatio:"xMidYMid meet",children:[r.jsx("defs",{children:r.jsxs("linearGradient",{id:"pulsoCpuGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[r.jsx("stop",{offset:"0%",stopColor:"#2D6A4F",stopOpacity:"0.2"}),r.jsx("stop",{offset:"100%",stopColor:"#2D6A4F",stopOpacity:"0.01"})]})}),r.jsx("line",{x1:"0",y1:"12",x2:"400",y2:"12",stroke:"rgba(30,36,32,0.06)"}),r.jsx("line",{x1:"0",y1:"24",x2:"400",y2:"24",stroke:"rgba(30,36,32,0.06)"}),r.jsx("path",{d:l,fill:"url(#pulsoCpuGrad)"}),r.jsx("path",{d,fill:"none",stroke:"#64748B",strokeWidth:"1.4",strokeDasharray:"3 2"}),r.jsx("path",{d:i,fill:"none",stroke:"#2D6A4F",strokeWidth:"1.9"}),p&&r.jsx("circle",{cx:p.x,cy:p.y,r:"3",fill:"#2D6A4F"})]}):r.jsx("span",{className:"spark-empty",children:"Aguardando ao menos 2 leituras reais para traçar a série temporal."})]})}const jb=["Suporte ao usuário","Configuração de impressora","Verificação de rede / internet","Manutenção preventiva"];function nm(e){if(!e||e.require_session_reason===void 0||e.require_session_reason===null)return!0;const o=e.require_session_reason;if(typeof o=="boolean")return o;if(typeof o=="string"){const i=o.trim().toLowerCase();return i==="true"||Number(i)===1}return!!Number(o)}function El(e){const o=String(e||"").replace(/\s+/g,"");return o?/^\d{9}$/.test(o)?`${o.slice(0,3)} ${o.slice(3,6)} ${o.slice(6)}`:o:"—"}function kb({token:e=null,diagnostics:o,units:i=[],chatMessages:l=[],taskCatalog:d=[],currentUser:p,requestedTab:m=null,policySyncNonce:g=0,remoteSyncNonce:x=0,energySyncNonce:B=0,softwareSyncNonce:C=0,healthThresholds:I=null,onManageMachinePolicies:L=null,onOpenRemoteSettings:Z=null,onOpenMachineAudit:oe=null,onDispatchTask:se,onLoadPrinters:U,onRefreshTelemetryNow:V,onUpdateMachineAgent:E,onSendMessage:R,onAckMessages:ue=null,onUpdateLocation:Y,onDeleteMachine:fe,onFocusCamera:ie,onClose:je=null}){var En,Xr,mr,Cn,qn,Jr,Ge,yo,Zr,Kn,bo,un,Ko;const[y,Fe]=w.useState(null),[ge,be]=w.useState(null),[F,ae]=w.useState(null),[ze,Re]=w.useState(""),[Se,A]=w.useState(null),[W,X]=w.useState(!1),[S,D]=w.useState({idle:"",active:""}),[ke,he]=w.useState(!1),[Me,xe]=w.useState(!1),[G,ce]=w.useState({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),[Te,O]=w.useState(!1),[Ke,et]=w.useState(""),[yt,At]=w.useState(!1),[Yt,at]=w.useState(null),[Ye,Nt]=w.useState(null),[Ht,Qt]=w.useState(null),[Ut,gn]=w.useState("ALL"),[it,kn]=w.useState(!1),[Qe,Wt]=w.useState("DIAG"),[Tt,sn]=w.useState({loading:!1,items:[],updatedAt:null,loadedMachineId:null,error:""}),[Xt,Ct]=w.useState(""),[bt,Hn]=w.useState("ALL"),[ir,$r]=w.useState(!1),[Pt,ar]=w.useState(null),[Rr,Ir]=w.useState(Date.now()),[Xe,q]=w.useState(null),[Je,vt]=w.useState({open:!1,task:null}),[Ar,lr]=w.useState(!1),qr=w.useRef(null),cr=w.useRef(null),Nn=w.useRef(null),mo=w.useRef(0),Tr=w.useRef(0);function Un(){Tr.current=mo.current,Nt(null)}w.useEffect(()=>{const k=setInterval(()=>Ir(Date.now()),1e3);return()=>clearInterval(k)},[]);const pt=((En=o==null?void 0:o.machine)==null?void 0:En.id)||null;w.useEffect(()=>{if(!e||!pt){be(null);return}let k=!1;return Ae.getMachineEffectivePolicy(e,pt).then(H=>{k||be(H||null)}).catch(()=>{k||be(null)}),()=>{k=!0}},[e,pt,g]),w.useEffect(()=>{if(!e||!pt){A(null),X(!1);return}let k=!1;return Ae.getMachineEnergyDetail(e,pt,30).then(H=>{var Q,Ee;k||(A(H||null),D({idle:((Q=H==null?void 0:H.calibration)==null?void 0:Q.custom_idle_watts)!=null?String(H.calibration.custom_idle_watts):"",active:((Ee=H==null?void 0:H.calibration)==null?void 0:Ee.custom_active_watts)!=null?String(H.calibration.custom_active_watts):""}))}).catch(()=>{k||A(null)}),()=>{k=!0}},[e,pt,B]),w.useEffect(()=>{if(!e||!pt){ae(null),Re("");return}let k=!1;return Re(""),Ae.getMachineRemoteStatus(e,pt).then(H=>{k||(ae(H||null),Re(""),H&&!H.active_session&&ce(Q=>Q.open&&Q.step==="ACTIVE"&&!Q.busy?(at({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),{open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}):Q))}).catch(H=>{k||(ae(null),Re((H==null?void 0:H.message)||"Não foi possível consultar o status do acesso remoto."))}),()=>{k=!0}},[e,pt,x]),w.useEffect(()=>{ce({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1})},[pt]),w.useEffect(()=>{if(G.open&&G.step==="CONFIRM"){const k=setTimeout(()=>{var H;try{(H=cr.current)==null||H.focus()}catch{}},40);return()=>clearTimeout(k)}},[G.open,G.step]);async function ur(){if(!(!e||!pt))try{const k=await Ae.getMachineRemoteStatus(e,pt);ae(k||null),Re("")}catch(k){Re((k==null?void 0:k.message)||"Não foi possível consultar o status do acesso remoto.")}}async function vs(k){var Ee,Be,Ue;if(k&&k.preventDefault&&k.preventDefault(),!e||!pt)return;const H=nm(F),Q=G.reason.trim();if(H&&Q.length<5){ce(me=>({...me,error:"Informe o motivo ou número do chamado (mínimo 5 caracteres) para iniciar o acesso remoto — ou selecione um atalho rápido abaixo."}));try{(Ee=cr.current)==null||Ee.focus()}catch{}return}ce(me=>({...me,busy:!0,error:""}));try{const me=await Ae.startRemoteSession(e,pt,{reason:Q});if(ce(He=>({...He,open:!0,step:"ACTIVE",busy:!1,error:"",session:me.session||null,connection:me.connection||null,showPassword:!1,copiedPass:!1})),ur(),(Be=me==null?void 0:me.connection)!=null&&Be.launch_uri&&typeof window<"u"&&!((Ue=window.navigator)!=null&&Ue.webdriver))try{const He=document.createElement("iframe");He.style.display="none",He.src=me.connection.launch_uri,document.body.appendChild(He),setTimeout(()=>{try{He.remove()}catch{}},2500)}catch{}}catch(me){ce(He=>({...He,busy:!1,error:me.message}))}}async function _n(k){if(!(!e||!k)){ce(H=>({...H,ending:!0,error:""}));try{await Ae.endRemoteSession(e,k),ae(H=>H&&{...H,active_session:null}),ce({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),at({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),ur()}catch(H){ce(Q=>({...Q,ending:!1,error:H.message}))}}}w.useEffect(()=>()=>{Nn.current&&clearTimeout(Nn.current)},[]);const lt=!!(Ye||Xe!=null&&Xe.open||Je.open||Ar||G.open);w.useEffect(()=>{if(!lt)return;function k(H){H.key==="Escape"&&(Ye?Un():G.open?ce(Q=>({...Q,open:!1})):Xe!=null&&Xe.open?q(null):Je.open?vt({open:!1,task:null}):Ar&&lr(!1))}return window.addEventListener("keydown",k),()=>window.removeEventListener("keydown",k)},[lt,Ye,Xe==null?void 0:Xe.open,Je.open,Ar]),w.useEffect(()=>{Qe==="CHAT"&&qr.current&&(qr.current.scrollTop=qr.current.scrollHeight)},[l.length,Qe]);const Mt=((Xr=o==null?void 0:o.machine)==null?void 0:Xr.id)||null,an=Math.max(0,Number(((mr=o==null?void 0:o.machine)==null?void 0:mr.pending_messages_count)||0)),Pr=w.useRef("");w.useEffect(()=>{$r(!1),Qt(null),Ct(""),Hn("ALL"),Pr.current=""},[Mt]),w.useEffect(()=>{if(!e||!Mt||it||Qe!=="SOFTWARE")return;let k=!1;return sn(H=>({...H,loading:H.loadedMachineId!==Mt||H.items.length===0,error:""})),Ae.getMachineSoftware(e,Mt).then(H=>{k||sn({loading:!1,items:Array.isArray(H==null?void 0:H.items)?H.items:[],updatedAt:(H==null?void 0:H.software_updated_at)||null,loadedMachineId:Mt,error:""})}).catch(H=>{k||sn(Q=>({...Q,loading:!1,loadedMachineId:Mt,error:(H==null?void 0:H.message)||"Não foi possível carregar os programas instalados."}))}),()=>{k=!0}},[e,Mt,Qe,it,C,(Cn=o==null?void 0:o.machine)==null?void 0:Cn.software_count,(qn=o==null?void 0:o.machine)==null?void 0:qn.software_updated_at]),w.useEffect(()=>{if(Qe!=="CHAT"||it||!Mt||an<=0||!ue||(p==null?void 0:p.role)==="VIEWER")return;const k=`${Mt}:${an}:${l.length}`;Pr.current!==k&&(Pr.current=k,ue(Mt))},[Qe,it,Mt,an,l.length,ue,p==null?void 0:p.role]),w.useEffect(()=>{m!=null&&m.tab&&["DIAG","SOFTWARE","ACTIONS","CHAT"].includes(m.tab)&&(Wt(m.tab),kn(!1))},[m==null?void 0:m.nonce,m==null?void 0:m.tab]);const gt=((Jr=o==null?void 0:o.tasks)==null?void 0:Jr[0])||null;w.useEffect(()=>{if(!(!gt||!Ye)&&(Ye.taskId===gt.task_id||Ye.taskCode===gt.task_code&&Ye.status==="RUNNING")&&gt.output_summary){const k={...Ye,taskId:gt.task_id,status:gt.status||"COMPLETED",summary:de(gt.output_summary),timestamp:new Date(gt.completed_at||gt.issued_at||Date.now()).toLocaleTimeString("pt-BR")};Nt(k),Qt(k),at({type:"ok",text:`${Ye.title}: ${de(gt.output_summary)}`})}},[gt==null?void 0:gt.task_id,gt==null?void 0:gt.status,gt==null?void 0:gt.output_summary]);function dr(k,H){var Ee;const Q=String(H||"").trim();Q&&((Ee=navigator==null?void 0:navigator.clipboard)!=null&&Ee.writeText&&navigator.clipboard.writeText(Q).catch(()=>{}),ar(k),Nn.current&&clearTimeout(Nn.current),Nn.current=setTimeout(()=>ar(null),1800))}const J=(o==null?void 0:o.machine)||null;if(!J)return r.jsx(Wh,{$collapsed:it,"aria-label":"Painel de diagnóstico da estação",children:r.jsxs(Vh,{style:{borderBottom:"none"},children:[r.jsx(Gh,{children:"Aguardando agentes"}),r.jsx(Kh,{children:"Nenhuma estação selecionada"}),r.jsx(Yh,{children:r.jsx("span",{className:"loc-text",style:{whiteSpace:"normal"},children:"Clique em um equipamento na maquete ou instale o Agente Windows para iniciar o monitoramento."})})]})});const{tasks:zn=[],telemetry:Go=[],telemetryHistory:go=[]}=o,Mr=Go.length>0?Go:go,Jt=Mr[0]||null,ln=Number(J.cpu_usage_pct)>0?Number(J.cpu_usage_pct):Number((Jt==null?void 0:Jt.cpu_usage_pct)||0),pr=Number(J.ram_usage_pct)>0?Number(J.ram_usage_pct):Number((Jt==null?void 0:Jt.ram_usage_pct)||0),Ln=Number(J.disk_usage_pct)>0?Number(J.disk_usage_pct):Number((Jt==null?void 0:Jt.disk_usage_pct)||0),cn=Number(J.temperature_c)>0?Number(J.temperature_c):Number((Jt==null?void 0:Jt.temperature_c)||0),ot=pe.colors.status[J.health_status]||pe.colors.status.NORMAL,gi=pe.colors.statusBg[J.health_status]||"rgba(30, 36, 32, 0.06)",Kr=Math.max(0,Number(J.idle_seconds||0)),xo=J.health_status==="OFFLINE",Wn=J.last_seen_at?Math.max(0,Math.floor((Rr-new Date(J.last_seen_at).getTime())/1e3)):0,xi=J.last_seen_at?Math.max(0,Math.floor((Rr-new Date(J.last_seen_at).getTime())/1e3)):0,On=!xo&&Kr>0?Kr+Math.min(xi,3):Kr,Yr=zd(J.agent_version,"2.3.0"),zt=ra(J.uptime_seconds||0,!1),Vn=xo?Wn>=86400?{badge:"Inativo >24h",alertIcon:!0,color:pe.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Desligado há ${ra(Wn)}`}:{badge:"Offline",alertIcon:!1,color:pe.colors.status.OFFLINE,bg:pe.colors.bgSurfaceSubtle,headline:`Desligado há ${ra(Wn)}`}:On>=86400?{badge:"Inativo >24h",alertIcon:!0,color:pe.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Sem interação há ${ra(On)}`}:Yr?{badge:Uh(J.agent_version||"2.2.0"),alertIcon:!1,color:pe.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.07)",headline:"Agente desatualizado · atualização recomendada"}:On<180?{badge:`Ligado ${zt}`,alertIcon:!1,color:pe.colors.status.NORMAL,bg:pe.colors.bgSurfaceSubtle,headline:"Em uso ativo agora"}:{badge:`Ligado ${zt}`,alertIcon:!1,color:pe.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.06)",headline:`Ocioso há ${ra(On)}`};async function xn(){O(!0),at(null);try{const k=await V(J.id);at({type:"ok",text:k.message||"Telemetria atualizada em tempo real."})}catch(k){at({type:"err",text:`Falha na coleta: ${k.message}`})}finally{O(!1)}}async function Qr(k){if(k.preventDefault(),!(!Ke.trim()||!R)){At(!0);try{await R(J.id,Ke.trim()),at({type:"ok",text:`Mensagem enviada para ${J.hostname}.`}),et("")}catch(H){at({type:"err",text:`Falha ao enviar mensagem: ${H.message}`})}finally{At(!1)}}}async function fr(k){const H=k.target.value;if(!H||!Y)return;const[Q,Ee]=H.split(":").map(Number);if(!(!Q||!Ee))try{await Y(J.id,{unitId:Q,sectorId:Ee}),$r(!1),at({type:"ok",text:"Localização da estação atualizada."})}catch(Be){at({type:"err",text:`Erro ao mover estação: ${Be.message}`})}}async function yi(k){if(k.code==="INSTALL_APPROVED_PRINTER"){nt(k);return}if(k.code==="REBOOT_WORKSTATION"){vt({open:!0,task:k});return}await Gn(k)}async function Gn(k,H={}){var He,ct;const Ee=Xi(k).label||de(k.title),Be=++mo.current,Ue=qe=>{Qt(qe),Tr.current!==Be&&Nt(qe)};Fe(k.code),at({type:"busy",text:`Executando "${Ee}" em ${J.hostname}...`});const me={taskId:null,taskCode:k.code,title:Ee,status:"RUNNING",summary:`Enviando "${Ee}" para o Agente Windows (${J.ip_address})...`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:k,paramsRef:H};Nt(me),Qt(me);try{if(k.code==="SYNC_TELEMETRY_NOW"&&V){const _t=await V(J.id),dn=`Estação: ${J.hostname} | IPv4: ${J.ip_address} | CPU: ${ln.toFixed(1)}% | RAM: ${pr.toFixed(1)}% | Disco: ${Ln.toFixed(1)}% | Temperatura: ${cn>0?`${cn.toFixed(1)}°C`:"N/D"}`;at({type:"ok",text:_t.message||dn}),Ue({taskId:`sync_${Date.now().toString().slice(-5)}`,taskCode:k.code,title:Ee,status:"COMPLETED",summary:dn,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:k,paramsRef:H});return}if(k.code==="UPDATE_AGENT"&&E){const dn=(await E(J.id)).message||"Atualização OTA silenciosa despachada para o computador.";at({type:"ok",text:`${Ee}: ${dn}`}),Ue({taskId:`ota_${Date.now().toString().slice(-5)}`,taskCode:k.code,title:Ee,status:"COMPLETED",summary:dn,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:k,paramsRef:H});return}const qe=await se({machineId:J.id,taskCode:k.code,parameters:H}),wt=((He=qe==null?void 0:qe.task)==null?void 0:He.status)||"DISPATCHED",nn=wt==="DISPATCHED"||wt==="PENDING";at({type:nn?"busy":wt==="FAILED"?"err":"ok",text:nn?`Ordem enfileirada para ${J.hostname} (aguardando execução real do agente).`:`Retorno de ${J.hostname}: ${de(((ct=qe==null?void 0:qe.task)==null?void 0:ct.output_summary)||wt)}`}),qe!=null&&qe.task&&Ue({taskId:qe.task.task_id,taskCode:qe.task.task_code,title:Ee,status:wt,summary:de(qe.task.output_summary)||"Ordem autenticada na fila do Agente Windows. O retorno real aparecerá automaticamente assim que a estação concluir a tarefa (TTL 120s).",timestamp:new Date(qe.task.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:k,paramsRef:H})}catch(qe){at({type:"err",text:`Falha: ${qe.message}`}),Ue({taskId:null,taskCode:k.code,title:Ee,status:"FAILED",summary:`Erro ao despachar comando: ${qe.message}`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:k,paramsRef:H})}finally{Fe(null)}}async function nt(k){q({open:!0,task:k,loading:!0,printers:[],selectedId:null,error:null});try{const H=U?await U(J.unit_id,J.id):[];q(Q=>{var Ee;return Q&&{...Q,loading:!1,printers:H,selectedId:((Ee=H[0])==null?void 0:Ee.id)??null,error:H.length?null:"Nenhuma impressora encontrada na rede desta estação. Verifique se o agente já enviou um heartbeat com a descoberta."}})}catch(H){const Q=String((H==null?void 0:H.message)||""),Ee=/Rota n[ãa]o encontrada|404/i.test(Q);q(Be=>Be&&{...Be,loading:!1,error:Ee?"Servidor desatualizado: a rota /api/printers não existe no backend em execução.":`Falha ao carregar impressoras: ${Q}`})}}async function hr(){if(!Xe)return;const k=Xe.printers.find(Q=>Q.id===Xe.selectedId);if(!k)return;const H=Xe.task;q(null),await Gn(H,{printer_ip:k.ip_address,printer_name:k.name})}async function Lt(){const k=Je.task;vt({open:!1,task:null}),k&&await Gn(k)}const qo=i.length>0&&!!Y&&(p==null?void 0:p.role)!=="VIEWER",Pe=!!oe&&(p==null?void 0:p.role)==="ADMIN_N2";return r.jsxs(r.Fragment,{children:[r.jsxs(Wh,{$collapsed:it,"aria-label":"Painel inspetor do computador",children:[r.jsxs(Vh,{children:[r.jsxs(B1,{children:[r.jsxs(H1,{children:[r.jsxs(Gh,{children:["#",J.id," · ",Uh(J.agent_version)]}),r.jsxs(qh,{$color:ot,$bgColor:gi,children:[r.jsx("span",{className:"dot"}),D1[J.health_status]||J.health_status]})]}),r.jsxs(U1,{children:[r.jsx(co,{type:"button",onClick:ie,title:"Focar câmera nesta estação","aria-label":"Focar câmera nesta estação",children:r.jsx(Jy,{size:15})}),r.jsx(co,{type:"button","data-desktop-only-tool":"true",onClick:()=>kn(k=>!k),title:it?"Expandir painel":"Recolher painel","aria-label":it?"Expandir painel":"Recolher painel",children:it?r.jsx(Ud,{size:15}):r.jsx(wd,{size:15})}),fe&&(p==null?void 0:p.role)!=="VIEWER"&&r.jsx(co,{type:"button",$danger:!0,onClick:()=>lr(!0),title:"Remover equipamento do painel","aria-label":"Remover equipamento do painel",children:r.jsx(Ql,{size:15})}),je&&r.jsx(co,{type:"button","data-drawer-close":"true",onClick:je,title:"Fechar painel inspetor","aria-label":"Fechar painel inspetor",children:r.jsx(Wr,{size:16})})]})]}),r.jsxs("div",{children:[r.jsx(Kh,{children:de(J.hostname)}),r.jsxs(Yh,{children:[r.jsxs("span",{className:"loc-text",title:`${de(J.unit_name)} · ${de(J.sector_name)}`,children:[de(J.unit_name)," · ",de(J.sector_name)]}),!it&&(qo||Pe)&&r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5,flexShrink:0},children:[qo&&r.jsxs(Qh,{type:"button",$open:ir,onClick:()=>$r(k=>!k),"aria-expanded":ir,title:"Mover estação para outra unidade ou setor",children:[r.jsx(Zl,{size:11}),r.jsx("span",{children:ir?"Fechar":"Mover"})]}),Pe&&r.jsxs(Qh,{type:"button","data-drawer-open-audit":"true",onClick:()=>oe(J),title:"Abrir trilha de auditoria filtrada nesta estação",children:[r.jsx(Jl,{size:11}),r.jsx("span",{children:"Auditoria"})]})]})]})]}),ir&&qo&&!it&&r.jsx(W1,{"aria-label":"Selecionar nova unidade e setor da estação",value:`${J.unit_id}:${J.sector_id}`,onChange:fr,children:i.map(k=>(k.sectors||[]).map(H=>r.jsxs("option",{value:`${k.id}:${H.id}`,children:[de(k.name)," — ",de(H.name)]},`${k.id}:${H.id}`)))}),r.jsxs(V1,{$bg:Vn.bg,$color:Vn.color,children:[r.jsxs("span",{className:"act-left",children:[r.jsx("span",{className:"act-dot"}),r.jsx("span",{className:"act-headline",children:Vn.headline})]}),r.jsxs("span",{className:"act-right",children:[Vn.alertIcon&&r.jsx(xs,{size:12}),r.jsx("span",{children:Vn.badge})]})]})]}),!it&&r.jsxs(G1,{role:"tablist","aria-label":"Abas do inspetor de estação",children:[r.jsx(Nl,{type:"button",role:"tab","aria-selected":Qe==="DIAG",$active:Qe==="DIAG",onClick:()=>Wt("DIAG"),children:r.jsx("span",{children:"Visão geral"})}),r.jsxs(Nl,{type:"button",role:"tab","data-drawer-software-tab":"true","aria-selected":Qe==="SOFTWARE",$active:Qe==="SOFTWARE",onClick:()=>Wt("SOFTWARE"),children:[r.jsx("span",{children:"Programas"}),(()=>{const k=Tt.loadedMachineId===J.id?Tt.items.length:Number(J.software_count||0);return k>0?r.jsx("span",{className:"tab-count","data-drawer-software-badge":"true",children:k}):null})()]}),r.jsxs(Nl,{type:"button",role:"tab","aria-selected":Qe==="ACTIONS",$active:Qe==="ACTIONS",onClick:()=>Wt("ACTIONS"),children:[r.jsx("span",{children:"Ações"}),r.jsx("span",{className:"tab-count",children:d.length})]}),R&&r.jsxs(Nl,{type:"button",role:"tab","aria-selected":Qe==="CHAT",$active:Qe==="CHAT",$highlight:an>0,"data-drawer-chat-tab":"true",onClick:()=>Wt("CHAT"),children:[r.jsx("span",{children:"Chat"}),an>0&&r.jsx("span",{className:"tab-count","data-drawer-chat-badge":"true",children:an})]})]}),r.jsxs(Q1,{ref:Qe==="CHAT"?qr:null,children:[(it||Qe==="DIAG")&&r.jsxs(r.Fragment,{children:[r.jsx(X1,{children:(()=>{const k=(I==null?void 0:I.cpu_warning_pct)??80,H=(I==null?void 0:I.cpu_critical_pct)??95,Q=(I==null?void 0:I.ram_warning_pct)??85,Ee=(I==null?void 0:I.ram_critical_pct)??95,Be=(I==null?void 0:I.disk_warning_pct)??85,Ue=(I==null?void 0:I.disk_critical_pct)??95,me=(I==null?void 0:I.temp_warning_c)??75,He=(I==null?void 0:I.temp_critical_c)??85;return r.jsxs(r.Fragment,{children:[r.jsxs(_l,{$tone:jl(ln,k,H),children:[r.jsx("span",{className:"m-lbl",children:"CPU"}),r.jsxs("span",{className:"m-val",children:[ln.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,ln)}%`,background:kl(ln,k,H)}})})]}),r.jsxs(_l,{$tone:jl(pr,Q,Ee),children:[r.jsx("span",{className:"m-lbl",children:"RAM"}),r.jsxs("span",{className:"m-val",children:[pr.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,pr)}%`,background:kl(pr,Q,Ee,pe.colors.brandPrimaryLight)}})})]}),r.jsxs(_l,{$tone:jl(Ln,Be,Ue),children:[r.jsx("span",{className:"m-lbl",children:"Disco"}),r.jsxs("span",{className:"m-val",children:[Ln.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,Ln)}%`,background:kl(Ln,Be,Ue,pe.colors.status.OFFLINE)}})})]}),r.jsxs(_l,{$tone:cn>0?jl(cn,me,He):pe.colors.textMuted,children:[r.jsx("span",{className:"m-lbl",children:"Temp."}),r.jsx("span",{className:"m-val",children:cn>0?`${cn.toFixed(0)}°C`:"N/D"}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${cn>0?Math.min(100,cn/95*100):0}%`,background:kl(cn,me,He,pe.colors.brandPrimaryLight)}})})]})]})})()}),xo&&r.jsxs(eb,{children:[r.jsx("strong",{children:"Equipamento desconectado."})," Último contato em"," ",J.last_seen_at?new Date(J.last_seen_at).toLocaleString("pt-BR"):"horário anterior","."]}),!it&&r.jsxs(r.Fragment,{children:[r.jsx(Sb,{telemetryHistory:Mr}),r.jsxs(Z1,{children:[r.jsxs(Ur,{children:[r.jsx("dt",{children:"Endereço IP"}),r.jsx("dd",{className:"mono",children:r.jsxs(Ku,{type:"button",$copied:Pt==="ip",onClick:()=>dr("ip",J.ip_address),title:"Copiar endereço IPv4",children:[r.jsx("span",{children:J.ip_address||"0.0.0.0"}),r.jsx("span",{className:"copy-ico",children:Pt==="ip"?r.jsx(rr,{size:13}):r.jsx(si,{size:12})})]})})]}),r.jsxs(Ur,{children:[r.jsx("dt",{children:"Endereço MAC"}),r.jsx("dd",{className:"mono",children:J.mac_address?r.jsxs(Ku,{type:"button",$copied:Pt==="mac",onClick:()=>dr("mac",J.mac_address),title:"Copiar endereço MAC",children:[r.jsx("span",{children:J.mac_address}),r.jsx("span",{className:"copy-ico",children:Pt==="mac"?r.jsx(rr,{size:13}):r.jsx(si,{size:12})})]}):r.jsx("span",{style:{color:pe.colors.textMuted},children:"Não informado"})})]}),r.jsxs(Ur,{children:[r.jsx("dt",{children:"Usuário logado"}),r.jsx("dd",{"data-drawer-logged-user":"true",children:J.health_status==="OFFLINE"?r.jsx("span",{style:{color:pe.colors.textMuted},children:"Offline"}):J.logged_user?r.jsxs("span",{children:[r.jsx("strong",{className:"mono",children:J.logged_user}),J.logged_user_display&&J.logged_user_display.toLowerCase()!==String(J.logged_user).toLowerCase()&&r.jsxs("span",{style:{color:pe.colors.textSecondary,fontWeight:400},children:[" ","· ",de(J.logged_user_display)]})]}):r.jsx("span",{style:{color:pe.colors.textMuted},children:"Nenhum usuário ativo"})})]}),r.jsxs(Ur,{children:[r.jsx("dt",{children:"Spooler de impressão"}),r.jsxs("dd",{style:{color:J.spooler_running?pe.colors.status.NORMAL:pe.colors.status.CRITICAL},children:[r.jsx(Wo,{size:13}),r.jsx("span",{children:J.spooler_running?"Ativo":"Parado"})]})]}),r.jsxs(Ur,{children:[r.jsx("dt",{children:"Equipamento"}),r.jsxs("dd",{children:[de(J.manufacturer||"N/D")," ",de(J.model||"")]})]}),r.jsxs(Ur,{children:[r.jsx("dt",{children:"Serial"}),r.jsx("dd",{className:"mono",children:J.serial_number?r.jsxs(Ku,{type:"button",$copied:Pt==="serial",onClick:()=>dr("serial",J.serial_number),title:`Copiar serial (confiança ${J.identity_confidence||"LOW"})`,children:[r.jsx("span",{children:J.serial_number}),r.jsx("span",{style:{color:pe.colors.textMuted,fontSize:"0.68rem"},children:J.identity_confidence||"LOW"}),r.jsx("span",{className:"copy-ico",children:Pt==="serial"?r.jsx(rr,{size:13}):r.jsx(si,{size:12})})]}):r.jsx("span",{style:{color:pe.colors.textMuted},children:"Não informado"})})]}),r.jsxs(Ur,{children:[r.jsx("dt",{children:"Tipo"}),r.jsx("dd",{children:(p==null?void 0:p.role)==="ADMIN_N2"?r.jsx("select",{"data-drawer-chassis-select":"true",disabled:Me,value:xg(J),onChange:async k=>{const H=k.target.value;if(!(!e||!pt)){xe(!0);try{await Ae.updateMachineChassisType(e,pt,H),at({type:"ok",text:`Tipo atualizado para ${Bh(H)} (mapa 3D e energia sincronizados).`})}catch(Q){at({type:"err",text:Q.message})}finally{xe(!1)}}},style:{height:26,padding:"0 8px",borderRadius:5,border:`1px solid ${pe.colors.borderStrong}`,background:pe.colors.bgSurface,color:pe.colors.textPrimary,fontSize:"0.75rem",fontWeight:600,cursor:"pointer"},children:A1.map(k=>r.jsx("option",{value:k.value,children:k.label},k.value))}):r.jsx("span",{children:Bh(J)})})]}),r.jsxs(Ur,{children:[r.jsx("dt",{children:"Processador"}),r.jsx("dd",{children:de(J.cpu_model||J.processor||"Não informado")})]}),r.jsxs(Ur,{children:[r.jsx("dt",{children:"Memória e disco"}),r.jsxs("dd",{className:"mono",children:[P1(J)||8," GB ·"," ",J.disk_total_gb||0," GB ",J.disk_type||"N/D"]})]}),r.jsxs(Ur,{children:[r.jsx("dt",{children:"Sistema"}),r.jsx("dd",{children:de(J.os_version||"Windows")})]})]}),Se&&(()=>{var He,ct,qe,wt;const k=Se.live_estimate||{},H=Se.installed_projection||{},Q=Se.period_summary||{},Ee=Se.hardware_profile||{},Be=(p==null?void 0:p.role)==="ADMIN_N2",Ue=Ee.power_plan==="HIGH_PERFORMANCE"?"Alto Desempenho":Ee.power_plan==="POWER_SAVER"?"Economia":Ee.power_plan==="BALANCED"?"Equilibrado":"Padrão";async function me(nn=!1){if(!(!e||!pt)){he(!0);try{const _t=await Ae.updateMachineEnergyCalibration(e,pt,nn?{custom_idle_watts:null,custom_active_watts:null}:{custom_idle_watts:S.idle!==""?Number(S.idle):null,custom_active_watts:S.active!==""?Number(S.active):null});_t!=null&&_t.detail&&A(_t.detail),X(!1),at({type:"ok",text:nn?"Calibração manual removida — cálculo automático por hardware restaurado.":"Potência (W) calibrada com sucesso para esta estação."})}catch(_t){at({type:"err",text:_t.message})}finally{he(!1)}}}return r.jsxs(Xh,{"data-machine-energy-card":"true",style:{marginTop:10},children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[r.jsx(Bo,{size:13}),r.jsx("span",{children:"Consumo de energia"})]}),r.jsx("span",{className:"ps-pill",style:{background:k.total_watts>0?"rgba(45,106,79,0.12)":"rgba(100,116,139,0.12)",color:k.total_watts>0?"#166534":"#475569",fontFamily:"monospace"},children:k.total_watts>0?`${Math.round(k.total_watts)} W agora`:"0 W (offline)"})]}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, minmax(0, 1fr))",gap:6},children:[r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Real (30d)"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem"},children:["R$ ",Number(Q.cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(Q.kwh||0).toFixed(2).replace(".",",")," kWh"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Projeção/mês"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:"#166534"},children:["R$ ",Number(H.cost_per_month_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:["R$ ",Number(H.cost_per_day_brl||0).toFixed(2).replace(".",","),"/dia"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Fora exped."}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:Q.after_hours_cost_brl>0?"#B45309":"#334155"},children:["R$ ",Number(Q.after_hours_cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(Q.after_hours_hours||0).toFixed(1).replace(".",","),"h"]})]})]}),r.jsxs("div",{className:"ps-counts",children:["CPU ",Math.round(((He=k.breakdown)==null?void 0:He.cpu_watts)||0),"W · Plataforma"," ",Math.round((((ct=k.breakdown)==null?void 0:ct.platform_watts)||0)+(((qe=k.breakdown)==null?void 0:qe.psu_loss_watts)||0)),"W · Monitor"," ",Math.round(((wt=k.breakdown)==null?void 0:wt.monitors_watts)||0),"W · Plano: ",r.jsx("strong",{children:Ue})]}),Array.isArray(k.warnings)&&k.warnings.length>0&&r.jsx("div",{className:"ps-event",children:k.warnings[0]}),W&&Be?r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6,background:"#fff",padding:8,borderRadius:6,border:"1px solid rgba(30,36,32,0.1)"},children:[r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6},children:[r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Ocioso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 45",value:S.idle,onChange:nn=>D(_t=>({..._t,idle:nn.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]}),r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Em uso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 85",value:S.active,onChange:nn=>D(_t=>({..._t,active:nn.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]})]}),r.jsxs("div",{style:{display:"flex",gap:6,justifyContent:"flex-end"},children:[r.jsx("button",{type:"button",className:"ps-link",disabled:ke,onClick:()=>me(!0),children:"Restaurar auto"}),r.jsx("button",{type:"button",className:"ps-link",disabled:ke,onClick:()=>X(!1),children:"Cancelar"}),r.jsx("button",{type:"button",className:"ps-link",disabled:ke,style:{background:"#2D6A4F",color:"#fff",borderColor:"#2D6A4F"},onClick:()=>me(!1),children:ke?"Salvando...":"Salvar"})]})]}):r.jsxs("div",{className:"ps-foot",children:[r.jsxs("span",{children:[Se.city_name||"Ipojuca - PE"," · R$ ",Number(Se.effective_tariff_brl||1.125).toFixed(3).replace(".",","),"/kWh"]}),Be&&r.jsx("button",{type:"button",className:"ps-link",onClick:()=>X(!0),children:"Calibrar (W)"})]})]})})()]})]}),!it&&Qe==="ACTIONS"&&(()=>{var _t,dn,$n,eo,gr,zr;const k=Hh.map(ut=>({...ut,items:d.filter(Ot=>Xi(Ot).group===ut.id)})).filter(ut=>ut.items.length>0&&(Ut==="ALL"||Ut===ut.id)),H=((_t=ge==null?void 0:ge.sync)==null?void 0:_t.status)||"NONE",Q=H==="APPLIED"?{label:"Aplicado",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:H==="PENDING"?{label:"Aguardando agente",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:H==="ERROR"?{label:"Erro ao aplicar",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:{label:"Sem bloqueios",bg:"rgba(107,114,128,0.12)",color:"#4B5563"},Ee=((dn=ge==null?void 0:ge.blocked_domains)==null?void 0:dn.length)||0,Be=(($n=ge==null?void 0:ge.blocked_apps)==null?void 0:$n.length)||0,Ue=((eo=ge==null?void 0:ge.allowed_domains)==null?void 0:eo.length)||0,me=(p==null?void 0:p.role)==="ADMIN_N2"&&!!L,He=(p==null?void 0:p.role)==="ADMIN_N2"||(p==null?void 0:p.role)==="TECH_N1",ct=(F==null?void 0:F.active_session)||null,qe=!!(F!=null&&F.can_connect),wt=!!(F!=null&&F.config_enabled),nn=ct?{label:"Sessão ativa",bg:"rgba(37,99,235,0.12)",color:"#1D4ED8"}:wt?F!=null&&F.last_error?{label:"Atenção",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:qe?{label:"Pronto · 1 clique",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:{label:"Configurando",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:{label:"Desativado",bg:"rgba(107,114,128,0.12)",color:"#4B5563"};return r.jsxs(r.Fragment,{children:[!F&&ze&&r.jsxs(Jh,{$active:!1,"data-machine-remote-card":"error",children:[r.jsxs("div",{className:"ra-top",children:[r.jsxs("span",{className:"ra-title",children:[r.jsx(Qi,{size:13}),r.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),r.jsx("span",{className:"ra-pill",style:{background:"rgba(200,30,30,0.12)",color:"#B91C1C"},children:"Indisponível"})]}),r.jsx("div",{className:"ra-error",children:ze}),r.jsx("div",{className:"ra-actions",children:r.jsx("button",{type:"button",className:"ra-sec-btn",onClick:()=>ur(),children:"Tentar novamente"})})]}),F&&r.jsxs(Jh,{$active:!!ct,"data-machine-remote-card":"true",children:[r.jsxs("div",{className:"ra-top",children:[r.jsxs("span",{className:"ra-title",children:[r.jsx(Qi,{size:13}),r.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),r.jsx("span",{className:"ra-pill","data-machine-remote-state":ct?"ACTIVE":wt?qe?"READY":F.last_error?"ERROR":"PENDING":"DISABLED",style:{background:nn.bg,color:nn.color},children:nn.label})]}),r.jsx("div",{className:"ra-meta",children:qe?r.jsxs(r.Fragment,{children:[r.jsxs("span",{children:["ID:"," ",r.jsx("span",{className:"ra-id",children:El(F.rustdesk_id)}),F.rustdesk_version?` · v${F.rustdesk_version}`:""]}),r.jsx("span",{children:"Cofre AES-256-GCM"})]}):wt?r.jsx("span",{children:"Aguardando agente v2.9.0+ concluir provisionamento desassistido na estação."}):r.jsx("span",{children:"Servidor RustDesk Self-Hosted ainda não está ativado nas Configurações."})}),F.last_error&&r.jsx("div",{className:"ra-error",children:de(F.last_error)}),ct&&r.jsxs("div",{style:{fontSize:"0.7rem",color:"#1D4ED8",fontWeight:600},children:["Em suporte por"," ",r.jsx("strong",{children:de(ct.user_name||"TI")}),ct.reason?` · ${de(ct.reason)}`:""]}),r.jsx("div",{className:"ra-actions",children:He?r.jsxs(r.Fragment,{children:[qe?r.jsxs("button",{type:"button",className:"ra-connect-btn","data-drawer-remote-connect":"true",onClick:()=>ce({open:!0,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),children:[r.jsx(Qi,{size:13}),r.jsx("span",{children:"Acesso Remoto"})]}):Z&&r.jsx("button",{type:"button",className:"ps-link",style:{border:"1px solid rgba(30,36,32,0.14)",background:"#fff",color:pe.colors.brandPrimary,borderRadius:6,padding:"4px 9px",fontSize:"0.7rem",fontWeight:700,cursor:"pointer"},onClick:()=>Z(),children:"Configurar Acesso Remoto"}),ct&&r.jsxs("button",{type:"button",className:"ra-end-btn","data-drawer-remote-end":"true",disabled:G.ending,onClick:()=>_n(ct.session_uuid),children:[r.jsx(Bo,{size:12}),r.jsx("span",{children:G.ending?"Encerrando...":"Encerrar sessão"})]})]}):r.jsx("span",{style:{fontSize:"0.69rem",color:pe.colors.textMuted},children:"Somente Suporte N1 / Admin N2 pode iniciar sessões remotas."})})]}),ge&&r.jsxs(Xh,{"data-machine-policy-card":"true",children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[Ee+Be>0?r.jsx(i1,{size:13}):r.jsx(Jl,{size:13}),r.jsx("span",{children:"Bloqueios nesta estação"})]}),r.jsx("span",{className:"ps-pill","data-machine-policy-sync":H,style:{background:Q.bg,color:Q.color},children:Q.label})]}),r.jsx("div",{className:"ps-counts",children:Ee+Be>0?r.jsxs(r.Fragment,{children:[r.jsx("strong",{children:Ee})," ",Ee===1?"site bloqueado":"sites bloqueados"," ·"," ",r.jsx("strong",{children:Be})," ",Be===1?"programa bloqueado":"programas bloqueados",Ue>0?` · ${Ue} exceção(ões)`:""]}):"Nenhuma restrição ativa para esta estação."}),H==="ERROR"&&((gr=ge.sync)==null?void 0:gr.last_error)&&r.jsx("div",{className:"ps-error",children:de(ge.sync.last_error)}),((zr=ge.sync)==null?void 0:zr.last_blocked_event)&&r.jsxs("div",{className:"ps-event",children:["Último bloqueio: ",de(ge.sync.last_blocked_event)]}),r.jsxs("div",{className:"ps-foot",children:[r.jsx("span",{children:(ge.matched_policies||[]).length>0?`Regras: ${ge.matched_policies.map(ut=>de(ut.name)).slice(0,2).join(", ")}${ge.matched_policies.length>2?"…":""}`:"Herança: Global → Unidade → Setor → Estação"}),me&&r.jsx("button",{type:"button",className:"ps-link","data-drawer-manage-policies":"true",onClick:()=>L(J),children:"Gerenciar bloqueios"})]})]}),r.jsxs(sb,{children:[r.jsx("span",{children:"Catálogo homologado"}),r.jsx("span",{className:"lead-meta",children:"HMAC-SHA256"})]}),r.jsxs(ib,{role:"group","aria-label":"Filtrar ações por categoria",children:[r.jsxs(Zh,{type:"button",$active:Ut==="ALL",onClick:()=>gn("ALL"),children:["Todas (",d.length,")"]}),Hh.map(ut=>r.jsx(Zh,{type:"button",$active:Ut===ut.id,onClick:()=>gn(ut.id),children:ut.id==="SYSTEM"?"Sistema":ut.label},ut.id))]}),k.map(ut=>r.jsxs(ab,{children:[r.jsxs(lb,{children:[r.jsx("span",{children:ut.label}),r.jsx("span",{className:"grp-count",children:ut.items.length})]}),r.jsx(cb,{children:ut.items.map(Ot=>{const ws=Ot.permittedForCurrentUser,vo=y===Ot.code,Yn=Xi(Ot),wo=Yn.Icon,So=Ot.riskLevel==="MEDIUM"||Ot.riskLevel==="HIGH";return r.jsxs(ub,{type:"button",$risk:Ot.riskLevel,disabled:!ws||vo,onClick:()=>yi(Ot),title:de(Ot.description),children:[r.jsx("span",{className:"act-ico",children:r.jsx(wo,{size:15})}),r.jsxs("span",{className:"act-copy",children:[r.jsx("span",{className:"act-title",children:Yn.label}),r.jsx("span",{className:"act-sub",children:Yn.subtitle})]}),r.jsx("span",{className:"act-trail",children:ws?vo?r.jsxs("span",{className:"act-busy",children:[r.jsx("i",{}),"Enviando"]}):r.jsxs(r.Fragment,{children:[So&&r.jsx("span",{className:"act-risk-pill",children:ny[Ot.riskLevel]||Ot.riskLevel}),r.jsx("span",{className:"act-chev",children:r.jsx(wd,{size:14})})]}):r.jsx("span",{className:"act-locked",children:"Restrito"})})]},Ot.code)})})]},ut.id))]})})(),!it&&Qe==="CHAT"&&R&&r.jsx(pb,{children:l.length===0?r.jsxs(Ji,{children:[r.jsx("strong",{children:"Nenhuma mensagem nesta estação"}),"Envie uma mensagem abaixo para abrir o chat diretamente na tela do usuário logado."]}):l.slice(-40).map(k=>{const H=k.direction==="SERVER_TO_CLIENT",Q=k.created_at?new Date(k.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"";return r.jsx(fb,{$fromTi:H,children:r.jsxs(hb,{$fromTi:H,children:[r.jsxs("div",{className:"cb-head",children:[r.jsx("span",{className:"cb-sender",children:de(k.sender)}),Q&&r.jsx("span",{className:"cb-time",children:Q})]}),r.jsx("div",{children:de(k.message)}),H&&r.jsx("div",{style:{marginTop:4,display:"inline-flex",alignItems:"center",gap:4,fontSize:"0.64rem",opacity:.82},children:Number(k.delivered_to_agent)?r.jsxs(r.Fragment,{children:[r.jsx(c1,{size:11}),r.jsx("span",{children:"Entregue no PC"})]}):r.jsxs(r.Fragment,{children:[r.jsx(Vo,{size:10}),r.jsx("span",{children:"Na fila do agente"})]})})]})},k.id)})}),!it&&Qe==="SOFTWARE"&&(()=>{const k=Tt.loadedMachineId===J.id?Tt.items:[],H=k.filter(me=>me.install_scope!=="USER").length,Q=k.filter(me=>me.install_scope==="USER").length,Ee=Xt.trim().toLowerCase(),Be=k.filter(me=>bt==="MACHINE"&&me.install_scope==="USER"||bt==="USER"&&me.install_scope!=="USER"?!1:Ee?`${me.software_name||""} ${me.publisher||""} ${me.version||""}`.toLowerCase().includes(Ee):!0).slice().sort((me,He)=>de(me.software_name||"").localeCompare(de(He.software_name||""),"pt-BR",{numeric:!0,sensitivity:"base"})),Ue=(()=>{const me=Tt.updatedAt||J.software_updated_at;if(!me)return null;const He=new Date(me);return Number.isNaN(He.getTime())?null:He.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})})();return r.jsxs("div",{"data-drawer-software-panel":"true",children:[r.jsxs(q1,{children:[r.jsxs("div",{className:"sw-search",children:[r.jsx(Wd,{size:13}),r.jsx("input",{type:"text","data-drawer-software-search":"true","aria-label":"Filtrar programas instalados na estação",placeholder:"Buscar programa, fabricante ou versão...",value:Xt,onChange:me=>Ct(me.target.value)}),Xt&&r.jsx("button",{type:"button",className:"sw-clear","aria-label":"Limpar busca de programas",onClick:()=>Ct(""),children:r.jsx(Wr,{size:12})})]}),r.jsxs("div",{className:"sw-chips-row",children:[r.jsxs("div",{className:"sw-chips",children:[r.jsxs(Gu,{type:"button","data-software-scope":"ALL",$active:bt==="ALL",onClick:()=>Hn("ALL"),children:["Todos (",k.length,")"]}),r.jsxs(Gu,{type:"button","data-software-scope":"MACHINE",$active:bt==="MACHINE",onClick:()=>Hn("MACHINE"),children:["Sistema (",H,")"]}),r.jsxs(Gu,{type:"button","data-software-scope":"USER",$active:bt==="USER",onClick:()=>Hn("USER"),children:["Usuário (",Q,")"]})]}),Ue&&r.jsx("span",{className:"sw-meta",children:Ue})]})]}),Tt.loading?r.jsx(Ji,{children:"Carregando lista de programas instalados..."}):Tt.error?r.jsx(Ji,{children:Tt.error}):k.length===0?r.jsx(Ji,{children:r.jsx("div",{children:"Esta estação ainda não enviou a lista de softwares instalados (ou está aguardando a atualização automática para o agente v2.15.0)."})}):Be.length===0?r.jsx(Ji,{children:"Nenhum programa encontrado para o filtro informado."}):r.jsx(K1,{children:Be.map((me,He)=>{const ct=Number(me.size_kb)>0?`${(Number(me.size_kb)/1024).toFixed(Number(me.size_kb)>=10240?0:1)} MB`:null,qe=me.install_date&&/^\d{4}-\d{2}-\d{2}$/.test(me.install_date)?`${me.install_date.slice(8,10)}/${me.install_date.slice(5,7)}/${me.install_date.slice(0,4)}`:me.install_date||null,wt=me.install_scope==="USER";return r.jsxs(Y1,{"data-drawer-software-item":"true",children:[r.jsxs("div",{className:"sw-top",children:[r.jsx("span",{className:"sw-name",children:de(me.software_name)}),me.version&&r.jsxs("span",{className:"sw-ver",title:`Versão ${me.version}`,children:["v",de(me.version)]})]}),r.jsxs("div",{className:"sw-sub",children:[r.jsx("span",{className:"sw-pub",title:de(me.publisher||""),children:de(me.publisher||"Fabricante não informado")}),r.jsxs("span",{className:"sw-tags",children:[ct&&r.jsx("span",{children:ct}),qe&&r.jsx("span",{children:qe}),r.jsx("span",{className:`sw-scope-pill ${wt?"user":"machine"}`,children:wt?"Usuário":"Sistema"})]})]})]},me.id||`${me.software_name}-${me.version}-${He}`)})})]})})()]}),!it&&(Qe==="DIAG"||Qe==="SOFTWARE")&&r.jsx(qu,{children:r.jsxs(tb,{type:"button",onClick:xn,disabled:Te,children:[r.jsx(Xl,{size:14}),r.jsx("span",{children:Te?"Sincronizando com o agente...":Qe==="SOFTWARE"?"Sincronizar lista de programas":"Atualizar telemetria agora"})]})}),!it&&Qe==="ACTIONS"&&(()=>{const k=zn[0]||null,H=Ht||(k?{taskId:k.task_id,taskCode:k.task_code,title:Xi({code:k.task_code,title:k.task_code}).label,status:k.status||"COMPLETED",summary:de(k.output_summary||"Execução registrada no histórico."),timestamp:new Date(k.completed_at||k.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),taskRef:d.find(Be=>Be.code===k.task_code)||null}:null),Q=H?tm(H.status):null,Ee=H&&(H.status==="RUNNING"||H.status==="DISPATCHED"||H.status==="PENDING");return r.jsx(qu,{children:r.jsxs(db,{$tone:Q?Q.color:pe.colors.textMuted,$pulsing:!!Ee,children:[r.jsxs("div",{className:"le-left",children:[r.jsx("span",{className:"le-dot"}),r.jsxs("div",{className:"le-text",children:[r.jsx("span",{className:"le-title",children:H?`Última ação: ${H.title}`:"Pronto para executar ações"}),r.jsx("span",{className:"le-meta",children:H?`${Q.label} · ${H.timestamp}`:"Clique em uma ação acima para enviar ao agente"})]})]}),H&&r.jsx("button",{type:"button",className:"le-btn",onClick:()=>Nt(H),children:"Ver retorno"})]})})})(),!it&&Qe==="CHAT"&&R&&r.jsx(qu,{children:(p==null?void 0:p.role)!=="VIEWER"?r.jsxs(mb,{onSubmit:Qr,children:[r.jsx("input",{type:"text","aria-label":"Mensagem para o operador do computador",placeholder:"Escrever mensagem para a estação...",value:Ke,onChange:k=>et(k.target.value)}),r.jsxs("button",{type:"submit",disabled:yt||!Ke.trim(),children:[r.jsx(e1,{size:13}),r.jsx("span",{children:"Enviar"})]})]}):r.jsx("div",{style:{fontSize:"0.74rem",color:pe.colors.textSecondary},children:"Modo somente leitura: apenas Suporte N1 ou Admin N2 pode enviar mensagens."})})]}),(Xe==null?void 0:Xe.open)&&r.jsx(Zi,{onClick:()=>q(null),children:r.jsxs(ea,{onClick:k=>k.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Instalar impressora homologada",children:[r.jsxs(ta,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(na,{$tone:"brand",children:r.jsx(Wo,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Instalar impressora homologada"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:de(J.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:J.ip_address})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(co,{type:"button",onClick:()=>q(null),"aria-label":"Fechar",children:r.jsx(Wr,{size:15})})})]}),Xe.loading&&r.jsxs(em,{$tone:"warning",children:[r.jsx("span",{className:"on-ico",children:r.jsx(Vo,{size:15})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:"Buscando impressoras na sub-rede"}),r.jsx("span",{className:"on-msg",children:"Consultando o catálogo homologado e a descoberta de rede da estação..."})]})]}),Xe.error&&r.jsx(Xs,{$tone:"danger",children:Xe.error}),!Xe.loading&&Xe.printers.length>0&&r.jsx(bb,{children:Xe.printers.map(k=>{const H=k.id===Xe.selectedId;return r.jsxs(vb,{$selected:H,$source:k.source,children:[r.jsx("input",{type:"radio",name:"approved_printer",checked:H,onChange:()=>q(Q=>Q&&{...Q,selectedId:k.id})}),r.jsxs("span",{className:"pr-left",children:[r.jsx("span",{className:"pr-ico",children:r.jsx(Wo,{size:15})}),r.jsxs("span",{className:"pr-info",children:[r.jsxs("span",{className:"pr-name",children:[r.jsx("span",{children:k.name}),r.jsx("span",{className:"pr-tag",children:k.source==="NETWORK"?"Rede":k.source==="INSTALLED"?"Instalada":"Homologada"})]}),r.jsxs("span",{className:"pr-ip",children:[k.ip_address,k.model?` · ${k.model}`:""]})]})]}),r.jsx("span",{className:"pr-check",children:H&&r.jsx(rr,{size:11,strokeWidth:2.4})})]},k.id)})}),r.jsxs(Js,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:pe.colors.textMuted},children:"Risco Alto · Admin N2"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(wn,{type:"button",onClick:()=>q(null),children:"Cancelar"}),r.jsx(wn,{type:"button",$variant:"primary",disabled:!Xe.selectedId,onClick:hr,children:"Instalar impressora"})]})]})]})}),Je.open&&r.jsx(Zi,{onClick:()=>vt({open:!1,task:null}),children:r.jsxs(ea,{onClick:k=>k.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar reinicialização da estação",children:[r.jsxs(ta,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(na,{$tone:"danger",children:r.jsx(Bo,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Reiniciar estação de trabalho"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Ação de alto impacto"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Requer confirmação"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(co,{type:"button",onClick:()=>vt({open:!1,task:null}),"aria-label":"Fechar",children:r.jsx(Wr,{size:15})})})]}),r.jsxs(Qu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:de(J.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:J.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Aviso na tela"}),r.jsx("span",{className:"ts-v",children:"30 segundos"})]})]}),r.jsx(Xs,{$tone:"warning",children:"O Windows exibirá um aviso de 30 segundos para que o operador salve os documentos abertos antes da reinicialização. A ordem será registrada na auditoria."}),r.jsxs(Js,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:pe.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(wn,{type:"button",onClick:()=>vt({open:!1,task:null}),children:"Cancelar"}),r.jsxs(wn,{type:"button",$variant:"danger",onClick:Lt,children:[r.jsx(Bo,{size:13}),r.jsx("span",{children:"Confirmar reinício"})]})]})]})]})}),Ye&&(()=>{const H=Xi({code:Ye.taskCode,title:Ye.title}).Icon,Q=tm(Ye.status),Ee=wb(Ye.summary),Be=Ye.status==="RUNNING"||Ye.status==="DISPATCHED"||Ye.status==="PENDING",Ue=Ye.status==="FAILED"||Ye.status==="EXPIRED",me=Ue?"error":Be?"active":"done",He=Ue?"error":Be?"pending":"done";return r.jsx(Zi,{onClick:Un,children:r.jsxs(ea,{onClick:ct=>ct.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":`Execução da ação ${Ye.title}`,children:[r.jsxs(ta,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(na,{$tone:Q.tone==="danger"?"danger":Q.tone==="warning"?"warning":"brand",children:r.jsx(H,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:Ye.title}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:de(J.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:J.ip_address}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:Ye.timestamp})]})]})]}),r.jsxs("div",{className:"mh-right",children:[r.jsxs(qh,{$color:Q.color,$bgColor:Q.bg,children:[r.jsx("span",{className:"dot"}),Q.label]}),r.jsx(co,{type:"button",onClick:Un,"aria-label":"Fechar",children:r.jsx(Wr,{size:15})})]})]}),r.jsxs(gb,{"aria-label":"Etapas da execução remota",children:[r.jsxs(Yu,{$state:"done",children:[r.jsx("span",{className:"st-mark",children:r.jsx(rr,{size:10,strokeWidth:2.5})}),r.jsx("span",{className:"st-lbl",children:"Assinada (HMAC)"})]}),r.jsxs(Yu,{$state:me,children:[r.jsx("span",{className:"st-mark",children:me==="done"?r.jsx(rr,{size:10,strokeWidth:2.5}):me==="error"?"!":"2"}),r.jsx("span",{className:"st-lbl",children:me==="active"?"Na fila do agente":"Enviada ao agente"})]}),r.jsxs(Yu,{$state:He,children:[r.jsx("span",{className:"st-mark",children:He==="done"?r.jsx(rr,{size:10,strokeWidth:2.5}):He==="error"?"!":"3"}),r.jsx("span",{className:"st-lbl",children:He==="error"?"Falha / TTL":"Retorno recebido"})]})]}),Ee.structured?r.jsx(xb,{children:Ee.items.map((ct,qe)=>r.jsxs(yb,{children:[r.jsx("dt",{children:ct.label}),r.jsx("dd",{children:ct.value})]},qe))}):r.jsxs(em,{$tone:Q.tone==="danger"?"danger":Q.tone==="warning"?"warning":"brand",children:[r.jsx("span",{className:"on-ico",children:Ue?r.jsx(xs,{size:16}):Be?r.jsx(Vo,{size:16}):r.jsx(rr,{size:16})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:Q.lead}),r.jsx("span",{className:"on-msg",children:Ee.message})]})]}),r.jsxs(Js,{children:[r.jsx("div",{className:"mf-left",children:r.jsxs(wn,{type:"button",$variant:"ghost",$copied:Pt==="report",onClick:()=>dr("report",Ee.message),title:"Copiar saída completa da tarefa",children:[Pt==="report"?r.jsx(rr,{size:13}):r.jsx(si,{size:13}),r.jsx("span",{children:Pt==="report"?"Copiado":"Copiar resultado"})]})}),r.jsxs("div",{className:"mf-right",children:[Ye.taskRef&&!Be&&r.jsxs(wn,{type:"button",onClick:()=>Gn(Ye.taskRef,Ye.paramsRef||{}),children:[r.jsx(Xl,{size:13}),r.jsx("span",{children:"Executar novamente"})]}),r.jsx(wn,{type:"button",$variant:"primary",onClick:Un,children:"Fechar"})]})]})]})})})(),Ar&&r.jsx(Zi,{onClick:()=>lr(!1),children:r.jsxs(ea,{onClick:k=>k.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar remoção de equipamento",children:[r.jsxs(ta,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(na,{$tone:"warning",children:r.jsx(Ql,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Remover estação do painel"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Remoção reversível"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Movida para Inventário → Revogados"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(co,{type:"button",onClick:()=>lr(!1),"aria-label":"Fechar",children:r.jsx(Wr,{size:15})})})]}),r.jsxs(Qu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:de(J.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:J.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Setor"}),r.jsx("span",{className:"ts-v",children:de(J.sector_name||"N/D")})]})]}),r.jsxs(Xs,{$tone:"warning",children:["Esta estação sairá do Mapa 3D e do Painel Rede, mas permanecerá salva em"," ",r.jsx("strong",{children:"Inventário → Computadores → Revogados"}),". Um Admin N2 poderá reativá-la a qualquer momento ou excluí-la definitivamente."]}),r.jsxs(Js,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:pe.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(wn,{type:"button",onClick:()=>lr(!1),children:"Cancelar"}),r.jsx(wn,{type:"button",$variant:"danger","data-drawer-confirm-remove":"true",onClick:async()=>{lr(!1),fe&&await fe(J.id)},children:"Mover para Revogados"})]})]})]})}),G.open&&r.jsx(Zi,{onClick:()=>!G.busy&&!G.ending&&ce(k=>({...k,open:!1})),children:r.jsxs(ea,{onClick:k=>k.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Acesso remoto desassistido","data-remote-session-modal":"true",children:[r.jsxs(ta,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(na,{$tone:"brand",children:r.jsx(Qi,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:G.step==="ACTIVE"?"Sessão remota iniciada (Auditada)":"Iniciar acesso remoto (1 clique)"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:de(J.hostname)}),r.jsx("span",{children:"·"}),r.jsxs("span",{className:"m-mono",children:["ID ",El(((Ge=G.connection)==null?void 0:Ge.rustdesk_id)||(F==null?void 0:F.rustdesk_id))]})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(co,{type:"button",onClick:()=>ce(k=>({...k,open:!1})),"aria-label":"Fechar",children:r.jsx(Wr,{size:15})})})]}),G.error&&r.jsx(Xs,{$tone:"danger",children:G.error}),G.step==="CONFIRM"?(()=>{const k=nm(F),H=G.reason.trim().length,Q=Math.max(0,5-H),Ee=!k||H>=5,Be=!!(G.error&&k&&H<5);return r.jsxs("form",{noValidate:!0,onSubmit:vs,style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsxs(Qu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:de(J.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"RustDesk ID"}),r.jsx("span",{className:"ts-v",children:El(F==null?void 0:F.rustdesk_id)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Servidor"}),r.jsx("span",{className:"ts-v",children:(F==null?void 0:F.server_host)||"Self-Hosted"})]})]}),r.jsxs(nb,{$ok:Ee,$invalid:Be,children:[r.jsxs("div",{className:"rf-head",children:[r.jsx("label",{htmlFor:"remote-session-reason",children:k?"Motivo ou nº do chamado * (obrigatório)":"Motivo ou nº do chamado (opcional — registrado na auditoria)"}),k&&r.jsx("span",{className:"rf-status","data-remote-reason-status":"true",children:Ee?"✓ Pronto para conectar":`Faltam ${Q} caractere${Q===1?"":"s"}`})]}),r.jsx("input",{ref:cr,id:"remote-session-reason",type:"text",maxLength:255,"aria-required":k,"aria-invalid":Be,placeholder:"Ex.: Chamado #4412 — Configuração de impressora na recepção",value:G.reason,onChange:Ue=>ce(me=>({...me,reason:Ue.target.value,error:""}))}),r.jsxs("div",{className:"rf-chips",role:"group","aria-label":"Atalhos rápidos de motivo",children:[r.jsx("span",{className:"rf-chips-label",children:"Atalhos:"}),jb.map(Ue=>r.jsx("button",{type:"button",className:"rf-chip","data-remote-reason-chip":Ue,"data-active":G.reason.trim()===Ue?"true":"false",onClick:()=>{var me;ce(He=>({...He,reason:Ue,error:""}));try{(me=cr.current)==null||me.focus()}catch{}},children:Ue},Ue))]})]}),r.jsx(Xs,{$tone:"brand",children:"Conexão direta sem pedir código ao usuário. Por transparência LGPD, um aviso discreto será exibido na bandeja da estação informando o suporte da TI."}),r.jsxs(Js,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:pe.colors.textMuted},children:"Cofre AES-256-GCM · Rotação automática pós-sessão"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(wn,{type:"button",disabled:G.busy,onClick:()=>ce(Ue=>({...Ue,open:!1})),children:"Cancelar"}),r.jsx(wn,{type:"submit",$variant:"primary",disabled:G.busy,"data-remote-confirm-connect":"true",children:G.busy?"Abrindo sessão...":"Conectar agora"})]})]})]})})():r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsx(Xs,{$tone:"ok",children:"Sessão auditada registrada e aviso LGPD enviado à estação. Clique abaixo para abrir o RustDesk diretamente (ou copie a senha individual se abrir manualmente)."}),r.jsxs(ob,{children:[r.jsxs("a",{className:"ra-launch-primary",href:((yo=G.connection)==null?void 0:yo.launch_uri)||"#","data-remote-launch-uri":((Zr=G.connection)==null?void 0:Zr.launch_uri)||"",children:[r.jsx(Qi,{size:14}),r.jsx("span",{children:"Abrir 1 clique (pulso-remote://)"})]}),r.jsx("a",{className:"ra-launch-secondary",href:((Kn=G.connection)==null?void 0:Kn.fallback_uri)||"#",children:r.jsx("span",{children:"Abrir rustdesk://"})})]}),r.jsxs(rb,{children:[r.jsxs("div",{className:"rc-row",children:[r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"ID da estação"}),r.jsx("div",{className:"rc-v",children:El((bo=G.connection)==null?void 0:bo.rustdesk_id)})]}),r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"Servidor institucional"}),r.jsx("div",{className:"rc-v",children:((un=G.connection)==null?void 0:un.server_host)||"—"})]})]}),r.jsxs("div",{className:"rc-row",style:{paddingTop:8,borderTop:"1px solid rgba(30,36,32,0.08)"},children:[r.jsxs("div",{children:[r.jsxs("div",{className:"rc-k",children:[r.jsx(s1,{size:11,style:{verticalAlign:"-1px",marginRight:4}}),"Senha individual da estação (uso único — rotaciona ao encerrar)"]}),r.jsx("div",{className:"rc-v","data-remote-session-password":"true",children:G.showPassword?((Ko=G.connection)==null?void 0:Ko.session_password)||"—":"••••••••••••••••••••"})]}),r.jsxs("div",{className:"rc-btns",children:[r.jsxs(wn,{type:"button",onClick:()=>ce(k=>({...k,showPassword:!k.showPassword})),children:[G.showPassword?r.jsx(fg,{size:13}):r.jsx(pg,{size:13}),r.jsx("span",{children:G.showPassword?"Ocultar":"Mostrar"})]}),r.jsxs(wn,{type:"button",$copied:G.copiedPass,onClick:()=>{var k,H;(k=G.connection)!=null&&k.session_password&&((H=navigator.clipboard)==null||H.writeText(G.connection.session_password).catch(()=>{}),ce(Q=>({...Q,copiedPass:!0})),setTimeout(()=>ce(Q=>({...Q,copiedPass:!1})),1800))},children:[G.copiedPass?r.jsx(rr,{size:13}):r.jsx(si,{size:13}),r.jsx("span",{children:G.copiedPass?"Copiada":"Copiar senha"})]})]})]})]}),r.jsxs(Js,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:pe.colors.textMuted},children:"Encerre ao finalizar para rotacionar a senha."})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(wn,{type:"button",disabled:G.ending,onClick:()=>ce(k=>({...k,open:!1})),children:"Manter aberta"}),r.jsxs(wn,{type:"button",$variant:"danger",disabled:G.ending,"data-remote-end-session":"true",onClick:()=>{var k;return _n((k=G.session)==null?void 0:k.session_uuid)},children:[r.jsx(Bo,{size:13}),r.jsx("span",{children:G.ending?"Encerrando...":"Encerrar e rotacionar"})]})]})]})]})]})})]})}const rm={PRINTER:{label:"Impressora",short:"Impressora",color:"#2D6A4F"},SWITCH:{label:"Switch",short:"Switch",color:"#1D4ED8"},ROUTER:{label:"Roteador",short:"Roteador",color:"#0F766E"},ACCESS_POINT:{label:"Access Point",short:"Wi-Fi AP",color:"#6D28D9"},UPS:{label:"Nobreak (UPS)",short:"Nobreak",color:"#B45309"},OTHER:{label:"Ativo de Rede",short:"Outro",color:"#475569"}},om={ONLINE:{label:"Online",bg:"rgba(31, 122, 84, 0.12)",fg:"#166534",dot:"#1F7A54"},WARNING:{label:"Atenção",bg:"rgba(217, 119, 6, 0.14)",fg:"#92400E",dot:"#D97706"},CRITICAL:{label:"Crítico",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},OFFLINE:{label:"Offline",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},UNKNOWN:{label:"Aguardando",bg:"rgba(100, 116, 139, 0.12)",fg:"#475569",dot:"#64748B"}},sm={black:"#1F2937",cyan:"#0284C7",magenta:"#BE185D",yellow:"#CA8A04",drum:"#64748B"};function Nb(e,o=15){switch(e){case"PRINTER":return r.jsx(Wo,{size:o});case"SWITCH":return r.jsx(Vd,{size:o});case"ROUTER":case"ACCESS_POINT":return r.jsx(hg,{size:o});case"UPS":return r.jsx(Bo,{size:o});default:return r.jsx(li,{size:o})}}function _b(e){if(e==null||Number.isNaN(Number(e)))return"—";const o=Math.max(0,Math.floor(Number(e))),i=Math.floor(o/86400),l=Math.floor(o%86400/3600),d=Math.floor(o%3600/60);return i>0?`${i}d ${l}h`:l>0?`${l}h ${d}m`:`${d}m`}const Eb=_.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(15, 23, 42, 0.28);
  display: flex;
  justify-content: flex-end;
  pointer-events: auto;
`,Cb=_.aside`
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
`,$b=_.div`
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
`,Rb=_.button`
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
`,Ib=_.div`
  flex: 1;
  overflow-y: auto;
  padding: 16px 20px 26px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,im=_.span`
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
`,Ab=_.button`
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
`,Tb=_.div`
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
`,uo=_.section`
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
`,am=_.div`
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
`,Pb=_.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(76px, 1fr));
  gap: 6px;
`,Mb=_.div`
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
`,zb=_.div`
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
`,Lb=_.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,po=_.button`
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
`,Cl=_.div`
  flex-shrink: 0;
  padding: 9px 11px;
  border-radius: 6px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:e})=>e==="ok"?"rgba(31, 122, 84, 0.1)":e==="danger"?"rgba(200, 30, 30, 0.09)":"rgba(217, 119, 6, 0.11)"};
  color: ${({$tone:e})=>e==="ok"?"#166534":e==="danger"?"#991B1B":"#92400E"};
  border: 1px solid
    ${({$tone:e})=>e==="ok"?"rgba(31, 122, 84, 0.25)":e==="danger"?"rgba(200, 30, 30, 0.25)":"rgba(217, 119, 6, 0.28)"};
`,Ob=_.div`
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
`,lm=_.div`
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
`,Fb=_.div`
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
`,Db=_.div`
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
`,Bb=_.table`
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
`,Hb=_.div`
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
`;function Ub({token:e,deviceId:o,currentUser:i,syncNonce:l=0,onClose:d,onEditDevice:p,onDeletedDevice:m,onUpdatedDevice:g,onOpenUnitInMap:x,onOpenProbeMachine:B}){var he,Me,xe,G,ce,Te;const[C,I]=w.useState(null),[L,Z]=w.useState(30),[oe,se]=w.useState(!0),[U,V]=w.useState(!1),[E,R]=w.useState(!1),[ue,Y]=w.useState(null),fe=(i==null?void 0:i.role)==="TECH_N1"||(i==null?void 0:i.role)==="ADMIN_N2",ie=(i==null?void 0:i.role)==="ADMIN_N2",je=w.useCallback(async()=>{if(!(!e||!o))try{const O=await Ae.getNetworkDeviceDetail(e,o,L);I(O)}catch(O){Y({tone:"danger",text:O.message||"Falha ao carregar ativo de rede."})}finally{se(!1)}},[e,o,L]);if(w.useEffect(()=>{se(!0),Y(null),je()},[je,l]),!o)return null;const y=(C==null?void 0:C.device)||null,Fe=(C==null?void 0:C.snapshots)||[],ge=(C==null?void 0:C.alerts)||[],be=(C==null?void 0:C.unit_probe)||null,F=(C==null?void 0:C.print_audit)||null,ae=(y==null?void 0:y.metrics)||{},ze=rm[y==null?void 0:y.device_type]||rm.OTHER,Re=y!=null&&y.maintenance_mode?{label:"Em manutenção",bg:"rgba(100, 116, 139, 0.14)",fg:"#334155",dot:"#64748B"}:om[y==null?void 0:y.health_status]||om.UNKNOWN,Se=()=>{var Ke;const O=(y==null?void 0:y.ip_address)||(y==null?void 0:y.hostname);O&&((Ke=navigator.clipboard)==null||Ke.writeText(O).catch(()=>{}),R(!0),setTimeout(()=>R(!1),1800))},A=async()=>{var O;if(!(!y||U)){V(!0),Y(null);try{const Ke=await Ae.probeNetworkDeviceNow(e,y.id);Y({tone:"ok",text:`Sondagem imediata enviada para a sonda ${((O=Ke.probe_machine)==null?void 0:O.hostname)||"da unidade"}. Os dados atualizam em alguns segundos.`})}catch(Ke){Y({tone:"danger",text:Ke.message})}finally{V(!1)}}},W=async()=>{if(!(!y||U)){V(!0),Y(null);try{const O=!y.maintenance_mode,Ke=await Ae.updateNetworkDevice(e,y.id,{maintenance_mode:O});Y({tone:"ok",text:O?"Modo manutenção ativado — alertas deste ativo foram silenciados.":"Modo manutenção desativado — monitoramento normal retomado."}),g==null||g(Ke.device),await je()}catch(O){Y({tone:"danger",text:O.message})}finally{V(!1)}}},X=async O=>{try{await Ae.acknowledgeNetworkAlert(e,O),await je()}catch(Ke){Y({tone:"danger",text:Ke.message})}},S=async(O,Ke)=>{if(!(!fe||U||!O)){V(!0),Y(null);try{await Ae.dispatchAuthorizedTask(e,{machineId:O,taskCode:"RESTART_SPOOLER",parameters:{},reason:`Limpar fila de impressão travada (${(y==null?void 0:y.name)||(y==null?void 0:y.ip_address)})`}),Y({tone:"ok",text:`Reinício do Spooler enviado para ${Ke||"a estação"}. A fila deve normalizar em instantes.`})}catch(et){Y({tone:"danger",text:et.message||"Falha ao reiniciar spooler."})}finally{V(!1)}}},D=async()=>{if(!(!y||!ie||U)&&window.confirm(`Remover "${y.name}" (${y.ip_address||y.hostname||"sem IP"}) do monitoramento?`)){V(!0);try{await Ae.deleteNetworkDevice(e,y.id),m==null||m(y.id),d==null||d()}catch(O){Y({tone:"danger",text:O.message}),V(!1)}}},ke=Math.max(20,...Fe.map(O=>O.latency_ms!==null&&O.latency_ms!==void 0?Number(O.latency_ms):0));return r.jsx(Eb,{onClick:d,"data-network-drawer":"true",children:r.jsxs(Cb,{onClick:O=>O.stopPropagation(),children:[r.jsxs($b,{children:[r.jsxs("div",{className:"title-wrap",children:[r.jsxs("span",{className:"eyebrow",children:[Nb(y==null?void 0:y.device_type,13),ze.label,y!=null&&y.unit_name?` · ${y.unit_name}`:""]}),r.jsx("h2",{children:(y==null?void 0:y.name)||(oe?"Carregando ativo...":"Ativo de Rede")}),y&&r.jsxs("div",{className:"sub-meta",children:[r.jsxs(im,{$bg:Re.bg,$fg:Re.fg,$dot:Re.dot,children:[r.jsx("span",{className:"dot"}),Re.label]}),r.jsxs(Ab,{type:"button",onClick:Se,title:y.ip_address?"Copiar endereço IP":"Copiar hostname",children:[y.ip_address||y.hostname||"Aguardando DHCP",E?r.jsx(rr,{size:12}):r.jsx(si,{size:12})]}),y.hostname&&y.ip_address&&r.jsx("span",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:y.hostname}),y.sector_name&&r.jsx("span",{children:y.sector_name})]})]}),r.jsx(Rb,{type:"button",onClick:d,"aria-label":"Fechar painel do ativo",children:r.jsx(Wr,{size:16})})]}),r.jsxs(Ib,{children:[oe&&!y&&r.jsx(Cl,{$tone:"ok",children:"Carregando telemetria do ativo de rede..."}),ue&&r.jsx(Cl,{$tone:ue.tone,children:ue.text}),y&&r.jsxs(r.Fragment,{children:[y.status_reason&&y.health_status!=="ONLINE"&&r.jsxs(Cl,{$tone:y.health_status==="OFFLINE"||y.health_status==="CRITICAL"?"danger":"warn",children:[r.jsx("strong",{children:"Diagnóstico:"})," ",y.status_reason]}),r.jsxs(Tb,{children:[r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Latência"}),r.jsx("span",{className:"val",children:y.latency_ms!==null&&y.latency_ms!==void 0?`${y.latency_ms} ms`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Perda"}),r.jsx("span",{className:"val",children:y.packet_loss_pct!==null&&y.packet_loss_pct!==void 0?`${y.packet_loss_pct}%`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Uptime"}),r.jsx("span",{className:"val",children:_b(y.uptime_seconds)})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"SNMP"}),r.jsx("span",{className:"val",children:ae.snmp_ok?"Ativo":ae.ipp_ok?"IPP":"ICMP/TCP"})]})]}),r.jsxs(uo,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Jl,{size:14})," Ações operacionais"]}),(be==null?void 0:be.elected_machine)&&r.jsxs("span",{className:"sec-sub",children:["Sonda: ",r.jsx("strong",{children:be.elected_machine.hostname}),be.failover_active?" (failover)":""]})]}),r.jsxs(Lb,{children:[fe&&r.jsxs(po,{type:"button",$variant:"primary",onClick:A,disabled:U,children:[r.jsx(Xl,{size:14})," Testar agora"]}),(be==null?void 0:be.elected_machine)&&B&&r.jsxs(po,{type:"button",onClick:()=>B(be.elected_machine.id),title:"Abrir estação sonda da mesma LAN (para acessar a interface web via RustDesk)",children:[r.jsx(ga,{size:14}),be.elected_machine.rustdesk_ready?"Acessar via Sonda (RustDesk)":"Abrir PC Sonda"]}),y.management_url&&r.jsx(po,{type:"button",onClick:()=>window.open(y.management_url,"_blank","noopener,noreferrer"),children:"Abrir interface web"}),y.sector_id&&x&&r.jsxs(po,{type:"button",onClick:()=>{x(y.unit_id,y.id),d==null||d()},children:[r.jsx(Zl,{size:14})," Ver no Mapa 3D"]}),fe&&r.jsx(po,{type:"button",onClick:W,disabled:U,children:y.maintenance_mode?"Sair de manutenção":"Modo manutenção"}),fe&&p&&r.jsxs(po,{type:"button",onClick:()=>p(y),children:[r.jsx(Wl,{size:14})," Editar"]}),ie&&r.jsxs(po,{type:"button",$variant:"danger",onClick:D,disabled:U,children:[r.jsx(Ql,{size:14})," Excluir"]})]})]}),y.device_type==="PRINTER"&&r.jsxs(r.Fragment,{children:[r.jsxs(uo,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Wo,{size:14})," Tinta / Toner & Status de Hardware"]}),r.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[ae.printer_status&&r.jsx("span",{style:{fontSize:"0.66rem",fontWeight:700,padding:"2px 7px",borderRadius:999,background:"rgba(31,122,84,0.1)",color:"#166534"},children:ae.printer_status}),ae.page_count!==null&&ae.page_count!==void 0&&r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:Number(ae.page_count).toLocaleString("pt-BR")})," págs totais"]})]})]}),Array.isArray(ae.printer_errors)&&ae.printer_errors.length>0&&r.jsxs(Cl,{$tone:"danger",children:[r.jsx(xs,{size:13,style:{verticalAlign:"middle",marginRight:5}}),r.jsx("strong",{children:"Erros detectados:"})," ",ae.printer_errors.join(" · ")]}),Array.isArray(ae.toners)&&ae.toners.length>0?ae.toners.map((O,Ke)=>{const et=O.level_pct,yt=et!==null&&et<=Number(y.toner_crit_pct??5),At=et!==null&&!yt&&et<=Number(y.toner_warn_pct??15),Yt=O.color&&O.color.startsWith("#")?O.color:sm[O.color]||sm.black;return r.jsxs(am,{$color:Yt,$warn:At,$crit:yt,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:O.name}),r.jsx("span",{className:"t-pct",children:et!==null?`${et}%`:O.supply_status||"OK"})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${et!==null?et:100}%`}})})]},`${O.name}-${Ke}`)}):r.jsx("span",{className:"sec-sub",children:ae.snmp_ok||ae.ipp_ok?"A impressora respondeu ao protocolo, mas este modelo não expôs os níveis de tinta/toner via SNMP nem IPP.":'Para ler nível de tinta/toner automaticamente, mantenha IPP (porta 631) ou SNMP v2c (community "public") ativos na interface web da impressora.'})]}),r.jsxs(uo,{"data-printer-queue":"true",children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Vo,{size:14})," Fila de impressão ao vivo"]}),r.jsxs("span",{className:"sec-sub",children:[((he=F==null?void 0:F.live_queue)==null?void 0:he.length)||0," na fila das estações",(F==null?void 0:F.ipp_queued_count)!==null&&(F==null?void 0:F.ipp_queued_count)!==void 0?` · ${F.ipp_queued_count} na impressora (IPP)`:""]})]}),F!=null&&F.live_queue&&F.live_queue.length>0?F.live_queue.map(O=>r.jsxs(Hb,{$err:!!O.is_error,children:[r.jsxs("div",{className:"q-main",children:[r.jsxs("span",{className:"q-title",children:[O.user_name," · ",O.machine_hostname]}),r.jsxs("span",{className:"q-sub",children:[O.job_status,O.pages_total>0?` · ${O.pages_printed}/${O.pages_total} pág(s)`:""]})]}),fe&&O.machine_id&&r.jsx(po,{type:"button",style:{height:26,padding:"0 8px",fontSize:"0.7rem"},disabled:U,onClick:()=>S(O.machine_id,O.machine_hostname),title:"Reiniciar serviço Spooler na estação para destravar a fila",children:"Limpar fila"})]},`${O.machine_id}-${O.spooler_job_id}-${O.id}`)):r.jsx("span",{className:"sec-sub",children:"Nenhum trabalho pendente na fila de impressão no momento."})]}),r.jsxs(uo,{"data-printer-audit":"true",children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(li,{size:14})," Impressões auditadas (por quem)"]}),r.jsx(Fb,{children:[{d:1,label:"Hoje"},{d:7,label:"7d"},{d:30,label:"30d"}].map(O=>r.jsx("button",{type:"button",className:L===O.d?"active":"",onClick:()=>Z(O.d),children:O.label},O.d))})]}),r.jsxs(Db,{children:[r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Págs hoje"}),r.jsx("span",{className:"mk-val",children:((Me=F==null?void 0:F.totals)==null?void 0:Me.pages_today)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsxs("span",{className:"mk-lbl",children:["Págs (",L,"d)"]}),r.jsx("span",{className:"mk-val",children:((xe=F==null?void 0:F.totals)==null?void 0:xe.pages_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Trabalhos"}),r.jsx("span",{className:"mk-val",children:((G=F==null?void 0:F.totals)==null?void 0:G.jobs_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Erros"}),r.jsx("span",{className:"mk-val",style:{color:(((ce=F==null?void 0:F.totals)==null?void 0:ce.errors_period)||0)>0?"#C81E1E":void 0},children:((Te=F==null?void 0:F.totals)==null?void 0:Te.errors_period)??0})]})]}),F!=null&&F.by_user&&F.by_user.length>0?r.jsxs(r.Fragment,{children:[r.jsxs(Bb,{children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{children:"Usuário"}),r.jsx("th",{children:"Estação"}),r.jsx("th",{style:{textAlign:"right"},children:"Trabs."}),r.jsx("th",{style:{textAlign:"right"},children:"Págs."})]})}),r.jsx("tbody",{children:F.by_user.slice(0,8).map(O=>r.jsxs("tr",{children:[r.jsx("td",{style:{fontWeight:600},children:O.user_name}),r.jsx("td",{style:{color:"#64748B",fontSize:"0.69rem"},children:(O.machines||[]).join(", ")||"—"}),r.jsx("td",{className:"num",children:O.jobs_count}),r.jsx("td",{className:"num",children:O.pages_total})]},O.user_name))})]}),F.recent_jobs&&F.recent_jobs.length>0&&r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4,marginTop:4},children:[r.jsx("span",{className:"sec-sub",style:{fontWeight:700},children:"Últimas impressões"}),F.recent_jobs.slice(0,6).map(O=>r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"0.71rem",padding:"4px 0",borderBottom:"1px solid rgba(148,163,184,0.16)"},children:[r.jsxs("span",{children:[r.jsx("strong",{children:O.user_name})," · ",O.machine_hostname]}),r.jsxs("span",{style:{fontFamily:"monospace",color:O.status==="ERROR"?"#C81E1E":"#334155"},children:[O.status==="ERROR"?"Erro":`${O.pages} pág`," ·"," ",new Date(O.printed_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})]})]},O.id))]})]}):r.jsx("span",{className:"sec-sub",children:"Nenhuma impressão auditada neste período ainda. Assim que as estações com PulsoRMMService v2.10.1+ imprimirem nesta impressora, a contagem por usuário aparecerá aqui automaticamente (LGPD: títulos de documentos não são coletados)."})]})]}),(y.device_type==="SWITCH"||y.device_type==="ROUTER"||y.device_type==="ACCESS_POINT")&&r.jsxs(uo,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Vd,{size:14})," Interfaces & Portas"]}),ae.ports_total?r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:ae.ports_up??0})," / ",ae.ports_total," UP"]}):null]}),Array.isArray(ae.ports)&&ae.ports.length>0?r.jsx(Pb,{children:ae.ports.map(O=>r.jsxs(Mb,{$up:O.status==="UP",title:`${O.name} — ${O.status}${O.speed_mbps?` (${O.speed_mbps} Mbps)`:""}`,children:[r.jsxs("div",{className:"p-top",children:[r.jsxs("span",{children:["#",O.index]}),r.jsx("span",{className:"p-dot"})]}),r.jsx("span",{className:"p-name",children:O.name}),r.jsx("span",{className:"p-spd",children:O.status==="UP"?O.speed_mbps>=1e3?`${(O.speed_mbps/1e3).toFixed(0)} Gbps`:O.speed_mbps?`${O.speed_mbps} Mbps`:"UP":"DOWN"})]},`${O.index}-${O.name}`))}):r.jsx("span",{className:"sec-sub",children:ae.snmp_ok?"Sem tabela IF-MIB retornada.":"Habilite SNMP v2c no equipamento para visualizar o mapa de portas UP/DOWN."})]}),y.device_type==="UPS"&&r.jsxs(uo,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Bo,{size:14})," Energia & Bateria (UPS-MIB)"]}),r.jsxs(im,{$bg:ae.on_battery?"rgba(200,30,30,0.12)":"rgba(31,122,84,0.12)",$fg:ae.on_battery?"#991B1B":"#166534",$dot:ae.on_battery?"#C81E1E":"#1F7A54",children:[r.jsx("span",{className:"dot"}),ae.on_battery?"Em bateria":"Rede elétrica"]})]}),r.jsxs(am,{$color:ae.battery_pct!==null&&ae.battery_pct<=25?"#C81E1E":"#1F7A54",$crit:ae.battery_pct!==null&&ae.battery_pct<=25,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:"Carga da bateria"}),r.jsx("span",{className:"t-pct",children:ae.battery_pct!==null&&ae.battery_pct!==void 0?`${ae.battery_pct}%`:"—"})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${ae.battery_pct??0}%`}})})]}),r.jsxs(lm,{children:[r.jsx("span",{className:"k",children:"Tensão entrada"}),r.jsx("span",{className:"v mono",children:ae.input_voltage!==null&&ae.input_voltage!==void 0?`${ae.input_voltage} V`:"—"}),r.jsx("span",{className:"k",children:"Carga saída"}),r.jsx("span",{className:"v mono",children:ae.output_load_pct!==null&&ae.output_load_pct!==void 0?`${ae.output_load_pct}%`:"—"})]})]}),Fe.length>0&&r.jsxs(uo,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Vo,{size:14})," Últimas ",Fe.length," sondagens"]}),r.jsx("span",{className:"sec-sub",children:"Disponibilidade e latência"})]}),r.jsx(zb,{children:Fe.map((O,Ke)=>{const et=O.health_status==="OFFLINE"||O.health_status==="CRITICAL",yt=O.health_status==="WARNING",At=et?100:Math.max(18,Math.min(100,Math.round((O.latency_ms||3)/ke*100))),Yt=et?"#C81E1E":yt?"#D97706":"#1F7A54";return r.jsx("div",{className:"bar",style:{height:`${At}%`,background:Yt},title:`${O.health_status} · ${O.latency_ms!==null?`${O.latency_ms}ms`:"sem resposta"}`},O.id||Ke)})})]}),ge.length>0&&r.jsxs(uo,{children:[r.jsx("div",{className:"sec-head",children:r.jsxs("span",{className:"sec-title",children:[r.jsx(xs,{size:14})," Histórico de alertas (",ge.length,")"]})}),ge.slice(0,6).map(O=>r.jsxs(Ob,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"a-msg",children:O.message}),r.jsxs("div",{className:"a-meta",children:[O.status," · ",O.alert_type,O.acknowledged_by?` · Reconhecido por ${O.acknowledged_by}`:""]})]}),O.status==="OPEN"&&fe&&r.jsxs(po,{type:"button",onClick:()=>X(O.id),children:[r.jsx(l1,{size:13})," Reconhecer"]})]},O.id))]}),r.jsxs(uo,{children:[r.jsx("div",{className:"sec-head",children:r.jsx("span",{className:"sec-title",children:"Identidade e configuração"})}),r.jsxs(lm,{children:[r.jsx("span",{className:"k",children:"Fabricante"}),r.jsx("span",{className:"v",children:y.vendor||"—"}),r.jsx("span",{className:"k",children:"Modelo"}),r.jsx("span",{className:"v",children:y.model||"—"}),r.jsx("span",{className:"k",children:"Hostname (DHCP)"}),r.jsx("span",{className:"v mono",children:y.hostname||y.sys_name||"—"}),r.jsx("span",{className:"k",children:"MAC Address"}),r.jsx("span",{className:"v mono",children:y.mac_address||"—"}),r.jsx("span",{className:"k",children:"Rastreio DHCP"}),r.jsx("span",{className:"v",children:y.hostname&&y.mac_address?"Automático (Hostname/DNS + MAC)":y.hostname?"Automático (Hostname/DNS)":y.mac_address?"Automático (MAC Address)":"IP fixo (MAC será capturado na 1ª sonda)"}),r.jsx("span",{className:"k",children:"Portas abertas"}),r.jsx("span",{className:"v mono",children:Array.isArray(ae.open_ports)&&ae.open_ports.length>0?ae.open_ports.join(", "):"—"}),r.jsx("span",{className:"k",children:"sysDescr"}),r.jsx("span",{className:"v",children:y.sys_descr||"—"}),r.jsx("span",{className:"k",children:"Intervalo"}),r.jsxs("span",{className:"v mono",children:[y.poll_interval_sec,"s"]}),r.jsx("span",{className:"k",children:"Última sonda"}),r.jsx("span",{className:"v",children:y.last_checked_at?`${new Date(y.last_checked_at).toLocaleString("pt-BR")} (${y.last_probe_hostname||"sonda"})`:"Aguardando 1ª leitura"})]})]})]})]})]})})}const ii="__NO_NEIGHBORHOOD__",Wb=["Ipojuca Centro","Nossa Senhora do Ó","Porto de Galinhas","Camela","Serrambi","Maracaípe","Rurópolis","Muro Alto","Cupe","Engenho Maranhão","Suape"],cm={USF:"USF",POLICLINICA:"Policlínica",CAPS:"CAPS",UPA:"UPA",HOSPITAL:"Hospital",CEO:"CEO",SEDE:"Sede"};function ms(e){return de(String((e==null?void 0:e.neighborhood)||"").trim())}function ci(e){return ms(e)||ii}function $l(e){return e===ii?"Sem bairro":e}function um(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}const Vb=wa`
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Gb=_.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  flex: 1 1 160px;

  @media (max-width: 767px) {
    flex: 1 1 110px;
  }
`,qb=_.button`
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
    background: ${({$dotColor:e})=>e||kt.CRITICAL.accent};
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
`,Kb=_.div`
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
`,dm=_.button`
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
`,Yb=_.div`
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
`,Qb=_.div`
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
`,Xb=_.button`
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
`,Jb=_.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  max-height: 92px;
  overflow-y: auto;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
`,pm=_.button`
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
    background: ${kt.CRITICAL.accent};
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
`,Zb=_.div`
  max-height: min(360px, 52vh);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
`,ev=_.div`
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
`,tv=_.button`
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
    color: ${kt.CRITICAL.text};
  }

  .u-stat-off24 {
    color: ${kt.OFFLINE_24H.text};
  }

  .u-stat-msg {
    color: ${pa};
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
`,nv=_.div`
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
`,rv=_.div`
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
`;function ov({units:e=[],selectedUnitId:o=null,neighborhoodFilter:i="ALL",onNeighborhoodFilterChange:l,onSelectUnit:d}){var ze,Re,Se;const[p,m]=w.useState(!1),[g,x]=w.useState(""),[B,C]=w.useState(0),I=w.useRef(null),L=w.useRef(null),Z=w.useMemo(()=>e.find(A=>Number(A.id)===Number(o))||e[0]||null,[e,o]),oe=w.useMemo(()=>{var W,X;const A=new Map;for(const S of e){const D=ci(S),ke=A.get(D)||{key:D,label:$l(D),count:0,criticalCount:0,totalMachines:0};ke.count+=1,ke.criticalCount+=Number(((W=S.summary)==null?void 0:W.CRITICAL)||0),ke.totalMachines+=Number(((X=S.summary)==null?void 0:X.total)||0),A.set(D,ke)}return[...A.values()].sort((S,D)=>S.key===ii?1:D.key===ii?-1:S.label.localeCompare(D.label,"pt-BR"))},[e]),se=w.useMemo(()=>i==="ALL"?"ALL":oe.some(A=>A.key===i)?i:"ALL",[i,oe]),U=w.useMemo(()=>se==="ALL"?e:e.filter(A=>ci(A)===se),[e,se]),V=w.useMemo(()=>{const A=um(g.trim());return A?U.filter(W=>um(`${de(W.name)} ${W.code||""} ${ms(W)} ${cm[W.unit_type]||W.unit_type||""}`).includes(A)):U},[U,g]),E=w.useMemo(()=>{if(!(se==="ALL"&&!g.trim()&&oe.length>1))return[{key:"FLAT",label:null,items:V}];const W=new Map;for(const X of V){const S=ci(X);W.has(S)||W.set(S,{key:S,label:$l(S),items:[]}),W.get(S).items.push(X)}return[...W.values()].sort((X,S)=>X.key===ii?1:S.key===ii?-1:X.label.localeCompare(S.label,"pt-BR"))},[V,se,g,oe.length]),R=w.useMemo(()=>E.flatMap(A=>A.items),[E]);w.useEffect(()=>{if(!p)return;const A=W=>{I.current&&!I.current.contains(W.target)&&m(!1)};return document.addEventListener("mousedown",A),()=>document.removeEventListener("mousedown",A)},[p]),w.useEffect(()=>{const A=W=>{var X,S;if((W.ctrlKey||W.metaKey)&&W.key.toLowerCase()==="k"){const D=String(((X=document.activeElement)==null?void 0:X.tagName)||"").toLowerCase();if(!!((S=document.activeElement)!=null&&S.closest('[role="dialog"]'))&&(D==="input"||D==="textarea"||D==="select"))return;W.preventDefault(),m(he=>!he)}else W.key==="Escape"&&p&&m(!1)};return window.addEventListener("keydown",A),()=>window.removeEventListener("keydown",A)},[p]),w.useEffect(()=>{if(p){const A=R.findIndex(W=>Number(W.id)===Number(o));C(A>=0?A:0),setTimeout(()=>{var W;return(W=L.current)==null?void 0:W.focus()},20)}else x("")},[p]),w.useEffect(()=>{C(0)},[se,g]);const ue=A=>{A&&(d&&d(A.id),m(!1))},Y=A=>{if(U.length<=1)return;const W=U.findIndex(S=>Number(S.id)===Number(o)),X=W<0?0:(W+A+U.length)%U.length;d&&d(U[X].id)},fe=A=>{if(A.key==="ArrowDown")A.preventDefault(),R.length>0&&C(W=>(W+1)%R.length);else if(A.key==="ArrowUp")A.preventDefault(),R.length>0&&C(W=>(W-1+R.length)%R.length);else if(A.key==="Enter"){A.preventDefault();const W=R[B];W&&ue(W)}else A.key==="Escape"&&(A.preventDefault(),m(!1))},ie=se!=="ALL"?$l(se):ms(Z)||"Todas",je=de((Z==null?void 0:Z.name)||"Selecionar unidade"),y=Number(((ze=Z==null?void 0:Z.summary)==null?void 0:ze.total)||0),Fe=Number(((Re=Z==null?void 0:Z.summary)==null?void 0:Re.CRITICAL)||0)>0,ge=Number(((Se=Z==null?void 0:Z.summary)==null?void 0:Se.OFFLINE_24H)||0)>0,be=Fe?kt.CRITICAL.accent:ge?kt.OFFLINE_24H.accent:null,F=U.findIndex(A=>Number(A.id)===Number(o)),ae=se==="ALL"?"todas as unidades":`bairro ${$l(se)}`;return r.jsxs(Gb,{ref:I,"data-unit-picker":"root",children:[r.jsxs(qb,{type:"button","data-unit-picker":"trigger",$open:p,$hasFilter:se!=="ALL",$dotColor:be,"aria-haspopup":"listbox","aria-expanded":p,title:`Unidade ativa: ${je} · ${ie} (${y} estações) — Clique ou pressione Ctrl+K para filtrar por bairro`,onClick:()=>m(A=>!A),children:[r.jsxs("span",{className:"p-bairro",children:[r.jsx(Zl,{size:12}),r.jsx("span",{children:ie})]}),r.jsx("span",{className:"p-sep","aria-hidden":"true"}),r.jsx("span",{className:"p-unit",children:je}),r.jsx("span",{className:"p-cnt",children:y}),be&&r.jsx("span",{className:"p-alert-dot","aria-hidden":"true"}),r.jsx("span",{className:"p-chev","aria-hidden":"true",children:r.jsx(Vl,{size:13})})]}),U.length>1&&r.jsxs(Kb,{"aria-label":"Alternar rapidamente entre unidades",children:[r.jsx(dm,{type:"button","data-unit-picker":"prev",onClick:()=>Y(-1),title:`Unidade anterior em ${ae} (${F>=0?`${F+1}/${U.length}`:U.length})`,"aria-label":`Unidade anterior em ${ae}`,children:r.jsx(Ud,{size:13})}),r.jsx(dm,{type:"button","data-unit-picker":"next",onClick:()=>Y(1),title:`Próxima unidade em ${ae} (${F>=0?`${F+1}/${U.length}`:U.length})`,"aria-label":`Próxima unidade em ${ae}`,children:r.jsx(wd,{size:13})})]}),p&&r.jsxs(Yb,{role:"dialog","aria-label":"Selecionar unidade de saúde por bairro","data-unit-picker":"popover",children:[r.jsxs(Qb,{children:[r.jsx("span",{className:"s-ico","aria-hidden":"true",children:r.jsx(Wd,{size:14})}),r.jsx("input",{ref:L,type:"text","data-unit-picker":"search",placeholder:"Buscar unidade, sigla ou bairro...","aria-label":"Buscar unidade, sigla ou bairro",value:g,onChange:A=>x(A.target.value),onKeyDown:fe}),g&&r.jsx(Xb,{type:"button",onClick:()=>x(""),title:"Limpar busca","aria-label":"Limpar busca",children:r.jsx(Wr,{size:13})})]}),r.jsxs(Jb,{role:"tablist","aria-label":"Filtrar unidades por bairro",children:[r.jsxs(pm,{type:"button",role:"tab","aria-selected":se==="ALL","data-neighborhood-chip":"ALL",$active:se==="ALL",onClick:()=>l&&l("ALL"),children:[r.jsx("span",{children:"Todos"}),r.jsx("span",{className:"n-cnt",children:e.length})]}),oe.map(A=>{const W=se===A.key;return r.jsxs(pm,{type:"button",role:"tab","aria-selected":W,"data-neighborhood-chip":A.key,$active:W,onClick:()=>l&&l(W?"ALL":A.key),title:`${A.label}: ${A.count} ${A.count===1?"unidade":"unidades"} (${A.totalMachines} PCs)`,children:[A.criticalCount>0&&r.jsx("span",{className:"n-dot","aria-hidden":"true"}),r.jsx("span",{children:A.label}),r.jsx("span",{className:"n-cnt",children:A.count})]},A.key)})]}),r.jsx(Zb,{role:"listbox","aria-label":"Lista de unidades de saúde",children:R.length===0?r.jsxs(nv,{children:[r.jsx("span",{children:"Nenhuma unidade encontrada para esse filtro."}),r.jsx("button",{type:"button",onClick:()=>{x(""),l&&l("ALL")},children:"Mostrar todas as unidades"})]}):E.map(A=>r.jsxs(Kt.Fragment,{children:[A.label&&r.jsxs(ev,{children:[r.jsxs("span",{className:"g-left",children:[r.jsx(Zl,{size:11}),r.jsx("span",{children:A.label})]}),r.jsxs("span",{className:"g-cnt",children:[A.items.length," ",A.items.length===1?"unidade":"unidades"]})]}),A.items.map(W=>{var O,Ke,et,yt;const X=R.findIndex(At=>Number(At.id)===Number(W.id)),S=Number(W.id)===Number(o),D=X===B,ke=de(W.name),he=ms(W),Me=cm[W.unit_type]||W.unit_type||"USF",xe=Number(((O=W.summary)==null?void 0:O.total)||0),G=Number(((Ke=W.summary)==null?void 0:Ke.CRITICAL)||0),ce=Number(((et=W.summary)==null?void 0:et.OFFLINE_24H)||0),Te=Number(((yt=W.summary)==null?void 0:yt.pending_messages)||0);return r.jsxs(tv,{type:"button",role:"option","aria-selected":S,"data-unit-option":W.id,$selected:S,$highlighted:D,onMouseEnter:()=>C(X),onClick:()=>ue(W),children:[r.jsxs("div",{className:"u-main",children:[r.jsx("div",{className:"u-title",children:r.jsx("span",{className:"u-name-txt",children:ke})}),r.jsxs("div",{className:"u-sub",children:[r.jsx("span",{children:Me}),W.code&&r.jsxs("span",{children:["· ",W.code]}),!A.label&&he&&r.jsxs("span",{children:["· ",he]})]})]}),r.jsxs("div",{className:"u-right",children:[G>0&&r.jsxs("span",{className:"u-stat u-stat-crit",title:`${G} em estado crítico`,children:["● ",G]}),ce>0&&r.jsxs("span",{className:"u-stat u-stat-off24",title:`${ce} offline há mais de 24h`,children:[r.jsx(Vo,{size:10}),ce]}),Te>0&&r.jsxs("span",{className:"u-stat u-stat-msg",title:`${Te} mensagem(ns) pendente(s)`,children:[r.jsx(ps,{size:10}),Te]}),r.jsxs("span",{className:"u-pcs",children:[xe," ",xe===1?"PC":"PCs"]}),r.jsx("span",{className:"u-check","aria-hidden":"true",children:S&&r.jsx(rr,{size:13,strokeWidth:2.4})})]})]},W.id)})]},A.key))}),r.jsxs(rv,{children:[r.jsxs("span",{children:[R.length," de ",e.length," ",e.length===1?"unidade":"unidades"," · ",oe.length," ",oe.length===1?"bairro":"bairros"]}),r.jsx("span",{children:"↑↓ navegar · Enter abrir · Esc"})]})]})]})}const sv=[{value:"USF",label:"USF — Unidade de Saúde da Família"},{value:"POLICLINICA",label:"Policlínica Municipal"},{value:"CAPS",label:"CAPS — Centro de Atenção Psicossocial"},{value:"UPA",label:"UPA — Unidade de Pronto Atendimento"},{value:"HOSPITAL",label:"Hospital Municipal"},{value:"CEO",label:"CEO — Centro de Especialidades"},{value:"SEDE",label:"Sede Administrativa / Central TI"}],Xu=[{value:"LOBBY",group:"CORP",label:"Recepção Empresarial",desc:"Balcão corporativo, sofá lounge e TV"},{value:"OPEN",group:"CORP",label:"Escritório Corporativo",desc:"Ilhas de trabalho, vidro e multifuncional"},{value:"EXEC",group:"CORP",label:"Gabinete / Diretoria",desc:"Mesa executiva em L, lounge e credenza"},{value:"MEET",group:"CORP",label:"Sala de Reuniões",desc:'Mesa de conferência, TV 75" e café'},{value:"TI",group:"CORP",label:"Sala Técnica / TI",desc:"Rack de servidores 42U e piso técnico"},{value:"REC",group:"CLINIC",label:"Recepção Clínica",desc:"Balcão em L, longarina e triagem"},{value:"CONS",group:"CLINIC",label:"Consultório",desc:"Maca clínica, pia e biombo"},{value:"FARM",group:"CLINIC",label:"Farmácia / Vacina",desc:"Estantes médicas e câmara fria"},{value:"ADM",group:"CLINIC",label:"Admin / Enfermagem",desc:"Coordenação e apoio assistencial"}],iv=[{value:1,label:"1º Andar (Térreo)"},{value:2,label:"2º Andar"},{value:3,label:"3º Andar"}];function fm(e,o="SETOR"){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9\s-]/g," ").trim().replace(/\s+/g,"-").replace(/-+/g,"-").slice(0,16)||o}function hm(e,o=""){const i=String((e==null?void 0:e.room_theme)||"").trim().toUpperCase();if(["REC","CONS","FARM","ADM","TI","LOBBY","OPEN","EXEC","MEET"].includes(i))return i;const l=`${(e==null?void 0:e.code)||""} ${(e==null?void 0:e.name)||""}`.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();return l.includes("GABINET")||l.includes("DIRET")||l.includes("SECRET")?"EXEC":l.includes("REUNI")||l.includes("CONFER")||l.includes("AUDIT")?"MEET":l.includes("LOBBY")||l.includes("HALL")||l.includes("PROTOCOL")?"LOBBY":l.includes("TI")||l.includes("CPD")||(e==null?void 0:e.id)===8?"TI":String(o||"").toUpperCase()==="SEDE"?"OPEN":l.includes("REC")||l.includes("ACOLH")||(e==null?void 0:e.id)===1?"REC":l.includes("CONS")||l.includes("MED")||l.includes("PSI")||(e==null?void 0:e.id)===2?"CONS":l.includes("FAR")||l.includes("VAC")||l.includes("LAB")||(e==null?void 0:e.id)===3?"FARM":"ADM"}const av=_.div`
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(36, 41, 37, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
`,lv=_.div`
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
`,cv=_.div`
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
`,uv=_.button`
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
`,mm=_.div`
  display: flex;
  gap: 6px;
  padding: 10px 20px 0;
  background: #f8faf8;
  border-bottom: 1px solid #e4e8e3;
  flex-wrap: wrap;
`,Zs=_.button`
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
`,dv=_.form`
  padding: 16px 20px 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 13px;
`,ei=_.div`
  display: grid;
  grid-template-columns: ${({$cols:e})=>e||"1fr"};
  gap: 10px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`,Sn=_.div`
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
`,pv=_.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;

  @media (max-width: 540px) {
    grid-template-columns: repeat(2, 1fr);
  }
`,fv=_.button`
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
`,Ju=_.label`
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
`,hv=_.div`
  border: 1px solid #e4e8e3;
  border-radius: 7px;
  padding: 10px 12px;
  background: #f8faf8;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,mv=_.button`
  align-self: flex-start;
  background: none;
  border: none;
  padding: 0;
  color: #52796b;
  font-size: 0.7rem;
  font-weight: 700;
  cursor: pointer;
  text-decoration: underline;
`,oa=_.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:e})=>e==="danger"?"rgba(220, 38, 38, 0.08)":"rgba(217, 119, 6, 0.1)"};
  border: 1px solid
    ${({$tone:e})=>e==="danger"?"rgba(220, 38, 38, 0.35)":"rgba(217, 119, 6, 0.35)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":"#92400E"};
`,gv=_.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 6px;
  border-top: 1px solid #e4e8e3;
`,gm=_.button`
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
`;function xv({isOpen:e,initialMode:o="CREATE_UNIT",units:i=[],activeUnit:l=null,targetSector:d=null,machines:p=[],onClose:m,onCreateUnit:g,onUpdateUnit:x,onDeleteUnit:B,onCreateSector:C,onUpdateSector:I,onDeleteSector:L,onApplyCorporateTemplate:Z=null,onReorganizeUnitLayout:oe=null,defaultFloorLevel:se=1}){var Xe;const[U,V]=w.useState(o),[E,R]=w.useState(!1),[ue,Y]=w.useState(""),[fe,ie]=w.useState(""),[je,y]=w.useState(""),[Fe,ge]=w.useState(!1),[be,F]=w.useState("USF"),[ae,ze]=w.useState(""),[Re,Se]=w.useState(""),[A,W]=w.useState(!0),[X,S]=w.useState(""),D=w.useMemo(()=>{const q=new Set(Wb);for(const Je of i){const vt=ms(Je);vt&&q.add(vt)}return[...q].sort((Je,vt)=>Je.localeCompare(vt,"pt-BR"))},[i]),[ke,he]=w.useState(""),[Me,xe]=w.useState(""),[G,ce]=w.useState(!1),[Te,O]=w.useState("CONS"),[Ke,et]=w.useState(1),[yt,At]=w.useState(!0),[Yt,at]=w.useState(!0),[Ye,Nt]=w.useState(!1),[Ht,Qt]=w.useState(""),[Ut,gn]=w.useState(""),[it,kn]=w.useState("9"),[Qe,Wt]=w.useState("5"),[Tt,sn]=w.useState(""),Xt=w.useMemo(()=>i.filter(q=>Number(q.id)!==Number(l==null?void 0:l.id)),[i,l]),Ct=w.useMemo(()=>((l==null?void 0:l.sectors)||[]).filter(q=>Number(q.id)!==Number(d==null?void 0:d.id)),[l,d]),bt=w.useMemo(()=>d?p.filter(q=>Number(q.sector_id)===Number(d.id)).length:0,[p,d]),Hn=Number(((Xe=l==null?void 0:l.summary)==null?void 0:Xe.total)??p.length??0),ir=l==null?void 0:l.id,$r=d==null?void 0:d.id;if(w.useEffect(()=>{var q,Je;e&&(V(o),Y(""),R(!1),o==="CREATE_UNIT"?(ie(""),y(""),ge(!1),F("USF"),ze(""),Se(""),W(!0)):o==="EDIT_UNIT"&&l?(ie(de(l.name||"")),y(l.code||""),ge(!0),F(l.unit_type||"USF"),ze(ms(l)),Se(de(l.address||""))):o==="DELETE_UNIT"?S((q=Xt[0])!=null&&q.id?String(Xt[0].id):""):o==="CREATE_SECTOR"?(he(""),xe(""),ce(!1),O((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),et(Math.max(1,Number(se||1))),At(!0),at(!0),Nt(!1),Qt(""),gn(""),kn((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),Wt((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):o==="EDIT_SECTOR"&&d?(he(de(d.name||"")),xe(d.code||""),ce(!0),O(hm(d,l==null?void 0:l.unit_type)),et(Math.max(1,Number(d.floor_level||1))),At(!1),Nt(!1),Qt(String(d.bounds_x??0)),gn(String(d.bounds_z??0)),kn(String(d.width_3d??9)),Wt(String(d.depth_3d??5))):o==="DELETE_SECTOR"&&sn((Je=Ct[0])!=null&&Je.id?String(Ct[0].id):""))},[e,o,ir,$r]),!e)return null;const Pt=q=>{var Je,vt;Y(""),V(q),q==="CREATE_UNIT"?(ie(""),y(""),ge(!1),F("USF"),ze(""),Se(""),W(!0)):q==="EDIT_UNIT"&&l?(ie(de(l.name||"")),y(l.code||""),ge(!0),F(l.unit_type||"USF"),ze(ms(l)),Se(de(l.address||""))):q==="DELETE_UNIT"?S((Je=Xt[0])!=null&&Je.id?String(Xt[0].id):""):q==="CREATE_SECTOR"?(he(""),xe(""),ce(!1),O((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),et(Math.max(1,Number(se||1))),At(!0),at(!0),Nt(!1),Qt(""),gn(""),kn((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),Wt((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):q==="EDIT_SECTOR"&&d?(he(de(d.name||"")),xe(d.code||""),ce(!0),O(hm(d,l==null?void 0:l.unit_type)),et(Math.max(1,Number(d.floor_level||1))),At(!1),Nt(!1),Qt(String(d.bounds_x??0)),gn(String(d.bounds_z??0)),kn(String(d.width_3d??9)),Wt(String(d.depth_3d??5))):q==="DELETE_SECTOR"&&sn((vt=Ct[0])!=null&&vt.id?String(Ct[0].id):"")},ar=async q=>{q.preventDefault(),Y(""),R(!0);try{U==="CREATE_UNIT"?await g({name:fe,code:je,unit_type:be,neighborhood:ae,address:Re,create_default_sectors:A,corporate_template:be==="SEDE"?A:!1}):U==="EDIT_UNIT"&&l?await x(l.id,{name:fe,code:je,unit_type:be,neighborhood:ae,address:Re}):U==="DELETE_UNIT"&&l?await B(l.id,{target_unit_id:X?Number(X):void 0}):U==="CREATE_SECTOR"&&l?await C(l.id,{name:ke,code:Me,room_theme:Te,floor_level:Number(Ke||1),auto_size:Yt,...Yt?{}:{width_3d:Number(it||9),depth_3d:Number(Qe||5)},...yt?{}:{bounds_x:Ht===""?void 0:Number(Ht),bounds_z:Ut===""?void 0:Number(Ut)}}):U==="EDIT_SECTOR"&&d?await I(d.id,{name:ke,code:Me,room_theme:Te,floor_level:Number(Ke||1),width_3d:Number(it||9),depth_3d:Number(Qe||5),bounds_x:Ht===""?void 0:Number(Ht),bounds_z:Ut===""?void 0:Number(Ut)}):U==="DELETE_SECTOR"&&d&&await L(d.id,{target_sector_id:Tt?Number(Tt):void 0}),m()}catch(Je){Y((Je==null?void 0:Je.message)||"Não foi possível concluir a operação.")}finally{R(!1)}},Rr=U==="EDIT_SECTOR"||U==="DELETE_SECTOR",Ir={CREATE_UNIT:"Cadastrar Nova Unidade de Saúde",EDIT_UNIT:`Editar Unidade — ${de((l==null?void 0:l.name)||"")}`,DELETE_UNIT:`Excluir Unidade — ${de((l==null?void 0:l.name)||"")}`,CREATE_SECTOR:`Novo Setor em ${de((l==null?void 0:l.name)||"Unidade")}`,EDIT_SECTOR:`Editar Setor — ${de((d==null?void 0:d.name)||"")}`,DELETE_SECTOR:`Excluir Setor — ${de((d==null?void 0:d.name)||"")}`}[U];return r.jsx(av,{onClick:()=>!E&&m(),children:r.jsxs(lv,{onClick:q=>q.stopPropagation(),role:"dialog","aria-modal":"true",children:[r.jsxs(cv,{children:[r.jsxs("div",{children:[r.jsxs("div",{className:"m-kicker",children:["ESTRUTURA DA REDE // ",l?de(l.code):"RMM"]}),r.jsx("div",{className:"m-title",children:Ir})]}),r.jsx(uv,{type:"button",onClick:()=>!E&&m(),title:"Fechar",children:"✕"})]}),Rr?r.jsxs(mm,{children:[r.jsx(Zs,{type:"button",$active:U==="EDIT_SECTOR",onClick:()=>Pt("EDIT_SECTOR"),children:"Editar Setor"}),r.jsx(Zs,{type:"button",$danger:!0,$active:U==="DELETE_SECTOR",onClick:()=>Pt("DELETE_SECTOR"),children:"Excluir Setor"})]}):r.jsxs(mm,{children:[r.jsx(Zs,{type:"button",$active:U==="CREATE_UNIT",onClick:()=>Pt("CREATE_UNIT"),children:"+ Nova Unidade"}),l&&r.jsxs(r.Fragment,{children:[r.jsx(Zs,{type:"button",$active:U==="CREATE_SECTOR",onClick:()=>Pt("CREATE_SECTOR"),children:"+ Novo Setor"}),r.jsx(Zs,{type:"button",$active:U==="EDIT_UNIT",onClick:()=>Pt("EDIT_UNIT"),children:"Editar Unidade"}),r.jsx(Zs,{type:"button",$danger:!0,$active:U==="DELETE_UNIT",onClick:()=>Pt("DELETE_UNIT"),children:"Excluir Unidade"})]})]}),r.jsxs(dv,{onSubmit:ar,children:[ue&&r.jsx(oa,{$tone:"danger",children:ue}),(U==="CREATE_UNIT"||U==="EDIT_UNIT")&&r.jsxs(r.Fragment,{children:[r.jsxs(ei,{$cols:"2fr 1fr",children:[r.jsxs(Sn,{children:[r.jsx("label",{children:"Nome da Unidade de Saúde *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: USF Camela / UPA Ipojuca",value:fe,onChange:q=>{const Je=q.target.value;ie(Je),!Fe&&U==="CREATE_UNIT"&&y(fm(Je,"UNI"))}})]}),r.jsxs(Sn,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única"})]}),r.jsx("input",{type:"text",placeholder:"Ex: USF-CAM",value:je,onChange:q=>{ge(!0),y(q.target.value.toUpperCase())}})]})]}),r.jsxs(ei,{$cols:"1fr 1fr",children:[r.jsxs(Sn,{children:[r.jsx("label",{children:"Tipo de Estabelecimento"}),r.jsx("select",{value:be,onChange:q=>F(q.target.value),children:sv.map(q=>r.jsx("option",{value:q.value,children:q.label},q.value))})]}),r.jsxs(Sn,{children:[r.jsxs("label",{children:["Bairro / Distrito",r.jsx("span",{className:"hint",children:"Filtro da navbar"})]}),r.jsx("input",{type:"text",list:"rmm-ipojuca-neighborhoods",placeholder:"Ex: Camela, Nossa Senhora do Ó...",value:ae,onChange:q=>ze(q.target.value)}),r.jsx("datalist",{id:"rmm-ipojuca-neighborhoods",children:D.map(q=>r.jsx("option",{value:q},q))})]})]}),r.jsxs(Sn,{children:[r.jsx("label",{children:"Endereço / Referência"}),r.jsx("input",{type:"text",placeholder:"Ex: Av. Principal, próximo à praça central",value:Re,onChange:q=>Se(q.target.value)})]}),U==="CREATE_UNIT"&&r.jsxs(Ju,{children:[r.jsx("input",{type:"checkbox",checked:A,onChange:q=>W(q.target.checked)}),r.jsx("span",{children:be==="SEDE"?"Gerar planta empresarial pronta (2 andares · 8 salas corporativas: Recepção, Regulação, Vigilância, TI, Gabinete, Reuniões, Financeiro e RH)":"Criar planta inicial com 4 setores padrão (Recepção, Consultório, Farmácia e Adm)"})]}),U==="EDIT_UNIT"&&l&&Z&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(45, 106, 79, 0.25)",background:"rgba(45, 106, 79, 0.05)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Edifício Empresarial (2 andares):"})," configura esta unidade como"," ",r.jsx("code",{children:"SEDE"})," e adiciona salas corporativas no 1º e 2º andar preservando setores que já possuem PCs."]}),r.jsx("button",{type:"button",disabled:E,onClick:async()=>{R(!0),Y("");try{await Z(l.id),m()}catch(q){Y((q==null?void 0:q.message)||"Falha ao aplicar planta empresarial.")}finally{R(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #2D6A4F",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Aplicar planta 2 andares"})]}),U==="EDIT_UNIT"&&l&&(l.sectors||[]).length>=2&&oe&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(51, 65, 85, 0.22)",background:"rgba(51, 65, 85, 0.04)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Balancear corredores da planta:"})," redistribui automaticamente as"," ",(l.sectors||[]).length," salas em corredores simétricos (com galeria de ligação em 1ª Pessoa), preservando todos os computadores e nomes."]}),r.jsx("button",{type:"button",disabled:E,"data-modal-reorganize":"true",onClick:async()=>{R(!0),Y("");try{await oe(l.id),m()}catch(q){Y((q==null?void 0:q.message)||"Falha ao reorganizar corredores da planta.")}finally{R(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #334155",background:"#FFFFFF",color:"#242925",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Reorganizar corredores"})]})]}),U==="DELETE_UNIT"&&l&&r.jsxs(r.Fragment,{children:[Xt.length===0?r.jsxs(oa,{$tone:"danger",children:["Esta é a única unidade ativa no painel. Crie outra unidade antes de excluir"," ",r.jsx("strong",{children:de(l.name)}),"."]}):r.jsxs(oa,{$tone:"warning",children:["A unidade ",r.jsx("strong",{children:de(l.name)})," possui"," ",r.jsxs("strong",{children:[(l.sectors||[]).length," setor(es)"]})," e"," ",r.jsxs("strong",{children:[Hn," computador(es)"]})," vinculados. Esta ação remove permanentemente a unidade e todos os seus setores."]}),Xt.length>0&&Hn>0&&r.jsxs(Sn,{children:[r.jsx("label",{children:"Realocar computadores existentes para qual unidade?"}),r.jsx("select",{value:X,onChange:q=>S(q.target.value),required:!0,children:Xt.map(q=>r.jsxs("option",{value:q.id,children:["[",q.code,"] ",de(q.name)]},q.id))})]})]}),(U==="CREATE_SECTOR"||U==="EDIT_SECTOR")&&r.jsxs(r.Fragment,{children:[r.jsxs(ei,{$cols:"2fr 1fr",children:[r.jsxs(Sn,{children:[r.jsx("label",{children:"Nome do Setor *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: Sala de Vacina, Consultório 02, CPD",value:ke,onChange:q=>{const Je=q.target.value;he(Je),!G&&U==="CREATE_SECTOR"&&xe(fm(Je,"SETOR"))}})]}),r.jsxs(Sn,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única na unidade"})]}),r.jsx("input",{type:"text",placeholder:"Ex: VAC-01",value:Me,onChange:q=>{ce(!0),xe(q.target.value.toUpperCase())}})]})]}),r.jsx(ei,{$cols:"1fr",children:r.jsxs(Sn,{children:[r.jsxs("label",{children:["Pavimento (Andar)",r.jsx("span",{className:"hint",children:"Permite prédios empresariais de 2+ andares"})]}),r.jsx("select",{value:Ke,onChange:q=>et(Number(q.target.value)),children:iv.map(q=>r.jsx("option",{value:q.value,children:q.label},q.value))})]})}),r.jsxs(Sn,{children:[r.jsxs("label",{children:["Estilo do Ambiente & Mobiliário 3D",r.jsx("span",{className:"hint",children:"Salas empresariais ou clínicas"})]}),r.jsx(pv,{children:((l==null?void 0:l.unit_type)==="SEDE"?Xu:[...Xu.filter(q=>q.group==="CLINIC"),...Xu.filter(q=>q.group==="CORP")]).map(q=>r.jsxs(fv,{type:"button",$selected:Te===q.value,onClick:()=>O(q.value),children:[r.jsx("div",{className:"t-code",children:q.value}),r.jsx("div",{className:"t-name",children:q.label}),r.jsx("div",{className:"t-desc",children:q.desc})]},q.value))})]}),r.jsx(mv,{type:"button",onClick:()=>Nt(q=>!q),children:Ye?"▾ Ocultar layout e medidas 3D":"▸ Layout e medidas 3D (Avançado)"}),Ye&&r.jsxs(hv,{children:[U==="CREATE_SECTOR"&&r.jsxs(Ju,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:yt,onChange:q=>At(q.target.checked)}),r.jsx("span",{children:"Posicionar automaticamente no próximo espaço livre da planta (sem colisão)"})]}),U==="CREATE_SECTOR"&&r.jsxs(Ju,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:Yt,onChange:q=>at(q.target.checked)}),r.jsx("span",{children:"Tamanho automático — a sala assume a medida predominante da unidade e encaixa na malha existente"})]}),r.jsxs(ei,{$cols:"repeat(2, 1fr)",children:[r.jsxs(Sn,{children:[r.jsx("label",{children:"Largura da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"4",max:"24",value:it,disabled:U==="CREATE_SECTOR"&&Yt,onChange:q=>kn(q.target.value)})]}),r.jsxs(Sn,{children:[r.jsx("label",{children:"Profundidade da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"3.5",max:"16",value:Qe,disabled:U==="CREATE_SECTOR"&&Yt,onChange:q=>Wt(q.target.value)})]})]}),(!yt||U==="EDIT_SECTOR")&&r.jsxs(ei,{$cols:"repeat(2, 1fr)",children:[r.jsxs(Sn,{children:[r.jsx("label",{children:"Posição X Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:Ht,placeholder:"-4.5, 4.5, 13.5...",onChange:q=>Qt(q.target.value)})]}),r.jsxs(Sn,{children:[r.jsx("label",{children:"Posição Z Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:Ut,placeholder:"-3.5 (Norte) ou 3.5 (Sul)",onChange:q=>gn(q.target.value)})]})]})]})]}),U==="DELETE_SECTOR"&&d&&r.jsxs(r.Fragment,{children:[Ct.length===0&&bt>0?r.jsxs(oa,{$tone:"danger",children:["O setor ",r.jsx("strong",{children:de(d.name)})," é o único setor desta unidade e contém ",r.jsxs("strong",{children:[bt," computador(es)"]}),". Crie outro setor antes de excluí-lo para permitir a transferência."]}):r.jsxs(oa,{$tone:"warning",children:["Confirma a exclusão do setor"," ",r.jsx("strong",{children:de(d.name)})," (",d.code,") da unidade ",r.jsx("strong",{children:de((l==null?void 0:l.name)||"")}),"?",bt>0?` Os ${bt} computador(es) alocados serão transferidos para o setor selecionado abaixo.`:" Este setor não possui computadores alocados."]}),Ct.length>0&&bt>0&&r.jsxs(Sn,{children:[r.jsx("label",{children:"Transferir computadores deste setor para:"}),r.jsx("select",{value:Tt,onChange:q=>sn(q.target.value),required:!0,children:Ct.map(q=>r.jsxs("option",{value:q.id,children:["[",q.code,"] ",de(q.name)]},q.id))})]})]}),r.jsxs(gv,{children:[r.jsx(gm,{type:"button",onClick:()=>!E&&m(),disabled:E,children:"Cancelar"}),r.jsx(gm,{type:"submit",$variant:U==="DELETE_UNIT"||U==="DELETE_SECTOR"?"danger":"primary",disabled:E||U==="DELETE_UNIT"&&Xt.length===0||U==="DELETE_SECTOR"&&Ct.length===0&&bt>0,children:E?"Processando...":U==="CREATE_UNIT"?"Criar Unidade":U==="EDIT_UNIT"?"Salvar Unidade":U==="DELETE_UNIT"?"Confirmar Exclusão da Unidade":U==="CREATE_SECTOR"?"Criar Setor 3D":U==="EDIT_SECTOR"?"Salvar Setor":"Confirmar Exclusão do Setor"})]})]})]})})}const Rl=.38,xm=.35,bg=1.24,yv=.18,bv=3.25;function Er(e){const o=Math.round(Number((e==null?void 0:e.floor_level)||1));return!Number.isFinite(o)||o<1?1:Math.min(5,o)}function vg(e=1){return(Math.max(1,Math.round(Number(e||1))||1)-1)*bv}function ti(e=[]){const o=new Set;for(const i of e)o.add(Er(i));return o.size===0?[1]:Array.from(o).sort((i,l)=>i-l)}function wg(e){const o=Number(e.bounds_x||0),i=Number(e.bounds_z||0),l=Number(e.width_3d||9),d=Number(e.depth_3d||5),p=l/2,m=d/2,g=Er(e);return{id:Number(e.id),name:e.name||e.code||`Setor ${e.id}`,roomTheme:String(e.room_theme||"").trim().toUpperCase(),floorLevel:g,floorY:vg(g),bx:o,bz:i,w:l,d,hw:p,hd:m,x0:o-p,x1:o+p,z0:i-m,z1:i+m}}function fa(e,o,i,l){return Math.min(o,l)-Math.max(e,i)}function Zu(e,o,i=[]){const l=i.map(([m,g])=>[Math.max(e,m),Math.min(o,g)]).filter(([m,g])=>g-m>.04).sort((m,g)=>m[0]-g[0]),d=[];let p=e;for(const[m,g]of l)m-p>.04&&d.push([p,m]),p=Math.max(p,g);return o-p>.04&&d.push([p,o]),d}function Sg(e=[],o=1){var V;if(!e.length)return{boxes:[],neighborsBySector:new Map,horizontalBands:[],transversalBands:[],corridorBands:[],doors:[],doorBySector:new Map,hasLayoutWarning:!1,layoutWarningReason:""};const i=e.map(wg),l=((V=i[0])==null?void 0:V.floorLevel)||Number(o||1),d=new Map;for(const E of i){let R=!1,ue=!1,Y=!1,fe=!1;for(const ie of i)ie.id!==E.id&&(fa(E.x0,E.x1,ie.x0,ie.x1)>xm&&(Math.abs(ie.z1-E.z0)<Rl&&(R=!0),Math.abs(ie.z0-E.z1)<Rl&&(ue=!0)),fa(E.z0,E.z1,ie.z0,ie.z1)>xm&&(Math.abs(ie.x1-E.x0)<Rl&&(Y=!0),Math.abs(ie.x0-E.x1)<Rl&&(fe=!0)));d.set(E.id,{north:R,south:ue,west:Y,east:fe})}const p=[...i].sort((E,R)=>E.bz-R.bz||E.bx-R.bx),m=[];for(const E of p){let R=m.find(ue=>Math.abs(ue.bz-E.bz)<.45);R||(R={bz:E.bz,z0:E.z0,z1:E.z1,x0:E.x0,x1:E.x1,boxes:[]},m.push(R)),R.boxes.push(E),R.z0=Math.min(R.z0,E.z0),R.z1=Math.max(R.z1,E.z1),R.x0=Math.min(R.x0,E.x0),R.x1=Math.max(R.x1,E.x1)}m.sort((E,R)=>E.z0-R.z0);const g=i.reduce((E,R)=>Math.min(E,R.x0),1/0),x=[];for(let E=0;E<m.length-1;E+=1){const R=m[E],ue=m[E+1],Y=ue.z0-R.z1;Y>=.8&&x.push({kind:"horizontal",x0:Math.min(R.x0,ue.x0),x1:Math.max(R.x1,ue.x1),z0:R.z1,z1:ue.z0,width:Y,isOpenNorthEdge:!1,isOpenSouthEdge:!1})}const B=x.length>0?Math.min(2.8,Math.max(1.8,x[0].width)):i.some(E=>E.w>=10)?2.2:2;if(m.length>=2)for(let E=0;E<m.length;E+=1){const R=m[E];if(x.some(ie=>Math.abs(R.z0-ie.z1)<.55||Math.abs(R.z1-ie.z0)<.55))continue;const Y=E>0&&Math.abs(R.z0-m[E-1].z1)<.55,fe=E<m.length-1&&Math.abs(m[E+1].z0-R.z1)<.55;Y&&!fe?x.push({kind:"horizontal",x0:Math.min(g,R.x0),x1:R.x1,z0:R.z1,z1:R.z1+B,width:B,isOpenNorthEdge:!1,isOpenSouthEdge:!0}):fe&&!Y&&x.push({kind:"horizontal",x0:Math.min(g,R.x0),x1:R.x1,z0:R.z0-B,z1:R.z0,width:B,isOpenNorthEdge:!0,isOpenSouthEdge:!1})}x.sort((E,R)=>E.z0-R.z0),x.forEach((E,R)=>{E.index=R,x.length===1?E.label=l>1?`Corredor ${l}º Andar`:"Corredor Central":E.label=l>1?`Corredor ${R+1} (${l}º Andar)`:`Corredor ${R+1}`});const C=i.some(E=>{const R=d.get(E.id);return(R==null?void 0:R.north)&&(R==null?void 0:R.south)}),I=[];if(x.length>=2||x.length>=1&&C){const E=Math.min(2.5,Math.max(2,B));for(const Y of x)Y.x0=Math.min(Y.x0,g);let R=Math.min(...x.map(Y=>Y.z0)),ue=Math.max(...x.map(Y=>Y.z1));if(C)for(const Y of i){const fe=d.get(Y.id);fe!=null&&fe.north&&(fe!=null&&fe.south)&&(R=Math.min(R,Y.z0),ue=Math.max(ue,Y.z1))}I.push({kind:"transversal",index:0,label:l>1?`Galeria de Circulação (${l}º Andar)`:"Galeria de Circulação",x0:g-E,x1:g,z0:R,z1:ue,width:E})}const L=[...x,...I],Z=[],oe=new Map;for(const E of i){const R=d.get(E.id)||{north:!1,south:!1,west:!1};let ue=null;for(const Y of x)if(!(fa(E.x0,E.x1,Y.x0,Y.x1)<.5)){if(!R.south){const fe=Math.abs(E.z1-Y.z0);fe<.6&&(!ue||fe<ue.distance)&&(ue={distance:fe,side:"north",wallSide:"south",x:(E.x0+E.x1)/2,z:E.z1,corridorIndex:Y.index})}if(!R.north){const fe=Math.abs(E.z0-Y.z1);fe<.6&&(!ue||fe<ue.distance)&&(ue={distance:fe,side:"south",wallSide:"north",x:(E.x0+E.x1)/2,z:E.z0,corridorIndex:Y.index})}}if(!ue&&!R.west&&I.length>0){const Y=I[0];Math.abs(E.x0-Y.x1)<.6&&fa(E.z0,E.z1,Y.z0,Y.z1)>bg&&(ue={distance:Math.abs(E.x0-Y.x1),side:"east",wallSide:"west",x:E.x0,z:(E.z0+E.z1)/2,corridorIndex:-1})}if(ue){const Y={id:E.id,x:ue.x,z:ue.z,side:ue.side,wallSide:ue.wallSide,corridorIndex:ue.corridorIndex};Z.push(Y),oe.set(E.id,Y)}}let se=!1,U="";if(C)se=!0,U="Há salas empilhadas sem corredor entre elas neste pavimento.";else if(i.length>=2&&Z.length<i.length)se=!0,U="Algumas salas estão sem acesso direto a um corredor.";else if(i.length>=4)for(const E of x){const R=Z.filter(Y=>Y.corridorIndex===E.index&&Y.wallSide==="south").length,ue=Z.filter(Y=>Y.corridorIndex===E.index&&Y.wallSide==="north").length;if(Math.abs(R-ue)>=2){se=!0,U="Os lados do corredor estão desbalanceados neste pavimento.";break}}return{boxes:i,neighborsBySector:d,horizontalBands:x,transversalBands:I,corridorBands:L,doors:Z,doorBySector:oe,hasLayoutWarning:se,layoutWarningReason:U}}function Ew(e=[],o=null,i=null,l=1){const d=Math.max(1,Math.round(Number(l||1))||1),p=e.filter(y=>Er(y)===d),m=p.length>0?p:e,g=vg(d),x=Sg(m,d),{boxes:B,horizontalBands:C,transversalBands:I,corridorBands:L,doors:Z,doorBySector:oe}=x,se=[],U=new Map,V=yv/2,E=bg/2,R=(y,Fe,ge,be)=>{Fe-y>.04&&be-ge>.04&&se.push({minX:y,maxX:Fe,minZ:ge,maxZ:be})};for(const y of B){const Fe=oe.get(y.id)||null,ge=(Fe==null?void 0:Fe.wallSide)||null,be=ge==="south",F=ge==="north",ae=ge==="west";if(F){const X=Fe.x;R(y.x0,X-E,y.z0-V,y.z0+V),R(X+E,y.x1,y.z0-V,y.z0+V)}else R(y.x0,y.x1,y.z0-V,y.z0+V);if(be){const X=Fe.x;R(y.x0,X-E,y.z1-V,y.z1+V),R(X+E,y.x1,y.z1-V,y.z1+V)}else R(y.x0,y.x1,y.z1-V,y.z1+V);if(ae){const X=Fe.z;R(y.x0-V,y.x0+V,y.z0,X-E),R(y.x0-V,y.x0+V,X+E,y.z1)}else R(y.x0-V,y.x0+V,y.z0,y.z1);R(y.x1-V,y.x1+V,y.z0,y.z1);const ze=y.roomTheme==="MEET";let Re=y.bx,Se=y.bz,A=y.bx,W=y.bz;ae?(Re=y.x0+Math.min(1.02,y.w*.2),Se=y.bz,A=y.bx+y.w*.25,W=y.bz):F?(Re=Fe?Fe.x:y.bx,Se=y.z0+Math.min(1.02,y.d*.22),A=ze?y.bx:Re,W=y.bz+y.d*.28):(Re=Fe?Fe.x:y.bx,Se=y.z1-Math.min(1.02,y.d*.22),A=ze?y.bx:Re,W=y.bz-y.d*.28),U.set(y.id,{sectorId:y.id,name:y.name,floorLevel:y.floorLevel,floorY:y.floorY,doorWallSide:ge,entry:[Re,y.floorY+1.62,Se],lookAt:[A,y.floorY+1.32,W],box:y})}const ue=I[0]||null;for(const y of C){!!ue&&Math.abs(y.x0-ue.x1)<.45&&fa(y.z0,y.z1,ue.z0,ue.z1)>.6||R(y.x0-V,y.x0+V,y.z0,y.z1),R(y.x1-V,y.x1+V,y.z0,y.z1);const ge=B.filter(F=>Math.abs(F.z1-y.z0)<.45).map(F=>[F.x0,F.x1]);for(const[F,ae]of Zu(y.x0,y.x1,ge))R(F,ae,y.z0-V,y.z0+V);const be=B.filter(F=>Math.abs(F.z0-y.z1)<.45).map(F=>[F.x0,F.x1]);for(const[F,ae]of Zu(y.x0,y.x1,be))R(F,ae,y.z1-V,y.z1+V)}for(const y of I){R(y.x0-V,y.x0+V,y.z0,y.z1),R(y.x0,y.x1,y.z0-V,y.z0+V),R(y.x0,y.x1,y.z1-V,y.z1+V);const Fe=[...C.filter(ge=>Math.abs(ge.x0-y.x1)<.45).map(ge=>[ge.z0,ge.z1]),...B.filter(ge=>Math.abs(ge.x0-y.x1)<.45).map(ge=>[ge.z0,ge.z1])];for(const[ge,be]of Zu(y.z0,y.z1,Fe))R(y.x1-V,y.x1+V,ge,be)}let Y=1/0,fe=-1/0,ie=1/0,je=-1/0;for(const y of B)Y=Math.min(Y,y.x0),fe=Math.max(fe,y.x1),ie=Math.min(ie,y.z0),je=Math.max(je,y.z1);for(const y of L)Y=Math.min(Y,y.x0),fe=Math.max(fe,y.x1),ie=Math.min(ie,y.z0),je=Math.max(je,y.z1);return Number.isFinite(Y)||(Y=-9,fe=9,ie=-6,je=6),{floorLevel:d,baseY:g,topology:x,horizontalBands:C,transversalBands:I,corridorBands:L,doors:Z,wallColliders:se,roomEntries:U,roomBoxes:B,walkBounds:{minX:Y+.32,maxX:fe-.32,minZ:ie+.32,maxZ:je-.32}}}function Cw(e,o,i=[],l=[],d=null){const p=d!=null?i.filter(m=>Er(m)===Number(d)):i;for(const m of p){const g=wg(m);if(e>=g.x0&&e<=g.x1&&o>=g.z0&&o<=g.z1)return{type:"SECTOR",sectorId:g.id,name:g.name,floorLevel:g.floorLevel}}for(const m of l)if(e>=m.x0&&e<=m.x1&&o>=m.z0&&o<=m.z1)return{type:"CORRIDOR",sectorId:null,name:m.label||(d&&Number(d)>1?`Corredor ${d}º Andar`:"Corredor Central"),floorLevel:Number(d||1)};return{type:"EXTERIOR",sectorId:null,name:"Área Externa",floorLevel:Number(d||1)}}const vv=bs(()=>ys(()=>import("./DigitalTwin3D-lwwPJU7b.js"),__vite__mapDeps([0,1])).then(e=>({default:e.DigitalTwin3D}))),wv=bs(()=>ys(()=>import("./ModelShowcase-Bx1Uy6DG.js"),__vite__mapDeps([2,1]))),Sv=bs(()=>ys(()=>import("./InventoryView-BA9kgf8D.js"),[]).then(e=>({default:e.InventoryView}))),jv=bs(()=>ys(()=>import("./MonitoringAuditView-BPb2eLkA.js"),__vite__mapDeps([3,4])).then(e=>({default:e.MonitoringAuditView}))),kv=bs(()=>ys(()=>import("./SettingsView-DB8kdheX.js"),__vite__mapDeps([5,4])).then(e=>({default:e.SettingsView}))),Nv=bs(()=>ys(()=>import("./NetworkOverviewView-BJBCmqet.js"),[]).then(e=>({default:e.NetworkOverviewView}))),_v=bs(()=>ys(()=>import("./MessagesInboxView-BGslG0TI.js"),[])),ym={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão"};function jd(e){return String(e||"Operador").replace(/\s*\((Admin\s*N2|Suporte\s*N1|Tech\s*N1|Gest[aã]o|Viewer)\)\s*$/i,"").trim()}function bm(e){const o=jd(e).split(/\s+/).filter(Boolean);return o.length===0?"TI":o.length===1?o[0].slice(0,2).toUpperCase():`${o[0][0]}${o[o.length-1][0]}`.toUpperCase()}const Ev=_.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 10;
  display: flex;
  flex-direction: column;
`,Cv=_.header`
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
`,$v=_.nav`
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
`,ni=_.button`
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
`,Rv=_.main`
  pointer-events: auto;
  flex: 1;
  min-height: 0;
  overflow-y: ${({$lockScroll:e})=>e?"hidden":"auto"};
  overflow-x: hidden;
  background: ${({theme:e})=>e.colors.bgCanvas};

  @media (max-width: 767px) {
    padding-bottom: calc(58px + env(safe-area-inset-bottom, 0px));
  }
`,Iv=_.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,vm=_.div`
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
`,ed=_.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({$color:e})=>e||"#2D6A4F"};
  display: inline-block;
  flex-shrink: 0;
`,Av=_.nav`
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 6px;
`;_.div`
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
`;const Tv=_.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;

  @media (max-width: 560px) {
    display: none;
  }
`;_.button`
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
`;const sa=_.button`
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
`,Pv=_.div`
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
`,Mv=_.button`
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
`,zv=_.div`
  position: fixed;
  inset: 0;
  z-index: 80;
  background: rgba(15, 23, 42, 0.36);
  backdrop-filter: blur(2px);
  display: flex;
  justify-content: flex-end;
  pointer-events: auto;
`,Lv=_.aside`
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
`,kr=_.button`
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
`,Ov=_.nav`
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
`,ia=_.button`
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
`,us=_.span`
  width: 1px;
  height: 20px;
  background: ${({theme:e})=>e.colors.borderSubtle};
  display: inline-block;
  flex-shrink: 0;

  @media (max-width: 1023px) {
    display: none;
  }
`,Fv=_.div`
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
`,Dv=_.div`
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
`,Bv=_.div`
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
`,Hv=_.div`
  display: none;

  @media (max-width: 1023px) {
    display: block;
    position: fixed;
    inset: 52px 0 0 0;
    z-index: 53;
    background: rgba(15, 23, 42, 0.28);
    pointer-events: auto;
  }
`,Uv=_.button`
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
`,Wv=_.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  pointer-events: none;
  flex-shrink: 0;
`,Vv=_.div`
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
`,Gv=_.button`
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
`,qv=_.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px solid rgba(30, 36, 32, 0.07);
`,td=_.button`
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
`,Kv=_.div`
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
`,jn=_.button`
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
`,Yv=_.div`
  flex: 1;
  min-height: 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  pointer-events: none;
  overflow: hidden;
`,Qv=_.button`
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
`,Xv=_.aside`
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
`,nd=_.section`
  padding: 14px 16px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};

  &:last-child {
    border-bottom: none;
  }
`,rd=_.div`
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
`,Jv=_.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
`,Il=_.div`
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
`,od=_.button`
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
`,aa=_.button`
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
`,Zv=_.div`
  display: flex;
  flex-direction: column;
`,ew=_.div`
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
`,tw=_.button`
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
`,wm=_.p`
  font-size: 0.76rem;
  color: ${({theme:e})=>e.colors.textSecondary};
  line-height: 1.45;
`,nw=_.div`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;
`,rw=_.button`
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
`,ow=_.footer`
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
`,sw=_.div`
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
`,iw=_.button`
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
`,aw=_.div`
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,lw=_.div`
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
`,cw=_.button`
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
`,uw=_.button`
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
`,kd=_.div`
  position: fixed;
  inset: 0;
  background: ${({theme:e})=>e.colors.bgCanvas};
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,Sm=86400;function sd(e,o){if(!e)return{isInactive24h:!1,mode:null,seconds:0};const i=e.health_status==="OFFLINE",l=e.last_seen_at?Math.max(0,Math.floor((o-new Date(e.last_seen_at).getTime())/1e3)):0,d=Math.max(0,Math.floor(Number(e.idle_seconds||0)));return i&&l>=Sm?{isInactive24h:!0,mode:"OFFLINE",seconds:l}:!i&&d>=Sm?{isInactive24h:!0,mode:"IDLE",seconds:d}:{isInactive24h:!1,mode:null,seconds:i?l:d}}function ri(e){const o=Math.max(0,Math.floor(Number(e||0)));if(o<60)return`${o}s`;const i=Math.floor(o/60);if(i<60)return`${i}m`;const l=Math.floor(i/60);return l<24?`${l}h ${i%60}m`:`${Math.floor(l/24)}d ${l%24}h`}const Nd="rmm.authToken";function jm(){try{return window.sessionStorage.getItem(Nd)||null}catch{return null}}function id(e){try{e?window.sessionStorage.setItem(Nd,e):window.sessionStorage.removeItem(Nd)}catch{}}function dw(){const e=w.useMemo(()=>{const o=new URLSearchParams(window.location.search);return o.get("showcase")!=="1"?null:{angle:o.get("angle")||"iso"}},[]);return e?r.jsxs(Ll,{theme:pe,children:[r.jsx(Ol,{}),r.jsx(w.Suspense,{fallback:r.jsx(kd,{children:"Carregando cena de homologação 3D..."}),children:r.jsx(wv,{angle:e.angle})})]}):r.jsx(pw,{})}function pw(){var ko,ka,ks,Ns,No,Xo,wi,Na,_a,Ea,_s;const[e,o]=w.useState({token:null,user:null,checking:!0}),[i,l]=w.useState(""),[d,p]=w.useState({open:!1,busy:!1,resultMsg:""}),[m,g]=w.useState([]),[x,B]=w.useState(1),[C,I]=w.useState([]),[L,Z]=w.useState("MAP"),[oe,se]=w.useState(null),[U,V]=w.useState(null),[E,R]=w.useState(null),[ue,Y]=w.useState(null),[fe,ie]=w.useState(null),[je,y]=w.useState(null),[Fe,ge]=w.useState(null),[be,F]=w.useState(null),[ae,ze]=w.useState(null),[Re,Se]=w.useState(null),[A,W]=w.useState([]),[X,S]=w.useState([]),[D,ke]=w.useState([]),[he,Me]=w.useState(!1),[xe,G]=w.useState("ISO"),[ce,Te]=w.useState("ALL"),[O,Ke]=w.useState(0),et=w.useRef(xe);et.current=xe;const[yt,At]=w.useState(()=>{var h;try{const P=window.localStorage.getItem("rmm.twinQuality");if(P==="FAST"||P==="BALANCED"||P==="HIGH")return P;const v=Number(((h=window.navigator)==null?void 0:h.hardwareConcurrency)||8);return v<=2?"FAST":v<=4?"BALANCED":"HIGH"}catch{return"BALANCED"}}),[Yt,at]=w.useState(()=>{try{return window.localStorage.getItem("pulso_rmm_map_label_mode")==="HOST"?"HOST":"USER"}catch{return"USER"}}),Ye=w.useCallback(h=>{const P=h==="HOST"?"HOST":"USER";at(P);try{window.localStorage.setItem("pulso_rmm_map_label_mode",P)}catch{}},[]),[Nt,Ht]=w.useState("ALL"),[Qt,Ut]=w.useState(null),[gn,it]=w.useState(0),[kn,Qe]=w.useState(0),[Wt,Tt]=w.useState([]),[sn,Xt]=w.useState([]),[Ct,bt]=w.useState(0),[Hn,ir]=w.useState(0),[$r,Pt]=w.useState(0),[ar,Rr]=w.useState(0),[Ir,Xe]=w.useState(null),[q,Je]=w.useState("TARIFF"),[vt,Ar]=w.useState({}),[lr,qr]=w.useState(null),[cr,Nn]=w.useState(null),[mo,Tr]=w.useState(null),[Un,pt]=w.useState(null),[ur,vs]=w.useState(null),[_n,lt]=w.useState(!1),[Mt,an]=w.useState(()=>{try{return window.innerWidth>1023}catch{return!0}}),[Pr,gt]=w.useState(()=>{try{const h=window.localStorage.getItem("rmm.topControlsCollapsed");return h==="0"||h==="1"?h==="1":window.innerWidth<=767}catch{return!1}}),[dr,J]=w.useState(""),[zn,Go]=w.useState(()=>{try{const h=window.localStorage.getItem("rmm.dockCollapsed");return h==="0"||h==="1"?h==="1":window.innerWidth<=1023||window.innerHeight<=640}catch{return!1}}),[go,Mr]=w.useState(()=>{try{const h=window.localStorage.getItem("rmm.leftRailCollapsed");return h==="0"||h==="1"?h==="1":window.innerWidth<=1366}catch{return!1}}),Jt=w.useRef(x),ln=w.useRef(be),pr=w.useRef(null);w.useEffect(()=>{Jt.current=x},[x]),w.useEffect(()=>{ln.current=be},[be]),w.useEffect(()=>{var h;pr.current=(h=Re==null?void 0:Re.machine)!=null&&h.id?Number(Re.machine.id):null},[(ko=Re==null?void 0:Re.machine)==null?void 0:ko.id]);const[Ln,cn]=w.useState(()=>{try{return window.localStorage.getItem("rmm.neighborhoodFilter")||"ALL"}catch{return"ALL"}});w.useEffect(()=>{try{window.localStorage.setItem("rmm.neighborhoodFilter",Ln||"ALL")}catch{}},[Ln]),w.useEffect(()=>{try{window.localStorage.setItem("rmm.dockCollapsed",zn?"1":"0")}catch{}},[zn]),w.useEffect(()=>{try{window.localStorage.setItem("rmm.topControlsCollapsed",Pr?"1":"0")}catch{}},[Pr]),w.useEffect(()=>{try{window.localStorage.setItem("rmm.leftRailCollapsed",go?"1":"0")}catch{}},[go]);const[ot,gi]=w.useState(Date.now()),[Kr,xo]=w.useState(()=>Date.now()),[Wn,xi]=w.useState({furniture:!0,labels:!0}),[On,Yr]=w.useState({isOpen:!1,mode:"CREATE_UNIT",targetSector:null}),zt=w.useCallback((h="")=>{const P=jm();P&&Ae.logout(P),id(null),o({token:null,user:null,checking:!1}),Me(!1),g([]),I([]),Z("MAP"),Se(null),W([]),ke([]),l(h)},[]),Vn=w.useCallback(async()=>{if(e.token)try{await Ae.downloadAgentInstaller(e.token)}catch(h){(h==null?void 0:h.status)===401&&zt("Sua sessão expirou. Faça login novamente.")}},[e.token,zt]),xn=w.useCallback(async(h,P)=>{const v=await Ae.login(h,P);return id(v.token),l(""),o({token:v.token,user:v.user,checking:!1}),v},[]);w.useEffect(()=>{const h=jm();if(!h){o({token:null,user:null,checking:!1});return}Ae.getMe(h).then(P=>{o({token:h,user:P.user,checking:!1})}).catch(()=>{id(null),o({token:null,user:null,checking:!1})})},[]);const Qr=((ka=e.user)==null?void 0:ka.role)==="ADMIN_N2"||((ks=e.user)==null?void 0:ks.role)==="TECH_N1",fr=(h,P=null)=>{Yr({isOpen:!0,mode:h,targetSector:P})},yi=()=>{Yr(h=>({...h,isOpen:!1}))};w.useEffect(()=>{const h=setInterval(()=>gi(Date.now()),1e3),P=setInterval(()=>xo(Date.now()),3e4);return()=>{clearInterval(h),clearInterval(P)}},[]);const Gn=h=>{xi(P=>({...P,[h]:!P[h]}))},nt=w.useCallback(async(h,P,v)=>{var M;try{const[K,ye,ve,Qn,$t,Rt,Or]=await Promise.all([Ae.getUnits(h),Ae.getMachines(h),Ae.getTaskCatalog(h),Ae.getAlerts(h),Ae.getNetworkDevices(h).catch(()=>({devices:[],open_alerts:[]})),Ae.getEnergyOverview(h,{days:30}).catch(()=>null),Ae.getHealthThresholds(h).catch(()=>null)]),Es=ye.machines||[],Cs=Es.filter(xr=>Number(xr.unit_id)===Number(P));if(g(K.units||[]),I(Es),S(ve.tasks||[]),ke(Qn.alerts||[]),Tt($t.devices||[]),Xt($t.open_alerts||[]),Or!=null&&Or.thresholds&&Xe(Or.thresholds),Rt!=null&&Rt.by_unit){const xr={};for(const $s of Rt.by_unit)xr[Number($s.unit_id)]=$s;Ar(xr)}const Si=v&&Cs.some(xr=>xr.id===Number(v))?v:((M=Cs[0])==null?void 0:M.id)||null;if(Si){const[xr,$s]=await Promise.all([Ae.getMachineDiagnostics(h,Si),Ae.getMachineMessages(h,Si).catch(()=>({messages:[]}))]);Se(xr),W($s.messages||[])}else Se(null),W([])}catch(K){if((K==null?void 0:K.status)===401){zt("Sua sessão expirou. Faça login novamente.");return}throw K}},[zt]);w.useEffect(()=>{e.token&&Ae.getAgentVersionInfo().then(h=>se(h)).catch(()=>{})},[e.token]),w.useEffect(()=>{if(!e.token)return;const h=e.token,P=Xy(h,{onConnect:()=>Me(!0),onDisconnect:()=>Me(!1),onMachineUpdated:v=>{const M=Number(Jt.current),K=Number(v.unit_id),ye=M>0&&K===M;I(ve=>ve.some($t=>$t.id===v.id)?ve.map($t=>$t.id===v.id?v:$t):[...ve,v]),Number(v.is_revoked)===1&&Number(ln.current)===Number(v.id)&&(F(null),an(!1)),Se(ve=>!ve||!ve.machine?ve:ve.machine.id===v.id?!ye||Number(v.is_revoked)===1?null:{...ve,machine:v}:ve),Ae.getUnits(h).then(ve=>g(ve.units||[])).catch(()=>{})},onMachineDeleted:({id:v})=>{I(M=>M.filter(K=>K.id!==Number(v))),Se(M=>{var K;return((K=M==null?void 0:M.machine)==null?void 0:K.id)===Number(v)?null:M}),Ae.getUnits(h).then(M=>g(M.units||[])).catch(()=>{})},onMachineSoftwareUpdated:v=>{if(Rr(M=>M+1),v!=null&&v.machine_id){const M=Number(v.machine_id);I(K=>K.map(ye=>Number(ye.id)===M?{...ye,software_count:typeof v.software_count=="number"?v.software_count:ye.software_count,software_updated_at:v.software_updated_at||ye.software_updated_at}:ye)),Se(K=>K!=null&&K.machine&&Number(K.machine.id)===M?{...K,machine:{...K.machine,software_count:typeof v.software_count=="number"?v.software_count:K.machine.software_count,software_updated_at:v.software_updated_at||K.machine.software_updated_at}}:K)}},onAlertTriggered:v=>{ke(M=>[v,...M.filter(K=>K.id!==v.id).slice(0,99)])},onTaskUpdated:v=>{v&&ge({event:v,nonce:Date.now()});const M=ln.current;v&&v.machine_id&&Se(K=>{var $t;if(!K||Number(($t=K.machine)==null?void 0:$t.id)!==Number(v.machine_id))return K;const ye=K.tasks||[],Qn=ye.some(Rt=>Rt.task_id===v.task_id)?ye.map(Rt=>Rt.task_id===v.task_id?v:Rt):[v,...ye];return{...K,tasks:Qn}}),v!=null&&v.machine_id&&Number(v.machine_id)===Number(M)&&Ae.getMachineDiagnostics(h,v.machine_id).then(K=>{Number(ln.current)===Number(v.machine_id)&&Se(K)}).catch(()=>{})},onAgentMessage:v=>{if(!v||!v.machine_id)return;const M=Number(v.machine_id);Y({event:v,nonce:Date.now()}),I(ye=>ye.map(ve=>Number(ve.id)!==M?ve:v.direction==="CLIENT_TO_SERVER"?{...ve,pending_messages_count:Math.max(0,Number(ve.pending_messages_count||0))+1,last_client_message_at:v.created_at||new Date().toISOString(),last_client_message_id:v.id||ve.last_client_message_id||null}:v.direction==="SERVER_TO_CLIENT"?{...ve,pending_messages_count:0}:ve)),Se(ye=>!(ye!=null&&ye.machine)||Number(ye.machine.id)!==M?ye:v.direction==="CLIENT_TO_SERVER"?{...ye,machine:{...ye.machine,pending_messages_count:Math.max(0,Number(ye.machine.pending_messages_count||0))+1,last_client_message_at:v.created_at||new Date().toISOString(),last_client_message_id:v.id||ye.machine.last_client_message_id||null}}:v.direction==="SERVER_TO_CLIENT"?{...ye,machine:{...ye.machine,pending_messages_count:0}}:ye),Ae.getUnits(h).then(ye=>g(ye.units||[])).catch(()=>{});const K=Number(ln.current||pr.current||0);!K||M!==K||W(ye=>v.id!==void 0&&ye.some(ve=>ve.id===v.id)?ye:[...ye,v])},onAgentMessagesAck:v=>{if(!v||!v.machine_id)return;const M=Number(v.machine_id);ie({event:v,nonce:Date.now()}),I(K=>K.map(ye=>Number(ye.id)===M?{...ye,pending_messages_count:0}:ye)),Se(K=>K!=null&&K.machine&&Number(K.machine.id)===M?{...K,machine:{...K.machine,pending_messages_count:0}}:K),Ae.getUnits(h).then(K=>g(K.units||[])).catch(()=>{})},onAgentMessagesDelivered:v=>{if(!v||!v.machine_id)return;const M=Number(v.machine_id);if(y({event:v,nonce:Date.now()}),Number(ln.current)===M&&Array.isArray(v.message_ids)){const K=new Set(v.message_ids.map(ye=>Number(ye)));W(ye=>ye.map(ve=>K.has(Number(ve.id))?{...ve,delivered_to_agent:1}:ve))}},onUnitsUpdated:v=>{Array.isArray(v==null?void 0:v.units)&&g(v.units)},onAuditCreated:v=>{v&&v.id&&V(v)},onPoliciesUpdated:()=>{it(v=>v+1)},onPolicyMachineSynced:()=>{it(v=>v+1)},onRemoteConfigUpdated:()=>{Qe(v=>v+1)},onRemoteSessionUpdated:()=>{Qe(v=>v+1)},onRemoteMachineUpdated:()=>{Qe(v=>v+1)},onNetworkDeviceUpdated:v=>{if(bt(M=>M+1),(v==null?void 0:v.action)==="deleted"&&v.device_id){Tt(M=>M.filter(K=>Number(K.id)!==Number(v.device_id)));return}v!=null&&v.device&&Tt(M=>M.some(ye=>Number(ye.id)===Number(v.device.id))?M.map(ye=>Number(ye.id)===Number(v.device.id)?v.device:ye):[v.device,...M])},onNetworkDiscoveryCompleted:v=>{qr({...v,nonce:Date.now()})},onNetworkAlert:v=>{bt(M=>M+1),v!=null&&v.alert&&Xt(M=>{const K=Number(v.alert.id);return v.action==="resolved"?M.filter(ve=>Number(ve.id)!==K):M.some(ve=>Number(ve.id)===K)?M.map(ve=>Number(ve.id)===K?v.alert:ve):[v.alert,...M]})},onNetworkProbeUpdated:()=>{bt(v=>v+1)},onNetworkPrintUpdated:()=>{bt(v=>v+1)},onEnergyUpdated:()=>{ir(v=>v+1),Ae.getEnergyOverview(h,{days:30}).then(v=>{if(v!=null&&v.by_unit){const M={};for(const K of v.by_unit)M[Number(K.unit_id)]=K;Ar(M)}}).catch(()=>{})},onPowerSchedulesUpdated:()=>{Pt(v=>v+1)},onHealthThresholdsUpdated:v=>{v&&Xe(v),Ae.getUnits(h).then(M=>g(M.units||[])).catch(()=>{}),Ae.getMachines(h).then(M=>I(M.machines||[])).catch(()=>{})}});return()=>{P.close()}},[e.token]),w.useEffect(()=>{if(!e.token)return;nt(e.token,x,be).catch(()=>{});const h=setInterval(()=>{nt(e.token,x,be).catch(()=>{})},12e3);return()=>clearInterval(h)},[e.token,x,be,nt]),w.useEffect(()=>{m.length>0&&!m.some(h=>h.id===Number(x))&&(B(m[0].id),ze(null),F(null),Se(null))},[m,x]);const hr=w.useMemo(()=>C.filter(h=>!Number(h.is_revoked)),[C]),Lt=w.useMemo(()=>hr.filter(h=>Number(h.unit_id)===Number(x)),[hr,x]),qo=w.useMemo(()=>Wt.filter(h=>Number(h.unit_id)===Number(x)),[Wt,x]),Pe=m.find(h=>h.id===Number(x))||m[0],En=w.useMemo(()=>ti((Pe==null?void 0:Pe.sectors)||[]),[Pe==null?void 0:Pe.sectors]),Xr=En.length>1,mr=w.useRef(Pe);mr.current=Pe,w.useEffect(()=>{Te(En.length>1?"ALL":En[0]||1)},[Pe==null?void 0:Pe.id,En.length]);const Cn=w.useCallback(h=>{var M;if(!(h!=null&&h.sector_id))return;const P=((M=mr.current)==null?void 0:M.sectors)||[];if(ti(P).length<=1)return;const v=P.find(K=>Number(K.id)===Number(h.sector_id));v&&Te(Er(v))},[]),qn=Lt.find(h=>h.id===Number(be))||Lt[0]||null,Jr=w.useMemo(()=>((Pe==null?void 0:Pe.sectors)||[]).find(h=>h.id===Number(ae))||null,[Pe,ae]),Ge=(Ns=e.user)!=null&&Ns.id?`rmm.seenAlertKeys.${e.user.id}`:"rmm.seenAlertKeys.anon",[yo,Zr]=w.useState([]);w.useEffect(()=>{try{const h=window.localStorage.getItem(Ge),P=h?JSON.parse(h):[];Zr(Array.isArray(P)?P:[])}catch{Zr([])}},[Ge]);const Kn=w.useMemo(()=>{const h=[];for(const P of D)P.status!=="RESOLVED"&&h.push(`alert:${P.id||P.incident_key}`);for(const P of sn)P.status!=="RESOLVED"&&h.push(`net:${P.id}`);for(const P of C){const v=sd(P,ot);if(!v.isInactive24h)continue;D.some(K=>Number(K.machine_id)===Number(P.id)&&K.metric_name==="INACTIVITY_24H"&&K.status!=="RESOLVED")||h.push(`inact:${P.id}:${v.mode||"IDLE"}`)}return h},[D,sn,C,ot]),bo=w.useMemo(()=>new Set(yo),[yo]),un=w.useMemo(()=>Kn.filter(h=>!bo.has(h)).length,[Kn,bo]),Ko=w.useCallback(()=>{Kn.length!==0&&Zr(h=>{const P=new Set(h);let v=!1;for(const K of Kn)P.has(K)||(P.add(K),v=!0);if(!v)return h;const M=Array.from(P).slice(-400);try{window.localStorage.setItem(Ge,JSON.stringify(M))}catch{}return M})},[Kn,Ge]),k=w.useMemo(()=>C.reduce((h,P)=>h+Math.max(0,Number(P.pending_messages_count||0)),0),[C]);w.useEffect(()=>{document.title=k>0?`(${k}) Pulso RMM — Prefeitura do Ipojuca`:"Pulso RMM — Prefeitura do Ipojuca"},[k]);const H=Kr,Q=w.useMemo(()=>z1(Lt,H),[Lt,H]),Ee=w.useMemo(()=>{let h=Lt;if(Nt!=="ALL"&&(h=h.filter(v=>M1(v,Nt,H))),!dr.trim())return h;const P=dr.toLowerCase();return h.filter(v=>String(v.hostname||"").toLowerCase().includes(P)||String(v.logged_user||"").toLowerCase().includes(P)||de(String(v.logged_user_display||"")).toLowerCase().includes(P)||String(v.ip_address||"").toLowerCase().includes(P)||String(v.sector_name||"").toLowerCase().includes(P))},[Lt,Nt,H,dr]),Be=m.reduce((h,P)=>{var v,M,K,ye,ve;return{total:h.total+(((v=P.summary)==null?void 0:v.total)||0),NORMAL:h.NORMAL+(((M=P.summary)==null?void 0:M.NORMAL)||0),WARNING:h.WARNING+(((K=P.summary)==null?void 0:K.WARNING)||0),CRITICAL:h.CRITICAL+(((ye=P.summary)==null?void 0:ye.CRITICAL)||0),OFFLINE:h.OFFLINE+(((ve=P.summary)==null?void 0:ve.OFFLINE)||0)}},{total:0,NORMAL:0,WARNING:0,CRITICAL:0,OFFLINE:0});async function Ue(h){const P=await Ae.dispatchAuthorizedTask(e.token,h);return await nt(e.token,x,h.machineId),P}async function me(h,P){return(await Ae.getApprovedPrinters(e.token,h,P)).printers||[]}async function He(h){const P=await Ae.refreshMachineTelemetryNow(e.token,h);return await nt(e.token,x,h),P}async function ct(h){const P=await Ae.updateMachineAgent(e.token,h);return await nt(e.token,x,h),P}async function qe(){p(h=>({...h,busy:!0,resultMsg:""}));try{const h=await Ae.updateAllAgents(e.token);await nt(e.token,x,be),p({open:!0,busy:!1,resultMsg:h.message||"Ordem de atualização enviada para todas as máquinas."})}catch(h){p({open:!0,busy:!1,resultMsg:`Falha ao enviar atualização: ${h.message}`})}}async function wt(h,P){const v=await Ae.sendMachineMessage(e.token,h,P);return await nt(e.token,x,h),v}const nn=w.useCallback(async h=>{var v,M;if(!e.token||!h||((v=e.user)==null?void 0:v.role)!=="TECH_N1"&&((M=e.user)==null?void 0:M.role)!=="ADMIN_N2")return;const P=Number(h);I(K=>K.map(ye=>Number(ye.id)===P?{...ye,pending_messages_count:0}:ye)),Se(K=>K!=null&&K.machine&&Number(K.machine.id)===P?{...K,machine:{...K.machine,pending_messages_count:0}}:K);try{await Ae.ackMachineMessages(e.token,P),Ae.getUnits(e.token).then(K=>g(K.units||[])).catch(()=>{})}catch{}},[e.token,(No=e.user)==null?void 0:No.role]);async function _t(h,{unitId:P,sectorId:v}){const M=await Ae.updateMachineLocation(e.token,h,{unitId:P,sectorId:v}),K=L==="MAP"?Number(P):x;return L==="MAP"&&B(Number(P)),await nt(e.token,K,h),M}async function dn(h,P){const v=await Ae.revokeMachine(e.token,h,P,P?"Revogado pelo painel Pulso RMM":"Reativado pelo painel Pulso RMM");return await nt(e.token,x,be),v}const $n=w.useCallback(()=>{an(!0);try{window.innerWidth<=1366&&Mr(!0)}catch{}},[]);w.useEffect(()=>{if(!_n)return;const h=P=>{P.key==="Escape"&&lt(!1)};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[_n]);function eo(h){if(!h)return;const P=m.find(v=>Number(v.id)===Number(h.unit_id));if(h.unit_id&&B(Number(h.unit_id)),P&&ti(P.sectors||[]).length>1){const v=(P.sectors||[]).find(M=>Number(M.id)===Number(h.sector_id));v&&setTimeout(()=>Te(Er(v)),0)}F(Number(h.id)),ze(null),G("FOCUS"),Z("MAP"),$n()}function gr(h){h&&(B(Number(h.id)),cn(ci(h)),F(null),ze(null),Ht("ALL"),Se(null),G("ISO"),Z("MAP"))}function zr(h,P){!h||!P||(B(Number(h.id)),cn(ci(h)),F(Number(P.id)),R({machineId:Number(P.id),nonce:Date.now()}),Z("MESSAGES"))}const ut=w.useCallback(h=>{h&&(F(h.id),Cn(h),$n(),et.current!=="FIRST_PERSON"&&(ze(null),G("FOCUS")))},[Cn,$n]),Ot=w.useCallback(h=>{h&&(F(h.id),Cn(h),$n(),et.current!=="FIRST_PERSON"&&(ze(null),G("FOCUS")),Ut({tab:"CHAT",nonce:Date.now()}))},[Cn,$n]),ws=w.useCallback(h=>{var P;h&&(ti(((P=mr.current)==null?void 0:P.sectors)||[]).length>1&&Te(Er(h)),ze(Number(h.id)),G("SECTOR"))},[]),vo=w.useCallback(h=>{var P;h!=null&&h.id&&(ze(Number(h.id)),ti(((P=mr.current)==null?void 0:P.sectors)||[]).length>1&&Te(Er(h))),Ke(v=>v+1),G("FIRST_PERSON")},[]),Yn=w.useCallback(()=>{ze(null),G("ISO")},[]),wo=w.useCallback(()=>{et.current!=="FREE"&&et.current!=="FIRST_PERSON"&&G("FREE")},[]);w.useEffect(()=>{if(L!=="MAP"||xe!=="FIRST_PERSON")return;const h=P=>{var M;if(P.key!=="Escape")return;const v=(((M=document.activeElement)==null?void 0:M.tagName)||"").toUpperCase();v==="INPUT"||v==="TEXTAREA"||v==="SELECT"||On.open||d.open||(P.preventDefault(),Yn())};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[L,xe,On.open,d.open,Yn]);async function So(h,{permanent:P=!1}={}){await Ae.deleteMachine(e.token,h,{permanent:P});const v=Number(ln.current)===Number(h);v&&(F(null),an(!1),Se(null)),await nt(e.token,x,v?null:be)}async function Sa(h){var M;const P=await Ae.createUnit(e.token,h);Array.isArray(P.units)&&g(P.units);const v=((M=P.unit)==null?void 0:M.id)||x;if(P.unit&&Ln!=="ALL"){const K=ci(P.unit);K!==Ln&&cn(K)}return B(v),F(null),ze(null),Se(null),G("ISO"),await nt(e.token,v,null),P}async function Lr(h,P){const v=await Ae.updateUnit(e.token,h,P);return Array.isArray(v.units)&&g(v.units),await nt(e.token,x,be),v}const[Ss,Yo]=w.useState(!1),bi=w.useMemo(()=>{const h=(Pe==null?void 0:Pe.sectors)||[];if(h.length<2)return{hasWarning:!1,reason:""};const P=ti(h);for(const v of P){const M=h.filter(ye=>Er(ye)===v),K=Sg(M,v);if(K.hasLayoutWarning)return{hasWarning:!0,reason:K.layoutWarningReason||"Planta com salas empilhadas ou desbalanceadas."}}return{hasWarning:!1,reason:""}},[Pe]);async function js(h){const P=await Ae.applyCorporateTemplate(e.token,h);return Array.isArray(P.units)&&g(P.units),Te("ALL"),ze(null),G("ISO"),await nt(e.token,Number(h),null),P}async function Qo(h,P=null){Yo(!0);try{const v=await Ae.reorganizeUnitLayout(e.token,h,{floorLevel:P});return Array.isArray(v.units)&&g(v.units),ze(null),xe==="FIRST_PERSON"&&G("ISO"),await nt(e.token,Number(h),be),v}finally{Yo(!1)}}async function ja(h,P){var ye;const v=await Ae.deleteUnit(e.token,h,P),M=Array.isArray(v.units)?v.units:[];g(M);const K=v.target_unit_id||((ye=M[0])==null?void 0:ye.id)||1;return B(K),F(null),ze(null),Se(null),G("ISO"),await nt(e.token,K,null),v}async function yn(h,P){var M;const v=await Ae.createSector(e.token,h,P);return Array.isArray(v.units)&&g(v.units),(M=v.sector)!=null&&M.id&&(ze(v.sector.id),G("SECTOR")),await nt(e.token,x,be),v}async function jo(h,P){const v=await Ae.updateSector(e.token,h,P);return Array.isArray(v.units)&&g(v.units),await nt(e.token,x,be),v}async function vi(h,P){const v=await Ae.deleteSector(e.token,h,P);return Array.isArray(v.units)&&g(v.units),Number(ae)===Number(h)&&(ze(null),G("ISO")),await nt(e.token,x,be),v}return e.checking?r.jsxs(Ll,{theme:pe,children:[r.jsx(Ol,{}),r.jsx(kd,{children:"Validando sessão Pulso RMM..."})]}):!e.token||!e.user?r.jsxs(Ll,{theme:pe,children:[r.jsx(Ol,{}),r.jsx($1,{onAuthenticated:xn,sessionNotice:i})]}):r.jsxs(Ll,{theme:pe,children:[r.jsx(Ol,{}),L==="MAP"&&r.jsx(w.Suspense,{fallback:r.jsx(kd,{children:"Carregando Gêmeo Digital 3D..."}),children:r.jsx(vv,{activeUnit:Pe,machines:Lt,networkDevices:qo,selectedMachine:qn,selectedNetworkDeviceId:cr,selectedSector:Jr,activeFloor:ce,activeFilter:Nt,nowTimestamp:H,cameraMode:xe,fpEntryNonce:O,qualityMode:yt,labelMode:Yt,sceneLayers:Wn,onUserOrbit:wo,onSelectMachine:ut,onSelectNetworkDevice:h=>Nn((h==null?void 0:h.id)||null),onOpenMachineChat:Ot,onSelectSector:ws,onEnterSector:vo,onExitToOverview:Yn})}),r.jsxs(Ev,{children:[r.jsxs(Cv,{children:[r.jsxs(vm,{children:[r.jsx(Yl,{size:26}),r.jsxs("div",{className:"brand-copy","data-compact-map":L==="MAP"?"true":"false",children:[r.jsxs("span",{className:"brand-title-row",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx(ed,{className:"brand-dot-inline",$color:he?pe.colors.status.NORMAL:pe.colors.status.WARNING,title:he?"Tempo real ativo":"Reconectando"})]}),r.jsxs("span",{className:"brand-status",children:[r.jsx(ed,{$color:he?pe.colors.status.NORMAL:pe.colors.status.WARNING}),r.jsx("span",{children:he?"Tempo real ativo":"Reconectando"})]})]})]}),r.jsx(us,{"aria-hidden":"true"}),r.jsxs($v,{"aria-label":"Módulos do Pulso RMM",children:[r.jsxs(ni,{type:"button",$active:L==="NETWORK","aria-current":L==="NETWORK"?"page":void 0,onClick:()=>Z("NETWORK"),children:[r.jsx(li,{size:13}),r.jsx("span",{children:"Rede"})]}),r.jsxs(ni,{type:"button",$active:L==="MAP","aria-current":L==="MAP"?"page":void 0,onClick:()=>Z("MAP"),children:[r.jsx(Hu,{size:13}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(ni,{type:"button",$active:L==="MESSAGES","aria-current":L==="MESSAGES"?"page":void 0,onClick:()=>Z("MESSAGES"),"data-testid":"nav-messages-tab",children:[r.jsx(ps,{size:13}),r.jsx("span",{children:"Mensagens"}),k>0&&r.jsx("span",{className:"m-badge msg","data-testid":"nav-messages-badge",children:k})]}),r.jsxs(ni,{type:"button",$active:L==="INVENTORY","aria-current":L==="INVENTORY"?"page":void 0,onClick:()=>Z("INVENTORY"),children:[r.jsx(Uu,{size:13}),r.jsx("span",{children:"Inventário"})]}),r.jsxs(ni,{type:"button",$active:L==="MONITORING","aria-current":L==="MONITORING"?"page":void 0,onClick:()=>Z("MONITORING"),"data-testid":"nav-monitoring-tab",children:[r.jsx(Ph,{size:13}),r.jsx("span",{children:"Monitoramento"}),un>0&&r.jsx("span",{className:"m-badge","data-testid":"nav-monitoring-badge",children:un})]}),r.jsxs(ni,{type:"button",$active:L==="SETTINGS","aria-current":L==="SETTINGS"?"page":void 0,onClick:()=>Z("SETTINGS"),children:[r.jsx(Mh,{size:13}),r.jsx("span",{children:"Configurações"})]})]}),L==="MAP"?r.jsxs(r.Fragment,{children:[r.jsx(us,{"aria-hidden":"true"}),r.jsxs(Av,{"aria-label":"Unidades de Saúde",children:[r.jsx(ov,{units:m,selectedUnitId:x,neighborhoodFilter:Ln,onNeighborhoodFilterChange:cn,onSelectUnit:h=>{B(h),F(null),ze(null),Ht("ALL"),Se(null),G("ISO")}}),Qr&&r.jsxs(Tv,{children:[r.jsx(sa,{type:"button",$accent:!0,$iconOnly:!0,onClick:()=>fr("CREATE_UNIT"),title:"Cadastrar nova Unidade de Saúde","aria-label":"Cadastrar nova Unidade de Saúde",children:r.jsx(Bu,{size:14})}),Pe&&r.jsx(sa,{type:"button",$iconOnly:!0,onClick:()=>fr("EDIT_UNIT"),title:"Editar ou excluir unidade selecionada","aria-label":"Editar unidade selecionada",children:r.jsx(Wl,{size:14})})]})]})]}):r.jsx("div",{style:{flex:1}}),r.jsxs(Pv,{children:[r.jsxs(sa,{type:"button",onClick:Vn,title:"Baixar instalador autenticado do Agente Windows (.exe)",children:[r.jsx(Ah,{size:14}),r.jsx("span",{className:"hide-compact",children:"Agente"})]}),((Xo=e.user)==null?void 0:Xo.role)==="ADMIN_N2"&&r.jsxs(sa,{type:"button",$accent:!0,onClick:()=>p({open:!0,busy:!1,resultMsg:""}),title:"Enviar atualização silenciosa (OTA) para todas as máquinas",children:[r.jsx(Sd,{size:14}),r.jsx("span",{className:"hide-compact",children:"Atualizar todos"})]}),r.jsx(us,{"aria-hidden":"true"}),r.jsxs(Fv,{title:e.user.email,children:[r.jsx("span",{className:"u-avatar",children:bm(e.user.name)}),r.jsxs("div",{className:"u-meta",children:[r.jsx("span",{className:"u-name",children:jd(e.user.name)}),r.jsx("span",{className:"u-role",children:ym[e.user.role]||e.user.role})]}),r.jsx(aa,{type:"button",$danger:!0,onClick:()=>zt(""),title:"Encerrar sessão","aria-label":"Encerrar sessão",children:r.jsx(Th,{size:14})})]})]}),r.jsxs(Mv,{type:"button","data-mobile-menu-btn":"true",$dotColor:un>0?"#C81E1E":"#0F766E",onClick:()=>lt(!0),"aria-label":"Abrir menu de navegação","aria-expanded":_n,children:[r.jsx(Oh,{size:19}),(un>0||k>0)&&r.jsx("span",{className:"menu-dot","aria-hidden":"true"})]})]}),L==="MAP"?r.jsxs(Dv,{children:[r.jsxs(Bv,{children:[r.jsxs(Wv,{children:[r.jsx(Kv,{children:Pr?r.jsxs(r.Fragment,{children:[r.jsx("span",{style:{fontFamily:pe.fonts.mono,fontSize:"0.72rem",fontWeight:600,color:pe.colors.textSecondary,padding:"0 8px"},children:`3D · ${xe}`}),r.jsxs(jn,{type:"button",onClick:()=>gt(!1),title:"Expandir controles de visualização","aria-expanded":"false",children:[r.jsx(Vl,{size:14}),r.jsx("span",{children:"Visualização"})]})]}):r.jsxs(r.Fragment,{children:[r.jsx(jn,{type:"button",$active:xe==="ISO",onClick:()=>{ze(null),G("ISO")},title:"Visão geral isométrica da unidade",children:"Geral"}),r.jsx(jn,{type:"button",$active:xe==="TOP",onClick:()=>G("TOP"),title:"Vista superior em planta baixa",children:"Planta"}),r.jsxs(jn,{type:"button",$active:xe==="FIRST_PERSON","data-toolbar-action":"toggle-fp",onClick:()=>{if(xe==="FIRST_PERSON")Yn();else{const h=Jr||((Pe==null?void 0:Pe.sectors)||[]).find(P=>Number(P.id)===Number(qn==null?void 0:qn.sector_id))||((Pe==null?void 0:Pe.sectors)||[])[0]||null;vo(h)}},title:xe==="FIRST_PERSON"?"Sair da 1ª pessoa e voltar à visão geral (Esc)":"Entrar na sala selecionada e navegar em 1ª pessoa",children:[r.jsx(Lh,{size:13}),r.jsx("span",{children:xe==="FIRST_PERSON"?"1ª Pessoa":"Entrar"})]}),r.jsx(jn,{type:"button",$active:xe==="FOCUS",onClick:()=>G("FOCUS"),title:"Aproximar no computador selecionado",children:"Foco"}),r.jsx(jn,{type:"button",$active:xe==="ORBIT",onClick:()=>G(h=>h==="ORBIT"?"ISO":"ORBIT"),title:"Giro orbital suave ao redor da unidade",children:"360°"}),Xr&&r.jsxs(r.Fragment,{children:[r.jsx(us,{"aria-hidden":"true"}),r.jsxs(jn,{type:"button","data-floor-btn":"ALL",$active:ce==="ALL",onClick:()=>{Te("ALL"),ze(null),(xe==="FIRST_PERSON"||xe==="SECTOR")&&G("ISO")},title:"Exibir prédio completo com todos os pavimentos",children:["Prédio (",En.length,")"]}),En.map(h=>r.jsxs(jn,{type:"button","data-floor-btn":String(h),$active:Number(ce)===h,onClick:()=>{Te(h),ze(null),(xe==="FIRST_PERSON"||xe==="SECTOR")&&G("ISO")},title:`Exibir ${h}º andar em corte aberto`,children:[h,"º Andar"]},`fl-btn-${h}`))]}),r.jsx(us,{"aria-hidden":"true"}),r.jsxs(jn,{type:"button",$active:Wn.furniture,onClick:()=>Gn("furniture"),title:"Alternar mobiliário 3D",children:[r.jsx(t1,{size:13}),r.jsx("span",{children:"Mobiliário"})]}),r.jsxs(jn,{type:"button",$active:Wn.labels,onClick:()=>Gn("labels"),title:"Alternar rótulos das estações",children:[r.jsx(n1,{size:13}),r.jsx("span",{children:"Rótulos"})]}),r.jsx(jn,{type:"button","data-map-label-mode":"HOST",$active:Yt==="HOST",onClick:()=>Ye("HOST"),title:"Exibir hostname nas etiquetas 3D (ex.: DESKTOP-LMJ6I0N)",children:r.jsx("span",{children:"PC"})}),r.jsx(jn,{type:"button","data-map-label-mode":"USER",$active:Yt==="USER",onClick:()=>Ye("USER"),title:"Exibir login do usuário conectado nas etiquetas 3D (ex.: vitor.franca)",children:r.jsx("span",{children:"Usuário"})}),r.jsxs(jn,{type:"button","data-quality-toggle":"true",$active:yt==="HIGH",onClick:()=>{At(h=>{const P=h==="HIGH"?"BALANCED":h==="BALANCED"?"FAST":"HIGH";try{window.localStorage.setItem("rmm.twinQuality",P)}catch{}return P})},title:"Alternar perfil gráfico: Realista (sombras 2K assadas) → Equilibrado (1K) → Fluido (máximo FPS para GPUs integradas)",children:[r.jsx(mg,{size:13}),r.jsx("span",{children:yt==="HIGH"?"Realista":yt==="BALANCED"?"Equilibrado":"Fluido"})]}),((wi=e.user)==null?void 0:wi.role)==="ADMIN_N2"&&Pe&&bi.hasWarning&&r.jsxs(r.Fragment,{children:[r.jsx(us,{"aria-hidden":"true"}),r.jsxs(jn,{type:"button","data-reorganize-layout":"true",disabled:Ss,onClick:()=>Qo(Pe.id),title:`${bi.reason} Clique para balancear corredores sem perder nenhum computador.`,style:{color:"#B45309",background:"rgba(180, 83, 9, 0.10)"},children:[r.jsx(xs,{size:13}),r.jsx("span",{children:Ss?"Organizando...":"Organizar corredores"})]})]}),r.jsx(us,{"aria-hidden":"true"}),r.jsx(jn,{type:"button",onClick:()=>gt(!0),title:"Recolher barra de visualização","aria-label":"Recolher barra de visualização","aria-expanded":"true",children:r.jsx(Vl,{size:14,style:{transform:"rotate(180deg)"}})})]})}),(!Pr||Nt!=="ALL")&&r.jsxs(Vv,{role:"toolbar","aria-label":"Filtros operacionais do mapa",children:[I1.filter(h=>h.id!=="IDLE"||Q.supportsIdleCount>0||Q.idle>0).map(h=>{const P={ALL:Q.total,ONLINE:Q.online,WARNING:Q.warning,CRITICAL:Q.critical,OFFLINE:Q.offline,OFFLINE_24H:Q.offline24h,IDLE:Q.idle,MESSAGES:Q.withMessages},v={ALL:{dot:pe.colors.textSecondary,tone:pe.colors.textPrimary,bg:"rgba(30, 36, 32, 0.08)"},ONLINE:{dot:kt.NORMAL.accent,tone:kt.NORMAL.text,bg:kt.NORMAL.pillBg},WARNING:{dot:kt.WARNING.accent,tone:kt.WARNING.text,bg:kt.WARNING.pillBg},CRITICAL:{dot:kt.CRITICAL.accent,tone:kt.CRITICAL.text,bg:kt.CRITICAL.pillBg},OFFLINE:{dot:kt.OFFLINE.accent,tone:kt.OFFLINE.text,bg:kt.OFFLINE.pillBg},OFFLINE_24H:{dot:kt.OFFLINE_24H.accent,tone:kt.OFFLINE_24H.text,bg:kt.OFFLINE_24H.pillBg},IDLE:{dot:"#475569",tone:"#334155",bg:"rgba(71, 85, 105, 0.12)"},MESSAGES:{dot:pa,tone:pa,bg:"rgba(15, 118, 110, 0.12)"}},M=v[h.id]||v.ALL,K=P[h.id]??0,ye=Nt===h.id;return r.jsxs(Gv,{type:"button","data-map-filter":h.id,$active:ye,$zero:K===0&&h.id!=="ALL",$dot:M.dot,$tone:M.tone,$activeBg:M.bg,"aria-pressed":ye,onClick:()=>Ht(ve=>ve===h.id&&h.id!=="ALL"?"ALL":h.id),children:[h.id==="MESSAGES"?r.jsx(ps,{size:11}):h.id==="OFFLINE_24H"?r.jsx(Vo,{size:11}):h.id==="IDLE"?r.jsx(zh,{size:11}):h.id==="CRITICAL"?r.jsx(a1,{size:11}):r.jsx("span",{className:"f-dot"}),r.jsx("span",{children:h.label}),r.jsx("span",{className:"f-cnt",children:K})]},h.id)}),Nt!=="ALL"&&r.jsxs(od,{type:"button",onClick:()=>Ht("ALL"),title:"Limpar filtro e voltar à visão geral",children:[r.jsx(Ih,{size:11}),r.jsx("span",{children:"Limpar"})]})]})]}),r.jsxs(Yv,{children:[(()=>{const P=[...Lt.map(M=>({machine:M,info:sd(M,ot)})).filter(({info:M})=>M.isInactive24h).filter(({machine:M})=>!D.some(K=>Number(K.machine_id)===Number(M.id)&&K.metric_name==="INACTIVITY_24H"&&K.status!=="RESOLVED")).map(({machine:M,info:K})=>({id:`live-inact-${M.id}`,machine_id:M.id,hostname:M.hostname,unit_name:M.unit_name||(Pe==null?void 0:Pe.name)||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"Inativo >24h",message:K.mode==="OFFLINE"?`Sem comunicação há ${ri(K.seconds)} (>24h).`:`Ligado sem interação há ${ri(K.seconds)} (>24h).`})),...D],v=P.filter(M=>M.status!=="RESOLVED").length;return go?r.jsxs(Qv,{type:"button",onClick:()=>Mr(!1),title:"Expandir painel lateral de rede, setores e alertas","aria-expanded":"false",children:[r.jsx(r1,{size:15}),r.jsx("span",{children:"Painel"}),v>0&&r.jsx("span",{className:"alert-pill",children:v})]}):r.jsxs(Xv,{"data-twin-chrome":"left-rail","aria-label":"Resumo da rede, setores e alertas",children:[r.jsxs(nd,{children:[r.jsxs(rd,{children:[r.jsx("span",{className:"sec-title",children:"Resumo da unidade"}),r.jsxs("div",{className:"sec-actions",children:[r.jsxs("span",{className:"sec-meta",title:`Total global: ${Be.total} PCs`,children:[Q.total," PCs"]}),r.jsx(aa,{type:"button",onClick:()=>Mr(!0),title:"Recolher painel lateral","aria-label":"Recolher painel lateral",children:r.jsx(Ud,{size:14})})]})]}),r.jsxs(Jv,{children:[r.jsxs(Il,{$color:pe.colors.status.NORMAL,children:[r.jsx("span",{className:"num",children:Q.online}),r.jsx("span",{className:"lbl",children:"Online"})]}),r.jsxs(Il,{$color:pe.colors.status.WARNING,children:[r.jsx("span",{className:"num",children:Q.warning}),r.jsx("span",{className:"lbl",children:"Atenção"})]}),r.jsxs(Il,{$color:pe.colors.status.CRITICAL,children:[r.jsx("span",{className:"num",children:Q.critical}),r.jsx("span",{className:"lbl",children:"Crítico"})]}),r.jsxs(Il,{$color:pe.colors.status.OFFLINE,children:[r.jsx("span",{className:"num",children:Q.offline}),r.jsx("span",{className:"lbl",children:"Offline"})]})]}),(Q.offline24h>0||Q.totalPendingMessages>0||Q.idle>0)&&r.jsxs(qv,{children:[Q.offline24h>0&&r.jsxs(td,{type:"button",$color:"#9A3412",$bg:"#FFF7ED",$border:"rgba(234, 88, 12, 0.42)",onClick:()=>Ht(M=>M==="OFFLINE_24H"?"ALL":"OFFLINE_24H"),title:"Filtrar máquinas offline há mais de 24 horas",children:[r.jsx(Vo,{size:11}),r.jsxs("span",{children:["Offline >24h: ",r.jsx("strong",{children:Q.offline24h})]})]}),Q.totalPendingMessages>0&&r.jsxs(td,{type:"button",$color:pa,$bg:"#F0FDFA",$border:"rgba(15, 118, 110, 0.38)",onClick:()=>Ht(M=>M==="MESSAGES"?"ALL":"MESSAGES"),title:"Filtrar máquinas com mensagens pendentes de usuários",children:[r.jsx(ps,{size:11}),r.jsxs("span",{children:["Mensagens: ",r.jsx("strong",{children:Q.totalPendingMessages})]})]}),Q.idle>0&&r.jsxs(td,{type:"button",$color:"#475569",$bg:"#F8FAFC",$border:"rgba(100, 116, 139, 0.32)",onClick:()=>Ht(M=>M==="IDLE"?"ALL":"IDLE"),title:"Filtrar máquinas online e ociosas",children:[r.jsx(zh,{size:11}),r.jsxs("span",{children:["Ociosos: ",r.jsx("strong",{children:Q.idle})]})]})]})]}),r.jsxs(nd,{children:[r.jsxs(rd,{children:[r.jsxs("span",{className:"sec-title",children:["Setores",r.jsxs("span",{className:"sec-meta",children:["(",((Pe==null?void 0:Pe.sectors)||[]).length,")"]})]}),r.jsxs("div",{className:"sec-actions",children:[ae&&r.jsxs(od,{type:"button",onClick:()=>{ze(null),G("ISO")},title:"Voltar para a visão geral da maquete",children:[r.jsx(Ih,{size:12}),r.jsx("span",{children:"Geral"})]}),Qr&&Pe&&r.jsxs(od,{type:"button",onClick:()=>fr("CREATE_SECTOR"),title:"Criar novo setor nesta unidade",children:[r.jsx(Bu,{size:12}),r.jsx("span",{children:"Setor"})]})]})]}),((Pe==null?void 0:Pe.sectors)||[]).length===0?r.jsxs(wm,{children:["Nenhum setor cadastrado."," ",Qr&&'Use "+ Setor" para adicionar uma sala.']}):r.jsx(Zv,{children:(Xr?En:[null]).map(M=>{const ye=[...M===null?(Pe==null?void 0:Pe.sectors)||[]:((Pe==null?void 0:Pe.sectors)||[]).filter(ve=>Er(ve)===M)].sort((ve,Qn)=>de(ve.name||"").localeCompare(de(Qn.name||""),"pt-BR",{numeric:!0,sensitivity:"base"}));return r.jsxs(Kt.Fragment,{children:[M!==null&&r.jsxs("button",{type:"button",onClick:()=>{Te(M),ze(null),G("ISO")},style:{border:"none",background:Number(ce)===M?"rgba(45, 106, 79, 0.08)":"transparent",color:Number(ce)===M?pe.colors.brandPrimary:pe.colors.textMuted,fontSize:"0.67rem",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em",padding:"4px 6px",marginTop:M>1?6:0,borderRadius:5,display:"flex",justifyContent:"space-between",width:"100%",cursor:"pointer"},children:[r.jsx("span",{children:M===1?"1º Andar (Térreo)":`${M}º Andar`}),r.jsxs("span",{children:[ye.length," salas"]})]}),ye.map(ve=>{const Qn=Lt.filter(Rt=>Number(Rt.sector_id)===Number(ve.id)),$t=ae===ve.id;return r.jsxs(ew,{$selected:$t,onClick:()=>{$t?(ze(null),G("ISO")):(Xr&&Te(Er(ve)),ze(ve.id),G("SECTOR"))},title:`Filtrar e aproximar no setor ${de(ve.name)}`,children:[r.jsxs("div",{className:"s-info",children:[r.jsx("div",{className:"s-name",children:de(ve.name)}),r.jsx("div",{className:"s-code",children:ve.code})]}),r.jsxs("div",{className:"s-right",children:[r.jsx("span",{className:"s-count",children:Qn.length}),r.jsxs("div",{className:"s-controls",children:[r.jsx(aa,{type:"button",title:`Entrar em ${de(ve.name)} (1ª pessoa)`,"aria-label":`Entrar em ${de(ve.name)} em primeira pessoa`,onClick:Rt=>{Rt.stopPropagation(),vo(ve)},children:r.jsx(Lh,{size:13})}),Qr&&r.jsxs(r.Fragment,{children:[r.jsx(aa,{type:"button",title:`Editar setor ${de(ve.name)}`,"aria-label":`Editar setor ${de(ve.name)}`,onClick:Rt=>{Rt.stopPropagation(),fr("EDIT_SECTOR",ve)},children:r.jsx(Wl,{size:13})}),r.jsx(aa,{type:"button",$danger:!0,title:`Excluir setor ${de(ve.name)}`,"aria-label":`Excluir setor ${de(ve.name)}`,onClick:Rt=>{Rt.stopPropagation(),fr("DELETE_SECTOR",ve)},children:r.jsx(Ql,{size:13})})]})]})]})]},ve.id)})]},`rail-fl-${M??"all"}`)})})]}),r.jsxs(nd,{children:[r.jsxs(rd,{children:[r.jsx("span",{className:"sec-title",children:"Alertas recentes"}),r.jsxs("span",{className:"sec-meta",children:[v," ",v===1?"ativo":"ativos"]})]}),P.length===0?r.jsx(wm,{children:"Nenhum alerta crítico ou de inatividade (>24h) no momento."}):P.slice(0,5).map(M=>r.jsxs(tw,{type:"button",$severity:M.severity,$clickable:!!M.machine_id,onClick:()=>{M.machine_id&&(F(Number(M.machine_id)),G("FOCUS"),$n())},title:M.machine_id?"Clique para focar esta estação":void 0,children:[r.jsxs("div",{className:"a-top",children:[r.jsx("span",{children:de(M.hostname||`PC #${M.machine_id}`)}),r.jsx("span",{className:"a-tag",children:M.metric_name==="INACTIVITY_24H"&&M.status!=="RESOLVED"?"Inativo >24h":M.status||M.severity})]}),r.jsx("div",{className:"a-msg",children:de(M.message)}),r.jsxs("div",{className:"a-meta",children:[de(M.unit_name||""),M.external_ticket_id?` · #${M.external_ticket_id}`:""]})]},M.id||M.incident_key))]})]})})(),!Mt&&(Re==null?void 0:Re.machine)&&r.jsxs(Uv,{type:"button","data-drawer-reopen":"true",onClick:()=>$n(),title:`Abrir inspetor de ${de(Re.machine.hostname)}`,children:[r.jsx(ga,{size:14}),r.jsx("span",{children:de(Re.machine.hostname)})]})]}),r.jsxs(nw,{children:[r.jsxs(rw,{type:"button",$collapsed:zn,onClick:()=>Go(h=>!h),"aria-expanded":!zn,"aria-controls":"rmm-bottom-dock","aria-label":zn?"Expandir lista de computadores":"Recolher lista de computadores",children:[r.jsx("span",{className:"arrow","aria-hidden":"true",children:r.jsx(Vl,{size:13})}),r.jsx("span",{children:zn?`${Lt.length} ${Lt.length===1?"estação":"estações"} na unidade`:"Ocultar estações"})]}),r.jsxs(ow,{id:"rmm-bottom-dock",$collapsed:zn,"aria-hidden":zn,children:[r.jsxs(sw,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"dock-title",children:de((Pe==null?void 0:Pe.name)||"Unidade")}),r.jsxs("div",{className:"dock-sub",children:[Ee.length," de ",Lt.length," estações"]})]}),r.jsxs("div",{className:"search-wrap",children:[r.jsx("span",{className:"search-icon",children:r.jsx(Wd,{size:13})}),r.jsx("input",{className:"dock-search",type:"text","aria-label":"Filtrar estações por hostname, usuário, IP ou setor",placeholder:"Filtrar hostname, usuário, IP...",value:dr,onChange:h=>J(h.target.value)})]})]}),Ee.length===0&&r.jsxs("div",{style:{fontSize:"0.78rem",color:pe.colors.textSecondary,display:"flex",alignItems:"center",gap:"12px"},children:[r.jsx("span",{children:"Nenhuma estação encontrada nesta unidade."}),r.jsx("button",{type:"button",onClick:Vn,style:{background:"transparent",border:"none",padding:0,cursor:"pointer",color:pe.colors.brandPrimary,textDecoration:"underline",fontWeight:600,fontSize:"inherit"},children:"Baixar Agente (.exe)"})]}),Ee.map(h=>{const P=pe.colors.status[h.health_status]||pe.colors.status.NORMAL,v=(qn==null?void 0:qn.id)===h.id,M=Math.min(100,Math.max(0,Number(h.cpu_usage_pct||0))),K=Math.min(100,Math.max(0,Number(h.ram_usage_pct||0))),ye=Math.min(100,Math.max(0,Number(h.disk_usage_pct||0))),ve=Math.max(0,Math.floor(Number(h.idle_seconds||0))),Qn=zd(h.agent_version,"2.3.0"),$t=sd(h,ot),Rt=h.last_seen_at?Math.max(0,Math.floor((ot-new Date(h.last_seen_at).getTime())/1e3)):0,Or=$t.isInactive24h?`Inativo >24h (${ri($t.seconds)})`:h.health_status==="OFFLINE"?`Desligado há ${ri(Rt)}`:Qn?`Ativo (${h.agent_version||"2.2.0"})`:ve<180?`Em uso (${ri(ve)})`:`Ocioso há ${ri(ve)}`,Es=$t.isInactive24h?pe.colors.status.CRITICAL:h.health_status==="OFFLINE"?pe.colors.status.OFFLINE:ve<180?pe.colors.status.NORMAL:pe.colors.status.WARNING,Cs=h.health_status==="NORMAL"?"Online":h.health_status==="WARNING"?"Atenção":h.health_status==="CRITICAL"?"Crítico":"Offline";return r.jsxs(iw,{type:"button",$selected:v,$inact:$t.isInactive24h,$prnOk:!!h.spooler_running,onClick:()=>{F(h.id),Cn(h),G("FOCUS"),$n()},children:[r.jsxs("div",{className:"n-top",children:[r.jsxs("span",{className:"n-sector",children:[r.jsx(ed,{$color:P}),h.sector_code]}),r.jsx("span",{children:Cs})]}),r.jsxs("div",{className:"n-host",title:h.logged_user&&h.health_status!=="OFFLINE"?`${h.hostname} · ${h.logged_user}`:h.hostname,children:[r.jsx("span",{children:Yt==="USER"&&h.health_status!=="OFFLINE"&&h.logged_user?h.logged_user:h.hostname}),r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[Number(h.pending_messages_count||0)>0&&r.jsxs("span",{title:`${h.pending_messages_count} mensagem(ns) pendente(s)`,style:{display:"inline-flex",alignItems:"center",gap:2,padding:"0 5px",borderRadius:999,background:"#F0FDFA",border:"1px solid rgba(15, 118, 110, 0.4)",color:pa,fontSize:"0.64rem",fontWeight:700},children:[r.jsx(ps,{size:10}),h.pending_messages_count]}),r.jsx("span",{className:"n-prn",title:h.spooler_running?"Spooler de impressão ativo":"Spooler de impressão parado",children:r.jsx(Wo,{size:13})})]})]}),r.jsxs("div",{className:"n-metrics",children:["CPU ",M.toFixed(0),"% · RAM ",K.toFixed(0),"% · ",h.ip_address]}),r.jsxs("div",{className:"n-activity",style:{color:Es},children:[$t.isInactive24h&&r.jsx(xs,{size:12}),r.jsx("span",{children:Or})]}),r.jsxs("div",{className:"n-bars",children:[r.jsx("div",{className:"bar-track",title:`CPU: ${M.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${M}%`,background:pe.colors.status.NORMAL}})}),r.jsx("div",{className:"bar-track",title:`RAM: ${K.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${K}%`,background:pe.colors.brandPrimaryLight}})}),r.jsx("div",{className:"bar-track",title:`Disco: ${ye.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${ye}%`,background:pe.colors.status.OFFLINE}})})]})]},h.id)})]})]})]}),(!go||Mt&&Re)&&r.jsx(Hv,{onClick:()=>{Mr(!0),an(!1)},"aria-hidden":"true"}),Mt&&Re&&r.jsx(kb,{token:e.token,diagnostics:Re,units:m,chatMessages:A,taskCatalog:X,currentUser:e.user||{name:"Operador",role:"VIEWER"},requestedTab:Qt,policySyncNonce:gn,remoteSyncNonce:kn,energySyncNonce:Hn,softwareSyncNonce:ar,healthThresholds:Ir,onManageMachinePolicies:h=>{Tr("POLICIES"),pt(h||null),Z("SETTINGS")},onOpenRemoteSettings:()=>{Tr("REMOTE"),Z("SETTINGS")},onOpenMachineAudit:((Na=e.user)==null?void 0:Na.role)==="ADMIN_N2"?h=>{h!=null&&h.id&&(vs({machineId:Number(h.id),hostname:h.hostname||"",ipAddress:h.ip_address||"",unitName:h.unit_name||"",sectorName:h.sector_name||"",nonce:Date.now()}),Z("MONITORING"))}:null,onDispatchTask:Ue,onLoadPrinters:me,onRefreshTelemetryNow:He,onUpdateMachineAgent:ct,onSendMessage:wt,onAckMessages:nn,onUpdateLocation:_t,onDeleteMachine:So,onFocusCamera:()=>G("FOCUS"),onClose:()=>an(!1)})]}):r.jsx(Rv,{$lockScroll:L==="MESSAGES",children:r.jsxs(w.Suspense,{fallback:r.jsx(Iv,{children:"Carregando módulo..."}),children:[L==="NETWORK"&&r.jsx(Nv,{units:m,allMachines:hr,networkDevices:Wt,energyByUnit:vt,nowTimestamp:ot,socketConnected:he,onOpenUnitInMap:gr,onOpenMachineChatInMap:zr,onRefreshFleet:()=>nt(e.token,x,be)}),L==="MESSAGES"&&r.jsx(_v,{token:e.token,currentUser:e.user,units:m,allMachines:C,alerts:D,nowTimestamp:ot,targetMachineRequest:E,latestMessageEvent:ue,latestAckEvent:fe,latestDeliveredEvent:je,latestTaskEvent:Fe,onOpenMachineInMap:eo,onRefreshUnits:()=>Ae.getUnits(e.token).then(h=>g(h.units||[])).catch(()=>{})}),L==="INVENTORY"&&r.jsx(Sv,{token:e.token,units:m,allMachines:C,networkDevices:Wt,networkSyncNonce:Ct,softwareSyncNonce:ar,latestDiscoveryEvent:lr,currentUser:e.user,latestAgentVersion:(oe==null?void 0:oe.latest_version)||"2.15.0-native-exe",onOpenMachineInMap:eo,onOpenUnitInMap:(h,P)=>{const v=m.find(M=>Number(M.id)===Number(h));v&&gr(v),P&&Nn(P)},onUpdateLocation:_t,onRevokeMachine:dn,onDeleteMachine:So,onRefreshFleet:()=>nt(e.token,x,be)}),L==="MONITORING"&&r.jsx(jv,{token:e.token,units:m,allMachines:C,alerts:D,networkAlerts:sn,currentUser:e.user,latestAuditEvent:U,auditTargetRequest:ur,onConsumeAuditTarget:()=>vs(null),energySyncNonce:Hn,unseenAlertsCount:un,onMarkAlertsSeen:Ko,onOpenMachineInMap:eo,onOpenEnergySettings:()=>{Je("TARIFF"),Tr("ENERGY"),Z("SETTINGS")},onOpenPowerSchedules:()=>{Je("SHUTDOWN"),Tr("ENERGY"),Z("SETTINGS")},onRefreshFleet:()=>nt(e.token,x,be)}),L==="SETTINGS"&&r.jsx(kv,{token:e.token,currentUser:e.user,units:m,allMachines:C,agentInfo:oe,onDownloadAgent:Vn,onRevokeMachine:dn,initialSection:mo,energyInitialSubTab:q,policySyncNonce:gn,remoteSyncNonce:kn,powerSyncNonce:$r,policyTargetMachine:Un,onClearPolicyTarget:()=>pt(null),healthThresholds:Ir,onHealthThresholdsUpdated:h=>{h&&Xe(h),nt(e.token,x,be)}})]})}),r.jsxs(Ov,{"aria-label":"Navegação rápida móvel","data-mobile-bottom-nav":"true",children:[r.jsxs(ia,{type:"button",$active:L==="NETWORK",onClick:()=>{lt(!1),Z("NETWORK")},children:[r.jsx(li,{size:18}),r.jsx("span",{children:"Rede"})]}),r.jsxs(ia,{type:"button",$active:L==="MAP",onClick:()=>{lt(!1),Z("MAP")},children:[r.jsx(Hu,{size:18}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(ia,{type:"button",$active:L==="MESSAGES",$badgeTone:"msg",onClick:()=>{lt(!1),Z("MESSAGES")},children:[r.jsx(ps,{size:18}),r.jsx("span",{children:"Mensagens"}),k>0&&r.jsx("span",{className:"b-badge",children:k>99?"99+":k})]}),r.jsxs(ia,{type:"button",$active:L==="INVENTORY",onClick:()=>{lt(!1),Z("INVENTORY")},children:[r.jsx(Uu,{size:18}),r.jsx("span",{children:"Inventário"})]}),r.jsxs(ia,{type:"button",$active:L==="MONITORING"||L==="SETTINGS"||_n,onClick:()=>lt(h=>!h),children:[r.jsx(Oh,{size:18}),r.jsx("span",{children:"Mais"}),un>0&&r.jsx("span",{className:"b-badge",children:un>99?"99+":un})]})]}),_n&&r.jsx(zv,{"data-mobile-nav-backdrop":"true",onClick:()=>lt(!1),children:r.jsxs(Lv,{role:"dialog","aria-modal":"true","aria-label":"Menu de navegação Pulso RMM","data-mobile-nav-sheet":"true",onClick:h=>h.stopPropagation(),children:[r.jsxs("div",{className:"m-sheet-head",children:[r.jsxs(vm,{children:[r.jsx(Yl,{size:24}),r.jsxs("div",{className:"brand-copy",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx("span",{style:{fontSize:"0.7rem",color:pe.colors.textSecondary},children:he?"Tempo real ativo":"Reconectando"})]})]}),r.jsx(sa,{type:"button",$iconOnly:!0,onClick:()=>lt(!1),"aria-label":"Fechar menu",style:{width:38,height:38},children:r.jsx(Wr,{size:18})})]}),r.jsxs("div",{className:"m-user-card",children:[r.jsx("span",{className:"m-avatar",children:bm(e.user.name)}),r.jsxs("div",{className:"m-user-meta",children:[r.jsx("span",{className:"m-user-name",children:jd(e.user.name)}),r.jsxs("span",{className:"m-user-role",children:[ym[e.user.role]||e.user.role," · ",e.user.email]})]})]}),r.jsxs("div",{className:"m-nav-list",children:[r.jsx("span",{className:"m-nav-section-label",children:"Módulos"}),r.jsx(kr,{type:"button",$active:L==="NETWORK",onClick:()=>{Z("NETWORK"),lt(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(li,{size:17}),r.jsx("span",{children:"Rede (NOC)"})]})}),r.jsx(kr,{type:"button",$active:L==="MAP",onClick:()=>{Z("MAP"),lt(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Hu,{size:17}),r.jsx("span",{children:"Mapa 3D"})]})}),r.jsxs(kr,{type:"button",$active:L==="MESSAGES",onClick:()=>{Z("MESSAGES"),lt(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(ps,{size:17}),r.jsx("span",{children:"Mensagens"})]}),k>0&&r.jsx("span",{className:"item-badge msg",children:k})]}),r.jsx(kr,{type:"button",$active:L==="INVENTORY",onClick:()=>{Z("INVENTORY"),lt(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Uu,{size:17}),r.jsx("span",{children:"Inventário"})]})}),r.jsxs(kr,{type:"button",$active:L==="MONITORING",onClick:()=>{Z("MONITORING"),lt(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(Ph,{size:17}),r.jsx("span",{children:"Monitoramento"})]}),un>0&&r.jsx("span",{className:"item-badge",children:un})]}),r.jsx(kr,{type:"button",$active:L==="SETTINGS",onClick:()=>{Z("SETTINGS"),lt(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Mh,{size:17}),r.jsx("span",{children:"Configurações"})]})}),Qr&&L==="MAP"&&r.jsxs(r.Fragment,{children:[r.jsx("span",{className:"m-nav-section-label",children:"Unidade atual"}),r.jsx(kr,{type:"button",onClick:()=>{lt(!1),fr("CREATE_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Bu,{size:17}),r.jsx("span",{children:"Nova unidade de saúde"})]})}),Pe&&r.jsx(kr,{type:"button",onClick:()=>{lt(!1),fr("EDIT_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Wl,{size:17}),r.jsx("span",{children:"Editar unidade selecionada"})]})})]})]}),r.jsxs("div",{className:"m-sheet-footer",children:[r.jsx(kr,{type:"button",onClick:()=>{lt(!1),Vn()},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Ah,{size:17}),r.jsx("span",{children:"Baixar Agente (.exe)"})]})}),((_a=e.user)==null?void 0:_a.role)==="ADMIN_N2"&&r.jsx(kr,{type:"button",onClick:()=>{lt(!1),p({open:!0,busy:!1,resultMsg:""})},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Sd,{size:17}),r.jsx("span",{children:"Atualizar agentes (OTA)"})]})}),r.jsx(kr,{type:"button",$danger:!0,onClick:()=>{lt(!1),zt("")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Th,{size:17}),r.jsx("span",{children:"Encerrar sessão"})]})})]})]})})]}),r.jsx(xv,{isOpen:On.isOpen,initialMode:On.mode,units:m,activeUnit:Pe,targetSector:On.targetSector,machines:Lt,onClose:yi,onCreateUnit:Sa,onUpdateUnit:Lr,onDeleteUnit:ja,onCreateSector:yn,onUpdateSector:jo,onDeleteSector:vi,onApplyCorporateTemplate:((Ea=e.user)==null?void 0:Ea.role)==="ADMIN_N2"?js:null,onReorganizeUnitLayout:((_s=e.user)==null?void 0:_s.role)==="ADMIN_N2"?Qo:null,defaultFloorLevel:ce!=="ALL"?Number(ce):1}),cr&&L==="MAP"&&r.jsx(Ub,{token:e.token,deviceId:cr,currentUser:e.user,syncNonce:Ct,onClose:()=>Nn(null),onDeletedDevice:()=>{Nn(null),nt(e.token,x,be)},onUpdatedDevice:()=>nt(e.token,x,be),onOpenProbeMachine:h=>{Nn(null);const P=C.find(v=>Number(v.id)===Number(h));P&&eo(P)}}),d.open&&r.jsx(aw,{onClick:()=>!d.busy&&p({open:!1,busy:!1,resultMsg:""}),children:r.jsxs(lw,{onClick:h=>h.stopPropagation(),role:"dialog","aria-modal":"true",children:[r.jsx("h3",{children:"Confirmar atualização global de agentes"}),r.jsxs("p",{children:["Esta operação enviará ordem de atualização silenciosa (com verificação obrigatória SHA-256) para todas as ",r.jsxs("strong",{children:[Be.total," estação(ões)"]})," cadastradas no painel."]}),d.resultMsg&&r.jsx("div",{className:"modal-result",children:d.resultMsg}),r.jsxs("div",{className:"modal-actions",children:[r.jsx(uw,{type:"button",disabled:d.busy,onClick:()=>p({open:!1,busy:!1,resultMsg:""}),children:d.resultMsg?"Fechar":"Cancelar"}),!d.resultMsg&&r.jsx(cw,{type:"button",disabled:d.busy,onClick:qe,children:d.busy?"Enviando...":"Confirmar atualização"})]})]})})]})}class fw extends Kt.Component{constructor(i){super(i);nh(this,"handleReload",()=>{window.location.reload()});this.state={hasError:!1,isChunkError:!1,errorMessage:""}}static getDerivedStateFromError(i){return{hasError:!0,isChunkError:md(i),errorMessage:String((i==null?void 0:i.message)||i||"")}}componentDidCatch(i){md(i)&&Ld()}render(){if(!this.state.hasError)return this.props.children;const{isChunkError:i,errorMessage:l}=this.state;return r.jsx("div",{style:{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#F6F7F5",padding:"24px",fontFamily:"'IBM Plex Sans', system-ui, -apple-system, sans-serif",color:"#1E2420"},children:r.jsxs("div",{style:{width:"100%",maxWidth:"460px",background:"#FFFFFF",border:"1px solid rgba(30, 36, 32, 0.12)",borderRadius:"14px",padding:"28px",boxShadow:"0 12px 32px rgba(17, 24, 20, 0.08)"},children:[r.jsx("div",{style:{display:"inline-flex",alignItems:"center",gap:"8px",padding:"4px 10px",borderRadius:"999px",background:"rgba(45, 106, 79, 0.1)",color:"#2D6A4F",fontSize:"0.75rem",fontWeight:600,marginBottom:"14px"},children:"Pulso RMM · Atualização do Painel"}),r.jsx("h1",{style:{margin:"0 0 10px",fontSize:"1.2rem",fontWeight:700,color:"#1E2420"},children:i?"Nova versão do painel disponível":"Não foi possível renderizar esta tela"}),r.jsx("p",{style:{margin:"0 0 18px",fontSize:"0.9rem",lineHeight:1.55,color:"#526056"},children:i?"O servidor recebeu uma atualização enquanto esta aba estava aberta. Recarregue o painel para baixar os arquivos mais recentes.":"Ocorreu uma falha inesperada ao carregar este módulo. Clique abaixo para recarregar o painel com segurança."}),!i&&l&&r.jsx("div",{style:{marginBottom:"18px",padding:"10px 12px",borderRadius:"8px",background:"#F6F7F5",border:"1px solid rgba(30, 36, 32, 0.09)",fontFamily:"'IBM Plex Mono', monospace",fontSize:"0.76rem",color:"#526056",wordBreak:"break-word"},children:l}),r.jsx("button",{type:"button",onClick:this.handleReload,style:{width:"100%",padding:"11px 16px",border:"none",borderRadius:"8px",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.9rem",fontWeight:600,cursor:"pointer"},children:"Recarregar painel"})]})})}}sy();Wx.createRoot(document.getElementById("root")).render(r.jsx(Kt.StrictMode,{children:r.jsx(fw,{children:r.jsx(dw,{})})}));export{gw as $,Ae as A,Wd as B,rm as C,bg as D,Xl as E,bv as F,hg as G,Mh as H,zh as I,Bu as J,om as K,Nb as L,pa as M,Zl as N,Ub as O,Wr as P,rr as Q,Kt as R,kw as S,ci as T,ii as U,ms as V,yv as W,zd as X,P1 as Y,Bh as Z,Ah as _,xg as a,t1 as a0,Vl as a1,wd as a2,i1 as a3,si as a4,Wl as a5,Jl as a6,Ql as a7,$l as a8,li as a9,mg as aA,ga as aa,Wo as ab,Vd as ac,Uu as ad,yw as ae,pg as af,Qi as ag,Zy as ah,xw as ai,s1 as aj,mw as ak,fg as al,Ud as am,z1 as an,Yl as ao,kt as ap,bw as aq,vw as ar,ww as as,Sw as at,pe as au,Hu as av,jw as aw,c1 as ax,e1 as ay,Vu as az,Er as b,_w as c,yg as d,ps as e,de as f,vg as g,_ as h,Nw as i,r as j,a1 as k,xs as l,Vo as m,Bo as n,l1 as o,ti as p,Sg as q,w as r,Cw as s,Lh as t,Ih as u,Ew as v,M1 as w,Wx as x,_d as y,Mx as z};
