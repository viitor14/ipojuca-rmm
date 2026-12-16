const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DigitalTwin3D-01nYMLFu.js","assets/assetLoader-DJ5sDX6u.js","assets/ModelShowcase-k3eBhwLv.js","assets/MonitoringAuditView-D7rkTE37.js","assets/RemoteRecordingPlayerModal-py_LROLI.js","assets/SettingsView-ukTtGh5L.js"])))=>i.map(i=>d[i]);
var Tx=Object.defineProperty;var Px=(e,o,i)=>o in e?Tx(e,o,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[o]=i;var rh=(e,o,i)=>Px(e,typeof o!="symbol"?o+"":o,i);(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))l(d);new MutationObserver(d=>{for(const p of d)if(p.type==="childList")for(const m of p.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&l(m)}).observe(document,{childList:!0,subtree:!0});function i(d){const p={};return d.integrity&&(p.integrity=d.integrity),d.referrerPolicy&&(p.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?p.credentials="include":d.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function l(d){if(d.ep)return;d.ep=!0;const p=i(d);fetch(d.href,p)}})();function Mx(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Cu={exports:{}},Ki={},$u={exports:{}},qe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var oh;function zx(){if(oh)return qe;oh=1;var e=Symbol.for("react.element"),o=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),p=Symbol.for("react.provider"),m=Symbol.for("react.context"),g=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),H=Symbol.for("react.memo"),C=Symbol.for("react.lazy"),I=Symbol.iterator;function L(S){return S===null||typeof S!="object"?null:(S=I&&S[I]||S["@@iterator"],typeof S=="function"?S:null)}var J={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},re=Object.assign,se={};function U(S,B,ke){this.props=S,this.context=B,this.refs=se,this.updater=ke||J}U.prototype.isReactComponent={},U.prototype.setState=function(S,B){if(typeof S!="object"&&typeof S!="function"&&S!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,S,B,"setState")},U.prototype.forceUpdate=function(S){this.updater.enqueueForceUpdate(this,S,"forceUpdate")};function V(){}V.prototype=U.prototype;function E(S,B,ke){this.props=S,this.context=B,this.refs=se,this.updater=ke||J}var R=E.prototype=new V;R.constructor=E,re(R,U.prototype),R.isPureReactComponent=!0;var de=Array.isArray,Q=Object.prototype.hasOwnProperty,he={current:null},ie={key:!0,ref:!0,__self:!0,__source:!0};function je(S,B,ke){var me,Me={},xe=null,G=null;if(B!=null)for(me in B.ref!==void 0&&(G=B.ref),B.key!==void 0&&(xe=""+B.key),B)Q.call(B,me)&&!ie.hasOwnProperty(me)&&(Me[me]=B[me]);var ce=arguments.length-2;if(ce===1)Me.children=ke;else if(1<ce){for(var Te=Array(ce),O=0;O<ce;O++)Te[O]=arguments[O+2];Me.children=Te}if(S&&S.defaultProps)for(me in ce=S.defaultProps,ce)Me[me]===void 0&&(Me[me]=ce[me]);return{$$typeof:e,type:S,key:xe,ref:G,props:Me,_owner:he.current}}function y(S,B){return{$$typeof:e,type:S.type,key:B,ref:S.ref,props:S.props,_owner:S._owner}}function Be(S){return typeof S=="object"&&S!==null&&S.$$typeof===e}function ge(S){var B={"=":"=0",":":"=2"};return"$"+S.replace(/[=:]/g,function(ke){return B[ke]})}var be=/\/+/g;function F(S,B){return typeof S=="object"&&S!==null&&S.key!=null?ge(""+S.key):B.toString(36)}function ae(S,B,ke,me,Me){var xe=typeof S;(xe==="undefined"||xe==="boolean")&&(S=null);var G=!1;if(S===null)G=!0;else switch(xe){case"string":case"number":G=!0;break;case"object":switch(S.$$typeof){case e:case o:G=!0}}if(G)return G=S,Me=Me(G),S=me===""?"."+F(G,0):me,de(Me)?(ke="",S!=null&&(ke=S.replace(be,"$&/")+"/"),ae(Me,B,ke,"",function(O){return O})):Me!=null&&(Be(Me)&&(Me=y(Me,ke+(!Me.key||G&&G.key===Me.key?"":(""+Me.key).replace(be,"$&/")+"/")+S)),B.push(Me)),1;if(G=0,me=me===""?".":me+":",de(S))for(var ce=0;ce<S.length;ce++){xe=S[ce];var Te=me+F(xe,ce);G+=ae(xe,B,ke,Te,Me)}else if(Te=L(S),typeof Te=="function")for(S=Te.call(S),ce=0;!(xe=S.next()).done;)xe=xe.value,Te=me+F(xe,ce++),G+=ae(xe,B,ke,Te,Me);else if(xe==="object")throw B=String(S),Error("Objects are not valid as a React child (found: "+(B==="[object Object]"?"object with keys {"+Object.keys(S).join(", ")+"}":B)+"). If you meant to render a collection of children, use an array instead.");return G}function ze(S,B,ke){if(S==null)return S;var me=[],Me=0;return ae(S,me,"","",function(xe){return B.call(ke,xe,Me++)}),me}function Re(S){if(S._status===-1){var B=S._result;B=B(),B.then(function(ke){(S._status===0||S._status===-1)&&(S._status=1,S._result=ke)},function(ke){(S._status===0||S._status===-1)&&(S._status=2,S._result=ke)}),S._status===-1&&(S._status=0,S._result=B)}if(S._status===1)return S._result.default;throw S._result}var Se={current:null},A={transition:null},W={ReactCurrentDispatcher:Se,ReactCurrentBatchConfig:A,ReactCurrentOwner:he};function X(){throw Error("act(...) is not supported in production builds of React.")}return qe.Children={map:ze,forEach:function(S,B,ke){ze(S,function(){B.apply(this,arguments)},ke)},count:function(S){var B=0;return ze(S,function(){B++}),B},toArray:function(S){return ze(S,function(B){return B})||[]},only:function(S){if(!Be(S))throw Error("React.Children.only expected to receive a single React element child.");return S}},qe.Component=U,qe.Fragment=i,qe.Profiler=d,qe.PureComponent=E,qe.StrictMode=l,qe.Suspense=x,qe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=W,qe.act=X,qe.cloneElement=function(S,B,ke){if(S==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+S+".");var me=re({},S.props),Me=S.key,xe=S.ref,G=S._owner;if(B!=null){if(B.ref!==void 0&&(xe=B.ref,G=he.current),B.key!==void 0&&(Me=""+B.key),S.type&&S.type.defaultProps)var ce=S.type.defaultProps;for(Te in B)Q.call(B,Te)&&!ie.hasOwnProperty(Te)&&(me[Te]=B[Te]===void 0&&ce!==void 0?ce[Te]:B[Te])}var Te=arguments.length-2;if(Te===1)me.children=ke;else if(1<Te){ce=Array(Te);for(var O=0;O<Te;O++)ce[O]=arguments[O+2];me.children=ce}return{$$typeof:e,type:S.type,key:Me,ref:xe,props:me,_owner:G}},qe.createContext=function(S){return S={$$typeof:m,_currentValue:S,_currentValue2:S,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},S.Provider={$$typeof:p,_context:S},S.Consumer=S},qe.createElement=je,qe.createFactory=function(S){var B=je.bind(null,S);return B.type=S,B},qe.createRef=function(){return{current:null}},qe.forwardRef=function(S){return{$$typeof:g,render:S}},qe.isValidElement=Be,qe.lazy=function(S){return{$$typeof:C,_payload:{_status:-1,_result:S},_init:Re}},qe.memo=function(S,B){return{$$typeof:H,type:S,compare:B===void 0?null:B}},qe.startTransition=function(S){var B=A.transition;A.transition={};try{S()}finally{A.transition=B}},qe.unstable_act=X,qe.useCallback=function(S,B){return Se.current.useCallback(S,B)},qe.useContext=function(S){return Se.current.useContext(S)},qe.useDebugValue=function(){},qe.useDeferredValue=function(S){return Se.current.useDeferredValue(S)},qe.useEffect=function(S,B){return Se.current.useEffect(S,B)},qe.useId=function(){return Se.current.useId()},qe.useImperativeHandle=function(S,B,ke){return Se.current.useImperativeHandle(S,B,ke)},qe.useInsertionEffect=function(S,B){return Se.current.useInsertionEffect(S,B)},qe.useLayoutEffect=function(S,B){return Se.current.useLayoutEffect(S,B)},qe.useMemo=function(S,B){return Se.current.useMemo(S,B)},qe.useReducer=function(S,B,ke){return Se.current.useReducer(S,B,ke)},qe.useRef=function(S){return Se.current.useRef(S)},qe.useState=function(S){return Se.current.useState(S)},qe.useSyncExternalStore=function(S,B,ke){return Se.current.useSyncExternalStore(S,B,ke)},qe.useTransition=function(){return Se.current.useTransition()},qe.version="18.3.1",qe}var sh;function Ed(){return sh||(sh=1,$u.exports=zx()),$u.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ih;function Lx(){if(ih)return Ki;ih=1;var e=Ed(),o=Symbol.for("react.element"),i=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,d=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,p={key:!0,ref:!0,__self:!0,__source:!0};function m(g,x,H){var C,I={},L=null,J=null;H!==void 0&&(L=""+H),x.key!==void 0&&(L=""+x.key),x.ref!==void 0&&(J=x.ref);for(C in x)l.call(x,C)&&!p.hasOwnProperty(C)&&(I[C]=x[C]);if(g&&g.defaultProps)for(C in x=g.defaultProps,x)I[C]===void 0&&(I[C]=x[C]);return{$$typeof:o,type:g,key:L,ref:J,props:I,_owner:d.current}}return Ki.Fragment=i,Ki.jsx=m,Ki.jsxs=m,Ki}var ah;function Ox(){return ah||(ah=1,Cu.exports=Lx()),Cu.exports}var r=Ox(),w=Ed();const Yt=Mx(w);var vl={},Ru={exports:{}},Pn={},Iu={exports:{}},Au={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var lh;function Fx(){return lh||(lh=1,(function(e){function o(A,W){var X=A.length;A.push(W);e:for(;0<X;){var S=X-1>>>1,B=A[S];if(0<d(B,W))A[S]=W,A[X]=B,X=S;else break e}}function i(A){return A.length===0?null:A[0]}function l(A){if(A.length===0)return null;var W=A[0],X=A.pop();if(X!==W){A[0]=X;e:for(var S=0,B=A.length,ke=B>>>1;S<ke;){var me=2*(S+1)-1,Me=A[me],xe=me+1,G=A[xe];if(0>d(Me,X))xe<B&&0>d(G,Me)?(A[S]=G,A[xe]=X,S=xe):(A[S]=Me,A[me]=X,S=me);else if(xe<B&&0>d(G,X))A[S]=G,A[xe]=X,S=xe;else break e}}return W}function d(A,W){var X=A.sortIndex-W.sortIndex;return X!==0?X:A.id-W.id}if(typeof performance=="object"&&typeof performance.now=="function"){var p=performance;e.unstable_now=function(){return p.now()}}else{var m=Date,g=m.now();e.unstable_now=function(){return m.now()-g}}var x=[],H=[],C=1,I=null,L=3,J=!1,re=!1,se=!1,U=typeof setTimeout=="function"?setTimeout:null,V=typeof clearTimeout=="function"?clearTimeout:null,E=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function R(A){for(var W=i(H);W!==null;){if(W.callback===null)l(H);else if(W.startTime<=A)l(H),W.sortIndex=W.expirationTime,o(x,W);else break;W=i(H)}}function de(A){if(se=!1,R(A),!re)if(i(x)!==null)re=!0,Re(Q);else{var W=i(H);W!==null&&Se(de,W.startTime-A)}}function Q(A,W){re=!1,se&&(se=!1,V(je),je=-1),J=!0;var X=L;try{for(R(W),I=i(x);I!==null&&(!(I.expirationTime>W)||A&&!ge());){var S=I.callback;if(typeof S=="function"){I.callback=null,L=I.priorityLevel;var B=S(I.expirationTime<=W);W=e.unstable_now(),typeof B=="function"?I.callback=B:I===i(x)&&l(x),R(W)}else l(x);I=i(x)}if(I!==null)var ke=!0;else{var me=i(H);me!==null&&Se(de,me.startTime-W),ke=!1}return ke}finally{I=null,L=X,J=!1}}var he=!1,ie=null,je=-1,y=5,Be=-1;function ge(){return!(e.unstable_now()-Be<y)}function be(){if(ie!==null){var A=e.unstable_now();Be=A;var W=!0;try{W=ie(!0,A)}finally{W?F():(he=!1,ie=null)}}else he=!1}var F;if(typeof E=="function")F=function(){E(be)};else if(typeof MessageChannel<"u"){var ae=new MessageChannel,ze=ae.port2;ae.port1.onmessage=be,F=function(){ze.postMessage(null)}}else F=function(){U(be,0)};function Re(A){ie=A,he||(he=!0,F())}function Se(A,W){je=U(function(){A(e.unstable_now())},W)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(A){A.callback=null},e.unstable_continueExecution=function(){re||J||(re=!0,Re(Q))},e.unstable_forceFrameRate=function(A){0>A||125<A?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):y=0<A?Math.floor(1e3/A):5},e.unstable_getCurrentPriorityLevel=function(){return L},e.unstable_getFirstCallbackNode=function(){return i(x)},e.unstable_next=function(A){switch(L){case 1:case 2:case 3:var W=3;break;default:W=L}var X=L;L=W;try{return A()}finally{L=X}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(A,W){switch(A){case 1:case 2:case 3:case 4:case 5:break;default:A=3}var X=L;L=A;try{return W()}finally{L=X}},e.unstable_scheduleCallback=function(A,W,X){var S=e.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?S+X:S):X=S,A){case 1:var B=-1;break;case 2:B=250;break;case 5:B=1073741823;break;case 4:B=1e4;break;default:B=5e3}return B=X+B,A={id:C++,callback:W,priorityLevel:A,startTime:X,expirationTime:B,sortIndex:-1},X>S?(A.sortIndex=X,o(H,A),i(x)===null&&A===i(H)&&(se?(V(je),je=-1):se=!0,Se(de,X-S))):(A.sortIndex=B,o(x,A),re||J||(re=!0,Re(Q))),A},e.unstable_shouldYield=ge,e.unstable_wrapCallback=function(A){var W=L;return function(){var X=L;L=W;try{return A.apply(this,arguments)}finally{L=X}}}})(Au)),Au}var ch;function Dx(){return ch||(ch=1,Iu.exports=Fx()),Iu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var uh;function Bx(){if(uh)return Pn;uh=1;var e=Ed(),o=Dx();function i(t){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+t,s=1;s<arguments.length;s++)n+="&args[]="+encodeURIComponent(arguments[s]);return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var l=new Set,d={};function p(t,n){m(t,n),m(t+"Capture",n)}function m(t,n){for(d[t]=n,t=0;t<n.length;t++)l.add(n[t])}var g=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),x=Object.prototype.hasOwnProperty,H=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,C={},I={};function L(t){return x.call(I,t)?!0:x.call(C,t)?!1:H.test(t)?I[t]=!0:(C[t]=!0,!1)}function J(t,n,s,a){if(s!==null&&s.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return a?!1:s!==null?!s.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function re(t,n,s,a){if(n===null||typeof n>"u"||J(t,n,s,a))return!0;if(a)return!1;if(s!==null)switch(s.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function se(t,n,s,a,c,u,f){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=a,this.attributeNamespace=c,this.mustUseProperty=s,this.propertyName=t,this.type=n,this.sanitizeURL=u,this.removeEmptyString=f}var U={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){U[t]=new se(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var n=t[0];U[n]=new se(n,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){U[t]=new se(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){U[t]=new se(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){U[t]=new se(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){U[t]=new se(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){U[t]=new se(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){U[t]=new se(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){U[t]=new se(t,5,!1,t.toLowerCase(),null,!1,!1)});var V=/[\-:]([a-z])/g;function E(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var n=t.replace(V,E);U[n]=new se(n,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var n=t.replace(V,E);U[n]=new se(n,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var n=t.replace(V,E);U[n]=new se(n,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){U[t]=new se(t,1,!1,t.toLowerCase(),null,!1,!1)}),U.xlinkHref=new se("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){U[t]=new se(t,1,!1,t.toLowerCase(),null,!0,!0)});function R(t,n,s,a){var c=U.hasOwnProperty(n)?U[n]:null;(c!==null?c.type!==0:a||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(re(n,s,c,a)&&(s=null),a||c===null?L(n)&&(s===null?t.removeAttribute(n):t.setAttribute(n,""+s)):c.mustUseProperty?t[c.propertyName]=s===null?c.type===3?!1:"":s:(n=c.attributeName,a=c.attributeNamespace,s===null?t.removeAttribute(n):(c=c.type,s=c===3||c===4&&s===!0?"":""+s,a?t.setAttributeNS(a,n,s):t.setAttribute(n,s))))}var de=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Q=Symbol.for("react.element"),he=Symbol.for("react.portal"),ie=Symbol.for("react.fragment"),je=Symbol.for("react.strict_mode"),y=Symbol.for("react.profiler"),Be=Symbol.for("react.provider"),ge=Symbol.for("react.context"),be=Symbol.for("react.forward_ref"),F=Symbol.for("react.suspense"),ae=Symbol.for("react.suspense_list"),ze=Symbol.for("react.memo"),Re=Symbol.for("react.lazy"),Se=Symbol.for("react.offscreen"),A=Symbol.iterator;function W(t){return t===null||typeof t!="object"?null:(t=A&&t[A]||t["@@iterator"],typeof t=="function"?t:null)}var X=Object.assign,S;function B(t){if(S===void 0)try{throw Error()}catch(s){var n=s.stack.trim().match(/\n( *(at )?)/);S=n&&n[1]||""}return`
`+S+t}var ke=!1;function me(t,n){if(!t||ke)return"";ke=!0;var s=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(z){var a=z}Reflect.construct(t,[],n)}else{try{n.call()}catch(z){a=z}t.call(n.prototype)}else{try{throw Error()}catch(z){a=z}t()}}catch(z){if(z&&a&&typeof z.stack=="string"){for(var c=z.stack.split(`
`),u=a.stack.split(`
`),f=c.length-1,b=u.length-1;1<=f&&0<=b&&c[f]!==u[b];)b--;for(;1<=f&&0<=b;f--,b--)if(c[f]!==u[b]){if(f!==1||b!==1)do if(f--,b--,0>b||c[f]!==u[b]){var k=`
`+c[f].replace(" at new "," at ");return t.displayName&&k.includes("<anonymous>")&&(k=k.replace("<anonymous>",t.displayName)),k}while(1<=f&&0<=b);break}}}finally{ke=!1,Error.prepareStackTrace=s}return(t=t?t.displayName||t.name:"")?B(t):""}function Me(t){switch(t.tag){case 5:return B(t.type);case 16:return B("Lazy");case 13:return B("Suspense");case 19:return B("SuspenseList");case 0:case 2:case 15:return t=me(t.type,!1),t;case 11:return t=me(t.type.render,!1),t;case 1:return t=me(t.type,!0),t;default:return""}}function xe(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ie:return"Fragment";case he:return"Portal";case y:return"Profiler";case je:return"StrictMode";case F:return"Suspense";case ae:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case ge:return(t.displayName||"Context")+".Consumer";case Be:return(t._context.displayName||"Context")+".Provider";case be:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ze:return n=t.displayName||null,n!==null?n:xe(t.type)||"Memo";case Re:n=t._payload,t=t._init;try{return xe(t(n))}catch{}}return null}function G(t){var n=t.type;switch(t.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=n.render,t=t.displayName||t.name||"",n.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return xe(n);case 8:return n===je?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function ce(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Te(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function O(t){var n=Te(t)?"checked":"value",s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n),a=""+t[n];if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var c=s.get,u=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(f){a=""+f,u.call(this,f)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(f){a=""+f},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Qe(t){t._valueTracker||(t._valueTracker=O(t))}function nt(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var s=n.getValue(),a="";return t&&(a=Te(t)?t.checked?"true":"false":t.value),t=a,t!==s?(n.setValue(t),!0):!1}function St(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Pt(t,n){var s=n.checked;return X({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:s??t._wrapperState.initialChecked})}function Qt(t,n){var s=n.defaultValue==null?"":n.defaultValue,a=n.checked!=null?n.checked:n.defaultChecked;s=ce(n.value!=null?n.value:s),t._wrapperState={initialChecked:a,initialValue:s,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function lt(t,n){n=n.checked,n!=null&&R(t,"checked",n,!1)}function Xe(t,n){lt(t,n);var s=ce(n.value),a=n.type;if(s!=null)a==="number"?(s===0&&t.value===""||t.value!=s)&&(t.value=""+s):t.value!==""+s&&(t.value=""+s);else if(a==="submit"||a==="reset"){t.removeAttribute("value");return}n.hasOwnProperty("value")?Ht(t,n.type,s):n.hasOwnProperty("defaultValue")&&Ht(t,n.type,ce(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(t.defaultChecked=!!n.defaultChecked)}function Et(t,n,s){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var a=n.type;if(!(a!=="submit"&&a!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+t._wrapperState.initialValue,s||n===t.value||(t.value=n),t.defaultValue=n}s=t.name,s!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,s!==""&&(t.name=s)}function Ht(t,n,s){(n!=="number"||St(t.ownerDocument)!==t)&&(s==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+s&&(t.defaultValue=""+s))}var Xt=Array.isArray;function Ut(t,n,s,a){if(t=t.options,n){n={};for(var c=0;c<s.length;c++)n["$"+s[c]]=!0;for(s=0;s<t.length;s++)c=n.hasOwnProperty("$"+t[s].value),t[s].selected!==c&&(t[s].selected=c),c&&a&&(t[s].defaultSelected=!0)}else{for(s=""+ce(s),n=null,c=0;c<t.length;c++){if(t[c].value===s){t[c].selected=!0,a&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function xn(t,n){if(n.dangerouslySetInnerHTML!=null)throw Error(i(91));return X({},n,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function at(t,n){var s=n.value;if(s==null){if(s=n.children,n=n.defaultValue,s!=null){if(n!=null)throw Error(i(92));if(Xt(s)){if(1<s.length)throw Error(i(93));s=s[0]}n=s}n==null&&(n=""),s=n}t._wrapperState={initialValue:ce(s)}}function Nn(t,n){var s=ce(n.value),a=ce(n.defaultValue);s!=null&&(s=""+s,s!==t.value&&(t.value=s),n.defaultValue==null&&t.defaultValue!==s&&(t.defaultValue=s)),a!=null&&(t.defaultValue=""+a)}function Je(t){var n=t.textContent;n===t._wrapperState.initialValue&&n!==""&&n!==null&&(t.value=n)}function Wt(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Mt(t,n){return t==null||t==="http://www.w3.org/1999/xhtml"?Wt(n):t==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var cn,Jt=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,s,a,c){MSApp.execUnsafeLocalFunction(function(){return t(n,s,a,c)})}:t})(function(t,n){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=n;else{for(cn=cn||document.createElement("div"),cn.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=cn.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;n.firstChild;)t.appendChild(n.firstChild)}});function Rt(t,n){if(n){var s=t.firstChild;if(s&&s===t.lastChild&&s.nodeType===3){s.nodeValue=n;return}}t.textContent=n}var jt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},qn=["Webkit","ms","Moz","O"];Object.keys(jt).forEach(function(t){qn.forEach(function(n){n=n+t.charAt(0).toUpperCase()+t.substring(1),jt[n]=jt[t]})});function dr(t,n,s){return n==null||typeof n=="boolean"||n===""?"":s||typeof n!="number"||n===0||jt.hasOwnProperty(t)&&jt[t]?(""+n).trim():n+"px"}function Rr(t,n){t=t.style;for(var s in n)if(n.hasOwnProperty(s)){var a=s.indexOf("--")===0,c=dr(s,n[s],a);s==="float"&&(s="cssFloat"),a?t.setProperty(s,c):t[s]=c}}var zt=X({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function pr(t,n){if(n){if(zt[t]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(i(137,t));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(i(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(i(61))}if(n.style!=null&&typeof n.style!="object")throw Error(i(62))}}function Ir(t,n){if(t.indexOf("-")===-1)return typeof n.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ar=null;function Ze(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var q=null,Ue=null,pt=null;function Ko(t){if(t=Ti(t)){if(typeof q!="function")throw Error(i(280));var n=t.stateNode;n&&(n=Ma(n),q(t.stateNode,t.type,n))}}function Kr(t){Ue?pt?pt.push(t):pt=[t]:Ue=t}function Yr(){if(Ue){var t=Ue,n=pt;if(pt=Ue=null,Ko(t),n)for(t=0;t<n.length;t++)Ko(n[t])}}function Mn(t,n){return t(n)}function zn(){}var Tr=!1;function Ln(t,n,s){if(Tr)return t(n,s);Tr=!0;try{return Mn(t,n,s)}finally{Tr=!1,(Ue!==null||pt!==null)&&(zn(),Yr())}}function Pr(t,n){var s=t.stateNode;if(s===null)return null;var a=Ma(s);if(a===null)return null;s=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break e;default:t=!1}if(t)return null;if(s&&typeof s!="function")throw Error(i(231,n,typeof s));return s}var Qr=!1;if(g)try{var Kn={};Object.defineProperty(Kn,"passive",{get:function(){Qr=!0}}),window.addEventListener("test",Kn,Kn),window.removeEventListener("test",Kn,Kn)}catch{Qr=!1}function yt(t,n,s,a,c,u,f,b,k){var z=Array.prototype.slice.call(arguments,3);try{n.apply(s,z)}catch(ee){this.onError(ee)}}var yn=!1,dt=null,fr=!1,Yn=null,Zt={onError:function(t){yn=!0,dt=t}};function hr(t,n,s,a,c,u,f,b,k){yn=!1,dt=null,yt.apply(Zt,arguments)}function Mr(t,n,s,a,c,u,f,b,k){if(hr.apply(this,arguments),yn){if(yn){var z=dt;yn=!1,dt=null}else throw Error(i(198));fr||(fr=!0,Yn=z)}}function ct(t){var n=t,s=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(s=n.return),t=n.return;while(t)}return n.tag===3?s:null}function un(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function K(t){if(ct(t)!==t)throw Error(i(188))}function bo(t){var n=t.alternate;if(!n){if(n=ct(t),n===null)throw Error(i(188));return n!==t?null:t}for(var s=t,a=n;;){var c=s.return;if(c===null)break;var u=c.alternate;if(u===null){if(a=c.return,a!==null){s=a;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===s)return K(c),t;if(u===a)return K(c),n;u=u.sibling}throw Error(i(188))}if(s.return!==a.return)s=c,a=u;else{for(var f=!1,b=c.child;b;){if(b===s){f=!0,s=c,a=u;break}if(b===a){f=!0,a=c,s=u;break}b=b.sibling}if(!f){for(b=u.child;b;){if(b===s){f=!0,s=u,a=c;break}if(b===a){f=!0,a=u,s=c;break}b=b.sibling}if(!f)throw Error(i(189))}}if(s.alternate!==a)throw Error(i(190))}if(s.tag!==3)throw Error(i(188));return s.stateNode.current===s?t:n}function zr(t){return t=bo(t),t!==null?Yo(t):null}function Yo(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var n=Yo(t);if(n!==null)return n;t=t.sibling}return null}var On=o.unstable_scheduleCallback,en=o.unstable_cancelCallback,Fn=o.unstable_shouldYield,Qn=o.unstable_requestPaint,et=o.unstable_now,Dn=o.unstable_getCurrentPriorityLevel,Qo=o.unstable_ImmediatePriority,ks=o.unstable_UserBlockingPriority,Xn=o.unstable_NormalPriority,Xo=o.unstable_LowPriority,Jn=o.unstable_IdlePriority,Xr=null,Ct=null;function vo(t){if(Ct&&typeof Ct.onCommitFiberRoot=="function")try{Ct.onCommitFiberRoot(Xr,t,void 0,(t.current.flags&128)===128)}catch{}}var dn=Math.clz32?Math.clz32:yi,Bn=Math.log,mr=Math.LN2;function yi(t){return t>>>=0,t===0?32:31-(Bn(t)/mr|0)|0}var Jr=64,ot=4194304;function _n(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Lt(t,n){var s=t.pendingLanes;if(s===0)return 0;var a=0,c=t.suspendedLanes,u=t.pingedLanes,f=s&268435455;if(f!==0){var b=f&~c;b!==0?a=_n(b):(u&=f,u!==0&&(a=_n(u)))}else f=s&~c,f!==0?a=_n(f):u!==0&&(a=_n(u));if(a===0)return 0;if(n!==0&&n!==a&&(n&c)===0&&(c=a&-a,u=n&-n,c>=u||c===16&&(u&4194240)!==0))return n;if((a&4)!==0&&(a|=s&16),n=t.entangledLanes,n!==0)for(t=t.entanglements,n&=a;0<n;)s=31-dn(n),c=1<<s,a|=t[s],n&=~c;return a}function bi(t,n){switch(t){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Pe(t,n){for(var s=t.suspendedLanes,a=t.pingedLanes,c=t.expirationTimes,u=t.pendingLanes;0<u;){var f=31-dn(u),b=1<<f,k=c[f];k===-1?((b&s)===0||(b&a)!==0)&&(c[f]=bi(b,n)):k<=n&&(t.expiredLanes|=b),u&=~b}}function Hn(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Lr(){var t=Jr;return Jr<<=1,(Jr&4194240)===0&&(Jr=64),t}function gr(t){for(var n=[],s=0;31>s;s++)n.push(t);return n}function En(t,n,s){t.pendingLanes|=n,n!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,n=31-dn(n),t[n]=s}function Zn(t,n){var s=t.pendingLanes&~n;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=n,t.mutableReadLanes&=n,t.entangledLanes&=n,n=t.entanglements;var a=t.eventTimes;for(t=t.expirationTimes;0<s;){var c=31-dn(s),u=1<<c;n[c]=0,a[c]=-1,t[c]=-1,s&=~u}}function Zr(t,n){var s=t.entangledLanes|=n;for(t=t.entanglements;s;){var a=31-dn(s),c=1<<a;c&n|t[a]&n&&(t[a]|=n),s&=~c}}var Ke=0;function wo(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var eo,er,So,pn,Jo,tn=!1,Un=[],Ye=null,j=null,D=null,oe=new Map,Ee=new Map,Fe=[],De="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function fe(t,n){switch(t){case"focusin":case"focusout":Ye=null;break;case"dragenter":case"dragleave":j=null;break;case"mouseover":case"mouseout":D=null;break;case"pointerover":case"pointerout":oe.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ee.delete(n.pointerId)}}function Ve(t,n,s,a,c,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:s,eventSystemFlags:a,nativeEvent:u,targetContainers:[c]},n!==null&&(n=Ti(n),n!==null&&er(n)),t):(t.eventSystemFlags|=a,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function Vt(t,n,s,a,c){switch(n){case"focusin":return Ye=Ve(Ye,t,n,s,a,c),!0;case"dragenter":return j=Ve(j,t,n,s,a,c),!0;case"mouseover":return D=Ve(D,t,n,s,a,c),!0;case"pointerover":var u=c.pointerId;return oe.set(u,Ve(oe.get(u)||null,t,n,s,a,c)),!0;case"gotpointercapture":return u=c.pointerId,Ee.set(u,Ve(Ee.get(u)||null,t,n,s,a,c)),!0}return!1}function We(t){var n=ns(t.target);if(n!==null){var s=ct(n);if(s!==null){if(n=s.tag,n===13){if(n=un(s),n!==null){t.blockedOn=n,Jo(t.priority,function(){So(s)});return}}else if(n===3&&s.stateNode.current.memoizedState.isDehydrated){t.blockedOn=s.tag===3?s.stateNode.containerInfo:null;return}}}t.blockedOn=null}function bt(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var s=no(t.domEventName,t.eventSystemFlags,n[0],t.nativeEvent);if(s===null){s=t.nativeEvent;var a=new s.constructor(s.type,s);Ar=a,s.target.dispatchEvent(a),Ar=null}else return n=Ti(s),n!==null&&er(n),t.blockedOn=s,!1;n.shift()}return!0}function ht(t,n,s){bt(t)&&s.delete(n)}function vt(){tn=!1,Ye!==null&&bt(Ye)&&(Ye=null),j!==null&&bt(j)&&(j=null),D!==null&&bt(D)&&(D=null),oe.forEach(ht),Ee.forEach(ht)}function sn(t,n){t.blockedOn===n&&(t.blockedOn=null,tn||(tn=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,vt)))}function Or(t){function n(c){return sn(c,t)}if(0<Un.length){sn(Un[0],t);for(var s=1;s<Un.length;s++){var a=Un[s];a.blockedOn===t&&(a.blockedOn=null)}}for(Ye!==null&&sn(Ye,t),j!==null&&sn(j,t),D!==null&&sn(D,t),oe.forEach(n),Ee.forEach(n),s=0;s<Fe.length;s++)a=Fe[s],a.blockedOn===t&&(a.blockedOn=null);for(;0<Fe.length&&(s=Fe[0],s.blockedOn===null);)We(s),s.blockedOn===null&&Fe.shift()}var xr=de.ReactCurrentBatchConfig,to=!0;function Ns(t,n,s,a){var c=Ke,u=xr.transition;xr.transition=null;try{Ke=1,ut(t,n,s,a)}finally{Ke=c,xr.transition=u}}function jo(t,n,s,a){var c=Ke,u=xr.transition;xr.transition=null;try{Ke=4,ut(t,n,s,a)}finally{Ke=c,xr.transition=u}}function ut(t,n,s,a){if(to){var c=no(t,n,s,a);if(c===null)yc(t,n,a,Ot,s),fe(t,a);else if(Vt(c,t,n,s,a))a.stopPropagation();else if(fe(t,a),n&4&&-1<De.indexOf(t)){for(;c!==null;){var u=Ti(c);if(u!==null&&eo(u),u=no(t,n,s,a),u===null&&yc(t,n,a,Ot,s),u===c)break;c=u}c!==null&&a.stopPropagation()}else yc(t,n,a,null,s)}}var Ot=null;function no(t,n,s,a){if(Ot=null,t=Ze(a),t=ns(t),t!==null)if(n=ct(t),n===null)t=null;else if(s=n.tag,s===13){if(t=un(n),t!==null)return t;t=null}else if(s===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null);return Ot=t,null}function Zo(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Dn()){case Qo:return 1;case ks:return 4;case Xn:case Xo:return 16;case Jn:return 536870912;default:return 16}default:return 16}}var Cn=null,ko=null,ro=null;function vi(){if(ro)return ro;var t,n=ko,s=n.length,a,c="value"in Cn?Cn.value:Cn.textContent,u=c.length;for(t=0;t<s&&n[t]===c[t];t++);var f=s-t;for(a=1;a<=f&&n[s-a]===c[u-a];a++);return ro=c.slice(t,1<a?1-a:void 0)}function _s(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function es(){return!0}function ja(){return!1}function bn(t){function n(s,a,c,u,f){this._reactName=s,this._targetInst=c,this.type=a,this.nativeEvent=u,this.target=f,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(s=t[b],this[b]=s?s(u):u[b]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?es:ja,this.isPropagationStopped=ja,this}return X(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var s=this.nativeEvent;s&&(s.preventDefault?s.preventDefault():typeof s.returnValue!="unknown"&&(s.returnValue=!1),this.isDefaultPrevented=es)},stopPropagation:function(){var s=this.nativeEvent;s&&(s.stopPropagation?s.stopPropagation():typeof s.cancelBubble!="unknown"&&(s.cancelBubble=!0),this.isPropagationStopped=es)},persist:function(){},isPersistent:es}),n}var No={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},wi=bn(No),_o=X({},No,{view:0,detail:0}),ka=bn(_o),Es,Cs,Eo,ts=X({},_o,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Fr,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Eo&&(Eo&&t.type==="mousemove"?(Es=t.screenX-Eo.screenX,Cs=t.screenY-Eo.screenY):Cs=Es=0,Eo=t),Es)},movementY:function(t){return"movementY"in t?t.movementY:Cs}}),Si=bn(ts),Na=X({},ts,{dataTransfer:0}),_a=bn(Na),Ea=X({},_o,{relatedTarget:0}),$s=bn(Ea),h=X({},No,{animationName:0,elapsedTime:0,pseudoElement:0}),P=bn(h),v=X({},No,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),M=bn(v),Y=X({},No,{data:0}),ye=bn(Y),ve={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},tr={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},It={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function At(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=It[t])?!!n[t]:!1}function Fr(){return At}var Rs=X({},_o,{key:function(t){if(t.key){var n=ve[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=_s(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?tr[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Fr,charCode:function(t){return t.type==="keypress"?_s(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?_s(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Is=bn(Rs),ji=X({},ts,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),yr=bn(ji),As=X({},_o,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Fr}),jg=bn(As),kg=X({},No,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ng=bn(kg),_g=X({},ts,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Eg=bn(_g),Cg=[9,13,27,32],lc=g&&"CompositionEvent"in window,ki=null;g&&"documentMode"in document&&(ki=document.documentMode);var $g=g&&"TextEvent"in window&&!ki,Kd=g&&(!lc||ki&&8<ki&&11>=ki),Yd=" ",Qd=!1;function Xd(t,n){switch(t){case"keyup":return Cg.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Jd(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ts=!1;function Rg(t,n){switch(t){case"compositionend":return Jd(n);case"keypress":return n.which!==32?null:(Qd=!0,Yd);case"textInput":return t=n.data,t===Yd&&Qd?null:t;default:return null}}function Ig(t,n){if(Ts)return t==="compositionend"||!lc&&Xd(t,n)?(t=vi(),ro=ko=Cn=null,Ts=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Kd&&n.locale!=="ko"?null:n.data;default:return null}}var Ag={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Zd(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Ag[t.type]:n==="textarea"}function ep(t,n,s,a){Kr(a),n=Aa(n,"onChange"),0<n.length&&(s=new wi("onChange","change",null,s,a),t.push({event:s,listeners:n}))}var Ni=null,_i=null;function Tg(t){yp(t,0)}function Ca(t){var n=Os(t);if(nt(n))return t}function Pg(t,n){if(t==="change")return n}var tp=!1;if(g){var cc;if(g){var uc="oninput"in document;if(!uc){var np=document.createElement("div");np.setAttribute("oninput","return;"),uc=typeof np.oninput=="function"}cc=uc}else cc=!1;tp=cc&&(!document.documentMode||9<document.documentMode)}function rp(){Ni&&(Ni.detachEvent("onpropertychange",op),_i=Ni=null)}function op(t){if(t.propertyName==="value"&&Ca(_i)){var n=[];ep(n,_i,t,Ze(t)),Ln(Tg,n)}}function Mg(t,n,s){t==="focusin"?(rp(),Ni=n,_i=s,Ni.attachEvent("onpropertychange",op)):t==="focusout"&&rp()}function zg(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Ca(_i)}function Lg(t,n){if(t==="click")return Ca(n)}function Og(t,n){if(t==="input"||t==="change")return Ca(n)}function Fg(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var br=typeof Object.is=="function"?Object.is:Fg;function Ei(t,n){if(br(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var s=Object.keys(t),a=Object.keys(n);if(s.length!==a.length)return!1;for(a=0;a<s.length;a++){var c=s[a];if(!x.call(n,c)||!br(t[c],n[c]))return!1}return!0}function sp(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function ip(t,n){var s=sp(t);t=0;for(var a;s;){if(s.nodeType===3){if(a=t+s.textContent.length,t<=n&&a>=n)return{node:s,offset:n-t};t=a}e:{for(;s;){if(s.nextSibling){s=s.nextSibling;break e}s=s.parentNode}s=void 0}s=sp(s)}}function ap(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?ap(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function lp(){for(var t=window,n=St();n instanceof t.HTMLIFrameElement;){try{var s=typeof n.contentWindow.location.href=="string"}catch{s=!1}if(s)t=n.contentWindow;else break;n=St(t.document)}return n}function dc(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}function Dg(t){var n=lp(),s=t.focusedElem,a=t.selectionRange;if(n!==s&&s&&s.ownerDocument&&ap(s.ownerDocument.documentElement,s)){if(a!==null&&dc(s)){if(n=a.start,t=a.end,t===void 0&&(t=n),"selectionStart"in s)s.selectionStart=n,s.selectionEnd=Math.min(t,s.value.length);else if(t=(n=s.ownerDocument||document)&&n.defaultView||window,t.getSelection){t=t.getSelection();var c=s.textContent.length,u=Math.min(a.start,c);a=a.end===void 0?u:Math.min(a.end,c),!t.extend&&u>a&&(c=a,a=u,u=c),c=ip(s,u);var f=ip(s,a);c&&f&&(t.rangeCount!==1||t.anchorNode!==c.node||t.anchorOffset!==c.offset||t.focusNode!==f.node||t.focusOffset!==f.offset)&&(n=n.createRange(),n.setStart(c.node,c.offset),t.removeAllRanges(),u>a?(t.addRange(n),t.extend(f.node,f.offset)):(n.setEnd(f.node,f.offset),t.addRange(n)))}}for(n=[],t=s;t=t.parentNode;)t.nodeType===1&&n.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<n.length;s++)t=n[s],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Bg=g&&"documentMode"in document&&11>=document.documentMode,Ps=null,pc=null,Ci=null,fc=!1;function cp(t,n,s){var a=s.window===s?s.document:s.nodeType===9?s:s.ownerDocument;fc||Ps==null||Ps!==St(a)||(a=Ps,"selectionStart"in a&&dc(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Ci&&Ei(Ci,a)||(Ci=a,a=Aa(pc,"onSelect"),0<a.length&&(n=new wi("onSelect","select",null,n,s),t.push({event:n,listeners:a}),n.target=Ps)))}function $a(t,n){var s={};return s[t.toLowerCase()]=n.toLowerCase(),s["Webkit"+t]="webkit"+n,s["Moz"+t]="moz"+n,s}var Ms={animationend:$a("Animation","AnimationEnd"),animationiteration:$a("Animation","AnimationIteration"),animationstart:$a("Animation","AnimationStart"),transitionend:$a("Transition","TransitionEnd")},hc={},up={};g&&(up=document.createElement("div").style,"AnimationEvent"in window||(delete Ms.animationend.animation,delete Ms.animationiteration.animation,delete Ms.animationstart.animation),"TransitionEvent"in window||delete Ms.transitionend.transition);function Ra(t){if(hc[t])return hc[t];if(!Ms[t])return t;var n=Ms[t],s;for(s in n)if(n.hasOwnProperty(s)&&s in up)return hc[t]=n[s];return t}var dp=Ra("animationend"),pp=Ra("animationiteration"),fp=Ra("animationstart"),hp=Ra("transitionend"),mp=new Map,gp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Co(t,n){mp.set(t,n),p(n,[t])}for(var mc=0;mc<gp.length;mc++){var gc=gp[mc],Hg=gc.toLowerCase(),Ug=gc[0].toUpperCase()+gc.slice(1);Co(Hg,"on"+Ug)}Co(dp,"onAnimationEnd"),Co(pp,"onAnimationIteration"),Co(fp,"onAnimationStart"),Co("dblclick","onDoubleClick"),Co("focusin","onFocus"),Co("focusout","onBlur"),Co(hp,"onTransitionEnd"),m("onMouseEnter",["mouseout","mouseover"]),m("onMouseLeave",["mouseout","mouseover"]),m("onPointerEnter",["pointerout","pointerover"]),m("onPointerLeave",["pointerout","pointerover"]),p("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),p("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),p("onBeforeInput",["compositionend","keypress","textInput","paste"]),p("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $i="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Wg=new Set("cancel close invalid load scroll toggle".split(" ").concat($i));function xp(t,n,s){var a=t.type||"unknown-event";t.currentTarget=s,Mr(a,n,void 0,t),t.currentTarget=null}function yp(t,n){n=(n&4)!==0;for(var s=0;s<t.length;s++){var a=t[s],c=a.event;a=a.listeners;e:{var u=void 0;if(n)for(var f=a.length-1;0<=f;f--){var b=a[f],k=b.instance,z=b.currentTarget;if(b=b.listener,k!==u&&c.isPropagationStopped())break e;xp(c,b,z),u=k}else for(f=0;f<a.length;f++){if(b=a[f],k=b.instance,z=b.currentTarget,b=b.listener,k!==u&&c.isPropagationStopped())break e;xp(c,b,z),u=k}}}if(fr)throw t=Yn,fr=!1,Yn=null,t}function mt(t,n){var s=n[kc];s===void 0&&(s=n[kc]=new Set);var a=t+"__bubble";s.has(a)||(bp(n,t,2,!1),s.add(a))}function xc(t,n,s){var a=0;n&&(a|=4),bp(s,t,a,n)}var Ia="_reactListening"+Math.random().toString(36).slice(2);function Ri(t){if(!t[Ia]){t[Ia]=!0,l.forEach(function(s){s!=="selectionchange"&&(Wg.has(s)||xc(s,!1,t),xc(s,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Ia]||(n[Ia]=!0,xc("selectionchange",!1,n))}}function bp(t,n,s,a){switch(Zo(n)){case 1:var c=Ns;break;case 4:c=jo;break;default:c=ut}s=c.bind(null,n,s,t),c=void 0,!Qr||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),a?c!==void 0?t.addEventListener(n,s,{capture:!0,passive:c}):t.addEventListener(n,s,!0):c!==void 0?t.addEventListener(n,s,{passive:c}):t.addEventListener(n,s,!1)}function yc(t,n,s,a,c){var u=a;if((n&1)===0&&(n&2)===0&&a!==null)e:for(;;){if(a===null)return;var f=a.tag;if(f===3||f===4){var b=a.stateNode.containerInfo;if(b===c||b.nodeType===8&&b.parentNode===c)break;if(f===4)for(f=a.return;f!==null;){var k=f.tag;if((k===3||k===4)&&(k=f.stateNode.containerInfo,k===c||k.nodeType===8&&k.parentNode===c))return;f=f.return}for(;b!==null;){if(f=ns(b),f===null)return;if(k=f.tag,k===5||k===6){a=u=f;continue e}b=b.parentNode}}a=a.return}Ln(function(){var z=u,ee=Ze(s),te=[];e:{var Z=mp.get(t);if(Z!==void 0){var we=wi,_e=t;switch(t){case"keypress":if(_s(s)===0)break e;case"keydown":case"keyup":we=Is;break;case"focusin":_e="focus",we=$s;break;case"focusout":_e="blur",we=$s;break;case"beforeblur":case"afterblur":we=$s;break;case"click":if(s.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":we=Si;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":we=_a;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":we=jg;break;case dp:case pp:case fp:we=P;break;case hp:we=Ng;break;case"scroll":we=ka;break;case"wheel":we=Eg;break;case"copy":case"cut":case"paste":we=M;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":we=yr}var Ce=(n&4)!==0,Tt=!Ce&&t==="scroll",$=Ce?Z!==null?Z+"Capture":null:Z;Ce=[];for(var N=z,T;N!==null;){T=N;var le=T.stateNode;if(T.tag===5&&le!==null&&(T=le,$!==null&&(le=Pr(N,$),le!=null&&Ce.push(Ii(N,le,T)))),Tt)break;N=N.return}0<Ce.length&&(Z=new we(Z,_e,null,s,ee),te.push({event:Z,listeners:Ce}))}}if((n&7)===0){e:{if(Z=t==="mouseover"||t==="pointerover",we=t==="mouseout"||t==="pointerout",Z&&s!==Ar&&(_e=s.relatedTarget||s.fromElement)&&(ns(_e)||_e[oo]))break e;if((we||Z)&&(Z=ee.window===ee?ee:(Z=ee.ownerDocument)?Z.defaultView||Z.parentWindow:window,we?(_e=s.relatedTarget||s.toElement,we=z,_e=_e?ns(_e):null,_e!==null&&(Tt=ct(_e),_e!==Tt||_e.tag!==5&&_e.tag!==6)&&(_e=null)):(we=null,_e=z),we!==_e)){if(Ce=Si,le="onMouseLeave",$="onMouseEnter",N="mouse",(t==="pointerout"||t==="pointerover")&&(Ce=yr,le="onPointerLeave",$="onPointerEnter",N="pointer"),Tt=we==null?Z:Os(we),T=_e==null?Z:Os(_e),Z=new Ce(le,N+"leave",we,s,ee),Z.target=Tt,Z.relatedTarget=T,le=null,ns(ee)===z&&(Ce=new Ce($,N+"enter",_e,s,ee),Ce.target=T,Ce.relatedTarget=Tt,le=Ce),Tt=le,we&&_e)t:{for(Ce=we,$=_e,N=0,T=Ce;T;T=zs(T))N++;for(T=0,le=$;le;le=zs(le))T++;for(;0<N-T;)Ce=zs(Ce),N--;for(;0<T-N;)$=zs($),T--;for(;N--;){if(Ce===$||$!==null&&Ce===$.alternate)break t;Ce=zs(Ce),$=zs($)}Ce=null}else Ce=null;we!==null&&vp(te,Z,we,Ce,!1),_e!==null&&Tt!==null&&vp(te,Tt,_e,Ce,!0)}}e:{if(Z=z?Os(z):window,we=Z.nodeName&&Z.nodeName.toLowerCase(),we==="select"||we==="input"&&Z.type==="file")var $e=Pg;else if(Zd(Z))if(tp)$e=Og;else{$e=zg;var Le=Mg}else(we=Z.nodeName)&&we.toLowerCase()==="input"&&(Z.type==="checkbox"||Z.type==="radio")&&($e=Lg);if($e&&($e=$e(t,z))){ep(te,$e,s,ee);break e}Le&&Le(t,Z,z),t==="focusout"&&(Le=Z._wrapperState)&&Le.controlled&&Z.type==="number"&&Ht(Z,"number",Z.value)}switch(Le=z?Os(z):window,t){case"focusin":(Zd(Le)||Le.contentEditable==="true")&&(Ps=Le,pc=z,Ci=null);break;case"focusout":Ci=pc=Ps=null;break;case"mousedown":fc=!0;break;case"contextmenu":case"mouseup":case"dragend":fc=!1,cp(te,s,ee);break;case"selectionchange":if(Bg)break;case"keydown":case"keyup":cp(te,s,ee)}var Oe;if(lc)e:{switch(t){case"compositionstart":var He="onCompositionStart";break e;case"compositionend":He="onCompositionEnd";break e;case"compositionupdate":He="onCompositionUpdate";break e}He=void 0}else Ts?Xd(t,s)&&(He="onCompositionEnd"):t==="keydown"&&s.keyCode===229&&(He="onCompositionStart");He&&(Kd&&s.locale!=="ko"&&(Ts||He!=="onCompositionStart"?He==="onCompositionEnd"&&Ts&&(Oe=vi()):(Cn=ee,ko="value"in Cn?Cn.value:Cn.textContent,Ts=!0)),Le=Aa(z,He),0<Le.length&&(He=new ye(He,t,null,s,ee),te.push({event:He,listeners:Le}),Oe?He.data=Oe:(Oe=Jd(s),Oe!==null&&(He.data=Oe)))),(Oe=$g?Rg(t,s):Ig(t,s))&&(z=Aa(z,"onBeforeInput"),0<z.length&&(ee=new ye("onBeforeInput","beforeinput",null,s,ee),te.push({event:ee,listeners:z}),ee.data=Oe))}yp(te,n)})}function Ii(t,n,s){return{instance:t,listener:n,currentTarget:s}}function Aa(t,n){for(var s=n+"Capture",a=[];t!==null;){var c=t,u=c.stateNode;c.tag===5&&u!==null&&(c=u,u=Pr(t,s),u!=null&&a.unshift(Ii(t,u,c)),u=Pr(t,n),u!=null&&a.push(Ii(t,u,c))),t=t.return}return a}function zs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function vp(t,n,s,a,c){for(var u=n._reactName,f=[];s!==null&&s!==a;){var b=s,k=b.alternate,z=b.stateNode;if(k!==null&&k===a)break;b.tag===5&&z!==null&&(b=z,c?(k=Pr(s,u),k!=null&&f.unshift(Ii(s,k,b))):c||(k=Pr(s,u),k!=null&&f.push(Ii(s,k,b)))),s=s.return}f.length!==0&&t.push({event:n,listeners:f})}var Vg=/\r\n?/g,Gg=/\u0000|\uFFFD/g;function wp(t){return(typeof t=="string"?t:""+t).replace(Vg,`
`).replace(Gg,"")}function Ta(t,n,s){if(n=wp(n),wp(t)!==n&&s)throw Error(i(425))}function Pa(){}var bc=null,vc=null;function wc(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Sc=typeof setTimeout=="function"?setTimeout:void 0,qg=typeof clearTimeout=="function"?clearTimeout:void 0,Sp=typeof Promise=="function"?Promise:void 0,Kg=typeof queueMicrotask=="function"?queueMicrotask:typeof Sp<"u"?function(t){return Sp.resolve(null).then(t).catch(Yg)}:Sc;function Yg(t){setTimeout(function(){throw t})}function jc(t,n){var s=n,a=0;do{var c=s.nextSibling;if(t.removeChild(s),c&&c.nodeType===8)if(s=c.data,s==="/$"){if(a===0){t.removeChild(c),Or(n);return}a--}else s!=="$"&&s!=="$?"&&s!=="$!"||a++;s=c}while(s);Or(n)}function $o(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return t}function jp(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var s=t.data;if(s==="$"||s==="$!"||s==="$?"){if(n===0)return t;n--}else s==="/$"&&n++}t=t.previousSibling}return null}var Ls=Math.random().toString(36).slice(2),Dr="__reactFiber$"+Ls,Ai="__reactProps$"+Ls,oo="__reactContainer$"+Ls,kc="__reactEvents$"+Ls,Qg="__reactListeners$"+Ls,Xg="__reactHandles$"+Ls;function ns(t){var n=t[Dr];if(n)return n;for(var s=t.parentNode;s;){if(n=s[oo]||s[Dr]){if(s=n.alternate,n.child!==null||s!==null&&s.child!==null)for(t=jp(t);t!==null;){if(s=t[Dr])return s;t=jp(t)}return n}t=s,s=t.parentNode}return null}function Ti(t){return t=t[Dr]||t[oo],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Os(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(i(33))}function Ma(t){return t[Ai]||null}var Nc=[],Fs=-1;function Ro(t){return{current:t}}function gt(t){0>Fs||(t.current=Nc[Fs],Nc[Fs]=null,Fs--)}function ft(t,n){Fs++,Nc[Fs]=t.current,t.current=n}var Io={},fn=Ro(Io),$n=Ro(!1),rs=Io;function Ds(t,n){var s=t.type.contextTypes;if(!s)return Io;var a=t.stateNode;if(a&&a.__reactInternalMemoizedUnmaskedChildContext===n)return a.__reactInternalMemoizedMaskedChildContext;var c={},u;for(u in s)c[u]=n[u];return a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=n,t.__reactInternalMemoizedMaskedChildContext=c),c}function Rn(t){return t=t.childContextTypes,t!=null}function za(){gt($n),gt(fn)}function kp(t,n,s){if(fn.current!==Io)throw Error(i(168));ft(fn,n),ft($n,s)}function Np(t,n,s){var a=t.stateNode;if(n=n.childContextTypes,typeof a.getChildContext!="function")return s;a=a.getChildContext();for(var c in a)if(!(c in n))throw Error(i(108,G(t)||"Unknown",c));return X({},s,a)}function La(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Io,rs=fn.current,ft(fn,t),ft($n,$n.current),!0}function _p(t,n,s){var a=t.stateNode;if(!a)throw Error(i(169));s?(t=Np(t,n,rs),a.__reactInternalMemoizedMergedChildContext=t,gt($n),gt(fn),ft(fn,t)):gt($n),ft($n,s)}var so=null,Oa=!1,_c=!1;function Ep(t){so===null?so=[t]:so.push(t)}function Jg(t){Oa=!0,Ep(t)}function Ao(){if(!_c&&so!==null){_c=!0;var t=0,n=Ke;try{var s=so;for(Ke=1;t<s.length;t++){var a=s[t];do a=a(!0);while(a!==null)}so=null,Oa=!1}catch(c){throw so!==null&&(so=so.slice(t+1)),On(Qo,Ao),c}finally{Ke=n,_c=!1}}return null}var Bs=[],Hs=0,Fa=null,Da=0,nr=[],rr=0,os=null,io=1,ao="";function ss(t,n){Bs[Hs++]=Da,Bs[Hs++]=Fa,Fa=t,Da=n}function Cp(t,n,s){nr[rr++]=io,nr[rr++]=ao,nr[rr++]=os,os=t;var a=io;t=ao;var c=32-dn(a)-1;a&=~(1<<c),s+=1;var u=32-dn(n)+c;if(30<u){var f=c-c%5;u=(a&(1<<f)-1).toString(32),a>>=f,c-=f,io=1<<32-dn(n)+c|s<<c|a,ao=u+t}else io=1<<u|s<<c|a,ao=t}function Ec(t){t.return!==null&&(ss(t,1),Cp(t,1,0))}function Cc(t){for(;t===Fa;)Fa=Bs[--Hs],Bs[Hs]=null,Da=Bs[--Hs],Bs[Hs]=null;for(;t===os;)os=nr[--rr],nr[rr]=null,ao=nr[--rr],nr[rr]=null,io=nr[--rr],nr[rr]=null}var Wn=null,Vn=null,wt=!1,vr=null;function $p(t,n){var s=ar(5,null,null,0);s.elementType="DELETED",s.stateNode=n,s.return=t,n=t.deletions,n===null?(t.deletions=[s],t.flags|=16):n.push(s)}function Rp(t,n){switch(t.tag){case 5:var s=t.type;return n=n.nodeType!==1||s.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(t.stateNode=n,Wn=t,Vn=$o(n.firstChild),!0):!1;case 6:return n=t.pendingProps===""||n.nodeType!==3?null:n,n!==null?(t.stateNode=n,Wn=t,Vn=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(s=os!==null?{id:io,overflow:ao}:null,t.memoizedState={dehydrated:n,treeContext:s,retryLane:1073741824},s=ar(18,null,null,0),s.stateNode=n,s.return=t,t.child=s,Wn=t,Vn=null,!0):!1;default:return!1}}function $c(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Rc(t){if(wt){var n=Vn;if(n){var s=n;if(!Rp(t,n)){if($c(t))throw Error(i(418));n=$o(s.nextSibling);var a=Wn;n&&Rp(t,n)?$p(a,s):(t.flags=t.flags&-4097|2,wt=!1,Wn=t)}}else{if($c(t))throw Error(i(418));t.flags=t.flags&-4097|2,wt=!1,Wn=t}}}function Ip(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Wn=t}function Ba(t){if(t!==Wn)return!1;if(!wt)return Ip(t),wt=!0,!1;var n;if((n=t.tag!==3)&&!(n=t.tag!==5)&&(n=t.type,n=n!=="head"&&n!=="body"&&!wc(t.type,t.memoizedProps)),n&&(n=Vn)){if($c(t))throw Ap(),Error(i(418));for(;n;)$p(t,n),n=$o(n.nextSibling)}if(Ip(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(i(317));e:{for(t=t.nextSibling,n=0;t;){if(t.nodeType===8){var s=t.data;if(s==="/$"){if(n===0){Vn=$o(t.nextSibling);break e}n--}else s!=="$"&&s!=="$!"&&s!=="$?"||n++}t=t.nextSibling}Vn=null}}else Vn=Wn?$o(t.stateNode.nextSibling):null;return!0}function Ap(){for(var t=Vn;t;)t=$o(t.nextSibling)}function Us(){Vn=Wn=null,wt=!1}function Ic(t){vr===null?vr=[t]:vr.push(t)}var Zg=de.ReactCurrentBatchConfig;function Pi(t,n,s){if(t=s.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(s._owner){if(s=s._owner,s){if(s.tag!==1)throw Error(i(309));var a=s.stateNode}if(!a)throw Error(i(147,t));var c=a,u=""+t;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===u?n.ref:(n=function(f){var b=c.refs;f===null?delete b[u]:b[u]=f},n._stringRef=u,n)}if(typeof t!="string")throw Error(i(284));if(!s._owner)throw Error(i(290,t))}return t}function Ha(t,n){throw t=Object.prototype.toString.call(n),Error(i(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t))}function Tp(t){var n=t._init;return n(t._payload)}function Pp(t){function n($,N){if(t){var T=$.deletions;T===null?($.deletions=[N],$.flags|=16):T.push(N)}}function s($,N){if(!t)return null;for(;N!==null;)n($,N),N=N.sibling;return null}function a($,N){for($=new Map;N!==null;)N.key!==null?$.set(N.key,N):$.set(N.index,N),N=N.sibling;return $}function c($,N){return $=Do($,N),$.index=0,$.sibling=null,$}function u($,N,T){return $.index=T,t?(T=$.alternate,T!==null?(T=T.index,T<N?($.flags|=2,N):T):($.flags|=2,N)):($.flags|=1048576,N)}function f($){return t&&$.alternate===null&&($.flags|=2),$}function b($,N,T,le){return N===null||N.tag!==6?(N=Su(T,$.mode,le),N.return=$,N):(N=c(N,T),N.return=$,N)}function k($,N,T,le){var $e=T.type;return $e===ie?ee($,N,T.props.children,le,T.key):N!==null&&(N.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===Re&&Tp($e)===N.type)?(le=c(N,T.props),le.ref=Pi($,N,T),le.return=$,le):(le=pl(T.type,T.key,T.props,null,$.mode,le),le.ref=Pi($,N,T),le.return=$,le)}function z($,N,T,le){return N===null||N.tag!==4||N.stateNode.containerInfo!==T.containerInfo||N.stateNode.implementation!==T.implementation?(N=ju(T,$.mode,le),N.return=$,N):(N=c(N,T.children||[]),N.return=$,N)}function ee($,N,T,le,$e){return N===null||N.tag!==7?(N=fs(T,$.mode,le,$e),N.return=$,N):(N=c(N,T),N.return=$,N)}function te($,N,T){if(typeof N=="string"&&N!==""||typeof N=="number")return N=Su(""+N,$.mode,T),N.return=$,N;if(typeof N=="object"&&N!==null){switch(N.$$typeof){case Q:return T=pl(N.type,N.key,N.props,null,$.mode,T),T.ref=Pi($,null,N),T.return=$,T;case he:return N=ju(N,$.mode,T),N.return=$,N;case Re:var le=N._init;return te($,le(N._payload),T)}if(Xt(N)||W(N))return N=fs(N,$.mode,T,null),N.return=$,N;Ha($,N)}return null}function Z($,N,T,le){var $e=N!==null?N.key:null;if(typeof T=="string"&&T!==""||typeof T=="number")return $e!==null?null:b($,N,""+T,le);if(typeof T=="object"&&T!==null){switch(T.$$typeof){case Q:return T.key===$e?k($,N,T,le):null;case he:return T.key===$e?z($,N,T,le):null;case Re:return $e=T._init,Z($,N,$e(T._payload),le)}if(Xt(T)||W(T))return $e!==null?null:ee($,N,T,le,null);Ha($,T)}return null}function we($,N,T,le,$e){if(typeof le=="string"&&le!==""||typeof le=="number")return $=$.get(T)||null,b(N,$,""+le,$e);if(typeof le=="object"&&le!==null){switch(le.$$typeof){case Q:return $=$.get(le.key===null?T:le.key)||null,k(N,$,le,$e);case he:return $=$.get(le.key===null?T:le.key)||null,z(N,$,le,$e);case Re:var Le=le._init;return we($,N,T,Le(le._payload),$e)}if(Xt(le)||W(le))return $=$.get(T)||null,ee(N,$,le,$e,null);Ha(N,le)}return null}function _e($,N,T,le){for(var $e=null,Le=null,Oe=N,He=N=0,on=null;Oe!==null&&He<T.length;He++){Oe.index>He?(on=Oe,Oe=null):on=Oe.sibling;var st=Z($,Oe,T[He],le);if(st===null){Oe===null&&(Oe=on);break}t&&Oe&&st.alternate===null&&n($,Oe),N=u(st,N,He),Le===null?$e=st:Le.sibling=st,Le=st,Oe=on}if(He===T.length)return s($,Oe),wt&&ss($,He),$e;if(Oe===null){for(;He<T.length;He++)Oe=te($,T[He],le),Oe!==null&&(N=u(Oe,N,He),Le===null?$e=Oe:Le.sibling=Oe,Le=Oe);return wt&&ss($,He),$e}for(Oe=a($,Oe);He<T.length;He++)on=we(Oe,$,He,T[He],le),on!==null&&(t&&on.alternate!==null&&Oe.delete(on.key===null?He:on.key),N=u(on,N,He),Le===null?$e=on:Le.sibling=on,Le=on);return t&&Oe.forEach(function(Bo){return n($,Bo)}),wt&&ss($,He),$e}function Ce($,N,T,le){var $e=W(T);if(typeof $e!="function")throw Error(i(150));if(T=$e.call(T),T==null)throw Error(i(151));for(var Le=$e=null,Oe=N,He=N=0,on=null,st=T.next();Oe!==null&&!st.done;He++,st=T.next()){Oe.index>He?(on=Oe,Oe=null):on=Oe.sibling;var Bo=Z($,Oe,st.value,le);if(Bo===null){Oe===null&&(Oe=on);break}t&&Oe&&Bo.alternate===null&&n($,Oe),N=u(Bo,N,He),Le===null?$e=Bo:Le.sibling=Bo,Le=Bo,Oe=on}if(st.done)return s($,Oe),wt&&ss($,He),$e;if(Oe===null){for(;!st.done;He++,st=T.next())st=te($,st.value,le),st!==null&&(N=u(st,N,He),Le===null?$e=st:Le.sibling=st,Le=st);return wt&&ss($,He),$e}for(Oe=a($,Oe);!st.done;He++,st=T.next())st=we(Oe,$,He,st.value,le),st!==null&&(t&&st.alternate!==null&&Oe.delete(st.key===null?He:st.key),N=u(st,N,He),Le===null?$e=st:Le.sibling=st,Le=st);return t&&Oe.forEach(function(Ax){return n($,Ax)}),wt&&ss($,He),$e}function Tt($,N,T,le){if(typeof T=="object"&&T!==null&&T.type===ie&&T.key===null&&(T=T.props.children),typeof T=="object"&&T!==null){switch(T.$$typeof){case Q:e:{for(var $e=T.key,Le=N;Le!==null;){if(Le.key===$e){if($e=T.type,$e===ie){if(Le.tag===7){s($,Le.sibling),N=c(Le,T.props.children),N.return=$,$=N;break e}}else if(Le.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===Re&&Tp($e)===Le.type){s($,Le.sibling),N=c(Le,T.props),N.ref=Pi($,Le,T),N.return=$,$=N;break e}s($,Le);break}else n($,Le);Le=Le.sibling}T.type===ie?(N=fs(T.props.children,$.mode,le,T.key),N.return=$,$=N):(le=pl(T.type,T.key,T.props,null,$.mode,le),le.ref=Pi($,N,T),le.return=$,$=le)}return f($);case he:e:{for(Le=T.key;N!==null;){if(N.key===Le)if(N.tag===4&&N.stateNode.containerInfo===T.containerInfo&&N.stateNode.implementation===T.implementation){s($,N.sibling),N=c(N,T.children||[]),N.return=$,$=N;break e}else{s($,N);break}else n($,N);N=N.sibling}N=ju(T,$.mode,le),N.return=$,$=N}return f($);case Re:return Le=T._init,Tt($,N,Le(T._payload),le)}if(Xt(T))return _e($,N,T,le);if(W(T))return Ce($,N,T,le);Ha($,T)}return typeof T=="string"&&T!==""||typeof T=="number"?(T=""+T,N!==null&&N.tag===6?(s($,N.sibling),N=c(N,T),N.return=$,$=N):(s($,N),N=Su(T,$.mode,le),N.return=$,$=N),f($)):s($,N)}return Tt}var Ws=Pp(!0),Mp=Pp(!1),Ua=Ro(null),Wa=null,Vs=null,Ac=null;function Tc(){Ac=Vs=Wa=null}function Pc(t){var n=Ua.current;gt(Ua),t._currentValue=n}function Mc(t,n,s){for(;t!==null;){var a=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),t===s)break;t=t.return}}function Gs(t,n){Wa=t,Ac=Vs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&n)!==0&&(In=!0),t.firstContext=null)}function or(t){var n=t._currentValue;if(Ac!==t)if(t={context:t,memoizedValue:n,next:null},Vs===null){if(Wa===null)throw Error(i(308));Vs=t,Wa.dependencies={lanes:0,firstContext:t}}else Vs=Vs.next=t;return n}var is=null;function zc(t){is===null?is=[t]:is.push(t)}function zp(t,n,s,a){var c=n.interleaved;return c===null?(s.next=s,zc(n)):(s.next=c.next,c.next=s),n.interleaved=s,lo(t,a)}function lo(t,n){t.lanes|=n;var s=t.alternate;for(s!==null&&(s.lanes|=n),s=t,t=t.return;t!==null;)t.childLanes|=n,s=t.alternate,s!==null&&(s.childLanes|=n),s=t,t=t.return;return s.tag===3?s.stateNode:null}var To=!1;function Lc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Lp(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function co(t,n){return{eventTime:t,lane:n,tag:0,payload:null,callback:null,next:null}}function Po(t,n,s){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(rt&2)!==0){var c=a.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),a.pending=n,lo(t,s)}return c=a.interleaved,c===null?(n.next=n,zc(a)):(n.next=c.next,c.next=n),a.interleaved=n,lo(t,s)}function Va(t,n,s){if(n=n.updateQueue,n!==null&&(n=n.shared,(s&4194240)!==0)){var a=n.lanes;a&=t.pendingLanes,s|=a,n.lanes=s,Zr(t,s)}}function Op(t,n){var s=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,s===a)){var c=null,u=null;if(s=s.firstBaseUpdate,s!==null){do{var f={eventTime:s.eventTime,lane:s.lane,tag:s.tag,payload:s.payload,callback:s.callback,next:null};u===null?c=u=f:u=u.next=f,s=s.next}while(s!==null);u===null?c=u=n:u=u.next=n}else c=u=n;s={baseState:a.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:a.shared,effects:a.effects},t.updateQueue=s;return}t=s.lastBaseUpdate,t===null?s.firstBaseUpdate=n:t.next=n,s.lastBaseUpdate=n}function Ga(t,n,s,a){var c=t.updateQueue;To=!1;var u=c.firstBaseUpdate,f=c.lastBaseUpdate,b=c.shared.pending;if(b!==null){c.shared.pending=null;var k=b,z=k.next;k.next=null,f===null?u=z:f.next=z,f=k;var ee=t.alternate;ee!==null&&(ee=ee.updateQueue,b=ee.lastBaseUpdate,b!==f&&(b===null?ee.firstBaseUpdate=z:b.next=z,ee.lastBaseUpdate=k))}if(u!==null){var te=c.baseState;f=0,ee=z=k=null,b=u;do{var Z=b.lane,we=b.eventTime;if((a&Z)===Z){ee!==null&&(ee=ee.next={eventTime:we,lane:0,tag:b.tag,payload:b.payload,callback:b.callback,next:null});e:{var _e=t,Ce=b;switch(Z=n,we=s,Ce.tag){case 1:if(_e=Ce.payload,typeof _e=="function"){te=_e.call(we,te,Z);break e}te=_e;break e;case 3:_e.flags=_e.flags&-65537|128;case 0:if(_e=Ce.payload,Z=typeof _e=="function"?_e.call(we,te,Z):_e,Z==null)break e;te=X({},te,Z);break e;case 2:To=!0}}b.callback!==null&&b.lane!==0&&(t.flags|=64,Z=c.effects,Z===null?c.effects=[b]:Z.push(b))}else we={eventTime:we,lane:Z,tag:b.tag,payload:b.payload,callback:b.callback,next:null},ee===null?(z=ee=we,k=te):ee=ee.next=we,f|=Z;if(b=b.next,b===null){if(b=c.shared.pending,b===null)break;Z=b,b=Z.next,Z.next=null,c.lastBaseUpdate=Z,c.shared.pending=null}}while(!0);if(ee===null&&(k=te),c.baseState=k,c.firstBaseUpdate=z,c.lastBaseUpdate=ee,n=c.shared.interleaved,n!==null){c=n;do f|=c.lane,c=c.next;while(c!==n)}else u===null&&(c.shared.lanes=0);cs|=f,t.lanes=f,t.memoizedState=te}}function Fp(t,n,s){if(t=n.effects,n.effects=null,t!==null)for(n=0;n<t.length;n++){var a=t[n],c=a.callback;if(c!==null){if(a.callback=null,a=s,typeof c!="function")throw Error(i(191,c));c.call(a)}}}var Mi={},Br=Ro(Mi),zi=Ro(Mi),Li=Ro(Mi);function as(t){if(t===Mi)throw Error(i(174));return t}function Oc(t,n){switch(ft(Li,n),ft(zi,t),ft(Br,Mi),t=n.nodeType,t){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:Mt(null,"");break;default:t=t===8?n.parentNode:n,n=t.namespaceURI||null,t=t.tagName,n=Mt(n,t)}gt(Br),ft(Br,n)}function qs(){gt(Br),gt(zi),gt(Li)}function Dp(t){as(Li.current);var n=as(Br.current),s=Mt(n,t.type);n!==s&&(ft(zi,t),ft(Br,s))}function Fc(t){zi.current===t&&(gt(Br),gt(zi))}var kt=Ro(0);function qa(t){for(var n=t;n!==null;){if(n.tag===13){var s=n.memoizedState;if(s!==null&&(s=s.dehydrated,s===null||s.data==="$?"||s.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Dc=[];function Bc(){for(var t=0;t<Dc.length;t++)Dc[t]._workInProgressVersionPrimary=null;Dc.length=0}var Ka=de.ReactCurrentDispatcher,Hc=de.ReactCurrentBatchConfig,ls=0,Nt=null,Gt=null,nn=null,Ya=!1,Oi=!1,Fi=0,ex=0;function hn(){throw Error(i(321))}function Uc(t,n){if(n===null)return!1;for(var s=0;s<n.length&&s<t.length;s++)if(!br(t[s],n[s]))return!1;return!0}function Wc(t,n,s,a,c,u){if(ls=u,Nt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Ka.current=t===null||t.memoizedState===null?ox:sx,t=s(a,c),Oi){u=0;do{if(Oi=!1,Fi=0,25<=u)throw Error(i(301));u+=1,nn=Gt=null,n.updateQueue=null,Ka.current=ix,t=s(a,c)}while(Oi)}if(Ka.current=Ja,n=Gt!==null&&Gt.next!==null,ls=0,nn=Gt=Nt=null,Ya=!1,n)throw Error(i(300));return t}function Vc(){var t=Fi!==0;return Fi=0,t}function Hr(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return nn===null?Nt.memoizedState=nn=t:nn=nn.next=t,nn}function sr(){if(Gt===null){var t=Nt.alternate;t=t!==null?t.memoizedState:null}else t=Gt.next;var n=nn===null?Nt.memoizedState:nn.next;if(n!==null)nn=n,Gt=t;else{if(t===null)throw Error(i(310));Gt=t,t={memoizedState:Gt.memoizedState,baseState:Gt.baseState,baseQueue:Gt.baseQueue,queue:Gt.queue,next:null},nn===null?Nt.memoizedState=nn=t:nn=nn.next=t}return nn}function Di(t,n){return typeof n=="function"?n(t):n}function Gc(t){var n=sr(),s=n.queue;if(s===null)throw Error(i(311));s.lastRenderedReducer=t;var a=Gt,c=a.baseQueue,u=s.pending;if(u!==null){if(c!==null){var f=c.next;c.next=u.next,u.next=f}a.baseQueue=c=u,s.pending=null}if(c!==null){u=c.next,a=a.baseState;var b=f=null,k=null,z=u;do{var ee=z.lane;if((ls&ee)===ee)k!==null&&(k=k.next={lane:0,action:z.action,hasEagerState:z.hasEagerState,eagerState:z.eagerState,next:null}),a=z.hasEagerState?z.eagerState:t(a,z.action);else{var te={lane:ee,action:z.action,hasEagerState:z.hasEagerState,eagerState:z.eagerState,next:null};k===null?(b=k=te,f=a):k=k.next=te,Nt.lanes|=ee,cs|=ee}z=z.next}while(z!==null&&z!==u);k===null?f=a:k.next=b,br(a,n.memoizedState)||(In=!0),n.memoizedState=a,n.baseState=f,n.baseQueue=k,s.lastRenderedState=a}if(t=s.interleaved,t!==null){c=t;do u=c.lane,Nt.lanes|=u,cs|=u,c=c.next;while(c!==t)}else c===null&&(s.lanes=0);return[n.memoizedState,s.dispatch]}function qc(t){var n=sr(),s=n.queue;if(s===null)throw Error(i(311));s.lastRenderedReducer=t;var a=s.dispatch,c=s.pending,u=n.memoizedState;if(c!==null){s.pending=null;var f=c=c.next;do u=t(u,f.action),f=f.next;while(f!==c);br(u,n.memoizedState)||(In=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),s.lastRenderedState=u}return[u,a]}function Bp(){}function Hp(t,n){var s=Nt,a=sr(),c=n(),u=!br(a.memoizedState,c);if(u&&(a.memoizedState=c,In=!0),a=a.queue,Kc(Vp.bind(null,s,a,t),[t]),a.getSnapshot!==n||u||nn!==null&&nn.memoizedState.tag&1){if(s.flags|=2048,Bi(9,Wp.bind(null,s,a,c,n),void 0,null),rn===null)throw Error(i(349));(ls&30)!==0||Up(s,n,c)}return c}function Up(t,n,s){t.flags|=16384,t={getSnapshot:n,value:s},n=Nt.updateQueue,n===null?(n={lastEffect:null,stores:null},Nt.updateQueue=n,n.stores=[t]):(s=n.stores,s===null?n.stores=[t]:s.push(t))}function Wp(t,n,s,a){n.value=s,n.getSnapshot=a,Gp(n)&&qp(t)}function Vp(t,n,s){return s(function(){Gp(n)&&qp(t)})}function Gp(t){var n=t.getSnapshot;t=t.value;try{var s=n();return!br(t,s)}catch{return!0}}function qp(t){var n=lo(t,1);n!==null&&kr(n,t,1,-1)}function Kp(t){var n=Hr();return typeof t=="function"&&(t=t()),n.memoizedState=n.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Di,lastRenderedState:t},n.queue=t,t=t.dispatch=rx.bind(null,Nt,t),[n.memoizedState,t]}function Bi(t,n,s,a){return t={tag:t,create:n,destroy:s,deps:a,next:null},n=Nt.updateQueue,n===null?(n={lastEffect:null,stores:null},Nt.updateQueue=n,n.lastEffect=t.next=t):(s=n.lastEffect,s===null?n.lastEffect=t.next=t:(a=s.next,s.next=t,t.next=a,n.lastEffect=t)),t}function Yp(){return sr().memoizedState}function Qa(t,n,s,a){var c=Hr();Nt.flags|=t,c.memoizedState=Bi(1|n,s,void 0,a===void 0?null:a)}function Xa(t,n,s,a){var c=sr();a=a===void 0?null:a;var u=void 0;if(Gt!==null){var f=Gt.memoizedState;if(u=f.destroy,a!==null&&Uc(a,f.deps)){c.memoizedState=Bi(n,s,u,a);return}}Nt.flags|=t,c.memoizedState=Bi(1|n,s,u,a)}function Qp(t,n){return Qa(8390656,8,t,n)}function Kc(t,n){return Xa(2048,8,t,n)}function Xp(t,n){return Xa(4,2,t,n)}function Jp(t,n){return Xa(4,4,t,n)}function Zp(t,n){if(typeof n=="function")return t=t(),n(t),function(){n(null)};if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function ef(t,n,s){return s=s!=null?s.concat([t]):null,Xa(4,4,Zp.bind(null,n,t),s)}function Yc(){}function tf(t,n){var s=sr();n=n===void 0?null:n;var a=s.memoizedState;return a!==null&&n!==null&&Uc(n,a[1])?a[0]:(s.memoizedState=[t,n],t)}function nf(t,n){var s=sr();n=n===void 0?null:n;var a=s.memoizedState;return a!==null&&n!==null&&Uc(n,a[1])?a[0]:(t=t(),s.memoizedState=[t,n],t)}function rf(t,n,s){return(ls&21)===0?(t.baseState&&(t.baseState=!1,In=!0),t.memoizedState=s):(br(s,n)||(s=Lr(),Nt.lanes|=s,cs|=s,t.baseState=!0),n)}function tx(t,n){var s=Ke;Ke=s!==0&&4>s?s:4,t(!0);var a=Hc.transition;Hc.transition={};try{t(!1),n()}finally{Ke=s,Hc.transition=a}}function of(){return sr().memoizedState}function nx(t,n,s){var a=Oo(t);if(s={lane:a,action:s,hasEagerState:!1,eagerState:null,next:null},sf(t))af(n,s);else if(s=zp(t,n,s,a),s!==null){var c=wn();kr(s,t,a,c),lf(s,n,a)}}function rx(t,n,s){var a=Oo(t),c={lane:a,action:s,hasEagerState:!1,eagerState:null,next:null};if(sf(t))af(n,c);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var f=n.lastRenderedState,b=u(f,s);if(c.hasEagerState=!0,c.eagerState=b,br(b,f)){var k=n.interleaved;k===null?(c.next=c,zc(n)):(c.next=k.next,k.next=c),n.interleaved=c;return}}catch{}finally{}s=zp(t,n,c,a),s!==null&&(c=wn(),kr(s,t,a,c),lf(s,n,a))}}function sf(t){var n=t.alternate;return t===Nt||n!==null&&n===Nt}function af(t,n){Oi=Ya=!0;var s=t.pending;s===null?n.next=n:(n.next=s.next,s.next=n),t.pending=n}function lf(t,n,s){if((s&4194240)!==0){var a=n.lanes;a&=t.pendingLanes,s|=a,n.lanes=s,Zr(t,s)}}var Ja={readContext:or,useCallback:hn,useContext:hn,useEffect:hn,useImperativeHandle:hn,useInsertionEffect:hn,useLayoutEffect:hn,useMemo:hn,useReducer:hn,useRef:hn,useState:hn,useDebugValue:hn,useDeferredValue:hn,useTransition:hn,useMutableSource:hn,useSyncExternalStore:hn,useId:hn,unstable_isNewReconciler:!1},ox={readContext:or,useCallback:function(t,n){return Hr().memoizedState=[t,n===void 0?null:n],t},useContext:or,useEffect:Qp,useImperativeHandle:function(t,n,s){return s=s!=null?s.concat([t]):null,Qa(4194308,4,Zp.bind(null,n,t),s)},useLayoutEffect:function(t,n){return Qa(4194308,4,t,n)},useInsertionEffect:function(t,n){return Qa(4,2,t,n)},useMemo:function(t,n){var s=Hr();return n=n===void 0?null:n,t=t(),s.memoizedState=[t,n],t},useReducer:function(t,n,s){var a=Hr();return n=s!==void 0?s(n):n,a.memoizedState=a.baseState=n,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},a.queue=t,t=t.dispatch=nx.bind(null,Nt,t),[a.memoizedState,t]},useRef:function(t){var n=Hr();return t={current:t},n.memoizedState=t},useState:Kp,useDebugValue:Yc,useDeferredValue:function(t){return Hr().memoizedState=t},useTransition:function(){var t=Kp(!1),n=t[0];return t=tx.bind(null,t[1]),Hr().memoizedState=t,[n,t]},useMutableSource:function(){},useSyncExternalStore:function(t,n,s){var a=Nt,c=Hr();if(wt){if(s===void 0)throw Error(i(407));s=s()}else{if(s=n(),rn===null)throw Error(i(349));(ls&30)!==0||Up(a,n,s)}c.memoizedState=s;var u={value:s,getSnapshot:n};return c.queue=u,Qp(Vp.bind(null,a,u,t),[t]),a.flags|=2048,Bi(9,Wp.bind(null,a,u,s,n),void 0,null),s},useId:function(){var t=Hr(),n=rn.identifierPrefix;if(wt){var s=ao,a=io;s=(a&~(1<<32-dn(a)-1)).toString(32)+s,n=":"+n+"R"+s,s=Fi++,0<s&&(n+="H"+s.toString(32)),n+=":"}else s=ex++,n=":"+n+"r"+s.toString(32)+":";return t.memoizedState=n},unstable_isNewReconciler:!1},sx={readContext:or,useCallback:tf,useContext:or,useEffect:Kc,useImperativeHandle:ef,useInsertionEffect:Xp,useLayoutEffect:Jp,useMemo:nf,useReducer:Gc,useRef:Yp,useState:function(){return Gc(Di)},useDebugValue:Yc,useDeferredValue:function(t){var n=sr();return rf(n,Gt.memoizedState,t)},useTransition:function(){var t=Gc(Di)[0],n=sr().memoizedState;return[t,n]},useMutableSource:Bp,useSyncExternalStore:Hp,useId:of,unstable_isNewReconciler:!1},ix={readContext:or,useCallback:tf,useContext:or,useEffect:Kc,useImperativeHandle:ef,useInsertionEffect:Xp,useLayoutEffect:Jp,useMemo:nf,useReducer:qc,useRef:Yp,useState:function(){return qc(Di)},useDebugValue:Yc,useDeferredValue:function(t){var n=sr();return Gt===null?n.memoizedState=t:rf(n,Gt.memoizedState,t)},useTransition:function(){var t=qc(Di)[0],n=sr().memoizedState;return[t,n]},useMutableSource:Bp,useSyncExternalStore:Hp,useId:of,unstable_isNewReconciler:!1};function wr(t,n){if(t&&t.defaultProps){n=X({},n),t=t.defaultProps;for(var s in t)n[s]===void 0&&(n[s]=t[s]);return n}return n}function Qc(t,n,s,a){n=t.memoizedState,s=s(a,n),s=s==null?n:X({},n,s),t.memoizedState=s,t.lanes===0&&(t.updateQueue.baseState=s)}var Za={isMounted:function(t){return(t=t._reactInternals)?ct(t)===t:!1},enqueueSetState:function(t,n,s){t=t._reactInternals;var a=wn(),c=Oo(t),u=co(a,c);u.payload=n,s!=null&&(u.callback=s),n=Po(t,u,c),n!==null&&(kr(n,t,c,a),Va(n,t,c))},enqueueReplaceState:function(t,n,s){t=t._reactInternals;var a=wn(),c=Oo(t),u=co(a,c);u.tag=1,u.payload=n,s!=null&&(u.callback=s),n=Po(t,u,c),n!==null&&(kr(n,t,c,a),Va(n,t,c))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var s=wn(),a=Oo(t),c=co(s,a);c.tag=2,n!=null&&(c.callback=n),n=Po(t,c,a),n!==null&&(kr(n,t,a,s),Va(n,t,a))}};function cf(t,n,s,a,c,u,f){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,u,f):n.prototype&&n.prototype.isPureReactComponent?!Ei(s,a)||!Ei(c,u):!0}function uf(t,n,s){var a=!1,c=Io,u=n.contextType;return typeof u=="object"&&u!==null?u=or(u):(c=Rn(n)?rs:fn.current,a=n.contextTypes,u=(a=a!=null)?Ds(t,c):Io),n=new n(s,u),t.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Za,t.stateNode=n,n._reactInternals=t,a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=c,t.__reactInternalMemoizedMaskedChildContext=u),n}function df(t,n,s,a){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(s,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(s,a),n.state!==t&&Za.enqueueReplaceState(n,n.state,null)}function Xc(t,n,s,a){var c=t.stateNode;c.props=s,c.state=t.memoizedState,c.refs={},Lc(t);var u=n.contextType;typeof u=="object"&&u!==null?c.context=or(u):(u=Rn(n)?rs:fn.current,c.context=Ds(t,u)),c.state=t.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(Qc(t,n,u,s),c.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(n=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),n!==c.state&&Za.enqueueReplaceState(c,c.state,null),Ga(t,s,c,a),c.state=t.memoizedState),typeof c.componentDidMount=="function"&&(t.flags|=4194308)}function Ks(t,n){try{var s="",a=n;do s+=Me(a),a=a.return;while(a);var c=s}catch(u){c=`
Error generating stack: `+u.message+`
`+u.stack}return{value:t,source:n,stack:c,digest:null}}function Jc(t,n,s){return{value:t,source:null,stack:s??null,digest:n??null}}function Zc(t,n){try{console.error(n.value)}catch(s){setTimeout(function(){throw s})}}var ax=typeof WeakMap=="function"?WeakMap:Map;function pf(t,n,s){s=co(-1,s),s.tag=3,s.payload={element:null};var a=n.value;return s.callback=function(){il||(il=!0,hu=a),Zc(t,n)},s}function ff(t,n,s){s=co(-1,s),s.tag=3;var a=t.type.getDerivedStateFromError;if(typeof a=="function"){var c=n.value;s.payload=function(){return a(c)},s.callback=function(){Zc(t,n)}}var u=t.stateNode;return u!==null&&typeof u.componentDidCatch=="function"&&(s.callback=function(){Zc(t,n),typeof a!="function"&&(zo===null?zo=new Set([this]):zo.add(this));var f=n.stack;this.componentDidCatch(n.value,{componentStack:f!==null?f:""})}),s}function hf(t,n,s){var a=t.pingCache;if(a===null){a=t.pingCache=new ax;var c=new Set;a.set(n,c)}else c=a.get(n),c===void 0&&(c=new Set,a.set(n,c));c.has(s)||(c.add(s),t=wx.bind(null,t,n,s),n.then(t,t))}function mf(t){do{var n;if((n=t.tag===13)&&(n=t.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return t;t=t.return}while(t!==null);return null}function gf(t,n,s,a,c){return(t.mode&1)===0?(t===n?t.flags|=65536:(t.flags|=128,s.flags|=131072,s.flags&=-52805,s.tag===1&&(s.alternate===null?s.tag=17:(n=co(-1,1),n.tag=2,Po(s,n,1))),s.lanes|=1),t):(t.flags|=65536,t.lanes=c,t)}var lx=de.ReactCurrentOwner,In=!1;function vn(t,n,s,a){n.child=t===null?Mp(n,null,s,a):Ws(n,t.child,s,a)}function xf(t,n,s,a,c){s=s.render;var u=n.ref;return Gs(n,c),a=Wc(t,n,s,a,u,c),s=Vc(),t!==null&&!In?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,uo(t,n,c)):(wt&&s&&Ec(n),n.flags|=1,vn(t,n,a,c),n.child)}function yf(t,n,s,a,c){if(t===null){var u=s.type;return typeof u=="function"&&!wu(u)&&u.defaultProps===void 0&&s.compare===null&&s.defaultProps===void 0?(n.tag=15,n.type=u,bf(t,n,u,a,c)):(t=pl(s.type,null,a,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,(t.lanes&c)===0){var f=u.memoizedProps;if(s=s.compare,s=s!==null?s:Ei,s(f,a)&&t.ref===n.ref)return uo(t,n,c)}return n.flags|=1,t=Do(u,a),t.ref=n.ref,t.return=n,n.child=t}function bf(t,n,s,a,c){if(t!==null){var u=t.memoizedProps;if(Ei(u,a)&&t.ref===n.ref)if(In=!1,n.pendingProps=a=u,(t.lanes&c)!==0)(t.flags&131072)!==0&&(In=!0);else return n.lanes=t.lanes,uo(t,n,c)}return eu(t,n,s,a,c)}function vf(t,n,s){var a=n.pendingProps,c=a.children,u=t!==null?t.memoizedState:null;if(a.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},ft(Qs,Gn),Gn|=s;else{if((s&1073741824)===0)return t=u!==null?u.baseLanes|s:s,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:t,cachePool:null,transitions:null},n.updateQueue=null,ft(Qs,Gn),Gn|=t,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},a=u!==null?u.baseLanes:s,ft(Qs,Gn),Gn|=a}else u!==null?(a=u.baseLanes|s,n.memoizedState=null):a=s,ft(Qs,Gn),Gn|=a;return vn(t,n,c,s),n.child}function wf(t,n){var s=n.ref;(t===null&&s!==null||t!==null&&t.ref!==s)&&(n.flags|=512,n.flags|=2097152)}function eu(t,n,s,a,c){var u=Rn(s)?rs:fn.current;return u=Ds(n,u),Gs(n,c),s=Wc(t,n,s,a,u,c),a=Vc(),t!==null&&!In?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,uo(t,n,c)):(wt&&a&&Ec(n),n.flags|=1,vn(t,n,s,c),n.child)}function Sf(t,n,s,a,c){if(Rn(s)){var u=!0;La(n)}else u=!1;if(Gs(n,c),n.stateNode===null)tl(t,n),uf(n,s,a),Xc(n,s,a,c),a=!0;else if(t===null){var f=n.stateNode,b=n.memoizedProps;f.props=b;var k=f.context,z=s.contextType;typeof z=="object"&&z!==null?z=or(z):(z=Rn(s)?rs:fn.current,z=Ds(n,z));var ee=s.getDerivedStateFromProps,te=typeof ee=="function"||typeof f.getSnapshotBeforeUpdate=="function";te||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b!==a||k!==z)&&df(n,f,a,z),To=!1;var Z=n.memoizedState;f.state=Z,Ga(n,a,f,c),k=n.memoizedState,b!==a||Z!==k||$n.current||To?(typeof ee=="function"&&(Qc(n,s,ee,a),k=n.memoizedState),(b=To||cf(n,s,b,a,Z,k,z))?(te||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=k),f.props=a,f.state=k,f.context=z,a=b):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{f=n.stateNode,Lp(t,n),b=n.memoizedProps,z=n.type===n.elementType?b:wr(n.type,b),f.props=z,te=n.pendingProps,Z=f.context,k=s.contextType,typeof k=="object"&&k!==null?k=or(k):(k=Rn(s)?rs:fn.current,k=Ds(n,k));var we=s.getDerivedStateFromProps;(ee=typeof we=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b!==te||Z!==k)&&df(n,f,a,k),To=!1,Z=n.memoizedState,f.state=Z,Ga(n,a,f,c);var _e=n.memoizedState;b!==te||Z!==_e||$n.current||To?(typeof we=="function"&&(Qc(n,s,we,a),_e=n.memoizedState),(z=To||cf(n,s,z,a,Z,_e,k)||!1)?(ee||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(a,_e,k),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(a,_e,k)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||b===t.memoizedProps&&Z===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||b===t.memoizedProps&&Z===t.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=_e),f.props=a,f.state=_e,f.context=k,a=z):(typeof f.componentDidUpdate!="function"||b===t.memoizedProps&&Z===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||b===t.memoizedProps&&Z===t.memoizedState||(n.flags|=1024),a=!1)}return tu(t,n,s,a,u,c)}function tu(t,n,s,a,c,u){wf(t,n);var f=(n.flags&128)!==0;if(!a&&!f)return c&&_p(n,s,!1),uo(t,n,u);a=n.stateNode,lx.current=n;var b=f&&typeof s.getDerivedStateFromError!="function"?null:a.render();return n.flags|=1,t!==null&&f?(n.child=Ws(n,t.child,null,u),n.child=Ws(n,null,b,u)):vn(t,n,b,u),n.memoizedState=a.state,c&&_p(n,s,!0),n.child}function jf(t){var n=t.stateNode;n.pendingContext?kp(t,n.pendingContext,n.pendingContext!==n.context):n.context&&kp(t,n.context,!1),Oc(t,n.containerInfo)}function kf(t,n,s,a,c){return Us(),Ic(c),n.flags|=256,vn(t,n,s,a),n.child}var nu={dehydrated:null,treeContext:null,retryLane:0};function ru(t){return{baseLanes:t,cachePool:null,transitions:null}}function Nf(t,n,s){var a=n.pendingProps,c=kt.current,u=!1,f=(n.flags&128)!==0,b;if((b=f)||(b=t!==null&&t.memoizedState===null?!1:(c&2)!==0),b?(u=!0,n.flags&=-129):(t===null||t.memoizedState!==null)&&(c|=1),ft(kt,c&1),t===null)return Rc(n),t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((n.mode&1)===0?n.lanes=1:t.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(f=a.children,t=a.fallback,u?(a=n.mode,u=n.child,f={mode:"hidden",children:f},(a&1)===0&&u!==null?(u.childLanes=0,u.pendingProps=f):u=fl(f,a,0,null),t=fs(t,a,s,null),u.return=n,t.return=n,u.sibling=t,n.child=u,n.child.memoizedState=ru(s),n.memoizedState=nu,t):ou(n,f));if(c=t.memoizedState,c!==null&&(b=c.dehydrated,b!==null))return cx(t,n,f,a,b,c,s);if(u){u=a.fallback,f=n.mode,c=t.child,b=c.sibling;var k={mode:"hidden",children:a.children};return(f&1)===0&&n.child!==c?(a=n.child,a.childLanes=0,a.pendingProps=k,n.deletions=null):(a=Do(c,k),a.subtreeFlags=c.subtreeFlags&14680064),b!==null?u=Do(b,u):(u=fs(u,f,s,null),u.flags|=2),u.return=n,a.return=n,a.sibling=u,n.child=a,a=u,u=n.child,f=t.child.memoizedState,f=f===null?ru(s):{baseLanes:f.baseLanes|s,cachePool:null,transitions:f.transitions},u.memoizedState=f,u.childLanes=t.childLanes&~s,n.memoizedState=nu,a}return u=t.child,t=u.sibling,a=Do(u,{mode:"visible",children:a.children}),(n.mode&1)===0&&(a.lanes=s),a.return=n,a.sibling=null,t!==null&&(s=n.deletions,s===null?(n.deletions=[t],n.flags|=16):s.push(t)),n.child=a,n.memoizedState=null,a}function ou(t,n){return n=fl({mode:"visible",children:n},t.mode,0,null),n.return=t,t.child=n}function el(t,n,s,a){return a!==null&&Ic(a),Ws(n,t.child,null,s),t=ou(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function cx(t,n,s,a,c,u,f){if(s)return n.flags&256?(n.flags&=-257,a=Jc(Error(i(422))),el(t,n,f,a)):n.memoizedState!==null?(n.child=t.child,n.flags|=128,null):(u=a.fallback,c=n.mode,a=fl({mode:"visible",children:a.children},c,0,null),u=fs(u,c,f,null),u.flags|=2,a.return=n,u.return=n,a.sibling=u,n.child=a,(n.mode&1)!==0&&Ws(n,t.child,null,f),n.child.memoizedState=ru(f),n.memoizedState=nu,u);if((n.mode&1)===0)return el(t,n,f,null);if(c.data==="$!"){if(a=c.nextSibling&&c.nextSibling.dataset,a)var b=a.dgst;return a=b,u=Error(i(419)),a=Jc(u,a,void 0),el(t,n,f,a)}if(b=(f&t.childLanes)!==0,In||b){if(a=rn,a!==null){switch(f&-f){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(a.suspendedLanes|f))!==0?0:c,c!==0&&c!==u.retryLane&&(u.retryLane=c,lo(t,c),kr(a,t,c,-1))}return vu(),a=Jc(Error(i(421))),el(t,n,f,a)}return c.data==="$?"?(n.flags|=128,n.child=t.child,n=Sx.bind(null,t),c._reactRetry=n,null):(t=u.treeContext,Vn=$o(c.nextSibling),Wn=n,wt=!0,vr=null,t!==null&&(nr[rr++]=io,nr[rr++]=ao,nr[rr++]=os,io=t.id,ao=t.overflow,os=n),n=ou(n,a.children),n.flags|=4096,n)}function _f(t,n,s){t.lanes|=n;var a=t.alternate;a!==null&&(a.lanes|=n),Mc(t.return,n,s)}function su(t,n,s,a,c){var u=t.memoizedState;u===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:s,tailMode:c}:(u.isBackwards=n,u.rendering=null,u.renderingStartTime=0,u.last=a,u.tail=s,u.tailMode=c)}function Ef(t,n,s){var a=n.pendingProps,c=a.revealOrder,u=a.tail;if(vn(t,n,a.children,s),a=kt.current,(a&2)!==0)a=a&1|2,n.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&_f(t,s,n);else if(t.tag===19)_f(t,s,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}a&=1}if(ft(kt,a),(n.mode&1)===0)n.memoizedState=null;else switch(c){case"forwards":for(s=n.child,c=null;s!==null;)t=s.alternate,t!==null&&qa(t)===null&&(c=s),s=s.sibling;s=c,s===null?(c=n.child,n.child=null):(c=s.sibling,s.sibling=null),su(n,!1,c,s,u);break;case"backwards":for(s=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&qa(t)===null){n.child=c;break}t=c.sibling,c.sibling=s,s=c,c=t}su(n,!0,s,null,u);break;case"together":su(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function tl(t,n){(n.mode&1)===0&&t!==null&&(t.alternate=null,n.alternate=null,n.flags|=2)}function uo(t,n,s){if(t!==null&&(n.dependencies=t.dependencies),cs|=n.lanes,(s&n.childLanes)===0)return null;if(t!==null&&n.child!==t.child)throw Error(i(153));if(n.child!==null){for(t=n.child,s=Do(t,t.pendingProps),n.child=s,s.return=n;t.sibling!==null;)t=t.sibling,s=s.sibling=Do(t,t.pendingProps),s.return=n;s.sibling=null}return n.child}function ux(t,n,s){switch(n.tag){case 3:jf(n),Us();break;case 5:Dp(n);break;case 1:Rn(n.type)&&La(n);break;case 4:Oc(n,n.stateNode.containerInfo);break;case 10:var a=n.type._context,c=n.memoizedProps.value;ft(Ua,a._currentValue),a._currentValue=c;break;case 13:if(a=n.memoizedState,a!==null)return a.dehydrated!==null?(ft(kt,kt.current&1),n.flags|=128,null):(s&n.child.childLanes)!==0?Nf(t,n,s):(ft(kt,kt.current&1),t=uo(t,n,s),t!==null?t.sibling:null);ft(kt,kt.current&1);break;case 19:if(a=(s&n.childLanes)!==0,(t.flags&128)!==0){if(a)return Ef(t,n,s);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),ft(kt,kt.current),a)break;return null;case 22:case 23:return n.lanes=0,vf(t,n,s)}return uo(t,n,s)}var Cf,iu,$f,Rf;Cf=function(t,n){for(var s=n.child;s!==null;){if(s.tag===5||s.tag===6)t.appendChild(s.stateNode);else if(s.tag!==4&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===n)break;for(;s.sibling===null;){if(s.return===null||s.return===n)return;s=s.return}s.sibling.return=s.return,s=s.sibling}},iu=function(){},$f=function(t,n,s,a){var c=t.memoizedProps;if(c!==a){t=n.stateNode,as(Br.current);var u=null;switch(s){case"input":c=Pt(t,c),a=Pt(t,a),u=[];break;case"select":c=X({},c,{value:void 0}),a=X({},a,{value:void 0}),u=[];break;case"textarea":c=xn(t,c),a=xn(t,a),u=[];break;default:typeof c.onClick!="function"&&typeof a.onClick=="function"&&(t.onclick=Pa)}pr(s,a);var f;s=null;for(z in c)if(!a.hasOwnProperty(z)&&c.hasOwnProperty(z)&&c[z]!=null)if(z==="style"){var b=c[z];for(f in b)b.hasOwnProperty(f)&&(s||(s={}),s[f]="")}else z!=="dangerouslySetInnerHTML"&&z!=="children"&&z!=="suppressContentEditableWarning"&&z!=="suppressHydrationWarning"&&z!=="autoFocus"&&(d.hasOwnProperty(z)?u||(u=[]):(u=u||[]).push(z,null));for(z in a){var k=a[z];if(b=c!=null?c[z]:void 0,a.hasOwnProperty(z)&&k!==b&&(k!=null||b!=null))if(z==="style")if(b){for(f in b)!b.hasOwnProperty(f)||k&&k.hasOwnProperty(f)||(s||(s={}),s[f]="");for(f in k)k.hasOwnProperty(f)&&b[f]!==k[f]&&(s||(s={}),s[f]=k[f])}else s||(u||(u=[]),u.push(z,s)),s=k;else z==="dangerouslySetInnerHTML"?(k=k?k.__html:void 0,b=b?b.__html:void 0,k!=null&&b!==k&&(u=u||[]).push(z,k)):z==="children"?typeof k!="string"&&typeof k!="number"||(u=u||[]).push(z,""+k):z!=="suppressContentEditableWarning"&&z!=="suppressHydrationWarning"&&(d.hasOwnProperty(z)?(k!=null&&z==="onScroll"&&mt("scroll",t),u||b===k||(u=[])):(u=u||[]).push(z,k))}s&&(u=u||[]).push("style",s);var z=u;(n.updateQueue=z)&&(n.flags|=4)}},Rf=function(t,n,s,a){s!==a&&(n.flags|=4)};function Hi(t,n){if(!wt)switch(t.tailMode){case"hidden":n=t.tail;for(var s=null;n!==null;)n.alternate!==null&&(s=n),n=n.sibling;s===null?t.tail=null:s.sibling=null;break;case"collapsed":s=t.tail;for(var a=null;s!==null;)s.alternate!==null&&(a=s),s=s.sibling;a===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null}}function mn(t){var n=t.alternate!==null&&t.alternate.child===t.child,s=0,a=0;if(n)for(var c=t.child;c!==null;)s|=c.lanes|c.childLanes,a|=c.subtreeFlags&14680064,a|=c.flags&14680064,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)s|=c.lanes|c.childLanes,a|=c.subtreeFlags,a|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=a,t.childLanes=s,n}function dx(t,n,s){var a=n.pendingProps;switch(Cc(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return mn(n),null;case 1:return Rn(n.type)&&za(),mn(n),null;case 3:return a=n.stateNode,qs(),gt($n),gt(fn),Bc(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Ba(n)?n.flags|=4:t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,vr!==null&&(xu(vr),vr=null))),iu(t,n),mn(n),null;case 5:Fc(n);var c=as(Li.current);if(s=n.type,t!==null&&n.stateNode!=null)$f(t,n,s,a,c),t.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!a){if(n.stateNode===null)throw Error(i(166));return mn(n),null}if(t=as(Br.current),Ba(n)){a=n.stateNode,s=n.type;var u=n.memoizedProps;switch(a[Dr]=n,a[Ai]=u,t=(n.mode&1)!==0,s){case"dialog":mt("cancel",a),mt("close",a);break;case"iframe":case"object":case"embed":mt("load",a);break;case"video":case"audio":for(c=0;c<$i.length;c++)mt($i[c],a);break;case"source":mt("error",a);break;case"img":case"image":case"link":mt("error",a),mt("load",a);break;case"details":mt("toggle",a);break;case"input":Qt(a,u),mt("invalid",a);break;case"select":a._wrapperState={wasMultiple:!!u.multiple},mt("invalid",a);break;case"textarea":at(a,u),mt("invalid",a)}pr(s,u),c=null;for(var f in u)if(u.hasOwnProperty(f)){var b=u[f];f==="children"?typeof b=="string"?a.textContent!==b&&(u.suppressHydrationWarning!==!0&&Ta(a.textContent,b,t),c=["children",b]):typeof b=="number"&&a.textContent!==""+b&&(u.suppressHydrationWarning!==!0&&Ta(a.textContent,b,t),c=["children",""+b]):d.hasOwnProperty(f)&&b!=null&&f==="onScroll"&&mt("scroll",a)}switch(s){case"input":Qe(a),Et(a,u,!0);break;case"textarea":Qe(a),Je(a);break;case"select":case"option":break;default:typeof u.onClick=="function"&&(a.onclick=Pa)}a=c,n.updateQueue=a,a!==null&&(n.flags|=4)}else{f=c.nodeType===9?c:c.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Wt(s)),t==="http://www.w3.org/1999/xhtml"?s==="script"?(t=f.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof a.is=="string"?t=f.createElement(s,{is:a.is}):(t=f.createElement(s),s==="select"&&(f=t,a.multiple?f.multiple=!0:a.size&&(f.size=a.size))):t=f.createElementNS(t,s),t[Dr]=n,t[Ai]=a,Cf(t,n,!1,!1),n.stateNode=t;e:{switch(f=Ir(s,a),s){case"dialog":mt("cancel",t),mt("close",t),c=a;break;case"iframe":case"object":case"embed":mt("load",t),c=a;break;case"video":case"audio":for(c=0;c<$i.length;c++)mt($i[c],t);c=a;break;case"source":mt("error",t),c=a;break;case"img":case"image":case"link":mt("error",t),mt("load",t),c=a;break;case"details":mt("toggle",t),c=a;break;case"input":Qt(t,a),c=Pt(t,a),mt("invalid",t);break;case"option":c=a;break;case"select":t._wrapperState={wasMultiple:!!a.multiple},c=X({},a,{value:void 0}),mt("invalid",t);break;case"textarea":at(t,a),c=xn(t,a),mt("invalid",t);break;default:c=a}pr(s,c),b=c;for(u in b)if(b.hasOwnProperty(u)){var k=b[u];u==="style"?Rr(t,k):u==="dangerouslySetInnerHTML"?(k=k?k.__html:void 0,k!=null&&Jt(t,k)):u==="children"?typeof k=="string"?(s!=="textarea"||k!=="")&&Rt(t,k):typeof k=="number"&&Rt(t,""+k):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(d.hasOwnProperty(u)?k!=null&&u==="onScroll"&&mt("scroll",t):k!=null&&R(t,u,k,f))}switch(s){case"input":Qe(t),Et(t,a,!1);break;case"textarea":Qe(t),Je(t);break;case"option":a.value!=null&&t.setAttribute("value",""+ce(a.value));break;case"select":t.multiple=!!a.multiple,u=a.value,u!=null?Ut(t,!!a.multiple,u,!1):a.defaultValue!=null&&Ut(t,!!a.multiple,a.defaultValue,!0);break;default:typeof c.onClick=="function"&&(t.onclick=Pa)}switch(s){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}}a&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return mn(n),null;case 6:if(t&&n.stateNode!=null)Rf(t,n,t.memoizedProps,a);else{if(typeof a!="string"&&n.stateNode===null)throw Error(i(166));if(s=as(Li.current),as(Br.current),Ba(n)){if(a=n.stateNode,s=n.memoizedProps,a[Dr]=n,(u=a.nodeValue!==s)&&(t=Wn,t!==null))switch(t.tag){case 3:Ta(a.nodeValue,s,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Ta(a.nodeValue,s,(t.mode&1)!==0)}u&&(n.flags|=4)}else a=(s.nodeType===9?s:s.ownerDocument).createTextNode(a),a[Dr]=n,n.stateNode=a}return mn(n),null;case 13:if(gt(kt),a=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(wt&&Vn!==null&&(n.mode&1)!==0&&(n.flags&128)===0)Ap(),Us(),n.flags|=98560,u=!1;else if(u=Ba(n),a!==null&&a.dehydrated!==null){if(t===null){if(!u)throw Error(i(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(i(317));u[Dr]=n}else Us(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;mn(n),u=!1}else vr!==null&&(xu(vr),vr=null),u=!0;if(!u)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=s,n):(a=a!==null,a!==(t!==null&&t.memoizedState!==null)&&a&&(n.child.flags|=8192,(n.mode&1)!==0&&(t===null||(kt.current&1)!==0?qt===0&&(qt=3):vu())),n.updateQueue!==null&&(n.flags|=4),mn(n),null);case 4:return qs(),iu(t,n),t===null&&Ri(n.stateNode.containerInfo),mn(n),null;case 10:return Pc(n.type._context),mn(n),null;case 17:return Rn(n.type)&&za(),mn(n),null;case 19:if(gt(kt),u=n.memoizedState,u===null)return mn(n),null;if(a=(n.flags&128)!==0,f=u.rendering,f===null)if(a)Hi(u,!1);else{if(qt!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=qa(t),f!==null){for(n.flags|=128,Hi(u,!1),a=f.updateQueue,a!==null&&(n.updateQueue=a,n.flags|=4),n.subtreeFlags=0,a=s,s=n.child;s!==null;)u=s,t=a,u.flags&=14680066,f=u.alternate,f===null?(u.childLanes=0,u.lanes=t,u.child=null,u.subtreeFlags=0,u.memoizedProps=null,u.memoizedState=null,u.updateQueue=null,u.dependencies=null,u.stateNode=null):(u.childLanes=f.childLanes,u.lanes=f.lanes,u.child=f.child,u.subtreeFlags=0,u.deletions=null,u.memoizedProps=f.memoizedProps,u.memoizedState=f.memoizedState,u.updateQueue=f.updateQueue,u.type=f.type,t=f.dependencies,u.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),s=s.sibling;return ft(kt,kt.current&1|2),n.child}t=t.sibling}u.tail!==null&&et()>Xs&&(n.flags|=128,a=!0,Hi(u,!1),n.lanes=4194304)}else{if(!a)if(t=qa(f),t!==null){if(n.flags|=128,a=!0,s=t.updateQueue,s!==null&&(n.updateQueue=s,n.flags|=4),Hi(u,!0),u.tail===null&&u.tailMode==="hidden"&&!f.alternate&&!wt)return mn(n),null}else 2*et()-u.renderingStartTime>Xs&&s!==1073741824&&(n.flags|=128,a=!0,Hi(u,!1),n.lanes=4194304);u.isBackwards?(f.sibling=n.child,n.child=f):(s=u.last,s!==null?s.sibling=f:n.child=f,u.last=f)}return u.tail!==null?(n=u.tail,u.rendering=n,u.tail=n.sibling,u.renderingStartTime=et(),n.sibling=null,s=kt.current,ft(kt,a?s&1|2:s&1),n):(mn(n),null);case 22:case 23:return bu(),a=n.memoizedState!==null,t!==null&&t.memoizedState!==null!==a&&(n.flags|=8192),a&&(n.mode&1)!==0?(Gn&1073741824)!==0&&(mn(n),n.subtreeFlags&6&&(n.flags|=8192)):mn(n),null;case 24:return null;case 25:return null}throw Error(i(156,n.tag))}function px(t,n){switch(Cc(n),n.tag){case 1:return Rn(n.type)&&za(),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return qs(),gt($n),gt(fn),Bc(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 5:return Fc(n),null;case 13:if(gt(kt),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(i(340));Us()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return gt(kt),null;case 4:return qs(),null;case 10:return Pc(n.type._context),null;case 22:case 23:return bu(),null;case 24:return null;default:return null}}var nl=!1,gn=!1,fx=typeof WeakSet=="function"?WeakSet:Set,Ne=null;function Ys(t,n){var s=t.ref;if(s!==null)if(typeof s=="function")try{s(null)}catch(a){$t(t,n,a)}else s.current=null}function au(t,n,s){try{s()}catch(a){$t(t,n,a)}}var If=!1;function hx(t,n){if(bc=to,t=lp(),dc(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else e:{s=(s=t.ownerDocument)&&s.defaultView||window;var a=s.getSelection&&s.getSelection();if(a&&a.rangeCount!==0){s=a.anchorNode;var c=a.anchorOffset,u=a.focusNode;a=a.focusOffset;try{s.nodeType,u.nodeType}catch{s=null;break e}var f=0,b=-1,k=-1,z=0,ee=0,te=t,Z=null;t:for(;;){for(var we;te!==s||c!==0&&te.nodeType!==3||(b=f+c),te!==u||a!==0&&te.nodeType!==3||(k=f+a),te.nodeType===3&&(f+=te.nodeValue.length),(we=te.firstChild)!==null;)Z=te,te=we;for(;;){if(te===t)break t;if(Z===s&&++z===c&&(b=f),Z===u&&++ee===a&&(k=f),(we=te.nextSibling)!==null)break;te=Z,Z=te.parentNode}te=we}s=b===-1||k===-1?null:{start:b,end:k}}else s=null}s=s||{start:0,end:0}}else s=null;for(vc={focusedElem:t,selectionRange:s},to=!1,Ne=n;Ne!==null;)if(n=Ne,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,Ne=t;else for(;Ne!==null;){n=Ne;try{var _e=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(_e!==null){var Ce=_e.memoizedProps,Tt=_e.memoizedState,$=n.stateNode,N=$.getSnapshotBeforeUpdate(n.elementType===n.type?Ce:wr(n.type,Ce),Tt);$.__reactInternalSnapshotBeforeUpdate=N}break;case 3:var T=n.stateNode.containerInfo;T.nodeType===1?T.textContent="":T.nodeType===9&&T.documentElement&&T.removeChild(T.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(i(163))}}catch(le){$t(n,n.return,le)}if(t=n.sibling,t!==null){t.return=n.return,Ne=t;break}Ne=n.return}return _e=If,If=!1,_e}function Ui(t,n,s){var a=n.updateQueue;if(a=a!==null?a.lastEffect:null,a!==null){var c=a=a.next;do{if((c.tag&t)===t){var u=c.destroy;c.destroy=void 0,u!==void 0&&au(n,s,u)}c=c.next}while(c!==a)}}function rl(t,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var s=n=n.next;do{if((s.tag&t)===t){var a=s.create;s.destroy=a()}s=s.next}while(s!==n)}}function lu(t){var n=t.ref;if(n!==null){var s=t.stateNode;switch(t.tag){case 5:t=s;break;default:t=s}typeof n=="function"?n(t):n.current=t}}function Af(t){var n=t.alternate;n!==null&&(t.alternate=null,Af(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&(delete n[Dr],delete n[Ai],delete n[kc],delete n[Qg],delete n[Xg])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Tf(t){return t.tag===5||t.tag===3||t.tag===4}function Pf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Tf(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function cu(t,n,s){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?s.nodeType===8?s.parentNode.insertBefore(t,n):s.insertBefore(t,n):(s.nodeType===8?(n=s.parentNode,n.insertBefore(t,s)):(n=s,n.appendChild(t)),s=s._reactRootContainer,s!=null||n.onclick!==null||(n.onclick=Pa));else if(a!==4&&(t=t.child,t!==null))for(cu(t,n,s),t=t.sibling;t!==null;)cu(t,n,s),t=t.sibling}function uu(t,n,s){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?s.insertBefore(t,n):s.appendChild(t);else if(a!==4&&(t=t.child,t!==null))for(uu(t,n,s),t=t.sibling;t!==null;)uu(t,n,s),t=t.sibling}var an=null,Sr=!1;function Mo(t,n,s){for(s=s.child;s!==null;)Mf(t,n,s),s=s.sibling}function Mf(t,n,s){if(Ct&&typeof Ct.onCommitFiberUnmount=="function")try{Ct.onCommitFiberUnmount(Xr,s)}catch{}switch(s.tag){case 5:gn||Ys(s,n);case 6:var a=an,c=Sr;an=null,Mo(t,n,s),an=a,Sr=c,an!==null&&(Sr?(t=an,s=s.stateNode,t.nodeType===8?t.parentNode.removeChild(s):t.removeChild(s)):an.removeChild(s.stateNode));break;case 18:an!==null&&(Sr?(t=an,s=s.stateNode,t.nodeType===8?jc(t.parentNode,s):t.nodeType===1&&jc(t,s),Or(t)):jc(an,s.stateNode));break;case 4:a=an,c=Sr,an=s.stateNode.containerInfo,Sr=!0,Mo(t,n,s),an=a,Sr=c;break;case 0:case 11:case 14:case 15:if(!gn&&(a=s.updateQueue,a!==null&&(a=a.lastEffect,a!==null))){c=a=a.next;do{var u=c,f=u.destroy;u=u.tag,f!==void 0&&((u&2)!==0||(u&4)!==0)&&au(s,n,f),c=c.next}while(c!==a)}Mo(t,n,s);break;case 1:if(!gn&&(Ys(s,n),a=s.stateNode,typeof a.componentWillUnmount=="function"))try{a.props=s.memoizedProps,a.state=s.memoizedState,a.componentWillUnmount()}catch(b){$t(s,n,b)}Mo(t,n,s);break;case 21:Mo(t,n,s);break;case 22:s.mode&1?(gn=(a=gn)||s.memoizedState!==null,Mo(t,n,s),gn=a):Mo(t,n,s);break;default:Mo(t,n,s)}}function zf(t){var n=t.updateQueue;if(n!==null){t.updateQueue=null;var s=t.stateNode;s===null&&(s=t.stateNode=new fx),n.forEach(function(a){var c=jx.bind(null,t,a);s.has(a)||(s.add(a),a.then(c,c))})}}function jr(t,n){var s=n.deletions;if(s!==null)for(var a=0;a<s.length;a++){var c=s[a];try{var u=t,f=n,b=f;e:for(;b!==null;){switch(b.tag){case 5:an=b.stateNode,Sr=!1;break e;case 3:an=b.stateNode.containerInfo,Sr=!0;break e;case 4:an=b.stateNode.containerInfo,Sr=!0;break e}b=b.return}if(an===null)throw Error(i(160));Mf(u,f,c),an=null,Sr=!1;var k=c.alternate;k!==null&&(k.return=null),c.return=null}catch(z){$t(c,n,z)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Lf(n,t),n=n.sibling}function Lf(t,n){var s=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(jr(n,t),Ur(t),a&4){try{Ui(3,t,t.return),rl(3,t)}catch(Ce){$t(t,t.return,Ce)}try{Ui(5,t,t.return)}catch(Ce){$t(t,t.return,Ce)}}break;case 1:jr(n,t),Ur(t),a&512&&s!==null&&Ys(s,s.return);break;case 5:if(jr(n,t),Ur(t),a&512&&s!==null&&Ys(s,s.return),t.flags&32){var c=t.stateNode;try{Rt(c,"")}catch(Ce){$t(t,t.return,Ce)}}if(a&4&&(c=t.stateNode,c!=null)){var u=t.memoizedProps,f=s!==null?s.memoizedProps:u,b=t.type,k=t.updateQueue;if(t.updateQueue=null,k!==null)try{b==="input"&&u.type==="radio"&&u.name!=null&&lt(c,u),Ir(b,f);var z=Ir(b,u);for(f=0;f<k.length;f+=2){var ee=k[f],te=k[f+1];ee==="style"?Rr(c,te):ee==="dangerouslySetInnerHTML"?Jt(c,te):ee==="children"?Rt(c,te):R(c,ee,te,z)}switch(b){case"input":Xe(c,u);break;case"textarea":Nn(c,u);break;case"select":var Z=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!u.multiple;var we=u.value;we!=null?Ut(c,!!u.multiple,we,!1):Z!==!!u.multiple&&(u.defaultValue!=null?Ut(c,!!u.multiple,u.defaultValue,!0):Ut(c,!!u.multiple,u.multiple?[]:"",!1))}c[Ai]=u}catch(Ce){$t(t,t.return,Ce)}}break;case 6:if(jr(n,t),Ur(t),a&4){if(t.stateNode===null)throw Error(i(162));c=t.stateNode,u=t.memoizedProps;try{c.nodeValue=u}catch(Ce){$t(t,t.return,Ce)}}break;case 3:if(jr(n,t),Ur(t),a&4&&s!==null&&s.memoizedState.isDehydrated)try{Or(n.containerInfo)}catch(Ce){$t(t,t.return,Ce)}break;case 4:jr(n,t),Ur(t);break;case 13:jr(n,t),Ur(t),c=t.child,c.flags&8192&&(u=c.memoizedState!==null,c.stateNode.isHidden=u,!u||c.alternate!==null&&c.alternate.memoizedState!==null||(fu=et())),a&4&&zf(t);break;case 22:if(ee=s!==null&&s.memoizedState!==null,t.mode&1?(gn=(z=gn)||ee,jr(n,t),gn=z):jr(n,t),Ur(t),a&8192){if(z=t.memoizedState!==null,(t.stateNode.isHidden=z)&&!ee&&(t.mode&1)!==0)for(Ne=t,ee=t.child;ee!==null;){for(te=Ne=ee;Ne!==null;){switch(Z=Ne,we=Z.child,Z.tag){case 0:case 11:case 14:case 15:Ui(4,Z,Z.return);break;case 1:Ys(Z,Z.return);var _e=Z.stateNode;if(typeof _e.componentWillUnmount=="function"){a=Z,s=Z.return;try{n=a,_e.props=n.memoizedProps,_e.state=n.memoizedState,_e.componentWillUnmount()}catch(Ce){$t(a,s,Ce)}}break;case 5:Ys(Z,Z.return);break;case 22:if(Z.memoizedState!==null){Df(te);continue}}we!==null?(we.return=Z,Ne=we):Df(te)}ee=ee.sibling}e:for(ee=null,te=t;;){if(te.tag===5){if(ee===null){ee=te;try{c=te.stateNode,z?(u=c.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none"):(b=te.stateNode,k=te.memoizedProps.style,f=k!=null&&k.hasOwnProperty("display")?k.display:null,b.style.display=dr("display",f))}catch(Ce){$t(t,t.return,Ce)}}}else if(te.tag===6){if(ee===null)try{te.stateNode.nodeValue=z?"":te.memoizedProps}catch(Ce){$t(t,t.return,Ce)}}else if((te.tag!==22&&te.tag!==23||te.memoizedState===null||te===t)&&te.child!==null){te.child.return=te,te=te.child;continue}if(te===t)break e;for(;te.sibling===null;){if(te.return===null||te.return===t)break e;ee===te&&(ee=null),te=te.return}ee===te&&(ee=null),te.sibling.return=te.return,te=te.sibling}}break;case 19:jr(n,t),Ur(t),a&4&&zf(t);break;case 21:break;default:jr(n,t),Ur(t)}}function Ur(t){var n=t.flags;if(n&2){try{e:{for(var s=t.return;s!==null;){if(Tf(s)){var a=s;break e}s=s.return}throw Error(i(160))}switch(a.tag){case 5:var c=a.stateNode;a.flags&32&&(Rt(c,""),a.flags&=-33);var u=Pf(t);uu(t,u,c);break;case 3:case 4:var f=a.stateNode.containerInfo,b=Pf(t);cu(t,b,f);break;default:throw Error(i(161))}}catch(k){$t(t,t.return,k)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function mx(t,n,s){Ne=t,Of(t)}function Of(t,n,s){for(var a=(t.mode&1)!==0;Ne!==null;){var c=Ne,u=c.child;if(c.tag===22&&a){var f=c.memoizedState!==null||nl;if(!f){var b=c.alternate,k=b!==null&&b.memoizedState!==null||gn;b=nl;var z=gn;if(nl=f,(gn=k)&&!z)for(Ne=c;Ne!==null;)f=Ne,k=f.child,f.tag===22&&f.memoizedState!==null?Bf(c):k!==null?(k.return=f,Ne=k):Bf(c);for(;u!==null;)Ne=u,Of(u),u=u.sibling;Ne=c,nl=b,gn=z}Ff(t)}else(c.subtreeFlags&8772)!==0&&u!==null?(u.return=c,Ne=u):Ff(t)}}function Ff(t){for(;Ne!==null;){var n=Ne;if((n.flags&8772)!==0){var s=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:gn||rl(5,n);break;case 1:var a=n.stateNode;if(n.flags&4&&!gn)if(s===null)a.componentDidMount();else{var c=n.elementType===n.type?s.memoizedProps:wr(n.type,s.memoizedProps);a.componentDidUpdate(c,s.memoizedState,a.__reactInternalSnapshotBeforeUpdate)}var u=n.updateQueue;u!==null&&Fp(n,u,a);break;case 3:var f=n.updateQueue;if(f!==null){if(s=null,n.child!==null)switch(n.child.tag){case 5:s=n.child.stateNode;break;case 1:s=n.child.stateNode}Fp(n,f,s)}break;case 5:var b=n.stateNode;if(s===null&&n.flags&4){s=b;var k=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":k.autoFocus&&s.focus();break;case"img":k.src&&(s.src=k.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var z=n.alternate;if(z!==null){var ee=z.memoizedState;if(ee!==null){var te=ee.dehydrated;te!==null&&Or(te)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(i(163))}gn||n.flags&512&&lu(n)}catch(Z){$t(n,n.return,Z)}}if(n===t){Ne=null;break}if(s=n.sibling,s!==null){s.return=n.return,Ne=s;break}Ne=n.return}}function Df(t){for(;Ne!==null;){var n=Ne;if(n===t){Ne=null;break}var s=n.sibling;if(s!==null){s.return=n.return,Ne=s;break}Ne=n.return}}function Bf(t){for(;Ne!==null;){var n=Ne;try{switch(n.tag){case 0:case 11:case 15:var s=n.return;try{rl(4,n)}catch(k){$t(n,s,k)}break;case 1:var a=n.stateNode;if(typeof a.componentDidMount=="function"){var c=n.return;try{a.componentDidMount()}catch(k){$t(n,c,k)}}var u=n.return;try{lu(n)}catch(k){$t(n,u,k)}break;case 5:var f=n.return;try{lu(n)}catch(k){$t(n,f,k)}}}catch(k){$t(n,n.return,k)}if(n===t){Ne=null;break}var b=n.sibling;if(b!==null){b.return=n.return,Ne=b;break}Ne=n.return}}var gx=Math.ceil,ol=de.ReactCurrentDispatcher,du=de.ReactCurrentOwner,ir=de.ReactCurrentBatchConfig,rt=0,rn=null,Ft=null,ln=0,Gn=0,Qs=Ro(0),qt=0,Wi=null,cs=0,sl=0,pu=0,Vi=null,An=null,fu=0,Xs=1/0,po=null,il=!1,hu=null,zo=null,al=!1,Lo=null,ll=0,Gi=0,mu=null,cl=-1,ul=0;function wn(){return(rt&6)!==0?et():cl!==-1?cl:cl=et()}function Oo(t){return(t.mode&1)===0?1:(rt&2)!==0&&ln!==0?ln&-ln:Zg.transition!==null?(ul===0&&(ul=Lr()),ul):(t=Ke,t!==0||(t=window.event,t=t===void 0?16:Zo(t.type)),t)}function kr(t,n,s,a){if(50<Gi)throw Gi=0,mu=null,Error(i(185));En(t,s,a),((rt&2)===0||t!==rn)&&(t===rn&&((rt&2)===0&&(sl|=s),qt===4&&Fo(t,ln)),Tn(t,a),s===1&&rt===0&&(n.mode&1)===0&&(Xs=et()+500,Oa&&Ao()))}function Tn(t,n){var s=t.callbackNode;Pe(t,n);var a=Lt(t,t===rn?ln:0);if(a===0)s!==null&&en(s),t.callbackNode=null,t.callbackPriority=0;else if(n=a&-a,t.callbackPriority!==n){if(s!=null&&en(s),n===1)t.tag===0?Jg(Uf.bind(null,t)):Ep(Uf.bind(null,t)),Kg(function(){(rt&6)===0&&Ao()}),s=null;else{switch(wo(a)){case 1:s=Qo;break;case 4:s=ks;break;case 16:s=Xn;break;case 536870912:s=Jn;break;default:s=Xn}s=Xf(s,Hf.bind(null,t))}t.callbackPriority=n,t.callbackNode=s}}function Hf(t,n){if(cl=-1,ul=0,(rt&6)!==0)throw Error(i(327));var s=t.callbackNode;if(Js()&&t.callbackNode!==s)return null;var a=Lt(t,t===rn?ln:0);if(a===0)return null;if((a&30)!==0||(a&t.expiredLanes)!==0||n)n=dl(t,a);else{n=a;var c=rt;rt|=2;var u=Vf();(rn!==t||ln!==n)&&(po=null,Xs=et()+500,ds(t,n));do try{bx();break}catch(b){Wf(t,b)}while(!0);Tc(),ol.current=u,rt=c,Ft!==null?n=0:(rn=null,ln=0,n=qt)}if(n!==0){if(n===2&&(c=Hn(t),c!==0&&(a=c,n=gu(t,c))),n===1)throw s=Wi,ds(t,0),Fo(t,a),Tn(t,et()),s;if(n===6)Fo(t,a);else{if(c=t.current.alternate,(a&30)===0&&!xx(c)&&(n=dl(t,a),n===2&&(u=Hn(t),u!==0&&(a=u,n=gu(t,u))),n===1))throw s=Wi,ds(t,0),Fo(t,a),Tn(t,et()),s;switch(t.finishedWork=c,t.finishedLanes=a,n){case 0:case 1:throw Error(i(345));case 2:ps(t,An,po);break;case 3:if(Fo(t,a),(a&130023424)===a&&(n=fu+500-et(),10<n)){if(Lt(t,0)!==0)break;if(c=t.suspendedLanes,(c&a)!==a){wn(),t.pingedLanes|=t.suspendedLanes&c;break}t.timeoutHandle=Sc(ps.bind(null,t,An,po),n);break}ps(t,An,po);break;case 4:if(Fo(t,a),(a&4194240)===a)break;for(n=t.eventTimes,c=-1;0<a;){var f=31-dn(a);u=1<<f,f=n[f],f>c&&(c=f),a&=~u}if(a=c,a=et()-a,a=(120>a?120:480>a?480:1080>a?1080:1920>a?1920:3e3>a?3e3:4320>a?4320:1960*gx(a/1960))-a,10<a){t.timeoutHandle=Sc(ps.bind(null,t,An,po),a);break}ps(t,An,po);break;case 5:ps(t,An,po);break;default:throw Error(i(329))}}}return Tn(t,et()),t.callbackNode===s?Hf.bind(null,t):null}function gu(t,n){var s=Vi;return t.current.memoizedState.isDehydrated&&(ds(t,n).flags|=256),t=dl(t,n),t!==2&&(n=An,An=s,n!==null&&xu(n)),t}function xu(t){An===null?An=t:An.push.apply(An,t)}function xx(t){for(var n=t;;){if(n.flags&16384){var s=n.updateQueue;if(s!==null&&(s=s.stores,s!==null))for(var a=0;a<s.length;a++){var c=s[a],u=c.getSnapshot;c=c.value;try{if(!br(u(),c))return!1}catch{return!1}}}if(s=n.child,n.subtreeFlags&16384&&s!==null)s.return=n,n=s;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Fo(t,n){for(n&=~pu,n&=~sl,t.suspendedLanes|=n,t.pingedLanes&=~n,t=t.expirationTimes;0<n;){var s=31-dn(n),a=1<<s;t[s]=-1,n&=~a}}function Uf(t){if((rt&6)!==0)throw Error(i(327));Js();var n=Lt(t,0);if((n&1)===0)return Tn(t,et()),null;var s=dl(t,n);if(t.tag!==0&&s===2){var a=Hn(t);a!==0&&(n=a,s=gu(t,a))}if(s===1)throw s=Wi,ds(t,0),Fo(t,n),Tn(t,et()),s;if(s===6)throw Error(i(345));return t.finishedWork=t.current.alternate,t.finishedLanes=n,ps(t,An,po),Tn(t,et()),null}function yu(t,n){var s=rt;rt|=1;try{return t(n)}finally{rt=s,rt===0&&(Xs=et()+500,Oa&&Ao())}}function us(t){Lo!==null&&Lo.tag===0&&(rt&6)===0&&Js();var n=rt;rt|=1;var s=ir.transition,a=Ke;try{if(ir.transition=null,Ke=1,t)return t()}finally{Ke=a,ir.transition=s,rt=n,(rt&6)===0&&Ao()}}function bu(){Gn=Qs.current,gt(Qs)}function ds(t,n){t.finishedWork=null,t.finishedLanes=0;var s=t.timeoutHandle;if(s!==-1&&(t.timeoutHandle=-1,qg(s)),Ft!==null)for(s=Ft.return;s!==null;){var a=s;switch(Cc(a),a.tag){case 1:a=a.type.childContextTypes,a!=null&&za();break;case 3:qs(),gt($n),gt(fn),Bc();break;case 5:Fc(a);break;case 4:qs();break;case 13:gt(kt);break;case 19:gt(kt);break;case 10:Pc(a.type._context);break;case 22:case 23:bu()}s=s.return}if(rn=t,Ft=t=Do(t.current,null),ln=Gn=n,qt=0,Wi=null,pu=sl=cs=0,An=Vi=null,is!==null){for(n=0;n<is.length;n++)if(s=is[n],a=s.interleaved,a!==null){s.interleaved=null;var c=a.next,u=s.pending;if(u!==null){var f=u.next;u.next=c,a.next=f}s.pending=a}is=null}return t}function Wf(t,n){do{var s=Ft;try{if(Tc(),Ka.current=Ja,Ya){for(var a=Nt.memoizedState;a!==null;){var c=a.queue;c!==null&&(c.pending=null),a=a.next}Ya=!1}if(ls=0,nn=Gt=Nt=null,Oi=!1,Fi=0,du.current=null,s===null||s.return===null){qt=1,Wi=n,Ft=null;break}e:{var u=t,f=s.return,b=s,k=n;if(n=ln,b.flags|=32768,k!==null&&typeof k=="object"&&typeof k.then=="function"){var z=k,ee=b,te=ee.tag;if((ee.mode&1)===0&&(te===0||te===11||te===15)){var Z=ee.alternate;Z?(ee.updateQueue=Z.updateQueue,ee.memoizedState=Z.memoizedState,ee.lanes=Z.lanes):(ee.updateQueue=null,ee.memoizedState=null)}var we=mf(f);if(we!==null){we.flags&=-257,gf(we,f,b,u,n),we.mode&1&&hf(u,z,n),n=we,k=z;var _e=n.updateQueue;if(_e===null){var Ce=new Set;Ce.add(k),n.updateQueue=Ce}else _e.add(k);break e}else{if((n&1)===0){hf(u,z,n),vu();break e}k=Error(i(426))}}else if(wt&&b.mode&1){var Tt=mf(f);if(Tt!==null){(Tt.flags&65536)===0&&(Tt.flags|=256),gf(Tt,f,b,u,n),Ic(Ks(k,b));break e}}u=k=Ks(k,b),qt!==4&&(qt=2),Vi===null?Vi=[u]:Vi.push(u),u=f;do{switch(u.tag){case 3:u.flags|=65536,n&=-n,u.lanes|=n;var $=pf(u,k,n);Op(u,$);break e;case 1:b=k;var N=u.type,T=u.stateNode;if((u.flags&128)===0&&(typeof N.getDerivedStateFromError=="function"||T!==null&&typeof T.componentDidCatch=="function"&&(zo===null||!zo.has(T)))){u.flags|=65536,n&=-n,u.lanes|=n;var le=ff(u,b,n);Op(u,le);break e}}u=u.return}while(u!==null)}qf(s)}catch($e){n=$e,Ft===s&&s!==null&&(Ft=s=s.return);continue}break}while(!0)}function Vf(){var t=ol.current;return ol.current=Ja,t===null?Ja:t}function vu(){(qt===0||qt===3||qt===2)&&(qt=4),rn===null||(cs&268435455)===0&&(sl&268435455)===0||Fo(rn,ln)}function dl(t,n){var s=rt;rt|=2;var a=Vf();(rn!==t||ln!==n)&&(po=null,ds(t,n));do try{yx();break}catch(c){Wf(t,c)}while(!0);if(Tc(),rt=s,ol.current=a,Ft!==null)throw Error(i(261));return rn=null,ln=0,qt}function yx(){for(;Ft!==null;)Gf(Ft)}function bx(){for(;Ft!==null&&!Fn();)Gf(Ft)}function Gf(t){var n=Qf(t.alternate,t,Gn);t.memoizedProps=t.pendingProps,n===null?qf(t):Ft=n,du.current=null}function qf(t){var n=t;do{var s=n.alternate;if(t=n.return,(n.flags&32768)===0){if(s=dx(s,n,Gn),s!==null){Ft=s;return}}else{if(s=px(s,n),s!==null){s.flags&=32767,Ft=s;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{qt=6,Ft=null;return}}if(n=n.sibling,n!==null){Ft=n;return}Ft=n=t}while(n!==null);qt===0&&(qt=5)}function ps(t,n,s){var a=Ke,c=ir.transition;try{ir.transition=null,Ke=1,vx(t,n,s,a)}finally{ir.transition=c,Ke=a}return null}function vx(t,n,s,a){do Js();while(Lo!==null);if((rt&6)!==0)throw Error(i(327));s=t.finishedWork;var c=t.finishedLanes;if(s===null)return null;if(t.finishedWork=null,t.finishedLanes=0,s===t.current)throw Error(i(177));t.callbackNode=null,t.callbackPriority=0;var u=s.lanes|s.childLanes;if(Zn(t,u),t===rn&&(Ft=rn=null,ln=0),(s.subtreeFlags&2064)===0&&(s.flags&2064)===0||al||(al=!0,Xf(Xn,function(){return Js(),null})),u=(s.flags&15990)!==0,(s.subtreeFlags&15990)!==0||u){u=ir.transition,ir.transition=null;var f=Ke;Ke=1;var b=rt;rt|=4,du.current=null,hx(t,s),Lf(s,t),Dg(vc),to=!!bc,vc=bc=null,t.current=s,mx(s),Qn(),rt=b,Ke=f,ir.transition=u}else t.current=s;if(al&&(al=!1,Lo=t,ll=c),u=t.pendingLanes,u===0&&(zo=null),vo(s.stateNode),Tn(t,et()),n!==null)for(a=t.onRecoverableError,s=0;s<n.length;s++)c=n[s],a(c.value,{componentStack:c.stack,digest:c.digest});if(il)throw il=!1,t=hu,hu=null,t;return(ll&1)!==0&&t.tag!==0&&Js(),u=t.pendingLanes,(u&1)!==0?t===mu?Gi++:(Gi=0,mu=t):Gi=0,Ao(),null}function Js(){if(Lo!==null){var t=wo(ll),n=ir.transition,s=Ke;try{if(ir.transition=null,Ke=16>t?16:t,Lo===null)var a=!1;else{if(t=Lo,Lo=null,ll=0,(rt&6)!==0)throw Error(i(331));var c=rt;for(rt|=4,Ne=t.current;Ne!==null;){var u=Ne,f=u.child;if((Ne.flags&16)!==0){var b=u.deletions;if(b!==null){for(var k=0;k<b.length;k++){var z=b[k];for(Ne=z;Ne!==null;){var ee=Ne;switch(ee.tag){case 0:case 11:case 15:Ui(8,ee,u)}var te=ee.child;if(te!==null)te.return=ee,Ne=te;else for(;Ne!==null;){ee=Ne;var Z=ee.sibling,we=ee.return;if(Af(ee),ee===z){Ne=null;break}if(Z!==null){Z.return=we,Ne=Z;break}Ne=we}}}var _e=u.alternate;if(_e!==null){var Ce=_e.child;if(Ce!==null){_e.child=null;do{var Tt=Ce.sibling;Ce.sibling=null,Ce=Tt}while(Ce!==null)}}Ne=u}}if((u.subtreeFlags&2064)!==0&&f!==null)f.return=u,Ne=f;else e:for(;Ne!==null;){if(u=Ne,(u.flags&2048)!==0)switch(u.tag){case 0:case 11:case 15:Ui(9,u,u.return)}var $=u.sibling;if($!==null){$.return=u.return,Ne=$;break e}Ne=u.return}}var N=t.current;for(Ne=N;Ne!==null;){f=Ne;var T=f.child;if((f.subtreeFlags&2064)!==0&&T!==null)T.return=f,Ne=T;else e:for(f=N;Ne!==null;){if(b=Ne,(b.flags&2048)!==0)try{switch(b.tag){case 0:case 11:case 15:rl(9,b)}}catch($e){$t(b,b.return,$e)}if(b===f){Ne=null;break e}var le=b.sibling;if(le!==null){le.return=b.return,Ne=le;break e}Ne=b.return}}if(rt=c,Ao(),Ct&&typeof Ct.onPostCommitFiberRoot=="function")try{Ct.onPostCommitFiberRoot(Xr,t)}catch{}a=!0}return a}finally{Ke=s,ir.transition=n}}return!1}function Kf(t,n,s){n=Ks(s,n),n=pf(t,n,1),t=Po(t,n,1),n=wn(),t!==null&&(En(t,1,n),Tn(t,n))}function $t(t,n,s){if(t.tag===3)Kf(t,t,s);else for(;n!==null;){if(n.tag===3){Kf(n,t,s);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(zo===null||!zo.has(a))){t=Ks(s,t),t=ff(n,t,1),n=Po(n,t,1),t=wn(),n!==null&&(En(n,1,t),Tn(n,t));break}}n=n.return}}function wx(t,n,s){var a=t.pingCache;a!==null&&a.delete(n),n=wn(),t.pingedLanes|=t.suspendedLanes&s,rn===t&&(ln&s)===s&&(qt===4||qt===3&&(ln&130023424)===ln&&500>et()-fu?ds(t,0):pu|=s),Tn(t,n)}function Yf(t,n){n===0&&((t.mode&1)===0?n=1:(n=ot,ot<<=1,(ot&130023424)===0&&(ot=4194304)));var s=wn();t=lo(t,n),t!==null&&(En(t,n,s),Tn(t,s))}function Sx(t){var n=t.memoizedState,s=0;n!==null&&(s=n.retryLane),Yf(t,s)}function jx(t,n){var s=0;switch(t.tag){case 13:var a=t.stateNode,c=t.memoizedState;c!==null&&(s=c.retryLane);break;case 19:a=t.stateNode;break;default:throw Error(i(314))}a!==null&&a.delete(n),Yf(t,s)}var Qf;Qf=function(t,n,s){if(t!==null)if(t.memoizedProps!==n.pendingProps||$n.current)In=!0;else{if((t.lanes&s)===0&&(n.flags&128)===0)return In=!1,ux(t,n,s);In=(t.flags&131072)!==0}else In=!1,wt&&(n.flags&1048576)!==0&&Cp(n,Da,n.index);switch(n.lanes=0,n.tag){case 2:var a=n.type;tl(t,n),t=n.pendingProps;var c=Ds(n,fn.current);Gs(n,s),c=Wc(null,n,a,t,c,s);var u=Vc();return n.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,Rn(a)?(u=!0,La(n)):u=!1,n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,Lc(n),c.updater=Za,n.stateNode=c,c._reactInternals=n,Xc(n,a,t,s),n=tu(null,n,a,!0,u,s)):(n.tag=0,wt&&u&&Ec(n),vn(null,n,c,s),n=n.child),n;case 16:a=n.elementType;e:{switch(tl(t,n),t=n.pendingProps,c=a._init,a=c(a._payload),n.type=a,c=n.tag=Nx(a),t=wr(a,t),c){case 0:n=eu(null,n,a,t,s);break e;case 1:n=Sf(null,n,a,t,s);break e;case 11:n=xf(null,n,a,t,s);break e;case 14:n=yf(null,n,a,wr(a.type,t),s);break e}throw Error(i(306,a,""))}return n;case 0:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:wr(a,c),eu(t,n,a,c,s);case 1:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:wr(a,c),Sf(t,n,a,c,s);case 3:e:{if(jf(n),t===null)throw Error(i(387));a=n.pendingProps,u=n.memoizedState,c=u.element,Lp(t,n),Ga(n,a,null,s);var f=n.memoizedState;if(a=f.element,u.isDehydrated)if(u={element:a,isDehydrated:!1,cache:f.cache,pendingSuspenseBoundaries:f.pendingSuspenseBoundaries,transitions:f.transitions},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){c=Ks(Error(i(423)),n),n=kf(t,n,a,s,c);break e}else if(a!==c){c=Ks(Error(i(424)),n),n=kf(t,n,a,s,c);break e}else for(Vn=$o(n.stateNode.containerInfo.firstChild),Wn=n,wt=!0,vr=null,s=Mp(n,null,a,s),n.child=s;s;)s.flags=s.flags&-3|4096,s=s.sibling;else{if(Us(),a===c){n=uo(t,n,s);break e}vn(t,n,a,s)}n=n.child}return n;case 5:return Dp(n),t===null&&Rc(n),a=n.type,c=n.pendingProps,u=t!==null?t.memoizedProps:null,f=c.children,wc(a,c)?f=null:u!==null&&wc(a,u)&&(n.flags|=32),wf(t,n),vn(t,n,f,s),n.child;case 6:return t===null&&Rc(n),null;case 13:return Nf(t,n,s);case 4:return Oc(n,n.stateNode.containerInfo),a=n.pendingProps,t===null?n.child=Ws(n,null,a,s):vn(t,n,a,s),n.child;case 11:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:wr(a,c),xf(t,n,a,c,s);case 7:return vn(t,n,n.pendingProps,s),n.child;case 8:return vn(t,n,n.pendingProps.children,s),n.child;case 12:return vn(t,n,n.pendingProps.children,s),n.child;case 10:e:{if(a=n.type._context,c=n.pendingProps,u=n.memoizedProps,f=c.value,ft(Ua,a._currentValue),a._currentValue=f,u!==null)if(br(u.value,f)){if(u.children===c.children&&!$n.current){n=uo(t,n,s);break e}}else for(u=n.child,u!==null&&(u.return=n);u!==null;){var b=u.dependencies;if(b!==null){f=u.child;for(var k=b.firstContext;k!==null;){if(k.context===a){if(u.tag===1){k=co(-1,s&-s),k.tag=2;var z=u.updateQueue;if(z!==null){z=z.shared;var ee=z.pending;ee===null?k.next=k:(k.next=ee.next,ee.next=k),z.pending=k}}u.lanes|=s,k=u.alternate,k!==null&&(k.lanes|=s),Mc(u.return,s,n),b.lanes|=s;break}k=k.next}}else if(u.tag===10)f=u.type===n.type?null:u.child;else if(u.tag===18){if(f=u.return,f===null)throw Error(i(341));f.lanes|=s,b=f.alternate,b!==null&&(b.lanes|=s),Mc(f,s,n),f=u.sibling}else f=u.child;if(f!==null)f.return=u;else for(f=u;f!==null;){if(f===n){f=null;break}if(u=f.sibling,u!==null){u.return=f.return,f=u;break}f=f.return}u=f}vn(t,n,c.children,s),n=n.child}return n;case 9:return c=n.type,a=n.pendingProps.children,Gs(n,s),c=or(c),a=a(c),n.flags|=1,vn(t,n,a,s),n.child;case 14:return a=n.type,c=wr(a,n.pendingProps),c=wr(a.type,c),yf(t,n,a,c,s);case 15:return bf(t,n,n.type,n.pendingProps,s);case 17:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:wr(a,c),tl(t,n),n.tag=1,Rn(a)?(t=!0,La(n)):t=!1,Gs(n,s),uf(n,a,c),Xc(n,a,c,s),tu(null,n,a,!0,t,s);case 19:return Ef(t,n,s);case 22:return vf(t,n,s)}throw Error(i(156,n.tag))};function Xf(t,n){return On(t,n)}function kx(t,n,s,a){this.tag=t,this.key=s,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ar(t,n,s,a){return new kx(t,n,s,a)}function wu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Nx(t){if(typeof t=="function")return wu(t)?1:0;if(t!=null){if(t=t.$$typeof,t===be)return 11;if(t===ze)return 14}return 2}function Do(t,n){var s=t.alternate;return s===null?(s=ar(t.tag,n,t.key,t.mode),s.elementType=t.elementType,s.type=t.type,s.stateNode=t.stateNode,s.alternate=t,t.alternate=s):(s.pendingProps=n,s.type=t.type,s.flags=0,s.subtreeFlags=0,s.deletions=null),s.flags=t.flags&14680064,s.childLanes=t.childLanes,s.lanes=t.lanes,s.child=t.child,s.memoizedProps=t.memoizedProps,s.memoizedState=t.memoizedState,s.updateQueue=t.updateQueue,n=t.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},s.sibling=t.sibling,s.index=t.index,s.ref=t.ref,s}function pl(t,n,s,a,c,u){var f=2;if(a=t,typeof t=="function")wu(t)&&(f=1);else if(typeof t=="string")f=5;else e:switch(t){case ie:return fs(s.children,c,u,n);case je:f=8,c|=8;break;case y:return t=ar(12,s,n,c|2),t.elementType=y,t.lanes=u,t;case F:return t=ar(13,s,n,c),t.elementType=F,t.lanes=u,t;case ae:return t=ar(19,s,n,c),t.elementType=ae,t.lanes=u,t;case Se:return fl(s,c,u,n);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Be:f=10;break e;case ge:f=9;break e;case be:f=11;break e;case ze:f=14;break e;case Re:f=16,a=null;break e}throw Error(i(130,t==null?t:typeof t,""))}return n=ar(f,s,n,c),n.elementType=t,n.type=a,n.lanes=u,n}function fs(t,n,s,a){return t=ar(7,t,a,n),t.lanes=s,t}function fl(t,n,s,a){return t=ar(22,t,a,n),t.elementType=Se,t.lanes=s,t.stateNode={isHidden:!1},t}function Su(t,n,s){return t=ar(6,t,null,n),t.lanes=s,t}function ju(t,n,s){return n=ar(4,t.children!==null?t.children:[],t.key,n),n.lanes=s,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}function _x(t,n,s,a,c){this.tag=n,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=gr(0),this.expirationTimes=gr(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=gr(0),this.identifierPrefix=a,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function ku(t,n,s,a,c,u,f,b,k){return t=new _x(t,n,s,b,k),n===1?(n=1,u===!0&&(n|=8)):n=0,u=ar(3,null,null,n),t.current=u,u.stateNode=t,u.memoizedState={element:a,isDehydrated:s,cache:null,transitions:null,pendingSuspenseBoundaries:null},Lc(u),t}function Ex(t,n,s){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:he,key:a==null?null:""+a,children:t,containerInfo:n,implementation:s}}function Jf(t){if(!t)return Io;t=t._reactInternals;e:{if(ct(t)!==t||t.tag!==1)throw Error(i(170));var n=t;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(Rn(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(i(171))}if(t.tag===1){var s=t.type;if(Rn(s))return Np(t,s,n)}return n}function Zf(t,n,s,a,c,u,f,b,k){return t=ku(s,a,!0,t,c,u,f,b,k),t.context=Jf(null),s=t.current,a=wn(),c=Oo(s),u=co(a,c),u.callback=n??null,Po(s,u,c),t.current.lanes=c,En(t,c,a),Tn(t,a),t}function hl(t,n,s,a){var c=n.current,u=wn(),f=Oo(c);return s=Jf(s),n.context===null?n.context=s:n.pendingContext=s,n=co(u,f),n.payload={element:t},a=a===void 0?null:a,a!==null&&(n.callback=a),t=Po(c,n,f),t!==null&&(kr(t,c,f,u),Va(t,c,f)),f}function ml(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function eh(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var s=t.retryLane;t.retryLane=s!==0&&s<n?s:n}}function Nu(t,n){eh(t,n),(t=t.alternate)&&eh(t,n)}function Cx(){return null}var th=typeof reportError=="function"?reportError:function(t){console.error(t)};function _u(t){this._internalRoot=t}gl.prototype.render=_u.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(i(409));hl(t,n,null,null)},gl.prototype.unmount=_u.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;us(function(){hl(null,t,null,null)}),n[oo]=null}};function gl(t){this._internalRoot=t}gl.prototype.unstable_scheduleHydration=function(t){if(t){var n=pn();t={blockedOn:null,target:t,priority:n};for(var s=0;s<Fe.length&&n!==0&&n<Fe[s].priority;s++);Fe.splice(s,0,t),s===0&&We(t)}};function Eu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function xl(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function nh(){}function $x(t,n,s,a,c){if(c){if(typeof a=="function"){var u=a;a=function(){var z=ml(f);u.call(z)}}var f=Zf(n,a,t,0,null,!1,!1,"",nh);return t._reactRootContainer=f,t[oo]=f.current,Ri(t.nodeType===8?t.parentNode:t),us(),f}for(;c=t.lastChild;)t.removeChild(c);if(typeof a=="function"){var b=a;a=function(){var z=ml(k);b.call(z)}}var k=ku(t,0,!1,null,null,!1,!1,"",nh);return t._reactRootContainer=k,t[oo]=k.current,Ri(t.nodeType===8?t.parentNode:t),us(function(){hl(n,k,s,a)}),k}function yl(t,n,s,a,c){var u=s._reactRootContainer;if(u){var f=u;if(typeof c=="function"){var b=c;c=function(){var k=ml(f);b.call(k)}}hl(n,f,t,c)}else f=$x(s,n,t,c,a);return ml(f)}eo=function(t){switch(t.tag){case 3:var n=t.stateNode;if(n.current.memoizedState.isDehydrated){var s=_n(n.pendingLanes);s!==0&&(Zr(n,s|1),Tn(n,et()),(rt&6)===0&&(Xs=et()+500,Ao()))}break;case 13:us(function(){var a=lo(t,1);if(a!==null){var c=wn();kr(a,t,1,c)}}),Nu(t,1)}},er=function(t){if(t.tag===13){var n=lo(t,134217728);if(n!==null){var s=wn();kr(n,t,134217728,s)}Nu(t,134217728)}},So=function(t){if(t.tag===13){var n=Oo(t),s=lo(t,n);if(s!==null){var a=wn();kr(s,t,n,a)}Nu(t,n)}},pn=function(){return Ke},Jo=function(t,n){var s=Ke;try{return Ke=t,n()}finally{Ke=s}},q=function(t,n,s){switch(n){case"input":if(Xe(t,s),n=s.name,s.type==="radio"&&n!=null){for(s=t;s.parentNode;)s=s.parentNode;for(s=s.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<s.length;n++){var a=s[n];if(a!==t&&a.form===t.form){var c=Ma(a);if(!c)throw Error(i(90));nt(a),Xe(a,c)}}}break;case"textarea":Nn(t,s);break;case"select":n=s.value,n!=null&&Ut(t,!!s.multiple,n,!1)}},Mn=yu,zn=us;var Rx={usingClientEntryPoint:!1,Events:[Ti,Os,Ma,Kr,Yr,yu]},qi={findFiberByHostInstance:ns,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Ix={bundleType:qi.bundleType,version:qi.version,rendererPackageName:qi.rendererPackageName,rendererConfig:qi.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:de.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=zr(t),t===null?null:t.stateNode},findFiberByHostInstance:qi.findFiberByHostInstance||Cx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var bl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!bl.isDisabled&&bl.supportsFiber)try{Xr=bl.inject(Ix),Ct=bl}catch{}}return Pn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Rx,Pn.createPortal=function(t,n){var s=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Eu(n))throw Error(i(200));return Ex(t,n,null,s)},Pn.createRoot=function(t,n){if(!Eu(t))throw Error(i(299));var s=!1,a="",c=th;return n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(c=n.onRecoverableError)),n=ku(t,1,!1,null,null,s,!1,a,c),t[oo]=n.current,Ri(t.nodeType===8?t.parentNode:t),new _u(n)},Pn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(i(188)):(t=Object.keys(t).join(","),Error(i(268,t)));return t=zr(n),t=t===null?null:t.stateNode,t},Pn.flushSync=function(t){return us(t)},Pn.hydrate=function(t,n,s){if(!xl(n))throw Error(i(200));return yl(null,t,n,!0,s)},Pn.hydrateRoot=function(t,n,s){if(!Eu(t))throw Error(i(405));var a=s!=null&&s.hydratedSources||null,c=!1,u="",f=th;if(s!=null&&(s.unstable_strictMode===!0&&(c=!0),s.identifierPrefix!==void 0&&(u=s.identifierPrefix),s.onRecoverableError!==void 0&&(f=s.onRecoverableError)),n=Zf(n,null,t,1,s??null,c,!1,u,f),t[oo]=n.current,Ri(t),a)for(t=0;t<a.length;t++)s=a[t],c=s._getVersion,c=c(s._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[s,c]:n.mutableSourceEagerHydrationData.push(s,c);return new gl(n)},Pn.render=function(t,n,s){if(!xl(n))throw Error(i(200));return yl(null,t,n,!1,s)},Pn.unmountComponentAtNode=function(t){if(!xl(t))throw Error(i(40));return t._reactRootContainer?(us(function(){yl(null,null,t,!1,function(){t._reactRootContainer=null,t[oo]=null})}),!0):!1},Pn.unstable_batchedUpdates=yu,Pn.unstable_renderSubtreeIntoContainer=function(t,n,s,a){if(!xl(s))throw Error(i(200));if(t==null||t._reactInternals===void 0)throw Error(i(38));return yl(t,n,s,!1,a)},Pn.version="18.3.1-next-f1338f8080-20240426",Pn}var dh;function Hx(){if(dh)return Ru.exports;dh=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(o){console.error(o)}}return e(),Ru.exports=Bx(),Ru.exports}var ph;function Ux(){if(ph)return vl;ph=1;var e=Hx();return vl.createRoot=e.createRoot,vl.hydrateRoot=e.hydrateRoot,vl}var Wx=Ux();const Vx="modulepreload",Gx=function(e){return"/"+e},fh={},Ss=function(o,i,l){let d=Promise.resolve();if(i&&i.length>0){let m=function(H){return Promise.all(H.map(C=>Promise.resolve(C).then(I=>({status:"fulfilled",value:I}),I=>({status:"rejected",reason:I}))))};document.getElementsByTagName("link");const g=document.querySelector("meta[property=csp-nonce]"),x=(g==null?void 0:g.nonce)||(g==null?void 0:g.getAttribute("nonce"));d=m(i.map(H=>{if(H=Gx(H),H in fh)return;fh[H]=!0;const C=H.endsWith(".css"),I=C?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${H}"]${I}`))return;const L=document.createElement("link");if(L.rel=C?"stylesheet":Vx,C||(L.as="script"),L.crossOrigin="",L.href=H,x&&L.setAttribute("nonce",x),document.head.appendChild(L),C)return new Promise((J,re)=>{L.addEventListener("load",J),L.addEventListener("error",()=>re(new Error(`Unable to preload CSS for ${H}`)))})}))}function p(m){const g=new Event("vite:preloadError",{cancelable:!0});if(g.payload=m,window.dispatchEvent(g),!g.defaultPrevented)throw m}return d.then(m=>{for(const g of m||[])g.status==="rejected"&&p(g.reason);return o().catch(p)})};var xt="-ms-",ma="-moz-",it="-webkit-",Nm="comm",tc="rule",Cd="decl",qx="@import",Kx="@namespace",_m="@keyframes",Yx="@layer",Em=Math.abs,$d=String.fromCharCode,ld=Object.assign;function Qx(e,o){return Kt(e,0)^45?(((o<<2^Kt(e,0))<<2^Kt(e,1))<<2^Kt(e,2))<<2^Kt(e,3):0}function Cm(e){return e.trim()}function go(e,o){return(e=o.exec(e))?e[0]:e}function Ge(e,o,i){return e.replace(o,i)}function Al(e,o,i){return e.indexOf(o,i)}function Kt(e,o){return e.charCodeAt(o)|0}function vs(e,o,i){return e.slice(o,i)}function _r(e){return e.length}function $m(e){return e.length}function ca(e,o){return o.push(e),e}function Xx(e,o){return e.map(o).join("")}function hh(e,o){return e.filter(function(i){return!go(i,o)})}var nc=1,pi=1,Rm=0,ur=0,Dt=0,mi="";function rc(e,o,i,l,d,p,m,g){return{value:e,root:o,parent:i,type:l,props:d,children:p,line:nc,column:pi,length:m,return:"",siblings:g}}function Uo(e,o){return ld(rc("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},o)}function Zs(e){for(;e.root;)e=Uo(e.root,{children:[e]});ca(e,e.siblings)}function Jx(){return Dt}function Zx(){return Dt=ur>0?Kt(mi,--ur):0,pi--,Dt===10&&(pi=1,nc--),Dt}function $r(){return Dt=ur<Rm?Kt(mi,ur++):0,pi++,Dt===10&&(pi=1,nc++),Dt}function Wo(){return Kt(mi,ur)}function Tl(){return ur}function oc(e,o){return vs(mi,e,o)}function ya(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function e0(e){return nc=pi=1,Rm=_r(mi=e),ur=0,[]}function t0(e){return mi="",e}function Tu(e){return Cm(oc(ur-1,cd(e===91?e+2:e===40?e+1:e)))}function n0(e){for(;(Dt=Wo())&&Dt<33;)$r();return ya(e)>2||ya(Dt)>3?"":" "}function r0(e,o){for(;--o&&$r()&&!(Dt<48||Dt>102||Dt>57&&Dt<65||Dt>70&&Dt<97););return oc(e,Tl()+(o<6&&Wo()==32&&$r()==32))}function cd(e){for(;$r();)switch(Dt){case e:return ur;case 34:case 39:e!==34&&e!==39&&cd(Dt);break;case 40:e===41&&cd(e);break;case 92:$r();break}return ur}function o0(e,o){for(;$r()&&e+Dt!==57;)if(e+Dt===84&&Wo()===47)break;return"/*"+oc(o,ur-1)+"*"+$d(e===47?e:$r())}function s0(e){for(;!ya(Wo());)$r();return oc(e,ur)}function i0(e){return t0(Pl("",null,null,null,[""],e=e0(e),0,[0],e))}function Pl(e,o,i,l,d,p,m,g,x){for(var H=0,C=0,I=m,L=0,J=0,re=0,se=1,U=1,V=1,E=0,R="",de=d,Q=p,he=l,ie=R;U;)switch(re=E,E=$r()){case 40:if(re!=108&&Kt(ie,I-1)==58){Al(ie+=Ge(Tu(E),"&","&\f"),"&\f",Em(H?g[H-1]:0))!=-1&&(V=-1);break}case 34:case 39:case 91:ie+=Tu(E);break;case 9:case 10:case 13:case 32:ie+=n0(re);break;case 92:ie+=r0(Tl()-1,7);continue;case 47:switch(Wo()){case 42:case 47:ca(a0(o0($r(),Tl()),o,i,x),x),(ya(re||1)==5||ya(Wo()||1)==5)&&_r(ie)&&vs(ie,-1,void 0)!==" "&&(ie+=" ");break;default:ie+="/"}break;case 123*se:g[H++]=_r(ie)*V;case 125*se:case 59:case 0:switch(E){case 0:case 125:U=0;case 59+C:V==-1&&(ie=Ge(ie,/\f/g,"")),J>0&&(_r(ie)-I||se===0&&re===47)&&ca(J>32?gh(ie+";",l,i,I-1,x):gh(Ge(ie," ","")+";",l,i,I-2,x),x);break;case 59:ie+=";";default:if(ca(he=mh(ie,o,i,H,C,d,g,R,de=[],Q=[],I,p),p),E===123)if(C===0)Pl(ie,o,he,he,de,p,I,g,Q);else{switch(L){case 99:if(Kt(ie,3)===110)break;case 108:if(Kt(ie,2)===97)break;default:C=0;case 100:case 109:case 115:}C?Pl(e,he,he,l&&ca(mh(e,he,he,0,0,d,g,R,d,de=[],I,Q),Q),d,Q,I,g,l?de:Q):Pl(ie,he,he,he,[""],Q,0,g,Q)}}H=C=J=0,se=V=1,R=ie="",I=m;break;case 58:I=1+_r(ie),J=re;default:if(se<1){if(E==123)--se;else if(E==125&&se++==0&&Zx()==125)continue}switch(ie+=$d(E),E*se){case 38:V=C>0?1:(ie+="\f",-1);break;case 44:g[H++]=(_r(ie)-1)*V,V=1;break;case 64:Wo()===45&&(ie+=Tu($r())),L=Wo(),C=I=_r(R=ie+=s0(Tl())),E++;break;case 45:re===45&&_r(ie)==2&&(se=0)}}return p}function mh(e,o,i,l,d,p,m,g,x,H,C,I){for(var L=d-1,J=d===0?p:[""],re=$m(J),se=0,U=0,V=0;se<l;++se)for(var E=0,R=vs(e,L+1,L=Em(U=m[se])),de=e;E<re;++E)(de=Cm(U>0?J[E]+" "+R:Ge(R,/&\f/g,J[E])))&&(x[V++]=de);return rc(e,o,i,d===0?tc:g,x,H,C,I)}function a0(e,o,i,l){return rc(e,o,i,Nm,$d(Jx()),vs(e,2,-2),0,l)}function gh(e,o,i,l,d){return rc(e,o,i,Cd,vs(e,0,l),vs(e,l+1,-1),l,d)}function Im(e,o,i){switch(Qx(e,o)){case 5103:return it+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return it+e+e;case 4855:return it+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return ma+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return it+e+ma+e+xt+e+e;case 5936:switch(Kt(e,o+11)){case 114:return it+e+xt+Ge(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return it+e+xt+Ge(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return it+e+xt+Ge(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return it+e+xt+e+e;case 6165:return it+e+xt+"flex-"+e+e;case 5187:return it+e+Ge(e,/(\w+).+(:[^]+)/,it+"box-$1$2"+xt+"flex-$1$2")+e;case 5443:return it+e+xt+"flex-item-"+Ge(e,/flex-|-self/g,"")+(go(e,/flex-|baseline/)?"":xt+"grid-row-"+Ge(e,/flex-|-self/g,""))+e;case 4675:return it+e+xt+"flex-line-pack"+Ge(e,/align-content|flex-|-self/g,"")+e;case 5548:return it+e+xt+Ge(e,"shrink","negative")+e;case 5292:return it+e+xt+Ge(e,"basis","preferred-size")+e;case 6060:return it+"box-"+Ge(e,"-grow","")+it+e+xt+Ge(e,"grow","positive")+e;case 4554:return it+Ge(e,/([^-])(transform)/g,"$1"+it+"$2")+e;case 6187:return Ge(Ge(Ge(e,/(zoom-|grab)/,it+"$1"),/(image-set)/,it+"$1"),e,"")+e;case 5495:case 3959:return Ge(e,/(image-set\([^]*)/,it+"$1$`$1");case 4968:return Ge(Ge(e,/(.+:)(flex-)?(.*)/,it+"box-pack:$3"+xt+"flex-pack:$3"),/space-between/,"justify")+it+e+e;case 4200:if(!go(e,/flex-|baseline/))return xt+"grid-column-align"+vs(e,o)+e;break;case 2592:case 3360:return xt+Ge(e,"template-","")+e;case 4384:case 3616:return i&&i.some(function(l,d){return o=d,go(l.props,/grid-\w+-end/)})?~Al(e+(i=i[o].value),"span",0)?e:xt+Ge(e,"-start","")+e+xt+"grid-row-span:"+(~Al(i,"span",0)?go(i,/\d+/):+go(i,/\d+/)-+go(e,/\d+/))+";":xt+Ge(e,"-start","")+e;case 4896:case 4128:return i&&i.some(function(l){return go(l.props,/grid-\w+-start/)})?e:xt+Ge(Ge(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return Ge(e,/(.+)-inline(.+)/,it+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(_r(e)-1-o>6)switch(Kt(e,o+1)){case 109:if(Kt(e,o+4)!==45)break;case 102:return Ge(e,/(.+:)(.+)-([^]+)/,"$1"+it+"$2-$3$1"+ma+(Kt(e,o+3)==108?"$3":"$2-$3"))+e;case 115:return~Al(e,"stretch",0)?Im(Ge(e,"stretch","fill-available"),o,i)+e:e}break;case 5152:case 5920:return Ge(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(l,d,p,m,g,x,H){return xt+d+":"+p+H+(m?xt+d+"-span:"+(g?x:+x-+p)+H:"")+e});case 4949:if(Kt(e,o+6)===121)return Ge(e,":",":"+it)+e;break;case 6444:switch(Kt(e,Kt(e,14)===45?18:11)){case 120:return Ge(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+it+(Kt(e,14)===45?"inline-":"")+"box$3$1"+it+"$2$3$1"+xt+"$2box$3")+e;case 100:return Ge(e,":",":"+xt)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Ge(e,"scroll-","scroll-snap-")+e}return e}function ql(e,o){for(var i="",l=0;l<e.length;l++)i+=o(e[l],l,e,o)||"";return i}function l0(e,o,i,l){switch(e.type){case Yx:if(e.children.length)break;case qx:case Kx:case Cd:return e.return=e.return||e.value;case Nm:return"";case _m:return e.return=e.value+"{"+ql(e.children,l)+"}";case tc:if(!_r(e.value=e.props.join(",")))return""}return _r(i=ql(e.children,l))?e.return=e.value+"{"+i+"}":""}function c0(e){var o=$m(e);return function(i,l,d,p){for(var m="",g=0;g<o;g++)m+=e[g](i,l,d,p)||"";return m}}function u0(e){return function(o){o.root||(o=o.return)&&e(o)}}function d0(e,o,i,l){if(e.length>-1&&!e.return)switch(e.type){case Cd:e.return=Im(e.value,e.length,i);return;case _m:return ql([Uo(e,{value:Ge(e.value,"@","@"+it)})],l);case tc:if(e.length)return Xx(i=e.props,function(d){switch(go(d,l=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":Zs(Uo(e,{props:[Ge(d,/:(read-\w+)/,":"+ma+"$1")]})),Zs(Uo(e,{props:[d]})),ld(e,{props:hh(i,l)});break;case"::placeholder":Zs(Uo(e,{props:[Ge(d,/:(plac\w+)/,":"+it+"input-$1")]})),Zs(Uo(e,{props:[Ge(d,/:(plac\w+)/,":"+ma+"$1")]})),Zs(Uo(e,{props:[Ge(d,/:(plac\w+)/,xt+"input-$1")]})),Zs(Uo(e,{props:[d]})),ld(e,{props:hh(i,l)});break}return""})}}var ci={};function yo(e,...o){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${o.length>0?` Args: ${o.join(", ")}`:""}`)}var Pu,Mu;const fi=typeof process<"u"&&ci!==void 0&&(ci.REACT_APP_SC_ATTR||ci.SC_ATTR)||"data-styled",Am="active",Tm="data-styled-version",sc="6.6.0",Rd=`/*!sc*/
`,ga=typeof window<"u"&&typeof document<"u";if(!Yt.createContext)throw yo(19);function xh(e){if(typeof process<"u"&&ci!==void 0){const o=ci[e];if(o!==void 0&&o!=="")return o!=="false"}}const p0=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(Mu=(Pu=xh("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&Pu!==void 0?Pu:xh("SC_DISABLE_SPEEDY"))!==null&&Mu!==void 0?Mu:typeof process<"u"&&ci!==void 0&&!1),Pm="sc-keyframes-",f0={};let Ml=new Map,Kl=new Map,zl=1;const ua=e=>{if(Ml.has(e))return Ml.get(e);for(;Kl.has(zl);)zl++;const o=zl++;return Ml.set(e,o),Kl.set(o,e),o},h0=e=>Kl.get(e),m0=(e,o)=>{zl=o+1,Ml.set(e,o),Kl.set(o,e)},Id=Object.freeze([]),hi=Object.freeze({});function Mm(e,o,i=hi){return e.theme!==i.theme&&e.theme||o||i.theme}const g0=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,x0=/(^-|-$)/g;function zm(e){return e.replace(g0,"-").replace(x0,"")}const y0=/(a)(d)/gi,yh=e=>String.fromCharCode(e+(e>25?39:97));function Ad(e){let o,i="";for(o=Math.abs(e);o>52;o=o/52|0)i=yh(o%52)+i;return(yh(o%52)+i).replace(y0,"$1-$2")}const ud=5381,ys=(e,o)=>{let i=o.length;for(;i;)e=33*e^o.charCodeAt(--i);return e},Lm=e=>ys(ud,e);function Td(e){return Ad(Lm(e)>>>0)}function b0(e){return e.displayName||e.name||"Component"}function dd(e){return typeof e=="string"&&!0}function v0(e){return dd(e)?`styled.${e}`:`Styled(${b0(e)})`}const Om=Symbol.for("react.memo"),w0=Symbol.for("react.forward_ref"),S0={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},j0={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},Fm={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},k0={[w0]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[Om]:Fm};function bh(e){return("type"in(o=e)&&o.type.$$typeof)===Om?Fm:"$$typeof"in e?k0[e.$$typeof]:S0;var o}const N0=Object.defineProperty,_0=Object.getOwnPropertyNames,E0=Object.getOwnPropertySymbols,C0=Object.getOwnPropertyDescriptor,$0=Object.getPrototypeOf,R0=Object.prototype;function Dm(e,o,i){if(typeof o!="string"){const l=$0(o);l&&l!==R0&&Dm(e,l,i);const d=_0(o).concat(E0(o)),p=bh(e),m=bh(o);for(let g=0;g<d.length;++g){const x=d[g];if(!(x in j0||i&&i[x]||m&&x in m||p&&x in p)){const H=C0(o,x);try{N0(e,x,H)}catch{}}}}return e}function gi(e){return typeof e=="function"}const I0=Symbol.for("react.forward_ref");function Pd(e){return e!=null&&(typeof e=="object"||typeof e=="function")&&e.$$typeof===I0&&"styledComponentId"in e}function da(e,o){return e&&o?e+" "+o:e||o||""}function Yl(e,o){return e.join("")}function ba(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function pd(e,o,i=!1){if(!i&&!ba(e)&&!Array.isArray(e))return o;if(Array.isArray(o))for(let l=0;l<o.length;l++)e[l]=pd(e[l],o[l]);else if(ba(o))for(const l in o)e[l]=pd(e[l],o[l]);return e}function Md(e,o){Object.defineProperty(e,"toString",{value:o})}const A0=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let o=this._cIndex;if(e>this._cGroup)for(let i=this._cGroup;i<e;i++)o+=this.groupSizes[i];else for(let i=this._cGroup-1;i>=e;i--)o-=this.groupSizes[i];return this._cGroup=e,this._cIndex=o,o}insertRules(e,o){if(e>=this.groupSizes.length){const d=this.groupSizes,p=d.length;let m=p;for(;e>=m;)if(m<<=1,m<0)throw yo(16,`${e}`);this.groupSizes=new Uint32Array(m),this.groupSizes.set(d),this.length=m;for(let g=p;g<m;g++)this.groupSizes[g]=0}let i=this.indexOfGroup(e+1),l=0;for(let d=0,p=o.length;d<p;d++)this.tag.insertRule(i,o[d])&&(this.groupSizes[e]++,i++,l++);l>0&&this._cGroup>e&&(this._cIndex+=l)}clearGroup(e){if(e<this.length){const o=this.groupSizes[e],i=this.indexOfGroup(e),l=i+o;this.groupSizes[e]=0;for(let d=i;d<l;d++)this.tag.deleteRule(i);o>0&&this._cGroup>e&&(this._cIndex-=o)}}getGroup(e){let o="";if(e>=this.length||this.groupSizes[e]===0)return o;const i=this.groupSizes[e],l=this.indexOfGroup(e),d=l+i;for(let p=l;p<d;p++)o+=this.tag.getRule(p)+Rd;return o}},T0=`style[${fi}][${Tm}="${sc}"]`,P0=new RegExp(`^${fi}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),vh=e=>typeof ShadowRoot<"u"&&e instanceof ShadowRoot||"host"in e&&e.nodeType===11,fd=e=>{if(!e)return document;if(vh(e))return e;if("getRootNode"in e){const o=e.getRootNode();if(vh(o))return o}return document},M0=(e,o,i)=>{const l=i.split(",");let d;for(let p=0,m=l.length;p<m;p++)(d=l[p])&&e.registerName(o,d)},z0=(e,o)=>{var i;const l=((i=o.textContent)!==null&&i!==void 0?i:"").split(Rd),d=[];for(let p=0,m=l.length;p<m;p++){const g=l[p].trim();if(!g)continue;const x=g.match(P0);if(x){const H=0|parseInt(x[1],10),C=x[2];H!==0&&(m0(C,H),M0(e,C,x[3]),e.getTag().insertRules(H,d)),d.length=0}else d.push(g)}},zu=e=>{const i=fd(e.options.target).querySelectorAll(T0);for(let l=0,d=i.length;l<d;l++){const p=i[l];p&&p.getAttribute(fi)!==Am&&(z0(e,p),p.parentNode&&p.parentNode.removeChild(p))}};let Yi=!1;function L0(){if(Yi!==!1)return Yi;if(typeof document<"u"){const e=document.head.querySelector('meta[property="csp-nonce"]');if(e)return Yi=e.nonce||e.getAttribute("content")||void 0;const o=document.head.querySelector('meta[name="sc-nonce"]');if(o)return Yi=o.getAttribute("content")||void 0}return Yi=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const Bm=(e,o)=>{if(typeof document>"u")throw yo(20);const i=document.head,l=e||i,d=document.createElement("style"),p=(x=>{const H=Array.from(x.querySelectorAll(`style[${fi}]`));return H[H.length-1]})(l),m=p!==void 0?p.nextSibling:null;d.setAttribute(fi,Am),d.setAttribute(Tm,sc);const g=o||L0();return g&&d.setAttribute("nonce",g),l.insertBefore(d,m),d},O0=class{constructor(e,o){this.element=Bm(e,o),this.element.appendChild(document.createTextNode("")),this.sheet=(i=>{var l;if(i.sheet)return i.sheet;const d=(l=i.getRootNode().styleSheets)!==null&&l!==void 0?l:document.styleSheets;for(let p=0,m=d.length;p<m;p++){const g=d[p];if(g.ownerNode===i)return g}throw yo(17)})(this.element),this.length=0}insertRule(e,o){try{return this.sheet.insertRule(o,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){const o=this.sheet.cssRules[e];return o&&o.cssText?o.cssText:""}},F0=class{constructor(e,o){this.element=Bm(e,o),this.nodes=this.element.childNodes,this.length=0}insertRule(e,o){if(e<=this.length&&e>=0){const i=document.createTextNode(o);return this.element.insertBefore(i,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:""}};let wh=ga;const D0={isServer:!ga,useCSSOMInjection:!p0};class wa{static registerId(o){return ua(o)}constructor(o=hi,i={},l){this.options=Object.assign(Object.assign({},D0),o),this.gs=i,this.keyframeIds=new Set,this.names=new Map(l),this.server=!!o.isServer,!this.server&&ga&&wh&&(wh=!1,zu(this)),Md(this,()=>(d=>{const p=d.getTag(),{length:m}=p;let g="";for(let x=0;x<m;x++){const H=h0(x);if(H===void 0)continue;const C=d.names.get(H);if(C===void 0||!C.size)continue;const I=p.getGroup(x);if(I.length===0)continue;const L=fi+".g"+x+'[id="'+H+'"]';let J="";for(const re of C)re.length>0&&(J+=re+",");g+=I+L+'{content:"'+J+'"}'+Rd}return g})(this))}rehydrate(){!this.server&&ga&&zu(this)}reconstructWithOptions(o,i=!0){const l=new wa(Object.assign(Object.assign({},this.options),o),this.gs,i&&this.names||void 0);return l.keyframeIds=new Set(this.keyframeIds),!this.server&&ga&&o.target!==this.options.target&&fd(this.options.target)!==fd(o.target)&&zu(l),l}allocateGSInstance(o){return this.gs[o]=(this.gs[o]||0)+1}getTag(){return this.tag||(this.tag=(o=(({useCSSOMInjection:i,target:l,nonce:d})=>i?new O0(l,d):new F0(l,d))(this.options),new A0(o)));var o}hasNameForId(o,i){var l,d;return(d=(l=this.names.get(o))===null||l===void 0?void 0:l.has(i))!==null&&d!==void 0&&d}registerName(o,i){ua(o),o.startsWith(Pm)&&this.keyframeIds.add(o);const l=this.names.get(o);l?l.add(i):this.names.set(o,new Set([i]))}insertRules(o,i,l){this.registerName(o,i),this.getTag().insertRules(ua(o),l)}clearNames(o){this.names.has(o)&&this.names.get(o).clear()}clearRules(o){this.getTag().clearGroup(ua(o)),this.clearNames(o)}clearTag(){this.tag=void 0}}const Hm=new WeakSet,B0={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function H0(e,o){return o==null||typeof o=="boolean"||o===""?"":typeof o!="number"||o===0||e in B0||e.startsWith("--")?String(o).trim():o+"px"}const xs=47;function Sh(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let o="";for(let i=0;i<e.length;i++){const l=e.charCodeAt(i);o+=l>=65&&l<=90?"-"+String.fromCharCode(l+32):e[i]}return o.startsWith("ms-")?"-"+o:o}const Um=Symbol.for("sc-keyframes");function U0(e){return typeof e=="object"&&e!==null&&Um in e}function Wm(e){return gi(e)&&!(e.prototype&&e.prototype.isReactComponent)}const Vm=e=>e==null||e===!1||e==="",W0=Symbol.for("react.client.reference");function jh(e){return e.$$typeof===W0}function Gm(e,o){for(const i in e){const l=e[i];e.hasOwnProperty(i)&&!Vm(l)&&(Array.isArray(l)&&Hm.has(l)||gi(l)?o.push(Sh(i)+":",l,";"):ba(l)?(o.push(i+" {"),Gm(l,o),o.push("}")):o.push(Sh(i)+": "+H0(i,l)+";"))}}function Vo(e,o,i,l,d=[]){if(Vm(e))return d;const p=typeof e;if(p==="string")return d.push(e),d;if(p==="function"){if(jh(e))return d;if(Wm(e)&&o){const m=e(o);return Vo(m,o,i,l,d)}return d.push(e),d}if(Array.isArray(e)){for(let m=0;m<e.length;m++)Vo(e[m],o,i,l,d);return d}return Pd(e)?(d.push(`.${e.styledComponentId}`),d):U0(e)?(i?(e.inject(i,l),d.push(e.getName(l))):d.push(e),d):jh(e)?d:ba(e)?e.toString!==Object.prototype.toString?(d.push(e.toString()),d):(Gm(e,d),d):(d.push(e.toString()),d)}const V0=Lm(sc);class G0{constructor(o,i,l){this.rules=o,this.componentId=i,this.baseHash=ys(V0,i),this.baseStyle=l,wa.registerId(i)}generateAndInjectStyles(o,i,l){let d=this.baseStyle?this.baseStyle.generateAndInjectStyles(o,i,l):"";{let p="";for(let m=0;m<this.rules.length;m++){const g=this.rules[m];if(typeof g=="string")p+=g;else if(g)if(Wm(g)){const x=g(o);typeof x=="string"?p+=x:x!=null&&x!==!1&&(p+=Yl(Vo(x,o,i,l)))}else p+=Yl(Vo(g,o,i,l))}if(p){this.dynamicNameCache||(this.dynamicNameCache=new Map);const m=l.hash?l.hash+p:p;let g=this.dynamicNameCache.get(m);if(!g){if(g=Ad(ys(ys(this.baseHash,l.hash),p)>>>0),this.dynamicNameCache.size>=200){const x=this.dynamicNameCache.keys().next().value;x!==void 0&&this.dynamicNameCache.delete(x)}this.dynamicNameCache.set(m,g)}if(!i.hasNameForId(this.componentId,g)){const x=l(p,"."+g,void 0,this.componentId);i.insertRules(this.componentId,g,x)}d=da(d,g)}}return d}}const q0=/&/g;function qm(e,o){let i=0;for(;--o>=0&&e.charCodeAt(o)===92;)i++;return!(1&~i)}function Lu(e){const o=e.length;let i="",l=0,d=0,p=0,m=!1,g=!1;for(let x=0;x<o;x++){const H=e.charCodeAt(x);if(p!==0||m||H!==xs||e.charCodeAt(x+1)!==42)if(m)H===42&&e.charCodeAt(x+1)===xs&&(m=!1,x++);else if(H!==34&&H!==39||qm(e,x)){if(p===0)if(H===123)d++;else if(H===125){if(d--,d<0){g=!0;let C=x+1;for(;C<o;){const I=e.charCodeAt(C);if(I===59||I===10)break;C++}C<o&&e.charCodeAt(C)===59&&C++,d=0,x=C-1,l=C;continue}d===0&&(i+=e.substring(l,x+1),l=x+1)}else H===59&&d===0&&(i+=e.substring(l,x+1),l=x+1)}else p===0?p=H:p===H&&(p=0);else m=!0,x++}return g||d!==0||p!==0?(l<o&&d===0&&p===0&&(i+=e.substring(l)),i):e}function Km(e,o){const i=o+" ",l=","+i;for(let d=0;d<e.length;d++){const p=e[d];if(p.type==="rule"){p.value=(i+p.value).replaceAll(",",l);const m=p.props,g=[];for(let x=0;x<m.length;x++)g[x]=i+m[x];p.props=g}Array.isArray(p.children)&&p.type!=="@keyframes"&&Km(p.children,o)}return e}function K0({options:e=hi,plugins:o=Id}=hi){let i,l,d;const p=(L,J,re)=>re.startsWith(l)&&re.endsWith(l)&&re.replaceAll(l,"").length>0?`.${i}`:L,m=o.slice();m.push(L=>{L.type===tc&&L.value.includes("&")&&(d||(d=new RegExp(`\\${l}\\b`,"g")),L.props[0]=L.props[0].replace(q0,l).replace(d,p))}),e.prefix&&m.push(d0),m.push(l0);let g=[];const x=c0(m.concat(u0(L=>g.push(L)))),H=(L,J="",re="",se="&")=>{i=se,l=J,d=void 0;const U=(function(E){const R=E.indexOf("//")!==-1,de=E.indexOf("}")!==-1;if(!R&&!de)return E;if(!R)return Lu(E);const Q=E.length;let he="",ie=0,je=0,y=0,Be=0,ge=0,be=!1;for(;je<Q;){const F=E.charCodeAt(je);if(F!==34&&F!==39||qm(E,je))if(y===0)if(F===xs&&je+1<Q&&E.charCodeAt(je+1)===42){for(je+=2;je+1<Q&&(E.charCodeAt(je)!==42||E.charCodeAt(je+1)!==xs);)je++;je+=2}else if(F!==40)if(F!==41)if(Be>0)je++;else if(F===42&&je+1<Q&&E.charCodeAt(je+1)===xs)he+=E.substring(ie,je),je+=2,ie=je,be=!0;else if(F===xs&&je+1<Q&&E.charCodeAt(je+1)===xs){for(he+=E.substring(ie,je);je<Q&&E.charCodeAt(je)!==10;)je++;ie=je,be=!0}else F===123?ge++:F===125&&ge--,je++;else Be>0&&Be--,je++;else Be++,je++;else je++;else y===0?y=F:y===F&&(y=0),je++}return be?(ie<Q&&(he+=E.substring(ie)),ge===0?he:Lu(he)):ge===0?E:Lu(E)})(L);let V=i0(re||J?re+" "+J+" { "+U+" }":U);return e.namespace&&(V=Km(V,e.namespace)),g=[],ql(V,x),g},C=e;let I=ud;for(let L=0;L<o.length;L++)o[L].name||yo(15),I=ys(I,o[L].name);return C!=null&&C.namespace&&(I=ys(I,C.namespace)),C!=null&&C.prefix&&(I=ys(I,"p")),H.hash=I!==ud?I.toString():"",H}const Y0=new wa,hd=K0(),Ym=Yt.createContext({shouldForwardProp:void 0,styleSheet:Y0,stylis:hd,stylisPlugins:void 0});Ym.Consumer;function Qm(){return Yt.useContext(Ym)}const va=Yt.createContext(void 0);va.Consumer;function Ll(e){const o=Yt.useContext(va),i=Yt.useMemo(()=>(function(l,d){if(!l)throw yo(14);if(gi(l))return l(d);if(Array.isArray(l)||typeof l!="object")throw yo(8);return d?Object.assign(Object.assign({},d),l):l})(e.theme,o),[e.theme,o]);return e.children?Yt.createElement(va.Provider,{value:i},e.children):null}const Ou={};function Q0(e,o){const i=typeof e!="string"?"sc":zm(e);Ou[i]=(Ou[i]||0)+1;const l=i+"-"+Td(sc+i+Ou[i]);return o?o+"-"+l:l}function X0(e,o,i){const l=Pd(e),d=e,p=!dd(e),{attrs:m=Id,componentId:g=Q0(o.displayName,o.parentComponentId),displayName:x=v0(e)}=o,H=o.displayName&&o.componentId?zm(o.displayName)+"-"+o.componentId:o.componentId||g,C=l&&d.attrs?d.attrs.concat(m).filter(Boolean):m;let{shouldForwardProp:I}=o;if(l&&d.shouldForwardProp){const se=d.shouldForwardProp;if(o.shouldForwardProp){const U=o.shouldForwardProp;I=(V,E)=>se(V,E)&&U(V,E)}else I=se}const L=new G0(i,H,l?d.componentStyle:void 0);function J(se,U){return(function(V,E,R){const{attrs:de,componentStyle:Q,defaultProps:he,foldedComponentIds:ie,styledComponentId:je,target:y}=V,Be=Yt.useContext(va),ge=Qm(),be=V.shouldForwardProp||ge.shouldForwardProp,F=Mm(E,Be,he)||hi,[ae,ze]=(function(S,B,ke){const me=Object.assign(Object.assign({},B),{className:void 0,theme:ke});let Me=null;const xe=S.length>1;for(let G=0;G<S.length;G++){const ce=S[G],Te=gi(ce)?ce(xe?Object.assign({},me):me):ce;for(const O in Te)O==="className"?me.className=da(me.className,Te[O]):O==="style"?me.style=Object.assign(Object.assign({},me.style),Te[O]):Te[O]===void 0?O in me&&(me[O]!==void 0&&(Me||(Me=[])).push(O),me[O]=void 0):me[O]=Te[O]}return"className"in B&&typeof B.className=="string"&&(me.className=da(me.className,B.className)),[me,Me]})(de,E,F),Re=Q.generateAndInjectStyles(ae,ge.styleSheet,ge.stylis),Se=ae.as||y,A=dd(Se),W=(function(S,B,ke,me,Me,xe){const G={};for(const ce in S)ce[0]==="$"||ce==="as"||ce==="theme"&&S.theme===ke||(ce==="forwardedAs"?S.forwardedAs!==void 0&&(G.as=S.forwardedAs):S[ce]===void 0?ce==="className"||Me||xe!==null&&xe.indexOf(ce)!==-1||me&&!me(ce,B)||(G[ce]=void 0):me&&!me(ce,B)||(G[ce]=S[ce]));return G})(ae,Se,F,be,A,ze);let X=da(ie,je);return Re&&(X+=" "+Re),ae.className&&(X+=" "+ae.className),W[A&&Se.includes("-")?"class":"className"]=X,R&&(W.ref=R),w.createElement(Se,W)})(re,se,U)}J.displayName=x;let re=Yt.forwardRef(J);return re.attrs=C,re.componentStyle=L,re.displayName=x,re.shouldForwardProp=I,re.foldedComponentIds=l?da(d.foldedComponentIds,d.styledComponentId):"",re.styledComponentId=H,re.target=l?d.target:e,Object.defineProperty(re,"defaultProps",{get(){return this._foldedDefaultProps},set(se){this._foldedDefaultProps=l?(function(U,...V){for(const E of V)pd(U,E,!0);return U})({},d.defaultProps,se):se}}),Md(re,()=>`.${re.styledComponentId}`),p&&Dm(re,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),re}var J0=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function kh(e,o){const i=[e[0]];for(let l=0,d=o.length;l<d;l+=1)i.push(o[l],e[l+1]);return i}const Nh=e=>(Hm.add(e),e);function zd(e,...o){if(gi(e)||ba(e))return Nh(Vo(kh(Id,[e,...o])));const i=e;return o.length===0&&i.length===1&&typeof i[0]=="string"?Vo(i):Nh(Vo(kh(i,o)))}function md(e,o,i=hi){if(!o)throw yo(1,o);const l=(d,...p)=>e(o,i,zd(d,...p));return l.attrs=d=>md(e,o,Object.assign(Object.assign({},i),{attrs:Array.prototype.concat(i.attrs,d).filter(Boolean)})),l.withConfig=d=>md(e,o,Object.assign(Object.assign({},i),d)),l}const Xm=e=>md(X0,e),_=Xm;J0.forEach(e=>{_[e]=Xm(e)});class Z0{constructor(o,i){this.instanceRules=new Map,this.rules=o,this.componentId=i,this.isStatic=(function(l){for(let d=0;d<l.length;d+=1){const p=l[d];if(gi(p)&&!Pd(p))return!1}return!0})(o),wa.registerId(this.componentId)}removeStyles(o,i){this.instanceRules.delete(o),this.rebuildGroup(i)}renderStyles(o,i,l,d){const p=this.componentId;if(this.isStatic){if(l.hasNameForId(p,p+o))this.instanceRules.has(o)||this.computeRules(o,i,l,d);else{const g=this.computeRules(o,i,l,d);l.insertRules(p,g.name,g.rules)}return}const m=this.instanceRules.get(o);if(this.computeRules(o,i,l,d),!l.server&&m){const g=m.rules,x=this.instanceRules.get(o).rules;if(g.length===x.length){let H=!0;for(let C=0;C<g.length;C++)if(g[C]!==x[C]){H=!1;break}if(H)return}}this.rebuildGroup(l)}computeRules(o,i,l,d){const p=Yl(Vo(this.rules,i,l,d)),m={name:this.componentId+o,rules:d(p,"")};return this.instanceRules.set(o,m),m}rebuildGroup(o){const i=this.componentId;o.clearRules(i);for(const l of this.instanceRules.values())o.insertRules(i,l.name,l.rules)}}function ey(e,...o){const i=zd(e,...o),l=`sc-global-${Td(JSON.stringify(i))}`,d=new Z0(i,l),p=g=>{const x=Qm(),H=Yt.useContext(va);let C;{const I=Yt.useRef(null);I.current===null&&(I.current=x.styleSheet.allocateGSInstance(l)),C=I.current}x.styleSheet.server&&m(C,g,x.styleSheet,H,x.stylis);{const I=d.isStatic?[C,x.styleSheet,d]:[C,g,x.styleSheet,H,x.stylis,d],L=Yt.useRef(d);Yt.useLayoutEffect(()=>{x.styleSheet.server||(L.current!==d&&(x.styleSheet.clearRules(l),L.current=d),m(C,g,x.styleSheet,H,x.stylis))},I),Yt.useLayoutEffect(()=>()=>{x.styleSheet.server||d.removeStyles(C,x.styleSheet)},[C,x.styleSheet,d])}return x.styleSheet.server&&d.instanceRules.delete(C),null};function m(g,x,H,C,I){if(d.isStatic)d.renderStyles(g,f0,H,I);else{const L=Object.assign(Object.assign({},x),{theme:Mm(x,C,p.defaultProps)});d.renderStyles(g,L,H,I)}}return Yt.memo(p)}var Jm;class ty{constructor(o,i){this[Jm]=!0,this.inject=(l,d=hd)=>{const p=this.getName(d);if(!l.hasNameForId(this.id,p)){const m=d(this.rules,p,"@keyframes");l.insertRules(this.id,p,m)}},this.name=o,this.id=Pm+o,this.rules=i,ua(this.id),Md(this,()=>{throw yo(12,String(this.name))})}getName(o=hd){return o.hash?this.name+Ad(+o.hash>>>0):this.name}}function Sa(e,...o){const i=Yl(zd(e,...o)),l=Td(i);return new ty(l,i)}Jm=Um;const ue={colors:{bgCanvas:"#F4F5F2",bgSurface:"#FFFFFF",bgSurfaceSubtle:"#F6F7F4",bgSurfaceHover:"#EEF1EC",bgElevated:"#FFFFFF",bgGlassHeavy:"rgba(255, 255, 255, 0.96)",borderSubtle:"rgba(30, 36, 32, 0.09)",borderStrong:"rgba(30, 36, 32, 0.18)",textPrimary:"#1E2420",textSecondary:"#5B655F",textMuted:"#7B857F",brandPrimary:"#2D6A4F",brandPrimaryHover:"#23533D",brandPrimaryLight:"#52796B",brandPrimarySubtle:"rgba(45, 106, 79, 0.09)",accentMuted:"#3E5C52",status:{NORMAL:"#2D6A4F",WARNING:"#B45309",CRITICAL:"#C81E1E",OFFLINE:"#64748B"},statusBg:{NORMAL:"rgba(45, 106, 79, 0.10)",WARNING:"rgba(180, 83, 9, 0.10)",CRITICAL:"rgba(200, 30, 30, 0.09)",OFFLINE:"rgba(100, 116, 139, 0.11)"}},radius:{sm:"6px",md:"10px",lg:"12px",pill:"999px"},motion:{ease:"cubic-bezier(0.2, 0.8, 0.2, 1)",fast:"150ms",press:"90ms",panel:"200ms"},shadows:{sm:"0 1px 2px rgba(30, 36, 32, 0.04)",md:"0 6px 20px rgba(30, 36, 32, 0.07)",lg:"0 18px 44px rgba(30, 36, 32, 0.12)"},fonts:{sans:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",display:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",mono:"'JetBrains Mono', 'Consolas', monospace"}},ny={LOW:"Baixo",MEDIUM:"Médio",HIGH:"Alto"};function Ld(e,o="2.3.0"){if(!e||typeof e!="string")return!1;const i=p=>{const m=String(p).match(/(\d+)\.(\d+)(?:\.(\d+))?/);return m?[Number(m[1]),Number(m[2]),Number(m[3]||0)]:null},l=i(e),d=i(o);if(!l||!d)return!1;for(let p=0;p<3;p+=1){if(l[p]<d[p])return!0;if(l[p]>d[p])return!1}return!1}const ry=/Ã[\u0080-\u00BF]|Â[\u0080-\u00BF]/;function pe(e){if(!e||typeof e!="string")return e||"";if(!ry.test(e))return e;try{const o=new Uint8Array(e.length);for(let l=0;l<e.length;l++){const d=e.charCodeAt(l);if(d>255)return e;o[l]=d&255}const i=new TextDecoder("utf-8",{fatal:!1}).decode(o);if(!i.includes("�"))return i}catch{}return e.replace(/Ã“/g,"Ó").replace(/Ã§/g,"ç").replace(/Ã£/g,"ã").replace(/Ã¡/g,"á").replace(/Ã©/g,"é").replace(/Ã­/g,"í").replace(/Ã³/g,"ó").replace(/Ãº/g,"ú").replace(/Ã¢/g,"â").replace(/Ãª/g,"ê").replace(/Ã´/g,"ô").replace(/Ã‡/g,"Ç").replace(/Ãƒ/g,"Ã")}const _h="pulso_rmm_chunk_reload_at",oy=15e3;function gd(e){if(!e)return!1;const o=String((e==null?void 0:e.message)||e||"");return String((e==null?void 0:e.name)||"")==="ChunkLoadError"||/Failed to fetch dynamically imported module/i.test(o)||/Importing a module script failed/i.test(o)||/error loading dynamically imported module/i.test(o)||/Loading chunk [\w-]+ failed/i.test(o)||/Unable to preload CSS/i.test(o)}function Od(){if(typeof window>"u")return!1;try{const e=Date.now(),o=Number(window.sessionStorage.getItem(_h)||0);return o>0&&e-o<oy?!1:(window.sessionStorage.setItem(_h,String(e)),window.location.reload(),!0)}catch{return!1}}function js(e){return w.lazy(()=>e().catch(o=>{if(gd(o)&&Od())return new Promise(()=>{});throw o}))}function sy(){typeof window>"u"||window.addEventListener("vite:preloadError",e=>{var o;(o=e==null?void 0:e.preventDefault)==null||o.call(e),Od()})}const Ol=ey`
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
`,qr=Object.create(null);qr.open="0";qr.close="1";qr.ping="2";qr.pong="3";qr.message="4";qr.upgrade="5";qr.noop="6";const Fl=Object.create(null);Object.keys(qr).forEach(e=>{Fl[qr[e]]=e});const xd={type:"error",data:"parser error"},Zm=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",eg=typeof ArrayBuffer=="function",tg=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e&&e.buffer instanceof ArrayBuffer,Fd=({type:e,data:o},i,l)=>Zm&&o instanceof Blob?i?l(o):Eh(o,l):eg&&(o instanceof ArrayBuffer||tg(o))?i?l(o):Eh(new Blob([o]),l):l(qr[e]+(o||"")),Eh=(e,o)=>{const i=new FileReader;return i.onload=function(){const l=i.result.split(",")[1];o("b"+(l||""))},i.readAsDataURL(e)};function Ch(e){return e instanceof Uint8Array?e:e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}let Fu;function iy(e,o){if(Zm&&e.data instanceof Blob)return e.data.arrayBuffer().then(Ch).then(o);if(eg&&(e.data instanceof ArrayBuffer||tg(e.data)))return o(Ch(e.data));Fd(e,!1,i=>{Fu||(Fu=new TextEncoder),o(Fu.encode(i))})}const $h="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",pa=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let e=0;e<$h.length;e++)pa[$h.charCodeAt(e)]=e;const ay=e=>{let o=e.length*.75,i=e.length,l,d=0,p,m,g,x;e[e.length-1]==="="&&(o--,e[e.length-2]==="="&&o--);const H=new ArrayBuffer(o),C=new Uint8Array(H);for(l=0;l<i;l+=4)p=pa[e.charCodeAt(l)],m=pa[e.charCodeAt(l+1)],g=pa[e.charCodeAt(l+2)],x=pa[e.charCodeAt(l+3)],C[d++]=p<<2|m>>4,C[d++]=(m&15)<<4|g>>2,C[d++]=(g&3)<<6|x&63;return H},ly=typeof ArrayBuffer=="function",Dd=(e,o)=>{if(typeof e!="string")return{type:"message",data:ng(e,o)};const i=e.charAt(0);return i==="b"?{type:"message",data:cy(e.substring(1),o)}:Fl[i]?e.length>1?{type:Fl[i],data:e.substring(1)}:{type:Fl[i]}:xd},cy=(e,o)=>{if(ly){const i=ay(e);return ng(i,o)}else return{base64:!0,data:e}},ng=(e,o)=>{switch(o){case"blob":return e instanceof Blob?e:new Blob([e]);case"arraybuffer":default:return e instanceof ArrayBuffer?e:e.buffer}},rg="",uy=(e,o)=>{const i=e.length,l=new Array(i);let d=0;e.forEach((p,m)=>{Fd(p,!1,g=>{l[m]=g,++d===i&&o(l.join(rg))})})},dy=(e,o)=>{const i=e.split(rg),l=[];for(let d=0;d<i.length;d++){const p=Dd(i[d],o);if(l.push(p),p.type==="error")break}return l};function py(){return new TransformStream({transform(e,o){iy(e,i=>{const l=i.length;let d;if(l<126)d=new Uint8Array(1),new DataView(d.buffer).setUint8(0,l);else if(l<65536){d=new Uint8Array(3);const p=new DataView(d.buffer);p.setUint8(0,126),p.setUint16(1,l)}else{d=new Uint8Array(9);const p=new DataView(d.buffer);p.setUint8(0,127),p.setBigUint64(1,BigInt(l))}e.data&&typeof e.data!="string"&&(d[0]|=128),o.enqueue(d),o.enqueue(i)})}})}let Du;function wl(e){return e.reduce((o,i)=>o+i.length,0)}function Sl(e,o){if(e[0].length===o)return e.shift();const i=new Uint8Array(o);let l=0;for(let d=0;d<o;d++)i[d]=e[0][l++],l===e[0].length&&(e.shift(),l=0);return e.length&&l<e[0].length&&(e[0]=e[0].slice(l)),i}function fy(e,o){Du||(Du=new TextDecoder);const i=[];let l=0,d=-1,p=!1;return new TransformStream({transform(m,g){for(i.push(m);;){if(l===0){if(wl(i)<1)break;const x=Sl(i,1);p=(x[0]&128)===128,d=x[0]&127,d<126?l=3:d===126?l=1:l=2}else if(l===1){if(wl(i)<2)break;const x=Sl(i,2);d=new DataView(x.buffer,x.byteOffset,x.length).getUint16(0),l=3}else if(l===2){if(wl(i)<8)break;const x=Sl(i,8),H=new DataView(x.buffer,x.byteOffset,x.length),C=H.getUint32(0);if(C>Math.pow(2,21)-1){g.enqueue(xd);break}d=C*Math.pow(2,32)+H.getUint32(4),l=3}else{if(wl(i)<d)break;const x=Sl(i,d);g.enqueue(Dd(p?x:Du.decode(x),o)),l=0}if(d===0||d>e){g.enqueue(xd);break}}}})}const og=4;function Bt(e){if(e)return hy(e)}function hy(e){for(var o in Bt.prototype)e[o]=Bt.prototype[o];return e}Bt.prototype.on=Bt.prototype.addEventListener=function(e,o){return this._callbacks=this._callbacks||{},(this._callbacks["$"+e]=this._callbacks["$"+e]||[]).push(o),this};Bt.prototype.once=function(e,o){function i(){this.off(e,i),o.apply(this,arguments)}return i.fn=o,this.on(e,i),this};Bt.prototype.off=Bt.prototype.removeListener=Bt.prototype.removeAllListeners=Bt.prototype.removeEventListener=function(e,o){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var i=this._callbacks["$"+e];if(!i)return this;if(arguments.length==1)return delete this._callbacks["$"+e],this;for(var l,d=0;d<i.length;d++)if(l=i[d],l===o||l.fn===o){i.splice(d,1);break}return i.length===0&&delete this._callbacks["$"+e],this};Bt.prototype.emit=function(e){this._callbacks=this._callbacks||{};for(var o=new Array(arguments.length-1),i=this._callbacks["$"+e],l=1;l<arguments.length;l++)o[l-1]=arguments[l];if(i){i=i.slice(0);for(var l=0,d=i.length;l<d;++l)i[l].apply(this,o)}return this};Bt.prototype.emitReserved=Bt.prototype.emit;Bt.prototype.listeners=function(e){return this._callbacks=this._callbacks||{},this._callbacks["$"+e]||[]};Bt.prototype.hasListeners=function(e){return!!this.listeners(e).length};const ic=typeof Promise=="function"&&typeof Promise.resolve=="function"?o=>Promise.resolve().then(o):(o,i)=>i(o,0),cr=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),my="arraybuffer";function sg(e,...o){return o.reduce((i,l)=>(e.hasOwnProperty(l)&&(i[l]=e[l]),i),{})}const gy=cr.setTimeout,xy=cr.clearTimeout;function ac(e,o){o.useNativeTimers?(e.setTimeoutFn=gy.bind(cr),e.clearTimeoutFn=xy.bind(cr)):(e.setTimeoutFn=cr.setTimeout.bind(cr),e.clearTimeoutFn=cr.clearTimeout.bind(cr))}const yy=1.33;function by(e){return typeof e=="string"?vy(e):Math.ceil((e.byteLength||e.size)*yy)}function vy(e){let o=0,i=0;for(let l=0,d=e.length;l<d;l++)o=e.charCodeAt(l),o<128?i+=1:o<2048?i+=2:o<55296||o>=57344?i+=3:(l++,i+=4);return i}function ig(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function wy(e){let o="";for(let i in e)e.hasOwnProperty(i)&&(o.length&&(o+="&"),o+=encodeURIComponent(i)+"="+encodeURIComponent(e[i]));return o}function Sy(e){let o={},i=e.split("&");for(let l=0,d=i.length;l<d;l++){let p=i[l].split("=");o[decodeURIComponent(p[0])]=decodeURIComponent(p[1])}return o}class jy extends Error{constructor(o,i,l){super(o),this.description=i,this.context=l,this.type="TransportError"}}class Bd extends Bt{constructor(o){super(),this.writable=!1,ac(this,o),this.opts=o,this.query=o.query,this.socket=o.socket,this.supportsBinary=!o.forceBase64}onError(o,i,l){return super.emitReserved("error",new jy(o,i,l)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(o){this.readyState==="open"&&this.write(o)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(o){const i=Dd(o,this.socket.binaryType);this.onPacket(i)}onPacket(o){super.emitReserved("packet",o)}onClose(o){this.readyState="closed",super.emitReserved("close",o)}pause(o){}createUri(o,i={}){return o+"://"+this._hostname()+this._port()+this.opts.path+this._query(i)}_hostname(){const o=this.opts.hostname;return o.indexOf(":")===-1?o:"["+o+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(o){const i=wy(o);return i.length?"?"+i:""}}class ky extends Bd{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(o){this.readyState="pausing";const i=()=>{this.readyState="paused",o()};if(this._polling||!this.writable){let l=0;this._polling&&(l++,this.once("pollComplete",function(){--l||i()})),this.writable||(l++,this.once("drain",function(){--l||i()}))}else i()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(o){const i=l=>{if(this.readyState==="opening"&&l.type==="open"&&this.onOpen(),l.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(l)};dy(o,this.socket.binaryType).forEach(i),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const o=()=>{this.write([{type:"close"}])};this.readyState==="open"?o():this.once("open",o)}write(o){this.writable=!1,uy(o,i=>{this.doWrite(i,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const o=this.opts.secure?"https":"http",i=this.query||{};return this.opts.timestampRequests!==!1&&(i[this.opts.timestampParam]=ig()),!this.supportsBinary&&!i.sid&&(i.b64=1),this.createUri(o,i)}}let ag=!1;try{ag=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const Ny=ag;function _y(){}class Ey extends ky{constructor(o){if(super(o),typeof location<"u"){const i=location.protocol==="https:";let l=location.port;l||(l=i?"443":"80"),this.xd=typeof location<"u"&&o.hostname!==location.hostname||l!==o.port}}doWrite(o,i){const l=this.request({method:"POST",data:o});l.on("success",i),l.on("error",(d,p)=>{this.onError("xhr post error",d,p)})}doPoll(){const o=this.request();o.on("data",this.onData.bind(this)),o.on("error",(i,l)=>{this.onError("xhr poll error",i,l)}),this.pollXhr=o}}class Gr extends Bt{constructor(o,i,l){super(),this.createRequest=o,ac(this,l),this._opts=l,this._method=l.method||"GET",this._uri=i,this._data=l.data!==void 0?l.data:null,this._create()}_create(){var o;const i=sg(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");i.xdomain=!!this._opts.xd;const l=this._xhr=this.createRequest(i);try{l.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){l.setDisableHeaderCheck&&l.setDisableHeaderCheck(!0);for(let d in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(d)&&l.setRequestHeader(d,this._opts.extraHeaders[d])}}catch{}if(this._method==="POST")try{l.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{l.setRequestHeader("Accept","*/*")}catch{}(o=this._opts.cookieJar)===null||o===void 0||o.addCookies(l),"withCredentials"in l&&(l.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(l.timeout=this._opts.requestTimeout),l.onreadystatechange=()=>{var d;l.readyState===3&&((d=this._opts.cookieJar)===null||d===void 0||d.parseCookies(l.getResponseHeader("set-cookie"))),l.readyState===4&&(l.status===200||l.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof l.status=="number"?l.status:0)},0))},l.send(this._data)}catch(d){this.setTimeoutFn(()=>{this._onError(d)},0);return}typeof document<"u"&&(this._index=Gr.requestsCount++,Gr.requests[this._index]=this)}_onError(o){this.emitReserved("error",o,this._xhr),this._cleanup(!0)}_cleanup(o){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=_y,o)try{this._xhr.abort()}catch{}typeof document<"u"&&delete Gr.requests[this._index],this._xhr=null}}_onLoad(){const o=this._xhr.responseText;o!==null&&(this.emitReserved("data",o),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}Gr.requestsCount=0;Gr.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",Rh);else if(typeof addEventListener=="function"){const e="onpagehide"in cr?"pagehide":"unload";addEventListener(e,Rh,!1)}}function Rh(){for(let e in Gr.requests)Gr.requests.hasOwnProperty(e)&&Gr.requests[e].abort()}const Cy=(function(){const e=lg({xdomain:!1});return e&&e.responseType!==null})();class $y extends Ey{constructor(o){super(o);const i=o&&o.forceBase64;this.supportsBinary=Cy&&!i}request(o={}){return Object.assign(o,{xd:this.xd},this.opts),new Gr(lg,this.uri(),o)}}function lg(e){const o=e.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!o||Ny))return new XMLHttpRequest}catch{}if(!o)try{return new cr[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const cg=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class Ry extends Bd{get name(){return"websocket"}doOpen(){const o=this.uri(),i=this.opts.protocols,l=cg?{}:sg(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(l.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(o,i,l)}catch(d){return this.emitReserved("error",d)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=o=>this.onClose({description:"websocket connection closed",context:o}),this.ws.onmessage=o=>this.onData(o.data),this.ws.onerror=o=>this.onError("websocket error",o)}write(o){this.writable=!1;for(let i=0;i<o.length;i++){const l=o[i],d=i===o.length-1;Fd(l,this.supportsBinary,p=>{try{this.doWrite(l,p)}catch{}d&&ic(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const o=this.opts.secure?"wss":"ws",i=this.query||{};return this.opts.timestampRequests&&(i[this.opts.timestampParam]=ig()),this.supportsBinary||(i.b64=1),this.createUri(o,i)}}const Bu=cr.WebSocket||cr.MozWebSocket;class Iy extends Ry{createSocket(o,i,l){return cg?new Bu(o,i,l):i?new Bu(o,i):new Bu(o)}doWrite(o,i){this.ws.send(i)}}class Ay extends Bd{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(o){return this.emitReserved("error",o)}this._transport.closed.then(()=>{this.onClose()}).catch(o=>{this.onError("webtransport error",o)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(o=>{const i=fy(Number.MAX_SAFE_INTEGER,this.socket.binaryType),l=o.readable.pipeThrough(i).getReader(),d=py();d.readable.pipeTo(o.writable),this._writer=d.writable.getWriter();const p=()=>{l.read().then(({done:g,value:x})=>{g||(this.onPacket(x),p())}).catch(g=>{})};p();const m={type:"open"};this.query.sid&&(m.data=`{"sid":"${this.query.sid}"}`),this._writer.write(m).then(()=>this.onOpen())})})}write(o){this.writable=!1;for(let i=0;i<o.length;i++){const l=o[i],d=i===o.length-1;this._writer.write(l).then(()=>{d&&ic(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var o;(o=this._transport)===null||o===void 0||o.close()}}const Ty={websocket:Iy,webtransport:Ay,polling:$y},Py=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,My=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function yd(e){if(e.length>8e3)throw"URI too long";const o=e,i=e.indexOf("["),l=e.indexOf("]");i!=-1&&l!=-1&&(e=e.substring(0,i)+e.substring(i,l).replace(/:/g,";")+e.substring(l,e.length));let d=Py.exec(e||""),p={},m=14;for(;m--;)p[My[m]]=d[m]||"";return i!=-1&&l!=-1&&(p.source=o,p.host=p.host.substring(1,p.host.length-1).replace(/;/g,":"),p.authority=p.authority.replace("[","").replace("]","").replace(/;/g,":"),p.ipv6uri=!0),p.pathNames=zy(p,p.path),p.queryKey=Ly(p,p.query),p}function zy(e,o){const i=/\/{2,9}/g,l=o.replace(i,"/").split("/");return(o.slice(0,1)=="/"||o.length===0)&&l.splice(0,1),o.slice(-1)=="/"&&l.splice(l.length-1,1),l}function Ly(e,o){const i={};return o.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(l,d,p){d&&(i[d]=p)}),i}const bd=typeof addEventListener=="function"&&typeof removeEventListener=="function",Dl=[];bd&&addEventListener("offline",()=>{Dl.forEach(e=>e())},!1);let ug=class ii extends Bt{constructor(o,i={}){var l,d;if(super(),this.binaryType=my,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,o&&typeof o=="object"&&(i=o,o=null),o){const p=yd(o);i.hostname=p.host,i.secure=p.protocol==="https"||p.protocol==="wss",i.port=p.port,p.query&&(i.query=p.query)}else i.host&&(i.hostname=yd(i.host).host);if(ac(this,i),this.secure=i.secure!=null?i.secure:typeof location<"u"&&location.protocol==="https:",i.hostname&&!i.port&&(i.port=this.secure?"443":"80"),this.hostname=i.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=i.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),i.transportImplementations&&i.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");i.transportImplementations||!((l=i.transports)===null||l===void 0)&&l.length&&typeof i.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((d=i.transportImplementations)!==null&&d!==void 0?d:i.transports).forEach(p=>{const m=p.prototype.name;this.transports.push(m),this._transportsByName[m]=p})):(this.transports=i.transports?[...i.transports]:["polling","websocket","webtransport"],this._transportsByName=Ty),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},i),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=Sy(this.opts.query)),bd&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},Dl.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(o){const i=Object.assign({},this.opts.query);i.EIO=og,i.transport=o,this.id&&(i.sid=this.id);const l=Object.assign({},this.opts,{query:i,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[o]);return new this._transportsByName[o](l)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const o=this.opts.rememberUpgrade&&ii.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const i=this.createTransport(o);i.open(),this.setTransport(i)}setTransport(o){this.transport&&this.transport.removeAllListeners(),this.transport=o,o.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",i=>this._onClose("transport close",i))}_probe(o){let i=this.createTransport(o),l=!1;ii.priorWebsocketSuccess=!1;const d=()=>{l||(i.send([{type:"ping",data:"probe"}]),i.once("packet",I=>{if(!l)if(I.type==="pong"&&I.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",i),!i)return;ii.priorWebsocketSuccess=i.name==="websocket",this.transport.pause(()=>{l||this.readyState!=="closed"&&(C(),this.setTransport(i),i.send([{type:"upgrade"}]),this.emitReserved("upgrade",i),i=null,this.upgrading=!1,this.flush())})}else{const L=new Error("probe error");L.transport=i.name,this.emitReserved("upgradeError",L)}}))};function p(){l||(l=!0,C(),i.close(),i=null)}const m=I=>{const L=new Error("probe error: "+I);L.transport=i.name,p(),this.emitReserved("upgradeError",L)};function g(){m("transport closed")}function x(){m("socket closed")}function H(I){i&&I.name!==i.name&&p()}const C=()=>{i.removeListener("open",d),i.removeListener("error",m),i.removeListener("close",g),this.off("close",x),this.off("upgrading",H)};i.once("open",d),i.once("error",m),i.once("close",g),this.once("close",x),this.once("upgrading",H),this._upgrades.indexOf("webtransport")!==-1&&o!=="webtransport"?this.setTimeoutFn(()=>{l||i.open()},200):i.open()}onOpen(){if(this.readyState="open",ii.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let o=0;o<this._upgrades.length;o++)this._probe(this._upgrades[o])}_onPacket(o){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",o),this.emitReserved("heartbeat"),o.type){case"open":this.onHandshake(JSON.parse(o.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const i=new Error("server error");i.code=o.data,this._onError(i);break;case"message":this.emitReserved("data",o.data),this.emitReserved("message",o.data);break}}onHandshake(o){this.emitReserved("handshake",o),this.id=o.sid,this.transport.query.sid=o.sid,this._upgrades=this._filterUpgrades(o.upgrades),this._pingInterval=o.pingInterval,this._pingTimeout=o.pingTimeout,this._maxPayload=o.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const o=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+o,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},o),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const o=this._getWritablePackets();this.transport.send(o),this._prevBufferLen=o.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let i=1;for(let l=0;l<this.writeBuffer.length;l++){const d=this.writeBuffer[l].data;if(d&&(i+=by(d)),l>0&&i>this._maxPayload)return this.writeBuffer.slice(0,l);i+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const o=Date.now()>this._pingTimeoutTime;return o&&(this._pingTimeoutTime=0,ic(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),o}write(o,i,l){return this._sendPacket("message",o,i,l),this}send(o,i,l){return this._sendPacket("message",o,i,l),this}_sendPacket(o,i,l,d){if(typeof i=="function"&&(d=i,i=void 0),typeof l=="function"&&(d=l,l=null),this.readyState==="closing"||this.readyState==="closed")return;l=l||{},l.compress=l.compress!==!1;const p={type:o,data:i,options:l};this.emitReserved("packetCreate",p),this.writeBuffer.push(p),d&&this.once("flush",d),this.flush()}close(){const o=()=>{this._onClose("forced close"),this.transport.close()},i=()=>{this.off("upgrade",i),this.off("upgradeError",i),o()},l=()=>{this.once("upgrade",i),this.once("upgradeError",i)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?l():o()}):this.upgrading?l():o()),this}_onError(o){if(ii.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",o),this._onClose("transport error",o)}_onClose(o,i){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),bd&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const l=Dl.indexOf(this._offlineEventListener);l!==-1&&Dl.splice(l,1)}this.readyState="closed",this.id=null,this.emitReserved("close",o,i),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(o){const i=[];for(let l=0;l<o.length;l++)~this.transports.indexOf(o[l])&&i.push(o[l]);return i}};ug.protocol=og;function Oy(e,o="",i){let l=e;i=i||typeof location<"u"&&location,e==null&&(e=i.protocol+"//"+i.host),typeof e=="string"&&(e.charAt(0)==="/"&&(e.charAt(1)==="/"?e=i.protocol+e:e=i.host+e),/^(https?|wss?):\/\//.test(e)||(typeof i<"u"?e=i.protocol+"//"+e:e="https://"+e),l=yd(e)),l.port||(/^(http|ws)$/.test(l.protocol)?l.port="80":/^(http|ws)s$/.test(l.protocol)&&(l.port="443")),l.path=l.path||"/";const p=l.host.indexOf(":")!==-1?"["+l.host+"]":l.host;return l.id=l.protocol+"://"+p+":"+l.port+o,l.href=l.protocol+"://"+p+(i&&i.port===l.port?"":":"+l.port),l}const Fy=typeof ArrayBuffer=="function",Dy=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e.buffer instanceof ArrayBuffer,dg=Object.prototype.toString,By=typeof Blob=="function"||typeof Blob<"u"&&dg.call(Blob)==="[object BlobConstructor]",Hy=typeof File=="function"||typeof File<"u"&&dg.call(File)==="[object FileConstructor]";function Hd(e){return Fy&&(e instanceof ArrayBuffer||Dy(e))||By&&e instanceof Blob||Hy&&e instanceof File}function Bl(e,o){if(!e||typeof e!="object")return!1;if(Array.isArray(e)){for(let i=0,l=e.length;i<l;i++)if(Bl(e[i]))return!0;return!1}if(Hd(e))return!0;if(e.toJSON&&typeof e.toJSON=="function"&&arguments.length===1)return Bl(e.toJSON(),!0);for(const i in e)if(Object.prototype.hasOwnProperty.call(e,i)&&Bl(e[i]))return!0;return!1}function Uy(e){const o=[],i=e.data,l=e;return l.data=Hl(i,o),l.attachments=o.length,{packet:l,buffers:o}}function Hl(e,o,i){if(!e)return e;if(Hd(e)){const l={_placeholder:!0,num:o.length};return o.push(e),l}else if(Array.isArray(e)){const l=new Array(e.length);for(let d=0;d<e.length;d++)l[d]=Hl(e[d],o);return l}else if(typeof e=="object"&&!(e instanceof Date)){if(e.toJSON&&typeof e.toJSON=="function"&&!i)return Hl(e.toJSON(),o,!0);const l={};for(const d in e)Object.prototype.hasOwnProperty.call(e,d)&&(l[d]=Hl(e[d],o));return l}return e}function Wy(e,o){return e.data=vd(e.data,o),delete e.attachments,e}function vd(e,o){if(!e)return e;if(e&&e._placeholder===!0){if(typeof e.num=="number"&&e.num>=0&&e.num<o.length)return o[e.num];throw new Error("illegal attachments")}else if(Array.isArray(e))for(let i=0;i<e.length;i++)e[i]=vd(e[i],o);else if(typeof e=="object")for(const i in e)Object.prototype.hasOwnProperty.call(e,i)&&(e[i]=vd(e[i],o));return e}const Vy=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var tt;(function(e){e[e.CONNECT=0]="CONNECT",e[e.DISCONNECT=1]="DISCONNECT",e[e.EVENT=2]="EVENT",e[e.ACK=3]="ACK",e[e.CONNECT_ERROR=4]="CONNECT_ERROR",e[e.BINARY_EVENT=5]="BINARY_EVENT",e[e.BINARY_ACK=6]="BINARY_ACK"})(tt||(tt={}));class Gy{constructor(o){this.replacer=o}encode(o){return(o.type===tt.EVENT||o.type===tt.ACK)&&Bl(o)?this.encodeAsBinary({type:o.type===tt.EVENT?tt.BINARY_EVENT:tt.BINARY_ACK,nsp:o.nsp,data:o.data,id:o.id}):[this.encodeAsString(o)]}encodeAsString(o){let i=""+o.type;return(o.type===tt.BINARY_EVENT||o.type===tt.BINARY_ACK)&&(i+=o.attachments+"-"),o.nsp&&o.nsp!=="/"&&(i+=o.nsp+","),o.id!=null&&(i+=o.id),o.data!=null&&(i+=JSON.stringify(o.data,this.replacer)),i}encodeAsBinary(o){const i=Uy(o),l=this.encodeAsString(i.packet),d=i.buffers;return d.unshift(l),d}}class Ud extends Bt{constructor(o){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof o=="function"?{reviver:o}:o)}add(o){let i;if(typeof o=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");i=this.decodeString(o);const l=i.type===tt.BINARY_EVENT;l||i.type===tt.BINARY_ACK?(i.type=l?tt.EVENT:tt.ACK,this.reconstructor=new qy(i)):super.emitReserved("decoded",i)}else if(Hd(o)||o.base64)if(this.reconstructor)i=this.reconstructor.takeBinaryData(o),i&&(this.reconstructor=null,super.emitReserved("decoded",i));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+o)}decodeString(o){let i=0;const l={type:Number(o.charAt(0))};if(tt[l.type]===void 0)throw new Error("unknown packet type "+l.type);if(l.type===tt.BINARY_EVENT||l.type===tt.BINARY_ACK){const p=i+1;for(;o.charAt(++i)!=="-"&&i!=o.length;);const m=o.substring(p,i);if(m!=Number(m)||o.charAt(i)!=="-")throw new Error("Illegal attachments");const g=Number(m);if(!Ky(g)||g<1)throw new Error("Illegal attachments");if(g>this.opts.maxAttachments)throw new Error("too many attachments");l.attachments=g}if(o.charAt(i+1)==="/"){const p=i+1;for(;++i&&!(o.charAt(i)===","||i===o.length););l.nsp=o.substring(p,i)}else l.nsp="/";const d=o.charAt(i+1);if(d!==""&&Number(d)==d){const p=i+1;for(;++i;){const m=o.charAt(i);if(m==null||Number(m)!=m){--i;break}if(i===o.length)break}l.id=Number(o.substring(p,i+1))}if(o.charAt(++i)){const p=this.tryParse(o.substr(i));if(Ud.isPayloadValid(l.type,p))l.data=p;else throw new Error("invalid payload")}return l}tryParse(o){try{return JSON.parse(o,this.opts.reviver)}catch{return!1}}static isPayloadValid(o,i){switch(o){case tt.CONNECT:return Ih(i);case tt.DISCONNECT:return i===void 0;case tt.CONNECT_ERROR:return typeof i=="string"||Ih(i);case tt.EVENT:case tt.BINARY_EVENT:return Array.isArray(i)&&(typeof i[0]=="number"||typeof i[0]=="string"&&Vy.indexOf(i[0])===-1);case tt.ACK:case tt.BINARY_ACK:return Array.isArray(i)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class qy{constructor(o){this.packet=o,this.buffers=[],this.reconPack=o}takeBinaryData(o){if(this.buffers.push(o),this.buffers.length===this.reconPack.attachments){const i=Wy(this.reconPack,this.buffers);return this.finishedReconstruction(),i}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const Ky=Number.isInteger||function(e){return typeof e=="number"&&isFinite(e)&&Math.floor(e)===e};function Ih(e){return Object.prototype.toString.call(e)==="[object Object]"}const Yy=Object.freeze(Object.defineProperty({__proto__:null,Decoder:Ud,Encoder:Gy,get PacketType(){return tt}},Symbol.toStringTag,{value:"Module"}));function Er(e,o,i){return e.on(o,i),function(){e.off(o,i)}}const Qy=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class pg extends Bt{constructor(o,i,l){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=o,this.nsp=i,l&&l.auth&&(this.auth=l.auth),this._opts=Object.assign({},l),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const o=this.io;this.subs=[Er(o,"open",this.onopen.bind(this)),Er(o,"packet",this.onpacket.bind(this)),Er(o,"error",this.onerror.bind(this)),Er(o,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...o){return o.unshift("message"),this.emit.apply(this,o),this}emit(o,...i){var l,d,p;if(Qy.hasOwnProperty(o))throw new Error('"'+o.toString()+'" is a reserved event name');if(i.unshift(o),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(i),this;const m={type:tt.EVENT,data:i};if(m.options={},m.options.compress=this.flags.compress!==!1,typeof i[i.length-1]=="function"){const C=this.ids++,I=i.pop();this._registerAckCallback(C,I),m.id=C}const g=(d=(l=this.io.engine)===null||l===void 0?void 0:l.transport)===null||d===void 0?void 0:d.writable,x=this.connected&&!(!((p=this.io.engine)===null||p===void 0)&&p._hasPingExpired());return this.flags.volatile&&!g||(x?(this.notifyOutgoingListeners(m),this.packet(m)):this.sendBuffer.push(m)),this.flags={},this}_registerAckCallback(o,i){var l;const d=(l=this.flags.timeout)!==null&&l!==void 0?l:this._opts.ackTimeout;if(d===void 0){this.acks[o]=i;return}const p=this.io.setTimeoutFn(()=>{delete this.acks[o];for(let g=0;g<this.sendBuffer.length;g++)this.sendBuffer[g].id===o&&this.sendBuffer.splice(g,1);i.call(this,new Error("operation has timed out"))},d),m=(...g)=>{this.io.clearTimeoutFn(p),i.apply(this,g)};m.withError=!0,this.acks[o]=m}emitWithAck(o,...i){return new Promise((l,d)=>{const p=(m,g)=>m?d(m):l(g);p.withError=!0,i.push(p),this.emit(o,...i)})}_addToQueue(o){let i;typeof o[o.length-1]=="function"&&(i=o.pop());const l={id:this._queueSeq++,tryCount:0,pending:!1,args:o,flags:Object.assign({fromQueue:!0},this.flags)};o.push((d,...p)=>(this._queue[0],d!==null?l.tryCount>this._opts.retries&&(this._queue.shift(),i&&i(d)):(this._queue.shift(),i&&i(null,...p)),l.pending=!1,this._drainQueue())),this._queue.push(l),this._drainQueue()}_drainQueue(o=!1){if(!this.connected||this._queue.length===0)return;const i=this._queue[0];i.pending&&!o||(i.pending=!0,i.tryCount++,this.flags=i.flags,this.emit.apply(this,i.args))}packet(o){o.nsp=this.nsp,this.io._packet(o)}onopen(){typeof this.auth=="function"?this.auth(o=>{this._sendConnectPacket(o)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(o){this.packet({type:tt.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},o):o})}onerror(o){this.connected||this.emitReserved("connect_error",o)}onclose(o,i){this.connected=!1,delete this.id,this.emitReserved("disconnect",o,i),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(o=>{if(!this.sendBuffer.some(l=>String(l.id)===o)){const l=this.acks[o];delete this.acks[o],l.withError&&l.call(this,new Error("socket has been disconnected"))}})}onpacket(o){if(o.nsp===this.nsp)switch(o.type){case tt.CONNECT:o.data&&o.data.sid?this.onconnect(o.data.sid,o.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case tt.EVENT:case tt.BINARY_EVENT:this.onevent(o);break;case tt.ACK:case tt.BINARY_ACK:this.onack(o);break;case tt.DISCONNECT:this.ondisconnect();break;case tt.CONNECT_ERROR:this.destroy();const l=new Error(o.data.message);l.data=o.data.data,this.emitReserved("connect_error",l);break}}onevent(o){const i=o.data||[];o.id!=null&&i.push(this.ack(o.id)),this.connected?this.emitEvent(i):this.receiveBuffer.push(Object.freeze(i))}emitEvent(o){if(this._anyListeners&&this._anyListeners.length){const i=this._anyListeners.slice();for(const l of i)l.apply(this,o)}super.emit.apply(this,o),this._pid&&o.length&&typeof o[o.length-1]=="string"&&(this._lastOffset=o[o.length-1])}ack(o){const i=this;let l=!1;return function(...d){l||(l=!0,i.packet({type:tt.ACK,id:o,data:d}))}}onack(o){const i=this.acks[o.id];typeof i=="function"&&(delete this.acks[o.id],i.withError&&o.data.unshift(null),i.apply(this,o.data))}onconnect(o,i){this.id=o,this.recovered=i&&this._pid===i,this._pid=i,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(o=>this.emitEvent(o)),this.receiveBuffer=[],this.sendBuffer.forEach(o=>{this.notifyOutgoingListeners(o),this.packet(o)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(o=>o()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:tt.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(o){return this.flags.compress=o,this}get volatile(){return this.flags.volatile=!0,this}timeout(o){return this.flags.timeout=o,this}onAny(o){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(o),this}prependAny(o){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(o),this}offAny(o){if(!this._anyListeners)return this;if(o){const i=this._anyListeners;for(let l=0;l<i.length;l++)if(o===i[l])return i.splice(l,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(o){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(o),this}prependAnyOutgoing(o){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(o),this}offAnyOutgoing(o){if(!this._anyOutgoingListeners)return this;if(o){const i=this._anyOutgoingListeners;for(let l=0;l<i.length;l++)if(o===i[l])return i.splice(l,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(o){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const i=this._anyOutgoingListeners.slice();for(const l of i)l.apply(this,o.data)}}}function xi(e){e=e||{},this.ms=e.min||100,this.max=e.max||1e4,this.factor=e.factor||2,this.jitter=e.jitter>0&&e.jitter<=1?e.jitter:0,this.attempts=0}xi.prototype.duration=function(){var e=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var o=Math.random(),i=Math.floor(o*this.jitter*e);e=(Math.floor(o*10)&1)==0?e-i:e+i}return Math.min(e,this.max)|0};xi.prototype.reset=function(){this.attempts=0};xi.prototype.setMin=function(e){this.ms=e};xi.prototype.setMax=function(e){this.max=e};xi.prototype.setJitter=function(e){this.jitter=e};class wd extends Bt{constructor(o,i){var l;super(),this.nsps={},this.subs=[],o&&typeof o=="object"&&(i=o,o=void 0),i=i||{},i.path=i.path||"/socket.io",this.opts=i,ac(this,i),this.reconnection(i.reconnection!==!1),this.reconnectionAttempts(i.reconnectionAttempts||1/0),this.reconnectionDelay(i.reconnectionDelay||1e3),this.reconnectionDelayMax(i.reconnectionDelayMax||5e3),this.randomizationFactor((l=i.randomizationFactor)!==null&&l!==void 0?l:.5),this.backoff=new xi({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(i.timeout==null?2e4:i.timeout),this._readyState="closed",this.uri=o;const d=i.parser||Yy;this.encoder=new d.Encoder,this.decoder=new d.Decoder,this._autoConnect=i.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(o){return arguments.length?(this._reconnection=!!o,o||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(o){return o===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=o,this)}reconnectionDelay(o){var i;return o===void 0?this._reconnectionDelay:(this._reconnectionDelay=o,(i=this.backoff)===null||i===void 0||i.setMin(o),this)}randomizationFactor(o){var i;return o===void 0?this._randomizationFactor:(this._randomizationFactor=o,(i=this.backoff)===null||i===void 0||i.setJitter(o),this)}reconnectionDelayMax(o){var i;return o===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=o,(i=this.backoff)===null||i===void 0||i.setMax(o),this)}timeout(o){return arguments.length?(this._timeout=o,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(o){if(~this._readyState.indexOf("open"))return this;this.engine=new ug(this.uri,this.opts);const i=this.engine,l=this;this._readyState="opening",this.skipReconnect=!1;const d=Er(i,"open",function(){l.onopen(),o&&o()}),p=g=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",g),o?o(g):this.maybeReconnectOnOpen()},m=Er(i,"error",p);if(this._timeout!==!1){const g=this._timeout,x=this.setTimeoutFn(()=>{d(),p(new Error("timeout")),i.close()},g);this.opts.autoUnref&&x.unref(),this.subs.push(()=>{this.clearTimeoutFn(x)})}return this.subs.push(d),this.subs.push(m),this}connect(o){return this.open(o)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const o=this.engine;this.subs.push(Er(o,"ping",this.onping.bind(this)),Er(o,"data",this.ondata.bind(this)),Er(o,"error",this.onerror.bind(this)),Er(o,"close",this.onclose.bind(this)),Er(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(o){try{this.decoder.add(o)}catch(i){this.onclose("parse error",i)}}ondecoded(o){ic(()=>{this.emitReserved("packet",o)},this.setTimeoutFn)}onerror(o){this.emitReserved("error",o)}socket(o,i){let l=this.nsps[o];return l?this._autoConnect&&!l.active&&l.connect():(l=new pg(this,o,i),this.nsps[o]=l),l}_destroy(o){const i=Object.keys(this.nsps);for(const l of i)if(this.nsps[l].active)return;this._close()}_packet(o){const i=this.encoder.encode(o);for(let l=0;l<i.length;l++)this.engine.write(i[l],o.options)}cleanup(){this.subs.forEach(o=>o()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(o,i){var l;this.cleanup(),(l=this.engine)===null||l===void 0||l.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",o,i),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const o=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const i=this.backoff.duration();this._reconnecting=!0;const l=this.setTimeoutFn(()=>{o.skipReconnect||(this.emitReserved("reconnect_attempt",o.backoff.attempts),!o.skipReconnect&&o.open(d=>{d?(o._reconnecting=!1,o.reconnect(),this.emitReserved("reconnect_error",d)):o.onreconnect()}))},i);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}}onreconnect(){const o=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",o)}}const Qi={};function Ul(e,o){typeof e=="object"&&(o=e,e=void 0),o=o||{};const i=Oy(e,o.path||"/socket.io"),l=i.source,d=i.id,p=i.path,m=Qi[d]&&p in Qi[d].nsps,g=o.forceNew||o["force new connection"]||o.multiplex===!1||m;let x;return g?x=new wd(l,o):(Qi[d]||(Qi[d]=new wd(l,o)),x=Qi[d]),i.query&&!o.query&&(o.query=i.queryKey),x.socket(i.path,o)}Object.assign(Ul,{Manager:wd,Socket:pg,io:Ul,connect:Ul});const ms="";async function ne(e,{method:o="GET",token:i,body:l,headers:d={}}={}){const p=await fetch(`${ms}${e}`,{method:o,cache:"no-store",headers:{"Content-Type":"application/json",...i?{Authorization:`Bearer ${i}`}:{},...d},body:l?JSON.stringify(l):void 0}),m=await p.json().catch(()=>({}));if(!p.ok){const g=new Error(m.error||`Falha na requisição (${p.status})`);throw g.status=p.status,g}return m}const Ie={login(e,o){return ne("/api/auth/login",{method:"POST",body:{email:e,password:o}})},getMe(e){return ne("/api/auth/me",{token:e})},logout(e){return e?ne("/api/auth/logout",{method:"POST",token:e}).catch(()=>{}):Promise.resolve()},changePassword(e,{currentPassword:o,newPassword:i}){return ne("/api/auth/change-password",{method:"POST",token:e,body:{current_password:o,new_password:i}})},getUsers(e){return ne("/api/users",{token:e})},createUser(e,{name:o,email:i,password:l,role:d}){return ne("/api/users",{method:"POST",token:e,body:{name:o,email:i,password:l,role:d}})},updateUser(e,o,i){return ne(`/api/users/${o}`,{method:"PUT",token:e,body:i})},deleteUser(e,o){return ne(`/api/users/${o}`,{method:"DELETE",token:e})},getAuditLogs(e,{category:o="ALL",q:i="",machineId:l=null,userId:d=null,actorEmail:p="",dateFrom:m="",dateTo:g="",limit:x=100,offset:H=0}={}){const C=new URLSearchParams;o&&o!=="ALL"&&C.set("category",String(o)),i&&String(i).trim()&&C.set("q",String(i).trim()),l&&C.set("machine_id",String(l)),d&&C.set("user_id",String(d)),p&&String(p).trim()&&C.set("actor_email",String(p).trim()),m&&String(m).trim()&&C.set("date_from",String(m).trim()),g&&String(g).trim()&&C.set("date_to",String(g).trim()),x&&C.set("limit",String(x)),H>0&&C.set("offset",String(H));const I=C.toString();return ne(`/api/audit-logs${I?`?${I}`:""}`,{token:e})},getAuditActors(e){return ne("/api/audit-logs/actors",{token:e})},verifyAuditChain(e){return ne("/api/audit-logs/verify-chain",{method:"POST",token:e})},async exportAuditLogsCsv(e,{category:o="ALL",q:i="",machineId:l=null,userId:d=null,actorEmail:p="",dateFrom:m="",dateTo:g=""}={}){const x=new URLSearchParams;o&&o!=="ALL"&&x.set("category",String(o)),i&&String(i).trim()&&x.set("q",String(i).trim()),l&&x.set("machine_id",String(l)),d&&x.set("user_id",String(d)),p&&String(p).trim()&&x.set("actor_email",String(p).trim()),m&&String(m).trim()&&x.set("date_from",String(m).trim()),g&&String(g).trim()&&x.set("date_to",String(g).trim());const H=x.toString(),C=await fetch(`${ms}/api/audit-logs/export${H?`?${H}`:""}`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!C.ok){const U=await C.json().catch(()=>({})),V=new Error(U.error||`Falha ao exportar trilha (${C.status})`);throw V.status=C.status,V}const I=await C.blob(),L=C.headers.get("Content-Disposition")||"",J=/filename="?([^"]+)"?/i.exec(L),re=J?J[1]:`pulso-rmm-auditoria-forense-${new Date().toISOString().slice(0,10)}.csv`,se=C.headers.get("X-Export-SHA256")||"";return{blob:I,filename:re,sha256:se}},auditReportPrint(e,o){return ne("/api/audit-logs/audit-report-print",{method:"POST",token:e,body:o})},getInventoryChanges(e,{machineId:o,limit:i=120}={}){const l=new URLSearchParams;o&&l.set("machine_id",o),i&&l.set("limit",i);const d=l.toString();return ne(`/api/inventory/changes${d?`?${d}`:""}`,{token:e})},getMachineSoftware(e,o){return ne(`/api/machines/${o}/software`,{token:e})},getFleetSoftware(e,{unitId:o=null,sectorId:i=null,scope:l=null,q:d=""}={}){const p=new URLSearchParams;o&&o!=="ALL"&&p.set("unit_id",String(o)),i&&i!=="ALL"&&p.set("sector_id",String(i)),l&&l!=="ALL"&&p.set("scope",String(l)),d&&String(d).trim()&&p.set("q",String(d).trim());const m=p.toString();return ne(`/api/inventory/software${m?`?${m}`:""}`,{token:e})},async downloadAgentInstaller(e){const o=await fetch(`${ms}/api/agent/download`,{method:"GET",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!o.ok){const p=await o.json().catch(()=>({})),m=new Error(p.error||`Falha ao baixar instalador (${o.status})`);throw m.status=o.status,m}const i=await o.blob(),l=window.URL.createObjectURL(i),d=document.createElement("a");d.href=l,d.download="IpojucaRMM-Setup.exe",document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>window.URL.revokeObjectURL(l),4e3)},revokeMachine(e,o,i=!0,l=""){return ne(`/api/machines/${o}/revoke`,{method:"POST",token:e,body:{revoked:i,reason:l}})},getUnits(e){return ne("/api/units",{token:e})},createUnit(e,o){return ne("/api/units",{method:"POST",token:e,body:o})},updateUnit(e,o,i){return ne(`/api/units/${o}`,{method:"PUT",token:e,body:i})},applyCorporateTemplate(e,o){return ne(`/api/units/${o}/apply-corporate-template`,{method:"POST",token:e})},reorganizeUnitLayout(e,o,{floorLevel:i=null}={}){return ne(`/api/units/${o}/reorganize-layout`,{method:"POST",token:e,body:i?{floor_level:Number(i)}:{}})},deleteUnit(e,o,i={}){const l=new URLSearchParams;i.target_unit_id&&l.set("target_unit_id",i.target_unit_id),i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const d=l.toString();return ne(`/api/units/${o}${d?`?${d}`:""}`,{method:"DELETE",token:e,body:i})},createSector(e,o,i){return ne(`/api/units/${o}/sectors`,{method:"POST",token:e,body:i})},updateSector(e,o,i){return ne(`/api/sectors/${o}`,{method:"PUT",token:e,body:i})},deleteSector(e,o,i={}){const l=new URLSearchParams;i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const d=l.toString();return ne(`/api/sectors/${o}${d?`?${d}`:""}`,{method:"DELETE",token:e,body:i})},getMachines(e,{unitId:o,status:i}={}){const l=new URLSearchParams;o&&l.set("unit_id",o),i&&l.set("status",i);const d=l.toString();return ne(`/api/machines${d?`?${d}`:""}`,{token:e})},getMachineDiagnostics(e,o){return ne(`/api/machines/${o}/diagnostics`,{token:e})},refreshMachineTelemetryNow(e,o){return ne(`/api/machines/${o}/refresh-telemetry`,{method:"POST",token:e})},deleteMachine(e,o,{permanent:i=!1}={}){return ne(`/api/machines/${o}${i?"?permanent=true":""}`,{method:"DELETE",token:e})},getAgentVersionInfo(){return ne("/api/agent/version")},updateMachineAgent(e,o){return ne(`/api/machines/${o}/update-agent`,{method:"POST",token:e})},updateAllAgents(e){return ne("/api/agent/update-all",{method:"POST",token:e})},getMessagesInbox(e,{filter:o,unitId:i,neighborhood:l,q:d,sort:p,limit:m}={}){const g=new URLSearchParams;o&&o!=="ALL"&&g.set("filter",o),i&&g.set("unit_id",String(i)),l&&g.set("neighborhood",l),d&&g.set("q",d),p&&g.set("sort",p),m&&g.set("limit",String(m));const x=g.toString();return ne(`/api/messages/inbox${x?`?${x}`:""}`,{token:e})},getMachineMessages(e,o){return ne(`/api/machines/${o}/messages`,{token:e})},sendMachineMessage(e,o,i){return ne(`/api/machines/${o}/messages`,{method:"POST",token:e,body:{message:i}})},ackMachineMessages(e,o){return ne(`/api/machines/${o}/messages/ack`,{method:"POST",token:e})},updateMachineLocation(e,o,{unitId:i,sectorId:l}){return ne(`/api/machines/${o}/location`,{method:"POST",token:e,body:{unit_id:i,sector_id:l}})},getTaskCatalog(e){return ne("/api/catalog/tasks",{token:e})},getApprovedPrinters(e,o,i){const l=new URLSearchParams;o&&l.set("unit_id",o),i&&l.set("machine_id",i);const d=l.toString()?`?${l.toString()}`:"";return ne(`/api/printers${d}`,{token:e})},dispatchAuthorizedTask(e,{machineId:o,taskCode:i,parameters:l,reason:d}){return ne("/api/command",{method:"POST",token:e,body:{machine_id:o,task_code:i,parameters:l,reason:d}})},getAlerts(e){return ne("/api/alerts",{token:e})},getPolicyCatalog(e){return ne("/api/policies/catalog",{token:e})},createPolicyCategory(e,o){return ne("/api/policies/categories",{method:"POST",token:e,body:o})},updatePolicyCategory(e,o,i){return ne(`/api/policies/categories/${encodeURIComponent(o)}`,{method:"PUT",token:e,body:i})},resetPolicyCategory(e,o){return ne(`/api/policies/categories/${encodeURIComponent(o)}/reset`,{method:"POST",token:e})},deletePolicyCategory(e,o){return ne(`/api/policies/categories/${encodeURIComponent(o)}`,{method:"DELETE",token:e})},getPolicies(e){return ne("/api/policies",{token:e})},createPolicy(e,o){return ne("/api/policies",{method:"POST",token:e,body:o})},updatePolicy(e,o,i){return ne(`/api/policies/${o}`,{method:"PUT",token:e,body:i})},deletePolicy(e,o){return ne(`/api/policies/${o}`,{method:"DELETE",token:e})},getMachineEffectivePolicy(e,o){return ne(`/api/machines/${o}/effective-policy`,{token:e})},getRemoteConfig(e){return ne("/api/remote/config",{token:e})},updateRemoteConfig(e,o){return ne("/api/remote/config",{method:"PUT",token:e,body:o})},async downloadTechnicianSetupScript(e){const o=await fetch(`${ms}/api/remote/technician-setup-script`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!o.ok){const m=await o.json().catch(()=>({})),g=new Error(m.error||`Falha ao baixar script (${o.status})`);throw g.status=o.status,g}const i=await o.text(),l=new Blob([i],{type:"text/plain;charset=utf-8"}),d=window.URL.createObjectURL(l),p=document.createElement("a");return p.href=d,p.download="pulso-remote-setup.cmd",document.body.appendChild(p),p.click(),p.remove(),window.URL.revokeObjectURL(d),{filename:"pulso-remote-setup.cmd",size:i.length}},getRemoteSessions(e,{machineId:o,limit:i=40}={}){const l=new URLSearchParams;o&&l.set("machine_id",String(o)),i&&l.set("limit",String(i));const d=l.toString();return ne(`/api/remote/sessions${d?`?${d}`:""}`,{token:e})},getMachineRemoteStatus(e,o){return ne(`/api/machines/${o}/remote-status`,{token:e})},startRemoteSession(e,o,{reason:i=""}={}){return ne(`/api/machines/${o}/remote-sessions`,{method:"POST",token:e,body:{reason:i}})},endRemoteSession(e,o){return ne(`/api/remote/sessions/${encodeURIComponent(o)}/end`,{method:"POST",token:e})},getRemoteRecordingStorage(e){return ne("/api/remote/recordings/storage",{token:e})},recompressRemoteRecordings(e,{limit:o=10}={}){return ne("/api/remote/recordings/recompress",{method:"POST",token:e,body:{limit:o}})},getRemoteSessionRecording(e,o){return ne(`/api/remote/sessions/${encodeURIComponent(o)}/recording`,{token:e})},async fetchRemoteRecordingFrameBlob(e,o,i){const l=await fetch(`${ms}/api/remote/sessions/${encodeURIComponent(o)}/recording/frames/${Number(i)}`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!l.ok){const d=await l.json().catch(()=>({})),p=new Error(d.error||`Falha ao carregar quadro #${i} (${l.status})`);throw p.status=l.status,p}return l.blob()},async fetchRemoteRecordingVideoBlob(e,o){const i=await fetch(`${ms}/api/remote/sessions/${encodeURIComponent(o)}/recording/video`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!i.ok){const l=await i.json().catch(()=>({})),d=new Error(l.error||`Falha ao carregar vídeo MP4 (${i.status})`);throw d.status=i.status,d}return i.blob()},verifyRemoteSessionRecording(e,o){return ne(`/api/remote/sessions/${encodeURIComponent(o)}/recording/verify`,{method:"POST",token:e})},auditRemoteRecordingExport(e,o,i="webm"){return ne(`/api/remote/sessions/${encodeURIComponent(o)}/recording/audit-export`,{method:"POST",token:e,body:{format:i}})},getNetworkDevices(e,{unitId:o,type:i,status:l,search:d}={}){const p=new URLSearchParams;o&&p.set("unitId",String(o)),i&&i!=="ALL"&&p.set("type",i),l&&l!=="ALL"&&p.set("status",l),d&&p.set("search",d);const m=p.toString()?`?${p.toString()}`:"";return ne(`/api/network/devices${m}`,{token:e})},getNetworkDeviceDetail(e,o,i=30){const l=i?`?days=${encodeURIComponent(String(i))}`:"";return ne(`/api/network/devices/${o}${l}`,{token:e})},getNetworkDevicePrintAudit(e,o,i=30){return ne(`/api/network/devices/${o}/print-audit?days=${encodeURIComponent(String(i))}`,{token:e})},createNetworkDevice(e,o){return ne("/api/network/devices",{method:"POST",token:e,body:o})},updateNetworkDevice(e,o,i){return ne(`/api/network/devices/${o}`,{method:"PATCH",token:e,body:i})},deleteNetworkDevice(e,o){return ne(`/api/network/devices/${o}`,{method:"DELETE",token:e})},probeNetworkDeviceNow(e,o){return ne(`/api/network/devices/${o}/probe-now`,{method:"POST",token:e})},getUnitProbeSettings(e,o){return ne(`/api/network/units/${o}/probe`,{token:e})},updateUnitProbeSettings(e,o,i){return ne(`/api/network/units/${o}/probe`,{method:"PUT",token:e,body:i})},getDiscoveredNetworkDevices(e,o){return ne(`/api/network/units/${o}/discovered`,{token:e})},triggerUnitNetworkDiscovery(e,o,i={}){return ne(`/api/network/units/${o}/discover`,{method:"POST",token:e,body:i})},getNetworkAlerts(e,{unitId:o,deviceId:i,status:l,limit:d}={}){const p=new URLSearchParams;o&&p.set("unitId",String(o)),i&&p.set("deviceId",String(i)),l&&p.set("status",l),d&&p.set("limit",String(d));const m=p.toString()?`?${p.toString()}`:"";return ne(`/api/network/alerts${m}`,{token:e})},acknowledgeNetworkAlert(e,o){return ne(`/api/network/alerts/${o}/ack`,{method:"POST",token:e})},getHealthThresholds(e){return ne("/api/settings/health-thresholds",{token:e})},updateHealthThresholds(e,o){return ne("/api/settings/health-thresholds",{method:"PUT",token:e,body:o})},getEnergyOverview(e,{days:o=30,unitId:i=null,assetScope:l="ALL"}={}){const d=new URLSearchParams;return d.set("days",String(o)),i&&i!=="ALL"&&d.set("unit_id",String(i)),l&&d.set("asset_scope",String(l)),ne(`/api/energy/overview?${d.toString()}`,{token:e})},getMachineEnergyDetail(e,o,i=30){return ne(`/api/energy/machines/${o}?days=${Number(i)||30}`,{token:e})},getEnergySettings(e){return ne("/api/energy/settings",{token:e})},updateEnergySettings(e,o){return ne("/api/energy/settings",{method:"PUT",token:e,body:o})},updateUnitEnergySettings(e,o,i){return ne(`/api/energy/units/${o}/settings`,{method:"PUT",token:e,body:i})},updateMachineEnergyCalibration(e,o,i){return ne(`/api/energy/machines/${o}/calibration`,{method:"PUT",token:e,body:i})},updateMachineChassisType(e,o,i){return ne(`/api/machines/${o}/chassis`,{method:"PUT",token:e,body:{chassis_type:i}})},updateNetworkDeviceEnergyCalibration(e,o,i){return ne(`/api/energy/network-devices/${o}/calibration`,{method:"PUT",token:e,body:i})},getExecutiveReport(e,{preset:o="30D",startDate:i=null,endDate:l=null,unitId:d=null,neighborhood:p=null}={}){const m=new URLSearchParams;return o&&m.set("preset",o),i&&m.set("start_date",i),l&&m.set("end_date",l),d&&d!=="ALL"&&m.set("unit_id",String(d)),p&&p!=="ALL"&&m.set("neighborhood",String(p)),ne(`/api/reports/executive?${m.toString()}`,{token:e})},async downloadExecutiveReportXlsx(e,{preset:o="30D",startDate:i=null,endDate:l=null,unitId:d=null,neighborhood:p=null,sections:m=["SLA","ENERGY","PRINTING","INVENTORY"]}={}){const g=new URLSearchParams;o&&g.set("preset",o),i&&g.set("start_date",i),l&&g.set("end_date",l),d&&d!=="ALL"&&g.set("unit_id",String(d)),p&&p!=="ALL"&&g.set("neighborhood",String(p)),Array.isArray(m)&&m.length>0&&g.set("sections",m.join(","));const x=await fetch(`${ms}/api/reports/executive/xlsx?${g.toString()}`,{method:"GET",headers:{Authorization:`Bearer ${e}`}});if(!x.ok){let J=`Falha ao gerar planilha Excel (${x.status})`;try{const re=await x.json();re!=null&&re.error&&(J=re.error)}catch{}throw new Error(J)}const H=await x.blob(),C=x.headers.get("Content-Disposition")||"",I=/filename="?([^"]+)"?/i.exec(C),L=I?I[1]:`pulso-rmm-relatorio-executivo-${new Date().toISOString().slice(0,10)}.xlsx`;return{blob:H,filename:L}},auditExecutiveReportExport(e,o){return ne("/api/reports/executive/audit-export",{method:"POST",token:e,body:o})},getPowerSchedules(e){return ne("/api/power/schedules",{token:e})},createPowerShutdownSchedule(e,o){return ne("/api/power/schedules",{method:"POST",token:e,body:o})},updatePowerShutdownSchedule(e,o,i){return ne(`/api/power/schedules/${o}`,{method:"PUT",token:e,body:i})},deletePowerShutdownSchedule(e,o){return ne(`/api/power/schedules/${o}`,{method:"DELETE",token:e})},bulkShutdownPower(e,o){return ne("/api/power/bulk-shutdown",{method:"POST",token:e,body:o})},wakeMachine(e,o){return ne(`/api/machines/${o}/wake`,{method:"POST",token:e})},simulateAgentHeartbeat({agentUuid:e,agentToken:o,inventory:i,metrics:l}){return ne("/api/heartbeat",{method:"POST",headers:{"X-Agent-Uuid":e,"X-Agent-Token":o},body:{agent_version:"1.0.0",inventory:i,metrics:l}})}};function Xy(e,o={}){const l=Ul("/dashboard",{auth:{token:e},reconnection:!0});return o.onMachineUpdated&&l.on("machine:updated",o.onMachineUpdated),o.onMachineDeleted&&l.on("machine:deleted",o.onMachineDeleted),o.onAlertTriggered&&l.on("alert:triggered",o.onAlertTriggered),o.onTaskUpdated&&l.on("task:updated",o.onTaskUpdated),o.onAgentMessage&&l.on("agent:message",o.onAgentMessage),o.onAgentMessagesAck&&l.on("agent:messages_ack",o.onAgentMessagesAck),o.onAgentMessagesDelivered&&l.on("agent:messages_delivered",o.onAgentMessagesDelivered),o.onUnitsUpdated&&l.on("units:updated",o.onUnitsUpdated),o.onAuditCreated&&l.on("audit:created",o.onAuditCreated),o.onPoliciesUpdated&&l.on("policies:updated",o.onPoliciesUpdated),o.onPolicyMachineSynced&&l.on("policy:machine_synced",o.onPolicyMachineSynced),o.onRemoteConfigUpdated&&l.on("remote:config_updated",o.onRemoteConfigUpdated),o.onRemoteSessionUpdated&&l.on("remote:session_updated",o.onRemoteSessionUpdated),o.onRemoteMachineUpdated&&l.on("remote:machine_updated",o.onRemoteMachineUpdated),o.onNetworkDeviceUpdated&&l.on("network:device_updated",o.onNetworkDeviceUpdated),o.onNetworkDiscoveryCompleted&&l.on("network:discovery_completed",o.onNetworkDiscoveryCompleted),o.onNetworkAlert&&l.on("network:alert",o.onNetworkAlert),o.onNetworkProbeUpdated&&l.on("network:probe_updated",o.onNetworkProbeUpdated),o.onNetworkPrintUpdated&&l.on("network:print_updated",o.onNetworkPrintUpdated),o.onEnergyUpdated&&l.on("energy:updated",o.onEnergyUpdated),o.onPowerSchedulesUpdated&&l.on("power:schedules_updated",o.onPowerSchedulesUpdated),o.onMachineSoftwareUpdated&&l.on("machine:software_updated",o.onMachineSoftwareUpdated),o.onHealthThresholdsUpdated&&l.on("settings:health_thresholds_updated",o.onHealthThresholdsUpdated),o.onConnect&&l.on("connect",o.onConnect),o.onDisconnect&&l.on("disconnect",o.onDisconnect),l}function Ae({size:e=15,strokeWidth:o=1.65,children:i,...l}){return r.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:o,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...l,children:i})}function Ql({size:e=24}){return r.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[r.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"6",fill:"#2D6A4F"}),r.jsx("path",{d:"M7.5 12.25H10.2L11.55 8.5L13.35 15.5L14.7 12.25H16.75",stroke:"#FFFFFF",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]})}function Hu(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M12 5v14M5 12h14"})})}function Wl(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 20h9"}),r.jsx("path",{d:"M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"})]})}function Xl(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M3 6h18"}),r.jsx("path",{d:"M8 6V4h8v2"}),r.jsx("path",{d:"M19 6l-1 14H6L5 6"}),r.jsx("path",{d:"M10 11v6M14 11v6"})]})}function Vr(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})}function Vl(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M6 9l6 6 6-6"})})}function Wd(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M15 18l-6-6 6-6"})})}function Sd(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M9 18l6-6-6-6"})})}function Ah(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),r.jsx("path",{d:"M3 3v5h5"})]})}function Th(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 3v12"}),r.jsx("path",{d:"M7 10l5 5 5-5"}),r.jsx("path",{d:"M5 20h14"})]})}function jd(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 16V7"}),r.jsx("path",{d:"M8.5 10.5L12 7l3.5 3.5"}),r.jsx("path",{d:"M20 16.5A4.5 4.5 0 0 0 17.5 8h-1.26A6.5 6.5 0 1 0 4 14.5"})]})}function Ph(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),r.jsx("path",{d:"M16 17l5-5-5-5"}),r.jsx("path",{d:"M21 12H9"})]})}function Vd(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"11",cy:"11",r:"7"}),r.jsx("path",{d:"M20 20l-3.5-3.5"})]})}function Jy(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"7"}),r.jsx("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3"})]})}function Go(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M6 9V3h12v6"}),r.jsx("path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}),r.jsx("rect",{x:"6",y:"14",width:"12",height:"7",rx:"1"})]})}function Jl(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M21 12a9 9 0 0 0-15.5-6.3L3 8"}),r.jsx("path",{d:"M3 3v5h5"}),r.jsx("path",{d:"M3 12a9 9 0 0 0 15.5 6.3L21 16"}),r.jsx("path",{d:"M21 21v-5h-5"})]})}function ui(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M3 12h4l2.5-7 5 14 2.5-7h4"})})}function Zy(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M4 17l6-6-6-6"}),r.jsx("path",{d:"M12 19h8"})]})}function e1(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M22 2L11 13"}),r.jsx("path",{d:"M22 2l-7 20-4-9-9-4 20-7z"})]})}function ws(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"}),r.jsx("path",{d:"M12 9v4M12 17h.01"})]})}function t1(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 3l9 4.5-9 4.5-9-4.5L12 3z"}),r.jsx("path",{d:"M3 12l9 4.5 9-4.5"}),r.jsx("path",{d:"M3 16.5L12 21l9-4.5"})]})}function n1(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"}),r.jsx("circle",{cx:"7",cy:"7",r:"1.2",fill:"currentColor",stroke:"none"})]})}function r1(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M9 4v16"})]})}function fg(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),r.jsx("circle",{cx:"12",cy:"12",r:"3"})]})}function hg(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94"}),r.jsx("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"}),r.jsx("path",{d:"M14.12 14.12a3 3 0 1 1-4.24-4.24"}),r.jsx("path",{d:"M2 2l20 20"})]})}function Zl(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),r.jsx("path",{d:"M9 12l2 2 4-4"})]})}function xa(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),r.jsx("path",{d:"M8 21h8M12 17v4"})]})}function ai(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2"}),r.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function lr(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M20 6L9 17l-5-5"})})}function ec(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),r.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}function gs(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})})}function xo(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 2v10"}),r.jsx("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"})]})}function Gd(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M22 12H2"}),r.jsx("path",{d:"M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}),r.jsx("circle",{cx:"6",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"}),r.jsx("circle",{cx:"10",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"})]})}function mg(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M5 12.55a11 11 0 0 1 14.08 0"}),r.jsx("path",{d:"M8.53 16.11a6 6 0 0 1 6.95 0"}),r.jsx("circle",{cx:"12",cy:"19.5",r:"0.9",fill:"currentColor",stroke:"none"})]})}function o1(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),r.jsx("rect",{x:"9.5",y:"9.5",width:"5",height:"5",rx:"0.5"}),r.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})}function gg(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"}),r.jsx("path",{d:"M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"})]})}function qo(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M12 7v5l3 2"})]})}function Uu(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z"}),r.jsx("path",{d:"M9 4v14M15 6v14"})]})}function Wu(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"5",y:"4",width:"14",height:"17",rx:"2"}),r.jsx("path",{d:"M9 4V2.8A1 1 0 0 1 10 2h4a1 1 0 0 1 1 1V4"}),r.jsx("path",{d:"M9 10h6M9 14h6M9 18h4"})]})}function Mh(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),r.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]})}function zh(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"3"}),r.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"})]})}function mw(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"9",cy:"7",r:"4"}),r.jsx("path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}),r.jsx("path",{d:"M16 3.13a4 4 0 0 1 0 7.75"})]})}function s1(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),r.jsx("path",{d:"M21 2l-9.6 9.6"}),r.jsx("path",{d:"M15.5 7.5l3 3L22 7l-3-3"})]})}function i1(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M5.6 5.6l12.8 12.8"})]})}function gw(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"1.5"}),r.jsx("path",{d:"M9 21v-4h6v4"}),r.jsx("path",{d:"M8 7h1.5M14.5 7H16M8 11h1.5M14.5 11H16"})]})}function a1(e){return r.jsxs(Ae,{...e,children:[r.jsx("polygon",{points:"7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"}),r.jsx("path",{d:"M12 8v4M12 16h.01"})]})}function Lh(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})}function l1(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M8.5 12.5l2.3 2.3 4.7-5.1"})]})}function Xi(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"2.5",y:"4.5",width:"19",height:"13",rx:"2"}),r.jsx("path",{d:"M8 20.5h8M12 17.5v3"})]})}function xw(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"6.5",y:"5",width:"3.5",height:"14",rx:"1"}),r.jsx("rect",{x:"14",y:"5",width:"3.5",height:"14",rx:"1"})]})}function yw(e){return r.jsx(Ae,{...e,children:r.jsx("polygon",{points:"7 5 19 12 7 19 7 5"})})}function bw(e){return r.jsxs(Ae,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"4"}),r.jsx("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"})]})}function vw(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})}function Oh(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M13 4h4a2 2 0 0 1 2 2v14"}),r.jsx("path",{d:"M2 20h20"}),r.jsx("path",{d:"M13 20V4.5a1 1 0 0 0-1.26-.97L5.74 5.1A1 1 0 0 0 5 6.07V20"}),r.jsx("circle",{cx:"10.2",cy:"12",r:"0.8",fill:"currentColor",stroke:"none"})]})}function c1(e){return r.jsxs(Ae,{...e,children:[r.jsx("path",{d:"M18 6L7 17l-5-5"}),r.jsx("path",{d:"M22 10l-7.5 7.5L13 16"})]})}function ww(e){return r.jsxs(Ae,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07"}),r.jsx("path",{d:"M19.07 4.93a10 10 0 0 1 0 14.14"})]})}function Sw(e){return r.jsxs(Ae,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M22 9l-6 6M16 9l6 6"})]})}function jw(e){return r.jsxs(Ae,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M15 4v16"})]})}function Fh(e){return r.jsx(Ae,{...e,children:r.jsx("path",{d:"M4 7h16M4 12h16M4 17h16"})})}const u1=Sa`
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
`,Vu=_.div`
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
`,Dh=_.div`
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
`;function $1({onAuthenticated:e,sessionNotice:o=""}){const[i,l]=w.useState(""),[d,p]=w.useState(""),[m,g]=w.useState(!1),[x,H]=w.useState(!1),[C,I]=w.useState(""),[L,J]=w.useState("checking"),re=!1;w.useEffect(()=>{let V=!0;const E=new AbortController;return fetch("/api/health",{signal:E.signal}).then(R=>R.ok?R.json():Promise.reject(new Error("HTTP"))).then(R=>{V&&J((R==null?void 0:R.status)==="ok"?"ok":"down")}).catch(()=>{V&&J("down")}),()=>{V=!1,E.abort()}},[]);async function se(V){V.preventDefault(),I("");const E=i.trim();if(!E||!d){I("Informe seu e-mail e senha para continuar.");return}H(!0);try{await e(E,d)}catch(R){I((R==null?void 0:R.message)||"Não foi possível autenticar. Verifique e-mail e senha.")}finally{H(!1)}}const U=L==="ok"?{color:"#2D6A4F",label:"Serviço Pulso RMM operacional"}:L==="down"?{color:"#C81E1E",label:"Servidor de API indisponível no momento"}:{color:"#7B857F",label:"Verificando disponibilidade da API..."};return r.jsxs(d1,{children:[r.jsxs(p1,{"aria-label":"Visão geral do Pulso RMM",children:[r.jsxs(f1,{children:[r.jsxs("div",{className:"brand-left",children:[r.jsx(Ql,{size:28}),r.jsx("span",{className:"brand-name",children:"Pulso RMM"})]}),r.jsx("span",{className:"brand-org",children:"Monitoramento & Gestão de Estações"})]}),r.jsxs(h1,{children:[r.jsxs("h1",{children:["Monitoramento de estações em tempo real."," ",r.jsx("span",{className:"muted",children:"Inventário, telemetria e suporte remoto."})]}),r.jsxs(m1,{role:"img","aria-label":"Esquema da arquitetura de telemetria entre a central Pulso RMM e estações monitoradas",children:[r.jsxs("div",{className:"topo-head",children:[r.jsx("span",{children:"Arquitetura de comunicação autenticada"}),r.jsx("span",{className:"topo-proto",children:"HMAC-SHA256 · OTA"})]}),r.jsxs(g1,{children:[r.jsxs(x1,{children:[r.jsx("span",{className:"hub-icon",children:r.jsx(Zl,{size:17})}),r.jsx("div",{className:"hub-title",children:"Central TI"}),r.jsx("div",{className:"hub-sub",children:"API · Socket.io"})]}),r.jsxs(y1,{viewBox:"0 0 180 156",preserveAspectRatio:"none","aria-hidden":"true",children:[r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"base-line",d:"M 0 78 L 180 78"}),r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 130, 180 130"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 L 180 78",style:{animationDelay:"0.9s"}}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 130, 180 130",style:{animationDelay:"1.8s"}})]}),r.jsxs(b1,{children:[r.jsxs(Vu,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(xa,{size:14})}),r.jsx("span",{children:"Recepção"})]}),r.jsx("span",{className:"ep-tag",children:"REC"})]}),r.jsxs(Vu,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(xa,{size:14})}),r.jsx("span",{children:"Consultórios"})]}),r.jsx("span",{className:"ep-tag",children:"CONS"})]}),r.jsxs(Vu,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(xa,{size:14})}),r.jsx("span",{children:"Farmácia"})]}),r.jsx("span",{className:"ep-tag",children:"FARM"})]})]})]})]})]}),r.jsxs(v1,{children:[r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Telemetria contínua"}),r.jsx("span",{className:"p-desc",children:"Agente Windows nativo em segundo plano sem interromper o atendimento."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Manutenção homologada"}),r.jsx("span",{className:"p-desc",children:"Catálogo de tarefas assinadas por estação e atualizações SHA-256."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Auditoria e LGPD"}),r.jsx("span",{className:"p-desc",children:"Controle por perfil técnico com registro completo das operações."})]})]})]}),r.jsxs(w1,{"aria-label":"Autenticação do painel Pulso RMM",children:[r.jsxs(S1,{children:[r.jsx(Ql,{size:28}),r.jsxs("div",{children:[r.jsx("div",{className:"m-title",children:"Pulso RMM"}),r.jsx("div",{className:"m-sub",children:"Monitoramento & Gestão de Estações"})]})]}),r.jsxs(j1,{children:[r.jsxs(k1,{children:[r.jsx("h2",{children:"Entrar no painel"}),r.jsx("p",{children:"Use sua conta autorizada pela equipe de TI."})]}),(C||o)&&r.jsxs(E1,{role:"alert",children:[r.jsx("span",{className:"err-icon",children:r.jsx(ws,{size:16})}),r.jsx("span",{children:C||o})]}),r.jsxs(N1,{onSubmit:se,noValidate:!0,children:[r.jsxs(Dh,{children:[r.jsx("label",{htmlFor:"rmm-login-email",children:"E-mail"}),r.jsx("div",{className:"input-box",children:r.jsx("input",{id:"rmm-login-email",type:"email",autoComplete:"username",placeholder:"nome@dominio.com",value:i,onChange:V=>l(V.target.value),disabled:x,required:!0})})]}),r.jsxs(Dh,{$hasToggle:!0,children:[r.jsx("label",{htmlFor:"rmm-login-password",children:"Senha"}),r.jsxs("div",{className:"input-box",children:[r.jsx("input",{id:"rmm-login-password",type:m?"text":"password",autoComplete:"current-password",placeholder:"Digite sua senha",value:d,onChange:V=>p(V.target.value),disabled:x,required:!0}),r.jsx("button",{type:"button",className:"pw-toggle",onClick:()=>g(V=>!V),"aria-label":m?"Ocultar senha":"Exibir senha","aria-pressed":m,disabled:x,children:m?r.jsx(hg,{size:17}):r.jsx(fg,{size:17})})]})]}),r.jsx(_1,{type:"submit",disabled:x,children:x?"Validando credenciais...":"Entrar no painel"})]}),re]}),r.jsxs(C1,{children:[r.jsxs("div",{className:"health-row",children:[r.jsx("span",{className:"health-dot",style:{background:U.color}}),r.jsx("span",{children:U.label})]}),r.jsx("p",{className:"audit-line",children:"Sessões, comandos remotos e alterações de infraestrutura são registrados em trilha de auditoria conforme a LGPD."})]})]})]})}const Bh=86400,R1=180,I1=[{id:"ALL",label:"Todos"},{id:"ONLINE",label:"Online"},{id:"WARNING",label:"Atenção"},{id:"CRITICAL",label:"Crítico"},{id:"OFFLINE",label:"Offline"},{id:"OFFLINE_24H",label:"Offline >24h"},{id:"IDLE",label:"Ociosos"},{id:"MESSAGES",label:"Mensagens"}],_t={NORMAL:{key:"NORMAL",accent:"#2D6A4F",beacon:"#2D6A4F",text:"#1B4332",bg:"rgba(255, 255, 255, 0.88)",pillBg:"rgba(45, 106, 79, 0.10)",border:"rgba(30, 36, 32, 0.13)",emissive:1.35},WARNING:{key:"WARNING",accent:"#B45309",beacon:"#D97706",text:"#92400E",bg:"rgba(255, 252, 245, 0.96)",pillBg:"rgba(180, 83, 9, 0.11)",border:"rgba(180, 83, 9, 0.36)",emissive:1.85},CRITICAL:{key:"CRITICAL",accent:"#C81E1E",beacon:"#DC2626",text:"#991B1B",bg:"rgba(255, 250, 250, 0.97)",pillBg:"rgba(200, 30, 30, 0.11)",border:"rgba(200, 30, 30, 0.42)",emissive:2.3},OFFLINE:{key:"OFFLINE",accent:"#64748B",beacon:"#475569",text:"#475569",bg:"rgba(248, 250, 252, 0.91)",pillBg:"rgba(100, 116, 139, 0.11)",border:"rgba(100, 116, 139, 0.28)",emissive:0},OFFLINE_24H:{key:"OFFLINE_24H",accent:"#C2410C",beacon:"#EA580C",text:"#9A3412",bg:"rgba(255, 248, 241, 0.97)",pillBg:"rgba(234, 88, 12, 0.13)",border:"rgba(234, 88, 12, 0.48)",emissive:0}},kw="#2563EB",fa="#0F766E",Nw="#475569",xg={DESKTOP:"Desktop",LAPTOP:"Notebook",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",SERVER:"Servidor",UNKNOWN:"Desktop"},A1=[{value:"DESKTOP",label:"Desktop"},{value:"LAPTOP",label:"Notebook"},{value:"MINI_PC",label:"Mini PC"},{value:"ALL_IN_ONE",label:"All-in-One"},{value:"SERVER",label:"Servidor"}];function Gl(e={}){const o=String((e==null?void 0:e.inferred_chassis)||(e==null?void 0:e.chassis_type)||"").trim().toUpperCase().replace(/[\s-]+/g,"_");if(o&&o!=="UNKNOWN"&&xg[o])return o;if(Number(e==null?void 0:e.battery_present)===1||(e==null?void 0:e.battery_present)===!0)return"LAPTOP";const i=`${(e==null?void 0:e.manufacturer)||""} ${(e==null?void 0:e.model)||""} ${(e==null?void 0:e.cpu_model)||""}`.toLowerCase();return/\b(poweredge|proliant|thinksystem|primergy|server|xeon)\b/.test(i)?"SERVER":/\b(all[- ]?in[- ]?one|aio|optiplex\s*\d{3,4}\s*aio|proone|thinkcentre\s*neo\s*\d+a)\b/.test(i)?"ALL_IN_ONE":/\b(micro|tiny|mini\b|mff|dm\b|nuc|elitedesk\s*\d+\s*mini|prodesk\s*\d+\s*mini|optiplex\s*\d+\s*micro|thinkcentre\s*m\d+q)\b/.test(i)?"MINI_PC":/\b(latitude|thinkpad|ideapad|inspiron\s*1[34567]|vostro\s*3[45]|probook|elitebook|pavilion\s*1|book|notebook|laptop|vivobook|zenbook|aspire\s*[357]|galaxy\s*book)\b/.test(i)||/\bi[3579]-\d{4,5}[upy]\b|\bryzen\s*[3579]\s*\d{4}[uh]\b/i.test(String((e==null?void 0:e.cpu_model)||""))?"LAPTOP":"DESKTOP"}function Hh(e){const o=typeof e=="string"?String(e).trim().toUpperCase().replace(/[\s-]+/g,"_"):Gl(e);return xg[o]||"Desktop"}const T1=[2,4,6,8,12,16,20,24,32,40,48,64,96,128,256];function P1(e={}){const o=Number((e==null?void 0:e.ram_total_mb)||0),i=o>0?o/1024:Number((e==null?void 0:e.ram_total_gb)||0);if(!Number.isFinite(i)||i<=0)return 0;for(const l of T1)if(i<=l+.25)return l;return Math.ceil(i/2)*2}function Gu(e){const o=Math.max(0,Math.floor(Number(e||0)));if(o<60)return"<1M";const i=Math.floor(o/60);if(i<60)return`${i}M`;const l=Math.floor(i/60);return l<48?`${l}H`:`${Math.floor(l/24)}D`}function _w(e,o=14){const i=String(e||"ESTAÇÃO").trim();if(i.length<=o)return i;const l=i.match(/([-_]?\d{1,3})$/);if(l&&l[1].length<=4){const d=l[1],p=Math.max(5,o-d.length-1);return`${i.slice(0,p)}…${d}`}return`${i.slice(0,o-1)}…`}function yg(e,o=Date.now()){const i=["NORMAL","WARNING","CRITICAL","OFFLINE"].includes(e==null?void 0:e.health_status)?e.health_status:"NORMAL",l=i==="OFFLINE",d=e!=null&&e.last_seen_at?Date.parse(e.last_seen_at):NaN,p=Number.isFinite(d),m=l&&p?Math.max(0,Math.floor((o-d)/1e3)):null,g=!!(l&&p&&m>=Bh),x=Ld(e==null?void 0:e.agent_version,"2.3.0"),H=e==null?void 0:e.idle_seconds,C=!l&&!x&&H!==null&&H!==void 0&&Number.isFinite(Number(H)),I=C?Math.max(0,Math.floor(Number(H))):null,L=!!(C&&I>=R1),J=!!(C&&I>=Bh),re=Math.max(0,Math.floor(Number((e==null?void 0:e.pending_messages_count)||0))),se=g?"OFFLINE_24H":i,U=_t[se]||_t.NORMAL;let V="ONLINE",E="ONLINE";if(i==="CRITICAL")V="CRÍTICO",E="CRÍTICO";else if(i==="WARNING")V="ATENÇÃO",E="ATENÇÃO";else if(l)if(p){const de=Gu(m);V=`OFFLINE · ${de}`,E=g?`OFF · ${de}`:`OFFLINE · ${de}`}else V="OFFLINE",E="OFFLINE";else L&&(V="ONLINE · OCIOSO",E="OCIOSO");let R=15;return i==="CRITICAL"?R=90:g?R=72:i==="WARNING"?R=58:l?R=34:L&&(R=24),re>0&&(R+=50+Math.min(20,re*4)),{rawHealth:i,visualKey:se,visual:U,isOnline:!l,isOffline:l,isOffline24h:g,hasValidLastSeen:p,offlineSeconds:m,offlineDurationShort:l&&p?Gu(m):null,hasReliableIdle:C,idleSeconds:I,idleDurationShort:C&&I>=60?Gu(I):null,isOnlineIdle:L,isIdle24h:J,pendingMessages:re,statusLabel:V,compactStatusLabel:E,priority:R}}function M1(e,o="ALL",i=Date.now()){if(!o||o==="ALL")return!0;const l=yg(e,i);switch(o){case"ONLINE":return l.isOnline;case"WARNING":return l.rawHealth==="WARNING";case"CRITICAL":return l.rawHealth==="CRITICAL";case"OFFLINE":return l.isOffline;case"OFFLINE_24H":return l.isOffline24h;case"IDLE":return l.isOnlineIdle;case"MESSAGES":return l.pendingMessages>0;default:return!0}}function z1(e=[],o=Date.now()){const i={total:0,online:0,normal:0,warning:0,critical:0,offline:0,offline24h:0,idle:0,supportsIdleCount:0,withMessages:0,totalPendingMessages:0};for(const l of e){const d=yg(l,o);i.total+=1,d.isOnline&&(i.online+=1),d.rawHealth==="NORMAL"?i.normal+=1:d.rawHealth==="WARNING"?i.warning+=1:d.rawHealth==="CRITICAL"?i.critical+=1:d.rawHealth==="OFFLINE"&&(i.offline+=1),d.isOffline24h&&(i.offline24h+=1),d.hasReliableIdle&&(i.supportsIdleCount+=1),d.isOnlineIdle&&(i.idle+=1),d.pendingMessages>0&&(i.withMessages+=1,i.totalPendingMessages+=d.pendingMessages)}return i}const Uh=[{id:"DIAG",label:"Diagnóstico"},{id:"MAINT",label:"Manutenção"},{id:"SYSTEM",label:"Sistema e periféricos"}],L1={SYNC_TELEMETRY_NOW:{group:"DIAG",label:"Coletar telemetria",subtitle:"Atualiza CPU, RAM, disco e temperatura",Icon:ui},COLLECT_NETWORK_DIAG:{group:"DIAG",label:"Diagnóstico de rede",subtitle:"IPv4, gateway, DNS e latência local",Icon:mg},CHECK_DISK_HEALTH:{group:"DIAG",label:"Saúde do disco",subtitle:"Integridade física SMART e volume C:",Icon:Gd},LIST_TOP_PROCESSES:{group:"DIAG",label:"Top processos",subtitle:"Processos com maior uso de CPU e RAM",Icon:o1},RESTART_SPOOLER:{group:"MAINT",label:"Reiniciar spooler",subtitle:"Destrava o serviço e a fila de impressão",Icon:Go},CLEAR_TEMP_CACHE:{group:"MAINT",label:"Limpar temporários",subtitle:"Remove cache obsoleto sem tocar arquivos",Icon:gg},FLUSH_DNS_WINSOCK:{group:"MAINT",label:"Limpar cache DNS",subtitle:"Renova a tabela de resolução de nomes",Icon:Jl},UPDATE_AGENT:{group:"SYSTEM",label:"Atualizar agente (OTA)",subtitle:"Baixa, valida SHA-256 e atualiza em silêncio",Icon:jd},INSTALL_APPROVED_PRINTER:{group:"SYSTEM",label:"Instalar impressora",subtitle:"Mapeia impressora de rede homologada",Icon:Go},REBOOT_WORKSTATION:{group:"SYSTEM",label:"Reiniciar estação",subtitle:"Aviso de 30s na tela antes de reiniciar",Icon:xo},SHUTDOWN_WORKSTATION:{group:"SYSTEM",label:"Desligar estação",subtitle:"Aviso na tela antes de desligar (Admin N2)",Icon:xo}};function Ji(e){const o=L1[e==null?void 0:e.code];return o||{group:(e==null?void 0:e.riskLevel)==="HIGH"?"SYSTEM":"MAINT",label:pe((e==null?void 0:e.title)||(e==null?void 0:e.code)||"Tarefa remota"),subtitle:pe((e==null?void 0:e.description)||"Comando remoto homologado"),Icon:Zy}}const O1=Sa`
  from { opacity: 0; }
  to { opacity: 1; }
`,F1=Sa`
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,qd=Sa`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.82); }
`,D1={NORMAL:"Online",WARNING:"Atenção",CRITICAL:"Crítico",OFFLINE:"Offline"};function Wh(e){const o=String(e||"2.3.0").trim(),i=o.match(/(\d+\.\d+(?:\.\d+)?)/);return i?`v${i[1]}`:`v${o}`}function jl(e,o=80,i=92){return e>=i?ue.colors.status.CRITICAL:e>=o?ue.colors.status.WARNING:ue.colors.textPrimary}function kl(e,o=80,i=92,l=ue.colors.brandPrimary){return e>=i?ue.colors.status.CRITICAL:e>=o?ue.colors.status.WARNING:l}const Vh=_.aside`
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
`,Gh=_.header`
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
`,qh=_.span`
  font-family: ${({theme:e})=>e.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.72rem;
  font-weight: 600;
  color: ${({theme:e})=>e.colors.textSecondary};
  white-space: nowrap;
`,Kh=_.span`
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
`,fo=_.button`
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
`,Yh=_.h2`
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: ${({theme:e})=>e.colors.textPrimary};
  line-height: 1.18;
  word-break: break-word;

  @media (max-height: 700px) {
    font-size: 1.06rem;
  }
`,Qh=_.div`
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
`,Xh=_.button`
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
`,qu=_.button`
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
`,Ku=_.footer`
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
`,Wr=_.div`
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
`,Yu=_.button`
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
`,Jh=_.div`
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
`,Zh=_.div`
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
`,em=_.button`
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
      animation: ${qd} 1.1s ease-in-out infinite;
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
    animation: ${({$pulsing:e})=>e?qd:"none"} 1.2s ease-in-out infinite;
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
`,Zi=_.div`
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
`,ea=_.div`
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
`,ta=_.div`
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
`,na=_.div`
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
`,ra=_.div`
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
`,Qu=_.li`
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
    animation: ${({$state:e})=>e==="active"?qd:"none"} 1.25s ease-in-out infinite;
  }

  .st-lbl {
    font-size: 0.72rem;
    font-weight: ${({$state:e})=>e==="pending"?500:600};
    color: ${({$state:e,theme:o})=>e==="error"?o.colors.status.CRITICAL:e==="pending"?o.colors.textMuted:o.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,Xu=_.div`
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
`,tm=_.div`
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
`,Ho=_.div`
  padding: 10px 12px;
  border-radius: 0 8px 8px 0;
  border-left: 3px solid
    ${({$tone:e,theme:o})=>e==="danger"?o.colors.status.CRITICAL:e==="ok"||e==="brand"?o.colors.brandPrimary:o.colors.status.WARNING};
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
`,Sn=_.button`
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
`;function oa(e,o=!0){const i=Math.max(0,Math.floor(Number(e||0)));if(i<60)return`${i}s`;const l=Math.floor(i/60),d=i%60;if(l<60)return o&&d>0?`${l}m ${d}s`:`${l} min`;const p=Math.floor(l/60),m=l%60;if(p<24)return m>0?`${p}h ${m}m`:`${p}h`;const g=Math.floor(p/24),x=p%24;return x>0?`${g}d ${x}h`:`${g} dia(s)`}function wb(e){const o=pe(e||"").trim();if(!o)return{structured:!1,items:[],message:""};const i=o.split("|").map(p=>p.trim()).filter(Boolean),l=[];let d=i.length>=2;for(const p of i){const m=p.indexOf(":");m>0&&m<36&&m<p.length-1?l.push({label:p.slice(0,m).trim(),value:p.slice(m+1).trim()}):d=!1}return d&&l.length>=2?{structured:!0,items:l,message:o}:{structured:!1,items:[],message:o}}function nm(e){return e==="FAILED"?{label:"Falha",tone:"danger",color:ue.colors.status.CRITICAL,bg:ue.colors.statusBg.CRITICAL,lead:"A tarefa retornou erro durante a execução"}:e==="EXPIRED"?{label:"Expirado",tone:"danger",color:ue.colors.status.CRITICAL,bg:ue.colors.statusBg.CRITICAL,lead:"Tempo limite atingido sem resposta do agente"}:e==="RUNNING"?{label:"Executando",tone:"brand",color:ue.colors.brandPrimary,bg:"rgba(45, 106, 79, 0.1)",lead:"Enviando ordem assinada ao agente Windows"}:e==="DISPATCHED"||e==="PENDING"?{label:"Na fila do agente",tone:"warning",color:ue.colors.status.WARNING,bg:ue.colors.statusBg.WARNING,lead:"Aguardando retorno real do equipamento"}:{label:"Concluído",tone:"ok",color:ue.colors.status.NORMAL,bg:ue.colors.statusBg.NORMAL,lead:"Execução concluída com sucesso"}}function Sb({telemetryHistory:e=[]}){const o=Array.isArray(e)&&e.length>=2,{cpuPath:i,cpuAreaPath:l,ramPath:d,lastCpuPt:p}=w.useMemo(()=>{if(!o)return{cpuPath:"",cpuAreaPath:"",ramPath:"",lastCpuPt:null};const m=e.slice(0,14).reverse(),g=400,x=36,H=(g-6)/Math.max(1,m.length-1),C=U=>m.map((V,E)=>{const R=Math.min(100,Math.max(0,Number(V[U]||0)));return{x:Number((E*H+2).toFixed(1)),y:Number((x-R/100*(x-8)-4).toFixed(1))}}),I=C("cpu_usage_pct"),L=C("ram_usage_pct"),J=U=>U.map((V,E)=>`${E===0?"M":"L"}${V.x},${V.y}`).join(" "),re=J(I),se=`${re} L${I[I.length-1].x},${x} L${I[0].x},${x} Z`;return{cpuPath:re,cpuAreaPath:se,ramPath:J(L),lastCpuPt:I[I.length-1]}},[o,e]);return r.jsxs(J1,{children:[r.jsxs("div",{className:"spark-head",children:[r.jsxs("span",{children:["Histórico de uso (",e.length,")"]}),r.jsxs("div",{className:"spark-legend",children:[r.jsxs("span",{children:[r.jsx("i",{style:{background:ue.colors.brandPrimary}})," CPU"]}),r.jsxs("span",{children:[r.jsx("i",{style:{background:ue.colors.status.OFFLINE}})," RAM"]})]})]}),o?r.jsxs("svg",{width:"100%",height:"36",viewBox:"0 0 400 36",preserveAspectRatio:"xMidYMid meet",children:[r.jsx("defs",{children:r.jsxs("linearGradient",{id:"pulsoCpuGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[r.jsx("stop",{offset:"0%",stopColor:"#2D6A4F",stopOpacity:"0.2"}),r.jsx("stop",{offset:"100%",stopColor:"#2D6A4F",stopOpacity:"0.01"})]})}),r.jsx("line",{x1:"0",y1:"12",x2:"400",y2:"12",stroke:"rgba(30,36,32,0.06)"}),r.jsx("line",{x1:"0",y1:"24",x2:"400",y2:"24",stroke:"rgba(30,36,32,0.06)"}),r.jsx("path",{d:l,fill:"url(#pulsoCpuGrad)"}),r.jsx("path",{d,fill:"none",stroke:"#64748B",strokeWidth:"1.4",strokeDasharray:"3 2"}),r.jsx("path",{d:i,fill:"none",stroke:"#2D6A4F",strokeWidth:"1.9"}),p&&r.jsx("circle",{cx:p.x,cy:p.y,r:"3",fill:"#2D6A4F"})]}):r.jsx("span",{className:"spark-empty",children:"Aguardando ao menos 2 leituras reais para traçar a série temporal."})]})}const jb=["Suporte ao usuário","Configuração de impressora","Verificação de rede / internet","Manutenção preventiva"];function rm(e){if(!e||e.require_session_reason===void 0||e.require_session_reason===null)return!0;const o=e.require_session_reason;if(typeof o=="boolean")return o;if(typeof o=="string"){const i=o.trim().toLowerCase();return i==="true"||Number(i)===1}return!!Number(o)}function El(e){const o=String(e||"").replace(/\s+/g,"");return o?/^\d{9}$/.test(o)?`${o.slice(0,3)} ${o.slice(3,6)} ${o.slice(6)}`:o:"—"}function kb({token:e=null,diagnostics:o,units:i=[],chatMessages:l=[],taskCatalog:d=[],currentUser:p,requestedTab:m=null,policySyncNonce:g=0,remoteSyncNonce:x=0,energySyncNonce:H=0,softwareSyncNonce:C=0,healthThresholds:I=null,onManageMachinePolicies:L=null,onOpenRemoteSettings:J=null,onOpenMachineAudit:re=null,onDispatchTask:se,onLoadPrinters:U,onRefreshTelemetryNow:V,onUpdateMachineAgent:E,onSendMessage:R,onAckMessages:de=null,onUpdateLocation:Q,onDeleteMachine:he,onFocusCamera:ie,onClose:je=null}){var En,Zn,Zr,Ke,wo,eo,er,So,pn,Jo,tn,Un,Ye;const[y,Be]=w.useState(null),[ge,be]=w.useState(null),[F,ae]=w.useState(null),[ze,Re]=w.useState(""),[Se,A]=w.useState(null),[W,X]=w.useState(!1),[S,B]=w.useState({idle:"",active:""}),[ke,me]=w.useState(!1),[Me,xe]=w.useState(!1),[G,ce]=w.useState({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),[Te,O]=w.useState(!1),[Qe,nt]=w.useState(""),[St,Pt]=w.useState(!1),[Qt,lt]=w.useState(null),[Xe,Et]=w.useState(null),[Ht,Xt]=w.useState(null),[Ut,xn]=w.useState("ALL"),[at,Nn]=w.useState(!1),[Je,Wt]=w.useState("DIAG"),[Mt,cn]=w.useState({loading:!1,items:[],updatedAt:null,loadedMachineId:null,error:""}),[Jt,Rt]=w.useState(""),[jt,qn]=w.useState("ALL"),[dr,Rr]=w.useState(!1),[zt,pr]=w.useState(null),[Ir,Ar]=w.useState(Date.now()),[Ze,q]=w.useState(null),[Ue,pt]=w.useState({open:!1,task:null,reason:"",delaySeconds:60,hostVerify:"",error:""}),[Ko,Kr]=w.useState({busy:!1,okText:"",errText:""}),[Yr,Mn]=w.useState(!1),zn=w.useRef(null),Tr=w.useRef(null),Ln=w.useRef(null),Pr=w.useRef(0),Qr=w.useRef(0);function Kn(){Qr.current=Pr.current,Et(null)}w.useEffect(()=>{const j=setInterval(()=>Ar(Date.now()),1e3);return()=>clearInterval(j)},[]);const yt=((En=o==null?void 0:o.machine)==null?void 0:En.id)||null;w.useEffect(()=>{Kr({busy:!1,okText:"",errText:""})},[yt]),w.useEffect(()=>{if(!e||!yt){be(null);return}let j=!1;return Ie.getMachineEffectivePolicy(e,yt).then(D=>{j||be(D||null)}).catch(()=>{j||be(null)}),()=>{j=!0}},[e,yt,g]),w.useEffect(()=>{if(!e||!yt){A(null),X(!1);return}let j=!1;return Ie.getMachineEnergyDetail(e,yt,30).then(D=>{var oe,Ee;j||(A(D||null),B({idle:((oe=D==null?void 0:D.calibration)==null?void 0:oe.custom_idle_watts)!=null?String(D.calibration.custom_idle_watts):"",active:((Ee=D==null?void 0:D.calibration)==null?void 0:Ee.custom_active_watts)!=null?String(D.calibration.custom_active_watts):""}))}).catch(()=>{j||A(null)}),()=>{j=!0}},[e,yt,H]),w.useEffect(()=>{if(!e||!yt){ae(null),Re("");return}let j=!1;return Re(""),Ie.getMachineRemoteStatus(e,yt).then(D=>{j||(ae(D||null),Re(""),D&&!D.active_session&&ce(oe=>oe.open&&oe.step==="ACTIVE"&&!oe.busy?(lt({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),{open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}):oe))}).catch(D=>{j||(ae(null),Re((D==null?void 0:D.message)||"Não foi possível consultar o status do acesso remoto."))}),()=>{j=!0}},[e,yt,x]),w.useEffect(()=>{ce({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1})},[yt]),w.useEffect(()=>{if(G.open&&G.step==="CONFIRM"){const j=setTimeout(()=>{var D;try{(D=Tr.current)==null||D.focus()}catch{}},40);return()=>clearTimeout(j)}},[G.open,G.step]);async function yn(){if(!(!e||!yt))try{const j=await Ie.getMachineRemoteStatus(e,yt);ae(j||null),Re("")}catch(j){Re((j==null?void 0:j.message)||"Não foi possível consultar o status do acesso remoto.")}}async function dt(j){var Ee,Fe,De;if(j&&j.preventDefault&&j.preventDefault(),!e||!yt)return;const D=rm(F),oe=G.reason.trim();if(D&&oe.length<5){ce(fe=>({...fe,error:"Informe o motivo ou número do chamado (mínimo 5 caracteres) para iniciar o acesso remoto — ou selecione um atalho rápido abaixo."}));try{(Ee=Tr.current)==null||Ee.focus()}catch{}return}ce(fe=>({...fe,busy:!0,error:""}));try{const fe=await Ie.startRemoteSession(e,yt,{reason:oe});if(ce(Ve=>({...Ve,open:!0,step:"ACTIVE",busy:!1,error:"",session:fe.session||null,connection:fe.connection||null,showPassword:!1,copiedPass:!1})),yn(),(Fe=fe==null?void 0:fe.connection)!=null&&Fe.launch_uri&&typeof window<"u"&&!((De=window.navigator)!=null&&De.webdriver))try{const Ve=document.createElement("iframe");Ve.style.display="none",Ve.src=fe.connection.launch_uri,document.body.appendChild(Ve),setTimeout(()=>{try{Ve.remove()}catch{}},2500)}catch{}}catch(fe){ce(Ve=>({...Ve,busy:!1,error:fe.message}))}}async function fr(j){if(!(!e||!j)){ce(D=>({...D,ending:!0,error:""}));try{await Ie.endRemoteSession(e,j),ae(D=>D&&{...D,active_session:null}),ce({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),lt({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),yn()}catch(D){ce(oe=>({...oe,ending:!1,error:D.message}))}}}w.useEffect(()=>()=>{Ln.current&&clearTimeout(Ln.current)},[]);const Yn=!!(Xe||Ze!=null&&Ze.open||Ue.open||Yr||G.open);w.useEffect(()=>{if(!Yn)return;function j(D){D.key==="Escape"&&(Xe?Kn():G.open?ce(oe=>({...oe,open:!1})):Ze!=null&&Ze.open?q(null):Ue.open?pt({open:!1,task:null}):Yr&&Mn(!1))}return window.addEventListener("keydown",j),()=>window.removeEventListener("keydown",j)},[Yn,Xe,Ze==null?void 0:Ze.open,Ue.open,Yr]),w.useEffect(()=>{Je==="CHAT"&&zn.current&&(zn.current.scrollTop=zn.current.scrollHeight)},[l.length,Je]);const Zt=((Zn=o==null?void 0:o.machine)==null?void 0:Zn.id)||null,hr=Math.max(0,Number(((Zr=o==null?void 0:o.machine)==null?void 0:Zr.pending_messages_count)||0)),Mr=w.useRef("");w.useEffect(()=>{Rr(!1),Xt(null),Rt(""),qn("ALL"),Mr.current=""},[Zt]),w.useEffect(()=>{if(!e||!Zt||at||Je!=="SOFTWARE")return;let j=!1;return cn(D=>({...D,loading:D.loadedMachineId!==Zt||D.items.length===0,error:""})),Ie.getMachineSoftware(e,Zt).then(D=>{j||cn({loading:!1,items:Array.isArray(D==null?void 0:D.items)?D.items:[],updatedAt:(D==null?void 0:D.software_updated_at)||null,loadedMachineId:Zt,error:""})}).catch(D=>{j||cn(oe=>({...oe,loading:!1,loadedMachineId:Zt,error:(D==null?void 0:D.message)||"Não foi possível carregar os programas instalados."}))}),()=>{j=!0}},[e,Zt,Je,at,C,(Ke=o==null?void 0:o.machine)==null?void 0:Ke.software_count,(wo=o==null?void 0:o.machine)==null?void 0:wo.software_updated_at]),w.useEffect(()=>{if(Je!=="CHAT"||at||!Zt||hr<=0||!de||(p==null?void 0:p.role)==="VIEWER")return;const j=`${Zt}:${hr}:${l.length}`;Mr.current!==j&&(Mr.current=j,de(Zt))},[Je,at,Zt,hr,l.length,de,p==null?void 0:p.role]),w.useEffect(()=>{m!=null&&m.tab&&["DIAG","SOFTWARE","ACTIONS","CHAT"].includes(m.tab)&&(Wt(m.tab),Nn(!1))},[m==null?void 0:m.nonce,m==null?void 0:m.tab]);const ct=((eo=o==null?void 0:o.tasks)==null?void 0:eo[0])||null;w.useEffect(()=>{if(!(!ct||!Xe)&&(Xe.taskId===ct.task_id||Xe.taskCode===ct.task_code&&Xe.status==="RUNNING")&&ct.output_summary){const j={...Xe,taskId:ct.task_id,status:ct.status||"COMPLETED",summary:pe(ct.output_summary),timestamp:new Date(ct.completed_at||ct.issued_at||Date.now()).toLocaleTimeString("pt-BR")};Et(j),Xt(j),lt({type:"ok",text:`${Xe.title}: ${pe(ct.output_summary)}`})}},[ct==null?void 0:ct.task_id,ct==null?void 0:ct.status,ct==null?void 0:ct.output_summary]);function un(j,D){var Ee;const oe=String(D||"").trim();oe&&((Ee=navigator==null?void 0:navigator.clipboard)!=null&&Ee.writeText&&navigator.clipboard.writeText(oe).catch(()=>{}),pr(j),Ln.current&&clearTimeout(Ln.current),Ln.current=setTimeout(()=>pr(null),1800))}const K=(o==null?void 0:o.machine)||null;if(!K)return r.jsx(Vh,{$collapsed:at,"aria-label":"Painel de diagnóstico da estação",children:r.jsxs(Gh,{style:{borderBottom:"none"},children:[r.jsx(qh,{children:"Aguardando agentes"}),r.jsx(Yh,{children:"Nenhuma estação selecionada"}),r.jsx(Qh,{children:r.jsx("span",{className:"loc-text",style:{whiteSpace:"normal"},children:"Clique em um equipamento na maquete ou instale o Agente Windows para iniciar o monitoramento."})})]})});const{tasks:bo=[],telemetry:zr=[],telemetryHistory:Yo=[]}=o,On=zr.length>0?zr:Yo,en=On[0]||null,Fn=Number(K.cpu_usage_pct)>0?Number(K.cpu_usage_pct):Number((en==null?void 0:en.cpu_usage_pct)||0),Qn=Number(K.ram_usage_pct)>0?Number(K.ram_usage_pct):Number((en==null?void 0:en.ram_usage_pct)||0),et=Number(K.disk_usage_pct)>0?Number(K.disk_usage_pct):Number((en==null?void 0:en.disk_usage_pct)||0),Dn=Number(K.temperature_c)>0?Number(K.temperature_c):Number((en==null?void 0:en.temperature_c)||0),Qo=ue.colors.status[K.health_status]||ue.colors.status.NORMAL,ks=ue.colors.statusBg[K.health_status]||"rgba(30, 36, 32, 0.06)",Xn=Math.max(0,Number(K.idle_seconds||0)),Xo=K.health_status==="OFFLINE",Jn=K.last_seen_at?Math.max(0,Math.floor((Ir-new Date(K.last_seen_at).getTime())/1e3)):0,Xr=K.last_seen_at?Math.max(0,Math.floor((Ir-new Date(K.last_seen_at).getTime())/1e3)):0,Ct=!Xo&&Xn>0?Xn+Math.min(Xr,3):Xn,vo=Ld(K.agent_version,"2.3.0"),dn=oa(K.uptime_seconds||0,!1),Bn=Xo?Jn>=86400?{badge:"Inativo >24h",alertIcon:!0,color:ue.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Desligado há ${oa(Jn)}`}:{badge:"Offline",alertIcon:!1,color:ue.colors.status.OFFLINE,bg:ue.colors.bgSurfaceSubtle,headline:`Desligado há ${oa(Jn)}`}:Ct>=86400?{badge:"Inativo >24h",alertIcon:!0,color:ue.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Sem interação há ${oa(Ct)}`}:vo?{badge:Wh(K.agent_version||"2.2.0"),alertIcon:!1,color:ue.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.07)",headline:"Agente desatualizado · atualização recomendada"}:Ct<180?{badge:`Ligado ${dn}`,alertIcon:!1,color:ue.colors.status.NORMAL,bg:ue.colors.bgSurfaceSubtle,headline:"Em uso ativo agora"}:{badge:`Ligado ${dn}`,alertIcon:!1,color:ue.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.06)",headline:`Ocioso há ${oa(Ct)}`};async function mr(){O(!0),lt(null);try{const j=await V(K.id);lt({type:"ok",text:j.message||"Telemetria atualizada em tempo real."})}catch(j){lt({type:"err",text:`Falha na coleta: ${j.message}`})}finally{O(!1)}}async function yi(j){if(j.preventDefault(),!(!Qe.trim()||!R)){Pt(!0);try{await R(K.id,Qe.trim()),lt({type:"ok",text:`Mensagem enviada para ${K.hostname}.`}),nt("")}catch(D){lt({type:"err",text:`Falha ao enviar mensagem: ${D.message}`})}finally{Pt(!1)}}}async function Jr(j){const D=j.target.value;if(!D||!Q)return;const[oe,Ee]=D.split(":").map(Number);if(!(!oe||!Ee))try{await Q(K.id,{unitId:oe,sectorId:Ee}),Rr(!1),lt({type:"ok",text:"Localização da estação atualizada."})}catch(Fe){lt({type:"err",text:`Erro ao mover estação: ${Fe.message}`})}}async function ot(j){if(j.code==="INSTALL_APPROVED_PRINTER"){Lt(j);return}if(j.code==="WAKE_ON_LAN"){await Hn();return}if(j.code==="REBOOT_WORKSTATION"||j.code==="SHUTDOWN_WORKSTATION"){pt({open:!0,task:j,reason:"",delaySeconds:j.code==="SHUTDOWN_WORKSTATION"?60:30,hostVerify:"",error:""});return}await _n(j)}async function _n(j,D={}){var Ve,Vt;const Ee=Ji(j).label||pe(j.title),Fe=++Pr.current,De=We=>{Xt(We),Qr.current!==Fe&&Et(We)};Be(j.code),lt({type:"busy",text:`Executando "${Ee}" em ${K.hostname}...`});const fe={taskId:null,taskCode:j.code,title:Ee,status:"RUNNING",summary:`Enviando "${Ee}" para o Agente Windows (${K.ip_address})...`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:j,paramsRef:D};Et(fe),Xt(fe);try{if(j.code==="SYNC_TELEMETRY_NOW"&&V){const vt=await V(K.id),sn=`Estação: ${K.hostname} | IPv4: ${K.ip_address} | CPU: ${Fn.toFixed(1)}% | RAM: ${Qn.toFixed(1)}% | Disco: ${et.toFixed(1)}% | Temperatura: ${Dn>0?`${Dn.toFixed(1)}°C`:"N/D"}`;lt({type:"ok",text:vt.message||sn}),De({taskId:`sync_${Date.now().toString().slice(-5)}`,taskCode:j.code,title:Ee,status:"COMPLETED",summary:sn,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:j,paramsRef:D});return}if(j.code==="UPDATE_AGENT"&&E){const sn=(await E(K.id)).message||"Atualização OTA silenciosa despachada para o computador.";lt({type:"ok",text:`${Ee}: ${sn}`}),De({taskId:`ota_${Date.now().toString().slice(-5)}`,taskCode:j.code,title:Ee,status:"COMPLETED",summary:sn,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:j,paramsRef:D});return}const We=await se({machineId:K.id,taskCode:j.code,parameters:D}),bt=((Ve=We==null?void 0:We.task)==null?void 0:Ve.status)||"DISPATCHED",ht=bt==="DISPATCHED"||bt==="PENDING";lt({type:ht?"busy":bt==="FAILED"?"err":"ok",text:ht?`Ordem enfileirada para ${K.hostname} (aguardando execução real do agente).`:`Retorno de ${K.hostname}: ${pe(((Vt=We==null?void 0:We.task)==null?void 0:Vt.output_summary)||bt)}`}),We!=null&&We.task&&De({taskId:We.task.task_id,taskCode:We.task.task_code,title:Ee,status:bt,summary:pe(We.task.output_summary)||"Ordem autenticada na fila do Agente Windows. O retorno real aparecerá automaticamente assim que a estação concluir a tarefa (TTL 120s).",timestamp:new Date(We.task.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:j,paramsRef:D})}catch(We){lt({type:"err",text:`Falha: ${We.message}`}),De({taskId:null,taskCode:j.code,title:Ee,status:"FAILED",summary:`Erro ao despachar comando: ${We.message}`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:j,paramsRef:D})}finally{Be(null)}}async function Lt(j){q({open:!0,task:j,loading:!0,printers:[],selectedId:null,error:null});try{const D=U?await U(K.unit_id,K.id):[];q(oe=>{var Ee;return oe&&{...oe,loading:!1,printers:D,selectedId:((Ee=D[0])==null?void 0:Ee.id)??null,error:D.length?null:"Nenhuma impressora encontrada na rede desta estação. Verifique se o agente já enviou um heartbeat com a descoberta."}})}catch(D){const oe=String((D==null?void 0:D.message)||""),Ee=/Rota n[ãa]o encontrada|404/i.test(oe);q(Fe=>Fe&&{...Fe,loading:!1,error:Ee?"Servidor desatualizado: a rota /api/printers não existe no backend em execução.":`Falha ao carregar impressoras: ${oe}`})}}async function bi(){if(!Ze)return;const j=Ze.printers.find(oe=>oe.id===Ze.selectedId);if(!j)return;const D=Ze.task;q(null),await _n(D,{printer_ip:j.ip_address,printer_name:j.name})}async function Pe(){const j=Ue.task;if(!j)return;const D=j.code==="SHUTDOWN_WORKSTATION",oe=String(Ue.reason||"").trim(),Ee=Gl(K)==="SERVER";if(D&&oe.length<3){pt(De=>({...De,error:"Informe o motivo do desligamento (mínimo 3 caracteres) para auditoria."}));return}if(D&&Ee&&String(Ue.hostVerify||"").trim().toUpperCase()!==String(K.hostname||"").trim().toUpperCase()){pt(De=>({...De,error:`Esta estação é um Servidor. Digite "${K.hostname}" para confirmar.`}));return}const Fe=D?{delay_seconds:Number(Ue.delaySeconds||60),reason:oe}:{};pt({open:!1,task:null,reason:"",delaySeconds:60,hostVerify:"",error:""}),await _n(j,Fe)}async function Hn(){if(!(!e||!(K!=null&&K.id)||Ko.busy)){Kr({busy:!0,okText:"",errText:""});try{const j=await Ie.wakeMachine(e,K.id);Kr({busy:!1,okText:`Magic Packet enviado via ${j.probe_hostname} para ${j.target_mac}.`,errText:""}),lt({type:"ok",text:`Sinal Wake-on-LAN enviado por ${j.probe_hostname} para ${K.hostname} (${j.target_mac}).`})}catch(j){Kr({busy:!1,okText:"",errText:j.message||"Falha ao enviar sinal Wake-on-LAN."})}}}const Lr=i.length>0&&!!Q&&(p==null?void 0:p.role)!=="VIEWER",gr=!!re&&(p==null?void 0:p.role)==="ADMIN_N2";return r.jsxs(r.Fragment,{children:[r.jsxs(Vh,{$collapsed:at,"aria-label":"Painel inspetor do computador",children:[r.jsxs(Gh,{children:[r.jsxs(B1,{children:[r.jsxs(H1,{children:[r.jsxs(qh,{children:["#",K.id," · ",Wh(K.agent_version)]}),r.jsxs(Kh,{$color:Qo,$bgColor:ks,children:[r.jsx("span",{className:"dot"}),D1[K.health_status]||K.health_status]})]}),r.jsxs(U1,{children:[r.jsx(fo,{type:"button",onClick:ie,title:"Focar câmera nesta estação","aria-label":"Focar câmera nesta estação",children:r.jsx(Jy,{size:15})}),r.jsx(fo,{type:"button","data-desktop-only-tool":"true",onClick:()=>Nn(j=>!j),title:at?"Expandir painel":"Recolher painel","aria-label":at?"Expandir painel":"Recolher painel",children:at?r.jsx(Wd,{size:15}):r.jsx(Sd,{size:15})}),he&&(p==null?void 0:p.role)!=="VIEWER"&&r.jsx(fo,{type:"button",$danger:!0,onClick:()=>Mn(!0),title:"Remover equipamento do painel","aria-label":"Remover equipamento do painel",children:r.jsx(Xl,{size:15})}),je&&r.jsx(fo,{type:"button","data-drawer-close":"true",onClick:je,title:"Fechar painel inspetor","aria-label":"Fechar painel inspetor",children:r.jsx(Vr,{size:16})})]})]}),r.jsxs("div",{children:[r.jsx(Yh,{children:pe(K.hostname)}),r.jsxs(Qh,{children:[r.jsxs("span",{className:"loc-text",title:`${pe(K.unit_name)} · ${pe(K.sector_name)}`,children:[pe(K.unit_name)," · ",pe(K.sector_name)]}),!at&&(Lr||gr)&&r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5,flexShrink:0},children:[Lr&&r.jsxs(Xh,{type:"button",$open:dr,onClick:()=>Rr(j=>!j),"aria-expanded":dr,title:"Mover estação para outra unidade ou setor",children:[r.jsx(ec,{size:11}),r.jsx("span",{children:dr?"Fechar":"Mover"})]}),gr&&r.jsxs(Xh,{type:"button","data-drawer-open-audit":"true",onClick:()=>re(K),title:"Abrir trilha de auditoria filtrada nesta estação",children:[r.jsx(Zl,{size:11}),r.jsx("span",{children:"Auditoria"})]})]})]})]}),dr&&Lr&&!at&&r.jsx(W1,{"aria-label":"Selecionar nova unidade e setor da estação",value:`${K.unit_id}:${K.sector_id}`,onChange:Jr,children:i.map(j=>(j.sectors||[]).map(D=>r.jsxs("option",{value:`${j.id}:${D.id}`,children:[pe(j.name)," — ",pe(D.name)]},`${j.id}:${D.id}`)))}),r.jsxs(V1,{$bg:Bn.bg,$color:Bn.color,children:[r.jsxs("span",{className:"act-left",children:[r.jsx("span",{className:"act-dot"}),r.jsx("span",{className:"act-headline",children:Bn.headline})]}),r.jsxs("span",{className:"act-right",children:[Bn.alertIcon&&r.jsx(ws,{size:12}),r.jsx("span",{children:Bn.badge})]})]})]}),!at&&r.jsxs(G1,{role:"tablist","aria-label":"Abas do inspetor de estação",children:[r.jsx(Nl,{type:"button",role:"tab","aria-selected":Je==="DIAG",$active:Je==="DIAG",onClick:()=>Wt("DIAG"),children:r.jsx("span",{children:"Visão geral"})}),r.jsxs(Nl,{type:"button",role:"tab","data-drawer-software-tab":"true","aria-selected":Je==="SOFTWARE",$active:Je==="SOFTWARE",onClick:()=>Wt("SOFTWARE"),children:[r.jsx("span",{children:"Programas"}),(()=>{const j=Mt.loadedMachineId===K.id?Mt.items.length:Number(K.software_count||0);return j>0?r.jsx("span",{className:"tab-count","data-drawer-software-badge":"true",children:j}):null})()]}),r.jsxs(Nl,{type:"button",role:"tab","aria-selected":Je==="ACTIONS",$active:Je==="ACTIONS",onClick:()=>Wt("ACTIONS"),children:[r.jsx("span",{children:"Ações"}),r.jsx("span",{className:"tab-count",children:d.length})]}),R&&r.jsxs(Nl,{type:"button",role:"tab","aria-selected":Je==="CHAT",$active:Je==="CHAT",$highlight:hr>0,"data-drawer-chat-tab":"true",onClick:()=>Wt("CHAT"),children:[r.jsx("span",{children:"Chat"}),hr>0&&r.jsx("span",{className:"tab-count","data-drawer-chat-badge":"true",children:hr})]})]}),r.jsxs(Q1,{ref:Je==="CHAT"?zn:null,children:[(at||Je==="DIAG")&&r.jsxs(r.Fragment,{children:[r.jsx(X1,{children:(()=>{const j=(I==null?void 0:I.cpu_warning_pct)??80,D=(I==null?void 0:I.cpu_critical_pct)??95,oe=(I==null?void 0:I.ram_warning_pct)??85,Ee=(I==null?void 0:I.ram_critical_pct)??95,Fe=(I==null?void 0:I.disk_warning_pct)??85,De=(I==null?void 0:I.disk_critical_pct)??95,fe=(I==null?void 0:I.temp_warning_c)??75,Ve=(I==null?void 0:I.temp_critical_c)??85;return r.jsxs(r.Fragment,{children:[r.jsxs(_l,{$tone:jl(Fn,j,D),children:[r.jsx("span",{className:"m-lbl",children:"CPU"}),r.jsxs("span",{className:"m-val",children:[Fn.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,Fn)}%`,background:kl(Fn,j,D)}})})]}),r.jsxs(_l,{$tone:jl(Qn,oe,Ee),children:[r.jsx("span",{className:"m-lbl",children:"RAM"}),r.jsxs("span",{className:"m-val",children:[Qn.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,Qn)}%`,background:kl(Qn,oe,Ee,ue.colors.brandPrimaryLight)}})})]}),r.jsxs(_l,{$tone:jl(et,Fe,De),children:[r.jsx("span",{className:"m-lbl",children:"Disco"}),r.jsxs("span",{className:"m-val",children:[et.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,et)}%`,background:kl(et,Fe,De,ue.colors.status.OFFLINE)}})})]}),r.jsxs(_l,{$tone:Dn>0?jl(Dn,fe,Ve):ue.colors.textMuted,children:[r.jsx("span",{className:"m-lbl",children:"Temp."}),r.jsx("span",{className:"m-val",children:Dn>0?`${Dn.toFixed(0)}°C`:"N/D"}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Dn>0?Math.min(100,Dn/95*100):0}%`,background:kl(Dn,fe,Ve,ue.colors.brandPrimaryLight)}})})]})]})})()}),Xo&&r.jsxs(eb,{children:[r.jsx("strong",{children:"Equipamento desconectado."})," Último contato em"," ",K.last_seen_at?new Date(K.last_seen_at).toLocaleString("pt-BR"):"horário anterior","."]}),!at&&r.jsxs(r.Fragment,{children:[r.jsx(Sb,{telemetryHistory:On}),r.jsxs(Z1,{children:[r.jsxs(Wr,{children:[r.jsx("dt",{children:"Endereço IP"}),r.jsx("dd",{className:"mono",children:r.jsxs(Yu,{type:"button",$copied:zt==="ip",onClick:()=>un("ip",K.ip_address),title:"Copiar endereço IPv4",children:[r.jsx("span",{children:K.ip_address||"0.0.0.0"}),r.jsx("span",{className:"copy-ico",children:zt==="ip"?r.jsx(lr,{size:13}):r.jsx(ai,{size:12})})]})})]}),r.jsxs(Wr,{children:[r.jsx("dt",{children:"Endereço MAC"}),r.jsx("dd",{className:"mono",children:K.mac_address?r.jsxs(Yu,{type:"button",$copied:zt==="mac",onClick:()=>un("mac",K.mac_address),title:"Copiar endereço MAC",children:[r.jsx("span",{children:K.mac_address}),r.jsx("span",{className:"copy-ico",children:zt==="mac"?r.jsx(lr,{size:13}):r.jsx(ai,{size:12})})]}):r.jsx("span",{style:{color:ue.colors.textMuted},children:"Não informado"})})]}),r.jsxs(Wr,{children:[r.jsx("dt",{children:"Usuário logado"}),r.jsx("dd",{"data-drawer-logged-user":"true",children:K.health_status==="OFFLINE"?r.jsx("span",{style:{color:ue.colors.textMuted},children:"Offline"}):K.logged_user?r.jsxs("span",{children:[r.jsx("strong",{className:"mono",children:K.logged_user}),K.logged_user_display&&K.logged_user_display.toLowerCase()!==String(K.logged_user).toLowerCase()&&r.jsxs("span",{style:{color:ue.colors.textSecondary,fontWeight:400},children:[" ","· ",pe(K.logged_user_display)]})]}):r.jsx("span",{style:{color:ue.colors.textMuted},children:"Nenhum usuário ativo"})})]}),r.jsxs(Wr,{children:[r.jsx("dt",{children:"Spooler de impressão"}),r.jsxs("dd",{style:{color:K.spooler_running?ue.colors.status.NORMAL:ue.colors.status.CRITICAL},children:[r.jsx(Go,{size:13}),r.jsx("span",{children:K.spooler_running?"Ativo":"Parado"})]})]}),r.jsxs(Wr,{children:[r.jsx("dt",{children:"Equipamento"}),r.jsxs("dd",{children:[pe(K.manufacturer||"N/D")," ",pe(K.model||"")]})]}),r.jsxs(Wr,{children:[r.jsx("dt",{children:"Serial"}),r.jsx("dd",{className:"mono",children:K.serial_number?r.jsxs(Yu,{type:"button",$copied:zt==="serial",onClick:()=>un("serial",K.serial_number),title:`Copiar serial (confiança ${K.identity_confidence||"LOW"})`,children:[r.jsx("span",{children:K.serial_number}),r.jsx("span",{style:{color:ue.colors.textMuted,fontSize:"0.68rem"},children:K.identity_confidence||"LOW"}),r.jsx("span",{className:"copy-ico",children:zt==="serial"?r.jsx(lr,{size:13}):r.jsx(ai,{size:12})})]}):r.jsx("span",{style:{color:ue.colors.textMuted},children:"Não informado"})})]}),r.jsxs(Wr,{children:[r.jsx("dt",{children:"Tipo"}),r.jsx("dd",{children:(p==null?void 0:p.role)==="ADMIN_N2"?r.jsx("select",{"data-drawer-chassis-select":"true",disabled:Me,value:Gl(K),onChange:async j=>{const D=j.target.value;if(!(!e||!yt)){xe(!0);try{await Ie.updateMachineChassisType(e,yt,D),lt({type:"ok",text:`Tipo atualizado para ${Hh(D)} (mapa 3D e energia sincronizados).`})}catch(oe){lt({type:"err",text:oe.message})}finally{xe(!1)}}},style:{height:26,padding:"0 8px",borderRadius:5,border:`1px solid ${ue.colors.borderStrong}`,background:ue.colors.bgSurface,color:ue.colors.textPrimary,fontSize:"0.75rem",fontWeight:600,cursor:"pointer"},children:A1.map(j=>r.jsx("option",{value:j.value,children:j.label},j.value))}):r.jsx("span",{children:Hh(K)})})]}),r.jsxs(Wr,{children:[r.jsx("dt",{children:"Processador"}),r.jsx("dd",{children:pe(K.cpu_model||K.processor||"Não informado")})]}),r.jsxs(Wr,{children:[r.jsx("dt",{children:"Memória e disco"}),r.jsxs("dd",{className:"mono",children:[P1(K)||8," GB ·"," ",K.disk_total_gb||0," GB ",K.disk_type||"N/D"]})]}),r.jsxs(Wr,{children:[r.jsx("dt",{children:"Sistema"}),r.jsx("dd",{children:pe(K.os_version||"Windows")})]})]}),Se&&(()=>{var Ve,Vt,We,bt;const j=Se.live_estimate||{},D=Se.installed_projection||{},oe=Se.period_summary||{},Ee=Se.hardware_profile||{},Fe=(p==null?void 0:p.role)==="ADMIN_N2",De=Ee.power_plan==="HIGH_PERFORMANCE"?"Alto Desempenho":Ee.power_plan==="POWER_SAVER"?"Economia":Ee.power_plan==="BALANCED"?"Equilibrado":"Padrão";async function fe(ht=!1){if(!(!e||!yt)){me(!0);try{const vt=await Ie.updateMachineEnergyCalibration(e,yt,ht?{custom_idle_watts:null,custom_active_watts:null}:{custom_idle_watts:S.idle!==""?Number(S.idle):null,custom_active_watts:S.active!==""?Number(S.active):null});vt!=null&&vt.detail&&A(vt.detail),X(!1),lt({type:"ok",text:ht?"Calibração manual removida — cálculo automático por hardware restaurado.":"Potência (W) calibrada com sucesso para esta estação."})}catch(vt){lt({type:"err",text:vt.message})}finally{me(!1)}}}return r.jsxs(Jh,{"data-machine-energy-card":"true",style:{marginTop:10},children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[r.jsx(xo,{size:13}),r.jsx("span",{children:"Consumo de energia"})]}),r.jsx("span",{className:"ps-pill",style:{background:j.total_watts>0?"rgba(45,106,79,0.12)":"rgba(100,116,139,0.12)",color:j.total_watts>0?"#166534":"#475569",fontFamily:"monospace"},children:j.total_watts>0?`${Math.round(j.total_watts)} W agora`:"0 W (offline)"})]}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, minmax(0, 1fr))",gap:6},children:[r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Real (30d)"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem"},children:["R$ ",Number(oe.cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(oe.kwh||0).toFixed(2).replace(".",",")," kWh"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Projeção/mês"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:"#166534"},children:["R$ ",Number(D.cost_per_month_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:["R$ ",Number(D.cost_per_day_brl||0).toFixed(2).replace(".",","),"/dia"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Fora exped."}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:oe.after_hours_cost_brl>0?"#B45309":"#334155"},children:["R$ ",Number(oe.after_hours_cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(oe.after_hours_hours||0).toFixed(1).replace(".",","),"h"]})]})]}),r.jsxs("div",{className:"ps-counts",children:["CPU ",Math.round(((Ve=j.breakdown)==null?void 0:Ve.cpu_watts)||0),"W · Plataforma"," ",Math.round((((Vt=j.breakdown)==null?void 0:Vt.platform_watts)||0)+(((We=j.breakdown)==null?void 0:We.psu_loss_watts)||0)),"W · Monitor"," ",Math.round(((bt=j.breakdown)==null?void 0:bt.monitors_watts)||0),"W · Plano: ",r.jsx("strong",{children:De})]}),Array.isArray(j.warnings)&&j.warnings.length>0&&r.jsx("div",{className:"ps-event",children:j.warnings[0]}),W&&Fe?r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6,background:"#fff",padding:8,borderRadius:6,border:"1px solid rgba(30,36,32,0.1)"},children:[r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6},children:[r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Ocioso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 45",value:S.idle,onChange:ht=>B(vt=>({...vt,idle:ht.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]}),r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Em uso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 85",value:S.active,onChange:ht=>B(vt=>({...vt,active:ht.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]})]}),r.jsxs("div",{style:{display:"flex",gap:6,justifyContent:"flex-end"},children:[r.jsx("button",{type:"button",className:"ps-link",disabled:ke,onClick:()=>fe(!0),children:"Restaurar auto"}),r.jsx("button",{type:"button",className:"ps-link",disabled:ke,onClick:()=>X(!1),children:"Cancelar"}),r.jsx("button",{type:"button",className:"ps-link",disabled:ke,style:{background:"#2D6A4F",color:"#fff",borderColor:"#2D6A4F"},onClick:()=>fe(!1),children:ke?"Salvando...":"Salvar"})]})]}):r.jsxs("div",{className:"ps-foot",children:[r.jsxs("span",{children:[Se.city_name||"Ipojuca - PE"," · R$ ",Number(Se.effective_tariff_brl||1.125).toFixed(3).replace(".",","),"/kWh"]}),Fe&&r.jsx("button",{type:"button",className:"ps-link",onClick:()=>X(!0),children:"Calibrar (W)"})]})]})})()]})]}),!at&&Je==="ACTIONS"&&(()=>{var sn,Or,xr,to,Ns,jo;const j=d.filter(ut=>ut.code!=="WAKE_ON_LAN"),D=Uh.map(ut=>({...ut,items:j.filter(Ot=>Ji(Ot).group===ut.id)})).filter(ut=>ut.items.length>0&&(Ut==="ALL"||Ut===ut.id)),oe=((sn=ge==null?void 0:ge.sync)==null?void 0:sn.status)||"NONE",Ee=oe==="APPLIED"?{label:"Aplicado",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:oe==="PENDING"?{label:"Aguardando agente",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:oe==="ERROR"?{label:"Erro ao aplicar",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:{label:"Sem bloqueios",bg:"rgba(107,114,128,0.12)",color:"#4B5563"},Fe=((Or=ge==null?void 0:ge.blocked_domains)==null?void 0:Or.length)||0,De=((xr=ge==null?void 0:ge.blocked_apps)==null?void 0:xr.length)||0,fe=((to=ge==null?void 0:ge.allowed_domains)==null?void 0:to.length)||0,Ve=(p==null?void 0:p.role)==="ADMIN_N2"&&!!L,Vt=(p==null?void 0:p.role)==="ADMIN_N2"||(p==null?void 0:p.role)==="TECH_N1",We=(F==null?void 0:F.active_session)||null,bt=!!(F!=null&&F.can_connect),ht=!!(F!=null&&F.config_enabled),vt=We?{label:"Sessão ativa",bg:"rgba(37,99,235,0.12)",color:"#1D4ED8"}:ht?F!=null&&F.last_error?{label:"Atenção",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:bt?{label:"Pronto · 1 clique",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:{label:"Configurando",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:{label:"Desativado",bg:"rgba(107,114,128,0.12)",color:"#4B5563"};return r.jsxs(r.Fragment,{children:[!F&&ze&&r.jsxs(Zh,{$active:!1,"data-machine-remote-card":"error",children:[r.jsxs("div",{className:"ra-top",children:[r.jsxs("span",{className:"ra-title",children:[r.jsx(Xi,{size:13}),r.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),r.jsx("span",{className:"ra-pill",style:{background:"rgba(200,30,30,0.12)",color:"#B91C1C"},children:"Indisponível"})]}),r.jsx("div",{className:"ra-error",children:ze}),r.jsx("div",{className:"ra-actions",children:r.jsx("button",{type:"button",className:"ra-sec-btn",onClick:()=>yn(),children:"Tentar novamente"})})]}),F&&r.jsxs(Zh,{$active:!!We,"data-machine-remote-card":"true",children:[r.jsxs("div",{className:"ra-top",children:[r.jsxs("span",{className:"ra-title",children:[r.jsx(Xi,{size:13}),r.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),r.jsx("span",{className:"ra-pill","data-machine-remote-state":We?"ACTIVE":ht?bt?"READY":F.last_error?"ERROR":"PENDING":"DISABLED",style:{background:vt.bg,color:vt.color},children:vt.label})]}),r.jsx("div",{className:"ra-meta",children:bt?r.jsxs(r.Fragment,{children:[r.jsxs("span",{children:["ID:"," ",r.jsx("span",{className:"ra-id",children:El(F.rustdesk_id)}),F.rustdesk_version?` · v${F.rustdesk_version}`:""]}),r.jsx("span",{children:"Cofre AES-256-GCM"})]}):ht?r.jsx("span",{children:"Aguardando agente v2.9.0+ concluir provisionamento desassistido na estação."}):r.jsx("span",{children:"Servidor RustDesk Self-Hosted ainda não está ativado nas Configurações."})}),F.last_error&&r.jsx("div",{className:"ra-error",children:pe(F.last_error)}),We&&r.jsxs("div",{style:{fontSize:"0.7rem",color:"#1D4ED8",fontWeight:600},children:["Em suporte por"," ",r.jsx("strong",{children:pe(We.user_name||"TI")}),We.reason?` · ${pe(We.reason)}`:""]}),r.jsx("div",{className:"ra-actions",children:Vt?r.jsxs(r.Fragment,{children:[bt?r.jsxs("button",{type:"button",className:"ra-connect-btn","data-drawer-remote-connect":"true",onClick:()=>ce({open:!0,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),children:[r.jsx(Xi,{size:13}),r.jsx("span",{children:"Acesso Remoto"})]}):J&&r.jsx("button",{type:"button",className:"ps-link",style:{border:"1px solid rgba(30,36,32,0.14)",background:"#fff",color:ue.colors.brandPrimary,borderRadius:6,padding:"4px 9px",fontSize:"0.7rem",fontWeight:700,cursor:"pointer"},onClick:()=>J(),children:"Configurar Acesso Remoto"}),We&&r.jsxs("button",{type:"button",className:"ra-end-btn","data-drawer-remote-end":"true",disabled:G.ending,onClick:()=>fr(We.session_uuid),children:[r.jsx(xo,{size:12}),r.jsx("span",{children:G.ending?"Encerrando...":"Encerrar sessão"})]})]}):r.jsx("span",{style:{fontSize:"0.69rem",color:ue.colors.textMuted},children:"Somente Suporte N1 / Admin N2 pode iniciar sessões remotas."})})]}),ge&&r.jsxs(Jh,{"data-machine-policy-card":"true",children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[Fe+De>0?r.jsx(i1,{size:13}):r.jsx(Zl,{size:13}),r.jsx("span",{children:"Bloqueios nesta estação"})]}),r.jsx("span",{className:"ps-pill","data-machine-policy-sync":oe,style:{background:Ee.bg,color:Ee.color},children:Ee.label})]}),r.jsx("div",{className:"ps-counts",children:Fe+De>0?r.jsxs(r.Fragment,{children:[r.jsx("strong",{children:Fe})," ",Fe===1?"site bloqueado":"sites bloqueados"," ·"," ",r.jsx("strong",{children:De})," ",De===1?"programa bloqueado":"programas bloqueados",fe>0?` · ${fe} exceção(ões)`:""]}):"Nenhuma restrição ativa para esta estação."}),oe==="ERROR"&&((Ns=ge.sync)==null?void 0:Ns.last_error)&&r.jsx("div",{className:"ps-error",children:pe(ge.sync.last_error)}),((jo=ge.sync)==null?void 0:jo.last_blocked_event)&&r.jsxs("div",{className:"ps-event",children:["Último bloqueio: ",pe(ge.sync.last_blocked_event)]}),r.jsxs("div",{className:"ps-foot",children:[r.jsx("span",{children:(ge.matched_policies||[]).length>0?`Regras: ${ge.matched_policies.map(ut=>pe(ut.name)).slice(0,2).join(", ")}${ge.matched_policies.length>2?"…":""}`:"Herança: Global → Unidade → Setor → Estação"}),Ve&&r.jsx("button",{type:"button",className:"ps-link","data-drawer-manage-policies":"true",onClick:()=>L(K),children:"Gerenciar bloqueios"})]})]}),r.jsxs(sb,{children:[r.jsx("span",{children:"Catálogo homologado"}),r.jsx("span",{className:"lead-meta",children:"HMAC-SHA256"})]}),r.jsxs(ib,{role:"group","aria-label":"Filtrar ações por categoria",children:[r.jsxs(em,{type:"button",$active:Ut==="ALL",onClick:()=>xn("ALL"),children:["Todas (",j.length,")"]}),Uh.map(ut=>r.jsx(em,{type:"button",$active:Ut===ut.id,onClick:()=>xn(ut.id),children:ut.id==="SYSTEM"?"Sistema":ut.label},ut.id))]}),D.map(ut=>r.jsxs(ab,{children:[r.jsxs(lb,{children:[r.jsx("span",{children:ut.label}),r.jsx("span",{className:"grp-count",children:ut.items.length})]}),r.jsx(cb,{children:ut.items.map(Ot=>{const no=Ot.permittedForCurrentUser,Zo=y===Ot.code,Cn=Ji(Ot),ko=Cn.Icon,ro=Ot.riskLevel==="MEDIUM"||Ot.riskLevel==="HIGH";return r.jsxs(ub,{type:"button",$risk:Ot.riskLevel,disabled:!no||Zo,onClick:()=>ot(Ot),title:pe(Ot.description),children:[r.jsx("span",{className:"act-ico",children:r.jsx(ko,{size:15})}),r.jsxs("span",{className:"act-copy",children:[r.jsx("span",{className:"act-title",children:Cn.label}),r.jsx("span",{className:"act-sub",children:Cn.subtitle})]}),r.jsx("span",{className:"act-trail",children:no?Zo?r.jsxs("span",{className:"act-busy",children:[r.jsx("i",{}),"Enviando"]}):r.jsxs(r.Fragment,{children:[ro&&r.jsx("span",{className:"act-risk-pill",children:ny[Ot.riskLevel]||Ot.riskLevel}),r.jsx("span",{className:"act-chev",children:r.jsx(Sd,{size:14})})]}):r.jsx("span",{className:"act-locked",children:"Restrito"})})]},Ot.code)})})]},ut.id))]})})(),!at&&Je==="CHAT"&&R&&r.jsx(pb,{children:l.length===0?r.jsxs(Zi,{children:[r.jsx("strong",{children:"Nenhuma mensagem nesta estação"}),"Envie uma mensagem abaixo para abrir o chat diretamente na tela do usuário logado."]}):l.slice(-40).map(j=>{const D=j.direction==="SERVER_TO_CLIENT",oe=j.created_at?new Date(j.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"";return r.jsx(fb,{$fromTi:D,children:r.jsxs(hb,{$fromTi:D,children:[r.jsxs("div",{className:"cb-head",children:[r.jsx("span",{className:"cb-sender",children:pe(j.sender)}),oe&&r.jsx("span",{className:"cb-time",children:oe})]}),r.jsx("div",{children:pe(j.message)}),D&&r.jsx("div",{style:{marginTop:4,display:"inline-flex",alignItems:"center",gap:4,fontSize:"0.64rem",opacity:.82},children:Number(j.delivered_to_agent)?r.jsxs(r.Fragment,{children:[r.jsx(c1,{size:11}),r.jsx("span",{children:"Entregue no PC"})]}):r.jsxs(r.Fragment,{children:[r.jsx(qo,{size:10}),r.jsx("span",{children:"Na fila do agente"})]})})]})},j.id)})}),!at&&Je==="SOFTWARE"&&(()=>{const j=Mt.loadedMachineId===K.id?Mt.items:[],D=j.filter(fe=>fe.install_scope!=="USER").length,oe=j.filter(fe=>fe.install_scope==="USER").length,Ee=Jt.trim().toLowerCase(),Fe=j.filter(fe=>jt==="MACHINE"&&fe.install_scope==="USER"||jt==="USER"&&fe.install_scope!=="USER"?!1:Ee?`${fe.software_name||""} ${fe.publisher||""} ${fe.version||""}`.toLowerCase().includes(Ee):!0).slice().sort((fe,Ve)=>pe(fe.software_name||"").localeCompare(pe(Ve.software_name||""),"pt-BR",{numeric:!0,sensitivity:"base"})),De=(()=>{const fe=Mt.updatedAt||K.software_updated_at;if(!fe)return null;const Ve=new Date(fe);return Number.isNaN(Ve.getTime())?null:Ve.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})})();return r.jsxs("div",{"data-drawer-software-panel":"true",children:[r.jsxs(q1,{children:[r.jsxs("div",{className:"sw-search",children:[r.jsx(Vd,{size:13}),r.jsx("input",{type:"text","data-drawer-software-search":"true","aria-label":"Filtrar programas instalados na estação",placeholder:"Buscar programa, fabricante ou versão...",value:Jt,onChange:fe=>Rt(fe.target.value)}),Jt&&r.jsx("button",{type:"button",className:"sw-clear","aria-label":"Limpar busca de programas",onClick:()=>Rt(""),children:r.jsx(Vr,{size:12})})]}),r.jsxs("div",{className:"sw-chips-row",children:[r.jsxs("div",{className:"sw-chips",children:[r.jsxs(qu,{type:"button","data-software-scope":"ALL",$active:jt==="ALL",onClick:()=>qn("ALL"),children:["Todos (",j.length,")"]}),r.jsxs(qu,{type:"button","data-software-scope":"MACHINE",$active:jt==="MACHINE",onClick:()=>qn("MACHINE"),children:["Sistema (",D,")"]}),r.jsxs(qu,{type:"button","data-software-scope":"USER",$active:jt==="USER",onClick:()=>qn("USER"),children:["Usuário (",oe,")"]})]}),De&&r.jsx("span",{className:"sw-meta",children:De})]})]}),Mt.loading?r.jsx(Zi,{children:"Carregando lista de programas instalados..."}):Mt.error?r.jsx(Zi,{children:Mt.error}):j.length===0?r.jsx(Zi,{children:r.jsx("div",{children:"Esta estação ainda não enviou a lista de softwares instalados (ou está aguardando a atualização automática para o agente v2.15.0)."})}):Fe.length===0?r.jsx(Zi,{children:"Nenhum programa encontrado para o filtro informado."}):r.jsx(K1,{children:Fe.map((fe,Ve)=>{const Vt=Number(fe.size_kb)>0?`${(Number(fe.size_kb)/1024).toFixed(Number(fe.size_kb)>=10240?0:1)} MB`:null,We=fe.install_date&&/^\d{4}-\d{2}-\d{2}$/.test(fe.install_date)?`${fe.install_date.slice(8,10)}/${fe.install_date.slice(5,7)}/${fe.install_date.slice(0,4)}`:fe.install_date||null,bt=fe.install_scope==="USER";return r.jsxs(Y1,{"data-drawer-software-item":"true",children:[r.jsxs("div",{className:"sw-top",children:[r.jsx("span",{className:"sw-name",children:pe(fe.software_name)}),fe.version&&r.jsxs("span",{className:"sw-ver",title:`Versão ${fe.version}`,children:["v",pe(fe.version)]})]}),r.jsxs("div",{className:"sw-sub",children:[r.jsx("span",{className:"sw-pub",title:pe(fe.publisher||""),children:pe(fe.publisher||"Fabricante não informado")}),r.jsxs("span",{className:"sw-tags",children:[Vt&&r.jsx("span",{children:Vt}),We&&r.jsx("span",{children:We}),r.jsx("span",{className:`sw-scope-pill ${bt?"user":"machine"}`,children:bt?"Usuário":"Sistema"})]})]})]},fe.id||`${fe.software_name}-${fe.version}-${Ve}`)})})]})})()]}),!at&&(Je==="DIAG"||Je==="SOFTWARE")&&r.jsx(Ku,{children:r.jsxs(tb,{type:"button",onClick:mr,disabled:Te,children:[r.jsx(Jl,{size:14}),r.jsx("span",{children:Te?"Sincronizando com o agente...":Je==="SOFTWARE"?"Sincronizar lista de programas":"Atualizar telemetria agora"})]})}),!at&&Je==="ACTIONS"&&(()=>{const j=bo[0]||null,D=Ht||(j?{taskId:j.task_id,taskCode:j.task_code,title:Ji({code:j.task_code,title:j.task_code}).label,status:j.status||"COMPLETED",summary:pe(j.output_summary||"Execução registrada no histórico."),timestamp:new Date(j.completed_at||j.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),taskRef:d.find(Fe=>Fe.code===j.task_code)||null}:null),oe=D?nm(D.status):null,Ee=D&&(D.status==="RUNNING"||D.status==="DISPATCHED"||D.status==="PENDING");return r.jsx(Ku,{children:r.jsxs(db,{$tone:oe?oe.color:ue.colors.textMuted,$pulsing:!!Ee,children:[r.jsxs("div",{className:"le-left",children:[r.jsx("span",{className:"le-dot"}),r.jsxs("div",{className:"le-text",children:[r.jsx("span",{className:"le-title",children:D?`Última ação: ${D.title}`:"Pronto para executar ações"}),r.jsx("span",{className:"le-meta",children:D?`${oe.label} · ${D.timestamp}`:"Clique em uma ação acima para enviar ao agente"})]})]}),D&&r.jsx("button",{type:"button",className:"le-btn",onClick:()=>Et(D),children:"Ver retorno"})]})})})(),!at&&Je==="CHAT"&&R&&r.jsx(Ku,{children:(p==null?void 0:p.role)!=="VIEWER"?r.jsxs(mb,{onSubmit:yi,children:[r.jsx("input",{type:"text","aria-label":"Mensagem para o operador do computador",placeholder:"Escrever mensagem para a estação...",value:Qe,onChange:j=>nt(j.target.value)}),r.jsxs("button",{type:"submit",disabled:St||!Qe.trim(),children:[r.jsx(e1,{size:13}),r.jsx("span",{children:"Enviar"})]})]}):r.jsx("div",{style:{fontSize:"0.74rem",color:ue.colors.textSecondary},children:"Modo somente leitura: apenas Suporte N1 ou Admin N2 pode enviar mensagens."})})]}),(Ze==null?void 0:Ze.open)&&r.jsx(ea,{onClick:()=>q(null),children:r.jsxs(ta,{onClick:j=>j.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Instalar impressora homologada",children:[r.jsxs(na,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(ra,{$tone:"brand",children:r.jsx(Go,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Instalar impressora homologada"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:pe(K.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:K.ip_address})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(fo,{type:"button",onClick:()=>q(null),"aria-label":"Fechar",children:r.jsx(Vr,{size:15})})})]}),Ze.loading&&r.jsxs(tm,{$tone:"warning",children:[r.jsx("span",{className:"on-ico",children:r.jsx(qo,{size:15})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:"Buscando impressoras na sub-rede"}),r.jsx("span",{className:"on-msg",children:"Consultando o catálogo homologado e a descoberta de rede da estação..."})]})]}),Ze.error&&r.jsx(Ho,{$tone:"danger",children:Ze.error}),!Ze.loading&&Ze.printers.length>0&&r.jsx(bb,{children:Ze.printers.map(j=>{const D=j.id===Ze.selectedId;return r.jsxs(vb,{$selected:D,$source:j.source,children:[r.jsx("input",{type:"radio",name:"approved_printer",checked:D,onChange:()=>q(oe=>oe&&{...oe,selectedId:j.id})}),r.jsxs("span",{className:"pr-left",children:[r.jsx("span",{className:"pr-ico",children:r.jsx(Go,{size:15})}),r.jsxs("span",{className:"pr-info",children:[r.jsxs("span",{className:"pr-name",children:[r.jsx("span",{children:j.name}),r.jsx("span",{className:"pr-tag",children:j.source==="NETWORK"?"Rede":j.source==="INSTALLED"?"Instalada":"Homologada"})]}),r.jsxs("span",{className:"pr-ip",children:[j.ip_address,j.model?` · ${j.model}`:""]})]})]}),r.jsx("span",{className:"pr-check",children:D&&r.jsx(lr,{size:11,strokeWidth:2.4})})]},j.id)})}),r.jsxs(ei,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:ue.colors.textMuted},children:"Risco Alto · Admin N2"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(Sn,{type:"button",onClick:()=>q(null),children:"Cancelar"}),r.jsx(Sn,{type:"button",$variant:"primary",disabled:!Ze.selectedId,onClick:bi,children:"Instalar impressora"})]})]})]})}),Ue.open&&(()=>{var Fe;const j=((Fe=Ue.task)==null?void 0:Fe.code)==="SHUTDOWN_WORKSTATION",D=Gl(K)==="SERVER",oe=K.health_status!=="OFFLINE"&&!!K.logged_user&&Number(K.idle_seconds??999)<180,Ee=()=>pt({open:!1,task:null,reason:"",delaySeconds:60,hostVerify:"",error:""});return r.jsx(ea,{onClick:Ee,children:r.jsxs(ta,{onClick:De=>De.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":j?"Confirmar desligamento da estação":"Confirmar reinicialização da estação","data-power-confirm-modal":"true",children:[r.jsxs(na,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(ra,{$tone:"danger",children:r.jsx(xo,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:j?"Desligar estação de trabalho":"Reiniciar estação de trabalho"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Ação de alto impacto · Admin N2"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Auditada"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(fo,{type:"button",onClick:Ee,"aria-label":"Fechar",children:r.jsx(Vr,{size:15})})})]}),r.jsxs(Xu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:pe(K.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:K.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Aviso na tela"}),r.jsx("span",{className:"ts-v",children:j?`${Ue.delaySeconds} segundos`:"30 segundos"})]})]}),oe&&r.jsxs(Ho,{$tone:"warning","data-power-active-user-alert":"true",children:[r.jsx("strong",{children:"Atenção — estação em uso agora:"})," o usuário"," ",r.jsx("span",{className:"mono",children:K.logged_user})," está trabalhando neste momento. Salve qualquer atendimento antes de continuar."]}),D&&j&&r.jsxs(Ho,{$tone:"warning",style:{borderColor:"#C81E1E",color:"#991B1B",background:"rgba(200,30,30,0.08)"},children:[r.jsx("strong",{children:"Proteção de Servidor ativa:"})," esta máquina está classificada como"," ",r.jsx("strong",{children:"Servidor"}),". Confirme digitando o hostname abaixo antes de desligar."]}),j?r.jsxs("div",{style:{display:"grid",gap:10},children:[r.jsxs("label",{style:{display:"grid",gap:4,fontSize:"0.75rem",fontWeight:600,color:ue.colors.textSecondary},children:["Contagem regressiva na tela do Windows",r.jsxs("select",{"data-power-delay-select":"true",value:Ue.delaySeconds,onChange:De=>pt(fe=>({...fe,delaySeconds:Number(De.target.value),error:""})),style:{height:34,padding:"0 10px",borderRadius:6,border:`1px solid ${ue.colors.borderStrong}`,fontSize:"0.8rem"},children:[r.jsx("option",{value:30,children:"30 segundos"}),r.jsx("option",{value:60,children:"60 segundos (recomendado)"}),r.jsx("option",{value:120,children:"120 segundos (2 minutos)"})]})]}),r.jsxs("label",{style:{display:"grid",gap:4,fontSize:"0.75rem",fontWeight:600,color:ue.colors.textSecondary},children:["Motivo do desligamento (obrigatório para auditoria)",r.jsx("input",{type:"text","data-power-reason-input":"true",placeholder:"Ex.: Manutenção preventiva, fim do expediente...",value:Ue.reason,onChange:De=>pt(fe=>({...fe,reason:De.target.value,error:""})),style:{height:34,padding:"0 10px",borderRadius:6,border:`1px solid ${ue.colors.borderStrong}`,fontSize:"0.8rem"}})]}),D&&r.jsxs("label",{style:{display:"grid",gap:4,fontSize:"0.75rem",fontWeight:600,color:"#991B1B"},children:['Confirme digitando "',K.hostname,'"',r.jsx("input",{type:"text","data-power-server-confirm":"true",placeholder:K.hostname,value:Ue.hostVerify,onChange:De=>pt(fe=>({...fe,hostVerify:De.target.value,error:""})),style:{height:34,padding:"0 10px",borderRadius:6,border:"1px solid rgba(200,30,30,0.45)",fontSize:"0.8rem"}})]}),Ue.error&&r.jsx("div",{style:{fontSize:"0.75rem",fontWeight:600,color:"#C81E1E"},children:Ue.error})]}):r.jsx(Ho,{$tone:"warning",children:"O Windows exibirá um aviso de 30 segundos para que o operador salve os documentos abertos antes da reinicialização. A ordem será registrada na auditoria."}),r.jsxs(ei,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:ue.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(Sn,{type:"button",onClick:Ee,children:"Cancelar"}),r.jsxs(Sn,{type:"button",$variant:"danger","data-power-confirm-btn":"true",onClick:Pe,children:[r.jsx(xo,{size:13}),r.jsx("span",{children:j?"Confirmar desligamento":"Confirmar reinício"})]})]})]})]})})})(),Xe&&(()=>{const D=Ji({code:Xe.taskCode,title:Xe.title}).Icon,oe=nm(Xe.status),Ee=wb(Xe.summary),Fe=Xe.status==="RUNNING"||Xe.status==="DISPATCHED"||Xe.status==="PENDING",De=Xe.status==="FAILED"||Xe.status==="EXPIRED",fe=De?"error":Fe?"active":"done",Ve=De?"error":Fe?"pending":"done";return r.jsx(ea,{onClick:Kn,children:r.jsxs(ta,{onClick:Vt=>Vt.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":`Execução da ação ${Xe.title}`,children:[r.jsxs(na,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(ra,{$tone:oe.tone==="danger"?"danger":oe.tone==="warning"?"warning":"brand",children:r.jsx(D,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:Xe.title}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:pe(K.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:K.ip_address}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:Xe.timestamp})]})]})]}),r.jsxs("div",{className:"mh-right",children:[r.jsxs(Kh,{$color:oe.color,$bgColor:oe.bg,children:[r.jsx("span",{className:"dot"}),oe.label]}),r.jsx(fo,{type:"button",onClick:Kn,"aria-label":"Fechar",children:r.jsx(Vr,{size:15})})]})]}),r.jsxs(gb,{"aria-label":"Etapas da execução remota",children:[r.jsxs(Qu,{$state:"done",children:[r.jsx("span",{className:"st-mark",children:r.jsx(lr,{size:10,strokeWidth:2.5})}),r.jsx("span",{className:"st-lbl",children:"Assinada (HMAC)"})]}),r.jsxs(Qu,{$state:fe,children:[r.jsx("span",{className:"st-mark",children:fe==="done"?r.jsx(lr,{size:10,strokeWidth:2.5}):fe==="error"?"!":"2"}),r.jsx("span",{className:"st-lbl",children:fe==="active"?"Na fila do agente":"Enviada ao agente"})]}),r.jsxs(Qu,{$state:Ve,children:[r.jsx("span",{className:"st-mark",children:Ve==="done"?r.jsx(lr,{size:10,strokeWidth:2.5}):Ve==="error"?"!":"3"}),r.jsx("span",{className:"st-lbl",children:Ve==="error"?"Falha / TTL":"Retorno recebido"})]})]}),Ee.structured?r.jsx(xb,{children:Ee.items.map((Vt,We)=>r.jsxs(yb,{children:[r.jsx("dt",{children:Vt.label}),r.jsx("dd",{children:Vt.value})]},We))}):r.jsxs(tm,{$tone:oe.tone==="danger"?"danger":oe.tone==="warning"?"warning":"brand",children:[r.jsx("span",{className:"on-ico",children:De?r.jsx(ws,{size:16}):Fe?r.jsx(qo,{size:16}):r.jsx(lr,{size:16})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:oe.lead}),r.jsx("span",{className:"on-msg",children:Ee.message})]})]}),r.jsxs(ei,{children:[r.jsx("div",{className:"mf-left",children:r.jsxs(Sn,{type:"button",$variant:"ghost",$copied:zt==="report",onClick:()=>un("report",Ee.message),title:"Copiar saída completa da tarefa",children:[zt==="report"?r.jsx(lr,{size:13}):r.jsx(ai,{size:13}),r.jsx("span",{children:zt==="report"?"Copiado":"Copiar resultado"})]})}),r.jsxs("div",{className:"mf-right",children:[Xe.taskRef&&!Fe&&r.jsxs(Sn,{type:"button",onClick:()=>_n(Xe.taskRef,Xe.paramsRef||{}),children:[r.jsx(Jl,{size:13}),r.jsx("span",{children:"Executar novamente"})]}),r.jsx(Sn,{type:"button",$variant:"primary",onClick:Kn,children:"Fechar"})]})]})]})})})(),Yr&&r.jsx(ea,{onClick:()=>Mn(!1),children:r.jsxs(ta,{onClick:j=>j.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar remoção de equipamento",children:[r.jsxs(na,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(ra,{$tone:"warning",children:r.jsx(Xl,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Remover estação do painel"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Remoção reversível"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Movida para Inventário → Revogados"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(fo,{type:"button",onClick:()=>Mn(!1),"aria-label":"Fechar",children:r.jsx(Vr,{size:15})})})]}),r.jsxs(Xu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:pe(K.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:K.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Setor"}),r.jsx("span",{className:"ts-v",children:pe(K.sector_name||"N/D")})]})]}),r.jsxs(Ho,{$tone:"warning",children:["Esta estação sairá do Mapa 3D e do Painel Rede, mas permanecerá salva em"," ",r.jsx("strong",{children:"Inventário → Computadores → Revogados"}),". Um Admin N2 poderá reativá-la a qualquer momento ou excluí-la definitivamente."]}),r.jsxs(ei,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:ue.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(Sn,{type:"button",onClick:()=>Mn(!1),children:"Cancelar"}),r.jsx(Sn,{type:"button",$variant:"danger","data-drawer-confirm-remove":"true",onClick:async()=>{Mn(!1),he&&await he(K.id)},children:"Mover para Revogados"})]})]})]})}),G.open&&r.jsx(ea,{onClick:()=>!G.busy&&!G.ending&&ce(j=>({...j,open:!1})),children:r.jsxs(ta,{onClick:j=>j.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Acesso remoto desassistido","data-remote-session-modal":"true",children:[r.jsxs(na,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(ra,{$tone:"brand",children:r.jsx(Xi,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:G.step==="ACTIVE"?"Sessão remota iniciada (Auditada)":"Iniciar acesso remoto (1 clique)"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:pe(K.hostname)}),r.jsx("span",{children:"·"}),r.jsxs("span",{className:"m-mono",children:["ID ",El(((er=G.connection)==null?void 0:er.rustdesk_id)||(F==null?void 0:F.rustdesk_id))]})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(fo,{type:"button",onClick:()=>ce(j=>({...j,open:!1})),"aria-label":"Fechar",children:r.jsx(Vr,{size:15})})})]}),G.error&&r.jsx(Ho,{$tone:"danger",children:G.error}),G.step==="CONFIRM"?(()=>{const j=rm(F),D=G.reason.trim().length,oe=Math.max(0,5-D),Ee=!j||D>=5,Fe=!!(G.error&&j&&D<5);return r.jsxs("form",{noValidate:!0,onSubmit:dt,style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsxs(Xu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:pe(K.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"RustDesk ID"}),r.jsx("span",{className:"ts-v",children:El(F==null?void 0:F.rustdesk_id)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Servidor"}),r.jsx("span",{className:"ts-v",children:(F==null?void 0:F.server_host)||"Self-Hosted"})]})]}),r.jsxs(nb,{$ok:Ee,$invalid:Fe,children:[r.jsxs("div",{className:"rf-head",children:[r.jsx("label",{htmlFor:"remote-session-reason",children:j?"Motivo ou nº do chamado * (obrigatório)":"Motivo ou nº do chamado (opcional — registrado na auditoria)"}),j&&r.jsx("span",{className:"rf-status","data-remote-reason-status":"true",children:Ee?"✓ Pronto para conectar":`Faltam ${oe} caractere${oe===1?"":"s"}`})]}),r.jsx("input",{ref:Tr,id:"remote-session-reason",type:"text",maxLength:255,"aria-required":j,"aria-invalid":Fe,placeholder:"Ex.: Chamado #4412 — Configuração de impressora na recepção",value:G.reason,onChange:De=>ce(fe=>({...fe,reason:De.target.value,error:""}))}),r.jsxs("div",{className:"rf-chips",role:"group","aria-label":"Atalhos rápidos de motivo",children:[r.jsx("span",{className:"rf-chips-label",children:"Atalhos:"}),jb.map(De=>r.jsx("button",{type:"button",className:"rf-chip","data-remote-reason-chip":De,"data-active":G.reason.trim()===De?"true":"false",onClick:()=>{var fe;ce(Ve=>({...Ve,reason:De,error:""}));try{(fe=Tr.current)==null||fe.focus()}catch{}},children:De},De))]})]}),r.jsx(Ho,{$tone:"brand",children:"Conexão direta sem pedir código ao usuário. Por transparência LGPD, um aviso discreto será exibido na bandeja da estação informando o suporte da TI."}),r.jsxs(ei,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:ue.colors.textMuted},children:"Cofre AES-256-GCM · Rotação automática pós-sessão"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(Sn,{type:"button",disabled:G.busy,onClick:()=>ce(De=>({...De,open:!1})),children:"Cancelar"}),r.jsx(Sn,{type:"submit",$variant:"primary",disabled:G.busy,"data-remote-confirm-connect":"true",children:G.busy?"Abrindo sessão...":"Conectar agora"})]})]})]})})():r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsx(Ho,{$tone:"ok",children:"Sessão auditada registrada e aviso LGPD enviado à estação. Clique abaixo para abrir o RustDesk diretamente (ou copie a senha individual se abrir manualmente)."}),r.jsxs(ob,{children:[r.jsxs("a",{className:"ra-launch-primary",href:((So=G.connection)==null?void 0:So.launch_uri)||"#","data-remote-launch-uri":((pn=G.connection)==null?void 0:pn.launch_uri)||"",children:[r.jsx(Xi,{size:14}),r.jsx("span",{children:"Abrir 1 clique (pulso-remote://)"})]}),r.jsx("a",{className:"ra-launch-secondary",href:((Jo=G.connection)==null?void 0:Jo.fallback_uri)||"#",children:r.jsx("span",{children:"Abrir rustdesk://"})})]}),r.jsxs(rb,{children:[r.jsxs("div",{className:"rc-row",children:[r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"ID da estação"}),r.jsx("div",{className:"rc-v",children:El((tn=G.connection)==null?void 0:tn.rustdesk_id)})]}),r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"Servidor institucional"}),r.jsx("div",{className:"rc-v",children:((Un=G.connection)==null?void 0:Un.server_host)||"—"})]})]}),r.jsxs("div",{className:"rc-row",style:{paddingTop:8,borderTop:"1px solid rgba(30,36,32,0.08)"},children:[r.jsxs("div",{children:[r.jsxs("div",{className:"rc-k",children:[r.jsx(s1,{size:11,style:{verticalAlign:"-1px",marginRight:4}}),"Senha individual da estação (uso único — rotaciona ao encerrar)"]}),r.jsx("div",{className:"rc-v","data-remote-session-password":"true",children:G.showPassword?((Ye=G.connection)==null?void 0:Ye.session_password)||"—":"••••••••••••••••••••"})]}),r.jsxs("div",{className:"rc-btns",children:[r.jsxs(Sn,{type:"button",onClick:()=>ce(j=>({...j,showPassword:!j.showPassword})),children:[G.showPassword?r.jsx(hg,{size:13}):r.jsx(fg,{size:13}),r.jsx("span",{children:G.showPassword?"Ocultar":"Mostrar"})]}),r.jsxs(Sn,{type:"button",$copied:G.copiedPass,onClick:()=>{var j,D;(j=G.connection)!=null&&j.session_password&&((D=navigator.clipboard)==null||D.writeText(G.connection.session_password).catch(()=>{}),ce(oe=>({...oe,copiedPass:!0})),setTimeout(()=>ce(oe=>({...oe,copiedPass:!1})),1800))},children:[G.copiedPass?r.jsx(lr,{size:13}):r.jsx(ai,{size:13}),r.jsx("span",{children:G.copiedPass?"Copiada":"Copiar senha"})]})]})]})]}),r.jsxs(ei,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:ue.colors.textMuted},children:"Encerre ao finalizar para rotacionar a senha."})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(Sn,{type:"button",disabled:G.ending,onClick:()=>ce(j=>({...j,open:!1})),children:"Manter aberta"}),r.jsxs(Sn,{type:"button",$variant:"danger",disabled:G.ending,"data-remote-end-session":"true",onClick:()=>{var j;return fr((j=G.session)==null?void 0:j.session_uuid)},children:[r.jsx(xo,{size:13}),r.jsx("span",{children:G.ending?"Encerrando...":"Encerrar e rotacionar"})]})]})]})]})]})})]})}const om={PRINTER:{label:"Impressora",short:"Impressora",color:"#2D6A4F"},SWITCH:{label:"Switch",short:"Switch",color:"#1D4ED8"},ROUTER:{label:"Roteador",short:"Roteador",color:"#0F766E"},ACCESS_POINT:{label:"Access Point",short:"Wi-Fi AP",color:"#6D28D9"},UPS:{label:"Nobreak (UPS)",short:"Nobreak",color:"#B45309"},OTHER:{label:"Ativo de Rede",short:"Outro",color:"#475569"}},sm={ONLINE:{label:"Online",bg:"rgba(31, 122, 84, 0.12)",fg:"#166534",dot:"#1F7A54"},WARNING:{label:"Atenção",bg:"rgba(217, 119, 6, 0.14)",fg:"#92400E",dot:"#D97706"},CRITICAL:{label:"Crítico",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},OFFLINE:{label:"Offline",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},UNKNOWN:{label:"Aguardando",bg:"rgba(100, 116, 139, 0.12)",fg:"#475569",dot:"#64748B"}},im={black:"#1F2937",cyan:"#0284C7",magenta:"#BE185D",yellow:"#CA8A04",drum:"#64748B"};function Nb(e,o=15){switch(e){case"PRINTER":return r.jsx(Go,{size:o});case"SWITCH":return r.jsx(Gd,{size:o});case"ROUTER":case"ACCESS_POINT":return r.jsx(mg,{size:o});case"UPS":return r.jsx(xo,{size:o});default:return r.jsx(ui,{size:o})}}function _b(e){if(e==null||Number.isNaN(Number(e)))return"—";const o=Math.max(0,Math.floor(Number(e))),i=Math.floor(o/86400),l=Math.floor(o%86400/3600),d=Math.floor(o%3600/60);return i>0?`${i}d ${l}h`:l>0?`${l}h ${d}m`:`${d}m`}const Eb=_.div`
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
`,am=_.span`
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
`,ho=_.section`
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
`,lm=_.div`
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
`,mo=_.button`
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
`,cm=_.div`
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
`;function Ub({token:e,deviceId:o,currentUser:i,syncNonce:l=0,onClose:d,onEditDevice:p,onDeletedDevice:m,onUpdatedDevice:g,onOpenUnitInMap:x,onOpenProbeMachine:H}){var me,Me,xe,G,ce,Te;const[C,I]=w.useState(null),[L,J]=w.useState(30),[re,se]=w.useState(!0),[U,V]=w.useState(!1),[E,R]=w.useState(!1),[de,Q]=w.useState(null),he=(i==null?void 0:i.role)==="TECH_N1"||(i==null?void 0:i.role)==="ADMIN_N2",ie=(i==null?void 0:i.role)==="ADMIN_N2",je=w.useCallback(async()=>{if(!(!e||!o))try{const O=await Ie.getNetworkDeviceDetail(e,o,L);I(O)}catch(O){Q({tone:"danger",text:O.message||"Falha ao carregar ativo de rede."})}finally{se(!1)}},[e,o,L]);if(w.useEffect(()=>{se(!0),Q(null),je()},[je,l]),!o)return null;const y=(C==null?void 0:C.device)||null,Be=(C==null?void 0:C.snapshots)||[],ge=(C==null?void 0:C.alerts)||[],be=(C==null?void 0:C.unit_probe)||null,F=(C==null?void 0:C.print_audit)||null,ae=(y==null?void 0:y.metrics)||{},ze=om[y==null?void 0:y.device_type]||om.OTHER,Re=y!=null&&y.maintenance_mode?{label:"Em manutenção",bg:"rgba(100, 116, 139, 0.14)",fg:"#334155",dot:"#64748B"}:sm[y==null?void 0:y.health_status]||sm.UNKNOWN,Se=()=>{var Qe;const O=(y==null?void 0:y.ip_address)||(y==null?void 0:y.hostname);O&&((Qe=navigator.clipboard)==null||Qe.writeText(O).catch(()=>{}),R(!0),setTimeout(()=>R(!1),1800))},A=async()=>{var O;if(!(!y||U)){V(!0),Q(null);try{const Qe=await Ie.probeNetworkDeviceNow(e,y.id);Q({tone:"ok",text:`Sondagem imediata enviada para a sonda ${((O=Qe.probe_machine)==null?void 0:O.hostname)||"da unidade"}. Os dados atualizam em alguns segundos.`})}catch(Qe){Q({tone:"danger",text:Qe.message})}finally{V(!1)}}},W=async()=>{if(!(!y||U)){V(!0),Q(null);try{const O=!y.maintenance_mode,Qe=await Ie.updateNetworkDevice(e,y.id,{maintenance_mode:O});Q({tone:"ok",text:O?"Modo manutenção ativado — alertas deste ativo foram silenciados.":"Modo manutenção desativado — monitoramento normal retomado."}),g==null||g(Qe.device),await je()}catch(O){Q({tone:"danger",text:O.message})}finally{V(!1)}}},X=async O=>{try{await Ie.acknowledgeNetworkAlert(e,O),await je()}catch(Qe){Q({tone:"danger",text:Qe.message})}},S=async(O,Qe)=>{if(!(!he||U||!O)){V(!0),Q(null);try{await Ie.dispatchAuthorizedTask(e,{machineId:O,taskCode:"RESTART_SPOOLER",parameters:{},reason:`Limpar fila de impressão travada (${(y==null?void 0:y.name)||(y==null?void 0:y.ip_address)})`}),Q({tone:"ok",text:`Reinício do Spooler enviado para ${Qe||"a estação"}. A fila deve normalizar em instantes.`})}catch(nt){Q({tone:"danger",text:nt.message||"Falha ao reiniciar spooler."})}finally{V(!1)}}},B=async()=>{if(!(!y||!ie||U)&&window.confirm(`Remover "${y.name}" (${y.ip_address||y.hostname||"sem IP"}) do monitoramento?`)){V(!0);try{await Ie.deleteNetworkDevice(e,y.id),m==null||m(y.id),d==null||d()}catch(O){Q({tone:"danger",text:O.message}),V(!1)}}},ke=Math.max(20,...Be.map(O=>O.latency_ms!==null&&O.latency_ms!==void 0?Number(O.latency_ms):0));return r.jsx(Eb,{onClick:d,"data-network-drawer":"true",children:r.jsxs(Cb,{onClick:O=>O.stopPropagation(),children:[r.jsxs($b,{children:[r.jsxs("div",{className:"title-wrap",children:[r.jsxs("span",{className:"eyebrow",children:[Nb(y==null?void 0:y.device_type,13),ze.label,y!=null&&y.unit_name?` · ${y.unit_name}`:""]}),r.jsx("h2",{children:(y==null?void 0:y.name)||(re?"Carregando ativo...":"Ativo de Rede")}),y&&r.jsxs("div",{className:"sub-meta",children:[r.jsxs(am,{$bg:Re.bg,$fg:Re.fg,$dot:Re.dot,children:[r.jsx("span",{className:"dot"}),Re.label]}),r.jsxs(Ab,{type:"button",onClick:Se,title:y.ip_address?"Copiar endereço IP":"Copiar hostname",children:[y.ip_address||y.hostname||"Aguardando DHCP",E?r.jsx(lr,{size:12}):r.jsx(ai,{size:12})]}),y.hostname&&y.ip_address&&r.jsx("span",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:y.hostname}),y.sector_name&&r.jsx("span",{children:y.sector_name})]})]}),r.jsx(Rb,{type:"button",onClick:d,"aria-label":"Fechar painel do ativo",children:r.jsx(Vr,{size:16})})]}),r.jsxs(Ib,{children:[re&&!y&&r.jsx(Cl,{$tone:"ok",children:"Carregando telemetria do ativo de rede..."}),de&&r.jsx(Cl,{$tone:de.tone,children:de.text}),y&&r.jsxs(r.Fragment,{children:[y.status_reason&&y.health_status!=="ONLINE"&&r.jsxs(Cl,{$tone:y.health_status==="OFFLINE"||y.health_status==="CRITICAL"?"danger":"warn",children:[r.jsx("strong",{children:"Diagnóstico:"})," ",y.status_reason]}),r.jsxs(Tb,{children:[r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Latência"}),r.jsx("span",{className:"val",children:y.latency_ms!==null&&y.latency_ms!==void 0?`${y.latency_ms} ms`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Perda"}),r.jsx("span",{className:"val",children:y.packet_loss_pct!==null&&y.packet_loss_pct!==void 0?`${y.packet_loss_pct}%`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Uptime"}),r.jsx("span",{className:"val",children:_b(y.uptime_seconds)})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"SNMP"}),r.jsx("span",{className:"val",children:ae.snmp_ok?"Ativo":ae.ipp_ok?"IPP":"ICMP/TCP"})]})]}),r.jsxs(ho,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Zl,{size:14})," Ações operacionais"]}),(be==null?void 0:be.elected_machine)&&r.jsxs("span",{className:"sec-sub",children:["Sonda: ",r.jsx("strong",{children:be.elected_machine.hostname}),be.failover_active?" (failover)":""]})]}),r.jsxs(Lb,{children:[he&&r.jsxs(mo,{type:"button",$variant:"primary",onClick:A,disabled:U,children:[r.jsx(Jl,{size:14})," Testar agora"]}),(be==null?void 0:be.elected_machine)&&H&&r.jsxs(mo,{type:"button",onClick:()=>H(be.elected_machine.id),title:"Abrir estação sonda da mesma LAN (para acessar a interface web via RustDesk)",children:[r.jsx(xa,{size:14}),be.elected_machine.rustdesk_ready?"Acessar via Sonda (RustDesk)":"Abrir PC Sonda"]}),y.management_url&&r.jsx(mo,{type:"button",onClick:()=>window.open(y.management_url,"_blank","noopener,noreferrer"),children:"Abrir interface web"}),y.sector_id&&x&&r.jsxs(mo,{type:"button",onClick:()=>{x(y.unit_id,y.id),d==null||d()},children:[r.jsx(ec,{size:14})," Ver no Mapa 3D"]}),he&&r.jsx(mo,{type:"button",onClick:W,disabled:U,children:y.maintenance_mode?"Sair de manutenção":"Modo manutenção"}),he&&p&&r.jsxs(mo,{type:"button",onClick:()=>p(y),children:[r.jsx(Wl,{size:14})," Editar"]}),ie&&r.jsxs(mo,{type:"button",$variant:"danger",onClick:B,disabled:U,children:[r.jsx(Xl,{size:14})," Excluir"]})]})]}),y.device_type==="PRINTER"&&r.jsxs(r.Fragment,{children:[r.jsxs(ho,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Go,{size:14})," Tinta / Toner & Status de Hardware"]}),r.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[ae.printer_status&&r.jsx("span",{style:{fontSize:"0.66rem",fontWeight:700,padding:"2px 7px",borderRadius:999,background:"rgba(31,122,84,0.1)",color:"#166534"},children:ae.printer_status}),ae.page_count!==null&&ae.page_count!==void 0&&r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:Number(ae.page_count).toLocaleString("pt-BR")})," págs totais"]})]})]}),Array.isArray(ae.printer_errors)&&ae.printer_errors.length>0&&r.jsxs(Cl,{$tone:"danger",children:[r.jsx(ws,{size:13,style:{verticalAlign:"middle",marginRight:5}}),r.jsx("strong",{children:"Erros detectados:"})," ",ae.printer_errors.join(" · ")]}),Array.isArray(ae.toners)&&ae.toners.length>0?ae.toners.map((O,Qe)=>{const nt=O.level_pct,St=nt!==null&&nt<=Number(y.toner_crit_pct??5),Pt=nt!==null&&!St&&nt<=Number(y.toner_warn_pct??15),Qt=O.color&&O.color.startsWith("#")?O.color:im[O.color]||im.black;return r.jsxs(lm,{$color:Qt,$warn:Pt,$crit:St,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:O.name}),r.jsx("span",{className:"t-pct",children:nt!==null?`${nt}%`:O.supply_status||"OK"})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${nt!==null?nt:100}%`}})})]},`${O.name}-${Qe}`)}):r.jsx("span",{className:"sec-sub",children:ae.snmp_ok||ae.ipp_ok?"A impressora respondeu ao protocolo, mas este modelo não expôs os níveis de tinta/toner via SNMP nem IPP.":'Para ler nível de tinta/toner automaticamente, mantenha IPP (porta 631) ou SNMP v2c (community "public") ativos na interface web da impressora.'})]}),r.jsxs(ho,{"data-printer-queue":"true",children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(qo,{size:14})," Fila de impressão ao vivo"]}),r.jsxs("span",{className:"sec-sub",children:[((me=F==null?void 0:F.live_queue)==null?void 0:me.length)||0," na fila das estações",(F==null?void 0:F.ipp_queued_count)!==null&&(F==null?void 0:F.ipp_queued_count)!==void 0?` · ${F.ipp_queued_count} na impressora (IPP)`:""]})]}),F!=null&&F.live_queue&&F.live_queue.length>0?F.live_queue.map(O=>r.jsxs(Hb,{$err:!!O.is_error,children:[r.jsxs("div",{className:"q-main",children:[r.jsxs("span",{className:"q-title",children:[O.user_name," · ",O.machine_hostname]}),r.jsxs("span",{className:"q-sub",children:[O.job_status,O.pages_total>0?` · ${O.pages_printed}/${O.pages_total} pág(s)`:""]})]}),he&&O.machine_id&&r.jsx(mo,{type:"button",style:{height:26,padding:"0 8px",fontSize:"0.7rem"},disabled:U,onClick:()=>S(O.machine_id,O.machine_hostname),title:"Reiniciar serviço Spooler na estação para destravar a fila",children:"Limpar fila"})]},`${O.machine_id}-${O.spooler_job_id}-${O.id}`)):r.jsx("span",{className:"sec-sub",children:"Nenhum trabalho pendente na fila de impressão no momento."})]}),r.jsxs(ho,{"data-printer-audit":"true",children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(ui,{size:14})," Impressões auditadas (por quem)"]}),r.jsx(Fb,{children:[{d:1,label:"Hoje"},{d:7,label:"7d"},{d:30,label:"30d"}].map(O=>r.jsx("button",{type:"button",className:L===O.d?"active":"",onClick:()=>J(O.d),children:O.label},O.d))})]}),r.jsxs(Db,{children:[r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Págs hoje"}),r.jsx("span",{className:"mk-val",children:((Me=F==null?void 0:F.totals)==null?void 0:Me.pages_today)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsxs("span",{className:"mk-lbl",children:["Págs (",L,"d)"]}),r.jsx("span",{className:"mk-val",children:((xe=F==null?void 0:F.totals)==null?void 0:xe.pages_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Trabalhos"}),r.jsx("span",{className:"mk-val",children:((G=F==null?void 0:F.totals)==null?void 0:G.jobs_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Erros"}),r.jsx("span",{className:"mk-val",style:{color:(((ce=F==null?void 0:F.totals)==null?void 0:ce.errors_period)||0)>0?"#C81E1E":void 0},children:((Te=F==null?void 0:F.totals)==null?void 0:Te.errors_period)??0})]})]}),F!=null&&F.by_user&&F.by_user.length>0?r.jsxs(r.Fragment,{children:[r.jsxs(Bb,{children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{children:"Usuário"}),r.jsx("th",{children:"Estação"}),r.jsx("th",{style:{textAlign:"right"},children:"Trabs."}),r.jsx("th",{style:{textAlign:"right"},children:"Págs."})]})}),r.jsx("tbody",{children:F.by_user.slice(0,8).map(O=>r.jsxs("tr",{children:[r.jsx("td",{style:{fontWeight:600},children:O.user_name}),r.jsx("td",{style:{color:"#64748B",fontSize:"0.69rem"},children:(O.machines||[]).join(", ")||"—"}),r.jsx("td",{className:"num",children:O.jobs_count}),r.jsx("td",{className:"num",children:O.pages_total})]},O.user_name))})]}),F.recent_jobs&&F.recent_jobs.length>0&&r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4,marginTop:4},children:[r.jsx("span",{className:"sec-sub",style:{fontWeight:700},children:"Últimas impressões"}),F.recent_jobs.slice(0,6).map(O=>r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"0.71rem",padding:"4px 0",borderBottom:"1px solid rgba(148,163,184,0.16)"},children:[r.jsxs("span",{children:[r.jsx("strong",{children:O.user_name})," · ",O.machine_hostname]}),r.jsxs("span",{style:{fontFamily:"monospace",color:O.status==="ERROR"?"#C81E1E":"#334155"},children:[O.status==="ERROR"?"Erro":`${O.pages} pág`," ·"," ",new Date(O.printed_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})]})]},O.id))]})]}):r.jsx("span",{className:"sec-sub",children:"Nenhuma impressão auditada neste período ainda. Assim que as estações com PulsoRMMService v2.10.1+ imprimirem nesta impressora, a contagem por usuário aparecerá aqui automaticamente (LGPD: títulos de documentos não são coletados)."})]})]}),(y.device_type==="SWITCH"||y.device_type==="ROUTER"||y.device_type==="ACCESS_POINT")&&r.jsxs(ho,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Gd,{size:14})," Interfaces & Portas"]}),ae.ports_total?r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:ae.ports_up??0})," / ",ae.ports_total," UP"]}):null]}),Array.isArray(ae.ports)&&ae.ports.length>0?r.jsx(Pb,{children:ae.ports.map(O=>r.jsxs(Mb,{$up:O.status==="UP",title:`${O.name} — ${O.status}${O.speed_mbps?` (${O.speed_mbps} Mbps)`:""}`,children:[r.jsxs("div",{className:"p-top",children:[r.jsxs("span",{children:["#",O.index]}),r.jsx("span",{className:"p-dot"})]}),r.jsx("span",{className:"p-name",children:O.name}),r.jsx("span",{className:"p-spd",children:O.status==="UP"?O.speed_mbps>=1e3?`${(O.speed_mbps/1e3).toFixed(0)} Gbps`:O.speed_mbps?`${O.speed_mbps} Mbps`:"UP":"DOWN"})]},`${O.index}-${O.name}`))}):r.jsx("span",{className:"sec-sub",children:ae.snmp_ok?"Sem tabela IF-MIB retornada.":"Habilite SNMP v2c no equipamento para visualizar o mapa de portas UP/DOWN."})]}),y.device_type==="UPS"&&r.jsxs(ho,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(xo,{size:14})," Energia & Bateria (UPS-MIB)"]}),r.jsxs(am,{$bg:ae.on_battery?"rgba(200,30,30,0.12)":"rgba(31,122,84,0.12)",$fg:ae.on_battery?"#991B1B":"#166534",$dot:ae.on_battery?"#C81E1E":"#1F7A54",children:[r.jsx("span",{className:"dot"}),ae.on_battery?"Em bateria":"Rede elétrica"]})]}),r.jsxs(lm,{$color:ae.battery_pct!==null&&ae.battery_pct<=25?"#C81E1E":"#1F7A54",$crit:ae.battery_pct!==null&&ae.battery_pct<=25,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:"Carga da bateria"}),r.jsx("span",{className:"t-pct",children:ae.battery_pct!==null&&ae.battery_pct!==void 0?`${ae.battery_pct}%`:"—"})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${ae.battery_pct??0}%`}})})]}),r.jsxs(cm,{children:[r.jsx("span",{className:"k",children:"Tensão entrada"}),r.jsx("span",{className:"v mono",children:ae.input_voltage!==null&&ae.input_voltage!==void 0?`${ae.input_voltage} V`:"—"}),r.jsx("span",{className:"k",children:"Carga saída"}),r.jsx("span",{className:"v mono",children:ae.output_load_pct!==null&&ae.output_load_pct!==void 0?`${ae.output_load_pct}%`:"—"})]})]}),Be.length>0&&r.jsxs(ho,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(qo,{size:14})," Últimas ",Be.length," sondagens"]}),r.jsx("span",{className:"sec-sub",children:"Disponibilidade e latência"})]}),r.jsx(zb,{children:Be.map((O,Qe)=>{const nt=O.health_status==="OFFLINE"||O.health_status==="CRITICAL",St=O.health_status==="WARNING",Pt=nt?100:Math.max(18,Math.min(100,Math.round((O.latency_ms||3)/ke*100))),Qt=nt?"#C81E1E":St?"#D97706":"#1F7A54";return r.jsx("div",{className:"bar",style:{height:`${Pt}%`,background:Qt},title:`${O.health_status} · ${O.latency_ms!==null?`${O.latency_ms}ms`:"sem resposta"}`},O.id||Qe)})})]}),ge.length>0&&r.jsxs(ho,{children:[r.jsx("div",{className:"sec-head",children:r.jsxs("span",{className:"sec-title",children:[r.jsx(ws,{size:14})," Histórico de alertas (",ge.length,")"]})}),ge.slice(0,6).map(O=>r.jsxs(Ob,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"a-msg",children:O.message}),r.jsxs("div",{className:"a-meta",children:[O.status," · ",O.alert_type,O.acknowledged_by?` · Reconhecido por ${O.acknowledged_by}`:""]})]}),O.status==="OPEN"&&he&&r.jsxs(mo,{type:"button",onClick:()=>X(O.id),children:[r.jsx(l1,{size:13})," Reconhecer"]})]},O.id))]}),r.jsxs(ho,{children:[r.jsx("div",{className:"sec-head",children:r.jsx("span",{className:"sec-title",children:"Identidade e configuração"})}),r.jsxs(cm,{children:[r.jsx("span",{className:"k",children:"Fabricante"}),r.jsx("span",{className:"v",children:y.vendor||"—"}),r.jsx("span",{className:"k",children:"Modelo"}),r.jsx("span",{className:"v",children:y.model||"—"}),r.jsx("span",{className:"k",children:"Hostname (DHCP)"}),r.jsx("span",{className:"v mono",children:y.hostname||y.sys_name||"—"}),r.jsx("span",{className:"k",children:"MAC Address"}),r.jsx("span",{className:"v mono",children:y.mac_address||"—"}),r.jsx("span",{className:"k",children:"Rastreio DHCP"}),r.jsx("span",{className:"v",children:y.hostname&&y.mac_address?"Automático (Hostname/DNS + MAC)":y.hostname?"Automático (Hostname/DNS)":y.mac_address?"Automático (MAC Address)":"IP fixo (MAC será capturado na 1ª sonda)"}),r.jsx("span",{className:"k",children:"Portas abertas"}),r.jsx("span",{className:"v mono",children:Array.isArray(ae.open_ports)&&ae.open_ports.length>0?ae.open_ports.join(", "):"—"}),r.jsx("span",{className:"k",children:"sysDescr"}),r.jsx("span",{className:"v",children:y.sys_descr||"—"}),r.jsx("span",{className:"k",children:"Intervalo"}),r.jsxs("span",{className:"v mono",children:[y.poll_interval_sec,"s"]}),r.jsx("span",{className:"k",children:"Última sonda"}),r.jsx("span",{className:"v",children:y.last_checked_at?`${new Date(y.last_checked_at).toLocaleString("pt-BR")} (${y.last_probe_hostname||"sonda"})`:"Aguardando 1ª leitura"})]})]})]})]})]})})}const li="__NO_NEIGHBORHOOD__",Wb=["Ipojuca Centro","Nossa Senhora do Ó","Porto de Galinhas","Camela","Serrambi","Maracaípe","Rurópolis","Muro Alto","Cupe","Engenho Maranhão","Suape"],um={USF:"USF",POLICLINICA:"Policlínica",CAPS:"CAPS",UPA:"UPA",HOSPITAL:"Hospital",CEO:"CEO",SEDE:"Sede"};function bs(e){return pe(String((e==null?void 0:e.neighborhood)||"").trim())}function di(e){return bs(e)||li}function $l(e){return e===li?"Sem bairro":e}function dm(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}const Vb=Sa`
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
    background: ${({$dotColor:e})=>e||_t.CRITICAL.accent};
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
`,pm=_.button`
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
`,fm=_.button`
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
    background: ${_t.CRITICAL.accent};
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
    color: ${_t.CRITICAL.text};
  }

  .u-stat-off24 {
    color: ${_t.OFFLINE_24H.text};
  }

  .u-stat-msg {
    color: ${fa};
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
`;function ov({units:e=[],selectedUnitId:o=null,neighborhoodFilter:i="ALL",onNeighborhoodFilterChange:l,onSelectUnit:d}){var ze,Re,Se;const[p,m]=w.useState(!1),[g,x]=w.useState(""),[H,C]=w.useState(0),I=w.useRef(null),L=w.useRef(null),J=w.useMemo(()=>e.find(A=>Number(A.id)===Number(o))||e[0]||null,[e,o]),re=w.useMemo(()=>{var W,X;const A=new Map;for(const S of e){const B=di(S),ke=A.get(B)||{key:B,label:$l(B),count:0,criticalCount:0,totalMachines:0};ke.count+=1,ke.criticalCount+=Number(((W=S.summary)==null?void 0:W.CRITICAL)||0),ke.totalMachines+=Number(((X=S.summary)==null?void 0:X.total)||0),A.set(B,ke)}return[...A.values()].sort((S,B)=>S.key===li?1:B.key===li?-1:S.label.localeCompare(B.label,"pt-BR"))},[e]),se=w.useMemo(()=>i==="ALL"?"ALL":re.some(A=>A.key===i)?i:"ALL",[i,re]),U=w.useMemo(()=>se==="ALL"?e:e.filter(A=>di(A)===se),[e,se]),V=w.useMemo(()=>{const A=dm(g.trim());return A?U.filter(W=>dm(`${pe(W.name)} ${W.code||""} ${bs(W)} ${um[W.unit_type]||W.unit_type||""}`).includes(A)):U},[U,g]),E=w.useMemo(()=>{if(!(se==="ALL"&&!g.trim()&&re.length>1))return[{key:"FLAT",label:null,items:V}];const W=new Map;for(const X of V){const S=di(X);W.has(S)||W.set(S,{key:S,label:$l(S),items:[]}),W.get(S).items.push(X)}return[...W.values()].sort((X,S)=>X.key===li?1:S.key===li?-1:X.label.localeCompare(S.label,"pt-BR"))},[V,se,g,re.length]),R=w.useMemo(()=>E.flatMap(A=>A.items),[E]);w.useEffect(()=>{if(!p)return;const A=W=>{I.current&&!I.current.contains(W.target)&&m(!1)};return document.addEventListener("mousedown",A),()=>document.removeEventListener("mousedown",A)},[p]),w.useEffect(()=>{const A=W=>{var X,S;if((W.ctrlKey||W.metaKey)&&W.key.toLowerCase()==="k"){const B=String(((X=document.activeElement)==null?void 0:X.tagName)||"").toLowerCase();if(!!((S=document.activeElement)!=null&&S.closest('[role="dialog"]'))&&(B==="input"||B==="textarea"||B==="select"))return;W.preventDefault(),m(me=>!me)}else W.key==="Escape"&&p&&m(!1)};return window.addEventListener("keydown",A),()=>window.removeEventListener("keydown",A)},[p]),w.useEffect(()=>{if(p){const A=R.findIndex(W=>Number(W.id)===Number(o));C(A>=0?A:0),setTimeout(()=>{var W;return(W=L.current)==null?void 0:W.focus()},20)}else x("")},[p]),w.useEffect(()=>{C(0)},[se,g]);const de=A=>{A&&(d&&d(A.id),m(!1))},Q=A=>{if(U.length<=1)return;const W=U.findIndex(S=>Number(S.id)===Number(o)),X=W<0?0:(W+A+U.length)%U.length;d&&d(U[X].id)},he=A=>{if(A.key==="ArrowDown")A.preventDefault(),R.length>0&&C(W=>(W+1)%R.length);else if(A.key==="ArrowUp")A.preventDefault(),R.length>0&&C(W=>(W-1+R.length)%R.length);else if(A.key==="Enter"){A.preventDefault();const W=R[H];W&&de(W)}else A.key==="Escape"&&(A.preventDefault(),m(!1))},ie=se!=="ALL"?$l(se):bs(J)||"Todas",je=pe((J==null?void 0:J.name)||"Selecionar unidade"),y=Number(((ze=J==null?void 0:J.summary)==null?void 0:ze.total)||0),Be=Number(((Re=J==null?void 0:J.summary)==null?void 0:Re.CRITICAL)||0)>0,ge=Number(((Se=J==null?void 0:J.summary)==null?void 0:Se.OFFLINE_24H)||0)>0,be=Be?_t.CRITICAL.accent:ge?_t.OFFLINE_24H.accent:null,F=U.findIndex(A=>Number(A.id)===Number(o)),ae=se==="ALL"?"todas as unidades":`bairro ${$l(se)}`;return r.jsxs(Gb,{ref:I,"data-unit-picker":"root",children:[r.jsxs(qb,{type:"button","data-unit-picker":"trigger",$open:p,$hasFilter:se!=="ALL",$dotColor:be,"aria-haspopup":"listbox","aria-expanded":p,title:`Unidade ativa: ${je} · ${ie} (${y} estações) — Clique ou pressione Ctrl+K para filtrar por bairro`,onClick:()=>m(A=>!A),children:[r.jsxs("span",{className:"p-bairro",children:[r.jsx(ec,{size:12}),r.jsx("span",{children:ie})]}),r.jsx("span",{className:"p-sep","aria-hidden":"true"}),r.jsx("span",{className:"p-unit",children:je}),r.jsx("span",{className:"p-cnt",children:y}),be&&r.jsx("span",{className:"p-alert-dot","aria-hidden":"true"}),r.jsx("span",{className:"p-chev","aria-hidden":"true",children:r.jsx(Vl,{size:13})})]}),U.length>1&&r.jsxs(Kb,{"aria-label":"Alternar rapidamente entre unidades",children:[r.jsx(pm,{type:"button","data-unit-picker":"prev",onClick:()=>Q(-1),title:`Unidade anterior em ${ae} (${F>=0?`${F+1}/${U.length}`:U.length})`,"aria-label":`Unidade anterior em ${ae}`,children:r.jsx(Wd,{size:13})}),r.jsx(pm,{type:"button","data-unit-picker":"next",onClick:()=>Q(1),title:`Próxima unidade em ${ae} (${F>=0?`${F+1}/${U.length}`:U.length})`,"aria-label":`Próxima unidade em ${ae}`,children:r.jsx(Sd,{size:13})})]}),p&&r.jsxs(Yb,{role:"dialog","aria-label":"Selecionar unidade de saúde por bairro","data-unit-picker":"popover",children:[r.jsxs(Qb,{children:[r.jsx("span",{className:"s-ico","aria-hidden":"true",children:r.jsx(Vd,{size:14})}),r.jsx("input",{ref:L,type:"text","data-unit-picker":"search",placeholder:"Buscar unidade, sigla ou bairro...","aria-label":"Buscar unidade, sigla ou bairro",value:g,onChange:A=>x(A.target.value),onKeyDown:he}),g&&r.jsx(Xb,{type:"button",onClick:()=>x(""),title:"Limpar busca","aria-label":"Limpar busca",children:r.jsx(Vr,{size:13})})]}),r.jsxs(Jb,{role:"tablist","aria-label":"Filtrar unidades por bairro",children:[r.jsxs(fm,{type:"button",role:"tab","aria-selected":se==="ALL","data-neighborhood-chip":"ALL",$active:se==="ALL",onClick:()=>l&&l("ALL"),children:[r.jsx("span",{children:"Todos"}),r.jsx("span",{className:"n-cnt",children:e.length})]}),re.map(A=>{const W=se===A.key;return r.jsxs(fm,{type:"button",role:"tab","aria-selected":W,"data-neighborhood-chip":A.key,$active:W,onClick:()=>l&&l(W?"ALL":A.key),title:`${A.label}: ${A.count} ${A.count===1?"unidade":"unidades"} (${A.totalMachines} PCs)`,children:[A.criticalCount>0&&r.jsx("span",{className:"n-dot","aria-hidden":"true"}),r.jsx("span",{children:A.label}),r.jsx("span",{className:"n-cnt",children:A.count})]},A.key)})]}),r.jsx(Zb,{role:"listbox","aria-label":"Lista de unidades de saúde",children:R.length===0?r.jsxs(nv,{children:[r.jsx("span",{children:"Nenhuma unidade encontrada para esse filtro."}),r.jsx("button",{type:"button",onClick:()=>{x(""),l&&l("ALL")},children:"Mostrar todas as unidades"})]}):E.map(A=>r.jsxs(Yt.Fragment,{children:[A.label&&r.jsxs(ev,{children:[r.jsxs("span",{className:"g-left",children:[r.jsx(ec,{size:11}),r.jsx("span",{children:A.label})]}),r.jsxs("span",{className:"g-cnt",children:[A.items.length," ",A.items.length===1?"unidade":"unidades"]})]}),A.items.map(W=>{var O,Qe,nt,St;const X=R.findIndex(Pt=>Number(Pt.id)===Number(W.id)),S=Number(W.id)===Number(o),B=X===H,ke=pe(W.name),me=bs(W),Me=um[W.unit_type]||W.unit_type||"USF",xe=Number(((O=W.summary)==null?void 0:O.total)||0),G=Number(((Qe=W.summary)==null?void 0:Qe.CRITICAL)||0),ce=Number(((nt=W.summary)==null?void 0:nt.OFFLINE_24H)||0),Te=Number(((St=W.summary)==null?void 0:St.pending_messages)||0);return r.jsxs(tv,{type:"button",role:"option","aria-selected":S,"data-unit-option":W.id,$selected:S,$highlighted:B,onMouseEnter:()=>C(X),onClick:()=>de(W),children:[r.jsxs("div",{className:"u-main",children:[r.jsx("div",{className:"u-title",children:r.jsx("span",{className:"u-name-txt",children:ke})}),r.jsxs("div",{className:"u-sub",children:[r.jsx("span",{children:Me}),W.code&&r.jsxs("span",{children:["· ",W.code]}),!A.label&&me&&r.jsxs("span",{children:["· ",me]})]})]}),r.jsxs("div",{className:"u-right",children:[G>0&&r.jsxs("span",{className:"u-stat u-stat-crit",title:`${G} em estado crítico`,children:["● ",G]}),ce>0&&r.jsxs("span",{className:"u-stat u-stat-off24",title:`${ce} offline há mais de 24h`,children:[r.jsx(qo,{size:10}),ce]}),Te>0&&r.jsxs("span",{className:"u-stat u-stat-msg",title:`${Te} mensagem(ns) pendente(s)`,children:[r.jsx(gs,{size:10}),Te]}),r.jsxs("span",{className:"u-pcs",children:[xe," ",xe===1?"PC":"PCs"]}),r.jsx("span",{className:"u-check","aria-hidden":"true",children:S&&r.jsx(lr,{size:13,strokeWidth:2.4})})]})]},W.id)})]},A.key))}),r.jsxs(rv,{children:[r.jsxs("span",{children:[R.length," de ",e.length," ",e.length===1?"unidade":"unidades"," · ",re.length," ",re.length===1?"bairro":"bairros"]}),r.jsx("span",{children:"↑↓ navegar · Enter abrir · Esc"})]})]})]})}const sv=[{value:"USF",label:"USF — Unidade de Saúde da Família"},{value:"POLICLINICA",label:"Policlínica Municipal"},{value:"CAPS",label:"CAPS — Centro de Atenção Psicossocial"},{value:"UPA",label:"UPA — Unidade de Pronto Atendimento"},{value:"HOSPITAL",label:"Hospital Municipal"},{value:"CEO",label:"CEO — Centro de Especialidades"},{value:"SEDE",label:"Sede Administrativa / Central TI"}],Ju=[{value:"LOBBY",group:"CORP",label:"Recepção Empresarial",desc:"Balcão corporativo, sofá lounge e TV"},{value:"OPEN",group:"CORP",label:"Escritório Corporativo",desc:"Ilhas de trabalho, vidro e multifuncional"},{value:"EXEC",group:"CORP",label:"Gabinete / Diretoria",desc:"Mesa executiva em L, lounge e credenza"},{value:"MEET",group:"CORP",label:"Sala de Reuniões",desc:'Mesa de conferência, TV 75" e café'},{value:"TI",group:"CORP",label:"Sala Técnica / TI",desc:"Rack de servidores 42U e piso técnico"},{value:"REC",group:"CLINIC",label:"Recepção Clínica",desc:"Balcão em L, longarina e triagem"},{value:"CONS",group:"CLINIC",label:"Consultório",desc:"Maca clínica, pia e biombo"},{value:"FARM",group:"CLINIC",label:"Farmácia / Vacina",desc:"Estantes médicas e câmara fria"},{value:"ADM",group:"CLINIC",label:"Admin / Enfermagem",desc:"Coordenação e apoio assistencial"}],iv=[{value:1,label:"1º Andar (Térreo)"},{value:2,label:"2º Andar"},{value:3,label:"3º Andar"}];function hm(e,o="SETOR"){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9\s-]/g," ").trim().replace(/\s+/g,"-").replace(/-+/g,"-").slice(0,16)||o}function mm(e,o=""){const i=String((e==null?void 0:e.room_theme)||"").trim().toUpperCase();if(["REC","CONS","FARM","ADM","TI","LOBBY","OPEN","EXEC","MEET"].includes(i))return i;const l=`${(e==null?void 0:e.code)||""} ${(e==null?void 0:e.name)||""}`.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();return l.includes("GABINET")||l.includes("DIRET")||l.includes("SECRET")?"EXEC":l.includes("REUNI")||l.includes("CONFER")||l.includes("AUDIT")?"MEET":l.includes("LOBBY")||l.includes("HALL")||l.includes("PROTOCOL")?"LOBBY":l.includes("TI")||l.includes("CPD")||(e==null?void 0:e.id)===8?"TI":String(o||"").toUpperCase()==="SEDE"?"OPEN":l.includes("REC")||l.includes("ACOLH")||(e==null?void 0:e.id)===1?"REC":l.includes("CONS")||l.includes("MED")||l.includes("PSI")||(e==null?void 0:e.id)===2?"CONS":l.includes("FAR")||l.includes("VAC")||l.includes("LAB")||(e==null?void 0:e.id)===3?"FARM":"ADM"}const av=_.div`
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
`,gm=_.div`
  display: flex;
  gap: 6px;
  padding: 10px 20px 0;
  background: #f8faf8;
  border-bottom: 1px solid #e4e8e3;
  flex-wrap: wrap;
`,ti=_.button`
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
`,ni=_.div`
  display: grid;
  grid-template-columns: ${({$cols:e})=>e||"1fr"};
  gap: 10px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`,jn=_.div`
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
`,Zu=_.label`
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
`,sa=_.div`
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
`,xm=_.button`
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
`;function xv({isOpen:e,initialMode:o="CREATE_UNIT",units:i=[],activeUnit:l=null,targetSector:d=null,machines:p=[],onClose:m,onCreateUnit:g,onUpdateUnit:x,onDeleteUnit:H,onCreateSector:C,onUpdateSector:I,onDeleteSector:L,onApplyCorporateTemplate:J=null,onReorganizeUnitLayout:re=null,defaultFloorLevel:se=1}){var Ze;const[U,V]=w.useState(o),[E,R]=w.useState(!1),[de,Q]=w.useState(""),[he,ie]=w.useState(""),[je,y]=w.useState(""),[Be,ge]=w.useState(!1),[be,F]=w.useState("USF"),[ae,ze]=w.useState(""),[Re,Se]=w.useState(""),[A,W]=w.useState(!0),[X,S]=w.useState(""),B=w.useMemo(()=>{const q=new Set(Wb);for(const Ue of i){const pt=bs(Ue);pt&&q.add(pt)}return[...q].sort((Ue,pt)=>Ue.localeCompare(pt,"pt-BR"))},[i]),[ke,me]=w.useState(""),[Me,xe]=w.useState(""),[G,ce]=w.useState(!1),[Te,O]=w.useState("CONS"),[Qe,nt]=w.useState(1),[St,Pt]=w.useState(!0),[Qt,lt]=w.useState(!0),[Xe,Et]=w.useState(!1),[Ht,Xt]=w.useState(""),[Ut,xn]=w.useState(""),[at,Nn]=w.useState("9"),[Je,Wt]=w.useState("5"),[Mt,cn]=w.useState(""),Jt=w.useMemo(()=>i.filter(q=>Number(q.id)!==Number(l==null?void 0:l.id)),[i,l]),Rt=w.useMemo(()=>((l==null?void 0:l.sectors)||[]).filter(q=>Number(q.id)!==Number(d==null?void 0:d.id)),[l,d]),jt=w.useMemo(()=>d?p.filter(q=>Number(q.sector_id)===Number(d.id)).length:0,[p,d]),qn=Number(((Ze=l==null?void 0:l.summary)==null?void 0:Ze.total)??p.length??0),dr=l==null?void 0:l.id,Rr=d==null?void 0:d.id;if(w.useEffect(()=>{var q,Ue;e&&(V(o),Q(""),R(!1),o==="CREATE_UNIT"?(ie(""),y(""),ge(!1),F("USF"),ze(""),Se(""),W(!0)):o==="EDIT_UNIT"&&l?(ie(pe(l.name||"")),y(l.code||""),ge(!0),F(l.unit_type||"USF"),ze(bs(l)),Se(pe(l.address||""))):o==="DELETE_UNIT"?S((q=Jt[0])!=null&&q.id?String(Jt[0].id):""):o==="CREATE_SECTOR"?(me(""),xe(""),ce(!1),O((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),nt(Math.max(1,Number(se||1))),Pt(!0),lt(!0),Et(!1),Xt(""),xn(""),Nn((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),Wt((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):o==="EDIT_SECTOR"&&d?(me(pe(d.name||"")),xe(d.code||""),ce(!0),O(mm(d,l==null?void 0:l.unit_type)),nt(Math.max(1,Number(d.floor_level||1))),Pt(!1),Et(!1),Xt(String(d.bounds_x??0)),xn(String(d.bounds_z??0)),Nn(String(d.width_3d??9)),Wt(String(d.depth_3d??5))):o==="DELETE_SECTOR"&&cn((Ue=Rt[0])!=null&&Ue.id?String(Rt[0].id):""))},[e,o,dr,Rr]),!e)return null;const zt=q=>{var Ue,pt;Q(""),V(q),q==="CREATE_UNIT"?(ie(""),y(""),ge(!1),F("USF"),ze(""),Se(""),W(!0)):q==="EDIT_UNIT"&&l?(ie(pe(l.name||"")),y(l.code||""),ge(!0),F(l.unit_type||"USF"),ze(bs(l)),Se(pe(l.address||""))):q==="DELETE_UNIT"?S((Ue=Jt[0])!=null&&Ue.id?String(Jt[0].id):""):q==="CREATE_SECTOR"?(me(""),xe(""),ce(!1),O((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),nt(Math.max(1,Number(se||1))),Pt(!0),lt(!0),Et(!1),Xt(""),xn(""),Nn((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),Wt((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):q==="EDIT_SECTOR"&&d?(me(pe(d.name||"")),xe(d.code||""),ce(!0),O(mm(d,l==null?void 0:l.unit_type)),nt(Math.max(1,Number(d.floor_level||1))),Pt(!1),Et(!1),Xt(String(d.bounds_x??0)),xn(String(d.bounds_z??0)),Nn(String(d.width_3d??9)),Wt(String(d.depth_3d??5))):q==="DELETE_SECTOR"&&cn((pt=Rt[0])!=null&&pt.id?String(Rt[0].id):"")},pr=async q=>{q.preventDefault(),Q(""),R(!0);try{U==="CREATE_UNIT"?await g({name:he,code:je,unit_type:be,neighborhood:ae,address:Re,create_default_sectors:A,corporate_template:be==="SEDE"?A:!1}):U==="EDIT_UNIT"&&l?await x(l.id,{name:he,code:je,unit_type:be,neighborhood:ae,address:Re}):U==="DELETE_UNIT"&&l?await H(l.id,{target_unit_id:X?Number(X):void 0}):U==="CREATE_SECTOR"&&l?await C(l.id,{name:ke,code:Me,room_theme:Te,floor_level:Number(Qe||1),auto_size:Qt,...Qt?{}:{width_3d:Number(at||9),depth_3d:Number(Je||5)},...St?{}:{bounds_x:Ht===""?void 0:Number(Ht),bounds_z:Ut===""?void 0:Number(Ut)}}):U==="EDIT_SECTOR"&&d?await I(d.id,{name:ke,code:Me,room_theme:Te,floor_level:Number(Qe||1),width_3d:Number(at||9),depth_3d:Number(Je||5),bounds_x:Ht===""?void 0:Number(Ht),bounds_z:Ut===""?void 0:Number(Ut)}):U==="DELETE_SECTOR"&&d&&await L(d.id,{target_sector_id:Mt?Number(Mt):void 0}),m()}catch(Ue){Q((Ue==null?void 0:Ue.message)||"Não foi possível concluir a operação.")}finally{R(!1)}},Ir=U==="EDIT_SECTOR"||U==="DELETE_SECTOR",Ar={CREATE_UNIT:"Cadastrar Nova Unidade de Saúde",EDIT_UNIT:`Editar Unidade — ${pe((l==null?void 0:l.name)||"")}`,DELETE_UNIT:`Excluir Unidade — ${pe((l==null?void 0:l.name)||"")}`,CREATE_SECTOR:`Novo Setor em ${pe((l==null?void 0:l.name)||"Unidade")}`,EDIT_SECTOR:`Editar Setor — ${pe((d==null?void 0:d.name)||"")}`,DELETE_SECTOR:`Excluir Setor — ${pe((d==null?void 0:d.name)||"")}`}[U];return r.jsx(av,{onClick:()=>!E&&m(),children:r.jsxs(lv,{onClick:q=>q.stopPropagation(),role:"dialog","aria-modal":"true",children:[r.jsxs(cv,{children:[r.jsxs("div",{children:[r.jsxs("div",{className:"m-kicker",children:["ESTRUTURA DA REDE // ",l?pe(l.code):"RMM"]}),r.jsx("div",{className:"m-title",children:Ar})]}),r.jsx(uv,{type:"button",onClick:()=>!E&&m(),title:"Fechar",children:"✕"})]}),Ir?r.jsxs(gm,{children:[r.jsx(ti,{type:"button",$active:U==="EDIT_SECTOR",onClick:()=>zt("EDIT_SECTOR"),children:"Editar Setor"}),r.jsx(ti,{type:"button",$danger:!0,$active:U==="DELETE_SECTOR",onClick:()=>zt("DELETE_SECTOR"),children:"Excluir Setor"})]}):r.jsxs(gm,{children:[r.jsx(ti,{type:"button",$active:U==="CREATE_UNIT",onClick:()=>zt("CREATE_UNIT"),children:"+ Nova Unidade"}),l&&r.jsxs(r.Fragment,{children:[r.jsx(ti,{type:"button",$active:U==="CREATE_SECTOR",onClick:()=>zt("CREATE_SECTOR"),children:"+ Novo Setor"}),r.jsx(ti,{type:"button",$active:U==="EDIT_UNIT",onClick:()=>zt("EDIT_UNIT"),children:"Editar Unidade"}),r.jsx(ti,{type:"button",$danger:!0,$active:U==="DELETE_UNIT",onClick:()=>zt("DELETE_UNIT"),children:"Excluir Unidade"})]})]}),r.jsxs(dv,{onSubmit:pr,children:[de&&r.jsx(sa,{$tone:"danger",children:de}),(U==="CREATE_UNIT"||U==="EDIT_UNIT")&&r.jsxs(r.Fragment,{children:[r.jsxs(ni,{$cols:"2fr 1fr",children:[r.jsxs(jn,{children:[r.jsx("label",{children:"Nome da Unidade de Saúde *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: USF Camela / UPA Ipojuca",value:he,onChange:q=>{const Ue=q.target.value;ie(Ue),!Be&&U==="CREATE_UNIT"&&y(hm(Ue,"UNI"))}})]}),r.jsxs(jn,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única"})]}),r.jsx("input",{type:"text",placeholder:"Ex: USF-CAM",value:je,onChange:q=>{ge(!0),y(q.target.value.toUpperCase())}})]})]}),r.jsxs(ni,{$cols:"1fr 1fr",children:[r.jsxs(jn,{children:[r.jsx("label",{children:"Tipo de Estabelecimento"}),r.jsx("select",{value:be,onChange:q=>F(q.target.value),children:sv.map(q=>r.jsx("option",{value:q.value,children:q.label},q.value))})]}),r.jsxs(jn,{children:[r.jsxs("label",{children:["Bairro / Distrito",r.jsx("span",{className:"hint",children:"Filtro da navbar"})]}),r.jsx("input",{type:"text",list:"rmm-ipojuca-neighborhoods",placeholder:"Ex: Camela, Nossa Senhora do Ó...",value:ae,onChange:q=>ze(q.target.value)}),r.jsx("datalist",{id:"rmm-ipojuca-neighborhoods",children:B.map(q=>r.jsx("option",{value:q},q))})]})]}),r.jsxs(jn,{children:[r.jsx("label",{children:"Endereço / Referência"}),r.jsx("input",{type:"text",placeholder:"Ex: Av. Principal, próximo à praça central",value:Re,onChange:q=>Se(q.target.value)})]}),U==="CREATE_UNIT"&&r.jsxs(Zu,{children:[r.jsx("input",{type:"checkbox",checked:A,onChange:q=>W(q.target.checked)}),r.jsx("span",{children:be==="SEDE"?"Gerar planta empresarial pronta (2 andares · 8 salas corporativas: Recepção, Regulação, Vigilância, TI, Gabinete, Reuniões, Financeiro e RH)":"Criar planta inicial com 4 setores padrão (Recepção, Consultório, Farmácia e Adm)"})]}),U==="EDIT_UNIT"&&l&&J&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(45, 106, 79, 0.25)",background:"rgba(45, 106, 79, 0.05)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Edifício Empresarial (2 andares):"})," configura esta unidade como"," ",r.jsx("code",{children:"SEDE"})," e adiciona salas corporativas no 1º e 2º andar preservando setores que já possuem PCs."]}),r.jsx("button",{type:"button",disabled:E,onClick:async()=>{R(!0),Q("");try{await J(l.id),m()}catch(q){Q((q==null?void 0:q.message)||"Falha ao aplicar planta empresarial.")}finally{R(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #2D6A4F",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Aplicar planta 2 andares"})]}),U==="EDIT_UNIT"&&l&&(l.sectors||[]).length>=2&&re&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(51, 65, 85, 0.22)",background:"rgba(51, 65, 85, 0.04)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Balancear corredores da planta:"})," redistribui automaticamente as"," ",(l.sectors||[]).length," salas em corredores simétricos (com galeria de ligação em 1ª Pessoa), preservando todos os computadores e nomes."]}),r.jsx("button",{type:"button",disabled:E,"data-modal-reorganize":"true",onClick:async()=>{R(!0),Q("");try{await re(l.id),m()}catch(q){Q((q==null?void 0:q.message)||"Falha ao reorganizar corredores da planta.")}finally{R(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #334155",background:"#FFFFFF",color:"#242925",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Reorganizar corredores"})]})]}),U==="DELETE_UNIT"&&l&&r.jsxs(r.Fragment,{children:[Jt.length===0?r.jsxs(sa,{$tone:"danger",children:["Esta é a única unidade ativa no painel. Crie outra unidade antes de excluir"," ",r.jsx("strong",{children:pe(l.name)}),"."]}):r.jsxs(sa,{$tone:"warning",children:["A unidade ",r.jsx("strong",{children:pe(l.name)})," possui"," ",r.jsxs("strong",{children:[(l.sectors||[]).length," setor(es)"]})," e"," ",r.jsxs("strong",{children:[qn," computador(es)"]})," vinculados. Esta ação remove permanentemente a unidade e todos os seus setores."]}),Jt.length>0&&qn>0&&r.jsxs(jn,{children:[r.jsx("label",{children:"Realocar computadores existentes para qual unidade?"}),r.jsx("select",{value:X,onChange:q=>S(q.target.value),required:!0,children:Jt.map(q=>r.jsxs("option",{value:q.id,children:["[",q.code,"] ",pe(q.name)]},q.id))})]})]}),(U==="CREATE_SECTOR"||U==="EDIT_SECTOR")&&r.jsxs(r.Fragment,{children:[r.jsxs(ni,{$cols:"2fr 1fr",children:[r.jsxs(jn,{children:[r.jsx("label",{children:"Nome do Setor *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: Sala de Vacina, Consultório 02, CPD",value:ke,onChange:q=>{const Ue=q.target.value;me(Ue),!G&&U==="CREATE_SECTOR"&&xe(hm(Ue,"SETOR"))}})]}),r.jsxs(jn,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única na unidade"})]}),r.jsx("input",{type:"text",placeholder:"Ex: VAC-01",value:Me,onChange:q=>{ce(!0),xe(q.target.value.toUpperCase())}})]})]}),r.jsx(ni,{$cols:"1fr",children:r.jsxs(jn,{children:[r.jsxs("label",{children:["Pavimento (Andar)",r.jsx("span",{className:"hint",children:"Permite prédios empresariais de 2+ andares"})]}),r.jsx("select",{value:Qe,onChange:q=>nt(Number(q.target.value)),children:iv.map(q=>r.jsx("option",{value:q.value,children:q.label},q.value))})]})}),r.jsxs(jn,{children:[r.jsxs("label",{children:["Estilo do Ambiente & Mobiliário 3D",r.jsx("span",{className:"hint",children:"Salas empresariais ou clínicas"})]}),r.jsx(pv,{children:((l==null?void 0:l.unit_type)==="SEDE"?Ju:[...Ju.filter(q=>q.group==="CLINIC"),...Ju.filter(q=>q.group==="CORP")]).map(q=>r.jsxs(fv,{type:"button",$selected:Te===q.value,onClick:()=>O(q.value),children:[r.jsx("div",{className:"t-code",children:q.value}),r.jsx("div",{className:"t-name",children:q.label}),r.jsx("div",{className:"t-desc",children:q.desc})]},q.value))})]}),r.jsx(mv,{type:"button",onClick:()=>Et(q=>!q),children:Xe?"▾ Ocultar layout e medidas 3D":"▸ Layout e medidas 3D (Avançado)"}),Xe&&r.jsxs(hv,{children:[U==="CREATE_SECTOR"&&r.jsxs(Zu,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:St,onChange:q=>Pt(q.target.checked)}),r.jsx("span",{children:"Posicionar automaticamente no próximo espaço livre da planta (sem colisão)"})]}),U==="CREATE_SECTOR"&&r.jsxs(Zu,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:Qt,onChange:q=>lt(q.target.checked)}),r.jsx("span",{children:"Tamanho automático — a sala assume a medida predominante da unidade e encaixa na malha existente"})]}),r.jsxs(ni,{$cols:"repeat(2, 1fr)",children:[r.jsxs(jn,{children:[r.jsx("label",{children:"Largura da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"4",max:"24",value:at,disabled:U==="CREATE_SECTOR"&&Qt,onChange:q=>Nn(q.target.value)})]}),r.jsxs(jn,{children:[r.jsx("label",{children:"Profundidade da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"3.5",max:"16",value:Je,disabled:U==="CREATE_SECTOR"&&Qt,onChange:q=>Wt(q.target.value)})]})]}),(!St||U==="EDIT_SECTOR")&&r.jsxs(ni,{$cols:"repeat(2, 1fr)",children:[r.jsxs(jn,{children:[r.jsx("label",{children:"Posição X Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:Ht,placeholder:"-4.5, 4.5, 13.5...",onChange:q=>Xt(q.target.value)})]}),r.jsxs(jn,{children:[r.jsx("label",{children:"Posição Z Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:Ut,placeholder:"-3.5 (Norte) ou 3.5 (Sul)",onChange:q=>xn(q.target.value)})]})]})]})]}),U==="DELETE_SECTOR"&&d&&r.jsxs(r.Fragment,{children:[Rt.length===0&&jt>0?r.jsxs(sa,{$tone:"danger",children:["O setor ",r.jsx("strong",{children:pe(d.name)})," é o único setor desta unidade e contém ",r.jsxs("strong",{children:[jt," computador(es)"]}),". Crie outro setor antes de excluí-lo para permitir a transferência."]}):r.jsxs(sa,{$tone:"warning",children:["Confirma a exclusão do setor"," ",r.jsx("strong",{children:pe(d.name)})," (",d.code,") da unidade ",r.jsx("strong",{children:pe((l==null?void 0:l.name)||"")}),"?",jt>0?` Os ${jt} computador(es) alocados serão transferidos para o setor selecionado abaixo.`:" Este setor não possui computadores alocados."]}),Rt.length>0&&jt>0&&r.jsxs(jn,{children:[r.jsx("label",{children:"Transferir computadores deste setor para:"}),r.jsx("select",{value:Mt,onChange:q=>cn(q.target.value),required:!0,children:Rt.map(q=>r.jsxs("option",{value:q.id,children:["[",q.code,"] ",pe(q.name)]},q.id))})]})]}),r.jsxs(gv,{children:[r.jsx(xm,{type:"button",onClick:()=>!E&&m(),disabled:E,children:"Cancelar"}),r.jsx(xm,{type:"submit",$variant:U==="DELETE_UNIT"||U==="DELETE_SECTOR"?"danger":"primary",disabled:E||U==="DELETE_UNIT"&&Jt.length===0||U==="DELETE_SECTOR"&&Rt.length===0&&jt>0,children:E?"Processando...":U==="CREATE_UNIT"?"Criar Unidade":U==="EDIT_UNIT"?"Salvar Unidade":U==="DELETE_UNIT"?"Confirmar Exclusão da Unidade":U==="CREATE_SECTOR"?"Criar Setor 3D":U==="EDIT_SECTOR"?"Salvar Setor":"Confirmar Exclusão do Setor"})]})]})]})})}const Rl=.38,ym=.35,bg=1.24,yv=.18,bv=3.25;function Cr(e){const o=Math.round(Number((e==null?void 0:e.floor_level)||1));return!Number.isFinite(o)||o<1?1:Math.min(5,o)}function vg(e=1){return(Math.max(1,Math.round(Number(e||1))||1)-1)*bv}function ri(e=[]){const o=new Set;for(const i of e)o.add(Cr(i));return o.size===0?[1]:Array.from(o).sort((i,l)=>i-l)}function wg(e){const o=Number(e.bounds_x||0),i=Number(e.bounds_z||0),l=Number(e.width_3d||9),d=Number(e.depth_3d||5),p=l/2,m=d/2,g=Cr(e);return{id:Number(e.id),name:e.name||e.code||`Setor ${e.id}`,roomTheme:String(e.room_theme||"").trim().toUpperCase(),floorLevel:g,floorY:vg(g),bx:o,bz:i,w:l,d,hw:p,hd:m,x0:o-p,x1:o+p,z0:i-m,z1:i+m}}function ha(e,o,i,l){return Math.min(o,l)-Math.max(e,i)}function ed(e,o,i=[]){const l=i.map(([m,g])=>[Math.max(e,m),Math.min(o,g)]).filter(([m,g])=>g-m>.04).sort((m,g)=>m[0]-g[0]),d=[];let p=e;for(const[m,g]of l)m-p>.04&&d.push([p,m]),p=Math.max(p,g);return o-p>.04&&d.push([p,o]),d}function Sg(e=[],o=1){var V;if(!e.length)return{boxes:[],neighborsBySector:new Map,horizontalBands:[],transversalBands:[],corridorBands:[],doors:[],doorBySector:new Map,hasLayoutWarning:!1,layoutWarningReason:""};const i=e.map(wg),l=((V=i[0])==null?void 0:V.floorLevel)||Number(o||1),d=new Map;for(const E of i){let R=!1,de=!1,Q=!1,he=!1;for(const ie of i)ie.id!==E.id&&(ha(E.x0,E.x1,ie.x0,ie.x1)>ym&&(Math.abs(ie.z1-E.z0)<Rl&&(R=!0),Math.abs(ie.z0-E.z1)<Rl&&(de=!0)),ha(E.z0,E.z1,ie.z0,ie.z1)>ym&&(Math.abs(ie.x1-E.x0)<Rl&&(Q=!0),Math.abs(ie.x0-E.x1)<Rl&&(he=!0)));d.set(E.id,{north:R,south:de,west:Q,east:he})}const p=[...i].sort((E,R)=>E.bz-R.bz||E.bx-R.bx),m=[];for(const E of p){let R=m.find(de=>Math.abs(de.bz-E.bz)<.45);R||(R={bz:E.bz,z0:E.z0,z1:E.z1,x0:E.x0,x1:E.x1,boxes:[]},m.push(R)),R.boxes.push(E),R.z0=Math.min(R.z0,E.z0),R.z1=Math.max(R.z1,E.z1),R.x0=Math.min(R.x0,E.x0),R.x1=Math.max(R.x1,E.x1)}m.sort((E,R)=>E.z0-R.z0);const g=i.reduce((E,R)=>Math.min(E,R.x0),1/0),x=[];for(let E=0;E<m.length-1;E+=1){const R=m[E],de=m[E+1],Q=de.z0-R.z1;Q>=.8&&x.push({kind:"horizontal",x0:Math.min(R.x0,de.x0),x1:Math.max(R.x1,de.x1),z0:R.z1,z1:de.z0,width:Q,isOpenNorthEdge:!1,isOpenSouthEdge:!1})}const H=x.length>0?Math.min(2.8,Math.max(1.8,x[0].width)):i.some(E=>E.w>=10)?2.2:2;if(m.length>=2)for(let E=0;E<m.length;E+=1){const R=m[E];if(x.some(ie=>Math.abs(R.z0-ie.z1)<.55||Math.abs(R.z1-ie.z0)<.55))continue;const Q=E>0&&Math.abs(R.z0-m[E-1].z1)<.55,he=E<m.length-1&&Math.abs(m[E+1].z0-R.z1)<.55;Q&&!he?x.push({kind:"horizontal",x0:Math.min(g,R.x0),x1:R.x1,z0:R.z1,z1:R.z1+H,width:H,isOpenNorthEdge:!1,isOpenSouthEdge:!0}):he&&!Q&&x.push({kind:"horizontal",x0:Math.min(g,R.x0),x1:R.x1,z0:R.z0-H,z1:R.z0,width:H,isOpenNorthEdge:!0,isOpenSouthEdge:!1})}x.sort((E,R)=>E.z0-R.z0),x.forEach((E,R)=>{E.index=R,x.length===1?E.label=l>1?`Corredor ${l}º Andar`:"Corredor Central":E.label=l>1?`Corredor ${R+1} (${l}º Andar)`:`Corredor ${R+1}`});const C=i.some(E=>{const R=d.get(E.id);return(R==null?void 0:R.north)&&(R==null?void 0:R.south)}),I=[];if(x.length>=2||x.length>=1&&C){const E=Math.min(2.5,Math.max(2,H));for(const Q of x)Q.x0=Math.min(Q.x0,g);let R=Math.min(...x.map(Q=>Q.z0)),de=Math.max(...x.map(Q=>Q.z1));if(C)for(const Q of i){const he=d.get(Q.id);he!=null&&he.north&&(he!=null&&he.south)&&(R=Math.min(R,Q.z0),de=Math.max(de,Q.z1))}I.push({kind:"transversal",index:0,label:l>1?`Galeria de Circulação (${l}º Andar)`:"Galeria de Circulação",x0:g-E,x1:g,z0:R,z1:de,width:E})}const L=[...x,...I],J=[],re=new Map;for(const E of i){const R=d.get(E.id)||{north:!1,south:!1,west:!1};let de=null;for(const Q of x)if(!(ha(E.x0,E.x1,Q.x0,Q.x1)<.5)){if(!R.south){const he=Math.abs(E.z1-Q.z0);he<.6&&(!de||he<de.distance)&&(de={distance:he,side:"north",wallSide:"south",x:(E.x0+E.x1)/2,z:E.z1,corridorIndex:Q.index})}if(!R.north){const he=Math.abs(E.z0-Q.z1);he<.6&&(!de||he<de.distance)&&(de={distance:he,side:"south",wallSide:"north",x:(E.x0+E.x1)/2,z:E.z0,corridorIndex:Q.index})}}if(!de&&!R.west&&I.length>0){const Q=I[0];Math.abs(E.x0-Q.x1)<.6&&ha(E.z0,E.z1,Q.z0,Q.z1)>bg&&(de={distance:Math.abs(E.x0-Q.x1),side:"east",wallSide:"west",x:E.x0,z:(E.z0+E.z1)/2,corridorIndex:-1})}if(de){const Q={id:E.id,x:de.x,z:de.z,side:de.side,wallSide:de.wallSide,corridorIndex:de.corridorIndex};J.push(Q),re.set(E.id,Q)}}let se=!1,U="";if(C)se=!0,U="Há salas empilhadas sem corredor entre elas neste pavimento.";else if(i.length>=2&&J.length<i.length)se=!0,U="Algumas salas estão sem acesso direto a um corredor.";else if(i.length>=4)for(const E of x){const R=J.filter(Q=>Q.corridorIndex===E.index&&Q.wallSide==="south").length,de=J.filter(Q=>Q.corridorIndex===E.index&&Q.wallSide==="north").length;if(Math.abs(R-de)>=2){se=!0,U="Os lados do corredor estão desbalanceados neste pavimento.";break}}return{boxes:i,neighborsBySector:d,horizontalBands:x,transversalBands:I,corridorBands:L,doors:J,doorBySector:re,hasLayoutWarning:se,layoutWarningReason:U}}function Ew(e=[],o=null,i=null,l=1){const d=Math.max(1,Math.round(Number(l||1))||1),p=e.filter(y=>Cr(y)===d),m=p.length>0?p:e,g=vg(d),x=Sg(m,d),{boxes:H,horizontalBands:C,transversalBands:I,corridorBands:L,doors:J,doorBySector:re}=x,se=[],U=new Map,V=yv/2,E=bg/2,R=(y,Be,ge,be)=>{Be-y>.04&&be-ge>.04&&se.push({minX:y,maxX:Be,minZ:ge,maxZ:be})};for(const y of H){const Be=re.get(y.id)||null,ge=(Be==null?void 0:Be.wallSide)||null,be=ge==="south",F=ge==="north",ae=ge==="west";if(F){const X=Be.x;R(y.x0,X-E,y.z0-V,y.z0+V),R(X+E,y.x1,y.z0-V,y.z0+V)}else R(y.x0,y.x1,y.z0-V,y.z0+V);if(be){const X=Be.x;R(y.x0,X-E,y.z1-V,y.z1+V),R(X+E,y.x1,y.z1-V,y.z1+V)}else R(y.x0,y.x1,y.z1-V,y.z1+V);if(ae){const X=Be.z;R(y.x0-V,y.x0+V,y.z0,X-E),R(y.x0-V,y.x0+V,X+E,y.z1)}else R(y.x0-V,y.x0+V,y.z0,y.z1);R(y.x1-V,y.x1+V,y.z0,y.z1);const ze=y.roomTheme==="MEET";let Re=y.bx,Se=y.bz,A=y.bx,W=y.bz;ae?(Re=y.x0+Math.min(1.02,y.w*.2),Se=y.bz,A=y.bx+y.w*.25,W=y.bz):F?(Re=Be?Be.x:y.bx,Se=y.z0+Math.min(1.02,y.d*.22),A=ze?y.bx:Re,W=y.bz+y.d*.28):(Re=Be?Be.x:y.bx,Se=y.z1-Math.min(1.02,y.d*.22),A=ze?y.bx:Re,W=y.bz-y.d*.28),U.set(y.id,{sectorId:y.id,name:y.name,floorLevel:y.floorLevel,floorY:y.floorY,doorWallSide:ge,entry:[Re,y.floorY+1.62,Se],lookAt:[A,y.floorY+1.32,W],box:y})}const de=I[0]||null;for(const y of C){!!de&&Math.abs(y.x0-de.x1)<.45&&ha(y.z0,y.z1,de.z0,de.z1)>.6||R(y.x0-V,y.x0+V,y.z0,y.z1),R(y.x1-V,y.x1+V,y.z0,y.z1);const ge=H.filter(F=>Math.abs(F.z1-y.z0)<.45).map(F=>[F.x0,F.x1]);for(const[F,ae]of ed(y.x0,y.x1,ge))R(F,ae,y.z0-V,y.z0+V);const be=H.filter(F=>Math.abs(F.z0-y.z1)<.45).map(F=>[F.x0,F.x1]);for(const[F,ae]of ed(y.x0,y.x1,be))R(F,ae,y.z1-V,y.z1+V)}for(const y of I){R(y.x0-V,y.x0+V,y.z0,y.z1),R(y.x0,y.x1,y.z0-V,y.z0+V),R(y.x0,y.x1,y.z1-V,y.z1+V);const Be=[...C.filter(ge=>Math.abs(ge.x0-y.x1)<.45).map(ge=>[ge.z0,ge.z1]),...H.filter(ge=>Math.abs(ge.x0-y.x1)<.45).map(ge=>[ge.z0,ge.z1])];for(const[ge,be]of ed(y.z0,y.z1,Be))R(y.x1-V,y.x1+V,ge,be)}let Q=1/0,he=-1/0,ie=1/0,je=-1/0;for(const y of H)Q=Math.min(Q,y.x0),he=Math.max(he,y.x1),ie=Math.min(ie,y.z0),je=Math.max(je,y.z1);for(const y of L)Q=Math.min(Q,y.x0),he=Math.max(he,y.x1),ie=Math.min(ie,y.z0),je=Math.max(je,y.z1);return Number.isFinite(Q)||(Q=-9,he=9,ie=-6,je=6),{floorLevel:d,baseY:g,topology:x,horizontalBands:C,transversalBands:I,corridorBands:L,doors:J,wallColliders:se,roomEntries:U,roomBoxes:H,walkBounds:{minX:Q+.32,maxX:he-.32,minZ:ie+.32,maxZ:je-.32}}}function Cw(e,o,i=[],l=[],d=null){const p=d!=null?i.filter(m=>Cr(m)===Number(d)):i;for(const m of p){const g=wg(m);if(e>=g.x0&&e<=g.x1&&o>=g.z0&&o<=g.z1)return{type:"SECTOR",sectorId:g.id,name:g.name,floorLevel:g.floorLevel}}for(const m of l)if(e>=m.x0&&e<=m.x1&&o>=m.z0&&o<=m.z1)return{type:"CORRIDOR",sectorId:null,name:m.label||(d&&Number(d)>1?`Corredor ${d}º Andar`:"Corredor Central"),floorLevel:Number(d||1)};return{type:"EXTERIOR",sectorId:null,name:"Área Externa",floorLevel:Number(d||1)}}const vv=js(()=>Ss(()=>import("./DigitalTwin3D-01nYMLFu.js"),__vite__mapDeps([0,1])).then(e=>({default:e.DigitalTwin3D}))),wv=js(()=>Ss(()=>import("./ModelShowcase-k3eBhwLv.js"),__vite__mapDeps([2,1]))),Sv=js(()=>Ss(()=>import("./InventoryView-XsOK9oGc.js"),[]).then(e=>({default:e.InventoryView}))),jv=js(()=>Ss(()=>import("./MonitoringAuditView-D7rkTE37.js"),__vite__mapDeps([3,4])).then(e=>({default:e.MonitoringAuditView}))),kv=js(()=>Ss(()=>import("./SettingsView-ukTtGh5L.js"),__vite__mapDeps([5,4])).then(e=>({default:e.SettingsView}))),Nv=js(()=>Ss(()=>import("./NetworkOverviewView-BAnIg0VW.js"),[]).then(e=>({default:e.NetworkOverviewView}))),_v=js(()=>Ss(()=>import("./MessagesInboxView-BIuhS7E4.js"),[])),bm={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão"};function kd(e){return String(e||"Operador").replace(/\s*\((Admin\s*N2|Suporte\s*N1|Tech\s*N1|Gest[aã]o|Viewer)\)\s*$/i,"").trim()}function vm(e){const o=kd(e).split(/\s+/).filter(Boolean);return o.length===0?"TI":o.length===1?o[0].slice(0,2).toUpperCase():`${o[0][0]}${o[o.length-1][0]}`.toUpperCase()}const Ev=_.div`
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
`,oi=_.button`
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
`,wm=_.div`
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
`,td=_.span`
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
`;const ia=_.button`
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
`,Nr=_.button`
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
`,aa=_.button`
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
`,hs=_.span`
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
`,nd=_.button`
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
`,kn=_.button`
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
`,rd=_.section`
  padding: 14px 16px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};

  &:last-child {
    border-bottom: none;
  }
`,od=_.div`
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
`,sd=_.button`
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
`,la=_.button`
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
`,Sm=_.p`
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
`,Nd=_.div`
  position: fixed;
  inset: 0;
  background: ${({theme:e})=>e.colors.bgCanvas};
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,jm=86400;function id(e,o){if(!e)return{isInactive24h:!1,mode:null,seconds:0};const i=e.health_status==="OFFLINE",l=e.last_seen_at?Math.max(0,Math.floor((o-new Date(e.last_seen_at).getTime())/1e3)):0,d=Math.max(0,Math.floor(Number(e.idle_seconds||0)));return i&&l>=jm?{isInactive24h:!0,mode:"OFFLINE",seconds:l}:!i&&d>=jm?{isInactive24h:!0,mode:"IDLE",seconds:d}:{isInactive24h:!1,mode:null,seconds:i?l:d}}function si(e){const o=Math.max(0,Math.floor(Number(e||0)));if(o<60)return`${o}s`;const i=Math.floor(o/60);if(i<60)return`${i}m`;const l=Math.floor(i/60);return l<24?`${l}h ${i%60}m`:`${Math.floor(l/24)}d ${l%24}h`}const _d="rmm.authToken";function km(){try{return window.sessionStorage.getItem(_d)||null}catch{return null}}function ad(e){try{e?window.sessionStorage.setItem(_d,e):window.sessionStorage.removeItem(_d)}catch{}}function dw(){const e=w.useMemo(()=>{const o=new URLSearchParams(window.location.search);return o.get("showcase")!=="1"?null:{angle:o.get("angle")||"iso"}},[]);return e?r.jsxs(Ll,{theme:ue,children:[r.jsx(Ol,{}),r.jsx(w.Suspense,{fallback:r.jsx(Nd,{children:"Carregando cena de homologação 3D..."}),children:r.jsx(wv,{angle:e.angle})})]}):r.jsx(pw,{})}function pw(){var _o,ka,Es,Cs,Eo,ts,Si,Na,_a,Ea,$s;const[e,o]=w.useState({token:null,user:null,checking:!0}),[i,l]=w.useState(""),[d,p]=w.useState({open:!1,busy:!1,resultMsg:""}),[m,g]=w.useState([]),[x,H]=w.useState(1),[C,I]=w.useState([]),[L,J]=w.useState("MAP"),[re,se]=w.useState(null),[U,V]=w.useState(null),[E,R]=w.useState(null),[de,Q]=w.useState(null),[he,ie]=w.useState(null),[je,y]=w.useState(null),[Be,ge]=w.useState(null),[be,F]=w.useState(null),[ae,ze]=w.useState(null),[Re,Se]=w.useState(null),[A,W]=w.useState([]),[X,S]=w.useState([]),[B,ke]=w.useState([]),[me,Me]=w.useState(!1),[xe,G]=w.useState("ISO"),[ce,Te]=w.useState("ALL"),[O,Qe]=w.useState(0),nt=w.useRef(xe);nt.current=xe;const[St,Pt]=w.useState(()=>{var h;try{const P=window.localStorage.getItem("rmm.twinQuality");if(P==="FAST"||P==="BALANCED"||P==="HIGH")return P;const v=Number(((h=window.navigator)==null?void 0:h.hardwareConcurrency)||8);return v<=2?"FAST":v<=4?"BALANCED":"HIGH"}catch{return"BALANCED"}}),[Qt,lt]=w.useState(()=>{try{return window.localStorage.getItem("pulso_rmm_map_label_mode")==="HOST"?"HOST":"USER"}catch{return"USER"}}),Xe=w.useCallback(h=>{const P=h==="HOST"?"HOST":"USER";lt(P);try{window.localStorage.setItem("pulso_rmm_map_label_mode",P)}catch{}},[]),[Et,Ht]=w.useState("ALL"),[Xt,Ut]=w.useState(null),[xn,at]=w.useState(0),[Nn,Je]=w.useState(0),[Wt,Mt]=w.useState([]),[cn,Jt]=w.useState([]),[Rt,jt]=w.useState(0),[qn,dr]=w.useState(0),[Rr,zt]=w.useState(0),[pr,Ir]=w.useState(0),[Ar,Ze]=w.useState(null),[q,Ue]=w.useState("TARIFF"),[pt,Ko]=w.useState({}),[Kr,Yr]=w.useState(null),[Mn,zn]=w.useState(null),[Tr,Ln]=w.useState(null),[Pr,Qr]=w.useState(null),[Kn,yt]=w.useState(null),[yn,dt]=w.useState(!1),[fr,Yn]=w.useState(()=>{try{return window.innerWidth>1023}catch{return!0}}),[Zt,hr]=w.useState(()=>{try{const h=window.localStorage.getItem("rmm.topControlsCollapsed");return h==="0"||h==="1"?h==="1":window.innerWidth<=767}catch{return!1}}),[Mr,ct]=w.useState(""),[un,K]=w.useState(()=>{try{const h=window.localStorage.getItem("rmm.dockCollapsed");return h==="0"||h==="1"?h==="1":window.innerWidth<=1023||window.innerHeight<=640}catch{return!1}}),[bo,zr]=w.useState(()=>{try{const h=window.localStorage.getItem("rmm.leftRailCollapsed");return h==="0"||h==="1"?h==="1":window.innerWidth<=1366}catch{return!1}}),Yo=w.useRef(x),On=w.useRef(be),en=w.useRef(null);w.useEffect(()=>{Yo.current=x},[x]),w.useEffect(()=>{On.current=be},[be]),w.useEffect(()=>{var h;en.current=(h=Re==null?void 0:Re.machine)!=null&&h.id?Number(Re.machine.id):null},[(_o=Re==null?void 0:Re.machine)==null?void 0:_o.id]);const[Fn,Qn]=w.useState(()=>{try{return window.localStorage.getItem("rmm.neighborhoodFilter")||"ALL"}catch{return"ALL"}});w.useEffect(()=>{try{window.localStorage.setItem("rmm.neighborhoodFilter",Fn||"ALL")}catch{}},[Fn]),w.useEffect(()=>{try{window.localStorage.setItem("rmm.dockCollapsed",un?"1":"0")}catch{}},[un]),w.useEffect(()=>{try{window.localStorage.setItem("rmm.topControlsCollapsed",Zt?"1":"0")}catch{}},[Zt]),w.useEffect(()=>{try{window.localStorage.setItem("rmm.leftRailCollapsed",bo?"1":"0")}catch{}},[bo]);const[et,Dn]=w.useState(Date.now()),[Qo,ks]=w.useState(()=>Date.now()),[Xn,Xo]=w.useState({furniture:!0,labels:!0}),[Jn,Xr]=w.useState({isOpen:!1,mode:"CREATE_UNIT",targetSector:null}),Ct=w.useCallback((h="")=>{const P=km();P&&Ie.logout(P),ad(null),o({token:null,user:null,checking:!1}),Me(!1),g([]),I([]),J("MAP"),Se(null),W([]),ke([]),l(h)},[]),vo=w.useCallback(async()=>{if(e.token)try{await Ie.downloadAgentInstaller(e.token)}catch(h){(h==null?void 0:h.status)===401&&Ct("Sua sessão expirou. Faça login novamente.")}},[e.token,Ct]),dn=w.useCallback(async(h,P)=>{const v=await Ie.login(h,P);return ad(v.token),l(""),o({token:v.token,user:v.user,checking:!1}),v},[]);w.useEffect(()=>{const h=km();if(!h){o({token:null,user:null,checking:!1});return}Ie.getMe(h).then(P=>{o({token:h,user:P.user,checking:!1})}).catch(()=>{ad(null),o({token:null,user:null,checking:!1})})},[]);const Bn=((ka=e.user)==null?void 0:ka.role)==="ADMIN_N2"||((Es=e.user)==null?void 0:Es.role)==="TECH_N1",mr=(h,P=null)=>{Xr({isOpen:!0,mode:h,targetSector:P})},yi=()=>{Xr(h=>({...h,isOpen:!1}))};w.useEffect(()=>{const h=setInterval(()=>Dn(Date.now()),1e3),P=setInterval(()=>ks(Date.now()),3e4);return()=>{clearInterval(h),clearInterval(P)}},[]);const Jr=h=>{Xo(P=>({...P,[h]:!P[h]}))},ot=w.useCallback(async(h,P,v)=>{var M;try{const[Y,ye,ve,tr,It,At,Fr]=await Promise.all([Ie.getUnits(h),Ie.getMachines(h),Ie.getTaskCatalog(h),Ie.getAlerts(h),Ie.getNetworkDevices(h).catch(()=>({devices:[],open_alerts:[]})),Ie.getEnergyOverview(h,{days:30}).catch(()=>null),Ie.getHealthThresholds(h).catch(()=>null)]),Rs=ye.machines||[],Is=Rs.filter(yr=>Number(yr.unit_id)===Number(P));if(g(Y.units||[]),I(Rs),S(ve.tasks||[]),ke(tr.alerts||[]),Mt(It.devices||[]),Jt(It.open_alerts||[]),Fr!=null&&Fr.thresholds&&Ze(Fr.thresholds),At!=null&&At.by_unit){const yr={};for(const As of At.by_unit)yr[Number(As.unit_id)]=As;Ko(yr)}const ji=v&&Is.some(yr=>yr.id===Number(v))?v:((M=Is[0])==null?void 0:M.id)||null;if(ji){const[yr,As]=await Promise.all([Ie.getMachineDiagnostics(h,ji),Ie.getMachineMessages(h,ji).catch(()=>({messages:[]}))]);Se(yr),W(As.messages||[])}else Se(null),W([])}catch(Y){if((Y==null?void 0:Y.status)===401){Ct("Sua sessão expirou. Faça login novamente.");return}throw Y}},[Ct]);w.useEffect(()=>{e.token&&Ie.getAgentVersionInfo().then(h=>se(h)).catch(()=>{})},[e.token]),w.useEffect(()=>{if(!e.token)return;const h=e.token,P=Xy(h,{onConnect:()=>Me(!0),onDisconnect:()=>Me(!1),onMachineUpdated:v=>{const M=Number(Yo.current),Y=Number(v.unit_id),ye=M>0&&Y===M;I(ve=>ve.some(It=>It.id===v.id)?ve.map(It=>It.id===v.id?v:It):[...ve,v]),Number(v.is_revoked)===1&&Number(On.current)===Number(v.id)&&(F(null),Yn(!1)),Se(ve=>!ve||!ve.machine?ve:ve.machine.id===v.id?!ye||Number(v.is_revoked)===1?null:{...ve,machine:v}:ve),Ie.getUnits(h).then(ve=>g(ve.units||[])).catch(()=>{})},onMachineDeleted:({id:v})=>{I(M=>M.filter(Y=>Y.id!==Number(v))),Se(M=>{var Y;return((Y=M==null?void 0:M.machine)==null?void 0:Y.id)===Number(v)?null:M}),Ie.getUnits(h).then(M=>g(M.units||[])).catch(()=>{})},onMachineSoftwareUpdated:v=>{if(Ir(M=>M+1),v!=null&&v.machine_id){const M=Number(v.machine_id);I(Y=>Y.map(ye=>Number(ye.id)===M?{...ye,software_count:typeof v.software_count=="number"?v.software_count:ye.software_count,software_updated_at:v.software_updated_at||ye.software_updated_at}:ye)),Se(Y=>Y!=null&&Y.machine&&Number(Y.machine.id)===M?{...Y,machine:{...Y.machine,software_count:typeof v.software_count=="number"?v.software_count:Y.machine.software_count,software_updated_at:v.software_updated_at||Y.machine.software_updated_at}}:Y)}},onAlertTriggered:v=>{ke(M=>[v,...M.filter(Y=>Y.id!==v.id).slice(0,99)])},onTaskUpdated:v=>{v&&ge({event:v,nonce:Date.now()});const M=On.current;v&&v.machine_id&&Se(Y=>{var It;if(!Y||Number((It=Y.machine)==null?void 0:It.id)!==Number(v.machine_id))return Y;const ye=Y.tasks||[],tr=ye.some(At=>At.task_id===v.task_id)?ye.map(At=>At.task_id===v.task_id?v:At):[v,...ye];return{...Y,tasks:tr}}),v!=null&&v.machine_id&&Number(v.machine_id)===Number(M)&&Ie.getMachineDiagnostics(h,v.machine_id).then(Y=>{Number(On.current)===Number(v.machine_id)&&Se(Y)}).catch(()=>{})},onAgentMessage:v=>{if(!v||!v.machine_id)return;const M=Number(v.machine_id);Q({event:v,nonce:Date.now()}),I(ye=>ye.map(ve=>Number(ve.id)!==M?ve:v.direction==="CLIENT_TO_SERVER"?{...ve,pending_messages_count:Math.max(0,Number(ve.pending_messages_count||0))+1,last_client_message_at:v.created_at||new Date().toISOString(),last_client_message_id:v.id||ve.last_client_message_id||null}:v.direction==="SERVER_TO_CLIENT"?{...ve,pending_messages_count:0}:ve)),Se(ye=>!(ye!=null&&ye.machine)||Number(ye.machine.id)!==M?ye:v.direction==="CLIENT_TO_SERVER"?{...ye,machine:{...ye.machine,pending_messages_count:Math.max(0,Number(ye.machine.pending_messages_count||0))+1,last_client_message_at:v.created_at||new Date().toISOString(),last_client_message_id:v.id||ye.machine.last_client_message_id||null}}:v.direction==="SERVER_TO_CLIENT"?{...ye,machine:{...ye.machine,pending_messages_count:0}}:ye),Ie.getUnits(h).then(ye=>g(ye.units||[])).catch(()=>{});const Y=Number(On.current||en.current||0);!Y||M!==Y||W(ye=>v.id!==void 0&&ye.some(ve=>ve.id===v.id)?ye:[...ye,v])},onAgentMessagesAck:v=>{if(!v||!v.machine_id)return;const M=Number(v.machine_id);ie({event:v,nonce:Date.now()}),I(Y=>Y.map(ye=>Number(ye.id)===M?{...ye,pending_messages_count:0}:ye)),Se(Y=>Y!=null&&Y.machine&&Number(Y.machine.id)===M?{...Y,machine:{...Y.machine,pending_messages_count:0}}:Y),Ie.getUnits(h).then(Y=>g(Y.units||[])).catch(()=>{})},onAgentMessagesDelivered:v=>{if(!v||!v.machine_id)return;const M=Number(v.machine_id);if(y({event:v,nonce:Date.now()}),Number(On.current)===M&&Array.isArray(v.message_ids)){const Y=new Set(v.message_ids.map(ye=>Number(ye)));W(ye=>ye.map(ve=>Y.has(Number(ve.id))?{...ve,delivered_to_agent:1}:ve))}},onUnitsUpdated:v=>{Array.isArray(v==null?void 0:v.units)&&g(v.units)},onAuditCreated:v=>{v&&v.id&&V(v)},onPoliciesUpdated:()=>{at(v=>v+1)},onPolicyMachineSynced:()=>{at(v=>v+1)},onRemoteConfigUpdated:()=>{Je(v=>v+1)},onRemoteSessionUpdated:()=>{Je(v=>v+1)},onRemoteMachineUpdated:()=>{Je(v=>v+1)},onNetworkDeviceUpdated:v=>{if(jt(M=>M+1),(v==null?void 0:v.action)==="deleted"&&v.device_id){Mt(M=>M.filter(Y=>Number(Y.id)!==Number(v.device_id)));return}v!=null&&v.device&&Mt(M=>M.some(ye=>Number(ye.id)===Number(v.device.id))?M.map(ye=>Number(ye.id)===Number(v.device.id)?v.device:ye):[v.device,...M])},onNetworkDiscoveryCompleted:v=>{Yr({...v,nonce:Date.now()})},onNetworkAlert:v=>{jt(M=>M+1),v!=null&&v.alert&&Jt(M=>{const Y=Number(v.alert.id);return v.action==="resolved"?M.filter(ve=>Number(ve.id)!==Y):M.some(ve=>Number(ve.id)===Y)?M.map(ve=>Number(ve.id)===Y?v.alert:ve):[v.alert,...M]})},onNetworkProbeUpdated:()=>{jt(v=>v+1)},onNetworkPrintUpdated:()=>{jt(v=>v+1)},onEnergyUpdated:()=>{dr(v=>v+1),Ie.getEnergyOverview(h,{days:30}).then(v=>{if(v!=null&&v.by_unit){const M={};for(const Y of v.by_unit)M[Number(Y.unit_id)]=Y;Ko(M)}}).catch(()=>{})},onPowerSchedulesUpdated:()=>{zt(v=>v+1)},onHealthThresholdsUpdated:v=>{v&&Ze(v),Ie.getUnits(h).then(M=>g(M.units||[])).catch(()=>{}),Ie.getMachines(h).then(M=>I(M.machines||[])).catch(()=>{})}});return()=>{P.close()}},[e.token]),w.useEffect(()=>{if(!e.token)return;ot(e.token,x,be).catch(()=>{});const h=setInterval(()=>{ot(e.token,x,be).catch(()=>{})},12e3);return()=>clearInterval(h)},[e.token,x,be,ot]),w.useEffect(()=>{m.length>0&&!m.some(h=>h.id===Number(x))&&(H(m[0].id),ze(null),F(null),Se(null))},[m,x]);const _n=w.useMemo(()=>C.filter(h=>!Number(h.is_revoked)),[C]),Lt=w.useMemo(()=>_n.filter(h=>Number(h.unit_id)===Number(x)),[_n,x]),bi=w.useMemo(()=>Wt.filter(h=>Number(h.unit_id)===Number(x)),[Wt,x]),Pe=m.find(h=>h.id===Number(x))||m[0],Hn=w.useMemo(()=>ri((Pe==null?void 0:Pe.sectors)||[]),[Pe==null?void 0:Pe.sectors]),Lr=Hn.length>1,gr=w.useRef(Pe);gr.current=Pe,w.useEffect(()=>{Te(Hn.length>1?"ALL":Hn[0]||1)},[Pe==null?void 0:Pe.id,Hn.length]);const En=w.useCallback(h=>{var M;if(!(h!=null&&h.sector_id))return;const P=((M=gr.current)==null?void 0:M.sectors)||[];if(ri(P).length<=1)return;const v=P.find(Y=>Number(Y.id)===Number(h.sector_id));v&&Te(Cr(v))},[]),Zn=Lt.find(h=>h.id===Number(be))||Lt[0]||null,Zr=w.useMemo(()=>((Pe==null?void 0:Pe.sectors)||[]).find(h=>h.id===Number(ae))||null,[Pe,ae]),Ke=(Cs=e.user)!=null&&Cs.id?`rmm.seenAlertKeys.${e.user.id}`:"rmm.seenAlertKeys.anon",[wo,eo]=w.useState([]);w.useEffect(()=>{try{const h=window.localStorage.getItem(Ke),P=h?JSON.parse(h):[];eo(Array.isArray(P)?P:[])}catch{eo([])}},[Ke]);const er=w.useMemo(()=>{const h=[];for(const P of B)P.status!=="RESOLVED"&&h.push(`alert:${P.id||P.incident_key}`);for(const P of cn)P.status!=="RESOLVED"&&h.push(`net:${P.id}`);for(const P of C){const v=id(P,et);if(!v.isInactive24h)continue;B.some(Y=>Number(Y.machine_id)===Number(P.id)&&Y.metric_name==="INACTIVITY_24H"&&Y.status!=="RESOLVED")||h.push(`inact:${P.id}:${v.mode||"IDLE"}`)}return h},[B,cn,C,et]),So=w.useMemo(()=>new Set(wo),[wo]),pn=w.useMemo(()=>er.filter(h=>!So.has(h)).length,[er,So]),Jo=w.useCallback(()=>{er.length!==0&&eo(h=>{const P=new Set(h);let v=!1;for(const Y of er)P.has(Y)||(P.add(Y),v=!0);if(!v)return h;const M=Array.from(P).slice(-400);try{window.localStorage.setItem(Ke,JSON.stringify(M))}catch{}return M})},[er,Ke]),tn=w.useMemo(()=>C.reduce((h,P)=>h+Math.max(0,Number(P.pending_messages_count||0)),0),[C]);w.useEffect(()=>{document.title=tn>0?`(${tn}) Pulso RMM — Prefeitura do Ipojuca`:"Pulso RMM — Prefeitura do Ipojuca"},[tn]);const Un=Qo,Ye=w.useMemo(()=>z1(Lt,Un),[Lt,Un]),j=w.useMemo(()=>{let h=Lt;if(Et!=="ALL"&&(h=h.filter(v=>M1(v,Et,Un))),!Mr.trim())return h;const P=Mr.toLowerCase();return h.filter(v=>String(v.hostname||"").toLowerCase().includes(P)||String(v.logged_user||"").toLowerCase().includes(P)||pe(String(v.logged_user_display||"")).toLowerCase().includes(P)||String(v.ip_address||"").toLowerCase().includes(P)||String(v.sector_name||"").toLowerCase().includes(P))},[Lt,Et,Un,Mr]),D=m.reduce((h,P)=>{var v,M,Y,ye,ve;return{total:h.total+(((v=P.summary)==null?void 0:v.total)||0),NORMAL:h.NORMAL+(((M=P.summary)==null?void 0:M.NORMAL)||0),WARNING:h.WARNING+(((Y=P.summary)==null?void 0:Y.WARNING)||0),CRITICAL:h.CRITICAL+(((ye=P.summary)==null?void 0:ye.CRITICAL)||0),OFFLINE:h.OFFLINE+(((ve=P.summary)==null?void 0:ve.OFFLINE)||0)}},{total:0,NORMAL:0,WARNING:0,CRITICAL:0,OFFLINE:0});async function oe(h){const P=await Ie.dispatchAuthorizedTask(e.token,h);return await ot(e.token,x,h.machineId),P}async function Ee(h,P){return(await Ie.getApprovedPrinters(e.token,h,P)).printers||[]}async function Fe(h){const P=await Ie.refreshMachineTelemetryNow(e.token,h);return await ot(e.token,x,h),P}async function De(h){const P=await Ie.updateMachineAgent(e.token,h);return await ot(e.token,x,h),P}async function fe(){p(h=>({...h,busy:!0,resultMsg:""}));try{const h=await Ie.updateAllAgents(e.token);await ot(e.token,x,be),p({open:!0,busy:!1,resultMsg:h.message||"Ordem de atualização enviada para todas as máquinas."})}catch(h){p({open:!0,busy:!1,resultMsg:`Falha ao enviar atualização: ${h.message}`})}}async function Ve(h,P){const v=await Ie.sendMachineMessage(e.token,h,P);return await ot(e.token,x,h),v}const Vt=w.useCallback(async h=>{var v,M;if(!e.token||!h||((v=e.user)==null?void 0:v.role)!=="TECH_N1"&&((M=e.user)==null?void 0:M.role)!=="ADMIN_N2")return;const P=Number(h);I(Y=>Y.map(ye=>Number(ye.id)===P?{...ye,pending_messages_count:0}:ye)),Se(Y=>Y!=null&&Y.machine&&Number(Y.machine.id)===P?{...Y,machine:{...Y.machine,pending_messages_count:0}}:Y);try{await Ie.ackMachineMessages(e.token,P),Ie.getUnits(e.token).then(Y=>g(Y.units||[])).catch(()=>{})}catch{}},[e.token,(Eo=e.user)==null?void 0:Eo.role]);async function We(h,{unitId:P,sectorId:v}){const M=await Ie.updateMachineLocation(e.token,h,{unitId:P,sectorId:v}),Y=L==="MAP"?Number(P):x;return L==="MAP"&&H(Number(P)),await ot(e.token,Y,h),M}async function bt(h,P){const v=await Ie.revokeMachine(e.token,h,P,P?"Revogado pelo painel Pulso RMM":"Reativado pelo painel Pulso RMM");return await ot(e.token,x,be),v}const ht=w.useCallback(()=>{Yn(!0);try{window.innerWidth<=1366&&zr(!0)}catch{}},[]);w.useEffect(()=>{if(!yn)return;const h=P=>{P.key==="Escape"&&dt(!1)};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[yn]);function vt(h){if(!h)return;const P=m.find(v=>Number(v.id)===Number(h.unit_id));if(h.unit_id&&H(Number(h.unit_id)),P&&ri(P.sectors||[]).length>1){const v=(P.sectors||[]).find(M=>Number(M.id)===Number(h.sector_id));v&&setTimeout(()=>Te(Cr(v)),0)}F(Number(h.id)),ze(null),G("FOCUS"),J("MAP"),ht()}function sn(h){h&&(H(Number(h.id)),Qn(di(h)),F(null),ze(null),Ht("ALL"),Se(null),G("ISO"),J("MAP"))}function Or(h,P){!h||!P||(H(Number(h.id)),Qn(di(h)),F(Number(P.id)),R({machineId:Number(P.id),nonce:Date.now()}),J("MESSAGES"))}const xr=w.useCallback(h=>{h&&(F(h.id),En(h),ht(),nt.current!=="FIRST_PERSON"&&(ze(null),G("FOCUS")))},[En,ht]),to=w.useCallback(h=>{h&&(F(h.id),En(h),ht(),nt.current!=="FIRST_PERSON"&&(ze(null),G("FOCUS")),Ut({tab:"CHAT",nonce:Date.now()}))},[En,ht]),Ns=w.useCallback(h=>{var P;h&&(ri(((P=gr.current)==null?void 0:P.sectors)||[]).length>1&&Te(Cr(h)),ze(Number(h.id)),G("SECTOR"))},[]),jo=w.useCallback(h=>{var P;h!=null&&h.id&&(ze(Number(h.id)),ri(((P=gr.current)==null?void 0:P.sectors)||[]).length>1&&Te(Cr(h))),Qe(v=>v+1),G("FIRST_PERSON")},[]),ut=w.useCallback(()=>{ze(null),G("ISO")},[]),Ot=w.useCallback(()=>{nt.current!=="FREE"&&nt.current!=="FIRST_PERSON"&&G("FREE")},[]);w.useEffect(()=>{if(L!=="MAP"||xe!=="FIRST_PERSON")return;const h=P=>{var M;if(P.key!=="Escape")return;const v=(((M=document.activeElement)==null?void 0:M.tagName)||"").toUpperCase();v==="INPUT"||v==="TEXTAREA"||v==="SELECT"||Jn.open||d.open||(P.preventDefault(),ut())};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[L,xe,Jn.open,d.open,ut]);async function no(h,{permanent:P=!1}={}){await Ie.deleteMachine(e.token,h,{permanent:P});const v=Number(On.current)===Number(h);v&&(F(null),Yn(!1),Se(null)),await ot(e.token,x,v?null:be)}async function Zo(h){var M;const P=await Ie.createUnit(e.token,h);Array.isArray(P.units)&&g(P.units);const v=((M=P.unit)==null?void 0:M.id)||x;if(P.unit&&Fn!=="ALL"){const Y=di(P.unit);Y!==Fn&&Qn(Y)}return H(v),F(null),ze(null),Se(null),G("ISO"),await ot(e.token,v,null),P}async function Cn(h,P){const v=await Ie.updateUnit(e.token,h,P);return Array.isArray(v.units)&&g(v.units),await ot(e.token,x,be),v}const[ko,ro]=w.useState(!1),vi=w.useMemo(()=>{const h=(Pe==null?void 0:Pe.sectors)||[];if(h.length<2)return{hasWarning:!1,reason:""};const P=ri(h);for(const v of P){const M=h.filter(ye=>Cr(ye)===v),Y=Sg(M,v);if(Y.hasLayoutWarning)return{hasWarning:!0,reason:Y.layoutWarningReason||"Planta com salas empilhadas ou desbalanceadas."}}return{hasWarning:!1,reason:""}},[Pe]);async function _s(h){const P=await Ie.applyCorporateTemplate(e.token,h);return Array.isArray(P.units)&&g(P.units),Te("ALL"),ze(null),G("ISO"),await ot(e.token,Number(h),null),P}async function es(h,P=null){ro(!0);try{const v=await Ie.reorganizeUnitLayout(e.token,h,{floorLevel:P});return Array.isArray(v.units)&&g(v.units),ze(null),xe==="FIRST_PERSON"&&G("ISO"),await ot(e.token,Number(h),be),v}finally{ro(!1)}}async function ja(h,P){var ye;const v=await Ie.deleteUnit(e.token,h,P),M=Array.isArray(v.units)?v.units:[];g(M);const Y=v.target_unit_id||((ye=M[0])==null?void 0:ye.id)||1;return H(Y),F(null),ze(null),Se(null),G("ISO"),await ot(e.token,Y,null),v}async function bn(h,P){var M;const v=await Ie.createSector(e.token,h,P);return Array.isArray(v.units)&&g(v.units),(M=v.sector)!=null&&M.id&&(ze(v.sector.id),G("SECTOR")),await ot(e.token,x,be),v}async function No(h,P){const v=await Ie.updateSector(e.token,h,P);return Array.isArray(v.units)&&g(v.units),await ot(e.token,x,be),v}async function wi(h,P){const v=await Ie.deleteSector(e.token,h,P);return Array.isArray(v.units)&&g(v.units),Number(ae)===Number(h)&&(ze(null),G("ISO")),await ot(e.token,x,be),v}return e.checking?r.jsxs(Ll,{theme:ue,children:[r.jsx(Ol,{}),r.jsx(Nd,{children:"Validando sessão Pulso RMM..."})]}):!e.token||!e.user?r.jsxs(Ll,{theme:ue,children:[r.jsx(Ol,{}),r.jsx($1,{onAuthenticated:dn,sessionNotice:i})]}):r.jsxs(Ll,{theme:ue,children:[r.jsx(Ol,{}),L==="MAP"&&r.jsx(w.Suspense,{fallback:r.jsx(Nd,{children:"Carregando Gêmeo Digital 3D..."}),children:r.jsx(vv,{activeUnit:Pe,machines:Lt,networkDevices:bi,selectedMachine:Zn,selectedNetworkDeviceId:Mn,selectedSector:Zr,activeFloor:ce,activeFilter:Et,nowTimestamp:Un,cameraMode:xe,fpEntryNonce:O,qualityMode:St,labelMode:Qt,sceneLayers:Xn,onUserOrbit:Ot,onSelectMachine:xr,onSelectNetworkDevice:h=>zn((h==null?void 0:h.id)||null),onOpenMachineChat:to,onSelectSector:Ns,onEnterSector:jo,onExitToOverview:ut})}),r.jsxs(Ev,{children:[r.jsxs(Cv,{children:[r.jsxs(wm,{children:[r.jsx(Ql,{size:26}),r.jsxs("div",{className:"brand-copy","data-compact-map":L==="MAP"?"true":"false",children:[r.jsxs("span",{className:"brand-title-row",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx(td,{className:"brand-dot-inline",$color:me?ue.colors.status.NORMAL:ue.colors.status.WARNING,title:me?"Tempo real ativo":"Reconectando"})]}),r.jsxs("span",{className:"brand-status",children:[r.jsx(td,{$color:me?ue.colors.status.NORMAL:ue.colors.status.WARNING}),r.jsx("span",{children:me?"Tempo real ativo":"Reconectando"})]})]})]}),r.jsx(hs,{"aria-hidden":"true"}),r.jsxs($v,{"aria-label":"Módulos do Pulso RMM",children:[r.jsxs(oi,{type:"button",$active:L==="NETWORK","aria-current":L==="NETWORK"?"page":void 0,onClick:()=>J("NETWORK"),children:[r.jsx(ui,{size:13}),r.jsx("span",{children:"Rede"})]}),r.jsxs(oi,{type:"button",$active:L==="MAP","aria-current":L==="MAP"?"page":void 0,onClick:()=>J("MAP"),children:[r.jsx(Uu,{size:13}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(oi,{type:"button",$active:L==="MESSAGES","aria-current":L==="MESSAGES"?"page":void 0,onClick:()=>J("MESSAGES"),"data-testid":"nav-messages-tab",children:[r.jsx(gs,{size:13}),r.jsx("span",{children:"Mensagens"}),tn>0&&r.jsx("span",{className:"m-badge msg","data-testid":"nav-messages-badge",children:tn})]}),r.jsxs(oi,{type:"button",$active:L==="INVENTORY","aria-current":L==="INVENTORY"?"page":void 0,onClick:()=>J("INVENTORY"),children:[r.jsx(Wu,{size:13}),r.jsx("span",{children:"Inventário"})]}),r.jsxs(oi,{type:"button",$active:L==="MONITORING","aria-current":L==="MONITORING"?"page":void 0,onClick:()=>J("MONITORING"),"data-testid":"nav-monitoring-tab",children:[r.jsx(Mh,{size:13}),r.jsx("span",{children:"Monitoramento"}),pn>0&&r.jsx("span",{className:"m-badge","data-testid":"nav-monitoring-badge",children:pn})]}),r.jsxs(oi,{type:"button",$active:L==="SETTINGS","aria-current":L==="SETTINGS"?"page":void 0,onClick:()=>J("SETTINGS"),children:[r.jsx(zh,{size:13}),r.jsx("span",{children:"Configurações"})]})]}),L==="MAP"?r.jsxs(r.Fragment,{children:[r.jsx(hs,{"aria-hidden":"true"}),r.jsxs(Av,{"aria-label":"Unidades de Saúde",children:[r.jsx(ov,{units:m,selectedUnitId:x,neighborhoodFilter:Fn,onNeighborhoodFilterChange:Qn,onSelectUnit:h=>{H(h),F(null),ze(null),Ht("ALL"),Se(null),G("ISO")}}),Bn&&r.jsxs(Tv,{children:[r.jsx(ia,{type:"button",$accent:!0,$iconOnly:!0,onClick:()=>mr("CREATE_UNIT"),title:"Cadastrar nova Unidade de Saúde","aria-label":"Cadastrar nova Unidade de Saúde",children:r.jsx(Hu,{size:14})}),Pe&&r.jsx(ia,{type:"button",$iconOnly:!0,onClick:()=>mr("EDIT_UNIT"),title:"Editar ou excluir unidade selecionada","aria-label":"Editar unidade selecionada",children:r.jsx(Wl,{size:14})})]})]})]}):r.jsx("div",{style:{flex:1}}),r.jsxs(Pv,{children:[r.jsxs(ia,{type:"button",onClick:vo,title:"Baixar instalador autenticado do Agente Windows (.exe)",children:[r.jsx(Th,{size:14}),r.jsx("span",{className:"hide-compact",children:"Agente"})]}),((ts=e.user)==null?void 0:ts.role)==="ADMIN_N2"&&r.jsxs(ia,{type:"button",$accent:!0,onClick:()=>p({open:!0,busy:!1,resultMsg:""}),title:"Enviar atualização silenciosa (OTA) para todas as máquinas",children:[r.jsx(jd,{size:14}),r.jsx("span",{className:"hide-compact",children:"Atualizar todos"})]}),r.jsx(hs,{"aria-hidden":"true"}),r.jsxs(Fv,{title:e.user.email,children:[r.jsx("span",{className:"u-avatar",children:vm(e.user.name)}),r.jsxs("div",{className:"u-meta",children:[r.jsx("span",{className:"u-name",children:kd(e.user.name)}),r.jsx("span",{className:"u-role",children:bm[e.user.role]||e.user.role})]}),r.jsx(la,{type:"button",$danger:!0,onClick:()=>Ct(""),title:"Encerrar sessão","aria-label":"Encerrar sessão",children:r.jsx(Ph,{size:14})})]})]}),r.jsxs(Mv,{type:"button","data-mobile-menu-btn":"true",$dotColor:pn>0?"#C81E1E":"#0F766E",onClick:()=>dt(!0),"aria-label":"Abrir menu de navegação","aria-expanded":yn,children:[r.jsx(Fh,{size:19}),(pn>0||tn>0)&&r.jsx("span",{className:"menu-dot","aria-hidden":"true"})]})]}),L==="MAP"?r.jsxs(Dv,{children:[r.jsxs(Bv,{children:[r.jsxs(Wv,{children:[r.jsx(Kv,{children:Zt?r.jsxs(r.Fragment,{children:[r.jsx("span",{style:{fontFamily:ue.fonts.mono,fontSize:"0.72rem",fontWeight:600,color:ue.colors.textSecondary,padding:"0 8px"},children:`3D · ${xe}`}),r.jsxs(kn,{type:"button",onClick:()=>hr(!1),title:"Expandir controles de visualização","aria-expanded":"false",children:[r.jsx(Vl,{size:14}),r.jsx("span",{children:"Visualização"})]})]}):r.jsxs(r.Fragment,{children:[r.jsx(kn,{type:"button",$active:xe==="ISO",onClick:()=>{ze(null),G("ISO")},title:"Visão geral isométrica da unidade",children:"Geral"}),r.jsx(kn,{type:"button",$active:xe==="TOP",onClick:()=>G("TOP"),title:"Vista superior em planta baixa",children:"Planta"}),r.jsxs(kn,{type:"button",$active:xe==="FIRST_PERSON","data-toolbar-action":"toggle-fp",onClick:()=>{if(xe==="FIRST_PERSON")ut();else{const h=Zr||((Pe==null?void 0:Pe.sectors)||[]).find(P=>Number(P.id)===Number(Zn==null?void 0:Zn.sector_id))||((Pe==null?void 0:Pe.sectors)||[])[0]||null;jo(h)}},title:xe==="FIRST_PERSON"?"Sair da 1ª pessoa e voltar à visão geral (Esc)":"Entrar na sala selecionada e navegar em 1ª pessoa",children:[r.jsx(Oh,{size:13}),r.jsx("span",{children:xe==="FIRST_PERSON"?"1ª Pessoa":"Entrar"})]}),r.jsx(kn,{type:"button",$active:xe==="FOCUS",onClick:()=>G("FOCUS"),title:"Aproximar no computador selecionado",children:"Foco"}),r.jsx(kn,{type:"button",$active:xe==="ORBIT",onClick:()=>G(h=>h==="ORBIT"?"ISO":"ORBIT"),title:"Giro orbital suave ao redor da unidade",children:"360°"}),Lr&&r.jsxs(r.Fragment,{children:[r.jsx(hs,{"aria-hidden":"true"}),r.jsxs(kn,{type:"button","data-floor-btn":"ALL",$active:ce==="ALL",onClick:()=>{Te("ALL"),ze(null),(xe==="FIRST_PERSON"||xe==="SECTOR")&&G("ISO")},title:"Exibir prédio completo com todos os pavimentos",children:["Prédio (",Hn.length,")"]}),Hn.map(h=>r.jsxs(kn,{type:"button","data-floor-btn":String(h),$active:Number(ce)===h,onClick:()=>{Te(h),ze(null),(xe==="FIRST_PERSON"||xe==="SECTOR")&&G("ISO")},title:`Exibir ${h}º andar em corte aberto`,children:[h,"º Andar"]},`fl-btn-${h}`))]}),r.jsx(hs,{"aria-hidden":"true"}),r.jsxs(kn,{type:"button",$active:Xn.furniture,onClick:()=>Jr("furniture"),title:"Alternar mobiliário 3D",children:[r.jsx(t1,{size:13}),r.jsx("span",{children:"Mobiliário"})]}),r.jsxs(kn,{type:"button",$active:Xn.labels,onClick:()=>Jr("labels"),title:"Alternar rótulos das estações",children:[r.jsx(n1,{size:13}),r.jsx("span",{children:"Rótulos"})]}),r.jsx(kn,{type:"button","data-map-label-mode":"HOST",$active:Qt==="HOST",onClick:()=>Xe("HOST"),title:"Exibir hostname nas etiquetas 3D (ex.: DESKTOP-LMJ6I0N)",children:r.jsx("span",{children:"PC"})}),r.jsx(kn,{type:"button","data-map-label-mode":"USER",$active:Qt==="USER",onClick:()=>Xe("USER"),title:"Exibir login do usuário conectado nas etiquetas 3D (ex.: vitor.franca)",children:r.jsx("span",{children:"Usuário"})}),r.jsxs(kn,{type:"button","data-quality-toggle":"true",$active:St==="HIGH",onClick:()=>{Pt(h=>{const P=h==="HIGH"?"BALANCED":h==="BALANCED"?"FAST":"HIGH";try{window.localStorage.setItem("rmm.twinQuality",P)}catch{}return P})},title:"Alternar perfil gráfico: Realista (sombras 2K assadas) → Equilibrado (1K) → Fluido (máximo FPS para GPUs integradas)",children:[r.jsx(gg,{size:13}),r.jsx("span",{children:St==="HIGH"?"Realista":St==="BALANCED"?"Equilibrado":"Fluido"})]}),((Si=e.user)==null?void 0:Si.role)==="ADMIN_N2"&&Pe&&vi.hasWarning&&r.jsxs(r.Fragment,{children:[r.jsx(hs,{"aria-hidden":"true"}),r.jsxs(kn,{type:"button","data-reorganize-layout":"true",disabled:ko,onClick:()=>es(Pe.id),title:`${vi.reason} Clique para balancear corredores sem perder nenhum computador.`,style:{color:"#B45309",background:"rgba(180, 83, 9, 0.10)"},children:[r.jsx(ws,{size:13}),r.jsx("span",{children:ko?"Organizando...":"Organizar corredores"})]})]}),r.jsx(hs,{"aria-hidden":"true"}),r.jsx(kn,{type:"button",onClick:()=>hr(!0),title:"Recolher barra de visualização","aria-label":"Recolher barra de visualização","aria-expanded":"true",children:r.jsx(Vl,{size:14,style:{transform:"rotate(180deg)"}})})]})}),(!Zt||Et!=="ALL")&&r.jsxs(Vv,{role:"toolbar","aria-label":"Filtros operacionais do mapa",children:[I1.filter(h=>h.id!=="IDLE"||Ye.supportsIdleCount>0||Ye.idle>0).map(h=>{const P={ALL:Ye.total,ONLINE:Ye.online,WARNING:Ye.warning,CRITICAL:Ye.critical,OFFLINE:Ye.offline,OFFLINE_24H:Ye.offline24h,IDLE:Ye.idle,MESSAGES:Ye.withMessages},v={ALL:{dot:ue.colors.textSecondary,tone:ue.colors.textPrimary,bg:"rgba(30, 36, 32, 0.08)"},ONLINE:{dot:_t.NORMAL.accent,tone:_t.NORMAL.text,bg:_t.NORMAL.pillBg},WARNING:{dot:_t.WARNING.accent,tone:_t.WARNING.text,bg:_t.WARNING.pillBg},CRITICAL:{dot:_t.CRITICAL.accent,tone:_t.CRITICAL.text,bg:_t.CRITICAL.pillBg},OFFLINE:{dot:_t.OFFLINE.accent,tone:_t.OFFLINE.text,bg:_t.OFFLINE.pillBg},OFFLINE_24H:{dot:_t.OFFLINE_24H.accent,tone:_t.OFFLINE_24H.text,bg:_t.OFFLINE_24H.pillBg},IDLE:{dot:"#475569",tone:"#334155",bg:"rgba(71, 85, 105, 0.12)"},MESSAGES:{dot:fa,tone:fa,bg:"rgba(15, 118, 110, 0.12)"}},M=v[h.id]||v.ALL,Y=P[h.id]??0,ye=Et===h.id;return r.jsxs(Gv,{type:"button","data-map-filter":h.id,$active:ye,$zero:Y===0&&h.id!=="ALL",$dot:M.dot,$tone:M.tone,$activeBg:M.bg,"aria-pressed":ye,onClick:()=>Ht(ve=>ve===h.id&&h.id!=="ALL"?"ALL":h.id),children:[h.id==="MESSAGES"?r.jsx(gs,{size:11}):h.id==="OFFLINE_24H"?r.jsx(qo,{size:11}):h.id==="IDLE"?r.jsx(Lh,{size:11}):h.id==="CRITICAL"?r.jsx(a1,{size:11}):r.jsx("span",{className:"f-dot"}),r.jsx("span",{children:h.label}),r.jsx("span",{className:"f-cnt",children:Y})]},h.id)}),Et!=="ALL"&&r.jsxs(sd,{type:"button",onClick:()=>Ht("ALL"),title:"Limpar filtro e voltar à visão geral",children:[r.jsx(Ah,{size:11}),r.jsx("span",{children:"Limpar"})]})]})]}),r.jsxs(Yv,{children:[(()=>{const P=[...Lt.map(M=>({machine:M,info:id(M,et)})).filter(({info:M})=>M.isInactive24h).filter(({machine:M})=>!B.some(Y=>Number(Y.machine_id)===Number(M.id)&&Y.metric_name==="INACTIVITY_24H"&&Y.status!=="RESOLVED")).map(({machine:M,info:Y})=>({id:`live-inact-${M.id}`,machine_id:M.id,hostname:M.hostname,unit_name:M.unit_name||(Pe==null?void 0:Pe.name)||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"Inativo >24h",message:Y.mode==="OFFLINE"?`Sem comunicação há ${si(Y.seconds)} (>24h).`:`Ligado sem interação há ${si(Y.seconds)} (>24h).`})),...B],v=P.filter(M=>M.status!=="RESOLVED").length;return bo?r.jsxs(Qv,{type:"button",onClick:()=>zr(!1),title:"Expandir painel lateral de rede, setores e alertas","aria-expanded":"false",children:[r.jsx(r1,{size:15}),r.jsx("span",{children:"Painel"}),v>0&&r.jsx("span",{className:"alert-pill",children:v})]}):r.jsxs(Xv,{"data-twin-chrome":"left-rail","aria-label":"Resumo da rede, setores e alertas",children:[r.jsxs(rd,{children:[r.jsxs(od,{children:[r.jsx("span",{className:"sec-title",children:"Resumo da unidade"}),r.jsxs("div",{className:"sec-actions",children:[r.jsxs("span",{className:"sec-meta",title:`Total global: ${D.total} PCs`,children:[Ye.total," PCs"]}),r.jsx(la,{type:"button",onClick:()=>zr(!0),title:"Recolher painel lateral","aria-label":"Recolher painel lateral",children:r.jsx(Wd,{size:14})})]})]}),r.jsxs(Jv,{children:[r.jsxs(Il,{$color:ue.colors.status.NORMAL,children:[r.jsx("span",{className:"num",children:Ye.online}),r.jsx("span",{className:"lbl",children:"Online"})]}),r.jsxs(Il,{$color:ue.colors.status.WARNING,children:[r.jsx("span",{className:"num",children:Ye.warning}),r.jsx("span",{className:"lbl",children:"Atenção"})]}),r.jsxs(Il,{$color:ue.colors.status.CRITICAL,children:[r.jsx("span",{className:"num",children:Ye.critical}),r.jsx("span",{className:"lbl",children:"Crítico"})]}),r.jsxs(Il,{$color:ue.colors.status.OFFLINE,children:[r.jsx("span",{className:"num",children:Ye.offline}),r.jsx("span",{className:"lbl",children:"Offline"})]})]}),(Ye.offline24h>0||Ye.totalPendingMessages>0||Ye.idle>0)&&r.jsxs(qv,{children:[Ye.offline24h>0&&r.jsxs(nd,{type:"button",$color:"#9A3412",$bg:"#FFF7ED",$border:"rgba(234, 88, 12, 0.42)",onClick:()=>Ht(M=>M==="OFFLINE_24H"?"ALL":"OFFLINE_24H"),title:"Filtrar máquinas offline há mais de 24 horas",children:[r.jsx(qo,{size:11}),r.jsxs("span",{children:["Offline >24h: ",r.jsx("strong",{children:Ye.offline24h})]})]}),Ye.totalPendingMessages>0&&r.jsxs(nd,{type:"button",$color:fa,$bg:"#F0FDFA",$border:"rgba(15, 118, 110, 0.38)",onClick:()=>Ht(M=>M==="MESSAGES"?"ALL":"MESSAGES"),title:"Filtrar máquinas com mensagens pendentes de usuários",children:[r.jsx(gs,{size:11}),r.jsxs("span",{children:["Mensagens: ",r.jsx("strong",{children:Ye.totalPendingMessages})]})]}),Ye.idle>0&&r.jsxs(nd,{type:"button",$color:"#475569",$bg:"#F8FAFC",$border:"rgba(100, 116, 139, 0.32)",onClick:()=>Ht(M=>M==="IDLE"?"ALL":"IDLE"),title:"Filtrar máquinas online e ociosas",children:[r.jsx(Lh,{size:11}),r.jsxs("span",{children:["Ociosos: ",r.jsx("strong",{children:Ye.idle})]})]})]})]}),r.jsxs(rd,{children:[r.jsxs(od,{children:[r.jsxs("span",{className:"sec-title",children:["Setores",r.jsxs("span",{className:"sec-meta",children:["(",((Pe==null?void 0:Pe.sectors)||[]).length,")"]})]}),r.jsxs("div",{className:"sec-actions",children:[ae&&r.jsxs(sd,{type:"button",onClick:()=>{ze(null),G("ISO")},title:"Voltar para a visão geral da maquete",children:[r.jsx(Ah,{size:12}),r.jsx("span",{children:"Geral"})]}),Bn&&Pe&&r.jsxs(sd,{type:"button",onClick:()=>mr("CREATE_SECTOR"),title:"Criar novo setor nesta unidade",children:[r.jsx(Hu,{size:12}),r.jsx("span",{children:"Setor"})]})]})]}),((Pe==null?void 0:Pe.sectors)||[]).length===0?r.jsxs(Sm,{children:["Nenhum setor cadastrado."," ",Bn&&'Use "+ Setor" para adicionar uma sala.']}):r.jsx(Zv,{children:(Lr?Hn:[null]).map(M=>{const ye=[...M===null?(Pe==null?void 0:Pe.sectors)||[]:((Pe==null?void 0:Pe.sectors)||[]).filter(ve=>Cr(ve)===M)].sort((ve,tr)=>pe(ve.name||"").localeCompare(pe(tr.name||""),"pt-BR",{numeric:!0,sensitivity:"base"}));return r.jsxs(Yt.Fragment,{children:[M!==null&&r.jsxs("button",{type:"button",onClick:()=>{Te(M),ze(null),G("ISO")},style:{border:"none",background:Number(ce)===M?"rgba(45, 106, 79, 0.08)":"transparent",color:Number(ce)===M?ue.colors.brandPrimary:ue.colors.textMuted,fontSize:"0.67rem",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em",padding:"4px 6px",marginTop:M>1?6:0,borderRadius:5,display:"flex",justifyContent:"space-between",width:"100%",cursor:"pointer"},children:[r.jsx("span",{children:M===1?"1º Andar (Térreo)":`${M}º Andar`}),r.jsxs("span",{children:[ye.length," salas"]})]}),ye.map(ve=>{const tr=Lt.filter(At=>Number(At.sector_id)===Number(ve.id)),It=ae===ve.id;return r.jsxs(ew,{$selected:It,onClick:()=>{It?(ze(null),G("ISO")):(Lr&&Te(Cr(ve)),ze(ve.id),G("SECTOR"))},title:`Filtrar e aproximar no setor ${pe(ve.name)}`,children:[r.jsxs("div",{className:"s-info",children:[r.jsx("div",{className:"s-name",children:pe(ve.name)}),r.jsx("div",{className:"s-code",children:ve.code})]}),r.jsxs("div",{className:"s-right",children:[r.jsx("span",{className:"s-count",children:tr.length}),r.jsxs("div",{className:"s-controls",children:[r.jsx(la,{type:"button",title:`Entrar em ${pe(ve.name)} (1ª pessoa)`,"aria-label":`Entrar em ${pe(ve.name)} em primeira pessoa`,onClick:At=>{At.stopPropagation(),jo(ve)},children:r.jsx(Oh,{size:13})}),Bn&&r.jsxs(r.Fragment,{children:[r.jsx(la,{type:"button",title:`Editar setor ${pe(ve.name)}`,"aria-label":`Editar setor ${pe(ve.name)}`,onClick:At=>{At.stopPropagation(),mr("EDIT_SECTOR",ve)},children:r.jsx(Wl,{size:13})}),r.jsx(la,{type:"button",$danger:!0,title:`Excluir setor ${pe(ve.name)}`,"aria-label":`Excluir setor ${pe(ve.name)}`,onClick:At=>{At.stopPropagation(),mr("DELETE_SECTOR",ve)},children:r.jsx(Xl,{size:13})})]})]})]})]},ve.id)})]},`rail-fl-${M??"all"}`)})})]}),r.jsxs(rd,{children:[r.jsxs(od,{children:[r.jsx("span",{className:"sec-title",children:"Alertas recentes"}),r.jsxs("span",{className:"sec-meta",children:[v," ",v===1?"ativo":"ativos"]})]}),P.length===0?r.jsx(Sm,{children:"Nenhum alerta crítico ou de inatividade (>24h) no momento."}):P.slice(0,5).map(M=>r.jsxs(tw,{type:"button",$severity:M.severity,$clickable:!!M.machine_id,onClick:()=>{M.machine_id&&(F(Number(M.machine_id)),G("FOCUS"),ht())},title:M.machine_id?"Clique para focar esta estação":void 0,children:[r.jsxs("div",{className:"a-top",children:[r.jsx("span",{children:pe(M.hostname||`PC #${M.machine_id}`)}),r.jsx("span",{className:"a-tag",children:M.metric_name==="INACTIVITY_24H"&&M.status!=="RESOLVED"?"Inativo >24h":M.status||M.severity})]}),r.jsx("div",{className:"a-msg",children:pe(M.message)}),r.jsxs("div",{className:"a-meta",children:[pe(M.unit_name||""),M.external_ticket_id?` · #${M.external_ticket_id}`:""]})]},M.id||M.incident_key))]})]})})(),!fr&&(Re==null?void 0:Re.machine)&&r.jsxs(Uv,{type:"button","data-drawer-reopen":"true",onClick:()=>ht(),title:`Abrir inspetor de ${pe(Re.machine.hostname)}`,children:[r.jsx(xa,{size:14}),r.jsx("span",{children:pe(Re.machine.hostname)})]})]}),r.jsxs(nw,{children:[r.jsxs(rw,{type:"button",$collapsed:un,onClick:()=>K(h=>!h),"aria-expanded":!un,"aria-controls":"rmm-bottom-dock","aria-label":un?"Expandir lista de computadores":"Recolher lista de computadores",children:[r.jsx("span",{className:"arrow","aria-hidden":"true",children:r.jsx(Vl,{size:13})}),r.jsx("span",{children:un?`${Lt.length} ${Lt.length===1?"estação":"estações"} na unidade`:"Ocultar estações"})]}),r.jsxs(ow,{id:"rmm-bottom-dock",$collapsed:un,"aria-hidden":un,children:[r.jsxs(sw,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"dock-title",children:pe((Pe==null?void 0:Pe.name)||"Unidade")}),r.jsxs("div",{className:"dock-sub",children:[j.length," de ",Lt.length," estações"]})]}),r.jsxs("div",{className:"search-wrap",children:[r.jsx("span",{className:"search-icon",children:r.jsx(Vd,{size:13})}),r.jsx("input",{className:"dock-search",type:"text","aria-label":"Filtrar estações por hostname, usuário, IP ou setor",placeholder:"Filtrar hostname, usuário, IP...",value:Mr,onChange:h=>ct(h.target.value)})]})]}),j.length===0&&r.jsxs("div",{style:{fontSize:"0.78rem",color:ue.colors.textSecondary,display:"flex",alignItems:"center",gap:"12px"},children:[r.jsx("span",{children:"Nenhuma estação encontrada nesta unidade."}),r.jsx("button",{type:"button",onClick:vo,style:{background:"transparent",border:"none",padding:0,cursor:"pointer",color:ue.colors.brandPrimary,textDecoration:"underline",fontWeight:600,fontSize:"inherit"},children:"Baixar Agente (.exe)"})]}),j.map(h=>{const P=ue.colors.status[h.health_status]||ue.colors.status.NORMAL,v=(Zn==null?void 0:Zn.id)===h.id,M=Math.min(100,Math.max(0,Number(h.cpu_usage_pct||0))),Y=Math.min(100,Math.max(0,Number(h.ram_usage_pct||0))),ye=Math.min(100,Math.max(0,Number(h.disk_usage_pct||0))),ve=Math.max(0,Math.floor(Number(h.idle_seconds||0))),tr=Ld(h.agent_version,"2.3.0"),It=id(h,et),At=h.last_seen_at?Math.max(0,Math.floor((et-new Date(h.last_seen_at).getTime())/1e3)):0,Fr=It.isInactive24h?`Inativo >24h (${si(It.seconds)})`:h.health_status==="OFFLINE"?`Desligado há ${si(At)}`:tr?`Ativo (${h.agent_version||"2.2.0"})`:ve<180?`Em uso (${si(ve)})`:`Ocioso há ${si(ve)}`,Rs=It.isInactive24h?ue.colors.status.CRITICAL:h.health_status==="OFFLINE"?ue.colors.status.OFFLINE:ve<180?ue.colors.status.NORMAL:ue.colors.status.WARNING,Is=h.health_status==="NORMAL"?"Online":h.health_status==="WARNING"?"Atenção":h.health_status==="CRITICAL"?"Crítico":"Offline";return r.jsxs(iw,{type:"button",$selected:v,$inact:It.isInactive24h,$prnOk:!!h.spooler_running,onClick:()=>{F(h.id),En(h),G("FOCUS"),ht()},children:[r.jsxs("div",{className:"n-top",children:[r.jsxs("span",{className:"n-sector",children:[r.jsx(td,{$color:P}),h.sector_code]}),r.jsx("span",{children:Is})]}),r.jsxs("div",{className:"n-host",title:h.logged_user&&h.health_status!=="OFFLINE"?`${h.hostname} · ${h.logged_user}`:h.hostname,children:[r.jsx("span",{children:Qt==="USER"&&h.health_status!=="OFFLINE"&&h.logged_user?h.logged_user:h.hostname}),r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[Number(h.pending_messages_count||0)>0&&r.jsxs("span",{title:`${h.pending_messages_count} mensagem(ns) pendente(s)`,style:{display:"inline-flex",alignItems:"center",gap:2,padding:"0 5px",borderRadius:999,background:"#F0FDFA",border:"1px solid rgba(15, 118, 110, 0.4)",color:fa,fontSize:"0.64rem",fontWeight:700},children:[r.jsx(gs,{size:10}),h.pending_messages_count]}),r.jsx("span",{className:"n-prn",title:h.spooler_running?"Spooler de impressão ativo":"Spooler de impressão parado",children:r.jsx(Go,{size:13})})]})]}),r.jsxs("div",{className:"n-metrics",children:["CPU ",M.toFixed(0),"% · RAM ",Y.toFixed(0),"% · ",h.ip_address]}),r.jsxs("div",{className:"n-activity",style:{color:Rs},children:[It.isInactive24h&&r.jsx(ws,{size:12}),r.jsx("span",{children:Fr})]}),r.jsxs("div",{className:"n-bars",children:[r.jsx("div",{className:"bar-track",title:`CPU: ${M.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${M}%`,background:ue.colors.status.NORMAL}})}),r.jsx("div",{className:"bar-track",title:`RAM: ${Y.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${Y}%`,background:ue.colors.brandPrimaryLight}})}),r.jsx("div",{className:"bar-track",title:`Disco: ${ye.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${ye}%`,background:ue.colors.status.OFFLINE}})})]})]},h.id)})]})]})]}),(!bo||fr&&Re)&&r.jsx(Hv,{onClick:()=>{zr(!0),Yn(!1)},"aria-hidden":"true"}),fr&&Re&&r.jsx(kb,{token:e.token,diagnostics:Re,units:m,chatMessages:A,taskCatalog:X,currentUser:e.user||{name:"Operador",role:"VIEWER"},requestedTab:Xt,policySyncNonce:xn,remoteSyncNonce:Nn,energySyncNonce:qn,softwareSyncNonce:pr,healthThresholds:Ar,onManageMachinePolicies:h=>{Ln("POLICIES"),Qr(h||null),J("SETTINGS")},onOpenRemoteSettings:()=>{Ln("REMOTE"),J("SETTINGS")},onOpenMachineAudit:((Na=e.user)==null?void 0:Na.role)==="ADMIN_N2"?h=>{h!=null&&h.id&&(yt({machineId:Number(h.id),hostname:h.hostname||"",ipAddress:h.ip_address||"",unitName:h.unit_name||"",sectorName:h.sector_name||"",nonce:Date.now()}),J("MONITORING"))}:null,onDispatchTask:oe,onLoadPrinters:Ee,onRefreshTelemetryNow:Fe,onUpdateMachineAgent:De,onSendMessage:Ve,onAckMessages:Vt,onUpdateLocation:We,onDeleteMachine:no,onFocusCamera:()=>G("FOCUS"),onClose:()=>Yn(!1)})]}):r.jsx(Rv,{$lockScroll:L==="MESSAGES",children:r.jsxs(w.Suspense,{fallback:r.jsx(Iv,{children:"Carregando módulo..."}),children:[L==="NETWORK"&&r.jsx(Nv,{units:m,allMachines:_n,networkDevices:Wt,energyByUnit:pt,nowTimestamp:et,socketConnected:me,onOpenUnitInMap:sn,onOpenMachineChatInMap:Or,onRefreshFleet:()=>ot(e.token,x,be)}),L==="MESSAGES"&&r.jsx(_v,{token:e.token,currentUser:e.user,units:m,allMachines:C,alerts:B,nowTimestamp:et,targetMachineRequest:E,latestMessageEvent:de,latestAckEvent:he,latestDeliveredEvent:je,latestTaskEvent:Be,onOpenMachineInMap:vt,onRefreshUnits:()=>Ie.getUnits(e.token).then(h=>g(h.units||[])).catch(()=>{})}),L==="INVENTORY"&&r.jsx(Sv,{token:e.token,units:m,allMachines:C,networkDevices:Wt,networkSyncNonce:Rt,softwareSyncNonce:pr,latestDiscoveryEvent:Kr,currentUser:e.user,latestAgentVersion:(re==null?void 0:re.latest_version)||"2.15.0-native-exe",onOpenMachineInMap:vt,onOpenUnitInMap:(h,P)=>{const v=m.find(M=>Number(M.id)===Number(h));v&&sn(v),P&&zn(P)},onUpdateLocation:We,onRevokeMachine:bt,onDeleteMachine:no,onRefreshFleet:()=>ot(e.token,x,be)}),L==="MONITORING"&&r.jsx(jv,{token:e.token,units:m,allMachines:C,alerts:B,networkAlerts:cn,currentUser:e.user,latestAuditEvent:U,auditTargetRequest:Kn,onConsumeAuditTarget:()=>yt(null),energySyncNonce:qn,unseenAlertsCount:pn,onMarkAlertsSeen:Jo,onOpenMachineInMap:vt,onOpenEnergySettings:()=>{Ue("TARIFF"),Ln("ENERGY"),J("SETTINGS")},onOpenPowerSchedules:()=>{Ue("SHUTDOWN"),Ln("ENERGY"),J("SETTINGS")},onRefreshFleet:()=>ot(e.token,x,be)}),L==="SETTINGS"&&r.jsx(kv,{token:e.token,currentUser:e.user,units:m,allMachines:C,agentInfo:re,onDownloadAgent:vo,onRevokeMachine:bt,initialSection:Tr,energyInitialSubTab:q,policySyncNonce:xn,remoteSyncNonce:Nn,powerSyncNonce:Rr,policyTargetMachine:Pr,onClearPolicyTarget:()=>Qr(null),healthThresholds:Ar,onHealthThresholdsUpdated:h=>{h&&Ze(h),ot(e.token,x,be)}})]})}),r.jsxs(Ov,{"aria-label":"Navegação rápida móvel","data-mobile-bottom-nav":"true",children:[r.jsxs(aa,{type:"button",$active:L==="NETWORK",onClick:()=>{dt(!1),J("NETWORK")},children:[r.jsx(ui,{size:18}),r.jsx("span",{children:"Rede"})]}),r.jsxs(aa,{type:"button",$active:L==="MAP",onClick:()=>{dt(!1),J("MAP")},children:[r.jsx(Uu,{size:18}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(aa,{type:"button",$active:L==="MESSAGES",$badgeTone:"msg",onClick:()=>{dt(!1),J("MESSAGES")},children:[r.jsx(gs,{size:18}),r.jsx("span",{children:"Mensagens"}),tn>0&&r.jsx("span",{className:"b-badge",children:tn>99?"99+":tn})]}),r.jsxs(aa,{type:"button",$active:L==="INVENTORY",onClick:()=>{dt(!1),J("INVENTORY")},children:[r.jsx(Wu,{size:18}),r.jsx("span",{children:"Inventário"})]}),r.jsxs(aa,{type:"button",$active:L==="MONITORING"||L==="SETTINGS"||yn,onClick:()=>dt(h=>!h),children:[r.jsx(Fh,{size:18}),r.jsx("span",{children:"Mais"}),pn>0&&r.jsx("span",{className:"b-badge",children:pn>99?"99+":pn})]})]}),yn&&r.jsx(zv,{"data-mobile-nav-backdrop":"true",onClick:()=>dt(!1),children:r.jsxs(Lv,{role:"dialog","aria-modal":"true","aria-label":"Menu de navegação Pulso RMM","data-mobile-nav-sheet":"true",onClick:h=>h.stopPropagation(),children:[r.jsxs("div",{className:"m-sheet-head",children:[r.jsxs(wm,{children:[r.jsx(Ql,{size:24}),r.jsxs("div",{className:"brand-copy",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx("span",{style:{fontSize:"0.7rem",color:ue.colors.textSecondary},children:me?"Tempo real ativo":"Reconectando"})]})]}),r.jsx(ia,{type:"button",$iconOnly:!0,onClick:()=>dt(!1),"aria-label":"Fechar menu",style:{width:38,height:38},children:r.jsx(Vr,{size:18})})]}),r.jsxs("div",{className:"m-user-card",children:[r.jsx("span",{className:"m-avatar",children:vm(e.user.name)}),r.jsxs("div",{className:"m-user-meta",children:[r.jsx("span",{className:"m-user-name",children:kd(e.user.name)}),r.jsxs("span",{className:"m-user-role",children:[bm[e.user.role]||e.user.role," · ",e.user.email]})]})]}),r.jsxs("div",{className:"m-nav-list",children:[r.jsx("span",{className:"m-nav-section-label",children:"Módulos"}),r.jsx(Nr,{type:"button",$active:L==="NETWORK",onClick:()=>{J("NETWORK"),dt(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(ui,{size:17}),r.jsx("span",{children:"Rede (NOC)"})]})}),r.jsx(Nr,{type:"button",$active:L==="MAP",onClick:()=>{J("MAP"),dt(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Uu,{size:17}),r.jsx("span",{children:"Mapa 3D"})]})}),r.jsxs(Nr,{type:"button",$active:L==="MESSAGES",onClick:()=>{J("MESSAGES"),dt(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(gs,{size:17}),r.jsx("span",{children:"Mensagens"})]}),tn>0&&r.jsx("span",{className:"item-badge msg",children:tn})]}),r.jsx(Nr,{type:"button",$active:L==="INVENTORY",onClick:()=>{J("INVENTORY"),dt(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Wu,{size:17}),r.jsx("span",{children:"Inventário"})]})}),r.jsxs(Nr,{type:"button",$active:L==="MONITORING",onClick:()=>{J("MONITORING"),dt(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(Mh,{size:17}),r.jsx("span",{children:"Monitoramento"})]}),pn>0&&r.jsx("span",{className:"item-badge",children:pn})]}),r.jsx(Nr,{type:"button",$active:L==="SETTINGS",onClick:()=>{J("SETTINGS"),dt(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(zh,{size:17}),r.jsx("span",{children:"Configurações"})]})}),Bn&&L==="MAP"&&r.jsxs(r.Fragment,{children:[r.jsx("span",{className:"m-nav-section-label",children:"Unidade atual"}),r.jsx(Nr,{type:"button",onClick:()=>{dt(!1),mr("CREATE_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Hu,{size:17}),r.jsx("span",{children:"Nova unidade de saúde"})]})}),Pe&&r.jsx(Nr,{type:"button",onClick:()=>{dt(!1),mr("EDIT_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Wl,{size:17}),r.jsx("span",{children:"Editar unidade selecionada"})]})})]})]}),r.jsxs("div",{className:"m-sheet-footer",children:[r.jsx(Nr,{type:"button",onClick:()=>{dt(!1),vo()},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Th,{size:17}),r.jsx("span",{children:"Baixar Agente (.exe)"})]})}),((_a=e.user)==null?void 0:_a.role)==="ADMIN_N2"&&r.jsx(Nr,{type:"button",onClick:()=>{dt(!1),p({open:!0,busy:!1,resultMsg:""})},children:r.jsxs("span",{className:"item-left",children:[r.jsx(jd,{size:17}),r.jsx("span",{children:"Atualizar agentes (OTA)"})]})}),r.jsx(Nr,{type:"button",$danger:!0,onClick:()=>{dt(!1),Ct("")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Ph,{size:17}),r.jsx("span",{children:"Encerrar sessão"})]})})]})]})})]}),r.jsx(xv,{isOpen:Jn.isOpen,initialMode:Jn.mode,units:m,activeUnit:Pe,targetSector:Jn.targetSector,machines:Lt,onClose:yi,onCreateUnit:Zo,onUpdateUnit:Cn,onDeleteUnit:ja,onCreateSector:bn,onUpdateSector:No,onDeleteSector:wi,onApplyCorporateTemplate:((Ea=e.user)==null?void 0:Ea.role)==="ADMIN_N2"?_s:null,onReorganizeUnitLayout:(($s=e.user)==null?void 0:$s.role)==="ADMIN_N2"?es:null,defaultFloorLevel:ce!=="ALL"?Number(ce):1}),Mn&&L==="MAP"&&r.jsx(Ub,{token:e.token,deviceId:Mn,currentUser:e.user,syncNonce:Rt,onClose:()=>zn(null),onDeletedDevice:()=>{zn(null),ot(e.token,x,be)},onUpdatedDevice:()=>ot(e.token,x,be),onOpenProbeMachine:h=>{zn(null);const P=C.find(v=>Number(v.id)===Number(h));P&&vt(P)}}),d.open&&r.jsx(aw,{onClick:()=>!d.busy&&p({open:!1,busy:!1,resultMsg:""}),children:r.jsxs(lw,{onClick:h=>h.stopPropagation(),role:"dialog","aria-modal":"true",children:[r.jsx("h3",{children:"Confirmar atualização global de agentes"}),r.jsxs("p",{children:["Esta operação enviará ordem de atualização silenciosa (com verificação obrigatória SHA-256) para todas as ",r.jsxs("strong",{children:[D.total," estação(ões)"]})," cadastradas no painel."]}),d.resultMsg&&r.jsx("div",{className:"modal-result",children:d.resultMsg}),r.jsxs("div",{className:"modal-actions",children:[r.jsx(uw,{type:"button",disabled:d.busy,onClick:()=>p({open:!1,busy:!1,resultMsg:""}),children:d.resultMsg?"Fechar":"Cancelar"}),!d.resultMsg&&r.jsx(cw,{type:"button",disabled:d.busy,onClick:fe,children:d.busy?"Enviando...":"Confirmar atualização"})]})]})})]})}class fw extends Yt.Component{constructor(i){super(i);rh(this,"handleReload",()=>{window.location.reload()});this.state={hasError:!1,isChunkError:!1,errorMessage:""}}static getDerivedStateFromError(i){return{hasError:!0,isChunkError:gd(i),errorMessage:String((i==null?void 0:i.message)||i||"")}}componentDidCatch(i){gd(i)&&Od()}render(){if(!this.state.hasError)return this.props.children;const{isChunkError:i,errorMessage:l}=this.state;return r.jsx("div",{style:{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#F6F7F5",padding:"24px",fontFamily:"'IBM Plex Sans', system-ui, -apple-system, sans-serif",color:"#1E2420"},children:r.jsxs("div",{style:{width:"100%",maxWidth:"460px",background:"#FFFFFF",border:"1px solid rgba(30, 36, 32, 0.12)",borderRadius:"14px",padding:"28px",boxShadow:"0 12px 32px rgba(17, 24, 20, 0.08)"},children:[r.jsx("div",{style:{display:"inline-flex",alignItems:"center",gap:"8px",padding:"4px 10px",borderRadius:"999px",background:"rgba(45, 106, 79, 0.1)",color:"#2D6A4F",fontSize:"0.75rem",fontWeight:600,marginBottom:"14px"},children:"Pulso RMM · Atualização do Painel"}),r.jsx("h1",{style:{margin:"0 0 10px",fontSize:"1.2rem",fontWeight:700,color:"#1E2420"},children:i?"Nova versão do painel disponível":"Não foi possível renderizar esta tela"}),r.jsx("p",{style:{margin:"0 0 18px",fontSize:"0.9rem",lineHeight:1.55,color:"#526056"},children:i?"O servidor recebeu uma atualização enquanto esta aba estava aberta. Recarregue o painel para baixar os arquivos mais recentes.":"Ocorreu uma falha inesperada ao carregar este módulo. Clique abaixo para recarregar o painel com segurança."}),!i&&l&&r.jsx("div",{style:{marginBottom:"18px",padding:"10px 12px",borderRadius:"8px",background:"#F6F7F5",border:"1px solid rgba(30, 36, 32, 0.09)",fontFamily:"'IBM Plex Mono', monospace",fontSize:"0.76rem",color:"#526056",wordBreak:"break-word"},children:l}),r.jsx("button",{type:"button",onClick:this.handleReload,style:{width:"100%",padding:"11px 16px",border:"none",borderRadius:"8px",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.9rem",fontWeight:600,cursor:"pointer"},children:"Recarregar painel"})]})})}}sy();Wx.createRoot(document.getElementById("root")).render(r.jsx(Yt.StrictMode,{children:r.jsx(fw,{children:r.jsx(dw,{})})}));export{gw as $,Ie as A,Vd as B,om as C,bg as D,Jl as E,bv as F,mg as G,zh as H,Lh as I,Hu as J,sm as K,Nb as L,fa as M,ec as N,Ub as O,Vr as P,lr as Q,Yt as R,kw as S,di as T,li as U,bs as V,yv as W,Ld as X,P1 as Y,Hh as Z,Th as _,Gl as a,t1 as a0,Vl as a1,Sd as a2,i1 as a3,ai as a4,Wl as a5,Zl as a6,Xl as a7,$l as a8,ui as a9,gg as aA,xa as aa,Go as ab,Gd as ac,Wu as ad,yw as ae,fg as af,Xi as ag,Zy as ah,xw as ai,s1 as aj,mw as ak,hg as al,Wd as am,z1 as an,Ql as ao,_t as ap,bw as aq,vw as ar,ww as as,Sw as at,ue as au,Uu as av,jw as aw,c1 as ax,e1 as ay,Gu as az,Cr as b,_w as c,yg as d,gs as e,pe as f,vg as g,_ as h,Nw as i,r as j,a1 as k,ws as l,qo as m,xo as n,l1 as o,ri as p,Sg as q,w as r,Cw as s,Oh as t,Ah as u,Ew as v,M1 as w,Wx as x,Ed as y,Mx as z};
