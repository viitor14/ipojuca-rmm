const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DigitalTwin3D-BShUcxI2.js","assets/assetLoader-DRO8Q1gF.js","assets/ModelShowcase-BzXMK7ij.js","assets/MonitoringAuditView-dsSlqtxz.js","assets/RemoteRecordingPlayerModal-C2JDKEEL.js","assets/SettingsView-dLiEnMq0.js"])))=>i.map(i=>d[i]);
(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))l(d);new MutationObserver(d=>{for(const p of d)if(p.type==="childList")for(const h of p.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&l(h)}).observe(document,{childList:!0,subtree:!0});function i(d){const p={};return d.integrity&&(p.integrity=d.integrity),d.referrerPolicy&&(p.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?p.credentials="include":d.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function l(d){if(d.ep)return;d.ep=!0;const p=i(d);fetch(d.href,p)}})();function Cx(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var ju={exports:{}},Vi={},ku={exports:{}},qe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xf;function $x(){if(Xf)return qe;Xf=1;var e=Symbol.for("react.element"),s=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),p=Symbol.for("react.provider"),h=Symbol.for("react.context"),g=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),B=Symbol.for("react.memo"),C=Symbol.for("react.lazy"),I=Symbol.iterator;function L(S){return S===null||typeof S!="object"?null:(S=I&&S[I]||S["@@iterator"],typeof S=="function"?S:null)}var X={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},re=Object.assign,se={};function U(S,D,ke){this.props=S,this.context=D,this.refs=se,this.updater=ke||X}U.prototype.isReactComponent={},U.prototype.setState=function(S,D){if(typeof S!="object"&&typeof S!="function"&&S!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,S,D,"setState")},U.prototype.forceUpdate=function(S){this.updater.enqueueForceUpdate(this,S,"forceUpdate")};function V(){}V.prototype=U.prototype;function E(S,D,ke){this.props=S,this.context=D,this.refs=se,this.updater=ke||X}var R=E.prototype=new V;R.constructor=E,re(R,U.prototype),R.isPureReactComponent=!0;var ue=Array.isArray,Y=Object.prototype.hasOwnProperty,de={current:null},oe={key:!0,ref:!0,__self:!0,__source:!0};function je(S,D,ke){var pe,Me={},xe=null,G=null;if(D!=null)for(pe in D.ref!==void 0&&(G=D.ref),D.key!==void 0&&(xe=""+D.key),D)Y.call(D,pe)&&!oe.hasOwnProperty(pe)&&(Me[pe]=D[pe]);var le=arguments.length-2;if(le===1)Me.children=ke;else if(1<le){for(var Pe=Array(le),O=0;O<le;O++)Pe[O]=arguments[O+2];Me.children=Pe}if(S&&S.defaultProps)for(pe in le=S.defaultProps,le)Me[pe]===void 0&&(Me[pe]=le[pe]);return{$$typeof:e,type:S,key:xe,ref:G,props:Me,_owner:de.current}}function y(S,D){return{$$typeof:e,type:S.type,key:D,ref:S.ref,props:S.props,_owner:S._owner}}function Fe(S){return typeof S=="object"&&S!==null&&S.$$typeof===e}function ge(S){var D={"=":"=0",":":"=2"};return"$"+S.replace(/[=:]/g,function(ke){return D[ke]})}var ye=/\/+/g;function F(S,D){return typeof S=="object"&&S!==null&&S.key!=null?ge(""+S.key):D.toString(36)}function ie(S,D,ke,pe,Me){var xe=typeof S;(xe==="undefined"||xe==="boolean")&&(S=null);var G=!1;if(S===null)G=!0;else switch(xe){case"string":case"number":G=!0;break;case"object":switch(S.$$typeof){case e:case s:G=!0}}if(G)return G=S,Me=Me(G),S=pe===""?"."+F(G,0):pe,ue(Me)?(ke="",S!=null&&(ke=S.replace(ye,"$&/")+"/"),ie(Me,D,ke,"",function(O){return O})):Me!=null&&(Fe(Me)&&(Me=y(Me,ke+(!Me.key||G&&G.key===Me.key?"":(""+Me.key).replace(ye,"$&/")+"/")+S)),D.push(Me)),1;if(G=0,pe=pe===""?".":pe+":",ue(S))for(var le=0;le<S.length;le++){xe=S[le];var Pe=pe+F(xe,le);G+=ie(xe,D,ke,Pe,Me)}else if(Pe=L(S),typeof Pe=="function")for(S=Pe.call(S),le=0;!(xe=S.next()).done;)xe=xe.value,Pe=pe+F(xe,le++),G+=ie(xe,D,ke,Pe,Me);else if(xe==="object")throw D=String(S),Error("Objects are not valid as a React child (found: "+(D==="[object Object]"?"object with keys {"+Object.keys(S).join(", ")+"}":D)+"). If you meant to render a collection of children, use an array instead.");return G}function ze(S,D,ke){if(S==null)return S;var pe=[],Me=0;return ie(S,pe,"","",function(xe){return D.call(ke,xe,Me++)}),pe}function Re(S){if(S._status===-1){var D=S._result;D=D(),D.then(function(ke){(S._status===0||S._status===-1)&&(S._status=1,S._result=ke)},function(ke){(S._status===0||S._status===-1)&&(S._status=2,S._result=ke)}),S._status===-1&&(S._status=0,S._result=D)}if(S._status===1)return S._result.default;throw S._result}var Se={current:null},A={transition:null},W={ReactCurrentDispatcher:Se,ReactCurrentBatchConfig:A,ReactCurrentOwner:de};function Q(){throw Error("act(...) is not supported in production builds of React.")}return qe.Children={map:ze,forEach:function(S,D,ke){ze(S,function(){D.apply(this,arguments)},ke)},count:function(S){var D=0;return ze(S,function(){D++}),D},toArray:function(S){return ze(S,function(D){return D})||[]},only:function(S){if(!Fe(S))throw Error("React.Children.only expected to receive a single React element child.");return S}},qe.Component=U,qe.Fragment=i,qe.Profiler=d,qe.PureComponent=E,qe.StrictMode=l,qe.Suspense=x,qe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=W,qe.act=Q,qe.cloneElement=function(S,D,ke){if(S==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+S+".");var pe=re({},S.props),Me=S.key,xe=S.ref,G=S._owner;if(D!=null){if(D.ref!==void 0&&(xe=D.ref,G=de.current),D.key!==void 0&&(Me=""+D.key),S.type&&S.type.defaultProps)var le=S.type.defaultProps;for(Pe in D)Y.call(D,Pe)&&!oe.hasOwnProperty(Pe)&&(pe[Pe]=D[Pe]===void 0&&le!==void 0?le[Pe]:D[Pe])}var Pe=arguments.length-2;if(Pe===1)pe.children=ke;else if(1<Pe){le=Array(Pe);for(var O=0;O<Pe;O++)le[O]=arguments[O+2];pe.children=le}return{$$typeof:e,type:S.type,key:Me,ref:xe,props:pe,_owner:G}},qe.createContext=function(S){return S={$$typeof:h,_currentValue:S,_currentValue2:S,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},S.Provider={$$typeof:p,_context:S},S.Consumer=S},qe.createElement=je,qe.createFactory=function(S){var D=je.bind(null,S);return D.type=S,D},qe.createRef=function(){return{current:null}},qe.forwardRef=function(S){return{$$typeof:g,render:S}},qe.isValidElement=Fe,qe.lazy=function(S){return{$$typeof:C,_payload:{_status:-1,_result:S},_init:Re}},qe.memo=function(S,D){return{$$typeof:B,type:S,compare:D===void 0?null:D}},qe.startTransition=function(S){var D=A.transition;A.transition={};try{S()}finally{A.transition=D}},qe.unstable_act=Q,qe.useCallback=function(S,D){return Se.current.useCallback(S,D)},qe.useContext=function(S){return Se.current.useContext(S)},qe.useDebugValue=function(){},qe.useDeferredValue=function(S){return Se.current.useDeferredValue(S)},qe.useEffect=function(S,D){return Se.current.useEffect(S,D)},qe.useId=function(){return Se.current.useId()},qe.useImperativeHandle=function(S,D,ke){return Se.current.useImperativeHandle(S,D,ke)},qe.useInsertionEffect=function(S,D){return Se.current.useInsertionEffect(S,D)},qe.useLayoutEffect=function(S,D){return Se.current.useLayoutEffect(S,D)},qe.useMemo=function(S,D){return Se.current.useMemo(S,D)},qe.useReducer=function(S,D,ke){return Se.current.useReducer(S,D,ke)},qe.useRef=function(S){return Se.current.useRef(S)},qe.useState=function(S){return Se.current.useState(S)},qe.useSyncExternalStore=function(S,D,ke){return Se.current.useSyncExternalStore(S,D,ke)},qe.useTransition=function(){return Se.current.useTransition()},qe.version="18.3.1",qe}var Jf;function wd(){return Jf||(Jf=1,ku.exports=$x()),ku.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zf;function Rx(){if(Zf)return Vi;Zf=1;var e=wd(),s=Symbol.for("react.element"),i=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,d=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,p={key:!0,ref:!0,__self:!0,__source:!0};function h(g,x,B){var C,I={},L=null,X=null;B!==void 0&&(L=""+B),x.key!==void 0&&(L=""+x.key),x.ref!==void 0&&(X=x.ref);for(C in x)l.call(x,C)&&!p.hasOwnProperty(C)&&(I[C]=x[C]);if(g&&g.defaultProps)for(C in x=g.defaultProps,x)I[C]===void 0&&(I[C]=x[C]);return{$$typeof:s,type:g,key:L,ref:X,props:I,_owner:d.current}}return Vi.Fragment=i,Vi.jsx=h,Vi.jsxs=h,Vi}var eh;function Ix(){return eh||(eh=1,ju.exports=Rx()),ju.exports}var r=Ix(),w=wd();const en=Cx(w);var gl={},Nu={exports:{}},Pn={},_u={exports:{}},Eu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var th;function Ax(){return th||(th=1,(function(e){function s(A,W){var Q=A.length;A.push(W);e:for(;0<Q;){var S=Q-1>>>1,D=A[S];if(0<d(D,W))A[S]=W,A[Q]=D,Q=S;else break e}}function i(A){return A.length===0?null:A[0]}function l(A){if(A.length===0)return null;var W=A[0],Q=A.pop();if(Q!==W){A[0]=Q;e:for(var S=0,D=A.length,ke=D>>>1;S<ke;){var pe=2*(S+1)-1,Me=A[pe],xe=pe+1,G=A[xe];if(0>d(Me,Q))xe<D&&0>d(G,Me)?(A[S]=G,A[xe]=Q,S=xe):(A[S]=Me,A[pe]=Q,S=pe);else if(xe<D&&0>d(G,Q))A[S]=G,A[xe]=Q,S=xe;else break e}}return W}function d(A,W){var Q=A.sortIndex-W.sortIndex;return Q!==0?Q:A.id-W.id}if(typeof performance=="object"&&typeof performance.now=="function"){var p=performance;e.unstable_now=function(){return p.now()}}else{var h=Date,g=h.now();e.unstable_now=function(){return h.now()-g}}var x=[],B=[],C=1,I=null,L=3,X=!1,re=!1,se=!1,U=typeof setTimeout=="function"?setTimeout:null,V=typeof clearTimeout=="function"?clearTimeout:null,E=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function R(A){for(var W=i(B);W!==null;){if(W.callback===null)l(B);else if(W.startTime<=A)l(B),W.sortIndex=W.expirationTime,s(x,W);else break;W=i(B)}}function ue(A){if(se=!1,R(A),!re)if(i(x)!==null)re=!0,Re(Y);else{var W=i(B);W!==null&&Se(ue,W.startTime-A)}}function Y(A,W){re=!1,se&&(se=!1,V(je),je=-1),X=!0;var Q=L;try{for(R(W),I=i(x);I!==null&&(!(I.expirationTime>W)||A&&!ge());){var S=I.callback;if(typeof S=="function"){I.callback=null,L=I.priorityLevel;var D=S(I.expirationTime<=W);W=e.unstable_now(),typeof D=="function"?I.callback=D:I===i(x)&&l(x),R(W)}else l(x);I=i(x)}if(I!==null)var ke=!0;else{var pe=i(B);pe!==null&&Se(ue,pe.startTime-W),ke=!1}return ke}finally{I=null,L=Q,X=!1}}var de=!1,oe=null,je=-1,y=5,Fe=-1;function ge(){return!(e.unstable_now()-Fe<y)}function ye(){if(oe!==null){var A=e.unstable_now();Fe=A;var W=!0;try{W=oe(!0,A)}finally{W?F():(de=!1,oe=null)}}else de=!1}var F;if(typeof E=="function")F=function(){E(ye)};else if(typeof MessageChannel<"u"){var ie=new MessageChannel,ze=ie.port2;ie.port1.onmessage=ye,F=function(){ze.postMessage(null)}}else F=function(){U(ye,0)};function Re(A){oe=A,de||(de=!0,F())}function Se(A,W){je=U(function(){A(e.unstable_now())},W)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(A){A.callback=null},e.unstable_continueExecution=function(){re||X||(re=!0,Re(Y))},e.unstable_forceFrameRate=function(A){0>A||125<A?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):y=0<A?Math.floor(1e3/A):5},e.unstable_getCurrentPriorityLevel=function(){return L},e.unstable_getFirstCallbackNode=function(){return i(x)},e.unstable_next=function(A){switch(L){case 1:case 2:case 3:var W=3;break;default:W=L}var Q=L;L=W;try{return A()}finally{L=Q}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(A,W){switch(A){case 1:case 2:case 3:case 4:case 5:break;default:A=3}var Q=L;L=A;try{return W()}finally{L=Q}},e.unstable_scheduleCallback=function(A,W,Q){var S=e.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?S+Q:S):Q=S,A){case 1:var D=-1;break;case 2:D=250;break;case 5:D=1073741823;break;case 4:D=1e4;break;default:D=5e3}return D=Q+D,A={id:C++,callback:W,priorityLevel:A,startTime:Q,expirationTime:D,sortIndex:-1},Q>S?(A.sortIndex=Q,s(B,A),i(x)===null&&A===i(B)&&(se?(V(je),je=-1):se=!0,Se(ue,Q-S))):(A.sortIndex=D,s(x,A),re||X||(re=!0,Re(Y))),A},e.unstable_shouldYield=ge,e.unstable_wrapCallback=function(A){var W=L;return function(){var Q=L;L=W;try{return A.apply(this,arguments)}finally{L=Q}}}})(Eu)),Eu}var nh;function Tx(){return nh||(nh=1,_u.exports=Ax()),_u.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rh;function Px(){if(rh)return Pn;rh=1;var e=wd(),s=Tx();function i(t){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+t,o=1;o<arguments.length;o++)n+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var l=new Set,d={};function p(t,n){h(t,n),h(t+"Capture",n)}function h(t,n){for(d[t]=n,t=0;t<n.length;t++)l.add(n[t])}var g=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),x=Object.prototype.hasOwnProperty,B=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,C={},I={};function L(t){return x.call(I,t)?!0:x.call(C,t)?!1:B.test(t)?I[t]=!0:(C[t]=!0,!1)}function X(t,n,o,a){if(o!==null&&o.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return a?!1:o!==null?!o.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function re(t,n,o,a){if(n===null||typeof n>"u"||X(t,n,o,a))return!0;if(a)return!1;if(o!==null)switch(o.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function se(t,n,o,a,c,u,f){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=a,this.attributeNamespace=c,this.mustUseProperty=o,this.propertyName=t,this.type=n,this.sanitizeURL=u,this.removeEmptyString=f}var U={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){U[t]=new se(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var n=t[0];U[n]=new se(n,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){U[t]=new se(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){U[t]=new se(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){U[t]=new se(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){U[t]=new se(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){U[t]=new se(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){U[t]=new se(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){U[t]=new se(t,5,!1,t.toLowerCase(),null,!1,!1)});var V=/[\-:]([a-z])/g;function E(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var n=t.replace(V,E);U[n]=new se(n,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var n=t.replace(V,E);U[n]=new se(n,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var n=t.replace(V,E);U[n]=new se(n,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){U[t]=new se(t,1,!1,t.toLowerCase(),null,!1,!1)}),U.xlinkHref=new se("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){U[t]=new se(t,1,!1,t.toLowerCase(),null,!0,!0)});function R(t,n,o,a){var c=U.hasOwnProperty(n)?U[n]:null;(c!==null?c.type!==0:a||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(re(n,o,c,a)&&(o=null),a||c===null?L(n)&&(o===null?t.removeAttribute(n):t.setAttribute(n,""+o)):c.mustUseProperty?t[c.propertyName]=o===null?c.type===3?!1:"":o:(n=c.attributeName,a=c.attributeNamespace,o===null?t.removeAttribute(n):(c=c.type,o=c===3||c===4&&o===!0?"":""+o,a?t.setAttributeNS(a,n,o):t.setAttribute(n,o))))}var ue=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Y=Symbol.for("react.element"),de=Symbol.for("react.portal"),oe=Symbol.for("react.fragment"),je=Symbol.for("react.strict_mode"),y=Symbol.for("react.profiler"),Fe=Symbol.for("react.provider"),ge=Symbol.for("react.context"),ye=Symbol.for("react.forward_ref"),F=Symbol.for("react.suspense"),ie=Symbol.for("react.suspense_list"),ze=Symbol.for("react.memo"),Re=Symbol.for("react.lazy"),Se=Symbol.for("react.offscreen"),A=Symbol.iterator;function W(t){return t===null||typeof t!="object"?null:(t=A&&t[A]||t["@@iterator"],typeof t=="function"?t:null)}var Q=Object.assign,S;function D(t){if(S===void 0)try{throw Error()}catch(o){var n=o.stack.trim().match(/\n( *(at )?)/);S=n&&n[1]||""}return`
`+S+t}var ke=!1;function pe(t,n){if(!t||ke)return"";ke=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(M){var a=M}Reflect.construct(t,[],n)}else{try{n.call()}catch(M){a=M}t.call(n.prototype)}else{try{throw Error()}catch(M){a=M}t()}}catch(M){if(M&&a&&typeof M.stack=="string"){for(var c=M.stack.split(`
`),u=a.stack.split(`
`),f=c.length-1,b=u.length-1;1<=f&&0<=b&&c[f]!==u[b];)b--;for(;1<=f&&0<=b;f--,b--)if(c[f]!==u[b]){if(f!==1||b!==1)do if(f--,b--,0>b||c[f]!==u[b]){var j=`
`+c[f].replace(" at new "," at ");return t.displayName&&j.includes("<anonymous>")&&(j=j.replace("<anonymous>",t.displayName)),j}while(1<=f&&0<=b);break}}}finally{ke=!1,Error.prepareStackTrace=o}return(t=t?t.displayName||t.name:"")?D(t):""}function Me(t){switch(t.tag){case 5:return D(t.type);case 16:return D("Lazy");case 13:return D("Suspense");case 19:return D("SuspenseList");case 0:case 2:case 15:return t=pe(t.type,!1),t;case 11:return t=pe(t.type.render,!1),t;case 1:return t=pe(t.type,!0),t;default:return""}}function xe(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case oe:return"Fragment";case de:return"Portal";case y:return"Profiler";case je:return"StrictMode";case F:return"Suspense";case ie:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case ge:return(t.displayName||"Context")+".Consumer";case Fe:return(t._context.displayName||"Context")+".Provider";case ye:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ze:return n=t.displayName||null,n!==null?n:xe(t.type)||"Memo";case Re:n=t._payload,t=t._init;try{return xe(t(n))}catch{}}return null}function G(t){var n=t.type;switch(t.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=n.render,t=t.displayName||t.name||"",n.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return xe(n);case 8:return n===je?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function le(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Pe(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function O(t){var n=Pe(t)?"checked":"value",o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n),a=""+t[n];if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var c=o.get,u=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(f){a=""+f,u.call(this,f)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(f){a=""+f},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Ke(t){t._valueTracker||(t._valueTracker=O(t))}function Xe(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var o=n.getValue(),a="";return t&&(a=Pe(t)?t.checked?"true":"false":t.value),t=a,t!==o?(n.setValue(t),!0):!1}function St(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function zt(t,n){var o=n.checked;return Q({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??t._wrapperState.initialChecked})}function It(t,n){var o=n.defaultValue==null?"":n.defaultValue,a=n.checked!=null?n.checked:n.defaultChecked;o=le(n.value!=null?n.value:o),t._wrapperState={initialChecked:a,initialValue:o,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function Je(t,n){n=n.checked,n!=null&&R(t,"checked",n,!1)}function Ze(t,n){Je(t,n);var o=le(n.value),a=n.type;if(o!=null)a==="number"?(o===0&&t.value===""||t.value!=o)&&(t.value=""+o):t.value!==""+o&&(t.value=""+o);else if(a==="submit"||a==="reset"){t.removeAttribute("value");return}n.hasOwnProperty("value")?_n(t,n.type,o):n.hasOwnProperty("defaultValue")&&_n(t,n.type,le(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(t.defaultChecked=!!n.defaultChecked)}function an(t,n,o){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var a=n.type;if(!(a!=="submit"&&a!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+t._wrapperState.initialValue,o||n===t.value||(t.value=n),t.defaultValue=n}o=t.name,o!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,o!==""&&(t.name=o)}function _n(t,n,o){(n!=="number"||St(t.ownerDocument)!==t)&&(o==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+o&&(t.defaultValue=""+o))}var Ut=Array.isArray;function Lt(t,n,o,a){if(t=t.options,n){n={};for(var c=0;c<o.length;c++)n["$"+o[c]]=!0;for(o=0;o<t.length;o++)c=n.hasOwnProperty("$"+t[o].value),t[o].selected!==c&&(t[o].selected=c),c&&a&&(t[o].defaultSelected=!0)}else{for(o=""+le(o),n=null,c=0;c<t.length;c++){if(t[c].value===o){t[c].selected=!0,a&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function ln(t,n){if(n.dangerouslySetInnerHTML!=null)throw Error(i(91));return Q({},n,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function rt(t,n){var o=n.value;if(o==null){if(o=n.children,n=n.defaultValue,o!=null){if(n!=null)throw Error(i(92));if(Ut(o)){if(1<o.length)throw Error(i(93));o=o[0]}n=o}n==null&&(n=""),o=n}t._wrapperState={initialValue:le(o)}}function xn(t,n){var o=le(n.value),a=le(n.defaultValue);o!=null&&(o=""+o,o!==t.value&&(t.value=o),n.defaultValue==null&&t.defaultValue!==o&&(t.defaultValue=o)),a!=null&&(t.defaultValue=""+a)}function Ye(t){var n=t.textContent;n===t._wrapperState.initialValue&&n!==""&&n!==null&&(t.value=n)}function tn(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Wt(t,n){return t==null||t==="http://www.w3.org/1999/xhtml"?tn(n):t==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var nn,Qt=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,o,a,c){MSApp.execUnsafeLocalFunction(function(){return t(n,o,a,c)})}:t})(function(t,n){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=n;else{for(nn=nn||document.createElement("div"),nn.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=nn.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;n.firstChild;)t.appendChild(n.firstChild)}});function Ot(t,n){if(n){var o=t.firstChild;if(o&&o===t.lastChild&&o.nodeType===3){o.nodeValue=n;return}}t.textContent=n}var Ft={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ar=["Webkit","ms","Moz","O"];Object.keys(Ft).forEach(function(t){ar.forEach(function(n){n=n+t.charAt(0).toUpperCase()+t.substring(1),Ft[n]=Ft[t]})});function Wn(t,n,o){return n==null||typeof n=="boolean"||n===""?"":o||typeof n!="number"||n===0||Ft.hasOwnProperty(t)&&Ft[t]?(""+n).trim():n+"px"}function kr(t,n){t=t.style;for(var o in n)if(n.hasOwnProperty(o)){var a=o.indexOf("--")===0,c=Wn(o,n[o],a);o==="float"&&(o="cssFloat"),a?t.setProperty(o,c):t[o]=c}}var At=Q({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Vn(t,n){if(n){if(At[t]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(i(137,t));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(i(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(i(61))}if(n.style!=null&&typeof n.style!="object")throw Error(i(62))}}function Nr(t,n){if(t.indexOf("-")===-1)return typeof n.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var _r=null;function tt(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var q=null,et=null,jt=null;function lr(t){if(t=Ri(t)){if(typeof q!="function")throw Error(i(280));var n=t.stateNode;n&&(n=Ia(n),q(t.stateNode,t.type,n))}}function yn(t){et?jt?jt.push(t):jt=[t]:et=t}function Dr(){if(et){var t=et,n=jt;if(jt=et=null,lr(t),n)for(t=0;t<n.length;t++)lr(n[t])}}function Gn(t,n){return t(n)}function Er(){}var Br=!1;function Hs(t,n,o){if(Br)return t(n,o);Br=!0;try{return Gn(t,n,o)}finally{Br=!1,(et!==null||jt!==null)&&(Er(),Dr())}}function Mn(t,n){var o=t.stateNode;if(o===null)return null;var a=Ia(o);if(a===null)return null;o=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break e;default:t=!1}if(t)return null;if(o&&typeof o!="function")throw Error(i(231,n,typeof o));return o}var dt=!1;if(g)try{var it={};Object.defineProperty(it,"passive",{get:function(){dt=!0}}),window.addEventListener("test",it,it),window.removeEventListener("test",it,it)}catch{dt=!1}function Us(t,n,o,a,c,u,f,b,j){var M=Array.prototype.slice.call(arguments,3);try{n.apply(o,M)}catch(ee){this.onError(ee)}}var En=!1,qn=null,Vt=!1,bn=null,Ws={onError:function(t){En=!0,qn=t}};function at(t,n,o,a,c,u,f,b,j){En=!1,qn=null,Us.apply(Ws,arguments)}function us(t,n,o,a,c,u,f,b,j){if(at.apply(this,arguments),En){if(En){var M=qn;En=!1,qn=null}else throw Error(i(198));Vt||(Vt=!0,bn=M)}}function Z(t){var n=t,o=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(o=n.return),t=n.return;while(t)}return n.tag===3?o:null}function Hr(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function ds(t){if(Z(t)!==t)throw Error(i(188))}function cr(t){var n=t.alternate;if(!n){if(n=Z(t),n===null)throw Error(i(188));return n!==t?null:t}for(var o=t,a=n;;){var c=o.return;if(c===null)break;var u=c.alternate;if(u===null){if(a=c.return,a!==null){o=a;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===o)return ds(c),t;if(u===a)return ds(c),n;u=u.sibling}throw Error(i(188))}if(o.return!==a.return)o=c,a=u;else{for(var f=!1,b=c.child;b;){if(b===o){f=!0,o=c,a=u;break}if(b===a){f=!0,a=c,o=u;break}b=b.sibling}if(!f){for(b=u.child;b;){if(b===o){f=!0,o=u,a=c;break}if(b===a){f=!0,a=u,o=c;break}b=b.sibling}if(!f)throw Error(i(189))}}if(o.alternate!==a)throw Error(i(190))}if(o.tag!==3)throw Error(i(188));return o.stateNode.current===o?t:n}function ps(t){return t=cr(t),t!==null?Tt(t):null}function Tt(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var n=Tt(t);if(n!==null)return n;t=t.sibling}return null}var zn=s.unstable_scheduleCallback,cn=s.unstable_cancelCallback,Ur=s.unstable_shouldYield,Ln=s.unstable_requestPaint,ht=s.unstable_now,Vs=s.unstable_getCurrentPriorityLevel,Wr=s.unstable_ImmediatePriority,Kn=s.unstable_UserBlockingPriority,ur=s.unstable_NormalPriority,Cr=s.unstable_LowPriority,Yn=s.unstable_IdlePriority,fs=null,Gt=null;function vn(t){if(Gt&&typeof Gt.onCommitFiberRoot=="function")try{Gt.onCommitFiberRoot(fs,t,void 0,(t.current.flags&128)===128)}catch{}}var wn=Math.clz32?Math.clz32:Gs,wo=Math.log,ct=Math.LN2;function Gs(t){return t>>>=0,t===0?32:31-(wo(t)/ct|0)|0}var kt=64,hs=4194304;function Ie(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Cn(t,n){var o=t.pendingLanes;if(o===0)return 0;var a=0,c=t.suspendedLanes,u=t.pingedLanes,f=o&268435455;if(f!==0){var b=f&~c;b!==0?a=Ie(b):(u&=f,u!==0&&(a=Ie(u)))}else f=o&~c,f!==0?a=Ie(f):u!==0&&(a=Ie(u));if(a===0)return 0;if(n!==0&&n!==a&&(n&c)===0&&(c=a&-a,u=n&-n,c>=u||c===16&&(u&4194240)!==0))return n;if((a&4)!==0&&(a|=o&16),n=t.entangledLanes,n!==0)for(t=t.entanglements,n&=a;0<n;)o=31-wn(n),c=1<<o,a|=t[o],n&=~c;return a}function Vr(t,n){switch(t){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Gr(t,n){for(var o=t.suspendedLanes,a=t.pingedLanes,c=t.expirationTimes,u=t.pendingLanes;0<u;){var f=31-wn(u),b=1<<f,j=c[f];j===-1?((b&o)===0||(b&a)!==0)&&(c[f]=Vr(b,n)):j<=n&&(t.expiredLanes|=b),u&=~b}}function Qn(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function On(){var t=kt;return kt<<=1,(kt&4194240)===0&&(kt=64),t}function qr(t){for(var n=[],o=0;31>o;o++)n.push(t);return n}function Fn(t,n,o){t.pendingLanes|=n,n!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,n=31-wn(n),t[n]=o}function qs(t,n){var o=t.pendingLanes&~n;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=n,t.mutableReadLanes&=n,t.entangledLanes&=n,n=t.entanglements;var a=t.eventTimes;for(t=t.expirationTimes;0<o;){var c=31-wn(o),u=1<<c;n[c]=0,a[c]=-1,t[c]=-1,o&=~u}}function $r(t,n){var o=t.entangledLanes|=n;for(t=t.entanglements;o;){var a=31-wn(o),c=1<<a;c&n|t[a]&n&&(t[a]|=n),o&=~c}}var Ve=0;function ms(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var un,gs,rn,dr,lt,k=!1,H=[],ce=null,Ce=null,Be=null,Ue=new Map,me=new Map,He=[],pt="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ge(t,n){switch(t){case"focusin":case"focusout":ce=null;break;case"dragenter":case"dragleave":Ce=null;break;case"mouseover":case"mouseout":Be=null;break;case"pointerover":case"pointerout":Ue.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":me.delete(n.pointerId)}}function yt(t,n,o,a,c,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:o,eventSystemFlags:a,nativeEvent:u,targetContainers:[c]},n!==null&&(n=Ri(n),n!==null&&gs(n)),t):(t.eventSystemFlags|=a,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function bt(t,n,o,a,c){switch(n){case"focusin":return ce=yt(ce,t,n,o,a,c),!0;case"dragenter":return Ce=yt(Ce,t,n,o,a,c),!0;case"mouseover":return Be=yt(Be,t,n,o,a,c),!0;case"pointerover":var u=c.pointerId;return Ue.set(u,yt(Ue.get(u)||null,t,n,o,a,c)),!0;case"gotpointercapture":return u=c.pointerId,me.set(u,yt(me.get(u)||null,t,n,o,a,c)),!0}return!1}function vt(t){var n=Zs(t.target);if(n!==null){var o=Z(n);if(o!==null){if(n=o.tag,n===13){if(n=Hr(o),n!==null){t.blockedOn=n,lt(t.priority,function(){rn(o)});return}}else if(n===3&&o.stateNode.current.memoizedState.isDehydrated){t.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}t.blockedOn=null}function dn(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var o=ys(t.domEventName,t.eventSystemFlags,n[0],t.nativeEvent);if(o===null){o=t.nativeEvent;var a=new o.constructor(o.type,o);_r=a,o.target.dispatchEvent(a),_r=null}else return n=Ri(o),n!==null&&gs(n),t.blockedOn=o,!1;n.shift()}return!0}function Ks(t,n,o){dn(t)&&o.delete(n)}function So(){k=!1,ce!==null&&dn(ce)&&(ce=null),Ce!==null&&dn(Ce)&&(Ce=null),Be!==null&&dn(Be)&&(Be=null),Ue.forEach(Ks),me.forEach(Ks)}function Rr(t,n){t.blockedOn===n&&(t.blockedOn=null,k||(k=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,So)))}function Ir(t){function n(c){return Rr(c,t)}if(0<H.length){Rr(H[0],t);for(var o=1;o<H.length;o++){var a=H[o];a.blockedOn===t&&(a.blockedOn=null)}}for(ce!==null&&Rr(ce,t),Ce!==null&&Rr(Ce,t),Be!==null&&Rr(Be,t),Ue.forEach(n),me.forEach(n),o=0;o<He.length;o++)a=He[o],a.blockedOn===t&&(a.blockedOn=null);for(;0<He.length&&(o=He[0],o.blockedOn===null);)vt(o),o.blockedOn===null&&He.shift()}var ut=ue.ReactCurrentBatchConfig,Nt=!0;function jo(t,n,o,a){var c=Ve,u=ut.transition;ut.transition=null;try{Ve=1,Kr(t,n,o,a)}finally{Ve=c,ut.transition=u}}function Ys(t,n,o,a){var c=Ve,u=ut.transition;ut.transition=null;try{Ve=4,Kr(t,n,o,a)}finally{Ve=c,ut.transition=u}}function Kr(t,n,o,a){if(Nt){var c=ys(t,n,o,a);if(c===null)fc(t,n,a,xs,o),Ge(t,a);else if(bt(c,t,n,o,a))a.stopPropagation();else if(Ge(t,a),n&4&&-1<pt.indexOf(t)){for(;c!==null;){var u=Ri(c);if(u!==null&&un(u),u=ys(t,n,o,a),u===null&&fc(t,n,a,xs,o),u===c)break;c=u}c!==null&&a.stopPropagation()}else fc(t,n,a,null,o)}}var xs=null;function ys(t,n,o,a){if(xs=null,t=tt(a),t=Zs(t),t!==null)if(n=Z(t),n===null)t=null;else if(o=n.tag,o===13){if(t=Hr(n),t!==null)return t;t=null}else if(o===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null);return xs=t,null}function yi(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Vs()){case Wr:return 1;case Kn:return 4;case ur:case Cr:return 16;case Yn:return 536870912;default:return 16}default:return 16}}var pr=null,bi=null,Qs=null;function va(){if(Qs)return Qs;var t,n=bi,o=n.length,a,c="value"in pr?pr.value:pr.textContent,u=c.length;for(t=0;t<o&&n[t]===c[t];t++);var f=o-t;for(a=1;a<=f&&n[o-a]===c[u-a];a++);return Qs=c.slice(t,1<a?1-a:void 0)}function ko(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function No(){return!0}function wa(){return!1}function pn(t){function n(o,a,c,u,f){this._reactName=o,this._targetInst=c,this.type=a,this.nativeEvent=u,this.target=f,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(o=t[b],this[b]=o?o(u):u[b]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?No:wa,this.isPropagationStopped=wa,this}return Q(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=No)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=No)},persist:function(){},isPersistent:No}),n}var Yr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},_o=pn(Yr),bs=Q({},Yr,{view:0,detail:0}),Sa=pn(bs),Eo,Co,vs,Xs=Q({},bs,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Js,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==vs&&(vs&&t.type==="mousemove"?(Eo=t.screenX-vs.screenX,Co=t.screenY-vs.screenY):Co=Eo=0,vs=t),Eo)},movementY:function(t){return"movementY"in t?t.movementY:Co}}),vi=pn(Xs),ja=Q({},Xs,{dataTransfer:0}),m=pn(ja),z=Q({},bs,{relatedTarget:0}),v=pn(z),P=Q({},Yr,{animationName:0,elapsedTime:0,pseudoElement:0}),K=pn(P),be=Q({},Yr,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),ve=pn(be),Xn=Q({},Yr,{data:0}),$t=pn(Xn),Pt={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ws={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},$o={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ro(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=$o[t])?!!n[t]:!1}function Js(){return Ro}var Ar=Q({},bs,{key:function(t){if(t.key){var n=Pt[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=ko(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?ws[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Js,charCode:function(t){return t.type==="keypress"?ko(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?ko(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Io=pn(Ar),gg=Q({},Xs,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Bd=pn(gg),xg=Q({},bs,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Js}),yg=pn(xg),bg=Q({},Yr,{propertyName:0,elapsedTime:0,pseudoElement:0}),vg=pn(bg),wg=Q({},Xs,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Sg=pn(wg),jg=[9,13,27,32],rc=g&&"CompositionEvent"in window,wi=null;g&&"documentMode"in document&&(wi=document.documentMode);var kg=g&&"TextEvent"in window&&!wi,Hd=g&&(!rc||wi&&8<wi&&11>=wi),Ud=" ",Wd=!1;function Vd(t,n){switch(t){case"keyup":return jg.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Gd(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ao=!1;function Ng(t,n){switch(t){case"compositionend":return Gd(n);case"keypress":return n.which!==32?null:(Wd=!0,Ud);case"textInput":return t=n.data,t===Ud&&Wd?null:t;default:return null}}function _g(t,n){if(Ao)return t==="compositionend"||!rc&&Vd(t,n)?(t=va(),Qs=bi=pr=null,Ao=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Hd&&n.locale!=="ko"?null:n.data;default:return null}}var Eg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function qd(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Eg[t.type]:n==="textarea"}function Kd(t,n,o,a){yn(a),n=Ca(n,"onChange"),0<n.length&&(o=new _o("onChange","change",null,o,a),t.push({event:o,listeners:n}))}var Si=null,ji=null;function Cg(t){pp(t,0)}function ka(t){var n=Lo(t);if(Xe(n))return t}function $g(t,n){if(t==="change")return n}var Yd=!1;if(g){var sc;if(g){var oc="oninput"in document;if(!oc){var Qd=document.createElement("div");Qd.setAttribute("oninput","return;"),oc=typeof Qd.oninput=="function"}sc=oc}else sc=!1;Yd=sc&&(!document.documentMode||9<document.documentMode)}function Xd(){Si&&(Si.detachEvent("onpropertychange",Jd),ji=Si=null)}function Jd(t){if(t.propertyName==="value"&&ka(ji)){var n=[];Kd(n,ji,t,tt(t)),Hs(Cg,n)}}function Rg(t,n,o){t==="focusin"?(Xd(),Si=n,ji=o,Si.attachEvent("onpropertychange",Jd)):t==="focusout"&&Xd()}function Ig(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ka(ji)}function Ag(t,n){if(t==="click")return ka(n)}function Tg(t,n){if(t==="input"||t==="change")return ka(n)}function Pg(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var fr=typeof Object.is=="function"?Object.is:Pg;function ki(t,n){if(fr(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var o=Object.keys(t),a=Object.keys(n);if(o.length!==a.length)return!1;for(a=0;a<o.length;a++){var c=o[a];if(!x.call(n,c)||!fr(t[c],n[c]))return!1}return!0}function Zd(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function ep(t,n){var o=Zd(t);t=0;for(var a;o;){if(o.nodeType===3){if(a=t+o.textContent.length,t<=n&&a>=n)return{node:o,offset:n-t};t=a}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=Zd(o)}}function tp(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?tp(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function np(){for(var t=window,n=St();n instanceof t.HTMLIFrameElement;){try{var o=typeof n.contentWindow.location.href=="string"}catch{o=!1}if(o)t=n.contentWindow;else break;n=St(t.document)}return n}function ic(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}function Mg(t){var n=np(),o=t.focusedElem,a=t.selectionRange;if(n!==o&&o&&o.ownerDocument&&tp(o.ownerDocument.documentElement,o)){if(a!==null&&ic(o)){if(n=a.start,t=a.end,t===void 0&&(t=n),"selectionStart"in o)o.selectionStart=n,o.selectionEnd=Math.min(t,o.value.length);else if(t=(n=o.ownerDocument||document)&&n.defaultView||window,t.getSelection){t=t.getSelection();var c=o.textContent.length,u=Math.min(a.start,c);a=a.end===void 0?u:Math.min(a.end,c),!t.extend&&u>a&&(c=a,a=u,u=c),c=ep(o,u);var f=ep(o,a);c&&f&&(t.rangeCount!==1||t.anchorNode!==c.node||t.anchorOffset!==c.offset||t.focusNode!==f.node||t.focusOffset!==f.offset)&&(n=n.createRange(),n.setStart(c.node,c.offset),t.removeAllRanges(),u>a?(t.addRange(n),t.extend(f.node,f.offset)):(n.setEnd(f.node,f.offset),t.addRange(n)))}}for(n=[],t=o;t=t.parentNode;)t.nodeType===1&&n.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<n.length;o++)t=n[o],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var zg=g&&"documentMode"in document&&11>=document.documentMode,To=null,ac=null,Ni=null,lc=!1;function rp(t,n,o){var a=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;lc||To==null||To!==St(a)||(a=To,"selectionStart"in a&&ic(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Ni&&ki(Ni,a)||(Ni=a,a=Ca(ac,"onSelect"),0<a.length&&(n=new _o("onSelect","select",null,n,o),t.push({event:n,listeners:a}),n.target=To)))}function Na(t,n){var o={};return o[t.toLowerCase()]=n.toLowerCase(),o["Webkit"+t]="webkit"+n,o["Moz"+t]="moz"+n,o}var Po={animationend:Na("Animation","AnimationEnd"),animationiteration:Na("Animation","AnimationIteration"),animationstart:Na("Animation","AnimationStart"),transitionend:Na("Transition","TransitionEnd")},cc={},sp={};g&&(sp=document.createElement("div").style,"AnimationEvent"in window||(delete Po.animationend.animation,delete Po.animationiteration.animation,delete Po.animationstart.animation),"TransitionEvent"in window||delete Po.transitionend.transition);function _a(t){if(cc[t])return cc[t];if(!Po[t])return t;var n=Po[t],o;for(o in n)if(n.hasOwnProperty(o)&&o in sp)return cc[t]=n[o];return t}var op=_a("animationend"),ip=_a("animationiteration"),ap=_a("animationstart"),lp=_a("transitionend"),cp=new Map,up="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ss(t,n){cp.set(t,n),p(n,[t])}for(var uc=0;uc<up.length;uc++){var dc=up[uc],Lg=dc.toLowerCase(),Og=dc[0].toUpperCase()+dc.slice(1);Ss(Lg,"on"+Og)}Ss(op,"onAnimationEnd"),Ss(ip,"onAnimationIteration"),Ss(ap,"onAnimationStart"),Ss("dblclick","onDoubleClick"),Ss("focusin","onFocus"),Ss("focusout","onBlur"),Ss(lp,"onTransitionEnd"),h("onMouseEnter",["mouseout","mouseover"]),h("onMouseLeave",["mouseout","mouseover"]),h("onPointerEnter",["pointerout","pointerover"]),h("onPointerLeave",["pointerout","pointerover"]),p("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),p("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),p("onBeforeInput",["compositionend","keypress","textInput","paste"]),p("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var _i="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Fg=new Set("cancel close invalid load scroll toggle".split(" ").concat(_i));function dp(t,n,o){var a=t.type||"unknown-event";t.currentTarget=o,us(a,n,void 0,t),t.currentTarget=null}function pp(t,n){n=(n&4)!==0;for(var o=0;o<t.length;o++){var a=t[o],c=a.event;a=a.listeners;e:{var u=void 0;if(n)for(var f=a.length-1;0<=f;f--){var b=a[f],j=b.instance,M=b.currentTarget;if(b=b.listener,j!==u&&c.isPropagationStopped())break e;dp(c,b,M),u=j}else for(f=0;f<a.length;f++){if(b=a[f],j=b.instance,M=b.currentTarget,b=b.listener,j!==u&&c.isPropagationStopped())break e;dp(c,b,M),u=j}}}if(Vt)throw t=bn,Vt=!1,bn=null,t}function mt(t,n){var o=n[bc];o===void 0&&(o=n[bc]=new Set);var a=t+"__bubble";o.has(a)||(fp(n,t,2,!1),o.add(a))}function pc(t,n,o){var a=0;n&&(a|=4),fp(o,t,a,n)}var Ea="_reactListening"+Math.random().toString(36).slice(2);function Ei(t){if(!t[Ea]){t[Ea]=!0,l.forEach(function(o){o!=="selectionchange"&&(Fg.has(o)||pc(o,!1,t),pc(o,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Ea]||(n[Ea]=!0,pc("selectionchange",!1,n))}}function fp(t,n,o,a){switch(yi(n)){case 1:var c=jo;break;case 4:c=Ys;break;default:c=Kr}o=c.bind(null,n,o,t),c=void 0,!dt||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),a?c!==void 0?t.addEventListener(n,o,{capture:!0,passive:c}):t.addEventListener(n,o,!0):c!==void 0?t.addEventListener(n,o,{passive:c}):t.addEventListener(n,o,!1)}function fc(t,n,o,a,c){var u=a;if((n&1)===0&&(n&2)===0&&a!==null)e:for(;;){if(a===null)return;var f=a.tag;if(f===3||f===4){var b=a.stateNode.containerInfo;if(b===c||b.nodeType===8&&b.parentNode===c)break;if(f===4)for(f=a.return;f!==null;){var j=f.tag;if((j===3||j===4)&&(j=f.stateNode.containerInfo,j===c||j.nodeType===8&&j.parentNode===c))return;f=f.return}for(;b!==null;){if(f=Zs(b),f===null)return;if(j=f.tag,j===5||j===6){a=u=f;continue e}b=b.parentNode}}a=a.return}Hs(function(){var M=u,ee=tt(o),te=[];e:{var J=cp.get(t);if(J!==void 0){var we=_o,_e=t;switch(t){case"keypress":if(ko(o)===0)break e;case"keydown":case"keyup":we=Io;break;case"focusin":_e="focus",we=v;break;case"focusout":_e="blur",we=v;break;case"beforeblur":case"afterblur":we=v;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":we=vi;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":we=m;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":we=yg;break;case op:case ip:case ap:we=K;break;case lp:we=vg;break;case"scroll":we=Sa;break;case"wheel":we=Sg;break;case"copy":case"cut":case"paste":we=ve;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":we=Bd}var Ee=(n&4)!==0,Mt=!Ee&&t==="scroll",$=Ee?J!==null?J+"Capture":null:J;Ee=[];for(var N=M,T;N!==null;){T=N;var ae=T.stateNode;if(T.tag===5&&ae!==null&&(T=ae,$!==null&&(ae=Mn(N,$),ae!=null&&Ee.push(Ci(N,ae,T)))),Mt)break;N=N.return}0<Ee.length&&(J=new we(J,_e,null,o,ee),te.push({event:J,listeners:Ee}))}}if((n&7)===0){e:{if(J=t==="mouseover"||t==="pointerover",we=t==="mouseout"||t==="pointerout",J&&o!==_r&&(_e=o.relatedTarget||o.fromElement)&&(Zs(_e)||_e[Qr]))break e;if((we||J)&&(J=ee.window===ee?ee:(J=ee.ownerDocument)?J.defaultView||J.parentWindow:window,we?(_e=o.relatedTarget||o.toElement,we=M,_e=_e?Zs(_e):null,_e!==null&&(Mt=Z(_e),_e!==Mt||_e.tag!==5&&_e.tag!==6)&&(_e=null)):(we=null,_e=M),we!==_e)){if(Ee=vi,ae="onMouseLeave",$="onMouseEnter",N="mouse",(t==="pointerout"||t==="pointerover")&&(Ee=Bd,ae="onPointerLeave",$="onPointerEnter",N="pointer"),Mt=we==null?J:Lo(we),T=_e==null?J:Lo(_e),J=new Ee(ae,N+"leave",we,o,ee),J.target=Mt,J.relatedTarget=T,ae=null,Zs(ee)===M&&(Ee=new Ee($,N+"enter",_e,o,ee),Ee.target=T,Ee.relatedTarget=Mt,ae=Ee),Mt=ae,we&&_e)t:{for(Ee=we,$=_e,N=0,T=Ee;T;T=Mo(T))N++;for(T=0,ae=$;ae;ae=Mo(ae))T++;for(;0<N-T;)Ee=Mo(Ee),N--;for(;0<T-N;)$=Mo($),T--;for(;N--;){if(Ee===$||$!==null&&Ee===$.alternate)break t;Ee=Mo(Ee),$=Mo($)}Ee=null}else Ee=null;we!==null&&hp(te,J,we,Ee,!1),_e!==null&&Mt!==null&&hp(te,Mt,_e,Ee,!0)}}e:{if(J=M?Lo(M):window,we=J.nodeName&&J.nodeName.toLowerCase(),we==="select"||we==="input"&&J.type==="file")var $e=$g;else if(qd(J))if(Yd)$e=Tg;else{$e=Ig;var Le=Rg}else(we=J.nodeName)&&we.toLowerCase()==="input"&&(J.type==="checkbox"||J.type==="radio")&&($e=Ag);if($e&&($e=$e(t,M))){Kd(te,$e,o,ee);break e}Le&&Le(t,J,M),t==="focusout"&&(Le=J._wrapperState)&&Le.controlled&&J.type==="number"&&_n(J,"number",J.value)}switch(Le=M?Lo(M):window,t){case"focusin":(qd(Le)||Le.contentEditable==="true")&&(To=Le,ac=M,Ni=null);break;case"focusout":Ni=ac=To=null;break;case"mousedown":lc=!0;break;case"contextmenu":case"mouseup":case"dragend":lc=!1,rp(te,o,ee);break;case"selectionchange":if(zg)break;case"keydown":case"keyup":rp(te,o,ee)}var Oe;if(rc)e:{switch(t){case"compositionstart":var De="onCompositionStart";break e;case"compositionend":De="onCompositionEnd";break e;case"compositionupdate":De="onCompositionUpdate";break e}De=void 0}else Ao?Vd(t,o)&&(De="onCompositionEnd"):t==="keydown"&&o.keyCode===229&&(De="onCompositionStart");De&&(Hd&&o.locale!=="ko"&&(Ao||De!=="onCompositionStart"?De==="onCompositionEnd"&&Ao&&(Oe=va()):(pr=ee,bi="value"in pr?pr.value:pr.textContent,Ao=!0)),Le=Ca(M,De),0<Le.length&&(De=new $t(De,t,null,o,ee),te.push({event:De,listeners:Le}),Oe?De.data=Oe:(Oe=Gd(o),Oe!==null&&(De.data=Oe)))),(Oe=kg?Ng(t,o):_g(t,o))&&(M=Ca(M,"onBeforeInput"),0<M.length&&(ee=new $t("onBeforeInput","beforeinput",null,o,ee),te.push({event:ee,listeners:M}),ee.data=Oe))}pp(te,n)})}function Ci(t,n,o){return{instance:t,listener:n,currentTarget:o}}function Ca(t,n){for(var o=n+"Capture",a=[];t!==null;){var c=t,u=c.stateNode;c.tag===5&&u!==null&&(c=u,u=Mn(t,o),u!=null&&a.unshift(Ci(t,u,c)),u=Mn(t,n),u!=null&&a.push(Ci(t,u,c))),t=t.return}return a}function Mo(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function hp(t,n,o,a,c){for(var u=n._reactName,f=[];o!==null&&o!==a;){var b=o,j=b.alternate,M=b.stateNode;if(j!==null&&j===a)break;b.tag===5&&M!==null&&(b=M,c?(j=Mn(o,u),j!=null&&f.unshift(Ci(o,j,b))):c||(j=Mn(o,u),j!=null&&f.push(Ci(o,j,b)))),o=o.return}f.length!==0&&t.push({event:n,listeners:f})}var Dg=/\r\n?/g,Bg=/\u0000|\uFFFD/g;function mp(t){return(typeof t=="string"?t:""+t).replace(Dg,`
`).replace(Bg,"")}function $a(t,n,o){if(n=mp(n),mp(t)!==n&&o)throw Error(i(425))}function Ra(){}var hc=null,mc=null;function gc(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var xc=typeof setTimeout=="function"?setTimeout:void 0,Hg=typeof clearTimeout=="function"?clearTimeout:void 0,gp=typeof Promise=="function"?Promise:void 0,Ug=typeof queueMicrotask=="function"?queueMicrotask:typeof gp<"u"?function(t){return gp.resolve(null).then(t).catch(Wg)}:xc;function Wg(t){setTimeout(function(){throw t})}function yc(t,n){var o=n,a=0;do{var c=o.nextSibling;if(t.removeChild(o),c&&c.nodeType===8)if(o=c.data,o==="/$"){if(a===0){t.removeChild(c),Ir(n);return}a--}else o!=="$"&&o!=="$?"&&o!=="$!"||a++;o=c}while(o);Ir(n)}function js(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return t}function xp(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var o=t.data;if(o==="$"||o==="$!"||o==="$?"){if(n===0)return t;n--}else o==="/$"&&n++}t=t.previousSibling}return null}var zo=Math.random().toString(36).slice(2),Tr="__reactFiber$"+zo,$i="__reactProps$"+zo,Qr="__reactContainer$"+zo,bc="__reactEvents$"+zo,Vg="__reactListeners$"+zo,Gg="__reactHandles$"+zo;function Zs(t){var n=t[Tr];if(n)return n;for(var o=t.parentNode;o;){if(n=o[Qr]||o[Tr]){if(o=n.alternate,n.child!==null||o!==null&&o.child!==null)for(t=xp(t);t!==null;){if(o=t[Tr])return o;t=xp(t)}return n}t=o,o=t.parentNode}return null}function Ri(t){return t=t[Tr]||t[Qr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Lo(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(i(33))}function Ia(t){return t[$i]||null}var vc=[],Oo=-1;function ks(t){return{current:t}}function gt(t){0>Oo||(t.current=vc[Oo],vc[Oo]=null,Oo--)}function ft(t,n){Oo++,vc[Oo]=t.current,t.current=n}var Ns={},fn=ks(Ns),$n=ks(!1),eo=Ns;function Fo(t,n){var o=t.type.contextTypes;if(!o)return Ns;var a=t.stateNode;if(a&&a.__reactInternalMemoizedUnmaskedChildContext===n)return a.__reactInternalMemoizedMaskedChildContext;var c={},u;for(u in o)c[u]=n[u];return a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=n,t.__reactInternalMemoizedMaskedChildContext=c),c}function Rn(t){return t=t.childContextTypes,t!=null}function Aa(){gt($n),gt(fn)}function yp(t,n,o){if(fn.current!==Ns)throw Error(i(168));ft(fn,n),ft($n,o)}function bp(t,n,o){var a=t.stateNode;if(n=n.childContextTypes,typeof a.getChildContext!="function")return o;a=a.getChildContext();for(var c in a)if(!(c in n))throw Error(i(108,G(t)||"Unknown",c));return Q({},o,a)}function Ta(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Ns,eo=fn.current,ft(fn,t),ft($n,$n.current),!0}function vp(t,n,o){var a=t.stateNode;if(!a)throw Error(i(169));o?(t=bp(t,n,eo),a.__reactInternalMemoizedMergedChildContext=t,gt($n),gt(fn),ft(fn,t)):gt($n),ft($n,o)}var Xr=null,Pa=!1,wc=!1;function wp(t){Xr===null?Xr=[t]:Xr.push(t)}function qg(t){Pa=!0,wp(t)}function _s(){if(!wc&&Xr!==null){wc=!0;var t=0,n=Ve;try{var o=Xr;for(Ve=1;t<o.length;t++){var a=o[t];do a=a(!0);while(a!==null)}Xr=null,Pa=!1}catch(c){throw Xr!==null&&(Xr=Xr.slice(t+1)),zn(Wr,_s),c}finally{Ve=n,wc=!1}}return null}var Do=[],Bo=0,Ma=null,za=0,Jn=[],Zn=0,to=null,Jr=1,Zr="";function no(t,n){Do[Bo++]=za,Do[Bo++]=Ma,Ma=t,za=n}function Sp(t,n,o){Jn[Zn++]=Jr,Jn[Zn++]=Zr,Jn[Zn++]=to,to=t;var a=Jr;t=Zr;var c=32-wn(a)-1;a&=~(1<<c),o+=1;var u=32-wn(n)+c;if(30<u){var f=c-c%5;u=(a&(1<<f)-1).toString(32),a>>=f,c-=f,Jr=1<<32-wn(n)+c|o<<c|a,Zr=u+t}else Jr=1<<u|o<<c|a,Zr=t}function Sc(t){t.return!==null&&(no(t,1),Sp(t,1,0))}function jc(t){for(;t===Ma;)Ma=Do[--Bo],Do[Bo]=null,za=Do[--Bo],Do[Bo]=null;for(;t===to;)to=Jn[--Zn],Jn[Zn]=null,Zr=Jn[--Zn],Jn[Zn]=null,Jr=Jn[--Zn],Jn[Zn]=null}var Dn=null,Bn=null,wt=!1,hr=null;function jp(t,n){var o=rr(5,null,null,0);o.elementType="DELETED",o.stateNode=n,o.return=t,n=t.deletions,n===null?(t.deletions=[o],t.flags|=16):n.push(o)}function kp(t,n){switch(t.tag){case 5:var o=t.type;return n=n.nodeType!==1||o.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(t.stateNode=n,Dn=t,Bn=js(n.firstChild),!0):!1;case 6:return n=t.pendingProps===""||n.nodeType!==3?null:n,n!==null?(t.stateNode=n,Dn=t,Bn=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(o=to!==null?{id:Jr,overflow:Zr}:null,t.memoizedState={dehydrated:n,treeContext:o,retryLane:1073741824},o=rr(18,null,null,0),o.stateNode=n,o.return=t,t.child=o,Dn=t,Bn=null,!0):!1;default:return!1}}function kc(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Nc(t){if(wt){var n=Bn;if(n){var o=n;if(!kp(t,n)){if(kc(t))throw Error(i(418));n=js(o.nextSibling);var a=Dn;n&&kp(t,n)?jp(a,o):(t.flags=t.flags&-4097|2,wt=!1,Dn=t)}}else{if(kc(t))throw Error(i(418));t.flags=t.flags&-4097|2,wt=!1,Dn=t}}}function Np(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Dn=t}function La(t){if(t!==Dn)return!1;if(!wt)return Np(t),wt=!0,!1;var n;if((n=t.tag!==3)&&!(n=t.tag!==5)&&(n=t.type,n=n!=="head"&&n!=="body"&&!gc(t.type,t.memoizedProps)),n&&(n=Bn)){if(kc(t))throw _p(),Error(i(418));for(;n;)jp(t,n),n=js(n.nextSibling)}if(Np(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(i(317));e:{for(t=t.nextSibling,n=0;t;){if(t.nodeType===8){var o=t.data;if(o==="/$"){if(n===0){Bn=js(t.nextSibling);break e}n--}else o!=="$"&&o!=="$!"&&o!=="$?"||n++}t=t.nextSibling}Bn=null}}else Bn=Dn?js(t.stateNode.nextSibling):null;return!0}function _p(){for(var t=Bn;t;)t=js(t.nextSibling)}function Ho(){Bn=Dn=null,wt=!1}function _c(t){hr===null?hr=[t]:hr.push(t)}var Kg=ue.ReactCurrentBatchConfig;function Ii(t,n,o){if(t=o.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(i(309));var a=o.stateNode}if(!a)throw Error(i(147,t));var c=a,u=""+t;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===u?n.ref:(n=function(f){var b=c.refs;f===null?delete b[u]:b[u]=f},n._stringRef=u,n)}if(typeof t!="string")throw Error(i(284));if(!o._owner)throw Error(i(290,t))}return t}function Oa(t,n){throw t=Object.prototype.toString.call(n),Error(i(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t))}function Ep(t){var n=t._init;return n(t._payload)}function Cp(t){function n($,N){if(t){var T=$.deletions;T===null?($.deletions=[N],$.flags|=16):T.push(N)}}function o($,N){if(!t)return null;for(;N!==null;)n($,N),N=N.sibling;return null}function a($,N){for($=new Map;N!==null;)N.key!==null?$.set(N.key,N):$.set(N.index,N),N=N.sibling;return $}function c($,N){return $=Ps($,N),$.index=0,$.sibling=null,$}function u($,N,T){return $.index=T,t?(T=$.alternate,T!==null?(T=T.index,T<N?($.flags|=2,N):T):($.flags|=2,N)):($.flags|=1048576,N)}function f($){return t&&$.alternate===null&&($.flags|=2),$}function b($,N,T,ae){return N===null||N.tag!==6?(N=xu(T,$.mode,ae),N.return=$,N):(N=c(N,T),N.return=$,N)}function j($,N,T,ae){var $e=T.type;return $e===oe?ee($,N,T.props.children,ae,T.key):N!==null&&(N.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===Re&&Ep($e)===N.type)?(ae=c(N,T.props),ae.ref=Ii($,N,T),ae.return=$,ae):(ae=ll(T.type,T.key,T.props,null,$.mode,ae),ae.ref=Ii($,N,T),ae.return=$,ae)}function M($,N,T,ae){return N===null||N.tag!==4||N.stateNode.containerInfo!==T.containerInfo||N.stateNode.implementation!==T.implementation?(N=yu(T,$.mode,ae),N.return=$,N):(N=c(N,T.children||[]),N.return=$,N)}function ee($,N,T,ae,$e){return N===null||N.tag!==7?(N=uo(T,$.mode,ae,$e),N.return=$,N):(N=c(N,T),N.return=$,N)}function te($,N,T){if(typeof N=="string"&&N!==""||typeof N=="number")return N=xu(""+N,$.mode,T),N.return=$,N;if(typeof N=="object"&&N!==null){switch(N.$$typeof){case Y:return T=ll(N.type,N.key,N.props,null,$.mode,T),T.ref=Ii($,null,N),T.return=$,T;case de:return N=yu(N,$.mode,T),N.return=$,N;case Re:var ae=N._init;return te($,ae(N._payload),T)}if(Ut(N)||W(N))return N=uo(N,$.mode,T,null),N.return=$,N;Oa($,N)}return null}function J($,N,T,ae){var $e=N!==null?N.key:null;if(typeof T=="string"&&T!==""||typeof T=="number")return $e!==null?null:b($,N,""+T,ae);if(typeof T=="object"&&T!==null){switch(T.$$typeof){case Y:return T.key===$e?j($,N,T,ae):null;case de:return T.key===$e?M($,N,T,ae):null;case Re:return $e=T._init,J($,N,$e(T._payload),ae)}if(Ut(T)||W(T))return $e!==null?null:ee($,N,T,ae,null);Oa($,T)}return null}function we($,N,T,ae,$e){if(typeof ae=="string"&&ae!==""||typeof ae=="number")return $=$.get(T)||null,b(N,$,""+ae,$e);if(typeof ae=="object"&&ae!==null){switch(ae.$$typeof){case Y:return $=$.get(ae.key===null?T:ae.key)||null,j(N,$,ae,$e);case de:return $=$.get(ae.key===null?T:ae.key)||null,M(N,$,ae,$e);case Re:var Le=ae._init;return we($,N,T,Le(ae._payload),$e)}if(Ut(ae)||W(ae))return $=$.get(T)||null,ee(N,$,ae,$e,null);Oa(N,ae)}return null}function _e($,N,T,ae){for(var $e=null,Le=null,Oe=N,De=N=0,Zt=null;Oe!==null&&De<T.length;De++){Oe.index>De?(Zt=Oe,Oe=null):Zt=Oe.sibling;var st=J($,Oe,T[De],ae);if(st===null){Oe===null&&(Oe=Zt);break}t&&Oe&&st.alternate===null&&n($,Oe),N=u(st,N,De),Le===null?$e=st:Le.sibling=st,Le=st,Oe=Zt}if(De===T.length)return o($,Oe),wt&&no($,De),$e;if(Oe===null){for(;De<T.length;De++)Oe=te($,T[De],ae),Oe!==null&&(N=u(Oe,N,De),Le===null?$e=Oe:Le.sibling=Oe,Le=Oe);return wt&&no($,De),$e}for(Oe=a($,Oe);De<T.length;De++)Zt=we(Oe,$,De,T[De],ae),Zt!==null&&(t&&Zt.alternate!==null&&Oe.delete(Zt.key===null?De:Zt.key),N=u(Zt,N,De),Le===null?$e=Zt:Le.sibling=Zt,Le=Zt);return t&&Oe.forEach(function(Ms){return n($,Ms)}),wt&&no($,De),$e}function Ee($,N,T,ae){var $e=W(T);if(typeof $e!="function")throw Error(i(150));if(T=$e.call(T),T==null)throw Error(i(151));for(var Le=$e=null,Oe=N,De=N=0,Zt=null,st=T.next();Oe!==null&&!st.done;De++,st=T.next()){Oe.index>De?(Zt=Oe,Oe=null):Zt=Oe.sibling;var Ms=J($,Oe,st.value,ae);if(Ms===null){Oe===null&&(Oe=Zt);break}t&&Oe&&Ms.alternate===null&&n($,Oe),N=u(Ms,N,De),Le===null?$e=Ms:Le.sibling=Ms,Le=Ms,Oe=Zt}if(st.done)return o($,Oe),wt&&no($,De),$e;if(Oe===null){for(;!st.done;De++,st=T.next())st=te($,st.value,ae),st!==null&&(N=u(st,N,De),Le===null?$e=st:Le.sibling=st,Le=st);return wt&&no($,De),$e}for(Oe=a($,Oe);!st.done;De++,st=T.next())st=we(Oe,$,De,st.value,ae),st!==null&&(t&&st.alternate!==null&&Oe.delete(st.key===null?De:st.key),N=u(st,N,De),Le===null?$e=st:Le.sibling=st,Le=st);return t&&Oe.forEach(function(Ex){return n($,Ex)}),wt&&no($,De),$e}function Mt($,N,T,ae){if(typeof T=="object"&&T!==null&&T.type===oe&&T.key===null&&(T=T.props.children),typeof T=="object"&&T!==null){switch(T.$$typeof){case Y:e:{for(var $e=T.key,Le=N;Le!==null;){if(Le.key===$e){if($e=T.type,$e===oe){if(Le.tag===7){o($,Le.sibling),N=c(Le,T.props.children),N.return=$,$=N;break e}}else if(Le.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===Re&&Ep($e)===Le.type){o($,Le.sibling),N=c(Le,T.props),N.ref=Ii($,Le,T),N.return=$,$=N;break e}o($,Le);break}else n($,Le);Le=Le.sibling}T.type===oe?(N=uo(T.props.children,$.mode,ae,T.key),N.return=$,$=N):(ae=ll(T.type,T.key,T.props,null,$.mode,ae),ae.ref=Ii($,N,T),ae.return=$,$=ae)}return f($);case de:e:{for(Le=T.key;N!==null;){if(N.key===Le)if(N.tag===4&&N.stateNode.containerInfo===T.containerInfo&&N.stateNode.implementation===T.implementation){o($,N.sibling),N=c(N,T.children||[]),N.return=$,$=N;break e}else{o($,N);break}else n($,N);N=N.sibling}N=yu(T,$.mode,ae),N.return=$,$=N}return f($);case Re:return Le=T._init,Mt($,N,Le(T._payload),ae)}if(Ut(T))return _e($,N,T,ae);if(W(T))return Ee($,N,T,ae);Oa($,T)}return typeof T=="string"&&T!==""||typeof T=="number"?(T=""+T,N!==null&&N.tag===6?(o($,N.sibling),N=c(N,T),N.return=$,$=N):(o($,N),N=xu(T,$.mode,ae),N.return=$,$=N),f($)):o($,N)}return Mt}var Uo=Cp(!0),$p=Cp(!1),Fa=ks(null),Da=null,Wo=null,Ec=null;function Cc(){Ec=Wo=Da=null}function $c(t){var n=Fa.current;gt(Fa),t._currentValue=n}function Rc(t,n,o){for(;t!==null;){var a=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),t===o)break;t=t.return}}function Vo(t,n){Da=t,Ec=Wo=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&n)!==0&&(In=!0),t.firstContext=null)}function er(t){var n=t._currentValue;if(Ec!==t)if(t={context:t,memoizedValue:n,next:null},Wo===null){if(Da===null)throw Error(i(308));Wo=t,Da.dependencies={lanes:0,firstContext:t}}else Wo=Wo.next=t;return n}var ro=null;function Ic(t){ro===null?ro=[t]:ro.push(t)}function Rp(t,n,o,a){var c=n.interleaved;return c===null?(o.next=o,Ic(n)):(o.next=c.next,c.next=o),n.interleaved=o,es(t,a)}function es(t,n){t.lanes|=n;var o=t.alternate;for(o!==null&&(o.lanes|=n),o=t,t=t.return;t!==null;)t.childLanes|=n,o=t.alternate,o!==null&&(o.childLanes|=n),o=t,t=t.return;return o.tag===3?o.stateNode:null}var Es=!1;function Ac(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Ip(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function ts(t,n){return{eventTime:t,lane:n,tag:0,payload:null,callback:null,next:null}}function Cs(t,n,o){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(nt&2)!==0){var c=a.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),a.pending=n,es(t,o)}return c=a.interleaved,c===null?(n.next=n,Ic(a)):(n.next=c.next,c.next=n),a.interleaved=n,es(t,o)}function Ba(t,n,o){if(n=n.updateQueue,n!==null&&(n=n.shared,(o&4194240)!==0)){var a=n.lanes;a&=t.pendingLanes,o|=a,n.lanes=o,$r(t,o)}}function Ap(t,n){var o=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,o===a)){var c=null,u=null;if(o=o.firstBaseUpdate,o!==null){do{var f={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};u===null?c=u=f:u=u.next=f,o=o.next}while(o!==null);u===null?c=u=n:u=u.next=n}else c=u=n;o={baseState:a.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:a.shared,effects:a.effects},t.updateQueue=o;return}t=o.lastBaseUpdate,t===null?o.firstBaseUpdate=n:t.next=n,o.lastBaseUpdate=n}function Ha(t,n,o,a){var c=t.updateQueue;Es=!1;var u=c.firstBaseUpdate,f=c.lastBaseUpdate,b=c.shared.pending;if(b!==null){c.shared.pending=null;var j=b,M=j.next;j.next=null,f===null?u=M:f.next=M,f=j;var ee=t.alternate;ee!==null&&(ee=ee.updateQueue,b=ee.lastBaseUpdate,b!==f&&(b===null?ee.firstBaseUpdate=M:b.next=M,ee.lastBaseUpdate=j))}if(u!==null){var te=c.baseState;f=0,ee=M=j=null,b=u;do{var J=b.lane,we=b.eventTime;if((a&J)===J){ee!==null&&(ee=ee.next={eventTime:we,lane:0,tag:b.tag,payload:b.payload,callback:b.callback,next:null});e:{var _e=t,Ee=b;switch(J=n,we=o,Ee.tag){case 1:if(_e=Ee.payload,typeof _e=="function"){te=_e.call(we,te,J);break e}te=_e;break e;case 3:_e.flags=_e.flags&-65537|128;case 0:if(_e=Ee.payload,J=typeof _e=="function"?_e.call(we,te,J):_e,J==null)break e;te=Q({},te,J);break e;case 2:Es=!0}}b.callback!==null&&b.lane!==0&&(t.flags|=64,J=c.effects,J===null?c.effects=[b]:J.push(b))}else we={eventTime:we,lane:J,tag:b.tag,payload:b.payload,callback:b.callback,next:null},ee===null?(M=ee=we,j=te):ee=ee.next=we,f|=J;if(b=b.next,b===null){if(b=c.shared.pending,b===null)break;J=b,b=J.next,J.next=null,c.lastBaseUpdate=J,c.shared.pending=null}}while(!0);if(ee===null&&(j=te),c.baseState=j,c.firstBaseUpdate=M,c.lastBaseUpdate=ee,n=c.shared.interleaved,n!==null){c=n;do f|=c.lane,c=c.next;while(c!==n)}else u===null&&(c.shared.lanes=0);io|=f,t.lanes=f,t.memoizedState=te}}function Tp(t,n,o){if(t=n.effects,n.effects=null,t!==null)for(n=0;n<t.length;n++){var a=t[n],c=a.callback;if(c!==null){if(a.callback=null,a=o,typeof c!="function")throw Error(i(191,c));c.call(a)}}}var Ai={},Pr=ks(Ai),Ti=ks(Ai),Pi=ks(Ai);function so(t){if(t===Ai)throw Error(i(174));return t}function Tc(t,n){switch(ft(Pi,n),ft(Ti,t),ft(Pr,Ai),t=n.nodeType,t){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:Wt(null,"");break;default:t=t===8?n.parentNode:n,n=t.namespaceURI||null,t=t.tagName,n=Wt(n,t)}gt(Pr),ft(Pr,n)}function Go(){gt(Pr),gt(Ti),gt(Pi)}function Pp(t){so(Pi.current);var n=so(Pr.current),o=Wt(n,t.type);n!==o&&(ft(Ti,t),ft(Pr,o))}function Pc(t){Ti.current===t&&(gt(Pr),gt(Ti))}var _t=ks(0);function Ua(t){for(var n=t;n!==null;){if(n.tag===13){var o=n.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Mc=[];function zc(){for(var t=0;t<Mc.length;t++)Mc[t]._workInProgressVersionPrimary=null;Mc.length=0}var Wa=ue.ReactCurrentDispatcher,Lc=ue.ReactCurrentBatchConfig,oo=0,Et=null,qt=null,Xt=null,Va=!1,Mi=!1,zi=0,Yg=0;function hn(){throw Error(i(321))}function Oc(t,n){if(n===null)return!1;for(var o=0;o<n.length&&o<t.length;o++)if(!fr(t[o],n[o]))return!1;return!0}function Fc(t,n,o,a,c,u){if(oo=u,Et=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Wa.current=t===null||t.memoizedState===null?Zg:ex,t=o(a,c),Mi){u=0;do{if(Mi=!1,zi=0,25<=u)throw Error(i(301));u+=1,Xt=qt=null,n.updateQueue=null,Wa.current=tx,t=o(a,c)}while(Mi)}if(Wa.current=Ka,n=qt!==null&&qt.next!==null,oo=0,Xt=qt=Et=null,Va=!1,n)throw Error(i(300));return t}function Dc(){var t=zi!==0;return zi=0,t}function Mr(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Xt===null?Et.memoizedState=Xt=t:Xt=Xt.next=t,Xt}function tr(){if(qt===null){var t=Et.alternate;t=t!==null?t.memoizedState:null}else t=qt.next;var n=Xt===null?Et.memoizedState:Xt.next;if(n!==null)Xt=n,qt=t;else{if(t===null)throw Error(i(310));qt=t,t={memoizedState:qt.memoizedState,baseState:qt.baseState,baseQueue:qt.baseQueue,queue:qt.queue,next:null},Xt===null?Et.memoizedState=Xt=t:Xt=Xt.next=t}return Xt}function Li(t,n){return typeof n=="function"?n(t):n}function Bc(t){var n=tr(),o=n.queue;if(o===null)throw Error(i(311));o.lastRenderedReducer=t;var a=qt,c=a.baseQueue,u=o.pending;if(u!==null){if(c!==null){var f=c.next;c.next=u.next,u.next=f}a.baseQueue=c=u,o.pending=null}if(c!==null){u=c.next,a=a.baseState;var b=f=null,j=null,M=u;do{var ee=M.lane;if((oo&ee)===ee)j!==null&&(j=j.next={lane:0,action:M.action,hasEagerState:M.hasEagerState,eagerState:M.eagerState,next:null}),a=M.hasEagerState?M.eagerState:t(a,M.action);else{var te={lane:ee,action:M.action,hasEagerState:M.hasEagerState,eagerState:M.eagerState,next:null};j===null?(b=j=te,f=a):j=j.next=te,Et.lanes|=ee,io|=ee}M=M.next}while(M!==null&&M!==u);j===null?f=a:j.next=b,fr(a,n.memoizedState)||(In=!0),n.memoizedState=a,n.baseState=f,n.baseQueue=j,o.lastRenderedState=a}if(t=o.interleaved,t!==null){c=t;do u=c.lane,Et.lanes|=u,io|=u,c=c.next;while(c!==t)}else c===null&&(o.lanes=0);return[n.memoizedState,o.dispatch]}function Hc(t){var n=tr(),o=n.queue;if(o===null)throw Error(i(311));o.lastRenderedReducer=t;var a=o.dispatch,c=o.pending,u=n.memoizedState;if(c!==null){o.pending=null;var f=c=c.next;do u=t(u,f.action),f=f.next;while(f!==c);fr(u,n.memoizedState)||(In=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),o.lastRenderedState=u}return[u,a]}function Mp(){}function zp(t,n){var o=Et,a=tr(),c=n(),u=!fr(a.memoizedState,c);if(u&&(a.memoizedState=c,In=!0),a=a.queue,Uc(Fp.bind(null,o,a,t),[t]),a.getSnapshot!==n||u||Xt!==null&&Xt.memoizedState.tag&1){if(o.flags|=2048,Oi(9,Op.bind(null,o,a,c,n),void 0,null),Jt===null)throw Error(i(349));(oo&30)!==0||Lp(o,n,c)}return c}function Lp(t,n,o){t.flags|=16384,t={getSnapshot:n,value:o},n=Et.updateQueue,n===null?(n={lastEffect:null,stores:null},Et.updateQueue=n,n.stores=[t]):(o=n.stores,o===null?n.stores=[t]:o.push(t))}function Op(t,n,o,a){n.value=o,n.getSnapshot=a,Dp(n)&&Bp(t)}function Fp(t,n,o){return o(function(){Dp(n)&&Bp(t)})}function Dp(t){var n=t.getSnapshot;t=t.value;try{var o=n();return!fr(t,o)}catch{return!0}}function Bp(t){var n=es(t,1);n!==null&&yr(n,t,1,-1)}function Hp(t){var n=Mr();return typeof t=="function"&&(t=t()),n.memoizedState=n.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Li,lastRenderedState:t},n.queue=t,t=t.dispatch=Jg.bind(null,Et,t),[n.memoizedState,t]}function Oi(t,n,o,a){return t={tag:t,create:n,destroy:o,deps:a,next:null},n=Et.updateQueue,n===null?(n={lastEffect:null,stores:null},Et.updateQueue=n,n.lastEffect=t.next=t):(o=n.lastEffect,o===null?n.lastEffect=t.next=t:(a=o.next,o.next=t,t.next=a,n.lastEffect=t)),t}function Up(){return tr().memoizedState}function Ga(t,n,o,a){var c=Mr();Et.flags|=t,c.memoizedState=Oi(1|n,o,void 0,a===void 0?null:a)}function qa(t,n,o,a){var c=tr();a=a===void 0?null:a;var u=void 0;if(qt!==null){var f=qt.memoizedState;if(u=f.destroy,a!==null&&Oc(a,f.deps)){c.memoizedState=Oi(n,o,u,a);return}}Et.flags|=t,c.memoizedState=Oi(1|n,o,u,a)}function Wp(t,n){return Ga(8390656,8,t,n)}function Uc(t,n){return qa(2048,8,t,n)}function Vp(t,n){return qa(4,2,t,n)}function Gp(t,n){return qa(4,4,t,n)}function qp(t,n){if(typeof n=="function")return t=t(),n(t),function(){n(null)};if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Kp(t,n,o){return o=o!=null?o.concat([t]):null,qa(4,4,qp.bind(null,n,t),o)}function Wc(){}function Yp(t,n){var o=tr();n=n===void 0?null:n;var a=o.memoizedState;return a!==null&&n!==null&&Oc(n,a[1])?a[0]:(o.memoizedState=[t,n],t)}function Qp(t,n){var o=tr();n=n===void 0?null:n;var a=o.memoizedState;return a!==null&&n!==null&&Oc(n,a[1])?a[0]:(t=t(),o.memoizedState=[t,n],t)}function Xp(t,n,o){return(oo&21)===0?(t.baseState&&(t.baseState=!1,In=!0),t.memoizedState=o):(fr(o,n)||(o=On(),Et.lanes|=o,io|=o,t.baseState=!0),n)}function Qg(t,n){var o=Ve;Ve=o!==0&&4>o?o:4,t(!0);var a=Lc.transition;Lc.transition={};try{t(!1),n()}finally{Ve=o,Lc.transition=a}}function Jp(){return tr().memoizedState}function Xg(t,n,o){var a=As(t);if(o={lane:a,action:o,hasEagerState:!1,eagerState:null,next:null},Zp(t))ef(n,o);else if(o=Rp(t,n,o,a),o!==null){var c=jn();yr(o,t,a,c),tf(o,n,a)}}function Jg(t,n,o){var a=As(t),c={lane:a,action:o,hasEagerState:!1,eagerState:null,next:null};if(Zp(t))ef(n,c);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var f=n.lastRenderedState,b=u(f,o);if(c.hasEagerState=!0,c.eagerState=b,fr(b,f)){var j=n.interleaved;j===null?(c.next=c,Ic(n)):(c.next=j.next,j.next=c),n.interleaved=c;return}}catch{}finally{}o=Rp(t,n,c,a),o!==null&&(c=jn(),yr(o,t,a,c),tf(o,n,a))}}function Zp(t){var n=t.alternate;return t===Et||n!==null&&n===Et}function ef(t,n){Mi=Va=!0;var o=t.pending;o===null?n.next=n:(n.next=o.next,o.next=n),t.pending=n}function tf(t,n,o){if((o&4194240)!==0){var a=n.lanes;a&=t.pendingLanes,o|=a,n.lanes=o,$r(t,o)}}var Ka={readContext:er,useCallback:hn,useContext:hn,useEffect:hn,useImperativeHandle:hn,useInsertionEffect:hn,useLayoutEffect:hn,useMemo:hn,useReducer:hn,useRef:hn,useState:hn,useDebugValue:hn,useDeferredValue:hn,useTransition:hn,useMutableSource:hn,useSyncExternalStore:hn,useId:hn,unstable_isNewReconciler:!1},Zg={readContext:er,useCallback:function(t,n){return Mr().memoizedState=[t,n===void 0?null:n],t},useContext:er,useEffect:Wp,useImperativeHandle:function(t,n,o){return o=o!=null?o.concat([t]):null,Ga(4194308,4,qp.bind(null,n,t),o)},useLayoutEffect:function(t,n){return Ga(4194308,4,t,n)},useInsertionEffect:function(t,n){return Ga(4,2,t,n)},useMemo:function(t,n){var o=Mr();return n=n===void 0?null:n,t=t(),o.memoizedState=[t,n],t},useReducer:function(t,n,o){var a=Mr();return n=o!==void 0?o(n):n,a.memoizedState=a.baseState=n,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},a.queue=t,t=t.dispatch=Xg.bind(null,Et,t),[a.memoizedState,t]},useRef:function(t){var n=Mr();return t={current:t},n.memoizedState=t},useState:Hp,useDebugValue:Wc,useDeferredValue:function(t){return Mr().memoizedState=t},useTransition:function(){var t=Hp(!1),n=t[0];return t=Qg.bind(null,t[1]),Mr().memoizedState=t,[n,t]},useMutableSource:function(){},useSyncExternalStore:function(t,n,o){var a=Et,c=Mr();if(wt){if(o===void 0)throw Error(i(407));o=o()}else{if(o=n(),Jt===null)throw Error(i(349));(oo&30)!==0||Lp(a,n,o)}c.memoizedState=o;var u={value:o,getSnapshot:n};return c.queue=u,Wp(Fp.bind(null,a,u,t),[t]),a.flags|=2048,Oi(9,Op.bind(null,a,u,o,n),void 0,null),o},useId:function(){var t=Mr(),n=Jt.identifierPrefix;if(wt){var o=Zr,a=Jr;o=(a&~(1<<32-wn(a)-1)).toString(32)+o,n=":"+n+"R"+o,o=zi++,0<o&&(n+="H"+o.toString(32)),n+=":"}else o=Yg++,n=":"+n+"r"+o.toString(32)+":";return t.memoizedState=n},unstable_isNewReconciler:!1},ex={readContext:er,useCallback:Yp,useContext:er,useEffect:Uc,useImperativeHandle:Kp,useInsertionEffect:Vp,useLayoutEffect:Gp,useMemo:Qp,useReducer:Bc,useRef:Up,useState:function(){return Bc(Li)},useDebugValue:Wc,useDeferredValue:function(t){var n=tr();return Xp(n,qt.memoizedState,t)},useTransition:function(){var t=Bc(Li)[0],n=tr().memoizedState;return[t,n]},useMutableSource:Mp,useSyncExternalStore:zp,useId:Jp,unstable_isNewReconciler:!1},tx={readContext:er,useCallback:Yp,useContext:er,useEffect:Uc,useImperativeHandle:Kp,useInsertionEffect:Vp,useLayoutEffect:Gp,useMemo:Qp,useReducer:Hc,useRef:Up,useState:function(){return Hc(Li)},useDebugValue:Wc,useDeferredValue:function(t){var n=tr();return qt===null?n.memoizedState=t:Xp(n,qt.memoizedState,t)},useTransition:function(){var t=Hc(Li)[0],n=tr().memoizedState;return[t,n]},useMutableSource:Mp,useSyncExternalStore:zp,useId:Jp,unstable_isNewReconciler:!1};function mr(t,n){if(t&&t.defaultProps){n=Q({},n),t=t.defaultProps;for(var o in t)n[o]===void 0&&(n[o]=t[o]);return n}return n}function Vc(t,n,o,a){n=t.memoizedState,o=o(a,n),o=o==null?n:Q({},n,o),t.memoizedState=o,t.lanes===0&&(t.updateQueue.baseState=o)}var Ya={isMounted:function(t){return(t=t._reactInternals)?Z(t)===t:!1},enqueueSetState:function(t,n,o){t=t._reactInternals;var a=jn(),c=As(t),u=ts(a,c);u.payload=n,o!=null&&(u.callback=o),n=Cs(t,u,c),n!==null&&(yr(n,t,c,a),Ba(n,t,c))},enqueueReplaceState:function(t,n,o){t=t._reactInternals;var a=jn(),c=As(t),u=ts(a,c);u.tag=1,u.payload=n,o!=null&&(u.callback=o),n=Cs(t,u,c),n!==null&&(yr(n,t,c,a),Ba(n,t,c))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var o=jn(),a=As(t),c=ts(o,a);c.tag=2,n!=null&&(c.callback=n),n=Cs(t,c,a),n!==null&&(yr(n,t,a,o),Ba(n,t,a))}};function nf(t,n,o,a,c,u,f){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,u,f):n.prototype&&n.prototype.isPureReactComponent?!ki(o,a)||!ki(c,u):!0}function rf(t,n,o){var a=!1,c=Ns,u=n.contextType;return typeof u=="object"&&u!==null?u=er(u):(c=Rn(n)?eo:fn.current,a=n.contextTypes,u=(a=a!=null)?Fo(t,c):Ns),n=new n(o,u),t.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Ya,t.stateNode=n,n._reactInternals=t,a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=c,t.__reactInternalMemoizedMaskedChildContext=u),n}function sf(t,n,o,a){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(o,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(o,a),n.state!==t&&Ya.enqueueReplaceState(n,n.state,null)}function Gc(t,n,o,a){var c=t.stateNode;c.props=o,c.state=t.memoizedState,c.refs={},Ac(t);var u=n.contextType;typeof u=="object"&&u!==null?c.context=er(u):(u=Rn(n)?eo:fn.current,c.context=Fo(t,u)),c.state=t.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(Vc(t,n,u,o),c.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(n=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),n!==c.state&&Ya.enqueueReplaceState(c,c.state,null),Ha(t,o,c,a),c.state=t.memoizedState),typeof c.componentDidMount=="function"&&(t.flags|=4194308)}function qo(t,n){try{var o="",a=n;do o+=Me(a),a=a.return;while(a);var c=o}catch(u){c=`
Error generating stack: `+u.message+`
`+u.stack}return{value:t,source:n,stack:c,digest:null}}function qc(t,n,o){return{value:t,source:null,stack:o??null,digest:n??null}}function Kc(t,n){try{console.error(n.value)}catch(o){setTimeout(function(){throw o})}}var nx=typeof WeakMap=="function"?WeakMap:Map;function of(t,n,o){o=ts(-1,o),o.tag=3,o.payload={element:null};var a=n.value;return o.callback=function(){nl||(nl=!0,cu=a),Kc(t,n)},o}function af(t,n,o){o=ts(-1,o),o.tag=3;var a=t.type.getDerivedStateFromError;if(typeof a=="function"){var c=n.value;o.payload=function(){return a(c)},o.callback=function(){Kc(t,n)}}var u=t.stateNode;return u!==null&&typeof u.componentDidCatch=="function"&&(o.callback=function(){Kc(t,n),typeof a!="function"&&(Rs===null?Rs=new Set([this]):Rs.add(this));var f=n.stack;this.componentDidCatch(n.value,{componentStack:f!==null?f:""})}),o}function lf(t,n,o){var a=t.pingCache;if(a===null){a=t.pingCache=new nx;var c=new Set;a.set(n,c)}else c=a.get(n),c===void 0&&(c=new Set,a.set(n,c));c.has(o)||(c.add(o),t=gx.bind(null,t,n,o),n.then(t,t))}function cf(t){do{var n;if((n=t.tag===13)&&(n=t.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return t;t=t.return}while(t!==null);return null}function uf(t,n,o,a,c){return(t.mode&1)===0?(t===n?t.flags|=65536:(t.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(n=ts(-1,1),n.tag=2,Cs(o,n,1))),o.lanes|=1),t):(t.flags|=65536,t.lanes=c,t)}var rx=ue.ReactCurrentOwner,In=!1;function Sn(t,n,o,a){n.child=t===null?$p(n,null,o,a):Uo(n,t.child,o,a)}function df(t,n,o,a,c){o=o.render;var u=n.ref;return Vo(n,c),a=Fc(t,n,o,a,u,c),o=Dc(),t!==null&&!In?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,ns(t,n,c)):(wt&&o&&Sc(n),n.flags|=1,Sn(t,n,a,c),n.child)}function pf(t,n,o,a,c){if(t===null){var u=o.type;return typeof u=="function"&&!gu(u)&&u.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(n.tag=15,n.type=u,ff(t,n,u,a,c)):(t=ll(o.type,null,a,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,(t.lanes&c)===0){var f=u.memoizedProps;if(o=o.compare,o=o!==null?o:ki,o(f,a)&&t.ref===n.ref)return ns(t,n,c)}return n.flags|=1,t=Ps(u,a),t.ref=n.ref,t.return=n,n.child=t}function ff(t,n,o,a,c){if(t!==null){var u=t.memoizedProps;if(ki(u,a)&&t.ref===n.ref)if(In=!1,n.pendingProps=a=u,(t.lanes&c)!==0)(t.flags&131072)!==0&&(In=!0);else return n.lanes=t.lanes,ns(t,n,c)}return Yc(t,n,o,a,c)}function hf(t,n,o){var a=n.pendingProps,c=a.children,u=t!==null?t.memoizedState:null;if(a.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},ft(Yo,Hn),Hn|=o;else{if((o&1073741824)===0)return t=u!==null?u.baseLanes|o:o,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:t,cachePool:null,transitions:null},n.updateQueue=null,ft(Yo,Hn),Hn|=t,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},a=u!==null?u.baseLanes:o,ft(Yo,Hn),Hn|=a}else u!==null?(a=u.baseLanes|o,n.memoizedState=null):a=o,ft(Yo,Hn),Hn|=a;return Sn(t,n,c,o),n.child}function mf(t,n){var o=n.ref;(t===null&&o!==null||t!==null&&t.ref!==o)&&(n.flags|=512,n.flags|=2097152)}function Yc(t,n,o,a,c){var u=Rn(o)?eo:fn.current;return u=Fo(n,u),Vo(n,c),o=Fc(t,n,o,a,u,c),a=Dc(),t!==null&&!In?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,ns(t,n,c)):(wt&&a&&Sc(n),n.flags|=1,Sn(t,n,o,c),n.child)}function gf(t,n,o,a,c){if(Rn(o)){var u=!0;Ta(n)}else u=!1;if(Vo(n,c),n.stateNode===null)Xa(t,n),rf(n,o,a),Gc(n,o,a,c),a=!0;else if(t===null){var f=n.stateNode,b=n.memoizedProps;f.props=b;var j=f.context,M=o.contextType;typeof M=="object"&&M!==null?M=er(M):(M=Rn(o)?eo:fn.current,M=Fo(n,M));var ee=o.getDerivedStateFromProps,te=typeof ee=="function"||typeof f.getSnapshotBeforeUpdate=="function";te||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b!==a||j!==M)&&sf(n,f,a,M),Es=!1;var J=n.memoizedState;f.state=J,Ha(n,a,f,c),j=n.memoizedState,b!==a||J!==j||$n.current||Es?(typeof ee=="function"&&(Vc(n,o,ee,a),j=n.memoizedState),(b=Es||nf(n,o,b,a,J,j,M))?(te||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=j),f.props=a,f.state=j,f.context=M,a=b):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{f=n.stateNode,Ip(t,n),b=n.memoizedProps,M=n.type===n.elementType?b:mr(n.type,b),f.props=M,te=n.pendingProps,J=f.context,j=o.contextType,typeof j=="object"&&j!==null?j=er(j):(j=Rn(o)?eo:fn.current,j=Fo(n,j));var we=o.getDerivedStateFromProps;(ee=typeof we=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b!==te||J!==j)&&sf(n,f,a,j),Es=!1,J=n.memoizedState,f.state=J,Ha(n,a,f,c);var _e=n.memoizedState;b!==te||J!==_e||$n.current||Es?(typeof we=="function"&&(Vc(n,o,we,a),_e=n.memoizedState),(M=Es||nf(n,o,M,a,J,_e,j)||!1)?(ee||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(a,_e,j),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(a,_e,j)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||b===t.memoizedProps&&J===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||b===t.memoizedProps&&J===t.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=_e),f.props=a,f.state=_e,f.context=j,a=M):(typeof f.componentDidUpdate!="function"||b===t.memoizedProps&&J===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||b===t.memoizedProps&&J===t.memoizedState||(n.flags|=1024),a=!1)}return Qc(t,n,o,a,u,c)}function Qc(t,n,o,a,c,u){mf(t,n);var f=(n.flags&128)!==0;if(!a&&!f)return c&&vp(n,o,!1),ns(t,n,u);a=n.stateNode,rx.current=n;var b=f&&typeof o.getDerivedStateFromError!="function"?null:a.render();return n.flags|=1,t!==null&&f?(n.child=Uo(n,t.child,null,u),n.child=Uo(n,null,b,u)):Sn(t,n,b,u),n.memoizedState=a.state,c&&vp(n,o,!0),n.child}function xf(t){var n=t.stateNode;n.pendingContext?yp(t,n.pendingContext,n.pendingContext!==n.context):n.context&&yp(t,n.context,!1),Tc(t,n.containerInfo)}function yf(t,n,o,a,c){return Ho(),_c(c),n.flags|=256,Sn(t,n,o,a),n.child}var Xc={dehydrated:null,treeContext:null,retryLane:0};function Jc(t){return{baseLanes:t,cachePool:null,transitions:null}}function bf(t,n,o){var a=n.pendingProps,c=_t.current,u=!1,f=(n.flags&128)!==0,b;if((b=f)||(b=t!==null&&t.memoizedState===null?!1:(c&2)!==0),b?(u=!0,n.flags&=-129):(t===null||t.memoizedState!==null)&&(c|=1),ft(_t,c&1),t===null)return Nc(n),t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((n.mode&1)===0?n.lanes=1:t.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(f=a.children,t=a.fallback,u?(a=n.mode,u=n.child,f={mode:"hidden",children:f},(a&1)===0&&u!==null?(u.childLanes=0,u.pendingProps=f):u=cl(f,a,0,null),t=uo(t,a,o,null),u.return=n,t.return=n,u.sibling=t,n.child=u,n.child.memoizedState=Jc(o),n.memoizedState=Xc,t):Zc(n,f));if(c=t.memoizedState,c!==null&&(b=c.dehydrated,b!==null))return sx(t,n,f,a,b,c,o);if(u){u=a.fallback,f=n.mode,c=t.child,b=c.sibling;var j={mode:"hidden",children:a.children};return(f&1)===0&&n.child!==c?(a=n.child,a.childLanes=0,a.pendingProps=j,n.deletions=null):(a=Ps(c,j),a.subtreeFlags=c.subtreeFlags&14680064),b!==null?u=Ps(b,u):(u=uo(u,f,o,null),u.flags|=2),u.return=n,a.return=n,a.sibling=u,n.child=a,a=u,u=n.child,f=t.child.memoizedState,f=f===null?Jc(o):{baseLanes:f.baseLanes|o,cachePool:null,transitions:f.transitions},u.memoizedState=f,u.childLanes=t.childLanes&~o,n.memoizedState=Xc,a}return u=t.child,t=u.sibling,a=Ps(u,{mode:"visible",children:a.children}),(n.mode&1)===0&&(a.lanes=o),a.return=n,a.sibling=null,t!==null&&(o=n.deletions,o===null?(n.deletions=[t],n.flags|=16):o.push(t)),n.child=a,n.memoizedState=null,a}function Zc(t,n){return n=cl({mode:"visible",children:n},t.mode,0,null),n.return=t,t.child=n}function Qa(t,n,o,a){return a!==null&&_c(a),Uo(n,t.child,null,o),t=Zc(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function sx(t,n,o,a,c,u,f){if(o)return n.flags&256?(n.flags&=-257,a=qc(Error(i(422))),Qa(t,n,f,a)):n.memoizedState!==null?(n.child=t.child,n.flags|=128,null):(u=a.fallback,c=n.mode,a=cl({mode:"visible",children:a.children},c,0,null),u=uo(u,c,f,null),u.flags|=2,a.return=n,u.return=n,a.sibling=u,n.child=a,(n.mode&1)!==0&&Uo(n,t.child,null,f),n.child.memoizedState=Jc(f),n.memoizedState=Xc,u);if((n.mode&1)===0)return Qa(t,n,f,null);if(c.data==="$!"){if(a=c.nextSibling&&c.nextSibling.dataset,a)var b=a.dgst;return a=b,u=Error(i(419)),a=qc(u,a,void 0),Qa(t,n,f,a)}if(b=(f&t.childLanes)!==0,In||b){if(a=Jt,a!==null){switch(f&-f){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(a.suspendedLanes|f))!==0?0:c,c!==0&&c!==u.retryLane&&(u.retryLane=c,es(t,c),yr(a,t,c,-1))}return mu(),a=qc(Error(i(421))),Qa(t,n,f,a)}return c.data==="$?"?(n.flags|=128,n.child=t.child,n=xx.bind(null,t),c._reactRetry=n,null):(t=u.treeContext,Bn=js(c.nextSibling),Dn=n,wt=!0,hr=null,t!==null&&(Jn[Zn++]=Jr,Jn[Zn++]=Zr,Jn[Zn++]=to,Jr=t.id,Zr=t.overflow,to=n),n=Zc(n,a.children),n.flags|=4096,n)}function vf(t,n,o){t.lanes|=n;var a=t.alternate;a!==null&&(a.lanes|=n),Rc(t.return,n,o)}function eu(t,n,o,a,c){var u=t.memoizedState;u===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:o,tailMode:c}:(u.isBackwards=n,u.rendering=null,u.renderingStartTime=0,u.last=a,u.tail=o,u.tailMode=c)}function wf(t,n,o){var a=n.pendingProps,c=a.revealOrder,u=a.tail;if(Sn(t,n,a.children,o),a=_t.current,(a&2)!==0)a=a&1|2,n.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&vf(t,o,n);else if(t.tag===19)vf(t,o,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}a&=1}if(ft(_t,a),(n.mode&1)===0)n.memoizedState=null;else switch(c){case"forwards":for(o=n.child,c=null;o!==null;)t=o.alternate,t!==null&&Ua(t)===null&&(c=o),o=o.sibling;o=c,o===null?(c=n.child,n.child=null):(c=o.sibling,o.sibling=null),eu(n,!1,c,o,u);break;case"backwards":for(o=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&Ua(t)===null){n.child=c;break}t=c.sibling,c.sibling=o,o=c,c=t}eu(n,!0,o,null,u);break;case"together":eu(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Xa(t,n){(n.mode&1)===0&&t!==null&&(t.alternate=null,n.alternate=null,n.flags|=2)}function ns(t,n,o){if(t!==null&&(n.dependencies=t.dependencies),io|=n.lanes,(o&n.childLanes)===0)return null;if(t!==null&&n.child!==t.child)throw Error(i(153));if(n.child!==null){for(t=n.child,o=Ps(t,t.pendingProps),n.child=o,o.return=n;t.sibling!==null;)t=t.sibling,o=o.sibling=Ps(t,t.pendingProps),o.return=n;o.sibling=null}return n.child}function ox(t,n,o){switch(n.tag){case 3:xf(n),Ho();break;case 5:Pp(n);break;case 1:Rn(n.type)&&Ta(n);break;case 4:Tc(n,n.stateNode.containerInfo);break;case 10:var a=n.type._context,c=n.memoizedProps.value;ft(Fa,a._currentValue),a._currentValue=c;break;case 13:if(a=n.memoizedState,a!==null)return a.dehydrated!==null?(ft(_t,_t.current&1),n.flags|=128,null):(o&n.child.childLanes)!==0?bf(t,n,o):(ft(_t,_t.current&1),t=ns(t,n,o),t!==null?t.sibling:null);ft(_t,_t.current&1);break;case 19:if(a=(o&n.childLanes)!==0,(t.flags&128)!==0){if(a)return wf(t,n,o);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),ft(_t,_t.current),a)break;return null;case 22:case 23:return n.lanes=0,hf(t,n,o)}return ns(t,n,o)}var Sf,tu,jf,kf;Sf=function(t,n){for(var o=n.child;o!==null;){if(o.tag===5||o.tag===6)t.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===n)break;for(;o.sibling===null;){if(o.return===null||o.return===n)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},tu=function(){},jf=function(t,n,o,a){var c=t.memoizedProps;if(c!==a){t=n.stateNode,so(Pr.current);var u=null;switch(o){case"input":c=zt(t,c),a=zt(t,a),u=[];break;case"select":c=Q({},c,{value:void 0}),a=Q({},a,{value:void 0}),u=[];break;case"textarea":c=ln(t,c),a=ln(t,a),u=[];break;default:typeof c.onClick!="function"&&typeof a.onClick=="function"&&(t.onclick=Ra)}Vn(o,a);var f;o=null;for(M in c)if(!a.hasOwnProperty(M)&&c.hasOwnProperty(M)&&c[M]!=null)if(M==="style"){var b=c[M];for(f in b)b.hasOwnProperty(f)&&(o||(o={}),o[f]="")}else M!=="dangerouslySetInnerHTML"&&M!=="children"&&M!=="suppressContentEditableWarning"&&M!=="suppressHydrationWarning"&&M!=="autoFocus"&&(d.hasOwnProperty(M)?u||(u=[]):(u=u||[]).push(M,null));for(M in a){var j=a[M];if(b=c!=null?c[M]:void 0,a.hasOwnProperty(M)&&j!==b&&(j!=null||b!=null))if(M==="style")if(b){for(f in b)!b.hasOwnProperty(f)||j&&j.hasOwnProperty(f)||(o||(o={}),o[f]="");for(f in j)j.hasOwnProperty(f)&&b[f]!==j[f]&&(o||(o={}),o[f]=j[f])}else o||(u||(u=[]),u.push(M,o)),o=j;else M==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,b=b?b.__html:void 0,j!=null&&b!==j&&(u=u||[]).push(M,j)):M==="children"?typeof j!="string"&&typeof j!="number"||(u=u||[]).push(M,""+j):M!=="suppressContentEditableWarning"&&M!=="suppressHydrationWarning"&&(d.hasOwnProperty(M)?(j!=null&&M==="onScroll"&&mt("scroll",t),u||b===j||(u=[])):(u=u||[]).push(M,j))}o&&(u=u||[]).push("style",o);var M=u;(n.updateQueue=M)&&(n.flags|=4)}},kf=function(t,n,o,a){o!==a&&(n.flags|=4)};function Fi(t,n){if(!wt)switch(t.tailMode){case"hidden":n=t.tail;for(var o=null;n!==null;)n.alternate!==null&&(o=n),n=n.sibling;o===null?t.tail=null:o.sibling=null;break;case"collapsed":o=t.tail;for(var a=null;o!==null;)o.alternate!==null&&(a=o),o=o.sibling;a===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null}}function mn(t){var n=t.alternate!==null&&t.alternate.child===t.child,o=0,a=0;if(n)for(var c=t.child;c!==null;)o|=c.lanes|c.childLanes,a|=c.subtreeFlags&14680064,a|=c.flags&14680064,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)o|=c.lanes|c.childLanes,a|=c.subtreeFlags,a|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=a,t.childLanes=o,n}function ix(t,n,o){var a=n.pendingProps;switch(jc(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return mn(n),null;case 1:return Rn(n.type)&&Aa(),mn(n),null;case 3:return a=n.stateNode,Go(),gt($n),gt(fn),zc(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(La(n)?n.flags|=4:t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,hr!==null&&(pu(hr),hr=null))),tu(t,n),mn(n),null;case 5:Pc(n);var c=so(Pi.current);if(o=n.type,t!==null&&n.stateNode!=null)jf(t,n,o,a,c),t.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!a){if(n.stateNode===null)throw Error(i(166));return mn(n),null}if(t=so(Pr.current),La(n)){a=n.stateNode,o=n.type;var u=n.memoizedProps;switch(a[Tr]=n,a[$i]=u,t=(n.mode&1)!==0,o){case"dialog":mt("cancel",a),mt("close",a);break;case"iframe":case"object":case"embed":mt("load",a);break;case"video":case"audio":for(c=0;c<_i.length;c++)mt(_i[c],a);break;case"source":mt("error",a);break;case"img":case"image":case"link":mt("error",a),mt("load",a);break;case"details":mt("toggle",a);break;case"input":It(a,u),mt("invalid",a);break;case"select":a._wrapperState={wasMultiple:!!u.multiple},mt("invalid",a);break;case"textarea":rt(a,u),mt("invalid",a)}Vn(o,u),c=null;for(var f in u)if(u.hasOwnProperty(f)){var b=u[f];f==="children"?typeof b=="string"?a.textContent!==b&&(u.suppressHydrationWarning!==!0&&$a(a.textContent,b,t),c=["children",b]):typeof b=="number"&&a.textContent!==""+b&&(u.suppressHydrationWarning!==!0&&$a(a.textContent,b,t),c=["children",""+b]):d.hasOwnProperty(f)&&b!=null&&f==="onScroll"&&mt("scroll",a)}switch(o){case"input":Ke(a),an(a,u,!0);break;case"textarea":Ke(a),Ye(a);break;case"select":case"option":break;default:typeof u.onClick=="function"&&(a.onclick=Ra)}a=c,n.updateQueue=a,a!==null&&(n.flags|=4)}else{f=c.nodeType===9?c:c.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=tn(o)),t==="http://www.w3.org/1999/xhtml"?o==="script"?(t=f.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof a.is=="string"?t=f.createElement(o,{is:a.is}):(t=f.createElement(o),o==="select"&&(f=t,a.multiple?f.multiple=!0:a.size&&(f.size=a.size))):t=f.createElementNS(t,o),t[Tr]=n,t[$i]=a,Sf(t,n,!1,!1),n.stateNode=t;e:{switch(f=Nr(o,a),o){case"dialog":mt("cancel",t),mt("close",t),c=a;break;case"iframe":case"object":case"embed":mt("load",t),c=a;break;case"video":case"audio":for(c=0;c<_i.length;c++)mt(_i[c],t);c=a;break;case"source":mt("error",t),c=a;break;case"img":case"image":case"link":mt("error",t),mt("load",t),c=a;break;case"details":mt("toggle",t),c=a;break;case"input":It(t,a),c=zt(t,a),mt("invalid",t);break;case"option":c=a;break;case"select":t._wrapperState={wasMultiple:!!a.multiple},c=Q({},a,{value:void 0}),mt("invalid",t);break;case"textarea":rt(t,a),c=ln(t,a),mt("invalid",t);break;default:c=a}Vn(o,c),b=c;for(u in b)if(b.hasOwnProperty(u)){var j=b[u];u==="style"?kr(t,j):u==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,j!=null&&Qt(t,j)):u==="children"?typeof j=="string"?(o!=="textarea"||j!=="")&&Ot(t,j):typeof j=="number"&&Ot(t,""+j):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(d.hasOwnProperty(u)?j!=null&&u==="onScroll"&&mt("scroll",t):j!=null&&R(t,u,j,f))}switch(o){case"input":Ke(t),an(t,a,!1);break;case"textarea":Ke(t),Ye(t);break;case"option":a.value!=null&&t.setAttribute("value",""+le(a.value));break;case"select":t.multiple=!!a.multiple,u=a.value,u!=null?Lt(t,!!a.multiple,u,!1):a.defaultValue!=null&&Lt(t,!!a.multiple,a.defaultValue,!0);break;default:typeof c.onClick=="function"&&(t.onclick=Ra)}switch(o){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}}a&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return mn(n),null;case 6:if(t&&n.stateNode!=null)kf(t,n,t.memoizedProps,a);else{if(typeof a!="string"&&n.stateNode===null)throw Error(i(166));if(o=so(Pi.current),so(Pr.current),La(n)){if(a=n.stateNode,o=n.memoizedProps,a[Tr]=n,(u=a.nodeValue!==o)&&(t=Dn,t!==null))switch(t.tag){case 3:$a(a.nodeValue,o,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&$a(a.nodeValue,o,(t.mode&1)!==0)}u&&(n.flags|=4)}else a=(o.nodeType===9?o:o.ownerDocument).createTextNode(a),a[Tr]=n,n.stateNode=a}return mn(n),null;case 13:if(gt(_t),a=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(wt&&Bn!==null&&(n.mode&1)!==0&&(n.flags&128)===0)_p(),Ho(),n.flags|=98560,u=!1;else if(u=La(n),a!==null&&a.dehydrated!==null){if(t===null){if(!u)throw Error(i(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(i(317));u[Tr]=n}else Ho(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;mn(n),u=!1}else hr!==null&&(pu(hr),hr=null),u=!0;if(!u)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=o,n):(a=a!==null,a!==(t!==null&&t.memoizedState!==null)&&a&&(n.child.flags|=8192,(n.mode&1)!==0&&(t===null||(_t.current&1)!==0?Kt===0&&(Kt=3):mu())),n.updateQueue!==null&&(n.flags|=4),mn(n),null);case 4:return Go(),tu(t,n),t===null&&Ei(n.stateNode.containerInfo),mn(n),null;case 10:return $c(n.type._context),mn(n),null;case 17:return Rn(n.type)&&Aa(),mn(n),null;case 19:if(gt(_t),u=n.memoizedState,u===null)return mn(n),null;if(a=(n.flags&128)!==0,f=u.rendering,f===null)if(a)Fi(u,!1);else{if(Kt!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=Ua(t),f!==null){for(n.flags|=128,Fi(u,!1),a=f.updateQueue,a!==null&&(n.updateQueue=a,n.flags|=4),n.subtreeFlags=0,a=o,o=n.child;o!==null;)u=o,t=a,u.flags&=14680066,f=u.alternate,f===null?(u.childLanes=0,u.lanes=t,u.child=null,u.subtreeFlags=0,u.memoizedProps=null,u.memoizedState=null,u.updateQueue=null,u.dependencies=null,u.stateNode=null):(u.childLanes=f.childLanes,u.lanes=f.lanes,u.child=f.child,u.subtreeFlags=0,u.deletions=null,u.memoizedProps=f.memoizedProps,u.memoizedState=f.memoizedState,u.updateQueue=f.updateQueue,u.type=f.type,t=f.dependencies,u.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),o=o.sibling;return ft(_t,_t.current&1|2),n.child}t=t.sibling}u.tail!==null&&ht()>Qo&&(n.flags|=128,a=!0,Fi(u,!1),n.lanes=4194304)}else{if(!a)if(t=Ua(f),t!==null){if(n.flags|=128,a=!0,o=t.updateQueue,o!==null&&(n.updateQueue=o,n.flags|=4),Fi(u,!0),u.tail===null&&u.tailMode==="hidden"&&!f.alternate&&!wt)return mn(n),null}else 2*ht()-u.renderingStartTime>Qo&&o!==1073741824&&(n.flags|=128,a=!0,Fi(u,!1),n.lanes=4194304);u.isBackwards?(f.sibling=n.child,n.child=f):(o=u.last,o!==null?o.sibling=f:n.child=f,u.last=f)}return u.tail!==null?(n=u.tail,u.rendering=n,u.tail=n.sibling,u.renderingStartTime=ht(),n.sibling=null,o=_t.current,ft(_t,a?o&1|2:o&1),n):(mn(n),null);case 22:case 23:return hu(),a=n.memoizedState!==null,t!==null&&t.memoizedState!==null!==a&&(n.flags|=8192),a&&(n.mode&1)!==0?(Hn&1073741824)!==0&&(mn(n),n.subtreeFlags&6&&(n.flags|=8192)):mn(n),null;case 24:return null;case 25:return null}throw Error(i(156,n.tag))}function ax(t,n){switch(jc(n),n.tag){case 1:return Rn(n.type)&&Aa(),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Go(),gt($n),gt(fn),zc(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 5:return Pc(n),null;case 13:if(gt(_t),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(i(340));Ho()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return gt(_t),null;case 4:return Go(),null;case 10:return $c(n.type._context),null;case 22:case 23:return hu(),null;case 24:return null;default:return null}}var Ja=!1,gn=!1,lx=typeof WeakSet=="function"?WeakSet:Set,Ne=null;function Ko(t,n){var o=t.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(a){Rt(t,n,a)}else o.current=null}function nu(t,n,o){try{o()}catch(a){Rt(t,n,a)}}var Nf=!1;function cx(t,n){if(hc=Nt,t=np(),ic(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var a=o.getSelection&&o.getSelection();if(a&&a.rangeCount!==0){o=a.anchorNode;var c=a.anchorOffset,u=a.focusNode;a=a.focusOffset;try{o.nodeType,u.nodeType}catch{o=null;break e}var f=0,b=-1,j=-1,M=0,ee=0,te=t,J=null;t:for(;;){for(var we;te!==o||c!==0&&te.nodeType!==3||(b=f+c),te!==u||a!==0&&te.nodeType!==3||(j=f+a),te.nodeType===3&&(f+=te.nodeValue.length),(we=te.firstChild)!==null;)J=te,te=we;for(;;){if(te===t)break t;if(J===o&&++M===c&&(b=f),J===u&&++ee===a&&(j=f),(we=te.nextSibling)!==null)break;te=J,J=te.parentNode}te=we}o=b===-1||j===-1?null:{start:b,end:j}}else o=null}o=o||{start:0,end:0}}else o=null;for(mc={focusedElem:t,selectionRange:o},Nt=!1,Ne=n;Ne!==null;)if(n=Ne,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,Ne=t;else for(;Ne!==null;){n=Ne;try{var _e=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(_e!==null){var Ee=_e.memoizedProps,Mt=_e.memoizedState,$=n.stateNode,N=$.getSnapshotBeforeUpdate(n.elementType===n.type?Ee:mr(n.type,Ee),Mt);$.__reactInternalSnapshotBeforeUpdate=N}break;case 3:var T=n.stateNode.containerInfo;T.nodeType===1?T.textContent="":T.nodeType===9&&T.documentElement&&T.removeChild(T.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(i(163))}}catch(ae){Rt(n,n.return,ae)}if(t=n.sibling,t!==null){t.return=n.return,Ne=t;break}Ne=n.return}return _e=Nf,Nf=!1,_e}function Di(t,n,o){var a=n.updateQueue;if(a=a!==null?a.lastEffect:null,a!==null){var c=a=a.next;do{if((c.tag&t)===t){var u=c.destroy;c.destroy=void 0,u!==void 0&&nu(n,o,u)}c=c.next}while(c!==a)}}function Za(t,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var o=n=n.next;do{if((o.tag&t)===t){var a=o.create;o.destroy=a()}o=o.next}while(o!==n)}}function ru(t){var n=t.ref;if(n!==null){var o=t.stateNode;switch(t.tag){case 5:t=o;break;default:t=o}typeof n=="function"?n(t):n.current=t}}function _f(t){var n=t.alternate;n!==null&&(t.alternate=null,_f(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&(delete n[Tr],delete n[$i],delete n[bc],delete n[Vg],delete n[Gg])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Ef(t){return t.tag===5||t.tag===3||t.tag===4}function Cf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Ef(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function su(t,n,o){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?o.nodeType===8?o.parentNode.insertBefore(t,n):o.insertBefore(t,n):(o.nodeType===8?(n=o.parentNode,n.insertBefore(t,o)):(n=o,n.appendChild(t)),o=o._reactRootContainer,o!=null||n.onclick!==null||(n.onclick=Ra));else if(a!==4&&(t=t.child,t!==null))for(su(t,n,o),t=t.sibling;t!==null;)su(t,n,o),t=t.sibling}function ou(t,n,o){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?o.insertBefore(t,n):o.appendChild(t);else if(a!==4&&(t=t.child,t!==null))for(ou(t,n,o),t=t.sibling;t!==null;)ou(t,n,o),t=t.sibling}var sn=null,gr=!1;function $s(t,n,o){for(o=o.child;o!==null;)$f(t,n,o),o=o.sibling}function $f(t,n,o){if(Gt&&typeof Gt.onCommitFiberUnmount=="function")try{Gt.onCommitFiberUnmount(fs,o)}catch{}switch(o.tag){case 5:gn||Ko(o,n);case 6:var a=sn,c=gr;sn=null,$s(t,n,o),sn=a,gr=c,sn!==null&&(gr?(t=sn,o=o.stateNode,t.nodeType===8?t.parentNode.removeChild(o):t.removeChild(o)):sn.removeChild(o.stateNode));break;case 18:sn!==null&&(gr?(t=sn,o=o.stateNode,t.nodeType===8?yc(t.parentNode,o):t.nodeType===1&&yc(t,o),Ir(t)):yc(sn,o.stateNode));break;case 4:a=sn,c=gr,sn=o.stateNode.containerInfo,gr=!0,$s(t,n,o),sn=a,gr=c;break;case 0:case 11:case 14:case 15:if(!gn&&(a=o.updateQueue,a!==null&&(a=a.lastEffect,a!==null))){c=a=a.next;do{var u=c,f=u.destroy;u=u.tag,f!==void 0&&((u&2)!==0||(u&4)!==0)&&nu(o,n,f),c=c.next}while(c!==a)}$s(t,n,o);break;case 1:if(!gn&&(Ko(o,n),a=o.stateNode,typeof a.componentWillUnmount=="function"))try{a.props=o.memoizedProps,a.state=o.memoizedState,a.componentWillUnmount()}catch(b){Rt(o,n,b)}$s(t,n,o);break;case 21:$s(t,n,o);break;case 22:o.mode&1?(gn=(a=gn)||o.memoizedState!==null,$s(t,n,o),gn=a):$s(t,n,o);break;default:$s(t,n,o)}}function Rf(t){var n=t.updateQueue;if(n!==null){t.updateQueue=null;var o=t.stateNode;o===null&&(o=t.stateNode=new lx),n.forEach(function(a){var c=yx.bind(null,t,a);o.has(a)||(o.add(a),a.then(c,c))})}}function xr(t,n){var o=n.deletions;if(o!==null)for(var a=0;a<o.length;a++){var c=o[a];try{var u=t,f=n,b=f;e:for(;b!==null;){switch(b.tag){case 5:sn=b.stateNode,gr=!1;break e;case 3:sn=b.stateNode.containerInfo,gr=!0;break e;case 4:sn=b.stateNode.containerInfo,gr=!0;break e}b=b.return}if(sn===null)throw Error(i(160));$f(u,f,c),sn=null,gr=!1;var j=c.alternate;j!==null&&(j.return=null),c.return=null}catch(M){Rt(c,n,M)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)If(n,t),n=n.sibling}function If(t,n){var o=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(xr(n,t),zr(t),a&4){try{Di(3,t,t.return),Za(3,t)}catch(Ee){Rt(t,t.return,Ee)}try{Di(5,t,t.return)}catch(Ee){Rt(t,t.return,Ee)}}break;case 1:xr(n,t),zr(t),a&512&&o!==null&&Ko(o,o.return);break;case 5:if(xr(n,t),zr(t),a&512&&o!==null&&Ko(o,o.return),t.flags&32){var c=t.stateNode;try{Ot(c,"")}catch(Ee){Rt(t,t.return,Ee)}}if(a&4&&(c=t.stateNode,c!=null)){var u=t.memoizedProps,f=o!==null?o.memoizedProps:u,b=t.type,j=t.updateQueue;if(t.updateQueue=null,j!==null)try{b==="input"&&u.type==="radio"&&u.name!=null&&Je(c,u),Nr(b,f);var M=Nr(b,u);for(f=0;f<j.length;f+=2){var ee=j[f],te=j[f+1];ee==="style"?kr(c,te):ee==="dangerouslySetInnerHTML"?Qt(c,te):ee==="children"?Ot(c,te):R(c,ee,te,M)}switch(b){case"input":Ze(c,u);break;case"textarea":xn(c,u);break;case"select":var J=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!u.multiple;var we=u.value;we!=null?Lt(c,!!u.multiple,we,!1):J!==!!u.multiple&&(u.defaultValue!=null?Lt(c,!!u.multiple,u.defaultValue,!0):Lt(c,!!u.multiple,u.multiple?[]:"",!1))}c[$i]=u}catch(Ee){Rt(t,t.return,Ee)}}break;case 6:if(xr(n,t),zr(t),a&4){if(t.stateNode===null)throw Error(i(162));c=t.stateNode,u=t.memoizedProps;try{c.nodeValue=u}catch(Ee){Rt(t,t.return,Ee)}}break;case 3:if(xr(n,t),zr(t),a&4&&o!==null&&o.memoizedState.isDehydrated)try{Ir(n.containerInfo)}catch(Ee){Rt(t,t.return,Ee)}break;case 4:xr(n,t),zr(t);break;case 13:xr(n,t),zr(t),c=t.child,c.flags&8192&&(u=c.memoizedState!==null,c.stateNode.isHidden=u,!u||c.alternate!==null&&c.alternate.memoizedState!==null||(lu=ht())),a&4&&Rf(t);break;case 22:if(ee=o!==null&&o.memoizedState!==null,t.mode&1?(gn=(M=gn)||ee,xr(n,t),gn=M):xr(n,t),zr(t),a&8192){if(M=t.memoizedState!==null,(t.stateNode.isHidden=M)&&!ee&&(t.mode&1)!==0)for(Ne=t,ee=t.child;ee!==null;){for(te=Ne=ee;Ne!==null;){switch(J=Ne,we=J.child,J.tag){case 0:case 11:case 14:case 15:Di(4,J,J.return);break;case 1:Ko(J,J.return);var _e=J.stateNode;if(typeof _e.componentWillUnmount=="function"){a=J,o=J.return;try{n=a,_e.props=n.memoizedProps,_e.state=n.memoizedState,_e.componentWillUnmount()}catch(Ee){Rt(a,o,Ee)}}break;case 5:Ko(J,J.return);break;case 22:if(J.memoizedState!==null){Pf(te);continue}}we!==null?(we.return=J,Ne=we):Pf(te)}ee=ee.sibling}e:for(ee=null,te=t;;){if(te.tag===5){if(ee===null){ee=te;try{c=te.stateNode,M?(u=c.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none"):(b=te.stateNode,j=te.memoizedProps.style,f=j!=null&&j.hasOwnProperty("display")?j.display:null,b.style.display=Wn("display",f))}catch(Ee){Rt(t,t.return,Ee)}}}else if(te.tag===6){if(ee===null)try{te.stateNode.nodeValue=M?"":te.memoizedProps}catch(Ee){Rt(t,t.return,Ee)}}else if((te.tag!==22&&te.tag!==23||te.memoizedState===null||te===t)&&te.child!==null){te.child.return=te,te=te.child;continue}if(te===t)break e;for(;te.sibling===null;){if(te.return===null||te.return===t)break e;ee===te&&(ee=null),te=te.return}ee===te&&(ee=null),te.sibling.return=te.return,te=te.sibling}}break;case 19:xr(n,t),zr(t),a&4&&Rf(t);break;case 21:break;default:xr(n,t),zr(t)}}function zr(t){var n=t.flags;if(n&2){try{e:{for(var o=t.return;o!==null;){if(Ef(o)){var a=o;break e}o=o.return}throw Error(i(160))}switch(a.tag){case 5:var c=a.stateNode;a.flags&32&&(Ot(c,""),a.flags&=-33);var u=Cf(t);ou(t,u,c);break;case 3:case 4:var f=a.stateNode.containerInfo,b=Cf(t);su(t,b,f);break;default:throw Error(i(161))}}catch(j){Rt(t,t.return,j)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function ux(t,n,o){Ne=t,Af(t)}function Af(t,n,o){for(var a=(t.mode&1)!==0;Ne!==null;){var c=Ne,u=c.child;if(c.tag===22&&a){var f=c.memoizedState!==null||Ja;if(!f){var b=c.alternate,j=b!==null&&b.memoizedState!==null||gn;b=Ja;var M=gn;if(Ja=f,(gn=j)&&!M)for(Ne=c;Ne!==null;)f=Ne,j=f.child,f.tag===22&&f.memoizedState!==null?Mf(c):j!==null?(j.return=f,Ne=j):Mf(c);for(;u!==null;)Ne=u,Af(u),u=u.sibling;Ne=c,Ja=b,gn=M}Tf(t)}else(c.subtreeFlags&8772)!==0&&u!==null?(u.return=c,Ne=u):Tf(t)}}function Tf(t){for(;Ne!==null;){var n=Ne;if((n.flags&8772)!==0){var o=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:gn||Za(5,n);break;case 1:var a=n.stateNode;if(n.flags&4&&!gn)if(o===null)a.componentDidMount();else{var c=n.elementType===n.type?o.memoizedProps:mr(n.type,o.memoizedProps);a.componentDidUpdate(c,o.memoizedState,a.__reactInternalSnapshotBeforeUpdate)}var u=n.updateQueue;u!==null&&Tp(n,u,a);break;case 3:var f=n.updateQueue;if(f!==null){if(o=null,n.child!==null)switch(n.child.tag){case 5:o=n.child.stateNode;break;case 1:o=n.child.stateNode}Tp(n,f,o)}break;case 5:var b=n.stateNode;if(o===null&&n.flags&4){o=b;var j=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":j.autoFocus&&o.focus();break;case"img":j.src&&(o.src=j.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var M=n.alternate;if(M!==null){var ee=M.memoizedState;if(ee!==null){var te=ee.dehydrated;te!==null&&Ir(te)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(i(163))}gn||n.flags&512&&ru(n)}catch(J){Rt(n,n.return,J)}}if(n===t){Ne=null;break}if(o=n.sibling,o!==null){o.return=n.return,Ne=o;break}Ne=n.return}}function Pf(t){for(;Ne!==null;){var n=Ne;if(n===t){Ne=null;break}var o=n.sibling;if(o!==null){o.return=n.return,Ne=o;break}Ne=n.return}}function Mf(t){for(;Ne!==null;){var n=Ne;try{switch(n.tag){case 0:case 11:case 15:var o=n.return;try{Za(4,n)}catch(j){Rt(n,o,j)}break;case 1:var a=n.stateNode;if(typeof a.componentDidMount=="function"){var c=n.return;try{a.componentDidMount()}catch(j){Rt(n,c,j)}}var u=n.return;try{ru(n)}catch(j){Rt(n,u,j)}break;case 5:var f=n.return;try{ru(n)}catch(j){Rt(n,f,j)}}}catch(j){Rt(n,n.return,j)}if(n===t){Ne=null;break}var b=n.sibling;if(b!==null){b.return=n.return,Ne=b;break}Ne=n.return}}var dx=Math.ceil,el=ue.ReactCurrentDispatcher,iu=ue.ReactCurrentOwner,nr=ue.ReactCurrentBatchConfig,nt=0,Jt=null,Dt=null,on=0,Hn=0,Yo=ks(0),Kt=0,Bi=null,io=0,tl=0,au=0,Hi=null,An=null,lu=0,Qo=1/0,rs=null,nl=!1,cu=null,Rs=null,rl=!1,Is=null,sl=0,Ui=0,uu=null,ol=-1,il=0;function jn(){return(nt&6)!==0?ht():ol!==-1?ol:ol=ht()}function As(t){return(t.mode&1)===0?1:(nt&2)!==0&&on!==0?on&-on:Kg.transition!==null?(il===0&&(il=On()),il):(t=Ve,t!==0||(t=window.event,t=t===void 0?16:yi(t.type)),t)}function yr(t,n,o,a){if(50<Ui)throw Ui=0,uu=null,Error(i(185));Fn(t,o,a),((nt&2)===0||t!==Jt)&&(t===Jt&&((nt&2)===0&&(tl|=o),Kt===4&&Ts(t,on)),Tn(t,a),o===1&&nt===0&&(n.mode&1)===0&&(Qo=ht()+500,Pa&&_s()))}function Tn(t,n){var o=t.callbackNode;Gr(t,n);var a=Cn(t,t===Jt?on:0);if(a===0)o!==null&&cn(o),t.callbackNode=null,t.callbackPriority=0;else if(n=a&-a,t.callbackPriority!==n){if(o!=null&&cn(o),n===1)t.tag===0?qg(Lf.bind(null,t)):wp(Lf.bind(null,t)),Ug(function(){(nt&6)===0&&_s()}),o=null;else{switch(ms(a)){case 1:o=Wr;break;case 4:o=Kn;break;case 16:o=ur;break;case 536870912:o=Yn;break;default:o=ur}o=Vf(o,zf.bind(null,t))}t.callbackPriority=n,t.callbackNode=o}}function zf(t,n){if(ol=-1,il=0,(nt&6)!==0)throw Error(i(327));var o=t.callbackNode;if(Xo()&&t.callbackNode!==o)return null;var a=Cn(t,t===Jt?on:0);if(a===0)return null;if((a&30)!==0||(a&t.expiredLanes)!==0||n)n=al(t,a);else{n=a;var c=nt;nt|=2;var u=Ff();(Jt!==t||on!==n)&&(rs=null,Qo=ht()+500,lo(t,n));do try{hx();break}catch(b){Of(t,b)}while(!0);Cc(),el.current=u,nt=c,Dt!==null?n=0:(Jt=null,on=0,n=Kt)}if(n!==0){if(n===2&&(c=Qn(t),c!==0&&(a=c,n=du(t,c))),n===1)throw o=Bi,lo(t,0),Ts(t,a),Tn(t,ht()),o;if(n===6)Ts(t,a);else{if(c=t.current.alternate,(a&30)===0&&!px(c)&&(n=al(t,a),n===2&&(u=Qn(t),u!==0&&(a=u,n=du(t,u))),n===1))throw o=Bi,lo(t,0),Ts(t,a),Tn(t,ht()),o;switch(t.finishedWork=c,t.finishedLanes=a,n){case 0:case 1:throw Error(i(345));case 2:co(t,An,rs);break;case 3:if(Ts(t,a),(a&130023424)===a&&(n=lu+500-ht(),10<n)){if(Cn(t,0)!==0)break;if(c=t.suspendedLanes,(c&a)!==a){jn(),t.pingedLanes|=t.suspendedLanes&c;break}t.timeoutHandle=xc(co.bind(null,t,An,rs),n);break}co(t,An,rs);break;case 4:if(Ts(t,a),(a&4194240)===a)break;for(n=t.eventTimes,c=-1;0<a;){var f=31-wn(a);u=1<<f,f=n[f],f>c&&(c=f),a&=~u}if(a=c,a=ht()-a,a=(120>a?120:480>a?480:1080>a?1080:1920>a?1920:3e3>a?3e3:4320>a?4320:1960*dx(a/1960))-a,10<a){t.timeoutHandle=xc(co.bind(null,t,An,rs),a);break}co(t,An,rs);break;case 5:co(t,An,rs);break;default:throw Error(i(329))}}}return Tn(t,ht()),t.callbackNode===o?zf.bind(null,t):null}function du(t,n){var o=Hi;return t.current.memoizedState.isDehydrated&&(lo(t,n).flags|=256),t=al(t,n),t!==2&&(n=An,An=o,n!==null&&pu(n)),t}function pu(t){An===null?An=t:An.push.apply(An,t)}function px(t){for(var n=t;;){if(n.flags&16384){var o=n.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var a=0;a<o.length;a++){var c=o[a],u=c.getSnapshot;c=c.value;try{if(!fr(u(),c))return!1}catch{return!1}}}if(o=n.child,n.subtreeFlags&16384&&o!==null)o.return=n,n=o;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ts(t,n){for(n&=~au,n&=~tl,t.suspendedLanes|=n,t.pingedLanes&=~n,t=t.expirationTimes;0<n;){var o=31-wn(n),a=1<<o;t[o]=-1,n&=~a}}function Lf(t){if((nt&6)!==0)throw Error(i(327));Xo();var n=Cn(t,0);if((n&1)===0)return Tn(t,ht()),null;var o=al(t,n);if(t.tag!==0&&o===2){var a=Qn(t);a!==0&&(n=a,o=du(t,a))}if(o===1)throw o=Bi,lo(t,0),Ts(t,n),Tn(t,ht()),o;if(o===6)throw Error(i(345));return t.finishedWork=t.current.alternate,t.finishedLanes=n,co(t,An,rs),Tn(t,ht()),null}function fu(t,n){var o=nt;nt|=1;try{return t(n)}finally{nt=o,nt===0&&(Qo=ht()+500,Pa&&_s())}}function ao(t){Is!==null&&Is.tag===0&&(nt&6)===0&&Xo();var n=nt;nt|=1;var o=nr.transition,a=Ve;try{if(nr.transition=null,Ve=1,t)return t()}finally{Ve=a,nr.transition=o,nt=n,(nt&6)===0&&_s()}}function hu(){Hn=Yo.current,gt(Yo)}function lo(t,n){t.finishedWork=null,t.finishedLanes=0;var o=t.timeoutHandle;if(o!==-1&&(t.timeoutHandle=-1,Hg(o)),Dt!==null)for(o=Dt.return;o!==null;){var a=o;switch(jc(a),a.tag){case 1:a=a.type.childContextTypes,a!=null&&Aa();break;case 3:Go(),gt($n),gt(fn),zc();break;case 5:Pc(a);break;case 4:Go();break;case 13:gt(_t);break;case 19:gt(_t);break;case 10:$c(a.type._context);break;case 22:case 23:hu()}o=o.return}if(Jt=t,Dt=t=Ps(t.current,null),on=Hn=n,Kt=0,Bi=null,au=tl=io=0,An=Hi=null,ro!==null){for(n=0;n<ro.length;n++)if(o=ro[n],a=o.interleaved,a!==null){o.interleaved=null;var c=a.next,u=o.pending;if(u!==null){var f=u.next;u.next=c,a.next=f}o.pending=a}ro=null}return t}function Of(t,n){do{var o=Dt;try{if(Cc(),Wa.current=Ka,Va){for(var a=Et.memoizedState;a!==null;){var c=a.queue;c!==null&&(c.pending=null),a=a.next}Va=!1}if(oo=0,Xt=qt=Et=null,Mi=!1,zi=0,iu.current=null,o===null||o.return===null){Kt=1,Bi=n,Dt=null;break}e:{var u=t,f=o.return,b=o,j=n;if(n=on,b.flags|=32768,j!==null&&typeof j=="object"&&typeof j.then=="function"){var M=j,ee=b,te=ee.tag;if((ee.mode&1)===0&&(te===0||te===11||te===15)){var J=ee.alternate;J?(ee.updateQueue=J.updateQueue,ee.memoizedState=J.memoizedState,ee.lanes=J.lanes):(ee.updateQueue=null,ee.memoizedState=null)}var we=cf(f);if(we!==null){we.flags&=-257,uf(we,f,b,u,n),we.mode&1&&lf(u,M,n),n=we,j=M;var _e=n.updateQueue;if(_e===null){var Ee=new Set;Ee.add(j),n.updateQueue=Ee}else _e.add(j);break e}else{if((n&1)===0){lf(u,M,n),mu();break e}j=Error(i(426))}}else if(wt&&b.mode&1){var Mt=cf(f);if(Mt!==null){(Mt.flags&65536)===0&&(Mt.flags|=256),uf(Mt,f,b,u,n),_c(qo(j,b));break e}}u=j=qo(j,b),Kt!==4&&(Kt=2),Hi===null?Hi=[u]:Hi.push(u),u=f;do{switch(u.tag){case 3:u.flags|=65536,n&=-n,u.lanes|=n;var $=of(u,j,n);Ap(u,$);break e;case 1:b=j;var N=u.type,T=u.stateNode;if((u.flags&128)===0&&(typeof N.getDerivedStateFromError=="function"||T!==null&&typeof T.componentDidCatch=="function"&&(Rs===null||!Rs.has(T)))){u.flags|=65536,n&=-n,u.lanes|=n;var ae=af(u,b,n);Ap(u,ae);break e}}u=u.return}while(u!==null)}Bf(o)}catch($e){n=$e,Dt===o&&o!==null&&(Dt=o=o.return);continue}break}while(!0)}function Ff(){var t=el.current;return el.current=Ka,t===null?Ka:t}function mu(){(Kt===0||Kt===3||Kt===2)&&(Kt=4),Jt===null||(io&268435455)===0&&(tl&268435455)===0||Ts(Jt,on)}function al(t,n){var o=nt;nt|=2;var a=Ff();(Jt!==t||on!==n)&&(rs=null,lo(t,n));do try{fx();break}catch(c){Of(t,c)}while(!0);if(Cc(),nt=o,el.current=a,Dt!==null)throw Error(i(261));return Jt=null,on=0,Kt}function fx(){for(;Dt!==null;)Df(Dt)}function hx(){for(;Dt!==null&&!Ur();)Df(Dt)}function Df(t){var n=Wf(t.alternate,t,Hn);t.memoizedProps=t.pendingProps,n===null?Bf(t):Dt=n,iu.current=null}function Bf(t){var n=t;do{var o=n.alternate;if(t=n.return,(n.flags&32768)===0){if(o=ix(o,n,Hn),o!==null){Dt=o;return}}else{if(o=ax(o,n),o!==null){o.flags&=32767,Dt=o;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Kt=6,Dt=null;return}}if(n=n.sibling,n!==null){Dt=n;return}Dt=n=t}while(n!==null);Kt===0&&(Kt=5)}function co(t,n,o){var a=Ve,c=nr.transition;try{nr.transition=null,Ve=1,mx(t,n,o,a)}finally{nr.transition=c,Ve=a}return null}function mx(t,n,o,a){do Xo();while(Is!==null);if((nt&6)!==0)throw Error(i(327));o=t.finishedWork;var c=t.finishedLanes;if(o===null)return null;if(t.finishedWork=null,t.finishedLanes=0,o===t.current)throw Error(i(177));t.callbackNode=null,t.callbackPriority=0;var u=o.lanes|o.childLanes;if(qs(t,u),t===Jt&&(Dt=Jt=null,on=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||rl||(rl=!0,Vf(ur,function(){return Xo(),null})),u=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||u){u=nr.transition,nr.transition=null;var f=Ve;Ve=1;var b=nt;nt|=4,iu.current=null,cx(t,o),If(o,t),Mg(mc),Nt=!!hc,mc=hc=null,t.current=o,ux(o),Ln(),nt=b,Ve=f,nr.transition=u}else t.current=o;if(rl&&(rl=!1,Is=t,sl=c),u=t.pendingLanes,u===0&&(Rs=null),vn(o.stateNode),Tn(t,ht()),n!==null)for(a=t.onRecoverableError,o=0;o<n.length;o++)c=n[o],a(c.value,{componentStack:c.stack,digest:c.digest});if(nl)throw nl=!1,t=cu,cu=null,t;return(sl&1)!==0&&t.tag!==0&&Xo(),u=t.pendingLanes,(u&1)!==0?t===uu?Ui++:(Ui=0,uu=t):Ui=0,_s(),null}function Xo(){if(Is!==null){var t=ms(sl),n=nr.transition,o=Ve;try{if(nr.transition=null,Ve=16>t?16:t,Is===null)var a=!1;else{if(t=Is,Is=null,sl=0,(nt&6)!==0)throw Error(i(331));var c=nt;for(nt|=4,Ne=t.current;Ne!==null;){var u=Ne,f=u.child;if((Ne.flags&16)!==0){var b=u.deletions;if(b!==null){for(var j=0;j<b.length;j++){var M=b[j];for(Ne=M;Ne!==null;){var ee=Ne;switch(ee.tag){case 0:case 11:case 15:Di(8,ee,u)}var te=ee.child;if(te!==null)te.return=ee,Ne=te;else for(;Ne!==null;){ee=Ne;var J=ee.sibling,we=ee.return;if(_f(ee),ee===M){Ne=null;break}if(J!==null){J.return=we,Ne=J;break}Ne=we}}}var _e=u.alternate;if(_e!==null){var Ee=_e.child;if(Ee!==null){_e.child=null;do{var Mt=Ee.sibling;Ee.sibling=null,Ee=Mt}while(Ee!==null)}}Ne=u}}if((u.subtreeFlags&2064)!==0&&f!==null)f.return=u,Ne=f;else e:for(;Ne!==null;){if(u=Ne,(u.flags&2048)!==0)switch(u.tag){case 0:case 11:case 15:Di(9,u,u.return)}var $=u.sibling;if($!==null){$.return=u.return,Ne=$;break e}Ne=u.return}}var N=t.current;for(Ne=N;Ne!==null;){f=Ne;var T=f.child;if((f.subtreeFlags&2064)!==0&&T!==null)T.return=f,Ne=T;else e:for(f=N;Ne!==null;){if(b=Ne,(b.flags&2048)!==0)try{switch(b.tag){case 0:case 11:case 15:Za(9,b)}}catch($e){Rt(b,b.return,$e)}if(b===f){Ne=null;break e}var ae=b.sibling;if(ae!==null){ae.return=b.return,Ne=ae;break e}Ne=b.return}}if(nt=c,_s(),Gt&&typeof Gt.onPostCommitFiberRoot=="function")try{Gt.onPostCommitFiberRoot(fs,t)}catch{}a=!0}return a}finally{Ve=o,nr.transition=n}}return!1}function Hf(t,n,o){n=qo(o,n),n=of(t,n,1),t=Cs(t,n,1),n=jn(),t!==null&&(Fn(t,1,n),Tn(t,n))}function Rt(t,n,o){if(t.tag===3)Hf(t,t,o);else for(;n!==null;){if(n.tag===3){Hf(n,t,o);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Rs===null||!Rs.has(a))){t=qo(o,t),t=af(n,t,1),n=Cs(n,t,1),t=jn(),n!==null&&(Fn(n,1,t),Tn(n,t));break}}n=n.return}}function gx(t,n,o){var a=t.pingCache;a!==null&&a.delete(n),n=jn(),t.pingedLanes|=t.suspendedLanes&o,Jt===t&&(on&o)===o&&(Kt===4||Kt===3&&(on&130023424)===on&&500>ht()-lu?lo(t,0):au|=o),Tn(t,n)}function Uf(t,n){n===0&&((t.mode&1)===0?n=1:(n=hs,hs<<=1,(hs&130023424)===0&&(hs=4194304)));var o=jn();t=es(t,n),t!==null&&(Fn(t,n,o),Tn(t,o))}function xx(t){var n=t.memoizedState,o=0;n!==null&&(o=n.retryLane),Uf(t,o)}function yx(t,n){var o=0;switch(t.tag){case 13:var a=t.stateNode,c=t.memoizedState;c!==null&&(o=c.retryLane);break;case 19:a=t.stateNode;break;default:throw Error(i(314))}a!==null&&a.delete(n),Uf(t,o)}var Wf;Wf=function(t,n,o){if(t!==null)if(t.memoizedProps!==n.pendingProps||$n.current)In=!0;else{if((t.lanes&o)===0&&(n.flags&128)===0)return In=!1,ox(t,n,o);In=(t.flags&131072)!==0}else In=!1,wt&&(n.flags&1048576)!==0&&Sp(n,za,n.index);switch(n.lanes=0,n.tag){case 2:var a=n.type;Xa(t,n),t=n.pendingProps;var c=Fo(n,fn.current);Vo(n,o),c=Fc(null,n,a,t,c,o);var u=Dc();return n.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,Rn(a)?(u=!0,Ta(n)):u=!1,n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,Ac(n),c.updater=Ya,n.stateNode=c,c._reactInternals=n,Gc(n,a,t,o),n=Qc(null,n,a,!0,u,o)):(n.tag=0,wt&&u&&Sc(n),Sn(null,n,c,o),n=n.child),n;case 16:a=n.elementType;e:{switch(Xa(t,n),t=n.pendingProps,c=a._init,a=c(a._payload),n.type=a,c=n.tag=vx(a),t=mr(a,t),c){case 0:n=Yc(null,n,a,t,o);break e;case 1:n=gf(null,n,a,t,o);break e;case 11:n=df(null,n,a,t,o);break e;case 14:n=pf(null,n,a,mr(a.type,t),o);break e}throw Error(i(306,a,""))}return n;case 0:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:mr(a,c),Yc(t,n,a,c,o);case 1:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:mr(a,c),gf(t,n,a,c,o);case 3:e:{if(xf(n),t===null)throw Error(i(387));a=n.pendingProps,u=n.memoizedState,c=u.element,Ip(t,n),Ha(n,a,null,o);var f=n.memoizedState;if(a=f.element,u.isDehydrated)if(u={element:a,isDehydrated:!1,cache:f.cache,pendingSuspenseBoundaries:f.pendingSuspenseBoundaries,transitions:f.transitions},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){c=qo(Error(i(423)),n),n=yf(t,n,a,o,c);break e}else if(a!==c){c=qo(Error(i(424)),n),n=yf(t,n,a,o,c);break e}else for(Bn=js(n.stateNode.containerInfo.firstChild),Dn=n,wt=!0,hr=null,o=$p(n,null,a,o),n.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(Ho(),a===c){n=ns(t,n,o);break e}Sn(t,n,a,o)}n=n.child}return n;case 5:return Pp(n),t===null&&Nc(n),a=n.type,c=n.pendingProps,u=t!==null?t.memoizedProps:null,f=c.children,gc(a,c)?f=null:u!==null&&gc(a,u)&&(n.flags|=32),mf(t,n),Sn(t,n,f,o),n.child;case 6:return t===null&&Nc(n),null;case 13:return bf(t,n,o);case 4:return Tc(n,n.stateNode.containerInfo),a=n.pendingProps,t===null?n.child=Uo(n,null,a,o):Sn(t,n,a,o),n.child;case 11:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:mr(a,c),df(t,n,a,c,o);case 7:return Sn(t,n,n.pendingProps,o),n.child;case 8:return Sn(t,n,n.pendingProps.children,o),n.child;case 12:return Sn(t,n,n.pendingProps.children,o),n.child;case 10:e:{if(a=n.type._context,c=n.pendingProps,u=n.memoizedProps,f=c.value,ft(Fa,a._currentValue),a._currentValue=f,u!==null)if(fr(u.value,f)){if(u.children===c.children&&!$n.current){n=ns(t,n,o);break e}}else for(u=n.child,u!==null&&(u.return=n);u!==null;){var b=u.dependencies;if(b!==null){f=u.child;for(var j=b.firstContext;j!==null;){if(j.context===a){if(u.tag===1){j=ts(-1,o&-o),j.tag=2;var M=u.updateQueue;if(M!==null){M=M.shared;var ee=M.pending;ee===null?j.next=j:(j.next=ee.next,ee.next=j),M.pending=j}}u.lanes|=o,j=u.alternate,j!==null&&(j.lanes|=o),Rc(u.return,o,n),b.lanes|=o;break}j=j.next}}else if(u.tag===10)f=u.type===n.type?null:u.child;else if(u.tag===18){if(f=u.return,f===null)throw Error(i(341));f.lanes|=o,b=f.alternate,b!==null&&(b.lanes|=o),Rc(f,o,n),f=u.sibling}else f=u.child;if(f!==null)f.return=u;else for(f=u;f!==null;){if(f===n){f=null;break}if(u=f.sibling,u!==null){u.return=f.return,f=u;break}f=f.return}u=f}Sn(t,n,c.children,o),n=n.child}return n;case 9:return c=n.type,a=n.pendingProps.children,Vo(n,o),c=er(c),a=a(c),n.flags|=1,Sn(t,n,a,o),n.child;case 14:return a=n.type,c=mr(a,n.pendingProps),c=mr(a.type,c),pf(t,n,a,c,o);case 15:return ff(t,n,n.type,n.pendingProps,o);case 17:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:mr(a,c),Xa(t,n),n.tag=1,Rn(a)?(t=!0,Ta(n)):t=!1,Vo(n,o),rf(n,a,c),Gc(n,a,c,o),Qc(null,n,a,!0,t,o);case 19:return wf(t,n,o);case 22:return hf(t,n,o)}throw Error(i(156,n.tag))};function Vf(t,n){return zn(t,n)}function bx(t,n,o,a){this.tag=t,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function rr(t,n,o,a){return new bx(t,n,o,a)}function gu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function vx(t){if(typeof t=="function")return gu(t)?1:0;if(t!=null){if(t=t.$$typeof,t===ye)return 11;if(t===ze)return 14}return 2}function Ps(t,n){var o=t.alternate;return o===null?(o=rr(t.tag,n,t.key,t.mode),o.elementType=t.elementType,o.type=t.type,o.stateNode=t.stateNode,o.alternate=t,t.alternate=o):(o.pendingProps=n,o.type=t.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=t.flags&14680064,o.childLanes=t.childLanes,o.lanes=t.lanes,o.child=t.child,o.memoizedProps=t.memoizedProps,o.memoizedState=t.memoizedState,o.updateQueue=t.updateQueue,n=t.dependencies,o.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},o.sibling=t.sibling,o.index=t.index,o.ref=t.ref,o}function ll(t,n,o,a,c,u){var f=2;if(a=t,typeof t=="function")gu(t)&&(f=1);else if(typeof t=="string")f=5;else e:switch(t){case oe:return uo(o.children,c,u,n);case je:f=8,c|=8;break;case y:return t=rr(12,o,n,c|2),t.elementType=y,t.lanes=u,t;case F:return t=rr(13,o,n,c),t.elementType=F,t.lanes=u,t;case ie:return t=rr(19,o,n,c),t.elementType=ie,t.lanes=u,t;case Se:return cl(o,c,u,n);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Fe:f=10;break e;case ge:f=9;break e;case ye:f=11;break e;case ze:f=14;break e;case Re:f=16,a=null;break e}throw Error(i(130,t==null?t:typeof t,""))}return n=rr(f,o,n,c),n.elementType=t,n.type=a,n.lanes=u,n}function uo(t,n,o,a){return t=rr(7,t,a,n),t.lanes=o,t}function cl(t,n,o,a){return t=rr(22,t,a,n),t.elementType=Se,t.lanes=o,t.stateNode={isHidden:!1},t}function xu(t,n,o){return t=rr(6,t,null,n),t.lanes=o,t}function yu(t,n,o){return n=rr(4,t.children!==null?t.children:[],t.key,n),n.lanes=o,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}function wx(t,n,o,a,c){this.tag=n,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=qr(0),this.expirationTimes=qr(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=qr(0),this.identifierPrefix=a,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function bu(t,n,o,a,c,u,f,b,j){return t=new wx(t,n,o,b,j),n===1?(n=1,u===!0&&(n|=8)):n=0,u=rr(3,null,null,n),t.current=u,u.stateNode=t,u.memoizedState={element:a,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ac(u),t}function Sx(t,n,o){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:de,key:a==null?null:""+a,children:t,containerInfo:n,implementation:o}}function Gf(t){if(!t)return Ns;t=t._reactInternals;e:{if(Z(t)!==t||t.tag!==1)throw Error(i(170));var n=t;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(Rn(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(i(171))}if(t.tag===1){var o=t.type;if(Rn(o))return bp(t,o,n)}return n}function qf(t,n,o,a,c,u,f,b,j){return t=bu(o,a,!0,t,c,u,f,b,j),t.context=Gf(null),o=t.current,a=jn(),c=As(o),u=ts(a,c),u.callback=n??null,Cs(o,u,c),t.current.lanes=c,Fn(t,c,a),Tn(t,a),t}function ul(t,n,o,a){var c=n.current,u=jn(),f=As(c);return o=Gf(o),n.context===null?n.context=o:n.pendingContext=o,n=ts(u,f),n.payload={element:t},a=a===void 0?null:a,a!==null&&(n.callback=a),t=Cs(c,n,f),t!==null&&(yr(t,c,f,u),Ba(t,c,f)),f}function dl(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Kf(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var o=t.retryLane;t.retryLane=o!==0&&o<n?o:n}}function vu(t,n){Kf(t,n),(t=t.alternate)&&Kf(t,n)}function jx(){return null}var Yf=typeof reportError=="function"?reportError:function(t){console.error(t)};function wu(t){this._internalRoot=t}pl.prototype.render=wu.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(i(409));ul(t,n,null,null)},pl.prototype.unmount=wu.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;ao(function(){ul(null,t,null,null)}),n[Qr]=null}};function pl(t){this._internalRoot=t}pl.prototype.unstable_scheduleHydration=function(t){if(t){var n=dr();t={blockedOn:null,target:t,priority:n};for(var o=0;o<He.length&&n!==0&&n<He[o].priority;o++);He.splice(o,0,t),o===0&&vt(t)}};function Su(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function fl(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Qf(){}function kx(t,n,o,a,c){if(c){if(typeof a=="function"){var u=a;a=function(){var M=dl(f);u.call(M)}}var f=qf(n,a,t,0,null,!1,!1,"",Qf);return t._reactRootContainer=f,t[Qr]=f.current,Ei(t.nodeType===8?t.parentNode:t),ao(),f}for(;c=t.lastChild;)t.removeChild(c);if(typeof a=="function"){var b=a;a=function(){var M=dl(j);b.call(M)}}var j=bu(t,0,!1,null,null,!1,!1,"",Qf);return t._reactRootContainer=j,t[Qr]=j.current,Ei(t.nodeType===8?t.parentNode:t),ao(function(){ul(n,j,o,a)}),j}function hl(t,n,o,a,c){var u=o._reactRootContainer;if(u){var f=u;if(typeof c=="function"){var b=c;c=function(){var j=dl(f);b.call(j)}}ul(n,f,t,c)}else f=kx(o,n,t,c,a);return dl(f)}un=function(t){switch(t.tag){case 3:var n=t.stateNode;if(n.current.memoizedState.isDehydrated){var o=Ie(n.pendingLanes);o!==0&&($r(n,o|1),Tn(n,ht()),(nt&6)===0&&(Qo=ht()+500,_s()))}break;case 13:ao(function(){var a=es(t,1);if(a!==null){var c=jn();yr(a,t,1,c)}}),vu(t,1)}},gs=function(t){if(t.tag===13){var n=es(t,134217728);if(n!==null){var o=jn();yr(n,t,134217728,o)}vu(t,134217728)}},rn=function(t){if(t.tag===13){var n=As(t),o=es(t,n);if(o!==null){var a=jn();yr(o,t,n,a)}vu(t,n)}},dr=function(){return Ve},lt=function(t,n){var o=Ve;try{return Ve=t,n()}finally{Ve=o}},q=function(t,n,o){switch(n){case"input":if(Ze(t,o),n=o.name,o.type==="radio"&&n!=null){for(o=t;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<o.length;n++){var a=o[n];if(a!==t&&a.form===t.form){var c=Ia(a);if(!c)throw Error(i(90));Xe(a),Ze(a,c)}}}break;case"textarea":xn(t,o);break;case"select":n=o.value,n!=null&&Lt(t,!!o.multiple,n,!1)}},Gn=fu,Er=ao;var Nx={usingClientEntryPoint:!1,Events:[Ri,Lo,Ia,yn,Dr,fu]},Wi={findFiberByHostInstance:Zs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},_x={bundleType:Wi.bundleType,version:Wi.version,rendererPackageName:Wi.rendererPackageName,rendererConfig:Wi.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ue.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=ps(t),t===null?null:t.stateNode},findFiberByHostInstance:Wi.findFiberByHostInstance||jx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ml=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ml.isDisabled&&ml.supportsFiber)try{fs=ml.inject(_x),Gt=ml}catch{}}return Pn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Nx,Pn.createPortal=function(t,n){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Su(n))throw Error(i(200));return Sx(t,n,null,o)},Pn.createRoot=function(t,n){if(!Su(t))throw Error(i(299));var o=!1,a="",c=Yf;return n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(c=n.onRecoverableError)),n=bu(t,1,!1,null,null,o,!1,a,c),t[Qr]=n.current,Ei(t.nodeType===8?t.parentNode:t),new wu(n)},Pn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(i(188)):(t=Object.keys(t).join(","),Error(i(268,t)));return t=ps(n),t=t===null?null:t.stateNode,t},Pn.flushSync=function(t){return ao(t)},Pn.hydrate=function(t,n,o){if(!fl(n))throw Error(i(200));return hl(null,t,n,!0,o)},Pn.hydrateRoot=function(t,n,o){if(!Su(t))throw Error(i(405));var a=o!=null&&o.hydratedSources||null,c=!1,u="",f=Yf;if(o!=null&&(o.unstable_strictMode===!0&&(c=!0),o.identifierPrefix!==void 0&&(u=o.identifierPrefix),o.onRecoverableError!==void 0&&(f=o.onRecoverableError)),n=qf(n,null,t,1,o??null,c,!1,u,f),t[Qr]=n.current,Ei(t),a)for(t=0;t<a.length;t++)o=a[t],c=o._getVersion,c=c(o._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[o,c]:n.mutableSourceEagerHydrationData.push(o,c);return new pl(n)},Pn.render=function(t,n,o){if(!fl(n))throw Error(i(200));return hl(null,t,n,!1,o)},Pn.unmountComponentAtNode=function(t){if(!fl(t))throw Error(i(40));return t._reactRootContainer?(ao(function(){hl(null,null,t,!1,function(){t._reactRootContainer=null,t[Qr]=null})}),!0):!1},Pn.unstable_batchedUpdates=fu,Pn.unstable_renderSubtreeIntoContainer=function(t,n,o,a){if(!fl(o))throw Error(i(200));if(t==null||t._reactInternals===void 0)throw Error(i(38));return hl(t,n,o,!1,a)},Pn.version="18.3.1-next-f1338f8080-20240426",Pn}var sh;function Mx(){if(sh)return Nu.exports;sh=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(s){console.error(s)}}return e(),Nu.exports=Px(),Nu.exports}var oh;function zx(){if(oh)return gl;oh=1;var e=Mx();return gl.createRoot=e.createRoot,gl.hydrateRoot=e.hydrateRoot,gl}var Lx=zx();const Ox="modulepreload",Fx=function(e){return"/"+e},ih={},vo=function(s,i,l){let d=Promise.resolve();if(i&&i.length>0){let h=function(B){return Promise.all(B.map(C=>Promise.resolve(C).then(I=>({status:"fulfilled",value:I}),I=>({status:"rejected",reason:I}))))};document.getElementsByTagName("link");const g=document.querySelector("meta[property=csp-nonce]"),x=(g==null?void 0:g.nonce)||(g==null?void 0:g.getAttribute("nonce"));d=h(i.map(B=>{if(B=Fx(B),B in ih)return;ih[B]=!0;const C=B.endsWith(".css"),I=C?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${B}"]${I}`))return;const L=document.createElement("link");if(L.rel=C?"stylesheet":Ox,C||(L.as="script"),L.crossOrigin="",L.href=B,x&&L.setAttribute("nonce",x),document.head.appendChild(L),C)return new Promise((X,re)=>{L.addEventListener("load",X),L.addEventListener("error",()=>re(new Error(`Unable to preload CSS for ${B}`)))})}))}function p(h){const g=new Event("vite:preloadError",{cancelable:!0});if(g.payload=h,window.dispatchEvent(g),!g.defaultPrevented)throw h}return d.then(h=>{for(const g of h||[])g.status==="rejected"&&p(g.reason);return s().catch(p)})};var xt="-ms-",pa="-moz-",ot="-webkit-",xm="comm",Ql="rule",Sd="decl",Dx="@import",Bx="@namespace",ym="@keyframes",Hx="@layer",bm=Math.abs,jd=String.fromCharCode,rd=Object.assign;function Ux(e,s){return Yt(e,0)^45?(((s<<2^Yt(e,0))<<2^Yt(e,1))<<2^Yt(e,2))<<2^Yt(e,3):0}function vm(e){return e.trim()}function ls(e,s){return(e=s.exec(e))?e[0]:e}function We(e,s,i){return e.replace(s,i)}function Cl(e,s,i){return e.indexOf(s,i)}function Yt(e,s){return e.charCodeAt(s)|0}function yo(e,s,i){return e.slice(s,i)}function vr(e){return e.length}function wm(e){return e.length}function ia(e,s){return s.push(e),e}function Wx(e,s){return e.map(s).join("")}function ah(e,s){return e.filter(function(i){return!ls(i,s)})}var Xl=1,pi=1,Sm=0,ir=0,Bt=0,mi="";function Jl(e,s,i,l,d,p,h,g){return{value:e,root:s,parent:i,type:l,props:d,children:p,line:Xl,column:pi,length:h,return:"",siblings:g}}function zs(e,s){return rd(Jl("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},s)}function Jo(e){for(;e.root;)e=zs(e.root,{children:[e]});ia(e,e.siblings)}function Vx(){return Bt}function Gx(){return Bt=ir>0?Yt(mi,--ir):0,pi--,Bt===10&&(pi=1,Xl--),Bt}function jr(){return Bt=ir<Sm?Yt(mi,ir++):0,pi++,Bt===10&&(pi=1,Xl++),Bt}function Os(){return Yt(mi,ir)}function $l(){return ir}function Zl(e,s){return yo(mi,e,s)}function ma(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function qx(e){return Xl=pi=1,Sm=vr(mi=e),ir=0,[]}function Kx(e){return mi="",e}function Cu(e){return vm(Zl(ir-1,sd(e===91?e+2:e===40?e+1:e)))}function Yx(e){for(;(Bt=Os())&&Bt<33;)jr();return ma(e)>2||ma(Bt)>3?"":" "}function Qx(e,s){for(;--s&&jr()&&!(Bt<48||Bt>102||Bt>57&&Bt<65||Bt>70&&Bt<97););return Zl(e,$l()+(s<6&&Os()==32&&jr()==32))}function sd(e){for(;jr();)switch(Bt){case e:return ir;case 34:case 39:e!==34&&e!==39&&sd(Bt);break;case 40:e===41&&sd(e);break;case 92:jr();break}return ir}function Xx(e,s){for(;jr()&&e+Bt!==57;)if(e+Bt===84&&Os()===47)break;return"/*"+Zl(s,ir-1)+"*"+jd(e===47?e:jr())}function Jx(e){for(;!ma(Os());)jr();return Zl(e,ir)}function Zx(e){return Kx(Rl("",null,null,null,[""],e=qx(e),0,[0],e))}function Rl(e,s,i,l,d,p,h,g,x){for(var B=0,C=0,I=h,L=0,X=0,re=0,se=1,U=1,V=1,E=0,R="",ue=d,Y=p,de=l,oe=R;U;)switch(re=E,E=jr()){case 40:if(re!=108&&Yt(oe,I-1)==58){Cl(oe+=We(Cu(E),"&","&\f"),"&\f",bm(B?g[B-1]:0))!=-1&&(V=-1);break}case 34:case 39:case 91:oe+=Cu(E);break;case 9:case 10:case 13:case 32:oe+=Yx(re);break;case 92:oe+=Qx($l()-1,7);continue;case 47:switch(Os()){case 42:case 47:ia(e0(Xx(jr(),$l()),s,i,x),x),(ma(re||1)==5||ma(Os()||1)==5)&&vr(oe)&&yo(oe,-1,void 0)!==" "&&(oe+=" ");break;default:oe+="/"}break;case 123*se:g[B++]=vr(oe)*V;case 125*se:case 59:case 0:switch(E){case 0:case 125:U=0;case 59+C:V==-1&&(oe=We(oe,/\f/g,"")),X>0&&(vr(oe)-I||se===0&&re===47)&&ia(X>32?ch(oe+";",l,i,I-1,x):ch(We(oe," ","")+";",l,i,I-2,x),x);break;case 59:oe+=";";default:if(ia(de=lh(oe,s,i,B,C,d,g,R,ue=[],Y=[],I,p),p),E===123)if(C===0)Rl(oe,s,de,de,ue,p,I,g,Y);else{switch(L){case 99:if(Yt(oe,3)===110)break;case 108:if(Yt(oe,2)===97)break;default:C=0;case 100:case 109:case 115:}C?Rl(e,de,de,l&&ia(lh(e,de,de,0,0,d,g,R,d,ue=[],I,Y),Y),d,Y,I,g,l?ue:Y):Rl(oe,de,de,de,[""],Y,0,g,Y)}}B=C=X=0,se=V=1,R=oe="",I=h;break;case 58:I=1+vr(oe),X=re;default:if(se<1){if(E==123)--se;else if(E==125&&se++==0&&Gx()==125)continue}switch(oe+=jd(E),E*se){case 38:V=C>0?1:(oe+="\f",-1);break;case 44:g[B++]=(vr(oe)-1)*V,V=1;break;case 64:Os()===45&&(oe+=Cu(jr())),L=Os(),C=I=vr(R=oe+=Jx($l())),E++;break;case 45:re===45&&vr(oe)==2&&(se=0)}}return p}function lh(e,s,i,l,d,p,h,g,x,B,C,I){for(var L=d-1,X=d===0?p:[""],re=wm(X),se=0,U=0,V=0;se<l;++se)for(var E=0,R=yo(e,L+1,L=bm(U=h[se])),ue=e;E<re;++E)(ue=vm(U>0?X[E]+" "+R:We(R,/&\f/g,X[E])))&&(x[V++]=ue);return Jl(e,s,i,d===0?Ql:g,x,B,C,I)}function e0(e,s,i,l){return Jl(e,s,i,xm,jd(Vx()),yo(e,2,-2),0,l)}function ch(e,s,i,l,d){return Jl(e,s,i,Sd,yo(e,0,l),yo(e,l+1,-1),l,d)}function jm(e,s,i){switch(Ux(e,s)){case 5103:return ot+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return ot+e+e;case 4855:return ot+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return pa+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return ot+e+pa+e+xt+e+e;case 5936:switch(Yt(e,s+11)){case 114:return ot+e+xt+We(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return ot+e+xt+We(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return ot+e+xt+We(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return ot+e+xt+e+e;case 6165:return ot+e+xt+"flex-"+e+e;case 5187:return ot+e+We(e,/(\w+).+(:[^]+)/,ot+"box-$1$2"+xt+"flex-$1$2")+e;case 5443:return ot+e+xt+"flex-item-"+We(e,/flex-|-self/g,"")+(ls(e,/flex-|baseline/)?"":xt+"grid-row-"+We(e,/flex-|-self/g,""))+e;case 4675:return ot+e+xt+"flex-line-pack"+We(e,/align-content|flex-|-self/g,"")+e;case 5548:return ot+e+xt+We(e,"shrink","negative")+e;case 5292:return ot+e+xt+We(e,"basis","preferred-size")+e;case 6060:return ot+"box-"+We(e,"-grow","")+ot+e+xt+We(e,"grow","positive")+e;case 4554:return ot+We(e,/([^-])(transform)/g,"$1"+ot+"$2")+e;case 6187:return We(We(We(e,/(zoom-|grab)/,ot+"$1"),/(image-set)/,ot+"$1"),e,"")+e;case 5495:case 3959:return We(e,/(image-set\([^]*)/,ot+"$1$`$1");case 4968:return We(We(e,/(.+:)(flex-)?(.*)/,ot+"box-pack:$3"+xt+"flex-pack:$3"),/space-between/,"justify")+ot+e+e;case 4200:if(!ls(e,/flex-|baseline/))return xt+"grid-column-align"+yo(e,s)+e;break;case 2592:case 3360:return xt+We(e,"template-","")+e;case 4384:case 3616:return i&&i.some(function(l,d){return s=d,ls(l.props,/grid-\w+-end/)})?~Cl(e+(i=i[s].value),"span",0)?e:xt+We(e,"-start","")+e+xt+"grid-row-span:"+(~Cl(i,"span",0)?ls(i,/\d+/):+ls(i,/\d+/)-+ls(e,/\d+/))+";":xt+We(e,"-start","")+e;case 4896:case 4128:return i&&i.some(function(l){return ls(l.props,/grid-\w+-start/)})?e:xt+We(We(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return We(e,/(.+)-inline(.+)/,ot+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(vr(e)-1-s>6)switch(Yt(e,s+1)){case 109:if(Yt(e,s+4)!==45)break;case 102:return We(e,/(.+:)(.+)-([^]+)/,"$1"+ot+"$2-$3$1"+pa+(Yt(e,s+3)==108?"$3":"$2-$3"))+e;case 115:return~Cl(e,"stretch",0)?jm(We(e,"stretch","fill-available"),s,i)+e:e}break;case 5152:case 5920:return We(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(l,d,p,h,g,x,B){return xt+d+":"+p+B+(h?xt+d+"-span:"+(g?x:+x-+p)+B:"")+e});case 4949:if(Yt(e,s+6)===121)return We(e,":",":"+ot)+e;break;case 6444:switch(Yt(e,Yt(e,14)===45?18:11)){case 120:return We(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+ot+(Yt(e,14)===45?"inline-":"")+"box$3$1"+ot+"$2$3$1"+xt+"$2box$3")+e;case 100:return We(e,":",":"+xt)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return We(e,"scroll-","scroll-snap-")+e}return e}function Hl(e,s){for(var i="",l=0;l<e.length;l++)i+=s(e[l],l,e,s)||"";return i}function t0(e,s,i,l){switch(e.type){case Hx:if(e.children.length)break;case Dx:case Bx:case Sd:return e.return=e.return||e.value;case xm:return"";case ym:return e.return=e.value+"{"+Hl(e.children,l)+"}";case Ql:if(!vr(e.value=e.props.join(",")))return""}return vr(i=Hl(e.children,l))?e.return=e.value+"{"+i+"}":""}function n0(e){var s=wm(e);return function(i,l,d,p){for(var h="",g=0;g<s;g++)h+=e[g](i,l,d,p)||"";return h}}function r0(e){return function(s){s.root||(s=s.return)&&e(s)}}function s0(e,s,i,l){if(e.length>-1&&!e.return)switch(e.type){case Sd:e.return=jm(e.value,e.length,i);return;case ym:return Hl([zs(e,{value:We(e.value,"@","@"+ot)})],l);case Ql:if(e.length)return Wx(i=e.props,function(d){switch(ls(d,l=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":Jo(zs(e,{props:[We(d,/:(read-\w+)/,":"+pa+"$1")]})),Jo(zs(e,{props:[d]})),rd(e,{props:ah(i,l)});break;case"::placeholder":Jo(zs(e,{props:[We(d,/:(plac\w+)/,":"+ot+"input-$1")]})),Jo(zs(e,{props:[We(d,/:(plac\w+)/,":"+pa+"$1")]})),Jo(zs(e,{props:[We(d,/:(plac\w+)/,xt+"input-$1")]})),Jo(zs(e,{props:[d]})),rd(e,{props:ah(i,l)});break}return""})}}var ci={};function cs(e,...s){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${s.length>0?` Args: ${s.join(", ")}`:""}`)}var $u,Ru;const fi=typeof process<"u"&&ci!==void 0&&(ci.REACT_APP_SC_ATTR||ci.SC_ATTR)||"data-styled",km="active",Nm="data-styled-version",ec="6.6.0",kd=`/*!sc*/
`,fa=typeof window<"u"&&typeof document<"u";if(!en.createContext)throw cs(19);function uh(e){if(typeof process<"u"&&ci!==void 0){const s=ci[e];if(s!==void 0&&s!=="")return s!=="false"}}const o0=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(Ru=($u=uh("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&$u!==void 0?$u:uh("SC_DISABLE_SPEEDY"))!==null&&Ru!==void 0?Ru:typeof process<"u"&&ci!==void 0&&!1),_m="sc-keyframes-",i0={};let Il=new Map,Ul=new Map,Al=1;const aa=e=>{if(Il.has(e))return Il.get(e);for(;Ul.has(Al);)Al++;const s=Al++;return Il.set(e,s),Ul.set(s,e),s},a0=e=>Ul.get(e),l0=(e,s)=>{Al=s+1,Il.set(e,s),Ul.set(s,e)},Nd=Object.freeze([]),hi=Object.freeze({});function Em(e,s,i=hi){return e.theme!==i.theme&&e.theme||s||i.theme}const c0=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,u0=/(^-|-$)/g;function Cm(e){return e.replace(c0,"-").replace(u0,"")}const d0=/(a)(d)/gi,dh=e=>String.fromCharCode(e+(e>25?39:97));function _d(e){let s,i="";for(s=Math.abs(e);s>52;s=s/52|0)i=dh(s%52)+i;return(dh(s%52)+i).replace(d0,"$1-$2")}const od=5381,go=(e,s)=>{let i=s.length;for(;i;)e=33*e^s.charCodeAt(--i);return e},$m=e=>go(od,e);function Ed(e){return _d($m(e)>>>0)}function p0(e){return e.displayName||e.name||"Component"}function id(e){return typeof e=="string"&&!0}function f0(e){return id(e)?`styled.${e}`:`Styled(${p0(e)})`}const Rm=Symbol.for("react.memo"),h0=Symbol.for("react.forward_ref"),m0={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},g0={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},Im={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},x0={[h0]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[Rm]:Im};function ph(e){return("type"in(s=e)&&s.type.$$typeof)===Rm?Im:"$$typeof"in e?x0[e.$$typeof]:m0;var s}const y0=Object.defineProperty,b0=Object.getOwnPropertyNames,v0=Object.getOwnPropertySymbols,w0=Object.getOwnPropertyDescriptor,S0=Object.getPrototypeOf,j0=Object.prototype;function Am(e,s,i){if(typeof s!="string"){const l=S0(s);l&&l!==j0&&Am(e,l,i);const d=b0(s).concat(v0(s)),p=ph(e),h=ph(s);for(let g=0;g<d.length;++g){const x=d[g];if(!(x in g0||i&&i[x]||h&&x in h||p&&x in p)){const B=w0(s,x);try{y0(e,x,B)}catch{}}}}return e}function gi(e){return typeof e=="function"}const k0=Symbol.for("react.forward_ref");function Cd(e){return e!=null&&(typeof e=="object"||typeof e=="function")&&e.$$typeof===k0&&"styledComponentId"in e}function la(e,s){return e&&s?e+" "+s:e||s||""}function Wl(e,s){return e.join("")}function ga(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function ad(e,s,i=!1){if(!i&&!ga(e)&&!Array.isArray(e))return s;if(Array.isArray(s))for(let l=0;l<s.length;l++)e[l]=ad(e[l],s[l]);else if(ga(s))for(const l in s)e[l]=ad(e[l],s[l]);return e}function $d(e,s){Object.defineProperty(e,"toString",{value:s})}const N0=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let s=this._cIndex;if(e>this._cGroup)for(let i=this._cGroup;i<e;i++)s+=this.groupSizes[i];else for(let i=this._cGroup-1;i>=e;i--)s-=this.groupSizes[i];return this._cGroup=e,this._cIndex=s,s}insertRules(e,s){if(e>=this.groupSizes.length){const d=this.groupSizes,p=d.length;let h=p;for(;e>=h;)if(h<<=1,h<0)throw cs(16,`${e}`);this.groupSizes=new Uint32Array(h),this.groupSizes.set(d),this.length=h;for(let g=p;g<h;g++)this.groupSizes[g]=0}let i=this.indexOfGroup(e+1),l=0;for(let d=0,p=s.length;d<p;d++)this.tag.insertRule(i,s[d])&&(this.groupSizes[e]++,i++,l++);l>0&&this._cGroup>e&&(this._cIndex+=l)}clearGroup(e){if(e<this.length){const s=this.groupSizes[e],i=this.indexOfGroup(e),l=i+s;this.groupSizes[e]=0;for(let d=i;d<l;d++)this.tag.deleteRule(i);s>0&&this._cGroup>e&&(this._cIndex-=s)}}getGroup(e){let s="";if(e>=this.length||this.groupSizes[e]===0)return s;const i=this.groupSizes[e],l=this.indexOfGroup(e),d=l+i;for(let p=l;p<d;p++)s+=this.tag.getRule(p)+kd;return s}},_0=`style[${fi}][${Nm}="${ec}"]`,E0=new RegExp(`^${fi}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),fh=e=>typeof ShadowRoot<"u"&&e instanceof ShadowRoot||"host"in e&&e.nodeType===11,ld=e=>{if(!e)return document;if(fh(e))return e;if("getRootNode"in e){const s=e.getRootNode();if(fh(s))return s}return document},C0=(e,s,i)=>{const l=i.split(",");let d;for(let p=0,h=l.length;p<h;p++)(d=l[p])&&e.registerName(s,d)},$0=(e,s)=>{var i;const l=((i=s.textContent)!==null&&i!==void 0?i:"").split(kd),d=[];for(let p=0,h=l.length;p<h;p++){const g=l[p].trim();if(!g)continue;const x=g.match(E0);if(x){const B=0|parseInt(x[1],10),C=x[2];B!==0&&(l0(C,B),C0(e,C,x[3]),e.getTag().insertRules(B,d)),d.length=0}else d.push(g)}},Iu=e=>{const i=ld(e.options.target).querySelectorAll(_0);for(let l=0,d=i.length;l<d;l++){const p=i[l];p&&p.getAttribute(fi)!==km&&($0(e,p),p.parentNode&&p.parentNode.removeChild(p))}};let Gi=!1;function R0(){if(Gi!==!1)return Gi;if(typeof document<"u"){const e=document.head.querySelector('meta[property="csp-nonce"]');if(e)return Gi=e.nonce||e.getAttribute("content")||void 0;const s=document.head.querySelector('meta[name="sc-nonce"]');if(s)return Gi=s.getAttribute("content")||void 0}return Gi=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const Tm=(e,s)=>{if(typeof document>"u")throw cs(20);const i=document.head,l=e||i,d=document.createElement("style"),p=(x=>{const B=Array.from(x.querySelectorAll(`style[${fi}]`));return B[B.length-1]})(l),h=p!==void 0?p.nextSibling:null;d.setAttribute(fi,km),d.setAttribute(Nm,ec);const g=s||R0();return g&&d.setAttribute("nonce",g),l.insertBefore(d,h),d},I0=class{constructor(e,s){this.element=Tm(e,s),this.element.appendChild(document.createTextNode("")),this.sheet=(i=>{var l;if(i.sheet)return i.sheet;const d=(l=i.getRootNode().styleSheets)!==null&&l!==void 0?l:document.styleSheets;for(let p=0,h=d.length;p<h;p++){const g=d[p];if(g.ownerNode===i)return g}throw cs(17)})(this.element),this.length=0}insertRule(e,s){try{return this.sheet.insertRule(s,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){const s=this.sheet.cssRules[e];return s&&s.cssText?s.cssText:""}},A0=class{constructor(e,s){this.element=Tm(e,s),this.nodes=this.element.childNodes,this.length=0}insertRule(e,s){if(e<=this.length&&e>=0){const i=document.createTextNode(s);return this.element.insertBefore(i,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:""}};let hh=fa;const T0={isServer:!fa,useCSSOMInjection:!o0};class ya{static registerId(s){return aa(s)}constructor(s=hi,i={},l){this.options=Object.assign(Object.assign({},T0),s),this.gs=i,this.keyframeIds=new Set,this.names=new Map(l),this.server=!!s.isServer,!this.server&&fa&&hh&&(hh=!1,Iu(this)),$d(this,()=>(d=>{const p=d.getTag(),{length:h}=p;let g="";for(let x=0;x<h;x++){const B=a0(x);if(B===void 0)continue;const C=d.names.get(B);if(C===void 0||!C.size)continue;const I=p.getGroup(x);if(I.length===0)continue;const L=fi+".g"+x+'[id="'+B+'"]';let X="";for(const re of C)re.length>0&&(X+=re+",");g+=I+L+'{content:"'+X+'"}'+kd}return g})(this))}rehydrate(){!this.server&&fa&&Iu(this)}reconstructWithOptions(s,i=!0){const l=new ya(Object.assign(Object.assign({},this.options),s),this.gs,i&&this.names||void 0);return l.keyframeIds=new Set(this.keyframeIds),!this.server&&fa&&s.target!==this.options.target&&ld(this.options.target)!==ld(s.target)&&Iu(l),l}allocateGSInstance(s){return this.gs[s]=(this.gs[s]||0)+1}getTag(){return this.tag||(this.tag=(s=(({useCSSOMInjection:i,target:l,nonce:d})=>i?new I0(l,d):new A0(l,d))(this.options),new N0(s)));var s}hasNameForId(s,i){var l,d;return(d=(l=this.names.get(s))===null||l===void 0?void 0:l.has(i))!==null&&d!==void 0&&d}registerName(s,i){aa(s),s.startsWith(_m)&&this.keyframeIds.add(s);const l=this.names.get(s);l?l.add(i):this.names.set(s,new Set([i]))}insertRules(s,i,l){this.registerName(s,i),this.getTag().insertRules(aa(s),l)}clearNames(s){this.names.has(s)&&this.names.get(s).clear()}clearRules(s){this.getTag().clearGroup(aa(s)),this.clearNames(s)}clearTag(){this.tag=void 0}}const Pm=new WeakSet,P0={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function M0(e,s){return s==null||typeof s=="boolean"||s===""?"":typeof s!="number"||s===0||e in P0||e.startsWith("--")?String(s).trim():s+"px"}const mo=47;function mh(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let s="";for(let i=0;i<e.length;i++){const l=e.charCodeAt(i);s+=l>=65&&l<=90?"-"+String.fromCharCode(l+32):e[i]}return s.startsWith("ms-")?"-"+s:s}const Mm=Symbol.for("sc-keyframes");function z0(e){return typeof e=="object"&&e!==null&&Mm in e}function zm(e){return gi(e)&&!(e.prototype&&e.prototype.isReactComponent)}const Lm=e=>e==null||e===!1||e==="",L0=Symbol.for("react.client.reference");function gh(e){return e.$$typeof===L0}function Om(e,s){for(const i in e){const l=e[i];e.hasOwnProperty(i)&&!Lm(l)&&(Array.isArray(l)&&Pm.has(l)||gi(l)?s.push(mh(i)+":",l,";"):ga(l)?(s.push(i+" {"),Om(l,s),s.push("}")):s.push(mh(i)+": "+M0(i,l)+";"))}}function Fs(e,s,i,l,d=[]){if(Lm(e))return d;const p=typeof e;if(p==="string")return d.push(e),d;if(p==="function"){if(gh(e))return d;if(zm(e)&&s){const h=e(s);return Fs(h,s,i,l,d)}return d.push(e),d}if(Array.isArray(e)){for(let h=0;h<e.length;h++)Fs(e[h],s,i,l,d);return d}return Cd(e)?(d.push(`.${e.styledComponentId}`),d):z0(e)?(i?(e.inject(i,l),d.push(e.getName(l))):d.push(e),d):gh(e)?d:ga(e)?e.toString!==Object.prototype.toString?(d.push(e.toString()),d):(Om(e,d),d):(d.push(e.toString()),d)}const O0=$m(ec);class F0{constructor(s,i,l){this.rules=s,this.componentId=i,this.baseHash=go(O0,i),this.baseStyle=l,ya.registerId(i)}generateAndInjectStyles(s,i,l){let d=this.baseStyle?this.baseStyle.generateAndInjectStyles(s,i,l):"";{let p="";for(let h=0;h<this.rules.length;h++){const g=this.rules[h];if(typeof g=="string")p+=g;else if(g)if(zm(g)){const x=g(s);typeof x=="string"?p+=x:x!=null&&x!==!1&&(p+=Wl(Fs(x,s,i,l)))}else p+=Wl(Fs(g,s,i,l))}if(p){this.dynamicNameCache||(this.dynamicNameCache=new Map);const h=l.hash?l.hash+p:p;let g=this.dynamicNameCache.get(h);if(!g){if(g=_d(go(go(this.baseHash,l.hash),p)>>>0),this.dynamicNameCache.size>=200){const x=this.dynamicNameCache.keys().next().value;x!==void 0&&this.dynamicNameCache.delete(x)}this.dynamicNameCache.set(h,g)}if(!i.hasNameForId(this.componentId,g)){const x=l(p,"."+g,void 0,this.componentId);i.insertRules(this.componentId,g,x)}d=la(d,g)}}return d}}const D0=/&/g;function Fm(e,s){let i=0;for(;--s>=0&&e.charCodeAt(s)===92;)i++;return!(1&~i)}function Au(e){const s=e.length;let i="",l=0,d=0,p=0,h=!1,g=!1;for(let x=0;x<s;x++){const B=e.charCodeAt(x);if(p!==0||h||B!==mo||e.charCodeAt(x+1)!==42)if(h)B===42&&e.charCodeAt(x+1)===mo&&(h=!1,x++);else if(B!==34&&B!==39||Fm(e,x)){if(p===0)if(B===123)d++;else if(B===125){if(d--,d<0){g=!0;let C=x+1;for(;C<s;){const I=e.charCodeAt(C);if(I===59||I===10)break;C++}C<s&&e.charCodeAt(C)===59&&C++,d=0,x=C-1,l=C;continue}d===0&&(i+=e.substring(l,x+1),l=x+1)}else B===59&&d===0&&(i+=e.substring(l,x+1),l=x+1)}else p===0?p=B:p===B&&(p=0);else h=!0,x++}return g||d!==0||p!==0?(l<s&&d===0&&p===0&&(i+=e.substring(l)),i):e}function Dm(e,s){const i=s+" ",l=","+i;for(let d=0;d<e.length;d++){const p=e[d];if(p.type==="rule"){p.value=(i+p.value).replaceAll(",",l);const h=p.props,g=[];for(let x=0;x<h.length;x++)g[x]=i+h[x];p.props=g}Array.isArray(p.children)&&p.type!=="@keyframes"&&Dm(p.children,s)}return e}function B0({options:e=hi,plugins:s=Nd}=hi){let i,l,d;const p=(L,X,re)=>re.startsWith(l)&&re.endsWith(l)&&re.replaceAll(l,"").length>0?`.${i}`:L,h=s.slice();h.push(L=>{L.type===Ql&&L.value.includes("&")&&(d||(d=new RegExp(`\\${l}\\b`,"g")),L.props[0]=L.props[0].replace(D0,l).replace(d,p))}),e.prefix&&h.push(s0),h.push(t0);let g=[];const x=n0(h.concat(r0(L=>g.push(L)))),B=(L,X="",re="",se="&")=>{i=se,l=X,d=void 0;const U=(function(E){const R=E.indexOf("//")!==-1,ue=E.indexOf("}")!==-1;if(!R&&!ue)return E;if(!R)return Au(E);const Y=E.length;let de="",oe=0,je=0,y=0,Fe=0,ge=0,ye=!1;for(;je<Y;){const F=E.charCodeAt(je);if(F!==34&&F!==39||Fm(E,je))if(y===0)if(F===mo&&je+1<Y&&E.charCodeAt(je+1)===42){for(je+=2;je+1<Y&&(E.charCodeAt(je)!==42||E.charCodeAt(je+1)!==mo);)je++;je+=2}else if(F!==40)if(F!==41)if(Fe>0)je++;else if(F===42&&je+1<Y&&E.charCodeAt(je+1)===mo)de+=E.substring(oe,je),je+=2,oe=je,ye=!0;else if(F===mo&&je+1<Y&&E.charCodeAt(je+1)===mo){for(de+=E.substring(oe,je);je<Y&&E.charCodeAt(je)!==10;)je++;oe=je,ye=!0}else F===123?ge++:F===125&&ge--,je++;else Fe>0&&Fe--,je++;else Fe++,je++;else je++;else y===0?y=F:y===F&&(y=0),je++}return ye?(oe<Y&&(de+=E.substring(oe)),ge===0?de:Au(de)):ge===0?E:Au(E)})(L);let V=Zx(re||X?re+" "+X+" { "+U+" }":U);return e.namespace&&(V=Dm(V,e.namespace)),g=[],Hl(V,x),g},C=e;let I=od;for(let L=0;L<s.length;L++)s[L].name||cs(15),I=go(I,s[L].name);return C!=null&&C.namespace&&(I=go(I,C.namespace)),C!=null&&C.prefix&&(I=go(I,"p")),B.hash=I!==od?I.toString():"",B}const H0=new ya,cd=B0(),Bm=en.createContext({shouldForwardProp:void 0,styleSheet:H0,stylis:cd,stylisPlugins:void 0});Bm.Consumer;function Hm(){return en.useContext(Bm)}const xa=en.createContext(void 0);xa.Consumer;function Tl(e){const s=en.useContext(xa),i=en.useMemo(()=>(function(l,d){if(!l)throw cs(14);if(gi(l))return l(d);if(Array.isArray(l)||typeof l!="object")throw cs(8);return d?Object.assign(Object.assign({},d),l):l})(e.theme,s),[e.theme,s]);return e.children?en.createElement(xa.Provider,{value:i},e.children):null}const Tu={};function U0(e,s){const i=typeof e!="string"?"sc":Cm(e);Tu[i]=(Tu[i]||0)+1;const l=i+"-"+Ed(ec+i+Tu[i]);return s?s+"-"+l:l}function W0(e,s,i){const l=Cd(e),d=e,p=!id(e),{attrs:h=Nd,componentId:g=U0(s.displayName,s.parentComponentId),displayName:x=f0(e)}=s,B=s.displayName&&s.componentId?Cm(s.displayName)+"-"+s.componentId:s.componentId||g,C=l&&d.attrs?d.attrs.concat(h).filter(Boolean):h;let{shouldForwardProp:I}=s;if(l&&d.shouldForwardProp){const se=d.shouldForwardProp;if(s.shouldForwardProp){const U=s.shouldForwardProp;I=(V,E)=>se(V,E)&&U(V,E)}else I=se}const L=new F0(i,B,l?d.componentStyle:void 0);function X(se,U){return(function(V,E,R){const{attrs:ue,componentStyle:Y,defaultProps:de,foldedComponentIds:oe,styledComponentId:je,target:y}=V,Fe=en.useContext(xa),ge=Hm(),ye=V.shouldForwardProp||ge.shouldForwardProp,F=Em(E,Fe,de)||hi,[ie,ze]=(function(S,D,ke){const pe=Object.assign(Object.assign({},D),{className:void 0,theme:ke});let Me=null;const xe=S.length>1;for(let G=0;G<S.length;G++){const le=S[G],Pe=gi(le)?le(xe?Object.assign({},pe):pe):le;for(const O in Pe)O==="className"?pe.className=la(pe.className,Pe[O]):O==="style"?pe.style=Object.assign(Object.assign({},pe.style),Pe[O]):Pe[O]===void 0?O in pe&&(pe[O]!==void 0&&(Me||(Me=[])).push(O),pe[O]=void 0):pe[O]=Pe[O]}return"className"in D&&typeof D.className=="string"&&(pe.className=la(pe.className,D.className)),[pe,Me]})(ue,E,F),Re=Y.generateAndInjectStyles(ie,ge.styleSheet,ge.stylis),Se=ie.as||y,A=id(Se),W=(function(S,D,ke,pe,Me,xe){const G={};for(const le in S)le[0]==="$"||le==="as"||le==="theme"&&S.theme===ke||(le==="forwardedAs"?S.forwardedAs!==void 0&&(G.as=S.forwardedAs):S[le]===void 0?le==="className"||Me||xe!==null&&xe.indexOf(le)!==-1||pe&&!pe(le,D)||(G[le]=void 0):pe&&!pe(le,D)||(G[le]=S[le]));return G})(ie,Se,F,ye,A,ze);let Q=la(oe,je);return Re&&(Q+=" "+Re),ie.className&&(Q+=" "+ie.className),W[A&&Se.includes("-")?"class":"className"]=Q,R&&(W.ref=R),w.createElement(Se,W)})(re,se,U)}X.displayName=x;let re=en.forwardRef(X);return re.attrs=C,re.componentStyle=L,re.displayName=x,re.shouldForwardProp=I,re.foldedComponentIds=l?la(d.foldedComponentIds,d.styledComponentId):"",re.styledComponentId=B,re.target=l?d.target:e,Object.defineProperty(re,"defaultProps",{get(){return this._foldedDefaultProps},set(se){this._foldedDefaultProps=l?(function(U,...V){for(const E of V)ad(U,E,!0);return U})({},d.defaultProps,se):se}}),$d(re,()=>`.${re.styledComponentId}`),p&&Am(re,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),re}var V0=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function xh(e,s){const i=[e[0]];for(let l=0,d=s.length;l<d;l+=1)i.push(s[l],e[l+1]);return i}const yh=e=>(Pm.add(e),e);function Rd(e,...s){if(gi(e)||ga(e))return yh(Fs(xh(Nd,[e,...s])));const i=e;return s.length===0&&i.length===1&&typeof i[0]=="string"?Fs(i):yh(Fs(xh(i,s)))}function ud(e,s,i=hi){if(!s)throw cs(1,s);const l=(d,...p)=>e(s,i,Rd(d,...p));return l.attrs=d=>ud(e,s,Object.assign(Object.assign({},i),{attrs:Array.prototype.concat(i.attrs,d).filter(Boolean)})),l.withConfig=d=>ud(e,s,Object.assign(Object.assign({},i),d)),l}const Um=e=>ud(W0,e),_=Um;V0.forEach(e=>{_[e]=Um(e)});class G0{constructor(s,i){this.instanceRules=new Map,this.rules=s,this.componentId=i,this.isStatic=(function(l){for(let d=0;d<l.length;d+=1){const p=l[d];if(gi(p)&&!Cd(p))return!1}return!0})(s),ya.registerId(this.componentId)}removeStyles(s,i){this.instanceRules.delete(s),this.rebuildGroup(i)}renderStyles(s,i,l,d){const p=this.componentId;if(this.isStatic){if(l.hasNameForId(p,p+s))this.instanceRules.has(s)||this.computeRules(s,i,l,d);else{const g=this.computeRules(s,i,l,d);l.insertRules(p,g.name,g.rules)}return}const h=this.instanceRules.get(s);if(this.computeRules(s,i,l,d),!l.server&&h){const g=h.rules,x=this.instanceRules.get(s).rules;if(g.length===x.length){let B=!0;for(let C=0;C<g.length;C++)if(g[C]!==x[C]){B=!1;break}if(B)return}}this.rebuildGroup(l)}computeRules(s,i,l,d){const p=Wl(Fs(this.rules,i,l,d)),h={name:this.componentId+s,rules:d(p,"")};return this.instanceRules.set(s,h),h}rebuildGroup(s){const i=this.componentId;s.clearRules(i);for(const l of this.instanceRules.values())s.insertRules(i,l.name,l.rules)}}function q0(e,...s){const i=Rd(e,...s),l=`sc-global-${Ed(JSON.stringify(i))}`,d=new G0(i,l),p=g=>{const x=Hm(),B=en.useContext(xa);let C;{const I=en.useRef(null);I.current===null&&(I.current=x.styleSheet.allocateGSInstance(l)),C=I.current}x.styleSheet.server&&h(C,g,x.styleSheet,B,x.stylis);{const I=d.isStatic?[C,x.styleSheet,d]:[C,g,x.styleSheet,B,x.stylis,d],L=en.useRef(d);en.useLayoutEffect(()=>{x.styleSheet.server||(L.current!==d&&(x.styleSheet.clearRules(l),L.current=d),h(C,g,x.styleSheet,B,x.stylis))},I),en.useLayoutEffect(()=>()=>{x.styleSheet.server||d.removeStyles(C,x.styleSheet)},[C,x.styleSheet,d])}return x.styleSheet.server&&d.instanceRules.delete(C),null};function h(g,x,B,C,I){if(d.isStatic)d.renderStyles(g,i0,B,I);else{const L=Object.assign(Object.assign({},x),{theme:Em(x,C,p.defaultProps)});d.renderStyles(g,L,B,I)}}return en.memo(p)}var Wm;class K0{constructor(s,i){this[Wm]=!0,this.inject=(l,d=cd)=>{const p=this.getName(d);if(!l.hasNameForId(this.id,p)){const h=d(this.rules,p,"@keyframes");l.insertRules(this.id,p,h)}},this.name=s,this.id=_m+s,this.rules=i,aa(this.id),$d(this,()=>{throw cs(12,String(this.name))})}getName(s=cd){return s.hash?this.name+_d(+s.hash>>>0):this.name}}function ba(e,...s){const i=Wl(Rd(e,...s)),l=Ed(i);return new K0(l,i)}Wm=Mm;const he={colors:{bgCanvas:"#F4F5F2",bgSurface:"#FFFFFF",bgSurfaceSubtle:"#F6F7F4",bgSurfaceHover:"#EEF1EC",bgElevated:"#FFFFFF",bgGlassHeavy:"rgba(255, 255, 255, 0.96)",borderSubtle:"rgba(30, 36, 32, 0.09)",borderStrong:"rgba(30, 36, 32, 0.18)",textPrimary:"#1E2420",textSecondary:"#5B655F",textMuted:"#7B857F",brandPrimary:"#2D6A4F",brandPrimaryHover:"#23533D",brandPrimaryLight:"#52796B",brandPrimarySubtle:"rgba(45, 106, 79, 0.09)",accentMuted:"#3E5C52",status:{NORMAL:"#2D6A4F",WARNING:"#B45309",CRITICAL:"#C81E1E",OFFLINE:"#64748B"},statusBg:{NORMAL:"rgba(45, 106, 79, 0.10)",WARNING:"rgba(180, 83, 9, 0.10)",CRITICAL:"rgba(200, 30, 30, 0.09)",OFFLINE:"rgba(100, 116, 139, 0.11)"}},radius:{sm:"6px",md:"10px",lg:"12px",pill:"999px"},motion:{ease:"cubic-bezier(0.2, 0.8, 0.2, 1)",fast:"150ms",press:"90ms",panel:"200ms"},shadows:{sm:"0 1px 2px rgba(30, 36, 32, 0.04)",md:"0 6px 20px rgba(30, 36, 32, 0.07)",lg:"0 18px 44px rgba(30, 36, 32, 0.12)"},fonts:{sans:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",display:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",mono:"'JetBrains Mono', 'Consolas', monospace"}},Y0={LOW:"Baixo",MEDIUM:"Médio",HIGH:"Alto"};function Id(e,s="2.3.0"){if(!e||typeof e!="string")return!1;const i=p=>{const h=String(p).match(/(\d+)\.(\d+)(?:\.(\d+))?/);return h?[Number(h[1]),Number(h[2]),Number(h[3]||0)]:null},l=i(e),d=i(s);if(!l||!d)return!1;for(let p=0;p<3;p+=1){if(l[p]<d[p])return!0;if(l[p]>d[p])return!1}return!1}const Q0=/Ã[\u0080-\u00BF]|Â[\u0080-\u00BF]/;function fe(e){if(!e||typeof e!="string")return e||"";if(!Q0.test(e))return e;try{const s=new Uint8Array(e.length);for(let l=0;l<e.length;l++){const d=e.charCodeAt(l);if(d>255)return e;s[l]=d&255}const i=new TextDecoder("utf-8",{fatal:!1}).decode(s);if(!i.includes("�"))return i}catch{}return e.replace(/Ã“/g,"Ó").replace(/Ã§/g,"ç").replace(/Ã£/g,"ã").replace(/Ã¡/g,"á").replace(/Ã©/g,"é").replace(/Ã­/g,"í").replace(/Ã³/g,"ó").replace(/Ãº/g,"ú").replace(/Ã¢/g,"â").replace(/Ãª/g,"ê").replace(/Ã´/g,"ô").replace(/Ã‡/g,"Ç").replace(/Ãƒ/g,"Ã")}const Pl=q0`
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
`,Fr=Object.create(null);Fr.open="0";Fr.close="1";Fr.ping="2";Fr.pong="3";Fr.message="4";Fr.upgrade="5";Fr.noop="6";const Ml=Object.create(null);Object.keys(Fr).forEach(e=>{Ml[Fr[e]]=e});const dd={type:"error",data:"parser error"},Vm=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",Gm=typeof ArrayBuffer=="function",qm=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e&&e.buffer instanceof ArrayBuffer,Ad=({type:e,data:s},i,l)=>Vm&&s instanceof Blob?i?l(s):bh(s,l):Gm&&(s instanceof ArrayBuffer||qm(s))?i?l(s):bh(new Blob([s]),l):l(Fr[e]+(s||"")),bh=(e,s)=>{const i=new FileReader;return i.onload=function(){const l=i.result.split(",")[1];s("b"+(l||""))},i.readAsDataURL(e)};function vh(e){return e instanceof Uint8Array?e:e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}let Pu;function X0(e,s){if(Vm&&e.data instanceof Blob)return e.data.arrayBuffer().then(vh).then(s);if(Gm&&(e.data instanceof ArrayBuffer||qm(e.data)))return s(vh(e.data));Ad(e,!1,i=>{Pu||(Pu=new TextEncoder),s(Pu.encode(i))})}const wh="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",ca=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let e=0;e<wh.length;e++)ca[wh.charCodeAt(e)]=e;const J0=e=>{let s=e.length*.75,i=e.length,l,d=0,p,h,g,x;e[e.length-1]==="="&&(s--,e[e.length-2]==="="&&s--);const B=new ArrayBuffer(s),C=new Uint8Array(B);for(l=0;l<i;l+=4)p=ca[e.charCodeAt(l)],h=ca[e.charCodeAt(l+1)],g=ca[e.charCodeAt(l+2)],x=ca[e.charCodeAt(l+3)],C[d++]=p<<2|h>>4,C[d++]=(h&15)<<4|g>>2,C[d++]=(g&3)<<6|x&63;return B},Z0=typeof ArrayBuffer=="function",Td=(e,s)=>{if(typeof e!="string")return{type:"message",data:Km(e,s)};const i=e.charAt(0);return i==="b"?{type:"message",data:ey(e.substring(1),s)}:Ml[i]?e.length>1?{type:Ml[i],data:e.substring(1)}:{type:Ml[i]}:dd},ey=(e,s)=>{if(Z0){const i=J0(e);return Km(i,s)}else return{base64:!0,data:e}},Km=(e,s)=>{switch(s){case"blob":return e instanceof Blob?e:new Blob([e]);case"arraybuffer":default:return e instanceof ArrayBuffer?e:e.buffer}},Ym="",ty=(e,s)=>{const i=e.length,l=new Array(i);let d=0;e.forEach((p,h)=>{Ad(p,!1,g=>{l[h]=g,++d===i&&s(l.join(Ym))})})},ny=(e,s)=>{const i=e.split(Ym),l=[];for(let d=0;d<i.length;d++){const p=Td(i[d],s);if(l.push(p),p.type==="error")break}return l};function ry(){return new TransformStream({transform(e,s){X0(e,i=>{const l=i.length;let d;if(l<126)d=new Uint8Array(1),new DataView(d.buffer).setUint8(0,l);else if(l<65536){d=new Uint8Array(3);const p=new DataView(d.buffer);p.setUint8(0,126),p.setUint16(1,l)}else{d=new Uint8Array(9);const p=new DataView(d.buffer);p.setUint8(0,127),p.setBigUint64(1,BigInt(l))}e.data&&typeof e.data!="string"&&(d[0]|=128),s.enqueue(d),s.enqueue(i)})}})}let Mu;function xl(e){return e.reduce((s,i)=>s+i.length,0)}function yl(e,s){if(e[0].length===s)return e.shift();const i=new Uint8Array(s);let l=0;for(let d=0;d<s;d++)i[d]=e[0][l++],l===e[0].length&&(e.shift(),l=0);return e.length&&l<e[0].length&&(e[0]=e[0].slice(l)),i}function sy(e,s){Mu||(Mu=new TextDecoder);const i=[];let l=0,d=-1,p=!1;return new TransformStream({transform(h,g){for(i.push(h);;){if(l===0){if(xl(i)<1)break;const x=yl(i,1);p=(x[0]&128)===128,d=x[0]&127,d<126?l=3:d===126?l=1:l=2}else if(l===1){if(xl(i)<2)break;const x=yl(i,2);d=new DataView(x.buffer,x.byteOffset,x.length).getUint16(0),l=3}else if(l===2){if(xl(i)<8)break;const x=yl(i,8),B=new DataView(x.buffer,x.byteOffset,x.length),C=B.getUint32(0);if(C>Math.pow(2,21)-1){g.enqueue(dd);break}d=C*Math.pow(2,32)+B.getUint32(4),l=3}else{if(xl(i)<d)break;const x=yl(i,d);g.enqueue(Td(p?x:Mu.decode(x),s)),l=0}if(d===0||d>e){g.enqueue(dd);break}}}})}const Qm=4;function Ht(e){if(e)return oy(e)}function oy(e){for(var s in Ht.prototype)e[s]=Ht.prototype[s];return e}Ht.prototype.on=Ht.prototype.addEventListener=function(e,s){return this._callbacks=this._callbacks||{},(this._callbacks["$"+e]=this._callbacks["$"+e]||[]).push(s),this};Ht.prototype.once=function(e,s){function i(){this.off(e,i),s.apply(this,arguments)}return i.fn=s,this.on(e,i),this};Ht.prototype.off=Ht.prototype.removeListener=Ht.prototype.removeAllListeners=Ht.prototype.removeEventListener=function(e,s){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var i=this._callbacks["$"+e];if(!i)return this;if(arguments.length==1)return delete this._callbacks["$"+e],this;for(var l,d=0;d<i.length;d++)if(l=i[d],l===s||l.fn===s){i.splice(d,1);break}return i.length===0&&delete this._callbacks["$"+e],this};Ht.prototype.emit=function(e){this._callbacks=this._callbacks||{};for(var s=new Array(arguments.length-1),i=this._callbacks["$"+e],l=1;l<arguments.length;l++)s[l-1]=arguments[l];if(i){i=i.slice(0);for(var l=0,d=i.length;l<d;++l)i[l].apply(this,s)}return this};Ht.prototype.emitReserved=Ht.prototype.emit;Ht.prototype.listeners=function(e){return this._callbacks=this._callbacks||{},this._callbacks["$"+e]||[]};Ht.prototype.hasListeners=function(e){return!!this.listeners(e).length};const tc=typeof Promise=="function"&&typeof Promise.resolve=="function"?s=>Promise.resolve().then(s):(s,i)=>i(s,0),or=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),iy="arraybuffer";function Xm(e,...s){return s.reduce((i,l)=>(e.hasOwnProperty(l)&&(i[l]=e[l]),i),{})}const ay=or.setTimeout,ly=or.clearTimeout;function nc(e,s){s.useNativeTimers?(e.setTimeoutFn=ay.bind(or),e.clearTimeoutFn=ly.bind(or)):(e.setTimeoutFn=or.setTimeout.bind(or),e.clearTimeoutFn=or.clearTimeout.bind(or))}const cy=1.33;function uy(e){return typeof e=="string"?dy(e):Math.ceil((e.byteLength||e.size)*cy)}function dy(e){let s=0,i=0;for(let l=0,d=e.length;l<d;l++)s=e.charCodeAt(l),s<128?i+=1:s<2048?i+=2:s<55296||s>=57344?i+=3:(l++,i+=4);return i}function Jm(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function py(e){let s="";for(let i in e)e.hasOwnProperty(i)&&(s.length&&(s+="&"),s+=encodeURIComponent(i)+"="+encodeURIComponent(e[i]));return s}function fy(e){let s={},i=e.split("&");for(let l=0,d=i.length;l<d;l++){let p=i[l].split("=");s[decodeURIComponent(p[0])]=decodeURIComponent(p[1])}return s}class hy extends Error{constructor(s,i,l){super(s),this.description=i,this.context=l,this.type="TransportError"}}class Pd extends Ht{constructor(s){super(),this.writable=!1,nc(this,s),this.opts=s,this.query=s.query,this.socket=s.socket,this.supportsBinary=!s.forceBase64}onError(s,i,l){return super.emitReserved("error",new hy(s,i,l)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(s){this.readyState==="open"&&this.write(s)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(s){const i=Td(s,this.socket.binaryType);this.onPacket(i)}onPacket(s){super.emitReserved("packet",s)}onClose(s){this.readyState="closed",super.emitReserved("close",s)}pause(s){}createUri(s,i={}){return s+"://"+this._hostname()+this._port()+this.opts.path+this._query(i)}_hostname(){const s=this.opts.hostname;return s.indexOf(":")===-1?s:"["+s+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(s){const i=py(s);return i.length?"?"+i:""}}class my extends Pd{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(s){this.readyState="pausing";const i=()=>{this.readyState="paused",s()};if(this._polling||!this.writable){let l=0;this._polling&&(l++,this.once("pollComplete",function(){--l||i()})),this.writable||(l++,this.once("drain",function(){--l||i()}))}else i()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(s){const i=l=>{if(this.readyState==="opening"&&l.type==="open"&&this.onOpen(),l.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(l)};ny(s,this.socket.binaryType).forEach(i),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const s=()=>{this.write([{type:"close"}])};this.readyState==="open"?s():this.once("open",s)}write(s){this.writable=!1,ty(s,i=>{this.doWrite(i,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const s=this.opts.secure?"https":"http",i=this.query||{};return this.opts.timestampRequests!==!1&&(i[this.opts.timestampParam]=Jm()),!this.supportsBinary&&!i.sid&&(i.b64=1),this.createUri(s,i)}}let Zm=!1;try{Zm=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const gy=Zm;function xy(){}class yy extends my{constructor(s){if(super(s),typeof location<"u"){const i=location.protocol==="https:";let l=location.port;l||(l=i?"443":"80"),this.xd=typeof location<"u"&&s.hostname!==location.hostname||l!==s.port}}doWrite(s,i){const l=this.request({method:"POST",data:s});l.on("success",i),l.on("error",(d,p)=>{this.onError("xhr post error",d,p)})}doPoll(){const s=this.request();s.on("data",this.onData.bind(this)),s.on("error",(i,l)=>{this.onError("xhr poll error",i,l)}),this.pollXhr=s}}class Or extends Ht{constructor(s,i,l){super(),this.createRequest=s,nc(this,l),this._opts=l,this._method=l.method||"GET",this._uri=i,this._data=l.data!==void 0?l.data:null,this._create()}_create(){var s;const i=Xm(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");i.xdomain=!!this._opts.xd;const l=this._xhr=this.createRequest(i);try{l.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){l.setDisableHeaderCheck&&l.setDisableHeaderCheck(!0);for(let d in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(d)&&l.setRequestHeader(d,this._opts.extraHeaders[d])}}catch{}if(this._method==="POST")try{l.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{l.setRequestHeader("Accept","*/*")}catch{}(s=this._opts.cookieJar)===null||s===void 0||s.addCookies(l),"withCredentials"in l&&(l.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(l.timeout=this._opts.requestTimeout),l.onreadystatechange=()=>{var d;l.readyState===3&&((d=this._opts.cookieJar)===null||d===void 0||d.parseCookies(l.getResponseHeader("set-cookie"))),l.readyState===4&&(l.status===200||l.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof l.status=="number"?l.status:0)},0))},l.send(this._data)}catch(d){this.setTimeoutFn(()=>{this._onError(d)},0);return}typeof document<"u"&&(this._index=Or.requestsCount++,Or.requests[this._index]=this)}_onError(s){this.emitReserved("error",s,this._xhr),this._cleanup(!0)}_cleanup(s){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=xy,s)try{this._xhr.abort()}catch{}typeof document<"u"&&delete Or.requests[this._index],this._xhr=null}}_onLoad(){const s=this._xhr.responseText;s!==null&&(this.emitReserved("data",s),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}Or.requestsCount=0;Or.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",Sh);else if(typeof addEventListener=="function"){const e="onpagehide"in or?"pagehide":"unload";addEventListener(e,Sh,!1)}}function Sh(){for(let e in Or.requests)Or.requests.hasOwnProperty(e)&&Or.requests[e].abort()}const by=(function(){const e=eg({xdomain:!1});return e&&e.responseType!==null})();class vy extends yy{constructor(s){super(s);const i=s&&s.forceBase64;this.supportsBinary=by&&!i}request(s={}){return Object.assign(s,{xd:this.xd},this.opts),new Or(eg,this.uri(),s)}}function eg(e){const s=e.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!s||gy))return new XMLHttpRequest}catch{}if(!s)try{return new or[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const tg=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class wy extends Pd{get name(){return"websocket"}doOpen(){const s=this.uri(),i=this.opts.protocols,l=tg?{}:Xm(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(l.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(s,i,l)}catch(d){return this.emitReserved("error",d)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=s=>this.onClose({description:"websocket connection closed",context:s}),this.ws.onmessage=s=>this.onData(s.data),this.ws.onerror=s=>this.onError("websocket error",s)}write(s){this.writable=!1;for(let i=0;i<s.length;i++){const l=s[i],d=i===s.length-1;Ad(l,this.supportsBinary,p=>{try{this.doWrite(l,p)}catch{}d&&tc(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const s=this.opts.secure?"wss":"ws",i=this.query||{};return this.opts.timestampRequests&&(i[this.opts.timestampParam]=Jm()),this.supportsBinary||(i.b64=1),this.createUri(s,i)}}const zu=or.WebSocket||or.MozWebSocket;class Sy extends wy{createSocket(s,i,l){return tg?new zu(s,i,l):i?new zu(s,i):new zu(s)}doWrite(s,i){this.ws.send(i)}}class jy extends Pd{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(s){return this.emitReserved("error",s)}this._transport.closed.then(()=>{this.onClose()}).catch(s=>{this.onError("webtransport error",s)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(s=>{const i=sy(Number.MAX_SAFE_INTEGER,this.socket.binaryType),l=s.readable.pipeThrough(i).getReader(),d=ry();d.readable.pipeTo(s.writable),this._writer=d.writable.getWriter();const p=()=>{l.read().then(({done:g,value:x})=>{g||(this.onPacket(x),p())}).catch(g=>{})};p();const h={type:"open"};this.query.sid&&(h.data=`{"sid":"${this.query.sid}"}`),this._writer.write(h).then(()=>this.onOpen())})})}write(s){this.writable=!1;for(let i=0;i<s.length;i++){const l=s[i],d=i===s.length-1;this._writer.write(l).then(()=>{d&&tc(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var s;(s=this._transport)===null||s===void 0||s.close()}}const ky={websocket:Sy,webtransport:jy,polling:vy},Ny=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,_y=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function pd(e){if(e.length>8e3)throw"URI too long";const s=e,i=e.indexOf("["),l=e.indexOf("]");i!=-1&&l!=-1&&(e=e.substring(0,i)+e.substring(i,l).replace(/:/g,";")+e.substring(l,e.length));let d=Ny.exec(e||""),p={},h=14;for(;h--;)p[_y[h]]=d[h]||"";return i!=-1&&l!=-1&&(p.source=s,p.host=p.host.substring(1,p.host.length-1).replace(/;/g,":"),p.authority=p.authority.replace("[","").replace("]","").replace(/;/g,":"),p.ipv6uri=!0),p.pathNames=Ey(p,p.path),p.queryKey=Cy(p,p.query),p}function Ey(e,s){const i=/\/{2,9}/g,l=s.replace(i,"/").split("/");return(s.slice(0,1)=="/"||s.length===0)&&l.splice(0,1),s.slice(-1)=="/"&&l.splice(l.length-1,1),l}function Cy(e,s){const i={};return s.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(l,d,p){d&&(i[d]=p)}),i}const fd=typeof addEventListener=="function"&&typeof removeEventListener=="function",zl=[];fd&&addEventListener("offline",()=>{zl.forEach(e=>e())},!1);let ng=class ii extends Ht{constructor(s,i={}){var l,d;if(super(),this.binaryType=iy,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,s&&typeof s=="object"&&(i=s,s=null),s){const p=pd(s);i.hostname=p.host,i.secure=p.protocol==="https"||p.protocol==="wss",i.port=p.port,p.query&&(i.query=p.query)}else i.host&&(i.hostname=pd(i.host).host);if(nc(this,i),this.secure=i.secure!=null?i.secure:typeof location<"u"&&location.protocol==="https:",i.hostname&&!i.port&&(i.port=this.secure?"443":"80"),this.hostname=i.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=i.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),i.transportImplementations&&i.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");i.transportImplementations||!((l=i.transports)===null||l===void 0)&&l.length&&typeof i.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((d=i.transportImplementations)!==null&&d!==void 0?d:i.transports).forEach(p=>{const h=p.prototype.name;this.transports.push(h),this._transportsByName[h]=p})):(this.transports=i.transports?[...i.transports]:["polling","websocket","webtransport"],this._transportsByName=ky),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},i),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=fy(this.opts.query)),fd&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},zl.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(s){const i=Object.assign({},this.opts.query);i.EIO=Qm,i.transport=s,this.id&&(i.sid=this.id);const l=Object.assign({},this.opts,{query:i,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[s]);return new this._transportsByName[s](l)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const s=this.opts.rememberUpgrade&&ii.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const i=this.createTransport(s);i.open(),this.setTransport(i)}setTransport(s){this.transport&&this.transport.removeAllListeners(),this.transport=s,s.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",i=>this._onClose("transport close",i))}_probe(s){let i=this.createTransport(s),l=!1;ii.priorWebsocketSuccess=!1;const d=()=>{l||(i.send([{type:"ping",data:"probe"}]),i.once("packet",I=>{if(!l)if(I.type==="pong"&&I.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",i),!i)return;ii.priorWebsocketSuccess=i.name==="websocket",this.transport.pause(()=>{l||this.readyState!=="closed"&&(C(),this.setTransport(i),i.send([{type:"upgrade"}]),this.emitReserved("upgrade",i),i=null,this.upgrading=!1,this.flush())})}else{const L=new Error("probe error");L.transport=i.name,this.emitReserved("upgradeError",L)}}))};function p(){l||(l=!0,C(),i.close(),i=null)}const h=I=>{const L=new Error("probe error: "+I);L.transport=i.name,p(),this.emitReserved("upgradeError",L)};function g(){h("transport closed")}function x(){h("socket closed")}function B(I){i&&I.name!==i.name&&p()}const C=()=>{i.removeListener("open",d),i.removeListener("error",h),i.removeListener("close",g),this.off("close",x),this.off("upgrading",B)};i.once("open",d),i.once("error",h),i.once("close",g),this.once("close",x),this.once("upgrading",B),this._upgrades.indexOf("webtransport")!==-1&&s!=="webtransport"?this.setTimeoutFn(()=>{l||i.open()},200):i.open()}onOpen(){if(this.readyState="open",ii.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let s=0;s<this._upgrades.length;s++)this._probe(this._upgrades[s])}_onPacket(s){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",s),this.emitReserved("heartbeat"),s.type){case"open":this.onHandshake(JSON.parse(s.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const i=new Error("server error");i.code=s.data,this._onError(i);break;case"message":this.emitReserved("data",s.data),this.emitReserved("message",s.data);break}}onHandshake(s){this.emitReserved("handshake",s),this.id=s.sid,this.transport.query.sid=s.sid,this._upgrades=this._filterUpgrades(s.upgrades),this._pingInterval=s.pingInterval,this._pingTimeout=s.pingTimeout,this._maxPayload=s.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const s=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+s,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},s),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const s=this._getWritablePackets();this.transport.send(s),this._prevBufferLen=s.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let i=1;for(let l=0;l<this.writeBuffer.length;l++){const d=this.writeBuffer[l].data;if(d&&(i+=uy(d)),l>0&&i>this._maxPayload)return this.writeBuffer.slice(0,l);i+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const s=Date.now()>this._pingTimeoutTime;return s&&(this._pingTimeoutTime=0,tc(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),s}write(s,i,l){return this._sendPacket("message",s,i,l),this}send(s,i,l){return this._sendPacket("message",s,i,l),this}_sendPacket(s,i,l,d){if(typeof i=="function"&&(d=i,i=void 0),typeof l=="function"&&(d=l,l=null),this.readyState==="closing"||this.readyState==="closed")return;l=l||{},l.compress=l.compress!==!1;const p={type:s,data:i,options:l};this.emitReserved("packetCreate",p),this.writeBuffer.push(p),d&&this.once("flush",d),this.flush()}close(){const s=()=>{this._onClose("forced close"),this.transport.close()},i=()=>{this.off("upgrade",i),this.off("upgradeError",i),s()},l=()=>{this.once("upgrade",i),this.once("upgradeError",i)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?l():s()}):this.upgrading?l():s()),this}_onError(s){if(ii.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",s),this._onClose("transport error",s)}_onClose(s,i){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),fd&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const l=zl.indexOf(this._offlineEventListener);l!==-1&&zl.splice(l,1)}this.readyState="closed",this.id=null,this.emitReserved("close",s,i),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(s){const i=[];for(let l=0;l<s.length;l++)~this.transports.indexOf(s[l])&&i.push(s[l]);return i}};ng.protocol=Qm;function $y(e,s="",i){let l=e;i=i||typeof location<"u"&&location,e==null&&(e=i.protocol+"//"+i.host),typeof e=="string"&&(e.charAt(0)==="/"&&(e.charAt(1)==="/"?e=i.protocol+e:e=i.host+e),/^(https?|wss?):\/\//.test(e)||(typeof i<"u"?e=i.protocol+"//"+e:e="https://"+e),l=pd(e)),l.port||(/^(http|ws)$/.test(l.protocol)?l.port="80":/^(http|ws)s$/.test(l.protocol)&&(l.port="443")),l.path=l.path||"/";const p=l.host.indexOf(":")!==-1?"["+l.host+"]":l.host;return l.id=l.protocol+"://"+p+":"+l.port+s,l.href=l.protocol+"://"+p+(i&&i.port===l.port?"":":"+l.port),l}const Ry=typeof ArrayBuffer=="function",Iy=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e.buffer instanceof ArrayBuffer,rg=Object.prototype.toString,Ay=typeof Blob=="function"||typeof Blob<"u"&&rg.call(Blob)==="[object BlobConstructor]",Ty=typeof File=="function"||typeof File<"u"&&rg.call(File)==="[object FileConstructor]";function Md(e){return Ry&&(e instanceof ArrayBuffer||Iy(e))||Ay&&e instanceof Blob||Ty&&e instanceof File}function Ll(e,s){if(!e||typeof e!="object")return!1;if(Array.isArray(e)){for(let i=0,l=e.length;i<l;i++)if(Ll(e[i]))return!0;return!1}if(Md(e))return!0;if(e.toJSON&&typeof e.toJSON=="function"&&arguments.length===1)return Ll(e.toJSON(),!0);for(const i in e)if(Object.prototype.hasOwnProperty.call(e,i)&&Ll(e[i]))return!0;return!1}function Py(e){const s=[],i=e.data,l=e;return l.data=Ol(i,s),l.attachments=s.length,{packet:l,buffers:s}}function Ol(e,s,i){if(!e)return e;if(Md(e)){const l={_placeholder:!0,num:s.length};return s.push(e),l}else if(Array.isArray(e)){const l=new Array(e.length);for(let d=0;d<e.length;d++)l[d]=Ol(e[d],s);return l}else if(typeof e=="object"&&!(e instanceof Date)){if(e.toJSON&&typeof e.toJSON=="function"&&!i)return Ol(e.toJSON(),s,!0);const l={};for(const d in e)Object.prototype.hasOwnProperty.call(e,d)&&(l[d]=Ol(e[d],s));return l}return e}function My(e,s){return e.data=hd(e.data,s),delete e.attachments,e}function hd(e,s){if(!e)return e;if(e&&e._placeholder===!0){if(typeof e.num=="number"&&e.num>=0&&e.num<s.length)return s[e.num];throw new Error("illegal attachments")}else if(Array.isArray(e))for(let i=0;i<e.length;i++)e[i]=hd(e[i],s);else if(typeof e=="object")for(const i in e)Object.prototype.hasOwnProperty.call(e,i)&&(e[i]=hd(e[i],s));return e}const zy=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var Qe;(function(e){e[e.CONNECT=0]="CONNECT",e[e.DISCONNECT=1]="DISCONNECT",e[e.EVENT=2]="EVENT",e[e.ACK=3]="ACK",e[e.CONNECT_ERROR=4]="CONNECT_ERROR",e[e.BINARY_EVENT=5]="BINARY_EVENT",e[e.BINARY_ACK=6]="BINARY_ACK"})(Qe||(Qe={}));class Ly{constructor(s){this.replacer=s}encode(s){return(s.type===Qe.EVENT||s.type===Qe.ACK)&&Ll(s)?this.encodeAsBinary({type:s.type===Qe.EVENT?Qe.BINARY_EVENT:Qe.BINARY_ACK,nsp:s.nsp,data:s.data,id:s.id}):[this.encodeAsString(s)]}encodeAsString(s){let i=""+s.type;return(s.type===Qe.BINARY_EVENT||s.type===Qe.BINARY_ACK)&&(i+=s.attachments+"-"),s.nsp&&s.nsp!=="/"&&(i+=s.nsp+","),s.id!=null&&(i+=s.id),s.data!=null&&(i+=JSON.stringify(s.data,this.replacer)),i}encodeAsBinary(s){const i=Py(s),l=this.encodeAsString(i.packet),d=i.buffers;return d.unshift(l),d}}class zd extends Ht{constructor(s){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof s=="function"?{reviver:s}:s)}add(s){let i;if(typeof s=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");i=this.decodeString(s);const l=i.type===Qe.BINARY_EVENT;l||i.type===Qe.BINARY_ACK?(i.type=l?Qe.EVENT:Qe.ACK,this.reconstructor=new Oy(i)):super.emitReserved("decoded",i)}else if(Md(s)||s.base64)if(this.reconstructor)i=this.reconstructor.takeBinaryData(s),i&&(this.reconstructor=null,super.emitReserved("decoded",i));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+s)}decodeString(s){let i=0;const l={type:Number(s.charAt(0))};if(Qe[l.type]===void 0)throw new Error("unknown packet type "+l.type);if(l.type===Qe.BINARY_EVENT||l.type===Qe.BINARY_ACK){const p=i+1;for(;s.charAt(++i)!=="-"&&i!=s.length;);const h=s.substring(p,i);if(h!=Number(h)||s.charAt(i)!=="-")throw new Error("Illegal attachments");const g=Number(h);if(!Fy(g)||g<1)throw new Error("Illegal attachments");if(g>this.opts.maxAttachments)throw new Error("too many attachments");l.attachments=g}if(s.charAt(i+1)==="/"){const p=i+1;for(;++i&&!(s.charAt(i)===","||i===s.length););l.nsp=s.substring(p,i)}else l.nsp="/";const d=s.charAt(i+1);if(d!==""&&Number(d)==d){const p=i+1;for(;++i;){const h=s.charAt(i);if(h==null||Number(h)!=h){--i;break}if(i===s.length)break}l.id=Number(s.substring(p,i+1))}if(s.charAt(++i)){const p=this.tryParse(s.substr(i));if(zd.isPayloadValid(l.type,p))l.data=p;else throw new Error("invalid payload")}return l}tryParse(s){try{return JSON.parse(s,this.opts.reviver)}catch{return!1}}static isPayloadValid(s,i){switch(s){case Qe.CONNECT:return jh(i);case Qe.DISCONNECT:return i===void 0;case Qe.CONNECT_ERROR:return typeof i=="string"||jh(i);case Qe.EVENT:case Qe.BINARY_EVENT:return Array.isArray(i)&&(typeof i[0]=="number"||typeof i[0]=="string"&&zy.indexOf(i[0])===-1);case Qe.ACK:case Qe.BINARY_ACK:return Array.isArray(i)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class Oy{constructor(s){this.packet=s,this.buffers=[],this.reconPack=s}takeBinaryData(s){if(this.buffers.push(s),this.buffers.length===this.reconPack.attachments){const i=My(this.reconPack,this.buffers);return this.finishedReconstruction(),i}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const Fy=Number.isInteger||function(e){return typeof e=="number"&&isFinite(e)&&Math.floor(e)===e};function jh(e){return Object.prototype.toString.call(e)==="[object Object]"}const Dy=Object.freeze(Object.defineProperty({__proto__:null,Decoder:zd,Encoder:Ly,get PacketType(){return Qe}},Symbol.toStringTag,{value:"Module"}));function wr(e,s,i){return e.on(s,i),function(){e.off(s,i)}}const By=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class sg extends Ht{constructor(s,i,l){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=s,this.nsp=i,l&&l.auth&&(this.auth=l.auth),this._opts=Object.assign({},l),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const s=this.io;this.subs=[wr(s,"open",this.onopen.bind(this)),wr(s,"packet",this.onpacket.bind(this)),wr(s,"error",this.onerror.bind(this)),wr(s,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...s){return s.unshift("message"),this.emit.apply(this,s),this}emit(s,...i){var l,d,p;if(By.hasOwnProperty(s))throw new Error('"'+s.toString()+'" is a reserved event name');if(i.unshift(s),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(i),this;const h={type:Qe.EVENT,data:i};if(h.options={},h.options.compress=this.flags.compress!==!1,typeof i[i.length-1]=="function"){const C=this.ids++,I=i.pop();this._registerAckCallback(C,I),h.id=C}const g=(d=(l=this.io.engine)===null||l===void 0?void 0:l.transport)===null||d===void 0?void 0:d.writable,x=this.connected&&!(!((p=this.io.engine)===null||p===void 0)&&p._hasPingExpired());return this.flags.volatile&&!g||(x?(this.notifyOutgoingListeners(h),this.packet(h)):this.sendBuffer.push(h)),this.flags={},this}_registerAckCallback(s,i){var l;const d=(l=this.flags.timeout)!==null&&l!==void 0?l:this._opts.ackTimeout;if(d===void 0){this.acks[s]=i;return}const p=this.io.setTimeoutFn(()=>{delete this.acks[s];for(let g=0;g<this.sendBuffer.length;g++)this.sendBuffer[g].id===s&&this.sendBuffer.splice(g,1);i.call(this,new Error("operation has timed out"))},d),h=(...g)=>{this.io.clearTimeoutFn(p),i.apply(this,g)};h.withError=!0,this.acks[s]=h}emitWithAck(s,...i){return new Promise((l,d)=>{const p=(h,g)=>h?d(h):l(g);p.withError=!0,i.push(p),this.emit(s,...i)})}_addToQueue(s){let i;typeof s[s.length-1]=="function"&&(i=s.pop());const l={id:this._queueSeq++,tryCount:0,pending:!1,args:s,flags:Object.assign({fromQueue:!0},this.flags)};s.push((d,...p)=>(this._queue[0],d!==null?l.tryCount>this._opts.retries&&(this._queue.shift(),i&&i(d)):(this._queue.shift(),i&&i(null,...p)),l.pending=!1,this._drainQueue())),this._queue.push(l),this._drainQueue()}_drainQueue(s=!1){if(!this.connected||this._queue.length===0)return;const i=this._queue[0];i.pending&&!s||(i.pending=!0,i.tryCount++,this.flags=i.flags,this.emit.apply(this,i.args))}packet(s){s.nsp=this.nsp,this.io._packet(s)}onopen(){typeof this.auth=="function"?this.auth(s=>{this._sendConnectPacket(s)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(s){this.packet({type:Qe.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},s):s})}onerror(s){this.connected||this.emitReserved("connect_error",s)}onclose(s,i){this.connected=!1,delete this.id,this.emitReserved("disconnect",s,i),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(s=>{if(!this.sendBuffer.some(l=>String(l.id)===s)){const l=this.acks[s];delete this.acks[s],l.withError&&l.call(this,new Error("socket has been disconnected"))}})}onpacket(s){if(s.nsp===this.nsp)switch(s.type){case Qe.CONNECT:s.data&&s.data.sid?this.onconnect(s.data.sid,s.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case Qe.EVENT:case Qe.BINARY_EVENT:this.onevent(s);break;case Qe.ACK:case Qe.BINARY_ACK:this.onack(s);break;case Qe.DISCONNECT:this.ondisconnect();break;case Qe.CONNECT_ERROR:this.destroy();const l=new Error(s.data.message);l.data=s.data.data,this.emitReserved("connect_error",l);break}}onevent(s){const i=s.data||[];s.id!=null&&i.push(this.ack(s.id)),this.connected?this.emitEvent(i):this.receiveBuffer.push(Object.freeze(i))}emitEvent(s){if(this._anyListeners&&this._anyListeners.length){const i=this._anyListeners.slice();for(const l of i)l.apply(this,s)}super.emit.apply(this,s),this._pid&&s.length&&typeof s[s.length-1]=="string"&&(this._lastOffset=s[s.length-1])}ack(s){const i=this;let l=!1;return function(...d){l||(l=!0,i.packet({type:Qe.ACK,id:s,data:d}))}}onack(s){const i=this.acks[s.id];typeof i=="function"&&(delete this.acks[s.id],i.withError&&s.data.unshift(null),i.apply(this,s.data))}onconnect(s,i){this.id=s,this.recovered=i&&this._pid===i,this._pid=i,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(s=>this.emitEvent(s)),this.receiveBuffer=[],this.sendBuffer.forEach(s=>{this.notifyOutgoingListeners(s),this.packet(s)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(s=>s()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:Qe.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(s){return this.flags.compress=s,this}get volatile(){return this.flags.volatile=!0,this}timeout(s){return this.flags.timeout=s,this}onAny(s){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(s),this}prependAny(s){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(s),this}offAny(s){if(!this._anyListeners)return this;if(s){const i=this._anyListeners;for(let l=0;l<i.length;l++)if(s===i[l])return i.splice(l,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(s){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(s),this}prependAnyOutgoing(s){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(s),this}offAnyOutgoing(s){if(!this._anyOutgoingListeners)return this;if(s){const i=this._anyOutgoingListeners;for(let l=0;l<i.length;l++)if(s===i[l])return i.splice(l,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(s){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const i=this._anyOutgoingListeners.slice();for(const l of i)l.apply(this,s.data)}}}function xi(e){e=e||{},this.ms=e.min||100,this.max=e.max||1e4,this.factor=e.factor||2,this.jitter=e.jitter>0&&e.jitter<=1?e.jitter:0,this.attempts=0}xi.prototype.duration=function(){var e=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var s=Math.random(),i=Math.floor(s*this.jitter*e);e=(Math.floor(s*10)&1)==0?e-i:e+i}return Math.min(e,this.max)|0};xi.prototype.reset=function(){this.attempts=0};xi.prototype.setMin=function(e){this.ms=e};xi.prototype.setMax=function(e){this.max=e};xi.prototype.setJitter=function(e){this.jitter=e};class md extends Ht{constructor(s,i){var l;super(),this.nsps={},this.subs=[],s&&typeof s=="object"&&(i=s,s=void 0),i=i||{},i.path=i.path||"/socket.io",this.opts=i,nc(this,i),this.reconnection(i.reconnection!==!1),this.reconnectionAttempts(i.reconnectionAttempts||1/0),this.reconnectionDelay(i.reconnectionDelay||1e3),this.reconnectionDelayMax(i.reconnectionDelayMax||5e3),this.randomizationFactor((l=i.randomizationFactor)!==null&&l!==void 0?l:.5),this.backoff=new xi({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(i.timeout==null?2e4:i.timeout),this._readyState="closed",this.uri=s;const d=i.parser||Dy;this.encoder=new d.Encoder,this.decoder=new d.Decoder,this._autoConnect=i.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(s){return arguments.length?(this._reconnection=!!s,s||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(s){return s===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=s,this)}reconnectionDelay(s){var i;return s===void 0?this._reconnectionDelay:(this._reconnectionDelay=s,(i=this.backoff)===null||i===void 0||i.setMin(s),this)}randomizationFactor(s){var i;return s===void 0?this._randomizationFactor:(this._randomizationFactor=s,(i=this.backoff)===null||i===void 0||i.setJitter(s),this)}reconnectionDelayMax(s){var i;return s===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=s,(i=this.backoff)===null||i===void 0||i.setMax(s),this)}timeout(s){return arguments.length?(this._timeout=s,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(s){if(~this._readyState.indexOf("open"))return this;this.engine=new ng(this.uri,this.opts);const i=this.engine,l=this;this._readyState="opening",this.skipReconnect=!1;const d=wr(i,"open",function(){l.onopen(),s&&s()}),p=g=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",g),s?s(g):this.maybeReconnectOnOpen()},h=wr(i,"error",p);if(this._timeout!==!1){const g=this._timeout,x=this.setTimeoutFn(()=>{d(),p(new Error("timeout")),i.close()},g);this.opts.autoUnref&&x.unref(),this.subs.push(()=>{this.clearTimeoutFn(x)})}return this.subs.push(d),this.subs.push(h),this}connect(s){return this.open(s)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const s=this.engine;this.subs.push(wr(s,"ping",this.onping.bind(this)),wr(s,"data",this.ondata.bind(this)),wr(s,"error",this.onerror.bind(this)),wr(s,"close",this.onclose.bind(this)),wr(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(s){try{this.decoder.add(s)}catch(i){this.onclose("parse error",i)}}ondecoded(s){tc(()=>{this.emitReserved("packet",s)},this.setTimeoutFn)}onerror(s){this.emitReserved("error",s)}socket(s,i){let l=this.nsps[s];return l?this._autoConnect&&!l.active&&l.connect():(l=new sg(this,s,i),this.nsps[s]=l),l}_destroy(s){const i=Object.keys(this.nsps);for(const l of i)if(this.nsps[l].active)return;this._close()}_packet(s){const i=this.encoder.encode(s);for(let l=0;l<i.length;l++)this.engine.write(i[l],s.options)}cleanup(){this.subs.forEach(s=>s()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(s,i){var l;this.cleanup(),(l=this.engine)===null||l===void 0||l.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",s,i),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const s=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const i=this.backoff.duration();this._reconnecting=!0;const l=this.setTimeoutFn(()=>{s.skipReconnect||(this.emitReserved("reconnect_attempt",s.backoff.attempts),!s.skipReconnect&&s.open(d=>{d?(s._reconnecting=!1,s.reconnect(),this.emitReserved("reconnect_error",d)):s.onreconnect()}))},i);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}}onreconnect(){const s=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",s)}}const qi={};function Fl(e,s){typeof e=="object"&&(s=e,e=void 0),s=s||{};const i=$y(e,s.path||"/socket.io"),l=i.source,d=i.id,p=i.path,h=qi[d]&&p in qi[d].nsps,g=s.forceNew||s["force new connection"]||s.multiplex===!1||h;let x;return g?x=new md(l,s):(qi[d]||(qi[d]=new md(l,s)),x=qi[d]),i.query&&!s.query&&(s.query=i.queryKey),x.socket(i.path,s)}Object.assign(Fl,{Manager:md,Socket:sg,io:Fl,connect:Fl});const fo="";async function ne(e,{method:s="GET",token:i,body:l,headers:d={}}={}){const p=await fetch(`${fo}${e}`,{method:s,cache:"no-store",headers:{"Content-Type":"application/json",...i?{Authorization:`Bearer ${i}`}:{},...d},body:l?JSON.stringify(l):void 0}),h=await p.json().catch(()=>({}));if(!p.ok){const g=new Error(h.error||`Falha na requisição (${p.status})`);throw g.status=p.status,g}return h}const Te={login(e,s){return ne("/api/auth/login",{method:"POST",body:{email:e,password:s}})},getMe(e){return ne("/api/auth/me",{token:e})},logout(e){return e?ne("/api/auth/logout",{method:"POST",token:e}).catch(()=>{}):Promise.resolve()},changePassword(e,{currentPassword:s,newPassword:i}){return ne("/api/auth/change-password",{method:"POST",token:e,body:{current_password:s,new_password:i}})},getUsers(e){return ne("/api/users",{token:e})},createUser(e,{name:s,email:i,password:l,role:d}){return ne("/api/users",{method:"POST",token:e,body:{name:s,email:i,password:l,role:d}})},updateUser(e,s,i){return ne(`/api/users/${s}`,{method:"PUT",token:e,body:i})},deleteUser(e,s){return ne(`/api/users/${s}`,{method:"DELETE",token:e})},getAuditLogs(e,{category:s="ALL",q:i="",machineId:l=null,userId:d=null,actorEmail:p="",dateFrom:h="",dateTo:g="",limit:x=100,offset:B=0}={}){const C=new URLSearchParams;s&&s!=="ALL"&&C.set("category",String(s)),i&&String(i).trim()&&C.set("q",String(i).trim()),l&&C.set("machine_id",String(l)),d&&C.set("user_id",String(d)),p&&String(p).trim()&&C.set("actor_email",String(p).trim()),h&&String(h).trim()&&C.set("date_from",String(h).trim()),g&&String(g).trim()&&C.set("date_to",String(g).trim()),x&&C.set("limit",String(x)),B>0&&C.set("offset",String(B));const I=C.toString();return ne(`/api/audit-logs${I?`?${I}`:""}`,{token:e})},getAuditActors(e){return ne("/api/audit-logs/actors",{token:e})},verifyAuditChain(e){return ne("/api/audit-logs/verify-chain",{method:"POST",token:e})},async exportAuditLogsCsv(e,{category:s="ALL",q:i="",machineId:l=null,userId:d=null,actorEmail:p="",dateFrom:h="",dateTo:g=""}={}){const x=new URLSearchParams;s&&s!=="ALL"&&x.set("category",String(s)),i&&String(i).trim()&&x.set("q",String(i).trim()),l&&x.set("machine_id",String(l)),d&&x.set("user_id",String(d)),p&&String(p).trim()&&x.set("actor_email",String(p).trim()),h&&String(h).trim()&&x.set("date_from",String(h).trim()),g&&String(g).trim()&&x.set("date_to",String(g).trim());const B=x.toString(),C=await fetch(`${fo}/api/audit-logs/export${B?`?${B}`:""}`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!C.ok){const U=await C.json().catch(()=>({})),V=new Error(U.error||`Falha ao exportar trilha (${C.status})`);throw V.status=C.status,V}const I=await C.blob(),L=C.headers.get("Content-Disposition")||"",X=/filename="?([^"]+)"?/i.exec(L),re=X?X[1]:`pulso-rmm-auditoria-forense-${new Date().toISOString().slice(0,10)}.csv`,se=C.headers.get("X-Export-SHA256")||"";return{blob:I,filename:re,sha256:se}},auditReportPrint(e,s){return ne("/api/audit-logs/audit-report-print",{method:"POST",token:e,body:s})},getInventoryChanges(e,{machineId:s,limit:i=120}={}){const l=new URLSearchParams;s&&l.set("machine_id",s),i&&l.set("limit",i);const d=l.toString();return ne(`/api/inventory/changes${d?`?${d}`:""}`,{token:e})},getMachineSoftware(e,s){return ne(`/api/machines/${s}/software`,{token:e})},getFleetSoftware(e,{unitId:s=null,sectorId:i=null,scope:l=null,q:d=""}={}){const p=new URLSearchParams;s&&s!=="ALL"&&p.set("unit_id",String(s)),i&&i!=="ALL"&&p.set("sector_id",String(i)),l&&l!=="ALL"&&p.set("scope",String(l)),d&&String(d).trim()&&p.set("q",String(d).trim());const h=p.toString();return ne(`/api/inventory/software${h?`?${h}`:""}`,{token:e})},async downloadAgentInstaller(e){const s=await fetch(`${fo}/api/agent/download`,{method:"GET",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!s.ok){const p=await s.json().catch(()=>({})),h=new Error(p.error||`Falha ao baixar instalador (${s.status})`);throw h.status=s.status,h}const i=await s.blob(),l=window.URL.createObjectURL(i),d=document.createElement("a");d.href=l,d.download="IpojucaRMM-Setup.exe",document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>window.URL.revokeObjectURL(l),4e3)},revokeMachine(e,s,i=!0,l=""){return ne(`/api/machines/${s}/revoke`,{method:"POST",token:e,body:{revoked:i,reason:l}})},getUnits(e){return ne("/api/units",{token:e})},createUnit(e,s){return ne("/api/units",{method:"POST",token:e,body:s})},updateUnit(e,s,i){return ne(`/api/units/${s}`,{method:"PUT",token:e,body:i})},applyCorporateTemplate(e,s){return ne(`/api/units/${s}/apply-corporate-template`,{method:"POST",token:e})},reorganizeUnitLayout(e,s,{floorLevel:i=null}={}){return ne(`/api/units/${s}/reorganize-layout`,{method:"POST",token:e,body:i?{floor_level:Number(i)}:{}})},deleteUnit(e,s,i={}){const l=new URLSearchParams;i.target_unit_id&&l.set("target_unit_id",i.target_unit_id),i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const d=l.toString();return ne(`/api/units/${s}${d?`?${d}`:""}`,{method:"DELETE",token:e,body:i})},createSector(e,s,i){return ne(`/api/units/${s}/sectors`,{method:"POST",token:e,body:i})},updateSector(e,s,i){return ne(`/api/sectors/${s}`,{method:"PUT",token:e,body:i})},deleteSector(e,s,i={}){const l=new URLSearchParams;i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const d=l.toString();return ne(`/api/sectors/${s}${d?`?${d}`:""}`,{method:"DELETE",token:e,body:i})},getMachines(e,{unitId:s,status:i}={}){const l=new URLSearchParams;s&&l.set("unit_id",s),i&&l.set("status",i);const d=l.toString();return ne(`/api/machines${d?`?${d}`:""}`,{token:e})},getMachineDiagnostics(e,s){return ne(`/api/machines/${s}/diagnostics`,{token:e})},refreshMachineTelemetryNow(e,s){return ne(`/api/machines/${s}/refresh-telemetry`,{method:"POST",token:e})},deleteMachine(e,s,{permanent:i=!1}={}){return ne(`/api/machines/${s}${i?"?permanent=true":""}`,{method:"DELETE",token:e})},getAgentVersionInfo(){return ne("/api/agent/version")},updateMachineAgent(e,s){return ne(`/api/machines/${s}/update-agent`,{method:"POST",token:e})},updateAllAgents(e){return ne("/api/agent/update-all",{method:"POST",token:e})},getMessagesInbox(e,{filter:s,unitId:i,neighborhood:l,q:d,sort:p,limit:h}={}){const g=new URLSearchParams;s&&s!=="ALL"&&g.set("filter",s),i&&g.set("unit_id",String(i)),l&&g.set("neighborhood",l),d&&g.set("q",d),p&&g.set("sort",p),h&&g.set("limit",String(h));const x=g.toString();return ne(`/api/messages/inbox${x?`?${x}`:""}`,{token:e})},getMachineMessages(e,s){return ne(`/api/machines/${s}/messages`,{token:e})},sendMachineMessage(e,s,i){return ne(`/api/machines/${s}/messages`,{method:"POST",token:e,body:{message:i}})},ackMachineMessages(e,s){return ne(`/api/machines/${s}/messages/ack`,{method:"POST",token:e})},updateMachineLocation(e,s,{unitId:i,sectorId:l}){return ne(`/api/machines/${s}/location`,{method:"POST",token:e,body:{unit_id:i,sector_id:l}})},getTaskCatalog(e){return ne("/api/catalog/tasks",{token:e})},getApprovedPrinters(e,s,i){const l=new URLSearchParams;s&&l.set("unit_id",s),i&&l.set("machine_id",i);const d=l.toString()?`?${l.toString()}`:"";return ne(`/api/printers${d}`,{token:e})},dispatchAuthorizedTask(e,{machineId:s,taskCode:i,parameters:l,reason:d}){return ne("/api/command",{method:"POST",token:e,body:{machine_id:s,task_code:i,parameters:l,reason:d}})},getAlerts(e){return ne("/api/alerts",{token:e})},getPolicyCatalog(e){return ne("/api/policies/catalog",{token:e})},createPolicyCategory(e,s){return ne("/api/policies/categories",{method:"POST",token:e,body:s})},updatePolicyCategory(e,s,i){return ne(`/api/policies/categories/${encodeURIComponent(s)}`,{method:"PUT",token:e,body:i})},resetPolicyCategory(e,s){return ne(`/api/policies/categories/${encodeURIComponent(s)}/reset`,{method:"POST",token:e})},deletePolicyCategory(e,s){return ne(`/api/policies/categories/${encodeURIComponent(s)}`,{method:"DELETE",token:e})},getPolicies(e){return ne("/api/policies",{token:e})},createPolicy(e,s){return ne("/api/policies",{method:"POST",token:e,body:s})},updatePolicy(e,s,i){return ne(`/api/policies/${s}`,{method:"PUT",token:e,body:i})},deletePolicy(e,s){return ne(`/api/policies/${s}`,{method:"DELETE",token:e})},getMachineEffectivePolicy(e,s){return ne(`/api/machines/${s}/effective-policy`,{token:e})},getRemoteConfig(e){return ne("/api/remote/config",{token:e})},updateRemoteConfig(e,s){return ne("/api/remote/config",{method:"PUT",token:e,body:s})},async downloadTechnicianSetupScript(e){const s=await fetch(`${fo}/api/remote/technician-setup-script`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!s.ok){const h=await s.json().catch(()=>({})),g=new Error(h.error||`Falha ao baixar script (${s.status})`);throw g.status=s.status,g}const i=await s.text(),l=new Blob([i],{type:"text/plain;charset=utf-8"}),d=window.URL.createObjectURL(l),p=document.createElement("a");return p.href=d,p.download="pulso-remote-setup.cmd",document.body.appendChild(p),p.click(),p.remove(),window.URL.revokeObjectURL(d),{filename:"pulso-remote-setup.cmd",size:i.length}},getRemoteSessions(e,{machineId:s,limit:i=40}={}){const l=new URLSearchParams;s&&l.set("machine_id",String(s)),i&&l.set("limit",String(i));const d=l.toString();return ne(`/api/remote/sessions${d?`?${d}`:""}`,{token:e})},getMachineRemoteStatus(e,s){return ne(`/api/machines/${s}/remote-status`,{token:e})},startRemoteSession(e,s,{reason:i=""}={}){return ne(`/api/machines/${s}/remote-sessions`,{method:"POST",token:e,body:{reason:i}})},endRemoteSession(e,s){return ne(`/api/remote/sessions/${encodeURIComponent(s)}/end`,{method:"POST",token:e})},getRemoteRecordingStorage(e){return ne("/api/remote/recordings/storage",{token:e})},recompressRemoteRecordings(e,{limit:s=10}={}){return ne("/api/remote/recordings/recompress",{method:"POST",token:e,body:{limit:s}})},getRemoteSessionRecording(e,s){return ne(`/api/remote/sessions/${encodeURIComponent(s)}/recording`,{token:e})},async fetchRemoteRecordingFrameBlob(e,s,i){const l=await fetch(`${fo}/api/remote/sessions/${encodeURIComponent(s)}/recording/frames/${Number(i)}`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!l.ok){const d=await l.json().catch(()=>({})),p=new Error(d.error||`Falha ao carregar quadro #${i} (${l.status})`);throw p.status=l.status,p}return l.blob()},async fetchRemoteRecordingVideoBlob(e,s){const i=await fetch(`${fo}/api/remote/sessions/${encodeURIComponent(s)}/recording/video`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!i.ok){const l=await i.json().catch(()=>({})),d=new Error(l.error||`Falha ao carregar vídeo MP4 (${i.status})`);throw d.status=i.status,d}return i.blob()},verifyRemoteSessionRecording(e,s){return ne(`/api/remote/sessions/${encodeURIComponent(s)}/recording/verify`,{method:"POST",token:e})},auditRemoteRecordingExport(e,s,i="webm"){return ne(`/api/remote/sessions/${encodeURIComponent(s)}/recording/audit-export`,{method:"POST",token:e,body:{format:i}})},getNetworkDevices(e,{unitId:s,type:i,status:l,search:d}={}){const p=new URLSearchParams;s&&p.set("unitId",String(s)),i&&i!=="ALL"&&p.set("type",i),l&&l!=="ALL"&&p.set("status",l),d&&p.set("search",d);const h=p.toString()?`?${p.toString()}`:"";return ne(`/api/network/devices${h}`,{token:e})},getNetworkDeviceDetail(e,s,i=30){const l=i?`?days=${encodeURIComponent(String(i))}`:"";return ne(`/api/network/devices/${s}${l}`,{token:e})},getNetworkDevicePrintAudit(e,s,i=30){return ne(`/api/network/devices/${s}/print-audit?days=${encodeURIComponent(String(i))}`,{token:e})},createNetworkDevice(e,s){return ne("/api/network/devices",{method:"POST",token:e,body:s})},updateNetworkDevice(e,s,i){return ne(`/api/network/devices/${s}`,{method:"PATCH",token:e,body:i})},deleteNetworkDevice(e,s){return ne(`/api/network/devices/${s}`,{method:"DELETE",token:e})},probeNetworkDeviceNow(e,s){return ne(`/api/network/devices/${s}/probe-now`,{method:"POST",token:e})},getUnitProbeSettings(e,s){return ne(`/api/network/units/${s}/probe`,{token:e})},updateUnitProbeSettings(e,s,i){return ne(`/api/network/units/${s}/probe`,{method:"PUT",token:e,body:i})},getDiscoveredNetworkDevices(e,s){return ne(`/api/network/units/${s}/discovered`,{token:e})},triggerUnitNetworkDiscovery(e,s,i={}){return ne(`/api/network/units/${s}/discover`,{method:"POST",token:e,body:i})},getNetworkAlerts(e,{unitId:s,deviceId:i,status:l,limit:d}={}){const p=new URLSearchParams;s&&p.set("unitId",String(s)),i&&p.set("deviceId",String(i)),l&&p.set("status",l),d&&p.set("limit",String(d));const h=p.toString()?`?${p.toString()}`:"";return ne(`/api/network/alerts${h}`,{token:e})},acknowledgeNetworkAlert(e,s){return ne(`/api/network/alerts/${s}/ack`,{method:"POST",token:e})},getHealthThresholds(e){return ne("/api/settings/health-thresholds",{token:e})},updateHealthThresholds(e,s){return ne("/api/settings/health-thresholds",{method:"PUT",token:e,body:s})},getEnergyOverview(e,{days:s=30,unitId:i=null,assetScope:l="ALL"}={}){const d=new URLSearchParams;return d.set("days",String(s)),i&&i!=="ALL"&&d.set("unit_id",String(i)),l&&d.set("asset_scope",String(l)),ne(`/api/energy/overview?${d.toString()}`,{token:e})},getMachineEnergyDetail(e,s,i=30){return ne(`/api/energy/machines/${s}?days=${Number(i)||30}`,{token:e})},getEnergySettings(e){return ne("/api/energy/settings",{token:e})},updateEnergySettings(e,s){return ne("/api/energy/settings",{method:"PUT",token:e,body:s})},updateUnitEnergySettings(e,s,i){return ne(`/api/energy/units/${s}/settings`,{method:"PUT",token:e,body:i})},updateMachineEnergyCalibration(e,s,i){return ne(`/api/energy/machines/${s}/calibration`,{method:"PUT",token:e,body:i})},updateMachineChassisType(e,s,i){return ne(`/api/machines/${s}/chassis`,{method:"PUT",token:e,body:{chassis_type:i}})},updateNetworkDeviceEnergyCalibration(e,s,i){return ne(`/api/energy/network-devices/${s}/calibration`,{method:"PUT",token:e,body:i})},getExecutiveReport(e,{preset:s="30D",startDate:i=null,endDate:l=null,unitId:d=null,neighborhood:p=null}={}){const h=new URLSearchParams;return s&&h.set("preset",s),i&&h.set("start_date",i),l&&h.set("end_date",l),d&&d!=="ALL"&&h.set("unit_id",String(d)),p&&p!=="ALL"&&h.set("neighborhood",String(p)),ne(`/api/reports/executive?${h.toString()}`,{token:e})},async downloadExecutiveReportXlsx(e,{preset:s="30D",startDate:i=null,endDate:l=null,unitId:d=null,neighborhood:p=null,sections:h=["SLA","ENERGY","PRINTING","INVENTORY"]}={}){const g=new URLSearchParams;s&&g.set("preset",s),i&&g.set("start_date",i),l&&g.set("end_date",l),d&&d!=="ALL"&&g.set("unit_id",String(d)),p&&p!=="ALL"&&g.set("neighborhood",String(p)),Array.isArray(h)&&h.length>0&&g.set("sections",h.join(","));const x=await fetch(`${fo}/api/reports/executive/xlsx?${g.toString()}`,{method:"GET",headers:{Authorization:`Bearer ${e}`}});if(!x.ok){let X=`Falha ao gerar planilha Excel (${x.status})`;try{const re=await x.json();re!=null&&re.error&&(X=re.error)}catch{}throw new Error(X)}const B=await x.blob(),C=x.headers.get("Content-Disposition")||"",I=/filename="?([^"]+)"?/i.exec(C),L=I?I[1]:`pulso-rmm-relatorio-executivo-${new Date().toISOString().slice(0,10)}.xlsx`;return{blob:B,filename:L}},auditExecutiveReportExport(e,s){return ne("/api/reports/executive/audit-export",{method:"POST",token:e,body:s})},getPowerSchedules(e){return ne("/api/power/schedules",{token:e})},createPowerShutdownSchedule(e,s){return ne("/api/power/schedules",{method:"POST",token:e,body:s})},updatePowerShutdownSchedule(e,s,i){return ne(`/api/power/schedules/${s}`,{method:"PUT",token:e,body:i})},deletePowerShutdownSchedule(e,s){return ne(`/api/power/schedules/${s}`,{method:"DELETE",token:e})},simulateAgentHeartbeat({agentUuid:e,agentToken:s,inventory:i,metrics:l}){return ne("/api/heartbeat",{method:"POST",headers:{"X-Agent-Uuid":e,"X-Agent-Token":s},body:{agent_version:"1.0.0",inventory:i,metrics:l}})}};function Hy(e,s={}){const l=Fl("/dashboard",{auth:{token:e},reconnection:!0});return s.onMachineUpdated&&l.on("machine:updated",s.onMachineUpdated),s.onMachineDeleted&&l.on("machine:deleted",s.onMachineDeleted),s.onAlertTriggered&&l.on("alert:triggered",s.onAlertTriggered),s.onTaskUpdated&&l.on("task:updated",s.onTaskUpdated),s.onAgentMessage&&l.on("agent:message",s.onAgentMessage),s.onAgentMessagesAck&&l.on("agent:messages_ack",s.onAgentMessagesAck),s.onAgentMessagesDelivered&&l.on("agent:messages_delivered",s.onAgentMessagesDelivered),s.onUnitsUpdated&&l.on("units:updated",s.onUnitsUpdated),s.onAuditCreated&&l.on("audit:created",s.onAuditCreated),s.onPoliciesUpdated&&l.on("policies:updated",s.onPoliciesUpdated),s.onPolicyMachineSynced&&l.on("policy:machine_synced",s.onPolicyMachineSynced),s.onRemoteConfigUpdated&&l.on("remote:config_updated",s.onRemoteConfigUpdated),s.onRemoteSessionUpdated&&l.on("remote:session_updated",s.onRemoteSessionUpdated),s.onRemoteMachineUpdated&&l.on("remote:machine_updated",s.onRemoteMachineUpdated),s.onNetworkDeviceUpdated&&l.on("network:device_updated",s.onNetworkDeviceUpdated),s.onNetworkDiscoveryCompleted&&l.on("network:discovery_completed",s.onNetworkDiscoveryCompleted),s.onNetworkAlert&&l.on("network:alert",s.onNetworkAlert),s.onNetworkProbeUpdated&&l.on("network:probe_updated",s.onNetworkProbeUpdated),s.onNetworkPrintUpdated&&l.on("network:print_updated",s.onNetworkPrintUpdated),s.onEnergyUpdated&&l.on("energy:updated",s.onEnergyUpdated),s.onPowerSchedulesUpdated&&l.on("power:schedules_updated",s.onPowerSchedulesUpdated),s.onMachineSoftwareUpdated&&l.on("machine:software_updated",s.onMachineSoftwareUpdated),s.onHealthThresholdsUpdated&&l.on("settings:health_thresholds_updated",s.onHealthThresholdsUpdated),s.onConnect&&l.on("connect",s.onConnect),s.onDisconnect&&l.on("disconnect",s.onDisconnect),l}function Ae({size:e=15,strokeWidth:s=1.65,children:i,...l}){return r.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:s,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...l,children:i})}function Vl({size:e=24}){return r.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[r.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"6",fill:"#2D6A4F"}),r.jsx("path",{d:"M7.5 12.25H10.2L11.55 8.5L13.35 15.5L14.7 12.25H16.75",stroke:"#FFFFFF",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]})}function Lu(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M12 5v14M5 12h14"})})}function Dl(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 20h9"}),r.jsx("path",{d:"M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"})]})}function Gl(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M3 6h18"}),r.jsx("path",{d:"M8 6V4h8v2"}),r.jsx("path",{d:"M19 6l-1 14H6L5 6"}),r.jsx("path",{d:"M10 11v6M14 11v6"})]})}function Lr(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})}function Bl(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M6 9l6 6 6-6"})})}function Ld(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M15 18l-6-6 6-6"})})}function gd(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M9 18l6-6-6-6"})})}function kh(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),r.jsx("path",{d:"M3 3v5h5"})]})}function Nh(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 3v12"}),r.jsx("path",{d:"M7 10l5 5 5-5"}),r.jsx("path",{d:"M5 20h14"})]})}function xd(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 16V7"}),r.jsx("path",{d:"M8.5 10.5L12 7l3.5 3.5"}),r.jsx("path",{d:"M20 16.5A4.5 4.5 0 0 0 17.5 8h-1.26A6.5 6.5 0 1 0 4 14.5"})]})}function _h(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),r.jsx("path",{d:"M16 17l5-5-5-5"}),r.jsx("path",{d:"M21 12H9"})]})}function Od(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"11",cy:"11",r:"7"}),r.jsx("path",{d:"M20 20l-3.5-3.5"})]})}function Uy(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"7"}),r.jsx("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3"})]})}function Ds(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M6 9V3h12v6"}),r.jsx("path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}),r.jsx("rect",{x:"6",y:"14",width:"12",height:"7",rx:"1"})]})}function ql(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M21 12a9 9 0 0 0-15.5-6.3L3 8"}),r.jsx("path",{d:"M3 3v5h5"}),r.jsx("path",{d:"M3 12a9 9 0 0 0 15.5 6.3L21 16"}),r.jsx("path",{d:"M21 21v-5h-5"})]})}function ui(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M3 12h4l2.5-7 5 14 2.5-7h4"})})}function Wy(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M4 17l6-6-6-6"}),r.jsx("path",{d:"M12 19h8"})]})}function Vy(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M22 2L11 13"}),r.jsx("path",{d:"M22 2l-7 20-4-9-9-4 20-7z"})]})}function bo(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"}),r.jsx("path",{d:"M12 9v4M12 17h.01"})]})}function Gy(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 3l9 4.5-9 4.5-9-4.5L12 3z"}),r.jsx("path",{d:"M3 12l9 4.5 9-4.5"}),r.jsx("path",{d:"M3 16.5L12 21l9-4.5"})]})}function qy(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"}),r.jsx("circle",{cx:"7",cy:"7",r:"1.2",fill:"currentColor",stroke:"none"})]})}function Ky(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M9 4v16"})]})}function og(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),r.jsx("circle",{cx:"12",cy:"12",r:"3"})]})}function ig(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94"}),r.jsx("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"}),r.jsx("path",{d:"M14.12 14.12a3 3 0 1 1-4.24-4.24"}),r.jsx("path",{d:"M2 2l20 20"})]})}function Kl(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),r.jsx("path",{d:"M9 12l2 2 4-4"})]})}function ha(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),r.jsx("path",{d:"M8 21h8M12 17v4"})]})}function ai(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2"}),r.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function sr(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M20 6L9 17l-5-5"})})}function Yl(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),r.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}function ho(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})})}function Ls(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 2v10"}),r.jsx("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"})]})}function Fd(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M22 12H2"}),r.jsx("path",{d:"M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}),r.jsx("circle",{cx:"6",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"}),r.jsx("circle",{cx:"10",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"})]})}function ag(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M5 12.55a11 11 0 0 1 14.08 0"}),r.jsx("path",{d:"M8.53 16.11a6 6 0 0 1 6.95 0"}),r.jsx("circle",{cx:"12",cy:"19.5",r:"0.9",fill:"currentColor",stroke:"none"})]})}function Yy(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),r.jsx("rect",{x:"9.5",y:"9.5",width:"5",height:"5",rx:"0.5"}),r.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})}function lg(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"}),r.jsx("path",{d:"M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"})]})}function Bs(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M12 7v5l3 2"})]})}function Ou(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z"}),r.jsx("path",{d:"M9 4v14M15 6v14"})]})}function Fu(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"5",y:"4",width:"14",height:"17",rx:"2"}),r.jsx("path",{d:"M9 4V2.8A1 1 0 0 1 10 2h4a1 1 0 0 1 1 1V4"}),r.jsx("path",{d:"M9 10h6M9 14h6M9 18h4"})]})}function Eh(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),r.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]})}function Ch(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"3"}),r.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"})]})}function sw(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"9",cy:"7",r:"4"}),r.jsx("path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}),r.jsx("path",{d:"M16 3.13a4 4 0 0 1 0 7.75"})]})}function Qy(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),r.jsx("path",{d:"M21 2l-9.6 9.6"}),r.jsx("path",{d:"M15.5 7.5l3 3L22 7l-3-3"})]})}function Xy(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M5.6 5.6l12.8 12.8"})]})}function ow(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"1.5"}),r.jsx("path",{d:"M9 21v-4h6v4"}),r.jsx("path",{d:"M8 7h1.5M14.5 7H16M8 11h1.5M14.5 11H16"})]})}function Jy(e){return r.jsxs(Ae,{...e,children:[r.jsx("polygon",{points:"7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"}),r.jsx("path",{d:"M12 8v4M12 16h.01"})]})}function $h(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})}function Zy(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M8.5 12.5l2.3 2.3 4.7-5.1"})]})}function Ki(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"2.5",y:"4.5",width:"19",height:"13",rx:"2"}),r.jsx("path",{d:"M8 20.5h8M12 17.5v3"})]})}function iw(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"6.5",y:"5",width:"3.5",height:"14",rx:"1"}),r.jsx("rect",{x:"14",y:"5",width:"3.5",height:"14",rx:"1"})]})}function aw(e){return r.jsx(Ae,{...e,children:r.jsx("polygon",{points:"7 5 19 12 7 19 7 5"})})}function lw(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"4"}),r.jsx("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"})]})}function cw(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})}function Rh(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M13 4h4a2 2 0 0 1 2 2v14"}),r.jsx("path",{d:"M2 20h20"}),r.jsx("path",{d:"M13 20V4.5a1 1 0 0 0-1.26-.97L5.74 5.1A1 1 0 0 0 5 6.07V20"}),r.jsx("circle",{cx:"10.2",cy:"12",r:"0.8",fill:"currentColor",stroke:"none"})]})}function e1(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M18 6L7 17l-5-5"}),r.jsx("path",{d:"M22 10l-7.5 7.5L13 16"})]})}function uw(e){return r.jsxs(Ae,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07"}),r.jsx("path",{d:"M19.07 4.93a10 10 0 0 1 0 14.14"})]})}function dw(e){return r.jsxs(Ae,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M22 9l-6 6M16 9l6 6"})]})}function pw(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M15 4v16"})]})}function Ih(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M4 7h16M4 12h16M4 17h16"})})}const t1=ba`
  0% { stroke-dashoffset: 36; }
  100% { stroke-dashoffset: 0; }
`,n1=_.div`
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
`,r1=_.section`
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
`,s1=_.header`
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
`,o1=_.div`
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
`,i1=_.div`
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
`,a1=_.div`
  display: grid;
  grid-template-columns: 164px 1fr 196px;
  align-items: center;
  gap: 0;

  @media (max-width: 1120px) {
    grid-template-columns: 146px 1fr 172px;
  }
`,l1=_.div`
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
`,c1=_.svg`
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
    animation: ${t1} 3.2s linear infinite;
  }
`,u1=_.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Du=_.div`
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
`,d1=_.div`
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
`,p1=_.main`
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
`,f1=_.header`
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
`,h1=_.div`
  width: 100%;
  max-width: 380px;
  margin: auto;
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  gap: 22px;
`,m1=_.div`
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
`,g1=_.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Ah=_.div`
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
`,x1=_.button`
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
`,y1=_.div`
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
`;const b1=_.footer`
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
`;function v1({onAuthenticated:e,sessionNotice:s=""}){const[i,l]=w.useState(""),[d,p]=w.useState(""),[h,g]=w.useState(!1),[x,B]=w.useState(!1),[C,I]=w.useState(""),[L,X]=w.useState("checking"),re=!1;w.useEffect(()=>{let V=!0;const E=new AbortController;return fetch("/api/health",{signal:E.signal}).then(R=>R.ok?R.json():Promise.reject(new Error("HTTP"))).then(R=>{V&&X((R==null?void 0:R.status)==="ok"?"ok":"down")}).catch(()=>{V&&X("down")}),()=>{V=!1,E.abort()}},[]);async function se(V){V.preventDefault(),I("");const E=i.trim();if(!E||!d){I("Informe seu e-mail e senha para continuar.");return}B(!0);try{await e(E,d)}catch(R){I((R==null?void 0:R.message)||"Não foi possível autenticar. Verifique e-mail e senha.")}finally{B(!1)}}const U=L==="ok"?{color:"#2D6A4F",label:"Serviço Pulso RMM operacional"}:L==="down"?{color:"#C81E1E",label:"Servidor de API indisponível no momento"}:{color:"#7B857F",label:"Verificando disponibilidade da API..."};return r.jsxs(n1,{children:[r.jsxs(r1,{"aria-label":"Visão geral do Pulso RMM",children:[r.jsxs(s1,{children:[r.jsxs("div",{className:"brand-left",children:[r.jsx(Vl,{size:28}),r.jsx("span",{className:"brand-name",children:"Pulso RMM"})]}),r.jsx("span",{className:"brand-org",children:"Monitoramento & Gestão de Estações"})]}),r.jsxs(o1,{children:[r.jsxs("h1",{children:["Monitoramento de estações em tempo real."," ",r.jsx("span",{className:"muted",children:"Inventário, telemetria e suporte remoto."})]}),r.jsxs(i1,{role:"img","aria-label":"Esquema da arquitetura de telemetria entre a central Pulso RMM e estações monitoradas",children:[r.jsxs("div",{className:"topo-head",children:[r.jsx("span",{children:"Arquitetura de comunicação autenticada"}),r.jsx("span",{className:"topo-proto",children:"HMAC-SHA256 · OTA"})]}),r.jsxs(a1,{children:[r.jsxs(l1,{children:[r.jsx("span",{className:"hub-icon",children:r.jsx(Kl,{size:17})}),r.jsx("div",{className:"hub-title",children:"Central TI"}),r.jsx("div",{className:"hub-sub",children:"API · Socket.io"})]}),r.jsxs(c1,{viewBox:"0 0 180 156",preserveAspectRatio:"none","aria-hidden":"true",children:[r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"base-line",d:"M 0 78 L 180 78"}),r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 130, 180 130"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 L 180 78",style:{animationDelay:"0.9s"}}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 130, 180 130",style:{animationDelay:"1.8s"}})]}),r.jsxs(u1,{children:[r.jsxs(Du,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(ha,{size:14})}),r.jsx("span",{children:"Recepção"})]}),r.jsx("span",{className:"ep-tag",children:"REC"})]}),r.jsxs(Du,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(ha,{size:14})}),r.jsx("span",{children:"Consultórios"})]}),r.jsx("span",{className:"ep-tag",children:"CONS"})]}),r.jsxs(Du,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(ha,{size:14})}),r.jsx("span",{children:"Farmácia"})]}),r.jsx("span",{className:"ep-tag",children:"FARM"})]})]})]})]})]}),r.jsxs(d1,{children:[r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Telemetria contínua"}),r.jsx("span",{className:"p-desc",children:"Agente Windows nativo em segundo plano sem interromper o atendimento."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Manutenção homologada"}),r.jsx("span",{className:"p-desc",children:"Catálogo de tarefas assinadas por estação e atualizações SHA-256."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Auditoria e LGPD"}),r.jsx("span",{className:"p-desc",children:"Controle por perfil técnico com registro completo das operações."})]})]})]}),r.jsxs(p1,{"aria-label":"Autenticação do painel Pulso RMM",children:[r.jsxs(f1,{children:[r.jsx(Vl,{size:28}),r.jsxs("div",{children:[r.jsx("div",{className:"m-title",children:"Pulso RMM"}),r.jsx("div",{className:"m-sub",children:"Monitoramento & Gestão de Estações"})]})]}),r.jsxs(h1,{children:[r.jsxs(m1,{children:[r.jsx("h2",{children:"Entrar no painel"}),r.jsx("p",{children:"Use sua conta autorizada pela equipe de TI."})]}),(C||s)&&r.jsxs(y1,{role:"alert",children:[r.jsx("span",{className:"err-icon",children:r.jsx(bo,{size:16})}),r.jsx("span",{children:C||s})]}),r.jsxs(g1,{onSubmit:se,noValidate:!0,children:[r.jsxs(Ah,{children:[r.jsx("label",{htmlFor:"rmm-login-email",children:"E-mail"}),r.jsx("div",{className:"input-box",children:r.jsx("input",{id:"rmm-login-email",type:"email",autoComplete:"username",placeholder:"nome@dominio.com",value:i,onChange:V=>l(V.target.value),disabled:x,required:!0})})]}),r.jsxs(Ah,{$hasToggle:!0,children:[r.jsx("label",{htmlFor:"rmm-login-password",children:"Senha"}),r.jsxs("div",{className:"input-box",children:[r.jsx("input",{id:"rmm-login-password",type:h?"text":"password",autoComplete:"current-password",placeholder:"Digite sua senha",value:d,onChange:V=>p(V.target.value),disabled:x,required:!0}),r.jsx("button",{type:"button",className:"pw-toggle",onClick:()=>g(V=>!V),"aria-label":h?"Ocultar senha":"Exibir senha","aria-pressed":h,disabled:x,children:h?r.jsx(ig,{size:17}):r.jsx(og,{size:17})})]})]}),r.jsx(x1,{type:"submit",disabled:x,children:x?"Validando credenciais...":"Entrar no painel"})]}),re]}),r.jsxs(b1,{children:[r.jsxs("div",{className:"health-row",children:[r.jsx("span",{className:"health-dot",style:{background:U.color}}),r.jsx("span",{children:U.label})]}),r.jsx("p",{className:"audit-line",children:"Sessões, comandos remotos e alterações de infraestrutura são registrados em trilha de auditoria conforme a LGPD."})]})]})]})}const Th=86400,w1=180,S1=[{id:"ALL",label:"Todos"},{id:"ONLINE",label:"Online"},{id:"WARNING",label:"Atenção"},{id:"CRITICAL",label:"Crítico"},{id:"OFFLINE",label:"Offline"},{id:"OFFLINE_24H",label:"Offline >24h"},{id:"IDLE",label:"Ociosos"},{id:"MESSAGES",label:"Mensagens"}],Ct={NORMAL:{key:"NORMAL",accent:"#2D6A4F",beacon:"#2D6A4F",text:"#1B4332",bg:"rgba(255, 255, 255, 0.88)",pillBg:"rgba(45, 106, 79, 0.10)",border:"rgba(30, 36, 32, 0.13)",emissive:1.35},WARNING:{key:"WARNING",accent:"#B45309",beacon:"#D97706",text:"#92400E",bg:"rgba(255, 252, 245, 0.96)",pillBg:"rgba(180, 83, 9, 0.11)",border:"rgba(180, 83, 9, 0.36)",emissive:1.85},CRITICAL:{key:"CRITICAL",accent:"#C81E1E",beacon:"#DC2626",text:"#991B1B",bg:"rgba(255, 250, 250, 0.97)",pillBg:"rgba(200, 30, 30, 0.11)",border:"rgba(200, 30, 30, 0.42)",emissive:2.3},OFFLINE:{key:"OFFLINE",accent:"#64748B",beacon:"#475569",text:"#475569",bg:"rgba(248, 250, 252, 0.91)",pillBg:"rgba(100, 116, 139, 0.11)",border:"rgba(100, 116, 139, 0.28)",emissive:0},OFFLINE_24H:{key:"OFFLINE_24H",accent:"#C2410C",beacon:"#EA580C",text:"#9A3412",bg:"rgba(255, 248, 241, 0.97)",pillBg:"rgba(234, 88, 12, 0.13)",border:"rgba(234, 88, 12, 0.48)",emissive:0}},fw="#2563EB",ua="#0F766E",hw="#475569",cg={DESKTOP:"Desktop",LAPTOP:"Notebook",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",SERVER:"Servidor",UNKNOWN:"Desktop"},j1=[{value:"DESKTOP",label:"Desktop"},{value:"LAPTOP",label:"Notebook"},{value:"MINI_PC",label:"Mini PC"},{value:"ALL_IN_ONE",label:"All-in-One"},{value:"SERVER",label:"Servidor"}];function ug(e={}){const s=String((e==null?void 0:e.inferred_chassis)||(e==null?void 0:e.chassis_type)||"").trim().toUpperCase().replace(/[\s-]+/g,"_");if(s&&s!=="UNKNOWN"&&cg[s])return s;if(Number(e==null?void 0:e.battery_present)===1||(e==null?void 0:e.battery_present)===!0)return"LAPTOP";const i=`${(e==null?void 0:e.manufacturer)||""} ${(e==null?void 0:e.model)||""} ${(e==null?void 0:e.cpu_model)||""}`.toLowerCase();return/\b(poweredge|proliant|thinksystem|primergy|server|xeon)\b/.test(i)?"SERVER":/\b(all[- ]?in[- ]?one|aio|optiplex\s*\d{3,4}\s*aio|proone|thinkcentre\s*neo\s*\d+a)\b/.test(i)?"ALL_IN_ONE":/\b(micro|tiny|mini\b|mff|dm\b|nuc|elitedesk\s*\d+\s*mini|prodesk\s*\d+\s*mini|optiplex\s*\d+\s*micro|thinkcentre\s*m\d+q)\b/.test(i)?"MINI_PC":/\b(latitude|thinkpad|ideapad|inspiron\s*1[34567]|vostro\s*3[45]|probook|elitebook|pavilion\s*1|book|notebook|laptop|vivobook|zenbook|aspire\s*[357]|galaxy\s*book)\b/.test(i)||/\bi[3579]-\d{4,5}[upy]\b|\bryzen\s*[3579]\s*\d{4}[uh]\b/i.test(String((e==null?void 0:e.cpu_model)||""))?"LAPTOP":"DESKTOP"}function Ph(e){const s=typeof e=="string"?String(e).trim().toUpperCase().replace(/[\s-]+/g,"_"):ug(e);return cg[s]||"Desktop"}const k1=[2,4,6,8,12,16,20,24,32,40,48,64,96,128,256];function N1(e={}){const s=Number((e==null?void 0:e.ram_total_mb)||0),i=s>0?s/1024:Number((e==null?void 0:e.ram_total_gb)||0);if(!Number.isFinite(i)||i<=0)return 0;for(const l of k1)if(i<=l+.25)return l;return Math.ceil(i/2)*2}function Bu(e){const s=Math.max(0,Math.floor(Number(e||0)));if(s<60)return"<1M";const i=Math.floor(s/60);if(i<60)return`${i}M`;const l=Math.floor(i/60);return l<48?`${l}H`:`${Math.floor(l/24)}D`}function mw(e,s=14){const i=String(e||"ESTAÇÃO").trim();if(i.length<=s)return i;const l=i.match(/([-_]?\d{1,3})$/);if(l&&l[1].length<=4){const d=l[1],p=Math.max(5,s-d.length-1);return`${i.slice(0,p)}…${d}`}return`${i.slice(0,s-1)}…`}function dg(e,s=Date.now()){const i=["NORMAL","WARNING","CRITICAL","OFFLINE"].includes(e==null?void 0:e.health_status)?e.health_status:"NORMAL",l=i==="OFFLINE",d=e!=null&&e.last_seen_at?Date.parse(e.last_seen_at):NaN,p=Number.isFinite(d),h=l&&p?Math.max(0,Math.floor((s-d)/1e3)):null,g=!!(l&&p&&h>=Th),x=Id(e==null?void 0:e.agent_version,"2.3.0"),B=e==null?void 0:e.idle_seconds,C=!l&&!x&&B!==null&&B!==void 0&&Number.isFinite(Number(B)),I=C?Math.max(0,Math.floor(Number(B))):null,L=!!(C&&I>=w1),X=!!(C&&I>=Th),re=Math.max(0,Math.floor(Number((e==null?void 0:e.pending_messages_count)||0))),se=g?"OFFLINE_24H":i,U=Ct[se]||Ct.NORMAL;let V="ONLINE",E="ONLINE";if(i==="CRITICAL")V="CRÍTICO",E="CRÍTICO";else if(i==="WARNING")V="ATENÇÃO",E="ATENÇÃO";else if(l)if(p){const ue=Bu(h);V=`OFFLINE · ${ue}`,E=g?`OFF · ${ue}`:`OFFLINE · ${ue}`}else V="OFFLINE",E="OFFLINE";else L&&(V="ONLINE · OCIOSO",E="OCIOSO");let R=15;return i==="CRITICAL"?R=90:g?R=72:i==="WARNING"?R=58:l?R=34:L&&(R=24),re>0&&(R+=50+Math.min(20,re*4)),{rawHealth:i,visualKey:se,visual:U,isOnline:!l,isOffline:l,isOffline24h:g,hasValidLastSeen:p,offlineSeconds:h,offlineDurationShort:l&&p?Bu(h):null,hasReliableIdle:C,idleSeconds:I,idleDurationShort:C&&I>=60?Bu(I):null,isOnlineIdle:L,isIdle24h:X,pendingMessages:re,statusLabel:V,compactStatusLabel:E,priority:R}}function _1(e,s="ALL",i=Date.now()){if(!s||s==="ALL")return!0;const l=dg(e,i);switch(s){case"ONLINE":return l.isOnline;case"WARNING":return l.rawHealth==="WARNING";case"CRITICAL":return l.rawHealth==="CRITICAL";case"OFFLINE":return l.isOffline;case"OFFLINE_24H":return l.isOffline24h;case"IDLE":return l.isOnlineIdle;case"MESSAGES":return l.pendingMessages>0;default:return!0}}function E1(e=[],s=Date.now()){const i={total:0,online:0,normal:0,warning:0,critical:0,offline:0,offline24h:0,idle:0,supportsIdleCount:0,withMessages:0,totalPendingMessages:0};for(const l of e){const d=dg(l,s);i.total+=1,d.isOnline&&(i.online+=1),d.rawHealth==="NORMAL"?i.normal+=1:d.rawHealth==="WARNING"?i.warning+=1:d.rawHealth==="CRITICAL"?i.critical+=1:d.rawHealth==="OFFLINE"&&(i.offline+=1),d.isOffline24h&&(i.offline24h+=1),d.hasReliableIdle&&(i.supportsIdleCount+=1),d.isOnlineIdle&&(i.idle+=1),d.pendingMessages>0&&(i.withMessages+=1,i.totalPendingMessages+=d.pendingMessages)}return i}const Mh=[{id:"DIAG",label:"Diagnóstico"},{id:"MAINT",label:"Manutenção"},{id:"SYSTEM",label:"Sistema e periféricos"}],C1={SYNC_TELEMETRY_NOW:{group:"DIAG",label:"Coletar telemetria",subtitle:"Atualiza CPU, RAM, disco e temperatura",Icon:ui},COLLECT_NETWORK_DIAG:{group:"DIAG",label:"Diagnóstico de rede",subtitle:"IPv4, gateway, DNS e latência local",Icon:ag},CHECK_DISK_HEALTH:{group:"DIAG",label:"Saúde do disco",subtitle:"Integridade física SMART e volume C:",Icon:Fd},LIST_TOP_PROCESSES:{group:"DIAG",label:"Top processos",subtitle:"Processos com maior uso de CPU e RAM",Icon:Yy},RESTART_SPOOLER:{group:"MAINT",label:"Reiniciar spooler",subtitle:"Destrava o serviço e a fila de impressão",Icon:Ds},CLEAR_TEMP_CACHE:{group:"MAINT",label:"Limpar temporários",subtitle:"Remove cache obsoleto sem tocar arquivos",Icon:lg},FLUSH_DNS_WINSOCK:{group:"MAINT",label:"Limpar cache DNS",subtitle:"Renova a tabela de resolução de nomes",Icon:ql},UPDATE_AGENT:{group:"SYSTEM",label:"Atualizar agente (OTA)",subtitle:"Baixa, valida SHA-256 e atualiza em silêncio",Icon:xd},INSTALL_APPROVED_PRINTER:{group:"SYSTEM",label:"Instalar impressora",subtitle:"Mapeia impressora de rede homologada",Icon:Ds},REBOOT_WORKSTATION:{group:"SYSTEM",label:"Reiniciar estação",subtitle:"Aviso de 30s na tela antes de reiniciar",Icon:Ls}};function Yi(e){const s=C1[e==null?void 0:e.code];return s||{group:(e==null?void 0:e.riskLevel)==="HIGH"?"SYSTEM":"MAINT",label:fe((e==null?void 0:e.title)||(e==null?void 0:e.code)||"Tarefa remota"),subtitle:fe((e==null?void 0:e.description)||"Comando remoto homologado"),Icon:Wy}}const $1=ba`
  from { opacity: 0; }
  to { opacity: 1; }
`,R1=ba`
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,Dd=ba`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.82); }
`,I1={NORMAL:"Online",WARNING:"Atenção",CRITICAL:"Crítico",OFFLINE:"Offline"};function zh(e){const s=String(e||"2.3.0").trim(),i=s.match(/(\d+\.\d+(?:\.\d+)?)/);return i?`v${i[1]}`:`v${s}`}function bl(e,s=80,i=92){return e>=i?he.colors.status.CRITICAL:e>=s?he.colors.status.WARNING:he.colors.textPrimary}function vl(e,s=80,i=92,l=he.colors.brandPrimary){return e>=i?he.colors.status.CRITICAL:e>=s?he.colors.status.WARNING:l}const Lh=_.aside`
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
`,Oh=_.header`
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
`,A1=_.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`,T1=_.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
`,Fh=_.span`
  font-family: ${({theme:e})=>e.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.72rem;
  font-weight: 600;
  color: ${({theme:e})=>e.colors.textSecondary};
  white-space: nowrap;
`,Dh=_.span`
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
`,P1=_.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
`,ss=_.button`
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
`,Bh=_.h2`
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: ${({theme:e})=>e.colors.textPrimary};
  line-height: 1.18;
  word-break: break-word;

  @media (max-height: 700px) {
    font-size: 1.06rem;
  }
`,Hh=_.div`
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
`,Uh=_.button`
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
`,M1=_.select`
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
`,z1=_.div`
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
`,L1=_.div`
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
`,O1=_.div`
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
`,Hu=_.button`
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
`,F1=_.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`,D1=_.div`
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
`,wl=_.button`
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
`,B1=_.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 10px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Uu=_.footer`
  flex-shrink: 0;
  padding: 8px 16px 10px;
  border-top: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurface};
`,H1=_.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding-bottom: 9px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
`,Sl=_.div`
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
`,U1=_.div`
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
`,W1=_.dl`
  display: flex;
  flex-direction: column;
  margin: 0;
`,os=_.div`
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
`,Wu=_.button`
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
`,V1=_.div`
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
`,G1=_.button`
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
`,Wh=_.div`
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
`,Vh=_.div`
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
`,q1=_.div`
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
`,K1=_.div`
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
`,Y1=_.div`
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
`,Q1=_.div`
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
`,X1=_.div`
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
`,Gh=_.button`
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
`,J1=_.section`
  display: flex;
  flex-direction: column;
  gap: 3px;
`,Z1=_.div`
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
`,eb=_.div`
  display: flex;
  flex-direction: column;
`,tb=_.button`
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
      animation: ${Dd} 1.1s ease-in-out infinite;
    }
  }

  .act-chev {
    color: ${({theme:e})=>e.colors.textMuted};
    display: inline-flex;
    transition: transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1), color 150ms ease;
  }
`,nb=_.div`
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
    animation: ${({$pulsing:e})=>e?Dd:"none"} 1.2s ease-in-out infinite;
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
`,rb=_.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 180px;
`,Qi=_.div`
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
`,sb=_.div`
  display: flex;
  flex-direction: column;
  align-items: ${({$fromTi:e})=>e?"flex-end":"flex-start"};
`,ob=_.div`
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
`,ib=_.form`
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
`,Xi=_.div`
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
  animation: ${$1} 160ms ease-out;
`,Ji=_.div`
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
  animation: ${R1} 190ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Zi=_.div`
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
`,ea=_.div`
  width: 36px;
  height: 36px;
  border-radius: 9px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${({$tone:e,theme:s})=>e==="danger"?"rgba(200, 30, 30, 0.09)":e==="warning"?"rgba(180, 83, 9, 0.1)":s.colors.brandPrimarySubtle};
  color: ${({$tone:e,theme:s})=>e==="danger"?s.colors.status.CRITICAL:e==="warning"?s.colors.status.WARNING:s.colors.brandPrimary};
`,ab=_.ol`
  list-style: none;
  margin: 0;
  padding: 9px 12px;
  border-radius: 9px;
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
`,Vu=_.li`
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
    animation: ${({$state:e})=>e==="active"?Dd:"none"} 1.25s ease-in-out infinite;
  }

  .st-lbl {
    font-size: 0.72rem;
    font-weight: ${({$state:e})=>e==="pending"?500:600};
    color: ${({$state:e,theme:s})=>e==="error"?s.colors.status.CRITICAL:e==="pending"?s.colors.textMuted:s.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,Gu=_.div`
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
`,qh=_.div`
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
`,lb=_.dl`
  margin: 0;
  padding: 4px 14px;
  border-radius: 9px;
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  max-height: 260px;
  overflow-y: auto;
`,cb=_.div`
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
`,ub=_.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  max-height: 260px;
  overflow-y: auto;
`,db=_.label`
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
`,Zo=_.div`
  padding: 10px 12px;
  border-radius: 0 8px 8px 0;
  border-left: 3px solid
    ${({$tone:e,theme:s})=>e==="danger"?s.colors.status.CRITICAL:e==="ok"||e==="brand"?s.colors.brandPrimary:s.colors.status.WARNING};
  background: ${({$tone:e})=>e==="danger"?"rgba(200, 30, 30, 0.06)":e==="ok"||e==="brand"?"rgba(45, 106, 79, 0.08)":"rgba(180, 83, 9, 0.07)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":e==="ok"||e==="brand"?"#166534":"#92400E"};
  font-size: 0.79rem;
  line-height: 1.48;
`,ei=_.div`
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
`,kn=_.button`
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
`;function ta(e,s=!0){const i=Math.max(0,Math.floor(Number(e||0)));if(i<60)return`${i}s`;const l=Math.floor(i/60),d=i%60;if(l<60)return s&&d>0?`${l}m ${d}s`:`${l} min`;const p=Math.floor(l/60),h=l%60;if(p<24)return h>0?`${p}h ${h}m`:`${p}h`;const g=Math.floor(p/24),x=p%24;return x>0?`${g}d ${x}h`:`${g} dia(s)`}function pb(e){const s=fe(e||"").trim();if(!s)return{structured:!1,items:[],message:""};const i=s.split("|").map(p=>p.trim()).filter(Boolean),l=[];let d=i.length>=2;for(const p of i){const h=p.indexOf(":");h>0&&h<36&&h<p.length-1?l.push({label:p.slice(0,h).trim(),value:p.slice(h+1).trim()}):d=!1}return d&&l.length>=2?{structured:!0,items:l,message:s}:{structured:!1,items:[],message:s}}function Kh(e){return e==="FAILED"?{label:"Falha",tone:"danger",color:he.colors.status.CRITICAL,bg:he.colors.statusBg.CRITICAL,lead:"A tarefa retornou erro durante a execução"}:e==="EXPIRED"?{label:"Expirado",tone:"danger",color:he.colors.status.CRITICAL,bg:he.colors.statusBg.CRITICAL,lead:"Tempo limite atingido sem resposta do agente"}:e==="RUNNING"?{label:"Executando",tone:"brand",color:he.colors.brandPrimary,bg:"rgba(45, 106, 79, 0.1)",lead:"Enviando ordem assinada ao agente Windows"}:e==="DISPATCHED"||e==="PENDING"?{label:"Na fila do agente",tone:"warning",color:he.colors.status.WARNING,bg:he.colors.statusBg.WARNING,lead:"Aguardando retorno real do equipamento"}:{label:"Concluído",tone:"ok",color:he.colors.status.NORMAL,bg:he.colors.statusBg.NORMAL,lead:"Execução concluída com sucesso"}}function fb({telemetryHistory:e=[]}){const s=Array.isArray(e)&&e.length>=2,{cpuPath:i,cpuAreaPath:l,ramPath:d,lastCpuPt:p}=w.useMemo(()=>{if(!s)return{cpuPath:"",cpuAreaPath:"",ramPath:"",lastCpuPt:null};const h=e.slice(0,14).reverse(),g=400,x=36,B=(g-6)/Math.max(1,h.length-1),C=U=>h.map((V,E)=>{const R=Math.min(100,Math.max(0,Number(V[U]||0)));return{x:Number((E*B+2).toFixed(1)),y:Number((x-R/100*(x-8)-4).toFixed(1))}}),I=C("cpu_usage_pct"),L=C("ram_usage_pct"),X=U=>U.map((V,E)=>`${E===0?"M":"L"}${V.x},${V.y}`).join(" "),re=X(I),se=`${re} L${I[I.length-1].x},${x} L${I[0].x},${x} Z`;return{cpuPath:re,cpuAreaPath:se,ramPath:X(L),lastCpuPt:I[I.length-1]}},[s,e]);return r.jsxs(U1,{children:[r.jsxs("div",{className:"spark-head",children:[r.jsxs("span",{children:["Histórico de uso (",e.length,")"]}),r.jsxs("div",{className:"spark-legend",children:[r.jsxs("span",{children:[r.jsx("i",{style:{background:he.colors.brandPrimary}})," CPU"]}),r.jsxs("span",{children:[r.jsx("i",{style:{background:he.colors.status.OFFLINE}})," RAM"]})]})]}),s?r.jsxs("svg",{width:"100%",height:"36",viewBox:"0 0 400 36",preserveAspectRatio:"xMidYMid meet",children:[r.jsx("defs",{children:r.jsxs("linearGradient",{id:"pulsoCpuGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[r.jsx("stop",{offset:"0%",stopColor:"#2D6A4F",stopOpacity:"0.2"}),r.jsx("stop",{offset:"100%",stopColor:"#2D6A4F",stopOpacity:"0.01"})]})}),r.jsx("line",{x1:"0",y1:"12",x2:"400",y2:"12",stroke:"rgba(30,36,32,0.06)"}),r.jsx("line",{x1:"0",y1:"24",x2:"400",y2:"24",stroke:"rgba(30,36,32,0.06)"}),r.jsx("path",{d:l,fill:"url(#pulsoCpuGrad)"}),r.jsx("path",{d,fill:"none",stroke:"#64748B",strokeWidth:"1.4",strokeDasharray:"3 2"}),r.jsx("path",{d:i,fill:"none",stroke:"#2D6A4F",strokeWidth:"1.9"}),p&&r.jsx("circle",{cx:p.x,cy:p.y,r:"3",fill:"#2D6A4F"})]}):r.jsx("span",{className:"spark-empty",children:"Aguardando ao menos 2 leituras reais para traçar a série temporal."})]})}const hb=["Suporte ao usuário","Configuração de impressora","Verificação de rede / internet","Manutenção preventiva"];function Yh(e){if(!e||e.require_session_reason===void 0||e.require_session_reason===null)return!0;const s=e.require_session_reason;if(typeof s=="boolean")return s;if(typeof s=="string"){const i=s.trim().toLowerCase();return i==="true"||Number(i)===1}return!!Number(s)}function jl(e){const s=String(e||"").replace(/\s+/g,"");return s?/^\d{9}$/.test(s)?`${s.slice(0,3)} ${s.slice(3,6)} ${s.slice(6)}`:s:"—"}function mb({token:e=null,diagnostics:s,units:i=[],chatMessages:l=[],taskCatalog:d=[],currentUser:p,requestedTab:h=null,policySyncNonce:g=0,remoteSyncNonce:x=0,energySyncNonce:B=0,softwareSyncNonce:C=0,healthThresholds:I=null,onManageMachinePolicies:L=null,onOpenRemoteSettings:X=null,onOpenMachineAudit:re=null,onDispatchTask:se,onLoadPrinters:U,onRefreshTelemetryNow:V,onUpdateMachineAgent:E,onSendMessage:R,onAckMessages:ue=null,onUpdateLocation:Y,onDeleteMachine:de,onFocusCamera:oe,onClose:je=null}){var Qn,On,qr,Fn,qs,$r,Ve,ms,un,gs,rn,dr,lt;const[y,Fe]=w.useState(null),[ge,ye]=w.useState(null),[F,ie]=w.useState(null),[ze,Re]=w.useState(""),[Se,A]=w.useState(null),[W,Q]=w.useState(!1),[S,D]=w.useState({idle:"",active:""}),[ke,pe]=w.useState(!1),[Me,xe]=w.useState(!1),[G,le]=w.useState({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),[Pe,O]=w.useState(!1),[Ke,Xe]=w.useState(""),[St,zt]=w.useState(!1),[It,Je]=w.useState(null),[Ze,an]=w.useState(null),[_n,Ut]=w.useState(null),[Lt,ln]=w.useState("ALL"),[rt,xn]=w.useState(!1),[Ye,tn]=w.useState("DIAG"),[Wt,nn]=w.useState({loading:!1,items:[],updatedAt:null,loadedMachineId:null,error:""}),[Qt,Ot]=w.useState(""),[Ft,ar]=w.useState("ALL"),[Wn,kr]=w.useState(!1),[At,Vn]=w.useState(null),[Nr,_r]=w.useState(Date.now()),[tt,q]=w.useState(null),[et,jt]=w.useState({open:!1,task:null}),[lr,yn]=w.useState(!1),Dr=w.useRef(null),Gn=w.useRef(null),Er=w.useRef(null),Br=w.useRef(0),Hs=w.useRef(0);function Mn(){Hs.current=Br.current,an(null)}w.useEffect(()=>{const k=setInterval(()=>_r(Date.now()),1e3);return()=>clearInterval(k)},[]);const dt=((Qn=s==null?void 0:s.machine)==null?void 0:Qn.id)||null;w.useEffect(()=>{if(!e||!dt){ye(null);return}let k=!1;return Te.getMachineEffectivePolicy(e,dt).then(H=>{k||ye(H||null)}).catch(()=>{k||ye(null)}),()=>{k=!0}},[e,dt,g]),w.useEffect(()=>{if(!e||!dt){A(null),Q(!1);return}let k=!1;return Te.getMachineEnergyDetail(e,dt,30).then(H=>{var ce,Ce;k||(A(H||null),D({idle:((ce=H==null?void 0:H.calibration)==null?void 0:ce.custom_idle_watts)!=null?String(H.calibration.custom_idle_watts):"",active:((Ce=H==null?void 0:H.calibration)==null?void 0:Ce.custom_active_watts)!=null?String(H.calibration.custom_active_watts):""}))}).catch(()=>{k||A(null)}),()=>{k=!0}},[e,dt,B]),w.useEffect(()=>{if(!e||!dt){ie(null),Re("");return}let k=!1;return Re(""),Te.getMachineRemoteStatus(e,dt).then(H=>{k||(ie(H||null),Re(""),H&&!H.active_session&&le(ce=>ce.open&&ce.step==="ACTIVE"&&!ce.busy?(Je({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),{open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}):ce))}).catch(H=>{k||(ie(null),Re((H==null?void 0:H.message)||"Não foi possível consultar o status do acesso remoto."))}),()=>{k=!0}},[e,dt,x]),w.useEffect(()=>{le({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1})},[dt]),w.useEffect(()=>{if(G.open&&G.step==="CONFIRM"){const k=setTimeout(()=>{var H;try{(H=Gn.current)==null||H.focus()}catch{}},40);return()=>clearTimeout(k)}},[G.open,G.step]);async function it(){if(!(!e||!dt))try{const k=await Te.getMachineRemoteStatus(e,dt);ie(k||null),Re("")}catch(k){Re((k==null?void 0:k.message)||"Não foi possível consultar o status do acesso remoto.")}}async function Us(k){var Ce,Be,Ue;if(k&&k.preventDefault&&k.preventDefault(),!e||!dt)return;const H=Yh(F),ce=G.reason.trim();if(H&&ce.length<5){le(me=>({...me,error:"Informe o motivo ou número do chamado (mínimo 5 caracteres) para iniciar o acesso remoto — ou selecione um atalho rápido abaixo."}));try{(Ce=Gn.current)==null||Ce.focus()}catch{}return}le(me=>({...me,busy:!0,error:""}));try{const me=await Te.startRemoteSession(e,dt,{reason:ce});if(le(He=>({...He,open:!0,step:"ACTIVE",busy:!1,error:"",session:me.session||null,connection:me.connection||null,showPassword:!1,copiedPass:!1})),it(),(Be=me==null?void 0:me.connection)!=null&&Be.launch_uri&&typeof window<"u"&&!((Ue=window.navigator)!=null&&Ue.webdriver))try{const He=document.createElement("iframe");He.style.display="none",He.src=me.connection.launch_uri,document.body.appendChild(He),setTimeout(()=>{try{He.remove()}catch{}},2500)}catch{}}catch(me){le(He=>({...He,busy:!1,error:me.message}))}}async function En(k){if(!(!e||!k)){le(H=>({...H,ending:!0,error:""}));try{await Te.endRemoteSession(e,k),ie(H=>H&&{...H,active_session:null}),le({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),Je({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),it()}catch(H){le(ce=>({...ce,ending:!1,error:H.message}))}}}w.useEffect(()=>()=>{Er.current&&clearTimeout(Er.current)},[]);const qn=!!(Ze||tt!=null&&tt.open||et.open||lr||G.open);w.useEffect(()=>{if(!qn)return;function k(H){H.key==="Escape"&&(Ze?Mn():G.open?le(ce=>({...ce,open:!1})):tt!=null&&tt.open?q(null):et.open?jt({open:!1,task:null}):lr&&yn(!1))}return window.addEventListener("keydown",k),()=>window.removeEventListener("keydown",k)},[qn,Ze,tt==null?void 0:tt.open,et.open,lr]),w.useEffect(()=>{Ye==="CHAT"&&Dr.current&&(Dr.current.scrollTop=Dr.current.scrollHeight)},[l.length,Ye]);const Vt=((On=s==null?void 0:s.machine)==null?void 0:On.id)||null,bn=Math.max(0,Number(((qr=s==null?void 0:s.machine)==null?void 0:qr.pending_messages_count)||0)),Ws=w.useRef("");w.useEffect(()=>{kr(!1),Ut(null),Ot(""),ar("ALL"),Ws.current=""},[Vt]),w.useEffect(()=>{if(!e||!Vt||rt||Ye!=="SOFTWARE")return;let k=!1;return nn(H=>({...H,loading:H.loadedMachineId!==Vt||H.items.length===0,error:""})),Te.getMachineSoftware(e,Vt).then(H=>{k||nn({loading:!1,items:Array.isArray(H==null?void 0:H.items)?H.items:[],updatedAt:(H==null?void 0:H.software_updated_at)||null,loadedMachineId:Vt,error:""})}).catch(H=>{k||nn(ce=>({...ce,loading:!1,loadedMachineId:Vt,error:(H==null?void 0:H.message)||"Não foi possível carregar os programas instalados."}))}),()=>{k=!0}},[e,Vt,Ye,rt,C,(Fn=s==null?void 0:s.machine)==null?void 0:Fn.software_count,(qs=s==null?void 0:s.machine)==null?void 0:qs.software_updated_at]),w.useEffect(()=>{if(Ye!=="CHAT"||rt||!Vt||bn<=0||!ue||(p==null?void 0:p.role)==="VIEWER")return;const k=`${Vt}:${bn}:${l.length}`;Ws.current!==k&&(Ws.current=k,ue(Vt))},[Ye,rt,Vt,bn,l.length,ue,p==null?void 0:p.role]),w.useEffect(()=>{h!=null&&h.tab&&["DIAG","SOFTWARE","ACTIONS","CHAT"].includes(h.tab)&&(tn(h.tab),xn(!1))},[h==null?void 0:h.nonce,h==null?void 0:h.tab]);const at=(($r=s==null?void 0:s.tasks)==null?void 0:$r[0])||null;w.useEffect(()=>{if(!(!at||!Ze)&&(Ze.taskId===at.task_id||Ze.taskCode===at.task_code&&Ze.status==="RUNNING")&&at.output_summary){const k={...Ze,taskId:at.task_id,status:at.status||"COMPLETED",summary:fe(at.output_summary),timestamp:new Date(at.completed_at||at.issued_at||Date.now()).toLocaleTimeString("pt-BR")};an(k),Ut(k),Je({type:"ok",text:`${Ze.title}: ${fe(at.output_summary)}`})}},[at==null?void 0:at.task_id,at==null?void 0:at.status,at==null?void 0:at.output_summary]);function us(k,H){var Ce;const ce=String(H||"").trim();ce&&((Ce=navigator==null?void 0:navigator.clipboard)!=null&&Ce.writeText&&navigator.clipboard.writeText(ce).catch(()=>{}),Vn(k),Er.current&&clearTimeout(Er.current),Er.current=setTimeout(()=>Vn(null),1800))}const Z=(s==null?void 0:s.machine)||null;if(!Z)return r.jsx(Lh,{$collapsed:rt,"aria-label":"Painel de diagnóstico da estação",children:r.jsxs(Oh,{style:{borderBottom:"none"},children:[r.jsx(Fh,{children:"Aguardando agentes"}),r.jsx(Bh,{children:"Nenhuma estação selecionada"}),r.jsx(Hh,{children:r.jsx("span",{className:"loc-text",style:{whiteSpace:"normal"},children:"Clique em um equipamento na maquete ou instale o Agente Windows para iniciar o monitoramento."})})]})});const{tasks:Hr=[],telemetry:ds=[],telemetryHistory:cr=[]}=s,ps=ds.length>0?ds:cr,Tt=ps[0]||null,zn=Number(Z.cpu_usage_pct)>0?Number(Z.cpu_usage_pct):Number((Tt==null?void 0:Tt.cpu_usage_pct)||0),cn=Number(Z.ram_usage_pct)>0?Number(Z.ram_usage_pct):Number((Tt==null?void 0:Tt.ram_usage_pct)||0),Ur=Number(Z.disk_usage_pct)>0?Number(Z.disk_usage_pct):Number((Tt==null?void 0:Tt.disk_usage_pct)||0),Ln=Number(Z.temperature_c)>0?Number(Z.temperature_c):Number((Tt==null?void 0:Tt.temperature_c)||0),ht=he.colors.status[Z.health_status]||he.colors.status.NORMAL,Vs=he.colors.statusBg[Z.health_status]||"rgba(30, 36, 32, 0.06)",Wr=Math.max(0,Number(Z.idle_seconds||0)),Kn=Z.health_status==="OFFLINE",ur=Z.last_seen_at?Math.max(0,Math.floor((Nr-new Date(Z.last_seen_at).getTime())/1e3)):0,Cr=Z.last_seen_at?Math.max(0,Math.floor((Nr-new Date(Z.last_seen_at).getTime())/1e3)):0,Yn=!Kn&&Wr>0?Wr+Math.min(Cr,3):Wr,fs=Id(Z.agent_version,"2.3.0"),Gt=ta(Z.uptime_seconds||0,!1),vn=Kn?ur>=86400?{badge:"Inativo >24h",alertIcon:!0,color:he.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Desligado há ${ta(ur)}`}:{badge:"Offline",alertIcon:!1,color:he.colors.status.OFFLINE,bg:he.colors.bgSurfaceSubtle,headline:`Desligado há ${ta(ur)}`}:Yn>=86400?{badge:"Inativo >24h",alertIcon:!0,color:he.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Sem interação há ${ta(Yn)}`}:fs?{badge:zh(Z.agent_version||"2.2.0"),alertIcon:!1,color:he.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.07)",headline:"Agente desatualizado · atualização recomendada"}:Yn<180?{badge:`Ligado ${Gt}`,alertIcon:!1,color:he.colors.status.NORMAL,bg:he.colors.bgSurfaceSubtle,headline:"Em uso ativo agora"}:{badge:`Ligado ${Gt}`,alertIcon:!1,color:he.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.06)",headline:`Ocioso há ${ta(Yn)}`};async function wn(){O(!0),Je(null);try{const k=await V(Z.id);Je({type:"ok",text:k.message||"Telemetria atualizada em tempo real."})}catch(k){Je({type:"err",text:`Falha na coleta: ${k.message}`})}finally{O(!1)}}async function wo(k){if(k.preventDefault(),!(!Ke.trim()||!R)){zt(!0);try{await R(Z.id,Ke.trim()),Je({type:"ok",text:`Mensagem enviada para ${Z.hostname}.`}),Xe("")}catch(H){Je({type:"err",text:`Falha ao enviar mensagem: ${H.message}`})}finally{zt(!1)}}}async function ct(k){const H=k.target.value;if(!H||!Y)return;const[ce,Ce]=H.split(":").map(Number);if(!(!ce||!Ce))try{await Y(Z.id,{unitId:ce,sectorId:Ce}),kr(!1),Je({type:"ok",text:"Localização da estação atualizada."})}catch(Be){Je({type:"err",text:`Erro ao mover estação: ${Be.message}`})}}async function Gs(k){if(k.code==="INSTALL_APPROVED_PRINTER"){hs(k);return}if(k.code==="REBOOT_WORKSTATION"){jt({open:!0,task:k});return}await kt(k)}async function kt(k,H={}){var He,pt;const Ce=Yi(k).label||fe(k.title),Be=++Br.current,Ue=Ge=>{Ut(Ge),Hs.current!==Be&&an(Ge)};Fe(k.code),Je({type:"busy",text:`Executando "${Ce}" em ${Z.hostname}...`});const me={taskId:null,taskCode:k.code,title:Ce,status:"RUNNING",summary:`Enviando "${Ce}" para o Agente Windows (${Z.ip_address})...`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:k,paramsRef:H};an(me),Ut(me);try{if(k.code==="SYNC_TELEMETRY_NOW"&&V){const vt=await V(Z.id),dn=`Estação: ${Z.hostname} | IPv4: ${Z.ip_address} | CPU: ${zn.toFixed(1)}% | RAM: ${cn.toFixed(1)}% | Disco: ${Ur.toFixed(1)}% | Temperatura: ${Ln>0?`${Ln.toFixed(1)}°C`:"N/D"}`;Je({type:"ok",text:vt.message||dn}),Ue({taskId:`sync_${Date.now().toString().slice(-5)}`,taskCode:k.code,title:Ce,status:"COMPLETED",summary:dn,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:k,paramsRef:H});return}if(k.code==="UPDATE_AGENT"&&E){const dn=(await E(Z.id)).message||"Atualização OTA silenciosa despachada para o computador.";Je({type:"ok",text:`${Ce}: ${dn}`}),Ue({taskId:`ota_${Date.now().toString().slice(-5)}`,taskCode:k.code,title:Ce,status:"COMPLETED",summary:dn,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:k,paramsRef:H});return}const Ge=await se({machineId:Z.id,taskCode:k.code,parameters:H}),yt=((He=Ge==null?void 0:Ge.task)==null?void 0:He.status)||"DISPATCHED",bt=yt==="DISPATCHED"||yt==="PENDING";Je({type:bt?"busy":yt==="FAILED"?"err":"ok",text:bt?`Ordem enfileirada para ${Z.hostname} (aguardando execução real do agente).`:`Retorno de ${Z.hostname}: ${fe(((pt=Ge==null?void 0:Ge.task)==null?void 0:pt.output_summary)||yt)}`}),Ge!=null&&Ge.task&&Ue({taskId:Ge.task.task_id,taskCode:Ge.task.task_code,title:Ce,status:yt,summary:fe(Ge.task.output_summary)||"Ordem autenticada na fila do Agente Windows. O retorno real aparecerá automaticamente assim que a estação concluir a tarefa (TTL 120s).",timestamp:new Date(Ge.task.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:k,paramsRef:H})}catch(Ge){Je({type:"err",text:`Falha: ${Ge.message}`}),Ue({taskId:null,taskCode:k.code,title:Ce,status:"FAILED",summary:`Erro ao despachar comando: ${Ge.message}`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:k,paramsRef:H})}finally{Fe(null)}}async function hs(k){q({open:!0,task:k,loading:!0,printers:[],selectedId:null,error:null});try{const H=U?await U(Z.unit_id,Z.id):[];q(ce=>{var Ce;return ce&&{...ce,loading:!1,printers:H,selectedId:((Ce=H[0])==null?void 0:Ce.id)??null,error:H.length?null:"Nenhuma impressora encontrada na rede desta estação. Verifique se o agente já enviou um heartbeat com a descoberta."}})}catch(H){const ce=String((H==null?void 0:H.message)||""),Ce=/Rota n[ãa]o encontrada|404/i.test(ce);q(Be=>Be&&{...Be,loading:!1,error:Ce?"Servidor desatualizado: a rota /api/printers não existe no backend em execução.":`Falha ao carregar impressoras: ${ce}`})}}async function Ie(){if(!tt)return;const k=tt.printers.find(ce=>ce.id===tt.selectedId);if(!k)return;const H=tt.task;q(null),await kt(H,{printer_ip:k.ip_address,printer_name:k.name})}async function Cn(){const k=et.task;jt({open:!1,task:null}),k&&await kt(k)}const Vr=i.length>0&&!!Y&&(p==null?void 0:p.role)!=="VIEWER",Gr=!!re&&(p==null?void 0:p.role)==="ADMIN_N2";return r.jsxs(r.Fragment,{children:[r.jsxs(Lh,{$collapsed:rt,"aria-label":"Painel inspetor do computador",children:[r.jsxs(Oh,{children:[r.jsxs(A1,{children:[r.jsxs(T1,{children:[r.jsxs(Fh,{children:["#",Z.id," · ",zh(Z.agent_version)]}),r.jsxs(Dh,{$color:ht,$bgColor:Vs,children:[r.jsx("span",{className:"dot"}),I1[Z.health_status]||Z.health_status]})]}),r.jsxs(P1,{children:[r.jsx(ss,{type:"button",onClick:oe,title:"Focar câmera nesta estação","aria-label":"Focar câmera nesta estação",children:r.jsx(Uy,{size:15})}),r.jsx(ss,{type:"button","data-desktop-only-tool":"true",onClick:()=>xn(k=>!k),title:rt?"Expandir painel":"Recolher painel","aria-label":rt?"Expandir painel":"Recolher painel",children:rt?r.jsx(Ld,{size:15}):r.jsx(gd,{size:15})}),de&&(p==null?void 0:p.role)!=="VIEWER"&&r.jsx(ss,{type:"button",$danger:!0,onClick:()=>yn(!0),title:"Remover equipamento do painel","aria-label":"Remover equipamento do painel",children:r.jsx(Gl,{size:15})}),je&&r.jsx(ss,{type:"button","data-drawer-close":"true",onClick:je,title:"Fechar painel inspetor","aria-label":"Fechar painel inspetor",children:r.jsx(Lr,{size:16})})]})]}),r.jsxs("div",{children:[r.jsx(Bh,{children:fe(Z.hostname)}),r.jsxs(Hh,{children:[r.jsxs("span",{className:"loc-text",title:`${fe(Z.unit_name)} · ${fe(Z.sector_name)}`,children:[fe(Z.unit_name)," · ",fe(Z.sector_name)]}),!rt&&(Vr||Gr)&&r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5,flexShrink:0},children:[Vr&&r.jsxs(Uh,{type:"button",$open:Wn,onClick:()=>kr(k=>!k),"aria-expanded":Wn,title:"Mover estação para outra unidade ou setor",children:[r.jsx(Yl,{size:11}),r.jsx("span",{children:Wn?"Fechar":"Mover"})]}),Gr&&r.jsxs(Uh,{type:"button","data-drawer-open-audit":"true",onClick:()=>re(Z),title:"Abrir trilha de auditoria filtrada nesta estação",children:[r.jsx(Kl,{size:11}),r.jsx("span",{children:"Auditoria"})]})]})]})]}),Wn&&Vr&&!rt&&r.jsx(M1,{"aria-label":"Selecionar nova unidade e setor da estação",value:`${Z.unit_id}:${Z.sector_id}`,onChange:ct,children:i.map(k=>(k.sectors||[]).map(H=>r.jsxs("option",{value:`${k.id}:${H.id}`,children:[fe(k.name)," — ",fe(H.name)]},`${k.id}:${H.id}`)))}),r.jsxs(z1,{$bg:vn.bg,$color:vn.color,children:[r.jsxs("span",{className:"act-left",children:[r.jsx("span",{className:"act-dot"}),r.jsx("span",{className:"act-headline",children:vn.headline})]}),r.jsxs("span",{className:"act-right",children:[vn.alertIcon&&r.jsx(bo,{size:12}),r.jsx("span",{children:vn.badge})]})]})]}),!rt&&r.jsxs(L1,{role:"tablist","aria-label":"Abas do inspetor de estação",children:[r.jsx(wl,{type:"button",role:"tab","aria-selected":Ye==="DIAG",$active:Ye==="DIAG",onClick:()=>tn("DIAG"),children:r.jsx("span",{children:"Visão geral"})}),r.jsxs(wl,{type:"button",role:"tab","data-drawer-software-tab":"true","aria-selected":Ye==="SOFTWARE",$active:Ye==="SOFTWARE",onClick:()=>tn("SOFTWARE"),children:[r.jsx("span",{children:"Programas"}),(()=>{const k=Wt.loadedMachineId===Z.id?Wt.items.length:Number(Z.software_count||0);return k>0?r.jsx("span",{className:"tab-count","data-drawer-software-badge":"true",children:k}):null})()]}),r.jsxs(wl,{type:"button",role:"tab","aria-selected":Ye==="ACTIONS",$active:Ye==="ACTIONS",onClick:()=>tn("ACTIONS"),children:[r.jsx("span",{children:"Ações"}),r.jsx("span",{className:"tab-count",children:d.length})]}),R&&r.jsxs(wl,{type:"button",role:"tab","aria-selected":Ye==="CHAT",$active:Ye==="CHAT",$highlight:bn>0,"data-drawer-chat-tab":"true",onClick:()=>tn("CHAT"),children:[r.jsx("span",{children:"Chat"}),bn>0&&r.jsx("span",{className:"tab-count","data-drawer-chat-badge":"true",children:bn})]})]}),r.jsxs(B1,{ref:Ye==="CHAT"?Dr:null,children:[(rt||Ye==="DIAG")&&r.jsxs(r.Fragment,{children:[r.jsx(H1,{children:(()=>{const k=(I==null?void 0:I.cpu_warning_pct)??80,H=(I==null?void 0:I.cpu_critical_pct)??95,ce=(I==null?void 0:I.ram_warning_pct)??85,Ce=(I==null?void 0:I.ram_critical_pct)??95,Be=(I==null?void 0:I.disk_warning_pct)??85,Ue=(I==null?void 0:I.disk_critical_pct)??95,me=(I==null?void 0:I.temp_warning_c)??75,He=(I==null?void 0:I.temp_critical_c)??85;return r.jsxs(r.Fragment,{children:[r.jsxs(Sl,{$tone:bl(zn,k,H),children:[r.jsx("span",{className:"m-lbl",children:"CPU"}),r.jsxs("span",{className:"m-val",children:[zn.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,zn)}%`,background:vl(zn,k,H)}})})]}),r.jsxs(Sl,{$tone:bl(cn,ce,Ce),children:[r.jsx("span",{className:"m-lbl",children:"RAM"}),r.jsxs("span",{className:"m-val",children:[cn.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,cn)}%`,background:vl(cn,ce,Ce,he.colors.brandPrimaryLight)}})})]}),r.jsxs(Sl,{$tone:bl(Ur,Be,Ue),children:[r.jsx("span",{className:"m-lbl",children:"Disco"}),r.jsxs("span",{className:"m-val",children:[Ur.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,Ur)}%`,background:vl(Ur,Be,Ue,he.colors.status.OFFLINE)}})})]}),r.jsxs(Sl,{$tone:Ln>0?bl(Ln,me,He):he.colors.textMuted,children:[r.jsx("span",{className:"m-lbl",children:"Temp."}),r.jsx("span",{className:"m-val",children:Ln>0?`${Ln.toFixed(0)}°C`:"N/D"}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Ln>0?Math.min(100,Ln/95*100):0}%`,background:vl(Ln,me,He,he.colors.brandPrimaryLight)}})})]})]})})()}),Kn&&r.jsxs(V1,{children:[r.jsx("strong",{children:"Equipamento desconectado."})," Último contato em"," ",Z.last_seen_at?new Date(Z.last_seen_at).toLocaleString("pt-BR"):"horário anterior","."]}),!rt&&r.jsxs(r.Fragment,{children:[r.jsx(fb,{telemetryHistory:ps}),r.jsxs(W1,{children:[r.jsxs(os,{children:[r.jsx("dt",{children:"Endereço IP"}),r.jsx("dd",{className:"mono",children:r.jsxs(Wu,{type:"button",$copied:At==="ip",onClick:()=>us("ip",Z.ip_address),title:"Copiar endereço IPv4",children:[r.jsx("span",{children:Z.ip_address||"0.0.0.0"}),r.jsx("span",{className:"copy-ico",children:At==="ip"?r.jsx(sr,{size:13}):r.jsx(ai,{size:12})})]})})]}),r.jsxs(os,{children:[r.jsx("dt",{children:"Endereço MAC"}),r.jsx("dd",{className:"mono",children:Z.mac_address?r.jsxs(Wu,{type:"button",$copied:At==="mac",onClick:()=>us("mac",Z.mac_address),title:"Copiar endereço MAC",children:[r.jsx("span",{children:Z.mac_address}),r.jsx("span",{className:"copy-ico",children:At==="mac"?r.jsx(sr,{size:13}):r.jsx(ai,{size:12})})]}):r.jsx("span",{style:{color:he.colors.textMuted},children:"Não informado"})})]}),r.jsxs(os,{children:[r.jsx("dt",{children:"Spooler de impressão"}),r.jsxs("dd",{style:{color:Z.spooler_running?he.colors.status.NORMAL:he.colors.status.CRITICAL},children:[r.jsx(Ds,{size:13}),r.jsx("span",{children:Z.spooler_running?"Ativo":"Parado"})]})]}),r.jsxs(os,{children:[r.jsx("dt",{children:"Equipamento"}),r.jsxs("dd",{children:[fe(Z.manufacturer||"N/D")," ",fe(Z.model||"")]})]}),r.jsxs(os,{children:[r.jsx("dt",{children:"Serial"}),r.jsx("dd",{className:"mono",children:Z.serial_number?r.jsxs(Wu,{type:"button",$copied:At==="serial",onClick:()=>us("serial",Z.serial_number),title:`Copiar serial (confiança ${Z.identity_confidence||"LOW"})`,children:[r.jsx("span",{children:Z.serial_number}),r.jsx("span",{style:{color:he.colors.textMuted,fontSize:"0.68rem"},children:Z.identity_confidence||"LOW"}),r.jsx("span",{className:"copy-ico",children:At==="serial"?r.jsx(sr,{size:13}):r.jsx(ai,{size:12})})]}):r.jsx("span",{style:{color:he.colors.textMuted},children:"Não informado"})})]}),r.jsxs(os,{children:[r.jsx("dt",{children:"Tipo"}),r.jsx("dd",{children:(p==null?void 0:p.role)==="ADMIN_N2"?r.jsx("select",{"data-drawer-chassis-select":"true",disabled:Me,value:ug(Z),onChange:async k=>{const H=k.target.value;if(!(!e||!dt)){xe(!0);try{await Te.updateMachineChassisType(e,dt,H),Je({type:"ok",text:`Tipo atualizado para ${Ph(H)} (mapa 3D e energia sincronizados).`})}catch(ce){Je({type:"err",text:ce.message})}finally{xe(!1)}}},style:{height:26,padding:"0 8px",borderRadius:5,border:`1px solid ${he.colors.borderStrong}`,background:he.colors.bgSurface,color:he.colors.textPrimary,fontSize:"0.75rem",fontWeight:600,cursor:"pointer"},children:j1.map(k=>r.jsx("option",{value:k.value,children:k.label},k.value))}):r.jsx("span",{children:Ph(Z)})})]}),r.jsxs(os,{children:[r.jsx("dt",{children:"Processador"}),r.jsx("dd",{children:fe(Z.cpu_model||Z.processor||"Não informado")})]}),r.jsxs(os,{children:[r.jsx("dt",{children:"Memória e disco"}),r.jsxs("dd",{className:"mono",children:[N1(Z)||8," GB ·"," ",Z.disk_total_gb||0," GB ",Z.disk_type||"N/D"]})]}),r.jsxs(os,{children:[r.jsx("dt",{children:"Sistema"}),r.jsx("dd",{children:fe(Z.os_version||"Windows")})]})]}),Se&&(()=>{var He,pt,Ge,yt;const k=Se.live_estimate||{},H=Se.installed_projection||{},ce=Se.period_summary||{},Ce=Se.hardware_profile||{},Be=(p==null?void 0:p.role)==="ADMIN_N2",Ue=Ce.power_plan==="HIGH_PERFORMANCE"?"Alto Desempenho":Ce.power_plan==="POWER_SAVER"?"Economia":Ce.power_plan==="BALANCED"?"Equilibrado":"Padrão";async function me(bt=!1){if(!(!e||!dt)){pe(!0);try{const vt=await Te.updateMachineEnergyCalibration(e,dt,bt?{custom_idle_watts:null,custom_active_watts:null}:{custom_idle_watts:S.idle!==""?Number(S.idle):null,custom_active_watts:S.active!==""?Number(S.active):null});vt!=null&&vt.detail&&A(vt.detail),Q(!1),Je({type:"ok",text:bt?"Calibração manual removida — cálculo automático por hardware restaurado.":"Potência (W) calibrada com sucesso para esta estação."})}catch(vt){Je({type:"err",text:vt.message})}finally{pe(!1)}}}return r.jsxs(Wh,{"data-machine-energy-card":"true",style:{marginTop:10},children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[r.jsx(Ls,{size:13}),r.jsx("span",{children:"Consumo de energia"})]}),r.jsx("span",{className:"ps-pill",style:{background:k.total_watts>0?"rgba(45,106,79,0.12)":"rgba(100,116,139,0.12)",color:k.total_watts>0?"#166534":"#475569",fontFamily:"monospace"},children:k.total_watts>0?`${Math.round(k.total_watts)} W agora`:"0 W (offline)"})]}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, minmax(0, 1fr))",gap:6},children:[r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Real (30d)"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem"},children:["R$ ",Number(ce.cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(ce.kwh||0).toFixed(2).replace(".",",")," kWh"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Projeção/mês"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:"#166534"},children:["R$ ",Number(H.cost_per_month_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:["R$ ",Number(H.cost_per_day_brl||0).toFixed(2).replace(".",","),"/dia"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Fora exped."}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:ce.after_hours_cost_brl>0?"#B45309":"#334155"},children:["R$ ",Number(ce.after_hours_cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(ce.after_hours_hours||0).toFixed(1).replace(".",","),"h"]})]})]}),r.jsxs("div",{className:"ps-counts",children:["CPU ",Math.round(((He=k.breakdown)==null?void 0:He.cpu_watts)||0),"W · Plataforma"," ",Math.round((((pt=k.breakdown)==null?void 0:pt.platform_watts)||0)+(((Ge=k.breakdown)==null?void 0:Ge.psu_loss_watts)||0)),"W · Monitor"," ",Math.round(((yt=k.breakdown)==null?void 0:yt.monitors_watts)||0),"W · Plano: ",r.jsx("strong",{children:Ue})]}),Array.isArray(k.warnings)&&k.warnings.length>0&&r.jsx("div",{className:"ps-event",children:k.warnings[0]}),W&&Be?r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6,background:"#fff",padding:8,borderRadius:6,border:"1px solid rgba(30,36,32,0.1)"},children:[r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6},children:[r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Ocioso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 45",value:S.idle,onChange:bt=>D(vt=>({...vt,idle:bt.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]}),r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Em uso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 85",value:S.active,onChange:bt=>D(vt=>({...vt,active:bt.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]})]}),r.jsxs("div",{style:{display:"flex",gap:6,justifyContent:"flex-end"},children:[r.jsx("button",{type:"button",className:"ps-link",disabled:ke,onClick:()=>me(!0),children:"Restaurar auto"}),r.jsx("button",{type:"button",className:"ps-link",disabled:ke,onClick:()=>Q(!1),children:"Cancelar"}),r.jsx("button",{type:"button",className:"ps-link",disabled:ke,style:{background:"#2D6A4F",color:"#fff",borderColor:"#2D6A4F"},onClick:()=>me(!1),children:ke?"Salvando...":"Salvar"})]})]}):r.jsxs("div",{className:"ps-foot",children:[r.jsxs("span",{children:[Se.city_name||"Ipojuca - PE"," · R$ ",Number(Se.effective_tariff_brl||1.125).toFixed(3).replace(".",","),"/kWh"]}),Be&&r.jsx("button",{type:"button",className:"ps-link",onClick:()=>Q(!0),children:"Calibrar (W)"})]})]})})()]})]}),!rt&&Ye==="ACTIONS"&&(()=>{var vt,dn,Ks,So,Rr,Ir;const k=Mh.map(ut=>({...ut,items:d.filter(Nt=>Yi(Nt).group===ut.id)})).filter(ut=>ut.items.length>0&&(Lt==="ALL"||Lt===ut.id)),H=((vt=ge==null?void 0:ge.sync)==null?void 0:vt.status)||"NONE",ce=H==="APPLIED"?{label:"Aplicado",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:H==="PENDING"?{label:"Aguardando agente",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:H==="ERROR"?{label:"Erro ao aplicar",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:{label:"Sem bloqueios",bg:"rgba(107,114,128,0.12)",color:"#4B5563"},Ce=((dn=ge==null?void 0:ge.blocked_domains)==null?void 0:dn.length)||0,Be=((Ks=ge==null?void 0:ge.blocked_apps)==null?void 0:Ks.length)||0,Ue=((So=ge==null?void 0:ge.allowed_domains)==null?void 0:So.length)||0,me=(p==null?void 0:p.role)==="ADMIN_N2"&&!!L,He=(p==null?void 0:p.role)==="ADMIN_N2"||(p==null?void 0:p.role)==="TECH_N1",pt=(F==null?void 0:F.active_session)||null,Ge=!!(F!=null&&F.can_connect),yt=!!(F!=null&&F.config_enabled),bt=pt?{label:"Sessão ativa",bg:"rgba(37,99,235,0.12)",color:"#1D4ED8"}:yt?F!=null&&F.last_error?{label:"Atenção",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:Ge?{label:"Pronto · 1 clique",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:{label:"Configurando",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:{label:"Desativado",bg:"rgba(107,114,128,0.12)",color:"#4B5563"};return r.jsxs(r.Fragment,{children:[!F&&ze&&r.jsxs(Vh,{$active:!1,"data-machine-remote-card":"error",children:[r.jsxs("div",{className:"ra-top",children:[r.jsxs("span",{className:"ra-title",children:[r.jsx(Ki,{size:13}),r.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),r.jsx("span",{className:"ra-pill",style:{background:"rgba(200,30,30,0.12)",color:"#B91C1C"},children:"Indisponível"})]}),r.jsx("div",{className:"ra-error",children:ze}),r.jsx("div",{className:"ra-actions",children:r.jsx("button",{type:"button",className:"ra-sec-btn",onClick:()=>it(),children:"Tentar novamente"})})]}),F&&r.jsxs(Vh,{$active:!!pt,"data-machine-remote-card":"true",children:[r.jsxs("div",{className:"ra-top",children:[r.jsxs("span",{className:"ra-title",children:[r.jsx(Ki,{size:13}),r.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),r.jsx("span",{className:"ra-pill","data-machine-remote-state":pt?"ACTIVE":yt?Ge?"READY":F.last_error?"ERROR":"PENDING":"DISABLED",style:{background:bt.bg,color:bt.color},children:bt.label})]}),r.jsx("div",{className:"ra-meta",children:Ge?r.jsxs(r.Fragment,{children:[r.jsxs("span",{children:["ID:"," ",r.jsx("span",{className:"ra-id",children:jl(F.rustdesk_id)}),F.rustdesk_version?` · v${F.rustdesk_version}`:""]}),r.jsx("span",{children:"Cofre AES-256-GCM"})]}):yt?r.jsx("span",{children:"Aguardando agente v2.9.0+ concluir provisionamento desassistido na estação."}):r.jsx("span",{children:"Servidor RustDesk Self-Hosted ainda não está ativado nas Configurações."})}),F.last_error&&r.jsx("div",{className:"ra-error",children:fe(F.last_error)}),pt&&r.jsxs("div",{style:{fontSize:"0.7rem",color:"#1D4ED8",fontWeight:600},children:["Em suporte por"," ",r.jsx("strong",{children:fe(pt.user_name||"TI")}),pt.reason?` · ${fe(pt.reason)}`:""]}),r.jsx("div",{className:"ra-actions",children:He?r.jsxs(r.Fragment,{children:[Ge?r.jsxs("button",{type:"button",className:"ra-connect-btn","data-drawer-remote-connect":"true",onClick:()=>le({open:!0,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),children:[r.jsx(Ki,{size:13}),r.jsx("span",{children:"Acesso Remoto"})]}):X&&r.jsx("button",{type:"button",className:"ps-link",style:{border:"1px solid rgba(30,36,32,0.14)",background:"#fff",color:he.colors.brandPrimary,borderRadius:6,padding:"4px 9px",fontSize:"0.7rem",fontWeight:700,cursor:"pointer"},onClick:()=>X(),children:"Configurar Acesso Remoto"}),pt&&r.jsxs("button",{type:"button",className:"ra-end-btn","data-drawer-remote-end":"true",disabled:G.ending,onClick:()=>En(pt.session_uuid),children:[r.jsx(Ls,{size:12}),r.jsx("span",{children:G.ending?"Encerrando...":"Encerrar sessão"})]})]}):r.jsx("span",{style:{fontSize:"0.69rem",color:he.colors.textMuted},children:"Somente Suporte N1 / Admin N2 pode iniciar sessões remotas."})})]}),ge&&r.jsxs(Wh,{"data-machine-policy-card":"true",children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[Ce+Be>0?r.jsx(Xy,{size:13}):r.jsx(Kl,{size:13}),r.jsx("span",{children:"Bloqueios nesta estação"})]}),r.jsx("span",{className:"ps-pill","data-machine-policy-sync":H,style:{background:ce.bg,color:ce.color},children:ce.label})]}),r.jsx("div",{className:"ps-counts",children:Ce+Be>0?r.jsxs(r.Fragment,{children:[r.jsx("strong",{children:Ce})," ",Ce===1?"site bloqueado":"sites bloqueados"," ·"," ",r.jsx("strong",{children:Be})," ",Be===1?"programa bloqueado":"programas bloqueados",Ue>0?` · ${Ue} exceção(ões)`:""]}):"Nenhuma restrição ativa para esta estação."}),H==="ERROR"&&((Rr=ge.sync)==null?void 0:Rr.last_error)&&r.jsx("div",{className:"ps-error",children:fe(ge.sync.last_error)}),((Ir=ge.sync)==null?void 0:Ir.last_blocked_event)&&r.jsxs("div",{className:"ps-event",children:["Último bloqueio: ",fe(ge.sync.last_blocked_event)]}),r.jsxs("div",{className:"ps-foot",children:[r.jsx("span",{children:(ge.matched_policies||[]).length>0?`Regras: ${ge.matched_policies.map(ut=>fe(ut.name)).slice(0,2).join(", ")}${ge.matched_policies.length>2?"…":""}`:"Herança: Global → Unidade → Setor → Estação"}),me&&r.jsx("button",{type:"button",className:"ps-link","data-drawer-manage-policies":"true",onClick:()=>L(Z),children:"Gerenciar bloqueios"})]})]}),r.jsxs(Q1,{children:[r.jsx("span",{children:"Catálogo homologado"}),r.jsx("span",{className:"lead-meta",children:"HMAC-SHA256"})]}),r.jsxs(X1,{role:"group","aria-label":"Filtrar ações por categoria",children:[r.jsxs(Gh,{type:"button",$active:Lt==="ALL",onClick:()=>ln("ALL"),children:["Todas (",d.length,")"]}),Mh.map(ut=>r.jsx(Gh,{type:"button",$active:Lt===ut.id,onClick:()=>ln(ut.id),children:ut.id==="SYSTEM"?"Sistema":ut.label},ut.id))]}),k.map(ut=>r.jsxs(J1,{children:[r.jsxs(Z1,{children:[r.jsx("span",{children:ut.label}),r.jsx("span",{className:"grp-count",children:ut.items.length})]}),r.jsx(eb,{children:ut.items.map(Nt=>{const jo=Nt.permittedForCurrentUser,Ys=y===Nt.code,Kr=Yi(Nt),xs=Kr.Icon,ys=Nt.riskLevel==="MEDIUM"||Nt.riskLevel==="HIGH";return r.jsxs(tb,{type:"button",$risk:Nt.riskLevel,disabled:!jo||Ys,onClick:()=>Gs(Nt),title:fe(Nt.description),children:[r.jsx("span",{className:"act-ico",children:r.jsx(xs,{size:15})}),r.jsxs("span",{className:"act-copy",children:[r.jsx("span",{className:"act-title",children:Kr.label}),r.jsx("span",{className:"act-sub",children:Kr.subtitle})]}),r.jsx("span",{className:"act-trail",children:jo?Ys?r.jsxs("span",{className:"act-busy",children:[r.jsx("i",{}),"Enviando"]}):r.jsxs(r.Fragment,{children:[ys&&r.jsx("span",{className:"act-risk-pill",children:Y0[Nt.riskLevel]||Nt.riskLevel}),r.jsx("span",{className:"act-chev",children:r.jsx(gd,{size:14})})]}):r.jsx("span",{className:"act-locked",children:"Restrito"})})]},Nt.code)})})]},ut.id))]})})(),!rt&&Ye==="CHAT"&&R&&r.jsx(rb,{children:l.length===0?r.jsxs(Qi,{children:[r.jsx("strong",{children:"Nenhuma mensagem nesta estação"}),"Envie uma mensagem abaixo para abrir o chat diretamente na tela do usuário logado."]}):l.slice(-40).map(k=>{const H=k.direction==="SERVER_TO_CLIENT",ce=k.created_at?new Date(k.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"";return r.jsx(sb,{$fromTi:H,children:r.jsxs(ob,{$fromTi:H,children:[r.jsxs("div",{className:"cb-head",children:[r.jsx("span",{className:"cb-sender",children:fe(k.sender)}),ce&&r.jsx("span",{className:"cb-time",children:ce})]}),r.jsx("div",{children:fe(k.message)}),H&&r.jsx("div",{style:{marginTop:4,display:"inline-flex",alignItems:"center",gap:4,fontSize:"0.64rem",opacity:.82},children:Number(k.delivered_to_agent)?r.jsxs(r.Fragment,{children:[r.jsx(e1,{size:11}),r.jsx("span",{children:"Entregue no PC"})]}):r.jsxs(r.Fragment,{children:[r.jsx(Bs,{size:10}),r.jsx("span",{children:"Na fila do agente"})]})})]})},k.id)})}),!rt&&Ye==="SOFTWARE"&&(()=>{const k=Wt.loadedMachineId===Z.id?Wt.items:[],H=k.filter(me=>me.install_scope!=="USER").length,ce=k.filter(me=>me.install_scope==="USER").length,Ce=Qt.trim().toLowerCase(),Be=k.filter(me=>Ft==="MACHINE"&&me.install_scope==="USER"||Ft==="USER"&&me.install_scope!=="USER"?!1:Ce?`${me.software_name||""} ${me.publisher||""} ${me.version||""}`.toLowerCase().includes(Ce):!0).slice().sort((me,He)=>fe(me.software_name||"").localeCompare(fe(He.software_name||""),"pt-BR",{numeric:!0,sensitivity:"base"})),Ue=(()=>{const me=Wt.updatedAt||Z.software_updated_at;if(!me)return null;const He=new Date(me);return Number.isNaN(He.getTime())?null:He.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})})();return r.jsxs("div",{"data-drawer-software-panel":"true",children:[r.jsxs(O1,{children:[r.jsxs("div",{className:"sw-search",children:[r.jsx(Od,{size:13}),r.jsx("input",{type:"text","data-drawer-software-search":"true","aria-label":"Filtrar programas instalados na estação",placeholder:"Buscar programa, fabricante ou versão...",value:Qt,onChange:me=>Ot(me.target.value)}),Qt&&r.jsx("button",{type:"button",className:"sw-clear","aria-label":"Limpar busca de programas",onClick:()=>Ot(""),children:r.jsx(Lr,{size:12})})]}),r.jsxs("div",{className:"sw-chips-row",children:[r.jsxs("div",{className:"sw-chips",children:[r.jsxs(Hu,{type:"button","data-software-scope":"ALL",$active:Ft==="ALL",onClick:()=>ar("ALL"),children:["Todos (",k.length,")"]}),r.jsxs(Hu,{type:"button","data-software-scope":"MACHINE",$active:Ft==="MACHINE",onClick:()=>ar("MACHINE"),children:["Sistema (",H,")"]}),r.jsxs(Hu,{type:"button","data-software-scope":"USER",$active:Ft==="USER",onClick:()=>ar("USER"),children:["Usuário (",ce,")"]})]}),Ue&&r.jsx("span",{className:"sw-meta",children:Ue})]})]}),Wt.loading?r.jsx(Qi,{children:"Carregando lista de programas instalados..."}):Wt.error?r.jsx(Qi,{children:Wt.error}):k.length===0?r.jsx(Qi,{children:r.jsx("div",{children:"Esta estação ainda não enviou a lista de softwares instalados (ou está aguardando a atualização automática para o agente v2.15.0)."})}):Be.length===0?r.jsx(Qi,{children:"Nenhum programa encontrado para o filtro informado."}):r.jsx(F1,{children:Be.map((me,He)=>{const pt=Number(me.size_kb)>0?`${(Number(me.size_kb)/1024).toFixed(Number(me.size_kb)>=10240?0:1)} MB`:null,Ge=me.install_date&&/^\d{4}-\d{2}-\d{2}$/.test(me.install_date)?`${me.install_date.slice(8,10)}/${me.install_date.slice(5,7)}/${me.install_date.slice(0,4)}`:me.install_date||null,yt=me.install_scope==="USER";return r.jsxs(D1,{"data-drawer-software-item":"true",children:[r.jsxs("div",{className:"sw-top",children:[r.jsx("span",{className:"sw-name",children:fe(me.software_name)}),me.version&&r.jsxs("span",{className:"sw-ver",title:`Versão ${me.version}`,children:["v",fe(me.version)]})]}),r.jsxs("div",{className:"sw-sub",children:[r.jsx("span",{className:"sw-pub",title:fe(me.publisher||""),children:fe(me.publisher||"Fabricante não informado")}),r.jsxs("span",{className:"sw-tags",children:[pt&&r.jsx("span",{children:pt}),Ge&&r.jsx("span",{children:Ge}),r.jsx("span",{className:`sw-scope-pill ${yt?"user":"machine"}`,children:yt?"Usuário":"Sistema"})]})]})]},me.id||`${me.software_name}-${me.version}-${He}`)})})]})})()]}),!rt&&(Ye==="DIAG"||Ye==="SOFTWARE")&&r.jsx(Uu,{children:r.jsxs(G1,{type:"button",onClick:wn,disabled:Pe,children:[r.jsx(ql,{size:14}),r.jsx("span",{children:Pe?"Sincronizando com o agente...":Ye==="SOFTWARE"?"Sincronizar lista de programas":"Atualizar telemetria agora"})]})}),!rt&&Ye==="ACTIONS"&&(()=>{const k=Hr[0]||null,H=_n||(k?{taskId:k.task_id,taskCode:k.task_code,title:Yi({code:k.task_code,title:k.task_code}).label,status:k.status||"COMPLETED",summary:fe(k.output_summary||"Execução registrada no histórico."),timestamp:new Date(k.completed_at||k.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),taskRef:d.find(Be=>Be.code===k.task_code)||null}:null),ce=H?Kh(H.status):null,Ce=H&&(H.status==="RUNNING"||H.status==="DISPATCHED"||H.status==="PENDING");return r.jsx(Uu,{children:r.jsxs(nb,{$tone:ce?ce.color:he.colors.textMuted,$pulsing:!!Ce,children:[r.jsxs("div",{className:"le-left",children:[r.jsx("span",{className:"le-dot"}),r.jsxs("div",{className:"le-text",children:[r.jsx("span",{className:"le-title",children:H?`Última ação: ${H.title}`:"Pronto para executar ações"}),r.jsx("span",{className:"le-meta",children:H?`${ce.label} · ${H.timestamp}`:"Clique em uma ação acima para enviar ao agente"})]})]}),H&&r.jsx("button",{type:"button",className:"le-btn",onClick:()=>an(H),children:"Ver retorno"})]})})})(),!rt&&Ye==="CHAT"&&R&&r.jsx(Uu,{children:(p==null?void 0:p.role)!=="VIEWER"?r.jsxs(ib,{onSubmit:wo,children:[r.jsx("input",{type:"text","aria-label":"Mensagem para o operador do computador",placeholder:"Escrever mensagem para a estação...",value:Ke,onChange:k=>Xe(k.target.value)}),r.jsxs("button",{type:"submit",disabled:St||!Ke.trim(),children:[r.jsx(Vy,{size:13}),r.jsx("span",{children:"Enviar"})]})]}):r.jsx("div",{style:{fontSize:"0.74rem",color:he.colors.textSecondary},children:"Modo somente leitura: apenas Suporte N1 ou Admin N2 pode enviar mensagens."})})]}),(tt==null?void 0:tt.open)&&r.jsx(Xi,{onClick:()=>q(null),children:r.jsxs(Ji,{onClick:k=>k.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Instalar impressora homologada",children:[r.jsxs(Zi,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(ea,{$tone:"brand",children:r.jsx(Ds,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Instalar impressora homologada"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:fe(Z.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:Z.ip_address})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(ss,{type:"button",onClick:()=>q(null),"aria-label":"Fechar",children:r.jsx(Lr,{size:15})})})]}),tt.loading&&r.jsxs(qh,{$tone:"warning",children:[r.jsx("span",{className:"on-ico",children:r.jsx(Bs,{size:15})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:"Buscando impressoras na sub-rede"}),r.jsx("span",{className:"on-msg",children:"Consultando o catálogo homologado e a descoberta de rede da estação..."})]})]}),tt.error&&r.jsx(Zo,{$tone:"danger",children:tt.error}),!tt.loading&&tt.printers.length>0&&r.jsx(ub,{children:tt.printers.map(k=>{const H=k.id===tt.selectedId;return r.jsxs(db,{$selected:H,$source:k.source,children:[r.jsx("input",{type:"radio",name:"approved_printer",checked:H,onChange:()=>q(ce=>ce&&{...ce,selectedId:k.id})}),r.jsxs("span",{className:"pr-left",children:[r.jsx("span",{className:"pr-ico",children:r.jsx(Ds,{size:15})}),r.jsxs("span",{className:"pr-info",children:[r.jsxs("span",{className:"pr-name",children:[r.jsx("span",{children:k.name}),r.jsx("span",{className:"pr-tag",children:k.source==="NETWORK"?"Rede":k.source==="INSTALLED"?"Instalada":"Homologada"})]}),r.jsxs("span",{className:"pr-ip",children:[k.ip_address,k.model?` · ${k.model}`:""]})]})]}),r.jsx("span",{className:"pr-check",children:H&&r.jsx(sr,{size:11,strokeWidth:2.4})})]},k.id)})}),r.jsxs(ei,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:he.colors.textMuted},children:"Risco Alto · Admin N2"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(kn,{type:"button",onClick:()=>q(null),children:"Cancelar"}),r.jsx(kn,{type:"button",$variant:"primary",disabled:!tt.selectedId,onClick:Ie,children:"Instalar impressora"})]})]})]})}),et.open&&r.jsx(Xi,{onClick:()=>jt({open:!1,task:null}),children:r.jsxs(Ji,{onClick:k=>k.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar reinicialização da estação",children:[r.jsxs(Zi,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(ea,{$tone:"danger",children:r.jsx(Ls,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Reiniciar estação de trabalho"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Ação de alto impacto"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Requer confirmação"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(ss,{type:"button",onClick:()=>jt({open:!1,task:null}),"aria-label":"Fechar",children:r.jsx(Lr,{size:15})})})]}),r.jsxs(Gu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:fe(Z.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:Z.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Aviso na tela"}),r.jsx("span",{className:"ts-v",children:"30 segundos"})]})]}),r.jsx(Zo,{$tone:"warning",children:"O Windows exibirá um aviso de 30 segundos para que o operador salve os documentos abertos antes da reinicialização. A ordem será registrada na auditoria."}),r.jsxs(ei,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:he.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(kn,{type:"button",onClick:()=>jt({open:!1,task:null}),children:"Cancelar"}),r.jsxs(kn,{type:"button",$variant:"danger",onClick:Cn,children:[r.jsx(Ls,{size:13}),r.jsx("span",{children:"Confirmar reinício"})]})]})]})]})}),Ze&&(()=>{const H=Yi({code:Ze.taskCode,title:Ze.title}).Icon,ce=Kh(Ze.status),Ce=pb(Ze.summary),Be=Ze.status==="RUNNING"||Ze.status==="DISPATCHED"||Ze.status==="PENDING",Ue=Ze.status==="FAILED"||Ze.status==="EXPIRED",me=Ue?"error":Be?"active":"done",He=Ue?"error":Be?"pending":"done";return r.jsx(Xi,{onClick:Mn,children:r.jsxs(Ji,{onClick:pt=>pt.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":`Execução da ação ${Ze.title}`,children:[r.jsxs(Zi,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(ea,{$tone:ce.tone==="danger"?"danger":ce.tone==="warning"?"warning":"brand",children:r.jsx(H,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:Ze.title}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:fe(Z.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:Z.ip_address}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:Ze.timestamp})]})]})]}),r.jsxs("div",{className:"mh-right",children:[r.jsxs(Dh,{$color:ce.color,$bgColor:ce.bg,children:[r.jsx("span",{className:"dot"}),ce.label]}),r.jsx(ss,{type:"button",onClick:Mn,"aria-label":"Fechar",children:r.jsx(Lr,{size:15})})]})]}),r.jsxs(ab,{"aria-label":"Etapas da execução remota",children:[r.jsxs(Vu,{$state:"done",children:[r.jsx("span",{className:"st-mark",children:r.jsx(sr,{size:10,strokeWidth:2.5})}),r.jsx("span",{className:"st-lbl",children:"Assinada (HMAC)"})]}),r.jsxs(Vu,{$state:me,children:[r.jsx("span",{className:"st-mark",children:me==="done"?r.jsx(sr,{size:10,strokeWidth:2.5}):me==="error"?"!":"2"}),r.jsx("span",{className:"st-lbl",children:me==="active"?"Na fila do agente":"Enviada ao agente"})]}),r.jsxs(Vu,{$state:He,children:[r.jsx("span",{className:"st-mark",children:He==="done"?r.jsx(sr,{size:10,strokeWidth:2.5}):He==="error"?"!":"3"}),r.jsx("span",{className:"st-lbl",children:He==="error"?"Falha / TTL":"Retorno recebido"})]})]}),Ce.structured?r.jsx(lb,{children:Ce.items.map((pt,Ge)=>r.jsxs(cb,{children:[r.jsx("dt",{children:pt.label}),r.jsx("dd",{children:pt.value})]},Ge))}):r.jsxs(qh,{$tone:ce.tone==="danger"?"danger":ce.tone==="warning"?"warning":"brand",children:[r.jsx("span",{className:"on-ico",children:Ue?r.jsx(bo,{size:16}):Be?r.jsx(Bs,{size:16}):r.jsx(sr,{size:16})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:ce.lead}),r.jsx("span",{className:"on-msg",children:Ce.message})]})]}),r.jsxs(ei,{children:[r.jsx("div",{className:"mf-left",children:r.jsxs(kn,{type:"button",$variant:"ghost",$copied:At==="report",onClick:()=>us("report",Ce.message),title:"Copiar saída completa da tarefa",children:[At==="report"?r.jsx(sr,{size:13}):r.jsx(ai,{size:13}),r.jsx("span",{children:At==="report"?"Copiado":"Copiar resultado"})]})}),r.jsxs("div",{className:"mf-right",children:[Ze.taskRef&&!Be&&r.jsxs(kn,{type:"button",onClick:()=>kt(Ze.taskRef,Ze.paramsRef||{}),children:[r.jsx(ql,{size:13}),r.jsx("span",{children:"Executar novamente"})]}),r.jsx(kn,{type:"button",$variant:"primary",onClick:Mn,children:"Fechar"})]})]})]})})})(),lr&&r.jsx(Xi,{onClick:()=>yn(!1),children:r.jsxs(Ji,{onClick:k=>k.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar remoção de equipamento",children:[r.jsxs(Zi,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(ea,{$tone:"warning",children:r.jsx(Gl,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Remover estação do painel"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Remoção reversível"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Movida para Inventário → Revogados"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(ss,{type:"button",onClick:()=>yn(!1),"aria-label":"Fechar",children:r.jsx(Lr,{size:15})})})]}),r.jsxs(Gu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:fe(Z.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:Z.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Setor"}),r.jsx("span",{className:"ts-v",children:fe(Z.sector_name||"N/D")})]})]}),r.jsxs(Zo,{$tone:"warning",children:["Esta estação sairá do Mapa 3D e do Painel Rede, mas permanecerá salva em"," ",r.jsx("strong",{children:"Inventário → Computadores → Revogados"}),". Um Admin N2 poderá reativá-la a qualquer momento ou excluí-la definitivamente."]}),r.jsxs(ei,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:he.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(kn,{type:"button",onClick:()=>yn(!1),children:"Cancelar"}),r.jsx(kn,{type:"button",$variant:"danger","data-drawer-confirm-remove":"true",onClick:async()=>{yn(!1),de&&await de(Z.id)},children:"Mover para Revogados"})]})]})]})}),G.open&&r.jsx(Xi,{onClick:()=>!G.busy&&!G.ending&&le(k=>({...k,open:!1})),children:r.jsxs(Ji,{onClick:k=>k.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Acesso remoto desassistido","data-remote-session-modal":"true",children:[r.jsxs(Zi,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(ea,{$tone:"brand",children:r.jsx(Ki,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:G.step==="ACTIVE"?"Sessão remota iniciada (Auditada)":"Iniciar acesso remoto (1 clique)"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:fe(Z.hostname)}),r.jsx("span",{children:"·"}),r.jsxs("span",{className:"m-mono",children:["ID ",jl(((Ve=G.connection)==null?void 0:Ve.rustdesk_id)||(F==null?void 0:F.rustdesk_id))]})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(ss,{type:"button",onClick:()=>le(k=>({...k,open:!1})),"aria-label":"Fechar",children:r.jsx(Lr,{size:15})})})]}),G.error&&r.jsx(Zo,{$tone:"danger",children:G.error}),G.step==="CONFIRM"?(()=>{const k=Yh(F),H=G.reason.trim().length,ce=Math.max(0,5-H),Ce=!k||H>=5,Be=!!(G.error&&k&&H<5);return r.jsxs("form",{noValidate:!0,onSubmit:Us,style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsxs(Gu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:fe(Z.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"RustDesk ID"}),r.jsx("span",{className:"ts-v",children:jl(F==null?void 0:F.rustdesk_id)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Servidor"}),r.jsx("span",{className:"ts-v",children:(F==null?void 0:F.server_host)||"Self-Hosted"})]})]}),r.jsxs(q1,{$ok:Ce,$invalid:Be,children:[r.jsxs("div",{className:"rf-head",children:[r.jsx("label",{htmlFor:"remote-session-reason",children:k?"Motivo ou nº do chamado * (obrigatório)":"Motivo ou nº do chamado (opcional — registrado na auditoria)"}),k&&r.jsx("span",{className:"rf-status","data-remote-reason-status":"true",children:Ce?"✓ Pronto para conectar":`Faltam ${ce} caractere${ce===1?"":"s"}`})]}),r.jsx("input",{ref:Gn,id:"remote-session-reason",type:"text",maxLength:255,"aria-required":k,"aria-invalid":Be,placeholder:"Ex.: Chamado #4412 — Configuração de impressora na recepção",value:G.reason,onChange:Ue=>le(me=>({...me,reason:Ue.target.value,error:""}))}),r.jsxs("div",{className:"rf-chips",role:"group","aria-label":"Atalhos rápidos de motivo",children:[r.jsx("span",{className:"rf-chips-label",children:"Atalhos:"}),hb.map(Ue=>r.jsx("button",{type:"button",className:"rf-chip","data-remote-reason-chip":Ue,"data-active":G.reason.trim()===Ue?"true":"false",onClick:()=>{var me;le(He=>({...He,reason:Ue,error:""}));try{(me=Gn.current)==null||me.focus()}catch{}},children:Ue},Ue))]})]}),r.jsx(Zo,{$tone:"brand",children:"Conexão direta sem pedir código ao usuário. Por transparência LGPD, um aviso discreto será exibido na bandeja da estação informando o suporte da TI."}),r.jsxs(ei,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:he.colors.textMuted},children:"Cofre AES-256-GCM · Rotação automática pós-sessão"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(kn,{type:"button",disabled:G.busy,onClick:()=>le(Ue=>({...Ue,open:!1})),children:"Cancelar"}),r.jsx(kn,{type:"submit",$variant:"primary",disabled:G.busy,"data-remote-confirm-connect":"true",children:G.busy?"Abrindo sessão...":"Conectar agora"})]})]})]})})():r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsx(Zo,{$tone:"ok",children:"Sessão auditada registrada e aviso LGPD enviado à estação. Clique abaixo para abrir o RustDesk diretamente (ou copie a senha individual se abrir manualmente)."}),r.jsxs(Y1,{children:[r.jsxs("a",{className:"ra-launch-primary",href:((ms=G.connection)==null?void 0:ms.launch_uri)||"#","data-remote-launch-uri":((un=G.connection)==null?void 0:un.launch_uri)||"",children:[r.jsx(Ki,{size:14}),r.jsx("span",{children:"Abrir 1 clique (pulso-remote://)"})]}),r.jsx("a",{className:"ra-launch-secondary",href:((gs=G.connection)==null?void 0:gs.fallback_uri)||"#",children:r.jsx("span",{children:"Abrir rustdesk://"})})]}),r.jsxs(K1,{children:[r.jsxs("div",{className:"rc-row",children:[r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"ID da estação"}),r.jsx("div",{className:"rc-v",children:jl((rn=G.connection)==null?void 0:rn.rustdesk_id)})]}),r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"Servidor institucional"}),r.jsx("div",{className:"rc-v",children:((dr=G.connection)==null?void 0:dr.server_host)||"—"})]})]}),r.jsxs("div",{className:"rc-row",style:{paddingTop:8,borderTop:"1px solid rgba(30,36,32,0.08)"},children:[r.jsxs("div",{children:[r.jsxs("div",{className:"rc-k",children:[r.jsx(Qy,{size:11,style:{verticalAlign:"-1px",marginRight:4}}),"Senha individual da estação (uso único — rotaciona ao encerrar)"]}),r.jsx("div",{className:"rc-v","data-remote-session-password":"true",children:G.showPassword?((lt=G.connection)==null?void 0:lt.session_password)||"—":"••••••••••••••••••••"})]}),r.jsxs("div",{className:"rc-btns",children:[r.jsxs(kn,{type:"button",onClick:()=>le(k=>({...k,showPassword:!k.showPassword})),children:[G.showPassword?r.jsx(ig,{size:13}):r.jsx(og,{size:13}),r.jsx("span",{children:G.showPassword?"Ocultar":"Mostrar"})]}),r.jsxs(kn,{type:"button",$copied:G.copiedPass,onClick:()=>{var k,H;(k=G.connection)!=null&&k.session_password&&((H=navigator.clipboard)==null||H.writeText(G.connection.session_password).catch(()=>{}),le(ce=>({...ce,copiedPass:!0})),setTimeout(()=>le(ce=>({...ce,copiedPass:!1})),1800))},children:[G.copiedPass?r.jsx(sr,{size:13}):r.jsx(ai,{size:13}),r.jsx("span",{children:G.copiedPass?"Copiada":"Copiar senha"})]})]})]})]}),r.jsxs(ei,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:he.colors.textMuted},children:"Encerre ao finalizar para rotacionar a senha."})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(kn,{type:"button",disabled:G.ending,onClick:()=>le(k=>({...k,open:!1})),children:"Manter aberta"}),r.jsxs(kn,{type:"button",$variant:"danger",disabled:G.ending,"data-remote-end-session":"true",onClick:()=>{var k;return En((k=G.session)==null?void 0:k.session_uuid)},children:[r.jsx(Ls,{size:13}),r.jsx("span",{children:G.ending?"Encerrando...":"Encerrar e rotacionar"})]})]})]})]})]})})]})}const Qh={PRINTER:{label:"Impressora",short:"Impressora",color:"#2D6A4F"},SWITCH:{label:"Switch",short:"Switch",color:"#1D4ED8"},ROUTER:{label:"Roteador",short:"Roteador",color:"#0F766E"},ACCESS_POINT:{label:"Access Point",short:"Wi-Fi AP",color:"#6D28D9"},UPS:{label:"Nobreak (UPS)",short:"Nobreak",color:"#B45309"},OTHER:{label:"Ativo de Rede",short:"Outro",color:"#475569"}},Xh={ONLINE:{label:"Online",bg:"rgba(31, 122, 84, 0.12)",fg:"#166534",dot:"#1F7A54"},WARNING:{label:"Atenção",bg:"rgba(217, 119, 6, 0.14)",fg:"#92400E",dot:"#D97706"},CRITICAL:{label:"Crítico",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},OFFLINE:{label:"Offline",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},UNKNOWN:{label:"Aguardando",bg:"rgba(100, 116, 139, 0.12)",fg:"#475569",dot:"#64748B"}},Jh={black:"#1F2937",cyan:"#0284C7",magenta:"#BE185D",yellow:"#CA8A04",drum:"#64748B"};function gb(e,s=15){switch(e){case"PRINTER":return r.jsx(Ds,{size:s});case"SWITCH":return r.jsx(Fd,{size:s});case"ROUTER":case"ACCESS_POINT":return r.jsx(ag,{size:s});case"UPS":return r.jsx(Ls,{size:s});default:return r.jsx(ui,{size:s})}}function xb(e){if(e==null||Number.isNaN(Number(e)))return"—";const s=Math.max(0,Math.floor(Number(e))),i=Math.floor(s/86400),l=Math.floor(s%86400/3600),d=Math.floor(s%3600/60);return i>0?`${i}d ${l}h`:l>0?`${l}h ${d}m`:`${d}m`}const yb=_.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(15, 23, 42, 0.28);
  display: flex;
  justify-content: flex-end;
  pointer-events: auto;
`,bb=_.aside`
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
`,vb=_.div`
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
`,wb=_.button`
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
`,Sb=_.div`
  flex: 1;
  overflow-y: auto;
  padding: 16px 20px 26px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Zh=_.span`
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
`,jb=_.button`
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
`,kb=_.div`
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
`,is=_.section`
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
`,em=_.div`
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
`,Nb=_.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(76px, 1fr));
  gap: 6px;
`,_b=_.div`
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
`,Eb=_.div`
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
`,Cb=_.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,as=_.button`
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
`,kl=_.div`
  flex-shrink: 0;
  padding: 9px 11px;
  border-radius: 6px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:e})=>e==="ok"?"rgba(31, 122, 84, 0.1)":e==="danger"?"rgba(200, 30, 30, 0.09)":"rgba(217, 119, 6, 0.11)"};
  color: ${({$tone:e})=>e==="ok"?"#166534":e==="danger"?"#991B1B":"#92400E"};
  border: 1px solid
    ${({$tone:e})=>e==="ok"?"rgba(31, 122, 84, 0.25)":e==="danger"?"rgba(200, 30, 30, 0.25)":"rgba(217, 119, 6, 0.28)"};
`,$b=_.div`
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
`,tm=_.div`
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
`,Rb=_.div`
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
`,Ib=_.div`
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
`,Ab=_.table`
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
`,Tb=_.div`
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
`;function Pb({token:e,deviceId:s,currentUser:i,syncNonce:l=0,onClose:d,onEditDevice:p,onDeletedDevice:h,onUpdatedDevice:g,onOpenUnitInMap:x,onOpenProbeMachine:B}){var pe,Me,xe,G,le,Pe;const[C,I]=w.useState(null),[L,X]=w.useState(30),[re,se]=w.useState(!0),[U,V]=w.useState(!1),[E,R]=w.useState(!1),[ue,Y]=w.useState(null),de=(i==null?void 0:i.role)==="TECH_N1"||(i==null?void 0:i.role)==="ADMIN_N2",oe=(i==null?void 0:i.role)==="ADMIN_N2",je=w.useCallback(async()=>{if(!(!e||!s))try{const O=await Te.getNetworkDeviceDetail(e,s,L);I(O)}catch(O){Y({tone:"danger",text:O.message||"Falha ao carregar ativo de rede."})}finally{se(!1)}},[e,s,L]);if(w.useEffect(()=>{se(!0),Y(null),je()},[je,l]),!s)return null;const y=(C==null?void 0:C.device)||null,Fe=(C==null?void 0:C.snapshots)||[],ge=(C==null?void 0:C.alerts)||[],ye=(C==null?void 0:C.unit_probe)||null,F=(C==null?void 0:C.print_audit)||null,ie=(y==null?void 0:y.metrics)||{},ze=Qh[y==null?void 0:y.device_type]||Qh.OTHER,Re=y!=null&&y.maintenance_mode?{label:"Em manutenção",bg:"rgba(100, 116, 139, 0.14)",fg:"#334155",dot:"#64748B"}:Xh[y==null?void 0:y.health_status]||Xh.UNKNOWN,Se=()=>{var Ke;const O=(y==null?void 0:y.ip_address)||(y==null?void 0:y.hostname);O&&((Ke=navigator.clipboard)==null||Ke.writeText(O).catch(()=>{}),R(!0),setTimeout(()=>R(!1),1800))},A=async()=>{var O;if(!(!y||U)){V(!0),Y(null);try{const Ke=await Te.probeNetworkDeviceNow(e,y.id);Y({tone:"ok",text:`Sondagem imediata enviada para a sonda ${((O=Ke.probe_machine)==null?void 0:O.hostname)||"da unidade"}. Os dados atualizam em alguns segundos.`})}catch(Ke){Y({tone:"danger",text:Ke.message})}finally{V(!1)}}},W=async()=>{if(!(!y||U)){V(!0),Y(null);try{const O=!y.maintenance_mode,Ke=await Te.updateNetworkDevice(e,y.id,{maintenance_mode:O});Y({tone:"ok",text:O?"Modo manutenção ativado — alertas deste ativo foram silenciados.":"Modo manutenção desativado — monitoramento normal retomado."}),g==null||g(Ke.device),await je()}catch(O){Y({tone:"danger",text:O.message})}finally{V(!1)}}},Q=async O=>{try{await Te.acknowledgeNetworkAlert(e,O),await je()}catch(Ke){Y({tone:"danger",text:Ke.message})}},S=async(O,Ke)=>{if(!(!de||U||!O)){V(!0),Y(null);try{await Te.dispatchAuthorizedTask(e,{machineId:O,taskCode:"RESTART_SPOOLER",parameters:{},reason:`Limpar fila de impressão travada (${(y==null?void 0:y.name)||(y==null?void 0:y.ip_address)})`}),Y({tone:"ok",text:`Reinício do Spooler enviado para ${Ke||"a estação"}. A fila deve normalizar em instantes.`})}catch(Xe){Y({tone:"danger",text:Xe.message||"Falha ao reiniciar spooler."})}finally{V(!1)}}},D=async()=>{if(!(!y||!oe||U)&&window.confirm(`Remover "${y.name}" (${y.ip_address||y.hostname||"sem IP"}) do monitoramento?`)){V(!0);try{await Te.deleteNetworkDevice(e,y.id),h==null||h(y.id),d==null||d()}catch(O){Y({tone:"danger",text:O.message}),V(!1)}}},ke=Math.max(20,...Fe.map(O=>O.latency_ms!==null&&O.latency_ms!==void 0?Number(O.latency_ms):0));return r.jsx(yb,{onClick:d,"data-network-drawer":"true",children:r.jsxs(bb,{onClick:O=>O.stopPropagation(),children:[r.jsxs(vb,{children:[r.jsxs("div",{className:"title-wrap",children:[r.jsxs("span",{className:"eyebrow",children:[gb(y==null?void 0:y.device_type,13),ze.label,y!=null&&y.unit_name?` · ${y.unit_name}`:""]}),r.jsx("h2",{children:(y==null?void 0:y.name)||(re?"Carregando ativo...":"Ativo de Rede")}),y&&r.jsxs("div",{className:"sub-meta",children:[r.jsxs(Zh,{$bg:Re.bg,$fg:Re.fg,$dot:Re.dot,children:[r.jsx("span",{className:"dot"}),Re.label]}),r.jsxs(jb,{type:"button",onClick:Se,title:y.ip_address?"Copiar endereço IP":"Copiar hostname",children:[y.ip_address||y.hostname||"Aguardando DHCP",E?r.jsx(sr,{size:12}):r.jsx(ai,{size:12})]}),y.hostname&&y.ip_address&&r.jsx("span",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:y.hostname}),y.sector_name&&r.jsx("span",{children:y.sector_name})]})]}),r.jsx(wb,{type:"button",onClick:d,"aria-label":"Fechar painel do ativo",children:r.jsx(Lr,{size:16})})]}),r.jsxs(Sb,{children:[re&&!y&&r.jsx(kl,{$tone:"ok",children:"Carregando telemetria do ativo de rede..."}),ue&&r.jsx(kl,{$tone:ue.tone,children:ue.text}),y&&r.jsxs(r.Fragment,{children:[y.status_reason&&y.health_status!=="ONLINE"&&r.jsxs(kl,{$tone:y.health_status==="OFFLINE"||y.health_status==="CRITICAL"?"danger":"warn",children:[r.jsx("strong",{children:"Diagnóstico:"})," ",y.status_reason]}),r.jsxs(kb,{children:[r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Latência"}),r.jsx("span",{className:"val",children:y.latency_ms!==null&&y.latency_ms!==void 0?`${y.latency_ms} ms`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Perda"}),r.jsx("span",{className:"val",children:y.packet_loss_pct!==null&&y.packet_loss_pct!==void 0?`${y.packet_loss_pct}%`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Uptime"}),r.jsx("span",{className:"val",children:xb(y.uptime_seconds)})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"SNMP"}),r.jsx("span",{className:"val",children:ie.snmp_ok?"Ativo":ie.ipp_ok?"IPP":"ICMP/TCP"})]})]}),r.jsxs(is,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Kl,{size:14})," Ações operacionais"]}),(ye==null?void 0:ye.elected_machine)&&r.jsxs("span",{className:"sec-sub",children:["Sonda: ",r.jsx("strong",{children:ye.elected_machine.hostname}),ye.failover_active?" (failover)":""]})]}),r.jsxs(Cb,{children:[de&&r.jsxs(as,{type:"button",$variant:"primary",onClick:A,disabled:U,children:[r.jsx(ql,{size:14})," Testar agora"]}),(ye==null?void 0:ye.elected_machine)&&B&&r.jsxs(as,{type:"button",onClick:()=>B(ye.elected_machine.id),title:"Abrir estação sonda da mesma LAN (para acessar a interface web via RustDesk)",children:[r.jsx(ha,{size:14}),ye.elected_machine.rustdesk_ready?"Acessar via Sonda (RustDesk)":"Abrir PC Sonda"]}),y.management_url&&r.jsx(as,{type:"button",onClick:()=>window.open(y.management_url,"_blank","noopener,noreferrer"),children:"Abrir interface web"}),y.sector_id&&x&&r.jsxs(as,{type:"button",onClick:()=>{x(y.unit_id,y.id),d==null||d()},children:[r.jsx(Yl,{size:14})," Ver no Mapa 3D"]}),de&&r.jsx(as,{type:"button",onClick:W,disabled:U,children:y.maintenance_mode?"Sair de manutenção":"Modo manutenção"}),de&&p&&r.jsxs(as,{type:"button",onClick:()=>p(y),children:[r.jsx(Dl,{size:14})," Editar"]}),oe&&r.jsxs(as,{type:"button",$variant:"danger",onClick:D,disabled:U,children:[r.jsx(Gl,{size:14})," Excluir"]})]})]}),y.device_type==="PRINTER"&&r.jsxs(r.Fragment,{children:[r.jsxs(is,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Ds,{size:14})," Tinta / Toner & Status de Hardware"]}),r.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[ie.printer_status&&r.jsx("span",{style:{fontSize:"0.66rem",fontWeight:700,padding:"2px 7px",borderRadius:999,background:"rgba(31,122,84,0.1)",color:"#166534"},children:ie.printer_status}),ie.page_count!==null&&ie.page_count!==void 0&&r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:Number(ie.page_count).toLocaleString("pt-BR")})," págs totais"]})]})]}),Array.isArray(ie.printer_errors)&&ie.printer_errors.length>0&&r.jsxs(kl,{$tone:"danger",children:[r.jsx(bo,{size:13,style:{verticalAlign:"middle",marginRight:5}}),r.jsx("strong",{children:"Erros detectados:"})," ",ie.printer_errors.join(" · ")]}),Array.isArray(ie.toners)&&ie.toners.length>0?ie.toners.map((O,Ke)=>{const Xe=O.level_pct,St=Xe!==null&&Xe<=Number(y.toner_crit_pct??5),zt=Xe!==null&&!St&&Xe<=Number(y.toner_warn_pct??15),It=O.color&&O.color.startsWith("#")?O.color:Jh[O.color]||Jh.black;return r.jsxs(em,{$color:It,$warn:zt,$crit:St,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:O.name}),r.jsx("span",{className:"t-pct",children:Xe!==null?`${Xe}%`:O.supply_status||"OK"})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${Xe!==null?Xe:100}%`}})})]},`${O.name}-${Ke}`)}):r.jsx("span",{className:"sec-sub",children:ie.snmp_ok||ie.ipp_ok?"A impressora respondeu ao protocolo, mas este modelo não expôs os níveis de tinta/toner via SNMP nem IPP.":'Para ler nível de tinta/toner automaticamente, mantenha IPP (porta 631) ou SNMP v2c (community "public") ativos na interface web da impressora.'})]}),r.jsxs(is,{"data-printer-queue":"true",children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Bs,{size:14})," Fila de impressão ao vivo"]}),r.jsxs("span",{className:"sec-sub",children:[((pe=F==null?void 0:F.live_queue)==null?void 0:pe.length)||0," na fila das estações",(F==null?void 0:F.ipp_queued_count)!==null&&(F==null?void 0:F.ipp_queued_count)!==void 0?` · ${F.ipp_queued_count} na impressora (IPP)`:""]})]}),F!=null&&F.live_queue&&F.live_queue.length>0?F.live_queue.map(O=>r.jsxs(Tb,{$err:!!O.is_error,children:[r.jsxs("div",{className:"q-main",children:[r.jsxs("span",{className:"q-title",children:[O.user_name," · ",O.machine_hostname]}),r.jsxs("span",{className:"q-sub",children:[O.job_status,O.pages_total>0?` · ${O.pages_printed}/${O.pages_total} pág(s)`:""]})]}),de&&O.machine_id&&r.jsx(as,{type:"button",style:{height:26,padding:"0 8px",fontSize:"0.7rem"},disabled:U,onClick:()=>S(O.machine_id,O.machine_hostname),title:"Reiniciar serviço Spooler na estação para destravar a fila",children:"Limpar fila"})]},`${O.machine_id}-${O.spooler_job_id}-${O.id}`)):r.jsx("span",{className:"sec-sub",children:"Nenhum trabalho pendente na fila de impressão no momento."})]}),r.jsxs(is,{"data-printer-audit":"true",children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(ui,{size:14})," Impressões auditadas (por quem)"]}),r.jsx(Rb,{children:[{d:1,label:"Hoje"},{d:7,label:"7d"},{d:30,label:"30d"}].map(O=>r.jsx("button",{type:"button",className:L===O.d?"active":"",onClick:()=>X(O.d),children:O.label},O.d))})]}),r.jsxs(Ib,{children:[r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Págs hoje"}),r.jsx("span",{className:"mk-val",children:((Me=F==null?void 0:F.totals)==null?void 0:Me.pages_today)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsxs("span",{className:"mk-lbl",children:["Págs (",L,"d)"]}),r.jsx("span",{className:"mk-val",children:((xe=F==null?void 0:F.totals)==null?void 0:xe.pages_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Trabalhos"}),r.jsx("span",{className:"mk-val",children:((G=F==null?void 0:F.totals)==null?void 0:G.jobs_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Erros"}),r.jsx("span",{className:"mk-val",style:{color:(((le=F==null?void 0:F.totals)==null?void 0:le.errors_period)||0)>0?"#C81E1E":void 0},children:((Pe=F==null?void 0:F.totals)==null?void 0:Pe.errors_period)??0})]})]}),F!=null&&F.by_user&&F.by_user.length>0?r.jsxs(r.Fragment,{children:[r.jsxs(Ab,{children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{children:"Usuário"}),r.jsx("th",{children:"Estação"}),r.jsx("th",{style:{textAlign:"right"},children:"Trabs."}),r.jsx("th",{style:{textAlign:"right"},children:"Págs."})]})}),r.jsx("tbody",{children:F.by_user.slice(0,8).map(O=>r.jsxs("tr",{children:[r.jsx("td",{style:{fontWeight:600},children:O.user_name}),r.jsx("td",{style:{color:"#64748B",fontSize:"0.69rem"},children:(O.machines||[]).join(", ")||"—"}),r.jsx("td",{className:"num",children:O.jobs_count}),r.jsx("td",{className:"num",children:O.pages_total})]},O.user_name))})]}),F.recent_jobs&&F.recent_jobs.length>0&&r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4,marginTop:4},children:[r.jsx("span",{className:"sec-sub",style:{fontWeight:700},children:"Últimas impressões"}),F.recent_jobs.slice(0,6).map(O=>r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"0.71rem",padding:"4px 0",borderBottom:"1px solid rgba(148,163,184,0.16)"},children:[r.jsxs("span",{children:[r.jsx("strong",{children:O.user_name})," · ",O.machine_hostname]}),r.jsxs("span",{style:{fontFamily:"monospace",color:O.status==="ERROR"?"#C81E1E":"#334155"},children:[O.status==="ERROR"?"Erro":`${O.pages} pág`," ·"," ",new Date(O.printed_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})]})]},O.id))]})]}):r.jsx("span",{className:"sec-sub",children:"Nenhuma impressão auditada neste período ainda. Assim que as estações com PulsoRMMService v2.10.1+ imprimirem nesta impressora, a contagem por usuário aparecerá aqui automaticamente (LGPD: títulos de documentos não são coletados)."})]})]}),(y.device_type==="SWITCH"||y.device_type==="ROUTER"||y.device_type==="ACCESS_POINT")&&r.jsxs(is,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Fd,{size:14})," Interfaces & Portas"]}),ie.ports_total?r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:ie.ports_up??0})," / ",ie.ports_total," UP"]}):null]}),Array.isArray(ie.ports)&&ie.ports.length>0?r.jsx(Nb,{children:ie.ports.map(O=>r.jsxs(_b,{$up:O.status==="UP",title:`${O.name} — ${O.status}${O.speed_mbps?` (${O.speed_mbps} Mbps)`:""}`,children:[r.jsxs("div",{className:"p-top",children:[r.jsxs("span",{children:["#",O.index]}),r.jsx("span",{className:"p-dot"})]}),r.jsx("span",{className:"p-name",children:O.name}),r.jsx("span",{className:"p-spd",children:O.status==="UP"?O.speed_mbps>=1e3?`${(O.speed_mbps/1e3).toFixed(0)} Gbps`:O.speed_mbps?`${O.speed_mbps} Mbps`:"UP":"DOWN"})]},`${O.index}-${O.name}`))}):r.jsx("span",{className:"sec-sub",children:ie.snmp_ok?"Sem tabela IF-MIB retornada.":"Habilite SNMP v2c no equipamento para visualizar o mapa de portas UP/DOWN."})]}),y.device_type==="UPS"&&r.jsxs(is,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Ls,{size:14})," Energia & Bateria (UPS-MIB)"]}),r.jsxs(Zh,{$bg:ie.on_battery?"rgba(200,30,30,0.12)":"rgba(31,122,84,0.12)",$fg:ie.on_battery?"#991B1B":"#166534",$dot:ie.on_battery?"#C81E1E":"#1F7A54",children:[r.jsx("span",{className:"dot"}),ie.on_battery?"Em bateria":"Rede elétrica"]})]}),r.jsxs(em,{$color:ie.battery_pct!==null&&ie.battery_pct<=25?"#C81E1E":"#1F7A54",$crit:ie.battery_pct!==null&&ie.battery_pct<=25,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:"Carga da bateria"}),r.jsx("span",{className:"t-pct",children:ie.battery_pct!==null&&ie.battery_pct!==void 0?`${ie.battery_pct}%`:"—"})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${ie.battery_pct??0}%`}})})]}),r.jsxs(tm,{children:[r.jsx("span",{className:"k",children:"Tensão entrada"}),r.jsx("span",{className:"v mono",children:ie.input_voltage!==null&&ie.input_voltage!==void 0?`${ie.input_voltage} V`:"—"}),r.jsx("span",{className:"k",children:"Carga saída"}),r.jsx("span",{className:"v mono",children:ie.output_load_pct!==null&&ie.output_load_pct!==void 0?`${ie.output_load_pct}%`:"—"})]})]}),Fe.length>0&&r.jsxs(is,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Bs,{size:14})," Últimas ",Fe.length," sondagens"]}),r.jsx("span",{className:"sec-sub",children:"Disponibilidade e latência"})]}),r.jsx(Eb,{children:Fe.map((O,Ke)=>{const Xe=O.health_status==="OFFLINE"||O.health_status==="CRITICAL",St=O.health_status==="WARNING",zt=Xe?100:Math.max(18,Math.min(100,Math.round((O.latency_ms||3)/ke*100))),It=Xe?"#C81E1E":St?"#D97706":"#1F7A54";return r.jsx("div",{className:"bar",style:{height:`${zt}%`,background:It},title:`${O.health_status} · ${O.latency_ms!==null?`${O.latency_ms}ms`:"sem resposta"}`},O.id||Ke)})})]}),ge.length>0&&r.jsxs(is,{children:[r.jsx("div",{className:"sec-head",children:r.jsxs("span",{className:"sec-title",children:[r.jsx(bo,{size:14})," Histórico de alertas (",ge.length,")"]})}),ge.slice(0,6).map(O=>r.jsxs($b,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"a-msg",children:O.message}),r.jsxs("div",{className:"a-meta",children:[O.status," · ",O.alert_type,O.acknowledged_by?` · Reconhecido por ${O.acknowledged_by}`:""]})]}),O.status==="OPEN"&&de&&r.jsxs(as,{type:"button",onClick:()=>Q(O.id),children:[r.jsx(Zy,{size:13})," Reconhecer"]})]},O.id))]}),r.jsxs(is,{children:[r.jsx("div",{className:"sec-head",children:r.jsx("span",{className:"sec-title",children:"Identidade e configuração"})}),r.jsxs(tm,{children:[r.jsx("span",{className:"k",children:"Fabricante"}),r.jsx("span",{className:"v",children:y.vendor||"—"}),r.jsx("span",{className:"k",children:"Modelo"}),r.jsx("span",{className:"v",children:y.model||"—"}),r.jsx("span",{className:"k",children:"Hostname (DHCP)"}),r.jsx("span",{className:"v mono",children:y.hostname||y.sys_name||"—"}),r.jsx("span",{className:"k",children:"MAC Address"}),r.jsx("span",{className:"v mono",children:y.mac_address||"—"}),r.jsx("span",{className:"k",children:"Rastreio DHCP"}),r.jsx("span",{className:"v",children:y.hostname&&y.mac_address?"Automático (Hostname/DNS + MAC)":y.hostname?"Automático (Hostname/DNS)":y.mac_address?"Automático (MAC Address)":"IP fixo (MAC será capturado na 1ª sonda)"}),r.jsx("span",{className:"k",children:"Portas abertas"}),r.jsx("span",{className:"v mono",children:Array.isArray(ie.open_ports)&&ie.open_ports.length>0?ie.open_ports.join(", "):"—"}),r.jsx("span",{className:"k",children:"sysDescr"}),r.jsx("span",{className:"v",children:y.sys_descr||"—"}),r.jsx("span",{className:"k",children:"Intervalo"}),r.jsxs("span",{className:"v mono",children:[y.poll_interval_sec,"s"]}),r.jsx("span",{className:"k",children:"Última sonda"}),r.jsx("span",{className:"v",children:y.last_checked_at?`${new Date(y.last_checked_at).toLocaleString("pt-BR")} (${y.last_probe_hostname||"sonda"})`:"Aguardando 1ª leitura"})]})]})]})]})]})})}const li="__NO_NEIGHBORHOOD__",Mb=["Ipojuca Centro","Nossa Senhora do Ó","Porto de Galinhas","Camela","Serrambi","Maracaípe","Rurópolis","Muro Alto","Cupe","Engenho Maranhão","Suape"],nm={USF:"USF",POLICLINICA:"Policlínica",CAPS:"CAPS",UPA:"UPA",HOSPITAL:"Hospital",CEO:"CEO",SEDE:"Sede"};function xo(e){return fe(String((e==null?void 0:e.neighborhood)||"").trim())}function di(e){return xo(e)||li}function Nl(e){return e===li?"Sem bairro":e}function rm(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}const zb=ba`
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Lb=_.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  flex: 1 1 160px;

  @media (max-width: 767px) {
    flex: 1 1 110px;
  }
`,Ob=_.button`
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
`,Fb=_.div`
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
`,sm=_.button`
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
`,Db=_.div`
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
  animation: ${zb} 200ms cubic-bezier(0.2, 0.8, 0.2, 1);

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
`,Bb=_.div`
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
`,Hb=_.button`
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
`,Ub=_.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  max-height: 92px;
  overflow-y: auto;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
`,om=_.button`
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
    background: ${Ct.CRITICAL.accent};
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
`,Wb=_.div`
  max-height: min(360px, 52vh);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
`,Vb=_.div`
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
`,Gb=_.button`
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
    color: ${Ct.CRITICAL.text};
  }

  .u-stat-off24 {
    color: ${Ct.OFFLINE_24H.text};
  }

  .u-stat-msg {
    color: ${ua};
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
`,qb=_.div`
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
`,Kb=_.div`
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
`;function Yb({units:e=[],selectedUnitId:s=null,neighborhoodFilter:i="ALL",onNeighborhoodFilterChange:l,onSelectUnit:d}){var ze,Re,Se;const[p,h]=w.useState(!1),[g,x]=w.useState(""),[B,C]=w.useState(0),I=w.useRef(null),L=w.useRef(null),X=w.useMemo(()=>e.find(A=>Number(A.id)===Number(s))||e[0]||null,[e,s]),re=w.useMemo(()=>{var W,Q;const A=new Map;for(const S of e){const D=di(S),ke=A.get(D)||{key:D,label:Nl(D),count:0,criticalCount:0,totalMachines:0};ke.count+=1,ke.criticalCount+=Number(((W=S.summary)==null?void 0:W.CRITICAL)||0),ke.totalMachines+=Number(((Q=S.summary)==null?void 0:Q.total)||0),A.set(D,ke)}return[...A.values()].sort((S,D)=>S.key===li?1:D.key===li?-1:S.label.localeCompare(D.label,"pt-BR"))},[e]),se=w.useMemo(()=>i==="ALL"?"ALL":re.some(A=>A.key===i)?i:"ALL",[i,re]),U=w.useMemo(()=>se==="ALL"?e:e.filter(A=>di(A)===se),[e,se]),V=w.useMemo(()=>{const A=rm(g.trim());return A?U.filter(W=>rm(`${fe(W.name)} ${W.code||""} ${xo(W)} ${nm[W.unit_type]||W.unit_type||""}`).includes(A)):U},[U,g]),E=w.useMemo(()=>{if(!(se==="ALL"&&!g.trim()&&re.length>1))return[{key:"FLAT",label:null,items:V}];const W=new Map;for(const Q of V){const S=di(Q);W.has(S)||W.set(S,{key:S,label:Nl(S),items:[]}),W.get(S).items.push(Q)}return[...W.values()].sort((Q,S)=>Q.key===li?1:S.key===li?-1:Q.label.localeCompare(S.label,"pt-BR"))},[V,se,g,re.length]),R=w.useMemo(()=>E.flatMap(A=>A.items),[E]);w.useEffect(()=>{if(!p)return;const A=W=>{I.current&&!I.current.contains(W.target)&&h(!1)};return document.addEventListener("mousedown",A),()=>document.removeEventListener("mousedown",A)},[p]),w.useEffect(()=>{const A=W=>{var Q,S;if((W.ctrlKey||W.metaKey)&&W.key.toLowerCase()==="k"){const D=String(((Q=document.activeElement)==null?void 0:Q.tagName)||"").toLowerCase();if(!!((S=document.activeElement)!=null&&S.closest('[role="dialog"]'))&&(D==="input"||D==="textarea"||D==="select"))return;W.preventDefault(),h(pe=>!pe)}else W.key==="Escape"&&p&&h(!1)};return window.addEventListener("keydown",A),()=>window.removeEventListener("keydown",A)},[p]),w.useEffect(()=>{if(p){const A=R.findIndex(W=>Number(W.id)===Number(s));C(A>=0?A:0),setTimeout(()=>{var W;return(W=L.current)==null?void 0:W.focus()},20)}else x("")},[p]),w.useEffect(()=>{C(0)},[se,g]);const ue=A=>{A&&(d&&d(A.id),h(!1))},Y=A=>{if(U.length<=1)return;const W=U.findIndex(S=>Number(S.id)===Number(s)),Q=W<0?0:(W+A+U.length)%U.length;d&&d(U[Q].id)},de=A=>{if(A.key==="ArrowDown")A.preventDefault(),R.length>0&&C(W=>(W+1)%R.length);else if(A.key==="ArrowUp")A.preventDefault(),R.length>0&&C(W=>(W-1+R.length)%R.length);else if(A.key==="Enter"){A.preventDefault();const W=R[B];W&&ue(W)}else A.key==="Escape"&&(A.preventDefault(),h(!1))},oe=se!=="ALL"?Nl(se):xo(X)||"Todas",je=fe((X==null?void 0:X.name)||"Selecionar unidade"),y=Number(((ze=X==null?void 0:X.summary)==null?void 0:ze.total)||0),Fe=Number(((Re=X==null?void 0:X.summary)==null?void 0:Re.CRITICAL)||0)>0,ge=Number(((Se=X==null?void 0:X.summary)==null?void 0:Se.OFFLINE_24H)||0)>0,ye=Fe?Ct.CRITICAL.accent:ge?Ct.OFFLINE_24H.accent:null,F=U.findIndex(A=>Number(A.id)===Number(s)),ie=se==="ALL"?"todas as unidades":`bairro ${Nl(se)}`;return r.jsxs(Lb,{ref:I,"data-unit-picker":"root",children:[r.jsxs(Ob,{type:"button","data-unit-picker":"trigger",$open:p,$hasFilter:se!=="ALL",$dotColor:ye,"aria-haspopup":"listbox","aria-expanded":p,title:`Unidade ativa: ${je} · ${oe} (${y} estações) — Clique ou pressione Ctrl+K para filtrar por bairro`,onClick:()=>h(A=>!A),children:[r.jsxs("span",{className:"p-bairro",children:[r.jsx(Yl,{size:12}),r.jsx("span",{children:oe})]}),r.jsx("span",{className:"p-sep","aria-hidden":"true"}),r.jsx("span",{className:"p-unit",children:je}),r.jsx("span",{className:"p-cnt",children:y}),ye&&r.jsx("span",{className:"p-alert-dot","aria-hidden":"true"}),r.jsx("span",{className:"p-chev","aria-hidden":"true",children:r.jsx(Bl,{size:13})})]}),U.length>1&&r.jsxs(Fb,{"aria-label":"Alternar rapidamente entre unidades",children:[r.jsx(sm,{type:"button","data-unit-picker":"prev",onClick:()=>Y(-1),title:`Unidade anterior em ${ie} (${F>=0?`${F+1}/${U.length}`:U.length})`,"aria-label":`Unidade anterior em ${ie}`,children:r.jsx(Ld,{size:13})}),r.jsx(sm,{type:"button","data-unit-picker":"next",onClick:()=>Y(1),title:`Próxima unidade em ${ie} (${F>=0?`${F+1}/${U.length}`:U.length})`,"aria-label":`Próxima unidade em ${ie}`,children:r.jsx(gd,{size:13})})]}),p&&r.jsxs(Db,{role:"dialog","aria-label":"Selecionar unidade de saúde por bairro","data-unit-picker":"popover",children:[r.jsxs(Bb,{children:[r.jsx("span",{className:"s-ico","aria-hidden":"true",children:r.jsx(Od,{size:14})}),r.jsx("input",{ref:L,type:"text","data-unit-picker":"search",placeholder:"Buscar unidade, sigla ou bairro...","aria-label":"Buscar unidade, sigla ou bairro",value:g,onChange:A=>x(A.target.value),onKeyDown:de}),g&&r.jsx(Hb,{type:"button",onClick:()=>x(""),title:"Limpar busca","aria-label":"Limpar busca",children:r.jsx(Lr,{size:13})})]}),r.jsxs(Ub,{role:"tablist","aria-label":"Filtrar unidades por bairro",children:[r.jsxs(om,{type:"button",role:"tab","aria-selected":se==="ALL","data-neighborhood-chip":"ALL",$active:se==="ALL",onClick:()=>l&&l("ALL"),children:[r.jsx("span",{children:"Todos"}),r.jsx("span",{className:"n-cnt",children:e.length})]}),re.map(A=>{const W=se===A.key;return r.jsxs(om,{type:"button",role:"tab","aria-selected":W,"data-neighborhood-chip":A.key,$active:W,onClick:()=>l&&l(W?"ALL":A.key),title:`${A.label}: ${A.count} ${A.count===1?"unidade":"unidades"} (${A.totalMachines} PCs)`,children:[A.criticalCount>0&&r.jsx("span",{className:"n-dot","aria-hidden":"true"}),r.jsx("span",{children:A.label}),r.jsx("span",{className:"n-cnt",children:A.count})]},A.key)})]}),r.jsx(Wb,{role:"listbox","aria-label":"Lista de unidades de saúde",children:R.length===0?r.jsxs(qb,{children:[r.jsx("span",{children:"Nenhuma unidade encontrada para esse filtro."}),r.jsx("button",{type:"button",onClick:()=>{x(""),l&&l("ALL")},children:"Mostrar todas as unidades"})]}):E.map(A=>r.jsxs(en.Fragment,{children:[A.label&&r.jsxs(Vb,{children:[r.jsxs("span",{className:"g-left",children:[r.jsx(Yl,{size:11}),r.jsx("span",{children:A.label})]}),r.jsxs("span",{className:"g-cnt",children:[A.items.length," ",A.items.length===1?"unidade":"unidades"]})]}),A.items.map(W=>{var O,Ke,Xe,St;const Q=R.findIndex(zt=>Number(zt.id)===Number(W.id)),S=Number(W.id)===Number(s),D=Q===B,ke=fe(W.name),pe=xo(W),Me=nm[W.unit_type]||W.unit_type||"USF",xe=Number(((O=W.summary)==null?void 0:O.total)||0),G=Number(((Ke=W.summary)==null?void 0:Ke.CRITICAL)||0),le=Number(((Xe=W.summary)==null?void 0:Xe.OFFLINE_24H)||0),Pe=Number(((St=W.summary)==null?void 0:St.pending_messages)||0);return r.jsxs(Gb,{type:"button",role:"option","aria-selected":S,"data-unit-option":W.id,$selected:S,$highlighted:D,onMouseEnter:()=>C(Q),onClick:()=>ue(W),children:[r.jsxs("div",{className:"u-main",children:[r.jsx("div",{className:"u-title",children:r.jsx("span",{className:"u-name-txt",children:ke})}),r.jsxs("div",{className:"u-sub",children:[r.jsx("span",{children:Me}),W.code&&r.jsxs("span",{children:["· ",W.code]}),!A.label&&pe&&r.jsxs("span",{children:["· ",pe]})]})]}),r.jsxs("div",{className:"u-right",children:[G>0&&r.jsxs("span",{className:"u-stat u-stat-crit",title:`${G} em estado crítico`,children:["● ",G]}),le>0&&r.jsxs("span",{className:"u-stat u-stat-off24",title:`${le} offline há mais de 24h`,children:[r.jsx(Bs,{size:10}),le]}),Pe>0&&r.jsxs("span",{className:"u-stat u-stat-msg",title:`${Pe} mensagem(ns) pendente(s)`,children:[r.jsx(ho,{size:10}),Pe]}),r.jsxs("span",{className:"u-pcs",children:[xe," ",xe===1?"PC":"PCs"]}),r.jsx("span",{className:"u-check","aria-hidden":"true",children:S&&r.jsx(sr,{size:13,strokeWidth:2.4})})]})]},W.id)})]},A.key))}),r.jsxs(Kb,{children:[r.jsxs("span",{children:[R.length," de ",e.length," ",e.length===1?"unidade":"unidades"," · ",re.length," ",re.length===1?"bairro":"bairros"]}),r.jsx("span",{children:"↑↓ navegar · Enter abrir · Esc"})]})]})]})}const Qb=[{value:"USF",label:"USF — Unidade de Saúde da Família"},{value:"POLICLINICA",label:"Policlínica Municipal"},{value:"CAPS",label:"CAPS — Centro de Atenção Psicossocial"},{value:"UPA",label:"UPA — Unidade de Pronto Atendimento"},{value:"HOSPITAL",label:"Hospital Municipal"},{value:"CEO",label:"CEO — Centro de Especialidades"},{value:"SEDE",label:"Sede Administrativa / Central TI"}],qu=[{value:"LOBBY",group:"CORP",label:"Recepção Empresarial",desc:"Balcão corporativo, sofá lounge e TV"},{value:"OPEN",group:"CORP",label:"Escritório Corporativo",desc:"Ilhas de trabalho, vidro e multifuncional"},{value:"EXEC",group:"CORP",label:"Gabinete / Diretoria",desc:"Mesa executiva em L, lounge e credenza"},{value:"MEET",group:"CORP",label:"Sala de Reuniões",desc:'Mesa de conferência, TV 75" e café'},{value:"TI",group:"CORP",label:"Sala Técnica / TI",desc:"Rack de servidores 42U e piso técnico"},{value:"REC",group:"CLINIC",label:"Recepção Clínica",desc:"Balcão em L, longarina e triagem"},{value:"CONS",group:"CLINIC",label:"Consultório",desc:"Maca clínica, pia e biombo"},{value:"FARM",group:"CLINIC",label:"Farmácia / Vacina",desc:"Estantes médicas e câmara fria"},{value:"ADM",group:"CLINIC",label:"Admin / Enfermagem",desc:"Coordenação e apoio assistencial"}],Xb=[{value:1,label:"1º Andar (Térreo)"},{value:2,label:"2º Andar"},{value:3,label:"3º Andar"}];function im(e,s="SETOR"){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9\s-]/g," ").trim().replace(/\s+/g,"-").replace(/-+/g,"-").slice(0,16)||s}function am(e,s=""){const i=String((e==null?void 0:e.room_theme)||"").trim().toUpperCase();if(["REC","CONS","FARM","ADM","TI","LOBBY","OPEN","EXEC","MEET"].includes(i))return i;const l=`${(e==null?void 0:e.code)||""} ${(e==null?void 0:e.name)||""}`.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();return l.includes("GABINET")||l.includes("DIRET")||l.includes("SECRET")?"EXEC":l.includes("REUNI")||l.includes("CONFER")||l.includes("AUDIT")?"MEET":l.includes("LOBBY")||l.includes("HALL")||l.includes("PROTOCOL")?"LOBBY":l.includes("TI")||l.includes("CPD")||(e==null?void 0:e.id)===8?"TI":String(s||"").toUpperCase()==="SEDE"?"OPEN":l.includes("REC")||l.includes("ACOLH")||(e==null?void 0:e.id)===1?"REC":l.includes("CONS")||l.includes("MED")||l.includes("PSI")||(e==null?void 0:e.id)===2?"CONS":l.includes("FAR")||l.includes("VAC")||l.includes("LAB")||(e==null?void 0:e.id)===3?"FARM":"ADM"}const Jb=_.div`
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(36, 41, 37, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
`,Zb=_.div`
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
`,ev=_.div`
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
`,tv=_.button`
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
`,lm=_.div`
  display: flex;
  gap: 6px;
  padding: 10px 20px 0;
  background: #f8faf8;
  border-bottom: 1px solid #e4e8e3;
  flex-wrap: wrap;
`,ti=_.button`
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
`,nv=_.form`
  padding: 16px 20px 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 13px;
`,ni=_.div`
  display: grid;
  grid-template-columns: ${({$cols:e})=>e||"1fr"};
  gap: 10px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`,Nn=_.div`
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
`,rv=_.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;

  @media (max-width: 540px) {
    grid-template-columns: repeat(2, 1fr);
  }
`,sv=_.button`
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
`,Ku=_.label`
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
`,ov=_.div`
  border: 1px solid #e4e8e3;
  border-radius: 7px;
  padding: 10px 12px;
  background: #f8faf8;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,iv=_.button`
  align-self: flex-start;
  background: none;
  border: none;
  padding: 0;
  color: #52796b;
  font-size: 0.7rem;
  font-weight: 700;
  cursor: pointer;
  text-decoration: underline;
`,na=_.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:e})=>e==="danger"?"rgba(220, 38, 38, 0.08)":"rgba(217, 119, 6, 0.1)"};
  border: 1px solid
    ${({$tone:e})=>e==="danger"?"rgba(220, 38, 38, 0.35)":"rgba(217, 119, 6, 0.35)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":"#92400E"};
`,av=_.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 6px;
  border-top: 1px solid #e4e8e3;
`,cm=_.button`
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
`;function lv({isOpen:e,initialMode:s="CREATE_UNIT",units:i=[],activeUnit:l=null,targetSector:d=null,machines:p=[],onClose:h,onCreateUnit:g,onUpdateUnit:x,onDeleteUnit:B,onCreateSector:C,onUpdateSector:I,onDeleteSector:L,onApplyCorporateTemplate:X=null,onReorganizeUnitLayout:re=null,defaultFloorLevel:se=1}){var tt;const[U,V]=w.useState(s),[E,R]=w.useState(!1),[ue,Y]=w.useState(""),[de,oe]=w.useState(""),[je,y]=w.useState(""),[Fe,ge]=w.useState(!1),[ye,F]=w.useState("USF"),[ie,ze]=w.useState(""),[Re,Se]=w.useState(""),[A,W]=w.useState(!0),[Q,S]=w.useState(""),D=w.useMemo(()=>{const q=new Set(Mb);for(const et of i){const jt=xo(et);jt&&q.add(jt)}return[...q].sort((et,jt)=>et.localeCompare(jt,"pt-BR"))},[i]),[ke,pe]=w.useState(""),[Me,xe]=w.useState(""),[G,le]=w.useState(!1),[Pe,O]=w.useState("CONS"),[Ke,Xe]=w.useState(1),[St,zt]=w.useState(!0),[It,Je]=w.useState(!0),[Ze,an]=w.useState(!1),[_n,Ut]=w.useState(""),[Lt,ln]=w.useState(""),[rt,xn]=w.useState("9"),[Ye,tn]=w.useState("5"),[Wt,nn]=w.useState(""),Qt=w.useMemo(()=>i.filter(q=>Number(q.id)!==Number(l==null?void 0:l.id)),[i,l]),Ot=w.useMemo(()=>((l==null?void 0:l.sectors)||[]).filter(q=>Number(q.id)!==Number(d==null?void 0:d.id)),[l,d]),Ft=w.useMemo(()=>d?p.filter(q=>Number(q.sector_id)===Number(d.id)).length:0,[p,d]),ar=Number(((tt=l==null?void 0:l.summary)==null?void 0:tt.total)??p.length??0),Wn=l==null?void 0:l.id,kr=d==null?void 0:d.id;if(w.useEffect(()=>{var q,et;e&&(V(s),Y(""),R(!1),s==="CREATE_UNIT"?(oe(""),y(""),ge(!1),F("USF"),ze(""),Se(""),W(!0)):s==="EDIT_UNIT"&&l?(oe(fe(l.name||"")),y(l.code||""),ge(!0),F(l.unit_type||"USF"),ze(xo(l)),Se(fe(l.address||""))):s==="DELETE_UNIT"?S((q=Qt[0])!=null&&q.id?String(Qt[0].id):""):s==="CREATE_SECTOR"?(pe(""),xe(""),le(!1),O((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),Xe(Math.max(1,Number(se||1))),zt(!0),Je(!0),an(!1),Ut(""),ln(""),xn((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),tn((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):s==="EDIT_SECTOR"&&d?(pe(fe(d.name||"")),xe(d.code||""),le(!0),O(am(d,l==null?void 0:l.unit_type)),Xe(Math.max(1,Number(d.floor_level||1))),zt(!1),an(!1),Ut(String(d.bounds_x??0)),ln(String(d.bounds_z??0)),xn(String(d.width_3d??9)),tn(String(d.depth_3d??5))):s==="DELETE_SECTOR"&&nn((et=Ot[0])!=null&&et.id?String(Ot[0].id):""))},[e,s,Wn,kr]),!e)return null;const At=q=>{var et,jt;Y(""),V(q),q==="CREATE_UNIT"?(oe(""),y(""),ge(!1),F("USF"),ze(""),Se(""),W(!0)):q==="EDIT_UNIT"&&l?(oe(fe(l.name||"")),y(l.code||""),ge(!0),F(l.unit_type||"USF"),ze(xo(l)),Se(fe(l.address||""))):q==="DELETE_UNIT"?S((et=Qt[0])!=null&&et.id?String(Qt[0].id):""):q==="CREATE_SECTOR"?(pe(""),xe(""),le(!1),O((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),Xe(Math.max(1,Number(se||1))),zt(!0),Je(!0),an(!1),Ut(""),ln(""),xn((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),tn((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):q==="EDIT_SECTOR"&&d?(pe(fe(d.name||"")),xe(d.code||""),le(!0),O(am(d,l==null?void 0:l.unit_type)),Xe(Math.max(1,Number(d.floor_level||1))),zt(!1),an(!1),Ut(String(d.bounds_x??0)),ln(String(d.bounds_z??0)),xn(String(d.width_3d??9)),tn(String(d.depth_3d??5))):q==="DELETE_SECTOR"&&nn((jt=Ot[0])!=null&&jt.id?String(Ot[0].id):"")},Vn=async q=>{q.preventDefault(),Y(""),R(!0);try{U==="CREATE_UNIT"?await g({name:de,code:je,unit_type:ye,neighborhood:ie,address:Re,create_default_sectors:A,corporate_template:ye==="SEDE"?A:!1}):U==="EDIT_UNIT"&&l?await x(l.id,{name:de,code:je,unit_type:ye,neighborhood:ie,address:Re}):U==="DELETE_UNIT"&&l?await B(l.id,{target_unit_id:Q?Number(Q):void 0}):U==="CREATE_SECTOR"&&l?await C(l.id,{name:ke,code:Me,room_theme:Pe,floor_level:Number(Ke||1),auto_size:It,...It?{}:{width_3d:Number(rt||9),depth_3d:Number(Ye||5)},...St?{}:{bounds_x:_n===""?void 0:Number(_n),bounds_z:Lt===""?void 0:Number(Lt)}}):U==="EDIT_SECTOR"&&d?await I(d.id,{name:ke,code:Me,room_theme:Pe,floor_level:Number(Ke||1),width_3d:Number(rt||9),depth_3d:Number(Ye||5),bounds_x:_n===""?void 0:Number(_n),bounds_z:Lt===""?void 0:Number(Lt)}):U==="DELETE_SECTOR"&&d&&await L(d.id,{target_sector_id:Wt?Number(Wt):void 0}),h()}catch(et){Y((et==null?void 0:et.message)||"Não foi possível concluir a operação.")}finally{R(!1)}},Nr=U==="EDIT_SECTOR"||U==="DELETE_SECTOR",_r={CREATE_UNIT:"Cadastrar Nova Unidade de Saúde",EDIT_UNIT:`Editar Unidade — ${fe((l==null?void 0:l.name)||"")}`,DELETE_UNIT:`Excluir Unidade — ${fe((l==null?void 0:l.name)||"")}`,CREATE_SECTOR:`Novo Setor em ${fe((l==null?void 0:l.name)||"Unidade")}`,EDIT_SECTOR:`Editar Setor — ${fe((d==null?void 0:d.name)||"")}`,DELETE_SECTOR:`Excluir Setor — ${fe((d==null?void 0:d.name)||"")}`}[U];return r.jsx(Jb,{onClick:()=>!E&&h(),children:r.jsxs(Zb,{onClick:q=>q.stopPropagation(),role:"dialog","aria-modal":"true",children:[r.jsxs(ev,{children:[r.jsxs("div",{children:[r.jsxs("div",{className:"m-kicker",children:["ESTRUTURA DA REDE // ",l?fe(l.code):"RMM"]}),r.jsx("div",{className:"m-title",children:_r})]}),r.jsx(tv,{type:"button",onClick:()=>!E&&h(),title:"Fechar",children:"✕"})]}),Nr?r.jsxs(lm,{children:[r.jsx(ti,{type:"button",$active:U==="EDIT_SECTOR",onClick:()=>At("EDIT_SECTOR"),children:"Editar Setor"}),r.jsx(ti,{type:"button",$danger:!0,$active:U==="DELETE_SECTOR",onClick:()=>At("DELETE_SECTOR"),children:"Excluir Setor"})]}):r.jsxs(lm,{children:[r.jsx(ti,{type:"button",$active:U==="CREATE_UNIT",onClick:()=>At("CREATE_UNIT"),children:"+ Nova Unidade"}),l&&r.jsxs(r.Fragment,{children:[r.jsx(ti,{type:"button",$active:U==="CREATE_SECTOR",onClick:()=>At("CREATE_SECTOR"),children:"+ Novo Setor"}),r.jsx(ti,{type:"button",$active:U==="EDIT_UNIT",onClick:()=>At("EDIT_UNIT"),children:"Editar Unidade"}),r.jsx(ti,{type:"button",$danger:!0,$active:U==="DELETE_UNIT",onClick:()=>At("DELETE_UNIT"),children:"Excluir Unidade"})]})]}),r.jsxs(nv,{onSubmit:Vn,children:[ue&&r.jsx(na,{$tone:"danger",children:ue}),(U==="CREATE_UNIT"||U==="EDIT_UNIT")&&r.jsxs(r.Fragment,{children:[r.jsxs(ni,{$cols:"2fr 1fr",children:[r.jsxs(Nn,{children:[r.jsx("label",{children:"Nome da Unidade de Saúde *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: USF Camela / UPA Ipojuca",value:de,onChange:q=>{const et=q.target.value;oe(et),!Fe&&U==="CREATE_UNIT"&&y(im(et,"UNI"))}})]}),r.jsxs(Nn,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única"})]}),r.jsx("input",{type:"text",placeholder:"Ex: USF-CAM",value:je,onChange:q=>{ge(!0),y(q.target.value.toUpperCase())}})]})]}),r.jsxs(ni,{$cols:"1fr 1fr",children:[r.jsxs(Nn,{children:[r.jsx("label",{children:"Tipo de Estabelecimento"}),r.jsx("select",{value:ye,onChange:q=>F(q.target.value),children:Qb.map(q=>r.jsx("option",{value:q.value,children:q.label},q.value))})]}),r.jsxs(Nn,{children:[r.jsxs("label",{children:["Bairro / Distrito",r.jsx("span",{className:"hint",children:"Filtro da navbar"})]}),r.jsx("input",{type:"text",list:"rmm-ipojuca-neighborhoods",placeholder:"Ex: Camela, Nossa Senhora do Ó...",value:ie,onChange:q=>ze(q.target.value)}),r.jsx("datalist",{id:"rmm-ipojuca-neighborhoods",children:D.map(q=>r.jsx("option",{value:q},q))})]})]}),r.jsxs(Nn,{children:[r.jsx("label",{children:"Endereço / Referência"}),r.jsx("input",{type:"text",placeholder:"Ex: Av. Principal, próximo à praça central",value:Re,onChange:q=>Se(q.target.value)})]}),U==="CREATE_UNIT"&&r.jsxs(Ku,{children:[r.jsx("input",{type:"checkbox",checked:A,onChange:q=>W(q.target.checked)}),r.jsx("span",{children:ye==="SEDE"?"Gerar planta empresarial pronta (2 andares · 8 salas corporativas: Recepção, Regulação, Vigilância, TI, Gabinete, Reuniões, Financeiro e RH)":"Criar planta inicial com 4 setores padrão (Recepção, Consultório, Farmácia e Adm)"})]}),U==="EDIT_UNIT"&&l&&X&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(45, 106, 79, 0.25)",background:"rgba(45, 106, 79, 0.05)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Edifício Empresarial (2 andares):"})," configura esta unidade como"," ",r.jsx("code",{children:"SEDE"})," e adiciona salas corporativas no 1º e 2º andar preservando setores que já possuem PCs."]}),r.jsx("button",{type:"button",disabled:E,onClick:async()=>{R(!0),Y("");try{await X(l.id),h()}catch(q){Y((q==null?void 0:q.message)||"Falha ao aplicar planta empresarial.")}finally{R(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #2D6A4F",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Aplicar planta 2 andares"})]}),U==="EDIT_UNIT"&&l&&(l.sectors||[]).length>=2&&re&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(51, 65, 85, 0.22)",background:"rgba(51, 65, 85, 0.04)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Balancear corredores da planta:"})," redistribui automaticamente as"," ",(l.sectors||[]).length," salas em corredores simétricos (com galeria de ligação em 1ª Pessoa), preservando todos os computadores e nomes."]}),r.jsx("button",{type:"button",disabled:E,"data-modal-reorganize":"true",onClick:async()=>{R(!0),Y("");try{await re(l.id),h()}catch(q){Y((q==null?void 0:q.message)||"Falha ao reorganizar corredores da planta.")}finally{R(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #334155",background:"#FFFFFF",color:"#242925",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Reorganizar corredores"})]})]}),U==="DELETE_UNIT"&&l&&r.jsxs(r.Fragment,{children:[Qt.length===0?r.jsxs(na,{$tone:"danger",children:["Esta é a única unidade ativa no painel. Crie outra unidade antes de excluir"," ",r.jsx("strong",{children:fe(l.name)}),"."]}):r.jsxs(na,{$tone:"warning",children:["A unidade ",r.jsx("strong",{children:fe(l.name)})," possui"," ",r.jsxs("strong",{children:[(l.sectors||[]).length," setor(es)"]})," e"," ",r.jsxs("strong",{children:[ar," computador(es)"]})," vinculados. Esta ação remove permanentemente a unidade e todos os seus setores."]}),Qt.length>0&&ar>0&&r.jsxs(Nn,{children:[r.jsx("label",{children:"Realocar computadores existentes para qual unidade?"}),r.jsx("select",{value:Q,onChange:q=>S(q.target.value),required:!0,children:Qt.map(q=>r.jsxs("option",{value:q.id,children:["[",q.code,"] ",fe(q.name)]},q.id))})]})]}),(U==="CREATE_SECTOR"||U==="EDIT_SECTOR")&&r.jsxs(r.Fragment,{children:[r.jsxs(ni,{$cols:"2fr 1fr",children:[r.jsxs(Nn,{children:[r.jsx("label",{children:"Nome do Setor *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: Sala de Vacina, Consultório 02, CPD",value:ke,onChange:q=>{const et=q.target.value;pe(et),!G&&U==="CREATE_SECTOR"&&xe(im(et,"SETOR"))}})]}),r.jsxs(Nn,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única na unidade"})]}),r.jsx("input",{type:"text",placeholder:"Ex: VAC-01",value:Me,onChange:q=>{le(!0),xe(q.target.value.toUpperCase())}})]})]}),r.jsx(ni,{$cols:"1fr",children:r.jsxs(Nn,{children:[r.jsxs("label",{children:["Pavimento (Andar)",r.jsx("span",{className:"hint",children:"Permite prédios empresariais de 2+ andares"})]}),r.jsx("select",{value:Ke,onChange:q=>Xe(Number(q.target.value)),children:Xb.map(q=>r.jsx("option",{value:q.value,children:q.label},q.value))})]})}),r.jsxs(Nn,{children:[r.jsxs("label",{children:["Estilo do Ambiente & Mobiliário 3D",r.jsx("span",{className:"hint",children:"Salas empresariais ou clínicas"})]}),r.jsx(rv,{children:((l==null?void 0:l.unit_type)==="SEDE"?qu:[...qu.filter(q=>q.group==="CLINIC"),...qu.filter(q=>q.group==="CORP")]).map(q=>r.jsxs(sv,{type:"button",$selected:Pe===q.value,onClick:()=>O(q.value),children:[r.jsx("div",{className:"t-code",children:q.value}),r.jsx("div",{className:"t-name",children:q.label}),r.jsx("div",{className:"t-desc",children:q.desc})]},q.value))})]}),r.jsx(iv,{type:"button",onClick:()=>an(q=>!q),children:Ze?"▾ Ocultar layout e medidas 3D":"▸ Layout e medidas 3D (Avançado)"}),Ze&&r.jsxs(ov,{children:[U==="CREATE_SECTOR"&&r.jsxs(Ku,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:St,onChange:q=>zt(q.target.checked)}),r.jsx("span",{children:"Posicionar automaticamente no próximo espaço livre da planta (sem colisão)"})]}),U==="CREATE_SECTOR"&&r.jsxs(Ku,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:It,onChange:q=>Je(q.target.checked)}),r.jsx("span",{children:"Tamanho automático — a sala assume a medida predominante da unidade e encaixa na malha existente"})]}),r.jsxs(ni,{$cols:"repeat(2, 1fr)",children:[r.jsxs(Nn,{children:[r.jsx("label",{children:"Largura da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"4",max:"24",value:rt,disabled:U==="CREATE_SECTOR"&&It,onChange:q=>xn(q.target.value)})]}),r.jsxs(Nn,{children:[r.jsx("label",{children:"Profundidade da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"3.5",max:"16",value:Ye,disabled:U==="CREATE_SECTOR"&&It,onChange:q=>tn(q.target.value)})]})]}),(!St||U==="EDIT_SECTOR")&&r.jsxs(ni,{$cols:"repeat(2, 1fr)",children:[r.jsxs(Nn,{children:[r.jsx("label",{children:"Posição X Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:_n,placeholder:"-4.5, 4.5, 13.5...",onChange:q=>Ut(q.target.value)})]}),r.jsxs(Nn,{children:[r.jsx("label",{children:"Posição Z Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:Lt,placeholder:"-3.5 (Norte) ou 3.5 (Sul)",onChange:q=>ln(q.target.value)})]})]})]})]}),U==="DELETE_SECTOR"&&d&&r.jsxs(r.Fragment,{children:[Ot.length===0&&Ft>0?r.jsxs(na,{$tone:"danger",children:["O setor ",r.jsx("strong",{children:fe(d.name)})," é o único setor desta unidade e contém ",r.jsxs("strong",{children:[Ft," computador(es)"]}),". Crie outro setor antes de excluí-lo para permitir a transferência."]}):r.jsxs(na,{$tone:"warning",children:["Confirma a exclusão do setor"," ",r.jsx("strong",{children:fe(d.name)})," (",d.code,") da unidade ",r.jsx("strong",{children:fe((l==null?void 0:l.name)||"")}),"?",Ft>0?` Os ${Ft} computador(es) alocados serão transferidos para o setor selecionado abaixo.`:" Este setor não possui computadores alocados."]}),Ot.length>0&&Ft>0&&r.jsxs(Nn,{children:[r.jsx("label",{children:"Transferir computadores deste setor para:"}),r.jsx("select",{value:Wt,onChange:q=>nn(q.target.value),required:!0,children:Ot.map(q=>r.jsxs("option",{value:q.id,children:["[",q.code,"] ",fe(q.name)]},q.id))})]})]}),r.jsxs(av,{children:[r.jsx(cm,{type:"button",onClick:()=>!E&&h(),disabled:E,children:"Cancelar"}),r.jsx(cm,{type:"submit",$variant:U==="DELETE_UNIT"||U==="DELETE_SECTOR"?"danger":"primary",disabled:E||U==="DELETE_UNIT"&&Qt.length===0||U==="DELETE_SECTOR"&&Ot.length===0&&Ft>0,children:E?"Processando...":U==="CREATE_UNIT"?"Criar Unidade":U==="EDIT_UNIT"?"Salvar Unidade":U==="DELETE_UNIT"?"Confirmar Exclusão da Unidade":U==="CREATE_SECTOR"?"Criar Setor 3D":U==="EDIT_SECTOR"?"Salvar Setor":"Confirmar Exclusão do Setor"})]})]})]})})}const _l=.38,um=.35,pg=1.24,cv=.18,uv=3.25;function Sr(e){const s=Math.round(Number((e==null?void 0:e.floor_level)||1));return!Number.isFinite(s)||s<1?1:Math.min(5,s)}function fg(e=1){return(Math.max(1,Math.round(Number(e||1))||1)-1)*uv}function ri(e=[]){const s=new Set;for(const i of e)s.add(Sr(i));return s.size===0?[1]:Array.from(s).sort((i,l)=>i-l)}function hg(e){const s=Number(e.bounds_x||0),i=Number(e.bounds_z||0),l=Number(e.width_3d||9),d=Number(e.depth_3d||5),p=l/2,h=d/2,g=Sr(e);return{id:Number(e.id),name:e.name||e.code||`Setor ${e.id}`,roomTheme:String(e.room_theme||"").trim().toUpperCase(),floorLevel:g,floorY:fg(g),bx:s,bz:i,w:l,d,hw:p,hd:h,x0:s-p,x1:s+p,z0:i-h,z1:i+h}}function da(e,s,i,l){return Math.min(s,l)-Math.max(e,i)}function Yu(e,s,i=[]){const l=i.map(([h,g])=>[Math.max(e,h),Math.min(s,g)]).filter(([h,g])=>g-h>.04).sort((h,g)=>h[0]-g[0]),d=[];let p=e;for(const[h,g]of l)h-p>.04&&d.push([p,h]),p=Math.max(p,g);return s-p>.04&&d.push([p,s]),d}function mg(e=[],s=1){var V;if(!e.length)return{boxes:[],neighborsBySector:new Map,horizontalBands:[],transversalBands:[],corridorBands:[],doors:[],doorBySector:new Map,hasLayoutWarning:!1,layoutWarningReason:""};const i=e.map(hg),l=((V=i[0])==null?void 0:V.floorLevel)||Number(s||1),d=new Map;for(const E of i){let R=!1,ue=!1,Y=!1,de=!1;for(const oe of i)oe.id!==E.id&&(da(E.x0,E.x1,oe.x0,oe.x1)>um&&(Math.abs(oe.z1-E.z0)<_l&&(R=!0),Math.abs(oe.z0-E.z1)<_l&&(ue=!0)),da(E.z0,E.z1,oe.z0,oe.z1)>um&&(Math.abs(oe.x1-E.x0)<_l&&(Y=!0),Math.abs(oe.x0-E.x1)<_l&&(de=!0)));d.set(E.id,{north:R,south:ue,west:Y,east:de})}const p=[...i].sort((E,R)=>E.bz-R.bz||E.bx-R.bx),h=[];for(const E of p){let R=h.find(ue=>Math.abs(ue.bz-E.bz)<.45);R||(R={bz:E.bz,z0:E.z0,z1:E.z1,x0:E.x0,x1:E.x1,boxes:[]},h.push(R)),R.boxes.push(E),R.z0=Math.min(R.z0,E.z0),R.z1=Math.max(R.z1,E.z1),R.x0=Math.min(R.x0,E.x0),R.x1=Math.max(R.x1,E.x1)}h.sort((E,R)=>E.z0-R.z0);const g=i.reduce((E,R)=>Math.min(E,R.x0),1/0),x=[];for(let E=0;E<h.length-1;E+=1){const R=h[E],ue=h[E+1],Y=ue.z0-R.z1;Y>=.8&&x.push({kind:"horizontal",x0:Math.min(R.x0,ue.x0),x1:Math.max(R.x1,ue.x1),z0:R.z1,z1:ue.z0,width:Y,isOpenNorthEdge:!1,isOpenSouthEdge:!1})}const B=x.length>0?Math.min(2.8,Math.max(1.8,x[0].width)):i.some(E=>E.w>=10)?2.2:2;if(h.length>=2)for(let E=0;E<h.length;E+=1){const R=h[E];if(x.some(oe=>Math.abs(R.z0-oe.z1)<.55||Math.abs(R.z1-oe.z0)<.55))continue;const Y=E>0&&Math.abs(R.z0-h[E-1].z1)<.55,de=E<h.length-1&&Math.abs(h[E+1].z0-R.z1)<.55;Y&&!de?x.push({kind:"horizontal",x0:Math.min(g,R.x0),x1:R.x1,z0:R.z1,z1:R.z1+B,width:B,isOpenNorthEdge:!1,isOpenSouthEdge:!0}):de&&!Y&&x.push({kind:"horizontal",x0:Math.min(g,R.x0),x1:R.x1,z0:R.z0-B,z1:R.z0,width:B,isOpenNorthEdge:!0,isOpenSouthEdge:!1})}x.sort((E,R)=>E.z0-R.z0),x.forEach((E,R)=>{E.index=R,x.length===1?E.label=l>1?`Corredor ${l}º Andar`:"Corredor Central":E.label=l>1?`Corredor ${R+1} (${l}º Andar)`:`Corredor ${R+1}`});const C=i.some(E=>{const R=d.get(E.id);return(R==null?void 0:R.north)&&(R==null?void 0:R.south)}),I=[];if(x.length>=2||x.length>=1&&C){const E=Math.min(2.5,Math.max(2,B));for(const Y of x)Y.x0=Math.min(Y.x0,g);let R=Math.min(...x.map(Y=>Y.z0)),ue=Math.max(...x.map(Y=>Y.z1));if(C)for(const Y of i){const de=d.get(Y.id);de!=null&&de.north&&(de!=null&&de.south)&&(R=Math.min(R,Y.z0),ue=Math.max(ue,Y.z1))}I.push({kind:"transversal",index:0,label:l>1?`Galeria de Circulação (${l}º Andar)`:"Galeria de Circulação",x0:g-E,x1:g,z0:R,z1:ue,width:E})}const L=[...x,...I],X=[],re=new Map;for(const E of i){const R=d.get(E.id)||{north:!1,south:!1,west:!1};let ue=null;for(const Y of x)if(!(da(E.x0,E.x1,Y.x0,Y.x1)<.5)){if(!R.south){const de=Math.abs(E.z1-Y.z0);de<.6&&(!ue||de<ue.distance)&&(ue={distance:de,side:"north",wallSide:"south",x:(E.x0+E.x1)/2,z:E.z1,corridorIndex:Y.index})}if(!R.north){const de=Math.abs(E.z0-Y.z1);de<.6&&(!ue||de<ue.distance)&&(ue={distance:de,side:"south",wallSide:"north",x:(E.x0+E.x1)/2,z:E.z0,corridorIndex:Y.index})}}if(!ue&&!R.west&&I.length>0){const Y=I[0];Math.abs(E.x0-Y.x1)<.6&&da(E.z0,E.z1,Y.z0,Y.z1)>pg&&(ue={distance:Math.abs(E.x0-Y.x1),side:"east",wallSide:"west",x:E.x0,z:(E.z0+E.z1)/2,corridorIndex:-1})}if(ue){const Y={id:E.id,x:ue.x,z:ue.z,side:ue.side,wallSide:ue.wallSide,corridorIndex:ue.corridorIndex};X.push(Y),re.set(E.id,Y)}}let se=!1,U="";if(C)se=!0,U="Há salas empilhadas sem corredor entre elas neste pavimento.";else if(i.length>=2&&X.length<i.length)se=!0,U="Algumas salas estão sem acesso direto a um corredor.";else if(i.length>=4)for(const E of x){const R=X.filter(Y=>Y.corridorIndex===E.index&&Y.wallSide==="south").length,ue=X.filter(Y=>Y.corridorIndex===E.index&&Y.wallSide==="north").length;if(Math.abs(R-ue)>=2){se=!0,U="Os lados do corredor estão desbalanceados neste pavimento.";break}}return{boxes:i,neighborsBySector:d,horizontalBands:x,transversalBands:I,corridorBands:L,doors:X,doorBySector:re,hasLayoutWarning:se,layoutWarningReason:U}}function gw(e=[],s=null,i=null,l=1){const d=Math.max(1,Math.round(Number(l||1))||1),p=e.filter(y=>Sr(y)===d),h=p.length>0?p:e,g=fg(d),x=mg(h,d),{boxes:B,horizontalBands:C,transversalBands:I,corridorBands:L,doors:X,doorBySector:re}=x,se=[],U=new Map,V=cv/2,E=pg/2,R=(y,Fe,ge,ye)=>{Fe-y>.04&&ye-ge>.04&&se.push({minX:y,maxX:Fe,minZ:ge,maxZ:ye})};for(const y of B){const Fe=re.get(y.id)||null,ge=(Fe==null?void 0:Fe.wallSide)||null,ye=ge==="south",F=ge==="north",ie=ge==="west";if(F){const Q=Fe.x;R(y.x0,Q-E,y.z0-V,y.z0+V),R(Q+E,y.x1,y.z0-V,y.z0+V)}else R(y.x0,y.x1,y.z0-V,y.z0+V);if(ye){const Q=Fe.x;R(y.x0,Q-E,y.z1-V,y.z1+V),R(Q+E,y.x1,y.z1-V,y.z1+V)}else R(y.x0,y.x1,y.z1-V,y.z1+V);if(ie){const Q=Fe.z;R(y.x0-V,y.x0+V,y.z0,Q-E),R(y.x0-V,y.x0+V,Q+E,y.z1)}else R(y.x0-V,y.x0+V,y.z0,y.z1);R(y.x1-V,y.x1+V,y.z0,y.z1);const ze=y.roomTheme==="MEET";let Re=y.bx,Se=y.bz,A=y.bx,W=y.bz;ie?(Re=y.x0+Math.min(1.02,y.w*.2),Se=y.bz,A=y.bx+y.w*.25,W=y.bz):F?(Re=Fe?Fe.x:y.bx,Se=y.z0+Math.min(1.02,y.d*.22),A=ze?y.bx:Re,W=y.bz+y.d*.28):(Re=Fe?Fe.x:y.bx,Se=y.z1-Math.min(1.02,y.d*.22),A=ze?y.bx:Re,W=y.bz-y.d*.28),U.set(y.id,{sectorId:y.id,name:y.name,floorLevel:y.floorLevel,floorY:y.floorY,doorWallSide:ge,entry:[Re,y.floorY+1.62,Se],lookAt:[A,y.floorY+1.32,W],box:y})}const ue=I[0]||null;for(const y of C){!!ue&&Math.abs(y.x0-ue.x1)<.45&&da(y.z0,y.z1,ue.z0,ue.z1)>.6||R(y.x0-V,y.x0+V,y.z0,y.z1),R(y.x1-V,y.x1+V,y.z0,y.z1);const ge=B.filter(F=>Math.abs(F.z1-y.z0)<.45).map(F=>[F.x0,F.x1]);for(const[F,ie]of Yu(y.x0,y.x1,ge))R(F,ie,y.z0-V,y.z0+V);const ye=B.filter(F=>Math.abs(F.z0-y.z1)<.45).map(F=>[F.x0,F.x1]);for(const[F,ie]of Yu(y.x0,y.x1,ye))R(F,ie,y.z1-V,y.z1+V)}for(const y of I){R(y.x0-V,y.x0+V,y.z0,y.z1),R(y.x0,y.x1,y.z0-V,y.z0+V),R(y.x0,y.x1,y.z1-V,y.z1+V);const Fe=[...C.filter(ge=>Math.abs(ge.x0-y.x1)<.45).map(ge=>[ge.z0,ge.z1]),...B.filter(ge=>Math.abs(ge.x0-y.x1)<.45).map(ge=>[ge.z0,ge.z1])];for(const[ge,ye]of Yu(y.z0,y.z1,Fe))R(y.x1-V,y.x1+V,ge,ye)}let Y=1/0,de=-1/0,oe=1/0,je=-1/0;for(const y of B)Y=Math.min(Y,y.x0),de=Math.max(de,y.x1),oe=Math.min(oe,y.z0),je=Math.max(je,y.z1);for(const y of L)Y=Math.min(Y,y.x0),de=Math.max(de,y.x1),oe=Math.min(oe,y.z0),je=Math.max(je,y.z1);return Number.isFinite(Y)||(Y=-9,de=9,oe=-6,je=6),{floorLevel:d,baseY:g,topology:x,horizontalBands:C,transversalBands:I,corridorBands:L,doors:X,wallColliders:se,roomEntries:U,roomBoxes:B,walkBounds:{minX:Y+.32,maxX:de-.32,minZ:oe+.32,maxZ:je-.32}}}function xw(e,s,i=[],l=[],d=null){const p=d!=null?i.filter(h=>Sr(h)===Number(d)):i;for(const h of p){const g=hg(h);if(e>=g.x0&&e<=g.x1&&s>=g.z0&&s<=g.z1)return{type:"SECTOR",sectorId:g.id,name:g.name,floorLevel:g.floorLevel}}for(const h of l)if(e>=h.x0&&e<=h.x1&&s>=h.z0&&s<=h.z1)return{type:"CORRIDOR",sectorId:null,name:h.label||(d&&Number(d)>1?`Corredor ${d}º Andar`:"Corredor Central"),floorLevel:Number(d||1)};return{type:"EXTERIOR",sectorId:null,name:"Área Externa",floorLevel:Number(d||1)}}const dv=w.lazy(()=>vo(()=>import("./DigitalTwin3D-BShUcxI2.js"),__vite__mapDeps([0,1])).then(e=>({default:e.DigitalTwin3D}))),pv=w.lazy(()=>vo(()=>import("./ModelShowcase-BzXMK7ij.js"),__vite__mapDeps([2,1]))),fv=w.lazy(()=>vo(()=>import("./InventoryView-aVpVZ9Lp.js"),[]).then(e=>({default:e.InventoryView}))),hv=w.lazy(()=>vo(()=>import("./MonitoringAuditView-dsSlqtxz.js"),__vite__mapDeps([3,4])).then(e=>({default:e.MonitoringAuditView}))),mv=w.lazy(()=>vo(()=>import("./SettingsView-dLiEnMq0.js"),__vite__mapDeps([5,4])).then(e=>({default:e.SettingsView}))),gv=w.lazy(()=>vo(()=>import("./NetworkOverviewView-B8EcxI_b.js"),[]).then(e=>({default:e.NetworkOverviewView}))),xv=w.lazy(()=>vo(()=>import("./MessagesInboxView-Dai-a03i.js"),[])),dm={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão"};function yd(e){return String(e||"Operador").replace(/\s*\((Admin\s*N2|Suporte\s*N1|Tech\s*N1|Gest[aã]o|Viewer)\)\s*$/i,"").trim()}function pm(e){const s=yd(e).split(/\s+/).filter(Boolean);return s.length===0?"TI":s.length===1?s[0].slice(0,2).toUpperCase():`${s[0][0]}${s[s.length-1][0]}`.toUpperCase()}const yv=_.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 10;
  display: flex;
  flex-direction: column;
`,bv=_.header`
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
`,vv=_.nav`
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
`,si=_.button`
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
`,wv=_.main`
  pointer-events: auto;
  flex: 1;
  min-height: 0;
  overflow-y: ${({$lockScroll:e})=>e?"hidden":"auto"};
  overflow-x: hidden;
  background: ${({theme:e})=>e.colors.bgCanvas};

  @media (max-width: 767px) {
    padding-bottom: calc(58px + env(safe-area-inset-bottom, 0px));
  }
`,Sv=_.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,fm=_.div`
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
`,Qu=_.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({$color:e})=>e||"#2D6A4F"};
  display: inline-block;
  flex-shrink: 0;
`,jv=_.nav`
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
`;const kv=_.div`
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
`;const ra=_.button`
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
`,Nv=_.div`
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
`,_v=_.button`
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
`,Ev=_.div`
  position: fixed;
  inset: 0;
  z-index: 80;
  background: rgba(15, 23, 42, 0.36);
  backdrop-filter: blur(2px);
  display: flex;
  justify-content: flex-end;
  pointer-events: auto;
`,Cv=_.aside`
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
`,br=_.button`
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
`,$v=_.nav`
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
`,sa=_.button`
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
`,po=_.span`
  width: 1px;
  height: 20px;
  background: ${({theme:e})=>e.colors.borderSubtle};
  display: inline-block;
  flex-shrink: 0;

  @media (max-width: 1023px) {
    display: none;
  }
`,Rv=_.div`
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
`,Iv=_.div`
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
`,Av=_.div`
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
`,Tv=_.div`
  display: none;

  @media (max-width: 1023px) {
    display: block;
    position: fixed;
    inset: 52px 0 0 0;
    z-index: 53;
    background: rgba(15, 23, 42, 0.28);
    pointer-events: auto;
  }
`,Pv=_.button`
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
`,Mv=_.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  pointer-events: none;
  flex-shrink: 0;
`,zv=_.div`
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
`,Lv=_.button`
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
`,Ov=_.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px solid rgba(30, 36, 32, 0.07);
`,Xu=_.button`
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
`,Fv=_.div`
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
`,Un=_.button`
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
`,Dv=_.div`
  flex: 1;
  min-height: 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  pointer-events: none;
  overflow: hidden;
`,Bv=_.button`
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
`,Hv=_.aside`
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
`,Ju=_.section`
  padding: 14px 16px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};

  &:last-child {
    border-bottom: none;
  }
`,Zu=_.div`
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
`,Uv=_.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
`,El=_.div`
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
`,ed=_.button`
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
`,oa=_.button`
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
`,Wv=_.div`
  display: flex;
  flex-direction: column;
`,Vv=_.div`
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
`,Gv=_.button`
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
`,hm=_.p`
  font-size: 0.76rem;
  color: ${({theme:e})=>e.colors.textSecondary};
  line-height: 1.45;
`,qv=_.div`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;
`,Kv=_.button`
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
`,Yv=_.footer`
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
`,Qv=_.div`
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
`,Xv=_.button`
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
`,Jv=_.div`
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,Zv=_.div`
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
`,ew=_.button`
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
`,tw=_.button`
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
`,bd=_.div`
  position: fixed;
  inset: 0;
  background: ${({theme:e})=>e.colors.bgCanvas};
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,mm=86400;function td(e,s){if(!e)return{isInactive24h:!1,mode:null,seconds:0};const i=e.health_status==="OFFLINE",l=e.last_seen_at?Math.max(0,Math.floor((s-new Date(e.last_seen_at).getTime())/1e3)):0,d=Math.max(0,Math.floor(Number(e.idle_seconds||0)));return i&&l>=mm?{isInactive24h:!0,mode:"OFFLINE",seconds:l}:!i&&d>=mm?{isInactive24h:!0,mode:"IDLE",seconds:d}:{isInactive24h:!1,mode:null,seconds:i?l:d}}function oi(e){const s=Math.max(0,Math.floor(Number(e||0)));if(s<60)return`${s}s`;const i=Math.floor(s/60);if(i<60)return`${i}m`;const l=Math.floor(i/60);return l<24?`${l}h ${i%60}m`:`${Math.floor(l/24)}d ${l%24}h`}const vd="rmm.authToken";function gm(){try{return window.sessionStorage.getItem(vd)||null}catch{return null}}function nd(e){try{e?window.sessionStorage.setItem(vd,e):window.sessionStorage.removeItem(vd)}catch{}}function nw(){const e=w.useMemo(()=>{const s=new URLSearchParams(window.location.search);return s.get("showcase")!=="1"?null:{angle:s.get("angle")||"iso"}},[]);return e?r.jsxs(Tl,{theme:he,children:[r.jsx(Pl,{}),r.jsx(w.Suspense,{fallback:r.jsx(bd,{children:"Carregando cena de homologação 3D..."}),children:r.jsx(pv,{angle:e.angle})})]}):r.jsx(rw,{})}function rw(){var pn,Yr,_o,bs,Sa,Eo,Co,vs,Xs,vi,ja;const[e,s]=w.useState({token:null,user:null,checking:!0}),[i,l]=w.useState(""),[d,p]=w.useState({open:!1,busy:!1,resultMsg:""}),[h,g]=w.useState([]),[x,B]=w.useState(1),[C,I]=w.useState([]),[L,X]=w.useState("MAP"),[re,se]=w.useState(null),[U,V]=w.useState(null),[E,R]=w.useState(null),[ue,Y]=w.useState(null),[de,oe]=w.useState(null),[je,y]=w.useState(null),[Fe,ge]=w.useState(null),[ye,F]=w.useState(null),[ie,ze]=w.useState(null),[Re,Se]=w.useState(null),[A,W]=w.useState([]),[Q,S]=w.useState([]),[D,ke]=w.useState([]),[pe,Me]=w.useState(!1),[xe,G]=w.useState("ISO"),[le,Pe]=w.useState("ALL"),[O,Ke]=w.useState(0),Xe=w.useRef(xe);Xe.current=xe;const[St,zt]=w.useState(()=>{var m;try{const z=window.localStorage.getItem("rmm.twinQuality");if(z==="FAST"||z==="BALANCED"||z==="HIGH")return z;const v=Number(((m=window.navigator)==null?void 0:m.hardwareConcurrency)||8);return v<=2?"FAST":v<=4?"BALANCED":"HIGH"}catch{return"BALANCED"}}),[It,Je]=w.useState("ALL"),[Ze,an]=w.useState(null),[_n,Ut]=w.useState(0),[Lt,ln]=w.useState(0),[rt,xn]=w.useState([]),[Ye,tn]=w.useState([]),[Wt,nn]=w.useState(0),[Qt,Ot]=w.useState(0),[Ft,ar]=w.useState(0),[Wn,kr]=w.useState(0),[At,Vn]=w.useState(null),[Nr,_r]=w.useState("TARIFF"),[tt,q]=w.useState({}),[et,jt]=w.useState(null),[lr,yn]=w.useState(null),[Dr,Gn]=w.useState(null),[Er,Br]=w.useState(null),[Hs,Mn]=w.useState(null),[dt,it]=w.useState(!1),[Us,En]=w.useState(()=>{try{return window.innerWidth>1023}catch{return!0}}),[qn,Vt]=w.useState(()=>{try{const m=window.localStorage.getItem("rmm.topControlsCollapsed");return m==="0"||m==="1"?m==="1":window.innerWidth<=767}catch{return!1}}),[bn,Ws]=w.useState(""),[at,us]=w.useState(()=>{try{const m=window.localStorage.getItem("rmm.dockCollapsed");return m==="0"||m==="1"?m==="1":window.innerWidth<=1023||window.innerHeight<=640}catch{return!1}}),[Z,Hr]=w.useState(()=>{try{const m=window.localStorage.getItem("rmm.leftRailCollapsed");return m==="0"||m==="1"?m==="1":window.innerWidth<=1366}catch{return!1}}),ds=w.useRef(x),cr=w.useRef(ye),ps=w.useRef(null);w.useEffect(()=>{ds.current=x},[x]),w.useEffect(()=>{cr.current=ye},[ye]),w.useEffect(()=>{var m;ps.current=(m=Re==null?void 0:Re.machine)!=null&&m.id?Number(Re.machine.id):null},[(pn=Re==null?void 0:Re.machine)==null?void 0:pn.id]);const[Tt,zn]=w.useState(()=>{try{return window.localStorage.getItem("rmm.neighborhoodFilter")||"ALL"}catch{return"ALL"}});w.useEffect(()=>{try{window.localStorage.setItem("rmm.neighborhoodFilter",Tt||"ALL")}catch{}},[Tt]),w.useEffect(()=>{try{window.localStorage.setItem("rmm.dockCollapsed",at?"1":"0")}catch{}},[at]),w.useEffect(()=>{try{window.localStorage.setItem("rmm.topControlsCollapsed",qn?"1":"0")}catch{}},[qn]),w.useEffect(()=>{try{window.localStorage.setItem("rmm.leftRailCollapsed",Z?"1":"0")}catch{}},[Z]);const[cn,Ur]=w.useState(Date.now()),[Ln,ht]=w.useState(()=>Date.now()),[Vs,Wr]=w.useState({furniture:!0,labels:!0}),[Kn,ur]=w.useState({isOpen:!1,mode:"CREATE_UNIT",targetSector:null}),Cr=w.useCallback((m="")=>{const z=gm();z&&Te.logout(z),nd(null),s({token:null,user:null,checking:!1}),Me(!1),g([]),I([]),X("MAP"),Se(null),W([]),ke([]),l(m)},[]),Yn=w.useCallback(async()=>{if(e.token)try{await Te.downloadAgentInstaller(e.token)}catch(m){(m==null?void 0:m.status)===401&&Cr("Sua sessão expirou. Faça login novamente.")}},[e.token,Cr]),fs=w.useCallback(async(m,z)=>{const v=await Te.login(m,z);return nd(v.token),l(""),s({token:v.token,user:v.user,checking:!1}),v},[]);w.useEffect(()=>{const m=gm();if(!m){s({token:null,user:null,checking:!1});return}Te.getMe(m).then(z=>{s({token:m,user:z.user,checking:!1})}).catch(()=>{nd(null),s({token:null,user:null,checking:!1})})},[]);const Gt=((Yr=e.user)==null?void 0:Yr.role)==="ADMIN_N2"||((_o=e.user)==null?void 0:_o.role)==="TECH_N1",vn=(m,z=null)=>{ur({isOpen:!0,mode:m,targetSector:z})},wn=()=>{ur(m=>({...m,isOpen:!1}))};w.useEffect(()=>{const m=setInterval(()=>Ur(Date.now()),1e3),z=setInterval(()=>ht(Date.now()),3e4);return()=>{clearInterval(m),clearInterval(z)}},[]);const wo=m=>{Wr(z=>({...z,[m]:!z[m]}))},ct=w.useCallback(async(m,z,v)=>{var P;try{const[K,be,ve,Xn,$t,Pt,ws]=await Promise.all([Te.getUnits(m),Te.getMachines(m),Te.getTaskCatalog(m),Te.getAlerts(m),Te.getNetworkDevices(m).catch(()=>({devices:[],open_alerts:[]})),Te.getEnergyOverview(m,{days:30}).catch(()=>null),Te.getHealthThresholds(m).catch(()=>null)]),$o=be.machines||[],Ro=$o.filter(Ar=>Number(Ar.unit_id)===Number(z));if(g(K.units||[]),I($o),S(ve.tasks||[]),ke(Xn.alerts||[]),xn($t.devices||[]),tn($t.open_alerts||[]),ws!=null&&ws.thresholds&&Vn(ws.thresholds),Pt!=null&&Pt.by_unit){const Ar={};for(const Io of Pt.by_unit)Ar[Number(Io.unit_id)]=Io;q(Ar)}const Js=v&&Ro.some(Ar=>Ar.id===Number(v))?v:((P=Ro[0])==null?void 0:P.id)||null;if(Js){const[Ar,Io]=await Promise.all([Te.getMachineDiagnostics(m,Js),Te.getMachineMessages(m,Js).catch(()=>({messages:[]}))]);Se(Ar),W(Io.messages||[])}else Se(null),W([])}catch(K){if((K==null?void 0:K.status)===401){Cr("Sua sessão expirou. Faça login novamente.");return}throw K}},[Cr]);w.useEffect(()=>{e.token&&Te.getAgentVersionInfo().then(m=>se(m)).catch(()=>{})},[e.token]),w.useEffect(()=>{if(!e.token)return;const m=e.token,z=Hy(m,{onConnect:()=>Me(!0),onDisconnect:()=>Me(!1),onMachineUpdated:v=>{const P=Number(ds.current),K=Number(v.unit_id),be=P>0&&K===P;I(ve=>ve.some($t=>$t.id===v.id)?ve.map($t=>$t.id===v.id?v:$t):[...ve,v]),Number(v.is_revoked)===1&&Number(cr.current)===Number(v.id)&&(F(null),En(!1)),Se(ve=>!ve||!ve.machine?ve:ve.machine.id===v.id?!be||Number(v.is_revoked)===1?null:{...ve,machine:v}:ve),Te.getUnits(m).then(ve=>g(ve.units||[])).catch(()=>{})},onMachineDeleted:({id:v})=>{I(P=>P.filter(K=>K.id!==Number(v))),Se(P=>{var K;return((K=P==null?void 0:P.machine)==null?void 0:K.id)===Number(v)?null:P}),Te.getUnits(m).then(P=>g(P.units||[])).catch(()=>{})},onMachineSoftwareUpdated:v=>{if(kr(P=>P+1),v!=null&&v.machine_id){const P=Number(v.machine_id);I(K=>K.map(be=>Number(be.id)===P?{...be,software_count:typeof v.software_count=="number"?v.software_count:be.software_count,software_updated_at:v.software_updated_at||be.software_updated_at}:be)),Se(K=>K!=null&&K.machine&&Number(K.machine.id)===P?{...K,machine:{...K.machine,software_count:typeof v.software_count=="number"?v.software_count:K.machine.software_count,software_updated_at:v.software_updated_at||K.machine.software_updated_at}}:K)}},onAlertTriggered:v=>{ke(P=>[v,...P.filter(K=>K.id!==v.id).slice(0,99)])},onTaskUpdated:v=>{v&&ge({event:v,nonce:Date.now()});const P=cr.current;v&&v.machine_id&&Se(K=>{var $t;if(!K||Number(($t=K.machine)==null?void 0:$t.id)!==Number(v.machine_id))return K;const be=K.tasks||[],Xn=be.some(Pt=>Pt.task_id===v.task_id)?be.map(Pt=>Pt.task_id===v.task_id?v:Pt):[v,...be];return{...K,tasks:Xn}}),v!=null&&v.machine_id&&Number(v.machine_id)===Number(P)&&Te.getMachineDiagnostics(m,v.machine_id).then(K=>{Number(cr.current)===Number(v.machine_id)&&Se(K)}).catch(()=>{})},onAgentMessage:v=>{if(!v||!v.machine_id)return;const P=Number(v.machine_id);Y({event:v,nonce:Date.now()}),I(be=>be.map(ve=>Number(ve.id)!==P?ve:v.direction==="CLIENT_TO_SERVER"?{...ve,pending_messages_count:Math.max(0,Number(ve.pending_messages_count||0))+1,last_client_message_at:v.created_at||new Date().toISOString(),last_client_message_id:v.id||ve.last_client_message_id||null}:v.direction==="SERVER_TO_CLIENT"?{...ve,pending_messages_count:0}:ve)),Se(be=>!(be!=null&&be.machine)||Number(be.machine.id)!==P?be:v.direction==="CLIENT_TO_SERVER"?{...be,machine:{...be.machine,pending_messages_count:Math.max(0,Number(be.machine.pending_messages_count||0))+1,last_client_message_at:v.created_at||new Date().toISOString(),last_client_message_id:v.id||be.machine.last_client_message_id||null}}:v.direction==="SERVER_TO_CLIENT"?{...be,machine:{...be.machine,pending_messages_count:0}}:be),Te.getUnits(m).then(be=>g(be.units||[])).catch(()=>{});const K=Number(cr.current||ps.current||0);!K||P!==K||W(be=>v.id!==void 0&&be.some(ve=>ve.id===v.id)?be:[...be,v])},onAgentMessagesAck:v=>{if(!v||!v.machine_id)return;const P=Number(v.machine_id);oe({event:v,nonce:Date.now()}),I(K=>K.map(be=>Number(be.id)===P?{...be,pending_messages_count:0}:be)),Se(K=>K!=null&&K.machine&&Number(K.machine.id)===P?{...K,machine:{...K.machine,pending_messages_count:0}}:K),Te.getUnits(m).then(K=>g(K.units||[])).catch(()=>{})},onAgentMessagesDelivered:v=>{if(!v||!v.machine_id)return;const P=Number(v.machine_id);if(y({event:v,nonce:Date.now()}),Number(cr.current)===P&&Array.isArray(v.message_ids)){const K=new Set(v.message_ids.map(be=>Number(be)));W(be=>be.map(ve=>K.has(Number(ve.id))?{...ve,delivered_to_agent:1}:ve))}},onUnitsUpdated:v=>{Array.isArray(v==null?void 0:v.units)&&g(v.units)},onAuditCreated:v=>{v&&v.id&&V(v)},onPoliciesUpdated:()=>{Ut(v=>v+1)},onPolicyMachineSynced:()=>{Ut(v=>v+1)},onRemoteConfigUpdated:()=>{ln(v=>v+1)},onRemoteSessionUpdated:()=>{ln(v=>v+1)},onRemoteMachineUpdated:()=>{ln(v=>v+1)},onNetworkDeviceUpdated:v=>{if(nn(P=>P+1),(v==null?void 0:v.action)==="deleted"&&v.device_id){xn(P=>P.filter(K=>Number(K.id)!==Number(v.device_id)));return}v!=null&&v.device&&xn(P=>P.some(be=>Number(be.id)===Number(v.device.id))?P.map(be=>Number(be.id)===Number(v.device.id)?v.device:be):[v.device,...P])},onNetworkDiscoveryCompleted:v=>{jt({...v,nonce:Date.now()})},onNetworkAlert:v=>{nn(P=>P+1),v!=null&&v.alert&&tn(P=>{const K=Number(v.alert.id);return v.action==="resolved"?P.filter(ve=>Number(ve.id)!==K):P.some(ve=>Number(ve.id)===K)?P.map(ve=>Number(ve.id)===K?v.alert:ve):[v.alert,...P]})},onNetworkProbeUpdated:()=>{nn(v=>v+1)},onNetworkPrintUpdated:()=>{nn(v=>v+1)},onEnergyUpdated:()=>{Ot(v=>v+1),Te.getEnergyOverview(m,{days:30}).then(v=>{if(v!=null&&v.by_unit){const P={};for(const K of v.by_unit)P[Number(K.unit_id)]=K;q(P)}}).catch(()=>{})},onPowerSchedulesUpdated:()=>{ar(v=>v+1)},onHealthThresholdsUpdated:v=>{v&&Vn(v),Te.getUnits(m).then(P=>g(P.units||[])).catch(()=>{}),Te.getMachines(m).then(P=>I(P.machines||[])).catch(()=>{})}});return()=>{z.close()}},[e.token]),w.useEffect(()=>{if(!e.token)return;ct(e.token,x,ye).catch(()=>{});const m=setInterval(()=>{ct(e.token,x,ye).catch(()=>{})},12e3);return()=>clearInterval(m)},[e.token,x,ye,ct]),w.useEffect(()=>{h.length>0&&!h.some(m=>m.id===Number(x))&&(B(h[0].id),ze(null),F(null),Se(null))},[h,x]);const Gs=w.useMemo(()=>C.filter(m=>!Number(m.is_revoked)),[C]),kt=w.useMemo(()=>Gs.filter(m=>Number(m.unit_id)===Number(x)),[Gs,x]),hs=w.useMemo(()=>rt.filter(m=>Number(m.unit_id)===Number(x)),[rt,x]),Ie=h.find(m=>m.id===Number(x))||h[0],Cn=w.useMemo(()=>ri((Ie==null?void 0:Ie.sectors)||[]),[Ie==null?void 0:Ie.sectors]),Vr=Cn.length>1,Gr=w.useRef(Ie);Gr.current=Ie,w.useEffect(()=>{Pe(Cn.length>1?"ALL":Cn[0]||1)},[Ie==null?void 0:Ie.id,Cn.length]);const Qn=w.useCallback(m=>{var P;if(!(m!=null&&m.sector_id))return;const z=((P=Gr.current)==null?void 0:P.sectors)||[];if(ri(z).length<=1)return;const v=z.find(K=>Number(K.id)===Number(m.sector_id));v&&Pe(Sr(v))},[]),On=kt.find(m=>m.id===Number(ye))||kt[0]||null,qr=w.useMemo(()=>((Ie==null?void 0:Ie.sectors)||[]).find(m=>m.id===Number(ie))||null,[Ie,ie]),Fn=(bs=e.user)!=null&&bs.id?`rmm.seenAlertKeys.${e.user.id}`:"rmm.seenAlertKeys.anon",[qs,$r]=w.useState([]);w.useEffect(()=>{try{const m=window.localStorage.getItem(Fn),z=m?JSON.parse(m):[];$r(Array.isArray(z)?z:[])}catch{$r([])}},[Fn]);const Ve=w.useMemo(()=>{const m=[];for(const z of D)z.status!=="RESOLVED"&&m.push(`alert:${z.id||z.incident_key}`);for(const z of Ye)z.status!=="RESOLVED"&&m.push(`net:${z.id}`);for(const z of C){const v=td(z,cn);if(!v.isInactive24h)continue;D.some(K=>Number(K.machine_id)===Number(z.id)&&K.metric_name==="INACTIVITY_24H"&&K.status!=="RESOLVED")||m.push(`inact:${z.id}:${v.mode||"IDLE"}`)}return m},[D,Ye,C,cn]),ms=w.useMemo(()=>new Set(qs),[qs]),un=w.useMemo(()=>Ve.filter(m=>!ms.has(m)).length,[Ve,ms]),gs=w.useCallback(()=>{Ve.length!==0&&$r(m=>{const z=new Set(m);let v=!1;for(const K of Ve)z.has(K)||(z.add(K),v=!0);if(!v)return m;const P=Array.from(z).slice(-400);try{window.localStorage.setItem(Fn,JSON.stringify(P))}catch{}return P})},[Ve,Fn]),rn=w.useMemo(()=>C.reduce((m,z)=>m+Math.max(0,Number(z.pending_messages_count||0)),0),[C]);w.useEffect(()=>{document.title=rn>0?`(${rn}) Pulso RMM — Prefeitura do Ipojuca`:"Pulso RMM — Prefeitura do Ipojuca"},[rn]);const dr=Ln,lt=w.useMemo(()=>E1(kt,dr),[kt,dr]),k=w.useMemo(()=>{let m=kt;if(It!=="ALL"&&(m=m.filter(v=>_1(v,It,dr))),!bn.trim())return m;const z=bn.toLowerCase();return m.filter(v=>String(v.hostname||"").toLowerCase().includes(z)||String(v.ip_address||"").toLowerCase().includes(z)||String(v.sector_name||"").toLowerCase().includes(z))},[kt,It,dr,bn]),H=h.reduce((m,z)=>{var v,P,K,be,ve;return{total:m.total+(((v=z.summary)==null?void 0:v.total)||0),NORMAL:m.NORMAL+(((P=z.summary)==null?void 0:P.NORMAL)||0),WARNING:m.WARNING+(((K=z.summary)==null?void 0:K.WARNING)||0),CRITICAL:m.CRITICAL+(((be=z.summary)==null?void 0:be.CRITICAL)||0),OFFLINE:m.OFFLINE+(((ve=z.summary)==null?void 0:ve.OFFLINE)||0)}},{total:0,NORMAL:0,WARNING:0,CRITICAL:0,OFFLINE:0});async function ce(m){const z=await Te.dispatchAuthorizedTask(e.token,m);return await ct(e.token,x,m.machineId),z}async function Ce(m,z){return(await Te.getApprovedPrinters(e.token,m,z)).printers||[]}async function Be(m){const z=await Te.refreshMachineTelemetryNow(e.token,m);return await ct(e.token,x,m),z}async function Ue(m){const z=await Te.updateMachineAgent(e.token,m);return await ct(e.token,x,m),z}async function me(){p(m=>({...m,busy:!0,resultMsg:""}));try{const m=await Te.updateAllAgents(e.token);await ct(e.token,x,ye),p({open:!0,busy:!1,resultMsg:m.message||"Ordem de atualização enviada para todas as máquinas."})}catch(m){p({open:!0,busy:!1,resultMsg:`Falha ao enviar atualização: ${m.message}`})}}async function He(m,z){const v=await Te.sendMachineMessage(e.token,m,z);return await ct(e.token,x,m),v}const pt=w.useCallback(async m=>{var v,P;if(!e.token||!m||((v=e.user)==null?void 0:v.role)!=="TECH_N1"&&((P=e.user)==null?void 0:P.role)!=="ADMIN_N2")return;const z=Number(m);I(K=>K.map(be=>Number(be.id)===z?{...be,pending_messages_count:0}:be)),Se(K=>K!=null&&K.machine&&Number(K.machine.id)===z?{...K,machine:{...K.machine,pending_messages_count:0}}:K);try{await Te.ackMachineMessages(e.token,z),Te.getUnits(e.token).then(K=>g(K.units||[])).catch(()=>{})}catch{}},[e.token,(Sa=e.user)==null?void 0:Sa.role]);async function Ge(m,{unitId:z,sectorId:v}){const P=await Te.updateMachineLocation(e.token,m,{unitId:z,sectorId:v}),K=L==="MAP"?Number(z):x;return L==="MAP"&&B(Number(z)),await ct(e.token,K,m),P}async function yt(m,z){const v=await Te.revokeMachine(e.token,m,z,z?"Revogado pelo painel Pulso RMM":"Reativado pelo painel Pulso RMM");return await ct(e.token,x,ye),v}const bt=w.useCallback(()=>{En(!0);try{window.innerWidth<=1366&&Hr(!0)}catch{}},[]);w.useEffect(()=>{if(!dt)return;const m=z=>{z.key==="Escape"&&it(!1)};return window.addEventListener("keydown",m),()=>window.removeEventListener("keydown",m)},[dt]);function vt(m){if(!m)return;const z=h.find(v=>Number(v.id)===Number(m.unit_id));if(m.unit_id&&B(Number(m.unit_id)),z&&ri(z.sectors||[]).length>1){const v=(z.sectors||[]).find(P=>Number(P.id)===Number(m.sector_id));v&&setTimeout(()=>Pe(Sr(v)),0)}F(Number(m.id)),ze(null),G("FOCUS"),X("MAP"),bt()}function dn(m){m&&(B(Number(m.id)),zn(di(m)),F(null),ze(null),Je("ALL"),Se(null),G("ISO"),X("MAP"))}function Ks(m,z){!m||!z||(B(Number(m.id)),zn(di(m)),F(Number(z.id)),R({machineId:Number(z.id),nonce:Date.now()}),X("MESSAGES"))}const So=w.useCallback(m=>{m&&(F(m.id),Qn(m),bt(),Xe.current!=="FIRST_PERSON"&&(ze(null),G("FOCUS")))},[Qn,bt]),Rr=w.useCallback(m=>{m&&(F(m.id),Qn(m),bt(),Xe.current!=="FIRST_PERSON"&&(ze(null),G("FOCUS")),an({tab:"CHAT",nonce:Date.now()}))},[Qn,bt]),Ir=w.useCallback(m=>{var z;m&&(ri(((z=Gr.current)==null?void 0:z.sectors)||[]).length>1&&Pe(Sr(m)),ze(Number(m.id)),G("SECTOR"))},[]),ut=w.useCallback(m=>{var z;m!=null&&m.id&&(ze(Number(m.id)),ri(((z=Gr.current)==null?void 0:z.sectors)||[]).length>1&&Pe(Sr(m))),Ke(v=>v+1),G("FIRST_PERSON")},[]),Nt=w.useCallback(()=>{ze(null),G("ISO")},[]),jo=w.useCallback(()=>{Xe.current!=="FREE"&&Xe.current!=="FIRST_PERSON"&&G("FREE")},[]);w.useEffect(()=>{if(L!=="MAP"||xe!=="FIRST_PERSON")return;const m=z=>{var P;if(z.key!=="Escape")return;const v=(((P=document.activeElement)==null?void 0:P.tagName)||"").toUpperCase();v==="INPUT"||v==="TEXTAREA"||v==="SELECT"||Kn.open||d.open||(z.preventDefault(),Nt())};return window.addEventListener("keydown",m),()=>window.removeEventListener("keydown",m)},[L,xe,Kn.open,d.open,Nt]);async function Ys(m,{permanent:z=!1}={}){await Te.deleteMachine(e.token,m,{permanent:z});const v=Number(cr.current)===Number(m);v&&(F(null),En(!1),Se(null)),await ct(e.token,x,v?null:ye)}async function Kr(m){var P;const z=await Te.createUnit(e.token,m);Array.isArray(z.units)&&g(z.units);const v=((P=z.unit)==null?void 0:P.id)||x;if(z.unit&&Tt!=="ALL"){const K=di(z.unit);K!==Tt&&zn(K)}return B(v),F(null),ze(null),Se(null),G("ISO"),await ct(e.token,v,null),z}async function xs(m,z){const v=await Te.updateUnit(e.token,m,z);return Array.isArray(v.units)&&g(v.units),await ct(e.token,x,ye),v}const[ys,yi]=w.useState(!1),pr=w.useMemo(()=>{const m=(Ie==null?void 0:Ie.sectors)||[];if(m.length<2)return{hasWarning:!1,reason:""};const z=ri(m);for(const v of z){const P=m.filter(be=>Sr(be)===v),K=mg(P,v);if(K.hasLayoutWarning)return{hasWarning:!0,reason:K.layoutWarningReason||"Planta com salas empilhadas ou desbalanceadas."}}return{hasWarning:!1,reason:""}},[Ie]);async function bi(m){const z=await Te.applyCorporateTemplate(e.token,m);return Array.isArray(z.units)&&g(z.units),Pe("ALL"),ze(null),G("ISO"),await ct(e.token,Number(m),null),z}async function Qs(m,z=null){yi(!0);try{const v=await Te.reorganizeUnitLayout(e.token,m,{floorLevel:z});return Array.isArray(v.units)&&g(v.units),ze(null),xe==="FIRST_PERSON"&&G("ISO"),await ct(e.token,Number(m),ye),v}finally{yi(!1)}}async function va(m,z){var be;const v=await Te.deleteUnit(e.token,m,z),P=Array.isArray(v.units)?v.units:[];g(P);const K=v.target_unit_id||((be=P[0])==null?void 0:be.id)||1;return B(K),F(null),ze(null),Se(null),G("ISO"),await ct(e.token,K,null),v}async function ko(m,z){var P;const v=await Te.createSector(e.token,m,z);return Array.isArray(v.units)&&g(v.units),(P=v.sector)!=null&&P.id&&(ze(v.sector.id),G("SECTOR")),await ct(e.token,x,ye),v}async function No(m,z){const v=await Te.updateSector(e.token,m,z);return Array.isArray(v.units)&&g(v.units),await ct(e.token,x,ye),v}async function wa(m,z){const v=await Te.deleteSector(e.token,m,z);return Array.isArray(v.units)&&g(v.units),Number(ie)===Number(m)&&(ze(null),G("ISO")),await ct(e.token,x,ye),v}return e.checking?r.jsxs(Tl,{theme:he,children:[r.jsx(Pl,{}),r.jsx(bd,{children:"Validando sessão Pulso RMM..."})]}):!e.token||!e.user?r.jsxs(Tl,{theme:he,children:[r.jsx(Pl,{}),r.jsx(v1,{onAuthenticated:fs,sessionNotice:i})]}):r.jsxs(Tl,{theme:he,children:[r.jsx(Pl,{}),L==="MAP"&&r.jsx(w.Suspense,{fallback:r.jsx(bd,{children:"Carregando Gêmeo Digital 3D..."}),children:r.jsx(dv,{activeUnit:Ie,machines:kt,networkDevices:hs,selectedMachine:On,selectedNetworkDeviceId:lr,selectedSector:qr,activeFloor:le,activeFilter:It,nowTimestamp:dr,cameraMode:xe,fpEntryNonce:O,qualityMode:St,sceneLayers:Vs,onUserOrbit:jo,onSelectMachine:So,onSelectNetworkDevice:m=>yn((m==null?void 0:m.id)||null),onOpenMachineChat:Rr,onSelectSector:Ir,onEnterSector:ut,onExitToOverview:Nt})}),r.jsxs(yv,{children:[r.jsxs(bv,{children:[r.jsxs(fm,{children:[r.jsx(Vl,{size:26}),r.jsxs("div",{className:"brand-copy","data-compact-map":L==="MAP"?"true":"false",children:[r.jsxs("span",{className:"brand-title-row",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx(Qu,{className:"brand-dot-inline",$color:pe?he.colors.status.NORMAL:he.colors.status.WARNING,title:pe?"Tempo real ativo":"Reconectando"})]}),r.jsxs("span",{className:"brand-status",children:[r.jsx(Qu,{$color:pe?he.colors.status.NORMAL:he.colors.status.WARNING}),r.jsx("span",{children:pe?"Tempo real ativo":"Reconectando"})]})]})]}),r.jsx(po,{"aria-hidden":"true"}),r.jsxs(vv,{"aria-label":"Módulos do Pulso RMM",children:[r.jsxs(si,{type:"button",$active:L==="NETWORK","aria-current":L==="NETWORK"?"page":void 0,onClick:()=>X("NETWORK"),children:[r.jsx(ui,{size:13}),r.jsx("span",{children:"Rede"})]}),r.jsxs(si,{type:"button",$active:L==="MAP","aria-current":L==="MAP"?"page":void 0,onClick:()=>X("MAP"),children:[r.jsx(Ou,{size:13}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(si,{type:"button",$active:L==="MESSAGES","aria-current":L==="MESSAGES"?"page":void 0,onClick:()=>X("MESSAGES"),"data-testid":"nav-messages-tab",children:[r.jsx(ho,{size:13}),r.jsx("span",{children:"Mensagens"}),rn>0&&r.jsx("span",{className:"m-badge msg","data-testid":"nav-messages-badge",children:rn})]}),r.jsxs(si,{type:"button",$active:L==="INVENTORY","aria-current":L==="INVENTORY"?"page":void 0,onClick:()=>X("INVENTORY"),children:[r.jsx(Fu,{size:13}),r.jsx("span",{children:"Inventário"})]}),r.jsxs(si,{type:"button",$active:L==="MONITORING","aria-current":L==="MONITORING"?"page":void 0,onClick:()=>X("MONITORING"),"data-testid":"nav-monitoring-tab",children:[r.jsx(Eh,{size:13}),r.jsx("span",{children:"Monitoramento"}),un>0&&r.jsx("span",{className:"m-badge","data-testid":"nav-monitoring-badge",children:un})]}),r.jsxs(si,{type:"button",$active:L==="SETTINGS","aria-current":L==="SETTINGS"?"page":void 0,onClick:()=>X("SETTINGS"),children:[r.jsx(Ch,{size:13}),r.jsx("span",{children:"Configurações"})]})]}),L==="MAP"?r.jsxs(r.Fragment,{children:[r.jsx(po,{"aria-hidden":"true"}),r.jsxs(jv,{"aria-label":"Unidades de Saúde",children:[r.jsx(Yb,{units:h,selectedUnitId:x,neighborhoodFilter:Tt,onNeighborhoodFilterChange:zn,onSelectUnit:m=>{B(m),F(null),ze(null),Je("ALL"),Se(null),G("ISO")}}),Gt&&r.jsxs(kv,{children:[r.jsx(ra,{type:"button",$accent:!0,$iconOnly:!0,onClick:()=>vn("CREATE_UNIT"),title:"Cadastrar nova Unidade de Saúde","aria-label":"Cadastrar nova Unidade de Saúde",children:r.jsx(Lu,{size:14})}),Ie&&r.jsx(ra,{type:"button",$iconOnly:!0,onClick:()=>vn("EDIT_UNIT"),title:"Editar ou excluir unidade selecionada","aria-label":"Editar unidade selecionada",children:r.jsx(Dl,{size:14})})]})]})]}):r.jsx("div",{style:{flex:1}}),r.jsxs(Nv,{children:[r.jsxs(ra,{type:"button",onClick:Yn,title:"Baixar instalador autenticado do Agente Windows (.exe)",children:[r.jsx(Nh,{size:14}),r.jsx("span",{className:"hide-compact",children:"Agente"})]}),((Eo=e.user)==null?void 0:Eo.role)==="ADMIN_N2"&&r.jsxs(ra,{type:"button",$accent:!0,onClick:()=>p({open:!0,busy:!1,resultMsg:""}),title:"Enviar atualização silenciosa (OTA) para todas as máquinas",children:[r.jsx(xd,{size:14}),r.jsx("span",{className:"hide-compact",children:"Atualizar todos"})]}),r.jsx(po,{"aria-hidden":"true"}),r.jsxs(Rv,{title:e.user.email,children:[r.jsx("span",{className:"u-avatar",children:pm(e.user.name)}),r.jsxs("div",{className:"u-meta",children:[r.jsx("span",{className:"u-name",children:yd(e.user.name)}),r.jsx("span",{className:"u-role",children:dm[e.user.role]||e.user.role})]}),r.jsx(oa,{type:"button",$danger:!0,onClick:()=>Cr(""),title:"Encerrar sessão","aria-label":"Encerrar sessão",children:r.jsx(_h,{size:14})})]})]}),r.jsxs(_v,{type:"button","data-mobile-menu-btn":"true",$dotColor:un>0?"#C81E1E":"#0F766E",onClick:()=>it(!0),"aria-label":"Abrir menu de navegação","aria-expanded":dt,children:[r.jsx(Ih,{size:19}),(un>0||rn>0)&&r.jsx("span",{className:"menu-dot","aria-hidden":"true"})]})]}),L==="MAP"?r.jsxs(Iv,{children:[r.jsxs(Av,{children:[r.jsxs(Mv,{children:[r.jsx(Fv,{children:qn?r.jsxs(r.Fragment,{children:[r.jsx("span",{style:{fontFamily:he.fonts.mono,fontSize:"0.72rem",fontWeight:600,color:he.colors.textSecondary,padding:"0 8px"},children:`3D · ${xe}`}),r.jsxs(Un,{type:"button",onClick:()=>Vt(!1),title:"Expandir controles de visualização","aria-expanded":"false",children:[r.jsx(Bl,{size:14}),r.jsx("span",{children:"Visualização"})]})]}):r.jsxs(r.Fragment,{children:[r.jsx(Un,{type:"button",$active:xe==="ISO",onClick:()=>{ze(null),G("ISO")},title:"Visão geral isométrica da unidade",children:"Geral"}),r.jsx(Un,{type:"button",$active:xe==="TOP",onClick:()=>G("TOP"),title:"Vista superior em planta baixa",children:"Planta"}),r.jsxs(Un,{type:"button",$active:xe==="FIRST_PERSON","data-toolbar-action":"toggle-fp",onClick:()=>{if(xe==="FIRST_PERSON")Nt();else{const m=qr||((Ie==null?void 0:Ie.sectors)||[]).find(z=>Number(z.id)===Number(On==null?void 0:On.sector_id))||((Ie==null?void 0:Ie.sectors)||[])[0]||null;ut(m)}},title:xe==="FIRST_PERSON"?"Sair da 1ª pessoa e voltar à visão geral (Esc)":"Entrar na sala selecionada e navegar em 1ª pessoa",children:[r.jsx(Rh,{size:13}),r.jsx("span",{children:xe==="FIRST_PERSON"?"1ª Pessoa":"Entrar"})]}),r.jsx(Un,{type:"button",$active:xe==="FOCUS",onClick:()=>G("FOCUS"),title:"Aproximar no computador selecionado",children:"Foco"}),r.jsx(Un,{type:"button",$active:xe==="ORBIT",onClick:()=>G(m=>m==="ORBIT"?"ISO":"ORBIT"),title:"Giro orbital suave ao redor da unidade",children:"360°"}),Vr&&r.jsxs(r.Fragment,{children:[r.jsx(po,{"aria-hidden":"true"}),r.jsxs(Un,{type:"button","data-floor-btn":"ALL",$active:le==="ALL",onClick:()=>{Pe("ALL"),ze(null),(xe==="FIRST_PERSON"||xe==="SECTOR")&&G("ISO")},title:"Exibir prédio completo com todos os pavimentos",children:["Prédio (",Cn.length,")"]}),Cn.map(m=>r.jsxs(Un,{type:"button","data-floor-btn":String(m),$active:Number(le)===m,onClick:()=>{Pe(m),ze(null),(xe==="FIRST_PERSON"||xe==="SECTOR")&&G("ISO")},title:`Exibir ${m}º andar em corte aberto`,children:[m,"º Andar"]},`fl-btn-${m}`))]}),r.jsx(po,{"aria-hidden":"true"}),r.jsxs(Un,{type:"button",$active:Vs.furniture,onClick:()=>wo("furniture"),title:"Alternar mobiliário 3D",children:[r.jsx(Gy,{size:13}),r.jsx("span",{children:"Mobiliário"})]}),r.jsxs(Un,{type:"button",$active:Vs.labels,onClick:()=>wo("labels"),title:"Alternar rótulos das estações",children:[r.jsx(qy,{size:13}),r.jsx("span",{children:"Rótulos"})]}),r.jsxs(Un,{type:"button","data-quality-toggle":"true",$active:St==="HIGH",onClick:()=>{zt(m=>{const z=m==="HIGH"?"BALANCED":m==="BALANCED"?"FAST":"HIGH";try{window.localStorage.setItem("rmm.twinQuality",z)}catch{}return z})},title:"Alternar perfil gráfico: Realista (sombras 2K assadas) → Equilibrado (1K) → Fluido (máximo FPS para GPUs integradas)",children:[r.jsx(lg,{size:13}),r.jsx("span",{children:St==="HIGH"?"Realista":St==="BALANCED"?"Equilibrado":"Fluido"})]}),((Co=e.user)==null?void 0:Co.role)==="ADMIN_N2"&&Ie&&pr.hasWarning&&r.jsxs(r.Fragment,{children:[r.jsx(po,{"aria-hidden":"true"}),r.jsxs(Un,{type:"button","data-reorganize-layout":"true",disabled:ys,onClick:()=>Qs(Ie.id),title:`${pr.reason} Clique para balancear corredores sem perder nenhum computador.`,style:{color:"#B45309",background:"rgba(180, 83, 9, 0.10)"},children:[r.jsx(bo,{size:13}),r.jsx("span",{children:ys?"Organizando...":"Organizar corredores"})]})]}),r.jsx(po,{"aria-hidden":"true"}),r.jsx(Un,{type:"button",onClick:()=>Vt(!0),title:"Recolher barra de visualização","aria-label":"Recolher barra de visualização","aria-expanded":"true",children:r.jsx(Bl,{size:14,style:{transform:"rotate(180deg)"}})})]})}),(!qn||It!=="ALL")&&r.jsxs(zv,{role:"toolbar","aria-label":"Filtros operacionais do mapa",children:[S1.filter(m=>m.id!=="IDLE"||lt.supportsIdleCount>0||lt.idle>0).map(m=>{const z={ALL:lt.total,ONLINE:lt.online,WARNING:lt.warning,CRITICAL:lt.critical,OFFLINE:lt.offline,OFFLINE_24H:lt.offline24h,IDLE:lt.idle,MESSAGES:lt.withMessages},v={ALL:{dot:he.colors.textSecondary,tone:he.colors.textPrimary,bg:"rgba(30, 36, 32, 0.08)"},ONLINE:{dot:Ct.NORMAL.accent,tone:Ct.NORMAL.text,bg:Ct.NORMAL.pillBg},WARNING:{dot:Ct.WARNING.accent,tone:Ct.WARNING.text,bg:Ct.WARNING.pillBg},CRITICAL:{dot:Ct.CRITICAL.accent,tone:Ct.CRITICAL.text,bg:Ct.CRITICAL.pillBg},OFFLINE:{dot:Ct.OFFLINE.accent,tone:Ct.OFFLINE.text,bg:Ct.OFFLINE.pillBg},OFFLINE_24H:{dot:Ct.OFFLINE_24H.accent,tone:Ct.OFFLINE_24H.text,bg:Ct.OFFLINE_24H.pillBg},IDLE:{dot:"#475569",tone:"#334155",bg:"rgba(71, 85, 105, 0.12)"},MESSAGES:{dot:ua,tone:ua,bg:"rgba(15, 118, 110, 0.12)"}},P=v[m.id]||v.ALL,K=z[m.id]??0,be=It===m.id;return r.jsxs(Lv,{type:"button","data-map-filter":m.id,$active:be,$zero:K===0&&m.id!=="ALL",$dot:P.dot,$tone:P.tone,$activeBg:P.bg,"aria-pressed":be,onClick:()=>Je(ve=>ve===m.id&&m.id!=="ALL"?"ALL":m.id),children:[m.id==="MESSAGES"?r.jsx(ho,{size:11}):m.id==="OFFLINE_24H"?r.jsx(Bs,{size:11}):m.id==="IDLE"?r.jsx($h,{size:11}):m.id==="CRITICAL"?r.jsx(Jy,{size:11}):r.jsx("span",{className:"f-dot"}),r.jsx("span",{children:m.label}),r.jsx("span",{className:"f-cnt",children:K})]},m.id)}),It!=="ALL"&&r.jsxs(ed,{type:"button",onClick:()=>Je("ALL"),title:"Limpar filtro e voltar à visão geral",children:[r.jsx(kh,{size:11}),r.jsx("span",{children:"Limpar"})]})]})]}),r.jsxs(Dv,{children:[(()=>{const z=[...kt.map(P=>({machine:P,info:td(P,cn)})).filter(({info:P})=>P.isInactive24h).filter(({machine:P})=>!D.some(K=>Number(K.machine_id)===Number(P.id)&&K.metric_name==="INACTIVITY_24H"&&K.status!=="RESOLVED")).map(({machine:P,info:K})=>({id:`live-inact-${P.id}`,machine_id:P.id,hostname:P.hostname,unit_name:P.unit_name||(Ie==null?void 0:Ie.name)||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"Inativo >24h",message:K.mode==="OFFLINE"?`Sem comunicação há ${oi(K.seconds)} (>24h).`:`Ligado sem interação há ${oi(K.seconds)} (>24h).`})),...D],v=z.filter(P=>P.status!=="RESOLVED").length;return Z?r.jsxs(Bv,{type:"button",onClick:()=>Hr(!1),title:"Expandir painel lateral de rede, setores e alertas","aria-expanded":"false",children:[r.jsx(Ky,{size:15}),r.jsx("span",{children:"Painel"}),v>0&&r.jsx("span",{className:"alert-pill",children:v})]}):r.jsxs(Hv,{"data-twin-chrome":"left-rail","aria-label":"Resumo da rede, setores e alertas",children:[r.jsxs(Ju,{children:[r.jsxs(Zu,{children:[r.jsx("span",{className:"sec-title",children:"Resumo da unidade"}),r.jsxs("div",{className:"sec-actions",children:[r.jsxs("span",{className:"sec-meta",title:`Total global: ${H.total} PCs`,children:[lt.total," PCs"]}),r.jsx(oa,{type:"button",onClick:()=>Hr(!0),title:"Recolher painel lateral","aria-label":"Recolher painel lateral",children:r.jsx(Ld,{size:14})})]})]}),r.jsxs(Uv,{children:[r.jsxs(El,{$color:he.colors.status.NORMAL,children:[r.jsx("span",{className:"num",children:lt.online}),r.jsx("span",{className:"lbl",children:"Online"})]}),r.jsxs(El,{$color:he.colors.status.WARNING,children:[r.jsx("span",{className:"num",children:lt.warning}),r.jsx("span",{className:"lbl",children:"Atenção"})]}),r.jsxs(El,{$color:he.colors.status.CRITICAL,children:[r.jsx("span",{className:"num",children:lt.critical}),r.jsx("span",{className:"lbl",children:"Crítico"})]}),r.jsxs(El,{$color:he.colors.status.OFFLINE,children:[r.jsx("span",{className:"num",children:lt.offline}),r.jsx("span",{className:"lbl",children:"Offline"})]})]}),(lt.offline24h>0||lt.totalPendingMessages>0||lt.idle>0)&&r.jsxs(Ov,{children:[lt.offline24h>0&&r.jsxs(Xu,{type:"button",$color:"#9A3412",$bg:"#FFF7ED",$border:"rgba(234, 88, 12, 0.42)",onClick:()=>Je(P=>P==="OFFLINE_24H"?"ALL":"OFFLINE_24H"),title:"Filtrar máquinas offline há mais de 24 horas",children:[r.jsx(Bs,{size:11}),r.jsxs("span",{children:["Offline >24h: ",r.jsx("strong",{children:lt.offline24h})]})]}),lt.totalPendingMessages>0&&r.jsxs(Xu,{type:"button",$color:ua,$bg:"#F0FDFA",$border:"rgba(15, 118, 110, 0.38)",onClick:()=>Je(P=>P==="MESSAGES"?"ALL":"MESSAGES"),title:"Filtrar máquinas com mensagens pendentes de usuários",children:[r.jsx(ho,{size:11}),r.jsxs("span",{children:["Mensagens: ",r.jsx("strong",{children:lt.totalPendingMessages})]})]}),lt.idle>0&&r.jsxs(Xu,{type:"button",$color:"#475569",$bg:"#F8FAFC",$border:"rgba(100, 116, 139, 0.32)",onClick:()=>Je(P=>P==="IDLE"?"ALL":"IDLE"),title:"Filtrar máquinas online e ociosas",children:[r.jsx($h,{size:11}),r.jsxs("span",{children:["Ociosos: ",r.jsx("strong",{children:lt.idle})]})]})]})]}),r.jsxs(Ju,{children:[r.jsxs(Zu,{children:[r.jsxs("span",{className:"sec-title",children:["Setores",r.jsxs("span",{className:"sec-meta",children:["(",((Ie==null?void 0:Ie.sectors)||[]).length,")"]})]}),r.jsxs("div",{className:"sec-actions",children:[ie&&r.jsxs(ed,{type:"button",onClick:()=>{ze(null),G("ISO")},title:"Voltar para a visão geral da maquete",children:[r.jsx(kh,{size:12}),r.jsx("span",{children:"Geral"})]}),Gt&&Ie&&r.jsxs(ed,{type:"button",onClick:()=>vn("CREATE_SECTOR"),title:"Criar novo setor nesta unidade",children:[r.jsx(Lu,{size:12}),r.jsx("span",{children:"Setor"})]})]})]}),((Ie==null?void 0:Ie.sectors)||[]).length===0?r.jsxs(hm,{children:["Nenhum setor cadastrado."," ",Gt&&'Use "+ Setor" para adicionar uma sala.']}):r.jsx(Wv,{children:(Vr?Cn:[null]).map(P=>{const be=[...P===null?(Ie==null?void 0:Ie.sectors)||[]:((Ie==null?void 0:Ie.sectors)||[]).filter(ve=>Sr(ve)===P)].sort((ve,Xn)=>fe(ve.name||"").localeCompare(fe(Xn.name||""),"pt-BR",{numeric:!0,sensitivity:"base"}));return r.jsxs(en.Fragment,{children:[P!==null&&r.jsxs("button",{type:"button",onClick:()=>{Pe(P),ze(null),G("ISO")},style:{border:"none",background:Number(le)===P?"rgba(45, 106, 79, 0.08)":"transparent",color:Number(le)===P?he.colors.brandPrimary:he.colors.textMuted,fontSize:"0.67rem",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em",padding:"4px 6px",marginTop:P>1?6:0,borderRadius:5,display:"flex",justifyContent:"space-between",width:"100%",cursor:"pointer"},children:[r.jsx("span",{children:P===1?"1º Andar (Térreo)":`${P}º Andar`}),r.jsxs("span",{children:[be.length," salas"]})]}),be.map(ve=>{const Xn=kt.filter(Pt=>Number(Pt.sector_id)===Number(ve.id)),$t=ie===ve.id;return r.jsxs(Vv,{$selected:$t,onClick:()=>{$t?(ze(null),G("ISO")):(Vr&&Pe(Sr(ve)),ze(ve.id),G("SECTOR"))},title:`Filtrar e aproximar no setor ${fe(ve.name)}`,children:[r.jsxs("div",{className:"s-info",children:[r.jsx("div",{className:"s-name",children:fe(ve.name)}),r.jsx("div",{className:"s-code",children:ve.code})]}),r.jsxs("div",{className:"s-right",children:[r.jsx("span",{className:"s-count",children:Xn.length}),r.jsxs("div",{className:"s-controls",children:[r.jsx(oa,{type:"button",title:`Entrar em ${fe(ve.name)} (1ª pessoa)`,"aria-label":`Entrar em ${fe(ve.name)} em primeira pessoa`,onClick:Pt=>{Pt.stopPropagation(),ut(ve)},children:r.jsx(Rh,{size:13})}),Gt&&r.jsxs(r.Fragment,{children:[r.jsx(oa,{type:"button",title:`Editar setor ${fe(ve.name)}`,"aria-label":`Editar setor ${fe(ve.name)}`,onClick:Pt=>{Pt.stopPropagation(),vn("EDIT_SECTOR",ve)},children:r.jsx(Dl,{size:13})}),r.jsx(oa,{type:"button",$danger:!0,title:`Excluir setor ${fe(ve.name)}`,"aria-label":`Excluir setor ${fe(ve.name)}`,onClick:Pt=>{Pt.stopPropagation(),vn("DELETE_SECTOR",ve)},children:r.jsx(Gl,{size:13})})]})]})]})]},ve.id)})]},`rail-fl-${P??"all"}`)})})]}),r.jsxs(Ju,{children:[r.jsxs(Zu,{children:[r.jsx("span",{className:"sec-title",children:"Alertas recentes"}),r.jsxs("span",{className:"sec-meta",children:[v," ",v===1?"ativo":"ativos"]})]}),z.length===0?r.jsx(hm,{children:"Nenhum alerta crítico ou de inatividade (>24h) no momento."}):z.slice(0,5).map(P=>r.jsxs(Gv,{type:"button",$severity:P.severity,$clickable:!!P.machine_id,onClick:()=>{P.machine_id&&(F(Number(P.machine_id)),G("FOCUS"),bt())},title:P.machine_id?"Clique para focar esta estação":void 0,children:[r.jsxs("div",{className:"a-top",children:[r.jsx("span",{children:fe(P.hostname||`PC #${P.machine_id}`)}),r.jsx("span",{className:"a-tag",children:P.metric_name==="INACTIVITY_24H"&&P.status!=="RESOLVED"?"Inativo >24h":P.status||P.severity})]}),r.jsx("div",{className:"a-msg",children:fe(P.message)}),r.jsxs("div",{className:"a-meta",children:[fe(P.unit_name||""),P.external_ticket_id?` · #${P.external_ticket_id}`:""]})]},P.id||P.incident_key))]})]})})(),!Us&&(Re==null?void 0:Re.machine)&&r.jsxs(Pv,{type:"button","data-drawer-reopen":"true",onClick:()=>bt(),title:`Abrir inspetor de ${fe(Re.machine.hostname)}`,children:[r.jsx(ha,{size:14}),r.jsx("span",{children:fe(Re.machine.hostname)})]})]}),r.jsxs(qv,{children:[r.jsxs(Kv,{type:"button",$collapsed:at,onClick:()=>us(m=>!m),"aria-expanded":!at,"aria-controls":"rmm-bottom-dock","aria-label":at?"Expandir lista de computadores":"Recolher lista de computadores",children:[r.jsx("span",{className:"arrow","aria-hidden":"true",children:r.jsx(Bl,{size:13})}),r.jsx("span",{children:at?`${kt.length} ${kt.length===1?"estação":"estações"} na unidade`:"Ocultar estações"})]}),r.jsxs(Yv,{id:"rmm-bottom-dock",$collapsed:at,"aria-hidden":at,children:[r.jsxs(Qv,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"dock-title",children:fe((Ie==null?void 0:Ie.name)||"Unidade")}),r.jsxs("div",{className:"dock-sub",children:[k.length," de ",kt.length," estações"]})]}),r.jsxs("div",{className:"search-wrap",children:[r.jsx("span",{className:"search-icon",children:r.jsx(Od,{size:13})}),r.jsx("input",{className:"dock-search",type:"text","aria-label":"Filtrar estações por hostname, IP ou setor",placeholder:"Filtrar hostname, IP...",value:bn,onChange:m=>Ws(m.target.value)})]})]}),k.length===0&&r.jsxs("div",{style:{fontSize:"0.78rem",color:he.colors.textSecondary,display:"flex",alignItems:"center",gap:"12px"},children:[r.jsx("span",{children:"Nenhuma estação encontrada nesta unidade."}),r.jsx("button",{type:"button",onClick:Yn,style:{background:"transparent",border:"none",padding:0,cursor:"pointer",color:he.colors.brandPrimary,textDecoration:"underline",fontWeight:600,fontSize:"inherit"},children:"Baixar Agente (.exe)"})]}),k.map(m=>{const z=he.colors.status[m.health_status]||he.colors.status.NORMAL,v=(On==null?void 0:On.id)===m.id,P=Math.min(100,Math.max(0,Number(m.cpu_usage_pct||0))),K=Math.min(100,Math.max(0,Number(m.ram_usage_pct||0))),be=Math.min(100,Math.max(0,Number(m.disk_usage_pct||0))),ve=Math.max(0,Math.floor(Number(m.idle_seconds||0))),Xn=Id(m.agent_version,"2.3.0"),$t=td(m,cn),Pt=m.last_seen_at?Math.max(0,Math.floor((cn-new Date(m.last_seen_at).getTime())/1e3)):0,ws=$t.isInactive24h?`Inativo >24h (${oi($t.seconds)})`:m.health_status==="OFFLINE"?`Desligado há ${oi(Pt)}`:Xn?`Ativo (${m.agent_version||"2.2.0"})`:ve<180?`Em uso (${oi(ve)})`:`Ocioso há ${oi(ve)}`,$o=$t.isInactive24h?he.colors.status.CRITICAL:m.health_status==="OFFLINE"?he.colors.status.OFFLINE:ve<180?he.colors.status.NORMAL:he.colors.status.WARNING,Ro=m.health_status==="NORMAL"?"Online":m.health_status==="WARNING"?"Atenção":m.health_status==="CRITICAL"?"Crítico":"Offline";return r.jsxs(Xv,{type:"button",$selected:v,$inact:$t.isInactive24h,$prnOk:!!m.spooler_running,onClick:()=>{F(m.id),Qn(m),G("FOCUS"),bt()},children:[r.jsxs("div",{className:"n-top",children:[r.jsxs("span",{className:"n-sector",children:[r.jsx(Qu,{$color:z}),m.sector_code]}),r.jsx("span",{children:Ro})]}),r.jsxs("div",{className:"n-host",children:[r.jsx("span",{children:m.hostname}),r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[Number(m.pending_messages_count||0)>0&&r.jsxs("span",{title:`${m.pending_messages_count} mensagem(ns) pendente(s)`,style:{display:"inline-flex",alignItems:"center",gap:2,padding:"0 5px",borderRadius:999,background:"#F0FDFA",border:"1px solid rgba(15, 118, 110, 0.4)",color:ua,fontSize:"0.64rem",fontWeight:700},children:[r.jsx(ho,{size:10}),m.pending_messages_count]}),r.jsx("span",{className:"n-prn",title:m.spooler_running?"Spooler de impressão ativo":"Spooler de impressão parado",children:r.jsx(Ds,{size:13})})]})]}),r.jsxs("div",{className:"n-metrics",children:["CPU ",P.toFixed(0),"% · RAM ",K.toFixed(0),"% · ",m.ip_address]}),r.jsxs("div",{className:"n-activity",style:{color:$o},children:[$t.isInactive24h&&r.jsx(bo,{size:12}),r.jsx("span",{children:ws})]}),r.jsxs("div",{className:"n-bars",children:[r.jsx("div",{className:"bar-track",title:`CPU: ${P.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${P}%`,background:he.colors.status.NORMAL}})}),r.jsx("div",{className:"bar-track",title:`RAM: ${K.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${K}%`,background:he.colors.brandPrimaryLight}})}),r.jsx("div",{className:"bar-track",title:`Disco: ${be.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${be}%`,background:he.colors.status.OFFLINE}})})]})]},m.id)})]})]})]}),(!Z||Us&&Re)&&r.jsx(Tv,{onClick:()=>{Hr(!0),En(!1)},"aria-hidden":"true"}),Us&&Re&&r.jsx(mb,{token:e.token,diagnostics:Re,units:h,chatMessages:A,taskCatalog:Q,currentUser:e.user||{name:"Operador",role:"VIEWER"},requestedTab:Ze,policySyncNonce:_n,remoteSyncNonce:Lt,energySyncNonce:Qt,softwareSyncNonce:Wn,healthThresholds:At,onManageMachinePolicies:m=>{Gn("POLICIES"),Br(m||null),X("SETTINGS")},onOpenRemoteSettings:()=>{Gn("REMOTE"),X("SETTINGS")},onOpenMachineAudit:((vs=e.user)==null?void 0:vs.role)==="ADMIN_N2"?m=>{m!=null&&m.id&&(Mn({machineId:Number(m.id),hostname:m.hostname||"",ipAddress:m.ip_address||"",unitName:m.unit_name||"",sectorName:m.sector_name||"",nonce:Date.now()}),X("MONITORING"))}:null,onDispatchTask:ce,onLoadPrinters:Ce,onRefreshTelemetryNow:Be,onUpdateMachineAgent:Ue,onSendMessage:He,onAckMessages:pt,onUpdateLocation:Ge,onDeleteMachine:Ys,onFocusCamera:()=>G("FOCUS"),onClose:()=>En(!1)})]}):r.jsx(wv,{$lockScroll:L==="MESSAGES",children:r.jsxs(w.Suspense,{fallback:r.jsx(Sv,{children:"Carregando módulo..."}),children:[L==="NETWORK"&&r.jsx(gv,{units:h,allMachines:Gs,networkDevices:rt,energyByUnit:tt,nowTimestamp:cn,socketConnected:pe,onOpenUnitInMap:dn,onOpenMachineChatInMap:Ks,onRefreshFleet:()=>ct(e.token,x,ye)}),L==="MESSAGES"&&r.jsx(xv,{token:e.token,currentUser:e.user,units:h,allMachines:C,alerts:D,nowTimestamp:cn,targetMachineRequest:E,latestMessageEvent:ue,latestAckEvent:de,latestDeliveredEvent:je,latestTaskEvent:Fe,onOpenMachineInMap:vt,onRefreshUnits:()=>Te.getUnits(e.token).then(m=>g(m.units||[])).catch(()=>{})}),L==="INVENTORY"&&r.jsx(fv,{token:e.token,units:h,allMachines:C,networkDevices:rt,networkSyncNonce:Wt,softwareSyncNonce:Wn,latestDiscoveryEvent:et,currentUser:e.user,latestAgentVersion:(re==null?void 0:re.latest_version)||"2.15.0-native-exe",onOpenMachineInMap:vt,onOpenUnitInMap:(m,z)=>{const v=h.find(P=>Number(P.id)===Number(m));v&&dn(v),z&&yn(z)},onUpdateLocation:Ge,onRevokeMachine:yt,onDeleteMachine:Ys,onRefreshFleet:()=>ct(e.token,x,ye)}),L==="MONITORING"&&r.jsx(hv,{token:e.token,units:h,allMachines:C,alerts:D,networkAlerts:Ye,currentUser:e.user,latestAuditEvent:U,auditTargetRequest:Hs,onConsumeAuditTarget:()=>Mn(null),energySyncNonce:Qt,unseenAlertsCount:un,onMarkAlertsSeen:gs,onOpenMachineInMap:vt,onOpenEnergySettings:()=>{_r("TARIFF"),Gn("ENERGY"),X("SETTINGS")},onOpenPowerSchedules:()=>{_r("SHUTDOWN"),Gn("ENERGY"),X("SETTINGS")},onRefreshFleet:()=>ct(e.token,x,ye)}),L==="SETTINGS"&&r.jsx(mv,{token:e.token,currentUser:e.user,units:h,allMachines:C,agentInfo:re,onDownloadAgent:Yn,onRevokeMachine:yt,initialSection:Dr,energyInitialSubTab:Nr,policySyncNonce:_n,remoteSyncNonce:Lt,powerSyncNonce:Ft,policyTargetMachine:Er,onClearPolicyTarget:()=>Br(null),healthThresholds:At,onHealthThresholdsUpdated:m=>{m&&Vn(m),ct(e.token,x,ye)}})]})}),r.jsxs($v,{"aria-label":"Navegação rápida móvel","data-mobile-bottom-nav":"true",children:[r.jsxs(sa,{type:"button",$active:L==="NETWORK",onClick:()=>{it(!1),X("NETWORK")},children:[r.jsx(ui,{size:18}),r.jsx("span",{children:"Rede"})]}),r.jsxs(sa,{type:"button",$active:L==="MAP",onClick:()=>{it(!1),X("MAP")},children:[r.jsx(Ou,{size:18}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(sa,{type:"button",$active:L==="MESSAGES",$badgeTone:"msg",onClick:()=>{it(!1),X("MESSAGES")},children:[r.jsx(ho,{size:18}),r.jsx("span",{children:"Mensagens"}),rn>0&&r.jsx("span",{className:"b-badge",children:rn>99?"99+":rn})]}),r.jsxs(sa,{type:"button",$active:L==="INVENTORY",onClick:()=>{it(!1),X("INVENTORY")},children:[r.jsx(Fu,{size:18}),r.jsx("span",{children:"Inventário"})]}),r.jsxs(sa,{type:"button",$active:L==="MONITORING"||L==="SETTINGS"||dt,onClick:()=>it(m=>!m),children:[r.jsx(Ih,{size:18}),r.jsx("span",{children:"Mais"}),un>0&&r.jsx("span",{className:"b-badge",children:un>99?"99+":un})]})]}),dt&&r.jsx(Ev,{"data-mobile-nav-backdrop":"true",onClick:()=>it(!1),children:r.jsxs(Cv,{role:"dialog","aria-modal":"true","aria-label":"Menu de navegação Pulso RMM","data-mobile-nav-sheet":"true",onClick:m=>m.stopPropagation(),children:[r.jsxs("div",{className:"m-sheet-head",children:[r.jsxs(fm,{children:[r.jsx(Vl,{size:24}),r.jsxs("div",{className:"brand-copy",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx("span",{style:{fontSize:"0.7rem",color:he.colors.textSecondary},children:pe?"Tempo real ativo":"Reconectando"})]})]}),r.jsx(ra,{type:"button",$iconOnly:!0,onClick:()=>it(!1),"aria-label":"Fechar menu",style:{width:38,height:38},children:r.jsx(Lr,{size:18})})]}),r.jsxs("div",{className:"m-user-card",children:[r.jsx("span",{className:"m-avatar",children:pm(e.user.name)}),r.jsxs("div",{className:"m-user-meta",children:[r.jsx("span",{className:"m-user-name",children:yd(e.user.name)}),r.jsxs("span",{className:"m-user-role",children:[dm[e.user.role]||e.user.role," · ",e.user.email]})]})]}),r.jsxs("div",{className:"m-nav-list",children:[r.jsx("span",{className:"m-nav-section-label",children:"Módulos"}),r.jsx(br,{type:"button",$active:L==="NETWORK",onClick:()=>{X("NETWORK"),it(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(ui,{size:17}),r.jsx("span",{children:"Rede (NOC)"})]})}),r.jsx(br,{type:"button",$active:L==="MAP",onClick:()=>{X("MAP"),it(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Ou,{size:17}),r.jsx("span",{children:"Mapa 3D"})]})}),r.jsxs(br,{type:"button",$active:L==="MESSAGES",onClick:()=>{X("MESSAGES"),it(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(ho,{size:17}),r.jsx("span",{children:"Mensagens"})]}),rn>0&&r.jsx("span",{className:"item-badge msg",children:rn})]}),r.jsx(br,{type:"button",$active:L==="INVENTORY",onClick:()=>{X("INVENTORY"),it(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Fu,{size:17}),r.jsx("span",{children:"Inventário"})]})}),r.jsxs(br,{type:"button",$active:L==="MONITORING",onClick:()=>{X("MONITORING"),it(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(Eh,{size:17}),r.jsx("span",{children:"Monitoramento"})]}),un>0&&r.jsx("span",{className:"item-badge",children:un})]}),r.jsx(br,{type:"button",$active:L==="SETTINGS",onClick:()=>{X("SETTINGS"),it(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Ch,{size:17}),r.jsx("span",{children:"Configurações"})]})}),Gt&&L==="MAP"&&r.jsxs(r.Fragment,{children:[r.jsx("span",{className:"m-nav-section-label",children:"Unidade atual"}),r.jsx(br,{type:"button",onClick:()=>{it(!1),vn("CREATE_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Lu,{size:17}),r.jsx("span",{children:"Nova unidade de saúde"})]})}),Ie&&r.jsx(br,{type:"button",onClick:()=>{it(!1),vn("EDIT_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Dl,{size:17}),r.jsx("span",{children:"Editar unidade selecionada"})]})})]})]}),r.jsxs("div",{className:"m-sheet-footer",children:[r.jsx(br,{type:"button",onClick:()=>{it(!1),Yn()},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Nh,{size:17}),r.jsx("span",{children:"Baixar Agente (.exe)"})]})}),((Xs=e.user)==null?void 0:Xs.role)==="ADMIN_N2"&&r.jsx(br,{type:"button",onClick:()=>{it(!1),p({open:!0,busy:!1,resultMsg:""})},children:r.jsxs("span",{className:"item-left",children:[r.jsx(xd,{size:17}),r.jsx("span",{children:"Atualizar agentes (OTA)"})]})}),r.jsx(br,{type:"button",$danger:!0,onClick:()=>{it(!1),Cr("")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(_h,{size:17}),r.jsx("span",{children:"Encerrar sessão"})]})})]})]})})]}),r.jsx(lv,{isOpen:Kn.isOpen,initialMode:Kn.mode,units:h,activeUnit:Ie,targetSector:Kn.targetSector,machines:kt,onClose:wn,onCreateUnit:Kr,onUpdateUnit:xs,onDeleteUnit:va,onCreateSector:ko,onUpdateSector:No,onDeleteSector:wa,onApplyCorporateTemplate:((vi=e.user)==null?void 0:vi.role)==="ADMIN_N2"?bi:null,onReorganizeUnitLayout:((ja=e.user)==null?void 0:ja.role)==="ADMIN_N2"?Qs:null,defaultFloorLevel:le!=="ALL"?Number(le):1}),lr&&L==="MAP"&&r.jsx(Pb,{token:e.token,deviceId:lr,currentUser:e.user,syncNonce:Wt,onClose:()=>yn(null),onDeletedDevice:()=>{yn(null),ct(e.token,x,ye)},onUpdatedDevice:()=>ct(e.token,x,ye),onOpenProbeMachine:m=>{yn(null);const z=C.find(v=>Number(v.id)===Number(m));z&&vt(z)}}),d.open&&r.jsx(Jv,{onClick:()=>!d.busy&&p({open:!1,busy:!1,resultMsg:""}),children:r.jsxs(Zv,{onClick:m=>m.stopPropagation(),role:"dialog","aria-modal":"true",children:[r.jsx("h3",{children:"Confirmar atualização global de agentes"}),r.jsxs("p",{children:["Esta operação enviará ordem de atualização silenciosa (com verificação obrigatória SHA-256) para todas as ",r.jsxs("strong",{children:[H.total," estação(ões)"]})," cadastradas no painel."]}),d.resultMsg&&r.jsx("div",{className:"modal-result",children:d.resultMsg}),r.jsxs("div",{className:"modal-actions",children:[r.jsx(tw,{type:"button",disabled:d.busy,onClick:()=>p({open:!1,busy:!1,resultMsg:""}),children:d.resultMsg?"Fechar":"Cancelar"}),!d.resultMsg&&r.jsx(ew,{type:"button",disabled:d.busy,onClick:me,children:d.busy?"Enviando...":"Confirmar atualização"})]})]})})]})}Lx.createRoot(document.getElementById("root")).render(r.jsx(en.StrictMode,{children:r.jsx(nw,{})}));export{ow as $,Te as A,Od as B,Qh as C,pg as D,ql as E,uv as F,ag as G,Ch as H,$h as I,Lu as J,Xh as K,gb as L,ua as M,Yl as N,Pb as O,Lr as P,sr as Q,en as R,fw as S,di as T,li as U,xo as V,cv as W,Id as X,N1 as Y,Ph as Z,Nh as _,ug as a,Gy as a0,Bl as a1,gd as a2,Xy as a3,ai as a4,Dl as a5,Kl as a6,Gl as a7,Nl as a8,ui as a9,lg as aA,ha as aa,Ds as ab,Fd as ac,Fu as ad,aw as ae,og as af,Ki as ag,Wy as ah,iw as ai,Qy as aj,sw as ak,ig as al,Ld as am,E1 as an,Vl as ao,Ct as ap,lw as aq,cw as ar,uw as as,dw as at,he as au,Ou as av,pw as aw,e1 as ax,Vy as ay,Bu as az,Sr as b,mw as c,dg as d,ho as e,fe as f,fg as g,_ as h,hw as i,r as j,Jy as k,bo as l,Bs as m,Ls as n,Zy as o,ri as p,mg as q,w as r,xw as s,Rh as t,kh as u,gw as v,_1 as w,Lx as x,wd as y,Cx as z};
